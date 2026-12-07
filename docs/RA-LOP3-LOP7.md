# Rà lớp 3 và lớp 7 (06/12/2026)

Bản rà gốc: `origin/qoder-noi-dung` 1c717b5. Bảng phủ kỹ năng Toán tự sinh ở `docs/LO-TRINH-TOAN.md`.

## 1. Bộ luyện Toán 7: 25 câu chưa gắn kỹ năng

Mỗi kỹ năng trong lộ trình là kỹ năng của **một bài Toán 7 trong app**, và chỉ nhận những câu kiểm tra đúng thao tác của nó. Bằng chứng ở các kỹ năng này quyết định trạng thái "tự làm được". Vì vậy 25 câu dưới đây **không gắn** vào một kỹ năng gần giống: gắn như vậy sẽ làm sai trạng thái. Chúng vẫn nằm trong bộ luyện và vẫn vào mục "Lỗi hay sai" khi bé làm sai.

| Câu | Thao tác câu kiểm tra | Phạm vi | Học trước / cách xử lý |
|---|---|---|---|
| `d1-order`, `d1-order2` | thứ tự thực hiện phép tính (nhân, chia trước; cộng, trừ sau) với số thập phân | Toán 7 Bài 4 "Thứ tự thực hiện các phép tính. Quy tắc chuyển vế". **App chưa có bài này.** | Học trước `m6-powers` (Toán 6 Bài 6–7). Khi có bài Toán 7 Bài 4, gắn hai câu vào kỹ năng thứ tự phép tính của bài đó. |
| `d4-of`, `d4-cut`, `d4-newpct` | tìm a% của một số; số tiền được giảm; giá mới bằng bao nhiêu phần trăm giá cũ | Toán 6 Chương VII Bài 31 (nền) | Học trước `m6-percent`. Không có kỹ năng Toán 7 tương ứng. |
| `d4-initial`, `d4-back` | tìm giá ban đầu khi biết giá sau giảm | Toán 6 Bài 31, dạng ngược (nền, khó) | Học trước `m6-percent`. Câu nối sang tỉ lệ thức (`prop-cross`) nhưng thao tác chính là phần trăm, nên chưa gắn. |
| `d4-vat`, `d4-vat-err`, `d4-double`, `d4-two` | thuế VAT; giảm hai lần liên tiếp | Mở rộng thực tế, ngoài SGK Toán 7 | Học sau `m6-percent`. Giữ làm bài luyện mở rộng. |
| `d5-read`, `d5-real`, `d5-line`, `d5-len-err` | đọc tỉ lệ bản đồ, đổi độ dài bản đồ ↔ thực tế | Toán 6 (tỉ số, tỉ lệ bản đồ); dùng lại ở Toán 7 Chương VI | Học trước `m6-percent` và `m7-proportional`. Thao tác là nhân/chia với mẫu tỉ lệ và đổi đơn vị, không phải tính hệ số tỉ lệ, nên chưa gắn `pq-direct`. |
| `d5-km`, `d5-sq`, `d5-sq-err` | đổi km ra m, m² ra cm² | Tiểu học lớp 4–5 (nền) | Ôn đổi đơn vị. App chưa có bài lớp 4–5 về đơn vị diện tích. |
| `d5-rect`, `d5-area-err` | kích thước trên bản đồ; diện tích thật theo tỉ lệ (bình phương) | Mở rộng | Học sau nhóm tỉ lệ bản đồ ở trên. |
| `d6-total`, `d6-least` | đọc bảng thống kê: tổng, giá trị nhỏ nhất | Toán 6 Chương IX (nền) | App chưa có bài Toán 6 thống kê. `data-kind` của `m7-data` kiểm tra loại dữ liệu và cách thu thập, khác thao tác này. |
| `d6-avg`, `d6-avg-err` | số trung bình cộng | Tiểu học (nền), dùng trong thống kê | Chưa có bài trong app. |
| `d6-rel` | tần số tương đối (xác suất thực nghiệm) | Toán 6 Bài 44 (nền) | `prob-value` của `m7-probability` là xác suất tính bằng các kết quả đồng khả năng, khác thao tác này. |

Điều kiện để gắn sau này: có bài trong app dạy đúng thao tác (ví dụ Toán 7 Bài 4), kỹ năng có ít nhất 5 câu bài (1 câu kiểm tra đầu vào, 3 câu luyện, ít nhất 1 câu để hỏi lại), rồi thêm id vào `KL.skillMap.tags` và chạy `node tools/skill-coverage.js --write`.

## 2. KHTN 7

Nguồn: mục lục SGK KHTN 7 Kết nối tri thức (bản scan trong `Book Source`, OCR bằng Vision ngày 06/12/2026). Đề thi thử học kỳ 2 (`exams/khtn7-t1..t5.js`) phủ Bài 18–42.

| Chương SGK | Bài SGK | Bài app đã có | Còn thiếu |
|---|---|---|---|
| Mở đầu | 1 | `p7-methods` | — |
| I · Nguyên tử, bảng tuần hoàn | 2–4 | `c7-atom`, `c7-elements` (3–4), `c7-periodic-table` (4) | — |
| II · Phân tử, liên kết hoá học | 5–7 | `c7-molecules` (5–6), `c7-bonds` (6), `c7-valence` (7) | — |
| III · Tốc độ | 8–11 | `p7-speed` (8–10), `p7-braking` (11) | — |
| IV · Âm thanh | 12–14 | `p7-sound` (12–13), `p7-sound-reflection` (14) | — |
| V · Ánh sáng | 15–17 | `p7-light-shadow` (15), `p7-reflection` (16–17) | — |
| VI · Từ | 18–20 | `p7-magnet` (18–19), `p7-electromagnet` (20) | — |
| VII · Trao đổi chất ở sinh vật | 21–32 | `b7-photosynthesis` (21–23), `b7-respiration` (25–26), `b7-plant-transport` (28–30), `b7-water-nutrients` (29) | **Bài 31** Trao đổi nước và chất dinh dưỡng ở động vật (có trong đề tháng 3, Phần 4). Thực hành 24, 27, 32. |
| VIII · Cảm ứng | 33–35 | `b7-responses` (33–34) | Thực hành 35 |
| IX · Sinh trưởng, phát triển | 36–38 | `b7-growth` (36–37) | Thực hành 38 (đề tháng 5, Phần 1) |
| X · Sinh sản | 39–42 | `b7-reproduction` (39–41) | **Bài 42** Cơ thể sinh vật là một thể thống nhất (đề tháng 5, Phần 4) |

Tổng: 42 bài SGK, gồm 37 bài lý thuyết và 5 bài thực hành. App có 22 bài trong phạm vi KHTN 7, phủ 35/37 bài lý thuyết. Thiếu 2 bài lý thuyết (31, 42) và 5 bài thực hành (24, 27, 32, 35, 38). Phần mở rộng: `p7-friction` (nền KHTN 6).

**Nên làm tiếp:** Bài 31 (đề tháng 3 đã hỏi, bé sai không có bài để luyện), rồi Bài 42. Bài thực hành nên gộp vào bài lý thuyết cùng chương dưới dạng nhiệm vụ ở nhà có người lớn đi cùng.

## 3. Tự nhiên và Xã hội 3

**Chờ nguồn:** máy này không có SGK TN&XH 3. Số bài dưới đây lấy từ phạm vi các đề thi thử trong app (`exams/tnxh3-t1..t5.js`, học kỳ 2, Bài 13–30). Cần đối chiếu lại khi có SGK.

| Chủ đề | Bài (theo đề) | Bài app đã có | Còn thiếu |
|---|---|---|---|
| 1–3 · Gia đình, Trường học, Cộng đồng địa phương | 1–12 (học kỳ 1, chưa có đề) | — | Cả ba chủ đề. Phần lớn là nội dung xã hội, an toàn; cần SGK để chọn bài. |
| 4 · Thực vật và động vật | 13–17 | `s3-plant-parts` (13–14), `s3-animal-parts` (15) | Bài 16 Sử dụng hợp lí thực vật và động vật (đề tháng 2, Phần 1) |
| 5 · Con người và sức khoẻ | 18–25 | `s3-digestion` (18–19), `s3-circulation` (20–21) | **Bài 22–23** Cơ quan thần kinh (đề tháng 3, Phần 3–4); **Bài 24** Chất và hoạt động có hại (đề tháng 4, Phần 1) |
| 6 · Trái Đất và bầu trời | 26–30 | `s3-climate-zones` (27), `s3-landforms` (28), `s3-day-night` (29) | **Bài 26** Xác định các phương (đề tháng 4, Phần 3) |

Phần mở rộng (ngoài TN&XH 3): `s3-materials`, `s3-states`, `s3-heat`, `s3-static`.

**Đã làm (07/12/2026):** `s3-use-wisely` (Bài 16), `s3-nervous` (Bài 22–23), `s3-harmful` (Bài 24), `s3-directions` (Bài 26). Nội dung nháp do Gemini soạn, Claude rà và dựng. Học kỳ 2 (Bài 13–30) còn thiếu bài ôn tập 17, 25, 30.
