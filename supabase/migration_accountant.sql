-- Nhóm Nhân Sự — bổ sung vai trò Kế toán
-- Chạy trong Supabase Dashboard → SQL Editor → Run (lặp an toàn, không xoá dữ liệu)

-- 1) Cho phép giá trị role = 'accountant'
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check
  check (role in ('director', 'hr', 'manager', 'accountant'));

-- 2) Hàm nhận diện Kế toán
create or replace function public.is_accountant()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where auth_id = auth.uid() and role = 'accountant'
      and status = 'Đang hoạt động' and not locked
  );
$$;

-- 3) Phạm vi công ty: Kế toán xem được các công ty được gán (rỗng = tất cả, như HR)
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

-- 4) Chứng từ: Kế toán lập được phiếu thu/chi nhưng KHÔNG duyệt, KHÔNG sửa/xoá, KHÔNG khoá sổ
--    (voucher_guard vẫn chặn phiếu Chi 'Đã duyệt' do Kế toán tạo)
drop policy if exists "vouchers_insert" on public.vouchers;
create policy "vouchers_insert" on public.vouchers for insert to authenticated
  with check (public.can_company(company_id) and (
    public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id))
    or ((public.my_profile()).role = 'manager' and public.can_company(company_id))
  ));

-- 5) Đối tác & công nợ: Kế toán quản lý được trong phạm vi công ty
drop policy if exists "partners_write" on public.partners;
create policy "partners_write" on public.partners for all to authenticated
  using (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)))
  with check (public.is_director() or (public.is_hr() and public.can_company(company_id))
    or (public.is_accountant() and public.can_company(company_id)));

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

notify pgrst, 'reload schema';
