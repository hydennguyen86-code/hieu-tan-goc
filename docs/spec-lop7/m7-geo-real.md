# Đặc tả · `m7-geo-real`: Hình học trong thực tiễn (Toán 7)

- Manifest: id `m7-geo-real`, đặt sau `m7-triangle-perpendicular-altitudes` trong Chương IX (`js/courses.js`), `prerequisites: []`,
  `related: ['m7-congruent-triangles', 'm7-isosceles', 'm7-triangle-sides']`. `version: 1`.
- Nội dung do Gemini soạn, Claude rà và lập trình: `Gemini sua tieng Viet/bai-thieu-cau-de/m7-geo-real.md` (ngoài repo).

## 1. Tham chiếu SGK: cần kiểm

**Cần kiểm SGK:** chưa đối chiếu được tên và số bài (Luyện tập chung hay Hoạt động thực hành trải nghiệm) trong Chương IV
(Tam giác bằng nhau) và Chương IX (Quan hệ giữa các yếu tố trong một tam giác), SGK Toán 7 Kết nối tri thức, có bài đo bề rộng sông
bằng tam giác bằng nhau. Không đoán số bài; `ref` trong manifest chỉ ghi chương.

## 2. Ý chính và kỹ năng

| Kỹ năng | Nội dung | YCCĐ | Câu |
|---|---|---|---|
| `gr-measure` | Đo gián tiếp bằng tam giác bằng nhau, tính góc tam giác cân | T7-HH-5 | c-roof p-case p-apex p-wrong-stake p-connect a-awning a-pond; đề `m7-gr-canal` |
| `gr-shortest` | Đường ngắn nhất: đường vuông góc, bất đẳng thức tam giác | T7-HH-5 | c-bars p-carpenter p-closer p-third-bar a-pipe; đề `m7-gr-perp`, `m7-gr-kite` |

## 3. Bảy bước

1. Đoán thử: đo bề rộng sông AB (BC = DC = 20 m, DE = 35 m), đáp án 35 m.
2. Khám phá: widget `field-lab` 3 phòng (sông: kéo DC tới 20 m; ống: kéo M về chân H; khung: thanh thứ ba trong (20; 100) cm rồi bấm "Khép khung"). Cả 3 nhiệm vụ tự tích, driver ở `tests/e2e/drivers-7.js`.
3. Vì sao: 4 mắt xích (hồ nước ΔOAB = ΔOCD; mái 100°–40°–40°; AH 12 m < AM 15 m; 30 + 40 < 75), 1 ngộ nhận (tam giác dẹt), 2 câu kiểm.
4. Sơ đồ: 2 × 2 ô và 4 ý chính; link tới 3 bài liên quan.
5. Luyện tập 7 câu: giải thích, tìm lỗi sai, 2 câu nếu… thì, 2 câu tính, 1 câu nối (`p-connect`, tam giác cân ∠B = 50°, thêm để qua `tests/connect-bridges.test.js`).
6. Thực tế 3 câu: ống nước (vuông góc 18 m), mái hiên 120° → 30°, hồ nước CD = 42 m.
7. Ghi nhớ 6 thẻ; 5 từ mới; 2 video dạng tìm kiếm (không bịa link).

## 4. Câu đề thi thử

| Câu | Đề | Vị trí | Lý do |
|---|---|---|---|
| `m7-gr-perp` | `toan7-t3` Phần 4 (Bài 32) | câu 23 | Đường vuông góc, đường xiên thuộc Bài 32 (tháng 3) |
| `m7-gr-kite` | `toan7-t4` Phần 1 (Bài 33) | câu 23 | Bất đẳng thức tam giác thuộc Bài 33 (tháng 4) |
| `m7-gr-canal` | `toan7-hk2` Phần 4 (Chương IX) | câu 21, đề lên 25 câu (mức trần) | Tam giác bằng nhau là Chương IV (học kỳ 1), không có đề tháng nào; đặt vào đề Ôn cuối năm, phần Chương IX, để ôn lại khi dùng trong thực tiễn |

Mỗi câu có `review: 'm7-geo-real'` và được gắn kỹ năng trong `js/skill-map.js`.

## 5. Cách bổ sung

- A. Câu sinh theo tham số: **không dùng**. Mọi câu cần hình vẽ đúng tỉ lệ, bộ sinh chưa vẽ hình.
- B. YCCĐ: **dùng**, cả hai kỹ năng gắn T7-HH-5 (`js/yccd-toan7.js`); chỗ này cần người rà xem lại mã có đúng mục "vận dụng vào thực tiễn" không.
- C. PhET: **không dùng**, không có mô phỏng khớp ý đo gián tiếp.
- D. Nguồn mở: **dùng lấy ý**, xem dưới.

## 6. Nguồn tham khảo

- Illustrative Mathematics, IM® 6–8 Math, Grade 7, Unit 7 (Angles, Triangles and Prisms), bản 2019, CC BY 4.0, https://im.kendallhunt.com/MS/teachers/2/7/index.html, đọc 08/12/2026. Chỉ lấy ý: thử ghép ba độ dài xem có khép được tam giác. Lời, số liệu, hình viết mới; không chép chữ hay hình.
- Tình huống đo bề rộng sông bằng tam giác bằng nhau là bài toán quen thuộc trong SGK Toán 7; viết lại với số liệu mới.
