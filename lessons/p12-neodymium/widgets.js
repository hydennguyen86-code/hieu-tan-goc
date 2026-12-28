/* Widget for p12-neodymium: (1) what changes the pull; (2) the right magnetic material.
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
  /** pull game: k = 0 stronger, 1 weaker, 2 unchanged. pick game: w = 0 rare earth, 1 soft iron, 2 ferrite. */
  function found(c) { return c.game === 'pull' ? c.k : c.w; }
  var PULLS = [q('Mạnh lên', 'Gets stronger'), q('Yếu đi', 'Gets weaker'), q('Không đổi', 'Stays the same')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'pull', k: k, opts: PULLS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Lấy nam châm vuốt cây kim nhiều lần, theo một chiều', 'Stroke a needle with a magnet many times, one way', q('Các miền từ trong kim dần quay cùng hướng.', 'The domains in the needle slowly line up.')),
    g1('a2', 2, 2, 'Đặt nam châm cạnh một miếng gỗ', 'Leave a magnet next to a piece of wood', q('Gỗ không xoay được miền từ nào.', 'Wood turns no domains.')),
    g1('a3', 2, 2, 'Sơn viên nam châm thành màu khác', 'Paint the magnet another colour', q('Lớp sơn không đụng tới bên trong.', 'Paint does not reach the inside.')),
    g1('a4', 1, 1, 'Đun nóng viên nam châm đất hiếm tới 200 °C', 'Heat a rare earth magnet to 200 °C', q('Nguyên tử rung mạnh, hàng lối rối dần.', 'Atoms shake hard and the lines get ragged.')),
    g1('a5', 1, 1, 'Ép nam châm vào một từ trường mạnh ngược chiều', 'Force the magnet into a strong field pointing the other way', q('Một số miền bị lật ngược.', 'Some domains are flipped over.')),
    g1('a6', 0, 0, 'Cho thanh thép vào cuộn dây có dòng điện lớn', 'Put a steel bar in a coil carrying a large current', q('Từ trường của cuộn dây kéo các miền về một phía.', 'The field of the coil pulls the domains one way.'))
  ];
  var KINDS = [q('Nam châm đất hiếm', 'Rare earth magnet'), q('Sắt non', 'Soft iron'), q('Nam châm gốm đen', 'Black ceramic magnet')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'pick', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g2('b1', 2, 2, 'Miếng dính tủ lạnh thật rẻ, không cần khoẻ', 'A very cheap fridge magnet that need not be strong', q('Loại này làm từ bột oxide sắt, giá rẻ.', 'It is made from iron oxide powder and costs little.')),
    g2('b2', 0, 0, 'Chiếc loa bé xíu nằm trong tai nghe', 'The tiny speaker in an earphone', q('Chỗ hẹp thì cần khoẻ mà nhỏ.', 'A tight space needs small and strong.')),
    g2('b3', 0, 0, 'Động cơ xe điện vừa nhẹ vừa khoẻ', 'A light, powerful motor for an electric car', q('Lực lớn trên mỗi gam.', 'A lot of force for each gram.')),
    g2('b4', 1, 1, 'Lõi cần cẩu điện: ngắt dòng là phải nhả hàng', 'The core of a crane magnet: cut the current and it must let go', q('Miền từ của nó rối lại ngay.', 'Its domains fall out of line at once.')),
    g2('b5', 1, 1, 'Lõi máy biến áp, đổi chiều trăm lần mỗi giây', 'A transformer core that flips a hundred times a second', q('Cần miền từ dễ xoay.', 'It needs domains that turn easily.')),
    g2('b6', 2, 2, 'Loa thùng to, giá rẻ, để ở chỗ nóng', 'A big cheap loudspeaker in a hot place', q('Có chỗ thì dùng cục to, và loại này chịu nóng khá.', 'With room to spare use a big one, and it stands heat well.'))
  ];
  var GAMES = [
    { id: 'pull', task: 'p12nd-t1', name: q('Mạnh hay yếu đi', 'Stronger or weaker'), rule: q('Lực hút sẽ ra sao?', 'What happens to the pull?'), cases: THINGS },
    { id: 'pick', task: 'p12nd-t2', name: q('Chọn đúng vật liệu', 'Pick the material'), rule: q('Nên dùng loại nào?', 'Which kind fits?'), cases: JOBS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ar(x, y, dx, dy, c) { var ex = x + dx, ey = y + dy; return path('M' + (x - dx) + ',' + (y - dy) + ' L' + ex + ',' + ey + ' M' + (ex - dx * 0.6 - dy * 0.5) + ',' + (ey - dy * 0.6 + dx * 0.5) + ' L' + ex + ',' + ey + ' L' + (ex - dx * 0.6 + dy * 0.5) + ',' + (ey - dy * 0.6 - dx * 0.5), c, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pull') {
      s += '<rect x="60" y="56" width="280" height="162" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + ar(116, 104, 26, 0, GREEN) + ar(200, 104, 26, 0, GREEN) + ar(284, 104, 26, 0, GREEN) + ar(116, 170, 26, 0, GREEN) + ar(200, 170, 26, 0, GREEN) + ar(284, 170, 26, 0, GREEN) + '</g>';
      if (n === 1) return s + ar(116, 104, 26, 0, RED) + ar(200, 104, 0, 26, RED) + ar(284, 104, -26, 0, RED) + ar(116, 170, 0, -26, RED) + ar(200, 170, -26, 0, RED) + ar(284, 170, 0, 26, RED) + '</g>';
      return s + path('M150,118 H250 M150,158 H250', BLUE, 18) + '</g>';
    }
    if (n === 0) return s + path('M160,96 Q160,34 200,34 Q240,34 240,96 M130,96 Q120,10 200,10 Q280,10 270,96', BLUE, 7) + '<ellipse cx="200" cy="176" rx="64" ry="22" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/><ellipse cx="200" cy="146" rx="64" ry="22" fill="#f1f5f9" stroke="' + INK + '" stroke-width="7"/></g>';
    if (n === 1) return s + '<rect x="90" y="110" width="220" height="50" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>' + path('M130,96 V174 M160,96 V174 M190,96 V174 M220,96 V174 M250,96 V174 M280,96 V174', ORANGE, 9) + '</g>';
    return s + '<circle cx="200" cy="138" r="86" fill="#334155" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="138" r="34" fill="#eff6ff" stroke="' + INK + '" stroke-width="8"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-neodymium-w', '.p12nd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12nd .wk-seg{flex-wrap:wrap}.p12nd .wk-seg button{min-height:46px;min-width:48px}.p12nd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12nd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, JOBS: JOBS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-neodymium/domain-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
