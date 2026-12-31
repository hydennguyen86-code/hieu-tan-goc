# SPEC — `m4-smart-calc`: Đổi chỗ, nhóm lại: tính sao cho nhanh?

- **Lớp / Môn**: Toán 4 (`math`, `grade: 4`)
- **Trạng thái**: CHỜ ĐỐI CHIẾU SGK (Toán 4, Chương trình GDPT 2018 — Tính chất giao hoán, kết hợp của phép cộng, phép nhân và nhân một số với một tổng)
- **Bài liên quan**: `m4-expressions`

## 1. Ý chính của bài
1. Khi phép tính chỉ gồm dấu cộng (`+`) hoặc chỉ gồm dấu nhân (`×`), đổi chỗ và nhóm các số theo cách nào kết quả cũng không đổi.
2. Nên ghép các cặp số cộng ra tròn chục, tròn trăm, tròn nghìn (hoặc nhân ra 100 như `25 × 4`, `5 × 20`) trước để tính nhẩm nhanh.
3. Nhân một số với một tổng bằng nhân số đó với từng số hạng rồi cộng lại; chiều ngược lại áp dụng khi hai tích có chung một thừa số.
4. Phép trừ (`−`) và phép chia (`:` / `÷`) **không** đổi chỗ được và không được nhóm bừa qua dấu trừ.

## 2. Hiểu nhầm thường gặp
- Đổi chỗ hai số trong phép trừ (`25 − 13` thành `13 − 25`).
- Tính `a × (b + c)` chỉ nhân `a` với `b` mà quên nhân `a` với `c` (ví dụ `4 × (10 + 6)` ra `46`).
- Thêm 2 để làm tròn số hạng lên số tròn trăm nhưng quên trừ lại 2 ở cuối (`298 + 145` thành `445`).
- Nhóm bừa hai số tròn lại phía sau dấu trừ (`64 − 26 + 14` viết thành `64 − (26 + 14)`).
- Nghĩ chỉ được tính lần lượt từ trái sang phải mới đúng.

## 3. Kỹ năng đề xuất (2 kỹ năng, đủ 9 câu, mỗi câu xuất hiện đúng 1 lần)
1. **`m4-sc-group`**
   - Tên tiếng Việt: Đổi chỗ và nhóm số làm tròn để tính nhanh
   - Tên tiếng Anh: Swap and group round numbers for fast calculation
   - Câu hỏi: `m4sc-c1`, `m4sc-c2`, `m4sc-p2`, `m4sc-p3`, `m4sc-a1` (5 câu)
2. **`m4-sc-split`**
   - Tên tiếng Việt: Nhân một số với một tổng và gộp chung thừa số
   - Tên tiếng Anh: Multiply by a sum and combine a common factor
   - Câu hỏi: `hook`, `m4sc-p1`, `m4sc-p4`, `m4sc-a2` (4 câu)

*(Tổng cộng 9 câu: `hook`, `m4sc-c1`, `m4sc-c2`, `m4sc-p1`, `m4sc-p2`, `m4sc-p3`, `m4sc-p4`, `m4sc-a1`, `m4sc-a2` — mỗi câu xuất hiện đúng 1 lần.)*

## 4. Nguồn tham khảo & tuyên bố bản quyền
- **Nguồn tham khảo**:
  - `PROMPT-NC-NEON-273.md` và `LUAT-CHUNG-NEON.md` (tới luật 93) trong dự án *Hiểu Tận Gốc*.
  - Chuẩn kiến thức Toán lớp 4 (Chương trình GDPT 2018, Bộ GD&ĐT — chưa đối chiếu số trang SGK cụ thể, đánh dấu `CHỜ ĐỐI CHIẾU SGK`).
  - Đối chiếu bài liên quan `REPO-GOC/lessons/m4-expressions/lesson.js` để nối ý tự nhiên ở câu `m4sc-p4`.
- **Tuyên bố nguyên bản**: 100% nội dung bài học, câu hỏi, widget `m4-smart-calc/pairs`, hình vẽ SVG và bộ kiểm thử được viết mới và vẽ gốc hoàn toàn cho dự án *Hiểu Tận Gốc*; không sao chép hay chuyển thể hình ảnh, câu hỏi hay mô phỏng từ bất kỳ nguồn bên ngoài nào.

## Claude đã sửa khi ghép (29/12/2026)
- Trò: ghép cặp phải theo cách ít bước chưa tròn nhất mới xong; chỗ cắt ban đầu không nằm sẵn ở cột 10; đáp án không luôn ở giữa.
- Câu p4 đổi sang 5 × (a + 3); viết lại câu a2; vẽ lại hình ý 1, 2, 3 và hình tóm tắt.
