# SPEC: `s1-family-home` — Gia đình và ngôi nhà của em

- **Lớp / Môn**: Lớp 1 · Tự nhiên và Xã hội (`science`)
- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK` (viết theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, chủ đề *Gia đình*; chưa đối chiếu trang/tên bài cụ thể với SGK Tự nhiên và Xã hội 1 *Kết nối tri thức với cuộc sống*).

## 1. Ý chính
1. Người trong gia đình yêu thương, quan tâm và giúp đỡ nhau; bé lớp 1 làm được những việc vừa sức (lau bàn, gấp khăn, xếp dép, nhặt rau, cất đồ chơi). Tôn trọng mọi cấu trúc gia đình và kiểu nhà ở.
2. Mỗi nơi trong nhà thường có công việc chính và đồ dùng phù hợp (bếp, chỗ ngủ, chỗ rửa mặt, góc học tập; nhà nhỏ có thể dùng chung một bàn cho nhiều việc).
3. Dùng xong cất đồ về đúng chỗ cũ giúp nhà gọn gàng và lần sau dễ tìm.
4. Đồ nóng, đồ sắc nhọn, mảnh vỡ và ổ điện (kể cả không cắm dây) đều nguy hiểm: không tự chạm mà gọi người lớn.

## 2. Ngộ nhận phổ biến của học sinh lớp 1
- Việc nhà chỉ là việc của một người lớn (mẹ hoặc bà), bé còn nhỏ không giúp được gì.
- Đồ dùng để đâu cũng được, khi cần thì tìm sau.
- Ổ điện không có dây cắm thì chạm tay vào được.
- Nồi canh vừa tắt bếp là nguội ngay, có thể chạm hoặc bưng.

## 3. Nguồn tham khảo & nguyên bản
- Chương trình GDPT môn Tự nhiên và Xã hội (ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT — chủ đề *Gia đình* lớp 1).
- Chuẩn kỹ thuật nội bộ: `REPO-GOC/tests/visual-first.test.js`, `REPO-GOC/lessons/s1-senses/`, `HK2-LOP4-LOP8/LUAT-CHUNG-NEON.md`.
- Toàn bộ lời văn song ngữ, câu hỏi, mô phỏng `s1-family-home/tidy` và hình vẽ SVG đều tự soạn mới hoàn toàn.

## 4. Hai kĩ năng đề xuất (phủ đúng 1 lần mọi id câu hỏi)
1. **`s1-fh-care`**
   - Tên tiếng Việt: *Giúp nhau và giữ nhà gọn*
   - Tên tiếng Anh: *Helping and keeping home tidy*
   - Danh sách câu: `w-help`, `p-room`, `p-whatif`, `a-home-size`
2. **`s1-fh-safety`**
   - Tên tiếng Việt: *An toàn với đồ dùng trong nhà*
   - Tên tiếng Anh: *Staying safe with home items*
   - Danh sách câu: `w-socket`, `p-error`, `p-chore`, `a-glass`

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
