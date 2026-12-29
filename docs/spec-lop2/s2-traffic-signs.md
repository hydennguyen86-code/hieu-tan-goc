# SPEC · `s2-traffic-signs` — Biển báo và đi xe an toàn

## 1. Ý chính
- Nhận biết ba nhóm biển báo giao thông quen thuộc dựa vào hình dạng và màu sắc:
  - **Biển báo cấm**: thường hình tròn, viền đỏ, nền trắng (ví dụ biển cấm người đi bộ có gạch chéo đỏ).
  - **Biển báo nguy hiểm**: hình tam giác, viền đỏ, nền vàng (ví dụ biển trẻ em).
  - **Biển chỉ dẫn**: hình vuông hoặc chữ nhật, nền xanh dương (ví dụ biển người đi bộ sang ngang, biển bệnh viện có chữ thập đỏ trên nền trắng).
  - Lưu ý: ngoài ba nhóm này còn có các loại biển báo khác.
- Tuân theo biển báo giao thông (kể cả khi đường vắng) giúp mọi người đi lại an toàn.
- Giữ an toàn khi đi cùng người lớn trên các phương tiện: đi xe máy đội mũ bảo hiểm, cài quai, ngồi sau và bám chắc; đi xe buýt chờ xe dừng hẳn mới đứng dậy lên xuống; đi thuyền, đò mặc áo phao và ngồi yên.

## 2. Phạm vi & lưu ý an toàn
- Vẽ đúng mẫu biển báo Việt Nam; không dùng biển cấm đi ngược chiều làm ví dụ chung cho biển cấm.
- Không nêu số hiệu biển, mức phạt, độ tuổi, tốc độ hay số điện thoại cấp cứu.
- Không vẽ tai nạn, không hù doạ; học sinh luôn đi cùng người lớn, không có trò tự băng qua đường.

## 3. Ngộ nhận cần tháo gỡ
- Thấy biển có hình người thì tưởng được phép đi vào (quên nhìn hình tròn viền đỏ và gạch chéo).
- Nhầm biển tam giác vàng viền đỏ là biển cấm vì thấy có viền đỏ.
- Nghĩ đường vắng xe thì không cần làm theo biển báo.
- Nghĩ đi xe máy đoạn gần không cần đội mũ bảo hiểm hoặc không cần cài quai.
- Nghĩ xe buýt chạy chậm gần tới trạm là đứng dậy xuống ngay.

## 4. Nguồn tham khảo
- Chương trình Giáo dục phổ thông môn Tự nhiên và Xã hội (ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch nội dung "Cộng đồng địa phương" lớp 2.
- Quy chuẩn kỹ thuật quốc gia về báo hiệu đường bộ Việt Nam về hình dạng, màu sắc các nhóm biển. Gemini tham khảo QCVN 41:2019/BGTVT; bản hiện hành là QCVN 41:2024/BGTVT (Thông tư 51/2024/TT-BGTVT, hiệu lực 01/01/2025). Người rà đã đọc Điều 38 bản 2024 (đọc ngày 28/12/2026, hethongphapluat.com): biển chỉ dẫn là hình vuông, chữ nhật, nền xanh lam. Chưa đối chiếu từng hình biển với phụ lục.
- Biển tròn nền xanh là biển hiệu lệnh, không phải biển chỉ dẫn, nên bài luôn nói "vuông xanh dương".
- Chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (bộ Kết nối tri thức với cuộc sống) vì máy không có tệp SGK — đã ghi rõ `CHỜ ĐỐI CHIẾU SGK` ở đầu `lesson.js`.
- Toàn bộ lời văn, câu hỏi, mô phỏng `s2-traffic-signs/sort` và hình vẽ SVG được tự soạn mới hoàn toàn, không dùng lại hay chuyển thể nguồn bên ngoài.

## 5. Kĩ năng đề xuất (đúng 2 kĩ năng, bao phủ mọi câu hỏi đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu hỏi |
|---|---|---|---|
| `s2-ts-signs` | Nhận biết và phân loại biển báo giao thông | Recognise and sort road signs | `w-sign-shape`, `w-why-obey`, `p-error`, `p-whatif`, `a-hospital` |
| `s2-ts-safe-travel` | Giữ an toàn khi đi xe máy, xe buýt và đò | Stay safe on motorbikes, buses and boats | `p-motorbike`, `p-bus`, `a-boat` |

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
