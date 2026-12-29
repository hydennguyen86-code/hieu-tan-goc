# SPEC · `s2-school-events` — Sự kiện ở trường: vui, an toàn, sạch sẽ

> **CHỜ ĐỐI CHIẾU SGK**: Soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), môn Tự nhiên và Xã hội lớp 2, chủ đề *Trường học*. Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu trực tiếp với SGK *Tự nhiên và Xã hội 2 (Kết nối tri thức)*.

## 1. Mục tiêu học tập
- Kể tên được một số sự kiện thường gặp ở trường (lễ khai giảng thường vào ngày 5/9, Ngày Nhà giáo Việt Nam 20/11, hội chợ sách, ngày hội thể thao, Tết trồng cây) và nêu mục đích của từng sự kiện; hiểu mỗi trường có những sự kiện riêng.
- Phân biệt được các việc vừa sức theo ba chặng **Trước – Trong – Sau** một sự kiện; hiểu ai cũng có thể tham gia (kể cả bạn không lên sân khấu hay bạn ngồi xe lăn).
- Thực hành quy tắc an toàn khi đông người (đi theo lớp, xếp hàng gọn, không chen lấn ở cửa/cầu thang, không đứng lên ghế; lạc lớp thì đứng yên chỗ dễ thấy hoặc hỏi thầy cô) và cùng dọn dẹp sau sự kiện.

## 2. Phạm vi & lưu ý sư phạm / tế nhị
- Chỉ nêu hai mốc ngày chắc chắn: khai giảng thường vào **5 tháng 9**, Ngày Nhà giáo Việt Nam **20 tháng 11**; không khẳng định "trường nào cũng có".
- Không so sánh quà tặng thầy cô, không yêu cầu mua hoa/quà; không chê bạn nhút nhát; vẽ bạn ngồi xe lăn tham gia tự nhiên cùng lớp; không chính trị hay cờ phướn phức tạp.
- Không lặp lại câu hỏi của `s1-school` và không lặp lại câu dự đoán qua cửa hẹp của widget trong bộ câu hỏi MCQ.

## 3. Widget tương tác: `s2-school-events/plan`
- **Mô hình thuần (`model`)**: `TASKS` (6 việc hội chợ sách), `phase(task)`, `isPlan(map)`, `pairs(n)`.
- **Mục Xếp việc (`plan-fair`)**: xếp 6 việc vào 3 cột `Trước`, `Trong`, `Sau`; xếp sai hiện câu hỏi gợi mở theo thời điểm khách đến/tan hội.
- **Mục Đoán trước (`predict-door`)**: đoán cách 20 bạn qua cửa hẹp gọn hơn (`Đi hai hàng nối nhau` vs `Chen một cụm đi nhanh`) rồi bấm `Xem thử` (minh hoạ `pairs(20) = 10` cặp đi nối nhau gọn gàng). Đổi dự đoán sẽ ẩn kết quả cũ cho tới khi bấm `Xem thử` lại.

## 4. Bản đồ 9 câu hỏi & 2 kĩ năng đề xuất (phủ đủ 9/9 câu, mỗi câu đúng 1 kĩ năng)
| Kĩ năng đề xuất | Mô tả ngắn | Các câu hỏi thuộc kĩ năng |
| --- | --- | --- |
| `s2-ev-purpose` | Nhận biết mục đích sự kiện, sự tham gia vừa sức và việc Trước/Sau | `hook`, `w-purpose`, `p-connect-1`, `p-connect-2`, `a-school-diff` (5 câu) |
| `s2-ev-safety` | An toàn khi đông người và dọn dẹp sau sự kiện | `w-lost`, `p-error`, `p-whatif`, `a-wheelchair` (4 câu) |

Phân bổ đáp án đúng trên 9 câu: vị trí `0`: 3 câu (`w-purpose`, `p-whatif`, `a-wheelchair`); vị trí `1`: 3 câu (`hook`, `p-error`, `p-connect-2`); vị trí `2`: 3 câu (`w-lost`, `p-connect-1`, `a-school-diff`).


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
