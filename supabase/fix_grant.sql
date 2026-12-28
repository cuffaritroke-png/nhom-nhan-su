-- Chạy đoạn này trong Supabase → SQL Editor nếu báo "permission denied for table ..."
-- Cấp quyền bảng cho vai trò đã đăng nhập; quyền từng dòng vẫn do RLS kiểm soát
grant usage on schema public to authenticated;
grant select, insert, update, delete on
  public.companies, public.departments, public.employees, public.attendance,
  public.leaves, public.payroll, public.activity, public.profiles
to authenticated;
