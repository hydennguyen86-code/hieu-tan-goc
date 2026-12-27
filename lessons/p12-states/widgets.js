/* Widget for p12-states: (1) state from temperature and two marks; (2) melting, evaporation or boiling.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|Hz|°C|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** state game: temperature t against melting point m and boiling point b. change game: what it starts as, and where vapour forms. */
  function found(c) {
    if (c.game === 'state') return c.t < c.m ? 0 : c.t < c.b ? 1 : 2;
    return c.from === 'solid' ? 2 : c.where === 'surface' ? 0 : 1;
  }
  var STATE = [q('Rắn', 'Solid'), q('Lỏng', 'Liquid'), q('Khí', 'Gas')];
  function state(id, m, b, t, answer, ask, why) { return { id: id, game: 'state', m: m, b: b, t: t, opts: STATE, answer: answer, ask: ask, why: why }; }
  var STATES = [
    state('a1', 1538, 2862, 700, 0, q('Sắt chảy ở 1538 °C, sôi ở 2862 °C. Que sắt trong lò than 700 °C ở thể nào?', 'Iron melts at 1538 °C and boils at 2862 °C. What state is an iron rod in a 700 °C charcoal stove?'), q('Que đỏ rực nhưng chưa tới mức chảy.', 'It glows red but is still below melting.')),
    state('a2', -210, -196, 28, 2, q('Nitrogen chảy ở −210 °C, sôi ở −196 °C. Trong phòng 28 °C, nó ở thể nào?', 'Nitrogen melts at −210 °C and boils at −196 °C. What state is it in a 28 °C room?'), q('Phần lớn không khí con thở là chất này.', 'It is most of the air you breathe.')),
    state('a3', -114, 78, 90, 2, q('Cồn chảy ở −114 °C, sôi ở 78 °C. Trong nồi chưng 90 °C, nó ở thể nào?', 'Alcohol melts at −114 °C and boils at 78 °C. What state is it in a still at 90 °C?'), q('Nhờ vậy người ta tách được cồn khỏi nước.', 'This is how alcohol is parted from water.')),
    state('a4', -39, 357, 25, 1, q('Thuỷ ngân chảy ở −39 °C, sôi ở 357 °C. Ở 25 °C nó ở thể nào?', 'Mercury melts at −39 °C and boils at 357 °C. What state is it at 25 °C?'), q('Nhiệt kế vỡ thì đừng chạm: hơi của nó độc.', 'If a thermometer breaks, do not touch it: the vapour is toxic.')),
    state('a5', 327, 1749, 400, 1, q('Chì chảy ở 327 °C, sôi ở 1749 °C. Trong khuôn đúc 400 °C, nó ở thể nào?', 'Lead melts at 327 °C and boils at 1749 °C. What state is it in a mould at 400 °C?'), q('Rót được vào khuôn rồi để nguội.', 'It can be poured, then left to cool.')),
    state('a6', 60, 370, 35, 0, q('Sáp nến chảy ở khoảng 60 °C, sôi ở khoảng 370 °C. Trưa hè 35 °C, cây nến ở thể nào?', 'Candle wax melts near 60 °C and boils near 370 °C. What state is a candle on a 35 °C day?'), q('Nến mềm đi một chút mà vẫn đứng được.', 'It softens a little yet still stands.'))
  ];
  var CHANGE = [q('Bay hơi', 'Evaporation'), q('Sôi', 'Boiling'), q('Nóng chảy', 'Melting')];
  function change(id, from, where, answer, ask, why) { return { id: id, game: 'change', from: from, where: where, opts: CHANGE, answer: answer, ask: ask, why: why }; }
  var CHANGES = [
    change('b1', 'solid', '', 2, q('Quanh tim nến đang cháy có một vũng sáp trong. Sáp vừa trải qua việc gì?', 'A clear pool of wax lies around a burning wick. What has the wax just done?'), q('Vũng này rồi sẽ thấm lên tim để cháy.', 'The pool then soaks up the wick to burn.')),
    change('b2', 'liquid', 'surface', 0, q('Áo ướt treo trong bóng râm, chiều thì khô. Nước đã làm gì?', 'A wet shirt hangs in the shade and is dry by evening. What did the water do?'), q('Chỉ những hạt ở mặt ngoài thoát đi.', 'Just particles at the outer face escape.')),
    change('b3', 'liquid', 'surface', 0, q('Xoa cồn rửa tay, một lát tay khô và mát lạnh. Cồn đã làm gì?', 'You rub on hand sanitiser; soon your hands are dry and cool. What did the alcohol do?'), q('Nó lấy nhiệt của da để thoát đi.', 'It takes heat from your skin to escape.')),
    change('b4', 'liquid', 'inside', 1, q('Nồi nước luộc rau: bong bóng to nổi lên từ đáy, vỡ liên tục. Nước đang làm gì?', 'A pot for greens: big bubbles rise from the bottom and burst nonstop. What is the water doing?'), q('Hơi sinh ra ngay trong lòng nước.', 'Vapour forms right inside the water.')),
    change('b5', 'liquid', 'inside', 1, q('Trên đỉnh Fansipan, nước mới khoảng 90 °C đã sủi bọt khắp nồi. Nước đang làm gì?', 'On Mount Fansipan, water at only about 90 °C bubbles all through the pot. What is it doing?'), q('Không khí trên đó đè nhẹ hơn.', 'The air up there presses less.')),
    change('b6', 'solid', '', 2, q('Thợ dí mỏ hàn vào sợi thiếc, thiếc thành giọt sáng bóng. Thiếc vừa trải qua việc gì?', 'A worker touches a hot iron to solder wire and it turns into a shiny drop. What has it just done?'), q('Rút mỏ hàn ra, giọt ấy đông lại ngay.', 'Take the iron away and the drop sets at once.'))
  ];
  var GAMES = [
    { id: 'state', task: 'p12st-t1', name: q('Đang ở thể nào', 'Which state'), rule: q('So nhiệt độ hiện tại với hai mốc: chảy và sôi.', 'Compare the temperature now with two marks: melting and boiling.'), cases: STATES },
    { id: 'change', task: 'p12st-t2', name: q('Chuyện gì xảy ra', 'What is happening'), rule: q('Hỏi: lúc đầu là rắn hay lỏng? Nếu lỏng, hơi thoát ở mặt hay sinh ra cả trong lòng?', 'Ask: did it start solid or liquid? If liquid, does vapour leave the surface or form inside too?'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function balls(list, c) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  var LATTICE = [], POOL = [];
  [0, 1, 2, 3].forEach(function (r) { [0, 1, 2, 3, 4].forEach(function (k) { LATTICE.push([144 + k * 28, 128 + r * 28]); }); });
  [[108, 212], [138, 204], [166, 213], [197, 205], [226, 213], [256, 204], [288, 212], [121, 182], [151, 176], [181, 181], [212, 176], [241, 182], [272, 176]].forEach(function (p) { POOL.push(p); });
  var FREE = [[112, 66], [206, 52], [286, 84], [158, 126], [250, 146], [118, 196], [200, 206], [288, 210]];
  function box() { return path('M84,30 V234 H316 V30', INK, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'state') return s + box() + balls(n === 0 ? LATTICE : n === 1 ? POOL : FREE, n === 0 ? '#60a5fa' : n === 1 ? '#38bdf8' : '#fdba74') + '</g>';
    if (n === 2) return s + '<path d="M150,70 H250 V190 H150 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/><ellipse cx="200" cy="208" rx="120" ry="24" fill="#fbbf24" stroke="' + INK + '" stroke-width="5"/></g>';
    s += '<path d="M88,120 H312 V230 H88 Z" fill="#7dd3fc"/>' + path('M84,70 V234 H316 V70', INK, 7);
    if (n === 0) return s + balls([[140, 88], [204, 62], [264, 86]], '#38bdf8') + path('M140,66 V40 M204,40 V20 M264,64 V38', BLUE, 6) + '</g>';
    return s + [[130, 206, 14], [178, 180, 20], [232, 204, 15], [276, 166, 22], [130, 150, 21], [220, 146, 16]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>'; }).join('') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-states-w', '.p12st .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12st .wk-seg{flex-wrap:wrap}.p12st .wk-seg button{min-height:46px;min-width:48px}.p12st .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12st'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STATES: STATES, CHANGES: CHANGES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-states/particle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
