/* Widget for c11-salts: (1) which way a salt tips water; (2) who gives and who takes H+.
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
  /** lean game: a salt has two parents; the stronger one decides. swap game: count H before and after to see who gives and who takes. */
  function lean(c) { return c.acid === c.base ? 1 : c.acid > c.base ? 0 : 2; }
  function swap(c) { return c.after < c.before ? 0 : c.after > c.before ? 1 : 2; }
  function found(c) { return c.game === 'lean' ? lean(c) : swap(c); }
  var LN = [q('Chua', 'Acidic'), q('Trung tính', 'Neutral'), q('Kiềm', 'Alkaline')];
  function s1(id, name, pa, pb, acid, base, answer, v, e, why) { return { id: id, game: 'lean', name: name, pa: pa, pb: pb, acid: acid, base: base, opts: LN, answer: answer, ask: q(v, e), why: why }; }
  var LEANS = [
    s1('a1', 'NH₄Cl', 'HCl', 'NH₃', 2, 1, 0, 'Phân đạm: từ acid mạnh HCl và base yếu NH₃.', 'A fertiliser: from strong acid HCl and weak base NH₃.', q('Acid thắng.', 'The acid wins.')),
    s1('a2', 'Na₂CO₃', 'H₂CO₃', 'NaOH', 1, 2, 2, 'Soda giặt: từ acid yếu H₂CO₃ và base mạnh NaOH.', 'Washing soda: from weak acid H₂CO₃ and strong base NaOH.', q('Base thắng.', 'The base wins.')),
    s1('a3', 'K₂CO₃', 'H₂CO₃', 'KOH', 1, 2, 2, 'Tro bếp: từ acid yếu H₂CO₃ và base mạnh KOH.', 'Wood ash: from weak acid H₂CO₃ and strong base KOH.', q('Cũng là base thắng.', 'The base wins again.')),
    s1('a4', 'NaCl', 'HCl', 'NaOH', 2, 2, 1, 'Muối ăn: từ acid mạnh HCl và base mạnh NaOH.', 'Table salt: from strong acid HCl and strong base NaOH.', q('Hai bên ngang sức.', 'Both are equally strong.')),
    s1('a5', 'KNO₃', 'HNO₃', 'KOH', 2, 2, 1, 'Diêm tiêu: từ acid mạnh HNO₃ và base mạnh KOH.', 'Saltpetre: from strong acid HNO₃ and strong base KOH.', q('Ngang sức nên không nghiêng.', 'An even match, so no lean.')),
    s1('a6', 'FeCl₃', 'HCl', 'Fe(OH)₃', 2, 1, 0, 'Muối sắt: từ acid mạnh HCl và base yếu Fe(OH)₃.', 'An iron salt: from strong acid HCl and weak base Fe(OH)₃.', q('Muối sắt làm nước giếng có vị tanh, chua.', 'Iron salts make well water taste sharp and metallic.'))
  ];
  var SW = [q('Cho H⁺: là acid', 'Gives H⁺: an acid'), q('Nhận H⁺: là base', 'Takes H⁺: a base'), q('Không cho, không nhận', 'Neither')];
  function w2(id, from, to, before, after, answer, v, e, why) { return { id: id, game: 'swap', from: from, to: to, before: before, after: after, opts: SW, answer: answer, ask: q(v, e), why: why }; }
  var SWAPS = [
    w2('b1', 'Na⁺', 'Na⁺', 0, 0, 2, 'Ion natri thả vào nước.', 'A sodium ion in water.', q('Trước sau y nguyên, nó đứng ngoài cuộc.', 'The same before and after: it stays out of it.')),
    w2('b2', 'NH₄⁺', 'NH₃', 4, 3, 0, 'Ion ammonium trong nước.', 'An ammonium ion in water.', q('Bớt một H, tức là đã cho đi.', 'One H fewer: it was given away.')),
    w2('b3', 'HCl', 'Cl⁻', 1, 0, 0, 'Khí HCl tan vào nước.', 'HCl gas dissolving in water.', q('Mất H⁺, chỉ còn Cl⁻.', 'H⁺ is gone, and Cl⁻ remains.')),
    w2('b4', 'NH₃', 'NH₄⁺', 3, 4, 1, 'Ammonia gặp nước.', 'Ammonia meeting water.', q('Thêm một H lấy từ nước.', 'One more H, taken from water.')),
    w2('b5', 'CO₃²⁻', 'HCO₃⁻', 0, 1, 1, 'Ion carbonate gặp nước.', 'A carbonate ion meeting water.', q('Có thêm H⁺ của nước.', 'It picked up H⁺ from water.')),
    w2('b6', 'Cl⁻', 'Cl⁻', 0, 0, 2, 'Ion chloride thả vào nước.', 'A chloride ion in water.', q('Không đổi gì cả.', 'Nothing changes.'))
  ];
  var GAMES = [
    { id: 'lean', task: 'c11sa-t1', name: q('Nước nghiêng bên nào', 'Which way water leans'), rule: q('Mỗi muối có một “cha” acid và một “mẹ” base. Bên nào mạnh hơn thì nước nghiêng về bên ấy.', 'Each salt has an acid parent and a base parent. The water leans towards the stronger one.'), cases: LEANS },
    { id: 'swap', task: 'c11sa-t2', name: q('Ai cho, ai nhận', 'Who gives, who takes'), rule: q('So chữ H trước và sau mũi tên. Bớt H là cho. Thêm H là nhận.', 'Compare the H before and after the arrow. Fewer means it gave. More means it took.'), cases: SWAPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), d = n === 0 ? 26 : n === 2 ? -26 : 0;
    if (c.game === 'lean') {
      s += big(200, 50, c.name, INK, 34);
      if (!done) return s + big(92, 170, c.pa, RED, 28) + big(306, 170, c.pb, BLUE, 28) + big(200, 180, '?', INK, 60);
      return s + '<g class="found" data-n="' + n + '">' + path('M90,' + (190 + d) + ' L310,' + (190 - d), INK, 9) + '<path d="M200,196 L226,246 H174 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + big(92, 160 + d, c.pa, RED, 28) + big(306, 160 - d, c.pb, BLUE, 28) + '</g>';
    }
    s += big(96, 112, c.from, INK, 34) + path('M170,102 H230 M216,88 L232,102 L216,116', INK, 7) + big(306, 112, c.to, INK, 34);
    if (!done) return s + big(200, 230, '?', RED, 70);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 2) return s + path('M168,196 H232 M168,218 H232', GREEN, 9) + '</g>';
    return s + '<circle cx="200" cy="206" r="32" fill="#fecaca" stroke="' + INK + '" stroke-width="5"/>' + big(200, 216, 'H⁺', INK, 28) + (n === 0 ? path('M96,140 V206 H146 M132,192 L148,206 L132,220', RED, 7) : path('M252,206 H306 V146 M292,160 L306,144 L320,160', BLUE, 7)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-salts-w', '.c11sa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11sa .wk-seg{flex-wrap:wrap}.c11sa .wk-seg button{min-height:46px;min-width:48px}.c11sa .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11sa'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LEANS: LEANS, SWAPS: SWAPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-salts/lean-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
