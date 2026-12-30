# SPEC — `m4-parallel-lines` (Toán lớp 4)

- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK`
- **Tiêu đề**: Hai đường thẳng vuông góc, song song; hình bình hành, hình thoi (`Perpendicular and parallel lines; parallelograms and rhombuses`)
- **Lớp / Môn**: Lớp 4 — Toán (`math`)
- **Bài học trước**: `m4-angles` (góc nhọn, góc vuông, góc tù, kiểm tra góc vuông bằng ê ke).
- **Tách phạm vi**: Không chứng minh, không góc so le/đồng vị (`m7-parallel`), không đường chéo hay dấu hiệu chứng minh lớp 8 (`m8-parallelogram`, `m8-rect-rhombus-square`), không tính diện tích, không dùng số thập phân, không dùng kí hiệu `⊥`, `∥`.

## 1. Ý chính
1. **Hai đường thẳng vuông góc**: cắt nhau tạo thành góc vuông, kiểm tra bằng ê ke (kể cả khi cả hai đường đặt nghiêng).
2. **Hai đường thẳng song song**: không bao giờ cắt nhau dù kéo dài mãi; khoảng cách giữa chúng ở mọi vị trí luôn bằng nhau.
3. **Hình bình hành**: có hai cặp cạnh đối diện song song và bằng nhau.
4. **Hình thoi**: có hai cặp cạnh đối diện song song và **bốn** cạnh bằng nhau (dù đứng bằng đỉnh hay nằm trên một cạnh).

## 2. Hiểu nhầm thường gặp
- Nghĩ hai đường vuông góc phải có một đường nằm ngang, một đường thẳng đứng (`hook`).
- Thấy hai đoạn thẳng chưa chạm nhau trên giấy thì kết luận ngay là song song (`explore` Đoán trước, `p-find-error`).
- Nghĩ hai đoạn dài ngắn khác nhau thì không song song (`c-tilted-parallel`, cặp 5 trong trò).
- Nghĩ hình thoi phải đứng bằng một đỉnh nhọn (`c-para-vs-rhom`).
- Nhầm hình có 4 cạnh bằng nhau chắc chắn là hình vuông hoặc hình chữ nhật (`p-whatif-equal`).

## 3. Kiểm tra tính toán hai cách
1. **Cặp 2 nghiêng vuông góc** (`(2,1)-(6,5)` và `(6,1)-(2,5)`):
   - Cách 1 (tích vô hướng nguyên): $\vec{u} = (4,4)$, $\vec{v} = (-4,4)$ → $4 \cdot (-4) + 4 \cdot 4 = 0$ (vuông góc), cắt tại $(4,3)$.
   - Cách 2 (hình học lưới ô): mỗi đoạn đi theo đường chéo ô vuông $45^\circ$ ngược chiều nhau → tạo góc $90^\circ$ khớp ê ke.
2. **Cặp đoán trước chưa chạm nhau** (`(1,2)-(4,2)` và `(1,5)-(4,4)`):
   - Cách 1 (phương trình đường thẳng): đường 1 là $y = 2$; đường 2 giảm $1$ ô khi sang phải $3$ ô ($y = 5 - \frac{x-1}{3}$). Cho $y = 2 \Rightarrow x = 10$.
   - Cách 2 (đếm ô khoảng cách): tại $x = 1$ cách $3$ ô; tại $x = 4$ cách $2$ ô; tại $x = 7$ cách $1$ ô; tại $x = 10$ cách $0$ ô (gặp nhau tại $(10,2)$).
3. **Tìm đỉnh thứ tư `C` của hình bình hành `ABCD`** (`A(1,4)`, `B(5,4)`, `D(2,1)`):
   - Cách 1 (cạnh đối song song và bằng nhau): `AB` nằm ngang dài $5 - 1 = 4$ ô sang phải → từ `D(2,1)` đếm sang phải $4$ ô được `C(6,1)`.
   - Cách 2 (tịnh tiến cạnh `AD` sang `BC`): từ `A(1,4)` tới `D(2,1)` đi sang phải $1$ ô, xuống $3$ ô → từ `B(5,4)` đi sang phải $1$ ô, xuống $3$ ô được `C(6,1)`.

## 4. Đề xuất 2 kỹ năng (skills) phủ đủ 8 câu chấm điểm
1. `m4-pl-lines` — **Đường thẳng vuông góc và song song** (`Perpendicular and parallel lines`):
   - `c-tilted-parallel`, `p-find-error`, `a-ladder`, `a-shelves`
2. `m4-pl-quads` — **Hình bình hành và hình thoi** (`Parallelograms and rhombuses`):
   - `c-para-vs-rhom`, `p-fourth-vertex`, `p-whatif-equal`, `p-rhombus-sticks`

*(Mỗi câu chấm điểm xuất hiện đúng 1 lần; tổng 8 câu chấm điểm + 1 câu mở đầu `hook` = 9 câu hỏi khác nhau).*

## 5. Nguồn tham khảo & bản quyền
- **Chương trình GDPT 2018 môn Toán lớp 4** (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT Việt Nam): nhận biết hai đường thẳng vuông góc, song song; nhận biết hình bình hành, hình thoi.
- **Bản quyền**: Toàn bộ lời văn song ngữ, hình SVG, widget `m4-parallel-lines/extend`, 9 câu hỏi và 5 thẻ ôn tập được biên soạn mới 100%, không dùng lại hay chuyển thể từ nguồn ngoài.

## Sau khi rà
- Trò chơi: nút Đo khoảng cách báo “hai đoạn dài khác nhau” cả ở các cặp đang cắt nhau, nơi hai đoạn đo dài bằng nhau; nay báo đúng theo hình. Ê ke to hơn và luôn nằm trong khung.
- Cặp 3 trong trò trùng với cặp ở mục Đoán trước, đã đổi sang cặp gặp nhau ở phía trái: `(9,1)-(6,2)` và `(9,5)-(6,3)`.
- Hình thoi vẽ lại cho bốn cạnh bằng nhau thật; Hình A, B ghi số đo đủ bốn cạnh.
- `p-find-error` trùng ý với mục Đoán trước, đổi thành “cắt nhau thì vuông góc”. `p-rhombus-diff` chỉ hỏi lại định nghĩa, đổi thành bài xếp que (`p-rhombus-sticks`). `a-crosswalk` có sẵn đáp án trong đề, đổi thành kiểm tra hai tấm kệ (`a-shelves`).
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 4 (máy này không có sách).
