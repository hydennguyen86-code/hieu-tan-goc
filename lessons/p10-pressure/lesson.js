/* Lesson: p10-pressure — Khối lượng riêng, áp suất chất lỏng (Vật lí 10, Chương VII, Bài 34). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-pressure/tank-lab'].model, D = M.draw;
  var path = D.path, dot = D.dot, r1 = D.r1;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#b45309', GREY = '#94a3b8';
  function nb(s) { return s.replace(/(\d) (kg\/m³|g\/cm³|cm³|m²|kPa|Pa|kN|N|g|km\/h|m\/s²|m\/s|km|cm|kg|m|s|giây|seconds?)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, nb(vi), nb(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return S.t(x, y, nb(s), nb(s), { size: size || 22, weight: 800, fill: fill || INK }); }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 6); }
  function ground(y, c) { return path('M12,' + y + ' H388', c || GREY, 4); }
  function person(x, y, c) { return dot(x, y - 40, 8, '#f2c79b') + path('M' + x + ',' + (y - 30) + ' V' + (y - 14), c, 10, ' stroke-linecap="round"') + path('M' + (x - 6) + ',' + y + ' L' + x + ',' + (y - 13) + ' L' + (x + 6) + ',' + y, INK, 4, ' stroke-linejoin="round"'); }

  var WATER = '#7dd3fc', OIL = '#fcd34d', WOOD = '#92400e';
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (c || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function fill(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (c || WATER) + '"/>'; }
  /** An open tank with water h px deep, walls 16 px higher. */
  function vat(x, y, w, h, c) { return fill(x, y, w, h, c) + path('M' + x + ',' + (y - 16) + ' V' + (y + h) + ' H' + (x + w) + ' V' + (y - 16), INK, 4); }
  function man(x, y) { return dot(x, y, 11, '#fcd3a5') + path('M' + x + ',' + (y + 12) + ' V' + (y + 40), '#7c3aed', 9); }

  var figHook = card(fill(20, 40, 200, 110) + '<path d="M220,24 H250 L310,150 H220 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + go(176, 60, 212, 60, BLUE) + go(140, 100, 212, 100, BLUE) + go(96, 138, 212, 138, BLUE) + same(350, 100, '?', RED, 34), 168);

  /* learning part 1: density */
  var figRho = card(box(40, 50, 70, 70, '#94a3b8') + box(170, 50, 70, 70, '#fde68a') + lab(75, 146, 'sắt', 'iron') + lab(205, 146, 'gỗ', 'wood') + lab(75, 24, '7,9', '7.9') + lab(205, 24, '0,6', '0.6') + same(324, 92, 'ρ = m : V', RED, 24), 176);
  var figUnit = card(box(70, 60, 24, 24, WATER) + box(220, 24, 100, 100, WATER) + same(82, 112, '1 cm³: 1 g') + lab(270, 150, '1 m³: 1 tấn', '1 m³: 1 tonne'), 184);

  /* learning part 2: p = rho g h */
  var figColumn = card(vat(40, 40, 180, 110) + fill(110, 40, 40, 110, '#0ea5e9') + go(130, 60, 130, 140, RED) + same(174, 100, 'h', INK) + same(130, 178, 'S') + same(310, 84, 'P = ρ·S·h·g', RED, 22), 192);
  var figP = card(vat(40, 40, 120, 100) + [54, 80, 106].map(function (y, i) { return go(100, y, 100 + 14 + i * 14, y, BLUE); }).join('') + path('M176,40 V140', ORANGE, 3) + same(194, 98, 'h', ORANGE) + same(300, 96, 'p = ρ·g·h', RED, 28), 160);
  var figAir = card(vat(40, 60, 120, 90) + go(100, 14, 100, 52, BLUE) + dot(100, 138, 7, RED) + lab(210, 34, 'khí quyển', 'the air', BLUE) + same(284, 110, 'p = pₐ + ρ·g·h', RED, 22), 170);
  var figDelta = card(vat(40, 30, 140, 124) + dot(110, 60, 7, BLUE) + dot(110, 134, 7, RED) + path('M196,60 V134', ORANGE, 3) + same(220, 76, 'Δh', ORANGE) + same(313, 116, 'Δp = ρ·g·Δh', RED, 22), 172);

  /* learning part 3: floating */
  var figArch = card(vat(40, 30, 200, 134) + box(100, 66, 80, 60) + go(140, 40, 140, 62, BLUE) + go(140, 162, 140, 130, RED) + go(60, 96, 94, 96, GREY) + go(220, 96, 186, 96, GREY) + lab(318, 60, 'trên: yếu', 'top: weak', BLUE) + lab(318, 128, 'dưới: mạnh', 'base: strong', RED), 182);
  var figFloat = card(vat(20, 40, 204, 110) + box(50, 28, 54, 54, '#fde68a') + box(150, 94, 54, 54, '#94a3b8') + lab(316, 50, 'ρ nhỏ: nổi', 'low: floats') + lab(314, 122, 'ρ lớn: chìm', 'high: sinks'), 168);

  /* questions */
  var figC1 = card(path('M40,130 H360', INK, 5) + dot(110, 76, 54, '#f8fafc') + box(256, 106, 24, 22, '#94a3b8') + lab(110, 74, 'bông', 'cotton') + lab(320, 104, 'sắt', 'iron') + same(110, 158, '1 kg') + same(268, 158, '1 kg'), 184);
  var figC2 = card(vat(30, 40, 40, 96) + '<path d="M120,40 H240 L200,136 H160 Z" fill="' + WATER + '"/>' + path('M114,26 L160,136 H200 L246,26', INK, 4) + '<path d="M300,40 H330 L372,136 H258 Z" fill="' + WATER + '"/>' + path('M300,24 V40 L258,136 H372 L330,40 V24', INK, 4) + [50, 180, 315].map(function (x) { return dot(x, 128, 6, RED); }).join('') + same(180, 168, '?', RED, 28), 182);
  var figP1 = card(vat(60, 30, 130, 126, OIL) + dot(125, 144, 7, RED) + path('M206,30 V146', ORANGE, 3) + same(236, 96, '7 m', ORANGE) + lab(320, 60, 'dầu', 'oil') + same(320, 134, 'p = ?', RED), 176);
  var figP2 = card(vat(30, 40, 140, 104) + vat(230, 40, 140, 104, '#38bdf8') + dot(100, 116, 7, RED) + dot(300, 116, 7, RED) + lab(100, 66, 'hồ', 'lake') + lab(300, 66, 'biển', 'sea') + same(200, 100, '5 m', ORANGE), 162);
  var figP3 = card(path('M40,60 L130,24 L220,60', INK, 5) + path('M54,60 V156 H206 V60', INK, 4) + box(100, 4, 60, 30, WATER) + path('M150,34 V130 H176', '#0ea5e9', 6) + path('M176,124 V144', '#0ea5e9', 5) + path('M240,20 V130', ORANGE, 3) + same(262, 82, 'h', ORANGE) + same(330, 90, '?', RED, 32), 172);
  var figP4 = card(box(80, 50, 80, 64, '#e2e8f0') + same(120, 34, '54 g', BLUE) + same(120, 146, '20 cm³', ORANGE) + same(290, 92, 'ρ = ?', RED, 26), 164);
  var figP5 = card([[30, 48, WATER], [120, 72, OIL], [210, 72, WATER], [300, 24, '#cbd5e1']].map(function (k) { return vat(k[0], 40, 64, k[1], k[2]) + dot(k[0] + 32, 40 + k[1] - 9, 5, RED); }).join('') + same(200, 150, 'p = ?', RED), 166);
  var figP6 = card(fill(20, 30, 220, 130) + path('M20,30 H240', '#0ea5e9', 5) + man(60, 104) + man(170, 50) + go(84, 120, 144, 80, GREEN) + lab(312, 66, 'sâu 12 m', '12 m deep', ORANGE) + lab(312, 130, 'sâu 30 m', '30 m deep', ORANGE), 174);
  var figA1 = card(path('M80,16 V160 M60,160 H100', INK, 4) + box(96, 22, 44, 54, '#bae6fd') + path('M118,76 V110 Q118,140 160,140 H214', '#0ea5e9', 4) + path('M214,140 H330', '#fcd3a5', 20) + path('M360,48 V140', ORANGE, 3) + same(340, 90, 'h', ORANGE) + same(240, 80, '?', RED, 32), 174);
  var figA2 = card(fill(20, 20, 240, 140) + box(250, 96, 14, 56, '#e0f2fe') + go(170, 124, 242, 124, BLUE) + path('M60,20 V120', ORANGE, 3) + same(88, 80, '6 m', ORANGE) + lab(326, 80, '0,2 m²', '0.2 m²') + same(326, 150, 'F = ?', RED), 176);
  var figA3 = card(fill(20, 40, 60, 90) + box(80, 24, 22, 106, '#cbd5e1') + fill(160, 40, 180, 90) + box(340, 24, 22, 106, '#cbd5e1') + path('M10,132 H390', WOOD, 5) + lab(68, 158, 'hồ ngắn', 'short lake') + lab(260, 158, 'hồ rất dài', 'very long lake'), 192);
  var figSummary = card(vat(40, 34, 120, 110) + dot(100, 132, 7, RED) + path('M176,34 V132', ORANGE, 3) + same(194, 92, 'h', ORANGE) + same(300, 70, 'ρ = m : V', BLUE, 26) + same(300, 122, 'p = ρ·g·h', RED, 26), 164);

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-pressure',
    version: 1,
    minutes: 35,
    summary: q('Con tính được khối lượng riêng và áp suất chất lỏng p = ρ·g·h, và hiểu vì sao hình dạng bình không quan trọng.', 'Work out density and liquid pressure p = ρ·g·h, and see why the shape of the container does not matter.'),
    terms: [q('khối lượng riêng', 'density'), q('áp suất chất lỏng', 'liquid pressure'), q('áp suất khí quyển', 'atmospheric pressure'), q('độ chênh áp suất', 'pressure difference')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học liệu số online', verified: '2026-12-27', title: q('Khối lượng riêng, áp suất chất lỏng, Vật lí 10', 'Density and liquid pressure, grade 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3BGiOX-Y__Q' },
      { kind: 'video', lang: 'en', source: 'Vincent Sapone', verified: '2026-12-27', title: q('Áp suất thay đổi theo độ sâu, tìm ra p = ρgh (tiếng Anh)', 'How Pressure Changes with Depth and Deriving P = pgh'), url: 'https://www.youtube.com/watch?v=qoKOuoo60To' }
    ],
    steps: {
      hook: {
        scenario: q('Nhìn đập nước từ bên cạnh, con sẽ thấy đỉnh đập mỏng còn chân đập dày gấp nhiều lần.', 'Look at a dam from the side: it is thin at the top and many times thicker at the foot.'),
        prompt: q('Vì sao phải xây chân đập dày thế?', 'Why must the foot be so thick?'),
        figure: { svg: figHook, alt: q('Mặt cắt đập nước, mũi tên của nước dài dần theo độ sâu.', 'A dam cut through, with water arrows getting longer with depth.') },
        options: [
          { text: q('Để đập trông vững hơn', 'To make the dam look solid') },
          { text: q('Vì nước dưới sâu ép mạnh hơn', 'Because deep water pushes harder') },
          { text: q('Vì nước dưới đáy nặng hơn nước ở trên', 'Because water at the bottom is heavier') }
        ],
        answer: 1,
        reveal: q('Nước ở đáy vẫn là nước ấy, gần như không đặc hơn. Nhưng nó phải đỡ cả cột nước bên trên, nên ép ra xung quanh mạnh hơn. Hôm nay con sẽ tính được chính xác mạnh bao nhiêu, chỉ bằng ba con số.', 'Water at the bottom is the same water, hardly any denser. But it holds up the whole column above, so it pushes out harder. Today you will work out exactly how hard, from just three numbers.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu. Mọi con số là giả sử.', 'Guess first, then see the result. Only the first guess of each case counts. All numbers are made up.'),
        widget: 'p10-pressure/tank-lab',
        tasks: [
          { id: 'p10pr-t1', auto: true, text: q('Mở Nặng hay đặc? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Heavy or dense? Get 4 cases right on the first guess.') },
          { id: 'p10pr-t2', auto: true, text: q('Mở Dưới đáy bình. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the bottom. Get 4 cases right on the first guess.') },
          { id: 'p10pr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: lặn xuống đáy hồ bơi, tai con thấy thế nào?', 'Answer for yourself, then tick: how do your ears feel at the bottom of a pool?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Khối lượng riêng là gì?', 'What is density?'),
            items: [
              { svg: figRho, alt: q('Khối sắt và khối gỗ bằng nhau, sắt 7,9 còn gỗ 0,6 gam trên xentimét khối.', 'Equal blocks of iron and wood: iron 7.9, wood 0.6 grams per cubic centimetre.'), text: q('**Khối lượng riêng** ρ = m : V là khối lượng của một đơn vị thể tích. Nó tuỳ chất, không tuỳ kích thước.', '**Density** ρ = m : V tells the mass of one unit of volume. It describes the material, not the size.') },
              { svg: figUnit, alt: q('1 xentimét khối nước nặng 1 gam, 1 mét khối nước nặng 1 tấn.', '1 cubic centimetre of water is 1 gram; 1 cubic metre is 1 tonne.'), text: q('Nước: 1 g/cm³, cũng là 1\u00a0000 kg/m³. Một mét khối nước nặng cả tấn.', 'Water: 1 g/cm³, which is also 1,000 kg/m³. A cubic metre of water is a whole tonne.') }
            ]
          },
          { type: 'check', question: mc('p10pr-c1', 'predict',
            q('Một kilôgam bông và một kilôgam sắt. Cái nào có khối lượng riêng lớn hơn?', 'A kilogram of cotton and a kilogram of iron. Which has the greater density?'),
            [
              [q('Bằng nhau, vì cả hai đều một kilôgam', 'Equal, as each is one kilogram'), q('Khối lượng bằng nhau. Còn chỗ mà chúng chiếm?', 'The masses match. What about the room they take up?')],
              [q('Sắt, vì chiếm ít chỗ hơn', 'Iron, as it takes up less room'), q('Cùng m, V nhỏ hơn thì ρ lớn hơn.', 'Same m, smaller V, larger ρ.'), true],
              [q('Bông, vì đống bông to hơn', 'Cotton, as the pile is bigger'), q('V lớn thì m : V lớn lên hay nhỏ đi?', 'With a larger V, does m : V grow or shrink?')],
              [q('Phải đem cân lại mới biết được', 'You must weigh them again to know'), q('Đề bài đã cho khối lượng rồi.', 'The question already gives the masses.')]
            ],
            q('“Sắt nặng hơn bông” thật ra muốn nói: cùng một thể tích thì sắt nặng hơn.', '“Iron is heavier than cotton” really means: for the same volume, iron has more mass.'),
            { svg: figC1, alt: q('Đống bông to và cục sắt nhỏ, mỗi thứ 1 kg.', 'A big pile of cotton and a small lump of iron, 1 kg each.') }) },
          {
            type: 'chain',
            title: q('Tìm ra công thức áp suất', 'Finding the pressure formula'),
            items: [
              { svg: figColumn, alt: q('Một cột nước diện tích S, cao h, trọng lượng P.', 'A column of water of area S and height h with weight P.'), text: q('Lấy một cột nước đáy S, cao h. Thể tích S·h, khối lượng ρ·S·h, vậy trọng lượng P = ρ·S·h·g.', 'Take a column of base S and height h. Its volume is S·h, its mass ρ·S·h, so its weight is P = ρ·S·h·g.') },
              { svg: figP, alt: q('p = ρ·g·h; mũi tên dài dần theo độ sâu.', 'p = ρ·g·h; arrows grow with depth.'), text: q('Áp suất là lực chia diện tích, nên S bị giản ước: **p = ρ·g·h**. Bình rộng hay hẹp không còn quan trọng.', 'Pressure is force over area, so S cancels: **p = ρ·g·h**. Wide or narrow no longer matters.') },
              { svg: figAir, alt: q('Không khí ép lên mặt nước, cộng với áp suất của nước.', 'Air presses on the surface, plus the pressure of the water.'), text: q('Mặt nước còn bị không khí ép. Áp suất tổng cộng là pₐ + ρ·g·h.', 'Air presses on the surface as well. The total pressure is pₐ + ρ·g·h.') },
              { svg: figDelta, alt: q('Hai điểm cách nhau Δh theo chiều sâu.', 'Two points separated by Δh in depth.'), text: q('Giữa hai điểm chênh nhau Δh, áp suất chênh nhau **Δp = ρ·g·Δh**. Trong nước, cứ sâu thêm 10 m là thêm 100 kPa.', 'Two points Δh apart in depth differ by **Δp = ρ·g·Δh**. In water, every 10 m deeper adds 100 kPa.') }
            ]
          },
          { type: 'check', question: mc('p10pr-c2', 'explain',
            q('Ba bình khác hình dạng, nước cao như nhau. So sánh áp suất ở ba đáy bình.', 'Three containers of different shapes hold water to the same height. Compare the pressures at the three bottoms.'),
            [
              [q('Bình loe miệng lớn nhất, vì chứa nhiều nước nhất', 'Largest in the flared one, as it holds the most'), q('Trong ρ·g·h có chỗ nào cho lượng nước không?', 'Is there a place for the amount of water in ρ·g·h?')],
              [q('Bình hẹp lớn nhất, vì nước bị dồn lại', 'Largest in the narrow one, as the water is squeezed'), q('Nước trong bình hẹp có sâu hơn không?', 'Is the water any deeper in the narrow one?')],
              [q('Như nhau, vì độ sâu như nhau', 'All the same, as the depth is the same'), q('Cùng ρ, cùng g, cùng h.', 'Same ρ, same g, same h.'), true],
              [q('Phải đo thể tích đã', 'Measure each volume first'), q('Công thức cần ba số. Thể tích có ở trong đó không?', 'The formula needs three numbers. Is volume one of them?')]
            ],
            q('Ở bình loe miệng, thành nghiêng đỡ phần nước thừa, nên phần ấy không đè xuống đáy.', 'In the wide-mouthed one the sloping walls hold up the extra water, so it does not press on the bottom.'),
            { svg: figC2, alt: q('Ba bình: hẹp, loe miệng và loe đáy, nước cao bằng nhau.', 'Three containers: narrow, wide-mouthed and wide-based, filled to one height.') }) },
          {
            type: 'chain',
            title: q('Vì sao nước đẩy vật lên?', 'Why does water push things up?'),
            items: [
              { svg: figArch, alt: q('Vật chìm trong nước, mũi tên dưới dài hơn mũi tên trên.', 'A block under water; the arrow from below is longer than the one from above.'), text: q('Mặt dưới của vật ở sâu hơn mặt trên, nên bị ép mạnh hơn. Phần chênh ấy là **lực đẩy Archimedes**.', 'The lower face is deeper than the upper one, so it is pushed harder. The difference is the **buoyant force**.') },
              { svg: figFloat, alt: q('Vật khối lượng riêng nhỏ nổi, vật khối lượng riêng lớn chìm.', 'The low-density block floats, the high-density one sinks.'), text: q('Vật đặc có khối lượng riêng nhỏ hơn nước thì nổi, lớn hơn thì chìm.', 'A solid block less dense than water floats; a denser one sinks.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('h là độ sâu tính từ mặt thoáng xuống, không phải độ cao tính từ đáy lên. ρ phải để ở kg/m³ thì p mới ra paxcan.', 'h is the depth measured down from the surface, not the height above the bottom. Keep ρ in kg/m³ to get pascals.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('ρ = m : V và p = ρ·g·h.', 'ρ = m : V and p = ρ·g·h.') },
        keyPoints: [
          { svg: figRho, alt: q('ρ = m : V.', 'ρ = m : V.'), text: q('ρ = m : V nói về chất, không phụ thuộc kích thước.', 'ρ = m : V is about the material, not the size.') },
          { svg: figP, alt: q('p = ρ·g·h.', 'p = ρ·g·h.'), text: q('p = ρ·g·h: chỉ độ sâu và chất lỏng quyết định.', 'p = ρ·g·h: just depth and the liquid decide.') },
          { svg: figDelta, alt: q('Δp = ρ·g·Δh.', 'Δp = ρ·g·Δh.'), text: q('Chênh nhau Δh thì áp suất chênh ρ·g·Δh.', 'A gap of Δh gives a difference of ρ·g·Δh.') }
        ],
        links: [
          { lesson: 'p10-weight-tension', note: q('Áp suất chất lỏng sinh ra từ trọng lượng cột chất lỏng.', 'Liquid pressure comes from the weight of the column.') },
          { lesson: 'p10-force-sum', note: q('Lực đẩy Archimedes là hợp lực của mọi lực ép quanh vật.', 'Buoyancy is the resultant of all the pushes around the object.') }
        ]
      },
      practice: {
        questions: [
          mc('p10pr-p1', 'find-error',
            q('Bể dầu sâu 7 m, dầu có khối lượng riêng 800 kg/m³. Tú viết: “Áp suất của dầu ở đáy là 800 × 7 = 5\u00a0600 Pa.” Tú sai ở đâu?', 'A tank holds oil 7 m deep with density 800 kg/m³. Tu writes: “The oil’s pressure at the bottom is 800 × 7 = 5,600 Pa.” Where is the mistake?'),
            [
              [q('Phải biết thêm diện tích đáy bể thì mới tính được', 'You also need the area of the bottom to work it out'), q('Khi lập công thức, S đã đi đâu mất?', 'Where did S go when we built the formula?')],
              [q('Dầu nhẹ hơn nước nên không gây áp suất ở đáy bể', 'Oil is lighter than water, so it gives no pressure'), q('Dầu có trọng lượng không?', 'Does oil have weight?')],
              [q('800 × 7 không bằng 5\u00a0600', '800 × 7 is not 5,600'), q('Con thử nhân lại xem.', 'Try multiplying again.')],
              [q('Tú mới tính khối lượng, còn phải nhân với g', 'He stopped at mass and must multiply by g'), q('800 × 10 × 7 = 56\u00a0000 Pa.', '800 × 10 × 7 = 56,000 Pa.'), true]
            ],
            q('800 × 7 là số kilôgam dầu đứng trên mỗi mét vuông đáy. Muốn ra lực ép thì cần g.', '800 × 7 is the kilograms of oil above each square metre. To get a push you need g.'),
            { svg: figP1, alt: q('Bể dầu sâu 7 m, điểm ở đáy.', 'A tank of oil 7 m deep with a point at the bottom.') }),
          mc('p10pr-p2', 'what-if',
            q('Con lặn 5 m trong hồ nước ngọt, rồi lặn 5 m ngoài biển. Nước biển có khối lượng riêng 1\u00a0030 kg/m³. Áp suất do nước gây ra ở biển thế nào?', 'You dive 5 m in a freshwater lake, then 5 m in the sea. Sea water has density 1,030 kg/m³. How does the water’s pressure in the sea compare?'),
            [
              [q('Bằng nhau, vì sâu như nhau', 'Equal, as the depth is equal'), q('h như nhau. Còn ρ?', 'h is equal. What about ρ?')],
              [q('Nhỏ hơn, vì ở biển người dễ nổi hơn', 'Less, as you float more easily in the sea'), q('Dễ nổi hơn là do nước biển ép mạnh hơn hay yếu hơn?', 'Is that because sea water pushes harder or more weakly?')],
              [q('Lớn hơn khoảng 3%', 'About 3% more'), q('p tỉ lệ thuận với ρ.', 'p is proportional to ρ.'), true],
              [q('Lớn hơn rất nhiều, vì biển rộng mênh mông', 'Far more, as the sea is vast'), q('Biển rộng có làm h thay đổi không?', 'Does the size of the sea change h?')]
            ],
            q('51\u00a0500 Pa so với 50\u00a0000 Pa. Tai con khó mà nhận ra.', '51,500 Pa against 50,000 Pa. Your ears would hardly notice.'),
            { svg: figP2, alt: q('Hai chỗ lặn cùng sâu 5 m, một ở hồ, một ở biển.', 'Two dives to 5 m, one in a lake and one in the sea.') }),
          mc('p10pr-p3', 'explain',
            q('Nhiều nhà đặt bồn nước trên mái chứ không đặt dưới đất, dù phải tốn điện bơm lên. Để làm gì?', 'Many houses keep the water tank on the roof, not on the ground, though pumping it up costs electricity. What for?'),
            [
              [q('Để nắng làm sạch nước', 'So that the sun cleans the water'), q('Bồn thường đậy kín. Nắng có chiếu vào nước không?', 'The tank is usually closed. Does the sun reach the water?')],
              [q('Để nước ở vòi có áp suất đủ lớn', 'So that the taps get enough pressure'), q('Vòi thấp hơn mặt nước trong bồn càng nhiều, nước chảy càng mạnh.', 'The farther the tap is below the water level, the stronger the flow.'), true],
              [q('Để nước nhẹ bớt đi khi ở trên cao', 'So that the water weighs less high up'), q('Cao thêm mươi mét thì trọng lực có đổi đáng kể không?', 'Does ten metres change gravity noticeably?')],
              [q('Để bồn không choáng chỗ ở sân dưới đất', 'So that the tank does not take up the yard'), q('Đúng là đỡ choáng. Nhưng để ngang mặt đất thì tầng trên có nước không?', 'It does save room. But at ground level, would upstairs get water?')]
            ],
            q('Vòi ở tầng một vì thế chảy mạnh hơn vòi ở tầng trên cùng.', 'That is why a downstairs tap runs harder than one on the top floor.'),
            { svg: figP3, alt: q('Ngôi nhà có bồn nước trên mái, vòi ở thấp hơn một khoảng h.', 'A house with a roof tank and a tap a height h below.') }),
          {
            id: 'p10pr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một miếng kim loại nặng 54 g, thả vào ống đong thì nước dâng thêm 20 cm³. Khối lượng riêng của kim loại là bao nhiêu g/cm³?', 'A piece of metal has mass 54 g. Lowered into a measuring cylinder, it raises the water by 20 cm³. What is its density in g/cm³?'),
            figure: { svg: figP4, alt: q('Miếng kim loại 54 g, thể tích 20 cm³.', 'A 54 g piece of metal of volume 20 cm³.') },
            answer: 2.7, tolerance: 0.05, unit: q('g/cm³', 'g/cm³'),
            commonErrors: [
              { value: 1080, feedback: q('Con đã nhân. Khối lượng riêng là khối lượng của mỗi xentimét khối.', 'You multiplied. Density is the mass of each cubic centimetre.') },
              { value: 34, feedback: q('Con lấy hiệu. Gam và xentimét khối không trừ cho nhau được.', 'You subtracted. Grams and cubic centimetres cannot be subtracted.') }
            ],
            wrongFeedback: q('Chia khối lượng cho thể tích.', 'Divide mass by volume.'),
            hint: q('Nước dâng bao nhiêu thì miếng kim loại chiếm bấy nhiêu.', 'The rise in the water equals the volume of the metal.'),
            explain: q('54 : 20 = 2,7 g/cm³. Đúng bằng khối lượng riêng của nhôm.', '54 : 20 = 2.7 g/cm³. That matches aluminium.')
          },
          {
            id: 'p10pr-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp theo áp suất chất lỏng ở đáy, từ nhỏ tới lớn.', 'Order these by the liquid’s pressure at the bottom, smallest first.'),
            figure: { svg: figP5, alt: q('Bốn bình chứa nước, dầu, nước và thuỷ ngân với độ sâu khác nhau.', 'Four tanks of water, oil, water and mercury at different depths.') },
            items: [
              { text: q('Nước 1\u00a0000 kg/m³, sâu 2 m', 'Water 1,000 kg/m³, 2 m deep') },
              { text: q('Dầu 800 kg/m³, sâu 3 m', 'Oil 800 kg/m³, 3 m deep') },
              { text: q('Nước 1\u00a0000 kg/m³, sâu 3 m', 'Water 1,000 kg/m³, 3 m deep') },
              { text: q('Thuỷ ngân 13\u00a0600 kg/m³, sâu 1 m', 'Mercury 13,600 kg/m³, 1 m deep') }
            ],
            wrongFeedback: q('So tích ρ × h của từng bình.', 'Compare ρ × h for each tank.'),
            hint: q('Thuỷ ngân đặc hơn nước hơn mười ba lần.', 'Mercury is over thirteen times as dense as water.'),
            explain: q('Lần lượt 20; 24; 30 và 136 kPa.', 'They are 20, 24, 30 and 136 kPa in turn.')
          },
          mc('p10pr-p6', 'compute',
            q('Thợ lặn đi từ độ sâu 30 m lên độ sâu 12 m. Lấy ρ = 1\u00a0000 kg/m³, g = 10 m/s². Áp suất quanh người giảm bao nhiêu?', 'A diver goes from 30 m deep up to 12 m deep. Take ρ = 1,000 kg/m³ and g = 10 m/s². By how much does the pressure drop?'),
            [
              [q('180 kPa', '180 kPa'), q('Δh = 18 m. 1\u00a0000 × 10 × 18 = 180\u00a0000 Pa.', 'Δh = 18 m. 1,000 × 10 × 18 = 180,000 Pa.'), true],
              [q('420 kPa', '420 kPa'), q('Con cộng hai độ sâu. Đi từ chỗ này tới chỗ kia thì lấy tổng hay hiệu?', 'You added the depths. From one place to another, is it a sum or a difference?')],
              [q('120 kPa', '120 kPa'), q('Đó là áp suất của nước ở 12 m, chưa phải phần giảm.', 'That is the water’s pressure at 12 m, not the drop.')],
              [q('18 kPa', '18 kPa'), q('Con quên nhân với g.', 'You forgot to multiply by g.')]
            ],
            q('Vì vậy thợ lặn phải lên thật chậm, để cơ thể kịp quen với áp suất giảm.', 'That is why divers come up slowly, to let the body adjust to the drop.'),
            { svg: figP6, alt: q('Thợ lặn đi lên từ chỗ sâu 30 m tới chỗ sâu 12 m.', 'A diver rising from 30 m deep to 12 m deep.') })
        ]
      },
      apply: {
        intro: q('Truyền dịch, bể cá, đập nước: một công thức dùng cho tất cả.', 'Drips, aquariums, dams: one formula fits them all.'),
        questions: [
          mc('p10pr-a1', 'real-world',
            q('Trong bệnh viện, chai dịch truyền luôn được treo cao hơn tay người bệnh. Vì sao?', 'In hospital, a drip bag always hangs higher than the patient’s arm. Why?'),
            [
              [q('Để cột dịch ép mạnh hơn máu trong tĩnh mạch', 'So that the column pushes harder than blood in the vein'), q('Chênh cao h tạo thêm áp suất ρ·g·h.', 'The height h adds a pressure of ρ·g·h.'), true],
              [q('Để dịch trong chai không bị nguội đi khi chảy xuống tay', 'So that the liquid does not cool as it runs down to the arm'), q('Treo cao thì ấm hơn à? Con nghĩ về áp suất nhé.', 'Is it warmer higher up? Think about pressure.')],
              [q('Để y tá dễ đọc nhãn', 'So that nurses can read the label'), q('Nếu đặt chai thấp hơn tay thì dịch chảy về phía nào?', 'If the bag were below the arm, which way would the liquid go?')],
              [q('Để dịch trong chai nặng thêm', 'So that the liquid gets heavier'), q('Đưa lên cao thì khối lượng dịch có thay đổi không?', 'Does lifting it change its mass?')]
            ],
            q('Hạ chai xuống thấp hơn tay, máu có thể chảy ngược lên ống.', 'Lower the bag below the arm and blood can run back up the tube.'),
            { svg: figA1, alt: q('Chai dịch treo cao hơn cánh tay một khoảng h.', 'A drip bag hanging a height h above an arm.') }),
          mc('p10pr-a2', 'connect',
            q('Bể cá lớn có ô kính nhỏ 0,2 m², tâm ô kính sâu 6 m. Lấy ρ = 1\u00a0000 kg/m³, g = 10 m/s². Nước đẩy ô kính bằng lực khoảng bao nhiêu?', 'A big aquarium has a small 0.2 m² window whose centre is 6 m deep. Take ρ = 1,000 kg/m³ and g = 10 m/s². Roughly how hard does the water push on it?'),
            [
              [q('300\u00a0000 N', '300,000 N'), q('Con chia áp suất cho diện tích. p = F : S thì F bằng gì?', 'You divided pressure by area. If p = F : S, what is F?')],
              [q('60\u00a0000 N', '60,000 N'), q('Đó là lực lên cả 1 m². Ô kính nhỏ hơn thế.', 'That is the push on a full 1 m². The window is smaller.')],
              [q('1\u00a0200 N', '1,200 N'), q('Con quên nhân với g.', 'You forgot to multiply by g.')],
              [q('12\u00a0000 N', '12,000 N'), q('p = 60\u00a0000 Pa, nhân với 0,2 m².', 'p = 60,000 Pa, times 0.2 m².'), true]
            ],
            q('Bằng trọng lượng của một ô tô con, dồn lên một ô kính cỡ mặt bàn học nhỏ.', 'That is the weight of a small car on a window the size of a small desk.'),
            { svg: figA2, alt: q('Ô kính 0,2 m² ở độ sâu 6 m.', 'A 0.2 m² window at a depth of 6 m.') }),
          {
            id: 'p10pr-a3', type: 'open', kind: 'explain',
            prompt: q('Hai đập chắn hai hồ sâu như nhau. Một hồ chỉ dài 100 m, hồ kia dài 10 km. Bỏ qua sóng. Đập của hồ dài có phải dày hơn không? Vì sao?', 'Two dams hold back lakes of equal depth. One lake is just 100 m long, the other 10 km. Ignore waves. Must the dam of the long lake be thicker? Why?'),
            figure: { svg: figA3, alt: q('Hai đập giống nhau, một chắn hồ ngắn, một chắn hồ dài, nước cao bằng nhau.', 'Two equal dams, one holding a short lake and one a long lake, with equal water levels.') },
            points: [
              q('Không cần dày hơn.', 'It need not be thicker.'),
              q('Áp suất ρ·g·h lên đập chỉ do độ sâu quyết định.', 'The pressure ρ·g·h on the dam depends just on depth.'),
              q('Nước ở xa không làm nước sát đập ép mạnh thêm.', 'Water far away does not make the water at the dam push harder.')
            ],
            model: q('Không cần dày hơn. Nước ép lên đập với áp suất ρ·g·h. Trong đó chỉ có độ sâu, không có chiều dài hồ. Hai hồ sâu như nhau nên ở mỗi độ sâu, hai đập chịu áp suất như nhau. Nước ở xa đập không ép thêm chút nào.', 'It need not be thicker. The water presses with ρ·g·h. That holds the depth but not the length of the lake. The lakes are equally deep, so at each depth the dams bear the same pressure. Water far from the dam adds nothing.'),
            explain: q('Vì vậy người ta theo dõi mực nước sát đập chứ không đo lượng nước trong hồ để biết đập có an toàn không.', 'So to judge a dam’s safety, engineers watch the level at the dam rather than the volume of the lake.')
          }
        ],
        mission: q('Thả một quả trứng sống vào cốc nước: nó chìm. Khuấy muối vào từng thìa cho tới khi trứng nổi. Lúc ấy khối lượng riêng của nước muối so với trứng thế nào?', 'Put a raw egg in a glass of water: it sinks. Stir in salt a spoonful at a time until it floats. How does the density of the salt water now compare with the egg?')
      },
      review: {
        cards: [
          { id: 'p10pr-r1', front: q('Khối lượng riêng tính thế nào?', 'How do you find density?'), back: q('ρ = m : V, đơn vị kg/m³ hoặc g/cm³.', 'ρ = m : V, in kg/m³ or g/cm³.') },
          { id: 'p10pr-r2', front: q('1 g/cm³ bằng bao nhiêu kg/m³?', 'How many kg/m³ is 1 g/cm³?'), back: q('1\u00a0000 kg/m³, đúng bằng của nước.', '1,000 kg/m³, the same as water.') },
          { id: 'p10pr-r3', front: q('Áp suất chất lỏng ở độ sâu h?', 'What is the liquid pressure at depth h?'), back: q('p = ρ·g·h, chưa kể áp suất khí quyển.', 'p = ρ·g·h, not counting the air.') },
          { id: 'p10pr-r4', front: q('Vì sao hình dạng bình không quan trọng?', 'Why does the shape of the container not matter?'), back: q('Vì khi chia trọng lượng cho diện tích, S bị giản ước.', 'Because S cancels when you divide weight by area.') },
          { id: 'p10pr-r5', front: q('Lực đẩy Archimedes từ đâu mà có?', 'Where does buoyancy come from?'), back: q('Mặt dưới sâu hơn mặt trên nên bị ép mạnh hơn.', 'The lower face is deeper than the upper, so it is pushed harder.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
