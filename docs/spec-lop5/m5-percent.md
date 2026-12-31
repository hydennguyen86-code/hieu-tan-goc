# SPEC: m5-percent — Phần trăm: mấy phần của 100? (Toán lớp 5)

## 1. Ý chính và phạm vi lớp 5
- **Đối tượng**: Học sinh lớp 5 (10–11 tuổi), đã biết nhân chia số thập phân ở mức vừa.
- **4 ý cốt lõi**:
  1. `1%` là 1 phần trong 100 phần bằng nhau: `1% = 1/100 = 0,01`.
  2. Tìm tỉ số phần trăm của hai số: lấy số phần chia cho số cả rồi nhân 100 và viết thêm `%`.
  3. Tìm `a%` của một số: chia số đó cho 100 rồi nhân `a`.
  4. Mốc quen thuộc: `100%` là tất cả, `50%` là một nửa, `25%` là một phần tư, `10%` là một phần mười.
- **Phạm vi**: Phần trăm từ `1%` đến `100%`, kết quả là số tự nhiên hoặc số thập phân 1 chữ số; không tìm một số khi biết phần trăm của nó (lớp 6), không lãi suất, không phần trăm trên 100, không giảm giá chồng giảm giá.

## 2. Ngộ nhận thường gặp được xử lý
- *25% là 25 cái bất kể tổng bao nhiêu*: `hook` (hộp 20 cái vs hộp 40 cái).
- *Bên nào nhiều cái hơn thì phần trăm cao hơn*: `explore` (túi 6/10 = 60% vs 10/25 = 40%).
- *5% viết thành 0,5*: `c-dec-pct` và thẻ `myth` (`5% = 0,05` vs `50% = 0,5`).
- *Giảm 15% là trừ 15 nghìn đồng*: `p-find-error` và `a-two-shops`.
- *Quên cộng tìm tổng hoặc đếm nhầm phần bù*: `p-pct-ratio` (18 xoài + 32 ổi = 50 cây), `a-battery` (đã dùng 2/8 giờ → còn 6/8 = 75%).

## 3. Kiểm tra phép tính bằng 2 cách
- `hook`: 25% của 20 = `20 : 4 = 5` (cách 2: `20 : 100 × 25 = 5`); 25% của 40 = `40 : 4 = 10` (cách 2: `40 : 100 × 25 = 10`).
- `c-read-grid`: tô 37 ô, chưa tô `100 − 37 = 63` ô = `63%` (cách 2: 6 hàng trắng và 3 ô lẻ).
- `c-dec-pct`: `5% = 5/100 = 0,05` (cách 2: `5 : 100 = 0,05`).
- `p-pct-ratio`: Tổng `18 + 32 = 50`; cách 1: `18 : 50 × 100% = 0,36 × 100% = 36%`; cách 2: `18/50 = 36/100 = 36%`.
- `p-pct-of`: Cách 1: `120 : 100 × 35 = 1,2 × 35 = 42`; cách 2: `10% = 12`, `30% = 36`, `5% = 6` → `36 + 6 = 42`.
- `p-find-error`: Cách 1: `80 : 100 × 15 = 12` nghìn (phải trả `68` nghìn ≠ `65`); cách 2: `10% = 8`, `5% = 4` → giảm `12` nghìn.
- `a-battery`: Cách 1: còn `8 − 2 = 6` giờ → `6 : 8 × 100% = 75%`; cách 2: đã dùng `2/8 = 1/4 = 25%` → còn `100% − 25% = 75%`.

## 4. Nguồn tham khảo & bản quyền
- Chương trình GDPT 2018 môn Toán lớp 5 (TT 32/2018/TT-BGDĐT).
- Lời văn, hình SVG, widget `m5-percent/grid` và 9 câu hỏi biên soạn mới 100%, không sao chép nguồn ngoài (`CHỜ ĐỐI CHIẾU SGK`).

## 5. Hai kĩ năng đề xuất (mỗi câu có mặt đúng 1 lần)
1. **`m5-pc-meaning`** — *Hiểu ý nghĩa phần trăm, đọc lưới 100 ô và đổi phần trăm ↔ số thập phân* (*Understand per cent, 100-grids and decimal conversion*):
   - `c-read-grid`, `c-dec-pct`, `p-find-error`
2. **`m5-pc-apply`** — *Tìm tỉ số phần trăm, tìm a% của một số và so sánh trong thực tế* (*Find percentages, a% of a number and real-world comparisons*):
   - `p-pct-ratio`, `p-pct-of`, `p-whatif-club`, `a-two-shops`, `a-battery`

## Sau khi rà
- `p-whatif-club`: 10/40 = 25%; 10/50 = 20%.
- `a-two-shops`: A bớt 25% của 240 = 60, còn 180; B còn 190; A rẻ hơn 10 nghìn đồng.
- Trò chơi không còn ghi sẵn số ô đỏ, con tự đếm trên lưới.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
