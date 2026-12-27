/* Widget for b11-plant-water: (1) which way water moves between soil and root; (2) xylem, phloem or stomata.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** inside, outside: how concentrated; water goes to the stronger side. */
  function found(c) {
    if (c.game === 'soil') return c.root > c.soil ? 0 : c.root < c.soil ? 1 : 2;
    return c.gas ? 2 : c.sugar ? 1 : 0;
  }
  var SOIL = [q('Vào rễ', 'Into the root'), q('Ra khỏi rễ', 'Out of the root'), q('Vào ra bằng nhau', 'Equal both ways')];
  function soil(id, r, s, answer, ask, why) { return { id: id, game: 'soil', root: r, soil: s, opts: SOIL, answer: answer, ask: ask, why: why }; }
  var SOILS = [
    soil('a1', 8, 2, 0, q('Mưa vừa tạnh, nước trong đất rất loãng. Nước đi hướng nào?', 'Rain has just stopped and soil water is very dilute. Which way does water go?'), q('Dịch rễ đặc hơn nên nước thấm vào, không tốn ATP.', 'Root sap is stronger, so water seeps in at no cost in ATP.')),
    soil('a2', 8, 8, 2, q('Thả rễ vào nước đường pha đặc đúng bằng dịch rễ. Nước đi hướng nào?', 'A root sits in sugar water exactly as strong as its sap. Which way does water go?'), q('Phân tử nước vẫn qua lại, nhưng hai chiều bằng nhau.', 'Water molecules still cross, but equally in both directions.')),
    soil('a3', 9, 9, 2, q('Hạn lâu, nước trong đất đặc dần tới bằng dịch rễ. Nước đi hướng nào?', 'In a long drought soil water grows as strong as root sap. Which way does water go?'), q('Đất chưa khô hẳn mà rễ đã không lấy thêm được nước.', 'The soil is not fully dry, yet the root gains no more water.')),
    soil('a4', 8, 14, 1, q('Bón quá nhiều phân, phân tan hết vào đất. Nước đi hướng nào?', 'Far too much fertiliser dissolves in the soil. Which way does water go?'), q('Đất ướt mà cây vẫn héo, người ta gọi là cháy phân.', 'The soil is wet yet the plant wilts: fertiliser burn.')),
    soil('a5', 8, 20, 1, q('Nước mặn tràn vào ruộng lúa. Nước đi hướng nào?', 'Salt water floods a rice field. Which way does water go?'), q('Lúa đứng giữa nước mà vẫn khát.', 'The rice stands in water and still goes thirsty.')),
    soil('a6', 26, 20, 0, q('Cây đước sống ở bãi biển, dịch rễ rất đặc. Nước đi hướng nào?', 'A mangrove lives on the shore with very strong root sap. Which way does water go?'), q('Nhờ dịch rễ đặc hơn nước biển, cây vẫn hút được nước.', 'With sap stronger than the sea, it can still take in water.'))
  ];
  var ROAD = [q('Mạch gỗ', 'Xylem'), q('Mạch rây', 'Phloem'), q('Khí khổng', 'Stomata')];
  function road(id, sugar, gas, up, answer, ask, why) { return { id: id, game: 'road', sugar: sugar, gas: gas, up: up, opts: ROAD, answer: answer, ask: ask, why: why }; }
  var ROADS = [
    road('b1', 0, 1, 1, 2, q('Trưa nắng, hơi nước rời khỏi lá. Nó đi đường nào?', 'At sunny noon, water vapour leaves a leaf. Which road?'), q('Phần lớn hơi nước ra đây, một ít qua lớp cutin.', 'Most vapour leaves here, a little through the cuticle.')),
    road('b2', 0, 0, 1, 0, q('Nitrate từ rễ lên lá non. Nó đi đường nào?', 'Nitrate goes from roots to young leaves. Which road?'), q('Khoáng tan trong nước nên đi nhờ dòng nước.', 'Minerals are dissolved, so they ride with the water.')),
    road('b3', 0, 0, 1, 0, q('Nước từ rễ lên ngọn cây dừa. Nó đi đường nào?', 'Water climbs from the roots to the top of a coconut palm. Which road?'), q('Ống này do tế bào chết, rỗng ruột nối nhau.', 'These tubes are dead, hollow cells joined end to end.')),
    road('b4', 1, 0, 0, 1, q('Đường từ lá xuống củ khoai đang lớn. Nó đi đường nào?', 'Sugar goes from leaves down to a growing potato. Which road?'), q('Lá là nơi cho, củ là nơi nhận.', 'The leaf gives and the tuber receives.')),
    road('b5', 1, 0, 1, 1, q('Củ khoai nảy mầm, đường từ củ lên chồi non. Nó đi đường nào?', 'A potato sprouts and sugar goes up to the shoot. Which road?'), q('Đường ống này chạy được cả lên lẫn xuống, tuỳ nơi nào cần.', 'This road runs up or down, depending on who needs sugar.')),
    road('b6', 0, 1, 1, 2, q('Lá đang quang hợp, oxygen dư ra ngoài. Nó đi đường nào?', 'A leaf is photosynthesising and spare oxygen gets out. Which road?'), q('Cũng cửa ấy, CO₂ đi vào.', 'Through the same door, CO₂ comes in.'))
  ];
  var GAMES = [
    { id: 'soil', task: 'b11pw-t1', name: q('Nước về phía nào', 'Which way, water?'), rule: q('Số trên hình là độ đặc. Nước đi từ chỗ loãng sang chỗ đặc.', 'Numbers show how strong each side is. Water goes from weak to strong.'), cases: SOILS },
    { id: 'road', task: 'b11pw-t2', name: q('Đi đường nào', 'Which road'), rule: q('Hỏi: đó là chất gì, nó rời cây hay vẫn ở trong cây?', 'Ask: what is it, and does it leave the plant or stay inside?'), cases: ROADS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'soil') {
      s += '<rect x="20" y="40" width="130" height="120" rx="14" fill="#d6b48a" stroke="' + INK + '" stroke-width="4"/>' + '<rect x="250" y="40" width="130" height="120" rx="14" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/>';
      s += big(85, 118, String(c.soil), INK, 48) + big(315, 118, String(c.root), INK, 48) + KL.svg.t(85, 204, 'Đất', 'Soil', { size: 30, weight: 800, fill: INK }) + KL.svg.t(315, 204, 'Rễ', 'Root', { size: 30, weight: 800, fill: INK });
      if (!done) return s + big(200, 118, '?', RED, 56);
      return s + '<g class="found" data-n="' + n + '">' + (n !== 1 ? path('M168,' + (n ? 80 : 100) + ' H232 M216,' + (n ? 66 : 86) + ' L232,' + (n ? 80 : 100) + ' L216,' + (n ? 94 : 114), BLUE, 8) : '') + (n !== 0 ? path('M232,' + (n === 2 ? 124 : 100) + ' H168 M184,' + (n === 2 ? 110 : 86) + ' L168,' + (n === 2 ? 124 : 100) + ' L184,' + (n === 2 ? 138 : 114), BLUE, 8) : '') + '</g>';
    }
    s += '<rect x="176" y="70" width="48" height="160" fill="#a16207" stroke="' + INK + '" stroke-width="4"/>' + '<ellipse cx="200" cy="62" rx="96" ry="46" fill="#22c55e" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(330, 170, '?', RED, 56);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 2) return s + path('M304,62 H362 M346,48 L362,62 L346,76', '#64748b', 8) + dot(200, 62, 14, '#fff') + '</g>';
    return s + path(c.up ? 'M200,222 V128 M186,144 L200,128 L214,144' : 'M200,128 V222 M186,206 L200,222 L214,206', n ? '#fde047' : '#7dd3fc', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-plant-water-w', '.b11pw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11pw .wk-seg{flex-wrap:wrap}.b11pw .wk-seg button{min-height:46px;min-width:48px}.b11pw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11pw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SOILS: SOILS, ROADS: ROADS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-plant-water/road-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
