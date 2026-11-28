# DISPATCH — Kid Learning App v1

Cách dùng: với mỗi gói, phiên chính gửi cho worker **ĐOẠN MỞ ĐẦU CHUNG + PROMPT của gói** (dán nguyên văn, nối liền). Worker không có ngữ cảnh nào khác.

## Bảng gói việc

| Đợt | Gói | Model | File được sửa | Phụ thuộc |
|---|---|---|---|---|
| 1 | Opus-A | Opus | `lessons/p7-speed/*`, `lessons/p7-braking/*`, `tests/p7-speed.test.js`, `tests/p7-braking.test.js` | lõi (xong) |
| 1 | Opus-B | Opus | `lessons/p7-sound/*`, `lessons/p7-reflection/*`, `tests/p7-sound.test.js`, `tests/p7-reflection.test.js` | lõi |
| 1 | Opus-C | Opus | `lessons/c7-atom/*`, `lessons/c7-elements/*`, `tests/c7-atom.test.js`, `tests/c7-elements.test.js` | lõi |
| 1 | Opus-D | Opus | `lessons/c7-molecules/*`, `lessons/c7-valence/*`, `tests/c7-molecules.test.js`, `tests/c7-valence.test.js` | lõi (chỉ cần biết phạm vi c7-atom/c7-elements ghi trong prompt) |
| 1 | Sonnet-A | Sonnet | `lessons/m7-angles/*`, `lessons/m7-parallel/*`, `tests/m7-angles.test.js`, `tests/m7-parallel.test.js` | lõi |
| 2 | Sonnet-B | Sonnet | `lessons/m3-mul-div/*`, `lessons/m3-fractions/*`, `lessons/m3-perimeter-area/*`, `tests/m3-*.test.js` | lõi |
| 2 | Sonnet-C | Sonnet | `lessons/s3-plant-parts/*`, `lessons/s3-day-night/*`, `tests/s3-*.test.js` | lõi |
| 3 | Sonnet-E2E | Sonnet | `tests/e2e/full.js`, `docs/screenshots/e2e-*.png`, `docs/requests/Sonnet-E2E.md` | mọi gói đợt 1–2 xong |
| 4 | Fable (ráp + rà) | Fable | lõi, manifest, xử lý `docs/requests/*` | đợt 3 |

Đợt 1 chạy song song 5 gói (toàn bộ lớp 7 — trọng tâm). Đợt 2 chạy song song 2 gói lớp 3 (có thể bắt đầu ngay khi đợt 1 còn chạy nếu còn chỗ; không gói nào đụng file của gói khác). Mọi gói ngoài file liệt kê còn được ghi: `scratchpad/<gói>/**`, `docs/requests/<gói>.md`, `docs/screenshots/<gói>-*.png`.
Cổng server thử (chỉ khi thật cần; mặc định dùng file://): Opus-A 8101, Opus-B 8102, Opus-C 8103, Opus-D 8104, Sonnet-A 8105, Sonnet-B 8106, Sonnet-C 8107, Sonnet-E2E 8108.

---

## ĐOẠN MỞ ĐẦU CHUNG (dán trước mọi prompt của đợt 1–2)

```
Bạn là một worker trong dự án "Kid Learning App" tại /home/claude/kid-learning: web tĩnh song ngữ Việt–Anh dạy Toán và Khoa học cho hai anh em (lớp 7 và lớp 3) theo kiểu hiểu tận gốc, không học vẹt. Phần lõi và một bài mẫu đã xong và đã test. Việc của bạn: viết trọn vẹn các bài học được giao, chất lượng ngang bài mẫu.

ĐỌC TRƯỚC, THEO THỨ TỰ (bắt buộc, trước khi viết dòng nào):
1. docs/BRIEF.md — yêu cầu gốc của người dùng.
2. docs/SPEC.md — đọc kỹ mục 3 (schema bài), 5.2 (luật widget), 5.4 (bộ SVG), 6, 7, 8 (quy ước nội dung), 9 (test).
3. lessons/p7-friction/lesson.js và lessons/p7-friction/widgets.js — BÀI MẪU CHUẨN VÀNG. Noi theo cấu trúc, độ sâu, cách viết phản hồi cho từng đáp án, cách tách model thuần của widget. Không chép câu chữ.
4. tests/p7-friction.test.js, tests/e2e/lib.js, tests/e2e/smoke.js — cách test.
5. docs/CURRICULUM.md — mục lục SGK KHTN 7 KNTT và tài liệu tham chiếu. Chỉ dùng để bám đúng phạm vi, thứ tự, thuật ngữ.
Muốn xem app chạy: node tests/e2e/smoke.js rồi xem ảnh docs/screenshots/core-*.png.

QUY TẮC CỨNG:
- CHỈ sửa file của gói mình (liệt kê trong prompt). Tuyệt đối không sửa js/, css/, index.html, lessons/manifest.js, tests/helpers.js, tests/core.test.js, tests/lessons.test.js, tests/e2e/lib.js, tests/e2e/smoke.js, file của gói khác. Cần lõi thay đổi (thiếu loại câu hỏi, lỗi lõi, muốn đổi tên/prerequisites trong manifest): ghi vào docs/requests/<gói>.md (mô tả, lý do, đề xuất) và tự xoay trong file của mình.
- Mỗi bài = đúng 2 file đã có sẵn dạng placeholder: lessons/<id>/widgets.js và lessons/<id>/lesson.js. Thay toàn bộ nội dung, giữ nguyên tên. id bài lấy đúng từ manifest.
- Thư mục tạm riêng: scratchpad/<gói>/ (script thử, ghi chú). Không để file tạm ở nơi khác.
- App phải chạy khi double-click index.html (file://): không ES module, không import/export, không fetch/XHR, không thư viện ngoài, không CDN, không ảnh bitmap, không emoji trong nội dung. Mỗi file bọc IIFE như bài mẫu.
- Mọi chuỗi hiển thị là { vi, en }. Tiếng Việt là chính; tiếng Anh tự nhiên, đúng thuật ngữ quốc tế.
- ĐỘ CHÍNH XÁC KHOA HỌC LÀ RÀNG BUỘC SỐ 1. Không chắc thì tra cứu bằng WebSearch/WebFetch hoặc bỏ ý đó. Chỗ nào là mô hình đơn giản hoá phải nói rõ (callout kind 'model'). Số liệu minh hoạ trong mô phỏng phải ghi là minh hoạ.
- KHÔNG CHÉP nội dung có bản quyền: không chép lời văn, ví dụ, bài tập, hình của SGK, Khan Academy, Mathigon, Brilliant, CK-12, OpenSciEd, PhET. Tự viết, tự vẽ SVG. Không dùng nhân vật/hình ảnh có bản quyền. Có thể mượn CÁCH mở bài bằng hiện tượng của OpenSciEd, không mượn câu chữ.
- VIDEO YOUTUBE: KHÔNG BỊA LINK. Chỉ khai kind:'video' sau khi kiểm chứng: tìm bằng WebSearch, rồi WebFetch tới https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json và thấy title + author_name khớp nội dung; ghi verified:'<ngày kiểm YYYY-MM-DD>'. Không kiểm chứng được thì dùng kind:'search' với url https://www.youtube.com/results?search_query=<từ khoá đã encodeURIComponent>. Mỗi bài ≥1 mục tiếng Việt và ≥1 mục tiếng Anh; ưu tiên Khan Academy (tiếng Việt nếu có) và kênh giáo dục uy tín; cố gắng có ít nhất 1 video đã kiểm chứng mỗi bài; xếp video dễ hiểu nhất lên đầu.
- PhET (tuỳ chọn, chỉ là phần phụ): chỉ khai explore.phet sau khi WebFetch thấy https://phet.colorado.edu/sims/html/<sim>/latest/<sim>_vi.html tồn tại (không có thì thử _en và đặt locale:'en'; không có cả hai thì bỏ). Lõi tự ghi công CC BY 4.0 và tự lo trạng thái mất mạng.
- Mỗi bài BẮT BUỘC có widget khám phá tự viết chạy offline (SVG + KL.svg), có mô hình thuần gắn ở factory.model, điều khiển có data-role để test lái được, nhiệm vụ auto gọi ctx.done('<id>'). Bước 4 phải có sơ đồ tóm tắt SVG tự vẽ. Nên có thêm 1–3 hình SVG ở bước 3/6.
- Mỗi bài xử lý ≥2 ngộ nhận phổ biến; mọi lựa chọn sai có phản hồi giải thích vì sao cách nghĩ đó sai (SPEC mục 8).

TIÊU CHÍ XONG (tự kiểm trước khi báo cáo):
1. npm test xanh (gồm tests/lessons.test.js kiểm bài của bạn bằng validator, và tests/<id>.test.js bạn viết cho model của từng widget, có kiểm tính đúng khoa học).
2. node tests/e2e/smoke.js vẫn xanh.
3. Viết scratchpad/<gói>/e2e.js dùng tests/e2e/lib.js (open, pickProfile, runLesson, assertNoHScroll, shot): mỗi bài đi hết 7 bước qua giao diện thật ở 1280×800 và 390×844, trong đó hàm explore(page) lái widget bằng thao tác thật để MỌI nhiệm vụ auto tự tick; không lỗi console (mảng errors rỗng); không cuộn ngang. Lưu ảnh docs/screenshots/<gói>-<id>-<bước>-desktop.png và ...-phone.png (ít nhất các bước explore, why, summary). Tự mở ảnh ra xem: chữ không đè nhau, hình rõ, song ngữ không tràn. Không chụp được thì nói rõ đã kiểm bằng cách nào.
4. Tự rà khoa học từng câu hỏi/đáp án một lượt cuối như một giáo viên khó tính; rà tiếng Anh.
Lưu ý: muốn bài có prerequisites mở khoá trong e2e, gọi trước page.evaluate(() => { KL.store.active().unlockAll = true; KL.store.save(); }).

BÁO CÁO CUỐI (≤15 dòng, không dán code): các bài đã làm; widget của mỗi bài (1 dòng/bài); video nào đã kiểm chứng và bằng cách nào, mục nào là link tìm kiếm; PhET nào đã dùng; kết quả npm test và e2e; ảnh đã lưu; điều chưa kiểm được; các yêu cầu đã ghi vào docs/requests/<gói>.md; chỗ nào bạn còn ngờ về độ chính xác khoa học.
```

---

## PROMPT — Opus-A (Opus) · Vật lý 7: tốc độ

```
GÓI: Opus-A. File của bạn: lessons/p7-speed/{widgets,lesson}.js, lessons/p7-braking/{widgets,lesson}.js, tests/p7-speed.test.js, tests/p7-braking.test.js, scratchpad/Opus-A/, docs/requests/Opus-A.md, docs/screenshots/Opus-A-*.png. Cổng thử nếu cần: 8101.
Người học: bé lớp 7, SGK KHTN 7 Kết nối tri thức, Chương III Tốc độ.

BÀI 1 — p7-speed "Tốc độ chuyển động / Speed" (phạm vi KHTN 7 Bài 8–10; không prerequisites)
Ý cốt lõi cần bé tự rút ra: muốn biết ai nhanh hơn phải so quãng đường đi trong CÙNG thời gian (hoặc thời gian cho CÙNG quãng đường) → tốc độ = quãng đường đi được trong một đơn vị thời gian, v = s/t xuất hiện ở CUỐI lập luận; đơn vị m/s và km/h, vì sao 1 m/s = 3,6 km/h (suy ra, không cho sẵn); tốc độ trung bình khác tốc độ ở từng thời điểm; cách đo tốc độ (đồng hồ bấm giây + thước; cổng quang điện; thiết bị "bắn tốc độ") ở mức ý tưởng; đồ thị quãng đường – thời gian: đọc đồ thị, đường dốc hơn là nhanh hơn, đoạn nằm ngang là đứng yên.
Gợi ý mở bài: hai bạn chạy, một bạn chạy xa hơn nhưng lâu hơn — ai nhanh hơn? (trực giác hay chọn người chạy xa hơn).
Gợi ý widget (tự quyết): đường đua 2 vật, bé chỉnh tốc độ/thời gian xuất phát, cho chạy, đồ thị s–t vẽ dần theo thời gian thực; nhiệm vụ kiểu "làm cho hai xe về đích cùng lúc dù xuất phát lệch", "tạo một đoạn đồ thị nằm ngang", "đọc từ đồ thị xem ai nhanh hơn".
Ngộ nhận cần xử lý: đi xa hơn = nhanh hơn; đồ thị s–t là hình dạng con đường (đồ thị đi lên không có nghĩa là lên dốc); đường đồ thị cao hơn = nhanh hơn (đúng ra là dốc hơn); nhầm tốc độ trung bình với trung bình cộng các tốc độ.
Bẫy chính xác: cấp này dùng "tốc độ" (speed), không dùng "vận tốc" (velocity) và không nói về hướng; đổi đơn vị phải đúng; đồ thị s–t của chuyển động một chiều không bao giờ đi xuống.
PhET: có thể không có sim HTML5 phù hợp — nếu không tìm được bản đã kiểm chứng thì bỏ.

BÀI 2 — p7-braking "Tốc độ và an toàn giao thông / Speed and road safety" (KHTN 7 Bài 11; prerequisites: p7-speed, p7-friction)
Đây là nút nối hai bài trước: đọc kỹ bài mẫu p7-friction (ma sát lốp–đường, đường ướt, bánh khoá cứng) để nối tiếp, không lặp lại.
Ý cốt lõi: từ lúc thấy nguy hiểm đến lúc xe dừng gồm 2 đoạn: quãng đường phản ứng (xe vẫn chạy nguyên tốc độ trong thời gian phản ứng → = tốc độ × thời gian phản ứng, dùng đúng v = s/t của bài trước) và quãng đường phanh (phụ thuộc tốc độ và ma sát lốp–đường). Tốc độ gấp đôi → quãng đường phản ứng gấp đôi nhưng quãng đường phanh tăng nhiều hơn gấp đôi (khoảng gấp bốn với cùng lực hãm — nêu là kết quả của mô hình lực hãm không đổi, có callout 'model'; không cần chứng minh bằng công thức năng lượng). Từ đó: vì sao có giới hạn tốc độ, vì sao phải giữ khoảng cách an toàn và tăng khoảng cách khi trời mưa, vì sao mất tập trung (điện thoại) làm tăng quãng đường phản ứng chứ không phải quãng đường phanh.
Gợi ý widget: xe chạy tới vạch có chướng ngại; bé chỉnh tốc độ, mặt đường (khô/ướt — dùng lại ý ma sát), thời gian phản ứng; hiển thị hai đoạn bằng hai màu trên đường và so với khoảng cách tới chướng ngại; nhiệm vụ "tìm tốc độ lớn nhất vẫn dừng kịp trên đường ướt", "gấp đôi tốc độ và so hai đoạn".
Ngộ nhận: phanh là dừng ngay; đi nhanh gấp đôi chỉ cần khoảng cách gấp đôi; người phản xạ nhanh thì không cần giữ khoảng cách; đường ướt chỉ làm trơn khi phanh gấp.
Bẫy chính xác: thời gian phản ứng điển hình khoảng 1 giây (dao động) — ghi là xấp xỉ; không chép bảng số liệu của SGK hay luật — nếu nêu quy định tốc độ/khoảng cách của Việt Nam phải tra nguồn và ghi "theo quy định hiện hành, có thể thay đổi", hoặc không nêu số. Số trong mô phỏng ghi là minh hoạ.
Bắt buộc: summary.links giải thích mối nối tới p7-speed và p7-friction; có ≥1 câu kind 'connect' buộc dùng cả hai bài trước; thẻ ôn có thẻ nối kiến thức.
```

## PROMPT — Opus-B (Opus) · Vật lý 7: âm thanh và ánh sáng

```
GÓI: Opus-B. File của bạn: lessons/p7-sound/{widgets,lesson}.js, lessons/p7-reflection/{widgets,lesson}.js, tests/p7-sound.test.js, tests/p7-reflection.test.js, scratchpad/Opus-B/, docs/requests/Opus-B.md, docs/screenshots/Opus-B-*.png. Cổng thử nếu cần: 8102.
Người học: bé lớp 7, SGK KHTN 7 Kết nối tri thức, Chương IV Âm thanh và Chương V Ánh sáng.

BÀI 1 — p7-sound "Sóng âm, độ to và độ cao / Sound waves, loudness and pitch" (KHTN 7 Bài 12–13; không prerequisites)
Ý cốt lõi: mọi nguồn âm đều đang dao động; dao động của nguồn làm các phần tử môi trường bên cạnh dao động theo, cứ thế lan đi → sóng âm; các phần tử chỉ dao động tại chỗ, thứ truyền đi là dao động (và năng lượng), không phải không khí bay từ loa tới tai; âm truyền được trong chất rắn, lỏng, khí, không truyền trong chân không; biên độ dao động lớn → âm to (đơn vị dB chỉ giới thiệu); tần số = số dao động trong 1 giây (Hz), tần số lớn → âm cao (bổng), nhỏ → âm thấp (trầm).
Gợi ý mở bài: gảy dây thun/dây đàn; hoặc "ngoài vũ trụ có nghe được tiếng nổ không?".
Gợi ý widget: một hàng hạt không khí trước màng loa; bé chỉnh biên độ và tần số của màng, thấy các vùng nén–dãn lan đi trong khi một hạt được tô màu chỉ lắc tại chỗ; kèm đồ thị dao động của hạt đó; nút "hút hết không khí". Có thể thêm âm thật bằng Web Audio API (OscillatorNode) CHỈ khi bé bấm nút, âm lượng thấp, có nút tắt, bọc try/catch, và bài vẫn học được khi không có âm.
Ngộ nhận: không khí bay từ nguồn tới tai; âm to thì truyền nhanh hơn/cao hơn; nhầm độ to với độ cao; âm truyền được trong chân không; đồ thị dao động hình sin là hình dạng thật của sóng âm (sóng âm trong không khí là sóng dọc — đồ thị chỉ là cách biểu diễn; nói rõ).
Bẫy chính xác: tốc độ âm trong không khí khoảng 340 m/s ở nhiệt độ thường (xấp xỉ); nói chung rắn > lỏng > khí; tai người nghe khoảng 20 Hz – 20 000 Hz (xấp xỉ, thay đổi theo tuổi); độ to cảm nhận còn phụ thuộc khoảng cách tới nguồn; không lấn sang Bài 14 (phản xạ âm) ngoài một câu liên hệ.
PhET ứng viên (phải kiểm chứng): sound-waves, wave-on-a-string.

BÀI 2 — p7-reflection "Sự phản xạ ánh sáng / Reflection of light" (KHTN 7 Bài 15–17; không prerequisites; related: m7-angles)
Ý cốt lõi: ta nhìn thấy một vật khi có ánh sáng từ vật đó truyền vào mắt (mắt không phát ra tia nhìn); mô hình tia sáng (đường thẳng có mũi tên — là mô hình); định luật phản xạ: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới, góc phản xạ bằng góc tới, cả hai góc đo từ PHÁP TUYẾN; phản xạ gương và phản xạ khuếch tán (từng tia vẫn tuân theo định luật, bề mặt gồ ghề nên pháp tuyến mỗi chỗ một hướng) — nối nhẹ sang hình "bề mặt phóng to gồ ghề" của bài p7-friction nếu hợp; ảnh qua gương phẳng: ảnh ảo, không hứng được trên màn, lớn bằng vật, cách gương bằng khoảng cách từ vật tới gương — dựng ảnh từ hai tia phản xạ kéo dài để bé thấy VÌ SAO.
Gợi ý mở bài: vì sao nhìn thấy mặt mình trong gương mà không thấy trong tờ giấy trắng dù giấy cũng hắt sáng? Hoặc: gương cao bao nhiêu thì soi được cả người?
Gợi ý widget: đèn laze kéo được chiếu vào gương, hiện pháp tuyến, hai góc với số đo cập nhật; công tắc đổi gương phẳng ↔ mặt gồ ghề (nhiều tia song song); chế độ "ảnh trong gương": kéo vật, thấy các tia vào mắt và đường kéo dài nét đứt hội tụ ở ảnh sau gương.
Ngộ nhận: mắt phát tia để nhìn; góc đo so với mặt gương; ảnh nằm trên mặt gương; phản xạ khuếch tán không theo định luật; gương đổi trái–phải (thật ra đổi trước–sau) — chỉ nêu nếu giải thích được gọn và đúng.
Bẫy chính xác: góc tới/góc phản xạ đo từ pháp tuyến; nét đứt cho đường kéo dài và ảnh ảo; mũi tên chỉ chiều truyền trên mọi tia; không nói "ảnh ngược" mơ hồ.
Vì related với m7-angles: thêm summary.links tới 'm7-angles' (dùng góc để phát biểu định luật).
PhET ứng viên (phải kiểm chứng): bending-light (có màn phản xạ/khúc xạ — chỉ hướng bé xem tia phản xạ), geometric-optics-basics.
```

## PROMPT — Opus-C (Opus) · Hoá 7: nguyên tử, nguyên tố

```
GÓI: Opus-C. File của bạn: lessons/c7-atom/{widgets,lesson}.js, lessons/c7-elements/{widgets,lesson}.js, tests/c7-atom.test.js, tests/c7-elements.test.js, scratchpad/Opus-C/, docs/requests/Opus-C.md, docs/screenshots/Opus-C-*.png. Cổng thử nếu cần: 8103.
Người học: bé lớp 7, SGK KHTN 7 Kết nối tri thức, Chương I. Gói Opus-D viết tiếp hai bài sau (phân tử – liên kết, hoá trị) dựa trên phạm vi dưới đây — hãy bám đúng để hai gói khớp nhau.

BÀI 1 — c7-atom "Nguyên tử / The atom" (KHTN 7 Bài 2; không prerequisites)
Ý cốt lõi: mọi chất đều tạo từ những hạt cực nhỏ gọi là nguyên tử; nguyên tử gồm hạt nhân (proton mang điện dương, neutron không mang điện) và vỏ gồm các electron mang điện âm; nguyên tử trung hoà điện vì số proton = số electron; theo mô hình dùng ở lớp 7 (Rutherford–Bohr), electron xếp thành từng lớp quanh hạt nhân: lớp thứ nhất tối đa 2, lớp thứ hai tối đa 8 (với 20 nguyên tố đầu: 2, 8, 8, rồi lớp thứ tư); khối lượng nguyên tử tập trung ở hạt nhân, tính bằng amu (proton ≈ neutron ≈ 1 amu, electron nhỏ không đáng kể); nguyên tử phần lớn là khoảng trống, hạt nhân cực nhỏ so với nguyên tử.
Gợi ý mở bài: bẻ đôi mẩu nhôm/giọt nước mãi thì tới đâu là hết? Hoặc: vì sao ta không đi xuyên tường dù nguyên tử gần như rỗng?
Gợi ý widget: "xưởng lắp nguyên tử": thêm/bớt proton, neutron, electron; electron tự vào đúng lớp; hiển thị điện tích tổng, khối lượng (amu), tên nguyên tố theo số proton (Z = 1..20), cảnh báo khi chưa trung hoà; nhiệm vụ "lắp carbon trung hoà", "thêm neutron: cái gì đổi, cái gì không?", "làm đầy lớp thứ hai". Thêm một hình/khối cho thấy tỉ lệ hạt nhân–nguyên tử (sân vận động và hạt cát — tự diễn đạt).
Ngộ nhận: nguyên tử là quả cầu đặc; electron chạy theo quỹ đạo như hành tinh (callout 'model': đây là mô hình đơn giản, electron thật không có đường đi xác định); nguyên tử nhìn thấy được bằng kính hiển vi thường; số neutron luôn bằng số proton; thêm electron thì thành nguyên tố khác.
Bẫy chính xác: quy tắc 2–8–8 chỉ dùng cho 20 nguyên tố đầu ở cấp này — nói rõ giới hạn; số proton quyết định nguyên tố (dẫn sang bài sau); hydrogen thường không có neutron; dùng "amu"; hình vẽ không đúng tỉ lệ phải ghi rõ.
PhET ứng viên (phải kiểm chứng): build-an-atom.

BÀI 2 — c7-elements "Nguyên tố hoá học và bảng tuần hoàn / Elements and the periodic table" (KHTN 7 Bài 3–4; prerequisites: c7-atom)
Ý cốt lõi: nguyên tố hoá học = tập hợp các nguyên tử có cùng số proton; mỗi nguyên tố có tên và kí hiệu hoá học (1 hoặc 2 chữ cái, chữ đầu viết hoa; nhiều kí hiệu lấy từ tên Latin: Na, K, Fe, Cu, Ag...); bảng tuần hoàn xếp các nguyên tố theo chiều tăng dần điện tích hạt nhân (số proton), KHÔNG phải theo khối lượng; ô nguyên tố cho biết số hiệu nguyên tử, kí hiệu, tên, khối lượng nguyên tử; chu kì (hàng) = các nguyên tố có cùng số lớp electron; nhóm (cột, nhóm A) = cùng số electron lớp ngoài cùng → tính chất hoá học giống nhau; vị trí kim loại, phi kim, khí hiếm. Điều cần bé tự thấy: xếp theo số proton thì tính chất lặp lại theo chu kì VÌ số electron lớp ngoài cùng lặp lại — nối thẳng với lớp electron của bài c7-atom.
Gợi ý mở bài: vì sao sodium và potassium phản ứng với nước rất giống nhau trong khi sodium và magnesium đứng ngay cạnh nhau lại khác?
Gợi ý widget: bảng tuần hoàn 20 nguyên tố đầu (tuỳ chọn tô mờ phần còn lại để thấy toàn cảnh); bấm một ô hiện sơ đồ lớp electron; nút tô màu theo "số lớp electron" / "số electron lớp ngoài cùng" / "kim loại–phi kim–khí hiếm"; trò chơi "đặt nguyên tố bí ẩn vào đúng ô từ sơ đồ electron".
Ngộ nhận: bảng xếp theo khối lượng; kí hiệu là viết tắt tên tiếng Việt/tiếng Anh; cùng chu kì thì tính chất giống nhau (đúng ra là cùng nhóm); nguyên tố và nguyên tử là một; nguyên tố = chất.
Bẫy chính xác: tên nguyên tố theo IUPAC như SGK mới (hydrogen, oxygen, sodium, potassium, iron, copper...), có thể chú thích tên cũ (natri, kali) một lần; số nhóm A = số electron lớp ngoài cùng (helium là ngoại lệ: 2 electron nhưng ở nhóm VIIIA — phải nêu đúng); hydrogen ở nhóm IA nhưng là phi kim; số liệu khối lượng nguyên tử làm tròn như bảng phổ thông; kiểm tra từng ô dữ liệu của 20 nguyên tố (Z, kí hiệu, tên, khối lượng làm tròn, cấu hình lớp) bằng unit test.
Bắt buộc: summary.links tới c7-atom; ≥1 câu kind 'connect' dùng số lớp electron/electron lớp ngoài cùng.
PhET ứng viên (phải kiểm chứng): build-an-atom (màn Symbol), isotopes-and-atomic-mass (chỉ nếu hợp phạm vi).
```

## PROMPT — Opus-D (Opus) · Hoá 7: phân tử, liên kết, hoá trị

```
GÓI: Opus-D. File của bạn: lessons/c7-molecules/{widgets,lesson}.js, lessons/c7-valence/{widgets,lesson}.js, tests/c7-molecules.test.js, tests/c7-valence.test.js, scratchpad/Opus-D/, docs/requests/Opus-D.md, docs/screenshots/Opus-D-*.png. Cổng thử nếu cần: 8104.
Người học: bé lớp 7, SGK KHTN 7 Kết nối tri thức, Chương II. Hai bài trước do gói Opus-C viết song song với bạn (bạn chưa đọc được); phạm vi của chúng: c7-atom = proton/neutron/electron, nguyên tử trung hoà, electron xếp lớp 2–8–8 (mô hình Rutherford–Bohr cho 20 nguyên tố đầu), amu; c7-elements = nguyên tố là các nguyên tử cùng số proton, kí hiệu hoá học, bảng tuần hoàn xếp theo số proton, chu kì = số lớp electron, nhóm A = số electron lớp ngoài cùng, kim loại/phi kim/khí hiếm; tên nguyên tố theo IUPAC (hydrogen, oxygen, sodium, chlorine...). Hãy dựa đúng trên nền đó và dùng cùng thuật ngữ.

BÀI 1 — c7-molecules "Phân tử và liên kết hoá học / Molecules and chemical bonds" (KHTN 7 Bài 5–6; prerequisites: c7-elements)
Ý cốt lõi: phân tử = hạt đại diện cho chất, gồm các nguyên tử liên kết với nhau, mang đầy đủ tính chất hoá học của chất; đơn chất (tạo từ 1 nguyên tố) và hợp chất (từ 2 nguyên tố trở lên); khối lượng phân tử = tổng khối lượng các nguyên tử (amu); VÌ SAO nguyên tử liên kết: khí hiếm có lớp ngoài cùng bền (8 electron, helium 2) và hầu như không liên kết; nguyên tử khác có xu hướng đạt lớp vỏ giống khí hiếm bằng 2 cách — nhường/nhận electron tạo ion trái dấu hút nhau (liên kết ion, điển hình kim loại + phi kim, ví dụ sodium chloride) hoặc dùng chung cặp electron (liên kết cộng hoá trị, điển hình giữa các phi kim: H2, Cl2, H2O, CO2, NH3; O2 có 2 cặp, N2 có 3 cặp). Tính chất chung khác nhau giữa chất ion và chất cộng hoá trị ở mức SGK.
Gợi ý mở bài: muối ăn và đường đều là hạt trắng tan trong nước — vì sao muối nóng chảy ở khoảng 800 °C còn đường chảy ngay trên chảo? Hoặc: chlorine là khí độc, sodium là kim loại gặp nước là cháy, vì sao ghép lại thành muối ăn được?
Gợi ý widget: "bàn ghép liên kết": chọn 2 loại nguyên tử (hiện lớp electron ngoài cùng), bé kéo electron để chuyển hẳn (tạo ion, hiện điện tích) hoặc đặt vào vùng dùng chung; widget báo mỗi nguyên tử đã đạt lớp vỏ bền chưa; các ca: NaCl, MgO, H2, Cl2, H2O, CO2, NH3 (tuỳ chọn O2, N2). Model thuần kiểm số electron sau liên kết.
Ngộ nhận: liên kết là "que nối" vật chất; nguyên tử "muốn" (nhân hoá — được dùng như cách nói nhưng phải có một câu nói rõ đây là cách nói về trạng thái bền/năng lượng thấp hơn); hợp chất là hỗn hợp; phân tử đơn chất chỉ có 1 nguyên tử; ion là nguyên tố khác.
Bẫy chính xác (quan trọng): sodium chloride rắn là mạng tinh thể ion, KHÔNG gồm các "phân tử NaCl" riêng lẻ — SGK dùng "phân tử" theo nghĩa quy ước cho hợp chất ion; hãy nói thẳng điều này trong một callout 'model'. Kim loại và khí hiếm: hạt đại diện là nguyên tử. Quy tắc octet là quy tắc kinh nghiệm cho các nguyên tố nhóm A ở cấp này. Số cặp electron dùng chung phải đúng cho từng phân tử. Khi mất/nhận electron, số proton không đổi nên vẫn là nguyên tố đó.
PhET ứng viên (phải kiểm chứng): build-a-molecule.

BÀI 2 — c7-valence "Hoá trị và công thức hoá học / Valence and chemical formulas" (KHTN 7 Bài 7; prerequisites: c7-molecules)
Ý cốt lõi: công thức hoá học cho biết nguyên tố nào và bao nhiêu nguyên tử mỗi loại trong một phân tử (chỉ số viết dưới); hoá trị = con số cho biết khả năng liên kết của nguyên tử (hay nhóm nguyên tử) — với hợp chất cộng hoá trị bằng số cặp electron nó dùng chung; quy ước H hoá trị I, O hoá trị II; QUY TẮC HOÁ TRỊ: trong hợp chất hai nguyên tố AxBy, (hoá trị A) × x = (hoá trị B) × y — bé phải tự phát hiện từ việc "mỗi tay phải nắm một tay" trước khi thấy quy tắc; dùng quy tắc để (1) tìm hoá trị khi biết công thức, (2) lập công thức khi biết hoá trị; tính phần trăm khối lượng nguyên tố trong hợp chất từ công thức và khối lượng nguyên tử (mức đơn giản).
Gợi ý mở bài: vì sao nước là H2O mà không phải HO hay H3O? Vì sao carbon dioxide là CO2 còn methane là CH4?
Gợi ý widget: mỗi nguyên tử có số "tay" bằng hoá trị; bé kéo nguyên tử vào khung và nối tay; chỉ khi không còn tay thừa mới thành hợp chất và hiện công thức; các ca H–Cl, H–O, H–N, H–C, C–O, Al–O (để thấy bội chung nhỏ nhất: Al2O3), Fe(III)–O. Model thuần: từ hai hoá trị ra chỉ số tối giản; test với nhiều cặp.
Ngộ nhận: chỉ số là hoá trị của chính nguyên tố đó (nhầm "bắt chéo" máy móc mà không rút gọn: C(IV) và O(II) ra C2O4); hệ số và chỉ số là một (2H2O và H2O2); một nguyên tố chỉ có một hoá trị; hoá trị là điện tích.
Bẫy chính xác: hoá trị viết bằng số La Mã; nhiều nguyên tố có nhiều hoá trị (Fe II/III, Cu I/II, S II/IV/VI, C II/IV, N...) — chỉ dùng các ví dụ chắc chắn; nhóm nguyên tử (OH I, SO4 II, NO3 I, CO3 II) chỉ đưa vào nếu làm kỹ, nếu không thì chỉ nhắc tên; mô hình "tay nắm tay" là mô hình cho liên kết cộng hoá trị và là quy ước đếm cho hợp chất ion — callout 'model'; phép tính phần trăm dùng khối lượng nguyên tử làm tròn như bảng phổ thông (H 1, C 12, N 14, O 16, Na 23, Mg 24, Al 27, S 32, Cl 35,5, K 39, Ca 40, Fe 56, Cu 64) và kiểm bằng unit test.
Bắt buộc: summary.links tới c7-molecules (và nên thêm c7-elements: vị trí nhóm gợi ý hoá trị); ≥1 câu kind 'connect' nối hoá trị với số cặp electron dùng chung; câu 'find-error' về lập công thức sai.
```

## PROMPT — Sonnet-A (Sonnet) · Toán 7: góc và đường thẳng song song

```
GÓI: Sonnet-A. File của bạn: lessons/m7-angles/{widgets,lesson}.js, lessons/m7-parallel/{widgets,lesson}.js, tests/m7-angles.test.js, tests/m7-parallel.test.js, scratchpad/Sonnet-A/, docs/requests/Sonnet-A.md, docs/screenshots/Sonnet-A-*.png. Cổng thử nếu cần: 8105.
Người học: bé lớp 7, Toán 7 Kết nối tri thức. Bố của bé nói rõ: bé thấy "góc so le trong" KHÓ HÌNH DUNG và đang ôn thi học kì 1. Vì vậy hai bài này phải cực kỳ trực quan: mọi quan hệ góc đều phải THẤY được bằng cách kéo, xoay, trượt hình, trước khi có tên gọi. Toán là môn phụ của app nhưng hai bài này rất quan trọng với bé.

BÀI 1 — m7-angles "Góc kề bù và góc đối đỉnh / Supplementary and vertical angles" (không prerequisites)
Ý cốt lõi: nhắc lại góc và số đo, góc bẹt 180°; hai góc kề bù: chung một cạnh, hai cạnh còn lại là hai tia đối nhau → tổng 180° (vì ghép lại thành góc bẹt); hai góc đối đỉnh: mỗi cạnh của góc này là tia đối của một cạnh góc kia → bằng nhau, và VÌ SAO: cả hai cùng kề bù với một góc thứ ba (chuỗi suy luận 3 bước, bé tự đi). Tiếng Anh: adjacent supplementary angles (linear pair), vertical angles (vertically opposite angles).
Gợi ý widget: hai đường thẳng cắt nhau, kéo để xoay một đường; 4 góc tô 2 màu theo cặp đối đỉnh, số đo cập nhật; nút "gập" cho thấy hai góc kề bù ghép thành góc bẹt; nhiệm vụ "làm một góc bằng 30°, đoán 3 góc còn lại trước khi nhìn số".
Ngộ nhận: hai góc bằng nhau có chung đỉnh là đối đỉnh; hai góc có tổng 180° là kề bù (thiếu điều kiện kề); góc to là góc có cạnh vẽ dài.
Model thuần + test: từ góc xoay ra 4 số đo, tổng các cặp kề bù = 180, đối đỉnh bằng nhau.

BÀI 2 — m7-parallel "Góc so le trong và hai đường thẳng song song / Alternate interior angles and parallel lines" (prerequisites: m7-angles)
Ý cốt lõi: một đường thẳng c (cát tuyến) cắt hai đường thẳng a, b tạo 8 góc; gọi tên theo VỊ TRÍ: "trong" = nằm giữa a và b; "so le" = ở hai phía khác nhau của c; "đồng vị" = cùng một vị trí tương ứng tại hai giao điểm. Dấu hiệu nhận biết: nếu một cặp góc so le trong bằng nhau (hoặc một cặp đồng vị bằng nhau) thì a // b. Tiên đề Euclid: qua một điểm nằm ngoài một đường thẳng chỉ có đúng một đường thẳng song song với đường thẳng đó. Tính chất: nếu a // b thì các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau (và hai góc trong cùng phía bù nhau — mở rộng). Phải làm rõ CHIỀU của mệnh đề: dấu hiệu (góc bằng nhau → song song) và tính chất (song song → góc bằng nhau) là hai điều khác nhau.
Cách làm cho bé HÌNH DUNG (đây là trọng tâm, hãy đầu tư):
 - TRƯỢT: bé kéo để trượt cả cụm góc ở giao điểm trên dọc theo c xuống giao điểm dưới. Khi a // b, cụm góc chồng khít → góc đồng vị bằng nhau là "cùng một góc được trượt đi". Khi a không song song b, cụm góc không khít, thấy ngay lệch bao nhiêu.
 - Rồi từ đồng vị + đối đỉnh (bài trước) suy ra so le trong bằng nhau: chuỗi lập luận 3 bước nối thẳng với m7-angles.
 - Hình chữ Z (so le trong) và chữ F (đồng vị): nút tô đậm chữ Z/F trên hình, xoay hình vẫn nhận ra; bài tập nhận dạng trong hình bị xoay, lật, có thêm đường nhiễu.
 - Chiều ngược: bé xoay b tới khi hai góc so le trong bằng nhau và quan sát a, b không còn cắt nhau (hiển thị giao điểm chạy ra xa vô tận).
Gợi ý mở bài: thanh ray tàu, bậc thang, vạch kẻ đường: người thợ chỉ có một cái thước đo góc, làm sao biết hai thanh đã song song mà không cần kéo dài chúng mãi?
Ngộ nhận: so le trong lúc nào cũng bằng nhau (chỉ khi a // b); nhầm so le trong với đồng vị và trong cùng phía; nghĩ "song song" là "trông có vẻ không cắt nhau trong hình"; dùng tính chất khi chưa biết song song.
Câu hỏi: nhiều câu nhận dạng trên hình SVG (question.figure), tìm lỗi sai trong một lời giải lập luận ngược chiều, "nếu xoay b thêm 5° thì cặp nào còn bằng nhau?", tình huống thật (bậc thang, kệ sách, vạch sang đường). Tối đa 2 câu tính số đo.
Bắt buộc: summary.links tới m7-angles; ≥1 câu kind 'connect' dùng góc đối đỉnh/kề bù để suy ra một góc. Model thuần + test: từ hướng của a, b, c ra 8 số đo; khi a // b các cặp bằng nhau đúng; khi lệch thì hiệu đúng bằng góc lệch.
Bẫy chính xác: phát biểu định lí đúng chiều; không dùng hình để "chứng minh" song song; kí hiệu góc và tên điểm nhất quán giữa hình và lời; tiếng Anh: transversal, alternate interior angles, corresponding angles, co-interior (same-side interior) angles, parallel postulate.
PhET: không cần.
```

## PROMPT — Sonnet-B (Sonnet) · Toán 3 (đợt 2)

```
GÓI: Sonnet-B. File của bạn: lessons/m3-mul-div/{widgets,lesson}.js, lessons/m3-fractions/{widgets,lesson}.js, lessons/m3-perimeter-area/{widgets,lesson}.js, tests/m3-mul-div.test.js, tests/m3-fractions.test.js, tests/m3-perimeter-area.test.js, scratchpad/Sonnet-B/, docs/requests/Sonnet-B.md, docs/screenshots/Sonnet-B-*.png. Cổng thử nếu cần: 8106.
Người học: bé LỚP 3 (8 tuổi), chương trình GDPT 2018 môn Toán. Bài mẫu p7-friction viết cho lớp 7: giữ nguyên cấu trúc 7 bước và chất lượng phản hồi, nhưng ĐỔI HẲN giọng văn theo SPEC mục 8 cho lớp 3: câu ≤15 từ, từ thường ngày, ít chữ nhiều hình, số nhỏ, ví dụ kẹo/bánh/bi/sân trường; tiếng Anh mức A2; mỗi bài 15–20 phút; ưu tiên câu hỏi classify, order, mcq 3 lựa chọn ngắn, có hình SVG trong câu hỏi; widget thao tác bằng bấm/kéo đơn giản, nút to.
Trong e2e nhớ dùng hồ sơ 'p3' (pickProfile(page, 'p3')).

BÀI 1 — m3-mul-div "Nhân, chia và phép chia có dư / Multiplying, dividing and remainders" (không prerequisites)
Ý cốt lõi: nhân = gộp các nhóm BẰNG NHAU (3 × 4 là 3 nhóm, mỗi nhóm 4), nhìn bằng mảng hàng–cột; đổi chỗ hai thừa số kết quả không đổi (xoay mảng là thấy); chia có hai nghĩa: chia đều (12 cái kẹo chia cho 3 bạn) và chia thành nhóm (12 cái kẹo, mỗi túi 3 cái, được mấy túi); chia là phép ngược của nhân; chia có dư: 13 : 4 = 3 (dư 1), số dư luôn BÉ HƠN số chia (vì nếu còn đủ thì chia thêm được một lượt nữa); ý nghĩa của số dư trong tình huống thật (13 bạn, mỗi xe 4 chỗ → cần 4 xe, không phải 3).
Gợi ý widget: khay chấm tròn/kẹo; bé chọn số kẹo và số bạn, bấm "chia từng vòng" để kẹo bay lần lượt vào các đĩa, phần không đủ chia nằm lại ở giữa thành số dư; công tắc xem dạng mảng hàng–cột và nút xoay mảng.
Ngộ nhận: nhân luôn làm số to lên là do "phép nhân là cộng mãi" hiểu máy móc — tránh nói quá; số dư có thể bằng hoặc lớn hơn số chia; 12 : 3 và 3 : 12 như nhau; bỏ quên số dư khi trả lời bài toán thật.
Model + test: chia(a, b) → thương và dư, dư < b, a = b × thương + dư với mọi a ≤ 50, b từ 2 đến 9.
PhET ứng viên (phải kiểm chứng, tuỳ chọn): arithmetic.

BÀI 2 — m3-fractions "Một phần mấy / Unit fractions" (prerequisites: m3-mul-div)
Ý cốt lõi: chia một cái bánh (hình) thành các phần BẰNG NHAU, lấy một phần: một phần hai, một phần ba, một phần tư... (1/2, 1/3, 1/4, 1/5, 1/6...); "bằng nhau" là điều kiện bắt buộc; càng chia nhiều phần thì mỗi phần càng nhỏ (1/4 bé hơn 1/2 dù 4 lớn hơn 2); một phần mấy của một NHÓM đồ vật: 1/3 của 12 viên bi = 12 : 3 (nối với phép chia của bài trước).
Gợi ý widget: thanh sô-cô-la/hình tròn/hình chữ nhật; bé chọn chia mấy phần và kiểu chia (đều / không đều), tô một phần; widget chỉ gọi tên "một phần ba" khi các phần bằng nhau; chế độ so sánh hai thanh cạnh nhau; chế độ "một phần mấy của một nhóm bi".
Ngộ nhận: chia 3 phần bất kì là một phần ba; mẫu số lớn hơn thì phần lớn hơn; 1/2 của cái bánh to bằng 1/2 của cái bánh nhỏ; phân số chỉ dùng cho hình tròn.
Bẫy chính xác: lớp 3 chỉ làm phân số có tử số 1 (một phần mấy), không cộng trừ phân số; đọc/viết đúng: 1/3 là "một phần ba" (one third); không dùng từ "mẫu số/tử số" như kiến thức phải nhớ (được giới thiệu nhẹ trong terms).
Bắt buộc: summary.links tới m3-mul-div; ≥1 câu kind 'connect' dùng phép chia.
PhET ứng viên (phải kiểm chứng, tuỳ chọn): fractions-intro.

BÀI 3 — m3-perimeter-area "Chu vi và diện tích hình chữ nhật / Perimeter and area of a rectangle" (prerequisites: m3-mul-div)
Ý cốt lõi: chu vi = độ dài đường bao quanh hình (con kiến bò một vòng quanh mép) — đo bằng cm, m; diện tích = phần mặt phẳng bên trong, đo bằng cách ĐẾM số ô vuông đơn vị phủ kín (1 cm²); với hình chữ nhật: đếm ô theo hàng–cột chính là phép nhân (nối với mảng của bài m3-mul-div) → diện tích = dài × rộng; chu vi = (dài + rộng) × 2 vì có 2 cạnh dài và 2 cạnh rộng; hình vuông là trường hợp riêng. Điều bé phải tự thấy: hai hình CÙNG chu vi có thể KHÁC diện tích và ngược lại.
Gợi ý mở bài: hai mảnh vườn cùng dùng 12 m hàng rào — mảnh nào trồng được nhiều rau hơn?
Gợi ý widget: lưới ô vuông, bé kéo góc để đổi kích thước hình chữ nhật; viền tô đậm kèm số đếm chu vi, ô bên trong tô màu kèm số đếm diện tích; chế độ "giữ nguyên sợi dây 12 đơn vị" để thử các hình cùng chu vi.
Ngộ nhận: chu vi lớn hơn thì diện tích lớn hơn; nhầm đơn vị cm và cm²; chu vi là đếm số ô quanh mép (đúng ra là độ dài cạnh); quên nhân 2.
Model + test: chu vi, diện tích cho mọi kích thước 1..10; tập các hình cùng chu vi 12 có diện tích khác nhau.
Bắt buộc: summary.links tới m3-mul-div; ≥1 câu kind 'connect' (đếm ô theo hàng–cột = phép nhân).
PhET ứng viên (phải kiểm chứng, tuỳ chọn): area-builder.
```

## PROMPT — Sonnet-C (Sonnet) · Tự nhiên và Xã hội 3 (đợt 2)

```
GÓI: Sonnet-C. File của bạn: lessons/s3-plant-parts/{widgets,lesson}.js, lessons/s3-day-night/{widgets,lesson}.js, tests/s3-plant-parts.test.js, tests/s3-day-night.test.js, scratchpad/Sonnet-C/, docs/requests/Sonnet-C.md, docs/screenshots/Sonnet-C-*.png. Cổng thử nếu cần: 8107.
Người học: bé LỚP 3 (8 tuổi), môn Tự nhiên và Xã hội theo GDPT 2018. Bài mẫu p7-friction viết cho lớp 7: giữ cấu trúc 7 bước và chất lượng phản hồi, nhưng ĐỔI HẲN giọng văn theo SPEC mục 8 cho lớp 3: câu ≤15 từ, từ thường ngày, ít chữ nhiều hình, tiếng Anh mức A2, mỗi bài 15–20 phút; ưu tiên classify, order, mcq 3 lựa chọn ngắn kèm hình SVG; widget bấm/kéo đơn giản, nút to. Hình SVG phải đẹp, rõ, tự vẽ (cây, lá, rễ, Trái Đất, Mặt Trời) — không emoji, không ảnh.
Trong e2e nhớ dùng hồ sơ 'p3' (pickProfile(page, 'p3')).

BÀI 1 — s3-plant-parts "Các bộ phận của cây làm việc gì? / What do the parts of a plant do?" (không prerequisites)
Ý cốt lõi: cây là một "cỗ máy sống", mỗi bộ phận có một việc: rễ hút nước và chất khoáng từ đất, giữ cho cây đứng vững; thân nâng đỡ cây và là đường ống đưa nước từ rễ lên lá, đưa thức ăn từ lá đi nuôi cây; lá dùng ánh sáng mặt trời, nước và khí carbon dioxide trong không khí để tự làm ra thức ăn cho cây (quang hợp — chỉ giới thiệu từ), lá còn thoát hơi nước và trao đổi khí; hoa là cơ quan sinh sản, tạo ra quả và hạt; quả bảo vệ và giúp phát tán hạt; hạt mọc thành cây mới. Trọng tâm "hiểu tận gốc": cây KHÔNG ăn đất — thức ăn của cây do lá tự làm ra nhờ ánh sáng.
Gợi ý mở bài: cắm một cành hoa trắng/cần tây vào cốc nước pha màu — cánh hoa sẽ ra sao? Hoặc: chậu cây lớn lên rất nhiều mà đất trong chậu gần như không vơi — cây lấy "thịt" của nó từ đâu?
Gợi ý widget: một cây vẽ SVG có rễ–thân–lá–hoa–quả; bé bấm từng bộ phận để "bật" việc của nó (giọt nước chạy từ rễ lên lá, tia nắng tới lá, thức ăn chạy xuống); các công tắc "che hết ánh sáng", "không tưới nước", "cắt rễ" để thấy điều gì xảy ra và vì sao; nhiệm vụ auto khi bé thử từng điều kiện.
Ngộ nhận: cây ăn đất/ăn phân; rễ chỉ để giữ cây; lá chỉ để làm đẹp/che mát; cây không thở; củ nào cũng là rễ (khoai tây là thân, cà rốt là rễ — chỉ nêu nếu chắc và nói gọn).
Bẫy chính xác: nói "lá làm ra thức ăn (chất đường) từ nước và khí carbon dioxide nhờ ánh sáng" — đừng nói cây "ăn ánh sáng"; cây hô hấp cả ngày lẫn đêm; phân bón/chất khoáng là chất cần thiết với lượng nhỏ, không phải "thức ăn" chính tạo nên thân cây; không đi sâu công thức hoá học. Hoạt động "thử ở nhà" an toàn (hoa trắng + màu thực phẩm, trồng đỗ trong bông ẩm).
PhET: không cần.

BÀI 2 — s3-day-night "Vì sao có ngày và đêm? / Why do we have day and night?" (không prerequisites)
Ý cốt lõi: Trái Đất hình cầu; Mặt Trời lúc nào cũng chỉ chiếu sáng được một nửa Trái Đất — nửa được chiếu là ngày, nửa kia là đêm; Trái Đất tự quay quanh trục của nó, một vòng hết khoảng 24 giờ (một ngày đêm), nên mỗi nơi lần lượt đi vào vùng sáng rồi vùng tối; Trái Đất quay từ tây sang đông nên ta THẤY Mặt Trời mọc ở phía đông, lặn ở phía tây — Mặt Trời không chạy quanh Trái Đất, chính ta đang quay; cùng một lúc, nơi này là ngày thì nơi kia là đêm (Việt Nam giữa trưa thì bên kia Trái Đất đang nửa đêm).
Gợi ý mở bài: buổi tối con gọi video cho một người ở nước rất xa và thấy bên đó trời đang sáng — vì sao? Hoặc: ban đêm Mặt Trời đi đâu?
Gợi ý widget: nhìn từ trên cực Bắc: Mặt Trời bên trái, Trái Đất tròn nửa sáng nửa tối, một em bé (chấm có cờ) đứng ở Việt Nam và một bạn ở phía đối diện; bé kéo để quay Trái Đất (hoặc bấm "quay"), đồng hồ giờ địa phương chạy theo, nền trời nhỏ của từng bạn đổi sáng–tối, hiện "bình minh / trưa / hoàng hôn / nửa đêm"; nhiệm vụ auto: "đưa bạn nhỏ tới lúc bình minh", "quay đủ một vòng", "tìm lúc cả hai bạn cùng thấy Mặt Trời (không có!)".
Ngộ nhận: Mặt Trời quay quanh Trái Đất/đi ngủ sau núi; đêm là do mây hay Mặt Trăng che Mặt Trời; ngày đêm là do Trái Đất quay quanh Mặt Trời (đó là một NĂM — phải tách bạch: tự quay quanh trục → ngày đêm; quay quanh Mặt Trời → năm); Mặt Trăng chỉ có ban đêm.
Bẫy chính xác: chiều quay tây → đông (nhìn từ trên cực Bắc là ngược chiều kim đồng hồ) và vị trí bình minh/hoàng hôn trong widget phải nhất quán với chiều quay — viết unit test cho model: góc quay → giờ địa phương → sáng/tối, bình minh ở rìa phía đông; "24 giờ" là xấp xỉ; KHÔNG dạy mùa và không nói độ dài ngày đêm thay đổi theo mùa (ngoài phạm vi; có thể một câu "ngày dài ngắn khác nhau theo mùa, lớp lớn con sẽ học"); hình không đúng tỉ lệ phải ghi rõ (callout 'model'): Mặt Trời thật to và xa hơn rất nhiều. Hoạt động ở nhà: đèn pin + quả bóng dán nhãn.
PhET: không cần.
```

---

## PROMPT — Sonnet-E2E (Sonnet) · đợt 3, không dùng đoạn mở đầu chung

```
Bạn là tester e2e của dự án "Kid Learning App" tại /home/claude/kid-learning (web tĩnh song ngữ, chạy bằng cách mở index.html qua file://). Mọi bài học đã được các worker viết xong. Việc của bạn: chạy TOÀN BỘ luồng qua giao diện thật như một đứa trẻ và một phụ huynh, chụp ảnh, và báo lỗi. BẠN KHÔNG SỬA CODE APP.

Đọc trước: docs/BRIEF.md; docs/SPEC.md (mục 3, 6, 7, 9, 10); tests/e2e/lib.js và tests/e2e/smoke.js (mẫu và hàm dùng lại: open, pickProfile, runLesson, answer, assertNoHScroll, shot).
File bạn được tạo/sửa: tests/e2e/full.js, docs/screenshots/e2e-*.png, docs/requests/Sonnet-E2E.md, scratchpad/Sonnet-E2E/. Không sửa bất kỳ file nào khác (kể cả khi thấy lỗi hiển nhiên — ghi lại thay vì sửa). Cổng 8108 nếu cần server; mặc định dùng file://. Playwright có sẵn qua tests/e2e/lib.js.

Viết tests/e2e/full.js (chạy bằng `node tests/e2e/full.js`, thoát mã khác 0 khi có lỗi, in bảng kết quả từng bài) kiểm các việc sau ở CẢ HAI khung 1280×800 và 390×844:
1. Khởi động từ file://, không lỗi console, không request file cục bộ nào hỏng; `npm test` và `node tests/e2e/smoke.js` xanh trước khi bắt đầu.
2. Với TỪNG bài trong manifest (đọc danh sách từ KL.nodeOrder trong trang; bài nào còn "Đang soạn" thì ghi là lỗi nghiêm trọng): đi hết 7 bước bằng thao tác thật, theo đúng thứ tự mở khoá của đồ thị (không dùng unlockAll ở lượt chính: phải chứng minh học vững bài tiền đề thì bài sau mở). Ở bước Khám phá, tương tác với widget bằng thao tác thật (kéo, bấm, thanh trượt qua các phần tử data-role) và ghi nhận nhiệm vụ auto nào tự tick được, nhiệm vụ nào phải tick tay (tick tay được là hợp lệ, nhưng nhiệm vụ auto không bao giờ tự tick là lỗi cần báo). Sau mỗi bước: assertNoHScroll và chụp ảnh docs/screenshots/e2e-<id>-<bước>-<desktop|phone>.png.
3. Mỗi bài: cố ý trả lời sai một câu 2 lần → thấy phản hồi riêng cho đáp án sai và gợi ý video; kiểm mọi thẻ video có href bắt đầu bằng https://www.youtube.com/ hoặc https://youtu.be/ và mở tab mới; kiểm khối PhET (nếu có): href đúng dạng phet.colorado.edu, và khi context.setOffline(true) thì bấm "Mở mô phỏng" hiện thông báo dự phòng chứ không vỡ trang.
4. Luồng điểm: một bài cố ý làm sai ngay lần đầu >30% số câu → trạng thái "Cần luyện thêm", bài phụ thuộc vẫn khoá; "Luyện lại câu hỏi" rồi làm đúng → "Đã vững", bài sau mở.
5. Ôn tập: sau khi học ≥3 bài, tua thời gian (page.evaluate đặt KL.now như trong smoke.js) → hàng đợi "Ôn tập hôm nay" có thẻ của nhiều bài và hai thẻ liền nhau không cùng một bài khi tránh được; chấm đủ 4 mức; "Quên" 2 lần liên tiếp → gợi ý video; xong phiên → màn tổng kết.
6. Ba chế độ ngôn ngữ (VI, VI+EN, EN) trên trang chủ, bản đồ và một bài mỗi lớp: chế độ VI không còn chữ tiếng Anh hiển thị (trừ bảng thuật ngữ, vốn luôn song ngữ), chế độ EN không còn chữ tiếng Việt hiển thị (trừ tên bé và bảng thuật ngữ); chụp ảnh.
7. Hai hồ sơ: tiến độ của bé lớp 7 không lẫn sang bé lớp 3; đổi hồ sơ; cỡ chữ lớp 3 lớn hơn.
8. Trang Bố mẹ: cổng (sai thì không vào), đổi tên bé, mở khoá một bài, xuất JSON (tải về, parse được, có tiến độ), xoá tiến độ một bài, nhập lại file vừa xuất → tiến độ trở lại; nhập một file rác → bị từ chối, dữ liệu còn nguyên; tải lại trang → tiến độ còn.
9. Bản đồ kiến thức: đủ số nút mỗi lớp, trạng thái nút đổi sau khi học, bấm nút khoá ra màn "cần học trước".
10. Rà bằng mắt TẤT CẢ ảnh đã chụp (mở từng ảnh): chữ đè nhau, chữ tràn khỏi khung, hình SVG bị cắt, nhãn song ngữ chồng lên nhau, widget quá nhỏ ở 390px, màu chữ khó đọc, nút bị che.
11. Đọc soát nội dung như một giáo viên: ghi lại mọi chỗ nghi sai khoa học, đáp án đúng gây tranh cãi, phản hồi không giải thích, tiếng Anh sai/ngô nghê, câu chữ quá khó với lớp 3 — kèm id bài, id câu hỏi và lý do.

Ghi mọi phát hiện vào docs/requests/Sonnet-E2E.md, mỗi mục: mức độ (Chặn / Nặng / Nhẹ / Gợi ý), bài và bước, cách tái hiện, ảnh liên quan, file nghi ngờ (không sửa). Phân biệt rõ lỗi lõi và lỗi nội dung của từng gói.
Lưu ý môi trường: trình duyệt headless có thể không ra được Internet, nên iframe PhET và YouTube không tải được là bình thường — chỉ kiểm đường link và trạng thái dự phòng; nói rõ điều này trong báo cáo thay vì báo lỗi.

Báo cáo cuối (≤15 dòng, không dán code): số bài đã chạy hết 7 bước ở mỗi khung hình; số ảnh đã lưu; số lỗi theo mức độ và 5 lỗi quan trọng nhất; điều chưa kiểm được và vì sao; nhận xét chung về chất lượng nội dung từng gói.
```

---

## Sau đợt 3 — Fable ráp và rà (ghi chú cho phiên chính)

Gọi lại Fable với: báo cáo của các gói, `docs/requests/*.md`, kết quả `node tests/e2e/full.js`. Fable sẽ: xử lý yêu cầu đổi lõi; rà khoa học từng bài lớp 7; sửa manifest nếu cần; chạy lại toàn bộ test; viết hướng dẫn chép về máy người dùng (`/Users/admin/Documents/Kid learning`: chép cả thư mục trừ `node_modules/`, `scratchpad/`, `tests/`, `docs/screenshots/`; mở `index.html`).
