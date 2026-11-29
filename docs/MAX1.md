# Smartlearn trên Max1

Địa chỉ đang chạy là `https://smartlearn.hydennguyen.com`. Máy phục vụ hiện tại là MacBook Pro. Origin nằm trong `~/smartlearn-app` và được quản lý bằng LaunchAgent `com.hyden.smartlearn`. Nếu chuyển sang Max1, xác nhận lại máy chạy connector và origin trước khi đổi route.

## Tunnel hiện tại

Tunnel `nhip-song-home` được quản lý cục bộ bằng `~/.cloudflared/nhip-song-home.yml`. Khi thêm hoặc đổi hostname, sao lưu file này, sửa mục `ingress` trên máy chạy connector và đặt rule trước catch-all. Tạo DNS khi hostname mới chưa có bản ghi, rồi nạp lại dịch vụ cloudflared và kiểm cả các hostname đang dùng chung tunnel.

```sh
cloudflared tunnel --config ~/.cloudflared/nhip-song-home.yml ingress validate
cloudflared tunnel --config ~/.cloudflared/nhip-song-home.yml ingress rule https://smartlearn.hydennguyen.com
```

Rule Smartlearn hiện trỏ `http://127.0.0.1:8875`. Danh mục Published application trong dashboard áp dụng cho tunnel quản lý từ xa. [Cấu hình tunnel cục bộ](https://developers.cloudflare.com/tunnel/features/locally-managed-tunnels/configuration-file/)

Trên Max1, dùng Python 3 để chạy origin chỉ nghe trên loopback:

```sh
python3 serve-learning.py --public-origin https://smartlearn.hydennguyen.com
```

Nếu gia đình chọn bật Access, tạo ứng dụng Access cho `smartlearn.hydennguyen.com` và giới hạn tài khoản gia đình. Giữ route origin hiện có và kiểm tra xác thực JWT theo hướng dẫn Cloudflare. Kiểm tra bằng cửa sổ ẩn danh để xác nhận khách chưa đăng nhập thấy cổng Access. [Hướng dẫn Cloudflare](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)

## Tổng kết và AI

Tạo mã tổng kết một lần trên Max1 bằng `python3 gold-relay.py --init`. Nếu đã dùng relay Gold trên Max1 thì dùng lại cấu hình. Trong app, mỗi bé chọn hồ sơ và mã riêng trên **một trình duyệt chính**. Bố mẹ nhập mã riêng trong mục tổng kết để xem cả hai. Tiến độ học chi tiết tiếp tục lưu trong trình duyệt. Máy khác có thể chuyển tiến độ bằng xuất/nhập JSON.

Nếu Max1 có model Ollama đã tải trên máy, chọn tên chính xác từ `ollama list` và chạy lại origin với tuỳ chọn `--model`:

```sh
python3 serve-learning.py --public-origin https://smartlearn.hydennguyen.com --model TEN_MODEL_DA_CAI
```

API Ollama chỉ cần nghe tại `127.0.0.1:11434`. Cloudflare Tunnel trỏ vào cổng 8875. Trong **Bố mẹ → Huy chương Vàng → Tổng kết từ các máy**, lưu mã Bố mẹ và chọn **AI trên Max1 · tổng hợp 7 ngày**. Model nhận số lượt hoạt động, số Vàng, lượt ôn và mục tiêu của từng lớp. Không có tên, câu trả lời hay câu giải thích tự do. App không tự chuyển sang dịch vụ đám mây. [Ollama API](https://docs.ollama.com/api/chat)

## Kiểm tra trên MacBook Pro

`qwen3.5:4b` đã trả được báo cáo tiếng Việt và ba gợi ý bằng dữ liệu minh hoạ, khi adapter gửi `think: false`. Bản đang phục vụ trong `~/smartlearn-app` chưa có thay đổi này, cấu hình Gold hoặc đối số `--model`. Để bật về sau, cập nhật adapter khi triển khai, dùng cấu hình Gold trên đúng máy và chọn `--model qwen3.5:4b` nếu model có trong `ollama list`. Xác minh với dữ liệu minh hoạ trước khi thử với số liệu của hai bé.
