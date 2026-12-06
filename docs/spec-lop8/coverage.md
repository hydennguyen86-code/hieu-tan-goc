# Bảng phủ chương trình lớp 8 · Đợt 11

Chủ đợt: Qoder · Nhánh `dot11-lop8` · Gốc `2262fa6` (nhánh tích hợp `qoder-noi-dung`, đã gồm PR #23)
Ngày rà: 05/12/2026. SGK: **Kết nối tri thức với cuộc sống** — ba bản scan trên máy chủ đợt: Toán 8 tập một (126 trang PDF), Toán 8 tập hai, KHTN 8. Ảnh scan có bản quyền nên **không** vào repo; mọi ánh xạ trang dưới đây ghi theo số trang in + số trang PDF của bản scan đó.
Quy ước ánh xạ trang đã xác minh trên cả hai cuốn Toán 8: **số trang in = số trang PDF − 1** (mục lục in trang 3 = PDF trang 4; Bài 21 in trang 4 = PDF trang 5).

Cách đọc bảng: "bài app" là một bài trong `lessons/manifest.js`; "kỹ năng đã có" lấy từ nội dung thật của bài (đã mở `lesson.js`), không lấy từ tên bài. Một bài app có thể phủ nhiều bài SGK, và ngược lại.

## 1. Toán 8

Mục lục gốc Toán 8 (in): tập một — Chương I Đa thức (Bài 1–5, trang 5–27), Chương II Hằng đẳng thức đáng nhớ và ứng dụng (Bài 6–9, trang 29–47), Chương III Tứ giác (Bài 10–14, trang 48–74), Chương IV Định lí Thalès (Bài 15–17, trang 76–89), Chương V Dữ liệu và biểu đồ (Bài 18–20, trang 90–109). Tập hai — Chương VI Phân thức đại số (Bài 21–24, trang 4–25), Chương VII Phương trình bậc nhất và hàm số bậc nhất (Bài 25–29, trang 27–57), Chương VIII Mở đầu về tính xác suất của biến cố (Bài 30–32, trang 59–76), Chương IX Tam giác đồng dạng (Bài 33–37, trang 78–110), Chương X Một số hình khối trong thực tiễn (Bài 38–39, trang 112–123).

App đang có **5 bài Toán 8**: `m8-polynomials`, `m8-poly-ops`, `m8-identities`, `m8-cubes`, `m8-pythagoras`.

| Chủ đề SGK | Bài app đã có | Kỹ năng đã có trong bài app | Phần còn thiếu | Đang làm ở nhánh khác | Ưu tiên |
|---|---|---|---|---|---|
| Ch. I Bài 1 Đơn thức (in 5–10) | `m8-polynomials` | nhận biết đơn thức, hệ số và phần biến, bậc; thu gọn; đơn thức đồng dạng; cộng trừ hai đơn thức đồng dạng; widget thẻ đại diện | không có gì lớn; `ref` mới ghi "Chương I" chưa ghi số bài | PR #20 sửa `m8-polynomials/lesson.js` + test | thấp |
| Ch. I Bài 2 Đa thức (in 11–14) | `m8-polynomials` | hạng tử, đa thức một biến hay nhiều biến, sắp xếp, bậc của đa thức, hệ số tự do | — | như trên | thấp |
| Ch. I Bài 3 Cộng, trừ đa thức (in 15–18) | `m8-poly-ops` | cộng trừ đa thức bằng gom hạng tử đồng dạng, giá trị của đa thức | — | — | thấp |
| Ch. I Bài 4 Nhân đa thức (in 19–21) | `m8-poly-ops` | nhân đơn thức với đa thức, nhân đa thức với đa thức, mô hình diện tích, quy tắc dấu | — | — | thấp |
| Ch. I Bài 5 Chia đa thức cho đơn thức (in 22–26) | `m8-poly-ops` | chia hết khi mọi hạng tử chia được cho đơn thức, rút gọn qua thừa số chung (hình x²·x³ = x⁵) | chia có dư, đa thức nhiều biến | — | thấp |
| Ch. II Bài 6 Hiệu hai bình phương; bình phương một tổng, một hiệu (in 29–33) | `m8-identities` | viết nhanh (a ± b)², a² − b²; chứng minh bằng diện tích; tính nhẩm với số tròn chục | — | PR #20 sửa `m8-identities/lesson.js` + test | thấp |
| Ch. II Bài 7 Lập phương một tổng, một hiệu (in 34–36) | `m8-cubes` | khai triển (a ± b)³ bằng khối hộp; nhận diện 4 hạng tử | — | PR #20 sửa `m8-cubes/lesson.js` + test | thấp |
| Ch. II Bài 8 Tổng và hiệu hai lập phương (in 37–41) | `m8-cubes` | a³ ± b³ = (a ± b)(a² ∓ ab + b²); bài sửa lỗi của bạn Hà | — | như trên | thấp |
| **Ch. II Bài 9 Phân tích đa thức thành nhân tử (in 42–47)** | **chưa có** | chỉ có chiều "viết tích thành tổng" ở `m8-identities`/`m8-cubes`; bài 9 chưa tồn tại | toàn bộ: đặt nhân tử chung; nhóm hạng tử; dùng hằng đẳng thức; phối hợp ba cách; giải phương trình tích dạng 2x² + x = 0 | không có nhánh nào làm | **cao — đợt 11** |
| Ch. III Tứ giác (Bài 10–14, in 48–74) | chưa có | — | tứ giác, hình thang cân, hình bình hành, hình chữ nhật, hình thoi, hình vuông; tính chất và dấu hiệu nhận biết | không | trung bình (đợt sau) |
| Ch. IV Định lí Thalès (Bài 15–17, in 76–89) | chưa có | — | định lí Thalès trong tam giác, đường trung bình, tính chất đường phân giác | không | trung bình |
| Ch. V Dữ liệu và biểu đồ (Bài 18–20, in 90–109) | chưa có | app có `m7-data`, `m8` chưa có bài nào | thu thập và phân loại dữ liệu, biểu diễn bằng bảng/biểu đồ, phân tích số liệu từ biểu đồ | không | trung bình |
| **Ch. VI Bài 21 Phân thức đại số (in 4–7)** | **chưa có** | — | định nghĩa A/B, tử thức và mẫu thức, hai phân thức bằng nhau, **điều kiện xác định**, giá trị của phân thức tại một giá trị của biến | không | **cao — đợt 11** |
| **Ch. VI Bài 22 Tính chất cơ bản (in 8–12)** | **chưa có** | — | tính chất cơ bản; rút gọn phân thức; mẫu thức chung, nhân tử phụ, quy đồng mẫu thức (trường hợp thuận lợi) | không | **cao — đợt 11** |
| **Ch. VI Bài 23 Cộng, trừ phân thức (in 15–19)** | **chưa có** | — | cộng trừ cùng mẫu; quy đồng rồi cộng trừ; tính chất giao hoán, kết hợp; quy tắc dấu ngoặc; bài toán rút gọn kiểu `x/(x+1) − [1/(x−1) + x/(x+1) − 1/(x−1)] = 0` | không | **cao — đợt 11** |
| **Ch. VI Bài 24 Nhân, chia phân thức (in 20–24)** | **chưa có** | — | nhân hai phân thức; phân thức nghịch đảo; chia; rút gọn trước khi nhân; vận dụng tính chất trong tính toán | không | **cao — đợt 11** |
| **Ch. VII Bài 25 Phương trình bậc nhất một ẩn (in 27–32)** | **chưa có** | `m7-order-transpose` ở lớp 7 mới nằm ở nhánh `dot10-lop7-toan7` (chưa gộp) nên chưa dùng làm tiền đề được | quy tắc chuyển vế và quy tắc nhân; nghiệm và tập nghiệm; đưa về dạng ax + b = 0 (quy đồng mẫu, bỏ ngoặc); bài toán lãi tiết kiệm 150 → 159 triệu | không | **cao — đợt 11** |
| **Ch. VII Bài 26 Giải bài toán bằng cách lập phương trình (in 33–36)** | **chưa có** | — | ba bước (lập phương trình / giải / trả lời kèm đối chiếu điều kiện); chọn ẩn và đặt điều kiện; bảng v–t–s; bài toán chuyển động, tiền điện thoại, lãi suất | không | **cao — đợt 11** |
| **Ch. VII Bài 27 Khái niệm hàm số và đồ thị (in 40–46)** | **chưa có** | — | đại lượng phụ thuộc, biến số; tính giá trị từ công thức và từ bảng; mặt phẳng toạ độ, toạ độ một điểm; xác định điểm khi biết toạ độ và ngược lại; đọc đồ thị (H.7.1 tiêu thụ ô tô VAMA) | không | **cao — đợt 11** |
| **Ch. VII Bài 28 Hàm số bậc nhất và đồ thị (in 47–50)** | **chưa có** | — | định nghĩa y = ax + b (a ≠ 0); bảng giá trị; vẽ đồ thị; a > 0 tăng, a < 0 giảm; bài toán ô tô Giáp Bát — Bắc Vinh | không | **cao — đợt 11** |
| **Ch. VII Bài 29 Hệ số góc (in 51–54)** | **chưa có** | — | góc α tạo bởi y = ax + b và trục Ox (0° < α < 180°); tan α = a; hai đường thẳng song song / cắt nhau / trùng nhau; đọc a, b từ đồ thị | không | **cao — đợt 11** |
| Ch. VIII Xác suất (Bài 30–32, in 59–76) | chưa có | app có `m7-probability` ở lớp 7 | kết quả có thể, kết quả thuận lợi, xác suất bằng tỉ số, xác suất thực nghiệm | không | trung bình |
| Ch. IX Tam giác đồng dạng (Bài 33–34, 36–37) | chưa có | `m8-pythagoras` chỉ phủ Bài 35 | hai tam giác đồng dạng, ba trường hợp đồng dạng, trường hợp đồng dạng tam giác vuông, hình đồng dạng | không | trung bình |
| Ch. IX Bài 35 Định lí Pythagore (in 93–97) | `m8-pythagoras` | phát biểu, tính cạnh, ứng dụng đo khoảng cách; `ref` ghi "Chương IX, Bài 35" đúng trang in | — | — | thấp |
| Ch. X Hình chóp (Bài 38–39, in 112–123) | chưa có | — | hình chóp tam giác đều, hình chóp tứ giác đều, diện tích xung quanh, thể tích | không | thấp |

## 2. Khoa học tự nhiên 8

App đang có **11 bài KHTN 8** chia theo môn: Hoá `c8-reactions`, `c8-mole`, `c8-acids-bases`; Vật lí `p8-density`, `p8-pressure`, `p8-lever`, `p8-circuits`; Sinh `b8-digestion`, `b8-circulation`, `b8-breathing`, `b8-ecosystem`. Không bài nào ghi số bài SGK trong `ref` (mới ghi tên chương) — đây là điểm cần bổ sung, nhưng **các tệp này đang bị PR #20 sửa nên đợt 11 không chạm vào**.

| Chủ đề SGK (số bài, trang in) | Bài app đã có | Kỹ năng đã có | Phần còn thiếu | Đang làm ở nhánh khác | Ưu tiên |
|---|---|---|---|---|---|
| Bài 1 Hoá chất, thiết bị phòng thí nghiệm (in 6) | chưa có | — | an toàn hoá chất, kí hiệu cảnh báo | không | thấp |
| Ch. I Bài 2 Phản ứng hoá học (in 11) | `c8-reactions` | biến đổi vật lí vs hoá học, dấu hiệu có phản ứng, phương trình chữ | lập phương trình hoá học, định luật bảo toàn khối lượng | PR #20 sửa `c8-reactions/lesson.js` + `widgets.js` | trung bình |
| Ch. I Bài 3 Mol và tỉ khối chất khí (in 16) | `c8-mole` | mol, khối lượng mol, thể tích mol ở 22,4 L, tỉ khối d = M/M' | — | PR #20 sửa `c8-mole/lesson.js` | thấp |
| Ch. I Bài 4 Dung dịch và nồng độ (in 20) | chưa có | — | nồng độ %, mol/L | không | trung bình |
| Ch. I Bài 5–6 Bảo toàn khối lượng, tính theo phương trình (in 24–30) | chưa có | — | cân bằng phương trình, khối lượng/ mol theo PTHH | không | cao (đợt sau) |
| Ch. I Bài 7 Tốc độ phản ứng và chất xúc tác (in 31) | chưa có | — | yếu tố ảnh hưởng, chất xúc tác | không | thấp |
| Ch. II Bài 8–9 Acid, Base, thang pH (in 35–43) | `c8-acids-bases` | định nghĩa, chỉ thị, thang pH, ứng dụng thực tế | oxide, muối, phân bón hoá học (Bài 10–12, in 44–55) | không | trung bình |
| Ch. III Bài 13–14 Khối lượng riêng (in 56–63) | `p8-density` | D = m/V, bảng chất, đo khối lượng riêng | — | — | thấp |
| Ch. III Bài 15 Áp suất trên một bề mặt (in 64) | `p8-pressure` | p = F/A, tăng giảm áp suất, đơn vị Pa | áp suất chất lỏng và khí quyển (Bài 16, in 67), lực đẩy Archimedes (Bài 17, in 73) | PR #20 và PR #27 đều sửa `p8-pressure` | trung bình |
| Ch. IV Bài 18–19 Moment lực và đòn bẩy (in 76–83) | `p8-lever` | tác dụng làm quay, M = F·d, đòn bẩy ứng dụng | — | — | thấp |
| Ch. V Bài 20–22 Nhiễm điện, dòng điện, mạch điện (in 84–94) | `p8-circuits` | dòng điện, nguồn điện, sơ đồ mạch, chiều dòng điện | nhiễm điện do cọ xát (Bài 20) | không | thấp |
| Ch. V Bài 23–25 Tác dụng dòng điện, cường độ và hiệu điện thế (in 95–104) | chưa có | — | 5 tác dụng của dòng điện, đo I và U, thực hành | không | cao (đợt sau) |
| Ch. VI Bài 26–29 Nhiệt (in 105–122) | chưa có | — | năng lượng nhiệt và nội năng, đo bằng joulemeter, ba cách truyền nhiệt, sự nở vì nhiệt | không | cao (đợt sau) |
| Ch. VII Bài 30–31 Cơ thể người, hệ vận động (in 123–127) | chưa có | — | hệ cơ, hệ xương, tư thế và chống cong vẹo cột sống | không | trung bình |
| Ch. VII Bài 32 Dinh dưỡng và tiêu hoá (in 128) | `b8-digestion` | nhu cầu dinh dưỡng, tiêu hoá cơ học/hoá học, enzymes | — | PR #20 sửa `b8-digestion/lesson.js` | thấp |
| Ch. VII Bài 33 Máu và hệ tuần hoàn (in 135) | `b8-circulation` | thành phần máu, bốn nhóm máu, tuần hoàn nhỏ/lớn | — | PR #20 sửa `b8-circulation/lesson.js` | thấp |
| Ch. VII Bài 34 Hệ hô hấp (in 142) | `b8-breathing` | đường đi không khí, trao đổi khí, hô hấp và môi trường | — | — | thấp |
| Ch. VII Bài 35–40 Bài tiết, điều hoà môi trường trong, thần kinh, nội tiết, da, sinh sản (in 146–169) | chưa có | — | toàn bộ | nhánh `sinh-lop7-lop8` có khung sinh 7–8 nhưng chưa thấy bài nào trong số này | trung bình |
| Ch. VIII Bài 41–44 Môi trường, quần thể, quần xã, hệ sinh thái (in 170–184) | `b8-ecosystem` | nhân tố sinh thái, chuỗi và lưới thức ăn | quần thể, quần xã (Bài 42–43) | PR #20 sửa `b8-ecosystem/lesson.js` | trung bình |
| Ch. VIII Bài 45–47 Sinh quyển, cân bằng tự nhiên, bảo vệ môi trường (in 185–194) | chưa có | — | toàn bộ | không | thấp |

## 3. Kết luận cho đợt 11

- Toán 8 thiếu đúng 9 bài SGK thuộc hai chương đại số HK2 (Ch. VI và Ch. VII) và Bài 9 của Ch. II. Đợt này làm **8 bài**, phủ toàn bộ 6 cụm mà chủ đợt yêu cầu, theo thứ tự phụ thuộc:

| # | id bài | Tên (VI) | SGK | Trang in | Trang PDF |
|---|---|---|---|---|---|
| 1 | `m8-factoring` | Phân tích đa thức thành nhân tử | Bài 9 | 42–47 | 43–48 |
| 2 | `m8-fractions-alg` | Phân thức đại số. Tính chất cơ bản | Bài 21–22 | 4–12 | 5–13 |
| 3 | `m8-fractions-alg-ops` | Cộng, trừ, nhân, chia phân thức đại số | Bài 23–24 | 15–24 | 16–25 |
| 4 | `m8-linear-eq` | Phương trình bậc nhất một ẩn | Bài 25 | 27–32 | 28–33 |
| 5 | `m8-word-problems` | Giải bài toán bằng cách lập phương trình | Bài 26 | 33–36 | 34–37 |
| 6 | `m8-functions-graphs` | Khái niệm hàm số và đồ thị của hàm số | Bài 27 | 40–46 | 41–47 |
| 7 | `m8-linear-function` | Hàm số bậc nhất và đồ thị | Bài 28 | 47–50 | 48–51 |
| 8 | `m8-slope` | Hệ số góc của đường thẳng | Bài 29 | 51–54 | 52–55 |

  `docs/CURRICULUM.md` từng dự kiến `m8-fractions-alg`, `m8-fractions-alg-ops`, `m8-linear-eq`, `m8-functions`, `m8-linear-function`; đợt này giữ nguyên ba id đầu, tách Bài 26 thành `m8-word-problems` và Bài 29 thành `m8-slope` vì cả hai đều đủ nặng để đứng riêng, và đổi `m8-functions` thành `m8-functions-graphs` cho khớp tên SGK ("Khái niệm hàm số **và đồ thị của hàm số**").
- KHTN 8: đợt 11 **không thêm bài mới**, vì 11 bài hiện có đang bị PR #20 sửa và các cụm thiếu lớn nhất (nhiệt, điện, tính theo phương trình) cần một đợt riêng. Bảng trên là căn cứ xếp thứ tự cho đợt sau.
- Tiền đề chỉ được trỏ tới id đã có trong `lessons/manifest.js` của nhánh này. `m7-order-transpose`, `m7-powers` đang ở nhánh `dot10-lop7-toan7` (chưa gộp) nên **không** dùng làm prerequisite; `m8-linear-eq` lấy `m8-poly-ops` + `m7-rational` làm tiền đề.
