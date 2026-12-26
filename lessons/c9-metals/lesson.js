/* KHTN 9: tính chất chung của kim loại, dãy hoạt động hoá học.
 * Sources, read 2026-12-25:
 * - Order of the series (K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au) and its four uses: grade-9 curriculum topic, only checked, nothing copied.
 * - Reactivity series (cold water: K, Na, Ca; steam: Mg, Zn, Fe; no reaction with dilute acid: Cu, Ag, Au): https://en.wikipedia.org/wiki/Reactivity_series
 *   and Save My Exams, IGCSE Chemistry, The reactivity series of metals.
 * - Resistivity at 20 °C (10⁻⁸ Ω·m): Ag 1.59, Cu 1.68, Al 2.82, Fe 9.70, and "aluminium is lighter for the same conductance", resistivity × density
 *   72 against 150 for copper: https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity
 * - Density: copper 8.96 g/cm³, https://periodic-table.rsc.org/element/29/copper ; aluminium 2.70 g/cm³, thin protective oxide layer, power lines,
 *   https://periodic-table.rsc.org/element/13/aluminium . So 100 kg of copper wire matches 100 · (2.82 · 2.70) : (1.68 · 8.96) ≈ 50 kg of aluminium;
 *   the question says "about half" (50 kg).
 * - Copper envelope (outside black, inside unchanged; 2Cu + O₂ → 2CuO): Royal Society of Chemistry, Nuffield practical "Heating copper in air",
 *   https://edu.rsc.org/download?ac=544866
 * - Copper from mine water with scrap iron, on an industrial scale from about 1086: Lung, "The Secret Method and the State: Official Attitudes Towards
 *   Wet Copper Production in Song China", https://muse.jhu.edu/article/737353/pdf ; https://en.wikipedia.org/wiki/Cementation_(metallurgy)
 * - "Iron or galvanised vessels must not be used" for copper sulfate solutions, plastic is fine: Copper Development Association,
 *   https://copper.org/resources/properties/compounds/copper_sulfate02.php
 * Added 12/12/2026 (idea only from OpenSciEd, CC BY-NC 4.0: linking metal properties to everyday objects and predicting displacement; words and pictures our own). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t, card = S.card, arrow = S.arrow;
  var INK = '#1e293b', COPPER = '#9a3412', BLUE = '#1d4ed8', GREEN = '#0f766e', RED = '#b91c1c', MUTED = '#475569';
  var FILL = { Cu: '#c2410c', Fe: '#64748b', Zn: '#94a3b8', Al: '#cbd5e1', CuO: '#1f2937' };
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return T(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, stroke, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + y + '" width="' + r1(w) + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="2"/>';
  }
  function line(d, color, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function bubble(x, y, r) { return '<circle class="hydrogen-bubble" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 5) + '" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>'; }
  /** A glass 128 wide: liquid from top + 32 to top + 94. */
  function glass(cx, top, fluid) {
    return rect(cx - 62, top + 32, 124, 62, fluid) + line('M' + (cx - 64) + ',' + top + ' V' + (top + 96) + ' H' + (cx + 64) + ' V' + top, MUTED, 4);
  }
  function nail(cx, top, fill, coat) {   // a nail standing in the glass; its lower part may be coated
    return line('M' + (cx - 12) + ',' + (top + 4) + ' H' + (cx + 12), FILL.Fe, 7) + line('M' + cx + ',' + (top + 4) + ' V' + (top + 82), fill || FILL.Fe, 9) + (coat ? line('M' + cx + ',' + (top + 36) + ' V' + (top + 82), coat, 15) : '');
  }

  /* ---------- physical properties ---------- */
  var wire = card(line('M30,100 H190', '#1f2937', 34) +
    [-12, -6, 0, 6, 12].map(function (d) { return line('M206,' + (100 + d * 0.7) + ' C250,' + (100 + d) + ' 290,' + (100 + d * 2) + ' 330,' + (100 + d * 3), FILL.Cu, 4); }).join('') +
    lab(110, 40, 'Vỏ nhựa', 'Plastic cover', INK) + lab(285, 176, 'Lõi đồng', 'Copper core', COPPER), 212);
  /* bar length = 1.68 : resistivity (copper = 200 units long) */
  var RHO = { Ag: 1.59, Cu: 1.68, Al: 2.82, Fe: 9.70 };
  var conduct = card([['Ag', 'Bạc', 'Silver', '#cbd5e1'], ['Cu', 'Đồng', 'Copper', FILL.Cu], ['Al', 'Nhôm', 'Aluminium', '#94a3b8'], ['Fe', 'Sắt', 'Iron', FILL.Fe]].map(function (m, i) {
    var y = 24 + i * 54;
    return lab(18, y + 18, m[1], m[2], INK, 'start') + rect(150, y, 200 * RHO.Cu / RHO[m[0]], 34, m[3], INK, 'conduct');
  }).join(''), 244);
  /* three everyday objects, one property each */
  function row(y, inner, a, b, color) { return rect(12, y, 376, 112, '#ffffff', '#cbd5e1') + inner + lab(160, y + 28, a[0], a[1], INK, 'start') + lab(160, y + 80, b[0], b[1], color, 'start'); }
  var dailyUses = card(
    row(12, '<g class="use-pot" transform="translate(0 3)">' + line('M46,48 H122 M36,52 H48 M120,52 H132', MUTED, 5) + line('M52,50 V84 Q52,92 60,92 H108 Q116,92 116,84 V50 Z', MUTED, 2.5, FILL.Al) +
      line('M66,110 V100 M84,110 V100 M102,110 V100', RED, 4) + line('M66,40 q-5,-6 0,-12 M84,40 q-5,-6 0,-12 M102,40 q-5,-6 0,-12', RED, 3) + '</g>', ['Nồi nhôm', 'Aluminium pot'], ['Dẫn nhiệt', 'Conducts heat'], RED) +
    row(132, '<g class="use-spoon" transform="translate(0 8)"><ellipse cx="58" cy="178" rx="30" ry="20" fill="' + FILL.Al + '" stroke="' + MUTED + '" stroke-width="2.5"/>' + line('M88,178 H136', MUTED, 8) + '<ellipse cx="50" cy="171" rx="12" ry="5" fill="#ffffff"/>' +
      line('M98,144 V160 M90,152 H106', '#d97706', 3) + '</g>', ['Thìa inox', 'Steel spoon'], ['Ánh kim', 'Metallic lustre'], BLUE) +
    row(252, '<g class="use-foil" transform="translate(0 14)">' + rect(40, 252, 88, 24, FILL.Al, MUTED) + line('M44,276 L38,330 H122 L126,276', MUTED, 2, '#e2e8f0') + line('M54,292 l18,6 l20,-6 l22,6 M50,312 l22,6 l18,-5 l24,5', '#94a3b8', 2) + '</g>', ['Giấy nhôm', 'Aluminium foil'], ['Tính dẻo', 'Malleable'], GREEN), 376);

  /* ---------- with non-metals ---------- */
  var oxide = card(rect(40, 34, 120, 84, FILL.Cu, INK) + arrow(178, 76, 222, 76, GREEN) + rect(240, 34, 120, 84, FILL.CuO, INK) +
    lab(100, 150, 'Đồng', 'Copper', COPPER) + same(300, 150, 'CuO') + same(200, 202, '2Cu + O₂ → 2CuO'), 222);
  var o2 = [[80, 46], [150, 66], [236, 48], [320, 64]].map(function (p) { return [-9, 9].map(function (d) { return '<circle cx="' + (p[0] + d) + '" cy="' + p[1] + '" r="10" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>'; }).join(''); }).join('');
  var alOxide = card(o2 + rect(40, 100, 320, 14, '#f8fafc', INK) + rect(40, 114, 320, 72, FILL.Al, INK) + same(200, 158, 'Al') +
    lab(200, 212, 'Lớp Al₂O₃ mỏng che kín nhôm', 'A thin Al₂O₃ layer covers it', GREEN), 244);
  var others = card(line('M40,40 H100 M50,42 V88 Q50,108 70,108 Q90,108 90,88 V42', MUTED, 4) + rect(53, 52, 34, 50, '#ecfccb') + line('M70,40 V62 l-8,6 l16,6 l-16,6 l16,6', RED, 4) + same(250, 80, '2Fe + 3Cl₂ → 2FeCl₃') +
    line('M34,190 L52,160 L82,152 L106,176 L98,194 Z', INK, 3, '#475569') + same(250, 184, 'Fe + S → FeS'), 220);

  /* ---------- building the series ---------- */
  var naWater = card(rect(72, 78, 256, 80, '#e0f2fe') + line('M70,40 V160 H330 V40', MUTED, 4) + '<circle cx="200" cy="76" r="15" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2"/>' +
    [[176, 66], [170, 50], [226, 64], [232, 46], [186, 40], [214, 36]].map(function (p) { return bubble(p[0], p[1]); }).join('') + same(110, 128, 'H₂O', BLUE) + same(262, 58, 'Na') + same(200, 198, '2Na + 2H₂O → 2NaOH + H₂'), 220);
  var steam = card(line('M90,58 H310 M90,122 H310', MUTED, 4) + rect(160, 92, 80, 24, FILL.Zn, INK) + same(200, 84, 'Zn') + arrow(98, 94, 142, 94, BLUE) + arrow(258, 94, 302, 94, BLUE) +
    line('M176,150 q-8,-8 0,-18 M200,150 q-8,-8 0,-18 M224,150 q-8,-8 0,-18', RED, 4) + same(50, 100, 'H₂O') + same(350, 100, 'H₂') + lab(110, 30, 'Hơi nước nóng', 'Hot steam', BLUE) + same(200, 192, 'Zn + H₂O → ZnO + H₂'), 214);
  var acid = card(glass(105, 48, '#e8f1fb') + glass(295, 48, '#e8f1fb') + rect(85, 124, 40, 14, FILL.Zn, INK) + rect(275, 124, 40, 14, FILL.Cu, INK) +
    [[91, 112], [112, 104], [98, 94], [122, 90], [104, 72]].map(function (p) { return bubble(p[0], p[1]); }).join('') +
    same(105, 34, 'Zn + HCl') + same(295, 34, 'Cu + HCl', COPPER) + same(200, 184, 'Zn + 2HCl → ZnCl₂ + H₂'), 204);
  var displacement = card(glass(105, 44, '#93c5fd') + glass(295, 44, '#dcfce7') + nail(105, 24) + nail(295, 24, null, FILL.Cu) + arrow(180, 92, 220, 92, GREEN) +
    same(200, 184, 'Fe + CuSO₄ → FeSO₄ + Cu'), 204);

  var SYMBOLS = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
  function seriesRows(y) {
    return SYMBOLS.map(function (s, i) {
      var x = 17 + (i % 6) * 62, top = i < 6 ? y : y + 66, fill = s === 'H' ? '#fde68a' : i < 3 ? '#fed7aa' : i < 8 ? '#dbeafe' : '#e2e8f0';
      return '<g data-series="' + s + '">' + rect(x, top, 56, 46, fill, s === 'H' ? COPPER : MUTED) + same(x + 28, top + 31, s) + '</g>';
    }).join('');
  }
  var seriesPic = card(lab(200, 32, 'Hoạt động mạnh nhất ở đầu', 'Most reactive first', GREEN) + seriesRows(70) + arrow(30, 206, 370, 206, GREEN) + lab(200, 238, 'Yếu dần, vàng ở cuối', 'Weaker and weaker, gold last', GREEN), 270);
  function rule(y, vi, en, fill, stroke) { return rect(12, y, 376, 64, fill, stroke) + lab(200, y + 28, vi, en); }
  var summaryPic = card(lab(200, 32, 'Dãy hoạt động hoá học', 'Activity series', GREEN) + seriesRows(70) + arrow(200, 192, 200, 220, GREEN) +
    rule(230, 'Nước nguội: K, Na, Ca', 'Cold water: K, Na, Ca', '#ffedd5', '#c2410c') + rule(304, 'Acid loãng: đứng trước H', 'Dilute acid: before H', '#fef3c7', COPPER) +
    rule(378, 'Muối: trước đẩy sau', 'Salts: earlier ousts later', '#dbeafe', BLUE), 454);

  /* ---------- hook and questions ---------- */
  var minePic = card(line('M12,60 L60,40 L96,84 V170 H304 V84 L340,40 L388,60', '#78716c', 6) + rect(99, 104, 202, 63, '#93c5fd') +
    [[130, 150, 168, 138], [176, 152, 214, 156], [226, 144, 262, 152], [150, 130, 190, 146]].map(function (p) { return line('M' + p[0] + ',' + p[1] + ' L' + p[2] + ',' + p[3], FILL.Fe, 8); }).join('') +
    lab(200, 32, 'Nước mỏ đồng', 'Copper mine water', BLUE) + same(200, 92, '?', RED) + lab(200, 198, 'Sắt vụn', 'Scrap iron', INK), 230);
  function tube(cx, letter, n) {
    var s = rect(cx - 25, 70, 50, 88, '#e8f1fb') + line('M' + (cx - 27) + ',30 V148 Q' + (cx - 27) + ',164 ' + (cx - 11) + ',164 H' + (cx + 11) + ' Q' + (cx + 27) + ',164 ' + (cx + 27) + ',148 V30', MUTED, 4) + rect(cx - 13, 142, 26, 13, FILL.Al, INK);
    for (var i = 0; i < n; i++) s += bubble(cx + [-12, 10, -3, 14, -15, 3, 13, -9, 6][i], 133 - i * 7.5, 4.5);
    return s + same(cx, 198, letter);
  }
  var tubes = card(tube(80, 'A', 9) + tube(200, 'B', 3) + tube(320, 'C', 0), 216);
  var bucket = card(line('M110,50 L134,176 H266 L290,50', FILL.Fe, 12) + line('M121,56 L143,167 H257 L279,56', '#cbd5e1', 6) + '<path d="M131,82 L147,163 H253 L269,82 Z" fill="#93c5fd"/>' +
    same(200, 130, 'CuSO₄', INK) + same(48, 120, 'Fe') + line('M72,113 L112,113', MUTED, 2.5) + same(352, 120, 'Zn') + line('M322,113 L271,113', MUTED, 2.5), 200);
  var envelope = card(rect(30, 44, 130, 96, FILL.CuO, INK) + line('M40,58 H150', '#64748b', 3) + lab(95, 170, 'Mặt ngoài', 'Outside') + arrow(174, 92, 216, 92, GREEN) +
    rect(236, 44, 134, 96, FILL.CuO, INK) + rect(248, 56, 110, 72, FILL.Cu, INK) + lab(303, 170, 'Mở ra', 'Opened'), 204);
  /* same length, same resistance: areas are as 1.68 : 2.82, so radii are as the square roots */
  var R_CU = 32, R_AL = r1(R_CU * Math.sqrt(RHO.Al / RHO.Cu));
  var wires = card('<circle class="cut" cx="105" cy="70" r="' + R_CU + '" fill="' + FILL.Cu + '" stroke="' + INK + '" stroke-width="3"/><circle class="cut" cx="295" cy="70" r="' + R_AL + '" fill="' + FILL.Al + '" stroke="' + INK + '" stroke-width="3"/>' +
    lab(105, 146, '100 kg đồng', '100 kg copper', COPPER) + lab(295, 146, '50 kg nhôm', '50 kg aluminium'), 188);

  function mc(id, kind, prompt, correct, good, distractors, explain, figure) {
    var out = {
      id: id, type: 'mcq', kind: kind, prompt: prompt, explain: explain,
      options: [{ text: correct, correct: true, feedback: good }].concat(distractors.map(function (option) {
        return { text: option[0], feedback: option[1] };
      }))
    };
    if (figure) out.figure = figure;
    return out;
  }

  var wireAlt = q('Đoạn dây điện có vỏ nhựa đen, một đầu lộ ra các sợi đồng mảnh.', 'A wire with a black plastic cover; thin copper strands show at one end.');
  var oxideAlt = q('Tấm đồng đỏ cam đổi thành lớp CuO màu đen. Phương trình 2Cu + O₂ → 2CuO.', 'An orange-red copper plate turns into black CuO. Equation 2Cu + O₂ → 2CuO.');
  var acidAlt = q('Hai cốc HCl loãng. Cốc có Zn sủi bọt, cốc có Cu thì không. Phương trình Zn + 2HCl → ZnCl₂ + H₂.', 'Two beakers of dilute HCl. The one with Zn bubbles, the one with Cu does not. Equation Zn + 2HCl → ZnCl₂ + H₂.');
  var saltAlt = q('Bên trái, đinh sắt vừa đặt vào dung dịch CuSO₄ xanh lam. Bên phải, đinh có lớp đồng đỏ, dung dịch lục nhạt. Phương trình Fe + CuSO₄ → FeSO₄ + Cu.', 'Left: an iron nail just placed in blue CuSO₄. Right: the nail has a red copper coat and the solution is pale green. Equation Fe + CuSO₄ → FeSO₄ + Cu.');
  var waterAlt = q('Viên Na nổi trên mặt nước, quanh nó có bọt khí. Phương trình 2Na + 2H₂O → 2NaOH + H₂.', 'A ball of Na floats on water with bubbles around it. Equation 2Na + 2H₂O → 2NaOH + H₂.');

  KL.registerLesson({
    id: 'c9-metals', version: 8, minutes: 25,
    summary: q('Vì sao sắt đẩy được đồng ra khỏi dung dịch muối đồng? Dãy hoạt động hoá học giúp con dự đoán.',
      'Why can iron displace copper from a copper salt solution? Use the activity series to predict it.'),
    terms: [q('ánh kim', 'metallic lustre'), q('tính dẻo', 'malleability'), q('oxide kim loại', 'metal oxide'),
      q('dãy hoạt động hoá học', 'metal activity series'), q('phản ứng thế', 'displacement reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Ứng dụng vật lí, phản ứng đẩy kim loại và mẹo nhớ dãy', en: 'Physical uses, metal displacement, and reactivity tips' },
        url: 'https://www.youtube.com/watch?v=JlcuZZjkokI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính chất vật lí của kim loại: dẻo, dẫn điện, ánh kim', en: 'Physical properties of metals: ductility, conductivity' },
        url: 'https://www.youtube.com/watch?v=S63mx47_szg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phản ứng của kim loại với oxygen, phi kim, acid và muối', en: 'Metal reactions with oxygen, nonmetals, acids, and salts' },
        url: 'https://www.youtube.com/watch?v=Wh9jD9cBagc' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Kim loại đẩy nhau khỏi dung dịch muối', 'Metal displacement from salt solutions'),
        url: 'https://www.youtube.com/results?search_query=metal+reactivity+series+iron+copper+displacement' }
    ],
    steps: {
      hook: {
        scenario: q('Nước chảy ra từ mỏ đồng thường có màu xanh vì chứa muối đồng tan. Gần một nghìn năm trước, thợ mỏ đã thả sắt vụn vào nước này rồi chờ nhiều ngày.',
          'Water running out of a copper mine is often blue because it contains a dissolved copper salt. Nearly a thousand years ago, miners dropped scrap iron into it and waited for days.'),
        figure: { svg: minePic, alt: q('Một hố nước xanh ở mỏ đồng, dưới đáy có các mẩu sắt vụn và dấu hỏi.', 'A pool of blue mine water with pieces of scrap iron at the bottom and a question mark.') },
        prompt: q('Con đoán xem, họ vớt được gì?', 'What do you think they took out?'),
        options: [{ text: q('Đồng', 'Copper') }, { text: q('Sắt vụn bị gỉ', 'Rusty scrap iron') }, { text: q('Tinh thể muối đồng', 'Copper salt crystals') }],
        answer: 0,
        reveal: q('Họ vớt được đồng. Sắt hoạt động mạnh hơn nên tan vào dung dịch, thay chỗ cho đồng. Đồng tách ra, bám lên phần sắt còn lại. Vậy kim loại nào cũng đẩy được kim loại khác sao?',
          'They took out copper. Iron is more reactive, so it goes into the solution and takes copper\'s place. Copper comes out and coats the iron that is left. So can any metal push out any other?')
      },
      explore: {
        intro: q('Có hai trò. **Gặp nước và acid**: đoán cốc nào có bọt khí. **Gặp dung dịch muối**: đoán kim loại làm gì. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu tiên.',
          'There are two games. **In water and acid**: guess which beaker bubbles. **In a salt solution**: guess what the metal does. Pick one, guess, then see the result. Only the first guess of each one counts.'),
        widget: 'c9-metals/metal-lab',
        tasks: [
          { id: 'zinc-acid', auto: true, text: q('Gặp nước và acid: đoán đúng ngay lần đầu 4 kim loại.', 'In water and acid: guess 4 metals right the first time.') },
          { id: 'copper-acid', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') },
          { id: 'iron-salt', auto: true, text: q('Gặp dung dịch muối: đoán đúng ngay lần đầu 4 cặp.', 'In a salt solution: guess 4 pairs right the first time.') },
          { id: 'copper-salt', auto: true, text: q('Vẫn trò đó: từ 4 câu đúng trở lên, có đủ cả ba loại kết quả.', 'Same game: 4 or more right, with all three kinds of result among them.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kim loại giống nhau ở đâu?', 'What do metals share?'), items: [
            { svg: wire, alt: wireAlt, text: q('Kim loại dẫn điện và kéo được thành sợi. Lõi dây điện là nhiều sợi đồng mảnh.', 'Metals conduct electricity and can be drawn into wire. A wire core is many thin copper strands.') },
            { svg: conduct, alt: q('Bốn thanh chỉ khả năng dẫn điện: bạc dài nhất, rồi đến đồng, nhôm, sắt ngắn nhất.', 'Four bars for electrical conductivity: silver is longest, then copper, aluminium, and iron is shortest.'),
              text: q('Mức độ thì mỗi kim loại một khác. Bạc dẫn điện tốt nhất, rồi đến đồng, nhôm. Sắt kém hơn hẳn.', 'How well they do it differs. Silver conducts best, then copper, then aluminium. Iron is far behind.') }
          ] },
          { type: 'figure', id: 'c9-met-chain-daily-uses', svg: dailyUses,
            alt: q('Ba đồ dùng: nồi nhôm dẫn nhiệt, thìa inox có ánh kim, giấy nhôm có tính dẻo.', 'Three objects: an aluminium pot conducts heat, a stainless steel spoon has metallic lustre, aluminium foil is malleable.'),
            caption: q('Kim loại còn dẫn nhiệt, có ánh kim và dẻo, tức là dát mỏng được mà không vỡ.', 'Metals also conduct heat, shine, and are malleable: they can be beaten thin without breaking.') },
          { type: 'chain', title: q('Kim loại gặp phi kim', 'Metals meet non-metals'), items: [
            { svg: oxide, alt: oxideAlt, text: q('Nhiều kim loại phản ứng với oxygen tạo oxide. Nung nóng đồng trong không khí thì có CuO màu đen.', 'Many metals react with oxygen to form oxides. Copper heated in air forms black CuO.') },
            { svg: alOxide, alt: q('Mặt cắt miếng nhôm có lớp Al₂O₃ rất mỏng ở trên, các phân tử oxygen ở ngoài lớp này.', 'A cut through aluminium with a very thin Al₂O₃ layer on top; oxygen molecules stay outside it.'),
              text: q('Nhôm tự có lớp Al₂O₃ mỏng, bền, che kín bên trong: 4Al + 3O₂ → 2Al₂O₃. Vàng thì không phản ứng với oxygen.', 'Aluminium grows its own thin, tough Al₂O₃ cover: 4Al + 3O₂ → 2Al₂O₃. Gold does not react with oxygen.') },
            { svg: others, alt: q('Sợi sắt nóng đỏ trong bình khí chlorine, phương trình 2Fe + 3Cl₂ → 2FeCl₃. Cục rắn xám đen FeS, phương trình Fe + S → FeS.', 'A red-hot iron coil in a flask of chlorine, equation 2Fe + 3Cl₂ → 2FeCl₃. A dark grey lump of FeS, equation Fe + S → FeS.'),
              text: q('Khi nung nóng, nhiều kim loại phản ứng với chlorine và lưu huỳnh, tạo thành muối.', 'When heated, many metals react with chlorine and with sulfur to form salts.') }
          ] },
          { type: 'chain', title: q('Xếp hạng bằng phản ứng', 'Ranking by reactions'), items: [
            { svg: naWater, alt: waterAlt, text: q('K, Na, Ca mạnh đến mức phản ứng ngay với nước nguội, tạo hydroxide và khí hydrogen.', 'K, Na and Ca are so reactive that even cold water reacts, giving a hydroxide and hydrogen gas.') },
            { svg: steam, alt: q('Hơi nước đi qua kẽm nung nóng, khí H₂ đi ra. Phương trình Zn + H₂O → ZnO + H₂.', 'Steam passes over heated zinc and H₂ comes out. Equation Zn + H₂O → ZnO + H₂.'),
              text: q('Zn, Fe yếu hơn. Chúng cần hơi nước ở nhiệt độ cao, và tạo oxide thay vì hydroxide.', 'Zn and Fe are weaker. They need steam at high temperature, and form an oxide, not a hydroxide.') },
            { svg: acid, alt: acidAlt, text: q('Với HCl loãng, H là mốc. Kim loại đứng trước H đẩy được H ra thành khí H₂.', 'With dilute HCl, H is the mark. Metals before H push it out as H₂ gas.') },
            { svg: displacement, alt: saltAlt, text: q('Fe đứng trước Cu nên đẩy Cu ra khỏi muối. Màu xanh lam nhạt dần. Đây là phản ứng thế.', 'Fe is before Cu, so it pushes Cu out of its salt. The blue slowly fades. This is a displacement reaction.') }
          ] },
          { type: 'figure', svg: seriesPic, alt: q('Đọc hàng trên rồi hàng dưới, từ trái qua phải: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. Hoạt động yếu dần.',
            'Read the top row, then the bottom row, from left to right: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. Activity gets weaker.'),
            caption: q('Từ nhiều thí nghiệm như vậy, người ta xếp được dãy hoạt động hoá học.', 'Many experiments like these gave the activity series.') },
          { type: 'text', text: q('Có một ngoại lệ. Thả K, Na, Ca vào dung dịch muối thì chúng phản ứng với nước trước, nên không thu được kim loại trong muối.',
            'There is one exception. K, Na and Ca dropped into a salt solution react with the water first, so you do not get the metal out of the salt.') },
          { type: 'callout', kind: 'myth', text: q('Dẫn điện tốt thì phản ứng mạnh? Không. Bạc dẫn điện tốt nhất mà gần cuối dãy. Dãy này chỉ xếp theo phản ứng hoá học.',
            'Does a good conductor react strongly? No. Silver conducts best, yet it is near the end. The series ranks chemical reactions only.') },
          { type: 'callout', kind: 'myth', text: q('Kim loại nào cũng sủi bọt trong acid? Không. Cu, Ag, Au đứng sau H nên không đẩy được H ra khỏi HCl loãng.',
            'Does every metal fizz in acid? No. Cu, Ag and Au are after H, so they cannot push H out of dilute HCl.') },
          { type: 'callout', kind: 'warning', text: q('Con không thử acid, K, Na hay lửa ở nhà, kể cả khi có bố mẹ. Chỉ làm ở phòng thí nghiệm của trường, có thầy cô và kính bảo hộ.',
            'Never try acids, K, Na or flames at home, even with your parents. Only in the school lab, with a teacher and safety goggles.') },
          { type: 'callout', kind: 'model', text: q('Trò đoán chỉ cho biết có phản ứng hay không. Ngoài đời, lớp oxide trên bề mặt hay acid quá loãng có thể làm phản ứng chậm đi.',
            'The game only shows whether a reaction happens. In real life an oxide layer or very dilute acid can slow it down.') },
          { type: 'check', question: mc('check-salt', 'explain', q('Đinh sắt ngâm trong dung dịch CuSO₄. Cứ một nguyên tử Fe (56 amu) tan ra thì một nguyên tử Cu (64 amu) bám vào. Để khô rồi cân, đinh thay đổi thế nào?',
            'An iron nail sits in CuSO₄ solution. For each Fe atom (56 amu) that dissolves, one Cu atom (64 amu) sticks on. Once dry, how has the nail\'s mass changed?'),
            q('Nặng hơn trước', 'Heavier than before'), q('Mỗi lần đổi chỗ, đinh thêm 64 − 56 = 8 amu.', 'Each swap adds 64 − 56 = 8 amu to the nail.'), [
              [q('Nhẹ hơn trước', 'Lighter than before'), q('Sắt có tan bớt thật. Nhưng con tính cả phần bám vào nữa, rồi so 56 với 64.', 'Some iron does dissolve. But count what sticks on as well, then compare 56 with 64.')],
              [q('Nặng như trước', 'The same as before'), q('Khối lượng cả cốc thì giữ nguyên. Ở đây chỉ cân chiếc đinh.', 'The mass of the whole beaker stays the same. Here only the nail is weighed.')]
            ], q('Đinh mất một nguyên tử Fe thì được một nguyên tử Cu nặng hơn, nên đinh nặng thêm. Phần nặng thêm đó lấy từ dung dịch.', 'The nail loses an Fe atom and gains a heavier Cu atom, so it gets heavier. That extra mass comes out of the solution.')) }
        ]
      },
      summary: {
        figure: { svg: summaryPic, alt: q('Dãy hoạt động giảm dần: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. Ba ô bên dưới: nước nguội phản ứng với K, Na, Ca; acid loãng phản ứng với kim loại đứng trước H; với muối thì kim loại đứng trước đẩy kim loại đứng sau.',
          'Decreasing activity: K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au. Three boxes below: cold water reacts with K, Na, Ca; dilute acid reacts with metals before H; in salts an earlier metal pushes out a later one.') },
        keyPoints: [
          { svg: wire, alt: wireAlt, text: q('Kim loại dẻo, dẫn điện, dẫn nhiệt và có ánh kim.', 'Metals are malleable, shiny, and conduct heat and electricity.') },
          { svg: oxide, alt: oxideAlt, text: q('Với oxygen tạo oxide. Với chlorine, lưu huỳnh tạo muối.', 'Oxygen gives oxides. Chlorine and sulfur give salts.') },
          { svg: naWater, alt: waterAlt, text: q('K, Na, Ca phản ứng ngay với nước nguội.', 'K, Na and Ca react at once with cold water.') },
          { svg: acid, alt: acidAlt, text: q('Kim loại đứng trước H đẩy được H khỏi acid loãng.', 'Metals before H push H out of dilute acids.') },
          { svg: displacement, alt: saltAlt, text: q('Trừ K, Na, Ca: kim loại trước đẩy kim loại sau khỏi muối.', 'Except K, Na, Ca: an earlier metal pushes a later one from salts.') }
        ],
        links: [
          { lesson: 'p8-circuits', note: q('Mạch điện cần dây dẫn. Kim loại vừa dẫn điện vừa kéo được thành sợi nên làm dây rất hợp.', 'A circuit needs wires. Metals conduct and can be drawn into wire, so they suit the job.') },
          { lesson: 'c8-acids-bases', note: q('Con đã biết acid có ion H⁺. Ở đây con biết thêm kim loại nào đẩy được H ra khỏi acid.', 'You know acids contain H⁺ ions. Here you learn which metals can push H out of an acid.') }
        ]
      },
      practice: {
        questions: [
          mc('p-series', 'explain', q('Ba mẩu Mg, Fe, Ag cùng cỡ bị mất nhãn. Cô giáo thả mỗi mẩu vào một ống HCl loãng như nhau và thấy như hình. Mẩu nào ở ống nào?',
            'Three pieces of Mg, Fe and Ag, all the same size, lost their labels. A teacher drops each into the same dilute HCl and sees this. Which is which?'),
            q('A là Mg, B là Fe, C là Ag', 'A is Mg, B is Fe, C is Ag'), q('Bọt càng nhiều thì kim loại đứng càng gần đầu dãy.', 'More bubbles means nearer the front of the series.'), [
              [q('A là Ag, B là Fe, C là Mg', 'A is Ag, B is Fe, C is Mg'), q('Ống A sủi bọt mạnh. Con xem Ag đứng trước hay sau H?', 'Tube A bubbles hard. Is Ag before or after H?')],
              [q('A là Fe, B là Mg, C là Ag', 'A is Fe, B is Mg, C is Ag'), q('Hai ống A và B đều có bọt, nhưng không bằng nhau. Mg và Fe, kim loại nào đứng trước?', 'Tubes A and B both bubble, but not equally. Which comes first, Mg or Fe?')]
            ], q('Mg đứng trước Fe nên phản ứng mạnh hơn khi cùng cỡ, cùng acid. Ag đứng sau H nên không có bọt.', 'Mg is before Fe, so it reacts faster with the same size and the same acid. Ag is after H, so there are no bubbles.'),
            { svg: tubes, alt: q('Ba ống nghiệm chứa HCl loãng. Ống A rất nhiều bọt, ống B ít bọt, ống C không có bọt.', 'Three tubes of dilute HCl. Tube A has many bubbles, tube B a few, tube C none.') }),
          mc('p-mistake', 'find-error', q('An viết: “Cu đứng sau H nên không phản ứng với HCl loãng. Vì vậy Cu cũng không đẩy được kim loại nào ra khỏi muối.” An sai ở đâu?',
            'An writes: “Cu is after H, so it does not react with dilute HCl. So Cu cannot push any metal out of a salt either.” Where is the mistake?'),
            q('Với muối, An vẫn lấy H làm mốc so sánh', 'For salts, An still uses H as the mark'), q('Trong muối không có H để mà so.', 'There is no H in the salt to compare with.'), [
              [q('Cu đứng trước H trong dãy, không phải sau H', 'Cu is before H in the series, not after it'), q('Con đọc lại hàng dưới của dãy: sau Pb là gì, rồi đến gì?', 'Read the lower row again: what comes after Pb, and what comes next?')],
              [q('Cu vẫn đẩy H khỏi HCl loãng, nhưng rất chậm', 'Cu does push H out of dilute HCl, but slowly'), q('Trong hình hai cốc HCl, để lâu thì cốc có Cu vẫn vậy. Câu đầu của An ổn.', 'In the picture of two HCl beakers, waiting does not change the Cu one. An\'s first sentence is fine.')]
            ], q('H chỉ là mốc khi gặp acid. Gặp muối thì so hai kim loại với nhau. Cu đứng trước Ag nên đẩy được bạc: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.',
              'H is the mark only for acids. For a salt, compare the two metals. Cu is before Ag, so it pushes silver out: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.')),
          mc('p-replace', 'what-if', q('Bột sắt lẫn ít bột đồng. Nếu cô giáo ngâm tất cả vào rất nhiều HCl loãng, chờ đến khi hết sủi bọt rồi lọc, trên giấy lọc còn gì?',
            'Iron powder is mixed with a little copper powder. If a teacher soaks it all in plenty of dilute HCl until the bubbling stops, then filters it, what is left on the paper?'),
            q('Chỉ còn bột đồng', 'Only copper powder'), q('Một kim loại tan hết, kim loại kia ở lại.', 'One metal dissolves, the other stays.'), [
              [q('Chỉ còn bột sắt', 'Only iron powder'), q('Bọt khí sinh ra từ kim loại nào? Kim loại đó còn lại hay tan đi?', 'Which metal makes the bubbles? Does that metal stay or dissolve?')],
              [q('Không còn gì cả', 'Nothing at all'), q('Muốn không còn gì thì cả hai kim loại đều phải tan. Con xem từng kim loại so với H.', 'For nothing to be left, both metals must dissolve. Check each one against H.')]
            ], q('Fe đứng trước H nên tan hết: Fe + 2HCl → FeCl₂ + H₂. Cu đứng sau H nên còn nguyên.', 'Fe is before H, so it all dissolves: Fe + 2HCl → FeCl₂ + H₂. Cu is after H, so it is untouched.')),
          mc('p-oxide', 'explain', q('Cô giáo gấp lá đồng thành phong bì, ép kín mép rồi nung. Để nguội, mở ra: mặt ngoài đen, mặt trong vẫn đỏ cam. Điều này cho thấy gì?',
            'A teacher folds copper foil into an envelope, presses the edges shut and heats it. Cooled and opened, it is black outside but still orange-red inside. What does this show?'),
            q('Đồng phải gặp oxygen thì mới hoá đen', 'Copper must meet oxygen to turn black'), q('Hai mặt nóng như nhau, chỉ khác ở không khí.', 'Both sides were equally hot; only the air differed.'), [
              [q('Đồng cứ bị nung nóng là tự hoá đen', 'Copper turns black whenever it is hot'), q('Mặt trong cũng bị nung nóng. Nó có đen không?', 'The inside was heated too. Did it turn black?')],
              [q('Mặt trong không nóng nên chưa hoá đen', 'The inside was not hot, so it did not change'), q('Lá đồng rất mỏng, mà kim loại dẫn nhiệt tốt. Mặt trong nguội được không?', 'The foil is very thin and metals conduct heat well. Could the inside stay cool?')]
            ], q('Mép gấp kín nên không khí không vào trong được. Mặt ngoài gặp oxygen tạo lớp CuO đen. Cân lại thì phong bì nặng hơn một chút, vì có thêm oxygen.', 'The sealed edges kept air out. The outside met oxygen and formed black CuO. The envelope also weighs slightly more, because oxygen was added.'),
            { svg: envelope, alt: q('Phong bì đồng sau khi nung: mặt ngoài màu đen, mở ra thì bên trong vẫn đỏ cam.', 'The copper envelope after heating: black outside, still orange-red inside when opened.') }),
          mc('c9-met-whatif-zinc-salt', 'what-if', q('Xô tôn là xô sắt có phủ lớp kẽm (Zn). Người làm vườn pha dung dịch CuSO₄ để trừ nấm. Nếu để dung dịch này trong xô tôn qua đêm thì sao?',
            'A galvanised bucket is an iron bucket with a zinc (Zn) coat. A gardener mixes CuSO₄ solution to fight fungus. What if it is left in this bucket overnight?'),
            q('Đồng bám vào thành xô, kẽm mòn đi', 'Copper coats the wall, zinc wears away'), q('Zn đứng trước Cu, nên Zn tan ra còn Cu bám vào.', 'Zn is before Cu, so Zn dissolves and Cu settles.'), [
              [q('Đồng bám vào thành xô, kẽm còn nguyên', 'Copper coats the wall, zinc is untouched'), q('Một kim loại rời khỏi muối thì phải có kim loại khác vào thay chỗ. Đó là kim loại nào?', 'If one metal leaves the salt, another must take its place. Which one?')],
              [q('Không sao, vì kẽm che kín lớp sắt', 'Nothing, because zinc covers the iron'), q('Lớp kẽm chống được nước mưa. Còn với muối đồng, con so Zn và Cu trong dãy xem.', 'The zinc coat keeps rain off. With a copper salt, compare Zn and Cu in the series.')]
            ], q('Zn + CuSO₄ → ZnSO₄ + Cu. Hết kẽm thì đến lượt sắt bị ăn mòn, xô sẽ thủng. Vì vậy người ta pha dung dịch này trong xô nhựa.', 'Zn + CuSO₄ → ZnSO₄ + Cu. Once the zinc is gone, the iron is eaten away too and the bucket leaks. That is why this solution is mixed in a plastic bucket.'),
            { svg: bucket, alt: q('Mặt cắt chiếc xô: ngoài là sắt Fe, trong có lớp kẽm Zn, đựng dung dịch CuSO₄ màu xanh.', 'A cut through the bucket: iron Fe outside, a zinc Zn coat inside, holding blue CuSO₄ solution.') })
        ]
      },
      apply: {
        intro: q('Giờ con dùng tính chất của kim loại để chọn dây dẫn và tách hỗn hợp.', 'Now use the properties of metals to choose a cable and separate a mixture.'),
        questions: [
          mc('a-wire', 'connect', q('Nối với bài mạch điện. Muốn dẫn điện tốt như nhau trên cùng quãng đường, cần 100 kg dây đồng hoặc khoảng 50 kg dây nhôm. Đường dây treo trên cột cao nên dùng loại nào?',
            'Linked to circuits. To carry current equally well over the same distance, you need 100 kg of copper wire or about 50 kg of aluminium wire. Which suits a line hung on tall poles?'),
            q('Nhôm, vì cột đỡ được nhẹ hơn', 'Aluminium, as the poles carry less'), q('Dây treo thì khối lượng rất quan trọng.', 'For a hanging cable, mass matters a lot.'), [
              [q('Nhôm, vì nhôm dẫn điện tốt hơn đồng', 'Aluminium, as it conducts better than copper'), q('Con xem lại hình bốn thanh. Trong hình ở câu này, dây nhôm còn phải to hơn dây đồng.', 'Look at the four bars again. In this picture the aluminium wire even has to be thicker.')],
              [q('Đồng, vì chỉ đồng kéo được thành dây', 'Copper, as only copper can be drawn into wire'), q('Tính dẻo là của riêng đồng hay là tính chất chung của kim loại?', 'Is being easy to draw special to copper, or shared by metals?')]
            ], q('Nhôm dẫn điện kém đồng nên dây phải to hơn, nhưng nhôm nhẹ nên cả đường dây chỉ nặng khoảng một nửa. Trong nhà, dây đồng nhỏ gọn hơn nên lại hợp hơn.', 'Aluminium conducts less well, so the wire is thicker, but it is so light that the line weighs about half. Indoors, copper is a better fit because the wire is thinner.'),
            { svg: wires, alt: q('Mặt cắt hai dây dẫn điện tốt như nhau: dây đồng nhỏ hơn, nặng 100 kg; dây nhôm to hơn, nặng 50 kg.', 'Cross-sections of two wires that conduct equally well: the copper one is thinner, 100 kg; the aluminium one is thicker, 50 kg.') }),
          mc('a-copper', 'real-world', q('Cô giáo cạo lớp đồng trên tấm sắt này xuống, nhưng bột đồng bị lẫn mạt sắt. Cách nào tách được mà vẫn giữ lại cả hai kim loại?',
            'A teacher scrapes the copper off this iron strip, but iron filings get into the copper powder. How can they be separated while keeping both metals?'),
            q('Dùng nam châm để hút mạt sắt ra', 'Pull out the iron with a magnet'), q('Nam châm hút sắt mà không hút đồng.', 'A magnet attracts iron but not copper.'), [
              [q('Ngâm hỗn hợp vào HCl loãng', 'Soak the mixture in dilute HCl'), q('Cách này lấy được đồng. Nhưng mạt sắt lúc đó đi đâu?', 'This does give you the copper. But where do the iron filings go?')],
              [q('Thả vào nước cho đồng nổi lên', 'Put it in water so copper floats'), q('Con nghĩ đến đồng xu hay chìa khoá rơi xuống nước: nổi hay chìm?', 'Think of a coin or a key dropped in water: does it float or sink?')]
            ], q('Mỗi kim loại có tính chất riêng. Sắt bị nam châm hút, đồng thì không, nên tách được mà không kim loại nào bị phản ứng mất.', 'Each metal has its own properties. A magnet attracts iron but not copper, so they separate and neither is used up in a reaction.'))
        ],
        mission: q('Đặt một thìa inox và một thìa nhựa vào cốc nước đá. Đợi 5 phút rồi chạm vào hai cán thìa, ngay trên mặt nước. Con thấy cán nào lạnh hơn? Con giải thích bằng một tính chất của kim loại.',
          'Stand a steel spoon and a plastic spoon in a glass of iced water. Wait 5 minutes, then touch both handles just above the water. Which feels colder? Explain it with a property of metals.')
      },
      review: {
        cards: [
          { id: 'use', front: q('Vì sao dùng đồng làm lõi dây điện?', 'Why use copper for a wire core?'), back: q('Đồng dẫn điện tốt và kéo được thành sợi.', 'It conducts electricity well and can be drawn into wire.') },
          { id: 'oxygen', front: q('Nhiều kim loại phản ứng với oxygen tạo gì?', 'What do many metals form with oxygen?'), back: q('Oxide kim loại.', 'Metal oxides.') },
          { id: 'h', front: q('H có vai trò gì trong dãy hoạt động?', 'What is the role of H in the activity series?'), back: q('H là mốc dự đoán khả năng giải phóng hydrogen khỏi acid loãng.', 'It is the reference for predicting hydrogen release from dilute acids.') },
          { id: 'salt', front: q('Vì sao Fe đẩy Cu khỏi CuSO₄?', 'Why does Fe displace Cu from CuSO₄?'), back: q('Fe hoạt động hoá học mạnh hơn Cu.', 'Fe is chemically more reactive than Cu.') },
          { id: 'water', front: q('Vì sao cần xét riêng Na trong dung dịch muối?', 'Why do we treat Na separately in a salt solution?'),
            back: q('Na có thể phản ứng ngay với nước trong dung dịch.', 'Na can react directly with the water in the solution.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("c9-metals", [
 {
  "at": "steps.why.blocks.0.items.0",
  "img": "copper-wire-core",
  "h": 225,
  "alt": {
   "vi": "Một đoạn dây điện bọc vỏ nhựa đen nằm trên bàn gỗ, một đầu đã tuốt vỏ để lộ rõ các sợi lõi đồng màu nâu đỏ bóng sáng bên trong.",
   "en": "A short black insulated electrical cable on a wooden workbench with one end stripped back to reveal shiny reddish-brown copper wire strands inside."
  }
 },
 {
  "q": "check-salt",
  "img": "iron-nail-blue-solution",
  "h": 225,
  "alt": {
   "vi": "Một chiếc đinh sắt màu xám sạch nhúng ngập nửa thân vào cốc thuỷ tinh đựng dung dịch màu xanh lam trên bàn thí nghiệm trường học.",
   "en": "A clean gray iron nail dipped halfway into a clear glass beaker of bright sky-blue liquid on a school lab desk."
  }
 },
 {
  "q": "a-copper",
  "img": "coated-iron-strip",
  "h": 225,
  "alt": {
   "vi": "Một tấm sắt phẳng màu xám cắm trong cốc thuỷ tinh đựng dung dịch màu xanh nhạt, phần ngập dưới dung dịch phủ lớp kim loại mới màu nâu đỏ.",
   "en": "A flat gray iron strip in a glass beaker of light blue liquid on a lab bench, showing a thin reddish-brown metallic layer on its submerged half."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
