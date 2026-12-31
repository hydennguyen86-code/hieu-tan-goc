# SPEC — `s4-fungi`: Nấm quanh ta: ăn được, làm hỏng, có độc

- **Lớp / Môn:** Khoa học 4 (`natsci`)
- **Trạng thái SGK:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT).

## 1. Bốn ý chính
1. Nấm là sinh vật nhưng không phải cây: không có lá xanh, không tự làm ra thức ăn từ ánh sáng, sống nhờ gỗ mục, đất, thức ăn.
2. Nấm có nhiều dạng (nấm mũ như nấm rơm, nấm hương; nấm men; nấm mốc) và nhiều nấm có ích (làm thức ăn, nấm men làm bánh mì nở).
3. Nấm mốc mọc nhanh nơi ẩm ấm, làm hỏng thức ăn và có loại gây hại: thức ăn mốc thì bỏ cả miếng, không ngửi, không cắt bỏ chỗ mốc để ăn phần còn lại.
4. Nấm mọc hoang có thể rất độc mà nhìn không phân biệt được (kể cả nấm màu trắng): tuyệt đối không hái, không ăn; lỡ ăn nấm lạ phải báo ngay người lớn đưa đi khám dù chưa thấy đau.

## 2. Ngộ nhận lớp 4 được tháo gỡ
- “Nấm là một loại cây xanh.” → Tháo gỡ ở `hook`, chuỗi *Nấm không phải cây* và `p-dark-room`.
- “Nấm chỉ toàn có hại.” → Tháo gỡ ở `c-yeast`, chuỗi *Nấm có ích quanh ta* và `p-forest-help`.
- “Cắt bỏ chỗ mốc trên bánh mì là phần còn lại ăn được.” → Tháo gỡ ở `p-error-mold` và trò `s4-fungi/bread` (nhiệm vụ đoán trước tủ lạnh).
- “Nấm màu trắng thì lành / sâu ăn được là lành / nấu chín là hết độc.” → Tháo gỡ ở callout `myth` và `a-wild-garden`.

## 3. Hai kĩ năng đề xuất (mọi câu chấm điểm có mặt đúng một lần)
1. **`s4-fu-nature`** — *Đặc điểm và ích lợi của nấm* / *Nature and uses of fungi*
   - Câu: `c-yeast`, `c-not-fungi`, `p-dark-room`, `p-forest-help`, `p-no-yeast` (5 câu)
2. **`s4-fu-safety`** — *Phòng mốc và tránh nấm độc* / *Mould and wild mushroom safety*
   - Câu: `p-error-mold`, `a-wild-garden`, `a-humid-store` (3 câu)

## 4. Nguồn tham khảo & lời khuyên sức khoẻ
- Chương trình Giáo dục phổ thông môn Khoa học (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT), mạch Nấm (lớp 4).
- **An toàn thực phẩm mốc (bỏ cả miếng bánh mì mốc, không ngửi đồ mốc):** USDA Food Safety and Inspection Service (FSIS), *Molds on Food: Are They Dangerous?* — `https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/molds-food-are-they-dangerous`
- **Phòng ngừa và xử trí ngộ độc nấm (không ăn nấm lạ kể cả nấm màu trắng, không tin mẹo sâu ăn hay nấu chín, lỡ ăn phải đi khám ngay):** Sở Y tế Lai Châu (nguồn Cục An toàn thực phẩm — Bộ Y tế), *Cách phân biệt và phòng ngừa ngộ độc nấm* — `https://soyte.laichau.gov.vn/ttksbenhtat/video-clip/cach-phan-biet-va-phong-ngua-ngo-doc-nam.html`
- Nguyên bản: biên soạn mới 100% văn bản, câu hỏi, mô phỏng và hình SVG; không trùng bối cảnh với `b6-protists-fungi`, `b6-lab-microbes` hay `s4-food-label`.

## 5. Claude sửa khi ghép
Claude mở được trang Sở Y tế Lai Châu ngày 29/12/2026: trang có nói không ăn nấm hoang kể cả nấm trắng và đưa cả người chưa có triệu chứng đi khám; không thấy phần nói về sâu ăn hay nấu chín. Trang USDA chặn truy cập tự động nên chưa kiểm được. Chưa có người làm nghề y đọc. Các thay đổi khác ghi trong mô tả bản nháp của lô 264.
