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
| m3-mul-div/dia-cam-{480,720,1080}.webp | m3-mul-div | Bé gái áo xanh ngồi chống cằm trên chiếu bên rổ cam chất cao, rất nhiều quả che khuất nhau, không có đĩa (vẽ lại: bản 1 có 4 đĩa trống trùng lựa chọn "4 đĩa") | dia-cam-v2.png (sửa từ dia-cam-v1.png, 2 lượt) | 2026-12-18 |
| m3-clock/xem-phim-{480,720,1080}.webp | m3-clock | Hai anh em ngồi sofa với bát bỏng ngô trước ti vi tắt, đèn vàng buổi tối, không đồng hồ | xem-phim-v1.png | 2026-12-18 |
| m7-triangle-sides/que-tam-giac-{480,720,1080}.webp | m7-triangle-sides | Bạn nam ngồi bàn học bên cửa sổ, xếp ba que gỗ dài ngắn khác nhau trên tờ giấy trơn, chưa ghép thành hình | que-tam-giac-v1.png | 2026-12-18 |
| p7-reflection/den-guong-{480,720,1080}.webp | p7-reflection | Bạn nữ trong phòng tối chiếu đèn pin xiên xuống gương phẳng trên bàn, vệt sáng hắt lên tường, không vẽ góc | den-guong-v1.png | 2026-12-18 |
| c7-atom/phong-thi-nghiem-{480,720,1080}.webp | c7-atom | Bạn nam đeo kính bảo hộ ngắm mô hình nguyên tử lắp ghép trong phòng thí nghiệm, không chữ, không bảng tuần hoàn | phong-thi-nghiem-v1.png | 2026-12-18 |
| m3-measure/rot-nuoc-{480,720,1080}.webp | m3-measure | Bé trai cầm bình nước trong bếp, trên bàn đúng một cốc nước cạnh chai nhựa rỗng, không vạch chia hay nhãn (vẽ lại: bản 1 có 5 cốc trùng lựa chọn "5 cốc") | rot-nuoc-v2.png (sửa từ rot-nuoc-v1.png) | 2026-12-18 |
| m3-money/cho-que-{480,720,1080}.webp | m3-money | Bé gái cầm ví vải cùng mẹ mua hoa quả ở sạp chợ quê, không tiền giấy, không bảng giá | cho-que-v1.png | 2026-12-18 |
| m3-times-more-less/bi-ve-{480,720,1080}.webp | m3-times-more-less | Hai bạn nhỏ ngồi xổm trên sân gạch, mỗi bạn cầm túi vải buộc kín, đúng một viên bi lăn giữa hai bạn (vẽ lại: bản 1 có 6 viên bi trùng số trong lựa chọn) | bi-ve-v2.png (sửa từ bi-ve-v1.png) | 2026-12-18 |
| m3-chance/tui-bi-{480,720,1080}.webp | m3-chance | Bé gái nhắm mắt thò tay vào túi vải kín trong lớp học, bạn trai hồi hộp chờ, không thấy viên bi nào | tui-bi-v1.png | 2026-12-18 |
| s3-sun-shadow/cam-que-{480,720,1080}.webp | s3-sun-shadow | Hai bạn nhỏ cắm que thẳng đứng vào bồn cát ở sân trường có cây phượng, bóng ngắn, không thấy Mặt Trời | cam-que-v1.png | 2026-12-18 |
| s3-day-night/chang-vang-{480,720,1080}.webp | s3-day-night | Bé trai đứng bên cửa sổ nhìn trời chạng vạng, vài ngôi sao, đèn nhà hàng xóm sáng, không quả địa cầu | chang-vang-v1.png | 2026-12-18 |
| p7-light-shadow/bong-tay-{480,720,1080}.webp | p7-light-shadow | Bạn nữ làm bóng tay hình con chim lên tường dưới đèn bàn đặt phía sau tay, bạn nam ngồi xem | bong-tay-v2.png | 2026-12-18 |
| c7-valence/tinh-the-muoi-{480,720,1080}.webp | c7-valence | Bạn nữ đeo kính bảo hộ soi bằng kính lúp đĩa muối gồm rất nhiều tinh thể khối lập phương nhỏ, không đếm được, không công thức (vẽ lại: bản 1 vẽ hạt tròn như ngọc trai) | tinh-the-muoi-v2.png (sửa từ tinh-the-muoi-v1.png, 2 lượt) | 2026-12-18 |
| b7-seed-germination/hat-dau-{480,720,1080}.webp | b7-seed-germination | Bạn nam bên bậu cửa sổ chuẩn bị thí nghiệm với cốc trống, đĩa đậu xanh khô, bình xịt và bông, hạt chưa nảy mầm | hat-dau-v1.png | 2026-12-18 |
| p7-braking/qua-duong-{480,720,1080}.webp | p7-braking | Bạn học sinh đứng trên vỉa hè trước vạch qua đường, cất điện thoại và nhìn hai bên, xe máy đi xa | qua-duong-v1.png | 2026-12-18 |
| m7-parallel/cau-vuot-{480,720,1080}.webp | m7-parallel | Hai bạn đứng trên cầu vượt đi bộ nhìn đường ray thẳng chạy giữa cánh đồng, một con đường cắt chéo, không vẽ góc | cau-vuot-v1.png | 2026-12-18 |

Tranh lô phòng thử PT-1 (18/12): ảnh gốc 2688 × 1512 (16:9), cắt 5:3 bằng cách bỏ 168 px bên trái (`cwebp -crop 168 0 2520 1512 -resize <rộng> <cao> -q 50 -m 6 -sharp_yuv`, bản 1080 của chia-banh dùng `-q 45`). Prompt và nhận xét từng tranh: `Mau-HTG-2/PROMPT-BANANA-PT1.md` và `ket-qua-banana/TIEN-DO-ANH.md` (ngoài repo). Tranh chưa qua duyệt của người dùng; Claude đã kiểm: không chữ, số hay đồng hồ, không lộ đáp án phần đoán trước của phòng thử.

Tranh lô PT-2, PT-3 (18/12): cùng cách cắt và nén; bản 1080 của cho-que dùng `-q 35`. bong-tay là bản sửa v2 (bản v1 đặt đèn giữa tay và tường, sai vật lý). Prompt: `Mau-HTG-2/PROMPT-BANANA-PT23.md` (ngoài repo).

Vẽ lại 18/12 (luật: số vật vẽ ra không được giúp bé phân biệt các lựa chọn trả lời; trùng số tình cờ mà không giúp chọn thì giữ, như chia-banh): dia-cam (m3-mul-div dùng 0–7, 9, 11, 20, 23, 29: bỏ đĩa, cam trên 40 quả không đếm được) và bi-ve (m3-times-more-less dùng 0, 2–6, 8, 12, 20, 24, 32, 96: còn 1 viên bi). Cùng cách cắt 5:3; bản 1080 của dia-cam dùng `-q 40`, của bi-ve `-q 45`.
Vẽ lại thêm 18/12: rot-nuoc (m3-measure; còn đúng 1 cốc như phần dữ kiện "một cốc đầy 250 ml") và tinh-the-muoi (c7-valence; NaCl là khối lập phương; bỏ các lọ để không có nhóm 2–4 vật; trong kính lúp là đống khối không đếm được). Cùng cách cắt 5:3, `-q 50`.
