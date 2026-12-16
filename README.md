# Chạm — Cẩm nang Chăn gối & Gắn kết (iOS PWA Edition v3.2.0)

Gói triển khai chuẩn **GitHub Pages + iOS Home Screen (PWA)**, hỗ trợ hoạt động offline, nhạc nền phòng thu và **tự động làm mới cache** mỗi khi bạn đẩy bản cập nhật mới lên GitHub.

## Cách đưa lên GitHub Pages (2 phút)
1. Giải nén tệp `cham-ios-github-pwa.zip`.
2. Tạo một repository mới trên GitHub (ví dụ: `cham-app`), tải toàn bộ các tệp bên trong lên nhánh `main` (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, thư mục `icons/`).
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)` → bấm **Save**.
4. Đợi ~1 phút để GitHub tạo đường dẫn `https://<username>.github.io/<repo>/`.

## Cách cài lên Màn hình chính iPhone (như App thật)
1. Mở đường dẫn GitHub Pages bằng **Safari** trên iPhone.
2. Chạm nút **Chia sẻ (Share)** ở giữa cạnh dưới → chọn **Thêm vào Màn hình chính (Add to Home Screen)**.
3. Biểu tượng **Chạm** chuẩn iOS sẽ xuất hiện trên màn hình chính và chạy toàn màn hình không thanh địa chỉ.

## Cơ chế tự làm mới khi bạn cập nhật
- `sw.js` dùng chiến lược **Network-First** cho `index.html`: mỗi lần mở lại ứng dụng khi có mạng, iPhone tự kiểm tra và nạp bản mới nhất từ GitHub Pages.
- Khi bạn cập nhật lớn, chỉ cần tăng chuỗi `CACHE_VERSION` trong `sw.js` (ví dụ `cham-pwa-v3.2.1`) hoặc bấm **Cá nhân → Cài đặt → Làm mới** ngay trong ứng dụng.
