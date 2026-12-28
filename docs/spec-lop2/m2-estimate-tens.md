# SPEC — `m2-estimate-tens` (Ước lượng số đồ vật theo nhóm chục)

- **Lớp / Môn**: Toán lớp 2 (`grade: 2`, `subject: 'math'`)
- **Trạng thái đối chiếu**: CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT, mạch Số và phép tính Toán lớp 2).

## Ý chính
- Khi có nhiều đồ vật rời, chưa cần đếm hết từng cái: khoanh một nhóm **đúng 1 chục (10 vật)** làm mẫu, nhắm xem có khoảng mấy nhóm như vậy rồi nêu số tròn chục ("khoảng … chục", "khoảng 40").
- Ước lượng cho số gần đúng, nhanh; lệch 1–2 vật so với số đếm thật vẫn là ước lượng tốt.
- Vật to hơn hoặc xếp thưa ra không làm tăng số lượng; nhóm mẫu phải đủ đúng 10 vật.
- Khi cần chia đều, phát đủ cho từng người thì phải đếm chính xác từng vật.

## Ngộ nhận trọng tâm
1. Tưởng ước lượng là đoán bừa, hoặc ước lượng lệch số đếm thật 1–2 cái là sai.
2. Khoanh nhóm mẫu chưa đủ 10 vật (ví dụ 6 vật) rồi vẫn ước lượng theo chục.
3. Tưởng vật to hơn hoặc trải rộng thưa hơn thì số lượng nhiều hơn.
4. Dùng ước lượng thay cho đếm chính xác cả trong tình huống cần phát đủ mỗi bạn 1 vật.

## Kĩ năng đề xuất (đúng 2 kĩ năng; mọi câu có mặt đúng 1 lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-et-estimate` | Ước lượng số đồ vật theo nhóm chục | Estimate objects by groups of ten | `w-shells`, `w-buttons`, `p-connect-tens`, `p-shelves`, `p-add-ten` |
| `m2-et-sense` | Kiểm tra nhóm mẫu và chọn lúc cần đếm | Check the guide group and when to count | `p-sample-err`, `a-exact-or-est`, `a-say-about` |

*(Câu `hook` là câu mở bài dự đoán, không nằm trong danh sách tính điểm kĩ năng; tất cả 8 câu có `id` trong `why` check, `practice` và `apply` đều có mặt đúng 1 lần.)*

## Nguồn tham khảo và tính nguyên bản
- Chương trình Giáo dục phổ thông 2018 môn Toán (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT).
- Toàn bộ lời bài, trò `m2-estimate-tens/jar`, bộ kiểm thử và hình vẽ SVG đều được biên soạn và vẽ mới 100%.
- Khi nối vào app: khay được rải đều, trong và ngoài vòng mẫu dày như nhau để nhắm theo vòng ra đúng số chục.

## Cách bổ sung
- Không dùng câu sinh theo tham số (mỗi đáp án lớp 2 cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
