/* Widget for b8-eel-lagoon: (1) whether a made-up change to a sample lagoon sluice night
 * (during glass-eel season, gate half open, no fishway yet) lets fewer, about the same, or
 * more glass eels into the lagoon; (2) matching six eel life-stage clues to their habitat
 * (A: open sea, B: estuary, C: lagoon / river).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m³|m|km|giờ|phút|ngày|tháng|năm|con|lượt|hạt|máng|đêm|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m³|m|km|hours?|hr|minutes?|min|days?|mo|months?|yr|years?|fish|eels?|beans?|nights?|cases?|ramps?)(?![a-z²³])/g, '$1\u00a0$2');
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
    GREEN = '#15803d', RED = '#dc2626', ORANGE = '#ea580c',
    SEA = '#1e3a8a', LAGOON = '#bae6fd', ESTUARY = '#38bdf8',
    DAM = '#94a3b8', FISHWAY = '#fed7aa', EEL_DARK = '#5c4033', EEL_BELLY = '#fef08a';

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

  /** Adult eel S-curve: dark brown back, pale yellow belly. */
  function adultEel(x, y, scale) {
    var sc = scale || 1;
    var d = 'M' + r1(x) + ',' + r1(y) +
      ' C' + r1(x + 18 * sc) + ',' + r1(y - 16 * sc) + ' ' + r1(x + 36 * sc) + ',' + r1(y + 16 * sc) + ' ' + r1(x + 54 * sc) + ',' + r1(y) +
      ' C' + r1(x + 68 * sc) + ',' + r1(y - 10 * sc) + ' ' + r1(x + 76 * sc) + ',' + r1(y + 6 * sc) + ' ' + r1(x + 84 * sc) + ',' + r1(y - 2 * sc);
    return path(d, EEL_BELLY, 9 * sc, ' stroke-linecap="round"') +
      path(d, EEL_DARK, 5.5 * sc, ' stroke-linecap="round"') +
      dot(x + 4 * sc, y - 2 * sc, 1.8 * sc, '#ffffff');
  }

  /** Glass eel / juvenile: thin short white curve with blue outline. */
  function glassEel(x, y, scale) {
    var sc = scale || 1;
    var d = 'M' + r1(x) + ',' + r1(y) +
      ' C' + r1(x + 10 * sc) + ',' + r1(y - 6 * sc) + ' ' + r1(x + 20 * sc) + ',' + r1(y + 6 * sc) + ' ' + r1(x + 30 * sc) + ',' + r1(y);
    return path(d, BLUE, 4.2 * sc, ' stroke-linecap="round"') +
      path(d, '#ffffff', 2.2 * sc, ' stroke-linecap="round"');
  }

  /** Flat leaf-shaped larva (light blue). */
  function larva(x, y, scale) {
    var sc = scale || 1;
    var d = 'M' + r1(x) + ',' + r1(y) +
      ' Q' + r1(x + 16 * sc) + ',' + r1(y - 12 * sc) + ' ' + r1(x + 32 * sc) + ',' + r1(y) +
      ' Q' + r1(x + 16 * sc) + ',' + r1(y + 12 * sc) + ' ' + r1(x) + ',' + r1(y) + ' Z';
    return '<path d="' + d + '" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
      dot(x + 6 * sc, y - 1 * sc, 1.5 * sc, INK);
  }

  /** Sea band with wave lines. */
  function seaBand(x, y, w, h) {
    return rect(x, y, w, h, SEA, null, 0, 6) +
      path('M' + r1(x + 8) + ',' + r1(y + h * 0.35) +
        ' Q' + r1(x + w * 0.25) + ',' + r1(y + h * 0.22) + ' ' + r1(x + w * 0.5) + ',' + r1(y + h * 0.35) +
        ' Q' + r1(x + w * 0.75) + ',' + r1(y + h * 0.48) + ' ' + r1(x + w - 8) + ',' + r1(y + h * 0.35),
        '#93c5fd', 2, ' stroke-linecap="round"');
  }

  /** Lagoon band (light blue). */
  function lagoonBand(x, y, w, h) {
    return rect(x, y, w, h, LAGOON, '#38bdf8', 1.5, 6);
  }

  /** Dam block with gate opening (openRatio 0 = closed, 0.5 = half, 1 = open). */
  function damGate(x, y, w, h, openRatio) {
    var gateW = Math.round(w * 0.44);
    var gx = x + (w - gateW) / 2;
    var gh = Math.round(h * openRatio);
    var out = rect(x, y, w, h, DAM, LINE, 2, 4);
    if (gh > 0) {
      out += rect(gx, y + h - gh, gateW, gh, '#e0f2fe', BLUE, 1.6, 2);
    } else {
      out += path('M' + r1(gx) + ',' + r1(y + 6) + ' V' + r1(y + h - 6) +
        ' M' + r1(gx + gateW) + ',' + r1(y + 6) + ' V' + r1(y + h - 6), LINE, 2);
    }
    return out;
  }

  /** Sloped light-orange fishway ramp with rough dots. */
  function fishway(x, y, w, h) {
    var p = '<polygon points="' + r1(x) + ',' + r1(y + h) + ' ' + r1(x + w) + ',' + r1(y) + ' ' +
      r1(x + w) + ',' + r1(y + 16) + ' ' + r1(x) + ',' + r1(y + h + 16) + '" fill="' + FISHWAY + '" stroke="' + ORANGE + '" stroke-width="1.8"/>';
    for (var i = 1; i <= 4; i++) {
      p += dot(x + (w * i) / 5, y + h - (h * i) / 5 + 8, 2.2, ORANGE);
    }
    return p;
  }

  /** Fine net across estuary. */
  function netMesh(x, y, w, h) {
    var s = rect(x, y, w, h, 'rgba(226,232,240,0.45)', RED, 2, 2);
    for (var ix = x + 6; ix < x + w; ix += 8) {
      s += path('M' + r1(ix) + ',' + r1(y) + ' V' + r1(y + h), RED, 1.2);
    }
    for (var iy = y + 8; iy < y + h; iy += 10) {
      s += path('M' + r1(x) + ',' + r1(iy) + ' H' + r1(x + w), RED, 1.2);
    }
    return s;
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..188], y in [18..164]) */
  function gateCasePic(kind) {
    var base = seaBand(20, 108, 66, 46) + lagoonBand(120, 108, 68, 46);
    if (kind === 'paint') {
      return base + damGate(84, 58, 38, 96, 0.5) +
        path('M76,56 H130', '#eab308', 6, ' stroke-linecap="round"') +
        rect(96, 36, 14, 14, '#fef08a', '#ca8a04', 1.6, 3);
    }
    if (kind === 'close') {
      return base + damGate(84, 58, 38, 96, 0) +
        crossMark(103, 128, 9);
    }
    if (kind === 'net') {
      return base + damGate(84, 58, 38, 96, 0.5) +
        netMesh(62, 106, 22, 48);
    }
    if (kind === 'open') {
      return base + damGate(84, 58, 38, 96, 1) +
        path('M58,132 H146', ORANGE, 3, ' stroke-linecap="round"') +
        path('M138,125 L148,132 L138,139', ORANGE, 3, ' stroke-linecap="round" stroke-linejoin="round"');
    }
    if (kind === 'ramp') {
      return base + damGate(84, 58, 38, 96, 0.5) +
        fishway(58, 74, 78, 42);
    }
    /* logbook */
    return base + damGate(84, 58, 38, 96, 0.5) +
      rect(34, 34, 38, 46, '#ffffff', SLATE, 2, 4) +
      path('M42,48 H64 M42,58 H64 M42,68 H56', SLATE, 2);
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'sea') return seaBand(cx - 22, cy - 16, 44, 32);
    if (kind === 'estuary') return rect(cx - 22, cy - 16, 44, 32, ESTUARY, BLUE, 1.5, 6) + glassEel(cx - 15, cy, 0.9);
    return lagoonBand(cx - 22, cy - 16, 44, 32) + adultEel(cx - 18, cy, 0.44);
  }

  /* ---------- Game 1: More or fewer glass eels entering? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var EEL_OPTS = [
    q('Ít hơn', 'Fewer'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn', 'More')
  ];
  var EEL_SHORT = [
    q('Ít hơn', 'Fewer'),
    q('Vẫn thế', 'Same'),
    q('Nhiều hơn', 'More')
  ];
  function s1Case(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'gate', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: EEL_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var GATE_CASES = [
    s1Case('g1', 'paint', 'Sơn lan can', 'Paint rail', 1,
      q('Giả sử người ta sơn lại lan can trên mặt đập cho đẹp hơn. Cá con vô đầm thay đổi sao?',
        'Suppose workers repaint the railing on top of the dam. How does glass-eel entry change?'),
      q('Đường nước vô đầm không đổi nên số cá con gần như vẫn thế.',
        'The opening into the lagoon stays the same, so entry stays about the same.')),
    s1Case('g2', 'close', 'Đóng kín cửa', 'Close gate', 0,
      q('Giả sử người ta đóng kín cửa đập suốt đêm trong mùa cá con. Cá con vô đầm ra sao?',
        'Suppose the sluice gate is shut tight all night during eel season. How does entry change?'),
      q('Đường vô đầm bị chặn kín nên cá con vô ít hơn hẳn.',
        'The way into the lagoon is blocked shut, so far fewer glass eels get in.')),
    s1Case('g3', 'net', 'Giăng lưới', 'Fine net', 0,
      q('Giả sử ai đó giăng lưới mắt nhỏ ngang cửa sông trước đập. Cá con vô đầm ra sao?',
        'Suppose someone stretches a fine-mesh net across the estuary before the dam. How does entry change?'),
      q('Lưới mắt nhỏ làm hẹp đường vô đầm nên cá con qua được ít hơn.',
        'The fine net narrows the path into the lagoon, so fewer glass eels get through.')),
    s1Case('g4', 'open', 'Mở hết cửa', 'Open wide', 2,
      q('Giả sử trạm mở hết cửa đập trong đêm đúng mùa cá con. Cá con vô đầm ra sao?',
        'Suppose the station opens the sluice gate fully on a season night. How does entry change?'),
      q('Đường vô đầm rộng hơn nên cá con bơi vô được nhiều hơn.',
        'The path into the lagoon is wider, so more glass eels can swim in.')),
    s1Case('g5', 'ramp', 'Lối đi nhám', 'Fishway', 2,
      q('Giả sử người ta làm thêm một lối đi ướt và nhám bên hông đập. Cá con vô đầm ra sao?',
        'Suppose engineers add a wet, textured fishway beside the dam. How does entry change?'),
      q('Đường vô đầm có thêm lối mới nên cá con lên được nhiều hơn.',
        'An extra path opens up into the lagoon, so more glass eels get in.')),
    s1Case('g6', 'logbook', 'Đổi người ghi', 'New clerk', 1,
      q('Giả sử trạm đổi người ghi sổ đếm cá ở trên bờ, mọi thứ dưới nước giữ nguyên. Cá con vô đầm ra sao?',
        'Suppose the station changes the clerk writing on shore while water and gate stay unchanged. How does entry change?'),
      q('Đường vô đầm vẫn giữ nguyên nên số cá con gần như vẫn thế.',
        'The path into the lagoon is unchanged, so glass-eel entry stays about the same.'))
  ];

  /* ---------- Game 2: Where does this stage happen? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  var PLACE_ROWS = [
    ['sea', 'Ngoài biển', 'Open sea'],
    ['estuary', 'Cửa sông', 'Estuary'],
    ['lagoon', 'Trong đầm, sông', 'Lagoon, river']
  ];
  function s2Case(id, answer, ask, why) {
    return { id: id, game: 'place', rows: PLACE_ROWS, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var PLACES = [
    s2Case('h1', 0,
      q('Trứng cá chình nở ra ấu trùng nhỏ.',
        'Eel eggs hatch into tiny larvae.'),
      q('Cá chình ra ngoài biển sâu để đẻ trứng nên trứng nở ở biển.',
        'Eels spawn in the deep ocean, so eggs hatch out at sea.')),
    s2Case('h2', 2,
      q('Cá ăn cua, cá nhỏ và lớn lên nhiều năm.',
        'Eels eat crabs and small fish and grow for years.'),
      q('Cá chình sống và lớn lên nhiều năm trong nước ngọt ở đầm, sông.',
        'Eels feed and grow for many years inside freshwater lagoons and rivers.')),
    s2Case('h3', 2,
      q('Ban ngày cá núp trong hang bùn nước ngọt.',
        'By day eels hide in muddy freshwater burrows.'),
      q('Hang bùn nước ngọt là nơi trú quen thuộc trong đầm và sông.',
        'Muddy freshwater burrows are typical shelter inside lagoons and rivers.')),
    s2Case('h4', 1,
      q('Cá con trong suốt vừa tới, bắt đầu quen nước ngọt.',
        'Clear glass eels arrive and start adjusting to fresh water.'),
      q('Cửa sông là vùng giao nhau nơi cá con quen dần nước ngọt.',
        'The estuary is the mixing zone where glass eels adjust to fresh water.')),
    s2Case('h5', 1,
      q('Cá trưởng thành đi ngang để từ nước ngọt ra nước mặn.',
        'Adult eels pass through on their way from fresh to salt water.'),
      q('Cửa sông nối đầm với biển nên cá lớn phải đi qua đây.',
        'The estuary links lagoon to sea, so departing adults pass through it.')),
    s2Case('h6', 0,
      q('Ấu trùng dẹt như lá trôi nhiều tháng theo dòng nước.',
        'Leaf-flat larvae drift for months on ocean currents.'),
      q('Ấu trùng trôi suốt nhiều tháng ngoài biển trước khi tới cửa sông.',
        'Larvae drift for months in the open sea before reaching the estuary.'))
  ];

  var GAMES = [
    {
      id: 'gate', task: 'b8tp-t1',
      name: q('Cá con vô đầm nhiều hay ít?', 'More or fewer glass eels?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với đêm mẫu (đang mùa cá con, cửa đập mở một nửa, chưa có lối đi riêng). Con đoán số cá con vô đầm.',
        'All cases are made up, changing one thing from the sample night (eel season, gate half open, no fishway yet). Predict how many glass eels get in.'),
      cases: GATE_CASES
    },
    {
      id: 'place', task: 'b8tp-t2',
      name: q('Chặng này ở đâu?', 'Where does this happen?'),
      rule: q('Đọc từng ý rồi chọn: A Ngoài biển, B Cửa sông hay C Trong đầm, sông.',
        'Read each clue and pick: A Open sea, B Estuary, or C Lagoon, river.'),
      cases: PLACES
    }
  ];

  var NEED = 4;

  function drawGate(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += gateCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'fewer' : c.answer === 1 ? 'same' : 'more';
      var count = c.answer === 0 ? 1 : c.answer === 1 ? 3 : 5;
      var inner = '';
      for (var i = 0; i < count; i++) {
        inner += glassEel(258 + (i % 2) * 32, 58 + i * 18, 0.9);
      }
      s += '<g class="found" data-state="' + st + '">' +
        lagoonBand(234, 34, 132, 120) + inner + '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Vô sao?', 'In?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = EEL_SHORT[c.answer];
      var rCol = c.answer === 0 ? RED : c.answer === 1 ? BLUE : GREEN;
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
        miniIcon(68, yc, row[0]) +
        KL.svg.t(222, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'gate' ? drawGate(c, done) : drawPlace(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-eel-lagoon-w', '.b8tp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tp .wk-seg{flex-wrap:wrap}.b8tp .wk-seg button{min-height:46px;min-width:48px}.b8tp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tp'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'gate' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GATE_CASES: GATE_CASES, PLACES: PLACES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, adultEel: adultEel, glassEel: glassEel,
      larva: larva, seaBand: seaBand, lagoonBand: lagoonBand, damGate: damGate,
      fishway: fishway, netMesh: netMesh, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-eel-lagoon/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
