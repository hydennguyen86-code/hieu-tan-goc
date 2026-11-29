# Bàn giao Qoder — rà soát nội dung (mục 1–5 của QODER-NOI-DUNG.txt)

Ngày: 2026-11-29 · Nhánh: `qoder-noi-dung` (tách từ `hoc-thu` @ `e35f6a0`) · HEAD: `93b0974`

## 0. Trạng thái chung

- `npm test`: **193/193 pass, 0 fail** (185/185 trước khi thêm Bài 20; +8 test mô hình nam châm điện). Đã chạy lại sau từng commit.
- Không gọi API thật, không đưa bản lên mạng, không triển khai. `~/smartlearn-app` (bản đang chạy) không đụng tới.
- Không sửa: `lessons/manifest.js`, `tests/e2e/*`, mã tích hợp kiểm thử, Cloudflare, i18n lõi, lưu tiến độ, AI. Test mới duy nhất là `tests/p7-electromagnet.test.js` (test mô hình riêng cho bài mới, được brief cho phép).
- Giữ nguyên ID bài, câu và thẻ hiện có → tiến độ cũ vẫn đọc được. Bài mới dùng ID mới, không đổi ID cũ.
- Codex commit song song trên cùng nhánh (`6d53e50`, `fcfa4cd`, `3c1e41a` — chỉ đụng `js/gold-sync.js`, `js/app.js`, `serve-learning.py`, `local_analysis.py`, `tests/e2e/device-progress.js`, `tests/serve_learning_test.py`, `docs/MAX1.md`). Không xung đột với file bài học.
- Lỗi gõ nhỏ trong **thân commit** (không phải nội dung app): `610cd9a` "trọng bình", "suy đ đoán"; `2c2d9d5` "改为". Không viết lại lịch sử vì nhánh chung với Codex; ghi nhận tại đây.

## 1. Đề ôn học kì (mục 1) — đã rà 20 câu chính + 3 câu nam châm tự chọn

| Commit | ID câu | Lỗi tái hiện | Đã sửa | File | Test |
|---|---|---|---|---|---|
| `a2ec156` | p7-magnet `p-compass-end` | Prompt VI/EN lệch nghĩa | VI: "Đầu N của kim chỉ thế nào?" khớp EN | lessons/p7-magnet/lesson.js | pass |
| `a2ec156` | p7-light-shadow (đáp án năng lượng) | Câu VI sai ngữ pháp ("Tấm bịa nhận thêm năng lượng…") | Viết lại lời đáp án | lessons/p7-light-shadow/lesson.js | pass |
| `3e494c2` | c7-valence `a-hematite` | Thiếu phép tính, lẫn phần đất đá | Nêu M = 160, 112/160 = 70% → 700 kg; tách phần lẫn đất đá | lessons/c7-valence/lesson.js | pass |
| `3e494c2` | c7-molecules `p-fluorine` | "Quy tắc 8 trừ electron ngoài" nêu như định luật | Giới hạn cho phi kim đang học | lessons/c7-molecules/lesson.js | pass |
| `3e494c2` | c7-atom `p-aluminium` | Quy tắc 2,8,8,2 không giới hạn | Chỉ cho nguyên tử trung hoà, trạng thái cơ bản | lessons/c7-atom/lesson.js | pass |
| `3e494c2` | p7-sound `p-louder-faster` | Suy 0,5 s thiếu giả định tốc độ âm | Đề nêu giả định 340 m/s | lessons/p7-sound/lesson.js | pass |
| `2c2d9d5` | m3-mul-div `p-error`, `p-inverse`, `p-whatif`, `p-order` | Phản hồi sai đưa sẵn phép tính / số dư đúng | Đổi thành câu hỏi gợi bé tự làm | lessons/m3-mul-div/lesson.js | pass |
| `2c2d9d5` | m3-mul-div `p-error`, thẻ `div-order` | Khẳng định đổi chỗ sai | Nhân đổi chỗ được, chia thì không (không nói "chỉ đúng với phép nhân") | lessons/m3-mul-div/lesson.js | pass |
| `2c2d9d5` | m3-mul-div `p-array`, nhiệm vụ khám phá | Lời giải lệch cách đọc 6 × 4; điều kiện mảng mơ hồ | Lời giải khớp 6 × 4; nêu rõ hàng ≠ số chấm mỗi hàng, số kẹo chỉ là ví dụ | lessons/m3-mul-div/lesson.js | pass |
| `fcdf55f` | m3-data-tables thẻ `r-zero` | Số 0 khẳng định như dữ kiện thật | Đặt thành giả định | lessons/m3-data-tables/lesson.js | pass |
| `fcdf55f` | m3-data-tables (nhãn EN) | "piece" thiếu số nhiều | piece/pieces đúng ngữ cảnh | lessons/m3-data-tables/lesson.js, widgets.js | pass |
| `354c538` | p7-sound-reflection `p-farther` | Phản hồi lộ đáp án | Đổi thành câu hỏi gợi | lessons/p7-sound-reflection/lesson.js | pass |
| `354c538` | p7-sound-reflection (hình sơ đồ, keyPoint, callout) | Nét đứt bên phải ngắn hơn nét liền; thiếu điều kiện nghe vang | `M477 248h177` cho hai nét bằng nhau; keyPoint nêu 0,1 s / ~17 m / 340 m/s; callout model: hai vạch rời trên hình ≠ tiếng vang nghe được | lessons/p7-sound-reflection/lesson.js | pass |

## 2. Sửa theo codex-review.md (mục 2–3) — chỉ áp dụng lỗi còn tái hiện

Mỗi gạch đầu dòng: **ID** — lỗi tái hiện → nội dung đã sửa. Test: npm test pass tại từng commit.

### `fd11706` — s3-plant-parts (lesson.js + widgets.js)
- Hình cây non — nhãn "Lúc gieo hạt" không khớp hình → "Cây vừa nảy mầm".
- Đường thức ăn — "luôn đi xuống nuôi rễ" → thức ăn đi tới nơi cần (lên chồi, xuống rễ); `p-water-path` explain giới hạn theo hình đang theo dõi nước.
- Trao đổi khí — "thở như con" → qua lỗ nhỏ ở lá; đất cấp nước + chất khoáng, lá dùng ánh sáng tạo đường từ nước và CO₂.
- Hoa → quả — thiếu điều kiện → thụ phấn trước khi tạo quả; hạt khoẻ cần nước, không khí, đủ ấm để nảy mầm.
- `c-roots` — "chỉ rễ mới hút được nước" mâu thuẫn hoa cắm nước → "phần lớn nước" từ đất qua rễ.
- `p-whatif` (mất lá) — bỏ chất dự trữ → cây dùng phần dự trữ trong lúc mọc lá mới.
- `p-cup` — hình chỉ có nước màu → gợi ý đặt thêm cốc nước trong đối chứng.
- Callout model — tắt sáng dừng chấm ngay ≠ thật → nêu rõ tốc độ thay đổi trong mô hình.
- Thẻ `stem-job`, `flower-job`, `cut-roots`; widget: việc của hoa/quả, thông báo theo tổ hợp đất khô + mất rễ, nút "Đất khô (tua nhanh vài ngày)".

### `5b318d3` — s3-day-night (lesson.js + widgets.js)
- `p-whatif` (ngừng tự quay) — hướng chiếu thật đổi dần → nêu giả định "(mô hình giữ hướng nắng đứng yên)".
- `a-call` — lẫn múi giờ với giờ biểu kiến, cộng 12 sai chiều → đồng hồ bạn chậm 12 giờ thì trừ; sửa toàn bộ feedback + explain.
- "mọc ở đông, lặn ở tây" → "về phía đông / về phía tây"; đèn pin "gần một nửa"; `p-noon` giới hạn "trong mô hình ngày 12 giờ này".
- Widget: đĩa Mặt Trời hiện đúng mốc 6/18 (`sunInSky` hour >= 6 && <= 18), nhãn "Gần bình minh / Gần hoàng hôn", ghi chú chạng vạng.

### `c949d42` — m3-fractions (lesson.js + widgets.js)
- `p-error` — không nói Lan lấy miếng nào → Lan lấy miếng to nhất trong 1 miếng to + 2 miếng nhỏ bằng nhau.
- Widget `sizes()` — hình 1:2:3 có miếng giữa đúng bằng 1/3 nhưng báo sai → tỉ lệ 1:2:…:(n−1):(n+1), tổng n(n+1)/2 + 1, không miếng nào đúng 1/n; dạy "đếm số miếng thôi chưa đủ".
- `p-error`, `p-connect` (4:8), `a-size`, `a-group` — phản hồi lộ phép tính/kết luận → câu hỏi gợi tìm cái toàn thể, số nhóm, số viên mỗi nhóm.
- `a-size` explain + thẻ `whole` — "phải cùng một cái bánh" tuyệt đối → "chỉ nhìn phân số thì chưa biết miếng nào to hơn".

### `41e3f40` — m3-perimeter-area (lesson.js + widgets.js)
- Hook — 12 m nêu như tổng vật liệu → hai đoạn rào 12 m riêng cho hai mảnh.
- `a-garden` — diện tích chưa cố định số cây → hỏi "chỗ trồng rộng hơn".
- Nhiệm vụ `rope` — mơ hồ → "đổi cạnh ngang"; nhãn widget "Cạnh ngang / Cạnh dọc".
- Widget đếm hình — 1×5 và 5×1 tính hai lần, chuyển chế độ tự ghi → chuẩn hoá cặp cạnh (min×max) trước khi ghi, không tự ghi khi đổi chế độ.
- Chuỗi suy luận — "nhiều hàng hơn" thiếu số ô mỗi hàng → số hàng × số ô mỗi hàng; `c-area` trả "15 ô" (chưa cho diện tích một ô).

### `610cd9a` — p7-speed (lesson.js + widgets.js)
- Hook reveal, chuỗi, định nghĩa — "mỗi giây 4 m" như tốc độ tức thời → tốc độ trung bình = tổng s / tổng t; so về đích cần cùng lúc xuất phát, cùng quãng đường.
- Widget đua — "người xuất phát muộn phải chạy nhanh hơn" sai (A nghỉ 3 s vẫn có thể về cùng lúc B) → ghi chú so tốc độ trung bình từ lúc mỗi bạn xuất phát.
- `p-shape` — độ dốc nhìn phụ thuộc thang trục → nêu rõ các đoạn cùng hệ trục, cùng thang đo.
- `a-trip` — đáp án suy diễn "cho kịp giờ" không có trong đồ thị → "đi bộ, dừng 3 phút, rồi đi nhanh hơn".

### `a3d0365` — p7-braking (lesson.js)
- Hook — thiếu giả định → nêu phản ứng 1 s, độ giảm tốc bằng nhau giữa các lượt; reveal "khi lực hãm không đổi".
- `wet-max` — "tốc độ lớn nhất" ≠ ngưỡng liên tục → "trong các nút tốc độ".
- Chuỗi + callout myth + thẻ `link-friction` — bánh khoá cứng nêu như kết luận chung → giới hạn lốp + mặt đường thông thường, mất khả năng điều khiển; "mô hình coi tốc độ giữ nguyên khi phản ứng".
- `p-sort` — thiếu cố định yếu tố khác → "các yếu tố khác giữ nguyên".
- `p-connect` — mưa lẫn tầm nhìn → "(thời gian phản ứng không đổi)", hỏi riêng mặt đường ướt.
- `a-cross` — xe dừng chưa bảo đảm an toàn làn khác → quan sát cả các làn, chỉ qua khi an toàn.

### `edc6261` — p7-sound (lesson.js + widgets.js)
- dB khắp bài (text, keyPoint, thẻ `loudness`, nhãn hình, readout/nút widget) — nhầm độ to cảm nhận → "mức cường độ âm", đo "tại loa".
- "rắn nhanh nhất, rồi lỏng, rồi khí" → "thường rắn nhanh nhất"; nhãn Hz gắn với tần số.
- `p-graphs` — hai đồ thị khác tần số, biên độ chưa đủ kết luận độ to → nêu quy ước mô hình (chỉ so biên độ khi cùng tần số).
- `a-thunder` — thiếu vị trí ước tính → "Chỗ tia chớp cách con"; `a-whistle` — dưới 20 kHz vẫn giải thích được → còi 25 000 Hz, hỏi hệ quả người/chó.
- Mission rắc gạo — chưa chỉ mặt kín → rắc lên đáy kín.

### `eaaffef` — p7-reflection (lesson.js + widgets.js)
- Summary — "rất nhiều… như" gợi ý giấy và gương phản xạ cùng lượng → bỏ so sánh tuyệt đối; myth khuếch tán "được mô hình hoá như" vô số mặt nhỏ.
- `c-screen` (feedbacks), mục classify, nhãn widget màn chắn — "tối om / không ánh sáng nào" sai bản chất → "màn không hiện ảnh của vật"; tia phản xạ không đi thật qua vị trí ảnh.
- Widget lời nhắn — "Hai tia vào mắt" không khớp hình → "Tia phản xạ vào mắt… hai đường kéo dài (nét đứt) gặp nhau ở ảnh ảo"; kẹp nhãn x trong khung (W−105).

### `ba05854` — c7-atom (lesson.js + widgets.js)
- Callout model — gán 2,8,8,2 cho tổ hợp hạt tuỳ ý → chỉ nguyên tử trung hoà, trạng thái cơ bản, 20 nguyên tố đầu.
- Callout real (tay không xuyên bàn) — chỉ quy về lực đẩy → thêm giới hạn chồng lấn trạng thái electron.
- KeyPoint + thẻ `parts` — quên ngoại lệ hydrogen → hạt nhân hydrogen phổ biến chỉ có proton.
- `a-balloon` — "rất nhẹ" không giải thích chuyển electron → bỏ lập luận khối lượng, nêu electron chuyển giữa hai bề mặt khi cọ.
- Widget — "Xưởng đang trống" hiện cả khi còn neutron → phân biệt trống hẳn / chưa có proton.

### `2436e43` — c7-elements (lesson.js + widgets.js)
- Widget bí ẩn — chọn He thay Ne/Ar hoặc thay nhóm IIA báo sai → nhánh He riêng: lớp thứ nhất đầy với 2, He thuộc VIIIA (cả nhánh sai cột và đúng cột).
- `c-place` — phản hồi sai tiết lộ cả hai số (3, 6) → nhắc phân biệt số lớp với số electron ngoài, bé tự đếm.
- B, Si tô như phi kim → ghi chú quy ước bảng rút gọn (tính trung gian).

### `295f463` — c7-molecules (lesson.js + widgets.js)
- Reveal + thẻ `melting` — gộp nóng chảy / thắng lực liên phân tử / caramel hoá → đường ngả nâu là biến đổi hoá học (caramel hoá), tách khỏi nóng chảy.
- Chuỗi — gán ổn định cho ion riêng lẻ → ổn định của cả mạng tinh thể.
- Quy tắc octet — nêu như định luật → giới hạn ví dụ nhóm A đang học; đếm "6 electron riêng + 2 cặp chung = 8" → "6 electron riêng + 2 electron của cặp chung = 8".
- Callout "đơn vị công thức" — lẫn tinh thể ion với chất gồm phân tử → NaCl dùng đơn vị công thức, 58,5 amu.
- `a-salt-field` — thiếu quá trình → nước bay hơi, dung dịch đậm lên rồi muối kết tinh; mission đường có thể kết tinh tuỳ độ ẩm/nồng độ/thời gian.
- Widget thông báo muối — hiện cả khi ghép MgO → gọi đúng NaCl/MgO theo ion đã vẽ.

### `857eaca` — c7-valence (lesson.js + widgets.js)
- Callout model + thẻ `rule` — mô hình đếm tay áp quá rộng → quy ước đếm ngay cả cộng hoá trị (CO phức tạp), giới hạn hợp chất hai nguyên tố.
- H₂O "không hạt nào mang điện" → "phân tử có tổng điện tích bằng 0" (không phủ nhận phân cực).
- H₂O₂ lẫn với dung dịch → gọi hydrogen peroxide; oxy già là dung dịch (warning + thẻ `coef`).
- `p-iron-ii` — gán gỉ sắt công thức oxide khan → hỏi trực tiếp iron(II) oxide dạng tối giản; phản hồi Fe₂O₂ đưa sẵn tỉ lệ → hỏi ước chung.
- `p-percent` — dung sai 0,2 nhận đáp án sai hàng phần mười → 0,05 (chấp nhận 82,4).
- Widget "Luôn lấy tỉ lệ tối giản" khẳng định chất tồn tại → "Mô hình cân bằng tay:".

### `ee1036e` — m7-angles (lesson.js + widgets.js)
- `c-proof` — hai bước tiền đề độc lập, đổi chỗ vẫn đúng → chốt thứ tự trình bày bắt đầu từ AOB.
- Kéo thật — "nằm trên hai đường thẳng", "cắt đều" → mô hình mỗi nửa kéo là thanh thẳng qua chốt; hỏi hai góc mở thay đổi thế nào.
- Myth + `p-sort` — kề chỉ cần chung cạnh; đối đỉnh chỉ cần bằng nhau → phần trong không chồng nhau, hai cặp tia đối; quạt ba nan cho hai góc 40°, tờ giấy cho góc 100°.
- `p-fan` — "từ 1° đến 179°" → khoảng mở 0°–180°; `p-multi` — "hai góc kề bù mới cộng 180°" → hai góc không kề vẫn có thể bù; nêu cách nhận kề bù trong hình, thứ tự quanh O.
- `a-measure` — "định lí cho số đúng", góc giấy A4 đo cả bốn góc → nêu sai số, dùng thước đo góc, góc giấy chỉ thử gần 90°.
- Nhiệm vụ xếp góc + widget — "ít nhất 3 vị trí" mơ hồ, nhãn đọc màn hình cố định VI → nêu điều kiện đếm, nhãn theo ngôn ngữ hiện tại; thẻ `myth-sum` sửa tương ứng.

### `b08ad51` — m7-parallel (lesson.js + widgets.js)
- `figCompute` — `gamma:72, tilt:3` dựng ∠5 = 69° lệch nhãn 75° → `tilt:-3`.
- `a-eye` — đo tròn 70° = 70° chưa chắc bằng nhau → số đo chính xác giả định cho câu định lí; đo thật kết luận trong giới hạn sai số, cần đo hai góc.
- `p-reverse` — "110° chỉ đúng với góc kề bù" → "110° có thể xảy ra, nhưng chưa có dữ kiện để suy ra".
- `p-multi` — hai lựa chọn bị chấm sai lại đúng khi c vuông góc → thêm giả thiết c không vuông góc.
- Myth "lệch 1°" — giao điểm ngoài khung → 10°; "khoảng cách giữa hai đường" → khoảng cách từ Q đến a, đo vuông góc.
- Thuật ngữ + `figMap` + alt `p-recog-f` — thiếu tên cặp góc, alt sai phía sau khi lật, ô Đồng vị gắn ∠7 → cặp đồng vị / so le trong cụ thể, đánh dấu ∠1–∠5, sửa alt.
- "Thanh chắn c" dễ hiểu thành chắn đường tàu → "thanh tà vẹt c".

### `d6de5b5` — p7-friction (lesson.js + widgets.js; bài không có trong report, rà bổ sung)
- `p-error` (2 phương án sai), `p-area`, `a-lock` — phản hồi lộ đáp án → câu hỏi gợi ("ma sát nghỉ đang làm gì?", "lực ngang nào cân bằng?", "xem lại sổ ghi", "mũi tên đỏ thay đổi thế nào?").
- `figZoom` — hai mặt gồ ghề không cài vào nhau → răng lệch pha thật (`jag(...,1)`), khớp tiêu đề.
- `figWalk` alt — "Mũi tên xanh" mơ hồ → "xanh dương" + chú thích mũi tên xanh lá.
- Widget — bánh xe đứng yên bị gọi ma sát lăn → nghỉ là ma sát nghỉ (`kind: pull > 0 ? 'static' : 'none'`).
- Sổ ghi `recordSlip` — in lực giới hạn thay vì lực kéo thật lúc trượt → in `fmt(pull)`, bỏ "khoảng/about"; `fmt` dùng dấu phẩy thập phân ở chế độ VI.

### `93b0974` — rà chéo lần cuối với codex-review (4 bài)
- c7-elements (chuỗi, explain `c-place`, thẻ `period`, nhãn hình, callout tip, widget He) — "lớp 3 đầy ở 8" sai sức chứa thật → lớp 1 tối đa 2, lớp 2 tối đa 8; lớp 3 sau 8 electron thì electron tiếp theo mở lớp mới **dù chưa đầy hẳn** (phạm vi 20 nguyên tố đầu); khí hiếm "cách xếp rất bền (8, helium 2)" thay cho "đã đầy".
- p7-reflection (callout model) — thiếu điều kiện môi trường → "Ánh sáng đi thẳng trong môi trường đồng đều; bài này coi không khí quanh gương là đồng đều."
- p7-sound `p-bell` (feedback đúng) — bỏ đường truyền qua giá đỡ → "chút âm còn lại có thể theo dây treo và đế chuông truyền ra".
- c7-atom (thẻ `empty`, widget readout) — "Vài hạt bật lại" quá thường → "Rất hiếm hạt bật lại"; nhãn "Các lớp electron (mô hình đơn giản)".

## 3. Không cần sửa (không tái hiện ở bản hiện tại)

Codex rà một bản cũ; các mục sau đã đúng sẵn trong bản hiện tại (đã kiểm tra trực tiếp file):

- **m3-fractions hook (report dòng 79)**: đề đã có "cắt thành 2 phần **bằng nhau** / 4 phần **bằng nhau**".
- **m3-perimeter-area myth (dòng 85)**: đã có phản ví dụ đúng — 5×1 (chu vi 12, diện tích 5) so với 3×2 (chu vi 10, diện tích 6): chu vi lớn hơn nhưng diện tích bé hơn.
- **p7-reflection câu đường ướt loá mắt (dòng 29, lesson.js:411–415)**: đáp án đúng đã tách ánh đèn mình hắt đi tiếp (đường tối) và đèn xe đối diện phản xạ gương vào mắt (loá); phản bác "nước hút hết ánh sáng" đã dùng chính hiện tượng loá.
- **p7-braking p-sort (dòng 18)**: mục "Đang đổ dốc" đã nêu trọng lực kéo xe về phía trước; mục mưa là "Mặt đường ướt" chỉ nói ma sát (không lẫn tầm nhìn); prompt đã cố định các yếu tố khác (sửa thêm ở `a3d0365`).
- **p7-speed "tối thiểu" (dòng 13)**: đề đã hỏi rõ dữ kiện tối thiểu (quãng đường + thời gian từng bạn), các phương án loại trừ rõ ràng; phần thang trục đã sửa ở `p-shape` (`610cd9a`).
- **c7-atom tán xạ alpha (dòng 39)**: chuỗi suy luận đã đúng (hầu hết đi thẳng, rất hiếm bật ngược); "bị chặn gần hết" chỉ xuất hiện trong phản biện giả định ("nếu nguyên tử đặc…"), không phải khẳng định; callout real đã nêu electron ở vỏ. Phần còn sót ("Vài hạt bật lại" ở thẻ) đã sửa ở `93b0974`.
- **c7-molecules "mang đủ tính chất hoá học của chất" (dòng 49)**: trùng định nghĩa phân tử trong SGK KHTN 7 → giữ nguyên; phần tinh thể ion đã xử lý bằng callout "đơn vị công thức" (`295f463`).
- **"Kiểm tra bản hiện có" (thiếu package.json, git, e2e)**: không áp dụng — bản hiện tại có đủ, `npm test` chạy bình thường.
- Các mục đã kiểm tra và thấy đúng, không đụng: m3-data-tables (khoá/số tổng, hình học tô màu, điều kiện nhiệm vụ, nhãn aria), m3-mul-div (phép tính theo khoá, p-order tăng dần, số chấm hình, kẹp mô hình), p7-sound-reflection (343 m/s công khai, 35/175 ms, 12 MCQ không trùng, điều kiện nhiệm vụ), p7-friction (quy ước hook, khoá p-order, dung sai dấu phẩy p-number, hình figBrake/figMap, a-rain/c-static/c-truck/p-slope/p-double/a-increase/p-sort, điều kiện khám phá, nhãn thanh trượt song ngữ).

## 4. Nội dung còn thiếu / ngoài phạm vi

| Mục | Trạng thái |
|---|---|
| Bài 20 KHTN 7 KNTT "Chế tạo nam châm điện đơn giản" | **Đã soạn xong** (`p7-electromagnet`), chờ Codex thêm hàng manifest (mục 5 dưới) |
| Bài 1 KHTN 7 (kĩ năng học tập) | Chưa có, ngoài thời lượng đợt này |
| Sinh học Bài 21–42 | Chưa đưa vào đề ôn — chờ đề cương của trường (theo brief) |
| Chùm sáng, vùng tối, vùng nửa tối | Ghi chú của Codex: đủ phạm vi cho một bài riêng sau `p7-reflection`; chưa soạn |
| p7-sound: biểu tượng tai để quan sát trễ âm mẫu | Chưa thêm (mức nhẹ); nhãn "tại loa" đã đủ rõ nghĩa |
| Đối chiếu thuật ngữ SGK chuyên sâu; kiểm tra phát video/PhET, Safari/Edge, tương phản AA | Chưa làm — cần thiết bị/trình duyệt thật, ngoài phạm vi offline đợt này |

## 5. Bài mới `p7-electromagnet` — bàn giao cho Codex

Commit `7f5428e`. File: `lessons/p7-electromagnet/lesson.js`, `lessons/p7-electromagnet/widgets.js`, `tests/p7-electromagnet.test.js`.

Nội dung: 7 bước đủ; mô phỏng tự viết `p7-electromagnet/bench` (quấn dây quanh lõi, pin + công tắc, kẹp giấy, la bàn); 2 hình SVG tự vẽ (hook, sơ đồ summary); 11 câu chấm điểm (7 practice + 4 apply, đủ find-error / what-if / connect, mỗi phương án có feedback riêng, không lộ đáp án); 8 thẻ review; 2 video dạng **link tìm kiếm** (chưa xác minh video cụ thể, đúng brief); callout model nêu mọi quy ước (điện trở không đổi, lực từ = hệ số lõi × vòng × pin theo đơn vị quy ước, kẹp = floor(lực từ / 20) tối đa 12, gỗ = không khí, sắt non mất từ khi ngắt); warning an toàn (1–2 pin 1,5 V, dây bọc, người lớn, không đoản mạch, không dùng điện lưới). Không sao chép hình/câu/lời sách.

### 5.1. Hàng manifest đề xuất (workers không tự sửa manifest)

Chèn ngay sau hàng `p7-magnet` (hiện ở dòng 41–44 của `lessons/manifest.js`):

```js
{ id: 'p7-electromagnet', grade: 7, subject: 'physics', owner: 'Qoder',
  title: { vi: 'Chế tạo nam châm điện đơn giản', en: 'Build a simple electromagnet' },
  ref: { vi: 'KHTN 7 · Bài 20', en: 'Science 7 · Lesson 20' },
  prerequisites: ['p7-magnet'], related: [] },
```

`KL.registerLesson` từ chối id chưa có trong manifest, nên bài chưa hiện trong app cho tới khi thêm hàng này. Test mô hình tự tiêm hàng tạm (xem 5.2) nên vẫn chạy trước khi Codex thêm.

### 5.2. Test mô hình riêng

`tests/p7-electromagnet.test.js` — 8 test, chạy trong `npm test`:
1. `KL.validate.lesson` + `validate.manifest` trả `[]` (sau khi tiêm hàng đề xuất).
2. Id nhiệm vụ explore khớp widget: `['cells','core','flip','off','turns']`.
3. Ngắt công tắc ⇒ strength = 0, clips = 0, kim la bàn 90° với mọi cấu hình.
4. Đơn điệu theo vòng dây và số pin; strength(40,2) = 2 × strength(40,1).
5. Sắt > gỗ; gỗ = không khí.
6. Clips nguyên 0…12 trên toàn lưới thanh trượt; clips(20,1,iron) = 1; clips(80,3,iron) = 12.
7. Đảo chiều dòng ⇒ cực đổi (S/N ↔ N/S), kim 0° ↔ 180°.
8. Kẹp giá trị: vòng 0→20, 999→80, 34→30; pin 0→1, 9→3, 2,4→2.

Hàng tiêm trong test trở thành no-op khi Codex thêm hàng thật vào manifest (test kiểm tra `if (!KL.nodes[ROW.id])`). Lưu ý kỹ thuật: object/array tạo trong vm context khác prototype, test so sánh bằng `JSON.stringify`.

### 5.3. Thao tác để Codex bổ sung driver (tests/e2e)

Widget `p7-electromagnet/bench`, SVG 720×330, trạng thái đầu `{turns:20, cells:1, core:'iron', on:true, reversed:false}`. Selector theo `data-role`:

| Nhiệm vụ (id) | Điều kiện hoàn thành | Thao tác driver |
|---|---|---|
| `turns` | ≥3 giá trị vòng khác nhau, lõi sắt + đang bật | Kéo thanh trượt `[data-role="turns"]` qua ≥3 mốc (20→40→60→80, bước 10) |
| `cells` | cells = 3, lõi sắt + đang bật | Kéo `[data-role="cells"]` lên 3 |
| `core` | đã thử lõi khác sắt rồi quay lại sắt, đang bật | Bấm nút trong `[data-role="core"]` có `data-value="wood"` (hoặc `"air"`), rồi `"iron"` |
| `flip` | đảo chiều khi đang bật | Bấm `[data-role="flip"]` lúc công tắc đóng |
| `off` | ngắt công tắc sau khi đang hút ≥1 kẹp | Bấm `[data-role="switch"]` (mở) khi clips > 0 |

Model thuần để assert: `KL.widgets['p7-electromagnet/bench'].model` — `strength(turns,cells,core,on)`, `clips(...)`, `poles(reversed)`, `needle(reversed,on)` (90 = chỉ Bắc khi tắt), `clampTurns/clampCells`, hằng `TURNS_MIN/MAX/STEP`, `CELLS_MIN/MAX`, `CORES`, `CLIP_UNIT`, `CLIP_MAX`. Kim la bàn dùng quy ước toán học của `KL.svg.polar` (90° hướng lên).

## 6. Danh sách commit của Qoder (nhánh `qoder-noi-dung`)

`a2ec156` đề ôn (la bàn, năng lượng) · `fd11706` cây lớp 3 · `5b318d3` ngày đêm · `c949d42` phân số · `41e3f40` chu vi diện tích · `610cd9a` tốc độ · `a3d0365` quãng đường dừng · `edc6261` âm thanh · `eaaffef` phản xạ ánh sáng · `ba05854` nguyên tử · `2436e43` nguyên tố · `295f463` phân tử · `857eaca` hoá trị · `ee1036e` góc · `b08ad51` song song · `3e494c2` bốn lời giải cuối bài · `2c2d9d5` nhân chia · `fcdf55f` bảng số liệu · `354c538` phản xạ âm · `d6de5b5` ma sát · `7f5428e` Bài 20 nam châm điện · `93b0974` rà chéo lần cuối · (tài liệu này).

Kết quả kiểm thử cuối: `npm test` → **193 tests, 193 pass, 0 fail**.