# Sonnet T1 - ghi chú

- Bài 20 (p7-electromagnet) đã đăng ký trong lessons/manifest.js ngay sau p7-magnet.
- Smoke (tests/e2e/smoke.js): mã hiện có đã dùng MutationObserver cho khung phân tích và so sánh guard.fast trước/sau (previousFast + 2); không cần sửa thêm. Chạy 9 lần liên tiếp đều OK (16 bước).
- WebKit: CHƯA kiểm được. `playwright install webkit` bị proxy chặn (403 cdn.playwright.dev / playwright.download.prss.microsoft.com). Chỉ có Chromium trong /opt/pw-browsers.
