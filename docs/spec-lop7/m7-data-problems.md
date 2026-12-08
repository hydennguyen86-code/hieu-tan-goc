# Đặc tả ngắn · `m7-data-problems` — Giải quyết vấn đề từ số liệu và biểu đồ

Toán 7 · yêu cầu cần đạt **T7-TK-3** (Hình thành và giải quyết vấn đề đơn giản xuất hiện từ các số liệu và biểu đồ thống kê đã có).
Owner: Claude · version 1 · nội dung do Gemini soạn, Claude rà và chuyển thành bài
(`Gemini sua tieng Viet/bai-thieu-cau-de/m7-data-problems.md`, ngoài repo).

## Tham chiếu SGK

**CẦN KIỂM SGK**: Chương V · Thu thập và biểu diễn dữ liệu, phần nhận xét và giải quyết vấn đề từ biểu đồ trong Toán 7 KNTT tập một.
Chưa đối chiếu tên bài, số bài, số trang; không đoán. Manifest ghi `Toán 7 · Chương V (cần kiểm SGK)`.
Lưu ý phạm vi: SGK Bài 19 (bài `m7-data`) cho phép trục đứng không bắt đầu từ 0. Bài này không nói "phải bắt đầu từ 0";
bài dạy đọc số trên trục trước khi so sánh (test kiểm câu này).

## Kỹ năng

| Kỹ năng | Ý | Câu trong bài |
|---|---|---|
| `dp-check` | Phát hiện số liệu vô lí và biểu đồ gây hiểu lầm | c-pie-total, c-axis-line, p-connect, p-pie-105, p-axis-zero, p-walkers, p-negative, a-battery, a-sample |
| `dp-decide` | Đặt câu hỏi và đưa ra quyết định từ dữ liệu | p-question, p-electric, a-juice |

Cả hai gắn `T7-TK-3` (`js/yccd-toan7.js`). Ba câu đề thi của bài nằm ở bộ luyện `luyen-them-du-lieu`
(`drills/toan-ky-nang-them.js`): Chương V thuộc học kỳ 1, ngoài lịch đề tháng (Chương VI–X) và đề ôn cuối năm.

## Bàn thí nghiệm `m7-data-problems/data-check`

- Chỉnh trục biểu đồ: số liệu 98 và 100 (triệu đồng); thanh trượt gốc trục 0 … 96, bước 4 (nguồn ghi 0 … 95; đổi thành 96 để khớp hình bước 1).
  Dòng đọc: cột T2 trông cao gấp (100 − s) : (98 − s) lần. Tự tích `axis-zero` khi s = 0.
- Soi lỗi số liệu: bảng lượt mượn 45, 52, −10, 48 (tích `bad-cell` khi chạm −10); quạt tròn 35/30/25/20 = 110%, nút ±5 mỗi phần (tích `pie-100` khi tổng 100%).
- Model thuần: `frame`, `barRects` (cao = (giá trị − gốc trục) × đơn vị), `slices` (chế độ `true`: pct × 3,6°, phần vượt 360° vẽ đỏ;
  chế độ `scaled`: pct : tổng × 360°, dùng cho hình minh hoạ để không lộ đáp án), `looks`, `badCounts`.

## Cách bổ sung

- A. Câu sinh: không dùng (câu tìm lỗi, nếu… thì sao và câu có hình soạn tay).
- B. Yêu cầu cần đạt: có (`T7-TK-3`).
- C. PhET: không có mô phỏng khớp.
- D. Nguồn mở: chỉ lấy ý từ Illustrative Mathematics 6–8 và OpenSciEd (đặt câu hỏi thống kê, biểu đồ gây hiểu lầm, quyết định dựa vào dữ liệu); tự viết lại, không chép chữ, hình hay bài tập.

## Thay đổi so với bản Gemini (có lý do)

- Mắt xích 1 và 3 tách thành hai thẻ hình mỗi khối (validate cần ≥ 2 thẻ mỗi `chain`); mắt xích 6 thành khối `figure` có chú thích.
  Thẻ "Vẽ lại từ 0" thêm câu "Trục cắt vẫn được dùng, miễn đọc số trên trục" để khớp SGK Bài 19.
- Thêm một câu `connect` (p-connect, góc ở tâm 144° + 108° + 72° + 72° = 396°) vì test bắt mọi bài có câu nối bài có hình.
- Rút ngắn 5 đáp án đúng (c-pie-total, c-axis-line, p-axis-zero, p-question, p-negative): bản gốc có 9/11 câu đáp án đúng dài nhất (giới hạn 40%).
- Lựa chọn đúng không có phản hồi riêng trong nguồn: phản hồi lấy từ lời giải.

## Nguồn tham khảo

- Illustrative Mathematics 6–8 (IM® K–12 Math, CC BY 4.0), các bài về câu hỏi thống kê và dữ liệu: chỉ lấy ý, không chép. Phiên bản, link và ngày đọc theo bản Gemini soạn; cần kiểm lại khi đưa lên trang "Nguồn tham khảo".
- OpenSciEd (CC BY-NC 4.0): chỉ lấy ý "dùng bằng chứng dữ liệu để quyết định", viết lại từ đầu.
- Mọi số liệu tự viết; không chép bảng hay biểu đồ của SGK.
