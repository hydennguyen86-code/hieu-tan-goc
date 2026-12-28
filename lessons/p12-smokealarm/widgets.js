/* Widget for p12-smokealarm: (1) which smoke alarm type warns first; (2) what the alarm sound means.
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
  /** fire game: k = 0 light type first, 1 alpha type first, 2 both stay silent. sound game: w = 0 smoke, 1 weak battery or broken, 2 working well. */
  function found(c) { return c.game === 'fire' ? c.k : c.w; }
  var TYPES = [q('Loại dùng ánh sáng', 'The light type'), q('Loại dùng tia alpha', 'The alpha type'), q('Cả hai đều im', 'Both stay silent')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'fire', k: k, opts: TYPES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Nệm cháy âm ỉ, khói dày đặc', 'A mattress smouldering with thick smoke', q('Hạt khói to hắt sáng tốt.', 'Big smoke bits scatter light well.')),
    g1('a2', 2, 2, 'Khí CO không màu từ bếp than', 'Colourless CO gas from a charcoal stove', q('Khí này không có hạt nào để máy bắt.', 'This gas has no bits to catch.')),
    g1('a3', 2, 2, 'Gas rò ra, chưa bén lửa', 'Leaking gas that has not caught fire', q('Cần máy báo gas riêng.', 'That needs its own gas alarm.')),
    g1('a4', 1, 1, 'Chồng giấy bùng cháy, khói rất mỏng', 'A stack of paper in flames with thin smoke', q('Lửa lớn sinh nhiều hạt cực nhỏ.', 'Open flames give lots of tiny bits.')),
    g1('a5', 1, 1, 'Lát bánh mì nướng hơi quá tay', 'A slice of toast slightly overdone', q('Hạt nhỏ xíu cũng đủ làm nó kêu, nên hay báo nhầm.', 'Tiny bits are enough, so it often gives false alarms.')),
    g1('a6', 0, 0, 'Dây điện nóng, vỏ nhựa bốc khói chậm', 'A hot wire whose plastic gives off slow smoke', q('Cháy chậm sinh hạt to.', 'Slow burning gives big bits.'))
  ];
  var SAYS = [q('Có khói, ra ngoài', 'Smoke: get out'), q('Pin yếu hay máy hỏng', 'Weak battery or fault'), q('Máy vẫn tốt', 'It works well')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'sound', w: w, opts: SAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SOUNDS = [
    g2('b1', 2, 2, 'Im lặng, đèn nhỏ lâu lâu chớp một cái', 'Silent, with a small light blinking now and then', q('Nó đang báo là còn điện.', 'It is saying it has power.')),
    g2('b2', 0, 0, 'Réo to không dứt, có mùi khét', 'Loud and non-stop, with a burnt smell', q('Đừng đi tìm lửa, ra trước đã.', 'Do not look for the fire; leave first.')),
    g2('b3', 0, 0, 'Nửa đêm mọi máy trong nhà cùng réo', 'At midnight every alarm in the house goes off', q('Máy nối với nhau thì kêu cùng lúc.', 'Linked alarms sound together.')),
    g2('b4', 1, 1, 'Chừng mỗi phút tít một tiếng ngắn', 'One short chirp about every minute', q('Nó xin thay pin.', 'It is asking for a battery.')),
    g2('b5', 1, 1, 'Bấm nút thử mà không nghe gì', 'You press the test button and hear nothing', q('Cả nhà đang không có ai canh.', 'Nothing is on guard at home.')),
    g2('b6', 2, 2, 'Bấm nút thử, nó hú lên rồi im', 'You press the test button, it howls and stops', q('Nên thử mỗi tháng.', 'Test it every month.'))
  ];
  var GAMES = [
    { id: 'fire', task: 'p12sm-t1', name: q('Máy nào réo trước', 'Which alarm goes first'), rule: q('Máy nào thường báo sớm hơn?', 'Which one usually warns sooner?'), cases: THINGS },
    { id: 'sound', task: 'p12sm-t2', name: q('Máy đang nói gì', 'What is the alarm saying'), rule: q('Tiếng này nghĩa là gì?', 'What does this mean?'), cases: SOUNDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    s += '<rect x="90" y="30" width="220" height="70" rx="26" fill="#ffffff" stroke="' + INK + '" stroke-width="9"/>';
    if (c.game === 'fire') {
      if (n === 2) return s + path('M130,65 H270', '#94a3b8', 10) + '</g>';
      if (n === 0) { for (i = 0; i < 4; i++) s += '<circle cx="' + (110 + i * 60) + '" cy="' + (190 - (i % 2) * 34) + '" r="26" fill="#94a3b8" stroke="' + INK + '" stroke-width="6"/>'; }
      else { for (i = 0; i < 14; i++) s += '<circle cx="' + (90 + (i % 7) * 36) + '" cy="' + (150 + (i % 2) * 22 + (i > 6 ? 50 : 0)) + '" r="8" fill="' + ORANGE + '"/>'; }
      return s + '</g>';
    }
    s += '<circle cx="200" cy="65" r="13" fill="' + [RED, ORANGE, GREEN][n] + '" stroke="' + INK + '" stroke-width="5"/>';
    if (n === 0) return s + path('M130,130 Q200,170 270,130 M110,166 Q200,216 290,166 M90,202 Q200,262 310,202', RED, 11) + '</g>';
    if (n === 1) return s + '<rect x="130" y="150" width="130" height="66" rx="8" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><rect x="260" y="170" width="14" height="26" fill="' + INK + '"/><rect x="142" y="162" width="20" height="42" fill="' + RED + '"/></g>';
    return s + path('M140,180 L184,222 L266,136', GREEN, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-smokealarm-w', '.p12sm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12sm .wk-seg{flex-wrap:wrap}.p12sm .wk-seg button{min-height:46px;min-width:48px}.p12sm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12sm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, SOUNDS: SOUNDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-smokealarm/alarm-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
