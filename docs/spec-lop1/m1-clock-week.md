# SPEC `m1-clock-week` — Giờ đúng và các ngày trong tuần

## 1. Ý chính
- Trên mặt đồng hồ có 12 số (từ 1 đến 12): **kim ngắn** (dày hơn) chỉ giờ, **kim dài** (mảnh hơn) chỉ đúng số 12 là **giờ đúng**.
- Một tuần có **7 ngày** theo thứ tự: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật; hết Chủ nhật lại quay về Thứ Hai.
- **Hôm qua** là ngày liền trước hôm nay; **ngày mai** là ngày liền sau hôm nay.
- Phạm vi lớp 1: chỉ giờ đúng (không nửa giờ, không phút, không "kém"), không tính khoảng thời gian, không số ngày trong tháng, không dùng 12 giờ làm câu hỏi.

## 2. Ngộ nhận lớp 1 cần sửa
- Nhìn kim dài chỉ số 12 rồi đọc nhầm là 12 giờ (`3 giờ` đọc thành `12 giờ`, `5 giờ` đọc thành `12 giờ`).
- Nhìn nhầm số lân cận trên mặt đồng hồ (`6 giờ` nhầm với `5 giờ`, `4 giờ` nhầm với `5 giờ`, `7 giờ` nhầm với `8 giờ`).
- Nghĩ sau Chủ nhật là hết tuần, không quay lại Thứ Hai.
- Nhầm lẫn giữa **hôm qua** (ngày liền trước) và **ngày mai** (ngày liền sau).

## 3. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Toán (ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch Hình học và Đo lường lớp 1: *Thời gian (giờ đúng, các ngày trong tuần)*.
- Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 1* (*Kết nối tri thức với cuộc sống*).
- Toàn bộ lời văn, câu hỏi, mô phỏng `m1-clock-week/day` và hình vẽ SVG được tự soạn mới hoàn toàn.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-cw-clock` | Xem giờ đúng trên đồng hồ | Reading o’clock times on a clock | `w-clock`, `p-clock-pick`, `p-error`, `p-whatif`, `a-dinner` |
| `m1-cw-week` | Các ngày trong tuần, hôm qua và ngày mai | Days of the week, yesterday and tomorrow | `w-week`, `p-connect`, `a-singing` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu lớp 1 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
