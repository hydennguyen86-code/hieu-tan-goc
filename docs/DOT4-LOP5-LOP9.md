# Đợt 4: lớp 5 và lớp 9, đặc tả giao việc (Opus, 04/12/2026)

> **Cập nhật 05/12/2026.** Tệp này ghi lại đặc tả lúc giao việc; các bài đã viết xong. Ba điểm đã khác:
> - Cỡ chữ trong hình lớp 9: mốc ≥ 16 ở §1.1 quá nhỏ (chỉ ra khoảng 13px trên điện thoại). Mốc mới là ≥ 18 trong khung 400, widget khung 640 ≥ 30 (`AGENTS.md`, mục "Chữ trong hình quá nhỏ"). Bốn bài lớp 9 chưa được nâng cỡ chữ.
> - Khoá `khtn9` đã tách thành `vatly9` (và các khoá Hoá, Sinh khi có bài), xem PR #15.
> - Đường dẫn `scratchpad/books/txt/…` ở §1.3 là thư mục tạm của một phiên cũ, nay không còn.

Nhánh: `lop5-lop9-dot4` (tách từ `sinh-lop7-lop8`). Lớp 5 và lớp 9 lần đầu có bài. Khoá học mới trong `js/courses.js`: `toan5`, `khoahoc5` (môn `natsci`), `toan9`, `khtn9`.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống `docs/DOT1-LOP4-LOP8.md` §1–§3, cộng các bổ sung ở `docs/DOT2-LOP4-LOP8.md` §1. Đọc cả hai trước. Phần dưới chỉ ghi những điều mới.

Dòng manifest, khoá học và tệp giữ chỗ đã có. Agent **thay toàn bộ** nội dung 2 tệp giữ chỗ của bài mình (`lessons/<id>/lesson.js`, `lessons/<id>/widgets.js`), không tạo hay sửa tệp nào khác.

## 1. Bổ sung cho đợt này

1. **Hai mức tuổi:**
   - **Lớp 5** (10 tuổi) là bậc tiểu học: giới hạn chữ, cỡ chữ trong hình và giọng văn giống lớp 4. Chữ trong hình cỡ ≥ 22 trong khung 400 (tuyệt đối ≥ 18). Tiếng Anh mức A2.
   - **Lớp 9** (14 tuổi): giới hạn chữ giống lớp 7–8, chữ trong hình ≥ 16 (mốc cũ, nay là ≥ 18: xem ghi chú đầu tệp). Tiếng Anh mức B1. Được dùng kí hiệu, công thức, lập luận nhiều bước, nhưng vẫn hình trước, chữ sau.
2. **Bài mẫu để đọc trước khi viết:**
   - Kiểu hình và widget: `lessons/m3-mul-div/`, `lessons/p7-friction/`.
   - Lớp 5 Toán: `lessons/m4-fractions/`, `lessons/m4-big-numbers/` (bảng hàng, `readVi`), `lessons/m3-perimeter-area/`.
   - Lớp 5 Khoa học: `lessons/s4-water/`, `lessons/s4-air/`, `lessons/s4-water-cycle/`.
   - Lớp 9 Toán: `lessons/m8-polynomials/`, `lessons/m8-identities/` (hình đúng tỉ lệ), `lessons/m7-rational/` (trục số).
   - Lớp 9 Lý: `lessons/p8-pressure/`, `lessons/p7-speed/`, `lessons/p7-reflection/` (tia sáng, pháp tuyến, góc).
   - Được **chép** hàm vẽ hay hàm thuần sang tệp của mình. **Không gọi** sang bài khác lúc chạy, **không sửa** tệp bài khác.
3. **SGK:** trong máy **chưa có** SGK lớp 5 và lớp 9. Viết theo chương trình GDPT 2018, bộ **Kết nối tri thức với cuộc sống**, phần con biết chắc. Tên bài, thuật ngữ, số liệu nào không chắc khớp SGK thì **ghi vào báo cáo**, không đoán. Tham khảo cách nói tiếng Anh (CK-12, chỉ đọc, không chép nguyên văn):
   - Khoa học lớp 5: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/ck12-grade5.txt` (chương 1.3 Weathering and Erosion, chương 2 Matter: mixtures, dissolving).
   - Vật lý: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/ck12-physics.txt` (kinetic/potential energy, refraction).
4. **Số thập phân:** trong `vi` viết dấu phẩy (2,5; 0,75), trong `en` viết dấu chấm (2.5; 0.75), như `m7-rational`. Nhóm nghìn bằng khoảng trắng: 10 000; 1 000 000. Câu `numeric` nhận cả hai kiểu gõ (`KL.util.parseNumber`), không cần làm gì thêm. Trong widget, hàm định dạng số phải có bản Việt và bản Anh.
5. **Chính xác là số 1:**
   - Toán: hình diện tích đúng tỉ lệ, trục số và lưới toạ độ đúng vạch, đường thẳng vẽ đúng phương trình.
   - Vật lý: tia sáng vẽ đúng góc tính từ **pháp tuyến**, không phải từ mặt phân cách. Thanh năng lượng có tổng đúng bằng cơ năng.
   - Không bịa số liệu đo. Số trong mô phỏng là số tính từ công thức hoặc ghi rõ "đơn vị tương đối".
6. **An toàn:** thí nghiệm ở nhà chỉ dùng vật an toàn. Nước nóng, đun, dao kéo, tia laser đều cần khối `{ type: 'callout', kind: 'warning' }` ở bước 3 và lời dặn làm cùng bố mẹ. Không chiếu laser hay đèn mạnh vào mắt.
7. Không bài nào trong đợt có `prerequisites`. `related` đã có trong manifest; `summary.links` nên nhắc bài liên quan (lớp dưới) một câu.

## 2. Nội dung từng bài

### `m5-decimals` · Số thập phân (Toán 5)
- **Ý chính:**
  - Phân số thập phân (mẫu 10, 100, 1000…) viết được thành số thập phân: 3/10 = 0,3; 25/100 = 0,25; 7/1000 = 0,007.
  - Số thập phân có phần nguyên và phần thập phân, ngăn bởi dấu phẩy. Các hàng sau dấu phẩy: phần mười, phần trăm, phần nghìn. Mỗi đơn vị của một hàng bằng 10 đơn vị của hàng thấp hơn liền sau.
  - Đọc: "hai phẩy bốn mươi lăm" cho 2,45 (đọc phần nguyên, "phẩy", rồi đọc phần thập phân như số tự nhiên).
  - Thêm hay bớt chữ số 0 ở **tận cùng bên phải** phần thập phân thì giá trị không đổi: 0,5 = 0,50 = 0,500.
  - So sánh số thập phân: so phần nguyên trước, rồi so từng hàng phần mười, phần trăm…
- **Ngộ nhận:**
  - "0,25 lớn hơn 0,3 vì 25 lớn hơn 3." Phải so hàng phần mười: 2 < 3.
  - "Số nào nhiều chữ số hơn thì lớn hơn."
  - Viết 7/100 thành 0,7.
  - "0,5 và 0,50 khác nhau."
- **Hình:**
  - Hình vuông 1 đơn vị chia 10 cột (phần mười) và 100 ô (phần trăm), tô đúng số ô.
  - Thước dài 1 m chia dm, cm: 1 dm = 0,1 m; 1 cm = 0,01 m.
  - Trục số từ 0 đến 1 có 10 vạch.
  - Bảng hàng: … chục, đơn vị | phẩy | phần mười, phần trăm, phần nghìn.
- **Widget:** bảng hàng có nút +/− từng hàng (có nhớ, có mượn), kèm hình vuông 100 ô tô màu đồng bộ với số.
  - Hiện số viết theo kiểu Việt và kiểu Anh, cách đọc tiếng Việt ("… phẩy …"), cách đọc tiếng Anh ("two point four five").
  - Có chế độ so sánh hai số.
  - `model`:
    - `fromFraction(num, den)` (den là 10/100/1000) trả về chuỗi Việt.
    - `formatVi(x, places)` và `formatEn(x, places)`.
    - `readVi(str)` và `readEn(str)`.
    - `compare(a, b)` trả về −1, 0 hoặc 1, so theo từng hàng.
    - `places(str)`.
  - Làm việc bằng số nguyên phần nghìn để tránh lỗi số thực (0,1 + 0,2).

### `m5-area-units` · Ki-lô-mét vuông. Héc-ta (Toán 5)
- **Ý chính:**
  - Ôn m², dm², cm² và mối liên hệ: 1 m² = 100 dm²; 1 dm² = 100 cm².
  - **1 km²** là diện tích hình vuông cạnh 1 km. 1 km² = 1 000 000 m².
  - **1 ha** là diện tích hình vuông cạnh 100 m. 1 ha = 10 000 m²; 1 km² = 100 ha.
  - Hai đơn vị đo diện tích liền nhau hơn kém nhau 100 lần (không phải 10 lần như đơn vị đo độ dài).
  - Dùng km² cho diện tích thành phố, tỉnh; ha cho ruộng, rừng, công viên.
  - Ví dụ thật chỉ dùng khi chắc chắn, ghi rõ "khoảng". Không chắc thì dùng ví dụ tự đặt (một cánh đồng 300 m × 200 m).
  - Kiểm SGK: đơn vị viết "ki-lô-mét vuông", "héc-ta". Ghi vào báo cáo nếu SGK viết khác.
- **Ngộ nhận:**
  - "1 km² = 1000 m²." Lấy nhầm hệ số đổi độ dài.
  - "1 ha = 100 m²." Nhầm với 100 m là cạnh.
  - Đổi 3 m² ra dm² được 30.
  - Nhầm chu vi (m) với diện tích (m²).
- **Hình:**
  - Hình vuông 1 m² chia 10 × 10 ô dm².
  - Hình vuông 1 km² chia 10 × 10 ô, mỗi ô là 1 ha (cạnh 100 m), **đúng tỉ lệ**.
  - Một sân bóng đặt cạnh ô 1 ha để thấy độ lớn. Chỉ nói "gần bằng" nếu đúng: sân bóng đá khoảng 0,7 ha.
  - Bậc thang đơn vị km² → ha → … → m² → dm² → cm², mỗi bậc ×100.
- **Widget:** "phóng to và thu nhỏ" một hình vuông. Bấm nút để xem 1 km² gồm 100 ô ha; mỗi ô ha gồm 100 ô có cạnh 10 m (100 m² mỗi ô).
  - Có máy đổi đơn vị: chọn số và hai đơn vị bằng nút; hiện số bước nhân hay chia 100.
  - `model`:
    - `toM2(value, unit)` và `convert(value, from, to)`, với unit thuộc `'km2'|'ha'|'m2'|'dm2'|'cm2'`.
    - `steps(from, to)` trả về số bậc có dấu.
    - `square(sideM)` trả về diện tích m².
  - Kết quả đúng với số nguyên lớn. Số lẻ kiểu 0,5 ha phải đổi ra đúng 5000 m².

### `s5-soil` · Thành phần và vai trò của đất đối với cây trồng (Khoa học 5)
- **Ý chính:**
  - Đất gồm: chất khoáng (cát, sét…), mùn (chất hữu cơ do xác sinh vật phân huỷ), không khí, nước, và các sinh vật sống trong đất (giun, vi khuẩn…).
  - Vai trò của đất với cây: giữ cho cây đứng vững; cung cấp nước, chất khoáng và không khí cho rễ.
  - Đất có nhiều mùn thường màu sẫm và tơi xốp hơn.
  - Một câu cuối về bảo vệ đất: xói mòn khi mưa trôi lớp đất mặt trên đồi trọc; trồng cây giữ đất. Không mở rộng, vì SGK có bài riêng về ô nhiễm và xói mòn.
- **Ngộ nhận:**
  - "Đất chỉ là bụi cát, không có gì sống."
  - "Cây ăn đất nên lớn lên." Cây lấy nước và chất khoáng từ đất, chất hữu cơ do lá tự tạo; chỉ gợi ý, lớp 7 học kĩ.
  - "Trong đất không có không khí."
- **Hình:**
  - Cốc nước có hòn đất: bọt khí nổi lên, nghĩa là có không khí.
  - Lọ đất lắc với nước rồi để lắng: lớp sỏi cát ở dưới, sét ở giữa, mùn nổi trên. Thứ tự lớp phải đúng: hạt nặng, to lắng trước.
  - Lát cắt đất: lớp mùn sẫm trên, rễ cây, giun.
  - Cây trồng trong chậu cát và chậu đất mùn.
- **Widget:** "lọ đất". Bé chọn mẫu đất (đất vườn, đất cát, đất sét) bằng nút, bấm "lắc" rồi "để lắng" thấy các lớp với độ dày đúng theo thành phần.
  - Có chế độ "rễ cần gì": bé bấm để bật hay tắt nước, không khí, chất khoáng cho chậu cây; cây tươi hay héo theo đó.
  - `model`:
    - `layers(sample)` trả về các lớp theo thứ tự lắng từ dưới lên, kèm tỉ lệ; tổng đúng 1.
    - `plantOk(needs)` trả về true khi đủ nước, không khí và chất khoáng.
  - Tỉ lệ thành phần ghi là "minh hoạ", không phải số đo.
- **An toàn:** đất có thể có mảnh sắc, vi khuẩn. Đeo găng hoặc rửa tay sau khi làm.

### `s5-mixtures` · Hỗn hợp và dung dịch (Khoa học 5)
- **Ý chính:**
  - Hỗn hợp gồm hai hay nhiều chất trộn với nhau, mỗi chất vẫn giữ tính chất của nó (cát + sỏi, gạo lẫn trấu, nước + dầu ăn).
  - Dung dịch là hỗn hợp đồng nhất của chất lỏng và chất hoà tan trong đó (nước muối, nước đường). Nhìn không còn thấy chất tan, nếm thấy vị.
  - Có thể tách các chất ra khỏi hỗn hợp: dùng sàng, rây; lọc (cát lẫn nước); để lắng; dùng nam châm (mạt sắt lẫn cát); làm bay hơi để lấy lại muối từ nước muối, như làm muối từ nước biển.
  - Kiểm SGK Khoa học 5 (KNTT) xem bài có dùng các chữ "chất tan", "dung môi" không. Không chắc thì chỉ dùng "chất được hoà tan" và ghi vào báo cáo.
- **Ngộ nhận:**
  - "Đường tan trong nước là biến mất." Vẫn còn, nếm thấy ngọt, làm bay hơi thì lấy lại được.
  - "Hỗn hợp cát và nước là dung dịch."
  - "Lọc được muối ra khỏi nước muối." Muối đi qua giấy lọc.
- **Hình:**
  - Hai cốc: nước + cát (đục, cát lắng) và nước + muối (trong).
  - Phễu và giấy lọc: cát ở lại, nước muối chảy qua.
  - Đĩa nước muối phơi nắng còn lại muối.
  - Nam châm hút mạt sắt khỏi cát.
  - Ruộng muối nếu vẽ được đơn giản.
- **Widget:** "bàn tách chất". Bé chọn hỗn hợp (cát + nước, muối + nước, mạt sắt + cát, dầu + nước, gạo + sỏi nhỏ) và chọn dụng cụ (rây, giấy lọc, nam châm, phơi nắng, để lắng). Widget cho thấy tách được hay không và vì sao.
  - `model`:
    - `isSolution(mix)` trả về true hoặc false.
    - `separates(mix, method)` trả về true hoặc false.
    - `bestMethods(mix)` trả về danh sách.
  - Bảng đúng sai phải đúng khoa học. Ví dụ dầu + nước: để lắng rồi gạn được; lọc thường thì không.
- **An toàn:** không nếm chất lạ. Chỉ nếm muối, đường khi bố mẹ cho phép. Nam châm để xa điện thoại và thẻ.

### `m9-linear-systems` · Hệ hai phương trình bậc nhất hai ẩn (Toán 9)
- **Ý chính:**
  - Phương trình bậc nhất hai ẩn ax + by = c (a, b không đồng thời bằng 0). Mỗi nghiệm là một cặp (x; y). Có vô số nghiệm, và tập nghiệm biểu diễn bằng một đường thẳng.
  - Hệ hai phương trình: nghiệm chung của cả hai phương trình là giao điểm của hai đường thẳng.
  - Giải hệ bằng **phương pháp thế** và **phương pháp cộng đại số**.
  - Một câu về số nghiệm: hai đường cắt nhau thì có 1 nghiệm; song song thì vô nghiệm; trùng nhau thì vô số nghiệm.
  - Áp dụng: giải bài toán bằng cách lập hệ, ví dụ gà và chó: 36 con, 100 chân.
  - Kiểm SGK cách viết nghiệm (x; y) có dấu chấm phẩy không. Ghi vào báo cáo.
- **Ngộ nhận:**
  - "Nghiệm của phương trình hai ẩn là một số."
  - Thế nhưng quên nhân phân phối hoặc đổi dấu.
  - Cộng hai phương trình khi hệ số chưa đối nhau.
  - Chỉ tìm x rồi dừng, quên tìm y.
  - "Hệ nào cũng có đúng một nghiệm."
- **Hình:**
  - Lưới toạ độ với hai đường thẳng vẽ đúng phương trình cắt nhau tại nghiệm. Đọc nghiệm từ hình và kiểm bằng thế vào.
  - Cân thăng bằng minh hoạ phép thế.
  - Bảng gà và chó.
- **Widget:** hai đường thẳng trên lưới. Bé chỉnh hệ số a, b, c của từng phương trình bằng nút (số nguyên nhỏ). Widget hiện giao điểm, hoặc "song song" hay "trùng nhau".
  - Có chế độ "giải từng bước" bằng phép cộng đại số: bấm "nhân phương trình 1 với …", "cộng hai phương trình".
  - `model`:
    - `solve(a1, b1, c1, a2, b2, c2)` trả về `{ kind: 'one'|'none'|'many', x, y }`, với x, y là phân số tối giản `{ n, d }` hoặc số.
    - `onLine(a, b, c, x, y)`.
    - `linePoints(a, b, c, box)` cho hai điểm để vẽ.
    - `eliminate(eq1, eq2, k1, k2)`.
  - Dùng số nguyên và phân số, không làm tròn.

### `m9-square-roots` · Căn bậc hai và căn thức bậc hai (Toán 9)
- **Ý chính:**
  - Căn bậc hai của số a ≥ 0 là số x sao cho x² = a.
  - Số dương a có đúng hai căn bậc hai là √a và −√a. Số 0 có một căn bậc hai là 0. Số âm không có căn bậc hai.
  - √a là **căn bậc hai số học** của a, kết quả không âm.
  - Hằng đẳng thức √(A²) = |A|.
  - Căn thức bậc hai √A xác định khi A ≥ 0.
  - Ước lượng √ của số không chính phương bằng hai số chính phương kẹp hai bên: 2 < √7 < 3.
  - Lớp 7 đã làm quen căn bậc hai số học: nhắc nối với `m7-rational` và số vô tỉ.
  - Kiểm SGK Toán 9 (KNTT) Chương III, Bài 7 cách viết √(A²) = |A| và điều kiện xác định.
- **Ngộ nhận:**
  - "√9 = ±3." √9 = 3; còn căn bậc hai của 9 là 3 và −3.
  - "√(a + b) = √a + √b." Thử √(9 + 16) = 5, khác 3 + 4.
  - "√(a²) = a với mọi a." Sai khi a < 0: √((−5)²) = 5.
  - "√(−4) = −2."
- **Hình:**
  - Hình vuông diện tích a có cạnh √a. Ví dụ diện tích 9 thì cạnh 3; diện tích 2 thì cạnh √2 ≈ 1,41, là đường chéo hình vuông cạnh 1. Vẽ **đúng tỉ lệ**.
  - Trục số đặt √2, √3, √4 = 2 đúng vị trí.
  - Đồ thị hoặc bảng x ↦ x² để thấy 3 và −3 cùng cho 9.
- **Widget:** "hình vuông co giãn". Bé bấm +/− diện tích (0 đến 50); cạnh hiện √S chính xác (số nguyên) hoặc gần đúng hai chữ số thập phân (kiểu Việt dùng dấu phẩy). Có hai số chính phương kẹp hai bên.
  - Có chế độ "thử công thức": chọn a, b và so √(a + b) với √a + √b.
  - `model`:
    - `isqrt(n)`.
    - `isPerfectSquare(n)`.
    - `sqrtApprox(n, places)`.
    - `bounds(n)` trả về `[k, k + 1]`.
    - `roots(a)` trả về `[]`, `[0]` hoặc `[r, −r]`.
    - `absSqrtSq(a)`.

### `p9-mechanical-energy` · Động năng, thế năng và cơ năng (KHTN 9)
- **Ý chính:**
  - Vật chuyển động có **động năng**: Wđ = ½·m·v² (m tính bằng kg, v bằng m/s, Wđ bằng J).
  - Vật ở độ cao có **thế năng trọng trường**: Wt = P·h = 10·m·h (chọn mốc ở mặt đất).
  - **Cơ năng** W = Wđ + Wt.
  - Khi bỏ qua ma sát và sức cản, cơ năng được bảo toàn: động năng và thế năng chuyển hoá cho nhau. Ví dụ quả bóng rơi, con lắc, cầu trượt.
  - Có ma sát thì một phần cơ năng thành nhiệt (nối `p7-friction`).
  - Kiểm SGK KHTN 9 (KNTT) Bài 2–3: kí hiệu (Wđ, Wt, W), cách viết thế năng (Wt = Ph), lấy g ≈ 10 hay 9,8. Ghi vào báo cáo.
- **Ngộ nhận:**
  - "Vận tốc gấp đôi thì động năng gấp đôi." Thực ra gấp bốn.
  - "Vật đứng yên thì không có năng lượng." Vật ở trên cao có thế năng.
  - "Ở điểm thấp nhất cơ năng bằng 0."
  - "Thế năng không phụ thuộc mốc."
- **Hình:**
  - Quả bóng ở 3 độ cao kèm 3 cặp thanh Wđ, Wt có tổng bằng nhau.
  - Con lắc ở biên và ở vị trí cân bằng.
  - Hai xe cùng khối lượng, xe nhanh gấp đôi có động năng gấp bốn (thanh dài gấp bốn, đúng tỉ lệ).
- **Widget:** "cầu trượt năng lượng". Bé chọn khối lượng, độ cao thả và bật hoặc tắt ma sát; bấm nút cho vật đi từng bước. Hai thanh Wđ, Wt và tổng cập nhật đúng công thức.
  - Không ma sát: tổng giữ nguyên. Có ma sát: tổng giảm, phần mất hiện thành "nhiệt".
  - `model`:
    - `kinetic(m, v)`.
    - `potential(m, h)` (dùng g = 10 và ghi rõ).
    - `speedAt(h0, h, friction)` trả về v khi bỏ qua ma sát.
    - `state(m, h0, h)` trả về `{ wd, wt, w }`.
  - Số tính đúng tới 2 chữ số thập phân.
- **An toàn:** thí nghiệm thả bóng chỉ dùng bóng mềm, không đứng trên ghế cao.

### `p9-refraction` · Khúc xạ ánh sáng (KHTN 9)
- **Ý chính:**
  - Hiện tượng khúc xạ: tia sáng truyền xiên góc qua mặt phân cách hai môi trường trong suốt (không khí và nước) thì bị gãy khúc tại mặt phân cách. Ví dụ đũa nhìn như gãy trong cốc nước; đáy bể trông nông hơn.
  - Các khái niệm: tia tới, tia khúc xạ, điểm tới, pháp tuyến, góc tới i, góc khúc xạ r (đo từ pháp tuyến).
  - Ánh sáng đi từ không khí vào nước hay thuỷ tinh thì r < i; đi ngược lại thì r > i. Chiếu vuông góc (i = 0°) thì tia không gãy.
  - Chiết suất n = c/v. Nước khoảng 1,33; thuỷ tinh khoảng 1,5.
  - Định luật khúc xạ sin i / sin r = hằng số: chỉ đưa vào nếu con chắc SGK KHTN 9 KNTT có. Không chắc thì widget vẫn tính đúng bên trong, phần chữ chỉ nói định tính, và ghi vào báo cáo.
  - Phản xạ toàn phần là bài sau: chỉ nhắc một câu nếu cần.
- **Ngộ nhận:**
  - "Ánh sáng luôn đi thẳng, kể cả qua nước." Trong một môi trường đồng tính thì đúng; qua mặt phân cách thì có thể gãy.
  - Đo góc từ mặt nước thay vì từ pháp tuyến.
  - "Chiếu vuông góc vào nước thì tia cũng gãy."
  - "Cái đũa thật sự bị gãy."
- **Hình:**
  - Đũa trong cốc nước.
  - Tia sáng từ không khí vào nước với pháp tuyến nét đứt; i, r vẽ **đúng số độ** theo định luật (n = 1,33). Ví dụ i = 45° thì r ≈ 32°.
  - Mắt nhìn đồng xu trong bát nước: thấy đồng xu ở chỗ cao hơn chỗ thật. Tia đi từ đồng xu đến mắt, ảnh nằm trên đường kéo dài.
- **Widget:** "bàn tia sáng". Bé bấm +/− góc tới (0–85°), chọn môi trường (nước, thuỷ tinh) và chiều ánh sáng (không khí sang nước hay ngược lại). Widget vẽ tia tới, pháp tuyến, tia khúc xạ đúng góc, hiện i và r.
  - Ở chiều nước sang không khí, quá góc giới hạn thì hiện "không có tia khúc xạ (phản xạ toàn phần: bài sau)".
  - `model`:
    - `refract(iDeg, n1, n2)` trả về rDeg, hoặc null khi phản xạ toàn phần.
    - `criticalAngle(n1, n2)`.
    - `bends(iDeg, n1, n2)` trả về `'toward'|'away'|'none'`.
    - `apparentDepth(d, n)` (gần đúng nhìn thẳng d/n) nếu dùng.
- **An toàn:** dùng đèn pin, **không dùng bút laser**, không chiếu vào mắt.

## 3. Kiểm trước khi báo xong

Như `docs/DOT1-LOP4-LOP8.md` §3. Thêm:

```bash
node --test tests/lessons.test.js tests/visual-first.test.js tests/option-balance.test.js tests/guard.test.js tests/courses.test.js
node tools/render-figures.js <id> both
node tools/render-figures.js <id> vi
```

Mở **từng** ảnh trong `scratchpad/renders/` và tự xem. Báo cáo cuối liệt kê:
- danh sách sự thật để test kiểm (số ô tô màu, số độ của tia, các phép tính, bảng tách chất…);
- các chỗ chưa chắc khớp SGK.

Không commit.
