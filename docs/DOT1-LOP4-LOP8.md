# Đợt 1 lớp 4 và lớp 8: đặc tả giao việc (Opus, 03/12/2026)

Nhánh: `lop4-lop8-dot1`. Kế hoạch cả năm ở `docs/CURRICULUM.md` §5.

## 1. Ai sở hữu file nào (một file, một chủ)

| File | Chủ |
|---|---|
| `lessons/manifest.js`, `js/courses.js`, `js/kl.js`, `js/components.js`, `docs/*`, `tests/courses.test.js`, `tests/guard.test.js` | Opus điều phối (đã xong, agent KHÔNG sửa) |
| `lessons/<id>/lesson.js`, `lessons/<id>/widgets.js` | Agent soạn bài `<id>` (Opus), mỗi bài một agent |
| `tests/<id>.test.js` | Agent viết test (Sonnet), làm sau khi bài xong |
| Trường `vi` sau khi bài xong | Gemini Neon qua `tools/vi-roundtrip.js` (điều phối viên chạy, agent không chạy) |

Dòng manifest, khoá học và tệp giữ chỗ đã có. Agent **thay toàn bộ** nội dung 2 tệp giữ chỗ của bài mình, không tạo tệp nào khác trong `lessons/`.

## 2. Luật chung cho mọi bài

1. Đọc trước: `AGENTS.md`, `docs/SPEC.md` §3, §8, §21, `docs/VIET-STYLE.md`, bài mẫu `lessons/m3-mul-div/` (kiểu hình), `lessons/m4-fractions/` (lớp 4, widget có `model` thuần), `lessons/p7-friction/` (widget mẫu). Lớp 8 đọc thêm một bài lớp 7 cùng môn (`m7-rational`, `c7-molecules`, `p7-speed`).
2. **Hình trước, chữ sau.** Giới hạn chữ: lớp 4 dùng mức lớp 3, lớp 8 dùng mức lớp 7 (`tests/visual-first.test.js`). Bước 3 có ≥ 2 chuỗi thẻ hình; bước 4 có sơ đồ tổng kết + 3–6 thẻ ý chính.
3. **Chữ trong hình:** lớp 4 cỡ ≥ 22 trong khung 400 (tuyệt đối ≥ 18); lớp 8 ≥ 16. Chừa chỗ cho dòng tiếng Anh dưới dòng Việt. Số, công thức viết giống nhau hai ngôn ngữ.
4. **Chính xác là số 1.** Số vật vẽ = số trong chữ. Góc vẽ bằng `KL.svg.onCircle` đúng số độ. Mô hình hạt, công thức hoá học đếm đúng nguyên tử. Hình diện tích vẽ đúng tỉ lệ. Không bịa số liệu.
5. **SGK Kết nối tri thức**: dùng đúng thuật ngữ SGK. `ref` chỉ ghi chủ đề/chương (đã có trong manifest). Chỗ không chắc thuật ngữ hay số liệu: ghi vào báo cáo, không đoán.
6. **Video:** chỉ `kind: 'search'` (link tìm kiếm YouTube như `m4-fractions`), không bịa link video cụ thể. **PhET:** chỉ dùng khi chắc chắn sim có thật (ví dụ `density`, `balancing-chemical-equations`, `build-an-atom`), không chắc thì bỏ.
7. **Widget bắt buộc**, chạy offline, có `model` thuần (hàm không đụng DOM) để test được, như `m4-fractions/fraction-lab`. Câu hướng dẫn trong widget đặt ở HTML (`wk-msg`, `wk-value`), không vẽ chữ nhỏ trong SVG. Bấm được trên điện thoại (nút to, không cần kéo thả chính xác).
8. Câu hỏi: đủ loại như bài mẫu (mcq, numeric, classify, order…), mỗi câu một ý, mỗi phương án sai bắt **một** lỗi hay gặp và phản hồi chỉ ra lỗi đó. Đáp án đúng không dài hơn hẳn phương án sai (`tests/option-balance.test.js`). Bài có `prerequisites` phải có `summary.links` giải thích và ít nhất một câu `kind: 'connect'`.
9. Tiếng Việt: viết tốt nhất có thể theo VIET-STYLE (gọi "con", câu ngắn). Gemini sẽ chỉnh lại sau, nên **đừng** nhét số hay **đậm** vào chỗ không cần. Tiếng Anh tự nhiên: A2 cho lớp 4, B1 cho lớp 8. Không dấu tiếng Việt trong `en`.
10. `version: 1`. Không emoji. Không fetch/import. Widget tên `<id>/<tên>`.
11. An toàn: thí nghiệm gợi ý ở nhà chỉ dùng vật an toàn, ghi "làm cùng bố mẹ" khi có nước nóng, lửa, giấm.

## 3. Kiểm trước khi báo xong (bắt buộc)

```bash
node --test tests/lessons.test.js tests/visual-first.test.js tests/option-balance.test.js tests/guard.test.js
node tools/render-figures.js <id> both
node tools/render-figures.js <id> vi
```
Các agent khác đang soạn bài song song: test hỏng ở bài **khác** thì bỏ qua, chỉ bài của mình phải xanh. Mở **từng** ảnh PNG trong `scratchpad/renders/` và sửa đến khi: không chữ đè chữ, không tràn khung, số đếm khớp, hình đúng khoa học.

Báo cáo cuối (ngắn, tiếng Việt): tệp đã viết; kết quả test; tên widget và các hàm `model`; **danh sách sự thật để test kiểm** (mỗi hình vẽ bao nhiêu vật/góc bao nhiêu độ/bao nhiêu nguyên tử, các phép tính trong bài); chỗ chưa chắc (thuật ngữ, số liệu SGK). Không commit.

## 4. Nội dung từng bài

### `m4-angles` · Góc nhọn, góc vuông, góc tù, góc bẹt (Toán 4)
- Ý chính: góc có đỉnh và hai cạnh; độ mở của góc đo bằng **độ (°)** bằng thước đo góc. Góc vuông = 90°, góc bẹt = 180°, góc nhọn bé hơn góc vuông, góc tù lớn hơn góc vuông và bé hơn góc bẹt.
- Cách đo: đặt tâm thước trùng đỉnh góc, một cạnh trùng vạch 0°, đọc số ở cạnh kia trên **cùng một vòng số**.
- Ngộ nhận: góc có cạnh dài hơn thì "to hơn"; đọc nhầm vòng số trong/ngoài (ra 120° thay vì 60°); "góc bẹt không phải là góc".
- Hình gợi ý: cái quạt giấy mở dần; kim đồng hồ lúc 3 giờ (90°) và 6 giờ (180°); hai góc cùng 40° nhưng cạnh dài ngắn khác nhau; thước đo góc với hai vòng số.
- Widget: xoay một cạnh của góc bằng nút (+/− 5°, +/− 1°), hiện số độ và tên loại góc; có thước đo góc ảo đặt sẵn. `model`: `kind(deg)` → 'acute'|'right'|'obtuse'|'straight', `read(deg)` → nhãn song ngữ.

### `m4-big-numbers` · Số có nhiều chữ số: hàng và lớp (Toán 4)
- Ý chính: hàng đơn vị, chục, trăm (lớp đơn vị); nghìn, chục nghìn, trăm nghìn (lớp nghìn); triệu, chục triệu, trăm triệu (lớp triệu). 10 đơn vị của một hàng = 1 đơn vị của hàng liền trên. Giá trị của chữ số phụ thuộc vị trí (chữ số 5 trong 352 000 có giá trị 50 000). Đọc số theo từng lớp từ trái sang phải.
- Viết số kiểu SGK: nhóm 3 chữ số cách nhau một khoảng trắng (352 000; 3 002 000).
- Ngộ nhận: viết thiếu chữ số 0 ("ba triệu hai nghìn" viết 32 000); đọc sai số 0 trong lớp ("một trăm linh năm nghìn"); nhầm hàng với lớp.
- Hình: bảng hàng–lớp như 3 ngôi nhà, mỗi nhà 3 phòng; 10 bó trăm nghìn ghép thành 1 triệu.
- Widget: bảng hàng–lớp, bấm +/− từng hàng (có nhớ sang hàng trên), hiện số viết và **cách đọc tiếng Việt** đúng quy tắc (linh/lẻ, mười/mươi, mốt, lăm/năm, tư), cùng cách đọc tiếng Anh. `model`: `readVi(n)`, `readEn(n)`, `digits(n)`, `valueOf(n, place)`. Cách đọc phải đúng với mọi số 0…999 999 999 (test sẽ kiểm nhiều số).

### `s4-water` · Nước: tính chất và sự chuyển thể (Khoa học 4)
- Ý chính: nước trong suốt, không màu, không mùi, không vị; không có hình dạng nhất định (theo hình vật chứa); chảy từ cao xuống thấp và lan ra mọi phía; thấm qua một số vật; hoà tan một số chất (muối, đường) và không hoà tan một số chất (cát, dầu ăn). Ba thể: rắn (nước đá), lỏng, khí (hơi nước). Nóng chảy, đông đặc, bay hơi, ngưng tụ.
- Ngộ nhận: "làn khói trắng trên nồi nước sôi là hơi nước" (hơi nước không nhìn thấy; làn trắng là giọt nước nhỏ đã ngưng tụ); "nước chỉ bay hơi khi sôi" (quần áo phơi vẫn khô); "đường hoà tan là biến mất".
- Vòng tuần hoàn của nước chỉ nhắc một câu cuối bài (bài sau `s4-water-cycle`).
- Hình: cùng một lượng nước trong cốc, chai, đĩa; mũi tên chuyển thể giữa 3 thể; gương lạnh trên nồi nước có giọt đọng.
- Widget: thanh nhiệt độ (bấm nút, không kéo) đổi trạng thái khối nước: dưới 0 °C đá, 0–100 °C lỏng, đun tới 100 °C sôi; một chế độ "hoà tan" cho bé thả muối, đường, cát vào cốc. `model`: `stateAt(tempC)`, `dissolves(substance)`.
- An toàn: không tự đun nước, làm cùng bố mẹ.

### `s4-air` · Không khí quanh ta (Khoa học 4)
- Ý chính: không khí có ở khắp nơi, cả trong chỗ rỗng của vật (úp cốc xuống nước thì nước không vào đầy; thả hòn gạch, cục đất vào nước thấy bọt khí). Không khí trong suốt, không màu, không mùi, không vị, không có hình dạng nhất định, có thể bị nén lại và giãn ra (bơm xe, bóng bay, xi lanh). Thành phần chính: nhiều nhất là khí nitrogen, sau đó là khí oxygen; còn có khí carbon dioxide, hơi nước, bụi. Khí oxygen cần cho sự cháy và sự thở.
- Tên khí: dùng cách viết của SGK mới (khí oxygen, khí nitrogen, khí carbon dioxide) và **ghi vào báo cáo là cần kiểm**. Tỉ lệ: chỉ nói "khoảng 4/5 là nitrogen, khoảng 1/5 là oxygen" (khớp với bài phân số), hình tròn chia 5 phần.
- Ngộ nhận: "cốc rỗng là không có gì"; "không nhìn thấy thì không có"; "khí trong không khí nhiều nhất là oxygen".
- Hình: cốc úp xuống chậu nước (có giấy khô dính đáy cốc vẫn khô); hình tròn 5 phần; nến úp cốc tắt dần.
- Widget: xi lanh bịt đầu, bấm "nén"/"thả" thấy các hạt khí sát lại và giãn ra (số hạt giữ nguyên, chỉ đổi khoảng cách); chế độ úp cốc xuống nước. `model`: `compress(volume)` trả về khoảng cách hạt, `particleCount` không đổi.
- An toàn: thí nghiệm nến chỉ làm cùng bố mẹ.

### `m8-polynomials` · Đơn thức và đa thức (Toán 8)
- Ý chính: đơn thức (nhiều biến), đơn thức thu gọn, hệ số, phần biến, bậc của đơn thức; đơn thức đồng dạng và cộng trừ đơn thức đồng dạng; đa thức, hạng tử, thu gọn đa thức, bậc của đa thức (bậc của hạng tử bậc cao nhất trong dạng thu gọn); tính giá trị đa thức.
- Ngộ nhận: 2x + 3y = 5xy (cộng hai hạng tử không đồng dạng); x²y và xy² là đồng dạng; bậc của đa thức = tổng bậc các hạng tử; quên thu gọn trước khi tìm bậc.
- Hình: thẻ đại số (hình vuông cạnh x là x², hình chữ nhật x×y là xy, hình vuông y²); "gom cùng loại" như gom tiền cùng mệnh giá. Kích thước hình đúng tỉ lệ x, y đã chọn.
- Widget: bàn thẻ đại số; bấm thêm/bớt thẻ x², xy, y², x, y, 1 (có thẻ âm), bấm "thu gọn" để gom đồng dạng; hiện đa thức, bậc, giá trị tại x, y chọn bằng nút. `model`: `normalize(terms)`, `degree(terms)`, `evaluate(terms, x, y)`, `format(terms)`.

### `m8-identities` · Hằng đẳng thức: bình phương và hiệu hai bình phương (Toán 8)
- Tiền đề: `m8-polynomials` (cần `summary.links` và một câu `kind: 'connect'`).
- Ý chính: (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; a² − b² = (a + b)(a − b). Chứng minh bằng diện tích và bằng nhân đa thức. Dùng để tính nhẩm (101², 99², 49 · 51) và để khai triển hoặc viết gọn.
- Ngộ nhận: (a + b)² = a² + b² (quên 2ab); (a − b)² = a² − b²; dấu của 2ab trong (a − b)².
- Hình: hình vuông cạnh a + b chia 4 mảnh (a², ab, ab, b²) vẽ đúng tỉ lệ; cắt ghép hình cho a² − b²; tính nhẩm 101² = 10 000 + 200 + 1.
- Widget: hình vuông cạnh a + b với a, b đổi bằng nút; hiện diện tích từng mảnh và tổng; chế độ (a − b)² và a² − b². `model`: `squareParts(a, b)`, `check(a, b)` trả về hai vế, `mentalSquare(n)`.

### `c8-reactions` · Biến đổi vật lí và phản ứng hoá học (KHTN 8)
- Liên quan lớp 7: `c7-atom`, `c7-molecules` (`related`, không phải tiền đề).
- Ý chính: biến đổi vật lí giữ nguyên chất (nước đá tan, cắt giấy, hoà tan muối); biến đổi hoá học tạo chất mới (đốt giấy, sắt gỉ, trứng chín). Phản ứng hoá học: chất tham gia → sản phẩm; trong phản ứng **liên kết giữa các nguyên tử thay đổi**, số nguyên tử mỗi loại giữ nguyên. Dấu hiệu: đổi màu, sinh khí, kết tủa, toả nhiệt hoặc phát sáng. Phản ứng toả nhiệt, thu nhiệt **(cần kiểm SGK để ở bài này hay bài sau)**.
- Ngộ nhận: "đường tan trong nước là phản ứng vì đường biến mất"; "nước bay hơi tạo ra chất mới"; "trong phản ứng nguyên tử bị mất đi"; "có sủi bọt là chắc chắn phản ứng" (nước sôi cũng sủi).
- Hình: mô hình quả cầu 2H₂ + O₂ → 2H₂O với đúng 4 nguyên tử H và 2 nguyên tử O ở cả hai vế; hai cột vật lí/hoá học.
- Widget: chế độ 1 phân loại biến đổi (thẻ tình huống); chế độ 2 "tháo – lắp" phân tử: bé bấm tách liên kết và ghép lại, bộ đếm nguyên tử hai vế luôn bằng nhau. `model`: `countAtoms(side)`, `isChemical(changeId)`.
- An toàn: chỉ gợi ý giấm + muối nở (baking soda) cùng bố mẹ.

### `p8-density` · Khối lượng riêng (KHTN 8)
- Ý chính: khối lượng riêng D = m / V, đơn vị kg/m³ (và g/cm³, 1 g/cm³ = 1000 kg/m³). Cùng một chất thì D như nhau dù vật to hay nhỏ; chất khác nhau thì D khác nhau. Đo D: cân khối lượng, đo thể tích bằng bình chia độ (vật rắn không thấm: thể tích nước dâng lên).
- Số liệu: nước 1000 kg/m³; sắt 7800 kg/m³; nhôm 2700 kg/m³; dầu ăn khoảng 800 kg/m³ — **đối chiếu bảng trong SGK KHTN 8 và ghi vào báo cáo nếu khác**.
- Ngộ nhận: "vật to hơn thì khối lượng riêng lớn hơn"; "cắt đôi thanh sắt thì khối lượng riêng giảm một nửa"; nhầm khối lượng với khối lượng riêng; đổi đơn vị sai.
- Hình: ba khối cùng thể tích khác chất trên cân; thanh sắt cắt đôi: m và V đều giảm một nửa, D giữ nguyên; bình chia độ trước/sau khi thả vật.
- Widget: chọn vật (bấm), đặt lên cân và thả vào bình chia độ, đọc m và V, tính D, so với bảng để đoán chất. `model`: `density(m, V)`, `toGcm3(kgm3)`, `guess(D)`.
