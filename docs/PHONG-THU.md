# Phòng thử (HTG 2.0): quy tắc soạn và kiểm

Phòng thử là trang khám phá chơi được, đặt cạnh bài gốc (`#/explore/<id-bài>`). Engine dùng chung là `js/labs.js`. Nội dung mỗi phòng thử nằm ở `js/labs/<id-bài>.js`. Mẫu: `js/labs/m3-perimeter-area.js` (Toán 3) và `js/labs/m7-proportional.js` (Toán × Lý 7). Test: `tests/labs.test.js`, `tests/e2e/labs.js`.

Thứ tự bắt buộc:
1. Bài toán gốc luôn hiện.
2. Dự đoán (không chấm).
3. Thử trên mô hình, có nút thay cho mọi thao tác kéo.
4. Giải thích.
5. Câu mới trẻ tự giải.

Phần tự giải ghi bằng chứng kỹ năng đúng một lần, kèm hẹn hỏi lại bằng câu khác.

## 1. Chống lộ đáp án và chống đoán mò

Áp dụng cho mọi phòng thử, hiện tại và sau này.

- **Engine tự đảo thứ tự lựa chọn của câu tự giải** (`KL.labs.deal`).
  - Ở mỗi câu, đáp án đúng nằm ở một vị trí khác nhau. Vì vậy bấm mãi một chỗ không qua được hết các câu và không bao giờ được tính là "tự làm đúng" (solo).
  - Người soạn cứ viết `correct` theo thứ tự tự nhiên. Không tự xếp đáp án để "trông ngẫu nhiên", và không tắt cơ chế này.
- **Đáp án, gợi ý và lời giải luôn đi theo chỉ số gốc của lựa chọn**, không theo vị trí hiển thị.
  - Thuộc tính `data-answer="<mã câu>:<chỉ số gốc>"`, `data-pos` là vị trí đang hiện.
  - Thứ tự đã đảo được lưu trong hồ sơ (`profile.today.labs[id].order`): tải lại vẫn như cũ. Bấm "Thử lại từ đầu" thì đảo lượt mới.
  - Tiến độ lưu trước khi có thứ tự vẫn dùng được.
- **Mỗi phòng thử có ít nhất 2 câu tự giải, mỗi câu ít nhất 3 lựa chọn.**
  - Số câu không vượt số lựa chọn, để đáp án đúng có chỗ rải ra.
  - Không để một câu hai lựa chọn làm bằng chứng duy nhất.
- **Mọi lựa chọn sai có gợi ý riêng**, chỉ ra chỗ nghĩ sai.
  - Gợi ý không nêu đáp án đúng, không nêu số cuối cùng và không nói "chọn ô thứ…".
  - Gợi ý có thể đưa phép tính để trẻ tự làm, ví dụ "Thử tính: 5 × 2 bằng bao nhiêu km?".
- **Hình thức của lựa chọn không lộ đáp án.**
  - Đáp án đúng không được luôn dài nhất, cụ thể nhất hay là lựa chọn duy nhất có số.
  - Các lựa chọn sai phải là cách nghĩ sai có thật của trẻ, không phải câu vô lý.
- **Lời giải (`proof`) chỉ hiện sau khi trẻ chọn đúng.**
  - Phần giải thích của mô hình mở sau khi thử, hoặc khi bấm "Xem minh họa".
  - Câu tự giải không được lặp nguyên số liệu của phần giải thích. Đổi số hoặc đổi tình huống.
- **Test bắt buộc khi thêm phòng thử mới.** `tests/labs.test.js` tự chạy cho mọi phòng thử:
  - bấm cùng một vị trí (từng vị trí) trên mọi câu không qua được, không có bằng chứng;
  - vị trí đáp án đúng khác nhau giữa các câu;
  - gợi ý đi đúng với lựa chọn.

  Không sửa test bằng cách hạ tiêu chuẩn. Nếu test đỏ, sửa nội dung: thêm câu, thêm lựa chọn hoặc viết lại gợi ý.

## 2. Kiểm tra điều kiện cần và điều kiện đủ

Câu hỏi về điều kiện phải nói đúng loại điều kiện. Trẻ học suy luận từ chính câu chữ.

- **Điều kiện đủ**: có nó thì chắc chắn có kết quả. Có thể còn cách khác cũng ra kết quả.
  - Hỏi bằng: "Cách nào **chắc chắn** giúp…?", "Điều gì **đủ để**…?".
- **Điều kiện cần**: thiếu nó thì không thể có kết quả. Có nó chưa chắc đã đủ.
  - Hỏi bằng: "Điều gì **bắt buộc phải có** để…?", "**Cần** điều kiện gì…?".
- **Điều kiện cần và đủ**: chỉ dùng khi đúng là duy nhất.
  - Hỏi bằng: "Khi nào **và chỉ khi nào**…?".

Trước khi giao bài, với mỗi câu có chữ "cần", "đủ", "chắc chắn", "chỉ khi", "điều kiện":
1. Đáp án đúng có thật sự **đủ** không? Thử tìm một trường hợp có điều kiện đó mà không ra kết quả.
2. Nếu đề nói "cần", đáp án có thật sự **cần** không? Thử tìm một cách khác vẫn ra kết quả mà không có điều kiện đó. Nếu tìm được, đề không được dùng chữ "cần".
3. Mỗi lựa chọn sai có thật sự sai theo đúng loại điều kiện đề hỏi không? Một lựa chọn sai không được vô tình cũng là cách đủ.
4. Nếu đáp án chỉ là **một** cách đủ, lời giải phải nói rõ "đây là một cách, không phải cách duy nhất".
5. Sửa cả `vi` và `en` cho cùng nghĩa: `surely` / `enough` cho điều kiện đủ, `must` / `needed` cho điều kiện cần, `if and only if` cho cả hai.

**Ví dụ đã sửa (`xp-pq-condition`, 17/12/2026):**
- Đề cũ hỏi "Cần điều kiện gì để Nam đi được 20 km sau 2 giờ?" với đáp án "Đi đều 10 km/h suốt 2 giờ".
  - Đáp án này là điều kiện đủ, không phải điều kiện cần: đi 20 km/h trong 1 giờ rồi nghỉ 1 giờ cũng được 20 km.
- Đề mới hỏi "Cách đi nào **chắc chắn** giúp Nam đi được đúng 20 km sau 2 giờ?".
  - Lời giải nói thêm đây không phải cách duy nhất.
  - Lựa chọn sai "nghỉ lâu hơn" mơ hồ, đã thay bằng "đi đều 10 km/h, giữa chừng nghỉ một lúc" (chắc chắn dưới 20 km).

## 3. Khi giao phòng thử mới cho agent

Ghi trong yêu cầu giao bài:

> Đọc `docs/PHONG-THU.md`. Không tắt cơ chế đảo đáp án. Mọi lựa chọn sai có gợi ý không lộ đáp án. Câu có chữ "cần/đủ/chắc chắn/chỉ khi" phải qua 5 bước kiểm điều kiện. `node --test tests/labs.test.js` và `tests/e2e/labs.js` phải xanh.
