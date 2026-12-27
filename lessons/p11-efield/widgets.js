/* Widget for p11-efield: (1) which way a field pushes a charge at a point; (2) the track of a particle between two plates.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Force on a test charge t at M (x = 200) from charges on a line; right is plus. */
  function pull(c) { return (c.src || []).reduce(function (s, p) { var d = 200 - p[0]; return s + c.t * p[1] * (d > 0 ? 1 : -1) * 14400 / (d * d); }, c.even || 0) * (c.even ? c.t : 1); }
  /** Upward bend of a particle between plates: top is the sign of the upper plate. */
  function bend(c) { return c.t && c.top ? -c.t * c.top : 0; }
  function found(c) { var v = c.game === 'aim' ? pull(c) : bend(c); return v > 1e-9 ? 0 : v < -1e-9 ? 1 : 2; }
  var AIMS = [q('Sang phải', 'To the right'), q('Sang trái', 'To the left'), q('Không có lực', 'No force')];
  function aim(id, src, t, answer, ask, why) { return { id: id, game: 'aim', src: src, t: t, opts: AIMS, answer: answer, ask: ask, why: why }; }
  var SPOTS = [
    aim('u1', [[80, 1]], 1, 0, q('Đặt hạt dương vào M. Lực hướng về đâu?', 'Put a positive grain at M. Which way is the force?'), q('Hai điện tích dương đẩy nhau.', 'Two positive charges push apart.')),
    aim('u2', [[80, 1], [320, 1]], 1, 2, q('M nằm chính giữa hai điện tích dương bằng nhau. Lực hướng về đâu?', 'M is midway between two equal positive charges. Which way is the force?'), q('Hai bên đẩy ngược nhau, vừa đúng bằng nhau.', 'Both sides push, opposite ways and equally hard.')),
    aim('u3', [[80, 1], [320, -1]], 0, 2, q('Đặt một nơtron vào M. Lực điện hướng về đâu?', 'Put a neutron at M. Which way is the electric force?'), q('Có điện trường, nhưng nơtron không mang điện.', 'There is a field, but a neutron has no charge.')),
    aim('u4', [[80, 1]], -1, 1, q('Đặt một electron vào M. Lực hướng về đâu?', 'Put an electron at M. Which way is the force?'), q('Electron âm nên bị điện tích dương hút.', 'The electron is negative, so the positive charge pulls it.')),
    aim('u5', [[80, -1], [320, 1]], 1, 1, q('Trái là điện tích âm, phải là dương. Đặt hạt dương vào M, lực hướng về đâu?', 'Negative on the left, positive on the right. Put a positive grain at M: which way?'), q('Bên phải đẩy, bên trái kéo: cùng một phía.', 'The right pushes, the left pulls: the same way.')),
    aim('u6', [[80, -1]], -1, 0, q('Đặt một electron vào M, cạnh điện tích âm. Lực hướng về đâu?', 'Put an electron at M, near a negative charge. Which way is the force?'), q('Hai điện tích âm đẩy nhau.', 'Two negative charges push apart.'))
  ];
  var TRACKS = [q('Cong lên', 'Bends up'), q('Cong xuống', 'Bends down'), q('Đi thẳng', 'Goes straight')];
  function fly(id, t, top, answer, ask, why) { return { id: id, game: 'fly', t: t, top: top, opts: TRACKS, answer: answer, ask: ask, why: why }; }
  var FLIGHTS = [
    fly('w1', 0, 1, 2, q('Bắn một nơtron vào giữa hai tấm. Đường bay thế nào?', 'Shoot a neutron between the plates. What is its track?'), q('Không mang điện thì điện trường không đụng tới.', 'With no charge, the field does not touch it.')),
    fly('w2', -1, 1, 0, q('Bắn một electron vào giữa hai tấm. Đường bay thế nào?', 'Shoot an electron between the plates. What is its track?'), q('Tấm dương ở trên kéo nó lên.', 'The positive plate above pulls it up.')),
    fly('w3', 1, -1, 0, q('Đổi cực hai tấm rồi bắn một proton. Đường bay thế nào?', 'Swap the plates and shoot a proton. What is its track?'), q('Giờ tấm âm ở trên, kéo proton lên.', 'Now the negative plate is above and pulls the proton up.')),
    fly('w4', 1, 1, 1, q('Tấm trên dương. Bắn một proton. Đường bay thế nào?', 'The top plate is positive. Shoot a proton. What is its track?'), q('Tấm trên đẩy, tấm dưới kéo.', 'The top plate pushes, the bottom one pulls.')),
    fly('w5', -1, -1, 1, q('Tấm trên âm. Bắn một electron. Đường bay thế nào?', 'The top plate is negative. Shoot an electron. What is its track?'), q('Tấm âm ở trên đẩy electron xuống.', 'The negative plate above pushes the electron down.')),
    fly('w6', -1, 0, 2, q('Hai tấm chưa nối nguồn. Bắn một electron. Đường bay thế nào?', 'The plates are not connected yet. Shoot an electron. What is its track?'), q('Hai tấm chưa có điện tích nên chưa có điện trường.', 'The plates carry no charge, so there is no field.'))
  ];
  var GAMES = [
    { id: 'aim', task: 'p11ef-t1', name: q('Lực hướng về đâu?', 'Which way?'), rule: q('M nằm trên đường thẳng qua các điện tích.', 'M lies on the line through the charges.'), cases: SPOTS },
    { id: 'fly', task: 'p11ef-t2', name: q('Bay cong hay thẳng?', 'Bent or straight?'), rule: q('Hạt bay ngang vào giữa hai tấm kim loại.', 'The particle flies in level between two metal plates.'), cases: FLIGHTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ball(x, y, k, s) { var c = s > 0 ? '#dc2626' : s < 0 ? '#2563eb' : '#94a3b8', w = Math.max(5, k * 0.5); return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (s ? path('M' + (x - w) + ',' + y + ' H' + (x + w) + (s > 0 ? ' M' + x + ',' + (y - w) + ' V' + (y + w) : ''), '#fff', 4) : ''); }
  /** A plate with its sign repeated along it. */
  function plate(x, y, w, s) { var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="5" fill="' + (s > 0 ? '#dc2626' : s < 0 ? '#2563eb' : '#94a3b8') + '" stroke="' + INK + '" stroke-width="2.5"/>', i, m, k = w < 100 ? 3 : 5; if (s) for (i = 0; i < k; i++) { m = x + w * (i + 0.5) / k; o += path('M' + (m - 6) + ',' + (y + 12) + ' h12' + (s > 0 ? ' M' + m + ',' + (y + 6) + ' v12' : ''), '#fff', 3.5); } return o; }
  /** Track through the plates: b = 1 up, −1 down, 0 straight. */
  function track(x, y, w, h, b, c) { var d = '', i; for (i = 0; i <= 30; i++) d += (i ? ' L' : 'M') + r1(x + w * i / 30) + ',' + r1(y - b * h * i * i / 900); return path(d, c, 5); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), v;
    if (c.game === 'aim') {
      s += path('M30,130 H370', '#94a3b8', 2.5) + c.src.map(function (p) { return ball(p[0], 130, 28, p[1]); }).join('') + big(200, 86, 'M', INK, 28);
      if (!done) return s + dot(200, 130, 9, '#fff');
      v = n === 0 ? 1 : n === 1 ? -1 : 0;
      return s + '<g class="found" data-n="' + n + '" data-v="' + v + '">' + ball(200, 130, 15, c.t) + (v ? go(200 + v * 6, 184, 200 + v * 76, 184, RED) : '') + '</g>';
    }
    s += plate(90, 40, 220, c.top) + plate(90, 210, 220, -c.top) + ball(40, 137, 13, c.t) + go(58, 137, 88, 137, '#475569');
    if (!done) return s;
    v = bend(c);
    return s + '<g class="found" data-n="' + n + '" data-v="' + v + '">' + track(94, 137, 230, 56, v, RED) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-efield-w', '.p11ef .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11ef .wk-seg{flex-wrap:wrap}.p11ef .wk-seg button{min-height:46px;min-width:48px}.p11ef .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11ef'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPOTS: SPOTS, FLIGHTS: FLIGHTS, pull: pull, bend: bend, ball: ball, plate: plate, track: track, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-efield/field-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
