/* Widget for b11-carsick: (1) which part senses it; (2) do eyes and inner ears agree.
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
  /** sensor game: s = which part reports it: 1 ring canals, 2 stone sacs, 3 not the inner ear. clash game: m = eyes against ears: 1 agree, 2 eyes still + ears moving, 3 eyes moving + ears still. */
  function found(c) { return c.game === 'sensor' ? c.s - 1 : c.m - 1; }
  var SENSOR = [q('Ba ống vòng', 'The three rings'), q('Túi hạt đá nhỏ', 'The tiny-stone sacs'), q('Không phải tai trong', 'Not the inner ear')];
  function g1(id, s, answer, vi, e, why) { return { id: id, game: 'sensor', s: s, opts: SENSOR, answer: answer, ask: q(vi, e), why: why }; }
  var SENSORS = [
    g1('a1', 1, 0, 'Con lắc đầu “không, không”', 'You shake your head “no, no”', q('Đầu quay thì nước trong ống ì lại.', 'As the head turns, the fluid lags behind.')),
    g1('a2', 3, 2, 'Gió lùa mát bên má', 'A cool breeze on your cheek', q('Da báo chuyện này.', 'Your skin reports this.')),
    g1('a3', 3, 2, 'Mùi xăng trong xe', 'The smell of petrol in a car', q('Mũi báo. Nhưng mùi khó chịu làm cơn say nặng thêm.', 'Your nose does. Yet a bad smell makes sickness worse.')),
    g1('a4', 2, 1, 'Thang máy vọt lên', 'A lift shooting upward', q('Hạt đá bị trễ lại, đè xuống lớp gel.', 'The stones lag and press down on the gel.')),
    g1('a5', 2, 1, 'Xe đang chạy thẳng bỗng thắng gấp', 'A car going straight brakes hard', q('Hạt đá trượt tới trước.', 'The stones slide forward.')),
    g1('a6', 1, 0, 'Ngồi ghế xoay, bạn xoay tròn', 'A friend spins you on an office chair', q('Quay tròn là việc của ba ống vòng.', 'Spinning is the job of the three rings.'))
  ];
  var CLASH = [q('Mắt và tai khớp nhau', 'Eyes and ears agree'), q('Mắt nói yên, tai nói chạy', 'Eyes say still, ears say moving'), q('Mắt nói chạy, tai nói yên', 'Eyes say moving, ears say still')];
  function g2(id, m, answer, vi, e, why) { return { id: id, game: 'clash', m: m, opts: CLASH, answer: answer, ask: q(vi, e), why: why }; }
  var CLASHES = [
    g2('b1', 3, 2, 'Đeo kính thực tế ảo chơi tàu lượn, ngồi trên ghế nhà', 'A roller coaster game in a headset, sitting on a chair at home', q('Cảnh lao vun vút mà người đâu có nhúc nhích.', 'The scene hurtles while you sit quite still.')),
    g2('b2', 1, 0, 'Đi bộ trong công viên', 'Walking in a park', q('Thấy cây lùi lại và tai cũng báo đang đi.', 'Trees slide back and your ears feel each step.')),
    g2('b3', 1, 0, 'Ngồi ghế trước, nhìn thẳng con đường', 'In the front seat, watching the road ahead', q('Mắt thấy khúc cua ngay lúc tai thấy nghiêng.', 'You see the bend as you feel it.')),
    g2('b4', 2, 1, 'Cúi xem điện thoại trên xe buýt', 'Looking down at a phone on a bus', q('Màn hình nằm yên trong tay, còn xe thì lắc.', 'The screen stays put in your hand while the bus sways.')),
    g2('b5', 2, 1, 'Nằm trong khoang tàu không cửa sổ, sóng lớn', 'Lying in a windowless cabin in heavy seas', q('Bốn vách phòng đứng yên trước mắt.', 'The four walls look still.')),
    g2('b6', 3, 2, 'Xem phim màn hình khổng lồ, máy quay bay lượn', 'A giant cinema screen with a swooping camera', q('Cảnh phủ kín mắt nên não tưởng mình bay.', 'The picture fills your view, so your brain thinks you are flying.'))
  ];
  var GAMES = [
    { id: 'sensor', task: 'b11tz-t1', name: q('Ai báo chuyện này', 'Which part reports it'), rule: q('Bộ phận nào cảm nhận điều này trước hết?', 'Which part senses this first?'), cases: SENSORS },
    { id: 'clash', task: 'b11tz-t2', name: q('Mắt với tai', 'Eyes against ears'), rule: q('Lúc này mắt và tai trong nói gì?', 'What do the eyes and inner ears say now?'), cases: CLASHES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function eye(x, y) { return '<path d="M' + (x - 50) + ',' + y + ' Q' + x + ',' + (y - 50) + ' ' + (x + 50) + ',' + y + ' Q' + x + ',' + (y + 50) + ' ' + (x - 50) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/><circle cx="' + x + '" cy="' + y + '" r="14" fill="' + BLUE + '"/>'; }
  function ear(x, y) { return path('M' + (x - 10) + ',' + (y + 50) + ' Q' + (x - 40) + ',' + (y - 10) + ' ' + (x - 24) + ',' + (y - 34) + ' Q' + x + ',' + (y - 62) + ' ' + (x + 26) + ',' + (y - 30) + ' Q' + (x + 36) + ',' + (y + 6) + ' ' + (x + 6) + ',' + (y + 22) + ' Q' + x + ',' + (y + 50) + ' ' + (x - 10) + ',' + (y + 50), ORANGE, 8); }
  function moves(x, y) { return path('M' + (x - 34) + ',' + y + ' H' + (x + 34) + ' M' + (x + 16) + ',' + (y - 16) + ' L' + (x + 34) + ',' + y + ' L' + (x + 16) + ',' + (y + 16), RED, 8); }
  function still(x, y) { return path('M' + (x - 26) + ',' + (y - 8) + ' H' + (x + 26) + ' M' + (x - 26) + ',' + (y + 10) + ' H' + (x + 26), '#64748b', 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'sensor') {
      if (n === 0) return s + '<circle cx="146" cy="110" r="46" fill="none" stroke="' + BLUE + '" stroke-width="13"/><circle cx="254" cy="110" r="46" fill="none" stroke="' + GREEN + '" stroke-width="13"/><circle cx="200" cy="180" r="46" fill="none" stroke="' + ORANGE + '" stroke-width="13"/></g>';
      if (n === 1) return s + '<rect x="90" y="130" width="220" height="52" rx="22" fill="#fbcfe8" stroke="' + INK + '" stroke-width="5"/><circle cx="130" cy="112" r="10" fill="' + INK + '"/><circle cx="164" cy="108" r="10" fill="' + INK + '"/><circle cx="200" cy="112" r="10" fill="' + INK + '"/><circle cx="236" cy="108" r="10" fill="' + INK + '"/><circle cx="270" cy="112" r="10" fill="' + INK + '"/></g>';
      return s + ear(200, 136) + path('M120,60 L280,220', RED, 11) + '</g>';
    }
    return s + eye(110, 96) + ear(292, 96) + (n === 1 ? still(110, 214) : moves(110, 214)) + (n === 2 ? still(290, 214) : moves(290, 214)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-carsick-w', '.b11tz .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11tz .wk-seg{flex-wrap:wrap}.b11tz .wk-seg button{min-height:46px;min-width:48px}.b11tz .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11tz'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SENSORS: SENSORS, CLASHES: CLASHES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-carsick/eyes-ears', mount);
})(typeof window !== 'undefined' ? window : globalThis);
