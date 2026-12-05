# Cúp Vàng, Huy chương Vàng và đồng bộ giữa các máy

## Hai loại phần thưởng

- **Huy chương Vàng** (`js/quick-gold.js`): thưởng ngay trong bài. Bé được +1 khi xong một bước hoặc trả lời xong một câu hỏi. Khi làm lại phần luyện tập, chỉ câu đúng ngay lần đầu mới được thêm. Thi thử: +1 mỗi câu đúng, +5 khi nộp đề có ít nhất nửa số câu. Mỗi việc chỉ thưởng một lần.
- **Cúp Vàng** (`js/gold.js`): mỗi bài được một cúp khi lần đầu đạt **Đã vững**, tức là xong cả 7 bước và đúng ngay lần đầu ít nhất 70% số câu.

Trang chủ hiện mục tiêu Cúp Vàng hôm nay. Trang **Bố mẹ** có mục **Cúp Vàng và Huy chương Vàng · 7 ngày gần nhất**: đặt mục tiêu 3 hoặc 5 cúp mỗi ngày riêng cho từng bé, và xem hoạt động học kể cả ngày chưa có cúp.

## Cách dùng hiện nay: trang web gia đình

App chạy tại `https://smartlearn.hydennguyen.com` (máy chủ `serve-learning.py --family`, xem `docs/MAX1.md`).

1. Mỗi bé chọn tên và nhập mã PIN của mình **một lần** trên mỗi máy. Bé lớp 3 đến lớp 9 đều dùng được.
2. Từ đó bài đang học, thẻ ôn, lỗi sai, Cúp Vàng và Huy chương Vàng tự đồng bộ lên máy chủ khi có mạng. Mở cùng tên trên máy khác sẽ tải bản mới.
3. Trang Bố mẹ hỏi mã PIN bố mẹ mỗi lần vào và cho xem tiến độ của mọi bé (chỉ đọc).

Mã PIN nằm trong `~/Smartlearn/MA-PIN.txt` trên máy chủ, không bao giờ đưa lên GitHub.

**Dữ liệu gửi đi:**
- Lên máy chủ gia đình: toàn bộ tiến độ của từng bé (bài, câu trả lời, thẻ ôn, lỗi, phần thưởng).
- Ra ngoài nhà: chỉ khi bố mẹ bấm **Tổng hợp 7 ngày bằng AI**. Máy chủ gửi số liệu bảy ngày theo lớp (số ngày học, phần thưởng, lượt ôn, mục tiêu), không có tên và câu trả lời, sang dịch vụ AI bố mẹ chọn (Claude, OpenRouter, hoặc Ollama chạy ngay trên máy chủ).

## Mở `index.html` không qua máy chủ

Mở `index.html` trong Chrome (file://) vẫn chạy: tiến độ lưu trong trình duyệt của máy đó, không có PIN, không đồng bộ. Muốn chuyển sang máy khác hay đổi trình duyệt thì dùng **xuất và nhập bản sao lưu** (JSON).

## Cách cũ: tổng kết hai máy qua Tailscale (chỉ hai hồ sơ `p3`, `p7`)

> Cách này có trước chế độ gia đình. `gold-relay.py` chỉ nhận đúng hai hồ sơ `p3` và `p7` (`PROFILES = ("p3", "p7")`), nên **bé mới (lớp 4, 5, 6, 8, 9 hay bạn học thêm) không đồng bộ được qua đường này**. Chỉ dùng khi không chạy trang web gia đình.

Một máy Mac làm máy nhận, cần Python 3 và Tailscale, và phải thức trong lúc các bé gửi kết quả.

1. Trên máy nhận, trong thư mục app, chạy `python3 gold-relay.py --init` một lần. Lệnh tạo `~/.config/hieu-tan-goc/gold-relay.json` có ba mã: `p7`, `p3` và `parent`.
2. Chạy `python3 gold-relay.py` và để cửa sổ Terminal mở. Dịch vụ nghe tại `127.0.0.1:8874`.
3. Ở cửa sổ Terminal khác: `tailscale serve --bg --https=8874 http://127.0.0.1:8874` (nếu chưa có lệnh `tailscale`, dùng `/Applications/Tailscale.app/Contents/MacOS/Tailscale`). Dùng đúng địa chỉ HTTPS được in ra, kể cả `:8874`. [Tài liệu Tailscale Serve](https://tailscale.com/docs/reference/tailscale-cli/serve)
4. Trên máy của từng bé: **Bố mẹ → Tổng kết hai máy qua Tailscale**, nhập địa chỉ, chọn hồ sơ, dán mã của hồ sơ đó, bấm **Lưu và kết nối**.
5. Trên trình duyệt bố mẹ: nhập cùng địa chỉ và mã `parent`, bấm **Tải tổng kết**. Ai dùng chung hồ sơ Chrome này đều thấy các mã đã lưu, nên bố mẹ nên dùng một hồ sơ Chrome riêng.

Đường này chỉ gửi mã hồ sơ, mục tiêu, các bài đạt Cúp Vàng, ngày học và số lượt hoạt động. Tiến độ chi tiết vẫn ở trên máy bé.

Dừng: nhấn Ctrl+C ở cửa sổ Python, rồi tắt đường dẫn bằng `tailscale serve --https=8874 off`. Kết quả đã nhận nằm trong `gold-relay.json.summaries`, cạnh tệp cấu hình.
