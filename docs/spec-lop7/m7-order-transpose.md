# Đặc tả nguồn · `m7-order-transpose` — Thứ tự thực hiện các phép tính. Quy tắc chuyển vế

Chủ đợt: Qoder · Nhánh `dot10-lop7-toan7` · Owner bài: `Qoder-dot10` · `version: 2` (sửa sau bản rà độc lập, xem §9)
Phạm vi: **chỉ Toán 7 tập một, Bài 4**. Bài 3 nằm ở `m7-powers`.

## 0. Việc cần chủ làm trước khi bài hiện trên app
`m7-order-transpose` **chưa có dòng trong `lessons/manifest.js`** (HEAD 17536df; grep "order-transpose" → 0 kết quả) và chưa có trong khoá `toan7` (`js/courses.js:13`, Chương I mới có `['m7-rational','m7-powers']`). `js/kl.js:68` bỏ mọi `registerLesson` có id không ở manifest ⟹ bài chưa hiển thị được.
Theo ràng buộc giao việc tôi **không sửa** manifest/courses, nên:
- `tests/m7-order-transpose.test.js` chèn node tạm (`KL.nodes[...]`, `KL.nodeOrder.push`) rồi mới chạy `lesson.js` để validate được ngay;
- dòng manifest đề xuất (phải đặt **sau** `m7-powers`, vì prerequisite phải đứng trước trong manifest — `js/validate.js:276`):
  `{ id: 'm7-order-transpose', grade: 7, subject: 'math', owner: 'Qoder-dot10', title: { vi: 'Thứ tự thực hiện các phép tính. Quy tắc chuyển vế', en: 'Order of operations and transposing terms' }, ref: { vi: 'Toán 7 · Chương I Bài 4', en: 'Maths 7 · Chapter I Lesson 4' }, prerequisites: ['m7-rational', 'm7-powers'], related: [] }`
  kèm thêm id vào mảng `ids` Chương I ở `js/courses.js:13`.

## 1. Trang SGK đã đọc

Ánh xạ đã xác minh: **số in = số trang PDF − 1** (`t7a/017.txt` mang số in 16).

| Nội dung | Số trang in | Số trang PDF |
|---|---|---|
| opening Bài 4 + cân H.1.13 (5,1 kg + bưởi = 7 kg), mục 1 "Thứ tự thực hiện các phép tính" (HĐ, quy tắc, Ví dụ 1) | 20 | `t7a/021.txt` |
| Luyện tập 1, mục 2 "Quy tắc chuyển vế" (đẳng thức, vế trái, vế phải, tính chất a = b ⟹ b = a và a + c = b + c, Ví dụ 2, khung quy tắc, Ví dụ 3) | 21 | `t7a/022.txt` |
| lời giải Ví dụ 3, Luyện tập 2, Vận dụng (bánh chưng), bài tập 1.26–1.29 | 22 | `t7a/023.txt` |
| biên giới sau bài: "Luyện tập chung" bắt đầu trang in 23 | 23 | `t7a/024.txt` |

Mở thêm `t7a/025.txt` (in 24) chỉ để xác nhận 1.30–1.31 vẫn thuộc bài tập của Bài 4 — không dùng số liệu.
Thuật ngữ nguyên văn (khung "Khái niệm, thuật ngữ", in 20): **quy tắc chuyển vế**; từ khoá trong bài: **đẳng thức**, **vế trái**, **vế phải**.
SGK nêu rõ thứ tự (in 20): ngoặc `( ) → [ ] → { }`; không ngoặc thì **Luỹ thừa → Nhân và chia → Cộng và trừ**; chỉ có cộng–trừ (hoặc chỉ nhân–chia) thì làm **trái sang phải**; "Thứ tự thực hiện phép tính đối với các số tự nhiên vẫn đúng đối với các số hữu tỉ".
Quy tắc chuyển vế nguyên văn (in 21): "Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải **đổi dấu** số hạng đó"; dạng SGK: nếu a + b = c thì a = c − b; nếu a − b = c thì a = c + b.

### Lỗi OCR đã gặp và cách xử lý (không im lặng sửa)
- `t7a/021.txt` Ví dụ 1a in `1,2 - 32 + 7,5 : 3` (mất số mũ). Lời giải in ngay dưới `= 1,2 - 9 + 2,5 = -7,8 + 2,5 = -5,3` ⟹ khôi phục chắc chắn: **1,2 − 3² + 7,5 : 3 = −5,3**.
- `t7a/021.txt` HĐ b) `5+2 (9-2°)]: 7` mất ngoặc vuông và số mũ, **không khôi phục chắc chắn** ⟹ bỏ, không dùng làm dữ kiện.
- `t7a/022.txt` Luyện tập 1a vỡ số (`-1/6, 5/4, 3/4, 8/5`) ⟹ bỏ.
- `t7a/022.txt` + `t7a/023.txt` Ví dụ 3a: chỉ còn `x = 7 - 1/2`, `12/14`, `7/14`, `x = 19/14`. Không đọc lại nổi vế trái gốc. Tôi tự ra đề **x − 6/7 = 1/2 ⟹ x = 6/7 + 1/2 = 12/14 + 7/14 = 19/14** — trùng đúng bộ số in của SGK nên lời giải vẫn đối chiếu được; ghi rõ đây là suy luận.
- `t7a/023.txt` Luyện tập 2b `(3)-x=?` và 1.27b `9-x=÷(₴)` vỡ ký tự ⟹ bỏ; chỉ dùng 2a in rõ: **x + 7,25 = 15,75**.

## 2. Mục tiêu (4)
1. Nêu và làm đúng thứ tự: ngoặc → luỹ thừa → nhân/chia → cộng/trừ, cùng cấp thì trái sang phải, áp dụng cho số hữu tỉ (có số âm, số thập phân).
2. Nhận ra một **đẳng thức**, chỉ đúng **vế trái**, **vế phải**; dùng tính chất "cộng cùng một số vào hai vế" để giải thích vì sao chuyển vế phải đổi dấu.
3. Tìm được x trong `x ± a = b`, `a − x = b` với a, b là số hữu tỉ, và **thay lại để thử** nghiệm.
4. Giải bài toán thực tế bằng cách lập đẳng thức rồi chuyển vế (cân thăng bằng, khối lượng chiếc bánh).

## 3. Ngộ nhận ⟶ phương án nhiễu tái hiện đúng ngộ nhận

| # | Ngộ nhận | Nơi tái hiện |
|---|---|---|
| O1 | Làm từ trái sang phải bỏ qua优先级: 20 − 2·3² = (20−2)·9 = 162 | `c-value` (162), `p-order-ops` ("cộng/trừ trước"), `ops` widget feedback |
| O2 | Làm nhân trước luỹ thừa: 20 − (2·3)² = 20 − 36 = −16 | `c-value` (−16) |
| O3 | Quên ngoặc làm trước: 9,8 + 1,5·6 + (6,8 − 2) : 3 ⟹ tính 9 + 4,8 rồi mới 6,8 − 2 | `p-steps` (thứ tự sai), `ops` widget |
| O4 | Chuyển vế **không đổi dấu**: x + 6 = −9 ⟹ x = −9 + 6 | `c-move` (−3), `balance` widget (chế độ "giữ nguyên dấu" làm cân nghiêng), `p-error` |
| O5 | Chuyển vế nhưng đổi dấu luôn cả số bên kia: x − 5 = 8 ⟹ x = −8 + 5 | `p-error` (−3), `a-check` |
| O6 | Coi "cân thăng bằng" nghĩa là hai đĩa bằng nhau về số đo nhìn thấy ⟹ lấy 5,1 + 7 | `hook` (11,9 / 12,1) |
| O7 | Cộng mọi số hạng thay vì trừ đi phần đã biết (bánh chưng) | `a-banh` (1,465 và 0,665) |

## 4. Model thuần — chữ ký hàm (đúng theo widgets.js đã hiện thực)

Tệp `lessons/m7-order-transpose/widgets.js`. Phân số `{n,d}` (d > 0). Mỗi **vế** là mảng số hạng `{k:'n'|'x', v:{n,d}, s:+1|−1}`; `k:'x'` là số hạng chứa ẩn, ẩn tên gì nằm ở `eq.name`.

`ops.model` (widget `m7-order-transpose/ops`, dùng ở bước 3):

| Hàm | Input | Output |
|---|---|---|
| `num, op, pw, br, frac, fmt, sup` | linh tinh | token `{t:'n'|'o'|'p'|'('|')'}` / chuỗi |
| `EXPRS` | — | 6 biểu thức `{show, answer, toks}`: 64; 3; −5,3 (`1,2 − 3² + 7,5 : 3`, thay cho `20 − 2·3²` để widget bước 3 không giải sẵn câu `c-value`); 3; 1; 3,48 |
| `depths(toks)` | mảng token | mảng độ sâu ngoặc của từng token |
| `rank(token)` | token phép tính | 0 = luỹ thừa, 1 = nhân/chia, 2 = cộng/trừ |
| `next(toks)` | mảng token | **index** phép tính phải làm tiếp (ngoặc sâu nhất → rank nhỏ nhất → trái nhất), `-1` khi còn 1 số |
| `levelOf(toks, i)` | như trên | `'trong ngoặc' \| 'luỹ thừa' \| 'nhân và chia' \| 'cộng và trừ'` |
| `innerLevel(toks, i)`, `sameLevelLeft(toks, i)` | như trên | tên mức bên trong; `true` khi còn ≥2 phép cùng mức (cần quy ước trái trước) |
| `applyStep(toks, i)` | như trên | `{tokens mới, note: '36 : 2 = 18', value:{n,d}}` hoặc `null` |
| `clean(toks)` | mảng token | bỏ ngoặc rỗng `( 6 )` → `6` |
| `toksOf(expr)`, `show(toks)` | `{toks}` / mảng token | bản sao token / chuỗi biểu thức |

`balance.model` = `eqModel` (widget `m7-order-transpose/balance`, dùng ở bước 2; `ops.eqModel` trỏ tới cùng object):

| Hàm | Input | Output |
|---|---|---|
| `EQS` | — | 5 đẳng thức `{name, left, right, want}`: x(5,1+x=7 → 1,9), a(a+6=−9 → −15), b(b−8=−3 → 5), x(x+7,25=15,75 → 8,5), x(12−x=5 → 7) |
| `termText(t, first, name)` | số hạng | `'− 8'`, `'+ x'`, `'5,1'` — `name` là chữ cái ẩn của đề |
| `sideText(eq, side)`, `eqText(eq)` | eq | chuỗi hai vế / cả đẳng thức |
| `sumSide(eq, side, x)` | eq, `'left'|'right'`, nghiệm | `{n,d}` tổng hai vế |
| `trueFor(eq, x)` | eq, nghiệm | boolean (thử trực tiếp, không giải lại) |
| `moveTerm(eq, side, i)` | side `'left'|'right'` | eq mới, số hạng bị chuyển **đổi dấu** (`s = -t.s`) |
| `solve(eq)` | eq | `{n,d}` hoặc `null` |
| `isolated(eq)` | eq | `true` khi một bên chỉ còn đúng một ẩn số dương hệ 1 |
| `demo(S, c, d)` | số | cặp `{đúng, sai}` cho thẻ ngộ nhận (chuyển cả tích, không chuyển mỗi thừa số) |
| `fmt(f, lang)` | `{n,d}` | `'8,5'` (vi) / `'8.5'` (en) |

Widget `balance` chỉ gọi `ctx.done` trong handler: `move-plus` / `move-minus` (bấm số hạng, tùy `s` trước khi đổi dấu), `isolate` (sau khi đổi dấu mà một bên còn lại mỗi ẩn), `both-sides` (nút "Tính hai vế" khi `trueFor` đúng). Lesson sinh đúng 4 task ids đó.

Hai chỗ đã sửa trong `widgets.js` khi viết `lesson.js`:
1. `termText` / `sideText` / `balance.draw` trước đây hard-code chữ `x`, nên hai đề `a + 6 = −9` và `b − 8 = −3` hiển thị sai; nay truyền `eq.name` xuống (widgets.js:61-71, 338-339).
2. Chính tả `lũy thừa` → `luỹ thừa` cho khớp phần còn lại của repo (widgets.js:132, 412, 487).


## 5. Bộ dữ kiện số (mọi đáp án tính lại được)

**Thứ tự phép tính** (Số liệu từ SGK in trang 20–21, tự kiểm)
- `1,2 − 3² + 7,5 : 3`: 3² = 9; 7,5 : 3 = 2,5; 1,2 − 9 = −7,8; −7,8 + 2,5 = **−5,3** (khớp lời giải in).
- `9,8 + 1,5·6 + (6,8 − 2) : 3`: ngoặc 4,8; 1,5·6 = 9; 4,8 : 3 = 1,6; 9,8 + 9 = 18,8; 18,8 + 1,6 = **20,4** (khớp SGK).
- `10 + 36 : 2·3` (HĐa in trang 20): 36 : 2 = 18; 18·3 = 54; 10 + 54 = **64**. (Kiểm tra O1: làm trái sang phải ⟹ 46·3 = 138.)
- `5 + 2·(8 − 3²)`: 3² = 9; 8 − 9 = −1; 2·(−1) = −2; 5 + (−2) = **3**.
- `20 − 2·3²`: 3² = 9; 2·9 = 18; 20 − 18 = **2**. Nhiễu: (20−2)·9 = **162**; 20 − (2·3)² = 20 − 36 = **−16**.
- `2·(1,5 + 4,5) : 2²`: ngoặc 6; 2² = 4; 2·6 = 12; 12 : 4 = **3**. commonErrors 36 = (2·6 : 2)² và 12 = quên chia.
- Cùng cấp trái sang phải: `7,5 − 2,5 + 4,5` = 5 + 4,5 = **9,5** (ngộ nhận gộp dấu cộng trước ⟹ 7,5 − 7 = 0,5); `(12 : 4) : 3` = 3 : 3 = **1** (ngược ⟹ 9).

**Chuyển vế**
- Cân mở đầu: 5,1 + x = 7 ⟹ x = 7 − 5,1 = **1,9 kg** (SGK H.1.13, in 20).
- Ví dụ 2a in trang 21: `a + 6 = −9` ⟹ a = −9 − 6 = **−15**. Ví dụ 2b: `b − 8 = −3` ⟹ b = −3 + 8 = **5**.
- Khung quy tắc (in 21): a + b = c ⟹ a = c − b; a − b = c ⟹ a = c + b.
- Luyện tập 2a (in 22): `x + 7,25 = 15,75` ⟹ x = 15,75 − 7,25 = **8,5**.
- Ví dụ 3a (phân số, suy từ bộ số in): `x − 6/7 = 1/2` ⟹ x = 6/7 + 1/2 = 12/14 + 7/14 = **19/14**.
- 1.26a (in 22, OCR còn "x + 0,25 = 2"): ⟹ x = 2 − 0,25 = **1,75** ⟹ dùng ở thẻ ôn.
- Tự soạn: `12 − x = 5` ⟹ x = 12 − 5 = **7** (dạng a − x = b); `x + (−4) = 3` ⟹ x = 3 − (−4) = **7**.
- Thử lại: 13 − 5 = 8 ✓ nên x = 13 nghiệm đúng `x − 5 = 8`; 3 − 5 = −2 ≠ 8 ⟹ x = 3 sai.
- Tính chất đẳng thức (in 21): a = b ⟹ b = a và a + c = b + c. Ví dụ cân: bớt 5,1 kg cả hai đĩa ⟹ còn lại x ở đĩa trái, 7 − 5,1 = 1,9 ở đĩa phải.

**Bài Vận dụng SGK (in 22) — dùng cho bước 6**
- Bánh chưng 0,8 kg gồm 0,5 kg gạo + 0,125 kg đậu + 0,04 kg lá + thịt.
  Thịt = 0,8 − 0,5 − 0,125 − 0,04: 0,8 − 0,5 = 0,3; 0,3 − 0,125 = 0,175; 0,175 − 0,04 = **0,135 kg**.
  Kiểm: 0,5 + 0,125 + 0,04 = 0,665 và 0,665 + 0,135 = 0,8 ✓. Nhiễu: 1,465 = 0,8 + 0,665; 0,665 = quên trừ.

## 6. Đồ thị bài học
- `prerequisites`: `m7-rational` (`lessons/manifest.js:69`) cho cộng–trừ số hữu tỉ và số đối; `m7-powers` (`lessons/manifest.js:388`) vì luỹ thừa đứng trước nhân/chia trong thứ tự. Cả hai id đều có thật.
- `related`: `[]` (không tham chiếu id chưa tồn tại).
- `summary.links` bắt buộc giải thích mối nối tới **cả hai** prerequisite (`js/validate.js:229`) và phải có ≥1 câu `kind:'connect'` (`js/validate.js:248`).

## 7. Code vẽ được chép
Từ `lessons/m7-rational/lesson.js`: `ln/dot/L/box` (dòng 10–18), `pic/num/nl/bar/arrowR/toks/check/cross` (dòng 111–140), bố cục sơ đồ 5 nhánh của `figMap` (dòng 269–292), hình trụ nước `figGauge` (dòng 295–315) làm mẫu cho **đĩa cân** (tự vẽ đối xứng: giá đỡ + hai đĩa + dầm ngang, không cần lượng giác vì cân thăng bằng nằm ngang).
Từ `lessons/m7-rational/widgets.js`: khung model thuần exported (`line.model`, dòng 18–46 + 239) và khuôn `KL.ui.addStyle` + `data-role` để test gắp nút.

## 8. Nghiệm thu
`node --test tests/m7-order-transpose.test.js` · `node tools/render-figures.js m7-order-transpose both` · mở từng PNG · `npm test`.
Trần OLDER lớp 7 (`tests/visual-first.test.js:13`): chain ≤ 24 từ, text ≤ 40, callout ≤ 45, check ≤ 35, keyPoint ≤ 14, bước 3 ≤ 14 khối. Chữ Việt trong khung 400 ≥ 22, chữ vẽ widget ≥ 28, hướng dẫn widget bằng HTML.

## 9. Sửa sau bản rà độc lập (version 2)
- **Không lộ đáp án:** hình câu `c-value` chỉ còn hàng ô `20 − 2 · 3² = ?` và bậc thang bốn tầng (không kết quả, không tích); thẻ "luỹ thừa" ở bước 3 đổi sang Ví dụ 1a SGK `1,2 − 3² + 7,5 : 3 = 1,2 − 9 + 2,5 = −5,3`; widget `ops` cũng đổi biểu thức đó. Hình câu `c-move` là ba thẻ `x + 6 = ?` chưa tính; bản có tích/gạch chỉ dùng ở `keyPoints` (sau câu hỏi). Thẻ quy tắc chuyển vế dùng ví dụ riêng `x + 2,5 = 6 → x = 6 − 2,5 = 3,5` (không phải đáp án `p-solve`). Widget `balance`: ô `ro-answer` ghi `x = ?` tới khi x đứng một mình hoặc đã bấm "Tính hai vế"; đổi đề / làm lại thì ẩn lại.
- **Bám SGK:** thêm mắt xích ngoặc lồng nhau `( ) → [ ] → { }` với `2 + [3 · (4 − 1)]`: 4 − 1 = 3; 3 · 3 = 9; 2 + 9 = **11**. Thẻ "bớt 5,1 hai đĩa" ghi hai tính chất đẳng thức (a = b ⟹ b = a; a = b ⟹ a + c = b + c). Thêm ví dụ phân số tự soạn `x + 1/2 = 3/4 ⟹ x = 3/4 − 1/2 = 3/4 − 2/4 = **1/4**` (thử lại 1/4 + 1/2 = 3/4). Bỏ thẻ "chia hai vế" khỏi chuỗi Vì sao; "chia hai vế" chỉ còn là phương án nhiễu ở `p-error` và một câu ngoặc đơn trong thẻ ôn `transpose-vs-divide`. Bỏ chữ "nghiệm" (SGK Bài 4 không dùng), thay bằng "giá trị x thoả mãn".
- **Chữ trên điện thoại:** `figMap` (cũ 760 × 580, cỡ 22) và `figBar` (cũ 660, cỡ 22) vẽ lại trong khung rộng 400, chữ ≥ 22; thanh bánh dài 360 đơn vị (225 + 56,25 + 18 + 60,75). Chữ SVG trong widget ≥ 30 và song ngữ (nhãn "Vế trái/Vế phải" qua `KL.svg.biText`); dòng trạng thái của widget `ops` chuyển ra HTML (`data-role="now"`, `"level"`), tên mức có bản tiếng Anh (`LEVELS_EN`).


## Nguồn mở đợt 3 (10/12/2026, version 5)

Ý tham khảo: Illustrative Mathematics 6–8, lớp 7 đơn vị 6 "Expressions, Equations, and Inequalities", v3, CC BY 4.0, https://im.kendallhunt.com/. Chỉ lấy ý (cân đĩa, sơ đồ thanh); lời, số và hình tự viết, tự vẽ. Gemini soạn, Claude rà 2 lần.

- Bước 3: hình `figBalanceBoth` (bỏ 5,1 ở hai đĩa, sau chuỗi chuyển vế); câu kiểm `m7-ot-chk-balance-op` (x + 4 = 11, sau `c-move`).
- Bước 6: `m7-ot-apply-notebooks-change` (60 − 4a = 16, hình đúng tỉ lệ 344 px = 60 nghìn); `m7-ot-apply-banh-meat` (đổi dữ kiện `a-banh`, thịt 0,11 kg).
- Không đưa vào bài: `m7-ot-whatif-sign` (đề xuất đặt ở drills; bước 5 đã đủ 8 câu).
