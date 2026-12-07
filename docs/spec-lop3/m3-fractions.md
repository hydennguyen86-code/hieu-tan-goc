# Spec ngắn · `m3-fractions` · Một phần mấy (Toán 3, Kết nối tri thức, Bài 14)

Đặc tả gốc của bài nằm ở `docs/DISPATCH.md` (gói Sonnet-B, bài 2). Tệp này ghi phần thêm sau và nguồn tham khảo.

## Phạm vi

- Chỉ phân số có tử số 1 ("một phần mấy"): chia hình thành các phần bằng nhau, so sánh 1/2, 1/3, 1/4…, tìm một phần mấy của một nhóm đồ vật bằng phép chia.
- **Không đưa trục số phân số** (thuộc lớp 4). Không cộng, trừ phân số.

## Các cách bổ sung

- **A. Câu sinh theo tham số:** chưa dùng. Các câu mới đều có hình đếm được, nên soạn tay.
- **B. Yêu cầu cần đạt:** theo các kỹ năng `fr-equal`, `fr-compare`, `fr-of` trong `js/skill-map.js` (gắn id câu mới vào kỹ năng là việc riêng, chưa làm trong lần thêm này).
- **C. PhET:** `fractions-intro` ở bước Khám phá, sau widget tự viết.
- **D. Illustrative Mathematics:** có dùng ý, ghi ở mục dưới.

## Nguồn tham khảo

Ý tham khảo: IM® K–12 Math, lớp 3 đơn vị 5 (Fractions as Numbers), bản đầu (© 2019–2021), CC BY 4.0, im.kendallhunt.com, chỉ lấy ý, 07/12/2026; câu chữ và hình tự viết (Gemini soạn, Claude rà).

Các mục thêm từ ý này (version 7):

| id | Loại | Chỗ đặt |
|---|---|---|
| `m3-frac-same-quarter` | hình (`figure`) | bước Vì sao, sau hình "bánh, thanh, bi, dây", trước callout `model` |
| `m3-frac-apply-12marbles` | câu kiểm (`check`) | bước Vì sao, ngay sau chuỗi "Một phần mấy của một nhóm đồ vật" |
| `m3-frac-apply-15oranges-fifth` | câu `real-world` | bước Luyện tập, sau `p-number` |
| `m3-frac-whatif-whole` | câu `what-if` | bước Thực tế, ngay sau `a-size` |

Hai câu bi và cam đề xuất đặt ở bước Thực tế, nhưng bước này chỉ nhận tối đa 5 câu (đã có 4). Vì vậy câu bi thành câu kiểm ở bước Vì sao (cùng 12 viên bi với chuỗi vừa học, đổi cách chia) và câu cam vào bước Luyện tập (8/8 câu). Không trục số phân số trong mọi mục.
