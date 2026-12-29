# SPEC-m2-money — Làm quen với tiền Việt Nam

- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK` (soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, môn Toán lớp 2, chủ đề *Đo lường*; chưa đối chiếu tên bài, số bài và câu chữ chi tiết với SGK *Toán 2 — Kết nối tri thức*).
- **Đối tượng**: Học sinh lớp 2 (7–8 tuổi), máy đọc to toàn bộ màn hình, mỗi câu hỏi đúng 3 thẻ đáp án kèm hình vẽ trực quan.

## Ý chính
1. Tiền Việt Nam có đơn vị là **đồng**; mỗi tờ tiền ghi rõ mệnh giá để biết giá trị.
2. Giá trị tờ tiền phụ thuộc vào con số ghi trên tờ, không phụ thuộc kích thước to nhỏ hay số lượng tờ.
3. Có thể đổi nhiều tờ nhỏ lấy một tờ lớn ngang giá (ví dụ hai tờ 500 đồng bằng một tờ 1 000 đồng).
4. Bài dùng bốn mệnh giá tập đếm `100`, `200`, `500`, `1 000` đồng (tổng ≤ `1 000` đồng) trong trò chơi cửa hàng đồ chơi giấy; nêu rõ ngoài đời hiện nay thường gặp tờ mệnh giá lớn hơn. Nhặt được tiền rơi thì đưa người lớn.

## Hiểu nhầm thường gặp
- Nghĩ nhiều tờ hơn (ví dụ 4 tờ 100 đồng) thì nhiều tiền hơn 1 tờ 500 đồng.
- Nghĩ tờ vẽ dài hơn hay nhiều màu hơn thì giá trị lớn hơn.
- Đếm số tờ thay vì cộng mệnh giá từng tờ.
- Cộng hai tờ 200 thành 400 rồi quên cộng thêm tờ 100 đồng còn lại.

## Lưu ý sư phạm và tế nhị
- Tờ tiền vẽ cách điệu (hình chữ nhật màu nhạt, số lớn, chữ `đồng`, ghi `tiền tập đếm`), **không vẽ giống tiền thật**, không chân dung, không quốc huy, không số sê-ri.
- Không so sánh giàu nghèo, không nhắc tiền mừng tuổi nhiều ít, không cá cược, không khuyên trẻ giữ tiền một mình.

## Nguồn tham khảo
- Bộ Giáo dục và Đào tạo (2018), *Chương trình Giáo dục phổ thông môn Toán* (ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch *Đo lường* lớp 2.
- Toàn bộ lời văn, câu hỏi, mô phỏng `m2-money/wallet` và hình vẽ SVG đều tự soạn mới hoàn toàn, không trùng số hay câu hỏi của `m3-money`.

## Đề xuất 2 kỹ năng (skills)
1. `m2-mo-read` — Nhận biết đơn vị đồng, đọc mệnh giá và so sánh tổng giá trị hai nhóm tiền khác số tờ:
   - Câu hỏi thuộc kỹ năng: `hook`, `w-read`, `p-error`, `p-compare`, `a-found`
2. `m2-mo-count` — Cộng tổng các tờ tiền tập đếm và đổi tiền ngang giá trong phạm vi 1 000 đồng:
   - Câu hỏi thuộc kỹ năng: `w-swap`, `p-whatif`, `p-swap2`, `a-toyshop`


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
