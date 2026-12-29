# Đặc tả bài `m1-length-cm` — Dài hơn, ngắn hơn và xăng-ti-mét

## 1. Ý chính
- Muốn so sánh độ dài hai vật, cần đặt hai vật song song và **xếp bằng một đầu** rồi quan sát đầu còn lại.
- Đo bằng gang tay hay bước chân cho kết quả khác nhau giữa các người đo vì cỡ tay, bước chân mỗi người khác nhau.
- Thước có vạch xăng-ti-mét (viết tắt `cm`, đọc "xăng-ti-mét") giúp mọi người đo ra cùng một số đo (phạm vi 1–10 cm).
- Khi đo, luôn đặt đầu vật đúng **vạch số 0** (kể cả khi thước nhựa có phần thừa trước vạch 0), rồi đọc số ở đầu kia.
- Lưu ý minh bạch trong bài: thước hiển thị trên màn hình là thước vẽ minh hoạ (tỉ lệ cố định 1 cm = 32 đơn vị SVG trong cùng hình), chưa bằng 1 cm thật ngoài đời.

## 2. Ngộ nhận thường gặp ở học sinh lớp 1
- Nhìn thấy đầu vật nhô sang phải xa hơn thì cho là dài hơn dù hai vật không xếp bằng đầu.
- Đặt đầu vật ở mép nhựa ngoài cùng của thước hoặc ở vạch số 1 thay vì vạch số 0.
- Tưởng rằng đo bằng gang tay thì hai người khác nhau vẫn ra cùng một số.

## 3. Nguồn và phiên bản tham khảo
- **Chương trình GDPT 2018 — môn Toán cấp Tiểu học**: ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo (lớp 1, mạch *Hình học và Đo lường*: Dài hơn, ngắn hơn; đơn vị đo độ dài xăng-ti-mét).
- **Trạng thái đối chiếu SGK**: `CHỜ ĐỐI CHIẾU SGK` (chưa đối chiếu tên bài, số bài và cách diễn đạt chi tiết với sách giáo khoa Toán 1 *Kết nối tri thức với cuộc sống*).
- **Quy chuẩn dự án**: `NC-NEON-231/PROMPT-NC-NEON-231.md`, `LUAT-CHUNG-NEON.md` (tới luật 93), bài mẫu `REPO-GOC/lessons/m1-compare/`.
- **Bản quyền**: Toàn bộ nội dung song ngữ, câu hỏi, widget và hình vẽ SVG đều tự soạn và vẽ mới hoàn toàn.

## 4. Hai kĩ năng đề xuất
| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-lc-compare` | So sánh độ dài và đơn vị đo | Comparing lengths and units | `w-align`, `p-whatif`, `p-compare`, `a-box` |
| `m1-lc-ruler` | Đặt vạch 0 và đọc thước cm | Aligning with 0 and reading cm | `w-read`, `p-measure`, `p-error`, `a-ruler-edge` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
