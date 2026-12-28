# SPEC: s4-sound — Âm thanh từ đâu ra và đi xa thế nào? (Khoa học lớp 4)

## 1. Ý chính và phạm vi lớp 4
- **Đối tượng**: Học sinh lớp 4 (9–10 tuổi), đọc thông thạo, ưu tiên hình và thí nghiệm gần gũi.
- **4 ý cốt lõi**:
  1. Mọi vật phát ra âm thanh đều **rung** (cổ họng khi nói, mặt trống, thước nhựa, dây đàn); khi vật ngừng rung thì âm thanh tắt.
  2. Âm thanh truyền từ nguồn âm tới tai qua **không khí, nước và vật rắn**.
  3. Càng đứng **xa** nguồn âm thì nghe tiếng càng **nhỏ**; gõ mạnh hơn làm mặt trống rung mạnh hơn nên nghe **to** hơn.
  4. Âm thanh quá to có thể làm hại tai; cách bảo vệ tai: vặn nhỏ âm lượng, đứng xa nguồn âm, đóng bớt cửa.
- **Ranh giới lớp 4 (không vượt cấp)**:
  - Chỉ học độ **to / nhỏ**; không dùng *tần số*, *biên độ*, *đề-xi-ben* hay giải thích độ cao bằng số.
  - Không kiểm tra kiến thức chân không / ngoài vũ trụ.
  - Thí nghiệm tại nhà có lưu ý an toàn rõ ràng (chỉ gõ nhẹ trên bàn, không gõ mạnh sát tai, không kéo dây thun hướng vào mặt; tuyệt đối không khuyên áp tai xuống đường ray tàu hỏa).

## 2. Hiểu nhầm thường gặp được xử lý
- *Chỉ dây đàn mới rung*: xử lý qua `hook` (cổ họng khi nói), `explore` (mặt trống rắc hạt gạo) và `why` (thước nhựa trên mép bàn).
- *Âm thanh chỉ truyền trong không khí / vật rắn chặn hết âm*: xử lý qua `c-media-solid` (bàn gỗ), `p-media-water` (hai thợ lặn dưới nước) và `a-cup-phone` (dây chỉ căng).
- *Gõ trống mạnh hơn làm tiếng truyền nhanh hơn*: xử lý qua `p-find-error` (gõ mạnh làm tiếng to hơn, không làm truyền nhanh hơn).
- *Phải có gió thổi mới mang được âm thanh*: xử lý qua `why` (hình phòng kín không gió + thẻ `myth`).

## 3. Nguồn tham khảo khoa học và phạm vi
- **Chương trình GDPT 2018 môn Khoa học lớp 4** (Thông tư 32/2018/TT-BGDĐT, Bộ Giáo dục và Đào tạo): chủ đề *Âm thanh* (sự tạo ra âm thanh do rung động, sự truyền âm qua chất khí/lỏng/rắn, âm thanh to/nhỏ theo khoảng cách và cách phòng tránh tiếng ồn bảo vệ tai).
- **Khoa học vật lý phổ thông (Âm học cơ bản)**: nguồn âm là vật dao động cơ học; sóng âm truyền qua môi trường đàn hồi (khí, lỏng, rắn); năng lượng âm trên mỗi đơn vị diện tích giảm khi khoảng cách tăng nên cảm nhận độ to giảm.
- **Tác quyền**: Lời văn, hình SVG, widget `s4-sound/drum` và 9 câu hỏi biên soạn mới 100% cho *Hiểu Tận Gốc*, không sao chép từ nguồn ngoài. Trạng thái đối chiếu số trang SGK: `CHỜ ĐỐI CHIẾU SGK`.

## 4. Widget `s4-sound/drum`
- Mô hình thuần (`model`):
  - `loud(force, distance, damped)` trả mức `0..3` đơn điệu: `damped=true → 0`; `hard+near → 3`; `hard+far → 2`; `gentle+near → 2`; `gentle+far → 1`.
  - `bounce(force, damped)` trả độ nảy hạt gạo (`0`, `10`, `26`).
  - `checkRank(orderIds)` kiểm tra xếp 4 trường hợp từ to nhất đến nhỏ nhất (`hard-near > hard-far > gentle-far > damped`).
- Có 3 chế độ (`Thử trống`, `Xếp thứ tự`, `Đoán trước`), chuyển động nhẹ tự dừng sau 1,6 giây, tôn trọng `prefers-reduced-motion`, không phát âm thanh thật.

## 5. Hai kỹ năng đề xuất (mỗi câu hỏi thuộc đúng 1 kỹ năng)
1. **`s4-so-vibrate`** — *Nhận biết vật rung tạo âm và dừng rung làm tắt tiếng*:
   - `p-find-error`, `p-whatif-film`, `a-box-guitar`
2. **`s4-so-travel`** — *Giải thích sự truyền âm qua các môi trường, độ to theo khoảng cách và cách bảo vệ tai*:
   - `c-media-solid`, `c-near-far`, `p-media-water`, `p-ear-care`, `a-cup-phone`

## Sau khi rà
- Bỏ câu cửa gỗ (trùng ý với bàn gỗ và dây chỉ), thay bằng đàn dây thun; câu dây đàn trùng trò chơi thay bằng gạo trên màng bọc.
- Mức 0–3 trong trò chơi chỉ để so to, nhỏ; không phải số đo thật.
- Nhiệm vụ Đoán trước tính là xong sau khi con đoán rồi xem kết quả, dù đoán đúng hay sai.
- Chưa đối chiếu với sách giáo khoa lớp 4 (máy này không có sách).
