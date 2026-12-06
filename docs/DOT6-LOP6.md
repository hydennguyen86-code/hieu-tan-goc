# Đợt 6: lớp 6, đặc tả giao việc (Opus, 05/12/2026)

Nhánh: `lop6-dot6` (tách từ `split-khtn`). 16 bài: 8 bài Toán 6, 8 bài KHTN 6 (3 Vật lý, 2 Hoá học, 3 Sinh học). Lớp 6 chưa có bài nào trước đợt này.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống `docs/DOT1-LOP4-LOP8.md` §1–§3 và các bổ sung ở `docs/DOT2-LOP4-LOP8.md` §1. Đọc cả hai trước. Phần dưới chỉ ghi những điều mới.

Dòng manifest, khoá học (`toan6`, `vatly6`, `hoahoc6`, `sinhhoc6`) và tệp giữ chỗ đã có. Agent **thay toàn bộ** 2 tệp giữ chỗ của bài mình (`lessons/<id>/lesson.js`, `lessons/<id>/widgets.js`), không tạo hay sửa tệp nào khác.

## 1. Bổ sung cho đợt này

1. **Mức tuổi:** lớp 6 (11 tuổi) dùng mức chữ lớp 7 (`tests/visual-first.test.js`, tầng OLDER). Chữ trong hình ≥ 16 trong khung 400. Tiếng Anh B1. Câu ngắn hơn lớp 7 một chút vì bé mới lên cấp 2.
2. **Bài mẫu đọc trước:**
   - Kiểu hình và widget: `lessons/m3-mul-div/`, `lessons/p7-friction/`.
   - Toán: `lessons/m7-rational/` (trục số, số âm), `lessons/m4-fractions/` (phân số, hình chia phần), `lessons/m5-decimals/` (số thập phân, bảng hàng), `lessons/m7-proportion/` (tỉ số), `lessons/m7-angles/` (vẽ góc bằng `onCircle`).
   - KHTN: `lessons/p8-density/` (đo, cân), `lessons/c7-atom/` (mô hình hạt), `lessons/b7-photosynthesis/` (tế bào lá), `lessons/s3-day-night/` (Trái Đất, Mặt Trời).
   - Được **chép** hàm vẽ hay hàm thuần sang tệp của mình. **Không gọi** sang bài khác lúc chạy, **không sửa** tệp bài khác.
3. **Nguồn kiến thức (SGK Kết nối tri thức), bản OCR mỗi trang PDF một tệp:**
   - Toán 6 tập một: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/t6a/NNN.txt`
   - Toán 6 tập hai: `.../books/txt/t6b/NNN.txt`
   - KHTN 6: `.../books/txt/k6/NNN.txt`
   - `...` là `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad`. NNN là số trang PDF (Toán 6: trang PDF = trang sách + 1).
   - **Đọc hết các trang của bài mình** (ghi ở mục bài): thuật ngữ trong khung "KHÁI NIỆM, THUẬT NGỮ", định nghĩa trong khung, cách viết, ví dụ. Chỗ OCR khó đọc thì mở ảnh `.../books/ocr/<t6a|t6b|k6>/p-NNN.png`.
   - Viết lời và hình của riêng mình. Không chép nguyên văn sách, không chép hình sách.
4. **Viết số:** nhóm nghìn bằng khoảng trắng: 1 000; 10 000. Số thập phân `vi` dùng dấu phẩy, `en` dấu chấm. Phân số a/b. Số âm dùng dấu trừ "−" như SGK (ví dụ −3), và trong `en` cũng vậy. Luỹ thừa viết 2³ (chữ số mũ Unicode) hoặc `<tspan baseline-shift="super">` trong hình.
5. **Bài có tiền đề** (`m6-primes` cần `m6-divisibility`; `m6-gcd-lcm` cần `m6-primes`; `b6-cell-division` cần `b6-cells`): có `summary.links` nối với bài trước và ít nhất một câu `kind: 'connect'`.
6. **An toàn:** nhiệt kế, đèn cồn, nước nóng, kính hiển vi (lam kính vỡ) cần khối `{ type: 'callout', kind: 'warning' }` ở bước 3 và câu "làm cùng bố mẹ hoặc thầy cô". Không gợi ý thí nghiệm có lửa ở nhà. Không nhìn thẳng vào Mặt Trời.
7. **Môn học tách riêng:** bài `p6-*` thuộc Vật lý 6, `c6-*` thuộc Hoá học 6, `b6-*` thuộc Sinh học 6 (đã khai trong `js/courses.js`). Không sửa tệp đó.

## 2. Nội dung từng bài

### `m6-powers` · Luỹ thừa và thứ tự thực hiện phép tính (Toán 6 Bài 6–7, OCR t6a 023–028)
- **Ý chính:** aⁿ là tích n thừa số a; cơ số, số mũ; a² đọc "a bình phương", a³ "a lập phương"; a¹ = a; quy ước a⁰ = 1 (a ≠ 0) nếu SGK có. Nhân, chia hai luỹ thừa cùng cơ số: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ (m ≥ n, a ≠ 0). Thứ tự thực hiện phép tính: ngoặc → luỹ thừa → nhân chia → cộng trừ; cùng mức thì từ trái sang phải.
- **Ngộ nhận:** 2³ = 6 (nhân cơ số với số mũ); 2³ · 2² = 2⁶ hay 4⁵; 3 + 2 · 5 = 25; 2 · 3² = 36 (bình phương cả tích).
- **Hình:** 2, 4, 8, 16 ô vuông nhân đôi (vi khuẩn hoặc tờ giấy gấp đôi); hình vuông 3 × 3 ô cho 3², khối lập phương 2 × 2 × 2 cho 2³ (đếm được 8 khối); cây biểu thức cho thứ tự phép tính.
- **Widget:** "máy nhân đôi": bé bấm +1 số mũ, hình nhân đôi số ô; chế độ thứ hai "thứ tự phép tính": bé bấm phép tính nào làm trước, máy tô và rút gọn từng bước, báo sai khi chọn sai thứ tự.
  - `model`: `pow(a, n)`, `mulSame(m, n)`, `divSame(m, n)`, `evaluate(tokens)` theo đúng thứ tự, `nextStep(tokens)` trả về chỉ số phép tính phải làm trước.

### `m6-divisibility` · Quan hệ chia hết và dấu hiệu chia hết (Toán 6 Bài 8–9, OCR t6a 030–038)
- **Ý chính:** a chia hết cho b (a ⋮ b) khi có số tự nhiên k để a = kb; ước và bội; cách tìm ước, bội. Tính chất chia hết của một tổng (mọi số hạng chia hết thì tổng chia hết; đúng một số hạng không chia hết thì tổng không chia hết). Dấu hiệu chia hết cho 2, 5 (chữ số tận cùng), cho 3, 9 (tổng các chữ số).
- **Ngộ nhận:** "số tận cùng là 3 thì chia hết cho 3"; "chia hết cho 3 thì chia hết cho 9"; "tổng chia hết thì từng số hạng chia hết"; quên 1 và chính nó là ước.
- **Hình:** 12 viên kẹo xếp thành các hàng đều (1×12, 2×6, 3×4) để thấy ước; dãy bội của 4 trên tia số; bảng các chữ số tận cùng.
- **Widget:** "xếp hàng đều": bé chọn số kẹo và số hàng, hình xếp và báo dư bao nhiêu; chế độ "dấu hiệu": nhập số, máy chỉ chữ số tận cùng và tổng các chữ số, đánh dấu chia hết cho 2, 3, 5, 9.
  - `model`: `divides(b, a)`, `divisors(n)`, `multiples(n, max)`, `digitSum(n)`, `test(n)` → `{ by2, by3, by5, by9 }`, `arrange(n, rows)` → `{ cols, rest }`.

### `m6-primes` · Số nguyên tố (Toán 6 Bài 10, OCR t6a 039–044)
- **Tiền đề:** `m6-divisibility`.
- **Ý chính:** số nguyên tố là số tự nhiên lớn hơn 1, chỉ có hai ước 1 và chính nó; hợp số có nhiều hơn hai ước; 0 và 1 không là số nguyên tố, không là hợp số. Phân tích một số ra thừa số nguyên tố (sơ đồ cây, sơ đồ cột) và viết gọn bằng luỹ thừa: 60 = 2² · 3 · 5. Kết quả phân tích là duy nhất (không kể thứ tự).
- **Ngộ nhận:** "1 là số nguyên tố"; "mọi số lẻ là số nguyên tố" (9, 15); "2 là hợp số vì chẵn"; dừng phân tích ở thừa số chưa nguyên tố (60 = 4 · 15).
- **Hình:** số chỉ xếp được thành một hàng (7 chấm) so với xếp được hình chữ nhật (12 chấm); bảng 1–50 sàng Eratosthenes; sơ đồ cây của 60 và 72.
- **Widget:** "sàng số": bảng 2–100, bé bấm một số nguyên tố, các bội của nó bị gạch; và "cây thừa số": bé chọn số chia nguyên tố, cây mọc tới khi mọi lá là số nguyên tố.
  - `model`: `isPrime(n)`, `sieve(max)`, `factorize(n)` → `[[p, k], …]`, `formatFactors(list)` → "2² · 3 · 5", `treeStep(n, p)`.

### `m6-gcd-lcm` · Ước chung lớn nhất và bội chung nhỏ nhất (Toán 6 Bài 11–12, OCR t6a 045–056)
- **Tiền đề:** `m6-primes`.
- **Ý chính:** ước chung, ƯCLN; tìm ƯCLN bằng phân tích ra thừa số nguyên tố (lấy thừa số chung với số mũ nhỏ nhất); hai số nguyên tố cùng nhau khi ƯCLN = 1; rút gọn phân số về tối giản bằng ƯCLN. Bội chung, BCNN (thừa số chung và riêng, số mũ lớn nhất); quy đồng mẫu bằng BCNN. Bài toán thực tế (chia đều nhiều nhất, lịch lặp lại cùng ngày).
- **Ngộ nhận:** nhầm ƯCLN với BCNN trong bài toán lời; "ƯCLN lấy số mũ lớn nhất"; "BCNN(a, b) luôn bằng a · b"; quên thừa số riêng.
- **Hình:** hai hàng gạch dài 12 và 18 chia đoạn đều lớn nhất (6); hai đèn nhấp nháy mỗi 4 và 6 giây trên trục thời gian, cùng sáng lại ở giây 12; sơ đồ Venn thừa số nguyên tố.
- **Widget:** "hai nhịp": bé chọn a, b; hai dãy bội tô trên trục, chỗ trùng đầu tiên là BCNN; chế độ ước: hai dãy ước, chỗ chung lớn nhất là ƯCLN; hiện cách tính bằng thừa số.
  - `model`: `gcd(a, b)`, `lcm(a, b)`, `commonDivisors(a, b)`, `commonMultiples(a, b, max)`, `byFactors(a, b)` → `{ gcd, lcm, steps }`, `simplify(n, d)`.

### `m6-integers` · Số nguyên. Cộng và trừ số nguyên (Toán 6 Bài 13–14, OCR t6a 058–067)
- **Ý chính:** số nguyên âm (nhiệt độ dưới 0 °C, độ cao dưới mực nước biển, nợ); tập hợp ℤ; trục số; số đối; so sánh (trên trục số, số bên trái nhỏ hơn; mọi số âm nhỏ hơn 0). Cộng hai số nguyên cùng dấu, khác dấu; trừ là cộng với số đối: a − b = a + (−b).
- **Ngộ nhận:** "−5 > −2 vì 5 > 2"; (−3) + (−4) = 7; 2 − 5 không làm được; a − (−b) = a − b.
- **Hình:** nhiệt kế có vạch dưới 0; độ cao: máy bay, mực nước biển, tàu ngầm; trục số với bước nhảy mũi tên cho cộng, trừ (vẽ đúng tỉ lệ đơn vị).
- **Widget:** "nhảy trên trục số": bé chọn số bắt đầu, phép cộng hay trừ, số bước; con ếch nhảy, kết quả hiện; chế độ nhiệt kế (nhiệt độ tăng, giảm).
  - `model`: `add(a, b)`, `sub(a, b)`, `opposite(a)`, `compare(a, b)`, `jumps(start, op, b)` → danh sách vị trí, `fmt(n)` dùng dấu "−".

### `m6-symmetry` · Hình có trục đối xứng, hình có tâm đối xứng (Toán 6 Bài 21–22, OCR t6a 099–108)
- **Ý chính:** trục đối xứng: gấp theo đường thẳng thì hai nửa trùng nhau; hình có thể có 0, 1, nhiều trục (tam giác đều 3, hình vuông 4, hình tròn vô số). Tâm đối xứng: quay nửa vòng (180°) quanh điểm O thì hình trùng chính nó; hình bình hành có tâm đối xứng là giao điểm hai đường chéo. Đối xứng trong tự nhiên (lá, bướm, bông tuyết).
- **Ngộ nhận:** "đường chéo hình chữ nhật là trục đối xứng"; "hình bình hành có trục đối xứng"; "chữ N có trục đối xứng" (chỉ có tâm); nhầm trục với tâm.
- **Hình:** các hình phẳng vẽ đúng với mọi trục (nét đứt) đếm đúng số; hình chữ nhật có đường chéo bị gạch (không phải trục); chữ cái H, N, S, A; hình quay 180° quanh tâm.
- **Widget:** "gương và quay": bé chọn hình (tam giác đều, hình vuông, hình chữ nhật, hình thoi, hình bình hành, thang cân, chữ cái), bấm thử một đường thẳng làm trục (nhóm đường có sẵn), máy lật và báo trùng hay không; nút quay 180° kiểm tâm.
  - `model`: `axesOf(shape)` → danh sách trục, `hasCenter(shape)`, `reflect(points, axis)`, `rotate180(points, center)`, `same(pointsA, pointsB)`.

### `m6-fractions` · Phân số bằng nhau. So sánh phân số (Toán 6 Bài 23–24, OCR t6b 005–015)
- **Ý chính:** phân số a/b với a, b nguyên, b ≠ 0 (mở rộng: −2/5); a/b = c/d khi a · d = b · c; tính chất cơ bản (nhân, chia cả tử và mẫu cho cùng số khác 0); rút gọn về phân số tối giản. So sánh: quy đồng mẫu dương rồi so tử; phân số âm, dương; hỗn số dương.
- **Ngộ nhận:** "2/3 < 2/5 vì 3 < 5"; cộng cùng một số vào tử và mẫu thì bằng nhau; "−2/5 và 2/−5 khác nhau"; rút gọn bằng cách gạch chữ số.
- **Hình:** cùng một thanh sô-cô-la chia 3 phần lấy 2 và chia 6 phần lấy 4 (bằng nhau, vẽ đúng tỉ lệ); hai phân số trên trục số; hỗn số 2 1/3 bằng 2 hình tròn và 1/3.
- **Widget:** "thanh phân số": hai thanh xếp chồng, bé chọn tử, mẫu từng thanh; máy so độ dài và hiện phép nhân chéo; nút "rút gọn" chia cho ƯCLN.
  - `model`: `equal(a, b, c, d)`, `simplify(a, b)`, `compare(a, b, c, d)` → −1/0/1, `toCommon(fracs)`, `toMixed(a, b)`.

### `m6-percent` · Tỉ số và tỉ số phần trăm (Toán 6 Bài 31, OCR t6b 039–043)
- **Ý chính:** tỉ số của a và b (b ≠ 0) là a : b, hai đại lượng cùng loại phải cùng đơn vị; tỉ số phần trăm a/b · 100%; tìm giá trị phần trăm của một số (m% của b), tìm một số khi biết giá trị phần trăm của nó. Ứng dụng: giảm giá, lãi suất đơn giản, tỉ lệ bản đồ nếu SGK có.
- **Ngộ nhận:** tỉ số 30 cm với 2 m là 15 (quên đổi đơn vị); giảm 20% rồi tăng 20% thì về giá cũ; 25% của 80 là 80 : 25; tỉ số a : b và b : a như nhau.
- **Hình:** lưới 10 × 10 ô tô m ô cho m%; hai thanh so sánh độ dài cùng đơn vị; mác giá giảm 20%.
- **Widget:** "lưới trăm ô": bé chọn phần trăm, lưới tô số ô; chế độ "giảm giá": chọn giá và phần trăm giảm, thanh giá cũ, phần giảm, giá mới đúng tỉ lệ.
  - `model`: `ratio(a, b)`, `percentOf(m, b)`, `whole(part, m)`, `asPercent(a, b)`, `discount(price, m)`.

### `p6-measuring` · Đo chiều dài, khối lượng và nhiệt độ (KHTN 6 Bài 5, 6, 8, OCR k6 018–022, 025–028)
- **Ý chính:** đơn vị đo chiều dài (m), khối lượng (kg), nhiệt độ (°C, K nếu SGK có, °F chỉ nếu SGK có); dụng cụ đo (thước, cân, nhiệt kế); giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN); các bước đo (ước lượng, chọn dụng cụ, đặt đúng, đặt mắt đúng, đọc và ghi kết quả); cảm giác tay không đo đúng nhiệt độ.
- **Ngộ nhận:** đặt mắt xiên khi đọc vạch; đo từ mép thước chứ không từ vạch 0; chọn thước GHĐ nhỏ để đo vật dài; "tay nhúng nước ấm thì biết đúng nhiệt độ".
- **Hình:** thước có vạch chia (tính đúng ĐCNN), đặt mắt đúng và sai; cân đồng hồ kim chỉ đúng vạch; nhiệt kế y tế, nhiệt kế rượu; ba cốc nước nóng, ấm, lạnh.
- **Widget:** "đọc dụng cụ": máy đưa một dụng cụ (thước, cân, nhiệt kế) có GHĐ và ĐCNN ngẫu nhiên có seed, kim hoặc vật ở một vạch; bé nhập GHĐ, ĐCNN, số đo.
  - `model`: `scale(kind, seed)` → `{ max, step, value }`, `readsAs(scale)`, `checkReading(scale, input)`, `rng(seed)`.

### `c6-states` · Các thể của chất và sự chuyển thể (KHTN 6 Bài 10, OCR k6 031–036)
- **Ý chính:** ba thể rắn, lỏng, khí: hình dạng, thể tích, khả năng chịu nén; mô hình hạt (sắp xếp và chuyển động). Sự nóng chảy, đông đặc, bay hơi, ngưng tụ (sôi là bay hơi cả trong lòng chất lỏng); nhiệt độ nóng chảy, nhiệt độ sôi của nước ở áp suất thường (0 °C, 100 °C). Vòng tuần hoàn nước nối với lớp 4.
- **Ngộ nhận:** "hạt nước đá lạnh hơn hạt nước" theo nghĩa hạt thay đổi; "khi sôi, bọt khí là không khí"; "bay hơi chỉ xảy ra khi đun sôi"; "hơi nước nhìn thấy được" (thấy là giọt nhỏ đã ngưng tụ).
- **Hình:** ba ô mô hình hạt (số hạt bằng nhau ở cả ba ô); sơ đồ bốn mũi tên chuyển thể có tên đúng; nồi nước sôi, cốc nước đá đọng nước bên ngoài.
- **Widget:** "lò nhiệt": thanh nhiệt độ cho nước từ −20 °C đến 120 °C; ô hạt đổi cách sắp xếp, nhãn thể đổi; đồ thị nhiệt độ theo thời gian khi đun có đoạn nằm ngang ở 0 °C và 100 °C.
  - `model`: `stateAt(tempC)` (nước, áp suất thường), `transition(from, to)` → tên chuyển thể, `heatingCurve(steps)`.

### `c6-oxygen-air` · Oxygen. Không khí (KHTN 6 Bài 11, OCR k6 037–042)
- **Ý chính:** tính chất của oxygen (khí không màu, không mùi, ít tan trong nước, duy trì sự cháy và sự sống); thành phần không khí theo thể tích: nitrogen khoảng 78%, oxygen khoảng 21%, còn lại khoảng 1% (carbon dioxide, hơi nước, khí khác); vai trò của không khí; ô nhiễm không khí, nguyên nhân và cách bảo vệ. Tên khí theo SGK mới (oxygen, nitrogen, carbon dioxide).
- **Ngộ nhận:** "không khí phần lớn là oxygen"; "oxygen tự cháy"; "nến tắt trong cốc úp vì hết không khí" (hết oxygen, vẫn còn nitrogen).
- **Hình:** lưới 100 ô: 78 ô nitrogen, 21 ô oxygen, 1 ô khí khác (đếm đúng); nến úp cốc; nguồn gây ô nhiễm.
- **Widget:** "cốc úp nến": bé chọn cỡ cốc, nến cháy lâu hơn trong cốc lớn (tỉ lệ thuận với thể tích, mô hình đơn giản, ghi rõ là ước lượng); chế độ "lưới 100 ô" ghép thành phần không khí.
  - `model`: `airComposition()` → các phần trăm cộng bằng 100, `burnSeconds(volumeMl)` (tỉ lệ thuận, hệ số ghi rõ), `gridCells(composition)`.

### `b6-cells` · Tế bào: đơn vị cơ sở của sự sống (KHTN 6 Bài 18–19, OCR k6 065–070)
- **Ý chính:** tế bào là đơn vị cấu trúc và chức năng của cơ thể sống; hình dạng, kích thước (đa số phải dùng kính hiển vi; vài tế bào thấy bằng mắt thường như trứng cá); ba thành phần chính: màng tế bào, tế bào chất, nhân (hoặc vùng nhân); tế bào nhân sơ và nhân thực; tế bào động vật và thực vật (thành tế bào, lục lạp, không bào lớn ở thực vật).
- **Ngộ nhận:** "tế bào nào cũng có nhân"; "tế bào động vật có lục lạp"; "tế bào to thì cơ thể to"; nhầm màng tế bào với thành tế bào.
- **Hình:** tế bào thực vật và động vật cạnh nhau, chú thích đúng bào quan; vi khuẩn (nhân sơ) không có nhân; thước kích thước tương đối (dùng µm, đúng bậc độ lớn).
- **Widget:** "lắp tế bào": bé chọn loại tế bào (động vật, thực vật, vi khuẩn), kéo hoặc bấm thêm bào quan; máy báo thiếu hoặc thừa (ví dụ thêm lục lạp vào tế bào động vật).
  - `model`: `PARTS`, `required(kind)`, `allowed(kind)`, `check(kind, parts)` → `{ missing, wrong }`.

### `b6-cell-division` · Sự lớn lên và sinh sản của tế bào (KHTN 6 Bài 20, OCR k6 071–073)
- **Tiền đề:** `b6-cells`.
- **Ý chính:** tế bào lớn lên rồi phân chia (sinh sản); một tế bào phân chia tạo hai tế bào con; sau n lần phân chia từ một tế bào có 2ⁿ tế bào; ý nghĩa: cơ thể lớn lên, thay thế tế bào già, tế bào bị tổn thương. Thứ tự: nhân phân chia trước, rồi tế bào chất.
- **Ngộ nhận:** "sau 3 lần phân chia có 6 tế bào"; "cơ thể lớn lên chỉ do tế bào to ra"; "tế bào con nhỏ mãi".
- **Hình:** sơ đồ 1 → 2 → 4 → 8 tế bào đếm đúng; các giai đoạn lớn lên rồi chia; vết xước lành lại.
- **Widget:** "bấm phân chia": mỗi lần bấm, mọi tế bào chia đôi; bảng số lần và số tế bào; câu hỏi số lần cần để vượt một số cho trước.
  - `model`: `cellsAfter(n, start)`, `divisionsToReach(target, start)`, `table(n)`.

### `b6-classification` · Phân loại sinh vật và khoá lưỡng phân (KHTN 6 Bài 25–26, OCR k6 087–092)
- **Ý chính:** vì sao phân loại; các bậc phân loại từ thấp đến cao (loài, chi, họ, bộ, lớp, ngành, giới) theo đúng thứ tự SGK; năm giới (theo SGK: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật); tên khoa học (nếu SGK có); khoá lưỡng phân: mỗi bước chia hai theo một đặc điểm đối lập.
- **Ngộ nhận:** đảo thứ tự bậc phân loại; "nấm là thực vật"; câu hỏi khoá lưỡng phân không đối lập ("có cánh" và "to").
- **Hình:** bậc phân loại như các hộp lồng nhau; khoá lưỡng phân cho 4–6 con vật quen (mèo, cá, chim, ếch, bướm) có hình đúng đặc điểm.
- **Widget:** "khoá lưỡng phân": bé đi theo các câu hỏi có/không để tìm tên một sinh vật; chế độ xếp: tự chọn đặc điểm để chia nhóm, máy báo câu hỏi có chia đôi được nhóm không.
  - `model`: `KEY` (cây nhị phân), `identify(answers)`, `splits(group, trait)` → `{ yes, no }`, `isValidSplit(group, trait)`, `RANKS`.

### `p6-spring` · Lực và biến dạng của lò xo (KHTN 6 Bài 40–42, OCR k6 145–154 (lực 145–151, lò xo 152–154))
- **Ý chính:** lực là sự đẩy hoặc kéo; tác dụng của lực (thay đổi tốc độ, hướng, hình dạng); biểu diễn lực bằng mũi tên (gốc, hướng, độ dài theo tỉ xích); đơn vị newton (N). Lò xo bị kéo thì dãn; độ dãn tỉ lệ thuận với khối lượng vật treo (trong giới hạn đàn hồi); độ dãn = chiều dài khi treo − chiều dài tự nhiên; lực kế lò xo.
- **Ngộ nhận:** "độ dãn là chiều dài lò xo khi treo"; "treo gấp đôi thì lò xo dài gấp đôi"; "lò xo dãn mãi theo tỉ lệ" (bỏ qua giới hạn); mũi tên lực vẽ sai tỉ xích.
- **Hình:** lò xo treo 0, 1, 2, 3 quả nặng, chiều dài vẽ đúng tỉ lệ (số liệu như bảng SGK nếu có); mũi tên lực có tỉ xích; lực kế.
- **Widget:** "treo quả nặng": bé thêm, bớt quả nặng 50 g; lò xo dãn đúng tỉ lệ, thước bên cạnh; bảng chiều dài và độ dãn; quá giới hạn thì lò xo hỏng (báo rõ).
  - `model`: `stretch(massG, k)`, `length(L0, massG, k)`, `withinLimit(massG)`, `arrowLength(forceN, scale)`.

### `p6-moon` · Mặt Trăng và các pha của Mặt Trăng (KHTN 6 Bài 53, OCR k6 184–187)
- **Ý chính:** Mặt Trăng không tự phát sáng, phản chiếu ánh sáng Mặt Trời; luôn một nửa được chiếu sáng; ta thấy phần sáng khác nhau theo vị trí Mặt Trăng quanh Trái Đất; các pha: trăng mới (không trăng), trăng lưỡi liềm, bán nguyệt (trăng nửa), trăng tròn…, chu kì khoảng 29,5 ngày (theo SGK). Tên pha đúng SGK.
- **Ngộ nhận:** "pha Mặt Trăng do bóng Trái Đất che" (đó là nguyệt thực); "Mặt Trăng tự phát sáng"; đảo thứ tự trăng lớn dần và nhỏ dần.
- **Hình:** sơ đồ nhìn từ trên: Mặt Trời một phía, Trái Đất ở giữa, 8 vị trí Mặt Trăng, mỗi Mặt Trăng một nửa sáng quay về phía Mặt Trời; bên cạnh là hình dạng nhìn từ Trái Đất (tính đúng bằng góc).
- **Widget:** "quay Mặt Trăng": bé bấm ngày (0–29), Mặt Trăng chạy trên quỹ đạo, khung "nhìn từ Trái Đất" vẽ đúng phần sáng (tính theo góc pha); hiện tên pha.
  - `model`: `phaseAngle(day)`, `litFraction(day)` = (1 − cos θ)/2, `phaseName(day)`, `waxing(day)`, `PERIOD = 29.5`.

## 3. Trang OCR của các bài KHTN 6

Số trang là số trang PDF (tệp `.../books/txt/k6/NNN.txt`, ảnh `.../books/ocr/k6/p-NNN.png`), không phải số in trên sách.

| Bài | Bài SGK | Trang k6 |
|---|---|---|
| `p6-measuring` | 5 Đo chiều dài · 6 Đo khối lượng · 8 Đo nhiệt độ | 018–020 · 021–022 · 025–028 |
| `c6-states` | 10 Các thể của chất và sự chuyển thể | 031–036 |
| `c6-oxygen-air` | 11 Oxygen. Không khí | 037–042 |
| `b6-cells` | 18 Tế bào · 19 Cấu tạo và chức năng các thành phần của tế bào | 065–067 · 068–070 |
| `b6-cell-division` | 20 Sự lớn lên và sinh sản của tế bào | 071–073 |
| `b6-classification` | 25 Hệ thống phân loại sinh vật · 26 Khoá lưỡng phân | 087–090 · 091–092 |
| `p6-spring` | 40 Lực là gì · 41 Biểu diễn lực · 42 Biến dạng của lò xo | 145–147 · 148–151 · 152–154 |
| `p6-moon` | 53 Mặt Trăng | 184–187 |

## 4. Kiểm trước khi báo xong

Như `docs/DOT1-LOP4-LOP8.md` §3. Thêm:

```bash
node --test tests/lessons.test.js tests/visual-first.test.js tests/option-balance.test.js tests/guard.test.js tests/courses.test.js
node tools/render-figures.js <id> both
node tools/render-figures.js <id> vi
```

Mở **từng** ảnh trong `scratchpad/renders/` và tự xem.

Báo cáo cuối liệt kê:
- danh sách sự thật để test kiểm;
- trang OCR đã đọc và chỗ chưa chắc khớp SGK.

Không commit.
