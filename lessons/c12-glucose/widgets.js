/* Widget for c12-glucose: (1) reagent tests on glucose, fructose, glycerol; (2) which of the two sugars a fact fits.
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
  /** test game: what a sugar or alcohol does with Tollens (ag), cold copper hydroxide (cu), bromine water (br). own game: which sugar a fact fits. */
  function seen(c) { return c.agent === 'cu' && c.polyol ? 1 : c.agent === 'ag' && c.sugar ? 0 : 2; }
  function whose(c) { return c.g && c.f ? 2 : c.g ? 0 : 1; }
  function found(c) { return c.game === 'test' ? seen(c) : whose(c); }
  var SEEN = [q('Lớp bạc sáng', 'A shiny silver layer'), q('Dung dịch xanh lam', 'A deep blue solution'), q('Không đổi gì', 'No change')];
  function tryit(id, agent, sugar, polyol, v, e, answer, why) { return { id: id, game: 'test', agent: agent, sugar: sugar, polyol: polyol, opts: SEEN, answer: answer, ask: q(v + ' Thấy gì?', e + ' What do you see?'), why: why }; }
  var TESTS = [
    tryit('a1', 'ag', true, true, 'Glucose với thuốc thử Tollens, ngâm nước nóng.', 'Glucose with Tollens’ reagent in a hot water bath.', 0, q('Nhóm CHO khử ion bạc thành bạc.', 'The CHO group reduces silver ions to silver.')),
    tryit('a2', 'ag', false, true, 'Glycerol với thuốc thử Tollens, ngâm nước nóng.', 'Glycerol with Tollens’ reagent in a hot water bath.', 2, q('Glycerol chỉ có OH, không có CHO.', 'Glycerol has OH groups but no CHO.')),
    tryit('a3', 'br', true, true, 'Fructose với nước bromine màu vàng.', 'Fructose with yellow bromine water.', 2, q('Nước vẫn vàng, vì fructose không có CHO.', 'It stays yellow, as fructose has no CHO.')),
    tryit('a4', 'cu', true, true, 'Glucose với Cu(OH)₂, để nguội.', 'Glucose with Cu(OH)₂, kept cold.', 1, q('Các nhóm OH cạnh nhau giữ lấy đồng.', 'Neighbouring OH groups hold on to the copper.')),
    tryit('a5', 'cu', true, true, 'Fructose với Cu(OH)₂, để nguội.', 'Fructose with Cu(OH)₂, kept cold.', 1, q('Fructose cũng có nhiều OH cạnh nhau.', 'Fructose has neighbouring OH groups as well.')),
    tryit('a6', 'ag', true, true, 'Fructose với thuốc thử Tollens, ngâm nước nóng.', 'Fructose with Tollens’ reagent in a hot water bath.', 0, q('Bất ngờ chưa? Bài sẽ giải thích ở phần sau.', 'Surprised? The lesson explains it later on.'))
  ];
  var WHOSE = [q('Chỉ glucose', 'Glucose alone'), q('Chỉ fructose', 'Fructose alone'), q('Cả hai', 'Both of them')];
  function fact(id, g, f, v, e, answer, why) { return { id: id, game: 'own', g: g, f: f, opts: WHOSE, answer: answer, ask: q('Câu này đúng với đường nào? ' + v, 'Which sugar does this fit? ' + e), why: why }; }
  var FACTS = [
    fact('b1', true, true, 'Công thức là C₆H₁₂O₆.', 'The formula is C₆H₁₂O₆.', 2, q('Chúng là đồng phân của nhau.', 'They are isomers of each other.')),
    fact('b2', true, false, 'Mạch hở có nhóm CHO ở đầu.', 'The open chain has a CHO group at its end.', 0, q('Glucose thuộc loại aldehyde.', 'Glucose is of the aldehyde kind.')),
    fact('b3', true, false, 'Truyền vào tĩnh mạch cho người bệnh không ăn được.', 'Dripped into the vein of a patient who cannot eat.', 0, q('Tế bào nào cũng dùng được glucose.', 'Every cell can use glucose.')),
    fact('b4', false, true, 'Ngọt hơn đường mía.', 'It is sweeter than cane sugar.', 1, q('Fructose là loại đường tự nhiên ngọt nhất.', 'Fructose is the sweetest natural sugar.')),
    fact('b5', false, true, 'Mạch hở có nhóm C=O nằm phía trong.', 'The open chain has its C=O group further in.', 1, q('Fructose thuộc loại ketone.', 'Fructose is of the ketone kind.')),
    fact('b6', true, true, 'Có nhiều trong mật ong.', 'There is plenty of it in honey.', 2, q('Ong cắt đường trong mật hoa ra thành hai loại này.', 'Bees cut the sugar of nectar into these two.'))
  ];
  var GAMES = [
    { id: 'test', task: 'c12gl-t1', name: q('Nhỏ thuốc thử', 'Add the reagent'), rule: q('CHO khử bạc và bromine. Nhiều OH cạnh nhau thì hoà tan đồng.', 'CHO reduces silver and bromine. Several OH side by side dissolve copper.'), cases: TESTS },
    { id: 'own', task: 'c12gl-t2', name: q('Của đường nào', 'Whose is it'), rule: q('Vòng sáu cạnh là glucose. Vòng năm cạnh là fructose.', 'The six-sided ring is glucose. The five-sided ring is fructose.'), cases: FACTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ring(x, y, r, n, fill) { var p = []; for (var i = 0; i < n; i += 1) { var a = (n === 5 ? -90 : 0) + i * 360 / n; p.push(Math.round(x + r * Math.cos(a * Math.PI / 180)) + ',' + Math.round(y + r * Math.sin(a * Math.PI / 180))); } return '<path d="M' + p.join(' L') + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), start;
    if (c.game === 'test') {
      start = c.agent === 'cu' ? '#bae6fd' : c.agent === 'br' ? '#fde68a' : '#f8fafc';
      s += '<path d="M160,36 V196 Q200,250 240,196 V36" fill="' + (done && n === 1 ? '#1d4ed8' : start) + '" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + big(200, 146, '?', RED, 54);
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M168,90 V192 Q200,234 232,192 V90', '#94a3b8', 12) : '') + (n === 2 ? path('M182,120 H218 M182,140 H218', INK, 7) : '') + '</g>';
    }
    s += ring(120, 130, 58, 6, done && n !== 1 ? '#86efac' : '#fff') + ring(286, 134, 56, 5, done && n !== 0 ? '#86efac' : '#fff');
    return done ? s + '<g class="found" data-n="' + n + '">' + (n !== 1 ? path('M98,226 L114,242 L144,210', '#16a34a', 8) : '') + (n !== 0 ? path('M264,226 L280,242 L310,210', '#16a34a', 8) : '') + '</g>' : s + big(203, 248, '?', RED, 44);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-glucose-w', '.c12gl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12gl .wk-seg{flex-wrap:wrap}.c12gl .wk-seg button{min-height:46px;min-width:48px}.c12gl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12gl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TESTS: TESTS, FACTS: FACTS, seen: seen, whose: whose, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-glucose/sugar-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
