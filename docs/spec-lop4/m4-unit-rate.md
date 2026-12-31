# SPEC-m4-unit-rate — Biết giá 3 cái, tìm giá 7 cái thế nào?

## 1. Ý chính
1. Khi các phần đều như nhau, biết tổng của nhiều phần thì chia để tìm giá trị của **một** phần trước.
2. Biết giá trị của một phần rồi thì nhân với số phần cần tìm để ra tổng mới.
3. Khi biết tổng mới và muốn tìm **số phần**, vẫn tìm giá trị một phần trước rồi lấy tổng mới chia cho giá trị một phần.
4. Cách rút về đơn vị chỉ đúng khi mọi phần đều như nhau (không áp dụng khi khác cỡ hay có khuyến mãi giảm giá theo số lượng).

## 2. Ngộ nhận học sinh lớp 4 thường gặp
- Mua thêm 4 cái thì chỉ cộng thêm 4 vào số tiền cũ.
- Lấy tổng của 3 cái nhân thẳng với 5 mà quên chia 3 để tìm giá 1 cái trước.
- Bài hỏi ngược (tìm số hộp) nhưng dừng lại ở số viên của 1 hộp hoặc đem nhân.
- Áp dụng cách nhân đều ngay cả khi có khuyến mãi giảm giá từ gói thứ 4.
- So sánh hai gói khác số lượng chỉ nhìn tổng tiền nhỏ hơn mà không tính giá 1 hộp.

## 3. Phạm vi
- Toán 4, bài toán liên quan đến rút về đơn vị; số cái tối đa 12; mọi phép chia đều hết; số tự nhiên (từ 10 000 tách nhóm 3 chữ số bằng dấu cách), không phân số, không số thập phân, không dùng từ "tỉ lệ thuận" hay "quy tắc tam suất".

## 4. Nguồn tham khảo và phiên bản
- **Chương trình Giáo dục phổ thông môn Toán** (ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch *Số và phép tính* lớp 4 (yêu cầu cần đạt: giải quyết được một số vấn đề gắn với việc giải các bài toán có đến hai hoặc ba bước tính, trong đó có bài toán liên quan đến rút về đơn vị).
- **CHỜ ĐỐI CHIẾU SGK**: Máy không có bản SGK Toán 4 (*Kết nối tri thức với cuộc sống*), chưa trích số trang SGK.
- **Tính nguyên gốc**: Toàn bộ câu hỏi, bối cảnh, mô phỏng `m4-unit-rate/bars` và hình SVG đều biên soạn mới 100%, không sao chép hay chuyển thể từ nguồn ngoài.

## 5. Hai kĩ năng đề xuất (mọi câu có mặt đúng một lần)
1. **`m4-ur-solve`** — VI: *Tính xuôi và hỏi ngược bằng cách rút về một phần* | EN: *Solve forward and inverse unitary problems*
   - Câu: `m4ur-c1`, `m4ur-c2`, `m4ur-p1`, `m4ur-a1`, `m4ur-a2` (5 câu)
2. **`m4-ur-reason`** — VI: *Hiểu lí do rút về một phần, soi lỗi và điều kiện áp dụng* | EN: *Explain the unit step, spot errors, and check equal-parts condition*
   - Câu: `hook`, `m4ur-p2`, `m4ur-p3`, `m4ur-p4` (4 câu)

*(Tổng cộng 9/9 câu: `hook`, `m4ur-c1`, `m4ur-c2`, `m4ur-p1`, `m4ur-p2`, `m4ur-p3`, `m4ur-p4`, `m4ur-a1`, `m4ur-a2` — mỗi câu xuất hiện đúng một lần.)*

## Claude đã sửa khi ghép (29/12/2026)
- Trò: đề tìm số phần thì con tự thêm cho đủ rồi kiểm tra, không chọn đáp số có sẵn; đề tính tổng phải đủ số phần mới được chọn.
- Viết lại câu c2, p1, p2, p3; hình tóm tắt và hình điều kiện có hình minh hoạ.
