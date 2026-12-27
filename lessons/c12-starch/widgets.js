/* Widget for c12-starch: (1) iodine colour with starch, hot starch, or no starch; (2) who can use alpha-linked, beta-linked or no glucose chains.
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
  /** iodine game: colour with iodine: starch and cold = blue, starch but hot = fades, none = iodine's own yellow-brown. eat game: who can digest it. */
  function tint(c) { return !c.starch ? 2 : c.hot ? 1 : 0; }
  function eater(c) { return c.link === 'alpha' ? 0 : c.link === 'beta' ? 1 : 2; }
  function found(c) { return c.game === 'iodine' ? tint(c) : eater(c); }
  var TINT = [q('Hiện xanh tím', 'Turns blue-black'), q('Xanh rồi mất màu', 'The blue fades'), q('Vẫn vàng nâu', 'Stays yellow-brown')];
  function drip(id, starch, hot, v, e, answer, why) { return { id: id, game: 'iodine', starch: starch, hot: hot, opts: TINT, answer: answer, ask: q(v + ' Thấy gì?', e + ' What do you see?'), why: why }; }
  var DRIPS = [
    drip('a1', true, false, 'Nhỏ iodine lên lát khoai tây.', 'Drip iodine on a slice of potato.', 0, q('Khoai tây chứa đầy hạt tinh bột.', 'Potato is packed with starch grains.')),
    drip('a2', false, false, 'Nhỏ iodine lên bông gòn.', 'Drip iodine on cotton wool.', 2, q('Bông là cellulose, mạch thẳng, không có lòng xoắn.', 'Cotton is cellulose: straight chains with no coil.')),
    drip('a3', false, false, 'Nhỏ iodine vào nước đường.', 'Drip iodine into sugar water.', 2, q('Đường không có mạch dài để giữ iodine.', 'Sugar has no long chain to hold iodine.')),
    drip('a4', true, true, 'Hồ tinh bột đã xanh tím, đem đun nóng.', 'Starch paste already blue-black is heated.', 1, q('Nóng thì vòng xoắn duỗi ra, iodine thoát mất.', 'Heat loosens the coil and the iodine slips out.')),
    drip('a5', true, true, 'Nước cơm nhỏ iodine rồi đặt lên bếp.', 'Rice water with iodine is put on the stove.', 1, q('Để nguội lại, màu xanh có thể trở về.', 'On cooling, the blue can come back.')),
    drip('a6', true, false, 'Nhỏ iodine lên lát chuối xanh.', 'Drip iodine on a slice of green banana.', 0, q('Chuối xanh nhiều tinh bột, chín thì hoá đường.', 'Green banana is starchy; ripening turns it to sugar.'))
  ];
  var EATER = [q('Người và bò', 'People and cows'), q('Chỉ bò', 'Cows alone'), q('Không loài nào ở đây', 'Neither of them')];
  function feed(id, link, v, e, answer, why) { return { id: id, game: 'eat', link: link, opts: EATER, answer: answer, ask: q(v + ': ai lấy được nhiều năng lượng từ nó?', e + ': who gets plenty of energy from it?'), why: why }; }
  var FEEDS = [
    feed('b1', 'none', 'Túi nylon', 'A plastic bag', 2, q('Nylon không phải carbohydrate. Bò nuốt phải có thể chết.', 'Plastic is no carbohydrate. A cow that swallows it may die.')),
    feed('b2', 'alpha', 'Hạt ngô', 'Corn kernels', 0, q('Ngô nhiều tinh bột, cả hai đều cắt được.', 'Corn is starchy, and both can cut it.')),
    feed('b3', 'alpha', 'Củ khoai lang', 'Sweet potato', 0, q('Khoai lang cũng là kho tinh bột.', 'Sweet potato is a store of starch as well.')),
    feed('b4', 'beta', 'Rơm khô', 'Dry straw', 1, q('Vi khuẩn trong dạ cỏ cắt cellulose giúp bò.', 'Germs in the rumen cut cellulose for the cow.')),
    feed('b5', 'beta', 'Cỏ voi', 'Elephant grass', 1, q('Người ăn cỏ vẫn đói vì thiếu enzyme.', 'People eating grass stay hungry for lack of the enzyme.')),
    feed('b6', 'none', 'Hòn sỏi', 'A pebble', 2, q('Sỏi là khoáng vật, không có năng lượng để lấy.', 'A pebble is mineral, with no energy to give.'))
  ];
  var GAMES = [
    { id: 'iodine', task: 'c12sc-t1', name: q('Nhỏ iodine', 'Drip iodine'), rule: q('Iodine chui vào lòng vòng xoắn của tinh bột thì hiện màu.', 'Iodine slips inside the coil of starch and shows a colour.'), cases: DRIPS },
    { id: 'eat', task: 'c12sc-t2', name: q('Ai ăn được', 'Who can eat it'), rule: q('Người có enzyme cắt tinh bột, không có enzyme cắt cellulose.', 'People have an enzyme for starch, and none for cellulose.'), cases: FEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'iodine') {
      s += '<rect x="90" y="150" width="220" height="70" rx="26" fill="' + (done ? ['#312e81', '#e0e7ff', '#fde68a'][n] : '#fff') + '" stroke="' + INK + '" stroke-width="4"/><rect x="184" y="22" width="32" height="60" rx="8" fill="#92400e" stroke="' + INK + '" stroke-width="3"/>' + path('M200,82 V104', INK, 5) + '<circle cx="200" cy="124" r="9" fill="#b45309"/>';
      return done ? s + '<g class="found" data-n="' + n + '">' + (n === 1 ? path('M130,250 Q140,236 150,250 M190,250 Q200,236 210,250 M250,250 Q260,236 270,250', '#dc2626', 6) : '') + '</g>' : s + big(200, 202, '?', RED, 48);
    }
    for (i = 0; i < 6; i += 1) s += '<circle cx="' + (75 + i * 50) + '" cy="' + (c.link === 'alpha' ? [80, 60, 60, 80, 100, 100][i] : 70) + '" r="19" fill="' + (c.link === 'none' ? '#94a3b8' : c.link === 'alpha' ? '#fde68a' : i % 2 ? '#86efac' : '#bbf7d0') + '" stroke="' + INK + '" stroke-width="3"/>';
    if (!done) return s + big(200, 214, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    s += '<circle cx="120" cy="164" r="16" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M120,180 V214 M100,194 H140 M120,214 L106,240 M120,214 L134,240', INK, 5);
    s += '<rect x="236" y="172" width="76" height="40" rx="14" fill="#a16207" stroke="' + INK + '" stroke-width="3"/><circle cx="324" cy="168" r="15" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + path('M250,212 V240 M298,212 V240', INK, 6);
    s += n === 0 ? path('M60,196 L72,208 L92,180', '#16a34a', 8) : path('M62,180 L90,208 M90,180 L62,208', RED, 8);
    s += n < 2 ? path('M192,196 L204,208 L224,180', '#16a34a', 8) : path('M194,180 L222,208 M222,180 L194,208', RED, 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-starch-w', '.c12sc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12sc .wk-seg{flex-wrap:wrap}.c12sc .wk-seg button{min-height:46px;min-width:48px}.c12sc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12sc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DRIPS: DRIPS, FEEDS: FEEDS, tint: tint, eater: eater, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-starch/chain-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
