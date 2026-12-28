/* Widget for c11-flush: (1) which functional group; (2) true, false or not enough to tell.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** group game: g = 0 alcohol, 1 aldehyde, 2 carboxylic acid. truth game: v = 1 true, 0 false, -1 cannot tell from what is given. */
  function found(c) { return c.game === 'group' ? c.g : (c.v === 1 ? 0 : c.v === 0 ? 1 : 2); }
  var GROUP = [q('Alcohol, nhóm –OH', 'An alcohol, –OH'), q('Aldehyde, nhóm –CHO', 'An aldehyde, –CHO'), q('Acid, nhóm –COOH', 'An acid, –COOH')];
  function g1(id, g, answer, vi, e, why) { return { id: id, game: 'group', g: g, opts: GROUP, answer: answer, ask: q(vi, e), why: why }; }
  var GROUPS = [
    g1('a1', 0, 0, 'CH₃CH₂OH, có trong bia và rượu', 'CH₃CH₂OH, found in beer and spirits', q('Đây là ethanol, thứ làm người ta say.', 'This is ethanol, the one that makes people drunk.')),
    g1('a2', 2, 2, 'CH₃COOH, có trong giấm', 'CH₃COOH, found in vinegar', q('Vị chua của giấm là từ nó.', 'It gives vinegar its sour taste.')),
    g1('a3', 2, 2, 'HCOOH, có trong nọc kiến', 'HCOOH, found in ant venom', q('Formic acid, tên lấy từ chữ Latin chỉ con kiến.', 'Formic acid, named after the Latin word for ant.')),
    g1('a4', 1, 1, 'CH₃CHO, mùi hắc như trái cây ủng', 'CH₃CHO, a sharp smell of bruised fruit', q('Đây là ethanal, còn gọi là acetaldehyde.', 'This is ethanal, also called acetaldehyde.')),
    g1('a5', 1, 1, 'HCHO, dùng ngâm mẫu vật', 'HCHO, used to preserve specimens', q('Formaldehyde: rất độc, không bao giờ cho vào thức ăn.', 'Formaldehyde: very toxic, never for food.')),
    g1('a6', 0, 0, 'CH₃OH, cồn công nghiệp gây mù mắt', 'CH₃OH, industrial spirit that can blind', q('Methanol nhìn y như ethanol. Nếm không phân biệt được.', 'Methanol looks just like ethanol. Taste cannot tell them apart.'))
  ];
  var TRUTH = [q('Có thật', 'True'), q('Sai', 'False'), q('Chưa thể biết', 'Cannot tell')];
  function g2(id, v, answer, vi, e, why) { return { id: id, game: 'truth', v: v, opts: TRUTH, answer: answer, ask: q(vi, e), why: why }; }
  var CLAIMS = [
    g2('b1', -1, 2, 'Mặt chú không đỏ, vậy máu chú hết cồn rồi', 'His face is not red, so his blood holds no alcohol', q('Mặt không cho biết con số. Phải đo mới biết.', 'A face gives no number. It has to be measured.')),
    g2('b2', 1, 0, 'Uống rượu bia làm phản xạ chậm đi', 'Drinking slows your reactions', q('Người uống lại hay tưởng mình vẫn nhanh.', 'Yet drinkers often feel as quick as ever.')),
    g2('b3', 1, 0, 'Bia và rượu mạnh chứa cùng một loại ethanol', 'Beer and spirits hold the very same ethanol', q('Khác nhau ở độ đặc, không khác ở chất.', 'They differ in strength, not in substance.')),
    g2('b4', 0, 1, 'Ly cà phê đặc giúp gan làm việc nhanh hơn', 'Strong coffee makes the liver work faster', q('Người ấy tỉnh ngủ hơn, mà cồn trong máu vẫn vậy.', 'The person is more awake, with just as much alcohol in the blood.')),
    g2('b5', 0, 1, 'Tắm nước lạnh là hết cồn', 'A cold shower clears the alcohol', q('Đang say mà tắm lạnh còn dễ té, dễ nhiễm lạnh.', 'When drunk, a cold shower adds the risk of falls and chill.')),
    g2('b6', -1, 2, 'Ly nước trong suốt trên bàn là nước lọc', 'The clear drink on the table is plain water', q('Nước lọc, rượu trắng, methanol đều trong suốt.', 'Water, clear spirits and methanol are all colourless.'))
  ];
  var GAMES = [
    { id: 'group', task: 'c11br-t1', name: q('Nhóm nào đây', 'Which group'), rule: q('Nhìn công thức. Chất này thuộc loại nào?', 'Look at the formula. Which family is it?'), cases: GROUPS },
    { id: 'truth', task: 'c11br-t2', name: q('Nghe vậy có đúng', 'Is that so'), rule: q('Câu này thế nào?', 'What about this claim?'), cases: CLAIMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'group') {
      s += path('M50,170 L120,120 L190,170', INK, 10) + '<circle cx="120" cy="120" r="20" fill="#475569" stroke="' + INK + '" stroke-width="6"/><circle cx="190" cy="170" r="20" fill="#475569" stroke="' + INK + '" stroke-width="6"/>';
      if (n === 0) s += path('M206,158 L250,128', INK, 10) + '<circle cx="268" cy="116" r="23" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>' + path('M286,124 L314,138', INK, 9) + '<circle cx="328" cy="144" r="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
      if (n > 0) s += path('M208,154 L254,122 M216,166 L262,134', INK, 8) + '<circle cx="276" cy="112" r="23" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>' + path('M190,190 V216', INK, 10);
      if (n === 1) s += '<circle cx="190" cy="230" r="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
      if (n === 2) s += '<circle cx="190" cy="230" r="23" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>' + path('M213,230 H240', INK, 9) + '<circle cx="254" cy="230" r="14" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
      return s + '</g>';
    }
    s += n === 0 ? path('M110,146 L174,208 L292,72', GREEN, 26) : n === 1 ? path('M124,66 L276,214 M276,66 L124,214', RED, 26) : '<circle cx="180" cy="116" r="62" fill="#e0f2fe" stroke="' + INK + '" stroke-width="11"/>' + path('M228,162 L296,230', INK, 20);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-flush-w', '.c11br .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11br .wk-seg{flex-wrap:wrap}.c11br .wk-seg button{min-height:46px;min-width:48px}.c11br .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11br'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GROUPS: GROUPS, CLAIMS: CLAIMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-flush/liver-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
