# NGỮ CẢNH & QUY TẮC DỰ ÁN: CỔNG ÔN TẬP CHO BÉ DIỆU NHI SIM

## 1. Thông tin chung
- Kho GitHub: https://github.com/phamquyen0201-hn/Dieunhi
- Link web chạy thật (GitHub Pages): https://phamquyen0201-hn.github.io/Dieunhi/
- Đối tượng sử dụng: Học sinh tiểu học (hiện tại Lớp 2, lớp 2A8, tên bé: Dieu nhi Sim).
- Công nghệ: HTML tĩnh dùng Tailwind CSS CDN, font Google `Nunito`, hình vẽ dùng inline SVG sắc nét, lưu tiến độ bằng `localStorage`. Các trang mở rộng mới tách riêng giao diện (`.html`) và kho dữ liệu (`.js`) để dễ cập nhật đề/bài học mới.

## 2. Cấu trúc thư mục 3 cấp (KHÔNG tự ý xóa hoặc đổi logic khi chưa được yêu cầu)
> Lưu ý: File `HUONG_DAN_AI.md` **luôn giữ nguyên vị trí ở thư mục gốc**, không di chuyển vào `lop2/`.

```text
/                                   # Thư mục gốc kho Dieunhi
├── index.html                      # Cấp 1: Cổng tổng chọn Khối lớp (Lớp 2 / Lớp 3 / Lớp 4)
├── HUONG_DAN_AI.md                 # Tài liệu ngữ cảnh & quy tắc dự án (LUÔN ở thư mục gốc)
├── SPEC_TIENG_ANH_LOP2.md          # Đặc tả chuẩn môn Tiếng Anh Lớp 2
└── lop2/                           # Cấp 2: Khối Lớp 2
    ├── index.html                  # Trang tổng hợp Lớp 2 (hiện gồm 2 môn: Toán & Tiếng Anh)
    ├── toan.html                   # Cổng chọn bộ đề Toán Lớp 2 (từ trang index.html Toán cũ)
    ├── tieng_anh.html              # Trang ôn tập Tiếng Anh Lớp 2 (ESL – Oxford Blue Dot 2, 4 mô-đun)
    ├── data_tieng_anh.js           # Kho dữ liệu Tiếng Anh Lớp 2
    ├── audio/                      # File nghe MP3 Tiếng Anh Lớp 2
    │   ├── bluedot2_listening_16.mp3
    │   ├── bluedot2_listening_17.mp3
    │   └── oic_e2_practice_audio.mp3
    └── toan/                       # Cấp 3: Thư mục gom toàn bộ bộ đề Toán Lớp 2
        ├── timo_grade2_review.html # Bộ đề ôn TIMO Lớp 2 (Đề 6, 7, 8 — 67 câu)
        ├── itmc_grade2_review.html # Bộ đề ôn ITMC Lớp 2 (9 Topics — 289 câu, có trò chơi tương tác)
        ├── timo_vqg_2627_g2.html   # Đề chính thức TIMO VQG 2026–2027 (25 câu) + ITMC Đề 3 & 4 (60 câu)
        ├── toan_nang_cao.html      # Khung giao diện chung cho các đề Toán nâng cao mới (nhập từ PDF)
        └── data_toan.js            # Kho dữ liệu các đề Toán mới cho toan_nang_cao.html
```

*(Ghi chú chuyển tiếp: Hiện 3 file đề Toán cũ `timo_grade2_review.html`, `itmc_grade2_review.html`, `timo_vqg_2627_g2.html` đang nằm trực tiếp trong `lop2/` và sẽ được gom vào `lop2/toan/` cùng với cặp `toan_nang_cao.html` + `data_toan.js` khi triển khai bộ đề Toán mới.)*

## 3. Quy tắc bắt buộc phải giữ nguyên trên mọi trang bài tập
1. **Khóa lời giải 100%:** Chỉ tự động mở khóa mục `📖 Lời giải chi tiết` khi bé đã hoàn thành 100% số câu hỏi của đề/topic đang làm (chế độ Thi thử cần làm đủ câu và bấm Nộp bài). Nút `💡 Gợi ý` và nút `🔒/📖 Lời giải` luôn hiển thị ở cả chế độ Luyện tập và Thi thử.
2. **Nút quay về:** Luôn có nút nổi cố định ở góc dưới bên trái (`🏠 Trang chủ`, ẩn khi in `@media print`).
3. **Dữ liệu đã lưu (`localStorage`):** Không tự ý đổi tên khóa `localStorage` của các trang cũ để tránh mất tiến độ của bé:
   - Thông tin chung & chuỗi sao: `math_portal_student_name`, `math_portal_daily_stars`
   - Bộ đề Toán cũ: `timo_grade2_review_state_v1`, `itmc_grade2_review_v1`, `timo_vqg_2627_g2_multi_v2` (kế thừa `timo_vqg_2627_g2`)
   - Tiếng Anh Lớp 2: `esl_grade2_review_v1`
4. **Tên file & đường dẫn:** Luôn viết thường, không dấu, không khoảng trắng (vì GitHub Pages phân biệt chữ hoa/thường).

## 4. Quy tắc cho bộ đề Toán mới (thư mục `lop2/toan/`)
1. **Gom gọn 3 đề Toán cũ:** Di chuyển 3 file đề Toán đã hoàn thiện (`timo_grade2_review.html`, `itmc_grade2_review.html`, `timo_vqg_2627_g2.html`) vào thư mục `lop2/toan/` (chỉ cập nhật đường dẫn liên kết và nút `🏠 Trang chủ`, **không** thay đổi câu hỏi, giao diện hay khóa `localStorage` cũ).
2. **Tách khung & dữ liệu cho đề PDF mới:** Tất cả các đề Toán mới trích xuất từ file PDF đều dùng chung một khung giao diện `lop2/toan/toan_nang_cao.html`, đọc dữ liệu danh sách đề và câu hỏi từ `lop2/toan/data_toan.js`.
3. **Chuẩn chuyển đổi đề từ PDF vào `lop2/toan/data_toan.js`:**
   - **Hình vẽ:** Vẽ lại toàn bộ hình minh họa bằng **inline SVG sắc nét** (không dùng ảnh cắt mờ từ PDF).
   - **Hỗ trợ học tập:** Mọi câu hỏi đều phải có đầy đủ `💡 Gợi ý` và `📖 Lời giải chi tiết` viết rõ ràng, dễ hiểu cho học sinh Lớp 2.
   - **Khóa lời giải 100%:** Giữ nguyên cơ chế khóa lời giải đến khi hoàn thành 100% số câu của đề (và bấm Nộp bài ở chế độ Thi thử); nút `💡 Gợi ý` và `🔒/📖 Lời giải` luôn hiển thị ở cả Luyện tập & Thi thử.
   - **Lưu tiến độ riêng & cố định `id`:** `lop2/toan/toan_nang_cao.html` dùng khóa `localStorage` riêng biệt (không đụng khóa của 3 đề Toán cũ hay Tiếng Anh), và **tuyệt đối không đổi `id` của các đề/câu hỏi cũ** khi thêm đề mới vào `data_toan.js` để không làm mất dữ liệu đã làm của bé.

## 5. Lộ trình mở rộng tiếp theo
- Gom 3 đề Toán cũ vào `lop2/toan/` và xây dựng cặp `lop2/toan/toan_nang_cao.html` + `lop2/toan/data_toan.js` cho các đề Toán nâng cao mới từ PDF.
- Bổ sung môn Tiếng Việt Lớp 2 (`lop2/tieng_viet.html`) vào `lop2/index.html` khi có nội dung.
- Mở rộng thêm các khối lớp `/lop3/` và `/lop4/` cho các năm học tới.

## 6. Nguyên tắc cho AI khi chỉnh sửa
- Đọc kỹ file này trước khi thao tác; giữ nguyên `HUONG_DAN_AI.md` ở thư mục gốc.
- Chỉ tạo mới hoặc chỉnh sửa đúng file được người dùng chỉ định, không tự ý viết lại hay làm xáo trộn giao diện/câu hỏi của các file đã hoàn thiện.
