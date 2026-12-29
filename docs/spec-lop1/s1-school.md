# SPEC: `s1-school` — Trường học của em

- **Lớp / Môn**: Lớp 1 · Tự nhiên và Xã hội (`science`)
- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK` (viết theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, chủ đề *Trường học*; chưa đối chiếu trang/tên bài cụ thể với SGK Tự nhiên và Xã hội 1 *Kết nối tri thức với cuộc sống*).

## 1. Ý chính
1. Trường học thường có nhiều nơi, mỗi nơi làm một việc (lớp học để học, thư viện để đọc và mượn sách, sân trường để vui chơi/thể dục, phòng y tế khi đau hay mệt).
2. Trong trường có nhiều người làm việc và ai cũng đáng quý: thầy cô giáo, cô chú bảo vệ, cán bộ thư viện, nhân viên y tế, cô chú lao công (không gắn nghề với nam hay nữ).
3. Ở trường cần giữ gìn đồ dùng chung (sách thư viện, bàn ghế), xếp hàng, bỏ rác đúng nơi và chơi an toàn (không chạy nhảy trên cầu thang).
4. Khi bị ngã đau hay chưa thấy người nhà đón, luôn báo và đứng chờ cùng thầy cô, không giấu vết đau hay tự đi ra phố.

## 2. Ngộ nhận phổ biến của học sinh lớp 1
- Chỉ có thầy cô dạy học mới làm việc ở trường.
- Sách thư viện hay bàn ghế lớp học không phải của riêng ai nên vẽ lên cũng được.
- Giờ ra chơi chạy ở cầu thang cũng giống chạy ở sân trường.
- Bị ngã đau ở trường thì sợ nên giấu không nói với thầy cô.

## 3. Nguồn tham khảo & nguyên bản
- Chương trình GDPT môn Tự nhiên và Xã hội (ban hành kèm Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ GD&ĐT — chủ đề *Trường học* lớp 1).
- Chuẩn kỹ thuật nội bộ: `REPO-GOC/tests/visual-first.test.js`, `REPO-GOC/lessons/s1-senses/`, `HK2-LOP4-LOP8/LUAT-CHUNG-NEON.md`.
- Toàn bộ lời văn song ngữ, câu hỏi, mô phỏng `s1-school/map` và hình vẽ SVG đều tự soạn mới hoàn toàn.

## 4. Hai kĩ năng đề xuất (phủ đúng 1 lần mọi id câu hỏi)
1. **`s1-sc-places-people`**
   - Tên tiếng Việt: *Nơi chốn và người ở trường*
   - Tên tiếng Anh: *Places and people at school*
   - Danh sách câu: `w-places`, `w-people`, `p-cleaner`, `a-desk`
2. **`s1-sc-safe-play`**
   - Tên tiếng Việt: *Chơi an toàn và tìm người giúp*
   - Tên tiếng Anh: *Safe play and asking for help*
   - Danh sách câu: `p-error`, `p-whatif`, `p-stairs`, `a-lost`

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
