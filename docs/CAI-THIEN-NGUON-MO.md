# Bài nên cải thiện theo nguồn mở (lập 07/12/2026)

Quy ước nguồn, giấy phép và ghi công: `docs/NGUON-THAM-KHAO.md`. Phạm vi và thuật ngữ vẫn theo SGK Kết nối tri thức. Mỗi ý dưới đây là **thêm hoặc sửa một phần nhỏ** của bài đang có. Không viết lại cả bài. Không đổi id câu, đáp án, widget hay video đã có `verified` (lỗi 6 trong `AGENTS.md`).

Claude đã đọc nội dung hiện tại của từng bài đợt 1 trước khi ghi ý. Bài đợt sau mới xem lướt.

## Đợt 1 (prompt Gemini: `Kid learning/Gemini sua tieng Viet/nguon-mo-dot1/`)

### 1. `b8-skin-temperature`: Da và điều hoà thân nhiệt (Sinh 8)

**Đã có:**
- Widget so sánh "Trời nóng 38 °C / Trời lạnh 10 °C", có hỏi dự đoán trước.
- Callout sửa hiểu lầm "mồ hôi lạnh như nước đá".
- Câu hỏi "vì sao mồ hôi làm mát".

**Còn thiếu:**
- Chưa có tình huống mới để bé dùng mô hình đã học.
- Ở bước 3 và bước 4, hai trường hợp nóng và lạnh chưa đặt cạnh nhau cùng một bố cục để so từng bộ phận.

**Ý lấy từ OpenSciEd** (6.2 Thermal Energy, 6.3 Weather, Climate & Water Cycling; chỉ lấy ý), theo cách hiện tượng → dự đoán → bằng chứng → sửa mô hình:
1. **Hình hai cột Nóng | Lạnh** cùng một mặt cắt da, cùng vị trí ba bộ phận: mao mạch (dãn/co), tuyến mồ hôi (tiết/không), cơ chân lông (dãn/co). Mỗi bộ phận có mũi tên nhiệt ra nhiều hay ít. Dùng làm thẻ hình trong `why` hoặc một ô của `summary`.
2. **Câu đổi dữ kiện** (`what-if`): hai ngày cùng 33 °C, một ngày hanh khô, một ngày nồm ẩm. Ngày nào thấy oi bức hơn, vì sao? Đáp: ngày nồm ẩm, vì không khí đã nhiều hơi nước nên mồ hôi khó bay hơi, ít nhiệt được mang đi.
3. **Câu thực tế** (`apply`): vì sao ngồi trước quạt thấy mát hơn, dù quạt không làm lạnh không khí? Gió đưa lớp hơi nước sát da đi, nên mồ hôi bay hơi nhanh hơn.
4. **Câu sửa mô hình:** cho bé xem lại dự đoán ban đầu "mồ hôi làm mát vì nó lạnh". Đưa bằng chứng: mồ hôi ấm gần bằng thân nhiệt, ngày ẩm ra nhiều mồ hôi mà vẫn nóng. Rồi hỏi mô hình đúng.

**Cần kiểm SGK:**
- Câu "da sạch diệt khoảng 85% vi khuẩn, da bẩn 5%" đang có trong bài. Số này có vẻ lấy từ SGK Sinh 8 cũ. Phải đối chiếu SGK KHTN 8 KNTT; không thấy thì bỏ số, giữ ý.
- Từ "độ ẩm" có trong chương trình KHTN 8 không. Nếu không, viết "không khí nhiều hơi nước".

### 2. `m7-rational`: Số hữu tỉ (Toán 7)

**Đã có:**
- Trục số với điểm kéo được, số đối, so sánh hai số.
- Câu "A đi thêm B" theo nhiệt độ.
- Thanh 12 ô để quy đồng.
- Một câu `what-if`.

**Còn thiếu:**
- Phép cộng trên trục số chưa vẽ thành **mũi tên nối nhau**.
- Chỉ có một câu đổi dữ kiện.

**Ý lấy từ IM 6–8**, lớp 7 đơn vị 5 "Rational Number Arithmetic", bản đầu CC BY 4.0 trên im.kendallhunt.com:
1. **Thẻ hình "cộng là nối mũi tên":**
   - Mũi tên số thứ nhất đi từ 0, mũi tên số thứ hai nối tiếp từ đầu mũi tên thứ nhất.
   - Đầu cuối là kết quả. Ví dụ −2 + 5 = 3.
   - Số dương là mũi tên sang phải, số âm là mũi tên sang trái.
2. **Chuỗi đổi dữ kiện** (2 câu `what-if`), mỗi câu chỉ đổi một chỗ so với ví dụ −2 + 5:
   - (a) −2 + (−5): đổi dấu số thứ hai. Kết quả âm hay dương, cách 0 bao xa?
   - (b) −1/2 + 1/3: đổi sang phân số. Kết quả nằm giữa hai số nguyên nào?
   - Bé đoán dấu và vị trí trên trục số trước khi tính.
3. **Câu tìm lỗi** (`find-error`): bạn tính −3/4 + 1/2 = (−3 + 1)/(4 + 2) = −2/6 vì "cộng tử với tử, mẫu với mẫu". Bé chỉ chỗ sai bằng hình trục số chia phần tư.

**Cần kiểm SGK:** bài 1 và bài 2 Toán 7 tập một KNTT có dùng mũi tên trên trục số không. Nếu SGK không dùng, hình vẫn được dùng như cách giải thích thêm, chữ phải dùng đúng thuật ngữ SGK ("số đối", "quy đồng mẫu số").

### 3. `m3-fractions`: Một phần mấy (Toán 3)

**Đã có:**
- Cắt bánh bằng nhau hoặc không bằng nhau.
- So 1/2 và 1/4 cùng một bánh.
- 1/3 của 12 viên bi.
- Câu `a-size`: nửa bánh to và nửa bánh bé (cùng phân số, cái nguyên khác cỡ).

**Còn thiếu:**
- Mọi cái nguyên đều cắt theo một kiểu. Bé chưa gặp cùng một tờ giấy cắt hai cách khác nhau mà mỗi phần vẫn là 1/4.
- Câu `a-size` mới đổi cỡ cái nguyên với cùng một phân số. Chưa có câu làm ngược luật "1/2 > 1/4".

**Ý lấy từ IM K–5**, lớp 3 đơn vị 5 "Fractions as Numbers", bản đầu CC BY 4.0. Chỉ lấy phần trong phạm vi Toán 3 KNTT, không đưa trục số phân số (lớp 4):
1. **Thẻ hình "cùng là 1/4, hình khác nhau":**
   - Hai tờ giấy vuông bằng nhau. Tờ thứ nhất cắt 4 dải dọc, tờ thứ hai cắt 4 ô vuông nhỏ.
   - Một dải và một ô vuông nhỏ đều là 1/4 tờ giấy.
   - Hình cho thấy chúng bằng nhau: ghép 2 ô vuông nhỏ thành 2 dải.
2. **Câu đổi dữ kiện** (`what-if`), nối tiếp `a-size`: 1/2 cái bánh nhỏ và 1/4 cái bánh to gấp ba lần, phần nào nhiều hơn? Ý chính: chỉ so được "một phần mấy" khi cái nguyên bằng nhau. Hình phải vẽ đúng tỉ lệ: bánh to gấp ba bánh nhỏ, nên 1/4 bánh to bằng 3/4 bánh nhỏ, nhiều hơn 1/2 bánh nhỏ.
3. **Câu thực tế** (`apply`), đổi số so với câu đã có: 1/4 của 12 viên bi; 1/3 của 15 quả cam. Có hình đếm đúng số vật.

**Cần kiểm SGK:** Toán 3 KNTT có so sánh "một phần mấy" của hai cái nguyên khác cỡ không. Nếu không có, câu 2 chỉ để bé nhận ra "phải cùng cái nguyên", không bắt tính.

### 4. `p7-sound`: Sóng âm (Lý 7)

**Đã có:**
- Loa rung, hạt đỏ dao động tại chỗ, hút chân không.
- Hạt gạo trên mặt trống.
- Âm truyền qua chất rắn, lỏng, khí.
- Biên độ và tần số.

Bài đã đi đúng chuỗi vật dao động → môi trường truyền âm → tai.

**Còn thiếu:**
- Không có bước **sửa mô hình** rõ ràng.
- Ít tình huống mới ở môi trường lỏng.

**Ý lấy từ OpenSciEd 8.2 Sound Waves** (chỉ lấy ý):
1. **Khối sửa mô hình** (`check` ở bước 3), có hai hình mô hình:
   - Mô hình A: "không khí bay từ loa tới tai", vẽ mũi tên luồng gió.
   - Mô hình B: "các lớp không khí dao động tại chỗ và chuyền cho nhau", vẽ vùng nén, vùng dãn.
   - Bằng chứng để bé chọn: ngọn nến trước loa đang phát âm chỉ lay qua lại, không bị thổi nghiêng hẳn về một phía. Bằng chứng nào loại mô hình A?
2. **Câu tình huống mới** (`apply`): người trên bờ dậm mạnh chân, cá dưới ao bơi đi. Âm đã đi qua những môi trường nào để tới cá (đất, nước)?
3. **Câu đổi dữ kiện** (`what-if`): cùng tiếng gõ, áp tai xuống mặt bàn gỗ, hay để tai trong không khí. Nghe thấy khác gì?

**Cần kiểm SGK:**
- Hiện tượng ngọn nến trước loa phải đúng vật lý: chỉ đúng khi âm trầm và đủ to.
- Hình phải ghi "minh hoạ".

**Lưu ý phân vai:** `GEMINI.md` cấm Gemini sửa `lessons/p7-*`. Đợt này Gemini chỉ viết bản đề xuất .md ngoài repo. Người đưa vào bài là phiên được giao `p7-sound`.

## Đợt sau (mới xem lướt, cần đọc kỹ bài trước khi giao)

| Bài | Nguồn | Ý cần xem |
|---|---|---|
| `m3-perimeter-area` | IM K–5 lớp 3 đơn vị 2 (Area and Multiplication) và đơn vị 7 (Two-dimensional Shapes and Perimeter) | Bài đã có lát ô và mảng. Thêm câu đổi dữ kiện: giữ diện tích 12 ô, đổi hình (2 × 6, 3 × 4) rồi so chu vi. |
| `m7-proportional` / `m7-proportion` | IM 6–8 lớp 7 đơn vị 2 (Introducing Proportional Relationships) | Bảng giá trị → đồ thị đi qua gốc toạ độ. Câu đổi dữ kiện kiểm tra hai đại lượng có tỉ lệ thuận không. |
| `b8-breathing`, `b8-digestion`, `b8-circulation` | OpenSciEd 7.3 Metabolic Reactions | Mở bằng một hiện tượng: chạy xong thở gấp, tim đập nhanh. Nối ba hệ cơ quan: chất dinh dưỡng và oxygen tới tế bào. Có thể thêm ảnh thật từ Wikimedia (phế nang, hồng cầu dưới kính hiển vi) khi app hiện được ảnh. |
| `p7-light-shadow`, `p7-reflection` | OpenSciEd 6.1 Light & Matter; PhET | Hiện tượng gương một chiều hoặc bóng đổ, cho bé dự đoán rồi đổi từng yếu tố: vị trí đèn, khoảng cách. |
| `c7-atom`, `c7-molecules` | PhET Build an Atom (đã gắn); OpenSciEd 7.1 | Nhiệm vụ PhET theo thứ tự: đổi **một** loại hạt, đoán trước, xem tên nguyên tố hay điện tích đổi thế nào. |
| `s3-plant-parts`, `s3-animal-parts`, `s3-landforms` (TN&XH 3) | Wikimedia Commons | Ảnh thật cạnh hình vẽ. Cần làm PR "hiện ảnh + `img/commons/CREDITS.md` + test ghi công" trước. |
