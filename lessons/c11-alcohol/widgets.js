/* Widget for c11-alcohol: (1) aldehyde, ketone or nothing over hot CuO; (2) hydrogen, water or no reaction.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|CO|CHO|HCHO|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function found(c) {
    if (c.game === 'hot') return /CH₂OH|CH₃OH/.test(c.f) ? 0 : /CHOH/.test(c.f) ? 1 : 2;
    return !c.out ? 2 : /H₂O/.test(c.out) ? 1 : 0;
  }
  var HOT = [q('Aldehyde', 'An aldehyde'), q('Ketone', 'A ketone'), q('Không phản ứng', 'No reaction')];
  function hot(id, f, to, answer, ask, why) { return { id: id, game: 'hot', f: f, to: to, opts: HOT, answer: answer, ask: ask, why: why }; }
  var HOTS = [
    hot('a1', 'CH₃–CH₂OH', 'CH₃–CHO', 0, q('Cho hơi ethanol qua CuO nóng. Được gì?', 'Pass ethanol vapour over hot CuO. What forms?'), q('C mang OH còn hai H. Mất một H ở đó và H của OH, ra aldehyde.', 'The C with OH has two H. It loses one, plus the H of OH, giving an aldehyde.')),
    hot('a2', '(CH₃)₃C–OH', '', 2, q('Ba nhóm CH₃ vây quanh C mang OH. Được gì?', 'Three CH₃ groups crowd the C with OH. What forms?'), q('C ấy không còn H nào để lấy đi.', 'That C has no H left to remove.')),
    hot('a3', '(CH₃)₂C(OH)–C₂H₅', '', 2, q('Mạch dài hơn một chút. Được gì?', 'A slightly longer chain. What forms?'), q('C mang OH đã nối với ba C, hết chỗ cho H.', 'The C with OH already holds three C, leaving no room for H.')),
    hot('a4', 'CH₃–CHOH–CH₃', 'CH₃–CO–CH₃', 1, q('OH nằm giữa mạch ba C. Được gì?', 'OH sits mid-chain on three C. What forms?'), q('C mang OH chỉ có một H. Ra acetone, chất tẩy sơn móng tay.', 'The C with OH has just one H. Out comes acetone, a nail polish remover.')),
    hot('a5', 'C₂H₅–CHOH–CH₃', 'C₂H₅–CO–CH₃', 1, q('OH gắn ở C thứ hai của mạch bốn C. Được gì?', 'OH is on the second C of four. What forms?'), q('Hai bên C mang OH đều là C, nên ra ketone.', 'The C with OH has C on both sides, so a ketone forms.')),
    hot('a6', 'CH₃OH', 'HCHO', 0, q('Methanol, chỉ có một C. Được gì?', 'Methanol, with a single C. What forms?'), q('Ra formaldehyde. Cơ thể cũng biến methanol thành chất độc này.', 'Out comes formaldehyde. The body turns methanol into this poison too.'))
  ];
  var MIX = [q('Có khí hydrogen', 'Hydrogen gas'), q('Tách ra nước', 'Water splits off'), q('Không phản ứng', 'No reaction')];
  function mix(id, f, plus, cond, out, answer, ask, why) { return { id: id, game: 'mix', f: f, plus: plus, cond: cond, out: out, opts: MIX, answer: answer, ask: ask, why: why }; }
  var MIXES = [
    mix('b1', 'C₂H₅OH', '+ NaOH', '', '', 2, q('Ethanol gặp dung dịch kiềm. Có gì xảy ra?', 'Ethanol meets an alkali solution. What happens?'), q('H của OH quá khó tách. Ethanol gần như không có tính acid.', 'The H of OH is too hard to remove. Ethanol is hardly acidic at all.')),
    mix('b2', 'C₂H₅OH', '+ Na', '', 'C₂H₅ONa + H₂', 0, q('Thả mẩu sodium vào ethanol khan. Có gì xảy ra?', 'Drop sodium into pure ethanol. What happens?'), q('Sodium đủ mạnh để lấy H của OH, sủi bọt nhẹ.', 'Sodium is strong enough to take the H of OH, with gentle bubbles.')),
    mix('b3', 'C₃H₅(OH)₃', '+ Na', '', 'C₃H₅(ONa)₃ + H₂', 0, q('Glycerol có ba nhóm OH. Thả sodium vào thì sao?', 'Glycerol has three OH groups. Add sodium. What happens?'), q('Nhóm OH nào cũng nhường H được.', 'Every OH group can give up its H.')),
    mix('b4', 'C₂H₅OH', '+ H₂SO₄', '140 °C', 'C₂H₅–O–C₂H₅ + H₂O', 1, q('Đun ethanol với acid đặc ở 140 °C. Có gì xảy ra?', 'Heat ethanol with concentrated acid at 140 °C. What happens?'), q('Hai phân tử chung nhau một O, ra ether.', 'Two molecules share one O and give an ether.')),
    mix('b5', 'C₂H₅OH', '+ H₂SO₄', '170 °C', 'CH₂=CH₂ + H₂O', 1, q('Vẫn acid đặc, nhưng nóng hơn: 170 °C. Có gì xảy ra?', 'Same acid, hotter: 170 °C. What happens?'), q('Một phân tử tự tách, còn lại ethylene.', 'One molecule splits by itself, leaving ethylene.')),
    mix('b6', 'C₂H₅OH', '+ Cu(OH)₂', '', '', 2, q('Lắc ethanol với chất rắn xanh lam này. Có gì xảy ra?', 'Shake ethanol with this blue solid. What happens?'), q('Chất rắn vẫn nằm đó. Phải có hai OH cạnh nhau mới hoà tan được nó.', 'The solid stays put. It takes two neighbouring OH groups to dissolve it.'))
  ];
  var GAMES = [
    { id: 'hot', task: 'c11al-t1', name: q('Qua ống CuO nóng', 'Over hot CuO'), rule: q('Đếm H trên C mang OH: từ hai trở lên ra aldehyde, một ra ketone, không có thì thôi.', 'Count H on the C with OH: two or more gives an aldehyde, one a ketone, none nothing.'), cases: HOTS },
    { id: 'mix', task: 'c11al-t2', name: q('Alcohol gặp ai', 'Who alcohol meets'), rule: q('Kim loại mạnh lấy H. Acid đặc nóng lấy nước.', 'A strong metal takes H. Hot concentrated acid takes water.'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), out = c.game === 'hot' ? c.to : c.out;
    s += big(200, 56, c.f, INK, 36) + path('M100,78 V146 M86,130 L100,146 L114,130', '#f97316', 6);
    s += c.game === 'hot' ? '<rect x="156" y="88" width="140" height="48" rx="10" fill="#1e293b"/>' + big(226, 122, 'CuO', '#fff', 30) : big(234, c.cond ? 104 : 122, c.plus, BLUE, 30) + (c.cond ? big(234, 142, c.cond, '#b45309', 28) : '');
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '">' + (out ? big(200, 210, out, GREEN, out.length > 14 ? 30 : 36) : path('M172,178 L228,234 M228,178 L172,234', RED, 10)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-alcohol-w', '.c11al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11al .wk-seg{flex-wrap:wrap}.c11al .wk-seg button{min-height:46px;min-width:48px}.c11al .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11al'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HOTS: HOTS, MIXES: MIXES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-alcohol/alcohol-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
