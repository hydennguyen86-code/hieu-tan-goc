/* Widget for p12-induction: (1) push, pull or nothing from an induced current; (2) voltage from the change of flux.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mWb|ms|V|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** lenz game: relative speed of magnet and coil along the axis (+ closer). volt game: one turn, e = change of flux / time (mWb / ms = V). */
  var VOLTS = [1, 2, 3];
  function closing(c) { return c.magnet - c.coil; }
  function found(c) {
    if (c.game === 'lenz') { var v = closing(c); return v > 0 ? 0 : v < 0 ? 2 : 1; }
    return VOLTS.indexOf(Math.abs(c.to - c.from) / c.ms);
  }
  var LENZ = [q('Đẩy ra', 'It pushes back'), q('Không có dòng điện', 'No current'), q('Kéo lại', 'It pulls back')];
  /* speeds are positive to the right; the magnet sits to the left of the coil */
  function lenz(id, pole, magnet, coil, answer, ask, why) { return { id: id, game: 'lenz', pole: pole, magnet: magnet, coil: coil, opts: LENZ, answer: answer, ask: ask, why: why }; }
  var LENZES = [
    lenz('a1', 'N', 1, 0, 0, q('Con đưa cực Bắc của nam châm lại gần cuộn dây kín. Cuộn dây làm gì với nam châm?', 'You move the north pole of a magnet towards a closed coil. What does the coil do to the magnet?'), q('Con tới gần thì nó cản con tới.', 'You come closer and it resists that.')),
    lenz('a2', 'N', -1, 0, 2, q('Con rút cực Bắc của nam châm ra xa cuộn dây kín. Cuộn dây làm gì với nam châm?', 'You draw the north pole of a magnet away from a closed coil. What does the coil do to the magnet?'), q('Con đi xa thì nó níu con ở lại.', 'You leave and it tries to hold you.')),
    lenz('a3', 'S', -1, 0, 2, q('Lần này con rút cực Nam ra xa cuộn dây kín. Cuộn dây làm gì với nam châm?', 'This time you draw the south pole away from a closed coil. What does the coil do to the magnet?'), q('Cực nào cũng vậy: đi xa thì bị níu.', 'Either pole is the same: leaving gets held.')),
    lenz('a4', 'N', 0, 0, 1, q('Nam châm nằm yên ngay cạnh cuộn dây kín suốt buổi. Cuộn dây làm gì với nam châm?', 'A magnet lies still beside a closed coil all afternoon. What does the coil do to the magnet?'), q('Không có gì thay đổi thì không có gì để cản.', 'Nothing changes, so there is nothing to resist.')),
    lenz('a5', 'N', 1, 1, 1, q('Nam châm và cuộn dây kín cùng nằm trên một xe đẩy, xe đang chạy. Cuộn dây làm gì với nam châm?', 'A magnet and a closed coil ride on the same trolley as it rolls. What does the coil do to the magnet?'), q('Đi cùng nhau nên khoảng cách không đổi.', 'They travel together, so the gap is the same.')),
    lenz('a6', 'S', 0, -1, 0, q('Nam châm nằm yên, cực Nam hướng về cuộn dây. Con đẩy cuộn dây kín lại gần. Cuộn dây làm gì với nam châm?', 'A magnet lies still, south pole facing a coil. You push the closed coil closer. What does the coil do to the magnet?'), q('Bên nào di chuyển cũng được, miễn là lại gần nhau.', 'Either one may move, as long as they get closer.'))
  ];
  var VOLT = [q('1 V', '1 V'), q('2 V', '2 V'), q('3 V', '3 V')];
  function volt(id, from, to, ms, answer, why) { return { id: id, game: 'volt', from: from, to: to, ms: ms, opts: VOLT, answer: answer, ask: q('Từ thông qua một vòng dây đổi đều từ ' + from + ' mWb thành ' + to + ' mWb trong ' + ms + ' ms. Suất điện động lớn cỡ nào?', 'Flux through one turn changes steadily from ' + from + ' mWb to ' + to + ' mWb in ' + ms + ' ms. How large is the voltage made?'), why: why }; }
  var VOLTCASES = [
    volt('b1', 0, 60, 20, 2, q('Đổi 60 mWb trong 20 ms.', 'A change of 60 mWb in 20 ms.')),
    volt('b2', 50, 30, 20, 0, q('Giảm hay tăng đều tính phần thay đổi: 20 mWb.', 'Falling or rising, take the change: 20 mWb.')),
    volt('b3', 10, 50, 40, 0, q('Đổi 40 mWb nhưng mất 40 ms.', 'A change of 40 mWb, but over 40 ms.')),
    volt('b4', 0, 100, 50, 1, q('Đổi nhiều nhưng cũng lâu hơn.', 'A big change, but slower too.')),
    volt('b5', 90, 30, 30, 1, q('Phần thay đổi là 60, không phải 90.', 'The change is 60, not 90.')),
    volt('b6', 20, 80, 20, 2, q('Đổi 60 mWb trong 20 ms.', 'A change of 60 mWb in 20 ms.'))
  ];
  var GAMES = [
    { id: 'lenz', task: 'p12id-t1', name: q('Đẩy hay kéo', 'Push or pull'), rule: q('Dòng điện cảm ứng luôn chống lại sự thay đổi đã sinh ra nó.', 'An induced current always fights the change that made it.'), cases: LENZES },
    { id: 'volt', task: 'p12id-t2', name: q('Bao nhiêu vôn', 'How many volts'), rule: q('Lấy phần từ thông thay đổi chia cho thời gian. mWb chia ms ra vôn.', 'Divide the change of flux by the time. mWb over ms gives volts.'), cases: VOLTCASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function arrow(x, y, dx, len, c) { var ex = x + dx * len; return path('M' + x + ',' + y + ' H' + ex + ' M' + (ex - dx * 14) + ',' + (y - 12) + ' L' + ex + ',' + y + ' L' + (ex - dx * 14) + ',' + (y + 12), c, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'lenz') {
      var tone = { N: RED, S: '#2563eb' }, far = c.pole === 'N' ? 'S' : 'N';
      s += rect(50, 106, 58, 62, tone[far]) + big(79, 146, far, '#fff', 28) + rect(108, 106, 58, 62, tone[c.pole]) + big(137, 146, c.pole, '#fff', 28);
      s += [0, 1, 2, 3, 4].map(function (i) { return '<ellipse cx="' + (264 + i * 20) + '" cy="137" rx="13" ry="50" fill="none" stroke="#b45309" stroke-width="6"/>'; }).join('');
      if (c.magnet) s += arrow(108 - c.magnet * 30, 74, c.magnet, 60, INK);
      if (c.coil) s += arrow(304 - c.coil * 30, 62, c.coil, 60, INK);
      if (!done) return s + big(206, 230, '?', RED, 44);
      return s + '<g class="found" data-n="' + n + '">' + (n === 1 ? big(206, 236, '0', RED, 40) : arrow(n ? 80 : 136, 222, n ? 1 : -1, 60, RED)) + '</g>';
    }
    var y0 = 220 - c.from * 1.6, y1 = 220 - c.to * 1.6;
    s += path('M50,34 V220 H250', INK, 5) + path('M50,' + y0 + ' L' + (50 + c.ms * 3.6) + ',' + y1, '#0f766e', 8);
    return done ? s + '<g class="found" data-n="' + n + '">' + big(324, 146, VOLTS[n] + ' V', RED, 44) + '</g>' : s + big(324, 152, '?', RED, 54);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-induction-w', '.p12id .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12id .wk-seg{flex-wrap:wrap}.p12id .wk-seg button{min-height:46px;min-width:48px}.p12id .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12id'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LENZES: LENZES, VOLTCASES: VOLTCASES, VOLTS: VOLTS, closing: closing, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-induction/flux-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
