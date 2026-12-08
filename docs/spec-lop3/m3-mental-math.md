# Spec ngắn · `m3-mental-math` · Tính nhẩm số tròn chục, tròn trăm, tròn nghìn (Toán 3, Kết nối tri thức)

- Yêu cầu cần đạt: **T3-PT-3 Tính nhẩm** ("Thực hiện được cộng, trừ, nhân, chia nhẩm trong những trường hợp đơn giản.").
- Kỹ năng: `mm-add-sub` (cộng, trừ nhẩm), `mm-mul-div` (nhân, chia nhẩm), `mm-zeros` (giữ đúng số chữ số 0).
- Bài tiền đề: `m3-ops-10000`, `m3-ops-100000`. Bài liên quan: `m3-mul-div`, `m3-muldiv-100000`.
- Nội dung: Gemini soạn, Claude rà (`Gemini sua tieng Viet/bai-thieu-cau-de/m3-mental-math.md`, ngoài repo, bản "Sửa lần 1").

## Tham chiếu SGK

**CẦN KIỂM SGK**: đối chiếu tên và số bài cụ thể dạy phần tính nhẩm trong Chủ đề 10 (phạm vi 10 000) và Chủ đề 12, 14 (phạm vi 100 000) của SGK Toán 3 KNTT tập hai. Chưa đối chiếu nên manifest ghi "cần kiểm số bài SGK", không đoán số bài.

## Bảy bước

1. Đoán thử: 3 000 + 4 000 (3 thẻ xanh, 4 thẻ cam "1 000"). Lựa chọn sai: 700, 70 000, 34 000.
2. Khám phá: widget `place-lab` (tia số hoặc bó thẻ 1 000; chọn phép tính, số nghìn, số thứ hai; chọn kết quả trong ba số chỉ khác nhau một chữ số 0). Ba nhiệm vụ tự tích: `add` (2 000 + 5 000 trên tia số), `mul` (2 000 × 3), `div` (8 000 : 4).
3. Vì sao: 8 khối (2 chuỗi hình, 1 ngộ nhận, 2 câu kiểm, 1 đoạn chữ).
4. Sơ đồ: ý giữa + 4 ô (cộng, trừ, nhân, chia theo hàng), 4 ý chính.
5. Luyện tập: 6 câu (`p-add`, `p-error`, `p-whatif-div`, `p-hundreds`, `p-why`, `p-whatif-zero`).
6. Thực tế: 3 câu (`a-shop`, `a-notebooks`, `a-share`).
7. Ghi nhớ: 6 thẻ.

## Cách bổ sung

- A. Câu sinh theo tham số: **chưa dùng**. Kỹ năng hợp với câu sinh (số tròn nghìn, phép tính một bước), để một PR riêng thêm mẫu vào `js/gen-toan3.js`.
- B. Yêu cầu cần đạt: **có**, cả ba kỹ năng gắn `T3-PT-3`.
- C. PhET: **không dùng**, không có mô phỏng dạy đúng ý tính nhẩm theo hàng.
- D. Nguồn mở: **có**, chỉ lấy ý (xem dưới).

## Quyết định khi chuyển thành code

- `p-hundreds` (800 × 5) đổi loại từ `compute` sang `connect` (nối với bảng nhân 5 của bài trước): bài có bài tiền đề nên validate cần ít nhất một câu `connect`. Chữ câu giữ nguyên. Thêm hình cầu nối (bảng nhân 5: 8 × 5 = 40 → 800 × 5 = ?) vì mọi bài cần một câu `connect` có hình; hình không ghi đáp số.
- `a-notebooks`: bản nguồn có hai lựa chọn cùng là "9 000 đồng" (một chỗ ghi nhầm "hộp"). Gộp lại thành một lựa chọn, phản hồi nói cả hai ý; câu còn 3 lựa chọn.
- Hình `p-error` (bảng của An): bản nguồn khoanh đỏ chữ số 0 cuối. Bỏ vòng khoanh vì nó lộ đáp án.
- Tiếng Anh viết số cách nhóm bằng dấu cách (7 000) như các bài Toán 3 khác; câu đề thi giữ dấu phẩy (7,000) như các đề tháng.
- Phản hồi cho lựa chọn đúng (nguồn không có) viết ngắn, nhắc lại lời giải.

## Câu đề thi (3 câu)

| id | Mức | Kỹ năng | Đề |
|---|---|---|---|
| `t3-mm-add` | nhận biết | `mm-add-sub` | tháng 3 (`exams/toan3-t3.js`, Phần 3 · Cộng, trừ trong phạm vi 100 000) |
| `t3-mm-zeros` | thông hiểu | `mm-zeros` | tháng 4 (`exams/toan3-t4.js`, Phần 4 · Nhân, chia trong phạm vi 100 000) |
| `t3-mm-milk` | vận dụng | `mm-mul-div` | tháng 4, có hình 4 hộp sữa và tờ 30 000 đ |

Đề ôn cuối năm (`toan3-hk2`) đã đủ 20 câu, trần lớp 3; đề tháng 3 và tháng 4 có 18 câu nên còn chỗ. Tháng 2 (Chủ đề 10) để dành chỗ cho câu `pa-which`.

## Nguồn tham khảo

Ý tham khảo: Illustrative Mathematics K–5, lớp 3 (tách số theo hàng, đếm theo nghìn trên tia số), bản đầu IM® K–12 Math (© 2019–2021), CC BY 4.0, im.kendallhunt.com, chỉ lấy ý; câu chữ và hình tự viết (Gemini soạn, Claude rà). Không chép chữ, hình hay bài tập.
