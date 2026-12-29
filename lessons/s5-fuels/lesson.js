/* CHỜ ĐỐI CHIẾU SGK
 * s5-fuels — Bếp nhà ta đốt gì để nấu? (Khoa học 5 · Năng lượng chất đốt).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /** Small drawings reused in the figures; (x, y) is the middle. */
  function icon(kind, x, y, k) {
    var g = '<g class="ic-' + kind + '" transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">';
    if (kind === 'flame') g += '<path d="M0,-26 Q22,0 14,16 Q0,30 -14,16 Q-22,0 0,-26 Z" fill="#f97316"/><path d="M0,-4 Q10,8 6,16 Q0,22 -6,16 Q-10,8 0,-4 Z" fill="#fde047"/>';
    if (kind === 'wood') g += '<g stroke="#78350f" stroke-width="2"><rect x="-32" y="6" width="58" height="15" rx="7" fill="#b45309"/><rect x="-24" y="-11" width="58" height="15" rx="7" fill="#d97706"/><circle cx="26" cy="13" r="7" fill="#fde68a"/><circle cx="34" cy="-4" r="7" fill="#fde68a"/></g>';
    if (kind === 'coal') g += '<path d="M-30,20 L-24,2 L-8,-4 L2,-16 L20,-8 L32,8 L28,20 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/><path d="M-14,6 L-4,2 M8,-4 L18,4" stroke="#94a3b8" stroke-width="2.5"/>';
    if (kind === 'can') g += '<path d="M-20,-14 H4 L20,-2 V24 H-20 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/><path d="M-14,-14 V-24 H2 V-14" fill="none" stroke="#7f1d1d" stroke-width="4"/><path d="M0,0 Q9,11 0,17 Q-9,11 0,0 Z" fill="#fde68a"/>';
    if (kind === 'bottle') g += '<rect x="-20" y="-16" width="40" height="42" rx="12" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/><path d="M-9,-16 V-26 H9 V-16" fill="none" stroke="#1e293b" stroke-width="4"/>';
    if (kind === 'pot') g += '<rect x="-30" y="-12" width="60" height="32" rx="6" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/><path d="M-40,-4 H-30 M30,-4 H40" stroke="#1e293b" stroke-width="5"/>';
    if (kind === 'lid') g += '<path d="M-34,0 Q0,-16 34,0 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2.5"/><circle cy="-11" r="4.5" fill="#1e293b"/>';
    if (kind === 'window') g += '<rect x="-34" y="-28" width="68" height="56" fill="#bae6fd" stroke="#334155" stroke-width="3"/><path d="M-34,-28 L-54,-18 V38 L-34,28 Z M34,-28 L54,-18 V38 L34,28 Z" fill="#fde68a" stroke="#334155" stroke-width="2.5"/><path d="M-22,-6 H14 Q24,-6 20,-14 M-22,8 H22" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>';
    if (kind === 'tree') g += '<rect x="-5" y="4" width="10" height="24" fill="#92400e"/><circle cy="-10" r="20" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>';
    if (kind === 'stump') g += '<path d="M-14,28 L-11,4 H11 L14,28 Z" fill="#92400e" stroke="#78350f" stroke-width="2"/><ellipse cy="4" rx="11" ry="4" fill="#fde68a" stroke="#78350f" stroke-width="2"/>';
    if (kind === 'sprout') g += '<path d="M0,28 V8" stroke="#15803d" stroke-width="3.5"/><path d="M0,12 Q-16,8 -14,-4 Q0,-2 0,12 Q14,8 14,-6 Q0,-4 0,12 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>';
    return g + '</g>';
  }

  /* ---------- Hook figure: electric stove & unknown power source ---------- */
  var figElectric = (function () {
    var s = '';
    s += '<rect x="24" y="34" width="142" height="72" rx="10" fill="#334155"/>';
    s += '<circle cx="95" cy="70" r="24" fill="#ef4444" opacity="0.85"/>';
    s += T(95, 134, 'Bếp điện', 'Electric stove', { size: 22, weight: 800, fill: INK });
    s += '<path d="M166 70 L234 70" stroke="#0284c7" stroke-width="5" stroke-dasharray="8 6"/>';
    s += '<rect x="234" y="28" width="142" height="84" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>';
    s += '<text x="305" y="80" text-anchor="middle" font-size="30" font-weight="800" fill="' + BLUE + '">?</text>';
    s += T(305, 134, 'Nguồn điện', 'Power source', { size: 22, weight: 800, fill: INK });
    return card(s, 178);
  })();

  /* ---------- Chain (4 visual cards) ---------- */
  var picChain1 = (function () {
    var s = icon('wood', 200, 88) + icon('flame', 200, 48, 1.2) + KL.svg.arrow(158, 60, 116, 60, RED, 4) + KL.svg.arrow(242, 60, 284, 60, AMBER, 4);
    s += icon('pot', 66, 56) + '<path d="M52,34 q6,-8 0,-16 M66,34 q6,-8 0,-16 M80,34 q6,-8 0,-16" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="334" cy="56" r="20" fill="#fef08a" stroke="' + AMBER + '" stroke-width="2.5"/><path d="M334,22 V28 M334,84 V90 M300,56 H306 M362,56 H368 M310,32 L315,37 M353,75 L358,80 M358,32 L353,37 M315,75 L310,80" stroke="' + AMBER + '" stroke-width="3"/>';
    s += T(66, 128, 'Nóng', 'Heat', { size: 22, weight: 800, fill: RED }) + T(334, 128, 'Sáng', 'Light', { size: 22, weight: 800, fill: AMBER });
    return card(s, 164);
  })();

  var picChain2 = (function () {
    var s = '';
    [['Rắn', 'Solid', '#fef3c7', '#b45309', 'wood'], ['Lỏng', 'Liquid', '#e0f2fe', '#075985', 'can'], ['Khí', 'Gas', '#ede9fe', PURPLE, 'bottle']].forEach(function (c, i) {
      var x = 72 + i * 128;
      s += '<rect x="' + (x - 58) + '" y="12" width="116" height="138" rx="10" fill="' + c[2] + '" stroke="' + c[3] + '" stroke-width="2"/>' + icon(c[4], x, 58) + T(x, 114, c[0], c[1], { size: 22, weight: 800, fill: c[3] });
    });
    return card(s, 162);
  })();

  var picChain3 = (function () {
    var s = '<rect width="400" height="78" fill="#e0f2fe"/><rect y="78" width="400" height="90" fill="#d6d3d1"/>';
    s += icon('tree', 52, 50) + icon('sprout', 96, 50) + icon('coal', 66, 124);
    s += T(252, 34, 'Rừng: trồng lại được', 'Forest: can be replanted', { size: 22, weight: 800, fill: GREEN }) + T(252, 118, 'Than, dầu: rất lâu', 'Coal, oil: take ages', { size: 22, weight: 800, fill: INK });
    return card(s, 168);
  })();

  var picChain4 = (function () {
    var s = icon('pot', 104, 62) + icon('lid', 104, 48) + icon('flame', 92, 98, 0.5) + icon('flame', 116, 98, 0.5) + icon('window', 300, 58);
    s += T(104, 142, 'Tiết kiệm', 'Use less', { size: 22, weight: 800, fill: GREEN }) + T(300, 142, 'Thoáng khí', 'Fresh air', { size: 22, weight: 800, fill: BLUE });
    return card(s, 178);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '<rect x="10" y="12" width="380" height="126" rx="12" fill="#ffffff" stroke="#64748b" stroke-width="2.5" stroke-dasharray="8 6"/>';
    s += icon('wood', 74, 56) + icon('coal', 200, 56) + icon('can', 326, 54);
    s += T(74, 106, 'Củi', 'Firewood', { size: 22, weight: 800, fill: INK }) + T(200, 106, 'Than đá', 'Coal', { size: 22, weight: 800, fill: INK }) + T(326, 106, 'Dầu hoả', 'Paraffin', { size: 22, weight: 800, fill: INK });
    return card(s, 150);
  })();

  var figC2 = (function () {
    var s = '', k;
    for (k = 0; k < 9; k++) s += '<rect x="' + (46 + (k % 3) * 36) + '" y="' + (62 + Math.floor(k / 3) * 15) + '" width="35" height="14" rx="6" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>';
    s += icon('flame', 100, 46, 0.5);
    s += '<g stroke="#78350f" stroke-width="2" fill="#b45309"><rect x="246" y="92" width="110" height="14" rx="6"/><rect x="246" y="78" width="110" height="13" rx="6" transform="rotate(24 301 84)"/><rect x="246" y="78" width="110" height="13" rx="6" transform="rotate(-24 301 84)"/></g>' + icon('flame', 301, 48, 1.3);
    s += T(100, 134, 'Xếp khít', 'Packed tight', { size: 22, weight: 800, fill: INK }) + T(301, 134, 'Xếp thưa', 'With gaps', { size: 22, weight: 800, fill: INK });
    return card(s, 170);
  })();

  var figP1 = (function () {
    var s = icon('bottle', 96, 78, 1.3) + '<path d="M70,30 q10,-10 20,0 t20,0 M88,16 q10,-10 20,0 t20,0" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/>';
    s += '<rect x="272" y="30" width="60" height="80" rx="8" fill="#ffffff" stroke="#475569" stroke-width="3"/><rect x="288" y="48" width="28" height="44" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/><path d="M288,70 H316" stroke="#475569" stroke-width="2.5"/>';
    s += T(96, 142, 'Mùi ga', 'Smell of gas', { size: 22, weight: 800, fill: RED }) + T(302, 142, 'Công tắc quạt', 'Fan switch', { size: 22, weight: 800, fill: INK });
    return card(s, 178);
  })();

  var figP2 = (function () {
    var s = '<path d="M10,96 H390" stroke="#92400e" stroke-width="4"/>' + icon('stump', 64, 68) + icon('stump', 118, 68) + icon('sprout', 206, 68) + icon('tree', 330, 52, 1.5);
    s += KL.svg.arrow(146, 64, 180, 64, INK, 4) + KL.svg.arrow(240, 64, 282, 64, INK, 4);
    s += T(92, 126, 'Chặt lấy củi', 'Cut for wood', { size: 22, weight: 800, fill: INK }) + T(290, 126, 'Cây non lớn lên', 'Young tree grows', { size: 22, weight: 800, fill: GREEN });
    return card(s, 162);
  })();

  var figP3 = (function () {
    function bowl(x, r, water) {
      var g = '<path d="M' + (x - 62) + ',50 H' + (x + 62) + ' Q' + (x + 54) + ',112 ' + x + ',112 Q' + (x - 54) + ',112 ' + (x - 62) + ',50 Z" fill="' + (water ? '#bae6fd' : '#ffffff') + '" stroke="#475569" stroke-width="3"/>';
      [[-30, 66], [-10, 66], [10, 66], [30, 66], [-20, 82], [0, 82], [20, 82], [0, 98]].forEach(function (p) { g += '<circle cx="' + (x + p[0]) + '" cy="' + p[1] + '" r="' + r + '" fill="#65a30d" stroke="#3f6212" stroke-width="1.5"/>'; });
      return g;
    }
    var s = bowl(96, 5, false) + KL.svg.arrow(176, 78, 224, 78, INK, 4) + bowl(304, 9, true);
    s += T(96, 142, 'Đậu khô', 'Dry beans', { size: 22, weight: 800, fill: INK }) + T(304, 142, 'Ngâm qua đêm', 'Soaked overnight', { size: 22, weight: 800, fill: BLUE });
    return card(s, 178);
  })();

  var figP4 = (function () {
    function stove(x) { return '<rect x="' + (x - 44) + '" y="72" width="88" height="22" rx="6" fill="#334155"/><ellipse cx="' + x + '" cy="72" rx="26" ry="5" fill="#ef4444"/>'; }
    var s = '<rect x="20" y="56" width="66" height="44" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/><path d="M30,56 V20 H48 V56" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>' + icon('coal', 66, 84, 0.5);
    s += '<path d="M88,82 H98" stroke="#0284c7" stroke-width="4"/>' + stove(144);
    s += '<path d="M222,96 L234,56 H284 L272,96 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.5"/><path d="M228,76 H278 M250,56 L240,96 M267,56 L257,96" stroke="#bfdbfe" stroke-width="2"/><circle cx="246" cy="30" r="13" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>';
    s += '<path d="M280,82 H296" stroke="#0284c7" stroke-width="4"/>' + stove(340);
    s += T(100, 128, 'Nhà An', 'An’s home', { size: 22, weight: 800, fill: INK }) + T(300, 128, 'Nhà Hoa', 'Hoa’s home', { size: 22, weight: 800, fill: INK });
    return card(s, 164);
  })();

  var figA1 = (function () {
    var s = '<path d="M0,74 H400" stroke="#92400e" stroke-width="4"/><rect x="16" y="30" width="92" height="44" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/><path d="M8,32 L62,8 L116,32 Z" fill="#b45309"/>';
    s += '<rect x="136" y="80" width="112" height="44" rx="20" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/><path d="M62,74 V104 H136" fill="none" stroke="#78350f" stroke-width="6"/><path d="M192,80 V50 H300" fill="none" stroke="#16a34a" stroke-width="6"/>';
    s += '<rect x="300" y="52" width="80" height="22" rx="5" fill="#334155"/>' + icon('flame', 340, 40, 0.6);
    s += T(70, 152, 'Chuồng lợn', 'Pig shed', { size: 22, weight: 800, fill: INK }) + T(192, 152, 'Hầm ủ', 'Tank', { size: 22, weight: 800, fill: GREEN }) + T(334, 152, 'Bếp', 'Stove', { size: 22, weight: 800, fill: INK });
    return card(s, 188);
  })();

  var figA2 = (function () {
    var s = '<rect x="20" y="14" width="360" height="118" fill="#f1f5f9" stroke="#334155" stroke-width="5"/>';
    s += '<rect x="46" y="40" width="50" height="90" fill="#92400e" stroke="#451a03" stroke-width="2.5"/><circle cx="86" cy="88" r="4" fill="#fde047"/><rect x="292" y="34" width="62" height="52" fill="#64748b" stroke="#334155" stroke-width="3"/><path d="M323,34 V86" stroke="#334155" stroke-width="3"/>';
    s += '<path d="M168,100 H232 L222,130 H178 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5"/><g fill="#1e293b"><circle cx="184" cy="96" r="9"/><circle cx="200" cy="93" r="9"/><circle cx="216" cy="96" r="9"/></g><circle cx="192" cy="95" r="5" fill="#f97316"/><circle cx="209" cy="95" r="5" fill="#f97316"/>';
    return card(s + T(200, 160, 'Cửa đóng kín, than hồng', 'Shut room, glowing charcoal', { size: 22, weight: 800, fill: RED }), 196);
  })();

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10,  y: 12,  col: AMBER, bg: '#fef3c7', vi: '1. Khi cháy',    en: '1. Burning',    v2: 'toả nhiệt, sáng',  e2: 'heat and light', pic: icon('wood', 103, 124) + icon('flame', 103, 90, 0.9) },
      { x: 204, y: 12,  col: BLUE,  bg: '#e0f2fe', vi: '2. Ba thể',      en: '2. Three states', v2: 'đều cần ô-xi', e2: 'all need oxygen', pic: icon('wood', 240, 102, 0.75) + icon('can', 300, 100, 0.9) + icon('bottle', 354, 100, 0.9) },
      { x: 10,  y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Tiết kiệm',   en: '3. Save fuel',  v2: 'lửa nhỏ, đậy nắp', e2: 'low flame, lid on', pic: icon('pot', 103, 300) + icon('lid', 103, 286) + icon('flame', 92, 334, 0.45) + icon('flame', 114, 334, 0.45) },
      { x: 204, y: 214, col: RED,   bg: '#fee2e2', vi: '4. An toàn',     en: '4. Stay safe',  v2: 'bếp thoáng khí',   e2: 'keep rooms airy', pic: icon('window', 297, 304, 0.95) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 30, b.vi, b.en, { size: 20, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 156, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-fuels',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết ba thể chất đốt, hiểu cháy cần khí ô-xi, dùng chất đốt tiết kiệm và an toàn.',
      'Identify three fuel states, see that burning needs oxygen, and use fuels sparingly and safely.'),

    terms: [
      { vi: 'chất đốt', en: 'fuel', note: q('vật khi cháy toả nhiệt và phát sáng để nấu ăn, chạy xe, phát điện', 'a material that gives heat and light when burning for cooking, transport, or power') },
      { vi: 'khí ô-xi', en: 'oxygen', note: q('chất khí trong không khí giúp chất đốt cháy được', 'the gas in air that fuels need in order to burn') },
      { vi: 'khí sinh học', en: 'biogas', note: q('chất đốt thể khí tạo ra khi ủ kín chất thải chăn nuôi', 'a gas fuel made by sealing livestock waste in a tank') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Khoa học 5: Năng lượng chất đốt', 'Grade 5 Science: Fuel energy (Vietnamese)'),
        url: search('Khoa học lớp 5 năng lượng chất đốt an toàn tiết kiệm') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Năng lượng chất đốt (tiếng Anh)', 'Fuels and burning safety (English)'),
        url: search('fuels solid liquid gas oxygen burning primary science') }
    ],

    steps: {
      hook: {
        scenario: q('Nhà Nam nấu cơm bằng bếp điện, trong bếp không có bình ga hay bó củi nào.',
          'Nam’s family cooks rice on an electric stove, with no gas bottle or firewood in the kitchen.'),
        figure: { svg: figElectric, alt: q('Bếp điện nối dây điện tới nguồn điện có dấu hỏi chấm.', 'An electric stove wired to a power source marked with a question mark.') },
        prompt: q('Bếp điện nhà Nam có thể liên quan tới chất đốt ở đâu đó không?',
          'Could Nam’s electric stove still involve fuels somewhere?'),
        options: [
          { text: q('Không, bếp điện không dùng chất đốt', 'No, electric stoves use no fuel') },
          { text: q('Có thể, vì có nhà máy điện đốt than', 'Maybe, some power stations burn coal') },
          { text: q('Có, vì bếp nóng là có lửa cháy', 'Yes, a hot stove has a flame inside') }
        ],
        answer: 1,
        reveal: q('Bếp điện nóng lên nhờ dòng điện, không có lửa. Nhưng điện có thể đến từ nhà máy đốt than đá hoặc khí đốt.',
          'An electric stove heats up with electricity, not a flame. But that electricity may come from a power station burning coal or gas.')
      },

      explore: {
        intro: q('**Bếp đun an toàn:** xem cỡ lửa, nắp nồi và cửa sổ làm thay đổi điều gì, xếp 6 thẻ chất đốt rồi thử **Đoán trước**.',
          '**Safe kitchen test:** see what the flame, lid and window change, sort 6 fuel cards, then try **Predict**.'),
        widget: 's5-fuels/kitchen',
        tasks: [
          { id: 't-save', auto: true, text: q('Bấm **Đun thử** với ít nhất hai cách, tìm cách tốn ít chất đốt nhất.', 'Tap **Test boil** for at least two ways and find the one that uses least fuel.') },
          { id: 't-sort', auto: true, text: q('Vào **Xếp 6 chất đốt**, xếp đúng cả 6 thẻ vào ba nhóm rắn, lỏng, khí.', 'Open **Sort 6 fuels** and place all 6 cards in solid, liquid, or gas.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán nước nồi nào nóng hơn rồi bấm xem kết quả.', 'Open **Predict**, guess which water is hotter, then see the result.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn điều cần hiểu về chất đốt', 'Four key ideas about fuels'), items: [
            { svg: picChain1, alt: q('Củi cháy làm nồi nóng lên và toả ánh sáng.', 'Burning wood heats a pot and gives light.'),
              text: q('Chất đốt cháy toả nhiệt, phát sáng để nấu ăn, chạy xe, phát điện.', 'Burning fuels give heat and light for cooking, vehicles, and power.') },
            { svg: picChain2, alt: q('Củi: rắn. Can xăng dầu: lỏng. Bình ga: khí.', 'Firewood: solid. Fuel can: liquid. Gas bottle: gas.'),
              text: q('Có chất đốt rắn, lỏng, khí; cháy nào cũng cần khí ô-xi.', 'Fuels are solid, liquid, or gas; all burning needs oxygen.') },
            { svg: picChain3, alt: q('Cây lớn và cây non trên mặt đất, than đá nằm sâu bên dưới.', 'A big tree and a young one above ground, coal deep below.'),
              text: q('Than, dầu, khí hình thành rất lâu; rừng lấy củi thì trồng lại được.', 'Coal, oil and gas take ages to form; forests can be replanted.') },
            { svg: picChain4, alt: q('Nồi đậy nắp trên lửa nhỏ và cửa sổ mở có gió.', 'A pot with its lid on a small flame, and an open window.'),
              text: q('Đốt tạo khí và khói; luôn dùng tiết kiệm và giữ thoáng khí.', 'Burning makes gas and smoke; always save fuel and keep air fresh.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Lửa càng to càng lợi, không phí.”** Sai! Lửa trùm ra ngoài đáy nồi làm nóng cả không khí quanh bếp, vừa tốn chất đốt vừa dễ gây bỏng.',
            '**“A wider flame never wastes fuel.”** Wrong! Flames that go past the pot heat the air around it. This wastes fuel and can burn people.') },

          { type: 'callout', kind: 'warning', text: q('**An toàn:** trẻ em không tự bật bếp hay chạm bật lửa. Ngửi mùi ga: không bật tắt công tắc, ra ngoài ngay và báo người lớn.',
            '**Safety:** children never light stoves or touch lighters. If you smell gas, touch no switches, go outside at once, and tell an adult.') },

          { type: 'check', question: { id: 's5fu-c1', type: 'mcq',
            prompt: q('Minh gom củi, than đá và dầu hoả thành nhóm “chất đốt cùng một thể”. Thứ nào phải bỏ ra khỏi nhóm?', 'Minh puts firewood, coal and paraffin in one group, “fuels in the same state”. Which one must leave the group?'),
            figure: { svg: figC1, alt: q('Khung nhóm của Minh gồm củi, than đá và dầu hoả.', 'Minh’s group: firewood, coal and paraffin.') },
            options: [
              { text: q('Củi', 'Firewood'), feedback: q('Củi giữ nguyên hình khi con đặt xuống. Còn thứ nào cũng như vậy?', 'Firewood keeps its shape when you put it down. Which other one does too?') },
              { text: q('Dầu hoả', 'Paraffin'), correct: true, feedback: q('Đúng rồi. Dầu hoả rót được, ở thể lỏng; củi và than đá ở thể rắn.', 'Right. Paraffin can be poured, so it is a liquid; firewood and coal are solids.') },
              { text: q('Than đá', 'Coal'), feedback: q('Than đá màu đen nhưng ta đang xét thể. Than có rót được không?', 'Coal is black, but we are looking at its state. Can you pour coal?') }
            ],
            explain: q('Củi và than đá đều ở thể rắn. Dầu hoả ở thể lỏng nên không cùng nhóm.', 'Firewood and coal are both solids. Paraffin is a liquid, so it does not fit.') } },

          { type: 'check', question: { id: 's5fu-c2', type: 'mcq',
            prompt: q('Hai bếp có số củi và độ khô như nhau. Vì sao củi xếp thưa cháy tốt hơn?', 'Two stoves have the same amount of equally dry wood. Why does wood with gaps burn better?'),
            figure: { svg: figC2, alt: q('Bếp xếp củi khít cháy yếu, bếp xếp củi thưa cháy to.', 'The tight stack burns weakly; the stack with gaps burns well.') },
            options: [
              { text: q('Củi xếp thưa thì nhẹ nên dễ cháy hơn', 'Wood with gaps is lighter, so it burns easily'), feedback: q('Số củi hai bếp bằng nhau. Giữa các thanh củi xếp thưa có gì?', 'Both have the same amount of wood. What is in the gaps between the pieces?') },
              { text: q('Củi xếp khít bị ướt hơn', 'Tightly packed wood is wetter'), feedback: q('Đề cho biết củi hai bếp khô như nhau. Con tìm điều khác nhau trong hình.', 'The wood is equally dry. Look for what is different in the picture.') },
              { text: q('Không khí vào được giữa các thanh', 'Air can get in between the pieces'), correct: true, feedback: q('Đúng rồi. Không khí mang khí ô-xi tới củi nên lửa cháy tốt hơn.', 'Right. Air brings oxygen to the wood, so the fire burns better.') }
            ],
            explain: q('Chất đốt cần khí ô-xi để cháy. Xếp thưa thì không khí luồn vào được, mang theo ô-xi.', 'Fuel needs oxygen to burn. With gaps, air gets in and brings oxygen.') } }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Cháy toả nhiệt sáng; 2. Ba thể rắn lỏng khí cần ô-xi; 3. Than dầu hình thành lâu, dùng tiết kiệm; 4. Giữ bếp thoáng khí an toàn.',
            '4-box summary: 1. Heat and light; 2. Three states need oxygen; 3. Coal and oil form slowly, save fuel; 4. Keep rooms airy and safe.'),
          caption: q('Bốn điều cần nhớ về năng lượng chất đốt.', 'Four key ideas about fuel energy.') },
        keyPoints: [
          { svg: picChain1, alt: q('Chất đốt cháy toả nhiệt, phát sáng.', 'Burning fuels give heat and light.'),
            text: q('Chất đốt cháy toả nhiệt, phát sáng.', 'Burning fuels give heat and light.') },
          { svg: picChain2, alt: q('Có thể rắn, lỏng, khí; cần ô-xi.', 'Solid, liquid, gas; all need oxygen.'),
            text: q('Có thể rắn, lỏng, khí; cần ô-xi.', 'Solid, liquid, gas; all need oxygen.') },
          { svg: picChain3, alt: q('Than, dầu, khí hình thành rất lâu.', 'Coal, oil, and gas form slowly.'),
            text: q('Than, dầu, khí hình thành rất lâu.', 'Coal, oil, and gas form slowly.') },
          { svg: picChain4, alt: q('Dùng tiết kiệm, bếp luôn thoáng khí.', 'Use sparingly and keep air fresh.'),
            text: q('Dùng tiết kiệm, bếp luôn thoáng khí.', 'Use sparingly and keep air fresh.') }
        ],
        links: [
          { lesson: 's5-clean-energy', note: q('Ở bài Nắng, gió, nước chảy, con sẽ gặp cách làm ra điện không cần đốt gì.', 'In the Sun, wind and water lesson you will meet ways to make electricity without burning anything.') },
          { lesson: 's4-air', note: q('Ở bài Không khí quanh ta, con đã biết không khí chứa khí ô-xi giúp duy trì sự cháy.', 'From Air around us, you know air contains oxygen that keeps burning going.') }
        ]
      },

      practice: {
        questions: [
          { id: 's5fu-p1', type: 'mcq', kind: 'explain',
            prompt: q('Bếp có mùi ga. Vì sao không ai được bật quạt điện để đuổi mùi?', 'The kitchen smells of gas. Why must nobody switch on a fan to clear the smell?'),
            figure: { svg: figP1, alt: q('Bình ga có mùi bay ra, bên cạnh là công tắc quạt.', 'A gas bottle with a smell coming out, next to a fan switch.') },
            options: [
              { text: q('Vì bật quạt lúc đó rất tốn điện', 'Because the fan would use a lot of power'), feedback: q('Tốn điện không phải điều đáng lo nhất. Ga là chất đốt: nó chỉ cần thêm gì là cháy?', 'Power is not the main worry. Gas is a fuel: what else does it need to start burning?') },
              { text: q('Vì công tắc có thể tạo tia lửa nhỏ', 'Because the switch may make a tiny spark'), correct: true, feedback: q('Đúng rồi. Tia lửa nhỏ cũng làm ga bốc cháy. Con ra ngoài ngay và báo người lớn.', 'Right. Even a tiny spark can set the gas alight. Go outside at once and tell an adult.') },
              { text: q('Vì mùi ga sẽ làm hỏng cánh quạt', 'Because the gas would damage the fan'), feedback: q('Cái quạt không sao. Con nghĩ xem lúc bấm công tắc điện có thể xảy ra điều gì.', 'The fan is fine. Think about what can happen when a switch is pressed.') }
            ],
            explain: q('Ga lẫn trong không khí rất dễ cháy, chỉ cần một tia lửa nhỏ. Vì thế không chạm công tắc, ra ngoài ngay và báo người lớn.', 'Gas mixed with air catches fire easily; a tiny spark is enough. So touch no switches, go outside at once and tell an adult.') },

          { id: 's5fu-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Củi lấy từ cây, cây mọc lại được, nên chặt bao nhiêu củi cũng không hết.” Lan quên điều gì?', 'Lan says: “Firewood comes from trees and trees grow back, so wood never runs out however much we cut.” What did Lan forget?'),
            figure: { svg: figP2, alt: q('Hai gốc cây đã chặt, một cây non rồi một cây lớn.', 'Two cut stumps, then a young tree, then a big tree.') },
            options: [
              { text: q('Cây cần nhiều năm mới lớn lại', 'Trees need many years to grow again'), correct: true, feedback: q('Đúng rồi. Chặt nhanh hơn cây kịp lớn thì rừng vẫn hết.', 'Right. If we cut faster than trees grow, the forest still runs out.') },
              { text: q('Củi nằm dưới đất giống than đá', 'Firewood lies underground like coal'), feedback: q('Lan nói đúng chỗ củi lấy từ cây. Con xem cây non trong hình cần gì để thành cây lớn.', 'Lan is right that wood comes from trees. What does the young tree need to become big?') },
              { text: q('Cây đã chặt thì không trồng lại được', 'Cut trees can never be replanted'), feedback: q('Hình có một cây non mới trồng. Vậy trồng lại được, nhưng bao giờ có củi?', 'The picture shows a young tree. So replanting works, but when will there be wood?') }
            ],
            explain: q('Cây trồng lại được nhưng lớn rất chậm. Dùng củi tiết kiệm và trồng thêm rừng thì mới có củi lâu dài.', 'Trees can be replanted but grow slowly. We need to save wood and plant more trees to have wood for a long time.') },

          { id: 's5fu-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Nhà Vy thường ninh đậu khô khá lâu. Nếu ngâm đậu qua đêm rồi mới ninh thì lượng chất đốt thay đổi thế nào?', 'Vy’s family usually simmers dry beans for a long time. If they soak the beans overnight first, how does the fuel used change?'),
            figure: { svg: figP3, alt: q('Bát đậu khô hạt nhỏ và bát đậu ngâm hạt đã nở to.', 'A bowl of small dry beans and a bowl of swollen soaked beans.') },
            options: [
              { text: q('Tốn hơn, vì đậu ngấm nước nặng hơn', 'More, because wet beans are heavier'), feedback: q('Đậu nặng hơn thật. Nhưng hạt đã mềm sẵn thì phải ninh lâu hơn hay mau hơn?', 'They are heavier. But if they are already soft, do they simmer for longer or less time?') },
              { text: q('Như cũ, vì vẫn là chừng ấy đậu', 'The same, because it is the same beans'), feedback: q('Số đậu không đổi. Còn thời gian để bếp cháy thì sao?', 'The amount of beans is the same. What about the time the stove is on?') },
              { text: q('Ít hơn, vì đậu mềm sẵn nên mau chín', 'Less, because soft beans cook faster'), correct: true, feedback: q('Đúng rồi. Nước đã ngấm vào hạt từ đêm nên bếp cháy ít thời gian hơn.', 'Right. Water soaked in overnight, so the stove is on for less time.') }
            ],
            explain: q('Ngâm đậu không cần lửa mà làm hạt mềm trước. Thời gian ninh ngắn lại nên tốn ít chất đốt hơn.', 'Soaking softens the beans without a fire. They simmer for less time, so less fuel is used.') },

          { id: 's5fu-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Nắng, gió, nước chảy: An và Hoa đều nấu bằng bếp điện. Điện nhà An từ nhà máy đốt than, điện nhà Hoa từ pin mặt trời. Bữa cơm nhà ai cần đến chất đốt?', 'Connecting to Sun, wind and water: An and Hoa both cook on electric stoves. An’s power comes from a coal power station, Hoa’s from solar panels. Whose meal needs fuel?'),
            figure: { svg: figP4, alt: q('Nhà máy có than nối với bếp nhà An; tấm pin mặt trời nối với bếp nhà Hoa.', 'A power station with coal joined to An’s stove; a solar panel joined to Hoa’s stove.') },
            options: [
              { text: q('Chỉ nhà An', 'Only An’s'), correct: true, feedback: q('Đúng rồi. Than cháy ở nhà máy, xa bếp, nhưng vẫn là chất đốt cho bữa cơm nhà An.', 'Right. The coal burns far away at the power station, but it is still fuel for An’s meal.') },
              { text: q('Cả hai nhà', 'Both homes'), feedback: q('Pin mặt trời làm ra điện nhờ gì? Có thứ gì phải cháy không?', 'What do solar panels use to make electricity? Does anything have to burn?') },
              { text: q('Không nhà nào', 'Neither home'), feedback: q('Đúng là hai bếp đều không có lửa. Con lần theo dây điện về tới nơi làm ra điện.', 'It is true that neither stove has a flame. Follow the wire back to where the power is made.') }
            ],
            explain: q('Bếp điện không có lửa, nhưng điện nhà An làm ra nhờ đốt than. Pin mặt trời dùng ánh sáng, không đốt gì.', 'Electric stoves have no flame, but An’s electricity is made by burning coal. Solar panels use sunlight and burn nothing.') }
        ]
      },

      apply: {
        intro: q('Vận dụng hiểu biết về chất đốt vào hai tình huống thật quanh con.',
          'Apply what you know about fuels to two real-life situations.'),
        questions: [
          { id: 's5fu-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Trại lợn ủ kín chất thải trong hầm để lấy khí sinh học nấu ăn. Vì sao khí này không lo hết như khí đốt lấy từ dưới đất?', 'A pig farm seals waste in a tank to make biogas for cooking. Why will this gas not run out like gas from deep underground?'),
            figure: { svg: figA1, alt: q('Chuồng lợn nối ống xuống hầm ủ, hầm ủ nối ống lên bếp.', 'A pig shed piped to a tank, and the tank piped to a stove.') },
            options: [
              { text: q('Vì khí này cháy mà không mất đi', 'Because this gas burns but stays'), feedback: q('Chất đốt nào cháy rồi cũng hết. Con xem hầm được thêm thứ gì mỗi ngày.', 'Every fuel is used up when it burns. What is added to the tank each day?') },
              { text: q('Vì ngày nào cũng có chất thải mới', 'Because new waste goes in every day'), correct: true, feedback: q('Đúng rồi. Còn nuôi lợn thì còn chất thải để tạo khí mới.', 'Right. While there are pigs, there is waste to make new gas.') },
              { text: q('Vì khí này đốt xong lại bay về hầm', 'Because burnt gas goes back to the tank'), feedback: q('Đường ống dẫn khí từ hầm lên bếp. Khí đã cháy không quay lại. Khí mới từ đâu ra?', 'The pipe carries gas from the tank to the stove. Burnt gas does not return. Where does new gas come from?') }
            ],
            explain: q('Khí dưới đất hình thành rất lâu nên hết là không kịp có lại. Khí sinh học được tạo ra liên tục từ chất thải mỗi ngày.', 'Underground gas takes ages to form, so it cannot be replaced in time. Biogas keeps being made from each day’s waste.') },

          { id: 's5fu-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Đêm lạnh mất điện, có người định đốt than trong phòng đóng kín cửa cho ấm. Than không bốc khói, vậy vì sao vẫn rất nguy hiểm?', 'On a cold night with no power, someone wants to burn charcoal in a shut room to keep warm. There is no smoke, so why is it still very dangerous?'),
            figure: { svg: figA2, alt: q('Phòng đóng kín cửa, giữa phòng có chậu than hồng.', 'A shut room with a pot of glowing charcoal in the middle.') },
            options: [
              { text: q('Vì than hồng làm phòng sáng, khó ngủ', 'Because the glow makes it hard to sleep'), feedback: q('Ánh sáng không phải mối nguy. Con nhớ lại điều gì xảy ra khi đun bếp mà đóng cửa sổ.', 'The light is not the danger. Remember what happens when a stove is on with the window shut.') },
              { text: q('Vì than cháy nhanh hết, phòng lại lạnh như cũ', 'Because the charcoal burns out and it gets cold'), feedback: q('Lạnh trở lại chưa phải điều nguy hiểm nhất. Than cháy còn thả gì vào không khí?', 'Getting cold again is not the main danger. What else does burning charcoal put into the air?') },
              { text: q('Vì có khí độc mà mắt, mũi không nhận ra', 'Because of a toxic gas we cannot see or smell'), correct: true, feedback: q('Đúng rồi. Khí độc không màu, không mùi tích lại trong phòng kín.', 'Right. A toxic gas with no colour or smell builds up in a shut room.') }
            ],
            explain: q('Than cháy sinh ra khí độc không màu, không mùi. Phòng kín thì khí không thoát ra được, nên không bao giờ đốt than, củi trong phòng kín.', 'Burning charcoal makes a toxic gas with no colour or smell. In a shut room it cannot get out, so never burn charcoal or wood in a shut room.') }
        ],
        mission: q('**Thử ở nhà:** tối nay đứng cách bếp an toàn quan sát người lớn nấu cơm và kể 2 việc giúp tiết kiệm chất đốt.',
          '**Try at home:** tonight watch an adult cook from a safe distance and name 2 habits that save fuel.')
      },

      review: {
        cards: [
          { id: 'r-heat', front: q('Chất đốt cháy tạo ra gì?', 'What does burning fuel release?'),
            back: q('Toả nhiệt và phát sáng để nấu ăn, sưởi ấm, chạy xe, phát điện.', 'Heat and light for cooking, heating, transport, and electricity.') },
          { id: 'r-states', front: q('Kể tên ba thể của chất đốt.', 'Name the three states of fuels.'),
            back: q('Rắn (củi, than), lỏng (xăng, dầu), khí (ga, khí sinh học).', 'Solid (wood, coal), liquid (petrol, oil), gas (cooking gas, biogas).') },
          { id: 'r-o2', front: q('Chất đốt muốn cháy cần có khí gì?', 'Which gas is needed for burning?'),
            back: q('Cần có khí ô-xi trong không khí.', 'Oxygen from the air.') },
          { id: 'r-gas', front: q('Khi ngửi thấy mùi ga, con làm gì?', 'What should you do if you smell gas?'),
            back: q('Không bật tắt công tắc hay lửa; ra ngoài ngay và báo người lớn.', 'Touch no switches or flames; go outside at once and tell an adult.') },
          { id: 'r-room', front: q('Vì sao không đốt than trong phòng kín?', 'Why never burn charcoal in a closed room?'),
            back: q('Vì sinh ra khí độc không màu, không mùi, rất nguy hiểm.', 'Because it makes colourless, odourless toxic gas that is very dangerous.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
