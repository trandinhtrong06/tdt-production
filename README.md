# TĐT Production

Web app quản lý sản xuất TVC: call sheet, shot list, storyboard, kịch bản quay, ngân sách (VAT 8%/10%), đoàn phim, chat theo kênh.
Đăng nhập bằng Gmail, dữ liệu lưu trên Firebase (Firestore), chạy như web app bình thường, đưa lên GitHub Pages.

## Cài đặt (làm 1 lần, khoảng 20 phút)

### 1. Tạo Firebase
1. Vào https://console.firebase.google.com → **Create a project** → tên `tdt-production`.
2. **Build → Authentication → Get started → Google → Enable** (chọn email hỗ trợ → Save).
3. **Build → Firestore Database → Create database** → **Production mode** → vị trí `asia-southeast1`.
4. Mở tab **Rules** của Firestore, xoá hết, dán toàn bộ nội dung file `firestore.rules` → **Publish**.
5. ⚙️ **Project settings → Your apps → biểu tượng `</>`** → đặt tên → **Register app**. Sao chép khối `firebaseConfig`.
6. Mở file `firebase-config.js`, thay các giá trị `DAN_VAO...` bằng khối vừa sao chép.

### 2. Đưa lên GitHub
1. Tạo repo mới trên GitHub, ví dụ `tdt-production`.
2. Tải toàn bộ file trong thư mục này lên repo (nút **Add file → Upload files**).
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch `main`, thư mục `/ (root)` → Save.
4. Chờ 1–2 phút, web chạy ở `https://<tên-github>.github.io/tdt-production/`.

### 3. Cho phép đăng nhập từ tên miền GitHub
Firebase Console → **Authentication → Settings → Authorized domains → Add domain** → thêm `<tên-github>.github.io`.

Xong. Ai có Gmail mở link, đăng nhập Google, tạo dự án hoặc nhập mã tham gia để vào.

## Cách dùng
- Người tạo dự án là **chủ dự án**, thấy **mã tham gia 12 ký tự** ở Tổng quan → Thành viên. Gửi mã cho từng người; người đó nhập mã ở trang chủ, chọn bộ phận.
- Chủ dự án có thể đổi mã (mã cũ không dùng được nữa) và xoá dự án.

## Bảo mật: nói thật
- Dữ liệu dự án chỉ thành viên đọc/ghi được, mã được kiểm tra ở Firestore (không lách được bằng cách sửa trang).
- Mọi thành viên của dự án đều thấy cả ngân sách và mọi kênh chat (kênh bộ phận chỉ là cách sắp xếp, chưa riêng tư).
- Mọi thành viên đều sửa được dữ liệu dự án (kể cả ngân sách). Phân quyền theo vai trò là việc làm tiếp.
- Ảnh storyboard được nén nhỏ và lưu kèm khung hình (không dùng Firebase Storage để khỏi phải nâng gói tính phí).
- Chưa có thông báo đẩy khi có tin nhắn mới.

## Chi phí
Gói Spark (miễn phí) của Firebase đủ cho một đoàn vài chục người. Gói này giới hạn số lượt đọc/ghi mỗi ngày; nếu vượt, Firebase sẽ báo.
