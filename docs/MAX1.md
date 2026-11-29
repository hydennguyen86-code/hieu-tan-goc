# Smartlearn trên Max1

Địa chỉ dự kiến là `https://smartlearn.hydennguyen.com`.

Trên Max1, dùng Python 3 để chạy origin chỉ nghe trên loopback:

```sh
python3 serve-learning.py --public-origin https://smartlearn.hydennguyen.com
```

Trong Cloudflare Zero Trust, tạo ứng dụng Access cho `smartlearn.hydennguyen.com` và giới hạn các tài khoản gia đình. Sau đó thêm **Published application** vào tunnel chạy trên Max1 với URL dịch vụ `http://127.0.0.1:8875` và bật **Protect with Access**. Kiểm tra bằng một cửa sổ ẩn danh: khách chưa đăng nhập phải thấy cổng Access. [Hướng dẫn Cloudflare](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)

## Tổng kết và AI

Tạo mã tổng kết một lần trên Max1 bằng `python3 gold-relay.py --init`. Nếu đã dùng relay Gold trên Max1 thì dùng lại cấu hình. Trong app, mỗi bé chọn hồ sơ và mã riêng trên **một trình duyệt chính**. Bố mẹ nhập mã riêng trong mục tổng kết để xem cả hai. Tiến độ học chi tiết tiếp tục lưu trong trình duyệt. Máy khác có thể chuyển tiến độ bằng xuất/nhập JSON.

Nếu Max1 có model Ollama đã tải trên máy, chọn tên chính xác từ `ollama list` và chạy lại origin với tuỳ chọn `--model`:

```sh
python3 serve-learning.py --public-origin https://smartlearn.hydennguyen.com --model TEN_MODEL_DA_CAI
```

API Ollama chỉ cần nghe tại `127.0.0.1:11434`. Cloudflare Tunnel trỏ vào cổng 8875. Trong **Bố mẹ → Huy chương Vàng → Tổng kết từ các máy**, lưu mã Bố mẹ và chọn **AI trên Max1 · tổng hợp 7 ngày**. Model nhận số lượt hoạt động, số Vàng, lượt ôn và mục tiêu của từng lớp. Không có tên, câu trả lời hay câu giải thích tự do. App không tự chuyển sang dịch vụ đám mây. [Ollama API](https://docs.ollama.com/api/chat)
