/* Widget for p11-danbau: (1) touch a string and count the loops; (2) what moves the pitch.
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
  /** touch game: k = 0 two parts, 1 three parts, 2 four parts. bend game: w = 0 pitch rises, 1 falls, 2 stays. */
  function found(c) { return c.game === 'touch' ? c.k : c.w; }
  var PARTS = [q('Hai khúc', 'Two parts'), q('Ba khúc', 'Three parts'), q('Bốn khúc', 'Four parts')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'touch', k: k, opts: PARTS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Chạm nhẹ đúng giữa dây', 'A light touch exactly halfway', q('Điểm giữa đứng yên, mỗi bên một bụng.', 'The middle keeps still, with one loop on each side.')),
    g1('a2', 2, 2, 'Chạm ở một phần tư dây, tính từ đầu trái', 'A touch a quarter of the way from the left', q('Điểm ấy là nút khi dây chia đều làm bốn.', 'That point is still when the string splits into four.')),
    g1('a3', 2, 2, 'Chạm ở một phần tư dây, tính từ đầu phải', 'A touch a quarter of the way from the right', q('Sợi dây đối xứng, nên hai đầu như nhau.', 'The string is symmetrical, so both ends act alike.')),
    g1('a4', 1, 1, 'Chạm ở một phần ba dây', 'A touch a third of the way along', q('Điểm hai phần ba cũng tự đứng yên theo.', 'The two-thirds point falls still as well.')),
    g1('a5', 1, 1, 'Chạm ở hai phần ba dây', 'A touch two thirds of the way along', q('Cũng là nút của kiểu rung chia ba.', 'This is a still point of the three-part shake too.')),
    g1('a6', 0, 0, 'Chạm ở hai phần tư dây', 'A touch two quarters of the way along', q('Hai phần tư chính là một nửa.', 'Two quarters is just one half.'))
  ];
  var MOVES = [q('Nốt cao lên', 'Pitch goes up'), q('Nốt thấp xuống', 'Pitch goes down'), q('Độ cao giữ nguyên', 'Pitch stays')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'bend', w: w, opts: MOVES, answer: answer, ask: q(vi, e), why: why }; }
  var CHANGES = [
    g2('b1', 2, 2, 'Gảy mạnh tay hơn', 'Pluck harder', q('Tiếng to hơn, còn độ cao vẫn vậy.', 'It is louder, but just as high.')),
    g2('b2', 0, 0, 'Kéo cần đàn ra xa thân đàn', 'Pull the rod away from the body', q('Dây căng hơn nên rung nhanh hơn.', 'A tighter string shakes faster.')),
    g2('b3', 0, 0, 'Vặn trục cho dây căng thêm', 'Turn the peg to tighten the string', q('Người chơi làm vậy khi lên dây đàn.', 'Players do this to tune up.')),
    g2('b4', 1, 1, 'Đẩy cần đàn về phía thân đàn', 'Push the rod towards the body', q('Dây chùng bớt nên rung chậm lại.', 'A slacker string shakes more slowly.')),
    g2('b5', 1, 1, 'Thay dây nặng hơn, căng như cũ', 'Fit a heavier string, just as tight', q('Dây nặng thì ì hơn.', 'A heavy string is slower to move.')),
    g2('b6', 2, 2, 'Cắm thêm cái loa', 'Plug in a loudspeaker', q('Loa chỉ làm tiếng to lên.', 'The speaker makes it louder, nothing more.'))
  ];
  var GAMES = [
    { id: 'touch', task: 'p11db-t1', name: q('Chạm rồi gảy', 'Touch, then pluck'), rule: q('Chạm nhẹ ở đó rồi gảy, dây rung thành mấy khúc?', 'Touch lightly there and pluck. How many parts does the string shake in?'), cases: THINGS },
    { id: 'bend', task: 'p11db-t2', name: q('Cao hay thấp', 'Up or down'), rule: q('Làm vậy thì nốt đàn ra sao?', 'What does that do to the note?'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fef3c7"/>', n = found(c), i, m, w, d;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'touch') {
      m = n + 2; w = 336 / m; d = 'M32,137';
      for (i = 0; i < m; i++) d += ' Q' + (32 + w * (i + 0.5)) + ',' + (i % 2 ? 227 : 47) + ' ' + (32 + w * (i + 1)) + ',137';
      s += path('M32,137 H368', '#94a3b8', 3) + path(d, BLUE, 9);
      for (i = 0; i <= m; i++) s += '<circle cx="' + (32 + w * i) + '" cy="137" r="10" fill="' + (i === 0 || i === m ? INK : RED) + '"/>';
      return s + '</g>';
    }
    if (n === 2) return s + path('M60,137 H340 M312,109 L340,137 L312,165 M88,109 L60,137 L88,165', '#94a3b8', 14) + '</g>';
    if (n === 0) return s + path('M70,220 L330,54 M286,56 L330,54 L312,94', RED, 14) + '</g>';
    return s + path('M70,54 L330,220 M312,180 L330,220 L286,218', BLUE, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-danbau-w', '.p11db .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11db .wk-seg{flex-wrap:wrap}.p11db .wk-seg button{min-height:46px;min-width:48px}.p11db .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11db'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, CHANGES: CHANGES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-danbau/one-string', mount);
})(typeof window !== 'undefined' ? window : globalThis);
