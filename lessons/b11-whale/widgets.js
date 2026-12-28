/* Widget for b11-whale: (1) how a feature helps a diver; (2) where a swimmer gets oxygen.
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
  /** store game: k = 0 stores more oxygen, 1 spends less, 2 copes with pressure. who game: w = 0 carries a breath down, 1 gills, 2 breathes air through a tube. */
  function found(c) { return c.game === 'store' ? c.k : c.w; }
  var HELPS = [q('Cất được nhiều oxygen', 'Stores more oxygen'), q('Xài oxygen ít đi', 'Spends less oxygen'), q('Chịu được nước ép', 'Copes with pressure')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'store', k: k, opts: HELPS, answer: answer, ask: q(vi, e), why: why }; }
  var TRAITS = [
    g1('a1', 0, 0, 'Lượng máu trên mỗi kg gấp đôi người', 'Twice our blood for each kg of body', q('Nhiều máu là nhiều hemoglobin.', 'More blood means more haemoglobin.')),
    g1('a2', 2, 2, 'Lồng ngực mềm, gập lại được', 'A soft rib cage that folds', q('Gập lại thì không gãy xương sườn.', 'It folds instead of cracking ribs.')),
    g1('a3', 2, 2, 'Phổi bẹp xuống rồi phồng lại như cũ', 'Lungs that flatten, then fill again', q('Phổi mình mà bẹp như vậy là phải cấp cứu.', 'If ours did that, it would be an emergency.')),
    g1('a4', 1, 1, 'Tim đập chậm hẳn khi lặn', 'A heart that slows right down on a dive', q('Tim đập ít thì chính nó cũng đỡ tốn.', 'A slower heart needs less for itself, too.')),
    g1('a5', 1, 1, 'Buông mình lướt xuống, không quẫy đuôi', 'Gliding down without a tail beat', q('Cơ nghỉ thì oxygen còn nguyên.', 'Resting muscle keeps its oxygen.')),
    g1('a6', 0, 0, 'Cơ đầy myoglobin', 'Muscles full of myoglobin', q('Mỗi thớ cơ có kho riêng.', 'Each fibre has a store of its own.'))
  ];
  var WAYS = [q('Mang theo từ trên mặt', 'Brings it from above'), q('Lấy từ nước, qua mang', 'From water, by gills'), q('Hít khí trời qua ống', 'Breathes air by a tube')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'who', w: w, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SWIMMERS = [
    g2('b1', 2, 2, 'Con voi bơi qua sông, vòi giơ cao', 'An elephant crossing a river, trunk held high', q('Cái vòi chính là ống thở.', 'The trunk is its snorkel.')),
    g2('b2', 0, 0, 'Cá heo', 'A dolphin', q('Tên có chữ cá mà nó thở bằng phổi.', 'It looks like a fish, yet it has lungs.')),
    g2('b3', 0, 0, 'Rùa biển', 'A sea turtle', q('Mắc lưới lâu dưới nước, rùa cũng chết ngạt.', 'Trapped in a net too long, a turtle drowns.')),
    g2('b4', 1, 1, 'Cá ngừ', 'A tuna', q('Nó há miệng bơi cho nước chảy qua mang.', 'It swims open-mouthed so water runs over the gills.')),
    g2('b5', 1, 1, 'Cá mập', 'A shark', q('Các khe bên cổ là chỗ nước đi ra.', 'The slits on its neck let water out.')),
    g2('b6', 2, 2, 'Người bơi úp mặt với ống thở', 'A swimmer face down with a snorkel', q('Đầu ống phải luôn ở trên mặt nước.', 'The tip must stay above the water.'))
  ];
  var GAMES = [
    { id: 'store', task: 'b11wh-t1', name: q('Nhờ đâu lặn lâu', 'What makes a long dive'), rule: q('Đặc điểm này giúp con vật chuyện gì?', 'What does this feature help the animal do?'), cases: TRAITS },
    { id: 'who', task: 'b11wh-t2', name: q('Oxygen từ đâu', 'Where oxygen comes from'), rule: q('Khi ở dưới nước, nó lấy oxygen bằng cách nào?', 'How does it get oxygen while in the water?'), cases: SWIMMERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function whale(x, y) { return '<path d="M' + (x - 100) + ',' + y + ' Q' + (x - 96) + ',' + (y - 44) + ' ' + (x - 40) + ',' + (y - 44) + ' Q' + (x + 40) + ',' + (y - 42) + ' ' + (x + 74) + ',' + (y - 6) + ' L' + (x + 108) + ',' + (y - 36) + ' Q' + (x + 100) + ',' + y + ' ' + (x + 108) + ',' + (y + 30) + ' L' + (x + 74) + ',' + (y + 10) + ' Q' + (x + 30) + ',' + (y + 42) + ' ' + (x - 40) + ',' + (y + 40) + ' Q' + (x - 94) + ',' + (y + 36) + ' ' + (x - 100) + ',' + y + ' Z" fill="#64748b" stroke="' + INK + '" stroke-width="7"/>'; }
  function heart(x, y) { return '<path d="M' + x + ',' + (y + 50) + ' Q' + (x - 64) + ',' + (y + 4) + ' ' + (x - 48) + ',' + (y - 28) + ' Q' + (x - 24) + ',' + (y - 56) + ' ' + x + ',' + (y - 22) + ' Q' + (x + 24) + ',' + (y - 56) + ' ' + (x + 48) + ',' + (y - 28) + ' Q' + (x + 64) + ',' + (y + 4) + ' ' + x + ',' + (y + 50) + ' Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="7"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'store') {
      if (n === 1) return s + heart(130, 140) + path('M220,140 H262 L276,104 L292,176 L304,140 H350', RED, 8) + '</g>';
      if (n === 2) return s + '<ellipse cx="200" cy="138" rx="56" ry="46" fill="#fbcfe8" stroke="' + INK + '" stroke-width="7"/>' + path('M60,138 H124 M100,116 L124,138 L100,160 M340,138 H276 M300,116 L276,138 L300,160 M200,28 V72 M180,52 L200,72 L220,52 M200,250 V204 M180,224 L200,204 L220,224', BLUE, 9) + '</g>';
      s += '<rect x="80" y="70" width="240" height="136" rx="16" fill="#fecaca" stroke="' + INK + '" stroke-width="8"/>';
      for (i = 0; i < 8; i++) s += '<circle cx="' + (122 + (i % 4) * 52) + '" cy="' + (i < 4 ? 108 : 166) + '" r="17" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>';
      return s + '</g>';
    }
    if (n === 0) return s + path('M40,60 Q80,40 120,60 Q160,80 200,60 Q240,40 280,60 Q320,80 360,60', BLUE, 9) + whale(196, 170) + '</g>';
    if (n === 1) return s + '<path d="M80,140 Q160,60 270,130 L330,90 V190 L270,150 Q160,220 80,140 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>' + path('M150,116 Q164,140 150,164 M174,112 Q188,140 174,168 M198,112 Q212,140 198,168', RED, 7) + '</g>';
    return s + path('M40,130 Q80,110 120,130 Q160,150 200,130 Q240,110 280,130 Q320,150 360,130', BLUE, 9) + path('M200,216 H238 Q250,216 250,202 V44', ORANGE, 16) + '<circle cx="164" cy="212" r="34" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-whale-w', '.b11wh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11wh .wk-seg{flex-wrap:wrap}.b11wh .wk-seg button{min-height:46px;min-width:48px}.b11wh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11wh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TRAITS: TRAITS, SWIMMERS: SWIMMERS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-whale/dive-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
