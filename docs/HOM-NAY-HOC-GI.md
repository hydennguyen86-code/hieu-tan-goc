# “Hôm nay học gì?” (thí điểm Toán 7)

Thẻ này hiện trên trang chủ của hồ sơ lớp 7, ngay dưới lời chào. Thẻ đưa ra **một** việc làm được ngay, kèm một câu lý do ngắn và nút bấm. Mã nằm ở `js/today.js`, test ở `tests/today.test.js` và `tests/e2e/today.js`.

## Dữ liệu dùng lại
- Tiến độ bài học (`profile.lessons`, `KL.mastery`): bài đang học dở, bài chưa đạt, bài tiếp theo.
- Nhật ký lỗi (`profile.mistakes`, `KL.guard.groups`): câu sai chưa sửa, xếp theo số lần sai và độ gần đây.
- Thẻ ôn giãn cách (`profile.cards`, `KL.srs.due`): thẻ đến hạn.
- Mới: `profile.today.followups`, danh sách câu cần hỏi lại vài ngày sau khi bé sửa lỗi. Dữ liệu lưu riêng theo hồ sơ, đồng bộ cùng các trường khác: `js/store.js`, `js/gold-sync.js`, `serve-learning.py`.

## Quy tắc chọn (lấy quy tắc đầu tiên khớp; chỉ tính bài Toán 7 và đề thi thử Toán 7)
1. **Hỏi lại bằng câu khác.** Bé sửa đúng một lỗi ngay lần đầu trong phần “Luyện lại”. Từ 3 ngày sau, thẻ mời làm **1 câu khác cùng kỹ năng**. Không bao giờ hỏi lại đúng câu đã sai, và ưu tiên câu bé chưa sai lần nào. Nếu ngân hàng câu không có câu khác cùng kỹ năng (ví dụ kỹ năng chỉ có một câu `p-perp`), thẻ không đặt lịch hỏi lại.
2. **Lỗi chưa sửa.** Chọn kỹ năng có tổng trọng số lỗi lớn nhất. Ví dụ: “Con còn nhầm dấu khi thay số âm vào đa thức. Luyện 2 câu, khoảng 3 phút.” Nút mở trang Luyện lại của bài đó. Số câu bằng số câu còn lỗi của bài; mỗi câu tính khoảng 1,5 phút.
3. **Có từ 5 thẻ Toán 7 đến hạn ôn trở lên** (nhiều kỹ năng đang chờ): ôn trước.
4. **Bài đang học dở:** học tiếp từ bước chưa xong. Bài chưa đạt thì làm lại phần Luyện tập.
5. **Có 1–4 thẻ đến hạn:** ôn.
6. **Bài tiếp theo** theo thứ tự mở khoá. Hồ sơ mới thì thẻ ghi “Bắt đầu Toán 7 với bài …”.
7. **Đã học hết** và không còn lỗi: thẻ báo như vậy.

Kỹ năng lấy từ bảng `SKILLS` trong `js/today.js`: 25 kỹ năng, phủ mọi câu kiểm tra, luyện tập và thực tế của 10 bài Toán 7. Test chặn câu chưa được xếp kỹ năng và câu nằm ở hai kỹ năng. Câu trong đề thi thử chưa gắn kỹ năng nên được tính theo tên đề.

## Trang phụ huynh
Mỗi hồ sơ lớp 7 có mục “Toán 7: kỹ năng bé từng vướng”. Mỗi dòng ghi số lần sai và trạng thái: còn bao nhiêu lỗi chưa sửa, đã sửa, ngày hẹn hỏi lại câu khác, hoặc kết quả lần hỏi lại (đúng ngay hay còn sai).

## Chưa làm
- Chỉ chạy cho lớp 7 và môn Toán. Muốn mở rộng thì cần thêm bảng kỹ năng cho môn khác.
- Bài Toán 7 mới trên nhánh `lop7-qwen-ra` chưa có trong bảng kỹ năng. Khi nhánh đó được gộp, test `skill table` sẽ báo các câu chưa được xếp kỹ năng.
