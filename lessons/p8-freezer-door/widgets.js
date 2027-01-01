/* Widget for p8-freezer-door: (1) whether a made-up change to a baseline freezer routine
 * (open 10 s, close, pull after 5 s) makes the door easier, about the same, or harder to open;
 * (2) identifying whether a clue describes pressure (A), area (B), or pressing force (C).
 * Every guess comes before its result; only the first guess of each case counts. Pure SVG
 * drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|m²|m|cm|kWh|s|giây|phút|lần|lượt|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (Pa|N|m²|m|cm|kWh|s|sec|seconds?|minutes?|min|times?|trials?|cases?|sentences?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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
    NAVY = '#1e3a8a', SURF = '#0284c7', MIST = '#e0f2fe', COLD = '#3b82f6',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c',
    FREEZER_BG = '#e2e8f0';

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

  /** Upright freezer: light-grey body with dark-blue outline and side handle. */
  function freezerBox(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, opts.inner ? '#eff6ff' : FREEZER_BG, NAVY, 2.6, 8);
    /* Handle on right side unless open */
    if (!opts.open) {
      s += rect(x + w - 12, y + h * 0.34, 6, Math.max(18, h * 0.28), NAVY, null, 0, 3);
    } else {
      /* Slightly ajar door flap on right */
      s += poly(r1(x + w) + ',' + r1(y) + ' ' + r1(x + w + 18) + ',' + r1(y + 8) + ' ' +
        r1(x + w + 18) + ',' + r1(y + h - 8) + ' ' + r1(x + w) + ',' + r1(y + h), '#cbd5e1', NAVY, 2.2);
    }
    if (opts.sticker) {
      s += rect(x + w * 0.22, y + h * 0.2, w * 0.42, h * 0.24, '#fef08a', AMBER, 1.6, 4);
    }
    return s;
  }

  /** Scatter warm (orange) or cold (blue) air particles inside a region. */
  function airDots(x, y, w, h, kind, count) {
    var col = kind === 'warm' ? ORANGE : COLD;
    var stroke = kind === 'warm' ? '#9a3412' : NAVY;
    var n = count || 6;
    var pts = [[0.2, 0.22], [0.74, 0.26], [0.46, 0.5], [0.24, 0.76], [0.76, 0.74], [0.5, 0.24], [0.36, 0.64], [0.64, 0.42]];
    var s = '';
    for (var i = 0; i < Math.min(n, pts.length); i++) {
      s += dot(x + w * pts[i][0], y + h * pts[i][1], 3.4, col, stroke);
    }
    return s;
  }

  /** Pressure gauge: circle with needle (level: 'low', 'mid', 'high'). */
  function gauge(cx, cy, r, level) {
    var ang = level === 'low' ? -2.35 : level === 'high' ? -0.78 : -1.57;
    var nx = cx + Math.cos(ang) * (r * 0.72);
    var ny = cy + Math.sin(ang) * (r * 0.72);
    var col = level === 'low' ? BLUE : level === 'high' ? RED : GREEN;
    return dot(cx, cy, r, '#ffffff', NAVY) +
      path('M' + r1(cx - r * 0.7) + ',' + r1(cy + r * 0.2) + ' A' + r1(r * 0.72) + ',' + r1(r * 0.72) + ' 0 0,1 ' + r1(cx + r * 0.7) + ',' + r1(cy + r * 0.2), '#cbd5e1', 2.4) +
      path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(nx) + ',' + r1(ny), col, 3, ' stroke-linecap="round"') +
      dot(cx, cy, 3, INK);
  }

  /** Left-side action picture for Game 1 (before guess only). */
  function pullCasePic(kind) {
    if (kind === 'sticker') {
      return freezerBox(60, 26, 80, 124, { sticker: true });
    }
    if (kind === 'wait3m') {
      return freezerBox(32, 34, 68, 114) +
        dot(144, 90, 32, '#ffffff', NAVY) +
        path('M144,90 V68 M144,90 L160,98', BLUE, 3.2, ' stroke-linecap="round"') +
        dot(144, 90, 3, INK);
    }
    if (kind === 'peek1s') {
      return freezerBox(48, 28, 72, 122, { open: true }) +
        airDots(126, 62, 38, 56, 'warm', 2);
    }
    if (kind === 'open1m') {
      return freezerBox(36, 28, 76, 122, { open: true }) +
        airDots(118, 36, 56, 108, 'warm', 7);
    }
    if (kind === 'colder') {
      return freezerBox(46, 26, 84, 124, { inner: true }) +
        airDots(54, 34, 66, 108, 'cold', 8) +
        rect(144, 46, 14, 86, '#ffffff', NAVY, 2, 7) +
        rect(147, 104, 8, 25, COLD, null, 0, 3);
    }
    /* flavor */
    return freezerBox(46, 26, 88, 124, { inner: true }) +
      rect(60, 50, 24, 24, '#f9a8d4', LINE, 1.6, 4) +
      rect(94, 50, 24, 24, '#f8fafc', LINE, 1.6, 4) +
      rect(60, 88, 24, 24, '#f8fafc', LINE, 1.6, 4) +
      rect(94, 88, 24, 24, '#f9a8d4', LINE, 1.6, 4);
  }

  /* ---------- Game 1: Harder or easier to open? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var PULL_OPTS = [
    q('Nhẹ hơn tủ mẫu', 'Easier than model'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nặng hơn tủ mẫu', 'Harder than model')
  ];
  var PULL_SHORT = [
    q('Nhẹ hơn', 'Easier'),
    q('Vẫn thế', 'Same'),
    q('Nặng hơn', 'Harder')
  ];
  function pCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pull', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PULL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PULL_CASES = [
    pCase('c1', 'sticker', 'Dán tấm hình', 'Add sticker', 1,
      q('Giả sử dán thêm một tấm hình nhỏ lên mặt ngoài cửa tủ mẫu. Mở 10 giây, đóng lại, 5 giây sau kéo thì cửa thế nào?',
        'Suppose you stick a small picture onto the outside of the model door. Open 10 s, close, pull after 5 s: how does it feel?'),
      q('Tấm hình ngoài cửa không đổi lượng khí ấm lọt vô hay mức giảm áp suất trong tủ, nên kéo gần như vẫn thế.',
        'A picture on the outside changes neither warm air entering nor the pressure drop inside, so the pull stays about the same.')),
    pCase('c2', 'wait3m', 'Chờ 3 phút', 'Wait 3 min', 0,
      q('Giả sử vẫn mở 10 giây rồi đóng, nhưng chờ tới 3 phút mới kéo lại thay vì 5 giây. Cửa kéo nặng hay nhẹ hơn?',
        'Suppose you open 10 s and close as usual, yet wait 3 minutes before pulling instead of 5 s. Is the door easier or harder?'),
      q('Chờ lâu đủ để không khí ngoài rỉ vô qua khe nhỏ làm áp suất trong tủ tăng lại bằng bên ngoài, nên cửa nhẹ hơn.',
        'Waiting lets outside air seep in through tiny gaps until inside pressure matches outside again, so the door opens easier.')),
    pCase('c3', 'peek1s', 'Hé 1 giây', 'Open 1 s', 0,
      q('Giả sử lần đầu chỉ hé cửa 1 giây rồi đóng ngay, 5 giây sau kéo lại. Cửa kéo nặng hay nhẹ hơn tủ mẫu?',
        'Suppose the first opening is just a 1 s peek before closing, then you pull after 5 s. Easier or harder than the model?'),
      q('Hé rất nhanh nên ít khí ấm lọt vô, áp suất trong tủ chỉ giảm ít khi nguội, nên cửa kéo nhẹ hơn.',
        'A quick peek lets very little warm air in, so inside pressure drops less on cooling and the door feels easier.')),
    pCase('c4', 'open1m', 'Mở 1 phút', 'Open 1 min', 2,
      q('Giả sử lần đầu mở cửa tủ mẫu tới 1 phút rồi mới đóng, 5 giây sau kéo lại. Cửa kéo nặng hay nhẹ hơn?',
        'Suppose you leave the model door open for 1 minute before closing, then pull after 5 s. Easier or harder?'),
      q('Mở lâu làm nhiều khí ấm tràn vô thế chỗ; đóng lại khí nguội khiến áp suất trong tủ giảm mạnh hơn, cửa nặng hơn.',
        'Opening longer lets much more warm air inside; when closed and cooled, inside pressure drops more and the door feels harder.')),
    pCase('c5', 'colder', 'Tủ lạnh hơn', 'Colder box', 2,
      q('Giả sử chỉnh ngăn tủ mẫu lạnh hơn nhiều so với trước, vẫn mở 10 giây, đóng, 5 giây sau kéo. Cửa thế nào?',
        'Suppose you set the model freezer much colder, still open 10 s, close, and pull after 5 s. How does it feel?'),
      q('Tủ lạnh sâu hơn làm phần khí ấm lọt vô bị giảm nhiệt độ mạnh hơn, áp suất trong tủ tụt nhiều hơn nên cửa nặng hơn.',
        'A colder freezer cools the trapped warm air further, dropping inside pressure more so the door feels harder.')),
    pCase('c6', 'flavor', 'Đổi vị kem', 'Swap ice cream', 1,
      q('Giả sử đổi các hộp kem dâu trong tủ sang hộp kem dừa cùng số lượng và kích cỡ, vẫn mở 10 giây, đóng, 5 giây sau kéo. Cửa thế nào?',
        'Suppose you swap strawberry tubs for the same number and size of coconut tubs, still open 10 s, close, pull after 5 s. How does it feel?'),
      q('Cùng số hộp và kích cỡ nên khoảng không khí và mức giảm áp suất trong tủ không đổi, kéo gần như vẫn thế.',
        'Same tub count and size keep the air space and pressure drop inside unchanged, so the pull stays about the same.'))
  ];

  /* ---------- Game 2: Which quantity is this? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var QTY_OPTS = [
    q('A. Áp suất', 'A. Pressure'),
    q('B. Diện tích', 'B. Area'),
    q('C. Lực ép', 'C. Pressing force')
  ];
  var QTY_ROWS = [
    ['p', 'Áp suất', 'Pressure'],
    ['S', 'Diện tích', 'Area'],
    ['F', 'Lực ép', 'Pressing force']
  ];
  function qCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'qty', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: QTY_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var QTY_CASES = [
    qCase('q1', 'đơn vị: pascal (Pa)', 'unit: pascal (Pa)', 0,
      q('Đại lượng “đo bằng pascal (Pa)” là đại lượng nào?',
        'Which quantity is “measured in pascals (Pa)”?'),
      q('Pascal (Pa) là đơn vị đo áp suất.',
        'The pascal (Pa) is the unit of pressure.')),
    qCase('q2', 'đơn vị: niutơn (N)', 'unit: newton (N)', 2,
      q('Đại lượng “đo bằng niutơn (N)” là đại lượng nào?',
        'Which quantity is “measured in newtons (N)”?'),
      q('Niutơn (N) là đơn vị đo lực, ở đây là lực ép không khí tác dụng lên cửa.',
        'The newton (N) is the unit of force—here, the pressing force of air on the door.')),
    qCase('q3', 'chênh áp × mặt cửa', 'Δp × door face', 2,
      q('Đại lượng “bằng độ chênh áp suất nhân với bề mặt cửa” là gì?',
        'Which quantity equals “pressure difference times the door surface”?'),
      q('Nhân độ chênh áp suất với diện tích bề mặt cửa cho ta lực ép lên cửa.',
        'Multiplying pressure difference by door area gives the pressing force on the door.')),
    qCase('q4', 'đơn vị: mét vuông', 'unit: square metre', 1,
      q('Đại lượng “đo bằng mét vuông (m²)” là đại lượng nào?',
        'Which quantity is “measured in square metres (m²)”?'),
      q('Mét vuông (m²) là đơn vị đo diện tích bề mặt.',
        'The square metre (m²) is the unit of surface area.')),
    qCase('q5', 'bề cao × bề rộng', 'height × width', 1,
      q('Đại lượng “bằng bề cao nhân bề rộng của cửa” là gì?',
        'Which quantity equals “door height times door width”?'),
      q('Cửa hình chữ nhật có bề cao nhân bề rộng bằng diện tích cánh cửa.',
        'For a rectangular door, height times width equals the door area.')),
    qCase('q6', 'giảm khi khí nguội', 'drops as air cools', 0,
      q('Đại lượng “giảm xuống khi khí bị nhốt nguội đi” là gì?',
        'Which quantity “drops when trapped air cools down”?'),
      q('Khí bị nhốt nguội đi thì các phân tử va vào thành tủ yếu hơn, làm áp suất trong tủ giảm xuống.',
        'As trapped air cools, molecules strike the walls more weakly, so the pressure inside drops.'))
  ];

  var GAMES = [
    {
      id: 'pull', task: 'p8cr-t1',
      name: q('Kéo cửa nặng hay nhẹ?', 'Harder or easier to open?'),
      rule: q('Tủ mẫu giả sử: mở cửa 10 giây, đóng lại, 5 giây sau kéo ra. Mỗi ca đổi đúng một thứ; con đoán kéo nặng hay nhẹ hơn.',
        'Made-up model freezer: open 10 s, close, pull after 5 s. Each case changes one thing; predict harder or easier.'),
      cases: PULL_CASES
    },
    {
      id: 'qty', task: 'p8cr-t2',
      name: q('Đại lượng nào đây?', 'Which quantity is this?'),
      rule: q('Đọc từng mô tả rồi chọn đúng tên: A. Áp suất, B. Diện tích, hay C. Lực ép.',
        'Read each clue and choose the right quantity: A. Pressure, B. Area, or C. Pressing force.'),
      cases: QTY_CASES
    }
  ];

  var NEED = 4;

  function drawPull(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += pullCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'easier' : c.answer === 1 ? 'same' : 'harder';
      var lvl = c.answer === 0 ? 'high' : c.answer === 1 ? 'mid' : 'low';
      var barW = c.answer === 0 ? 36 : c.answer === 1 ? 86 : 138;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      s += '<g class="found" data-state="' + st + '">';
      s += gauge(300, 68, 36, lvl);
      s += rect(226, 122, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 122, barW, 28, barCol, null, 0, 6, ' class="pull-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Nặng hay nhẹ?', 'Hard or easy?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PULL_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawQty(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    QTY_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += rect(22, yc - 20, 40, 40, MIST, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + QTY_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'pull' ? drawPull(c, done) : drawQty(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-freezer-door-w', '.p8cr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cr .wk-seg{flex-wrap:wrap}.p8cr .wk-seg button{min-height:46px;min-width:48px}.p8cr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8cr'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'pull' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, PULL_CASES: PULL_CASES, QTY_CASES: QTY_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      freezerBox: freezerBox, airDots: airDots, gauge: gauge,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-freezer-door/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
