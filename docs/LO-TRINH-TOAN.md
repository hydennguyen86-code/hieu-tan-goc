# Lộ trình Toán 3 và Toán 7: bảng phủ kỹ năng

Tệp này **tự sinh** bằng `node tools/skill-coverage.js --write` (test `tests/skill-map.test.js` báo lỗi khi tệp cũ hơn dữ liệu). Đừng sửa tay.

Cột: **Câu bài** = câu kiểm tra nhanh / luyện tập / vận dụng của bài gắn với kỹ năng. **Bộ luyện** = câu trong bộ luyện kỹ năng (chỉ Toán 7). **Câu thi** = câu riêng của đề thi thử đã gắn kỹ năng (cả câu mượn từ bài). **Ôn biến thể** = số câu khác cùng kỹ năng còn dùng được để hỏi lại sau khi bé đã làm một câu (bài + bộ luyện, trừ 1). **Sinh câu** = số mẫu câu sinh theo tham số (`js/gen-toan3.js`); mỗi mẫu cho thêm câu mới không giới hạn.

## Toán 3

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể | Sinh câu |
|---|---|---|---|---|---|---|---|
| Số và phép tính | m3-mul-div | `md-meaning` ý nghĩa của phép nhân, phép chia | 4 | — | — | 3 | — |
| Số và phép tính | m3-mul-div | `md-rem` phép chia có dư | 9 | — | — | 8 | — |
| Số và phép tính | m3-fractions | `fr-equal` một phần mấy: các phần phải bằng nhau | 5 | — | — | 4 | — |
| Số và phép tính | m3-fractions | `fr-compare` so sánh một phần hai, một phần ba, một phần tư | 5 | — | — | 4 | — |
| Số và phép tính | m3-fractions | `fr-of` tìm một phần mấy của một số | 3 | — | — | 2 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-read` đọc, viết và phân tích số có bốn chữ số | 6 | — | t1×5 | 5 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-compare` so sánh, sắp xếp số có bốn chữ số | 4 | — | t1×4 | 3 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-round` làm tròn số đến hàng chục, hàng trăm | 4 | — | t1×3 | 3 | — |
| Các số đến 10 000 | m3-ops-10000 | `o4-addsub` đặt tính cộng, trừ trong phạm vi 10 000 | 6 | — | t2×4 | 5 | — |
| Các số đến 10 000 | m3-ops-10000 | `o4-muldiv` nhân, chia số có bốn chữ số cho số có một chữ số | 8 | — | t2×4 | 7 | — |
| Các số đến 10 000 | m3-roman | `ro-read` đọc, viết số La Mã | 9 | — | t1×2 | 8 | — |
| Các số đến 10 000 | m3-roman | `ro-clock` số La Mã trên mặt đồng hồ | 5 | — | t1×2 | 4 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-read` đọc, viết số có năm chữ số và giá trị của từng chữ số | 9 | — | t3×6, t5×2 | 8 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-compare` so sánh, sắp xếp số có năm chữ số | 4 | — | t3×3, t5×1 | 3 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-round` làm tròn số đến hàng nghìn, hàng chục nghìn | 5 | — | t3×2 | 4 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-add` phép cộng có nhớ trong phạm vi 100 000 | 6 | — | t3×2 | 5 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-sub` phép trừ có nhớ, trừ từ số tròn nghìn | 6 | — | t3×2 | 5 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-story` chọn phép cộng hay phép trừ cho bài toán có lời văn | 6 | — | t3×3 | 5 | — |
| Đo lường, thời gian và tiền | m3-measure | `ms-convert` đổi đơn vị mi-li-mét, gam, mi-li-lít | 6 | — | t5×1 | 5 | — |
| Đo lường, thời gian và tiền | m3-measure | `ms-unit` chọn đơn vị và đọc dụng cụ đo | 8 | — | t1×1 | 7 | — |
| Đo lường, thời gian và tiền | m3-km | `km-convert` đổi ki-lô-mét, mét, mi-li-mét | 7 | — | — | 6 | — |
| Đo lường, thời gian và tiền | m3-km | `km-unit` chọn đơn vị đo độ dài cho hợp lý | 7 | — | — | 6 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-read` cách xem giờ trên đồng hồ | 6 | — | t4×3 | 5 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-dur` cách tính khoảng thời gian | 5 | — | t4×2 | 4 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-cal` ngày, tháng, năm trên tờ lịch | 3 | — | t4×4 | 2 | — |
| Đo lường, thời gian và tiền | m3-money | `mo-count` đếm và so sánh tiền | 7 | — | t1×1, t4×2 | 6 | — |
| Đo lường, thời gian và tiền | m3-money | `mo-change` tính tiền trả lại | 4 | — | t4×1 | 3 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-mul` nhân số có năm chữ số với số có một chữ số | 5 | — | t4×2 | 4 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-div` chia số có năm chữ số cho số có một chữ số | 8 | — | t4×4, t5×1 | 7 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-story` bài toán nhân, chia có hai bước | 3 | — | — | 2 | — |
| Nhân, chia trong phạm vi 100 000 | m3-expressions | `ex-order` thứ tự tính trong biểu thức: nhân, chia trước; cộng, trừ sau | 6 | — | t5×1 | 5 | 4 |
| Nhân, chia trong phạm vi 100 000 | m3-expressions | `ex-left` biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia | 8 | — | — | 7 | 4 |
| Hình học | m3-perimeter-area | `pa-peri` chu vi hình chữ nhật, hình vuông | 5 | — | t2×5, t5×1 | 4 | — |
| Hình học | m3-perimeter-area | `pa-area` diện tích hình chữ nhật | 6 | — | t2×5, t5×1 | 5 | — |
| Hình học | m3-perimeter-area | `pa-which` khi nào tính chu vi, khi nào tính diện tích | 3 | — | — | 2 | — |
| Hình học | m3-symmetry | `sy-axis` đường đối xứng của một hình | 9 | — | — | 8 | — |
| Hình học | m3-symmetry | `sy-solid` khối lập phương, khối hộp, khối trụ, khối cầu | 4 | — | — | 3 | — |
| Thống kê | m3-data-tables | `dt-read` tìm đúng ô trong bảng số liệu | 9 | — | t5×2 | 8 | — |
| Thống kê | m3-data-tables | `dt-calc` đếm vạch và tính với số liệu trong bảng | 5 | — | t5×4 | 4 | — |

39 kỹ năng, 228 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Lời yêu cầu dưới đây là **tóm tắt, chưa đối chiếu nguyên văn** văn bản chương trình (`checked: false` trong `js/skill-map.js`).

| Mã | Mạch | Yêu cầu (tóm tắt) | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|
| T3-SO-1 | Số và phép tính | Đếm, đọc, viết các số trong phạm vi 100 000; nhận biết cấu tạo thập phân của số (chục nghìn, nghìn, trăm, chục, đơn vị). | `n4-read`, `n5-read` | 15 | — |
| T3-SO-2 | Số và phép tính | So sánh, sắp xếp các số trong phạm vi 100 000. | `n4-compare`, `n5-compare` | 8 | — |
| T3-SO-3 | Số và phép tính | Làm tròn số đến hàng chục, hàng trăm, hàng nghìn, hàng chục nghìn. | `n4-round`, `n5-round` | 9 | — |
| T3-SO-4 | Số và phép tính | Làm quen với chữ số La Mã; đọc, viết số La Mã trong phạm vi 20. | `ro-read`, `ro-clock` | 14 | — |
| T3-PT-1 | Số và phép tính | Cộng, trừ các số trong phạm vi 100 000 (đặt tính, có nhớ), tính nhẩm. | `o4-addsub`, `o5-add`, `o5-sub` | 18 | — |
| T3-PT-2 | Số và phép tính | Bảng nhân, chia 2–9; nhân, chia số có nhiều chữ số với (cho) số có một chữ số; phép chia hết và chia có dư. | `md-meaning`, `md-rem`, `o4-muldiv`, `m5-mul`, `m5-div` | 34 | — |
| T3-PT-3 | Số và phép tính | Giải bài toán có một hoặc hai bước tính với các phép tính đã học. | `o5-story`, `m5-story` | 9 | — |
| T3-PT-4 | Số và phép tính | Làm quen với biểu thức số; tính giá trị biểu thức số có đến hai dấu phép tính, có hoặc không có dấu ngoặc. | `ex-order`, `ex-left` | 14 | 8 |
| T3-PS-1 | Số và phép tính | Nhận biết một phần hai, một phần ba, …, một phần chín qua hình ảnh; tìm một phần mấy của một nhóm. | `fr-equal`, `fr-compare`, `fr-of` | 13 | — |
| T3-HH-1 | Hình học và đo lường | Nhận biết điểm ở giữa, trung điểm, góc vuông, hình tròn (tâm, bán kính, đường kính), tam giác, tứ giác; vẽ góc vuông, đường tròn. | **chưa có bài** | 0 | — |
| T3-HH-2 | Hình học và đo lường | Nhận biết khối lập phương, khối hộp chữ nhật (đỉnh, cạnh, mặt) và một số hình khối quen thuộc. | `sy-solid` | 4 | — |
| T3-DL-1 | Hình học và đo lường | Đơn vị đo độ dài (mm, km), khối lượng (g), dung tích (ml), nhiệt độ (°C); đổi đơn vị, chọn đơn vị, đọc dụng cụ đo. | `ms-convert`, `ms-unit`, `km-convert`, `km-unit` | 28 | — |
| T3-DL-2 | Hình học và đo lường | Chu vi tam giác, tứ giác, hình chữ nhật, hình vuông; diện tích (cm²) hình chữ nhật, hình vuông. | `pa-peri`, `pa-area`, `pa-which` | 14 | — |
| T3-DL-3 | Hình học và đo lường | Xem đồng hồ chính xác đến phút; tính khoảng thời gian; ngày, tháng, năm trên lịch. | `ck-read`, `ck-dur`, `ck-cal` | 14 | — |
| T3-DL-4 | Hình học và đo lường | Nhận biết tiền Việt Nam trong phạm vi 100 000; tính tiền, tiền trả lại. | `mo-count`, `mo-change` | 11 | — |
| T3-TK-1 | Thống kê và xác suất | Thu thập, phân loại, ghi chép số liệu; đọc, mô tả và tính với số liệu trong bảng. | `dt-read`, `dt-calc` | 14 | — |
| T3-XS-1 | Thống kê và xác suất | Nhận biết khả năng xảy ra của một sự kiện: chắc chắn, có thể, không thể. | **chưa có bài** | 0 | — |

Kỹ năng chưa gắn yêu cầu: `sy-axis`.

### "Con đang ở đâu?" (6 câu)

- Các số đến 100 000 · `n5-read` · m3-numbers-100000/c-trade: Con có 10 thẻ 10 000. Gộp lại là số nào?
- Các số đến 100 000 · `n5-compare` · m3-numbers-100000/c-compare: Dấu nào điền vào chỗ chấm: 52 618 … 52 681?
- Cộng, trừ trong phạm vi 100 000 · `o5-add` · m3-ops-100000/c-carry: 38 527 + 24 365 = ?
- Cộng, trừ trong phạm vi 100 000 · `o5-sub` · m3-ops-100000/c-zero: 80 000 − 34 672 = ?
- Nhân, chia trong phạm vi 100 000 · `m5-mul` · m3-muldiv-100000/c-mul: 13 052 × 6 = ?
- Nhân, chia trong phạm vi 100 000 · `m5-div` · m3-muldiv-100000/c-zero: 45 210 : 5 = ?

### Vùng thiếu

Đề thi thử hiện chỉ có cho học kỳ 2 (5 đề, tháng 1–5), nên các kỹ năng học kỳ 1 không có câu thi là đúng phạm vi đề, không phải lỗi gắn.

- `md-meaning` (ý nghĩa của phép nhân, phép chia): chưa có câu trong đề thi thử.
- `md-rem` (phép chia có dư): chưa có câu trong đề thi thử.
- `fr-equal` (một phần mấy: các phần phải bằng nhau): chưa có câu trong đề thi thử.
- `fr-compare` (so sánh một phần hai, một phần ba, một phần tư): chưa có câu trong đề thi thử.
- `fr-of` (tìm một phần mấy của một số): chưa có câu trong đề thi thử.
- `km-convert` (đổi ki-lô-mét, mét, mi-li-mét): chưa có câu trong đề thi thử.
- `km-unit` (chọn đơn vị đo độ dài cho hợp lý): chưa có câu trong đề thi thử.
- `m5-story` (bài toán nhân, chia có hai bước): chưa có câu trong đề thi thử.
- `ex-left` (biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia): chưa có câu trong đề thi thử.
- `pa-which` (khi nào tính chu vi, khi nào tính diện tích): chưa có câu trong đề thi thử.
- `sy-axis` (đường đối xứng của một hình): chưa có câu trong đề thi thử.
- `sy-solid` (khối lập phương, khối hộp, khối trụ, khối cầu): chưa có câu trong đề thi thử.
- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - toan3-t5/t3-certain: Hộp có 5 viên bi đỏ như hình. Không nhìn, con lấy ra 1 viên. Khả năng…
  - toan3-t5/t3-impossible: Hộp có 3 viên bi đỏ và 2 viên bi xanh như hình. Không nhìn, con lấy r…
  - toan3-t5/t3-possible: Hộp có 3 viên bi đỏ và 2 viên bi xanh như hình. Không nhìn, con lấy r…

## Toán 7

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể | Sinh câu |
|---|---|---|---|---|---|---|---|
| Chương I · Số hữu tỉ | m7-rational | `r-sign` dấu khi cộng, nhân số hữu tỉ | 6 | 1 | — | 6 | — |
| Chương I · Số hữu tỉ | m7-rational | `r-frac` cách cộng, nhân, chia phân số | 4 | 4 | — | 7 | — |
| Chương I · Số hữu tỉ | m7-rational | `r-order` so sánh số hữu tỉ trên trục số | 6 | — | — | 5 | — |
| Chương I · Số hữu tỉ | m7-powers | `pow-sign` dấu của luỹ thừa có cơ số âm | 7 | 1 | — | 7 | — |
| Chương I · Số hữu tỉ | m7-powers | `pow-rules` nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa | 3 | — | — | 2 | — |
| Chương I · Số hữu tỉ | m7-powers | `pow-value` cách tính giá trị của một luỹ thừa | 3 | — | — | 2 | — |
| Chương I · Số hữu tỉ | m7-order-transpose | `ot-order` thứ tự thực hiện các phép tính | 8 | — | — | 7 | — |
| Chương I · Số hữu tỉ | m7-order-transpose | `ot-move` quy tắc chuyển vế khi tìm x | 5 | — | — | 4 | — |
| Chương II · Số thực | m7-real | `real-sqrt` căn bậc hai số học | 6 | 7 | — | 12 | — |
| Chương II · Số thực | m7-real | `real-sets` số vô tỉ, số thực và giá trị tuyệt đối | 4 | 1 | — | 4 | — |
| Chương II · Số thực | m7-real | `real-line` vị trí số thực trên trục số | 2 | — | — | 1 | — |
| Chương II · Số thực | m7-real | `real-round` cách làm tròn số | 2 | 2 | — | 3 | — |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-pair` góc đối đỉnh với góc kề bù | 9 | — | — | 8 | — |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-proof` lập luận thay cho đo góc | 3 | — | — | 2 | — |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-bisect` tia phân giác của góc | 2 | — | — | 1 | — |
| Chương III · Góc và đường thẳng song song | m7-parallel | `par-pairs` cặp góc so le trong, đồng vị | 6 | — | — | 5 | — |
| Chương III · Góc và đường thẳng song song | m7-parallel | `par-test` cách dùng góc để kiểm tra hai đường song song | 6 | — | — | 5 | — |
| Chương IV · Tam giác bằng nhau | m7-congruent-triangles | `cong-sum` tổng ba góc của tam giác | 1 | — | — | 0 | — |
| Chương IV · Tam giác bằng nhau | m7-congruent-triangles | `cong-case` các trường hợp bằng nhau của tam giác | 7 | — | — | 6 | — |
| Chương IV · Tam giác bằng nhau | m7-right-triangle-congruence | `rt-case` các trường hợp bằng nhau của tam giác vuông | 8 | — | — | 7 | — |
| Chương IV · Tam giác bằng nhau | m7-right-triangle-congruence | `rt-angle` hai góc nhọn của tam giác vuông | 1 | — | — | 0 | — |
| Chương IV · Tam giác bằng nhau | m7-isosceles | `iso-angle` góc ở đáy và góc ở đỉnh của tam giác cân | 7 | — | — | 6 | — |
| Chương IV · Tam giác bằng nhau | m7-isosceles | `iso-axis` trục đối xứng và đường trung trực của tam giác cân | 5 | — | — | 4 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-kind` loại dữ liệu và cách thu thập cho đại diện | 5 | — | — | 4 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-pie` cách đọc và vẽ biểu đồ hình quạt tròn | 6 | 3 | — | 8 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-line` cách đọc biểu đồ đoạn thẳng | 3 | — | — | 2 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportion | `prop-cross` nhân chéo trong tỉ lệ thức | 9 | — | t1×6, t5×1 | 8 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportion | `prop-share` chia theo tỉ lệ bằng dãy tỉ số bằng nhau | 4 | — | t1×5, t5×1 | 3 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-kind` tỉ lệ thuận với tỉ lệ nghịch | 6 | — | t1×2 | 5 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-direct` cách tính với đại lượng tỉ lệ thuận | 5 | 9 | t1×5, t5×1 | 13 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-inverse` cách tính với đại lượng tỉ lệ nghịch | 4 | — | t1×5, t5×1 | 3 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-value` dấu khi thay số âm vào đa thức | 6 | — | t2×2, t5×1 | 5 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-collect` cách thu gọn, sắp xếp và tìm bậc của đa thức | 5 | — | t2×4, t5×1 | 4 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-root` nghiệm của đa thức | 2 | — | t2×2 | 1 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-addsub` dấu khi cộng, trừ đa thức | 6 | — | t2×3 | 5 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-mul` cách nhân đơn thức, đa thức | 6 | — | t2×4 | 5 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-check` cách thử lại kết quả bằng một số cụ thể | 2 | — | — | 1 | — |
| Chương VIII · Làm quen với biến cố và xác suất của biến cố | m7-probability | `prob-kind` biến cố chắc chắn, không thể, ngẫu nhiên | 4 | 1 | t3×6 | 4 | — |
| Chương VIII · Làm quen với biến cố và xác suất của biến cố | m7-probability | `prob-value` cách tính xác suất bằng các phần bằng nhau | 9 | — | t3×7, t5×1 | 8 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-ineq` bất đẳng thức tam giác | 8 | — | t4×7 | 7 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-angle` góc đối diện với cạnh lớn hơn | 4 | — | t3×5, t5×1 | 3 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-perp` đường vuông góc và đường xiên | 1 | — | t3×4 | 0 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-centroid` trung tuyến và trọng tâm | 5 | — | t4×5, t5×1 | 4 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-bisector` giao điểm ba đường phân giác | 3 | — | t4×2 | 2 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-tell` trọng tâm với giao điểm ba đường phân giác | 4 | — | — | 3 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-perpendicular-altitudes | `alt-foot` đường cao và trực tâm, nhất là trong tam giác tù | 10 | — | — | 9 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-perpendicular-altitudes | `alt-circum` điểm cách đều ba đỉnh (giao ba đường trung trực) | 3 | — | — | 2 | — |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `prism-faces` mặt, cạnh và hình khai triển của lăng trụ | 4 | — | t5×3 | 3 | — |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `prism-volume` thể tích hình hộp, lăng trụ | 3 | — | t5×7 | 2 | — |

49 kỹ năng, 238 câu bài đã gắn kỹ năng.

### "Con đang ở đâu?" (6 câu)

- Số hữu tỉ · `r-sign` · m7-rational/p-sign: Bạn Nam tính (−2/3) × (−3/4) = −1/2. Nam sai ở đâu?
- Số hữu tỉ · `r-frac` · m7-rational/c-mult: Nhìn lưới ô, vì sao 1/2 × 1/3 = 1/6?
- Tỉ lệ thức và đại lượng tỉ lệ · `prop-cross` · m7-proportion/c-ratio: Hai tỉ số 10 : 15 và 4 : 6 có lập thành một tỉ lệ thức không?
- Tỉ lệ thức và đại lượng tỉ lệ · `pq-direct` · m7-proportional/c-coef: y tỉ lệ thuận với x. Khi x = 4 thì y = 10. Hệ số tỉ lệ a trong y = ax…
- Biểu thức đại số và đa thức · `poly-value` · m7-polynomial/c-value: Giá trị của biểu thức x² − x tại x = −2 là bao nhiêu?
- Biểu thức đại số và đa thức · `poly-collect` · m7-polynomial/c-degree: Đa thức 2x² − 3x + 2x³ − 2x³ + 5 có bậc là bao nhiêu?

### Vùng thiếu

Đề thi thử hiện chỉ có cho học kỳ 2 (5 đề, tháng 1–5), nên các kỹ năng học kỳ 1 không có câu thi là đúng phạm vi đề, không phải lỗi gắn.

- `r-sign` (dấu khi cộng, nhân số hữu tỉ): chưa có câu trong đề thi thử.
- `r-frac` (cách cộng, nhân, chia phân số): chưa có câu trong đề thi thử.
- `r-order` (so sánh số hữu tỉ trên trục số): chưa có câu trong đề thi thử.
- `pow-sign` (dấu của luỹ thừa có cơ số âm): chưa có câu trong đề thi thử.
- `pow-rules` (nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa): chưa có câu trong đề thi thử.
- `pow-value` (cách tính giá trị của một luỹ thừa): chưa có câu trong đề thi thử.
- `ot-order` (thứ tự thực hiện các phép tính): chưa có câu trong đề thi thử.
- `ot-move` (quy tắc chuyển vế khi tìm x): chưa có câu trong đề thi thử.
- `real-sqrt` (căn bậc hai số học): chưa có câu trong đề thi thử.
- `real-sets` (số vô tỉ, số thực và giá trị tuyệt đối): chưa có câu trong đề thi thử.
- `real-line` (vị trí số thực trên trục số): chưa có câu trong đề thi thử.
- `real-line` (vị trí số thực trên trục số): chỉ 2 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `real-round` (cách làm tròn số): chưa có câu trong đề thi thử.
- `ang-pair` (góc đối đỉnh với góc kề bù): chưa có câu trong đề thi thử.
- `ang-proof` (lập luận thay cho đo góc): chưa có câu trong đề thi thử.
- `ang-bisect` (tia phân giác của góc): chưa có câu trong đề thi thử.
- `ang-bisect` (tia phân giác của góc): chỉ 2 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `par-pairs` (cặp góc so le trong, đồng vị): chưa có câu trong đề thi thử.
- `par-test` (cách dùng góc để kiểm tra hai đường song song): chưa có câu trong đề thi thử.
- `cong-sum` (tổng ba góc của tam giác): chưa có câu trong đề thi thử.
- `cong-sum` (tổng ba góc của tam giác): chỉ 1 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `cong-case` (các trường hợp bằng nhau của tam giác): chưa có câu trong đề thi thử.
- `rt-case` (các trường hợp bằng nhau của tam giác vuông): chưa có câu trong đề thi thử.
- `rt-angle` (hai góc nhọn của tam giác vuông): chưa có câu trong đề thi thử.
- `rt-angle` (hai góc nhọn của tam giác vuông): chỉ 1 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `iso-angle` (góc ở đáy và góc ở đỉnh của tam giác cân): chưa có câu trong đề thi thử.
- `iso-axis` (trục đối xứng và đường trung trực của tam giác cân): chưa có câu trong đề thi thử.
- `data-kind` (loại dữ liệu và cách thu thập cho đại diện): chưa có câu trong đề thi thử.
- `data-pie` (cách đọc và vẽ biểu đồ hình quạt tròn): chưa có câu trong đề thi thử.
- `data-line` (cách đọc biểu đồ đoạn thẳng): chưa có câu trong đề thi thử.
- `poly-root` (nghiệm của đa thức): chỉ 2 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `pop-check` (cách thử lại kết quả bằng một số cụ thể): chưa có câu trong đề thi thử.
- `pop-check` (cách thử lại kết quả bằng một số cụ thể): chỉ 2 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `tri-perp` (đường vuông góc và đường xiên): chỉ 1 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `tm-tell` (trọng tâm với giao điểm ba đường phân giác): chưa có câu trong đề thi thử.
- `alt-foot` (đường cao và trực tâm, nhất là trong tam giác tù): chưa có câu trong đề thi thử.
- `alt-circum` (điểm cách đều ba đỉnh (giao ba đường trung trực)): chưa có câu trong đề thi thử.
- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - toan7-t2/m7-perimeter-expr: Biểu thức nào biểu thị chu vi của hình chữ nhật trong hình?
  - toan7-t2/m7-words-expr: Biểu thức nào biểu thị "tổng của x và bình phương của y"?
  - toan7-t2/m7-tickets: Giá vé xem phim ghi trong hình. Biểu thức nào biểu thị số tiền (đồng)…
  - toan7-t2/m7-mono-div: 12x⁵ : 4x² = ?
  - toan7-t2/m7-poly-div-mono: (6x⁴ − 9x³ + 3x²) : 3x² = ?
  - toan7-t2/m7-long-div: Chia 2x² + 3x − 4 cho x + 2. Thương và dư là gì?
  - toan7-t2/m7-divisible: Tìm a để x² − 3x + a chia hết cho x − 1.
  - toan7-t4/m7-well: Ba ngôi nhà A, B, C không thẳng hàng như hình. Muốn đào một cái giếng…
  - toan7-t4/m7-circum-dist: O là giao điểm ba đường trung trực của tam giác ABC, OA = 5 cm. Tính …
  - toan7-t4/m7-alt-def: Đường cao kẻ từ đỉnh A của tam giác ABC là đoạn thẳng nào?
  - toan7-t4/m7-ortho-right: Tam giác ABC vuông tại A. Trực tâm của tam giác ở đâu?
  - toan7-t4/m7-ortho-obtuse: Tam giác ABC có ∠A = 120°. Trực tâm của tam giác nằm ở đâu?
  - toan7-t4/m7-alt-concur: Trong hình, AD và BE là hai đường cao của tam giác ABC, cắt nhau tại …
  - toan7-t4/m7-equilateral: Trong một tam giác đều, trọng tâm, trực tâm, giao ba đường phân giác …
  - toan7-t4/m7-inside: Điểm nào dưới đây luôn nằm bên trong tam giác, dù tam giác nhọn, vuôn…
  - toan7-t5/m7-box-lateral: Tính diện tích xung quanh của hình hộp chữ nhật trong hình.
  - toan7-t5/m7-cube-lateral: Diện tích xung quanh của hình lập phương cạnh 5 cm là bao nhiêu?
  - toan7-t5/m7-prism-lateral: Tính diện tích xung quanh của hình lăng trụ đứng tam giác trong hình.
- Câu bộ luyện chưa gắn kỹ năng (phần trăm, tỉ lệ bản đồ, trung bình cộng, thứ tự phép tính: ngoài các bài hiện có): 25 câu: luyen-d1-rational/d1-order, luyen-d1-rational/d1-order2, luyen-d4-percent/d4-cut, luyen-d4-percent/d4-of, luyen-d4-percent/d4-newpct, luyen-d4-percent/d4-initial, luyen-d4-percent/d4-vat, luyen-d4-percent/d4-double, luyen-d4-percent/d4-back, luyen-d4-percent/d4-vat-err, luyen-d4-percent/d4-two, luyen-d5-scale/d5-read, luyen-d5-scale/d5-km, luyen-d5-scale/d5-sq, luyen-d5-scale/d5-real, luyen-d5-scale/d5-rect, luyen-d5-scale/d5-line, luyen-d5-scale/d5-len-err, luyen-d5-scale/d5-area-err, luyen-d5-scale/d5-sq-err, luyen-d6-data/d6-total, luyen-d6-data/d6-least, luyen-d6-data/d6-avg, luyen-d6-data/d6-rel, luyen-d6-data/d6-avg-err.
