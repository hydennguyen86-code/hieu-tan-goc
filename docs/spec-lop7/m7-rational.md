# Đặc tả ngắn · `m7-rational`

Toán 7 · Kết nối tri thức · Bài 1 "Tập hợp các số hữu tỉ", Bài 2 "Cộng, trừ, nhân, chia số hữu tỉ". Bài có từ trước; tệp này mới lập ngày 07/12/2026 để ghi nguồn tham khảo của đợt nguồn mở 1.

Cách bổ sung: không dùng PhET (widget trục số tự viết đã đủ); câu sinh theo tham số cho kỹ năng `r-sign`, `r-frac` nằm ở `js/gen-toan7-so.js`; không dùng IM K–5 (bài lớp 7).

## Nguồn tham khảo

Ý tham khảo: IM® K–12 Math, lớp 7 đơn vị 5 (Rational Number Arithmetic), bản đầu (© 2019–2021), CC BY 4.0, im.kendallhunt.com, chỉ lấy ý, 07/12/2026; câu chữ và hình tự viết (Gemini soạn, Claude rà).

Các mục thêm theo ý này (version 5):
- `m7-rat-arrow-add`: hình "cộng là nối hai mũi tên" (−2 + 5 = 3), khối `figure` ở bước 3, thay khối chữ "Cộng số dương: đi sang phải…"; chú thích giữ đủ ý cũ.
- `m7-rat-whatif-neg`: câu `check` kiểu đổi dữ kiện −2 + (−5), ngay sau hình trên.
- `m7-rat-err-negfrac`: câu `check` tìm lỗi −3/4 + 1/2 = (−3 + 1)/(4 + 2) = −2/6, trên trục chia phần tư, ngay sau callout "1/2 + 1/3 = 2/5".

Để bước 3 vẫn ≤ 14 khối, hai hình cũ `figLine` và `figAdd` được gộp làm mắt xích cuối của chuỗi tương ứng (chú thích cũ thành chữ dưới hình). Hai câu mới là câu kiểm ở bước 3 vì bước luyện tập đã đủ 8 câu và bước thực tế đủ 5 câu.

Chưa đưa vào: `m7-rat-whatif-frac` (−1/2 + 1/3, kết quả nằm giữa −1 và 0), vì bước 3, 5 và 6 đều đã đầy.
