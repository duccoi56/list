# Chỉ Đường Vietnam Defence Expo 2026 (PWA Offline — iPhone 13 Pro Max)

Gói ứng dụng web chỉ đường tương tác tại **Quầy Thông Tin 1** cho Triển lãm Quốc phòng Quốc tế Việt Nam 2026 (Sân bay Gia Lâm, Hà Nội), hoạt động **100% offline**, không phụ thuộc CDN ngoài.

## Cấu trúc gói
- `index.html`: Toàn bộ giao diện, sơ đồ SVG đúng tỉ lệ gốc (Trong nhà `1600×520` & Ngoài trời `1600×860`), thuật toán State-Space Dijkstra ưu tiên ít rẽ nhất, tìm kiếm song ngữ Việt–Anh và bộ tạo mã QR nội bộ.
- `manifest.webmanifest`: Cấu hình cài đặt PWA trên iOS / Android.
- `sw.js`: Service Worker tự động lưu cache toàn bộ tài nguyên để chạy khi mất mạng hoặc bật Chế độ máy bay.
- `icons/`: Bộ biểu tượng PNG (`180px`, `192px`, `512px`) cho Màn hình chính iPhone.
- `test_report.json`: Báo cáo kết quả kiểm thử tự động toàn bộ tuyến đường, tìm kiếm và tiêu chuẩn iOS/Offline.

## Hướng dẫn chạy thử & triển khai
### Cách 1: Chạy nhanh trên máy tính / mạng LAN nội bộ tại Quầy Thông Tin 1
```bash
python3 -m http.server 8080
```
Mở Safari trên iPhone 13 Pro Max và truy cập `http://<IP-máy-tính>:8080`.

### Cách 2: Triển khai HTTPS (Khuyến nghị để bật PWA Offline & Quét QR chia sẻ cho khách)
Tải toàn bộ thư mục giải nén lên **GitHub Pages**, **Netlify Drop**, hoặc **Cloudflare Pages** (miễn phí, có sẵn HTTPS).

### Cách 3: Cài đặt thành App trên iPhone 13 Pro Max
1. Mở đường dẫn ứng dụng bằng **Safari**.
2. Chạm biểu tượng **Chia sẻ (Share)** ở thanh dưới cùng.
3. Chọn **Thêm vào Màn hình chính (Add to Home Screen)** → **Thêm**.
4. Mở ứng dụng từ màn hình chính: ứng dụng tự lưu toàn bộ dữ liệu để dùng mượt kể cả khi mạng 4G/5G tại triển lãm bị nghẽn.
