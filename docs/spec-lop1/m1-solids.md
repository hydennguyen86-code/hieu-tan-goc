# SPEC: `m1-solids` — Khối lập phương, khối hộp chữ nhật

## 1. Ý chính
- Khối là vật cầm được trên tay, khác với hình phẳng dẹt trên giấy.
- Khối lập phương có các mặt đều là hình vuông bằng nhau (con xúc xắc, khối ru-bích, hộp quà).
- Khối hộp chữ nhật có các mặt là hình chữ nhật dài hẳn (hộp sữa, viên gạch, hộp khăn giấy, hộp bút).
- Xoay khối đặt đứng hay đặt nằm, hoặc đổi kích cỡ to nhỏ thì tên khối không thay đổi.
- Biết ghép và đếm đủ số khối lập phương nhỏ trong một hình ghép đơn giản (≤ 8 khối, thấy đủ mọi khối).

## 2. Ngộ nhận học sinh lớp 1 hay gặp
- Gọi khối lập phương là hình vuông (nhầm hình phẳng với hình khối).
- Thấy hộp sữa đặt nằm và đặt đứng tưởng là hai loại khối khác nhau.
- Nghĩ khối lập phương nhỏ không còn là khối lập phương như khối to.
- Đếm sót khối ở tầng dưới khi đếm hình ghép nhiều tầng.

## 3. Hai kĩ năng
1. `m1-so-identify` — **Nhận dạng khối lập phương, khối hộp chữ nhật** / **Identify cubes and cuboids**
   - Câu: `hook`, `w-cube-vs-flat`, `w-cuboid-pick`, `p-size-err`, `p-turn-whatif`, `a-gift-box`, `a-pencil-box`
2. `m1-so-count` — **Đếm khối lập phương trong hình ghép** / **Count cubes in built shapes**
   - Câu: `p-count-cubes`, `p-connect-count`

*(Mọi câu của bài có mặt đúng một lần trong 2 kĩ năng trên.)*

## 4. Nguồn và nguyên tác
- **Nguồn tham khảo**: Chương trình Giáo dục phổ thông 2018 (Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo), môn Toán lớp 1 — mạch Hình học và Đo lường (*CHỜ ĐỐI CHIẾU SGK Toán 1 — Kết nối tri thức với cuộc sống*).
- **Nguyên tác**: Toàn bộ lời văn, 9 câu hỏi, 5 thẻ ôn, mô phỏng `m1-solids/sort` và hình vẽ SVG (dùng hàm `solid3D` tự viết) đều soạn mới hoàn toàn, không dùng lại hay chuyển thể tài nguyên bên thứ ba.


## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 1 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
