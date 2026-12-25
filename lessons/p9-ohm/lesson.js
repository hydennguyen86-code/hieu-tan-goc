/* p9-ohm. Every circuit, meter reading and coil of wire is made up ("giả sử") and worked out again in the test.
 * Sources (read 2026-12-25):
 * - Resistivity at 20 °C (silver 1.59, copper 1.68, iron 9.71, nichrome 100, all x 10⁻⁸ Ωm; aluminium 2.65): HyperPhysics, Georgia State University,
 *   "Resistivity and Temperature Coefficient at 20 C", https://hyperphysics.gsu.edu/hbase/Tables/rstiv.html . Aluminium 2.82: BYU Cleanroom, "Resistivities for common metals",
 *   https://cleanroom.byu.edu/resistivities . The lesson rounds to copper 1.7, aluminium 2.8, iron 10, nichrome 100; no answer depends on the rounding.
 * - A hot lamp filament has a much larger resistance than a cold one: Electronics Notes, "Resistance of a Filament Lamp: why is it Non-Ohmic",
 *   https://www.electronics-notes.com/articles/basic_concepts/resistance/why-is-filament-incandescent-lamp-nonohmic.php
 * - A metal object across the two posts of a 9 V battery is a short circuit and can start a fire; cover the posts with tape: Idaho Department of Insurance (State Fire Marshal),
 *   "9-Volt Battery Safety", https://doi.idaho.gov/psa/9-volt-battery-safety/
 * All figures are drawn for this lesson. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing kit ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534', BROWN = '#92400e';
  function lab(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function dec(x, y, s, fill, anchor, size) { return lab(x, y, s, s.replace(/,/g, '.'), fill, anchor, size); }
  function num(x, y, s) { return s.indexOf(',') > 0 ? dec(x, y, s) : same(x, y, s); }
  function box(x, y, w, h, fill, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (fill || '#ffffff') + '" stroke="' + (line || '#94a3b8') + '" stroke-width="2"/>'; }
  function wire(d, w) { return '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="' + (w || 4) + '"/>'; }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + LINE + '"/>'; }
  /** battery on a horizontal wire: long thin plate and short thick plate, 12 apart */
  function battery(x, y) { return wire('M' + (x - 6) + ',' + (y - 17) + ' V' + (y + 17)) + wire('M' + (x + 6) + ',' + (y - 9) + ' V' + (y + 9), 8); }
  /** resistor lying on a wire, its value written inside */
  function res(cx, y, w, s) { return '<rect class="res" x="' + (cx - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="40" fill="#fed7aa" stroke="' + BROWN + '" stroke-width="3"/>' + same(cx, y + 8, s); }

  function figHook() {
    function strip(L, E, y, on) {
      var s = '';
      for (var i = 0; i < 4; i++) {
        var x = L + 52 + 25 * i;
        if (on) s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#fef08a"/>';
        s += '<circle class="' + (on ? 'lit' : 'dark') + '" cx="' + x + '" cy="' + y + '" r="8" fill="' + (on ? '#facc15' : '#cbd5e1') + '" stroke="' + (on ? '#a16207' : '#64748b') + '" stroke-width="3"/>';
      }
      return (on ? wire('M' + L + ',' + y + ' H' + E) : wire('M' + L + ',' + y + ' H' + (L + 12) + ' L' + (L + 28) + ',' + (y - 14) + ' M' + (L + 32) + ',' + y + ' H' + E)) + s;
    }
    function side(x, vi, en, two) {
      var L = x + 20, E = x + 166, M = x + 93;
      return box(x, 10, 186, 226) + lab(M, 38, vi, en, BLUE) + wire('M' + (M - 6) + ',206 H' + L + ' V88 M' + E + ',88 V206 H' + (M + 6)) + strip(L, E, 88, true) + strip(L, E, 146, two) + battery(M, 206) +
        (two ? same(M, 182, '?', RED, 'middle', 25) : '');
    }
    return card(side(9, 'Bật một dải', 'One strip on', false) + side(205, 'Bật cả hai', 'Both on', true), 246);
  }
  function figCompare() {
    function row(y, r, i, w) {
      return same(48, y + 8, '12 V', BLUE) + wire('M84,' + y + ' H128') + res(174, y, 92, r) + wire('M220,' + y + ' H238') + '<path class="flow" d="M240,' + (y - w / 2) + ' H280 V' + (y - w / 2 - 7) + ' L302,' + y + ' L280,' + (y + w / 2 + 7) + ' V' + (y + w / 2) + ' H240 Z" fill="' + RED + '"/>' + dec(350, y + 8, i, RED);
    }
    return card(row(48, '24 Ω', '0,5 A', 15) + row(130, '60 Ω', '0,2 A', 6), 180);
  }
  /** I (A) against U (V): origin (80, 200), 18 px a volt, 250 px an ampere */
  function gx(u) { return 80 + 18 * u; }
  function gy(i) { return 200 - 250 * i; }
  function axes() { return wire('M80,16 V200 H388', 3) + same(94, 34, 'I (A)', INK, 'start') + same(354, 230, 'U (V)', INK); }
  function guide(u, i) { return '<path d="M80,' + gy(i) + ' H' + gx(u) + ' V200" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/>'; }
  function point(u, i, c) { return '<circle class="point" data-u="' + u + '" data-i="' + i + '" cx="' + gx(u) + '" cy="' + gy(i) + '" r="7" fill="' + c + '"/>'; }
  function figGraph() {
    var s = axes();
    [[4, 0.2], [8, 0.4], [12, 0.6]].forEach(function (p) { s += guide(p[0], p[1]) + dec(68, gy(p[1]) + 8, String(p[1]).replace('.', ','), INK, 'end') + same(gx(p[0]), 230, String(p[0])); });
    return card(s + '<path class="line" d="M80,200 L' + gx(13.2) + ',' + gy(0.66) + '" stroke="' + RED + '" stroke-width="4"/>' + point(4, 0.2, RED) + point(8, 0.4, RED) + point(12, 0.6, RED), 242);
  }
  function figTwoLines() {
    return card(axes() + guide(6, 0.6) + guide(6, 0.2) + dec(68, gy(0.6) + 8, '0,6', INK, 'end') + dec(68, gy(0.2) + 8, '0,2', INK, 'end') + same(gx(6), 230, '6') +
      '<path class="line" d="M80,200 L' + gx(7) + ',' + gy(0.7) + '" stroke="' + RED + '" stroke-width="4"/><path class="line" d="M80,200 L' + gx(13) + ',' + gy(13 / 30).toFixed(2) + '" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="14 6"/>' +
      point(6, 0.6, RED) + point(6, 0.2, BLUE) + same(230, 34, 'A', RED, 'middle', 25) + same(338, 98, 'B', BLUE, 'middle', 25), 242);
  }
  function figLaw() {
    return card(box(100, 12, 200, 54, '#dbeafe', BLUE) + same(200, 48, 'I = U / R', BLUE, 'middle', 27) + dec(200, 104, '12 V : 24 Ω = 0,5 A', INK) + wire('M30,146 H370', 2) +
      same(110, 184, 'U = I · R', BROWN) + same(290, 184, 'R = U / I', GREEN), 204);
  }
  function figLength() {
    function w(y, len, r) { return '<rect class="len" x="24" y="' + y + '" width="' + len + '" height="16" rx="8" fill="#f59e0b" stroke="' + BROWN + '" stroke-width="2"/>' + same(350, y + 16, r); }
    return card(w(34, 130, '3 Ω') + w(94, 260, '6 Ω') + lab(24, 156, 'dài gấp đôi', 'twice as long', BROWN, 'start'), 192);
  }
  function figSection() {
    function w(y, r, o) {
      return '<rect x="60" y="' + (y - r) + '" width="210" height="' + 2 * r + '" fill="#f59e0b" stroke="' + BROWN + '" stroke-width="2"/><circle class="cut" cx="60" cy="' + y + '" r="' + r + '" fill="#fde68a" stroke="' + BROWN + '" stroke-width="2"/>' + same(340, y + 8, o);
    }
    return card(w(40, 14, '6 Ω') + w(106, 19.8, '3 Ω') + lab(40, 166, 'tiết diện gấp đôi', 'twice the area', BROWN, 'start'), 202);
  }
  function figRho() {
    function row(y, vi, en, rho) { return lab(20, y, vi, en, INK, 'start') + '<rect class="rho" data-rho="' + rho + '" x="140" y="' + (y - 18) + '" width="' + (1.7 * rho).toFixed(2) + '" height="20" fill="#f59e0b"/>' + (rho % 1 ? dec(330, y, String(rho).replace('.', ',')) : same(350, y, String(rho))); }
    return card(box(80, 12, 240, 50, '#fef3c7', BROWN) + same(200, 45, 'R = ρ · l / S', BROWN, 'middle', 26) + same(20, 98, 'ρ (10⁻⁸ Ωm)', INK, 'start', 22) + row(140, 'Đồng', 'Copper', 1.7) + row(194, 'Nhôm', 'Aluminium', 2.8) + row(248, 'Nicrom', 'Nichrome', 100), 284);
  }
  function meter(x, y, s) { var two = s.indexOf(',') > 0, h = two ? 31 : 21, w = two ? 44 : 38; return '<rect class="meter" x="' + (x - w) + '" y="' + (y - h) + '" width="' + 2 * w + '" height="' + 2 * h + '" rx="8" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + dec(x, two ? y - 1 : y + 8, s, RED); }
  function figOnePath() {
    return card(wire('M194,190 H40 V56 H360 V190 H206') + battery(200, 190) + res(102, 56, 76, '3 Ω') + res(298, 56, 76, '6 Ω') + meter(48, 126, '1 A') + meter(200, 56, '1 A') + meter(352, 126, '1 A') + same(200, 158, '9 V', BLUE), 222);
  }
  function figAdd() {
    return card(wire('M20,58 H380') + res(110, 58, 76, '3 Ω') + res(270, 58, 152, '6 Ω') + same(110, 110, '3 V', BLUE) + same(270, 110, '6 V', BLUE) +
      arrow(200, 122, 200, 150) + wire('M20,182 H380') + res(200, 182, 228, '9 Ω') + same(200, 232, '9 V', BLUE), 250);
  }
  function figTwoPaths() {
    return card(wire('M194,236 H34 V56 H356 V236 H206 M112,56 V136 H356') + dot(112, 56) + dot(356, 136) + battery(200, 236) + res(284, 56, 84, '12 Ω') + res(284, 136, 84, '20 Ω') + meter(178, 56, '0,5 A') + meter(178, 136, '0,3 A') + meter(56, 176, '0,8 A') + same(200, 206, '6 V', BLUE), 268);
  }
  function figSmaller() {
    function bar(y, vi, en, r, s, c, line) { return lab(18, y + 20, vi, en, line, 'start') + '<rect class="ohm" data-r="' + r + '" x="80" y="' + y + '" width="' + 11 * r + '" height="26" fill="' + c + '" stroke="' + line + '" stroke-width="2"/>' + dec(350, y + 20, s, line); }
    return card(bar(22, 'R₁', 'R₁', 12, '12 Ω', '#fed7aa', BROWN) + bar(74, 'R₂', 'R₂', 20, '20 Ω', '#fed7aa', BROWN) + bar(126, 'Rtđ', 'Req', 7.5, '7,5 Ω', '#93c5fd', BLUE) + same(200, 208, '6 V : 12 Ω + 6 V : 20 Ω', INK, 'middle', 22) + dec(200, 242, '= 0,8 A = 6 V : 7,5 Ω', INK, 'middle', 22), 278);
  }
  function figCoils() {
    function row(i, vi, en, rho, area) {
      var y = 100 + 54 * i;
      return '<circle class="cut" data-s="' + area + '" cx="36" cy="' + (y - 6) + '" r="' + (9 * Math.sqrt(area.replace(',', '.'))).toFixed(2) + '" fill="#fdba74" stroke="' + BROWN + '" stroke-width="2"/>' + lab(66, y, vi, en, INK, 'start') + num(196, y, rho) + num(330, y, area);
    }
    return card(same(196, 34, 'ρ (10⁻⁸ Ωm)', INK, 'middle', 21) + lab(330, 34, 'S (mm²)', 'Area (mm²)') + wire('M14,68 H386', 2) + row(0, 'Nhôm', 'Aluminium', '2,8', '2') + row(1, 'Đồng', 'Copper', '1,7', '1') + row(2, 'Sắt', 'Iron', '10', '4') + row(3, 'Đồng', 'Copper', '1,7', '0,5'), 300);
  }
  function figMap() {
    function row(y, vi, en, i, r) { return box(8, y, 384, 108) + lab(20, y + 30, vi, en, GREEN, 'start') + same(265, y + 32, i, INK, 'middle', 21) + lab(250, y + 74, r, r.replace('tđ', 'eq'), INK, 'middle', 22); }
    return card(box(110, 12, 180, 46, '#dbeafe', BLUE) + same(200, 43, 'I = U / R', BLUE) + arrow(200, 62, 200, 84) + box(90, 92, 220, 46, '#fef3c7', BROWN) + same(200, 123, 'R = ρ · l / S', BROWN) +
      arrow(200, 142, 200, 164) + row(172, 'Nối tiếp', 'Series', 'I = I₁ = I₂', 'Rtđ = R₁ + R₂') + row(288, 'Song song', 'Parallel', 'I = I₁ + I₂', '1/Rtđ = 1/R₁ + 1/R₂'), 404);
  }

  KL.registerLesson({
    id: 'p9-ohm',
    version: 2,
    minutes: 30,
    summary: q('Điện trở nào cũng cản dòng điện. Vậy mà mắc thêm một điện trở, có khi dòng điện lại mạnh lên. Vì sao?', 'Every resistor holds the current back. Yet adding one more can make the current stronger. Why?'),
    terms: [
      { vi: 'điện trở R', en: 'resistance R' },
      { vi: 'ôm (Ω)', en: 'ohm (Ω)' },
      { vi: 'định luật Ohm', en: 'Ohm\'s law' },
      { vi: 'điện trở suất ρ', en: 'resistivity ρ' },
      { vi: 'đoạn mạch nối tiếp', en: 'series circuit' },
      { vi: 'đoạn mạch song song', en: 'parallel circuit' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Điện trở, định luật Ohm', en: 'Resistance and Ohm’s law' }, url: 'https://www.youtube.com/watch?v=emlWHSSXv4o' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Đoạn mạch nối tiếp, song song', en: 'Series and parallel circuits' }, url: 'https://www.youtube.com/watch?v=SIZhgE2ONtY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định luật Ohm', en: 'Ohm’s law' }, url: 'https://www.youtube.com/watch?v=uf58k56ThxU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Định luật Ohm cơ bản (tiếng Anh)', 'Ohm\'s law explained (English)'), url: search('ohms law voltage current resistance explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Mạch nối tiếp và song song (tiếng Anh)', 'Series vs parallel resistors (English)'), url: search('series and parallel resistor circuits explained') }
    ],
    steps: {
      hook: {
        scenario: q('Đèn lều cắm trại có hai dải đèn giống nhau, mắc song song vào một bộ pin. Dải nào cũng cản dòng điện. Con đang bật một dải, rồi bật thêm dải thứ hai.', 'A camping lamp has two identical light strips in parallel on one battery pack. Each strip holds the current back. One strip is on, then you switch on the second.'),
        figure: { svg: figHook(), alt: q('Bên trái, pin nuôi một dải đèn, dải kia còn hở công tắc. Bên phải, cả hai dải cùng sáng, dòng điện từ pin ghi dấu hỏi.', 'On the left the battery feeds one strip and the other strip’s switch is open. On the right both strips are lit, with a question mark for the current from the battery.') },
        prompt: q('Con đoán dòng điện chạy ra từ pin thay đổi thế nào?', 'How do you think the current from the battery changes?'),
        options: [{ text: q('Mạnh lên', 'It gets stronger') }, { text: q('Yếu đi', 'It gets weaker') }, { text: q('Không đổi', 'It stays the same') }],
        answer: 0,
        reveal: q('Dòng điện mạnh lên. Dải thứ hai cũng cản dòng điện, nhưng nó nằm trên một đường đi riêng. Pin phải đẩy thêm một dòng nữa qua đường mới này, nên pin cũng mau hết hơn.',
          'The current gets stronger. The second strip holds the current back too, but it sits on a path of its own. The battery has to push an extra current along this new path, so it also runs down sooner.')
      },
      explore: {
        intro: q('Có hai trò, mỗi trò sáu câu. Con đoán trước rồi hình mới hiện kết quả. Lần đoán đầu của mỗi câu mới được tính.', 'There are two games with six questions each. Guess first, then the picture shows the result. Only your first guess counts.'),
        widget: 'p9-ohm/two-resistors',
        tasks: [
          { id: 'p9oh-t1', auto: true, text: q('Trò “Mạnh lên hay yếu đi”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Stronger or weaker”. Get 4 questions right on the first guess.') },
          { id: 'p9oh-t2', auto: true, text: q('Trò “Điện trở cả đoạn”. Con đoán đúng ngay lần đầu ở 4 câu.', 'Game “Total resistance”. Get 4 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Điện trở và định luật Ohm', 'Resistance and Ohm’s law'),
            items: [
              { svg: figCompare(), alt: q('Cùng 12 V, điện trở 24 Ω cho dòng 0,5 A, điện trở 60 Ω chỉ cho 0,2 A.', 'At the same 12 V, a 24 Ω resistor lets 0.5 A through, a 60 Ω one only 0.2 A.'),
                text: q('Cùng hiệu điện thế U, vật cản càng nhiều thì dòng điện I càng yếu. Mức cản ấy là điện trở R (Ω).', 'At the same voltage U, more hindrance means a weaker current I. That is resistance R, measured in ohms (Ω).') },
              { svg: figGraph(), alt: q('Đồ thị I theo U của một điện trở; ba điểm đo ở 4 V, 8 V và 12 V nằm trên một đường thẳng qua gốc toạ độ.', 'I against U for one resistor; the three points at 4 V, 8 V and 12 V lie on a straight line through the origin.'),
                text: q('Giữ nguyên điện trở, U gấp mấy lần thì I gấp bấy nhiêu. Đồ thị là đường thẳng qua gốc toạ độ.', 'With the same resistor, I grows as many times as U does. The graph is a straight line through the origin.') },
              { svg: figLaw(), alt: q('I = U / R, ví dụ 12 V chia 24 Ω bằng 0,5 A; từ đó U = I · R và R = U / I.', 'I = U / R, for example 12 V divided by 24 Ω is 0.5 A; so U = I · R and R = U / I.'),
                text: q('Gộp hai ý lại thành định luật Ohm: I = U / R. Biết hai số thì tìm được số thứ ba.', 'Put the two ideas together and you get Ohm’s law: I = U / R. Two of the numbers give you the third.') }
            ]
          },
          { type: 'callout', kind: 'model', text: q('I chỉ tỉ lệ với U khi R không đổi, tức là nhiệt độ gần như không đổi. Dây tóc bóng đèn càng nóng thì R càng lớn.', 'I is proportional to U only while R is constant, so the temperature must hardly change. A lamp filament has a larger R when hotter.') },
          {
            type: 'check',
            question: {
              id: 'p9oh-c1', type: 'mcq',
              prompt: q('Một điện trở có R không đổi. Đặt vào nó 3 V thì dòng điện là 0,6 A. Nếu đặt vào 9 V thì dòng điện là bao nhiêu?', 'A resistor has a constant R. At 3 V the current is 0.6 A. What is the current at 9 V?'),
              options: [
                { text: q('1,8 A', '1.8 A'), correct: true, feedback: q('U gấp ba nên I cũng gấp ba.', 'U is three times as large, so I is too.') },
                { text: q('0,6 A', '0.6 A'), feedback: q('Dòng điện đứng yên thì đồ thị phải nằm ngang. Con xem lại đồ thị.', 'If the current stayed the same, the graph would be flat. Look at it again.') },
                { text: q('0,2 A', '0.2 A'), feedback: q('Pin mạnh hơn thì đẩy dòng điện mạnh hơn hay yếu hơn?', 'Does a stronger battery push a stronger or a weaker current?') },
                { text: q('6,6 A', '6.6 A'), feedback: q('Con đã cộng thêm 6 cho cả hai số. Vôn và ampe không cộng như vậy được.', 'You added 6 to both numbers. Volts and amperes cannot be added like that.') }
              ],
              explain: q('Từ 3 V lên 9 V là gấp ba, nên I = 0,6 · 3 = 1,8 A. Cách khác là tìm R = 3 : 0,6 = 5 Ω rồi lấy 9 : 5.', 'From 3 V to 9 V is three times, so I = 0.6 · 3 = 1.8 A. Or find R = 3 : 0.6 = 5 Ω, then 9 : 5.')
            }
          },
          {
            type: 'chain',
            title: q('Dây dẫn cũng có điện trở', 'Wires have resistance too'),
            items: [
              { svg: figLength(), alt: q('Hai dây cùng cỡ, dây dài gấp đôi có điện trở 6 Ω thay vì 3 Ω.', 'Two wires of the same thickness; the one twice as long has 6 Ω instead of 3 Ω.'),
                text: q('Dây dài gấp đôi thì dòng điện bị cản trên quãng đường gấp đôi, nên điện trở gấp đôi.', 'In a wire twice as long, the current is held back over twice the distance, so the resistance doubles.') },
              { svg: figSection(), alt: q('Hai dây dài bằng nhau, dây có tiết diện gấp đôi có điện trở 3 Ω thay vì 6 Ω.', 'Two wires of the same length; the one with twice the area has 3 Ω instead of 6 Ω.'),
                text: q('Tiết diện là diện tích mặt cắt của dây. Tiết diện gấp đôi thì lối đi rộng gấp đôi, điện trở còn một nửa.', 'The cross-section is the area of the cut end. Twice the area is a path twice as wide, so half the resistance.') },
              { svg: figRho(), alt: q('Công thức R = ρ · l / S; điện trở suất của đồng 1,7, nhôm 2,8, nicrom khoảng 100, tính theo 10⁻⁸ Ωm.', 'The formula R = ρ · l / S; resistivity of copper 1.7, aluminium 2.8, nichrome about 100, in 10⁻⁸ Ωm.'),
                text: q('Mỗi chất có điện trở suất ρ riêng. Dây dẫn điện cần ρ nhỏ, dây nung của bếp cần ρ lớn.', 'Each material has its own resistivity ρ. Connecting wire needs a small ρ, the heating wire of a hotplate a large one.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Dây điện không có điện trở.” Thật ra có, chỉ là rất nhỏ. Dây càng dài và càng mảnh thì điện trở càng đáng kể.', '“Wires have no resistance.” They do, only a very small one. The longer and thinner the wire, the more it matters.') },
          {
            type: 'chain',
            title: q('Hai cách mắc điện trở', 'Two ways to join resistors'),
            items: [
              { svg: figOnePath(), alt: q('Mạch nối tiếp 9 V có điện trở 3 Ω và 6 Ω; ba ampe kế ở ba chỗ đều chỉ 1 A.', 'A 9 V series circuit with 3 Ω and 6 Ω; three ammeters in three places all read 1 A.'),
                text: q('Mắc nối tiếp thì chỉ có một đường đi. Dòng điện ở đâu trên đường ấy cũng bằng nhau: I = I₁ = I₂.', 'In series there is only one path. The current is the same all along it: I = I₁ = I₂.') },
              { svg: figAdd(), alt: q('Điện trở 3 Ω nhận 3 V, điện trở 6 Ω nhận 6 V; cả đoạn như một điện trở 9 Ω nhận 9 V.', 'The 3 Ω resistor gets 3 V, the 6 Ω one 6 V; together they act like one 9 Ω resistor with 9 V.'),
                text: q('Bị cản hai lần liên tiếp nên điện trở tương đương Rtđ = R₁ + R₂. Hai điện trở chia nhau hiệu điện thế.', 'The current is held back twice in a row, so the equivalent resistance is Req = R₁ + R₂. The resistors share the voltage.') },
              { svg: figTwoPaths(), alt: q('Mạch song song 6 V; nhánh 12 Ω có 0,5 A, nhánh 20 Ω có 0,3 A, mạch chính có 0,8 A.', 'A 6 V parallel circuit; the 12 Ω branch carries 0.5 A, the 20 Ω branch 0.3 A, the main wire 0.8 A.'),
                text: q('Mắc song song thì nhánh nào cũng nhận trọn hiệu điện thế. Dòng điện chia ra rồi gộp lại: I = I₁ + I₂.', 'In parallel each branch gets the full voltage. The current splits, then joins again: I = I₁ + I₂.') },
              { svg: figSmaller(), alt: q('Điện trở 12 Ω song song với 20 Ω thì cả đoạn như một điện trở 7,5 Ω.', 'A 12 Ω resistor in parallel with a 20 Ω one acts like a single 7.5 Ω resistor.'),
                text: q('Thêm nhánh là thêm đường đi, nên Rtđ nhỏ hơn từng điện trở. Ta tính bằng 1/Rtđ = 1/R₁ + 1/R₂.', 'A new branch is a new path, so Req is smaller than either resistor. We use 1/Req = 1/R₁ + 1/R₂.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Qua bóng đèn thứ nhất, dòng điện bị dùng bớt.” Không phải. Bóng đèn lấy năng lượng, còn dòng điện vẫn đi tiếp đủ.', '“The first lamp uses up some of the current.” No. The lamp takes energy, while all of the current goes on.') },
          { type: 'callout', kind: 'warning', text: q('Con chỉ thử mạch điện với pin nhỏ. Đừng nối thẳng hai cực pin với nhau. Đừng đụng vào ổ điện hay dây điện trong nhà.', 'Try circuits only with small batteries. Never join the two ends of a battery directly. Keep away from sockets and house wiring.') }
        ]
      },
      summary: {
        figure: { svg: figMap(), alt: q('Định luật Ohm I = U / R; điện trở dây R = ρ · l / S; nối tiếp cộng điện trở, song song cộng dòng điện và cộng các nghịch đảo.', 'Ohm’s law I = U / R; wire resistance R = ρ · l / S; in series add resistances, in parallel add currents and add the reciprocals.'),
          caption: q('Nhìn cách mắc trước, tìm điện trở cả đoạn, rồi mới dùng I = U / R.', 'Look at the wiring first, find the total resistance, then use I = U / R.') },
        keyPoints: [
          { svg: figLaw(), alt: q('Công thức I = U / R và hai cách viết khác.', 'The formula I = U / R and its two other forms.'), text: q('Định luật Ohm: I = U / R, khi R không đổi.', 'Ohm’s law: I = U / R, when R is constant.') },
          { svg: figRho(), alt: q('Công thức R = ρ · l / S và ba chất.', 'The formula R = ρ · l / S and three materials.'), text: q('Dây dài, mảnh thì điện trở lớn: R = ρ · l / S.', 'Long, thin wires resist more: R = ρ · l / S.') },
          { svg: figOnePath(), alt: q('Mạch nối tiếp, dòng điện bằng nhau ở ba chỗ.', 'A series circuit with the same current in three places.'), text: q('Nối tiếp: I như nhau, Rtđ = R₁ + R₂.', 'Series: same I, Req = R₁ + R₂.') },
          { svg: figTwoPaths(), alt: q('Mạch song song, dòng điện chia vào hai nhánh.', 'A parallel circuit, the current splits into two branches.'), text: q('Song song: U như nhau, I = I₁ + I₂.', 'Parallel: same U, I = I₁ + I₂.') }
        ],
        links: [{ lesson: 'p9-electric-power', note: q('Tìm được dòng điện I rồi, con tính tiếp được máy dùng điện nhanh hay chậm bằng P = U · I.', 'Once you have the current I, you can work out how fast a device uses electricity with P = U · I.') }]
      },
      practice: {
        questions: [
          {
            id: 'p9oh-p1', type: 'mcq', kind: 'find-error',
            prompt: q('R₁ = 8 Ω và R₂ = 16 Ω mắc nối tiếp vào pin 12 V. Tú tính I₁ = 12 : 8 = 1,5 A và I₂ = 12 : 16 = 0,75 A. Tú sai ở đâu?', 'R₁ = 8 Ω and R₂ = 16 Ω are in series on a 12 V battery. Tu works out I₁ = 12 : 8 = 1.5 A and I₂ = 12 : 16 = 0.75 A. What is the mistake?'),
            options: [
              { text: q('Tú cho mỗi điện trở nhận đủ 12 V', 'Tu gave each resistor the full 12 V'), correct: true, feedback: q('12 V là của cả đoạn, hai điện trở phải chia nhau.', 'The 12 V is for the whole part, so the two resistors share it.') },
              { text: q('Tú phải lấy 12 V nhân với điện trở', 'Tu should multiply 12 V by the resistance'), feedback: q('Nếu nhân thì điện trở càng lớn, dòng điện lại càng mạnh.', 'With multiplying, a larger resistance would give a stronger current.') },
              { text: q('Tú quên cộng I₁ với I₂ để ra dòng điện', 'Tu forgot to add I₁ and I₂ for the current'), feedback: q('Cộng hai dòng điện chỉ dùng khi mạch có hai nhánh.', 'You add two currents only when the circuit has two branches.') },
              { text: q('Tú phải đổi 12 V sang ampe rồi mới chia', 'Tu should change 12 V to amperes, then divide'), feedback: q('Vôn và ampe đo hai thứ khác nhau, không đổi qua lại được.', 'Volts and amperes measure different things, so one cannot become the other.') }
            ],
            explain: q('Rtđ = 8 + 16 = 24 Ω, nên cả hai điện trở cùng có I = 12 : 24 = 0,5 A. Tú ra hai dòng điện khác nhau, đó cũng là dấu hiệu sai.', 'Req = 8 + 16 = 24 Ω, so both resistors carry I = 12 : 24 = 0.5 A. Two different currents in series are already a sign of a mistake.')
          },
          {
            id: 'p9oh-p2', type: 'numeric', kind: 'compute',
            prompt: q('Hai điện trở R₁ = 4 Ω và R₂ = 8 Ω mắc nối tiếp vào nguồn 24 V. Cường độ dòng điện trong mạch là bao nhiêu ampe?', 'Resistors R₁ = 4 Ω and R₂ = 8 Ω are in series on a 24 V supply. What is the current in amperes?'),
            answer: 2, unit: q('A', 'A'),
            wrongFeedback: q('Dòng điện phải đi qua cả hai điện trở. Con tìm điện trở của cả đoạn trước, rồi mới dùng định luật Ohm.', 'The current goes through both resistors. Find the resistance of the whole part first, then use Ohm’s law.'),
            explain: q('Rtđ = 4 + 8 = 12 Ω, nên I = 24 : 12 = 2 A.', 'Req = 4 + 8 = 12 Ω, so I = 24 : 12 = 2 A.')
          },
          {
            id: 'p9oh-p3', type: 'numeric', kind: 'compute',
            prompt: q('Hai điện trở R₁ = 15 Ω và R₂ = 30 Ω mắc song song. Điện trở tương đương của đoạn mạch là bao nhiêu ôm?', 'Resistors R₁ = 15 Ω and R₂ = 30 Ω are in parallel. What is their equivalent resistance in ohms?'),
            answer: 10, unit: q('Ω', 'Ω'),
            wrongFeedback: q('Kết quả phải nhỏ hơn điện trở nhỏ nhất. Con cộng hai phân số nghịch đảo, rồi nhớ lật ngược lại.', 'The result must be smaller than the smallest resistor. Add the two reciprocals, then remember to turn the fraction over.'),
            explain: q('1/Rtđ = 1/15 + 1/30 = 3/30 = 1/10, nên Rtđ = 10 Ω.', '1/Req = 1/15 + 1/30 = 3/30 = 1/10, so Req = 10 Ω.')
          },
          {
            id: 'p9oh-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Một sợi dây đồng bị kéo giãn cho dài gấp đôi. Vì lượng đồng vẫn thế nên tiết diện chỉ còn một nửa. Điện trở của sợi dây thay đổi thế nào?', 'A copper wire is stretched to twice its length. The amount of copper is the same, so its cross-section is halved. How does its resistance change?'),
            options: [
              { text: q('Tăng gấp bốn', 'It becomes four times as large'), correct: true, feedback: q('Cả chiều dài lẫn tiết diện đều làm điện trở tăng.', 'Both the length and the cross-section raise the resistance.') },
              { text: q('Tăng gấp đôi', 'It becomes twice as large'), feedback: q('Con mới tính một thay đổi. Sợi dây có hai thứ cùng đổi.', 'You used only one change. Two things about the wire changed.') },
              { text: q('Không thay đổi', 'It stays the same as before'), feedback: q('Hai thay đổi này không bù nhau. Con xét riêng từng cái một.', 'The two changes do not cancel out. Look at them one at a time.') },
              { text: q('Còn một nửa', 'It drops to half as large'), feedback: q('Dây mảnh đi thì lối đi của dòng điện rộng ra hay hẹp lại?', 'In a thinner wire, is the path for the current wider or narrower?') }
            ],
            explain: q('Trong R = ρ · l / S, l gấp đôi làm R gấp 2, S còn một nửa lại làm R gấp 2 nữa. Vậy R gấp 2 · 2 = 4 lần.', 'In R = ρ · l / S, doubling l makes R 2 times as large, and halving S makes it 2 times larger again. So R is 2 · 2 = 4 times as large.')
          },
          {
            id: 'p9oh-p5', type: 'mcq', kind: 'explain',
            prompt: q('Điện trở 10 Ω và 30 Ω mắc song song. Ampe kế ở nhánh 10 Ω chỉ 0,6 A, ở nhánh 30 Ω chỉ 0,2 A. Vì sao hai số chỉ khác nhau?', 'A 10 Ω and a 30 Ω resistor are in parallel. The ammeter in the 10 Ω branch reads 0.6 A, in the 30 Ω branch 0.2 A. Why do they differ?'),
            options: [
              { text: q('Cùng hiệu điện thế, nhánh 10 Ω cản ít hơn', 'At the same voltage, the 10 Ω branch resists less'), correct: true, feedback: q('Điện trở lớn gấp ba thì dòng điện chỉ còn một phần ba.', 'Three times the resistance leaves a third of the current.') },
              { text: q('Nhánh 10 Ω nhận hiệu điện thế lớn gấp ba', 'The 10 Ω branch gets three times the voltage'), feedback: q('Con thử tính U = I · R cho từng nhánh rồi so.', 'Work out U = I · R for each branch and compare.') },
              { text: q('Nhánh 10 Ω dùng bớt điện, nhánh kia nhận phần thừa', 'The 10 Ω branch uses some, the other gets the rest'), feedback: q('Dòng điện chia ra cùng lúc ở chỗ rẽ, không nhánh nào đi trước.', 'The current splits all at once at the junction; no branch goes first.') },
              { text: q('Nhánh 10 Ω gần pin hơn nên nhận dòng mạnh hơn', 'The 10 Ω branch is nearer the battery, so it gets more'), feedback: q('Đổi chỗ hai nhánh thì số chỉ ở mỗi điện trở vẫn thế.', 'Swap the two branches and each resistor keeps its reading.') }
            ],
            explain: q('U ở hai nhánh là 0,6 · 10 = 6 V và 0,2 · 30 = 6 V, bằng nhau. Dòng điện ở mạch chính là 0,6 + 0,2 = 0,8 A.', 'The voltages are 0.6 · 10 = 6 V and 0.2 · 30 = 6 V, the same. The main current is 0.6 + 0.2 = 0.8 A.')
          },
          {
            id: 'p9oh-p6', type: 'mcq', kind: 'connect',
            figure: { svg: figTwoLines(), alt: q('Đồ thị I theo U của điện trở A (nét liền) và B (nét đứt). Ở 6 V, A có 0,6 A, B có 0,2 A.', 'I against U for resistor A (solid line) and B (dashed line). At 6 V, A carries 0.6 A and B 0.2 A.') },
            prompt: q('Hai đường thẳng là đồ thị của hai điện trở A và B. Điện trở của A và của B, cái nào lớn hơn?', 'The two straight lines belong to resistors A and B. Which resistance is larger?'),
            options: [
              { text: q('B lớn gấp ba lần A', 'B is three times A'), correct: true, feedback: q('Đường thoải hơn nghĩa là cùng số vôn mà dòng điện yếu hơn.', 'A flatter line means a weaker current at the same volts.') },
              { text: q('A lớn gấp ba lần B', 'A is three times B'), feedback: q('Con đọc dòng điện của từng đường ở cùng 6 V rồi dùng định luật Ohm.', 'Read the current of each line at the same 6 V, then use Ohm’s law.') },
              { text: q('A lớn hơn B 0,4 Ω', 'A is 0.4 Ω more than B'), feedback: q('Con vừa trừ hai dòng điện, đơn vị của nó là ampe.', 'You subtracted two currents, and their unit is the ampere.') },
              { text: q('A và B bằng nhau', 'A and B are equal'), feedback: q('Cùng đi qua gốc toạ độ chưa đủ. Con xem thêm độ dốc.', 'Both going through the origin is not enough. Look at the slopes too.') }
            ],
            explain: q('R của A là 6 : 0,6 = 10 Ω, R của B là 6 : 0,2 = 30 Ω. Trên đồ thị I theo U, đường càng dốc thì điện trở càng nhỏ.', 'R of A is 6 : 0.6 = 10 Ω, R of B is 6 : 0.2 = 30 Ω. On a graph of I against U, the steeper line has the smaller resistance.')
          }
        ]
      },
      apply: {
        intro: q('Con chọn dây, chọn cách mắc và giữ an toàn với pin. Các tình huống là giả sử.', 'Choose a wire, choose a circuit and stay safe with batteries. The situations in these questions are made up.'),
        questions: [
          {
            id: 'p9oh-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: figCoils(), alt: q('Bốn cuộn dây: nhôm ρ 2,8 tiết diện 2 mm²; đồng ρ 1,7 tiết diện 1 mm²; sắt ρ 10 tiết diện 4 mm²; đồng ρ 1,7 tiết diện 0,5 mm². ρ tính theo 10⁻⁸ Ωm.', 'Four coils: aluminium ρ 2.8, area 2 mm²; copper ρ 1.7, area 1 mm²; iron ρ 10, area 4 mm²; copper ρ 1.7, area 0.5 mm². ρ is in 10⁻⁸ Ωm.') },
            prompt: q('Bóng đèn 12 V ở cuối vườn bị tối vì dây nối quá dài. Bố có bốn cuộn dây dài bằng nhau như trong hình. Dùng cuộn nào thì điện trở của dây nhỏ nhất?', 'A 12 V lamp at the end of the garden is dim because its wire is so long. Dad has four coils of equal length, as in the picture. Which one has the smallest resistance?'),
            options: [
              { text: q('Nhôm 2 mm²', 'Aluminium, 2 mm²'), correct: true, feedback: q('Cùng chiều dài thì chỉ cần so ρ chia cho S.', 'With equal lengths you only need to compare ρ divided by S.') },
              { text: q('Đồng 1 mm²', 'Copper, 1 mm²'), feedback: q('Con mới so chất làm dây. Con xem thêm tiết diện.', 'You compared only the materials. Look at the cross-sections too.') },
              { text: q('Sắt 4 mm²', 'Iron, 4 mm²'), feedback: q('Con mới so tiết diện. Con xem thêm điện trở suất.', 'You compared only the cross-sections. Look at the resistivity too.') },
              { text: q('Đồng 0,5 mm²', 'Copper, 0.5 mm²'), feedback: q('Dây này mảnh nhất. Dây mảnh cho dòng điện qua dễ hơn hay khó hơn?', 'This is the thinnest wire. Does a thin wire let the current through more or less easily?') }
            ],
            explain: q('ρ chia S lần lượt là 1,4; 1,7; 2,5 và 3,4. Dây có điện trở nhỏ thì chiếm ít vôn hơn, nên đèn sáng hơn. Dây trong nhà hay dùng đồng vì đồng dẫn tốt mà rẻ hơn bạc nhiều.', 'ρ divided by S is 1.4, 1.7, 2.5 and 3.4. A wire with less resistance takes fewer volts, so the lamp is brighter. Wires at home are often copper, a good conductor far cheaper than silver.')
          },
          {
            id: 'p9oh-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Con bỏ viên pin 9 V vào ngăn kéo có chìa khoá. Chìa khoá chạm vào cả hai cực pin và nóng rực lên. Vì sao?', 'You drop a 9 V battery into a drawer with some keys. A key touches both battery posts and gets very hot. Why?'),
            options: [
              { text: q('Chìa khoá có điện trở rất nhỏ nên dòng rất mạnh', 'The key’s tiny resistance lets a huge current flow'), correct: true, feedback: q('Theo I = U / R, số chia càng nhỏ thì I càng lớn.', 'In I = U / R, the smaller the divisor, the larger I is.') },
              { text: q('Chìa khoá có điện trở rất lớn nên giữ nhiệt lại', 'The key’s huge resistance keeps all the heat inside'), feedback: q('Kim loại dẫn điện tốt hay kém? Con xem lại bảng ρ.', 'Is metal a good or a poor conductor? Look at the ρ table again.') },
              { text: q('Chìa khoá làm số vôn của pin tăng lên rất cao', 'The key makes the voltage of the battery shoot up'), feedback: q('Một miếng kim loại không thể tăng số vôn của viên pin.', 'A piece of metal cannot raise the volts of a battery.') },
              { text: q('Chìa khoá chặn dòng điện lại nên pin bị dồn ứ', 'The key blocks the current, so it piles up inside'), feedback: q('Chạm cả hai cực thì mạch kín hay mạch hở?', 'When both posts are touched, is the circuit closed or open?') }
            ],
            explain: q('Đó là đoản mạch, dòng điện lớn làm kim loại nóng và có thể gây cháy. Con dán băng dính lên hai cực trước khi cất. Dây điện trong nhà bị chập cũng vậy nhưng nguy hiểm hơn nhiều, nên nhà cần có cầu dao tự ngắt.', 'This is a short circuit: the large current heats the metal and can start a fire. Tape over the posts before you store the battery. House wires can short too, far more dangerously, so a home needs circuit breakers.')
          },
          {
            id: 'p9oh-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Con lắp hai bóng đèn 3 V cho nhà búp bê, dùng nguồn pin 3 V. Con muốn cả hai sáng bình thường và tắt được từng bóng. Con mắc thế nào?', 'You put two 3 V lamps in a doll’s house, with a 3 V battery pack. Both must shine normally, and you want to switch each one off alone. How do you wire them?'),
            options: [
              { text: q('Song song, mỗi nhánh một công tắc', 'In parallel, a switch in each branch'), correct: true, feedback: q('Mỗi bóng có đủ 3 V và một đường đi riêng.', 'Each lamp gets the full 3 V and a path of its own.') },
              { text: q('Nối tiếp, cạnh mỗi bóng một công tắc', 'In series, a switch next to each lamp'), feedback: q('Con thử mở một công tắc rồi lần theo đường đi của dòng điện.', 'Open one switch and follow the path of the current.') },
              { text: q('Song song, một công tắc ở mạch chính', 'In parallel, one switch in the main wire'), feedback: q('Hai bóng sáng tốt, nhưng công tắc này điều khiển mấy bóng?', 'Both lamps shine well, but how many does this switch control?') },
              { text: q('Nối tiếp, một công tắc ở cạnh pin', 'In series, one switch next to the battery'), feedback: q('Hai bóng phải chia nhau 3 V. Con xem chúng còn sáng bình thường không.', 'The two lamps must share 3 V. Will they still shine normally?') }
            ],
            explain: q('Đèn, quạt, tủ lạnh trong nhà cũng mắc song song. Máy nào cũng nhận đủ hiệu điện thế, và tắt máy này thì máy kia vẫn chạy.', 'Lamps, fans and the fridge at home are wired in parallel too. Each gets the full voltage, and one can be off while the others run.')
          },
          {
            id: 'p9oh-a4', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói “Thêm điện trở thì dòng điện lúc nào cũng yếu đi”. Con trả lời bạn, có so sánh nối tiếp với song song và một ví dụ bằng số.', 'A friend says, “Adding a resistor always makes the current weaker.” Answer your friend. Compare series with parallel and give one example with numbers.'),
            points: [
              q('Nối tiếp thì I = I₁ = I₂ và Rtđ = R₁ + R₂, lớn hơn từng điện trở, nên dòng điện yếu đi', 'In series I = I₁ = I₂ and Req = R₁ + R₂, larger than each resistor, so the current gets weaker'),
              q('Song song thì I = I₁ + I₂ và Rtđ nhỏ hơn từng điện trở, nên dòng điện mạch chính mạnh lên', 'In parallel I = I₁ + I₂ and Req is smaller than each resistor, so the main current gets stronger'),
              q('Ví dụ dùng cùng một hiệu điện thế và tính đúng I = U / R', 'The example keeps the same voltage and uses I = U / R correctly')
            ],
            model: q('Bạn chỉ đúng với mắc nối tiếp. Ví dụ pin 6 V và điện trở 6 Ω cho dòng 1 A. Mắc nối tiếp thêm 6 Ω nữa thì Rtđ = 12 Ω, dòng điện còn 0,5 A. Nếu mắc song song thì mỗi nhánh có 1 A, mạch chính có 2 A. Khi ấy Rtđ chỉ còn 3 Ω, vì dòng điện có thêm một đường đi.',
              'You are right only for series. A 6 V battery with a 6 Ω resistor gives 1 A. Add another 6 Ω in series and Req = 12 Ω, so the current drops to 0.5 A. In parallel each branch carries 1 A, so the main wire carries 2 A. Then Req is only 3 Ω, because the current has another path.'),
            explain: q('Cách mắc mới quyết định. Thêm vào cùng một đường thì cản nhiều hơn, mở thêm đường mới thì dòng điện chạy dễ hơn.', 'The wiring decides. One more on the same path holds the current back more; a new path lets more current through.')
          }
        ],
        mission: q('Tối nay con tắt một bóng đèn rồi xem quạt và các đèn khác có tắt theo không. Sau đó con vẽ sơ đồ mạch giải thích điều vừa thấy. Con chỉ bấm công tắc, không mở hay chạm vào ổ điện.', 'Tonight, switch off one lamp and see whether the fan and the other lamps go off too. Then draw a circuit that explains what you saw. Only use the switches; never open or touch a socket.')
      },
      review: {
        cards: [
          { id: 'p9oh-r1', front: q('Phát biểu và công thức định luật Ohm?', 'State Ohm\'s law and its formula?'), back: q('Khi R không đổi, I tỉ lệ thuận với U và tỉ lệ nghịch với R: I = U / R (A, V, Ω).', 'With R constant, I is proportional to U and inversely proportional to R: I = U / R (A, V, Ω).') },
          { id: 'p9oh-r2', front: q('Công thức tính điện trở đoạn dây dẫn?', 'Formula for wire resistance?'), back: q('R = ρ · l / S (ρ: điện trở suất Ωm, l: chiều dài m, S: tiết diện m²).', 'R = ρ · l / S (ρ: resistivity Ωm, l: length m, S: area m²).') },
          { id: 'p9oh-r3', front: q('Cường độ dòng điện và điện trở tương đương Rtđ của mạch nối tiếp?', 'Current and equivalent resistance Req in a series circuit?'), back: q('I = I₁ = I₂ và Rtđ = R₁ + R₂. Có thêm điện trở thì cộng thêm vào Rtđ.', 'I = I₁ = I₂ and Req = R₁ + R₂. With more resistors, add each one to Req.') },
          { id: 'p9oh-r4', front: q('Cường độ dòng điện và điện trở tương đương Rtđ của mạch song song?', 'Current and equivalent resistance Req in a parallel circuit?'), back: q('I = I₁ + I₂ và 1/Rtđ = 1/R₁ + 1/R₂. Mỗi nhánh thêm vào thì cộng thêm một số hạng.', 'I = I₁ + I₂ and 1/Req = 1/R₁ + 1/R₂. With more branches, add a term for each one.') },
          { id: 'p9oh-r5', front: q('Vì sao mắc thêm điện trở song song làm Rtđ giảm?', 'Why does adding a parallel resistor lower Req?'), back: q('Mở thêm nhánh dẫn cho dòng điện đi qua nên tổng cường độ I tăng và Rtđ giảm.', 'It adds another path for current, raising total current I and lowering Req.') },
          { id: 'p9oh-r6', front: q('Quy đổi 1 kΩ và 1 MΩ sang ôm (Ω)?', 'Convert 1 kΩ and 1 MΩ to ohms (Ω)?'), back: q('1 kΩ = 1 000 Ω; 1 MΩ = 1 000 000 Ω.', '1 kΩ = 1,000 Ω; 1 MΩ = 1,000,000 Ω.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
