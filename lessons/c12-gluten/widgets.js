/* Widget for c12-gluten: (1) does the dough have a gluten net; (2) what someone with coeliac disease can eat.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** net game: p = gluten proteins in the flour (0 none), k = how freely the net can form (1 = well kneaded, 0 = hindered). safe game: g = 0 no gluten, 1 = may hide some, 2 = made of wheat. */
  function found(c) { return c.game === 'net' ? (c.p === 0 ? 2 : c.k ? 0 : 1) : c.g; }
  var NET = [q('Lưới dai', 'A tough net'), q('Lưới yếu', 'A weak net'), q('Không có lưới', 'No net')];
  function g1(id, p, k, answer, vi, e, why) { return { id: id, game: 'net', p: p, k: k, opts: NET, answer: answer, ask: q(vi, e), why: why }; }
  var NETS = [
    g1('a1', 1, 1, 0, 'Bột bánh mì nhào thật kĩ', 'Bread dough, well kneaded', q('Protein nối nhau dày đặc.', 'The proteins link up densely.')),
    g1('a2', 0, 1, 2, 'Bột gạo nhào kĩ', 'Rice flour, well kneaded', q('Protein của gạo không nối thành lưới.', 'Rice proteins do not link into a net.')),
    g1('a3', 0, 1, 2, 'Bột năng nhào với nước nóng', 'Tapioca starch kneaded with hot water', q('Nó dẻo nhờ tinh bột nở, không nhờ lưới protein.', 'It is chewy from swollen starch, not from a protein net.')),
    g1('a4', 1, 0, 1, 'Bột bánh bông lan trộn thật nhẹ tay', 'Sponge cake batter, folded very gently', q('Có protein, nhưng chưa kịp nối nhiều.', 'The proteins are there but have linked little.')),
    g1('a5', 1, 0, 1, 'Bột bánh quy trộn nhiều bơ', 'Biscuit dough rich in butter', q('Bơ bọc quanh bột, nước khó tới protein.', 'Butter coats the flour and keeps water from the proteins.')),
    g1('a6', 1, 1, 0, 'Bột mì kéo sợi, gập rồi kéo nhiều lần', 'Wheat noodle dough, folded and pulled many times', q('Lưới dai mới kéo được thành sợi mảnh.', 'Just a tough net can be pulled into fine strands.'))
  ];
  var SAFE = [q('Ăn được', 'Can eat'), q('Phải đọc nhãn', 'Must read the label'), q('Phải tránh', 'Must avoid')];
  function g2(id, g, answer, vi, e, why) { return { id: id, game: 'safe', g: g, opts: SAFE, answer: answer, ask: q(vi, e), why: why }; }
  var SAFES = [
    g2('b1', 2, 2, 'Ổ bánh mì', 'A loaf of bread', q('Làm từ bột mì.', 'It is made from wheat flour.')),
    g2('b2', 0, 0, 'Cơm trắng', 'Plain rice', q('Gạo, kể cả gạo nếp, đều không có gluten.', 'Rice has no gluten, and that includes sticky rice.')),
    g2('b3', 0, 0, 'Trái xoài tươi', 'A fresh mango', q('Trái cây tươi không có gluten.', 'Fresh fruit has no gluten.')),
    g2('b4', 1, 1, 'Nước tương', 'Soy sauce', q('Nhiều loại ủ chung đậu nành với lúa mì.', 'Many are brewed from soya beans and wheat.')),
    g2('b5', 1, 1, 'Cây xúc xích', 'A sausage', q('Có loại độn thêm bột mì.', 'Some have wheat flour added.')),
    g2('b6', 2, 2, 'Gói mì ăn liền', 'A packet of instant noodles', q('Phần lớn sợi mì làm từ bột mì.', 'Most are made from wheat flour.'))
  ];
  var GAMES = [
    { id: 'net', task: 'c12gn-t1', name: q('Bột này có lưới không', 'Does this dough have a net'), rule: q('Cục bột này có lưới gluten không?', 'Does this dough have a gluten net?'), cases: NETS },
    { id: 'safe', task: 'c12gn-t2', name: q('Người bệnh celiac ăn gì', 'Eating with coeliac disease'), rule: q('Người bị bệnh celiac ăn món này được không?', 'Can someone with coeliac disease eat this?'), cases: SAFES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'net') {
      s += '<rect x="60" y="47" width="280" height="180" rx="40" fill="#fde68a"/>';
      if (n === 2) { for (i = 0; i < 10; i++) s += '<circle cx="' + (100 + (i % 5) * 50) + '" cy="' + (i < 5 ? 110 : 166) + '" r="9" fill="#fff"/>'; return s + '</g>'; }
      for (i = 0; i < (n === 0 ? 6 : 2); i++) s += path('M' + (90 + i * (n === 0 ? 38 : 150)) + ',72 L' + (120 + i * (n === 0 ? 38 : 100)) + ',202', ORANGE, n === 0 ? 8 : 4) + (n === 0 && i < 4 ? path('M84,' + (86 + i * 34) + ' H316', ORANGE, 8) : '');
      return s + '</g>';
    }
    for (i = 0; i < 3; i++) s += '<circle cx="' + (90 + i * 110) + '" cy="137" r="42" fill="' + (i === n ? [GREEN, ORANGE, RED][n] : '#cbd5e1') + '"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-gluten-w', '.c12gn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12gn .wk-seg{flex-wrap:wrap}.c12gn .wk-seg button{min-height:46px;min-width:48px}.c12gn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12gn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, NETS: NETS, SAFES: SAFES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-gluten/net', mount);
})(typeof window !== 'undefined' ? window : globalThis);
