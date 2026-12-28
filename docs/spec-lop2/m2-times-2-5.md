# SPEC: `m2-times-2-5` — Nhân, chia: bảng 2 và bảng 5

## 1. Ý chính
- Phép nhân là cách viết gọn khi cộng nhiều nhóm **bằng nhau**.
- Quy ước Toán 2: `a × b` nghĩa là **a được lấy b lần** (số vật mỗi nhóm đứng trước, số nhóm đứng sau; tiếng Anh: *a taken b times*).
- Bảng nhân 2 đếm thêm 2; bảng nhân 5 đếm thêm 5 (tích luôn tận cùng là 0 hoặc 5).
- Phép chia giải hai tình huống: chia đều (tìm số vật mỗi phần) và chia theo nhóm (tìm số nhóm), và tìm ngược lại từ bảng nhân 2, bảng nhân 5 (thương và thừa số ≤ 10).

## 2. Ngộ nhận lớp 2 cần xử lí
- Các nhóm không bằng nhau vẫn viết thành phép nhân (`p-unequal`, `callout`).
- Đảo ngược số vật mỗi nhóm với số nhóm, hoặc nhầm `5 × 3` thành `5 + 3` (`w-mul-meaning`, `a-chopsticks`).
- Thêm 1 đĩa nhưng chỉ cộng thêm 1 quả thay vì cộng thêm 5 quả (`p-add-plate`).
- Đếm sót hoặc dư một nhóm khi chia, hoặc nhầm thiếu với thừa (`w-div-share`, `p-div-group`, `a-notebooks`).

## 3. Nguồn và phiên bản tham khảo
- **Chương trình Giáo dục phổ thông môn Toán** (ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT), mạch *Số và phép tính* lớp 2: *Phép nhân, phép chia* (bảng nhân 2, bảng nhân 5, bảng chia 2, bảng chia 5).
- **Trạng thái đối chiếu SGK:** `CHỜ ĐỐI CHIẾU SGK` — chưa có bản in/PDF SGK Toán 2 *Kết nối tri thức với cuộc sống* trên máy.
- **Bản quyền:** Toàn bộ lời bài, hình SVG, câu hỏi và widget `m2-times-2-5/plates` đều soạn mới 100%, không dùng lại hay chuyển thể từ nguồn ngoài.

## 4. Đề xuất 2 kĩ năng (mọi câu hỏi có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-tm-mul` | Phép nhân bảng 2 và bảng 5 | Multiplication tables of 2 and 5 | `w-mul-meaning`, `p-unequal`, `p-add-plate`, `p-connect-add`, `a-chopsticks` |
| `m2-tm-div` | Phép chia bảng 2 và bảng 5 | Division by 2 and 5 | `w-div-share`, `p-div-group`, `a-notebooks` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số: câu lớp 2 cần hình đếm được, bộ sinh chưa vẽ hình. Không dùng PhET, không lấy ý từ nguồn mở. Yêu cầu cần đạt của Toán 2 chưa có danh sách trong `js/skill-map.js`.
