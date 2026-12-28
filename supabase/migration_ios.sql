-- Nhóm Nhân Sự — bổ sung cho ứng dụng iOS (xoá tài khoản, token APNs, thông báo chờ duyệt)
-- Chạy trong Supabase SQL Editor SAU schema.sql + migration_finance.sql + migration_accountant.sql.

-- ===== 1. Xoá tài khoản ngay trong app (App Store 5.1.1(v)) =====
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Chưa đăng nhập';
  end if;
  delete from public.push_tokens where auth_id = uid;
  delete from public.profiles where auth_id = uid;
  delete from auth.users where id = uid;
end;
$$;
grant execute on function public.delete_my_account() to authenticated;
revoke all on function public.delete_my_account() from public, anon;

-- ===== 2. Mã thông báo thiết bị (APNs) =====
create table if not exists public.push_tokens (
  token text primary key,
  auth_id uuid not null references auth.users(id) on delete cascade,
  platform text not null default 'ios',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.push_tokens enable row level security;
grant select, insert, update, delete on public.push_tokens to authenticated;

drop policy if exists "push_tokens_self" on public.push_tokens;
create policy "push_tokens_self" on public.push_tokens for all to authenticated
  using (auth_id = auth.uid()) with check (auth_id = auth.uid());

-- ===== 3. Cấu hình gọi Edge Function push-notify (chỉ postgres/service_role đọc được) =====
create table if not exists public.push_settings (
  id boolean primary key default true check (id),
  function_url text not null default '',
  anon_key text not null default '',
  enabled boolean not null default false
);
insert into public.push_settings (id, function_url, anon_key, enabled)
values (true, '', '', false) on conflict (id) do nothing;
alter table public.push_settings enable row level security;
-- Không tạo policy cho authenticated → người dùng không đọc được cấu hình này.

-- ===== 4. Gửi thông báo khi có phiếu / đơn chờ duyệt =====
create or replace function public.notify_pending(kind text, item_id uuid)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  cfg public.push_settings;
begin
  select * into cfg from public.push_settings where id = true and enabled;
  if not found or cfg.function_url = '' then
    return;
  end if;
  perform extensions.net.http_post(
    url := cfg.function_url,
    body := jsonb_build_object('type', kind, 'id', item_id::text),
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || cfg.anon_key,
      'apikey', cfg.anon_key
    ),
    timeout_milliseconds := 8000
  );
exception when others then
  -- Không làm hỏng thao tác lưu phiếu nếu dịch vụ thông báo lỗi
  raise notice 'push-notify: %', sqlerrm;
end;
$$;
grant execute on function public.notify_pending(text, uuid) to postgres;
revoke all on function public.notify_pending(text, uuid) from public, anon, authenticated;

create or replace function public.push_on_voucher()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (tg_op = 'INSERT' or (tg_op = 'UPDATE' and old.data->>'status' is distinct from new.data->>'status'))
     and new.data->>'status' = 'Chờ duyệt' then
    perform public.notify_pending('voucher', new.id);
  end if;
  return new;
end;
$$;
drop trigger if exists push_voucher_pending on public.vouchers;
create trigger push_voucher_pending after insert or update on public.vouchers
  for each row execute function public.push_on_voucher();

create or replace function public.push_on_leave()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (tg_op = 'INSERT' or (tg_op = 'UPDATE' and old.data->>'status' is distinct from new.data->>'status'))
     and new.data->>'status' = 'Chờ duyệt' then
    perform public.notify_pending('leave', new.id);
  end if;
  return new;
end;
$$;
drop trigger if exists push_leave_pending on public.leaves;
create trigger push_leave_pending after insert or update on public.leaves
  for each row execute function public.push_on_leave();
revoke all on function public.push_on_voucher() from public, anon, authenticated;
revoke all on function public.push_on_leave() from public, anon, authenticated;

-- ===== 5. Bật pg_net (chạy riêng nếu SQL Editor báo thiếu quyền) =====
-- create extension if not exists pg_net with schema extensions;

-- Sau khi deploy Edge Function push-notify, cập nhật cấu hình:
-- update public.push_settings set
--   function_url = 'https://<project-ref>.supabase.co/functions/v1/push-notify',
--   anon_key = '<SUPABASE_PUBLISHABLE_KEY>',
--   enabled = true
-- where id = true;
