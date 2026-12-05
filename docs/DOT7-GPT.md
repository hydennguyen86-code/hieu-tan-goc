# Đợt 7 · Bài học song ngữ cho lớp 3, 5, 7, 8 và 9

Nhánh phần A là `dot7-gpt`, dựa trên PR #15 tách KHTN thành các khoá theo môn. Phần B tiếp nối phần A.

## 1. Quy ước

- Dùng mức chữ YOUNG cho lớp 3 và lớp 5, OLDER cho lớp 7–9. Mỗi mắt xích có hình và lời ngắn. Các hình, tình huống và câu hỏi được soạn riêng cho app.
- Các số trang PDF dưới đây tính theo trang trong tệp. Với SGK điện tử của NXB Giáo dục Việt Nam, ghi số trang in. Với sách CK-12, chỉ tham khảo kiến thức và cách tổ chức ý.
- Widget chạy cục bộ. Các hàm `model` phục vụ kiểm thử. Khi số liệu là minh hoạ, bài học nói rõ.
- Các bài về điện hoặc hoá chất dùng mô phỏng và có lời dặn an toàn. Các khoá Vật lý, Hoá học và Sinh học theo cách chia của PR #15.

## 2. Phần A · Lớp 3 và lớp 7

### `c7-periodic-table` · Sơ lược về bảng tuần hoàn các nguyên tố hoá học

- **Nguồn** — KHTN 7 Kết nối tri thức, Bài 4, PDF 24–32 (trang in 23–31).
- **Tiền đề** — `c7-elements`. Dùng lại số proton và kí hiệu để đọc ô nguyên tố.
- **Ý chính** — Đọc số hiệu, kí hiệu, tên và khối lượng nguyên tử trong ô. Chu kì là hàng, nhóm là cột. Nhận ra vùng kim loại, phi kim và khí hiếm.
- **Ngộ nhận** — Số hiệu nguyên tử là khối lượng. Chu kì là cột. Mọi phi kim đều ở bên phải.
- **Hình** — Ô Na, các hàng và cột đầu, các vùng nguyên tố, vị trí ngoại lệ của H.
- **Widget** — `table-lab` chọn và đối chiếu các ô. `find` đọc dữ liệu một nguyên tố, `compare` xác định quan hệ hàng và cột.
- **Kiểm thử** — Na có Z = 11 và nằm ở chu kì 3, nhóm IA. Li và Na cùng nhóm, Na và Mg cùng chu kì. He và Ne thuộc nhóm khí hiếm.

### `c7-bonds` · Giới thiệu về liên kết hoá học

- **Nguồn** — KHTN 7 Kết nối tri thức, Bài 6, PDF 37–40 (trang in 36–39).
- **Tiền đề** — `c7-molecules`. Nối cách đếm nguyên tử trong phân tử với cách các nguyên tử liên kết.
- **Ý chính** — Lớp ngoài cùng của He có 2 electron. Ne và Ar có 8. Na và Cl chuyển electron rồi hút nhau. H₂ có một cặp electron dùng chung, H₂O có hai cặp.
- **Ngộ nhận** — Mọi khí hiếm đều có 8 electron lớp ngoài cùng. Khi NaCl hình thành, electron biến mất. Electron dùng chung thuộc riêng một nguyên tử.
- **Hình** — Lớp electron của khí hiếm, Na⁺ và Cl⁻, cặp electron trong H₂ và H₂O.
- **Widget** — `bond-lab` đổi mô hình liên kết. `shellCount` đếm electron lớp ngoài, `state` trả về cặp dùng chung hoặc electron chuyển.
- **Kiểm thử** — He, Ne, Ar có lần lượt 2, 8, 8 electron lớp ngoài. NaCl chuyển một electron và tạo hai ion trái dấu. H₂ và H₂O có một và hai cặp dùng chung.

### `m7-congruent-triangles` · Tổng các góc trong tam giác và hai tam giác bằng nhau

- **Nguồn** — Toán 7 Kết nối tri thức tập một, Bài 12–14, PDF 61–74. Bài 12 có tên *Tổng các góc trong một tam giác*. Bài 13–14 giới thiệu các trường hợp bằng nhau.
- **Ý chính** — Ba góc cộng thành 180°. Đọc các cặp đỉnh tương ứng theo thứ tự. Dùng c.c.c, c.g.c, g.c.g để chứng minh bằng nhau.
- **Ngộ nhận** — Xoay hình làm tam giác đổi kích thước. Ba góc bằng nhau từng cặp đủ kết luận bằng nhau. Trong c.g.c có thể dùng góc ngoài hai cạnh đã biết.
- **Hình** — Các góc ghép thành góc bẹt, hai tam giác chồng khít, đánh dấu cạnh và góc tương ứng.
- **Widget** — `overlay` dựng và xoay tam giác. `fromSides`, `angles`, `sameSize`, `place` và `wedge` xử lý hình học.
- **Kiểm thử** — Tổng ba góc bằng 180°. Xoay giữ nguyên ba độ dài. Hai tam giác cùng hình dáng nhưng khác kích thước không chồng khít.

### `m7-prisms` · Một số hình khối trong thực tiễn

- **Nguồn** — Toán 7 Kết nối tri thức tập hai, Bài 36–37, PDF 86–100. SGK tách *Hình hộp chữ nhật và hình lập phương* và *Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác*.
- **Ý chính** — Nhận diện hai đáy song song và bằng nhau, các mặt bên hình chữ nhật. Diện tích xung quanh bằng chu vi đáy nhân chiều cao. Thể tích bằng diện tích đáy nhân chiều cao.
- **Ngộ nhận** — Tính cả hai mặt đáy vào diện tích xung quanh. Lấy chu vi đáy để tính thể tích. Nhầm chiều cao lăng trụ với chiều cao tam giác đáy.
- **Hình** — Khối hộp, khối lập phương, lăng trụ đứng đáy tam giác và đáy tứ giác, hình trải mặt bên.
- **Widget** — `net-lab` đổi đáy và chiều cao, xem khối và hình trải. `measure`, `solid`, `net`, `baseFigure`.
- **Kiểm thử** — Chiều rộng dải mặt bên bằng chu vi đáy. Tăng gấp đôi chiều cao khi giữ nguyên đáy làm diện tích xung quanh và thể tích cùng tăng gấp đôi.

### `s3-circulation` · Cơ quan tuần hoàn

- **Nguồn** — SGK TNXH 3 Kết nối tri thức, Bài 20 trang in 82–85 và Bài 21 trang 86–89. CK-12 Science for Utah SEEd 7, PDF 132–133.
- **Ý chính** — Tim đẩy máu qua mạch. Máu tới phổi và khắp cơ thể rồi trở về tim. Nhịp mạch thường nhanh hơn sau khi vận động. Giữ tim khoẻ bằng thói quen vận động và nghỉ ngơi.
- **Ngộ nhận** — Máu chỉ ở trong tim. Tim ngừng đập khi ngồi yên. Mọi người có cùng số nhịp mạch.
- **Hình** — Tim và mạch, lưới mạch nhỏ, mũi tên qua phổi và cơ thể. Đồng hồ đếm mạch.
- **Widget** — `pulse-lab` theo dõi đường đi và so nhịp mô phỏng. `nextStage`, `pulseCount`.
- **Kiểm thử** — Dòng máu quay về tim, bộ đếm minh hoạ cho 12 và 18 nhịp sau 10 giây. Các số là ví dụ, không phải mức chuẩn sức khoẻ.

### `s3-landforms` · Bề mặt Trái Đất

- **Nguồn** — SGK TNXH 3 Kết nối tri thức, Bài 28 trang in 110–115. CK-12 Science for Utah SEEd 2, PDF 16–22.
- **Ý chính** — Lục địa và đại dương. Nhận biết núi, đồi, đồng bằng, cao nguyên, sông, hồ và biển.
- **Ngộ nhận** — Bề mặt bằng phẳng nào cũng là đồng bằng. Sông luôn chảy theo đường thẳng.
- **Hình** — Bản đồ giản lược, dải diện tích nước và đất, bốn mặt cắt địa hình, ba cách nước hiện diện.
- **Widget** — `surface-lab` đổi giữa bản đồ, địa hình và dạng nước. `profiles`, `waters`, `oceanShare`, `draw`.
- **Kiểm thử** — Đếm sáu vùng đất theo cách chia của SGK. Nước biển chiếm khoảng 71% bề mặt. Cao nguyên có mặt trên tương đối phẳng và cao hơn vùng xung quanh. SGK dùng bốn đại dương, các hệ thống phân loại hiện đại có thể dùng năm.

## 3. Phần B · Lớp 5, 8 và 9

### `m5-speed` · Vận tốc, quãng đường, thời gian

- **Nguồn** — Sách giáo viên Toán 5 Kết nối tri thức, Bài 59–60 trên thư viện số NXB Giáo dục Việt Nam. Bài 59 là *Vận tốc của một chuyển động đều*, Bài 60 là *Quãng đường, thời gian của một chuyển động đều*. Hai xe chuyển động là phần vận dụng mở rộng. [Nguồn NXB](https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-toan.4491495468)
- **Ý chính** — Vận tốc là quãng đường đi trong một đơn vị thời gian. Tính s = v × t và hai phép chia ngược. Đổi km/giờ sang m/phút. Tính mức giảm khoảng cách giữa hai xe tiến về nhau hoặc đuổi nhau.
- **Ngộ nhận** — Đổi tên đơn vị nhưng giữ nguyên số. Dùng tổng vận tốc khi hai xe cùng chiều.
- **Hình** — Hai đường đi có cùng thời gian, hai đoạn 12 km, hai mũi tên cùng chiều và ngược chiều.
- **Widget** — `travel-lab` đổi thời gian và hướng đi. `state`, `metresPerMinute`.
- **Kiểm thử** — 12 km/giờ = 200 m/phút. Vận tốc 18 và 12 km/giờ cho mức giảm 30 km/giờ khi tiến về nhau, 6 km/giờ khi đuổi nhau.

### `s5-flowers` · Sinh sản của thực vật có hoa

- **Nguồn** — Khoa học 5 Kết nối tri thức, Bài 13 (trang in 48–51). CK-12 Science for Utah SEEd, lớp 4 PDF 18, lớp 7 PDF 142 và 149. USDA Forest Service, *Woody Plant Seed Manual*, chương 1, PDF 10–12.
- **Ý chính** — Nhị tạo phấn. Nhuỵ có đầu nhuỵ, vòi nhuỵ và bầu nhuỵ. Thụ phấn đưa phấn đến đầu nhuỵ. Sau thụ tinh, noãn phát triển thành hạt, bầu nhuỵ thường phát triển thành quả.
- **Ngộ nhận** — Hạt phấn là hạt giống. Thụ phấn và thụ tinh xảy ra ở cùng một bước.
- **Hình** — Mặt cắt hoa, đường đi hạt phấn và ống phấn, noãn và bầu nhuỵ thành hạt và quả.
- **Widget** — `pollen-lab` lần theo các bước từ hoa đến quả. `advance`, `draw.flower`, `draw.bee` và `draw.fruit`.
- **Kiểm thử** — Thụ phấn đi trước thụ tinh. Mũi tên đi từ nhị tới đầu nhuỵ, ống phấn đi về phía noãn.

### `m8-pythagoras` · Định lí Pythagore và ứng dụng

- **Nguồn** — Toán 8 Kết nối tri thức tập hai, Bài 35, PDF 94–98 (trang in 93–97).
- **Ý chính** — Cạnh huyền đối diện góc vuông. Tổng bình phương hai cạnh góc vuông bằng bình phương cạnh huyền. Dùng định lí đảo với cạnh dài nhất.
- **Ngộ nhận** — Cộng hai độ dài để tìm cạnh huyền. Dùng cạnh ngắn nhất làm cạnh huyền trong phép kiểm đảo.
- **Hình** — Tam giác vuông 3–4–5, ba hình vuông dựng ra ngoài ba cạnh, cặp phép kiểm 3–4–5 và 4–5–6.
- **Widget** — `triangle-lab` đổi cạnh và thử định lí đảo. `hypotenuse`, `isRight`.
- **Kiểm thử** — Diện tích các hình vuông là 9, 16 và 25. Bộ 4–5–6 không vuông. Chiếc thang 1,5–2–2,5 m và đường chéo 36–48–60 cm khớp công thức.

### `p8-lever` · Tác dụng làm quay của lực và đòn bẩy

- **Nguồn** — KHTN 8 Kết nối tri thức, Bài 18 *Tác dụng làm quay của lực. Moment lực* và Bài 19 *Đòn bẩy và ứng dụng*, PDF 77–84.
- **Ý chính** — Tác dụng làm quay tăng khi lực lớn hơn hoặc cánh tay đòn dài hơn. Cánh tay đòn là khoảng cách vuông góc từ trục quay đến giá của lực. Cân bằng khi moment hai phía bằng nhau.
- **Ngộ nhận** — Cùng lực thì quay mạnh như nhau ở mọi vị trí. Hai lực cân bằng phải bằng nhau dù khoảng cách khác nhau.
- **Hình** — Tay nắm cửa, cánh tay đòn và mũi tên lực, bập bênh, dụng cụ dùng đòn bẩy.
- **Widget** — `lever-lab` thay lực và khoảng cách đến trục. `arm`, `moment`, `needed`, `balance` và `beam`.
- **Kiểm thử** — Hai phía có tích F × d bằng nhau thì cân bằng. Giữ lực, tăng cánh tay đòn làm moment tăng.

### `p8-circuits` · Dòng điện, nguồn điện và mạch điện đơn giản

- **Nguồn** — KHTN 8 Kết nối tri thức, Bài 21 *Dòng điện, nguồn điện* và Bài 22 *Mạch điện đơn giản*, PDF 89–95 (trang in 88–94).
- **Ý chính** — Đọc kí hiệu nguồn điện, dây nối, đèn và công tắc. Mạch có nguồn và đường kín mới có dòng điện. Chiều dòng điện quy ước ở mạch ngoài từ cực dương về cực âm.
- **Ngộ nhận** — Nối một cực của pin là đủ làm đèn sáng. Chiều electron trong dây kim loại trùng chiều dòng điện quy ước.
- **Hình** — Mạch kín và hở, dấu các cực, kí hiệu công tắc và bóng đèn.
- **Widget** — `circuit-lab` đóng, mở công tắc, ngắt dây và đổi cực. `state`, `schematic`, `symbolCell`, `symbolSwitch` và `symbolLamp`.
- **Kiểm thử** — Công tắc hở làm đèn tắt. Mũi tên dòng quy ước đảo khi đổi cực nguồn trong mạch kín. Bài dùng mô phỏng, không dùng điện lưới.

### `c8-acids-bases` · Acid, base và thang pH

- **Nguồn** — KHTN 8 Kết nối tri thức, Bài 8 *Acid*, Bài 9 *Base. Thang pH*, PDF 36–44 (trang in 35–43).
- **Ý chính** — Acid làm quỳ tím đổi đỏ, dung dịch base làm quỳ tím đổi xanh. Gần nhiệt độ phòng, pH 7 là trung tính, thấp hơn là acid, cao hơn là base.
- **Ngộ nhận** — Số pH càng lớn càng có tính acid. Giấy quỳ cho biết được giá trị pH chính xác. Đồ dùng quen thuộc có pH cố định.
- **Hình** — Thang pH và giấy quỳ trong mô hình, nhãn ví dụ quen thuộc.
- **Widget** — `ph-lab`, `classify`, `litmus`.
- **Kiểm thử** — pH 2 và 12 nằm ở hai phía khác nhau của pH 7. Màu quỳ cho chỉ dấu định tính. Bản SGK này diễn đạt 1–14, hình dùng thang minh hoạ 0–14 theo phạm vi giao việc và không coi đó là giới hạn tuyệt đối.

### `m9-quadratic` · Phương trình bậc hai một ẩn

- **Nguồn** — Toán 9 Kết nối tri thức tập hai, Bài 19, PDF 11–18 (trang in 10–17). Bài tập diện tích vận dụng công thức nghiệm.
- **Ý chính** — Dạng chuẩn ax² + bx + c = 0 với a khác 0. Giữ dấu của hệ số. Dùng Δ = b² − 4ac và công thức nghiệm.
- **Ngộ nhận** — Cho a = 0 rồi vẫn dùng công thức. Quên dấu âm của −b. Δ = 0 cho hai nghiệm phân biệt.
- **Hình** — Nhãn hệ số, công thức nghiệm dạng phân số, ba vị trí parabol so với trục hoành.
- **Widget** — `roots-lab` đổi hệ số và xem số giao điểm. `solve`.
- **Kiểm thử** — Nghiệm 2 và 3 thoả x² − 5x + 6 = 0. x² + 1 = 0 vô nghiệm thực. x² − 4x + 4 = 0 có nghiệm kép 2.

### `m9-inscribed-angles` · Góc ở tâm và góc nội tiếp

- **Nguồn** — Toán 9 Kết nối tri thức tập một, Bài 14 *Cung và dây của một đường tròn*, PDF 88–92. Tập hai, Bài 27 *Góc nội tiếp*, PDF 68–72.
- **Ý chính** — Đỉnh góc ở tâm nằm tại tâm, đỉnh góc nội tiếp nằm trên đường tròn. Cung bị chắn không chứa đỉnh góc nội tiếp. Góc bằng nửa số đo cung bị chắn.
- **Ngộ nhận** — Dùng nhầm cung đi qua đỉnh góc. Góc nội tiếp bằng góc ở tâm chắn cùng cung nhỏ. Di chuyển đỉnh trên cùng cung thì góc đổi số đo.
- **Hình** — Cung 80°, hai vị trí cho góc 40°, dây qua tâm và góc 90°.
- **Widget** — `arc-lab` đổi cung góc và trượt đỉnh. `geometry`, `angleForArc`.
- **Kiểm thử** — Tính góc từ tích vô hướng các dây. Với cung 180°, mọi đỉnh trên nửa còn lại cho góc 90°.

### `c9-metals` · Tính chất của kim loại và dãy hoạt động hoá học

- **Nguồn** — KHTN 9 Kết nối tri thức, Bài 18 *Tính chất chung của kim loại*, Bài 19 *Dãy hoạt động hoá học*, PDF 88–95 (trang in 87–94).
- **Ý chính** — Tính dẫn điện, dẫn nhiệt, tính dẻo và ánh kim. Dãy K Na Ca Mg Al Zn Fe Pb H Cu Ag Au. Dự đoán phản ứng điển hình với oxygen, acid loãng và dung dịch muối với điều kiện phù hợp.
- **Ngộ nhận** — Mọi kim loại có tính chất vật lí giống nhau. Kim loại nào cũng đẩy H khỏi acid. Dùng dãy để suy luận máy móc mọi dung dịch, kể cả kim loại phản ứng với nước.
- **Hình** — Dãy hoạt động, chất phản ứng và sản phẩm dạng mô hình.
- **Widget** — `metal-lab`, `rank`, `compare`, `predictsHydrogen`, `predictsDisplacement`.
- **Kiểm thử** — Zn hoạt động mạnh hơn Fe, cả hai đứng trước H. Cu đứng sau H. Fe đẩy Cu khỏi dung dịch muối đồng trong ví dụ đã nêu.

### `b9-mendel` · Các quy luật di truyền của Mendel

- **Nguồn** — KHTN 9 Kết nối tri thức, Bài 37, PDF 163–166. Bài trong app giới hạn ở phần lai một cặp tính trạng và quy luật phân li.
- **Ý chính** — Lai AA với aa cho F₁ đồng tính Aa. Hai allele phân li khi tạo giao tử. Aa × Aa cho tỉ lệ kiểu gene 1 : 2 : 1 và kiểu hình 3 : 1 khi trội hoàn toàn.
- **Ngộ nhận** — Allele lặn mất đi ở cá thể Aa. Mỗi nhóm bốn hạt luôn có đúng một hạt xanh.
- **Hình** — Sơ đồ lai hạt vàng và xanh, giao tử A hoặc a, bảng ghép cặp F₂.
- **Widget** — `cross-lab` chọn kiểu gene của hai cây. `cross` tính bốn tổ hợp và đếm kiểu hình.
- **Kiểm thử** — AA × aa chỉ cho Aa. Aa × Aa cho AA, Aa, Aa, aa. Aa × aa cho hai kiểu hình với tỉ lệ dự kiến 1 : 1.
