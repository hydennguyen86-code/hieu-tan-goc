# SPEC — `m2-lines-solids` (Đường gấp khúc, tứ giác, khối trụ, khối cầu)

## Ý chính
- Đoạn thẳng nối hai điểm; đường gấp khúc gồm nhiều đoạn thẳng nối tiếp nhau và độ dài bằng tổng độ dài các đoạn; đường cong không thẳng.
- Hình tứ giác có 4 cạnh thẳng, 4 đỉnh và khép kín (hình vuông, hình chữ nhật cũng là hình tứ giác).
- Khối trụ có hai mặt đáy tròn phẳng bằng nhau (đặt đứng được trên đáy phẳng); khối cầu tròn đều, không có mặt phẳng nào và lăn theo mọi hướng.

## Ngộ nhận cần tháo gỡ
- Nghĩ hình tứ giác phải có 4 cạnh bằng nhau hoặc hình vuông không phải hình tứ giác.
- Tưởng hình hở 3–4 đoạn cũng là hình tứ giác.
- Nhầm đường gấp khúc 3 đoạn thì có 3 điểm, hoặc cộng thiếu một đoạn.
- Gọi lon nước là khối cầu vì thân tròn, hoặc gọi quả bóng là "hình tròn".

## Nguồn tham khảo
- Chương trình GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018). Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Toán 2* (*Kết nối tri thức với cuộc sống*).
- Khuôn mẫu nội bộ: `REPO-GOC/lessons/m2-kg-litre/`, `REPO-GOC/docs/LOP1-LOP2.md`. Toàn bộ nội dung và SVG tự soạn mới.

## Kĩ năng đề xuất (2 kĩ năng)
1. **`m2-ls-lines`** — *Đường gấp khúc và hình tứ giác* (*Bent lines and quadrilaterals*)
   - Câu hỏi: `w-quad-pick`, `p-points-err`, `p-add-seg-whatif`, `p-path-sum`, `p-square-quad`, `a-walk-path`
2. **`m2-ls-solids`** — *Nhận biết khối trụ và khối cầu* (*Identify cylinders and spheres*)
   - Câu hỏi: `hook`, `w-solid-ball`, `a-can-roll`

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
