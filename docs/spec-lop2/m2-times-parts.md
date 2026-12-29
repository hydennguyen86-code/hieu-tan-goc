# SPEC — `m2-times-parts`

- **Tên Việt:** Thừa số, tích, số bị chia, số chia, thương
- **Tên Anh:** Names of the parts in multiplying and dividing
- **Lớp / Môn:** Lớp 2 · Toán (`grade: 2, subject: 'math'`)
- **Trạng thái đối chiếu:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT).

## 1. Ý chính
- Trong phép nhân, các số được nhân là **thừa số** (`factor`), kết quả là **tích** (`product`); biểu thức như `2 × 6` cũng gọi là **tích của 2 và 6**.
- Trong phép chia, số đem chia là **số bị chia** (`dividend`), số đứng sau dấu chia là **số chia** (`divisor`), kết quả là **thương** (`quotient`); biểu thức như `10 : 5` cũng gọi là **thương của 10 và 5**.
- Nghĩa phép nhân giữ nhất quán với `m2-times-2-5`: `a × b` là `a` được lấy `b` lần (`b` nhóm đều, mỗi nhóm `a`).
- **Phạm vi:** chỉ bảng nhân 2, bảng nhân 5, bảng chia 2, bảng chia 5; tiếng Việt dùng `:`, tiếng Anh dùng `÷`. Không nêu quy tắc giao hoán, không chia có dư, không chia cho 0, không tìm thành phần chưa biết.

## 2. Ngộ nhận học sinh lớp 2 thường gặp
- Gọi kết quả phép nhân là tổng.
- Lẫn số bị chia với số chia (tưởng số đứng sau dấu chia là số bị chia).
- Nghe "tích của 5 và 7" mà đem cộng (`5 + 7 = 12`).
- Nghe "thương" mà đem trừ (`20 − 5` hoặc `18 − 2 = 16`).
- Đếm nhầm thừa hoặc thiếu một nhóm.

## 3. Trò tương tác (`m2-times-parts/sort`)
- **Gắn tên kèm hình nhóm đều:** 4 phép tính không xen kẽ đều (`2 × 4`, `5 × 4`, `20 : 2`, `15 : 5`); các thẻ tên gọi được xáo thứ tự khác với thứ tự số trong phép tính (`[Tích, Thừa số]` và `[Thương, Số bị chia, Số chia]`). Gắn đúng mỗi số thì phần hình nhóm tương ứng sáng lên.
- **Thẻ Đoán trước:** đang có 2 nhóm 5 (`5 × 2 = 10`), thêm 1 nhóm 5 nữa thì tích tăng thêm mấy (`1`, `5` hay `10`)? Con đoán trước rồi bấm `Thêm nhóm`.
- **Hàm thuần (`model`):** `parts(a, op, b)`, `addGroup(size, groups)`.

## 4. Nguồn tham khảo & tính nguyên bản
- **Chương trình tham khảo:** Chương trình Giáo dục phổ thông môn Toán 2018 (ban hành kèm Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo), mạch Số và phép tính lớp 2 (nhận biết thừa số, tích, số bị chia, số chia, thương trong phạm vi bảng nhân/chia 2 và 5).
- **Tính nguyên bản:** Toàn bộ văn bản song ngữ, hình vẽ SVG, mã nguồn widget và bộ kiểm thử đều được biên soạn mới 100%, không sao chép hay chuyển thể từ nguồn bên ngoài.

## 5. Đề xuất 2 kĩ năng (mọi câu hỏi xuất hiện đúng 1 lần)

| Mã kĩ năng | Tên Việt | Tên Anh | Danh sách id câu |
|---|---|---|---|
| `m2-tp-mul` | Nhận biết và dùng thừa số, tích | Identify and use factors and product | `w-mul`, `p1`, `p4`, `a2` |
| `m2-tp-div` | Nhận biết và dùng số bị chia, số chia, thương | Identify and use dividend, divisor and quotient | `w-div`, `p2`, `p3`, `a1` |

*(8 câu, mỗi câu có mặt đúng một lần; câu mở bài không tính.)*


## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
