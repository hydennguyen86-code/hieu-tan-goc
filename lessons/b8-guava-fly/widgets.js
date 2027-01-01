/* Widget for b8-guava-fly: (1) whether a made-up change to a sample orchard
 * (100 males, 100 females, no traps, no bags) leads to fewer, about the same,
 * or more maggots next generation; (2) matching six life-stage scenes to where
 * each is found (A: inside fruit, B: in the soil, C: flying in orchard).
 * Every guess comes before its result; only the first guess counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|con|trái|cây|tuần|tháng|lần|giờ|phút|trứng|ô|lượt|câu|nhóm)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|flies|males?|females?|guavas?|fruits?|trees?|weeks?|months?|times?|hours?|hr|minutes?|min|eggs?|boxes?|rounds?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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
    ORANGE = '#ea580c', GREEN = '#15803d', RED = '#dc2626',
    GUAVA_FILL = '#bbf7d0', GUAVA_STROKE = '#15803d',
    FLY_BODY = '#d97706', FLY_EDGE = '#78350f', WING_FILL = '#e2e8f0',
    MAGGOT_FILL = '#fef3c7', PUPA_FILL = '#92400e', SOIL_FILL = '#d6b38c',
    TRAP_FILL = '#fef08a', TRAP_STROKE = '#a16207';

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

  /** Fruit fly: amber-brown oval body, two grey-rimmed translucent wings; female has short pointed tail, male rounded. */
  function fly(cx, cy, isFemale, scale) {
    var s = scale || 1;
    var rx = r1(11 * s), ry = r1(6 * s);
    var wings = '<ellipse cx="' + r1(cx - 2 * s) + '" cy="' + r1(cy - 8 * s) + '" rx="' + r1(7 * s) + '" ry="' + r1(4 * s) + '" fill="' + WING_FILL + '" fill-opacity="0.82" stroke="' + SLATE + '" stroke-width="1.2"/>' +
      '<ellipse cx="' + r1(cx - 2 * s) + '" cy="' + r1(cy + 8 * s) + '" rx="' + r1(7 * s) + '" ry="' + r1(4 * s) + '" fill="' + WING_FILL + '" fill-opacity="0.82" stroke="' + SLATE + '" stroke-width="1.2"/>';
    var body = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="' + FLY_BODY + '" stroke="' + FLY_EDGE + '" stroke-width="1.4"/>';
    var head = dot(cx + 10 * s, cy, 4 * s, FLY_EDGE);
    var tail = isFemale
      ? path('M' + r1(cx - 11 * s) + ',' + r1(cy) + ' L' + r1(cx - 17 * s) + ',' + r1(cy), FLY_EDGE, 2.2, ' stroke-linecap="round"')
      : '';
    return wings + body + head + tail;
  }

  /** Guava: light green circle with dark green stroke and stem; optional translucent white bag. */
  function guava(cx, cy, r, bagged) {
    var rad = r || 20;
    var stem = path('M' + r1(cx) + ',' + r1(cy - rad) + ' V' + r1(cy - rad - 7), GUAVA_STROKE, 2.2, ' stroke-linecap="round"');
    var fruit = dot(cx, cy, rad, GUAVA_FILL, GUAVA_STROKE, 2);
    if (!bagged) return stem + fruit;
    var bw = rad * 2 + 12, bh = rad * 2 + 14;
    var bag = rect(cx - bw / 2, cy - rad - 5, bw, bh, '#ffffff', SLATE, 1.6, 8, ' fill-opacity="0.65"');
    return stem + fruit + bag;
  }

  /** Maggot: cream elongated oval/capsule. */
  function maggot(cx, cy, s) {
    var k = s || 1;
    return rect(cx - 9 * k, cy - 3.5 * k, 18 * k, 7 * k, MAGGOT_FILL, '#92400e', 1.2, 3.5 * k);
  }

  /** Pupa: brown oval. */
  function pupa(cx, cy, s) {
    var k = s || 1;
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(9 * k) + '" ry="' + r1(5 * k) + '" fill="' + PUPA_FILL + '" stroke="#451a03" stroke-width="1.3"/>';
  }

  /** Soil strip: light brown rectangle. */
  function soil(x, y, w, h) {
    return rect(x, y, w, h, SOIL_FILL, '#92400e', 1.4, 4);
  }

  /** Trap: pale yellow hanging bottle with two side entry holes. */
  function trap(cx, cy, s) {
    var k = s || 1;
    var w = 28 * k, h = 44 * k, x = cx - w / 2, y = cy - h / 2;
    return path('M' + r1(cx) + ',' + r1(y - 10 * k) + ' V' + r1(y - 4 * k), LINE, 2, ' stroke-linecap="round"') +
      rect(cx - 6 * k, y - 4 * k, 12 * k, 6 * k, SLATE, LINE, 1.2, 2) +
      rect(x, y + 2 * k, w, h - 2 * k, TRAP_FILL, TRAP_STROKE, 1.8, 6) +
      dot(x + 7 * k, cy - 2 * k, 2.8 * k, LINE) +
      dot(x + w - 7 * k, cy - 2 * k, 2.8 * k, LINE);
  }

  function flyArr(x1, y1, x2, y2) {
    return KL.svg.arrow(x1, y1, x2, y2, ORANGE);
  }

  /* Left-side scene for Game 1 (strictly inside x in [16..186], y in [18..164]) */
  function orchardCasePic(kind) {
    if (kind === 'halfmale') {
      return trap(58, 92, 0.9) + fly(124, 62, false, 0.9) + fly(150, 96, true, 0.9) + fly(122, 128, true, 0.9);
    }
    if (kind === 'bagall') {
      return guava(64, 88, 22, true) + guava(136, 88, 22, true);
    }
    if (kind === 'mostfem') {
      return fly(58, 72, true, 0.9) + crossMark(58, 72, 12) +
        fly(108, 72, true, 0.9) + crossMark(108, 72, 12) +
        fly(152, 72, true, 0.9) + crossMark(152, 72, 12) +
        fly(104, 126, true, 0.85);
    }
    if (kind === 'addfem') {
      return fly(52, 66, true, 0.9) + fly(104, 66, true, 0.9) + fly(154, 66, true, 0.9) +
        fly(78, 118, true, 0.9) + fly(130, 118, true, 0.9);
    }
    if (kind === 'morefruit') {
      return guava(52, 66, 18, false) + guava(104, 66, 18, false) + guava(154, 66, 18, false) +
        guava(78, 118, 18, false) + guava(130, 118, 18, false);
    }
    /* fence painted */
    return rect(32, 74, 16, 62, '#93c5fd', BLUE, 1.5, 3) +
      rect(64, 74, 16, 62, '#93c5fd', BLUE, 1.5, 3) +
      rect(96, 74, 16, 62, '#93c5fd', BLUE, 1.5, 3) +
      rect(26, 94, 94, 10, '#60a5fa', BLUE, 1.2, 2) +
      guava(154, 96, 18, false);
  }

  function miniPlaceIcon(cx, cy, kind) {
    if (kind === 'fruit') return guava(cx, cy, 17, false) + maggot(cx, cy, 0.7);
    if (kind === 'soil') return soil(cx - 22, cy - 12, 44, 24) + pupa(cx, cy, 0.85);
    return fly(cx - 4, cy, true, 0.85) + flyArr(cx + 12, cy, cx + 26, cy);
  }

  /* ---------- Game 1: More or fewer maggots next? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var MAG_OPTS = [
    q('Ít hơn', 'Fewer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  var MAG_SHORT = [
    q('Ít hơn', 'Fewer'),
    q('Vẫn thế', 'Same'),
    q('Nhiều hơn', 'More')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'orchard', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: MAG_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var ORCHARD_CASES = [
    s1Case('g1', 'halfmale', 'Bắt nửa đực', 'Half males', 1,
      q('Giả sử bẫy bắt bớt một nửa số ruồi đực trong vườn mẫu. Lứa dòi sau ra sao?',
        'Suppose traps catch half of the males in the sample orchard. How does the next maggot crop change?'),
      q('Số ruồi đực còn lại vẫn đủ ghép đôi với các ruồi cái nên số trứng gần như vẫn thế.',
        'The remaining males still mate with the females, so egg numbers stay about the same.')),
    s1Case('g2', 'bagall', 'Bao hết trái', 'Bag all', 0,
      q('Giả sử người lớn bao kín mọi trái từ lúc còn nhỏ. Lứa dòi sau ra sao?',
        'Suppose adults bag every fruit while it is still small. How does the next maggot crop change?'),
      q('Ruồi cái bị túi chặn không chích được vỏ trái để đẻ trứng nên dòi ít hơn hẳn.',
        'Bags block females from piercing fruit skin to lay eggs, so far fewer maggots appear.')),
    s1Case('g3', 'mostfem', 'Bắt 9/10 cái', 'Trap 9/10 F', 0,
      q('Giả sử bắt được chín phần mười số ruồi cái trong vườn. Lứa dòi sau ra sao?',
        'Suppose nine-tenths of the females in the orchard are caught. How does the next maggot crop change?'),
      q('Còn rất ít ruồi cái đẻ trứng nên số dòi nở ra ít hơn rõ rệt.',
        'Very few egg-laying females remain, so far fewer maggots hatch.')),
    s1Case('g4', 'addfem', 'Thêm 100 cái', '+100 fem.', 2,
      q('Giả sử trong vườn có thêm 100 ruồi cái đã ghép đôi. Lứa dòi sau ra sao?',
        'Suppose 100 more mated females are present in the orchard. How does the next maggot crop change?'),
      q('Có thêm nhiều ruồi cái đẻ trứng vô trái nên số dòi sau nhiều hơn.',
        'More mated females lay eggs into fruit, so more maggots develop.')),
    s1Case('g5', 'morefruit', 'Trái nhiều 2×', '2× fruit', 2,
      q('Giả sử trái chín trong vườn nhiều gấp đôi và kéo dài thêm một tháng. Lứa dòi sau ra sao?',
        'Suppose ripe fruit doubles and lasts an extra month in the orchard. How does the next maggot crop change?'),
      q('Ruồi cái có nhiều trái và thêm thời gian đẻ trứng nên số dòi nhiều hơn.',
        'Females have more fruit and time to lay eggs, producing more maggots.')),
    s1Case('g6', 'fence', 'Sơn hàng rào', 'Paint fence', 1,
      q('Giả sử chủ vườn sơn lại hàng rào quanh vườn sang màu xanh. Lứa dòi sau ra sao?',
        'Suppose the grower repaints the orchard fence blue. How does the next maggot crop change?'),
      q('Màu hàng rào không đổi số ruồi cái hay số trái để đẻ nên dòi gần như vẫn thế.',
        'Fence colour changes neither egg-laying females nor fruit, so maggots stay about the same.'))
  ];

  /* ---------- Game 2: Where is it found? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var PLACE_ROWS = [
    ['fruit', 'Trong trái', 'Inside fruit'],
    ['soil', 'Trong đất', 'In the soil'],
    ['fly', 'Bay trong vườn', 'Flying']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'place', rows: PLACE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var PLACES_CASES = [
    s2Case('w1', 0,
      q('Trứng vừa được ruồi cái chích vỏ đẻ vào.',
        'Fresh eggs just laid under the fruit skin.'),
      q('Ruồi cái chích vỏ gửi trứng nằm ngay trong trái.',
        'Females pierce the skin and lay eggs inside the fruit.')),
    s2Case('w2', 2,
      q('Ruồi cái trưởng thành đang tìm trái già.',
        'An adult female searching for mature fruit.'),
      q('Ruồi cái trưởng thành có cánh, bay khắp vườn tìm trái.',
        'Adult females fly around the orchard looking for fruit.')),
    s2Case('w3', 2,
      q('Ruồi đực trưởng thành đang bay theo mùi dẫn dụ.',
        'An adult male following a scent lure.'),
      q('Ruồi đực trưởng thành bay trong vườn lần theo mùi.',
        'Adult males fly through the orchard following the scent.')),
    s2Case('w4', 1,
      q('Nhộng màu nâu nằm yên không ăn uống.',
        'A brown pupa resting without eating.'),
      q('Giai đoạn nhộng nằm yên trong đất trước khi thành ruồi.',
        'The pupal stage rests quietly in the soil before emerging.')),
    s2Case('w5', 1,
      q('Con sắp hoá ruồi trưởng thành, chưa chui lên.',
        'An insect about to become an adult, not yet emerged.'),
      q('Nó vẫn đang nằm trong vỏ nhộng ở trong đất.',
        'It is still inside its pupal case in the soil.')),
    s2Case('w6', 0,
      q('Dòi nhỏ màu kem đang ăn thịt trái và lớn dần.',
        'A small cream maggot eating fruit pulp and growing.'),
      q('Ấu trùng (dòi) ăn phần thịt và lớn lên ngay trong trái.',
        'Maggots feed on the pulp and grow inside the fruit.'))
  ];

  var GAMES = [
    {
      id: 'orchard', task: 'b8dx-t1',
      name: q('Lứa dòi sau nhiều hay ít?', 'More or fewer maggots next?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với vườn mẫu (100 ruồi đực, 100 ruồi cái, không bẫy, không bao trái). Con đoán lứa dòi sau ra sao.',
        'All cases are made up, changing one thing from the sample orchard (100 males, 100 females, no traps, no bags). Predict the next maggot crop.'),
      cases: ORCHARD_CASES
    },
    {
      id: 'place', task: 'b8dx-t2',
      name: q('Tìm nó ở đâu?', 'Where is it found?'),
      rule: q('Đọc từng chặng đời rồi chọn: A Trong trái, B Trong đất hay C Bay trong vườn.',
        'Read each stage and pick: A Inside fruit, B In the soil, or C Flying in orchard.'),
      cases: PLACES_CASES
    }
  ];

  var NEED = 4;

  function drawOrchard(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += orchardCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'fewer' : c.answer === 1 ? 'same' : 'more';
      var cnt = c.answer === 0 ? 1 : c.answer === 1 ? 3 : 5;
      var inner = guava(300, 94, 34, false);
      var pts = [[288, 86], [312, 86], [300, 102], [288, 108], [312, 108]];
      for (var i = 0; i < cnt; i++) {
        inner += maggot(pts[i][0], pts[i][1], 0.72);
      }
      s += '<g class="found" data-state="' + st + '">' +
        rect(234, 34, 132, 120, '#f8fafc', LINE, 1.5, 10) + inner + '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Lứa dòi?', 'Maggots?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = MAG_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPlace(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniPlaceIcon(74, yc, row[0]) +
        KL.svg.t(236, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'orchard' ? drawOrchard(c, done) : drawPlace(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-guava-fly-w', '.b8dx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dx .wk-seg{flex-wrap:wrap}.b8dx .wk-seg button{min-height:46px;min-width:48px}.b8dx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dx'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'orchard' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, ORCHARD_CASES: ORCHARD_CASES, PLACES_CASES: PLACES_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, fly: fly, guava: guava, maggot: maggot,
      pupa: pupa, soil: soil, trap: trap, flyArr: flyArr, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-guava-fly/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
