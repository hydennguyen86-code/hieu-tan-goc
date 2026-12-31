# SPEC — `s5-circuit` (Khoa học lớp 5)

- **Trạng thái**: `CHỜ ĐỐI CHIẾU SGK`
- **Tiêu đề**: Vì sao bóng đèn sáng? Mạch điện, vật dẫn điện (`Why does the bulb light up? Circuits and conductors`)
- **Lớp / Môn**: Lớp 5 — Khoa học (`natsci`)
- **Bài liên quan**: `p8-circuits` (chưa cần bài học trước; tách phạm vi lớp 5 cụ thể với pin 1,5 V, bóng đèn nhỏ, công tắc, vật dẫn/cách điện và an toàn điện, không dạy kí hiệu sơ đồ mạch, hiệu điện thế, điện trở, chiều dòng điện, mạch song song hay êlectron).

## 1. Ý chính & phạm vi kiến thức
1. **Mạch điện kín**: Bóng đèn sáng khi có một đường nối liền không đứt quãng từ cực dương (`+`) của pin, đi qua hai điểm tiếp xúc khác nhau của bóng đèn (phần đui ren kim loại và núm thiếc đáy) rồi trở về cực âm (`−`) của pin.
2. **Công tắc**: Công tắc **đóng** nối liền hai chốt tạo mạch kín làm đèn sáng; công tắc **ngắt** tạo khe hở làm mạch hở và đèn tắt. Làm rõ cách nói đời thường "mở đèn / bật đèn" tương ứng với việc **đóng công tắc**.
3. **Vật dẫn điện và vật cách điện**: Kim loại (đồng, sắt, nhôm) là vật dẫn điện; nhựa, cao su, gỗ khô, thủy tinh là vật cách điện. Giải thích cấu tạo dây điện gồm lõi đồng dẫn điện bên trong và vỏ nhựa cách điện bên ngoài.
4. **An toàn điện**: Thí nghiệm chỉ dùng pin nhỏ 1,5 V; không chọc vật vào ổ điện tường; không chạm công tắc/phích cắm khi tay ướt; không nối tắt hai cực pin bằng dây trần vì dây nóng lên; gặp dây hở vỏ, mùi khét hay người bị điện giật thì tuyệt đối không chạm vào, tránh xa và gọi ngay người lớn ngắt nguồn (không ghi số điện thoại khẩn cấp; không vẽ hành vi nguy hiểm).

## 2. Hiểu nhầm thường gặp
- Nghĩ chỉ cần 1 sợi dây nối từ pin sang bóng đèn là đèn sáng (`p-find-error`).
- Bỏ sót khe hở nhỏ ở công tắc hoặc chỗ tiếp xúc dây (`hook`, `c-closed-look`).
- Nhầm cách nói "mở đèn" với việc "công tắc mở/ngắt" (`c-switch-word`).
- Tưởng chỉ cần có vật dẫn điện (như đinh sắt) là đèn sáng bất kể công tắc đang ngắt (`explore` mục Đoán trước).
- Nhầm công dụng lõi đồng và vỏ nhựa của dây điện hoặc tự chạm/dán băng keo dây điện tường bị sờn (`p-plier-grip`, `a-frayed-wire`).

## 3. Kiểm tra logic mô hình thí nghiệm (`s5-circuit/bench`)
- 6 vật thử: `nail` (đinh sắt, dẫn điện), `spoon` (thìa nhôm, dẫn điện), `ruler` (thước nhựa, cách điện), `band` (dây thun cao su, cách điện), `stick` (que gỗ khô, cách điện), `coin` (đồng xu, dẫn điện).
- Bảng chân trị `closed(switchOn, itemId)` và `lit(switchOn, itemId)`:
  - `switchOn === true` và `item.conducts === true` (3 tổ hợp: `nail`, `spoon`, `coin`) → `true` (đèn sáng sau khi bấm Thử mạch).
  - 9 tổ hợp còn lại (`switchOn === false` hoặc `item.conducts === false`) → `false` (đèn tắt, tô vòng nét đứt chỉ vị trí mạch hở).
- Kiểm tra hình học dây nối trong SVG (`s5-circuit.test.js`):
  - `bat-to-sw`: `(64,68)` → `(126,40)`; `sw-to-bulb-side`: `(178,40)` → `(294,86)`; `bulb-tip-to-gap`: `(316,108)` → `(234,152)`; `gap-to-bat`: `(146,152)` → `(64,152)`.
  - Hai tiếp điểm bóng đèn tách biệt rõ ràng: đui ren bên `(294,86)` và núm đáy `(316,108)`.

## 4. Đề xuất 2 kỹ năng (skills) phủ đủ 8 câu chấm điểm
1. `s5-ec-loop` — **Mạch điện kín và công tắc** (`Closed circuits and switches`):
   - `c-closed-look`, `c-switch-word`, `p-lit-check`, `p-find-error`, `a-torch-check`
2. `s5-ec-materials-safety` — **Vật dẫn điện, cách điện và an toàn điện** (`Conductors, insulators and electrical safety`):
   - `p-whatif-swap`, `p-plier-grip`, `a-frayed-wire`

*(Mỗi câu chấm điểm xuất hiện đúng 1 lần; tổng 8 câu chấm điểm + 1 câu mở đầu `hook` = 9 câu hỏi khác nhau).*

## 5. Nguồn tham khảo & bản quyền
- **Chương trình GDPT 2018 môn Khoa học lớp 5** (Thông tư 32/2018/TT-BGDĐT, Bộ GD&ĐT Việt Nam): mạch điện thắp sáng đơn giản, vật dẫn điện và vật cách điện, sử dụng điện an toàn.
- **Hướng dẫn an toàn điện gia đình** — Tập đoàn Điện lực Việt Nam (EVN, tài liệu tuyên truyền an toàn điện dân dụng).
- **Bản quyền**: Toàn bộ lời văn song ngữ, 8 hình SVG, widget `s5-circuit/bench`, 9 câu hỏi và 5 thẻ ôn tập được biên soạn mới 100%, không dùng lại hay chuyển thể hình/câu hỏi/mô phỏng từ nguồn ngoài.

## Sau khi rà
- Bỏ các phương án sai gợi việc nguy hiểm (cắm đèn vào ổ tường, nối tắt pin, lau dây hở bằng khăn ướt).
- Bóng đèn trong hình câu hỏi che bằng dấu “?”, không vẽ sẵn là tắt.
- Câu vỏ dây điện trùng hình và thẻ ôn, đổi thành tay cầm bọc cao su của kìm (`p-plier-grip`); câu thay vật dùng ống hút nhựa, không lặp vật trong trò chơi.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 5 (máy này không có sách).
