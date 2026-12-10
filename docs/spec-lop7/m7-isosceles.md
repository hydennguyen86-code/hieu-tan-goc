# Đặc tả nguồn · `m7-isosceles`

Toán 7 · Kết nối tri thức · **Bài 16 "Tam giác cân. Đường trung trực của đoạn thẳng"**
Owner: Qoder-dot10 · version 3 · người lập đặc tả: Qoder (agent soạn bài)

## 1. Phạm vi SGK (đã mở OCR kiểm)

| | Trang in | Trang PDF (`ocr/txt/t7a/`) |
|---|---|---|
| Mở đầu: bản thiết kế nhà tỉ lệ 1:100, cao 5 m, ngang 4 m (H.4.57) | 80 | 081 |
| §1 Tam giác cân và tính chất: định nghĩa, cạnh bên/đáy, góc ở đỉnh/đáy (H.4.58, H.4.59), HĐ1 (c.c.c), HĐ2, tính chất, Luyện tập 1 (H.4.62), tam giác đều, Thử thách nhỏ | 81 | 082 |
| §2 Đường trung trực: HĐ3 gấp giấy, định nghĩa, trục đối xứng, Hình 4.64 (a/b/c), HĐ4 | 82–83 | 083 |
| Tính chất + Ví dụ (chứng minh c.c.c), Nhận xét, Luyện tập 2 (H.4.67), Thực hành vẽ compa | 83 | 084 |
| Bài tập 4.23–4.28 (tam giác vuông cân 4.26, Hình 4.70) | 84 | 085 |
| Biên sau: Luyện tập chung (in 85, PDF 086), Bài 15 kết thúc ở in 79/PDF 080 | 85 | 086 |

**Bài tam giác vuông bằng nhau (Bài 15, in 75–79) đã tách sang `m7-right-triangle-congruence`.** Bài này chỉ lấy Bài 16.
manifest.js hiện (dòng 396–399) còn ghi `title.vi: 'Tam giác vuông bằng nhau. Tam giác cân, đường trung trực'`, `ref: 'Chương IV Bài 15–16'` → Qoder cần sửa thành nguyên văn SGK: **"Tam giác cân. Đường trung trực của đoạn thẳng"**, ref "Toán 7 · Chương IV Bài 16".

OCR hỏng, suy luận ngữ cảnh, ghi chú công khai:
- 081: "cần tại đính A", "góc ở đính" → **"cân tại đỉnh A"**, "góc ở đỉnh"; "3 ст", "4 ст." → 3 cm, 4 cm (chữ Cyrillic do OCR).
- 082: "Tính số đo các góc và cạnh chưa biết của tam giác DEF trong Hình 4.62" — hình in ra thiếu nhãn F; theo SGK DE = DF = 4 cm và ∠E = 60°.
- 084: "M E AB" → **M ∉ AB**; "Lây A làm tâm… (bán kính lớn hơn AB" → "lấy A làm tâm, vẽ cung tròn (bán kính lớn hơn AB/2)".
- 081: dòng "RI THUC / UỘC SỐNG" là ô "Kết nối thực cuộc sống" bị mất dấu.

## 2. Mục tiêu (5)

1. Gọi đúng tên các yếu tố của tam giác cân ABC (AB = AC): **cạnh bên** AB, AC; **cạnh đáy** BC; **góc ở đỉnh** ∠A; **góc ở đáy** ∠B, ∠C (in 80).
2. Giải thích tính chất "hai góc ở đáy bằng nhau" nhờ △ABD = △ACD (c.c.c) và ngược lại (in 81, HĐ1–HĐ2).
3. Dùng hệ quả: **tam giác đều** có ba cạnh bằng nhau và ba góc bằng nhau, mỗi góc 60°; tam giác cân có một góc 60° thì đều (in 81, Thử thách nhỏ).
4. Nhận biết **đường trung trực** của đoạn thẳng: vuông góc **tại trung điểm**; là trục đối xứng của đoạn thẳng; điểm trên trung trực thì **cách đều hai mút** và ngược lại (in 82–83).
5. Vẽ đường trung trực bằng compa: hai cung tròn cùng bán kính lớn hơn nửa đoạn thẳng cắt nhau tại M, N (in 83).

## 3. Ngộ nhận → phương án nhiễu

| Ngộ nhận (nguồn) | Phương án nhiễu | Bằng chứng phản bác |
|---|---|---|
| "Góc ở đỉnh bằng góc ở đáy" (DOT8 §49) | `apex-equals-base` | chỉ đúng khi mỗi góc 60° (tam giác đều); hình 40°/70°/70° |
| "Tam giác cân có góc đáy 70° thì góc đỉnh 70°" | `base-double` | 70 + 70 = 140, góc đỉnh = 180 − 140 = **40°** |
| "Đường trung trực là đường thẳng vuông góc với đoạn thẳng" (thiếu "tại trung điểm") | `just-perpendicular` | Hình 4.64 mô phỏng: đường vuông góc ở đầu mút không phải trung trực |
| "Đường trung trực trùng đường trung tuyến của mọi tam giác" | `any-median` | với tam giác không cân, trung điểm dựng đường thẳng không vuông góc; điểm M trên đó không cách đều hai mút (model tính MA ≠ MB) |
| "Tam giác cân thì ba góc bằng nhau" | `three-angles` | cạnh bên 5, đáy 6 → góc 53°; 53°; 74° |
| "Điểm M cách đều A và B thì M phải là trung điểm AB" | `midpoint-only` | M(3,4) với A(0,0), B(6,0): MA = MB = 5 nhưng M không nằm trên AB |
| **"Góc đối diện cạnh lớn hơn"** (đề bài đợt 10 yêu cầu) | — | **Không có trong Bài 16.** Đã grep OCR PDF 081–085: không xuất hiện "đối diện"/"cạnh lớn hơn". Nội dung này thuộc Bài 31 = bài `m7-triangle-sides` đã có. Bài này chỉ mượn làm câu `connect` nối bài, nói rõ nguồn, kèm hệ quả thật của Bài 16: **góc ở đáy tam giác cân luôn nhọn** và **tam giác vuông cân có hai góc nhọn 45°** (BT 4.26, in 84). |

## 4. Chữ ký model thuần — `KL.widgets['m7-isosceles/fold'].model`

```js
MODES = ['apex', 'bisector', 'compass']
MIN_APEX, MAX_APEX = 10, 170          // góc ở đỉnh nguyên, độ
clampApex(d) -> int 10..170
baseAngles(apex) -> {b1, b2}          // (180-apex)/2, luôn bằng nhau
apexOfAngles(base) -> 180 - 2*base    // đảo lại
apexOf(leg, base) -> 2*asin(base/(2*leg))   // null nếu base >= 2*leg
legOf(base, apex) -> base/(2*sin(apex/2))
heightOf(leg, apex) -> leg*cos(apex/2)      // đường cao từ đỉnh = trung trực
triPoints(apex, leg, u, o) -> {A,B,C}       // px: A đỉnh, BC ngang, O trung điểm BC
isEquilateral(apex, leg, base) -> bool
isRightIsosceles(apex) -> apex == 90        // hai góc nhọn 45°
baseAlwaysAcute(apex) -> baseAngles(apex).b1 < 90
// chế độ đường trung trực
equidist(P, A, B) -> {MA, MB, delta}
onBisector(P, A, B, tol) -> Math.abs(delta) < (tol || 1e-9)
foot(A, B) -> {x, y}                        // trung điểm
arcPair(A, B, r) -> {M, N}                  // giao hai cung tròn bán kính r > AB/2 (null nếu r <= AB/2)
```

## 5. Bộ số liệu / toạ độ để Qoder tính lại từng kết luận

| Hình | Dữ liệu | Toạ độ toán | Kiểm lại bằng Pythagore / lượng giác |
|---|---|---|---|
| Tam giác cân ABC (in 80) | AB = AC = 5, BC = 6 | A(3,4) B(0,0) C(6,0) | AB = √(3²+4²) = 5 ✔ AC = √(3²+4²) = 5 ✔ → **cân thật**, không kẻ na ná |
| D là trung điểm BC (HĐ1) | BD = DC = 3 | D(3,0) | AD = 4 chung ⇒ △ABD = △ACD (c.c.c) ✔ |
| Góc ở đỉnh 40° (myth apex = đáy) | apex = 40° | A(3, h) với leg = 3/sin20 ≈ 8,77, h = leg·cos20 ≈ 8,23 (hoặc thu leg = 5: B(-1,71·?) — lesson dùng leg = 5, u = 26 px) | đáy = (180−40)/2 = **70°**; đo từ toạ độ phải ra 70,00° ± 0,05° |
| Góc đáy 70° → góc đỉnh | base = 70° | apex = 180 − 140 = 40° | khớp dòng trên |
| Tam giác đều (in 81) | cạnh 4 | A(2, 2√3 ≈ 3,464) B(0,0) C(4,0) | AB = AC = 4; ∠A = ∠B = ∠C = 60,000° |
| Luyện tập 1 (H.4.62, in 81) | DE = DF = 4, ∠E = 60° | D(0, 2√3), E(−2,0), F(2,0) | ∠F = ∠E = 60 ⇒ ∠D = 60 ⇒ EF = 4 → đều |
| Tam giác vuông cân (BT 4.26) | AB = AC = 3, ∠A = 90° | A(0,0) B(3,0) C(0,3) | BC = √18 ≈ 4,243; ∠B = ∠C = 45,000° |
| Đường trung trực + M (H.4.65) | A(0,0) B(6,0) d: x = 3, M(3,4) | O(3,0) | MA = MB = (3²+4²) = 5 ✔ MO ⟂ AB (dot = 0) |
| M không trên trung trực | M(4,3) | — | MA = 5, MB = √10 ≈ 3,16 → không cách đều |
| Luyện tập 2 (H.4.67, in 83) | AM = 3, ∠MAB = 60° | A(0,0) B(3,0) M(1,5; 2,598) | BM = √(1,5²+2,598²) = 3 ✔ ∠MBA = 60,000° ✔ (△ABM đều) |
| Compa (H.4.68) | AB = 6, r = 4 > 3 | M(3, √7 ≈ 2,646), N(3, −√7) | AM = √(9+7) = 4 = r ✔ BM = 4 ✔ |
| Bản thiết kế nhà (in 80) | cao 5 m, ngang 4 m, tỉ lệ 1:100 | C(2,5) A(0,0) B(4,0) | C trên trung trực x = 2 của AB ⇒ CA = CB → cân tại đỉnh mái; bản vẽ 1:100 = cao 5 cm, ngang 4 cm. Bài **không** tính độ dài mái (√29 cần Pythagore, lớp 8); test chỉ dùng √29 để đo hình vẽ. |

## 6. Đồ thị bài học (id thật trong manifest)

- `prerequisites`: **`m7-congruent-triangles`** (manifest.js dòng 328 — Bài 12–14) — chứng minh △ABD = △ACD (c.c.c) và △OMA = △OMB (c.c.c) đều dùng trực tiếp.
- `related`: `m7-right-triangle-congruence` (Bài 15, dùng cạnh huyền–cạnh góc vuông trong BT 4.23/4.28), `m7-triangle-sides` (Bài 31: quan hệ góc–cạnh, nguồn thật của "góc đối diện cạnh lớn hơn"), `m7-angles` (góc kề bù, góc bẹt 180°), `m7-concurrency` (dòng 408 — đường trung trực, trung tuyến trong tam giác; bài đó đã khai nhận `m7-isosceles` là tiền đề).

## 7. Bài định chép code vẽ

- `lessons/m7-triangle-sides/lesson.js` dòng 47–70 (`ln`, `L`, `dot`, `wedge`, `rightMark`, `unit`, `dist`, `centroid`) — cùng bộ helper cho tam giác vẽ từ số đo.
- `lessons/m7-congruent-triangles/lesson.js` dòng 14–22 `tick()` — vạch đánh dấu hai cạnh bên bằng nhau (đây là ký hiệu SGK dùng cho tam giác cân).
- `js/svg.js` dòng 186–190: `KL.svg.onCircle(cx, cy, r, deg)` để đặt tâm cung góc và nhãn góc trên tia phân giác — góc ghi 40° phải trông ≈40° vì cung dựng bằng lượng giác.

## 7b. Sửa sau bản rà độc lập (version 3)

- Hook: đáp án đúng là "kẻ trung trực của nền (vuông góc tại trung điểm), đo lên 5 cm" — đúng ý SGK in 80 (C nằm trên trung trực, cao 5 cm). "Hai cung bán kính tuỳ ý" là phương án sai: giao điểm nằm trên trung trực nhưng chưa chắc cao 5 cm. Hình hook có ô vuông ở chân đường cao.
- a-roof chỉ hỏi hai mái có bằng nhau không và vì sao (C trên trung trực ⇒ CA = CB); bỏ căn bậc hai và "cạnh huyền". Hình của câu này không vạch CA, CB và không ghi "CA = CB".
- a-missing: lí do đúng là A' không nằm trên trung trực BC (trục phải là trung trực của BC và đi qua đỉnh). a-fold lập luận xuôi: A trên trung trực BC ⇒ đường cao từ A là trung trực ⇒ chân là trung điểm, AB = AC.
- Hình câu hỏi không lộ đáp án: w-base, p-multi in "?" ở hai góc đáy; p-parts là tam giác MNP trơn (không vạch, không "PM = PN"); p-eq bỏ hình (vẽ đúng thì đã là tam giác đều).
- Bước Vì sao thêm thẻ chiều ngược của tính chất trung trực (SGK in 83, Ví dụ + Nhận xét): điểm cách đều hai mút thì nằm trên trung trực; trung trực là tập hợp mọi điểm cách đều hai mút.
- Chú giải có chữ trong hình có bản tiếng Anh (khung cao thêm 20 cho dòng thứ hai).
- Widget: nhiệm vụ fold cần ba góc đỉnh khác nhau (khác 40°); compa xoay vòng bán kính 4 → 3,1 → 2,5 → 4, ở 2,5 < AB/2 = 3 hai cung vẽ ra hụt nhau và nhiệm vụ cut mới tích; chữ nhiệm vụ khớp nút "Đổi chiều cao M", "Đổi bán kính cung".

## 8. Dung sai / đơn giản hoá cố ý

- Vẽ tam giác cân bằng **cạnh bên + góc ở đỉnh** (`triPoints` dùng sin/cos) chứ không đặt đỉnh "na ná" giữa; test đo lại AB, AC và ∠A từ chuỗi SVG.
- Cung góc chỉ là vùng tô minh hoạ, bán kính cố định; số đo ghi lấy từ toạ độ, không gõ tay.
- "Trục đối xứng" nói ở mức mô tả gấp giấy như SGK (H.4.63), không chứng minh bằng phép đối xứng.
- Tập hợp các điểm cách đều hai mút (Nhận xét in 83) nêu ở thẻ thứ ba của chuỗi trung trực (bước Vì sao) và ở keyPoint, không chứng minh cả hai chiều hình thức.
- Số thập phân: `vi` dùng dấu phẩy (2,5 cm), `en` dùng dấu chấm (2.5 cm).

## Nguồn mở đợt 3 (10/12/2026, version 5)

Ý tham khảo: Illustrative Mathematics 9–12 Geometry, v3, CC BY 4.0, https://im.kendallhunt.com/. Chỉ lấy ý (dựng trung trực bằng compa, phản ví dụ thiếu vuông góc); lời, số và hình tự viết, tự vẽ. Gemini soạn, Claude rà 2 lần.

- Bước 3: hình `figCompassPA` (hai cung R = 110 px, P trên MN có PA = PB; sau chuỗi trung trực); câu kiểm `m7-iso-chk-midpoint-only` (d qua trung điểm, nghiêng 68°, M phía trên AB nên MA ≠ MB).
- Không đưa vào bài: `m7-iso-whatif-off-bisector` (bước 5 đã đủ 8 câu), `m7-iso-apply-lamp-post` (bước 6 đã đủ 5 câu).
