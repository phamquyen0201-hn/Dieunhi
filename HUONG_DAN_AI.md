# NGỮ CẢNH & QUY TẮC DỰ ÁN: CỔNG ÔN TẬP CHO BÉ DIỆU NHI SIM

## 1. Thông tin chung
- Kho GitHub: https://github.com/phamquyen0201-hn/Dieunhi
- Link web chạy thật (GitHub Pages): https://phamquyen0201-hn.github.io/Dieunhi/
- Đối tượng sử dụng: Học sinh tiểu học (hiện tại Lớp 2, tên bé: Dieu nhi Sim).
- Công nghệ: File HTML đơn lẻ (single-file HTML), dùng Tailwind CSS CDN, font Google `Nunito`, hình vẽ dùng inline SVG sắc nét, lưu tiến độ bằng `localStorage`.

## 2. Cấu trúc file hiện có (KHÔNG tự ý xóa hoặc đổi logic khi chưa được yêu cầu)
- `index.html`: Trang chủ cổng ôn tập Toán Lớp 2 hiện tại (gồm chuỗi sao 7 ngày, 3 thẻ chọn bộ đề).
- `timo_grade2_review.html`: Bộ đề ôn TIMO Lớp 2 (Đề 6, 7, 8 — 67 câu).
- `itmc_grade2_review.html`: Bộ đề ôn ITMC Lớp 2 (9 Topics — 289 câu, có trò chơi tương tác).
- `timo_vqg_2627_g2.html`: Đề chính thức TIMO VQG 2026–2027 (25 câu) + Đề thi thử ITMC số 3 (30 câu) & số 4 (30 câu).

## 3. Quy tắc bắt buộc phải giữ nguyên trên mọi trang bài tập
1. **Khóa lời giải:** Chỉ tự động mở khóa mục `📖 Lời giải chi tiết` khi bé đã hoàn thành 100% số câu hỏi của đề/topic đang làm (chế độ Thi thử cần làm đủ câu và bấm Nộp bài). Nút `💡 Gợi ý` và nút `🔒/📖 Lời giải` luôn hiển thị ở cả chế độ Luyện tập và Thi thử.
2. **Nút quay về:** Luôn có nút nổi cố định ở góc dưới bên trái (`🏠 Trang chủ`, ẩn khi in `@media print`).
3. **Dữ liệu đã lưu:** Không tự ý đổi tên khóa `localStorage` của các trang cũ để tránh mất tiến độ của bé.
4. **Tên file & đường dẫn:** Luôn viết thường, không dấu, không khoảng trắng (vì GitHub Pages phân biệt chữ hoa/thường).

## 4. Lộ trình mở rộng sắp tới
- Tạo thêm trang ôn tập Tiếng Anh Lớp 2 (`tieng_anh.html`) và ghép cùng trang Tiếng Việt Lớp 2 (`tieng_viet.html`).
- Sắp xếp lại thành cấu trúc phân tầng 3 cấp:
  - `/index.html`: Cổng tổng chọn Khối lớp (Lớp 2 / Lớp 3 / Lớp 4).
  - `/lop2/index.html`: Trang tổng hợp Lớp 2 (chọn Toán / Tiếng Việt / Tiếng Anh).
  - `/lop2/toan.html`: Chính là trang `index.html` Toán cũ đổi tên, đi kèm 3 file bộ đề Toán.
  - Sau này mở rộng thêm `/lop3/` và `/lop4/`.

## 5. Nguyên tắc cho AI khi chỉnh sửa
- Đọc kỹ file này trước khi thao tác.
- Chỉ tạo mới hoặc chỉnh sửa đúng file được người dùng chỉ định, không tự ý viết lại hay làm xáo trộn giao diện/câu hỏi của các file đã hoàn thiện.
