/* Widget for b12-linkage: (1) read linkage from gamete counts; (2) find the middle gene from three distances.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** link game: counts of the four gametes; none new = no exchange, all equal = independent, uneven = exchange. map game: the gene in the middle is the one left out of the longest distance. */
  function link(c) { var hi = Math.max.apply(null, c.k), lo = Math.min.apply(null, c.k); return lo === 0 ? 0 : hi - lo <= 6 ? 2 : 1; }
  function middle(c) { var m = Math.max(c.ab, c.bc, c.ac); return m === c.bc ? 0 : m === c.ac ? 1 : 2; }
  function found(c) { return c.game === 'link' ? link(c) : middle(c); }
  var LT = [q('Dính nhau, không đổi đoạn', 'Linked, no exchange'), q('Dính nhau, có đổi đoạn', 'Linked, with exchange'), q('Phân li độc lập', 'Independent')];
  function m(id, k, answer, why) { var t = 'AB ' + k[0] + ', Ab ' + k[1] + ', aB ' + k[2] + ', ab ' + k[3]; return { id: id, game: 'link', k: k, opts: LT, answer: answer, ask: q('Trong 100 giao tử: ' + t + '. Hai gene thế nào?', 'In 100 gametes: ' + t + '. How do the two genes behave?'), why: why }; }
  var LINKS = [
    m('a1', [50, 0, 0, 50], 0, q('Chỉ có hai kiểu cũ.', 'Just the two old types.')),
    m('a2', [25, 25, 25, 25], 2, q('Bốn kiểu bằng nhau.', 'Four equal types.')),
    m('a3', [26, 24, 24, 26], 2, q('Lệch chút xíu là do may rủi.', 'The tiny difference is chance.')),
    m('a4', [40, 10, 10, 40], 1, q('Kiểu mới có, nhưng ít.', 'There are new types, but few.')),
    m('a5', [8, 42, 42, 8], 1, q('Ở cây này, Ab và aB mới là kiểu cũ.', 'In this plant Ab and aB are the old types.')),
    m('a6', [0, 50, 50, 0], 0, q('Ab luôn đi với nhau, aB cũng vậy.', 'Ab always travels together, and so does aB.'))
  ];
  var MT = [q('Gene A', 'Gene A'), q('Gene B', 'Gene B'), q('Gene C', 'Gene C')];
  function r(id, ab, bc, ac, answer, why) { var t = 'A–B ' + ab + ', B–C ' + bc + ', A–C ' + ac; return { id: id, game: 'map', ab: ab, bc: bc, ac: ac, opts: MT, answer: answer, ask: q('Khoảng cách: ' + t + '. Gene nào ở giữa?', 'Distances: ' + t + '. Which gene is in the middle?'), why: why }; }
  var MAPS = [
    r('b1', 30, 20, 10, 2, q('10 + 20 = 30.', '10 + 20 = 30.')),
    r('b2', 11, 25, 14, 0, q('11 + 14 = 25.', '11 + 14 = 25.')),
    r('b3', 6, 18, 12, 0, q('6 + 12 = 18.', '6 + 12 = 18.')),
    r('b4', 8, 14, 22, 1, q('8 + 14 = 22.', '8 + 14 = 22.')),
    r('b5', 5, 32, 37, 1, q('B nằm rất sát A.', 'B sits very close to A.')),
    r('b6', 28, 7, 21, 2, q('21 + 7 = 28.', '21 + 7 = 28.'))
  ];
  var GAMES = [
    { id: 'link', task: 'b12lk-t1', name: q('Dính hay rời', 'Linked or not'), rule: q('Hai kiểu mà thôi: dính chặt. Bốn kiểu đều nhau: độc lập. Bốn kiểu, hai nhiều hai ít: có đổi đoạn.', 'Two types and no more: tightly linked. Four equal types: independent. Two common and two rare: exchange.'), cases: LINKS },
    { id: 'map', task: 'b12lk-t2', name: q('Ai đứng giữa', 'Who is in the middle'), rule: q('Hai gene xa nhau nhất đứng ở hai đầu.', 'The two genes farthest apart are at the ends.'), cases: MAPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, h, x, k, pos;
    if (c.game === 'link') {
      for (i = 0; i < 4; i += 1) { h = c.k[i] * 2.1; x = 44 + i * 86; if (h) s += '<rect x="' + x + '" y="' + (150 - h) + '" width="54" height="' + h + '" fill="' + (c.k[i] > 24 ? '#60a5fa' : '#fb923c') + '" stroke="' + INK + '" stroke-width="3"/>'; s += big(x + 27, 184, ['A B', 'A b', 'a B', 'a b'][i], INK, 26); }
      if (!done) return s + big(200, 254, '?', RED, 56);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 2) s += path('M130,232 H180 M220,232 H270', BLUE, 14); else s += path('M130,232 H270', BLUE, 14);
      s += dot(150, 232, 13, '#facc15') + dot(250, 232, 13, '#facc15');
      if (n === 1) s += path('M186,214 L214,250 M214,214 L186,250', RED, 6);
      return s + '</g>';
    }
    s += path('M50,150 H350', BLUE, 16);
    if (!done) return s + big(200, 92, '?', RED, 64);
    k = [['B', 'A', 'C', c.ab, c.ac], ['A', 'B', 'C', c.ab, c.bc], ['A', 'C', 'B', c.ac, c.bc]][n];
    pos = 70 + 260 * k[3] / (k[3] + k[4]);
    s += '<g class="found" data-n="' + n + '">' + dot(70, 150, 15, '#facc15') + dot(pos.toFixed(1), 150, 15, '#ef4444') + dot(330, 150, 15, '#facc15') + big(70, 110, k[0], INK, 36) + big(pos.toFixed(1), 214, k[1], RED, 36) + big(330, 110, k[2], INK, 36);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-linkage-w', '.b12lk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12lk .wk-seg{flex-wrap:wrap}.b12lk .wk-seg button{min-height:46px;min-width:48px}.b12lk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12lk'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LINKS: LINKS, MAPS: MAPS, link: link, middle: middle, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-linkage/map-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
