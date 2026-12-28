# SPEC — `m5-decimal-ops`: Cộng, trừ, nhân, chia số thập phân (Toán lớp 5)

## 1. Ý chính
1. **Cộng, trừ số thập phân:** đặt thẳng cột dấu phẩy để các hàng giống nhau (đơn vị, phần mười, phần trăm) thẳng cột nhau; viết thêm `,0` vào số tự nhiên khi trừ số thập phân.
2. **Nhân số thập phân với số tự nhiên (1 chữ số và 10):** hiểu `0,4 × 3` là 4 phần mười lấy 3 lần thành 12 phần mười (`1,2`); nhân với 10 thì chuyển dấu phẩy sang phải 1 chữ số (không viết thêm số 0 vào cuối).
3. **Chia số thập phân cho số tự nhiên:** chia đều từng hàng từ phần nguyên; hết phần nguyên thì viết dấu phẩy vào thương rồi hạ phần mười chia tiếp.
4. **Ước lượng trước:** làm tròn phần nguyên để biết vị trí dấu phẩy có hợp lí hay không.

## 2. Ngộ nhận cần tháo gỡ
- Đặt tính cộng, trừ thẳng lề phải thay vì thẳng dấu phẩy (`3,2 + 1,45` thành `1,77`).
- Không đổi 10 phần mười thành 1 đơn vị (`0,8 + 0,5 = 0,13`; `0,9 + 0,6 = 0,15`).
- Nhầm hàng phần mười khi nhân (`0,4 × 3 = 0,12`).
- Quên viết `,0` khi lấy số tự nhiên trừ số thập phân (`6 − 1,4 = 5,4` hoặc `4,4`).
- Nhân với 10 lại viết thêm số 0 vào cuối (`0,35 × 10 = 0,350`).

## 3. Kiểm tra phép tính bằng 2 cách độc lập
- `hook`: `0,9 + 0,6 = 1,5` | Cách 1: 9 phần mười + 6 phần mười = 15 phần mười = `1,5`. Cách 2: `1,5 − 0,6 = 0,9`.
- `c-sub-whole`: `6 − 1,4 = 4,6` | Cách 1: `6,0 − 1,4 = 4,6`. Cách 2: `4,6 + 1,4 = 6,0`.
- `c-times-int`: `0,4 × 3 = 1,2` | Cách 1: `0,4 + 0,4 + 0,4 = 1,2`. Cách 2: `1,2 : 3 = 0,4`.
- `p-estimate`: `4,2 × 6 = 25,2` | Cách 1: `4 × 6 + 0,2 × 6 = 24 + 1,2 = 25,2`. Cách 2: `25,2 : 6 = 4,2`.
- `p-share`: `9,6 : 4 = 2,4` | Cách 1: `8 : 4 + 1,6 : 4 = 2 + 0,4 = 2,4`. Cách 2: `2,4 × 4 = 9,6`.
- `p-find-error`: `3,2 + 1,45 = 4,65` (An lệch lề ra `1,77`) | Cách 1: `3,20 + 1,45 = 4,65`. Cách 2: `4,65 − 1,45 = 3,20`.
- `p-whatif-ten`: `0,35 × 10 = 3,5` | Cách 1: dịch dấu phẩy sang phải 1 chữ số → `3,5`. Cách 2: `3,5 : 10 = 0,35`.
- `a-fruit`: `2,35 + 1,8 = 4,15` | Cách 1: `2,35 + 1,80 = 4,15`. Cách 2: `4,15 − 1,80 = 2,35`.
- `a-run`: `14,5 − 12,8 = 1,7` | Cách 1: `14,5 − 12 − 0,8 = 2,5 − 0,8 = 1,7`. Cách 2: `12,8 + 1,7 = 14,5`.

## 4. Hai kĩ năng đề xuất (mọi câu có mặt đúng 1 lần)
1. **`m5-do-addsub`**
   - Tên Việt: `đặt thẳng dấu phẩy để cộng, trừ số thập phân`
   - Tên Anh: `align decimal points to add and subtract decimals`
   - Câu: `c-sub-whole`, `p-find-error`, `a-fruit`, `a-run`
2. **`m5-do-muldiv`**
   - Tên Việt: `nhân, chia số thập phân với số tự nhiên và ước lượng dấu phẩy`
   - Tên Anh: `multiply and divide decimals by whole numbers and estimate the point`
   - Câu: `c-times-int`, `p-estimate`, `p-share`, `p-whatif-ten`

## 5. Nguồn tham khảo
- Chương trình GDPT 2018 môn Toán lớp 5 (TT 32/2018/TT-BGDĐT ngày 26/12/2018).
- Khung thuật ngữ SGK Toán 5 *Kết nối tri thức với cuộc sống* (chờ đối chiếu SGK).
- Biên soạn mới 100%, không dùng lại hay chuyển thể hình, câu hỏi hay mô phỏng nguồn ngoài.

## Sau khi rà
- Sửa lỗi làm trò chơi hỏng khi chạy thật (gọi sai hàm vẽ); bản giả trong bài kiểm thử nay đúng như hàm thật.
- Số dưới có hai chữ số thập phân không còn mất chữ số khi bị dịch lệch.
- Đoán trước đổi thành 0,3 × 5 so với 1, vì 0,7 + 0,6 trùng ý với câu mở bài.
- Lời khuyên ước lượng dùng phép tính khác với câu hỏi.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
