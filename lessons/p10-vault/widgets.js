/* Widget for p10-vault: (1) whether mechanical energy stays, grows or shrinks; (2) how high a shot goes when energy or mass changes.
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
  /** keep game: w = energy added (+) or taken (-) by forces other than gravity and springs. high game: E = energy factor, m = mass factor, so height factor = E / m. */
  function keep(c) { return c.w > 0 ? 1 : c.w < 0 ? 2 : 0; }
  function high(c) { var h = c.E / c.m; return h > 3 ? 0 : h > 1.5 ? 2 : 1; }
  function found(c) { return c.game === 'keep' ? keep(c) : high(c); }
  var KEEP = [q('Gần như giữ nguyên', 'Almost unchanged'), q('Tăng lên', 'Goes up'), q('Hao bớt', 'Some is lost')];
  function g1(id, w, pic, answer, vi, e, why) { return { id: id, game: 'keep', w: w, pic: pic, opts: KEEP, answer: answer, ask: q(vi, e), why: why }; }
  var MOVES = [
    g1('a1', 0, 'drop', 0, 'Viên bi sắt rơi từ ngang ngực xuống', 'An iron marble falling from chest height', q('Không khí cản nó quá ít.', 'The air hardly slows it.')),
    g1('a2', -1, 'slope', 2, 'Xe đạp xuống dốc, bóp phanh cho đi đều', 'A bicycle going downhill, braking to keep a steady speed', q('Độ cao mất đi mà không nhanh thêm: phanh nóng lên.', 'Height is lost with no extra speed: the brakes heat up.')),
    g1('a3', -1, 'fly', 2, 'Quả cầu lông vừa được đập đi', 'A shuttlecock just after a smash', q('Chùm lông hứng gió nên chậm lại rất nhanh.', 'The feathers catch the air and slow it fast.')),
    g1('a4', 1, 'lift', 1, 'Thang máy đưa con lên tầng trên', 'A lift taking you to a higher floor', q('Động cơ kéo con lên, công của nó thêm vào.', 'The motor pulls you up and adds its work.')),
    g1('a5', 1, 'jump', 1, 'Con đứng yên rồi bật nhảy lên', 'You stand still, then jump up', q('Cơ chân lấy từ đồ ăn mà thêm vào.', 'Leg muscles add energy taken from food.')),
    g1('a6', 0, 'swing', 0, 'Quả nặng treo dây đong đưa vài nhịp', 'A weight on a string swinging a few times', q('Dây chỉ giữ, không thêm không bớt.', 'The string just holds; it adds nothing and takes nothing.'))
  ];
  var HIGH = [q('Cao gấp bốn', 'Four times as high'), q('Cao như cũ', 'As high as before'), q('Cao gấp đôi', 'Twice as high')];
  function g2(id, E, m, answer, vi, e, why) { return { id: id, game: 'high', E: E, m: m, opts: HIGH, answer: answer, ask: q(vi, e), why: why }; }
  var SHOTS = [
    g2('b1', 2, 1, 2, 'Cho viên bi động năng gấp đôi', 'Give the marble twice the kinetic energy', q('Kho gấp đôi thì lên gấp đôi.', 'Twice the store, twice the height.')),
    g2('b2', 4, 1, 0, 'Ném viên bi đi nhanh gấp đôi', 'Throw the marble twice as fast', q('Tốc độ được tính bình phương.', 'Speed counts squared.')),
    g2('b3', 4, 1, 0, 'Nén lò xo sâu gấp đôi rồi thả cho bắn', 'Press the spring twice as deep, then let it shoot', q('Độ nén cũng được tính bình phương.', 'The squeeze also counts squared.')),
    g2('b4', 1, 1, 1, 'Vẫn lò xo ấy, vẫn nén sâu như thế, sơn viên bi màu đỏ', 'The same spring, pressed just as deep, marble painted red', q('Màu sơn không cất thêm năng lượng.', 'Paint stores no extra energy.')),
    g2('b5', 2, 2, 1, 'Ném bi nặng gấp đôi, vẫn nhanh như thế', 'Throw a marble twice as heavy, just as fast', q('Động năng gấp đôi, nhưng cũng nặng gấp đôi để nâng.', 'Twice the energy, but twice the weight to raise.')),
    g2('b6', 1, 0.5, 2, 'Lò xo nén như cũ, viên bi nhẹ còn một nửa', 'The spring as before, the marble half as heavy', q('Kho như cũ, đồ nâng nhẹ đi một nửa.', 'The same store with half the load.'))
  ];
  var GAMES = [
    { id: 'keep', task: 'p10ec-t1', name: q('Còn đủ hay hụt', 'All there or not'), rule: q('Động năng cộng thế năng của vật ra sao?', 'What happens to its kinetic plus potential energy?'), cases: MOVES },
    { id: 'high', task: 'p10ec-t2', name: q('Lên cao tới đâu', 'How high does it go'), rule: q('Bắn thẳng lên, bỏ qua không khí. So với lần đầu thì sao?', 'Shot straight up with no air. Compared with the first shot?'), cases: SHOTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function man(x, y) { return dot(x, y - 44, 13, '#fed7aa', 4) + path('M' + x + ',' + (y - 30) + ' V' + (y + 6) + ' L' + (x - 13) + ',' + (y + 36) + ' M' + x + ',' + (y + 6) + ' L' + (x + 13) + ',' + (y + 36) + ' M' + (x - 18) + ',' + (y - 14) + ' H' + (x + 18), INK, 6); }
  function pic(k) {
    if (k === 'drop') return path('M60,222 H220', INK, 6) + dot(140, 100, 18, '#94a3b8') + path('M140,130 V180 M126,166 L140,182 L154,166', BLUE, 6);
    if (k === 'slope') return path('M50,90 L230,220 H50 Z', INK, 5) + dot(108, 106, 13, '#fff') + dot(146, 134, 13, '#fff') + path('M112,96 L134,82 L146,120', RED, 5);
    if (k === 'fly') return '<path d="M84,112 L84,164 L156,146 L156,130 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + dot(168, 138, 13, '#fde68a') + path('M194,138 H236 M224,126 L238,138 L224,150', BLUE, 6);
    if (k === 'lift') return '<rect x="94" y="70" width="92" height="134" rx="4" fill="#e2e8f0" stroke="' + INK + '" stroke-width="5"/>' + path('M140,70 V28', INK, 5) + man(140, 156);
    if (k === 'jump') return path('M60,226 H220', INK, 6) + man(140, 146) + path('M196,176 V116 M184,130 L196,114 L208,130', BLUE, 6);
    return path('M80,48 H200 M140,48 L94,176', INK, 5) + dot(90, 188, 18, '#94a3b8') + path('M116,204 Q140,212 166,204', BLUE, 5);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'keep') {
      s += pic(c.pic);
      if (!done) return s + big(322, 166, '?', RED, 80);
      s += '<g class="found" data-n="' + n + '"><rect x="294" y="62" width="56" height="152" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="5"/>';
      return s + (n === 0 ? '<rect x="300" y="118" width="44" height="90" fill="#4ade80"/>' : n === 1 ? '<rect x="300" y="74" width="44" height="134" fill="#4ade80"/>' + path('M270,150 V92 M258,106 L270,90 L282,106', GREEN, 6) : '<rect x="300" y="164" width="44" height="44" fill="#4ade80"/>' + path('M270,120 V178 M258,164 L270,180 L282,164', RED, 6)) + '</g>';
    }
    s += path('M50,236 H350', INK, 6) + path('M104,226 L92,214 L116,204 L92,194 L104,186', INK, 4) + dot(104, 172, 12, '#fbbf24') + path('M136,196 H172', '#94a3b8', 4) + dot(154, 184, 9, '#e2e8f0', 3);
    if (!done) return s + big(280, 166, '?', RED, 80);
    var h = [4, 1, 2][n];
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < h; i++) s += '<rect x="252" y="' + (194 - i * 42) + '" width="56" height="36" rx="5" fill="#60a5fa" stroke="' + INK + '" stroke-width="4"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-vault-w', '.p10ec .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ec .wk-seg{flex-wrap:wrap}.p10ec .wk-seg button{min-height:46px;min-width:48px}.p10ec .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ec'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MOVES: MOVES, SHOTS: SHOTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-vault/energy-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
