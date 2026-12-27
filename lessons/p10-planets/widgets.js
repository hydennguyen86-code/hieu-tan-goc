/* Widget for p10-planets: (1) star, planet or something made by people; (2) which way Mars seems to go.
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
  /** dot game: fast movers are man-made, slow wanderers are planets, the rest are stars. mars game: circular orbits; the sign of the line-of-sight turning rate says forward, still or backward. */
  function dot(c) { return c.fast ? 2 : c.wander ? 1 : 0; }
  var RM = 1.524, WM = 1 / 1.881;
  function turning(gap) { return 1 + RM * RM * WM - RM * (1 + WM) * Math.cos(gap * Math.PI / 180); }
  function mars(c) { var r = turning(c.gap); return Math.abs(r) < 0.01 ? 1 : r > 0 ? 0 : 2; }
  function found(c) { return c.game === 'dot' ? dot(c) : mars(c); }
  var DT = [q('Ngôi sao', 'A star'), q('Hành tinh', 'A planet'), q('Vệ tinh hay máy bay', 'A satellite or plane')];
  function d1(id, f, answer, v, e, why) { return { id: id, game: 'dot', fast: f === 'fast', wander: f === 'wander', opts: DT, answer: answer, ask: q(v, e), why: why }; }
  var DOTS = [
    d1('a1', '', 0, 'Nhấp nháy, cả mùa vẫn đứng nguyên trong chòm của nó.', 'Twinkles, and keeps its place in its pattern all season.', q('Sao ở xa quá nên không thấy xê dịch.', 'Stars are too far off for us to see them shift.')),
    d1('a2', 'fast', 2, 'Lướt ngang trời trong vài phút rồi tắt dần.', 'Glides across in a few minutes, then fades.', q('Vệ tinh đi vào bóng Trái Đất nên tắt.', 'The satellite slid into the shadow of the Earth.')),
    d1('a3', 'fast', 2, 'Chớp đỏ, chớp xanh, đi thẳng một đường.', 'Blinks red and green along a straight line.', q('Đèn hiệu trên cánh máy bay.', 'Signal lights on a plane’s wings.')),
    d1('a4', 'wander', 1, 'Sáng đều. Tuần sau đã xa ngôi sao bên cạnh thêm một chút.', 'Steady. A week later it is a little farther from the star beside it.', q('Nhích dần trên nền sao là hành tinh.', 'Creeping along the background: a planet.')),
    d1('a5', 'wander', 1, 'Rực sáng lúc chập tối. Vài tháng sau lại hiện ra lúc gần sáng.', 'Blazing at dusk. Months later it shows up before dawn.', q('Đó là sao Kim, tên gọi vậy chứ nó là hành tinh.', 'That is Venus, a planet.')),
    d1('a6', '', 0, 'Nhấp nháy, đêm nào cũng mọc cùng cả chòm.', 'Twinkles, and rises each night with its whole pattern.', q('Đi chung cả chòm, không tách riêng.', 'It travels with its pattern and never leaves.'))
  ];
  var MR = [q('Tiến về đông', 'Forward, to the east'), q('Như đứng yên', 'Seems to stand still'), q('Lùi về tây', 'Backward, to the west')];
  function m2(id, gap, turn, answer, v, e, why) { return { id: id, game: 'mars', gap: gap, turn: turn, opts: MR, answer: answer, ask: q(v, e), why: why }; }
  var MARSES = [
    m2('b1', 6, -60, 2, 'Trái Đất gần bắt kịp, đang lướt qua sao Hoả.', 'Earth has nearly caught up and is sweeping past Mars.', q('Đang vượt thì thấy nó tụt lại.', 'While we pass, it seems to fall back.')),
    m2('b2', 165, 20, 0, 'Trái Đất và sao Hoả ở hai bên Mặt Trời.', 'Earth and Mars are on opposite sides of the Sun.', q('Hai bên chạy ngược hướng nhau, thấy nó tiến nhanh.', 'We move in opposite directions, so it seems to race on.')),
    m2('b3', 75, -70, 0, 'Trái Đất còn ở xa phía sau sao Hoả.', 'Earth is still far behind Mars.', q('Chưa vượt thì nó vẫn tiến.', 'No overtaking yet, so it moves on.')),
    m2('b4', 16.8, -60, 1, 'Trái Đất sắp vượt, sao Hoả đang đổi chiều.', 'Earth is about to pass, and Mars is changing direction.', q('Muốn đổi chiều thì phải có lúc dừng.', 'To change direction it must pause.')),
    m2('b5', -16.8, -20, 1, 'Trái Đất vừa vượt xong, sao Hoả lại đổi chiều.', 'Earth has just passed, and Mars changes direction again.', q('Lần dừng thứ hai, sau đó nó tiến tiếp.', 'A second pause, then it moves on.')),
    m2('b6', 0, -40, 2, 'Trái Đất nằm ngay giữa Mặt Trời và sao Hoả.', 'Earth is right between the Sun and Mars.', q('Đây là lúc nó gần nhất, sáng nhất, và lùi nhanh nhất.', 'It is now nearest, brightest and falling back fastest.'))
  ];
  var GAMES = [
    { id: 'dot', task: 'p10pl-t1', name: q('Chấm sáng ấy là gì', 'What is that dot'), rule: q('Đi vèo trong vài phút là đồ người làm ra. Nhích dần qua nhiều đêm là hành tinh. Đứng yên trong chòm là sao.', 'Crossing in minutes: made by people. Creeping over many nights: a planet. Fixed in its pattern: a star.'), cases: DOTS },
    { id: 'mars', task: 'p10pl-t2', name: q('Sao Hoả đi hướng nào', 'Which way Mars goes'), rule: q('Trái Đất (xanh) chạy vòng trong, nhanh hơn sao Hoả (đỏ). Cả hai quay ngược chiều kim đồng hồ.', 'Earth (blue) runs the inner lane, faster than Mars (red). Both go anticlockwise.'), cases: MARSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ring(x, y, r, c, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + c + '" stroke-width="4"/>'; }
  function at(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [Math.round(cx + r * Math.cos(a)), Math.round(cy - r * Math.sin(a))]; }
  function draw(c, done) {
    var night = c.game === 'dot', s = '<rect width="400" height="274" rx="16" fill="' + (night ? '#1e293b' : '#f1f5f9') + '"/>', n = found(c), i;
    if (night) {
      [[70, 60], [128, 92], [180, 54], [96, 170], [330, 70], [300, 210], [60, 226]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#cbd5e1"/>'; });
      if (!done) return s + '<circle cx="200" cy="140" r="11" fill="#fef9c3"/>' + big(286, 158, '?', '#fef9c3', 70);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += '<path d="M200,92 L210,130 L248,140 L210,150 L200,188 L190,150 L152,140 L190,130 Z" fill="#fef9c3"/>';
      else if (n === 1) { for (i = 0; i < 4; i += 1) s += '<circle cx="' + (270 - i * 44) + '" cy="' + (150 - i * 8) + '" r="' + (i === 3 ? 13 : 8) + '" fill="' + (i === 3 ? '#fdba74' : '#92400e') + '"/>'; }
      else s += path('M70,214 L300,84', '#94a3b8', 4) + '<circle cx="304" cy="82" r="12" fill="#fef9c3"/>';
      return s + '</g>';
    }
    var cx = 132, cy = 137, E = at(cx, cy, 62, c.turn), M = at(cx, cy, 100, c.turn + c.gap);
    s += ring(cx, cy, 62, '#93c5fd') + ring(cx, cy, 100, '#fca5a5') + '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + ring(E[0], E[1], 11, INK, BLUE) + ring(M[0], M[1], 9, INK, RED);
    if (!done) return s + big(326, 170, '?', RED, 90);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M362,137 H290 M314,113 L288,137 L314,161', GREEN, 13);
    else if (n === 1) s += path('M310,104 V170 M342,104 V170', INK, 15);
    else s += path('M290,137 H362 M338,113 L364,137 L338,161', RED, 13);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-planets-w', '.p10pl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10pl .wk-seg{flex-wrap:wrap}.p10pl .wk-seg button{min-height:46px;min-width:48px}.p10pl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10pl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DOTS: DOTS, MARSES: MARSES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-planets/sky-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
