# SPEC — `m1-shapes` (Hình vuông, tròn, tam giác, chữ nhật / Squares, circles, triangles and rectangles)

## 1. Ý chính
- Hình tròn không có cạnh thẳng.
- Hình tam giác có đúng 3 cạnh thẳng.
- Hình vuông có 4 cạnh thẳng dài bằng nhau.
- Hình chữ nhật có 4 cạnh thẳng, gồm 2 cạnh dài và 2 cạnh ngắn.
- Xoay hình, phóng to hay đổi màu không làm thay đổi tên hình.
- Chính xác hình học: mọi hình vuông vẽ đúng 4 cạnh bằng nhau và góc 90 độ kể cả khi xoay; hình chữ nhật trong bài có chiều dài ít nhất gấp rưỡi chiều rộng; không dùng thuật ngữ "góc vuông", "đỉnh", "song song"; không viết hay gợi ý "hình vuông không phải hình chữ nhật".

## 2. Ngộ nhận cần tháo gỡ
- Hình tam giác nghiêng hay lộn ngược thì không còn là tam giác.
- Hình vuông xoay nghiêng thành hình khác.
- Hình có cạnh cong (như lát dưa) vẫn gọi là hình tam giác.
- Gọi tên hình theo màu sắc hay kích thước to, nhỏ.

## 3. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), chủ đề *Làm quen với một số hình phẳng* (lớp 1). Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 1* (*Kết nối tri thức với cuộc sống*).
- Tài liệu khuôn mẫu nội bộ: `REPO-GOC/docs/LOP1-LOP2.md` (§2, §9), `REPO-GOC/lessons/m1-numbers-10/`, `REPO-GOC/lessons/m1-compare/`.
- Toàn bộ lời văn, câu hỏi, mô phỏng và hình SVG tự soạn mới hoàn toàn.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng, bao phủ 100% câu hỏi)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-sh-name` | Nhận biết bốn hình phẳng | Naming flat shapes | `w-sides`, `w-rect`, `p-curve`, `p-clock`, `a-door`, `a-sign` |
| `m1-sh-change` | Xoay, đổi cỡ và ghép hình | Turning, resizing and building shapes | `p-size`, `p-house` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
