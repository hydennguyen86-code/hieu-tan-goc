/* Widget for c8-gas-alarm: (1) whether a gas released in a still test room rises, stays near
 * air (29 g/mol), or sinks; (2) identifying whether a given number or phrase is molar mass (A),
 * number of moles (B), or relative density (C). Every guess comes before its result; only the
 * first guess of each case counts. Pure SVG drawing helpers are exported on mount.model.draw
 * for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|L|cm|s|giây|phút|lần|tuần|câu|mol|°C|bar)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g\/mol|g|kg|L|cm|s|sec|seconds?|minutes?|min|times?|trials?|weeks?|cases?|sentences?|mol|°C|bar)(?![a-z²³])/g, '$1\u00a0$2');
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
    NAVY = '#1e3a8a', SURF = '#0284c7', MIST = '#e0f2fe', AIR = '#93c5fd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    FLOOR = '#d6b892', FLOOR_LINE = '#92400e', ROOM_BG = '#f8fafc';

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
      GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Kitchen or test room frame: grey outline with light-brown floor strip. */
  function roomBox(x, y, w, h) {
    var fh = Math.max(10, Math.round(h * 0.13));
    return rect(x, y, w, h, ROOM_BG, SLATE, 2.2, 8) +
      rect(x + 1, y + h - fh, w - 2, fh - 1, FLOOR, FLOOR_LINE, 1.4, 3);
  }

  /** Dark-blue rounded gas cylinder with small top valve. */
  function gasTank(cx, baseY, w, h) {
    var lx = cx - w / 2, ty = baseY - h;
    var bodyH = h * 0.78, bodyY = baseY - bodyH;
    var neckW = w * 0.34;
    return rect(cx - neckW / 2, ty + 6, neckW, bodyY - ty - 4, SLATE, LINE, 1.6, 3) +
      rect(cx - w * 0.24, ty, w * 0.48, 8, LINE, LINE, 1.4, 3) +
      rect(lx, bodyY, w, bodyH, NAVY, LINE, 2, Math.round(w * 0.26)) +
      path('M' + r1(lx + 4) + ',' + r1(bodyY + bodyH * 0.32) + ' H' + r1(lx + w - 4), '#60a5fa', 2);
  }

  /** White square gas alarm with red border and small indicator dot. */
  function alarmBox(cx, cy, s, opts) {
    opts = opts || {};
    var half = s / 2;
    var out = rect(cx - half, cy - half, s, s, '#ffffff', RED, 2.4, 5) +
      dot(cx, cy, Math.max(3, s * 0.16), opts.lit ? RED : '#94a3b8');
    if (opts.ring) {
      out += path('M' + r1(cx - half - 5) + ',' + r1(cy - 6) + ' Q' + r1(cx - half - 10) + ',' + r1(cy) + ' ' + r1(cx - half - 5) + ',' + r1(cy + 6), RED, 2.2) +
        path('M' + r1(cx + half + 5) + ',' + r1(cy - 6) + ' Q' + r1(cx + half + 10) + ',' + r1(cy) + ' ' + r1(cx + half + 5) + ',' + r1(cy + 6), RED, 2.2);
    }
    return out;
  }

  /** Scatter orange gas dots or light-blue air dots inside a rectangular region. */
  function gasDots(x, y, w, h, kind, count) {
    var col = kind === 'air' ? AIR : ORANGE;
    var stroke = kind === 'air' ? SURF : '#9a3412';
    var n = count || 7;
    var pts = [[0.14, 0.28], [0.34, 0.68], [0.52, 0.24], [0.70, 0.72], [0.86, 0.32], [0.24, 0.48], [0.62, 0.50], [0.82, 0.64], [0.44, 0.80]];
    var s = '';
    for (var i = 0; i < Math.min(n, pts.length); i++) {
      s += dot(x + w * pts[i][0], y + h * pts[i][1], kind === 'air' ? 3.2 : 3.6, col, stroke);
    }
    return s;
  }

  /** Open door icon leading outside. */
  function doorOut(x, y, w, h) {
    return rect(x, y, w, h, '#e2e8f0', LINE, 2, 3) +
      poly(r1(x) + ',' + r1(y) + ' ' + r1(x + w * 0.68) + ',' + r1(y + 6) + ' ' + r1(x + w * 0.68) + ',' + r1(y + h - 6) + ' ' + r1(x) + ',' + r1(y + h), '#ffffff', LINE, 1.8) +
      dot(x + w * 0.52, y + h * 0.52, 2.2, LINE);
  }

  /** Wall switch icon (with optional red cross). */
  function switchBox(cx, cy, s, crossed) {
    var half = s / 2;
    var out = rect(cx - half, cy - half, s, s, '#ffffff', LINE, 2, 4) +
      rect(cx - s * 0.16, cy - s * 0.24, s * 0.32, s * 0.48, '#e2e8f0', LINE, 1.5, 2);
    if (crossed) out += crossMark(cx, cy, half + 4);
    return out;
  }

  /* ---------- Game 1: Does this gas rise or sink? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var FLOAT_OPTS = [
    q('Nhẹ hơn nên bay lên', 'Lighter, so it rises'),
    q('Gần ngang không khí', 'Close to air'),
    q('Nặng hơn nên chìm', 'Heavier, so it sinks')
  ];
  var FLOAT_SHORT = [
    q('Bay lên', 'Rises'),
    q('Ngang nhau', 'Near air'),
    q('Chìm xuống', 'Sinks')
  ];
  function fCase(id, formula, mass, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'float', formula: formula, mass: mass, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: FLOAT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var FLOAT_CASES = [
    fCase('f1', 'N₂', '28', 'Khí N₂ (28)', 'N₂ gas (28)', 1,
      q('Giả sử thả khí nitrogen N₂ (28 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose nitrogen gas N₂ (28 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('28 g/mol rất gần 29 g/mol nên N₂ có khối lượng gần ngang không khí, không bay vút lên mà cũng không chìm nhanh.',
        '28 g/mol is very close to 29 g/mol, so N₂ matches air closely instead of rising fast or sinking.')),
    fCase('f2', 'H₂', '2', 'Khí H₂ (2)', 'H₂ gas (2)', 0,
      q('Giả sử thả khí hydrogen H₂ (2 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose hydrogen gas H₂ (2 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('2 g/mol nhỏ hơn rất nhiều so với 29 g/mol nên H₂ nhẹ hơn hẳn không khí và bay lên phía trên.',
        '2 g/mol is far less than 29 g/mol, so H₂ is much lighter than air and rises toward the top.')),
    fCase('f3', 'He', '4', 'Khí He (4)', 'He gas (4)', 0,
      q('Giả sử thả khí helium He (4 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose helium gas He (4 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('4 g/mol nhỏ hơn hẳn 29 g/mol nên helium nhẹ hơn không khí nhiều và bay lên cao.',
        '4 g/mol is far below 29 g/mol, so helium is much lighter than air and rises upward.')),
    fCase('f4', 'C₃H₈', '44', 'Khí C₃H₈ (44)', 'C₃H₈ gas (44)', 2,
      q('Giả sử thả khí propane C₃H₈ (44 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose propane gas C₃H₈ (44 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('44 g/mol lớn hơn 29 g/mol chừng 1,5 lần nên propane nặng hơn không khí và chìm xuống sát sàn.',
        '44 g/mol is roughly 1.5 times 29 g/mol, so propane is heavier than air and sinks near the floor.')),
    fCase('f5', 'C₄H₁₀', '58', 'C₄H₁₀ · 58', 'C₄H₁₀ (58)', 2,
      q('Giả sử thả khí butane C₄H₁₀ (58 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose butane gas C₄H₁₀ (58 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('58 g/mol gấp đôi 29 g/mol nên butane nặng hơn không khí rõ rệt và chìm xuống thấp.',
        '58 g/mol is double 29 g/mol, so butane is clearly heavier than air and sinks down low.')),
    fCase('f6', 'C₂H₆', '30', 'Khí C₂H₆ (30)', 'C₂H₆ gas (30)', 1,
      q('Giả sử thả khí ethane C₂H₆ (30 g/mol) ở giữa phòng thử lặng gió so với không khí 29 g/mol. Khí này nổi hay chìm?',
        'Suppose ethane gas C₂H₆ (30 g/mol) is released in a still test room with air at 29 g/mol. Does it rise or sink?'),
      q('30 g/mol chỉ nhỉnh hơn 29 g/mol một chút nên ethane gần ngang không khí.',
        '30 g/mol is barely above 29 g/mol, so ethane is nearly the same density as air.'))
  ];

  /* ---------- Game 2: What is this number? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var TERM_OPTS = [
    q('A. Khối lượng mol', 'A. Molar mass'),
    q('B. Số mol', 'B. Number of moles'),
    q('C. Tỉ khối', 'C. Relative density')
  ];
  var TERM_ROWS = [
    ['M', 'Khối lượng mol', 'Molar mass'],
    ['n', 'Số mol', 'Number of moles'],
    ['d', 'Tỉ khối', 'Relative density']
  ];
  function tCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'term', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: TERM_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var TERM_CASES = [
    tCase('t1', 'butane: 58 g/mol', 'butane (58 g/mol)', 0,
      q('Con số “58 g/mol” của khí butane là đại lượng nào?',
        'Which quantity is “58 g/mol” for butane gas?'),
      q('58 g/mol là khối lượng của 1 mol khí butane, tức là khối lượng mol.',
        '58 g/mol is the mass of 1 mole of butane gas, which is its molar mass.')),
    tCase('t2', 'C₃H₈ / kk ≈ 1,5', 'C₃H₈ / air ≈ 1.5', 2,
      q('Con số “chừng 1,5” khi so propane với không khí là đại lượng nào?',
        'Which quantity is “roughly 1.5” when comparing propane with air?'),
      q('Lấy khối lượng mol của propane chia cho không khí (44 : 29 ≈ 1,5) cho ta tỉ khối.',
        'Dividing propane molar mass by air (44 / 29 ≈ 1.5) gives the relative density.')),
    tCase('t3', 'nặng gấp mấy lần', 'how many times heavier', 2,
      q('Đại lượng “cho biết khí nặng gấp mấy lần khí khác” là gì?',
        'Which quantity tells “how many times heavier one gas is than another”?'),
      q('Tỉ khối của khí A đối với khí B cho biết khí A nặng hay nhẹ hơn khí B bao nhiêu lần.',
        'Relative density of gas A to gas B tells how many times heavier or lighter gas A is.')),
    tCase('t4', 'gam ÷ g/mol', 'grams ÷ g/mol', 1,
      q('Phép tính “lấy số gam chia cho khối lượng mol” cho ra đại lượng nào?',
        'Which quantity comes from “dividing grams by molar mass”?'),
      q('Chia khối lượng (gam) cho khối lượng mol (g/mol) cho ra số mol chất đó.',
        'Dividing mass in grams by molar mass in g/mol gives the number of moles.')),
    tCase('t5', '22 g C₃H₈ → 0,5', '22 g C₃H₈ → 0.5', 1,
      q('Con số “0,5” khi nói “22 g propane là 0,5” chỉ đại lượng nào?',
        'Which quantity is “0.5” in “22 g of propane is 0.5”?'),
      q('22 g chia cho 44 g/mol được 0,5 mol, nên 0,5 là số mol của lượng propane đó.',
        '22 g divided by 44 g/mol equals 0.5 mol, so 0.5 is the number of moles.')),
    tCase('t6', 'đơn vị: g/mol', 'unit: g/mol', 0,
      q('Đại lượng “có đơn vị gam trên mol” là gì?',
        'Which quantity has the unit “grams per mole”?'),
      q('Khối lượng mol đo khối lượng của 1 mol chất nên có đơn vị là gam trên mol (g/mol).',
        'Molar mass measures the mass of 1 mole of a substance, so its unit is g/mol.'))
  ];

  var GAMES = [
    {
      id: 'float', task: 'c8hg-t1',
      name: q('Khí này nổi hay chìm?', 'Does this gas rise or sink?'),
      rule: q('Mọi ca đều là phòng thử giả sử lặng gió, không khí khoảng 29 g/mol. Con đoán khí thả ra sẽ bay lên, gần ngang hay chìm.',
        'All cases are made-up still test rooms with air near 29 g/mol. Predict whether the gas rises, stays near air, or sinks.'),
      cases: FLOAT_CASES
    },
    {
      id: 'term', task: 'c8hg-t2',
      name: q('Con số này là gì?', 'What is this number?'),
      rule: q('Đọc từng con số hay mô tả rồi chọn đúng tên: A. Khối lượng mol, B. Số mol, hay C. Tỉ khối.',
        'Read each number or clue and pick the right name: A. Molar mass, B. Number of moles, or C. Relative density.'),
      cases: TERM_CASES
    }
  ];

  var NEED = 4;

  function drawFloat(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    /* Left: gas label card vs air 29 */
    s += rect(18, 22, 166, 62, '#ffffff', SLATE, 2, 10) +
      KL.svg.t(101, 46, c.formula + ': ' + c.mass, c.formula + ' (' + c.mass + ')', { size: 22, weight: 800, fill: ORANGE }) +
      rect(18, 98, 166, 62, MIST, SURF, 2, 10) +
      KL.svg.t(101, 122, 'KK ≈ 29', 'Air ≈ 29', { size: 22, weight: 700, fill: BLUE });
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += roomBox(222, 22, 156, 140) +
        KL.svg.t(300, 102, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'rise' : c.answer === 1 ? 'mid' : 'sink';
      s += '<g class="found" data-state="' + st + '">' + roomBox(222, 22, 156, 140);
      if (c.answer === 0) {
        s += gasDots(230, 28, 140, 42, 'gas', 7) + gasDots(230, 82, 140, 56, 'air', 6);
      } else if (c.answer === 1) {
        s += gasDots(230, 42, 140, 86, 'gas', 6) + gasDots(234, 34, 132, 96, 'air', 6);
      } else {
        s += gasDots(230, 30, 140, 52, 'air', 6) + gasDots(230, 96, 140, 42, 'gas', 7);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nổi hay chìm?', 'Rise or sink?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = FLOAT_SHORT[c.answer];
      var rCol = c.answer === 0 ? BLUE : c.answer === 1 ? SLATE : ORANGE;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawTerm(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    TERM_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += rect(22, yc - 20, 40, 40, MIST, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + TERM_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'float' ? drawFloat(c, done) : drawTerm(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-gas-alarm-w', '.c8hg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8hg .wk-seg{flex-wrap:wrap}.c8hg .wk-seg button{min-height:46px;min-width:48px}.c8hg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8hg'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'float' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, FLOAT_CASES: FLOAT_CASES, TERM_CASES: TERM_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      roomBox: roomBox, gasTank: gasTank, alarmBox: alarmBox,
      gasDots: gasDots, doorOut: doorOut, switchBox: switchBox,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-gas-alarm/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
