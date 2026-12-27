/* Widget for p11-tsunami: (1) in which of two places the wave runs faster; (2) what changes as it nears the shore.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** race game: a, b = depths in metres of the two places; the speed of so long a wave depends on depth alone. shore game: p = the power of depth that the quantity follows (0 = depth does not matter). */
  function speed(d) { return Math.sqrt(10 * d); }
  function race(c) { return speed(c.a) > speed(c.b) ? 0 : speed(c.a) < speed(c.b) ? 2 : 1; }
  function shore(c) { var k = Math.pow(1 / 100, c.p); return k > 1.01 ? 0 : k < 0.99 ? 2 : 1; }
  function found(c) { return c.game === 'race' ? race(c) : shore(c); }
  var RACE = [q('Nơi thứ nhất nhanh hơn', 'The first place is faster'), q('Hai nơi như nhau', 'Both the same'), q('Nơi thứ hai nhanh hơn', 'The second place is faster')];
  function g1(id, a, b, answer, vi, e, why) { return { id: id, game: 'race', a: a, b: b, opts: RACE, answer: answer, ask: q(vi, e), why: why }; }
  var RACES = [
    g1('a1', 3000, 30, 0, 'Giữa biển sâu, so với trong vịnh cạn', 'Out in the deep sea, against a shallow bay', q('Nước càng sâu, sóng dài chạy càng nhanh.', 'The deeper the water, the faster a long wave runs.')),
    g1('a2', 5, 60, 2, 'Sát bãi tắm, so với eo biển ngoài kia', 'Right by the beach, against the strait further out', q('Gần bãi nước cạn nên sóng bị ghìm lại.', 'By the beach the water is shallow and holds the wave back.')),
    g1('a3', 50, 4500, 2, 'Trên thềm lục địa, so với giữa Thái Bình Dương', 'On the continental shelf, against the middle of the Pacific', q('Thềm lục địa cạn hơn nhiều lắm.', 'The shelf is far shallower.')),
    g1('a4', 2000, 2000, 1, 'Sóng cao nửa mét và sóng cao gấp đôi, cùng một độ sâu', 'A wave half a metre high and one twice as high, at the same depth', q('Ngoài khơi, chiều cao hầu như không đổi được tốc độ.', 'Out at sea, height hardly changes the speed.')),
    g1('a5', 800, 800, 1, 'Biển nhiệt đới ấm và biển phương bắc lạnh, sâu bằng nhau', 'A warm tropical sea and a cold northern one, equally deep', q('Ấm hay lạnh gần như không ảnh hưởng, chỉ độ sâu đáng kể.', 'Warm or cold hardly matters. It is depth that counts.')),
    g1('a6', 7000, 1500, 0, 'Trên rãnh biển, so với trên một dãy núi ngầm', 'Above an ocean trench, against above an undersea ridge', q('Trên núi ngầm nước cạn hơn, sóng chậm lại.', 'Above the ridge the water is shallower, so it slows.'))
  ];
  var SHORE = [q('Tăng', 'Goes up'), q('Giữ nguyên', 'Stays the same'), q('Giảm', 'Goes down')];
  function g2(id, p, answer, vi, e, why) { return { id: id, game: 'shore', p: p, opts: SHORE, answer: answer, ask: q(vi, e), why: why }; }
  var SHORES = [
    g2('b1', 0.5, 2, 'Tốc độ sóng', 'The speed of the wave', q('Từ nhanh như máy bay xuống còn cỡ xe máy.', 'From jet speed down to about a motorbike.')),
    g2('b2', -0.25, 0, 'Chiều cao sóng', 'The height of the wave', q('Phần sau dồn tới, nước chỉ còn đường đi lên.', 'The back catches up, and water can just go up.')),
    g2('b3', -0.75, 0, 'Sức xô ngang của dòng nước', 'The sideways push of the water', q('Năng lượng dồn vào ít nước hơn nên nước xô mạnh.', 'The energy goes into less water, which shoves harder.')),
    g2('b4', 0, 1, 'Số đỉnh sóng đi qua trong một ngày', 'How many crests pass in a day', q('Ngoài kia có bao nhiêu đỉnh tới thì trong này đón bấy nhiêu.', 'As many crests arrive here as set out from there.')),
    g2('b5', 0, 1, 'Thời gian chờ giữa hai đỉnh sóng', 'The wait between two crests', q('Đó là chu kì, do nguồn sóng quyết định.', 'That is the period, set by the source.')),
    g2('b6', 0.5, 2, 'Khoảng cách giữa hai đỉnh sóng', 'The distance between two crests', q('Đỉnh trước chậm lại, đỉnh sau rút ngắn khoảng cách.', 'The front crest slows and the next one closes the gap.'))
  ];
  var GAMES = [
    { id: 'race', task: 'p11qk-t1', name: q('Sóng thần ở đâu chạy nhanh hơn', 'Where does a tsunami run faster'), rule: q('So hai nơi: sóng thần chạy qua nơi nào nhanh hơn?', 'Compare two places: where does the tsunami run faster?'), cases: RACES },
    { id: 'shore', task: 'p11qk-t2', name: q('Khi sóng thần vào gần bờ', 'When a tsunami nears the shore'), rule: q('Từ biển sâu vào chỗ cạn, thứ này đổi ra sao?', 'From deep sea to shallows, how does this change?'), cases: SHORES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sea(x, w, d) { return '<rect x="' + x + '" y="70" width="' + w + '" height="' + d + '" fill="#7dd3fc"/><rect x="' + x + '" y="' + (70 + d) + '" width="' + w + '" height="' + (160 - d) + '" fill="#a16207"/>' + path('M' + x + ',70 H' + (x + w), INK, 5); }
  function arrow(x, w, c) { return path('M' + x + ',44 H' + (x + w) + ' M' + (x + w - 14) + ',32 L' + (x + w) + ',44 L' + (x + w - 14) + ',56', c, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'race') return s + sea(40, 150, n === 2 ? 30 : 120) + sea(210, 150, n === 0 ? 30 : 120) + arrow(60, n === 2 ? 36 : 110, n === 0 ? GREEN : BLUE) + arrow(230, n === 0 ? 36 : 110, n === 2 ? GREEN : BLUE) + '</g>';
    if (n === 1) return s + path('M100,110 H300 M100,166 H300', GREEN, 16) + '</g>';
    return s + (n === 0 ? path('M200,220 V60 M150,110 L200,56 L250,110', GREEN, 16) : path('M200,56 V216 M150,166 L200,220 L250,166', RED, 16)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-tsunami-w', '.p11qk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11qk .wk-seg{flex-wrap:wrap}.p11qk .wk-seg button{min-height:46px;min-width:48px}.p11qk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11qk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, RACES: RACES, SHORES: SHORES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-tsunami/depth', mount);
})(typeof window !== 'undefined' ? window : globalThis);
