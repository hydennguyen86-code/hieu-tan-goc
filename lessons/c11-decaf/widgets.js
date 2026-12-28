/* Widget for c11-decaf: (1) what a treatment does to the beans; (2) how much caffeine is in a drink.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'bean' ? c.k : c.w; }
  var ENDS = [q('Bớt caffeine, vị còn', 'Less caffeine, taste stays'), q('Hạt vẫn y như cũ', 'The beans are unchanged'), q('Vị cũng mất theo', 'Taste is lost as well')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'bean', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var BEANS = [
    g1('a1', 0, 0, 'Cho CO₂ nén rất mạnh chảy qua hạt xanh ẩm', 'Running highly compressed CO₂ through damp green beans', q('CO₂ nén kéo caffeine mà ít đụng tới chất tạo vị.', 'Compressed CO₂ takes caffeine and barely touches flavour.')),
    g1('a2', 2, 2, 'Ngâm hạt đã rang vào nước nóng rồi đổ nước đi', 'Soaking roasted beans in hot water, then dumping the water', q('Đó là pha cà phê rồi đổ bỏ ly cà phê.', 'That is brewing coffee and pouring it away.')),
    g1('a3', 2, 2, 'Ngâm hạt xanh trong nước nóng thật lâu, đổ hết nước', 'Soaking green beans in hot water for ages, dumping it all', q('Nước nóng kéo ra đủ thứ, không chừa chất tạo vị.', 'Hot water takes out all sorts, flavour included.')),
    g1('a4', 1, 1, 'Đổi bao vải đựng hạt sang bao giấy', 'Moving the beans from a cloth sack to a paper one', q('Cái bao không hoà tan được gì.', 'A sack dissolves nothing.')),
    g1('a5', 1, 1, 'Dán chữ “decaf” lên bịch cà phê thường', 'Sticking “decaf” on a bag of ordinary coffee', q('Chữ trên nhãn không đổi được chất bên trong.', 'Words on a label do not change what is inside.')),
    g1('a6', 0, 0, 'Hấp hạt xanh, rửa nhiều lần bằng ethyl acetate', 'Steaming green beans, then rinsing often with ethyl acetate', q('Dung môi này hoà tan caffeine khá tốt.', 'This solvent dissolves caffeine rather well.'))
  ];
  var MEANS = [q('Không có', 'None'), q('Có chút ít', 'A little'), q('Có nhiều', 'A lot')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'drink', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var DRINKS = [
    g2('b1', 2, 2, 'Ly cà phê phin đậm', 'A strong drip coffee', q('Bột nhiều, nước nóng, nhỏ giọt lâu.', 'Plenty of grounds, hot water, a slow drip.')),
    g2('b2', 0, 0, 'Ly nước lọc', 'A glass of water', q('Nước không có caffeine.', 'Water holds no caffeine.')),
    g2('b3', 0, 0, 'Ly sữa tươi không pha gì', 'Plain fresh milk', q('Bò không làm ra caffeine.', 'Cows do not make caffeine.')),
    g2('b4', 1, 1, 'Ly ca cao nóng', 'A mug of hot cocoa', q('Hạt ca cao có một ít caffeine.', 'Cocoa beans carry a little caffeine.')),
    g2('b5', 1, 1, 'Thanh sô-cô-la sữa nhỏ', 'A small milk chocolate bar', q('Có ca cao thì có một ít.', 'Where there is cocoa there is a bit.')),
    g2('b6', 2, 2, 'Lon nước tăng lực cỡ lớn', 'A big can of energy drink', q('Có lon chứa nhiều hơn cả ly cà phê.', 'Some cans hold more than a cup of coffee.'))
  ];
  var GAMES = [
    { id: 'bean', task: 'c11dc-t1', name: q('Làm gì với hạt', 'What to do with beans'), rule: q('Làm vậy thì hạt cà phê ra sao?', 'What happens to the coffee beans?'), cases: BEANS },
    { id: 'drink', task: 'c11dc-t2', name: q('Đoán caffeine', 'Guess the caffeine'), rule: q('Món này có caffeine không?', 'Is there caffeine in this?'), cases: DRINKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'bean') {
      s += '<ellipse cx="200" cy="112" rx="84" ry="54" fill="' + ['#86efac', '#cbd5e1', '#a16207'][n] + '" stroke="' + INK + '" stroke-width="7"/>' + path('M122,118 Q170,84 200,112 Q230,140 278,106', INK, 7);
      if (n === 0) return s + path('M168,214 L190,236 L236,192', GREEN, 14) + '</g>';
      if (n === 1) return s + path('M172,214 H228', '#64748b', 14) + '</g>';
      return s + path('M176,190 L226,240 M226,190 L176,240', RED, 14) + '</g>';
    }
    s += path('M120,70 L138,232 H262 L280,70', INK, 9);
    if (n === 0) return s + '</g>';
    if (n === 1) return s + '<circle cx="200" cy="196" r="14" fill="#f97316" stroke="' + INK + '" stroke-width="5"/></g>';
    [[170, 204], [208, 208], [236, 184], [190, 166], [160, 150], [224, 142], [188, 122], [242, 106]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="14" fill="#f97316" stroke="' + INK + '" stroke-width="5"/>'; });
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-decaf-w', '.c11dc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11dc .wk-seg{flex-wrap:wrap}.c11dc .wk-seg button{min-height:46px;min-width:48px}.c11dc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11dc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BEANS: BEANS, DRINKS: DRINKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-decaf/bean-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
