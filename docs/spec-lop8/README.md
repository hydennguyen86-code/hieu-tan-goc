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
node --test tests/lessons.test.js tests/option-balance.test.js tests/visual-first.test.js
node ../svgfit-all.js <id>
```

Báo cáo gồm: số câu hỏi từng loại, danh sách kỹ năng đã gắn `q.skills`, số `q.variants` và `o.gate` đã viết, kết quả bốn lệnh trên, và mọi chỗ phải suy từ SGK mà SGK in thiếu/không rõ.

## 5. Nguồn SGK của đợt này

Toán 8 tập hai, `Book Source/08-sgk-toan-8-tap-hai.pdf` (trang in = trang PDF − 1). Toán 8 tập một cho Bài 9: `Book Source/08-sgk-toan-8-tap-mot.pdf`.
Sách là ảnh scan, không có lớp văn bản (`pdftotext` trả về rỗng), nên mở bằng Read với tham số `pages`. Tệp OCR chỉ có một phần (`Book Source/ocr/txt/t8b` = tập hai trang PDF 2–5 và 87–102; `t8b` không phủ các trang của đợt này) — **không dùng OCR cho đợt 11**, đọc trực tiếp trang scan.
