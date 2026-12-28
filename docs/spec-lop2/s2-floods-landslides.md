# SPEC — `s2-floods-landslides`: Mưa lớn, lũ và sạt lở đất (TN&XH 2)

## 1. Ý chính
- Mưa lớn trên núi làm nước đổ xuống sông, khiến mực nước sông dâng cao thành lũ; lũ có thể theo dòng sông chảy về làng ở vùng thấp ngay cả khi làng đang nắng.
- Rễ cây bám sâu trong đất giúp giữ đất trên sườn đồi; vì vậy đồi trọc dễ bị sạt lở hơn đồi có cây. Trồng cây giúp giảm sạt lở đất (nhưng không có nghĩa là có cây thì không bao giờ sạt).
- Khi có mưa lớn, lũ hoặc dấu hiệu sạt lở đất (đất nứt, chảy bùn): bình tĩnh nghe theo người lớn và loa thông báo, di chuyển lên chỗ cao cùng người lớn, tránh xa bờ sông, suối và chân đồi; không tự lội qua nước lũ kể cả khi nước trông nông.

## 2. Ngộ nhận học sinh lớp 2 thường gặp
- "Chỗ mình đang nắng, không mưa thì không thể có lũ."
- "Nước lũ nông (chỉ ngang mắt cá) thì lội chậm qua được." (Thực tế nước lũ chảy xiết vẫn dễ làm ngã.)
- "Đồi có cây hay đồi trọc gặp mưa lớn đều sạt lở như nhau." (Hoặc nói quá ngược lại: "có cây là không bao giờ sạt".)
- "Mưa vừa tạnh là bờ sông an toàn ngay, có thể ra chơi."

## 3. Mô phỏng `s2-floods-landslides/hill`
- Mục 1 (Thử sườn đồi): chọn mức mưa (`Mưa nhỏ`, `Mưa vừa`, `Mưa lớn`) và lớp phủ (`Đồi có cây`, `Đồi trọc`), bấm `Cho mưa` để quan sát lượng đất trôi xuống chân đồi. Học sinh chỉ đổi **một** yếu tố mỗi lần để so sánh (giữ mưa lớn đổi có cây/đồi trọc; giữ đồi trọc đổi mưa nhỏ/mưa lớn).
- Mục 2 (Đoán trước): quan sát hai sườn đồi cạnh nhau khi chưa mưa và chưa có đất trôi, dự đoán đồi nào trôi đất nhiều hơn rồi mới bấm `Cho mưa để xem`.
- **Ghi chú mô hình:** các giá trị `amount` (từ 0 đến 5) trả về từ `model.slide(rain, trees)` là **mức minh hoạ**, không phải số đo lượng mưa hay độ sạt lở thực tế.

## 4. An toàn bắt buộc
- Giọng điệu bình tĩnh, tích cực, không hù doạ.
- Không vẽ người bị nạn hay bị mắc kẹt; không ghi số điện thoại khẩn cấp.
- Không dạy trẻ tự lội nước, tự bơi, tự cứu người hay ra bờ sông xem lũ; mọi hành động an toàn đều gắn với người lớn, chỗ cao và tránh xa nơi nguy hiểm.

## 5. Nguồn tham khảo
- Chương trình Giáo dục phổ thông môn Tự nhiên và Xã hội (ban hành kèm theo Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo), chủ đề "Trái Đất và bầu trời" (một số thiên tai thường gặp và cách phòng tránh ở mức độ lớp 2).
- Tài liệu thiết kế nội bộ: `docs/LOP1-LOP2.md` §3.6 (mục `s2-floods-landslides`).
- Tham khảo ý tưởng khoa học từ CK-12 *2nd Grade for Utah SEEd*, mục 2.1.2 *Slow and Fast Changes* và 2.1.3 *Prevention* (giấy phép CC BY-NC 3.0 — chỉ lấy ý tưởng chung về vai trò rễ cây giữ đất, không sao chép lời văn, câu hỏi hay hình ảnh).
- Trạng thái đối chiếu: **CHỜ ĐỐI CHIẾU SGK** (chưa đối chiếu tên bài, số bài và danh mục thiên tai cụ thể trong SGK TN&XH 2 bộ Kết nối tri thức với cuộc sống).
- Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều được tự soạn mới hoàn toàn.

## 6. Hai kĩ năng đề xuất
1. **`s2-fl-cause`**
   - Tên Việt: Hiểu nguyên nhân lũ và vai trò của rễ cây trong giảm sạt lở đất
   - Tên Anh: Understanding how heavy rain causes floods and how tree roots reduce landslides
   - Danh sách id câu: `w-roots`, `p-cut`, `p-trees`

2. **`s2-fl-safety`**
   - Tên Việt: Nhận biết rủi ro và giữ an toàn khi có lũ, sạt lở đất
   - Tên Anh: Recognising risks and staying safe during floods and landslides
   - Danh sách id câu: `w-after-rain`, `p-wade`, `p-far`, `a-alert`, `a-crack`

## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
