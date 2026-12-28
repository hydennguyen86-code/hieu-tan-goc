# SPEC: `m2-numbers-1000` — Các số đến 1 000

## 1. Ý chính
- Quy tắc đổi hệ thập phân: 10 đơn vị = 1 chục, 10 chục = 1 trăm, 10 trăm = 1 nghìn (`1 000` ở bản Việt, `1,000` ở bản Anh).
- Mỗi chữ số trong số có ba chữ số đứng ở một hàng riêng (hàng trăm, hàng chục, hàng đơn vị) và mang giá trị theo vị trí đó.
- Chữ số `0` giữ chỗ cho hàng trống (ví dụ `305` đọc là *ba trăm linh năm*; bỏ chữ số 0 sẽ thành `35`).
- So sánh hai số có ba chữ số bắt đầu từ hàng trăm trước, rồi đến hàng chục, cuối cùng mới đến hàng đơn vị.

## 2. Ngộ nhận lớp 2 cần xử lí
- Nghe *ba trăm linh năm* nhưng viết `3 005` hoặc `35` (`hook`, `a-seats`).
- Quên chữ số `0` giữ chỗ hàng chục hoặc đặt sai chữ số hàng đơn vị sang hàng chục (`w-place-zero`, `p-read-num`).
- Nghĩ 1 trăm là 10 đơn vị hoặc 10 hộp 10 viên là 20 viên (`callout`, `p-connect-tens`).
- Đếm tiếp sau `399` lại viết `3 100` thay vì đổi 10 chục lên `400` (`p-after-399`).
- So sánh số có ba chữ số từ chữ số cuối thay vì từ hàng trăm (`w-compare-place`, `a-pages`).

## 3. Nguồn và phiên bản tham khảo
- **Chương trình Giáo dục phổ thông môn Toán** (ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT), mạch *Số và phép tính* lớp 2: *Các số trong phạm vi 1 000* (đọc, viết, cấu tạo thập phân, so sánh các số đến 1 000).
- **Trạng thái đối chiếu SGK:** `CHỜ ĐỐI CHIẾU SGK` — chưa có bản in/PDF SGK Toán 2 *Kết nối tri thức với cuộc sống* trên máy.
- **Bản quyền:** Toàn bộ lời bài, hình SVG, câu hỏi và widget `m2-numbers-1000/blocks` đều soạn mới 100%, không dùng lại hay chuyển thể từ nguồn ngoài.

## 4. Đề xuất 2 kĩ năng (mọi câu hỏi có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-nk-read` | Đọc, viết và cấu tạo số đến 1 000 | Reading, writing and place value to 1,000 | `w-place-zero`, `p-after-399`, `p-connect-tens`, `p-read-num`, `a-seats` |
| `m2-nk-cmp` | Thêm trăm và so sánh số đến 1 000 | Adding hundreds and comparing to 1,000 | `w-compare-place`, `p-add-hundred`, `a-pages` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số: câu lớp 2 cần hình đếm được, bộ sinh chưa vẽ hình. Không dùng PhET, không lấy ý từ nguồn mở. Yêu cầu cần đạt của Toán 2 chưa có danh sách trong `js/skill-map.js`.
