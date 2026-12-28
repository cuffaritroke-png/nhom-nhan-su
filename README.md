# Nhóm Nhân Sự — Đưa app lên App Store (iPhone)

Tài liệu này hướng dẫn từng bước từ **xin mã doanh nghiệp D-U-N-S** đến khi có **link Unlisted App** gửi riêng cho thành viên nhóm. Không cần máy Mac.

> Tài liệu tham khảo chi tiết: `APP_STORE.md`
> Hướng dẫn sử dụng cho Giám đốc: `HUONG_DAN_GIAM_DOC.md`
> Cấu hình build Codemagic nằm ở gốc dự án: `codemagic.yaml`

**Trạng thái hiện tại:** web `https://nhansu-anhthu.duckdns.org`, `.exe` và iPhone PWA đang chạy bình thường; icon 1024, 12 ảnh chụp App Store, mô tả và ghi chú reviewer đã có sẵn trong `apple/appstore/`.

---

## Chặng 1 — Xin mã D-U-N-S (miễn phí, 1–2 tuần)

1. Mở `https://dnb.com/duns-number`
2. **Kiểm tra trước**: chọn *Search for / Look up a D-U-N-S Number* → gõ tên công ty. Nếu công ty đã có mã (từng làm việc với ngân hàng, Google, Apple…), dùng luôn mã đó, khỏi xin mới.
3. Nếu chưa có: chọn **Get a D-U-N-S Number for my business**
   > ⚠️ Chọn cái **MIỄN PHÍ**. D&B hay chào bán gói trả phí "D-U-N-S Plus" → **không đóng tiền**.
4. Điền **y hệt giấy phép kinh doanh**:
   - Tên pháp nhân đầy đủ (không viết tắt)
   - Địa chỉ trụ sở, mã bưu điện
   - Số điện thoại doanh nghiệp (có thể gọi xác minh → trả lời đúng tên công ty)
   - Năm thành lập, ngành nghề, số nhân viên
5. Gửi → chờ email chứa **mã 9 chữ số** `XX-XXX-XXXX`.

> **Lỗi hay gặp nhất:** lệch 1 chữ so với giấy phép → bị từ chối, phải nộp lại. Copy-paste trực tiếp từ giấy phép.

---

## Chặng 2 — Đăng ký Apple Developer (Organization, 99 USD / năm)

Có D-U-N-S rồi mới làm:

1. Tạo **Apple ID** tại `appleid.apple.com` (nên dùng email công ty), bật **xác thực 2 bước**.
2. Mở `https://developer.apple.com/programs/enroll` → **Start your enrollment**.
3. Chọn **Organization / Tổ chức** *(không chọn Individual)* → nhập D-U-N-S → **Verify**.
4. Điền thông tin pháp nhân, mã thuế, người đại diện có quyền ký tên công ty → Apple có thể gọi điện xác minh.
5. Ký thoả thuận → thanh toán **99 USD** → chờ email *Welcome to Apple Developer Program*.
6. Vào `https://developer.apple.com/account` → **Membership** → chép **Team ID** (10 ký tự).

> **D-U-N-S ≠ Team ID:** D-U-N-S là 9 chữ số do D&B cấp để xác minh công ty; Team ID là 10 ký tự do Apple cấp sau khi đăng ký thành công.

---

## Chặng 3 — Tạo app trên App Store Connect

1. Vào `https://appstoreconnect.apple.com`. Nếu hiện thoả thuận *Paid Apps Agreement* → vào **Business → Agreements, Tax, and Banking → Accept** trước.
2. **My Apps → + → New App** → điền:
   - Platform: **iOS**
   - Name: `Nhóm Nhân Sự`
   - Primary Language: **Vietnamese**
   - Bundle ID: tạo mới nếu chưa có → `com.nhomnhansu.app` (chọn **Explicit**, không dùng wildcard)
   - SKU: `nhomnhansu-ios-1`
3. Tab **App Information**:
   - Category chính: **Business**, phụ: **Productivity**
   - Privacy Policy URL + Support URL: `https://nhansu-anhthu.duckdns.org/privacy.html`
   - Contact Email: email liên hệ của bạn
   - Age Rating: **4+**; nếu hỏi *App uses encryption* → chọn **No**
4. Tab **App Privacy** → khai dữ liệu theo `privacy.html`: Email, Tên, Số điện thoại, Dữ liệu nhân sự/tài chính, Mã thiết bị (thông báo). Chọn **Not used to track you** và **Không liên kết với bên thứ ba**.
5. Tab **Versions → 1.0**: mở `apple\appstore\metadata.txt` → copy dán mô tả, phụ đề, từ khoá, và toàn bộ **«GHI CHÚ CHO NGƯỜI DUYỆT»** vào *App Review Information*; tải 12 ảnh `shot-*.png` + icon `app-icon-1024.png` trong thư mục `apple\appstore\`. **Không tải ảnh iPad**.

---

## Chặng 4 — Tạo 2 khoá `.p8` (lưu kỹ, mỗi file chỉ tải 1 lần)

### 4.1. Khoá App Store Connect API *(để Codemagic tải IPA lên)*
- App Store Connect → **Users and Access → Integrations → App Store Connect API → +**
- Name: `Codemagic Build` → Access: **App Manager** → **Generate**
- Tải `AuthKey_XXXXXXXXXX.p8`; ghi lại **Key ID** (10 ký tự) và **Issuer ID** (UUID ở đầu trang).

### 4.2. Khoá APNs *(để gửi thông báo đẩy)*
- `developer.apple.com/account` → **Certificates, Identifiers & Profiles → Keys → +**
- Tích **Apple Push Notifications service (APNs)** → tên `NhomNhanSu APNs` → **Continue → Register → Download** `AuthKey_YYYYYYYYYY.p8`; ghi lại **Key ID** + **Team ID**.
- Vào **Identifiers** → chọn `com.nhomnhansu.app` → tích **Push Notifications** → **Save**.

> Lưu 2 file `.p8` vào thư mục riêng, **không gửi cho ai, không đưa vào zip/code**.

---

## Chặng 5 — Build & tải lên bằng Codemagic (không cần Mac)

1. Tạo repo **GitHub miễn phí** chứa thư mục `quanly` (đã có `.gitignore` loại bỏ `node_modules`, `.exe`, file build). Vào `https://codemagic.io` → **Sign in with GitHub** → **Add app → GitHub → Authorize integration** → chọn đúng repo → **Next: Select project type** → chọn **Codemagic YAML** (file `codemagic.yaml` nằm ở gốc repo, Codemagic tự đọc).
2. Tạo **Environment group** tên đúng `appstore_ios` với 4 biến bí mật:

| Biến | Lấy ở đâu |
|---|---|
| `TEAM_ID` | Chặng 2 |
| `ASC_KEY_ID` | Chặng 4.1 (Key ID của API key) |
| `ASC_ISSUER_ID` | Chặng 4.1 (Issuer ID) |
| `ASC_PRIVATE_KEY_B64` | File `.p8` của **API key** mã hoá 1 dòng bằng PowerShell:<br>`[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\đường\AuthKey_XXXXXXXXXX.p8"))` |

3. Codemagic tự nhận `codemagic.yaml` ở gốc repo → chọn workflow **«Nhóm Nhân Sự · iOS App Store»** → **Start new build**.
4. Workflow tự làm: chép web + bật `DEMO: true` → tạo project iOS + icon 1024 + Face ID + APNs → ký tự động bằng Team ID → xuất `NhomNhanSu.ipa` → tải lên App Store Connect.
5. Chờ ~15–25 phút, thấy **Build succeeded** là xong phần kỹ thuật. Nếu đỏ, copy log để kiểm tra.

---

## Chặng 6 — Chọn Unlisted & gửi duyệt

1. App Store Connect → tab **Versions → 1.0 → Build** → chọn build vừa tải lên.
2. Vào **Distribution / Pricing & Availability** → chọn **Unlisted App** → khi hỏi *Submit this app for review?* → **Yes**.
3. Bấm **Submit for Review** (reviewer bấm **«Xem bản demo»**, không cần tài khoản thật). Thường duyệt 1–3 ngày.
4. Duyệt xong → **App Information → App Store Link / Shareable Link** → gửi riêng link `https://apps.apple.com/app/id...` cho thành viên nhóm.

---

## Sau khi duyệt (5 phút)

Set 4 biến mật APNs trong Supabase → **Edge Functions → Secrets** (`APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_BUNDLE_ID=com.nhomnhansu.app`, `APNS_PRIVATE_KEY`) + chạy lệnh `update public.push_settings ... enabled = true` (xem mục 6 của `APP_STORE.md`) → iPhone nhận thông báo thật khi có phiếu/đơn chờ duyệt.
