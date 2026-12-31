# Chạm v6.9.2 — Cẩm nang Chăn gối & Gắn kết (PWA cho iOS & Android)

## Tổng quan phiên bản v6.9.2
- Gồm **40 bài viết chuyên sâu** kèm chiều sâu lâm sàng, **28 tư thế** (mỗi tư thế có minh họa WebP riêng), **120 mẹo mỗi ngày**, **24 thẻ lầm tưởng**, **20 thuật ngữ tình dục học**, **5 lộ trình giai đoạn**, **4 lộ trình thử thách**, bộ sàng lọc y khoa, nhật ký riêng tư và **4 bản nhạc phòng thu MP3 + hòa âm WebAudio**.
- Tài nguyên tách gọn gồm **59 ảnh WebP**, **4 bản nhạc MP3** trong `assets/` và **4 biểu tượng PWA** trong `icons/`.

## Các bản vá quan trọng trong v6.9.2
- **Vá toàn bộ 9 liên kết `DAILY_TIPS`**: sửa 4 mẹo trỏ sai tab (`t34` gel pH, `t46` thuốc, `t67` tránh thai về `discover:troubleshoot`; `t51` tóm tắt đi khám về `saved:journal`) và tối ưu 5 mẹo (`t20` tự chuyển chế độ Thở 4–6, `t40`/`t94` cuộn tới `#sec-fc-tools`, `t48`/`t88` mở thẳng lộ trình Tuổi 40+).
- **Khóa chặt Chế độ 18+ tại tab Kỹ năng**: ẩn nút chuyển nhóm `#skills-group-deep18-btn` và chặn sự kiện click khi người dùng tắt Chế độ 18+.
- **Sửa lỗi mất `screenScores` khi khôi phục JSON**: gọi `hydrateScreenScoresFromState()` trước `saveState()` và đồng bộ lại giao diện PIN.
- **Hoàn thiện nút Đặt lại toàn bộ dữ liệu**: xóa sạch `screenScores`, `rankMode`, `hotspotId`, `dualProgress`, `ymnState` và cập nhật lại toàn bộ giao diện ngay lập tức.
- **Cải thiện lâm sàng & Service Worker**: tách lời khuyên sàng lọc đau/khó chịu riêng cho Nam vs. Nữ, bổ sung cảnh báo an toàn cho `pos11` (Doggy) và `pos7` (Nằm sấp kê gối), chỉnh câu chữ khóa PIN chính xác bản chất, và chuẩn hóa RFC 7233 suffix range (`bytes=-N`) trong `sw.js` (`cham-pwa-v6.9.2`).

## Cách cập nhật lên GitHub Pages
1. Giải nén `cham-pwa-v6.9.2.zip`.
2. Tải toàn bộ thư mục (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `icons/`, `assets/`) đè lên nhánh `main` của repository GitHub Pages.
3. Mở đường dẫn `https://<username>.github.io/<repo>/` bằng **Safari trên iPhone** và chọn **Thêm vào Màn hình chính** (không mở trực tiếp tệp `.html` trong ứng dụng Tệp/Files vì iOS chặn JavaScript và Service Worker).
