# SPEC-m5-repeat-count — Tung nhiều lần: mặt này ra mấy lần?

## 1. Ý chính
1. Khi lặp lại một phép thử nhiều lần (tung đồng xu, quay vòng quay, rút vật rồi trả lại), ghi từng kết quả bằng vạch và gom thành từng bó 5 để đếm chính xác.
2. Biểu diễn số lần xuất hiện của một kết quả so với tổng số lần thử bằng tỉ số (ví dụ 14/25) và đổi được sang phần trăm khi quy mẫu số về 100.
3. Lặp lại cùng một phép thử ở hai lượt khác nhau có thể cho tỉ số khác nhau; đó là chuyện bình thường và kết quả chưa ra lần nào không có nghĩa là không thể ra.
4. Khi tăng số lần thử (từ 10 lên 100 lần), tỉ số thường ít dao động và phản ánh mức ổn định hơn.

## 2. Ngộ nhận học sinh lớp 5 thường gặp
- Kết quả chưa ra lần nào sau vài lượt thử nghĩa là không thể ra.
- Vừa ra mặt ngửa 4 lần liền thì lần thứ 5 chắc chắn ra sấp để "bù lại" (hoặc chắc chắn ra ngửa theo đà).
- Lập tỉ số bằng cách lấy số lần ngửa so với số lần sấp thay vì so với tổng số lần thử.
- So hai bạn chỉ dựa vào tử số mà quên tổng số lần thử khác nhau.
- Nghĩ rằng tung 10 lần phải ra đúng 5 lần ngửa, hoặc lượt sau phải giống lượt trước.

## 3. Phạm vi và an toàn nội dung
- Tổng số lần thử trong khoảng 10 đến 100.
- Không dùng từ "xác suất", không công thức, không nói "tỉ số phải bằng", không bối cảnh cờ bạc/cá cược/tiền thưởng.

## 4. Nguồn tham khảo và phiên bản
- **Chương trình Giáo dục phổ thông môn Toán** (ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), mạch *Một số yếu tố thống kê và xác suất* lớp 5 (yêu cầu cần đạt: sử dụng được tỉ số để mô tả số lần lặp lại của một khả năng xảy ra nhiều lần của một sự kiện trong một thí nghiệm so với tổng số lần thực hiện thí nghiệm đó ở những trường hợp đơn giản).
- **CHỜ ĐỐI CHIẾU SGK**: Máy không có bản SGK Toán 5 (*Kết nối tri thức với cuộc sống*), chưa trích số trang SGK.
- **Tính nguyên gốc**: Toàn bộ câu hỏi, bối cảnh, mô phỏng `m5-repeat-count/toss` và hình SVG đều do biên soạn mới 100%, không sao chép hay chuyển thể từ nguồn ngoài.

## 5. Hai kĩ năng đề xuất (mọi câu có mặt đúng một lần)
1. **`m5-rc-ratio`** — VI: *Đọc bảng vạch, lập và so tỉ số lặp lại* | EN: *Read tallies, write and compare trial ratios*
   - Câu: `m5rc-c1`, `m5rc-p1`, `m5rc-p3`, `m5rc-p4`, `m5rc-a1` (5 câu)
2. **`m5-rc-variation`** — VI: *Hiểu dao động giữa các lượt và vai trò số lần thử* | EN: *Understand variation across runs and trial size*
   - Câu: `hook`, `m5rc-c2`, `m5rc-p2`, `m5rc-a2` (4 câu)

*(Tổng cộng 9/9 câu: `hook`, `m5rc-c1`, `m5rc-c2`, `m5rc-p1`, `m5rc-p2`, `m5rc-p3`, `m5rc-p4`, `m5rc-a1`, `m5rc-a2` — mỗi câu xuất hiện đúng một lần.)*

## Claude đã sửa khi ghép (29/12/2026)
- Viết lại câu c2, p3, a2; hình tóm tắt có hình minh hoạ; trò báo khi đủ 60 lần.
