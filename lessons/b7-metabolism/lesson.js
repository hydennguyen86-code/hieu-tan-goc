/* b7-metabolism · Khái quát về trao đổi chất và chuyển hoá năng lượng (KHTN 7 Bài 21, k7 100–101)
 * Không có tiền đề. Liên hệ: b7-photosynthesis, b7-respiration.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) { return S.card(inner, h || 230); }

  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', LEAF = '#4ade80', BLUE = '#2563eb',
    AMBER = '#f59e0b', ORANGE = '#ea580c', RED = '#dc2626', TEAL = '#0d9488';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    opts = Object.assign({ size: 20, weight: 700, fill: INK }, opts || {}); var size = Math.max(18, opts.size || 18);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var two = !!en && en !== vi, enSize = Math.max(18, Math.round(size * 0.8));
    var lines = function (s, px) { return Array.isArray(s) ? s.map(function (line, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + Math.round(px * 1.15) + '"' : '') + '>' + esc(line) + '</tspan>'; }).join('') : esc(s); };
    var below = Array.isArray(vi) ? (vi.length - 1) * Math.round(size * 1.15) : 0;
    var out = '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + lines(vi, size) + '</text>';
    if (two) out += '<text class="en"' + a + ' y="' + (y + below + Math.round(enSize * 1.18)) + '" font-size="' + enSize + '">' + lines(en, enSize) + '</text>';
    return out + '</g>';
  }
  function box(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 12) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function arr(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || MUTED, w || 4); }

  /* 1. Hook: running child warms up, sweats, breathes faster, gets thirsty */
  var figHook = pic(
    '<circle cx="110" cy="68" r="22" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<path d="M110,90 L102,140 L78,176 M102,140 L132,174 M108,104 L138,118 M108,104 L80,122" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<circle cx="136" cy="60" r="4" fill="#38bdf8"/><circle cx="144" cy="72" r="4" fill="#38bdf8"/>' +
    T(272, 62, 'Thở nhanh hơn', 'Breathing faster', { size: 19, weight: 800, fill: BLUE }) +
    T(272, 114, 'Ra nhiều mồ hôi', 'More sweat', { size: 19, weight: 800, fill: TEAL }) +
    T(272, 166, 'Nóng lên, khát nước', 'Warmer and thirsty', { size: 19, weight: 800, fill: ORANGE }), 210);

  /* 2. Human exchange in/out */
  var figHuman = pic(
    box(8, 22, 134, 186, '#ecfdf5', GREEN, 12) +
    T(75, 52, 'Lấy vào', 'Take in', { size: 19, weight: 800, fill: GREEN }) +
    T(75, 104, 'Thức ăn', 'Food', { size: 18 }) +
    T(75, 156, 'Nước, O₂', 'Water, O₂', { size: 18 }) +
    arr(144, 115, 174, 115, GREEN, 4) +
    '<circle cx="200" cy="89" r="18" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    '<rect x="182" y="111" width="36" height="52" rx="10" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2"/>' +
    arr(226, 115, 256, 115, ORANGE, 4) +
    box(258, 22, 134, 186, '#fff7ed', ORANGE, 12) +
    T(325, 52, 'Thải ra', 'Give out', { size: 19, weight: 800, fill: ORANGE }) +
    T(325, 102, 'CO₂, mồ hôi', 'CO₂, sweat', { size: 18 }) +
    T(325, 152, ['Nước tiểu,', 'phân'], ['Urine,', 'faeces'], { size: 18 }), 224);

  /* 3. Plant exchange in/out */
  var figPlant = pic(
    box(8, 18, 136, 208, '#ecfdf5', GREEN, 12) +
    T(76, 46, 'Cây lấy vào', ['Plant', 'takes in'], { size: 18, weight: 800, fill: GREEN }) +
    T(76, 108, 'Ánh sáng', 'Light', { size: 18 }) +
    T(76, 156, ['Nước, CO₂,', 'khoáng'], ['Water, CO₂,', 'salts'], { size: 18 }) +
    arr(146, 122, 174, 122, GREEN, 4) +
    '<line x1="200" y1="168" x2="200" y2="96" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>' +
    '<ellipse cx="182" cy="122" rx="18" ry="9" transform="rotate(-25 182 122)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="218" cy="110" rx="18" ry="9" transform="rotate(25 218 110)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    arr(226, 122, 254, 122, ORANGE, 4) +
    box(256, 18, 136, 208, '#fff7ed', ORANGE, 12) +
    T(324, 46, 'Cây thải ra', ['Plant', 'gives out'], { size: 18, weight: 800, fill: ORANGE }) +
    T(324, 110, 'Oxygen (O₂)', 'Oxygen (O₂)', { size: 18 }) +
    T(324, 156, 'Hơi nước', ['Water', 'vapour'], { size: 18 }), 242);

  /* 4. Energy conversion */
  function energyFig(vi3, en3) { return pic(
    box(8, 32, 114, 156, '#fef3c7', AMBER, 12) +
    T(65, 62, ['Quang', 'năng'], ['Light', 'energy'], { size: 18, weight: 800, fill: '#b45309' }) +
    T(65, 146, 'Mặt Trời', 'Sunlight', { size: 18 }) +
    arr(124, 110, 144, 110, MUTED, 4) +
    box(146, 32, 108, 156, '#dcfce7', GREEN, 12) +
    T(200, 62, ['Hoá', 'năng'], 'Chemical', { size: 18, weight: 800, fill: GREEN }) +
    T(200, 146, 'Thức ăn', 'In food', { size: 18 }) +
    arr(256, 110, 276, 110, MUTED, 4) +
    box(278, 32, 114, 156, '#fee2e2', RED, 12) +
    T(335, 62, vi3, en3, { size: 18, weight: 800, fill: RED }) +
    T(335, 146, 'Vận động', 'Movement', { size: 18 }), 214); }
  /* why: box 3 shows what happens (not the energy names asked in c-energy); summary key point names them */
  var figEnergy = energyFig(['Chạy,', 'nóng lên'], ['Run,', 'warm up']);
  var figEnergyKP = energyFig(['Cơ,', 'nhiệt'], ['Kinetic,', 'heat']);

  /* 5. Roles: growth & reproduction (potato + chicken from SGK Hình 21.1, 21.2) */
  var figRoles = pic(
    box(16, 20, 176, 184, '#f0fdf4', GREEN, 12) +
    T(104, 48, ['Lớn lên,', 'phát triển'], ['Grow and', 'develop'], { size: 18, weight: 800, fill: GREEN }) +
    '<circle cx="72" cy="152" r="14" fill="#d6a76c" stroke="#92400e" stroke-width="2"/>' +
    arr(92, 152, 118, 152, GREEN, 3.5) +
    '<line x1="146" y1="174" x2="146" y2="126" stroke="' + GREEN + '" stroke-width="4"/>' +
    '<ellipse cx="132" cy="140" rx="14" ry="7" transform="rotate(-25 132 140)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    '<ellipse cx="160" cy="136" rx="14" ry="7" transform="rotate(25 160 136)" fill="' + LEAF + '" stroke="' + GREEN + '" stroke-width="2"/>' +
    box(208, 20, 176, 184, '#eff6ff', BLUE, 12) +
    T(296, 48, ['Cảm ứng,', 'sinh sản'], ['Respond,', 'reproduce'], { size: 18, weight: 800, fill: BLUE }) +
    '<ellipse cx="256" cy="154" rx="14" ry="18" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>' +
    arr(276, 154, 304, 154, BLUE, 3.5) +
    '<circle cx="336" cy="146" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    '<circle cx="348" cy="132" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>', 220);

  /* 6. Summary map */
  var figSummary = pic(
    box(8, 12, 384, 96, '#ecfdf5', GREEN, 12) +
    T(200, 38, ['Trao đổi chất:', 'lấy, biến đổi, thải chất'], ['Metabolism: take in,', 'transform, release waste'], { size: 18, weight: 800, fill: GREEN }) +
    arr(200, 110, 200, 130, MUTED, 4) +
    box(8, 132, 384, 96, '#fff7ed', ORANGE, 12) +
    T(200, 158, ['Chuyển hoá năng lượng:', 'đổi dạng năng lượng'], ['Energy conversion:', 'change energy forms'], { size: 18, weight: 800, fill: ORANGE }) +
    arr(200, 230, 200, 250, MUTED, 4) +
    box(8, 252, 384, 96, '#eff6ff', BLUE, 12) +
    T(200, 278, ['Giúp sinh vật tồn tại, lớn lên,', 'cảm ứng, sinh sản'], ['Keeps organisms alive, growing,', 'responding, reproducing'], { size: 18, weight: 800, fill: BLUE }), 360);

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* practice: a sprouting potato inside a closed dark cupboard (no light source drawn), "?" beside it */
  var figDarkPotato = pic(
    box(40, 20, 320, 176, '#334155', '#0f172a', 10) + '<line x1="200" y1="24" x2="200" y2="192" stroke="#1e293b" stroke-width="2"/>' +
    '<circle cx="190" cy="110" r="4" fill="#94a3b8"/><circle cx="210" cy="110" r="4" fill="#94a3b8"/>' +
    '<rect x="56" y="176" width="288" height="8" rx="3" fill="#475569"/>' +
    '<ellipse cx="128" cy="160" rx="42" ry="22" fill="#d6a76c" stroke="#92400e" stroke-width="2.5"/>' +
    '<circle cx="112" cy="156" r="2.5" fill="#92400e"/><circle cx="140" cy="166" r="2.5" fill="#92400e"/><circle cx="150" cy="152" r="2.5" fill="#92400e"/>' +
    '<path d="M110,140 Q100,110 112,84 Q120,70 116,58 M132,138 Q140,108 132,92 M146,144 Q164,124 174,104" fill="none" stroke="#f1f5f9" stroke-width="5" stroke-linecap="round"/>' +
    T(286, 120, '?', '?', { size: 40, weight: 800, fill: '#facc15' }) +
    T(128, 224, 'Củ khoai tây', 'A potato', { size: 18, weight: 800 }) +
    T(290, 224, 'Trong tủ tối', 'In a dark cupboard', { size: 18, weight: 800 }), 250);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
  /* apply: the same child at the same desk on a cold day and a warm day. No heat arrows (that is the answer). */
  function deskKid(cx, coat) {
    return '<rect x="' + (cx - 50) + '" y="150" width="100" height="10" rx="3" fill="#a16207"/>' +
      '<line x1="' + (cx - 42) + '" y1="160" x2="' + (cx - 42) + '" y2="196" stroke="#a16207" stroke-width="5"/><line x1="' + (cx + 42) + '" y1="160" x2="' + (cx + 42) + '" y2="196" stroke="#a16207" stroke-width="5"/>' +
      '<circle cx="' + cx + '" cy="88" r="18" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 22) + '" y="108" width="44" height="44" rx="10" fill="' + coat + '" stroke="#1e293b" stroke-width="2"/>' +
      '<rect x="' + (cx - 26) + '" y="140" width="52" height="8" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>';
  }
  function flake(x, y) { return '<path d="M' + (x - 8) + ',' + y + ' L' + (x + 8) + ',' + y + ' M' + (x - 4) + ',' + (y - 7) + ' L' + (x + 4) + ',' + (y + 7) + ' M' + (x + 4) + ',' + (y - 7) + ' L' + (x - 4) + ',' + (y + 7) + '" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>'; }
  var figColdDay = pic(
    box(14, 16, 176, 190, '#e0f2fe', '#38bdf8', 12) + flake(40, 40) + flake(156, 34) + flake(60, 76) + flake(166, 70) +
    deskKid(102, '#2563eb') + T(150, 120, '?', '?', { size: 30, weight: 800, fill: RED }) +
    box(210, 16, 176, 190, '#fef3c7', AMBER, 12) + '<circle cx="356" cy="44" r="14" fill="#fbbf24" stroke="' + AMBER + '" stroke-width="2.5"/>' +
    deskKid(298, '#4ade80') +
    T(102, 232, 'Trời lạnh', 'Cold day', { size: 18, weight: 800, fill: BLUE }) + T(298, 232, 'Trời ấm', 'Warm day', { size: 18, weight: 800, fill: ORANGE }), 262);

  KL.registerLesson({
    id: 'b7-metabolism',
    version: 6,
    minutes: 30,
    summary: q('Vì sao khi chạy nhanh, người con nóng lên, đổ mồ hôi và thở gấp hơn lúc ngồi yên?',
      'Why do you warm up, sweat and breathe faster when running than when sitting still?'),

    terms: [
      { vi: 'trao đổi chất', en: 'metabolism', note: q('lấy chất từ môi trường, biến đổi và thải chất thải', 'taking substances from the environment, changing them, and releasing waste') },
      { vi: 'chuyển hoá năng lượng', en: 'energy conversion', note: q('biến đổi năng lượng từ dạng này sang dạng khác', 'changing energy from one form to another') },
      { vi: 'quang năng', en: 'light energy', note: q('năng lượng từ ánh sáng Mặt Trời', 'energy from sunlight') },
      { vi: 'hoá năng', en: 'chemical energy', note: q('năng lượng tích trữ trong thức ăn, chất hữu cơ', 'energy stored inside food and organic matter') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ăn, thở, thải: trao đổi chất nuôi sống cơ thể', en: 'Eating, breathing, excreting: metabolism keeps us alive' },
        url: 'https://www.youtube.com/watch?v=NNRVD62bBpM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Hô hấp tế bào: đốt chất hữu cơ lấy năng lượng', en: 'Cell respiration: breaking down food for energy' },
        url: 'https://www.youtube.com/watch?v=GVFBMD_kH44' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Tóm tắt nhanh trao đổi chất và chuyển hoá năng lượng', en: 'Quick summary of metabolism and energy conversion' },
        url: 'https://www.youtube.com/watch?v=9yQ0U2VOe-U' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Năng lượng trong cơ thể sống', 'Energy in living organisms (English)'),
        url: search('energy conversion in living organisms middle school science') }
    ],

    steps: {
      hook: {
        scenario: q('Sau khi chạy quanh sân trường, con thấy người nóng bừng, trán lấm tấm mồ hôi, tim đập nhanh, thở gấp và rất khát nước.',
          'After running around the schoolyard, you feel hot, sweaty, out of breath and thirsty.'),
        figure: { svg: figHook,
          alt: q('Hình một bạn đang chạy, bên cạnh ghi thở nhanh hơn, ra nhiều mồ hôi, nóng lên và khát nước.',
            'A running student next to three labels: breathing faster, more sweat, warmer and thirsty.') },
        prompt: q('Những thay đổi ấy cho thấy cơ thể đang làm gì mạnh hơn?', 'What do those changes show your body is doing more intensely?'),
        options: [
          { text: q('Chỉ mất nước, không liên quan đến năng lượng', 'Only losing water, unrelated to energy') },
          { text: q('Trao đổi chất và chuyển hoá diễn ra mạnh hơn', 'Metabolism and energy conversion are running faster') },
          { text: q('Cơ thể ngừng lấy chất mới để giữ nhiệt', 'The body stops taking in new substances to save heat') }
        ],
        answer: 1,
        reveal: q('Khi chạy, cơ bắp cần nhiều năng lượng nên cơ thể lấy thêm oxygen để phân giải chất dinh dưỡng, đồng thời toả nhiệt, ra mồ hôi và thải nhiều CO₂ hơn.',
          'Running muscles need extra energy, so the body takes in more oxygen to break down nutrients, releasing heat, sweat and more CO₂.')
      },

      explore: {
        intro: q('Con dùng bảng tương tác để xếp chất vào nhóm “Vào” hoặc “Ra” cho người và cây, rồi ghép chuỗi biến đổi năng lượng.',
          'Use the widget to sort substances into “In” or “Out” for a human and a plant, then build the energy chain.'),
        widget: 'b7-metabolism/exchange-lab',
        tasks: [
          { id: 'sort-human', auto: true, text: q('Xếp đúng tất cả các thẻ Vào và Ra cho cơ thể người.', 'Sort all In and Out cards for the human body.') },
          { id: 'sort-plant', auto: true, text: q('Chuyển sang Cây xanh và xếp đúng các thẻ Vào và Ra.', 'Switch to Plant and sort its In and Out cards.') },
          { id: 'chain', auto: true, text: q('Chuyển sang Chuỗi năng lượng và ghép đúng thứ tự một ví dụ.', 'Switch to Energy chain and order one example.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Trao đổi chất** là quá trình sinh vật lấy chất từ môi trường, biến đổi thành chất cần thiết, tạo năng lượng và trả lại chất thải.',
            '**Metabolism** is how organisms take in substances, turn them into needed materials and energy, and return waste.') },
          { type: 'chain', title: q('Sinh vật luôn trao đổi chất và năng lượng', 'Organisms always exchange matter and energy'), items: [
            { svg: figHuman,
              alt: q('Người lấy vào thức ăn, nước, oxygen và thải ra carbon dioxide, mồ hôi, nước tiểu, phân.',
                'A human takes in food, water and oxygen, and gives out carbon dioxide, sweat, urine and faeces.'),
              text: q('Người lấy thức ăn, nước, oxygen và thải CO₂, mồ hôi, nước tiểu.', 'Humans take in food, water, O₂ and release CO₂, sweat, urine.') },
            { svg: figPlant,
              alt: q('Cây xanh lấy vào ánh sáng, nước, khí CO₂, chất khoáng và thải ra khí oxygen, hơi nước.',
                'A green plant takes in light, water, CO₂ and minerals, and gives out oxygen and water vapour.'),
              text: q('Cây xanh cũng trao đổi chất: hút nước, khoáng, CO₂ và thải O₂, hơi nước.', 'Plants also exchange matter: taking water, minerals, CO₂ and releasing O₂, vapour.') },
            { svg: figEnergy,
              alt: q('Quang năng từ Mặt Trời chuyển thành hoá năng trong thức ăn, rồi sang dạng năng lượng giúp vận động và toả nhiệt.',
                'Light energy turns into chemical energy in food, then into energy for movement and warmth.'),
              text: q('**Chuyển hoá năng lượng** là đổi năng lượng từ dạng này sang dạng khác.', '**Energy conversion** changes energy from one form to another.') },
            { svg: figRoles,
              alt: q('Khoai tây nảy mầm lớn lên và gà con lớn thành gà trưởng thành đẻ trứng.',
                'A sprouting potato grows into a plant and a chick grows into an adult hen laying eggs.'),
              text: q('Hai quá trình luôn đi cùng nhau giúp sinh vật tồn tại, lớn lên, sinh sản.', 'Both processes always work together to keep organisms alive, growing and reproducing.') }
          ] },
          { type: 'check', question: { id: 'c-energy', type: 'mcq',
            prompt: q('Khi con chạy bộ, hoá năng từ thức ăn biến đổi chủ yếu thành những dạng năng lượng nào?',
              'When you jog, chemical energy from food changes mainly into which forms of energy?'),
            options: [
              { text: q('Quang năng và điện năng trong cơ thể', 'Light energy and electrical energy inside'),
                feedback: q('Cơ thể người không phát sáng như đèn khi chạy.', 'The human body does not shine light when running.') },
              { text: q('Cơ năng giúp chạy và nhiệt năng', 'Kinetic energy and heat energy'), correct: true,
                feedback: q('Đúng. Cơ bắp co duỗi tạo cơ năng để chạy và toả nhiệt năng làm người nóng lên.', 'Right. Muscles produce kinetic energy for movement and heat that warms you up.') },
              { text: q('Năng lượng tự biến mất hết', 'Energy simply vanishes away'),
                feedback: q('Năng lượng không tự mất đi, nó chỉ chuyển sang dạng khác.', 'Energy does not vanish; it changes from one form to another.') }
            ],
            explain: q('Khi vận động, hoá năng trong thức ăn chuyển thành cơ năng (giúp di chuyển) và nhiệt năng (làm ấm cơ thể).',
              'During movement, chemical energy in food becomes mechanical energy and heat energy.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây xanh không ăn nên không trao đổi chất.”** Sai. Cây lấy nước, chất khoáng qua rễ và CO₂ qua lá để tự tạo chất hữu cơ, rồi thải O₂ và hơi nước.',
            '"Plants do not eat, so they have no metabolism." Wrong. Plants take in water, minerals and CO₂ to make organic matter, and release O₂ and water vapour.') },
          { type: 'callout', kind: 'model', text: q('Sơ đồ và thẻ phân loại trong bài là mô hình rút gọn các chất chính để con dễ nhìn chiều vào và ra.',
            'The diagrams and sorting cards are simplified models showing the main inputs and outputs.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Ba khối nối tiếp: Trao đổi chất và Chuyển hoá năng lượng giúp sinh vật tồn tại, lớn lên, cảm ứng, sinh sản.',
            'Three connected boxes: Metabolism and Energy conversion keep organisms alive, growing, responding and reproducing.') },
        keyPoints: [
          { svg: figHuman, alt: q('Người lấy chất vào và thải chất ra.', 'Humans take substances in and release waste.'),
            text: q('Trao đổi chất giúp cơ thể lấy nguyên liệu và thải chất thải.', 'Metabolism brings in materials and removes waste.') },
          { svg: figEnergyKP, alt: q('Biến đổi quang năng, hoá năng, cơ năng, nhiệt năng.', 'Light, chemical, kinetic and heat energy.'),
            text: q('Chuyển hoá năng lượng đổi năng lượng từ dạng này sang dạng khác.', 'Energy conversion changes energy from one form to another.') },
          { svg: figRoles, alt: q('Sinh trưởng, phát triển, cảm ứng, sinh sản.', 'Growth, development, responses and reproduction.'),
            text: q('Không có trao đổi chất, sinh vật không thể tồn tại.', 'Without metabolism, no organism can survive.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Ở bài Quang hợp, con sẽ thấy cụ thể cách lá cây chuyển quang năng thành hoá năng.',
            'In Photosynthesis, you will see exactly how leaves turn light energy into chemical energy.') },
          { lesson: 'b7-respiration', note: q('Ở bài Hô hấp tế bào, con sẽ học cách tế bào giải phóng năng lượng từ chất hữu cơ.',
            'In Cellular respiration, you will learn how cells release energy from organic matter.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-stop', type: 'mcq', kind: 'what-if',
            prompt: q('Điều gì xảy ra nếu quá trình trao đổi chất ở một sinh vật dừng lại hoàn toàn?',
              'What happens if metabolism stops completely in a living organism?'),
            options: [
              { text: q('Sinh vật sẽ ngủ đông chờ khoẻ lại', 'It hibernates until it recovers'),
                feedback: q('Khi ngủ đông, trao đổi chất chỉ chậm lại chứ không dừng hẳn.', 'During hibernation, metabolism slows down; it does not stop completely.') },
              { text: q('Sinh vật không thể sống và sẽ chết', 'The organism cannot live and will die'), correct: true,
                feedback: q('Đúng. Mọi cơ thể sống đều phải trao đổi chất liên tục để tồn tại.', 'Right. Every living organism needs continuous metabolism to stay alive.') },
              { text: q('Sinh vật chỉ ngừng lớn nhưng vẫn sống', 'It stops growing but lives normally'),
                feedback: q('Không chỉ ngừng lớn, tế bào cũng không còn năng lượng để hoạt động.', 'Without metabolism, cells also lack energy to stay alive.') }
            ],
            explain: q('Trao đổi chất dừng lại thì tế bào không có nguyên liệu và năng lượng, nên sinh vật sẽ chết.',
              'If metabolism stops, cells lose both building materials and energy, so the organism dies.') },

          { id: 'p-plant-in', type: 'mcq', kind: 'explain',
            prompt: q('Trong quá trình trao đổi chất, cây xanh lấy những chất nào từ môi trường?',
              'During metabolism, which substances does a green plant take in from its environment?'),
            options: [
              { text: q('Thức ăn nấu chín và sữa', 'Cooked food and milk'),
                feedback: q('Cây tự tổng hợp chất hữu cơ, không ăn thức ăn như động vật.', 'Plants make their own organic food rather than eating like animals.') },
              { text: q('Nước, chất khoáng và khí CO₂', 'Water, minerals and CO₂'), correct: true,
                feedback: q('Đúng. Cây lấy nước, khoáng qua rễ và CO₂ qua lá để quang hợp; cây cũng lấy O₂ để hô hấp.', 'Right. Roots take water and minerals, leaves take CO₂ for photosynthesis; plants also take O₂ to respire.') },
              { text: q('Chỉ lấy nước sạch, không cần chất khí', 'Only plain water without gases'),
                feedback: q('Nếu thiếu CO₂ và O₂, cây không thể quang hợp hay hô hấp.', 'Without CO₂ and O₂, plants cannot photosynthesise or respire.') }
            ],
            explain: q('Cây xanh lấy nước, chất khoáng từ đất và trao đổi khí CO₂, O₂ với không khí.',
              'Green plants absorb water and minerals from soil and exchange CO₂ and O₂ with air.') },

          { id: 'p-run-hungry', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao sau một buổi lao động hay chạy nhảy nhiều, con thường thấy nhanh đói hơn?',
              'Why do you get hungry sooner after hard work or running?'),
            options: [
              { text: q('Dạ dày co bóp nhanh đẩy thức ăn ra ngoài', 'The stomach pushes food out much faster'),
                feedback: q('Không phải đẩy bỏ thức ăn, mà chất dinh dưỡng đã được dùng để tạo năng lượng.', 'Food is not wasted; nutrients are used up to release energy.') },
              { text: q('Cơ thể tiêu tốn nhiều năng lượng hơn trước', 'The body used much more energy than before'), correct: true,
                feedback: q('Đúng. Vận động mạnh cần nhiều năng lượng nên cơ thể cần nạp thêm thức ăn.', 'Right. Heavy activity burns more energy, so the body signals hunger to refuel.') },
              { text: q('Mồ hôi mang hết chất bột đường ra ngoài da', 'Sweat carries all carbohydrates out through skin'),
                feedback: q('Mồ hôi chủ yếu là nước và một ít muối khoáng, không phải chất bột đường.', 'Sweat is mostly water and salts, not carbohydrates.') }
            ],
            explain: q('Khi vận động mạnh, tốc độ chuyển hoá năng lượng tăng cao nên cơ thể mau đói và khát hơn.',
              'Vigorous activity speeds up energy conversion, making you hungry and thirsty sooner.') },

          { id: 'p-error-pair', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Nam nói: “Trao đổi chất và chuyển hoá năng lượng là hai việc tách rời nhau.” Nam sai ở đâu?',
              'Nam says: “Metabolism and energy conversion are two separate things.” Where is he wrong?'),
            options: [
              { text: q('Hai quá trình luôn gắn liền mật thiết nhau', 'Both processes are always closely linked'), correct: true,
                feedback: q('Đúng. Biến đổi chất luôn đi kèm tích luỹ hoặc giải phóng năng lượng.', 'Right. Transforming matter always stores or releases energy.') },
              { text: q('Chỉ thực vật mới gắn liền hai quá trình', 'Only plants link these two processes'),
                feedback: q('Cả thực vật và động vật đều gắn liền hai quá trình này.', 'Both plants and animals link these two processes.') },
              { text: q('Nam nói đúng, vì năng lượng không nằm trong chất', 'Nam is right, because energy is never in matter'),
                feedback: q('Thức ăn là chất nhưng lại chứa hoá năng dự trữ bên trong.', 'Food is matter that stores chemical energy inside it.') }
            ],
            explain: q('Trao đổi chất cung cấp nguyên liệu để chuyển hoá năng lượng, nên hai quá trình luôn đi cùng nhau.',
              'Metabolism supplies the matter for energy conversion, so they are always linked.') },

          { id: 'p-connect-photo', type: 'mcq', kind: 'connect',
            figure: {
              svg: '<svg viewBox="0 0 400 356" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="356" rx="16" fill="#f8fafc"/>' +
                '<rect x="14" y="14" width="372" height="68" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
                T(200, 45, 'Ánh sáng Mặt Trời', 'Sunlight', { size: 22, weight: 700, fill: '#d97706' }) +
                KL.svg.arrow(200, 86, 200, 108, '#15803d', 4) +
                '<rect x="14" y="112" width="372" height="68" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
                T(200, 143, 'Lá xanh quang hợp', 'Green leaves photosynthesise', { size: 22, weight: 700, fill: '#15803d' }) +
                KL.svg.arrow(200, 184, 200, 206, '#0369a1', 4) +
                '<rect x="14" y="210" width="372" height="68" rx="14" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>' +
                T(200, 241, 'Chất hữu cơ: hoá năng', 'Organic matter: chemical energy', { size: 22, weight: 700, fill: '#0369a1' }) +
                T(200, 316, 'Năng lượng nào → hoá năng?', 'Which energy → chemical?', { size: 22, weight: 700, fill: '#1e293b' }) +
                '</svg>',
              alt: q('Sơ đồ nối bài Quang hợp: ánh sáng Mặt Trời chiếu vào lá xanh quang hợp, tạo hoá năng trong chất hữu cơ.', 'Bridge diagram to Photosynthesis: sunlight reaches green leaves, which photosynthesise and make chemical energy in organic matter.')
            },
            prompt: q('Trong quang hợp ở lá cây, dạng năng lượng nào được chuyển thành hoá năng?',
              'In plant photosynthesis, which form of energy is turned into chemical energy?'),
            options: [
              { text: q('Quang năng do diệp lục hấp thụ', 'Light absorbed by chlorophyll'), correct: true,
                feedback: q('Đúng. Diệp lục hấp thụ quang năng để tổng hợp chất hữu cơ.', 'Right. Chlorophyll absorbs light energy to build organic matter.') },
              { text: q('Cơ năng từ gió thổi qua lá', 'Kinetic energy from wind'),
                feedback: q('Gió làm rung lá nhưng không tạo ra chất hữu cơ cho cây.', 'Wind moves leaves but does not build organic matter.') },
              { text: q('Âm năng từ tiếng ồn ở xung quanh', 'Sound energy from nearby noise'),
                feedback: q('Âm thanh không phải nguồn năng lượng của quang hợp.', 'Sound is not the energy source for photosynthesis.') }
            ],
            explain: q('Quang hợp chuyển quang năng thành hoá năng tích trữ trong glucose và tinh bột.',
              'Photosynthesis converts light energy into chemical energy stored in glucose and starch.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-met-whatif-dark-potato', type: 'mcq', kind: 'what-if',
            figure: { svg: figDarkPotato, alt: q('Củ khoai tây mọc mầm dài bên trong ngăn tủ tối kín ánh sáng kèm dấu hỏi.', 'A sprouting potato inside a closed dark cupboard with a question mark beside it.') },
            prompt: q('Củ khoai tây cất trong tủ tối vài tuần vẫn mọc mầm dài. Không có ánh sáng, năng lượng cho mầm lớn lấy từ đâu?', 'A potato stored in a dark cupboard for weeks still grows long sprouts. With no light, where does the energy for sprouting come from?'),
            options: [
              { text: q('Hoá năng trong chất hữu cơ dự trữ sẵn ở củ', 'Chemical energy in organic nutrients stored inside the tuber'), correct: true,
                feedback: q('Đúng. Củ khoai tây dự trữ sẵn tinh bột và chất hữu cơ chứa hoá năng; khi ở trong tối, mầm dùng nguồn hoá năng này để lớn lên.', 'Right. A potato stores starch and organic matter rich in chemical energy; in the dark, sprouts use that stored chemical energy to grow.') },
              { text: q('Quang năng, vì mầm nào cũng cần ánh sáng mới lớn', 'Light energy, because every plant sprout needs sunlight to grow'),
                feedback: q('Trong tủ tối không có ánh sáng chiếu vào nên không có quang năng. Mầm khoai tây đang dùng năng lượng dự trữ sẵn trong củ.', 'There is no light inside a dark cupboard, so light energy is absent. The sprout relies on energy already stored inside the tuber.') },
              { text: q('Từ nước trong củ tạo ra năng lượng', 'From water in the tuber, because water creates energy'),
                feedback: q('Nước giúp hoà tan và vận chuyển chất, không tự tạo năng lượng. Nguồn năng lượng cho mầm lớn là hoá năng tích trong chất hữu cơ của củ.', 'Water dissolves and transports substances but does not create energy. The sprout\'s energy comes from chemical energy in stored organic matter.') }
            ],
            explain: q('Không có ánh sáng để quang hợp, mầm khoai tây lấy năng lượng từ hoá năng dự trữ trong các chất hữu cơ của củ.', 'Without light for photosynthesis, potato sprouts draw on chemical energy stored in the tuber\'s organic matter.') }
        ]
      },

      apply: {
        intro: q('Con hãy quan sát thói quen ăn uống và vận động hằng ngày của mình.',
          'Observe your daily eating and exercise habits.'),
        questions: [
          { id: 'a-water-sport', type: 'mcq', kind: 'real-world',
            prompt: q('Sau giờ đá bóng trời nắng, việc nào giúp cơ thể bù lại phần đã mất qua mồ hôi và hơi thở?',
              'After playing football in the sun, what helps replace what was lost in sweat and breath?'),
            options: [
              { text: q('Uống đủ nước đun sôi để nguội bù lại', 'Drink boiled, cooled water to rehydrate'), correct: true,
                feedback: q('Đúng. Uống nước giúp bù lượng nước mất và hỗ trợ trao đổi chất.', 'Right. Drinking water replaces lost fluid and supports metabolism.') },
              { text: q('Nhịn uống để cơ thể tự giữ nước lại', 'Avoid drinking to keep water inside'),
                feedback: q('Nhịn uống làm cơ thể thiếu nước và dễ mệt lả.', 'Skipping water causes dehydration and fatigue.') },
              { text: q('Chỉ ăn thật nhiều đồ ngọt thay cho uống nước', 'Eat only sweet snacks instead of drinking water'),
                feedback: q('Đồ ngọt không thay thế được nước cho tế bào.', 'Sweets cannot replace water for your cells.') }
            ],
            explain: q('Vận động làm mất nhiều nước và năng lượng nên cần uống đủ nước và ăn uống hợp lí.',
              'Exercise loses water and energy, so proper hydration and balanced food are essential.') },

          { id: 'a-sort-role', type: 'classify', kind: 'explain',
            prompt: q('Mỗi hiện tượng dưới đây thuộc về trao đổi chất hay chuyển hoá năng lượng?',
              'Does each example show metabolism (matter) or energy conversion?'),
            buckets: [
              { id: 'matter', label: { vi: 'Trao đổi chất', en: 'Metabolism (matter)' } },
              { id: 'energy', label: { vi: 'Chuyển hoá năng lượng', en: 'Energy conversion' } }
            ],
            items: [
              { text: q('Rễ cây hút nước từ đất', 'Roots absorb water from soil'), bucket: 'matter',
                feedback: q('Lấy nước từ môi trường vào cơ thể là trao đổi chất.', 'Taking water from the environment is metabolism.') },
              { text: q('Quang năng đổi thành hoá năng ở lá', 'Light energy becomes chemical energy in leaves'), bucket: 'energy',
                feedback: q('Biến đổi dạng năng lượng là chuyển hoá năng lượng.', 'Changing from light to chemical energy is energy conversion.') },
              { text: q('Thải khí CO₂ khi thở ra', 'Breathing out CO₂'), bucket: 'matter',
                feedback: q('Đưa chất thải ra môi trường là trao đổi chất.', 'Releasing waste gas to the environment is metabolism.') },
              { text: q('Hoá năng đổi thành nhiệt làm ấm người', 'Chemical energy becomes heat warming the body'), bucket: 'energy',
                feedback: q('Hoá năng chuyển sang nhiệt năng là chuyển hoá năng lượng.', 'Chemical energy turning into heat is energy conversion.') }
            ],
            explain: q('Trao đổi chất nói về đường đi của các chất; chuyển hoá năng lượng nói về sự đổi dạng năng lượng.',
              'Metabolism tracks substances moving and changing; energy conversion tracks energy changing forms.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-met-apply-cold-hungry', type: 'mcq', kind: 'real-world',
            figure: { svg: figColdDay, alt: q('Hai khung so sánh bạn nhỏ ngồi học trong trời lạnh có bông tuyết kèm dấu hỏi bên trái, và ngồi học trong trời ấm bên phải.', 'Two panels comparing a student studying in cold snowy weather with ? on the left versus warm weather on the right.') },
            prompt: q('Mùa đông trời lạnh buốt, chỉ ngồi học ở phòng gió lùa một buổi mà Lan thấy mau đói hơn hôm trời ấm. Giải thích nào hợp lí nhất?', 'On a freezing winter day, just sitting in a chilly room makes Lan hungry sooner than on a warm day. Which explanation fits best?'),
            options: [
              { text: q('Cơ thể tăng chuyển hoá hoá năng thành nhiệt năng để giữ ấm', 'The body converts more chemical energy into heat to stay warm'), correct: true,
                feedback: q('Đúng. Để giữ thân nhiệt ổn định trong trời lạnh, cơ thể phải phân giải nhiều chất dinh dưỡng hơn để tạo thêm nhiệt năng, nên mau đói hơn.', 'Right. To keep body temperature steady in cold air, the body breaks down more nutrients to produce extra heat, causing hunger sooner.') },
              { text: q('Không khí lạnh làm dạ dày co nhỏ lại nên không chứa được cơm', 'Cold air shrinks the stomach so it cannot hold food'),
                feedback: q('Nhiệt độ ngoài trời không làm dạ dày co nhỏ lại. Cảm giác mau đói xuất hiện vì cơ thể đã dùng nhiều năng lượng hơn để giữ ấm.', 'Cold air does not shrink your stomach. You feel hungry sooner because your body spent extra energy producing heat.') },
              { text: q('Ngồi yên nên cơ thể không tốn năng lượng, chỉ thèm ăn', 'Sitting still uses no energy at all, so she only feels hungry'),
                feedback: q('Dù ngồi yên không tạo nhiều cơ năng, cơ thể vẫn phải tiêu tốn hoá năng để tạo nhiệt năng giữ ấm, nên vẫn đói nhanh hơn khi trời lạnh.', 'Even when sitting still, the body spends chemical energy to make heat and stay warm, causing hunger sooner in cold weather.') }
            ],
            explain: q('Nhiệt năng toả ra từ chuyển hoá năng lượng giúp giữ ấm cơ thể; trời càng lạnh, cơ thể càng tốn thêm hoá năng nên mau đói hơn.', 'Heat from energy conversion keeps the body warm; in colder weather, more chemical energy is spent, so hunger arrives sooner.') }
        ],
        mission: q('Hôm nay khi chạy nhảy hoặc đi bộ cùng bố mẹ, con để ý xem nhịp thở và mồ hôi thay đổi ra sao, rồi giải thích cho bố mẹ nghe vì sao mình cần uống thêm nước.',
          'Today while walking or exercising with a parent, notice how your breathing and sweat change, and explain why you need extra water.')
      },

      review: {
        cards: [
          { id: 'def-metab', front: q('Trao đổi chất là gì?', 'What is metabolism?'),
            back: q('Là quá trình cơ thể lấy chất từ môi trường, biến đổi thành chất cần thiết, tạo năng lượng và thải chất thải.',
              'Taking substances from the environment, turning them into needed materials and energy, and releasing waste.') },
          { id: 'def-energy', front: q('Chuyển hoá năng lượng là gì?', 'What is energy conversion?'),
            back: q('Là sự biến đổi năng lượng từ dạng này sang dạng khác, như quang năng thành hoá năng, hoá năng thành cơ năng và nhiệt năng.',
              'Changing energy from one form to another, such as light to chemical energy, or chemical to kinetic and heat energy.') },
          { id: 'roles', front: q('Vai trò của trao đổi chất và chuyển hoá năng lượng?', 'Why are metabolism and energy conversion needed?'),
            back: q('Giúp sinh vật tồn tại, sinh trưởng, phát triển, cảm ứng, vận động và sinh sản.',
              'They keep organisms alive and enable growth, development, responses, movement and reproduction.') },
          { id: 'human-in-out', front: q('Cơ thể người lấy vào và thải ra những gì?', 'What does the human body take in and release?'),
            back: q('Lấy thức ăn, nước, oxygen; thải carbon dioxide, mồ hôi, nước tiểu và phân.',
              'Takes in food, water and oxygen; releases carbon dioxide, sweat, urine and faeces.') },
          { id: 'plant-in-out', front: q('Cây xanh trao đổi những chất gì với môi trường?', 'What does a green plant exchange with its environment?'),
            back: q('Lấy ánh sáng, nước, chất khoáng, CO₂ và O₂; thải khí oxygen, hơi nước và CO₂.',
              'Takes in light, water, minerals, CO₂ and O₂; releases oxygen, water vapour and CO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-metabolism", {
 "figures": {
  "p-stop": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"110\" r=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"120\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#dc2626\">?</text><line x1=\"24\" y1=\"110\" x2=\"137\" y2=\"110\" stroke=\"#16a34a\" stroke-width=\"4\"/><polygon points=\"146,110 137,114.1 137,106\" fill=\"#16a34a\"/><line x1=\"254\" y1=\"110\" x2=\"367\" y2=\"110\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"376,110 367,114.1 367,106\" fill=\"#ea580c\"/><line x1=\"72\" y1=\"92\" x2=\"104\" y2=\"128\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"104\" y1=\"92\" x2=\"72\" y2=\"128\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"296\" y1=\"92\" x2=\"328\" y2=\"128\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"328\" y1=\"92\" x2=\"296\" y2=\"128\" stroke=\"#dc2626\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"82\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Thức ăn, O₂</text><text class=\"en\" x=\"82\" y=\"73\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Food, O₂</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"318\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">CO₂, chất thải</text><text class=\"en\" x=\"318\" y=\"73\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">CO₂, waste</text></g></svg>",
   "alt": {
    "vi": "Sinh vật ở giữa có mũi tên vào và ra đều bị gạch chéo đỏ kèm dấu hỏi.",
    "en": "Organism in the centre with both incoming and outgoing arrows blocked by red Xs and a question mark."
   }
  },
  "p-plant-in": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"346\" cy=\"46\" r=\"16\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"366\" y1=\"46\" x2=\"373\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"360\" y1=\"60\" x2=\"365\" y2=\"65\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"346\" y1=\"66\" x2=\"346\" y2=\"73\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"332\" y1=\"60\" x2=\"327\" y2=\"65\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"326\" y1=\"46\" x2=\"319\" y2=\"46\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"332\" y1=\"32\" x2=\"327\" y2=\"27\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"346\" y1=\"26\" x2=\"346\" y2=\"19\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"360\" y1=\"32\" x2=\"365\" y2=\"27\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"150\" width=\"368\" height=\"54\" rx=\"8\" fill=\"#fef3c7\"/><line x1=\"200\" y1=\"150\" x2=\"200\" y2=\"70\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"174\" cy=\"100\" rx=\"22\" ry=\"11\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><ellipse cx=\"226\" cy=\"92\" rx=\"22\" ry=\"11\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/><path d=\"M200,150 Q186,174 172,188 M200,150 Q214,174 228,188 M200,150 L200,192\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"3\"/><line x1=\"72\" y1=\"96\" x2=\"138\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"146,96 138,99.6 138,92.4\" fill=\"#2563eb\"/><line x1=\"72\" y1=\"174\" x2=\"154\" y2=\"174\" stroke=\"#0284c7\" stroke-width=\"3.5\"/><polygon points=\"162,174 154,177.6 154,170.4\" fill=\"#0284c7\"/><circle cx=\"46\" cy=\"96\" r=\"18\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"46\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">?</text><circle cx=\"46\" cy=\"174\" r=\"18\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"46\" y=\"182\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#0284c7\">?</text></svg>",
   "alt": {
    "vi": "Cây xanh dưới ánh nắng có hai mũi tên gắn dấu hỏi đi vào lá và rễ.",
    "en": "Green plant under sunlight with two question-mark arrows entering its leaves and roots."
   }
  },
  "p-run-hungry": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"118\" cy=\"56\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"118\" y1=\"72\" x2=\"108\" y2=\"124\" stroke=\"#2563eb\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"114\" y1=\"88\" x2=\"148\" y2=\"102\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"114\" y1=\"88\" x2=\"86\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"108\" y1=\"124\" x2=\"140\" y2=\"164\" stroke=\"#1e293b\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"108\" y1=\"124\" x2=\"78\" y2=\"162\" stroke=\"#1e293b\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"144\" cy=\"54\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"152\" cy=\"66\" r=\"3.5\" fill=\"#38bdf8\"/><rect x=\"242\" y=\"54\" width=\"60\" height=\"114\" rx=\"8\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"3\"/><rect x=\"258\" y=\"42\" width=\"28\" height=\"12\" rx=\"3\" fill=\"#334155\"/><rect x=\"250\" y=\"136\" width=\"44\" height=\"24\" rx=\"4\" fill=\"#ef4444\"/><line x1=\"272\" y1=\"72\" x2=\"272\" y2=\"118\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"272,126 268.4,118 275.6,118\" fill=\"#dc2626\"/><circle cx=\"344\" cy=\"110\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"344\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Bạn nhỏ chạy bộ toát mồ hôi bên cạnh thanh pin cơ thể tụt xuống kèm dấu hỏi.",
    "en": "Child jogging and sweating next to a draining body battery icon with a question mark."
   }
  },
  "p-error-pair": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"60\" width=\"154\" height=\"92\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"234\" y=\"60\" width=\"154\" height=\"92\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"188\" y=\"34\" width=\"24\" height=\"148\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"106\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"89\" y=\"100\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Trao đổi chất</text><text class=\"en\" x=\"89\" y=\"118\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Metabolism</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"90\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Chuyển hoá</text><text class=\"en\" x=\"311\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Energy</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"126\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">năng lượng</text><text class=\"en\" x=\"311\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">conversion</text></g></svg>",
   "alt": {
    "vi": "Hai hộp Trao đổi chất và Chuyển hoá năng lượng bị tường ngăn cách kèm dấu hỏi cam.",
    "en": "Metabolism and energy conversion boxes separated by a wall with an orange question mark."
   }
  },
  "a-water-sport": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"56\" cy=\"46\" r=\"18\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><circle cx=\"196\" cy=\"70\" r=\"22\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2.2\"/><rect x=\"174\" y=\"96\" width=\"44\" height=\"58\" rx=\"12\" fill=\"#3b82f6\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"174\" y1=\"112\" x2=\"148\" y2=\"132\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"112\" x2=\"244\" y2=\"132\" stroke=\"#b45309\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"186\" y1=\"154\" x2=\"180\" y2=\"188\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"206\" y1=\"154\" x2=\"212\" y2=\"188\" stroke=\"#1e293b\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M228,62 Q233,72 228,76 Q223,72 228,62 Z\" fill=\"#38bdf8\"/><path d=\"M238,78 Q243,88 238,92 Q233,88 238,78 Z\" fill=\"#38bdf8\"/><path d=\"M164,66 Q169,76 164,80 Q159,76 164,66 Z\" fill=\"#38bdf8\"/><circle cx=\"280\" cy=\"176\" r=\"16\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"280,166 287,172 284,180 276,180 273,172\" fill=\"#1e293b\"/><circle cx=\"338\" cy=\"84\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"338\" y=\"92\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"112\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sau đá bóng</text><text class=\"en\" x=\"112\" y=\"199\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">After football</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ ướt mồ hôi dưới nắng sau giờ đá bóng bên cạnh quả bóng và dấu hỏi.",
    "en": "Sweaty child in the sun after playing football beside a soccer ball and a question mark."
   }
  },
  "a-sort-role": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"20\" width=\"174\" height=\"180\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"196\" y=\"20\" width=\"194\" height=\"180\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"10\" y1=\"96\" x2=\"184\" y2=\"96\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"196\" y1=\"96\" x2=\"390\" y2=\"96\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"97\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Trao đổi chất</text><text class=\"en\" x=\"97\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Metabolism</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"293\" y=\"44\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\"><tspan x=\"293\">Chuyển hoá</tspan><tspan x=\"293\" dy=\"20\">năng lượng</tspan></text><text class=\"en\" x=\"293\" y=\"86\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Energy change</text></g><circle cx=\"97\" cy=\"136\" r=\"22\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"97\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#64748b\">?</text><circle cx=\"293\" cy=\"136\" r=\"22\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"293\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#64748b\">?</text></svg>",
   "alt": {
    "vi": "Hai cột trống Trao đổi chất và Chuyển hoá năng lượng kèm dấu hỏi.",
    "en": "Two empty columns for metabolism and energy conversion with question marks."
   }
  }
 },
 "cards": {
  "def-metab": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"200\" cy=\"112\" rx=\"54\" ry=\"44\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"112\" r=\"16\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"20\" y1=\"112\" x2=\"128\" y2=\"112\" stroke=\"#16a34a\" stroke-width=\"4.5\"/><polygon points=\"138,112 128,116.5 128,107.5\" fill=\"#16a34a\"/><line x1=\"262\" y1=\"112\" x2=\"370\" y2=\"112\" stroke=\"#ea580c\" stroke-width=\"4.5\"/><polygon points=\"380,112 370,116.5 370,107.5\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Lấy chất cần</text><text class=\"en\" x=\"78\" y=\"91\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Take in</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"72\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Thải chất thừa</text><text class=\"en\" x=\"322\" y=\"91\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Excrete</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e3a8a\">Tế bào / Cơ thể</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e3a8a\">Cell / Body</text></g></svg>",
   "alt": {
    "vi": "Tế bào ở giữa có mũi tên xanh lấy chất cần thiết và mũi tên cam thải chất thừa.",
    "en": "Cell in the centre with blue input arrow for needed substances and orange output arrow for waste."
   }
  },
  "def-energy": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"54\" width=\"114\" height=\"112\" rx=\"12\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"142\" y=\"54\" width=\"116\" height=\"112\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"276\" y=\"54\" width=\"114\" height=\"112\" rx=\"12\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"124\" y1=\"110\" x2=\"134\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"141,110 134,114 134,106\" fill=\"#334155\"/><line x1=\"258\" y1=\"110\" x2=\"268\" y2=\"110\" stroke=\"#334155\" stroke-width=\"3\"/><polygon points=\"275,110 268,114 268,106\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"67\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Quang</text><text class=\"en\" x=\"67\" y=\"110\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Light</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"67\" y=\"130\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">năng</text><text class=\"en\" x=\"67\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">energy</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Hoá</text><text class=\"en\" x=\"200\" y=\"110\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Chemical</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"130\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">năng</text><text class=\"en\" x=\"200\" y=\"146\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">energy</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"333\" y=\"94\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Cơ, nhiệt</text><text class=\"en\" x=\"333\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">Motion &amp;</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"333\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">năng</text><text class=\"en\" x=\"333\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">heat</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ biến đổi quang năng Mặt Trời sang hoá năng thức ăn rồi thành cơ năng, nhiệt năng.",
    "en": "Energy flow from solar light energy to food chemical energy to mechanical and heat energy."
   }
  },
  "human-in-out": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"64\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"180\" y=\"84\" width=\"40\" height=\"58\" rx=\"12\" fill=\"#3b82f6\"/><line x1=\"190\" y1=\"142\" x2=\"188\" y2=\"184\" stroke=\"#1e3a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"210\" y1=\"142\" x2=\"212\" y2=\"184\" stroke=\"#1e3a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"22\" y1=\"114\" x2=\"159\" y2=\"114\" stroke=\"#16a34a\" stroke-width=\"4\"/><polygon points=\"168,114 159,118.1 159,110\" fill=\"#16a34a\"/><line x1=\"232\" y1=\"114\" x2=\"369\" y2=\"114\" stroke=\"#ea580c\" stroke-width=\"4\"/><polygon points=\"378,114 369,118.1 369,110\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"92\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Thức ăn, nước, O₂</text><text class=\"en\" x=\"92\" y=\"87\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Food, water, O₂</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"308\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">CO₂, chất thải</text><text class=\"en\" x=\"308\" y=\"87\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">CO₂, waste</text></g></svg>",
   "alt": {
    "vi": "Hình người ở giữa: mũi tên vào thức ăn, nước, O2; mũi tên ra CO2 và chất thải.",
    "en": "Human in the centre taking in food, water, O2 and releasing CO2 and waste."
   }
  },
  "plant-in-out": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M200,170 L200,82\" stroke=\"#15803d\" stroke-width=\"5\"/><ellipse cx=\"176\" cy=\"108\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"224\" cy=\"96\" rx=\"22\" ry=\"10\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.8\"/><line x1=\"138\" y1=\"90\" x2=\"164\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"170,102 160,103 163,95\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"72\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">CO₂, nước,</text><text class=\"en\" x=\"72\" y=\"85\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">CO₂, water,</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"72\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">muối khoáng</text><text class=\"en\" x=\"72\" y=\"125\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">minerals</text></g><line x1=\"234\" y1=\"98\" x2=\"264\" y2=\"88\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"270,86 263,93 260,85\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">O₂, hơi nước</text><text class=\"en\" x=\"330\" y=\"99\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">O₂, vapour</text></g></svg>",
   "alt": {
    "vi": "Cây xanh ở giữa nhận CO2, nước, muối khoáng và thải ra O2, hơi nước.",
    "en": "Green plant in the centre taking in CO2, water, minerals and releasing O2 and water vapour."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-energy-flow-order",
    "type": "order",
    "kind": "connect",
    "prompt": {
     "vi": "Sắp các chặng chuyển hoá năng lượng từ ánh sáng Mặt Trời cho đến khi con đạp xe tới trường.",
     "en": "Order the energy conversion stages from sunlight to riding your bicycle to school."
    },
    "explain": {
     "vi": "Năng lượng không tự sinh ra mà chuyển hoá liên tục: quang năng → hoá năng trong thức ăn → cơ năng và nhiệt năng khi cơ thể hoạt động.",
     "en": "Energy is continuously converted: light energy → chemical energy in food → mechanical and heat energy during activity."
    },
    "items": [
     {
      "text": {
       "vi": "Mặt Trời chiếu quang năng",
       "en": "Sunlight shines light energy on leaves"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"150\" cy=\"36\" r=\"14\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"168\" y1=\"36\" x2=\"175\" y2=\"36\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"163\" y1=\"49\" x2=\"168\" y2=\"54\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"54\" x2=\"150\" y2=\"61\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"137\" y1=\"49\" x2=\"132\" y2=\"54\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"132\" y1=\"36\" x2=\"125\" y2=\"36\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"137\" y1=\"23\" x2=\"132\" y2=\"18\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"18\" x2=\"150\" y2=\"11\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"163\" y1=\"23\" x2=\"168\" y2=\"18\" stroke=\"#eab308\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"16\" y=\"88\" width=\"168\" height=\"36\" rx=\"8\" fill=\"#4ade80\"/><line x1=\"132\" y1=\"54\" x2=\"100.5\" y2=\"82\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"96,86 98.7,80 102.3,84\" fill=\"#eab308\"/><line x1=\"150\" y1=\"58\" x2=\"143.6\" y2=\"80.2\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"142,86 141.1,79.5 146.2,81\" fill=\"#eab308\"/><line x1=\"48\" y1=\"108\" x2=\"48\" y2=\"80\" stroke=\"#15803d\" stroke-width=\"3\"/><line x1=\"76\" y1=\"108\" x2=\"76\" y2=\"78\" stroke=\"#15803d\" stroke-width=\"3\"/><line x1=\"104\" y1=\"108\" x2=\"104\" y2=\"80\" stroke=\"#15803d\" stroke-width=\"3\"/></svg>",
      "alt": {
       "vi": "Mặt Trời chiếu tia sáng xuống ruộng lúa xanh.",
       "en": "Sun shining light rays down onto a green rice field."
      }
     },
     {
      "text": {
       "vi": "Cây lúa tích thành hoá năng",
       "en": "Rice plants store chemical energy"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M84,122 Q86,62 128,34\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"4\"/><ellipse cx=\"102\" cy=\"58\" rx=\"9\" ry=\"5\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"116\" cy=\"48\" rx=\"9\" ry=\"5\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"132\" cy=\"44\" rx=\"9\" ry=\"5\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"108\" cy=\"72\" rx=\"9\" ry=\"5\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"122\" cy=\"64\" rx=\"9\" ry=\"5\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/></svg>",
      "alt": {
       "vi": "Bông lúa chín vàng chứa tinh bột.",
       "en": "Ripe golden rice panicle rich in starch."
      }
     },
     {
      "text": {
       "vi": "Phân giải cơm tạo năng lượng",
       "en": "Body breaks down rice for energy"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M22,82 A30,22 0 0,0 82,82 Z\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2\"/><ellipse cx=\"52\" cy=\"76\" rx=\"26\" ry=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"88\" y1=\"76\" x2=\"113\" y2=\"76\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"120,76 113,79.2 113,72.9\" fill=\"#2563eb\"/><circle cx=\"152\" cy=\"76\" r=\"26\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"152\" cy=\"76\" r=\"9\" fill=\"#3b82f6\"/></svg>",
      "alt": {
       "vi": "Bát cơm nối mũi tên vào tế bào cơ thể.",
       "en": "Bowl of rice with an arrow leading into a body cell."
      }
     },
     {
      "text": {
       "vi": "Cơ bắp chuyển thành cơ năng",
       "en": "Muscles turn it into cycling motion"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"20\" y1=\"114\" x2=\"180\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"3\"/><circle cx=\"64\" cy=\"96\" r=\"18\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"136\" cy=\"96\" r=\"18\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"64\" y1=\"96\" x2=\"100\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"100\" y1=\"70\" x2=\"136\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"100\" y1=\"70\" x2=\"122\" y2=\"62\" stroke=\"#1e293b\" stroke-width=\"3\"/><circle cx=\"100\" cy=\"36\" r=\"11\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"100\" y1=\"47\" x2=\"96\" y2=\"74\" stroke=\"#ef4444\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Bạn học sinh đang đạp xe vui vẻ trên đường.",
       "en": "Student happily riding a bicycle on the road."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Nguồn năng lượng ban đầu của chuỗi là quang năng từ ánh sáng Mặt Trời.",
     "en": "The chain begins with light energy from the Sun reaching plant leaves."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Bình nói: “Chỉ khi con chạy nhảy thì cơ thể mới trao đổi chất và chuyển hoá năng lượng, còn lúc ngủ yên thì hai quá trình này dừng hẳn.” Bình sai ở đâu?",
   "en": "Binh says: \"The body only exchanges matter and transforms energy when running, and both stop completely during sleep.\" Where is Binh wrong?"
  },
  "points": [
   {
    "vi": "Khi ngủ, tim vẫn đập, phổi vẫn thở và cơ thể vẫn giữ ấm nên vẫn cần năng lượng.",
    "en": "During sleep, the heart beats, lungs breathe, and body warmth is maintained, all needing energy."
   },
   {
    "vi": "Trao đổi chất và chuyển hoá năng lượng diễn ra liên tục suốt đời, chỉ chậm khi ngủ.",
    "en": "Thus metabolism and energy conversion run continuously, only slowing down during sleep."
   }
  ],
  "model": {
   "vi": "Bình sai vì ngay cả khi ngủ yên, tim con vẫn đập, phổi vẫn hít thở, não vẫn hoạt động và cơ thể vẫn giữ ấm. Những hoạt động sống đó đều cần năng lượng, nên trao đổi chất và chuyển hoá năng lượng chỉ diễn ra chậm hơn chứ không bao giờ dừng hẳn.",
   "en": "Binh is wrong because even while sleeping, the heart beats, lungs breathe, the brain works, and the body stays warm. All these life processes need energy, so metabolism only slows down and never stops."
  },
  "explain": {
   "vi": "Trao đổi chất và chuyển hoá năng lượng diễn ra liên tục ở mọi sinh vật sống; dừng hẳn nghĩa là sinh vật chết.",
   "en": "Metabolism and energy conversion run continuously in living organisms; stopping completely means death."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"52\" y=\"136\" width=\"210\" height=\"26\" rx=\"8\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"58\" y=\"118\" width=\"44\" height=\"18\" rx=\"6\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"114\" r=\"16\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M90,114 Q96,118 102,114\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"2\"/><path d=\"M112,118 Q182,102 252,136 L112,136 Z\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M62,36 A18,18 0 1,0 76,66 A14,14 0 1,1 62,36 Z\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.8\"/><circle cx=\"320\" cy=\"64\" r=\"24\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"320\" y1=\"64\" x2=\"320\" y2=\"48\" stroke=\"#334155\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"320\" y1=\"64\" x2=\"332\" y2=\"64\" stroke=\"#334155\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"320\" cy=\"136\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"320\" y=\"144\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"156\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đang ngủ yên</text><text class=\"en\" x=\"156\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Sound asleep</text></g></svg>",
   "alt": {
    "vi": "Bạn nhỏ đang ngủ yên trên giường, bên trên có trăng, đồng hồ và dấu hỏi.",
    "en": "Child sleeping peacefully in bed with a moon, clock, and question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-metabolism", [
 {
  "q": "c-energy",
  "img": "student-jogging-park",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam mặc đồ thể thao đang chạy bộ trên lối đi công viên rợp bóng cây buổi sáng.",
   "en": "A Vietnamese middle school boy in sportswear jogging along a tree-lined park path in morning sunlight."
  }
 },
 {
  "q": "p-plant-in",
  "img": "young-tree-in-soil",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh non khoẻ mạnh mọc trên nền đất nâu dưới trời nắng trong xanh.",
   "en": "A healthy young leafy green tree growing in brown soil on a sunny lawn under a blue sky."
  }
 },
 {
  "q": "p-run-hungry",
  "img": "resting-after-sweeping",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh ngồi nghỉ trên ghế đá sân trường sau khi quét lá rụng, tay cầm chổi tre.",
   "en": "A Vietnamese teenage student resting on a stone schoolyard bench holding a bamboo broom after sweeping leaves."
  }
 },
 {
  "q": "a-water-sport",
  "img": "students-resting-after-football",
  "h": 225,
  "alt": {
   "vi": "Hai bạn học sinh mặc áo thể thao ngồi nghỉ trên ghế gỗ bên sân bóng nắng, trán lấm tấm mồ hôi.",
   "en": "Two Vietnamese middle school students in sports jerseys resting on a wooden bench beside a sunny soccer field."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
