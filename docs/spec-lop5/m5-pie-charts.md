# SPEC — `m5-pie-charts`: Biểu đồ hình quạt tròn (Toán lớp 5)

## 1. Ý chính
1. **Cả hình tròn là toàn bộ (100%):** mọi nhóm khảo sát đều nằm trọn trong một hình tròn, tổng các phần luôn bằng 100%.
2. **Độ rộng phần quạt thể hiện tỉ số phần trăm:** phần quạt càng rộng thì tỉ số càng lớn; nhìn nhanh nhận ra nửa hình tròn là 50% và một phần tư là 25% (không đo góc, không dùng 360°).
3. **Tìm phần còn thiếu:** khi biết các phần còn lại, lấy 100% trừ tổng các phần đã biết.
4. **Tính số lượng từ tổng:** biết tổng số lượng và tỉ số phần trăm của một nhóm, ta tính được số lượng nhóm đó (và hiểu cùng một tỉ số % nhưng tổng khác nhau sẽ cho số lượng khác nhau).

## 2. Ngộ nhận cần tháo gỡ
- Nhìn màu tô đậm hơn tưởng là nhiều hơn (thay vì nhìn độ rộng phần quạt).
- Tưởng `30%` nghĩa là `30 bạn` (nhầm phần trăm với số đếm cố định).
- Tưởng hai biểu đồ cùng có `50%` thì số lượng bằng nhau dù tổng khác nhau.
- Không kiểm tra tổng các phần quạt đã đủ 100% hay vượt 100%.

## 3. Kiểm tra phép tính bằng 2 cách độc lập
- `hook`: Xoài 50% (nửa tròn), Cam 30%, Ổi 20%. Cách 1: `50 + 30 + 20 = 100%`, `50% > 30% > 20%`. Cách 2: nửa hình tròn bằng đúng `1/2`, rộng hơn mọi phần còn lại.
- `c-quarter`: Khoa học 35%, Âm nhạc 22%, Tin học 18%, Mỹ thuật `?%`. Cách 1: `100 − (35 + 22 + 18) = 100 − 75 = 25%`. Cách 2: `35 + 25 + 22 + 18 = 100%`, và `25% = 1/4`.
- `c-missing`: Xe đạp 42%, Đi bộ 35%, Xe máy `?%`. Cách 1: `100 − 42 − 35 = 23%`. Cách 2: `42 + 35 + 23 = 100%`.
- `p-trees`: 35% của 60 cây. Cách 1: `60 × 35 : 100 = 2100 : 100 = 21` cây. Cách 2: `10%` của 60 là 6; `30% = 18`, `5% = 3`, `18 + 3 = 21` cây.
- `p-books-diff`: 80 cuốn, Cổ tích 40%, Truyện tranh 25%. Cách 1: `40% − 25% = 15%`, `80 × 15 : 100 = 12` cuốn. Cách 2: `80 × 40 : 100 = 32` cuốn, `80 : 4 = 20` cuốn, `32 − 20 = 12` cuốn.
- `p-find-error`: 50%, 35%, 25%. Cách 1: `50 + 35 + 25 = 110% ≠ 100%`. Cách 2: `50 + 35 = 85%`, còn lại chỉ có thể là `15%`, không thể là `25%`.
- `a-waste`: 30% của 20 kg. Cách 1: `20 × 30 : 100 = 6` kg. Cách 2: `10%` của 20 kg là 2 kg; `30% = 2 × 3 = 6` kg.
- `a-market`: 200 nghìn đồng, Thịt cá 45%, Rau củ 30%, Trái cây `?%`. Cách 1: `100 − 45 − 30 = 25%`, `200 × 25 : 100 = 50` nghìn đồng. Cách 2: Thịt cá `90` nghìn, Rau củ `60` nghìn, còn lại `200 − 90 − 60 = 50` nghìn đồng.
- Trò `m5-pie-charts/build`:
  - Đề 1 (20 bạn): `8/20 = 40%`, `7/20 = 35%`, `5/20 = 25%` (`40+35+25=100%`).
  - Đề 2 (20 bạn): `11/20 = 55%`, `6/20 = 30%`, `3/20 = 15%` (`55+30+15=100%`).
  - Đề 3 (40 bạn): `18/40 = 45%`, `14/40 = 35%`, `8/40 = 20%` (`45+35+20=100%`).
  - Đề 4 (40 bạn): `10/40 = 25%`, `12/40 = 30%`, `10/40 = 25%`, `8/40 = 20%` (`25+30+25+20=100%`).
  - Đoán trước: Trường A `50% × 100 = 50` bạn; Trường B `50% × 200 = 100` bạn.

## 4. Hai kĩ năng đề xuất (mọi câu có mặt đúng 1 lần)
1. **`m5-pi-read`**
   - Tên Việt: `đọc, so sánh và kiểm tra tổng 100% trên biểu đồ hình quạt tròn`
   - Tên Anh: `read, compare, and check the 100% total on pie charts`
   - Câu: `c-quarter`, `c-missing`, `p-find-error`, `p-whatif-add`
2. **`m5-pi-calc`**
   - Tên Việt: `tính và so sánh số lượng từng nhóm từ biểu đồ hình quạt tròn`
   - Tên Anh: `calculate and compare group counts from pie charts`
   - Câu: `p-trees`, `p-books-diff`, `a-waste`, `a-market`

## 5. Nguồn tham khảo
- Chương trình GDPT 2018 môn Toán lớp 5 (Thông tư 32/2018/TT-BGDĐT ngày 26/12/2018).
- Khung thuật ngữ SGK Toán 5 *Kết nối tri thức với cuộc sống* (chờ đối chiếu SGK).
- Biên soạn mới 100%, không dùng lại hay chuyển thể hình, câu hỏi hay mô phỏng nguồn ngoài.

## Sau khi rà
- Lời gợi ý của `p-trees` và `a-market` trước chỉ thẳng cách làm tiếp, nay chỉ hỏi lại.
- “Góc tư” đổi thành “một phần tư”. Nút + và − có tên tiếng Việt cho máy đọc màn hình.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
