/* Widget for p8-battery-flip: (1) whether a made-up change to a sample three-cell pack
 * (three 1.5 V cells all the right way, 4.5 V total, bulb rated up to 7 V) leaves the bulb
 * dimmer, about the same, or brighter; (2) matching six toy-car parts to their job
 * (A: drives current, B: carries current through, C: uses electricity to do work).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|cm|m|giờ|phút|ngày|viên|lần|bộ|bóng|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|cm|m|hours?|hr|minutes?|min|days?|cells?|sets?|bulbs?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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
    WIRE = '#2563eb', GREEN = '#15803d', RED = '#dc2626',
    ORANGE = '#f97316', CELL_BODY = '#f1f5f9', CELL_NEG = '#94a3b8',
    BOX_STROKE = '#334155', BULB_BRIGHT = '#fde047', BULB_DIM = '#fef9c3', BULB_OFF = '#cbd5e1';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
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

  /** Horizontal cylindrical battery cell. rightPos = true puts orange (+) nub on the right. */
  function cell(x, y, w, h, rightPos, flippedStyle) {
    var stroke = flippedStyle ? RED : LINE;
    var body = rect(x, y, w, h, CELL_BODY, stroke, 2, 4);
    var posX = rightPos ? x + w : x - 6;
    var negX = rightPos ? x : x + w - 6;
    var cap = rect(posX, y + h * 0.28, 6, h * 0.44, ORANGE, '#c2410c', 1.4, 2);
    var negStrip = rect(negX, y + 1, 6, h - 2, CELL_NEG, null, 0, 2);
    var px = rightPos ? x + w - 12 : x + 12;
    var nx = rightPos ? x + 12 : x + w - 12;
    var signs = path('M' + r1(px - 4) + ',' + r1(y + h / 2) + ' H' + r1(px + 4) +
      ' M' + r1(px) + ',' + r1(y + h / 2 - 4) + ' V' + r1(y + h / 2 + 4), ORANGE, 2.2, ' stroke-linecap="round"') +
      path('M' + r1(nx - 4) + ',' + r1(y + h / 2) + ' H' + r1(nx + 4), SLATE, 2.2, ' stroke-linecap="round"');
    return body + negStrip + cap + signs;
  }

  /** Battery box frame around cells. */
  function holder(x, y, w, h) {
    return rect(x, y, w, h, '#e2e8f0', BOX_STROKE, 2.2, 8);
  }

  /** Bulb circle: state = 'bright' | 'dim' | 'off'. */
  function bulb(cx, cy, r, state) {
    var fill = state === 'bright' ? BULB_BRIGHT : state === 'dim' ? BULB_DIM : BULB_OFF;
    var stroke = state === 'bright' ? '#ca8a04' : state === 'dim' ? '#a16207' : SLATE;
    var out = dot(cx, cy, r, fill, stroke, 2.2);
    if (state === 'bright') {
      for (var i = 0; i < 8; i++) {
        var a = (Math.PI * 2 * i) / 8;
        out += path('M' + r1(cx + Math.cos(a) * (r + 4)) + ',' + r1(cy + Math.sin(a) * (r + 4)) +
          ' L' + r1(cx + Math.cos(a) * (r + 11)) + ',' + r1(cy + Math.sin(a) * (r + 11)), '#eab308', 2.4, ' stroke-linecap="round"');
      }
    }
    out += rect(cx - r * 0.4, cy + r - 2, r * 0.8, 9, '#94a3b8', LINE, 1.4, 2);
    return out;
  }

  /** Simple star sticker. */
  function star(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = (Math.PI * i) / 5 - Math.PI / 2;
      var rad = i % 2 === 0 ? r : r * 0.45;
      pts.push(r1(cx + Math.cos(a) * rad) + ',' + r1(cy + Math.sin(a) * rad));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#facc15" stroke="#ca8a04" stroke-width="1.4"/>';
  }

  /** Voltmeter circle icon with V. */
  function voltmeter(cx, cy, r) {
    return dot(cx, cy, r, '#ffffff', BLUE, 2.4) +
      '<text x="' + r1(cx) + '" y="' + r1(cy + 8) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + BLUE + '">V</text>';
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..186], y in [18..164]) */
  function packCasePic(kind) {
    if (kind === 'swap') {
      return holder(24, 62, 152, 58) +
        cell(32, 76, 38, 30, true) + cell(81, 76, 38, 30, true) + cell(130, 76, 38, 30, true) +
        path('M52,52 Q100,32 148,52', BLUE, 2, ' stroke-dasharray="4 3"');
    }
    if (kind === 'flip') {
      return holder(24, 62, 152, 58) +
        cell(32, 76, 38, 30, true) + cell(81, 76, 38, 30, false, true) + cell(130, 76, 38, 30, true);
    }
    if (kind === 'weak') {
      return holder(24, 62, 152, 58) +
        cell(32, 76, 38, 30, true) + cell(81, 76, 38, 30, true) + cell(130, 76, 38, 30, true) +
        KL.svg.t(100, 146, '1,1 V', '1.1 V', { size: 22, weight: 700, fill: RED });
    }
    if (kind === 'four') {
      return holder(20, 62, 160, 58) +
        cell(26, 76, 30, 30, true) + cell(64, 76, 30, 30, true) + cell(102, 76, 30, 30, true) + cell(140, 76, 30, 30, true);
    }
    if (kind === 'fresh') {
      return holder(24, 62, 152, 58) +
        cell(32, 76, 38, 30, true) + cell(81, 76, 38, 30, true) + cell(130, 76, 38, 30, true) +
        KL.svg.t(100, 146, '1,6 V', '1.6 V', { size: 22, weight: 700, fill: GREEN });
    }
    /* star */
    return holder(24, 62, 152, 58) +
      cell(32, 76, 38, 30, true) + cell(81, 76, 38, 30, true) + cell(130, 76, 38, 30, true) +
      star(100, 44, 12);
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'cell') return cell(cx - 16, cy - 10, 28, 20, true);
    if (kind === 'wire') return path('M' + (cx - 16) + ',' + cy + ' H' + (cx + 16), WIRE, 4, ' stroke-linecap="round"') +
      dot(cx - 16, cy, 4, WIRE) + dot(cx + 16, cy, 4, WIRE);
    return bulb(cx, cy - 2, 10, 'bright');
  }

  /* ---------- Game 1: Brighter or dimmer bulb? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var LIGHT_OPTS = [
    q('Mờ hơn', 'Dimmer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Sáng hơn', 'Brighter')
  ];
  var LIGHT_SHORT = [
    q('Mờ hơn', 'Dimmer'),
    q('Vẫn thế', 'Same'),
    q('Sáng hơn', 'Brighter')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pack', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: LIGHT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PACK_CASES = [
    s1Case('b1', 'swap', 'Đổi chỗ', 'Swap order', 1,
      q('Giả sử ta đổi chỗ ba viên pin cho nhau nhưng viên nào cũng vẫn đúng chiều. Đèn sáng thế nào?',
        'Suppose we swap the places of the three cells while all still face the right way. How does the bulb glow?'),
      q('Tổng số vôn vẫn là 4,5 V nên độ sáng đèn gần như vẫn thế.',
        'Total voltage stays 4.5 V, so the bulb stays about the same.')),
    s1Case('b2', 'flip', 'Quay ngược', 'Flip one', 0,
      q('Giả sử một viên pin trong hộp bị quay ngược đầu so với hai viên kia. Đèn sáng thế nào?',
        'Suppose one cell in the holder is turned backwards against the other two. How does the bulb glow?'),
      q('Tổng số vôn giảm còn 1,5 V nên đèn mờ hơn hẳn.',
        'Total voltage drops to 1.5 V, so the bulb glows much dimmer.')),
    s1Case('b3', 'weak', 'Pin 1,1 V', '1.1 V cells', 0,
      q('Giả sử cả ba viên đã xài lâu, mỗi viên chỉ còn 1,1 V. Đèn sáng thế nào?',
        'Suppose all three cells are worn down to 1.1 V each. How does the bulb glow?'),
      q('Tổng số vôn giảm xuống 3,3 V nên đèn mờ hơn.',
        'Total voltage falls to 3.3 V, so the bulb is dimmer.')),
    s1Case('b4', 'four', 'Thêm một viên', 'Add a cell', 2,
      q('Giả sử ta đổi sang hộp bốn viên pin giống loại mẫu lắp đúng chiều (đèn chịu được tới 7 V). Đèn sáng thế nào?',
        'Suppose we switch to a four-cell box of the same cells all right way (bulb rated to 7 V). How does it glow?'),
      q('Tổng số vôn tăng cao hơn hẳn mức mẫu nên đèn sáng hơn.',
        'Total voltage rises well above the sample pack, so the bulb shines brighter.')),
    s1Case('b5', 'fresh', 'Pin 1,6 V', '1.6 V cells', 2,
      q('Giả sử ta thay ba viên khác, đo mỗi viên được 1,6 V. Đèn sáng thế nào?',
        'Suppose we swap in three cells measured at 1.6 V each. How does the bulb glow?'),
      q('Tổng số vôn tăng lên 4,8 V nên đèn sáng hơn.',
        'Total voltage rises to 4.8 V, so the bulb shines brighter.')),
    s1Case('b6', 'star', 'Dán sao', 'Star sticker', 1,
      q('Giả sử ta dán một hình ngôi sao màu vàng lên vỏ hộp pin, mọi thứ bên trong giữ nguyên. Đèn sáng thế nào?',
        'Suppose we stick a yellow star on the outside of the battery box while everything inside stays unchanged. How does it glow?'),
      q('Tổng số vôn vẫn là 4,5 V nên độ sáng đèn gần như vẫn thế.',
        'Total voltage stays 4.5 V, so the bulb stays about the same.'))
  ];

  /* ---------- Game 2: What is its job in the toy car? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var ROLE_ROWS = [
    ['cell', 'Đẩy dòng điện đi', 'Drives current'],
    ['wire', 'Cho dòng điện qua', 'Carries current'],
    ['bulb', 'Dùng điện làm việc', 'Uses electricity']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'role', rows: ROLE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var ROLES = [
    s2Case('r1', 0,
      q('Viên pin lắp đúng chiều trong hộp pin của xe.',
        'A cell placed the right way inside the toy car holder.'),
      q('Pin là nguồn điện, giúp đẩy dòng điện chạy trong mạch.',
        'A cell is the power source that drives current round the circuit.')),
    s2Case('r2', 2,
      q('Bóng đèn nhỏ gắn ở phía đầu xe đồ chơi.',
        'The small bulb mounted at the front of the toy car.'),
      q('Bóng đèn dùng điện để phát sáng nên thuộc nhóm làm việc.',
        'The bulb uses electricity to give off light.')),
    s2Case('r3', 2,
      q('Động cơ nhỏ làm quay bánh xe chạy tới.',
        'The small motor that spins the toy wheels forward.'),
      q('Động cơ dùng điện để quay bánh nên thuộc nhóm làm việc.',
        'The motor uses electricity to turn the wheels.')),
    s2Case('r4', 1,
      q('Sợi dây đồng nối từ hộp pin tới bóng đèn.',
        'The copper wire joining the battery box to the bulb.'),
      q('Dây đồng chỉ làm đường dẫn cho dòng điện đi qua.',
        'The copper wire provides a path carrying current through.')),
    s2Case('r5', 1,
      q('Lò xo kim loại gắn ở đầu trong của hộp pin.',
        'The metal spring at the end of the battery compartment.'),
      q('Lò xo dẫn điện từ cực pin ra dây nối của mạch.',
        'The spring carries current cleanly from the cell to the circuit wire.')),
    s2Case('r6', 0,
      q('Cả hộp ba viên pin đã lắp đúng chiều.',
        'The full holder of three cells placed the right way.'),
      q('Cả hộp pin là nguồn điện đẩy dòng điện đi trong xe.',
        'The full battery pack acts as the source driving current.'))
  ];

  var GAMES = [
    {
      id: 'pack', task: 'p8dt-t1',
      name: q('Đèn sáng hơn hay mờ hơn?', 'Brighter or dimmer?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với đèn mẫu (ba viên pin thường đúng chiều, tổng 4,5 V, đèn chịu tới 7 V). Con đoán độ sáng đèn.',
        'All cases are made up, changing one thing from the sample lamp (three regular cells right way, 4.5 V total, bulb rated to 7 V). Predict brightness.'),
      cases: PACK_CASES
    },
    {
      id: 'role', task: 'p8dt-t2',
      name: q('Trong xe đồ chơi, nó làm gì?', 'What is its job?'),
      rule: q('Đọc từng ý rồi chọn: A Đẩy dòng điện đi, B Cho dòng điện qua hay C Dùng điện làm việc.',
        'Read each clue and pick: A Drives current, B Carries current, or C Uses electricity.'),
      cases: ROLES
    }
  ];

  var NEED = 4;

  function drawPack(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += packCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'dim' : c.answer === 1 ? 'same' : 'bright';
      s += '<g class="found" data-state="' + st + '">' +
        bulb(300, 88, c.answer === 0 ? 18 : c.answer === 1 ? 22 : 26, c.answer === 0 ? 'dim' : 'bright') +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đèn sao?', 'Bulb?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = LIGHT_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawRole(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(214, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'pack' ? drawPack(c, done) : drawRole(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-battery-flip-w', '.p8dt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8dt .wk-seg{flex-wrap:wrap}.p8dt .wk-seg button{min-height:46px;min-width:48px}.p8dt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8dt'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'pack' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, PACK_CASES: PACK_CASES, ROLES: ROLES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, cell: cell, holder: holder,
      bulb: bulb, star: star, voltmeter: voltmeter, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-battery-flip/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
