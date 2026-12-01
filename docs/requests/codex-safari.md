# Kiểm tra Hiểu Tận Gốc trên WebKit

Kiểm tra ngày 30/11/2026 bằng Playwright 1.65.1. Bộ kiểm thử dùng bản app trong thư mục dự án. Smoke, đề ôn và kiểm bài mở app bằng `file://`. Family dùng Python server trên loopback, cổng 8941 cho WebKit và 8942 cho Chromium, với PIN, khóa mẫu và thư mục dữ liệu tạm trong `~/smartlearn-qa`.

## Kết quả

| Kiểm thử | WebKit | Chromium |
| --- | --- | --- |
| `smoke.js` | 16 phần đạt | 16 phần đạt |
| `family.js` | Đạt | Đạt |
| `mathFlow` | Desktop và phone đạt | Desktop và phone đạt |
| `semesterFlow` | Desktop và phone đạt | Desktop và phone đạt |
| 24 bài × 7 bước ở 390 × 844 | 168/168 bước | 168/168 bước |
| 24 bài × 7 bước ở 430 × 932 | 168/168 bước | 168/168 bước |

`npm test` đạt **296/296** trên bản kiểm tra, kể cả khi chạy lại từ bản sao độc lập trong `~/smartlearn-qa`. Một bài `m7-rational` được thêm vào workspace sau khi chốt bản kiểm tra 24 bài. Lượt chạy lại tại workspace lúc ghi báo cáo có **314 đạt, 5 lỗi**, cả năm ở test bài mới. Bài mới nằm ngoài bản đã chạy ma trận e2e.

Lượt kiểm tra bài bật `isMobile` và `hasTouch`. Cả bốn cấu hình đi qua cùng 24 bài trong manifest, không gặp lỗi console hoặc lỗi JavaScript trên trang và không có cuộn ngang toàn trang. Một số sơ đồ rộng có vùng vuốt ngang riêng với chỉ dẫn ngay dưới hình.

Playwright gửi thao tác chạm thật trong trình duyệt mô phỏng cho chọn hồ sơ, chuyển bước, trả lời mở bài, lật thẻ và nút mô phỏng được lấy mẫu. Cả 24 nút mô phỏng lấy mẫu mỗi cấu hình nhận sự kiện bấm. Với hai nút có hiệu ứng phụ thuộc trạng thái hoặc khung hình, lượt kiểm tra riêng đặt lực kéo trước khi bấm **Thả tay** và chờ mô phỏng xe đổi trạng thái sau khi bấm **Nguy hiểm!**. Các mô phỏng kéo nhận chuỗi `PointerEvent` kiểu touch và cập nhật hình, gồm vách phản xạ âm, hai chế độ gương, electron NaCl, các tay nắm hình học, kim phút, la bàn và quả địa cầu. Cử chỉ kéo này kiểm tra logic của app trong từng engine bằng sự kiện tổng hợp. Thao tác kéo ngón tay của iOS vẫn cần xác nhận trên thiết bị thật.

## Lỗi bố cục và phần còn lại

| Bài và bước | Quan sát | Xử lý |
| --- | --- | --- |
| `p7-electromagnet`, bước 4 Sơ đồ | Hai nhãn tiếng Anh chạm dòng tiếng Việt kế tiếp trong sơ đồ nam châm điện ở cả hai kích thước. Ảnh cắt bước 4 cho thấy lỗi rõ ở ô Cấu tạo. | Tái hiện trên cả Chromium và WebKit. Để lại cho lần sửa sơ đồ chung. |
| `m3-measure`, bước 3 Vì sao? | Khung chữ SVG của số `5` và chú thích `1 cm = 10 mm` giao nhau ở phần phải của thước trên cả hai engine. | Để lại cho lần sửa sơ đồ chung. |

Không phát hiện lỗi riêng của WebKit cần sửa trong `js/` hoặc `css/`. Máy có Xcode Command Line Tools, nhưng `xcrun simctl list` báo thiếu `simctl`. Vì vậy chưa có ảnh chọn hồ sơ từ iPhone Simulator trên website đang chạy thật.

Đã xem lại các bảng ảnh thu nhỏ từ cả hai kích thước và đối chiếu ảnh chi tiết của hai sơ đồ giữa hai engine. Ảnh từng bước và kết quả JSON nằm trong `~/smartlearn-qa/shots/{webkit,chromium}/lessons-{390,430}`. Bảng ảnh WebKit có tên `contact-*.png`. Ảnh chi tiết nằm trong thư mục ảnh của từng engine.

## Thay đổi bộ kiểm thử

- `tests/e2e/lib.js` chọn trình duyệt qua `BROWSER`; mặc định là Chromium. Hàm dùng chung nhận cấu hình mobile và lưu ảnh dưới `SHOTS` khi biến này được đặt.
- `tests/e2e/family.js` dùng cùng cơ chế chọn trình duyệt, giới hạn cổng theo yêu cầu và truyền đường dẫn PIN, khóa, trạng thái, cấu hình AI và relay riêng cho server kiểm thử.
- `tests/e2e/safari-lessons.js` đọc danh sách bài từ manifest trong app, đi qua các bước, ghi lỗi console, đo cuộn ngang, dò nhãn SVG giao nhau và ghi kết quả chạm, kéo cùng ảnh. Chạy với `BROWSER=webkit`, `PLAYWRIGHT_PATH=~/smartlearn-qa/node_modules/playwright` và `QA_WIDTH=390` hoặc `430`. Có thể thêm `QA_LESSON=p7-magnet` để mở riêng bài Nam châm và từ trường.
- Playwright được cài trong `~/smartlearn-qa`; repo không có dependency mới.

## Năm thao tác bố mẹ nên tự thử trên iPhone

1. Mở trang bằng Safari, chọn từng hồ sơ và đăng nhập trên máy của gia đình. Đóng rồi mở lại Safari để kiểm tra máy nhớ đúng hồ sơ và tiến độ.
2. Vào một bài ở chế độ **VI+EN**. Chạm qua các bước, thử một đáp án sai và xem phần giải thích trước khi làm lại.
3. Kéo kim phút trong bài Xem đồng hồ và chấm laze trong bài Phản xạ ánh sáng. Thả tay rồi kéo lần nữa để kiểm tra hình cập nhật và trang vẫn cuộn dọc được.
4. Trong bước Sơ đồ của bài Nam châm điện, vuốt ngang bên trong hình. Thử lại ở chế độ chỉ tiếng Việt để so độ dễ đọc của các nhãn.
5. Mở một đề ôn Toán, nhập đáp án số bằng bàn phím iPhone, chuyển câu rồi nộp. Quay về Trang chủ và mở lại để kiểm tra kết quả.
