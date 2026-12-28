/* Widget for p10-screw: (1) what a thread is for; (2) what makes it tighter or looser.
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
  /** thread game: k = 0 thread clamps, 1 thread moves things, 2 no thread. hold game: w = 0 easier to tighten, 1 slips more easily, 2 no change. */
  function found(c) { return c.game === 'thread' ? c.k : c.w; }
  var WAYS = [q('Ren để giữ chặt', 'A thread that holds tight'), q('Ren để đẩy vật đi', 'A thread that moves things'), q('Không có ren', 'No thread')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'thread', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THREADS = [
    g1('a1', 0, 0, 'Nắp chai nước vặn', 'The twist cap of a water bottle', q('Ren ép nắp xuống miệng chai cho kín.', 'The thread presses the cap down to seal it.')),
    g1('a2', 2, 2, 'Cây đinh đóng bằng búa', 'A nail driven by a hammer', q('Thân đinh trơn, giữ được nhờ gỗ ôm lấy.', 'Its shaft is smooth; the wood squeezes it.')),
    g1('a3', 2, 2, 'Nút áo sơ mi', 'A shirt button', q('Nút giữ bằng cách lọt qua khe vải.', 'It holds by slipping through a slit.')),
    g1('a4', 1, 1, 'Cái kích quay tay nâng ô tô', 'A hand-cranked car jack', q('Trục ren xoay, cái xe lên từng chút.', 'The threaded rod turns and the car rises bit by bit.')),
    g1('a5', 1, 1, 'Trục xoắn trong máy xay thịt', 'The spiral shaft in a meat mincer', q('Trục quay, thịt bị đẩy dần về phía lưỡi cắt.', 'As it turns, the meat is pushed towards the blade.')),
    g1('a6', 0, 0, 'Đai ốc giữ bánh xe đạp', 'The nut holding a bicycle wheel', q('Ren kéo hai bên ép vào nhau.', 'The thread squeezes both sides together.'))
  ];
  var MEANS = [q('Dễ siết hơn', 'Easier to tighten'), q('Dễ tuột hơn', 'Slips more easily'), q('Không khác gì', 'No difference')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'hold', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var HOLDS = [
    g2('b1', 2, 2, 'Sơn đầu ốc thành màu đỏ', 'Painting the bolt head red', q('Màu không đụng gì tới mặt ren.', 'Colour does nothing to the thread.')),
    g2('b2', 0, 0, 'Lót miếng cao su vào tay để vặn nắp hũ', 'A rubber pad in your hand to twist a jar lid', q('Tay bám tốt nên không bị trượt.', 'The hand grips well and does not slide.')),
    g2('b3', 0, 0, 'Đổi tua vít cán mảnh lấy cán to', 'Swapping a thin screwdriver handle for a fat one', q('Tay ở xa trục hơn nên vặn khoẻ hơn.', 'The hand is farther from the axis, so it twists harder.')),
    g2('b4', 1, 1, 'Gỗ quanh con vít bị mục', 'The wood round a screw has rotted', q('Ren không còn chỗ chắc để bám.', 'The thread has nothing firm to bite.')),
    g2('b5', 1, 1, 'Ren bị mòn nhẵn', 'The thread is worn smooth', q('Không còn gờ để tựa vào nhau.', 'No ridges are left to lean on.')),
    g2('b6', 2, 2, 'Vặn vào ban đêm thay vì ban ngày', 'Tightening at night, not by day', q('Con ốc không biết mấy giờ.', 'A bolt cannot tell the time.'))
  ];
  var GAMES = [
    { id: 'thread', task: 'p10oc-t1', name: q('Ren để làm gì', 'What is the thread for'), rule: q('Vật này có ren không, để làm gì?', 'Has it a thread, and what for?'), cases: THREADS },
    { id: 'hold', task: 'p10oc-t2', name: q('Chặt hay lỏng', 'Tight or loose'), rule: q('Làm vậy thì sao?', 'What does this change?'), cases: HOLDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bolt(x, y) { return '<rect x="' + (x - 34) + '" y="' + (y - 76) + '" width="68" height="28" rx="6" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><rect x="' + (x - 18) + '" y="' + (y - 48) + '" width="36" height="112" fill="#e2e8f0" stroke="' + INK + '" stroke-width="7"/>' + path('M' + (x - 18) + ',' + (y - 20) + ' L' + (x + 18) + ',' + (y - 32) + ' M' + (x - 18) + ',' + (y + 4) + ' L' + (x + 18) + ',' + (y - 8) + ' M' + (x - 18) + ',' + (y + 28) + ' L' + (x + 18) + ',' + (y + 16) + ' M' + (x - 18) + ',' + (y + 52) + ' L' + (x + 18) + ',' + (y + 40), INK, 6); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'thread') {
      if (n === 0) return s + bolt(200, 142) + path('M70,140 H146 M124,118 L148,140 L124,162 M330,140 H254 M276,118 L252,140 L276,162', GREEN, 13) + '</g>';
      if (n === 1) return s + bolt(140, 142) + path('M236,216 V74 M206,106 L236,72 L266,106', BLUE, 15) + '</g>';
      return s + '<rect x="176" y="70" width="48" height="140" rx="6" fill="#e2e8f0" stroke="' + INK + '" stroke-width="7"/>' + path('M132,205 L268,69', RED, 14) + '</g>';
    }
    if (n === 0) return s + path('M110,142 L172,202 L294,80', GREEN, 20) + '</g>';
    if (n === 1) return s + path('M200,66 V196 M162,158 L200,200 L238,158', RED, 18) + path('M120,224 H280', INK, 9) + '</g>';
    return s + path('M130,116 H270 M130,164 H270', BLUE, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-screw-w', '.p10oc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10oc .wk-seg{flex-wrap:wrap}.p10oc .wk-seg button{min-height:46px;min-width:48px}.p10oc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10oc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THREADS: THREADS, HOLDS: HOLDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-screw/thread-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
