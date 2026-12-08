# Spec ngắn · `m3-data-compare` · Nhận xét về số liệu trong bảng (Toán 3, Kết nối tri thức)

- **Yêu cầu cần đạt:** T3-TK-3 "Nêu được một số nhận xét đơn giản từ bảng số liệu." Kỹ năng `dc-conclude`.
- **Tham chiếu SGK:** CẦN KIỂM SGK. Chủ đề 15 · Thống kê, xác suất, Bài 73 (Thu thập, phân loại, ghi chép số liệu. Bảng số liệu), Toán 3 tập hai: chưa đối chiếu tên bài cụ thể về nhận xét bảng số liệu.
- **Bài gần nhất:** `m3-data-tables` dạy **đọc** bảng (tìm ô, cộng cột); bài này dạy **nhận xét** (nhiều nhất, ít nhất, hơn kém, tổng, không đoán ngoài bảng).

## Kỹ năng: quyết định gộp
Bản soạn đề xuất hai kỹ năng `dc-compare` (so sánh nhiều nhất, ít nhất, hơn kém, tổng) và `dc-conclude`. `dc-compare` **gộp vào `dt-calc`** có sẵn: hai kỹ năng cùng ý "đọc bảng rồi tính/so sánh"; tách ra sẽ có hai nút "Luyện phần này" trùng nhau và mỗi kỹ năng ít câu hơn. Vì một kỹ năng chỉ thuộc một bài, mọi câu trong bài này xếp vào `dc-conclude`; câu đề thi loại so sánh/tính (`t3-dc-fewest`, `t3-dc-savings`) gắn `dt-calc`, câu nhận xét (`t3-dc-conclude`) gắn `dc-conclude`.

## Cách bổ sung
- **A. Câu sinh:** không dùng. Câu hỏi là đọc bảng có hình và chọn nhận xét; bộ sinh chưa vẽ bảng.
- **B. YCCĐ:** có, T3-TK-3.
- **C. PhET:** không, không có mô phỏng khớp.
- **D. Nguồn mở:** có (chỉ lấy ý).

## Widget `m3-data-compare/compare-table`
Bảng số sách 3 tổ. Chạm số lớn nhất rồi số bé nhất (`max-min`); xếp 3 câu nhận xét vào "Suy ra được từ bảng" / "Sai hoặc không biết được" (`sort`); "Đổi số liệu" rồi chạm lại số lớn nhất (`new-max`). Câu nhận xét tính từ số đang hiện. Driver: `tests/e2e/drivers-3.js`.

## Câu đề thi → bộ luyện riêng
3 câu `t3-dc-fewest`, `t3-dc-conclude`, `t3-dc-savings` nằm trong bộ luyện **`luyen-bang-so-lieu`** (tệp mới `drills/toan3-bang-so-lieu.js`, trang "Luyện kỹ năng" của Toán 3), không vào đề tháng 5: PR #95 (m3-shapes-make) đã đưa `exams/toan3-t5.js` lên 20 câu, trần lớp 3. Mỗi câu có link "Xem lại bài" tới bài này. Kỹ năng (tag `luyen-bang-so-lieu` trong `js/skill-map.js`): `t3-dc-fewest`, `t3-dc-savings` → `dt-calc` (quyết định gộp dc-compare vào dt-calc); `t3-dc-conclude` → `dc-conclude`.

## Nguồn tham khảo
- Nội dung nháp: Gemini soạn, Claude rà (`Gemini sua tieng Viet/bai-thieu-cau-de/m3-data-compare.md`, ngoài repo), 08/12/2026.
- Ý tham khảo: Illustrative Mathematics K–5, lớp 3, đơn vị dữ liệu (chọn câu nhận xét đúng, loại câu không suy ra được từ bảng), bản đầu IM® K–12 Math (© 2019–2021), CC BY 4.0, im.kendallhunt.com. Chỉ lấy ý; chữ, số và hình tự viết, tự vẽ.
