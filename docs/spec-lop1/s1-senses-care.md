# SPEC: `s1-senses-care` — Giữ gìn mắt, tai, mũi, lưỡi và da

## 1. Phạm vi & Ý chính
- **Môn / Lớp**: Tự nhiên và Xã hội lớp 1 (học sinh 6–7 tuổi, chưa đọc trôi, nghe đọc to và chạm thẻ hình).
- **Ý chính**:
  1. Năm giác quan (mắt, tai, mũi, lưỡi, da) giúp con nhận biết thế giới nên cần được giữ gìn hằng ngày.
  2. Đọc sách nơi đủ ánh sáng, không để sách sát mắt; đeo kính giúp nhìn rõ và đỡ mỏi mắt.
  3. Nghe âm lượng vừa phải, không cho vật nhỏ vào tai, mũi; xì mũi nhẹ từng bên một.
  4. Thổi nguội đồ ăn, thức uống còn nóng; đội mũ, mặc áo dài tay che nắng cho da.
  5. Khi mắt, tai, mũi, lưỡi hay da có bụi, vật kẹt hoặc cảm giác khó chịu, nói ngay với người lớn (không dụi mắt, không tự moi, không tự ngoáy tai hay nhỏ thuốc).
- **Ranh giới**: Không nêu số đo (cm, phút, độ), không hù doạ (không dùng từ mù, điếc, bệnh nặng), không vẽ vết thương hay nhắc vùng kín. Tránh trùng với `s1-senses` (tên và việc của năm giác quan, không nhìn Mặt Trời, kẹo lạ dưới đất), `s1-healthy-body` (rửa tay, đánh răng, ngủ) và `s3-eye-care` (khoảng cách cm, thời gian xem màn hình).

## 2. Ngộ nhận thường gặp
1. Nhìn càng sát trang sách càng rõ và tốt cho mắt.
2. Bụi bay vào mắt thì dụi thật mạnh cho bụi rơi ra.
3. Tai ngứa hay bẩn thì tự lấy que/tăm bông chọc vào ngoáy.
4. Đeo kính sẽ làm mắt yếu dần đi.
5. Chỉ khi đau nhiều mới cần nói với người lớn, hơi khó chịu thì cứ chờ tự hết.

## 3. Nguồn & Phiên bản tham khảo
- Chương trình Giáo dục phổ thông môn Tự nhiên và Xã hội 2018 (Thông tư 32/2018/TT-BGDĐT), mạch Con người và sức khoẻ lớp 1 (CHỜ ĐỐI CHIẾU SGK Tự nhiên và Xã hội 1 – Kết nối tri thức với cuộc sống).
- Khuôn mẫu ứng dụng nội bộ `Hiểu Tận Gốc` (`REPO-GOC/docs/LOP1-LOP2.md`, `REPO-GOC/lessons/s1-senses/`, `REPO-GOC/tests/visual-first.test.js`).
- Toàn bộ lời văn song ngữ Việt–Anh, câu hỏi, hình vẽ SVG và trò `s1-senses-care/help` tự biên soạn mới 100%.

## 4. Kĩ năng đề xuất (đúng 2 kĩ năng, phủ đủ từng câu một lần)

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `s1-se-habits` | Thói quen tốt giữ gìn năm giác quan | Daily habits to care for our senses | `w-tissue`, `p-glasses`, `p-soup-test`, `p-skin-sun`, `a-eye-rest` |
| `s1-se-help` | Tránh nguy hiểm và gọi người lớn kịp lúc | Avoiding harm and telling a grown-up early | `w-ear-stuck`, `p-ear-why`, `a-blurry` |


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
