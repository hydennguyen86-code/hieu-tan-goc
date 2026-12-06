# Hướng dẫn cho agent soạn bài (Claude, Codex, Qoder/Qwen, Gemini…)

App **Hiểu Tận Gốc**: học song ngữ Việt–Anh cho lớp 1 đến lớp 9 (lớp 1 mới có 2 bài mẫu), theo SGK Kết nối tri thức. Chạy tĩnh trong trình duyệt, không build. Mỗi bài là một cặp tệp `lessons/<id>/widgets.js` + `lessons/<id>/lesson.js`.

Đọc theo thứ tự này trước khi viết một dòng nào:
1. `docs/SPEC.md` §3 (cấu trúc bài), §8 (quy ước nội dung), §21 (**hình trước, chữ sau**: bắt buộc).
2. **Bài mẫu lớp 3:** `lessons/m3-mul-div/lesson.js` + `tests/m3-mul-div.test.js`.
3. Bài cùng môn, cùng lớp đã chuyển sang kiểu hình (mọi bài trong `lessons/` hiện đều đã chuyển).

Soạn **đề thi thử học kỳ 2** (mỗi tháng một đề, `exams/*.js`) thì đọc thêm `docs/THI-THU-HK2.md` và `docs/SPEC.md` §22.

## Định hướng của app

- **Hình là chính, chữ chỉ là nhãn.** Trẻ (nhất là lớp 3) lười đọc khi màn hình nhiều chữ. Mỗi ý là một hình. Chữ dưới hình là một câu ngắn.
- **Song ngữ là thế mạnh.** Mọi chữ đều có `{ vi, en }`. Bé tự chọn VI, VI+EN hoặc EN. Tiếng Việt viết trước, như bố mẹ nói với con. Tiếng Anh là bản dịch tự nhiên (A2 cho lớp 3, B1 cho lớp 7). Không để dấu tiếng Việt trong `en`.
- **Chính xác là ràng buộc số 1.** Số đếm trong hình phải khớp với chữ. Góc ghi 50° thì phải vẽ đúng 50°. Không bịa số liệu, không bịa link video.
- **Thưởng nhanh, phản hồi nhanh.** Mỗi câu đúng và mỗi bước xong đều được +1 Huy chương Vàng (`js/quick-gold.js`). Vì vậy câu hỏi nên ngắn, mỗi câu một ý.

## Cách viết một bài theo kiểu hình

Một **thẻ hình** có dạng `{ svg, alt: {vi,en}, text: {vi,en} }`:
- `svg` là chuỗi SVG tự vẽ, khung chuẩn `viewBox="0 0 400 220"` (cao hơn nếu cần).
- `alt` mô tả hình cho người không nhìn thấy.
- `text` là câu ngắn hiện dưới hình.

| Chỗ | Dùng gì | Giới hạn lớp 3 | Giới hạn lớp 7 |
|---|---|---|---|
| Bước 3, mỗi mắt xích `chain` | thẻ hình | ≤ 14 từ | ≤ 24 từ |
| Bước 3, khối `text` | 1–2 câu, hoặc thay bằng `figure` | ≤ 20 từ | ≤ 40 từ |
| Bước 3, `callout` | ngắn, giữ đủ số `myth` | ≤ 32 từ | ≤ 45 từ |
| Bước 3, đề `check` | | ≤ 22 từ | ≤ 35 từ |
| Bước 3, tổng số khối | | ≤ 14 | ≤ 14 |
| Bước 4, `summary.figure` | sơ đồ hình: ý giữa + 3–5 ô, mỗi ô một hình + nhãn ≤ 5–6 từ | | |
| Bước 4, `keyPoints` | 3–6 thẻ hình | ≤ 8 từ | ≤ 14 từ |

Lớp 4–5 dùng cột lớp 3; lớp 6, 8, 9 dùng cột lớp 7. `tests/visual-first.test.js` tự kiểm các giới hạn này cho mọi bài.

**Lớp 1–2** (bé chưa đọc được, app đọc to bằng giọng máy): giới hạn chặt hơn nữa và luật riêng ở `docs/LOP1-LOP2.md` §2 và §9. Lớp 1: mọi câu hỏi là `mcq` đúng 2 đáp án, mỗi đáp án có hình `{ text, svg, alt }`, không câu gõ. Bài mẫu: `lessons/m1-numbers-10/`, `lessons/s1-senses/`.

### Bộ vẽ dùng chung (`js/svg.js`, gọi trong lesson.js)

```js
var T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, heap = KL.svg.heap, onCircle = KL.svg.onCircle;
card(inner, 220)                     // khung thẻ hình 400×220 nền nhạt
T(200, 180, 'còn 1: dừng', '1 left: stop', { size: 20, weight: 800, fill: '#dc2626' })  // chữ song ngữ
arrow(110, 100, 150, 100, '#64748b') // mũi tên thẳng
heap(cx, cy, 12, function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#f472b6"/>'; })  // vẽ ĐÚNG 12 vật
onCircle(cx, cy, r, 150)             // điểm trên đường tròn: kim đồng hồ, góc đo bằng độ
```

### Lỗi hay gặp (đã gặp thật khi chuyển 25 bài)

1. **Chữ tiếng Anh đè lên hình.** Khi `vi ≠ en`, `T()` vẽ dòng tiếng Anh ngay dưới dòng tiếng Việt, thấp hơn khoảng một cỡ chữ. Phải chừa chỗ cho dòng này. Số và công thức nên viết giống nhau ở hai ngôn ngữ để chỉ ra một dòng.
2. **Số trong hình không khớp chữ.** Ví dụ chữ ghi "3 túi, mỗi túi 4" mà hình vẽ 11 viên. Hãy viết test đếm, giống `tests/m3-mul-div.test.js` ("pictures draw exactly…").
3. **Bước 3 quá 14 khối.** Đưa câu giải thích vào `caption` của hình, hoặc gộp hai hình. Không được bỏ ý.
4. **Chữ trong hình quá nhỏ.** Trên điện thoại (390px) khung 400 chỉ còn khoảng 320–340px, tức chữ nhỏ đi khoảng 0,8 lần; widget khung 640 còn khoảng 0,5 lần. Mốc cuối cùng là chữ tiếng Việt trong hình phải cao **≥ 14px** trên điện thoại. Vì vậy:
   - Lớp 3–5: chữ trong khung 400 cỡ **≥ 22** (ra khoảng 18px), tuyệt đối không dưới 18.
   - Lớp 6–9: chữ trong khung 400 cỡ **≥ 18** (ra khoảng 14–15px). Cỡ 16 cũ chỉ ra khoảng 13px, không đạt.
   - Widget vẽ khung rộng (640): chữ trong SVG **≥ 30** ở mọi lớp, hoặc thu khung lại. Câu hướng dẫn trong widget đưa ra HTML (`wk-msg`, `wk-value`, `wk-label`), không vẽ trong SVG.
   - Đo đúng: cỡ chữ thật = `getComputedStyle(text).fontSize` × (chiều rộng hiển thị của SVG ÷ chiều rộng `viewBox`). Đừng đo bằng chiều cao `getBoundingClientRect()` của `<text>`: viền trắng (`stroke`) làm nó cao hơn thật. `tests/e2e/grade4.js` hiện còn đo kiểu cũ.
   - Các bài viết trước 05/12/2026 theo mốc cũ (lớp 6–9 cỡ 16, widget 28) chưa được nâng; xem báo cáo rà của Qoder ngày 05/12/2026.
5. **Hình vẽ theo cảm tính.** Góc, tia sáng, kim đồng hồ phải tính bằng lượng giác (`onCircle`), không ước chừng.
6. **Đổi nội dung đã kiểm định.** Không đổi id câu hỏi, đáp án đúng, đáp số, dung sai, widget, PhET, hay video đã có `verified`.

## Quy trình bắt buộc trước khi giao bài

```bash
node tools/render-figures.js <id> both   # chụp mọi hình ở chế độ Việt + Anh -> scratchpad/renders/*.png
node tools/render-figures.js <id> vi
npm test                                 # cần Node; mọi test phải xanh
```

Mở **từng** ảnh PNG và tự hỏi:
- Có chữ đè chữ, chữ đè hình hay tràn khung không?
- Số đếm có khớp không?
- Vật lý, hình học, hoá học có vẽ đúng không?
- Bé 8 tuổi nhìn hình có hiểu ý mà không cần đọc chữ không?

Bài sửa thì tăng `version` của bài lên 1.

## Checklist năm hướng (khi đưa một cụm bài hay một môn vào lộ trình)

Chi tiết, việc đã làm và điều kiện của từng hướng: `docs/NAM-HUONG.md`. Một cụm chỉ được coi là đã vào lộ trình khi đạt đủ năm mục:

1. **Biết nên học gì.** Cụm có kiểm tra đầu vào: mỗi kỹ năng 1 câu, và còn ít nhất 2 câu khác để luyện và hỏi lại. Khi chưa đủ dữ liệu, app hiện "cần kiểm tra thêm", không đoán.
2. **Luyện và ôn theo kỹ năng.** Mọi câu được xếp đúng một kỹ năng (`js/skill-map.js` hoặc `SKILLS` trong `js/today.js`; `tests/skill-map.test.js` phải xanh). Có câu biến thể khi phù hợp. Bằng chứng tách rõ ba trường hợp: tự làm đúng, đúng sau gợi ý, tự làm đúng ở lần ôn sau. Sau đó chạy lại `node tools/skill-coverage.js --write`.
   - Kỹ năng tính toán có thể thêm **mẫu câu sinh theo tham số** (`js/gen.js`, mẫu Toán 3 ở `js/gen-toan3.js`): mỗi mẫu là một hàm JS tự tính đáp án và các lỗi sai thường gặp, mã câu `gen.<mẫu>.<seed>` cố định nên tải lại vẫn ra đúng số. Câu có hình, câu tìm lỗi sai, câu "nếu… thì…" vẫn soạn tay. `tests/gen.test.js` chạy mọi mẫu với nhiều seed.
   - Kỹ năng Toán 3 gắn một mã **yêu cầu cần đạt** (Chương trình 2018) trong `js/skill-map.js` (`yccdOf3`): mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt lớp 3, lời yêu cầu chép nguyên văn Thông tư 32/2018.
3. **Kết quả dẫn tới việc làm tiếp.** Câu đề thi thử của cụm được gắn kỹ năng, nên kết quả có nút "Luyện phần này". Trang Bố mẹ dùng cùng dữ liệu và hiển thị riêng từng bé.
4. **Thao tác để hiểu, rồi tự giải.** Mô phỏng chỉ dùng khi nó dạy ý chính, theo thứ tự dự đoán → thao tác → giải thích. Sau đó có một câu mới cùng kỹ năng để kiểm tra bé tự vận dụng. Nhiệm vụ tự động phải do widget tự tích, có driver thật trong `tests/e2e/drivers-*.js`.
5. **Kiểm thử trước và sau khi phát hành.** CI (`node tests/e2e/critical.js`) xanh trên commit sẽ gộp. Luồng trên điện thoại, lưu và phục hồi tiến độ, tách hồ sơ và đường dẫn bài đều đã kiểm. Sau khi triển khai, chạy `tools/check-deploy.js` và mở một bài thật (xem `docs/TRIEN-KHAI.md`).

## Phân vai khi nhiều agent cùng làm

- Mỗi agent chỉ sửa `lessons/<id của mình>/` và `tests/<id của mình>.test.js`. Không sửa `js/`, `css/`, `docs/`, `index.html`, `lessons/manifest.js` nếu không được giao.
- **Một model viết, một model khác rà.** Người rà phải mở ảnh render ra xem, không chỉ đọc mã.
- Báo cáo cuối gồm: đã đổi gì, kết quả test, và chỗ chưa chắc (một sự kiện, một hình, một câu tiếng Việt cần người bản ngữ đọc lại).
- Không commit, không deploy nếu không được giao.

## Tiếng Việt tự nhiên

Chuẩn giọng văn, lỗi "văn dịch" và thuật ngữ SGK nằm ở `docs/VIET-STYLE.md`. Đọc trước khi viết bất kỳ câu tiếng Việt nào.

Nếu được giao "sửa tiếng Việt cho tự nhiên":
- Chỉ sửa trường `vi`.
- Giữ nguyên nghĩa, số, đơn vị, thuật ngữ SGK và các dấu `**đậm**`.
- Giữ trong giới hạn số từ ở bảng trên.
- Sau đó chạy `npm test` và render lại hình nếu đã sửa chữ trong SVG.

Khi giao việc sửa tiếng Việt cho một model khác, không cho model đó sửa tệp `.js`. Đi qua tệp trung gian:
```bash
node tools/vi-roundtrip.js export <id>   # -> scratchpad/vi/<id>.json: [{key, where, vi, en, maxWords}]
# model kia chỉ sửa trường vi trong tệp JSON
node tools/vi-roundtrip.js apply <id>    # gắn lại; từ chối câu đổi số, đơn vị, **đậm**, vượt maxWords, chữ trong hình dài hơn 10%
```
Câu bị từ chối nằm ở `scratchpad/vi/<id>.rejected.json` kèm lý do, gửi lại được ngay.

**Cách hiện dùng (chủ quyết 12/2026, thay cho `agy`): tệp .md cho Gemini bản desktop.** Chủ tự dán tệp vào Gemini rồi dán câu trả lời đè lại vào chính tệp đó.
```bash
# Mỗi bài/đề một tệp .md, để trong thư mục đợt NGOÀI repo (chủ đã chỉ chỗ; không commit; lệnh từ chối thư mục trong repo chưa gitignore):
node tools/vi-roundtrip.js export-md <id> "<thư mục đợt>" [--new-since origin/qoder-noi-dung]
# Sau khi chủ báo Gemini sửa xong:
node tools/vi-roundtrip.js apply-md "<thư mục đợt>/<base>.md"   # tệp trả lời được đặt tên khác cũng được, miễn bắt đầu bằng <base>
```
`<id>` là id bài (`b7-respiration`), đề thi thử (`exam:khtn7-t1`) hoặc đề ôn học kỳ (`semester:science7`, chỉ lấy chữ riêng của đề, không lấy câu mượn từ bài). `--new-since` chỉ xuất các câu mới hoặc đã đổi so với nhánh đó. Câu `vi:` Gemini xuống dòng được đọc đủ. Lệnh từ chối câu đổi số, đơn vị, kí hiệu toán (AB, ∠C, <, =, dấu âm, dấu chia `12 : 3`…), `**đậm**`, `en`, vượt maxWords, ngắn đi quá 40%, hay mục có dòng `vi:` bị hỏng (ví dụ mất dấu hai chấm sau `vi`) hoặc có hai dòng `vi:`. Dấu hai chấm nối hai ý (`thêm 1: 99 999 + 1`) thì Gemini bỏ được. Vì vậy phép chia, tỉ số luôn viết có khoảng trắng hai bên (`12 : 3`, `v = s : t`), không viết `12: 3`: công cụ coi mọi " :" có khoảng trắng phía trước là phép chia. Câu bị từ chối giữ bản cũ, nằm ở `<base>.rejected.md` (dán lại cho Gemini được ngay). Bản gốc để kiểm nằm ở thư mục ẩn `.vi-roundtrip/` cạnh tệp .md, đừng xoá trước khi apply.

Cách cũ (không dùng nữa, chủ đã thôi `agy`): gộp cả vòng JSON vào một lệnh, dùng Gemini Neon qua `agy`:
```bash
node tools/gemini-vi.js <id>             # export -> Gemini -> apply -> gửi lại câu bị từ chối (2 lần) -> scratchpad/vi/<id>.diff.txt
```
Đọc `<id>.diff.txt` (trước/sau) trước khi commit: Gemini viết tự nhiên nhưng đôi khi đổi nghĩa hoặc làm các câu phản hồi giống nhau.
