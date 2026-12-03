# Đợt 2 lớp 4 và lớp 8: đặc tả giao việc (Opus, 03/12/2026)

Nhánh: `lop4-lop8-dot2`. Kế hoạch cả năm ở `docs/CURRICULUM.md` §5.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống hệt `docs/DOT1-LOP4-LOP8.md` §1–§3. Đọc file đó trước. Phần dưới chỉ ghi những điều mới.

## 1. Bổ sung so với đợt 1

1. **Bài mẫu mới nhất của chính khối mình**, đọc trước khi viết:
   - Lớp 4: `lessons/m4-big-numbers/` (bảng hàng–lớp, `readVi`), `lessons/s4-water/` (hình cốc, chuyển thể), `lessons/s4-air/`.
   - Lớp 8: `lessons/m8-polynomials/` (thẻ đại số, `normalize`, `format`), `lessons/m8-identities/` (hình vuông chia mảnh đúng tỉ lệ), `lessons/c8-reactions/` (mô hình quả cầu `<circle class="atom atom-X">`), `lessons/p8-density/`.
   - Bài mới phải **cùng phong cách hình và màu** với bài cùng môn ở đợt 1. Được **chép** hàm vẽ hay hàm thuần từ bài đợt 1 sang tệp của mình, nhưng **không gọi** sang widget của bài khác lúc chạy và **không sửa** tệp của bài khác.
2. **Bài có tiền đề** (`m4-compare-round`, `s4-water-cycle`, `s4-wind`, `m8-poly-ops`, `m8-cubes`):
   - `summary.links` phải giải thích nối với bài trước.
   - Phải có ít nhất một câu `kind: 'connect'` dùng lại đúng ý của bài trước.
3. **Lời dặn an toàn:** khi có lửa, nước nóng, hoá chất hay thời tiết nguy hiểm, đặt một khối `{ type: 'callout', kind: 'warning' }` ở bước 3, không chỉ ghi trong `mission`.
4. **Không lặp phản hồi:** các câu phản hồi đúng không mở đầu cùng một chữ. Gemini sẽ sửa giọng sau, nhưng đừng để 5 câu liền nhau cùng bắt đầu bằng "Đúng.".
5. **Gemini sẽ viết lại trường `vi`:**
   - Viết `vi` gọn, đúng nghĩa, có chủ ngữ rõ.
   - Câu nào cần giữ chính xác tuyệt đối (định nghĩa SGK, công thức) thì để công thức và **đậm** đúng chỗ, vì Gemini không được đổi số, công thức và **đậm**.

## 2. Nội dung từng bài

### `m4-expressions` · Biểu thức chứa chữ (Toán 4)

**Ý chính**
- Biểu thức có chứa chữ, ví dụ 5 + a, a + b, a + b + c, a × 4.
- Mỗi lần thay chữ bằng một số, ta tính được **một giá trị của biểu thức**. Chữ thay được bằng nhiều số khác nhau.
- Tính đúng thứ tự: trong ngoặc trước; nhân, chia trước, cộng, trừ sau.
- Công thức chu vi:
  - Hình vuông cạnh a: **P = a × 4**.
  - Hình chữ nhật chiều dài a, chiều rộng b: **P = (a + b) × 2**.

**Ngộ nhận**
- "Chữ a lúc nào cũng là một số cố định."
- Thay chữ vào nhưng tính sai thứ tự: (a + b) × 2 tính thành a + b × 2.
- Với a = 3, viết 5a hay 5 × a thành 53.
- "Biểu thức chứa chữ không có giá trị."

**Hình**
- Cái túi bí mật ghi chữ a. Mở túi ra thì thấy số quả (vẽ đúng số quả).
- Hàng que diêm làm hình vuông nối nhau.
- Hình vuông cạnh a trên lưới ô vuông, chu vi đếm được (vẽ đúng tỉ lệ).

**Widget: máy tính giá trị**
- Chọn biểu thức bằng nút.
- Đổi a, b, c bằng nút +/−.
- Hiện từng bước thay số và tính (chữ ở HTML).
- Có chế độ hình vuông và hình chữ nhật: hình đổi kích thước theo a, b, chu vi hiện ra.

**`model`**
- `evaluate(exprId, vars)`
- `steps(exprId, vars)`: các bước dạng chuỗi.
- `perimeterSquare(a)`
- `perimeterRect(a, b)`

### `m4-compare-round` · So sánh, làm tròn số, dãy số tự nhiên (Toán 4)

**Tiền đề:** `m4-big-numbers`.

**Ý chính**
- **So sánh**: số nào có nhiều chữ số hơn thì lớn hơn. Nếu cùng số chữ số thì so từng cặp chữ số từ trái sang phải, ở hàng đầu tiên khác nhau.
- **Làm tròn** đến hàng chục nghìn hoặc trăm nghìn: nhìn chữ số ở hàng liền sau.
  - Bé hơn 5 thì giữ chữ số hàng làm tròn và thay các chữ số sau bằng 0.
  - Từ 5 trở lên thì cộng thêm 1 vào hàng làm tròn.
  - Ví dụ: 3 452 000 làm tròn đến hàng trăm nghìn là 3 500 000.
- **Dãy số tự nhiên** 0, 1, 2, 3, …:
  - Thêm 1 vào một số thì được số liền sau.
  - Không có số tự nhiên lớn nhất.
  - Hai số tự nhiên liên tiếp hơn kém nhau 1.
  - Số 0 là số tự nhiên bé nhất.

**Ngộ nhận**
- So sánh chữ số đầu mà quên đếm số chữ số: "9 999 > 10 000".
- Làm tròn bằng cách chỉ nhìn chữ số cuối cùng.
- Làm tròn lên mà quên nhớ: 2 960 000 làm tròn đến hàng trăm nghìn là 3 000 000 (9 cộng 1 thành 10, nhớ 1 sang hàng triệu), không phải 2 000 000 hay "2 và 10 trăm nghìn".
- "Có số tự nhiên lớn nhất."

**Hình**
- Tia số có mốc trăm nghìn, số cần làm tròn nằm đúng vị trí theo tỉ lệ và mũi tên về mốc gần hơn.
- Hai số xếp thẳng hàng theo cột hàng–lớp, tô màu cặp chữ số khác nhau đầu tiên.

**Widget: tia số làm tròn**
- Nút +/− đổi số; nút chọn hàng làm tròn.
- Số hiện đúng vị trí trên đoạn tia số giữa hai mốc. Bấm "Làm tròn" thì số trượt về mốc gần hơn.
- Có chế độ so sánh hai số.

**`model`**
- `compare(a, b)` → -1 | 0 | 1
- `firstDiff(a, b)`: hàng khác nhau đầu tiên.
- `round(n, place)`, trong đó `place` là `'ten-thousands'` hoặc `'hundred-thousands'` (thêm `'tens'`, `'hundreds'`, `'thousands'` nếu dùng).
- `neighbors(n)`: số liền trước và số liền sau.

### `s4-water-cycle` · Vòng tuần hoàn của nước, bảo vệ nguồn nước (Khoa học 4)

**Tiền đề:** `s4-water` (bay hơi, ngưng tụ).

**Ý chính**
- **Vòng tuần hoàn**: nước ở biển, sông, hồ bay hơi; hơi nước bay lên cao gặp lạnh ngưng tụ thành những giọt nước rất nhỏ, tạo thành mây; giọt nước lớn dần rồi rơi xuống thành mưa; nước mưa chảy ra sông, hồ, biển. Vòng này lặp đi lặp lại.
- **Vai trò của nước** với sự sống: con người, động vật, thực vật, sản xuất.
- **Ô nhiễm nước** và nguyên nhân: rác, nước thải chưa xử lí, phân bón và thuốc trừ sâu quá nhiều.
- **Bảo vệ và tiết kiệm nước.**
- **Làm sạch nước**: lọc (sỏi, cát, than hoạt tính) để bỏ chất bẩn nhìn thấy được; đun sôi để diệt vi khuẩn. Lọc xong vẫn phải đun sôi mới uống.

**Ngộ nhận**
- "Mây là khói" hoặc "mây là hơi nước". Đúng ra mây là rất nhiều giọt nước nhỏ.
- "Nước trong là nước sạch, uống được."
- "Nước nhiều vô tận, không cần tiết kiệm." Chỉ nói định tính: nước ngọt dùng được chỉ là một phần rất nhỏ. **Không** đưa tỉ lệ phần trăm.

**Hình**
- Sơ đồ vòng tuần hoàn: biển, mặt trời, mũi tên bay hơi, mây, mưa, sông chảy ra biển. Bốn mũi tên có nhãn ngắn: bay hơi, ngưng tụ, mưa, chảy.
- Bộ lọc nước nhiều lớp trong chai cắt đôi.
- Hai cốc nước trong nhưng một cốc có vi khuẩn phóng to.

**Widget: vòng tuần hoàn bấm nút**
- "Nắng chiếu" làm hơi nước bay lên.
- "Lên cao, gặp lạnh" làm mây dày dần.
- Mây đủ nặng thì "Mưa"; nước chảy về biển.
- Chế độ thứ hai: bộ lọc. Thêm lớp sỏi, cát, than theo thứ tự; độ đục giảm dần; cuối cùng hỏi "uống được chưa?", đáp án là phải đun sôi.

**`model`**
- `next(stage)`: chuỗi giai đoạn.
- `filter(layers)`: trả về độ đục 0–3 và cờ `safeToDrink = false` khi chưa đun.
- `boil(state)`

**An toàn:** nước lọc ở nhà không uống khi chưa đun sôi; đun nước cùng bố mẹ.

### `s4-wind` · Không khí chuyển động: gió, bão (Khoa học 4)

**Tiền đề:** `s4-air`.

**Ý chính**
- Không khí chuyển động tạo thành **gió**.
- Nguyên nhân: chỗ không khí nóng thì không khí bay lên, không khí lạnh hơn ở chỗ khác tràn tới. Ví dụ thí nghiệm hộp có hai ống: nến cháy dưới một ống, khói hương bay vào ống kia.
- Gió nhẹ có ích: phơi khô, làm mát, thuyền buồm, cối xay gió, điện gió.
- Gió mạnh và **bão** gây hại: đổ cây, tốc mái, ngập lụt.
- Phòng chống bão:
  - Nghe dự báo thời tiết.
  - Gia cố nhà cửa.
  - Ở trong nhà, tránh xa cửa kính, cây to, cột điện.
  - Không ra biển.
  - Chuẩn bị đèn pin, nước uống.
- Cấp gió: chỉ dùng mô tả định tính (gió nhẹ, gió mạnh, bão). Nếu muốn nhắc "cấp gió" theo số thì **ghi vào báo cáo là cần kiểm SGK**.

**Ngộ nhận**
- "Gió là do cây cối đung đưa tạo ra."
- "Không khí nóng đi xuống."
- "Khi bão nên ra ngoài xem."

**Hình**
- Hộp thí nghiệm hai ống khói: nến dưới ống A, khói hương bị hút vào ống B rồi bay lên ở ống A (mũi tên đúng chiều).
- Ba mức gió với cây và lá (nhẹ, mạnh, bão).
- Ngôi nhà được chằng chống.

**Widget: hộp gió**
- Bấm "Thắp nến" ở ống trái hoặc ống phải; các hạt khói chạy theo chiều đúng.
- Có chế độ "Bờ biển": ban ngày đất nóng hơn biển nên gió thổi từ biển vào đất liền. Phần này **cần kiểm** có trong SGK hay không; nếu không chắc thì bỏ.
- Thanh mức gió (bấm nút) đổi hình cây và hiện lời khuyên an toàn.

**`model`**
- `flow(hotSide)`: hướng gió.
- `windLevel(n)`: nhãn và lời khuyên.

**An toàn:** khối `warning` về bão (ở trong nhà, tránh cửa kính, nghe lời người lớn); thí nghiệm nến làm cùng bố mẹ.

### `m8-poly-ops` · Cộng, trừ, nhân, chia đa thức (Toán 8)

**Tiền đề:** `m8-polynomials`.

**Ý chính**
- **Cộng, trừ đa thức**: bỏ ngoặc (trước ngoặc có dấu trừ thì đổi dấu mọi hạng tử trong ngoặc), rồi thu gọn.
- **Nhân đơn thức với đa thức**: nhân với từng hạng tử.
- **Nhân đa thức với đa thức**: mỗi hạng tử của đa thức này nhân với mỗi hạng tử của đa thức kia, rồi thu gọn.
- Quy tắc lũy thừa: xᵐ · xⁿ = xᵐ⁺ⁿ.
- **Chia đơn thức cho đơn thức.**
- **Chia đa thức cho đơn thức**: chia từng hạng tử. Phép chia hết khi mọi hạng tử chia hết cho đơn thức.

**Ngộ nhận**
- Trừ đa thức chỉ đổi dấu hạng tử đầu.
- x · x = 2x; x² · x³ = x⁶.
- (x + 2)(x + 3) = x² + 6, quên hai tích chéo.
- Chia đa thức cho đơn thức chỉ chia hạng tử đầu.

**Hình**
- Hình chữ nhật (x + 2) × (x + 3) chia 4 mảnh x², 3x, 2x, 6, vẽ đúng tỉ lệ với x đã chọn; cùng màu thẻ với `m8-polynomials`.
- Dấu trừ trước ngoặc như "lật mặt" từng thẻ.

**Widget: lưới nhân**
- Chọn hai đa thức (tối đa 2–3 hạng tử, hệ số và số mũ bằng nút).
- Lưới bảng nhân tự điền từng ô tích; bấm "Thu gọn" để gom đồng dạng.
- Chế độ trừ: bấm "Bỏ ngoặc" để thấy dấu đổi.

**`model`**
- `add(p, q)`, `sub(p, q)`, `mul(p, q)`
- `divMono(p, m)`: trả `{ quotient, exact }`.
- `format(p)`
- Đa thức là mảng `{ coef, x, y }`.

### `m8-cubes` · Lập phương, tổng và hiệu hai lập phương (Toán 8)

**Tiền đề:** `m8-identities`.

**Ý chính**
- (a + b)³ = a³ + 3a²b + 3ab² + b³
- (a − b)³ = a³ − 3a²b + 3ab² − b³
- a³ + b³ = (a + b)(a² − ab + b²)
- a³ − b³ = (a − b)(a² + ab + b²)
- Dùng để khai triển, viết gọn, tính nhẩm (11³ = 1331, 99³ nếu hợp lí).
- **Kiểm SGK** dùng a, b hay A, B, rồi theo đúng như `m8-identities` đang dùng.

**Ngộ nhận**
- (a + b)³ = a³ + b³.
- Nhầm a² − ab + b² ("bình phương thiếu") với (a − b)².
- Sai dấu xen kẽ trong (a − b)³.

**Hình**
- Khối lập phương cạnh a + b tách thành 8 khối: 1 khối a³, 3 khối a²b, 3 khối ab², 1 khối b³, vẽ phối cảnh đúng tỉ lệ.
- Với a = 2, b = 1, đếm khối đơn vị: 8 + 3·4 + 3·2 + 1 = 27 = 3³.

**Widget: khối lập phương tách lớp**
- a, b bằng nút (số nhỏ 1–4).
- Bấm "Tách" để các khối thành phần rời ra, mỗi loại một màu.
- Bộ đếm số khối đơn vị của từng loại và tổng, so với (a + b)³.

**`model`**
- `cubeParts(a, b)` → `{ a3, a2b, ab2, b3, total }`
- `checkSum(a, b)`, `checkDiff(a, b)`: cho hai vế.

### `c8-mole` · Mol và tỉ khối của chất khí (KHTN 8)

**Liên quan:** `c8-reactions`, `c7-molecules` (khối lượng phân tử).

**Ý chính**
- **Mol** là lượng chất chứa N_A ≈ 6,022 × 10²³ hạt (nguyên tử hoặc phân tử); N_A là số Avogadro.
- **Khối lượng mol** M (g/mol): về trị số bằng khối lượng nguyên tử hoặc phân tử tính theo amu.
- **n = m / M.**
- **Thể tích mol của chất khí**: ở cùng nhiệt độ và áp suất, 1 mol mọi chất khí chiếm thể tích như nhau. Ở điều kiện chuẩn (25 °C, 1 bar) là **24,79 L**. **Cần kiểm SGK** con số và tên điều kiện; nếu SGK khác thì theo SGK và ghi vào báo cáo.
- **n = V / 24,79.**
- **Tỉ khối**: d_A/B = M_A / M_B; so với không khí d_A/kk = M_A / 29.
- Nguyên tử khối dùng: H 1, C 12, N 14, O 16, Na 23, S 32, Cl 35,5, Ca 40, Fe 56.

**Ngộ nhận**
- "1 mol chất nào cũng nặng như nhau."
- "Mol là đơn vị khối lượng."
- "Thể tích mol khí dùng được cho nước lỏng."
- "Khí nhẹ là khí có ít nguyên tử." Ví dụ CH₄ có 5 nguyên tử nhưng nhẹ hơn O₂.

**Hình**
- "Một tá trứng = 12 quả; một mol = 6,022 × 10²³ hạt."
- Ba đĩa cân, mỗi đĩa 1 mol một chất: 12 g C, 18 g H₂O, 56 g Fe. Khối lượng trên cân đúng số.
- Ba bóng bay cùng thể tích: H₂ bay lên, CO₂ rơi xuống (so với M = 29).

**Widget: cân mol**
- Chọn chất (nút), chọn số mol (nút 0,5 / 1 / 2…).
- Hiện M, khối lượng, số hạt (dạng × 10²³) và thể tích nếu là khí.
- Chế độ bóng bay: chọn khí, bóng bay lên hay chìm theo tỉ khối so với không khí.

**`model`**
- `molarMass(formula)`: chép hàm `parse` từ `c8-reactions` vào tệp của mình.
- `moles(m, M)`, `mass(n, M)`, `particles(n)`, `gasVolume(n)`
- `relDensity(A, B)`, `vsAir(A)`

### `p8-pressure` · Áp suất trên một bề mặt (KHTN 8)

**Liên quan:** `p8-density`, `p7-friction` (lực).

**Ý chính**
- **Áp lực** là lực ép có phương vuông góc với mặt bị ép.
- **Áp suất** là độ lớn áp lực trên một đơn vị diện tích: **p = F / S**, đơn vị **N/m²**, còn gọi là **pascal (Pa)**: 1 Pa = 1 N/m².
- Tăng áp suất: tăng F hoặc giảm S (dao sắc, đinh nhọn).
- Giảm áp suất: giảm F hoặc tăng S (xe tăng bánh xích, ván trượt tuyết, quai ba lô bản rộng, móng nhà rộng).
- Đổi đơn vị: 1 m² = 10 000 cm².

**Ngộ nhận**
- "Lực lớn hơn thì áp suất luôn lớn hơn." Quên S.
- "Áp lực là mọi lực." Áp lực phải vuông góc với mặt bị ép.
- Đổi cm² sang m² sai (chia 100 thay vì 10 000).

**Hình**
- Viên gạch 20 cm × 10 cm × 5 cm, 2 kg (F = 20 N), đặt ba mặt lên khay cát. Vết lún sâu dần theo đúng thứ tự áp suất:
  - 200 cm² = 0,02 m², p = 1000 Pa.
  - 100 cm², p = 2000 Pa.
  - 50 cm², p = 4000 Pa.
- Bàn chân người trên tuyết và người đi ván trượt.

**Widget: gạch trên cát**
- Chọn mặt đặt, chọn số viên chồng (1–3).
- Hiện F, S (cm² và m²), p; độ lún tỉ lệ với p.

**`model`**
- `pressure(F, S_m2)`, `cm2ToM2(x)`
- `brick(face, count)` → `{ F, S, p }`
- `sinkDepth(p)`

**Quy ước:** lấy g = 10 N/kg như SGK (lực 10 N cho 1 kg). **Cần kiểm** SGK KHTN 8 dùng 10 hay 9,8.
