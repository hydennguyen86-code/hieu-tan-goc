/* Widget for c12-corrosion: (1) iron touching another metal, wet or dry: which wears; (2) best way to guard an object.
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
  /** pair game: no liquid = nothing happens, partner lower than iron = iron is spared, partner higher = iron wears. guard game: always under water or soil = sacrificial metal, touches food or skin = stainless, otherwise cover it. */
  var E0 = { Mg: -236, Zn: -76, Fe: -44, Sn: -14, Cu: 34 };
  function pair(c) { return !c.wet ? 2 : E0[c.metal] < E0.Fe ? 1 : 0; }
  function guard(c) { return c.place === 'buried' ? 1 : c.place === 'food' ? 2 : 0; }
  function found(c) { return c.game === 'pair' ? pair(c) : guard(c); }
  var PAIR = [q('Sắt mòn trước', 'Iron wears first'), q('Kim loại kia mòn trước', 'The other metal wears first'), q('Gần như không mòn', 'Hardly any wear')];
  function m(id, metal, wet, v, e, answer, why) { return { id: id, game: 'pair', metal: metal, wet: wet, opts: PAIR, answer: answer, ask: q('Sắt chạm ' + v + '. Cái nào mòn?', 'Iron touches ' + e + '. Which one wears?'), why: why }; }
  var PAIRS = [
    m('a1', 'Cu', true, 'đồng, ngâm nước biển', 'copper in sea water', 0, q('Sắt có thế thấp hơn đồng nên nhường electron.', 'Iron is lower than copper, so it gives the electrons.')),
    m('a2', 'Cu', false, 'đồng, ngâm trong dầu máy', 'copper in machine oil', 2, q('Dầu không có ion chạy qua lại nên không thành pin.', 'Oil has no moving ions, so no cell forms.')),
    m('a3', 'Sn', false, 'thiếc, để trong hộp kín thật khô', 'tin in a sealed, very dry box', 2, q('Không có nước thì ion không đi đâu được.', 'With no water, ions have nowhere to go.')),
    m('a4', 'Zn', true, 'kẽm, ngâm nước biển', 'zinc in sea water', 1, q('Kẽm thấp hơn sắt nên nhường electron thay.', 'Zinc is lower than iron, so it gives electrons instead.')),
    m('a5', 'Mg', true, 'magnesium, chôn trong đất ẩm', 'magnesium in damp soil', 1, q('Magnesium thấp hơn sắt rất nhiều.', 'Magnesium is far lower than iron.')),
    m('a6', 'Sn', true, 'thiếc ở vỏ hộp bị xước, dính nước', 'tin on a scratched wet can', 0, q('Thiếc cao hơn sắt, xước rồi thì sắt gỉ rất nhanh.', 'Tin is higher than iron, so once scratched the iron rusts fast.'))
  ];
  var GUARD = [q('Phủ kín bằng sơn hoặc dầu', 'Cover it with paint or oil'), q('Gắn thêm kim loại mòn thay', 'Attach a metal to wear instead'), q('Làm hẳn bằng thép không gỉ', 'Make it of stainless steel')];
  function g(id, place, v, e, answer, why) { return { id: id, game: 'guard', place: place, opts: GUARD, answer: answer, ask: q(v + ': chọn cách nào hợp nhất?', e + ': which way suits best?'), why: why }; }
  var GUARDS = [
    g('b1', 'food', 'Dao mổ trong bệnh viện', 'A hospital scalpel', 2, q('Rửa, hấp mỗi ngày mà không được dính sơn hay dầu.', 'It is washed and steamed daily and must carry no paint or oil.')),
    g('b2', 'air', 'Hàng rào sắt trước nhà', 'An iron fence by the house', 0, q('Sơn rẻ, bong thì sơn lại được.', 'Paint is cheap and can be redone.')),
    g('b3', 'air', 'Dây xích xe đạp', 'A bicycle chain', 0, q('Dầu vừa che nước vừa giúp xích trơn.', 'Oil keeps water off and helps the chain run.')),
    g('b4', 'buried', 'Vỏ tàu, phần luôn chìm dưới nước', 'A ship’s hull, always under water', 1, q('Không sơn lại thường xuyên được, nên có thứ mòn thay.', 'It cannot be repainted often, so something else wears.')),
    g('b5', 'buried', 'Ống thép dẫn dầu chôn dưới đất', 'A steel oil pipe under the ground', 1, q('Đào lên sơn lại thì quá tốn.', 'Digging it up to repaint would cost too much.')),
    g('b6', 'food', 'Cái muỗng ăn cơm', 'A dinner spoon', 2, q('Chạm miệng, chạm canh chua mỗi ngày.', 'It meets your mouth and sour soup every day.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'c12co-t1', name: q('Ai mòn trước', 'Who wears first'), rule: q('Thứ tự thế: Mg, Zn, Fe, Sn, Cu, từ thấp tới cao.', 'Potentials from low to high: Mg, Zn, Fe, Sn, Cu.'), cases: PAIRS },
    { id: 'guard', task: 'c12co-t2', name: q('Chọn cách giữ', 'Pick a guard'), rule: q('Hỏi: có sơn lại được không? Có chạm thức ăn không?', 'Ask: can it be repainted? Does it touch food?'), cases: GUARDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function block(x, c) { return '<rect x="' + x + '" y="112" width="110" height="80" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function rust(x) { return dot(x + 18, 124, 10, '#b45309') + dot(x + 48, 120, 8, '#b45309') + dot(x + 84, 126, 11, '#b45309') + dot(x + 60, 178, 9, '#b45309'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'pair') {
      if (c.wet) s += '<rect x="40" y="86" width="320" height="150" rx="14" fill="#bae6fd"/>';
      s += block(90, '#94a3b8') + block(200, '#e2e8f0') + big(145, 162, 'Fe', INK, 30) + big(255, 162, c.metal, INK, 30);
      if (!done) return s + big(200, 64, '?', RED, 50);
      s += '<g class="found" data-n="' + n + '">' + (n === 0 ? rust(90) : n === 1 ? rust(200) : path('M180,40 L196,56 L224,24', '#16a34a', 8));
      return s + '</g>';
    }
    s += '<rect x="90" y="112" width="220" height="80" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 80, '?', RED, 50);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += '<rect x="80" y="102" width="240" height="100" rx="10" fill="none" stroke="#2563eb" stroke-width="10"/>';
    if (n === 1) s += '<rect x="150" y="66" width="100" height="44" rx="4" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4"/>' + big(200, 97, 'Zn', INK, 26);
    if (n === 2) s += big(200, 164, 'Fe + Cr', INK, 32);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-corrosion-w', '.c12co .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12co .wk-seg{flex-wrap:wrap}.c12co .wk-seg button{min-height:46px;min-width:48px}.c12co .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12co'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, GUARDS: GUARDS, pair: pair, guard: guard, E0: E0, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-corrosion/rust-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
