# SPEC · `s2-family-work` — Gia đình nhiều thế hệ và công việc của người lớn

## 1. Ý chính
- Các thế hệ trong gia đình: ông bà là thế hệ thứ nhất, bố mẹ là thế hệ thứ hai, con là thế hệ thứ ba; nhà có hai, ba hay bốn thế hệ đều là gia đình trọn vẹn.
- Sơ đồ gia đình xếp những người cùng thế hệ (như ông và bà, bố và mẹ, hay hai anh em) trên cùng một hàng.
- Người lớn làm nhiều công việc khác nhau: có việc được trả lương, có việc tình nguyện không nhận tiền; công việc nào giúp ích cho mọi người đều đáng quý và không gắn với giới tính.
- Mọi người trong gia đình quan tâm, chia sẻ việc nhà theo sức của mình.

## 2. Phạm vi & lưu ý tế nhị
- Phạm vi: 2 đến 4 thế hệ, mỗi hàng 1 đến 4 người. Không dạy họ nội, họ ngoại, cách gọi cô dì chú bác (lớp 3); không có bài toán tính tuổi.
- Tế nhị: mọi kiểu gia đình (sống với ông bà, với một người bố hoặc mẹ, bố mẹ đi làm xa) đều trọn vẹn; không hỏi về nhà riêng của người học; không gắn nghề với nam hay nữ; không so sánh lương hay nghề nào cao thấp.

## 3. Ngộ nhận cần tháo gỡ
- Nghĩ nhà đông người thì chắc chắn nhiều thế hệ hơn (thực ra hai anh em cùng một thế hệ).
- Nghĩ mỗi người là một thế hệ hoặc anh chị lớn tuổi hơn là khác thế hệ với em.
- Nghĩ nhà ít người (như hai bố con) là gia đình "thiếu".
- Nghĩ việc tình nguyện không nhận lương thì không phải là công việc thật sự.
- Nghĩ việc nhà chỉ là việc của mẹ hoặc chỉ người lớn mới làm được.

## 4. Nguồn tham khảo
- Chương trình Giáo dục phổ thông môn Tự nhiên và Xã hội (ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch nội dung "Gia đình" lớp 2.
- Chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (bộ Kết nối tri thức với cuộc sống) vì máy không có tệp SGK — đã ghi rõ `CHỜ ĐỐI CHIẾU SGK` ở đầu `lesson.js`.
- Toàn bộ lời văn, câu hỏi, mô phỏng `s2-family-work/tree` và hình vẽ SVG được tự soạn mới hoàn toàn, không dùng lại hay chuyển thể nguồn bên ngoài.

## 5. Kĩ năng đề xuất (đúng 2 kĩ năng, bao phủ mọi câu hỏi đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu hỏi |
|---|---|---|---|
| `s2-fw-generations` | Nhận biết các thế hệ và sơ đồ gia đình | Recognise family generations and trees | `w-gen-row`, `p-error`, `p-whatif`, `p-family-type` |
| `s2-fw-work-share` | Tôn trọng công việc và chia sẻ việc nhà | Value all helpful work and share chores | `w-work-val`, `p-jobs`, `a-chores`, `a-volunteer` |

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
