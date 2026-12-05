# Đặc tả đợt 11 · Toán 8 — quy ước chung cho agent

Chủ đợt: Qoder · Nhánh `dot11-lop8` (gốc `2262fa6`) · Owner bài: `Qoder-dot11`
Bảng phủ chương trình và lý do tách bài: `docs/spec-lop8/coverage.md`.

## 1. Ranh giới tệp

Agent soạn bài **chỉ được sửa trong hai đường**: `lessons/<id>/` (lesson.js, widgets.js, css nếu bài cần) và `tests/<id>.test.js`.
Cấm: `lessons/manifest.js`, `js/`, `css/`, `index.html`, `docs/`, thư mục bài của agent khác, và mọi lệnh `git commit` / `git push` / `git checkout` / `git stash`. Chủ đợt đăng ký manifest và courses, gộp commit.
Các bài `m8-polynomials`, `m8-identities`, `m8-cubes`, `m8-poly-ops` **đang bị PR #20 sửa** — chỉ đọc để lấy tiền đề, không sửa.

Manifest đã có sẵn 8 dòng, theo đúng thứ tự phụ thuộc, nên bài sau có thể trỏ tiền đề vào bài sau khi bài trước chưa viết xong. Tệp `lesson.js` và `widgets.js` hiện là giữ chỗ một dòng — thay toàn bộ.

## 2. Cơ chế "luyện theo kỹ năng" mà app đã có (dùng đúng cái này, không xây mới)

| Muốn gì | Dùng trường nào | Đã được kiểm chứng ở |
|---|---|---|
| Gắn câu hỏi vào một trong sáu kỹ năng của biểu đồ kĩ năng | `q.skills = ['concept','visual']` — 1 đến 2 giá trị trong `concept, reason, apply, visual, compute` (`care` do hành vi, không gán thủ công) | `js/validate.js:78`, `js/guard.js:21` và `js/guard.js:163` |
| Cho học sinh gặp **biến thể** sau khi trả lời sai | `q.variants = [{ prompt, explain, options }]` trên câu `mcq`; app tự xoay sang variant sau khi qua cửa "vì sao sai" | `js/components.js:215` và `js/components.js:346` |
| Phản hồi **cho lỗi thường gặp** | `o.feedback` cho từng phương án; với 1–2 phương án sai quan trọng nhất thì viết thêm `o.gate = { prompt, options: [{text}, …] }` để học sinh phải giải thích chứ không đoán lại | `js/guard.js:60`, `js/validate.js:100` — **chưa bài nào trong app dùng `gate` tự viết; đợt 11 là đợt đầu** |
| Kiểm tra hiểu trước khi cho điểm | `q.kind` ∈ `explain, find-error, what-if, real-world, connect, predict, compute`; câu bắt buộc có `connect` khi bài có tiền đề | `js/validate.js:9`, `js/validate.js:10`, `js/validate.js:248` |
| Widget tự tick nhiệm vụ khám phá | trong widgets: `ctx.done('<taskId>')` (không phải `mark`), task có `auto: true` sẽ hiện badge | `js/lesson-view.js:88` và `js/lesson-view.js:93` |

Mỗi bài viết **3–5 cụm kỹ năng** ngay trong bài (explore + practice + apply), mỗi cụm có: một câu kiểm tra hiểu (`explain`/`what-if`/`connect`), 2–3 biến thể luyện (dùng `q.variants` hoặc các câu rời trong `practice`/`apply`), và phản hồi cho đúng lỗi học sinh hay mắc. App **chưa có** màn chọn "luyện riêng kỹ năng X" — ghi rõ trong báo cáo những cụm có thể tách thành màn riêng sau, đừng tự thêm hệ thống điểm hay giao diện mới.

## 3. Quy tắc kỹ thuật đã kiểm tra bằng test thật

- `version` của bài mới là `1`; sửa bài cũ thì tăng lên. `js/validate.js:141` bắt buộc `version >= 1`.
- `steps.summary.links` phải chứa hết các prerequisite (`js/validate.js:229`); prerequisite phải đứng trước trong manifest và **cùng khối lớp** (`js/validate.js:276` + `tests/p7-electromagnet.test.js:31`), khác khối thì chuyển vào `related`.
- `js/kl.js:60` in cảnh báo nếu prerequisite/related trỏ tới id không có trong manifest — không bịa id.
- `tests/option-balance.test.js` (ngưỡng 0.4): trong các câu `mcq` một đáp án có từ 3 phương án, số câu mà đáp án đúng là phương án **dài nhất một mình** theo `text.vi.length` không được vượt 40%.
- `tests/visual-first.test.js` cho khối 6–9: chain item ≤ 24 từ, text block ≤ 40, callout ≤ 45, check prompt ≤ 35, keyPoint ≤ 14 từ, bước `why` ≤ 14 block. Chữ trong phương án **không** bị giới hạn độ dài.
- Bảng chữ cái của app không có glyph trong U+1D400–U+1D7FF (𝕀, ℝ kiểu đôi nét…), render ra ô vuông. ℕ ℤ ℚ ℝ ⇒ ⇔ ↔ ⊂ ∅ ≤ ≥ ≠ ° √ π dùng tốt.
- Kiểm hình bị cắt: `node ../svgfit-all.js <id>` chạy từ gốc worktree. `DUOI+n` = nhãn tràn đáy viewBox (mục tiêu 0), `LE(x)/R(y)` = ước lượng tràn trái/phải, `*` sau taskId = task auto.
- Nạp test: `const { load } = require('./helpers'); const { KL } = load({ lessons: ['<id>'] });`. Mảng tạo trong vm **so sánh `deepEqual` với mảng ngoài vm sẽ fail** — dùng `.join()` hoặc so từng phần tử.
- Tiếng Việt theo `docs/VIET-STYLE.md`: không viết hoa toàn bộ từ giữa câu; dấu trừ trong công thức dùng `−` (U+2212) nhất quán như các bài lớp 7 đã hợp nhất; VI và EN phải cùng bản chất toán học, không dịch thoát.

## 4. Cách tự kiểm trước khi báo

```sh
# chạy từ gốc worktree
node --test tests/<id>.test.js
node tools/render-figures.js <id> both   # ảnh ra scratchpad/renders/, phải mở từng ảnh bằng mắt
node --test tests/lessons.test.js tests/option-balance.test.js tests/visual-first.test.js
node ../svgfit-all.js <id>
```

Ba test toàn cục (`lessons`, `option-balance`, `visual-first`) duyệt **mọi** bài trong manifest, nên khi nhiều agent cùng viết thì chúng sẽ báo lỗi của bài người khác đang dở. Chỉ xử lý lỗi nêu đúng id của mình, phần còn lại ghi nguyên văn vào báo cáo; chủ đợt chạy lại toàn bộ sau khi gộp.

Báo cáo gồm: số câu hỏi từng loại, danh sách kỹ năng đã gắn `q.skills`, số `q.variants` và `o.gate` đã viết, kết quả bốn lệnh trên, và mọi chỗ phải suy từ SGK mà SGK in thiếu/không rõ.

## 4b. Kiểm qua giao diện thật — `tests/e2e/grade8-drill.js`

```sh
PLAYWRIGHT_PATH="$HOME/Documents/Kid learning/source/node_modules/playwright" \
  node tests/e2e/grade8-drill.js [<id> …]      # mặc định: 8 bài đợt 11
```

Runner này mở từng bài trên iPhone 390 px và **exit code khác 0** nếu một trong các điều kiện sau đỏ, nên dùng được cả trong CI lẫn khi rà tay:

- đi đủ 7 bước tới màn "xong bài"; đo tràn ngang ở 390 px;
- trả lời **sai** để bắt cửa "vì sao sai", so văn bản cửa với `o.gate` tự soạn (phân biệt cửa tự soạn với cửa suy biến sinh từ `kind`/`type`), và thử chọn sai ngay trong cửa để chắc app **giữ** học sinh lại;
- qua cửa xong thì kiểm tra đề có đổi sang `q.variants` thật không — runner đọc **đề đang hiển thị** để tìm phương án đúng, vì app tráo lại thứ tự phương án khi xoay biến thể (`js/components.js:346`);
- kiểm gợi ý `q.hint` hiện ra sau lần sai đầu (`.fb-info` ở `js/components.js:251`);
- đọc `KL.guard.radar` trước và sau để chắc nhãn `q.skills` chảy vào lăng kính kỹ năng ở trang phụ huynh;
- tải lại trang để xác nhận tiến độ, số câu sai và thẻ ôn vẫn còn; reset rồi chạy lại lần hai ở chế độ "sai trước".

Bảng in ra mỗi bài: số câu, số câu có `q.skills`, số câu có `q.variants`, số `o.gate`, số `q.hint`, số lần cửa hiện **đúng văn bản tác giả**, số lần xoay biến thể, số lần gợi ý hiện ra, đã lưu tiến độ, đã làm lại đạt.

Chuẩn đối chiếu: chạy trên `m8-pythagoras` (bài cũ, chưa dùng cơ chế mới) cho ra `tagged 0/6`, `variantQs 0`, `gateOpts 0`, cửa "vì sao sai" là bản suy biến, tiến độ vẫn lưu và chạy lại được. Bài mới phải khác chuẩn đó ở cả bốn chỉ số.

Hai điểm phải biết khi đọc số của runner:
- **chỉ đếm cửa tự soạn khi nó bấm vào phương án sai CÓ `o.gate`**; bấm phương án sai đầu tiên sẽ luôn ra cửa suy biến và dương tính giả (đã sửa trong `wIdx`);
- `correctIndexMoved` có thể `false` dù biến thể đã xoay thật — index mới vẫn có thể trùng; bằng chứng chắc là cột "xoay" (đổi đề).

`scratchpad/ui-courses.js` (không vào repo) là phần bổ sung: bấm **thẻ bài trên trang môn học** thay vì gõ hash, kiểm 13 thẻ Toán 8 trong 5 chương, không tràn ngang, và trạng thái thẻ đổi `available → started`.


## 5. Nguồn SGK của đợt này

Nguồn là ba bản scan **Kết nối tri thức** trên máy của chủ đợt (Toán 8 tập hai cho Bài 21–29, Toán 8 tập một cho Bài 9); ảnh scan có bản quyền nên không vào repo — ai rà cần mở sách giấy hoặc bản được phép trên máy mình. Quy ước ánh xạ: trang in = trang PDF − 1.
Sách là ảnh scan, không có lớp văn bản (`pdftotext` trả về rỗng), nên mở bằng Read với tham số `pages`. Tệp OCR trên máy chỉ có một phần và không phủ các trang của đợt này — **không dùng OCR cho đợt 11**, đọc trực tiếp trang scan.

## 6. Bàn giao đợt 11 — số do chủ đợt đo lại (không lấy số từ báo cáo agent)

Mọi con số dưới đây đo bằng `node --test`, `node ../svgfit-all.js`, `node tests/e2e/grade8-drill.js` và `scratchpad/ui-courses.js` trên chính worktree này. Cột "drill" lấy từ bảng của runner: **chỉ đếm practice + apply**, nên `variants`/`gate` ở đây nhỏ hơn tổng trong bài (câu `check` ở bước why không vào bảng).

| bài | SGK (trang in = PDF) | câu (tổng/why) | skills | variants | `o.gate` | `q.hint` | test riêng bài | drill 390 px |
|---|---|---|---|---|---|---|---|---|
| `m8-factoring` | Bài 9, 42–47 = 43–48 | 16 (12+4) | 16/16 | 3 (6) | 4 | 4 | 20/20 | xanh |
| `m8-fractions-alg` | Bài 21–22, 4–12 = 5–13 | 12 (9+3) | 12/12 | 2 (3) | 5 | 4 | 25/25 | xanh |
| `m8-fractions-alg-ops` | Bài 23–24, 15–24 = 16–25 | 18 (13+5) | 18/18 | 5 (8) | 4 | 1 | 11/11 | xanh |
| `m8-linear-eq` | Bài 25, 27–32 = 28–33 | 15 (11+4) | 15/15 | 3 (6) | 3 | 4 | 51/51 | xanh |
| `m8-word-problems` | Bài 26, 33–36 = 34–37 | 12 (10+2) | 12/12 | 2 (4) | 11 | 1 | 49/49 | xanh |
| `m8-functions-graphs` | Bài 27, 40–46 = 41–47 | 15 (11+4) | 15/15 | 3 (4) | 8 | 5 | 27/27 | xanh |
| `m8-linear-function` | Bài 28, 47–50 = 48–51 | 13 (12+1) | 13/13 | 4 (6) | 4 | 2 | 19/19 | xanh |
| `m8-slope` | Bài 29, 51–54 = 52–55 | 13 (12+1) | 13/13 | 3 (6) | 5 | 4 | 44/44 | xanh |
| **Tổng** | 9 bài SGK → 8 bài app | **114** | **114/114** | **43** | **44** | **21** | **246/246** | **8/8** |

### Đã kiểm (nguyên văn)
- `npm test` → **tests 3427, pass 3427, fail 0**.
- `node --test tests/m8-*.test.js` (8 bài) → **246/246**.
- `npm run test:e2e` (smoke) → `E2E OK (16 steps)`.
- `node tests/e2e/grade8-drill.js` → 8/8 xanh; mỗi bài: 0 lỗi console, `noHScroll: true`, lưu tiến độ sau tải lại, mở lại vào `hook`, làm lại đạt `done`, có cửa tự soạn bật đúng văn bản tác giả, có xoay biến thể, có gợi ý hiện sau lần sai đầu.
- `node ../svgfit-all.js <id>` cho cả 8 bài → 0 cắt đáy, 0 lệch chữ.
- `scratchpad/ui-courses.js`: trang **Toán 8** (`#/subject/toan8`) hiện 13 thẻ trong 5 chương, 0 tràn ngang, bấm thẻ vào bài thật (không gõ hash), thẻ đổi `available → started`.
- Kiểm danh mục: `load({lessons:true})` → 94 bài, **0 cảnh báo**, không `prerequisites`/`related` nào trỏ tới id không tồn tại trên nhánh này.
- Kiểm vệ sinh repo công khai: không có đường dẫn tuyệt đối trên máy, không tên tệp ảnh scan/OCR, không PIN hay API key trong 25 tệp sẽ commit.

### Đã đổi ở tầng dùng chung (cần người duyệt, không phải nội dung bài)
1. `tests/e2e/lib.js`: thêm `liveVariant(box, q)` và dùng trong `answer()` khi `mode === 'wrong-first'`. Bug cũ: bấm theo index của câu **gốc**, mà qua cửa thì app đổi sang `q.variants[i]` và **tráo lại thứ tự phương án** (`js/components.js:346`) → mọi e2e "sai trước" trên bài có variants sẽ kẹt. 8 bài đợt 11 là những bài đầu dùng variants.
2. `tests/guard.test.js`: luật cũ buộc văn bản đúng của cửa **bằng nguyên văn `o.feedback`** — cả 31 cửa tự soạn của đợt này "vi phạm", nhưng khối phân tích in nguyên văn feedback ngay phía trên cửa (`js/components.js:334-338`) nên luật đó biến cửa thành trò chép dòng vừa đọc. Luật mới: gate **sinh** vẫn bắt buộc nguyên văn; gate **tự soạn** bắt buộc *khác* nguyên văn + có `prompt` đủ `{vi, en}`; giữ nguyên các ràng buộc 2–3 phương án / một đáp án đúng / không rò feedback đáp án đúng / đôi một khác.
3. `tests/e2e/grade8-drill.js` (mới): runner có exit code, mô tả ở §4b.
4. `docs/CURRICULUM.md`: dòng Toán 8 ghi số bài + số trang in theo mục lục scan; chú giải `[đ11]` = đã soạn trên nhánh `dot11-lop8`, chờ gộp.

### Chưa kiểm hoặc còn mở
- **Chưa đối chiếu lại trang scan SGK lượt cuối**: số trang ở đặc tả là do agent soạn mở và chép; chủ đợt không đọc lại từng trang sau khi nội dung chốt. Người rà nên spot-check, ưu tiên `m8-fractions-alg-ops` (Bài 23–24) và `m8-slope` (góc α, 0° < α < 180°).
- **Kéo-thả trên cảm ứng thật** chưa ai xác nhận: drill dùng chuột; `pointer capture` và `touch-action` trên Safari/iOS chưa test.
- Màn **"ổ câu sai"** không nằm trong drill → `fixed: 0` ở mọi mẫu (chỉ là giới hạn thí nghiệm; smoke.js lớp 7 có phủ drill session sửa câu sai).
- **Nhãn tự tin** (`confChip`) không bật khi chạy với `timeScale: 0.01` → chiến lược "click mù" chưa có bằng chứng cho lớp 8.
- **Tên cụm kỹ năng trong dữ liệu**: chỉ `m8-fractions-alg-ops` ghi `q.notes = 'Cụm N · …'` cho từng câu; 7 bài kia cụm chỉ nằm trong `docs/spec-lop8/toan8-wave1.md`. App **chưa có** màn "luyện riêng kỹ năng X", nên đây là bước chuẩn bị dữ liệu cho màn đó, không phải lỗi nội dung.
- 6 **bộ luyện Toán 7** (đợt 10) vẫn chưa nối vào UI; lớp 8 chưa có bộ luyện riêng.

### Thứ tự đề xuất cho đợt kế tiếp
1. **Toán 8 sóng 2 — hình học & số liệu** (Ch. III–V, in 48–109): `m8-quadrilaterals`, `m8-parallelogram`, `m8-rect-rhombus-square`, rồi `m8-thales` → `m8-midline` → `m8-bisector`, cuối cùng `m8-data-charts`. Đây là chỗ duy nhất cần widget động (kéo đỉnh tứ giác, thước + lưới) nên nên làm khi harness lớp 8 đã đứng vững.
2. **KHTN 8 — các cụm trống ưu tiên cao** đã ghi trong `coverage.md` §2: tính theo phương trình hoá học + nồng độ dung dịch; nhiệt (nội năng, ba cách truyền nhiệt, nở vì nhiệt); điện (cường độ, hiệu điện thế, thực hành); áp suất chất lỏng + lực đẩy Archimedes. **Chờ PR #20/#27 gộp xong** vì họ đang sửa chính các bài KHTN 8 hiện có.
3. `m8-probability` (Ch. VIII) và `m8-similar` + `m8-pyramids` (Ch. IX–X) xếp sau; `m8-pythagoras` đã phủ Bài 35.
4. Nối **6 bộ luyện lớp 7** vào UI và cân nhắc màn luyện theo cụm kỹ năng (dùng `q.notes` làm khoá).
