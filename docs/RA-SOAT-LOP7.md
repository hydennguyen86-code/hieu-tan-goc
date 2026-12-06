# Rà soát lớp 7 theo cấu trúc mới (06/12/2026)

Cấu trúc của app: **7 bước gốc** cho mọi bài + **4 cách bổ sung** dùng linh động (xem mục "Cấu trúc của app" trong `AGENTS.md`):
A. câu hỏi sinh theo tham số · B. yêu cầu cần đạt (Chương trình 2018) · C. PhET · D. Illustrative Mathematics K–5 (chỉ Toán 1–5, không áp dụng cho lớp 7).

## 1. Trước đợt này

| Môn | 7 bước gốc (bài) | A. Câu sinh | B. Yêu cầu cần đạt | C. PhET | Lộ trình "Hôm nay học gì?" |
|---|---|---|---|---|---|
| Toán 7 | đủ bài SGK (Bài 28 chia đa thức ở PR #51) | chưa có | chưa có | chưa có | có |
| Vật lý 7 (Codex) | có | — | chưa có | 3 bài | có |
| Hoá 7 (Codex) | có | — | chưa có | 3 bài | có |
| Sinh 7 | đủ 9 bài (đợt 10 bổ sung Bài 28/31, 42) | — | chưa có | không có mô phỏng khớp | **chưa có** |

## 2. Đợt này đã làm (nhánh `lop7-cau-truc-moi`, nối tiếp PR #53)

- **A. Câu sinh Toán 7.** `js/gen.js` nhận thêm số âm và số thập phân (`num: 'real'`, `KL.gen.dec`). Ba tệp mẫu:
  - `js/gen-toan7-so.js`: số hữu tỉ, luỹ thừa, thứ tự tính, chuyển vế, căn bậc hai, làm tròn.
  - `js/gen-toan7-dai.js`: tỉ lệ thức, đại lượng tỉ lệ, đa thức, biểu đồ quạt, xác suất.
  - `js/gen-toan7-hinh.js`: góc, song song, tổng ba góc, tam giác cân, bất đẳng thức tam giác, trọng tâm, lăng trụ.
  - Mỗi mẫu có test riêng chạy 600 seed, đáp số tính lại độc lập trong test.
- **B. Yêu cầu cần đạt.**
  - Toán 7: `js/yccd-toan7.js`, 36 yêu cầu, gắn đủ 49 kỹ năng (và sẵn 3 kỹ năng của PR #51).
  - Sinh 7: 21 yêu cầu trong `js/skill-map-sinh7.js`.
  - Lời yêu cầu là tóm tắt, `checked: false`, chưa đối chiếu nguyên văn.
  - Bảng phủ (`docs/LO-TRINH-TOAN.md`, `docs/LO-TRINH-KHTN7.md`) báo yêu cầu nào chưa có bài.
- **Sinh 7 vào lộ trình** (`js/skill-map-sinh7.js`):
  - 22 kỹ năng cho cả 9 bài; mọi câu tính điểm thuộc đúng một kỹ năng.
  - Kiểm tra đầu vào 8 câu.
  - Luyện, ôn lại sau 3 ngày, báo cáo bố mẹ.
  - Phần Sinh tuỳ chọn của đề ôn học kỳ ghi bằng chứng.
  - Câu Sinh trong 5 đề thi thử KHTN 7 được gắn kỹ năng, có nút "Luyện phần này".
  - Luồng `tests/e2e/science7-path.js` chạy cả Sinh.
- **C. PhET cho Toán 7.** Đã mở từng mô phỏng để kiểm tên màn hình trong bản tiếng Việt:
  - `m7-order-transpose`: mô phỏng "Đẳng thức", màn Phép toán.
  - `m7-polynomial-operations`: mô phỏng "Đại số với mô hình diện tích", màn Biến số.
  - Đã loại: Plinko (xác suất), Đường thẳng số (chỉ có số nguyên), Sân chơi tỷ lệ (không dạy tỉ lệ thức).
- **Ô nhập số có nút "±"** cho lớp 6 trở lên. Bàn phím số thập phân của iPhone không có dấu trừ, nên trước đây 4 câu có đáp số âm không gõ được: `m6-integers` p-calc-add, p-calc-sub; `m7-powers` p-val; `m8-factoring` p-roots.

## 3. Còn lại

**Toán 7**
- Yêu cầu chưa có bài:
  - T7-SO-5: vấn đề thực tiễn với số hữu tỉ.
  - T7-HH-11: đường trung trực.
  - T7-HH-13: bài toán thực tiễn đo, vẽ.
  - T7-TK-3: quy luật từ số liệu.
  - T7-DS-1: có khi PR #51 được gộp.
- Kỹ năng không tính bằng số nên câu sinh không giúp được, còn ít câu viết tay: `real-line` (2), `tri-perp` (1), `ang-proof`, `data-line`. Cần soạn thêm câu tay hoặc bộ luyện.
- Câu sinh cho kỹ năng của PR #51 (`pdiv-long`, `aexpr-words`): làm sau khi #51 được gộp.
- 42 kỹ năng Toán 7 chưa có câu trong đề thi thử. Đề thi thử hiện chỉ theo học kỳ 2.

**Sinh 7**
- K7-VS-1 (khái niệm trao đổi chất) chưa có kỹ năng; câu thi `k7-metab` để trống có chủ ý.
- Sinh 7 chưa có câu sinh. Hiếm khi cần, trừ tính toán đơn giản về hô hấp hay quang hợp.

**Vật lý 7 và Hoá 7 (Codex)**
- Chưa gắn yêu cầu cần đạt. Cần tệp riêng như `js/yccd-toan7.js`, gắn qua `KL.skillMap.yccdOf.vatly7` / `.hoahoc7`. `js/today.js` đã tự đọc.
- Câu sinh cho bài có công thức: tốc độ `v = s : t`, khoảng cách tiếng vang, khối lượng phân tử. Dùng `num: 'real'`.
- PhET: `p7-magnet` / `p7-electromagnet` có thể dùng "Nam châm và nam châm điện" nếu có bản tiếng Việt.

**Chung**
- Đối chiếu nguyên văn văn bản Chương trình 2018 (Thông tư 32/2018) khi có văn bản, rồi đặt `checked: true`.
