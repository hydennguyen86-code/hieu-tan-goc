# SPEC — `s4-keep-heat`: Giữ nóng, giữ lạnh: chăn có làm ấm không?

- **Lớp / Môn:** Khoa học 4 (`natsci`)
- **Trạng thái SGK:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT).

## 1. Bốn ý chính
1. Nhiệt luôn truyền từ nơi nóng hơn sang nơi lạnh hơn cho tới khi hai nơi có nhiệt độ bằng nhau.
2. Có vật dẫn nhiệt tốt (đồng, nhôm, sắt) và vật dẫn nhiệt kém (gỗ, nhựa, len, bông, xốp, không khí đứng yên).
3. Vật dẫn nhiệt kém làm nhiệt truyền **chậm lại**, nên giữ nóng được mà giữ lạnh cũng được.
4. Chăn, áo len không tự sinh ra nhiệt; chúng giữ lại nhiệt của cơ thể.

## 2. Ngộ nhận lớp 4 được tháo gỡ
- “Chăn tự sinh ra hơi ấm.” → Tháo gỡ ở `hook` (gấu bông đắp chăn vẫn ở 20 °C), chuỗi *Giữ nóng và giữ lạnh*, và câu `r-blanket`.
- “Quấn khăn/áo len quanh vật lạnh làm vật nóng lên nhanh hơn.” → Tháo gỡ ở trò `s4-keep-heat/wrap` (nước lạnh 5 °C & nhiệm vụ đoán trước người tuyết mặc áo len).
- “Vật dẫn nhiệt kém ngăn nhiệt 100%.” → Tháo gỡ ở callout `myth`.
- “Sờ sắt thấy lạnh hơn gỗ nên sắt có nhiệt độ thấp hơn (dù cùng trong bóng râm).” → Tháo gỡ ở `p-metal-wood`.

## 3. Hai kĩ năng đề xuất (mọi câu chấm điểm có mặt đúng một lần)
1. **`s4-kh-conduct`** — *Dẫn nhiệt tốt và kém* / *Conductors and insulators*
   - Câu: `c-direction`, `c-pot-bottom`, `p-pot-handle`, `p-metal-wood` (4 câu)
2. **`s4-kh-insulate`** — *Giữ nóng và giữ lạnh* / *Keeping hot and cold*
   - Câu: `p-flask`, `p-whatif-wrap`, `a-picnic-box`, `a-fluff-layers` (4 câu)

## 4. Nguồn tham khảo & an toàn
- Chương trình Giáo dục phổ thông môn Khoa học (Ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT), mạch Năng lượng — Nhiệt (lớp 4).
- An toàn: không rủ trẻ tự đun nước, cầm nồi nóng hay chạm hơi nước; nhiệm vụ ở nhà (`apply.mission`) chỉ dùng nước đá và khăn khô.
- Nguyên bản: biên soạn mới 100% văn bản, câu hỏi, mô phỏng và hình SVG; không trùng bối cảnh với `s3-heat`, `p8-heat-transfer` hay `s4-hot-car`.

## 5. Claude sửa khi ghép
Chưa đối chiếu sách giáo khoa. Các thay đổi khác ghi trong mô tả bản nháp của lô 264.
