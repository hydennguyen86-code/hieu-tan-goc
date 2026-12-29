# SPEC — `s1-road-safety` (Đi bộ an toàn trên đường / Walking safely by the road)

## 1. Ý chính
- Đi bộ trên vỉa hè cùng người lớn; khi đường không có vỉa hè thì đi sát mép đường cùng người lớn.
- Qua đường luôn nắm tay người lớn, tại nơi có vạch kẻ cho người đi bộ.
- Đèn cho người đi bộ (có hình người) màu đỏ thì đứng chờ; màu xanh thì nhìn hai bên, chờ xe dừng hẳn rồi mới qua.
- Ngồi xe máy phải đội mũ bảo hiểm và cài quai chắc chắn.
- Giọng bình tĩnh, không vẽ tai nạn, không nêu số điện thoại khẩn cấp hay mức phạt; không câu nào cho học sinh tự qua đường một mình kể cả khi đèn xanh.

## 2. Ngộ nhận cần tháo gỡ
- Đèn xanh là chạy ù qua ngay, không cần nhìn xe hai bên.
- Đường vắng thì tự qua đường một mình được.
- Xe đang chạy tới có thể dừng ngay lập tức.
- Bóng lăn ra đường thì chạy theo nhặt ngay.
- Đội mũ bảo hiểm mà không cài quai vẫn đủ an toàn.

## 3. Nguồn tham khảo
- Chương trình Giáo dục phổ thông 2018 môn Tự nhiên và Xã hội (Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), chủ đề *Cộng đồng địa phương* (lớp 1). Trạng thái: **CHỜ ĐỐI CHIẾU SGK** *Tự nhiên và Xã hội 1* (*Kết nối tri thức với cuộc sống*).
- Tài liệu khuôn mẫu nội bộ: `REPO-GOC/docs/LOP1-LOP2.md` (§2, §9), `REPO-GOC/lessons/s1-senses/`, `REPO-GOC/lessons/s1-sky/`.
- Toàn bộ lời văn, câu hỏi, mô phỏng và hình SVG tự soạn mới hoàn toàn.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng, bao phủ 100% câu hỏi)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `s1-rs-walk` | Đi bộ đúng chỗ và an toàn | Walking safely and helmet habits | `w-sidewalk`, `p-no-pavement`, `p-ball`, `p-helmet` |
| `s1-rs-cross` | Qua đường và nhìn đèn, xe | Crossing with lights and traffic | `w-ped-light`, `p-empty-road`, `a-crossing-place`, `a-car-stop` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
