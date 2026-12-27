/* Widget for p12-imaging: (1) which hospital scanner fits; (2) which echo comes from deeper.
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
  /** machine game: moving or unborn -> ultrasound, hard and dense -> X-ray, soft and deep -> MRI. echo game: depth goes with the one-way time, an echo time counts both ways. */
  var WHICH = { live: 0, hard: 1, soft: 2 };
  function way(e) { return e.echo ? e.t / 2 : e.t; }
  function deeper(c) { var a = way(c.l), b = way(c.r); return a > b ? 0 : a < b ? 1 : 2; }
  function found(c) { return c.game === 'machine' ? WHICH[c.need] : deeper(c); }
  var MT = [q('Siêu âm', 'Ultrasound'), q('X-quang', 'X-ray'), q('Cộng hưởng từ', 'MRI')];
  function mcase(id, need, answer, ask, why) { return { id: id, game: 'machine', need: need, opts: MT, answer: answer, ask: ask, why: why }; }
  var MACHINES = [
    mcase('a1', 'live', 0, q('Xem em bé đang cử động trong bụng mẹ.', 'Watching a baby move inside its mother.'), q('Không dùng tia X, lại thấy hình động.', 'No X-rays, and the picture moves.')),
    mcase('a2', 'soft', 2, q('Nghi đứt dây chằng trong khớp gối.', 'A ligament in the knee may be torn.'), q('Dây chằng mềm, tia X đi qua gần hết.', 'Ligaments are soft; X-rays pass almost straight through.')),
    mcase('a3', 'soft', 2, q('Tìm một khối nhỏ trong não, cần thấy rõ từng phần mềm.', 'Looking for a small lump in the brain, with each soft part clear.'), q('Phân biệt các mô mềm là sở trường của máy này.', 'Telling soft tissues apart is what this machine does best.')),
    mcase('a4', 'hard', 1, q('Ngã chống tay, nghi gãy xương cẳng tay.', 'A fall on the hand; the forearm may be broken.'), q('Nhanh, rẻ, thấy xương rất rõ.', 'Quick, cheap and very clear for bone.')),
    mcase('a5', 'hard', 1, q('Nha sĩ muốn xem chân răng nằm trong xương hàm.', 'A dentist wants to see the roots inside the jaw.'), q('Răng và xương đều chặn tia tốt.', 'Teeth and bone both block the rays well.')),
    mcase('a6', 'live', 0, q('Xem van tim đóng mở và máu chảy qua.', 'Watching heart valves open and close as blood flows.'), q('Âm dội liên tục nên thấy ngay lúc tim đập.', 'Echoes keep coming, so you see the heart as it beats.'))
  ];
  var ET = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Bằng nhau', 'The same')];
  function vi(e) { return e.echo ? 'vang về sau ' + e.t + ' µs' : 'âm đi tới nơi mất ' + e.t + ' µs'; }
  function en(e) { return e.echo ? 'echo back after ' + e.t + ' µs' : 'sound gets there in ' + e.t + ' µs'; }
  function ecase(id, l, r, answer, why) { return { id: id, game: 'echo', l: l, r: r, opts: ET, answer: answer, ask: q('Trái: ' + vi(l) + '. Phải: ' + vi(r) + '. Chỗ nào nằm sâu hơn?', 'Left: ' + en(l) + '. Right: ' + en(r) + '. Which lies deeper?'), why: why }; }
  function E(t) { return { t: t, echo: true }; }
  function W(t) { return { t: t, echo: false }; }
  var ECHOES = [
    ecase('b1', E(40), W(20), 2, q('Vang tính cả đi lẫn về, nên phải chia đôi.', 'An echo counts there and back, so halve it.')),
    ecase('b2', E(84), E(50), 0, q('Cùng là vang, về muộn hơn thì ở sâu hơn.', 'Both are echoes: later means deeper.')),
    ecase('b3', W(45), E(70), 0, q('70 µs là cả đi lẫn về, một chiều chỉ 35 µs.', '70 µs is there and back; one way is just 35 µs.')),
    ecase('b4', E(36), E(95), 1, q('Vang bên phải về trễ hơn nhiều.', 'The echo on the right is much later.')),
    ecase('b5', E(60), W(38), 1, q('Bên trái một chiều chỉ 30 µs.', 'On the left one way is just 30 µs.')),
    ecase('b6', W(33), E(66), 2, q('Một nửa của 66 đúng bằng 33.', 'Half of 66 is exactly 33.'))
  ];
  var GAMES = [
    { id: 'machine', task: 'p12im-t1', name: q('Chọn máy nào', 'Which machine'), rule: q('Hỏi: thứ cần xem là cứng, mềm, hay đang chuyển động?', 'Ask: is the thing hard, soft, or moving?'), cases: MACHINES },
    { id: 'echo', task: 'p12im-t2', name: q('Chỗ nào sâu hơn', 'Which is deeper'), rule: q('Vang về là đã đi hai lượt. Đổi hết ra một lượt rồi so.', 'An echo has gone both ways. Turn all into one way, then compare.'), cases: ECHOES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bar(x, y, len) { return path('M' + (x - len / 2) + ',' + y + ' H' + (x + len / 2), '#7c2d12', 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'machine') {
      s += '<rect x="36" y="196" width="150" height="16" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M54,212 V246 M168,212 V246', INK, 6) + '<circle cx="62" cy="180" r="15" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + '<rect x="78" y="170" width="98" height="24" rx="12" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>';
      if (!done) return s + big(300, 164, '?', RED, 96);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += '<rect x="118" y="126" width="20" height="40" rx="6" fill="#334155"/>' + path('M128,118 Q128,60 214,66', INK, 4) + '<rect x="214" y="40" width="156" height="116" rx="10" fill="#0f172a" stroke="' + INK + '" stroke-width="4"/><path d="M292,56 L352,132 Q292,160 232,132 Z" fill="#475569"/><circle cx="282" cy="112" r="13" fill="#e2e8f0"/><ellipse cx="308" cy="122" rx="21" ry="11" fill="#e2e8f0"/>';
      else if (n === 1) s += path('M127,60 L96,160 M127,60 L127,160 M127,60 L158,160', '#f59e0b', 4) + '<rect x="106" y="34" width="42" height="30" rx="5" fill="#334155"/>' + '<rect x="226" y="34" width="134" height="170" rx="8" fill="#0f172a" stroke="' + INK + '" stroke-width="4"/>' + path('M276,52 V186 M306,52 V112 M306,126 V186', '#f8fafc', 15);
      else s += '<circle cx="292" cy="136" r="84" fill="#e2e8f0" stroke="' + INK + '" stroke-width="5"/><circle cx="292" cy="136" r="42" fill="#475569" stroke="' + INK + '" stroke-width="4"/>' + big(292, 82, 'N', RED, 28) + big(292, 212, 'S', BLUE, 28);
      return s + '</g>';
    }
    s += '<rect x="26" y="58" width="160" height="200" rx="8" fill="#fecaca"/><rect x="214" y="58" width="160" height="200" rx="8" fill="#fecaca"/>' + '<rect x="88" y="18" width="36" height="40" rx="7" fill="#334155"/><rect x="276" y="18" width="36" height="40" rx="7" fill="#334155"/>';
    if (!done) return s + big(106, 176, '?', RED, 70) + big(294, 176, '?', RED, 70);
    s += '<g class="found" data-n="' + n + '">';
    [[106, c.l], [294, c.r]].forEach(function (a) { var y = 58 + way(a[1]) * 3.7; s += bar(a[0], y, 110) + path('M' + (a[0] - 14) + ',62 V' + (y - 8), BLUE, 6); if (a[1].echo) s += path('M' + (a[0] + 14) + ',' + (y - 8) + ' V62', GREEN, 6); });
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-imaging-w', '.p12im .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12im .wk-seg{flex-wrap:wrap}.p12im .wk-seg button{min-height:46px;min-width:48px}.p12im .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12im'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MACHINES: MACHINES, ECHOES: ECHOES, way: way, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-imaging/scan-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
