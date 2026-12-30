# SPEC — `m2-left-to-right` (Tính có hai dấu cộng, trừ: từ trái sang phải)

- **Lớp / Môn**: Toán lớp 2 (`grade: 2`, `subject: 'math'`)
- **Trạng thái đối chiếu**: CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT, mạch Số và phép tính Toán lớp 2).

## Ý chính
- Khi phép tính có hai dấu cộng, trừ, ta tính **lần lượt từ trái sang phải**: tính phép bên trái trước, lấy kết quả ở giữa làm tiếp phép bên phải.
- Mỗi dấu cộng hoặc trừ kể đúng một chặng trong câu chuyện (thêm vào, bớt đi) theo đúng thứ tự xảy ra.
- Không nói "làm sai thứ tự thì luôn sai" (vì hai dấu cộng như `30 + 5 + 2` cho kết quả giống nhau), nhưng cứ tính từ trái sang phải thì luôn đúng.
- Đổi chỗ dấu cộng và dấu trừ trong cùng ba số có thể làm thay đổi kết quả cuối cùng.

## Ngộ nhận trọng tâm
1. Với dạng `a − b + c` (như `20 − 8 + 5`), làm phép cộng bên phải trước thành `20 − 13 = 7`.
2. Tưởng phải cộng trước, trừ sau.
3. Tính xong phép bên trái rồi dừng lại, quên làm phép thứ hai.
4. Khi chỉ có một dấu trừ lại trừ cả hai số, hoặc đọc ngược câu chuyện nên ghi đảo dấu.

## Kĩ năng đề xuất (đúng 2 kĩ năng; mọi câu có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-lr-compute` | Tính lần lượt từ trái sang phải | Work out two steps left to right | `w-compute-plain`, `p-compute-carry`, `p-find-error`, `p-swap-signs` |
| `m2-lr-story` | Chọn phép tính và giải bài hai chặng | Match and solve two-step stories | `w-story-expr`, `p-story-shelf`, `a-duck-pond`, `a-apples-two` |

*(Câu `hook` là câu mở bài dự đoán, không nằm trong danh sách tính điểm kĩ năng; tất cả 8 câu có `id` trong `why` check, `practice` và `apply` đều có mặt đúng 1 lần.)*

## Nguồn tham khảo và tính nguyên bản
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT).
- Toàn bộ lời bài, trò `m2-left-to-right/bus`, bộ kiểm thử và hình vẽ SVG đều được biên soạn và vẽ mới 100%.

## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
