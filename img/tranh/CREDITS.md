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
