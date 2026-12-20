# Lộ trình Toán 3 và Toán 7: bảng phủ kỹ năng

Tệp này **tự sinh** bằng `node tools/skill-coverage.js --write` (test `tests/skill-map.test.js` báo lỗi khi tệp cũ hơn dữ liệu). Đừng sửa tay.

Cột: **Câu bài** = câu kiểm tra nhanh / luyện tập / vận dụng của bài gắn với kỹ năng. **Bộ luyện** = câu trong bộ luyện kỹ năng (Toán 7, Hoá học 7). **Câu thi** = câu riêng của đề thi thử đã gắn kỹ năng (cả câu mượn từ bài). **Ôn biến thể** = số câu khác cùng kỹ năng còn dùng được để hỏi lại sau khi bé đã làm một câu (bài + bộ luyện, trừ 1). **Sinh câu** = số mẫu câu sinh theo tham số (`js/gen-toan3.js`, `js/gen-toan7-*.js`); mỗi mẫu cho thêm câu mới không giới hạn.

## Toán 3

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể | Sinh câu |
|---|---|---|---|---|---|---|---|
| Số và phép tính | m3-find-unknown | `fu-addsub` tìm số hạng, số bị trừ, số trừ chưa biết | 5 | — | — | 4 | — |
| Số và phép tính | m3-find-unknown | `fu-muldiv` tìm thừa số, số bị chia, số chia chưa biết | 3 | — | — | 2 | — |
| Số và phép tính | m3-mul-div | `md-meaning` ý nghĩa của phép nhân, phép chia | 4 | 3 | — | 6 | — |
| Số và phép tính | m3-mul-div | `md-rem` phép chia có dư | 12 | 4 | — | 15 | — |
| Số và phép tính | m3-times-more-less | `tm-scale` gấp lên, giảm đi một số lần | 5 | — | — | 4 | — |
| Số và phép tính | m3-times-more-less | `tm-ratio` số lớn gấp mấy lần số bé | 3 | — | — | 2 | — |
| Số và phép tính | m3-two-step | `ts-plan` tìm bước trung gian của bài toán hai bước | 5 | — | — | 4 | — |
| Số và phép tính | m3-two-step | `ts-solve` giải và viết lời giải bài toán hai bước | 3 | — | — | 2 | — |
| Số và phép tính | m3-fractions | `fr-equal` một phần mấy: các phần phải bằng nhau | 5 | 3 | — | 7 | — |
| Số và phép tính | m3-fractions | `fr-compare` so sánh một phần hai, một phần ba, một phần tư | 6 | 3 | — | 8 | — |
| Số và phép tính | m3-fractions | `fr-of` tìm một phần mấy của một số | 5 | 7 | — | 11 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-read` đọc, viết và phân tích số có bốn chữ số | 7 | — | t1×5 | 6 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-compare` so sánh, sắp xếp số có bốn chữ số | 5 | — | t1×4 | 4 | — |
| Các số đến 10 000 | m3-numbers-10000 | `n4-round` làm tròn số đến hàng chục, hàng trăm | 4 | — | hk2×1, t1×3 | 3 | — |
| Các số đến 10 000 | m3-ops-10000 | `o4-addsub` đặt tính cộng, trừ trong phạm vi 10 000 | 8 | — | hk2×1, t2×4 | 7 | — |
| Các số đến 10 000 | m3-ops-10000 | `o4-muldiv` nhân, chia số có bốn chữ số cho số có một chữ số | 8 | — | hk2×1, t2×4 | 7 | — |
| Các số đến 10 000 | m3-roman | `ro-read` đọc, viết số La Mã | 10 | — | hk2×1, t1×2 | 9 | — |
| Các số đến 10 000 | m3-roman | `ro-clock` số La Mã trên mặt đồng hồ | 5 | — | t1×2 | 4 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-read` đọc, viết số có năm chữ số và giá trị của từng chữ số | 9 | — | hk2×1, t3×6, t5×2 | 8 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-compare` so sánh, sắp xếp số có năm chữ số | 4 | — | hk2×1, t3×3, t5×1 | 3 | — |
| Các số đến 100 000 | m3-numbers-100000 | `n5-round` làm tròn số đến hàng nghìn, hàng chục nghìn | 5 | — | t3×2 | 4 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-add` phép cộng có nhớ trong phạm vi 100 000 | 6 | — | t3×2 | 5 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-sub` phép trừ có nhớ, trừ từ số tròn nghìn | 6 | — | hk2×1, t3×2 | 5 | — |
| Các số đến 100 000 | m3-ops-100000 | `o5-story` chọn phép cộng hay phép trừ cho bài toán có lời văn | 6 | — | hk2×1, t3×3 | 5 | — |
| Các số đến 100 000 | m3-mental-math | `mm-add-sub` cộng, trừ nhẩm số tròn chục, tròn trăm, tròn nghìn | 5 | — | t3×1 | 4 | — |
| Các số đến 100 000 | m3-mental-math | `mm-mul-div` nhân, chia nhẩm số tròn chục, tròn trăm, tròn nghìn | 5 | — | t4×1 | 4 | — |
| Các số đến 100 000 | m3-mental-math | `mm-zeros` giữ đúng số chữ số 0 khi tính nhẩm | 4 | — | t4×1 | 3 | — |
| Đo lường, thời gian và tiền | m3-measure | `ms-convert` đổi đơn vị mi-li-mét, gam, mi-li-lít | 6 | — | t5×1 | 5 | — |
| Đo lường, thời gian và tiền | m3-measure | `ms-unit` chọn đơn vị và đọc dụng cụ đo | 10 | — | t1×1 | 9 | — |
| Đo lường, thời gian và tiền | m3-km | `km-convert` đổi ki-lô-mét, mét, mi-li-mét | 10 | 3 | — | 12 | — |
| Đo lường, thời gian và tiền | m3-km | `km-unit` chọn đơn vị đo độ dài cho hợp lý | 7 | 3 | — | 9 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-read` cách xem giờ trên đồng hồ | 6 | — | hk2×1, t4×3 | 5 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-dur` cách tính khoảng thời gian | 7 | — | t4×2 | 6 | — |
| Đo lường, thời gian và tiền | m3-clock | `ck-cal` ngày, tháng, năm trên tờ lịch | 3 | 4 | hk2×1, t4×4 | 6 | — |
| Đo lường, thời gian và tiền | m3-money | `mo-count` đếm và so sánh tiền | 9 | — | t1×1, t4×2 | 8 | — |
| Đo lường, thời gian và tiền | m3-money | `mo-change` tính tiền trả lại | 6 | — | hk2×1, t4×1 | 5 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-mul` nhân số có năm chữ số với số có một chữ số | 6 | — | hk2×1, t4×2 | 5 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-div` chia số có năm chữ số cho số có một chữ số | 9 | — | hk2×1, t4×4, t5×1 | 8 | — |
| Nhân, chia trong phạm vi 100 000 | m3-muldiv-100000 | `m5-story` bài toán nhân, chia có hai bước | 3 | 4 | hk2×1 | 6 | — |
| Nhân, chia trong phạm vi 100 000 | m3-expressions | `ex-order` thứ tự tính trong biểu thức: nhân, chia trước; cộng, trừ sau | 9 | — | t5×1 | 8 | 4 |
| Nhân, chia trong phạm vi 100 000 | m3-expressions | `ex-left` biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia | 8 | 3 | — | 10 | 4 |
| Hình học | m3-midpoint | `mp-between` ba điểm thẳng hàng, điểm ở giữa hai điểm | 2 | — | — | 1 | — |
| Hình học | m3-midpoint | `mp-mid` tìm trung điểm bằng đo và gấp | 6 | — | — | 5 | — |
| Hình học | m3-angles-shapes | `as-angle` góc vuông, góc không vuông và kiểm góc bằng ê ke | 4 | — | — | 3 | — |
| Hình học | m3-angles-shapes | `as-shape` đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông | 4 | — | — | 3 | — |
| Hình học | m3-perimeter-area | `pa-peri` chu vi hình chữ nhật, hình vuông | 5 | — | hk2×1, t2×5, t5×1 | 4 | — |
| Hình học | m3-perimeter-area | `pa-area` diện tích hình chữ nhật | 6 | — | hk2×2, t2×5, t5×1 | 5 | — |
| Hình học | m3-perimeter-area | `pa-which` khi nào tính chu vi, khi nào tính diện tích | 4 | 7 | — | 10 | — |
| Hình học | m3-symmetry | `sy-axis` đường đối xứng của một hình | 12 | 3 | — | 14 | — |
| Hình học | m3-symmetry | `sy-solid` khối lập phương, khối hộp, khối trụ, khối cầu | 4 | 3 | — | 6 | — |
| Hình học | m3-shapes-make | `sm-tools` dùng thước, ê ke và compa để đo, vẽ hình | 4 | — | t5×1 | 3 | — |
| Hình học | m3-shapes-make | `sm-circle` tâm, bán kính và đường kính của đường tròn | 5 | — | t5×1 | 4 | — |
| Hình học | m3-shapes-make | `sm-compose` vẽ trên lưới ô vuông và lắp ghép hình | 5 | — | t5×1 | 4 | — |
| Thống kê và xác suất | m3-data-tables | `dt-read` tìm đúng ô trong bảng số liệu | 10 | — | hk2×1, t5×2 | 9 | — |
| Thống kê và xác suất | m3-data-tables | `dt-calc` đếm vạch và tính với số liệu trong bảng | 5 | 2 | hk2×1, t5×4 | 6 | — |
| Thống kê và xác suất | m3-data-compare | `dc-conclude` so sánh và rút ra nhận xét đúng từ bảng số liệu | 14 | 1 | — | 14 | — |
| Thống kê và xác suất | m3-chance | `ch-kind` chắc chắn, có thể hay không thể | 10 | — | hk2×1, t5×3 | 9 | — |
| Thống kê và xác suất | m3-chance | `ch-make` đổi đồ vật để được khả năng cần có | 7 | 4 | — | 10 | — |

58 kỹ năng, 359 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt lớp 3 (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `js/skill-map.js`.

| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|---|
| T3-SO-1 | Số và phép tính | Số và cấu tạo thập phân của một số | 4 | `n4-read`, `n5-read`, `ro-read`, `ro-clock` | 32 | — |
| T3-SO-2 | Số và phép tính | So sánh các số | 3 | `n4-compare`, `n5-compare` | 10 | — |
| T3-SO-3 | Số và phép tính | Làm tròn số | 1 | `n4-round`, `n5-round` | 10 | — |
| T3-PT-1 | Số và phép tính | Phép cộng, phép trừ | 2 | `o4-addsub`, `o5-add`, `o5-sub`, `fu-addsub` | 27 | — |
| T3-PT-2 | Số và phép tính | Phép nhân, phép chia | 5 | `md-meaning`, `md-rem`, `o4-muldiv`, `m5-mul`, `m5-div`, `fu-muldiv`, `tm-scale`, `tm-ratio` | 54 | — |
| T3-PT-3 | Số và phép tính | Tính nhẩm | 1 | `mm-add-sub`, `mm-mul-div`, `mm-zeros` | 15 | — |
| T3-PT-4 | Số và phép tính | Biểu thức số | 4 | `ex-order`, `ex-left` | 18 | 8 |
| T3-PT-5 | Số và phép tính | Thực hành giải quyết vấn đề liên quan đến các phép tính đã học | 1 | `o5-story`, `m5-story`, `ts-plan`, `ts-solve` | 18 | — |
| T3-PS-1 | Số và phép tính | Làm quen với phân số | 2 | `fr-equal`, `fr-compare`, `fr-of` | 17 | — |
| T3-HH-1 | Hình học và đo lường | Quan sát, nhận biết, mô tả hình dạng và đặc điểm của một số hình phẳng và hình khối đơn giản | 5 | `sy-solid`, `as-angle`, `as-shape`, `mp-between`, `mp-mid` | 23 | — |
| T3-HH-2 | Hình học và đo lường | Thực hành đo, vẽ, lắp ghép, tạo hình gắn với một số hình phẳng và hình khối đã học | 4 | `sm-tools`, `sm-circle`, `sm-compose` | 15 | — |
| T3-DL-1 | Hình học và đo lường | Biểu tượng về đại lượng và đơn vị đo đại lượng | 8 | `mo-count`, `ck-cal` | 12 | — |
| T3-DL-2 | Hình học và đo lường | Thực hành đo đại lượng | 2 | `ck-read`, `ms-unit` | 17 | — |
| T3-DL-3 | Hình học và đo lường | Tính toán và ước lượng với các số đo đại lượng | 5 | `pa-peri`, `pa-area`, `pa-which`, `mo-change`, `ck-dur`, `ms-convert`, `km-convert`, `km-unit` | 55 | — |
| T3-TK-1 | Một số yếu tố thống kê và xác suất | Thu thập, phân loại, sắp xếp các số liệu | 1 | `dt-calc` | 6 | — |
| T3-TK-2 | Một số yếu tố thống kê và xác suất | Đọc, mô tả bảng số liệu | 1 | `dt-read` | 10 | — |
| T3-TK-3 | Một số yếu tố thống kê và xác suất | Nhận xét về các số liệu trong bảng | 1 | `dc-conclude` | 15 | — |
| T3-XS-1 | Một số yếu tố thống kê và xác suất | Nhận biết và mô tả các khả năng xảy ra (có tính ngẫu nhiên) của một sự kiện | 1 | `ch-kind`, `ch-make` | 18 | — |

Kỹ năng ngoài yêu cầu lớp 3 (phần mở rộng): `sy-axis`.

### "Con đang ở đâu?" (6 câu)

- Các số đến 100 000 · `n5-read` · m3-numbers-100000/c-trade: Con có 10 thẻ 10 000. Gộp lại là số nào?
- Các số đến 100 000 · `n5-compare` · m3-numbers-100000/c-compare: Dấu nào điền vào chỗ chấm: 52 618 … 52 681?
- Cộng, trừ trong phạm vi 100 000 · `o5-add` · m3-ops-100000/c-carry: 38 527 + 24 365 = ?
- Cộng, trừ trong phạm vi 100 000 · `o5-sub` · m3-ops-100000/c-zero: 80 000 − 34 672 = ?
- Nhân, chia trong phạm vi 100 000 · `m5-mul` · m3-muldiv-100000/c-mul: 13 052 × 6 = ?
- Nhân, chia trong phạm vi 100 000 · `m5-div` · m3-muldiv-100000/c-zero: 45 210 : 5 = ?

### Vùng thiếu

Đề thi thử hiện chỉ có cho học kỳ 2 (5 đề, tháng 1–5), nên các kỹ năng học kỳ 1 không có câu thi là đúng phạm vi đề, không phải lỗi gắn.

- `fu-addsub` (tìm số hạng, số bị trừ, số trừ chưa biết): chưa có câu trong đề thi thử.
- `fu-muldiv` (tìm thừa số, số bị chia, số chia chưa biết): chưa có câu trong đề thi thử.
- `md-meaning` (ý nghĩa của phép nhân, phép chia): chưa có câu trong đề thi thử.
- `md-rem` (phép chia có dư): chưa có câu trong đề thi thử.
- `tm-scale` (gấp lên, giảm đi một số lần): chưa có câu trong đề thi thử.
- `tm-ratio` (số lớn gấp mấy lần số bé): chưa có câu trong đề thi thử.
- `ts-plan` (tìm bước trung gian của bài toán hai bước): chưa có câu trong đề thi thử.
- `ts-solve` (giải và viết lời giải bài toán hai bước): chưa có câu trong đề thi thử.
- `fr-equal` (một phần mấy: các phần phải bằng nhau): chưa có câu trong đề thi thử.
- `fr-compare` (so sánh một phần hai, một phần ba, một phần tư): chưa có câu trong đề thi thử.
- `fr-of` (tìm một phần mấy của một số): chưa có câu trong đề thi thử.
- `km-convert` (đổi ki-lô-mét, mét, mi-li-mét): chưa có câu trong đề thi thử.
- `km-unit` (chọn đơn vị đo độ dài cho hợp lý): chưa có câu trong đề thi thử.
- `ex-left` (biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia): chưa có câu trong đề thi thử.
- `mp-between` (ba điểm thẳng hàng, điểm ở giữa hai điểm): chưa có câu trong đề thi thử.
- `mp-between` (ba điểm thẳng hàng, điểm ở giữa hai điểm): chỉ 2 câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.
- `mp-mid` (tìm trung điểm bằng đo và gấp): chưa có câu trong đề thi thử.
- `as-angle` (góc vuông, góc không vuông và kiểm góc bằng ê ke): chưa có câu trong đề thi thử.
- `as-shape` (đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông): chưa có câu trong đề thi thử.
- `pa-which` (khi nào tính chu vi, khi nào tính diện tích): chưa có câu trong đề thi thử.
- `sy-axis` (đường đối xứng của một hình): chưa có câu trong đề thi thử.
- `sy-solid` (khối lập phương, khối hộp, khối trụ, khối cầu): chưa có câu trong đề thi thử.
- `dc-conclude` (so sánh và rút ra nhận xét đúng từ bảng số liệu): chưa có câu trong đề thi thử.
- `ch-make` (đổi đồ vật để được khả năng cần có): chưa có câu trong đề thi thử.
- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - toan3-ghk2/m3g-01: Số "bảy nghìn không trăm năm mươi tám" viết là số nào?
  - toan3-ghk2/m3g-02: Trong số 6 394, chữ số 3 có giá trị bằng bao nhiêu?
  - toan3-ghk2/m3g-03: Trên tia số ở hình, mũi tên đỏ chỉ vào số nào?
  - toan3-ghk2/m3g-04: Vườn nhãn ở Hưng Yên thu 3 682 kg. Làm tròn đến hàng nghìn được khoản…
  - toan3-ghk2/m3g-05: Đồng hồ chữ số La Mã trên hình đang chỉ mấy giờ?
  - toan3-ghk2/m3g-06: Nam viết số 19 bằng chữ số La Mã là XVIIII. Nam sai ở đâu?
  - toan3-ghk2/m3g-07: Chu vi hình vuông trong hình bằng bao nhiêu xăng-ti-mét?
  - toan3-ghk2/m3g-08: Mỗi ô vuông nhỏ có diện tích 1 cm². Hình tô xanh có diện tích bao nhi…
  - toan3-ghk2/m3g-09: Diện tích hình chữ nhật trong hình bằng bao nhiêu?
  - toan3-ghk2/m3g-10: Bức tranh hình vuông có cạnh dài 9 cm. Diện tích bức tranh bằng bao n…
  - toan3-ghk2/m3g-11: Mặt hộp dài 1 dm, rộng 6 cm. Hà tính diện tích: 1 × 6 = 6 cm². Hà sai…
  - toan3-ghk2/m3g-12: Ghép hai viên gạch vuông cạnh 5 cm như hình. Chu vi hình chữ nhật mới…
  - toan3-ghk2/m3g-13: Sân phơi thóc hình chữ nhật dài 9 m, rộng kém dài 3 m. Diện tích sân …
  - toan3-ghk2/m3g-14: Kết quả của phép cộng 4 638 + 2 594 là bao nhiêu?
  - toan3-ghk2/m3g-15: Kết quả của phép trừ 8 304 − 3 758 là bao nhiêu?
  - toan3-ghk2/m3g-16: Kết quả của phép nhân 1 408 × 6 là bao nhiêu?
  - toan3-ghk2/m3g-17: Trong phép chia 4 827 : 6, thương và số dư lần lượt là bao nhiêu?
  - toan3-ghk2/m3g-18: Tìm số thích hợp thay vào ô dấu hỏi trong hình.
  - toan3-ghk2/m3g-19: Cửa hàng bán 1 350 kg gạo buổi sáng, chiều bán gấp 3 lần. Cả ngày bán…
  - toan3-ghk2/m3g-20: Xe chở 4 800 quyển vở chia đều cho 4 trường. Hỏi 3 trường nhận mấy qu…

## Toán 7

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể | Sinh câu |
|---|---|---|---|---|---|---|---|
| Chương I · Số hữu tỉ | m7-rational | `r-sign` dấu khi cộng, nhân số hữu tỉ | 7 | 3 | — | 9 | 4 |
| Chương I · Số hữu tỉ | m7-rational | `r-frac` cách cộng, nhân, chia phân số | 5 | 6 | — | 10 | 4 |
| Chương I · Số hữu tỉ | m7-rational | `r-order` so sánh số hữu tỉ trên trục số | 6 | 2 | — | 7 | — |
| Chương I · Số hữu tỉ | m7-powers | `pow-sign` dấu của luỹ thừa có cơ số âm | 8 | 3 | — | 10 | 3 |
| Chương I · Số hữu tỉ | m7-powers | `pow-rules` nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa | 5 | 6 | — | 10 | 4 |
| Chương I · Số hữu tỉ | m7-powers | `pow-value` cách tính giá trị của một luỹ thừa | 4 | 6 | — | 9 | 3 |
| Chương I · Số hữu tỉ | m7-order-transpose | `ot-order` thứ tự thực hiện các phép tính | 8 | 2 | — | 9 | 3 |
| Chương I · Số hữu tỉ | m7-order-transpose | `ot-move` quy tắc chuyển vế khi tìm x | 8 | 2 | — | 9 | 3 |
| Chương II · Số thực | m7-real | `real-sqrt` căn bậc hai số học | 8 | 9 | — | 16 | 3 |
| Chương II · Số thực | m7-real | `real-sets` số vô tỉ, số thực và giá trị tuyệt đối | 4 | 3 | — | 6 | 3 |
| Chương II · Số thực | m7-real | `real-line` vị trí số thực trên trục số | 2 | 6 | — | 7 | — |
| Chương II · Số thực | m7-real | `real-round` cách làm tròn số | 3 | 4 | — | 6 | 3 |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-pair` góc đối đỉnh với góc kề bù | 10 | 2 | — | 11 | 3 |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-proof` lập luận thay cho đo góc | 3 | 6 | — | 8 | — |
| Chương III · Góc và đường thẳng song song | m7-angles | `ang-bisect` tia phân giác của góc | 2 | 6 | — | 7 | 3 |
| Chương III · Góc và đường thẳng song song | m7-parallel | `par-pairs` cặp góc so le trong, đồng vị | 8 | 2 | — | 9 | 3 |
| Chương III · Góc và đường thẳng song song | m7-parallel | `par-test` cách dùng góc để kiểm tra hai đường song song | 7 | 2 | — | 8 | — |
| Chương III · Góc và đường thẳng song song | m7-theorems | `thm-gtkl` định lí, giả thiết và kết luận | 4 | — | — | 3 | — |
| Chương III · Góc và đường thẳng song song | m7-theorems | `thm-proof` chứng minh định lí bằng các bước có căn cứ | 4 | — | — | 3 | — |
| Chương IV · Tam giác bằng nhau | m7-congruent-triangles | `cong-sum` tổng ba góc của tam giác | 5 | 2 | — | 6 | 3 |
| Chương IV · Tam giác bằng nhau | m7-congruent-triangles | `cong-case` các trường hợp bằng nhau của tam giác | 10 | 2 | — | 11 | — |
| Chương IV · Tam giác bằng nhau | m7-right-triangle-congruence | `rt-case` các trường hợp bằng nhau của tam giác vuông | 10 | 2 | — | 11 | — |
| Chương IV · Tam giác bằng nhau | m7-right-triangle-congruence | `rt-angle` hai góc nhọn của tam giác vuông | 5 | 2 | — | 6 | 3 |
| Chương IV · Tam giác bằng nhau | m7-isosceles | `iso-angle` góc ở đáy và góc ở đỉnh của tam giác cân | 8 | 2 | — | 9 | 3 |
| Chương IV · Tam giác bằng nhau | m7-isosceles | `iso-axis` trục đối xứng và đường trung trực của tam giác cân | 7 | 2 | — | 8 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-kind` loại dữ liệu và cách thu thập cho đại diện | 5 | 2 | — | 6 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-pie` cách đọc và vẽ biểu đồ hình quạt tròn | 9 | 5 | — | 13 | 3 |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data | `data-line` cách đọc biểu đồ đoạn thẳng | 3 | 6 | — | 8 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data-problems | `dp-check` số liệu vô lí và biểu đồ gây hiểu lầm | 10 | 2 | — | 11 | — |
| Chương V · Thu thập và biểu diễn dữ liệu | m7-data-problems | `dp-decide` cách đặt câu hỏi và quyết định từ dữ liệu | 4 | 1 | — | 4 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportion | `prop-cross` nhân chéo trong tỉ lệ thức | 11 | — | hk2×1, t1×6, t5×1 | 10 | 3 |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportion | `prop-share` chia theo tỉ lệ bằng dãy tỉ số bằng nhau | 4 | — | hk2×1, t1×5, t5×1 | 3 | 3 |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-kind` tỉ lệ thuận với tỉ lệ nghịch | 7 | — | t1×2 | 6 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-direct` cách tính với đại lượng tỉ lệ thuận | 5 | 9 | hk2×1, t1×5, t5×1 | 13 | 3 |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-proportional | `pq-inverse` cách tính với đại lượng tỉ lệ nghịch | 4 | — | hk2×2, t1×5, t5×1 | 3 | 3 |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-paper-stack | `m7-pk-direct` độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số | 5 | — | — | 4 | — |
| Chương VI · Tỉ lệ thức và đại lượng tỉ lệ | m7-paper-stack | `m7-pk-cover` bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ | 4 | — | — | 3 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-algebraic-expressions | `aexpr-words` lập biểu thức đại số từ lời văn, tình huống | 16 | — | t2×3 | 15 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-value` dấu khi thay số âm vào đa thức | 7 | — | hk2×1, t2×2, t5×1 | 6 | 3 |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-collect` cách thu gọn, sắp xếp và tìm bậc của đa thức | 7 | — | hk2×1, t2×4, t5×1 | 6 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial | `poly-root` nghiệm của đa thức | 2 | 4 | hk2×1, t2×2 | 5 | 3 |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-addsub` dấu khi cộng, trừ đa thức | 6 | — | hk2×1, t2×3 | 5 | 3 |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-mul` cách nhân đơn thức, đa thức | 10 | — | hk2×1, t2×4 | 9 | 3 |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-operations | `pop-check` cách thử lại kết quả bằng một số cụ thể | 2 | 6 | — | 7 | 3 |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-division | `pdiv-mono` chia đơn thức cho đơn thức, đa thức cho đơn thức | 6 | — | hk2×1, t2×2 | 5 | — |
| Chương VII · Biểu thức đại số và đa thức một biến | m7-polynomial-division | `pdiv-long` chia đa thức một biến: thương, dư và thử lại | 12 | — | t2×2 | 11 | — |
| Chương VIII · Làm quen với biến cố và xác suất của biến cố | m7-probability | `prob-kind` biến cố chắc chắn, không thể, ngẫu nhiên | 5 | 1 | hk2×1, t3×6 | 5 | — |
| Chương VIII · Làm quen với biến cố và xác suất của biến cố | m7-probability | `prob-value` cách tính xác suất bằng các phần bằng nhau | 11 | — | hk2×2, t3×7, t5×1 | 10 | 3 |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-ineq` bất đẳng thức tam giác | 8 | — | hk2×1, t4×7 | 7 | 3 |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-angle` góc đối diện với cạnh lớn hơn | 4 | — | hk2×1, t3×5, t5×1 | 3 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-sides | `tri-perp` đường vuông góc và đường xiên | 5 | — | hk2×1, t3×4 | 4 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-centroid` trung tuyến và trọng tâm | 7 | — | hk2×1, t4×5, t5×1 | 6 | 3 |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-bisector` giao điểm ba đường phân giác | 3 | 4 | hk2×1, t4×2 | 6 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-medians-bisectors | `tm-tell` trọng tâm với giao điểm ba đường phân giác | 5 | 2 | — | 6 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-perpendicular-altitudes | `alt-foot` đường cao và trực tâm, nhất là trong tam giác tù | 11 | 2 | — | 12 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-triangle-perpendicular-altitudes | `alt-circum` điểm cách đều ba đỉnh (giao ba đường trung trực) | 6 | 4 | hk2×1 | 9 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-geo-real | `gr-measure` đo gián tiếp bằng tam giác bằng nhau và tam giác cân | 9 | — | hk2×1 | 8 | — |
| Chương IX · Quan hệ giữa các yếu tố trong một tam giác | m7-geo-real | `gr-shortest` đường ngắn nhất và điều kiện ghép khung tam giác | 6 | — | t3×1, t4×1 | 5 | — |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `box-cube` hình hộp chữ nhật, hình lập phương: yếu tố và thể tích | 3 | 4 | hk2×2, t5×5 | 6 | 4 |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `prism-faces` mặt, cạnh và hình khai triển của lăng trụ | 4 | 4 | t5×2 | 7 | 4 |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `prism-volume` thể tích lăng trụ đứng | 2 | 4 | t5×3 | 5 | 2 |
| Chương X · Một số hình khối trong thực tiễn | m7-prisms | `prism-lateral` diện tích xung quanh hình hộp, hình lập phương, lăng trụ đứng | 6 | — | hk2×2, t5×3 | 5 | — |

62 kỹ năng, 385 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt lớp 7 (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `js/yccd-toan7.js`.

| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|---|
| T7-SO-1 | Số và đại số | Số hữu tỉ và tập hợp các số hữu tỉ. Thứ tự trong tập hợp các số hữu tỉ | 5 | `r-order` | 7 | — |
| T7-SO-2 | Số và đại số | Các phép tính với số hữu tỉ | 5 | `r-sign`, `r-frac`, `pow-sign`, `pow-rules`, `pow-value`, `ot-order`, `ot-move` | 47 | 24 |
| T7-SO-3 | Số và đại số | Căn bậc hai số học | 2 | `real-sqrt` | 8 | 3 |
| T7-SO-4 | Số và đại số | Số vô tỉ. Số thực | 7 | `real-sets`, `real-line`, `real-round` | 10 | 6 |
| T7-TL-1 | Số và đại số | Tỉ lệ thức và dãy tỉ số bằng nhau | 4 | `prop-cross`, `prop-share` | 16 | 6 |
| T7-TL-2 | Số và đại số | Giải toán về đại lượng tỉ lệ | 2 | `pq-kind`, `pq-direct`, `pq-inverse`, `m7-pk-direct`, `m7-pk-cover` | 27 | 6 |
| T7-DS-1 | Số và đại số | Biểu thức đại số | 3 | `aexpr-words` | 17 | — |
| T7-DS-2 | Số và đại số | Đa thức một biến | 5 | `poly-value`, `poly-collect`, `poly-root`, `pop-addsub`, `pop-mul`, `pop-check`, `pdiv-mono`, `pdiv-long` | 55 | 15 |
| T7-HK-1 | Hình học và đo lường | Hình hộp chữ nhật và hình lập phương | 2 | `box-cube` | 3 | 4 |
| T7-HK-2 | Hình học và đo lường | Lăng trụ đứng tam giác, lăng trụ đứng tứ giác | 3 | `prism-faces`, `prism-volume`, `prism-lateral` | 13 | 6 |
| T7-HH-1 | Hình học và đo lường | Góc ở vị trí đặc biệt. Tia phân giác của một góc | 3 | `ang-pair`, `ang-bisect` | 12 | 6 |
| T7-HH-2 | Hình học và đo lường | Hai đường thẳng song song. Tiên đề Euclid về đường thẳng song song | 3 | `par-pairs`, `par-test` | 16 | 3 |
| T7-HH-3 | Hình học và đo lường | Khái niệm định lí, chứng minh một định lí | 1 | `ang-proof`, `thm-gtkl`, `thm-proof` | 13 | — |
| T7-HH-4 | Hình học và đo lường | Tam giác. Tam giác bằng nhau. Tam giác cân. Quan hệ giữa đường vuông góc và đường xiên. Các đường đồng quy của tam giác | 8 | `tri-ineq`, `tri-angle`, `tri-perp`, `cong-sum`, `cong-case`, `rt-case`, `rt-angle`, `tm-centroid`, `tm-bisector`, `tm-tell`, `iso-angle`, `iso-axis`, `alt-foot`, `alt-circum` | 100 | 15 |
| T7-HH-5 | Hình học và đo lường | Giải bài toán có nội dung hình học và vận dụng giải quyết vấn đề thực tiễn liên quan đến hình học | 2 | `gr-measure`, `gr-shortest` | 16 | — |
| T7-HH-6 | Hình học và đo lường | Thực hành trong phòng máy tính với phần mềm toán học (nếu nhà trường có điều kiện thực hiện) | 2 | **chưa có bài** | 0 | — |
| T7-TK-1 | Một số yếu tố thống kê và xác suất | Thu thập, phân loại, biểu diễn dữ liệu theo các tiêu chí cho trước | 2 | `data-kind` | 6 | — |
| T7-TK-2 | Một số yếu tố thống kê và xác suất | Mô tả và biểu diễn dữ liệu trên các bảng, biểu đồ | 3 | `data-pie`, `data-line` | 12 | 3 |
| T7-TK-3 | Một số yếu tố thống kê và xác suất | Hình thành và giải quyết vấn đề đơn giản xuất hiện từ các số liệu và biểu đồ thống kê đã có | 3 | `dp-check`, `dp-decide` | 15 | — |
| T7-XS-1 | Một số yếu tố thống kê và xác suất | Làm quen với biến cố ngẫu nhiên. Làm quen với xác suất của biến cố ngẫu nhiên trong một số ví dụ đơn giản | 2 | `prob-kind`, `prob-value` | 17 | 3 |
| T7-XS-2 | Một số yếu tố thống kê và xác suất | Thực hành trong phòng máy tính với phần mềm toán học (nếu nhà trường có điều kiện thực hiện) | 1 | **chưa có bài** | 0 | — |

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
- `real-round` (cách làm tròn số): chưa có câu trong đề thi thử.
- `ang-pair` (góc đối đỉnh với góc kề bù): chưa có câu trong đề thi thử.
- `ang-proof` (lập luận thay cho đo góc): chưa có câu trong đề thi thử.
- `ang-bisect` (tia phân giác của góc): chưa có câu trong đề thi thử.
- `par-pairs` (cặp góc so le trong, đồng vị): chưa có câu trong đề thi thử.
- `par-test` (cách dùng góc để kiểm tra hai đường song song): chưa có câu trong đề thi thử.
- `thm-gtkl` (định lí, giả thiết và kết luận): chưa có câu trong đề thi thử.
- `thm-proof` (chứng minh định lí bằng các bước có căn cứ): chưa có câu trong đề thi thử.
- `cong-sum` (tổng ba góc của tam giác): chưa có câu trong đề thi thử.
- `cong-case` (các trường hợp bằng nhau của tam giác): chưa có câu trong đề thi thử.
- `rt-case` (các trường hợp bằng nhau của tam giác vuông): chưa có câu trong đề thi thử.
- `rt-angle` (hai góc nhọn của tam giác vuông): chưa có câu trong đề thi thử.
- `iso-angle` (góc ở đáy và góc ở đỉnh của tam giác cân): chưa có câu trong đề thi thử.
- `iso-axis` (trục đối xứng và đường trung trực của tam giác cân): chưa có câu trong đề thi thử.
- `data-kind` (loại dữ liệu và cách thu thập cho đại diện): chưa có câu trong đề thi thử.
- `data-pie` (cách đọc và vẽ biểu đồ hình quạt tròn): chưa có câu trong đề thi thử.
- `data-line` (cách đọc biểu đồ đoạn thẳng): chưa có câu trong đề thi thử.
- `dp-check` (số liệu vô lí và biểu đồ gây hiểu lầm): chưa có câu trong đề thi thử.
- `dp-decide` (cách đặt câu hỏi và quyết định từ dữ liệu): chưa có câu trong đề thi thử.
- `m7-pk-direct` (độ dày chồng giấy tỉ lệ thuận với số tờ, đo nhiều tờ cho ít sai số): chưa có câu trong đề thi thử.
- `m7-pk-cover` (bìa cố định: trừ bìa hoặc so hai quyển để tìm độ dày một tờ): chưa có câu trong đề thi thử.
- `pop-check` (cách thử lại kết quả bằng một số cụ thể): chưa có câu trong đề thi thử.
- `tm-tell` (trọng tâm với giao điểm ba đường phân giác): chưa có câu trong đề thi thử.
- `alt-foot` (đường cao và trực tâm, nhất là trong tam giác tù): chưa có câu trong đề thi thử.
- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - toan7-t4/m7-well: Ba ngôi nhà A, B, C không thẳng hàng như hình. Muốn đào một cái giếng…
  - toan7-t4/m7-circum-dist: O là giao điểm ba đường trung trực của tam giác ABC, OA = 5 cm. Tính …
  - toan7-t4/m7-alt-def: Đường cao kẻ từ đỉnh A của tam giác ABC là đoạn thẳng nào?
  - toan7-t4/m7-ortho-right: Tam giác ABC vuông tại A. Trực tâm của tam giác ở đâu?
  - toan7-t4/m7-ortho-obtuse: Tam giác ABC có ∠A = 120°. Trực tâm của tam giác nằm ở đâu?
  - toan7-t4/m7-alt-concur: Trong hình, AD và BE là hai đường cao của tam giác ABC, cắt nhau tại …
  - toan7-t4/m7-equilateral: Trong một tam giác đều, trọng tâm, trực tâm, giao ba đường phân giác …
  - toan7-t4/m7-inside: Điểm nào dưới đây luôn nằm bên trong tam giác, dù tam giác nhọn, vuôn…
  - toan7-ghk2/t7g2-1: Từ đẳng thức 3 · 8 = 4 · 6, tỉ lệ thức nào dưới đây đúng?
  - toan7-ghk2/t7g2-2: Tìm số x thoả mãn tỉ lệ thức x/10 = 3/5.
  - toan7-ghk2/t7g2-3: Con pha nước chanh theo tỉ lệ 2 phần nước cốt : 5 phần nước lọc. Dùng…
  - toan7-ghk2/t7g2-4: Tìm x, y biết x/4 = y/7 và y − x = 12. Bạn Nam viết: (y − x)/(7 + 4) …
  - toan7-ghk2/t7g2-5: Biết x/2 = y/5 và x + y = 28. Giá trị của x và y lần lượt là bao nhiê…
  - toan7-ghk2/t7g2-6: Hai vườn bưởi ở Bến Tre thu hoạch chênh nhau 45 kg, sản lượng tỉ lệ v…
  - toan7-ghk2/t7g2-7: Đại lượng y tỉ lệ thuận với x theo hệ số tỉ lệ k = 4. Công thức liên …
  - toan7-ghk2/t7g2-8: Biết y tỉ lệ nghịch với x theo công thức y = 36/x. Khi x = 9 thì giá …
  - toan7-ghk2/t7g2-9: Quan sát bảng giá trị của hai đại lượng x và y tỉ lệ thuận. Số thích …
  - toan7-ghk2/t7g2-10: Mua 4 quyển vở cùng loại ở nhà sách hết 32 000 đồng. Nếu con mua 7 qu…
  - toan7-ghk2/t7g2-11: Xe máy đi từ Cần Thơ về Mỹ Tho với vận tốc 40 km/h mất 3 giờ. Nếu đi …
  - toan7-ghk2/t7g2-12: Một tổ 8 công nhân ở Lâm Đồng hái xong đồi chè trong 6 ngày. Muốn xon…
  - toan7-ghk2/t7g2-13: Biểu thức đại số biểu thị chu vi hình chữ nhật có chiều dài a và chiề…
  - toan7-ghk2/t7g2-14: Bậc của đa thức P(x) = 3x² − 7x⁴ + 5x − 1 là bao nhiêu?
  - toan7-ghk2/t7g2-15: Hệ số tự do của đa thức Q(x) = 5x³ − 2x + 9 là số nào?
  - toan7-ghk2/t7g2-16: Số nào dưới đây là nghiệm của đa thức H(x) = 3x − 12?
  - toan7-ghk2/t7g2-17: Giá trị của biểu thức 2x² − 3y + 1 tại x = −2 và y = 3 là bao nhiêu?
  - toan7-ghk2/t7g2-18: Bạn Lan tính: (3x² − 4x + 2) − (x² − 2x + 5) = 2x² − 6x + 7. Bạn Lan …
  - toan7-ghk2/t7g2-19: Hình chữ nhật có chiều dài 2x + 5 và chiều rộng 3x (x > 0). Đa thức b…
  - toan7-ghk2/t7g2-20: Thương của phép chia đa thức (8x³ − 12x² + 4x) : (4x) với x ≠ 0 là đa…
- Câu bộ luyện chưa gắn kỹ năng (phần trăm, tỉ lệ bản đồ, trung bình cộng, thứ tự phép tính: ngoài các bài hiện có): 25 câu: luyen-d1-rational/d1-order, luyen-d1-rational/d1-order2, luyen-d4-percent/d4-cut, luyen-d4-percent/d4-of, luyen-d4-percent/d4-newpct, luyen-d4-percent/d4-initial, luyen-d4-percent/d4-vat, luyen-d4-percent/d4-double, luyen-d4-percent/d4-back, luyen-d4-percent/d4-vat-err, luyen-d4-percent/d4-two, luyen-d5-scale/d5-read, luyen-d5-scale/d5-km, luyen-d5-scale/d5-sq, luyen-d5-scale/d5-real, luyen-d5-scale/d5-rect, luyen-d5-scale/d5-line, luyen-d5-scale/d5-len-err, luyen-d5-scale/d5-area-err, luyen-d5-scale/d5-sq-err, luyen-d6-data/d6-total, luyen-d6-data/d6-least, luyen-d6-data/d6-avg, luyen-d6-data/d6-rel, luyen-d6-data/d6-avg-err.
