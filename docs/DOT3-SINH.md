# Đợt 3: Sinh học lớp 7 và lớp 8, đặc tả giao việc (Opus, 04/12/2026)

Nhánh: `sinh-lop7-lop8`. Môn mới `biology` (Sinh học) nằm trong khoá KHTN 7 và KHTN 8 (`js/courses.js`). Mã bài bắt đầu bằng `b7-` hoặc `b8-`.

**Phân vai, luật chung, quy trình kiểm trước khi báo:** giống `docs/DOT1-LOP4-LOP8.md` §1–§3 và các bổ sung ở `docs/DOT2-LOP4-LOP8.md` §1. Đọc cả hai trước. Phần dưới chỉ ghi những điều mới.

## 1. Bổ sung cho môn Sinh

1. **Bài mẫu để đọc:**
   - Kiểu hình và widget: `lessons/m3-mul-div/`, `lessons/p7-friction/`.
   - Bài khoa học gần nhất: `lessons/c8-reactions/` và `lessons/p8-pressure/` (lớp 8), `lessons/c7-molecules/` (lớp 7), `lessons/s4-water-cycle/` (sơ đồ vòng, mũi tên dòng chảy).
   - Được **chép** hàm vẽ sang tệp của mình, không gọi sang bài khác lúc chạy, không sửa tệp bài khác.
2. **SGK:**
   - Lớp 7 có SGK KHTN 7 (Kết nối tri thức) bản OCR, mỗi trang PDF một tệp: `/private/tmp/claude-501/-Users-admin-Documents-Kid-learning/422e176f-18f9-4cd2-a5a3-aa4c83f36721/scratchpad/books/txt/k7/NNN.txt` (NNN = 092…152). OCR có lỗi chữ nhỏ (ví dụ `cO,` là CO₂). **Đọc các trang của bài mình** (ghi ở mục bài) và dùng đúng thuật ngữ, cách viết phương trình chữ, số liệu của SGK.
   - Lớp 8 **chưa có SGK** trong máy. Viết theo chương trình KHTN 8 (Kết nối tri thức) mà con biết chắc. Thuật ngữ hay số liệu nào không chắc thì ghi vào báo cáo, không đoán.
   - Tên chất viết như SGK KHTN 7: oxygen, carbon dioxide, glucose, ATP; công thức CO₂, O₂, H₂O.
3. **Chính xác sinh học:**
   - Hình cơ quan (tim, phổi, ống tiêu hoá, lá, rễ) vẽ đơn giản nhưng **đúng vị trí và đúng chiều dòng chảy**. Ví dụ máu đi đúng chiều, khí đi đúng chiều, nước đi từ rễ lên lá.
   - Không vẽ chi tiết giải phẫu gây sợ (máu chảy, mổ xẻ). Kiểu vẽ phẳng, thân thiện như các bài khác.
   - Không lời khuyên y tế cụ thể (liều thuốc, chẩn đoán). Lời khuyên sức khoẻ chung (ăn chín uống sôi, không hút thuốc, rửa tay) thì được.
4. **Widget** vẫn bắt buộc, có `model` thuần để test, chữ hướng dẫn ở HTML. Mô phỏng nên **định tính và đúng chiều** (thêm ánh sáng thì quang hợp tăng tới mức bão hoà), không bịa số đo thực nghiệm. Số trong mô phỏng ghi rõ là "đơn vị tương đối" nếu không phải số đo thật.
5. Bài có `prerequisites` (`b7-respiration`, `b7-plant-transport`, `b8-breathing`): `summary.links` giải thích nối với bài trước và ít nhất một câu `kind: 'connect'`.
6. Lời dặn an toàn (dao kéo khi cắt lá, nước nóng khi ngâm hạt, không nếm hoá chất…) đặt khối `{ type: 'callout', kind: 'warning' }` ở bước 3.

## 2. Nội dung từng bài

### `b7-photosynthesis` · Quang hợp ở thực vật (KHTN 7 Bài 21–23, trang OCR 096–111)
- Ý chính: trao đổi chất và chuyển hoá năng lượng (Bài 21, chỉ mở đầu ngắn). Lá là cơ quan quang hợp chính: phiến lá rộng, lục lạp có diệp lục, khí khổng. Phương trình chữ SGK: **Nước + Carbon dioxide → Glucose + Oxygen** (điều kiện: ánh sáng, diệp lục). Quang năng chuyển thành hoá năng tích trong chất hữu cơ. Yếu tố ảnh hưởng: ánh sáng, nước, hàm lượng CO₂, nhiệt độ (SGK: thuận lợi nhất 25–35 °C; quá cao trên 40 °C hay quá thấp dưới 10 °C thì giảm hoặc ngừng; kiểm lại trong OCR). Ý nghĩa: tạo thức ăn và oxygen cho sinh vật.
- Ngộ nhận: "cây lấy thức ăn từ đất" (đất cho nước và muối khoáng; chất hữu cơ do lá tự tạo); "cây chỉ hút CO₂, không bao giờ thải CO₂" (để dành cho bài hô hấp, chỉ gợi ý); "ánh sáng càng mạnh quang hợp càng tăng mãi".
- Hình: chiếc lá như nhà máy: nguyên liệu vào (nước từ rễ, CO₂ qua khí khổng), ánh sáng chiếu, sản phẩm ra (glucose đi nuôi cây, oxygen ra ngoài). Lát cắt lá đơn giản với lục lạp và khí khổng. Đồ thị định tính ánh sáng hoặc nhiệt độ.
- Widget gợi ý: "nhà máy lá". Nút chỉnh ánh sáng, nước, CO₂, nhiệt độ (mức thấp/vừa/cao). Hiện bọt oxygen và lượng glucose tạo ra (đơn vị tương đối). Yếu tố thiếu nhất quyết định tốc độ. Nhiệt độ quá cao thì giảm.
- `model`: `rate({light, water, co2, temp})` (0–1, đơn điệu tăng theo ánh sáng/nước/CO₂ tới bão hoà, cực đại trong 25–35 °C), `limiting(state)` trả yếu tố hạn chế, `equation()`.

### `b7-respiration` · Hô hấp tế bào (KHTN 7 Bài 25–26, trang OCR 113–121)
- **Tiền đề:** `b7-photosynthesis`.
- Ý chính: hô hấp tế bào diễn ra trong ti thể ở mọi tế bào sống, cả ngày lẫn đêm. Phương trình chữ SGK: **Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP)**. Ngược chiều với quang hợp: quang hợp tích năng lượng, hô hấp giải phóng năng lượng. Yếu tố ảnh hưởng: nhiệt độ, hàm lượng nước, nồng độ oxygen, nồng độ carbon dioxide. Ứng dụng: bảo quản nông sản (bảo quản lạnh, bảo quản khô, tăng CO₂), tập thể dục hít thở đúng cách.
- Ngộ nhận: "cây chỉ quang hợp, không hô hấp"; "cây chỉ hô hấp vào ban đêm"; "hô hấp tế bào là hít thở"; "rau quả để càng lạnh càng tốt, kể cả dưới 0 °C" (SGK có câu hỏi này, kiểm trong OCR).
- Hình: hai phương trình đặt ngược chiều nhau như hai nửa của một vòng. Ti thể như bếp lò đốt glucose ra ATP. Ngày/đêm: cây quang hợp ban ngày, hô hấp cả ngày lẫn đêm.
- Widget gợi ý: "kho nông sản". Chọn loại nông sản (hạt lúa, khoai tây, rau), chỉnh nhiệt độ, độ ẩm, O₂/CO₂. Xem tốc độ hô hấp và số ngày giữ được (tương đối). Có cảnh báo khi dưới 0 °C rau quả bị hỏng do đóng băng.
- `model`: `rate({temp, water, o2, co2})`, `keepDays(product, state)`, `compare()` (bảng quang hợp và hô hấp).

### `b7-plant-transport` · Trao đổi khí, nước và chất dinh dưỡng ở thực vật (KHTN 7 Bài 28–30, trang OCR 119–135)
- **Tiền đề:** `b7-photosynthesis`.
- Ý chính: khí khổng (hai tế bào hình hạt đậu) là nơi trao đổi khí và thoát hơi nước. Khí khổng mở cho CO₂ vào, O₂ và hơi nước ra. Vai trò của nước và chất dinh dưỡng. Con đường nước và muối khoáng: đất → lông hút của rễ → mạch gỗ → thân → lá → thoát hơi nước qua khí khổng. Chất hữu cơ từ lá đi qua mạch rây tới các bộ phận. Thoát hơi nước là lực kéo dòng nước đi lên và giúp lá không bị nóng.
- Ngộ nhận: "nước đi lên thân qua mạch rây"; "thoát hơi nước là phí nước, cây không cần"; "khí khổng lúc nào cũng mở".
- Hình: cây cắt dọc với hai đường mũi tên (xanh dương đi lên trong mạch gỗ, cam đi xuống trong mạch rây). Lông hút phóng to. Khí khổng mở/đóng. Thí nghiệm túi nylon trùm cành lá thấy giọt nước.
- Widget gợi ý: "đường đi của nước". Chỉnh nắng, gió, độ ẩm đất. Xem khí khổng mở/đóng, giọt nước đi từ rễ lên lá và lượng hơi nước thoát ra. Đất khô quá thì khí khổng đóng, lá héo.
- `model`: `stomata({light, soilWater})` → 'open'|'closed', `transpiration(state)`, `path()` các chặng theo thứ tự.

### `b7-responses` · Cảm ứng ở sinh vật và tập tính ở động vật (KHTN 7 Bài 33–34, trang OCR 136–152)
- Ý chính: cảm ứng là khả năng tiếp nhận và phản ứng với kích thích của môi trường. Ở thực vật: hướng sáng, hướng nước, hướng tiếp xúc (tua cuốn của mướp, bầu, bí), hướng hoá; cây trinh nữ (xấu hổ) cụp lá khi chạm. Ở động vật: phản ứng nhanh. Tập tính bẩm sinh (sinh ra đã có) và tập tính học được (qua học tập, kinh nghiệm; thói quen tốt hay xấu ở người). Vận dụng: huấn luyện vật nuôi, làm giàn cho cây leo, trồng cây theo hướng sáng (kiểm đúng nội dung Bài 34 trong OCR).
- Ngộ nhận: "cây không cảm ứng vì không có thần kinh"; "mọi tập tính đều có sẵn từ lúc sinh"; nhầm hướng sáng (ngọn cong về phía ánh sáng) với rễ.
- Hình: chậu cây cạnh cửa sổ, ngọn cong về phía sáng. Rễ mọc về phía có nước. Tua mướp quấn vào giàn. Lá trinh nữ trước và sau khi chạm. Gà con mới nở mổ thức ăn (bẩm sinh) và chó nghe hiệu lệnh (học được).
- Widget gợi ý: "hộp kích thích". Đặt nguồn sáng, nguồn nước, cọc giàn ở các vị trí. Bấm "cho thời gian trôi" để thấy ngọn, rễ, tua cuốn mọc về đâu. Phần thứ hai: phân loại tập tính bẩm sinh hay học được.
- `model`: `grow({light, water, support})` trả hướng ngọn, rễ, tua; `classifyBehaviour(id)`.

### `b8-digestion` · Dinh dưỡng và tiêu hoá ở người (KHTN 8, Chương VII)
- Ý chính: các nhóm chất dinh dưỡng (carbohydrate, protein, lipid, vitamin, chất khoáng, nước, chất xơ). Các cơ quan ống tiêu hoá theo thứ tự: miệng → hầu → thực quản → dạ dày → ruột non → ruột già → hậu môn. Tuyến tiêu hoá: tuyến nước bọt, gan, tuỵ, tuyến vị, tuyến ruột. Tiêu hoá cơ học (nhai, nhào trộn) và hoá học (enzyme biến chất lớn thành chất nhỏ). Ruột non là nơi tiêu hoá và hấp thụ chủ yếu (lông ruột làm diện tích lớn). Bảo vệ hệ tiêu hoá: ăn chín uống sôi, rửa tay, nhai kĩ, ăn đúng giờ. Tháp dinh dưỡng / ăn cân đối.
- Ngộ nhận: "thức ăn được tiêu hoá chủ yếu ở dạ dày"; "gan nằm trong ống tiêu hoá"; "chỉ cần ăn nhiều đạm là khoẻ".
- Hình: ống tiêu hoá đơn giản, đúng thứ tự và vị trí (gan bên phải phía trên dạ dày). Một miếng cơm đi qua từng chặng. Lông ruột phóng to.
- Widget gợi ý: "hành trình miếng ăn". Chọn món (cơm, thịt, dầu ăn). Bấm qua từng cơ quan, xem chất nào bị biến đổi ở đâu (tinh bột bắt đầu ở miệng, protein ở dạ dày, lipid ở ruột non nhờ dịch mật và dịch tuỵ). Phần hai: xếp khay ăn cân đối.
- `model`: `route()` thứ tự cơ quan, `digestAt(nutrient)` nơi bắt đầu và nơi hoàn tất, `balanced(tray)`.

### `b8-circulation` · Máu và hệ tuần hoàn (KHTN 8, Chương VII)
- Ý chính: thành phần máu: huyết tương và các tế bào máu (hồng cầu vận chuyển khí, bạch cầu bảo vệ cơ thể, tiểu cầu giúp đông máu). Tim 4 ngăn, van tim cho máu đi một chiều. Hai vòng tuần hoàn: vòng nhỏ (tim → phổi → tim, máu nhận O₂) và vòng lớn (tim → các cơ quan → tim). Mạch máu: động mạch, tĩnh mạch, mao mạch. Nhóm máu và truyền máu chỉ nêu ngắn nếu chắc nội dung SGK. Bảo vệ tim mạch: vận động, ăn ít mỡ, ít muối.
- Ngộ nhận: "máu trong tĩnh mạch màu xanh"; "động mạch luôn chứa máu giàu oxygen" (động mạch phổi chứa máu nghèo oxygen); "tim chỉ có một vòng bơm".
- Hình: sơ đồ tim 4 ngăn nhìn phía trước (bên trái hình là tâm nhĩ/tâm thất **phải** của người, ghi chú rõ), hai vòng tuần hoàn hình số 8 với màu đỏ (giàu O₂) và xanh tím (nghèo O₂) đúng chỗ. Giọt máu phóng to với ba loại tế bào.
- Widget gợi ý: "đi theo một hồng cầu". Bấm bước để hồng cầu đi qua tâm thất phải → động mạch phổi → phổi → tĩnh mạch phổi → tâm nhĩ trái → tâm thất trái → động mạch chủ → cơ quan → tĩnh mạch chủ → tâm nhĩ phải. Màu hồng cầu đổi khi nhận hay nhả oxygen.
- `model`: `loop()` danh sách chặng theo thứ tự, `oxygenated(stage)`, `circuit(stage)` → 'pulmonary'|'systemic'.

### `b8-breathing` · Hệ hô hấp ở người (KHTN 8, Chương VII)
- **Tiền đề:** `b8-circulation` (máu chở khí). Liên hệ thêm (related) `b7-respiration`: hô hấp tế bào dùng oxygen mà phổi lấy vào.
- Ý chính: đường dẫn khí (mũi, họng, thanh quản, khí quản, phế quản) và hai lá phổi với phế nang. Mũi làm ấm, làm ẩm, lọc bụi. Thông khí: hít vào (cơ hoành co, hạ xuống, lồng ngực nở) và thở ra. Trao đổi khí ở phế nang: O₂ từ phế nang vào máu, CO₂ từ máu ra phế nang, theo chiều từ nơi nhiều sang nơi ít. Bảo vệ: không hút thuốc lá, đeo khẩu trang nơi bụi, trồng cây xanh, tập thở.
- Ngộ nhận: "thở ra chỉ có CO₂, không còn O₂"; "phổi tự co giãn được như cơ"; "hô hấp chỉ là hít thở" (hô hấp gồm thông khí, trao đổi khí ở phổi, ở tế bào).
- Hình: đường dẫn khí đúng thứ tự từ trên xuống. Chùm phế nang với mao mạch bao quanh, mũi tên O₂ vào máu, CO₂ ra. Mô hình bình chuông, bóng bay (cơ hoành kéo xuống thì bóng phồng).
- Widget gợi ý: "mô hình lồng ngực". Kéo cơ hoành xuống/lên bằng nút, phổi phồng/xẹp, không khí đi vào/ra. Phần hai: bảng thành phần khí hít vào và thở ra (chỉ dùng số SGK nếu chắc; không chắc thì so sánh "nhiều hơn/ít hơn").
- `model`: `breathe(diaphragm)` → thể tích phổi tương đối và chiều khí, `exchange()` chiều đi của O₂, CO₂ ở phế nang và ở tế bào.

### `b8-ecosystem` · Hệ sinh thái và chuỗi thức ăn (KHTN 8, Chương VIII)
- Liên hệ (related) `b7-photosynthesis`: sinh vật sản xuất tạo chất hữu cơ nhờ quang hợp.
- Ý chính: môi trường và nhân tố sinh thái (vô sinh, hữu sinh). Quần thể, quần xã, hệ sinh thái (chỉ định nghĩa ngắn). Thành phần hệ sinh thái: sinh vật sản xuất, sinh vật tiêu thụ (bậc 1, 2, 3…), sinh vật phân giải. Chuỗi thức ăn và lưới thức ăn. Mất một mắt xích thì ảnh hưởng cả lưới. Cân bằng tự nhiên, bảo vệ đa dạng sinh học.
- Ngộ nhận: mũi tên chuỗi thức ăn vẽ ngược (mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó); "nấm, vi khuẩn không có vai trò gì"; "diệt hết sâu thì cây luôn tốt hơn".
- Hình: một ruộng lúa hoặc ao: lúa → sâu → ếch → rắn → đại bàng, nấm và vi khuẩn phân giải ở đất. Lưới thức ăn đơn giản (5–7 loài). Mũi tên đúng chiều.
- Widget gợi ý: "lưới thức ăn". Bấm để bỏ hoặc thêm một loài và xem số lượng các loài khác tăng hay giảm (định tính). Phần hai: xếp các sinh vật vào sản xuất, tiêu thụ, phân giải.
- `model`: `web` (danh sách cạnh ăn), `chains(web)` liệt kê mọi chuỗi từ sinh vật sản xuất, `level(species)`, `removeEffect(species)` → {loài: 'up'|'down'|'same'} cho ảnh hưởng trực tiếp.
