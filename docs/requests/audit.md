# Kiểm định độc lập — 28/11/2026

Người kiểm định chưa tham gia viết app. Không sửa code. Thư mục tạm: `scratchpad/audit/` (script `bypass.js`, `migrate.js`, `dump.js`, `nums.js`, `shot-widget.js`, bản trích văn bản `en-*.txt`, `vi-*.txt`, log `smoke.log`, `full.log`).

## 1. Kết quả chạy test

| Lệnh | Kết quả |
|---|---|
| `npm test` | 162/162 pass, 0 fail (≈2 s) |
| `node tests/e2e/smoke.js` | E2E OK, 15/15 bước |
| `node tests/e2e/full.js` | exit 0, 16 bài × 2 khổ màn hình xong hết, 488 ảnh, 250 mục "Minor", 0 Major/Blocker (650 s). 249 mục là hình tĩnh cuộn ngang trong khung ở 390 px (đã chấp nhận ở SPEC §15); 1 mục: "Hi Em Út!" hiện ở chế độ EN (tên riêng, đã chấp nhận). Lưu ý: `full.js` ghi đè `docs/screenshots/e2e-*.png` và `scratchpad/sonnet-e2e/results.json`. |
| `scratchpad/audit/bypass.js` (Playwright, thời gian thật, không rút ngắn) | Xác nhận lỗi N1 bên dưới |
| `scratchpad/audit/migrate.js` | Di trú schema 1 → 2 không mất dữ liệu (xem mục 6) |

Không có lỗi mức **Chặn**. Tổng: **Nặng 8**, **Nhẹ 29**.

## 2. Lỗi mức NẶNG

### N1. Cổng chống đoán mò bị lách bằng cách tải lại trang hoặc rời bài rồi quay lại
- **File:** `js/components.js:203-210` (khởi tạo `question`: `locked = false`, chỉ khôi phục `tries/first/done` từ `saved`), `js/components.js:262-264` (`if (track && tries === 0 && …)`: khi `tries > 0` không còn phát hiện bấm bừa).
- **Mô tả:** Trạng thái "đang khoá / đang đọc phân tích / đang ở cổng hiểu lỗi" chỉ nằm trong closure của DOM, không lưu. Thử thật bằng Playwright (`scratchpad/audit/bypass.js`, `__KL_TIME_SCALE = 1`): chọn sai `c-static` → câu bị khoá (`data-locked=1`, 0 nút bật). Đổi ngôn ngữ: vẫn khoá (tốt). Nhưng **F5** → câu hiện lại `data-locked=0`, 3 nút bật, không có cổng; bấm đáp án đúng ngay → `done=1`, chỉ 1,1 giây từ lúc sai. Bấm "Trang chủ" rồi nút Back của trình duyệt (`c-truck`) cũng mở khoá y như vậy. Điểm lần đầu vẫn đúng (`first:false`), nhưng toàn bộ vòng "đọc phân tích → trả lời cổng" bị bỏ qua, và `gateFail` không bị ghi nên trục "Cẩn thận" và `gateRate` không phản ánh việc né cổng.
- **Hệ quả phụ (phiên Luyện lại):** `js/insight-views.js:125` dựng câu hỏi không có `saved`, nên mỗi lần vào lại `#/drill/…` câu là "lần đầu". Bé có thể: chọn sai → rời trang → vào lại → chọn lựa chọn khác → "đúng ngay lần đầu" → `markFixed` → +8 điểm thi đua/huy hiệu "Sửa được lỗi" bằng cách đoán vòng.
- **Đề xuất:** Lưu trạng thái chờ vào hồ sơ, ví dụ `rec.pending[qid] = { opt, stage: 'read'|'gate', since }` (và `profile.drillPending` cho phiên luyện). Khi dựng lại câu có `pending` thì vào thẳng `analysis()`/`gate()`; chỉ xoá khi qua cổng. Trong drill: một câu đã có lần sai trong phiên chưa xong thì không được tính `first` lần nữa. Thêm e2e: sai → reload → vẫn khoá.

### N2. Mũi tên lực trong widget bài mẫu Ma sát không tỉ lệ với độ lớn lực
- **File:** `lessons/p7-friction/widgets.js:67-68` (`stroke-width: 7` + marker), `:150` (`k = 6.2` px/N), `js/svg.js:58` (`markerWidth: 7, markerHeight: 7` nhân với độ dày nét = đầu mũi tên khoảng 49 px).
- **Mô tả:** Đầu mũi tên (~49 px) lớn hơn cả phần thân (2,5 N ≈ 15 px; 8 N ≈ 50 px). Ảnh `scratchpad/audit/widget-2.5.png` và `widget-8.png`: lực kéo 8,0 N và ma sát 2,2 N trông **dài gần bằng nhau**; ở 2,5 N cả hai chỉ còn là hai hình tam giác. Nhiệm vụ "hold" hỏi "mũi tên đỏ có dài bằng mũi tên xanh không?" và câu `a-lock` nhắc "mũi tên đỏ đã ngắn lại": hình không cho bé thấy điều đó. Đầu mũi tên xanh còn đè lên dòng chữ tiếng Anh "Pull 8,0 N".
- **Đề xuất:** Dùng `markerUnits="userSpaceOnUse"` với đầu cố định khoảng 14–16 px, tăng `k` (ví dụ 14 px/N, giới hạn theo `F_MAX`), vẽ thân bắt đầu từ mép khối; dời nhãn lực kéo lên trên đầu mũi tên. Kiểm lại mọi widget khác dùng `KL.svg` marker với nét dày.

### N3. Lớp 3: quy ước "3 × 4" ngược với SGK Toán Việt Nam
- **File:** `lessons/m3-mul-div/lesson.js:131`, `:183` (và thẻ ôn `mul`, câu `p-array`, `p-connect` trong m3-perimeter-area).
- **Mô tả:** App dạy "3 × 4 nghĩa là 3 nhóm, mỗi nhóm 4". SGK Toán 2–3 (cả ba bộ sách) dạy "2 được lấy 5 lần, ta viết 2 × 5", tức a × b = b nhóm, mỗi nhóm a. Kết quả số không sai, nhưng bé lớp 3 sẽ gặp hai cách nói ngược nhau ở trường và ở app, đúng điều bố muốn tránh (hiểu bản chất, không lẫn).
- **Đề xuất:** Đổi lời giải thích theo SGK: "3 × 4: 3 được lấy 4 lần (4 nhóm, mỗi nhóm 3)". Mảng 3 hàng × 4 cột thì viết 4 × 3 (4 lấy 3 lần) hoặc nói rõ "đọc theo hàng". Phần "đổi chỗ vẫn bằng" giữ nguyên.

### N4. Câu mở đầu bài Phân số thiếu điều kiện "bằng nhau", trái với chính bài học
- **File:** `lessons/m3-fractions/lesson.js:114`.
- **Mô tả:** "Mai cắt bánh thành 2 phần. Nam cắt thành 4 phần. Mỗi bạn lấy một phần. Phần của ai to hơn?" Không nói các phần bằng nhau, nên đáp án "Của Mai" không chắc đúng. Mà cả bài nhấn "phải bằng nhau mới gọi tên được".
- **Đề xuất:** "…thành 2 phần **bằng nhau** … thành 4 phần **bằng nhau**" (cả VI và EN).

### N5. Cổng vào trang Bố mẹ: bé lớp 7 qua được dễ dàng
- **File:** `js/views.js:342` (`a = 6..9`, `b = 12..19`, một phép nhân).
- **Mô tả:** Bé lớp 7 nhân 8 × 17 trong vài giây. Sau cổng là: mở khoá mọi bài (bỏ qua mastery), đổi tên, nhập JSON (thay toàn bộ tiến độ), bật/tắt AI, dùng API key của bố. Kiểu cổng này chỉ chặn được trẻ nhỏ.
- **Đề xuất:** Mã PIN do bố mẹ đặt lần đầu (lưu băm trong `kl.v1.settings` hoặc khoá riêng), có "quên PIN" bằng câu hỏi khó hơn. Ít nhất là phép nhân 3 chữ số × 2 chữ số, hoặc đếm ngược và giữ nút 3 giây.

### N6. Nhập số có dấu phân cách hàng nghìn bị chấm sai và khoá câu
- **File:** `js/components.js:453` (`parse`: `.replace(',', '.')` chỉ đổi dấu phẩy đầu tiên; "1.020" → 1,02).
- **Mô tả:** Câu `a-thunder` (p7-sound, đáp án 1020 ± 30). Bé Việt Nam gõ "1.020" (cách viết hàng nghìn thông dụng) hoặc bé đọc bản EN gõ "1,020" (đúng như lời giải viết "1,020 m"): cả hai đều thành 1,02 → sai, câu bị khoá, mất điểm lần đầu.
- **Đề xuất:** Khi chuỗi khớp `^\d{1,3}([.,  ]\d{3})+$` thì bỏ hết dấu phân cách. Nếu vẫn mơ hồ thì hỏi lại "Con muốn ghi 1020 hay 1,02?" thay vì chấm sai. Thêm unit test.

### N7. Bản EN của quy tắc hoá trị đọc không ra: "a x x = b x y"
- **File:** `lessons/c7-valence/lesson.js:72` (hình), `:167`, `:168`, và tóm tắt, thẻ ôn `rule`.
- **Mô tả:** Bản Việt dùng "a × x = b × y"; bản Anh đổi dấu × thành chữ "x" trong khi biến cũng tên là x, y. Thành "a x x = b x y", học sinh không phân biệt được dấu nhân với biến. Đây là công thức trung tâm của bài.
- **Đề xuất:** Dùng "a × x = b × y" (hoặc "a·x = b·y") trong bản EN; nên đổi " x " thành " × " ở mọi phép nhân của bản EN (p7-braking, p7-speed, c7-*) cho thống nhất với bản Việt.

### N8. Thuật ngữ tiếng Anh sai trong bài Nhân chia: "divider"
- **File:** `lessons/m3-mul-div/lesson.js:51`, `:160`, `:164` (và tóm tắt, thẻ `rem-small`, câu `a-share`).
- **Mô tả:** Thuật ngữ toán chuẩn là **divisor** (số chia), **dividend** (số bị chia), **quotient** (thương). App dùng "divider" và không có "divisor" trong `terms`, mà mục tiêu của bố là học đúng thuật ngữ tiếng Anh. Bản EN còn trộn "12 : 3" (`:153`, `:154`, `:156`) với "12 ÷ 3"; trong tiếng Anh, ":" đọc là tỉ số.
- **Đề xuất:** Thêm term `số chia = divisor`, `số bị chia = dividend`; thay "divider" bằng "divisor"; bản EN dùng "÷" thống nhất.

## 3. Lỗi mức NHẸ — hiển thị (đã xem tận mắt 14 ảnh `final-*.png`)

| # | File:dòng | Mô tả | Đề xuất |
|---|---|---|---|
| H1 | `js/insight-views.js:45`, `css/app.css:30` | **Đã xác nhận nguyên nhân dòng "83% … not enough data yet" (final-12).** Cột phải của mỗi dòng radar là một `<span>` chứa 2 cụm (Anh Hai, Em Út) xếp liền nhau. Với Em Út, `bi('skillsNoData')` có `.en { display:block }` (chế độ VI+EN), nên dòng phụ "not enough data yet" nhảy xuống, trải hết bề ngang cột và nằm ngay dưới "83%" của Anh Hai. Đọc như "83% — chưa đủ dữ liệu". Số 83% là đúng: care của Anh Hai = (1 + 1 + 0,5)/3, gồm không bấm bừa, qua cổng 3/3, chưa sửa lỗi nào. | Mỗi cụm là `inline-flex; flex-direction: column` (hoặc mỗi bé một dòng riêng có chấm màu); ẩn `.en` của nhãn "chưa đủ dữ liệu" khi có nhiều series. |
| H2 | `js/insight-views.js:54`, `js/guard.js:203` | Thẻ "Sáu kĩ năng" (final-08) khuyên "Kĩ năng nên luyện thêm: Cẩn thận" khi đó là trục **duy nhất có số** (83%). Đây không phải trục yếu nhất mà là trục duy nhất có dữ liệu. | Chỉ gợi ý khi có ≥ 2 trục có số và trục thấp nhất < 70%. |
| H3 | SPEC §14, `js/mastery.js` (`redoQuestions`) | Sau "Luyện lại câu hỏi", radar ở trang chủ hiện "chưa đủ dữ liệu" cho 5/6 trục dù bé vừa vững bài (final-08). Đã ghi trong SPEC, nhưng bố mẹ sẽ thấy khó hiểu. | Lưu lịch sử trả lời riêng (`answersHistory`) cho radar, không xoá khi redo. |
| H4 | `css/app.css:14` | Hồ sơ lớp 3 (cỡ chữ gốc 20 px): thanh điều hướng ở 1280 px vỡ thành 2 hàng, header cao khoảng 115 px (final-14). | Giảm cỡ chữ nav cho `data-grade="3"` hoặc thu gọn nhãn nav sớm hơn. |
| H5 | final-05 | Hạt pháo giấy đè lên chữ "Lesson complete!" và tiêu đề. | Đặt pháo giấy sau chữ (`z-index`) hoặc chỉ quanh huy hiệu. |
| H6 | final-02, 08, 14 | Hàng thẻ "Ôn tập hôm nay/Học tiếp" dính sát thẻ "Sáu kĩ năng" (gần như không có khoảng cách dọc). | Thêm `gap`/`margin-top` cho lưới trang chủ. |
| H7 | final-10, `js/arena-views.js` | Em Út 0 điểm mà thanh cam vẫn có một khúc. Số "1/5", "0/3" của thử thách tuần dính sát chữ, không canh phải. | Thanh độ rộng 0 khi điểm 0; canh phải bộ đếm. |
| H8 | `js/i18n.js:216` | "1 study days" (sai số nhiều/ít trong bản EN, final-10). Tương tự các nhãn `{n}` khác. | Thêm dạng số ít/số nhiều trong `fmt`. |

## 4. Lỗi mức NHẸ — nội dung khoa học, toán, bản tiếng Anh

Đã đọc trọn `p7-friction/lesson.js` và toàn bộ văn bản EN của 16 bài (bản trích ở `scratchpad/audit/en-*.txt`). Đã soát mọi câu trắc nghiệm: **không thấy câu nào có đáp án đúng sai hoặc có hai đáp án đúng**. Mọi phép tính (tốc độ, phanh, âm, phản xạ, hoá trị, phần trăm khối lượng, urea 46,7%, Fe₂O₃ 70%, góc, chu vi, diện tích) đều đúng. Kiểm tự động mọi con số giữa bản VI và EN (`nums.js`): không lệch số nào.

| # | File:dòng | Mô tả | Đề xuất |
|---|---|---|---|
| H9 | `lessons/m3-fractions/lesson.js:224` | Phản hồi cho lựa chọn "Lan không sai gì cả" nói "Lan lấy phần to nhất", nhưng đề không nói Lan lấy phần nào. | "Nếu Lan lấy phần to thì được hơn một phần ba thật; phần bé thì kém hơn." |
| H10 | `lessons/s3-plant-parts/lesson.js:259` | Phản hồi nhắc "hai chậu ở đầu bài", nhưng câu mở đầu chỉ có **một** chậu. | "chậu cây ở đầu bài". |
| H11 | `lessons/s3-plant-parts/lesson.js:329` | "đậu xanh" dịch thành "green beans" (đậu que). Đúng phải là **mung beans**. | Sửa EN. |
| H12 | `lessons/s3-plant-parts` câu `a-moved` | VI "chuyển cây từ vườn sang chậu", EN "move a plant to a pot": mất ý "từ vườn". | Khớp nghĩa. |
| H13 | `lessons/m3-perimeter-area/lesson.js:162` | Ngộ nhận "chu vi lớn hơn thì diện tích lớn hơn" lại được bác bằng ví dụ **cùng** chu vi, nên chưa bác đúng mệnh đề. | Thêm phản ví dụ: 5×1 (chu vi 12, diện tích 5) và 3×2 (chu vi 10, diện tích 6). |
| H14 | `lessons/m3-perimeter-area/lesson.js:274` | Dùng m² ("9 m²") mà bài chỉ giới thiệu cm² (Toán 3 chưa học m²). EN "forgot to times 2" là văn nói. | Thêm 1 câu "m² là ô vuông cạnh 1 m" hoặc dùng "9 ô vuông 1 m"; EN "forgot to multiply by 2". |
| H15 | `lessons/p7-friction/lesson.js:181` | Giải thích ma sát lăn ("chỗ gồ ghề chỉ được nhấc lên rồi đặt xuống") chưa đúng cơ chế: lực cản lăn chủ yếu do bánh và mặt đường bị **biến dạng**. Không có callout "mô hình đơn giản hoá". | Thêm 1 câu: "chủ yếu do bánh và mặt đường hơi lún, bẹp khi lăn (mô hình đơn giản)". |
| H16 | `lessons/p7-speed/lesson.js:338` | Đoạn R: 720 m trong 4 phút = 10,8 km/h, gọi là "đi nhanh hơn/walks faster" thì phi thực tế (đó là chạy). | "rồi chạy cho kịp giờ" hoặc giảm số liệu. |
| H17 | `lessons/c7-molecules/lesson.js:270,276` (và terms) | "element substance" không phải thuật ngữ tiếng Anh chuẩn cho "đơn chất". | "elemental substance" (hoặc "element (simple substance)"). |
| H18 | `lessons/c7-molecules` tóm tắt | "covalent substances usually melt and boil at low temperatures": đúng với chất phân tử, sai với kim cương, cát (SiO₂ có trong bài hoá trị). | "chất tạo từ các phân tử riêng rẽ (như đường, nước)…". |
| H19 | `lessons/c7-elements/lesson.js:351` | EN "Put each element in the right group": "group" trùng với thuật ngữ "nhóm" của bảng tuần hoàn ngay trong bài. | "…in the right category". |
| H20 | `lessons/c7-elements` câu `p-symbol` | Lựa chọn nhiễu "Fe là viết tắt của từ tiếng Việt 'Fer'", và EN "there is no 'Fer'": "fer" đúng là tiếng Pháp (sắt), dễ gây tranh cãi. | Đổi lựa chọn nhiễu khác. |
| H21 | c7-molecules, c7-valence (EN) | Bản EN viết công thức không có chỉ số dưới (H2O, Fe2O3) và ion là "O2-", "Mg2+"; bản VI dùng H₂O, O²⁻. Ở chế độ VI+EN hai dòng lệch nhau; "O2-" dễ đọc thành "O₂ trừ". | Dùng ký tự chỉ số Unicode trong EN (validator không cấm). |
| H22 | `lessons/m3-mul-div/lesson.js:73` | "Let us explore" là văn cứng. | "Let's explore". |
| H23 | `lessons/m3-fractions` câu `a-pizza` explain | EN "Shared equally among some friends gives one of that many parts" khó đọc. | "Sharing equally among N friends gives each one 1/N." |
| H24 | `lessons/c7-atom` chuỗi Rutherford | "Nếu nguyên tử là quả cầu đặc xếp khít thì hạt gần như bị chặn hết": thực ra mô hình Thomson dự đoán hạt đi qua và chỉ lệch rất ít; điều bất ngờ là có hạt bật ngược. Chấp nhận được ở lớp 7 nhưng chưa chính xác. | "…thì hạt chỉ lệch rất ít; không hạt nào bật ngược." |

## 5. Lỗi mức NHẸ — logic, an toàn, dữ liệu

| # | File:dòng | Mô tả | Đề xuất |
|---|---|---|---|
| H25 | `js/components.js:459` | `commonErrors` so khớp tuyệt đối (1e-9), không theo `tolerance`. Ví dụ `p-convert`: bé gõ 4,17 (chia cho 3,6) thì không nhận ra lỗi phổ biến 4,1667 mà chỉ nhận phản hồi chung. | So khớp với `max(tolerance, 0.5% giá trị)`. |
| H26 | `js/ai.js:127` | Ô tự giải thích của bé được gửi nguyên văn lên API: bé có thể gõ tên mình hoặc tên bạn. Lời "Không gửi tên bé" trong README chỉ đúng với `payload`. | Lọc tên hồ sơ khỏi chuỗi trước khi gửi; ghi rõ trong README. |
| H27 | `js/ai.js:49`, README | Key nằm thô trong `localStorage['kl.ai']` trên máy của bé; bé biết mở DevTools là đọc được. Đã ghi trong README (hạn mức thấp), nhưng nên nói thẳng. | Ghi rõ "bé có thể thấy key nếu mở công cụ trình duyệt"; khuyên đặt hạn mức theo tháng. |
| H28 | `js/ai.js:66`, `js/arena-views.js:99` | Lời nhắn AI cho bé (`child:<id>`) nằm chung bộ đệm 40 mục; khi đầy, mục cũ nhất bị xoá, có thể là lời nhắn này. | Lưu lời nhắn ở khoá riêng. |
| H29 | `js/store.js:105` | Dữ liệu hỏng được cất sang `kl.v1.corrupt`, nhưng lần hỏng thứ hai ghi đè bản cất thứ nhất; trang Bố mẹ không báo là vừa khôi phục mặc định. | Thêm dấu thời gian vào tên khoá; hiện cảnh báo ở trang Bố mẹ. |

Bảo mật AI, những điểm **đạt**: key không vào `exportJSON` (chỉ `kl.v1`; đã thử bằng `migrate.js`), không vào mã thành tích (chỉ có số), không có `console.log` nào, không nằm trong URL, ô nhập kiểu mật khẩu và chỉ hiện dạng che. Dữ liệu gửi đi (`payload`) không có tên, không có ngày. Lỗi mạng và lỗi 401/404/429 có thông báo song ngữ và quay về phân tích cục bộ. Văn bản AI được chèn bằng text node (không có XSS).

## 6. Di trú localStorage schema 1 → 2

Đã thử độc lập (`scratchpad/audit/migrate.js`) với một bản v1 có đủ bài đã vững, thẻ FSRS, `days`, `log`, `unlockAll`, tên có dấu, `lang: 'en'`, `activeProfile: 'p3'`. Kết quả: giữ nguyên hết; `guard`/`mistakes` được thêm rỗng; ghi lại thành schema 2; radar, thi đua, huy hiệu chạy không lỗi. Bài có id không còn trong manifest vẫn được giữ (an toàn). Không thấy mất tiến độ.

## 7. Link

- **26/26 video YouTube có id**: kiểm bằng oEmbed, tất cả tồn tại; tiêu đề và kênh khớp mô tả (Khan Academy, Khan Academy India - English, Cognito, Physics Online, OLM, Thầy Nguyễn Chí Sơn, Crash Course Kids). Không có link hỏng. Ghi chú nhỏ: id `q0yjYZdTS3I` (Cognito) giờ có tiêu đề thêm "(2027/28 exams)", vẫn đúng chủ đề.
- **8/8 sim PhET** (`forces-and-motion-basics`, `sound-waves`, `bending-light`, `build-an-atom`, `build-a-molecule`, `arithmetic`, `fractions-intro`, `area-builder`) với `_vi.html`: đều trả trang có tiêu đề tiếng Việt, không có 404.
- Các link tìm kiếm YouTube không kiểm (đúng thiết kế).

## 8. Chưa kiểm được

- Gọi API Claude thật (không có key): CORS, `file://` với origin `null`.
- Safari và Edge thật; máy Windows/macOS thật; mở bằng `start.command`/`start.bat`.
- Độ tương phản đo bằng công cụ.
- Chỉ lướt bản tiếng Việt của 15 bài còn lại (đối chiếu số tự động và đọc qua phần trích); không đọc lại từng câu VI.
- Từng widget tương tác của 15 bài kia không được soi bằng mắt như widget ma sát (chỉ dựa vào `full.js`).
