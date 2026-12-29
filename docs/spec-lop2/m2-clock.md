# SPEC — `m2-clock`: Xem đồng hồ và tờ lịch (Toán 2)

## 1. Ý chính
- Trên mặt đồng hồ: kim ngắn chỉ giờ, kim dài chỉ phút; 1 giờ có 60 phút, 1 ngày có 24 giờ.
- Trong phạm vi lớp 2, chỉ đọc giờ khi kim dài chỉ số 12 (giờ đúng), số 3 (15 phút) và số 6 (30 phút hay giờ rưỡi).
- Khi kim dài quay tới số 6 (nửa giờ), kim ngắn dịch chuyển tới chính giữa hai số liền nhau (ví dụ 4 giờ 30 phút thì kim ngắn ở giữa số 4 và số 5).
- Buổi chiều có hai cách gọi giờ: cộng thêm 12 vào giờ chiều để ra cách gọi 24 giờ (ví dụ 3 giờ chiều = 15 giờ, 4 giờ chiều = 16 giờ, 5 giờ chiều = 17 giờ).
- Tờ lịch tháng cho biết thứ (từ Thứ Hai đến Chủ nhật) và ngày; một tháng có 28, 29, 30 hoặc 31 ngày.

## 2. Ngộ nhận học sinh lớp 2 thường gặp
- Nhầm lẫn kim ngắn với kim dài (đọc 7 giờ thành 12 giờ).
- Thấy kim dài chỉ số 3 liền đọc là "3 phút", thấy chỉ số 6 liền đọc là "6 phút".
- Thấy kim ngắn nằm giữa số 4 và số 5 (hoặc giữa 8 và 9) liền đọc thành giờ lớn hơn (5 giờ rưỡi thay vì 4 giờ rưỡi).
- Nhầm cách đổi giờ chiều 24 giờ: thấy "4 giờ chiều" ghép thành "14 giờ", hoặc thấy "17 giờ" bỏ số 1 thành "7 giờ chiều".
- Nghĩ ngày cuối tháng luôn nằm ở cột Chủ nhật hoặc đọc nhầm cột thứ liền kề trên tờ lịch.

## 3. Mô phỏng `m2-clock/hands`
- Mục 1 (Đặt giờ): nút `− 1 giờ`, `+ 1 giờ` (xoay vòng 1..12, không bị khoá) và 3 nút đặt kim dài ở số 12, 3, 6. Góc kim tính bằng công thức chính xác (`minute = m * 6`, `hour = (h % 12) * 30 + m * 0.5`).
- Mục 2 (Đoán kim): dự đoán vị trí kim ngắn lúc 9 giờ 30 phút trước khi mở kim; trước khi bấm "Xem đồng hồ", mặt đồng hồ chỉ có 12 số và dấu `?`, không lộ kim và không ghi sẵn đáp án.
- Mục 3 (Giờ chiều): đổi 3 giờ chiều sang cách gọi 24 giờ (15 giờ).
- Mọi giờ và tháng trong phần mở bài, trò chơi và chuỗi giải thích đều khác hoàn toàn đáp số của các câu hỏi kiểm tra, luyện tập và vận dụng.

## 4. Nguồn tham khảo
- Chương trình Giáo dục phổ thông môn Toán (ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), phần Đo lường — Lớp 2 (xem đồng hồ khi kim phút chỉ số 3, số 6; giờ buổi chiều; xem lịch tháng).
- Trạng thái đối chiếu: **CHỜ ĐỐI CHIẾU SGK** (chưa đối chiếu tên bài, số bài và thuật ngữ cụ thể trong SGK Toán 2 bộ Kết nối tri thức với cuộc sống).
- Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều được soạn mới hoàn toàn, không sao chép hay chuyển thể từ nguồn bên ngoài.

## 5. Hai kĩ năng đề xuất
1. **`m2-ck-time`**
   - Tên Việt: Xem đồng hồ giờ đúng, 15 phút, 30 phút và giờ chiều
   - Tên Anh: Reading clocks to o'clock, 15 and 30 minutes, and afternoon hours
   - Danh sách id câu: `w-quarter`, `w-afternoon`, `p-half`, `p-error`, `p-whatif`, `a-football`

2. **`m2-ck-calendar`**
   - Tên Việt: Xem thứ và ngày trên tờ lịch tháng
   - Tên Anh: Reading days and dates on a monthly calendar
   - Danh sách id câu: `p-calendar`, `a-trip`

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
