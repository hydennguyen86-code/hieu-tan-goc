# Đồ thị kỹ năng: Toán 3 và Toán 7

Tệp này do `node tools/skill-graph-report.js --write` tạo từ `js/skill-graph.js`. Không sửa tay.

Mỗi liên hệ “kỹ năng sau ← kỹ năng nền” lấy lời giải thích từ chính phần Sơ đồ (summary links) của bài.
Khi hai bài không có lời nối, liên hệ chỉ được thêm nếu cả hai bài cùng ghi một quy tắc (`proof`, test kiểm chữ).
“Cần học trước” là bài tiền đề trong `lessons/manifest.js`; “Liên hệ” là ý dùng chung, không khoá bài.

| Môn | Kỹ năng | Có bước nền | Dẫn tới kỹ năng khác | Cần học trước | Liên hệ | Xuyên lớp | Xuyên môn | Chưa có liên hệ |
|---|---|---|---|---|---|---|---|---|
| Toán 3 | 58 | 28 | 25 | 24 | 10 | 6 | 5 | 16 |
| Toán 7 | 62 | 35 | 22 | 18 | 23 | 11 | 7 | 17 |

## Chuỗi dài nhất

- thứ tự tính trong biểu thức: nhân, chia trước; cộng, trừ sau ← nhân số có năm chữ số với số có một chữ số ← phép cộng có nhớ trong phạm vi 100 000 ← đặt tính cộng, trừ trong phạm vi 10 000 ← đọc, viết và phân tích số có bốn chữ số
- chia số có năm chữ số cho số có một chữ số ← nhân, chia số có bốn chữ số cho số có một chữ số ← phép chia có dư
- cách tính với đại lượng tỉ lệ thuận ← nhân chéo trong tỉ lệ thức ← cách cộng, nhân, chia phân số ← ý nghĩa phân số và phần bằng nhau
- thứ tự thực hiện các phép tính ← cách tính giá trị của một luỹ thừa ← cách cộng, nhân, chia phân số ← ý nghĩa phân số và phần bằng nhau
- chia đa thức một biến: thương, dư và thử lại ← dấu khi cộng, trừ đa thức ← cách thu gọn, sắp xếp và tìm bậc của đa thức
- đo gián tiếp bằng tam giác bằng nhau và tam giác cân ← góc ở đáy và góc ở đỉnh của tam giác cân ← tổng ba góc của tam giác ← góc đối đỉnh với góc kề bù
- cách tính với đại lượng tỉ lệ thuận ← nhân chéo trong tỉ lệ thức ← phân số bằng nhau, rút gọn và so sánh phân số (xuyên lớp: Toán 6)

## Liên hệ xuyên lớp, xuyên môn

- nhân chéo trong tỉ lệ thức (m7-proportion) ← phân số bằng nhau, rút gọn và so sánh phân số (m6-fractions) · liên hệ
- cách cộng, nhân, chia phân số (m7-rational) ← ý nghĩa phân số và phần bằng nhau (m4-fractions) · liên hệ
- so sánh số hữu tỉ trên trục số (m7-rational) ← ý nghĩa phân số và phần bằng nhau (m4-fractions) · liên hệ
- loại dữ liệu và cách thu thập cho đại diện (m7-data) ← tìm đúng ô trong bảng số liệu (m3-data-tables) · liên hệ
- biến cố chắc chắn, không thể, ngẫu nhiên (m7-probability) ← chắc chắn, có thể hay không thể (m3-chance) · liên hệ
- cách tính xác suất bằng các phần bằng nhau (m7-probability) ← ý nghĩa phân số và phần bằng nhau (m4-fractions) · liên hệ
- diện tích xung quanh hình hộp, hình lập phương, lăng trụ đứng (m7-prisms) ← chu vi hình chữ nhật, hình vuông (m3-perimeter-area) · liên hệ
- hình hộp chữ nhật, hình lập phương: yếu tố và thể tích (m7-prisms) ← diện tích hình chữ nhật (m3-perimeter-area) · liên hệ
- mặt, cạnh và hình khai triển của lăng trụ (m7-prisms) ← khối lập phương, khối hộp, khối trụ, khối cầu (m3-symmetry) · liên hệ
- dùng định luật phản xạ ánh sáng (p7-reflection) ← góc đối đỉnh với góc kề bù (m7-angles) · liên hệ
- chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế (s3-heat) ← chọn đơn vị và đọc dụng cụ đo (m3-measure) · liên hệ
- quan hệ ba cạnh tam giác trên đường đi (p7-compass-walk) ← bất đẳng thức tam giác (m7-triangle-sides) · liên hệ
- số ghim tỉ lệ thuận gần đúng với số vòng dây (p7-electromagnet-turns) ← cách tính với đại lượng tỉ lệ thuận (m7-proportional) · liên hệ
- lập tỉ lệ thức để ước tính lượng nước (b7-leaf-water) ← nhân chéo trong tỉ lệ thức (m7-proportion) · liên hệ
- thể tích nước và diện tích mặt thoáng của bể (b7-fish-tank) ← hình hộp chữ nhật, hình lập phương: yếu tố và thể tích (m7-prisms) · liên hệ
- tỉ lệ thực nghiệm và loại biến cố khi gieo hạt (b7-seed-germination) ← biến cố chắc chắn, không thể, ngẫu nhiên (m7-probability) · liên hệ
- lập và tính biểu thức năng lượng E = 4p + 4c + 9f (b7-meal-energy) ← lập biểu thức đại số từ lời văn, tình huống (m7-algebraic-expressions) · liên hệ
- cộng tiền suất ăn và tính tiền thừa (s3-breakfast-budget) ← tính tiền trả lại (m3-money) · liên hệ
- đọc nhiệt kế, tính hơn kém độ C (s3-climate-temps) ← chọn đơn vị và đọc dụng cụ đo (m3-measure) · liên hệ
- đọc giờ và so độ dài bóng theo thời gian (s3-sun-shadow) ← cách xem giờ trên đồng hồ (m3-clock) · liên hệ
- tính số giờ ngủ qua nửa đêm (s3-sleep-hours) ← cách tính khoảng thời gian (m3-clock) · liên hệ
- cách tính xác suất bằng các phần bằng nhau (m7-probability) ← đổi đồ vật để được khả năng cần có (m3-chance) · liên hệ
- tính chất hình bình hành (m8-parallelogram) ← cách dùng góc để kiểm tra hai đường song song (m7-parallel) · liên hệ
- đọc đồ thị quãng đường–thời gian (p7-speed) ← công thức vận tốc v = s : t và đổi đơn vị đo (m5-speed) · liên hệ
- các yếu tố ảnh hưởng đến quang hợp (b7-photosynthesis) ← giải thích vùng tối và bóng (p7-light-shadow) · liên hệ
- nhiễm điện do cọ xát và sự dịch chuyển electron (p8-charges) ← đếm hạt và giải thích nguyên tử trung hòa (c7-atom) · liên hệ
- chiều dòng điện quy ước, kí hiệu mạch và chiều electron (p8-circuits) ← đếm hạt và giải thích nguyên tử trung hòa (c7-atom) · liên hệ

## Kỹ năng chưa có liên hệ nào

Các bài này chưa có lời nối giữa kỹ năng trong phần Sơ đồ, nên chưa thêm. Khi bài có lời nối, thêm cạnh vào `js/skill-graph.js`.

- Toán 3: một phần mấy: các phần phải bằng nhau (`fr-equal`); so sánh một phần hai, một phần ba, một phần tư (`fr-compare`); khi nào tính chu vi, khi nào tính diện tích (`pa-which`); giữ đúng số chữ số 0 khi tính nhẩm (`mm-zeros`); tâm, bán kính và đường kính của đường tròn (`sm-circle`); đọc, viết số La Mã (`ro-read`); chọn đơn vị đo độ dài cho hợp lý (`km-unit`); đường đối xứng của một hình (`sy-axis`); góc vuông, góc không vuông và kiểm góc bằng ê ke (`as-angle`); đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông (`as-shape`); ba điểm thẳng hàng, điểm ở giữa hai điểm (`mp-between`); tìm trung điểm bằng đo và gấp (`mp-mid`); giải và viết lời giải bài toán hai bước (`ts-solve`); tìm số hạng, số bị trừ, số trừ chưa biết (`fu-addsub`); tìm thừa số, số bị chia, số chia chưa biết (`fu-muldiv`); số lớn gấp mấy lần số bé (`tm-ratio`)
- Toán 7: lập luận thay cho đo góc (`ang-proof`); định lí, giả thiết và kết luận (`thm-gtkl`); tỉ lệ thuận với tỉ lệ nghịch (`pq-kind`); độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số (`m7-pk-direct`); bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ (`m7-pk-cover`); nghiệm của đa thức (`poly-root`); đường vuông góc và đường xiên (`tri-perp`); thể tích lăng trụ đứng (`prism-volume`); nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa (`pow-rules`); số vô tỉ, số thực và giá trị tuyệt đối (`real-sets`); cách làm tròn số (`real-round`); cách đọc biểu đồ đoạn thẳng (`data-line`); cách đặt câu hỏi và quyết định từ dữ liệu (`dp-decide`); cách thử lại kết quả bằng một số cụ thể (`pop-check`); chia đơn thức cho đơn thức, đa thức cho đơn thức (`pdiv-mono`); trung tuyến và trọng tâm (`tm-centroid`); trọng tâm với giao điểm ba đường phân giác (`tm-tell`)
