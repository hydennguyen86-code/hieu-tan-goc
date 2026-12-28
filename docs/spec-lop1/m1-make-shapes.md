# SPEC: `m1-make-shapes` — Ghép hình: từ hình nhỏ thành hình mới

## 1. Phạm vi & Ý chính
- **Môn / Lớp**: Toán lớp 1 (học sinh 6–7 tuổi, chưa đọc trôi, nghe đọc to và chạm thẻ hình).
- **Ý chính**:
  1. Hai hay nhiều hình nhỏ ghép sát nhau tạo thành một hình mới.
  2. Ghép khít nghĩa là các miếng đặt sát cạnh, không còn khe hở và không đè lên nhau.
  3. Từ cùng các miếng ghép, xếp theo cách khác nhau có thể tạo ra hình khác nhau.
  4. Một hình to cũng có thể cắt hoặc gấp thành các hình nhỏ hơn.
- **Ranh giới**: Chỉ dùng hình vuông, hình chữ nhật, hình tam giác và hình tròn (để minh hoạ ghép không kín). Không dạy tên tứ giác, hình thang, hình bình hành; không dạy diện tích, góc hay đối xứng. Tránh trùng với `m1-shapes` (nhận diện, đếm cạnh, xoay hình) và `m1-solids`.

## 2. Ngộ nhận thường gặp
1. Xoay miếng ghép đi thì thành hình khác hoặc không đặt vừa khung.
2. Hai hình tam giác chỉ ghép được thành hình tam giác (không biết ghép thành hình vuông).
3. Chỗ hở nhỏ hoặc miếng đè nhẹ lên nhau vẫn là ghép khít.
4. Khi đếm số miếng ghép dễ bỏ sót miếng nằm nghiêng hoặc miếng khác màu.
5. Tưởng hình tròn có thể lát kín mặt phẳng không chừa khe hở.

## 3. Nguồn & Phiên bản tham khảo
- Chương trình Giáo dục phổ thông môn Toán 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Hình học và đo lường lớp 1 (CHỜ ĐỐI CHIẾU SGK Toán 1 – Kết nối tri thức với cuộc sống).
- Khuôn mẫu ứng dụng nội bộ `Hiểu Tận Gốc` (`REPO-GOC/docs/LOP1-LOP2.md`, `REPO-GOC/lessons/m1-compare/`, `REPO-GOC/tests/visual-first.test.js`).
- Toàn bộ lời văn song ngữ Việt–Anh, câu hỏi, hình vẽ SVG và trò `m1-make-shapes/puzzle` tự biên soạn mới 100%.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng, phủ đủ từng câu một lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-ms-fit` | Ghép khít và nhận biết miếng ghép | Fitting pieces tightly and spotting parts | `w-fit-gap`, `w-missing`, `p-count`, `p-error` |
| `m1-ms-make` | Xếp hình mới và cắt, gấp hình | Rearranging, cutting and folding shapes | `p-rearrange`, `p-cut`, `a-tile`, `a-napkin` |


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
