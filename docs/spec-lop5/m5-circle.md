# SPEC-m5-circle — Hình tròn: chu vi và diện tích

- **Trạng thái đối chiếu**: `CHỜ ĐỐI CHIẾU SGK` (chưa ghi số trang SGK cụ thể).
- **Lớp / Môn**: Toán lớp 5 (`m5-circle`).
- **Tựa bài**: Hình tròn: chu vi và diện tích (`Circles: distance round and area`).

## 1. Ý cốt lõi
1. Bán kính $r$ nối tâm $O$ với một điểm trên đường tròn; đường kính $d$ đi qua tâm $O$, nối hai điểm trên đường tròn và $d = r \times 2$.
2. Chu vi hình tròn ($C$) là độ dài đường viền bao quanh, dài hơn 3 lần đường kính một chút: $C = d \times 3,14 = r \times 2 \times 3,14$ (nêu rõ $3,14$ là giá trị gần đúng; không dùng ký hiệu $\pi$, không nói "vô hạn").
3. Diện tích hình tròn ($S$) là số ô vuông đơn vị phủ kín bên trong: $S = r \times r \times 3,14$ (minh hoạ bằng cách cắt hình tròn thành 12 miếng bằng nhau rồi xếp xen kẽ thành gần giống hình chữ nhật dài $r \times 3,14$, rộng $r$).
4. Phân biệt đơn vị: chu vi dùng đơn vị độ dài (`cm`, `dm`, `m`), diện tích dùng đơn vị diện tích (`cm²`, `dm²`, `m²`).

## 2. Hiểu nhầm thường gặp
- Lấy bán kính nhân $3,14$ để tìm chu vi mà quên nhân $2$.
- Lấy đường kính thay bán kính khi tính diện tích ($d \times d \times 3,14$).
- Nhầm $r \times r$ với $r \times 2$.
- Nghĩ bán kính gấp đôi thì diện tích chỉ gấp đôi (thực tế gấp $2 \times 2 = 4$ lần).
- Nhầm đơn vị `cm` và `cm²` hoặc nhầm việc cần tính chu vi với việc cần tính diện tích.

## 3. Kiểm tra lại mọi phép tính bằng 2 cách
- `d = 4 cm` (widget): Cách 1: $4 \times 3,14 = 12,56\text{ cm}$. Cách 2: $4 \times 3 + 4 \times 0,14 = 12 + 0,56 = 12,56\text{ cm}$.
- `d = 5 cm` (widget): Cách 1: $5 \times 3,14 = 15,7\text{ cm}$. Cách 2: $10 \times 3,14 : 2 = 31,4 : 2 = 15,7\text{ cm}$.
- `d = 8 cm` (widget): Cách 1: $8 \times 3,14 = 25,12\text{ cm}$. Cách 2: $2 \times 12,56 = 25,12\text{ cm}$.
- `d = 10 cm` (widget): Cách 1: $10 \times 3,14 = 31,4\text{ cm}$. Cách 2: dịch dấu phẩy sang phải 1 hàng được $31,4\text{ cm}$.
- `c-circ-1` (`d = 6 cm`): Cách 1: $6 \times 3,14 = 18,84\text{ cm}$. Cách 2: $6 \times 3 + 6 \times 0,14 = 18 + 0,84 = 18,84\text{ cm}$.
- `p-circ-r` (`r = 2,5 cm`): Cách 1: $d = 2,5 \times 2 = 5\text{ cm} \Rightarrow C = 5 \times 3,14 = 15,7\text{ cm}$. Cách 2: $2,5 \times 6,28 = 15,70 = 15,7\text{ cm}$.
- `p-area-1` (`r = 3 cm`): Cách 1: $3 \times 3 \times 3,14 = 9 \times 3,14 = 28,26\text{ cm}^2$. Cách 2: $9 \times 3 + 9 \times 0,14 = 27 + 1,26 = 28,26\text{ cm}^2$.
- `p-find-error` (`d = 8 cm`): Bán kính đúng $r = 8 : 2 = 4\text{ cm} \Rightarrow S = 4 \times 4 \times 3,14 = 50,24\text{ cm}^2$. Nam tính $8 \times 8 \times 3,14 = 64 \times 3,14 = 200,96\text{ cm}^2$ ($= 4 \times 50,24\text{ cm}^2$).
- `p-whatif-double` (`r: 2 cm -> 4 cm`): Cách 1: $S_1 = 2 \times 2 \times 3,14 = 12,56\text{ cm}^2$, $S_2 = 4 \times 4 \times 3,14 = 50,24\text{ cm}^2$, tỉ số $50,24 : 12,56 = 4$. Cách 2: $(2r) \times (2r) = 4 \times r \times r$.

## 4. Đề xuất 2 kỹ năng (`m5-ci-*`)
1. `m5-ci-circumference`
   - **Tên VI**: Nhận biết bán kính, đường kính và tính chu vi hình tròn
   - **Tên EN**: Identify radius, diameter and find circle circumference
   - **Câu hỏi**: `hook`, `c-rad-diam`, `c-circ-1`, `p-circ-r`, `a-wheel-turns`
2. `m5-ci-area`
   - **Tên VI**: Tính diện tích hình tròn và phân biệt với chu vi
   - **Tên EN**: Find circle area and distinguish it from circumference
   - **Câu hỏi**: `p-area-1`, `p-find-error`, `p-whatif-double`, `a-pizza`

## 5. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 — Môn Toán (Bộ GD&ĐT, ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch Hình học và Đo lường lớp 5.
- Mọi hình vẽ SVG, câu hỏi, phản hồi và widget `m5-circle/roll` đều biên soạn mới 100%, không dùng lại hay chuyển thể tài nguyên ngoài.

## Sau khi rà
- `p-which-job`: việc phủ kín mặt cần diện tích, việc đi quanh mép cần chu vi.
- `a-pizza`: 10 × 10 × 3,14 = 314 cm²; 5 × 5 × 3,14 × 2 = 157 cm².
- `a-wheel-turns`: 60 × 3,14 × 10 = 1 884 cm = 18,84 m.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa Toán 5 (máy này không có sách).
