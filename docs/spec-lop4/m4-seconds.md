# SPEC — `m4-seconds` (1 giây đủ để làm gì?)

- **Môn / Lớp:** Toán 4 (Chương trình GDPT 2018 — CHỜ ĐỐI CHIẾU SGK).
- **Trạng thái bản quyền:** Tự biên soạn 100% nội dung, câu hỏi, hình vẽ SVG và mã nguồn; không sao chép hay chuyển thể hình, câu hỏi hay mô phỏng từ nguồn ngoài.

## 1. Ý chính
1. **Giây** là đơn vị đo những khoảng thời gian ngắn hơn phút; kim giây nhích 1 vạch là 1 giây.
2. Kim giây đi hết 1 vòng là 60 giây, lúc đó kim phút nhích 1 vạch: **1 phút = 60 giây**; mỗi số trên mặt đồng hồ cách nhau 5 giây.
3. Đổi phút ra giây: nhân số phút với 60 rồi cộng số giây lẻ; đổi giây ra phút: tách từng nhóm 60 giây và phần dư.
4. Muốn so sánh hai khoảng thời gian phải đổi về cùng một đơn vị; cùng một việc, hết ít giây hơn là làm nhanh hơn.

## 2. Ngộ nhận cần tháo gỡ
- Nghĩ 1 phút = 100 giây (đổi 1 phút 30 giây thành 130 giây hoặc 2 phút 15 giây thành 215 giây).
- Thấy số to hơn là lâu hơn dù khác đơn vị (nhầm 98 giây lâu hơn 1 phút 45 giây).
- Đọc kim giây chỉ số 7 là 7 giây (đúng là 35 giây).
- Nghĩ hết ít giây hơn là chậm hơn.
- Quên đổi 60 giây thành 1 phút khi cộng số giây bị tràn quá 60.

## 3. Nguồn tham khảo & phiên bản
- **Chương trình GDPT 2018 — Môn Toán** (Ban hành kèm Thông tư 32/2018/TT-BGDĐT, lớp 4: đơn vị đo thời gian giây). Máy không có SGK Toán 4 → ghi `CHỜ ĐỐI CHIẾU SGK`.
- **CDC — About Handwashing (Clean Hands)**, Reviewed Feb 16, 2024 / Published Apr 30, 2024, National Center for Emerging and Zoonotic Infectious Diseases (NCEZID): `https://www.cdc.gov/clean-hands/about/index.html` — xác nhận khuyến nghị xoa xà phòng rửa tay ít nhất **20 giây** dùng trong câu `m4se-a2`.
- **REPO-GOC** (bản chụp app *Hiểu Tận Gốc*): đối chiếu khuôn `m4-average`, `s5-mixtures`, và tránh trùng bối cảnh với `m3-clock`, `s3-pulse-count`, `m4-century`, `m5-time-calc`, `p6-time`.

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m4-se-convert` | Đọc kim giây và đổi phút, giây | c1, p1, p2, p3 |
| `m4-se-compare` | So sánh thời gian ngắn, dùng giây trong việc thật | c2, p4, a1, a2 |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: nến đồ chơi chạy pin nên không cháy ngắn đi; nến A chỉ tắt đèn.
- Câu mở đầu đổi thành việc nào xong trong khoảng 1 giây (bản đầu có ăn phở, tắm rửa nên nhìn là biết).
- Đổi p1 (trùng ý 1 phút 30 giây = 130 giây ở phần Hay nhầm), p2, p3, a1; câu sang đường không còn phương án bước xuống đường hay chạy qua.
- Vẽ lại hình mở đầu, vòng kim giây và ba thẻ ghép tranh (bản đầu viết tắt “1 p 5 g”).
