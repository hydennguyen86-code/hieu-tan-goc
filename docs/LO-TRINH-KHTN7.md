# Lộ trình Hóa học 7 và Vật lý 7: bảng phủ kỹ năng

Tự sinh bằng `node tools/skill-coverage.js --science --write`. Câu thi gồm đề ôn học kì 1 và phần liên quan trong thi thử học kì 2.

Cột: **Câu bài** = câu kiểm tra nhanh / luyện tập / vận dụng của bài gắn với kỹ năng. **Bộ luyện** = câu trong bộ luyện kỹ năng (Toán 7, Hoá học 7). **Câu thi** = câu riêng của đề thi thử đã gắn kỹ năng (cả câu mượn từ bài). **Ôn biến thể** = số câu khác cùng kỹ năng còn dùng được để hỏi lại sau khi bé đã làm một câu (bài + bộ luyện, trừ 1).

## Hoá học 7

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể |
|---|---|---|---|---|---|---|
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-atom | `c7-atom-parts` đếm hạt và giải thích nguyên tử trung hòa | 11 | 2 | HK1×2 | 12 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-atom | `c7-atom-mass` khối lượng và mô hình nguyên tử | 3 | 2 | — | 4 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-elements | `c7-element-id` xác định nguyên tố từ số proton và kí hiệu | 11 | 2 | HK1×1 | 12 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-elements | `c7-element-table` đọc thông tin nguyên tố trong bảng tuần hoàn | 4 | 2 | — | 5 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-npk-label | `c7-npk-element` đọc % N, P₂O₅, K₂O quy đổi trên nhãn phân bón và vai trò với cây | 6 | 2 | — | 7 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-npk-label | `c7-npk-mass` tính số kg chất từ phần trăm trên nhãn | 4 | 2 | — | 5 |
| Chương I · Nguyên tử. Bảng tuần hoàn | c7-periodic-table | `c7-table-layout` đọc ô, nhóm và chu kì | 13 | 2 | — | 14 |
| Chương II · Phân tử. Liên kết hoá học | c7-molecules | `c7-substance` phân loại chất và đọc công thức phân tử | 5 | 2 | — | 6 |
| Chương II · Phân tử. Liên kết hoá học | c7-molecules | `c7-bond-model` phân biệt cho nhận và dùng chung electron | 6 | 2 | HK1×3 | 7 |
| Chương II · Phân tử. Liên kết hoá học | c7-molecules | `c7-substance-properties` liên hệ liên kết với tính dẫn điện | 4 | 2 | — | 5 |
| Chương II · Phân tử. Liên kết hoá học | c7-bonds | `c7-bond-ion` giải thích sự tạo ion và liên kết ion | 6 | 2 | — | 7 |
| Chương II · Phân tử. Liên kết hoá học | c7-bonds | `c7-bond-share` đọc mô hình liên kết cộng hóa trị | 5 | 2 | — | 6 |
| Chương II · Phân tử. Liên kết hoá học | c7-valence | `c7-valence-read` xác định hóa trị từ công thức | 4 | 2 | HK1×1 | 5 |
| Chương II · Phân tử. Liên kết hoá học | c7-valence | `c7-formula-build` lập và kiểm tra công thức theo hóa trị | 7 | 2 | — | 8 |
| Chương II · Phân tử. Liên kết hoá học | c7-valence | `c7-mass-percent` đọc thành phần và tính phần trăm khối lượng | 5 | 2 | HK1×1 | 6 |
| Chương II · Phân tử. Liên kết hoá học | c7-valence-read | `c7-valence-from-formula` tìm hoá trị từ công thức | 13 | 2 | — | 14 |
| Chương II · Phân tử. Liên kết hoá học | c7-formula-write | `c7-formula-write-ratio` chọn tỉ lệ chỉ số và lập công thức | 12 | 2 | — | 13 |
| Chương II · Phân tử. Liên kết hoá học | c7-formula-check | `c7-formula-check-error` kiểm tra và sửa lỗi công thức | 11 | 2 | — | 12 |

18 kỹ năng, 130 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt KHTN 7, phần Hoá học (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `js/skill-map.js`.

| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|---|
| K7-NGUYENTU-1 | Nguyên tử. Nguyên tố hoá học | Nguyên tử. Nguyên tố hoá học | 4 | `c7-atom-parts`, `c7-atom-mass`, `c7-element-id`, `c7-npk-element`, `c7-npk-mass` | 37 | — |
| K7-BTH-1 | Sơ lược về bảng tuần hoàn các nguyên tố hoá học | Sơ lược về bảng tuần hoàn các nguyên tố hoá học | 3 | `c7-element-table`, `c7-table-layout` | 18 | — |
| K7-PHANTU-1 | Phân tử | Phân tử; đơn chất; hợp chất | 2 | `c7-substance` | 5 | — |
| K7-LIENKET-1 | Phân tử | Giới thiệu về liên kết hoá học (ion, cộng hoá trị) | 3 | `c7-bond-model`, `c7-substance-properties`, `c7-bond-ion`, `c7-bond-share` | 23 | — |
| K7-HOATRI-1 | Phân tử | Hoá trị; công thức hoá học | 5 | `c7-valence-read`, `c7-formula-build`, `c7-mass-percent`, `c7-valence-from-formula`, `c7-formula-write-ratio`, `c7-formula-check-error` | 56 | — |

### "Con đang ở đâu?" (7 câu)

- Nguyên tử và nguyên tố · `c7-atom-parts` · c7-atom/c-count: Hạt nhân của một nguyên tử trung hoà chứa 11 proton và 12 neutron. Vỏ…
- Nguyên tử và nguyên tố · `c7-element-id` · c7-elements/c-symbol: Kí hiệu hoá học của potassium là gì?
- Bảng tuần hoàn · `c7-table-layout` · c7-periodic-table/check-row: Mg có 2 electron lớp ngoài cùng. Ca nằm ngay dưới Mg. Ca có mấy elect…
- Liên kết · `c7-bond-ion` · c7-bonds/check-ion: Nguyên tử S nhận 2 electron. S trở thành hạt nào?
- Liên kết · `c7-bond-share` · c7-bonds/p-molecule: Mỗi nguyên tử F có 7 electron lớp ngoài cùng. Trong phân tử F₂, hai n…
- Công thức hóa học · `c7-valence-from-formula` · c7-valence-read/c-mgo: Trong MgO, O có hoá trị II. Mg có hoá trị mấy?
- Công thức hóa học · `c7-formula-write-ratio` · c7-formula-write/c-calcium: Calcium có hoá trị II và chlorine có hoá trị I. Cứ 1 nguyên tử Ca cần…

### Vùng thiếu

Hóa học có đường luyện từ đề ôn KHTN 7 học kì 1. Đề tháng 1–5 tập trung vào Từ và Sinh học; báo cáo không tính câu Sinh học vào hai môn này.


## Vật lý 7

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể |
|---|---|---|---|---|---|---|
| Mở đầu · Phương pháp học KHTN | p7-methods | `p7-method-plan` lập và kiểm tra kế hoạch thí nghiệm | 13 | 2 | — | 14 |
| Mở đầu · Phương pháp học KHTN | p7-methods | `p7-method-data` đọc và xử lý số đo | 3 | 2 | — | 4 |
| Chương III · Tốc độ | p7-speed | `p7-speed-calc` tính tốc độ và đổi đơn vị | 9 | 2 | HK1×2 | 10 |
| Chương III · Tốc độ | p7-speed | `p7-speed-graph` đọc đồ thị quãng đường–thời gian | 6 | 2 | HK1×1 | 7 |
| Chương III · Tốc độ | p7-trip-expression | `p7-te-expr` viết và thu gọn biểu thức quãng đường nhiều chặng | 7 | 2 | — | 8 |
| Chương III · Tốc độ | p7-trip-expression | `p7-te-value` tính giá trị biểu thức quãng đường, đổi phút ra giờ | 3 | 2 | — | 4 |
| Chương III · Tốc độ | p7-braking | `p7-road-safety` tốc độ và khoảng cách an toàn | 16 | 2 | HK1×1 | 17 |
| Chương IV · Âm thanh | p7-sound | `p7-sound-travel` nguồn âm và sự truyền âm | 10 | 2 | HK1×2 | 11 |
| Chương IV · Âm thanh | p7-sound | `p7-sound-pitch` phân biệt độ cao và độ to của âm | 6 | 2 | — | 7 |
| Chương IV · Âm thanh | p7-tempo-pitch | `p7-tp-scale` đổi BPM ra phách mỗi giây, đọc thang giây và thang mili-giây | 4 | 2 | — | 5 |
| Chương IV · Âm thanh | p7-tempo-pitch | `p7-tp-independent` nhịp BPM và tần số Hz độc lập: đổi từng biến so với mẫu gốc | 5 | 2 | — | 6 |
| Chương IV · Âm thanh | p7-sound-reflection | `p7-echo` nhận biết tiếng vang và tính khoảng cách | 7 | 2 | — | 8 |
| Chương IV · Âm thanh | p7-sound-reflection | `p7-noise` chọn cách giảm tiếng ồn | 9 | 2 | HK1×2 | 10 |
| Chương IV · Âm thanh | p7-noise-map | `p7-nm-threshold` so mức ồn với mốc so sánh 70 dB, chọn chỗ yên hơn ở các mốc đã đo | 5 | 2 | — | 6 |
| Chương IV · Âm thanh | p7-noise-map | `p7-nm-graph` đọc biểu đồ đoạn thẳng tiếng ồn: tăng, giảm, hiệu | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-light-shadow | `p7-light-beam` nhận biết nguồn sáng và đường truyền ánh sáng | 6 | 2 | HK1×1 | 7 |
| Chương V · Ánh sáng | p7-light-shadow | `p7-shadow` giải thích vùng tối và bóng | 9 | 2 | HK1×1 | 10 |
| Chương V · Ánh sáng | p7-eratosthenes | `p7-er-angle` góc bóng bằng góc ở tâm nhờ tia nắng song song | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-eratosthenes | `p7-er-compute` tính chu vi Trái Đất bằng tỉ lệ góc : 360° | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-reflection | `p7-reflect-law` dùng định luật phản xạ ánh sáng | 9 | 2 | HK1×2 | 10 |
| Chương V · Ánh sáng | p7-reflection | `p7-mirror` xác định ảnh qua gương phẳng | 6 | 2 | — | 7 |
| Chương V · Ánh sáng | p7-mirror-angles | `p7-ma-count` đếm số ảnh qua hai gương ghép góc | 6 | 2 | — | 7 |
| Chương V · Ánh sáng | p7-mirror-angles | `p7-ma-flip` ảnh đảo hay không qua phản xạ chẵn lẻ lần, gương song song | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-periscope | `p7-ps-path` vẽ đường tia qua kính tiềm vọng hai gương song song | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-periscope | `p7-ps-tilt` gương lệch x° thì tia lệch 2x° | 5 | 2 | — | 6 |
| Chương V · Ánh sáng | p7-truck-blindspot | `p7-tb-cone` dựng vùng nhìn thấy qua gương từ ảnh của mắt | 4 | 2 | — | 5 |
| Chương V · Ánh sáng | p7-truck-blindspot | `p7-tb-safe` nhận ra vùng mù và chọn chỗ chờ an toàn cạnh xe lớn | 6 | 2 | — | 7 |
| Chương VI · Từ | p7-magnet | `p7-magnet-poles` cực và vật liệu bị nam châm hút | 8 | 2 | HK1×1, hk2×1, t1×3 | 9 |
| Chương VI · Từ | p7-magnet | `p7-magnet-field` đọc từ trường và dùng la bàn | 7 | 2 | HK1×2, hk2×1, t1×6 | 8 |
| Chương VI · Từ | p7-compass-walk | `p7-cw-compass` đọc la bàn đúng, tránh sắt và nam châm | 3 | 2 | — | 4 |
| Chương VI · Từ | p7-compass-walk | `p7-cw-triangle` quan hệ ba cạnh tam giác trên đường đi | 7 | 2 | — | 8 |
| Chương VI · Từ | p7-electromagnet | `p7-em-design` cấu tạo và độ mạnh của nam châm điện | 12 | 2 | hk2×2, t1×5 | 13 |
| Chương VI · Từ | p7-electromagnet | `p7-em-poles` xác định và đổi cực nam châm điện | 4 | 2 | — | 5 |
| Chương VI · Từ | p7-electromagnet-turns | `p7-et-ratio` số ghim tỉ lệ thuận gần đúng với số vòng dây | 6 | 2 | — | 7 |
| Chương VI · Từ | p7-electromagnet-turns | `p7-et-limits` giới hạn của tỉ lệ thuận và an toàn khi làm thí nghiệm | 4 | 2 | — | 5 |
| Nền tảng từ lớp 6 | p7-friction | `p7-force-friction` nhận biết và vận dụng lực ma sát | 16 | 2 | — | 17 |

36 kỹ năng, 246 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt KHTN 7, phần Vật lý (K6-LUC-1 là ô Lực của bảng lớp 6, dùng cho bài ôn) (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `js/skill-map.js`.

| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|---|
| K7-MODAU-1 | Mở đầu | Mở đầu | 5 | `p7-method-plan`, `p7-method-data` | 17 | — |
| K7-TOCDO-1 | Tốc độ | Tốc độ chuyển động; Đo tốc độ; Đồ thị quãng đường – thời gian | 6 | `p7-speed-calc`, `p7-speed-graph`, `p7-te-expr`, `p7-te-value`, `p7-road-safety` | 43 | — |
| K7-AMTHANH-1 | Âm thanh | Mô tả sóng âm; Độ to và độ cao của âm; Phản xạ âm | 8 | `p7-sound-travel`, `p7-sound-pitch`, `p7-tp-scale`, `p7-tp-independent`, `p7-echo`, `p7-nm-threshold`, `p7-nm-graph`, `p7-noise` | 54 | — |
| K7-ANHSANG-1 | Ánh sáng | Ánh sáng, tia sáng; Sự phản xạ ánh sáng; Ảnh của vật tạo bởi gương phẳng | 8 | `p7-light-beam`, `p7-shadow`, `p7-reflect-law`, `p7-mirror`, `p7-ps-path`, `p7-ps-tilt` | 42 | — |
| K7-TU-1 | Từ | Nam châm; Từ trường (Trường từ); Từ trường Trái Đất; Nam châm điện | 11 | `p7-magnet-poles`, `p7-magnet-field`, `p7-em-design`, `p7-em-poles` | 33 | — |
| K6-LUC-1 | Lực (lớp 6) | Lực và tác dụng của lực; Lực tiếp xúc và lực không tiếp xúc; Ma sát; Khối lượng và trọng lượng; Biến dạng của lò xo | 13 | `p7-force-friction` | 17 | — |

Kỹ năng ngoài yêu cầu lớp 3 (phần mở rộng): `p7-er-angle`, `p7-er-compute`, `p7-ma-count`, `p7-ma-flip`, `p7-tb-cone`, `p7-tb-safe`, `p7-et-ratio`, `p7-et-limits`, `p7-cw-compass`, `p7-cw-triangle`.

### "Con đang ở đâu?" (8 câu)

- Tốc độ · `p7-speed-calc` · p7-speed/c-who: Xe A đi 100 m trong 5 s. Xe B đi 150 m trong 10 s. Xe nào nhanh hơn?
- Tốc độ · `p7-speed-graph` · p7-speed/c-higher: Nhìn đồ thị, ở giây thứ 25 ai đang chạy nhanh hơn?
- Âm · `p7-sound-travel` · p7-sound/c-travel: Khi con nghe tiếng cô giáo giảng bài, thứ gì đã đi từ miệng cô tới ta…
- Âm · `p7-sound-pitch` · p7-sound/c-loud-speed: Bạn Minh hét to còn bạn Lan nói nhỏ, cùng một lúc, và cả hai đứng các…
- Ánh sáng · `p7-shadow` · p7-light-shadow/c-source: Nhìn từ điểm P trên màn chỉ thấy một phần tư nguồn rộng. Nhìn từ điểm…
- Ánh sáng · `p7-reflect-law` · p7-reflection/c-angle: Một tia sáng chiếu tới gương phẳng sao cho góc tạo bởi tia tới và tia…
- Từ · `p7-magnet-field` · p7-magnet/c-earth: Đầu N của kim la bàn chỉ về phía Bắc địa lí. Từ đó suy ra gì về từ cự…
- Từ · `p7-em-design` · p7-electromagnet/c-off: Nam châm điện giữ cho cửa ngăn cháy luôn mở; cửa có tay đẩy để tự khé…

### Vùng thiếu

Hóa học có đường luyện từ đề ôn KHTN 7 học kì 1. Đề tháng 1–5 tập trung vào Từ và Sinh học; báo cáo không tính câu Sinh học vào hai môn này.

- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - khtn7-ghk2/k7g2-1: Vật liệu nào dưới đây là vật liệu có tính chất từ (bị nam châm hút mạ…
  - khtn7-ghk2/k7g2-2: Ở bên ngoài thanh nam châm thẳng, đường sức từ có chiều như thế nào?
  - khtn7-ghk2/k7g2-3: Khi dùng la bàn xác định phương hướng lúc đi dã ngoại ở rừng Cúc Phươ…
  - khtn7-ghk2/k7g2-4: Cấu tạo của một nam châm điện đơn giản gồm các bộ phận chính nào?
  - khtn7-ghk2/k7g2-5: Quan sát hai nam châm điện A và B có cùng lõi sắt non và số vòng dây.…
  - khtn7-ghk2/k7g2-6: Bạn Minh nói: "Trong chuông điện, khi đã ngắt mạch hoàn toàn, nam châ…

## Sinh học 7

| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể |
|---|---|---|---|---|---|---|
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-metabolism | `b7-mt-exchange` trao đổi chất: sinh vật lấy gì vào, thải gì ra và vì sao cần nó | 4 | — | t1×1 | 3 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-metabolism | `b7-mt-energy` chuyển hoá năng lượng: năng lượng đổi từ dạng này sang dạng khác | 7 | — | hk2×1 | 6 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-photosynthesis | `b7-ps-equation` nguyên liệu và sản phẩm của quang hợp | 4 | — | hk2×1, t1×3, t2×4 | 3 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-photosynthesis | `b7-ps-leaf` vì sao lá là nơi quang hợp chính | 3 | — | t1×2 | 2 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-photosynthesis | `b7-ps-factors` các yếu tố ảnh hưởng đến quang hợp | 10 | — | HK1×3, hk2×1, t1×1, t2×5 | 9 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-respiration | `b7-resp-process` chất vào, chất ra và nơi diễn ra hô hấp tế bào | 6 | — | hk2×2, t1×1, t2×8 | 5 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-respiration | `b7-resp-link` quan hệ giữa quang hợp và hô hấp | 5 | — | HK1×1, hk2×1, t2×1 | 4 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-respiration | `b7-resp-store` dùng hô hấp để giải thích cách bảo quản nông sản | 5 | — | HK1×2, t2×4 | 4 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-water-nutrients | `b7-wn-water` vai trò của nước với cơ thể | 7 | — | hk2×2, t3×3 | 6 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-water-nutrients | `b7-wn-diet` các nhóm chất dinh dưỡng và bữa ăn đủ chất | 7 | — | t3×1 | 6 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-sweat-refill | `b7-sr-calc` tính lượng mồ hôi mất từ hai lần cân và nước đã uống | 6 | 2 | — | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-sweat-refill | `b7-sr-refill` bù nước và muối khoáng sau khi ra mồ hôi một cách an toàn | 5 | 2 | — | 6 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-meal-energy | `b7-me-expr` lập và tính biểu thức năng lượng E = 4p + 4c + 9f | 6 | 2 | — | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-meal-energy | `b7-me-compare` so sánh năng lượng các bữa; chất béo cho nhiều năng lượng nhất mỗi gam | 4 | 2 | — | 5 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-plant-transport | `b7-pt-vessels` đường đi của nước, chất khoáng và chất hữu cơ trong cây | 7 | — | hk2×1, t3×5 | 6 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-plant-transport | `b7-pt-stomata` khí khổng và vai trò của thoát hơi nước | 8 | — | hk2×1, t3×6 | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-leaf-water | `b7-lw-transpire` lá thoát hơi nước qua khí khổng, nắng gió làm thay đổi | 4 | 2 | — | 5 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-leaf-water | `b7-lw-ratio` lập tỉ lệ thức để ước tính lượng nước | 6 | 2 | — | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-water-budget | `b7-wb-split` cân cả chậu và chậu đối chứng để tách thoát hơi lá với bay hơi đất | 6 | 2 | — | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-water-budget | `b7-wb-uptake` nước rễ hút khác nước thoát hơi; giới hạn khi suy luận | 3 | 2 | — | 4 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-animal-exchange | `b7-ae-gas` đường đi của khí oxygen và carbon dioxide trong cơ thể | 8 | — | hk2×1, t3×3 | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-animal-exchange | `b7-ae-matter` đường đi của chất dinh dưỡng và chất thải ở động vật | 8 | — | t3×4 | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-fish-tank | `b7-ft-volume` thể tích nước và diện tích mặt thoáng của bể | 6 | 2 | — | 7 |
| Chương VII · Trao đổi chất và chuyển hoá năng lượng ở sinh vật | b7-fish-tank | `b7-ft-gas` cá lấy oxygen hoà tan qua mang | 4 | 2 | — | 5 |
| Chương VIII · Cảm ứng ở sinh vật | b7-responses | `b7-cu-plant` cảm ứng ở thực vật: hướng sáng, hướng nước, hướng tiếp xúc | 9 | — | hk2×1, t4×6 | 8 |
| Chương VIII · Cảm ứng ở sinh vật | b7-responses | `b7-cu-behaviour` tập tính bẩm sinh với tập tính học được | 5 | — | hk2×1, t4×3 | 4 |
| Chương VIII · Cảm ứng ở sinh vật | b7-light-bend | `b7-lb-angle` đo góc nghiêng thân cây, góc bù với mặt đất | 7 | 2 | — | 8 |
| Chương VIII · Cảm ứng ở sinh vật | b7-light-bend | `b7-lb-tropism` cây hướng sáng: đọc chiều nghiêng và mức tăng theo ngày | 3 | 2 | — | 4 |
| Chương VIII · Cảm ứng ở sinh vật | b7-dog-bite | `b7-db-read` đọc tập tính và tín hiệu cơ thể của chó (bảo vệ thức ăn, con, lãnh thổ) để tránh bị cắn | 7 | 2 | — | 8 |
| Chương VIII · Cảm ứng ở sinh vật | b7-dog-bite | `b7-db-rabies` sau khi bị chó cắn, cào: người lớn rửa vết thương ít nhất 15 phút, đi khám ngay; tiêm phòng dại cho chó hằng năm | 3 | 2 | — | 4 |
| Chương VIII · Cảm ứng ở sinh vật | b7-sting-insects | `b7-si-beetle` kiến ba khoang: không miết, đập; gạt hoặc thổi đi, rửa xà phòng, phòng tránh mùa rộ bằng cửa lưới, rèm, tắt đèn gần cửa | 5 | 2 | — | 6 |
| Chương VIII · Cảm ứng ở sinh vật | b7-sting-insects | `b7-si-bee` ong: đứng yên, không đập hay phá tổ, lấy ngòi nhanh, nhận dấu hiệu nặng và gọi 115 hoặc 112 | 5 | 2 | — | 6 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-growth | `b7-gr-define` sinh trưởng với phát triển và các giai đoạn của vòng đời | 6 | — | hk2×1, t4×5, t5×1 | 5 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-growth | `b7-gr-meristem` mô phân sinh làm cây dài ra, to ra ở đâu | 4 | — | t4×4 | 3 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-growth | `b7-gr-factors` yếu tố môi trường và cách điều khiển sinh trưởng | 6 | — | hk2×1, t4×4, t5×1 | 5 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-tree-rings | `b7-tr-read` đọc vòng gỗ để ước tuổi cây | 5 | 2 | — | 6 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-tree-rings | `b7-tr-climate` vòng gỗ rộng hẹp và khí hậu, ước tuổi qua chu vi | 5 | 2 | — | 6 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-height-chart | `b7-hc-graph` vẽ, đọc biểu đồ đoạn thẳng chiều cao, độ dốc, số lạ | 7 | 2 | — | 8 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-height-chart | `b7-hc-puberty` nhịp lớn dậy thì khác nhau và thói quen giúp lớn | 3 | 2 | — | 4 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-seed-germination | `b7-sg-conditions` điều kiện nảy mầm: nước, không khí, nhiệt độ | 4 | 2 | — | 5 |
| Chương IX · Sinh trưởng và phát triển ở sinh vật | b7-seed-germination | `b7-sg-chance` tỉ lệ thực nghiệm và loại biến cố khi gieo hạt | 6 | 2 | — | 7 |
| Chương X · Sinh sản ở sinh vật | b7-reproduction | `b7-rp-asexual` vì sao sinh sản vô tính cho con giống hệt mẹ | 6 | — | hk2×1, t5×7 | 5 |
| Chương X · Sinh sản ở sinh vật | b7-reproduction | `b7-rp-flower` thụ phấn, thụ tinh và tạo quả, hạt ở cây có hoa | 5 | — | t5×7 | 4 |
| Chương X · Sinh sản ở sinh vật | b7-reproduction | `b7-rp-control` phân biệt vô tính với hữu tính và điều khiển sinh sản | 5 | — | hk2×2, t5×4 | 4 |
| Chương X · Sinh sản ở sinh vật | b7-egg-incubator | `b7-ei-stages` các mốc ấp trứng gà 21 ngày: soi trứng, ngừng đảo, ngày nở | 6 | 2 | — | 7 |
| Chương X · Sinh sản ở sinh vật | b7-egg-incubator | `b7-ei-conditions` nhiệt độ, độ ẩm và không khí ảnh hưởng tới phôi gà | 5 | 2 | — | 6 |
| Chương X · Sinh sản ở sinh vật | b7-dragonfruit-lights | `b7-dl-photoperiod` cảm ứng với ánh sáng: ngắt đoạn tối để thanh long ra hoa | 5 | 2 | — | 6 |
| Chương X · Sinh sản ở sinh vật | b7-dragonfruit-lights | `b7-dl-schedule` tính số đêm, số giờ chong đèn và điều khiển cây ra hoa trái vụ | 6 | 2 | — | 7 |
| Chương X · Sinh sản ở sinh vật | b7-cutting-roots | `b7-cr-cutting` giâm cành: giữ lá vừa đủ, cây con giống cây mẹ | 3 | 2 | — | 4 |
| Chương X · Sinh sản ở sinh vật | b7-cutting-roots | `b7-cr-percent` so tỉ lệ phần trăm ra rễ, chọn biểu đồ, cảnh giác mẫu nhỏ | 7 | 2 | — | 8 |
| Chương X · Sinh sản ở sinh vật | b7-whole-body | `b7-wb-organs` các cơ quan phối hợp khi cơ thể hoạt động | 6 | — | hk2×1, t5×1 | 5 |
| Chương X · Sinh sản ở sinh vật | b7-whole-body | `b7-wb-whole` vì sao cơ thể là một thể thống nhất | 5 | — | hk2×1, t5×1 | 4 |

52 kỹ năng, 288 câu bài đã gắn kỹ năng.

### Yêu cầu cần đạt (Chương trình 2018)

Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt KHTN 7, chủ đề Vật sống (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `js/skill-map-sinh7.js`.

| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |
|---|---|---|---|---|---|---|
| K7-VS-1 | Trao đổi chất và chuyển hoá năng lượng ở sinh vật | Khái quát trao đổi chất và chuyển hoá năng lượng: Vai trò trao đổi chất và chuyển hoá năng lượng | 2 | `b7-mt-exchange`, `b7-mt-energy` | 12 | — |
| K7-VS-2 | Trao đổi chất và chuyển hoá năng lượng ở sinh vật | Khái quát trao đổi chất và chuyển hoá năng lượng: Chuyển hoá năng lượng ở tế bào (Quang hợp; Hô hấp tế bào) | 8 | `b7-ps-equation`, `b7-ps-leaf`, `b7-ps-factors`, `b7-resp-process`, `b7-resp-link`, `b7-resp-store` | 35 | — |
| K7-VS-3 | Trao đổi chất và chuyển hoá năng lượng ở sinh vật | Trao đổi chất và chuyển hoá năng lượng: Trao đổi khí | 3 | `b7-pt-stomata`, `b7-ae-gas` | 18 | — |
| K7-VS-4 | Trao đổi chất và chuyển hoá năng lượng ở sinh vật | Trao đổi chất và chuyển hoá năng lượng: Trao đổi nước và các chất dinh dưỡng ở sinh vật | 13 | `b7-wn-water`, `b7-wn-diet`, `b7-sr-calc`, `b7-sr-refill`, `b7-pt-vessels`, `b7-ae-matter`, `b7-me-expr`, `b7-me-compare`, `b7-ft-volume`, `b7-ft-gas`, `b7-lw-transpire`, `b7-lw-ratio`, `b7-wb-split`, `b7-wb-uptake` | 81 | — |
| K7-VS-5 | Cảm ứng ở sinh vật | Khái niệm cảm ứng; Cảm ứng ở thực vật; Cảm ứng ở động vật; Tập tính ở động vật: khái niệm, ví dụ minh hoạ; Vai trò cảm ứng đối với sinh vật | 7 | `b7-cu-plant`, `b7-cu-behaviour`, `b7-lb-angle`, `b7-lb-tropism`, `b7-db-read`, `b7-db-rabies`, `b7-si-beetle`, `b7-si-bee`, `b7-dl-photoperiod` | 50 | — |
| K7-VS-6 | Sinh trưởng và phát triển ở sinh vật | Khái niệm sinh trưởng và phát triển; Cơ chế sinh trưởng ở thực vật và động vật; Các giai đoạn sinh trưởng và phát triển ở sinh vật; Các nhân tố ảnh hưởng – điều hoà sinh trưởng và các phương pháp điều khiển sinh trưởng, phát triển | 8 | `b7-gr-define`, `b7-gr-meristem`, `b7-gr-factors`, `b7-tr-read`, `b7-tr-climate`, `b7-hc-graph`, `b7-hc-puberty`, `b7-sg-conditions`, `b7-sg-chance`, `b7-ei-stages`, `b7-ei-conditions` | 59 | — |
| K7-VS-7 | Sinh sản ở sinh vật | Khái niệm sinh sản ở sinh vật; Sinh sản vô tính; Sinh sản hữu tính; Các yếu tố ảnh hưởng đến sinh sản ở sinh vật; Điều hoà, điều khiển sinh sản ở sinh vật | 14 | `b7-rp-asexual`, `b7-rp-flower`, `b7-rp-control`, `b7-dl-schedule`, `b7-cr-cutting`, `b7-cr-percent` | 33 | — |
| K7-VS-8 | Cơ thể sinh vật là một thể thống nhất | Cơ thể sinh vật là một thể thống nhất | 1 | `b7-wb-organs`, `b7-wb-whole` | 12 | — |

### "Con đang ở đâu?" (8 câu)

- Trao đổi chất và chuyển hoá năng lượng · `b7-ps-equation` · b7-photosynthesis/c-wood: Hai hộp kính kín giống nhau đặt ngoài nắng, một hộp có chậu cây xanh.…
- Trao đổi chất và chuyển hoá năng lượng · `b7-resp-link` · b7-respiration/c-depend: Vì sao nói quang hợp và hô hấp tế bào phụ thuộc lẫn nhau?
- Cảm ứng · `b7-cu-plant` · b7-responses/c-roots-left: Sau 5 ngày, chậu của Lan trông như hình: rễ lệch sang trái, ngọn vẫn …
- Cảm ứng · `b7-cu-behaviour` · b7-responses/c-buffalo: Người nuôi gõ mõ mỗi lần cho trâu ăn. Lâu dần, cứ nghe tiếng mõ là tr…
- Sinh trưởng và phát triển · `b7-gr-define` · b7-growth/c-develop: Việc nào cho thấy cây cam đang phát triển, chứ không chỉ sinh trưởng?
- Sinh trưởng và phát triển · `b7-gr-meristem` · b7-growth/c-root-tip: Nếu cắt bỏ phần đỉnh của một rễ cây đậu non thì rễ đó sẽ ra sao?
- Sinh sản · `b7-rp-asexual` · b7-reproduction/c-rose: Một cây hoa hồng đỏ có hoa không thơm. Cô giâm 7 cành của cây ấy vào …
- Sinh sản · `b7-rp-flower` · b7-reproduction/c-seeds: Một quả có 30 hạt. Trong bầu nhuỵ của hoa ấy, ít nhất bao nhiêu noãn …

### Vùng thiếu

Hóa học có đường luyện từ đề ôn KHTN 7 học kì 1. Đề tháng 1–5 tập trung vào Từ và Sinh học; báo cáo không tính câu Sinh học vào hai môn này.

- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):
  - khtn7-ghk2/k7g2-7: Khi chạy bộ buổi sáng, cơ thể con nóng lên, đổ mồ hôi và thở nhanh hơ…
  - khtn7-ghk2/k7g2-8: Trong quá trình quang hợp ở thực vật, quang năng từ ánh sáng được chu…
  - khtn7-ghk2/k7g2-9: Trên lá cây, bộ phận nào đảm nhiệm việc cho khí carbon dioxide đi vào…
  - khtn7-ghk2/k7g2-10: Vì sao nói trao đổi chất và chuyển hoá năng lượng luôn gắn liền với n…
  - khtn7-ghk2/k7g2-11: Trong thí nghiệm chứng minh lá tạo tinh bột, sau khi đun lá trong cồn…
  - khtn7-ghk2/k7g2-12: Cây xương rồng trồng ở vùng nắng gió Ninh Thuận có lá biến thành gai …
  - khtn7-ghk2/k7g2-13: Vào trưa hè nắng gắt ở miền Trung, người trồng rau thường căng lưới đ…
  - khtn7-ghk2/k7g2-14: Quá trình hô hấp tế bào ở sinh vật nhân thực diễn ra chủ yếu tại bào …
  - khtn7-ghk2/k7g2-15: Sản phẩm tạo thành của quá trình hô hấp tế bào gồm những gì?
  - khtn7-ghk2/k7g2-16: Trong tế bào, quá trình tổng hợp và quá trình phân giải chất hữu cơ c…
  - khtn7-ghk2/k7g2-17: Đặt cốc nước vôi trong vào chuông thuỷ tinh kín chứa hạt đậu xanh đan…
  - khtn7-ghk2/k7g2-18: Sau vụ gặt ở Đồng bằng sông Cửu Long, bà con thường phơi lúa thật khô…
  - khtn7-ghk2/k7g2-19: Bạn Hà bảo: "Muốn giữ rau cải bắp tươi lâu nhất, cứ bỏ vào ngăn đá −1…
  - khtn7-ghk2/k7g2-20: Kho lạnh bảo quản trái cây xuất khẩu thường vừa hạ nhiệt độ vừa tăng …
