/* [Opus] m7-probability widgets (Toán 7 KNTT, Bài 29–30: biến cố, xác suất của biến cố).
 *
 * "m7-probability/bag-spinner": three views.
 *   - Túi bi: choose how many red / blue / yellow balls (total 1..10). "Rút 1 lần" / "Rút 20 lần" draw one ball
 *     at random and PUT IT BACK. Bars show how often each colour came out, next to a dark mark at the share of
 *     that colour in the bag, so the child sees the frequency settle near it after many draws.
 *   - Vòng quay: a wheel cut into 2, 3, 4, 6 or 8 equal parts (numbers 1..k). Spin 1 or 20 times; the history
 *     shows long runs without the number k: the wheel has no memory.
 *   - Loại biến cố: an event about a bag, a die, two dice or a 4-part wheel; the child picks
 *     chắc chắn / không thể / ngẫu nhiên. The answer is COMPUTED by model.kind from the list of outcomes.
 * Randomness: model.rng(seed) is a seeded generator (mulberry32), so model.simulate is repeatable in tests.
 * The view seeds it from ctx.props.seed when given, otherwise from the clock (outside the model).
 * Pure model (no DOM) is exposed as KL.widgets['m7-probability/bag-spinner'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var COLOURS = [
    { id: 'red', name: { vi: 'đỏ', en: 'red' }, fill: '#dc2626', stroke: '#7f1d1d' },
    { id: 'blue', name: { vi: 'xanh', en: 'blue' }, fill: '#2563eb', stroke: '#1e3a8a' },
    { id: 'yellow', name: { vi: 'vàng', en: 'yellow' }, fill: '#facc15', stroke: '#a16207' }
  ];
  var PARTS = [2, 3, 4, 6, 8];
  var WHEEL_FILLS = ['#fecaca', '#bfdbfe', '#bbf7d0', '#fde68a', '#e9d5ff', '#fed7aa', '#a5f3fc', '#fbcfe8'];

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function isInt(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n; }
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function pairs() { var r = []; for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) r.push([i, j]); return r; }
  var BAG_32 = ['red', 'red', 'red', 'blue', 'blue'];   // one entry per ball: 3 red, 2 blue

  /* Events for the "Loại biến cố" view. `outcomes` lists every possible result (one entry per equally likely
   * result), `test` says whether the event happens for a result. The right answer is model.kind(outcomes, test). */
  var EVENTS = [
    { id: 'bag-red', scene: 'bag', outcomes: BAG_32, test: function (o) { return o === 'red'; },
      text: { vi: 'Rút được bi đỏ', en: 'You draw a red ball' } },
    { id: 'die-lt7', scene: 'die', outcomes: range(1, 6), test: function (o) { return o < 7; },
      text: { vi: 'Số chấm xuất hiện nhỏ hơn 7', en: 'The number of dots is less than 7' } },
    { id: 'bag-yellow', scene: 'bag', outcomes: BAG_32, test: function (o) { return o === 'yellow'; },
      text: { vi: 'Rút được bi vàng', en: 'You draw a yellow ball' } },
    { id: 'two-12', scene: 'two-dice', outcomes: pairs(), test: function (o) { return o[0] + o[1] === 12; },
      text: { vi: 'Tổng số chấm trên hai con xúc xắc bằng 12', en: 'The two dice show 12 dots in total' } },
    { id: 'spin-lt5', scene: 'spinner', outcomes: range(1, 4), test: function (o) { return o < 5; },
      text: { vi: 'Mũi tên dừng ở ô ghi số nhỏ hơn 5', en: 'The arrow stops on a number less than 5' } },
    { id: 'die-0', scene: 'die', outcomes: range(1, 6), test: function (o) { return o === 0; },
      text: { vi: 'Số chấm xuất hiện là 0', en: 'The die shows 0 dots' } },
    { id: 'bag-rb', scene: 'bag', outcomes: BAG_32, test: function (o) { return o === 'red' || o === 'blue'; },
      text: { vi: 'Rút được bi đỏ hoặc bi xanh', en: 'You draw a red or a blue ball' } },
    { id: 'die-even', scene: 'die', outcomes: range(1, 6), test: function (o) { return o % 2 === 0; },
      text: { vi: 'Số chấm xuất hiện là số chẵn', en: 'The number of dots is even' } },
    { id: 'two-13', scene: 'two-dice', outcomes: pairs(), test: function (o) { return o[0] + o[1] === 13; },
      text: { vi: 'Tổng số chấm trên hai con xúc xắc bằng 13', en: 'The two dice show 13 dots in total' } },
    { id: 'spin-3', scene: 'spinner', outcomes: range(1, 4), test: function (o) { return o === 3; },
      text: { vi: 'Mũi tên dừng ở ô ghi số 3', en: 'The arrow stops on number 3' } },
    { id: 'two-gt1', scene: 'two-dice', outcomes: pairs(), test: function (o) { return o[0] + o[1] > 1; },
      text: { vi: 'Tổng số chấm trên hai con xúc xắc lớn hơn 1', en: 'The two dice show more than 1 dot in total' } }
  ];

  var model = {
    COLOURS: COLOURS,
    COLOUR_IDS: COLOURS.map(function (c) { return c.id; }),
    MAX_BALLS: 10,
    PARTS: PARTS,
    EVENTS: EVENTS,
    KINDS: ['certain', 'impossible', 'random'],
    gcd: gcd,

    /** 'certain' | 'impossible' | 'random'. outcomes: every possible result; event: function(result) -> boolean,
     *  or an array of the results for which the event happens. */
    kind: function (outcomes, event) {
      if (!outcomes || !outcomes.length) return null;
      var test = typeof event === 'function' ? event : function (o) { return (event || []).indexOf(o) >= 0; };
      var hits = outcomes.filter(function (o) { return !!test(o); }).length;
      return hits === 0 ? 'impossible' : (hits === outcomes.length ? 'certain' : 'random');
    },

    /** favourable out of total equally likely results, as a fraction in lowest terms:
     *  { num, den, value, text } where text is '0', '1' or 'num/den'. Bad input -> null. */
    probability: function (favourable, total) {
      if (!isInt(favourable) || !isInt(total) || total <= 0 || favourable < 0 || favourable > total) return null;
      var g = gcd(favourable, total) || 1, num = favourable / g, den = total / g;
      return { num: num, den: den, value: favourable / total, text: num === 0 ? '0' : (den === 1 ? String(num) : num + '/' + den) };
    },

    /** Seeded pseudo-random generator (mulberry32). Returns a function giving numbers in [0, 1). */
    rng: function (seed) {
      var a = (Number(seed) >>> 0) || 0x9e3779b9;
      return function () {
        a = (a + 0x6d2b79f5) >>> 0;
        var t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },

    /** Number of balls in a bag { red, blue, yellow }. */
    total: function (bag) { return model.COLOUR_IDS.reduce(function (s, c) { return s + (bag && bag[c] > 0 ? bag[c] : 0); }, 0); },
    /** One entry per ball, colours in the fixed order red, blue, yellow. */
    balls: function (bag) {
      var r = [];
      model.COLOUR_IDS.forEach(function (c) { for (var i = 0; i < (bag[c] || 0); i++) r.push(c); });
      return r;
    },
    /** Change one colour by delta, keeping each count >= 0 and the total between 1 and MAX_BALLS. Returns a new bag. */
    change: function (bag, colour, delta) {
      var nb = {};
      model.COLOUR_IDS.forEach(function (c) { nb[c] = bag[c] || 0; });
      var next = nb[colour] + delta, tot = model.total(nb) + delta;
      if (next < 0 || tot < 1 || tot > model.MAX_BALLS) return nb;
      nb[colour] = next;
      return nb;
    },
    /** Draw one ball at random (every ball equally likely) and put it back: returns its colour id, or null if empty. */
    draw: function (bag, rand) {
      var b = model.balls(bag);
      if (!b.length) return null;
      var k = Math.floor(rand() * b.length);
      return b[Math.min(k, b.length - 1)];
    },
    /** n draws with replacement from a generator seeded with `seed`: { n, counts, draws }. Same seed, same result. */
    simulate: function (bag, n, seed) {
      var r = model.rng(seed), counts = {}, draws = [];
      model.COLOUR_IDS.forEach(function (c) { counts[c] = 0; });
      for (var i = 0; i < n; i++) { var c = model.draw(bag, r); draws.push(c); if (c) counts[c]++; }
      return { n: n, counts: counts, draws: draws };
    },
    /** Share of a colour in the bag, as model.probability. */
    share: function (bag, colour) { return model.probability(bag[colour] || 0, model.total(bag)); },
    /** True when every colour that is in the bag has the same number of balls (then the colours are equally likely). */
    equallyLikely: function (bag) {
      var used = model.COLOUR_IDS.map(function (c) { return bag[c] || 0; }).filter(function (k) { return k > 0; });
      return used.length > 0 && used.every(function (k) { return k === used[0]; });
    },

    /** Spin a wheel of `parts` equal parts numbered 1..parts. */
    spin: function (parts, rand) { return Math.min(parts, Math.floor(rand() * parts) + 1); },
    /** Part i (1..parts) covers [start, end] degrees, clockwise from 12 o'clock; every part is 360/parts degrees. */
    sector: function (parts, i) { var a = 360 / parts; return [(i - 1) * a, i * a]; },
    /** Longest run of consecutive results that are NOT `target`. */
    longestRun: function (results, target) {
      var best = 0, cur = 0;
      (results || []).forEach(function (r) { if (r === target) cur = 0; else { cur++; if (cur > best) best = cur; } });
      return best;
    },
    /** Answer for one of the EVENTS (by id). */
    eventKind: function (id) {
      var e = EVENTS.filter(function (x) { return x.id === id; })[0];
      return e ? model.kind(e.outcomes, e.test) : null;
    }
  };

  var KIND_LABEL = {
    certain: { vi: 'Chắc chắn', en: 'Certain' },
    impossible: { vi: 'Không thể', en: 'Impossible' },
    random: { vi: 'Ngẫu nhiên', en: 'Random' }
  };

  function bagSpinner(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var props = (ctx && ctx.props) || {};
    var rand = model.rng(props.seed != null ? props.seed : (Date.now() % 2147483647));
    var st = {
      view: 'bag',
      bag: { red: 3, blue: 2, yellow: 0 }, draws: [], singles: 0,
      parts: 4, spins: [],
      ev: 0, picked: null, right: 0
    };
    function colour(id) { return COLOURS.filter(function (c) { return c.id === id; })[0]; }
    function pct(k, n) { return n ? Math.round(100 * k / n) + '%' : '0%'; }

    KL.ui.addStyle('m7-probability', '.pb-lab .pb-pane[hidden]{display:none}.pb-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:flex-end;margin-top:.6rem}' +
      '.pb-lab .wk-btn.pb-big{min-height:48px;font-size:1rem;padding:.4rem 1rem}.pb-step{display:flex;align-items:center;gap:.35rem}' +
      '.pb-step .wk-btn{min-width:44px;font-size:1.1rem}.pb-step .wk-value{min-width:2.2rem;text-align:center}' +
      '.pb-hist{display:flex;flex-wrap:wrap;gap:.25rem;margin-top:.5rem;min-height:2rem}.pb-hist span{display:inline-block;min-width:1.8rem;text-align:center;border-radius:8px;padding:.15rem .3rem;font-weight:800;background:var(--soft)}' +
      '.pb-hist span.pb-hit{background:#fde68a}.pb-event{font-size:1.05rem;font-weight:800;margin-top:.5rem}' +
      '.pb-kinds button.ok{border-color:var(--ok)}.pb-kinds button.no{border-color:var(--no)}');

    var root0 = h('div.pb-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }
    function btn(label, role, fn) { return h('button.wk-btn.pb-big', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }

    var viewSeg = seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'bag', label: { vi: 'Túi bi', en: 'Bag of balls' } },
      { value: 'spinner', label: { vi: 'Vòng quay', en: 'Spinner' } },
      { value: 'classify', label: { vi: 'Loại biến cố', en: 'Kinds of event' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view');
    root0.appendChild(h('div.wk-controls', null, [viewSeg.node]));

    /* ---------- drawing helpers (DOM) ---------- */
    function txt(x, y, s, size, fill, anchor, role) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size || 20, 'font-weight': 800, fill: fill || C.ink, text: s, 'data-role': role || null });
    }
    function ball(parent, x, y, r, cid, cls) {
      var c = colour(cid);
      parent.appendChild(el('circle', { cx: x, cy: y, r: r, fill: c.fill, stroke: c.stroke, 'stroke-width': 2.5, class: cls || null, 'data-colour': cid }));
      parent.appendChild(el('circle', { cx: x - r * 0.35, cy: y - r * 0.35, r: r * 0.25, fill: '#fff', 'fill-opacity': 0.55 }));
    }
    function sack(parent, cx, cy, list, r) {
      parent.appendChild(el('path', { d: 'M' + (cx - 52) + ',' + (cy - 78) + ' C' + (cx - 120) + ',' + (cy - 20) + ' ' + (cx - 112) + ',' + (cy + 84) + ' ' + cx + ',' + (cy + 84) +
        ' C' + (cx + 112) + ',' + (cy + 84) + ' ' + (cx + 120) + ',' + (cy - 20) + ' ' + (cx + 52) + ',' + (cy - 78) + ' Z', fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 3.5 }));
      parent.appendChild(el('path', { d: 'M' + (cx - 58) + ',' + (cy - 86) + ' Q' + cx + ',' + (cy - 70) + ' ' + (cx + 58) + ',' + (cy - 86), fill: 'none', stroke: '#b45309', 'stroke-width': 6, 'stroke-linecap': 'round' }));
      var per = list.length > 6 ? 4 : 3, g = r * 2.4, rows = Math.ceil(list.length / per);
      list.forEach(function (cid, i) {
        var row = Math.floor(i / per), inRow = Math.min(per, list.length - row * per), col = i % per;
        ball(parent, cx + (col - (inRow - 1) / 2) * g, cy + 18 + (row - (rows - 1) / 2) * g, r, cid, 'pb-ball');
      });
    }
    function sectorPath(cx, cy, r, a0, a1) {
      var p0 = S.onCircle(cx, cy, r, a0), p1 = S.onCircle(cx, cy, r, a1);
      return 'M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1.x + ',' + p1.y + ' Z';
    }
    function wheel(parent, cx, cy, r, parts, size) {
      for (var i = 1; i <= parts; i++) {
        var s = model.sector(parts, i);
        parent.appendChild(el('path', { d: sectorPath(cx, cy, r, s[0], s[1]), fill: WHEEL_FILLS[(i - 1) % WHEEL_FILLS.length], stroke: C.ink, 'stroke-width': 2.5, class: 'pb-sector', 'data-part': String(i) }));
        var m = S.onCircle(cx, cy, r * 0.78, (s[0] + s[1]) / 2);
        parent.appendChild(txt(m.x, m.y + size * 0.35, String(i), size, C.ink));
      }
      parent.appendChild(el('circle', { cx: cx, cy: cy, r: r, fill: 'none', stroke: C.ink, 'stroke-width': 3.5 }));
    }
    function needle(parent, cx, cy, len, deg) {
      var p = S.onCircle(cx, cy, len, deg), l = S.onCircle(cx, cy, 14, deg - 90), rr = S.onCircle(cx, cy, 14, deg + 90);
      parent.appendChild(el('path', { d: 'M' + l.x + ',' + l.y + ' L' + p.x + ',' + p.y + ' L' + rr.x + ',' + rr.y + ' Z', fill: C.ink, 'data-role': 'needle', 'data-angle': String(Math.round(deg)) }));
      parent.appendChild(el('circle', { cx: cx, cy: cy, r: 12, fill: '#fff', stroke: C.ink, 'stroke-width': 3 }));
    }
    function die(parent, cx, cy, s, n) {
      parent.appendChild(el('rect', { x: cx - s / 2, y: cy - s / 2, width: s, height: s, rx: s * 0.18, fill: '#fff', stroke: C.ink, 'stroke-width': 3 }));
      if (!n) { parent.appendChild(txt(cx, cy + s * 0.18, '?', s * 0.5, C.purple)); return; }
      var a = s * 0.27, P = { c: [0, 0], tl: [-a, -a], tr: [a, -a], bl: [-a, a], br: [a, a], ml: [-a, 0], mr: [a, 0] };
      var L = { 1: ['c'], 2: ['tl', 'br'], 3: ['tl', 'c', 'br'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'ml', 'bl', 'tr', 'mr', 'br'] }[n];
      L.forEach(function (k) { parent.appendChild(el('circle', { cx: cx + P[k][0], cy: cy + P[k][1], r: s * 0.09, fill: C.ink, class: 'pb-pip' })); });
    }

    /* ---------- BAG pane ---------- */
    var bagPane = h('div.pb-pane');
    var bagSvg = S.create(480, 400, { alt: { vi: 'Túi bi và các thanh cho biết mỗi màu ra bao nhiêu lần', en: 'A bag of balls and bars showing how often each colour came out' } });
    var bagOut = h('div.wk-readout', { 'data-role': 'bag-out' });
    var bagMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var steppers = h('div.pb-row');
    COLOURS.forEach(function (c) {
      var out = h('span.wk-value', { 'data-role': 'count-' + c.id });
      steppers.appendChild(h('div.wk-group', null, [bi({ vi: 'Bi ' + c.name.vi, en: c.name.en.charAt(0).toUpperCase() + c.name.en.slice(1) + ' balls' }, 'span', 'wk-label'),
        h('div.pb-step', null, [
          h('button.wk-btn', { type: 'button', 'data-role': 'minus-' + c.id, 'aria-label': KL.i18n.plain({ vi: 'Bớt một bi ' + c.name.vi, en: 'One ' + c.name.en + ' ball fewer' }), onclick: function () { setBag(model.change(st.bag, c.id, -1)); } }, '−'),
          out,
          h('button.wk-btn', { type: 'button', 'data-role': 'plus-' + c.id, 'aria-label': KL.i18n.plain({ vi: 'Thêm một bi ' + c.name.vi, en: 'One more ' + c.name.en + ' ball' }), onclick: function () { setBag(model.change(st.bag, c.id, 1)); } }, '+')
        ])]));
    });
    var draw1 = btn({ vi: 'Rút 1 lần', en: 'Draw once' }, 'draw1', function () { drawBalls(1); });
    var draw20 = btn({ vi: 'Rút 20 lần', en: 'Draw 20 times' }, 'draw20', function () { drawBalls(20); });
    var bagReset = btn({ vi: 'Làm lại', en: 'Start again' }, 'bag-reset', function () { st.draws = []; drawBag(); });
    bagPane.appendChild(bagSvg);
    bagPane.appendChild(steppers);
    bagPane.appendChild(h('div.pb-row', null, [draw1, draw20, bagReset]));
    bagPane.appendChild(bagOut);
    bagPane.appendChild(bagMsg);

    function setBag(nb) {
      var same = model.COLOUR_IDS.every(function (c) { return nb[c] === st.bag[c]; });
      if (same) return;
      st.bag = nb; st.draws = []; drawBag();
    }
    function drawBalls(n) {
      for (var i = 0; i < n; i++) st.draws.push(model.draw(st.bag, rand));
      if (n === 1) { st.singles++; if (st.singles >= 3) ctx.done('one'); }
      if (st.draws.length >= 100) ctx.done('many');
      drawBag();
    }
    function counts() {
      var k = {};
      model.COLOUR_IDS.forEach(function (c) { k[c] = 0; });
      st.draws.forEach(function (c) { k[c]++; });
      return k;
    }

    function drawBag() {
      var tot = model.total(st.bag), n = st.draws.length, k = counts(), last = st.draws[n - 1];
      S.clear(bagSvg);
      bagSvg.appendChild(el('rect', { x: 0, y: 0, width: 480, height: 400, rx: 16, fill: '#f8fafc' }));
      sack(bagSvg, 130, 112, model.balls(st.bag), 16);
      // the ball just drawn
      bagSvg.appendChild(el('rect', { x: 290, y: 34, width: 160, height: 150, rx: 18, fill: '#fff', stroke: C.line, 'stroke-width': 3, 'stroke-dasharray': last ? null : '8 6' }));
      bagSvg.appendChild(S.biText(370, 66, { vi: 'Vừa rút', en: 'Just drawn' }, { size: 20, weight: 800, fill: C.muted }));
      if (last) ball(bagSvg, 370, 128, 30, last, 'pb-last');
      else bagSvg.appendChild(txt(370, 142, '?', 40, C.purple));
      // frequency bars: one row per colour in the bag
      var used = model.COLOUR_IDS.filter(function (c) { return st.bag[c] > 0; });
      var x0 = 64, w = 300, y = 236;
      bagSvg.appendChild(txt(x0, y - 14, '0', 20, C.muted));
      bagSvg.appendChild(txt(x0 + w, y - 14, '1', 20, C.muted));
      used.forEach(function (cid, i) {
        var c = colour(cid), yy = y + i * 54, share = model.share(st.bag, cid), f = n ? k[cid] / n : 0;
        ball(bagSvg, 30, yy + 16, 13, cid);
        bagSvg.appendChild(el('rect', { x: x0, y: yy, width: w, height: 32, rx: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 2 }));
        if (f > 0) bagSvg.appendChild(el('rect', { x: x0, y: yy, width: +(w * f).toFixed(1), height: 32, rx: 6, fill: c.fill, 'fill-opacity': 0.75, class: 'pb-bar', 'data-colour': cid, 'data-freq': f.toFixed(4) }));
        var mx = +(x0 + w * share.value).toFixed(1);
        bagSvg.appendChild(el('line', { x1: mx, y1: yy - 6, x2: mx, y2: yy + 38, stroke: C.ink, 'stroke-width': 4, class: 'pb-mark', 'data-colour': cid, 'data-share': share.text }));
        bagSvg.appendChild(txt(470, yy + 24, n ? k[cid] + '/' + n : '0', 20, C.ink, 'end'));
      });
      // readouts (HTML)
      COLOURS.forEach(function (c) { var o = steppers.querySelector('[data-role="count-' + c.id + '"]'); o.textContent = String(st.bag[c.id]); });
      KL.ui.clear(bagOut);
      bagOut.appendChild(bi({ vi: 'Trong túi: ' + tot + ' viên', en: 'In the bag: ' + tot + ' balls' }, 'span', 'wk-value'));
      bagOut.appendChild(bi({ vi: 'Đã rút: ' + n + ' lần', en: 'Draws so far: ' + n }, 'span', 'wk-value'));
      used.forEach(function (cid) {
        var c = colour(cid), sh = model.share(st.bag, cid);
        bagOut.appendChild(h('span.wk-value', { 'data-role': 'freq-' + cid, style: 'border-left:6px solid ' + c.fill }, [bi({
          vi: 'Bi ' + c.name.vi + ': ' + k[cid] + ' lần (' + pct(k[cid], n) + ') · trong túi ' + sh.text,
          en: c.name.en.charAt(0).toUpperCase() + c.name.en.slice(1) + ': ' + k[cid] + ' times (' + pct(k[cid], n) + ') · in bag ' + sh.text })]));
      });
      KL.ui.clear(bagMsg).appendChild(bi(bagMessage(tot, n, used)));
    }
    function bagMessage(tot, n, used) {
      if (used.length === 1) {
        var only = colour(used[0]).name;
        return { vi: 'Túi chỉ có bi ' + only.vi + '. “Rút được bi ' + only.vi + '” là biến cố chắc chắn, xác suất bằng 1. Rút được màu khác là biến cố không thể, xác suất bằng 0.',
          en: 'The bag holds only ' + only.en + ' balls. “Draw a ' + only.en + ' ball” is a certain event: probability 1. Any other colour is impossible: probability 0.' };
      }
      if (n === 0) return { vi: 'Túi có ' + tot + ' viên bi giống nhau, chỉ khác màu. Bấm “Rút 1 lần”: lấy ngẫu nhiên 1 viên, xem màu rồi bỏ lại vào túi và lắc đều.',
        en: 'The bag holds ' + tot + ' balls that differ only in colour. Press “Draw once”: take one at random, look at its colour, put it back and shake.' };
      if (n < 20) return { vi: 'Con không đoán trước được lần sau ra màu gì. Mỗi màu ở đây là một biến cố ngẫu nhiên. Bấm “Rút 20 lần” vài lượt xem sao.',
        en: 'You cannot tell which colour comes next. Each colour here is a random event. Press “Draw 20 times” a few times and watch.' };
      var eq = model.equallyLikely(st.bag), p = model.probability(1, used.length);
      var tail = eq ? { vi: ' Các màu có số bi bằng nhau nên đồng khả năng: xác suất mỗi màu là ' + p.text + '.', en: ' The colours have equal numbers of balls, so they are equally likely: each has probability ' + p.text + '.' }
        : { vi: ' Số bi các màu khác nhau nên không đồng khả năng, màu nhiều bi hơn sẽ ra nhiều hơn.', en: ' The colours have different numbers of balls, so they are not equally likely: the colour with more balls comes out more often.' };
      return { vi: 'Đã rút ' + n + ' lần. Rút càng nhiều, mỗi thanh màu càng gần vạch đen, là tỉ lệ bi màu đó trong túi.' + tail.vi,
        en: n + ' draws so far. The more you draw, the closer each bar gets to its black mark: the share of that colour in the bag.' + tail.en };
    }

    /* ---------- SPINNER pane ---------- */
    var spinPane = h('div.pb-pane');
    var spinSvg = S.create(480, 300, { alt: { vi: 'Vòng quay chia các phần bằng nhau, có mũi tên ở tâm', en: 'A spinner cut into equal parts with an arrow at the centre' } });
    var spinOut = h('div.wk-readout', { 'data-role': 'spin-out' });
    var hist = h('div.pb-hist', { 'data-role': 'history' });
    var spinMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'spin-msg' });
    var partsSeg = seg({ vi: 'Số phần bằng nhau', en: 'Equal parts' }, PARTS.map(function (p) { return { value: p, label: String(p) }; }),
      function () { return st.parts; }, function (v) { if (v !== st.parts) { st.parts = v; st.spins = []; st.angle = null; drawSpin(); } }, 'parts');
    var spin1 = btn({ vi: 'Quay 1 lần', en: 'Spin once' }, 'spin1', function () { doSpin(1); });
    var spin20 = btn({ vi: 'Quay 20 lần', en: 'Spin 20 times' }, 'spin20', function () { doSpin(20); });
    var spinReset = btn({ vi: 'Làm lại', en: 'Start again' }, 'spin-reset', function () { st.spins = []; st.angle = null; drawSpin(); });
    spinPane.appendChild(spinSvg);
    spinPane.appendChild(h('div.pb-row', null, [partsSeg.node]));
    spinPane.appendChild(h('div.pb-row', null, [spin1, spin20, spinReset]));
    spinPane.appendChild(spinOut);
    spinPane.appendChild(bi({ vi: '24 lần quay gần nhất (ô vàng: ra số lớn nhất)', en: 'Last 24 spins (yellow: the biggest number)' }, 'span', 'wk-label'));
    spinPane.appendChild(hist);
    spinPane.appendChild(spinMsg);

    function doSpin(n) {
      for (var i = 0; i < n; i++) {
        var r = model.spin(st.parts, rand), s = model.sector(st.parts, r);
        st.spins.push(r);
        st.angle = s[0] + (0.15 + 0.7 * rand()) * (s[1] - s[0]);   // somewhere inside the winning part
      }
      if (st.parts === 6 && st.spins.length >= 40) ctx.done('spin');
      drawSpin();
    }
    function drawSpin() {
      var k = st.parts, n = st.spins.length, last = st.spins[n - 1];
      S.clear(spinSvg);
      spinSvg.appendChild(el('rect', { x: 0, y: 0, width: 480, height: 300, rx: 16, fill: '#f8fafc' }));
      wheel(spinSvg, 150, 150, 125, k, k > 6 ? 24 : 28);
      needle(spinSvg, 150, 150, 72, st.angle == null ? 0 : st.angle);
      spinSvg.appendChild(S.biText(380, 80, { vi: 'Vừa quay', en: 'Last spin' }, { size: 20, weight: 800, fill: C.muted }));
      spinSvg.appendChild(txt(380, 170, last ? String(last) : '?', 64, last ? C.ink : C.purple, 'middle', 'last-spin'));
      spinSvg.appendChild(S.biText(380, 236, { vi: 'mỗi phần: 1/' + k, en: 'each part: 1/' + k }, { size: 22, weight: 800, fill: C.purple }));
      var cnt = []; for (var i = 1; i <= k; i++) cnt.push(0);
      st.spins.forEach(function (r) { cnt[r - 1]++; });
      KL.ui.clear(spinOut);
      spinOut.appendChild(bi({ vi: 'Đã quay: ' + n + ' lần', en: 'Spins so far: ' + n }, 'span', 'wk-value'));
      cnt.forEach(function (c, i) {
        spinOut.appendChild(h('span.wk-value', { 'data-role': 'spin-count-' + (i + 1), style: 'border-left:6px solid ' + WHEEL_FILLS[i % WHEEL_FILLS.length] }, (i + 1) + ': ' + c + ' (' + pct(c, n) + ')'));
      });
      KL.ui.clear(hist);
      st.spins.slice(-24).forEach(function (r) { hist.appendChild(h('span' + (r === k ? '.pb-hit' : ''), null, String(r))); });
      var run = model.longestRun(st.spins, k), msg;
      if (n === 0) msg = { vi: 'Vòng quay chia ' + k + ' phần bằng nhau, nên ' + k + ' biến cố “dừng ở số 1”, …, “dừng ở số ' + k + '” đồng khả năng. Mỗi lần quay luôn dừng ở đúng một phần, nên xác suất mỗi phần là 1/' + k + '.',
        en: 'The spinner has ' + k + ' equal parts, so the ' + k + ' events “stops on 1”, …, “stops on ' + k + '” are equally likely. Each spin stops on exactly one part, so each part has probability 1/' + k + '.' };
      else if (n < 20) msg = { vi: 'Mỗi lần quay, con không biết trước mũi tên dừng ở đâu. Quay thêm nhiều lần nữa nhé.', en: 'You cannot tell where the arrow will stop. Spin many more times.' };
      else msg = { vi: 'Có lúc quay ' + run + ' lần liền không ra số ' + k + '. Vòng quay không nhớ các lần trước: lần sau xác suất ra số ' + k + ' vẫn là 1/' + k + '. Quay rất nhiều lần thì mỗi số ra khoảng ' + pct(1, k) + ' số lần.',
        en: 'Once there were ' + run + ' spins in a row without a ' + k + '. The spinner does not remember: next time the probability of ' + k + ' is still 1/' + k + '. Over very many spins each number comes up about ' + pct(1, k) + ' of the time.' };
      KL.ui.clear(spinMsg).appendChild(bi(msg));
    }

    /* ---------- CLASSIFY pane ---------- */
    var clsPane = h('div.pb-pane');
    var clsSvg = S.create(480, 230, { alt: { vi: 'Đồ vật trong trò chơi: túi bi, xúc xắc hoặc vòng quay', en: 'The object in the game: a bag, a die or a spinner' } });
    var sceneLine = h('div.wk-label', { 'data-role': 'scene' });
    var eventLine = h('div.pb-event', { 'data-role': 'event' });
    var kindsBox = h('div.wk-seg.pb-kinds', { role: 'group', 'data-role': 'kinds' });
    var clsMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cls-msg' });
    var score = h('span.wk-value', { 'data-role': 'score' });
    var nextBtn = btn({ vi: 'Biến cố khác', en: 'Next event' }, 'next-event', function () { st.ev = (st.ev + 1) % EVENTS.length; st.picked = null; drawCls(); });
    clsPane.appendChild(clsSvg);
    clsPane.appendChild(sceneLine);
    clsPane.appendChild(eventLine);
    clsPane.appendChild(h('div.pb-row', null, [kindsBox]));
    clsPane.appendChild(h('div.pb-row', null, [nextBtn, score]));
    clsPane.appendChild(clsMsg);

    var SCENES = {
      bag: { vi: 'Túi có 3 bi đỏ và 2 bi xanh. Rút ngẫu nhiên 1 viên.', en: 'A bag holds 3 red and 2 blue balls. Draw one at random.' },
      die: { vi: 'Gieo một con xúc xắc cân đối.', en: 'Roll one fair die.' },
      'two-dice': { vi: 'Gieo hai con xúc xắc cân đối.', en: 'Roll two fair dice.' },
      spinner: { vi: 'Quay vòng quay chia 4 phần bằng nhau, ghi số 1, 2, 3, 4.', en: 'Spin a wheel with 4 equal parts numbered 1, 2, 3, 4.' }
    };
    function why(e, k) {
      var hits = e.outcomes.filter(e.test).length, all = e.outcomes.length;
      if (k === 'certain') return { vi: 'Mọi kết quả có thể đều làm biến cố này xảy ra, nên biến cố luôn xảy ra. Đó là biến cố chắc chắn, xác suất bằng 1.', en: 'Every possible result makes this event happen, so it always happens: a certain event, probability 1.' };
      if (k === 'impossible') return { vi: 'Không kết quả nào làm biến cố này xảy ra, nên biến cố không bao giờ xảy ra. Đó là biến cố không thể, xác suất bằng 0.', en: 'No possible result makes this event happen, so it never happens: an impossible event, probability 0.' };
      return { vi: 'Có kết quả làm biến cố xảy ra, có kết quả thì không (' + hits + ' trong ' + all + ' kết quả). Ta không biết trước: biến cố ngẫu nhiên.' + (hits * 10 < all ? ' Hiếm nhưng vẫn có thể xảy ra.' : ''),
        en: 'Some results make it happen and some do not (' + hits + ' of ' + all + ' results). We cannot know in advance: a random event.' + (hits * 10 < all ? ' Rare, but it can still happen.' : '') };
    }
    function drawScene(scene) {
      S.clear(clsSvg);
      clsSvg.appendChild(el('rect', { x: 0, y: 0, width: 480, height: 230, rx: 16, fill: '#f8fafc' }));
      if (scene === 'bag') sack(clsSvg, 240, 122, BAG_32, 17);
      else if (scene === 'die') die(clsSvg, 240, 115, 120, 0);
      else if (scene === 'two-dice') { die(clsSvg, 170, 115, 110, 0); die(clsSvg, 310, 115, 110, 0); }
      else { wheel(clsSvg, 240, 115, 100, 4, 30); needle(clsSvg, 240, 115, 56, 20); }
    }
    function drawCls() {
      var e = EVENTS[st.ev], k = model.kind(e.outcomes, e.test);
      drawScene(e.scene);
      clsSvg.setAttribute('data-scene', e.scene);
      KL.ui.clear(sceneLine).appendChild(bi(SCENES[e.scene]));
      KL.ui.clear(eventLine).appendChild(bi({ vi: 'Biến cố: “' + e.text.vi + '”', en: 'Event: “' + e.text.en + '”' }));
      eventLine.setAttribute('data-event', e.id);
      KL.ui.clear(kindsBox);
      model.KINDS.forEach(function (kk) {
        var cls = st.picked === kk ? (kk === k ? 'ok' : 'no') : (st.picked === k && kk === k ? 'ok' : '');
        kindsBox.appendChild(h('button', { type: 'button', class: cls || null, 'aria-pressed': st.picked === kk ? 'true' : 'false', 'data-value': kk,
          onclick: function () { pick(kk); } }, bi(KIND_LABEL[kk])));
      });
      KL.ui.clear(score).appendChild(bi({ vi: 'Đúng: ' + st.right, en: 'Correct: ' + st.right }));
      var m;
      if (!st.picked) m = { vi: 'Biến cố này là chắc chắn, không thể hay ngẫu nhiên? Con nghĩ về mọi kết quả có thể xảy ra.', en: 'Is this event certain, impossible or random? Think about every result that can happen.' };
      else if (st.picked === k) m = why(e, k);
      else m = { vi: 'Chưa đúng. ' + why(e, k).vi, en: 'Not quite. ' + why(e, k).en };
      KL.ui.clear(clsMsg).appendChild(bi(m));
    }
    function pick(kk) {
      if (st.picked) return;
      var e = EVENTS[st.ev];
      st.picked = kk;
      if (kk === model.kind(e.outcomes, e.test)) { st.right++; if (st.right >= 5) ctx.done('classify'); }
      drawCls();
    }

    root0.appendChild(bagPane);
    root0.appendChild(spinPane);
    root0.appendChild(clsPane);
    function show() {
      bagPane.hidden = st.view !== 'bag'; spinPane.hidden = st.view !== 'spinner'; clsPane.hidden = st.view !== 'classify';
      if (st.view === 'bag') drawBag(); else if (st.view === 'spinner') drawSpin(); else drawCls();
    }
    show();
    return { destroy: function () {} };
  }
  bagSpinner.model = model;

  KL.registerWidget('m7-probability/bag-spinner', bagSpinner);
})(typeof window !== 'undefined' ? window : globalThis);
