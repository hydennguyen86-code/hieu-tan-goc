/* Widget for p10-surface: (1) does the liquid climb, stay level or sink in the tube; (2) does the surface get tighter, stay the same or get weaker.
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
  /** tube game: height h = k * cos(angle) / radius (mm, radius in mm). skin game: change of surface tension after an action, in thousandths of N/m. */
  function height(c) { return c.k * Math.cos(c.ang * Math.PI / 180) / c.r; }
  function tube(c) { var h = height(c); return Math.abs(h) < 1 ? 1 : h > 0 ? 0 : 2; }
  function skin(c) { return c.d === 0 ? 1 : c.d > 0 ? 0 : 2; }
  function found(c) { return c.game === 'tube' ? tube(c) : skin(c); }
  var TB = [q('Leo lên', 'Climbs'), q('Gần như ngang', 'About level'), q('Tụt xuống', 'Sinks')];
  function t1(id, k, ang, r, answer, v, e, why) { return { id: id, game: 'tube', k: k, ang: ang, r: r, opts: TB, answer: answer, ask: q(v, e), why: why }; }
  var TUBES = [
    t1('a1', 14.7, 10, 0.5, 0, 'Ống thuỷ tinh sạch, rất hẹp, cắm vào nước.', 'A clean, very narrow glass tube in water.', q('Nước dính vào thuỷ tinh nên bám thành mà leo.', 'Water clings to glass, so it climbs the wall.')),
    t1('a2', 7.2, 140, 0.5, 2, 'Ống thuỷ tinh rất hẹp cắm vào thuỷ ngân.', 'A very narrow glass tube in mercury.', q('Thuỷ ngân níu nhau mạnh hơn là dính thuỷ tinh.', 'Mercury holds itself more than it clings to glass.')),
    t1('a3', 14.7, 108, 0.5, 2, 'Ống rất hẹp, lòng tráng sáp nến, cắm vào nước.', 'A very narrow tube lined with candle wax, in water.', q('Nước không dính sáp nên bị đẩy lùi xuống.', 'Water will not cling to wax, so it is pushed down.')),
    t1('a4', 14.7, 10, 100, 1, 'Ống thuỷ tinh to như cái xô, cắm vào nước.', 'A glass tube as wide as a bucket, in water.', q('Viền kéo quá ít so với cả cột nước nặng.', 'The rim pulls too little for so much heavy water.')),
    t1('a5', 14.7, 90, 0.5, 1, 'Ống hẹp mà nước gặp thành ống đúng góc vuông.', 'A narrow tube whose wall meets the water at a right angle.', q('Viền kéo ngang, không kéo lên cũng không kéo xuống.', 'The rim pulls sideways, neither up nor down.')),
    t1('a6', 5.7, 0, 0.5, 0, 'Ống thuỷ tinh sạch, rất hẹp, cắm vào cồn.', 'A clean, very narrow glass tube in alcohol.', q('Cồn cũng dính thuỷ tinh, nhưng leo thấp hơn nước.', 'Alcohol clings to glass too, but climbs less than water.'))
  ];
  var SK = [q('Căng hơn', 'Tighter'), q('Y như cũ', 'Just the same'), q('Yếu đi', 'Weaker')];
  function s2(id, d, answer, v, e, why) { return { id: id, game: 'skin', d: d, opts: SK, answer: answer, ask: q(v, e), why: why }; }
  var SKINS = [
    s2('b1', -40, 2, 'Nhỏ một giọt nước rửa chén vào tô nước.', 'Add a drop of dish soap to a bowl of water.', q('Phân tử xà phòng chen lên mặt, níu nhau yếu hơn.', 'Soap crowds onto the surface and holds on less tightly.')),
    s2('b2', 8, 0, 'Để tô nước nóng nguội dần.', 'Let a bowl of hot water cool down.', q('Nguội hơn thì phân tử bớt xô đẩy, níu nhau chắc hơn.', 'Cooler molecules jostle less and hold on better.')),
    s2('b3', 5, 0, 'Khuấy thật nhiều muối ăn vào nước.', 'Stir a lot of table salt into the water.', q('Muối làm nước căng thêm một chút xíu.', 'Salt makes water just a little tighter.')),
    s2('b4', 0, 1, 'Đổ nước từ ly nhỏ sang tô rộng, vẫn nguội như cũ.', 'Pour water from a small glass into a wide bowl, no warmer.', q('Mặt rộng ra, nhưng mỗi mét viền vẫn kéo như trước.', 'The surface is wider, yet each metre of edge pulls as before.')),
    s2('b5', 0, 1, 'Đặt chiếc lá khô sạch nằm trên mặt nước.', 'Lay a clean dry leaf on the water.', q('Lá chỉ làm mặt nước lõm, không đổi chất nước.', 'The leaf just dents the surface; the water is unchanged.')),
    s2('b6', -12, 2, 'Đun nước ấm lên gần sôi.', 'Heat the water until it nearly boils.', q('Càng nóng, các phân tử càng khó níu nhau.', 'The hotter it is, the harder it is to hold on.'))
  ];
  var GAMES = [
    { id: 'tube', task: 'p10vt-t1', name: q('Leo hay tụt', 'Climb or sink'), rule: q('Hỏi hai câu: chất lỏng có dính thành ống không? Ống có đủ hẹp không?', 'Ask two things: does the liquid cling to the wall? Is the tube narrow enough?'), cases: TUBES },
    { id: 'skin', task: 'p10vt-t2', name: q('Căng thêm hay yếu đi', 'Tighter or weaker'), rule: q('Hỏi: các phân tử ở mặt nước níu nhau chắc hơn, lỏng hơn, hay vẫn vậy?', 'Ask: do surface molecules hold on more tightly, less tightly, or the same?'), cases: SKINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'tube') {
      var wide = c.r > 10, hg = c.k < 10 && c.ang > 90, col = hg ? '#94a3b8' : c.k < 6 ? '#ddd6fe' : '#93c5fd', w = wide ? 74 : 20, x = 150, top = 178;
      if (done) top = n === 1 ? 178 : n === 0 ? (c.k < 10 ? 128 : 78) : 214;
      var bend = !done || c.ang === 90 ? 0 : c.ang < 90 ? 9 : -9;
      s += '<path d="M40,178 V250 H260 V178 Z" fill="' + col + '"/>';
      s += '<rect x="' + (x - w) + '" y="40" width="' + (2 * w) + '" height="196" fill="#f8fafc"/>';
      if (done) s += '<path d="M' + (x - w) + ',' + (top - bend) + ' Q' + x + ',' + (top + bend) + ' ' + (x + w) + ',' + (top - bend) + ' V236 H' + (x - w) + ' Z" fill="' + col + '"/>';
      s += path('M36,140 V252 H264 V140', INK, 6) + path('M' + (x - w) + ',40 V236 M' + (x + w) + ',40 V236', c.ang > 100 && !hg ? ORANGE : INK, 6);
      if (!done) return s + big(334, 170, '?', RED, 90);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M334,190 V90 M306,118 L334,88 L362,118', GREEN, 13);
      else if (n === 1) s += path('M302,122 H366 M302,154 H366', INK, 13);
      else s += path('M334,88 V188 M306,160 L334,190 L362,160', ORANGE, 13);
      return s + '</g>';
    }
    s += '<path d="M40,150 H360 V250 H40 Z" fill="#bfdbfe"/>';
    for (i = 0; i < 6; i += 1) s += '<circle cx="' + (75 + i * 50) + '" cy="168" r="14" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 112, '?', RED, 80);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < 5; i += 1) s += path('M' + (92 + i * 50) + ',168 H' + (108 + i * 50), n === 2 ? '#94a3b8' : n === 1 ? INK : GREEN, n === 2 ? 3 : n === 1 ? 7 : 13);
    if (n === 0) s += path('M176,84 H92 M116,60 L90,84 L116,108 M224,84 H308 M284,60 L310,84 L284,108', GREEN, 13);
    else if (n === 1) s += path('M160,70 H240 M160,100 H240', INK, 13);
    else s += path('M176,84 H140 M158,68 L138,84 L158,100 M224,84 H260 M242,68 L262,84 L242,100', ORANGE, 6);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-surface-w', '.p10vt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10vt .wk-seg{flex-wrap:wrap}.p10vt .wk-seg button{min-height:46px;min-width:48px}.p10vt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10vt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TUBES: TUBES, SKINS: SKINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-surface/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
