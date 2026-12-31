# SPEC: `m4-data-series` — Dãy số này kể chuyện gì?

- **Lớp / Môn:** Toán 4 · Thống kê và xác suất
- **Độ tuổi:** 9–10 tuổi
- **Trạng thái đối chiếu:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018 môn Toán lớp 4).

## 1. Ý chính
1. Dãy số liệu là các số ghi lại theo một thứ tự nhất định (theo ngày, theo lượt, theo bạn); mỗi vị trí cho biết số ấy của ai hoặc lúc nào.
2. Mọi lần xuất hiện của số lặp lại và số 0 đều được tính: "số các số liệu" khác với "số giá trị khác nhau"; số 0 là có đo và được 0, còn ô trống là chưa đo.
3. Sắp xếp từ bé đến lớn giúp tìm nhanh số bé nhất, lớn nhất và đếm theo mốc, nhưng làm mất thông tin vị trí (của ai, ngày nào).
4. Khi gặp số khác thường hẳn trong dãy, cần kiểm tra lại sổ gốc xem ghi nhầm hay là chuyện thật, không tự ý xoá bỏ hay sửa bừa.

## 2. Ngộ nhận cần tháo gỡ
- Số bằng nhau thì chỉ ghi hoặc đếm một lần.
- Số đứng cuối dãy là số lớn nhất.
- Sắp xếp tăng dần rồi vẫn đọc được số thứ 2 là của Thứ Ba.
- Dãy tăng 3 ngày liền thì ngày thứ 4 chắc chắn tăng nữa.
- Số 0 nghĩa là "không có số liệu" (nhầm với ô bỏ trống).
- Thấy số lạ thì xoá luôn cho đẹp trước khi tính toán.

## 3. Nguồn và tính nguyên bản
- **Nguồn tham khảo:** Chương trình Giáo dục phổ thông môn Toán (Ban hành kèm Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo Việt Nam). Máy không có bản sách Toán 4 cụ thể nên đánh dấu `CHỜ ĐỐI CHIẾU SGK`.
- **Tránh trùng lặp đã kiểm tra trong `REPO-GOC`:** `m4-average`, `m4-compare-round`, `m3-data-tables` (không tính trung bình cộng trong câu hỏi mới; không dùng lại bảng trái cây Cô Ba hay rổ na). Các bài `m4-bar-charts`, `m5-pie-charts`, `m5-repeat-count` không có trong `REPO-GOC`.
- **Tuyên bố nguyên bản:** 100% nội dung bài học, câu hỏi, đồ hoạ SVG và trò tương tác `m4-data-series/strip` được tự biên soạn mới, không dùng lại hay chuyển thể từ nguồn ngoài.

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m4-ds-read` | Đọc và đếm dãy số liệu, hiểu số lặp lại, số 0 và ô trống | c1, c2, p3, a2 |
| `m4-ds-order` | Dùng thứ tự của dãy, biết sắp lại làm mất gì, kiểm tra số khác thường | p1, p2, p4, a1 |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: câu 2 ở mục Sắp & chọn nhận cả hai dãy (bản đầu bắt chọn dãy đã sắp dù dãy gốc cũng trả lời được); mục Đoán trước không còn nói sẵn 9 là số lớn nhất.
- Đổi các câu và phương án vô lí; câu a1 sửa số để số cuối dãy không phải số lớn nhất.
