# Tranh minh họa cho màn Hôm nay (Hiểu Tận Gốc 2.0)

Tranh trong `img/tranh/<id-bài>/` do Gemini (Nano Banana, chế độ Images) vẽ theo prompt của dự án, ngày 17/12/2026. Người dùng đã duyệt từng tranh. Tranh không có chữ, số hay nhãn. Mọi chữ, nút, công thức và sơ đồ dựng bằng HTML/CSS/SVG, nên tranh chỉ là trang trí (`alt=""`).

Quy ước (`js/tranh.js`):
- Ảnh gốc PNG 2720 × 1530 (16:9) để ngoài repo. Không commit ảnh gốc.
- Cắt sang 5:3 (bỏ 170 px bên trái, giữ vùng an toàn và dấu ✦ của Gemini ở góc dưới phải), rồi xuất WebP rộng 480, 720 và 1080 (`cwebp -q 50 -m 6 -sharp_yuv`, bản 1080 của tranh vườn dùng `-q 45`). Mỗi tệp dưới 60 KB.
- Phần trên của tranh có màu nền của khung chữ: vườn rau `#FFF0CA`, đạp xe `#D9EEF7`.

| Tệp | Bài | Mô tả | Ảnh gốc | Ngày |
|---|---|---|---|---|
| m3-perimeter-area/vuon-rau-{480,720,1080}.webp | m3-perimeter-area | Bé đội nón cầm cuộn dây đứng nghĩ bên hai luống rau trong vườn có hàng rào tre | vuon-rau-v3.png | 2026-12-17 |
| m7-proportional/dap-xe-{480,720,1080}.webp | m7-proportional | Bạn đội mũ bảo hiểm đạp xe trên làn đường riêng ven biển | dap-xe-v2.png | 2026-12-17 |
| m3-fractions/chia-banh-{480,720,1080}.webp | m3-fractions | Bốn bạn nhỏ quanh bàn gỗ ở hiên nhà nhìn thanh sô-cô-la còn nguyên trên đĩa, một bạn cầm dao nhựa | chia-banh-v1.png | 2026-12-18 |
| m3-mul-div/dia-cam-{480,720,1080}.webp | m3-mul-div | Bé gái áo xanh đứng nghĩ bên rổ cam, trước mặt là bốn đĩa trống trên chiếu | dia-cam-v1.png | 2026-12-18 |
| m3-clock/xem-phim-{480,720,1080}.webp | m3-clock | Hai anh em ngồi sofa với bát bỏng ngô trước ti vi tắt, đèn vàng buổi tối, không đồng hồ | xem-phim-v1.png | 2026-12-18 |
| m7-triangle-sides/que-tam-giac-{480,720,1080}.webp | m7-triangle-sides | Bạn nam ngồi bàn học bên cửa sổ, xếp ba que gỗ dài ngắn khác nhau trên tờ giấy trơn, chưa ghép thành hình | que-tam-giac-v1.png | 2026-12-18 |
| p7-reflection/den-guong-{480,720,1080}.webp | p7-reflection | Bạn nữ trong phòng tối chiếu đèn pin xiên xuống gương phẳng trên bàn, vệt sáng hắt lên tường, không vẽ góc | den-guong-v1.png | 2026-12-18 |
| c7-atom/phong-thi-nghiem-{480,720,1080}.webp | c7-atom | Bạn nam đeo kính bảo hộ ngắm mô hình nguyên tử lắp ghép trong phòng thí nghiệm, không chữ, không bảng tuần hoàn | phong-thi-nghiem-v1.png | 2026-12-18 |

Tranh lô phòng thử PT-1 (18/12): ảnh gốc 2688 × 1512 (16:9), cắt 5:3 bằng cách bỏ 168 px bên trái (`cwebp -crop 168 0 2520 1512 -resize <rộng> <cao> -q 50 -m 6 -sharp_yuv`, bản 1080 của chia-banh dùng `-q 45`). Prompt và nhận xét từng tranh: `Mau-HTG-2/PROMPT-BANANA-PT1.md` và `ket-qua-banana/TIEN-DO-ANH.md` (ngoài repo). Tranh chưa qua duyệt của người dùng; Claude đã kiểm: không chữ, số hay đồng hồ, không lộ đáp án phần đoán trước của phòng thử.
