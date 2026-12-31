# SPEC — `m5-round-decimals`: 3,47 m gần 3 m hay 4 m hơn?

## 1. Phạm vi & Ý chính (Toán 5 — Chương trình GDPT 2018, CHỜ ĐỐI CHIẾU SGK)
- **Độ tuổi mục tiêu:** 10–11 tuổi (lớp 5). Đã biết đọc, viết, so sánh số thập phân (`m5-decimals`) và làm tròn số tự nhiên (`m4-compare-round`).
- **Ý chính:**
  1. Làm tròn số thập phân là chọn **mốc gần nhất** theo hàng yêu cầu (số tự nhiên, hàng phần mười, hàng phần trăm). Khi nằm đúng giữa hai mốc (chữ số tiếp theo là 5), quy ước chung là làm tròn lên.
  2. Chỉ nhìn **đúng một chữ số ngay sau** hàng cần làm tròn: `0–4` giữ nguyên, `5–9` thêm `1` (nếu là `9` thì nhớ sang hàng trước); các chữ số sau đó bỏ đi.
  3. Luôn làm tròn **một lần thẳng từ số ban đầu**, không làm tròn nối tiếp từng hàng (ví dụ `2,449 → 2,45 → 2,5 → 3` là sai).
  4. Ngoài đời cần xem mục đích thực tế: có khi phải **lấy dư lên** (mua sơn, mua vải cho đủ), có khi phải **lấy phần nguyên xuống** (cắt được mấy đoạn trọn vẹn), không chỉ lấy mốc gần nhất.
- **Không vượt phạm vi:** Tối đa 3 chữ số thập phân; không dùng "sai số", "chữ số có nghĩa".

## 2. Ngộ nhận cần xử lí
1. Nhìn chữ số cuối cùng thay vì chữ số ngay sau hàng cần làm tròn.
2. Làm tròn có nhớ `7,96` tới hàng phần mười thành `7,10` hoặc `7,9` thay vì `8,0`.
3. Làm tròn xuống thì trừ bớt `1` (`3,2` thành `2`).
4. Làm tròn nối tiếp nhiều bước thay vì một lần từ số gốc.
5. Nghĩ mọi bài toán thực tế đều làm tròn theo mốc gần nhất.

## 3. Nguồn & Tính nguyên gốc
- Tham chiếu khung nội dung: **Chương trình Giáo dục phổ thông môn Toán lớp 5 (Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo)** — ghi chú `CHỜ ĐỐI CHIẾU SGK` vì máy không có bản SGK Toán 5.
- Kiểm tra tránh trùng với các bài liên quan trong `REPO-GOC/lessons/`: `m4-compare-round`, `m5-decimals`, `m5-calculator`, `m5-map-scale`.
- **Tự soạn mới 100%:** Toàn bộ lời bài, 9 câu hỏi, 5 thẻ ôn tập, hình vẽ SVG tĩnh và trò tương tác `m5-round-decimals/zoom` đều do tự soạn mới, không sao chép hay chuyển thể từ nguồn ngoài.

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m5-rd-place` | Làm tròn số thập phân tới từng hàng | c1, c2, p1, p2 |
| `m5-rd-use` | Hiểu số đã làm tròn và chọn lấy dư hay lấy bớt | p3, p4, a1, a2 |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: phần xem kết quả đoán vẽ hai trục số có mũi tên (bản đầu chỉ có hai khung chữ).
- Đổi p1 (trước đó lặp lại mục Đoán trước với số khác), p3, p4 và các phương án vô lí ở p2, a1, a2; vẽ lại hình c2, p1–p4, a1, a2.
- Số thập phân trong hình theo dấu của từng ngôn ngữ.
