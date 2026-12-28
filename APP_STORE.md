# Đưa Nhóm Nhân Sự lên App Store (iPhone)

Mục tiêu: phát hành **ứng dụng Unlisted** (chỉ người có link trực tiếp mới xem và tải được), tên **Nhóm Nhân Sự**, không cần máy Mac để build, có thông báo đẩy và có **Chế độ Demo** riêng cho nhóm duyệt của Apple.

---

## 1. Chi phí & thời gian

| Hạng mục | Chi phí | Ghi chú |
|---|---|---|
| Apple Developer Program (tổ chức / Organization) | **99 USD / năm** | Bắt buộc để lên App Store |
| Mã D-U-N-S (Dun & Bradstreet) | Miễn phí | Cấp 1–2 tuần, cần tên công ty + địa chỉ + số điện thoại trùng khớp |
| Codemagic (build cloud macOS) | Có gói miễn phí | Đủ cho vài lần build/tháng; không cần Mac |
| Tên miền / SSL cho trang bảo mật | 0 đ | Đang dùng link `https://nhansu-anhthu.duckdns.org/privacy.html` |

Dự kiến: **2–4 tuần** (chủ yếu chờ D-U-N-S + xác minh tổ chức + duyệt App Store 1–3 ngày).

---

## 2. Đăng ký tài khoản Apple Developer (Organization)

1. Chuẩn bị:
   - Tên pháp nhân đúng trên giấy phép kinh doanh, địa chỉ, mã thuế, số điện thoại doanh nghiệp.
   - Email công ty (không nên dùng gmail cá nhân nếu có email miền).
   - **Mã D-U-N-S**: đăng ký miễn phí tại `dnb.com/duns-number` → chọn *Get a D-U-N-S Number for my business*. Điền thông tin trùng **chính xác** với giấy phép; có thể nhận cuộc gọi xác minh.
2. Tạo Apple ID tại `appleid.apple.com`, bật xác thực 2 bước.
3. Vào `developer.apple.com/programs/enroll` → chọn **Organization** → điền D-U-N-S → thanh toán 99 USD bằng thẻ Visa/Mastercard doanh nghiệp.
4. Sau khi được chấp nhận, vào `developer.apple.com/account` → **Membership** lấy **Team ID** (10 ký tự, cần ở bước build).

> Phải chọn **Organization**, không chọn Individual: app của tổ chức mới dùng được tên nhóm, xoá tài khoản và các quyền quản trị doanh nghiệp.

---

## 3. Tạo app trên App Store Connect

1. Vào `appstoreconnect.apple.com` → **My Apps** → **+** → **New App**.
2. Điền:
   - **Platform:** iOS
   - **Name:** `Nhóm Nhân Sự`
   - **Primary Language:** Vietnamese (Tiếng Việt)
   - **Bundle ID:** chọn `com.nhomnhansu.app` (nếu chưa có, tạo mới trong *Certificates, Identifiers & Profiles → Identifiers*)
   - **SKU:** `nhomnhansu-ios-1`
   - **User Access:** Full Access
3. Ở tab **App Information**:
   - **Category:** Business (phụ: Productivity)
   - **Privacy Policy URL:** `https://nhansu-anhthu.duckdns.org/privacy.html`
   - **Support URL:** `https://nhansu-anhthu.duckdns.org/privacy.html`
   - **Contact Email:** `hub.anhthu.cloud@gmail.com` (hoặc email công ty)
   - Tắt "App uses encryption" nếu được hỏi (hiện đã khai `ITSAppUsesNonExemptEncryption = false`).
   - **Age Rating:** 4+
4. Ở tab **App Privacy** khai các loại dữ liệu theo `privacy.html` (Email, Tên, Số điện thoại, Dữ liệu nhân sự/tài chính, Mã thiết bị thông báo; **Không dùng để theo dõi**, **Không liên kết với bên thứ ba**).
5. Ở tab **Versions → 1.0**:
   - Sao chép mô tả, phụ đề, từ khoá và **Ghi chú cho người duyệt** từ tệp `apple/appstore/metadata.txt`.
   - Tải ảnh chụp trong thư mục `apple/appstore/`:
     - Bắt buộc: `shot-*-1206x2622.png` (iPhone Dynamic Island medium)
     - Khuyến nghị: `shot-*-1320x2868.png` (iPhone 6.9")
     - **Không tải ảnh iPad** (app chỉ hỗ trợ iPhone).
   - Icon 1024×1024: `apple/appstore/app-icon-1024.png`.
   - Trong phần **App Review Information**, dán nguyên «GHI CHÚ CHO NGƯỜI DUYỆT» — nhấn mạnh bấm **«Xem bản demo»**, không cần tài khoản thật.

---

## 4. Tạo các khoá cần thiết (1 lần)

### 4.1. App Store Connect API key (dùng để build & tải lên tự động)
1. App Store Connect → **Users and Access** → tab **Integrations** → **App Store Connect API** → **+** (hoặc **Generate API Key**).
2. Tên: `Codemagic Build`; Quyền: **App Manager**.
3. Tải file `AuthKey_XXXXXXXXXX.p8` và lưu cẩn thận (chỉ tải được **1 lần**).
4. Ghi lại: **Key ID** (10 ký tự), **Issuer ID** (UUID), nội dung file `.p8`.

### 4.2. Khoá APNs (để gửi thông báo đẩy)
1. `developer.apple.com/account` → **Certificates, Identifiers & Profiles** → **Keys** → **+** → chọn **Apple Push Notifications service (APNs)**.
2. Tích chọn **App Store & HKID** / Sandbox (tức là dùng cho cả App Store và phát triển), tên `NhomNhanSu APNs`.
3. Tải file `AuthKey_YYYYYYYYYY.p8`, ghi lại **Key ID** và **Team ID**.
4. Vào **Identifiers** → chọn `com.nhomnhansu.app` → bật **Push Notifications**.

---

## 5. Build và tải lên không cần Mac (Codemagic)

1. Đăng ký `codemagic.io` bằng **GitHub** (gói miễn phí). Codemagic hiện bắt buộc nối repo Git: tạo repo GitHub riêng chứa thư mục `quanly` (đã có `.gitignore` để loại `node_modules`, `.exe`, file build), rồi ở Codemagic chọn **Add app → GitHub → Authorize integration → chọn repo → Project type: Codemagic YAML**. File `codemagic.yaml` nằm ở **gốc repo**.
2. Tạo **Environment group** tên `appstore_ios` với 4 biến bí mật:
   - `TEAM_ID` = Team ID (từ bước 2)
   - `ASC_KEY_ID` = Key ID của API key (bước 4.1)
   - `ASC_ISSUER_ID` = Issuer ID (bước 4.1)
   - `ASC_PRIVATE_KEY_B64` = nội dung file `.p8` của API key **mã hoá base64 một dòng**:
     - Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_XXXX.p8"))`
     - macOS/Linux: `base64 -w0 AuthKey_XXXX.p8`
3. Codemagic sẽ đọc `codemagic.yaml` ở gốc repo → chọn workflow **«Nhóm Nhân Sự · iOS App Store»** (hoặc **«Kiểm tra biên dịch (không cần Apple)»** để test miễn phí trước khi có tài khoản Apple).
4. Bấm **Start new build**. Workflow sẽ tự:
   - Chép bộ web vào `apple/www` và bật chế độ Demo (`DEMO: true`),
   - Tạo project iOS, gắn icon 1024, Face ID, quyền camera/ảnh, APNs,
   - Ký bằng chứng chỉ tự động (Automatic Signing) với Team ID,
   - Xuất `NhomNhanSu.ipa` và tải lên App Store Connect.
5. Nếu dùng GitHub thay vì Codemagic: file sẵn `apple/.github/workflows/ios-appstore.yml` → thêm 4 secret tương tự trong *Settings → Secrets → Actions* → chạy **Run workflow**.

> Lỗi thường gặp: «No matching provisioning profile» → kiểm tra đúng Bundle ID `com.nhomnhansu.app` và Team ID; «SDK too old» → giữ `xcode: latest` (từ 28/04/2026 Apple yêu cầu Xcode 26+).

---

## 6. Phần dành cho người triển khai dữ liệu (chạy 1 lần)

Các lệnh sau chỉ chạy khi đã có project Supabase thật; bản **Demo không cần** chạy các lệnh này để Apple duyệt.

1. Trong **Supabase SQL Editor**, chạy lần lượt:
   - `supabase/migration_accountant.sql` (nếu chưa chạy)
   - `supabase/migration_ios.sql` (tạo hàm `delete_my_account`, bảng `push_tokens`, trigger gửi thông báo)
   - Nếu SQL báo thiếu `extensions.net`: chạy thêm dòng `create extension if not exists pg_net with schema extensions;`
2. Triển khai hàm gửi thông báo:
   ```bash
   cd quanly
   supabase functions deploy push-notify
   supabase secrets set APNS_KEY_ID=<Key ID của APNs> APNS_TEAM_ID=<Team ID> APNS_BUNDLE_ID=com.nhomnhansu.app
   supabase secrets set APNS_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
   ```
   (Khi test bằng Xcode trên máy thật, thêm `APNS_SANDBOX=true`; khi phát hành App Store thì **bỏ** biến này.)
3. Cập nhật cấu hình gửi thông báo trong SQL Editor:
   ```sql
   update public.push_settings set
     function_url = 'https://<project-ref>.supabase.co/functions/v1/push-notify',
     anon_key = '<publishable key>',
     enabled = true
   where id = true;
   ```
4. Đăng nhập bằng iPhone để cấp quyền thông báo; mã thiết bị sẽ tự lưu vào bảng `push_tokens`.

---

## 7. Chọn Unlisted & gửi duyệt

1. Sau khi build xuất hiện trong **TestFlight / App Store → 1.0 → Build**, chọn build vừa tải lên.
2. Trong **App Store Connect → My Apps → Nhóm Nhân Sự → Distribution / Pricing & Availability**:
   - Chọn **Unlisted App** (chỉ ai có link mới tìm thấy/tải được; không xuất hiện trên kết quả tìm kiếm).
   - Khi được hỏi *«Are you submitting this app for review?»* → chọn **Yes** để xin link Unlisted (Apple vẫn duyệt như app thường).
3. Bấm **Submit for Review**. Điền thông tin demo như trong `metadata.txt` nếu được hỏi.
4. Khi duyệt xong, vào **App Information → App Store Link / Shareable Link** để lấy link `https://apps.apple.com/app/idXXXXXXXX` và gửi riêng cho thành viên nhóm.

---

## 8. Cập nhật phiên bản sau này

1. Tăng `APP_VERSION` (ví dụ `1.0.1`) và `APP_BUILD` (ví dụ `2`) trong `codemagic.yaml` ở gốc dự án (hoặc nhập khi chạy GitHub Actions).
2. Chạy lại workflow → build mới tự tải lên App Store Connect.
3. Tạo phiên bản mới trong App Store Connect → chọn build → Submit for Review.
   Mọi thay đổi giao diện/tính năng web chỉ cần chạy lại `npm run ios:init` trong CI; không cần làm lại D-U-N-S hay khoá APNs.

---

## 9. Checklist trước khi bấm Submit

- [ ] Trang `https://nhansu-anhthu.duckdns.org/privacy.html` mở được, nội dung đúng thực tế app.
- [ ] Trong app có nút **«Xem bản demo»** trên màn đăng nhập và banner «Bản demo · Dữ liệu mẫu».
- [ ] Menu tài khoản có **«Xoá tài khoản của tôi»** (yêu cầu bắt buộc của App Store) và **«Chính sách bảo mật»**.
- [ ] Ảnh chụp đúng **1206×2622** (bắt buộc) + **1320×2868** (khuyến nghị), không có viền/khung máy, không ô trống, thể hiện app đang có dữ liệu.
- [ ] Icon **1024×1024**, nền đen, **không có kênh alpha / trong suốt**.
- [ ] Chỉ hỗ trợ iPhone (`TARGETED_DEVICE_FAMILY = 1`), không cần ảnh iPad.
- [ ] Đã bật Push Notifications trên Identifier + điền khoá APNs + chạy `migration_ios.sql` + deploy `push-notify`.
- [ ] Ghi chú reviewer hướng dẫn bấm «Xem bản demo» (không cần cấp tài khoản thật).
