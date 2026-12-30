# SPEC-s4-light — Ánh sáng đi thế nào mà ta nhìn thấy vật? (Khoa học lớp 4)

> Trạng thái: `CHỜ ĐỐI CHIẾU SGK`

## 1. Phạm vi & ý lõi
- **Đối tượng**: Học sinh lớp 4 (9–10 tuổi), đã học bóng nắng ngoài trời ở lớp 3 (`s3-sun-shadow`), chưa học định luật phản xạ hay góc tới = góc phản xạ của lớp 7.
- **Bốn ý lõi**:
  1. Phân biệt **vật tự phát sáng** (Mặt Trời, ngọn nến đang cháy, bóng đèn đang bật) với **vật được chiếu sáng** (quyển sách, chiếc gương, Mặt Trăng).
  2. **Ánh sáng truyền theo đường thẳng**; gặp **vật trong suốt** (kính trong, nước trong) thì đi qua, gặp **vật mờ** (giấy bóng mờ) thì qua một phần, gặp **vật cản sáng** (gỗ, bìa cứng, vải dày) thì bị chặn và tạo **bóng tối** phía sau.
  3. **Điều kiện nhìn thấy vật**: mắt nhìn thấy vật khi có ánh sáng từ vật đó truyền thẳng tới mắt (ánh sáng đi từ nguồn sáng → vật → mắt).
  4. **An toàn với ánh sáng để bảo vệ mắt**: không nhìn thẳng vào Mặt Trời (kể cả qua kính râm), không chiếu đèn pin mạnh hay bút la-de vào mắt, đọc viết nơi đủ ánh sáng và đặt đèn đúng phía để tay không che bóng.

## 2. Hiểu nhầm thường gặp (xử lý trực tiếp trong bài)
1. **Mắt phát ra tia nhìn tới vật** (`hook`, `c-ray-to-eye`): xử lý bằng phòng tối đen hoàn toàn không có ánh sáng thì mở mắt chờ bao lâu cũng không thấy sách; sơ đồ 3 lựa chọn A/B/C chỉ rõ chiều mũi tên từ đèn → táo → mắt.
2. **Mặt Trăng tự phát sáng** (`p-find-error`): làm rõ Mặt Trăng chỉ là vật được Mặt Trời chiếu sáng rồi hắt ánh sáng xuống Trái Đất.
3. **Đèn lại gần vật thì bóng nhỏ đi / bóng có màu của vật** (`explore` widget): cho học sinh tự dời đèn 3 mức, xếp thứ tự từ bóng nhỏ tới bóng to và đoán trước.
4. **Đeo kính râm là nhìn thẳng vào Mặt Trời được** (`why` callout + `a-sunglasses`): cảnh báo rõ kính râm thường không chặn hết tia gây hại, tuyệt đối không nhìn thẳng Mặt Trời hay chiếu bút la-de vào mắt.

## 3. Kiểm tra toán học mô hình bóng (2 cách độc lập)
Tham số trong `widgets.js` (`s4-light/shadow`): vật đặt tại $x_{\text{vật}} = 200$, chiều cao $h_{\text{vật}} = 40$, tường tại $x_{\text{tường}} = 340$, tâm trục $y_0 = 104$.

| Vị trí đèn | $x_{\text{đèn}}$ | Cách 1: Tam giác đồng dạng $H = h \cdot \dfrac{x_{\text{tường}}-x_{\text{đèn}}}{x_{\text{vật}}-x_{\text{đèn}}}$ | Cách 2: Tọa độ tia trên & tia dưới trên tường | Kết quả |
| --- | --- | --- | --- | --- |
| Xa vật (`far`) | `60` | $40 \times \dfrac{340-60}{200-60} = 40 \times \dfrac{280}{140} = 40 \times 2 = 80$ | Độ dốc tia trên $-\dfrac{20}{140} = -\dfrac{1}{7} \Rightarrow y_{\text{trên}} = 104 - \dfrac{280}{7} = 64$; $y_{\text{dưới}} = 144$; $144 - 64 = 80$ | Khớp `80` |
| Giữa (`mid`) | `100` | $40 \times \dfrac{340-100}{200-100} = 40 \times \dfrac{240}{100} = 40 \times 2{,}4 = 96$ | Độ dốc tia trên $-\dfrac{20}{100} = -0{,}2 \Rightarrow y_{\text{trên}} = 104 - 48 = 56$; $y_{\text{dưới}} = 152$; $152 - 56 = 96$ | Khớp `96` |
| Gần vật (`near`) | `130` | $40 \times \dfrac{340-130}{200-130} = 40 \times \dfrac{210}{70} = 40 \times 3 = 120$ | Độ dốc tia trên $-\dfrac{20}{70} = -\dfrac{2}{7} \Rightarrow y_{\text{trên}} = 104 - 60 = 44$; $y_{\text{dưới}} = 164$; $164 - 44 = 120$ | Khớp `120` |

Thứ tự tăng dần kích thước bóng: `far` (80) < `mid` (96) < `near` (120).

## 4. Chống trùng lặp với bài đã có trong `REPO-GOC`
- `s3-sun-shadow`: tập trung bóng nắng ngoài trời đổi hướng và độ dài theo buổi trong ngày (đồng hồ mặt trời). `s4-light` chỉ nối nhẹ ở `summary.links` và không lặp bài toán bóng nắng ngoài trời.
- `s4-be-seen`: tập trung an toàn giao thông ban đêm (áo phản quang, đèn xe). `s4-light` không dùng tình huống đường đêm hay áo phản quang.
- `p7-light-shadow`: mở rộng sang vùng nửa tối, nhật thực, nguyệt thực lớp 7. `s4-light` dừng ở bóng tối đơn giản, 3 loại chất liệu và bảo vệ mắt lớp 4.

## 5. Đề xuất kỹ năng (`skills`) phủ đủ 8 câu chấm điểm
1. `s4-li-seeing` — *Phân biệt vật tự phát sáng, đường ánh sáng tới mắt và an toàn bảo vệ mắt*:
   - `c-light-source`, `c-ray-to-eye`, `p-find-error`, `p-wall-spot`, `a-sunglasses`
2. `s4-li-shadows` — *Tính chất truyền thẳng, vật cản sáng/trong suốt và sự thay đổi kích thước bóng*:
   - `p-three-cards`, `p-material-block`, `a-study-lamp`

## 6. Nguồn tham khảo & bản quyền
- Chương trình Giáo dục phổ thông 2018 môn Khoa học lớp 4 (ban hành kèm Thông tư số 32/2018/TT-BGDĐT ngày 26/12/2018 của Bộ Giáo dục và Đào tạo).
- Lời khuyên giữ mắt là lời khuyên phổ biến; Gemini ghi nguồn Bộ Y tế nhưng không kèm văn bản nào nên đã bỏ tên cơ quan khỏi bài.
- Toàn bộ văn bản song ngữ Việt–Anh, hình vẽ SVG, widget `s4-light/shadow`, 9 câu hỏi và 5 thẻ ôn tập được biên soạn mới 100%, không dùng lại hay chuyển thể tài liệu có bản quyền bên ngoài.

## Sau khi rà
- Trò chơi: phía sau tấm bìa cứng trước đây vẫn tô vàng như có ánh sáng, nay tối đi. Nút xếp thứ tự không còn đứng sẵn theo đáp án.
- Đoán trước đổi thành đẩy tấm bìa về phía tường (bóng 112 còn 56), vì phần dời đèn đã làm ở mục đầu.
- Bỏ câu có phương án rủ nhìn Mặt Trời và chiếu la-de vào mắt; thay bằng câu giải thích vì sao kính râm không đủ (`a-sunglasses`).
- Ba hình của `c-ray-to-eye` cùng có đèn, táo, mắt, chỉ khác mũi tên.
- Thêm câu ba tấm bìa có lỗ (`p-three-cards`) và vệt sáng trên tường (`p-wall-spot`), thay hai câu lặp lại trò chơi.
- Hình bóng trong phần Vì sao vẽ lại đúng theo hai tia sáng.
- Phần giữ mắt chưa có người làm nghề y đọc.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 4 (máy này không có sách).
