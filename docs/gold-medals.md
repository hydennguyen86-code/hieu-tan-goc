# Huy chương Vàng trên hai máy Mac

## Học và xem tại máy

Mở `index.html` trong Chrome như trước. Mỗi đề mục trao một Huy chương Vàng khi lần đầu đạt **Đã vững**. App dùng điều kiện hiện có là hoàn thành bảy bước và đạt ít nhất 70% câu đúng ngay lần thử đầu. Trang chủ hiện mục tiêu của bé. Trang **Bố mẹ → Huy chương Vàng** cho đặt 3 hoặc 5 Vàng/ngày riêng cho từng hồ sơ và xem hoạt động kể cả khi chưa có Vàng.

Giữ nguyên vị trí thư mục app hoặc xuất và nhập bản sao lưu tiến độ trước khi đổi vị trí hay trình duyệt. Điểm và lịch ôn vẫn lưu trên máy bé. Tính năng đồng bộ chỉ gửi mã hồ sơ, mục tiêu, ID đề mục đạt Vàng, ngày học và số lượt hoạt động.

## Bật xem chung qua Tailscale

Dùng một trong hai Mac làm máy nhận. Máy nhận cần chạy Python 3 và Tailscale, giữ thức trong lúc hai bé cần gửi kết quả. Cả hai Mac đăng nhập cùng mạng Tailscale có quyền truy cập máy nhận.

1. Tại máy nhận, mở Terminal trong thư mục `app` rồi chạy `python3 gold-relay.py --init` một lần. Lệnh tạo tệp riêng `~/.config/hieu-tan-goc/gold-relay.json` chứa ba mã khác nhau. Mở tệp này để lấy mã riêng cho `p7`, `p3` và `parent`.
2. Chạy `python3 gold-relay.py` và giữ cửa sổ Terminal mở. Dịch vụ lắng nghe tại 127.0.0.1:8874.
3. Trong một cửa sổ Terminal khác, chạy `tailscale serve --bg --https=8874 http://127.0.0.1:8874`. Nếu chưa có lệnh `tailscale`, thử `/Applications/Tailscale.app/Contents/MacOS/Tailscale serve --bg --https=8874 http://127.0.0.1:8874`. Dùng đúng URL HTTPS được in ra, kể cả cổng `:8874`. Nếu Tailscale yêu cầu bật HTTPS cho mạng, quản trị viên mạng xử lý bước đó. Dùng **Serve** để truy cập riêng trong tailnet. [Tài liệu Tailscale Serve](https://tailscale.com/docs/reference/tailscale-cli/serve)
4. Trên mỗi Mac, mở bản app đã cập nhật tại vị trí dùng thường ngày. Vào **Bố mẹ → Huy chương Vàng → Tổng kết hai máy qua Tailscale**. Nhập địa chỉ HTTPS, chọn đúng hồ sơ được gửi từ máy đó và dán đúng mã của hồ sơ. Chọn **Lưu và kết nối**. Nếu Chrome hỏi quyền truy cập mạng cục bộ khi kết nối, kiểm tra đích là máy nhận qua Tailscale rồi cho phép.
5. Trong trình duyệt bố mẹ dùng để xem tổng kết, nhập cùng địa chỉ và mã `parent`. Có thể đồng thời thiết lập mã gửi của bé trên trình duyệt đó. Chọn **Tải tổng kết** để xem cả hai hồ sơ, đổi ngày để kiểm tra và nhìn mốc cập nhật của từng máy. Ai dùng chung hồ sơ trình duyệt này đều có thể truy cập các mã đã lưu. Nếu cần giữ mã Bố mẹ riêng, dùng một hồ sơ Chrome dành cho bố mẹ.

Mỗi bé chỉ nên gửi từ một máy đã chọn. Khi mất kết nối, bé tiếp tục học và app gửi lại bản tổng kết khi được mở và kết nối trở lại. Nếu một máy chưa gửi được, trang Bố mẹ hiện dữ liệu gần nhất đã nhận và thời điểm nhận.

Để dừng nhận, nhấn Ctrl+C ở cửa sổ Python. Tắt đường dẫn riêng của tính năng bằng `tailscale serve --https=8874 off`. Kết quả đã nhận nằm bên cạnh tệp cấu hình, trong `gold-relay.json.summaries`.
