# SPEC — `m4-even-odd` (Số chẵn, số lẻ: chia đôi có vừa không?)

## 1. Phạm vi và ý chính
- **Môn / Lớp:** Toán lớp 4 (Chương trình GDPT 2018 — CHỜ ĐỐI CHIẾU SGK).
- **Ý chính:**
  1. Số chẵn xếp vừa thành từng đôi (không thừa); số lẻ xếp đôi luôn thừa đúng 1.
  2. Chỉ cần nhìn chữ số hàng đơn vị (`0, 2, 4, 6, 8` là chẵn; `1, 3, 5, 7, 9` là lẻ) vì mỗi chục, mỗi trăm đều xếp đôi vừa hết.
  3. Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị; hai số lẻ liên tiếp cũng vậy.
  4. Lẻ + lẻ = chẵn vì hai cái thừa ghép thành một đôi; chẵn + lẻ = lẻ.

## 2. Ngộ nhận cần tháo gỡ
- Nhìn chữ số đầu tiên thay vì hàng đơn vị (ví dụ thấy `518` bắt đầu bằng 5 nên nghĩ là lẻ).
- Nghĩ số 0 không phải số chẵn cũng không phải số lẻ.
- Nghĩ lẻ + lẻ = lẻ.
- Nghĩ hai số lẻ liên tiếp chỉ hơn kém nhau 1.
- Nghĩ thêm một số chẵn vào số lẻ thì hết lẻ.

## 3. Nguồn và bản quyền
- **Tham khảo khung kiến thức:** Chương trình GDPT 2018 môn Toán lớp 4 (Thông tư 32/2018/TT-BGDĐT); bộ quy chuẩn dự án Hiểu Tận Gốc (`REPO-GOC/docs/SPEC.md`, `REPO-GOC/docs/VIET-STYLE.md`, `REPO-GOC/lessons/m4-average/`, `LUAT-CHUNG-NEON.md`).
- **Tuyên bố nguyên bản:** 100% nội dung bài học, câu hỏi, đồ hoạ SVG và trò tương tác `m4-even-odd/pairs` tự viết và tự vẽ mới hoàn toàn cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m4-eo-identify` | Nhận biết số chẵn, số lẻ, số liên tiếp và lập số chẵn lẻ | Identify even/odd numbers, consecutive neighbours, and build even numbers | `m4eo-c1`, `m4eo-c2`, `m4eo-p1`, `m4eo-a2` |
| `m4-eo-reason` | Suy luận tính chẵn lẻ của tổng, phép chia 2 và tình huống xếp đôi | Reason with sum parity, division by 2, and real-life pairing | `m4eo-p2`, `m4eo-p3`, `m4eo-p4`, `m4eo-a1` |

*(Cả 9 câu xuất hiện đúng một lần: `m4eo-c1`, `m4eo-c2`, `m4eo-p1`, `m4eo-p2`, `m4eo-p3`, `m4eo-p4`, `m4eo-a1`, `m4eo-a2`.)*

## Claude đã sửa khi ghép (29/12/2026)
- Trò: số nhà không còn xen kẽ chẵn, lẻ; đôi ghép từ hai nút thừa có khung riêng; phần đoán có lời giải thích.
- Đổi p1, p2 (phương án vô lí), p3 (thêm 2 bạn), p4 (túi 4 cái), a1 (tất bay mất) vì câu cũ chỉ lặp phần mở đầu.
- Vẽ lại bốn hình của chuỗi, hình p2, p3, a1 và hình tóm tắt.
