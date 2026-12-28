/* Widget for p11-loadcell: (1) how a foil gauge’s resistance changes; (2) whether a scale reads right, low or high.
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
  /** foil game: k = 0 resistance rises, 1 falls, 2 unchanged. read game: w = 0 correct, 1 too low, 2 too high. */
  function found(c) { return c.game === 'foil' ? c.k : c.w; }
  var RES = [q('Điện trở tăng', 'Resistance rises'), q('Điện trở giảm', 'Resistance falls'), q('Không đổi', 'No change')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'foil', k: k, opts: RES, answer: answer, ask: q(vi, e), why: why }; }
  var FOILS = [
    g1('a1', 0, 0, 'Dán ở mặt bị căng ra khi thanh cong', 'Glued to the face that stretches as the bar bends', q('Dây dài thêm và mảnh đi.', 'The wire gets longer and thinner.')),
    g1('a2', 2, 2, 'Dán đúng lớp giữa bề dày thanh', 'Set right in the middle layer of the bar', q('Lớp giữa không dài ra cũng không ngắn lại.', 'The middle layer neither stretches nor shrinks.')),
    g1('a3', 2, 2, 'Chưa có vật nào trên cân', 'Nothing on the scale yet', q('Thanh thẳng thì dây giữ nguyên.', 'A straight bar leaves the wire alone.')),
    g1('a4', 1, 1, 'Dán ở mặt bị ép ngắn lại', 'Glued to the face that is squeezed shorter', q('Dây ngắn lại và dày lên.', 'The wire gets shorter and thicker.')),
    g1('a5', 1, 1, 'Dây đang căng, con nhấc bớt vật xuống', 'A stretched wire, and you lift some weight off', q('Thanh thẳng dần, dây co về.', 'The bar straightens and the wire draws back.')),
    g1('a6', 0, 0, 'Dây đang căng, con đặt thêm một bao gạo', 'A stretched wire, and you add a sack of rice', q('Thanh cong thêm, dây căng thêm.', 'More bend, more stretch.'))
  ];
  var READ = [q('Đúng', 'Correct'), q('Thấp hơn thật', 'Too low'), q('Cao hơn thật', 'Too high')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'read', w: w, opts: READ, answer: answer, ask: q(vi, e), why: why }; }
  var READS = [
    g2('b1', 2, 2, 'Cân bột mà quên trừ cái tô', 'Weighing flour but forgetting the bowl', q('Số ấy gồm cả tô.', 'That number includes the bowl.')),
    g2('b2', 0, 0, 'Đứng yên giữa cân, sàn gạch phẳng', 'Standing still mid-scale on flat tiles', q('Cả sức nặng dồn qua cảm biến.', 'All your weight goes through the sensors.')),
    g2('b3', 0, 0, 'Đặt tô, bấm TARE, rồi mới đổ bột', 'Bowl on, press TARE, then pour the flour', q('Số hiện ra là của riêng bột.', 'The number is for the flour alone.')),
    g2('b4', 1, 1, 'Đứng cân mà vịn tay lên bồn rửa', 'Standing on the scale, leaning a hand on the sink', q('Bồn rửa đỡ bớt một phần.', 'The sink carries part of you.')),
    g2('b5', 1, 1, 'Một chân còn chạm đất', 'One foot still on the floor', q('Đất đỡ phần còn lại.', 'The floor holds the rest.')),
    g2('b6', 2, 2, 'Đúng lúc con đạp mạnh xuống để nhảy lên', 'Just as you push down hard to jump', q('Lúc ấy chân ép xuống mạnh hơn sức nặng của con.', 'At that instant you press harder than your weight.'))
  ];
  var GAMES = [
    { id: 'foil', task: 'p11lc-t1', name: q('Lá dán đổi ra sao', 'What the foil does'), rule: q('Điện trở của lá dán thay đổi thế nào?', 'How does the foil’s resistance change?'), cases: FOILS },
    { id: 'read', task: 'p11lc-t2', name: q('Số này đúng không', 'Is the number right'), rule: q('Cân hiện đúng, thấp hay cao hơn thật?', 'Is the reading correct, too low or too high?'), cases: READS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'foil') {
      if (n === 0) return s + path('M50,137 H110 V97 H140 V177 H170 V97 H200 V177 H230 V97 H260 V177 H290 V137 H350', ORANGE, 7) + path('M80,232 H40 M56,216 L40,232 L56,248 M320,232 H360 M344,216 L360,232 L344,248', INK, 9) + '</g>';
      if (n === 1) return s + path('M110,137 H140 V87 H158 V187 H176 V87 H194 V187 H212 V87 H230 V187 H248 V137 H290', ORANGE, 12) + path('M40,232 H90 M74,216 L90,232 L74,248 M360,232 H310 M326,216 L310,232 L326,248', INK, 9) + '</g>';
      return s + path('M80,137 H120 V92 H146 V182 H172 V92 H198 V182 H224 V92 H250 V182 H276 V137 H320', ORANGE, 9) + path('M160,226 H240 M160,248 H240', INK, 9) + '</g>';
    }
    s += '<rect x="70" y="170" width="260" height="44" rx="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 0) return s + path('M150,98 L188,134 L256,56', GREEN, 15) + '</g>';
    if (n === 1) return s + path('M200,40 V136 M164,100 L200,136 L236,100', BLUE, 14) + '</g>';
    return s + path('M200,136 V40 M164,76 L200,40 L236,76', RED, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-loadcell-w', '.p11lc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11lc .wk-seg{flex-wrap:wrap}.p11lc .wk-seg button{min-height:46px;min-width:48px}.p11lc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11lc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FOILS: FOILS, READS: READS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-loadcell/scale-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
