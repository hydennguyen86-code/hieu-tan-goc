/* Widget for c8-balloon-lift: (1) which balloon lifts a heavier extra load (A, B, or equal) from
 * moles, gas type (H2 or He only) and shell mass; (2) what to do with a bunch of light-gas balloons
 * in six everyday safety situations (Plan A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts. All mole counts,
 * shell masses and scenarios are made up (giả sử), treating pressure inside each balloon as equal
 * to outside air (average molar mass 29 g/mol; H2 is 2 g/mol, He is 4 g/mol).
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|mol|%|kg|g|L|cm|m|°C|bar|giờ|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g\/mol|mol|%|kg|g|L|cm|m|°C|bar|hours?|days?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function fmtVi(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
  function fmtEn(n) { return String(Math.round(n * 10) / 10); }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706',
    H2_FILL = '#fde68a', HE_FILL = '#bae6fd', NE_FILL = '#ddd6fe', AIR_FILL = '#e2e8f0';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  /** Balloon oval centered at (cx, cy) with radii (rx, ry), knot below and wavy string of length strLen. */
  function balloon(cx, cy, rx, ry, fill, stroke, strLen) {
    var ky = r1(cy + ry), s = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + (fill || HE_FILL) + '" stroke="' + (stroke || LINE) + '" stroke-width="2.2"/>' +
      '<polygon points="' + r1(cx - 4) + ',' + r1(ky + 5) + ' ' + r1(cx) + ',' + ky + ' ' + r1(cx + 4) + ',' + r1(ky + 5) +
      '" fill="' + (fill || HE_FILL) + '" stroke="' + (stroke || LINE) + '" stroke-width="1.6" stroke-linejoin="round"/>';
    if (strLen && strLen > 0) {
      var y1 = r1(ky + 5), y2 = r1(ky + 5 + strLen), ym = r1((y1 + y2) / 2);
      s += path('M' + r1(cx) + ',' + y1 + ' Q' + r1(cx - 4) + ',' + ym + ' ' + r1(cx) + ',' + y2, SLATE, 2);
    }
    return s;
  }
  function flame(cx, cy, h) {
    var w = Math.round(h * 0.42);
    return '<path d="M' + r1(cx) + ',' + r1(cy - h) + ' Q' + r1(cx + w) + ',' + r1(cy - h * 0.35) + ' ' + r1(cx) + ',' + r1(cy) +
      ' Q' + r1(cx - w) + ',' + r1(cy - h * 0.35) + ' ' + r1(cx) + ',' + r1(cy - h) + ' Z" fill="#f97316" stroke="' + RED + '" stroke-width="1.8"/>' +
      '<path d="M' + r1(cx) + ',' + r1(cy - h * 0.52) + ' Q' + r1(cx + w * 0.45) + ',' + r1(cy - h * 0.18) + ' ' + r1(cx) + ',' + r1(cy - 2) +
      ' Q' + r1(cx - w * 0.45) + ',' + r1(cy - h * 0.18) + ' ' + r1(cx) + ',' + r1(cy - h * 0.52) + ' Z" fill="#fde047"/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }
  function miniIcon(cx, cy, kind) {
    if (kind === 'fire') {
      return flame(cx, cy + 12, 24);
    }
    if (kind === 'lamp') {
      return dot(cx, cy - 4, 10, '#fef08a', AMBER) + rect(cx - 5, cy + 6, 10, 7, '#94a3b8', LINE, 1.5, 2) +
        path('M' + (cx - 16) + ',' + (cy - 4) + ' H' + (cx - 13) + ' M' + (cx + 13) + ',' + (cy - 4) + ' H' + (cx + 16), AMBER, 2, ' stroke-linecap="round"');
    }
    if (kind === 'scissors') {
      return dot(cx - 8, cy + 8, 5, '#ffffff', BLUE) + dot(cx + 8, cy + 8, 5, '#ffffff', BLUE) +
        path('M' + (cx - 5) + ',' + (cy + 4) + ' L' + (cx + 10) + ',' + (cy - 12) +
          ' M' + (cx + 5) + ',' + (cy + 4) + ' L' + (cx - 10) + ',' + (cy - 12), LINE, 2.5, ' stroke-linecap="round"');
    }
    if (kind === 'no') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
        checkMark(cx, cy);
    }
    if (kind === 'puff') {
      return balloon(cx - 8, cy - 3, 9, 11, HE_FILL, LINE, 0) +
        path('M' + (cx + 3) + ',' + cy + ' H' + (cx + 16) + ' M' + (cx + 12) + ',' + (cy - 4) + ' L' + (cx + 16) + ',' + cy + ' L' + (cx + 12) + ',' + (cy + 4), RED, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'wire') {
      return path('M' + (cx - 18) + ',' + (cy - 10) + ' H' + (cx + 18) + ' M' + (cx - 18) + ',' + (cy - 2) + ' H' + (cx + 18), LINE, 2) +
        balloon(cx, cy + 9, 7, 8, H2_FILL, LINE, 0);
    }
    if (kind === 'tie') {
      return balloon(cx, cy - 8, 9, 10, HE_FILL, LINE, 10) + rect(cx - 10, cy + 11, 20, 6, '#94a3b8', LINE, 1.5, 2);
    }
    if (kind === 'tank') {
      return rect(cx - 7, cy - 8, 14, 22, '#cbd5e1', LINE, 1.8, 4) + rect(cx - 3, cy - 14, 6, 6, RED, LINE, 1.4, 1);
    }
    if (kind === 'adult') {
      return dot(cx - 6, cy - 9, 5, '#fed7aa', LINE) + rect(cx - 11, cy - 3, 10, 15, BLUE, LINE, 1.5, 3) +
        dot(cx + 8, cy - 3, 4, '#fed7aa', LINE) + rect(cx + 4, cy + 2, 8, 10, GREEN, LINE, 1.5, 2);
    }
    if (kind === 'bunch') {
      return balloon(cx - 7, cy - 5, 7, 8, H2_FILL, LINE, 0) +
        balloon(cx + 7, cy - 5, 7, 8, H2_FILL, LINE, 0) +
        balloon(cx, cy - 11, 7, 8, H2_FILL, LINE, 14);
    }
    if (kind === 'step') {
      return path('M' + (cx + 12) + ',' + cy + ' H' + (cx - 12) + ' M' + (cx - 6) + ',' + (cy - 6) + ' L' + (cx - 13) + ',' + cy + ' L' + (cx - 6) + ',' + (cy + 6), GREEN, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'split') {
      return balloon(cx - 11, cy - 4, 7, 8, HE_FILL, LINE, 9) + balloon(cx + 11, cy - 4, 7, 8, HE_FILL, LINE, 9);
    }
    return balloon(cx, cy - 4, 9, 11, HE_FILL, LINE, 8);
  }

  /* ---------- physics helper: net extra load (g) ---------- */
  var M_AIR = 29;
  var GAS_M = { H2: 2, He: 4 };
  function netLift(b) {
    return Math.round((b.mol * (M_AIR - GAS_M[b.gas]) - b.shell) * 10) / 10;
  }

  /* ---------- Game 1: Which balloon lifts more? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var COMP_OPTS = [q('Quả A', 'Balloon A'), q('Quả B', 'Balloon B'), q('Bằng nhau', 'Equal')];
  function gLabel(gas) { return gas === 'H2' ? 'H₂' : 'He'; }
  function gNameVi(gas) { return gas === 'H2' ? 'hydrogen' : 'heli'; }
  function gNameEn(gas) { return gas === 'H2' ? 'hydrogen' : 'helium'; }
  function lCase(id, a, b, answer, why) {
    return {
      id: id, game: 'lift', a: a, b: b, keys: [0, 1, 2], opts: COMP_OPTS, answer: answer, why: why,
      ask: q('Giả sử quả A chứa ' + fmtVi(a.mol) + ' mol ' + gNameVi(a.gas) + ' (vỏ ' + fmtVi(a.shell) + ' g), quả B chứa ' +
          fmtVi(b.mol) + ' mol ' + gNameVi(b.gas) + ' (vỏ ' + fmtVi(b.shell) + ' g). Quả nào kéo được vật nặng hơn?',
        'Suppose A holds ' + fmtEn(a.mol) + ' mol ' + gNameEn(a.gas) + ' (shell ' + fmtEn(a.shell) + ' g) and B holds ' +
          fmtEn(b.mol) + ' mol ' + gNameEn(b.gas) + ' (shell ' + fmtEn(b.shell) + ' g). Which lifts a heavier load?')
    };
  }
  var LIFTS = [
    lCase('g1', { mol: 0.4, gas: 'H2', shell: 2.0 }, { mol: 0.4, gas: 'He', shell: 2.0 }, 0,
      q('A nâng 0,4·27 − 2 = 8,8 g; B nâng 0,4·25 − 2 = 8 g. Cùng cỡ và cùng vỏ nên hydrogen nhỉnh hơn chút ít.',
        'A lifts 0.4·27 − 2 = 8.8 g; B lifts 0.4·25 − 2 = 8 g. At equal size and shell, hydrogen edges ahead slightly.')),
    lCase('g2', { mol: 0.2, gas: 'H2', shell: 1.6 }, { mol: 0.2, gas: 'He', shell: 1.2 }, 2,
      q('A nâng 0,2·27 − 1,6 = 3,8 g; B nâng 0,2·25 − 1,2 = 3,8 g. Vỏ nhẹ hơn bù đúng phần chênh của heli.',
        'A lifts 0.2·27 − 1.6 = 3.8 g; B lifts 0.2·25 − 1.2 = 3.8 g. The lighter shell exactly offsets helium’s smaller gas lift.')),
    lCase('g3', { mol: 0.3, gas: 'H2', shell: 2.1 }, { mol: 0.4, gas: 'He', shell: 4.0 }, 2,
      q('A nâng 0,3·27 − 2,1 = 6 g; B nâng 0,4·25 − 4 = 6 g. Hai quả khác hẳn khí, cỡ và vỏ nhưng kéo được như nhau.',
        'A lifts 0.3·27 − 2.1 = 6 g; B lifts 0.4·25 − 4 = 6 g. Different gas, size and shell, yet identical net lift.')),
    lCase('g4', { mol: 0.3, gas: 'H2', shell: 2.5 }, { mol: 0.6, gas: 'He', shell: 4.0 }, 1,
      q('A nâng 0,3·27 − 2,5 = 5,6 g; B nâng 0,6·25 − 4 = 11 g. Quả heli to hơn chiếm chỗ nhiều không khí hơn hẳn.',
        'A lifts 0.3·27 − 2.5 = 5.6 g; B lifts 0.6·25 − 4 = 11 g. The larger helium balloon displaces far more air.')),
    lCase('g5', { mol: 0.6, gas: 'H2', shell: 6.2 }, { mol: 0.6, gas: 'He', shell: 3.0 }, 1,
      q('A nâng 0,6·27 − 6,2 = 10 g; B nâng 0,6·25 − 3 = 12 g. Cùng cỡ nhưng vỏ A quá nặng nên quả heli B thắng.',
        'A lifts 0.6·27 − 6.2 = 10 g; B lifts 0.6·25 − 3 = 12 g. Equal size, yet A’s heavy shell lets helium balloon B win.')),
    lCase('g6', { mol: 0.9, gas: 'He', shell: 5.0 }, { mol: 0.7, gas: 'H2', shell: 2.9 }, 0,
      q('A nâng 0,9·25 − 5 = 17,5 g; B nâng 0,7·27 − 2,9 = 16 g. Quả heli A to hơn vẫn kéo nặng hơn quả hydrogen B.',
        'A lifts 0.9·25 − 5 = 17.5 g; B lifts 0.7·27 − 2.9 = 16 g. Bigger helium balloon A still beats smaller hydrogen balloon B.'))
  ];

  /* ---------- Game 2: What to do with the balloons? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var PLAN_ABC = [q('Việc A', 'Plan A'), q('Việc B', 'Plan B'), q('Việc C', 'Plan C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'safety', rows: rows, keys: [0, 1, 2], opts: PLAN_ABC, answer: answer, ask: ask, why: why };
  }
  /* Each row: [iconKey, viLabel (<=16 chars), enLabel (<=16 chars)] */
  var SAFETY = [
    sCase('b1', [
      ['fire', 'Hơ lửa cắt dây', 'Burn string off'],
      ['lamp', 'Chạm bóng đèn', 'Touch hot lamp'],
      ['scissors', 'Cắt bằng kéo', 'Cut with shears']
    ], 2,
      q('Giả sử dây buộc một quả bóng bay không rõ khí bị rối. Nên tách dây bằng cách nào?',
        'Suppose the string on a balloon of unknown gas gets tangled. How should you cut it?'),
      q('Luôn dùng kéo cắt dây. Không dùng bật lửa hay đưa sát đèn nóng vì khí dễ bén lửa nổ ngay.',
        'Always use scissors. Never use a lighter or hot lamp, as flammable gas can ignite at once.')),
    sCase('b2', [
      ['no', 'Từ chối, bỏ qua', 'Refuse, no puff'],
      ['puff', 'Hít một hơi nhỏ', 'Take a tiny puff'],
      ['split', 'Hít ngoài sân', 'Inhale outdoors']
    ], 0,
      q('Giả sử có bạn rủ hít khí trong quả bóng heli cho giọng nói cao lên vui tai. Con làm gì?',
        'Suppose a friend dares you to inhale gas from a helium balloon for a squeaky voice. What do you do?'),
      q('Không bao giờ hít khí bóng bay, kể cả heli. Heli đẩy hết oxygen ra khỏi phổi, dễ gây ngạt.',
        'Never inhale balloon gas, even helium. Helium pushes oxygen out of your lungs and risks suffocation.')),
    sCase('b3', [
      ['tie', 'Buộc, không thả', 'Tie, do not let'],
      ['wire', 'Thả từng quả', 'Release slowly'],
      ['bunch', 'Thả cả chùm', 'Release all now']
    ], 0,
      q('Giả sử sân trước có đường dây điện trần và trên tay con có bóng bay màng tráng kim. Con làm gì?',
        'Suppose overhead power lines cross the yard while you hold foil balloons. What should you do?'),
      q('Giữ chặt dây, không thả bóng gần dây điện vì màng tráng kim vướng dây có thể gây chập điện.',
        'Hold the string and never release balloons near power lines; foil touching lines can cause short circuits.')),
    sCase('b4', [
      ['tank', 'Tự mở van bơm', 'Open valve alone'],
      ['adult', 'Gọi người lớn', 'Tell an adult'],
      ['puff', 'Ngửi thử khí', 'Sniff the gas']
    ], 1,
      q('Giả sử trong góc kho có bình khí nén lạ, bạn rủ tự mở van bơm bóng chơi. Con làm gì?',
        'Suppose an unlabelled gas cylinder sits in a storeroom and a friend wants to fill balloons. What do you do?'),
      q('Không tự mở bình khí hay ngửi thử; tránh xa ngay và gọi người lớn xử lí.',
        'Never open gas cylinders or sniff unknown gas; step back at once and tell an adult.')),
    sCase('b5', [
      ['bunch', 'Lại gần xem kĩ', 'Walk up closer'],
      ['step', 'Tránh xa ngay', 'Stay far away'],
      ['tie', 'Xin cầm giúp', 'Offer to hold']
    ], 1,
      q('Giả sử có người cầm chùm bóng lớn không rõ khí đứng ngay cạnh người hút thuốc lá. Con làm gì?',
        'Suppose someone holds a huge bunch of unknown balloons right beside a lit cigarette. What do you do?'),
      q('Tàn thuốc lá đủ làm hydrogen bén lửa nổ cả chùm. Cần tránh xa ngay và báo người lớn.',
        'A glowing cigarette can ignite hydrogen in a big bunch. Step far away at once and alert an adult.')),
    sCase('b6', [
      ['bunch', 'Buộc chùm to', 'Tie bigger bunch'],
      ['lamp', 'Đẩy sát đèn', 'Push near lamps'],
      ['split', 'Tách ít, xa đèn', 'Split, far lamps']
    ], 2,
      q('Giả sử cả chùm bóng bay lớn bị buộc chung ngay sát chùm đèn sân khấu nóng rực. Nên xử lí thế nào?',
        'Suppose a large bunch of balloons is tied right beneath hot stage lamps. What should be done?'),
      q('Không buộc chùm to và không để gần đèn nóng; cần tách ít quả và đưa ra chỗ thoáng, xa nguồn nhiệt.',
        'Avoid big bunches and hot lamps; split into fewer balloons and move them to open air away from heat.'))
  ];

  var GAMES = [
    {
      id: 'lift', task: 'c8bl-t1',
      name: q('Quả nào kéo được nặng hơn?', 'Which balloon lifts more?'),
      rule: q('Mỗi mol không khí nặng khoảng 29 g, H₂ nặng 2 g, He nặng 4 g. Lấy không khí trừ khí trong bóng, rồi trừ vỏ. Con lấy giấy nháp ra tính nhé.',
        'One mole of air weighs about 29 g, H₂ is 2 g, He is 4 g. Subtract gas inside from air, then subtract the shell. Grab scratch paper to work it out.'),
      cases: LIFTS
    },
    {
      id: 'safety', task: 'c8bl-t2',
      name: q('Làm gì với chùm bóng?', 'What to do with the balloons?'),
      rule: q('Đọc tình huống giả sử về bóng bay rồi chọn một trong ba việc A, B, C an toàn nhất.',
        'Read the made-up balloon situation and pick the safest action among A, B, or C.'),
      cases: SAFETY
    }
  ];

  var NEED = 4;

  function drawLift(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    var la = netLift(c.a), lb = netLift(c.b);
    if (done) {
      if (c.answer === 0) s += '<rect class="best" x="8" y="8" width="168" height="264" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
      else if (c.answer === 1) s += '<rect class="best" x="224" y="8" width="168" height="264" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
      else s += '<rect class="best" x="8" y="8" width="384" height="264" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    var pair = [
      { cx: 92, name: 'A', b: c.a, lift: la },
      { cx: 308, name: 'B', b: c.b, lift: lb }
    ];
    pair.forEach(function (it) {
      var rx = Math.round(22 + it.b.mol * 36), ry = Math.round(24 + it.b.mol * 36);
      var fill = it.b.gas === 'H2' ? H2_FILL : HE_FILL;
      var col = it.b.gas === 'H2' ? AMBER : BLUE;
      s += KL.svg.t(it.cx, 30, it.name, it.name, { size: 22, weight: 800, fill: INK });
      s += balloon(it.cx, 96, rx, ry, fill, col, 10);
      s += KL.svg.t(it.cx, 104, gLabel(it.b.gas), gLabel(it.b.gas), { size: 22, weight: 800, fill: INK });
      if (!done) {
        s += KL.svg.t(it.cx, 186, nbVi(fmtVi(it.b.mol) + ' mol'), nbEn(fmtEn(it.b.mol) + ' mol'), { size: 22, weight: 700, fill: INK });
      } else {
        s += '<g class="found">' +
          KL.svg.t(it.cx, 186, nbVi('kéo ' + fmtVi(it.lift) + ' g'), nbEn('lifts ' + fmtEn(it.lift) + ' g'),
            { size: 22, weight: 800, fill: GREEN }) +
          '</g>';
      }
      s += KL.svg.t(it.cx, 236, nbVi('vỏ ' + fmtVi(it.b.shell) + ' g'), nbEn('shell ' + fmtEn(it.b.shell) + ' g'),
        { size: 22, weight: 700, fill: SLATE });
    });
    if (!done) {
      s += KL.svg.t(200, 106, '?', '?', { size: 28, weight: 800, fill: RED });
    } else {
      s += '<g class="found">' +
        KL.svg.t(200, 106, c.answer === 0 ? '>' : c.answer === 1 ? '<' : '=',
          c.answer === 0 ? '>' : c.answer === 1 ? '<' : '=', { size: 28, weight: 800, fill: GREEN }) +
        '</g>';
    }
    return s;
  }

  function drawSafety(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(24, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(64, yc, row[0]) +
        KL.svg.t(224, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'lift' ? drawLift(c, done) : drawSafety(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-balloon-lift-w', '.c8bl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bl .wk-seg{flex-wrap:wrap}.c8bl .wk-seg button{min-height:46px;min-width:48px}.c8bl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bl'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 280, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, M_AIR: M_AIR, GAS_M: GAS_M, netLift: netLift, LIFTS: LIFTS, SAFETY: SAFETY, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, balloon: balloon, flame: flame,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-balloon-lift/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
