# SPEC — Kid Learning App ("Hiểu Tận Gốc") v1

Người viết: Fable (nhạc trưởng). Nguồn yêu cầu: `docs/BRIEF.md`, `docs/CURRICULUM.md`.
Bài mẫu chuẩn vàng: `lessons/p7-friction/` (đọc cả `lesson.js` và `widgets.js` trước khi viết bài).
Quy tắc tối thượng: **mỗi file một chủ**. Worker chỉ sửa file của gói mình; cần đổi lõi thì ghi `docs/requests/<gói>.md`.

## 1. Kiến trúc và lý do

| Quyết định | Lý do |
|---|---|
| Web tĩnh, script thường (IIFE gắn vào `window.KL`), không ES module, không `fetch`, không build | Phải chạy khi double-click `index.html` (file://). Trình duyệt chặn module/fetch trên file://. Đã kiểm bằng Chromium qua file://. |
| Bài học nạp bằng thẻ `<script>` động theo `lessons/manifest.js`; mỗi bài tự gọi `KL.registerLesson` / `KL.registerWidget` | Worker thêm bài mà không đụng lõi. Manifest đã có sẵn mọi dòng v1 và mọi file placeholder. |
| Đồ thị (id, tên, lớp, môn, prerequisites, related, ref SGK) nằm ở manifest; nội dung nằm ở file bài | Một nguồn sự thật cho đồ thị; bản đồ vẽ được cả khi bài chưa viết ("Đang soạn"). |
| Song ngữ bằng CSS: mọi chuỗi là `{vi, en}`, cả hai nằm trong DOM, `html[data-lang=vi|both|en]` quyết định hiển thị | Đổi ngôn ngữ không vẽ lại, không mất trạng thái widget. Mặc định `both` (Việt to, Anh nhỏ bên dưới). |
| FSRS: vendor `ts-fsrs` 5.4.2 bản UMD (`vendor/ts-fsrs.umd.js`, MIT), tắt short-term steps, không fuzz, tối đa 180 ngày | Trẻ học mỗi ngày một lượt nên mọi lần chấm đều hẹn ≥1 ngày; thẻ "Quên" được hỏi lại ngay trong phiên bởi UI. |
| Video = thẻ link mở tab mới, không nhúng iframe YouTube | Trình phát nhúng YouTube thường từ chối chạy từ file:// (thiếu referrer). Link luôn chạy. |
| PhET = iframe chỉ nạp khi bé bấm, có kiểm `navigator.onLine`, thông báo dự phòng, link mở tab mới, ghi công CC BY-NC 4.0 (giấy phép từ 29/03/2026; chỉ dùng phi thương mại) | PhET luôn là phần PHỤ. Mỗi bài bắt buộc có widget tự viết chạy offline. |
| Test: `node --test` trên lõi không DOM (nạp script vào `vm`) + Playwright e2e qua file:// | Không thêm dependency cho app. Playwright chỉ dùng trên máy dựng. |

## 2. Cây thư mục và chủ file

```
index.html                         [Fable]
css/app.css                        [Fable]  design tokens + mọi component + "widget kit" (.wk-*)
vendor/ts-fsrs.umd.js, .LICENSE    [Fable]  không sửa
js/kl.js                           [Fable]  namespace, registry, graph, util, KL.now
js/i18n.js                         [Fable]  chuỗi UI, KL.t, KL.i18n.*
js/store.js                        [Fable]  localStorage, xuất/nhập
js/srs.js                          [Fable]  FSRS, hàng đợi ôn, xen kẽ
js/mastery.js                      [Fable]  điểm, vững bài, mở khoá
js/guard.js                        [Fable]  chống đoán mò, nhật ký lỗi, 6 kĩ năng (logic thuần)
js/insight-views.js                [Fable]  trang Lỗi hay sai, phiên luyện lại, radar, tổng kết cho bố mẹ
js/rewards.js                      [Fable]  huy hiệu, điểm thi đua tuần, mã thành tích (logic thuần)
js/ai.js                           [Fable]  lớp Claude API tuỳ chọn + phân tích cục bộ thay thế
js/arena-views.js                  [Fable]  trang Thành tích, thẻ AI ở trang Bố mẹ
start.command, start.bat           [Fable]  mở app qua máy chủ tĩnh 127.0.0.1 (chỉ cần cho AI nếu file:// bị chặn)
js/validate.js                     [Fable]  kiểm schema bài + manifest
js/svg.js                          [Fable]  bộ công cụ SVG/kéo thả/animation
js/components.js                   [Fable]  KL.ui: câu hỏi, phản hồi, PhET, video, thẻ nhớ, figure...
js/views.js                        [Fable]  chọn hồ sơ, trang chủ, bản đồ, ôn tập, bố mẹ
js/lesson-view.js                  [Fable]  trình chạy bài 7 bước
js/app.js                          [Fable]  boot, nạp bài, router
lessons/manifest.js                [Fable]  đồ thị kiến thức — worker KHÔNG sửa
lessons/p7-friction/{lesson,widgets}.js   [Fable]   bài mẫu
lessons/p7-speed/, lessons/p7-braking/    [Opus-A]
lessons/p7-sound/, lessons/p7-reflection/ [Opus-B]
lessons/c7-atom/, lessons/c7-elements/    [Opus-C]
lessons/c7-molecules/, lessons/c7-valence/[Opus-D]
lessons/m7-angles/, lessons/m7-parallel/  [Sonnet-A]
lessons/m3-mul-div/, m3-fractions/, m3-perimeter-area/ [Sonnet-B]
lessons/s3-plant-parts/, s3-day-night/    [Sonnet-C]
tests/helpers.js, core.test.js, lessons.test.js, p7-friction.test.js  [Fable]
tests/<lessonId>.test.js           [chủ của bài đó]  test mô hình thuần của widget
tests/e2e/lib.js, tests/e2e/smoke.js      [Fable]
tests/guard.test.js                [Fable]
tests/e2e/full.js                  [Sonnet-E2E, Fable chỉnh ở giai đoạn 4 cho cổng chống đoán mò]
docs/BRIEF.md, CURRICULUM.md       (người dùng)  chỉ đọc
docs/SPEC.md, DISPATCH.md          [Fable]
docs/requests/<gói>.md             [gói đó]  yêu cầu đổi lõi / lỗi phát hiện
docs/screenshots/<gói>-*.png       [gói đó]  (core-*.png của Fable)
scratchpad/<gói>/                  [gói đó]  thư mục tạm, không ship
```
Mỗi thư mục bài có đúng 2 file bắt buộc: `widgets.js` (nạp trước) và `lesson.js`. Placeholder đã có sẵn: **thay toàn bộ nội dung file**, không đổi tên, không thêm file khác trong `lessons/` (ngoại lệ: không có).

## 3. Schema bài học (`KL.registerLesson({...})`)

Kiểu `Bi = { vi: string, en: string }` (cả hai bắt buộc, không rỗng). Đánh dấu nội dòng: `**đậm**`, `*nghiêng*`, `\n` xuống dòng. Không HTML.
`Figure = { svg: '<svg viewBox=...>' | widget: '<id>/<tên>', props?, alt: Bi, caption?: Bi }` (đúng một trong svg/widget).

```js
KL.registerLesson({
  id: 'p7-friction',          // phải trùng một dòng trong manifest
  version: 1,                  // tăng khi sửa nội dung sau phát hành
  minutes: 30,                 // ước lượng
  summary: Bi,                 // 1 câu gợi tò mò, ≤160 ký tự (vi)
  terms: [ { vi, en, note?: Bi } ],        // 3–12 thuật ngữ; LUÔN hiện song song Việt–Anh
  videos: [ {                               // 2–6; ít nhất 1 vi và 1 en
    kind: 'video' | 'search',
    lang: 'vi' | 'en', source: 'tên kênh', title: Bi,
    url,                       // video: https://www.youtube.com/watch?v=<11 ký tự> | search: https://www.youtube.com/results?search_query=...
    verified: 'YYYY-MM-DD'     // BẮT BUỘC khi kind='video': ngày đã kiểm chứng link
  } ],
  steps: {
    hook:    { scenario: Bi, figure?: Figure, prompt: Bi, options: [ { text: Bi } ] /*2–4*/, answer?: index, reveal: Bi },
    explore: { intro: Bi, widget: '<id>/<tên>', props?, tasks: [ { id, text: Bi, auto?: true } ] /*2–5*/,
               phet?: { sim: 'slug', locale: 'vi'|'en', title: Bi, task: Bi } },
    why:     { blocks: [ Block ] },          // 3–14 khối; ≥1 'chain', ≥1 'check'
    summary: { figure: Figure, keyPoints: [Bi] /*3–6*/, links?: [ { lesson: id, note: Bi } ] },
    practice:{ questions: [ Question ] },    // 4–8; ≥1 kind 'find-error', ≥1 'what-if', ≤2 'compute'
    apply:   { intro: Bi, figure?: Figure, questions: [ Question ] /*2–5*/, mission?: Bi },
    review:  { cards: [ { id, front: Bi, back: Bi, figure?: Figure } ] }   // 5–10
  }
});
```
`Block` (bước 3): `{type:'text', text}` (≤420 ký tự vi) · `{type:'figure', ...Figure}` · `{type:'callout', kind:'model'|'tip'|'warning'|'myth'|'real', text}` · `{type:'chain', title?, items:[Bi]}` (2–6 mắt xích lập luận, bé bấm "Vì sao tiếp?" để mở từng mắt) · `{type:'check', question}` (không tính điểm, phải đúng mới đi tiếp) · `{type:'widget', widget, props?}`.

`Question` chung: `{ id (kebab, duy nhất trong bài), type, kind, prompt: Bi, explain: Bi, hint?: Bi, figure?: Figure }`.
`kind` ∈ `explain | find-error | what-if | real-world | connect | predict | compute` (hiện thành nhãn).
| type | trường riêng |
|---|---|
| `mcq` | `options: [{ text: Bi, correct?: true, feedback: Bi }]` 3–5, đúng 1 đáp án đúng; `shuffle?: false` |
| `multi` | như mcq, 4–5 lựa chọn, ≥2 đúng và ≥1 sai |
| `order` | `items: [{ text: Bi }]` 3–6, VIẾT THEO THỨ TỰ ĐÚNG (app tự xáo); `wrongFeedback: Bi` |
| `numeric` | `answer: number, tolerance?: number, unit?: Bi, commonErrors?: [{ value, feedback: Bi }], wrongFeedback: Bi` |
| `classify` | `buckets: [{ id, label: Bi }]` 2–4; `items: [{ text: Bi, bucket, feedback: Bi }]` 4–8 |
| `open` | Con tự trả lời bằng lời: `points: [Bi]` 2–3 ý chính (vi ≤ 90 ký tự), `model: Bi` câu mẫu (vi ≤ 280). Con viết (≥ 8 ký tự) hoặc nói cho bố mẹ nghe rồi bấm "Con đã nói"; sau đó tích ý mình có, rồi mới thấy câu mẫu. Không khoá, không vào nhật ký lỗi; `first` = tích đủ mọi ý. Lời con viết lưu ở `answers[qid].open`, hiện ở trang Bố mẹ (5 câu mới nhất). Không dùng lại trong "Hôm nay học gì?". Có AI thì con bấm "Nhờ AI đọc câu trả lời" (`KL.ai.gradeOpen`, không chấm điểm). Thí điểm: m3-mul-div, s3-heat, m7-proportional, b7-photosynthesis (`a-own`, câu cuối bước 6). |

Ràng buộc do `KL.validate.lesson` kiểm (test đỏ nếu sai): song ngữ đủ; `en` không được là bản sao tiếng Việt, không chứa dấu tiếng Việt; MỌI lựa chọn có `feedback`; bài có prerequisites thì `summary.links` phải giải thích mối nối tới từng bài tiền đề và phải có ≥1 câu `kind:'connect'`; widget phải đặt tên `<lessonId>/...` và đã đăng ký; SVG có `viewBox`, không script/sự kiện/ảnh ngoài; URL video đúng dạng; id thẻ duy nhất.

Nút đồ thị (manifest, chỉ Fable sửa): `{ id, title: Bi, grade: 3–9 (KL.GRADES; lớp ≤ 5 dùng giao diện và giới hạn chữ của lớp 3, lớp ≥ 6 của lớp 7), subject: 'physics'|'chemistry'|'math'|'science', prerequisites: [id cùng lớp, đứng trước trong manifest], related: [id], ref: Bi (vị trí trong chương trình/SGK), foundation?: true, owner }`.

## 4. Schema tiến độ (localStorage, khoá `kl.v1`)

```js
{ app: 'kid-learning', schema: 1, createdAt, updatedAt,
  settings: { lang: 'vi'|'both'|'en', activeProfile: 'p7'|'p3'|null, langBy: { [profileId]: lang }, soundBy: { [profileId]: false } /* bé lớp 1–2 tắt đọc thành tiếng; chỉ lưu false */ },
  profiles: { p7: Profile, p3: Profile } }
Profile = { id, name, grade, avatar, createdAt, unlockAll: bool,
  lessons: { [lessonId]: { status: 'new'|'started'|'done', stepsDone: [tên bước], hook: {choice}|null,
      tasks: { [taskId]: bool }, checks: { [qid]: Ans }, answers: { [qid]: Ans }, mission: bool,
      runs, score, best, passed: bool, parentUnlocked: bool, startedAt, completedAt, updatedAt } },
  cards: { ['<lessonId>:<cardId>']: { lessonId, fsrs: {due, stability, difficulty, reps, lapses, state, last_review, ...},
      seen, wrongStreak, again, last: {rating, at} } },
  days: { ['YYYY-MM-DD']: { reviews, lessons, steps } },
  log: [ { t, type: 'review'|'lesson'|'step', ... } ]   // tối đa 400 dòng
}
Ans = { first: bool /*đúng ngay lần đầu?*/, tries: number, done: bool }
```
Mọi truy cập storage bọc try/catch; hỏng/không cho ghi thì chạy trong bộ nhớ và `KL.store.persistent=false` (trang Bố mẹ cảnh báo). Dữ liệu đọc không được thì cất sang `kl.v1.corrupt`. Xuất/nhập JSON ở trang Bố mẹ; nhập sai định dạng bị từ chối, không đụng dữ liệu cũ. Đổi id bài/thẻ/câu hỏi sau phát hành = mất tiến độ của mục đó → không đổi id.

## 5. API JS nội bộ

### 5.1 Đăng ký
- `KL.registerLesson(lesson)` — trong `lessons/<id>/lesson.js`.
- `KL.registerWidget('<lessonId>/<tên>', factory)` — trong `lessons/<id>/widgets.js`. Gắn mô hình thuần để test: `factory.model = {...}`.

### 5.2 Widget
```js
KL.registerWidget('p7-speed/race', function (host, ctx) {
  // host: <div> trống để vẽ vào.  ctx: { lessonId, grade, props, done(taskId), lang(), onLang(fn) }
  // ctx.done('id') tự tick nhiệm vụ khám phá có cùng id (bé vẫn tick tay được nếu widget trục trặc).
  return { destroy: function () {} };   // tuỳ chọn; lõi gọi khi rời trang
});
```
Luật widget: chỉ đụng DOM bên trong `host`; không biến toàn cục (bọc IIFE); không `localStorage` (trạng thái widget không cần lưu); không timer chạy mãi (dùng `KL.svg.animate(host, frame)` — tự dừng khi rời trang); chạy được bằng chuột, cảm ứng (pointer events qua `KL.svg.drag`) và có đường bàn phím/nút bấm thay thế cho thao tác kéo; chữ trong widget song ngữ (`KL.ui.bi`, `KL.svg.biText`); số thập phân hiển thị dấu phẩy; CSS riêng qua `KL.ui.addStyle('<lessonId>', css)` với tiền tố lớp riêng; điều khiển gắn `data-role="..."` để e2e lái được; mô hình tính toán tách thành hàm thuần `model` để unit test.

### 5.3 i18n
`KL.t(key, vars)` → Bi chuỗi giao diện · `KL.i18n.node(bi, tag?, cls?)` / `KL.ui.bi(...)` → phần tử song ngữ · `KL.i18n.plain(bi)` → chuỗi theo ngôn ngữ chính (aria-label, canvas) · `KL.i18n.fmt(bi, vars)` · `KL.i18n.getMode()` · `KL.i18n.onChange(fn)`.

### 5.4 Bộ SVG (`KL.svg`)
`el(tag, attrs, children)` · `create(w, h, {alt})` → `<svg>` co giãn · `biText(x, y, bi, {size, anchor, fill, weight})` (DOM) · `t(x, y, vi, en, opts)` (CHUỖI, dùng cho figure tĩnh trong lesson.js) · `arrowMarker(svg, color)` · `drag(svg, target, {start, move, end, key})` · `point(svg, evt)` · `polar`, `arcPath` · `animate(host, frame(dt, t))` · `reducedMotion()` · `colors`.

### 5.5 Thành phần (`KL.ui`) — lõi tự gọi, bài chỉ khai dữ liệu
`question(q, opts)` · `feedback` · `figure(fig, ctx)` · `phet(spec)` · `videoList(videos)` · `flipCard` · `ratingBar` · `termTable` · `callout` · `mountWidget` · `addStyle(id, css)` · `h(spec, attrs, children)` · `bi(...)` · `icon(name)` · `toast`.
Lớp CSS dùng lại trong widget: `.wk-controls .wk-group .wk-label .wk-seg .wk-btn .wk-range .wk-readout .wk-value .wk-msg`.

### 5.6 Chấm điểm và lịch ôn (lõi lo; bài không gọi)
`KL.mastery.recordAnswer / stepDone / finish / state / isUnlocked / redoQuestions` · `KL.srs.ensure / rate / due / preview / needsVideo` · `KL.now()` (đồng hồ thay được để test).

## 6. Quy tắc mastery và mở khoá

1. Bé phải đi tuần tự 7 bước; mỗi bước có cổng: (1) đã chọn dự đoán · (2) tick hết nhiệm vụ · (3) mở hết chuỗi "vì sao" + đúng mọi câu check · (4) tự do · (5)(6) trả lời đúng mọi câu (được thử lại) · (7) lật và tự chấm hết thẻ.
2. **Điểm** = số câu ở bước 5+6 đúng NGAY LẦN ĐẦU / tổng số câu. Thử lại cho đúng không đổi điểm.
3. **Đã vững (passed)** = xong 7 bước và điểm tốt nhất ≥ 70%. Chưa đạt → "Cần luyện thêm", nút "Luyện lại câu hỏi" (xoá câu trả lời bước 5–6, giữ điểm tốt nhất và thẻ).
4. **Mở khoá**: bài mở khi mọi prerequisite đã vững, hoặc bố mẹ mở khoá bài đó, hoặc bật "mở khoá tất cả" cho bé.
5. **Nhớ lâu (mastered)** = đã vững và mọi thẻ của bài có stability FSRS ≥ 7 ngày (khoảng 2 lần "Nhớ" liên tiếp).
6. **Ôn tập**: thẻ vào lịch khi bé chấm lần đầu ở bước 7. Hàng đợi "hôm nay" = thẻ đến hạn trước hết ngày, xếp xen kẽ giữa các bài. Chấm Quên/Khó/Nhớ/Dễ. "Quên" → hỏi lại cuối phiên (tối đa 2 lần).
7. **Gợi ý video**: trả lời sai 2 lần cùng một câu hỏi, hoặc "Quên" 2 lần liên tiếp cùng một thẻ → hiện 2 video đầu trong `lesson.videos` (nên xếp video dễ hiểu nhất lên đầu) và nút xem lại bài.
8. Trang Bố mẹ có cổng mã PIN do bố mẹ tự đặt (giai đoạn 6, mục 20); là rào chắn cho trẻ, không phải bảo mật thật.

## 7. Quy ước giao diện

- Token ở đầu `css/app.css`: nền kem `--bg`, chữ `--ink`, xanh chính `--primary`, đúng `--ok`, sai `--no`. Màu môn: Lý xanh dương `#2563eb`, Hoá xanh ngọc `#0d9488`, Toán tím `#7c3aed`, TN&XH xanh lá `#3f8f29` (trong bài dùng `var(--subj)`/`var(--subj-soft)`).
- Cỡ chữ gốc 18px (lớp 3: 20px). Vùng bấm ≥44px. Bo góc 16px. Font hệ thống (không tải font).
- Hình: SVG tự vẽ, `viewBox` rộng 640–760; cỡ chữ trong SVG theo `AGENTS.md` mục "Chữ trong hình quá nhỏ" (chữ thật trên điện thoại ≥ 14px; khung 400: lớp 3–5 ≥ 22, lớp 6–9 ≥ 18; widget khung 640 ≥ 30); nét ≥ 2.5; không dựa chỉ vào màu (thêm nhãn/hình dạng). Quy ước mũi tên lực: lực tác dụng xanh `#2563eb`, lực cản/ma sát đỏ `#dc2626`, hướng chuyển động xanh lá.
- Không emoji trong nội dung (hiển thị khác nhau giữa máy) — vẽ SVG. Không ảnh bitmap, không nhân vật có bản quyền.
- Không cuộn ngang ở 1280×800 và 390×844. Widget phải co theo bề rộng `host`.
- Không gọi mạng ngoài PhET (iframe theo yêu cầu của bé) và link YouTube.

## 8. Quy ước viết nội dung

**Nguyên tắc sư phạm (bắt buộc)**
1. Bước 1 mở bằng một HIỆN TƯỢNG cụ thể bé từng gặp, kèm câu hỏi dự đoán mà trực giác thường trả lời sai; bước 2 phải cho bé tự thấy câu trả lời; cuối bước 3 lõi sẽ nhắc lại dự đoán và hiện `reveal`.
2. Bước 3 suy ra quy tắc từ quan sát của bước 2. Không nêu công thức/định nghĩa trước khi có lý do. Công thức (nếu có) xuất hiện ở cuối chuỗi lập luận.
3. Chỗ nào là mô hình đơn giản hoá → callout `model` nói rõ nó đơn giản hoá cái gì.
4. Mỗi bài xử lý ít nhất 2 ngộ nhận phổ biến bằng callout `myth` và bằng phương án nhiễu trong câu hỏi.
5. Câu hỏi định tính là chính: giải thích, tìm lỗi sai trong lập luận của một bạn, "nếu đổi X thì sao", tình huống thật. Câu tính toán ≤2 và phải giải được bằng lý lẽ.
6. Phản hồi cho đáp án sai: nói VÌ SAO cách nghĩ đó dẫn tới sai và chỉ về bằng chứng (thí nghiệm ở bước 2, một phản ví dụ đời thường). Cấm "Sai rồi, thử lại". Phản hồi cho đáp án đúng: nêu lý do, không chỉ khen. `explain` chốt nguyên tắc dùng lại được.
7. Phương án nhiễu phải là ngộ nhận thật, không gài mẹo chữ, không "tất cả các ý trên".
8. Bước 6 gắn với nhà/đường phố/an toàn; `mission` là việc làm được với đồ có sẵn, an toàn, không lửa/hoá chất/điện lưới.
9. Thẻ ôn: mỗi thẻ một ý, hỏi "vì sao/như thế nào/cho ví dụ", mặt sau ≤2 câu. Ít nhất 1 thẻ chống ngộ nhận, 1 thẻ nối sang bài khác nếu có.
10. Sơ đồ bước 4: MỘT hình chứa cả bài (khái niệm trung tâm → các nhánh), đọc được không cần lời.

**Giọng văn**: xưng hô "con" (app do bố làm cho con). Câu ngắn, chủ động, cụ thể.
- Lớp 7: được dùng thuật ngữ đúng chuẩn chương trình, giải thích lần đầu xuất hiện; đoạn ≤4 câu.
- Lớp 3: câu ≤15 từ, từ thường ngày, một ý một câu, số nhỏ, ví dụ bằng kẹo/bánh/đồ chơi/sân trường; đoạn ≤2 câu; ưu tiên `classify`, `order`, `mcq` 3 lựa chọn ngắn.

**Song ngữ**: tiếng Việt viết trước, tiếng Anh là bản dịch tự nhiên cùng nghĩa (không dịch từng chữ), mức B1 cho lớp 7 và A2 cho lớp 3. Thuật ngữ tiếng Anh theo cách gọi chuẩn quốc tế (friction, static friction, proton, perimeter...). Thuật ngữ tiếng Việt theo chương trình GDPT 2018/SGK KNTT (tên nguyên tố theo IUPAC như SGK: hydrogen, oxygen, sodium...). Đơn vị viết giống nhau hai ngôn ngữ; số thập phân: vi dùng dấu phẩy (6,5 N), en dùng dấu chấm (6.5 N).

**Chính xác khoa học là ràng buộc số 1.** Không chắc → tra cứu (WebSearch) hoặc bỏ. Không bịa số liệu; số minh hoạ trong mô phỏng phải ghi là minh hoạ.

**Bản quyền**: `docs/CURRICULUM.md` và SGK chỉ để bám phạm vi, thứ tự, thuật ngữ. KHÔNG chép lời văn, ví dụ, bài tập, hình của SGK, Khan, Mathigon, Brilliant, CK-12, OpenSciEd. Mọi câu chữ và hình đều tự viết/tự vẽ. Nguồn mở dùng để lấy ý (Illustrative Mathematics, OpenSciEd, PhET, ảnh Wikimedia Commons): giấy phép, khi nào được chuyển thể, cách ghi công ở `docs/NGUON-THAM-KHAO.md`.

**Video**: không bịa link. `kind:'video'` chỉ khi đã kiểm chứng bằng WebFetch tới `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json` (trả về title + author_name đúng nội dung) rồi ghi `verified` ngày kiểm. Không kiểm được → `kind:'search'` với từ khoá tốt. Ưu tiên Khan Academy (tiếng Việt nếu có), kênh giáo dục uy tín; có ít nhất một mục tiếng Anh.

**PhET**: tuỳ chọn. Chỉ khai `phet` sau khi WebFetch thấy `https://phet.colorado.edu/sims/html/<sim>/latest/<sim>_vi.html` tồn tại (không có bản vi thì `_en` và `locale:'en'`). `task` nói rõ bé làm gì trong sim.

## 9. Quy ước test

- `npm test` (= `node --test tests/*.test.js`) phải xanh. `tests/lessons.test.js` tự kiểm mọi bài đã đăng ký bằng validator + luật file:// + không emoji + không URL lạ.
- Mỗi bài có widget với mô hình tính toán: thêm `tests/<lessonId>.test.js` kiểm mô hình thuần (xem `tests/p7-friction.test.js`), gồm cả tính đúng khoa học (ví dụ: ma sát không phụ thuộc diện tích).
- E2E: `npm run test:e2e` (lõi + bài mẫu). Worker tự kiểm bài mình bằng `tests/e2e/lib.js` → `runLesson(page, id, {...})` trong script riêng ở `scratchpad/<gói>/`, ở 1280×800 và 390×844: không lỗi console, không cuộn ngang, đi hết 7 bước, mọi nhiệm vụ `auto` tự tick được bằng thao tác thật.
- Playwright: `require('/opt/npm-tools/node_modules/playwright')` (lib.js đã lo). Mở qua `file://`, không cần server. Nếu cần server thử, dùng cổng riêng của gói (xem DISPATCH).

## 10. Danh sách bài v1 (16 bài)

| id | Tên (vi / en) | Lớp | Môn | Prerequisites | Tham chiếu | Chủ |
|---|---|---|---|---|---|---|
| p7-friction | Lực ma sát / Friction | 7 | Lý | — | Nền tảng, KHTN 6 chủ đề Lực | Fable (bài mẫu) |
| p7-speed | Tốc độ chuyển động / Speed | 7 | Lý | — | KHTN 7 Bài 8–10 | Opus-A |
| p7-braking | Tốc độ và an toàn giao thông / Speed and road safety | 7 | Lý | p7-speed, p7-friction | KHTN 7 Bài 11 | Opus-A |
| p7-sound | Sóng âm, độ to và độ cao / Sound waves, loudness and pitch | 7 | Lý | — | KHTN 7 Bài 12–13 | Opus-B |
| p7-reflection | Sự phản xạ ánh sáng / Reflection of light | 7 | Lý | — (related: m7-angles) | KHTN 7 Bài 15–17 | Opus-B |
| c7-atom | Nguyên tử / The atom | 7 | Hoá | — | KHTN 7 Bài 2 | Opus-C |
| c7-elements | Nguyên tố hoá học và bảng tuần hoàn / Elements and the periodic table | 7 | Hoá | c7-atom | KHTN 7 Bài 3–4 | Opus-C |
| c7-molecules | Phân tử và liên kết hoá học / Molecules and chemical bonds | 7 | Hoá | c7-elements | KHTN 7 Bài 5–6 | Opus-D |
| c7-valence | Hoá trị và công thức hoá học / Valence and chemical formulas | 7 | Hoá | c7-molecules | KHTN 7 Bài 7 | Opus-D |
| m7-angles | Góc kề bù và góc đối đỉnh / Supplementary and vertical angles | 7 | Toán | — | Toán 7, góc ở vị trí đặc biệt | Sonnet-A |
| m7-parallel | Góc so le trong và hai đường thẳng song song / Alternate interior angles and parallel lines | 7 | Toán | m7-angles | Toán 7, hai đường thẳng song song | Sonnet-A |
| m3-mul-div | Nhân, chia và phép chia có dư / Multiplying, dividing and remainders | 3 | Toán | — | Toán 3 | Sonnet-B |
| m3-fractions | Một phần mấy / Unit fractions | 3 | Toán | m3-mul-div | Toán 3 | Sonnet-B |
| m3-perimeter-area | Chu vi và diện tích hình chữ nhật / Perimeter and area of a rectangle | 3 | Toán | m3-mul-div | Toán 3 | Sonnet-B |
| s3-plant-parts | Các bộ phận của cây làm việc gì? / What do the parts of a plant do? | 3 | TN&XH | — | TN&XH 3, Thực vật | Sonnet-C |
| s3-day-night | Vì sao có ngày và đêm? / Why do we have day and night? | 3 | TN&XH | — | TN&XH 3, Trái Đất và bầu trời | Sonnet-C |

Chưa làm ở v1 (để sau): KHTN 7 Bài 14 (phản xạ âm), Chương VI Từ, phần Sinh học.

## 11. Điểm mở rộng

- Thêm bài sau v1: thêm 1 dòng manifest + thư mục `lessons/<id>/` 2 file. Không sửa file nào khác.
- Thiếu loại câu hỏi/khối/hàm tiện ích, thấy lỗi lõi, hoặc cần đổi dòng manifest (tên, prerequisites): KHÔNG sửa lõi; ghi `docs/requests/<gói>.md` (mô tả, lý do, đề xuất API), rồi làm tạm trong phạm vi file của mình (ví dụ dùng khối `widget`). Fable xử lý ở vòng ráp.

## 12. Chống đoán mò (giai đoạn 4, chạy hoàn toàn offline) — `js/guard.js` + `KL.ui.question`

Áp dụng cho câu check ở bước 3, câu hỏi bước 5–6, phiên "Luyện lại"; thẻ ôn có phần riêng (mục cuối).
1. **Sai là khoá.** Chọn sai một câu `mcq`: mọi lựa chọn bị vô hiệu ngay (`data-locked="1"`), hiện phân tích của ĐÚNG lựa chọn bé đã chọn (`option.feedback`), chưa lộ đáp án đúng.
2. **Thời gian đọc tối thiểu** tỉ lệ độ dài phân tích: 38 ms/ký tự, tối thiểu 2,5 s, tối đa 9 s (thanh tiến trình nhỏ).
3. **Cổng hiểu lỗi.** Hết thời gian đọc, phần phân tích ẩn đi và bé phải chọn đúng "lựa chọn của con sai vì lí do nào?" trong 2–3 lí do. Lí do đúng = phản hồi của lựa chọn bé đã chọn; lí do nhiễu = phản hồi của các lựa chọn SAI khác cùng câu (không bao giờ dùng phản hồi của đáp án đúng; có unit test kiểm trên cả 16 bài). Sai cổng → đọc lại phân tích (đếm giờ lại) rồi trả lời lại. Tác giả có thể viết cổng riêng: `option.gate = { prompt: Bi, options: [{ text: Bi, correct? }] }`.
4. **Thử lại không y nguyên.** Qua cổng, các lựa chọn được xáo lại và mở lại toàn bộ (không đánh dấu lựa chọn đã sai, để bé phải suy nghĩ lại chứ không loại trừ). Nếu câu có `variants: [{ prompt, options, explain }]` thì đổi sang biến thể kế tiếp. Chỉ lần trả lời ĐẦU TIÊN tính vào điểm/mastery, và giao diện nói rõ điều đó với bé.
5. **Bấm bừa.** Lần trả lời đầu của một câu `mcq` nhanh hơn ngưỡng đọc (13 ms/ký tự của câu hỏi + các lựa chọn, 1,2–6 s; đồng hồ bắt đầu khi câu hỏi cuộn vào màn hình) → lần bấm đó KHÔNG được chấm (kể cả khi trúng đáp án đúng), nhắc nhẹ, ghi cờ `fast` vào nhật ký. Hai lần bấm bừa liên tiếp → bật tầng "con chắc đến mức nào?" (chắc chắn / hơi chắc / đang đoán) bắt buộc trước khi chọn, trong 3 câu kế tiếp.
6. **Loại câu khác** (`multi`, `order`, `numeric`, `classify`): sai → khoá + thời gian đọc phản hồi + nút "Con đã đọc và hiểu, thử lại". Không có cổng câu hỏi và không có phát hiện bấm bừa (các loại này vốn cần nhiều thao tác).
7. **Thẻ ôn**: nút "Lật thẻ" chỉ bật sau 1,5–4 s (tỉ lệ độ dài mặt trước) để bé tự trả lời trong đầu trước. "Quên" được ghi vào nhật ký lỗi; "Nhớ/Dễ" sửa các lỗi cũ của thẻ đó.
8. Chưa làm ở lượt này: câu hai tầng "đáp án + chọn lí do" (cần dữ liệu `reasons` do tác giả viết), biến thể tham số số liệu tự sinh, và việc viết `variants`/`gate` riêng cho từng câu của 16 bài (hiện mọi câu dùng cổng sinh tự động).
Test: `tests/guard.test.js`; e2e trong `tests/e2e/smoke.js` chứng minh không bấm lại được ngay sau khi sai, ép click vào đáp án đúng cũng không có tác dụng, sai cổng thì vẫn khoá. E2E rút ngắn thời gian chờ bằng `window.__KL_TIME_SCALE` (logic giữ nguyên).

## 13. Nhật ký lỗi, trang "Lỗi hay sai", phiên luyện lại

- `profile.mistakes[]` (tối đa 800): `{ t, lesson, step, q, opt (chỉ số lựa chọn sai | null), type, fast, fixed, gate: 'pass'|'fail'|null }`. `profile.guard`: bộ đếm `answers, fast, wrong, gatePass, gateFail, ack, fixed, confLeft, fastStreak`. Schema lưu trữ lên **2**; dữ liệu schema 1 được chuyển tự động, không mất tiến độ (có test).
- Trang `#/mistakes` (mục "Lỗi hay sai" trên thanh điều hướng, có số lỗi chưa sửa): gom theo bài → theo câu, xếp theo tần suất × độ gần đây (lỗi chưa sửa nặng hơn), hiện lựa chọn sai bé từng chọn, nút **Luyện lại** và link về bước "Vì sao?" của bài.
- Phiên `#/drill/<lessonId>`: đưa đúng các câu từng sai của bài (trạng thái mới, có cổng chống đoán mò) và các thẻ từng "Quên". Đúng ngay lần đầu → các lỗi cũ của câu đó chuyển "đã sửa". Phiên luyện không đổi điểm mastery.
- Trang Bố mẹ: mục "Tổng kết lỗi của hai anh em" đặt cạnh nhau: tỉ lệ bấm bừa, tỉ lệ hiểu phân tích ngay lần đầu, tỉ lệ lỗi đã sửa, 5 lỗi nặng nhất mỗi bé, kĩ năng yếu chung; nút xuất JSON (không chứa tên bé).
- Giới hạn: lỗi được gom theo BÀI và CÂU HỎI. Nhãn ngộ nhận riêng cho từng lựa chọn chưa được gắn cho 16 bài (chưa có trường schema cho việc này ngoài `option.gate`).

## 14. Sáu kĩ năng (radar)

Trục: `concept` Hiểu khái niệm · `reason` Giải thích vì sao · `apply` Vận dụng thực tế · `visual` Đọc hình, đồ thị · `compute` Tính toán, đơn vị · `care` Cẩn thận, tự sửa lỗi.
- Gắn kĩ năng cho câu hỏi: tự suy ra (`KL.guard.skillsOf`) từ `kind` (explain/find-error/what-if → reason; real-world → apply; connect/predict → concept; compute → compute), có `figure` → visual, `numeric` → compute, câu ở bước 6 → thêm apply; tối đa 2 kĩ năng. Tác giả ghi đè bằng `q.skills: ['visual','reason']` (validator kiểm). Chưa có câu nào trong 16 bài được gắn tay.
- Điểm mỗi trục = tỉ lệ đúng ngay lần đầu, có trọng số gần đây (nửa đời 30 ngày), tính từ `answers` + `checks`. Dưới 5 mẫu → "chưa đủ dữ liệu", không hiện số.
- Trục `care` tính từ hành vi: tỉ lệ bấm bừa, tỉ lệ qua cổng ngay lần đầu, tỉ lệ lỗi đã sửa.
- Hiển thị: thẻ "Sáu kĩ năng của con" ở trang chủ của bé (kèm 1 gợi ý cho trục yếu nhất) và radar chồng hai anh em ở trang Bố mẹ. Lưu ý: "Luyện lại câu hỏi" của một bài xoá câu trả lời bước 5–6 của bài đó nên số mẫu của radar giảm tương ứng.

## 15. Quyết định ở giai đoạn ráp (docs/requests)

| Yêu cầu | Quyết định |
|---|---|
| Opus-A/Opus-D: assert `soon` cũ của p7-braking trong smoke.js | Chấp nhận: đổi thành `locked`. |
| Opus-D: mảng tạo trong `vm` không `deepEqual` với mảng thường | Ghi nhận, không đổi lõi (test tự spread/JSON). |
| E2E: trang Bố mẹ cuộn ngang 129 px ở 390 px | Sửa (`min-width: 0` cho lưới, bảng cuộn trong khung). |
| E2E/Opus-A: chữ SVG quá nhỏ trên điện thoại | Sửa một phần: ở ≤760 px hình TĨNH giữ bề rộng 640 px và cuộn ngang TRONG khung của nó (có dòng nhắc "Vuốt ngang"); trang không cuộn ngang. Widget tương tác vẫn co theo màn hình (chữ nhỏ trên điện thoại) — chấp nhận vì v1 nhắm máy tính. Vì vậy `full.js` báo ~250 mục "Nhẹ" kiểu "phần tử vượt khung/nội dung bị cắt" ở điện thoại: đó là hành vi cố ý này. |
| E2E: m7-parallel "lệch N°" cứng tiếng Việt, nhãn đè | Sửa (nhãn song ngữ, dời nhãn "trượt xuống dọc c"). |
| E2E: m3-mul-div nhãn đè ở bước 3 | Sửa (tăng chiều cao hình, dời nhãn). |
| E2E: nhập bản sao lưu hợp lệ nhưng rỗng xoá sạch tiến độ | Sửa: nhập file luôn hỏi xác nhận, nêu số bài/thẻ đang có và trong file. |
| E2E: tên bé có dấu ở chế độ EN; hai thẻ cùng bài liền nhau do thẻ "Quên" quay lại | Từ chối: đúng thiết kế. |
| E2E: s3-plant-parts chưa có video đã kiểm chứng | Để nguyên (link tìm kiếm); không bịa link. |

## 16. Trợ lí AI tuỳ chọn (giai đoạn 5) — `js/ai.js`

- **Tắt mặc định.** Chỉ bật khi bố mẹ dán API key ở trang Bố mẹ. Không có key / mất mạng / lỗi → mọi thứ chạy bình thường bằng phân tích theo quy tắc cục bộ (`KL.ai.localAnalysis`), cùng dạng kết quả.
- **Đã kiểm chứng bằng tài liệu chính thức ngày 28/11/2026** (docs.claude.com chuyển hướng sang platform.claude.com/docs): base URL `https://api.anthropic.com`, `POST /v1/messages`, header `x-api-key` (hoặc `Authorization: Bearer`), `anthropic-version` (bắt buộc), `content-type: application/json`; model Sonnet 5.5 có id `claude-sonnet-5-5`; văn bản trả về nằm ở `content[i].text` với `type == "text"`.
- **CHƯA kiểm chứng được** (các trang tài liệu đọc được không nói tới): gọi trực tiếp từ trình duyệt (CORS) và header `anthropic-dangerous-direct-browser-access: true` (app vẫn gửi header này theo hiểu biết sẵn có); trang mở bằng `file://` (origin `null`) có được chấp nhận không; giá trị `anthropic-version` nên dùng (app mặc định `2023-06-01`, giá trị xuất hiện trong ví dụ curl của tài liệu; tài liệu cũng nêu ví dụ `2026-10-21`); `max_tokens` có bắt buộc không (app luôn gửi). Chưa có lần gọi API thật nào: test dùng `fetch` giả. Vì vậy có nút **Kiểm tra kết nối**, thông báo lỗi dễ hiểu, và `start.command` / `start.bat` để mở app qua `http://127.0.0.1:8765`.
- **Key**: lưu ở khoá localStorage riêng `kl.ai` (không nằm trong `kl.v1`), nên không vào file sao lưu, mã thành tích hay nhật ký; ô nhập kiểu mật khẩu, không hiển thị lại key; có nút Xoá key. Model id đổi được trong cài đặt.
- **Dữ liệu gửi đi** (`KL.ai.payload`): lớp, các tỉ lệ nỗ lực, phần trăm 6 kĩ năng do app tính, tối đa 12 lỗi nặng nhất (id và tên bài, nội dung câu hỏi, lựa chọn sai, số lần). Không gửi tên, không gửi ngày giờ.
- **Dùng cho**: (1) nút "Phân tích bằng AI" cho từng bé ở trang Bố mẹ → nhận định gốc, đúng 3 việc nên làm tuần này, bài nên ôn, và một lời nhắn cho bé (lời nhắn này được lưu đệm và hiện ở trang "Lỗi hay sai" của bé, có nhãn "AI viết"); (2) tuỳ chọn: ở cổng hiểu lỗi, bé tự viết 1–2 câu giải thích và AI nhận xét ngắn (không thay cổng, không lộ đáp án theo yêu cầu trong prompt).
- **AI không quyết định con số**: radar và điểm thi đua chỉ tính cục bộ; trường số trong câu trả lời của AI bị bỏ qua (có test).
- Giới hạn 20 lượt gọi/ngày (đổi được trong `kl.ai`), kết quả phân tích được lưu đệm theo nội dung dữ liệu.
- **Chưa làm**: AI sinh câu hỏi biến thể.

## 17. Huy hiệu — `js/rewards.js`

12 huy hiệu, tính từ dữ liệu sẵn có, ghi vào `profile.badges[id] = thời điểm đạt`, không bao giờ bị thu hồi: vững bài đầu tiên; vững 3 bài; vững trọn một môn; học 3 và 7 ngày liên tiếp; ôn thẻ vào 5 ngày khác nhau; một bài đạt "Nhớ lâu"; sửa đúng 1 và 5 câu từng sai; hiểu phân tích ngay lần đầu 10 lần; trả lời 30 câu gần như không bấm bừa (≤5%); làm 2 nhiệm vụ "Thử ở nhà". Không có huy hiệu nào cho tốc độ hay số câu. Đạt huy hiệu → thông báo và hiệu ứng mừng (tắt khi máy đặt giảm chuyển động). Tủ huy hiệu ở trang `#/arena`.

## 18. Thi đua hai anh em — `js/rewards.js`

- Tuần tính từ thứ Hai. Điểm tuần = 10 × số ngày có học + 30 × số bài vững mới + số lượt ôn thẻ (tối đa 40) + 8 × số câu từng sai đã sửa đúng + 2 × số lần hiểu phân tích ngay (tối đa 30) − 2 × số lần bấm bừa (tối đa 30) + 20 cho mỗi thử thách tuần hoàn thành (học 5 ngày; sửa 3 lỗi; vững 1 bài mới). Không thành phần nào phụ thuộc số câu hỏi hay độ khó, nên lớp 3 và lớp 7 ngang nhau về cơ hội (có test: cùng nỗ lực → cùng điểm).
- Hai hồ sơ cùng máy: so trực tiếp. Khác máy: mỗi bé có **mã thành tích** dạng `KL-…-xxx` (dưới 60 ký tự, có mã kiểm lỗi gõ), chỉ chứa hồ sơ nào, tuần nào và các con số thi đua của tuần. Nhập mã ở máy kia chỉ ghi vào `state.rivals`, không đụng tiến độ; mã của tuần khác hoặc mã của chính mình bị từ chối.
- Giới hạn: không có máy chủ nên mã là "tự khai", một bé rành máy có thể sửa mã. Bảng xếp hạng chỉ mang tính khích lệ trong gia đình.

## 19. Giao diện "kính lỏng" (lớp CSS cuối `css/app.css`)

Nền gradient nhiều màu theo từng hồ sơ (`html[data-tone]`: lớp 7 xanh–tím, lớp 3 cam–hồng); thanh điều hướng và thẻ dạng kính mờ (`backdrop-filter`, viền sáng, bóng mềm, vệt sáng phía trên); phát sáng kiểu LED cho nút chính, mục đang chọn, bước hiện tại, thanh tiến độ, nút bài đã vững trên bản đồ; bài nên học tiếp nhấp nháy nhẹ.
Ràng buộc đã áp dụng: chữ bài học, câu hỏi, hình, widget nằm trên nền trắng đặc (trang bài học là một tấm nền gần đặc); chỉ làm mờ ở thanh điều hướng và `.card` (không chồng lớp; các mục lặp nhiều như thẻ bài, nút bản đồ chỉ trong mờ, không blur); `@supports` dự phòng nền gần đặc khi không có `backdrop-filter`; `prefers-reduced-motion` tắt mọi chuyển động. Độ tương phản chưa được đo bằng công cụ; đánh giá bằng mắt trên ảnh `docs/screenshots/final-*.png`.

## 20. Sửa theo kiểm định độc lập (giai đoạn 6, `docs/requests/audit.md`)

**Khoá chống đoán mò bền qua tải lại / rời trang (N1).** Trạng thái "đang nợ cổng" lưu ở `profile.pending['<L|D>:<lessonId>:<qid>'] = { type: 'mcq', opt, variant } | { type: 'ack' }` ngay khi trả lời sai, chỉ xoá khi qua cổng (mcq) hoặc bấm "đã đọc" (loại khác). Dựng lại câu hỏi có `pending` → vào thẳng phân tích, mọi lựa chọn vẫn khoá (`data-resumed="1"`). Phiên Luyện lại lưu ở `profile.drill[lessonId][qid] = { first, tries, done }` cho tới khi xong phiên: rời trang rồi quay lại không biến lần sai thành "đúng ngay lần đầu", nên không được tính sửa lỗi, không có điểm thi đua hay huy hiệu. E2E trong `smoke.js` tái hiện F5 và Trang chủ → Back ở cả bài học lẫn phiên luyện.

**Cổng Bố mẹ bằng PIN (N5)** — `js/pin.js`, khoá localStorage riêng `kl.parent` (không vào file sao lưu). Lần đầu: đặt PIN 4–8 chữ số + câu hỏi bí mật + câu trả lời. Lưu dạng băm có muối, lặp 3000 vòng (hàm băm tự viết, KHÔNG phải KDF mật mã); không lưu PIN hay câu trả lời thô. Sai 5 lần → khoá 1 phút. Quên PIN → trả lời câu hỏi bí mật rồi đặt PIN mới. Quên cả hai: xoá khoá `kl.parent` trong công cụ trình duyệt (tiến độ học không mất). Đây là rào chắn cho trẻ: ai mở được DevTools đều vượt được.

**Nhập số (N6, H25)** — `KL.util.parseNumber`: hiểu `1020`, `1 020`, `1,5`, `1.5`, `1.020,5`, `1,020.5`, `1.020.000`. Dạng mơ hồ `1.020` / `1,020` cho hai cách đọc (1020 và 1,02): nếu một cách đúng thì chấm đúng; nếu không cách nào đúng thì hỏi lại "Con muốn ghi số nào?" (không tính là một lần trả lời). `commonErrors` so khớp với sai số max(tolerance, 0,5% giá trị).

**Mũi tên lực (N2)** — `KL.svg.arrowMarker(svg, color, { size })` cho đầu mũi tên cỡ cố định; trong widget Ma sát thân mũi tên dài 8,4 px mỗi niutơn (tối thiểu 20 px cả đầu để lực nhỏ vẫn thấy). Chưa rà đầu mũi tên ở widget của 15 bài còn lại.

**Quy ước phép nhân lớp 3 (N3)**: theo SGK Việt Nam, `a × b` là "a được lấy b lần" (b nhóm, mỗi nhóm a). Mảng r hàng, mỗi hàng c chấm viết `c × r`. Đã đổi lời giải thích, hình, widget, câu hỏi, thẻ ôn của m3-mul-div và các chỗ đếm ô của m3-perimeter-area. Bản EN dùng `÷` và "divisor/dividend"; bản VI dùng `:` theo SGK.

**Quyết định cho từng mục kiểm định**
| Mục | Quyết định |
|---|---|
| N1–N8 | Đã sửa cả 8. |
| H1 radar "83% … not enough data" | Sửa: mỗi bé một dòng riêng có chấm màu và tên. |
| H2 gợi ý trục "yếu nhất" khi chỉ có một trục | Sửa: cần ≥2 trục có số và trục thấp nhất <70%. |
| H3 radar trống sau "Luyện lại câu hỏi" | Sửa: `rec.history` giữ kết quả lần đầu, không bị xoá khi luyện lại. |
| H4–H8 (nav lớp 3 vỡ 2 hàng, pháo giấy đè chữ, khoảng cách thẻ, thanh điểm 0, số ít/số nhiều EN) | Sửa (nhãn EN đổi sang dạng "Nhãn: n" để khỏi chia số). |
| H9–H12, H15–H20, H22–H24 (lời văn VI/EN) | Sửa. |
| H13, H14 (phản ví dụ chu vi–diện tích; m²) | Sửa: thêm phản ví dụ 5×1 và 3×2; thay "m²" bằng "ô vuông cạnh 1 m". |
| H21 công thức EN không có chỉ số dưới | Sửa tự động cho 4 bài Hoá (H₂O, O²⁻…); đã soát danh sách token được đổi, chưa đọc lại từng câu EN. |
| H26 tên bé trong câu tự giải thích gửi AI | Sửa: `KL.ai.scrub` thay tên hồ sơ bằng "[tên]" trước khi gửi. Tên người khác do bé tự gõ thì không lọc được: ghi trong README. |
| H27 key đọc được bằng DevTools | Ghi rõ trong README (không có cách khắc phục khi không có máy chủ). |
| H28, H29 | Sửa: lời nhắn AI cho bé ở khoá riêng; bản dữ liệu hỏng được cất kèm dấu thời gian và trang Bố mẹ báo. |
| Tên hồ sơ có dấu hiện ở chế độ EN | Từ chối: tên riêng, đúng thiết kế. |
| 249 mục "Nhẹ" hình tĩnh cuộn trong khung ở 390 px | Từ chối: hành vi cố ý (mục 15). |

## 21. Hình trước, chữ sau (định hướng từ 03/12/2026)

Trẻ lớp 3 lười đọc khi màn hình nhiều chữ. Từ nay mọi bài mới và bài sửa đi theo hướng **hình là chính, chữ chỉ là nhãn**. Bài mẫu: `lessons/m3-mul-div` (phiên bản 3).

**Thẻ hình** `{ text: Bi, svg: '<svg viewBox="0 0 400 220">…', alt: Bi }` dùng được ở hai chỗ:
- mắt xích của khối `chain` (bước 3): mỗi mắt xích là một hình, chữ dưới hình là một câu ngắn;
- `summary.keyPoints` (bước 4): khi MỌI ý chính đều có `svg`, app hiện thành lưới thẻ hình thay cho danh sách gạch đầu dòng.

**Lớp 3 (bắt buộc, `tests/visual-first.test.js` kiểm tra các bài trong danh sách đã chuyển):**
1. Mọi mắt xích `chain` là thẻ hình; chữ của mỗi mắt xích ≤ 14 từ tiếng Việt.
2. Khối `text` ≤ 20 từ; `callout` ≤ 32 từ; câu hỏi kiểm tra (`check`) ≤ 22 từ phần đề.
3. Ý chính: 3–6 thẻ hình, mỗi thẻ ≤ 8 từ.
4. Sơ đồ tổng kết: mỗi ô là một HÌNH (đồ vật, số, phép tính) kèm nhãn ≤ 5 từ. Không viết câu trong sơ đồ.
5. Chữ trong hình chủ yếu là số và phép tính; nhãn chữ ≤ 5 từ, cỡ ≥ 18 trong khung 400×220.
6. Song ngữ là thế mạnh của app: mặc định vẫn Việt + Anh, bé tự chọn VI / VI+EN / EN (mỗi bé nhớ lựa chọn riêng). Lớp 3 thì bảng "Từ mới" gập lại.

**Lớp 1–2:** chặt hơn lớp 3, thêm giới hạn cho đề, đáp án và phản hồi; lớp 1 chỉ có câu hai đáp án có hình. Chi tiết ở `docs/LOP1-LOP2.md` §2 và §9 (`tests/visual-first.test.js` kiểm).

**Lớp 7 (bắt buộc như lớp 3, giới hạn rộng hơn):** mọi mắt xích `chain` là thẻ hình, chữ ≤ 24 từ; khối `text` ≤ 40 từ; `callout` ≤ 45 từ; đề `check` ≤ 35 từ; ý chính 3–6 thẻ hình, mỗi thẻ ≤ 14 từ; sơ đồ tổng kết là hình có nhãn ngắn (≤ 6 từ mỗi nhãn), được dùng ký hiệu, công thức, mũi tên, trục, đồ thị.

**Soát hình bằng mắt (bắt buộc trước khi giao bài):** `node tools/render-figures.js <id> both` rồi xem từng ảnh PNG trong `scratchpad/renders/`. Ở chế độ Việt + Anh, `KL.svg.t` vẽ dòng tiếng Anh NGAY DƯỚI dòng tiếng Việt (cách ~1 cỡ chữ): phải chừa chỗ, không để chữ đè chữ hay đè hình, không tràn khung. Chạy thêm `vi` và `en` nếu nghi ngờ. Số đếm trong hình phải khớp số trong chữ.

**Phạm vi chuyển đổi:** bước 3 (Vì sao) và bước 4 (Sơ đồ) là chính. Bước 1, 5, 6, 7 giữ nguyên nội dung, chỉ được rút gọn câu chữ quá dài; không đổi id câu hỏi, đáp án đúng, hay số liệu đã kiểm định.

Chính xác vẫn là ràng buộc số 1: số trong hình phải đếm khớp (ví dụ 4 đĩa × 3 chấm = 12 chấm vẽ thật).

## 22. Thi thử học kỳ 2 theo tháng (`js/mock-exams.js`, `exams/*.js`, từ 03/12/2026)

Lịch chia chương, cách bé làm đề và chỗ chưa chắc: `docs/THI-THU-HK2.md`. Khung mở rộng đề ôn học kỳ (`js/semester-review.js` xuất `KL.semesterReview.ui.questionField/showFeedback` để dùng chung), không viết lại.

```js
KL.mockExams.register({
  id: 'toan3-t1', course: 'toan3', grade: 3, month: 1 /*1–5*/, year?: 2027, minutes: 30 /*lớp 3 ~30, lớp 7 ~45*/,
  final?: true,   // đề "Ôn cuối năm": hàng riêng sau Tháng 5 (KL.mockExams.finals), mở cùng ngày với tháng `month`
  title: Bi, scope: Bi, intro?: [Bi],
  groups: [ { title: Bi, recap?: [Bi], items: [ Question(mcq) & { review?: '<id bài>' } | { lesson: '<id bài>', ref: '<id câu mcq của bước 5/6>' } ] } ],
  written?: [ { id, points, prompt: Bi, solution: Bi, figure?: Figure, review?: '<id bài>' } ]   // lớp 6–9: 2–3 bài; tổng điểm để lại 5–9,5 điểm cho trắc nghiệm
});
```
- `KL.mockExams.validate(exam)` (test chạy cho mọi đề): song ngữ, `en` không dấu tiếng Việt, id duy nhất, đúng 1 đáp án đúng, mọi phương án có `feedback`, không hai phương án trùng chữ; lớp 3–5: 15–20 câu, 3–4 phương án, không tự luận, ít nhất 1/3 số câu có hình; lớp 6–9: 20–25 câu, 3–5 phương án, 2–3 bài tự luận; câu mượn phải là mcq có thật; SVG có viewBox, không script.
- Điểm thang 10: trắc nghiệm chia đều (10 − điểm tự luận); tự luận bé tự chấm Đúng hết / Đúng một phần / Chưa đúng (1 / 0,5 / 0 × điểm bài). Làm tròn 1 chữ số thập phân.
- Đồng hồ: tính từ lúc bấm Bắt đầu (`attempt.started`), không dừng khi rời trang. Quá `minutes` thì vẫn làm và nộp được, lượt làm ghi `over: true`.
- Khóa: mở từ 0 giờ ngày 1 của tháng (`year`, `month`); `profile.mock.early` (Bố mẹ bật) hoặc `profile.unlockAll` mở sớm.
- Lưu: `profile.mock = { early, exams: { <id>: { current: { started, seed, picks: { key: chỉ số phương án gốc } } | null, attempts: [ { started, submitted, seconds, limit, over, seed, picks, right, total, score10, marks } ] } } }` (tối đa 20 lượt; đi theo sao lưu JSON và đồng bộ gia đình). Thứ tự phương án xáo theo `seed`, giữ nguyên khi tải lại trang.
- Xem lại bài: câu của đề có thể ghi `review: '<id bài>'` (bài cùng lớp, `validate` kiểm). Chấm xong, lời giải của câu hiện link "Xem lại bài: <tên bài>" (`data-act="review-lesson"`); câu mượn tự có link tới bài gốc. `review` không đổi chỗ ghi lỗi sai và Huy chương Vàng (vẫn thuộc đề).
- Câu sai: `KL.guard.logMistake` với `step: 'exam'`; câu của đề ghi `lesson: 'exam:<id>'` (`KL.examNodes`, `KL.sourceNode`, `guard.findQuestion` hiểu id này), câu mượn ghi vào bài gốc. Trang "Lỗi hay sai" và phiên luyện lại dùng chung.
- Huy chương Vàng (`KL.quickGold.award`, `KL.mockExams.goldKey`): câu của đề khoá `exam:<id>|q|<qid>`; câu mượn dùng chung khoá của bài gốc `<lesson>|q|<qid>` nên chỉ được Vàng một lần dù làm ở bài hay ở đề; `exam:<id>|done|1..5` (+5, một lần, khi đã chọn ít nhất nửa số câu). Một màn chúc mừng gộp (`KL.quickGold.celebrate`).
- Đồng bộ gia đình: `mock` có trong `PROGRESS_FIELDS` (js/gold-sync.js) và `PROFILE_FIELDS` (serve-learning.py); máy chủ phục vụ `exams/*.js`. `tests/serve_learning_test.py` so hai danh sách và kiểm mọi tệp đề được phục vụ.
- Route `#/mock/<id>` (trang đề), `#/mock/<id>/<n>` (xem lại lượt n). Trang môn học có mục "Thi thử học kỳ 2" với 5 tháng; thẻ môn ở trang chủ có nút tới đề đang mở chưa làm.
- Test: `tests/mock-exams.test.js` (khung), `tests/exams-t1.test.js`, `tests/exams-t2.test.js`, `tests/exams-t3-5.test.js` (đáp án, tính lại phép tính, đếm hình), `tests/e2e/mock-exams.js` (Chrome thật, làm hết đề cả 5 tháng).
