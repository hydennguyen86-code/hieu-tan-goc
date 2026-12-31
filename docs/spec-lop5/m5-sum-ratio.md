# SPEC — `m5-sum-ratio` (Biết tổng và tỉ số: chia thế nào cho đúng?)

- **Môn / Lớp:** Toán 5 (Chương trình GDPT 2018 — CHỜ ĐỐI CHIẾU SGK).
- **Trạng thái bản quyền:** Tự biên soạn 100% nội dung, câu hỏi, hình vẽ SVG và mã nguồn; không sao chép hay chuyển thể hình, câu hỏi hay mô phỏng từ nguồn ngoài.

## 1. Ý chính
1. Tỉ số `a : b` cho biết một bên gồm `a` phần, bên kia gồm `b` phần, các phần **bằng nhau**.
2. Biết **tổng** thì **cộng** số phần: tổng ứng với `a + b` phần bằng nhau (phân biệt với bài biết **hiệu** thì trừ số phần).
3. Lấy tổng chia cho tổng số phần bằng nhau để tìm giá trị một phần, rồi nhân lên cho từng bên.
4. Thử lại đủ cả hai điều kiện: cộng hai số đúng tổng, và rút gọn tỉ số đúng tỉ số ban đầu.

## 2. Ngộ nhận cần tháo gỡ
- Thấy tỉ số `2 : 3` thì chia tổng cho 3 (hoặc cho 2) thay vì chia cho tổng số phần `2 + 3 = 5`.
- Luôn trừ số phần giống bài toán hiệu – tỉ dù đề cho tổng.
- Tính xong giá trị 1 phần thì dừng, quên nhân số phần của số cần tìm.
- Nhầm "bằng 1/n" thành tổng có `n` phần (đúng là `1 + n` phần).
- Quên tìm nửa chu vi (chia 2) khi đề cho chu vi hình chữ nhật.
- Nghĩ thêm cùng một số vào cả hai bên thì tỉ số giữ nguyên.

## 3. Nguồn tham khảo & phiên bản
- **Chương trình GDPT 2018 — Môn Toán** (Ban hành kèm Thông tư 32/2018/TT-BGDĐT, lớp 5: giải bài toán tìm hai số khi biết tổng và tỉ số của hai số đó). Máy không có SGK Toán 5 → ghi `CHỜ ĐỐI CHIẾU SGK`.
- **REPO-GOC** (bản chụp app *Hiểu Tận Gốc*): đối chiếu khuôn `m4-average`, `s5-mixtures`, và tránh trùng bối cảnh với `m4-sum-difference`, `m5-difference-ratio` (`m4-unit-rate` không có trong REPO-GOC).

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m5-sr-solve` | Tìm hai số khi biết tổng và tỉ số | c2, p1, a1, a2 |
| `m5-sr-reason` | Khi nào cộng, khi nào trừ số phần; thử lại hai điều | c1, p2, p3, p4 |

## Claude đã sửa khi ghép (29/12/2026)
- Đổi p3 (phần mẹo đã nói sẵn: tổng thì cộng, hiệu thì trừ) và a2 (trùng cách làm của trò); sửa các gợi ý đọc ra đáp án ở c1, c2, p1, a1.
- Hình không còn dấu ÷ ở bản tiếng Việt.
