# Lớp 1 và lớp 2: đề xuất thiết kế (giai đoạn 1, Opus, 05/12/2026)

Trạng thái: **chờ chủ duyệt**. Tài liệu này chưa đổi mã, chưa viết bài. Nhánh `lop1-lop2` tách từ `origin/qoder-noi-dung` (edec423).

Ba giai đoạn:
1. Thiết kế (tài liệu này).
2. Nền tảng: mở lớp 1–9, đọc thành tiếng, chữ to. Một PR nhỏ. Danh sách tệp ở §5.
3. Bài học. Làm sau khi PR lớp 6 của chủ đã merge, rebase xong mới sửa `lessons/manifest.js` và `js/courses.js`.

Các mục **[Chủ quyết]** là chỗ cần chủ chọn trước giai đoạn 2. Tóm tắt các mục này ở §7.

---

## 1. Bé chưa đọc được: học bằng cách nào?

### 1.1 Ba cách

| | A. Giọng máy (Web Speech API, `speechSynthesis`) | B. Ghi âm sẵn (tệp .m4a cho từng câu) | C. Chỉ hình và số, bố mẹ đọc cùng |
|---|---|---|---|
| Bé tự học một mình | Được, nếu máy có giọng tiếng Việt | Được, trên mọi máy | Không. Cần người lớn ngồi cạnh. |
| Chất lượng giọng | Tùy máy. Giọng "Linh" của Apple nghe rõ nhưng hơi máy. | Đều nhau, chọn được giọng tốt nhất | Không có giọng |
| Đọc được mọi chữ (phản hồi khi sai, thẻ ôn, tên nút) | Có, kể cả chữ sinh ra lúc chạy | Chỉ những câu đã ghi âm. Câu do app tự sinh (cổng chống đoán mò, số trong widget) không có tiếng. | Không cần |
| Khi sửa chữ (vòng Gemini sửa tiếng Việt) | Không phải làm gì thêm | Mỗi lần sửa phải ghi âm lại. Dễ lệch giữa chữ và tiếng. | Không phải làm gì thêm |
| Dung lượng repo | 0 | Khoảng 45 KB cho câu 2,7 giây (đã đo bằng `say -v Linh`, AAC). Mỗi bài khoảng 120 câu, 12 bài khoảng 50–65 MB, repo công khai. | 0 |
| Chạy offline, file:// | Có. Đã thử trên Mac. | Có (thẻ `<audio>`) | Có |
| Đọc số và phép tính | Phải đổi "7 + 2 = ?" thành "bảy cộng hai bằng mấy" trước khi đọc (§1.4) | Người ghi âm tự đọc đúng | Không cần |
| Trái luật hiện có | Không | Trái luật "mỗi bài đúng 2 tệp" (SPEC §2), cần thư mục âm thanh | Không |

Loại khỏi danh sách: **giọng đám mây** (Google Cloud TTS, ElevenLabs…). Cách này cần mạng và API key, và mỗi câu phải gửi chữ ra ngoài. App hiện chỉ gọi mạng cho PhET và YouTube (SPEC §7).

### 1.2 Kết quả kiểm giọng vi-VN

**Đã thử thật trên Mac này** (macOS 26.7.3), ngày 05/12/2026:

| Môi trường | Có giọng vi-VN? | Thử đọc một câu |
|---|---|---|
| `say -v '?'` (hệ điều hành) | Có: `Linh  vi_VN` | Đã xuất tệp mẫu (xem dưới) |
| Google Chrome 158 thật (`channel: 'chrome'`), có cửa sổ và không cửa sổ | Có: `Linh`, `vi-VN`, `localService: true` (180 giọng) | Đọc xong câu "Con đếm xem có mấy quả táo?" trong 2,5 giây. Chạy trên `about:blank` và trên `file://`. |
| Chromium 159 (Playwright) | Có: `Linh`, `vi-VN` | Đọc xong, 2,5 giây |
| WebKit 27.2 (Playwright, cùng nhân với Safari) | Có: `Linh`, `vi-VN`, giọng mặc định | Đọc xong, 2,6 giây, trên `file://` |

Script kiểm nằm ở scratchpad, ngoài repo, chạy bằng `playwright` có sẵn trên máy.

Những phần **chưa thử thật**:
- **Ứng dụng Safari trên Mac.** Mới thử nhân WebKit qua Playwright, chưa mở Safari thật.
- **Đọc khi chưa chạm màn hình.** Playwright vẫn đọc được trước khi có cú chạm. Kết quả này không đáng tin, vì Playwright có thể đã tắt luật chặn tự phát âm. Thiết kế vẫn coi như phải có một cú chạm đầu tiên (§1.3).
- **Tai người nghe giọng Linh.** Chưa ai nghe Linh đọc số, dấu thanh và từ cho trẻ có đúng không. Muốn nghe thử trên Mac: `say -v Linh -o ~/Desktop/mau.aiff "Con đếm xem trong hình có mấy quả táo? Bảy cộng hai bằng chín."`, rồi mở tệp `mau.aiff`.

**iPad (dựa vào tài liệu, chưa thử):**
- Theo trang "Languages supported by VoiceOver" và trang tính năng iOS/iPadOS 26 của Apple, iPad có tiếng Việt cho VoiceOver và Spoken Content (Nội dung được đọc).
- Trên iPad, mọi trình duyệt đều chạy nhân Safari, kể cả Chrome.
- Có báo lỗi rằng Safari không đưa hết giọng đã cài vào `getVoices()`. Giọng tải thêm (bản "nâng cao") có khi không hiện, có khi còn làm giọng sẵn có biến mất (Apple Developer Forums thread 723503; ghi chú Readium "SpeechSynthesis in browsers and OSes").
- WebKit bug 223473 ghi rằng iOS luôn cần một cú chạm để `speechSynthesis` phát tiếng. Nhiều nguồn khác nói chỉ cần chạm lần đầu.
- **Kết luận:** nhiều khả năng iPad đọc được, nhưng phải thử trên iPad của nhà.

**Android (chưa thử, tài liệu chưa xác nhận):**
- Chrome trên Android dùng bộ đọc của hệ thống (thường là "Speech Recognition & Synthesis" của Google, có máy Samsung dùng bộ của Samsung).
- Chưa tìm được tài liệu chính thức nói bộ đọc trên máy có sẵn tiếng Việt. Trang Google Cloud TTS nói về dịch vụ đám mây, là sản phẩm khác.
- **Coi như chưa biết.** Phải thử trên máy thật.

### 1.3 Đề xuất: A làm chính, C làm nền, B để dự phòng

**Đề xuất chọn A (giọng máy).** Mọi bài lớp 1–2 vẫn soạn sao cho **ý chính nằm trong hình và số** (C). Nếu máy không có giọng, bố mẹ ngồi cạnh đọc vẫn học được. Chỉ làm B nếu thử iPad hoặc Android thất bại, và khi đó chỉ ghi âm cho máy đó (§1.5).

Lý do:
- A đọc được mọi chữ, kể cả phản hồi sinh ra lúc chạy. Không làm repo nặng thêm.
- Vòng sửa tiếng Việt qua Gemini vẫn chạy như cũ.
- Trên Mac, Chrome và WebKit đã thử thật, đều đọc được.

Cách làm (giai đoạn 2, mô-đun mới `js/speak.js`, API `KL.speak`):
1. **Nút loa** (SVG, vùng bấm ≥ 48 px) đặt cạnh các chữ sau: câu hỏi, từng lựa chọn, phản hồi, mắt xích "Vì sao", chú thích hình, nhiệm vụ khám phá, ý chính, hai mặt thẻ ôn.
   - Ở lớp 1–2, chạm vào một dòng chữ (không phải nút) cũng nghe được dòng đó.
   - Lựa chọn của câu hỏi có loa riêng, vì chạm vào lựa chọn là trả lời.
2. **Tự đọc.**
   - Mặc định bật ở lớp 1, tắt ở lớp 2. Bố mẹ đổi được cho từng bé.
   - Lần chạm đầu tiên trong phiên "mở khoá" tiếng bằng một câu rỗng, âm lượng 0. Đây là cách iOS cần.
   - Sau đó, mỗi khi một câu hỏi hiện ra hay một bước mới mở, app tự đọc đề rồi đọc các lựa chọn.
3. **Chọn giọng.**
   - Ưu tiên giọng có `lang` bắt đầu bằng `vi` (Android có thể ghi `vi_VN`) và `localService: true`.
   - Luôn đặt `utterance.lang = 'vi-VN'`, phòng khi máy bỏ qua `voice`.
   - Tốc độ đọc 0,85 cho lớp 1, 0,95 cho lớp 2. Bố mẹ chỉnh được.
   - Đọc từng câu một, vì câu dài có khi bị cắt giữa chừng. Đọc câu mới thì dừng câu cũ. Chuyển trang thì dừng đọc.
4. **Ngôn ngữ đọc** theo chế độ bé chọn.
   - Chế độ VI và VI+EN: đọc tiếng Việt.
   - Chế độ EN: đọc tiếng Anh. Mac có nhiều giọng tiếng Anh.
   - Ở VI+EN không đọc cả hai, vì quá dài với bé 6 tuổi.
5. **Trang Bố mẹ, mục "Giọng đọc"**: cho biết máy có giọng tiếng Việt không (tên giọng), có nút "Thử giọng", thanh tốc độ và công tắc tự đọc cho từng bé.
   - Máy không có giọng thì hiện hướng dẫn cài.
   - Hướng dẫn cho iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt.
   - Hướng dẫn cho Android: cài đặt "Chuyển văn bản thành giọng nói", tải dữ liệu tiếng Việt. Câu chữ hướng dẫn Android viết sau khi thử máy thật.
6. **Không có giọng thì app vẫn chạy.** Nút loa mờ đi, có chú thích "Nhờ bố mẹ đọc giúp". Bài vẫn học được nhờ hình.

**Việc đầu tiên của giai đoạn 2**, trước mọi việc khác: làm xong mục "Giọng đọc" ở trang Bố mẹ. Chủ mở app trên iPad (và Android nếu có), bấm "Thử giọng", rồi gửi lại tên giọng hiện ra và nhận xét nghe có rõ không. Có kết quả này mới viết bài ở giai đoạn 3.

### 1.4 Đổi số và kí hiệu thành lời đọc

Không đổi gì thì giọng máy có thể đọc sai "7 + 2 = ?", "8 > 5" hay "**đậm**". `KL.speak.textFor(bi, lang)` đổi chữ trước khi đọc:
- Kí hiệu:
  - `+` đọc là "cộng" / "plus"; `−` hoặc `-` giữa hai số đọc là "trừ" / "minus".
  - `=` đọc là "bằng" / "equals"; `= ?` ở cuối câu đọc là "bằng mấy?" / "equals what?".
  - `>` đọc là "lớn hơn" / "is greater than"; `<` đọc là "bé hơn" / "is less than".
  - Bỏ `**` và `*`; `\n` đọc thành chỗ ngắt.
- Đơn vị: `kg` đọc là "ki-lô-gam", `l` đứng sau số đọc là "lít", `cm` đọc là "xăng-ti-mét".
- Câu cần đọc khác chữ hiện trên màn hình thì dùng trường `say` tuỳ chọn, đặt cạnh `vi`/`en`: `{ vi: '8 > 5', en: '8 > 5', say: { vi: 'Tám lớn hơn năm', en: 'Eight is greater than five' } }`. Validator cho phép `say` và kiểm `say` song ngữ đủ.
- Test: `tests/early-grades.test.js` (cách đổi), `tests/visual-first.test.js` (mọi chuỗi của bài lớp 1–2, sau khi đổi, không còn kí hiệu nào ngoài chữ, số và dấu câu thường).

### 1.5 Dự phòng (chỉ làm khi thử iPad/Android thất bại)

Viết `tools/speak-build.js`: dùng `say -v Linh` trên Mac xuất các câu tiếng Việt của bài lớp 1–2 thành .m4a. `KL.speak` dùng tệp này khi máy không có giọng vi.
- Vì phải tạo lại tệp sau mỗi vòng sửa chữ, dự phòng này cần chủ duyệt riêng.
- Câu sinh ra lúc chạy vẫn không có tiếng.

### 1.6 Chống đoán mò ở lớp 1–2

Bộ chống đoán mò (SPEC §12) đang tính "thời gian đọc" theo số ký tự và bắt bé **đọc** 2–3 lí do ở cổng hiểu lỗi. Với bé chưa biết đọc, cách này không hợp. Đề xuất cho lớp 1–2 (hàm `KL.isEarly(grade)`, là `grade ≤ 2`):

| Quy tắc hiện nay | Lớp 1–2 |
|---|---|
| Thời gian đọc phản hồi: 38 ms/ký tự | Chờ máy đọc xong phản hồi rồi cộng thêm 1 giây. Không có giọng thì giữ cách tính theo ký tự. |
| Bấm bừa: nhanh hơn 13 ms/ký tự kể từ lúc câu hỏi hiện ra | Bắt đầu đếm giờ khi máy đọc xong đề và các lựa chọn. Bấm trước khi nghe hết thì coi là bấm bừa (nhắc nhẹ bằng tiếng). |
| Cổng hiểu lỗi: chọn đúng lí do bằng chữ | **Lớp 1:** bỏ cổng chữ. Bé phải nghe hết lời giải thích (tự đọc) rồi mới thử lại. **Lớp 2:** giữ cổng, mỗi lí do có loa. |
| Tầng "con chắc đến mức nào?" (3 chữ) | 3 khuôn mặt vẽ SVG (cười, phân vân, lắc đầu) có loa |
| Chấm thẻ ôn: Quên / Khó / Nhớ / Dễ | 2 nút có hình: "Chưa nhớ" (Again) và "Nhớ rồi" (Good) |
| Ô tự giải thích có AI (gõ chữ) | Ẩn |

Vẫn giữ: chọn sai thì khoá câu, và chỉ lần trả lời đầu tiên tính điểm.

**Đã làm đúng như bảng trên (06/12/2026, sau bản rà PR #28):**
- Thời gian chờ sau khi sai: nút "Thử lại" (lớp 1) hay cổng (lớp 2) chỉ mở khi đã hết thời gian đọc tính theo ký tự **và** máy đã đọc xong lời giải thích. Tắt tiếng hoặc thiếu giọng thì chỉ chờ phần thời gian.
- Bấm bừa: tính từ lúc máy **đọc xong** đề và các lựa chọn, ngưỡng 1,2 giây. Bấm khi máy còn đang đọc đề thì không được chấm. App nói "Con nghe hết câu hỏi rồi hãy chọn nhé", rồi đọc lại câu hỏi. Tắt tiếng hoặc thiếu giọng thì đếm 1,2 giây từ lúc câu hiện ra.
- Cổng hiểu lỗi: **lớp 1 bỏ cổng**. **Lớp 2 giữ cổng**: lời giải thích được đọc to, đề cổng và từng lí do có nút loa.
- Tầng "con chắc đến mức nào?": lớp 1–2 **chưa dùng** (bỏ hẳn, chưa vẽ ba khuôn mặt).

---

## 2. Mức chữ và cỡ chữ cho lớp 1–2

Hiện nay mức chữ thấp nhất là của lớp 3 (`tests/visual-first.test.js`: `YOUNG`; SPEC §21). Đề xuất thêm hai mức thấp hơn. Lớp 1 chặt nhất, vì đầu năm bé chưa đọc. Chữ trên màn hình chủ yếu để bố mẹ đọc và để bé quen mặt chữ. Lời thật sự đến tai bé là giọng đọc.

### 2.1 Số từ tiếng Việt tối đa

| Chỗ | Lớp 1 | Lớp 2 | Lớp 3 (hiện có) |
|---|---|---|---|
| Mắt xích `chain` (bước 3) | 8 | 10 | 14 |
| Khối `text` | 12 | 15 | 20 |
| `callout` | 20 | 24 | 32 |
| Đề `check` | 12 | 15 | 22 |
| Ý chính `keyPoints` (3–6 thẻ hình) | 5 | 6 | 8 |
| **Mới:** đề câu hỏi bước 1, 5, 6 | 12 | 15 | (chưa kiểm) |
| **Mới:** lựa chọn (`option.text`) | 4, ưu tiên có hình | 6 | (chưa kiểm) |
| **Mới:** phản hồi, `explain` (được đọc to) | 20 | 25 | (chưa kiểm) |
| Tổng số khối bước 3 | ≤ 10 | ≤ 12 | ≤ 14 |

Giai đoạn 2 thêm hai cột `G1`, `G2` vào `tests/visual-first.test.js`, kiểm cả ba mục mới cho lớp 1–2. Thêm cùng giới hạn vào `tools/vi-roundtrip.js`, để Gemini không viết dài quá.

### 2.2 Độ dài một bài

Bé 6–7 tuổi tập trung được khoảng 10–15 phút. Một bài lớp 1–2 nhắm khoảng 12 phút, ở mức thấp nhất validator cho phép:
- bước 3: 3–6 khối;
- bước 5: 4 câu (vẫn có 1 câu `find-error` và 1 câu `what-if`, như validator yêu cầu);
- bước 6: 2 câu;
- bước 7: 5 thẻ.

Tiến độ được lưu theo bước, nên bé học hai buổi cho xong một bài cũng được.

### 2.3 Cỡ chữ

| | Lớp 1–2 (đề xuất) | Lớp 3–5 (hiện có) |
|---|---|---|
| Chữ gốc trang (`html`) | 22 px (điện thoại 20 px) | 20 px (điện thoại 18 px) |
| Chữ tiếng Việt trong hình, khung 400 | ≥ 26, tuyệt đối ≥ 22 | ≥ 22, tuyệt đối ≥ 18 |
| Số to trong hình (số đếm, kết quả) | ≥ 34 | (không quy định) |
| Chữ trong hình đo trên khổ điện thoại 390 px (e2e) | ≥ 18 px | ≥ 14 px |
| Nút bấm, lựa chọn | cao ≥ 56 px | ≥ 44 px |
| Khoảng dòng | 1,55, để dấu thanh chồng (ể, ỗ, ặ) không chạm dòng trên | mặc định |

Thêm:
- Không viết chữ IN HOA, vì sách lớp 1 dạy chữ in thường trước.
- Mỗi màn hình tối đa khoảng 3 dòng chữ, phần còn lại là hình.
- Lựa chọn trong câu hỏi xếp thành **lưới thẻ hình** (2 cột trên điện thoại). Mỗi thẻ có một hình nhỏ (`viewBox="0 0 160 120"`), một nhãn ngắn và một nút loa.
- Phần "Từ mới" ẩn hẳn ở lớp 1, gập lại ở lớp 2. Validator vẫn đòi 3–12 thuật ngữ, nên vẫn soạn đủ.
- **[Chủ quyết]** Font: font hệ thống hiện dùng chữ "a" hai tầng, khác chữ "a" một tầng bé học ở lớp 1. Có thể đóng gói font Andika (SIL, giấy phép OFL, làm cho trẻ mới đọc, có tiếng Việt) vào `vendor/`. Phải kiểm dung lượng tệp và độ đủ dấu tiếng Việt trước. App hiện có luật "không tải font", nên chỉ làm nếu chủ đồng ý. Đề xuất mặc định: **chưa làm**, giữ font hệ thống.

### 2.4 Ngôn ngữ mặc định

**[Chủ quyết]** Đề xuất lớp 1–2 mặc định chế độ **VI**. Bé vẫn đổi được sang VI+EN hay EN.
- Lý do: bé chưa đọc tiếng Việt, hai dòng chữ chỉ làm rối mắt. Song ngữ vẫn còn qua chế độ EN, và tiếng Anh vẫn được viết đủ.
- Lớp 3–9 giữ mặc định VI+EN như hiện nay.
- Nếu chủ đồng ý, phải sửa test "bilingual stays the default" để chỉ áp dụng từ lớp 3.
- Tiếng Anh cho lớp 1–2 viết ở mức A1: câu ngắn, từ cơ bản.

---

## 3. Danh sách bài đợt đầu

### 3.1 Đề xuất làm thử trước 2 bài

**Đề xuất:** làm thử `m1-numbers-10` và `s1-senses` trước. Cả hai đều cho lớp 1, là trường hợp khó nhất: bé chưa biết đọc, cần đọc to, câu trả lời là hình.
- Bé học thử 1–2 buổi trên iPad.
- Chủ xem bé có tự đi hết 7 bước không, và giọng đọc có ổn không.
- Sau đó mới làm 10 bài còn lại, sửa thiết kế nếu cần.

Nếu chủ muốn làm cả 12 bài một lượt thì danh sách dưới đây đã đủ.

### 3.2 Quy ước chung

- Id theo mẫu cũ: `m1-` Toán 1, `s1-` TNXH 1, `m2-` Toán 2, `s2-` TNXH 2. Môn `math` và `science` (Tự nhiên và Xã hội), như lớp 3.
- Khoá học ở giai đoạn 3: `toan1`, `tnxh1`, `toan2`, `tnxh2` trong `js/courses.js`.
- Tên chương lấy theo chủ đề của chương trình. Tên bài và số bài theo SGK Kết nối tri thức **phải kiểm khi có sách** (§4). Chỗ ghi *(cần kiểm)* là chưa đối chiếu với sách.
- Mỗi bài có một widget offline, tách `model` thuần để test. Mỗi hình có test đếm số (như `tests/m3-mul-div.test.js`).
- Bài làm được bằng cách **chạm**: kéo thả luôn có cách chạm-rồi-chạm thay thế.
- Câu trả lời số ở lớp 1–2 dùng **bàn phím số trên màn hình** (nút 0–9 to), không bật bàn phím của máy. Cần sửa câu hỏi `numeric` trong `js/components.js`.
- Không emoji. Hình con vật, đồ vật đều tự vẽ SVG.

### 3.3 Toán 1 (4 bài)

#### `m1-numbers-10` · Đếm đến 10 / Counting to 10 *(làm thử)*
- **Tham chiếu:** Toán 1, chủ đề "Các số từ 0 đến 10" *(cần kiểm tên, số bài)*.
- **Tiền đề:** không có.
- **Ý chính:**
  - Mỗi vật đếm đúng một lần. Số cuối cùng đọc lên là số vật.
  - Xếp lại, đổi chỗ, đếm từ đầu nào cũng ra cùng một số.
  - 0 là không có vật nào.
  - 10 là đầy khung mười ô.
  - Nhận mặt và viết các chữ số 0–10.
- **Ngộ nhận:**
  - Đếm sót, hoặc đếm một vật hai lần.
  - Xếp lại thì số vật thay đổi.
  - Trả lời "con thứ năm" khi được hỏi "có mấy con?" (lẫn số thứ tự với số lượng).
  - "0 không phải là số."
  - Nhầm 6 với 9.
- **Hình:**
  - 7 quả táo xếp một hàng, rồi xếp thành vòng: vẫn 7.
  - Khung mười ô có 8 chấm.
  - Đĩa trống ghi 0.
  - Bàn tay giơ 5 ngón và 2 ngón.
  - Số 6 và số 9 có gạch chân để phân biệt.
- **Widget `m1-numbers-10/tap-count`:**
  - Bé chạm từng vật. Vật được chạm hiện số nhỏ, máy đọc "một, hai, ba…".
  - Chạm lại vật đã đếm thì vật lắc nhẹ, máy nói "đếm rồi".
  - Nút "xếp lại" xáo chỗ các vật, số vật không đổi.
  - Chế độ khung mười ô: thêm hoặc bớt chấm, hiện chữ số to.
  - `model`: `tenFrame(n)`, `layout(n, seed)` (có seed), `countMarks(marks)`, `wordVi(n)`, `wordEn(n)`.

#### `m1-compare` · Nhiều hơn, ít hơn, bằng nhau / More, fewer, the same
- **Tham chiếu:** Toán 1, chủ đề "Các số từ 0 đến 10": nhiều hơn, ít hơn, bằng nhau; so sánh số; dấu >, <, = *(cần kiểm)*.
- **Tiền đề:** `m1-numbers-10`.
- **Ý chính:**
  - Nối từng cặp một. Bên nào còn thừa là bên nhiều hơn.
  - Số lớn hơn ứng với nhiều vật hơn.
  - Dấu > và < "mở miệng" về phía số lớn.
  - Trên tia số, số bên phải lớn hơn.
- **Ngộ nhận:**
  - Hàng dàn dài hơn là nhiều hơn.
  - Vật to hơn thì nhiều hơn (3 con voi so với 5 con kiến).
  - Viết ngược dấu > và <.
  - "5 > 3 và 3 > 5 cũng như nhau."
- **Hình:**
  - 5 cốc và 4 thìa nối dây, thừa 1 cốc.
  - 6 kẹo dàn rộng và 6 kẹo dồn sát, nối dây vừa đủ.
  - 3 voi và 5 kiến.
  - Tia số 0–10.
- **Widget `m1-compare/match`:**
  - Hai hàng vật (mỗi hàng ≤ 10). Có nút "dàn ra / dồn lại" để thấy độ dài hàng không quyết định nhiều ít.
  - Bé chạm "nối" từng cặp. Vật thừa sáng lên.
  - Cuối cùng bé chọn >, < hay = bằng nút to.
  - `model`: `compare(a, b)`, `pairUp(a, b)` trả về `{ pairs, leftover, side }`, `layout(n, spread)`.

#### `m1-part-whole` · Mấy và mấy: tách và gộp / Number bonds
- **Tham chiếu:** Toán 1, chủ đề "Các số từ 0 đến 10" ("Mấy và mấy") *(cần kiểm)*.
- **Tiền đề:** `m1-numbers-10`.
- **Ý chính:**
  - Một số tách được thành hai phần theo nhiều cách (7 gồm 5 và 2, 4 và 3…).
  - Gộp hai phần lại thì được số ban đầu. Đổi chỗ hai phần vẫn vậy.
  - Các cặp làm thành 10 ("bạn của 10").
- **Ngộ nhận:**
  - "Chỉ có một cách tách."
  - "Tách ra thì bị mất bớt."
  - "0 không làm được một phần."
- **Hình:**
  - 7 bông hoa hai màu.
  - Sơ đồ tách–gộp: số ở trên, hai phần ở dưới.
  - Hai bàn tay, gập 3 ngón.
  - Dây 10 hạt chia hai.
- **Widget `m1-part-whole/split`:**
  - Dây n hạt (bé chọn n từ 2 đến 10). Bé chạm để chuyển hạt sang bên phải.
  - Máy đọc và hiện "7 gồm 4 và 3". Danh sách các cách đã tìm hiện bên cạnh. Tìm đủ thì tự tick nhiệm vụ.
  - `model`: `splits(n)`, `isSplit(n, a, b)`, `bondsOf(n)`.

#### `m1-add-sub-10` · Cộng, trừ trong phạm vi 10 / Adding and subtracting within 10
- **Tham chiếu:** Toán 1, chủ đề "Phép cộng, phép trừ trong phạm vi 10" *(cần kiểm)*.
- **Tiền đề:** `m1-part-whole`.
- **Ý chính:**
  - Cộng là gộp lại hoặc thêm vào. Trừ là bớt đi.
  - Đếm tiếp từ số lớn.
  - 3 + 4 = 4 + 3.
  - Từ 3, 4 và 7 có bốn phép tính: 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3.
  - Cộng với 0, trừ đi 0.
- **Ngộ nhận:**
  - Phép trừ cũng đổi chỗ được ("3 − 5 = 2").
  - Khi đếm tiếp lại đếm cả số đầu (5 + 3: "năm, sáu, bảy" ra 7).
  - Dấu = nghĩa là "ra kết quả", nên thấy "7 = 3 + 4" là sai.
  - "Cộng thì luôn lớn hơn" (quên cộng 0).
- **Hình:**
  - 3 con vịt và 4 con vịt bơi tới.
  - 7 quả bóng bay, bay mất 2.
  - Ếch nhảy trên tia số.
  - Tam giác "gia đình phép tính" 3, 4, 7.
- **Widget `m1-add-sub-10/number-line`:**
  - Con ếch trên tia số 0–10. Bé chọn phép tính bằng nút, ếch nhảy từng bước, máy đọc từng số.
  - Có chế độ khung mười ô.
  - Phép trừ ra số âm thì widget từ chối và giải thích bằng hình: không đủ vật để bớt.
  - `model`: `add(a, b)`, `sub(a, b)` (trả về null nếu âm), `hops(start, delta)`, `factFamily(a, b)`.

### 3.4 Toán 2 (4 bài)

#### `m2-add-sub-20` · Cộng, trừ qua 10 / Adding and subtracting across 10
- **Tham chiếu:** Toán 2, chủ đề "Phép cộng, phép trừ trong phạm vi 20" *(cần kiểm)*.
- **Tiền đề:** không có (liên quan `m1-add-sub-10`, nhưng khác lớp nên chỉ ghi `related`).
- **Ý chính:**
  - Làm tròn 10: 8 + 5 = 8 + 2 + 3 = 13.
  - Trừ qua 10: 13 − 5 = 13 − 3 − 2 = 8.
  - Các số 11–19 là 1 chục và mấy đơn vị.
- **Ngộ nhận:**
  - 8 + 5 = 12 (đếm tiếp sai).
  - Viết 13 thành "103".
  - Tách sai, ví dụ cho "5 gồm 2 và 2".
  - 13 − 5 = 12 (ở hàng đơn vị lấy 5 − 3).
- **Hình:**
  - Hai khung mười ô: 8 chấm đỏ, 5 chấm xanh. Chuyển 2 chấm sang cho đủ 10.
  - 1 thanh chục và 3 khối đơn vị.
  - Tia số nhảy tới 10 rồi nhảy tiếp.
- **Widget `m2-add-sub-20/ten-frames`:**
  - Hai khung mười ô. Bé bấm "lấp đủ 10" để chuyển từng chấm. Phép tách hiện ra và được đọc to.
  - `model`: `makeTen(a, b)` trả về `{ fill, rest, sum }`, `subThroughTen(a, b)`, `tensOnes(n)`.

#### `m2-more-less` · Bài toán nhiều hơn, ít hơn / More-than and fewer-than problems
- **Tham chiếu:** Toán 2, bài toán về nhiều hơn, ít hơn một số đơn vị *(cần kiểm vị trí trong sách)*.
- **Tiền đề:** `m2-add-sub-20`.
- **Ý chính:**
  - Vẽ hai thanh trước rồi mới chọn phép tính.
  - "Nhiều hơn 3" thì thanh dài thêm 3, làm phép cộng.
  - "Ít hơn 3" thì làm phép trừ.
  - "Nhiều hơn bao nhiêu?" là so sánh, làm phép trừ.
- **Ngộ nhận:**
  - Thấy chữ "nhiều hơn" là cộng. Ví dụ "An có 9 viên bi, nhiều hơn Bình 3 viên. Bình có mấy viên?" phải làm phép trừ.
  - "Hỏi bao nhiêu thì cộng."
- **Hình:**
  - Hai hàng kẹo của An và Bình xếp thẳng cột, phần thừa tô màu.
  - Sơ đồ hai đoạn thẳng có ngoặc "3".
- **Widget `m2-more-less/bars`:**
  - Hai thanh khối, bé chỉnh số của mỗi bạn bằng nút. Phần chênh lệch có ngoặc và số.
  - Chế độ đề bài: máy đọc đề. Bé dựng hai thanh cho khớp đề, rồi chọn + hay −.
  - `model`: `diff(a, b)`, `solve({ known, relation: 'more'|'less', amount, ask })`, `opFor(problem)`.

#### `m2-add-sub-100` · Cộng, trừ có nhớ trong phạm vi 100 / Adding and subtracting with regrouping to 100
- **Tham chiếu:** Toán 2, chủ đề "Phép cộng, phép trừ (có nhớ) trong phạm vi 100" *(cần kiểm)*.
- **Tiền đề:** `m2-add-sub-20`.
- **Ý chính:**
  - Số có hàng chục và hàng đơn vị.
  - Đặt tính thẳng cột.
  - Khi cộng, 10 đơn vị đổi thành 1 chục ("nhớ 1").
  - Khi trừ mà hàng đơn vị không đủ, đổi 1 chục thành 10 đơn vị.
- **Ngộ nhận:**
  - Quên nhớ (38 + 25 = 53).
  - Đặt lệch cột (38 + 5 mà viết 5 dưới số 3).
  - Lấy số lớn trừ số bé ở hàng đơn vị (52 − 17 = 45).
  - Cộng số nhớ vào hàng đơn vị.
- **Hình:**
  - Thanh chục và khối đơn vị.
  - 13 khối gom thành 1 thanh và 3 khối.
  - Phép tính cột có số nhớ nhỏ.
- **Widget `m2-add-sub-100/blocks`:**
  - Bảng hai cột chục / đơn vị.
  - Khi hàng đơn vị có từ 10 khối, nút "đổi 10 khối lấy 1 thanh" sáng lên. Khi trừ thì có nút "đổi 1 thanh lấy 10 khối".
  - `model`: `toBlocks(n)`, `addColumns(a, b)` trả về `{ ones, carry, tens, sum }`, `subColumns(a, b)` trả về `{ borrow, ones, tens, diff }`.

#### `m2-kg-litre` · Ki-lô-gam và lít / Kilograms and litres
- **Tham chiếu:** Toán 2, chủ đề "Làm quen với khối lượng, dung tích" *(cần kiểm)*.
- **Tiền đề:** không có.
- **Ý chính:**
  - Dùng cân đĩa: bên nặng hơn thì đĩa hạ xuống, bằng nhau thì cân thăng bằng.
  - Ki-lô-gam (kg) và quả cân 1 kg, 2 kg, 5 kg.
  - Lít (l): ca 1 lít, rót nước để đo.
- **Ngộ nhận:**
  - Vật to hơn thì nặng hơn (quả bóng to và quả cam).
  - Chai cao hơn thì chứa nhiều nước hơn.
  - "1 kg bông nhẹ hơn 1 kg sắt."
- **Hình:**
  - Cân đĩa lệch về bên nặng, góc nghiêng đúng chiều.
  - 1 kg bông và 1 kg sắt, cân thăng bằng.
  - 3 ca 1 lít rót vào xô.
  - Chai cao và chai thấp chứa bằng nhau.
- **Widget `m2-kg-litre/balance`:**
  - Bé đặt đồ vật lên một đĩa, quả cân lên đĩa kia. Cân nghiêng theo bên nặng hơn, thăng bằng khi bằng nhau.
  - Chế độ lít: rót từng ca vào bình.
  - Khối lượng của đồ vật trong widget là số minh hoạ, có ghi rõ trong bài.
  - `model`: `tilt(left, right)` trả về −1, 0 hoặc 1 kèm góc có giới hạn, `total(weights)`, `pour(cups, capacity)`.

### 3.5 TNXH 1 (2 bài)

Nguồn ý tưởng: CK-12 *1st Grade for Utah SEEd* (giấy phép CC BY-NC, lấy ý, không chép). Chủ đề theo TNXH 1 Việt Nam. Hai bài lớp 3 có liên quan: `s3-day-night` (vì sao có ngày và đêm) và `s3-animal-parts`. Bài lớp 1 dừng ở **quan sát**, phần "vì sao" để lại cho lớp 3.

#### `s1-senses` · Năm giác quan / Our five senses *(làm thử)*
- **Tham chiếu:** TNXH 1, chủ đề "Con người và sức khoẻ" (các giác quan) *(cần kiểm tên bài)*.
- **Nguồn CK-12 lớp 1:** 1.3.1 Sound Vibrations (trang PDF 106: vật rung thì phát ra âm thanh) và 1.3.2 Effects of Light (trang PDF 115: phải có ánh sáng chiếu vào thì mới thấy vật).
- **Ý chính:**
  - Mắt để nhìn, tai để nghe, mũi để ngửi, lưỡi để nếm, da để cảm nhận nóng, lạnh, đau, mềm, cứng.
  - Phải có ánh sáng thì mắt mới thấy vật.
  - Âm thanh đến từ vật đang rung.
  - Giữ an toàn cho các giác quan.
- **Ngộ nhận:**
  - "Trong phòng tối hẳn, cố nhìn vẫn thấy."
  - "Nếm thử đồ lạ để biết nó là gì."
  - "Âm thanh phát ra mà không có gì động đậy."
  - "Ngạt mũi vẫn ngửi rõ."
- **Hình:**
  - Khuôn mặt và bàn tay, năm mũi tên chỉ năm giác quan.
  - Hộp kín tối không thấy quả bóng, mở đèn thì thấy.
  - Mặt trống rung, hạt gạo nảy lên.
- **An toàn (khối `warning`):**
  - Không nhìn thẳng vào Mặt Trời.
  - Không nhét vật vào tai hay mũi.
  - Không nếm đồ lạ.
  - Tránh tiếng quá to.
- **Widget `s1-senses/dark-room`:**
  - Căn phòng có công tắc đèn và đèn pin. Tắt đèn thì đồ vật biến mất, chỉ còn màu đen. Đèn pin chiếu chỗ nào thì thấy chỗ đó.
  - Thêm cái trống: gõ mạnh thì hạt gạo nảy cao.
  - `model`: `visible(objects, lightOn, torch)` (hình nón chiếu tính bằng góc), `bounce(strength)`.

#### `s1-sky` · Bầu trời ban ngày và ban đêm / The sky by day and by night
- **Tham chiếu:** TNXH 1, chủ đề "Trái Đất và bầu trời" *(cần kiểm tên bài)*.
- **Nguồn CK-12 lớp 1:** 1.1.1 Movement (trang PDF 14: chụp Mặt Trời nhiều lần buổi sáng, thấy Mặt Trời như đang di chuyển trên trời) và 1.1.3 Daylight Patterns.
- **Ý chính:**
  - Buổi sáng Mặt Trời mọc ở phía đông, buổi trưa lên cao, buổi chiều lặn ở phía tây.
  - Bóng của em dài vào buổi sáng, ngắn vào buổi trưa.
  - Ban đêm thấy Mặt Trăng và sao.
  - Có ngày nhìn thấy Mặt Trăng cả ban ngày.
- **Ngộ nhận:**
  - "Mặt Trăng chỉ có ban đêm."
  - "Ban ngày sao biến mất." (Sao vẫn ở đó, nhưng Mặt Trời sáng quá nên không thấy.)
  - "Mặt Trời đứng yên một chỗ cả ngày."
- **Hình:**
  - Ba tranh sáng, trưa, chiều: Mặt Trời ở vị trí khác nhau, bóng cây dài, ngắn, dài. Góc tính bằng `onCircle`, không vẽ ước chừng.
  - Bầu trời đêm có trăng và sao.
  - Trăng mờ trên trời xanh.
- **An toàn (`warning`):** không nhìn thẳng vào Mặt Trời.
- **Mô hình đơn giản hoá (`model`):**
  - Đường đi của Mặt Trời vẽ thành nửa vòng tròn.
  - Thực tế đường đi và độ cao Mặt Trời thay đổi theo mùa và theo nơi ở.
- **Widget `s1-sky/day-slider`:**
  - Thanh trượt giờ từ 6 giờ đến 24 giờ. Mặt Trời đi theo cung từ đông sang tây, bóng cây quay và đổi độ dài.
  - Sau khi Mặt Trời lặn, trời tối và sao hiện ra.
  - `model`: `sunPos(hour)`, `shadowLength(hour, height)`, `isNight(hour)`.

### 3.6 TNXH 2 (2 bài: `s2-habitats`, `s2-seasons`)

Nguồn ý tưởng: CK-12 *2nd Grade for Utah SEEd*.

#### `s2-habitats` · Cây và con vật sống ở đâu? / Where do plants and animals live?
- **Tham chiếu:** TNXH 2, chủ đề "Thực vật và động vật" (môi trường sống) *(cần kiểm tên bài)*.
- **Nguồn CK-12 lớp 2:** 2.2.1 Different Habitats (trang PDF 47–48) và 2.2.2 Structure and Function (trang PDF 58).
- **Ý chính:**
  - Có nơi sống trên cạn và nơi sống dưới nước.
  - Nơi sống cho con vật và cây thức ăn, nước, chỗ ở.
  - Cơ thể con vật hợp với nơi nó sống: cá có vây và mang, vịt có màng chân.
  - Có con vật sống được cả trên cạn lẫn dưới nước, như ếch.
  - Cần giữ gìn nơi sống của cây và con vật.
- **Ngộ nhận:**
  - "Con gì sống dưới nước cũng là cá" (tôm, cua, rùa không phải cá).
  - "Cây chỉ sống trên cạn" (sen, bèo sống dưới nước).
  - "Có thức ăn thì sống ở đâu cũng được" (cá lên cạn).
- **Hình:**
  - Tranh chia đôi trên cạn / dưới nước, mỗi con vật đặt đúng chỗ.
  - Chân vịt có màng cạnh chân gà.
  - Cá có vây.
  - Ếch ở bờ ao.
- **Widget `s2-habitats/sort`:**
  - Bé chạm một con vật hay cây, rồi chạm vào ô "trên cạn", "dưới nước" hoặc "cả hai".
  - Đặt đúng thì phóng to bộ phận giúp nó sống ở đó.
  - `model`: `habitatOf(id)`, `check(id, zone)`, `reasonOf(id)`.

#### `s2-floods-landslides` · Mưa lớn, lũ và sạt lở đất / Heavy rain, floods and landslides
- **Tham chiếu:** TNXH 2, chủ đề "Trái Đất và bầu trời" (một số thiên tai) *(cần kiểm tên bài và những thiên tai sách nêu)*.
- **Nguồn CK-12 lớp 2:** 2.1.2 Slow and Fast Changes (trang PDF 27–35: đất ngấm quá nhiều nước, hoặc không đủ cây giữ đất, thì dễ sạt lở) và 2.1.3 Prevention (trang PDF 37).
- **Ý chính:**
  - Mưa lớn trên núi làm nước chảy xuống sông. Sông dâng lên thành lũ, có khi lũ về làng ở xa chỗ mưa.
  - Rễ cây giữ đất. Đồi trọc dễ sạt lở hơn.
  - Có lũ thì làm theo người lớn và theo thông báo.
- **Ngộ nhận:**
  - "Nước lũ nông thì lội qua được." (Nước chảy xiết làm ngã.)
  - "Đồi có cây hay không cây đều sạt như nhau."
  - "Chỗ mình không mưa thì không có lũ."
- **Hình:**
  - Hai sườn đồi: một đồi có cây và rễ giữ đất, một đồi trọc bị sạt.
  - Mưa trên núi, nước theo sông về làng.
  - Người lớn dắt em lên chỗ cao.
- **An toàn (`warning`):**
  - Tránh xa sông suối khi có lũ.
  - Không lội qua chỗ nước chảy.
  - Nghe theo người lớn và loa thông báo.
  - Chỉ ở mức lời khuyên chung, không nêu chi tiết cứu hộ.
- **Mô hình đơn giản hoá (`model`):** ngưỡng sạt lở trong widget là số minh hoạ.
- **Widget `s2-floods-landslides/hill`:**
  - Thanh trượt lượng mưa, nút "trồng cây" / "chặt cây".
  - Đồi trọc gặp mưa lớn thì đất trôi. Đồi có cây thì đất được giữ lại.
  - `model`: `slide(rain, trees)` trả về `{ slides, amount }`, tăng theo mưa và giảm theo cây.

**Chủ đã chọn (06/12/2026):** làm `s2-seasons` thay cho `s2-floods-landslides`. Bài lũ giữ thiết kế ở trên để làm sau nếu cần.

#### `s2-seasons` · Các mùa trong năm / Seasons of the year
- **Tham chiếu:** TNXH 2, chủ đề "Trái Đất và bầu trời" *(cần kiểm SGK có bài này không, tên và số bài)*.
- **Nguồn CK-12 lớp 1:** 1.1.2 Time of Year (chỉ lấy ý).
- **Ý chính:**
  - Một năm có các mùa. Mỗi mùa có thời tiết khác nhau.
  - Miền Bắc có bốn mùa xuân, hạ, thu, đông. Miền Nam có hai mùa là mùa mưa và mùa khô.
  - Cách ăn mặc và hoạt động thay đổi theo mùa.
- **Ngộ nhận:**
  - "Cả nước Việt Nam đều có bốn mùa giống nhau."
  - "Mùa đông ở đâu cũng có tuyết." (Mùa đông miền Bắc lạnh, hầu như không có tuyết.)
  - "Mùa nào mặc quần áo giống nhau cũng được."
- **Hình:** bản đồ Việt Nam đơn giản chia miền Bắc, miền Nam; bốn ô cảnh xuân, hạ, thu, đông; hai ô mùa mưa, mùa khô; quần áo theo mùa.
- **Widget `s2-seasons/wardrobe`:**
  - Nút chọn miền (Miền Bắc / Miền Nam), nút chọn mùa của miền đó. Cảnh trời và cây đổi theo mùa.
  - Bé chạm một món đồ (áo khoác ấm, áo thun mát, áo mưa) để mặc cho bạn nhỏ. Đúng thì khen, sai thì nhắc nhẹ.
  - `model`: `seasonsOf(region)`, `weatherOf(region, season)`, `fits(region, season, clothes)`.
- **Bản nháp nội dung:** Gemini soạn từ prompt trong thư mục `Gemini sua tieng Viet/tnxh-lop1-2/` (ngoài repo), Claude kiểm và dựng bài. Ba bài `s1-sky`, `s2-habitats`, `s2-seasons` làm cùng đợt.

### 3.7 Đồ thị bài (cho giai đoạn 3)

```
m1-numbers-10 ─┬─> m1-compare
               └─> m1-part-whole ──> m1-add-sub-10
m2-add-sub-20 ─┬─> m2-more-less
               └─> m2-add-sub-100
m2-kg-litre    s1-senses    s1-sky    s2-habitats    s2-seasons   (không có tiền đề)
```

Liên quan khác lớp (`related`, không khoá):
- `m1-add-sub-10` với `m2-add-sub-20`
- `s1-sky` với `s3-day-night`
- `s2-habitats` với `s3-animal-parts`
- `m2-add-sub-100` với `m3-ops-10000`

---

## 4. Nguồn kiến thức và SGK cần chủ tải

Trên máy chưa có SGK Việt Nam lớp 1–2. `Book Source/` hiện chỉ có SGK lớp 6–9 và sách CK-12 tiếng Anh.

**Đề nghị chủ tải** (bộ Kết nối tri thức với cuộc sống, bản PDF, đặt vào `Kid learning/Book Source/` cùng kiểu tên đang có):
1. `01-sgk-toan-1-tap-mot.pdf`: Toán 1 tập một
2. `01-sgk-toan-1-tap-hai.pdf`: Toán 1 tập hai
3. `02-sgk-toan-2-tap-mot.pdf`: Toán 2 tập một
4. `02-sgk-toan-2-tap-hai.pdf`: Toán 2 tập hai
5. `01-sgk-tu-nhien-va-xa-hoi-1.pdf`: Tự nhiên và Xã hội 1
6. `02-sgk-tu-nhien-va-xa-hoi-2.pdf`: Tự nhiên và Xã hội 2
7. *(Nên có)* `01-sgk-tieng-viet-1-tap-mot.pdf`: Tiếng Việt 1 tập một. Để biết tuần nào bé đã học âm, vần nào, chọn từ ngắn bé tự đọc được dần. Sách này không dùng làm nội dung bài.

Có sách rồi thì OCR mỗi trang thành một tệp, như đợt 5 đã làm. Tên bài, thứ tự, thuật ngữ và cách viết (ví dụ "Mấy và mấy", "bé hơn" hay "nhỏ hơn") lấy theo sách. Không chép lời, hình hay bài tập của sách.

Nếu chưa có sách:
- Toán viết theo chương trình Toán 1, Toán 2 (GDPT 2018) theo hiểu biết chung. Mọi chỗ *(cần kiểm)* ở §3 giữ nguyên nhãn cho tới khi đối chiếu.
- TNXH dựa CK-12 như lớp 3 đã làm:
  - Tệp zip `Book Source/Khoa_hoc_Tieng_Anh_Lop_1-4.zip` có `1stGrade.pdf` (141 trang) và `2ndGrade.pdf` (119 trang), có lớp chữ.
  - Đã giải nén vào scratchpad, ngoài repo, và đã xuất chữ để đọc.
  - Giấy phép trong sách: CC BY-NC 3.0 (CK-12) và CC BY-NC-SA 3.0 (Utah State Board of Education). **Chỉ lấy ý, tự viết lời và tự vẽ hình.**
  - Không dùng ảnh trong sách. Ảnh trong sách có giấy phép riêng của từng người chụp.

Ở giai đoạn 3, tài liệu giao việc cho agent viết bài sẽ ghi đường dẫn tệp chữ. Khi scratchpad bị xoá thì giải nén lại.

---

## 5. Giai đoạn 2: thay đổi nền tảng (để chủ duyệt phạm vi)

Chủ cho phép sửa: `js/kl.js`, `js/i18n.js`, `js/validate.js`, `js/views.js`, `js/family.js`, `family.py`, các test liên quan, và phần đọc thành tiếng nếu được duyệt.

**[Chủ quyết]** Đọc thành tiếng và chữ to cần sửa thêm các tệp lõi dưới đây. Không tệp nào thuộc phần lớp 6 (`lessons/manifest.js`, `js/courses.js`, `lessons/*6-*`), nên không giẫm việc của chủ:
- `js/speak.js` (mới)
- `index.html` (thêm một thẻ `<script>`)
- `js/components.js`
- `js/lesson-view.js`
- `js/guard.js`
- `js/store.js`
- `css/app.css`
- `tools/vi-roundtrip.js`

| Tệp | Thay đổi |
|---|---|
| `js/kl.js` | `KL.GRADES = [1…9]`. Thêm `KL.isEarly(g)` (g ≤ 2). Tông màu, avatar và giao diện lớp 1–2 giống lớp 3 (`isPrimary` đã đúng vì g ≤ 5). |
| `js/i18n.js` | Câu "chọn lớp từ 3 đến 9" đổi thành "từ 1 đến 9". Thêm chuỗi cho loa, tự đọc, thử giọng, không có giọng, "Chưa nhớ" / "Nhớ rồi", "Nhờ bố mẹ đọc giúp". |
| `js/validate.js` | Cho phép `say` (song ngữ). Thêm hình cho lựa chọn và mục phân loại/sắp xếp: `option.svg` / `alt`, `item.svg` / `alt` (kiểm như mọi SVG). Kiểm lớp 1–9 đã tự đúng vì dùng `KL.isGrade`. |
| `js/views.js`, `js/family.js` | Danh sách lớp tự lấy từ `KL.GRADES`, chỉ sửa chú thích. Trang Bố mẹ thêm mục "Giọng đọc" (§1.3 điểm 5). |
| `family.py` | `GRADES = range(1, 10)`; biểu thức `(lop )?[1-9]`. Tiền tố huy chương `m1-`, `s1-`, `m2-`, `s2-` tự sinh. |
| `js/speak.js` (mới) | `KL.speak`: `available`, `voiceName`, `say(bi, opts)`, `stop`, `unlock`, `textFor`. Dừng đọc khi đổi trang. |
| `js/components.js` | Nút loa. Lựa chọn dạng thẻ hình. Bàn phím số trên màn hình. Chấm thẻ 2 nút cho lớp 1–2. Ẩn ô tự giải thích ở lớp 1–2. |
| `js/guard.js` | Thời gian chờ theo lúc máy đọc xong. Bỏ cổng chữ ở lớp 1 (§1.6). |
| `js/lesson-view.js` | Tự đọc khi mở bước. Ẩn "Từ mới" ở lớp 1. |
| `js/store.js` | Ngôn ngữ mặc định VI cho lớp 1–2 (nếu duyệt). Thêm cài đặt tự đọc và tốc độ cho từng bé. |
| `css/app.css` | Cỡ chữ cho `data-grade="1"` và `"2"`. Nút loa. Lưới lựa chọn hình. Nút cao ≥ 56 px. |
| `tools/vi-roundtrip.js` | Giới hạn số từ cho lớp 1–2 (§2.1). |

Test phải xanh: `npm test`, `python3 tests/family_test.py`, `tests/e2e/family.js`. Test sẽ thêm hoặc sửa:
- `tests/core.test.js`: lớp 1–9, tông màu lớp 1–2.
- `tests/visual-first.test.js`: cột G1, G2. Test ngôn ngữ mặc định chỉ áp dụng từ lớp 3 (nếu duyệt §2.4).
- `tests/family_test.py`: lớp ngoài 1–9 bị từ chối; `GRADE_PREFIXES[3]` nay gồm cả `m1-`, `s1-`, `m2-`, `s2-`, nên phải sửa test "grade 3 keeps its exact lesson prefixes".
- `tests/early-grades.test.js` (mới): giả lập `speechSynthesis` trong `vm`. Kiểm chọn giọng vi, xử lý khi không có giọng, đổi kí hiệu thành lời, dừng khi đổi trang.
- `tests/e2e/grade1.js` (mới): tạo bé lớp 1, đo chữ ≥ 18 px trên khổ 390, bấm loa thì `speechSynthesis.speak` được gọi (dùng bản giả), không cuộn ngang.

Ở giai đoạn 2, lớp 1–2 chưa có bài, nên khi chọn sẽ hiện "sắp có". Validator đã cho phép điều này.

---

## 6. Giai đoạn 3: cách làm bài (tóm tắt)

- Theo `AGENTS.md`, `docs/SPEC.md` §21, `docs/VIET-STYLE.md` và cách chia việc của `docs/DOT5-LOP3-LOP7-HK2.md`.
- Thêm vào `docs/VIET-STYLE.md` một mục cho lớp 1–2: câu ≤ 10 chữ, viết để **nghe**. Ví dụ "Con đếm xem có mấy quả táo?" (không viết "Hãy xác định số lượng").
- Rebase lên `qoder-noi-dung` sau khi PR lớp 6 đã merge. Sau đó thêm 12 dòng vào manifest (hoặc 2 dòng nếu làm thử trước) và 4 khoá học vào `js/courses.js`.
- **Một agent viết bài, một agent khác viết test** (test đếm hình, test `model`). Người rà mở từng ảnh `node tools/render-figures.js <id> both` và `vi`.
- Thêm một lượt rà riêng cho lớp 1–2: **nghe** mọi chuỗi qua `KL.speak.textFor`. Ví dụ in ra tệp, rồi dùng `say -v Linh` đọc thử các câu có số và kí hiệu.
- Tiếng Việt: `node tools/vi-roundtrip.js export-md <id> "<thư mục Gemini của chủ>/lop1-lop2/"` để chủ dán vào Gemini desktop. Dặn Gemini viết để đọc to cho bé 6–7 tuổi nghe.
- Video: `kind: 'search'` trừ khi đã kiểm bằng oEmbed.

---

## 7. Chủ cần quyết

1. Đọc thành tiếng bằng giọng máy (A), lấy hình và số làm nền (C), ghi âm (B) chỉ để dự phòng. Thử giọng trên iPad/Android ngay đầu giai đoạn 2. (§1.3)
2. Cho phép giai đoạn 2 sửa thêm `js/speak.js`, `index.html`, `js/components.js`, `js/lesson-view.js`, `js/guard.js`, `js/store.js`, `css/app.css`, `tools/vi-roundtrip.js`. (§5)
3. Đổi bộ chống đoán mò cho lớp 1–2: chờ đọc xong, bỏ cổng chữ ở lớp 1, chấm thẻ 2 nút. (§1.6)
4. Ngôn ngữ mặc định lớp 1–2 là VI. (§2.4)
5. Font Andika: đề xuất chưa làm. (§2.3)
6. Làm thử 2 bài (`m1-numbers-10`, `s1-senses`) trước, hay làm cả 12 bài. (§3.1)
7. TNXH 2: bài lũ và sạt lở, hay bài các mùa. Chủ chọn bài các mùa (06/12/2026). (§3.6)
8. Tải 6 cuốn SGK (thêm Tiếng Việt 1 tập một nếu được). (§4)

## 8. Chỗ chưa chắc

- **Tên bài, số bài và thuật ngữ SGK lớp 1–2** chưa đối chiếu sách. Mọi tên bài ở §3 là tên app tự đặt theo ý, chưa phải tên trong SGK.
- **Giọng trên iPad và Android** chưa thử thật. Safari thật trên Mac cũng chưa thử, mới thử nhân WebKit.
- **Chất lượng giọng Linh khi đọc số và dấu thanh** chưa có người nghe.
- Luật "phải chạm mới đọc" trên iOS: tài liệu chỗ nói chỉ lần đầu, chỗ nói lần nào cũng cần. Thiết kế chịu được cả hai trường hợp (mọi lần đọc đều có thể khởi từ một cú chạm). Nếu iOS cần chạm mỗi lần thì phải tắt tự đọc trên iPad.
- Ngưỡng sạt lở trong widget `s2-floods-landslides` và khối lượng đồ vật trong `m2-kg-litre` là số minh hoạ, không phải số đo thật.
- Font Andika: chưa kiểm dung lượng tệp và độ đủ dấu tiếng Việt.

### Nguồn đã dùng cho phần giọng đọc
- Apple, "Languages supported by VoiceOver": https://support.apple.com/en-au/111748
- Apple, iOS và iPadOS 26, trang tính năng theo nước: https://www.apple.com/ios/feature-availability/
- Apple Developer Forums, "Web Speech Synthesis API: not all voices installed listed": https://developer.apple.com/forums/thread/723503
- Readium, "SpeechSynthesis in browsers and OSes": https://readium.org/speech/docs/WebSpeech.html
- WebKit Bugzilla 223473 (iOS cần cú chạm để `speechSynthesis` phát tiếng): https://bugs.webkit.org/show_bug.cgi?id=223473
- Chromium blink-dev, "Intent to Remove: speechSynthesis.speak without user activation": https://groups.google.com/a/chromium.org/g/blink-dev/c/WsnBm53M4Pc

---

## 9. Làm thử hai bài mẫu (06/12/2026, chủ đã duyệt thiết kế)

Chủ duyệt: giọng máy tiếng Việt làm chính; chỉ phát sau một cú chạm; có Nghe lại và Tắt tiếng; bé vẫn trả lời được khi tiếng lỗi, bị tắt hay máy thiếu giọng; mặc định tiếng Việt cho lớp 1–2; lớp 1 dùng hai nút trả lời lớn, bỏ bước gõ; mỗi màn một việc chính. Làm thử `m1-numbers-10` và `s1-senses` trước. "Các mùa" là ứng viên TN&XH 2, chờ đối chiếu SGK. Tạm hoãn đổi font và các bài còn lại.

### 9.1 Đã làm trong lõi (dùng chung)
- `js/kl.js`: lớp 1–9, `KL.isEarly(g)` (g ≤ 2).
- `js/speak.js` (mới): `KL.speak.say / stop / status / textFor / setMuted / tappedRecently`. Chọn giọng `vi` trên máy (ưu tiên giọng chạy offline), đọc từng câu, tốc độ 0,85 (lớp 1) hoặc 0,95 (lớp 2). Mọi lần đọc đều kết thúc, kể cả khi tắt tiếng, không có giọng, giọng lỗi hay giọng không báo "xong" (tự bỏ sau một thời gian ước tính). Lần chạm đầu tiên đọc một câu rỗng không tiếng (cách iPad cần).
- `js/lesson-view.js`: lớp 1–2 có thanh "Nghe lại" và "Tắt tiếng / Bật tiếng" ở đầu mỗi bước. Màn mới chỉ tự đọc khi bé vừa chạm (bấm Tiếp tục, bấm bài). Bước 3 hiện từng phần một. Bước 5 và 6 hiện **một câu mỗi màn**, có nút "Câu tiếp". Lớp 1 ẩn bảng "Từ mới".
- `js/components.js`: đáp án dạng thẻ hình (`{ text, svg, alt }`), nút loa nhỏ cạnh đề và từng đáp án. Lớp 1 trả lời sai thì không có cổng chữ "vì sao sai": lời giải thích được đọc to, nút "Thử lại" hiện khi đã hết thời gian chờ **và** máy đọc xong (tắt tiếng thì chỉ chờ thời gian). Lớp 2 giữ cổng, có loa (§1.6). Chấm thẻ ôn có hai nút: "Chưa nhớ", "Nhớ rồi".
- `js/guard.js` + `js/components.js`: bấm bừa ở lớp 1–2 tính từ lúc máy đọc xong câu hỏi (§1.6).
- Bước 3: những gì hiện ra cùng lúc (mắt xích vừa mở, khối ngộ nhận, câu hỏi kế tiếp) được đọc **gộp một lần**, vì mỗi lần đọc mới sẽ cắt lần trước. Mỗi mắt xích và khối chữ có nút loa riêng. "Nghe lại" đọc mọi thứ đã hiện kể từ việc vừa làm xong, gồm cả khối ngộ nhận.
- Lần chạm đầu tiên chỉ "mở khoá tiếng" (câu rỗng không tiếng) khi bé đang học là lớp 1–2. Lớp 3–9 không bao giờ gọi tới bộ đọc.
- **Chrome trên Mac có thể "câm" cho tới khi tải lại trang**, nếu một câu bị huỷ khi chưa kịp bắt đầu đọc. Lỗi này tìm ra bằng `early-real-voice.js` khi đang sửa theo bản rà: bé trả lời đúng ở bước 3, app đọc "Đúng rồi!" rồi 4 ms sau lại đọc bản gộp. Từ đó app tránh như sau:
  - mỗi việc chỉ do **một** nơi đọc;
  - `KL.speak.say` chờ 60 ms trước khi gửi câu tới máy, nên các yêu cầu đọc sát nhau chỉ gửi đi một lần;
  - bộ đọc giả trong `early.js` báo lỗi nếu có câu nào bị cắt trước khi bắt đầu.
  - **Sửa thêm (06/12/2026, nhánh `sua-doc-cat-loi`):** hai cách trên chưa đủ. Bé bấm Tiếp tục, Nghe lại hay chạm đáp án đúng lúc câu vừa gửi đi mà máy chưa kịp đọc thì `stop()` vẫn gọi `cancel()` ngay, nên câu bị huỷ trước khi bắt đầu (`early.js` đỏ ngẫu nhiên trên Chromium và WebKit). Nay `KL.speak` tách hai phía:
    - phía app: `stop()` và `say()` mới vẫn dừng lần đọc cũ ngay (`speaking()` tắt, `onend` chạy với lý do `stopped`), như trước;
    - phía máy đọc: câu đã gửi mà chưa bắt đầu chỉ bị **đánh dấu cắt**. Máy báo `start` là huỷ ngay (bé nghe tối đa một tiếng). Nếu máy không bao giờ báo `start` thì huỷ sau 400 ms;
    - lần đọc mới chỉ gửi câu khi máy đã nhả câu cũ, nên không bao giờ có hai lần đọc xếp hàng, và `cancel()` không quét mất câu mới;
    - không gửi trước mọi câu của một lần đọc vào hàng đợi (đề xuất số 2 của người rà): gửi từng câu như cũ vẫn đủ, vì khoảng hở giữa hai câu cũng được giữ như trên, và giữ được giờ chờ riêng cho từng câu;
    - câu rỗng "mở khoá tiếng" (iPad) không bao giờ bị huỷ; lần đọc đầu chờ nó xong (tối đa 400 ms).
- `js/store.js`: lớp 1–2 mặc định chế độ VI (vẫn đổi được). Công tắc tiếng nhớ riêng cho từng bé, giữ qua tải lại trang và sao lưu.
- `js/validate.js`: lớp 1 chỉ có `mcq` đúng 2 đáp án, hook 2 lựa chọn. Lớp 2 cho phép 2–5 đáp án. Hình của đáp án được kiểm như mọi SVG. Trường `say` (lời đọc khác chữ hiện) phải song ngữ.
- Trang Bố mẹ: mục "Giọng đọc cho lớp 1–2" (tên giọng tiếng Việt của máy, nút "Thử giọng", cách thêm giọng). Chỉ hiện khi có bé lớp 1–2.
- `css/app.css`: chữ gốc 22 px (điện thoại 20 px), nút cao ≥ 56 px, lưới hai đáp án lớn.
- `family.py`: lớp 1–9 trong MA-PIN.txt, huy chương `m1-`, `s1-`, `m2-`, `s2-`.
- `tools/vi-roundtrip.js`: giới hạn số từ lớp 1–2. `tools/render-figures.js`: chụp cả hình của từng đáp án.

### 9.2 Hai bài mẫu
| Bài | Tên | Widget | Nguồn | Chờ đối chiếu SGK |
|---|---|---|---|---|
| `m1-numbers-10` | Đếm đến 10 | Chạm để đếm (mỗi quả một số, chạm lại thì báo "đếm rồi", Xếp lại) và khung mười ô (+1, −1, 0, 10) | Chương trình Toán 1 (GDPT 2018) | Tên bài, số bài, chủ đề "Các số từ 0 đến 10", cách gọi "khung mười ô" |
| `s1-senses` | Năm giác quan | Phòng tối (tắt đèn, đèn pin soi tìm quả bóng) và cái trống (gõ nhẹ, gõ mạnh, hạt gạo nảy) | Chương trình TN&XH 1, ý từ CK-12 1st Grade 1.3.1, 1.3.2 (CC BY-NC, không chép) | Tên bài, số bài, chủ đề "Con người và sức khoẻ", cách gọi "giác quan" |

Dòng `ref` của hai bài trong manifest ghi "(chờ đối chiếu SGK)", hiện ngay trên đầu bài. Đầu tệp `lesson.js` cũng ghi rõ. Chỉ bỏ nhãn này sau khi đã đối chiếu sách thật.

### 9.3 Cách mở hai bài
1. Mở app: nhấp đúp `index.html` (chạy qua `file://`), hoặc `python3 serve-learning.py` rồi mở địa chỉ nó in ra.
2. Trang "Hôm nay ai học nào?": bấm "Tạo hồ sơ người học", đặt tên, chọn **Lớp 1**, bấm "Tạo hồ sơ người học". Ở chế độ gia đình (máy chủ PIN): bấm "Tạo hồ sơ người học", nhập mã PIN của bố mẹ, rồi đặt tên, chọn Lớp 1 và mã PIN cho bé. Hoặc thêm dòng `Tên | 1 | PIN` vào MA-PIN.txt.
3. Trên thanh môn học bấm **Toán**, chọn "Đếm đến 10". Hoặc bấm **Tự nhiên và Xã hội**, chọn "Năm giác quan".
4. Bấm vào bài: bước 1 tự đọc. Bấm "Nghe lại" để nghe lần nữa, "Tắt tiếng" để tắt.

### 9.4 Kiểm thử
- `npm test`; `python3 -m unittest discover -s tests -p '*_test.py'`; `npm run test:e2e`; `node tests/e2e/family.js`; `node tests/e2e/grade4.js` (gồm luồng lớp 3 và lớp 7).
- `node tests/e2e/early.js` (và `BROWSER=webkit`): bộ đọc giả lập, sáu tình huống (có tiếng, tắt tiếng, thiếu giọng tiếng Việt, không có bộ đọc, lỗi, giọng không báo xong). Mỗi tình huống: tạo bé lớp 1, mở hai bài từ trang môn, đi hết 7 bước chỉ bằng chạm, kiểm lưu tiến độ và tải lại trang.
- `node --test tests/speak-engine.test.js` (chạy cùng `npm test`): bộ đọc giả giống máy thật (một hàng đợi, bắt đầu trễ 0, 50, 300 ms, `cancel()` xoá cả hàng). Bé chạm ở 13 thời điểm khác nhau trong lúc đọc, chạm dồn dập, tắt tiếng giữa chừng, máy không báo `start`, máy treo, máy lỗi. Mỗi lần đều kiểm: không huỷ câu chưa bắt đầu, câu mới đọc trọn, không hai lần đọc chồng nhau.
- `early.js` chế độ `sound`: bộ đọc giả bắt đầu trễ 5 ms (phone), 80 ms (ipad), 250 ms (desktop), có thể ép bằng `TTS_START=<ms>`. Test cố ý bấm Tiếp tục, Nghe lại trong lúc đang đọc, rồi kiểm câu đầu của màn mới được đọc trọn.
- `node tests/e2e/early-real-voice.js`: giọng thật của máy (Mac: Linh), đi hết hai bài, rồi tắt tiếng.
- `CHROME_PATH=… node tests/e2e/early-real-taps.js`: giọng thật, bé sốt ruột bấm 40 lần (Nghe lại, loa nhỏ, đáp án, Tiếp tục, Quay lại) cách nhau 0–450 ms trong lúc máy đang đọc. Sau đó "Nghe lại" phải được giọng thật đọc trọn (không câm), và không câu nào bị huỷ trước khi bắt đầu. `SEED=<n>` cho chuỗi bấm khác, `TAPS=<n>` cho số lần bấm.
- `node tests/e2e/early-flow.js` (thêm `REAL=1` để dùng giọng thật, `BROWSER=webkit` để chạy nhân Safari): chuỗi 8 bước chủ yêu cầu, cho cả hai bài.

### 9.5 Kết quả theo thiết bị (cập nhật 06/12/2026, bản 6186c9c trở đi)

Chuỗi chủ yêu cầu, chạy cho **cả hai bài**:
1. bé tự mở bài từ trang chủ (bước 1 tự đọc);
2. chạm loa cạnh một đáp án (nghe đúng đáp án đó);
3. "Nghe lại";
4. "Tắt tiếng" (im, vẫn chọn được) rồi bật lại;
5. trả lời sai (nghe lời giải thích);
6. bấm "Thử lại" và chọn đúng;
7. tải lại trang giữa bước 5 (vẫn đúng bước, câu đã làm vẫn còn);
8. đi hết 7 bước, tải lại vẫn "đã xong".

Kịch bản kiểm: `tests/e2e/early-flow.js` (Playwright) và `tests/e2e/early-safari-driver.html` (trang tự chạy trong trình duyệt thật).

| Trình duyệt, thiết bị | Chuỗi 8 bước, giọng thật | Chuỗi 8 bước, bộ đọc giả lập | 6 tình huống tiếng (`early.js`) |
|---|---|---|---|
| Mac, Google Chrome 158 (thật) | **Đạt** cả hai bài, giọng Linh, mọi lần đọc kết thúc "end" | đạt (Chromium) | đạt (Chromium) |
| Mac, Safari 27.2 (thật) | **Đạt** cả hai bài, giọng Linh: trang tự chạy bấm bằng JavaScript (xem dưới) | | |
| Mac, WebKit 27.2 (Playwright, nhân Safari) | **Đạt** cả hai bài, giọng Linh | đạt | đạt |
| iPad | **Chờ thử trên máy thật** | | |
| Android | **Chờ thử trên máy thật** | | |

Safari thật: máy chưa bật **Safari → Settings → Developer → "Allow remote automation"**, nên Playwright và WebDriver chưa điều khiển được Safari. Mình dùng `tests/e2e/early-safari-driver.html`: trang này mở app trong một khung, bấm bằng JavaScript và dùng giọng thật của Safari. Nó kiểm đủ 8 bước, nhưng cú bấm là bấm bằng mã, chưa phải cú chạm tay. Muốn thử bằng tay, hoặc để Playwright chạy Safari, chủ bật tuỳ chọn trên.

Khi có iPad hoặc Android: tạo bé lớp 1, vào trang Bố mẹ, mục "Giọng đọc cho lớp 1–2", bấm "Thử giọng", ghi lại tên giọng và kết quả hiện ra (`end` là đọc xong; `no-voice` là máy thiếu giọng tiếng Việt). Sau đó mở hai bài, bấm "Nghe lại" ở bước 1. Cũng có thể chạy `npm run serve` (tức `python3 -m http.server 8080` ở gốc repo) trên Mac, rồi mở `http://<địa chỉ Mac>:8080/tests/e2e/early-safari-driver.html` trên iPad và bấm "Bắt đầu". Trang chạy hết chuỗi 8 bước bằng giọng của iPad, in kết quả từng bước, rồi xoá hồ sơ thử. Trang này chưa được thử trên iPad.
