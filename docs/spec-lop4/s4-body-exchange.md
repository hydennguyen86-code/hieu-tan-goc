# SPEC-s4-body-exchange — Cây và con vật lấy gì vào, thải gì ra?

- **Mã bài:** `s4-body-exchange`
- **Lớp / Môn:** Khoa học 4 · Thực vật và động vật
- **Trạng thái đối chiếu:** CHỜ ĐỐI CHIẾU SGK (biên soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, không sao chép SGK).

## 1. Ý chính
1. Mọi sinh vật sống đều luôn lấy một số thứ cần thiết từ môi trường và thải ra những thứ cơ thể không cần nữa.
2. Động vật lấy khí ô-xi, nước, thức ăn và thải khí các-bô-níc, nước tiểu, phân.
3. Cây lấy nước và chất khoáng qua rễ, khí các-bô-níc qua lá; khi có ánh sáng, cây tự tạo ra thức ăn và thải khí ô-xi.
4. Cây cũng hô hấp cả ngày lẫn đêm (lấy khí ô-xi, thải khí các-bô-níc), nên thực vật và động vật sống dựa vào nhau.

## 2. Ngộ nhận cần gỡ
- Cây ăn đất, phân bón là thức ăn sẵn của cây.
- Cây chỉ thải khí ô-xi và không bao giờ cần khí ô-xi; ban đêm cây ngừng hô hấp.
- Cá sống dưới nước nên không cần khí ô-xi.
- Hơi thở ra (khí các-bô-níc) và mồ hôi không tính là thứ cơ thể thải ra.

## 3. Phạm vi và lưu ý an toàn
- Trọng tâm là đọc và vẽ sơ đồ mũi tên lấy vào, thải ra ở mức lớp 4.
- Không dùng các thuật ngữ vượt cấp (từ cấp THCS trở lên) và không viết phương trình hoá học. Dùng từ "hô hấp" và giải thích rõ là lấy khí ô-xi, thải khí các-bô-níc.
- Thẻ `nước` với cây đậu: cây vừa lấy nước qua rễ vừa thoát hơi nước qua lá, nên hàm `model.check` trong `widgets.js` chấp nhận cả hai phía `in` và `out` cho `water` ở cả `plant-day` và `plant-night`. Tương tự, ban ngày cây vừa tạo thức ăn vừa hô hấp nên `o2` và `co2` đều được chấp nhận ở cả hai phía trong `plant-day`, còn `plant-night` chỉ nhận `o2` ở `in` và `co2` ở `out`.
- An toàn: không có thí nghiệm hay phương án nào nhốt kín động vật, bịt kín chậu có con vật hoặc trùm túi lên đầu; không đưa khẳng định thiếu căn cứ về việc để cây trong phòng ngủ ban đêm.

## 4. Nguồn tham khảo và tính nguyên gốc
- **Nguồn đối chiếu chương trình:** Chương trình Giáo dục phổ thông 2018 môn Khoa học lớp 4 (Ban hành kèm Thông tư 32/2018/TT-BGDĐT).
- **Tính nguyên gốc:** 100% lời giảng, câu hỏi, tình huống, trò tương tác `s4-body-exchange/arrows` và hình SVG được biên soạn mới hoàn toàn cho ứng dụng *Hiểu Tận Gốc*; không sử dụng lại hay chuyển thể hình ảnh, câu hỏi hay mô phỏng bên ngoài.

## 5. Hai kĩ năng đề xuất
Mọi câu hỏi trong bài (`hook` và 8 câu `check` / `practice` / `apply`, tổng 9 câu) xuất hiện đúng một lần:

| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `s4-bx-diagram` | Đọc và kiểm tra sơ đồ lấy vào, thải ra | Read and check in/out arrow diagrams | `hook`, `s4bx-c1`, `s4bx-c2`, `s4bx-p1`, `s4bx-p2` |
| `s4-bx-apply` | Vận dụng lấy vào, thải ra vào đời sống | Apply organism exchange to real life | `s4bx-p3`, `s4bx-p4`, `s4bx-a1`, `s4bx-a2` |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: nước vừa vào vừa ra ở cả con vật; thẻ chất khoáng chỉ có ở cây; thứ đi hai chiều thì vẽ cả hai mũi tên; mỗi nhiệm vụ cần 5 thẻ.
- Viết lại cả 8 câu trắc nghiệm; vẽ con mèo, con vịt, chim sẻ thay khung chữ.
