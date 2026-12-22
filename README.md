# Chạm v3.3.0 — Bản GitHub Pages Siêu Nhanh cho iOS (PWA)

## Điểm nâng cấp tốc độ trong v3.3.0
- Tách toàn bộ 41 ảnh WebP và nhạc nền MP3 ra thư mục `assets/` riêng: tệp `index.html` chỉ còn **~420 KB** (nhẹ hơn 8 lần), mở tức thì trên iPhone Safari mà không bị trắng icon hay chờ tải.
- Tự động dọn sạch cache cũ (`cham-pwa-v3.3.0`) mỗi khi bạn đẩy bản cập nhật mới lên GitHub Pages.

## Cách cập nhật lên GitHub Pages
1. Giải nén `cham-ios-github-pwa.zip`.
2. Tải toàn bộ thư mục (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `icons/`, `assets/`) đè lên nhánh `main` của repository GitHub Pages.
3. Mở đường dẫn `https://<username>.github.io/<repo>/` bằng **Safari trên iPhone** (lưu ý: không mở trực tiếp tệp `.html` trong ứng dụng Tệp/Files vì iOS chặn JavaScript).
