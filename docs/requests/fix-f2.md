# Đề xuất của fix-f2 (30/11/2026)

## c7-molecules: bài quá dài cho một buổi (đề xuất tách bài, chưa tự tách)

Bước 3 có khoảng 13 khối và 6-7 khái niệm lớn: octet, ion, liên kết ion, liên kết cộng hoá trị, phân tử / đơn chất / hợp chất, khối lượng phân tử, mạng ion, hỗn hợp và hợp chất. Một buổi 35 phút là chật.

Đề xuất tách thành hai bài (cần người điều phối sửa manifest và id thẻ/câu hỏi, vì đổi id sau phát hành làm mất tiến độ):
1. `c7-bonding` (KHTN 7 Bài 6, liên kết): quy tắc octet, ion, liên kết ion, liên kết cộng hoá trị, ion dẫn điện, bàn ghép liên kết, ruộng muối, bóng đèn argon, tay ướt.
2. `c7-molecules` giữ lại (KHTN 7 Bài 5): phân tử, đơn chất, hợp chất, khối lượng phân tử, hỗn hợp vs hợp chất, bình gas; đặt trước bài liên kết hoặc song song.
Câu `p-ion-error`, `p-fluorine`, `p-na2o` đang được đề ôn học kỳ dùng nên phải ở lại bài giữ id `c7-molecules` hoặc `js/semester-review.js` phải đổi theo.

## Khác

- Widget `c7-atom/builder` cho thêm electron không giới hạn (H có thể có 20 electron). Nên giới hạn |điện tích| <= 3 hoặc thêm dòng nhắc "ion thật hiếm khi tích điện quá +3/-3". Chưa làm vì ngoài danh sách lỗi phải sửa.
- Video: không kiểm được YouTube từ sandbox nên giữ nguyên. Nên thêm video tiếng Việt cụ thể và video về bảng tuần hoàn (c7-elements) khi có mạng.
