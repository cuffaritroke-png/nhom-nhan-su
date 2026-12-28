-- Nhóm Nhân Sự — schema thật cho Supabase (PostgreSQL + RLS)
-- Chạy toàn bộ file này trong Supabase Dashboard → SQL Editor, rồi bấm Run.

create extension if not exists pgcrypto;

-- ===== 1. Bảng =====
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  parent_id uuid references public.departments(id) on delete set null,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  dept_id uuid references public.departments(id) on delete set null,
  code text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists employees_company_idx on public.employees(company_id);
create index if not exists employees_dept_idx on public.employees(dept_id);

create table if not exists public.attendance (
  emp_id uuid not null references public.employees(id) on delete cascade,
  company_id uuid references public.companies(id) on delete cascade,
  month text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (emp_id, month)
);
create index if not exists attendance_month_idx on public.attendance(month);
-- Bản chạy dở trước đó có thể đã tạo khóa chính chỉ trên emp_id; chuyển sang (emp_id, month)
alter table public.attendance drop constraint if exists attendance_pkey;
alter table public.attendance add constraint attendance_pkey primary key (emp_id, month);

create table if not exists public.leaves (
  id uuid primary key default gen_random_uuid(),
  emp_id uuid references public.employees(id) on delete cascade,
  company_id uuid references public.companies(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.payroll (
  id uuid primary key default gen_random_uuid(),
  emp_id uuid references public.employees(id) on delete cascade,
  company_id uuid references public.companies(id) on delete cascade,
  month text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists payroll_month_idx on public.payroll(month);

-- Thu chi & phê duyệt: chứng từ chỉ ghi thêm, đã khoá sổ thì không sửa/xoá
create table if not exists public.vouchers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  locked boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists vouchers_company_idx on public.vouchers(company_id);
create table if not exists public.finance_settings (
  company_id uuid primary key references public.companies(id) on delete cascade,
  data jsonb not null default '{}'::jsonb
);
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists partners_company_idx on public.partners(company_id);
create table if not exists public.debts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists debts_company_idx on public.debts(company_id);

create table if not exists public.activity (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  company_id uuid,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Tài khoản / phân quyền: dòng được tạo trước (Chờ chấp nhận) sẽ tự gắn với
-- người dùng khi họ đăng ký bằng đúng email đó.
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique references auth.users(id) on delete set null,
  email text unique not null,
  full_name text not null default '',
  role text not null default 'manager' check (role in ('director','hr','manager','accountant')),
  company_ids uuid[] not null default '{}',
  department_ids uuid[] not null default '{}',
  status text not null default 'Chờ chấp nhận' check (status in ('Đang hoạt động','Chờ chấp nhận')),
  joined text not null default '',
  locked boolean not null default false,
  created_at timestamptz not null default now()
);

-- ===== 2. Hàm phân quyền (SECURITY DEFINER để tránh đệ quy RLS) =====
create or replace function public.my_profile()
returns public.profiles language sql stable security definer set search_path = public as $$
  select * from public.profiles where auth_id = auth.uid() limit 1;
$$;

create or replace function public.is_director()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where auth_id = auth.uid() and role = 'director' and status = 'Đang hoạt động' and not locked
  );
$$;

create or replace function public.is_hr()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where auth_id = auth.uid() and role = 'hr' and status = 'Đang hoạt động' and not locked
  );
$$;

create or replace function public.is_accountant()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where auth_id = auth.uid() and role = 'accountant' and status = 'Đang hoạt động' and not locked
  );
$$;

-- Cây phòng ban của trưởng phòng (cả phòng con)
create or replace function public.my_dept_tree()
returns setof uuid language sql stable security definer set search_path = public as $$
  with recursive tree as (
    select unnest(department_ids) as id from public.profiles where auth_id = auth.uid()
    union
    select d.id from public.departments d join tree t on d.parent_id = t.id
  )
  select id from tree;
$$;

create or replace function public.manager_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles p
    where p.auth_id = auth.uid() and p.role = 'manager'
      and p.status = 'Đang hoạt động' and not locked
      and (cid = any(p.company_ids) or exists (
        select 1 from public.departments d
        where d.company_id = cid and d.id in (select public.my_dept_tree())
      ))
  );
$$;

create or replace function public.can_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_director()
    or (public.is_hr() and (cid is null or exists (
          select 1 from public.profiles p
          where p.auth_id = auth.uid()
            and (cardinality(p.company_ids) = 0 or cid = any(p.company_ids))
        )))
    or (public.is_accountant() and (cid is null or exists (
          select 1 from public.profiles p
          where p.auth_id = auth.uid()
            and (cardinality(p.company_ids) = 0 or cid = any(p.company_ids))
        )))
    or public.manager_company(cid);
$$;

create or replace function public.can_emp(eid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_director()
    or exists (
      select 1 from public.employees e
      where e.id = eid and (
        (public.is_hr() and public.can_company(e.company_id))
        or exists (
          select 1 from public.profiles p
          where p.auth_id = auth.uid() and p.role = 'manager' and p.status = 'Đang hoạt động' and not locked
            and (e.dept_id in (select public.my_dept_tree()) or e.company_id = any(p.company_ids))
        )
      )
    );
$$;

-- Trao quyền Giám đốc cho tài khoản đầu tiên (chỉ chạy được khi chưa có Giám đốc)
create or replace function public.bootstrap_director()
returns text language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Chưa đăng nhập'; end if;
  if exists (select 1 from public.profiles where role = 'director') then
    return 'Đã có Giám đốc nhóm';
  end if;
  update public.profiles
     set role = 'director', status = 'Đang hoạt động', auth_id = auth.uid(), locked = false
   where auth_id = auth.uid();
  if not found then
    insert into public.profiles (auth_id, email, full_name, role, status, joined)
    select auth.uid(), coalesce(email, ''), coalesce(raw_user_meta_data->>'full_name', ''),
           'director', 'Đang hoạt động', to_char(now(), 'DD/MM/YYYY')
      from auth.users where id = auth.uid();
  end if;
  return 'Đã thiết lập Giám đốc nhóm';
end;
$$;

-- Chứng từ đã khoá sổ: không sửa/xoá; không thêm chứng từ vào tháng đã khoá;
-- phiếu chi vượt hạn mức HR và khoá sổ chỉ Giám đốc được thực hiện
create or replace function public.voucher_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare lim numeric;
begin
  if tg_op = 'DELETE' then
    if old.locked then raise exception 'Chứng từ đã khoá sổ, không được sửa hoặc xoá'; end if;
    return old;
  end if;
  if tg_op = 'INSERT' and exists (
    select 1 from public.finance_settings f
    where f.company_id = new.company_id
      and nullif(f.data->>'closedMonth','') is not null
      and to_date(new.data->>'month','MM/YYYY') <= to_date(f.data->>'closedMonth','MM/YYYY')) then
    raise exception 'Sổ tháng này đã khoá, không thêm được chứng từ';
  end if;
  if tg_op = 'UPDATE' and old.locked then
    raise exception 'Chứng từ đã khoá sổ, không được sửa hoặc xoá';
  end if;
  if not public.is_director() then
    if new.locked or new.data->>'status' = 'Đã khoá' then
      raise exception 'Chỉ Giám đốc được khoá sổ';
    end if;
    if new.data->>'kind' = 'Chi' and new.data->>'status' = 'Đã duyệt' then
      if public.is_hr() then
        select (f.data->>'limitHr')::numeric into lim
        from public.finance_settings f where f.company_id = new.company_id;
        if lim is null then lim := 10000000; end if;
      elsif (public.my_profile()).role = 'manager' then
        select (f.data->>'limitManager')::numeric into lim
        from public.finance_settings f where f.company_id = new.company_id;
        if lim is null then lim := 3000000; end if;
      else
        raise exception 'Không có quyền duyệt chứng từ';
      end if;
      if coalesce((new.data->>'amount')::numeric, 0) > lim then
        raise exception 'Phiếu chi vượt hạn mức duyệt của bạn';
      end if;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists voucher_guard on public.vouchers;
create trigger voucher_guard before insert or update or delete on public.vouchers
  for each row execute function public.voucher_guard();

-- Tự gắn tài khoản đăng ký mới với dòng mời sẵn (nếu trùng email)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  invited public.profiles;
begin
  select * into invited from public.profiles where lower(email) = lower(new.email) limit 1;
  if found then
    update public.profiles
       set auth_id = new.id,
           full_name = coalesce(nullif(new.raw_user_meta_data->>'full_name',''), full_name),
           status = 'Đang hoạt động'
     where id = invited.id;
  else
    insert into public.profiles (auth_id, email, full_name, role, status, joined)
    values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name',''),
            'manager', 'Đang hoạt động', to_char(now(), 'DD/MM/YYYY'));
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ===== 3. Bật RLS & chính sách =====
alter table public.companies   enable row level security;
alter table public.departments enable row level security;
alter table public.employees   enable row level security;
alter table public.attendance  enable row level security;
alter table public.leaves      enable row level security;
alter table public.payroll     enable row level security;
alter table public.activity    enable row level security;
alter table public.profiles    enable row level security;
alter table public.vouchers    enable row level security;
alter table public.finance_settings enable row level security;
alter table public.partners    enable row level security;
alter table public.debts       enable row level security;

-- Cấp quyền bảng cho vai trò đã đăng nhập; quyền từng dòng vẫn do RLS ở dưới kiểm soát
grant usage on schema public to authenticated;
grant select, insert, update, delete on
  public.companies, public.departments, public.employees, public.attendance,
  public.leaves, public.payroll, public.activity, public.profiles,
  public.vouchers, public.finance_settings, public.partners, public.debts
to authenticated;

-- profiles
drop policy if exists "profiles_self_or_director" on public.profiles;
create policy "profiles_self_or_director" on public.profiles for select to authenticated
  using (auth_id = auth.uid() or public.is_director() or public.is_hr());
drop policy if exists "profiles_director_insert" on public.profiles;
create policy "profiles_director_insert" on public.profiles for insert to authenticated
  with check (public.is_director());
drop policy if exists "profiles_director_update" on public.profiles;
create policy "profiles_director_update" on public.profiles for update to authenticated
  using (public.is_director()) with check (public.is_director());
drop policy if exists "profiles_director_delete" on public.profiles;
create policy "profiles_director_delete" on public.profiles for delete to authenticated
  using (public.is_director());

-- companies
drop policy if exists "companies_read" on public.companies;
create policy "companies_read" on public.companies for select to authenticated
  using (public.can_company(id));
drop policy if exists "companies_insert" on public.companies;
create policy "companies_insert" on public.companies for insert to authenticated
  with check (public.is_director());
drop policy if exists "companies_update" on public.companies;
create policy "companies_update" on public.companies for update to authenticated
  using (public.is_director()) with check (public.is_director());
drop policy if exists "companies_delete" on public.companies;
create policy "companies_delete" on public.companies for delete to authenticated
  using (public.is_director());

-- departments
drop policy if exists "departments_read" on public.departments;
create policy "departments_read" on public.departments for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "departments_write" on public.departments;
create policy "departments_write" on public.departments for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id)));

-- employees
drop policy if exists "employees_read" on public.employees;
create policy "employees_read" on public.employees for select to authenticated
  using (public.can_emp(id));
drop policy if exists "employees_write" on public.employees;
create policy "employees_write" on public.employees for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id)));

-- attendance (trưởng phòng xem & chấm công trong cây phòng mình)
drop policy if exists "attendance_read" on public.attendance;
create policy "attendance_read" on public.attendance for select to authenticated
  using (public.can_emp(emp_id) or exists (
    select 1 from public.employees e
    where e.id = emp_id and e.dept_id in (select public.my_dept_tree())
  ));
drop policy if exists "attendance_write" on public.attendance;
create policy "attendance_write" on public.attendance for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id)));

-- leaves
drop policy if exists "leaves_read" on public.leaves;
create policy "leaves_read" on public.leaves for select to authenticated
  using (public.can_emp(emp_id));
drop policy if exists "leaves_insert" on public.leaves;
create policy "leaves_insert" on public.leaves for insert to authenticated
  with check (public.can_emp(emp_id));
drop policy if exists "leaves_update" on public.leaves;
create policy "leaves_update" on public.leaves for update to authenticated
  using (public.is_director() or public.is_hr() or exists (
    select 1 from public.employees e
    where e.id = emp_id and e.dept_id in (select public.my_dept_tree())
  )) with check (true);
drop policy if exists "leaves_delete" on public.leaves;
create policy "leaves_delete" on public.leaves for delete to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id)));

-- payroll (chỉ Giám đốc & HR xem; chỉ Giám đốc chốt/sửa)
drop policy if exists "payroll_read" on public.payroll;
create policy "payroll_read" on public.payroll for select to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id)));
drop policy if exists "payroll_write" on public.payroll;
create policy "payroll_write" on public.payroll for all to authenticated
  using (public.is_director()) with check (public.is_director());

-- activity
drop policy if exists "activity_read" on public.activity;
create policy "activity_read" on public.activity for select to authenticated
  using (public.can_company(company_id) or public.is_director() or company_id is null);
drop policy if exists "activity_insert" on public.activity;
create policy "activity_insert" on public.activity for insert to authenticated
  with check (actor_id = auth.uid() or public.is_director() or public.is_hr());
drop policy if exists "activity_delete" on public.activity;
create policy "activity_delete" on public.activity for delete to authenticated
  using (public.is_director());

-- vouchers (thu chi & phê duyệt)
drop policy if exists "vouchers_read" on public.vouchers;
create policy "vouchers_read" on public.vouchers for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "vouchers_insert" on public.vouchers;
create policy "vouchers_insert" on public.vouchers for insert to authenticated
  with check (public.can_company(company_id) and (
    public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id))
    or ((public.my_profile()).role = 'manager' and public.can_company(company_id))
  ));
drop policy if exists "vouchers_update" on public.vouchers;
create policy "vouchers_update" on public.vouchers for update to authenticated
  using (not locked and (public.is_director() or (public.is_hr() and public.can_company(company_id))))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id)));
drop policy if exists "vouchers_delete" on public.vouchers;
create policy "vouchers_delete" on public.vouchers for delete to authenticated
  using (not locked and (public.is_director() or (public.is_hr() and public.can_company(company_id))));

-- finance_settings (hạn mức, khoá sổ: chỉ Giám đốc đổi)
drop policy if exists "finance_settings_read" on public.finance_settings;
create policy "finance_settings_read" on public.finance_settings for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "finance_settings_write" on public.finance_settings;
create policy "finance_settings_write" on public.finance_settings for all to authenticated
  using (public.is_director()) with check (public.is_director());

-- partners (khách hàng / nhà cung cấp)
drop policy if exists "partners_read" on public.partners;
create policy "partners_read" on public.partners for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "partners_write" on public.partners;
create policy "partners_write" on public.partners for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)));

-- debts (công nợ phải thu / phải trả)
drop policy if exists "debts_read" on public.debts;
create policy "debts_read" on public.debts for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "debts_insert" on public.debts;
create policy "debts_insert" on public.debts for insert to authenticated
  with check (public.can_company(company_id) and (
    public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id))
    or ((public.my_profile()).role = 'manager' and public.can_company(company_id))
  ));
drop policy if exists "debts_update" on public.debts;
create policy "debts_update" on public.debts for update to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id))
    or ((public.my_profile()).role = 'manager' and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id))
    or ((public.my_profile()).role = 'manager' and public.can_company(company_id)));
drop policy if exists "debts_delete" on public.debts;
create policy "debts_delete" on public.debts for delete to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)));

-- ===== 4. Storage cho tài liệu nhân viên =====
insert into storage.buckets (id, name, public)
values ('ho-so', 'ho-so', false)
on conflict (id) do nothing;

drop policy if exists "ho_so_read" on storage.objects;
create policy "ho_so_read" on storage.objects for select to authenticated
  using (bucket_id = 'ho-so' and (public.is_director() or public.is_hr() or public.can_emp((storage.foldername(name))[1]::uuid)));
drop policy if exists "ho_so_write" on storage.objects;
create policy "ho_so_write" on storage.objects for insert to authenticated
  with check (bucket_id = 'ho-so' and (public.is_director() or public.is_hr()));
drop policy if exists "ho_so_delete" on storage.objects;
create policy "ho_so_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'ho-so' and (public.is_director() or public.is_hr()));

-- ===== 5. Realtime: đồng bộ tức thì giữa PC và iPhone =====
do $$
declare t text;
begin
  foreach t in array array[
    'public.companies','public.departments','public.employees','public.attendance',
    'public.leaves','public.payroll','public.activity','public.profiles',
    'public.vouchers','public.finance_settings','public.partners','public.debts'] loop
    if not exists (select 1 from pg_publication_tables
                   where pubname = 'supabase_realtime' and schemaname = 'public'
                     and tablename = split_part(t, '.', 2)) then
      execute 'alter publication supabase_realtime add table ' || t;
    end if;
  end loop;
end $$;

notify pgrst, 'reload schema';
