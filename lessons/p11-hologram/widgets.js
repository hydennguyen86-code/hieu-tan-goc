/* Widget for p11-hologram: (1) what makes a picture look solid; (2) what is left to see after a mishap.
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
  /** kind game: k = 0 recorded fringes, 1 reflection in a clear sheet, 2 a different picture for each eye. after game: a = 0 whole scene but weaker, 1 part of the scene lost, 2 no image. */
  function found(c) { return c.game === 'kind' ? c.k : c.a; }
  var KIND = [q('Vân giao thoa', 'Interference fringes'), q('Ảnh phản chiếu', 'A reflection'), q('Mỗi mắt một hình', 'One picture per eye')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'kind', k: k, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var SHOWS = [
    g1('a1', 0, 0, 'Con chim lấp lánh trên thẻ ngân hàng', 'The shiny bird on a bank card', q('Vân được dập vào lá kim loại mỏng.', 'The fringes are stamped into thin foil.')),
    g1('a2', 2, 2, 'Phim 3D xem bằng kính ở rạp', 'A 3D film seen through cinema glasses', q('Bỏ kính ra là thấy hai hình chồng nhau.', 'Take the glasses off and two pictures overlap.')),
    g1('a3', 2, 2, 'Kính thực tế ảo đeo kín mắt', 'A virtual reality headset', q('Bên trong có hai hình đặt cạnh nhau.', 'Inside are two pictures side by side.')),
    g1('a4', 1, 1, 'Ca sĩ đã mất “hát” sau tấm màng trong đặt nghiêng', 'A late singer “performing” behind a tilted clear film', q('Màn hình giấu dưới sàn, màng hắt hình về phía khán giả.', 'A screen hidden below; the film throws it to the audience.')),
    g1('a5', 1, 1, 'Kim tự tháp nhựa đặt trên màn hình điện thoại', 'A plastic pyramid sitting on a phone screen', q('Bốn mặt nhựa hắt bốn hình phẳng.', 'Four plastic sides throw back four flat pictures.')),
    g1('a6', 0, 0, 'Tem bạc đổi màu trên hộp thuốc', 'A silver colour-changing seal on a medicine box', q('Nghiêng tem thì góc nhiễu xạ đổi theo.', 'Tilt it and the diffraction angle changes.'))
  ];
  var AFTER = [q('Vẫn cả cảnh, kém rõ hơn', 'Whole scene, less clear'), q('Mất một phần cảnh', 'Part of the scene is lost'), q('Không có hình nào', 'No image at all')];
  function g2(id, a, answer, vi, e, why) { return { id: id, game: 'after', a: a, opts: AFTER, answer: answer, ask: q(vi, e), why: why }; }
  var MISHAPS = [
    g2('b1', 2, 2, 'Bàn rung suốt lúc ghi toàn ảnh', 'The table shakes all through the recording', q('Vân sáng và tối chạy qua lại, nhoè hết.', 'Bright and dark fringes slide about and smear.')),
    g2('b2', 0, 0, 'Chỉ còn một góc tấm toàn ảnh', 'Just one corner of the hologram is left', q('Giống nhìn qua ô cửa sổ nhỏ hơn.', 'Like looking through a smaller window.')),
    g2('b3', 0, 0, 'Lấy bìa che nửa tấm toàn ảnh', 'Card covers half of the hologram', q('Nửa còn lại vẫn nhận sóng từ mọi điểm.', 'The other half still got waves from every point.')),
    g2('b4', 1, 1, 'Xé đôi tấm ảnh chụp cả lớp', 'A class photo is torn in two', q('Trên ảnh thường, mỗi chỗ chỉ giữ một điểm.', 'On a normal photo each spot keeps one point.')),
    g2('b5', 1, 1, 'Dán giấy lên bên trái màn hình tivi', 'Paper taped over the left of a TV', q('Phần bị che không có ở chỗ nào khác.', 'What is covered is nowhere else.')),
    g2('b6', 2, 2, 'Lúc ghi, quên bỏ tấm chắn tia chiếu vào vật', 'The beam to the object was left blocked while recording', q('Chỉ có một sóng thì không có gì để giao thoa.', 'With a single wave there is nothing to interfere.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'p11hg-t1', name: q('Hình nổi kiểu gì', 'What kind of 3D'), rule: q('Hình này nổi nhờ đâu?', 'What makes this look solid?'), cases: SHOWS },
    { id: 'after', task: 'p11hg-t2', name: q('Còn thấy gì', 'What is left to see'), rule: q('Lúc xem, con thấy gì?', 'What do you see when you look?'), cases: MISHAPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'kind') {
      if (n === 0) {
        s += '<rect x="90" y="36" width="220" height="200" fill="#fff" stroke="' + INK + '" stroke-width="9"/>';
        for (i = 0; i < 6; i += 1) s += '<rect x="' + (110 + i * 32) + '" y="50" width="15" height="172" fill="' + INK + '"/>';
        return s + '</g>';
      }
      if (n === 1) return s + path('M96,220 L250,50', BLUE, 10) + '<rect x="130" y="230" width="130" height="18" fill="' + INK + '"/>' + path('M190,218 V116 H322 M300,96 L322,116 L300,136', RED, 9) + '</g>';
      return s + '<circle cx="126" cy="138" r="58" fill="#fff" stroke="' + INK + '" stroke-width="9"/><circle cx="274" cy="138" r="58" fill="#fff" stroke="' + INK + '" stroke-width="9"/><circle cx="118" cy="138" r="24" fill="' + RED + '"/><circle cx="288" cy="138" r="24" fill="' + BLUE + '"/></g>';
    }
    s += '<rect x="80" y="40" width="240" height="194" fill="#e0f2fe" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 2) return s + path('M140,90 L260,186 M260,90 L140,186', RED, 13) + '</g>';
    if (n === 0) return s + '<path d="M116,166 H284 L256,208 H144 Z" fill="#94a3b8"/><path d="M194,66 V152 H134 Z" fill="#cbd5e1"/><path d="M208,82 V152 H258 Z" fill="#cbd5e1"/></g>';
    return s + '<path d="M200,166 H284 L256,208 H200 Z" fill="' + ORANGE + '"/><path d="M208,82 V152 H258 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M200,52 V222', RED, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-hologram-w', '.p11hg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11hg .wk-seg{flex-wrap:wrap}.p11hg .wk-seg button{min-height:46px;min-width:48px}.p11hg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11hg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHOWS: SHOWS, MISHAPS: MISHAPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-hologram/fringe-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
