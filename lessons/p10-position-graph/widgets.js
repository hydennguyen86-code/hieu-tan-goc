/* Widget for p10-position-graph: (1) which line on a d-t graph is faster; (2) what one part of the graph tells.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** race game: speed is the size of the slope. story game: the sign of the slope says away, still or back. */
  function slope(l) { return (l[3] - l[1]) / (l[2] - l[0]); }
  function race(c) { var a = Math.abs(slope(c.l)), b = Math.abs(slope(c.r)); return a > b ? 0 : a < b ? 1 : 2; }
  function story(c) { var a = c.p[c.k], b = c.p[c.k + 1]; return b[1] > a[1] ? 0 : b[1] === a[1] ? 1 : 2; }
  function found(c) { return c.game === 'race' ? race(c) : story(c); }
  var RT = [q('Xanh', 'Blue'), q('Đỏ', 'Red'), q('Như nhau', 'The same')];
  function rc1(id, l, r, answer, why) { return { id: id, game: 'race', l: l, r: r, opts: RT, answer: answer, ask: q('Xanh từ mốc ' + l[1] + ' m tới ' + l[3] + ' m trong ' + l[2] + ' s. Đỏ từ ' + r[1] + ' m tới ' + r[3] + ' m trong ' + r[2] + ' s. Ai nhanh hơn?', 'Blue goes from ' + l[1] + ' m to ' + l[3] + ' m in ' + l[2] + ' s. Red goes from ' + r[1] + ' m to ' + r[3] + ' m in ' + r[2] + ' s. Who is faster?'), why: why }; }
  var RACES = [
    rc1('a1', [0, 0, 10, 80], [0, 0, 10, 50], 0, q('Cùng thời gian, xanh đi xa hơn.', 'In the same time, blue goes farther.')),
    rc1('a2', [0, 0, 15, 60], [0, 40, 15, 100], 2, q('Hai đường song song, chỉ khác chỗ xuất phát.', 'The lines are parallel; just the starts differ.')),
    rc1('a3', [0, 0, 8, 40], [0, 10, 18, 100], 2, q('Đỏ đi lâu hơn, nhưng mỗi giây đi như xanh.', 'Red goes on for longer, but as far each second as blue.')),
    rc1('a4', [0, 60, 15, 90], [0, 0, 10, 70], 1, q('Xanh ở cao hơn, mà đỏ dốc hơn nhiều.', 'Blue is higher up, yet red is much steeper.')),
    rc1('a5', [0, 0, 10, 30], [0, 90, 16, 10], 1, q('Đỏ đang quay về, và quay về rất nhanh.', 'Red is coming back, and quickly.')),
    rc1('a6', [0, 20, 10, 100], [0, 0, 15, 90], 0, q('Xanh dốc hơn đỏ một chút.', 'Blue is a little steeper than red.'))
  ];
  var ST = [q('Đi ra xa', 'Going away'), q('Đứng yên', 'Standing still'), q('Quay về', 'Coming back')];
  function s1(id, p, k, answer, why) { return { id: id, game: 'story', p: p, k: k, opts: ST, answer: answer, ask: q('Đoạn tô cam: từ giây ' + p[k][0] + ' tới giây ' + p[k + 1][0] + ', số d từ ' + p[k][1] + ' m thành ' + p[k + 1][1] + ' m. Người ấy làm gì?', 'The orange part: from second ' + p[k][0] + ' to second ' + p[k + 1][0] + ', d goes from ' + p[k][1] + ' m to ' + p[k + 1][1] + ' m. What is the person doing?'), why: why }; }
  var STORIES = [
    s1('b1', [[0, 0], [5, 70], [11, 70], [18, 20]], 2, 2, q('Số d nhỏ dần thì gần nhà dần.', 'As d shrinks, home gets nearer.')),
    s1('b2', [[0, 0], [7, 30], [13, 30], [18, 95]], 2, 0, q('Nghỉ xong lại đi tiếp, còn nhanh hơn trước.', 'After the rest it is on again, even faster.')),
    s1('b3', [[0, 80], [6, 20], [16, 65]], 1, 0, q('Vừa quay về xong lại đi ra.', 'Just back, and off again.')),
    s1('b4', [[0, 0], [8, 85], [14, 85], [19, 40]], 1, 1, q('Thời gian vẫn trôi, d không đổi.', 'Time goes by and d stays put.')),
    s1('b5', [[0, 55], [9, 55], [17, 100]], 0, 1, q('Ở xa nhà, nhưng không nhúc nhích.', 'Far from home, but not moving.')),
    s1('b6', [[0, 100], [15, 0], [19, 0]], 0, 2, q('Về tới tận nhà.', 'All the way back home.'))
  ];
  var GAMES = [
    { id: 'race', task: 'p10xt-t1', name: q('Ai nhanh hơn', 'Who is faster'), rule: q('Đừng nhìn ai ở cao. Nhìn đường nào dốc.', 'Do not look at who is higher. Look at which line is steeper.'), cases: RACES },
    { id: 'story', task: 'p10xt-t2', name: q('Đang làm gì', 'What is happening'), rule: q('Hỏi: số d đang lớn lên, giữ nguyên hay nhỏ đi?', 'Ask: is d growing, staying, or shrinking?'), cases: STORIES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function gx(t) { return Math.round((50 + t * 15) * 10) / 10; }
  function gy(d) { return Math.round((202 - d * 1.55) * 10) / 10; }
  function seg(l, c, w) { return path('M' + gx(l[0]) + ',' + gy(l[1]) + ' L' + gx(l[2]) + ',' + gy(l[3]), c, w); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    for (i = 1; i < 5; i++) s += path('M50,' + (202 - i * 38.75) + ' H352', '#dbe3ec', 2);
    s += path('M50,30 V202 H362', INK, 4) + big(26, 48, 'd', INK, 28) + big(380, 212, 't', INK, 28);
    if (c.game === 'race') {
      s += seg(c.l, BLUE, 7) + seg(c.r, RED, 7);
      if (!done) return s + big(200, 260, '?', RED, 42);
      s += '<g class="found" data-n="' + n + '">';
      if (n !== 1) s += path('M130,242 H' + (130 + Math.abs(slope(c.l)) * 18), BLUE, 13);
      if (n !== 0) s += path('M130,' + (n === 2 ? 262 : 242) + ' H' + (130 + Math.abs(slope(c.r)) * 18), RED, 13);
      return s + '</g>';
    }
    for (i = 0; i < c.p.length - 1; i++) s += seg([c.p[i][0], c.p[i][1], c.p[i + 1][0], c.p[i + 1][1]], i === c.k ? '#f97316' : '#94a3b8', i === c.k ? 10 : 6);
    if (!done) return s + big(200, 260, '?', RED, 42);
    s += '<g class="found" data-n="' + n + '">' + '<path d="M66,262 V240 L82,226 L98,240 V262 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + '<circle cx="200" cy="244" r="11" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>';
    if (n === 0) s += path('M222,244 H290 M276,232 L290,244 L276,256', GREEN, 8);
    else if (n === 2) s += path('M178,244 H118 M132,232 L118,244 L132,256', BLUE, 8);
    else s += path('M226,234 V254 M238,234 V254', RED, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-position-graph-w', '.p10xt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10xt .wk-seg{flex-wrap:wrap}.p10xt .wk-seg button{min-height:46px;min-width:48px}.p10xt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10xt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, RACES: RACES, STORIES: STORIES, slope: slope, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-position-graph/graph-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
