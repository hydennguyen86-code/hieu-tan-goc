/* Widget for p12-laser: (1) a photon meets an atom; (2) does this set-up lase.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** meet game: up = the atom is on the high step, fit = the photon matches the gap. beam game: power, mirrors, most = most atoms are up. */
  function found(c) { return c.game === 'meet' ? (!c.fit ? 2 : c.up ? 1 : 0) : (!c.power ? 2 : c.mirrors && c.most ? 0 : 1); }
  var MEET = [q('Photon bị nuốt', 'The photon is swallowed'), q('Thành hai photon giống hệt', 'Two identical photons'), q('Photon đi tiếp, không đổi', 'The photon goes on, unchanged')];
  function g1(id, up, fit, answer, vi, e, why) { return { id: id, game: 'meet', up: up, fit: fit, opts: MEET, answer: answer, ask: q(vi, e), why: why }; }
  var MEETS = [
    g1('a1', 0, 1, 0, 'Nguyên tử ở bậc thấp, photon vừa khít', 'Atom on the low step, photon a perfect fit', q('Nó dùng photon ấy để nhảy lên.', 'It uses the photon to jump up.')),
    g1('a2', 0, 0, 2, 'Nguyên tử ở bậc thấp, photon quá yếu', 'Atom on the low step, photon too weak', q('Không đủ để lên bậc nào.', 'Not enough for any step.')),
    g1('a3', 1, 0, 2, 'Nguyên tử ở bậc cao, photon sai màu', 'Atom on the high step, photon of the wrong colour', q('Sai màu thì không kéo được nó xuống.', 'The wrong colour cannot pull it down.')),
    g1('a4', 1, 1, 1, 'Nguyên tử ở bậc cao, photon vừa khít', 'Atom on the high step, photon a perfect fit', q('Nguyên tử rơi xuống, nhả thêm một photon y hệt.', 'The atom falls and adds a photon just like it.')),
    g1('a5', 1, 1, 1, 'Một trong hai photon ấy gặp tiếp nguyên tử khác ở bậc cao', 'One of those two meets another atom on the high step', q('Một thành hai, hai thành bốn.', 'One makes two, two make four.')),
    g1('a6', 0, 1, 0, 'Photon còn lại gặp nguyên tử ở bậc thấp', 'The other one meets an atom on the low step', q('Mất toi một photon.', 'One photon lost.'))
  ];
  var BEAM = [q('Có tia laser', 'A laser beam'), q('Chỉ sáng như đèn thường', 'Just glows like a lamp'), q('Không sáng', 'No light')];
  function g2(id, power, mirrors, most, answer, vi, e, why) { return { id: id, game: 'beam', power: power, mirrors: mirrors, most: most, opts: BEAM, answer: answer, ask: q(vi, e), why: why }; }
  var BEAMS = [
    g2('b1', 0, 1, 0, 2, 'Đủ gương, nhưng quên bật nguồn', 'Both mirrors in place, but the power is off', q('Không có năng lượng thì không gì phát sáng.', 'No energy, no light.')),
    g2('b2', 1, 1, 1, 0, 'Nguồn mạnh, hai gương thẳng hàng, đa số nguyên tử ở bậc cao', 'Strong power, mirrors aligned, most atoms on the high step', q('Đủ cả ba điều kiện.', 'All three conditions are met.')),
    g2('b3', 1, 1, 1, 0, 'Bút chỉ bảng pin mới: mảnh bán dẫn bé xíu, hai mặt bóng như gương', 'A pointer with fresh batteries: a tiny chip whose two faces shine like mirrors', q('Gương chính là hai mặt của mảnh bán dẫn.', 'The chip’s own faces are the mirrors.')),
    g2('b4', 1, 0, 1, 1, 'Nguồn mạnh, nhưng tháo mất một gương', 'Strong power, but one mirror removed', q('Ánh sáng đi một lượt rồi thoát mất.', 'Light makes one trip and is gone.')),
    g2('b5', 1, 1, 0, 1, 'Nguồn yếu, nguyên tử ở bậc thấp vẫn đông hơn', 'Weak power, more atoms still on the low step', q('Bị nuốt nhiều hơn được nhân lên.', 'More is swallowed than is added.')),
    g2('b6', 0, 1, 0, 2, 'Bút chỉ bảng hết sạch pin', 'A pointer with a dead battery', q('Phải thay pin đã.', 'New batteries first.'))
  ];
  var GAMES = [
    { id: 'meet', task: 'p12ls-t1', name: q('Photon gặp nguyên tử', 'Photon meets atom'), rule: q('Chuyện gì xảy ra với photon?', 'What happens to the photon?'), cases: MEETS },
    { id: 'beam', task: 'p12ls-t2', name: q('Lắp máy laser', 'Build a laser'), rule: q('Bộ này cho ra gì?', 'What comes out?'), cases: BEAMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 26) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 36) + ',' + (y + 26) + ' ' + (x + 48) + ',' + y + ' Q' + (x + 60) + ',' + (y - 26) + ' ' + (x + 72) + ',' + y, ORANGE, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'meet') {
      var y = n === 0 ? 84 : n === 1 ? 194 : c.up ? 84 : 194;
      return s + path('M60,84 H190 M60,194 H190', '#94a3b8', 9) + '<circle cx="125" cy="' + y + '" r="19" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/>' + (n === 1 ? wave(250, 112) + wave(250, 170) : n === 2 ? wave(250, 140) : '') + '</g>';
    }
    s += '<rect x="96" y="98" width="150" height="80" rx="8" fill="' + ['#fecaca', '#fef9c3', '#e2e8f0'][n] + '" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) s += path('M112,138 H372', RED, 10);
    if (n === 1) s += path('M171,84 V48 M171,192 V228 M82,138 H46 M260,138 H296 M106,84 L80,58 M236,84 L262,58 M106,192 L80,218 M236,192 L262,218', '#f59e0b', 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-laser-w', '.p12ls .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ls .wk-seg{flex-wrap:wrap}.p12ls .wk-seg button{min-height:46px;min-width:48px}.p12ls .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ls'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MEETS: MEETS, BEAMS: BEAMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-laser/beam-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
