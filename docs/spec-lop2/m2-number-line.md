# SPEC — `m2-number-line` (Tia số, số liền trước, số liền sau)

- **Lớp / Môn**: Toán lớp 2 (`grade: 2`, `subject: 'math'`)
- **Trạng thái đối chiếu**: CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT, mạch Số và phép tính Toán lớp 2).

## Ý chính
- Tia số bắt đầu từ vạch 0, các vạch chia cách đều nhau, càng sang phải số càng lớn.
- Trước khi điền số trên tia số phải kiểm tra bước đếm giữa hai vạch cạnh nhau (đếm 1, 2, 5 hoặc 10).
- Số liền trước đứng ngay bên trái và kém số đã cho 1 đơn vị; số liền sau đứng ngay bên phải và hơn số đã cho 1 đơn vị.
- Trong phạm vi lớp 2 (từ 0 trở lên), số 0 đứng đầu tia số nên không có số liền trước.

## Ngộ nhận trọng tâm
1. Tưởng mỗi vạch trên tia số luôn hơn nhau 1 dù tia số đếm 2, 5 hay 10.
2. Lẫn số liền trước (bên trái) với số liền sau (bên phải).
3. Tìm số liền sau của 69 mà lại lùi về 68.
4. Khi tìm số liền trước của số tròn chục (ví dụ 80), lùi nhầm thành 70 hoặc 81 thay vì 79.

## Kĩ năng (đúng 2 kĩ năng; mọi câu có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-nl-read` | Đọc tia số: xem mỗi vạch hơn nhau mấy, bên phải lớn hơn | Read number lines: step, right means larger | `p-step-5`, `p-connect-10` |
| `m2-nl-next` | Tìm số liền trước, số liền sau | Find numbers just before and after | `w-prev-basic`, `w-next-basic`, `p-find-err`, `p-whatif-ten`, `a-book-page`, `a-cinema-seat` |

*(Câu `hook` là câu mở bài dự đoán, không nằm trong danh sách tính điểm kĩ năng; tất cả 8 câu có `id` trong `why` check, `practice` và `apply` đều có mặt đúng 1 lần.)*

## Nguồn tham khảo và tính nguyên bản
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT).
- Toàn bộ lời bài, widget `m2-number-line/hop`, bộ test và hình vẽ SVG đều biên soạn và vẽ mới 100%.


## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
