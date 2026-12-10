# Đặc tả ngắn · `m3-km`

Ki-lô-mét và mi-li-mét · Toán 3 · version 5.

Tệp này mới chỉ ghi phần bổ sung ngày 10/12/2026 (nguồn mở đợt 3) và nguồn tham khảo. Nội dung cũ của bài giữ nguyên.

## Phần thêm ngày 10/12/2026

| id | Chỗ | Ý | Kỹ năng |
|---|---|---|---|
| hình tia số kép | 3 `why`, khối `figure` sau chain "1 km dài nhường nào?" | 0 m đến 1 000 m, 10 khoảng 100 m; 500 m là nửa km, 1 000 m là 1 km | — |
| `m3-km-check-err-100m` | 3 `why`, `check` find-error, sau `c-km-m` | An viết "1 km = 100 m": thiếu một chữ số 0 | `km-convert` |
| `m3-km-apply-park-loop` | 6 `apply`, sau `a-way` | Hai vòng 500 m là 1 000 m = 1 km | `km-convert` |

Claude tự sửa khi viết code: lựa chọn "Thừa số 0" đổi thành "Thừa một chữ số 0" ("Thừa số 0" dễ đọc thành "thừa số" của phép nhân); lựa chọn đúng viết "Thiếu một chữ số 0" cho cân. Bản en: "One zero too many", "Missing a zero".

Bỏ qua: `m3-km-whatif-market` (bước 5 đã đủ 8 câu sau khi thêm `p-len-order`).

## Nguồn tham khảo

Ý tham khảo: Illustrative Mathematics (IM) K–5, Grade 3 Unit 6 "Measuring Length, Time, Liquid Volume, and Weight", bản đầu IM® K–12 Math, CC BY 4.0, https://im.kendallhunt.com/, chỉ lấy ý tia số kép đổi đơn vị và lỗi sai hay gặp, 10/12/2026; câu chữ và hình tự viết (Gemini soạn, Claude rà 2 lần).
