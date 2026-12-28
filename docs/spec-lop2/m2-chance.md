# SPEC: `m2-chance` — Chắc chắn, có thể, không thể (Certain, possible, impossible)

- **Lớp / Môn:** Toán lớp 2 (7–8 tuổi)
- **Trạng thái đối chiếu SGK:** CHỜ ĐỐI CHIẾU SGK (soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, mạch Một số yếu tố Thống kê và Xác suất lớp 2; chưa đối chiếu số trang/tên bài cụ thể trong SGK Toán 2 Kết nối tri thức với cuộc sống).

## 1. Ý chính
1. Trước khi làm một phép thử đơn giản (lấy 1 bóng không nhìn, quay kim 1 lần, rút 1 thẻ số), ta mô tả khả năng xảy ra bằng ba từ: **chắc chắn**, **có thể**, **không thể**.
2. Muốn nói đúng phải nhìn đủ mọi vật có trong hộp, mọi phần trên vòng quay hoặc mọi thẻ trong nhóm.
3. "Có thể" không có nghĩa là lần nào cũng xảy ra; chỉ gọi "chắc chắn" khi mọi vật đều cùng loại đó và chỉ gọi "không thể" khi hoàn toàn không có loại đó.
4. Khi thêm hoặc bớt đồ vật trong hộp thì khả năng xảy ra có thể thay đổi theo.

## 2. Ngộ nhận thường gặp của học sinh lớp 2
- Nghĩ có nhiều bóng màu đó (ví dụ 5 cam, 1 xanh) thì chắc chắn lấy được màu cam dù vẫn còn màu khác.
- Nghĩ chỉ có 1 vật màu đó giữa nhiều vật màu khác thì không thể lấy được.
- Nghĩ lần trước vừa rút ra màu xanh (đã trả lại hộp) thì lần sau chắc chắn ra màu hồng hoặc lại ra xanh.
- Đánh giá theo sở thích cá nhân hoặc chưa nhìn đủ mọi vật bên trong hộp.

## 3. Hai kĩ năng đề xuất
| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-ch-judge` | Nhận biết chắc chắn, có thể, không thể | Identify certain, possible and impossible | `hook`, `w-all-yellow`, `w-no-red`, `p-cards-odd`, `p-spinner-all` |
| `m2-ch-reason` | Suy luận khi đổi vật và trong đời sống | Reason when items change and in daily life | `p-streak-err`, `p-remove-whatif`, `a-pencil-case`, `a-fruit-basket` |

## 4. Nguồn tham khảo & bản quyền
- Chương trình Giáo dục phổ thông môn Toán (ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch Một số yếu tố Thống kê và Xác suất lớp 2.
- Cấu trúc ứng dụng và quy chuẩn biên soạn trong `REPO-GOC` (`docs/LOP1-LOP2.md`, `docs/SPEC.md`, `docs/VIET-STYLE.md`, `lessons/m2-kg-litre/`, `lessons/m2-add-sub-100/`, `lessons/m3-chance/` để tránh trùng bối cảnh và bảo đảm mức độ dễ hơn lớp 3).
- Toàn bộ lời văn, câu hỏi, mô phỏng `m2-chance/box` và hình vẽ SVG đều tự soạn mới hoàn toàn, không sao chép hay chuyển thể từ nguồn bên ngoài.

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
