# SPEC — `m5-measure-decimals` (2 m 5 cm là mấy mét?)

## 1. Phạm vi và ý chính
- **Môn / Lớp:** Toán lớp 5 (Chương trình GDPT 2018 — CHỜ ĐỐI CHIẾU SGK).
- **Ý chính:**
  1. Số đo gồm hai đơn vị viết gọn được thành một số thập phân theo đơn vị lớn.
  2. Đổi phần đơn vị nhỏ ra phân số thập phân của đơn vị lớn (ví dụ: 5 cm = 5/100 m = 0,05 m).
  3. Cột đơn vị ở giữa bị trống phải viết chữ số 0 giữ chỗ (2 m 5 cm = 2,05 m, không phải 2,5 m).
  4. Đổi ngược từ số thập phân về hai đơn vị: mỗi chữ số sau dấu phẩy ứng với đúng một hàng đơn vị nhỏ dần (1,3 m = 1 m 3 dm = 1 m 30 cm).

## 2. Ngộ nhận cần tháo gỡ
- Bỏ quên số 0 giữ chỗ khi cột giữa trống (`2 m 5 cm = 2,5 m`, `3 kg 40 g = 3,4 kg`).
- Nghĩ số có nhiều chữ số hơn thì đo được dài hơn (`1,45 m > 1,5 m`).
- Đổi ngược sai hàng (`1,3 m = 1 m 3 cm` thay vì `1 m 30 cm`).
- Coi 1 giờ có 100 phút (chỉ nhắc ở ý 4; bài Số đo thời gian đã có câu riêng).
- Lúc nào cũng thêm đúng một số 0 (`4 kg 5 g = 4,05 kg` thay vì `4,005 kg`).

## 3. Nguồn và bản quyền
- **Tham khảo khung kiến thức:** Chương trình GDPT 2018 môn Toán lớp 5 (ban hành kèm Thông tư 32/2018/TT-BGDĐT); bộ quy chuẩn dự án Hiểu Tận Gốc (`REPO-GOC/docs/SPEC.md`, `REPO-GOC/docs/VIET-STYLE.md`, `REPO-GOC/lessons/m5-time-calc/`, `LUAT-CHUNG-NEON.md`).
- **Tuyên bố nguyên bản:** 100% nội dung bài học, câu hỏi, đồ hoạ SVG và trò tương tác `m5-measure-decimals/ruler` tự viết và tự vẽ mới hoàn toàn cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể hình, câu hỏi hay mô phỏng từ nguồn ngoài.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m5-md-convert` | Đổi số đo hai đơn vị sang số thập phân và ngược lại | Convert compound measurements to decimals and back | `hook`, `m5md-c1`, `m5md-c2`, `m5md-p1`, `m5md-p2` |
| `m5-md-apply` | So sánh và dùng số đo thập phân trong bài toán thực tế | Compare and use decimal measurements in real life | `m5md-p3`, `m5md-p4`, `m5md-a1`, `m5md-a2` |

*(Cả 9 câu xuất hiện đúng một lần: `hook`, `m5md-c1`, `m5md-c2`, `m5md-p1`, `m5md-p2`, `m5md-p3`, `m5md-p4`, `m5md-a1`, `m5md-a2`.)*

## Claude đã sửa khi ghép (29/12/2026)
- Trò: đề đổi ngược có thêm bước đọc các cột thành số xăng-ti-mét hoặc gam; cột trống thì hỏi lại, không nhắc số 0.
- Câu p2 cũ trùng bài Số đo thời gian nên thay bằng 4 kg 5 g; p1 đổi sang lít; p4 đổi sang ki-lô-gam vì hình dây cũ lộ đáp án.
- Vẽ lại hình ý 1, 3, 4 và hình tóm tắt; phản hồi sai không nói đáp án.
