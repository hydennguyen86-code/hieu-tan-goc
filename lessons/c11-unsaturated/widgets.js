/* Widget for c11-unsaturated: (1) which carbon takes Br when HBr adds; (2) bromine water and silver tests.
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
  /** H atoms on each carbon of the double bond, read from the formula. */
  function hs(f) {
    var p = f.split('='), l = p[0].match(/C(H?)([₂₃]?)$/), r = p[1].match(/^C(H?)([₂₃]?)/);
    function n(m) { return !m[1] ? 0 : m[2] === '₂' ? 2 : m[2] === '₃' ? 3 : 1; }
    return [n(l), n(r)];
  }
  function found(c) {
    if (c.game === 'side') { var h = hs(c.f); return h[0] < h[1] ? 0 : h[0] > h[1] ? 1 : 2; }
    return /CH≡|≡CH/.test(c.f) ? 2 : /[=≡]/.test(c.f) ? 1 : 0;
  }
  var SIDE = [q('C bên trái', 'The left C'), q('C bên phải', 'The right C'), q('Hai bên như nhau', 'Either, no difference')];
  function side(id, f, answer, ask, why) { return { id: id, game: 'side', f: f, opts: SIDE, answer: answer, ask: ask, why: why }; }
  var SIDES = [
    side('a1', '(CH₃)₂C=CH₂', 0, q('Cho HBr cộng vào. Br chủ yếu gắn vào C nào của nối đôi?', 'Add HBr. Which C of the double bond mostly takes the Br?'), q('C trái không có H nào, C phải có hai. H vào bên phải, Br vào bên trái.', 'The left C has no H, the right has two. H goes right, Br goes left.')),
    side('a2', 'CH₂=CH₂', 2, q('Ethylene cộng HBr. Br chủ yếu gắn vào C nào?', 'Ethylene adds HBr. Which C mostly takes the Br?'), q('Hai C giống hệt nhau, chỉ có một sản phẩm.', 'The two C are identical, so there is only one product.')),
    side('a3', 'CH₃–CH=CH–CH₃', 2, q('Nối đôi nằm chính giữa. Br chủ yếu gắn vào C nào?', 'The double bond is in the middle. Which C mostly takes the Br?'), q('Mỗi bên một H, phân tử lại đối xứng.', 'One H on each side, and the molecule is symmetrical.')),
    side('a4', 'CH₂=CH–CH₃', 1, q('Propylene cộng HBr. Br chủ yếu gắn vào C nào?', 'Propylene adds HBr. Which C mostly takes the Br?'), q('C đầu mạch nhiều H hơn nên nhận thêm H.', 'The end C has more H, so it takes the new H.')),
    side('a5', 'CH₂=CH–C₂H₅', 1, q('Mạch dài thêm một C. Br chủ yếu gắn vào C nào?', 'One C longer. Which C mostly takes the Br?'), q('Chỉ cần đếm H ở hai C của nối đôi, mạch dài không ảnh hưởng.', 'Just count H on the two C of the double bond; chain length does not matter.')),
    side('a6', 'CH₃–CH=CH₂', 0, q('Vẫn là propylene, viết ngược lại. Br chủ yếu gắn vào C nào?', 'Propylene again, written backwards. Which C mostly takes the Br?'), q('Vẫn là C ở giữa mạch, giờ nằm bên trái.', 'Still the middle C, which is now on the left.'))
  ];
  var TUBES = [q('Không ống nào đổi', 'Neither tube changes'), q('Chỉ ống bromine đổi', 'Only the bromine tube changes'), q('Cả hai ống đổi', 'Both tubes change')];
  function tube(id, f, answer, ask, why) { return { id: id, game: 'tube', f: f, opts: TUBES, answer: answer, ask: ask, why: why }; }
  var TESTS = [
    tube('b1', 'CH≡CH', 2, q('Dẫn acetylene vào hai ống. Ống nào đổi?', 'Bubble acetylene into both tubes. Which change?'), q('Nối ba cộng bromine. H gắn ở nối ba bị bạc thay, ra kết tủa vàng.', 'The triple bond adds bromine. Silver replaces the H on it, giving a yellow solid.')),
    tube('b2', 'CH₃–CH₃', 0, q('Dẫn ethane vào hai ống. Ống nào đổi?', 'Bubble ethane into both tubes. Which change?'), q('Chỉ có nối đơn, không có gì để mở ra.', 'Only single bonds, so there is nothing to open.')),
    tube('b3', 'CH₃–CH₂–CH₃', 0, q('Dẫn propane vào hai ống. Ống nào đổi?', 'Bubble propane into both tubes. Which change?'), q('Dài hơn nhưng vẫn là alkane.', 'Longer, but still an alkane.')),
    tube('b4', 'CH₂=CH₂', 1, q('Dẫn ethylene vào hai ống. Ống nào đổi?', 'Bubble ethylene into both tubes. Which change?'), q('Nối đôi cộng bromine. H ở nối đôi giữ chặt, bạc không thay được.', 'The double bond adds bromine. Its H is held too firmly for silver.')),
    tube('b5', 'CH₃–C≡C–CH₃', 1, q('Chất này có nối ba nằm giữa mạch. Ống nào đổi?', 'This one has its triple bond mid-chain. Which change?'), q('Có nối ba nhưng không có H nào gắn thẳng vào nó, nên bạc không có gì để thay.', 'It has a triple bond but no H directly on it, so silver has nothing to replace.')),
    tube('b6', 'CH≡C–CH₃', 2, q('Nối ba nằm ở đầu mạch. Ống nào đổi?', 'The triple bond is at the end. Which change?'), q('Đầu mạch còn một H gắn với nối ba.', 'The end still has one H on the triple bond.'))
  ];
  var GAMES = [
    { id: 'side', task: 'c11un-t1', name: q('Br vào bên nào', 'Which side for Br'), rule: q('Đếm H ở hai C của nối đôi. C nhiều H hơn thì nhận thêm H.', 'Count H on the two C of the double bond. The one with more H takes the new H.'), cases: SIDES },
    { id: 'tube', task: 'c11un-t2', name: q('Hai ống thử', 'Two test tubes'), rule: q('Ống trái: nước bromine màu cam. Ống phải: AgNO₃ trong ammonia.', 'Left tube: orange bromine water. Right tube: AgNO₃ in ammonia.'), cases: TESTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function pipe(x, y, c, solid) { return '<path d="M' + (x - 24) + ',' + y + ' V' + (y + 92) + ' Q' + x + ',' + (y + 124) + ' ' + (x + 24) + ',' + (y + 92) + ' V' + y + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M' + (x - 21) + ',' + (y + 30) + ' H' + (x + 21) + ' V' + (y + 91) + ' Q' + x + ',' + (y + 119) + ' ' + (x - 21) + ',' + (y + 91) + ' Z" fill="' + c + '"/>' + (solid ? [[-10, 88], [4, 96], [12, 84], [-2, 80]].map(function (p) { return dot(x + p[0], y + p[1], 6, '#facc15'); }).join('') : ''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), h;
    if (c.game === 'side') {
      s += big(200, 70, c.f, INK, 38) + big(200, 134, '+ H–Br', '#b45309', 34) + path('M30,162 H370', '#94a3b8', 3);
      if (!done) return s;
      h = hs(c.f);
      return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '">' + big(110, 204, h[0] + ' H', INK, 30) + big(290, 204, h[1] + ' H', INK, 30) + (n !== 1 ? big(110, 252, 'Br', RED, 36) : big(110, 252, '+ H', GREEN, 30)) + (n !== 0 ? big(290, 252, 'Br', RED, 36) : big(290, 252, '+ H', GREEN, 30)) + '</g>';
    }
    s += big(200, 48, c.f, INK, 34) + big(120, 98, 'Br₂', INK, 26) + big(280, 98, 'Ag⁺', INK, 26);
    s += done ? '<g class="found" data-n="' + n + '">' + pipe(120, 118, n > 0 ? '#f8fafc' : '#fb923c') + pipe(280, 118, '#e0f2fe', n === 2) + '</g>' : pipe(120, 118, '#fb923c') + pipe(280, 118, '#e0f2fe');
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-unsaturated-w', '.c11un .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11un .wk-seg{flex-wrap:wrap}.c11un .wk-seg button{min-height:46px;min-width:48px}.c11un .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11un'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SIDES: SIDES, TESTS: TESTS, hs: hs, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-unsaturated/addition-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
