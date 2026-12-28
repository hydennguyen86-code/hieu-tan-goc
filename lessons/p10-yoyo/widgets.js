/* Widget for p10-yoyo: (1) where a yo-yo keeps its energy; (2) what a change does to its sleep.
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
  /** where game: k = 0 height, 1 spin, 2 lost as warmth. tune game: w = 0 sleeps longer, 1 shorter, 2 cannot climb. */
  function found(c) { return c.game === 'where' ? c.k : c.w; }
  var STORES = [q('Ở độ cao', 'In its height'), q('Ở chuyện quay', 'In its spin'), q('Thành hơi ấm rồi', 'Gone as warmth')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'where', k: k, opts: STORES, answer: answer, ask: q(vi, e), why: why }; }
  var MOMENTS = [
    g1('a1', 0, 0, 'Nằm trong tay giơ cao, sắp thả', 'In a raised hand, about to drop', q('Chưa quay, chưa rơi.', 'Not spinning, not falling yet.')),
    g1('a2', 2, 2, 'Treo im dưới đáy, hết quay', 'Hanging still at the bottom, spin gone', q('Ma sát đã lấy hết.', 'Friction has taken it all.')),
    g1('a3', 2, 2, 'Phần hụt đi sau mỗi lần lên xuống', 'The part missing after each trip', q('Trục, dây và không khí ấm lên chút xíu.', 'Axle, string and air warm up a tiny bit.')),
    g1('a4', 1, 1, 'Quay tít tại chỗ ở cuối dây', 'Whirring on the spot at the end of the string', q('Đã xuống thấp nhất mà vẫn quay nhanh.', 'It is at its lowest, yet spinning fast.')),
    g1('a5', 1, 1, 'Còn chút dây nữa là nhả hết', 'Just a little string left to unwind', q('Gần đáy, quay gần như nhanh nhất.', 'Near the bottom, spin is close to its peak.')),
    g1('a6', 0, 0, 'Vừa leo về tới tay, gần ngưng quay', 'Just back in the hand, spin nearly gone', q('Chuyện quay đã đổi lại thành độ cao.', 'Spin has been traded back for height.'))
  ];
  var TUNES = [q('Ngủ lâu hơn', 'Sleeps longer'), q('Ngủ ngắn hơn', 'Sleeps for less'), q('Không leo lên được', 'Cannot climb')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'tune', w: w, opts: TUNES, answer: answer, ask: q(vi, e), why: why }; }
  var CHANGES = [
    g2('b1', 2, 2, 'Dây đứt lúc đang quay ở đáy', 'The string snaps while it spins at the bottom', q('Không còn dây để cuốn.', 'There is no string left to wind.')),
    g2('b2', 0, 0, 'Gắn vòng kim loại nặng quanh vành', 'Heavy metal rings fitted round the rim', q('Khối lượng ở xa trục cất được nhiều hơn.', 'Mass far from the axle stores more.')),
    g2('b3', 0, 0, 'Lắp ổ bi trơn vào trục', 'A smooth ball bearing on the axle', q('Dây ít cọ vào trục hơn.', 'The string rubs the axle less.')),
    g2('b4', 1, 1, 'Dây dơ, sần, cọ mạnh vào trục', 'A dirty, rough string rubbing the axle', q('Ma sát ăn mất sức quay.', 'Friction eats the spin.')),
    g2('b5', 1, 1, 'Chỉ thả nhẹ thay vì ném mạnh', 'A gentle drop in place of a hard throw', q('Ban đầu được ít năng lượng hơn.', 'It starts out with less energy.')),
    g2('b6', 2, 2, 'Trục bôi dầu, giật dây cũng trượt', 'An oily axle that slips even when tugged', q('Dây phải bám được thì mới cuốn.', 'The string must grip before it can wind.'))
  ];
  var GAMES = [
    { id: 'where', task: 'p10yy-t1', name: q('Năng lượng ở đâu', 'Where is the energy'), rule: q('Lúc này phần lớn năng lượng nằm ở đâu?', 'Where is most of the energy now?'), cases: MOMENTS },
    { id: 'tune', task: 'p10yy-t2', name: q('Sửa yo-yo', 'Tune the yo-yo'), rule: q('Đổi như vầy thì yo-yo ra sao?', 'What does this change do to the yo-yo?'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wheel(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + INK + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'where') {
      if (n === 0) return s + wheel(150, 90, 44) + path('M60,240 H340', INK, 8) + path('M260,226 V56 M236,82 L260,56 L284,82', BLUE, 12) + '</g>';
      if (n === 1) return s + path('M200,20 V90', INK, 6) + wheel(200, 160, 48) + path('M126,186 Q104,130 146,92 M122,96 L146,92 L148,118', GREEN, 11) + path('M274,134 Q296,190 254,228 M278,224 L254,228 L252,202', GREEN, 11) + '</g>';
      return s + path('M200,20 V120', INK, 6) + wheel(200, 170, 44) + path('M96,200 Q80,176 96,152 Q112,128 96,104 M304,200 Q288,176 304,152 Q320,128 304,104', ORANGE, 11) + '</g>';
    }
    if (n === 0) return s + wheel(110, 140, 50) + '<rect x="190" y="112" width="160" height="56" rx="10" fill="' + GREEN + '" stroke="' + INK + '" stroke-width="8"/></g>';
    if (n === 1) return s + wheel(110, 140, 50) + '<rect x="190" y="112" width="160" height="56" rx="10" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/><rect x="194" y="116" width="40" height="48" fill="' + ORANGE + '"/></g>';
    return s + wheel(130, 170, 48) + path('M280,226 V56 M256,82 L280,56 L304,82', '#94a3b8', 12) + path('M236,110 L324,180', RED, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-yoyo-w', '.p10yy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10yy .wk-seg{flex-wrap:wrap}.p10yy .wk-seg button{min-height:46px;min-width:48px}.p10yy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10yy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MOMENTS: MOMENTS, CHANGES: CHANGES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-yoyo/spin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
