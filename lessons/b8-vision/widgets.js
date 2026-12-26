/* Widget for b8-vision: (1) where the rays meet for a given eyeball, lens and distance, (2) where a pair of glasses moves that place.
 * Every guess comes before its result; only the first guess of a case counts. Drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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

  var PLACES = { front: q('Trước màng lưới', 'In front of the retina'), on: q('Đúng màng lưới', 'Right on the retina'), behind: q('Sau màng lưới', 'Behind the retina') };
  /* len: eyeball length; near: a book close by (else a far mountain); round: shape of the lens */
  var ADJUST = [
    { id: 'e1', len: 'normal', opts: ['on', 'front', 'behind'], answer: 0, ask: q('Mắt bình thường nhìn ngọn núi ở xa, thể thuỷ tinh dẹt. Các tia gặp nhau ở đâu?', 'A normal eye looks at a far mountain with a flat lens. Where do the rays meet?'), why: q('Vật ở xa, thể thuỷ tinh dẹt là vừa đủ.', 'For a far object, a flat lens is just right.') },
    { id: 'e2', len: 'normal', near: true, opts: ['front', 'on', 'behind'], answer: 2, ask: q('Mắt đang nhìn núi, có người đưa quyển sách tới gần. Thể thuỷ tinh chưa kịp phồng. Các tia từ sách gặp nhau ở đâu?', 'The eye was looking at the mountain when a book is held up close. The lens has not changed yet. Where do rays from the book meet?'), why: q('Tia từ sách loe hơn nên gặp nhau muộn hơn. Mắt cần phồng thể thuỷ tinh lên.', 'Rays from the book spread more, so they meet later. The lens needs to get rounder.') },
    { id: 'e3', len: 'normal', round: true, opts: ['behind', 'on', 'front'], answer: 2, ask: q('Mắt bình thường vừa rời quyển sách, nhìn lên núi. Thể thuỷ tinh vẫn còn tròn. Các tia từ núi gặp nhau ở đâu?', 'A normal eye has just left the book and looks up at the mountain. The lens is still round. Where do rays from the mountain meet?'), why: q('Thể thuỷ tinh tròn bẻ tia mạnh, mà tia từ núi không loe nên gặp nhau sớm.', 'A round lens bends strongly, and rays from the mountain do not spread, so they meet early.') },
    { id: 'e4', len: 'normal', near: true, round: true, opts: ['behind', 'on', 'front'], answer: 1, ask: q('Mắt bình thường đang đọc sách ở gần, thể thuỷ tinh đã phồng tròn. Các tia gặp nhau ở đâu?', 'A normal eye is reading a near book and its lens has become round. Where do the rays meet?'), why: q('Tia loe hơn nhưng thể thuỷ tinh cũng bẻ mạnh hơn, vừa khớp với nhau.', 'The rays spread more, but the lens also bends more, and the two match.') },
    { id: 'e5', len: 'long', opts: ['on', 'front', 'behind'], answer: 1, ask: q('Cầu mắt này dài hơn bình thường, đang nhìn núi. Thể thuỷ tinh đã dẹt hết mức. Các tia gặp nhau ở đâu?', 'This eyeball is longer than normal and looks at the mountain. The lens is as flat as it can be. Where do the rays meet?'), why: q('Tia vẫn gặp nhau ở chỗ cũ, nhưng màng lưới đã lùi xa ra sau.', 'The rays meet in the same place as before, but the retina is further back.') },
    { id: 'e6', len: 'short', opts: ['behind', 'on', 'front'], answer: 0, ask: q('Cầu mắt này ngắn hơn bình thường, đang nhìn núi. Thể thuỷ tinh dẹt. Các tia gặp nhau ở đâu?', 'This eyeball is shorter than normal and looks at the mountain. The lens is flat. Where do the rays meet?'), why: q('Màng lưới ở gần quá, tia tới nơi mà chưa gặp nhau.', 'The retina is too near; the rays arrive before they meet.') }
  ];
  /* off: steps from the retina before glasses (minus = in front); move: steps the glasses move the focus (plus = back) */
  var GLASSES = [
    { id: 'g1', len: 'long', off: -2, move: 1, opts: ['on', 'front', 'behind'], answer: 1, ask: q('Khi chưa đeo kính, điểm hội tụ ở trước màng lưới 2 vạch. Đeo kính phân kì dời 1 vạch thì điểm ấy nằm ở đâu?', 'Without glasses the focus is 2 marks in front of the retina. Diverging glasses move it 1 mark. Where is it now?'), why: q('Kính này yếu quá, điểm hội tụ còn thiếu 1 vạch nên nhìn xa vẫn mờ.', 'These glasses are too weak. The focus is still 1 mark short, so far things stay blurred.') },
    { id: 'g2', len: 'long', off: -2, move: 2, opts: ['on', 'behind', 'front'], answer: 0, ask: q('Khi chưa đeo kính, điểm hội tụ ở trước màng lưới 2 vạch. Đeo kính phân kì dời 2 vạch thì điểm ấy nằm ở đâu?', 'Without glasses the focus is 2 marks in front of the retina. Diverging glasses move it 2 marks. Where is it now?'), why: q('Vừa khớp. Đây là kính đúng số cho mắt này.', 'A perfect match. These are the right glasses for this eye.') },
    { id: 'g3', len: 'short', off: 1, move: -1, opts: ['on', 'front', 'behind'], answer: 0, ask: q('Khi chưa đeo kính, điểm hội tụ ở sau màng lưới 1 vạch. Đeo kính hội tụ dời 1 vạch thì điểm ấy nằm ở đâu?', 'Without glasses the focus is 1 mark behind the retina. Converging glasses move it 1 mark. Where is it now?'), why: q('Kính hội tụ gom tia, kéo điểm hội tụ ra trước vừa đúng 1 vạch.', 'Converging glasses gather the rays and pull the focus forward by just 1 mark.') },
    { id: 'g4', len: 'short', off: 1, move: 1, opts: ['on', 'front', 'behind'], answer: 2, ask: q('Khi chưa đeo kính, điểm hội tụ ở sau màng lưới 1 vạch. Đeo nhầm kính phân kì dời 1 vạch thì điểm ấy nằm ở đâu?', 'Without glasses the focus is 1 mark behind the retina. By mistake this person puts on diverging glasses that move it 1 mark. Where is it now?'), why: q('Đeo nhầm loại kính, điểm hội tụ càng đi xa màng lưới.', 'With the wrong kind of glasses, the focus goes even further from the retina.') },
    { id: 'g5', len: 'long', off: -1, move: 2, opts: ['on', 'front', 'behind'], answer: 2, ask: q('Khi chưa đeo kính, điểm hội tụ ở trước màng lưới 1 vạch. Mượn kính phân kì của bạn dời 2 vạch thì điểm ấy nằm ở đâu?', 'Without glasses the focus is 1 mark in front of the retina. A friend’s diverging glasses move it 2 marks. Where is it now?'), why: q('Kính của bạn quá mạnh với mắt này nên đẩy điểm hội tụ quá màng lưới.', 'The friend’s glasses are too strong for this eye and push the focus past the retina.') },
    { id: 'g6', len: 'normal', off: 0, move: -1, opts: ['on', 'front', 'behind'], answer: 1, ask: q('Mắt này nhìn xa vốn đã rõ. Đeo thử kính hội tụ của bà, dời 1 vạch, thì điểm hội tụ nằm ở đâu?', 'This eye already sees far things clearly. With Grandma’s converging glasses, which move the focus 1 mark, where is it now?'), why: q('Mắt đang tốt mà đeo kính của người khác thì nhìn xa lại thành mờ.', 'A good eye behind someone else’s glasses sees far things blurred.') }
  ];
  var GAMES = [
    { id: 'adjust', task: 'b8vs-t1', name: q('Mắt tự chỉnh', 'The eye adjusts'), rule: q('Thể thuỷ tinh càng tròn, tia gặp nhau càng sớm. Vật càng gần, tia tới mắt càng loe.', 'The rounder the lens, the earlier the rays meet. The nearer the object, the more its rays spread.'), cases: ADJUST },
    { id: 'glasses', task: 'b8vs-t2', name: q('Đeo thử kính', 'Try on glasses'), rule: q('Kính phân kì đẩy điểm hội tụ ra sau. Kính hội tụ kéo điểm ấy ra trước. Vòng tròn tím là điểm hội tụ khi chưa đeo kính.', 'Diverging glasses push the focus back. Converging glasses pull it forward. The purple ring is the focus without glasses.'), cases: GLASSES }
  ];
  var NEED = 4;

  var LINE = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8', RAY = '#b45309', STEP = 22, HALF = { normal: 78, long: 92, short: 64 };
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  var H2 = 22, NORMAL = 78, LONG = 92, SHORT = 64;
  function glass(kind, x, cy) {
    var a = kind === 'conc' ? 11 : 3, b = kind === 'conc' ? 11 : -10;
    return '<path class="glass" data-k="' + kind + '" d="M' + (x - a) + ',' + (cy - 44) + ' H' + (x + a) + ' Q' + (x + a - b * 1.5) + ',' + cy + ' ' + (x + a) + ',' + (cy + 44) + ' H' + (x - a) + ' Q' + (x - a + b * 1.5) + ',' + cy + ' ' + (x - a) + ',' + (cy - 44) + ' Z" fill="#bae6fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
  }
  function eye(o) {
    var cy = o.cy, xf = o.xf, rx = o.rx || NORMAL, ry = 66, xr = xf + 2 * rx, xl = xf + 32, xc = xf - 6, d = xl - xc, L = (o.hide ? xr : o.fx) - xl, xg = o.xg || xf - 60, x0 = o.x0 || 14, h2 = o.h2 || H2;
    var a2 = h2 / L, sig = o.glass === 'conc' ? 0.09 : o.glass === 'conv' ? -0.09 : 0, hc, s = '';
    if (o.src) hc = h2 * (1 + 2 * d / (3 * L)) / (1 + d / (3 * (xc - o.src))); else hc = h2 + d * (2 * a2 / 3 - sig / 3);
    s += '<ellipse class="ball" cx="' + (xf + rx) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff7ed" stroke="' + LINE + '" stroke-width="3"/>';
    s += '<path class="cornea" d="M' + (xf + 10) + ',' + (cy - 36) + ' Q' + (xf - 30) + ',' + cy + ' ' + (xf + 10) + ',' + (cy + 36) + '" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>';
    s += path('M' + (xf + 22) + ',' + (cy - 44) + ' V' + (cy - 27) + ' M' + (xf + 22) + ',' + (cy + 44) + ' V' + (cy + 27), '#7c2d12', 6);
    s += '<ellipse class="lens" cx="' + xl + '" cy="' + cy + '" rx="' + (o.round ? 14 : 7) + '" ry="28" fill="#c7d2fe" stroke="#4338ca" stroke-width="2.5"/>' + (o.ghost ? '<ellipse cx="' + xl + '" cy="' + cy + '" rx="6" ry="31" fill="none" stroke="#4338ca" stroke-width="1.5" stroke-dasharray="4 3"/>' : '');
    var p = [];
    for (var i = -10; i <= 10; i++) { var t = i * 0.085; p.push(n1(xf + rx + (rx - 3) * Math.cos(t)) + ',' + n1(cy + (ry - 3) * Math.sin(t))); }
    s += '<polyline class="retina" points="' + p.join(' ') + '" fill="none" stroke="#ea580c" stroke-width="6"/>';
    if (o.glass) s += glass(o.glass, xg, cy);
    [-1, 1].forEach(function (k) {
      var hg = hc - sig * (xc - xg), end = Math.min(o.fx, xr), ye = h2 * (1 - (xr - xl) / L);
      if (o.hide) { s += path((o.src ? 'M' + o.src + ',' + cy : 'M' + x0 + ',' + n1(cy + k * hg) + (o.glass ? ' L' + xg + ',' + n1(cy + k * hg) : '')) + ' L' + xc + ',' + n1(cy + k * hc), RAY, 3); return; }
      var start = o.src ? 'M' + o.src + ',' + cy : 'M' + x0 + ',' + n1(cy + k * hg) + (o.glass ? ' L' + xg + ',' + n1(cy + k * hg) : '');
      s += '<path class="ray" d="' + start + ' L' + xc + ',' + n1(cy + k * hc) + ' L' + xl + ',' + n1(cy + k * h2) + ' L' + (o.fx < xr ? o.fx + ',' + cy + ' L' : '') + xr + ',' + n1(cy + k * ye) + '" fill="none" stroke="' + (o.ray || RAY) + '" stroke-width="3"' + (o.dash ? ' stroke-dasharray="8 4"' : '') + '/>';
      if (o.fx > end) s += path('M' + xr + ',' + n1(cy + k * ye) + ' L' + o.fx + ',' + cy, RAY, 2, ' stroke-dasharray="4 3"');
    });
    if (o.hide) return s;
    return s + '<circle class="focus" cx="' + o.fx + '" cy="' + cy + '" r="6" fill="' + (o.fx > xr ? '#ffffff' : RED) + '" stroke="' + RED + '" stroke-width="3"/>';
  }

  function mountain() { return '<path d="M4,132 L30,72 L44,98 L56,82 L78,132 Z" fill="#86efac" stroke="#166534" stroke-width="3"/>'; }
  function book(x, cy) { return '<path d="M' + x + ',' + (cy - 34) + ' q-16,-8 -30,0 v68 q14,-8 30,0 z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + (x - 23) + ',' + (cy - 18) + ' h16 M' + (x - 23) + ',' + (cy - 6) + ' h16 M' + (x - 23) + ',' + (cy + 6) + ' h16', LINE, 2.5); }
  /** Where the rays meet, in steps from the retina: minus = in front. */
  function steps(c) { return c.off === undefined ? { front: -2, on: 0, behind: 1.5 }[c.opts[c.answer]] : c.off + c.move; }
  function draw(c, open) {
    var s = '<rect width="400" height="200" rx="16" fill="#f8fafc"/>', worn = c.off !== undefined, xf = worn ? 140 : 156, xr = xf + 2 * HALF[c.len], cy = 102;
    var o = { xf: xf, rx: HALF[c.len], cy: cy, fx: xr + STEP * steps(c), round: !!c.round, hide: !open, x0: worn ? 14 : 92 };
    if (c.near) o.src = 64;
    if (worn) { o.glass = c.move > 0 ? 'conc' : 'conv'; o.xg = 70; }
    if (!worn) s += c.near ? book(60, cy) : mountain();
    s += eye(o);
    if (worn) {
      for (var k = -3; k <= 2; k++) s += path('M' + (xr + STEP * k) + ',' + (cy - 9) + ' v18', LINE, 2);
      s += '<circle class="old" cx="' + (xr + STEP * c.off) + '" cy="' + cy + '" r="7" fill="#ffffff" stroke="#6d28d9" stroke-width="3"/>';
      if (open) s += '<circle class="focus" cx="' + o.fx + '" cy="' + cy + '" r="6" fill="' + RED + '" stroke="' + RED + '" stroke-width="3"/>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-vision-w', '.b8vs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vs .wk-seg{flex-wrap:wrap}.b8vs .wk-seg button{min-height:46px;min-width:48px}.b8vs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vs'), redraw = [];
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
    var pic = KL.svg.create(400, 200, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: PLACES[now().opts[i]] };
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

  mount.model = { marks: marks, PLACES: PLACES, ADJUST: ADJUST, GLASSES: GLASSES, GAMES: GAMES, NEED: NEED, steps: steps };
  KL.registerWidget('b8-vision/focus-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
