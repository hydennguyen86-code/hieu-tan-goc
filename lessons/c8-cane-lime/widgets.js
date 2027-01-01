/* Widget for c8-cane-lime: (1) whether a made-up change to a sample boiling pan
 * (100 L cane juice at pH 5.3 with 1 tsp lime bringing pH to 7) ends at a lower pH,
 * about the same pH, or a higher pH; (2) classifying six things inside the pan as
 * A: reacts with lime, B: stays to make sugar, C: sediment removed as waste.
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|L|lít|mL|g|kg|%|°C|giờ|phút|ngày|muỗng|lần|nồi|mẻ|câu|lò)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|L|litres?|mL|g|kg|%|°C|hours?|hr|minutes?|min|days?|tsp|times?|pots?|batches?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SURF = '#0284c7', GREEN = '#15803d', RED = '#dc2626',
    JUICE_CLOUDY = '#ca8a04', JUICE_CLEAR = '#fef08a',
    SCUM_FILL = '#78350f', SUGAR_FILL = '#fdba74', SUGAR_STROKE = '#ea580c',
    LIME_FILL = '#ffffff', LIME_STROKE = '#64748b',
    WOOD = '#b45309', PAN_STROKE = '#334155', PAN_FILL = '#cbd5e1';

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

  /** Deep semicircle boiling pan filled with cloudy or clear cane juice. */
  function pan(cx, topY, rx, ry, clearJuice) {
    var r = Math.min(rx, ry);
    var fill = clearJuice ? JUICE_CLEAR : JUICE_CLOUDY;
    var liquid = '<path d="M' + r1(cx - r) + ',' + r1(topY) +
      ' A' + r1(r) + ',' + r1(r) + ' 0 0 0 ' + r1(cx + r) + ',' + r1(topY) + ' Z" fill="' + fill + '"/>';
    var rim = '<path d="M' + r1(cx - r) + ',' + r1(topY) +
      ' A' + r1(r) + ',' + r1(r) + ' 0 0 0 ' + r1(cx + r) + ',' + r1(topY) + '" fill="none" stroke="' + PAN_STROKE + '" stroke-width="4" stroke-linecap="round"/>';
    var lip = path('M' + r1(cx - r - 6) + ',' + r1(topY) + ' H' + r1(cx + r + 6), PAN_STROKE, 3.5, ' stroke-linecap="round"');
    return liquid + rim + lip;
  }

  /** Small white square lime speck with grey border. */
  function limeSpeck(x, y, sz) {
    return rect(x, y, sz || 8, sz || 8, LIME_FILL, LIME_STROKE, 1.4, 1);
  }

  /** Dark brown sediment clump. */
  function scumClump(cx, cy, r) {
    var k = r || 7;
    return dot(cx - k * 0.45, cy, k * 0.65, SCUM_FILL, '#451a03', 1) +
      dot(cx + k * 0.45, cy + 1, k * 0.6, SCUM_FILL, '#451a03', 1) +
      dot(cx, cy - k * 0.35, k * 0.65, SCUM_FILL, '#451a03', 1);
  }

  /** White foam ring with brown border. */
  function foam(cx, cy, r) {
    return dot(cx, cy, r || 6, '#ffffff', '#92400e', 1.4);
  }

  /** Pale orange diamond sugar crystal. */
  function sugarCrystal(cx, cy, s) {
    var k = s || 9;
    return '<polygon points="' + r1(cx) + ',' + r1(cy - k) + ' ' + r1(cx + k * 0.85) + ',' + r1(cy) + ' ' +
      r1(cx) + ',' + r1(cy + k) + ' ' + r1(cx - k * 0.85) + ',' + r1(cy) +
      '" fill="' + SUGAR_FILL + '" stroke="' + SUGAR_STROKE + '" stroke-width="1.5"/>';
  }

  /** Horizontal pH strip 0..14 with optional marker pointer. */
  function phScale(x, y, w, h, markVal) {
    var parts = rect(x, y, w * 0.46, h, '#fecaca', null, 0, 4) +
      rect(x + w * 0.46, y, w * 0.08, h, '#e9d5ff', null, 0, 0) +
      rect(x + w * 0.54, y, w * 0.46, h, '#bfdbfe', null, 0, 4) +
      rect(x, y, w, h, 'none', LINE, 1.6, 4);
    if (typeof markVal === 'number') {
      var mx = x + (markVal / 14) * w;
      parts += path('M' + r1(mx) + ',' + r1(y - 10) + ' V' + r1(y + h + 4), RED, 3, ' stroke-linecap="round"') +
        dot(mx, y - 10, 4, RED, '#991b1b', 1);
    }
    return parts;
  }

  /** Cane stalk segment. */
  function cane(cx, cy, s) {
    var k = s || 1;
    return rect(cx - 8 * k, cy - 34 * k, 16 * k, 68 * k, '#a3e635', '#4d7c0f', 1.6, 4) +
      path('M' + r1(cx - 8 * k) + ',' + r1(cy - 12 * k) + ' H' + r1(cx + 8 * k) +
        ' M' + r1(cx - 8 * k) + ',' + r1(cy + 12 * k) + ' H' + r1(cx + 8 * k), '#4d7c0f', 1.8);
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..186], y in [18..164]) */
  function panCasePic(kind) {
    if (kind === 'paddle') {
      return pan(100, 96, 62, 50, false) +
        path('M118,32 L92,102', WOOD, 6, ' stroke-linecap="round"') +
        limeSpeck(86, 108, 6) + limeSpeck(106, 114, 6);
    }
    if (kind === 'lemon') {
      return pan(100, 96, 62, 50, false) +
        dot(100, 48, 16, '#fde047', '#ca8a04', 2) +
        path('M100,66 V84', '#ca8a04', 2.5, ' stroke-linecap="round"') +
        dot(100, 88, 3.5, '#facc15', '#ca8a04', 1);
    }
    if (kind === 'halflime') {
      return pan(100, 96, 62, 50, false) +
        limeSpeck(96, 54, 9) +
        path('M100,68 V84', SLATE, 2);
    }
    if (kind === 'morelime') {
      return pan(100, 96, 62, 50, false) +
        limeSpeck(78, 52, 9) + limeSpeck(96, 52, 9) + limeSpeck(114, 52, 9) +
        path('M100,68 V84', SLATE, 2);
    }
    if (kind === 'lessacid') {
      return pan(100, 96, 62, 50, true) +
        limeSpeck(96, 56, 9) +
        phScale(42, 34, 116, 14, 5.9);
    }
    /* barrel */
    return pan(88, 96, 52, 46, false) +
      rect(148, 88, 28, 44, '#e2e8f0', LINE, 1.8, 4) +
      path('M148,104 H176 M148,120 H176', SLATE, 1.4);
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'lime') return limeSpeck(cx - 8, cy - 8, 16);
    if (kind === 'sugar') return sugarCrystal(cx, cy, 11);
    return scumClump(cx, cy, 8);
  }

  /* ---------- Game 1: Lower or higher final pH? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var PH_OPTS = [
    q('pH thấp hơn', 'Lower pH'),
    q('Gần như vẫn thế', 'About the same'),
    q('pH cao hơn', 'Higher pH')
  ];
  var PH_SHORT = [
    q('Thấp hơn', 'Lower'),
    q('Vẫn thế', 'Same'),
    q('Cao hơn', 'Higher')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'pan', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: PH_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PAN_CASES = [
    s1Case('p1', 'paddle', 'Đổi cây khuấy', 'New paddle', 1,
      q('Giả sử thợ đổi cây khuấy gỗ cũ thành cây khuấy gỗ mới sạch sẽ. pH cuối của chảo mẫu thế nào?',
        'Suppose the worker swaps an old wooden paddle for a clean new one. How does the final pH change?'),
      q('Lượng acid và base không đổi nên pH cuối gần như vẫn thế.',
        'Acid and base amounts stay the same, so the final pH stays about the same.')),
    s1Case('p2', 'lemon', 'Thêm chanh', 'Add lemon', 0,
      q('Giả sử có người vắt thêm nước chanh chua vô chảo mẫu, lượng vôi giữ nguyên. pH cuối thế nào?',
        'Suppose someone squeezes sour lemon juice into the pan while lime stays the same. How does final pH change?'),
      q('Thêm acid mà base giữ nguyên nên chảo chua hơn, pH cuối thấp hơn.',
        'More acid with the same base makes it more acidic, so final pH is lower.')),
    s1Case('p3', 'halflime', 'Nửa muỗng vôi', 'Half lime', 0,
      q('Giả sử thợ chỉ cho nửa muỗng vôi thay vì 1 muỗng. pH cuối của chảo mẫu thế nào?',
        'Suppose the worker adds only half a teaspoon of lime instead of 1. How does the final pH change?'),
      q('Base ít đi nên bớt trung hoà acid, pH cuối thấp hơn.',
        'Less base neutralises less acid, so the final pH is lower.')),
    s1Case('p4', 'morelime', 'Thêm vôi', 'Extra lime', 2,
      q('Giả sử thợ cho thêm nửa muỗng vôi nữa vô chảo mẫu. pH cuối của chảo thế nào?',
        'Suppose the worker adds an extra half teaspoon of lime to the sample pan. How does final pH change?'),
      q('Base nhiều hơn làm giảm thêm acid nên pH cuối cao hơn.',
        'More base reduces more acid, so the final pH is higher.')),
    s1Case('p5', 'lessacid', 'Mía ít chua', 'pH 5.9 juice', 2,
      q('Giả sử nước mía lúc đầu ít chua hơn, pH 5,9 thay vì 5,3, lượng vôi vẫn 1 muỗng. pH cuối thế nào?',
        'Suppose the starting juice is less acidic at pH 5.9 instead of 5.3, with 1 tsp lime. How does final pH change?'),
      q('Acid ban đầu ít hơn nên cùng lượng base đẩy pH cuối lên cao hơn.',
        'Less starting acid means the same base pushes the final pH higher.')),
    s1Case('p6', 'barrel', 'Dời thùng', 'Move barrel', 1,
      q('Giả sử thợ dời thùng chứa đường ra góc khác xa lò hơn, mọi thứ trong chảo giữ nguyên. pH cuối thế nào?',
        'Suppose the worker moves the sugar barrel to another corner while the pan stays unchanged. How does final pH change?'),
      q('Lượng acid và base trong chảo không đổi nên pH cuối gần như vẫn thế.',
        'Acid and base inside the pan stay unchanged, so final pH stays about the same.'))
  ];

  /* ---------- Game 2: What happens to it in the pan? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var ROLE_ROWS = [
    ['lime', 'Phản ứng với vôi', 'Reacts with lime'],
    ['sugar', 'Ở lại làm đường', 'Stays as sugar'],
    ['scum', 'Là cặn bỏ đi', 'Waste sediment']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'part', rows: ROLE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var PARTS = [
    s2Case('k1', 0,
      q('Acid có sẵn làm nước mía hơi chua.',
        'Natural acid that makes fresh cane juice slightly sour.'),
      q('Acid phản ứng với base vôi tạo muối và nước nên bớt chua.',
        'Acid reacts with the lime base to form salt and water.')),
    s2Case('k2', 2,
      q('Đất bụi dính theo trên thân cây mía khi ép.',
        'Soil and dust carried in on the cane stalks during pressing.'),
      q('Đất bụi bị kéo theo cặn rồi vớt, gạn bỏ đi.',
        'Soil and dust are swept into the sediment and removed.')),
    s2Case('k3', 2,
      q('Calcium phosphate không tan mới tạo ra trong chảo.',
        'Insoluble calcium phosphate newly formed inside the pan.'),
      q('Chất không tan này vón thành cặn để thợ vớt bỏ.',
        'This insoluble solid clumps into sediment that workers skim off.')),
    s2Case('k4', 1,
      q('Chất ngọt tan đều trong nước mía mới ép.',
        'The sweet substance dissolved evenly inside fresh cane juice.'),
      q('Chất ngọt ở lại trong nước trong để làm thành đường.',
        'The sweet substance stays in the clear juice to become sugar.')),
    s2Case('k5', 1,
      q('Chất kết thành hạt vàng khi cô đặc nước trong.',
        'The substance that crystallises into grains as clear juice boils down.'),
      q('Đây chính là phần ở lại để tạo hạt đường thành phẩm.',
        'This is the part kept to form the finished sugar grains.')),
    s2Case('k6', 0,
      q('Phosphoric acid tan sẵn trong nước mía.',
        'Phosphoric acid already dissolved in the cane juice.'),
      q('Phosphoric acid phản ứng với vôi Ca(OH)₂ tạo chất không tan.',
        'Phosphoric acid reacts with Ca(OH)₂ lime to form an insoluble solid.'))
  ];

  var GAMES = [
    {
      id: 'pan', task: 'c8lh-t1',
      name: q('pH thấp hơn hay cao hơn?', 'Lower or higher pH?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với chảo mẫu (100 L nước mía pH 5,3, cho 1 muỗng vôi lên pH 7). Con đoán pH cuối đổi thế nào.',
        'All cases are made up, changing one thing from the sample pan (100 L cane juice, pH 5.3, 1 tsp lime gives pH 7). Predict the final pH.'),
      cases: PAN_CASES
    },
    {
      id: 'part', task: 'c8lh-t2',
      name: q('Trong chảo, nó sẽ ra sao?', 'What happens in the pan?'),
      rule: q('Đọc từng ý rồi chọn: A Phản ứng với vôi, B Ở lại làm đường hay C Là cặn bỏ đi.',
        'Read each clue and pick: A Reacts with lime, B Stays as sugar, or C Waste sediment.'),
      cases: PARTS
    }
  ];

  var NEED = 4;

  function drawPan(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += panCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'lower' : c.answer === 1 ? 'same' : 'higher';
      var val = c.answer === 0 ? 5.2 : c.answer === 1 ? 7.0 : 9.2;
      s += '<g class="found" data-state="' + st + '">' +
        phScale(226, 86, 148, 22, val) +
        KL.svg.t(236, 134, '0', '0', { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(300, 134, '7', '7', { size: 22, weight: 700, fill: INK }) +
        KL.svg.t(360, 134, '14', '14', { size: 22, weight: 700, fill: INK }) +
        '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'pH cuối?', 'Final pH?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = PH_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPart(c, done) {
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

  function draw(c, done) { return c.game === 'pan' ? drawPan(c, done) : drawPart(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-cane-lime-w', '.c8lh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8lh .wk-seg{flex-wrap:wrap}.c8lh .wk-seg button{min-height:46px;min-width:48px}.c8lh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8lh'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'pan' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, PAN_CASES: PAN_CASES, PARTS: PARTS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, pan: pan, limeSpeck: limeSpeck,
      scumClump: scumClump, foam: foam, sugarCrystal: sugarCrystal,
      phScale: phScale, cane: cane, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-cane-lime/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
