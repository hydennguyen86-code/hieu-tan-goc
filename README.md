# Hiểu Tận Gốc — app học lớp 3 và lớp 7

Web tĩnh, song ngữ Việt–Anh. Không cần cài đặt, không cần mạng để học.

## Cách mở
1. Chép cả thư mục này về máy (có thể bỏ `tests/`, `scratchpad/`, `docs/screenshots/`).
2. Bấm đúp vào `index.html`. Nên dùng **Chrome hoặc Edge**.
3. Chọn một hồ sơ hoặc bấm **Tạo hồ sơ người học**, nhập tên và chọn lớp 3 hoặc lớp 7. Bấm **Đổi** ở góc trên để chuyển hồ sơ.

Mỗi hồ sơ lưu tiến độ riêng trong trình duyệt. Khi chuyển máy, dùng chức năng xuất và nhập bản sao lưu. Với máy chủ gia đình có PIN, bố mẹ quản lý danh sách người học trên máy chủ.

Safari có thể không cho lưu tiến độ khi mở file trực tiếp; khi đó trang Bố mẹ sẽ hiện cảnh báo. Hãy dùng Chrome/Edge.

## Bé học thế nào
- Mỗi bài 7 bước: đoán thử, khám phá, vì sao, sơ đồ, luyện tập, thực tế, ghi nhớ.
- "Đã vững" = xong 7 bước và đúng ngay lần đầu ít nhất 70% câu hỏi. Khi đó bài kế tiếp mới mở. Bố mẹ có thể mở khoá tay.
- Thẻ ghi nhớ quay lại theo lịch ôn ngắt quãng (FSRS).
- **Chống đoán mò:** chọn sai thì câu hỏi bị khoá; bé phải đọc phân tích, trả lời đúng một câu "vì sao lựa chọn của con sai" rồi mới được thử lại. Tải lại trang hay thoát ra vào lại cũng vẫn khoá. Bấm quá nhanh (chưa kịp đọc) thì lần bấm đó không được chấm.
- Ô nhập số hiểu cả cách viết Việt Nam (1.020 và 3,5) lẫn kiểu Anh (1,020 và 3.5); khi không rõ, app hỏi lại chứ không chấm sai.
- **Lỗi hay sai:** trang riêng gom các câu bé từng sai, có nút luyện lại.
- **Sáu kĩ năng:** biểu đồ lục giác ở trang chủ của bé; chỉ hiện số khi đủ dữ liệu.
- Mỗi bé có một tông màu giao diện riêng.

## Trang Bố mẹ
- **Mã PIN:** lần đầu vào, bố mẹ tự đặt mã PIN (4–8 chữ số) và một câu hỏi bí mật để lấy lại PIN khi quên. Sai 5 lần thì phải chờ 1 phút.
- Mã PIN là **rào chắn cho trẻ, không phải bảo mật thật**: mọi thứ nằm trong trình duyệt của máy bé, ai biết mở công cụ nhà phát triển (DevTools) đều đọc và xoá được. Nếu quên cả PIN lẫn câu trả lời: mở DevTools → Application → Local Storage → xoá mục `kl.parent` (tiến độ học không mất).
Tiến độ từng bài, mở khoá, đổi tên, tổng kết lỗi của hai anh em đặt cạnh nhau (tỉ lệ bấm bừa, tỉ lệ hiểu phân tích, lỗi đã sửa), xuất tổng kết lỗi.

## Sao lưu tiến độ
- Tiến độ chỉ nằm trong trình duyệt của máy đó (localStorage). Xoá dữ liệu trình duyệt hoặc đổi trình duyệt là mất.
- Trang Bố mẹ → **Xuất file JSON** để sao lưu; **Nhập file JSON** để khôi phục (sẽ hỏi xác nhận vì thay toàn bộ tiến độ trên máy).
- Mỗi bé một máy thì mỗi máy có dữ liệu riêng; hai máy không tự đồng bộ.

## Cần mạng cho việc gì
Chỉ hai thứ: mô phỏng PhET (bấm mới tải) và video YouTube (mở tab mới). Mất mạng thì bài học vẫn chạy đủ.

## Thêm bài mới
1. Thêm một dòng vào `lessons/manifest.js` (id, tên, lớp, môn, bài tiền đề).
2. Tạo `lessons/<id>/widgets.js` và `lessons/<id>/lesson.js` theo mẫu `lessons/p7-friction/`.
3. Quy cách đầy đủ ở `docs/SPEC.md`. Kiểm tra bằng `npm test` (cần Node, chỉ trên máy người soạn).

## Thành tích và thi đua hai anh em
- Trang **Thành tích**: tủ huy hiệu (thưởng cho bền bỉ và hiểu bài, không thưởng cho bấm nhanh) và bảng thi đua tuần.
- Điểm thi đua tính theo nỗ lực (ngày học, bài vững mới, lượt ôn, lỗi đã sửa, số lần hiểu phân tích), bấm bừa bị trừ điểm. Không tính theo số câu nên lớp 3 và lớp 7 thi công bằng.
- **Mỗi bé một máy:** không có máy chủ nên hai máy không tự biết điểm của nhau. Mỗi bé chép **mã thành tích** (dòng bắt đầu bằng `KL-`) của mình sang máy kia và nhập ở trang Thành tích. Mã chỉ chứa điểm thi đua của tuần đó; nhập mã không thay đổi tiến độ học của ai. Mã là tự khai, chỉ để khích lệ trong nhà.

## Trợ lí AI (tuỳ chọn, mặc định tắt)
- App chạy đầy đủ không cần AI. Nếu muốn, vào trang Bố mẹ → **Trợ lí AI**, dán API key của Claude, bấm Lưu rồi **Kiểm tra kết nối**.
- AI viết nhận định về lỗi của từng bé và 3 việc nên làm trong tuần. AI không quyết định điểm hay biểu đồ.
- **Key và chi phí:** key được lưu ngay trên máy của bé (không nằm trong file sao lưu hay mã thành tích). Hãy tạo một key riêng cho app này và đặt hạn mức chi tiêu thấp trong Console. App tự giới hạn 20 lượt gọi mỗi ngày. Có nút Xoá key.
- **Quyền riêng tư:** chỉ gửi dữ liệu học tập ẩn danh (lớp, nội dung câu hỏi, lựa chọn sai, vài tỉ lệ). Không gửi tên bé. Nếu bật "AI nhận xét câu bé tự giải thích", câu bé gõ được gửi đi; app tự xoá tên hồ sơ khỏi câu đó nhưng không lọc được tên người khác mà bé tự gõ.
- **Key không được giấu:** bé có thể nhìn thấy key nếu mở công cụ nhà phát triển của trình duyệt. Vì vậy hãy dùng key riêng, đặt hạn mức chi tiêu theo tháng thật thấp, và xoá key khi không dùng.
- **Chưa thử với API thật.** Nếu "Kiểm tra kết nối" báo không kết nối được khi mở app bằng cách bấm đúp file, hãy mở bằng `start.command` (macOS, cần python3) hoặc `start.bat` (Windows, cần Python). Hai file này chạy một máy chủ nhỏ chỉ trên máy đó (127.0.0.1).
- **Lưu ý quan trọng:** tiến độ lưu theo cách mở. Mở bằng `start.command`/`start.bat` là một "địa chỉ" khác với bấm đúp `index.html`, nên tiến độ không tự đi theo. Hãy chọn một cách mở và dùng mãi; muốn đổi thì Xuất file JSON ở cách cũ rồi Nhập ở cách mới.

## Chưa có trong bản này
AI sinh câu hỏi biến thể; nhãn ngộ nhận riêng cho từng lựa chọn sai; biến thể viết tay cho các câu hay bị đoán.

## Ghi công
- Mô phỏng: PhET Interactive Simulations, University of Colorado Boulder, giấy phép CC BY 4.0 (phet.colorado.edu).
- Lịch ôn: thư viện ts-fsrs (giấy phép MIT), kèm trong `vendor/`.
- Nội dung bài học và hình vẽ do dự án tự viết, bám phạm vi chương trình GDPT 2018 / SGK Kết nối tri thức, không chép lời văn sách. Dùng trong gia đình, phi thương mại.
