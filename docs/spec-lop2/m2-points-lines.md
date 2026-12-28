# SPEC — `m2-points-lines`

- **Tên Việt:** Điểm, đoạn thẳng, đường thẳng, ba điểm thẳng hàng
- **Tên Anh:** Points, line segments and straight lines
- **Lớp / Môn:** Lớp 2 · Toán (`grade: 2, subject: 'math'`)
- **Trạng thái đối chiếu:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).

## 1. Ý chính
- **Điểm** là một dấu chấm nhỏ, được đặt tên bằng chữ in hoa (ví dụ: A, B, C).
- **Đoạn thẳng** nối hai điểm và dừng lại ở đúng hai điểm đó; tên gọi AB và BA cùng chỉ một đoạn thẳng.
- **Đường thẳng** đi qua hai điểm và kéo dài mãi về cả hai phía (trên giấy chỉ vẽ một phần chạy sát mép khung); phân biệt với đường cong (nhắc một lần để đối chiếu).
- **Ba điểm thẳng hàng** khi cả ba điểm cùng nằm trên một đường thẳng, bất kể nằm ngang, nằm xiên hay thẳng đứng; có thể đặt mép thước thẳng để kiểm tra.
- **Ngoài phạm vi (không dạy trong bài):** tia, góc, trung điểm, điểm ở giữa, đo độ dài đoạn thẳng.

## 2. Ngộ nhận học sinh lớp 2 thường gặp
- Tưởng đường thẳng chỉ dài tới mép giấy là dừng.
- Tưởng đường nằm xiên hoặc thẳng đứng thì không phải đường thẳng, hoặc ba điểm nằm xiên không thể thẳng hàng.
- Tưởng ba điểm nhìn "gần thẳng" cũng là thẳng hàng.
- Tưởng đoạn thẳng AB và đoạn thẳng BA là hai đoạn khác nhau.

## 3. Trò tương tác (`m2-points-lines/ruler`)
- **Bảng điểm & Đặt thước:** 7 điểm (`A, B, C, D, E, G, H`) có cả bộ thẳng hàng nằm ngang, thẳng đứng và nằm xiên; mọi bộ không thẳng hàng đều lệch khỏi đường thẳng tối thiểu 53 đơn vị (vượt xa ngưỡng 30 đơn vị). Con chạm chọn 3 điểm bằng nút rồi bấm `Đặt thước`.
- **Thẻ Đoán trước:** 3 điểm nằm xiên (`M, N, P`) thẳng hàng; con đoán trước rồi mới bấm `Đặt thước` để kiểm chứng.
- **Hàm thuần (`model`):** `collinear(a, b, c)`, `distToLine(a, b, c)`, `lineEnds(a, b, box)`.

## 4. Nguồn tham khảo & tính nguyên bản
- **Chương trình tham khảo:** Chương trình Giáo dục phổ thông môn Toán 2018 (ban hành kèm Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo), mạch Hình học và Đo lường lớp 2 (yêu cầu cần đạt: nhận biết điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng).
- **Tính nguyên bản:** Toàn bộ văn bản song ngữ, hình vẽ SVG, mã nguồn widget và bộ kiểm thử đều được biên soạn mới 100%, không sao chép hay chuyển thể từ nguồn bên ngoài.

## 5. Đề xuất 2 kĩ năng (mọi câu hỏi xuất hiện đúng 1 lần)

| Mã kĩ năng | Tên Việt | Tên Anh | Danh sách id câu |
|---|---|---|---|
| `m2-pt-identify` | Nhận biết điểm, đoạn thẳng và đường thẳng | Identify points, line segments and straight lines | `w-seg`, `p1`, `p3`, `a2` |
| `m2-pt-collinear` | Nhận biết ba điểm thẳng hàng | Recognise three collinear points | `w-col`, `p2`, `p4`, `a1` |

*(8 câu, mỗi câu có mặt đúng một lần; câu mở bài không tính. `a2` đã đổi thành cạnh bàn học: nhận ra đoạn thẳng ngoài đời.)*


## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
