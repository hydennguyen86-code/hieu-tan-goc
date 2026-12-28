# SPEC-s2-urinary — Cơ thể thải nước tiểu như thế nào?

- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK` (soạn theo Chương trình GDPT 2018 — Thông tư 32/2018/TT-BGDĐT, môn Tự nhiên và Xã hội lớp 2, chủ đề *Con người và sức khoẻ*; chưa đối chiếu tên bài, số bài và câu chữ chi tiết với SGK *Tự nhiên và Xã hội 2 — Kết nối tri thức*).
- **Đối tượng**: Học sinh lớp 2 (7–8 tuổi), máy đọc to toàn bộ màn hình, mỗi câu hỏi đúng 3 thẻ đáp án kèm hình vẽ trực quan.

## Ý chính
1. Cơ quan bài tiết nước tiểu gồm 4 bộ phận: **hai quả thận**, **hai ống dẫn nước tiểu**, **bóng đái** và **ống đái**.
2. Hai quả thận nằm hai bên cột sống về phía lưng, làm nhiệm vụ lọc máu để lấy đi chất thải và nước thừa, tạo thành nước tiểu.
3. Nước tiểu theo hai ống dẫn nước tiểu chảy xuống bóng đái để chứa, rồi thoát ra ngoài cơ thể qua ống đái.
4. Để bảo vệ cơ quan bài tiết nước tiểu: uống đủ nước đều trong ngày, không nhịn tiểu lâu, tắm rửa sạch sẽ và thay đồ lót hằng ngày; nếu đi tiểu thấy đau rát hoặc nước tiểu có màu lạ cần báo ngay cho người lớn.

## Hiểu nhầm thường gặp
- Tưởng nước uống vào chảy thẳng từ dạ dày xuống bóng đái (thực ra nước thấm vào máu trước rồi qua thận lọc).
- Nhầm bóng đái là nơi tự tạo ra nước tiểu.
- Nghĩ nhịn tiểu lâu không sao, hoặc chỉ khi thật khát mới cần uống nước.
- Nghĩ trời nắng ra mồ hôi nhiều thì nước tiểu cũng nhiều hơn.

## Lưu ý sư phạm và tế nhị
- Dùng khung thân người trung tính tối giản, **không vẽ bộ phận sinh dục**; ống đái chỉ là đoạn ống ngắn dưới bóng đái.
- Không đưa số đo bằng lít hay đếm số lần đi vệ sinh; không chế giễu tè dầm, không doạ bệnh tật, không bao giờ bảo trẻ nhịn tiểu để thử nghiệm.

## Nguồn tham khảo
- Bộ Giáo dục và Đào tạo (2018), *Chương trình Giáo dục phổ thông môn Tự nhiên và Xã hội* (ban hành kèm Thông tư 32/2018/TT-BGDĐT), mạch kiến thức *Con người và sức khoẻ* lớp 2.
- Toàn bộ lời văn, câu hỏi, mô phỏng `s2-urinary/path` và hình vẽ SVG đều tự soạn mới hoàn toàn.

## Đề xuất 2 kỹ năng (skills)
1. `s2-ur-organs` — Nhận biết bốn bộ phận của cơ quan bài tiết nước tiểu và đường đi của nước tiểu:
   - Câu hỏi thuộc kỹ năng: `hook`, `w-filter`, `w-path`, `p-error`, `p-whatif`
2. `s2-ur-care` — Thói quen chăm sóc, bảo vệ cơ quan bài tiết:
   - Câu hỏi thuộc kỹ năng: `p-hold`, `p-drink`, `a-care`, `a-adult`


## Cách bổ sung
- Không dùng câu sinh theo tham số (câu cần hình), không dùng PhET. Yêu cầu cần đạt lớp 2 chưa có danh sách trong `js/skill-map.js`.
