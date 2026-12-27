/* Widget for p12-binding: (1) stability from binding energy per nucleon; (2) balance a nuclear reaction.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (MeV|P|Q|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** bind game: which nucleus is harder to break, by binding energy per nucleon. missing game: the particle that balances Z and A. */
  var BITS = [[0, 1], [1, 1], [2, 4]];
  function per(p) { return p[1] / p[0]; }
  function gap(c) { return [c.from[0] - c.to[0], c.from[1] - c.to[1]]; }
  function found(c) {
    if (c.game === 'bind') { var d = per(c.p) - per(c.q); return Math.abs(d) < 1e-9 ? 2 : d > 0 ? 0 : 1; }
    var g = gap(c), i; for (i = 0; i < 3; i += 1) if (BITS[i][0] === g[0] && BITS[i][1] === g[1]) return i; return -1;
  }
  var BIND = [q('P bền hơn', 'P is more stable'), q('Q bền hơn', 'Q is more stable'), q('Bền ngang nhau', 'Equally stable')];
  function bind(id, p, r, answer, why) { return { id: id, game: 'bind', p: p, q: r, opts: BIND, answer: answer, ask: q('P có ' + p[0] + ' nucleon, năng lượng liên kết ' + p[1] + ' MeV. Q có ' + r[0] + ' nucleon, năng lượng liên kết ' + r[1] + ' MeV. Hạt nhân nào bền hơn?', 'P has ' + p[0] + ' nucleons and a binding energy of ' + p[1] + ' MeV. Q has ' + r[0] + ' nucleons and ' + r[1] + ' MeV. Which is more stable?'), why: why }; }
  var BINDS = [
    bind('a1', [56, 492], [235, 1784], 0, q('P là sắt, gần 9 MeV mỗi hạt. Q là uranium, chưa tới 8.', 'P is iron, nearly 9 MeV each. Q is uranium, under 8.')),
    bind('a2', [20, 160], [40, 320], 2, q('Tổng gấp đôi, số hạt cũng gấp đôi.', 'Twice the total, but twice the particles too.')),
    bind('a3', [30, 240], [120, 960], 2, q('Hai hạt nhân giả định, chia ra thì như nhau.', 'Two made-up nuclei; shared out, they match.')),
    bind('a4', [2, 2], [4, 28], 1, q('Q là helium, bền hơn hẳn hydrogen nặng.', 'Q is helium, far tighter than heavy hydrogen.')),
    bind('a5', [235, 1784], [92, 783], 1, q('Q là krypton, một mảnh vỡ của uranium.', 'Q is krypton, a fragment of uranium.')),
    bind('a6', [12, 92], [6, 32], 0, q('P là carbon, Q là lithium.', 'P is carbon, Q is lithium.'))
  ];
  var MISS = [q('Một neutron', 'A neutron'), q('Một proton', 'A proton'), q('Một hạt alpha', 'An alpha particle')];
  function miss(id, from, to, tv, te, answer, why) { return { id: id, game: 'miss', from: from, to: to, opts: MISS, answer: answer, ask: q('Trước: ' + tv[0] + ', tổng ' + from[0] + ' điện tích, ' + from[1] + ' nucleon. Sau: ' + tv[1] + ', có ' + to[0] + ' điện tích, ' + to[1] + ' nucleon. Hạt nào còn thiếu?', 'Before: ' + te[0] + ', ' + from[0] + ' charges and ' + from[1] + ' nucleons in all. After: ' + te[1] + ', with ' + to[0] + ' charges and ' + to[1] + ' nucleons. Which particle is missing?'), why: why }; }
  var MISSES = [
    miss('b1', [92, 238], [90, 234], ['uranium', 'thorium'], ['uranium', 'thorium'], 2, q('Thiếu 2 điện tích và 4 nucleon.', '2 charges and 4 nucleons are missing.')),
    miss('b2', [2, 5], [2, 4], ['deuterium và tritium', 'helium'], ['deuterium and tritium', 'helium'], 0, q('Đây là phản ứng trong lò nhiệt hạch thử nghiệm.', 'This is the reaction in test fusion reactors.')),
    miss('b3', [6, 13], [6, 12], ['beryllium và hạt alpha', 'carbon'], ['beryllium and an alpha', 'carbon'], 0, q('Nhờ phản ứng này người ta tìm ra neutron.', 'This reaction led to the discovery of the neutron.')),
    miss('b4', [9, 18], [8, 17], ['nitrogen và hạt alpha', 'oxygen'], ['nitrogen and an alpha', 'oxygen'], 1, q('Phản ứng hạt nhân đầu tiên do con người tạo ra.', 'The first nuclear reaction made by people.')),
    miss('b5', [7, 15], [6, 14], ['nitrogen và neutron', 'carbon'], ['nitrogen and a neutron', 'carbon'], 1, q('Carbon-14 trong không khí sinh ra như vậy.', 'This is how carbon-14 forms in the air.')),
    miss('b6', [3, 7], [1, 3], ['lithium và neutron', 'tritium'], ['lithium and a neutron', 'tritium'], 2, q('Người ta làm ra tritium bằng cách này.', 'This is how tritium is made.'))
  ];
  var GAMES = [
    { id: 'bind', task: 'p12be-t1', name: q('Ai bền hơn', 'Which is tighter'), rule: q('Muốn so độ bền, chia năng lượng liên kết đều cho số nucleon.', 'To compare, share the binding energy equally among the nucleons.'), cases: BINDS },
    { id: 'miss', task: 'p12be-t2', name: q('Hạt còn thiếu', 'The missing particle'), rule: q('Trước và sau phản ứng, tổng điện tích bằng nhau, tổng số nucleon cũng bằng nhau.', 'Before and after, total charge is equal, and so is the total number of nucleons.'), cases: MISSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ball(x, y, f) { return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + f + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'bind') {
      s += path('M50,206 H350', INK, 5) + big(120, 244, 'P', INK, 30) + big(280, 244, 'Q', INK, 30);
      if (!done) return s + big(200, 130, '?', RED, 54);
      var a = per(c.p) * 17, b = per(c.q) * 17;
      return s + '<g class="found" data-n="' + n + '"><rect x="86" y="' + (204 - a) + '" width="68" height="' + a + '" fill="#16a34a"/><rect x="246" y="' + (204 - b) + '" width="68" height="' + b + '" fill="#16a34a"/></g>';
    }
    s += '<circle cx="92" cy="137" r="52" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/><circle cx="250" cy="92" r="42" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + big(92, 147, String(c.from[1]), INK, 30) + big(250, 102, String(c.to[1]), INK, 30) + path('M156,137 H194 M182,128 L194,137 L182,146', INK, 5);
    if (!done) return s + big(300, 224, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    if (n < 2) return s + ball(300, 206, n ? '#ef4444' : '#94a3b8') + '</g>';
    return s + ball(282, 188, '#ef4444') + ball(318, 188, '#94a3b8') + ball(282, 224, '#94a3b8') + ball(318, 224, '#ef4444') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-binding-w', '.p12be .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12be .wk-seg{flex-wrap:wrap}.p12be .wk-seg button{min-height:46px;min-width:48px}.p12be .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12be'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BINDS: BINDS, MISSES: MISSES, BITS: BITS, per: per, gap: gap, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-binding/balance-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
