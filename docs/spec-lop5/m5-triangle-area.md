# SPEC: m5-triangle-area — Diện tích hình tam giác và hình thang (Toán lớp 5)

## 1. Ý chính và phạm vi lớp 5
- **Đối tượng**: Học sinh lớp 5 (10–11 tuổi).
- **4 ý cốt lõi**:
  1. Đường cao là đoạn thẳng kẻ từ đỉnh vuông góc với đáy (hoặc đường thẳng kéo dài của đáy ở tam giác tù).
  2. Hai tam giác bằng nhau (một hình cắt theo đường cao) ghép thành hình chữ nhật có diện tích `a × h`, nên diện tích tam giác là `S = a × h : 2`.
  3. Hình thang cắt theo đường chéo thành hai tam giác đáy `a` và đáy `b`, cùng chiều cao, nên diện tích hình thang là `S = (a + b) × h : 2`.
  4. Đáy và chiều cao phải cùng đơn vị đo trước khi tính; đơn vị diện tích là `cm²`, `m²`.
- **Phạm vi**: Số tự nhiên hoặc số thập phân 1 chữ số, kết quả gọn; có tam giác nhọn, vuông và **1 tam giác tù** có đường cao nằm ngoài; không dùng công thức Hê-rông, không tìm ngược cạnh đáy.

## 2. Ngộ nhận thường gặp được xử lý
- *Hai tam giác cùng đáy và cùng chiều cao nhưng nghiêng khác nhau thì diện tích khác nhau*: mục Đoán trước của widget `m5-triangle-area/shear`.
- *Lấy cạnh bên thay cho đường cao*: `c-height` (tam giác tù) và `c-tri-area` (cạnh bên 6 cm làm mồi).
- *Quên chia 2*: thẻ `myth`, `c-tri-area`, `p-trap-area`, `a-rice-field`.
- *Hình thang chỉ lấy đáy lớn × chiều cao : 2*: `p-find-error` và `a-rice-field`.
- *Lẫn đơn vị `dm` và `cm`*: `p-tri-units`.

## 3. Kiểm tra phép tính bằng 2 cách
- `c-tri-area`: Đáy 8 cm, cao 5 cm (bỏ cạnh bên 6 cm): cách 1: `8 × 5 : 2 = 20 cm²`; cách 2: hình chữ nhật `8 × 5 = 40 cm²`, chia đôi được `20 cm²`.
- `p-tri-units`: Đáy `1,2 dm = 12 cm`, cao `6 cm`: cách 1: `12 × 6 : 2 = 36 cm²`; cách 2: đổi `6 cm = 0,6 dm` → `1,2 × 0,6 : 2 = 0,36 dm² = 36 cm²`.
- `p-trap-area`: Đáy 5 cm, 9 cm, cao 4 cm: cách 1: `(5 + 9) × 4 : 2 = 28 cm²`; cách 2: tách thành hình chữ nhật `5 × 4 = 20` + hai tam giác bên `(4 × 4) : 2 = 8` → `28 cm²`.
- `p-find-error`: Đáy 4 cm, 8 cm, cao 5 cm: đúng là `(4 + 8) × 5 : 2 = 30 cm²` (cách 2: `4 × 5 + 4 × 5 : 2 = 30 cm²`), khác `8 × 5 : 2 = 20 cm²`.
- `a-pennant`: 2 lá cờ đáy 24 cm, cao 35 cm: cách 1: 1 lá `24 × 35 : 2 = 420 cm²` → 2 lá `420 × 2 = 840 cm²`; cách 2: 2 tam giác bằng nhau ghép thành 1 hình chữ nhật `24 × 35 = 840 cm²`.
- `a-rice-field`: Đáy 18 m, 26 m, cao 15 m: cách 1: `(18 + 26) × 15 : 2 = 44 × 15 : 2 = 330 m²`; cách 2: hình chữ nhật `18 × 15 = 270 m²` + phần tam giác `(8 × 15) : 2 = 60 m²` → `330 m²`.

## 4. Nguồn tham khảo & bản quyền
- Chương trình GDPT 2018 môn Toán lớp 5 (TT 32/2018/TT-BGDĐT).
- Lời văn, hình SVG, widget `m5-triangle-area/shear` và 9 câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài (`CHỜ ĐỐI CHIẾU SGK`).

## 5. Hai kĩ năng đề xuất (mỗi câu có mặt đúng 1 lần)
1. **`m5-ta-triangle`** — *Xác định đường cao và tính diện tích hình tam giác* (*Identify triangle height and calculate triangle area*):
   - `c-height`, `c-tri-area`, `p-tri-units`, `p-whatif-base`, `a-pennant`
2. **`m5-ta-trapezium`** — *Tính diện tích hình thang và giải bài toán thực tế* (*Calculate trapezium area and solve real-world problems*):
   - `p-trap-area`, `p-find-error`, `a-rice-field`

## Sau khi rà
- `hook`: đường cao chia tờ giấy thành hai hình chữ nhật, tam giác chiếm nửa mỗi hình nên bằng đúng nửa tờ.
- `p-whatif-base`: đáy 6, cao 4 → 12 cm²; đáy 12, cao 2 → 12 cm².
- `a-rice-field`: 330 m², mỗi bao 100 m² nên cần 4 bao.
- Không dùng diện tích hình bình hành vì lớp 5 chưa học công thức đó.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
