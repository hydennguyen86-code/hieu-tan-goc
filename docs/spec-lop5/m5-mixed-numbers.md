# SPEC — `m5-mixed-numbers`: Hỗn số: mấy cái nguyên và mấy phần

## 1. Phạm vi & đối chiếu chương trình
- **Môn / Lớp:** Toán lớp 5 (người học 10–11 tuổi).
- **Trạng thái SGK:** **CHỜ ĐỐI CHIẾU SGK** (máy không có sách Toán 5). Soạn theo yêu cầu cần đạt của **Chương trình GDPT 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT)**: nhận biết hỗn số (phần nguyên, phần phân số bé hơn 1), đọc/viết hỗn số, chuyển đổi giữa hỗn số và phân số lớn hơn 1, so sánh hai hỗn số và xác định hỗn số trên tia số.
- **Phạm vi số:** mẫu số từ 2 đến 10, phần nguyên từ 1 đến 5; không cộng trừ nhân chia hai hỗn số, không hỗn số âm.
- **Nguồn & bản quyền:** 100% nguyên bản (văn bản, hình SVG, trò chơi `m5-mixed-numbers/trays` tự soạn; không sao chép hay chuyển thể hình, câu hỏi hay mô phỏng từ nguồn ngoài).

## 2. Bốn ý chính
1. Hỗn số gồm phần nguyên ở trước và phần phân số bé hơn 1 ở sau (đọc kiểu "2 và 1/4").
2. Đổi hỗn số sang phân số: đếm tổng số phần bằng nhau trong các cái nguyên và phần lẻ.
3. Đổi phân số lớn hơn 1 sang hỗn số: gom đủ số phần bằng nhau thành từng cái nguyên, phần dư đứng sau.
4. So sánh hai hỗn số: nhìn phần nguyên trước; phần nguyên lớn hơn thì hỗn số lớn hơn.

## 3. Ngộ nhận cần tháo gỡ
- Nhầm "2 và 1/4" là `2 × 1/4` thay vì `2 + 1/4`.
- Đổi `2 và 3/8` thành `23/8` bằng cách ghép chữ số thay vì đổi 2 nguyên ra 16 phần tám.
- Để phần phân số lớn hơn 1 (như `3 và 7/4` hoặc `3 và 5/4`) mà chưa gom thêm cái nguyên.
- So sánh phần phân số trước phần nguyên (nghĩ `4 và 6/7` lớn hơn `5 và 1/7`).
- Gộp hai cái bánh to nhỏ khác cỡ thành cùng một hỗn số.

## 4. Kiểm tra phép tính bằng hai cách
| Câu / Ví dụ | Cách 1 (đếm miếng / gom bánh) | Cách 2 (công thức) |
|---|---|---|
| `1 và 3/4` (`hook`) | 1 bánh (4 miếng) + 3 miếng = 7 miếng phần tư | `1 × 4 + 3 = 7 → 7/4` |
| `19/4` (`m5mn-c1`) | 4 bánh dùng 16 miếng, còn dư 3 miếng → `4 và 3/4` | `19 : 4 = 4` dư `3` → `4 và 3/4` |
| `3 và 4/7` (`m5mn-p1`) | 3 bánh × 7 miếng = 21 miếng; 21 + 4 = 25 miếng → `25/7` | `(3 × 7 + 4)/7 = 25/7` |
| `2 và 3/8` (`m5mn-p2`) | 2 bánh = 16 miếng; 16 + 3 = 19 miếng → `19/8` (không phải `23/8`) | `(2 × 8 + 3)/8 = 19/8` |
| `3 và 3/4` thêm `2/4` (`m5mn-p3`) | 3 bánh và 5 miếng phần tư = 4 bánh và 1 miếng → `4 và 1/4` | `15/4 + 2/4 = 17/4` → `4 và 1/4` |
| `2 và 1/2` km với `2 và 3/10` km (`m5mn-a1`) | `1/2 = 5/10` lớn hơn `3/10` | `2,5` lớn hơn `2,3` |
| `2 và 2/5` cốc, ca `1/5` (`m5mn-a2`) | 2 cốc = 10 ca, thêm 2 ca = 12 ca | `(2 × 5 + 2)/5 = 12/5 → 12` ca |

## 5. Hai kĩ năng đề xuất
1. **`m5-mn-convert`**
   - **Tên Việt:** Đọc và đổi hỗn số với phân số
   - **Tên Anh:** Read and convert mixed numbers and fractions
   - **Danh sách id câu:** `m5mn-c1`, `m5mn-p1`, `m5mn-p2`, `m5mn-p3`, `m5mn-a2`
2. **`m5-mn-compare`**
   - **Tên Việt:** So sánh và đặt hỗn số trên tia số
   - **Tên Anh:** Compare and place mixed numbers on a number line
   - **Danh sách id câu:** `m5mn-c2`, `m5mn-p4`, `m5mn-a1`

*(Mọi câu hỏi có id trong bài đều xuất hiện đúng một lần: 8/8 câu.)*

## Claude sửa khi ghép
Chưa đối chiếu sách giáo khoa. Các câu được thay ghi trong mô tả bản nháp của lô 265.
