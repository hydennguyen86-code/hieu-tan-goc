# SPEC-m5-volume — Thể tích: đếm khối lập phương 1 cm³

- **Trạng thái đối chiếu**: `CHỜ ĐỐI CHIẾU SGK` (chưa ghi số trang SGK cụ thể).
- **Lớp / Môn**: Toán lớp 5 (`m5-volume`).
- **Tựa bài**: Thể tích: đếm khối lập phương 1 cm³ (`Volume: counting 1 cm³ cubes`).

## 1. Ý cốt lõi
1. Thể tích là khoảng không gian mà một vật chiếm.
2. Khối lập phương cạnh 1 cm có thể tích là `1 cm³`.
3. Thể tích hình hộp chữ nhật tính bằng cách đếm số khối trong 1 lớp ($a \times b$) rồi nhân với số lớp ($c$): $V = a \times b \times c$.
4. Đổi đơn vị: `1 dm = 10 cm` nên $1\text{ dm}^3 = 10 \times 10 \times 10 = 1\,000\text{ cm}^3$ và `1 dm³ = 1 lít` nước.
5. Giới hạn phạm vi: mọi cạnh khối trong bài và widget là số tự nhiên $\le 6$; chỉ đổi giữa `cm³`, `dm³` và `lít`; không có hình trụ, không có diện tích xung quanh.

## 2. Hiểu nhầm thường gặp
- Chỉ đếm các khối nhìn thấy ở mặt ngoài mà quên các khối bị khuất phía sau hoặc bên dưới.
- Cộng ba kích thước $a + b + c$ thay vì nhân $a \times b \times c$.
- Đếm số mặt nhìn thấy thay vì số khối.
- Nhầm đơn vị diện tích `cm²` với đơn vị thể tích `cm³`.
- Nghĩ cạnh hình lập phương gấp đôi thì thể tích chỉ gấp đôi (thực tế gấp $2 \times 2 \times 2 = 8$ lần).
- Nghĩ `1 dm³ = 10 cm³` (thực tế `1 000 cm³`).

## 3. Kiểm tra lại mọi phép tính bằng 2 cách
- `hook` (`2 × 2 × 2`): Cách 1: $2 \times 2 \times 2 = 8\text{ khối}$. Cách 2: lớp dưới 4 khối + lớp trên 4 khối = 8 khối.
- Widget `chalk` (`3 × 2 × 2`): Cách 1: $3 \times 2 \times 2 = 12\text{ cm}^3$. Cách 2: mỗi lớp 6 khối × 2 lớp = 12 cm³; số mặt vẽ $= 6 + 6 + 4 = 16$.
- Widget `tea` (`4 × 2 × 3`): Cách 1: $4 \times 2 \times 3 = 24\text{ cm}^3$. Cách 2: mỗi lớp 8 khối × 3 lớp = 24 cm³; số mặt vẽ $= 8 + 12 + 6 = 26$.
- Widget `wood` (`3 × 3 × 3`): Cách 1: $3 \times 3 \times 3 = 27\text{ cm}^3$. Cách 2: mỗi lớp 9 khối × 3 lớp = 27 cm³; số mặt vẽ $= 9 + 9 + 9 = 27$.
- Widget `gift` (`4 × 3 × 3`): Cách 1: $4 \times 3 \times 3 = 36\text{ cm}^3$. Cách 2: mỗi lớp 12 khối × 3 lớp = 36 cm³; số mặt vẽ $= 12 + 12 + 9 = 33$.
- Widget `predict` (`2 cm -> 4 cm`): Cách 1: $V_1 = 2 \times 2 \times 2 = 8$, $V_2 = 4 \times 4 \times 4 = 64$, tỉ số $64 : 8 = 8$. Cách 2: $(2a) \times (2a) \times (2a) = 8 \times a \times a \times a$.
- `c-cuboid-1` (`5 × 2 × 2`): Cách 1: $5 \times 2 \times 2 = 20\text{ cm}^3$. Cách 2: mỗi lớp 10 khối × 2 lớp = 20 cm³.
- `p-composite` (hình ghép 2 lớp): Cách 1 (theo lớp): lớp dưới $4 \times 2 = 8$ khối + lớp trên 3 khối = $11\text{ cm}^3$. Cách 2 (theo bảng số tầng từng cột): $2 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 11\text{ cm}^3$.
- `p-find-error` (`4 × 3 × 2`): Thể tích đúng $4 \times 3 \times 2 = 24\text{ cm}^3$; Lan cộng sai $4 + 3 + 2 = 9\text{ cm}^3$.
- `p-whatif-layer` (`4 × 3`, thêm 1 lớp từ 2 lên 3 lớp): Cách 1: $24 + 12 = 36\text{ cm}^3$. Cách 2: $4 \times 3 \times 3 = 36\text{ cm}^3$.

## 4. Đề xuất 2 kỹ năng (`m5-vo-*`)
1. `m5-vo-count-cuboid`
   - **Tên VI**: Đếm khối lập phương 1 cm³ và tính thể tích hình hộp chữ nhật
   - **Tên EN**: Count 1 cm³ unit cubes and find cuboid volume
   - **Câu hỏi**: `hook`, `c-cuboid-1`, `p-height`, `p-composite`, `p-find-error`, `p-whatif-layer`
2. `m5-vo-units-real`
   - **Tên VI**: Phân biệt đơn vị cm², cm³, dm³ (lít) và giải toán thể tích thực tế
   - **Tên EN**: Distinguish cm², cm³, dm³ (litres) and solve real-world volume problems
   - **Câu hỏi**: `c-unit-cm2-cm3`, `a-fish-tank`, `a-carton-pack`

## 5. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 — Môn Toán (Bộ GD&ĐT, ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch Hình học và Đo lường lớp 5.
- Mọi hình vẽ SVG khối lập phương, sơ đồ lớp, câu hỏi, phản hồi và widget `m5-volume/pack` đều biên soạn mới 100%, không dùng lại hay chuyển thể tài nguyên ngoài.

## Sau khi rà
- `p-height`: 60 : (5 × 3) = 4 cm.
- `a-fish-tank`: 5 × 3 × 3 = 45 dm³ = 45 lít (bể cao 4 dm, nước cao 3 dm).
- `a-carton-pack`: (6 : 2) × (4 : 2) × (2 : 2) = 6 hộp.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa Toán 5 (máy này không có sách).
