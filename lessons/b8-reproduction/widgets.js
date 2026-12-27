/* b8-reproduction widgets: "b8-reproduction/life-cycle-lab" (Science 8, Chapter VII: Human reproduction). Version 4.
 * Four short games, guess first and only then see the result:
 *   organs - which organ does this job; fert - where does this step happen;
 *   implant - fertilization, implantation or neither; cycle - what the uterine lining does next.
 * Only the first guess of a case counts; a missed case waits until a new one is right.
 * Pictures are schematic line drawings of internal organs, cells and the uterine lining only.
 * Not shown here because later questions ask for it: why the lining sheds (b8-rp-c2), the cooler scrotum (c1),
 * the organ that grows and shrinks (p2), one sperm for one egg (p3), an embryo that cannot implant (p5).
 * Hormone facts and sources: see lesson.js. Pure model and drawing helpers: KL.widgets['b8-reproduction/life-cycle-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, arrow = KL.svg.arrow, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', PINK = '#be123c',
    GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', AMBER = '#a16207', RED = '#b91c1c', SKY = '#0369a1';

  function q(vi, en) { return { vi: vi, en: en }; }

  var ORGANS = {
    male: [
      { id: 'testes', vi: 'Tinh hoàn', en: 'Testes', box: q('Tinh hoàn: tạo ra', 'Testes: made here'), role: q('Tạo tinh trùng và tiết hormone sinh dục nam.', 'Make sperm and male sex hormones.') },
      { id: 'epididymis', vi: 'Mào tinh, ống dẫn tinh', en: 'Epididymis, sperm duct', role: q('Nơi tinh trùng hoàn thiện và được dẫn đi.', 'Where sperm mature and are carried along.') },
      { id: 'glands', vi: 'Túi tinh, tuyến phụ', en: 'Seminal vesicles, glands', role: q('Tiết dịch hoà với tinh trùng thành tinh dịch.', 'Add fluid that mixes with sperm to form semen.') }
    ],
    female: [
      { id: 'ovaries', vi: 'Buồng trứng', en: 'Ovaries', box: q('Buồng trứng: tạo ra', 'Ovary: made here'), role: q('Tạo trứng và tiết hormone sinh dục nữ.', 'Make eggs and female sex hormones.') },
      { id: 'oviduct', vi: 'Ống dẫn trứng', en: 'Oviduct', role: q('Đón trứng rụng và đưa trứng đi tiếp.', 'Catches the released egg and moves it along.') },
      { id: 'uterus', vi: 'Tử cung', en: 'Uterus', role: q('Nơi phôi làm tổ.', 'Where the embryo implants.') }
    ]
  };

  var STAGES = [
    { id: 'ovulation', step: 1, where: 'ovary', title: q('1. Rụng trứng', '1. Ovulation'),
      desc: q('Trứng chín rời buồng trứng và đi vào ống dẫn trứng.', 'A mature egg leaves the ovary and enters the oviduct.') },
    { id: 'fertilization', step: 2, where: 'oviduct', title: q('2. Thụ tinh', '2. Fertilization'),
      desc: q('Tinh trùng gặp trứng ở ống dẫn trứng, tạo thành hợp tử.', 'A sperm meets the egg in the oviduct and a zygote forms.') },
    { id: 'cleavage', step: 3, where: 'oviduct', title: q('3. Tạo phôi', '3. Embryo forms'),
      desc: q('Hợp tử phân chia nhiều lần thành phôi trên đường về tử cung.', 'The zygote divides many times into an embryo on its way to the uterus.') },
    { id: 'implantation', step: 4, where: 'uterus', title: q('4. Thụ thai', '4. Implantation'),
      desc: q('Phôi bám vào niêm mạc tử cung và bắt đầu hình thành nhau thai.', 'The embryo embeds in the uterine lining and the placenta starts to form.') }
  ];
  function stageInfo(id) {
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].id === id) return STAGES[i];
    return STAGES[0];
  }

  /** progesterone: what it does about two weeks after ovulation (it has risen first in both cases). */
  function cycleOutcome(fertilized) {
    if (fertilized) {
      return {
        fertilized: true, progesterone: 'maintained', lining: 'kept', menstruation: false,
        desc: q('Có thụ tinh và phôi làm tổ: lớp niêm mạc vẫn dày nên không hành kinh.', 'Fertilized and implanted: the lining stays thick, so there is no period.')
      };
    }
    return {
      fertilized: false, progesterone: 'drops', lining: 'sheds', menstruation: true,
      desc: q('Không thụ tinh: khoảng hai tuần sau, lớp niêm mạc bong ra. Đó là kinh nguyệt, chuyện bình thường.', 'Not fertilized: about two weeks later the lining sheds. That is a period, and it is normal.')
    };
  }

  /* ---------- drawing ---------- */
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: color || INK, anchor: anchor }); }
  function pa(d, f, s, w, ex) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round" ' + (ex || '') + '/>'; }
  function box(x, y, w, h, stroke, fill, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 14 : r) + '" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function ci(x, y, r, f, s, w, ex) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (s || 'none') + '" stroke-width="' + (w || 0) + '" ' + (ex || '') + '/>'; }
  function el(x, y, a, b, f, s, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '"/>'; }
  function egg(x, y, r) { return ci(x, y, r, '#fef3c7', '#d97706', 3) + ci(x, y, +(r * 0.35).toFixed(1), '#f59e0b'); }
  function sperm(x, y) { return el(x, y, 9, 6, '#93c5fd', BLUE, 2) + pa('M' + (x - 9) + ',' + y + 'Q' + (x - 17) + ',' + (y - 8) + ' ' + (x - 25) + ',' + y + 'Q' + (x - 33) + ',' + (y + 8) + ' ' + (x - 41) + ',' + y, 'none', BLUE, 2.5); }
  function embryo(x, y, k) {
    k = k || 1;
    return [[-14, -10], [4, -16], [18, -2], [-18, 8], [0, 4], [12, 14], [-6, 18]].map(function (p) { return ci(+(x + p[0] * k).toFixed(1), +(y + p[1] * k).toFixed(1), +(11 * k).toFixed(1), '#ddd6fe', PURPLE, 2); }).join('');
  }

  /** One organ of a schematic. on: list of organs to stress (null: all alike); the others turn pale. */
  function organ(id, on, inner) { return '<g class="organ" data-organ="' + id + '"' + (on ? ' data-on="' + (on.indexOf(id) >= 0) + '" opacity="' + (on.indexOf(id) >= 0 ? 1 : 0.3) + '"' : '') + '>' + inner + '</g>'; }
  function tube(d, color, w) { return pa(d, 'none', color, w) + pa(d, 'none', '#fff', w - 6); }

  /** Female organs from the front, a plain schematic. y0 moves it down to leave room above. */
  function femaleParts(on, y0) {
    var mirror = function (inner) { return inner + '<g transform="translate(400 0) scale(-1 1)">' + inner + '</g>'; };
    return '<g transform="translate(0 ' + y0 + ')">' +
      organ('oviduct', on, mirror(tube('M166,106C136,68 88,60 62,92', PURPLE, 14) + pa('M68,86C70,96 74,104 82,110Q62,104 40,110C50,102 54,94 56,84Z', '#ede9fe', PURPLE, 3))) +
      organ('ovary', on, mirror(el(62, 134, 28, 18, '#fef3c7', '#d97706', 3) + ci(50, 134, 5, '#f59e0b') + ci(64, 128, 5, '#f59e0b') + ci(74, 138, 5, '#f59e0b'))) +
      organ('uterus', on, pa('M156,100Q200,82 244,100Q254,150 218,196L216,226H184L182,196Q146,150 156,100Z', '#fecdd3', PINK, 4) + pa('M178,116Q200,109 222,116Q220,152 203,190H197Q180,152 178,116Z', '#fff1f2', PINK, 2)) + '</g>' +
      lab(14, y0 + 26, 'Ống dẫn trứng', 'Oviduct', PURPLE, 22, 'start') + lab(88, y0 + 202, 'Buồng trứng', 'Ovary', AMBER, 22) + lab(262, y0 + 190, 'Tử cung', 'Uterus', PINK, 22, 'start');
  }
  function femaleSvg(on, extra) { return card(femaleParts(on, 0) + (extra || ''), 246); }

  /** Male organs, one side only, a plain schematic of the way sperm take. */
  function maleSvg(on) {
    return card(organ('testes', on, el(110, 250, 34, 42, '#dbeafe', BLUE, 3)) +
      organ('epididymis', on, pa('M104,202C58,204 50,278 96,300', 'none', GREEN, 13)) +
      organ('duct', on, tube('M100,302C150,312 166,290 166,240V150C166,98 180,76 214,76C246,76 250,98 250,120', SKY, 11)) +
      organ('vesicle', on, pa('M254,120L284,106', 'none', ORANGE, 5) + [[292, 104], [308, 98], [324, 102], [340, 96]].map(function (p) { return ci(p[0], p[1], 11, '#ffedd5', ORANGE, 2.5); }).join('')) +
      organ('prostate', on, el(250, 142, 32, 21, '#ede9fe', PURPLE, 3)) +
      lab(110, 330, 'Tinh hoàn', 'Testis', BLUE, 22) + lab(78, 158, 'Mào tinh', 'Epididymis', GREEN, 22) + lab(184, 256, 'Ống dẫn tinh', 'Sperm duct', SKY, 22, 'start') +
      lab(388, 36, 'Túi tinh', 'Seminal vesicle', ORANGE, 22, 'end') + lab(286, 188, 'Tuyến tiền liệt', 'Prostate gland', PURPLE, 22), 366);
  }

  /** The step in a round window; its place is stressed only after the guess. */
  var SPOT = { ovary: [340, 184], oviduct: [292, 118], uterus: [212, 160] };
  function placeSvg(step, where) {
    var see = { ripe: egg(340, 44, 20), meet: egg(350, 44, 14) + '<g transform="translate(333 44) scale(0.5)">' + sperm(0, 0) + '</g>',
      split: ci(328, 44, 13, '#ede9fe', PURPLE, 3) + ci(352, 44, 13, '#ede9fe', PURPLE, 3), stop: embryo(340, 43, 0.8) }[step];
    var p = where && SPOT[where];
    return card(femaleParts(where ? [where] : null, 48) + (p ? pa('M' + (p[0] === 340 ? 340 : 322) + ',76L' + p[0] + ',' + p[1], 'none', INK, 3, 'class="to-place" stroke-dasharray="7 6"') + ci(p[0], p[1], 7, INK) : '') +
      ci(340, 44, 34, '#fff', INK, 3) + see + (p ? '' : lab(270, 54, '?', '?', PURPLE, 34)), 294);
  }

  /** A moment on the way from egg to embryo; the milestone stays a question until the guess. */
  function momentSvg(id, result) {
    var inTube = id === 'alone' || id === 'join' || id === 'zygote', s;
    if (inTube) {
      s = box(24, 30, 352, 124, PURPLE, '#f5f3ff', 40) + pa('M44,56H356M44,128H356', 'none', '#c4b5fd', 4);
      s += id === 'alone' ? egg(200, 92, 26) : id === 'join' ? egg(214, 92, 26) + sperm(180, 92) :
        ci(200, 92, 27, '#ede9fe', PURPLE, 3) + ci(192, 92, 7, '#93c5fd', BLUE, 1.5) + ci(208, 92, 7, '#f59e0b');
    } else {
      s = pa('M24,116H376V154H24Z', '#fda4af', PINK, 2.5);
      if (id === 'arrive') s += embryo(200, 52) + arrow(148, 40, 148, 74, INK, 4);
      else if (id === 'embed') s += embryo(200, 106);
      else s += [-30, -10, 10, 30].map(function (d) { return pa('M' + (200 + d * 0.6) + ',112L' + (200 + d * 1.5) + ',146', 'none', RED, 5); }).join('') + embryo(200, 86);
    }
    s += inTube ? lab(200, 184, 'Trong ống dẫn trứng', 'In the oviduct', PURPLE, 22) : lab(200, 184, 'Ở niêm mạc tử cung', 'At the uterine lining', PINK, 22);
    var m = result && MILE[result];
    return card(s + box(24, 222, 352, 62, result ? GREEN : INK, '#fff') + (m ? lab(200, 249, m.vi, m.en, GREEN, 22) : lab(200, 264, '?', '?', PURPLE, 34)), 298);
  }

  /** The lining now and later. later: null (only asked), 'grow', 'stay' or 'shed'. */
  function liningSvg(now, later, embryoOn) {
    function side(x, h, extra) { return box(x, 16, 170, 178, MUTED, '#fff') + '<rect x="' + (x + 6) + '" y="160" width="158" height="28" fill="#9f1239"/>' + (h ? '<rect class="lining" x="' + (x + 6) + '" y="' + (160 - h) + '" width="158" height="' + h + '" fill="#fda4af"/>' : '') + (extra || ''); }
    var high = { grow: 52, stay: 52, shed: 12 }[later], e = function (x) { return embryoOn ? embryo(x, 106, 0.8) : ''; };
    var bits = later === 'shed' ? [[246, 108], [286, 92], [326, 112], [354, 86]].map(function (p) { return el(p[0], p[1], 11, 6, '#fda4af', PINK, 2); }).join('') : '';
    return card(side(16, now === 'thin' ? 12 : 52, e(101)) +
      side(214, later ? high : 0, later ? bits + (later === 'stay' ? e(299) : '') : lab(299, 124, '?', '?', PURPLE, 40)) +
      lab(101, 222, 'Lúc này', 'Now', INK, 22) + lab(299, 222, 'Sau đó', 'Later', INK, 22), 258);
  }

  /** Uterine lining over time. outcome: null = only asked, false = no fertilization (sheds), true = embryo implanted (stays). */
  function cycleSvg(outcome) {
    var up = 'M40,170V146C100,144 140,110 200,96';
    var d = outcome === null ? up + 'V170Z' : outcome ? up + 'C260,84 320,80 380,78V170Z' : up + 'C250,84 310,84 330,88L350,150L380,152V170Z';
    return card(pa('M36,170L384,170', 'none', INK, 3) + pa(d, '#fda4af', PINK, 2.5, 'class="lining"') + pa('M200,58L200,170', 'none', ORANGE, 3, 'stroke-dasharray="6 6"') +
      (outcome === null ? lab(292, 140, '?', '?', PURPLE, 40) : '') +
      lab(200, 24, 'Rụng trứng', 'Ovulation', ORANGE) + lab(118, 200, 'Dày lên', 'Thickens', PINK) + lab(200, 256, 'Niêm mạc tử cung', 'Uterine lining') +
      (outcome === null ? lab(312, 200, 'Sau đó?', 'Then?', PURPLE) : outcome ? lab(312, 200, 'Vẫn dày', 'Stays thick', GREEN) : lab(312, 200, 'Bong ra', 'Sheds', PINK)), 292);
  }

  /** One sperm + one egg -> a zygote that holds both nuclei. */
  function fuseSvg() {
    return card(sperm(80, 70) + lab(106, 80, '+', '+', INK, 32) + egg(162, 72, 30) + arrow(204, 72, 234, 72, INK, 4) + ci(290, 72, 32, '#ede9fe', PURPLE, 3) + ci(281, 72, 8, '#93c5fd', BLUE, 1.5) + ci(300, 72, 8, '#f59e0b') +
      lab(82, 130, 'Tinh trùng', 'Sperm', BLUE) + lab(198, 130, 'Trứng', 'Egg', AMBER) + lab(300, 130, 'Hợp tử', 'Zygote', PURPLE) + lab(200, 192, 'Thụ tinh', 'Fertilization'), 228);
  }
  function implantSvg() {
    return card(box(24, 116, 352, 54, PINK, '#fda4af', 0) + [60, 120, 280, 340].map(function (x) { return pa('M' + x + ',168C' + (x - 10) + ',152 ' + (x + 10) + ',140 ' + x + ',126', 'none', RED, 4); }).join('') + embryo(200, 104) + arrow(200, 40, 200, 72, INK, 4) +
      lab(92, 64, 'Phôi', 'Embryo', PURPLE) + lab(310, 64, 'Làm tổ', 'Implants', GREEN) + lab(200, 200, 'Niêm mạc tử cung', 'Uterine lining', PINK), 238);
  }

  /** From one cell to a ball of cells. */
  function divideSvg() {
    function c(x, y, r) { return ci(x, y, r, '#ddd6fe', PURPLE, 2.5); }
    return card(c(52, 74, 26) + arrow(86, 74, 110, 74, INK, 4) + c(134, 74, 18) + c(160, 74, 18) + arrow(188, 74, 212, 74, INK, 4) + c(236, 62, 14) + c(256, 62, 14) + c(236, 84, 14) + c(256, 84, 14) + arrow(280, 74, 304, 74, INK, 4) + embryo(346, 72, 0.95) +
      lab(56, 134, 'Hợp tử', 'Zygote', PURPLE, 22) + lab(340, 134, 'Phôi', 'Embryo', PURPLE, 22) + pa('M112,134H292', 'none', PINK, 4) + pa('M282,124L294,134L282,144', 'none', PINK, 4) + lab(200, 190, 'Vừa đi vừa phân chia', 'Dividing on the way', PINK, 22), 226);
  }
  /** Placenta between the uterine wall and the young embryo; the arrows only say that substances are exchanged. */
  function placentaSvg() {
    return card('<rect x="24" y="24" width="352" height="46" fill="#fda4af" stroke="' + PINK + '" stroke-width="2.5"/>' +
      pa('M130,70Q200,58 270,70Q262,108 200,108Q138,108 130,70Z', '#fecaca', RED, 3) + pa('M200,108C214,126 188,136 200,152', 'none', RED, 6) + embryo(200, 176, 0.9) +
      arrow(168, 80, 168, 118, INK, 4) + arrow(232, 118, 232, 80, INK, 4) + lab(82, 116, 'Nhau thai', 'Placenta', RED, 22) + lab(92, 190, 'Phôi', 'Embryo', PURPLE, 22) + lab(200, 240, 'Trao đổi chất với mẹ', 'Exchange with the mother', INK, 22), 274);
  }

  /* ---------- game 1: which organ does this job? ---------- */
  var NAME = { testes: q('Tinh hoàn', 'Testis'), epididymis: q('Mào tinh', 'Epididymis'), duct: q('Ống dẫn tinh', 'Sperm duct'), prostate: q('Tuyến tiền liệt', 'Prostate gland'),
    ovary: q('Buồng trứng', 'Ovary'), oviduct: q('Ống dẫn trứng', 'Oviduct'), uterus: q('Tử cung', 'Uterus'), bladder: q('Bóng đái', 'Bladder') };
  var JOBS = [
    { id: 'sperm', sex: 'male', name: q('Tinh trùng', 'Sperm'), order: ['testes', 'duct', 'prostate'], result: 'testes',
      say: q('Con lần theo đường đi của tinh trùng trong hình. Tinh trùng được tạo ra ở đâu?', 'Follow the way sperm take in the picture. Where are they made?'),
      why: q('Đường đi bắt đầu từ đây. Mỗi bên có một tinh hoàn, hình chỉ vẽ một bên.', 'The way starts here. There is one on each side; the picture shows only one side.') },
    { id: 'catch', sex: 'female', name: q('Đón trứng', 'Catching the egg'), order: ['uterus', 'ovary', 'oviduct'], result: 'oviduct',
      say: q('Trứng chín vừa rời chỗ của nó. Cơ quan nào đón lấy trứng?', 'A ripe egg has just left its place. Which organ catches it?'),
      why: q('Đầu ống loe ra như cái phễu, nằm sát nơi trứng rụng.', 'Its end opens like a funnel, close to where the egg is released.') },
    { id: 'fluid', sex: 'male', name: q('Tiết dịch', 'Making fluid'), order: ['epididymis', 'testes', 'prostate'], result: 'prostate',
      say: q('Tinh trùng cần hoà vào một chất dịch. Cơ quan nào tiết ra dịch ấy?', 'Sperm need to mix with a fluid. Which organ makes that fluid?'),
      why: q('Đây là một tuyến. Dịch của tuyến hoà với tinh trùng thành tinh dịch.', 'It is a gland. Its fluid mixes with sperm to form semen.') },
    { id: 'two', sex: 'female', name: q('Hai việc', 'Two jobs'), order: ['oviduct', 'ovary', 'uterus'], result: 'ovary',
      say: q('Cơ quan này vừa tạo trứng, vừa tiết hormone sinh dục nữ. Đó là cơ quan nào?', 'This organ makes eggs and also releases female sex hormones. Which one is it?'),
      why: q('Có hai buồng trứng, mỗi bên một cái. Hormone từ đây đi theo máu.', 'There are two ovaries, one on each side. Their hormones travel in the blood.') },
    { id: 'finish', sex: 'male', name: q('Hoàn thiện', 'Maturing'), order: ['prostate', 'epididymis', 'duct'], result: 'epididymis',
      say: q('Tinh trùng mới tạo ra chưa hoàn thiện. Chặng ngay sau đó, nó hoàn thiện ở đâu?', 'New sperm are not mature yet. At the very next stop they mature. Where is that?'),
      why: q('Mào tinh nằm áp vào tinh hoàn. Qua đây rồi tinh trùng mới vào ống dẫn tinh.', 'The epididymis lies against the testis. Sperm pass through it before the sperm duct.') },
    { id: 'lining', sex: 'female', name: q('Lớp lót', 'The lining'), order: ['uterus', 'oviduct', 'ovary'], result: 'uterus',
      say: q('Cơ quan nào có lớp niêm mạc lót bên trong, chu kì nào cũng dày lên?', 'Which organ has an inner lining that thickens in every cycle?'),
      why: q('Lớp niêm mạc dày lên để sẵn sàng đón phôi.', 'The lining thickens to be ready for an embryo.') }
  ];

  /* ---------- game 2: where does this step happen? ---------- */
  var STEPS = [
    { id: 'ripe', name: q('Trứng chín', 'A ripe egg'), order: ['uterus', 'bladder', 'ovary', 'oviduct'], result: 'ovary',
      say: q('Trứng lớn dần rồi chín. Lúc ấy trứng đang ở đâu?', 'An egg grows and ripens. Where is it at that time?'),
      why: q('Chín rồi, trứng rời khỏi đây. Đó là rụng trứng.', 'Once ripe, the egg leaves. That is ovulation.') },
    { id: 'meet', name: q('Gặp nhau', 'Meeting'), order: ['oviduct', 'ovary', 'bladder', 'uterus'], result: 'oviduct',
      say: q('Tinh trùng gặp trứng ở đâu?', 'Where does a sperm meet the egg?'),
      why: q('Trứng rụng đi vào ống này. Hai tế bào gặp nhau trên đường, trước khi tới tử cung.', 'The released egg enters this tube. The two cells meet on the way, before the uterus.') },
    { id: 'split', name: q('Phân chia', 'Dividing'), order: ['uterus', 'ovary', 'bladder', 'oviduct'], result: 'oviduct',
      say: q('Hợp tử vừa có mặt đã bắt đầu phân chia. Lần phân chia đầu tiên diễn ra ở đâu?', 'The new zygote soon starts to divide. Where does the first division happen?'),
      why: q('Hợp tử vừa đi vừa phân chia, chưa tới nơi đã có nhiều tế bào.', 'It divides as it travels, so it has many cells before it arrives.') },
    { id: 'stop', name: q('Dừng lại', 'Stopping'), order: ['ovary', 'uterus', 'oviduct', 'bladder'], result: 'uterus',
      say: q('Phôi đi tới một nơi rồi bám lại ở đó. Nơi ấy là đâu?', 'The embryo travels to a place and attaches there. Where is that?'),
      why: q('Phôi bám vào lớp niêm mạc bên trong. Bóng đái chỉ chứa nước tiểu, không dính gì tới chuyện này.', 'The embryo attaches to the inner lining. The bladder only holds urine and has no part in this.') }
  ];

  /* ---------- game 3: fertilization, implantation or neither? ---------- */
  var MILE = { fert: q('Thụ tinh', 'Fertilization'), imp: q('Thụ thai', 'Implantation'), none: q('Không phải cả hai', 'Neither') };
  var MOMENTS = [
    { id: 'zygote', name: q('Một tế bào', 'One cell'), order: ['none', 'fert', 'imp'], result: 'fert',
      say: q('Lúc nãy có một tinh trùng và một trứng. Giờ chỉ còn một tế bào là hợp tử. Chuyện gì vừa xảy ra?', 'A moment ago there were a sperm and an egg. Now there is one cell, the zygote. What has just happened?'),
      why: q('Hai tế bào đã hợp thành một.', 'Two cells have become one.') },
    { id: 'alone', name: q('Đi một mình', 'On its own'), order: ['none', 'imp', 'fert'], result: 'none',
      say: q('Trứng vừa rụng, đang đi trong ống dẫn trứng và chưa gặp tinh trùng. Đây là mốc nào?', 'An egg has just been released. It moves along the oviduct and has met no sperm. Which milestone is this?'),
      why: q('Mới chỉ có rụng trứng thôi.', 'Only ovulation has happened so far.') },
    { id: 'arrive', name: q('Vừa tới nơi', 'Just arrived'), order: ['none', 'fert', 'imp'], result: 'none',
      say: q('Phôi vừa vào tới tử cung, chưa bám vào đâu. Đây là mốc nào?', 'The embryo has just reached the uterus and is not attached yet. Which milestone is this?'),
      why: q('Thụ tinh đã xong từ trước. Phôi chưa bám nên chưa phải thụ thai.', 'Fertilization is already over. The embryo is not attached, so it is not implantation yet.') },
    { id: 'embed', name: q('Bám vào', 'Attaching'), order: ['none', 'fert', 'imp'], result: 'imp',
      say: q('Phôi bám vào niêm mạc tử cung để làm tổ. Đây là mốc nào?', 'The embryo embeds in the uterine lining. Which milestone is this?'),
      why: q('Phôi làm tổ được ở tử cung thì gọi là thụ thai.', 'When the embryo embeds in the uterus, that is implantation.') },
    { id: 'placenta', name: q('Nhau thai', 'The placenta'), order: ['fert', 'none', 'imp'], result: 'imp',
      say: q('Nhau thai bắt đầu hình thành ngay chỗ phôi bám. Chuyện này đi liền với mốc nào?', 'The placenta starts to form right where the embryo is attached. Which milestone does this go with?'),
      why: q('Phôi phải làm tổ trước thì chỗ ấy mới có nhau thai.', 'The embryo has to embed first; then a placenta forms there.') },
    { id: 'join', name: q('Kết hợp', 'Joining'), order: ['imp', 'fert', 'none'], result: 'fert',
      say: q('Tinh trùng đang kết hợp với trứng trong ống dẫn trứng. Đây là mốc nào?', 'A sperm is joining with the egg in the oviduct. Which milestone is this?'),
      why: q('Kết hợp xong sẽ có hợp tử.', 'When they have joined, there is a zygote.') }
  ];

  /* ---------- game 4: what does the lining do next? ---------- */
  var NEXT = { grow: q('Dày lên', 'It thickens'), stay: q('Vẫn dày', 'It stays thick'), shed: q('Bong ra', 'It sheds'), gone: q('Mất hẳn', 'It is gone for good') };
  var LINING = [
    { id: 'after', name: q('Vừa hết kinh', 'After a period'), now: 'thin', order: ['shed', 'grow', 'gone'], result: 'grow',
      say: q('Kì kinh vừa hết, niêm mạc tử cung còn mỏng. Những ngày tới nó thế nào?', 'A period has just ended and the uterine lining is thin. What does it do in the next days?'),
      why: q('Một chu kì mới bắt đầu, niêm mạc lại chuẩn bị đón phôi.', 'A new cycle begins and the lining gets ready for an embryo again.') },
    { id: 'nest', name: q('Phôi làm tổ', 'An embryo embeds'), now: 'thick', embryo: true, order: ['gone', 'stay', 'shed'], result: 'stay',
      say: q('Phôi vừa làm tổ trong lớp niêm mạc dày. Sau đó niêm mạc thế nào?', 'An embryo has just embedded in the thick lining. What does the lining do then?'),
      why: q('Phôi đang bám ở đó, nên lớp này được giữ lại.', 'The embryo is attached there, so the lining is kept.') },
    { id: 'nofert', name: q('Không gặp', 'No meeting'), now: 'thick', order: ['shed', 'gone', 'stay'], result: 'shed',
      say: q('Chu kì này trứng không gặp tinh trùng. Khoảng hai tuần sau khi rụng trứng, niêm mạc thế nào?', 'In this cycle the egg meets no sperm. What does the lining do about two weeks after ovulation?'),
      why: q('Niêm mạc bong ra, có kèm máu. Đó là kinh nguyệt, chuyện bình thường.', 'The lining comes away with some blood. That is a period, and it is normal.') },
    { id: 'again', name: q('Chu kì mới', 'A new cycle'), now: 'thin', order: ['grow', 'shed', 'gone'], result: 'grow',
      say: q('Cô Mai có kinh đã nhiều năm, lớp niêm mạc đã bong ra bao nhiêu lần. Sang chu kì mới, nó thế nào?', 'Ms Mai has had periods for years, so her lining has shed many times. What does it do in a new cycle?'),
      why: q('Bong rồi lại dày lên, hết chu kì này tới chu kì khác.', 'It sheds and then thickens again, cycle after cycle.') },
    { id: 'long', name: q('Chu kì dài', 'A longer cycle'), now: 'thick', order: ['stay', 'gone', 'shed'], result: 'shed',
      say: q('Chu kì của cô Lan dài hơn của cô Mai mấy ngày. Cả hai không mang thai. Cuối chu kì, niêm mạc của cô Lan thế nào?', 'Ms Lan’s cycle is a few days longer than Ms Mai’s. Neither is pregnant. What does Ms Lan’s lining do at the end of her cycle?'),
      why: q('Cô Lan vẫn có kinh, chỉ tới muộn hơn mấy ngày. Mỗi người một nhịp.', 'She still has a period, just a few days later. Everyone has their own rhythm.') },
    { id: 'months', name: q('Đang mang thai', 'Pregnant'), now: 'thick', embryo: true, order: ['shed', 'gone', 'stay'], result: 'stay',
      say: q('Một cô đang mang thai tháng thứ hai và không có kinh. Lớp niêm mạc của cô thế nào?', 'A woman is in her second month of pregnancy and has no period. What is her lining doing?'),
      why: q('Niêm mạc không bong nên không có kinh.', 'The lining does not shed, so there is no period.') }
  ];

  var GAMES = {
    organs: { task: 'organs', need: 4, list: JOBS, labels: NAME, height: 366, tab: q('1. Cơ quan nào?', '1. Which organ?'), pickCase: q('Chọn việc', 'Pick a job'),
      draw: function (c, open) { return (c.sex === 'male' ? maleSvg : femaleSvg)(open ? [c.result] : null); },
      alt: q('Sơ đồ cơ quan sinh dục bên trong, có ghi tên; đoán xong mới tô rõ một cơ quan', 'A labelled schematic of internal reproductive organs; one is stressed only after the guess') },
    fert: { task: 'fert', need: 3, list: STEPS, labels: NAME, height: 294, tab: q('2. Ở đâu?', '2. Where?'), pickCase: q('Chọn bước', 'Pick a step'),
      draw: function (c, open) { return placeSvg(c.id, open ? c.result : null); },
      alt: q('Sơ đồ buồng trứng, ống dẫn trứng, tử cung và một ô tròn vẽ tế bào; đoán xong mới chỉ nơi xảy ra', 'A schematic of ovaries, oviducts and uterus with cells in a round window; the place shows only after the guess') },
    implant: { task: 'implant', need: 4, list: MOMENTS, labels: MILE, height: 298, tab: q('3. Mốc nào?', '3. Which milestone?'), pickCase: q('Chọn lúc', 'Pick a moment'),
      rule: q('**Thụ tinh**: tinh trùng kết hợp với trứng. **Thụ thai**: phôi làm tổ ở tử cung.', '**Fertilization**: a sperm joins an egg. **Implantation**: the embryo embeds in the uterus.'),
      draw: function (c, open) { return momentSvg(c.id, open ? c.result : null); },
      alt: q('Tế bào trong ống dẫn trứng hoặc ở niêm mạc tử cung; đoán xong mới hiện tên mốc', 'Cells in the oviduct or at the uterine lining; the name of the milestone shows only after the guess') },
    cycle: { task: 'cycle', need: 4, list: LINING, labels: NEXT, height: 258, tab: q('4. Niêm mạc tử cung', '4. The uterine lining'), pickCase: q('Chọn lúc', 'Pick a moment'),
      draw: function (c, open) { return liningSvg(c.now, open ? c.result : null, c.embryo); },
      alt: q('Hai ô vẽ lớp niêm mạc tử cung: lúc này và sau đó; đoán xong mới hiện ô sau', 'Two boxes showing the uterine lining now and later; the later one shows only after the guess') }
  };

  /** Bookkeeping of one game: right first guesses stay, a miss is locked until a new right one. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var model = {
    organRoles: function (sex) { return ORGANS[sex === 'male' ? 'male' : 'female']; },
    stages: function () { return STAGES.map(function (s) { return s.id; }); },
    stageInfo: stageInfo,
    cycleOutcome: cycleOutcome,
    marks: marks,
    GAMES: GAMES,
    draw: { lab: lab, box: box, pa: pa, ci: ci, el: el, egg: egg, sperm: sperm, embryo: embryo, femaleSvg: femaleSvg, maleSvg: maleSvg, placeSvg: placeSvg, momentSvg: momentSvg, liningSvg: liningSvg, cycleSvg: cycleSvg,
      fuseSvg: fuseSvg, implantSvg: implantSvg, divideSvg: divideSvg, placentaSvg: placentaSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, pink: PINK, green: GREEN, orange: ORANGE, purple: PURPLE, amber: AMBER, red: RED, sky: SKY }
  };

  function lifeCycleLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-reproduction', '.rp8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.rp8-lab .wk-seg{flex-wrap:wrap}.rp8-lab .wk-seg button{min-height:46px;min-width:48px}.rp8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.rp8-lab'), redraw = [], mode = 'organs';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('view', q('Chọn phần', 'Choose a part'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        g.rule ? h('p.wk-readout', { 'data-role': 'rule-' + key }, [bi(g.rule)]) : null, ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), g.list[0].order.map(function (_, i) { return i; }), function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= g.need) ctx.done(g.task);
        }),
        msg].filter(Boolean));
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id).replace(/^<svg[^>]*>|<\/svg>$/g, '');   // the frame is already on the page
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  lifeCycleLab.model = model;
  KL.registerWidget('b8-reproduction/life-cycle-lab', lifeCycleLab);
})(typeof window !== 'undefined' ? window : globalThis);
