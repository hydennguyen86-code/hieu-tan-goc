# Kiểm thử và phát hành

## 1. Test tự chạy trên mỗi PR (`.github/workflows/ci.yml`)
| Việc | Lệnh | Chạy ở đâu |
|---|---|---|
| Unit test (Node) | `npm test` | CI job `unit` |
| Python | `python3 -B tests/family_test.py` và `python3 -B tests/serve_learning_test.py` | CI job `unit` |
| Luồng trình duyệt trọng yếu | `node tests/e2e/critical.js` | CI job `browser` (Chromium của Playwright, Ubuntu) |

`tests/e2e/critical.js` chạy lần lượt: `smoke` (mở bài, đổi hồ sơ), `today` (đề xuất, luyện lỗi, hỏi lại), `today-path` (kiểm tra đầu vào, luyện kỹ năng, ôn trộn), `today-report` (nộp đề → luyện, báo cáo bố mẹ), `mock-exams`, `family` (PIN, hai máy), `resilience` (tải lại giữa bài, mất mạng rồi có lại, máy thứ hai, sao lưu/phục hồi), `path-a11y` (bàn phím, chữ 200 %, 390 px, không kéo thả). Chạy riêng một luồng: `node tests/e2e/critical.js today-path`.

Chạy trên Mac này:
```bash
export PLAYWRIGHT_PATH=/Users/admin/smartlearn-qa/node_modules/playwright-core
export CHROME_PATH="/Users/admin/Library/Caches/ms-playwright/chromium-1255/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
perl -e 'alarm 1500; exec @ARGV' node tests/e2e/critical.js
```
Mọi luồng dùng **hồ sơ giả** (tên `Be Thu …`, PIN giả trong thư mục tạm); không đụng `~/.config/hieu-tan-goc`, `~/Smartlearn`, hay trang thật.

## 2. Thiết bị đã dùng và phần còn chờ
- Đã chạy: MacBook này, Chrome for Testing 1255 (Chromium), khung điện thoại 390×844 và máy tính 1280×800, giả lập mất mạng bằng Playwright.
- Chưa chạy trên thiết bị thật cho các trang mới: iPhone/iPad Safari, điện thoại Android, phóng to chữ bằng cài đặt hệ điều hành (test dùng cỡ chữ gốc 200 % thay thế). Cần người lớn thử tay theo mục 4.
- Đã biết: ở chữ 200 %, phần **cũ** của trang Bố mẹ (thanh môn học, bảng Cúp Vàng) vẫn tràn ngang; mục báo cáo mới thì vừa.

## 3. Triển khai (chỉ khi chủ duyệt; KHÔNG làm trong PR)
Trang thật chạy từ `~/smartlearn-app` (LaunchAgent `com.hyden.smartlearn`, cổng 8875, Cloudflare tunnel). Dữ liệu gia đình ở `~/.config/hieu-tan-goc`, PIN/API key ở `~/Smartlearn/`: không chép, không ghi đè.

Ghi lại commit **trước** khi chép, để biết đang chạy bản nào và quay về được:
```bash
node tools/check-deploy.js http://127.0.0.1:8875 --branch origin/qoder-noi-dung   # dòng "Bản đang chạy" = commit hiện tại
```
Sau khi chép bản mới (giữ cách sao lưu `~/smartlearn-app.bak-<ngày-giờ>` như các lần trước):
```bash
node tools/check-deploy.js http://127.0.0.1:8875 --commit origin/qoder-noi-dung
```
- `KẾT QUẢ: ĐẠT`: trang có đủ mọi file mà `index.html` và `lessons/manifest.js` gọi tới, và mọi file khớp đúng commit mong đợi.
- `THIẾU FILE`: manifest mới nhưng thiếu file bài (chép thiếu thư mục `lessons/<id>/`).
- `KHÁC BẢN MONG ĐỢI` + `Bản đang chạy: <commit cũ>`: trang còn phục vụ bản cũ (chưa chép xong, chép nhầm thư mục, hoặc trình duyệt/tunnel còn giữ bản cũ). Script chỉ gửi GET, không ghi gì lên máy chủ.
- Kiểm tra qua tên miền thật cũng được: `node tools/check-deploy.js https://smartlearn.hydennguyen.com --commit origin/qoder-noi-dung`.

**Quay về bản trước:** dừng dịch vụ, đổi tên `~/smartlearn-app` thành `~/smartlearn-app.loi-<ngày-giờ>`, đổi tên bản sao lưu gần nhất `~/smartlearn-app.bak-<ngày-giờ>` thành `~/smartlearn-app`, chạy lại dịch vụ, rồi chạy `check-deploy.js` với `--commit <commit cũ đã ghi>` để xác nhận. Dữ liệu tiến độ của bé nằm ở `~/.config/hieu-tan-goc`, không nằm trong thư mục app, nên quay về bản cũ không mất tiến độ (bản cũ bỏ qua trường mới `today.evidence`, bản mới đọc lại được).

## 4. Thử tay trong 10 phút sau khi triển khai (thiết bị thật)
1. Điện thoại của bé lớp 3: trang chủ có thẻ "Hôm nay học gì?". Hồ sơ đã học thì **không** bị hỏi "Con đang ở đâu?"; bấm dòng "Con đang ở đâu?" dưới thẻ để thử 6 câu.
2. Bấm "Luyện ngay" ở một gợi ý, làm 1 câu, tắt Wi-Fi, làm nốt, bật lại Wi-Fi: trang Bố mẹ trên máy khác thấy kết quả sau khi mở lại.
3. Trang Bố mẹ: mỗi bé có mục "Lộ trình Toán 3/Toán 7" riêng; "Mở lượt luyện" mở đúng bé.
4. Bật cỡ chữ lớn của điện thoại: các trang mới không phải kéo ngang.
