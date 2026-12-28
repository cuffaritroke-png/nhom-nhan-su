-- Xoá sạch dữ liệu để bàn giao app "trắng" cho người khác.
-- GIỮ NGUYÊN cấu trúc bảng, RLS, trigger, hàm và bucket Storage.
-- Chạy trong Supabase Dashboard → SQL Editor → dán toàn bộ → Run.
--
-- Sau khi chạy: không còn tài khoản nào, chưa có Giám đốc.
-- Người đầu tiên bấm "Tạo tài khoản" trên app sẽ tự trở thành Giám đốc
-- (trigger tạo profile manager, rồi app gọi public.bootstrap_director()).
--
-- CẢNH BÁO: thao tác này xoá vĩnh viễn, không hoàn tác được.
-- Nếu cần giữ lại dữ liệu cũ, xuất CSV/backup trước khi chạy.

begin;

-- 1) Xoá toàn bộ dữ liệu nghiệp vụ + profiles (kể cả Giám đốc cũ)
truncate table
  public.activity,
  public.debts,
  public.partners,
  public.finance_settings,
  public.vouchers,
  public.payroll,
  public.leaves,
  public.attendance,
  public.employees,
  public.departments,
  public.companies,
  public.profiles
  restart identity cascade;

-- 2) Xoá toàn bộ tài khoản đăng nhập (auth.users)
--    Nếu lệnh này báo lỗi trên project của bạn, xoá bằng giao diện:
--    Authentication → Users → chọn tất cả → Delete users.
delete from auth.users;

-- 3) TỆP TÀI LIỆU HỒ SƠ (bucket 'ho-so'): KHÔNG xoá được bằng SQL —
--    Supabase chặn trực tiếp storage.objects (trigger storage.protect_delete).
--    Hãy xoá bằng giao diện: Storage → ho-so → chọn tất cả → Delete.
--    (Dùng Storage API như vậy mới xoá cả file thật trên S3.)

commit;

-- Lưu ý: nếu bạn lỡ chạy bản cũ có lệnh xoá storage.objects và bị báo lỗi
-- "Direct deletion from storage tables is not allowed", cả transaction đã bị
-- huỷ nên dữ liệu chưa mất — chạy lại file này là xong.

-- Kiểm tra lại: tất cả phải bằng 0
select 'companies' as bang, count(*) as so_dong from public.companies
union all select 'departments', count(*) from public.departments
union all select 'employees', count(*) from public.employees
union all select 'attendance', count(*) from public.attendance
union all select 'leaves', count(*) from public.leaves
union all select 'payroll', count(*) from public.payroll
union all select 'vouchers', count(*) from public.vouchers
union all select 'finance_settings', count(*) from public.finance_settings
union all select 'partners', count(*) from public.partners
union all select 'debts', count(*) from public.debts
union all select 'activity', count(*) from public.activity
union all select 'profiles', count(*) from public.profiles
union all select 'auth_users', count(*) from auth.users
union all select 'storage_ho_so', count(*) from storage.objects where bucket_id = 'ho-so';
