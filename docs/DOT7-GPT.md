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
