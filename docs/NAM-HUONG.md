# Năm hướng phát triển app (chủ chốt 06/12/2026)

Mọi môn, mọi cụm bài đưa vào lộ trình đều đi theo năm hướng dưới đây. Đợt lộ trình Toán 3 + Toán 7 (#37, #38, #39) đã làm đủ năm hướng cho **hai cụm**:
- **Toán 3**: Các số đến 100 000, Cộng trừ trong phạm vi 100 000, Nhân chia trong phạm vi 100 000.
- **Toán 7**: Số hữu tỉ, Tỉ lệ, Đa thức.

Môn và cụm khác chưa làm. Mục "Điều kiện để áp dụng" ở cuối mỗi hướng là danh sách phải đạt trước khi nói một cụm mới "đã vào lộ trình". Checklist ngắn cho agent nằm ở `AGENTS.md`.

## 1. Biết nên học gì

Mỗi môn khi đưa vào lộ trình phải có cách xác định bé nên bắt đầu từ đâu. Khi chưa đủ dữ liệu, app nói thẳng là **"cần kiểm tra thêm"**, không đoán.

**Đã có:**
- **"Con đang ở đâu?"** (`#/today/where`, `js/today-path.js`): 6 câu ngắn, bỏ qua được.
  - Chỉ mời hồ sơ hoàn toàn mới; hồ sơ cũ không bị hỏi.
  - Chỉ tính lần chọn đầu tiên và không ghi vào "Lỗi hay sai".
  - Kết quả là tối đa 3 kỹ năng, mỗi kỹ năng có nút "Luyện ngay".
- **Thẻ "Hôm nay học gì?"** (`js/today.js`): đưa ra một việc làm ngay, theo thứ tự quy tắc trong `docs/HOM-NAY-HOC-GI.md`.
- **Bằng chứng theo kỹ năng**: ít hơn 2 câu thì trạng thái là "cần kiểm tra thêm".

**Điều kiện để áp dụng cho cụm hoặc môn mới:**
- Cụm có ít nhất 2 kỹ năng.
- Mỗi kỹ năng có 1 câu kiểm tra đầu vào, và còn ít nhất 2 câu **khác** để luyện và hỏi lại.
- Kỹ năng không đủ câu thì không đưa vào kiểm tra đầu vào; ghi nó vào "Vùng thiếu" của bảng phủ.

## 2. Luyện và ôn theo kỹ năng

Bài mới ghi rõ mỗi câu luyện kỹ năng nào, và có câu biến thể khi phù hợp. App phân biệt ba trường hợp:
- **tự làm đúng** (`solo`);
- **đúng sau gợi ý** (`hint`): đúng sau khi sai và đọc giải thích, hoặc đúng khi luyện lại lỗi;
- **tự làm đúng ở lần ôn sau** (`re-ok`): hỏi lại bằng một câu khác sau 3 ngày.

**Đã có:**
- Mã kỹ năng dùng chung: `js/skill-map.js` (Toán 3, câu thi thử, bộ luyện) và bảng `SKILLS` trong `js/today.js` (Toán 7).
- Bằng chứng lưu ở `profile.today.evidence` và đồng bộ như các phần tiến độ khác.
- Luyện kỹ năng `#/today/skill/<mã>` (3 câu cùng kỹ năng) và ôn trộn `#/today/mix`. Không bao giờ hỏi lại đúng câu đã sai.
- Bảng phủ tự sinh `docs/LO-TRINH-TOAN.md` (lệnh `node tools/skill-coverage.js --write`): chủ đề SGK → bài → kỹ năng → số câu, kèm "Vùng thiếu".

**Điều kiện để áp dụng:**
- Mọi câu kiểm tra, luyện tập và vận dụng của cụm đều được xếp đúng **một** kỹ năng. `tests/skill-map.test.js` báo lỗi khi có câu chưa xếp, câu nằm ở hai kỹ năng, hoặc thẻ gắn trỏ vào câu không tồn tại.
- Câu biến thể (`variants`) giữ nguyên id câu, đáp án và kỹ năng.
- Chạy lại `tools/skill-coverage.js --write` và đọc phần "Vùng thiếu".

## 3. Kết quả dẫn tới việc làm tiếp

Câu thi đã gắn kỹ năng thì bé được luyện đúng kỹ năng vừa sai. Trang Bố mẹ dùng **cùng** dữ liệu đó và hiển thị riêng từng bé.

**Đã có:**
- **Sau khi nộp đề thi thử**: hiện "Phần con sai nhiều nhất" và nút "Luyện phần này" (`KL.today.examSkills`). Câu thi đã gắn kỹ năng có thêm link "Xem lại bài"; bài chưa mở thì ghi rõ bài nào mở nó.
- **Trang Bố mẹ**: mỗi bé có mục "Lộ trình Toán 3/Toán 7" riêng (`KL.today.report`), gồm:
  - tự làm được, đúng sau gợi ý, lỗi còn lặp;
  - lần ôn gần nhất;
  - "cần kiểm tra thêm" khi còn ít dữ liệu;
  - việc nên làm tiếp: đúng thẻ "Hôm nay học gì?" của bé đó. Nút "Mở lượt luyện" chuyển sang đúng hồ sơ bé.

**Điều kiện để áp dụng:**
- Câu riêng của đề thi thử thuộc cụm đã được gắn kỹ năng (`KL.skillMap.tags`).
- Câu chưa có bài để gắn thì vẫn vào "Lỗi hay sai", và kết quả nói rõ phần đó chưa có bài luyện riêng.
- Trang Bố mẹ không lẫn dữ liệu giữa hai bé trên cùng một máy. `tests/e2e/today-report.js` kiểm điều này với 4 bé.

## 4. Thao tác để hiểu, rồi tự giải

Khi một mô phỏng giúp dạy ý chính, bé đi theo thứ tự:
1. **dự đoán** trước;
2. **thao tác** để thử;
3. **giải thích** vì sao;
4. sau đó làm **một câu mới**, chưa gặp trong phần thao tác, để kiểm tra bé tự vận dụng được.

**Đã có:**
- Thí điểm đủ bốn bước ở `p8-pressure`: nút chọn mặt khoá tới khi bé đã đoán; kết quả được so với điều bé đoán; chọn lý do sai thì có phản hồi và không tích nhiệm vụ `explain`. Test: `tests/e2e/p8-pressure.js`.
- Bài tiêu biểu của hai cụm: `m3-numbers-100000` và `m7-proportion`, theo thứ tự câu hỏi mở đầu → khám phá → vì sao → luyện câu mới, có ghi bằng chứng. Test: `tests/e2e/today-path.js`.
- Mọi nhiệm vụ tự động ở bước Khám phá phải do widget tự tích từ thao tác thật. Bộ kiểm: `tests/e2e/grade89.js` với các driver trong `tests/e2e/drivers-*.js`. Lớp 8–9 đã có; lớp 3 và 7 có khi gộp #40 (`--grade=3,7`).

**Điều kiện để áp dụng:**
- Chỉ dùng mô phỏng khi nó dạy đúng ý chính; không thêm cho có.
- Bước dự đoán không chấm điểm. Đoán sai vẫn được thử tiếp.
- Bước giải thích có phản hồi cho lý do sai.
- Câu "tự vận dụng" phải khác mọi tình huống đã thao tác, và được gắn cùng kỹ năng.
- Có driver e2e bấm, kéo hoặc gõ thật để chứng minh bé làm được trên điện thoại.

## 5. Kiểm thử trước và sau khi phát hành

**Trước khi phát hành**, kiểm:
- luồng học trên điện thoại (390 px);
- lưu và phục hồi tiến độ: tải lại giữa bài, mất mạng rồi có mạng lại, máy thứ hai;
- tách hồ sơ: hai bé trên một máy, mỗi bé có PIN riêng;
- các đường dẫn bài học: mọi tệp mà manifest gọi tới đều có.

**Sau khi triển khai**, xác nhận trang đang chạy đúng bản mong đợi và mở được bài thật.

**Đã có:**
- **CI** (`.github/workflows/ci.yml`) chạy trên mọi PR:
  - `npm test` và hai test Python;
  - `tests/e2e/critical.js`: smoke, today, today-path, today-report, mock-exams, family, resilience, path-a11y.
- **Bộ đi hết bài bằng thao tác thật**: `tests/e2e/grade89.js --only=phone --grade=3,7` (#40) và `--grade=8,9`.
- **Sau triển khai**: `node tools/check-deploy.js <địa chỉ> --commit <commit>` cho biết commit nào đang chạy, có thiếu tệp bài nào không, và tệp nào còn là bản cũ. Cách ghi commit trước khi chép, cách quay về bản trước và 10 phút thử tay nằm ở `docs/TRIEN-KHAI.md`.

**Điều kiện để áp dụng:**
- CI xanh trên commit sẽ gộp. Nếu luồng đỏ chỉ trên CI, sửa nguyên nhân, không nới điều kiện kiểm.
- Cụm mới có e2e đi hết bằng thao tác thật trên điện thoại.
- Sau mỗi lần triển khai, chạy `check-deploy.js` và mở một bài thật của cụm mới trên thiết bị thật.

## Hai đường thử từ đầu đến cuối (đề xuất → luyện → ôn → Bố mẹ xem)

Mở app (`python3 -m http.server 8080` trong thư mục repo, rồi vào `http://localhost:8080`), tạo hồ sơ giả.

**Toán 3** (hồ sơ "Be Thu 3", lớp 3):
1. Thẻ "Hôm nay học gì?" mời "Con đang ở đâu?". Làm 6 câu, cố ý sai một câu (ví dụ câu cộng hoặc câu nhân).
2. Kết quả gợi ý kỹ năng của câu vừa sai. Bấm "Luyện ngay" và làm 3 câu; màn hình báo ngày hỏi lại.
3. Muốn ôn ngay, mở Console và chạy `KL.now = () => new Date(Date.now() + 4*864e5); KL.app.route()`. Thẻ sẽ mời hỏi lại bằng câu khác, hoặc ôn trộn.
4. Mở trang Bố mẹ. Mục "Lộ trình Toán 3" của bé ghi kỹ năng đó và lần ôn gần nhất; nút "Mở lượt luyện" mở đúng bé.
5. Tuỳ chọn: bật "Mở sớm đề thi thử", làm đề Toán 3 tháng 3, cố ý sai 2 câu cộng. Kết quả hiện "Phần con sai nhiều nhất" và nút "Luyện phần này".

**Toán 7** (hồ sơ "Be Thu 7", lớp 7): làm như trên. Trong "Con đang ở đâu?", cố ý sai câu đa thức hoặc số hữu tỉ, rồi luyện, ôn (dời ngày như bước 3) và xem mục "Lộ trình Toán 7" trên trang Bố mẹ.

Hai đường này cũng được kiểm tự động: `tests/e2e/today-path.js` và `tests/e2e/today-report.js`, chạy trong CI qua `tests/e2e/critical.js`.
