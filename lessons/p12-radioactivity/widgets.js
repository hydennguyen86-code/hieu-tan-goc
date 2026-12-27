/* Widget for p12-radioactivity: (1) fraction left after half-lives; (2) shield for alpha, beta, gamma.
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
  /** half game: fraction left after t with half-life T. stop game: thinnest shield for alpha (Z 2), beta (Z -1), gamma (Z 0). */
  function halves(c) { return Math.round(c.t / c.half); }
  function shield(c) { return c.ray === 'alpha' ? 0 : c.ray === 'beta' ? 1 : 2; }
  function found(c) { return c.game === 'half' ? halves(c) - 1 : shield(c); }
  var HALF = [q('Còn một nửa', 'One half is left'), q('Còn một phần tư', 'A quarter is left'), q('Còn một phần tám', 'An eighth is left')];
  function half(id, nv, ne, T, t, u, e, answer, why) { function f(n) { return n >= 10000 ? Math.floor(n / 1000) + ' ' + String(n % 1000) : String(n); } return { id: id, game: 'half', half: T, t: t, opts: HALF, answer: answer, ask: q(nv + ' có chu kì bán rã ' + f(T) + ' ' + u + '. Sau ' + f(t) + ' ' + u + ' thì còn lại bao nhiêu?', ne + ' has a half-life of ' + f(T) + ' ' + e + '. How much is left after ' + f(t) + ' ' + e + '?'), why: why }; }
  var HALVES = [
    half('a1', 'Iodine-131', 'Iodine-131', 8, 8, 'ngày', 'days', 0, q('Đúng một chu kì.', 'Exactly one half-life.')),
    half('a2', 'Cobalt-60', 'Cobalt-60', 5, 15, 'năm', 'years', 2, q('Ba lần giảm một nửa.', 'Halved three times.')),
    half('a3', 'Technetium-99m', 'Technetium-99m', 6, 18, 'giờ', 'hours', 2, q('Chụp buổi sáng, tới khuya đã vơi gần hết.', 'Scanned in the morning, nearly gone by late night.')),
    half('a4', 'Iodine-131', 'Iodine-131', 8, 16, 'ngày', 'days', 1, q('Một nửa của một nửa.', 'Half of a half.')),
    half('a5', 'Carbon-14', 'Carbon-14', 5730, 11460, 'năm', 'years', 1, q('Hai chu kì, cỡ tuổi than trong hang động cổ.', 'Two half-lives, about the age of charcoal in ancient caves.')),
    half('a6', 'Cesium-137', 'Caesium-137', 30, 30, 'năm', 'years', 0, q('Vì vậy nó còn trong đất rất lâu.', 'That is why it stays in soil so long.'))
  ];
  var STOP = [q('Một tờ giấy', 'A sheet of paper'), q('Lá nhôm vài milimét', 'A few mm of aluminium'), q('Tấm chì dày', 'Thick lead')];
  function stop(id, ray, av, ae, answer, why) { return { id: id, game: 'stop', ray: ray, opts: STOP, answer: answer, ask: q(av + ' Mỏng nhất thì cần thứ gì để chặn gần hết?', ae + ' What is the least that stops nearly all of it?'), why: why }; }
  var STOPS = [
    stop('b1', 'gamma', 'Tia gamma từ cobalt-60.', 'Gamma rays from cobalt-60.', 2, q('Không mang điện, xuyên rất sâu.', 'No charge, and it goes very deep.')),
    stop('b2', 'alpha', 'Tia alpha trong đầu báo khói.', 'Alpha rays in a smoke detector.', 0, q('Nặng, mang điện lớn, hết sức sau vài xentimét không khí.', 'Heavy and strongly charged, spent after a few centimetres of air.')),
    stop('b3', 'alpha', 'Tia này là những hạt nhân helium.', 'This ray is made of helium nuclei.', 0, q('Hạt nhân helium chính là hạt alpha.', 'A helium nucleus is an alpha particle.')),
    stop('b4', 'beta', 'Tia này là những electron bay nhanh.', 'This ray is made of fast electrons.', 1, q('Electron từ hạt nhân bay ra là tia beta trừ.', 'Electrons shot from a nucleus are beta-minus rays.')),
    stop('b5', 'beta', 'Tia beta từ strontium-90.', 'Beta rays from strontium-90.', 1, q('Nhẹ hơn alpha nhiều nên đi xa hơn.', 'Much lighter than alpha, so it goes farther.')),
    stop('b6', 'gamma', 'Tia này là sóng điện từ, bước sóng cực ngắn.', 'This ray is an electromagnetic wave, extremely short.', 2, q('Cùng họ với tia X nhưng mạnh hơn.', 'Of the X-ray family, but stronger.'))
  ];
  var GAMES = [
    { id: 'half', task: 'p12ra-t1', name: q('Còn lại bao nhiêu', 'How much is left'), rule: q('Cứ qua một chu kì bán rã thì số hạt còn lại giảm một nửa.', 'Each half-life cuts what is left in half.'), cases: HALVES },
    { id: 'stop', task: 'p12ra-t2', name: q('Chặn bằng gì', 'What stops it'), rule: q('Hạt nặng, mang điện thì mau dừng. Sóng không mang điện thì xuyên sâu.', 'Heavy charged particles stop soon. Waves with no charge go deep.'), cases: STOPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'half') {
      if (!done) return s + big(200, 156, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">';
      for (i = 0; i < 64; i += 1) s += '<circle cx="' + (74 + (i % 8) * 36) + '" cy="' + (32 + Math.floor(i / 8) * 30) + '" r="11" fill="' + ((i * 37) % 64 < 64 / Math.pow(2, n + 1) ? '#16a34a' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="2"/>';
      return s + '</g>';
    }
    s += '<circle cx="46" cy="137" r="26" fill="#facc15" stroke="' + INK + '" stroke-width="4"/><rect x="134" y="50" width="8" height="174" fill="#f8fafc" stroke="' + INK + '" stroke-width="2"/><rect x="212" y="50" width="16" height="174" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2"/><rect x="296" y="50" width="56" height="174" fill="#475569" stroke="' + INK + '" stroke-width="2"/>';
    if (!done) return s + big(104, 122, '?', RED, 40);
    var end = [130, 208, 292][n];
    return s + '<g class="found" data-n="' + n + '">' + path('M80,137 H' + end + ' M' + (end - 12) + ',127 L' + end + ',137 L' + (end - 12) + ',147', RED, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-radioactivity-w', '.p12ra .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ra .wk-seg{flex-wrap:wrap}.p12ra .wk-seg button{min-height:46px;min-width:48px}.p12ra .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ra'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HALVES: HALVES, STOPS: STOPS, halves: halves, shield: shield, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-radioactivity/decay-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
