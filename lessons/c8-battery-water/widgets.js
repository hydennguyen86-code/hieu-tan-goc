/* Widget for c8-battery-water: (1) whether a made-up change to a baseline workshop battery cell
 * (400 g of 35% acid solution, fully charged and resting) makes the acid more dilute, unchanged,
 * or more concentrated; (2) sorting descriptions into A. Solute, B. Solvent, or C. Mass percent.
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG
 * drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|mm|L|lít|%|tháng|ngày|năm|phút|bình|ngăn|can|lần|câu|vạch)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mg|mm|L|litres?|%|months?|days?|years?|min|minutes?|batteries?|cells?|jugs?|times?|cases?|marks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    NAVY = '#1e3a8a', SURF = '#0284c7', LIQ = '#bae6fd', LIQ_PALE = '#e0f2fe',
    GREEN = '#16a34a', RED = '#dc2626', ORANGE = '#f97316', AMBER = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      '#15803d', 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Six-cell wet battery box with translucent dark-grey shell, top caps, grey plates,
   * light-blue solution, orange acid dots, and green (high) / red (low) level lines. */
  function batteryBox(x, y, w, h, opts) {
    opts = opts || {};
    var level = typeof opts.level === 'number' ? opts.level : 0.65;
    var s = rect(x, y + 10, w, h - 10, '#f8fafc', LINE, 2.4, 8);
    /* Six top caps */
    var capN = 6, cw = (w - 16) / capN;
    for (var i = 0; i < capN; i++) {
      s += rect(x + 8 + i * cw + 2, y + 2, Math.max(6, cw - 4), 10, '#cbd5e1', LINE, 1.4, 2);
    }
    /* Liquid fill */
    var lh = Math.max(10, (h - 24) * level);
    var ly = y + h - 4 - lh;
    s += rect(x + 4, ly, w - 8, lh, LIQ, null, 0, 4);
    /* Optional low first cell: drawn under the plates and level lines */
    if (opts.lowCell) s += rect(x + 4, ly, (w - 20) / 5 + 4, lh - 12, '#f8fafc', null, 0, 0);
    /* Vertical grey plates inside */
    var plates = 6;
    for (var p = 0; p < plates; p++) {
      var px = x + 10 + ((w - 20) * p) / (plates - 1);
      s += rect(px - 2, y + 28, 4, h - 38, SLATE, null, 0, 1);
    }
    /* Orange acid dots inside solution */
    var dots = opts.dots || 6;
    for (var d = 0; d < dots; d++) {
      var dx = x + 14 + ((w - 28) * (d + 0.5)) / dots;
      var dy = ly + 6 + ((lh - 12) * ((d * 37) % 10)) / 10;
      if (!(opts.lowCell && d === 0)) s += dot(dx, dy, 2.6, ORANGE, '#9a3412');
    }
    /* High (green) and low (red) level lines */
    var yHigh = y + 24;
    var yLow = y + h - 28;
    s += path('M' + r1(x + 3) + ',' + r1(yHigh) + ' H' + r1(x + w - 3), GREEN, 2, ' stroke-dasharray="4 3"');
    s += path('M' + r1(x + 3) + ',' + r1(yLow) + ' H' + r1(x + w - 3), RED, 2, ' stroke-dasharray="4 3"');
    return s;
  }

  /** White distilled-water jug with dark-blue outline. */
  function waterJug(x, y, w, h) {
    var s = rect(x, y + 12, w, h - 12, '#ffffff', NAVY, 2.4, 8);
    s += rect(x + w * 0.28, y + 2, w * 0.44, 12, '#e0f2fe', NAVY, 2, 3);
    s += path('M' + r1(x + w) + ',' + r1(y + 22) + ' Q' + r1(x + w + 12) + ',' + r1(y + h * 0.5) + ' ' + r1(x + w) + ',' + r1(y + h - 18), NAVY, 3);
    s += dot(x + w * 0.5, y + h * 0.58, 7, LIQ, SURF);
    return s;
  }

  /** Left-side action picture for Game 1 (before guess only). */
  function concCasePic(kind) {
    if (kind === 'wipe') {
      return batteryBox(36, 48, 124, 108, { level: 0.7, dots: 6 }) +
        rect(54, 22, 64, 18, '#fef08a', AMBER, 1.8, 5);
    }
    if (kind === 'add50') {
      return batteryBox(24, 62, 102, 96, { level: 0.65, dots: 6 }) +
        waterJug(132, 24, 46, 62) +
        path('M130,52 Q114,56 108,70', SURF, 3, ' stroke-linecap="round"');
    }
    if (kind === 'rain30') {
      return batteryBox(36, 64, 124, 94, { level: 0.65, dots: 6 }) +
        dot(78, 34, 4, SURF) + dot(100, 44, 4, SURF) + dot(122, 32, 4, SURF) + dot(92, 56, 4, SURF);
    }
    if (kind === 'gas40') {
      return batteryBox(36, 64, 124, 94, { level: 0.6, dots: 6 }) +
        dot(76, 48, 4.5, '#ffffff', SURF) + dot(98, 34, 5, '#ffffff', SURF) + dot(120, 46, 4, '#ffffff', SURF);
    }
    if (kind === 'evap20') {
      return batteryBox(36, 64, 124, 94, { level: 0.6, dots: 6 }) +
        dot(42, 32, 12, '#fde047', AMBER) +
        path('M84,54 Q88,42 84,30 M112,54 Q116,42 112,30', ORANGE, 2.6, ' stroke-linecap="round"');
    }
    /* draw100 */
    return batteryBox(24, 56, 114, 102, { level: 0.65, dots: 6 }) +
      rect(148, 42, 24, 54, '#ffffff', LINE, 2, 4) +
      rect(151, 70, 18, 23, LIQ, null, 0, 2);
  }

  /* ---------- Game 1: How does acid concentration change? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var CONC_OPTS = [
    q('Loãng hơn mẫu', 'More dilute'),
    q('Giữ nguyên', 'Unchanged'),
    q('Đậm hơn mẫu', 'More concentrated')
  ];
  var CONC_SHORT = [
    q('Loãng hơn', 'More dilute'),
    q('Giữ nguyên', 'Same'),
    q('Đậm hơn', 'Stronger')
  ];
  function cCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'conc', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: CONC_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CONC_CASES = [
    cCase('w1', 'wipe', 'Lau vỏ bình', 'Wipe casing', 1,
      q('Giả sử thợ dùng khăn khô lau sạch bụi bám bên ngoài vỏ ngăn bình mẫu. Nồng độ acid bên trong đổi ra sao?',
        'Suppose a mechanic wipes dust off the outside of the model cell casing. How does acid concentration inside change?'),
      q('Lau bên ngoài vỏ bình nên chất tan và dung môi bên trong đều giữ nguyên; nồng độ không đổi.',
        'Wiping the outside leaves both solute and solvent inside unchanged, so concentration stays the same.')),
    cCase('w2', 'add50', 'Châm 50 g', 'Add 50 g', 0,
      q('Giả sử thợ châm thêm 50 g nước cất vô ngăn mẫu rồi khuấy đều. Nồng độ acid đổi ra sao?',
        'Suppose a mechanic adds 50 g of distilled water to the model cell and mixes it. How does acid concentration change?'),
      q('Chất tan (acid) giữ nguyên còn dung môi (nước) tăng thêm, nên dung dịch loãng hơn.',
        'Solute (acid) stays unchanged while solvent (water) increases, so the solution becomes more dilute.')),
    cCase('w3', 'rain30', 'Mưa 30 g', '30 g rain', 0,
      q('Giả sử nút ngăn mẫu bị hở làm 30 g nước mưa lọt vô bên trong. Nồng độ acid đổi ra sao?',
        'Suppose a loose cap lets 30 g of rainwater drip into the model cell. How does acid concentration change?'),
      q('Chất tan giữ nguyên còn dung môi tăng thêm 30 g nước, nên dung dịch loãng hơn.',
        'Solute stays unchanged while solvent gains 30 g of water, so the solution becomes more dilute.')),
    cCase('w4', 'gas40', 'Khí 40 g', '40 g gas', 2,
      q('Giả sử sạc thêm thật lâu làm 40 g nước tách thành khí thoát ra lỗ thông hơi. Nồng độ acid đổi ra sao?',
        'Suppose long charging turns 40 g of water into gas escaping through the vents. How does acid concentration change?'),
      q('Chất tan giữ nguyên còn dung môi giảm mất 40 g nước, nên dung dịch đậm hơn.',
        'Solute stays unchanged while solvent loses 40 g of water, so the solution becomes more concentrated.')),
    cCase('w5', 'evap20', 'Hơi 20 g', '20 g evap', 2,
      q('Giả sử để bình ở chỗ nóng làm 20 g nước bay hơi ra ngoài. Nồng độ acid đổi ra sao?',
        'Suppose leaving the battery in a hot spot evaporates 20 g of water. How does acid concentration change?'),
      q('Chất tan giữ nguyên còn dung môi giảm 20 g vì bay hơi, nên dung dịch đậm hơn.',
        'Solute stays unchanged while solvent drops by 20 g from evaporation, so the solution becomes more concentrated.')),
    cCase('w6', 'draw100', 'Hút 100 g', 'Draw 100 g', 1,
      q('Giả sử thợ dùng ống hút bớt 100 g dung dịch đã trộn đều ra khỏi ngăn mẫu. Nồng độ phần còn lại đổi ra sao?',
        'Suppose a mechanic draws out 100 g of the well-mixed solution from the model cell. How does the remaining concentration change?'),
      q('Dung dịch trộn đều nên cả chất tan và dung môi đều giảm theo đúng tỉ lệ; nồng độ phần còn lại giữ nguyên.',
        'Because the solution is uniform, solute and solvent decrease in the same ratio, so concentration stays unchanged.'))
  ];

  /* ---------- Game 2: What role does it play? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var ROLE_OPTS = [
    q('A. Chất tan', 'A. Solute'),
    q('B. Dung môi', 'B. Solvent'),
    q('C. Nồng độ phần trăm', 'C. Mass percent')
  ];
  var ROLE_ROWS = [
    ['A', 'Chất tan', 'Solute'],
    ['B', 'Dung môi', 'Solvent'],
    ['C', 'Nồng độ phần trăm', 'Mass percent']
  ];
  function rCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'role', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: ROLE_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var ROLE_CASES = [
    rCase('r1', 'sulfuric acid trong nước', 'sulfuric acid in water', 0,
      q('“Sulfuric acid nằm trong nước của bình” đóng vai trò gì?',
        'What role does “sulfuric acid dissolved in the battery water” play?'),
      q('Sulfuric acid được hoà tan trong nước nên đóng vai trò chất tan.',
        'Sulfuric acid is dissolved in water, so it is the solute.')),
    rCase('r2', 'số 34% trên phiếu đo', '34% on test slip', 2,
      q('“Số 34% ghi trên phiếu đo của bình sạc đầy” là đại lượng nào?',
        'What is “the 34% figure written on a full-charge test slip”?'),
      q('Số 34% cho biết tỉ lệ phần trăm khối lượng acid trong dung dịch, tức là nồng độ phần trăm.',
        'The 34% figure states the mass percentage of acid in the solution—its mass percent concentration.')),
    rCase('r3', 'gam acid / 100 g dd', 'g acid / 100 g sol.', 2,
      q('Đại lượng “cho biết trong 100 g dung dịch có mấy gam acid” là gì?',
        'Which quantity “tells how many grams of acid are in 100 g of solution”?'),
      q('Số gam chất tan có trong 100 g dung dịch chính là nồng độ phần trăm.',
        'Grams of solute per 100 g of solution is the definition of mass percent concentration.')),
    rCase('r4', 'nước cất trong bình', 'distilled water inside', 1,
      q('“Nước cất nằm trong bình ắc quy” đóng vai trò gì?',
        'What role does “distilled water inside the battery” play?'),
      q('Nước cất hoà tan sulfuric acid tạo thành dung dịch nên là dung môi.',
        'Distilled water dissolves sulfuric acid to make the solution, so it is the solvent.')),
    rCase('r5', 'phần tách thành khí', 'part turning to gas', 1,
      q('“Phần tách thành khí hydrogen và oxygen khi sạc” là phần nào của dung dịch?',
        'Which part of the solution “splits into hydrogen and oxygen gases during charging”?'),
      q('Khi sạc, một phần nước (dung môi) tách thành khí hydrogen và oxygen rồi thoát ra ngoài.',
        'During charging, part of the water (the solvent) splits into hydrogen and oxygen gases.')),
    rCase('r6', 'phần hầu như ở lại', 'part mostly staying', 0,
      q('“Phần hầu như ở lại trong bình khi mực dung dịch cạn” là phần nào?',
        'Which part “mostly stays inside the battery when the liquid runs low”?'),
      q('Khi nước bay hơi hay tách khí, sulfuric acid (chất tan) hầu như vẫn ở lại trong bình.',
        'As water evaporates or turns to gas, sulfuric acid (the solute) mostly stays behind.'))
  ];

  var GAMES = [
    {
      id: 'conc', task: 'c8bw-t1',
      name: q('Nồng độ acid đổi ra sao?', 'How does acid concentration change?'),
      rule: q('Ngăn mẫu giả sử ở xưởng: 400 g dung dịch acid 35%, đã sạc đầy và để yên. Mỗi ca đổi một thứ; đoán nồng độ đổi sao.',
        'Made-up workshop cell: 400 g of 35% acid solution, fully charged and resting. Each case changes one thing; predict concentration.'),
      cases: CONC_CASES
    },
    {
      id: 'role', task: 'c8bw-t2',
      name: q('Nó đóng vai gì?', 'What role does it play?'),
      rule: q('Đọc từng mô tả trong bình ắc quy rồi chọn: A. Chất tan, B. Dung môi, hay C. Nồng độ phần trăm.',
        'Read each battery clue and pick: A. Solute, B. Solvent, or C. Mass percent.'),
      cases: ROLE_CASES
    }
  ];

  var NEED = 4;

  function drawConc(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += concCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'dilute' : c.answer === 1 ? 'same' : 'strong';
      var dots = c.answer === 0 ? 4 : c.answer === 1 ? 6 : 9;
      var barW = c.answer === 0 ? 38 : c.answer === 1 ? 86 : 138;
      var barCol = c.answer === 0 ? BLUE : c.answer === 1 ? SLATE : RED;
      s += '<g class="found" data-state="' + st + '">';
      s += batteryBox(242, 22, 116, 94, { level: c.answer === 0 ? 0.78 : c.answer === 2 ? 0.45 : 0.65, dots: dots });
      s += rect(226, 126, 148, 26, '#ffffff', SLATE, 2, 6) +
        rect(226, 126, barW, 26, barCol, null, 0, 6, ' class="conc-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đậm / loãng?', 'Strong / weak?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = CONC_SHORT[c.answer];
      var rCol = c.answer === 0 ? BLUE : c.answer === 1 ? '#15803d' : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawRole(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    ROLE_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? '#15803d' : INK;
      s += rect(22, yc - 20, 40, 40, LIQ_PALE, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + ROLE_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'conc' ? drawConc(c, done) : drawRole(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-battery-water-w', '.c8bw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8bw .wk-seg{flex-wrap:wrap}.c8bw .wk-seg button{min-height:46px;min-width:48px}.c8bw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8bw'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'conc' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, CONC_CASES: CONC_CASES, ROLE_CASES: ROLE_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      batteryBox: batteryBox, waterJug: waterJug,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-battery-water/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
