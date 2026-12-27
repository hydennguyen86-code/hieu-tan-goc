/* Widget for c12-protein: (1) enzyme cuts, heat or acid unfolds, or no change; (2) enzyme speed at cold, warm or boiling temperature.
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
  /** fate game: an enzyme cuts the chain, heat or acid only unfolds it, otherwise nothing changes. speed game: warm and suited = fast, cold = slow, boiled = ruined. */
  function fate(c) { return c.how === 'enzyme' ? 0 : c.how === 'harsh' ? 1 : 2; }
  function speed(c) { return c.temp > 80 ? 2 : c.temp < 15 ? 1 : 0; }
  function found(c) { return c.game === 'fate' ? fate(c) : speed(c); }
  var FATE = [q('Mạch bị cắt ngắn', 'The chain is cut'), q('Mạch chỉ duỗi ra', 'It just unfolds'), q('Không đổi gì', 'No change')];
  function f(id, how, v, e, answer, why) { return { id: id, game: 'fate', how: how, opts: FATE, answer: answer, ask: q(v + ' Mạch protein ra sao?', e + ' What happens to the protein chain?'), why: why }; }
  var FATES = [
    f('a1', 'enzyme', 'Cá ủ muối nhiều tháng.', 'Fish salted for many months.', 0, q('Enzyme trong ruột cá cắt dần thành amino acid.', 'Enzymes from the fish gut slowly cut it into amino acids.')),
    f('a2', 'none', 'Trứng sống cất trong tủ lạnh.', 'A raw egg kept in the fridge.', 2, q('Lạnh nhẹ không làm mạch bung ra.', 'Mild cold does not unfold the chain.')),
    f('a3', 'none', 'Lòng trắng trứng hoà vào nước nguội.', 'Egg white stirred into cool water.', 2, q('Nó chỉ tan ra, vẫn cuộn như cũ.', 'It just spreads out, still folded.')),
    f('a4', 'harsh', 'Quả trứng đem luộc.', 'An egg is boiled.', 1, q('Nóng làm mạch duỗi ra rồi rối vào nhau.', 'Heat unfolds the chains, which then tangle.')),
    f('a5', 'harsh', 'Vắt chanh vào ly sữa.', 'Lemon squeezed into milk.', 1, q('Acid làm protein sữa vón lại.', 'Acid makes milk protein clump.')),
    f('a6', 'enzyme', 'Thịt dai ướp với đu đủ xanh.', 'Tough meat marinated with green papaya.', 0, q('Nhựa đu đủ có enzyme papain cắt protein.', 'Papaya sap has papain, an enzyme that cuts protein.'))
  ];
  var SPEED = [q('Làm việc mạnh', 'Works fast'), q('Làm việc chậm', 'Works slowly'), q('Hỏng hẳn', 'Ruined for good')];
  function sp(id, temp, v, e, answer, why) { return { id: id, game: 'speed', temp: temp, opts: SPEED, answer: answer, ask: q(v + ' Enzyme thế nào?', e + ' How is the enzyme?'), why: why }; }
  var SPEEDS = [
    sp('b1', 100, 'Nước bọt đem đun sôi.', 'Saliva is boiled.', 2, q('Nóng quá, enzyme bung ra và không cuộn lại được.', 'In great heat it unfolds and cannot fold back.')),
    sp('b2', 37, 'Nước bọt trong miệng con.', 'Saliva in your mouth.', 0, q('Khoảng 37 °C là vừa ý enzyme của người.', 'About 37 °C suits human enzymes.')),
    sp('b3', 37, 'Pepsin trong dạ dày.', 'Pepsin in the stomach.', 0, q('Pepsin hợp với chỗ chua và ấm.', 'Pepsin likes a sour, warm place.')),
    sp('b4', 4, 'Miếng thịt trong ngăn mát.', 'Meat in the fridge.', 1, q('Lạnh làm enzyme chậm lại, không phá nó.', 'Cold slows enzymes and does not wreck them.')),
    sp('b5', 4, 'Hũ sữa chua đã cất vào tủ lạnh.', 'Yoghurt moved to the fridge.', 1, q('Vì vậy sữa chua vẫn chua thêm từ từ.', 'That is why it still turns sourer, slowly.')),
    sp('b6', 95, 'Bột giặt sinh học pha nước gần sôi.', 'Bio washing powder in near-boiling water.', 2, q('Nước quá nóng làm hỏng enzyme trong bột giặt.', 'Water that hot ruins the enzymes in the powder.'))
  ];
  var GAMES = [
    { id: 'fate', task: 'c12pr-t1', name: q('Cắt hay duỗi', 'Cut or unfold'), rule: q('Enzyme cắt mạch; nóng và acid chỉ làm mạch bung ra.', 'Enzymes cut the chain; heat and acid just unfold it.'), cases: FATES },
    { id: 'speed', task: 'c12pr-t2', name: q('Enzyme mệt hay khoẻ', 'Fast or slow enzyme'), rule: q('Lạnh thì chậm, ấm vừa thì nhanh, sôi thì hỏng.', 'Cold is slow, gently warm is fast, boiling ruins it.'), cases: SPEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function coil(y) { return path('M150,' + y + ' C150,' + (y - 50) + ' 250,' + (y - 50) + ' 250,' + y + ' C250,' + (y + 46) + ' 170,' + (y + 46) + ' 170,' + y + ' C170,' + (y - 26) + ' 230,' + (y - 26) + ' 230,' + y + ' C230,' + (y + 20) + ' 194,' + (y + 20) + ' 194,' + (y - 2), '#7c3aed', 9); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), h;
    if (c.game === 'fate') {
      s += coil(70);
      if (!done) return s + big(200, 222, '?', RED, 54);
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M70,196 H110 M140,214 H180 M206,192 H246 M276,212 H316', '#7c3aed', 11) : n === 1 ? path('M60,204 Q95,170 130,204 Q165,238 200,204 Q235,170 270,204 Q305,238 340,204', '#7c3aed', 9) : coil(204)) + '</g>';
    }
    h = Math.round(c.temp * 1.5);
    s += '<rect x="86" y="30" width="32" height="184" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle cx="102" cy="222" r="26" fill="#dc2626" stroke="' + INK + '" stroke-width="4"/><rect x="95" y="' + (204 - h) + '" width="14" height="' + (h + 10) + '" fill="#dc2626"/>';
    if (!done) return s + big(270, 160, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? path('M240,110 L300,170 M300,110 L240,170', RED, 12) : [0, 1, 2].map(function (i) { return '<rect x="' + (210 + i * 44) + '" y="' + (170 - i * 34) + '" width="32" height="' + (40 + i * 34) + '" fill="' + (n === 0 || i === 0 ? '#16a34a' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('')) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-protein-w', '.c12pr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12pr .wk-seg{flex-wrap:wrap}.c12pr .wk-seg button{min-height:46px;min-width:48px}.c12pr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12pr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FATES: FATES, SPEEDS: SPEEDS, fate: fate, speed: speed, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-protein/fold-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
