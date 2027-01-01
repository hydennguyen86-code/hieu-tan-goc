/* Widget for p8-tower-crane: (1) whether a made-up change to a baseline lift
 * (2 t load at 30 m from mast, 600 kN·m) pulls the crane forward stronger, about the same, or weaker;
 * (2) what six observations on a tower crane tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tấn|m|kN·m|kN|%|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (t|m|kN·m|kN|%|cases?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', YELLOW = '#eab308', GOLD = '#a16207',
    CONCRETE = '#94a3b8', LOAD = '#92400e', FORCE = '#ea580c';

  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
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

  function cranePic(kind) {
    var cabCol = kind === 'paintCab' ? '#2563eb' : '#e2e8f0';
    var tx = kind === 'moveOut' ? 156 : kind === 'moveIn' ? 104 : 130;
    var loadSz = kind === 'lightLoad' ? 14 : kind === 'heavyLoad' ? 26 : 20;
    var s = path('M14,154 H186', LOAD, 2.2) +
      rect(52, 146, 36, 12, CONCRETE, INK, 1.4, 2) +
      rect(63, 46, 14, 100, YELLOW, GOLD, 1.5, 2) +
      path('M63,62 L77,76 M77,62 L63,76 M63,92 L77,106 M77,92 L63,106 M63,122 L77,136 M77,122 L63,136', GOLD, 1.2) +
      rect(22, 48, 158, 10, YELLOW, GOLD, 1.5, 2) +
      rect(24, 58, 18, 18, CONCRETE, INK, 1.4, 2) +
      rect(76, 56, 14, 14, cabCol, INK, 1.3, 2) +
      rect(tx - 6, 58, 12, 8, RED, INK, 1.2, 2) +
      path('M' + tx + ',66 V98', LINE, 1.6) +
      rect(tx - loadSz / 2, 98, loadSz, loadSz, LOAD, INK, 1.4, 3);
    if (kind === 'turnCalm') {
      s += path('M54,32 Q70,22 86,32', BLUE, 2.2) + path('M82,28 L87,32 L81,35', BLUE, 2);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'tilt') return rect(cx - 3, cy - 10, 6, 20, YELLOW, GOLD, 1.2, 1) + rect(cx - 12, cy - 8, 9, 8, CONCRETE, INK, 1.2, 1);
    if (kind === 'sign') return rect(cx - 12, cy - 8, 24, 16, '#ffffff', LINE, 1.3, 3) + path('M' + (cx - 8) + ',' + cy + ' H' + (cx + 8), BLUE, 2);
    if (kind === 'bell') return rect(cx - 7, cy - 9, 14, 16, RED, INK, 1.2, 5) + path('M' + (cx - 11) + ',' + (cy - 4) + ' L' + (cx - 14) + ',' + (cy - 7) + ' M' + (cx + 11) + ',' + (cy - 4) + ' L' + (cx + 14) + ',' + (cy - 7), FORCE, 2);
    if (kind === 'base') return rect(cx - 12, cy, 24, 10, CONCRETE, INK, 1.3, 2) + rect(cx - 3, cy - 11, 6, 11, YELLOW, GOLD, 1.2, 1);
    if (kind === 'wind') return path('M' + (cx - 11) + ',' + (cy - 4) + ' H' + (cx + 9) + ' M' + (cx - 8) + ',' + (cy + 4) + ' H' + (cx + 11), BLUE, 2.2);
    if (kind === 'short') return rect(cx - 11, cy - 3, 22, 6, YELLOW, GOLD, 1.2, 1) + rect(cx - 11, cy + 3, 8, 7, CONCRETE, INK, 1.2, 1);
    return rect(cx - 8, cy - 8, 16, 16, '#cbd5e1', LINE, 1.2, 2);
  }

  /* ---------- Game 1: Stronger or weaker forward pull? Answer places: [0, 1, 1, 2, 2, 0] ---------- */
  var PULL_OPTS = [
    q('Mạnh hơn', 'Stronger'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhẹ hơn', 'Weaker')
  ];
  var PULL_SHORT = [
    q('Mạnh hơn', 'Stronger'),
    q('Vẫn thế', 'Same'),
    q('Nhẹ hơn', 'Weaker')
  ];
  function g1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pull', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PULL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PULL_CASES = [
    g1Case('g1', 'moveOut', 'Xe ra 45 m', 'Out to 45 m', 0,
      q('Giả sử cho xe con chở kiện 2 tấn chạy ra xa cách thân 45 m thay vì 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose the trolley moves the 2 t load out to 45 m instead of 30 m. Stronger or weaker forward pull?'),
      q('Giả sử tăng lên 900 kN·m: khoảng cách tới thân tăng làm moment kéo chúi mạnh hơn.',
        'Supposed: rises to 900 kN·m—greater distance from the mast increases the forward turning effect.')),
    g1Case('g2', 'paintCab', 'Sơn buồng lái', 'Paint cab', 1,
      q('Giả sử sơn lại buồng lái sang màu xanh dương, kiện 2 tấn vẫn ở cách thân 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose the cab is painted blue while the 2 t load stays at 30 m. Stronger or weaker forward pull?'),
      q('Giả sử vẫn 600 kN·m: màu sơn buồng lái không đổi trọng lượng kiện hàng hay khoảng cách treo.',
        'Supposed: stays 600 kN·m—cab paint color does not change load weight or distance from the mast.')),
    g1Case('g3', 'turnCalm', 'Xoay lúc lặng', 'Turn in calm', 1,
      q('Giả sử xoay tay cần sang hướng khác khi trời lặng gió, kiện 2 tấn vẫn ở 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose the jib turns to another compass direction in calm air with 2 t still at 30 m. Stronger or weaker?'),
      q('Giả sử vẫn 600 kN·m: hướng xoay lúc lặng gió không đổi khoảng cách từ kiện tới thân cẩu.',
        'Supposed: stays 600 kN·m—facing another direction in calm air keeps load distance unchanged.')),
    g1Case('g4', 'moveIn', 'Xe vào 15 m', 'In to 15 m', 2,
      q('Giả sử cho xe con kéo kiện 2 tấn lại gần thân còn 15 m thay vì 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose the trolley brings the 2 t load closer to 15 m instead of 30 m. Stronger or weaker forward pull?'),
      q('Giả sử giảm còn 300 kN·m: khoảng cách tới thân giảm nửa nên moment kéo chúi nhẹ hơn.',
        'Supposed: drops to 300 kN·m—halving the distance from the mast cuts the forward pull in half.')),
    g1Case('g5', 'lightLoad', 'Kiện 1 tấn', '1 t load', 2,
      q('Giả sử đổi sang kiện nhẹ hơn nặng 1 tấn và vẫn treo ở cách thân 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose you swap to a lighter 1 t load still hanging at 30 m. Stronger or weaker forward pull?'),
      q('Giả sử giảm còn 300 kN·m: trọng lượng giảm một nửa nên moment kéo chúi nhẹ hơn.',
        'Supposed: drops to 300 kN·m—halving the load weight makes the forward turning pull weaker.')),
    g1Case('g6', 'heavyLoad', 'Kiện ba tấn', 'Three-t load', 0,
      q('Giả sử đổi sang kiện nặng ba tấn và vẫn treo ở cách thân 30 m. Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?',
        'Suppose you swap to a heavier three-tonne load still hanging at 30 m. Stronger or weaker forward pull?'),
      q('Giả sử tăng lên 900 kN·m: trọng lượng lớn hơn ở cùng khoảng cách làm moment kéo chúi mạnh hơn.',
        'Supposed: rises to 900 kN·m—a heavier load at the same distance increases the forward pull.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2Case(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    g2Case('s1', [
      ['base', 'Móng bị lún nghiêng', 'Base sank sideways'],
      ['tilt', 'Đối trọng kéo sau', 'Back weight pulls'],
      ['wind', 'Gió đẩy từ phía sau', 'Wind pushes back']
    ], 1,
      q('Lúc móc trống không treo hàng, thân cẩu hơi ngả nhẹ về phía tay ngắn. Dấu này nói gì?',
        'With an empty hook, the crane mast leans slightly toward the short back arm. What does this clue say?'),
      q('Khi không có hàng phía trước, chỉ còn các khối đối trọng ở tay ngắn kéo thân cẩu về phía sau.',
        'With no load out front, only the concrete counterweights on the short arm pull the crane backward.')),
    g2Case('s2', [
      ['sign', 'Cáp ở đầu ngắn hơn', 'Tip cable is short'],
      ['short', 'Đầu cần ít dùng tới', 'Tip is rarely used'],
      ['tilt', 'Xa thân treo nhẹ', 'Far end holds less']
    ], 2,
      q('Bảng số treo dọc tay cần ghi số tấn nhỏ dần từ gần thân ra phía đầu tay cần. Dấu này nói gì?',
        'Signs along the jib show smaller load limits moving from the mast to the tip. What does this clue say?'),
      q('Càng ra xa thân cẩu, khoảng cách tới trục quay lớn nên chỉ được treo kiện nhẹ hơn để giữ an toàn.',
        'Further from the mast, greater distance means only lighter loads are allowed to stay within safe limits.')),
    g2Case('s3', [
      ['wind', 'Xe chạy quá nhanh', 'Trolley too fast'],
      ['base', 'Hết đường ray chạy', 'Track has ended'],
      ['bell', 'Moment tới ngưỡng', 'Moment near limit']
    ], 2,
      q('Xe con đang chạy dần ra ngoài thì chuông báo kêu vang rồi xe con tự đứng lại. Dấu này nói gì?',
        'As the trolley rolls outward, an alarm sounds and the trolley stops on its own. What does this clue say?'),
      q('Bộ canh nhận thấy moment của kiện hàng sắp chạm mức cho phép nên tự dừng xe con lại.',
        'The limiter sensed the load moment approaching the safe limit and stopped the trolley automatically.')),
    g2Case('s4', [
      ['base', 'Móng giữ phần lệch', 'Base holds imbalance'],
      ['tilt', 'Cho cẩu cao thêm', 'Makes crane taller'],
      ['sign', 'Giữ đất khỏi lở', 'Stops soil sliding']
    ], 0,
      q('Chân thân cẩu được bắt bu-lông chặt vào một khối móng bê tông rất lớn dưới đất. Dấu này nói gì?',
        'The mast foot is bolted firmly into a huge concrete base in the ground. What does this clue say?'),
      q('Khối móng lớn giữ chặt chân cẩu để chịu phần moment chênh lệch giữa hai phía tay cần.',
        'The heavy concrete foundation holds the crane steady against any moment difference between both arms.')),
    g2Case('s5', [
      ['wind', 'Gió đẩy mặt hẹp', 'Wind hits narrow end'],
      ['bell', 'Để đỡ tốn điện', 'To save power'],
      ['short', 'Phanh bị mòn rồi', 'Brake is worn out']
    ], 0,
      q('Hết ca làm, trời nổi gió, người ta nhả phanh cho tay cần tự xoay theo chiều gió. Dấu này nói gì?',
        'After work in rising wind, crews release the brake so the jib swings freely with the wind. What does this say?'),
      q('Khi tự xoay theo gió, tay cần chỉ đưa mặt hẹp nhất hứng gió nên lực gió đẩy ngang nhỏ nhất.',
        'Weathervaning points the narrow end into the wind so sideways wind force stays as small as possible.')),
    g2Case('s6', [
      ['base', 'Thân cẩu nặng hơn', 'Mast is heavier'],
      ['short', 'Tay ngắn kéo nhẹ hơn', 'Short jib pulls less'],
      ['bell', 'Máy tời yếu hơn', 'Winch is weaker']
    ], 1,
      q('Cùng cỡ thân nhưng cây cẩu có tay cần trước ngắn hơn lại đeo ít khối bê tông ở tay sau hơn. Dấu này nói gì?',
        'A crane with a shorter front jib carries fewer concrete blocks on its back arm. What does this clue say?'),
      q('Tay cần ngắn hơn nên lực kéo chúi về phía trước nhẹ hơn, chỉ cần ít đối trọng hơn để cân.',
        'A shorter front jib creates a smaller forward turning pull, so fewer counterweights are needed.'))
  ];

  var GAMES = [
    {
      id: 'pull', task: 'p8ct-t1',
      name: q('Cẩu bị kéo chúi mạnh hơn hay nhẹ hơn?', 'Stronger or weaker forward pull?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với lần cẩu mẫu (kiện 2 tấn, cách thân 30 m, 600 kN·m). Con đoán lực kéo chúi mạnh hơn hay nhẹ hơn.',
        'All cases are supposed, changing one thing from baseline (2 t at 30 m, 600 kN·m). Predict stronger or weaker pull.'),
      cases: PULL_CASES
    },
    {
      id: 'sign', task: 'p8ct-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quan sát trên cây cẩu tháp rồi chọn một trong ba ý A, B, C.',
        'Read each observation on the tower crane, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawPull(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += cranePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'stronger' : c.answer === 1 ? 'same' : 'weaker';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 88 : 42;
      var barCol = c.answer === 0 ? FORCE : c.answer === 1 ? BLUE : GREEN;
      var arrowH = c.answer === 0 ? 64 : c.answer === 1 ? 44 : 24;
      s += '<g class="found" data-state="' + st + '">' +
        KL.svg.arrow(300, 32, 300, 32 + arrowH, barCol, 5) +
        rect(226, 134, 148, 24, '#ffffff', SLATE, 2, 6) +
        rect(226, 134, barW, 24, barCol, null, 0, 6, ' class="ct-bar"') +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mạnh / nhẹ?', 'Stronger?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PULL_SHORT[c.answer];
      var rCol = c.answer === 0 ? FORCE : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'pull' ? drawPull(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-tower-crane-w', '.p8ct .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ct .wk-seg{flex-wrap:wrap}.p8ct .wk-seg button{min-height:46px;min-width:48px}.p8ct .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ct'), redraw = [];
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
        var t = ['I', 'II', 'III', 'IV', 'V', 'VI'][i] + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
    marks: marks, PULL_CASES: PULL_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('p8-tower-crane/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
