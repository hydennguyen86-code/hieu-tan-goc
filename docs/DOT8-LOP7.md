# Đợt 8: bổ sung lớp 7, đặc tả giao việc (Opus, 05/12/2026)

Nhánh: `lop7-dot8` (tách từ `qoder-noi-dung` sau khi gộp đợt 7). 11 bài: 6 bài Toán 7, 1 bài Vật lý 7 (mở đầu KHTN), 4 bài Sinh học 7. Hoá học 7 trong SGK chỉ có 2 chương (Bài 2–7) và đã có đủ 6 bài, nên đợt này không thêm.

> **Cập nhật 06/12 (sau khi rà bản Qwen):** Qwen làm 8 bài, không theo đủ id ở dưới. Đã có: `m7-powers` (chỉ Bài 3), `m7-real`, `m7-data`, `m7-right-triangle-congruence` (Bài 15), `m7-polynomial-operations` (Bài 26–27), `m7-triangle-medians-bisectors` (Bài 34), `p7-methods`, `b7-water-nutrients`. **Chưa làm:** Bài 4 (thứ tự phép tính, chuyển vế), Bài 16 (tam giác cân, trung trực), Bài 28 (chia đa thức), Bài 35 (trung trực, đường cao), `b7-metabolism`, `b7-animal-exchange`, `b7-whole-body`. Các id giữ chỗ tương ứng đã bỏ khỏi manifest; khi làm tiếp thì khai lại.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống `docs/DOT1-LOP4-LOP8.md` §1–§3, các bổ sung ở `docs/DOT2-LOP4-LOP8.md` §1 và luật cỡ chữ mới nhất trong `AGENTS.md`. Đọc cả ba trước. Phần dưới chỉ ghi những điều mới.

Dòng manifest, chỗ trong khoá học (`toan7`, `vatly7`, `sinhhoc7`) và tệp giữ chỗ đã có. Mỗi agent:
- **thay toàn bộ** 2 tệp giữ chỗ của bài mình: `lessons/<id>/lesson.js`, `lessons/<id>/widgets.js`;
- **tạo** `tests/<id>.test.js` (tính lại mọi đáp án, đọc lại hình SVG, chạy widget trong DOM giả; xem `tests/m7-congruent-triangles.test.js`, `tests/b7-growth.test.js` làm mẫu);
- không tạo hay sửa tệp nào khác (manifest, courses, bài khác, test chung).

## 1. Bổ sung cho đợt này

1. **Mức tuổi:** lớp 7 (12–13 tuổi), tầng OLDER trong `tests/visual-first.test.js`. Chữ trong hình theo `AGENTS.md` (lớp 6–9: ≥ 18 trong khung rộng 400; khung widget 640 thì ≥ 30; thực tế ≥ 14 px trên điện thoại 390 px). Tiếng Anh B1.
2. **Bài mẫu đọc trước:**
   - Kiểu hình và widget: `lessons/m7-rational/`, `lessons/m7-congruent-triangles/`, `lessons/m7-polynomial/`, `lessons/m7-probability/`, `lessons/p7-friction/`.
   - Sinh: `lessons/b7-photosynthesis/`, `lessons/b7-plant-transport/`, `lessons/b7-growth/`.
   - Được **chép** hàm vẽ hay hàm thuần sang tệp của mình. **Không gọi** sang bài khác lúc chạy, **không sửa** tệp bài khác.
3. **Nguồn kiến thức (SGK Kết nối tri thức), bản OCR mỗi trang PDF một tệp**, ngoài repo:
   - `/Users/admin/Documents/Kid learning/Book Source/ocr/txt/<mã>/NNN.txt`, ảnh trang `/Users/admin/Documents/Kid learning/Book Source/ocr/png/<mã>/p-NNN.png`.
   - Mã: `t7a` Toán 7 tập một, `t7b` Toán 7 tập hai, `k7` KHTN 7. NNN là số trang PDF (Toán 7: trang PDF = trang sách + 1).
   - **Đọc hết các trang của bài mình** (bảng §3): thuật ngữ trong khung "Khái niệm, thuật ngữ", định nghĩa, kí hiệu, cách viết, ví dụ. Chỗ OCR khó đọc (công thức, số mũ, hình) thì mở ảnh trang.
   - Viết lời và hình của riêng mình. Không chép nguyên văn sách, không chép hình sách, không đưa OCR hay ảnh trang vào repo.
4. **Viết số:** nhóm nghìn bằng khoảng trắng (1 000). Số thập phân `vi` dấu phẩy, `en` dấu chấm. Số âm dùng "−". Luỹ thừa 2³ (chữ số mũ Unicode) hoặc `<tspan baseline-shift="super">`. Căn: √2. Số thập phân vô hạn tuần hoàn viết như SGK: 0,(3).
5. **Bài có tiền đề** (xem `prerequisites` trong manifest): `summary.links` nối với bài trước và ít nhất một câu `kind: 'connect'`.
   - `m7-powers` ← `m7-rational`; `m7-real` ← `m7-rational`; `m7-isosceles` ← `m7-congruent-triangles`; `m7-poly-ops` ← `m7-polynomial`; `m7-concurrency` ← `m7-isosceles`; `b7-water-nutrients`, `b7-animal-exchange` ← `b7-metabolism`.
6. **An toàn:** thí nghiệm có nước vôi, đèn cồn, dao cắt, động vật sống cần khối `{ type: 'callout', kind: 'warning' }` ở bước 3 và câu "làm cùng bố mẹ hoặc thầy cô". Không gợi ý thí nghiệm có lửa ở nhà.
7. **Hình học:** mọi hình tính toạ độ thật (giao điểm, trung điểm, chân đường cao), không ước lượng bằng mắt. Test phải kiểm lại bằng số (ví dụ trọng tâm chia trung tuyến 2 : 1 với sai số ≤ 1 px).

## 2. Nội dung từng bài

### `m7-powers` · Luỹ thừa của số hữu tỉ. Thứ tự phép tính, quy tắc chuyển vế (Toán 7 Bài 3–4, t7a 017–025)
- **Ý chính:** xⁿ với x hữu tỉ, n tự nhiên; quy ước x⁰ = 1 (x ≠ 0), x¹ = x; (a/b)ⁿ = aⁿ/bⁿ; luỹ thừa của số âm: mũ chẵn dương, mũ lẻ âm; xᵐ · xⁿ = xᵐ⁺ⁿ, xᵐ : xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n); (xᵐ)ⁿ = xᵐⁿ. Thứ tự thực hiện phép tính với số hữu tỉ (như lớp 6). Quy tắc dấu ngoặc (trước ngoặc có dấu "−" thì đổi dấu mọi số hạng). Quy tắc chuyển vế: chuyển một số hạng sang vế kia thì đổi dấu.
- **Ngộ nhận:** (−2)⁴ = −16 và −2⁴ như nhau; (2/3)² = 2²/3 hay 4/6; (x³)² = x⁵; x² · x³ = x⁶; chuyển vế mà không đổi dấu; bỏ ngoặc có dấu trừ chỉ đổi dấu số hạng đầu.
- **Hình:** cân thăng bằng hai đĩa cho chuyển vế (bớt cùng một lượng hai bên); bảng dấu của (−1)ⁿ; hình vuông (2/3)² chia 3 × 3 ô tô 2 × 2 ô (= 4/9).
- **Widget:** "cân chuyển vế": phương trình dạng x + a = b hay x − a = b, a − x = b (a, b hữu tỉ có seed); bé chọn số hạng để chuyển, máy đổi dấu và đưa sang vế kia, báo sai khi chuyển mà không đổi dấu; chế độ "luỹ thừa": chọn cơ số (có số âm, phân số) và số mũ, hiện tích khai triển và dấu kết quả.
  - `model`: `pow(p, q, n)` → phân số tối giản `[num, den]`, `sign(base, n)`, `mulSame(m, n)`, `powPow(m, n)`, `moveTerm(eq, side, index)` → phương trình mới, `solve(eq)` → x dạng phân số.

### `m7-real` · Số thập phân vô hạn tuần hoàn, căn bậc hai số học, số thực (Toán 7 Bài 5–7, t7a 027–039)
- **Ý chính:** phân số tối giản mẫu dương: mẫu chỉ có ước nguyên tố 2, 5 thì viết được số thập phân hữu hạn, còn lại là vô hạn tuần hoàn; chu kì, viết gọn 0,(3); làm tròn số thập phân vô hạn. Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn (π, √2); căn bậc hai số học của a ≥ 0 là số x ≥ 0 với x² = a, kí hiệu √a. Tập ℝ gồm số hữu tỉ và số vô tỉ; mỗi số thực là một điểm trên trục số và ngược lại; so sánh số thực; số đối; giá trị tuyệt đối |x|.
- **Ngộ nhận:** "√9 = ±3" (căn bậc hai số học là 3); "√(a + b) = √a + √b"; "0,333… gần bằng 1/3 chứ không bằng"; "số thập phân vô hạn đều là số vô tỉ"; "|−x| = x với mọi x"; "√2 không đặt được trên trục số".
- **Hình:** phép chia 1 : 3 dài lặp lại số dư 1 (vòng dư); hình vuông cạnh 1 có đường chéo √2, xoay compa đặt √2 trên trục số (dựng đúng bằng tính toán); sơ đồ tập hợp ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ và 𝕀 (theo kí hiệu SGK).
- **Widget:** "máy chia dài": bé chọn tử, mẫu (tối giản, có seed); máy chia từng bước, tô số dư, dừng khi số dư bằng 0 (hữu hạn) hoặc lặp lại (đánh dấu chu kì); chế độ "căn bậc hai": bé kéo cạnh hình vuông, diện tích hiện, tìm cạnh cho diện tích 2 bằng chia đôi khoảng (1,4 < √2 < 1,5…).
  - `model`: `longDivision(p, q, maxSteps)` → `{ intPart, digits, repeatStart, terminating }`, `formatDecimal(p, q)` → "0,(3)" / "0,25", `isTerminating(q)`, `sqrtFloor(n)`, `bisectSqrt(a, steps)`, `abs(x)`, `classify(x)` → 'natural' | 'integer' | 'rational' | 'irrational' cho danh sách số mẫu.

### `m7-isosceles` · Các trường hợp bằng nhau của tam giác vuông. Tam giác cân. Đường trung trực (Toán 7 Bài 15–16, t7a 076–087)
- **Tiền đề:** `m7-congruent-triangles` (c.c.c, c.g.c, g.c.g).
- **Ý chính:** tam giác vuông bằng nhau: hai cạnh góc vuông; cạnh góc vuông và góc nhọn kề; cạnh huyền và góc nhọn; cạnh huyền và cạnh góc vuông (đúng tên và thứ tự SGK). Tam giác cân: định nghĩa, cạnh bên, cạnh đáy, góc ở đỉnh, góc ở đáy; hai góc ở đáy bằng nhau và ngược lại; tam giác đều có ba góc 60°. Đường trung trực của đoạn thẳng: vuông góc tại trung điểm; điểm nằm trên trung trực thì cách đều hai đầu mút và ngược lại; dựng bằng compa.
- **Ngộ nhận:** "hai tam giác vuông có cạnh huyền bằng nhau thì bằng nhau"; "góc ở đỉnh bằng góc ở đáy"; nhầm đường trung trực với đường vuông góc bất kì hoặc với đường trung tuyến; "tam giác cân có góc đáy 70° thì góc đỉnh 70°".
- **Hình:** hai tam giác vuông với dấu cạnh, góc bằng nhau cho từng trường hợp; tam giác cân gấp đôi theo trục đối xứng (hai góc đáy trùng nhau); điểm M trên trung trực với hai đoạn MA = MB đánh dấu.
- **Widget:** "điểm cách đều": đoạn AB cố định, bé kéo điểm M (nhóm vị trí lưới); máy hiện MA, MB (tính thật), tô đường trung trực khi bé đã tìm được ≥ 3 điểm cách đều; chế độ "tam giác cân": bé chọn góc ở đỉnh, máy tính và vẽ góc đáy (180° − đỉnh)/2.
  - `model`: `dist(P, Q)`, `isEquidistant(M, A, B, tol)`, `bisector(A, B)` → `{ mid, dir }`, `baseAngle(apex)`, `apexAngle(base)`, `rightCase(given)` → tên trường hợp hoặc `null` khi không đủ.

### `m7-data` · Thu thập, phân loại dữ liệu. Biểu đồ hình quạt tròn. Biểu đồ đoạn thẳng (Toán 7 Bài 17–19, t7a 089–106)
- **Ý chính:** dữ liệu định tính và định lượng; tính đại diện của dữ liệu (mẫu khảo sát có đại diện không); biểu đồ hình quạt tròn: mỗi hình quạt biểu diễn tỉ lệ phần trăm so với toàn thể, tổng 100%; góc ở tâm = phần trăm × 3,6°; đọc và phân tích. Biểu đồ đoạn thẳng: trục ngang thời gian, trục đứng số liệu, nối các điểm; nhận xét xu hướng tăng giảm.
- **Ngộ nhận:** dùng biểu đồ quạt cho số liệu không phải các phần của một tổng; "quạt to nhất nghĩa là số lượng lớn" khi hai biểu đồ có tổng khác nhau; đọc biểu đồ đoạn thẳng như giá trị ở giữa hai mốc là đo được; khảo sát chỉ một lớp rồi kết luận cho cả trường.
- **Hình:** biểu đồ quạt 4 phần có góc tính đúng; biểu đồ đoạn thẳng nhiệt độ hay chiều cao cây theo tuần (trục có vạch đều); hai cách lấy mẫu (đại diện, không đại diện).
- **Widget:** "vẽ quạt": bé nhập số lượng 3–5 nhóm (có seed), máy đổi ra phần trăm, góc và vẽ quạt; bé phải chọn đúng góc cho một nhóm trước khi máy vẽ; chế độ "đoạn thẳng": bé bấm đặt các điểm theo bảng, máy nối và hỏi tuần tăng nhiều nhất.
  - `model`: `percents(counts)` → tổng đúng 100 sau làm tròn (nêu rõ cách chia phần dư), `angles(percents)`, `sectorPath(cx, cy, r, a0, a1)`, `biggestRise(series)`, `kind(value)` → 'qualitative' | 'quantitative'.

### `m7-poly-ops` · Cộng, trừ, nhân, chia đa thức một biến (Toán 7 Bài 26–28, t7b 032–045)
- **Tiền đề:** `m7-polynomial` (đa thức một biến, bậc, nghiệm).
- **Ý chính:** cộng, trừ đa thức: cộng các hạng tử cùng bậc (xếp cột theo luỹ thừa giảm dần); trừ là cộng với đa thức đối. Nhân đơn thức với đa thức, đa thức với đa thức (nhân từng hạng tử rồi thu gọn). Chia đa thức cho đơn thức (khi chia hết), chia đa thức cho đa thức bằng đặt phép chia theo cột; phép chia có dư A = B · Q + R, bậc R nhỏ hơn bậc B.
- **Ngộ nhận:** cộng 2x² + 3x = 5x³; trừ đa thức chỉ đổi dấu hạng tử đầu; (x + 2)(x + 3) = x² + 6; x³ : x = x³ ⁻ ⁰; quên hạng tử khuyết (x³ − 1 thiếu x², x) khi chia theo cột.
- **Hình:** mô hình diện tích (hình chữ nhật (x + 2) × (x + 3) chia 4 phần x², 3x, 2x, 6); bảng cột hạng tử cùng bậc; phép chia theo cột vẽ đúng bố cục SGK.
- **Widget:** "lưới nhân": bé chọn hai đa thức bậc ≤ 2 (có seed), lưới hàng × cột hiện từng ô tích khi bé bấm, rồi gom ô cùng bậc (tô màu theo bậc) thành kết quả; chế độ "chia cột": từng bước chia hạng tử đầu, nhân, trừ, hạ; bé chọn thương từng bước.
  - `model`: đa thức là mảng hệ số theo bậc tăng `[a0, a1, …]`; `add(P, Q)`, `sub(P, Q)`, `mul(P, Q)`, `divmod(A, B)` → `{ q, r }` (hệ số hữu tỉ dạng phân số nếu cần, hoặc chỉ dùng ví dụ chia hết hệ số nguyên), `degree(P)`, `format(P, 'vi' | 'en')` → "2x² − 3x + 1".

### `m7-concurrency` · Sự đồng quy của các đường trong tam giác (Toán 7 Bài 34–35, t7b 073–082)
- **Tiền đề:** `m7-isosceles` (đường trung trực).
- **Ý chính:** đường trung tuyến; ba đường trung tuyến đồng quy tại trọng tâm G, AG = 2/3 AM. Đường phân giác; ba đường phân giác đồng quy tại một điểm cách đều ba cạnh. Ba đường trung trực đồng quy tại điểm cách đều ba đỉnh. Đường cao; ba đường cao đồng quy tại trực tâm H. Vị trí điểm đồng quy trong tam giác nhọn, vuông, tù (theo SGK). Tam giác cân: đường trung tuyến từ đỉnh cũng là phân giác, đường cao, trung trực.
- **Ngộ nhận:** "trọng tâm là trung điểm trung tuyến"; nhầm điểm cách đều ba đỉnh với điểm cách đều ba cạnh; "trực tâm luôn nằm trong tam giác"; "đường cao đi qua trung điểm cạnh đối diện".
- **Hình:** bốn hình riêng cho bốn loại đường trên cùng một tam giác nhọn, toạ độ tính thật; trung tuyến chia vạch 2 : 1; tam giác tù có trực tâm nằm ngoài (đường kéo dài nét đứt).
- **Widget:** "kéo đỉnh": tam giác ABC, bé kéo đỉnh A (nhóm vị trí lưới), chọn loại đường (trung tuyến, phân giác, trung trực, đường cao); máy vẽ ba đường và điểm đồng quy, hiện số đo AG : GM hoặc khoảng cách tới đỉnh, cạnh; nhiệm vụ: làm trực tâm ra ngoài tam giác, làm trọng tâm và trực tâm trùng nhau (tam giác đều).
  - `model`: `centroid(A, B, C)`, `incenter(A, B, C)`, `circumcenter(A, B, C)`, `orthocenter(A, B, C)`, `foot(P, A, B)`, `isInside(P, A, B, C)`, `kind(A, B, C)` → 'acute' | 'right' | 'obtuse'.

### `p7-methods` · Phương pháp và kĩ năng học tập môn Khoa học tự nhiên (KHTN 7 Bài 1, k7 007–014)
- **Ý chính:** các bước của phương pháp tìm hiểu tự nhiên (quan sát, đặt câu hỏi; đưa ra dự đoán; lập kế hoạch kiểm tra dự đoán; thực hiện kế hoạch; viết báo cáo, thảo luận) theo đúng tên SGK; các kĩ năng: quan sát, phân loại, liên kết, đo, dự báo; đo thời gian bằng đồng hồ bấm giây và đồng hồ đo thời gian hiện số dùng cổng quang điện (nếu SGK có); viết và trình bày báo cáo.
- **Ngộ nhận:** "dự đoán sai là thí nghiệm hỏng"; đổi nhiều yếu tố cùng lúc khi kiểm tra; đo một lần là đủ; "quan sát chỉ là nhìn".
- **Hình:** vòng các bước (mũi tên quay lại khi dự đoán sai); thí nghiệm hai chậu cây chỉ khác một yếu tố; đồng hồ bấm giây và bảng ghi kết quả ba lần đo, lấy trung bình.
- **Widget:** "thí nghiệm công bằng": câu hỏi mẫu (ví dụ "ánh sáng có làm cây mọc nhanh hơn?"), bé chọn yếu tố thay đổi và yếu tố giữ nguyên cho hai nhóm; máy báo không công bằng khi đổi nhiều hơn một yếu tố; chế độ "đo nhiều lần": bấm đo 3 lần (số liệu có seed), máy tính trung bình.
  - `model`: `FACTORS`, `isFair(groupA, groupB, tested)` → `{ fair, changed }`, `average(list)`, `STEPS` (đúng thứ tự SGK).

### `b7-metabolism` · Khái quát về trao đổi chất và chuyển hoá năng lượng (KHTN 7 Bài 21, k7 100–101)
- **Ý chính:** trao đổi chất là quá trình cơ thể lấy chất từ môi trường, biến đổi thành chất cần thiết, thải chất thải; chuyển hoá năng lượng là biến đổi năng lượng từ dạng này sang dạng khác (quang năng → hoá năng ở cây; hoá năng → nhiệt năng, động năng ở người); vai trò: cung cấp nguyên liệu, năng lượng, giúp cơ thể tồn tại và phát triển; hai quá trình luôn đi cùng nhau.
- **Ngộ nhận:** "trao đổi chất chỉ là ăn và thải"; "thực vật không trao đổi chất vì không ăn"; "năng lượng được tạo ra từ hư không" hay "mất đi"; nhầm năng lượng với chất.
- **Hình:** sơ đồ cơ thể người: vào (thức ăn, nước, oxygen), ra (carbon dioxide, nước tiểu, phân, nhiệt); sơ đồ cây: vào (ánh sáng, nước, carbon dioxide, chất khoáng), ra (oxygen, hơi nước); mũi tên các dạng năng lượng.
- **Widget:** "vào và ra": bé xếp các thẻ chất và năng lượng vào ô "lấy vào" hay "thải ra" cho người hoặc cây; máy chấm từng thẻ; chế độ "chuỗi năng lượng": nối dạng năng lượng theo thứ tự cho một ví dụ (Mặt Trời → lá → hạt → người chạy).
  - `model`: `CARDS` (mỗi thẻ có `in` / `out` theo `human`, `plant`), `check(organism, placements)`, `CHAINS`, `checkChain(id, order)`.

### `b7-water-nutrients` · Vai trò của nước và chất dinh dưỡng đối với sinh vật (KHTN 7 Bài 29, k7 123–127)
- **Tiền đề:** `b7-metabolism`.
- **Ý chính:** cấu trúc và tính chất của phân tử nước (phân tử phân cực, nếu SGK có; là dung môi hoà tan nhiều chất); vai trò của nước (thành phần tế bào, dung môi, vận chuyển, điều hoà nhiệt); chất dinh dưỡng (chất đạm, đường bột, chất béo, vitamin, chất khoáng theo SGK) và vai trò; nhu cầu nước ở người (số liệu theo SGK).
- **Ngộ nhận:** "chỉ khát mới cần uống nước"; "chất béo chỉ có hại"; "cây chỉ cần nước, không cần chất khoáng"; "vitamin cho năng lượng".
- **Hình:** phân tử nước (O ở giữa, hai H, góc liên kết đúng xấp xỉ 104,5°) với hai đầu mang điện (nếu SGK có); tỉ lệ nước trong cơ thể (số theo SGK, vẽ thanh đúng tỉ lệ); đĩa thức ăn nhóm chất.
- **Widget:** "bữa ăn cân đối": bé chọn món vào khay, máy hiện thanh các nhóm chất và báo nhóm thiếu (dữ liệu đơn giản, ghi rõ là ước lượng); chế độ "nước trong một ngày": cộng lượng nước vào, ra (số liệu mẫu theo SGK nếu có).
  - `model`: `FOODS` (món → nhóm chất), `tray(items)` → điểm các nhóm, `missing(tray)`, `waterBalance(inputs, outputs)`.

### `b7-animal-exchange` · Trao đổi khí, nước và chất dinh dưỡng ở động vật (KHTN 7 Bài 28 phần động vật, Bài 31; k7 119–122, 132–136)
- **Tiền đề:** `b7-metabolism`. Bài `b7-plant-transport` đã dạy khí khổng ở lá; bài này chỉ nhắc lại một câu.
- **Ý chính:** trao đổi khí ở động vật qua bề mặt cơ thể (giun), hệ thống ống khí (côn trùng), mang (cá), phổi (chim, thú, người) theo SGK; con đường trao đổi khí ở người (mũi → khí quản → phổi → phế nang ↔ mao mạch). Trao đổi nước và chất dinh dưỡng ở động vật: con đường thu nhận và tiêu hoá thức ăn ở người (miệng → thực quản → dạ dày → ruột non hấp thụ → ruột già), con đường vận chuyển các chất qua hệ tuần hoàn; nhu cầu sử dụng nước; liên hệ vệ sinh ăn uống.
- **Ngộ nhận:** "cá thở bằng cách uống nước"; "côn trùng thở bằng phổi"; "dạ dày hấp thụ phần lớn chất dinh dưỡng" (ruột non); "chỉ hít vào oxygen, thở ra toàn carbon dioxide".
- **Hình:** bốn ô: giun (da), châu chấu (lỗ thở, ống khí), cá (mang, dòng nước một chiều), người (phổi); sơ đồ ống tiêu hoá đúng thứ tự cơ quan; phế nang và mao mạch với mũi tên O₂ vào máu, CO₂ ra.
- **Widget:** "ai thở bằng gì": bé ghép con vật với cơ quan trao đổi khí; chế độ "hành trình miếng cơm": bé xếp các cơ quan theo thứ tự thức ăn đi qua, máy báo chỗ sai và nơi hấp thụ chính.
  - `model`: `ANIMALS` → cơ quan, `matchAnimal(animal, organ)`, `TRACT` (thứ tự cơ quan), `checkOrder(list)` → chỉ số sai đầu tiên, `ABSORB_SITE`.

### `b7-whole-body` · Cơ thể sinh vật là một thể thống nhất (KHTN 7 Bài 42, k7 174–175)
- **Ý chính:** các hoạt động sống của cơ thể (trao đổi chất và chuyển hoá năng lượng, cảm ứng, sinh trưởng và phát triển, sinh sản) có quan hệ mật thiết với nhau theo SGK; cơ thể là một thể thống nhất ở mọi cấp (tế bào → mô → cơ quan → hệ cơ quan → cơ thể); một cơ quan bị tổn thương ảnh hưởng tới hoạt động khác. Bài tổng kết, nối các bài lớp 7 đã có.
- **Ngộ nhận:** "mỗi cơ quan làm việc riêng, không liên quan nhau"; "cây không có cảm ứng"; "sinh trưởng không cần trao đổi chất".
- **Hình:** sơ đồ bốn hoạt động sống nối bằng mũi tên hai chiều quanh một cây đậu hoặc một con gà; chuỗi cấp tổ chức (tế bào → cơ thể) cho thực vật và động vật.
- **Widget:** "nếu thiếu thì sao?": bé tắt một hoạt động (ví dụ cây không quang hợp được), máy hiện chuỗi ảnh hưởng tới các hoạt động khác (dữ liệu cố định, mỗi chuỗi kiểm được); chế độ "xếp cấp tổ chức".
  - `model`: `PROCESSES`, `LINKS` (cạnh có hướng, có lời giải thích vi/en), `effectsOf(process)` → danh sách hoạt động bị ảnh hưởng, `LEVELS`, `checkLevels(list)`.

## 3. Trang OCR

Số trang là số trang PDF (tệp `txt/<mã>/NNN.txt`).

| Bài | Bài SGK | Trang |
|---|---|---|
| `m7-powers` | 3 Luỹ thừa · 4 Thứ tự phép tính, chuyển vế · Luyện tập chung | t7a 017–026 |
| `m7-real` | 5 Số thập phân vô hạn tuần hoàn · 6 Số vô tỉ, căn bậc hai số học · 7 Tập hợp các số thực | t7a 027–029 · 030–033 · 034–039 |
| `m7-isosceles` | 15 Tam giác vuông bằng nhau · 16 Tam giác cân, đường trung trực | t7a 076–080 · 081–087 |
| `m7-data` | 17 Thu thập, phân loại dữ liệu · 18 Biểu đồ quạt tròn · 19 Biểu đồ đoạn thẳng | t7a 089–093 · 094–100 · 101–106 |
| `m7-poly-ops` | 26 Cộng, trừ · 27 Nhân · 28 Chia đa thức một biến | t7b 032–036 · 037–039 · 040–045 |
| `m7-concurrency` | 34 Trung tuyến, phân giác · 35 Trung trực, đường cao | t7b 073–077 · 078–082 |
| `p7-methods` | 1 Phương pháp và kĩ năng học tập môn KHTN | k7 007–014 |
| `b7-metabolism` | 21 Khái quát trao đổi chất và chuyển hoá năng lượng | k7 100–101 |
| `b7-water-nutrients` | 29 Vai trò của nước và chất dinh dưỡng | k7 123–127 |
| `b7-animal-exchange` | 28 Trao đổi khí (phần động vật) · 31 Trao đổi nước, chất dinh dưỡng ở động vật | k7 119–122 · 132–136 |
| `b7-whole-body` | 42 Cơ thể sinh vật là một thể thống nhất | k7 174–175 |

## 4. Kiểm trước khi báo xong

Như `docs/DOT1-LOP4-LOP8.md` §3. Thêm:

```bash
node --test tests/<id>.test.js tests/lessons.test.js tests/visual-first.test.js tests/option-balance.test.js tests/guard.test.js tests/courses.test.js
node tools/render-figures.js <id> both
node tools/render-figures.js <id> vi
```

Mở **từng** ảnh trong `scratchpad/renders/` và tự xem (chữ không đè hình, không tràn khung, nhãn đúng chỗ, số đo khớp hình).

Báo cáo cuối liệt kê:
- danh sách sự thật test kiểm;
- trang OCR đã đọc và chỗ chưa chắc khớp SGK.

Không commit.
