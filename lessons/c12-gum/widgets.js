/* Widget for c12-gum: (1) what happens when chewed; (2) polymer or not.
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
  /** mouth game: k = 0 dissolves, 1 chewy but does not dissolve, 2 hard and does not dissolve. chain game: w = 0 man-made polymer, 1 natural polymer, 2 not a polymer. */
  function found(c) { return c.game === 'mouth' ? c.k : c.w; }
  var WAYS = [q('Tan hết', 'Dissolves away'), q('Dai, không tan', 'Chewy, does not dissolve'), q('Cứng, không tan', 'Hard, does not dissolve')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'mouth', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var MOUTHS = [
    g1('a1', 0, 0, 'Viên đường phèn', 'A lump of rock sugar', q('Phân tử đường nhỏ, nước bọt kéo đi từng cái.', 'Sugar molecules are small; saliva carries them off.')),
    g1('a2', 2, 2, 'Hạt chanh lỡ cắn phải', 'A lime pip bitten by mistake', q('Vỏ hạt cứng, nước không làm nó rã.', 'The seed coat is hard and water does not break it up.')),
    g1('a3', 2, 2, 'Que gỗ của cây kem', 'The wooden stick of an ice lolly', q('Gỗ là cellulose và lignin, không tan trong nước.', 'Wood is cellulose and lignin, which water does not dissolve.')),
    g1('a4', 1, 1, 'Miếng khô mực', 'A strip of dried squid', q('Sợi protein dai, nhai mỏi răng vẫn còn.', 'Tough protein fibres outlast your jaw.')),
    g1('a5', 1, 1, 'Miếng mì căn', 'A piece of wheat gluten', q('Lưới protein của bột mì co dãn được.', 'The protein net of wheat can stretch.')),
    g1('a6', 0, 0, 'Cây kẹo mút', 'A lollipop', q('Nó gần như toàn là đường.', 'It is nearly all sugar.'))
  ];
  var MEANS = [q('Polymer do người làm', 'A man-made polymer'), q('Polymer có trong tự nhiên', 'A polymer from nature'), q('Không phải polymer', 'Not a polymer')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'chain', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CHAINS = [
    g2('b1', 2, 2, 'Đường cát', 'Table sugar', q('Mỗi phân tử chỉ có hai vòng nhỏ.', 'Each molecule is just two small rings.')),
    g2('b2', 0, 0, 'Nhựa làm chai nước', 'The plastic of a water bottle', q('PET được tổng hợp trong nhà máy.', 'PET is made in a factory.')),
    g2('b3', 0, 0, 'Ni lông làm dây cước câu cá', 'Nylon fishing line', q('Ni lông là polyamide tổng hợp.', 'Nylon is a synthetic polyamide.')),
    g2('b4', 1, 1, 'Mủ cây cao su', 'Latex from a rubber tree', q('Trong mủ có polyisoprene do cây làm ra.', 'It holds polyisoprene made by the tree.')),
    g2('b5', 1, 1, 'Tinh bột trong hạt cơm', 'Starch in a grain of rice', q('Hàng nghìn gốc glucose nối nhau.', 'Thousands of glucose units joined up.')),
    g2('b6', 2, 2, 'Menthol cho vị the mát', 'Menthol, the cool taste', q('Phân tử nhỏ, dễ bay hơi nên mũi ngửi được.', 'A small molecule that evaporates, so you can smell it.'))
  ];
  var GAMES = [
    { id: 'mouth', task: 'c12kc-t1', name: q('Nhai thì sao', 'What if you chew it'), rule: q('Trong miệng, thứ này sẽ ra sao?', 'What happens to it in the mouth?'), cases: MOUTHS },
    { id: 'chain', task: 'c12kc-t2', name: q('Mạch dài hay không', 'A long chain or not'), rule: q('Chất này thuộc loại nào?', 'Which kind of substance is it?'), cases: CHAINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bead(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf2f8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'mouth') {
      if (n === 0) return s + bead(90, 90, '#ffffff') + bead(160, 170, '#ffffff') + bead(220, 80, '#ffffff') + bead(280, 180, '#ffffff') + bead(326, 104, '#ffffff') + path('M60,232 Q95,212 130,232 Q165,252 200,232 Q235,212 270,232 Q305,252 340,232', BLUE, 8) + '</g>';
      if (n === 1) return s + '<path d="M74,104 Q120,92 146,128 Q200,152 254,128 Q280,92 326,104 Q346,140 326,176 Q280,186 254,154 Q200,140 146,154 Q120,186 74,176 Q54,140 74,104 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + '<path d="M130,190 L112,120 L170,72 L262,84 L290,150 L244,202 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/></g>';
    }
    if (n === 2) return s + bead(178, 137, '#fde047') + bead(222, 137, '#fde047') + '</g>';
    for (i = 0; i < 9; i++) s += bead(60 + i * 35, i % 2 ? 116 : 158, n === 0 ? '#93c5fd' : '#86efac');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-gum-w', '.c12kc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12kc .wk-seg{flex-wrap:wrap}.c12kc .wk-seg button{min-height:46px;min-width:48px}.c12kc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12kc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MOUTHS: MOUTHS, CHAINS: CHAINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-gum/chew-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
