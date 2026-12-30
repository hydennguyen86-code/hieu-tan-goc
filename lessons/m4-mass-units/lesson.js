/* m4-mass-units · Yến, tạ, tấn: xe này chở được không? (Chương trình GDPT 2018 lớp 4).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget m4-mass-units/load-truck.
 * Grounded in Chương trình GDPT 2018 môn Toán lớp 4: yen, quintal, tonne, conversions and real-life estimates.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', BLUE = '#0284c7', GREEN = '#15803d', RED = '#dc2626', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function f1(v) { return +(+v).toFixed(1); }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    var fs = o.size || 21;
    var anchor = o.anchor || 'middle';
    var weight = o.weight || 800;
    var fill = o.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, real objects, Rule 91 verified) ---------- */
  /* Real truck with cab, wheels, loaded bed (18 ta) and rice sack (3 yen) beside it */
  function sackTops(x, n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<path class="obj-sack" d="M' + (x + i * 30) + ',90 Q' + (x + 2 + i * 30) + ',77 ' + (x + 14 + i * 30) + ',77 Q' + (x + 26 + i * 30) + ',77 ' + (x + 28 + i * 30) + ',90 Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/>';
    return s;
  }
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="224" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      lbl(200, 42, 'Xe tải trọng 2 tấn', 'Truck limit: 2 tonnes', { size: 21, fill: BLUE }) + sackTops(37, 5) +
      '<rect class="obj-bed" x="28" y="88" width="166" height="62" rx="6" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      '<path d="M194,96 L240,96 L262,122 L262,150 L194,150 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<path d="M212,104 L236,104 L250,121 L212,121 Z" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2"/>' +
      '<circle cx="72" cy="156" r="13" fill="#334155"/><circle cx="226" cy="156" r="13" fill="#334155"/>' +
      lbl(111, 114, '18 tạ', '18 quintals', { size: 21, fill: INK }) +
      '<path class="obj-bag" d="M296,98 Q328,90 360,98 Q376,126 366,164 Q328,172 290,164 Q280,126 296,98 Z" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      '<path d="M312,94 L306,80 L350,80 L344,94" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(328, 126, '3 yến', '3 yen', { size: 21, fill: INK }) +
      lbl(200, 200, 'Chất thêm được không?', 'Will this sack fit?', { size: 21, fill: INK }), 252),
    alt: b('Xe tải có tải trọng 2 tấn đã chất 18 tạ thóc và còn một bao 3 yến đặt bên cạnh.', 'A 2-tonne truck already loaded with 18 quintals of rice and one 3-yen sack next to it.')
  };

  /* Cargo that grows by tens: 1 box of 1 kg; 10 boxes = 1 yen; 10 crates of 1 yen = 1 ta; 10 pallets of 1 ta on a truck = 1 tan */
  function tens(cls, x, y, w, h, fill) {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var bx = x + (i % 5) * (w + 2), by = y + Math.floor(i / 5) * (h + 2);
      s += '<rect class="' + cls + '" x="' + bx + '" y="' + by + '" width="' + w + '" height="' + h + '" rx="2" fill="' + fill + '" stroke="#92400e" stroke-width="1.5"/>' +
        '<line x1="' + (bx + w / 2) + '" y1="' + by + '" x2="' + (bx + w / 2) + '" y2="' + (by + h) + '" stroke="#92400e" stroke-width="1.2"/>';
    }
    return s;
  }
  function unitRow(i, inner, vi, en) {
    var y = 14 + i * 74;
    return '<rect class="unit-row" x="14" y="' + y + '" width="372" height="68" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' + inner + lbl(268, vi === en ? y + 42 : y + 30, vi, en, { size: 21, fill: INK });
  }
  var figUnits = {
    svg: S.card(
      unitRow(0, '<rect class="u-kg" x="76" y="38" width="18" height="18" rx="2" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/><line x1="85" y1="38" x2="85" y2="56" stroke="#92400e" stroke-width="1.2"/>', '1 kg', '1 kg') +
      unitRow(1, tens('u-yen', 36, 103, 18, 18, '#fde68a'), '1 yến = 10 kg', '1 yen = 10 kg') +
      unitRow(2, tens('u-ta', 26, 174, 22, 20, '#fbbf24'), '1 tạ = 100 kg', '1 quintal = 100 kg') +
      unitRow(3, tens('u-tan', 27, 243, 14, 14, '#f59e0b') +
        '<rect x="22" y="273" width="90" height="8" rx="2" fill="#64748b"/>' +
        '<path d="M112,250 L132,250 L144,264 L144,281 L112,281 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>' +
        '<circle cx="44" cy="286" r="8" fill="#334155"/><circle cx="126" cy="286" r="8" fill="#334155"/>', '1 tấn = 1 000 kg', '1 tonne = 1,000 kg'), 318),
    alt: b('Bốn hàng hình: một hộp 1 kg; 10 hộp như thế là 1 yến = 10 kg; 10 thùng 1 yến là 1 tạ = 100 kg; xe tải chở 10 kiện 1 tạ là 1 tấn = 1 000 kg.', 'Four picture rows: one 1 kg box; 10 such boxes make 1 yen = 10 kg; 10 crates of 1 yen make 1 quintal = 100 kg; a truck with 10 pallets of 1 quintal carries 1 tonne = 1,000 kg.')
  };

  /* Proportional comparison bars: 200 kg (width 200) vs 180 kg (width 180); labels sit above the bars, 8 px or more away */
  var figCompareUnit = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="236" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
      lbl(200, 42, 'Đổi về cùng đơn vị rồi so', 'Convert to same unit first', { size: 21, fill: AMBER }) +
      lbl(30, 100, '2 tạ = 200 kg', '2 quintals = 200 kg', { size: 21, fill: INK, anchor: 'start' }) +
      '<rect class="cmp-bar-200" x="30" y="138" width="200" height="30" rx="6" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(30, 195, '180 kg', '180 kg', { size: 21, fill: INK, anchor: 'start' }) +
      '<rect class="cmp-bar-180" x="30" y="208" width="180" height="30" rx="6" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(314, 195, '200 > 180', '200 > 180', { size: 21, fill: GREEN }), 264),
    alt: b('Hai thanh so sánh theo đúng tỉ lệ: thanh 2 tạ (200 kg) dài 200 phần, dài hơn thanh 180 kg dài 180 phần.', 'Proportional bars: 2 quintals (200 kg) is longer than 180 kg at exact 200:180 ratio.')
  };

  var figSignP115 = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="216" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<circle class="obj-sign-p115" cx="92" cy="118" r="52" fill="#fff" stroke="' + RED + '" stroke-width="10"/>' +
      '<text x="92" y="128" text-anchor="middle" font-size="30" font-weight="900" fill="' + INK + '">8t</text>' +
      lbl(266, 52, 'Biển hạn chế tải', 'Bridge limit sign', { size: 21, fill: RED }) +
      lbl(266, 114, 'Xe + người + hàng', 'Truck + people + load', { size: 21, fill: INK }) +
      lbl(266, 174, 'tối đa 8 tấn', 'max 8 tonnes', { size: 21, fill: SLATE }), 244),
    alt: b('Biển báo tròn viền đỏ nền trắng ghi 8t: tổng khối lượng xe, người và hàng không vượt 8 tấn.', 'Circular red-bordered bridge sign marked 8t: total mass of truck, people and cargo cannot exceed 8 tonnes.')
  };

  /* Real motorbike (~1 ta) and family car (? mass) for a2 estimation */
  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="210" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(102, 42, 'Xe máy', 'Motorbike', { size: 21, fill: BLUE }) +
      '<circle cx="62" cy="136" r="15" fill="none" stroke="#334155" stroke-width="5"/><circle cx="144" cy="136" r="15" fill="none" stroke="#334155" stroke-width="5"/>' +
      '<path d="M62,136 L78,112 L116,112 L126,134 L88,134 Z" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M144,136 L128,92 L116,86" fill="none" stroke="#334155" stroke-width="5" stroke-linecap="round"/><path d="M68,110 Q84,100 108,108 L108,113 L70,114 Z" fill="#334155"/>' +
      '<circle cx="133" cy="98" r="5" fill="#fde047" stroke="#334155" stroke-width="2"/>' +
      lbl(102, 184, '≈ 1 tạ', '≈ 1 quintal', { size: 21, fill: INK }) +
      '<rect x="210" y="14" width="176" height="210" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(298, 42, 'Ô tô con', 'Family car', { size: 21, fill: GREEN }) +
      '<path class="obj-car" d="M226,140 L226,122 Q228,114 244,112 L262,90 L324,90 L346,112 Q368,114 370,124 L370,140 Z" fill="#86efac" stroke="' + GREEN + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M254,111 L267,96 L290,96 L290,111 Z M297,96 L320,96 L335,111 L297,111 Z" fill="#f0f9ff" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<circle cx="256" cy="142" r="13" fill="#334155"/><circle cx="338" cy="142" r="13" fill="#334155"/>' +
      lbl(298, 184, 'Nặng cỡ nào?', 'About how heavy?', { size: 21, fill: RED }), 238),
    alt: b('So sánh hai xe thật: xe máy nặng khoảng 1 tạ (100 kg) và ô tô con gia đình kèm dấu hỏi khối lượng.', 'Comparing two real vehicles: a motorbike around 1 quintal (100 kg) and a family car with a question mark.')
  };

  /* Unique summary map layout for m4-mass-units: 4-tier rising staircase */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="252" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<rect class="step-tier" x="22" y="196" width="86" height="58" rx="8" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(65, 232, 'kg', 'kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="112" y="146" width="86" height="108" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(155, 174, 'yến', 'yen', { size: 21, fill: AMBER }) +
      lbl(155, 234, '10 kg', '10 kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="202" y="96" width="86" height="158" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(245, 128, 'tạ', 'quintal', { size: 21, fill: GREEN }) +
      lbl(245, 198, '100 kg', '100 kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="292" y="42" width="86" height="212" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>' +
      lbl(335, 76, 'tấn', 'tonne', { size: 21, fill: '#7c3aed' }) +
      lbl(335, 152, '1 000', '1,000', { size: 21, fill: INK }) +
      lbl(335, 222, 'kg', 'kg', { size: 21, fill: INK }) +
      lbl(26, 44, 'Mỗi bậc gấp 10 lần', 'Each step is ×10', { size: 21, fill: BLUE, anchor: 'start' }), 280),
    alt: b('Bậc thang 4 đơn vị khối lượng: kg, yến (10 kg), tạ (100 kg), tấn (1 000 kg), mỗi bậc liền kề gấp 10 lần.', 'Four-step mass staircase: kg, yen (10 kg), quintal (100 kg), tonne (1,000 kg), each step ×10.')
  };

  KL.registerLesson({
    id: 'm4-mass-units',
    version: 2,
    minutes: 22,
    summary: b(
      'Xe tải trọng 2 tấn đã chất 18 tạ thóc, có chở thêm bao 3 yến không? Học cách đổi yến, tạ, tấn.',
      'A 2-tonne truck holds 18 quintals of rice—can it carry 3 more yen (1 yen = 10 kg, a Vietnamese unit)? Learn yen, quintal and tonne.'
    ),
    terms: [
      { vi: 'yến', en: 'yen (10 kg)', note: b('Đơn vị đo khối lượng lớn gấp 10 lần kg: 1 yến = 10 kg.', 'A Vietnamese mass unit, 10 times 1 kg: 1 yen = 10 kg.') },
      { vi: 'tạ', en: 'quintal (100 kg)', note: b('Đơn vị đo khối lượng bằng 10 yến hay 100 kg.', 'Mass unit equal to 10 yen or 100 kg.') },
      { vi: 'tấn', en: 'tonne (1,000 kg)', note: b('Đơn vị đo khối lượng vật rất nặng: 1 tấn = 10 tạ = 1 000 kg.', 'Mass unit for heavy loads: 1 tonne = 10 quintals = 1,000 kg.') },
      { vi: 'biển hạn chế tải trọng', en: 'weight limit sign', note: b('Biển tròn viền đỏ ở đầu cầu giới hạn tổng khối lượng xe, người và hàng.', 'Red-bordered bridge sign limiting total mass of truck, people and cargo.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21', title: b('Nhận biết và đổi đơn vị yến, tạ, tấn', 'Units of mass: yen, ta, and tonne'), url: 'https://www.youtube.com/watch?v=ZjHjehPjLhE' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-21', title: b('Bài giảng đổi yến, tạ, tấn sang ki-lô-gam', 'Converting yen, ta, tonnes to kilograms'), url: 'https://www.youtube.com/watch?v=ixNKnv4FHzk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21', title: b('So sánh và tính toán với yến, tạ, tấn', 'Comparing and calculating with yen, ta, tonnes'), url: 'https://www.youtube.com/watch?v=RQ8TIUTYtyM' },
      search('en', b('Đổi đơn vị khối lượng hệ mét', 'Converting metric mass units'), 'converting metric units of mass kilograms tonnes grade 4'),
      search('en', b('Đơn vị tấn và ki-lô-gam trong đời sống', 'Metric tonnes and kilograms in real life'), 'metric tonnes and kilograms word problems grade 4')
    ],
    steps: {
      hook: {
        scenario: b(
          'Mùa gặt, chú Tư lái xe có tải trọng 2 tấn. Trên thùng xe đã chất 18 tạ thóc, dưới sân còn 1 bao thóc nặng 3 yến.',
          'At harvest, Uncle Tu drives a 2-tonne truck. It already holds 18 quintals of rice, with one 3-yen sack left in the yard (1 yen = 10 kg, a Vietnamese unit).'
        ),
        figure: figHook,
        prompt: b('Xe của chú Tư có chở thêm bao 3 yến đó được không?', 'Can Uncle Tu’s truck carry that extra 3-yen sack too?'),
        options: [
          { text: b('Chở được, vẫn còn dư tải', 'Yes, with room to spare') },
          { text: b('Không được, xe quá tải', 'No, it is overloaded') },
          { text: b('Được, vừa khít tải trọng', 'Yes, exactly at the limit') }
        ],
        answer: 0,
        reveal: b(
          'Đổi hết về kg: 2 tấn = 2 000 kg; 18 tạ = 1 800 kg; 3 yến = 30 kg. Tổng hàng là 1 830 kg < 2 000 kg nên xe chở thoải mái.',
          'Convert to kg: 2 tonnes = 2,000 kg; 18 quintals = 1,800 kg; 3 yen = 30 kg. Total 1,830 kg < 2,000 kg, so it fits easily.'
        )
      },
      explore: {
        widget: 'm4-mass-units/load-truck',
        intro: b(
          'Bấm các nút +1 tấn, +1 tạ, +2 yến, +1 yến để chất hàng lên 2 xe và xem bảng đổi 4 đơn vị.',
          'Tap +1 t, +1 q, +2 y, +1 y to load both trucks and watch the 4-unit conversion (t = tonne, q = quintal, y = yen).'
        ),
        tasks: [
          { id: 'fit-truck-1', auto: true, text: b('Chất vừa khít tải trọng Xe 1 (1 tấn 2 tạ).', 'Load Truck 1 to its exact limit (1 t 2 q).') },
          { id: 'fit-truck-2', auto: true, text: b('Đổi sang Xe 2 và chất vừa khít 3 tạ 4 yến.', 'Switch to Truck 2 and load exactly 3 q 4 y.') },
          { id: 'test-over', auto: true, text: b('Thử chất vượt tải trọng 1 lần để thấy cảnh báo quá tải.', 'Try overloading once to see the overload alert.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Bậc thang khối lượng gấp 10 lần', 'Mass units step up by ×10'),
            items: [
              { svg: figUnits.svg, alt: figUnits.alt, text: b('Hai đơn vị liền kề gấp nhau 10 lần: kg, yến, tạ, tấn.', 'Each neighbouring unit is 10 times larger: kg, yen, quintal, tonne.') },
              { svg: figCompareUnit.svg, alt: figCompareUnit.alt, text: b('Muốn so sánh hay cộng trừ, luôn đổi về cùng một đơn vị.', 'To compare or add masses, convert to the same unit first.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm4ms-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Cửa hàng bán bao gạo nặng 50 kg. Ghi theo đơn vị yến, bao gạo đó nặng bao nhiêu?', 'A rice sack weighs 50 kg. Written in yen, how heavy is that sack?'),
              options: [
                opt('5 tạ gạo', '5 q of rice', '1 tạ đã bằng 100 kg rồi, nên 50 kg còn chưa đến 1 tạ.', '1 quintal is already 100 kg, so 50 kg is less than 1 quintal.'),
                opt('5 yến gạo', '5 yen of rice', 'Đúng. Vì 1 yến = 10 kg nên 50 kg = 5 yến.', 'Right. Since 1 yen = 10 kg, 50 kg = 5 yen.', true),
                opt('500 yến gạo', '500 yen of rice', 'Đổi từ đơn vị nhỏ (kg) sang lớn (yến) phải chia cho 10, không nhân 10.', 'Converting from smaller (kg) to larger (yen) divides by 10, not multiplies.')
              ],
              explain: b('Vì 1 yến = 10 kg, muốn đổi 50 kg sang yến ta chia cho 10: 50 : 10 = 5 yến.', 'Since 1 yen = 10 kg, divide 50 kg by 10 to get 5 yen.')
            }
          },
          {
            type: 'figure',
            svg: figSignP115.svg,
            alt: figSignP115.alt,
            caption: b('Biển hạn chế tải trọng tính tổng cả xe rỗng, người và hàng hoá.', 'The bridge weight sign limits the total mass of empty truck, people and cargo combined.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“3 nhỏ hơn 250 nên 3 tạ nhẹ hơn 250 kg.” Sai. Phải đổi về cùng đơn vị: 3 tạ = 300 kg, nặng hơn 250 kg.',
              '“3 is less than 250, so 3 quintals is lighter than 250 kg.” Wrong. Convert first: 3 quintals = 300 kg, which is heavier than 250 kg.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4ms-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Lô A nặng 4 tạ 2 yến. Lô B nặng 410 kg. Lô nào nặng hơn?', 'Load A weighs 4 quintals 2 yen. Load B weighs 410 kg. Which is heavier?'),
              options: [
                opt('Lô hàng B nặng hơn', 'Load B is heavier', 'Con đổi cả tạ và yến của lô A ra kg rồi mới so.', 'Change both the quintals and the yen of Load A to kg, then compare.'),
                opt('Hai lô nặng bằng nhau', 'Both weigh the same', '2 yến là 20 kg, không phải 10 kg.', '2 yen is 20 kg, not 10 kg.'),
                opt('Lô hàng A nặng hơn', 'Load A is heavier', 'Đúng rồi. 4 tạ 2 yến = 420 kg, hơn 410 kg.', 'Right. 4 quintals 2 yen = 420 kg, more than 410 kg.', true)
              ],
              explain: b('4 tạ = 400 kg, 2 yến = 20 kg, lô A nặng 420 kg. 420 > 410 nên lô A nặng hơn.', '4 quintals = 400 kg and 2 yen = 20 kg, so Load A is 420 kg. 420 > 410, so A is heavier.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figUnits.svg, alt: figUnits.alt, text: b('Mỗi bậc đơn vị gấp nhau 10 lần.', 'Each unit step up multiplies by 10.') },
          { svg: figSummary.svg, alt: figSummary.alt, text: b('1 tấn bằng 10 tạ, 100 yến.', '1 tonne equals 10 quintals, 100 yen.') },
          { svg: figCompareUnit.svg, alt: figCompareUnit.alt, text: b('Đổi cùng đơn vị rồi mới so.', 'Convert to one unit before comparing.') }
        ],
        links: [
          { lesson: 'm3-measure', note: b('Bài Đo độ dài và khối lượng: giống 1 kg = 1 000 g, lên lớp 4 ta có 1 tấn = 1 000 kg.', 'Measurement: just like 1 kg = 1,000 g, Grade 4 adds 1 tonne = 1,000 kg.') },
          { lesson: 'm2-kg-litre', note: b('Bài Ki-lô-gam và lít: cộng trừ nhiều khối lượng phải cùng đơn vị kg; yến, tạ, tấn cũng theo đúng quy tắc đó.', 'Kilograms and litres: add masses in the same unit; yen, quintal and tonne follow the same rule.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm4ms-p1',
            type: 'classify',
            kind: 'explain',
            prompt: b('Ghép mỗi vật ngoài đời với đơn vị khối lượng tương ứng.', 'Pair each real object with its matching mass unit.'),
            buckets: [
              { id: 'kg', label: b('kg', 'kg') },
              { id: 'yen', label: b('yến', 'yen') },
              { id: 'ta', label: b('tạ', 'quintal') },
              { id: 'tan', label: b('tấn', 'tonne') }
            ],
            items: [
              { text: b('Một con gà mái nặng khoảng 2 ...', 'A hen weighs about 2 ...'), bucket: 'kg', feedback: b('Con gà nặng khoảng 2 kg là hợp lý.', 'About 2 kg fits a hen.') },
              { text: b('Bao gạo nhỏ trong nhà nặng khoảng 1 ...', 'A household bag of rice weighs about 1 ...'), bucket: 'yen', feedback: b('1 yến = 10 kg, vừa bằng bao gạo phổ biến.', '1 yen = 10 kg, a typical household rice bag.') },
              { text: b('Một con lợn trưởng thành nặng khoảng 1 ...', 'A grown pig weighs about 1 ...'), bucket: 'ta', feedback: b('1 tạ = 100 kg, hợp với một con lợn lớn.', '1 quintal = 100 kg fits a full-grown pig.') },
              { text: b('Một chiếc xe tải chở hàng nặng khoảng 5 ...', 'A cargo truck weighs about 5 ...'), bucket: 'tan', feedback: b('Xe tải nặng vài tấn (1 tấn = 1 000 kg).', 'Cargo trucks weigh several tonnes.') }
            ],
            explain: b('Vật nhỏ dùng kg, bao gạo dùng yến, con vật lớn dùng tạ, còn xe tải hay tàu thuyền dùng tấn.', 'Use kg for small items, yen for rice sacks, quintals for livestock, and tonnes for trucks.')
          },
          {
            id: 'm4ms-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: b('Nhà Lan cần 100 kg gạo cho ba tháng, trong nhà đã có 3 yến. Mẹ cần mua thêm mấy yến?', 'Lan’s family needs 100 kg of rice for three months and already has 3 yen. How many more yen should Mum buy?'),
            answer: 7,
            unit: b('yến', 'yen'),
            wrongFeedback: b('Con đổi 100 kg ra yến trước, rồi bớt số yến đã có.', 'Change 100 kg to yen first, then take away the yen they have.'),
            explain: b('100 kg = 10 yến. 10 − 3 = 7 yến.', '100 kg = 10 yen. 10 − 3 = 7 yen.')
          },
          {
            id: 'm4ms-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Xe chở được nhiều nhất 3 tấn. Nam nói: “Chỉ chở được 6 bao 50 kg, vì 300 : 50 = 6.” Nam nhầm ở đâu?', 'A truck carries at most 3 tonnes. Nam says: “Only 6 sacks of 50 kg, since 300 ÷ 50 = 6.” What went wrong?'),
            options: [
              opt('Đổi 3 tấn thành 300 kg', 'Took 3 tonnes as 300 kg', 'Đúng rồi. 3 tấn = 3 000 kg, chở được 60 bao.', 'Right. 3 tonnes = 3,000 kg, enough for 60 sacks.', true),
              opt('Tính sai phép chia 300 : 50', 'Got 300 ÷ 50 wrong', '300 : 50 = 6 là đúng. Con xem số 300 từ đâu ra.', '300 ÷ 50 = 6 is right. Look at where 300 came from.'),
              opt('Phải lấy 300 × 50', 'Should have done 300 × 50', 'Tìm số bao thì chia là đúng. Con xem lại số 300.', 'Dividing is right for counting sacks. Check the 300.')
            ],
            explain: b('1 tấn = 1 000 kg nên 3 tấn = 3 000 kg. 3 000 : 50 = 60 bao.', '1 tonne = 1,000 kg, so 3 tonnes = 3,000 kg. 3,000 ÷ 50 = 60 sacks.')
          },
          {
            id: 'm4ms-p4',
            type: 'order',
            kind: 'explain',
            prompt: b('Sắp 4 lô hàng nông sản theo khối lượng tăng dần.', 'Arrange these 4 farm loads in increasing mass order.'),
            items: [
              { text: b('8 yến', '8 yen') },
              { text: b('1 tạ', '1 quintal') },
              { text: b('150 kg', '150 kg') },
              { text: b('2 tạ', '2 quintals') }
            ],
            wrongFeedback: b('Hãy đổi cả 4 lô hàng về cùng đơn vị kg trước khi xếp thứ tự tăng dần nhé.', 'Convert all 4 loads into kg first before sorting from lightest to heaviest.'),
            explain: b('Đổi hết về kg: 8 yến = 80 kg < 1 tạ = 100 kg < 150 kg < 2 tạ = 200 kg.', 'Convert to kg: 8 yen = 80 kg < 1 q = 100 kg < 150 kg < 2 q = 200 kg.')
          },
          {
            id: 'm4ms-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Xe rỗng nặng 3 tấn, đang chở 4 tấn 5 tạ trước cầu giới hạn 8 tấn. Nếu chất thêm 7 tạ nữa thì sao?', 'A truck weighs 3 tonnes empty and carries 4 t 5 q. The bridge limit is 8 tonnes. What if 7 more quintals are added?'),
            options: [
              opt('Qua an toàn, tổng mới 5 tấn 2 tạ', 'Safe, total is only 5 t 2 q', 'Biển giới hạn tính cả xe rỗng 3 tấn nữa! Con cộng thêm khối lượng xe rồi so với 8 tấn xem sao.', 'The bridge limit includes the 3-tonne empty lorry too! Add the lorry\'s mass and compare with 8 tonnes.'),
              opt('Quá tải 2 tạ, không được qua cầu', '2 q over limit, cannot cross', 'Đúng. Tổng khối lượng là 30 + 45 + 7 = 82 tạ (8 tấn 2 tạ), vượt mức 80 tạ nên không được qua.', 'Right. Total is 30 + 45 + 7 = 82 quintals (8 t 2 q), over the 80 q limit.', true),
              opt('Vừa đúng 8 tấn, qua cầu bình thường', 'Exact 8 tonnes, crosses fine', 'Con đổi hết ra tạ (30 tạ, 45 tạ, 7 tạ) rồi cộng lại và so với 80 tạ (8 tấn) nhé.', 'Convert everything to quintals (30, 45, and 7), add them up, and compare with 80 quintals (8 tonnes).')
            ],
            explain: b('Tổng khối lượng xe và hàng = 30 tạ + 45 tạ + 7 tạ = 82 tạ = 8 tấn 2 tạ > 8 tấn → quá tải 2 tạ, không được qua cầu.', 'Total truck + cargo = 30 + 45 + 7 = 82 quintals (8 t 2 q) > 8 tonnes, so it is 2 q over and cannot cross.')
          }
        ]
      },
      apply: {
        intro: b('Dùng yến, tạ, tấn để tính chuyến chở lúa, ước lượng xe cộ và kiểm tra phiếu hàng ngoài đời thật.', 'Use yen, quintals and tonnes to plan harvest trips, estimate vehicles and check slips.'),
        questions: [
          {
            id: 'm4ms-a1',
            type: 'numeric',
            kind: 'real-world',
            prompt: b('Giả sử thửa ruộng thu được 61 tạ thóc, xe chở mỗi chuyến tối đa 2 tấn. Cần ít nhất mấy chuyến để chở hết?', 'Suppose a field yields 61 quintals of rice and a truck carries up to 2 tonnes per trip. What is the fewest trips needed?'),
            answer: 4,
            unit: b('chuyến', 'trips'),
            wrongFeedback: b('Con đổi 2 tấn ra tạ. Phần thóc còn dư, dù ít, có cần một chuyến không?', 'Change 2 tonnes to quintals. Does a small leftover still need a trip?'),
            explain: b('2 tấn = 20 tạ. 3 chuyến chở được 60 tạ, còn dư 1 tạ vẫn cần thêm 1 chuyến nữa → cần ít nhất 4 chuyến.', '2 tonnes = 20 quintals. 3 trips move 60 q, leaving 1 q that needs a 4th trip.')
          },
          {
            id: 'm4ms-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Nối lớp 3: biết một chiếc xe máy nặng khoảng 1 tạ (100 kg). Một chiếc ô tô con gia đình nặng khoảng bao nhiêu?', 'Grade 3 link: a motorbike weighs about 1 quintal (100 kg). About how heavy is a family car?'),
            options: [
              opt('Khoảng 15 tạ', 'About 15 quintals', 'Đúng rồi. 15 tạ = 1 500 kg, nặng gấp khoảng 15 lần xe máy.', 'Right. 15 quintals = 1,500 kg, about 15 motorbikes.', true),
              opt('Khoảng 15 yến', 'About 15 yen', '15 yến = 150 kg, chỉ hơn một chiếc xe máy một chút.', '15 yen = 150 kg, only a bit more than one motorbike.'),
              opt('Khoảng 15 tấn', 'About 15 tonnes', '15 tấn = 15 000 kg, bằng cả một xe tải lớn.', '15 tonnes = 15,000 kg, like a large truck.')
            ],
            explain: b('Ô tô con gia đình nặng khoảng 1 500 kg = 15 tạ = 1 tấn 5 tạ.', 'A family car weighs about 1,500 kg = 15 quintals = 1 tonne 5 quintals.')
          },
          {
            id: 'm4ms-a3',
            type: 'open',
            kind: 'find-error',
            prompt: b('Phiếu ghi: “12 bao gạo, mỗi bao 5 yến, tổng 6 tấn.” Phiếu sai ở đâu? Con sửa lại rồi kiểm tra bằng kg.', 'A slip reads: “12 rice sacks, 5 yen each, total 6 tonnes.” What is wrong? Fix it, then check in kg.'),
            points: [
              b('12 × 5 = 60, nhưng là 60 yến.', '12 × 5 = 60, but that is 60 yen.'),
              b('60 yến = 6 tạ (600 kg), không phải 6 tấn.', '60 yen = 6 quintals (600 kg), not 6 tonnes.'),
              b('Kiểm tra: mỗi bao 50 kg, 12 bao chưa tới 1 000 kg nên không thể là 6 tấn.', 'Check: each sack is 50 kg, so 12 sacks are under 1,000 kg and cannot be 6 tonnes.')
            ],
            model: b(
              'Phiếu sai đơn vị ở tổng. 12 × 5 = 60 yến = 6 tạ. Con kiểm tra bằng kg: 12 × 50 = 600 kg, chưa tới 1 tấn.',
              'The unit of the total is wrong. 12 × 5 = 60 yen = 6 quintals. Check in kg: 12 × 50 = 600 kg, less than 1 tonne.'
            ),
            explain: b('10 yến = 1 tạ nên 60 yến = 6 tạ.', '10 yen = 1 quintal, so 60 yen = 6 quintals.')
          }
        ],
        mission: b(
          'Khi đi cùng bố mẹ qua cầu hoặc thấy xe tải nhỏ, con thử đọc số ghi trên biển tròn viền đỏ rồi đổi sang kg xem là bao nhiêu.',
          'When riding with your parents past a bridge sign or small truck, read the tonne number and convert it to kg.'
        )
      },
      review: {
        cards: [
          { id: 'm4ms-r1', front: b('1 yến, 1 tạ, 1 tấn lần lượt bằng bao nhiêu kg?', 'How many kg are 1 yen, 1 quintal and 1 tonne?'), back: b('1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1 000 kg.', '1 yen = 10 kg; 1 quintal = 100 kg; 1 tonne = 1,000 kg.') },
          { id: 'm4ms-r2', front: b('Hai đơn vị liền kề trong dãy kg – yến – tạ – tấn hơn kém nhau mấy lần?', 'How many times larger is each step in kg – yen – quintal – tonne?'), back: b('Gấp nhau 10 lần (đổi lớn sang nhỏ thì nhân 10, ngược lại chia 10).', '10 times (multiply by 10 going down, divide by 10 going up).') },
          { id: 'm4ms-r3', front: b('Muốn so sánh 3 tạ với 250 kg, bước đầu tiên là gì?', 'What is the first step to compare 3 quintals and 250 kg?'), back: b('Đổi về cùng một đơn vị (3 tạ = 300 kg) rồi mới so sánh.', 'Convert both to the same unit (3 quintals = 300 kg) first.') },
          { id: 'm4ms-r4', front: b('Biển tròn viền đỏ ghi 8t ở đầu cầu giới hạn điều gì?', 'What does a red-bordered bridge sign marked 8t limit?'), back: b('Tổng khối lượng cả xe rỗng, người và hàng hoá không vượt 8 tấn.', 'Total mass of empty truck, people and cargo combined cannot exceed 8 tonnes.') },
          { id: 'm4ms-r5', front: b('Khi chở hàng mà còn dư phần nhỏ hơn một chuyến xe, ta tính số chuyến thế nào?', 'When hauling cargo leaves a remainder smaller than one truckload, how do you count trips?'), back: b('Phải cộng thêm 1 chuyến nữa để chở hết phần hàng còn dư.', 'Add one extra trip so the remaining cargo gets hauled too.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
