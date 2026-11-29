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

## Claude API và OpenRouter

Trang Bố mẹ → Huy chương Vàng → Tổng kết từ các máy có bộ chọn dịch vụ AI. Mặc định là Claude API. Ollama dùng đối số `--model` như trên. Hai dịch vụ API dùng tệp cấu hình riêng trên máy chủ, mặc định `~/.config/hieu-tan-goc/ai-providers.json`, quyền `0600`. Có thể cấu hình một hoặc cả hai khối `claude` và `openrouter`. Mỗi khối chứa chuỗi `model` (mã model tại nhà cung cấp) và `api_key` (thông tin xác thực chỉ lưu trên máy chủ). Với OpenRouter, chọn model hỗ trợ JSON Schema và endpoint cho phép tắt thu thập dữ liệu. Sau khi cấu hình, nạp lại LaunchAgent Smartlearn. Cấu hình Gold và mã Bố mẹ vẫn cần để lấy dữ liệu.

Chỉ khi bố mẹ bấm tổng hợp, máy chủ mới gửi số liệu bảy ngày gồm lớp, số ngày hoạt động, huy chương, lượt ôn và mục tiêu sang dịch vụ đã chọn. [Claude API](https://platform.claude.com/docs/en/api/messages) · [OpenRouter](https://learn.openrouter.ai/courses/first-request/make-a-request)

## Học tiếp trên máy khác

Mỗi trình duyệt định cấu hình một hồ sơ. Trên Mac và điện thoại, vào **Bố mẹ → Huy chương Vàng → Tổng kết từ các máy**. Giữ địa chỉ của Smartlearn, chọn cùng hồ sơ và lưu cùng mã thiết bị của bé. Mã Bố mẹ chỉ dùng để đọc thống kê. Mã này không cấp quyền tải hồ sơ học.

1. Học xong trên máy A, về trang chủ, phần **Học tiếp trên máy khác**, bấm **Gửi tiến độ**.
2. Trước khi học trên máy B, chọn cùng hồ sơ, về trang chủ và bấm **Nhận tiến độ**.
3. Khi đổi chiều, gửi từ máy B trước. Nếu máy A đã thay đổi đồng thời, nút gửi báo xung đột và hai bản vẫn được giữ. Khi chọn nhận và xác nhận thay bản đang học, app để lại bản dự phòng ngay trên trình duyệt. Có thể bấm **Tải bản trước khi nhận** để giữ một tệp riêng.

Lần đầu, chọn máy đang có tiến độ đầy đủ nhất để gửi. Tiến độ trước đây khi mở bằng file:// nằm ở nơi khác, có thể chuyển vào web bằng chức năng xuất và nhập JSON trước khi gửi. App chuyển từng hồ sơ gồm bài, thẻ ôn, lỗi và huy chương. Tên, PIN và cài đặt AI ở nơi cũ. Sau lần gửi thành công đầu tiên, trang Bố mẹ dùng tổng kết đi kèm bản tiến độ đã gửi. App không tự hợp nhất hai lượt học song song.

Dữ liệu của hai hồ sơ nằm trong `gold-relay.json.progress`, cạnh cấu hình Gold trên máy chủ. Sao lưu tệp này khi sao lưu máy chủ. App yêu cầu mã thiết bị tương ứng cho cả đọc lẫn ghi.
