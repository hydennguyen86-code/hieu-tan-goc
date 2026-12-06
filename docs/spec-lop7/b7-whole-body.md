# Đặc tả nguồn · `b7-whole-body` — Cơ thể sinh vật là một thể thống nhất

- Manifest (`lessons/manifest.js:428-431`): id `b7-whole-body`, title `Cơ thể sinh vật là một thể thống nhất` /
  `A living body works as one whole`, ref `KHTN 7 · Chương X Bài 42`, `prerequisites: []`, `related: ['b7-reproduction']`.
  Giữ nguyên id/title/ref theo chỉ đạo của Qoder (đợt 10). `owner` trong manifest là `Opus`; bài ghi `owner: "Qoder-dot10"`
  trong tệp bài (`lessons/b7-whole-body/lesson.js`), `version: 1`.
- Id thật đã xác nhận trong manifest: `b7-reproduction` (dòng 428-431 khai related), `b7-metabolism` (dòng 416),
  `b7-respiration` (dòng 201), `b7-water-nutrients` (dòng 420), `b7-animal-exchange` (dòng 424), `b7-responses` (dòng 209).

## 1. Phạm vi trang SGK (số in + số PDF)

Nguồn OCR: `Book Source/ocr/txt/k7/` (tên tệp = **trang PDF**; **trang in = PDF − 1**).

| Nội dung | Tệp OCR (PDF) | Trang in | Ghi chú xác minh |
|---|---|---|---|
| **Bài 42 — Cơ thể sinh vật là một thể thống nhất**: mục tiêu, mục I (mối quan hệ tế bào–cơ thể–môi trường), Hình 42.1, 2 câu hỏi cuối mục I | `k7/174.txt` | **173** | Dòng cuối tệp là số trang `173` |
| Bài 42 mục II (mối quan hệ giữa các hoạt động sống), Hình 42.2, 2 câu hỏi, hộp "Béo phì", **Em đã học**, **Em có thể** | `k7/175.txt` | **174** | Đầu tệp là `=== p-175.png`, cuối tệp là số trang `174` |
| (ranh giới) Giải thích thuật ngữ — **không thuộc Bài 42** | `k7/176.txt` | 175 | Bài 42 chỉ dài 2 trang in |
| Mở đầu Chương VII Bài 21: "Khi chạy, cơ thể có cảm giác nóng lên, mồ hôi ra nhiều, nhịp thở và nhịp tim tăng lên, có biểu hiện khát nước…" | `k7/100.txt` | **99** | Tình huống gốc của SGK cho chuỗi phối hợp cơ quan |
| Bài 21: hoạt động mạnh kéo dài → nóng lên, nhịp thở tăng, mồ hôi toát nhiều, nhanh khát, nhanh đói | `k7/101.txt` | 100 | |
| Bài 28 mục 1: "Động vật trao đổi khí với môi trường qua cơ quan trao đổi khí… là da, hệ thống ống khí, mang hay phổi (Hình 28.2)" | `k7/120.txt` | 119 | Neo cho tình huống cá/mang |
| Bài 28 mục 2 + Hình 28.2c (trao đổi khí qua mang ở cá), Hình 28.3 (môi trường ↔ cơ quan trao đổi khí ↔ **tất cả các tế bào**), O₂ từ phế nang vào máu tới tế bào; CO₂ từ tế bào vào máu tới phổi | `k7/121.txt` | 120 | Neo cho "máu là người đưa thư" |
| Bài 31 mục II: nước hấp thụ vào mạch máu → vận chuyển tới các tế bào và cơ quan; "Nước và các chất thải được đào thải ra khỏi cơ thể chủ yếu qua nước tiểu và mồ hôi. Nước tiểu được tạo ra nhờ quá trình lọc máu ở thận…"; Hình 31.3 (thải mồ hôi qua da), Hình 31.4 (thận → ống dẫn nước tiểu → bàng quang → ống đái) | `k7/133.txt` | 132 | Neo cho da + thận |
| Bài 31: "Động vật lấy nước vào cơ thể… nước thải ra khỏi cơ thể qua nước tiểu và mồ hôi" | `k7/136.txt` | 135 | Xác nhận lại |

Bài 42 nguyên văn **ngắn** (2 trang, không có tên cơ quan), nên phần **phối hợp cơ quan** lấy thêm từ Bài 21/28/31 như bảng trên —
đây là các bài học sinh lớp 7 đã học trước (Chương VII), không phải kiến thức lớp 8.

## 2. Mục tiêu (rút từ "MỤC TIÊU" + "EM ĐÃ HỌC", k7/174.txt, k7/175.txt)

1. Dựa vào sơ đồ, mô tả được mối quan hệ giữa **tế bào – cơ thể – môi trường** (chất vào: dinh dưỡng, nước, chất khoáng, O₂;
   chất ra: CO₂ và chất thải; kích thích từ môi trường).
2. Nêu được **4 hoạt động sống** của cơ thể (trao đổi chất và chuyển hoá năng lượng; sinh trưởng và phát triển; cảm ứng;
   sinh sản) và mối quan hệ **qua lại** giữa chúng theo Hình 42.2.
3. Chứng minh cơ thể là **một thể thống nhất**: mọi hoạt động của cơ thể là kết quả phối hợp của tế bào, mô, cơ quan,
   hệ cơ quan; kể được một tình huống thật (chạy thể dục) với chuỗi nhân quả chỉ rõ cơ quan nào "báo" cho cơ quan nào.
4. Giải thích được chiều ngược lại: **một cơ quan bị hỏng kéo theo cả hệ** (mang cá bị bẩn → tế bào cả cơ thể thiếu O₂;
   mất nước → máu đặc → tim làm việc nhiều hơn; rối loạn trao đổi chất → béo phì).
5. Biết vì sao ăn điều độ + tập thể dục đều đặn giúp các cơ quan phối hợp tốt (Hộp "Béo phì" + "EM CÓ THỂ", k7/175.txt).

## 3. Ngộ nhận + phương án nhiễu (mỗi ngộ nhận có ≥1 callout `myth` và ≥1 phương án sai thật)

| Ngộ nhận | Phương án nhiễu (viết ngắn) | Bằng chứng phản bác |
|---|---|---|
| "Chỉ có não điều khiển các cơ quan" | "Não ra lệnh cho tim đập nhanh"; "Vì con vui nên tim đập nhanh, chẳng liên quan đến cơ bắp" | k7/121.txt: máu chở O₂/CO₂ giữa phổi và **tất cả tế bào**; cơ thể nhận "kích thích từ môi trường trong cơ thể" (k7/174.txt). Cây **không có não** vẫn phối hợp tế bào để hướng sáng (bài `b7-responses`) |
| "Tim đập nhanh vì vui, không liên quan cơ bắp" | "Tim đập nhanh vì con thích chạy, không phải vì chân" | k7/100.txt: khi chạy, cùng lúc nóng lên + mồ hôi + nhịp thở + nhịp tim tăng → cả cơ thể thay đổi theo chỗ đang làm việc |
| "Mồ hôi chỉ là nước thừa, thải cho nhẹ người" | "Mồ hôi là nước bẩn cơ thể đẩy ra"; "Mồ hôi không có ích gì" | k7/101.txt + k7/133.txt: mồ hôi toát ra khi hoạt động mạnh/nóng → mang nhiệt ra ngoài; da là đường thải nước và chất thải |
| "Cơ thể = các bộ phận cộng lại, hỏng một cái không sao" | "Hỏng mang thì chỉ cá thở khó, các phần khác vẫn bình thường"; "Tách tế bào ra khỏi cơ thể nó vẫn sống y như trong cơ thể" | k7/174.txt câu 1 ("Khi tách tế bào ra khỏi cơ thể thì điều gì sẽ xảy ra?"); k7/175.txt câu 2 (rối loạn trao đổi chất ảnh hưởng hoạt động khác) + hộp Béo phì; k7/121.txt Hình 28.3 |
| "Hoạt động sống chỉ diễn ra ở cấp cơ thể, tế bào không làm gì" | "Tế bào chỉ là viên gạch, không hoạt động" | k7/174.txt: "Các hoạt động sống ở cấp độ tế bào là cơ sở cho các hoạt động sống ở cấp độ cơ thể" |

## 4. Chuỗi nhân quả phối hợp cơ quan (một chiều) — trục của bài

**Thuận (bé chạy thể dục — k7/100.txt, k7/101.txt, k7/121.txt, k7/133.txt):**
`Cơ chân co duỗi liên tục` → `cần nhiều O₂ + chất dinh dưỡng, sinh nhiều CO₂ + nhiệt` →
`máu chở nhiều hơn (O₂ tới tế bào cơ, CO₂/chất thải về phổi, da, thận)` →
`HÔ HẤP: thở nhanh & sâu hơn` + `TIM: đập nhanh hơn` → `DA: toát mồ hôi, nước bay hơi mang nhiệt đi` →
`THẬN: nhận ít nước thừa hơn nên giảm tạo nước tiểu (nước tiểu ít hơn, sẫm màu hơn)`.

**Ngược (một cơ quan hỏng → cả hệ):**
- Mang cá bám bẩn → bề mặt trao đổi khí giảm → máu nhận ít O₂ → **mọi tế bào** thiếu O₂ → cá ngạt, chết (k7/120.txt, k7/121.txt Hình 28.2c/28.3).
- Mất nhiều nước qua mồ hôi mà không uống bù → máu khó vận chuyển nước tới tế bào và cơ quan → cơ thể mệt, tim làm việc nhiều hơn (k7/133.txt).
- Thu nhận quá nhiều năng lượng → rối loạn trao đổi chất **của tế bào và cơ thể** → béo phì (k7/175.txt).

**Khung khái niệm:** trao đổi chất và cảm ứng là hai dấu hiệu đặc trưng của cơ thể sống (SGK Bài 42 nêu 4 hoạt động sống;
`b7-metabolism`, `b7-responses` đã dạy riêng). Tế bào là đơn vị cấu trúc **và** chức năng → mọi hoạt động của cơ thể là
kết quả phối hợp của tế bào → mô → cơ quan → hệ cơ quan (k7/174.txt nguyên văn "phân hóa thành mô, cơ quan, hệ cơ quan
khác nhau cùng phối hợp thực hiện tất cả các hoạt động sống của cơ thể").

**Giới hạn cố ý (không sa vào lớp 8):** KHÔNG dạy tiểu não, noradrenaline/adrenaline, vòng tuần hoàn lớn/nhỏ, cấu tạo
nephron, áp suất thẩm thấu, "hệ bài tiết nước tiểu" như tên lớp 8. Chỉ nói: phổi/hô hấp, tim, mạch máu, da, thận — theo
đúng tên dùng trong KHTN 7 (k7/121.txt, k7/133.txt).

## 5. Chữ ký hàm model thuần (widget `b7-whole-body/organ-team`, export tại `factory.model`)

```js
model.LEVELS                        // ['rest','walk','run']
model.ORGANS                        // ['muscle','lungs','heart','skin','kidney']
model.norm(state)                   // state -> { level, step }  (gán mặc định, chặn giá trị ngoài)
model.stateOf(level)                // level -> { breaths, heart, drops, urine, heat }  (SỐ MINH HOẠ, làm tròn nguyên)
model.breaths(level)                // 18 | 25 | 40  lần/phút (minh hoạ)
model.heart(level)                  // 80 | 110 | 160 nhịp/phút (minh hoạ)
model.sweatDrops(level)             // 0 | 6 | 14     giọt vẽ trong hình = số trong chữ
model.urine(level)                  // 40 | 26 | 8    mL/giờ (minh hoạ)
model.heat(level)                   // 0 | 2 | 5      số làn nhiệt vẽ trên cơ
model.rising(level, organ)          // true nếu organ tăng so với lúc nghỉ (kidney → false)
model.why(level, organ)             // { vi, en } giải thích organ đó làm gì khi chạy
model.STEPS                         // 6 bước chuỗi phối hợp (id + Bi)
model.stepOf(id)                    // id -> step object | null
model.checkOrder(ids)               // ids[] -> { ok, wrongIndex, text: {vi,en} }
model.organOf(taskId)               // taskId -> organ id | null   (dùng cho phân nhiệm vụ)
model.draw                          // bộ vẽ dùng chung (person, lungs, heart, skin, kidney, drop, beat…)
```

Số liệu là **minh hoạ** (SGK không cho số nhịp khi chạy ở lớp 7) → callout `model` nói rõ; widget ghi chữ "minh hoạ" trong `wk-value`.

## 6. Tình huống sẽ dùng

1. **Giờ ra chơi chạy tiếp sức 1 vòng sân** (hook) — neo k7/100.txt nguyên văn hiện tượng, không chép câu chữ SGK.
2. **Xếp 6 bước phối hợp khi chạy** (widget trò 2 + câu `order` bước 5).
3. **Cá chép trong bể nước đục đầy bùn** — mang bẩn → cả cơ thể thiếu O₂ (k7/120–121).
4. **Bạn Nam không chịu uống nước sau khi đá bóng** — mất nước qua mồ hôi → khát, ít nước tiểu, mệt (k7/133, 136).
5. **Ăn quá nhiều đồ ngọt + ít vận động → béo phì** — rối loạn trao đổi chất của tế bào và cơ thể (k7/175.txt).
6. **Tách tế bào ra khỏi cơ thể** (nuôi trong đĩa petri) — tế bào hỏng nhanh → chứng minh cấp tế bào phụ thuộc cấp cơ thể (k7/174.txt câu 1).

Số liệu thật có trong SGK và được dùng: voi uống 160–300 lít nước/ngày (k7/133.txt — chỉ nêu ở thẻ ôn nếu cần).

## 7. Đồ thị

- `prerequisites`: manifest để `[]` → **không sửa manifest**; không bắt buộc có `summary.links` tới tiền đề, không bắt buộc
  có câu `kind:'connect'` (js/validate.js:227-230, 248-249). Bài vẫn có `links` tới `b7-metabolism` + `b7-responses` và
  1 câu `kind:'connect'` cho chặt.
- `related` thật trong manifest: `b7-reproduction`.
- Liên kết nên có: `b7-metabolism` (Bài 21 — nguồn tình huống chạy), `b7-responses` (cảm ứng), `b7-water-nutrients`
  (nước, thận), `b7-animal-exchange` (Bài 28+31 — mang/trao đổi khí; **chỉ liên kết, không copy sơ đồ của agent khác**).

## 8. Bài định chép code vẽ

Không chép nguyên văn sơ đồ của bài khác. Tái dùng **khuôn** đã kiểm định trong repo:
- `lessons/b7-responses/lesson.js:327-328` — helper `q(vi,en)`, `search(s)`; `lessons/b7-responses/lesson.js:16-24` —
  `pic()`, `lab()`, `box()`.
- `lessons/b7-responses/widgets.js:443-567` — khuôn widget 2 ngăn (`seg`, `wk-controls`, `wk-msg`, `wk-value`,
  `data-role`, `ctx.done`, `box.model = model`, `KL.registerWidget`).
- `tests/b7-responses.test.js:1-45` — khuôn test đọc chuỗi SVG (`svgOf`, `count`, `allText`, `ARROW`, `textsEn`).
- `tests/visual-first.test.js:13-16` — trần OLDER cho lớp 7.

## 9. Việc của agent soạn (checklist)

- [x] Spec này.
- [ ] `lessons/b7-whole-body/widgets.js` + `lesson.js` (thay tệp giữ chỗ).
- [ ] `tests/b7-whole-body.test.js` (gọi thẳng `model`, kiểm đếm hình khớp số, kiểm mũi tên một chiều).
- [ ] `node --test tests/b7-whole-body.test.js`; `node tools/render-figures.js b7-whole-body both`; `npm test`; mở từng PNG.

## 10. Sửa sau rà soát độc lập (06/12/2026)

Đối chiếu lại SGK trang in 173–174 (PDF 174–175):
- Bỏ ngộ nhận cũ "chỉ có não ra lệnh" và câu "máu đầy khí thải **tự** khiến phổi thở nhanh" (sai: carbon dioxide trong máu là kích thích, cơ thể vẫn điều khiển nhịp thở, nhịp tim). Theo Hình 42.1, kích thích đến từ cả môi trường ngoài lẫn bên trong cơ thể. Ngộ nhận mới: "Cơ quan chỉ đổi nhịp khi có kích thích từ bên ngoài". `a-brain` (giữ id): Hà nói tim đập nhanh chỉ vì nghe còi → thiếu kích thích bên trong. `r-myth-brain` sửa theo. Giữ ý cây không có não vẫn hướng sáng.
- Chuỗi khi chạy còn 5 mắt xích nhân quả: Cơ co duỗi → Tế bào cơ cần thêm O₂, thải thêm CO₂ và nhiệt → Máu nhiều CO₂, ít O₂ (kích thích bên trong) → Phổi thở nhanh **và** tim đập nhanh (cùng lúc, chung một thẻ) → Da toát mồ hôi, thận giảm nước tiểu. Widget không vẽ sẵn nhãn vào ô, thẻ xếp theo thứ tự xáo cố định, phản hồi chỉ báo ô sai.
- Máu chở carbon dioxide về phổi, chất thải về da và thận (không gộp "khí thải về phổi, da, thận").
- Thêm hình Hình 42.2 ở bước Vì sao: trao đổi chất và chuyển hoá năng lượng cho vật chất, năng lượng để sinh trưởng, phát triển, sinh sản, cảm ứng; các hoạt động ấy tác động trở lại.
- Liên kết nước tiểu/mồ hôi trỏ sang `b7-animal-exchange` (Bài 31), không sang `b7-water-nutrients`. Thẻ `r-to-metabolism` (giữ id) nói về bài Hô hấp tế bào.
- Hình của câu hỏi (`p-sweat`, `p-fish`, thẻ `r-fish`) không ghi kết luận.
