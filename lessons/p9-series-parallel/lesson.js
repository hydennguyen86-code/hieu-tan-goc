/* p9-series-parallel. Every circuit, meter reading and appliance current is made up ("giả sử") and worked out again in the test.
 * All circuits: ideal battery (constant voltage), wires without resistance, lamps with a constant resistance.
 * Sources (read 2026-12-26):
 * - Everything plugged into one extension lead and used together adds up, the total must stay within the rating printed on the lead, and an overloaded lead
 *   gets hot: Brennenstuhl, "Maximum load of an extension lead", https://www.brennenstuhl.com/en-MT/selection-of-themes/safety/maximum-load-of-a-extension-lead
 * - Scope, terms and order of ideas checked against the grade-9 curriculum topic; no sentence, exercise or set of numbers was taken.
 * All figures are drawn for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing kit ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534', BROWN = '#92400e';
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s.replace(/(\d),(\d)/g, '$1.$2'), fill, anchor, size); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (line || '#94a3b8') + '" stroke-width="2"/>'; }
  function wire(d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || LINE) + '" stroke-width="' + (w || 4) + '"/>'; }
  function dot(x, y) { return '<circle class="node" cx="' + x + '" cy="' + y + '" r="6" fill="' + LINE + '"/>'; }
  /** battery on a horizontal wire: long thin plate and short thick plate, 12 apart */
  function battery(x, y) { return wire('M' + (x - 6) + ',' + (y - 17) + ' V' + (y + 17)) + wire('M' + (x + 6) + ',' + (y - 9) + ' V' + (y + 9), 8); }
  /** resistor lying on a wire: its value inside, its name above */
  function res(cx, y, w, s, name) { return '<rect class="res" x="' + (cx - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="40" fill="#fed7aa" stroke="' + BROWN + '" stroke-width="3"/>' + (s ? same(cx, y + 8, s) : '') + (name ? same(cx, y - 28, name) : ''); }
  /** lamp: ring with a cross; on = yellow; out = burnt, dashed ring without a cross */
  function lamp(cx, y, n, look) {
    var d = 11.3;
    return '<circle class="lamp" cx="' + cx + '" cy="' + y + '" r="16" fill="' + (look === 'on' ? '#fde047' : look ? '#cbd5e1' : '#ffffff') + '" stroke="' + LINE + '" stroke-width="3"' + (look === 'out' ? ' stroke-dasharray="7 6"' : '') + '/>' +
      (look === 'out' ? '' : wire('M' + (cx - d) + ',' + (y - d) + ' L' + (cx + d) + ',' + (y + d) + ' M' + (cx - d) + ',' + (y + d) + ' L' + (cx + d) + ',' + (y - d), 3)) + (n ? same(cx, y - 24, String(n)) : '');
  }
  function meter(cx, y, s) { return '<circle class="meter" cx="' + cx + '" cy="' + y + '" r="21" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + same(cx, y + 8, s, RED); }
  /** one part in the main wire, then two branches: nodes at (176,110) and (340,110), battery at the bottom */
  var MIXED = wire('M194,222 H28 V110 H176 V70 H340 V110 H372 V222 H206 M176,110 V150 H340 V110') + dot(176, 110) + dot(340, 110) + battery(200, 222);
  function mixedLamps(look3, mark) { return card(MIXED + lamp(102, 110, 1) + lamp(258, 70, 2) + lamp(258, 150, 3, look3) + (mark || ''), 250); }
  function mixedRes(r1, r2, r3, u, more) { return MIXED + res(102, 110, 84, r1, 'R₁') + res(258, 70, 84, r2, 'R₂') + res(258, 150, 84, r3, 'R₃') + same(200, 200, u, BLUE) + (more || ''); }

  function figStairs() {   // 20 px a volt, 0 V at y = 230
    var y = function (v) { return 230 - 20 * v; };
    return card(wire('M20,52 H380') + res(120, 52, 80, '4 Ω') + res(270, 52, 120, '8 Ω') +
      '<path class="level" d="M20,' + y(6) + ' H80 L160,' + y(4) + ' H210 L330,' + y(0) + ' H380" fill="none" stroke="' + BLUE + '" stroke-width="5"/>' + wire('M20,238 H380', 2) +
      same(46, 98, '6 V', BLUE) + lab(100, 190, 'hạ 2 V', 'drops 2 V', RED) + lab(326, 156, 'hạ 4 V', 'drops 4 V', RED), 252);
  }
  function figShare() {
    function flow(y, w) { return '<path class="flow" d="M250,' + y + ' H330" fill="none" stroke="' + RED + '" stroke-width="' + w + '"/>'; }
    return card(wire('M194,214 H28 V64 H372 V214 H206 M72,64 V138 H346 V64') + dot(72, 64) + dot(346, 64) + res(150, 64, 84, '5 Ω') + res(150, 138, 84, '10 Ω') + battery(200, 214) + same(200, 188, '6 V', BLUE) +
      flow(64, 14.4) + flow(138, 7.2) + same(290, 24, '1,2 A', RED) + same(290, 170, '0,6 A', RED) + same(74, 246, '1,8 A', RED), 278);
  }
  function figLanes() {
    function car(x, y) { return '<rect class="car" x="' + x + '" y="' + y + '" width="26" height="14" rx="4" fill="#fbbf24" stroke="' + BROWN + '" stroke-width="2"/>'; }
    function road(x, y, h) { return '<rect class="road" x="' + x + '" y="' + y + '" width="166" height="' + h + '" fill="#64748b"/>'; }
    function side(x, two) {
      var a = x + 10, s = box(x, 8, 186, 196) + road(a, 24, 54) + car(a + 12, 32) + car(a + 66, 32) + car(a + 120, 32) + car(a + 38, 56) + car(a + 92, 56);
      return s + (two ? road(a, 98, 26) + car(a + 30, 104) + car(a + 100, 104) : '') + lab(x + 93, 156, two ? 'Thêm làn hẹp' : 'Một đường', two ? 'Add a side lane' : 'One road', two ? GREEN : INK);
    }
    return card(side(9, false) + side(205, true), 212);
  }
  function figCluster() {
    return card('<rect class="cluster" x="156" y="8" width="204" height="167" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="9 6"/>' + mixedRes('2 Ω', '6 Ω', '3 Ω', '6 V'), 250);
  }
  function figShrink() {
    return card(wire('M20,80 H380') + res(120, 80, 90, '2 Ω', 'R₁') + '<rect class="res" x="215" y="60" width="110" height="40" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' + same(270, 88, '2 Ω') + lab(270, 24, 'cụm', 'group', GREEN) +
      arrow(200, 112, 200, 140) + wire('M20,174 H380') + res(200, 174, 200, '4 Ω') + same(200, 226, '6 V : 4 Ω = 1,5 A', BLUE), 260);
  }
  function figBack() {
    return card(MIXED + res(102, 110, 84, '3 V') + same(102, 154, '1,5 A') + res(258, 70, 84, '3 V') + same(258, 22, '0,5 A') + res(258, 150, 84, '3 V', '1 A') + same(200, 198, '6 V', BLUE), 250);
  }
  function figBurn() {
    function side(x, vi, en, par) {
      var A = x + 20, B = x + 166, M = x + 93, s = box(x, 8, 186, 232) + lab(M, 36, vi, en, BLUE);
      s += par ? wire('M' + (M - 6) + ',214 H' + A + ' V98 H' + B + ' V214 H' + (M + 6) + ' M' + A + ',164 H' + B) + lamp(M, 98, 0, 'on') + lamp(M, 164, 0, 'out')
        : wire('M' + (M - 6) + ',214 H' + A + ' V124 H' + B + ' V214 H' + (M + 6)) + lamp(M - 34, 124, 0, 'dark') + lamp(M + 34, 124, 0, 'out');
      return s + battery(M, 214);
    }
    return card(side(9, 'Nối tiếp', 'Series', false) + side(205, 'Song song', 'Parallel', true), 248);
  }
  function socket(x, y) { return '<rect x="' + (x - 26) + '" y="' + (y - 20) + '" width="52" height="40" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/><circle cx="' + (x - 9) + '" cy="' + y + '" r="4" fill="' + LINE + '"/><circle cx="' + (x + 9) + '" cy="' + y + '" r="4" fill="' + LINE + '"/>'; }
  function figLead() {
    return card('<rect x="136" y="132" width="248" height="60" rx="14" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/>' + socket(182, 162) + socket(260, 162) + socket(338, 162) + wire('M16,162 H136', 12, RED) + wire('M182,70 V142', 6) + wire('M260,70 V142', 8) +
      box(142, 22, 80, 48) + same(182, 54, '2 A') + box(228, 22, 80, 48) + same(268, 54, '3 A') + same(72, 142, '5 A', RED) + lab(12, 216, 'dây chung', 'shared cable', RED, 'start'), 250);
  }
  function figChoose() {
    var a = box(9, 8, 186, 232) + lab(102, 32, 'Chia vôn', 'Share volts', BLUE) + wire('M96,214 H26 V132 H178 V214 H108') + battery(102, 214) + same(102, 168, '4,5 V', BLUE);
    [58, 102, 146].forEach(function (x) { a += lamp(x, 132, 0, 'on'); });
    a += same(102, 85, '1,5 V × 3', RED);
    var b = box(205, 8, 186, 232) + lab(298, 32, 'Đủ vôn', 'Full volts', BLUE) + wire('M292,214 H222 V84 H374 V214 H304 M222,128 H374') + lamp(298, 84, 0, 'on') + lamp(298, 128, 0, 'on') + battery(298, 214) + same(298, 166, '1,5 V', BLUE);
    return card(a + b, 248);
  }
  function figPick() {   // c2: R₁ and R₂ in the upper branch, R₃ in the lower one
    return card(wire('M194,222 H24 V110 H52 V70 H348 V110 H376 V222 H206 M52,110 V150 H348 V110') + dot(52, 110) + dot(348, 110) + battery(200, 222) + res(130, 70, 84, '', 'R₁') + res(270, 70, 84, '', 'R₂') + res(200, 150, 84, '', 'R₃'), 250);
  }
  function figVolt() {
    return card(wire('M194,190 H28 V110 H372 V190 H206') + wire('M56,110 V44 H99 M141,44 H184 V110') + dot(56, 110) + dot(184, 110) + res(120, 110, 84, '20 Ω') + res(280, 110, 84, '?', 'R₂') + meter(120, 44, 'V') + same(228, 52, '4 V', RED) + battery(200, 190) + same(200, 166, '9 V', BLUE), 218);
  }
  function figAmp() {
    return card(wire('M194,206 H40 V149 M40,107 V48 H360 V206 H206 M100,48 V122 H330 V48') + dot(100, 48) + dot(330, 48) + res(215, 48, 90, '30 Ω') + res(215, 122, 90, '?') + meter(40, 128, 'A') + same(66, 238, '1,2 A', RED) + battery(200, 206) + same(200, 180, '12 V', BLUE), 270);
  }
  function figFour() {
    function r(x, y) { return '<rect class="res" x="' + (x - 19) + '" y="' + (y - 10) + '" width="38" height="20" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3"/>'; }
    function cell(x, y, name, inner) { return '<g data-cell="' + name + '">' + box(x, y, 186, 116) + same(x + 22, y + 30, name, BLUE) + dot(x + 14, y + 66) + dot(x + 172, y + 66) + inner(x, y + 66) + '</g>'; }
    return card(
      cell(9, 8, 'A', function (x, y) { return wire('M' + (x + 14) + ',' + y + ' H' + (x + 88) + ' V' + (y - 22) + ' H' + (x + 156) + ' V' + (y + 22) + ' H' + (x + 88) + ' V' + y + ' M' + (x + 156) + ',' + y + ' H' + (x + 172)) + r(x + 52, y) + r(x + 122, y - 22) + r(x + 122, y + 22); }) +
      cell(205, 8, 'B', function (x, y) { return wire('M' + (x + 14) + ',' + y + ' H' + (x + 44) + ' V' + (y - 22) + ' H' + (x + 142) + ' V' + (y + 22) + ' H' + (x + 44) + ' V' + y + ' M' + (x + 142) + ',' + y + ' H' + (x + 172)) + r(x + 93, y - 22) + r(x + 93, y + 22); }) +
      cell(9, 132, 'C', function (x, y) { return wire('M' + (x + 14) + ',' + y + ' H' + (x + 172)) + r(x + 62, y) + r(x + 124, y); }) +
      cell(205, 132, 'D', function (x, y) { return wire('M' + (x + 14) + ',' + y + ' H' + (x + 34) + ' V' + (y - 22) + ' H' + (x + 152) + ' V' + (y + 22) + ' H' + (x + 34) + ' V' + y + ' M' + (x + 152) + ',' + y + ' H' + (x + 172)) + r(x + 65, y - 22) + r(x + 121, y - 22) + r(x + 93, y + 22); }), 256);
  }
  function figKitchen() {
    function row(y, vi, en, a) { return lab(24, y, vi, en, INK, 'start') + same(376, y, a, RED, 'end'); }
    return card(box(10, 10, 380, 58, '#e2e8f0', LINE) + lab(24, 38, 'Ổ nối dài', 'Extension lead', INK, 'start') + lab(376, 38, 'tối đa 10 A', '10 A at most', BLUE, 'end') + row(100, 'Nồi cơm, đang cắm', 'Rice cooker, plugged in', '3,5 A') + wire('M14,132 H386', 2) +
      row(162, 'Ấm đun nước', 'Kettle', '8 A') + row(212, 'Lò vi sóng', 'Microwave oven', '5,5 A') + row(262, 'Máy xay', 'Blender', '1,5 A') + row(312, 'Quạt', 'Fan', '0,4 A'), 348);
  }
  function figParts() {
    return card(wire('M18,70 H84 M96,70 H162') + battery(90, 70) + wire('M238,70 H382') + lamp(310, 70) + wire('M18,162 H162') + res(90, 162, 76, '') + wire('M238,162 H278 L334,136 M342,162 H382') + dot(278, 162) + dot(342, 162) +
      lab(90, 106, 'Pin', 'Battery') + lab(310, 106, 'Bóng', 'Lamp') + lab(90, 212, 'Điện trở', 'Resistor') + lab(310, 212, 'Công tắc', 'Switch'), 246);
  }
  function figMap() {
    function row(y, vi, en, a, b, color, inner) { return box(8, y, 384, 118) + inner + lab(130, y + 28, vi, en, color, 'start') + lab(130, y + 76, a, b, INK, 'start'); }
    function r(x, y, w) { return '<rect class="res" x="' + (x - w / 2) + '" y="' + (y - 9) + '" width="' + w + '" height="18" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3"/>'; }
    var s1 = wire('M18,67 H118') + r(46, 67, 32) + r(92, 67, 32);
    var s2 = wire('M18,193 H34 V172 H102 V214 H34 V193 M102,193 H118') + r(68, 172, 36) + r(68, 214, 36);
    var s3 = wire('M16,319 H62 V298 H110 V340 H62 V319 M110,319 H120') + r(38, 319, 28) + r(86, 298, 28) + r(86, 340, 28);
    return card(row(8, 'Nối tiếp: chung I', 'Series: same I', 'R lớn, nhiều vôn', 'Larger R, more volts', GREEN, s1) + row(134, 'Song song: chung U', 'Parallel: same U', 'R nhỏ, nhiều ampe', 'Smaller R, more amps', GREEN, s2) +
      row(260, 'Có cả hai kiểu', 'Both kinds', 'Gộp dần từng cụm', 'Join group by group', GREEN, s3), 386);
  }

  function mc(id, kind, prompt, options, right, explain, figure) {
    var out = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (o, i) { var x = { text: o[0], feedback: o[1] }; if (i === right) x.correct = true; return x; }), explain: explain };
    if (figure) out.figure = figure;
    return out;
  }

  var stairsAlt = q('Điện trở 4 Ω và 8 Ω nối tiếp. Bậc thang điện thế đi từ 6 V, hạ 2 V ở điện trở 4 Ω và hạ 4 V ở điện trở 8 Ω.', 'A 4 Ω and an 8 Ω resistor in series. The voltage steps down from 6 V: 2 V at the 4 Ω resistor and 4 V at the 8 Ω one.');
  var shareAlt = q('Pin 6 V nuôi hai nhánh. Nhánh 5 Ω có 1,2 A, nhánh 10 Ω có 0,6 A, mạch chính có 1,8 A.', 'A 6 V battery feeds two branches. The 5 Ω branch carries 1.2 A, the 10 Ω branch 0.6 A, the main wire 1.8 A.');
  var lanesAlt = q('Bên trái một con đường có năm xe chạy. Bên phải vẫn con đường đó, thêm một làn hẹp có hai xe nữa.', 'On the left, one road with five cars. On the right, the same road plus a narrow lane with two more cars.');
  var clusterAlt = q('R₁ = 2 Ω nằm trên mạch chính. R₂ = 6 Ω và R₃ = 3 Ω mắc song song, được khoanh thành một cụm. Pin 6 V.', 'R₁ = 2 Ω is in the main wire. R₂ = 6 Ω and R₃ = 3 Ω are in parallel, circled as one group. The battery is 6 V.');
  var burnAlt = q('Mỗi mạch có một bóng cháy. Ở mạch nối tiếp, bóng còn lại tắt. Ở mạch song song, bóng còn lại vẫn sáng.', 'One lamp is burnt in each circuit. In series the other lamp is dark. In parallel the other lamp stays lit.');

  KL.registerLesson({
    id: 'p9-series-parallel',
    version: 1,
    minutes: 30,
    summary: q('Ba bóng giống nhau, cùng một pin, sao bóng sáng bóng mờ? Con học cách tính mạch điện từng bước và chọn cách mắc cho đúng việc.', 'Three identical lamps, one battery, yet not equally bright. Work out circuits step by step and choose the right wiring.'),
    terms: [
      q('mạch chính', 'main wire'), q('mạch nhánh', 'branch'), q('điện trở tương đương Rtđ', 'equivalent resistance Req'),
      q('đoạn mạch nối tiếp', 'series circuit'), q('đoạn mạch song song', 'parallel circuit'), q('đoạn mạch hỗn hợp', 'mixed circuit')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tự học khoa học tự nhiên', verified: '2026-12-26', title: q('Bài tập đoạn mạch nối tiếp, song song', 'Series and parallel circuit problems'), url: 'https://www.youtube.com/watch?v=VKzaJ2np70I' },
      { kind: 'video', lang: 'vi', source: 'Grow Talents Center', verified: '2026-12-26', title: q('Tìm hiệu điện thế trong đoạn mạch hỗn hợp', 'Finding voltages in a mixed circuit'), url: 'https://www.youtube.com/watch?v=-h4ePU6L5oQ' },
      { kind: 'video', lang: 'en', source: 'Dan the Tutor', verified: '2026-12-26', title: q('Gộp điện trở khi có cả nối tiếp và song song (tiếng Anh)', 'How to combine resistors with both series and parallel'), url: 'https://www.youtube.com/watch?v=mKV4xE9OhUw' }
    ],
    steps: {
      hook: {
        scenario: q('Con lắp đèn cho nhà mô hình bằng pin và ba bóng giống hệt nhau. Dây từ pin đi qua bóng 1, rồi rẽ thành hai nhánh, một nhánh có bóng 2, một nhánh có bóng 3.', 'You light a model house with a battery and three identical lamps. The wire goes through lamp 1, then splits into two branches, one with lamp 2 and one with lamp 3.'),
        figure: { svg: mixedLamps(), alt: q('Mạch pin có bóng 1 trên mạch chính, sau đó rẽ hai nhánh có bóng 2 và bóng 3. Hình chưa cho biết bóng nào sáng hơn.', 'A battery circuit with lamp 1 in the main wire, then two branches with lamps 2 and 3. The picture does not show which is brighter.') },
        prompt: q('Đóng mạch, con đoán các bóng sáng thế nào?', 'The circuit is closed. How bright do you think the lamps are?'),
        options: [{ text: q('Ba bóng sáng bằng nhau', 'All three are equally bright') }, { text: q('Bóng 1 sáng nhất', 'Lamp 1 is the brightest') }, { text: q('Bóng 2 và 3 sáng hơn bóng 1', 'Lamps 2 and 3 beat lamp 1') }],
        answer: 1,
        reveal: q('Bóng 1 sáng nhất. Cả dòng điện của pin phải đi qua bóng 1. Tới chỗ rẽ, dòng điện chia đôi nên bóng 2 và bóng 3 mỗi bóng chỉ có một nửa. Không có phần nào bị bóng 1 dùng mất cả.', 'Lamp 1 is the brightest. The whole current of the battery goes through it. At the junction the current splits in two, so lamps 2 and 3 get half each. Lamp 1 has not used any of it up.')
      },
      explore: {
        intro: q('Có hai trò, mỗi trò sáu câu. Con đoán trước rồi hình mới hiện kết quả. Lần đoán đầu của mỗi câu mới được tính.', 'There are two games with six questions each. Guess first, then the picture shows the result. Only your first guess counts.'),
        widget: 'p9-series-parallel/share-lab',
        tasks: [
          { id: 'p9sp-t1', auto: true, text: q('Trò “Bóng 1 thay đổi ra sao”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “What happens to lamp 1”. Get 4 questions right on the first guess.') },
          { id: 'p9sp-t2', auto: true, text: q('Trò “Chia vôn, chia ampe”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Sharing volts and amperes”. Get 4 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chia vôn, chia ampe', 'Sharing volts and amperes'), items: [
            { svg: figStairs(), alt: stairsAlt, text: q('Nối tiếp thì chung một dòng điện. Vì U = I · R nên điện trở lớn gấp đôi giữ số vôn gấp đôi.', 'In series the current is shared by all. Since U = I · R, twice the resistance takes twice the volts.') },
            { svg: figShare(), alt: shareAlt, text: q('Song song thì chung số vôn. Vì I = U / R nên điện trở lớn gấp đôi chỉ có một nửa dòng điện.', 'In parallel the volts are the same. Since I = U / R, twice the resistance carries only half the current.') },
            { svg: figLanes(), alt: lanesAlt, text: q('Mở thêm một làn, dù hẹp, thì tổng số xe qua vẫn tăng. Vì vậy cả đoạn song song cản ít hơn từng nhánh.', 'Open one more lane, even a narrow one, and more cars get through. So parallel branches resist less than any one branch.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('“Thêm nhánh thì các nhánh cũ bị bớt điện.” Không, nếu pin giữ đúng số vôn. Pin chỉ cấp thêm dòng điện cho nhánh mới.', '“A new branch takes current from the old ones.” Not if the battery keeps its voltage. It just supplies extra current for the new branch.') },
          { type: 'check', question: mc('p9sp-c1', 'explain', q('Hai điện trở nối tiếp vào pin 12 V. R₁ lớn gấp ba lần R₂. Vôn kế mắc vào hai đầu R₁ chỉ bao nhiêu?', 'Two resistors are in series on a 12 V battery. R₁ is three times R₂. What does a voltmeter across R₁ read?'), [
            [q('4 V', '4 V'), q('Con đã chia 12 cho 3. Con đếm lại xem hai điện trở gộp thành mấy phần bằng nhau.', 'You divided 12 by 3. Count again how many equal parts the two resistors make together.')],
            [q('12 V', '12 V'), q('Nếu R₁ giữ hết 12 V thì còn gì cho R₂?', 'If R₁ took all 12 V, what would be left for R₂?')],
            [q('9 V', '9 V'), q('R₁ chiếm ba trong bốn phần điện trở.', 'R₁ makes up three of the four parts of the resistance.')],
            [q('6 V', '6 V'), q('Chia đều như vậy khi hai điện trở bằng nhau.', 'An even share needs two equal resistors.')]
          ], 2, q('R₂ là 1 phần, R₁ là 3 phần, cả đoạn là 4 phần. Mỗi phần giữ 12 : 4 = 3 V, nên R₁ có 9 V, R₂ có 3 V.', 'R₂ is 1 part and R₁ is 3 parts, 4 parts in all. Each part takes 12 : 4 = 3 V, so R₁ has 9 V and R₂ has 3 V.')) },
          { type: 'chain', title: q('Mạch có cả hai kiểu', 'Circuits with both kinds'), items: [
            { svg: figCluster(), alt: clusterAlt, text: q('Tìm cụm chỉ có một kiểu mắc trước. R₂ và R₃ có chung hai đầu nên chúng song song.', 'First find a group with only one kind of wiring. R₂ and R₃ share both ends, so they are in parallel.') },
            { svg: figShrink(), alt: q('Cụm R₂, R₃ gộp thành 2 Ω, nối tiếp với R₁ = 2 Ω. Cả mạch là 4 Ω, dòng điện 1,5 A.', 'The group R₂, R₃ becomes 2 Ω, in series with R₁ = 2 Ω. The whole circuit is 4 Ω and the current 1.5 A.'), text: q('Cụm 6 Ω và 3 Ω gộp thành 2 Ω. Cộng thêm R₁ thì được 4 Ω, rồi tính dòng điện mạch chính.', 'The 6 Ω and 3 Ω group becomes 2 Ω. Add R₁ to get 4 Ω, then work out the main current.') },
            { svg: figBack(), alt: q('R₁ có 1,5 A và 3 V. Hai nhánh cùng có 3 V, dòng điện là 0,5 A và 1 A.', 'R₁ has 1.5 A and 3 V. Both branches have 3 V, with currents of 0.5 A and 1 A.'), text: q('Giờ đi ngược lại. R₁ giữ 3 V, cụm còn 3 V. Hai nhánh cùng nhận 3 V này, rồi tính ampe từng nhánh.', 'Now go back. R₁ takes 3 V, which leaves 3 V for the group. Both branches get this 3 V; find each current.') }
          ] },
          { type: 'check', question: mc('p9sp-c2', 'explain', q('Muốn tính điện trở cả mạch trong hình, con gộp những điện trở nào trước?', 'You want the resistance of the whole circuit in the picture. Which resistors do you join first?'), [
            [q('R₁ với R₂', 'R₁ with R₂'), q('Giữa chúng không có chỗ rẽ nên dòng điện như nhau.', 'There is no junction between them, so they carry the same current.')],
            [q('R₂ với R₃', 'R₂ with R₃'), q('Con dò hai đầu của R₂. Có đầu nào không chạm vào R₃?', 'Trace both ends of R₂. Is there one that does not touch R₃?')],
            [q('R₁ với R₃', 'R₁ with R₃'), q('Chúng chung một đầu ở chỗ rẽ bên trái. Đầu kia thì sao?', 'They share one end at the left junction. What about the other end?')],
            [q('Cả ba cùng lúc', 'All three at once'), q('Công thức gộp một lần chỉ dùng khi cả ba mắc cùng một kiểu.', 'Joining them in one go works only when all three are wired the same way.')]
          ], 0, q('R₁ và R₂ nằm liền nhau trên một nhánh nên cộng lại. Sau đó nhánh ấy mới song song với R₃.', 'R₁ and R₂ sit in a row on one branch, so add them. Only then is that branch in parallel with R₃.'),
          { svg: figPick(), alt: q('Pin nuôi hai nhánh. Nhánh trên có R₁ rồi tới R₂, nhánh dưới chỉ có R₃.', 'A battery feeds two branches. The upper one has R₁ and then R₂, the lower one only R₃.') }) },
          { type: 'chain', title: q('Chọn cách mắc', 'Choosing the wiring'), items: [
            { svg: figBurn(), alt: burnAlt, text: q('Nối tiếp mà đứt một bóng thì cả mạch hở. Song song thì nhánh còn lại vẫn kín, bóng ấy sáng như cũ.', 'In series, one broken lamp opens the whole circuit. In parallel, the other branch stays closed and shines as before.') },
            { svg: figChoose(), alt: q('Bên trái, ba bóng 1,5 V nối tiếp vào 4,5 V. Bên phải, hai bóng 1,5 V song song vào pin 1,5 V.', 'Left: three 1.5 V lamps in series on 4.5 V. Right: two 1.5 V lamps in parallel on a 1.5 V battery.'), text: q('Pin nhiều vôn hơn bóng cần thì mắc nối tiếp để chia bớt. Pin vừa đủ vôn thì mắc song song.', 'If the battery has more volts than a lamp needs, share them in series. If it has just enough, use parallel.') },
            { svg: figLead(), alt: q('Ổ nối dài có hai máy, một máy 2 A và một máy 3 A. Dây chung mang 5 A.', 'An extension lead with two devices, one 2 A and one 3 A. The shared cable carries 5 A.'), text: q('Các máy trên ổ nối dài mắc song song. Dây chung mang tổng dòng điện, quá mức thì nóng và có thể cháy.', 'Devices on an extension lead are in parallel. The shared cable carries the total; too much makes it hot and can start a fire.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('“Dòng điện chỉ đi đường dễ nhất.” Không, nhánh nào cũng có dòng điện. Nhánh cản nhiều chỉ có dòng yếu hơn.', '“Current only takes the easiest path.” No, every branch has a current. A branch that resists more just has a weaker one.') },
          { type: 'callout', kind: 'model', text: q('Ở đây ta coi pin giữ nguyên số vôn và điện trở không đổi. Pin thật mà cấp dòng điện lớn thì số vôn giảm một chút.', 'Here the battery keeps its voltage and resistances stay constant. A real battery loses a little voltage when it supplies a large current.') },
          { type: 'callout', kind: 'warning', text: q('Con chỉ lắp mạch với pin nhỏ, không nối thẳng hai cực pin. Không mở ổ cắm hay đồ điện trong nhà. Ổ nối dài nóng thì báo người lớn.', 'Build circuits only with small batteries and never join the two ends directly. Never open sockets or appliances. Tell an adult if an extension lead is hot.') }
        ]
      },
      summary: {
        figure: { svg: figMap(), alt: q('Nối tiếp chung dòng điện, điện trở lớn giữ nhiều vôn. Song song chung số vôn, điện trở nhỏ có nhiều ampe. Mạch có cả hai kiểu thì gộp dần từng cụm.', 'Series: same current, the larger resistor takes more volts. Parallel: same volts, the smaller resistor carries more amperes. Both kinds: join group by group.'), caption: q('Nhìn xem chung cái gì trước, rồi mới tính.', 'First see what is shared, then calculate.') },
        keyPoints: [
          { svg: figStairs(), alt: stairsAlt, text: q('Nối tiếp chung dòng điện, điện trở lớn giữ nhiều vôn hơn.', 'Series: same current, the larger resistor takes more volts.') },
          { svg: figShare(), alt: shareAlt, text: q('Song song chung số vôn, điện trở nhỏ có dòng mạnh hơn.', 'Parallel: same volts, the smaller resistor carries more current.') },
          { svg: figLanes(), alt: lanesAlt, text: q('Thêm nhánh song song thì cả đoạn cản ít đi.', 'One more parallel branch lowers the total resistance.') },
          { svg: figCluster(), alt: clusterAlt, text: q('Mạch hỗn hợp thì gộp từng cụm, rồi đi ngược lại.', 'Mixed circuit: join group by group, then work back.') },
          { svg: figBurn(), alt: burnAlt, text: q('Cần chạy riêng từng máy thì mắc song song.', 'Use parallel when each device must run on its own.') }
        ],
        links: [
          { lesson: 'p9-ohm', note: q('Bài định luật Ohm cho con I = U / R và cách tìm Rtđ của hai điện trở. Ở đây con dùng chúng nhiều lần cho cả mạch.', 'The Ohm’s law lesson gave you I = U / R and Req for two resistors. Here you use them several times across a whole circuit.') },
          { lesson: 'p8-meters', note: q('Vôn kế và ampe kế cho con vài con số. Từ đó con tìm ra điện trở chưa biết.', 'A voltmeter and an ammeter give you a few numbers. From them you find an unknown resistance.') },
          { lesson: 'p9-electric-power', note: q('Biết số vôn và số ampe của từng máy rồi, con nhân lại để có công suất.', 'Once you know the volts and amperes of each device, multiply them to get its power.') }
        ]
      },
      practice: {
        questions: [
          mc('p9sp-p1', 'find-error', q('Hai điện trở 8 Ω và 24 Ω mắc song song. Lan tính ra cả đoạn là 16 Ω. Không cần tính lại, nhờ đâu con biết Lan sai?', 'An 8 Ω and a 24 Ω resistor are in parallel. Lan gets 16 Ω for the two together. Without calculating again, how do you know this is wrong?'), [
            [q('Có hai vật cản nên phải lớn hơn 24 Ω', 'Two obstacles must give more than 24 Ω'), q('Hai vật cản này nằm trên hai đường khác nhau. Dòng điện có phải qua cả hai không?', 'These two are on different paths. Must the current go through both?')],
            [q('Phải cộng hai số lại thành 32 Ω', 'The two must add up to 32 Ω'), q('Cộng như thế khi dòng điện đi qua lần lượt từng điện trở.', 'You add like that when the current goes through one after the other.')],
            [q('Phải gần 24 Ω hơn vì số đó lớn hơn', 'It must be nearer 24 Ω, the larger one'), q('Nhánh nào cho nhiều dòng điện đi qua hơn, 8 Ω hay 24 Ω?', 'Which branch lets more current through, 8 Ω or 24 Ω?')],
            [q('Riêng nhánh 8 Ω đã cản ít hơn 16 Ω', 'The 8 Ω branch alone is below 16 Ω'), q('Thêm một nhánh nữa thì chỉ có dễ đi hơn.', 'Another branch can only make it easier to get through.')]
          ], 3, q('Lan lấy trung bình cộng. Tính đúng thì 1/8 + 1/24 = 4/24 = 1/6, nên Rtđ = 6 Ω, nhỏ hơn cả hai nhánh.', 'Lan took the average. Correctly, 1/8 + 1/24 = 4/24 = 1/6, so Req = 6 Ω, below both branches.')),
          { id: 'p9sp-p2', type: 'numeric', kind: 'compute',
            figure: { svg: figVolt(), alt: q('Điện trở 20 Ω và R₂ nối tiếp vào pin 9 V. Vôn kế mắc song song với điện trở 20 Ω, chỉ 4 V.', 'A 20 Ω resistor and R₂ in series on a 9 V battery. A voltmeter across the 20 Ω resistor reads 4 V.') },
            prompt: q('Điện trở 20 Ω nối tiếp với R₂ chưa biết, mắc vào pin 9 V. Vôn kế ở hai đầu điện trở 20 Ω chỉ 4 V. R₂ bằng bao nhiêu ôm?', 'A 20 Ω resistor is in series with an unknown R₂ on a 9 V battery. The voltmeter across the 20 Ω resistor reads 4 V. What is R₂ in ohms?'),
            answer: 25, unit: q('Ω', 'Ω'),
            commonErrors: [
              { value: 45, feedback: q('Đây là điện trở của cả đoạn. Con còn phải bớt phần đã biết.', 'This is the resistance of the whole circuit. Take away the part you know.') },
              { value: 16, feedback: q('R₂ giữ nhiều vôn hơn điện trở kia. Vậy nó phải lớn hơn hay nhỏ hơn?', 'R₂ takes more volts than the other one. So must it be larger or smaller?') }
            ],
            wrongFeedback: q('Con tìm dòng điện từ điện trở đã biết trước. Dòng điện ấy cũng đi qua R₂.', 'First find the current from the resistor you know. The same current goes through R₂.'),
            explain: q('I = 4 : 20 = 0,2 A. R₂ giữ 9 − 4 = 5 V, nên R₂ = 5 : 0,2 = 25 Ω.', 'I = 4 : 20 = 0.2 A. R₂ takes 9 − 4 = 5 V, so R₂ = 5 : 0.2 = 25 Ω.') },
          { id: 'p9sp-p3', type: 'numeric', kind: 'connect',
            figure: { svg: figAmp(), alt: q('Pin 12 V nuôi hai nhánh song song, một nhánh 30 Ω, một nhánh ghi dấu hỏi. Ampe kế trên mạch chính chỉ 1,2 A.', 'A 12 V battery feeds two parallel branches, one of 30 Ω and one with a question mark. The ammeter in the main wire reads 1.2 A.') },
            prompt: q('Ở bài đo điện, con biết ampe kế đo dòng điện qua chỗ nó đứng. Ampe kế này đứng ở mạch chính, chỉ 1,2 A. Pin 12 V, một nhánh là 30 Ω. Nhánh kia bao nhiêu ôm?', 'From the lesson on meters, an ammeter reads the current where it stands. This one is in the main wire and reads 1.2 A. The battery is 12 V, one branch is 30 Ω. What is the other branch in ohms?'),
            answer: 15, unit: q('Ω', 'Ω'),
            commonErrors: [{ value: 10, feedback: q('Con lấy cả dòng điện mạch chính để tính. Số đó gồm dòng điện của hai nhánh.', 'You used the whole main current. It is the sum of two branches.') }],
            wrongFeedback: q('Con tìm dòng điện của nhánh đã biết, xem mạch chính còn lại bao nhiêu ampe cho nhánh kia.', 'Find the current of the branch you know, then see how many amperes are left for the other one.'),
            explain: q('Nhánh 30 Ω có 12 : 30 = 0,4 A. Nhánh kia còn 1,2 − 0,4 = 0,8 A, nên điện trở là 12 : 0,8 = 15 Ω.', 'The 30 Ω branch carries 12 : 30 = 0.4 A. The other one has 1.2 − 0.4 = 0.8 A, so its resistance is 12 : 0.8 = 15 Ω.') },
          mc('p9sp-p4', 'what-if', q('Nhà mô hình có ba bóng giống nhau mắc như hình, pin giữ nguyên số vôn. Bóng 3 bị cháy. Bóng 1 và bóng 2 thay đổi thế nào?', 'The model house has three identical lamps wired as shown, and the battery keeps its voltage. Lamp 3 burns out. What happens to lamps 1 and 2?'), [
            [q('Hai bóng sáng như cũ', 'Both stay as they were'), q('Điều này đúng khi mỗi bóng nối thẳng với pin. Bóng 2 có nối thẳng với pin không?', 'That holds when each lamp is joined straight to the battery. Is lamp 2?')],
            [q('Bóng 1 tối đi, bóng 2 sáng hơn', 'Lamp 1 dims, lamp 2 gets brighter'), q('Mất một đường đi thì cả mạch cản nhiều hơn, và số vôn chia lại.', 'With one path gone the circuit resists more, and the volts share out anew.')],
            [q('Cả hai bóng cùng sáng hơn', 'Both lamps get brighter'), q('Bớt một nhánh thì dòng điện từ pin mạnh lên hay yếu đi? Dòng này đi qua bóng 1.', 'With one branch less, is the current from the battery stronger or weaker? It all goes through lamp 1.')],
            [q('Bóng 1 như cũ, bóng 2 sáng hơn', 'Lamp 1 stays, lamp 2 gets brighter'), q('Bóng 1 chỉ như cũ nếu dòng điện từ pin không đổi. Con so điện trở cả mạch trước và sau.', 'Lamp 1 stays the same only if the battery current does. Compare the total resistance before and after.')]
          ], 1, q('Lúc đầu cụm bóng 2 và 3 chỉ cản bằng nửa bóng, nên bóng 1 giữ 2/3 số vôn, bóng 2 giữ 1/3. Bóng 3 cháy thì hai bóng còn lại nối tiếp, mỗi bóng giữ 1/2.', 'At first lamps 2 and 3 together resist like half a lamp, so lamp 1 takes 2/3 of the volts and lamp 2 takes 1/3. Once lamp 3 is gone, the other two are in series and take 1/2 each.'),
          { svg: mixedLamps('out'), alt: q('Bóng 1 trên mạch chính, bóng 2 và bóng 3 ở hai nhánh. Bóng 3 bị cháy, vẽ nét đứt.', 'Lamp 1 in the main wire, lamps 2 and 3 in two branches. Lamp 3 is burnt, drawn with a dashed ring.') }),
          { id: 'p9sp-p5', type: 'order', kind: 'explain',
            figure: { svg: figFour(), alt: q('Bốn mạch từ các điện trở giống nhau. A: một điện trở rồi tới hai điện trở song song. B: hai điện trở song song. C: hai điện trở nối tiếp. D: nhánh trên hai điện trở, nhánh dưới một.', 'Four circuits from identical resistors. A: one resistor, then two in parallel. B: two in parallel. C: two in series. D: two in the upper branch, one in the lower.') },
            prompt: q('Mọi điện trở trong hình đều bằng nhau. Con lần lượt nối từng mạch vào cùng một pin. Xếp các mạch theo dòng điện từ pin, từ yếu đến mạnh.', 'All resistors in the picture are equal. You connect each circuit in turn to the same battery. Put the circuits in order of battery current, weakest first.'),
            items: [{ text: q('Mạch C', 'Circuit C') }, { text: q('Mạch A', 'Circuit A') }, { text: q('Mạch D', 'Circuit D') }, { text: q('Mạch B', 'Circuit B') }],
            wrongFeedback: q('Đừng đếm số điện trở. Con xem dòng điện có bao nhiêu đường đi và trên mỗi đường bị cản mấy lần.', 'Do not count resistors. See how many paths there are and how often each path is held back.'),
            explain: q('Gọi mỗi điện trở là R. Mạch C là 2R, mạch A là R + R/2 = 1,5R, mạch D là 2R song song với R, tức 2R/3, mạch B là R/2. Cản càng ít thì dòng điện càng mạnh.', 'Call each resistor R. C is 2R, A is R + R/2 = 1.5R, D is 2R in parallel with R, which is 2R/3, and B is R/2. The less resistance, the stronger the current.') },
          { id: 'p9sp-p6', type: 'numeric', kind: 'compute',
            figure: { svg: card(mixedRes('6 Ω', '20 Ω', '5 Ω', '15 V'), 250), alt: q('R₁ = 6 Ω trên mạch chính, rồi tới R₂ = 20 Ω và R₃ = 5 Ω mắc song song. Nguồn 15 V.', 'R₁ = 6 Ω in the main wire, then R₂ = 20 Ω and R₃ = 5 Ω in parallel. The supply is 15 V.') },
            prompt: q('R₁ = 6 Ω nối tiếp với cụm R₂ = 20 Ω song song R₃ = 5 Ω. Nguồn điện 15 V. Dòng điện qua R₂ là bao nhiêu ampe?', 'R₁ = 6 Ω is in series with a group: R₂ = 20 Ω in parallel with R₃ = 5 Ω. The supply is 15 V. What is the current through R₂ in amperes?'),
            answer: 0.3, tolerance: 0.001, unit: q('A', 'A'),
            commonErrors: [
              { value: 1.5, feedback: q('Đây là dòng điện mạch chính. Tới chỗ rẽ nó còn chia ra.', 'This is the main current. It still splits at the junction.') },
              { value: 0.75, feedback: q('Con đã cho R₂ nhận cả 15 V. R₁ cũng giữ một phần.', 'You gave R₂ all 15 V. R₁ takes some of it too.') },
              { value: 1.2, feedback: q('Đây là dòng điện của nhánh kia. Điện trở lớn hơn thì dòng mạnh hơn hay yếu hơn?', 'This is the other branch. Does a larger resistor carry more or less current?') }
            ],
            wrongFeedback: q('Con làm từng bước: gộp cụm song song, tìm dòng điện mạch chính, tìm số vôn của cụm, rồi mới tới R₂.', 'Go step by step: join the parallel group, find the main current, find the volts of the group, and only then R₂.'),
            explain: q('Cụm: 1/20 + 1/5 = 1/4, nên bằng 4 Ω. Cả mạch 6 + 4 = 10 Ω, I = 15 : 10 = 1,5 A. Cụm có 1,5 · 4 = 6 V, nên qua R₂ có 6 : 20 = 0,3 A.', 'Group: 1/20 + 1/5 = 1/4, so 4 Ω. Whole circuit 6 + 4 = 10 Ω, I = 15 : 10 = 1.5 A. The group has 1.5 · 4 = 6 V, so R₂ carries 6 : 20 = 0.3 A.') }
        ]
      },
      apply: {
        intro: q('Con chọn cách mắc cho đúng việc và kiểm tra xem có an toàn không. Các con số là giả sử.', 'Choose a wiring that does the job and check that it is safe. The numbers are made up.'),
        questions: [
          mc('p9sp-a1', 'real-world', q('Ổ nối dài chịu được tối đa 10 A, đang cắm nồi cơm 3,5 A. Nhà con muốn cắm thêm máy để dùng cùng lúc. Cách nào không quá mức của ổ?', 'An extension lead can take 10 A at most and already feeds a 3.5 A rice cooker. Your family wants to run more devices at the same time. Which choice stays within the limit?'), [
            [q('Thêm ấm đun nước', 'Add the kettle'), q('Riêng ấm thì dưới mức. Con đã tính máy đang cắm sẵn chưa?', 'The kettle alone is below the limit. Did you count the one already plugged in?')],
            [q('Thêm lò vi sóng và máy xay', 'Add the microwave and the blender'), q('Con cộng cả ba máy rồi so lại với mức của ổ.', 'Add up all three devices and compare with the limit.')],
            [q('Thêm lò vi sóng và quạt', 'Add the microwave and the fan'), q('Con đã cộng cả nồi cơm đang cắm.', 'You counted the rice cooker too.')],
            [q('Thêm ấm và lò vi sóng', 'Add the kettle and the microwave'), q('Từng máy đều dưới mức, nhưng dây chung mang dòng điện của máy nào?', 'Each one is below the limit, but whose current does the shared cable carry?')]
          ], 2, q('3,5 + 5,5 + 0,4 = 9,4 A, chưa tới 10 A. Ba cách kia là 11,5 A, 10,5 A và 17 A. Ấm và lò vi sóng dùng dòng điện lớn, tốt nhất cắm thẳng vào ổ tường.', '3.5 + 5.5 + 0.4 = 9.4 A, under 10 A. The other three make 11.5 A, 10.5 A and 17 A. A kettle or a microwave draws a large current, so a wall socket is best for them.'),
          { svg: figKitchen(), alt: q('Ổ nối dài tối đa 10 A, đang cắm nồi cơm 3,5 A. Các máy khác: ấm 8 A, lò vi sóng 5,5 A, máy xay 1,5 A, quạt 0,4 A.', 'Extension lead, 10 A at most, with a 3.5 A rice cooker. Other devices: kettle 8 A, microwave 5.5 A, blender 1.5 A, fan 0.4 A.') }),
          mc('p9sp-a2', 'real-world', q('Con làm đèn ngủ hai mức bằng pin, một bóng, một điện trở và một công tắc. Đóng công tắc thì đèn sáng rõ, mở ra thì đèn vẫn sáng nhưng dịu. Con mắc thế nào?', 'You build a two-level night light from a battery, a lamp, a resistor and a switch. Closed switch: bright. Open switch: still on, but soft. How do you wire it?'), [
            [q('Điện trở nối tiếp bóng, công tắc song song với điện trở', 'Resistor in series with the lamp, switch across the resistor'), q('Công tắc đóng thì dòng điện đi vòng qua điện trở.', 'With the switch closed, the current goes round the resistor.')],
            [q('Điện trở nối tiếp bóng, công tắc nối tiếp cả hai', 'Resistor in series with the lamp, switch in series with both'), q('Con thử mở công tắc. Mạch còn kín không?', 'Try opening the switch. Is the circuit still closed?')],
            [q('Điện trở nối tiếp bóng, công tắc song song với bóng', 'Resistor in series with the lamp, switch across the lamp'), q('Khi đóng công tắc, dòng điện đi qua bóng hay đi đường tắt?', 'With the switch closed, does the current take the lamp or the shortcut?')],
            [q('Điện trở song song bóng, công tắc nối tiếp với điện trở', 'Resistor across the lamp, switch in series with the resistor'), q('Bóng nối thẳng với pin. Đóng hay mở, số vôn của bóng có đổi không?', 'The lamp is joined straight to the battery. Do its volts change with the switch?')]
          ], 0, q('Mở công tắc, điện trở giữ bớt vôn nên đèn dịu. Đóng công tắc, dòng điện đi qua công tắc thay vì điện trở, bóng nhận đủ số vôn của pin.', 'With the switch open, the resistor takes some of the volts, so the light is soft. Closed, the current uses the switch instead of the resistor and the lamp gets all the volts.'),
          { svg: figParts(), alt: q('Bốn bộ phận để rời: pin, bóng đèn, điện trở, công tắc.', 'Four loose parts: battery, lamp, resistor, switch.') }),
          { id: 'p9sp-a3', type: 'open', kind: 'real-world',
            prompt: q('Con có sáu bóng đèn 3 V giống nhau và một bộ pin 6 V để trang trí góc học tập. Con mắc thế nào để bóng nào cũng sáng bình thường, và một bóng cháy thì không tắt hết? Con giải thích.', 'You have six identical 3 V lamps and a 6 V battery pack to decorate your desk. How do you wire them so that every lamp shines normally and one burnt lamp does not put them all out? Explain.'),
            points: [
              q('Mỗi dãy có hai bóng nối tiếp để chia 6 V thành 3 V cho mỗi bóng', 'Two lamps in series per string, so the 6 V is shared as 3 V each'),
              q('Ba dãy như vậy mắc song song vào pin, dãy nào cũng nhận đủ 6 V', 'Three such strings in parallel on the battery, each getting the full 6 V'),
              q('Một bóng cháy thì chỉ dãy đó tắt, hai dãy kia sáng như cũ', 'If one lamp burns out, only its string goes dark; the other two shine as before')
            ],
            model: q('Con nối tiếp hai bóng thành một dãy, mỗi bóng nhận 3 V. Con làm ba dãy rồi mắc song song vào pin 6 V. Một bóng cháy thì dãy của nó hở nên hai bóng tắt. Hai dãy kia vẫn nhận 6 V nên bốn bóng còn lại sáng như cũ.', 'I put two lamps in series as one string, so each gets 3 V. I make three strings and connect them in parallel to the 6 V pack. If a lamp burns out, its string is open and two lamps go dark. The other strings still get 6 V, so four lamps shine as before.'),
            explain: q('Sáu bóng nối tiếp thì mỗi bóng chỉ có 1 V. Sáu bóng song song thì mỗi bóng chịu 6 V và dễ cháy. Phải kết hợp cả hai cách.', 'Six in series would get only 1 V each. Six in parallel would get 6 V each and soon burn out. You need both ways together.') }
        ],
        mission: q('Con tìm một món đồ chạy pin có từ hai đèn trở lên, như đồ chơi hay dây đèn pin. Con bật tắt, nhìn xem đèn nào sáng cùng nhau rồi vẽ mạch con đoán. Con chỉ bấm công tắc, không tháo đồ, không chọn đồ cắm điện.', 'Find something battery-powered with two or more lights, such as a toy or a battery light string. Switch it on and off, see which lights go together, and draw the circuit you think is inside. Only use the switch: do not take it apart, and do not pick anything that plugs into the wall.')
      },
      review: {
        cards: [
          { id: 'p9sp-r1', front: q('Trong đoạn mạch nối tiếp, điện trở nào giữ nhiều vôn hơn?', 'In a series circuit, which resistor takes more volts?'), back: q('Điện trở lớn hơn, vì dòng điện như nhau và U = I · R.', 'The larger one, because the current is the same and U = I · R.') },
          { id: 'p9sp-r2', front: q('Trong đoạn mạch song song, nhánh nào có dòng điện mạnh hơn?', 'In a parallel circuit, which branch carries more current?'), back: q('Nhánh có điện trở nhỏ hơn, vì số vôn như nhau và I = U / R.', 'The one with less resistance, because the volts are the same and I = U / R.') },
          { id: 'p9sp-r3', front: q('Kiểm nhanh Rtđ của đoạn mạch song song bằng cách nào?', 'How do you quickly check Req of a parallel circuit?'), back: q('Rtđ phải nhỏ hơn điện trở nhỏ nhất trong các nhánh.', 'Req must be smaller than the smallest branch resistance.') },
          { id: 'p9sp-r4', front: q('Các bước tính một mạch hỗn hợp?', 'What are the steps for a mixed circuit?'), back: q('Gộp từng cụm tới khi còn một điện trở, tính I mạch chính, rồi đi ngược lại tìm U và I từng phần.', 'Join group by group until one resistor is left, find the main I, then work back to U and I of each part.') },
          { id: 'p9sp-r5', front: q('Vì sao không cắm quá nhiều máy vào một ổ nối dài?', 'Why not plug too many devices into one extension lead?'), back: q('Các máy mắc song song nên dây chung mang tổng dòng điện. Quá mức cho phép thì dây nóng, có thể cháy.', 'They are in parallel, so the shared cable carries the total current. Above the limit it gets hot and can catch fire.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
