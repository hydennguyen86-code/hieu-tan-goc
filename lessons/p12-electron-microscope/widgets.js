/* Widget for p12-electron-microscope: (1) the least you need to see a thing of a given size; (2) scan a surface, go through a slice, or neither.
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
  /** size game: nm = size of the thing; eye sees from about 100 000 nm, a light microscope from about 200 nm. way game: need = is an electron microscope of use, thin = must the beam go through. */
  function found(c) { return c.game === 'size' ? (c.nm >= 100000 ? 0 : c.nm >= 200 ? 1 : 2) : (!c.need ? 2 : c.thin ? 1 : 0); }
  var SIZE = [q('Mắt thường', 'The naked eye'), q('Kính hiển vi ánh sáng', 'A light microscope'), q('Kính hiển vi electron', 'An electron microscope')];
  function g1(id, nm, answer, vi, e, why) { return { id: id, game: 'size', nm: nm, opts: SIZE, answer: answer, ask: q(vi, e), why: why }; }
  var SIZES = [
    g1('a1', 300000, 0, 'Hạt muối, khoảng 0,3 mm', 'A grain of salt, about 0.3 mm', q('Nhỏ, nhưng để lên tay là thấy.', 'Small, but you can see it on your hand.')),
    g1('a2', 100, 2, 'Virus cúm, khoảng 100 nm', 'A flu virus, about 100 nm', q('Nhỏ hơn bước sóng ánh sáng mấy lần.', 'Several times smaller than a wave of light.')),
    g1('a3', 25, 2, 'Ribosome, khoảng 25 nm', 'A ribosome, about 25 nm', q('Vì vậy tới những năm 1950 người ta mới thấy nó.', 'That is why it was first seen in the 1950s.')),
    g1('a4', 7000, 1, 'Hồng cầu, khoảng 7 µm', 'A red blood cell, about 7 µm', q('Kính ở trường là đủ.', 'A school microscope will do.')),
    g1('a5', 2000, 1, 'Vi khuẩn đường ruột, khoảng 2 µm', 'A gut bacterium, about 2 µm', q('Thấy được hình que, chưa thấy rõ bên trong.', 'You see a rod, though not much inside it.')),
    g1('a6', 500000, 0, 'Hạt cát, khoảng 0,5 mm', 'A grain of sand, about 0.5 mm', q('Thêm kính lúp thì thấy cả cạnh của nó.', 'With a hand lens you can even see its edges.'))
  ];
  var WAY = [q('Quét trên bề mặt', 'Scan over the surface'), q('Bắn xuyên qua lát mỏng', 'Shoot through a thin slice'), q('Không cần kính electron', 'No electron microscope needed')];
  function g2(id, need, thin, answer, vi, e, why) { return { id: id, game: 'way', need: need, thin: thin, opts: WAY, answer: answer, ask: q(vi, e), why: why }; }
  var WAYS = [
    g2('b1', 0, 0, 2, 'Chữ in li ti trên con tem', 'Tiny print on a stamp', q('Kính lúp là đủ.', 'A hand lens is enough.')),
    g2('b2', 1, 0, 0, 'Vảy trên cánh bướm', 'Scales on a butterfly wing', q('Muốn thấy chỗ gồ, chỗ lõm thì quét bên ngoài.', 'To see bumps and hollows, scan the outside.')),
    g2('b3', 1, 0, 0, 'Vết gãy của một trục máy', 'The broken face of a machine shaft', q('Kĩ sư đọc vết gãy để biết vì sao nó hỏng.', 'Engineers read the break to learn why it failed.')),
    g2('b4', 1, 1, 1, 'Các nếp gấp bên trong ti thể', 'The folds inside a mitochondrion', q('Muốn thấy bên trong thì cắt thật mỏng.', 'To see inside, slice it very thin.')),
    g2('b5', 1, 1, 1, 'Các hàng nguyên tử trong tinh thể', 'Rows of atoms in a crystal', q('Lát này chỉ dày vài chục nguyên tử.', 'This slice is just tens of atoms thick.')),
    g2('b6', 0, 0, 2, 'Màu của cánh hoa', 'The colour of a petal', q('Màu là chuyện của ánh sáng, hãy nhìn bằng ánh sáng.', 'Colour belongs to light, so look with light.'))
  ];
  var GAMES = [
    { id: 'size', task: 'p12el-t1', name: q('Nhỏ cỡ nào', 'How small'), rule: q('Muốn thấy vật này, ít nhất cần dùng gì?', 'What is the least you need to see this?'), cases: SIZES },
    { id: 'way', task: 'p12el-t2', name: q('Quét hay xuyên', 'Scan or shoot through'), rule: q('Muốn xem thứ này thì chọn cách nào?', 'Which way suits this?'), cases: WAYS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'size') {
      if (n === 0) return s + '<path d="M76,138 Q200,30 324,138 Q200,246 76,138 Z" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="138" r="42" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="138" r="17" fill="' + INK + '"/></g>';
      if (n === 1) return s + path('M150,54 L214,150', INK, 30) + path('M232,92 Q300,150 236,222 M128,226 H284 M150,184 H232', INK, 14) + '</g>';
      return s + '<rect x="164" y="30" width="72" height="152" rx="8" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><rect x="128" y="182" width="144" height="58" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/><rect x="142" y="92" width="116" height="24" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/>' + path('M200,44 V84 M200,124 V170', BLUE, 7) + '</g>';
    }
    if (n === 0) s += path('M60,206 L110,150 L150,190 L200,130 L250,190 L290,150 L340,206', '#92400e', 12) + path('M200,36 V104 M184,86 L200,106 L216,86', BLUE, 8) + path('M224,108 L268,64 M176,108 L132,64', ORANGE, 7);
    if (n === 1) s += '<rect x="90" y="126" width="220" height="16" rx="4" fill="#fde68a" stroke="' + INK + '" stroke-width="6"/>' + path('M150,36 V112 M200,36 V112 M250,36 V112 M150,156 V236 M250,156 V236', BLUE, 8) + path('M200,156 V190', '#bfdbfe', 8);
    if (n === 2) s += '<circle cx="180" cy="116" r="66" fill="#e0f2fe" stroke="' + INK + '" stroke-width="10"/>' + path('M230,164 L296,230', INK, 18);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-electron-microscope-w', '.p12el .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12el .wk-seg{flex-wrap:wrap}.p12el .wk-seg button{min-height:46px;min-width:48px}.p12el .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12el'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SIZES: SIZES, WAYS: WAYS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-electron-microscope/zoom-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
