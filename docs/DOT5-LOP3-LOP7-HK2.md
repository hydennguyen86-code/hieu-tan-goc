# Đợt 5: học kỳ 2 lớp 3 và lớp 7, đặc tả giao việc (Opus, 05/12/2026)

Nhánh: `lop3-lop7-hk2` (tách từ `lop5-lop9-dot4`). Đây là bài cho **hai bé của chủ app** (lớp 3 và lớp 7), học kỳ 2 bắt đầu giữa tháng 1/2027. Lịch tháng ở `docs/THI-THU-HK2.md`.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống `docs/DOT1-LOP4-LOP8.md` §1–§3 và các bổ sung ở `docs/DOT2-LOP4-LOP8.md` §1. Đọc cả hai trước. Phần dưới chỉ ghi những điều mới.

Dòng manifest, khoá học và tệp giữ chỗ đã có. Agent **thay toàn bộ** 2 tệp giữ chỗ của bài mình (`lessons/<id>/lesson.js`, `lessons/<id>/widgets.js`), không tạo hay sửa tệp nào khác.

## 1. Bổ sung cho đợt này

1. **Hai mức tuổi:**
   - **Lớp 3** (8 tuổi): mức chữ ít nhất của app. Câu rất ngắn, hình là chính. Chữ trong hình cỡ ≥ 22 trong khung 400 (tuyệt đối ≥ 18). Tiếng Anh mức A1–A2.
   - **Lớp 7** (12 tuổi): như các bài lớp 7 hiện có. Chữ trong hình ≥ 16. Tiếng Anh B1.
2. **Bài mẫu đọc trước:**
   - Kiểu hình và widget: `lessons/m3-mul-div/`, `lessons/p7-friction/`.
   - Lớp 3: `lessons/m3-mul-div/`, `lessons/m3-perimeter-area/`, `lessons/s3-plant-parts/`, `lessons/s3-day-night/`. Lớp 4 gần nhất: `lessons/m4-big-numbers/` (đọc số tiếng Việt `readVi`, chép được), `lessons/s4-water/`.
   - Lớp 7 Toán: `lessons/m7-rational/`, `lessons/m7-angles/`, `lessons/m7-parallel/`, và `lessons/m8-polynomials/` (thẻ đại số).
   - Lớp 7 Sinh: `lessons/b7-photosynthesis/`, `lessons/b7-responses/`.
   - Được **chép** hàm vẽ hay hàm thuần sang tệp của mình. **Không gọi** sang bài khác lúc chạy, **không sửa** tệp bài khác.
3. **Nguồn kiến thức:**
   - **Toán 7 tập hai** (Kết nối tri thức), bản OCR mỗi trang PDF một tệp: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/t7b/NNN.txt`. Trang PDF = trang sách + 1. **Đọc hết các trang của bài mình** (ghi ở mục bài): thuật ngữ, định nghĩa trong khung vàng, cách viết, ví dụ.
   - **KHTN 7**: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/k7/NNN.txt` (trang PDF).
   - OCR có lỗi chữ nhỏ (ví dụ "biển" là "biến"). Gặp chỗ khó đọc thì mở ảnh trang ở `.../scratchpad/books/ocr/t7b/p-NNN.png` hoặc `.../ocr/k7/p-NNN.png` để xem.
   - **Lớp 3: không có SGK Việt Nam trong máy.** Chủ app muốn lớp 3 dựa vào sách Mỹ: CK-12 Science for Utah SEEd. Ba tệp chữ:
     - `.../scratchpad/books/txt/3rdGrade.txt`: thời tiết, khí hậu, vòng đời, đặc điểm, lực.
     - `.../scratchpad/books/txt/4thGrade.txt`: cấu tạo trong và ngoài của sinh vật.
     - `.../scratchpad/books/txt/5thGrade.txt`: thức ăn, năng lượng.
     - Đường dẫn đầy đủ: thay `...` bằng `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721`.
     - Lấy kiến thức đúng và cách giải thích dễ hiểu từ đó; không chép nguyên văn (giấy phép CC BY-NC).
     - Chủ đề vẫn theo TNXH 3 Việt Nam ở mục bài. Thuật ngữ tiếng Việt dùng cách nói quen ở trường tiểu học Việt Nam.
     - Toán 3 không có sách Mỹ trong máy: viết theo chương trình Toán 3 Việt Nam. Hình có thể dùng khối đếm kiểu sách Mỹ (khối nghìn, tấm trăm, thanh chục, khối đơn vị).
4. **Viết số:** nhóm nghìn bằng khoảng trắng như cả app: 5 327; 10 000. Số thập phân trong `vi` dùng dấu phẩy, trong `en` dùng dấu chấm. Phân số viết a/b. Tỉ số viết a : b.
5. **Bài có tiền đề** (`m7-proportional` cần `m7-proportion`; `m3-ops-10000` cần `m3-numbers-10000`): phải có `summary.links` giải thích nối với bài trước và ít nhất một câu `kind: 'connect'`.
6. **Widget có ngẫu nhiên** (xác suất): dùng bộ sinh số giả ngẫu nhiên có seed, viết trong `model`, để test lặp lại được. Không dùng `Math.random` trực tiếp trong `model`.
7. **Sinh sản (`b7-reproduction`):** chỉ nói về thực vật và động vật như SGK. Không có hình hay chữ về sinh sản ở người.
8. **An toàn:** dao kéo khi giâm cành, nước nóng, nhai kĩ khi ăn đều cần khối `{ type: 'callout', kind: 'warning' }` ở bước 3. Lời khuyên sức khoẻ chỉ ở mức chung (ăn chín uống sôi, rửa tay, nhai kĩ), không lời khuyên y tế cụ thể.

## 2. Nội dung từng bài

### `m7-proportion` · Tỉ lệ thức và dãy tỉ số bằng nhau (Toán 7 Bài 20–21, OCR t7b 005–011)
- **Ý chính** (đối chiếu khung vàng SGK):
  - Tỉ lệ thức là đẳng thức của hai tỉ số a/b = c/d (viết cả a : b = c : d). Có ngoại tỉ và trung tỉ.
  - Tính chất: a/b = c/d thì a·d = b·c. Từ một đẳng thức tích lập được 4 tỉ lệ thức.
  - Tìm số hạng chưa biết.
  - Dãy tỉ số bằng nhau: a/b = c/d = (a + c)/(b + d) = (a − c)/(b − d) (mẫu khác 0). Mở rộng cho ba tỉ số.
  - Bài toán chia một số thành các phần tỉ lệ với 3 : 5, hoặc với 2, 3, 4.
- **Ngộ nhận:**
  - (a + c)/(b + d) = a/b + c/d.
  - Nhầm ngoại tỉ với trung tỉ.
  - Tìm x trong x/4 = 6/8 bằng cách trừ.
  - "Chia theo tỉ lệ 3 : 5 thì phần nhỏ là 3."
- **Hình:**
  - Pha nước chanh: 2 thìa đường với 3 cốc nước bằng 4 thìa với 6 cốc. Vẽ đúng số thìa, số cốc.
  - Hai thanh chia phần đúng tỉ lệ (sơ đồ đoạn thẳng như SGK).
  - Phép nhân chéo a·d = b·c có mũi tên.
  - Chia 120 quyển vở theo 3 : 5: 8 phần bằng nhau, mỗi phần 15.
- **Widget:** "chia theo tỉ lệ". Bé chọn tổng và tỉ lệ (2 đến 3 số) bằng nút; thanh chia thành các phần bằng nhau, tô màu từng người, hiện giá trị một phần và từng phần.
  - Có chế độ "kiểm tỉ lệ thức": nhập bốn số, xem hai tích chéo có bằng nhau không.
  - `model`:
    - `isProportion(a, b, c, d)`.
    - `solveX(pos, a, b, c)`: tìm số hạng chưa biết ở vị trí pos.
    - `fromProduct(a, b, c, d)`: 4 tỉ lệ thức.
    - `split(total, ratios)`: trả về các phần, hoặc null nếu không chia hết.
    - `equalRatioSum(pairs)`.
  - Dùng số nguyên hoặc phân số chính xác.

### `m7-proportional` · Đại lượng tỉ lệ thuận và tỉ lệ nghịch (Toán 7 Bài 22–23, OCR t7b 012–019)
- **Tiền đề:** `m7-proportion`.
- **Ý chính:**
  - y tỉ lệ thuận với x theo hệ số tỉ lệ k: y = kx (k ≠ 0). Khi đó x tỉ lệ thuận với y theo hệ số 1/k. Tỉ số hai giá trị tương ứng y/x luôn bằng k. Tỉ số hai giá trị bất kì của x bằng tỉ số hai giá trị tương ứng của y.
  - y tỉ lệ nghịch với x theo hệ số tỉ lệ a: y = a/x hay xy = a (a ≠ 0). Tích hai giá trị tương ứng luôn bằng a. Tỉ số hai giá trị của x bằng **nghịch đảo** tỉ số hai giá trị tương ứng của y.
  - Bài toán thực tế: mua vở (số vở và tiền), công nhân và số ngày, vận tốc và thời gian trên cùng quãng đường.
- **Ngộ nhận:**
  - "Cùng tăng là tỉ lệ thuận" (tuổi và chiều cao).
  - "Một tăng một giảm là tỉ lệ nghịch" (y = 10 − x không phải).
  - Nhầm hệ số tỉ lệ khi đổi vai x, y.
  - Dùng quy tắc tỉ lệ thuận cho bài tỉ lệ nghịch (4 người làm 6 ngày thì 8 người làm 12 ngày).
- **Hình:**
  - Bảng giá trị hai dòng có mũi tên ×2, ×3 cùng chiều (thuận) và ngược chiều (nghịch).
  - Các hình chữ nhật cùng diện tích 12 ô (1×12, 2×6, 3×4) vẽ đúng tỉ lệ cho tỉ lệ nghịch.
  - Vở và tiền: cột cao tỉ lệ.
  - Công nhân và ngày làm.
- **Widget:** "bảng giá trị". Bé chọn kiểu (thuận hay nghịch), hệ số k hoặc a, rồi bấm các giá trị x. Bảng và hình (cột cho thuận, hình chữ nhật cho nghịch) cập nhật, hiện y/x hoặc x·y.
  - Có chế độ "đoán": cho một bảng, bé chọn thuận, nghịch hay không phải.
  - `model`:
    - `directY(k, x)`, `inverseY(a, x)`.
    - `classify(pairs)` trả về `'direct'|'inverse'|'neither'`.
    - `coefficient(pairs, kind)`.
    - `solveDirect(x1, y1, x2)`, `solveInverse(x1, y1, x2)`.

### `m7-polynomial` · Biểu thức đại số và đa thức một biến (Toán 7 Bài 24–25, OCR t7b 023–031)
- **Ý chính:**
  - Biểu thức số và biểu thức đại số (có chữ, gọi là biến). Tính giá trị biểu thức đại số tại giá trị cho trước.
  - Đa thức một biến: tổng các đơn thức của cùng một biến. Thu gọn, sắp xếp theo luỹ thừa giảm dần (hoặc tăng dần).
  - Bậc của đa thức (sau khi thu gọn), hệ số cao nhất, hệ số tự do.
  - Nghiệm của đa thức: x = a là nghiệm nếu P(a) = 0.
  - Dùng đúng thuật ngữ trong khung vàng SGK.
- **Ngộ nhận:**
  - 2x + 3x² = 5x³.
  - Tìm bậc khi chưa thu gọn (x³ + 2x − x³ có bậc 1, không phải 3).
  - "Hệ số tự do là bậc."
  - "Nghiệm là giá trị của đa thức."
  - Thay số âm quên ngoặc: x = −2 thì x² viết thành −2² = −4.
- **Hình:**
  - Thẻ đại số một biến (x², x, 1, thẻ âm màu khác) vẽ đúng tỉ lệ với x chọn sẵn.
  - Gom thẻ cùng loại để thu gọn.
  - Cân bằng hoặc bảng thay số để tìm nghiệm.
  - Hình chữ nhật có chiều dài, chiều rộng chứa chữ để lập biểu thức diện tích, chu vi.
- **Widget:** bàn thẻ một biến. Bé bấm thêm hay bớt thẻ x³, x², x, 1 (có thẻ âm), bấm "thu gọn" và "sắp xếp".
  - Hiện đa thức, bậc, hệ số cao nhất, hệ số tự do.
  - Có chế độ thay x bằng số (nút, có số âm) để tính P(a) và thử tìm nghiệm.
  - `model`:
    - `normalize(terms)`, `sortDesc(terms)`.
    - `degree(terms)`, `leading(terms)`, `constant(terms)`.
    - `evaluate(terms, x)`, `isRoot(terms, a)`.
    - `formatVi(terms)` và `formatEn(terms)`.

### `m7-probability` · Biến cố và xác suất của biến cố (Toán 7 Bài 29–30, OCR t7b 048–056)
- **Ý chính** (theo SGK):
  - Biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên.
  - Xác suất của biến cố là số từ 0 đến 1 đo khả năng xảy ra. Biến cố chắc chắn có xác suất 1, biến cố không thể có xác suất 0.
  - Trong các trò chơi có các kết quả **đồng khả năng** (gieo xúc xắc cân đối, rút thẻ giống nhau, vòng quay chia đều), xác suất của một kết quả bằng 1/số kết quả. Dùng đúng cách SGK tính và phát biểu, kể cả việc SGK có dùng "số kết quả thuận lợi" hay không.
- **Ngộ nhận:**
  - "Gieo 5 lần chưa ra mặt 6 thì lần sau chắc ra mặt 6."
  - "Xác suất bằng 1/2 nghĩa là gieo 2 lần chắc có 1 lần."
  - "Có thể xảy ra nhưng hiếm là biến cố không thể."
  - Xác suất lớn hơn 1.
- **Hình:**
  - Xúc xắc 6 mặt có đủ chấm đúng.
  - Túi 3 bi đỏ, 2 bi xanh (đúng số).
  - Vòng quay chia 4 phần bằng nhau, góc đúng.
  - Thang xác suất từ 0 đến 1 đặt ba loại biến cố.
- **Widget:** "túi bi và vòng quay". Bé chọn số bi mỗi màu (tổng ≤ 10), bấm "rút 1 lần" hoặc "rút 20 lần" để thấy tần số dần gần xác suất.
  - Có chế độ phân loại biến cố.
  - Bộ sinh số có seed để test lặp lại được.
  - `model`:
    - `kind(outcomes, event)` trả về `'certain'|'impossible'|'random'`.
    - `probability(favourable, total)` trả về phân số tối giản.
    - `rng(seed)`, `draw(bag, rng)`, `simulate(bag, n, seed)`.

### `m7-triangle-sides` · Quan hệ giữa góc và cạnh, ba cạnh của một tam giác (Toán 7 Bài 31–33, OCR t7b 060–072)
- **Ý chính:**
  - Trong một tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn, và ngược lại (Bài 31).
  - Đường vuông góc ngắn hơn mọi đường xiên (Bài 32): chỉ một thẻ ý chính và một câu hỏi.
  - Bất đẳng thức tam giác: mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia (Bài 33).
  - Kiểm tra ba độ dài có lập được tam giác không: chỉ cần cạnh lớn nhất nhỏ hơn tổng hai cạnh kia.
- **Ngộ nhận:**
  - "Ba que bất kì đều ghép được tam giác" (1, 2, 4; và 2, 3, 5 thì "dẹt").
  - "Chỉ cần kiểm một cạnh bất kì."
  - "Cạnh lớn đối diện góc nhỏ."
  - "Góc lớn nhất luôn là góc vuông."
- **Hình:**
  - Ba que tính 3, 4, 5 và 2, 3, 6 vẽ đúng tỉ lệ. Trường hợp không ghép được thì hai que không chạm nhau.
  - Compa vẽ hai cung.
  - Tam giác có cạnh lớn nhất và góc lớn nhất tô cùng màu.
  - Đường vuông góc và các đường xiên từ một điểm.
- **Widget:** "ghép ba que". Bé chỉnh độ dài 3 que (1–12) bằng nút; ghép được thì vẽ tam giác đúng tỉ lệ (toạ độ tính từ ba cạnh). Tô cạnh lớn nhất và góc đối diện cùng màu, hiện số đo góc làm tròn.
  - Không ghép được thì cho thấy hai que không chạm nhau, hoặc nằm thẳng hàng khi tổng bằng nhau.
  - `model`:
    - `canForm(a, b, c)`.
    - `coords(a, b, c)`.
    - `angles(a, b, c)` theo định lí côsin, chỉ dùng bên trong để vẽ; không dạy định lí này.
    - `largestOpposite(a, b, c)`.
    - `range(b, c)` trả về `[|b − c|, b + c]` (không kể hai đầu).

### `b7-growth` · Sinh trưởng và phát triển ở sinh vật (KHTN 7 Bài 36–37, OCR k7 149–156)
- **Ý chính** (dùng đúng định nghĩa SGK):
  - Sinh trưởng là sự tăng kích thước và khối lượng. Phát triển gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái cơ quan. Hai quá trình liên quan với nhau.
  - Mô phân sinh ở thực vật (đỉnh, bên; SGK có thể có thêm lóng) và vai trò của nó.
  - Các giai đoạn phát triển ở động vật, ví dụ vòng đời ếch, bướm; người.
  - Yếu tố ảnh hưởng: nhiệt độ, ánh sáng, nước, chất dinh dưỡng.
  - Ứng dụng trong trồng trọt và chăn nuôi (Bài 37).
- **Ngộ nhận:**
  - "Sinh trưởng và phát triển là một."
  - "Cây lớn đều ở mọi chỗ" (chỉ lớn ở mô phân sinh).
  - "Con non luôn giống con trưởng thành" (sâu và bướm).
  - "Càng nhiều nước, phân, ánh sáng thì càng tốt" (có giới hạn).
- **Hình:**
  - Cây đậu theo ngày, chiều cao tăng dần (số minh hoạ).
  - Vòng đời bướm: trứng, sâu, nhộng, bướm, đúng thứ tự, mũi tên vòng.
  - Ngọn cây và mô phân sinh đỉnh.
  - Hai chậu cây khác nhiệt độ hoặc ánh sáng.
- **Widget:** "vườn ươm". Bé chỉnh nhiệt độ, nước, ánh sáng (mỗi cái ba mức) và bấm "qua 1 tuần" vài lần; cây cao nhanh, chậm hoặc héo theo quy luật định tính, có mức tối ưu.
  - Có chế độ xếp vòng đời.
  - `model`:
    - `growth(conditions)` trả về mức tăng tương đối, cao nhất ở mức vừa phải.
    - `lifeCycle(animal)`.
    - `isOrdered(stages)`.

### `b7-reproduction` · Sinh sản ở sinh vật (KHTN 7 Bài 39–41, OCR k7 159–175)
- **Ý chính** (dùng đúng SGK):
  - Sinh sản vô tính là không có sự kết hợp giao tử đực và cái, nên con giống hệt mẹ.
    - Ở thực vật: sinh sản sinh dưỡng (thân, lá, rễ: củ khoai tây, lá bỏng…) và giâm, chiết, ghép, nuôi cấy mô.
    - Ở động vật: phân đôi, nảy chồi, mọc lại (tái sinh) như SGK.
  - Sinh sản hữu tính là có kết hợp giao tử đực và cái (thụ tinh), con mang đặc điểm của cả bố và mẹ.
    - Hoa: nhị, nhuỵ, thụ phấn, thụ tinh, hạt và quả.
    - Động vật: thụ tinh ngoài và thụ tinh trong, đẻ trứng và đẻ con (ở mức SGK).
  - Yếu tố ảnh hưởng và điều khiển sinh sản ở sinh vật (Bài 41), có ứng dụng.
  - **Không** có nội dung sinh sản ở người.
- **Ngộ nhận:**
  - "Cây nào cũng mọc từ hạt."
  - "Con sinh ra từ giâm cành khác cây mẹ."
  - "Hoa chỉ để làm đẹp."
  - "Sinh sản vô tính chỉ có ở thực vật."
- **Hình:**
  - Củ khoai tây mọc mầm; lá bỏng mọc cây con ở mép lá.
  - Giâm cành rau muống hoặc sắn; chiết cành.
  - Hoa cắt dọc có nhị, nhuỵ, bầu nhuỵ; ong mang phấn.
  - Sơ đồ vô tính (một mẹ, con giống hệt) và hữu tính (bố + mẹ, con mang đặc điểm cả hai).
- **Widget:** "nhân giống cây". Bé chọn cây và cách nhân giống (giâm, chiết, ghép, gieo hạt, nuôi cấy mô), rồi xem cây con giống hệt mẹ hay mang đặc điểm cả bố và mẹ.
  - Có chế độ ghép bộ phận của hoa với chức năng.
  - `model`:
    - `isAsexual(method)`.
    - `offspring(method)` trả về `'same'|'mixed'`.
    - `suits(plant, method)`.
    - `flowerPart(id)` trả về chức năng.
- **An toàn:** dao kéo khi giâm, chiết cành phải có người lớn.

### `m3-numbers-10000` · Các số đến 10 000 (Toán 3)
- **Ý chính:**
  - Hàng nghìn, trăm, chục, đơn vị. 10 đơn vị = 1 chục; 10 chục = 1 trăm; 10 trăm = 1 nghìn; 10 nghìn = 10 000 (mười nghìn).
  - Đọc, viết số có bốn chữ số, ví dụ 5 327 đọc là "năm nghìn ba trăm hai mươi bảy". Đúng các quy tắc linh (lẻ), mười, mươi, mốt, lăm, tư.
  - Viết số thành tổng: 5 327 = 5 000 + 300 + 20 + 7.
  - So sánh: số nào nhiều chữ số hơn thì lớn hơn; cùng số chữ số thì so từ hàng nghìn.
  - Làm tròn số đến hàng chục, hàng trăm (Toán 3 mới có).
  - Số La Mã không thuộc bài này.
- **Ngộ nhận:**
  - Viết "hai nghìn không trăm linh năm" thành 205 hoặc 20005.
  - "5 099 lớn hơn 5 100 vì có nhiều số 9."
  - Đọc 1 015 là "một nghìn mười lăm" (thiếu "không trăm").
  - Làm tròn 4 350 đến hàng trăm ra 4 300.
- **Hình:**
  - Khối đếm: khối nghìn (lập phương 10×10×10), tấm trăm, thanh chục, khối đơn vị, vẽ đúng số khối.
  - Bảng hàng như ngôi nhà 4 phòng.
  - Tia số từ 0 đến 10 000 có vạch nghìn; tia số làm tròn 4 350 nằm giữa 4 300 và 4 400.
- **Widget:** "khối đếm". Bé bấm +/− từng hàng, có đổi 10 khối nhỏ thành 1 khối lớn và ngược lại; hiện số, cách đọc tiếng Việt và tiếng Anh, dạng tổng.
  - Có chế độ "làm tròn" trên tia số.
  - `model`:
    - `readVi(n)` và `readEn(n)`, đúng với mọi n từ 0 đến 10 000. Được chép từ `m4-big-numbers`.
    - `expand(n)`.
    - `compare(a, b)`.
    - `round(n, to)`, với to là 10 hoặc 100. Làm tròn số 5 lên như SGK; ghi vào báo cáo nếu không chắc.
    - `digits(n)`.

### `m3-ops-10000` · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Toán 3)
- **Tiền đề:** `m3-numbers-10000`.
- **Ý chính:**
  - Đặt tính rồi tính: cộng, trừ có nhớ trong phạm vi 10 000, thẳng hàng từ phải sang trái.
  - Nhân số có bốn chữ số với số có một chữ số (có nhớ).
  - Chia số có bốn chữ số cho số có một chữ số, chia hết và có dư (số dư bé hơn số chia).
  - Thử lại: phép trừ bằng phép cộng, phép chia bằng phép nhân.
  - Tính nhẩm số tròn nghìn: 3 000 + 4 000, 8 000 : 2.
- **Ngộ nhận:**
  - Quên nhớ.
  - Đặt tính lệch hàng (cộng 2 345 + 52 viết 52 dưới 23).
  - Trừ ngược chữ số (3 − 7 viết 4).
  - Chia quên chữ số 0 ở thương (2 416 : 4 = 604, viết 64).
  - Số dư lớn hơn số chia.
- **Hình:**
  - Phép tính cột có từng hàng tô màu như bảng hàng; chữ số nhớ nhỏ ở trên.
  - Khối đếm đổi 10 thanh chục thành 1 tấm trăm.
  - Chia kẹo vào đĩa: đúng số kẹo, số đĩa, số dư.
- **Widget:** "máy đặt tính". Bé chọn phép tính và các số bằng nút, bấm "bước tiếp" để đi từng cột từ phải sang trái, thấy chữ số nhớ hoặc mượn. Phép chia đi từ trái sang phải với từng lần chia.
  - `model`:
    - `addSteps(a, b)`, `subSteps(a, b)`, `mulSteps(a, d)`, `divSteps(a, d)`: mỗi hàm trả về các bước và kết quả.
    - `check(op, a, b, result)`.
  - Đúng với mọi phép tính trong phạm vi 10 000.

### `s3-animal-parts` · Bộ phận của động vật (TNXH 3; nguồn CK-12 lớp 4, phần cấu tạo sinh vật)
- **Ý chính:**
  - Cơ thể động vật thường gồm đầu, mình và cơ quan di chuyển (chân, cánh, vây).
  - Lớp bao phủ cơ thể: lông mao (mèo, chó), lông vũ (gà, chim), vảy (cá, rắn), mai hoặc vỏ cứng (rùa, cua), da trần (ếch).
  - Mỗi bộ phận có chức năng: di chuyển, bảo vệ, giữ ấm. Có thể phân loại con vật theo lớp bao phủ hoặc cách di chuyển.
  - Lấy ý "cấu tạo giúp sinh vật sống sót" từ CK-12 lớp 4.
- **Ngộ nhận:**
  - "Con vật nào cũng có chân."
  - "Cá voi, cá heo là cá vì sống dưới nước." Chỉ nhắc nhẹ, không đi sâu.
  - "Rắn không có lớp bao phủ."
  - "Gà có cánh nên bay giỏi như chim én."
- **Hình:** cá (vây, vảy), chim (cánh, lông vũ, mỏ), mèo (bốn chân, lông mao), ếch (da trần, chân có màng), rùa (mai). Nhãn chỉ đúng chỗ, vẽ đơn giản và thân thiện.
- **Widget:** "phân loại con vật". Bé bấm từng con vật để xem lớp bao phủ và cơ quan di chuyển, rồi xếp con vật vào nhóm (lông mao, lông vũ, vảy, da trần, mai). Có thể chọn cách xếp theo "di chuyển".
  - `model`:
    - `covering(animal)`.
    - `moves(animal)` trả về danh sách.
    - `group(animals, by)`.

### `s3-digestion` · Cơ quan tiêu hoá (TNXH 3; nguồn CK-12 lớp 4–5)
- **Ý chính:**
  - Các bộ phận theo đường đi của thức ăn: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn. Theo chương trình TNXH 3 có thể thêm tuyến tiêu hoá (tuyến nước bọt, gan, tuỵ); không chắc thì ghi vào báo cáo.
  - Chức năng: biến đổi thức ăn thành chất bổ dưỡng nuôi cơ thể và thải cặn bã.
  - Giữ vệ sinh cơ quan tiêu hoá: ăn chín uống sôi, rửa tay trước khi ăn, nhai kĩ, ăn đủ bữa, không chạy nhảy ngay sau khi ăn, uống đủ nước.
- **Ngộ nhận:**
  - "Thức ăn xuống thẳng bụng."
  - "Dạ dày nằm ở rốn."
  - "Ăn càng nhanh càng tốt."
  - "Ruột già dài hơn ruột non." Ruột non dài hơn; chỉ nói định tính, không đưa số đo.
- **Hình:**
  - Hình người đơn giản có ống tiêu hoá **đúng vị trí và thứ tự**, mũi tên đường đi thức ăn.
  - Miếng cơm đi qua từng chặng.
  - Bàn ăn với thói quen tốt và chưa tốt.
- **Widget:** "chuyến đi của miếng cơm". Bé bấm "đi tiếp", miếng cơm đi qua từng bộ phận và hiện việc xảy ra ở đó.
  - Có chế độ "thói quen tốt hay chưa tốt": phân loại thẻ.
  - `model`:
    - `PATH`.
    - `next(part)`.
    - `isOrdered(parts)`.
    - `healthy(habit)`.

### `s3-climate-zones` · Trái Đất và các đới khí hậu (TNXH 3; nguồn CK-12 lớp 3, mục 3.1.2 Climate Patterns)
- **Ý chính:**
  - Trái Đất có dạng hình cầu; quả địa cầu là mô hình thu nhỏ của Trái Đất. Có đường xích đạo, bán cầu Bắc, bán cầu Nam.
  - Trên Trái Đất có 5 đới khí hậu: 1 đới nóng (nhiệt đới) ở giữa, 2 đới ôn hoà (ôn đới), 2 đới lạnh (hàn đới) ở hai cực.
  - Càng gần xích đạo càng nóng, càng gần hai cực càng lạnh.
  - Việt Nam nằm trong đới nóng.
  - Mỗi đới có động vật, thực vật quen thuộc. Gấu trắng ở Bắc Cực, chim cánh cụt ở Nam Cực; **không** vẽ chung hai con này một chỗ.
  - Dùng tên đới mà TNXH 3 dùng. Không chắc thì ghi vào báo cáo.
- **Ngộ nhận:**
  - "Hai cực nóng vì gần Mặt Trời."
  - "Chỉ có 3 đới."
  - "Gấu trắng và chim cánh cụt sống cùng nhau."
  - "Việt Nam ở đới lạnh vì có mùa đông."
- **Hình:**
  - Quả địa cầu tô 5 dải màu đối xứng qua xích đạo, đúng thứ tự lạnh, ôn hoà, nóng, ôn hoà, lạnh.
  - Ánh nắng chiếu thẳng ở xích đạo và chiếu xiên ở cực (cùng một chùm tia trải trên diện tích lớn hơn).
  - Con vật và cây ở từng đới.
  - Vị trí Việt Nam.
- **Widget:** "quả địa cầu". Bé bấm từng đới để thấy tên, nóng hay lạnh, và vài con vật, cây của đới đó. Có chế độ "đặt con vật về nhà" và chế độ tìm Việt Nam.
  - `model`:
    - `zoneOf(latitude)`: ranh giới ±23,5° và ±66,5°, chỉ dùng bên trong, không dạy số.
    - `ZONES` (5 đới).
    - `home(animal)`.
    - `isSymmetric()`.

## 3. Kiểm trước khi báo xong

Như `docs/DOT1-LOP4-LOP8.md` §3. Thêm:

```bash
node --test tests/lessons.test.js tests/visual-first.test.js tests/option-balance.test.js tests/guard.test.js tests/courses.test.js
node tools/render-figures.js <id> both
node tools/render-figures.js <id> vi
```

Mở **từng** ảnh trong `scratchpad/renders/` và tự xem.

Báo cáo cuối liệt kê:
- danh sách sự thật để test kiểm;
- chỗ chưa chắc khớp SGK. Lớp 7: ghi trang OCR đã đọc. Lớp 3: ghi phần CK-12 đã dùng.

Không commit.
