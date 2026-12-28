# SPEC — `m2-sum-parts` (Số hạng, tổng; số bị trừ, số trừ, hiệu)

- **Lớp / Môn**: Toán lớp 2 (`grade: 2`, `subject: 'math'`)
- **Trạng thái đối chiếu**: CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT, mạch Số và phép tính Toán lớp 2).

## Ý chính
- Trong phép cộng, các số gộp lại là **số hạng**, kết quả là **tổng**; biểu thức cộng (như `31 + 15`) cũng gọi là tổng của hai số đó.
- Đổi chỗ hai số hạng thì tổng không đổi.
- Trong phép trừ, số ban đầu là **số bị trừ**, phần bớt đi là **số trừ**, kết quả là **hiệu**; biểu thức trừ (như `57 − 24`) cũng gọi là hiệu của hai số đó.
- Phạm vi trong 100 không nhớ; không đổi chỗ số bị trừ và số trừ.

## Ngộ nhận trọng tâm
1. Gọi kết quả phép trừ là tổng.
2. Lẫn số bị trừ với số trừ.
3. Nghe "hiệu của hai số" mà đem cộng hai số lại.
4. Tưởng có thể đổi chỗ số bị trừ và số trừ giống như đổi chỗ hai số hạng.

## Kĩ năng (đúng 2 kĩ năng; mọi câu có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-sp-sum` | Dùng đúng tên số hạng và tổng | Use the names addend and sum | `w-find-sum`, `p-whatif-addend`, `p-connect-word` |
| `m2-sp-diff` | Dùng đúng tên số bị trừ, số trừ và hiệu | Use the names minuend, subtrahend and difference | `w-pick-diff-expr`, `p-find-err`, `p-compute-diff`, `a-basket-subtrahend`, `a-sticks-diff` |

*(Câu `hook` là câu mở bài dự đoán; tất cả 8 câu có `id` trong `why` check, `practice` và `apply` đều có mặt đúng 1 lần.)*

## Nguồn tham khảo và tính nguyên bản
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT).
- Toàn bộ lời bài, widget `m2-sum-parts/labels`, bộ test và hình vẽ SVG đều biên soạn và vẽ mới 100%.


## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
