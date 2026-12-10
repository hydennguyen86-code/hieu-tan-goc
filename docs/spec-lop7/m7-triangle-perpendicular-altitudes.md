# Đặc tả nguồn · `m7-triangle-perpendicular-altitudes` (Đợt 10, Toán 7 tập hai)

Nhánh `dot10-lop7-toan7`, HEAD 17536df. Owner bài: `Qoder-dot10`. Bài **MỚI**; dòng manifest đã có ở `lessons/manifest.js:416` (do người điều phối đợt thêm, bài này không sửa).

## 0. Tên bài trong SGK (nguyên văn, đã tự mở trang kiểm)

Trang mở đầu (PDF 078 / in 77), dòng 2–4 của tệp `078.txt`:

> **Bài 35** · "SỰ ĐỒNG QUY CỦA BA ĐƯỜNG TRUNG TRỰC, BA ĐƯỜNG CAO TRONG MỘT TAM GIÁC"

Khung "Khái niệm, thuật ngữ" (078 dòng 6–7): *Đường trung trực*, *Đường cao*.
Khung "Kiến thức, kĩ năng" (078 dòng 9–12): nhận biết đường trung trực, đường cao của tam giác; nhận biết sự đồng quy của ba đường trung trực; nhận biết sự đồng quy của ba đường cao.

**Tên id hơi lệch với tên SGK**: `perpendicular` trong `m7-triangle-perpendicular-altitudes` được hiểu là **đường trung trực** (perpendicular bisector), `altitudes` là **đường cao**. Bài giữ đúng phạm vi Bài 35 = trung trực + đường cao. Tiêu đề bài hiển thị trong app lấy theo SGK: "Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác" / "Where the perpendicular bisectors and the altitudes of a triangle meet".

`docs/DOT8-LOP7.md:125` ghi "35 Trung trực, đường cao" — khớp với SGK.

## 1. Phạm vi trang OCR (số in + số PDF, tự mở từng trang)

Nguồn: `Book Source/ocr/txt/t7b/NNN.txt`, **số in = số PDF − 1** (đã xác minh ở tệp `073.txt` dòng 42 mang số in 72).

| Nội dung | Số PDF | Số in | Đã mở |
|---|---|---|---|
| Heading Bài 35, tình huống mở đầu (khoan giếng cách đều ba nhà), định nghĩa **đường trung trực của tam giác** | 078 | 77 | rồi |
| HĐ1, HĐ2, **Định lí 1** (3 trung trực đồng quy, cách đều **ba đỉnh**), Nhận xét (đường tròn ngoại tiếp), Ví dụ 1 | 079 | 78 | rồi |
| Tiếp Ví dụ 1, **Luyện tập 1** (trọng tâm tam giác đều cách đều ba đỉnh), Vận dụng, **Thử thách nhỏ**, định nghĩa **đường cao của tam giác**, HĐ3 | 080 | 79 | rồi |
| **Định lí 2** (3 đường cao đồng quy) + Chú ý b) vị trí trực tâm theo **tam giác nhọn / vuông / tù**, Ví dụ 2 | 081 | 80 | rồi |
| Luyện tập 2 + Bài tập 9.26–9.30 + "Em có biết" (chứng minh bằng tam giác phụ) | 082 | 81 | rồi |

Tổng số trang đã đọc cho bài này: **5 trang txt** (078–082). Ran giới đã tự xác nhận: Bài 35 = **PDF 078–082 / in 77–81** (083 là trang tiếp theo của chương, không thuộc Bài 35). Không mở ảnh PNG của sách.

## 2. Mục tiêu (bám khung SGK + hai định lí)

1. Nhận biết **đường trung trực của tam giác** = đường trung trực của mỗi cạnh (078 dòng 21–25). Mỗi tam giác có 3.
2. Phát biểu **Định lí 1** (079 dòng 16–18): ba đường trung trực đồng quy tại một điểm, **điểm này cách đều ba đỉnh**. Hệ quả (Nhận xét, 079 dòng 23–27): có một đường tròn tâm O bán kính OA đi qua ba đỉnh.
3. Nhận biết **đường cao của tam giác**: đoạn AI kẻ từ đỉnh A **vuông góc** với cạnh đối diện BC (080 dòng 25–34). AI là đường cao xuất phát từ A / ứng với cạnh BC. Mỗi tam giác có 3 đường cao.
4. Phát biểu **Định lí 2** (081 dòng 3–4): ba đường cao đồng quy tại một điểm; điểm đó gọi là **trực tâm** (081 dòng 8–9).
5. **Vị trí trực tâm** đúng như Chú ý b (081 dòng 11–14): tam giác **nhọn** → H **trong** tam giác; tam giác **vuông** → H **trùng đỉnh góc vuông** (H = A); tam giác **tù** → H **ngoài** tam giác. Bài bắt buộc vẽ cả ba, trong đó hình tam giác tù có **hai chân đường cao rơi ra ngoài cạnh**.
6. Vị trí giao điểm ba đường trung trực: **trong** tam giác nhọn, **trên cạnh huyền** ở tam giác vuông, **ngoài** tam giác tù (đối chiếu bài tập 9.28, 082 dòng 17–18).
7. Hai tính chất "bốn đường trùng nhau" (082 dòng 8–11 + 080 dòng 13–14): tam giác **cân tại A** ⇒ đường cao từ A đồng thời là trung trực, phân giác, trung tuyến; tam giác **đều** ⇒ trọng tâm = trực tâm = giao điểm ba phân giác = giao điểm ba trung trực (080 dòng 16; 081 dòng 26–43).

## 3. Ngộ nhận + phương án nhiễu (id câu hỏi THẬT, xem `lesson.js:436-556`)

| Ngộ nhận | Nơi tái hiện |
|---|---|
| "**Trực tâm luôn nằm trong tam giác**" (ngộ nhận ghi ở `docs/DOT8-LOP7.md:72`) | callout `myth` (`lesson.js:374`); `q-foot` (find-error); `q-where` |
| "Đường cao phải **cắt cạnh đối diện bên trong** đoạn thẳng" | callout `myth`; `picObtuse` và `picObisObtuse` kéo cạnh bằng nét đứt `7 6`; `q-foot` |
| "Đường cao đi qua **trung điểm** cạnh đối diện" (nhầm với trung tuyến) | callout `myth`; phương án sai trong `q-alt-def` và `q-set-square` |
| "Giao điểm ba trung trực cách đều **ba cạnh**" (nhầm với giao điểm ba phân giác) | `q-obis` (OA = OB = OC); `q-well` (giếng khoan cách đều ba nhà); `card-pairs` |
| "Đường trung trực của tam giác là đường thẳng vuông góc với một cạnh **bất kì**" | `q-count` (multi) và bước chuỗi `why[3] chain 1` |
| "Tam giác vuông thì trực tâm nằm ở **chính giữa** tam giác" | `q-where` (đáp án: H trùng đỉnh góc vuông); `picRight` ghi "H = A" |
| "Muốn trực tâm ra ngoài thì phải vẽ tam giác vuông" | widget chế độ `altitude` kéo A xuống (`H = (2; 12/h)`); `picTrack`; `q-what` |
| "Trực tâm tam giác đều khác trọng tâm" | `picFour` + `keyPoint 6` "G = I = H = O"; `q-connect`; phương án sai `q-where` |
| "Góc BHC luôn bằng góc A" / "bằng 90°" | `q-bhc` với `commonErrors` = 100, 90, 280 |

## 4. Chữ kí hàm model thuần (ĐÃ VIẾT — cập nhật theo `widgets.js` thật)

Đăng ký `KL.registerWidget('m7-triangle-perpendicular-altitudes/altitude-lab', factory)`, `factory.model = {...}`. Toạ độ model trục y hướng lên; mọi điểm đặc biệt **tính từ ba đỉnh**, không hardcode.

```
model.W = 640, model.H = 430, model.GRID = 0.5, model.AX = [-1, 9], model.AY = [1, 8]
model.B = {x:0,y:0}, model.C = {x:8,y:0}, model.MODES = ['altitude', 'bisector']
model.snap(P) / clamp / midpoint / dist / cross / dot(P,Q,R) / distToLine
model.proj(P, U, V)          -> chân đường cao = U + t*(V-U)  // t có thể ngoài [0,1]
model.lineIntersect(P, Q, U, V)
model.orthocenter(A, B, C)   -> {x, y} | null (tam giác suy biến)
model.circumcenter(A, B, C)  -> {x, y} | null
model.centroid(A, B, C) / model.incenter(A, B, C)
model.cosAt(V, P, Q) / model.kindOf(A, B, C) -> { kind: 'acute'|'right'|'obtuse', at, cos: {A,B,C} }
model.isInside(P, A, B, C) / model.samePoint(P, Q, tol)
model.triangle(A, Bp, Cp)    -> gộp tất cả. B, C là tham số TUỲ CHỌN (mặc định model.B, model.C)
                               vì các hình tĩnh cần đáy khác (ô tam giác đều ngồi trên B(0,0) C(6,0)).
                               Không làm tròn, không snap — snap thuộc về handler kéo.
   { A, B, C, G, I, D, E, F, alt, Mbc, Mca, Mab, H, O, R,
     radii: [OA, OB, OC] (mảng), HO, kind: {kind, at, cos}, obtuseAt, cos: cosA,
     sides: {a,b,c}, outside: [...], hInside, oInside, hOnVertex, isEquilateral }
model.layout(A)              -> { u, pts } cho khung 640 của widget (UNIT 34, ORG {x:60,y:340})
model.fromPixel(p)           -> toạ độ model từ điểm ảnh (dùng cho drag)
model.FIG = { W: 400, H: 300, U: 28, X0: 56, Y0: 228, base: 0.5 }
model.figPix(p)              -> {x, y} pixel của khung 400, y lật xuống
```

## 5. Bộ dữ kiện số (để Qoder tính lại từng đáp án)

### 5.1 Tam giác nhọn — trực tâm **trong** (hình chính của phần đường cao)

**A(2, 6), B(0, 0), C(8, 0)** (trục y lên).
- a = BC = 8, b = CA = √72 = 8,4853, c = AB = √40 = 6,3246.
- ∠A = 63,4°, ∠B = 71,6°, ∠C = 45,0° → nhọn (cạnh lớn nhất b: b² = 72 < a² + c² = 104).
- Chân đường cao: **D = foot(A, B, C) = (2, 0)**; **E = foot(B, C, A) = (4, 4)** (t = 2/3 trên C→A); **F = foot(C, A, B) = (0, 8 ; 2,4)** (t = 0,6 trên A→B). Cả ba đều nằm **trong** cạnh.
- **Trực tâm H = (2, 2)** — kiểm `dot(H, A, ·)`: AH là x = 2 ⟂ BC ✓; BH có hệ số góc 3, CA có hệ số góc −1 → tích −1 ⟂ ✓; CH = hướng (−6, 2) ⟂ AB = hướng (2, 6) vì −12 + 12 = 0 ✓.
- `isInside(H)` = **true**.
- **Giao điểm ba trung trực O = (4, 2)**, R = OA = OB = OC = √20 = 4,4721 → O **trong** tam giác nhọn.

### 5.2 Tam giác tù — BẮT BUỘC: hai chân cao ngoài cạnh, trực tâm ngoài

**A(2, 2), B(0, 0), C(8, 0)**.
- a = BC = 8, b = CA = √40 = 6,3246, c = AB = √8 = 2,8284.
- ∠A = 116,6° (a² = 64 > b² + c² = 48) → **tù tại A**; ∠B = 45,0°; ∠C = 18,4°.
- Chân đường cao:
  - **D = foot(A, B, C) = (2, 0)** → **trên** cạnh BC (t = 0,25) ✓
  - **E = foot(B, C, A) = (0, 8 ; 2,4)** → t = 1,2 trên tia C→A ⇒ **ngoài đoạn CA**, phía sau A ✓
  - **F = foot(C, A, B) = (4, 4)** → t = −1 trên tia A→B ⇒ **ngoài đoạn AB**, phía sau A ✓
  → đúng hai chân cao rơi ra ngoài cạnh, như yêu cầu của đợt.
- **Trực tâm H = (2, 6)**: cao từ A là x = 2; cao từ B đi qua E(0,8 ; 2,4) có hệ số góc 3 → y = 3x, tại x = 2 cho y = 6 ✓. Kiểm vuông góc: HF? thay bằng kiểm `dot`: CH hướng (−6, 6), AB hướng (−2, −2) → 12 − 12 = 0 ✓; BH hướng (2, 6), AC hướng (6, −2) → 12 − 12 = 0 ✓; AH hướng (0, 4), BC hướng (8, 0) → 0 ✓.
- `isInside(H)` = **false** (H nằm phía trên A, ngoài tam giác) ✓.
- **Giao điểm ba trung trực O = (4, −2)**: x = 4 (trung trực BC); trung trực AB đi qua (1,1) với pháp tuyến (2,2) ⇒ x + y = 2 ⇒ y = −2. R = OA = OB = OC = √20 = 4,4721. O **ngoài** tam giác tù (nằm dưới cạnh BC) ✓.

### 5.3 Tam giác vuông — trực tâm **trùng đỉnh góc vuông** (Chú ý b, 081 dòng 13)

**A(1, 8 ; 2,4), B(0, 0), C(5, 0)** — bộ 3-4-5: c = AB = 3, b = CA = 4, a = BC = 5.
- ∠A = 90° vì hướng A→B = (−1,8; −2,4), A→C = (3,2; −2,4), tích vô hướng = −5,76 + 5,76 = 0 ✓.
- Cao từ A: foot = (1, 8 ; 0). Cao từ B: foot(B, C, A) = **A** (vì BA ⟂ AC). Cao từ C: foot(C, A, B) = **A**.
- **H = A = (1, 8 ; 2,4)** → đúng "H = A" trong SGK.
- O = trung điểm cạnh huyền BC = (2, 5 ; 0), R = 2,5 → O **nằm trên cạnh** BC (bài 9.28: nếu O nằm trên một cạnh thì tam giác vuông).

### 5.4 Tam giác cân tại A (Ví dụ 1, 079 dòng 29–34) và tam giác đều (080 dòng 16; 081 dòng 26–43)

- Cân tại A: **A(3, 4), B(0, 0), C(6, 0)** (AB = AC = 5). Trung trực BC là x = 3 và cũng là đường cao, trung tuyến, phân giác từ A. Kiểm: foot(A, B, C) = (3, 0) = midpoint(B, C) ✓; O = (3, 2,5) với R = 3,25? — tính thật: O trên x = 3 và trung trực AB: trung điểm (1,5; 2), pháp tuyến (3,4) ⇒ 3(x−1,5) + 4(y−2) = 0 ⇒ tại x = 3: 4,5 + 4y − 8 = 0 ⇒ y = 0,875. **O = (3 ; 0,875)**, R = OB = √(9 + 0,765625) = 3,1249? kiểm OA = |4 − 0,875| = 3,125 ✓ khớp.
- Đều: **A(3, 3√3) = (3 ; 5,1962), B(0, 0), C(6, 0)**.
  H = (3, √3) = (3 ; 1,7321); O = (3 ; 1,7321); G = (3 ; 1,7321); I = (3 ; 1,7321) → **bốn điểm trùng nhau** (kiểm `samePoint` với dung sai 1e-9).
  *Thật đã vẽ*: ô `picFour`/`keyPoint 6` dùng đúng đáy 6 này (cạnh 6 × U 28 = 168 px, cao 5,1962 × 28 = 145 px → nằm gọn trong khung 400×300). Test dựng lại bằng `m.triangle({x:3, y:3*Math.sqrt(3)}, m.B, {x:6, y:0})`; nếu dựng trên đáy mặc định BC = 8 thì tam giác ấy không đều và G ≠ I (3,667 so với 3,394).

### 5.5 Số của các câu tính (bài có đúng 2 câu `kind: 'compute'`, `js/validate.js:239` cho phép tối đa 2)

| Câu | Kiểu | Dữ kiện | Đáp án | Cách tính lại |
|---|---|---|---|---|
| `q-alt-num` | numeric | tam giác vuông tại A, AB = 3, AC = 4, BC = 5 (bộ 3-4-5 ở 5.3) | AD = **2,4** cm (tolerance 0,001) | S = 3·4/2 = 6 = 5·AD/2 ⇒ AD = 12/5 |
| `q-bhc` | numeric | tam giác tù ∠A = 100°, H trực tâm ngoài tam giác (bài 9.27, PDF 082 / in 81 dòng 16) | ∠BHC = **80** độ (tolerance 0) | ∠HBC = 90° − ∠C (△BEC vuông tại E), ∠HCB = 90° − ∠B (△CFB vuông tại F) ⇒ ∠BHC = 180° − ∠HBC − ∠HCB = ∠B + ∠C = 80°. Không dùng tổng góc tứ giác (lớp 8). Hình `picBhc` vẽ đúng ∠A = 100° (∠B = 50°, ∠C = 30°, BC = 8, AB = 8·sin30°/sin100°), bản đồ riêng `PC(p) = (40 + 40x ; 250 − 40y)` |

`q-r` và `q-ah` trong bản nháp **không có trong bài**; thay bằng `q-alt-num` + `q-bhc` (đủ hai câu tính, mỗi câu có `unit`, `commonErrors`, `wrongFeedback` song ngữ theo `js/validate.js:9`).

### 5.6 Kiểm ∠BHC bằng toạ độ (dựng tam giác tù ∠A = 100°)

**A(0,5 ; 0,41955), B(0, 0), C(1, 0)**: ∠A = 100° vì nửa góc ở A có tan = 0,5/0,41955 = 1,19175 = tan 50°.
- Trực tâm: cao từ A là x = 0,5; cao từ B vuông góc CA = (−0,5 ; 0,41955) ⇒ −0,5x + 0,41955y = 0 ⇒ y = 0,59588. **H = (0,5 ; 0,59588)**.
- HB = (−0,5 ; −0,59588), HC = (0,5 ; −0,59588): dot = −0,25 + 0,35507 = 0,10507; |HB|² = |HC|² = 0,60507 ⇒ cos∠BHC = 0,10507/0,60507 = 0,17365 ⇒ **∠BHC = 80,00°** ✓ (= 180 − 100).

## 6. `prerequisites` / `related` (THẬT theo `lessons/manifest.js:416-419`)

Dòng manifest của bài đã tồn tại và **không do agent bài này sửa**:

- `prerequisites: ['m7-triangle-medians-bisectors']`
- `related: ['m7-triangle-sides']`
- `ref` = "Toán 7 · Chương IX Bài 35", `title` = "Ba đường trung trực, ba đường cao trong tam giác tù".

Id `m7-concurrency` (bài gộp 34+35) **đã bị xoá khỏi manifest** — `grep -c m7-concurrency lessons/manifest.js` = 0. Tệp test từng tham chiếu id đó ở hai chỗ (stub `related` và vòng kiểm `summary.links`) đã được sửa lại cho khớp manifest thật. `summary.links` của bài phủ 5 id: `m7-triangle-medians-bisectors` (prerequisite duy nhất, bắt buộc theo `js/validate.js:229`), `m7-triangle-sides` (related), `m7-isosceles`, `m7-angles`, `m7-congruent-triangles`; và có 1 câu `kind: 'connect'` (`q-connect`) → thoả `js/validate.js:248-249`.

## 7. Bài định chép code vẽ

- `lessons/m7-triangle-sides/lesson.js` dòng 47–111: chép `f, ln, L, dot, pic, wedge, rightMark, dist, unit, inside, arc, scr` (không import lúc chạy — `docs/DOT8-LOP7.md:18`).
- `lessons/m7-triangle-sides/lesson.js` cũng cho mẫu `triangle()` vẽ tam giác từ ba cạnh — hữu ích cho hình "kéo dài cạnh bằng nét đứt" ở tam giác tù.
- `js/svg.js`: `KL.svg.t` (`:156`), `card` (`:167`), `arrow` (`:172`), `onCircle` (`:188`) cho điểm trên đường tròn ngoại tiếp; `create` (`:26`) + `drag` (`:76`) cho widget kéo đỉnh.
- Không có bài mẫu `lessons/m7-vertex-angles/` (thư mục không tồn tại trong `lessons/`) — đã dùng `lessons/m7-triangle-sides/` làm bài mẫu duy nhất.

## 8. Quy ước vẽ của bài (ĐÃ ÁP DỤNG — số thật trong `lesson.js` dòng 17-22 và `widgets.js` dòng 188)

- Tất cả hình đều dùng một khung: `viewBox="0 0 400 300"` (`CW = 400, CH = 300`; `pic(inner, h)` cho phép chiều cao khác nhưng bài này không dùng).
- Hai phép chiếu điểm, cùng toạ độ model:
  - `P(p) = { x: 56 + (p.x + 0.5) * 28, y: 228 - p.y * 28 }` — U = 28 px/ô, dùng cho mọi hình trừ một hình.
  - `PB(p) = { x: 90 + (p.x + 0.5) * 18, y: 180 - p.y * 18 }` — U = 18, CHỈ cho hình tù có đường tròn ngoại tiếp (tâm O(4,−2), R = 4,4721 → 125 px, với U = 28 vòng tròn tràn khung). Test biết hình nào dùng phép chiếu nào.
- Nét: cạnh tam giác `INK #1e293b` dày 4; đường cao `BLUE #2563eb` dày 3; phần cạnh kéo dài ra tới chân cao ngoài đoạn `GREY #94a3b8` nét đứt `7 6`; trung trực `GREEN #15803d` nét đứt kèm `rightMark` và vạch tick hai nửa cạnh; đường tròn ngoại tiếp `ORANGE #ea580c` nét đứt `8 7`; trung tuyến/phân giác trong ô tam giác đều `PURPLE #7c3aed`.
- Chấm: H `RED #dc2626` r 8; O `ORANGE #ea580c` r 7-9; chân cao `BLUE` r 5-6.
- Chữ: nhãn trong khung 400 **size ≥ 22** (18 chỗ dùng 22, 8 chỗ 24 cho chữ đỉnh A/B/C, 8 chỗ 26 cho chữ H/O/G, 3 chỗ 34 cho tiêu đề ô `summary`). Dòng `en` = 0,8·size do `js/svg.js:156` tự sinh; riêng các nhãn `L()` trong hình là tiếng Việt đặt trong `<text>` thường — cơ chế song ngữ của SVG dùng `.bi-svg`/`.vi`/`.en` (ẩn hiện theo `css/app.css:28-29`).
- Widget khung 640: chữ đỉnh A/B/C, H, O và chân D/E/F đều cỡ **30** (lượt sửa 06/12/2026 nâng D/E/F từ 28); hướng dẫn thao tác nằm ở HTML (`wk-msg`, `wk-value`, `wk-label`), không vẽ trong SVG.
- Toạ độ trong SVG in **9 chữ số thập phân** (`f()` ở `lesson.js`): test đo lại từng ô vuông góc và từng trung trực bằng tích vô hướng với dung sai 1e-6, làm tròn 0,1 px là hỏng kiểm tra đó (sai số ~0,7).
- Số theo chuẩn Việt: số thập phân dùng **dấu phẩy** (2,4 cm; 3,5 ô; 8,4853); không có số lớn nên chưa cần nhóm 3 chữ số cách nhau bằng dấu cách.

## 9. Đơn giản hoá có ý thức (callout `model`)

- Chân đường cao vẽ tới **đường thẳng** chứa cạnh, không tới đoạn thẳng — điều này đúng định nghĩa SGK (080 dòng 25–31 nói "vuông góc với cạnh đối diện") nhưng phải ghi rõ là phần kéo dài vẽ nét đứt để trẻ không nghĩ cạnh dài ra.
- Hình chọn để hai chân cao ngoài cạnh **rõ ràng** (∠A = 116,6°) — với tam giác tù chỉ hơi quá 90° thì hai chân cao sát đỉnh A, khó nhìn. Đây là lựa chọn sư phạm, không phải điều kiện hình học.

## 10. Trạng thái tệp giữ chỗ `m7-concurrency` (đã kiểm tra lại lúc dọn bài)

- `lessons/manifest.js`: **không còn dòng** `m7-concurrency` (`grep -c` = 0). Bài 34 giờ là `m7-triangle-medians-bisectors`, bài 35 là bài này (`manifest.js:416`).
- Thư mục `lessons/m7-concurrency/` **vẫn còn** với `lesson.js` và `widgets.js`, mỗi tệp 1 dòng chú thích giữ chỗ → không đăng kí `KL.lessons['m7-concurrency']`, `tests/lessons.test.js` skip. Agent bài này **không xoá, không sửa** (ngoài phạm vi một bài được giao); nếu cần dọn thư mục mồ côi thì đó việc của người điều phối đợt.
- Hệ quả cho test của bài này: mọi tham chiếu `m7-concurrency` trong `tests/m7-triangle-perpendicular-altitudes.test.js` là stub sai manifest thật → đã đổi sang `m7-triangle-medians-bisectors` (2 chỗ), **không** đổi manifest.

## 11. Nhật ký dọn bài (lượt sửa lỗi, HEAD 17536df + thay đổi chưa commit)

Khởi điểm: `node --test tests/m7-triangle-perpendicular-altitudes.test.js` → 34 test, **19đỏ 15**; sau khi sửa → **34/34 xanh**. `version: 1` giữ nguyên (bài chưa phát hành).

Bên SAI được xác định bằng cách tính lại hình học trong node (không nới dung sai, không xoá assertion):

| Lỗi | Bên sai | Sửa |
|---|---|---|
| 9 test dựng hình | `widgets.js`: `kind` trả chuỗi, `radii` trả object theo khoá, `triangle()` snap A về lưới 0,5 | `kind` = `{kind, at, cos}` + vô hướng `cos` = cos A; `radii` = mảng `[OA,OB,OC]`; bỏ snap trong hình học thuần (snap thuộc handler kéo `move`) → A(2; √12) thật sự vuông tại A, H = (2; 12/h) khớp đúng |
| thiếu `I` | `widgets.js` không có tâm nội tiếp, đáy cứng B(0,0) C(8,0) | thêm `incenter`, `triangle(A, Bp, Cp)` nhận đáy tuỳ chọn |
| ô tam giác đều | test dựng EQ trên đáy 8 (không đều, G ≠ I) | test đổi dòng 246 sang đáy 6 theo §5.4 |
| 3 test đo vuông góc từ SVG | `lesson.js` `f()` làm tròn 0,1 px → tích vô hướng lệch ~7e-4 so với dung sai 1e-6 | `f()` in 9 chữ số thập phân |
| stub id | test tham chiếu `m7-concurrency` đã bị xoá khỏi manifest | sửa test (2 chỗ), KHÔNG sửa manifest |
| `q.options.forEach` crash | test giả định mọi câu có `options` | `(q.options \|\| [])` + thêm assertion hình dạng câu numeric (`answer`, `prompt`, `explain` song ngữ) theo `js/validate.js:9` |
| "đúng 2 câu compute" | bài chỉ có 1 | thêm `q-bhc` (9.27, ∠A = 100° → ∠BHC = 80°, kiểm toạ độ ở §5.6) |
| "chuỗi tiếng Anh không dấu Việt" | assertion tự mâu thuẫn: `svg` là một chuỗi dùng chung cho hai ngôn ngữ (`js/svg.js:156`, `css/app.css:28-29`) | quét trên chuỗi ngoài `svg` + kiểm `<text class="en">` (chuẩn đã dùng ở `tests/b7-growth.test.js:129`) |
| 2 mục chuỗi >24 từ | `lesson.js` | viết lại gọn, giữ ý |
| 8/10 câu bị cờ "đáp án dài nhất" | các phương án nhiễu quá ngắn | viết lại 7 phương án nhiễu thành ngộ nhận cụ thể cùng độ dài → 0/10 |
| nhãn tràn 403 / đè chữ C | `picRight` x = 286; `picTrack` y = 250 | x = 268; y = 284 |

Kiểm ảnh: `../svgfit-all.js` → 0 cắt dưới, 0 lệch chữ. `tools/render-figures.js ... both` → 27 hình / **7 trang**, đã mở cả 7 PNG. Bắt buộc đạt: trang 1 và 4 và 6 và 7 cho tam giác tù thấy **hai chân E(0,8; 2,4) và F(4,4) ngoài cạnh** (nét đứt xám kéo cạnh tới chân) và **H(2,6) ở ngoài**, nhãn "H ở NGOÀI"; trang 3 và 4 và 6 phân biệt **G / I / H / O** (ô "G = I = H = O" cho tam giác đều, "H ≠ O" cho tam giác tù, `card-pairs` định nghĩa bốn điểm).

Bổ sung cùng lượt (quy tắc "không IN HOA giữa câu", `docs/VIET-STYLE.md:20`): nhãn SVG `H ở NGOÀI` → `H ở ngoài` (dòng 180), `H ở TRONG` → `H ở trong` (dòng 171), feedback `q-bhc` đổi `CẠNH` → `**cạnh**`, `widgets.js:255` bỏ `NGOÀI`/`OUTSIDE`. Test đổi 4 chuỗi chọn hình theo nhãn mới (dòng 296, 321, 349, 594) — nội dung assertion giữ nguyên. Mở lại đủ **7/7 PNG** sau sửa: không còn chữ đè chữ, không tràn khung.

## 12. Lượt sửa theo bản rà độc lập (06/12/2026)

Không đổi id câu hỏi, đáp án, đáp số; không thêm câu mới. `version` giữ 1 (bài chưa phát hành).

- Liên kết `m7-congruent-triangles`: OA = OB chứng minh bằng △OMA = △OMB (c.g.c), bỏ lập luận vòng "cạnh huyền - cạnh góc vuông".
- Liên kết `m7-triangle-sides`: "chỉ chân đường cao xuống BC còn nằm trên cạnh". Liên kết `m7-isosceles`: đường cao từ A đồng thời là trung trực, phân giác, trung tuyến (Luyện tập 2, 082). Ý này cũng vào `q-connect` (đáp án đúng, phản hồi và lời giải).
- `card-pairs`: G nằm trên mỗi trung tuyến, cách đỉnh 2/3 độ dài trung tuyến.
- `q-bhc`: lời giải bằng tổng ba góc tam giác (xem §5.5), hình riêng `picBhc` có đúng 100° tại A.
- `q-what`: `picTrack` chỉ còn A trượt trên đường thẳng đứng (hai vị trí, mũi tên), không nhãn nào nói H đi đâu; alt viết lại.
- "vòng tròn", "vòng tròn ngoại tiếp", "circumcircle" → "đường tròn tâm O đi qua A, B, C" như Nhận xét SGK (079).
- Chữ trong hình song ngữ (`LB()` sinh `<text class="vi">` + `<text class="en">`, cỡ en = 0,8·cỡ vi ≥ 18); `figMap` cao hơn (ô 140) để chừa dòng en. Nút widget song ngữ (`KL.ui.bi`), data-role giữ nguyên.
- Widget: nhiệm vụ `altitudes` chỉ tích sau khi bé kéo A ít nhất một lần (`st.dragged`).
- `c-where`: phản hồi chỉ kéo A xuống một nấc tới A(2; 1,5) → H(2; 8) còn trong khung widget (A(2; 1) cho H(2; 12) ra ngoài khung).
- Mồi `hook`: căng dây để chia luống; alt không còn nói H nằm trên đường từ C.

## 13. Nguồn mở đợt 3 (10/12/2026, version 2)

Ý tham khảo: Illustrative Mathematics 9–12 Geometry, v3, CC BY 4.0, https://im.kendallhunt.com/. Chỉ lấy ý (ba điểm thẳng hàng không có điểm cách đều; phân biệt đường cao với đường trung trực); lời, số và hình tự viết, tự vẽ. Gemini soạn, Claude rà 2 lần.

- Bước 3, sau `c-where`: câu kiểm `m7-tpa-whatif-collinear` (ba nhà A(80), B(200), C(310) trên một đường; trung trực x = 140 và x = 255 song song); câu kiểm `m7-tpa-chk-err-altitudes` (Bình lấy giao hai đường cao, ra H(154; 85,9), không phải O). Đề câu thẳng hàng rút gọn còn 118 kí tự cho vừa giới hạn đọc to (< 130) của bài.
- Không đưa vào bài: `m7-tpa-apply-obtuse-well` (vườn tam giác vuông, OA = 12 m; bước 6 đã đủ 5 câu).
