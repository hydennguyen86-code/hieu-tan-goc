# Spec ngắn · `m3-shapes-make` · Thực hành vẽ, ghép hình (Toán 3, Kết nối tri thức)

- Yêu cầu cần đạt: **T3-HH-2** (thực hành đo, vẽ, lắp ghép, tạo hình gắn với hình phẳng và hình khối đã học).
- Kỹ năng: `sm-tools` (dùng thước, ê ke), `sm-circle` (vẽ đường tròn bằng com-pa: đường kính gấp đôi bán kính), `sm-compose` (ghép, cắt hình).
- Bài tiền đề: `m3-measure`, `m3-perimeter-area`. Bài liên quan: `m3-symmetry`.
- Nội dung: Gemini soạn, Claude rà (`Gemini sua tieng Viet/bai-thieu-cau-de/m3-shapes-make.md`, ngoài repo).

## Tham chiếu SGK

**CẦN KIỂM SGK**: chưa đối chiếu tên và số bài thực hành vẽ, ghép hình trong SGK Toán 3 KNTT. Manifest ghi "cần kiểm", không đoán số bài.

## Bảy bước

1. Đoán thử: com-pa mở 3 cm, đường kính dài bao nhiêu (đáp án 6 cm).
2. Khám phá: widget `tool-lab` (ê ke, com-pa, lưới ô vuông). Ba nhiệm vụ tự tích: `right` (chọn góc B, đặt ê ke, nói "vuông"), `circle` (bán kính 4 → đường kính 8), `square` (xoay mảnh ghép tới góc còn trống rồi đặt).
3. Vì sao: 6 khối.
4. Sơ đồ: ý giữa + 4 ô.
5. Luyện tập: 6 câu (`p-compass`, `p-error`, `p-cut`, `p-place`, `p-wider`, `p-halves`).
6. Thực tế: 3 câu (`a-bowl`, `a-frame`, `a-cubes`).
7. Ghi nhớ: 6 thẻ.

## Cách bổ sung

- A. Câu sinh: **không dùng**, mọi câu cần hình vẽ đúng tỉ lệ mà bộ sinh chưa vẽ hình.
- B. YCCĐ: **có**, cả ba kỹ năng gắn `T3-HH-2`.
- C. PhET: **không dùng**, không có mô phỏng khớp.
- D. Nguồn mở: **có**, chỉ lấy ý (xem dưới).

## Quyết định khi chuyển thành code

- Thao tác kéo và xoay trong bản nguồn đổi thành bấm nút (Đặt ê ke, Xoay, Đặt) cho dễ trên điện thoại và có driver e2e chắc chắn.
- `a-cubes` đổi loại thành `connect` (nối với hình khối đã học), có hình 6 khối lập phương; bài có tiền đề nên cần một câu `connect` có hình.
- Bản nguồn không có video tiếng Anh; thêm một link tìm kiếm YouTube tiếng Anh vì validate cần ít nhất một video EN.
- Chữ "6×3" trong nguồn viết lại thành lời cho bé lớp 3.
- Hình không ghi đáp số (đo bút chì, đường kính bát, hàng ô vuông chỉ có vạch thước, không có số kết quả). Chữ trên thước cỡ 22.

## Câu đề thi (3 câu)

| id | Mức | Kỹ năng | Đề |
|---|---|---|---|
| `t3-sm-diameter` | nhận biết | `sm-circle` | tháng 5 (`exams/toan3-t5.js`, Phần 3 · Ôn tập cuối năm) |
| `t3-sm-pencil` | thông hiểu | `sm-tools` | tháng 5, hình thước 0–12 cm, bút chì từ 2 đến 11 |
| `t3-sm-row` | vận dụng | `sm-compose` | tháng 5, hình 3 ô vuông cạnh 4 cm xếp thành hàng |

Đề ôn cuối năm (`toan3-hk2`) đã đủ 20 câu; nội dung hình học học kỳ 1 nên đặt vào phần ôn tập của đề tháng 5 (17 → 20 câu, trần lớp 3). Có thể trùng chỗ với câu `ch-make` dự kiến cho tháng 5 của bộ cau-de khác: phiên chính cần xếp lại nếu đề quá 20 câu.

## Nguồn tham khảo

Ý tham khảo: Illustrative Mathematics K–5, lớp 3 (ghép hình trên lưới ô vuông, đo bằng thước bắt đầu không ở vạch 0), bản đầu IM® K–12 Math (© 2019–2021), CC BY 4.0, im.kendallhunt.com, chỉ lấy ý; câu chữ và hình tự viết (Gemini soạn, Claude rà). Không chép chữ, hình hay bài tập.
