/* CHỜ ĐỐI CHIẾU SGK
 * s4-body-exchange — Cây và con vật lấy gì vào, thải gì ra? (Khoa học 4 · Thực vật và động vật).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arr = KL.svg.arrow;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- Small reusable SVG drawings (all viewBox width = 400, VI >= 22, EN >= 18) ---------- */
  function drawTreeCenter(cx, cy, isSun) {
    var s = '<g class="obj-plant">';
    if (isSun) s += '<circle cx="' + (cx + 42) + '" cy="' + (cy - 44) + '" r="14" fill="#facc15" stroke="#d97706" stroke-width="2"/>';
    else s += '<circle cx="' + (cx + 42) + '" cy="' + (cy - 44) + '" r="12" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="' + (cx - 34) + '" y="' + (cy + 34) + '" width="68" height="20" rx="6" fill="#d6a46c" stroke="#92400e" stroke-width="2"/>';
    s += '<path d="M' + cx + ',' + (cy + 34) + ' L' + cx + ',' + (cy + 48) + ' M' + cx + ',' + (cy + 39) + ' L' + (cx - 14) + ',' + (cy + 49) + ' M' + cx + ',' + (cy + 40) + ' L' + (cx + 14) + ',' + (cy + 49) + '" fill="none" stroke="#78350f" stroke-width="2.5"/>';
    s += '<line x1="' + cx + '" y1="' + (cy + 34) + '" x2="' + cx + '" y2="' + (cy - 18) + '" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + (cy - 22) + '" r="28" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '</g>';
    return s;
  }

  /** Simple animals drawn around (cx, cy). */
  function drawAnimal(kind, cx, cy) {
    var g = '<g class="obj-animal" transform="translate(' + cx + ' ' + cy + ')">';
    if (kind === 'cat') {
      g += '<path d="M40,18 Q62,8 54,-16" fill="none" stroke="#c2410c" stroke-width="7" stroke-linecap="round"/><ellipse cx="14" cy="20" rx="34" ry="20" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>';
      g += '<path d="M-42,-20 L-40,-40 L-26,-30 Z M-8,-20 L-10,-40 L-24,-30 Z" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/><circle cx="-25" cy="-12" r="20" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>';
      g += '<circle cx="-32" cy="-15" r="2.8" fill="#1e293b"/><circle cx="-18" cy="-15" r="2.8" fill="#1e293b"/><path d="M-29,-4 Q-25,0 -21,-4" fill="none" stroke="#1e293b" stroke-width="2"/><path d="M-4,38 V46 M30,37 V46" stroke="#c2410c" stroke-width="6" stroke-linecap="round"/>';
    } else {
      var duck = kind === 'duck', a = duck ? '#fef08a' : '#d6b38c', b = duck ? '#a16207' : '#78350f';
      g += '<path d="M34,6 L56,-8 L46,18 Z" fill="' + a + '" stroke="' + b + '" stroke-width="2.5"/><ellipse cx="8" cy="14" rx="36" ry="22" fill="' + a + '" stroke="' + b + '" stroke-width="2.5"/><circle cx="-26" cy="-16" r="' + (duck ? 17 : 15) + '" fill="' + a + '" stroke="' + b + '" stroke-width="2.5"/>';
      g += '<path d="' + (duck ? 'M-41,-20 L-60,-14 L-41,-9 Z' : 'M-40,-18 L-51,-14 L-40,-10 Z') + '" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/><circle cx="-29" cy="-19" r="2.8" fill="#1e293b"/><path d="M-4,10 Q14,28 32,8" fill="none" stroke="' + b + '" stroke-width="2.5"/><path d="M0,36 V46 M16,36 V46" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>';
    }
    return g + '</g>';
  }

  /* ---------- Hook: cây cà chua ngoài nắng được tưới nước, bón phân ---------- */
  var figHook = (function () {
    var s = '';
    s += drawTreeCenter(200, 96, true);
    s += '<circle class="obj-tomato" cx="188" cy="70" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    s += '<circle class="obj-tomato" cx="212" cy="76" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    s += '<circle class="obj-tomato" cx="200" cy="86" r="6" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    s += T(200, 178, 'Cây cà chua lấy thức ăn từ đâu?', 'Where does it get food?', { size: 22, weight: 800, fill: GREEN });
    return card(s, 222);
  })();

  /* ---------- Chain (4 items): sinh vật sống, con mèo, cây cam ban ngày, cây hô hấp đêm ngày ---------- */
  var picChain1 = (function () {
    var s = '';
    s += '<g class="obj-arrow-in">' + arr(28, 76, 124, 76, GREEN, 5) + '</g>';
    s += '<rect x="134" y="42" width="132" height="68" rx="14" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += T(200, 72, 'Sinh vật', 'Living thing', { size: 22, weight: 800, fill: BLUE });
    s += '<g class="obj-arrow-out">' + arr(276, 76, 372, 76, AMBER, 5) + '</g>';
    s += T(74, 138, 'Lấy vào', 'Taken in', { size: 22, weight: 800, fill: GREEN });
    s += T(326, 138, 'Thải ra', 'Given out', { size: 22, weight: 800, fill: AMBER });
    return card(s, 182);
  })();

  var picChain2 = (function () {
    var s = '';
    s += drawAnimal('cat', 200, 84);
    s += '<g class="obj-arrow-in">' + arr(108, 68, 134, 68, GREEN, 4) + '</g>';
    s += '<g class="obj-arrow-in">' + arr(108, 114, 134, 114, GREEN, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(262, 62, 280, 62, AMBER, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(262, 114, 286, 114, AMBER, 4) + '</g>';
    s += T(8, 62, 'Ô-xi', 'Oxygen', { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(8, 120, ['Nước,', 'thức ăn'], 'Water, food', { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(392, 62, 'Các-bô-níc', ['Carbon', 'dioxide'], { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    s += T(392, 128, 'Chất thải', 'Waste', { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    return card(s, 180);
  })();

  var picChain3 = (function () {
    var s = '';
    s += drawTreeCenter(200, 96, true);
    s += '<g class="obj-arrow-in">' + arr(122, 66, 162, 66, GREEN, 4) + '</g>';
    s += '<g class="obj-arrow-in">' + arr(130, 136, 160, 136, BLUE, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(236, 72, 294, 72, AMBER, 4) + '</g>';
    s += T(6, 62, 'Các-bô-níc', ['Carbon', 'dioxide'], { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(6, 132, ['Nước, chất', 'khoáng'], 'Water, minerals', { size: 20, weight: 800, fill: BLUE, anchor: 'start' });
    s += T(392, 72, 'Khí ô-xi', 'Oxygen', { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    return card(s, 196);
  })();

  var picChain4 = (function () {
    var s = '';
    s += drawTreeCenter(200, 90, false);
    s += '<g class="obj-arrow-in">' + arr(112, 72, 162, 72, GREEN, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(236, 72, 276, 72, AMBER, 4) + '</g>';
    s += T(8, 72, 'Khí ô-xi', 'Oxygen', { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(392, 72, 'Các-bô-níc', ['Carbon', 'dioxide'], { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    s += T(200, 174, 'Hô hấp cả ngày lẫn đêm', 'Respire day and night', { size: 22, weight: 800, fill: INK });
    return card(s, 214);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '<rect x="144" y="32" width="112" height="116" rx="16" fill="#334155" stroke="#0f172a" stroke-width="2.5"/><text x="200" y="110" text-anchor="middle" font-size="56" font-weight="800" fill="#fde68a">?</text>';
    s += '<g class="obj-arrow-in">' + arr(104, 58, 136, 58, GREEN, 4) + '</g><g class="obj-arrow-in">' + arr(104, 118, 136, 118, GREEN, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(262, 58, 280, 58, AMBER, 4) + '</g><g class="obj-arrow-out">' + arr(262, 122, 286, 122, AMBER, 4) + '</g>';
    s += T(8, 56, 'Khí ô-xi', 'Oxygen', { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(8, 116, ['Nước,', 'thức ăn'], 'Water, food', { size: 20, weight: 800, fill: GREEN, anchor: 'start' });
    s += T(392, 52, 'Các-bô-níc', ['Carbon', 'dioxide'], { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    s += T(392, 122, 'Phân', 'Faeces', { size: 20, weight: 800, fill: AMBER, anchor: 'end' });
    return card(s, 176);
  })();

  var figC2 = (function () {
    var s = '<rect x="112" y="16" width="176" height="150" rx="8" fill="#334155" stroke="#78350f" stroke-width="8"/>';
    s += '<path d="M178,118 H222 L216,156 H184 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/><path d="M200,118 V66 M200,96 Q178,92 172,76 Q194,74 200,96 M200,84 Q222,80 228,62 Q206,62 200,84" fill="#a3b18a" stroke="#6b8f5e" stroke-width="3.5"/>';
    s += '<circle cx="300" cy="92" r="6" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>';
    s += T(200, 196, 'Tủ kín và tối, nhiều ngày', 'Closed dark cupboard, many days', { size: 22, weight: 800, fill: INK, enSize: 17 });
    return card(s, 232);
  })();

  /* p1: find-error on An's duck diagram — DO NOT colour the wrong arrow differently! */
  var figP1 = (function () {
    var s = '';
    s += drawAnimal('duck', 204, 92);
    s += '<g class="obj-arrow-in">' + arr(116, 44, 138, 44, SLATE, 4) + '</g>';
    s += '<g class="obj-arrow-in">' + arr(116, 98, 138, 98, SLATE, 4) + '</g>';
    s += '<g class="obj-arrow-in">' + arr(116, 152, 138, 152, SLATE, 4) + '</g>';
    s += '<g class="obj-arrow-out">' + arr(268, 88, 292, 88, SLATE, 4) + '</g>';
    s += T(6, 48, 'Thức ăn', 'Food', { size: 20, weight: 700, fill: INK, anchor: 'start' });
    s += T(6, 102, 'Nước', 'Water', { size: 20, weight: 700, fill: INK, anchor: 'start' });
    s += T(6, 156, 'Các-bô-níc', ['Carbon', 'dioxide'], { size: 20, weight: 700, fill: INK, anchor: 'start' });
    s += T(392, 92, 'Chất thải', 'Waste', { size: 20, weight: 700, fill: INK, anchor: 'end' });
    return card(s, 210);
  })();

  /* p2: carp underwater */
  var figP2 = (function () {
    var s = '';
    s += '<rect x="20" y="20" width="360" height="120" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += '<g class="obj-fish"><ellipse cx="194" cy="80" rx="46" ry="22" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>';
    s += '<polygon points="238,80 264,60 264,100" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>';
    s += '<path d="M172,66 Q180,80 172,94" fill="none" stroke="#0c4a6e" stroke-width="3"/>';
    s += '<circle cx="160" cy="75" r="3.5" fill="#0f172a"/></g>';
    s += T(200, 174, 'Cá chép lấy khí ô-xi thế nào?', 'How does carp get oxygen?', { size: 22, weight: 800, fill: BLUE });
    return card(s, 214);
  })();

  /* p3: overcrowded goldfish tank without air pump (6 fish) */
  var figP3 = (function () {
    var s = '';
    s += '<rect x="44" y="22" width="312" height="122" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>';
    var pts = [[96, 62], [174, 58], [256, 64], [122, 108], [206, 112], [286, 104]];
    pts.forEach(function (pt) {
      s += '<g class="obj-fish"><ellipse cx="' + pt[0] + '" cy="' + pt[1] + '" rx="20" ry="10" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>';
      s += '<polygon points="' + (pt[0] + 19) + ',' + pt[1] + ' ' + (pt[0] + 30) + ',' + (pt[1] - 8) + ' ' + (pt[0] + 30) + ',' + (pt[1] + 8) + '" fill="#f97316"/></g>';
    });
    s += T(200, 176, 'Bể đông cá, không máy sục khí', 'Crowded tank, no air pump', { size: 22, weight: 800, fill: AMBER });
    return card(s, 216);
  })();

  /* p4: connect to s4-air (mango tree & sparrow sharing air) */
  var figP4 = (function () {
    var s = drawTreeCenter(96, 92, true) + drawAnimal('bird', 306, 92);
    s += '<g class="obj-arrow-out">' + arr(164, 70, 236, 70, GREEN, 4) + '</g><g class="obj-arrow-in">' + arr(236, 112, 164, 112, AMBER, 4) + '</g>';
    s += '<text x="200" y="60" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">?</text>';
    s += T(96, 176, 'Cây xoài', 'Mango tree', { size: 22, weight: 800, fill: GREEN });
    s += T(306, 176, 'Chim sẻ', 'Sparrow', { size: 22, weight: 800, fill: AMBER });
    return card(s, 212);
  })();

  /* a1: potted rose needing water */
  var figA1 = (function () {
    var s = '';
    s += drawTreeCenter(200, 94, true);
    s += '<circle class="obj-flower" cx="190" cy="68" r="7" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>';
    s += '<circle class="obj-flower" cx="212" cy="74" r="7" fill="#f43f5e" stroke="#9f1239" stroke-width="1.5"/>';
    s += T(200, 176, 'Nước đã đi đâu mất?', 'Where did the water go?', { size: 22, weight: 800, fill: BLUE });
    return card(s, 216);
  })();

  /* a2: clean, airy chicken coop */
  var figA2 = (function () {
    var s = '';
    s += '<polygon points="60,72 200,22 340,72" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>';
    s += '<rect x="76" y="72" width="248" height="74" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="104" y="90" width="52" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += '<rect x="244" y="90" width="52" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += T(200, 178, 'Chuồng gà thoáng và sạch', 'Airy and clean coop', { size: 22, weight: 800, fill: GREEN });
    return card(s, 218);
  })();

  /* ---------- Summary 4-box map ---------- */
  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var small = function (g, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + g + '</g>'; };
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Vào và ra', en: '1. In and out', v2: 'lúc nào cũng có', e2: 'all the time', pic: arr(38, 108, 84, 108, GREEN, 5) + '<circle cx="103" cy="108" r="15" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2.5"/>' + arr(122, 108, 168, 108, AMBER, 5) },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Động vật', en: '2. Animals', v2: 'ăn, uống, thở', e2: 'eat, drink, breathe', pic: small(drawAnimal('cat', 0, 0), 297, 108, 0.8) },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Cây ban ngày', en: '3. Plants (day)', v2: 'tự làm thức ăn', e2: 'make their own food', pic: small(drawTreeCenter(0, 0, true), 103, 306, 0.62) },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. Cây hô hấp', en: '4. Plants respire', v2: 'cả ngày lẫn đêm', e2: 'day and night', pic: small(drawTreeCenter(0, 0, false), 297, 306, 0.62) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 20, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 152, b.v2, b.e2, { size: 20, weight: 700, fill: INK }) + b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-body-exchange',
    version: 1,
    minutes: 25,
    summary: q('Mọi sinh vật đều lấy vào những thứ cần thiết từ môi trường và thải ra những thứ không cần; cây và động vật sống dựa vào nhau qua không khí.',
      'All living things take in what they need and give out waste; plants and animals depend on each other through the air.'),

    terms: [
      { vi: 'hô hấp', en: 'respiration', note: q('quá trình sinh vật lấy khí ô-xi và thải khí các-bô-níc cả ngày lẫn đêm', 'taking in oxygen and giving out carbon dioxide day and night') },
      { vi: 'chất khoáng', en: 'minerals', note: q('chất có trong đất hoà tan trong nước, được rễ cây hút lên', 'substances in soil dissolved in water and absorbed by plant roots') },
      { vi: 'khí các-bô-níc', en: 'carbon dioxide', note: q('khí do sinh vật thở ra và được lá cây dùng cùng ánh sáng để tạo thức ăn', 'gas breathed out by living things and used by leaves with light to make food') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 4: Thực vật và động vật lấy gì vào, thải gì ra', 'Grade 4 Science: What plants and animals take in and give out (Vietnamese)'),
        url: search('Khoa học lớp 4 nhu cầu sống của thực vật động vật lấy vào thải ra') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách cây và con vật lấy khí, nước và thức ăn (tiếng Anh)', 'How plants and animals take in air water food primary science (English)'),
        url: search('how plants and animals breathe water food primary science') }
    ],

    steps: {
      /* 1. HOOK (where plants get food from) */
      hook: {
        scenario: q('Bác nông dân tưới nước và bón phân cho cây cà chua trên luống đầy nắng. Cây cà chua lớn lên từng ngày và ra quả đỏ.',
          'A farmer waters and adds fertiliser to a tomato plant in bright sun. The plant grows taller and bears red fruit.'),
        figure: { svg: figHook, alt: q('Cây cà chua ngoài nắng có ba quả đỏ, hỏi cây lấy thức ăn từ đâu.', 'Tomato plant in sunlight with three red tomatoes, asking where it gets food.') },
        prompt: q('Cây cà chua có thức ăn để lớn lên bằng cách nào?', 'How does the tomato plant get food to grow?'),
        options: [
          { text: q('Tự tạo nhờ nắng, nước và các-bô-níc', 'Makes it from light, water, carbon dioxide') },
          { text: q('Ăn trực tiếp đất và phân qua bộ rễ', 'Eats soil and fertiliser via its roots') },
          { text: q('Hút sẵn thức ăn bay trong không khí', 'Takes ready-made food from the air') }
        ],
        answer: 0,
        reveal: q('Cây không ăn đất! Rễ hút nước và chất khoáng, lá lấy khí các-bô-níc; nhờ ánh sáng, cây tự làm ra thức ăn nuôi mình.',
          'Plants do not eat soil! Roots take in water and minerals, leaves take in carbon dioxide, and sunlight lets the plant make its own food.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Ghép mũi tên vào, ra:** chọn con bò, con cá hoặc cây đậu, rồi đặt từng thẻ vào nhóm đúng; sau đó vào mục **Đoán trước**.',
          '**Place in/out arrows:** pick the cow, fish, or bean plant, place each card in the right group, then open **Predict**.'),
        widget: 's4-body-exchange/arrows',
        tasks: [
          { id: 't-animal', auto: true, text: q('Đặt đúng ít nhất **5 thẻ** cho con bò hoặc con cá.', 'Place at least **5 cards** correctly for the cow or fish.') },
          { id: 't-plant', auto: true, text: q('Đặt đúng ít nhất **5 thẻ** cho cây đậu ban ngày hoặc ban đêm.', 'Place at least **5 cards** correctly for the bean plant.') },
          { id: 't-predict', auto: true, text: q('Vào mục **Đoán trước**, chọn dự đoán rồi xem sơ đồ cây ban đêm.', 'Open **Predict**, pick your guess, and view the night diagram.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Sơ đồ lấy vào và thải ra', 'In and out arrow diagrams'), items: [
            { svg: picChain1, alt: q('Mũi tên lấy vào đi tới sinh vật và mũi tên thải ra đi khỏi sinh vật.', 'Taken-in arrow pointing to a living thing and given-out arrow leaving it.'),
              text: q('Sinh vật sống luôn lấy vào thứ cần và thải ra thứ thừa.', 'Living things take in what they need and give out waste.') },
            { svg: picChain2, alt: q('Con mèo lấy vào khí ô-xi, nước, thức ăn; thải ra khí các-bô-níc và chất thải.', 'Cat taking in oxygen, water, food and giving out carbon dioxide and waste.'),
              text: q('Động vật lấy ô-xi, nước, thức ăn; thải các-bô-níc, nước tiểu, phân.', 'Animals take oxygen, water, food; give carbon dioxide, urine, faeces.') },
            { svg: picChain3, alt: q('Cây cam ban ngày lấy nước, chất khoáng, khí các-bô-níc và thải khí ô-xi.', 'Orange tree by day taking water, minerals, carbon dioxide and releasing oxygen.'),
              text: q('Ban ngày, cây dùng nước, khoáng, các-bô-níc, nắng tạo thức ăn, thải ô-xi.', 'By day, plants use water, minerals, carbon dioxide, sun to make food.') },
            { svg: picChain4, alt: q('Cây ban đêm lấy khí ô-xi và thải khí các-bô-níc khi hô hấp.', 'Plant at night taking in oxygen and giving out carbon dioxide during respiration.'),
              text: q('Cây cũng hô hấp ngày đêm: lấy khí ô-xi và thải khí các-bô-níc.', 'Plants also respire day and night: taking oxygen, giving carbon dioxide.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Chỉ phân và nước tiểu mới là chất thải.”** Sai rồi! Hơi thở chứa khí các-bô-níc và mồ hôi trên da cũng là thứ cơ thể thải ra.',
            '**“Only urine and faeces count as waste.”** Wrong! Exhaled breath carrying carbon dioxide and sweat on the skin are also released by the body.') },

          { type: 'check', question: { id: 's4bx-c1', type: 'mcq',
            prompt: q('Một sinh vật bí mật lấy vào và thải ra như trong hình. Đó có thể là sinh vật nào?', 'A mystery living thing takes in and gives out what the picture shows. Which one could it be?'),
            figure: { svg: figC1, alt: q('Hộp dấu hỏi: vào là khí ô-xi, nước, thức ăn; ra là khí các-bô-níc và phân.', 'Question-mark box: oxygen, water and food go in; carbon dioxide and faeces come out.') },
            options: [
              { text: q('Cây bưởi lúc trưa nắng', 'A pomelo tree at sunny noon'), feedback: q('Con nhìn hai mũi tên khí: lúc nắng to, cây thải ra nhiều khí nào?', 'Look at the two gas arrows. Which gas does a tree give out most in strong sun?') },
              { text: q('Con ếch bên bờ ao', 'A frog beside a pond'), correct: true, feedback: q('Đúng rồi. Con ếch hô hấp, uống, ăn và thải phân như mọi con vật.', 'Right. A frog respires, drinks, eats and passes faeces, as animals do.') },
              { text: q('Cây bưởi lúc nửa đêm', 'A pomelo tree at midnight'), feedback: q('Hai mũi tên khí thì khớp. Con xem tiếp các mũi tên còn lại có hợp với cây không.', 'The gas arrows fit. Now check whether the other arrows suit a tree.') }
            ],
            explain: q('Lấy khí ô-xi, thải khí các-bô-níc thì cả con vật lẫn cây ban đêm đều có. Nhưng chỉ con vật mới ăn thức ăn từ ngoài và thải phân.', 'Animals and plants at night both take in oxygen and give out carbon dioxide. But only animals eat food from outside and pass faeces.') } },

          { type: 'check', question: { id: 's4bx-c2', type: 'mcq',
            prompt: q('Chậu cây để trong tủ kín, tối nhiều ngày, vẫn được tưới nước, bón phân. Cây sẽ thế nào?', 'A potted plant stays in a closed, dark cupboard for many days, still watered and fertilised. What happens to it?'),
            figure: { svg: figC2, alt: q('Chậu cây lá nhạt màu đứng trong tủ kín, tối.', 'A pale-leaved potted plant inside a closed, dark cupboard.') },
            options: [
              { text: q('Yếu dần, vì trong tối cây ngừng hô hấp', 'It weakens, as plants stop respiring in the dark'), feedback: q('Ban đêm cũng tối. Con nhớ lại xem ban đêm cây có hô hấp không.', 'Night is dark too. Recall whether plants respire at night.') },
              { text: q('Vẫn lớn khoẻ, vì phân bón là thức ăn của cây', 'It grows well, as fertiliser is its food'), feedback: q('Phân bón cho cây chất khoáng. Còn thức ăn thì cây có từ đâu?', 'Fertiliser gives a plant minerals. Where does its food come from?') },
              { text: q('Yếu dần, vì không tự làm ra được thức ăn', 'It weakens, as it cannot make its food'), correct: true, feedback: q('Đúng rồi. Không có ánh sáng thì cây không làm ra thức ăn, dù đủ nước và chất khoáng.', 'Right. Without light a plant cannot make food, even with enough water and minerals.') }
            ],
            explain: q('Cây cần ánh sáng để tự làm ra thức ăn. Nước và phân bón không thay được ánh sáng, nên cây dùng hết phần dự trữ rồi yếu đi.', 'Plants need light to make their food. Water and fertiliser cannot replace light, so the plant uses up what it has stored and weakens.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Sinh vật lấy vào và thải ra; 2. Động vật lấy ô-xi, nước, thức ăn; 3. Cây ban ngày tạo thức ăn, thải ô-xi; 4. Cây hô hấp cả ngày lẫn đêm.',
            '4-box summary: 1. Living things exchange; 2. Animals take oxygen, water, food; 3. Plants make food and oxygen by day; 4. Plants respire day and night.'),
          caption: q('Bốn điều cần nhớ về lấy vào, thải ra ở cây và con vật.', 'Four key ideas on what plants and animals take in and give out.') },
        keyPoints: [
          { svg: picChain1, alt: q('Mũi tên lấy vào và thải ra quanh sinh vật.', 'In and out arrows around a living thing.'),
            text: q('Sinh vật nào cũng lấy vào, thải ra.', 'Every living thing takes in and gives out.') },
          { svg: picChain2, alt: q('Sơ đồ vào ra của động vật.', 'Animal in and out diagram.'),
            text: q('Động vật cần ô-xi, nước, thức ăn.', 'Animals need oxygen, water and food.') },
          { svg: picChain3, alt: q('Cây ban ngày lấy nước, khoáng, khí các-bô-níc và thải khí ô-xi.', 'Daytime plant diagram.'),
            text: q('Có nắng, cây tự làm ra thức ăn.', 'In sunlight, plants make their own food.') },
          { svg: picChain4, alt: q('Cây hô hấp ban đêm.', 'Nighttime plant respiration diagram.'),
            text: q('Cây hô hấp cả ngày lẫn đêm.', 'Plants respire day and night.') }
        ],
        links: [
          { lesson: 's4-air', note: q('Không khí quanh ta có cả khí ô-xi và khí các-bô-níc mà cây và động vật trao đổi hằng ngày.', 'Air around us contains both oxygen and carbon dioxide exchanged daily by plants and animals.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 's4bx-p1', type: 'mcq', kind: 'find-error',
            prompt: q('An vẽ sơ đồ lấy vào, thải ra của con vịt như trong hình. Mũi tên nào An vẽ sai chiều?', 'An drew this diagram of what a duck takes in and gives out. Which arrow points the wrong way?'),
            figure: { svg: figP1, alt: q('Sơ đồ con vịt do An vẽ: thức ăn, nước, khí các-bô-níc đi vào; chất thải đi ra.', 'An’s duck diagram: food, water and carbon dioxide go in; waste comes out.') },
            options: [
              { text: q('Mũi tên khí các-bô-níc', 'The carbon dioxide arrow'), correct: true, feedback: q('Đúng rồi. Con vịt thở ra khí các-bô-níc. Khí nó lấy vào là ô-xi.', 'Right. A duck breathes out carbon dioxide. The gas it takes in is oxygen.') },
              { text: q('Mũi tên chất thải', 'The waste arrow'), feedback: q('Phân đi ra khỏi con vịt. Vậy mũi tên này đúng chiều chưa?', 'Faeces leave the duck. So does this arrow point the right way?') },
              { text: q('Mũi tên nước', 'The water arrow'), feedback: q('Con vịt có uống nước không? Vậy nước phải đi vào hay đi ra?', 'Does a duck drink water? So should water go in or out here?') }
            ],
            explain: q('Con vật lấy vào khí ô-xi và thải ra khí các-bô-níc, nên mũi tên khí các-bô-níc phải hướng ra ngoài.', 'Animals take in oxygen and give out carbon dioxide, so the carbon dioxide arrow must point outwards.') },

          { id: 's4bx-p2', type: 'mcq', kind: 'explain',
            prompt: q('Cá chép ở dưới nước suốt ngày đêm. Nó lấy khí ô-xi bằng cách nào?', 'A carp stays under water day and night. How does it get oxygen?'),
            figure: { svg: figP2, alt: q('Hình con cá chép đang bơi trong nước ao với khe mang ở hai bên đầu.', 'Carp swimming in pond water showing gills on the side of its head.') },
            options: [
              { text: q('Không cần ô-xi, vì đã có nước thay không khí', 'It needs none, as water replaces air'), feedback: q('Con vật nào cũng cần khí ô-xi. Con tìm xem ô-xi có ở đâu trong ao.', 'Every animal needs oxygen. Think where in the pond there is some.') },
              { text: q('Lâu lâu nổi lên mặt nước thở như cá voi', 'It comes up now and then to breathe, like a whale'), feedback: q('Cá voi thở bằng phổi. Con nhìn hai bên đầu cá chép xem có bộ phận gì.', 'Whales breathe with lungs. Look at the sides of the carp’s head. What is there?') },
              { text: q('Lấy ô-xi tan trong nước khi nước chảy qua mang', 'It takes oxygen from water flowing over its gills'), correct: true, feedback: q('Đúng rồi. Trong nước có khí ô-xi hoà tan, và mang cá lấy được khí ấy.', 'Right. Water holds dissolved oxygen, and gills can take it in.') }
            ],
            explain: q('Trong nước có khí ô-xi hoà tan. Nước chảy qua mang, mang lấy khí ô-xi và thải khí các-bô-níc ra nước.', 'Water holds dissolved oxygen. As it flows over the gills, they take in oxygen and release carbon dioxide.') },

          { id: 's4bx-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thả quá nhiều cá vàng vào một bể nhỏ không có máy sục khí thì dễ thấy điều gì?', 'If too many goldfish go into a small tank with no air pump, what are you likely to see?'),
            figure: { svg: figP3, alt: q('Bể kính nhỏ có sáu con cá vàng bơi chen chúc, không có máy sục khí.', 'Small glass tank crowded with six goldfish and no air pump.') },
            options: [
              { text: q('Cá ngoi lên mặt nước, vì thiếu khí các-bô-níc', 'Fish rise to the top, short of carbon dioxide'), feedback: q('Cá lấy vào khí nào và thải ra khí nào? Con xem khí nào sẽ cạn dần.', 'Which gas do fish take in, and which do they give out? Which will run low?') },
              { text: q('Cá ngoi lên mặt nước, vì thiếu khí ô-xi', 'Fish rise to the top, short of oxygen'), correct: true, feedback: q('Đúng rồi. Nhiều cá cùng hô hấp nên khí ô-xi tan trong nước cạn nhanh.', 'Right. With many fish respiring, the oxygen in the water runs low fast.') },
              { text: q('Cá vẫn khoẻ, vì ô-xi trong nước không bao giờ hết', 'Fish stay well, as oxygen in water never runs out'), feedback: q('Mỗi con cá đều lấy bớt khí ô-xi trong nước. Nhiều con cùng lấy thì sao?', 'Each fish uses some oxygen from the water. What if many do so together?') }
            ],
            explain: q('Nhiều cá cùng lấy khí ô-xi nên nước thiếu dần, cá phải ngoi lên gần mặt nước. Máy sục khí đưa thêm ô-xi vào nước.', 'Many fish use the oxygen, so it runs low and they rise towards the surface. An air pump puts more oxygen into the water.') },

          { id: 's4bx-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Không khí: chim sẻ hít khí ô-xi suốt ngày. Lúc trời nắng, cây xoài trong vườn giúp chim bằng cách nào?', 'Connecting to the Air lesson: a sparrow breathes in oxygen all day. How does the mango tree help it in the sunshine?'),
            figure: { svg: figP4, alt: q('Cây xoài ngoài nắng và chim sẻ, giữa hai bên là hai mũi tên khí đi hai chiều.', 'A mango tree in the sun and a sparrow, with two gas arrows going both ways between them.') },
            options: [
              { text: q('Cây thải khí ô-xi ra không khí', 'The tree gives out oxygen into the air'), correct: true, feedback: q('Đúng rồi. Khi có nắng, cây làm ra thức ăn và thải khí ô-xi; chim hít khí ấy.', 'Right. In sunlight the tree makes food and gives out oxygen, which the bird breathes in.') },
              { text: q('Cây không bao giờ dùng tới khí ô-xi', 'The tree never uses any oxygen'), feedback: q('Con nhớ lại cây ban đêm lấy khí nào vào. Cây có dùng khí ô-xi không?', 'Recall which gas a plant takes in at night. Does it use oxygen?') },
              { text: q('Cây đổi chất khoáng trong đất thành ô-xi', 'The tree turns soil minerals into oxygen'), feedback: q('Chất khoáng rễ hút lên để nuôi cây. Con nghĩ tới việc lá làm khi có nắng.', 'Minerals from the roots help the tree grow. Think what the leaves do in sunlight.') }
            ],
            explain: q('Lúc nắng, cây lấy khí các-bô-níc để làm thức ăn và thải khí ô-xi. Chim lấy khí ô-xi và thải khí các-bô-níc, cây lại dùng được.', 'In sunlight, the tree takes in carbon dioxide to make food and gives out oxygen. The bird takes in oxygen and gives out carbon dioxide, which the tree can use.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Hiểu rõ cây và con vật lấy gì vào, thải gì ra giúp con chăm cây xanh tốt và giữ chuồng nuôi sạch thoáng.',
          'Knowing what plants and animals take in and give out helps you care for plants and keep animal pens healthy.'),
        questions: [
          { id: 's4bx-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Sáng tưới đẫm chậu hoa hồng. Chiều nắng to, đất đã khô dù chậu không rò nước. Phần lớn nước đã đi đâu?', 'You water a potted rose well in the morning. By the hot afternoon the soil is dry, though the pot does not leak. Where did most of the water go?'),
            figure: { svg: figA1, alt: q('Chậu hoa hồng ngoài nắng có hai bông hoa đỏ, hỏi nước đã đi đâu.', 'Potted rose in sunlight with two red flowers, asking where the water went.') },
            options: [
              { text: q('Nằm lại hết trong thân và cánh hoa', 'It all stayed in the stem and petals'), feedback: q('Nếu vậy cây phải nặng thêm đúng bằng số nước đã tưới. Con xem lá có làm gì với nước.', 'Then the plant would gain as much weight as the water poured in. What do leaves do with water?') },
              { text: q('Biến thành chất khoáng cho rễ hút', 'It turned into minerals for the roots'), feedback: q('Chất khoáng có sẵn trong đất, tan vào nước. Nước có biến thành chất khoáng không?', 'Minerals are in the soil already and dissolve in water. Does water turn into them?') },
              { text: q('Bay hơi vào không khí, qua lá và mặt đất', 'It went into the air, from the leaves and soil'), correct: true, feedback: q('Đúng rồi. Rễ hút nước lên, lá thoát hơi nước ra; mặt đất cũng bay hơi.', 'Right. Roots draw water up and leaves let vapour out; the soil dries too.') }
            ],
            explain: q('Cây chỉ giữ lại một phần nhỏ nước. Phần lớn thoát ra qua lá và bay hơi từ mặt đất, nên trời nắng phải tưới lại.', 'A plant keeps only a little of the water. Most leaves through the leaves and dries off the soil, so in hot weather you water again.') },

          { id: 's4bx-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao chuồng gà cần thoáng gió và được dọn phân thường xuyên?', 'Why should a chicken coop be airy and have its droppings cleared often?'),
            figure: { svg: figA2, alt: q('Chuồng gà có mái che, hai cửa sổ thoáng gió.', 'A roofed chicken coop with two open windows.') },
            options: [
              { text: q('Để gà thôi thải ra khí các-bô-níc', 'So chickens stop giving out carbon dioxide'), feedback: q('Gà còn sống thì có lúc nào ngừng hô hấp không?', 'Does a living chicken ever stop respiring?') },
              { text: q('Để có đủ khí ô-xi và bớt chất thải', 'So there is enough oxygen and less waste'), correct: true, feedback: q('Đúng rồi. Gió đưa khí ô-xi vào, đẩy khí thải ra; dọn phân cho chuồng sạch.', 'Right. Fresh air brings oxygen in and carries waste gases out; clearing droppings keeps it clean.') },
              { text: q('Để gà lấy chất khoáng có trong gió', 'So chickens take minerals from the wind'), feedback: q('Con nhớ lại: gà lấy vào khí nào khi hít thở?', 'Recall: which gas does a chicken take in when it breathes?') }
            ],
            explain: q('Gà luôn lấy khí ô-xi, thải khí các-bô-níc và phân. Chuồng thoáng, sạch thì gà đủ ô-xi và ít bị bệnh hơn.', 'Chickens always take in oxygen and give out carbon dioxide and droppings. In an airy, clean coop they get enough oxygen and fall ill less.') }
        ],
        mission: q('**Thử ở nhà:** quan sát một chậu cây hoặc thú cưng ở nhà, rồi vẽ nhanh sơ đồ mũi tên ghi 2 thứ nó lấy vào và 2 thứ nó thải ra.',
          '**Try at home:** observe a potted plant or a pet at home, then sketch a quick arrow diagram showing 2 things it takes in and 2 things it gives out.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-animal', front: q('Động vật lấy vào những thứ nào và thải ra những thứ nào?', 'What do animals take in and give out?'),
            back: q('Lấy vào: khí ô-xi, nước, thức ăn. Thải ra: khí các-bô-níc, nước tiểu, phân.', 'Taken in: oxygen, water, food. Given out: carbon dioxide, urine, faeces.') },
          { id: 'r-plant-food', front: q('Cây lấy thức ăn từ đất hay tự tạo ra?', 'Do plants eat soil or make their own food?'),
            back: q('Cây tự tạo thức ăn nhờ ánh sáng, nước, chất khoáng và khí các-bô-níc.', 'Plants make their own food using sunlight, water, minerals, and carbon dioxide.') },
          { id: 'r-plant-night', front: q('Ban đêm không có nắng, cây lấy vào và thải ra khí gì?', 'At night without sun, which gases do plants take in and give out?'),
            back: q('Cây vẫn hô hấp: lấy vào khí ô-xi và thải ra khí các-bô-níc.', 'Plants still respire: taking in oxygen and giving out carbon dioxide.') },
          { id: 'r-fish', front: q('Cá sống dưới nước lấy khí ô-xi bằng cách nào?', 'How do fish underwater take in oxygen?'),
            back: q('Cá dùng mang lấy khí ô-xi hoà tan có sẵn trong nước.', 'Fish use gills to take in dissolved oxygen from water.') },
          { id: 'r-together', front: q('Vì sao cây xanh và động vật sống dựa vào nhau qua không khí?', 'Why do plants and animals depend on each other through the air?'),
            back: q('Ban ngày cây dùng khí các-bô-níc và thải khí ô-xi; động vật dùng khí ô-xi và thải khí các-bô-níc.', 'By day plants use carbon dioxide and release oxygen; animals use oxygen and release carbon dioxide.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
