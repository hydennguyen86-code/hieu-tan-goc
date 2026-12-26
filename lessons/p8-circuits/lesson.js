/* [GPT] KHTN 8 Bài 21–22. Sơ đồ do app vẽ. */
/* v9 (26/12/2026). Nguồn đã mở đọc ngày 26/12/2026, chỉ lấy ý, viết lại:
 * - NSTA, Batteries, Bulbs, and Wires, https://www.nsta.org/lesson-plan/batteries-bulbs-and-wires
 *   (một pin, một bóng, một sợi dây là đủ: núm đáy chạm cực dương, dây nối cực âm với vỏ kim loại ở đuôi bóng; học sinh hay nghĩ phải có hai dây).
 * - SERC Carleton, MnSTEP activity 20156, https://serc.carleton.edu/sp/mnstep/activities/20156.html
 *   (trong bóng: một dây nối vỏ kim loại với dây tóc, một dây nối dây tóc với đáy bóng).
 * - OpenStax, College Physics 2e, §20.1 Current, https://openstax.org/books/college-physics-2e/pages/20-1-current
 *   (chiều quy ước là chiều hạt dương đi; có từ thời Franklin, thế kỉ 18, trước khi biết electron tải điện trong kim loại).
 * - OpenStax, College Physics 2e, §21.2, https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage
 *   (suất điện động các pin nối tiếp cộng đại số; hai pin giống nhau đấu ngược thì tổng bằng 0).
 * - Adafruit, Arduino Lesson 15: DC Motor Reversing, https://learn.adafruit.com/adafruit-arduino-lesson-15-dc-motor-reversing
 *   (đổi chỗ hai dây của động cơ nhỏ thì động cơ quay ngược lại).
 * - SGK KHTN 8, Bài 21, 22: định nghĩa dòng điện, nguồn điện, kí hiệu, chiều quy ước. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, M = KL.widgets['p8-circuits/circuit-lab'].model;
  function q(vi, en) { return { vi: vi, en: en }; }
  function figure(svg, vi, en) { return { svg: svg, alt: q(vi, en) }; }
  function tile(svg, vi, en, captionVi, captionEn) {
    var item = figure(svg, vi, en);
    item.text = q(captionVi, captionEn);
    return item;
  }
  function option(vi, en, explainVi, explainEn, correct) {
    return { text: q(vi, en), feedback: q(explainVi, explainEn), correct: !!correct };
  }
  function mcq(id, kind, vi, en, options, explainVi, explainEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: q(vi, en), options: options,
      explain: explainVi ? q(explainVi, explainEn) : options.filter(function (o) { return o.correct; })[0].feedback };
  }
  var closed = M.schematic(true, true, false, true);
  var cut = M.schematic(true, false, false, false);
  var reverse = M.schematic(true, true, true, true);

  var symbols = S.card(
    '<rect x="10" y="28" width="380" height="154" rx="14" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(74, 79, false) + M.symbolSwitch(202, 79, false) + M.symbolLamp(326, 79, false) +
    S.t(74, 139, 'Pin', 'Cell', { size: 23, weight: 700 }) +
    S.t(202, 139, 'Công tắc', 'Switch', { size: 23, weight: 700 }) +
    S.t(326, 139, 'Đèn', 'Lamp', { size: 23, weight: 700 }));

  var map = S.card(
    S.t(200, 36, 'Mạch điện', 'Circuit', { size: 24, weight: 800 }) +
    '<path d="M200 68 V80 H67 V102 M200 80 V102 M200 80 H333 V102" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
    '<rect x="12" y="102" width="110" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="130" y="102" width="140" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    '<rect x="278" y="102" width="110" height="104" rx="12" fill="#fff" stroke="#cbd5e1"/>' +
    M.symbolCell(67, 134, false) + M.symbolSwitch(200, 134, true) + S.arrow(306, 132, 359, 132, '#0369a1', 4) +
    S.t(67, 174, 'Nguồn', 'Source', { size: 23, weight: 700 }) +
    S.t(200, 174, 'Mạch kín', 'Closed loop', { size: 23, weight: 700 }) +
    S.t(333, 174, '+ → −', '+ → −', { size: 23, weight: 700 }));

  var closeTile = tile(closed, 'Đường nối kín qua pin, công tắc và đèn. Các mũi tên chạy theo vòng từ cực dương sang cực âm.',
    'A complete loop joins the cell, switch and lamp. Arrows follow the loop from positive to negative.',
    'Mạch kín có nguồn thì có dòng điện.', 'A complete loop with a source carries current.');
  var cutTile = tile(cut, 'Công tắc đóng nhưng một đoạn dây bị đứt.',
    'The switch is closed but a wire has a break.',
    'Một chỗ hở làm đèn tắt.', 'One break makes the lamp go out.');
  var directionTile = tile(reverse, 'Đổi cực pin. Mũi tên trong mạch ngoài đảo chiều.',
    'Reverse the cell. All arrows in the external circuit reverse.',
    'Dòng điện quy ước ở mạch ngoài đi từ cực dương sang cực âm.', 'Conventional current goes from positive to negative in the external circuit.');
  var symbolTile = tile(symbols, 'Ba kí hiệu lần lượt là pin, công tắc và bóng đèn.',
    'Three symbols, for a cell, a switch and a lamp.',
    'Sơ đồ dùng kí hiệu cho từng bộ phận.', 'Circuit diagrams use symbols for their parts.');

  /* ---------- v9: hook and "why" pictures ---------- */
  var INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1';
  function say(x, y, vi, en, fill) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK }); }
  /* a bare bulb seen from the side: glass, filament, metal side (screw), tip at the bottom */
  function bareBulb(x, y, k) {
    function p(dx, dy) { return (x + dx * k).toFixed(1) + ',' + (y + dy * k).toFixed(1); }
    return '<circle cx="' + x + '" cy="' + y + '" r="' + 40 * k + '" fill="#f8fafc" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect class="screw" x="' + (x - 18 * k) + '" y="' + (y + 36 * k) + '" width="' + 36 * k + '" height="' + 34 * k + '" rx="3" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' +
      '<path class="tip" d="M' + p(-9, 70) + 'L' + p(9, 70) + 'L' + p(5, 80) + 'L' + p(-5, 80) + 'Z" fill="#64748b" stroke="' + INK + '" stroke-width="2"/>' +
      '<path class="inside" d="M' + p(18, 52) + 'L' + p(10, 36) + 'L' + p(14, -8) + 'L' + p(7, -18) + 'L' + p(0, -8) + 'L' + p(-7, -18) + 'L' + p(-14, -8) + 'L' + p(-10, 36) + 'L' + p(0, 70) + '" fill="none" stroke="' + '#c2410c' + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }
  var figHook = S.card(
    M.battery(40, 90, 110, 'right') + bareBulb(226, 74, 0.9) +
    '<path class="loose" d="M50,190Q110,140 170,180Q230,220 280,176" fill="none" stroke="#0f766e" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M50,190L40,198M280,176L290,167" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>' +
    say(95, 40, 'Pin', 'Cell') + say(332, 76, 'Bóng đèn', 'Bulb') + say(330, 214, 'Dây nối', 'Wire'), 250);

  var figBulb = S.card(
    bareBulb(130, 78, 1.35) +
    '<path d="M154,150H222M137,184H222" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    say(298, 60, 'Dây tóc', 'Filament', '#c2410c') + '<path d="M142,56H240" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    say(302, 130, 'Vỏ kim loại', 'Metal side') + say(302, 194, 'Núm đáy', 'Bottom tip'), 228);

  /* charges all round the loop, all moving the same way; the kind of charge is not named here */
  function charges() {
    var out = '', y;
    [[90, 1], [130, 1], [270, 1], [310, 1]].forEach(function (p) { out += dotTo(p[0], 90, 1, 0); });
    [120, 160].forEach(function (v) { y = v; out += dotTo(350, y, 0, 1) + dotTo(50, 290 - y, 0, -1); });
    [[320, -1], [280, -1], [124, -1], [84, -1]].forEach(function (p) { out += dotTo(p[0], 200, -1, 0); });
    return out;
  }
  function dotTo(x, y, dx, dy) {
    var hx = x + 15 * dx, hy = y + 15 * dy;
    return '<circle class="charge" cx="' + x + '" cy="' + y + '" r="7" fill="' + BLUE + '"/>' +
      '<path d="M' + (hx - 5 * dx - 6 * dy) + ',' + (hy - 5 * dy - 6 * dx) + 'L' + hx + ',' + hy + 'L' + (hx - 5 * dx + 6 * dy) + ',' + (hy - 5 * dy + 6 * dx) + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round"/>';
  }
  function tube(d) { return '<path d="' + d + '" fill="none" stroke="#bae6fd" stroke-width="20" stroke-linejoin="round"/>'; }
  var figPush = S.card(
    tube('M160,90H50V200H150') + tube('M240,90H350V200H250') + charges() + M.bulb(200, 90, true) +
    '<rect x="150" y="180" width="100" height="40" rx="5" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' +
    say(200, 138, 'Cùng một hướng', 'All one way', BLUE) + say(200, 244, 'Pin', 'Cell'), 276);
  var figStop = M.bench({ cells: ['left'], left: 'wire', right: 'off' }, true);

  function realSwitch(x, y) {
    return '<rect x="' + (x - 42) + '" y="' + (y + 6) + '" width="84" height="14" rx="4" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/><path d="M' + (x - 26) + ',' + y + 'L' + (x + 22) + ',' + (y - 28) + '" fill="none" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="' + (x - 26) + '" cy="' + y + '" r="6" fill="' + INK + '"/><circle cx="' + (x + 26) + '" cy="' + y + '" r="6" fill="' + INK + '"/>';
  }
  function down(x) { return S.arrow(x, 112, x, 142, '#64748b', 3); }
  var figSymbols = S.card(
    M.battery(28, 78, 84, 'left') + realSwitch(200, 80) + M.bulb(326, 90, false) + down(70) + down(200) + down(326) +
    '<rect x="12" y="150" width="376" height="106" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    M.symbolCell(70, 180, false) + M.symbolSwitch(200, 184, false) + M.symbolLamp(326, 180, false) +
    say(70, 222, 'Pin', 'Cell') + say(200, 222, 'Công tắc', 'Switch') + say(326, 222, 'Đèn', 'Lamp'), 268);
  var figWay = M.flow({ plus: 'right', left: null, right: 'lamp', closed: true }, true, say(200, 128, 'Theo quy ước', 'By agreement', BLUE));

  function mover(x) { return '<circle class="electron" cx="' + x + '" cy="128" r="25" fill="#1d4ed8"/>' + S.t(x, 136, 'e⁻', 'e⁻', { size: 22, weight: 800, fill: '#fff' }) + S.arrow(x - 29, 128, x - 57, 128, '#1d4ed8', 4); }
  var figOpposite = S.card(
    say(200, 34, 'Dòng điện quy ước', 'Conventional current', '#c2410c') + S.arrow(120, 76, 280, 76, '#c2410c', 5) +
    '<rect x="24" y="96" width="352" height="68" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' + mover(110) + mover(220) + mover(330) +
    say(200, 194, 'Electron dịch chuyển', 'Electrons drift', '#1d4ed8'), 230);

  var ORANGE = '#c2410c', DARK = '#1e293b';
  function wireP(d) { return '<path d="' + d + '" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/>'; }
  function holeP(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="#334155" stroke-width="2"/>'; }
  function mark(x, y, text, fill, size) { return S.t(x, y, text, text, { size: size || 24, weight: 800, fill: fill || DARK }); }
  function sign(x, y, plus) { return mark(x, y, plus ? '+' : '−', plus ? '#b91c1c' : '#1e3a8a', 28); }

  /* check-path: the gap is on the right side (A), B is a closed switch, C is the cell symbol with its own space between two lines */
  var figCheckBreak = S.card(
    wireP('M70,185V64H131M169,64H232M268,64H330V104M330,140V185H209M191,185H70') + holeP(330, 104) + holeP(330, 140) +
    M.symbolSwitch(150, 64, true) + M.symbolLamp(250, 64, false) + M.symbolCell(200, 185, false) +
    mark(362, 130, 'A') + mark(150, 38, 'B') + mark(200, 154, 'C'), 220);

  /* one-contact: both lamp ends go to the positive pole (left side of the cell); nothing is joined to the negative pole */
  var figOneContact = S.card(
    wireP('M182,64H70V185H191M218,64H330V130H130V185') + '<circle cx="130" cy="185" r="5" fill="#334155"/>' +
    M.symbolLamp(200, 64, false) + M.symbolCell(200, 185, false) + wireP('M209,185H218') + holeP(222, 185) +
    sign(166, 170, true) + sign(240, 170, false), 220);

  /* reverse: cell on top with its positive pole on the right, lamp at the bottom, no arrow drawn */
  var figReverseQ = S.card(
    wireP('M191,64H70V185H182M218,185H330V64H209') + M.symbolCell(200, 64, true) + M.symbolLamp(200, 185, true) +
    sign(160, 46, false) + sign(240, 46, true) + S.t(200, 122, 'Trước khi đảo pin', 'Before the swap', { size: 23, weight: 800, fill: '#475569' }), 220);

  var check = Object.assign(
    mcq('check-path', 'explain', 'Đèn trong sơ đồ không sáng dù pin và bóng đèn còn tốt. Cần nối lại ở vị trí nào?', 'The lamp in the diagram stays off although the cell and lamp are good. Which spot must be joined again?', [
      option('Vị trí A', 'Spot A', 'Ở A, hai đầu dây không chạm nhau nên mạch bị hở.', 'At A the two wire ends do not touch, so the circuit is open.', true),
      option('Vị trí B', 'Spot B', 'B là công tắc đang đóng: thanh gạt chạm cả hai tiếp điểm.', 'B is a closed switch: its arm touches both contacts.'),
      option('Vị trí C', 'Spot C', 'C là kí hiệu của pin. Khe giữa hai vạch là cách vẽ, không phải chỗ dây đứt.', 'C is the symbol for a cell. The space between the two lines is how it is drawn, not a broken wire.')
    ], 'Lần theo dây từ một cực pin, qua công tắc và đèn, về cực kia. Đường đi chỉ bị ngắt ở A.', 'Trace the wire from one pole, through the switch and the lamp, back to the other pole. The path is broken only at A.'),
    { figure: figure(figCheckBreak, 'Sơ đồ mạch pin có ba nhãn. Vị trí A ở cạnh phải, có hai đầu dây rời nhau. Vị trí B ở cạnh trên, có thanh gạt nối hai tiếp điểm. Vị trí C ở cạnh dưới, có hai vạch dài ngắn cách nhau.', 'Circuit diagram with three labels. Spot A on the right side has two separate wire ends. Spot B on the top side has an arm joining two contacts. Spot C on the bottom side has a long and a short line with a space between them.') }
  );

  /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest), University of Colorado Boulder, and OpenSciEd Middle School Science v2.0, both CC BY-NC 4.0; words and pictures our own) */
  var figRemoveBulbQ = S.card(
    wireP('M60,175V64H172 M208,64H268 M304,64H340V175H209 M60,175H100 M138,175H191') +
    holeP(172, 64) + holeP(208, 64) +
    M.symbolLamp(190, 26, false) + S.arrow(226, 42, 226, 10, ORANGE, 3) +
    M.symbolLamp(286, 64, false).replace('fill="#fff"', 'fill="#ffedd5"') +
    M.symbolSwitch(119, 175, true) + M.symbolCell(200, 175, false) +
    S.t(190, 104, 'Tháo Đ1', 'Remove L1', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(290, 104, 'Đ2: ?', 'L2: ?', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(200, 217, 'Pin', 'Cell', { size: 23, weight: 800 }), 250);

  var figLedQ = S.card(
    wireP('M50,180V100H190 M210,100H262 M298,100H350V180H223 M205,180H179 M161,180H128 M90,180H50') +
    '<path d="M190,86V100 M210,86V100" stroke="#64748b" stroke-width="3"/>' +
    '<path d="M184,78V58Q184,42 200,42Q216,42 216,58V78Z" fill="#fecaca" stroke="#991b1b" stroke-width="2.5"/>' +
    '<rect x="180" y="78" width="40" height="8" rx="2" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>' +
    '<rect class="resistor" x="262" y="93" width="36" height="14" fill="#fff" stroke="#334155" stroke-width="3"/>' +
    S.t(280, 133, 'Điện trở', 'Resistor', { size: 23, weight: 800 }) +
    M.symbolSwitch(109, 180, true) + M.symbolCell(170, 180, false) + M.symbolCell(214, 180, false) +
    S.t(300, 58, 'Đèn LED: ?', 'LED: ?', { size: 23, weight: 800, fill: ORANGE }) +
    S.t(192, 222, 'Hai pin mới', 'Two fresh cells', { size: 23, weight: 800 }), 256);

  /* electrons: a piece of metal wire, + end left, − end right, three electrons; no direction is drawn */
  function electronDot(x) { return '<circle cx="' + x + '" cy="118" r="25" fill="#1d4ed8"/>' + mark(x, 126, 'e⁻', '#fff', 22); }
  var figElectronsQ = S.card(
    S.t(200, 34, 'Electron trong dây kim loại', 'Electrons in a metal wire', { size: 23, weight: 800, fill: '#0369a1' }) +
    '<rect x="24" y="84" width="352" height="68" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>' +
    sign(52, 127, true) + sign(348, 127, false) + electronDot(130) + electronDot(200) + electronDot(270), 176);

  KL.registerLesson({
    id: 'p8-circuits', version: 9, minutes: 28,
    summary: q('Vì sao đèn pin tắt khi chỉ hở một chỗ? Con đoán đèn nào sáng, rồi tìm xem dòng điện đi lối nào.',
      'Why does one break turn a torch off? Guess which lamps light, then find which way the current goes.'),
    terms: [q('dòng điện', 'electric current'), q('nguồn điện', 'power source'), q('mạch kín', 'closed circuit'),
      q('công tắc', 'switch'), q('chiều dòng điện quy ước', 'conventional current direction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Mạch điện đơn giản và cầu chì, cầu dao, chuông', en: 'Simple circuits, fuses, breakers, and bells' },
        url: 'https://www.youtube.com/watch?v=0AgudISAmA0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Dòng điện, nguồn điện, vật dẫn và cách điện', en: 'Electric current, sources, and conductors' },
        url: 'https://www.youtube.com/watch?v=xRaV84tVNIk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Thực hành vẽ và lắp mạch điện đơn giản', en: 'Drawing and building simple electric circuits' },
        url: 'https://www.youtube.com/watch?v=PLlQgzguePE' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mạch điện đơn giản và chiều dòng điện', 'Simple circuits and conventional current'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Simple circuits and conventional current') }
    ],
    steps: {
      hook: {
        scenario: q('Con có một viên pin, một bóng đèn pin loại sợi đốt và đúng một sợi dây. Không có đế đèn, không có công tắc.',
          'You have one cell, one small filament bulb and just one piece of wire. There is no lamp holder and no switch.'),
        figure: figure(figHook, 'Trên bàn có một viên pin, một bóng đèn chưa sáng và một sợi dây nối. Ba thứ để rời nhau.', 'A cell, an unlit bulb and one piece of wire lie apart on a table.'),
        prompt: q('Chỉ với ba thứ ấy, con có làm đèn sáng được không?', 'With only these three things, can you make the bulb light?'),
        options: [{ text: q('Được, nếu đặt khéo', 'Yes, if you place them well') }, { text: q('Không, phải có hai dây', 'No, you need two wires') }],
        answer: 0,
        reveal: q('Được. Con đặt núm ở đáy bóng chạm vào một đầu pin, rồi lấy dây nối vỏ kim loại ở đuôi bóng với đầu kia. Bóng đèn làm luôn phần việc của sợi dây thứ hai. Đừng nối dây thẳng từ đầu pin này sang đầu pin kia.',
          'Yes. Rest the tip of the bulb on one end of the cell, then use the wire to join the metal side of the bulb to the other end. The bulb itself does the job of the second wire. Never run the wire straight from one end of the cell to the other.')
      },
      explore: {
        widget: 'p8-circuits/circuit-lab',
        intro: q('Có hai trò, mỗi trò 6 câu. Mỗi câu chỉ tính lần đoán đầu tiên. Đoán sai thì con đoán đúng một câu mới rồi quay lại. Đúng đủ 4 câu trong một trò thì nhiệm vụ của trò đó mới được tính.',
          'There are two games with 6 questions each. Only your first guess counts. If you miss, get a new question right, then come back. The tasks of a game count once you have 4 right in that game.'),
        tasks: [
          { id: 'light', auto: true, text: q('Trò 1: đoán đúng 2 câu về đèn (Đèn 1, 2, 3).', 'Game 1: guess 2 lamp questions right (Lamp 1, 2, 3).') },
          { id: 'gap', auto: true, text: q('Trò 1: đoán đúng 2 câu về dây (Dây 1, 2, 3).', 'Game 1: guess 2 wire questions right (Wire 1, 2, 3).') },
          { id: 'reverse', auto: true, text: q('Trò 2: đoán đúng 4 câu về chiều dòng điện.', 'Game 2: guess 4 questions about the direction of current right.') }
        ]
      },
      why: { blocks: [
        { type: 'chain', items: [
          tile(figBulb, 'Bóng đèn nhìn từ ngoài vào: dây tóc ở giữa, một đầu nối với vỏ kim loại, đầu kia nối với núm đáy.', 'A see-through bulb: one end of the filament joins the metal side, the other end joins the bottom tip.',
            'Bóng đèn có hai chỗ nối. Dòng điện vào ở chỗ này, qua dây tóc, rồi phải có lối ra ở chỗ kia.', 'A bulb has two contacts. Current enters at one, passes through the filament, and needs a way out at the other.'),
          tile(figPush, 'Vòng dây có pin và đèn sáng. Các hạt mang điện ở khắp vòng dây đều đi cùng một hướng.', 'A loop with a cell and a lit lamp. Charged particles all round the loop move the same way.',
            'Pin cấp năng lượng, đẩy các hạt mang điện trong mạch đi cùng một hướng. Dòng hạt có hướng ấy là **dòng điện**.', 'The cell gives energy and pushes the charged particles in the circuit one way. This directed flow is **electric current**.'),
          tile(figStop, 'Mạch có pin và đèn, công tắc ở cạnh phải đang mở. Đèn tắt, có nhãn Chỗ hở cạnh công tắc.', 'A circuit with a cell and a lamp; the switch on the right is open. The lamp is off and the gap is marked.',
            'Không khí gần như không dẫn điện. Hở một chỗ thì dòng điện cả vòng ngừng. Công tắc làm đúng việc đó.', 'Air hardly conducts. One gap stops the current all round the loop. That is just what a switch does.'),
          tile(figSymbols, 'Hàng trên là viên pin, công tắc mở và bóng đèn thật. Hàng dưới là kí hiệu của từng thứ.', 'The top row shows a real cell, an open switch and a lamp. The bottom row shows the symbol for each.',
            'Vẽ từng món đồ thật thì lâu. Thợ điện dùng **kí hiệu**, nên ai nhìn sơ đồ cũng lắp được mạch.', 'Drawing real objects is slow. Electricians use **symbols**, so anyone can build the circuit from the diagram.')
        ] },
        { type: 'check', question: check },
        { type: 'chain', items: [
          tile(figWay, 'Sơ đồ mạch kín, cực dương ở bên phải. Mũi tên đi từ cực dương, lên qua đèn, vòng sang trái rồi về cực âm.', 'A closed circuit with the positive pole on the right. Arrows go from + up through the lamp, round to the left and back to −.',
            'Người ta quy ước dòng điện đi từ cực dương, qua các bộ phận, về cực âm. Ta lắp đèn LED theo chiều này.', 'By agreement, current goes from the positive pole, through the parts, to the negative pole. We fit LEDs to match it.'),
          tile(figOpposite, 'Đoạn dây kim loại có ba electron, mũi tên của chúng chỉ sang trái. Mũi tên dòng điện quy ước phía trên chỉ sang phải.', 'A metal wire with three electrons whose arrows point left. The arrow for conventional current above points right.',
            'Quy ước này có trước khi người ta biết electron. Trong dây kim loại, electron mang điện âm nên đi ngược chiều quy ước.', 'This rule came before electrons were known. In a metal wire, electrons are negative, so they drift against the agreed direction.')
        ] },
        { type: 'callout', kind: 'myth', text: q('Nối một đầu bóng đèn vào pin thì mạch vẫn hở. Dòng điện cần đường dẫn kín.',
          'Connecting only one lamp contact leaves the loop open. Current needs a complete path.') },
        { type: 'callout', kind: 'myth', text: q('Đóng công tắc chỉ nối một chỗ. Nếu dây đứt ở nơi khác, đèn vẫn không sáng.',
          'Closing the switch completes just one part. A break elsewhere still keeps the lamp off.') },
        { type: 'callout', kind: 'model', text: q('Bóng sợi đốt sáng cả khi đảo pin. Đèn LED chỉ sáng theo một chiều, lại cần nguồn phù hợp và điện trở bảo vệ.',
          'A filament lamp still lights when the cell is reversed. An LED lights in only one direction, and needs a suitable source and a protective resistor.') },
        { type: 'callout', kind: 'warning', text: q('Chỉ dùng pin khi lắp mạch cùng bố mẹ hoặc thầy cô. Không bao giờ chạm, tháo ổ cắm hay đồ đang cắm điện. Không nối tắt hai cực pin.',
          'Use only batteries with an adult or teacher. Never touch or open wall outlets or plugged-in devices, and never short-circuit battery terminals.') }
      ] },
      summary: {
        figure: figure(map, 'Sơ đồ nối mạch điện với nguồn điện, đường kín và chiều từ cực dương đến cực âm ở mạch ngoài.',
          'A map of the source, closed loop and external direction from positive to negative.'),
        keyPoints: [symbolTile, closeTile, cutTile, directionTile],
        links: [
          { lesson: 'c7-atom', note: q('Ở Hoá 7, con đã biết electron mang điện tích âm. Trong dây kim loại, chính các electron dịch chuyển tạo nên dòng điện.', 'In Grade 7 chemistry you learned that electrons carry negative charge. In a metal wire, moving electrons form electric current.') },
          { lesson: 'p7-electromagnet', note: q('Nam châm điện ở lớp 7 cũng cần một mạch kín có nguồn điện — ngắt công tắc là mất dòng điện và mất từ tính.', 'A Grade 7 electromagnet also needs a closed circuit with a power source — opening the switch stops the current and turns off the magnet.') }
        ]
      },
      practice: { questions: [
        Object.assign(mcq('one-contact', 'find-error', 'Trong hình, một bạn nối cả hai đầu bóng đèn vào cực dương của pin nên đèn không sáng. Cần sửa thế nào?', 'In the figure, a friend wired both lamp ends to the positive pole of the cell, so the lamp stays off. How should this be fixed?', [
          option('Chuyển một dây sang cực âm của pin', 'Move one of the wires to the negative pole', 'Khi đó có một đường kín: cực dương, bóng đèn, cực âm, rồi qua pin.', 'That makes a closed path: positive pole, lamp, negative pole, then through the cell.', true),
          option('Nối thêm một dây vào cực dương của pin', 'Add another wire to the positive pole', 'Thêm bao nhiêu dây vào cực dương thì cực âm vẫn chưa được nối.', 'However many wires go to the positive pole, the negative pole is still not connected.'),
          option('Đổi chỗ hai dây ở hai đầu bóng đèn', 'Swap the two wires at the lamp ends', 'Đổi chỗ xong, cả hai dây vẫn về cùng một cực.', 'After the swap, both wires still go to the same pole.')
        ], 'Hai đầu đèn phải nằm trên một đường dẫn kín nối hai cực nguồn.', 'Both lamp terminals must lie on a complete path that joins the two poles of the cell.'), {
          figure: figure(figOneContact, 'Sơ đồ có một pin và một bóng đèn đang tắt. Hai dây từ hai đầu bóng đèn gặp nhau ở phía dấu + của pin. Phía dấu − chưa nối với dây nào.', 'Diagram with a cell and an unlit lamp. The wires from both lamp ends meet on the + side of the cell. Nothing is joined to the − side.')
        }),
        Object.assign(mcq('reverse', 'what-if', 'Hình vẽ mạch kín có bóng đèn sợi đốt, lúc chưa đảo pin. Sau khi đảo hai cực pin, dòng điện quy ước đi qua đèn thế nào?', 'The figure shows a closed circuit with a filament lamp before the cell is reversed. After the cell is reversed, how does conventional current pass through the lamp?', [
          option('Từ trái sang phải', 'From left to right', 'Đảo pin xong, cực dương ở bên trái. Dòng điện xuống cạnh trái rồi qua đèn sang phải.', 'After the swap the positive pole is on the left. Current goes down the left side, then through the lamp to the right.', true),
          option('Từ phải sang trái', 'From right to left', 'Đó là chiều trước khi đảo pin, lúc cực dương còn ở bên phải.', 'That was the direction before the swap, when the positive pole was on the right.'),
          option('Không qua đèn nữa', 'No longer through it', 'Đảo pin không làm hở mạch, nên bóng đèn sợi đốt vẫn sáng.', 'Reversing the cell does not open the circuit, so the filament lamp still lights.')
        ], 'Cực dương và cực âm đổi chỗ nên chiều dòng điện quy ước ở mạch ngoài đảo lại.', 'The positive and negative poles swap, so conventional current in the external circuit reverses.'), {
          figure: figure(figReverseQ, 'Mạch kín: pin ở cạnh trên, dấu − bên trái, dấu + bên phải; bóng đèn sáng ở cạnh dưới. Hình chưa vẽ mũi tên dòng điện.', 'Closed circuit: the cell is on the top side with − on the left and + on the right; the lit lamp is on the bottom side. No current arrow is drawn.')
        }),
        mcq('symbol', 'explain', 'Trong kí hiệu pin theo sơ đồ mạch điện chuẩn, vạch dài mảnh chỉ cực nào?', 'In a standard circuit cell symbol, which terminal is the longer thin line?', [
          option('Cực dương của pin', 'The positive pole', 'Vạch dài chỉ cực dương (+), vạch ngắn chỉ cực âm (−).', 'The long line marks the positive (+) pole and the short line the negative (−) pole.', true),
          option('Cực âm của pin', 'The negative pole', 'Con xem lại một mạch ở Trò 2, phần Khám phá. Dấu − nằm cạnh vạch nào?', 'Look again at a circuit in Game 2 of the explore step. Which line is the − sign next to?'),
          option('Cực nào cũng được', 'Either of the poles', 'Hai vạch vẽ dài ngắn khác nhau chính là để phân biệt hai cực.', 'The two lines have different lengths precisely to tell the poles apart.')
        ], 'Vạch dài chỉ cực dương (+), vạch ngắn dày hơn chỉ cực âm (−).', 'The long line marks positive (+); the shorter thicker line marks negative (−).'),
        Object.assign(mcq('electrons', 'connect', 'Nối với Hoá 7: electron mang điện tích âm. Trong đoạn dây kim loại ở hình, các electron dịch chuyển về phía nào khi có dòng điện?', 'Connecting to Grade 7 chemistry: electrons carry negative charge. In the metal wire shown, which way do the electrons drift when there is a current?', [
          option('Về phía đầu nối cực dương', 'Toward the positive end', 'Electron mang điện âm nên bị hút về phía cực dương. Dòng điện quy ước thì đi theo chiều ngược lại.', 'Electrons are negative, so they are pulled toward the positive pole. Conventional current points the other way.', true),
          option('Về phía đầu nối cực âm', 'Toward the negative end', 'Đó là chiều của dòng điện quy ước. Con nhớ lại xem hai điện tích cùng dấu hút hay đẩy nhau.', 'That is the direction of conventional current. Do two charges of the same sign attract or repel?'),
          option('Về cả hai phía đều như nhau', 'Equally toward both ends', 'Khi có dòng điện, các electron dịch chuyển có hướng, không chia đều hai phía.', 'When there is a current, the electrons drift in one overall direction, not equally both ways.')
        ], 'Electron mang điện âm nên chạy từ cực âm sang cực dương, ngược chiều dòng điện quy ước (+ → −).', 'Electrons are negative and drift from − to +, opposite to conventional current (+ → −).'), {
          figure: figure(figElectronsQ, 'Đoạn dây kim loại, đầu trái ghi dấu +, đầu phải ghi dấu −, bên trong có ba electron e⁻. Hình chưa vẽ chiều chuyển động.', 'Metal wire with a + sign at its left end and a − sign at its right end, and three electrons e⁻ inside. No direction of motion is drawn.')
        }),
        /* Added 12/12/2026 (idea only from PhET "Circuit Construction Kit: DC" (latest) and OpenSciEd Middle School Science v2.0, CC BY-NC 4.0; words and pictures our own) */
        Object.assign(mcq('p8-cir-whatif-remove-bulb', 'what-if', 'Mạch có pin, công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, cả hai đang sáng. Nếu con tháo một bóng ra khỏi đui, bóng còn lại thế nào?', 'A circuit has a cell, a closed switch, and two torch bulbs on one single wire loop, both lit. If you remove one bulb from its holder, what happens to the other?', [
          option('Bóng còn lại cũng tắt theo', 'The other bulb goes out too', 'Hai bóng nằm trên cùng một vòng dây. Đui trống là chỗ hở nên không còn dòng điện qua bóng kia.', 'Both bulbs share one wire loop. The empty holder is a gap, so no current passes through the other bulb.', true),
          option('Bóng còn lại sáng mạnh hơn', 'The other bulb gets brighter', 'Dòng điện không được "nhường" từ bóng này sang bóng kia. Con lần theo vòng dây, tới đui trống thì sao?', 'One bulb does not hand its "spare" current to the other. Trace the loop: what happens at the empty holder?'),
          option('Bóng còn lại sáng như cũ', 'The other bulb stays the same', 'Con đang nghĩ mỗi bóng có đường dây riêng. Con đếm lại xem trong hình có mấy vòng dây.', 'This would need a separate path for each bulb. Count the wire loops in the figure again.')
        ]), {
          explain: q('Cả hai bóng nằm trên một vòng dây duy nhất. Tháo một bóng làm mạch bị hở nên bóng còn lại tắt ngay.', 'Both bulbs share one single wire loop. Removing one bulb opens the loop, so the other bulb goes out.'),
          figure: figure(figRemoveBulbQ, 'Mạch pin có công tắc đóng và hai bóng đèn pin trên cùng một vòng dây, bóng Đ1 đang được tháo rời, bóng Đ2 có dấu hỏi.', 'Closed battery circuit with two bulbs on one wire loop: bulb L1 is being removed, and bulb L2 has a question mark.')
        })
      ] },
      apply: {
        intro: q('Con quan sát từng bộ phận trong mạch pin để chẩn đoán lỗi hợp lí.', 'Check each part of a battery circuit to troubleshoot sensibly.'),
        questions: [
          mcq('torch', 'real-world', 'Đèn pin không sáng. Bố mẹ thay pin mới, đèn vẫn tắt. Lắp bóng đó sang đèn pin khác thì bóng sáng. Nên kiểm tra gì tiếp theo?', 'A torch will not light. A parent puts in fresh cells, but it stays off. Its bulb lights in another torch. What should be checked next?', [
            option('Công tắc và các chỗ tiếp xúc', 'The switch and all the contacts', 'Pin mới, bóng vẫn tốt. Phần còn lại của mạch là công tắc và các chỗ tiếp xúc.', 'The cells are fresh and the bulb works. What is left in the circuit is the switch and the contacts.', true),
            option('Bóng đèn, thay một bóng mới', 'The bulb; fit a brand-new one', 'Bóng đã sáng khi lắp sang đèn khác, nên bóng không hỏng.', 'The bulb lit up in the other torch, so it is not broken.'),
            option('Pin, thay thêm một lần nữa', 'The cells; change them again', 'Pin vừa được thay mới. Thay thêm lần nữa không cho biết điều gì mới.', 'The cells have just been replaced. Changing them again tells you nothing new.')
          ], 'Mỗi phép thử loại trừ một bộ phận. Pin và bóng đã được thử, nên tìm chỗ hở ở công tắc hoặc chỗ tiếp xúc. Nhờ người lớn mở đèn pin.', 'Each test rules out one part. The cells and the bulb have been tested, so look for a gap at the switch or the contacts. Ask an adult to open the torch.'),
          mcq('power', 'real-world', 'Mô hình chỉ có dây nối, bóng đèn và công tắc đã đóng. Muốn đèn sáng, mạch còn thiếu bộ phận nào?',
            'A model has only wires, a lamp and a closed switch. What part is still needed to light the lamp?', [
            option('Một nguồn điện như pin', 'A power source such as a cell', 'Pin cung cấp năng lượng để duy trì dòng điện trong mạch kín.', 'The cell supplies the energy that keeps current flowing in the closed circuit.', true),
            option('Thêm một bóng đèn nữa', 'One more lamp in the same loop', 'Bóng đèn nhận năng lượng điện chứ không cung cấp.', 'A lamp receives electrical energy; it does not supply it.'),
            option('Thêm một công tắc nữa', 'One more switch in the loop', 'Công tắc chỉ đóng hoặc ngắt mạch, không tạo ra dòng điện.', 'A switch only closes or opens the circuit; it does not produce current.')
          ]),
          /* Added 12/12/2026 (idea only from OpenSciEd Middle School Science v2.0 and PhET "Circuit Construction Kit: DC" (latest), CC BY-NC 4.0; words and pictures our own) */
          Object.assign(mcq('p8-cir-apply-led-polarity', 'real-world', 'Cùng người lớn, con lắp mạch kín gồm hai pin mới phù hợp, công tắc đóng và một đèn LED còn tốt (đã có điện trở bảo vệ đi kèm), nhưng đèn LED không sáng. Con thử cách nào trước?',
            'With an adult, you build a closed circuit with two suitable fresh cells, a closed switch, and a good LED (with its protective resistor), but it stays off. What should you try first?', [
            option('Đảo chiều lắp của đèn LED', 'Turn the LED the other way round', 'Đèn LED chỉ cho dòng điện đi theo một chiều. Mọi bộ phận khác đều tốt nên thử đảo chiều đèn trước.', 'An LED passes current in only one direction. Every other part is fine, so try turning the LED first.', true),
            option('Thay một đèn LED mới khác', 'Replace it with a brand-new LED', 'Đề đã cho biết đèn LED còn tốt, nên đèn không sáng vì lí do khác.', 'The LED is known to be good, so something else keeps it off.'),
            option('Thay cả hai viên pin khác', 'Replace both cells with other ones', 'Hai pin đang dùng còn mới và phù hợp, nên chưa phải chỗ cần thử trước.', 'The two cells are fresh and suitable, so they are not the first thing to try.')
          ]), {
            explain: q('Với nguồn phù hợp và điện trở bảo vệ đi kèm, đèn LED chỉ phát sáng khi mạch kín và dòng điện đi đúng chiều hai chân đèn.', 'With a suitable source and protective resistor, an LED lights only in a closed loop when current enters in the allowed direction.'),
            figure: figure(figLedQ, 'Sơ đồ mạch kín gồm hai pin mới, công tắc đóng, một điện trở và một đèn LED chưa sáng kèm dấu hỏi.', 'Closed circuit diagram with two fresh cells, a closed switch, a resistor and an unlit LED with a question mark.')
          })
        ]
      },
      review: { cards: [
        { id: 'current', front: q('Dòng điện là gì?', 'What is electric current?'), back: q('Dòng chuyển dời có hướng của các hạt mang điện.', 'Directed motion of charged particles.') },
        { id: 'path', front: q('Khi nào đèn sợi đốt sáng trong mô hình?', 'When does the filament lamp light in the model?'), back: q('Khi có pin và đường nối kín qua đèn.', 'When a cell powers a complete loop through the lamp.') },
        { id: 'switch', front: q('Mở công tắc làm thay đổi gì?', 'What changes when a switch opens?'), back: q('Hai tiếp điểm tách ra, làm hở đường dẫn.', 'Its contacts separate and open the path.') },
        { id: 'symbol', front: q('Vạch dài của kí hiệu pin chỉ gì?', 'What does the long line in a cell symbol represent?'), back: q('Vạch dài chỉ cực dương.', 'It represents the positive terminal.') },
        { id: 'direction', front: q('Dòng điện quy ước có chiều nào ở mạch ngoài?', 'Which way does conventional current go in the external circuit?'), back: q('Từ cực dương qua các bộ phận rồi về cực âm.', 'From the positive terminal through the circuit to the negative terminal.') }
      ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p8-circuits", [
 {
  "q": "torch",
  "img": "handheld-flashlight-off",
  "h": 225,
  "alt": {
   "vi": "Một đèn pin màu xám đậm đang tắt, nằm trên mặt gỗ.",
   "en": "A dark grey torch, switched off, lying on a wooden surface."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
