-- Cập nhật database: Thu chi 3 cấp + Khoá sổ + Công nợ & đối tác
-- Chạy lặp an toàn, không xoá dữ liệu cũ.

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

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.vouchers, public.finance_settings,
  public.partners, public.debts to authenticated;

create or replace function public.is_accountant()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where auth_id = auth.uid() and role = 'accountant'
      and status = 'Đang hoạt động' and not locked
  );
$$;

-- Chứng từ đã khoá sổ: không sửa/xoá; không thêm chứng từ vào tháng đã khoá;
-- hạn mức duyệt theo 3 cấp (Trưởng phòng / HR / Giám đốc)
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

alter table public.vouchers enable row level security;
alter table public.finance_settings enable row level security;
alter table public.partners enable row level security;
alter table public.debts enable row level security;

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

drop policy if exists "finance_settings_read" on public.finance_settings;
create policy "finance_settings_read" on public.finance_settings for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "finance_settings_write" on public.finance_settings;
create policy "finance_settings_write" on public.finance_settings for all to authenticated
  using (public.is_director()) with check (public.is_director());

drop policy if exists "partners_read" on public.partners;
create policy "partners_read" on public.partners for select to authenticated
  using (public.can_company(company_id));
drop policy if exists "partners_write" on public.partners;
create policy "partners_write" on public.partners for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)));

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

do $$
declare t text;
begin
  foreach t in array array['public.vouchers','public.finance_settings','public.partners','public.debts'] loop
    if not exists (select 1 from pg_publication_tables
                   where pubname = 'supabase_realtime' and schemaname = 'public'
                     and tablename = split_part(t, '.', 2)) then
      execute 'alter publication supabase_realtime add table ' || t;
    end if;
  end loop;
end $$;

notify pgrst, 'reload schema';
