/* ==========================================================================
   Đề ôn cuối học kỳ 1 · Khoa học tự nhiên 6 (Kết nối tri thức, Bài 1–24)
   24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút.
   Nguồn tham khảo: SGK Khoa học tự nhiên 6 — Bộ Kết nối tri thức với cuộc sống
   (NXB Giáo dục Việt Nam, CT GDPT 2018), đối chiếu trực tiếp từ SGK-OCR/k6
   (mục lục trang 006–007, Chương I–VI) và các bài học p6/c6/b6 trong lessons/.
   Khuôn mã theo js/semester-toan6.js và js/semester-math7.js.
   Bản quyền nội dung: 100% câu hỏi song ngữ, 3 bài tự luận và 4 hình SVG
   tự biên soạn mới cho lô LO-40, không sao chép hay chuyển thể từ nguồn bên ngoài.
   ========================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = {
      id: id,
      type: 'mcq',
      kind: kind,
      prompt: { vi: pVi, en: pEn },
      options: options,
      explain: { vi: eVi, en: eEn }
    };
    if (figure) item.figure = figure;
    return item;
  }
  function fig(svg, altVi, altEn) {
    return { svg: svg, alt: { vi: altVi, en: altEn } };
  }

  /* Hình 1 (k6-p1-1): Biển cảnh báo chất dễ cháy (tam giác vàng, biểu tượng ngọn lửa) */
  var figFlammable = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<polygon points="180,22 252,134 108,134" fill="#fde047" stroke="#111827" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M180,54 C194,74 204,88 198,108 C194,118 186,122 180,122 C170,122 162,114 162,102 C162,90 172,82 174,70 C176,78 182,80 180,54 Z" fill="#111827"/>' +
    '<path d="M180,88 C186,96 188,104 184,112 C180,116 174,114 174,106 C174,98 178,94 180,88 Z" fill="#fde047"/>' +
    '<line x1="150" y1="124" x2="210" y2="124" stroke="#111827" stroke-width="3.5"/>' +
    '<text x="180" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">Biển cảnh báo phòng thí nghiệm</text>' +
    '</svg>',
    'Biển cảnh báo hình tam giác nền vàng viền đen, bên trong có hình ngọn lửa màu đen.',
    'A yellow triangular laboratory warning sign with a black border and a black flame icon inside.'
  );

  /* Hình 2 (k6-p1-5): Đoạn thước kẻ đơn vị cm, có vạch chia nửa cm */
  var figRuler = fig(
    '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="148" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<rect x="30" y="34" width="300" height="68" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
    '<line x1="60" y1="34" x2="60" y2="66" stroke="#0f172a" stroke-width="3"/>' +
    '<line x1="100" y1="34" x2="100" y2="54" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="140" y1="34" x2="140" y2="66" stroke="#0f172a" stroke-width="3"/>' +
    '<line x1="180" y1="34" x2="180" y2="54" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="220" y1="34" x2="220" y2="66" stroke="#0f172a" stroke-width="3"/>' +
    '<line x1="260" y1="34" x2="260" y2="54" stroke="#0f172a" stroke-width="2"/>' +
    '<line x1="300" y1="34" x2="300" y2="66" stroke="#0f172a" stroke-width="3"/>' +
    '<text x="60" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">0</text>' +
    '<text x="140" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">1</text>' +
    '<text x="220" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">2</text>' +
    '<text x="300" y="90" text-anchor="middle" font-size="19" font-weight="700" fill="#0f172a">3 cm</text>' +
    '<text x="180" y="136" text-anchor="middle" font-size="18" fill="#334155">Độ chia nhỏ nhất = ?</text>' +
    '</svg>',
    'Đoạn thước kẻ từ 0 đến 3 cm, giữa hai vạch liên tiếp 0 và 1 có một vạch ngắn chia làm hai khoảng bằng nhau.',
    'A ruler from 0 to 3 cm with one midpoint tick dividing each centimetre into two equal intervals.'
  );

  /* Hình 3 (k6-p2-3): Biểu đồ tròn thành phần thể tích không khí sạch */
  var figAirPie = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<circle cx="104" cy="90" r="62" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
    '<path d="M104,90 L104,28 A62,62 0 0,1 164,104 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' +
    '<path d="M104,90 L164,104 A62,62 0 0,1 162,110 Z" fill="#f59e0b"/>' +
    '<text x="82" y="112" text-anchor="middle" font-size="18" font-weight="700" fill="#0f172a">78%</text>' +
    '<text x="136" y="76" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">?</text>' +
    '<rect x="190" y="44" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#334155"/>' +
    '<text x="216" y="60" font-size="18" fill="#0f172a">Nitrogen (78%)</text>' +
    '<rect x="190" y="82" width="18" height="18" rx="3" fill="#2563eb"/>' +
    '<text x="216" y="98" font-size="18" font-weight="700" fill="#1d4ed8">Khí ? (21%)</text>' +
    '<rect x="190" y="120" width="18" height="18" rx="3" fill="#f59e0b"/>' +
    '<text x="216" y="136" font-size="18" fill="#0f172a">Khí khác (1%)</text>' +
    '</svg>',
    'Biểu đồ tròn thành phần không khí: phần xám 78% là nitrogen, phần xanh dương 21% ghi dấu hỏi chấm, phần vàng 1% là khí khác.',
    'Pie chart of clean air: 78% grey nitrogen, 21% blue labelled with a question mark, and 1% yellow other gases.'
  );

  /* Hình 4 (k6-p3-2): Sơ đồ tế bào thực vật với dấu hỏi chỉ vào lục lạp */
  var figPlantCell = fig(
    '<svg viewBox="0 0 360 176" xmlns="http://www.w3.org/2000/svg">' +
    '<rect x="4" y="4" width="352" height="168" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' +
    '<rect x="34" y="26" width="186" height="124" rx="18" fill="#dcfce7" stroke="#15803d" stroke-width="6"/>' +
    '<rect x="44" y="36" width="166" height="104" rx="12" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
    '<ellipse cx="148" cy="96" rx="46" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>' +
    '<circle cx="80" cy="70" r="18" fill="#c084fc" stroke="#7e22ce" stroke-width="2"/>' +
    '<ellipse cx="92" cy="118" rx="16" ry="9" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<ellipse cx="176" cy="54" rx="14" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
    '<line x1="190" y1="54" x2="238" y2="54" stroke="#dc2626" stroke-width="2.5"/>' +
    '<text x="246" y="60" font-size="19" font-weight="700" fill="#dc2626">?</text>' +
    '<text x="246" y="82" font-size="18" font-weight="700" fill="#dc2626">quang hợp</text>' +   /* Claude: tách 2 dòng, bản cũ tràn mép phải */
    '<text x="246" y="106" font-size="18" fill="#0f172a">Tế bào</text>' +
    '<text x="246" y="130" font-size="18" fill="#0f172a">thực vật</text>' +
    '</svg>',
    'Sơ đồ tế bào thực vật có thành tế bào xanh, không bào xanh dương, nhân tím và các bào quan hình bầu dục màu xanh lục được chỉ dấu hỏi kèm ghi chú quang hợp.',
    'Plant cell diagram with a cell wall, blue vacuole, purple nucleus, and green oval organelles pointed to with a question mark for photosynthesis.'
  );

  var groups = [
    /* ══════════════════════════════════════════════════════════════════
       PHẦN 1: MỞ ĐẦU VÀ CÁC PHÉP ĐO (6 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 1 · Mở đầu và các phép đo (Chương I)', en: 'Part 1 · Introduction and measurements (Chapter I)' },
      recap: [
        { vi: 'Độ phóng đại kính hiển vi quang học bằng độ phóng đại vật kính nhân độ phóng đại thị kính.', en: 'Microscope total magnification equals objective magnification times eyepiece magnification.' },
        { vi: 'Độ chia nhỏ nhất (ĐCNN) là độ dài giữa hai vạch chia liên tiếp trên dụng cụ đo.', en: 'The smallest division (precision) is the value between two adjacent scale marks.' },
        { vi: 'Khi đo cần chọn dụng cụ có giới hạn đo và ĐCNN phù hợp, đặt mắt vuông góc vạch chia.', en: 'Pick a tool with suitable range and precision, and read with your eyes perpendicular to the scale.' }
      ],
      items: [
        {
          review: 'p6-intro-safety',
          question: q('k6-p1-1', 'explain',
            'Biển cảnh báo dưới đây trong phòng thực hành dùng để cảnh báo nguy cơ nào?',
            'What hazard does this laboratory warning sign indicate?',
            [
              o('Chất dễ cháy', 'Flammable material', 'Biểu tượng ngọn lửa trên nền tam giác vàng cảnh báo chất dễ cháy.', 'A flame inside a yellow triangle warns of flammable substances.', true),
              o('Chất độc sinh học nguy hiểm', 'Dangerous biological toxin', 'Chất độc sinh học dùng kí hiệu ba vòng cung khuyết, không phải ngọn lửa.', 'Biohazards use the trefoil symbol, not a flame.'),
              o('Chất ăn mòn da và kim loại', 'Corrosive to skin and metal', 'Chất ăn mòn có hình giọt hoá chất nhỏ lên bàn tay và thanh kim loại.', 'Corrosive signs show liquid dripping onto a hand and metal.'),
              o('Nguồn điện áp cao gây giật', 'High-voltage electric shock', 'Cảnh báo điện giật dùng hình tia sét, không phải hình ngọn lửa.', 'Electrical hazards use a lightning bolt, not a flame.')
            ],
            'Kí hiệu ngọn lửa trong tam giác vàng là biển cảnh báo chất dễ cháy.',
            'A flame in a yellow triangle warns of flammable substances.',
            figFlammable)
        },
        {
          review: 'p6-intro-safety',
          question: q('k6-p1-2', 'explain',
            'Trong phòng thực hành, cách làm nào an toàn khi cần nhận biết mùi của một chất lỏng?',
            'In the lab, what is the safe way to smell an unknown liquid?',
            [
              o('Phẩy nhẹ hơi về phía mũi', 'Waft vapour gently to nose', 'Dùng tay phẩy nhẹ hơi hoá chất về phía mũi giúp tránh hít phải khí độc đậm đặc.', 'Wafting keeps you from inhaling concentrated toxic fumes.', true),
              o('Đưa thẳng ống nghiệm sát lỗ mũi hít sâu', 'Hold the tube right under your nose', 'Hít trực tiếp sát miệng ống nghiệm dễ làm bỏng niêm mạc hoặc ngộ độc.', 'Sniffing directly can burn airways or cause poisoning.'),
              o('Đun nóng ống nghiệm trước rồi ghé mũi ngửi', 'Heat the tube first then smell closely', 'Đun nóng làm hơi bay ra mạnh hơn, càng nguy hiểm khi ngửi trực tiếp.', 'Heating releases stronger fumes and increases danger.'),
              o('Nhỏ một giọt lên đầu ngón tay để ngửi gần', 'Put a drop on your finger to smell it', 'Không chạm tay trần vào hoá chất vì có thể gây ăn mòn hoặc nhiễm độc.', 'Never touch lab chemicals with bare skin.')
            ],
            'Khi cần ngửi hoá chất, giữ bình cách xa mặt và dùng tay phẩy nhẹ hơi về phía mũi.',
            'Keep the container away and gently waft the vapour toward your nose.')
        },
        {
          review: 'p6-magnifier-microscope',
          question: q('k6-p1-3', 'explain',
            'Kính lúp cầm tay thích hợp nhất để quan sát đối tượng nào sau đây?',
            'A hand lens (magnifying glass) is best suited for viewing which object?',
            [
              o('Gân lá và thân con kiến nhỏ', 'Leaf veins and a small ant', 'Kính lúp phóng đại khoảng 3 đến 20 lần, rất phù hợp quan sát vật nhỏ như kiến, gân lá.', 'A hand lens magnifies small objects like ants and leaf veins clearly.', true),
              o('Các tế bào vi khuẩn trong giọt nước ao', 'Bacteria cells in a drop of pond water', 'Vi khuẩn quá nhỏ, phải dùng kính hiển vi quang học mới thấy được.', 'Bacteria are far too tiny and need a microscope.'),
              o('Các miệng hố trên bề mặt Mặt Trăng xa', 'Craters on the distant surface of the Moon', 'Quan sát thiên thể ở xa phải dùng kính thiên văn, không phải kính lúp.', 'Distant objects like the Moon require a telescope.'),
              o('Cấu trúc bên trong nhân tế bào thực vật', 'Structures inside a plant cell nucleus', 'Kính lúp không đủ độ phóng đại để nhìn thấy nhân hay bào quan tế bào.', 'A hand lens cannot resolve cell nuclei.')
            ],
            'Kính lúp dùng để quan sát các vật nhỏ như gân lá, côn trùng nhỏ; vật siêu nhỏ cần kính hiển vi.',
            'Hand lenses magnify small items like leaf veins and ants; microscopic cells need a microscope.')
        },
        {
          review: 'p6-magnifier-microscope',
          question: q('k6-p1-4', 'compute',
            'Một kính hiển vi quang học có thị kính ghi 10× và vật kính đang dùng ghi 40×. Độ phóng đại của kính là bao nhiêu?',
            'A light microscope has a 10× eyepiece and a 40× objective lens. What is the total magnification?',
            [
              o('400 lần', '400 times', 'Độ phóng đại bằng thị kính nhân vật kính: 10 × 40 = 400 lần.', 'Total magnification is eyepiece × objective = 10 × 40 = 400 times.', true),
              o('50 lần', '50 times', 'Con cộng 10 + 40 = 50; đúng ra phải nhân hai số phóng đại với nhau.', 'You added 10 + 40 instead of multiplying them.'),
              o('30 lần', '30 times', 'Con trừ 40 − 10 = 30 là sai công thức tính độ phóng đại.', 'Subtracting 40 − 10 is incorrect; multiply the two values.'),
              o('4 lần', '4 times', 'Con chia 40 : 10 = 4; hai thấu kính phóng đại nối tiếp nhau nên phải nhân.', 'Dividing 40 / 10 is wrong; the two lenses multiply magnification.')
            ],
            'Độ phóng đại của kính hiển vi quang học bằng 10 × 40 = 400 lần.',
            'Total magnification = 10 × 40 = 400 times.')
        },
        {
          review: 'p6-measuring',
          question: q('k6-p1-5', 'compute',
            'Quan sát đoạn thước kẻ dưới đây (đơn vị cm). Độ chia nhỏ nhất (ĐCNN) của thước là bao nhiêu?',
            'Look at the ruler below (in cm). What is its smallest division?',
            [
              o('0,5 cm', '0.5 cm', 'Giữa 0 và 1 cm được chia thành 2 khoảng đều nhau nên mỗi khoảng là 0,5 cm.', 'Between 0 and 1 cm there are 2 equal spaces, so each is 0.5 cm.', true),
              o('1 cm', '1 cm', '1 cm là khoảng cách giữa hai vạch dài đánh số; ở giữa còn một vạch chia nữa.', '1 cm is between numbered marks, but there is a midpoint tick.'),
              o('0,1 cm', '0.1 cm', 'Nếu ĐCNN là 0,1 cm thì giữa 0 và 1 cm phải có 10 khoảng chia bằng nhau.', '0.1 cm would require 10 equal intervals between 0 and 1 cm.'),
              o('3 cm', '3 cm', '3 cm là đoạn thước hiển thị trên hình, không phải độ chia nhỏ nhất.', '3 cm is the length shown, not the smallest division.')
            ],
            'Khoảng từ 0 cm đến 1 cm gồm 2 khoảng chia nhỏ bằng nhau, nên ĐCNN = 1 : 2 = 0,5 cm.',
            '1 cm is split into 2 equal divisions, so the smallest division is 0.5 cm.',
            figRuler)
        },
        {
          review: 'p6-measuring',
          question: q('k6-p1-6', 'find-error',
            'Khi đo nhiệt độ cốc nước ấm bằng nhiệt kế rượu, bạn Lan nhấc nhiệt kế ra khỏi nước rồi mới đọc số đo. Bạn Lan sai ở điểm nào?',
            'While measuring warm water with an alcohol thermometer, Lan lifts it out of the water before reading it. What is her mistake?',
            [
              o('Nhấc ra làm số đo bị tụt', 'Lifting it lets reading drop', 'Phải để bầu nhiệt kế ngập trong nước và đặt mắt ngang mực chất lỏng mới đọc chính xác.', 'Keep the bulb submerged and read at eye level so the temperature does not change.', true),
              o('Không được dùng nhiệt kế rượu để đo nước', 'Alcohol thermometers cannot measure water', 'Nhiệt kế rượu đo được nhiệt độ nước ấm thông thường, miễn không vượt giới hạn đo.', 'Alcohol thermometers measure warm water fine within their range.'),
              o('Phải vẩy thật mạnh nhiệt kế rượu trước khi đo', 'Must shake the alcohol thermometer hard first', 'Chỉ nhiệt kế y tế thuỷ ngân mới cần vẩy về dưới 35 °C trước khi đo.', 'Only clinical mercury thermometers need shaking down.'),
              o('Bạn Lan làm đúng vì đọc ngoài nước rõ hơn', 'Lan did right since reading outside is clearer', 'Khi nhấc ra không khí lạnh hơn, cột rượu co lại ngay khiến số đo sai lệch.', 'Outside air cools the bulb immediately, giving a wrong reading.')
            ],
            'Với nhiệt kế rượu, phải giữ bầu nhiệt kế trong nước và nhìn ngang mực chất lỏng khi đọc.',
            'Keep the alcohol thermometer bulb in the water and read at eye level.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 2: CHẤT, VẬT LIỆU, NHIÊN LIỆU VÀ TÁCH CHẤT (9 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 2 · Chất, vật liệu, nhiên liệu và tách chất (Chương II–IV)', en: 'Part 2 · Matter, materials, fuels, and separation (Chapters II–IV)' },
      recap: [
        { vi: 'Không khí sạch gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác.', en: 'Clean air is about 78% nitrogen, 21% oxygen, and 1% other gases.' },
        { vi: 'Dung dịch là hỗn hợp đồng nhất; huyền phù có hạt rắn lơ lửng; nhũ tương có giọt lỏng lơ lửng.', en: 'A solution is uniform; a suspension has floating solid bits; an emulsion has floating liquid droplets.' },
        { vi: 'Tách chất: lọc (rắn không tan trong lỏng), cô cạn (rắn tan chịu nhiệt), chiết (hai chất lỏng không tan).', en: 'Separation: filtration (insoluble solid), evaporation (soluble solid), decanting funnel (immiscible liquids).' }
      ],
      items: [
        {
          review: 'c6-states',
          question: q('k6-p2-1', 'real-world',
            'Khi phơi quần áo ướt ngoài trời nắng gió ở Đà Nẵng, nước chuyển từ thể lỏng sang thể hơi. Quá trình này gọi là gì?',
            'When wet clothes dry in sunny, windy Da Nang, liquid water turns into vapour. What is this process called?',
            [
              o('Sự bay hơi', 'Evaporation', 'Chuyển từ thể lỏng sang thể hơi trên mặt thoáng chất lỏng là sự bay hơi.', 'Liquid turning into vapour at the surface is evaporation.', true),
              o('Sự ngưng tụ hơi nước', 'Condensation of water vapour', 'Ngưng tụ là ngược lại: từ thể hơi chuyển sang thể lỏng.', 'Condensation is the reverse: vapour turning into liquid.'),
              o('Sự nóng chảy của chất rắn', 'Melting of a solid material', 'Nóng chảy là từ thể rắn chuyển sang thể lỏng, như đá tan.', 'Melting is solid turning into liquid.'),
              o('Sự đông đặc của chất lỏng', 'Freezing of a liquid state', 'Đông đặc là từ thể lỏng chuyển sang thể rắn khi làm lạnh.', 'Freezing is liquid turning into solid.')
            ],
            'Nước lỏng chuyển thành hơi nước trong không khí gọi là sự bay hơi.',
            'Liquid water changing into vapour is called evaporation.')
        },
        {
          review: 'c6-states',
          question: q('k6-p2-2', 'explain',
            'Hiện tượng nào dưới đây thể hiện tính chất hoá học của chất (có tạo ra chất mới)?',
            'Which phenomenon shows a chemical property (forming a new substance)?',
            [
              o('Đốt than củi thành khí và tro', 'Burning charcoal to gas and ash', 'Khi cháy, than biến đổi thành khí carbon dioxide và tro — đây là chất mới.', 'Burning turns charcoal into carbon dioxide and ash, which are new substances.', true),
              o('Hòa tan đường trắng vào cốc nước lọc', 'Dissolving white sugar in clear water', 'Đường chỉ phân tán nhỏ trong nước, vẫn là đường (tính chất vật lí).', 'Dissolving sugar only mixes it; no new substance forms.'),
              o('Đun nóng làm bơ cứng chảy lỏng ra', 'Heating solid butter until it melts', 'Bơ chỉ đổi từ thể rắn sang thể lỏng, không tạo ra chất mới.', 'Melting only changes physical state, not chemical identity.'),
              o('Cắt tờ giấy trắng thành nhiều mảnh nhỏ', 'Cutting white paper into small pieces', 'Giấy chỉ thay đổi hình dạng, bản chất vẫn là giấy.', 'Cutting changes shape only; it is still paper.')
            ],
            'Tính chất hoá học gắn với sự tạo thành chất mới, như than cháy tạo khí và tro.',
            'Chemical properties involve forming new substances, as when charcoal burns.')
        },
        {
          review: 'c6-oxygen-air',
          question: q('k6-p2-3', 'explain',
            'Quan sát biểu đồ thành phần thể tích không khí sạch. Phần màu xanh dương chiếm khoảng 21% là khí nào?',
            'Look at the clean air pie chart. Which gas makes up the blue 21% slice?',
            [
              o('Khí oxygen', 'Oxygen gas', 'Không khí gồm khoảng 78% nitrogen, 21% oxygen và 1% khí khác.', 'Clean air contains about 78% nitrogen, 21% oxygen, and 1% other gases.', true),
              o('Khí carbon dioxide', 'Carbon dioxide gas', 'Carbon dioxide chỉ nằm trong nhóm 1% khí khác của không khí.', 'Carbon dioxide is part of the 1% other gases.'),
              o('Hơi nước trong không khí', 'Water vapour in the air', 'Hơi nước chỉ chiếm một phần nhỏ trong nhóm 1% khí khác.', 'Water vapour is only a small part of the remaining 1%.'),
              o('Khí hydrogen tinh khiết', 'Pure hydrogen gas', 'Hydrogen hầu như không có trong thành phần chính của không khí.', 'Hydrogen is not a major component of clean air.')
            ],
            'Trong không khí sạch, khí oxygen chiếm khoảng 21% thể tích.',
            'Oxygen makes up about 21% of clean air by volume.',
            figAirPie)
        },
        {
          review: 'c6-materials',
          question: q('k6-p2-4', 'real-world',
            'Dây điện gia đình có lõi bằng đồng và vỏ bọc bên ngoài bằng nhựa. Vỏ nhựa được chọn chủ yếu nhờ tính chất nào?',
            'Household electric wires have copper cores wrapped in plastic. Why is plastic chosen for the outer sheath?',
            [
              o('Cách điện, dẻo và nhẹ', 'Insulating, flexible, light', 'Nhựa không dẫn điện, dẻo, nhẹ nên bảo vệ người dùng khỏi bị điện giật.', 'Plastic does not conduct electricity and is flexible and light.', true),
              o('Dẫn điện tốt và có ánh kim đẹp', 'Good conductor with bright lustre', 'Dẫn điện tốt và có ánh kim là tính chất của lõi đồng, không phải vỏ nhựa.', 'Conductivity and lustre belong to copper, not plastic.'),
              o('Cứng, trong suốt nhưng dễ vỡ vụn', 'Hard, clear, yet easily shattered', 'Đó là tính chất của thuỷ tinh; dây điện cần vật liệu dẻo khó vỡ.', 'Hard and brittle describes glass, not wire insulation.'),
              o('Dẫn nhiệt nhanh để tỏa nóng tốt', 'Conducts heat quickly to cool down', 'Nhựa dẫn nhiệt kém; vai trò chính của nó là cách điện an toàn.', 'Plastic conducts heat poorly; its main role is electrical insulation.')
            ],
            'Nhựa cách điện, dẻo, nhẹ và không bị ăn mòn nên dùng làm vỏ bọc dây điện.',
            'Plastic is an electrical insulator, flexible, and light, making it safe for wire coating.')
        },
        {
          review: 'c6-fuels-food',
          question: q('k6-p2-5', 'explain',
            'Nhóm thực phẩm nào sau đây cung cấp nhiều chất đạm (protein) nhất cho cơ thể?',
            'Which food group below provides the most protein for the body?',
            [
              o('Thịt, cá, trứng và đậu phụ', 'Meat, fish, eggs, and tofu', 'Thịt, cá, trứng, sữa và các loại đậu là nguồn thực phẩm giàu protein.', 'Meat, fish, eggs, and tofu are rich sources of protein.', true),
              o('Gạo tẻ, khoai lang và bánh mì', 'White rice, sweet potato, bread', 'Gạo, khoai, bánh mì giàu chất bột đường (carbohydrate) hơn là chất đạm.', 'Rice, sweet potatoes, and bread are rich in carbohydrates.'),
              o('Dầu thực vật và mỡ động vật', 'Vegetable oil and animal fat', 'Dầu ăn và mỡ là nguồn cung cấp chất béo (lipid), không phải chất đạm.', 'Oils and fats mainly supply lipids, not protein.'),
              o('Rau muống, cải xanh và dưa hấu', 'Water spinach, greens, watermelon', 'Rau quả tươi giàu vitamin, chất khoáng và chất xơ.', 'Fresh greens and fruit supply vitamins, minerals, and fibre.')
            ],
            'Thịt, cá, trứng và đậu phụ thuộc nhóm thực phẩm giàu chất đạm (protein).',
            'Meat, fish, eggs, and tofu are rich in protein.')
        },
        {
          review: 'c6-mixtures',
          question: q('k6-p2-6', 'real-world',
            'Nước sông Hồng mùa lũ có màu đỏ đục do nhiều hạt đất phù sa nhỏ lơ lửng không tan. Hỗn hợp này thuộc loại nào?',
            'Flood-season Red River water looks muddy because tiny insoluble silt bits float in it. What mixture is this?',
            [
              o('Huyền phù', 'Suspension', 'Huyền phù là hỗn hợp không đồng nhất gồm các hạt chất rắn lơ lửng trong chất lỏng.', 'A suspension has insoluble solid particles floating in a liquid.', true),
              o('Dung dịch đồng nhất', 'Uniform solution', 'Dung dịch phải trong suốt, chất tan phân tán đều và không lắng xuống.', 'A solution is clear and uniform with dissolved solute.'),
              o('Nhũ tương lỏng', 'Liquid emulsion', 'Nhũ tương gồm hai chất lỏng không tan trộn vào nhau, còn phù sa là chất rắn.', 'An emulsion mixes two insoluble liquids; silt is solid.'),
              o('Chất tinh khiết', 'Pure substance', 'Nước sông lẫn đất phù sa là hỗn hợp nhiều chất, không phải chất tinh khiết.', 'Muddy river water is a mixture, not a pure substance.')
            ],
            'Hạt đất phù sa rắn không tan lơ lửng trong nước tạo thành huyền phù.',
            'Insoluble solid silt particles suspended in water form a suspension.')
        },
        {
          review: 'c6-mixtures',
          question: q('k6-p2-7', 'explain',
            'Khi lắc mạnh dầu ăn với nước lọc, các giọt dầu nhỏ phân tán lơ lửng trong nước tạo thành hỗn hợp nào?',
            'When cooking oil is shaken hard with water, tiny oil droplets float throughout the water. What mixture forms?',
            [
              o('Nhũ tương', 'Emulsion', 'Nhũ tương là hỗn hợp không đồng nhất gồm một hay nhiều chất lỏng phân tán trong chất lỏng khác mà không tan.', 'An emulsion has droplets of one insoluble liquid dispersed in another.', true),
              o('Dung dịch trong suốt', 'Clear solution', 'Dầu ăn không tan trong nước nên không thể tạo thành dung dịch đồng nhất.', 'Oil does not dissolve in water, so it is not a solution.'),
              o('Huyền phù chất rắn', 'Solid suspension', 'Huyền phù chứa hạt rắn không tan, còn dầu ăn là chất lỏng.', 'A suspension contains solid particles, whereas oil is liquid.'),
              o('Hỗn hợp chất khí', 'Gas mixture', 'Cả dầu ăn và nước đều ở thể lỏng ở nhiệt độ thường.', 'Both oil and water are liquids at room temperature.')
            ],
            'Hai chất lỏng không tan vào nhau phân tán thành giọt nhỏ tạo nên nhũ tương.',
            'Two immiscible liquids dispersed as droplets form an emulsion.')
        },
        {
          review: 'c6-separation',
          question: q('k6-p2-8', 'real-world',
            'Diêm dân ở Sa Huỳnh (Quảng Ngãi) dẫn nước biển vào ruộng rồi phơi nắng để nước bay hơi hết, thu lấy muối ăn. Đây là phương pháp tách chất nào?',
            'Salt farmers in Sa Huynh (Quang Ngai) evaporate seawater in sunny pans to collect salt. Which separation method is this?',
            [
              o('Cô cạn', 'Evaporation', 'Cô cạn dùng để tách chất rắn tan (như muối ăn) không hoá hơi khỏi dung dịch lỏng.', 'Evaporation separates a dissolved solid like salt from a liquid solution.', true),
              o('Lọc qua giấy lọc', 'Filtration with paper', 'Muối ăn tan hoàn toàn trong nước nên chui qua lỗ giấy lọc, không lọc được.', 'Dissolved salt passes right through filter paper.'),
              o('Chiết bằng phễu chiết', 'Using a separating funnel', 'Phễu chiết chỉ dùng để tách hai chất lỏng không tan vào nhau như dầu và nước.', 'Separating funnels only separate two immiscible liquids.'),
              o('Dùng nam châm hút', 'Magnetic separation', 'Muối ăn không bị nam châm hút nên không thể tách bằng nam châm.', 'Salt is not magnetic.')
            ],
            'Phơi nước biển để nước bay hơi và thu lại muối rắn là phương pháp cô cạn.',
            'Evaporating seawater to leave solid salt behind is evaporation.')
        },
        {
          review: 'c6-separation',
          question: q('k6-p2-9', 'find-error',
            'Bạn Nam đổ nước đường qua phễu có giấy lọc với hi vọng giữ lại hạt đường trên giấy lọc. Vì sao cách làm của bạn Nam sai?',
            'Nam pours sugar water through filter paper hoping to catch the sugar on the paper. Why does this fail?',
            [
              o('Đường tan hết nên chui qua giấy lọc', 'Dissolved sugar passes through filter', 'Giấy lọc chỉ giữ được chất rắn không tan; đường đã tan hoàn toàn nên chảy xuống cùng nước.', 'Filter paper only traps insoluble solids; dissolved sugar flows right through.', true),
              o('Giấy lọc bị đường làm rách ngay lập tức', 'Sugar tears the filter paper right away', 'Đường không ăn mòn hay làm rách giấy lọc; vấn đề là hạt đường tan quá nhỏ.', 'Sugar does not tear paper; dissolved particles are simply too tiny.'),
              o('Nước đường quá đặc không chảy xuống cốc', 'Sugar water is too thick to flow down', 'Nước đường loãng vẫn chảy qua giấy lọc bình thường, kéo theo cả đường.', 'Sugar water flows through filter paper easily, carrying the sugar with it.'),
              o('Phải dùng phễu chiết mới tách được đường', 'Must use a separating funnel for sugar', 'Phễu chiết dùng cho hai chất lỏng không tan; nước đường là dung dịch đồng nhất.', 'Separating funnels are for immiscible liquids, not uniform solutions.')
            ],
            'Lọc chỉ tách chất rắn không tan khỏi chất lỏng; đường đã tan hoàn toàn nên không bị giữ lại.',
            'Filtration only removes insoluble solids; dissolved sugar passes through the filter.')
        }
      ]
    },

    /* ══════════════════════════════════════════════════════════════════
       PHẦN 3: TẾ BÀO VÀ CƠ THỂ SINH VẬT (9 câu)
       ══════════════════════════════════════════════════════════════════ */
    {
      title: { vi: 'Phần 3 · Tế bào và cơ thể sinh vật (Chương V–VI)', en: 'Part 3 · Cells and living organisms (Chapters V–VI)' },
      recap: [
        { vi: 'Mọi tế bào đều có màng tế bào, tế bào chất và nhân (hoặc vùng nhân); tế bào thực vật có thêm thành tế bào, lục lạp, không bào lớn.', en: 'All cells have a membrane, cytoplasm, and nucleus/nucleoid; plant cells add a cell wall, chloroplasts, and large vacuole.' },
        { vi: 'Từ 1 tế bào sau n lần sinh sản liên tiếp tạo thành 2ⁿ tế bào con.', en: 'One cell dividing n times in a row produces 2ⁿ daughter cells.' },
        { vi: 'Năm cấp độ tổ chức cơ thể đa bào: tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', en: 'Five levels in multicellular organisms: cell → tissue → organ → organ system → organism.' }
      ],
      items: [
        {
          review: 'b6-cells',
          question: q('k6-p3-1', 'explain',
            'Mọi tế bào (cả tế bào nhân sơ và tế bào nhân thực) đều có ba thành phần chính nào?',
            'Which three main parts are present in every cell (both prokaryotic and eukaryotic)?',
            [
              o('Màng tế bào, tế bào chất, nhân/vùng nhân', 'Cell membrane, cytoplasm, nucleus/nucleoid', 'Ba thành phần cơ bản này bảo vệ tế bào, diễn ra hoạt động sống và điều khiển tế bào.', 'These three parts protect the cell, run life activities, and control it.', true),
              o('Thành tế bào, lục lạp và không bào lớn', 'Cell wall, chloroplast, and large vacuole', 'Ba thành phần này chỉ đặc trưng cho tế bào thực vật, không có ở tế bào động vật.', 'Those three belong to plant cells, not animal cells.'),
              o('Màng tế bào, lục lạp và nhân hoàn chỉnh', 'Cell membrane, chloroplast, true nucleus', 'Tế bào động vật và vi khuẩn không có lục lạp; vi khuẩn cũng chưa có nhân hoàn chỉnh.', 'Animal cells and bacteria lack chloroplasts; bacteria lack a true nucleus.'),
              o('Thành tế bào, tế bào chất và ti thể lớn', 'Cell wall, cytoplasm, large mitochondria', 'Tế bào động vật không có thành tế bào và vi khuẩn không có ti thể.', 'Animal cells have no cell wall, and bacteria have no mitochondria.')
            ],
            'Cấu tạo cơ bản của mọi tế bào gồm: màng tế bào, tế bào chất và nhân (hoặc vùng nhân).',
            'Every cell has a cell membrane, cytoplasm, and a nucleus or nucleoid.')
        },
        {
          review: 'b6-cells',
          question: q('k6-p3-2', 'explain',
            'Quan sát sơ đồ tế bào thực vật dưới đây. Bào quan màu xanh lục thực hiện chức năng quang hợp (dấu ?) tên là gì?',
            'Look at the plant cell diagram. What is the green organelle marked ? that carries out photosynthesis?',
            [
              o('Lục lạp', 'Chloroplast', 'Lục lạp chứa sắc tố diệp lục giúp tế bào thực vật hấp thụ ánh sáng để quang hợp.', 'Chloroplasts contain chlorophyll to absorb light for photosynthesis.', true),
              o('Không bào trung tâm', 'Central vacuole', 'Không bào là túi lớn màu xanh dương chứa dịch tế bào, không trực tiếp quang hợp.', 'The vacuole is the large blue sac storing cell sap.'),
              o('Nhân tế bào', 'Cell nucleus', 'Nhân là khối tròn màu tím điều khiển mọi hoạt động sống của tế bào.', 'The purple sphere is the nucleus that controls cell activities.'),
              o('Thành tế bào', 'Cell wall', 'Thành tế bào là lớp vỏ cứng bao bọc ngoài cùng quy định hình dạng tế bào.', 'The cell wall is the rigid outer layer giving shape.')
            ],
            'Lục lạp là bào quan chứa sắc tố diệp lục giúp thực vật quang hợp.',
            'Chloroplasts hold chlorophyll and carry out photosynthesis in plant cells.',
            figPlantCell)
        },
        {
          review: 'b6-cells',
          question: q('k6-p3-3', 'explain',
            'Điểm khác biệt cơ bản giữa tế bào nhân sơ (như vi khuẩn) và tế bào nhân thực là gì?',
            'What is the key difference between prokaryotic cells (like bacteria) and eukaryotic cells?',
            [
              o('Chưa có màng nhân bao bọc', 'No nuclear membrane', 'Tế bào nhân sơ chỉ có vùng nhân chứa vật chất di truyền, chưa có màng nhân bao bọc.', 'Prokaryotic cells have a nucleoid without a surrounding nuclear membrane.', true),
              o('Không có màng tế bào bên ngoài', 'No outer cell membrane at all', 'Mọi tế bào kể cả vi khuẩn đều có màng tế bào bảo vệ.', 'All cells, including bacteria, have a cell membrane.'),
              o('Không có tế bào chất bên trong', 'No cytoplasm inside the cell', 'Cả tế bào nhân sơ và nhân thực đều có tế bào chất.', 'Both prokaryotic and eukaryotic cells have cytoplasm.'),
              o('Kích thước lớn gấp nhiều lần tế bào động vật', 'Much larger than animal cells', 'Ngược lại, tế bào nhân sơ thường nhỏ hơn nhiều so với tế bào nhân thực.', 'Prokaryotic cells are usually much smaller than eukaryotic cells.')
            ],
            'Tế bào nhân sơ chưa có màng nhân bao bọc vật chất di truyền (chỉ có vùng nhân).',
            'Prokaryotic cells lack a nuclear membrane around their genetic material.')
        },
        {
          review: 'b6-cell-division',
          question: q('k6-p3-4', 'compute',
            'Một tế bào thực vật sinh sản (phân chia) liên tiếp 3 lần sẽ tạo ra tất cả bao nhiêu tế bào con?',
            'One plant cell divides 3 times in a row. How many daughter cells are formed in total?',
            [
              o('8 tế bào', '8 cells', 'Sau 3 lần phân chia liên tiếp, số tế bào con là 2³ = 2 × 2 × 2 = 8 tế bào.', 'After 3 divisions, there are 2³ = 8 daughter cells.', true),
              o('6 tế bào', '6 cells', 'Con nhân nhầm 2 × 3 = 6; mỗi lần chia số tế bào tăng gấp đôi (2 → 4 → 8).', 'You computed 2 × 3 = 6; the count doubles each time (2 → 4 → 8).'),
              o('4 tế bào', '4 cells', '4 tế bào là kết quả sau 2 lần phân chia (2² = 4), chưa đủ 3 lần.', '4 cells is after 2 divisions (2²), not 3.'),
              o('9 tế bào', '9 cells', 'Con tính nhầm 3² = 9; công thức đúng là 2ⁿ với n = 3 nên bằng 8.', 'The formula is 2ⁿ, not n², so 2³ = 8.')
            ],
            'Số tế bào tạo thành sau 3 lần phân chia là 2³ = 8 tế bào.',
            'After 3 consecutive divisions, 2³ = 8 cells are produced.')
        },
        {
          review: 'b6-cell-division',
          question: q('k6-p3-5', 'explain',
            'Sự lớn lên và sinh sản (phân chia) của tế bào có ý nghĩa gì đối với cơ thể đa bào?',
            'What is the role of cell growth and cell division in a multicellular organism?',
            [
              o('Giúp cơ thể lớn lên và thay tế bào cũ', 'Enables growth and replaces old cells', 'Tế bào lớn lên và phân chia làm tăng số lượng, giúp cơ thể sinh trưởng và thay thế tế bào già, chết.', 'Cell growth and division let organisms grow and replace dead or damaged cells.', true),
              o('Giúp tế bào tự quang hợp không cần ánh sáng', 'Lets cells photosynthesise without light', 'Quang hợp là chức năng của lục lạp khi có ánh sáng, không phải do phân chia tế bào.', 'Photosynthesis requires chloroplasts and light, not cell division.'),
              o('Biến cơ thể đa bào thành cơ thể đơn bào', 'Turns multicellular into unicellular life', 'Phân chia làm tăng số lượng tế bào, không làm giảm thành 1 tế bào.', 'Division increases cell number rather than reducing it to one.'),
              o('Chỉ xảy ra khi cơ thể ngừng phát triển', 'Only happens after growth has stopped', 'Quá trình phân chia diễn ra mạnh nhất khi cơ thể đang lớn lên và vẫn tiếp tục thay thế tế bào cũ.', 'Division is most active during growth and continues for repair.')
            ],
            'Sự lớn lên và phân chia tế bào giúp cơ thể đa bào lớn lên và thay thế các tế bào già, chết hoặc bị tổn thương.',
            'Cell growth and division drive organism growth and replace worn-out or damaged cells.')
        },
        {
          review: 'b6-lab-cells',
          question: q('k6-p3-6', 'real-world',
            'Khi làm tiêu bản quan sát tế bào biểu bì vảy hành dưới kính hiển vi, vì sao cần nhỏ một giọt nước lên lam kính trước khi đậy lamen?',
            'When preparing an onion-skin slide for a microscope, why add a drop of water before placing the coverslip?',
            [
              o('Giữ mẫu phẳng, ẩm và ít bọt khí', 'Keeps sample flat, moist, clear', 'Giọt nước giúp tế bào không bị khô co, bám phẳng lên lam kính và hạn chế bọt khí che ảnh.', 'Water keeps cells moist and flat while reducing air bubbles.', true),
              o('Để hòa tan hoàn toàn tế bào vảy hành', 'To dissolve the onion cells completely', 'Nước không hòa tan tế bào vảy hành; mục đích là giữ nguyên hình dạng để quan sát.', 'Water preserves cell shape rather than dissolving it.'),
              o('Để tăng độ phóng đại của vật kính lên gấp đôi', 'To double the objective lens magnification', 'Độ phóng đại phụ thuộc vào thị kính và vật kính, không do giọt nước.', 'Magnification depends on the lenses, not the water drop.'),
              o('Để làm lớp biểu bì tự đổi sang màu xanh lục', 'To turn the onion skin bright green', 'Nước trong suốt không nhuộm màu; muốn nhuộm màu cần dùng dung dịch iodine loãng.', 'Plain water does not stain cells; iodine solution is used for staining.')
            ],
            'Nhỏ giọt nước giúp giữ ẩm cho tế bào tươi, trải phẳng mẫu vật và giảm bọt khí khi đậy lamen.',
            'A drop of water keeps cells fresh, flattens the tissue, and minimises air bubbles.')
        },
        {
          review: 'b6-organisms',
          question: q('k6-p3-7', 'explain',
            'Sinh vật nào dưới đây là cơ thể đơn bào (cơ thể chỉ cấu tạo từ một tế bào)?',
            'Which organism below is unicellular (made of just a single cell)?',
            [
              o('Trùng roi xanh', 'Euglena', 'Trùng roi xanh chỉ gồm một tế bào duy nhất nhưng thực hiện đầy đủ các quá trình sống.', 'Euglena consists of a single cell that performs all life processes.', true),
              o('Cây lúa nước', 'Rice plant', 'Cây lúa cấu tạo từ hàng triệu tế bào tạo thành mô, cơ quan (rễ, thân, lá).', 'A rice plant is multicellular with roots, stems, and leaves.'),
              o('Con giun đất', 'Earthworm', 'Giun đất là động vật đa bào có nhiều cơ quan và hệ cơ quan.', 'An earthworm is a multicellular animal.'),
              o('Nấm rơm ăn được', 'Straw mushroom', 'Nấm rơm là sinh vật đa bào (khác với nấm men đơn bào).', 'Straw mushrooms are multicellular fungi.')
            ],
            'Trùng roi xanh là sinh vật đơn bào; cây lúa, giun đất và nấm rơm đều là sinh vật đa bào.',
            'Euglena is unicellular; rice plants, earthworms, and straw mushrooms are multicellular.')
        },
        {
          review: 'b6-organisms',
          question: q('k6-p3-8', 'explain',
            'Thứ tự đúng các cấp độ tổ chức của cơ thể đa bào từ nhỏ đến lớn là gì?',
            'What is the correct order of organization levels in a multicellular organism from smallest to largest?',
            [
              o('Tế bào → mô → cơ quan → hệ cơ quan → cơ thể', 'Cell → tissue → organ → system → organism', 'Nhiều tế bào cùng chức năng tạo mô; nhiều mô tạo cơ quan; nhiều cơ quan tạo hệ cơ quan và cơ thể.', 'Cells form tissues, tissues form organs, organs form systems, and systems form an organism.', true),
              o('Mô → tế bào → cơ quan → hệ cơ quan → cơ thể', 'Tissue → cell → organ → system → organism', 'Tế bào là đơn vị nhỏ nhất nên phải đứng trước mô con nhé.', 'Cells are smaller than tissues and must come first.'),
              o('Tế bào → cơ quan → mô → hệ cơ quan → cơ thể', 'Cell → organ → tissue → system → organism', 'Mô được tạo từ tế bào rồi mới kết hợp tạo nên cơ quan.', 'Tissues come before organs, not after them.'),
              o('Tế bào → mô → hệ cơ quan → cơ quan → cơ thể', 'Cell → tissue → system → organ → organism', 'Nhiều cơ quan mới hợp thành một hệ cơ quan, nên cơ quan đứng trước.', 'Organs combine to form organ systems, so organ comes first.')
            ],
            'Các cấp độ tổ chức cơ thể đa bào từ nhỏ đến lớn: tế bào → mô → cơ quan → hệ cơ quan → cơ thể.',
            'From smallest to largest: cell → tissue → organ → organ system → organism.')
        },
        {
          review: 'b6-organisms',
          question: q('k6-p3-9', 'real-world',
            'Chiếc lá lúa trên cánh đồng đồng bằng sông Cửu Long gồm nhiều loại mô (mô biểu bì, mô mềm, mô dẫn) cùng thực hiện quang hợp. Lá lúa thuộc cấp độ tổ chức nào?',
            'A rice leaf in the Mekong Delta contains several tissues working together for photosynthesis. Which level of organization is it?',
            [
              o('Cơ quan', 'Organ', 'Cơ quan là tập hợp nhiều mô cùng phối hợp thực hiện một chức năng nhất định (như lá cây).', 'An organ is made of different tissues working together for a function.', true),
              o('Tế bào đơn lẻ', 'Single cell', 'Một chiếc lá chứa rất nhiều tế bào thuộc nhiều loại mô khác nhau.', 'A leaf contains millions of cells across multiple tissues.'),
              o('Một loại mô', 'A single tissue', 'Đề nêu rõ lá gồm nhiều loại mô khác nhau nên cấp độ cao hơn mô.', 'Multiple different tissues together form an organ, not one tissue.'),
              o('Cả cơ thể sống', 'Whole organism', 'Cả cây lúa (gồm rễ, thân, lá, hoa, hạt) mới là cấp độ cơ thể.', 'The entire rice plant is the organism level.')
            ],
            'Lá cây được cấu tạo từ nhiều loại mô khác nhau cùng thực hiện chức năng quang hợp nên là cấp độ cơ quan.',
            'Because a leaf combines multiple tissues for photosynthesis, it is at the organ level.')
        }
      ]
    }
  ];

  var written = [
    {
      id: 'w1',
      prompt: {
        vi: '**Bài 1** (1 điểm). Một thước thẳng học sinh có giới hạn đo (GHĐ) 30 cm và độ chia nhỏ nhất (ĐCNN) 1 mm.\na) Đổi các số đo sau: 1,45 m sang cm và mm; 250 g sang kg.\nb) Nêu 2 lưu ý quan trọng khi đặt thước và đặt mắt để giảm sai số lúc đo chiều dài cuốn vở.',
        en: '**Problem 1** (1 pt). A student ruler has a range of 30 cm and smallest division of 1 mm.\na) Convert: 1.45 m to cm and mm; 250 g to kg.\nb) State 2 key rules for placing the ruler and your eye to reduce measurement error when measuring a notebook.'
      },
      solution: {
        vi: '• a) 1,45 m = **145 cm** = **1 450 mm** (0,25 điểm); 250 g = **0,25 kg** (0,25 điểm)\n' +
            '• b) Hai lưu ý giảm sai số: (1) Đặt thước dọc theo chiều dài cuốn vở, một đầu vở ngang đúng vạch 0 của thước (0,25 điểm); (2) Đặt mắt nhìn vuông góc với cạnh thước tại đầu kia của cuốn vở và đọc theo vạch chia gần nhất (0,25 điểm)',
        en: '• a) 1.45 m = **145 cm** = **1,450 mm** (0.25 pts); 250 g = **0.25 kg** (0.25 pts)\n' +
            '• b) Two rules: (1) Align the ruler along the notebook with one end exactly at 0 (0.25 pts); (2) Position your eye perpendicular to the scale at the other end and read the nearest mark (0.25 pts)'
      }
    },
    {
      id: 'w2',
      prompt: {
        vi: '**Bài 2** (1 điểm). Ở vùng ven biển miền Trung, nước biển lấy vào bị lẫn nhiều hạt cát mịn tạo thành hỗn hợp gồm nước, muối ăn và cát. Hãy trình bày 2 bước để tách riêng cát và muối ăn ra khỏi hỗn hợp, đồng thời giải thích vì sao chọn mỗi phương pháp đó.',
        en: '**Problem 2** (1 pt). Coastal seawater gets mixed with fine sand, forming a mixture of water, table salt, and sand. Describe 2 steps to separate the sand and salt, explaining why each method works.'
      },
      solution: {
        vi: '• Bước 1 — **Lọc**: đổ hỗn hợp qua phễu có giấy lọc (hoặc vải lọc sạch). Vì cát là chất rắn không tan trong nước nên bị giữ lại trên giấy lọc, còn nước muối chảy xuống bình hứng (0,5 điểm)\n' +
            '• Bước 2 — **Cô cạn**: đun nóng (hoặc phơi nắng) phần nước muối vừa lọc cho nước bay hơi hết. Vì muối ăn tan trong nước và không bay hơi theo nước nên còn lại muối ăn rắn trong bát (0,5 điểm)',
        en: '• Step 1 — **Filtration**: pour the mixture through filter paper. Insoluble sand stays on the filter while salt water passes into the beaker (0.5 pts)\n' +
            '• Step 2 — **Evaporation**: heat (or sun-dry) the filtered salt water until all water evaporates, leaving solid table salt behind because salt does not evaporate with water (0.5 pts)'
      }
    },
    {
      id: 'w3',
      prompt: {
        vi: '**Bài 3** (1 điểm).\na) Một tế bào thực vật sinh sản (phân chia) liên tiếp 4 lần sẽ tạo ra bao nhiêu tế bào con? Viết phép tính.\nb) Kể tên 5 cấp độ tổ chức của cơ thể người theo thứ tự từ nhỏ đến lớn và nêu 1 ví dụ về cấp độ cơ quan ở người.',
        en: '**Problem 3** (1 pt).\na) One plant cell divides 4 times consecutively. How many daughter cells form? Show your calculation.\nb) List the 5 organization levels of the human body from smallest to largest and give 1 example of a human organ.'
      },
      solution: {
        vi: '• a) Số tế bào con tạo thành sau 4 lần phân chia: 2⁴ = 2 × 2 × 2 × 2 = **16 tế bào** (0,5 điểm)\n' +
            '• b) Năm cấp độ tổ chức từ nhỏ đến lớn: **tế bào → mô → cơ quan → hệ cơ quan → cơ thể** (0,25 điểm). Ví dụ cơ quan ở người: **tim** (hoặc phổi, dạ dày, gan, thận…) (0,25 điểm)',
        en: '• a) Daughter cells after 4 divisions: 2⁴ = **16 cells** (0.5 pts)\n' +
            '• b) Five levels from smallest to largest: **cell → tissue → organ → organ system → organism** (0.25 pts). Example human organ: **heart** (or lungs, stomach, liver, kidneys…) (0.25 pts)'
      }
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.science6 = {
    id: 'science6',
    grade: 6,
    groups: groups,
    written: written,
    title: { vi: 'Đề ôn học kỳ 1 · Khoa học tự nhiên 6', en: 'Semester 1 practice · Grade 6 science' },
    entry: { vi: 'Làm đề ôn · 24 câu', en: 'Start practice · 24 questions' },
    intro: [
      { vi: '24 câu trắc nghiệm + 3 bài tự luận · khoảng 60 phút. Theo sách Khoa học tự nhiên 6 Kết nối tri thức (Bài 1 đến hết Chương VI).', en: '24 multiple-choice questions + 3 written problems · about 60 minutes. Grade 6 science (KNTT), Lessons 1 to Chapter VI.' },
      { vi: 'Mỗi phần có mục **Ôn nhanh**, con đọc trước khi làm. Bài tự luận con làm ra giấy, nộp xong mới xem lời giải có điểm từng ý để tự chấm.', en: 'Read **Quick recap** before each part. Solve the written problems on paper and check the step-by-step solutions after submitting.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
