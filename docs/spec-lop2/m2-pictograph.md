# SPEC: `m2-pictograph` — Kiểm đếm và biểu đồ tranh (Tally marks and pictographs)

- **Lớp / Môn:** Toán lớp 2 (7–8 tuổi)
- **Trạng thái đối chiếu SGK:** CHỜ ĐỐI CHIẾU SGK (soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, mạch Một số yếu tố Thống kê và Xác suất lớp 2; chưa đối chiếu số trang/tên bài cụ thể trong SGK Toán 2 Kết nối tri thức với cuộc sống).

## 1. Ý chính
1. Muốn biết mỗi loại có bao nhiêu vật thì gom theo loại rồi kiểm đếm bằng vạch; cứ năm vạch (4 vạch đứng, 1 vạch chéo) thành một bó năm.
2. Biểu đồ tranh lớp 2 dùng mỗi hình vẽ để biểu thị đúng 1 vật.
3. Các hàng trên biểu đồ tranh phải bắt đầu thẳng cột và xếp đều nhau thì nhìn mới so sánh được.
4. Đọc biểu đồ tranh để tìm loại nhiều nhất, ít nhất, loại có 0 vật, tổng số vật và phần nhiều hơn/ít hơn giữa hai hàng.

## 2. Ngộ nhận thường gặp của học sinh lớp 2
- Nghĩ hàng vẽ dài hơn (do hình đặt thưa hơn) thì có nhiều vật hơn.
- Đếm sót vật hoặc đếm hai lần cùng một vật khi đồ còn lẫn lộn.
- Đọc bó năm vạch kiểm đếm là 4 (quên tính vạch gạch chéo).
- Gặp câu hỏi "nhiều hơn mấy" / "ít hơn mấy" lại trả lời bằng số lượng của hàng nhiều (hoặc cộng hai hàng lại).
- Quên không ghi hoặc bỏ qua loại có 0 vật trên biểu đồ.

## 3. Hai kĩ năng đề xuất
| Mã kĩ năng | Tên tiếng Việt | Tên tiếng Anh | Danh sách id câu |
|---|---|---|---|
| `m2-pg-read` | Đọc vạch kiểm đếm và biểu đồ tranh | Read tally marks and pictographs | `hook`, `w-tally-read`, `w-fewest-row`, `p-tally-err`, `a-zero-row` |
| `m2-pg-compare` | So sánh và tính trên biểu đồ tranh | Compare and calculate with pictographs | `p-add-whatif`, `p-diff-more`, `p-total-all`, `a-more-books` |

## 4. Nguồn tham khảo & bản quyền
- Chương trình Giáo dục phổ thông môn Toán (ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch Một số yếu tố Thống kê và Xác suất lớp 2.
- Cấu trúc ứng dụng và quy chuẩn biên soạn trong `REPO-GOC` (`docs/LOP1-LOP2.md`, `docs/SPEC.md`, `docs/VIET-STYLE.md`, `lessons/m2-kg-litre/`, `lessons/m2-add-sub-100/`, `lessons/m3-data-tables/` để tránh trùng bối cảnh).
- Toàn bộ lời văn, câu hỏi, mô phỏng `m2-pictograph/build` và hình vẽ SVG đều tự soạn mới hoàn toàn, không sao chép hay chuyển thể từ nguồn bên ngoài.

## 5. Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
