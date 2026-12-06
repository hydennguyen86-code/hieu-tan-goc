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
  - 98 mẫu cho 31 kỹ năng. Mỗi mẫu có test riêng chạy 600 seed, đáp số tính lại độc lập trong test.
  - Một agent độc lập đã rà cả 98 mẫu: không có đáp số sai. Lời nhắn lỗi không khớp giá trị, lăng trụ đáy 5–20 cạnh (vượt chương trình), số âm thiếu ngoặc, chữ in hoa đã sửa hết, mỗi điểm có test chặn.
  - Lỗi sai ra số thập phân vô hạn (ví dụ 1/3) được so khớp khi bé gõ làm tròn 2 chữ số (`tests/gen-real.test.js`).
  - Luồng `tests/e2e/gen-path-7.js`: luyện kỹ năng bằng câu sinh trên điện thoại, gõ đáp số âm bằng nút ±, số thập phân bằng dấu phẩy, lỗi sai điển hình có lời giải thích riêng.
- **B. Yêu cầu cần đạt.**
  - Chép **nguyên văn** từ văn bản Chương trình 2018 (Thông tư 32/2018/TT-BGDĐT), đối chiếu từng chữ bằng script, `checked: true`. Mỗi mã là một ô "Nội dung" của bảng yêu cầu cần đạt.
  - Toán 7: `js/yccd-toan7.js`, 21 mã, 68 yêu cầu, gắn đủ 49 kỹ năng (và sẵn 3 kỹ năng của PR #51).
  - Sinh 7 (KHTN 7, chủ đề Vật sống): 8 mã, 56 yêu cầu trong `js/skill-map-sinh7.js`, gắn đủ 22 kỹ năng.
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
- **T7-HK-1 (Bài 36, hình hộp chữ nhật và hình lập phương).** Bài `m7-prisms` vốn dạy chung Bài 36–37, nhưng chưa kỹ năng nào gắn mã này. Đã tách kỹ năng `box-cube`:
  - thêm 2 câu bài (đường chéo của hình hộp; diện tích giấy dán bốn mặt bên), bài lên phiên bản 4;
  - thêm 2 mẫu câu sinh (diện tích xung quanh hình hộp; năm kiểu hỏi về hình lập phương), chuyển 2 mẫu thể tích hình hộp sang kỹ năng này;
  - 5 câu đề thi thử học kỳ 2 về hình hộp, lập phương gắn sang `box-cube`.
- **Ô nhập số có nút "±"** cho lớp 6 trở lên. Bàn phím số thập phân của iPhone không có dấu trừ, nên trước đây 4 câu có đáp số âm không gõ được: `m6-integers` p-calc-add, p-calc-sub; `m7-powers` p-val; `m8-factoring` p-roots.

## 3. Còn lại

**Toán 7**
- Mã yêu cầu chưa có bài:
  - T7-HH-5 (bài toán hình học thực tiễn) và T7-TK-3 (vấn đề từ số liệu, biểu đồ): nên làm thành bước 6 "Thực tế" hoặc bộ luyện tổng hợp.
  - T7-HH-6, T7-XS-2: thực hành phòng máy, không cần làm trong app.
  - T7-DS-1 (biểu thức đại số): có khi PR #51 được gộp.
- Kỹ năng không tính bằng số nên câu sinh không giúp được, còn ít câu viết tay: `real-line` (2), `tri-perp` (1), `ang-proof`, `data-line`. Cần soạn thêm câu tay hoặc bộ luyện.
- Câu sinh cho kỹ năng của PR #51 (`pdiv-long`, `aexpr-words`): làm sau khi #51 được gộp.
- 42 kỹ năng Toán 7 chưa có câu trong đề thi thử. Đề thi thử hiện chỉ theo học kỳ 2.

**Sinh 7**
- K7-VS-1 (vai trò trao đổi chất): hai kỹ năng của Bài 21 (`b7-mt-exchange`, `b7-mt-energy`, PR #54); câu thi `k7-metab` gắn vào `b7-mt-exchange`.
- Văn bản chỉ có 8 ô, nên 6 kỹ năng quang hợp và hô hấp dùng chung K7-VS-2.
- Sinh 7 chưa có câu sinh. Hiếm khi cần, trừ tính toán đơn giản về hô hấp hay quang hợp.

**Vật lý 7 và Hoá 7 (Codex)**
- Chưa gắn yêu cầu cần đạt. Cần tệp riêng như `js/yccd-toan7.js`, gắn qua `KL.skillMap.yccdOf.vatly7` / `.hoahoc7`. `js/today.js` đã tự đọc.
- Câu sinh cho bài có công thức: tốc độ `v = s : t`, khoảng cách tiếng vang, khối lượng phân tử. Dùng `num: 'real'`.
- PhET: `p7-magnet` / `p7-electromagnet` có thể dùng "Nam châm và nam châm điện" nếu có bản tiếng Việt.

**Chung**
- Nguồn nguyên văn: Toán (hoatieu.vn, bản Chương trình môn Toán), KHTN (PDF chính thức đăng lại ở cm.pek.edu.vn và thuvienhoclieu.vn, đối chiếu thêm accgroup.vn). Bản gốc KHTN viết "chất kính thích"; app giữ nguyên chữ của văn bản.
