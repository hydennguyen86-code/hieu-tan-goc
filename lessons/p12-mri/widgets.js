/* Widget for p12-mri: (1) what may enter the MRI room; (2) does the radio wave match the protons.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** door game: body = inside the body, metal = has iron or electronics. tune game: protons turn 42.58 million times a second per tesla; radio must match within 3%. */
  function found(c) { if (c.game === 'door') return c.body ? 2 : c.metal ? 1 : 0; var f = 42.58 * c.b; return Math.abs(c.f - f) < f * 0.03 ? 1 : c.f < f ? 0 : 2; }
  var DOOR = [q('Mang vào được', 'May come in'), q('Để lại bên ngoài', 'Leave it outside'), q('Báo nhân viên trước', 'Tell the staff first')];
  function g1(id, body, metal, answer, vi, e, why) { return { id: id, game: 'door', body: body, metal: metal, opts: DOOR, answer: answer, ask: q(vi, e), why: why }; }
  var DOORS = [
    g1('a1', 0, 0, 0, 'Cái mền vải bông', 'A cotton blanket', q('Vải bông không bị nam châm hút.', 'A magnet does not pull cotton.')),
    g1('a2', 1, 1, 2, 'Máy tạo nhịp tim trong ngực', 'A heart pacemaker in the chest', q('Có loại chụp được, có loại không. Phải tra đúng tên máy.', 'Some are safe, some are not. The exact model must be checked.')),
    g1('a3', 1, 1, 2, 'Mảnh đạn cũ còn nằm trong chân', 'An old piece of shrapnel in the leg', q('Mảnh thép có thể xê dịch hoặc nóng lên.', 'Steel could shift or heat up.')),
    g1('a4', 0, 1, 1, 'Bình oxygen bằng thép', 'A steel oxygen cylinder', q('Nó có thể bay thẳng vào máy như một quả đạn.', 'It could fly into the machine like a shell.')),
    g1('a5', 0, 1, 1, 'Điện thoại trong túi quần', 'A phone in your pocket', q('Vừa bị hút vừa hỏng.', 'It would be pulled and ruined.')),
    g1('a6', 0, 0, 0, 'Nút tai bằng mút xốp', 'Foam earplugs', q('Ai chụp cũng nên đeo vì máy rất ồn.', 'Everyone should wear them, as the machine is loud.'))
  ];
  var TUNE = [q('Sóng quá chậm', 'Radio too slow'), q('Đúng nhịp', 'In step'), q('Sóng quá nhanh', 'Radio too fast')];
  function g2(id, b, f, answer, vi, e, why) { return { id: id, game: 'tune', b: b, f: f, opts: TUNE, answer: answer, ask: q(vi, e), why: why }; }
  var TUNES = [
    g2('b1', 1, 64, 2, 'Máy 1 T, sóng 64 MHz', 'A 1 T machine, radio at 64 MHz', q('Cần chừng 43 MHz.', 'It needs about 43 MHz.')),
    g2('b2', 3, 64, 0, 'Máy 3 T, sóng 64 MHz', 'A 3 T machine, radio at 64 MHz', q('Máy mạnh hơn thì proton xoay nhanh hơn.', 'A stronger magnet makes protons turn faster.')),
    g2('b3', 1.5, 43, 0, 'Máy 1,5 T, sóng 43 MHz', 'A 1.5 T machine, radio at 43 MHz', q('Cần chừng 64 MHz.', 'It needs about 64 MHz.')),
    g2('b4', 1, 43, 1, 'Máy 1 T, sóng 43 MHz', 'A 1 T machine, radio at 43 MHz', q('Khớp nhau.', 'They match.')),
    g2('b5', 3, 128, 1, 'Máy 3 T, sóng 128 MHz', 'A 3 T machine, radio at 128 MHz', q('Ba lần 43 là gần 128.', 'Three times 43 is close to 128.')),
    g2('b6', 1.5, 128, 2, 'Máy 1,5 T, sóng 128 MHz', 'A 1.5 T machine, radio at 128 MHz', q('Nhanh gấp đôi mức cần.', 'Twice as fast as needed.'))
  ];
  var GAMES = [
    { id: 'door', task: 'p12mr-t1', name: q('Trước cửa phòng', 'At the door'), rule: q('Sắp vào phòng máy cộng hưởng từ, xử lí món này sao?', 'You are about to enter the MRI room. What about this?'), cases: DOORS },
    { id: 'tune', task: 'p12mr-t2', name: q('Bắt đúng nhịp', 'Match the beat'), rule: q('Mỗi tesla (T), proton xoay chừng 43 triệu vòng mỗi giây. Sóng này có khớp không?', 'For each tesla (T) protons turn about 43 million times a second. Does this radio wave match?'), cases: TUNES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(y, step, col) { var d = 'M40,' + y, x, up = true; for (x = 40; x + step <= 362; x += step) { d += ' Q' + (x + step / 2) + ',' + (y + (up ? -56 : 56)) + ' ' + (x + step) + ',' + y; up = !up; } return path(d, col, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'tune') return s + wave(88, 1600 / (42.58 * c.b), BLUE) + wave(192, 1600 / c.f, n === 1 ? GREEN : RED) + '</g>';
    s += '<circle cx="270" cy="138" r="92" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="270" cy="138" r="48" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) return s + path('M50,140 L82,174 L138,104', GREEN, 16) + '</g>';
    if (n === 1) return s + path('M56,102 L128,174 M128,102 L56,174', RED, 16) + '</g>';
    return s + '<circle cx="92" cy="138" r="46" fill="#fde68a" stroke="' + INK + '" stroke-width="7"/>' + path('M92,112 V142', INK, 11) + '<circle cx="92" cy="162" r="7" fill="' + INK + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-mri-w', '.p12mr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12mr .wk-seg{flex-wrap:wrap}.p12mr .wk-seg button{min-height:46px;min-width:48px}.p12mr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12mr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DOORS: DOORS, TUNES: TUNES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-mri/tuning-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
