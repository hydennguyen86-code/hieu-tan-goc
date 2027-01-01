/* Widget for c8-rust-concrete: (1) predicting whether a made-up change to a baseline concrete
 * column (10 years old, outdoors, 1 km from the sea) makes the steel inside rust slower, about
 * the same, or faster; (2) sorting substances around concrete and sea air into A. Oxide, B. Base,
 * or C. Salt. Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km|g|mol|năm|tuần|ngày|giờ|câu|khối|mẻ|lần|ô|thanh|đĩa|cái)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km|g|mol|years?|weeks?|days?|h|cases?|blocks?|times?|bars?|dishes?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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
    SURF = '#0284c7', SKY = '#e0f2fe', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', CONC = '#e2e8f0', PORE = '#64748b',
    STEEL = '#1e3a8a', RUST = '#c2410c', CO2 = '#f97316', SEA = '#0284c7';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Light-grey concrete block with dark-grey pores. */
  function concreteBlock(x, y, w, h, dense) {
    var s = rect(x, y, w, h, CONC, SLATE, 2, 6);
    var pts = dense
      ? [[0.24, 0.25], [0.76, 0.3], [0.5, 0.72]]
      : [[0.18, 0.2], [0.46, 0.18], [0.78, 0.24], [0.24, 0.5], [0.72, 0.52], [0.3, 0.8], [0.64, 0.78], [0.85, 0.68]];
    pts.forEach(function (p) {
      s += dot(x + w * p[0], y + h * p[1], dense ? 1.8 : 2.5, PORE);
    });
    return s;
  }

  /** Dark-blue steel rebar with optional orange-brown rust sheath and red crack. */
  function rebar(x, y, w, h, opts) {
    opts = opts || {};
    var s = '';
    if (opts.rust) {
      var pad = opts.thick ? 6 : 3.5;
      s += rect(x - pad, y - pad, w + pad * 2, h + pad * 2, RUST, '#9a3412', 1.4, 6);
    }
    s += rect(x, y, w, h, STEEL, '#172554', 1.5, 4);
    if (opts.film) {
      s += rect(x - 2, y - 2, w + 4, h + 4, 'none', '#38bdf8', 2.2, 5);
    }
    return s;
  }

  /** Red jagged crack line. */
  function crackLine(x, y, dx, dy) {
    return path('M' + r1(x) + ',' + r1(y) +
      ' L' + r1(x + dx * 0.35 + 4) + ',' + r1(y + dy * 0.35 - 3) +
      ' L' + r1(x + dx * 0.7 - 4) + ',' + r1(y + dy * 0.7 + 3) +
      ' L' + r1(x + dx) + ',' + r1(y + dy), RED, 3, ' stroke-linecap="round" stroke-linejoin="round"');
  }

  /** Small orange CO2 dots. */
  function co2Dots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 3.5, CO2, '#c2410c'); }).join('');
  }

  /** Small white sea-salt squares with slate stroke. */
  function saltSquares(pts) {
    return pts.map(function (p) { return rect(p[0] - 3.5, p[1] - 3.5, 7, 7, '#ffffff', '#475569', 1.3, 1); }).join('');
  }

  /** Blue sea waves strip. */
  function seaWaves(x, y, w) {
    var d = 'M' + r1(x) + ',' + r1(y);
    var seg = w / 4;
    for (var i = 0; i < 4; i++) {
      d += ' Q' + r1(x + seg * (i + 0.25)) + ',' + r1(y - 6) + ' ' + r1(x + seg * (i + 0.5)) + ',' + r1(y) +
        ' Q' + r1(x + seg * (i + 0.75)) + ',' + r1(y + 6) + ' ' + r1(x + seg * (i + 1)) + ',' + r1(y);
    }
    return path(d, SEA, 3, ' stroke-linecap="round"') +
      path(d.replace(/,/g, function (m) { return m; }), 'none', 0);
  }

  function waterDrops(pts) {
    return pts.map(function (p) {
      return '<path d="M' + r1(p[0]) + ',' + r1(p[1] - 6) +
        ' Q' + r1(p[0] + 5) + ',' + r1(p[1] + 2) + ' ' + r1(p[0]) + ',' + r1(p[1] + 6) +
        ' Q' + r1(p[0] - 5) + ',' + r1(p[1] + 2) + ' ' + r1(p[0]) + ',' + r1(p[1] - 6) +
        ' Z" fill="#38bdf8" stroke="' + BLUE + '" stroke-width="1.2"/>';
    }).join('');
  }

  /** Left-side picture for Game 1 (before guess only — shows event, NOT rust result). */
  function colCasePic(kind) {
    var s = rect(16, 20, 168, 144, SKY, LINE, 2, 10);
    if (kind === 'paintWin') {
      s += concreteBlock(30, 36, 46, 112, false);
      s += rect(96, 46, 68, 72, '#fef9c3', '#92400e', 2, 4);
      s += path('M130,46 V118 M96,82 H164', '#92400e', 1.8);
      s += rect(140, 124, 24, 14, BLUE, LINE, 1.4, 3);
    } else if (kind === 'dense') {
      s += concreteBlock(56, 34, 88, 116, true);
      s += rebar(93, 44, 14, 96, { film: true });
    } else if (kind === 'inland') {
      s += concreteBlock(34, 36, 52, 112, false);
      /* Distant green hills */
      s += '<path d="M96,148 Q126,96 154,148 Z" fill="#86efac" stroke="' + GREEN + '" stroke-width="1.6"/>';
      s += '<path d="M126,148 Q154,108 178,148 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1.6"/>';
    } else if (kind === 'saltWind') {
      s += concreteBlock(112, 34, 56, 116, false);
      s += seaWaves(24, 142, 82);
      s += path('M28,62 H98 M24,84 H94 M30,106 H100', SURF, 2.4, ' stroke-linecap="round"');
      s += saltSquares([[48, 56], [76, 76], [60, 98], [90, 64], [86, 108]]);
    } else if (kind === 'deepCrack') {
      s += concreteBlock(54, 34, 92, 116, false);
      s += rebar(93, 44, 14, 96, {});
      s += crackLine(54, 88, 40, 4);
      s += co2Dots([[34, 78], [44, 92], [38, 104]]);
    } else {
      /* bulb */
      s += concreteBlock(34, 36, 48, 112, false);
      s += path('M134,20 V54', LINE, 2);
      s += dot(134, 68, 16, '#fef08a', AMBER);
      s += rect(127, 48, 14, 9, SLATE, LINE, 1.4, 2);
    }
    return s;
  }

  /* ---------- Game 1: Faster or slower rusting? Answers: [1, 0, 0, 2, 2, 1] ---------- */
  var RUST_OPTS = [
    q('Chậm hơn', 'Slower'),
    q('Gần như vẫn thế', 'About the same'),
    q('Mau hơn', 'Faster')
  ];
  var RUST_SHORT = [
    q('Chậm hơn', 'Slower'),
    q('Gần như cũ', 'About same'),
    q('Mau hơn', 'Faster')
  ];
  function rCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'rust', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: RUST_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var RUST_CASES = [
    rCase('r1', 'paintWin', 'Sơn cửa sổ', 'Paint window', 1,
      q('Giả sử nhà sơn lại cánh cửa sổ gần cột mẫu bằng màu mới. Sắt trong cột rỉ mau hay chậm hơn?',
        'Suppose the window beside the model column is painted a new colour. Does the steel inside rust faster or slower?'),
      q('Sơn cánh cửa sổ không đổi lượng khí CO₂, muối hay hơi ẩm thấm vô cột, nên tốc độ rỉ gần như vẫn thế.',
        'Painting a window does not change CO₂, salt or moisture entering the column, so rusting stays about the same.')),
    rCase('r2', 'dense', 'Bê tông đặc', 'Dense mix', 0,
      q('Giả sử cột được đổ bằng bê tông đặc hơn, ít lỗ nhỏ hơn cột mẫu. Sắt trong cột rỉ ra sao?',
        'Suppose the column uses denser concrete with fewer tiny pores than the model. How fast does the steel rust?'),
      q('Ít lỗ nhỏ hơn thì khí CO₂, muối và hơi ẩm khó thấm vô hơn, nên sắt rỉ chậm hơn.',
        'Fewer pores slow CO₂, salt and moisture moving in, so the steel rusts slower.')),
    rCase('r3', 'inland', 'Cách biển xa', '100 km inland', 0,
      q('Giả sử cột giống hệt cột mẫu nhưng nằm cách biển 100 km. Sắt trong cột rỉ ra sao?',
        'Suppose an identical column stands 100 km inland from the sea. How fast does the steel rust?'),
      q('Xa biển nên gió hầu như không mang hơi muối tạt vô cột, nên sắt rỉ chậm hơn.',
        'Far from the sea, wind brings almost no sea salt onto the column, so the steel rusts slower.')),
    rCase('r4', 'saltWind', 'Gió muối tạt', 'Sea salt wind', 2,
      q('Giả sử gió biển mang hơi muối tạt thẳng vô mặt cột mẫu quanh năm. Sắt trong cột rỉ ra sao?',
        'Suppose sea wind carries salt spray straight onto the model column year-round. How fast does the steel rust?'),
      q('Nhiều muối biển và hơi ẩm thấm vô cột làm hư lớp màng che sớm hơn, nên sắt rỉ mau hơn.',
        'Extra sea salt and moisture soak in and damage the protective layer sooner, so steel rusts faster.')),
    rCase('r5', 'deepCrack', 'Nứt tới sắt', 'Deep crack', 2,
      q('Giả sử cột mẫu bị va đập tạo vết nứt sâu tới tận thanh sắt. Sắt bên trong rỉ ra sao?',
        'Suppose an impact leaves a crack reaching all the way to the steel bar. How fast does the steel rust?'),
      q('Khí CO₂, muối, oxygen và hơi ẩm đi thẳng theo khe nứt tới sắt, nên sắt rỉ mau hơn.',
        'CO₂, salt, oxygen and moisture reach the steel directly through the crack, so it rusts faster.')),
    rCase('r6', 'bulb', 'Đổi bóng đèn', 'Swap bulb', 1,
      q('Giả sử hành lang đổi bóng đèn treo trên trần gần cột mẫu sang bóng sáng hơn. Sắt trong cột rỉ ra sao?',
        'Suppose the hallway ceiling lamp near the model column is swapped for a brighter bulb. How fast does the steel rust?'),
      q('Ánh đèn không đổi lượng khí CO₂, muối hay hơi ẩm thấm vô bê tông, nên sắt rỉ gần như vẫn thế.',
        'Lamp light does not change CO₂, salt or moisture entering concrete, so rusting stays about the same.'))
  ];

  /* ---------- Game 2: Which class is this substance? Answers: [0, 2, 2, 1, 1, 0] ---------- */
  var CHEM_OPTS = [
    q('A. Oxide', 'A. Oxide'),
    q('B. Base', 'B. Base'),
    q('C. Muối', 'C. Salt')
  ];
  var CHEM_ROWS = [
    ['A', 'Nhóm oxide', 'Oxide'],
    ['B', 'Nhóm base', 'Base'],
    ['C', 'Nhóm muối', 'Salt']
  ];
  function cCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'chem', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: CHEM_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CHEM_CASES = [
    cCase('f1', 'CO₂ không khí', 'CO₂ in air', 0,
      q('Khí CO₂ trong không khí thấm vô lỗ bê tông thuộc loại chất nào?',
        'CO₂ gas in air soaking into concrete pores belongs to which class?'),
      q('CO₂ gồm oxygen và một nguyên tố khác (carbon), nên thuộc nhóm oxide.',
        'CO₂ contains oxygen and one other element (carbon), so it is an oxide.')),
    cCase('f2', 'CaCO₃ lỗ nhỏ', 'CaCO₃ in pores', 2,
      q('Chất CaCO₃ sinh ra trong lỗ bê tông thuộc loại chất nào?',
        'CaCO₃ formed inside concrete pores belongs to which class?'),
      q('CaCO₃ tạo thành khi oxide acid CO₂ gặp base Ca(OH)₂, thuộc nhóm muối.',
        'CaCO₃ forms when acidic oxide CO₂ meets base Ca(OH)₂, so it is a salt.')),
    cCase('f3', 'NaCl gió biển', 'NaCl sea spray', 2,
      q('Chất NaCl có trong gió biển thuộc loại chất nào?',
        'NaCl carried in sea spray belongs to which class?'),
      q('NaCl là muối ăn quen thuộc có trong nước biển, thuộc nhóm muối.',
        'NaCl is common table salt found in seawater, belonging to salts.')),
    cCase('f4', 'Ca(OH)₂ mới', 'Fresh Ca(OH)₂', 1,
      q('Chất Ca(OH)₂ có sẵn trong lỗ bê tông mới thuộc loại chất nào?',
        'Ca(OH)₂ present in fresh concrete pores belongs to which class?'),
      q('Ca(OH)₂ có kim loại Ca gắn với nhóm OH, làm pH cao, thuộc nhóm base.',
        'Ca(OH)₂ pairs metal Ca with OH groups and raises pH, so it is a base.')),
    cCase('f5', 'NaOH bê tông', 'Trace NaOH', 1,
      q('Chất NaOH có một chút trong bê tông thuộc loại chất nào?',
        'Trace NaOH present inside concrete belongs to which class?'),
      q('NaOH có kim loại Na gắn với nhóm OH, thuộc nhóm base tan.',
        'NaOH pairs metal Na with an OH group, so it is a soluble base.')),
    cCase('f6', 'Fe₂O₃ rỉ sắt', 'Fe₂O₃ in rust', 0,
      q('Chất Fe₂O₃ có trong lớp rỉ sắt nâu thuộc loại chất nào?',
        'Fe₂O₃ found in brown rust belongs to which class?'),
      q('Fe₂O₃ gồm oxygen và một nguyên tố khác (sắt Fe), nên thuộc nhóm oxide.',
        'Fe₂O₃ contains oxygen and one other element (iron Fe), so it is an oxide.'))
  ];

  var GAMES = [
    {
      id: 'rust', task: 'c8gb-t1',
      name: q('Sắt bên trong rỉ mau hay chậm?', 'Does the steel rust faster or slower?'),
      rule: q('Cột mẫu giả sử 10 tuổi, ngoài trời, cách biển 1 km. Mỗi ca đổi đúng một thứ; đoán sắt trong cột rỉ mau hay chậm hơn.',
        'Supposed model column: 10 years old, outdoors, 1 km from the sea. Each case changes one thing; predict rusting speed.'),
      cases: RUST_CASES
    },
    {
      id: 'chem', task: 'c8gb-t2',
      name: q('Chất này thuộc loại nào?', 'Which class is this substance?'),
      rule: q('Đọc từng chất liên quan tới bê tông gần biển rồi xếp loại: A. Oxide, B. Base hay C. Muối.',
        'Read each substance around seaside concrete and sort it: A. Oxide, B. Base, or C. Salt.'),
      cases: CHEM_CASES
    }
  ];

  var NEED = 4;

  function drawRust(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += colCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'slower' : c.answer === 1 ? 'same' : 'faster';
      s += '<g class="found" data-state="' + st + '">';
      s += concreteBlock(254, 32, 92, 116, c.answer === 0);
      if (c.answer === 0) {
        s += rebar(293, 42, 14, 96, { film: true });
      } else if (c.answer === 1) {
        s += rebar(293, 42, 14, 96, { rust: true });
      } else {
        s += rebar(293, 42, 14, 96, { rust: true, thick: true });
        s += crackLine(307, 74, 38, -8) + crackLine(254, 102, 34, 6);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Rỉ ra sao?', 'Rust speed?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = RUST_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawChem(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    CHEM_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += rect(22, yc - 20, 40, 40, SKY, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + CHEM_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'rust' ? drawRust(c, done) : drawChem(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-rust-concrete-w', '.c8gb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8gb .wk-seg{flex-wrap:wrap}.c8gb .wk-seg button{min-height:46px;min-width:48px}.c8gb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8gb'), redraw = [];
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
      var c = now();
      pic.setAttribute('viewBox', c.game === 'rust' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, RUST_CASES: RUST_CASES, CHEM_CASES: CHEM_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      concreteBlock: concreteBlock, rebar: rebar, crackLine: crackLine,
      co2Dots: co2Dots, saltSquares: saltSquares, seaWaves: seaWaves, waterDrops: waterDrops,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-rust-concrete/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
