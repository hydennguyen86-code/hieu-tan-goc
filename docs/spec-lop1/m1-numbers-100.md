# SPEC — `m1-numbers-100` (Các số đến 100 / Numbers to 100)

## 1. Ý chính
- 10 que tính bó thành 1 bó là 1 chục.
- Số có hai chữ số gồm mấy chục và mấy đơn vị (ví dụ 34 gồm 3 chục và 4 đơn vị).
- Chữ số đứng trước chỉ số chục, chữ số đứng sau chỉ số đơn vị, nên 34 khác 43.
- 10 chục gộp lại là 100.
- Khi so sánh hai số có hai chữ số, xem chữ số chỉ chục đứng trước.
- Không dùng phép cộng, trừ có nhớ, không vượt quá 100, không dùng thuật ngữ "hàng chục" hay "giá trị theo vị trí".

## 2. Ngộ nhận cần tháo gỡ
- Viết "ba mươi tư" hay "bảy mươi lăm" thành `304`, `705` (ghi dư chữ số 0 ở giữa).
- Đổi chỗ hai chữ số (ví dụ viết `54` thành `45` hay `67` thành `76`).
- Nghĩ `19` lớn hơn `21` hoặc `49` lớn hơn `51` vì thấy chữ số `9`.
- Đếm 1 bó chục hay 1 hộp 10 cây như đếm 1 que rời.

## 3. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), chủ đề *Các số trong phạm vi 100* (lớp 1). Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 1* (*Kết nối tri thức với cuộc sống*).
- Tài liệu khuôn mẫu nội bộ: `REPO-GOC/docs/LOP1-LOP2.md` (§2, §9), `REPO-GOC/lessons/m1-numbers-10/`, `REPO-GOC/lessons/m1-compare/`.
- Toàn bộ lời văn, câu hỏi, mô phỏng và hình SVG tự soạn mới hoàn toàn.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng, bao phủ 100% câu hỏi)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-nh-tens` | Chục, đơn vị và số đến 100 | Tens, ones and numbers to 100 | `w-bundle`, `p-read`, `p-error`, `p-whatif`, `a-pencils` |
| `m1-nh-compare` | So sánh các số đến 100 | Comparing numbers to 100 | `w-compare`, `p-compare-big`, `a-stickers` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
