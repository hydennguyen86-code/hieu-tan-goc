# SPEC-m2-add-sub-1000 — Cộng, trừ trong phạm vi 1 000

- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK` (soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, môn Toán lớp 2, chủ đề *Số và phép tính*; chưa đối chiếu tên bài, số bài và câu chữ chi tiết với SGK *Toán 2 — Kết nối tri thức*).
- **Đối tượng**: Học sinh lớp 2 (7–8 tuổi), máy đọc to toàn bộ màn hình, mỗi câu hỏi đúng 3 thẻ đáp án kèm hình vẽ trực quan.

## Ý chính
1. Khi cộng, trừ số có ba chữ số: đặt thẳng cột trăm, chục, đơn vị và tính từ phải sang trái.
2. Khi cộng: đủ 10 đơn vị đổi thành 1 chục, đủ 10 chục đổi thành 1 trăm (mỗi phép tính trong bài có nhớ nhiều nhất một lần).
3. Khi trừ: nếu cột đơn vị không đủ thì **đổi 1 chục thành 10 đơn vị** (nhớ cột chục bớt đi 1), không dùng mẹo "mượn".
4. Biết ước lượng theo số tròn trăm để kiểm tra nhanh kết quả có hợp lí không.

## Hiểu nhầm thường gặp
- Quên cộng số nhớ sang cột bên trái.
- Viết cả hai chữ số vào một cột (ví dụ `4 612` thay vì `472`).
- Lấy số lớn trừ số bé trong từng cột bất kể trên dưới.
- Đặt lệch cột khi hai số không cùng số chữ số (`425 + 34`).
- Đổi 1 chục thành 10 đơn vị nhưng quên bớt đi 1 ở cột chục.

## Nguồn tham khảo
- Bộ Giáo dục và Đào tạo (2018), *Chương trình Giáo dục phổ thông môn Toán* (ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch *Số và phép tính* lớp 2.
- Toàn bộ lời văn, câu hỏi, mô phỏng `m2-add-sub-1000/blocks` và hình vẽ SVG đều tự soạn mới hoàn toàn.

## Đề xuất 2 kỹ năng (skills)
1. `m2-at-add` — Đặt tính thẳng cột, cộng trong phạm vi 1 000 (nhớ 1 lần) và ước lượng tròn trăm:
   - Câu hỏi thuộc kỹ năng: `hook`, `w-add`, `p-whatif`, `p-align`, `p-est`, `a-garden`
2. `m2-at-sub` — Trừ trong phạm vi 1 000 bằng cách đổi 1 chục thành 10 đơn vị và phát hiện lỗi sai:
   - Câu hỏi thuộc kỹ năng: `w-sub`, `p-error`, `a-chairs`


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
