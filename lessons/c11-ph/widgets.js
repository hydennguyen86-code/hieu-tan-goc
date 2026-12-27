/* Widget for c11-ph: (1) which beaker has more hydrogen ions per litre; (2) which way pH moves.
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
  /** pH at 25 °C: s = [kind, exponent]; concentration is 10^exponent mol/L. */
  function ph(s) { return s[0] === 'strong' ? -s[1] : s[0] === 'weak' ? (4.75 - s[1]) / 2 : s[0] === 'base' ? 14 + s[1] : 7; }
  function found(c) { var x = ph(c.a), y = ph(c.b); if (Math.abs(x - y) < 1e-9) return 2; return c.game === 'more' ? (x < y ? 0 : 1) : (y > x ? 0 : 1); }
  var WHO = [q('Cốc A', 'Beaker A'), q('Cốc B', 'Beaker B'), q('Như nhau', 'The same')];
  function more(id, na, nb, a, b, answer, ask, why) { return { id: id, game: 'more', na: na, nb: nb, a: a, b: b, opts: WHO, answer: answer, ask: ask, why: why }; }
  var MORES = [
    more('a1', ['HCl', '10⁻¹ M'], ['CH₃COOH', '10⁻¹ M'], ['strong', -1], ['weak', -1], 0, q('Hai acid cùng nồng độ. Trong cốc nào có nhiều ion H⁺ hơn trên mỗi lít?', 'Two acids at the same concentration. Which has more H⁺ ions per litre?'), q('HCl tách hết. Acid của giấm chỉ tách khoảng 1 phần trăm.', 'HCl splits completely. The acid in vinegar splits only about 1 percent.')),
    more('a2', ['HCl', '10⁻² M'], ['HNO₃', '10⁻² M'], ['strong', -2], ['strong', -2], 2, q('Hai acid mạnh cùng nồng độ. Cốc nào có nhiều H⁺ hơn trên mỗi lít?', 'Two strong acids at the same concentration. Which has more H⁺ per litre?'), q('Cả hai đều tách hết, mỗi phân tử cho một H⁺.', 'Both split completely, one H⁺ per molecule.')),
    more('a3', ['HCl', '1 L'], ['HCl', '2 L'], ['strong', -2], ['strong', -2], 2, q('Cùng một dung dịch, rót ra 1 lít và 2 lít. Cốc nào có nhiều H⁺ hơn trên mỗi lít?', 'The same solution, poured out as 1 litre and 2 litres. Which has more H⁺ per litre?'), q('Rót nhiều hay ít thì mỗi lít vẫn như thế.', 'Pour more or less, each litre is the same.')),
    more('a4', ['H₂O', '25 °C'], ['HCl', '10⁻³ M'], ['water', 0], ['strong', -3], 1, q('Nước cất và một dung dịch HCl rất loãng. Cốc nào có nhiều H⁺ hơn?', 'Pure water and a very dilute HCl solution. Which has more H⁺?'), q('Loãng vậy mà vẫn nhiều hơn nước cất mười nghìn lần.', 'Dilute as it is, it has ten thousand times more than pure water.')),
    more('a5', ['NaOH', '10⁻¹ M'], ['H₂O', '25 °C'], ['base', -1], ['water', 0], 1, q('Dung dịch NaOH và nước cất. Cốc nào có nhiều H⁺ hơn?', 'A NaOH solution and pure water. Which has more H⁺?'), q('NaOH thêm nhiều OH⁻, nên H⁺ bị ghép bớt.', 'NaOH adds plenty of OH⁻, which ties up H⁺.')),
    more('a6', ['pH 3', ''], ['pH 5', ''], ['strong', -3], ['strong', -5], 0, q('Máy đo ghi pH của hai cốc. Cốc nào có nhiều H⁺ hơn trên mỗi lít?', 'A meter gives the pH of two beakers. Which has more H⁺ per litre?'), q('Số pH nhỏ thì H⁺ nhiều. Ở đây hơn nhau trăm lần.', 'A smaller pH means more H⁺. Here, a hundred times more.'))
  ];
  var MOVES = [q('Tăng', 'Goes up'), q('Giảm', 'Goes down'), q('Không đổi', 'No change')];
  function turn(id, na, act, a, b, answer, ask, why) { return { id: id, game: 'turn', na: na, act: act, a: a, b: b, opts: MOVES, answer: answer, ask: ask, why: why }; }
  var TURNS = [
    turn('b1', ['HCl', '10⁻³ M'], 'half', ['strong', -3], ['strong', -3], 2, q('Đổ bớt nửa cốc dung dịch đi. pH của phần còn lại thế nào?', 'Pour half of the solution away. What about the pH of the rest?'), q('Bớt cả H⁺ lẫn nước, mỗi lít vẫn vậy.', 'You removed H⁺ and water alike; each litre is unchanged.')),
    turn('b2', ['HCl', '10⁻² M'], '+ H₂O', ['strong', -2], ['strong', -3], 0, q('Thêm nước cất cho dung dịch acid loãng ra mười lần. pH thế nào?', 'Add pure water until the acid is ten times more dilute. What about the pH?'), q('H⁺ thưa đi thì pH lên, và lên đúng 1 bậc.', 'H⁺ thins out and the pH climbs by exactly 1.')),
    turn('b3', ['HCl', '10⁻¹ M'], '+ NaOH', ['strong', -1], ['strong', -2], 0, q('Nhỏ từ từ một ít NaOH vào cốc acid. pH thế nào?', 'Slowly drip a little NaOH into the acid. What about the pH?'), q('OH⁻ ghép với H⁺ thành nước.', 'OH⁻ joins H⁺ to make water.')),
    turn('b4', ['NaOH', '10⁻² M'], '+ H₂O', ['base', -2], ['base', -3], 1, q('Thêm nước cất cho dung dịch NaOH loãng ra mười lần. pH thế nào?', 'Add pure water until the NaOH is ten times more dilute. What about the pH?'), q('Pha loãng luôn kéo pH về gần 7, base thì đi xuống.', 'Diluting always pulls pH towards 7; for a base that is down.')),
    turn('b5', ['H₂O', '25 °C'], '+ CO₂', ['water', 0], ['strong', -5], 1, q('Con thổi hơi thở qua ống hút vào cốc nước cất. pH thế nào?', 'You blow through a straw into pure water. What about the pH?'), q('CO₂ gặp nước tạo một acid yếu. Nước mưa sạch cũng hơi chua vì vậy.', 'CO₂ and water make a weak acid. Clean rain is slightly acidic for that reason.')),
    turn('b6', ['H₂O', '25 °C'], '+ NaCl', ['water', 0], ['water', 0], 2, q('Hoà một thìa muối ăn vào cốc nước cất. pH thế nào?', 'Dissolve a spoon of table salt in pure water. What about the pH?'), q('Na⁺ và Cl⁻ không lấy cũng không cho H⁺.', 'Na⁺ and Cl⁻ neither take nor give H⁺.'))
  ];
  var GAMES = [
    { id: 'more', task: 'c11ph-t1', name: q('Cốc nào nhiều H⁺', 'Which has more H⁺'), rule: q('Vạch màu là thang pH, từ 0 bên trái tới 14 bên phải.', 'The coloured strip is the pH scale, 0 on the left to 14 on the right.'), cases: MORES },
    { id: 'turn', task: 'c11ph-t2', name: q('pH đi đâu?', 'Where does pH go?'), rule: q('Mốc xám là lúc đầu, mốc đỏ là lúc sau, trên thang từ 0 tới 14.', 'Grey marks the start and red the end, on the scale from 0 to 14.'), cases: TURNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function beaker(x, y, w, h, c, full) { var t = y + h * (1 - (full || 0.75)); return '<rect x="' + (x + 2) + '" y="' + r1(t) + '" width="' + (w - 4) + '" height="' + r1(y + h - t - 2) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }
  var STRIP = ['#dc2626', '#ea580c', '#f97316', '#f59e0b', '#facc15', '#d9e021', '#a3d139', '#4caf50', '#2aa889', '#1f9bb3', '#2b7fc4', '#3b5fc0', '#4f46b5', '#5b2a9d', '#4a1d7a'];
  function px(v) { return r1(50 + v / 14 * 300); }
  function strip(y, h) { return STRIP.map(function (c, i) { return '<rect x="' + r1(40 + i * 21.4) + '" y="' + y + '" width="21.6" height="' + h + '" fill="' + c + '"/>'; }).join(''); }
  function mark(v, y, up, c) { var x = px(v), d = up ? 1 : -1; return '<path d="M' + x + ',' + y + ' L' + r1(x - 11) + ',' + (y - 18 * d) + ' H' + r1(x + 11) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'more') {
      s += beaker(50, 20, 100, 84, '#fecaca') + beaker(250, 20, 100, 84, '#bfdbfe') + big(100, 80, 'A', INK, 30) + big(300, 80, 'B', INK, 30);
      s += big(100, 134, c.na[0], INK, 24) + big(300, 134, c.nb[0], INK, 24) + (c.na[1] ? big(100, 164, c.na[1], INK, 22) + big(300, 164, c.nb[1], INK, 22) : '');
    } else {
      s += beaker(60, 20, 110, 84, '#fecaca', c.act === 'half' ? 0.4 : 0.75) + big(115, 134, c.na[0], INK, 24) + big(115, 164, c.na[1], INK, 22);
      s += c.act === 'half' ? go(196, 60, 262, 60, '#2563eb') + big(306, 70, '½', INK, 34) : go(262, 60, 196, 60, '#2563eb') + big(326, 70, c.act, INK, 24);
    }
    s += strip(212, 24);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '" data-h="' + ph(c.a) + ';' + ph(c.b) + '">' + mark(ph(c.a), 210, true, c.game === 'more' ? '#f87171' : '#94a3b8') + mark(ph(c.b), 238, false, c.game === 'more' ? '#60a5fa' : '#dc2626') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-ph-w', '.c11ph .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ph .wk-seg{flex-wrap:wrap}.c11ph .wk-seg button{min-height:46px;min-width:48px}.c11ph .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ph'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MORES: MORES, TURNS: TURNS, ph: ph, beaker: beaker, strip: strip, mark: mark, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-ph/ph-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
