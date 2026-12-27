/* Widget for c10-glow: (1) where the light comes from; (2) whether a mixture glows.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** src game: o = where the light comes from: 1 a reaction, 2 a hot body, 3 light taken in and given back. mix game: r = 1 it glows, 2 a reactant is missing, 3 it reacts but gives just heat. */
  function found(c) { return c.game === 'src' ? [0, 0, 1, 2][c.o] : [0, 0, 1, 2][c.r]; }
  var SRC = [q('Phản ứng hoá học', 'A chemical reaction'), q('Vật nóng tới mức sáng', 'Something hot enough to shine'), q('Nhận ánh sáng rồi nhả ra', 'Light taken in, then given back')];
  function g1(id, o, answer, vi, e, why) { return { id: id, game: 'src', o: o, opts: SRC, answer: answer, ask: q(vi, e), why: why }; }
  var SRCS = [
    g1('a1', 1, 0, 'Con đom đóm trong bụi cây', 'A firefly in a bush', q('Bụng nó có hai chất gặp nhau.', 'Two substances meet inside its belly.')),
    g1('a2', 3, 2, 'Ngôi sao dạ quang dán trần nhà', 'A glow star stuck on the ceiling', q('Phải rọi đèn trước, nó mới sáng được.', 'It needs a lamp first before it can glow.')),
    g1('a3', 3, 2, 'Nét bút dạ quang dưới đèn tím', 'Highlighter ink under a violet lamp', q('Tắt đèn tím là hết sáng ngay.', 'Turn the violet lamp off and it stops at once.')),
    g1('a4', 2, 1, 'Dây tóc trong bóng đèn cũ', 'The filament in an old bulb', q('Dây nóng hơn hai nghìn độ.', 'The wire is over two thousand degrees.')),
    g1('a5', 2, 1, 'Miếng sắt đỏ rực trong lò rèn', 'Iron glowing red in a forge', q('Sắt không đổi thành chất khác, nó chỉ nóng.', 'The iron is just hot; nothing new is made in it.')),
    g1('a6', 1, 0, 'Con sứa tự loé sáng dưới biển sâu', 'A jellyfish flashing in the deep sea', q('Dưới ấy tối và lạnh, nó tự làm ra ánh sáng.', 'It is dark and cold there; it makes its own light.'))
  ];
  var MIX = [q('Phát sáng', 'It glows'), q('Thiếu chất, chưa phản ứng', 'Something missing, no reaction'), q('Phản ứng, chỉ toả nhiệt', 'It reacts but gives just heat')];
  function g2(id, r, answer, vi, e, why) { return { id: id, game: 'mix', r: r, opts: MIX, answer: answer, ask: q(vi, e), why: why }; }
  var MIXES = [
    g2('b1', 3, 2, 'Vôi sống gặp nước', 'Quicklime meets water', q('Nóng tới bốc hơi, có thể gây bỏng, mà không sáng.', 'It steams and can burn you, yet it does not shine.')),
    g2('b2', 1, 0, 'Que phát sáng vừa bẻ và lắc', 'A glow stick just snapped and shaken', q('Hai chất trong que đã trộn vào nhau.', 'The two liquids inside have mixed.')),
    g2('b3', 1, 0, 'Phun luminol lên chỗ có vết máu', 'Luminol sprayed on a trace of blood', q('Loé xanh dương trong phòng tối.', 'It flashes blue in a dark room.')),
    g2('b4', 2, 1, 'Que phát sáng còn nguyên trong bao', 'A glow stick still sealed in its packet', q('Một chất còn nằm trong ống thuỷ tinh.', 'One liquid is still inside a glass tube.')),
    g2('b5', 2, 1, 'Đom đóm chặn không cho oxygen vào bụng', 'A firefly shutting oxygen out of its belly', q('Nhờ vậy nó chớp tắt được.', 'That is how it can blink.')),
    g2('b6', 3, 2, 'Đổ acid loãng vào kiềm loãng', 'Dilute acid poured into dilute alkali', q('Chỉ ấm lên. Phần lớn phản ứng đều như vậy.', 'It just warms up, as most reactions do.'))
  ];
  var GAMES = [
    { id: 'src', task: 'c10gl-t1', name: q('Ánh sáng này từ đâu', 'Where this light comes from'), rule: q('Vì sao vật này sáng?', 'Why does this shine?'), cases: SRCS },
    { id: 'mix', task: 'c10gl-t2', name: q('Có sáng không', 'Will it glow'), rule: q('Chuyện gì xảy ra?', 'What happens?'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#1e293b"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', '#fff', 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'src') {
      if (n === 0) return s + '<circle cx="150" cy="137" r="44" fill="' + BLUE + '"/><circle cx="250" cy="137" r="44" fill="' + RED + '"/>' + path('M200,40 V84 M168,52 L182,86 M232,52 L218,86', '#a3e635', 9) + '</g>';
      if (n === 1) return s + '<rect x="110" y="150" width="180" height="50" rx="8" fill="' + ORANGE + '"/>' + path('M140,132 V80 M200,132 V66 M260,132 V80', '#fca5a5', 9) + '</g>';
      return s + '<circle cx="200" cy="150" r="46" fill="#a3e635"/>' + path('M60,60 L140,112 M124,86 L142,113 L110,114 M260,112 L340,60 M308,58 L342,58 L326,88', '#fde047', 8) + '</g>';
    }
    if (n === 0) return s + '<rect x="70" y="112" width="260" height="50" rx="25" fill="#a3e635"/>' + path('M110,90 V58 M200,86 V46 M290,90 V58 M110,184 V216 M200,188 V228 M290,184 V216', '#a3e635', 8) + '</g>';
    if (n === 1) return s + '<rect x="70" y="112" width="110" height="50" rx="25" fill="#64748b"/><rect x="220" y="112" width="110" height="50" rx="25" fill="none" stroke="#64748b" stroke-width="6"/></g>';
    return s + '<path d="M130,110 H270 L250,226 H150 Z" fill="#64748b" stroke="#fff" stroke-width="5"/>' + path('M160,90 V48 M200,90 V40 M240,90 V48', '#fca5a5', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-glow-w', '.c10gl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10gl .wk-seg{flex-wrap:wrap}.c10gl .wk-seg button{min-height:46px;min-width:48px}.c10gl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10gl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SRCS: SRCS, MIXES: MIXES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-glow/cold-light', mount);
})(typeof window !== 'undefined' ? window : globalThis);
