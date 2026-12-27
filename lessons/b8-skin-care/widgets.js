/* Widget for b8-skin-care: (1) is this pore open, blocked or sore, (2) what is behind a skin problem: a blocked pore, a fungus or a mite.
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

  var CHOICES = {
    open: q('Thông', 'Open'), plug: q('Bị bít', 'Blocked'), sore: q('Viêm', 'Sore'),
    pore: q('Lỗ bị bít', 'A blocked pore'), fungus: q('Nấm', 'A fungus'), mite: q('Cái ghẻ', 'A mite')
  };
  /* oil: 0 little, 1 a lot; closed: is the opening shut; germs: are there many bacteria inside. The state follows from closed and germs. */
  var PORES = [
    { id: 'p1', oil: 0, closed: false, germs: false, opts: ['open', 'sore', 'plug'], answer: 0, ask: q('Em bé 6 tuổi, da ít dầu, miệng lỗ hở. Lỗ này ra sao?', 'A 6-year-old, little oil, the opening is clear. How is this pore?'), why: q('Ít dầu, lối ra lại hở nên dầu chảy ra hết.', 'There is little oil and the way out is clear, so it all flows out.') },
    { id: 'p2', oil: 1, closed: true, germs: true, opts: ['plug', 'open', 'sore'], answer: 2, ask: q('Miệng lỗ kín đã lâu, vi khuẩn bên trong rất đông, bạch cầu đang kéo tới. Lỗ này ra sao?', 'The opening has been shut for a while, bacteria inside are many and white blood cells are arriving. How is this pore?'), why: q('Cơ thể đang chống vi khuẩn nên da đỏ và sưng.', 'The body is fighting the bacteria, so the skin is red and swollen.') },
    { id: 'p3', oil: 1, closed: true, germs: false, opts: ['open', 'sore', 'plug'], answer: 2, ask: q('Da nhiều dầu, tế bào chết dính lại ở miệng lỗ. Bên trong còn ít vi khuẩn. Lỗ này ra sao?', 'The skin is oily and dead cells stick in the opening. There are still few bacteria inside. How is this pore?'), why: q('Dầu và tế bào chết thành cái nút. Da chưa đỏ.', 'Oil and dead cells make a plug. The skin is not red yet.') },
    { id: 'p4', oil: 1, closed: false, germs: false, opts: ['sore', 'open', 'plug'], answer: 1, ask: q('Bạn 14 tuổi, da bóng dầu, nhưng miệng lỗ vẫn hở. Lỗ này ra sao?', 'A 14-year-old with shiny, oily skin, but the opening is still clear. How is this pore?'), why: q('Nhiều dầu chưa chắc đã có mụn. Miệng lỗ hở thì dầu vẫn ra được.', 'A lot of oil does not always mean a spot. With a clear opening the oil still gets out.') },
    { id: 'p5', oil: 1, closed: true, germs: true, opts: ['plug', 'sore', 'open'], answer: 1, ask: q('Hôm qua là một hạt trắng nhỏ. Hôm nay vi khuẩn trong đó đông lên, sờ vào thấy nóng và đau. Lỗ này ra sao?', 'Yesterday it was a tiny white bump. Today the bacteria inside have multiplied and it feels warm and sore. How is this pore?'), why: q('Nóng, đau, đỏ là dấu hiệu của viêm.', 'Warm, sore and red are signs of inflammation.') },
    { id: 'p6', oil: 1, closed: true, germs: false, opts: ['plug', 'open', 'sore'], answer: 0, ask: q('Diễn văn nghệ xong, lớp kem nền dày nằm trên mặt cả đêm, lấp miệng lỗ. Vi khuẩn chưa đông. Lỗ này ra sao?', 'After a school show, thick stage make-up stays on all night and fills the opening. There are few bacteria yet. How is this pore?'), why: q('Lối ra bị lấp. Tối về nên tẩy trang rồi rửa mặt nhẹ.', 'The way out is filled. Take make-up off in the evening and wash gently.') }
  ];
  var SIGNS = [
    { id: 's1', cause: 'fungus', opts: ['mite', 'fungus', 'pore'], answer: 1, ask: q('Trên cẳng tay có một vòng đỏ, ngứa, viền có vảy, ở giữa nhạt hơn. Nhiều khả năng do đâu?', 'On the forearm there is an itchy red ring with a scaly edge and a paler middle. What is probably behind it?'), why: q('Vòng đỏ có vảy là kiểu hay gặp của hắc lào.', 'A scaly red ring is a common look of ringworm.') },
    { id: 's2', cause: 'pore', opts: ['fungus', 'pore', 'mite'], answer: 1, ask: q('Trên mũi có nhiều chấm đen li ti, không ngứa, không đau. Nhiều khả năng do đâu?', 'There are many tiny black dots on the nose, with no itch and no pain. What is probably behind them?'), why: q('Đó là đầu đen, tức là nút dầu hở ra không khí.', 'Those are blackheads: oil plugs open to the air.') },
    { id: 's3', cause: 'mite', opts: ['mite', 'pore', 'fungus'], answer: 0, ask: q('Kẽ ngón tay và cổ tay nổi nốt nhỏ, đêm nào cũng ngứa dữ dội. Nhiều khả năng do đâu?', 'Small bumps between the fingers and on the wrists itch badly every night. What is probably behind them?'), why: q('Ngứa về đêm ở kẽ ngón tay, cổ tay là dấu hiệu hay gặp của ghẻ.', 'Night itching between the fingers and on the wrists is a common sign of scabies.') },
    { id: 's4', cause: 'fungus', opts: ['fungus', 'mite', 'pore'], answer: 0, ask: q('Con mèo rụng lông từng mảng. Ít lâu sau, da đầu bé có mảng tróc vảy, rụng tóc. Nhiều khả năng do đâu?', 'The cat loses fur in patches. Soon after, a child has a flaky patch on the scalp and hair falls out there. What is probably behind it?'), why: q('Nấm da lây được từ con vật. Nấm da đầu phải đi khám, mèo cũng cần thú y.', 'This fungus can pass from animals. On the scalp it needs a doctor, and the cat needs a vet.') },
    { id: 's5', cause: 'mite', opts: ['pore', 'fungus', 'mite'], answer: 2, ask: q('Soi kính lúp ở cổ tay thấy một đường ngắn, ngoằn ngoèo như đường hầm. Nhiều khả năng do đâu?', 'A magnifying glass on the wrist shows a short, wavy line like a tunnel. What is probably behind it?'), why: q('Đó là hang do con ve rất nhỏ đào trong da.', 'It is a burrow dug in the skin by a tiny mite.') },
    { id: 's6', cause: 'pore', opts: ['mite', 'fungus', 'pore'], answer: 2, ask: q('Lưng một bạn 14 tuổi có vài hạt trắng và vài nốt đỏ, không thành vòng, không ngứa. Nhiều khả năng do đâu?', 'A 14-year-old’s back has some white bumps and some red spots, in no ring and with no itch. What is probably behind them?'), why: q('Lưng có nhiều tuyến nhờn nên cũng hay nổi mụn.', 'The back has many oil glands, so it often gets spots too.') }
  ];
  var GAMES = [
    { id: 'pores', task: 'b8sc-t1', name: q('Lỗ này ra sao?', 'How is this pore?'), rule: q('Thông: miệng lỗ hở. Bị bít: miệng lỗ kín, da chưa đỏ. Viêm: vi khuẩn đã đông, da đỏ và sưng.', 'Open: the way out is clear. Blocked: it is shut, but the skin is not red. Sore: bacteria are many and the skin is red and swollen.'), cases: PORES },
    { id: 'signs', task: 'b8sc-t2', name: q('Do đâu mà ra?', 'What is behind it?'), rule: q('Lỗ bị bít thành hạt trắng, chấm đen hay nốt đỏ. Nấm hay mọc thành mảng có vảy. Cái ghẻ là con ve nhỏ đào hang trong da. Phải khám mới biết chắc.', 'A blocked pore gives white bumps, black dots or red spots. A fungus often makes scaly patches. The scabies mite is tiny and digs in the skin. Only a check-up can tell for sure.'), cases: SIGNS }
  ];
  var NEED = 4;
  function state(c) { return !c.closed ? 'open' : c.germs ? 'sore' : 'plug'; }

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  /* The slice of skin of lesson.js, in a 190 x 190 box. st: null before the guess. */
  function skin(oil, st) {
    var r = oil ? 17 : 9, sore = st === 'sore', y0 = sore ? 32 : 44, s = '';
    s += '<path d="' + (sore ? 'M0,44 H40 Q80,14 122,44 H190' : 'M0,44 H190') + ' V190 H0 Z" fill="#fde2cf" stroke="' + LINE + '" stroke-width="2"/>';
    if (sore) s += '<ellipse class="sore" cx="82" cy="92" rx="62" ry="50" fill="#fca5a5"/>';
    s += path('M90,104 H116', '#a16207', oil ? 14 : 8) + dot(122, 104 - r * 0.7, r, '#fde047', '#a16207') + dot(122, 104 + r * 0.7, r, '#fde047', '#a16207') + dot(122 + r, 104, r, '#fde047', '#a16207');
    s += '<path d="M70,' + y0 + ' V160 Q81,176 92,160 V' + y0 + '" fill="' + (oil ? '#fef08a' : '#fffbeb') + '" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M81,166 V88', '#44403c', 4);
    if (st === 'open') s += path('M81,88 L83,24', '#44403c', 4) + '<path class="flow" d="M76,40 q-14,-8 -26,0 M88,40 q14,-8 26,0" fill="none" stroke="#ca8a04" stroke-width="5"/>';
    if (st === 'plug' || sore) s += '<path class="plug" d="M70,' + (y0 - 2) + ' Q81,' + (y0 - 11) + ' 92,' + (y0 - 2) + ' V72 Q81,82 70,72 Z" fill="#fffbeb" stroke="#78350f" stroke-width="2.5"/>';
    if (sore) {
      [[78, 92, 30], [85, 108, -20], [77, 124, 80], [86, 138, 15], [78, 150, -40]].forEach(function (g) { s += '<rect class="germ" x="' + (g[0] - 7) + '" y="' + (g[1] - 3.5) + '" width="14" height="7" rx="3.5" transform="rotate(' + g[2] + ' ' + g[0] + ' ' + g[1] + ')" fill="#4ade80" stroke="#166534" stroke-width="1.5"/>'; });
      [[52, 82], [46, 112], [58, 134], [112, 66]].forEach(function (g) { s += dot(g[0], g[1], 9, '#ffffff', '#4338ca') + dot(g[0] - 1, g[1], 3.5, '#818cf8', '#4338ca'); });
    }
    return s;
  }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  function drawPore(c, open) {
    return '<g transform="translate(105 6)">' + (open ? skin(c.oil, state(c)) : skin(c.oil, null) + '<rect x="58" y="22" width="46" height="60" rx="8" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5" stroke-dasharray="5 4"/>') + '</g>' + (open ? '' : ask(186, 74));
  }
  /* What a strong lens would show: a plug, threads of a fungus, or a mite. */
  function drawSign(c, open) {
    var s = path('M262,164 L306,196', '#475569', 14) + '<circle class="lens" cx="200" cy="102" r="82" fill="' + (open ? '#fde2cf' : '#f1f5f9') + '" stroke="#475569" stroke-width="7"/>';
    if (!open) return s + ask(200, 117);
    if (c.cause === 'pore') return s + '<g class="found" data-cause="pore">' + path('M130,82 H176 M224,82 H270', LINE, 3) + '<path d="M176,82 V150 Q200,176 224,150 V82" fill="#fef08a" stroke="' + LINE + '" stroke-width="3"/><path d="M176,80 Q200,62 224,80 V112 Q200,126 176,112 Z" fill="#fffbeb" stroke="#78350f" stroke-width="3"/></g>';
    if (c.cause === 'fungus') return s + '<g class="found" data-cause="fungus">' + path('M136,124 Q170,96 200,106 Q232,116 264,84 M176,102 Q180,70 206,56 M214,106 Q222,138 250,146 M188,104 Q180,138 156,154 M206,56 l22,-6 M156,154 l8,14', '#7c3aed', 6) + dot(228, 50, 6, '#ddd6fe', '#7c3aed') + dot(250, 146, 6, '#ddd6fe', '#7c3aed') + dot(136, 124, 6, '#ddd6fe', '#7c3aed') + '</g>';
    return s + '<g class="found" data-cause="mite">' + path('M176,78 l-16,-18 M176,126 l-16,18 M222,74 l14,-18 M222,130 l14,18 M160,92 l-20,-6 M160,112 l-20,6', '#7c2d12', 5) + '<ellipse cx="200" cy="102" rx="42" ry="32" fill="#e7d3b0" stroke="#7c2d12" stroke-width="3"/>' + path('M184,90 q8,12 0,24 M202,88 q8,14 0,28', '#7c2d12', 2.5) + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.cause ? drawSign(c, open) : drawPore(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-skin-care-w', '.b8sc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sc .wk-seg{flex-wrap:wrap}.b8sc .wk-seg button{min-height:46px;min-width:48px}.b8sc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sc'), redraw = [];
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
    var pic = KL.svg.create(400, 204, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: CHOICES[now().opts[i]] };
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

  mount.model = { marks: marks, CHOICES: CHOICES, PORES: PORES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED, state: state };
  KL.registerWidget('b8-skin-care/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
