# SPEC — `m5-nets`: Tờ bìa này gấp thành hộp được không?

## 1. Ý chính
1. Cắt theo vài cạnh rồi trải phẳng một cái hộp sẽ được **hình khai triển**; gấp lại thì thu được chiếc hộp ban đầu.
2. Hình lập phương cần đúng 6 hình vuông, nhưng đủ 6 hình vuông **chưa chắc** gấp được thành hộp kín: khi gấp không được có hai mặt chồng lên nhau và không được hở mặt nào.
3. Một hình lập phương có nhiều hình khai triển khác nhau (test tự động trong `m5-nets.test.js` chứng minh trong 35 hình 6 ô liền nhau có đúng **11** hình khai triển chuẩn khi gộp xoay và lật; bài học không bắt học sinh thuộc con số 11). Ở hình hộp chữ nhật, các cặp mặt đối diện luôn bằng nhau.
4. Hình khai triển của hình trụ (như lon sữa, ống giấy) gồm hai hình tròn bằng nhau làm hai đáy và một hình chữ nhật có một cạnh dài đúng bằng một vòng quanh đáy tròn.
5. An toàn khi thực hành cắt giấy ở nhà: dùng kéo đầu tròn và cắt khi có người lớn ở gần.

## 2. Ngộ nhận cần gỡ
- Cứ ghép đủ 6 hình vuông dính nhau là gấp được thành hình lập phương.
- Hai mặt đứng cạnh nhau trên tờ bìa sẽ thành hai mặt đối diện khi gấp.
- Chỉ có hình chữ thập mới gấp được thành hình lập phương.
- Hai hình tròn trên hình khai triển hình trụ phải nằm thẳng hàng đối xứng nhau.
- Chiều dài hình chữ nhật của hình khai triển hình trụ lấy bao nhiêu cũng cuộn kín được.

## 3. Nguồn và bản quyền
- Chương trình Giáo dục phổ thông môn Toán (ban hành kèm Thông tư 32/2018/TT-BGDĐT, lớp 5 — Hình học trực quan: hình khai triển của hình lập phương, hình hộp chữ nhật, hình trụ). **CHỜ ĐỐI CHIẾU SGK** (máy không có sách Toán 5).
- Toàn bộ nội dung chữ song ngữ Việt–Anh, tình huống, hình vẽ SVG và trò chơi `m5-nets/fold` đều **tự soạn mới 100%**, không sao chép hay chuyển thể từ SGK hay tài nguyên bên ngoài.

## 4. Hai kĩ năng

| Mã | Kĩ năng | Câu |
|---|---|---|
| `m5-ne-cube` | Nhận ra tờ bìa gấp được thành hình lập phương và tìm mặt đối diện | c1, p1, p2, p3 |
| `m5-ne-box` | Đọc hình khai triển của hình hộp chữ nhật và hình trụ | c2, p4, a1, a2 |

## Claude đã sửa khi ghép (29/12/2026)
- Trò: thanh Gấp chỉ vẽ lại hình nên kéo liền tay được; mục Mặt đối diện đổi ô có sao để tờ thứ hai khó hơn; mục Đoán trước đổi thành đoán chiều dài hình chữ nhật (bản đầu nói sẵn là dài hơn một vòng).
- Tờ 2 × 3 ở câu mở đầu: lời giải nói rõ phải cắt thêm mới gấp được, và vẫn hở.
- Hình trụ trong các hình vẽ đúng tỉ lệ: hình chữ nhật dài bằng 3,14 lần bề ngang hình tròn.
- Đổi câu xúc xắc (trước đó đoán được vì chỉ thiếu số 4), câu a1 và các phương án vô lí.
