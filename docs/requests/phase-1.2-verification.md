# Kiểm tra giai đoạn 1.2

## Bản gốc trên Mac

Commit bàn giao `b86f720`. `npm test` qua 166/166. Smoke trên Mac qua đủ 16 bước, chạy qua `file://` với Chromium headless 1248 đã có sẵn và Playwright của môi trường Codex. Đường dẫn trình chạy được đặt trong một tệp tạm ngoài repo. Cài đặt mặc định của Playwright tìm Chromium 1234, không có sẵn trên máy.

Bàn giao từ Claude ghi smoke đỏ ở `tests/e2e/smoke.js:85`, khi kiểm tra số phần tử `[data-analysis] .fb-no`. Lần chạy smoke trên Mac không tái hiện lỗi.

Một phép thử riêng trên Mac quan sát được khung phân tích ngay sau khi chọn sai, đầy đủ nút phương án bị khoá, và khung phân tích bị thay bằng cổng hiểu lỗi khi hết thời gian đọc. Khi tải lại, câu hỏi vẫn khoá. Chọn sai cổng giữ khoá. Chọn đúng cổng mở lượt trả lời lại và vẫn cần chọn đáp án để hoàn thành câu. Phép thử qua và không ghi nhận lỗi JavaScript.

Giải thích có khả năng cho khác biệt là thời điểm đo. Smoke rút thời gian đọc còn 1%, trong khi hàm `clickOpt` đã chờ 30 ms sau cú bấm và thực hiện thêm truy vấn trình duyệt trước khi dòng 85 đếm khung. Nếu cổng đã xuất hiện, khung phân tích đúng thiết kế đã bị thay với số đếm bằng 0. Chưa xác nhận được trạng thái DOM tại lần lỗi của Claude. Mã lõi và smoke được giữ nguyên.

Smoke lặp lại trên Mac trong lúc chạy full gốc cũng qua đủ 16 bước.

## p7-magnet · Nam châm và từ trường

- Tạo `lessons/p7-magnet/widgets.js`, `lessons/p7-magnet/lesson.js`, `tests/p7-magnet.test.js`. Đăng ký trong manifest bản tách riêng. Bài bắt đầu bằng hiện tượng thực tế nên không đặt tiền đề bắt buộc. Ma sát là liên kết đọc thêm.
- Mô phỏng đổi cực và khoảng cách của hai thanh nam châm, sau đó dùng la bàn ở nhiều vị trí. Mũi tên lực trong mô hình là độ lớn minh hoạ. Kim chỉ hướng theo mô hình từ trường ngoài thanh, bỏ qua các nguồn từ trường khác.
- `npm test` 171/171. Smoke qua đủ 16 bước. E2E riêng qua cả bảy bước ở 1280×800 và 390×844, mọi nhiệm vụ tự đánh dấu bằng thao tác thực, không cuộn ngang trang hay có lỗi console.
- Đã mở xem ảnh `docs/screenshots/p7-magnet-explore-desktop.png` và `docs/screenshots/p7-magnet-summary-desktop.png`. Video dùng liên kết tìm kiếm Việt–Anh, chưa xác nhận video riêng. Không có PhET. Chưa chạy Safari/Edge hay đo tương phản AA bằng công cụ.

Kết quả `full.js` gốc qua 16/16 bài ở mỗi cỡ màn hình, không có Blocker. Có 1 Major vì bản đồ toàn bộ ở 390 px cuộn ngang 3 px và 250 Minor, phần lớn liên quan đến hình tĩnh cuộn trong khung. Bản có Nam châm vẫn qua 16 bài cũ ở từng cỡ màn hình. Full báo thêm 6 Major vì mã kiểm thử cố định 16 bài và danh sách 16 bài cũ, nên không chạy qua bài mới rồi vẫn đòi mọi nút đã qua. Giữ nguyên mã kiểm thử. Bài Nam châm được chạy hết riêng như ghi ở trên.

## p7-sound-reflection · Phản xạ âm và chống ô nhiễm tiếng ồn

- Tạo `lessons/p7-sound-reflection/widgets.js`, `lessons/p7-sound-reflection/lesson.js`, `tests/p7-sound-reflection.test.js`. Manifest cho học sau `p7-sound`.
- `npm test` 176/176. Smoke 16/16. E2E riêng qua cả bảy bước ở 1280×800 và 390×844, hai tác vụ tự đánh dấu bằng thao tác thực. Full nguyên trạng hoàn thành 16/16 bài cũ ở cả hai cỡ màn hình, báo 7 Major và 250 Minor như bản Nam châm.
- Đã mở xem ảnh khám phá và sơ đồ. Mô hình dùng một lần dội, tốc độ âm gần 343 m/s và hệ số phản xạ minh hoạ, không mô phỏng độ giảm theo khoảng cách hoặc kết luận về ngưỡng nghe của mọi người. Không phát âm. Video dùng liên kết tìm kiếm Việt–Anh, không có PhET. Chưa kiểm Safari/Edge hoặc đo tương phản bằng công cụ.

## Huy chương Vàng trong bản học thử riêng

Đưa các tệp Gold đã làm ở bản cũ vào bản học thử, giữ cổng PIN mới. Kiểm thử Gold qua 5/5. Đã chạy thử trên Chromium qua file://, từ thiết lập PIN, đổi mục tiêu riêng thành 5, thực sự hoàn thành bảy bước và nhận một Vàng, đến tải lại, mở PIN và xem tổng kết. Chưa thử mạng Tailscale trên hai máy thật. Xem hướng dẫn tuỳ chọn ở `docs/gold-medals.md`.

## p7-light-shadow · Năng lượng ánh sáng, tia sáng và vùng tối

- Tạo `lessons/p7-light-shadow/widgets.js`, `lessons/p7-light-shadow/lesson.js`, `tests/p7-light-shadow.test.js`. Đăng ký Bài 15 và cập nhật phạm vi dòng Bài 16–17 của bài phản xạ đã có. Bài Bóng không yêu cầu học phản xạ trước.
- `npm test` 181/181. Smoke 16/16. E2E riêng qua bảy bước trên 1280×800 và 390×844. Hai nhiệm vụ tự đánh dấu bằng nút thật, không có lỗi console.
- Đã mở xem ảnh mô phỏng và sơ đồ. Dùng mô hình tia trong môi trường đồng tính, vật chắn đục và nguồn đối xứng. Chỉ kết luận về vùng tối/vùng nửa tối trong cấu hình minh hoạ. Video dùng liên kết tìm kiếm Việt–Anh, không có PhET. Chưa kiểm Safari/Edge hoặc đo tương phản bằng công cụ.

## m3-data-tables · Đọc bảng số liệu lớp 3

- Tạo `lessons/m3-data-tables/widgets.js`, `lessons/m3-data-tables/lesson.js`, `tests/m3-data-tables.test.js`. Đăng ký Toán 3, có thể học ngay.
- `npm test` 185/185 trên bản 20 bài. E2E riêng qua bảy bước ở 1280×800 và 390×844, ba nhiệm vụ tự đánh dấu bằng thao tác thực, không có lỗi console.
- Đã mở xem ảnh bảng tương tác và sơ đồ. Hàng, cột và ô hiện bằng bảng HTML có tiêu đề, hình chấm đi kèm để đếm. Video dùng liên kết tìm kiếm Việt–Anh, không có PhET. Chưa kiểm Safari/Edge hoặc đo tương phản bằng công cụ.

## Bản học thử 20 bài

- Unit 185/185. Huy chương Vàng 5/5. Relay loopback 6/6. Bốn bài mới đã được chạy qua đủ bảy bước ở cả hai cỡ màn hình bằng bộ chạy riêng, vì `full.js` cũ cố định danh sách 16 bài.
- Smoke trực tiếp trên bản 20 bài có một lần lỗi ở dòng 141, đếm tổng `guard.fast` là 3 thay vì 2. Lần smoke kế tiếp trong preflight của full chạy qua. Dòng 141 đếm tích luỹ từ đầu phiên, gồm cả các cờ bấm nhanh có thể phát sinh trước bước đang kiểm. Khác với lỗi dòng 85 trong bàn giao. Không thay mã smoke hoặc cổng chống đoán mò.
- Các ảnh trong `docs/screenshots/` có tên ID bài, `explore` hoặc `summary`, và cỡ `desktop`. Đã mở xem cả hai loại cho từng bài mới. Không dùng video ID chưa xác minh. Chưa kiểm trên Safari/Edge, chưa đo AA toàn giao diện bằng công cụ, chưa kết nối hai máy thật qua Tailscale.

`full.js` trên bản 20 bài trước khi đưa giao diện điện thoại vào đã kết thúc sau 643 giây. Qua 16 bài cũ trên mỗi cỡ màn hình, 0 Blocker, 7 Major, 250 Minor. Sáu Major do kỳ vọng danh sách 16 bài cố định, một do bản đồ toàn bộ cuộn 3 px ở 390 px. Bản giao diện điện thoại sau đó kiểm riêng trang chủ, toàn bộ bản đồ và bài học ở 320, 390, 430 và 1280 px. Cả bốn cỡ không cuộn ngang toàn trang và không có lỗi JavaScript. Ảnh điện thoại đã mở xem. Origin có 7 ca qua, tổng hợp Ollama có 3 ca qua bằng mô phỏng phản hồi. Chưa chạy với Ollama thật trên Max1.

## QA cập nhật

Full chạy theo thứ tự manifest, có driver cho cả bốn bài giai đoạn 1.2 và thêm luồng đề ôn. Một lượt đầy đủ qua 20/20 bài ở desktop và 20/20 ở kích thước điện thoại, không có Blocker hoặc Major, thoát mã 0 (780 giây). Luồng đề ôn, điểm/mastery và trang Bố mẹ đều qua trên hai cỡ màn hình. Còn 268 Minor, trong đó 266 lượt ghi nhận hình tĩnh vượt khung hiển thị hoặc được đặt trong vùng cuộn. Báo cáo tổng số nhiệm vụ tự đánh dấu đã được chỉnh sau lượt chạy để cộng cả hai cỡ màn hình.
