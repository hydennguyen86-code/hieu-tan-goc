/* Widget for p11-gps: (1) how the position dot behaves; (2) what each feature relies on.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** dot game: k = how the position dot behaves: 1 good, 2 jumpy, 3 lost. need game: n = what it needs: 1 satellites alone, 2 a network, 3 neither. */
  function found(c) { return c.game === 'dot' ? c.k - 1 : c.n - 1; }
  var DOT = [q('Chấm đứng đúng chỗ', 'The dot is right'), q('Chấm lệch, hay nhảy', 'The dot is off and jumpy'), q('Mất hẳn', 'Lost altogether')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'dot', k: k, opts: DOT, answer: answer, ask: q(vi, e), why: why }; }
  var DOTS = [
    g1('a1', 1, 0, 'Đứng giữa cánh đồng, trời quang', 'Standing in an open field under a clear sky', q('Thấy cả bầu trời thì nghe được nhiều vệ tinh.', 'With the whole sky in view, many satellites are heard.')),
    g1('a2', 3, 2, 'Xe chạy trong hầm xuyên núi', 'Driving through a tunnel under a mountain', q('Núi chắn hết sóng. Máy đành đoán theo tốc độ cũ.', 'The mountain blocks it all. The phone guesses from the last speed.')),
    g1('a3', 3, 2, 'Tàu ngầm lặn sâu', 'A submarine deep under water', q('Nước biển nuốt sóng này rất nhanh.', 'Sea water swallows these waves very quickly.')),
    g1('a4', 2, 1, 'Đi trong rừng tán lá dày', 'Walking under thick forest cover', q('Lá ướt làm sóng yếu đi, nghe chập chờn.', 'Wet leaves weaken the waves, so reception flickers.')),
    g1('a5', 2, 1, 'Ngồi trong nhà, cạnh cửa sổ', 'Sitting indoors beside a window', q('Chỉ nghe được vài vệ tinh ở một phía trời.', 'Just a few satellites on one side of the sky are heard.')),
    g1('a6', 1, 0, 'Trên boong tàu giữa biển', 'On a ship’s deck far out at sea', q('Không có gì che trời cả.', 'Nothing hides the sky.'))
  ];
  var NEEDS = [q('Nghe vệ tinh là đủ', 'Hearing satellites is enough'), q('Phải có mạng', 'It needs a network'), q('Không cần cả hai', 'It needs neither')];
  function g2(id, n, answer, vi, e, why) { return { id: id, game: 'need', n: n, opts: NEEDS, answer: answer, ask: q(vi, e), why: why }; }
  var USES = [
    g2('b1', 3, 2, 'La bàn chỉ hướng bắc', 'A compass pointing north', q('Nó nhờ từ trường Trái Đất.', 'It uses the Earth’s magnetic field.')),
    g2('b2', 1, 0, 'Đồng hồ chạy bộ đo quãng đường', 'A running watch measuring your distance', q('Nó ghi vị trí từng giây rồi cộng lại.', 'It notes your place each second and adds up.')),
    g2('b3', 1, 0, 'Tàu cá xem toạ độ ngoài khơi', 'A fishing boat reading its position offshore', q('Ngoài khơi không có trạm phát sóng nào.', 'There are no phone masts out there.')),
    g2('b4', 2, 1, 'Xem đường nào đang kẹt xe', 'Seeing which road is jammed right now', q('Tin kẹt xe do nhiều máy gửi về rồi tải xuống.', 'Jam news is sent in by many phones, then downloaded.')),
    g2('b5', 2, 1, 'Gửi vị trí của con cho mẹ', 'Sending your location to your mother', q('Biết chỗ thì nhờ vệ tinh, còn gửi đi thì nhờ mạng.', 'Satellites tell you the place; a network sends it.')),
    g2('b6', 3, 2, 'Điện thoại đếm bước chân', 'A phone counting your steps', q('Cảm biến gia tốc trong máy lo việc này.', 'A motion sensor inside does it.'))
  ];
  var GAMES = [
    { id: 'dot', task: 'p11gp-t1', name: q('Chấm xanh ra sao', 'What the blue dot does'), rule: q('Chấm vị trí trên bản đồ sẽ thế nào?', 'What will the position dot do?'), cases: DOTS },
    { id: 'need', task: 'p11gp-t2', name: q('Nhờ vào đâu', 'What it relies on'), rule: q('Việc này cần gì?', 'What does this need?'), cases: USES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function sat(x, y) { return '<rect x="' + (x - 14) + '" y="' + (y - 14) + '" width="28" height="28" rx="4" fill="#cbd5e1" stroke="' + INK + '" stroke-width="4"/><rect x="' + (x - 54) + '" y="' + (y - 9) + '" width="34" height="18" rx="2" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x + 20) + '" y="' + (y - 9) + '" width="34" height="18" rx="2" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'dot') {
      s += path('M60,216 H340', '#94a3b8', 6);
      if (n === 0) return s + '<circle cx="200" cy="150" r="24" fill="' + BLUE + '" stroke="#fff" stroke-width="6"/></g>';
      if (n === 1) return s + '<circle cx="120" cy="160" r="18" fill="#93c5fd"/><circle cx="196" cy="90" r="18" fill="#93c5fd"/><circle cx="280" cy="150" r="22" fill="' + BLUE + '" stroke="#fff" stroke-width="6"/></g>';
      return s + '<circle cx="200" cy="140" r="26" fill="none" stroke="#94a3b8" stroke-width="7"/>' + path('M150,90 L250,190', RED, 11) + '</g>';
    }
    if (n === 0) return s + sat(200, 80) + path('M200,120 V206 M178,184 L200,208 L222,184', GREEN, 9) + '</g>';
    if (n === 1) return s + path('M200,220 V120 M164,220 H236', INK, 9) + '<circle cx="200" cy="104" r="13" fill="' + RED + '"/>' + path('M160,70 Q136,104 160,138 M240,70 Q264,104 240,138', ORANGE, 8) + '</g>';
    return s + '<rect x="150" y="50" width="100" height="174" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M176,140 L194,160 L226,116', GREEN, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-gps-w', '.p11gp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11gp .wk-seg{flex-wrap:wrap}.p11gp .wk-seg button{min-height:46px;min-width:48px}.p11gp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11gp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DOTS: DOTS, USES: USES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-gps/find-me', mount);
})(typeof window !== 'undefined' ? window : globalThis);
