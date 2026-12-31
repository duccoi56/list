# Chạm v6.9.3 — Cẩm nang Chăn gối & Gắn kết (PWA cho iOS & Android)

## Tổng quan phiên bản v6.9.3
- Gồm **40 bài viết chuyên sâu** kèm chiều sâu lâm sàng, **28 tư thế** (mỗi tư thế có minh họa WebP riêng), **120 mẹo mỗi ngày**, **24 thẻ lầm tưởng**, **20 thuật ngữ tình dục học**, **5 lộ trình giai đoạn**, **4 lộ trình thử thách**, bộ sàng lọc y khoa, nhật ký riêng tư và **4 bản nhạc phòng thu MP3 + hòa âm WebAudio**.
- Tài nguyên tách gọn gồm **59 ảnh WebP**, **4 bản nhạc MP3** trong `assets/` và **4 biểu tượng PWA** trong `icons/`.

## Các bản vá quan trọng trong v6.9.3 (kiểm thử thực tế trên trình duyệt)
- **Vá lỗi CORS nghiêm trọng chặn Tailwind CSS (`index.html`)**: gỡ thuộc tính `crossorigin="anonymous"` khỏi thẻ `<script src="https://cdn.tailwindcss.com/3.4.17">` (CDN Tailwind không trả về header `Access-Control-Allow-Origin`, khiến trình duyệt hiện đại chặn toàn bộ giao diện và gây lỗi `ReferenceError: tailwind is not defined`) đồng thời thêm kiểm tra an toàn `if (typeof tailwind !== 'undefined')` khi ngoại tuyến.
- **Vá triệt để lỗi lộ nút/nội dung Chế độ 18+ khi đã tắt**:
  - Sửa `syncSkillsGroupUI()` và `switchSubTab()` để không ghi đè mất lớp `hidden` của nút `#skills-group-deep18-btn` và 5 nút tab phụ 18+ mỗi khi chuyển tab hoặc tải lại trang khi Chế độ 18+ đang tắt.
  - Gắn lớp `explicit18-block` cho khung **18+ · 6 điểm nóng dưới lớp vải** (`skills:bodymap`) và toàn bộ thẻ **18+ · Ứng dụng Kegel khi quan hệ** (`skills:trainer`) để ẩn hoàn toàn khi tắt Chế độ 18+.
- **Sửa lỗi tương phản chữ mờ ở Chế độ Sáng (`renderHotspot18`)**: thay thế các màu chữ hồng nhạt/nền tối dùng nhầm cho chế độ sáng (`text-[#F3C9D3]`, `text-[#F5D5DD]`, `bg-black/20`) bằng bộ màu Sáng/Tối chuẩn, nâng độ tương phản từ `1.35:1` lên rõ nét ở cả 3 chế độ (Sáng, Ánh nến, Tối).
- **Đồng bộ giao diện khi khôi phục JSON & nâng cấp Service Worker**: bổ sung `renderHotspot18()` khi khôi phục bản sao lưu JSON và nâng cấp phiên bản cache `sw.js` lên `cham-pwa-v6.9.3`.

## Cách cập nhật lên GitHub Pages
1. Giải nén `cham-pwa-v6.9.3.zip`.
2. Tải toàn bộ thư mục (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `icons/`, `assets/`) đè lên nhánh `main` của repository GitHub Pages.
3. Mở đường dẫn `https://<username>.github.io/<repo>/` bằng **Safari trên iPhone** và chọn **Thêm vào Màn hình chính** (không mở trực tiếp tệp `.html` trong ứng dụng Tệp/Files vì iOS chặn JavaScript và Service Worker).
