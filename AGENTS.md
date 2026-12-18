# Hướng dẫn cho agent soạn bài (Claude, Codex, Gemini, Orca)

App **Hiểu Tận Gốc**: học song ngữ Việt–Anh cho lớp 1 đến lớp 9 (lớp 1 mới có 2 bài mẫu), theo SGK Kết nối tri thức. Chạy tĩnh trong trình duyệt, không build. Mỗi bài là một cặp tệp `lessons/<id>/widgets.js` + `lessons/<id>/lesson.js`.

Đọc theo thứ tự này trước khi viết một dòng nào:
1. Mục **Cấu trúc của app** ngay dưới đây: 7 bước gốc và 4 cách bổ sung.
2. `docs/SPEC.md` §3 (schema bài), §8 (quy ước nội dung), §21 (**hình trước, chữ sau**: bắt buộc).
3. **Bài mẫu lớp 3:** `lessons/m3-mul-div/lesson.js` + `tests/m3-mul-div.test.js`.
4. Bài cùng môn, cùng lớp đã chuyển sang kiểu hình (mọi bài trong `lessons/` hiện đều đã chuyển).

Soạn **đề thi thử học kỳ 2** (mỗi tháng một đề, `exams/*.js`) thì đọc thêm `docs/THI-THU-HK2.md` và `docs/SPEC.md` §22.

## Định hướng của app

- **Hình là chính, chữ chỉ là nhãn.** Trẻ (nhất là lớp 3) lười đọc khi màn hình nhiều chữ. Mỗi ý là một hình. Chữ dưới hình là một câu ngắn.
- **Song ngữ là thế mạnh.** Mọi chữ đều có `{ vi, en }`. Bé tự chọn VI, VI+EN hoặc EN. Tiếng Việt viết trước, như bố mẹ nói với con. Tiếng Anh là bản dịch tự nhiên (A2 cho lớp 3, B1 cho lớp 7). Không để dấu tiếng Việt trong `en`.
- **Chính xác là ràng buộc số 1.** Số đếm trong hình phải khớp với chữ. Góc ghi 50° thì phải vẽ đúng 50°. Không bịa số liệu, không bịa link video.
- **Thưởng nhanh, phản hồi nhanh.** Mỗi câu đúng và mỗi bước xong đều được +1 Huy chương Vàng (`js/quick-gold.js`). Vì vậy câu hỏi nên ngắn, mỗi câu một ý.

## Khám phá, kỹ năng và sơ đồ liên hệ

**Phân công ngày 12–13/12/2026 theo giờ Việt Nam.** Gemini Desktop (Neon) làm chính các lô khám phá và sơ đồ, gồm cả Lý và Hóa 7. Claude chỉ xem phần thay đổi, ảnh và kết quả thử do Gemini bàn giao, ưu tiên lỗi kiến thức, sơ đồ và tiến độ. Gemini tự sửa theo nhận xét. Không giao trùng bài đang làm. Từ 14/12, áp dụng lại phân công mặc định cho lô mới.

**Phân công mặc định.** Claude Opus phụ trách phần lớn việc bổ sung tương tác và sơ đồ, kể cả Khoa học. Orca điều phối danh sách bài, nhánh và thứ tự ghép khi được giao. Codex phụ trách khung chung, tích hợp và lỗi dùng chung. Gemini hỗ trợ hình minh họa khi cần. Đọc [hướng dẫn và lệnh kiểm tra](docs/CONCEPT-MAP.md) trước khi chia lô. Chỉ giao một người sửa mỗi bài trong cùng thời điểm.

Áp dụng khi tạo hoặc sửa bài. Các ảnh dưới đây minh họa thiết kế, chưa mô tả tính năng đã phát hành.

**Phạm vi đợt nâng cấp bài cũ.** Nội dung đã qua hai lượt rà. Không mở đợt rà hay biên tập lại toàn bộ bài. Ở cấp ứng dụng, sắp xếp lại trang kỹ năng và xây bộ vẽ sơ đồ dùng chung. Trong từng bài được giao, chỉ thêm phần khám phá tương tác và thay sơ đồ liên hệ. Đọc vừa đủ để khớp kiến thức với bài gốc, dùng lại mã kỹ năng hiện có. Giữ nguyên câu hỏi, đáp án, lời giải và cách chấm của bài cũ. Nếu tình cờ gặp lỗi ngoài phạm vi, ghi chú riêng khi bàn giao.

Áp dụng mục nghiệm thu dưới đây cho phần mới và các luồng liên quan trực tiếp. Kiểm tra đường vào, quay lại bài, lưu tiến độ và mở đúng kỹ năng. Giữ các kiểm thử tự động hiện có của dự án.

1. **Giữ bài gốc và tiến độ.** Giữ đủ 7 bước, ID bài, ID câu và liên kết kỹ năng đang dùng. Với ý có thể thao tác, bổ sung một bài khám phá cạnh bài gốc, có lối quay lại đúng bước. Cho trẻ dự đoán trước khi hiện lời giải. Bài khám phá bổ sung là tùy chọn.
2. **Luôn thấy bài toán gốc.** Ghi dữ kiện, đơn vị, điều kiện giữ nguyên và điều cần tìm. Điều khiển mang tên đại lượng cụ thể. Chỉ phần thử bên dưới thay đổi. Hiển thị đồng bộ hình, số, phép suy luận, cách thử lại. Kết thúc bằng câu mới trẻ tự làm. Ví dụ, 1 mẻ dùng 2 quả cho 3 ly cùng dung tích, mỗi quả cho cùng lượng nước. Khi chọn 2 mẻ, số ly và số quả cùng gấp đôi. Giữ cặp gốc 3 ly, 2 quả. Viết 2 : 3 = x : 6 rồi tính x = (2 × 6) : 3 = 4 quả theo quy tắc tam suất thuận. Phân biệt thay số mẻ với nhân hai vế của phương trình.
3. **Xếp kỹ năng theo chủ đề và việc trẻ làm được.** Dùng tên ngắn mở đầu bằng động từ. Nhóm theo tiến trình hiểu → thực hiện → vận dụng khi phù hợp. Hiện một việc nên luyện và lý do dựa trên dữ liệu của từng bé. Thiếu bằng chứng thì ghi “Cần kiểm tra thêm”. Dùng chung skill-map, kết quả luyện, ôn và báo cáo. Nhiều thao tác có thể cùng rèn một kỹ năng. Chạm nhánh để mở đúng ví dụ hoặc câu luyện, giữ đường về sơ đồ.
4. **Vẽ lại sơ đồ cũ bị chồng hoặc nối sai ngay tại bước summary.** Bắt đầu bằng một câu hỏi trọng tâm. Đọc mỗi đường nối thành câu đúng gồm ý đầu, quan hệ hoặc điều kiện, ý đích. Dùng chuỗi cho phép suy ra, nhánh song song cho hai cách giải, vòng cho chu trình, hình lồng nhau cho quan hệ bao hàm. Ví dụ, hình vuông là một trường hợp đặc biệt của hình chữ nhật. Chiều ngược cần điều kiện hai cạnh kề bằng nhau. Bỏ nét nối trang trí. Tách sơ đồ phức tạp thành từng phần có ngữ cảnh. Giữ keyPoints, links, mô tả thay thế và liên kết bài tiền đề có giải thích.
5. **Nghiệm thu.** Thử dữ kiện gốc, biên, đổi qua lại, sai → sửa → câu mới. Kiểm tra bằng chạm và bàn phím ở 390px, tablet, desktop, VI/EN/VI+EN và chữ 200%. Đường nối tránh chữ, nhãn thẳng hàng, không cắt hoặc tràn, ý nghĩa đọc được cả khi bỏ màu. Kiểm tra tiến độ cũ sau tải lại. Đính kèm ảnh thực tế và nêu các phần chưa thử.

Mẫu Toán 7 — [Khám phá](docs/mau-kham-pha-1280.png) · [Hai cách giải](docs/mau-lien-he-1280.png) · [Khám phá trên điện thoại](docs/mau-kham-pha-390.png) · [Sơ đồ trên điện thoại](docs/mau-lien-he-390.png).

**Phòng thử HTG 2.0** (`js/labs/<id-bài>.js`): đọc [quy tắc soạn và kiểm](docs/PHONG-THU.md) trước khi viết. Hai quy tắc bắt buộc:
- **Chống lộ đáp án.** Engine tự đảo vị trí đáp án đúng giữa các câu; không tắt. Ít nhất 2 câu tự giải, mỗi câu ≥ 3 lựa chọn. Mọi lựa chọn sai có gợi ý riêng, không nêu đáp án. `tests/labs.test.js` chứng minh bấm mãi một vị trí không qua được.
- **Kiểm điều kiện cần/đủ.** Câu có chữ "cần", "đủ", "chắc chắn", "chỉ khi" phải nói đúng loại điều kiện ở cả `vi` và `en`. Thử tìm phản ví dụ trước khi giao.
- **Một bài, nhiều hoạt động; bé tự tìm được phòng.** Khóa mọi trạng thái và báo cáo theo `lab.id`, không theo `lab.lesson`. Phản ví dụ là phủ định đúng của mệnh đề ("luôn lớn hơn" bị bác bỏ cả khi bằng). Mỗi phòng có đường vào từ trang bài và trang môn, test kiểm đúng `href`. Test kiểm theo ID, không theo số lượng hay vị trí. Kiểm trên bản ghép trước khi đề nghị gộp (mục 2b của tài liệu).

## Cấu trúc của app: 7 bước gốc + 4 cách bổ sung

**7 bước gốc là xương sống và bắt buộc với mọi bài.** Bốn cách bổ sung là các lớp gắn thêm vào những bước đó. Tuỳ bài và chủ đề, bài có thể dùng một vài cách, dùng cả bốn, hoặc không dùng cách nào. Cách bổ sung không được thay một bước gốc và không được làm bài vượt giới hạn chữ.

### 7 bước gốc (schema ở `docs/SPEC.md` §3; `KL.validate.lesson` kiểm)

| # | Khoá | Tên trong app | Bé làm gì | Ràng buộc chính |
|---|---|---|---|---|
| 1 | `hook` | Đoán thử | Gặp một tình huống và đoán trước khi được dạy | 2–4 lựa chọn, có `reveal` |
| 2 | `explore` | Khám phá | Thao tác trên widget để tự thấy quy luật | 2–5 nhiệm vụ; nhiệm vụ `auto` do widget tự tích; widget tự viết, chạy offline |
| 3 | `why` | Vì sao? | Mở từng mắt xích lập luận, trả lời câu kiểm | 3–14 khối, có ≥ 1 `chain` và ≥ 1 `check` |
| 4 | `summary` | Sơ đồ | Đọc mối liên hệ giữa các ý theo chiều mũi tên | 3–6 `keyPoints`; `links` giải thích từng bài tiền đề |
| 5 | `practice` | Luyện tập | Làm 4–8 câu, mỗi câu một ý | ≥ 1 `find-error`, ≥ 1 `what-if`, ≤ 2 `compute` |
| 6 | `apply` | Thực tế | Dùng ý vừa học vào tình huống thật | 2–5 câu, cộng thêm tối đa 1 câu tự trả lời `type: 'open'` ở cuối (SPEC §3) |
| 7 | `review` | Ghi nhớ | Lật thẻ, tự chấm, app hẹn ngày ôn (FSRS) | 5–10 thẻ |

### 4 cách bổ sung

| Cách | Gắn vào | Dùng khi | Không dùng khi | Trạng thái |
|---|---|---|---|---|
| **A. Câu hỏi sinh theo tham số** (`KL.gen`) | Bước 5, bước 6, luyện kỹ năng và ôn lại trong "Hôm nay học gì?" | Kỹ năng có quy trình lặp được với số khác: thứ tự tính, chia, phân số, đổi đơn vị, công thức `v = s : t`, khối lượng mol… | Câu `find-error`, `what-if`, `connect` (người soạn tự viết); câu có hình | Có từ PR #53: `js/gen.js`, 8 mẫu Toán 3 ở `js/gen-toan3.js` (kỹ năng `ex-order`, `ex-left`) |
| **B. Yêu cầu cần đạt** (Chương trình GDPT 2018), trường `yccd` | Mỗi kỹ năng trong `SKILLS` (`js/today.js`) và `js/skill-map.js`, không gắn vào bước | Mọi kỹ năng mới hoặc kỹ năng đang sửa. Làm Toán 3 và Toán 7 trước | Không có ngoại lệ | Có từ PR #53 cho Toán 3, nguyên văn (`KL.skillMap.yccd.toan3`, `yccdOf3`); bảng phủ báo yêu cầu nào chưa có kỹ năng |
| **C. Mô phỏng PhET** (trường `explore.phet`, đã có) | Bước 2, luôn đứng sau widget tự viết | Có đúng một mô phỏng dạy đúng ý chính của bài (Vật lý, Hoá, một số bài Toán như phân số, diện tích) | Mô phỏng chỉ "na ná", hoặc chỉ để trang trí | Hiện nạp iframe từ phet.colorado.edu khi bé bấm, ghi công CC BY-NC 4.0. Bản lưu trong máy chưa làm |
| **D. Nguồn dạy học mở: Illustrative Mathematics, OpenSciEd** | Bước 1, 2, 3 và 6, ở khâu soạn. IM cho Toán (Toán 3 và Toán 7 trước); OpenSciEd cho Lý 7, Hoá 7, Sinh 8 | Cần tình huống hay, cách vẽ mô hình (thanh, lưới, trục số), cách mở bằng hiện tượng, hay câu đổi dữ kiện để kiểm bé tự vận dụng | Chép chữ, chép hình, chép bài tập | Nguồn ý tưởng, không phải dữ liệu. Giấy phép và ghi công: `docs/NGUON-THAM-KHAO.md`. Chưa có trang "Nguồn tham khảo" |

**A. Câu hỏi sinh theo tham số.**
- Một mẫu (`KL.gen.define({ id, lesson, skill, yccd, level, make(rng) })` trong `js/gen.js`) sinh ra nhiều câu cùng kỹ năng với số khác nhau. Mỗi câu sinh có mã `gen.<mẫu>.<seed>` (ví dụ `gen.ex3-add-mul.42`, seed từ 1 đến 99 991): cùng mã luôn ra cùng một câu. Vì vậy nhật ký lỗi, lịch ôn, trang Bố mẹ và bằng chứng kỹ năng vẫn chạy như câu viết tay. Không dùng `#` trong mã vì `#` đụng đường dẫn của app.
- Mẫu tự tính đáp án bằng JS, không bao giờ để AI tính. Câu sinh ra là câu `numeric`, `kind: 'compute'`. `KL.gen.forSkill(skill, n, used)` lấy câu mới chưa dùng cho phần luyện và hỏi lại.
- Mẫu của từng môn, từng lớp nằm trong tệp riêng (Toán 3: `js/gen-toan3.js`).
- Mỗi mẫu tự ràng buộc tham số trong phạm vi của lớp và trong SGK. Ví dụ lớp 3: số ≤ 100 000, phép chia luôn hết khi đề nói "chia đều".
- Bộ sinh hiện chưa có hình. Khi thêm hình, hình phải vẽ theo đúng tham số và test phải đếm được.
- `errors` (thành `commonErrors`) sinh từ đúng lỗi điển hình của kỹ năng (ví dụ cộng trước nhân sau), không lấy số ngẫu nhiên. Lỗi nào trùng đáp án hoặc trùng nhau thì bộ sinh tự bỏ.
- `tests/gen.test.js` chạy mọi mẫu với nhiều seed (hiện 600, không dưới 200) và kiểm: đáp số đúng theo một cách tính độc lập, không có hai lựa chọn trùng nhau, tiếng Việt và tiếng Anh đủ, chữ trong giới hạn.
- Câu viết tay vẫn giữ. Câu sinh dùng để luyện thêm và ôn lại, không thay câu đã kiểm định (xem lỗi 6 bên dưới).

**B. Yêu cầu cần đạt.**
- Danh sách yêu cầu của từng lớp: Toán 3 trong `js/skill-map.js` (`KL.skillMap.yccd.toan3`). Mỗi ô "Nội dung" của bảng chương trình là một mục `{ id, strand, content, vi: [các yêu cầu chép nguyên văn], checked }`. Mã do app đặt theo mạch kiến thức, ví dụ `T3-SO-1`, `T3-PT-4`, vì văn bản Chương trình không đánh mã.
- Mỗi kỹ năng gắn đúng một mã (Toán 3: bảng `yccdOf3`, kỹ năng nhận trường `yccd`). Một yêu cầu có thể cần nhiều kỹ năng.
- Nguồn: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), bảng "Nội dung | Yêu cầu cần đạt" của từng lớp. Toán 3 đã chép nguyên văn và đối chiếu ngày 06/12/2026 với bản đăng trên hoatieu.vn; chú thích đầu danh sách ghi nguồn và ngày. Mục đã chép nguyên văn thì đặt `checked: true`. Mục nào chưa đọc được văn bản gốc thì để lời tóm tắt với `checked: false`, không bịa câu. Công thức là ảnh trong bản gốc thì viết lại thành chữ và ghi chú.
- Sau khi gắn mã, chạy `node tools/skill-coverage.js --write`: bảng phủ phải liệt kê được những yêu cầu chưa có kỹ năng nào.
- Chỗ không chắc yêu cầu nào thì ghi vào báo cáo cuối để người khác xem lại, không đoán.

**C. Mô phỏng PhET.**
- Cách dạy nên học theo: cho bé đổi **từng yếu tố một** rồi xem kết quả. Widget tự viết cũng nên làm như vậy.
- PhET luôn là phần phụ. Bài vẫn phải học trọn vẹn được bằng widget tự viết khi không có mạng hoặc không có mô phỏng. Nhiệm vụ `auto` không bao giờ dựa vào PhET.
- Giấy phép: mô phỏng PhET phát hành từ 29/03/2026 (gồm mọi bản `latest` app đang nạp) dùng **CC BY-NC 4.0**. Đã kiểm trên phet.colorado.edu/en/licensing ngày 06/12/2026, kiểm lại 07/12/2026. Vì vậy:
  - App chỉ dùng phi thương mại: không thu tiền, không quảng cáo, không dùng hình mô phỏng để quảng bá.
  - Ghi công đúng câu PhET yêu cầu, đặt sát chỗ dùng: "Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY-NC 4.0 (https://phet.colorado.edu)." Được dịch câu này (`phetCredit` trong `js/i18n.js`), không được sửa nội dung.
  - Không che hay thay logo PhET trong mô phỏng.
- **Không đưa tệp PhET vào repo công khai.** Bản tải về để ở một thư mục riêng trên MacBook. Bài chỉ hiện mô phỏng khi máy có tệp.
- Chỉ đặt `locale: 'vi'` khi đã mở mô phỏng và thấy có bản tiếng Việt. Không phải mô phỏng nào cũng có bản dịch.
- `task` nói rõ bé thao tác gì và nhìn gì, theo thứ tự: dự đoán → thao tác → giải thích.

**D. Nguồn dạy học mở: Illustrative Mathematics và OpenSciEd.** Chi tiết, giấy phép đã kiểm (07/12/2026) và mẫu ghi công ở `docs/NGUON-THAM-KHAO.md`.
- **Illustrative Mathematics (IM)**, cho Toán:
  - Lấy cách đi từ đồ vật → sơ đồ → phép tính; trục số để giải thích số âm, số hữu tỉ; câu **đổi dữ kiện** sau ví dụ.
  - Bản đầu "IM® K–12 Math" (2019–2021, im.kendallhunt.com) dùng **CC BY 4.0**. Bản "v.360" (2024) dùng **CC BY-NC 4.0**.
  - Giấy phép cho chuyển thể khi ghi công. App chỉ cho chuyển thể một mô hình hay khung bài bằng lời mới, số mới, hình tự vẽ. Không chép nguyên văn.
- **OpenSciEd**, cho Lý 7, Hoá 7, Sinh 8:
  - Lấy cách mở bài: hiện tượng → bé dự đoán → xem bằng chứng → sửa mô hình → giải thích tình huống mới.
  - Giấy phép hiện là **CC BY-NC 4.0** (từ 18/10/2023), không phải CC BY 4.0. Thoả thuận 2.0 (03/06/2026) có điều khoản về AI.
  - Vì vậy **chỉ đọc lấy ý, viết lại từ đầu**. Không dán chữ hay hình OpenSciEd vào prompt cho AI.
- Đọc để lấy ý rồi viết lại từ đầu theo SGK Kết nối tri thức, với số liệu và bối cảnh Việt Nam. Không chép chữ, hình hay bài tập vào app.
- Bài nào lấy ý từ đây thì ghi nguồn (tên đơn vị hay bài, phiên bản, link, ngày đọc) vào mục "Nguồn tham khảo" trong spec của bài. App chưa có trang "Nguồn tham khảo". Khi có, nguồn được đưa lên trang đó.
- Danh sách bài nên cải thiện theo các nguồn này: `docs/CAI-THIEN-NGUON-MO.md`.

**Ảnh thật từ Wikimedia Commons** (cho Sinh và TN&XH; không phải một cách bổ sung, chỉ là nguồn ảnh):
- Mỗi tệp có giấy phép riêng. Phải đọc trang mô tả của từng tệp. Chỉ nhận CC0, phạm vi công cộng, CC BY, CC BY-SA.
- Không dùng ảnh có người nhận ra được mặt.
- Quy ước lưu: tệp ở `img/commons/<id-bài>/`, mỗi ảnh một dòng trong `img/commons/CREDITS.md`, gồm tác giả, link gốc, giấy phép, phần đã sửa và ngày lấy. Dưới ảnh có một dòng ghi công.
- App hiện được ảnh JPG trong SVG bằng đúng một dạng thẻ: `<image href="img/ai|commons/<id-bài>/<tên>.jpg" x y width height/>` (`KL.validate.IMAGE`). Ảnh đặt dưới, chữ và mũi tên vẽ bằng SVG đè lên, nên vẫn đổi được Việt/Anh. `tests/lesson-images.test.js` kiểm tệp có thật, dưới 60 KB, có dòng trong `CREDITS.md` và server (`serve-learning.py`) phục vụ được.

**Ảnh vẽ bằng AI trên máy nhà (Z-Image Turbo, giấy phép Apache 2.0)**, cho TN&XH và Sinh: tệp ở `img/ai/<id-bài>/`, mỗi ảnh một dòng trong `img/ai/CREDITS.md` (mô tả, seed, ngày). Ảnh không có chữ, số hay nhãn. Dùng chung câu phong cách ghi trong `img/ai/CREDITS.md`. JPG rộng 640, khoảng 20–30 KB. Người rà mở từng ảnh xem đúng kiến thức (ví dụ gấu trắng không đứng cạnh chim cánh cụt) và ảnh không lộ đáp án của câu hỏi. Toán và hình học vẫn vẽ 100% bằng SVG. Bài mẫu: `lessons/s3-climate-zones/` (`photo()`, `photoCard()`).
- Gắn hàng loạt: `node tools/anh-ai.js <thư mục đợt>... --write` đọc `ke-hoach.json` + `anh/jpg/` của từng đợt (ngoài repo), chép ảnh, thêm dòng `CREDITS.md` và ghi khối `<anh-ai>` (`KL.photoLesson`) cuối `lesson.js`. Khối này chạy sau `<hinh-tro-choi>` và thắng nó. Test bài bỏ qua ảnh bằng `isPhoto()` (`tests/helpers.js`) ở các luật chung (nhãn vẽ, SVG thuần); hình nào test đếm vật thì giữ SVG, không thay bằng ảnh.

### Chọn cách theo chủ đề

| Loại bài | 7 bước | A. Câu sinh | B. YCCĐ | C. PhET | D. Nguồn mở (IM, OpenSciEd) |
|---|---|---|---|---|---|
| Toán tính toán, quy tắc (thứ tự tính, chia, phân số, đa thức) | ✔ | thường có | ✔ | hiếm | IM, mọi lớp (Toán 3, Toán 7 trước) |
| Toán hình học, đo lường | ✔ | hiếm (bộ sinh chưa vẽ hình) | ✔ | hiếm | IM, mọi lớp |
| Vật lý, Hoá (KHTN) | ✔ | khi có công thức tính | ✔ | khi có mô phỏng khớp | OpenSciEd, chỉ lấy ý |
| Sinh học, Khoa học tiểu học | ✔ | hiếm | ✔ | hiếm | OpenSciEd (Sinh 8), chỉ lấy ý; ảnh Wikimedia Commons |
| Lớp 1–2 (`docs/LOP1-LOP2.md`) | ✔ theo luật riêng | chỉ `mcq` 2 đáp án có hình | ✔ | không | IM K–5 (Toán) |

Spec của mỗi bài (`docs/spec-lop*/<id>.md` hoặc tài liệu đợt) phải ghi bài dùng cách nào, không dùng cách nào và vì sao. Ví dụ: "Không dùng câu sinh: hình tam giác phải vẽ tay để góc đúng."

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
| Bước 4, `summary.figure` | Sơ đồ có nhãn quan hệ, hình minh họa và điều kiện áp dụng | | |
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
   - Không có nhãn `<text>` nào chỉ có tiếng Việt: ở chế độ EN bé vẫn thấy chữ Việt trong hình. `node tools/svg-vi-scan.js --list` liệt kê các nhãn còn thiếu, và `tests/svg-en-labels.test.js` sẽ đỏ nếu còn. Ngoại lệ có lý do (địa danh, số tiền "2 000 đ") nằm trong `ALLOWED` của script.
   - Chỗ quá chật cho dòng thứ hai (ô bảng, tiêu đề cột, chú thích đáy ô đáp án 200×140): đặt chữ Anh **cùng chỗ** với `class="en en-swap"`. Chữ này chỉ hiện ở chế độ EN; ở chế độ Việt + Anh hình giữ chữ Việt.
2. **Số trong hình không khớp chữ.** Ví dụ chữ ghi "3 túi, mỗi túi 4" mà hình vẽ 11 viên. Hãy viết test đếm, giống `tests/m3-mul-div.test.js` ("pictures draw exactly…").
3. **Bước 3 quá 14 khối.** Đưa câu giải thích vào `caption` của hình, hoặc gộp hai hình. Không được bỏ ý.
4. **Chữ trong hình quá nhỏ.** Trên điện thoại (390px) khung 400 chỉ còn khoảng 320–340px, tức chữ nhỏ đi khoảng 0,8 lần; widget khung 640 còn khoảng 0,5 lần. Mốc cuối cùng là chữ tiếng Việt trong hình phải cao **≥ 14px** trên điện thoại. Vì vậy:
   - Lớp 3–5: chữ trong khung 400 cỡ **≥ 22** (ra khoảng 18px), tuyệt đối không dưới 18.
   - Lớp 6–9: chữ trong khung 400 cỡ **≥ 18** (ra khoảng 14–15px). Cỡ 16 cũ chỉ ra khoảng 13px, không đạt.
   - Widget vẽ khung rộng (640): chữ trong SVG **≥ 30** ở mọi lớp, hoặc thu khung lại. Câu hướng dẫn trong widget đưa ra HTML (`wk-msg`, `wk-value`, `wk-label`), không vẽ trong SVG.
   - Đo đúng: cỡ chữ thật = `getComputedStyle(text).fontSize` × (chiều rộng hiển thị của SVG ÷ chiều rộng `viewBox`). Đừng đo bằng chiều cao `getBoundingClientRect()` của `<text>`: viền trắng (`stroke`) làm nó cao hơn thật. `tests/e2e/grade4.js` hiện còn đo kiểu cũ. `tests/e2e/fig-font.js` (trong `critical.js`) đo đúng cách này cho mọi hình và widget của Toán 4–9; `FIG_FONT=all` đo mọi bài, `FIG_FONT=<id>,<id>` đo vài bài.
   - Các bài viết trước 05/12/2026 theo mốc cũ (lớp 6–9 cỡ 16, widget 28) chưa được nâng; xem báo cáo rà ngày 05/12/2026.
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
   - Kỹ năng tính toán có thể thêm **mẫu câu sinh theo tham số** (cách A ở mục Cấu trúc). Câu có hình, câu tìm lỗi sai, câu "nếu… thì…" vẫn soạn tay.
   - Mỗi kỹ năng gắn một mã **yêu cầu cần đạt** (cách B). Toán 3 đã gắn, lời yêu cầu chép nguyên văn chương trình (`checked: true`).
3. **Kết quả dẫn tới việc làm tiếp.** Câu đề thi thử của cụm được gắn kỹ năng, nên kết quả có nút "Luyện phần này". Trang Bố mẹ dùng cùng dữ liệu và hiển thị riêng từng bé.
4. **Thao tác để hiểu, rồi tự giải.** Mô phỏng chỉ dùng khi nó dạy ý chính, theo thứ tự dự đoán → thao tác → giải thích. Sau đó có một câu mới cùng kỹ năng để kiểm tra bé tự vận dụng. Nhiệm vụ tự động phải do widget tự tích, có driver thật trong `tests/e2e/drivers-*.js`.
5. **Kiểm thử trước và sau khi phát hành.** CI (`node tests/e2e/critical.js`) xanh trên commit sẽ gộp. Luồng trên điện thoại, lưu và phục hồi tiến độ, tách hồ sơ và đường dẫn bài đều đã kiểm. Sau khi triển khai, chạy `tools/check-deploy.js` và mở một bài thật (xem `docs/TRIEN-KHAI.md`).

## Phân vai khi nhiều agent cùng làm

- **Mọi yêu cầu giao bài** (prompt cho Claude, Codex, Gemini, Orca, hay tài liệu đợt) phải có nguyên văn dòng này:
  > Ghi rõ nguồn và phiên bản đã tham khảo. Nếu dùng lại hoặc chuyển thể hình, câu hỏi hay mô phỏng, ghi tác giả, liên kết gốc, giấy phép và phần đã sửa.
  
  Người rà trả lại bài nếu báo cáo hay spec thiếu mục "Nguồn tham khảo" (`docs/NGUON-THAM-KHAO.md` §3–4).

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
