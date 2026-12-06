# Đặc tả nguồn · `b7-animal-exchange` — Trao đổi khí, nước và chất dinh dưỡng ở động vật

Chủ đợt: Qoder · Nhánh `dot10-lop7-toan7` · Owner bài: `Qoder-dot10` · `version: 1`
Phạm vi: **KHTN 7 (Kết nối tri thức) — Bài 28 phần ĐỘNG VẬT** + **Bài 31 (toàn bài)**. Không dạy Bài 28 phần thực vật (khí khổng) — bài đó đã ở `b7-plant-transport`. Không sang Bài 32–33.

## 1. Trang SGK đã đọc (KHTN 7, Kết nối tri thức)

Quy ước ánh xạ (đã xác minh từ trước, và tái kiểm tra hôm nay): `k7/119.txt` mang số in **118** ⟹ **số in = số trang PDF − 1**.

| Nội dung | Số trang in | Số trang PDF (tệp OCR) |
|---|---|---|
| Bài 28 mở bài, mục I "Trao đổi khí ở sinh vật" (định nghĩa trao đổi khí, cơ chế khuếch tán, động vật hô hấp / thực vật quang hợp + hô hấp, Bảng 28.1) | 118 | `k7/119.txt` |
| Bài 28 mục II thực vật (khí khổng) — **không dùng**, chỉ để xác nhận biên giới bài | 119 | `k7/120.txt` |
| Bài 28 mục III: Hình 28.2 (da giun đất, ống khí châu chấu, mang cá, phổi mèo), Hình 28.3 sơ đồ khái quát môi trường ↔ cơ quan trao đổi khí ↔ tế bào, đoạn "Quá trình trao đổi khí ở động vật (ví dụ ở người)", Hình 28.4 đường đi của khí ở người | 120 | `k7/121.txt` |
| Bài 28 câu hỏi thảo luận 1–4, hộp "Em có biết" (cây lưỡi hổ; nguy hiểm khi đốt than trong phòng kín vì CO₂ và CO), hộp "EM ĐÃ HỌC" | 121 | `k7/122.txt` |
| Bài 31 mở bài, mục I "Con đường thu nhận và tiêu hoá thức ăn trong ống tiêu hoá ở động vật" (3 giai đoạn, Hình 31.1) | 131 | `k7/132.txt` |
| Bài 31 mục II: nhu cầu nước (voi 160–300 L, chuột nhảy Bắc Mỹ không uống nước), đường trao đổi nước (ruột già hấp thụ nhiều nước nhất → mạch máu → tế bào; thải qua nước tiểu và mồ hôi; thận lọc máu → ống dẫn nước tiểu → bàng quang → ống đái; Hình 31.3, 31.4) | 132 | `k7/133.txt` |
| Bài 31 mục III "Sự vận chuyển các chất ở động vật" + Hình 31.5 hai vòng tuần hoàn | 133 | `k7/134.txt` |
| Bài 31 mục IV: thiếu/thừa dinh dưỡng, vệ sinh ăn uống, Bảng 31.1 | 134 | `k7/135.txt` |
| Hộp số liệu tim (100 000 lần/ngày, hơn 7 500 L máu, mạch máu ~96 000 km), "EM ĐÃ HỌC", "EM CÓ THỂ" | 135 | `k7/136.txt` |

Biên giới bài xác nhận bằng header OCR: **Bài 29 bắt đầu ở `k7/123.txt` (in 122)**, **Bài 30 ở `k7/128.txt` (in 127)**, **Bài 32 ở `k7/137.txt` (in 136)** ⟹ Bài 28 = in 118–121, Bài 31 = in 131–135. Vùng trang đặc tả trước đoán (in 118–121 / in 131–135) **đúng nguyên vẹn**.

### Lỗi OCR đã gặp và cách xử lý (không im lặng sửa)
- **Chỉ số hoá học bị mất dấu gạch dưới**: OCR in ra "O," và "CO," ở mọi chỗ. Suy luận ngữ cảnh: "O," = **O₂**, "CO," = **CO₂** (Văn bản "lấy O, hoặc CO, từ môi trường vào… thải ra khí CO, hoặc O," chỉ có nghĩa với công thức đúng). Bài viết dùng O₂ / CO₂.
- `k7/121.txt` Hình 28.3: OCR mất nhãn mũi tên, chỉ còn "Môi trường / Cơ thể / Cơ quan trao đổi khí (da, hệ thống ống khí, mang, phổi) / Tất cả các tế bào trong cơ thể" + các dòng "CO₂", "O₂" rời rạc. **Chiều mũi tên suy ra từ câu văn cùng trang** ("O₂ khuếch tán từ phế nang vào máu đến cung cấp cho các tế bào… CO₂ được chuyển vào máu đến phổi"): O₂ đi vào trong, CO₂ đi ra ngoài. Ghi công khai ở đây vì hình 28.3 không đọc được trực tiếp từ OCR.
- `k7/121.txt` Hình 28.4: OCR rời序 "Không khí / Mũi / Thanh quản / Hầu / Khí quản / Phế quản / Phổi / Hít vào / Thở ra" — mất thứ tên gọi trong ảnh và thứ tự mũi tên. Dùng **câu văn in liền mạch** làm chuẩn: "khoang mũi → hầu → khí quản → phế quản → phổi"; "thanh quản" chỉ có trong danh sách hình ⟹ bài dạy mũi, hầu, thanh quản, khí quản, phế quản, phổi (theo cả văn bản lẫn Hình 28.4).
- `k7/132.txt` Hình 31.1: OCR **mất hoàn toàn nhãn các cơ quan** của ống tiêu hoá (chỉ còn "Giai đoạn 1/2/3"). Văn bản in chỉ nêu "miệng", "ống tiêu hoá", "máu", "hậu môn", "phân". ⟹ Bài này **không** khẳng định tên cơ quan chưa in trong văn bản: chỉ dùng **miệng → ruột non → máu → tế bào** và **ruột non → ruột già → hậu môn → phân**. "ruột già" có in rõ ở `k7/133.txt` ("ruột già là nơi hấp thụ nhiều nước nhất"); **"ruột non" không xuất hiện nguyên văn trong OCR Bài 31** — đây là thuật ngữ chuẩn của SGK KHTN 7/Bài 31 Hình 31.1 và là nơi hấp thụ chất dinh dưỡng. **Đánh dấu là chỗ chưa chắc 100% từ OCR**, chỉ dùng làm nhãn cơ quan, không dùng làm dữ kiện tính toán.
- `k7/134.txt` Hình 31.5: OCR nhầm "Tính mạch" = **tĩnh mạch**, "Động mạch phối" = **động mạch phổi**, "Tinh mạch phổi" = **tĩnh mạch phổi**. Sửa theo ngữ cảnh y học chuẩn, ghi lại ở đây.

## 2. Mục tiêu (5)

1. Dựa vào sơ đồ khái quát, **mô tả được chiều đi** của O₂ và CO₂ giữa môi trường – cơ quan trao đổi khí – máu – tế bào (Bài 28, Hình 28.3, 28.4).
2. Kể được **cơ quan trao đổi khí** của mỗi nhóm động vật: giun đất – da, châu chấu – hệ thống ống khí, cá – mang, mèo/người – phổi (Bài 28, Hình 28.2).
3. Trình bày được **ba giai đoạn** của con đường thức ăn: ăn và uống → tiêu hoá + hấp thụ vào máu → thải phân qua hậu môn (Bài 31 mục I, Hình 31.1).
4. Mô tả được **đường đi của nước**: miệng/ruột già → mạch máu → tế bào; và **đường ra**: thận (lọc máu) → ống dẫn nước tiểu → bàng quang → ống đái, plus da thải mồ hôi (Bài 31 mục II, Hình 31.3, 31.4).
5. Nói được hệ tuần hoàn vận chuyển các chất theo **vòng tuần hoàn nhỏ** (tim → phổi → tim) và **vòng tuần hoàn lớn** (tim → cơ quan → tim); nêu được ví dụ nhu cầu nước khác nhau ở các loài và nguy cơ thiếu/thừa dinh dưỡng (Bài 31 mục III, IV).

## 3. Ngộ nhận ⟶ phương án nhiễu tái hiện đúng ngộ nhận

| # | Ngộ nhận | Nơi tái hiện (id câu + phương án sai) |
|---|---|---|
| M1 | "Động vật chỉ ăn nên chỉ lấy vào, không thải ra" | callout `myth` "my-inout"; `q-hook` phương án "chỉ lấy khí vào, không thải gì"; `p-classify` (CO₂, phân, mồ hôi xếp nhầm vào "đi vào"); `a-rubbish` phương án "phân là thức ăn chưa tiêu hoá nên cơ thể không mất công thải" |
| M2 | "Khí O₂ đi vào phổi rồi dừng ở phổi" | callout `myth` "my-lung-stop"; `c-lung` (check: "phổi chứa đầy khí nên không cần máu chở"); `p-order` (xếp sai: đặt "phổi" ở cuối đường của O₂); `p-multi` phương án sai "O₂ nằm lại trong phổi" |
| M3 | "Máu vận chuyển oxygen do huyết tương" | callout `model` + `p-plasma` (find-error: bạn viết "huyết tương chở O₂"); đáp án đúng nêu **hồng cầu** chở O₂, huyết tương chở nhiều thứ khác (SGK 7 chỉ nói "máu"; lớp 8 mới chia thành phần máu — bài ghi rõ là mở rộng) |
| M4 | "Cá uống nước để hô hấp" | callout `myth` "my-fish"; `p-error` (find-error đúng câu này); track `fish` trong widget (mũi tên nước → mang → máu → tế bào, không có miệng→dạ dày) |
| M5 | "Phân là chất thải do tế bào tạo ra" (lẫn "tiêu hoá" với "trao đổi chất/bài tiết") | `c-faeces` (check), `p-classify` bucket "thải ra" tách đôi: phân (ống tiêu hoá) vs CO₂/nước tiểu/mồ hôi (trao đổi chất); callout `tip` "my-cell-waste" |
| M6 | "Nước chỉ đi vào, uống bao nhiêu cũng được, không mất đi" | `a-water` (real-world: chạy đổ mồ hôi), `p-water` (order kết thúc ở ống đái), callout `real` voi/chuột nhảy |

## 4. Model thuần — chữ ký hàm

Tệp `lessons/b7-animal-exchange/widgets.js`, export ở `KL.widgets['b7-animal-exchange/journey'].model`. Không DOM, không mạng, không ngẫu nhiên (palette trả về thứ tự cố định **khác** thứ tự hành trình).

| Hàm | Input | Output |
|---|---|---|
| `trackIds()` | — | mảng 5 id: `['oxygen','carbon-dioxide','glucose','water','fish-oxygen']` |
| `track(id)` | id hợp lệ | `{ id, name:{vi,en}, cargo:{vi,en}, color, steps:[stationId…] }`; id lạ ⟶ `null` |
| `station(id)` | id cơ quan | `{ id, name:{vi,en}, side:'env'\|'organ'\|'hub'\|'exit'\|'cell' }`; id lạ ⟶ `null` |
| `slotPos(id, i)` | track id + index chặng | `{ x, y, w, h }` tâm ô thứ i trong khung **640×560** (thang dọc, 1 ô/chặng; lane 6 chặng tự canh giữa) |
| `span(id)` | track id | `{ y0, y1 }` — ô đầu và ô cuối, dùng cho mũi tên "chiều đi" chạy dọc cạnh phải |
| `palette(id)` | track id | mảng stationId của track, **thứ tự cổ định đã xáo** (khác `steps`), để bé bấm chọn |
| `place(id, picked, stationId)` | `picked` = mảng đã chọn | mảng mới đã thêm `stationId`; **không đổi** nếu stationId đã có hoặc không thuộc palette |
| `wrongAt(id, picked)` | như trên | index phần tử đầu tiên lệch với `steps`, hoặc `-1` nếu prefix đúng |
| `complete(id, picked)` | như trên | `true` ⟺ picked bằng đúng `steps` |
| `status(id, picked)` | như trên | `{ n, wrongAt, complete, next:{vi,en}\|null, message:{vi,en} }` — message gọi **tên cơ quan** cần chọn tiếp hoặc chỉ chỗ sai |
| `arrows(id, picked)` | như trên | mảng `{ from, to, label:{vi,en} }` cho từng cặp kề nhau của prefix đúng — **mọi mũi tên đều chỉ theo chiều hành trình** |
| `direction(id, a, b)` | 2 stationId | `1` nếu a trước b trên track, `-1` nếu sau, `0` nếu bằng nhau/không thuộc track |
| `exitOf(id)` | track id | stationId cuối: `'cell'` (oxygen, carbon-dioxide?, glucose, fish) / `'anus'` / `'urethra'` — dùng để test "hành trình vào thì kết thúc ở tế bào, hành trình ra thì kết thúc ở cơ quan thải" |

**Chuỗi đúng (nền của mọi test)** — nguồn cột phải ở §5:
- `oxygen`: `air → lung → blood → cell` (H28.3, H28.4, in 120)
- `carbon-dioxide`: `cell → blood → lung → air` (in 120)
- `glucose`: `mouth → small-intestine → blood → cell` (H31.1 giai đoạn 1–2, in 131)
- `water`: `mouth → large-intestine → blood → kidney → bladder → urethra` (in 132; **ống dẫn nước tiểu** gắn làm nhãn mũi tên kidney→bladder)
- `fish-oxygen`: `water → gill → blood → cell` (H28.2c, in 119–120)

## 5. Bộ dữ kiện (mọi phát biểu trong bài đều ở đây)

| # | Phát biểu dùng trong bài | Trang in | Trang PDF |
|---|---|---|---|
| D1 | Trao đổi khí = sinh vật lấy O₂ hoặc CO₂ từ môi trường vào, đồng thời thải CO₂ hoặc O₂ ra | 118 | 119 |
| D2 | Trao đổi khí giữa cơ thể và môi trường diễn ra theo **cơ chế khuếch tán** | 118 | 119 |
| D3 | Ở động vật, trao đổi khí thực hiện qua **hô hấp**; ở thực vật qua cả quang hợp lẫn hô hấp | 118 | 119 |
| D4 | Cơ quan trao đổi khí ở động vật: **da** (giun đất), **hệ thống ống khí** (châu chấu), **mang** (cá), **phổi** (mèo) | 119–120 | 120–121 |
| D5 | Sơ đồ khái quát: Môi trường ↔ **cơ quan trao đổi khí** ↔ **tất cả các tế bào trong cơ thể** (O₂ chiều vào, CO₂ chiều ra) | 120 | 121 |
| D6 | Ở người khi hít vào: không khí qua **khoang mũi → hầu → khí quản → phế quản** (đường dẫn khí) vào **phổi** | 120 | 121 |
| D7 | Tại phổi, **O₂ khuếch tán từ phế nang vào máu** đến cung cấp cho các tế bào | 120 | 121 |
| D8 | Tại tế bào, **CO₂ được chuyển vào máu đến phổi**, rồi khuếch tán vào phế nang và ra ngoài **qua động tác thở ra** | 120 | 121 |
| D9 | Hình 28.4 liệt kê thêm **thanh quản** trong đường dẫn khí | 120 | 121 |
| D10 | Ban đêm đa số cây lấy O₂ thải CO₂; đốt than/củi trong phòng kín nguy hiểm vì khí than chứa nhiều **CO₂ và CO** | 121 | 122 |
| D11 | Động vật thu nhận thức ăn chủ yếu qua **ăn và uống**; carbohydrate, protein, lipid phải biến đổi thành chất đơn giản mới hấp thụ được | 131 | 132 |
| D12 | Ba giai đoạn: (1) thức ăn vào **miệng**; (2) biến đổi trong ống tiêu hoá thành chất đơn giản và **hấp thụ vào máu**; (3) chất cặn bã **thải ra ngoài dưới dạng phân qua hậu môn** | 131 | 132 |
| D13 | Voi uống **160–300 L nước/ngày**; chuột nhảy Bắc Mỹ **không uống nước**, lấy nước từ hạt | 132 | 133 |
| D14 | Đa số động vật và người lấy nước chủ yếu **qua thức ăn và nước uống**; nước hấp thụ trực tiếp ở các bộ phận ống tiêu hoá, **ruột già hấp thụ nhiều nước nhất** | 132 | 133 |
| D15 | Sau khi hấp thụ vào **mạch máu**, nước được vận chuyển tới **các tế bào và cơ quan** để tham gia trao đổi chất | 132 | 133 |
| D16 | Nước và chất thải đào thải chủ yếu qua **nước tiểu và mồ hôi**; nước tiểu tạo nhờ **quá trình lọc máu ở thận** → **ống dẫn nước tiểu** → **bàng quang** → thải ra ngoài qua **ống đái** | 132 | 133 |
| D17 | Tế bào và cơ quan được nuôi bằng **chất dinh dưỡng và oxygen**; oxygen lấy từ **phổi**, chất dinh dưỡng do **cơ quan tiêu hoá** cung cấp | 133 | 134 |
| D18 | Sản phẩm thải của trao đổi chất ở tế bào (có CO₂) được **máu vận chuyển đến phổi và cơ quan bài tiết** để thải ra ngoài; **hệ tuần hoàn** là hệ vận chuyển các chất | 133 | 134 |
| D19 | **Vòng tuần hoàn nhỏ**: máu đỏ thẫm nghèo O₂ từ **tim → phổi**, tại đây máu nhận O₂ và thải CO₂ thành máu đỏ tươi rồi **trở về tim** | 133 | 134 |
| D20 | **Vòng tuần hoàn lớn**: máu đỏ tươi giàu O₂ và chất dinh dưỡng **đi nuôi cơ thể**; tại tế bào/mô/cơ quan máu nhận chất bài tiết và CO₂ thành máu đỏ thẫm và **về tim** | 133 | 134 |
| D21 | Thiếu tinh bột ⟶ thiếu năng lượng; thiếu protein ⟶ thiếu nguyên liệu cấu tạo tế bào; thiếu vitamin A ⟶ khô mắt, quáng gà; nhiều đường + vệ sinh răng kém ⟶ sâu răng; thừa chất béo và carbohydrate ⟶ béo phì | 134 | 135 |
| D22 | Thức ăn ôi thiu có vi khuẩn, nấm; giun sán kí sinh trong ruột có thể gây tắc ống mật, tắc ruột | 134 | 135 |
| D23 | Trẻ vị thành niên cần **40 mL nước / 1 kg thể trọng mỗi ngày** (khuyến nghị 2012, Viện Dinh dưỡng Quốc gia) | 133 | 134 |
| D24 | Tim người đập ~**100 000 lần/ngày**, vận chuyển hơn **7 500 L máu**; nối toàn bộ mạch máu dài ~**96 000 km** (~2,5 lần chu vi Trái Đất) — nguồn Khoa học.tv | 135 | 136 |
| E1 | **Mở rộng (ngoài SGK 7)**: thành phần máu vận chuyển O₂ là **hồng cầu** (huyết màu đỏ tươi khi gắn O₂) — SGK KHTN 8, bài `b8-circulation`. Bài chỉ khẳng định "máu chở" ở mức lớp 7 và ghi rõ đây là kiến thức lớp 8. | — | — |
| E2 | **Mở rộng**: O₂ vào tế bào để tham gia **hô hấp tế bào**, giải phóng năng lượng — thuộc Bài 25–26 (`b7-cell-respiration` / `b7-respiration`). Chỉ dùng trong `links`/câu `connect`, không dạy chi tiết. | — | — |

## 6. Đồ thị (manifest) — chỉ xác nhận, KHÔNG sửa

`lessons/manifest.js:424-427`: id `b7-animal-exchange`, grade 7, subject `biology`, title "Trao đổi khí, nước và chất dinh dưỡng ở động vật", ref "KHTN 7 · Chương VII Bài 28, 31", `prerequisites: ['b7-metabolism']`, `related: ['b7-plant-transport', 'b8-breathing']`.
- **`b7-metabolism` có tồn tại trong manifest** (`lessons/manifest.js:~415`) ⟹ validator không lỗi "unknown prerequisite". **NHƯNG** `lessons/b7-metabolism/lesson.js` chỉ là **tệp giữ chỗ 1 dòng** (`/* [Opus] ... tệp giữ chỗ, agent soạn bài sẽ thay toàn bộ. */`), chưa có bài ⟹ `summary.links` vẫn buộc phải nói mối nối tới `b7-metabolism` (validate.js:229) và phải có ≥1 câu `kind:'connect'` (validate.js:248). Bài viết link theo **tên đề tài** của node manifest chứ không dẫn số hình/bài chưa tồn tại.
- `b7-plant-transport` (`lessons/manifest.js:205-208`) và `b8-breathing` đều có thật; `b7-plant-transport` đã có bài hoàn chỉnh ⟹ dùng làm bài so sánh "cây không có tim, động vật có tim".

## 7. Code vẽ mượn / bắt chước

- `lessons/b7-plant-transport/lesson.js` — **mượn khuôn**: `pic()`/`rect()`/`line()`/`circ()`/`arr()` tự định nghĩa + `KL.svg.t`; quy ước màu (nước `BLUE`, chất hữu cơ `ORANGE`, CO₂ `#475569`, O₂ `#0d9488`); nguyên tắc "mũi tên luôn chỉ theo chiều dòng chảy". Bài này dùng `KL.svg.arrow` thật (js/svg.js:172) cho mọi mũi tên thay vì hàm `arr()` riêng.
- `lessons/b7-plant-transport/widgets.js` — **mượn khuôn** `seg()` (nhóm nút `wk-seg`), `readout`/`msg`/`wk-value`, `ctx.done(taskId)`, `waterPath.model = model`, `KL.registerWidget('id/name', fn)`.
- `lessons/b7-reproduction/widgets.js:129,367` — **mượn khuôn** dựng SVG chuỗi rồi `gG.innerHTML = scene(...)`, để `KL.svg.arrow`/`KL.svg.t` dùng được trong widget (widget `journey` vẽ bằng chuỗi, không dựng DOM từng nút).
- `lessons/b8-circulation/lesson.js:316-319,393` — **chỉ đọc để khỏi mâu thuẫn** thuật ngữ động mạch/tĩnh mạch phổi và chiều hai vòng tuần hoàn; **không sửa** bài đó, không vẽ tim 4 ngăn (Bài 31 lớp 7 chỉ yêu cầu sơ đồ khái quát).

## 8. Ràng buộc hình ảnh của bài này

- Cỡ chữ: nhãn Việt trong khung 400 **≥ 22**; chữ vẽ trong widget khung 640 **≥ 28**; hướng dẫn widget ra bằng HTML (`wk-msg`, `wk-value`, `wk-label`). `KL.svg.t` mặc định 16 ⟹ luôn truyền `size` tường minh.
- **Không mũi tên hai chiều** ở nơi chiều là kiến thức cần dạy: mỗi quá trình (O₂ vào / CO₂ ra, chất dinh dưỡng vào / phân ra, nước vào / nước tiểu ra) vẽ **hai mũi tên ngược chiều đặt cạnh nhau**, mỗi mũi tên một chiều, có nhãn chất. Test đếm số cặp `direction === 1`.
- Mọi thẻ hình `{ svg, alt:{vi,en}, text:{vi,en} }`; `alt` phải nói rõ chiều mũi tên ("mũi tên đi từ X tới Y").
- `npm test` chạy toàn repo; 7 agent khác đang sửa tệp khác — nếu đỏ ở tệp không phải của bài này thì báo nguyên văn, không sửa.

## 9. Sửa sau rà soát độc lập (06/12/2026)

Đối chiếu lại SGK trang in 119–121 (PDF 120–122) và 131–135 (PDF 132–136):
- Bài học trước là `b7-respiration` (Hô hấp tế bào). Câu `a-connect` và thẻ ôn `link-metabolism` (giữ id) nói về bài này; không còn nhắc bài "Trao đổi chất và chuyển hoá năng lượng" (app không có).
- Nước: SGK chỉ nói nước được hấp thụ ở các bộ phận của ống tiêu hoá, **ruột già hấp thụ nhiều nhất**. Bỏ ý "nước vào máu chủ yếu qua ruột già" (hình, chuỗi, thẻ ôn, `p-multi`, widget). Đường nước trong widget: Miệng → **Ống tiêu hoá** → Máu → Thận → Bàng quang → Ống đái. Ý đúng mới của `p-multi`: nước rời cơ thể chủ yếu qua nước tiểu và mồ hôi (D14–D15).
- Đường dẫn khí có **thanh quản** (Hình 28.4) ở câu `p-o2-order` và nhiệm vụ về nhà.
- Thêm câu `a-hygiene` (Bài 31 mục IV.2, Bảng 31.1, EM CÓ THỂ): ăn chín, uống sôi, rửa tay tránh vi khuẩn, giun sán. Apply có 5 câu nên vẫn giữ `a-plasma` (ghi rõ là chi tiết lớp 8).
- Hình mở đầu không vẽ Máu/Phổi (đáp án của câu mở đầu), chỉ Không khí, Bữa sáng, Tế bào cơ và dấu "?".
- Chú thích màu hai vòng tuần hoàn dùng chữ SGK: máu đỏ thẫm nghèo O₂, máu đỏ tươi giàu O₂.
- Widget: nút xếp theo thứ tự xáo cố định (không phải đường đi, không phải đường đi đảo ngược) và có 1–2 ô gây nhiễu; phản hồi chỉ đếm chặng đúng hoặc chỉ chỗ sai, không nêu chặng kế tiếp; chặng nối vào ô sai vẽ đỏ, không ghi chữ. Tên đường và chất chở ra HTML (`lane-title`), chữ trong khung 640 cỡ ≥ 30, khung 640×600. Nhãn chặng "tiêu hoá ở ruột non" đổi thành "tiêu hoá dần / digested on the way" (bản tiếng Anh dài quá khung; ô kế bên đã ghi Ruột non).
