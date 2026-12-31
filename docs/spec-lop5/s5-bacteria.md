# SPEC — `s5-bacteria`: Vi khuẩn quanh ta: có hại và có ích (Khoa học lớp 5)

## 1. Ý chính
1. **Vi khuẩn siêu nhỏ và có khắp nơi:** là sinh vật rất nhỏ, mắt thường không nhìn thấy (cần kính hiển vi), tồn tại cả trên tay trông sạch.
2. **Điều kiện sinh sôi nhanh:** gặp nơi ấm áp, ẩm ướt và có thức ăn, vi khuẩn tăng số lượng rất nhanh.
3. **Vi khuẩn có hại:** làm ôi thiu thức ăn, gây sâu răng, gây đau bụng.
4. **Vi khuẩn có ích:** giúp ủ sữa chua, muối dưa, phân huỷ lá rụng thành phân bón cho đất.
5. **Phòng tránh an toàn:** rửa tay với xà phòng ít nhất 20 giây, đậy kín và giữ lạnh thức ăn, nấu chín kỹ; không nếm thức ăn nghi ôi thiu; đau bụng hay nôn thì báo người lớn; chỉ uống thuốc khi người lớn và bác sĩ cho. (Không dùng cảm cúm làm ví dụ vì cảm cúm do vi-rút.)

## 2. Ngộ nhận cần tháo gỡ
- Nghĩ vi khuẩn nào cũng có hại.
- Nghĩ tay trông sạch bụi thì không có vi khuẩn.
- Nghĩ tủ lạnh diệt hết vi khuẩn (thực tế chỉ làm chúng tăng chậm lại).
- Nghĩ thức ăn không có mùi lạ thì chắc chắn an toàn.
- Nghĩ chỉ tráng tay bằng nước là đủ sạch vi khuẩn.

## 3. Kiểm tra mô hình số học bằng 2 cách độc lập (`s5-bacteria/box`)
- `grow(count, 'fridge', hours) = count + hours`:
  - `grow(2, 'fridge', 3)`: Cách 1: `2 + 3 = 5`. Cách 2: từng giờ `2 → 3 → 4 → 5` (tăng chậm, không giảm).
- `grow(count, 'warm', hours) = count × 2^hours`:
  - `grow(2, 'warm', 2)`: Cách 1: `2 × 4 = 8`. Cách 2: `2 → 4 → 8`.
  - `grow(2, 'warm', 3)`: Cách 1: `2 × 8 = 16`. Cách 2: `2 → 4 → 8 → 16`.
- So sánh xếp thứ tự 3 hộp (`ORDER_BOXES`, hiển thị nút A, B, C chưa xếp sẵn):
  - Hộp C (`fridge`, 3h) = 5 chấm < Hộp A (`warm`, 2h) = 8 chấm < Hộp B (`warm`, 3h) = 16 chấm.
  - Cách 2 kiểm tra: `5 < 8 < 16`, thứ tự ít → nhiều là `C → A → B`.
- Đoán trước (đem hộp lạnh 5 chấm ra bàn nóng 2 giờ):
  - Cách 1: `grow(5, 'warm', 2) = 5 × 4 = 20` chấm. Cách 2: `5 → 10 → 20` chấm.

## 4. Hai kĩ năng đề xuất (mọi câu có mặt đúng 1 lần)
1. **`s5-ba-roles`**
   - Tên Việt: `nhận biết đặc điểm, điều kiện sinh sôi và vai trò có ích, có hại của vi khuẩn`
   - Tên Anh: `identify traits, growth conditions, and helpful vs harmful roles of bacteria`
   - Câu: `c-grow`, `c-helpful`, `p-role`, `p-whatif`
2. **`s5-ba-hygiene`**
   - Tên Việt: `phòng tránh vi khuẩn có hại qua vệ sinh cá nhân và giữ thức ăn an toàn`
   - Tên Anh: `prevent harmful bacteria through handwashing and safe food handling`
   - Câu: `p-handwash`, `p-find-error`, `a-lunchbox`, `a-board`

## 5. Nguồn tham khảo & lời khuyên sức khoẻ
- Chương trình GDPT 2018 môn Khoa học lớp 5 (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018); khung SGK Khoa học 5 *Kết nối tri thức với cuộc sống* (chờ đối chiếu SGK).
- Rửa tay bằng xà phòng ít nhất 20 giây: CDC *About Handwashing*, `https://www.cdc.gov/clean-hands/about/index.html` (đối chiếu 2026-12-25).
- Giữ lạnh, đậy kín, nấu chín thức ăn và tốc độ tăng của vi khuẩn ở chỗ ấm: CDC *Food Safety Prevention*, `https://www.cdc.gov/food-safety/prevention/index.html` (đối chiếu 2026-12-25).
- Không nếm thức ăn nghi ôi thiu: CDC *Staph Food Poisoning*, `https://www.cdc.gov/staph-food-poisoning/about/index.html` (đối chiếu 2026-12-25).
- Vi sinh vật có ích và vô hại: National Academies *Are All Microbes Dangerous?*, `https://www.nationalacademies.org/based-on-science/are-all-microbes-dangerous` (đối chiếu 2026-12-25).
- Chỉ dùng thuốc khi người lớn và bác sĩ cho: CDC *About Antibiotic Use*, `https://www.cdc.gov/antibiotic-use/about/index.html` (đối chiếu 2026-12-25).
- Biên soạn mới 100%, không dùng lại hay chuyển thể hình, câu hỏi hay mô phỏng nguồn ngoài.

## Sau khi rà
- Trò chơi: trước đây chuyển hộp từ bàn nóng vào tủ lạnh làm số chấm tụt xuống, như thể tủ lạnh diệt vi khuẩn. Nay số chấm đi theo từng hộp và không bao giờ giảm.
- Xếp thứ tự: hộp đậy nắp, con suy từ chỗ để và số giờ; xếp đúng mới thấy số chấm.
- `a-lunchbox`: “để nơi thoáng mát” chưa đủ an toàn cho nhiều giờ, đổi thành túi giữ lạnh.
- `a-teeth` trùng bài răng sữa lớp 3, đổi thành thái rau trên thớt vừa thái thịt sống (`a-board`).
- `p-whatif` có sẵn lí do trong đề, đã viết lại.
- Phần sức khoẻ chưa có người làm nghề y đọc.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
