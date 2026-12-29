# SPEC `m1-add-sub-100` — Cộng, trừ trong phạm vi 100

## 1. Ý chính
- Cộng, trừ **không nhớ** trong phạm vi 100 (mọi số từ 0 đến 99, tổng đơn vị ≤ 9, chữ số đơn vị số bị trừ ≥ chữ số đơn vị số trừ).
- Khi cộng thêm que rời (ví dụ `32 + 5 = 37`), chỉ số que rời đổi, số bó chục giữ nguyên.
- Khi cộng thêm bó chục (ví dụ `32 + 20 = 52`), chỉ số bó chục đổi, số que rời giữ nguyên.
- Cộng hai số hai chữ số: bó cộng bó, que rời cộng que rời (`32 + 25 = 57`).
- Trừ là lấy bớt đi: bớt bó từ bó, bớt que rời từ que rời (`58 − 3 = 55`, `58 − 20 = 38`, `58 − 23 = 35`).
- Không dùng thuật ngữ "hàng chục", "có nhớ", "giá trị theo vị trí"; không đặt tính dọc phức tạp.

## 2. Ngộ nhận lớp 1 cần sửa
- Cộng số một chữ số vào số chục (`32 + 5 = 82`, `41 + 5 = 91`, `23 + 4 = 63`).
- Cộng hoặc trừ số tròn chục như que rời (`42 + 30 = 45`, `64 − 20 = 62`).
- Đổi ngược vị trí số bó và số que khi viết kết quả (`23 + 41 → 46`, `78 − 35 → 34`).
- Quên bớt phần bó chục hoặc quên cộng phần hộp chục (`56 − 14 → 52`, `34 + 25 → 39`, `87 − 24 → 83`).

## 3. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Toán (ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch Số và Phép tính lớp 1: *Phép cộng, phép trừ trong phạm vi 100 (không nhớ)*.
- Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 1* (*Kết nối tri thức với cuộc sống*).
- Toàn bộ lời văn, câu hỏi, mô phỏng `m1-add-sub-100/bundles` và hình vẽ SVG được tự soạn mới hoàn toàn.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-ah-add` | Cộng không nhớ trong phạm vi 100 | Adding within 100 without regrouping | `w-add-ones`, `p-add-two`, `p-error`, `a-crayons` |
| `m1-ah-sub` | Trừ không nhớ trong phạm vi 100 | Subtracting within 100 without regrouping | `w-sub-tens`, `p-whatif`, `p-connect`, `a-books` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu lớp 1 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
