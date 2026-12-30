# SPEC — `m4-add-fractions`: Cộng, trừ phân số (Toán lớp 4)

## 1. Ý chính
1. Mẫu số cho biết các phần to nhỏ thế nào; chỉ cộng, trừ được khi các phần **cùng cỡ**.
2. Hai phân số cùng mẫu số: cộng hoặc trừ tử số, giữ nguyên mẫu số.
3. Hai phân số khác mẫu số (mẫu này chia hết cho mẫu kia, mẫu 2..12): chia lại (quy đồng) cho cùng cỡ phần rồi mới cộng, trừ.
4. Ước lượng và so kết quả với 1 cả băng để kiểm tra tính hợp lí.

## 2. Ngộ nhận thường gặp
- Cộng cả tử lẫn mẫu (`1/4 + 2/4 = 3/8`).
- Khác mẫu số nhưng vẫn cộng/trừ thẳng tử số mà không chia lại.
- Quy đồng chỉ đổi mẫu số, quên nhân tử số tương ứng.
- Trừ cả mẫu số (`9/10 − 1/5 = 8/5`).
- Nghĩ tổng hai phân số có thể bé hơn một trong hai phân số thành phần.

## 3. Kiểm tra tính toán 2 cách
| Câu / Đề | Cách 1 (chia lại cùng mẫu) | Cách 2 (đếm ô trên băng / quy đổi thập phân kiểm chéo) |
|---|---|---|
| `c-same-add`: `2/7 + 3/7` | `(2 + 3)/7 = 5/7` | 2 ô + 3 ô = 5 ô trong 7 ô (`5/7`) |
| `c-same-sub`: `7/9 − 2/9` | `(7 − 2)/9 = 5/9` | 7 ô bớt 2 ô còn 5 ô trong 9 ô (`5/9`) |
| `p-first-step`: `2/3 + 1/6` | `4/6 + 1/6 = 5/6` | `(2×6 + 1×3)/(3×6) = 15/18 = 5/6` |
| `p-diff-sub`: `9/10 − 1/5` | `9/10 − 2/10 = 7/10` | `(9×5 − 1×10)/(10×5) = 35/50 = 7/10` |
| `p-whatif-one`: `3/4 + 1/2` | `3/4 + 2/4 = 5/4 > 4/4 = 1` | `3/4` thiếu `1/4` là đủ `1`, mà `1/2 = 2/4 > 1/4` nên `> 1` |

## 4. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018, Bộ GD&ĐT), mạch Số và phép tính lớp 4 (cộng, trừ hai phân số cùng mẫu và khác mẫu dạng mẫu này chia hết cho mẫu kia).
- Toàn bộ văn bản song ngữ, hình SVG băng phân số, widget `m4-add-fractions/strips`, câu hỏi và test biên soạn mới 100%, không sao chép hay chuyển thể nguồn ngoài.

## 5. Hai kĩ năng đề xuất (mọi câu có mặt đúng một lần)
1. **`m4-af-same`** — *Cộng, trừ phân số cùng mẫu và ước lượng* (`Add and subtract like fractions, estimate vs 1`)
   - Danh sách câu: `c-same-add`, `c-same-sub`, `p-whatif-one`
2. **`m4-af-diff`** — *Chia lại để cộng, trừ phân số khác mẫu* (`Split and calculate with different denominators`)
   - Danh sách câu: `p-first-step`, `p-diff-sub`, `p-find-error`, `a-book`, `a-ribbon`

## Sau khi rà
- `p-find-error`: 1/4 = 3/12, 3/12 + 5/12 = 8/12.
- `a-book`: 1/2 + 3/10 = 5/10 + 3/10 = 8/10, còn 2/10.
- `a-ribbon`: 7/8 − 1/2 = 7/8 − 4/8 = 3/8 m; cần 1/4 = 2/8 m; thừa 1/8 m.
- Trò chơi: đáp án đúng viết theo số phần con đã chọn (1/4 + 2/4 chia 8 phần thì ghi 6/8).
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 4 (máy này không có sách).
