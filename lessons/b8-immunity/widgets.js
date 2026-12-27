/* Widget for b8-immunity: (1) which antibody fits the antigen on a germ, (2) how the antibody level will rise.
 * Every guess comes before its result; only the first guess of a case counts. */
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

  /* Outline of each antigen, hanging down from the surface: 36 wide, 26 deep, x from -18 to 18. */
  var SHAPES = {
    tri: [[-18, 0], [0, 26], [18, 0]],
    sq: [[-18, 0], [-18, 26], [18, 26], [18, 0]],
    round: [[-18, 0], [-16, 10], [-11, 19], [-6, 24], [0, 26], [6, 24], [11, 19], [16, 10], [18, 0]],
    zig: [[-18, 0], [-9, 26], [0, 6], [9, 26], [18, 0]],
    left: [[-18, 0], [-18, 26], [18, 0]],
    right: [[-18, 0], [18, 26], [18, 0]]
  };
  /* out: antigens on the outside of the germ; inside: a part hidden under the shell; opts: what antibodies 1, 2, 3 fit. */
  var FITS = [
    { id: 'f1', out: ['tri', 'tri'], opts: ['tri', 'sq', 'round'], answer: 0, ask: q('Mầm bệnh này có gai nhọn. Kháng thể nào bám được?', 'This germ has pointed spikes. Which antibody can attach?'), why: q('Khe của kháng thể 1 ôm khít gai nhọn.', 'The slot of antibody 1 fits the pointed spike closely.') },
    { id: 'f2', out: ['left', 'left'], opts: ['tri', 'right', 'left'], answer: 2, ask: q('Gai của mầm bệnh này lệch về một bên. Kháng thể nào bám được?', 'The spikes of this germ lean to one side. Which antibody can attach?'), why: q('Khe số 2 lệch ngược bên, khe số 1 nhọn ở giữa. Chỉ khe số 3 khớp.', 'Slot 2 leans the other way and slot 1 is pointed in the middle. Only slot 3 fits.') },
    { id: 'f3', out: ['zig', 'zig'], opts: ['left', 'tri', 'zig'], answer: 2, ask: q('Gai của mầm bệnh này có hai đỉnh. Kháng thể nào bám được?', 'The spikes of this germ have two tips. Which antibody can attach?'), why: q('Phải có khe hai đỉnh mới ôm hết gai này.', 'Only a slot with two tips can hold this spike.') },
    { id: 'f4', out: ['round', 'round'], inside: 'sq', opts: ['sq', 'round', 'tri'], answer: 1, ask: q('Mầm bệnh này có gai tròn ở ngoài và một phần vuông nằm kín bên trong vỏ. Kháng thể nào bám được khi vỏ còn nguyên?', 'This germ has round spikes outside and a square part shut inside its shell. Which antibody can attach while the shell is whole?'), why: q('Kháng thể 1 khớp phần vuông, nhưng phần ấy nằm trong vỏ nên không chạm tới được.', 'Antibody 1 fits the square part, but that part is inside the shell and out of reach.') },
    { id: 'f5', out: ['right', 'sq'], opts: ['tri', 'sq', 'round'], answer: 1, ask: q('Mầm bệnh này có hai loại gai khác nhau. Kháng thể nào bám được?', 'This germ has two different kinds of spike. Which antibody can attach?'), why: q('Khớp với một trong hai loại gai là đã bám được.', 'Fitting one of the two kinds is enough to attach.') },
    { id: 'f6', out: ['sq', 'sq'], opts: ['sq', 'zig', 'tri'], answer: 0, ask: q('Năm ngoái virus này có gai nhọn, năm nay gai đã thành vuông. Kháng thể nào bám được virus năm nay?', 'Last year this virus had pointed spikes; this year they are square. Which antibody can attach to this year’s virus?'), why: q('Kháng thể 3 khớp gai năm ngoái. Gai đã đổi nên nó không bám được nữa.', 'Antibody 3 fits last year’s spike. The spike has changed, so it can no longer attach.') }
  ];
  var KINDS = { fast: q('Tăng nhanh, lên cao', 'Rises fast and high'), slow: q('Tăng chậm, lên thấp', 'Rises slowly and stays low'), flat: q('Gần như không tăng', 'Hardly rises at all') };
  var RISES = [
    { id: 'r1', opts: ['slow', 'fast', 'flat'], answer: 1, ask: q('Hà từng mắc thuỷ đậu. Hôm nay virus thuỷ đậu lại vào cơ thể Hà. Kháng thể chống thuỷ đậu sẽ thế nào?', 'Hà once had chickenpox. Today the chickenpox virus gets into Hà’s body again. What happens to the antibodies against chickenpox?'), why: q('Tế bào nhớ từ lần trước bắt tay vào việc ngay.', 'Memory cells from the first time start work at once.') },
    { id: 'r2', opts: ['slow', 'flat', 'fast'], answer: 0, ask: q('Phong từng mắc thuỷ đậu nhưng chưa gặp virus quai bị và chưa tiêm vaccine quai bị. Hôm nay virus quai bị vào cơ thể. Kháng thể chống quai bị sẽ thế nào?', 'Phong has had chickenpox but has never met the mumps virus or had a mumps vaccine. Today the mumps virus gets in. What happens to the antibodies against mumps?'), why: q('Trí nhớ về thuỷ đậu không giúp được gì với quai bị. Đây là lần gặp đầu.', 'Memory of chickenpox does not help with mumps. This is a first meeting.') },
    { id: 'r3', opts: ['flat', 'slow', 'fast'], answer: 0, ask: q('Tay Lan lành lặn, dính bụi có vi khuẩn. Lan rửa tay sạch ngay. Kháng thể chống vi khuẩn ấy sẽ thế nào?', 'Lan’s hands have no cuts. They get dust with bacteria on them, and Lan washes them at once. What happens to the antibodies against those bacteria?'), why: q('Vi khuẩn bị da chặn lại, không vào trong nên cơ thể không cần làm thêm kháng thể.', 'The skin kept the bacteria out, so the body has no need to make more antibodies.') },
    { id: 'r4', opts: ['flat', 'slow', 'fast'], answer: 2, ask: q('Minh chưa từng mắc sởi nhưng đã tiêm đủ vaccine sởi. Hôm nay virus sởi vào cơ thể Minh. Kháng thể chống sởi sẽ thế nào?', 'Minh has never had measles but has had all the measles vaccine doses. Today the measles virus gets in. What happens to the antibodies against measles?'), why: q('Cơ thể Minh đã tập với vaccine nên có sẵn tế bào nhớ.', 'Minh’s body practised with the vaccine, so memory cells are ready.') },
    { id: 'r5', opts: ['fast', 'flat', 'slow'], answer: 2, ask: q('Giả sử năm ngoái An mắc một loại virus. Năm nay virus ấy có gai đã đổi hẳn, rồi vào cơ thể An. Kháng thể khớp với gai mới sẽ thế nào?', 'Suppose An caught a virus last year. This year its spikes have changed completely and it gets into An’s body. What happens to the antibodies that fit the new spikes?'), why: q('Gai mới là gương mặt lạ, tế bào nhớ cũ không nhận ra.', 'The new spike is a strange face; the old memory cells do not know it.') },
    { id: 'r6', opts: ['fast', 'flat', 'slow'], answer: 1, ask: q('Virus dính vào lớp nhầy trong mũi Nam. Nam hắt hơi vào khăn giấy, virus ra hết. Kháng thể trong máu của Nam sẽ thế nào?', 'A virus sticks to the mucus in Nam’s nose. Nam sneezes into a tissue and all of it comes out. What happens to the antibodies in Nam’s blood?'), why: q('Lớp nhầy đã giữ virus lại, virus chưa vào được bên trong.', 'The mucus held the virus back, so it never got inside.') }
  ];
  var GAMES = [
    { id: 'fit', task: 'b8im-t1', name: q('Tìm kháng thể khớp', 'Find the antibody that fits'), cases: FITS },
    { id: 'rise', task: 'b8im-t2', name: q('Đoán đường kháng thể', 'Guess the antibody curve'), cases: RISES }
  ];
  var NEED = 4;

  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#b91c1c';
  function pts(list, x, y) { return list.map(function (p) { return (x + p[0]) + ',' + (y + p[1]); }).join(' '); }
  function spike(kind, x, y, cls) { return '<polygon class="' + (cls || 'spike') + '" data-s="' + kind + '" points="' + pts(SHAPES[kind], x, y) + '" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>'; }
  /** An antibody whose slot (an open cut in its head) has the given shape. y = top of the head. */
  function antibody(kind, x, y, on, name) {
    var slot = SHAPES[kind].map(function (p) { return [p[0], p[1]]; });
    var d = 'M' + (x - 30) + ',' + y + ' L' + slot.map(function (p) { return (x + p[0]) + ',' + (y + p[1]); }).join(' L') + ' L' + (x + 30) + ',' + y + ' V' + (y + 40) + ' H' + (x - 30) + ' Z';
    return '<path class="ab' + (on ? ' on' : '') + '" data-s="' + kind + '" d="' + d + '" fill="' + (on ? '#60a5fa' : '#bfdbfe') + '" stroke="' + BLUE + '" stroke-width="' + (on ? 4 : 2.5) + '"/><path d="M' + x + ',' + (y + 40) + ' v22" stroke="' + BLUE + '" stroke-width="7"/>' +
      (name ? KL.svg.t(x, y + 90, name, name, { size: 23, weight: 700, fill: INK }) : '');
  }
  function drawFit(c, open) {
    var s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/><path class="germ" d="M24,16 H376 V74 Q376,84 366,84 H34 Q24,84 24,74 Z" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>';
    if (c.inside) s += spike(c.inside, 200, 34, 'inside');
    var at = [110, 290], used = -1;
    at.forEach(function (x, i) { s += spike(c.out[i], x, 84); if (c.out[i] === c.opts[c.answer] && used < 0) used = i; });
    c.opts.forEach(function (k, i) { if (!(open && i === c.answer)) s += antibody(k, 80 + 120 * i, 168, false, String(i + 1)); });
    if (open) s += antibody(c.opts[c.answer], at[used], 88, true, '') ;
    return s;
  }
  function drawRise(c, open) {
    var kind = c.opts[c.answer], s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/><path d="M50,58 V212 H380" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      KL.svg.t(20, 30, 'lượng kháng thể', 'antibody level', { size: 22, weight: 700, fill: INK, anchor: 'start' }) + KL.svg.t(384, 238, 'thời gian', 'time', { size: 22, weight: 700, fill: INK, anchor: 'end' });
    if (!open) return s + '<rect class="blank" x="80" y="82" width="280" height="112" rx="10" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>';
    var p = [], i;
    for (i = 0; i <= 60; i++) p.push((50 + 5.4 * i).toFixed(1) + ',' + (208 - level(kind, i / 60)).toFixed(1));
    return s + '<path class="curve" data-k="' + kind + '" d="M' + p.join(' L') + '" fill="none" stroke="' + BLUE + '" stroke-width="6"/>';
  }
  /** Height of the curve (0 to 140) at time t (0 to 1). */
  function level(kind, t) {
    if (kind === 'flat') return 4;
    if (kind === 'fast') return 4 + 132 * (1 - Math.exp(-Math.pow(t / 0.2, 3))) * (1 - 0.25 * t);
    return 4 + 40 * Math.pow(t / 0.65, 6) * Math.exp(6 * (1 - t / 0.65));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-immunity-w', '.b8im .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8im .wk-seg{flex-wrap:wrap}.b8im .wk-seg button{min-height:46px;min-width:48px}.b8im .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8im'), redraw = [];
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
    var pic = KL.svg.create(400, 270, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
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
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game], n = i + 1;
      return { pressed: !!s && s.pick === i, label: st.game ? KINDS[now().opts[i]] : q('Kháng thể ' + n, 'Antibody ' + n) };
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
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = (st.game ? drawRise : drawFit)(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, SHAPES: SHAPES, KINDS: KINDS, FITS: FITS, RISES: RISES, GAMES: GAMES, NEED: NEED, level: level };
  KL.registerWidget('b8-immunity/meet-germ', mount);
})(typeof window !== 'undefined' ? window : globalThis);
