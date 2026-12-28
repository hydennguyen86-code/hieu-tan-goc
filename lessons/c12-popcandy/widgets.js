/* Widget for c12-popcandy: (1) where a gas comes from; (2) what popping candy does.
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
  /** gas game: k = 0 stored gas set free, 1 new gas from a reaction, 2 water turning to steam. candy game: w = 0 loud, 1 weak, 2 dangerous. */
  function found(c) { return c.game === 'gas' ? c.k : c.w; }
  var FROM = [q('Khí có sẵn thoát ra', 'Stored gas gets out'), q('Phản ứng sinh khí mới', 'A reaction makes new gas'), q('Nước hoá thành hơi', 'Water turns to steam')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'gas', k: k, opts: FROM, answer: answer, ask: q(vi, e), why: why }; }
  var GASES = [
    g1('a1', 0, 0, 'Bóp nổ tấm xốp hơi gói hàng', 'Popping bubble wrap', q('Không khí nằm trong túi từ trước.', 'The air was in the pocket already.')),
    g1('a2', 2, 2, 'Hạt bắp nổ thành bắp rang', 'A corn kernel bursting into popcorn', q('Nước trong hạt nóng lên, đẩy vỡ vỏ.', 'Water in the kernel heats up and bursts the hull.')),
    g1('a3', 2, 2, 'Bong bóng to trong nồi nước sôi', 'Big bubbles in boiling water', q('Bên trong bong bóng ấy là nước ở thể khí.', 'Inside those bubbles is water as a gas.')),
    g1('a4', 1, 1, 'Đổ giấm vào baking soda', 'Pouring vinegar on baking soda', q('Acid gặp muối ấy tạo ra carbon dioxide.', 'The acid and that salt make carbon dioxide.')),
    g1('a5', 1, 1, 'Viên sủi vitamin C thả vào nước', 'A fizzy vitamin C tablet in water', q('Trong viên có acid và muối, gặp nước mới phản ứng.', 'It holds an acid and a salt that react once wet.')),
    g1('a6', 0, 0, 'Mở nắp chai nước ngọt', 'Opening a bottle of soda', q('Khí được ép tan vào nước ở nhà máy.', 'The gas was pressed into the drink at the factory.'))
  ];
  var MEANS = [q('Kêu rộn ràng', 'Loud crackling'), q('Kêu yếu hoặc im', 'Weak or silent'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'candy', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var TRIES = [
    g2('b1', 2, 2, 'Cho em hai tuổi ngậm cả nắm kẹo', 'Giving a two-year-old a whole handful', q('Hạt nhỏ, cứng, dễ làm em sặc.', 'Small hard bits can choke a toddler.')),
    g2('b2', 0, 0, 'Thả kẹo vào ly nước ấm', 'Dropping it into warm water', q('Đường tan nhanh trong nước ấm.', 'Sugar dissolves fast in warm water.')),
    g2('b3', 0, 0, 'Ngậm kẹo khi miệng nhiều nước miếng', 'Holding it in a mouth full of saliva', q('Nhiều hạt cùng tan một lúc.', 'Many grains dissolve at once.')),
    g2('b4', 1, 1, 'Đặt kẹo lên lưỡi vừa lau khô', 'Putting it on a tongue just wiped dry', q('Thiếu nước thì đường tan rất chậm.', 'With little water, sugar dissolves slowly.')),
    g2('b5', 1, 1, 'Mở gói rồi bỏ quên cả tuần trời nồm', 'Leaving the pack open for a damp week', q('Kẹo hút ẩm, dính cục, khí thoát dần.', 'It draws in damp, clumps and slowly loses gas.')),
    g2('b6', 2, 2, 'Thổi kẹo vào mặt bạn cho vui', 'Blowing it into a friend’s face for fun', q('Mảnh cứng văng vào mắt rất nguy hiểm.', 'Hard bits in the eye are a real danger.'))
  ];
  var GAMES = [
    { id: 'gas', task: 'c12pp-t1', name: q('Khí từ đâu ra', 'Where is the gas from'), rule: q('Khí ở đây từ đâu mà có?', 'Where does the gas here come from?'), cases: GASES },
    { id: 'candy', task: 'c12pp-t2', name: q('Kẹo kêu cỡ nào', 'How loud is the candy'), rule: q('Làm vậy với kẹo nổ thì sao?', 'What happens to the popping candy?'), cases: TRIES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf2f8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'gas') {
      if (n === 0) return s + '<rect x="70" y="86" width="116" height="102" rx="10" fill="#fbcfe8" stroke="' + INK + '" stroke-width="7"/><circle cx="104" cy="118" r="12" fill="#ffffff"/><circle cx="148" cy="130" r="12" fill="#ffffff"/><circle cx="116" cy="158" r="12" fill="#ffffff"/>' + path('M214,137 H266 M248,117 L268,137 L248,157', INK, 9) + '<circle cx="306" cy="112" r="14" fill="#ffffff" stroke="' + INK + '" stroke-width="5"/><circle cx="326" cy="158" r="14" fill="#ffffff" stroke="' + INK + '" stroke-width="5"/></g>';
      if (n === 1) return s + '<circle cx="82" cy="137" r="27" fill="#f59e0b" stroke="' + INK + '" stroke-width="6"/>' + path('M128,137 H156 M142,123 V151', INK, 8) + '<circle cx="202" cy="137" r="27" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/>' + path('M248,137 H292 M276,120 L294,137 L276,154', INK, 8) + '<circle cx="334" cy="137" r="24" fill="#ffffff" stroke="' + INK + '" stroke-width="6"/></g>';
      return s + '<path d="M130,54 Q178,122 164,152 Q152,176 130,176 Q108,176 96,152 Q82,122 130,54 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/>' + path('M186,137 H226 M210,120 L228,137 L210,154', INK, 8) + path('M262,186 Q246,162 262,138 Q278,114 262,90 M306,186 Q290,162 306,138 Q322,114 306,90', '#94a3b8', 10) + '</g>';
    }
    if (n === 0) return s + '<circle cx="200" cy="137" r="34" fill="#f472b6" stroke="' + INK + '" stroke-width="7"/>' + path('M200,84 V48 M200,190 V226 M147,137 H111 M253,137 H289 M162,99 L137,74 M238,99 L263,74 M162,175 L137,200 M238,175 L263,200', ORANGE, 10) + '</g>';
    if (n === 1) return s + '<circle cx="200" cy="137" r="40" fill="#fbcfe8" stroke="#94a3b8" stroke-width="7"/>' + path('M270,137 H300 M130,137 H100', '#94a3b8', 8) + '</g>';
    return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-popcandy-w', '.c12pp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12pp .wk-seg{flex-wrap:wrap}.c12pp .wk-seg button{min-height:46px;min-width:48px}.c12pp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12pp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GASES: GASES, TRIES: TRIES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-popcandy/pop-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
