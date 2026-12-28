/* Widget for b11-bruise: (1) what makes the colour; (2) what to do.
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
  /** colour game: k = 0 trapped blood, 1 leftovers of the clean-up, 2 not a bruise. care game: w = 0 look after it at home, 1 tell an adult and see a doctor, 2 call 115. */
  function found(c) { return c.game === 'colour' ? c.k : c.w; }
  var WAYS = [q('Máu còn kẹt dưới da', 'Blood still trapped'), q('Chất còn lại khi dọn máu', 'Leftovers of the clean-up'), q('Không phải vết bầm', 'Not a bruise')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'colour', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var SPOTS = [
    g1('a1', 0, 0, 'Mảng tím sẫm sau khi va vào cạnh giường', 'A dark purple patch after hitting the bed frame', q('Máu mới tràn ra khỏi mạch.', 'Blood has just left the vessels.')),
    g1('a2', 2, 2, 'Nốt ruồi nâu', 'A brown mole', q('Đó là chỗ tế bào sắc tố tụ lại.', 'That is a cluster of pigment cells.')),
    g1('a3', 2, 2, 'Vết mực bút bi trên tay', 'Ballpoint ink on the hand', q('Rửa xà phòng là phai.', 'Soap will fade it.')),
    g1('a4', 1, 1, 'Vệt vàng nhạt ở chỗ va hồi tuần trước', 'A pale yellow stain where you were hit last week', q('Heme đã bị biến thành chất màu vàng.', 'The heme has become a yellow substance.')),
    g1('a5', 1, 1, 'Mảng hơi xanh lá ở chỗ va mấy hôm trước', 'A greenish patch where you were hit days ago', q('Heme vừa bị mở vòng thành chất màu xanh lá.', 'The heme ring has been opened into a green substance.')),
    g1('a6', 0, 0, 'Móng chân đen sau khi bị đồ rơi trúng', 'A black toenail after something fell on it', q('Máu kẹt giữa móng và da.', 'Blood is trapped between nail and skin.'))
  ];
  var MEANS = [q('Tự chăm ở nhà', 'Look after it at home'), q('Kể người lớn, đi khám', 'Tell an adult, see a doctor'), q('Gọi 115 ngay', 'Call 115 at once')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g2('b1', 2, 2, 'Té xe đập đầu, gọi không tỉnh', 'Fell off a bike onto the head and will not wake', q('Không tự ý xốc người ấy dậy.', 'Do not pull the person up.')),
    g2('b2', 0, 0, 'Va đầu gối vào ghế, bầm bằng đồng xu, đi lại bình thường', 'Knee hit a chair: a coin-sized bruise, walking is fine', q('Vết nhỏ như vậy sẽ tự tan.', 'A small one like this clears by itself.')),
    g2('b3', 0, 0, 'Bầm nhỏ ở cẳng chân sau trận bóng', 'A small shin bruise after a football match', q('Chỗ hay va, có lí do rõ ràng.', 'A spot that often gets knocked, with a clear reason.')),
    g2('b4', 1, 1, 'Bầm nhiều nơi mà không nhớ va vào đâu', 'Bruises all over with no memory of any knock', q('Có thể máu đang khó đông.', 'The blood may be slow to clot.')),
    g2('b5', 1, 1, 'Hai tuần rồi mà chỗ bầm sưng to thêm', 'Two weeks on, the bruise is swelling more', q('Đáng lẽ lúc này nó phải nhỏ đi.', 'It should be shrinking by now.')),
    g2('b6', 2, 2, 'Ngã từ cao, bụng bầm, đau dữ, mặt tái', 'Fell from a height: bruised belly, great pain, pale face', q('Có thể đang chảy máu bên trong.', 'There may be bleeding inside.'))
  ];
  var GAMES = [
    { id: 'colour', task: 'b11vb-t1', name: q('Màu này từ đâu', 'What makes this colour'), rule: q('Màu ấy là do cái gì?', 'What is behind this colour?'), cases: SPOTS },
    { id: 'care', task: 'b11vb-t2', name: q('Nên làm gì', 'What should you do'), rule: q('Gặp chuyện này thì làm sao?', 'What is the right thing here?'), cases: CARES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function blob(c1, c2) { return '<path d="M112,140 Q108,76 180,72 Q262,60 286,120 Q302,186 228,204 Q130,216 112,140 Z" fill="' + c1 + '" stroke="' + INK + '" stroke-width="6"/><path d="M156,140 Q156,108 200,106 Q244,106 244,140 Q240,172 200,172 Q158,172 156,140 Z" fill="' + c2 + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff1e6"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'colour') {
      if (n === 0) return s + blob('#a78bfa', '#5b21b6') + '</g>';
      if (n === 1) return s + blob('#fde68a', '#86efac') + '</g>';
      return s + '<circle cx="200" cy="137" r="58" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/>' + path('M132,205 L268,69', RED, 14) + '</g>';
    }
    if (n === 0) return s + '<path d="M102,142 L200,62 L298,142 V214 H102 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="8"/><rect x="178" y="158" width="44" height="56" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/></g>';
    if (n === 1) return s + path('M148,64 V110 Q148,156 194,156 Q240,156 240,110 V64 M194,156 V186 Q194,218 232,218 Q270,218 270,186', BLUE, 14) + '<circle cx="270" cy="168" r="18" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/></g>';
    return s + '<rect x="84" y="86" width="232" height="104" rx="22" fill="' + RED + '" stroke="' + INK + '" stroke-width="8"/>' + big(200, 160, '115', '#ffffff', 64) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-bruise-w', '.b11vb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11vb .wk-seg{flex-wrap:wrap}.b11vb .wk-seg button{min-height:46px;min-width:48px}.b11vb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11vb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPOTS: SPOTS, CARES: CARES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-bruise/colour-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
