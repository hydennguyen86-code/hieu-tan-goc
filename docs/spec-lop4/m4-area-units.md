# SPEC — `m4-area-units`: Đo diện tích: chọn ô vuông cỡ nào?

- **Lớp / Môn**: Toán 4 (`math`, `grade: 4`)
- **Trạng thái**: CHỜ ĐỐI CHIẾU SGK (Toán 4, Chương trình GDPT 2018 — Đơn vị đo diện tích: mm², dm², m²)
- **Bài liên quan**: `m3-perimeter-area`

## 1. Ý chính của bài
1. Mỗi đơn vị đo diện tích là diện tích của một hình vuông chuẩn cạnh 1 mm (`mm²`), 1 cm (`cm²`), 1 dm (`dm²`), hoặc 1 m (`m²`).
2. Cạnh hình vuông gấp 10 lần thì lát được 10 hàng × 10 ô nhỏ = 100 ô, nên mỗi bậc đơn vị diện tích liền kề gấp nhau 100 lần: `1 cm² = 100 mm²`, `1 dm² = 100 cm²`, `1 m² = 100 dm²`.
3. Chọn đơn vị đo diện tích phù hợp với kích cỡ vật thật (vật tí hon dùng `mm²`; con tem, bìa vở dùng `cm²`/`dm²`; mặt bàn, cánh cửa dùng `dm²`, cánh cửa thêm `m²`; nền phòng, sân dùng `m²`).
4. Trước khi so sánh, cộng, trừ hay chia lát gạch, luôn phải đổi các số đo về cùng một đơn vị diện tích.

## 2. Hiểu nhầm thường gặp
- Nghĩ `1 dm² = 10 cm²` vì nhớ `1 dm = 10 cm`.
- Nghĩ đơn vị nhỏ hơn thì số đo cũng nhỏ hơn (đổi `2 dm²` sang `cm²` tưởng số bé đi).
- Nhầm đơn vị chu vi (`cm`) với đơn vị diện tích (`cm²`).
- So sánh `3 dm²` và `290 cm²` chỉ nhìn con số `3 < 290` mà không đổi về cùng đơn vị.
- Nghĩ một hình có diện tích `1 dm²` nhất định phải là hình vuông cạnh `1 dm` (không nhận ra hình chữ nhật `20 cm × 5 cm = 100 cm² = 1 dm²`).
- Nghĩ tăng gấp đôi cạnh viên gạch thì số viên gạch chỉ giảm một nửa (thực tế diện tích tăng 4 lần nên số viên giảm 4 lần).

## 3. Kỹ năng đề xuất (2 kỹ năng, đủ 9 câu, mỗi câu xuất hiện đúng 1 lần)
1. **`m4-au-convert`**
   - Tên tiếng Việt: Đổi và so sánh đơn vị đo diện tích (mm², cm², dm², m²)
   - Tên tiếng Anh: Convert and compare area units (mm², cm², dm², m²)
   - Câu hỏi: `m4au-c1`, `m4au-c2`, `m4au-p1`, `m4au-p2`, `m4au-p4` (5 câu)
2. **`m4-au-tile`**
   - Tên tiếng Việt: Chọn đơn vị đo phù hợp và tính số tờ, số viên gạch lát diện tích
   - Tên tiếng Anh: Choose fitting area units and solve covering and tiling problems
   - Câu hỏi: `hook`, `m4au-p3`, `m4au-a1`, `m4au-a2` (4 câu)

*(Tổng cộng 9 câu: `hook`, `m4au-c1`, `m4au-c2`, `m4au-p1`, `m4au-p2`, `m4au-p3`, `m4au-p4`, `m4au-a1`, `m4au-a2` — mỗi câu xuất hiện đúng 1 lần.)*

## 4. Nguồn tham khảo & tuyên bố bản quyền
- **Nguồn tham khảo**:
  - `PROMPT-NC-NEON-273.md` và `LUAT-CHUNG-NEON.md` (tới luật 93) trong dự án *Hiểu Tận Gốc*.
  - Chuẩn kiến thức Toán lớp 4 (Chương trình GDPT 2018, Bộ GD&ĐT — chưa đối chiếu số trang SGK cụ thể, đánh dấu `CHỜ ĐỐI CHIẾU SGK`).
  - Đối chiếu bài liên quan `REPO-GOC/lessons/m3-perimeter-area/lesson.js` để nối ý tự nhiên ở câu `m4au-p4`, và `REPO-GOC/js/speak.js` để gắn thuộc tính `say` đọc chuẩn `mm²`, `cm²`, `dm²`, `m²`.
- **Tuyên bố nguyên bản**: 100% nội dung bài học, câu hỏi, widget `m4-area-units/tiles`, hình vẽ SVG và bộ kiểm thử được viết mới và vẽ gốc hoàn toàn cho dự án *Hiểu Tận Gốc*; không sao chép hay chuyển thể hình ảnh, câu hỏi hay mô phỏng từ bất kỳ nguồn bên ngoài nào.

## Claude đã sửa khi ghép (29/12/2026)
- Trò: chọn đúng đơn vị cho 3 vật; đơn vị sai thì chỉ nói lớn quá hay nhỏ quá; mặt bàn học chưa tới 1 m² nên không nhận m².
- Đổi vài phương án nhiễu cho đúng lỗi hay gặp; phản hồi sai không nói đáp án; vẽ lại hình ý 4, p2, p3 và hình tóm tắt.
