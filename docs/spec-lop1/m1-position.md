# Đặc tả bài `m1-position` — Trái, phải, trên, dưới, trước, sau, ở giữa

## 1. Ý chính
- Dùng đúng các từ **trên, dưới, trái, phải, trước, sau, ở giữa** để mô tả vị trí một vật.
- Luôn nói rõ **so với vật nào** (ví dụ: quả bóng ở dưới mặt bàn, nhưng ở trên sàn nhà; gấu bông ở tầng giữa thì ở dưới bóng nhưng ở trên sách).
- Mọi câu hỏi về **trái, phải** đều tính theo phía tay trái, tay phải của chính con khi nhìn vào hình (không hỏi tay trái/phải của người đang quay mặt về phía con).
- **Trước, sau** chỉ dùng khi cả hàng hoặc đoàn tàu cùng hướng về một phía rõ ràng (sang phải).
- **Ở giữa** nghĩa là có một vật ở mỗi bên, không phụ thuộc vật nào to nhất.

## 2. Ngộ nhận thường gặp ở học sinh lớp 1
- Nhầm lẫn bên trái với bên phải.
- Chỉ nói "ở trên" hoặc "ở dưới" mà không nói so với vật nào.
- Nghĩ vật ở giữa phải là vật to nhất hay nổi bật nhất.
- Nhầm người đi đầu hàng (hướng về phía trước) là người đứng sau.

## 3. Nguồn và phiên bản tham khảo
- **Chương trình GDPT 2018 — môn Toán cấp Tiểu học**: ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo (lớp 1, mạch *Hình học và Đo lường*: Vị trí, định hướng trong không gian).
- **Trạng thái đối chiếu SGK**: `CHỜ ĐỐI CHIẾU SGK` (chưa đối chiếu tên bài, số bài và cách diễn đạt chi tiết với sách giáo khoa Toán 1 *Kết nối tri thức với cuộc sống*).
- **Quy chuẩn dự án**: `NC-NEON-231/PROMPT-NC-NEON-231.md`, `LUAT-CHUNG-NEON.md` (tới luật 93), bài mẫu `REPO-GOC/lessons/m1-compare/`.
- **Bản quyền**: Toàn bộ nội dung song ngữ, câu hỏi, widget và hình vẽ SVG đều tự soạn và vẽ mới hoàn toàn.

## 4. Hai kĩ năng đề xuất
| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m1-ps-grid` | Nhận biết trái, phải, trên, dưới | Identifying left, right, above, below | `w-leftright`, `p-above-below`, `p-relative`, `a-desk` |
| `m1-ps-order` | Nhận biết trước, sau và ở giữa | Identifying front, behind and between | `w-between`, `p-error`, `p-whatif`, `a-queue` |

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 1 chưa có danh sách trong `js/skill-map.js`.
