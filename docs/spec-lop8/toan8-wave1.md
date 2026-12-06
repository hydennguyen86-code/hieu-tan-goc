# Đặc tả 8 bài Toán 8 · đợt 11 (sóng 1)

Mỗi mục là một gói giao cho một agent. Quy ước chung, cơ chế app và lệnh kiểm: `docs/spec-lop8/README.md`.
Thuật ngữ và kĩ năng dưới đây **chép nguyên văn** từ khung "Khái niệm, thuật ngữ" / "Kiến thức, kĩ năng" ở đầu bài trong SGK (đã mở trang scan, ghi rõ số trang in và số trang PDF).

---

## 1. `m8-factoring` — Phân tích đa thức thành nhân tử

Toán 8 tập một, **Bài 9, trang in 42–47 = PDF 43–48**. Tiền đề `m8-identities`, `m8-cubes`; related `m8-poly-ops`.
Thuật ngữ: phân tích đa thức thành nhân tử · đặt nhân tử chung · nhóm các hạng tử.
Kĩ năng: nhận biết phân tích đa thức thành nhân tử; mô tả ba cách — đặt nhân tử chung, nhóm các hạng tử, dùng hằng đẳng thức.
Bài toán mở đầu (in 42): "Tớ biết cách tìm được tất cả số x để 2x² + x = 0" — chính là lý do tồn tại của bài, phải là hook.

Cụm kỹ năng:
1. **Nhận biết**: phân biệt "viết tích các đa thức" với "khai triển"; ví dụ sai kiểu x² + 1 = x·x + 1 (không phải tích).
2. **Đặt nhân tử chung**: x³ + x = x(x² + 1); 2(x + y) − 2y(x + y) = 2(1 − y)(x + y); luyện 6y³ + 2y và 4(x − y) − 3x(x − y). Lỗi hay gặp: để sót nhân tử 1 khi rút hết ("6y³ + 2y = 2y(y²)" — thiếu 1).
3. **Nhóm hạng tử**: theo cặp, đổi dấu trước khi đặt chung. Lỗi hay gặp: quên đổi dấu khi nhóm có dấu trừ.
4. **Dùng hằng đẳng thức** và **phối hợp ba cách**: x² − 4, x³ − 8, x² − 2xy + y² − 9.
5. **Phân tích để giải phương trình tích**: 2x² + x = 0 ⟹ x(2x + 1) = 0 ⟹ x = 0 hoặc x = −1/2 (đây là nội dung Bài 9, không phải Bài 25).

Widget đề xuất: "ghép nhân tử" — kéo các mảnh hạng tử về một nhân tử chung, hoặc nhấn để thấy diện tích/tích hiện ra; mô hình thuần trong `widgets.js` và tự tick bằng `ctx.done`.

---

## 2. `m8-fractions-alg` — Phân thức đại số. Tính chất cơ bản

Toán 8 tập hai, **Bài 21 trang in 4–7 (PDF 5–8) và Bài 22 trang in 8–12 (PDF 9–13)**. Tiền đề `m8-poly-ops`, `m8-factoring`.
Thuật ngữ Bài 21: phân thức đại số · tử thức, mẫu thức · hai phân thức bằng nhau · **điều kiện xác định của phân thức** · giá trị của phân thức.
Kĩ năng Bài 21: nhận biết phân thức và tử/mẫu; viết điều kiện xác định và tính giá trị của phân thức tại giá trị của biến thoả mãn điều kiện xác định; nhận biết hai phân thức bằng nhau.
Thuật ngữ Bài 22: tính chất cơ bản của phân thức đại số · mẫu thức chung · nhân tử phụ · quy đồng mẫu thức.
Kĩ năng Bài 22: mô tả tính chất cơ bản; rút gọn phân thức; quy đồng mẫu thức nhiều phân thức trong trường hợp thuận lợi.
Bài toán mở đầu Bài 21 (in 4): cuộc đua xe đạp — 9 km leo dốc, 5 km xuống dốc, 36 km đường bằng; vận tốc đường bằng hơn leo dốc 5 km/h và kém xuống dốc 10 km/h.
Câu mở đầu Bài 22 (in 8): "Liệu có phân thức nào đơn giản hơn nhưng bằng phân thức (x − y)/(x³ − y³) không?"

Cụm kỹ năng:
1. **Nhận biết phân thức**, gọi tên tử thức và mẫu thức; phân biệt với "phân số" (mẫu có biến).
2. **Điều kiện xác định**: viết ĐKXĐ của (2x + 1)/(x − 3), của 1/(x² − 1) ⟹ x ≠ ±1. Lỗi hay gặp: chỉ loại một giá trị, hoặc cho rằng x² + 1 vô nghiệm nên mẫu luôn khác 0 — đúng, nhưng phải giải thích được.
3. **Tính giá trị tại một giá trị của biến** có kiểm tra ĐKXĐ trước; tính rồi mới kiểm tra là lỗi thường gặp.
4. **Hai phân thức bằng nhau** AD = BC; dùng để nhận biết cặp phân thức bằng nhau, không chỉ rút gọn.
5. **Rút gọn và quy đồng**: tính chất A/B = A·M/B·M và A/B = (A : N)/(B : N); rút gọn (x − 1)(x + 1)/(x − 1)(x² + x + 1); quy đồng với nhân tử phụ.

Ranh giới: chưa dạy cộng trừ phân thức (Bài 23, sang `m8-fractions-alg-ops`).

---

## 3. `m8-fractions-alg-ops` — Cộng, trừ, nhân, chia phân thức đại số

Toán 8 tập hai, **Bài 23 trang in 15–19 (PDF 16–20) và Bài 24 trang in 20–24 (PDF 21–25)**. Tiền đề `m8-fractions-alg`.
Kĩ năng Bài 23: thực hiện phép cộng và phép trừ phân thức đại số; vận dụng tính chất giao hoán, kết hợp của phép cộng và quy tắc dấu ngoặc với phân thức trong tính toán.
Kĩ năng Bài 24: thực hiện phép nhân và phép chia hai phân thức đại số; vận dụng tính chất của phép nhân trong tính toán.
Dữ liệu SGK: quy tắc A/M + B/M = (A + B)/M; Ví dụ 1 (in 15) 5x²/(x − 1) + (5 − 10x)/(x − 1) = 5(x − 1)²/(x − 1) = 5(x − 1); bài mở đầu (in 15) P = x/(x + 1) − [1/(x − 1) + x/(x + 1) − 1/(x − 1)] = 0; nhân A/B · C/D = AC/BD; Ví dụ 1 (in 20) (2x − 1)/(5x + 1) · (5x + 1)/(4x² − 1) = 1/(2x + 1).

Cụm kỹ năng:
1. **Cộng trừ cùng mẫu** — cộng tử, giữ nguyên mẫu; lỗi: cộng cả mẫu.
2. **Quy đồng rồi cộng trừ** — tìm mẫu thức chung qua phân tích thành nhân tử (nối lại `m8-factoring`); lỗi: nhân mẫu mà không nhân tử phụ vào tử.
3. **Dấu trừ và quy tắc dấu ngoặc** — A/B − (C − D)/B; lỗi: quên đổi dấu cả tử khi bỏ ngoặc có dấu trừ trước.
4. **Nhân và chia** — rút gọn trước khi nhân; phân thức nghịch đảo; chia ⟹ nhân với nghịch đảo; lỗi: đảo ngược nhầm tử và mẫu.
5. **Tính nhanh bằng tính chất** — nhóm các phân thức cùng mẫu, bài kiểu P = 0 ở trên; lỗi: đổi chỗ mà quên mang theo dấu.

Widget đề xuất: bàn tính "tử trên mẫu dưới" với ô quy đồng tự vẽ nhân tử phụ; mô hình thuần, kiểm được bằng test.

---

## 4. `m8-linear-eq` — Phương trình bậc nhất một ẩn

Toán 8 tập hai, **Bài 25 trang in 27–32 (PDF 28–33)**. Tiền đề `m8-poly-ops`; related `m7-rational`, `m8-fractions-alg-ops`.
Thuật ngữ: phương trình bậc nhất một ẩn · ẩn · nghiệm.
Kĩ năng: hiểu khái niệm phương trình bậc nhất một ẩn và cách giải; giải quyết một số vấn đề thực tiễn gắn với phương trình bậc nhất.
Dữ liệu SGK: bài mở đầu (in 27) gửi tiết kiệm 150 triệu, kì hạn 12 tháng, nhận cả vốn lẫn lãi 159 triệu — tính lãi suất; hộp "Ngân hàng thường công bố lãi suất ở dạng phần trăm. Lãi suất r = 5% nghĩa là r = 5/100 = 0,05"; Luyện tập chung Ví dụ 1 (in 37) 1/3(x − 2) − (x − 1)/2 = 1/5(1 − x) với bốn bước chú thích: quy đồng mẫu hai vế → nhân hai vế với 30 để khử mẫu → bỏ dấu ngoặc → chuyển các hạng tử chứa x sang vế trái, hạng tử không chứa x sang vế phải, ra x = 11.

Cụm kỹ năng:
1. **Nhận biết phương trình bậc nhất một ẩn** dạng ax + b = 0 (a ≠ 0); phân biệt với phương trình hai ẩn, bậc hai, hoặc đẳng thức đúng/sai.
2. **Nghiệm và tập nghiệm**: kiểm tra một số có là nghiệm không bằng cách thế; lỗi: thế sai dấu.
3. **Hai quy tắc biến đổi**: chuyển vế (đổi dấu) và nhân hai vế với cùng một số; nối với `m7-rational`/`m7-order-transpose` nhưng **không được giả định học sinh đã học bài lớp 7 ở nhánh khác** — tự giải thích lại trong bài.
4. **Đưa về dạng ax + b = 0**: khử mẫu, bỏ ngoặc, gom hạng tử — đúng quy trình 4 bước của SGK.
5. **Thực tế**: lãi suất tiết kiệm, cước taxi; lỗi: coi 5% là 5 thay vì 0,05.

---

## 5. `m8-word-problems` — Giải bài toán bằng cách lập phương trình

Toán 8 tập hai, **Bài 26 trang in 33–36 (PDF 34–37)**. Tiền đề `m8-linear-eq`; related `m7-proportion`.
Kĩ năng: giải quyết một số vấn đề thực tiễn gắn với phương trình bậc nhất.
Ba bước SGK (in 33): **Bước 1. Lập phương trình** — chọn ẩn số và đặt điều kiện thích hợp; biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết; lập phương trình biểu thị mối quan hệ giữa các đại lượng. **Bước 2. Giải phương trình.** **Bước 3. Trả lời** — kiểm tra xem trong các nghiệm, nghiệm nào thoả mãn điều kiện của ẩn, nghiệm nào không, rồi kết luận.
Dữ liệu SGK: bài mở đầu (in 33) xe máy khởi hành 6 giờ, 40 km/h; 1 giờ sau ô tô xuất phát cùng tuyến, 60 km/h; ô tô đuổi kịp xe máy lúc mấy giờ; Ví dụ 1 (in 33) cô Hương đầu tư 500 triệu vào hai khoản: trái phiếu doanh nghiệp lãi 8%/năm và trái phiếu chính phủ lãi 5%/năm, cuối năm nhận 35,5 triệu tiền lãi.

Cụm kỹ năng:
1. **Chọn ẩn và đặt điều kiện** (x > 0, đơn vị); lỗi: chọn đại lượng khiến phương trình phức tạp, hoặc quên điều kiện.
2. **Biểu diễn đại lượng qua bảng** (v – t – s; vốn – lãi suất – tiền lãi); lỗi: viết 40(x + 1) thay vì 40(x − 1) khi hai chuyển động lệch giờ.
3. **Lập phương trình từ mối quan hệ** (cùng quãng đường, tổng tiền lãi); lỗi: ghép hai đại lượng khác đơn vị.
4. **Giải và đối chiếu điều kiện** rồi kết luận; lỗi: được nghiệm âm vẫn trả lời là nghiệm.
5. **Đọc hiểu tình huống**: ba bản văn cùng một dữ kiện nhưng hỏi khác nhau (biến thể qua `q.variants`).

Widget đề xuất: bảng v–t–s điền tự động theo hai trượt (giờ khởi hành, vận tốc) + dòng thời gian kéo được; mô hình thuần kiểm tra bằng test.

---

## 6. `m8-functions-graphs` — Khái niệm hàm số và đồ thị của hàm số

Toán 8 tập hai, **Bài 27 trang in 40–46 (PDF 41–47)**. Tiền đề `m8-linear-eq`; related `m7-proportional`, `m8-linear-function`.
Thuật ngữ: hàm số · biến số · mặt phẳng toạ độ · toạ độ của điểm · đồ thị của hàm số.
Kĩ năng: nhận biết những mô hình thực tế dẫn đến khái niệm hàm số; tính giá trị của hàm số khi hàm số được cho bởi công thức; xác định toạ độ của một điểm trên mặt phẳng toạ độ và xác định một điểm khi biết toạ độ của nó; nhận biết đồ thị hàm số.
Dữ liệu SGK: S = 60t (in 40); bảng nhiệt độ Hà Nội trong một ngày — t (giờ) 0/4/8/12/16/20 ⟶ T (°C) 24/25/27/30/28/27; Hình 7.1 (in 40) biểu đồ đoạn thẳng "Sản lượng tiêu thụ ô tô trong 5 tháng đầu năm 2020" theo VAMA: 15 787 · 17 616 · 19 154 · 11 761 · 19 081 (chiếc).

Cụm kỹ năng:
1. **Hàm số là gì**: mỗi giá trị của biến xác định đúng một giá trị của hàm; lỗi: nhận bảng có một input cho hai output là hàm số.
2. **Tính giá trị theo công thức**: S = 60t, y = 2x² − 1; lỗi: nhân sai thứ tự phép tính.
3. **Đọc từ bảng**: nhiệt độ lúc 12 giờ; ngược lại tìm thời điểm nhiệt độ cao nhất/thấp nhất; lỗi: đọc chéo hàng/cột.
4. **Toạ độ điểm**: viết và đọc (x; y), điểm nằm trên trục, điểm ở góc phần tư; lỗi: đổi chỗ hoành độ và tung độ.
5. **Đồ thị của hàm số**: một điểm thuộc đồ thị khi toạ độ thoả công thức; đọc sản lượng từ Hình 7.1 và trả lời "tháng nào tiêu thụ ít nhất"; lỗi: đọc giá trị trên trục hoành như thể là tần số.

Widget đề xuất: mặt phẳng toạ độ chạm/kéo để đặt điểm, app báo điểm có thuộc đồ thị hay không; mô hình thuần `pointOnGraph(x, y)` kiểm bằng test.

---

## 7. `m8-linear-function` — Hàm số bậc nhất và đồ thị

Toán 8 tập hai, **Bài 28 trang in 47–50 (PDF 48–51)**. Tiền đề `m8-functions-graphs`.
Thuật ngữ: hàm số bậc nhất · đồ thị của hàm số bậc nhất.
Kĩ năng: thiết lập bảng giá trị của hàm số bậc nhất; vẽ đồ thị của hàm số bậc nhất; vận dụng hàm số bậc nhất và đồ thị vào giải quyết một số bài toán thực tiễn.
Dữ liệu SGK: bài mở đầu (in 47) ô tô đi từ bến xe Giáp Bát đến bến xe Bắc Vinh với vận tốc 60 km/h, bến Giáp Bát cách trung tâm Hà Nội 7 km, ba điểm coi như thẳng hàng — khoảng cách d từ ô tô đến trung tâm Hà Nội sau t giờ; định nghĩa in vàng: "Hàm số bậc nhất là hàm số cho bởi công thức y = ax + b, trong đó a, b là các số cho trước và a ≠ 0"; Ví dụ 1: y = kx (k ≠ 0) là hàm bậc nhất với a = k, b = 0; y = −2x + 3 có a = −2, b = 3; HD3 bảng t (giờ) 1/2/3/4/5 ⟶ d (km).

Cụm kỹ năng:
1. **Nhận dạng**: trong các công thức cho sẵn, đâu là hàm bậc nhất (a ≠ 0); lỗi: nhận y = 0·x + 5 hoặc y = x² + 1 là bậc nhất.
2. **Xác định a và b** từ công thức, từ bảng giá trị, và từ tình huống (d = 7 + 60t: a = 60 là vận tốc, b = 7 là khoảng cách ban đầu).
3. **Lập bảng giá trị** rồi **vẽ đồ thị**: hai điểm đủ để vẽ đường thẳng; lỗi: chấm sai do tính giá trị sai dấu.
4. **Đọc đồ thị**: a > 0 thì y tăng khi x tăng, a < 0 thì y giảm; điểm nào thuộc đường thẳng; lỗi: nhìn dốc theo cảm tính.
5. **Thực tế**: cước taxi theo công thức tổng cộng, quãng đường còn lại; lỗi: nhầm "khoảng cách đến trung tâm" với "quãng đường đã đi".

Widget đề xuất: kéo trượt a và b trên mặt phẳng toạ độ để thấy đường thẳng xoay/tịnh tiến, kèm bảng giá trị cập nhật theo — mô hình thuần trả `{a, b, points}`.

---

## 8. `m8-slope` — Hệ số góc của đường thẳng

Toán 8 tập hai, **Bài 29 trang in 51–54 (PDF 52–55)**. Tiền đề `m8-linear-function`; related `m8-linear-eq`.
Thuật ngữ: hệ số góc của đường thẳng.
Kĩ năng: nhận biết khái niệm hệ số góc của đường thẳng y = ax + b (a ≠ 0); sử dụng hệ số góc để nhận biết và giải thích sự cắt nhau hoặc song song của hai đường thẳng cho trước.
Dữ liệu SGK: định nghĩa góc α tạo bởi đường thẳng y = ax + b và trục Ox là góc tạo bởi tia Ax và tia AT, với A là giao điểm của đường thẳng với trục Ox, T là một điểm thuộc đường thẳng và có tung độ dương; chú ý 0° < α < 180° (Hình 7.14 a, b); hộp "Hãy để ý: Dấu của hệ số a và so sánh góc tương ứng với 90°"; HD1 vẽ (d): y = 2x + 1 và (d′): y = −2x + 1 rồi so sánh mỗi góc với 90°.

Cụm kỹ năng:
1. **Đọc hệ số góc từ công thức** y = ax + b ⟶ a là hệ số góc; lỗi: lấy b làm hệ số góc.
2. **Đọc hệ số góc từ đồ thị** (chọn hai điểm nguyên, đếm "lên bao nhiêu / sang bao nhiêu"); lỗi: đảo tử số và mẫu số, quên dấu khi đường đi xuống.
3. **Hệ số góc từ bảng giá trị**: mỗi tăng 1 của x làm y tăng a; lỗi: chia hiệu y cho hiệu x sai thứ tự.
4. **Ý nghĩa thực tế của hệ số góc**: vận tốc trong d = 7 + 60t, đơn giá mỗi km trong cước taxi; lỗi: diễn giải hệ số góc như một số tiền tuyệt đối.
5. **Song song và cắt nhau**: hai đường thẳng song song ⟺ a = a′ và b ≠ b′; trùng nhau ⟺ a = a′ và b = b′; cắt nhau ⟺ a ≠ a′; lỗi: chỉ so b, hoặc quên xét trùng nhau.

Widget đề xuất: **kéo hai điểm** trên mặt phẳng toạ độ để thấy đường thẳng đổi theo và bảng hiện a, b, góc α so với 90° — đúng gợi ý "widget có giá trị dạy học" của chủ đợt. Mô hình thuần: `slopeFromTwoPoints(P, Q)`, `lineFromPoints(P, Q)`, `positionOf(d, d')` trả `'song song' | 'trùng' | 'cắt'`.

---

## 9. Thứ tự và phụ thuộc giữa các agent

```
m8-factoring ──> m8-fractions-alg ──> m8-fractions-alg-ops
                                        m8-linear-eq ──> m8-word-problems
                     m8-functions-graphs ──> m8-linear-function ──> m8-slope
```

Ba chuỗi độc lập, chạy song song được. Manifest đã xếp thứ tự để điều kiện "prerequisite đứng trước trong manifest" luôn đúng, kể cả khi bài tiền đề chưa viết xong.
