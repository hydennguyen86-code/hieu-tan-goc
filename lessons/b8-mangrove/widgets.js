/* Widget for b8-mangrove: (1) compared with a model forest, does this one weaken the waves more, the same or less;
 * (2) plant here, leave it to regrow, or is it a place where seedlings die. Every guess comes before its result; only the first guess of a case counts.
 * All cases are made up; the pictures are not to scale. */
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

  /* Value: the waves behind this forest are weakened more (1), about the same (0) or less (-1) than behind the model forest */
  var WAVES = [
    { id: 'w1', kind: 'young', opts: [-1, 0, 1], answer: 0, ask: q('Rừng này cũng rộng như rừng mẫu, nhưng cây mới trồng được nửa năm, còn thấp và mảnh.', 'This forest is as wide as the model, but its trees were planted only half a year ago and are short and thin.'), why: q('Cây nhỏ thì sóng va vào ít rễ, ít thân hơn. Phải nhiều năm rừng non mới che được bờ.', 'With small trees, waves meet fewer roots and trunks. A young forest needs years before it shelters the shore.') },
    { id: 'w2', kind: 'wide', opts: [0, -1, 1], answer: 2, ask: q('Cây giống hệt rừng mẫu, nhưng từ biển vào tới bờ, rừng này rộng gấp ba.', 'The trees are just like the model, but from sea to shore this forest is three times as wide.'), why: q('Sóng phải đi qua nhiều hàng cây hơn, mỗi hàng làm nó yếu thêm một chút.', 'The waves pass many more rows of trees, and each row weakens them a little.') },
    { id: 'w3', kind: 'long', opts: [1, -1, 0], answer: 2, ask: q('Nhìn từ trên xuống. Rừng này kéo dài gấp đôi dọc theo bờ. Bề rộng từ biển vào bờ thì vẫn như rừng mẫu. Xét sóng đi vào đúng giữa rừng.', 'Seen from above. This forest stretches twice as far along the shore. Its width from sea to shore is the same as the model. Think of a wave entering right in the middle.'), why: q('Sóng ở giữa vẫn chỉ gặp bấy nhiêu hàng cây. Rừng dài ra thì che được thêm một đoạn bờ khác.', 'The wave in the middle still meets the same number of rows. The extra length shelters another stretch of shore.') },
    { id: 'w4', kind: 'deep', opts: [0, -1, 1], answer: 1, ask: q('Rừng y như rừng mẫu, nhưng hôm nay triều rất cao. Nước ngập qua khỏi đám rễ chống, sóng đi ở khoảng chỉ còn thân cây thưa.', 'The forest is just like the model, but today the tide is very high. Water covers the stilt roots, and the waves travel where there are only thin trunks.'), why: q('Đám rễ dày nằm dưới sâu, phía trên có ít thứ cản sóng hơn.', 'The thick mass of roots lies deep below. Higher up there is less in the way of the waves.') },
    { id: 'w5', kind: 'dense', opts: [-1, 1, 0], answer: 1, ask: q('Rừng này rộng như rừng mẫu, có thêm rất nhiều cây con mọc chen giữa các cây lớn.', 'This forest is as wide as the model, with a great many younger trees growing between the big ones.'), why: q('Rễ và thân dày hơn thì sóng bị cản nhiều lần hơn trên cùng một quãng đường.', 'With more roots and trunks, the waves are slowed more often over the same distance.') },
    { id: 'w6', kind: 'bare', opts: [0, 1, -1], answer: 0, ask: q('Rừng y như rừng mẫu, nhưng mới bị sâu ăn trụi lá. Rễ và thân còn nguyên. Hôm nay nước chỉ ngập tới đám rễ.', 'The forest is just like the model, but caterpillars have just eaten all the leaves. Roots and trunks are whole. Today the water reaches only the roots.'), why: q('Sóng hôm nay chỉ chạm tới rễ, chưa lên tới tán lá. Nhưng nếu cây chết hẳn thì rễ mục dần và rừng mất tác dụng.', 'Today the waves touch only the roots, not the crowns. But if the trees die, their roots rot and the forest stops working.') }
  ];
  /* Value: plant, seedlings are likely to live (1); do not plant, it regrows by itself (0); do not plant, seedlings are likely to die (-1) */
  var PLANT = [
    { id: 's1', site: 'flat', opts: [1, -1, 0], answer: 1, ask: q('Bãi lầy thấp nhất, xa bờ. Nước ngập gần suốt ngày, sóng đánh thẳng vào. Xưa nay chưa có cây nào mọc ở đây.', 'The lowest mudflat, far out. It is under water most of the day and takes the full force of the waves. No tree has ever grown here.'), why: q('Ngập quá lâu, lại bị sóng lay liên tục, cây non khó bén rễ.', 'Under water too long and shaken all the time, seedlings can hardly take root.') },
    { id: 's2', site: 'gap', opts: [1, 0, -1], answer: 0, ask: q('Khoảng trống giữa rừng, trước đây có đước mọc. Triều lên xuống mỗi ngày như chỗ khác. Ba năm nay không thấy cây con nào.', 'A gap in the forest where Rhizophora used to grow. The tide comes and goes daily as it does elsewhere. For three years no seedling has appeared.'), why: q('Độ cao và con nước đều hợp mà cây con không tự tới, nên trồng giúp là đúng lúc.', 'The height and the tide are right, yet no seedlings arrive by themselves, so planting helps here.') },
    { id: 's3', site: 'edge', opts: [0, -1, 1], answer: 0, ask: q('Mép rừng mắm, sóng nhẹ, triều lên xuống đều. Trên bùn đã có hàng trăm cây con tự mọc.', 'The edge of an Avicennia forest, with gentle waves and regular tides. Hundreds of seedlings already grow on the mud by themselves.'), why: q('Cây đã tự về rồi. Kéo nhau vào trồng chen còn dễ giẫm gãy cây con.', 'The trees are already coming back. A crowd planting among them could trample the seedlings.') },
    { id: 's4', site: 'closed', opts: [0, 1, -1], answer: 2, ask: q('Ao tôm bỏ hoang, bờ ao còn kín. Nước trong ao đứng yên, ngập quanh năm.', 'An abandoned shrimp pond with its banks still closed. The water stands still and covers the mud all year.'), why: q('Rễ non ngâm mãi trong nước đứng thì thiếu oxygen. Phải mở lối cho triều trước đã.', 'Young roots kept in standing water run short of oxygen. The tide must be let in first.') },
    { id: 's5', site: 'fenced', opts: [-1, 0, 1], answer: 2, ask: q('Bờ kênh ở đúng độ cao, triều lên xuống đều. Trước đây trâu giẫm hết cây con. Nay đã rào lại, mà hai mùa rồi vẫn trơ đất.', 'A canal bank at the right height with regular tides. Buffaloes used to trample every seedling. Now it is fenced, but after two seasons it is still bare.'), why: q('Nguyên nhân cũ đã gỡ, chỗ này lại hợp với cây, nên trồng thì dễ sống.', 'The old cause is gone and the place suits the trees, so planted seedlings are likely to live.') },
    { id: 's6', site: 'open', opts: [1, 0, -1], answer: 1, ask: q('Ao tôm cũ nằm giữa rừng. Năm ngoái người ta phá bờ cho triều ra vào. Nay nhiều trụ mầm trôi vào, bén rễ khắp ao.', 'An old shrimp pond in the middle of a forest. Last year its banks were opened to the tide. Now many sprouted seeds have drifted in and rooted all over.'), why: q('Có nước ra vào, có cây mẹ ở gần, rừng tự lo được. Mình chỉ cần giữ và theo dõi.', 'With the tide flowing and parent trees near, the forest manages by itself. People only need to guard and watch it.') }
  ];
  var GAMES = [
    { id: 'waves', task: 'b8mg-t1', name: q('Sóng qua rừng', 'Waves through the forest'), rule: q('Rừng mẫu ở trên, rừng này ở dưới, cùng một con sóng đi vào từ bên trái. So với rừng mẫu, rừng này làm sóng yếu đi nhiều hơn hay ít hơn?', 'The model forest is on top, this forest below. The same wave enters both from the left. Compared with the model, does this forest weaken the wave more or less?'), names: { '1': q('Yếu đi nhiều hơn', 'Weakened more'), '0': q('Gần như nhau', 'About the same'), '-1': q('Yếu đi ít hơn', 'Weakened less') }, cases: WAVES },
    { id: 'plant', task: 'b8mg-t2', name: q('Có nên trồng', 'Plant or not'), rule: q('Người ta định mang cây con tới chỗ này trồng ngay. Con đoán xem nên làm gì.', 'People want to bring seedlings and plant them here right now. Guess what is best.'), names: { '1': q('Trồng, cây dễ sống', 'Plant, they will likely live'), '0': q('Để cây tự mọc', 'Let it regrow by itself'), '-1': q('Khoan trồng, cây dễ chết', 'Not yet, they will likely die') }, cases: PLANT }
  ];
  var NEED = 4;

  var INK = '#0f172a', BLUE = '#1d4ed8', MUD = '#a8927a', SEA = '#bae6fd', DEEP = '#7dd3fc';
  function path(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ' ' + k + ')">' + s + '</g>'; }
  function box(x, y, w, h, fill, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (more || '') + '/>'; }
  /** Rhizophora standing on y = 30; bare = no leaves left. */
  function duoc(bare) { return path('M0,-12 Q-8,2 -10,30 M0,-12 Q8,2 10,30 M0,-16 Q-24,-8 -26,30 M0,-16 Q24,-8 26,30 M0,-20 Q-40,-14 -42,30 M0,-20 Q40,-14 42,30', '#92400e', 4) + path('M0,-10 V-46', '#78350f', 7) + (bare ? path('M0,-40 L-24,-62 M0,-40 L24,-62 M0,-44 V-70', '#78350f', 4) : '<ellipse cx="0" cy="-52" rx="34" ry="20" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  function mam() { return path('M0,30 V-40', '#78716c', 7) + path('M-35,30 V10 M-24,30 V15 M-13,30 V12 M13,30 V12 M24,30 V15 M35,30 V10', '#57534e', 4) + '<ellipse cx="0" cy="-50" rx="34" ry="21" fill="#94b49f" stroke="#3f6212" stroke-width="2.5"/>'; }
  function young() { return path('M0,30 V-6', '#65a30d', 5) + '<ellipse cx="-9" cy="-10" rx="11" ry="6" fill="#4ade80" stroke="#166534" stroke-width="2"/><ellipse cx="9" cy="-14" rx="11" ry="6" fill="#4ade80" stroke="#166534" stroke-width="2"/>'; }
  function dead() { return path('M0,30 V-8 M0,6 L9,-4', '#78716c', 5); }
  function wave(x, s, h, name) { return '<path class="' + name + '" data-h="' + h + '" d="M' + (x - 34) + ',' + s + ' Q' + (x - 4) + ',' + (s - 2) + ' ' + (x + 4) + ',' + (s - h) + ' Q' + (x + 12) + ',' + (s - 3) + ' ' + (x + 32) + ',' + s + ' Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: INK }); }
  function mark(x, y) { return KL.svg.t(x, y, '?', '?', { size: 34, weight: 700, fill: BLUE }); }
  var AFTER = { '1': 7, '0': 16, '-1': 28 };   // height of the wave behind the forest; the model gives 16
  /** One forest from the side: 40 px of picture stand for one row of trees. h = null while the result is hidden. */
  function side(y, kind, h, name) {
    var s = '', g = y + 88, w = kind === 'deep' ? g - 34 : g - 14, xs = kind === 'wide' ? [100, 142, 184, 226, 268, 310] : [100, 142];
    s += box(0, w, 400, g - w, kind === 'deep' ? DEEP : SEA) + box(0, g, 400, 8, MUD);
    if (kind === 'dense') [80, 111, 131, 162].forEach(function (x) { s += at(x, g - 9, 0.3, duoc()); });
    xs.forEach(function (x) { s += kind === 'young' ? at(x, g - 6, 0.2, duoc()) : at(x, g - 15, 0.5, duoc(kind === 'bare')); });
    return s + wave(38, w + 1, 34, 'in') + (h === null ? mark(364, w - 8) : wave(364, w + 1, h, name));
  }
  /** One forest from above: sea on the left, land on the right. */
  function above(y, tall, h, name) {
    var top = tall ? y + 4 : y + 26, high = tall ? 88 : 44, s = box(0, y, 400, 96, SEA) + box(270, y, 130, 96, '#e7d8bd') + box(150, top, 120, high, '#4d9f5b', ' rx="8" stroke="#166534" stroke-width="2.5"');
    s += '<path class="in" data-h="34" d="M60,' + (y + 30) + ' V' + (y + 66) + '" stroke="#0369a1" stroke-width="17" stroke-linecap="round" fill="none"/>' + KL.svg.arrow(82, y + 48, 136, y + 48, BLUE);
    return s + (h === null ? mark(320, y + 58) : '<path class="' + name + '" data-h="' + h + '" d="M320,' + (y + 34) + ' V' + (y + 62) + '" stroke="#0369a1" stroke-width="' + h / 2 + '" stroke-linecap="round" fill="none"/>');
  }
  function drawWaves(c, open) {
    var h = open ? AFTER[c.opts[c.answer]] : null, s = '<rect width="400" height="312" rx="16" fill="#f8fafc"/>';
    s += c.kind === 'long' ? above(6, false, AFTER[0], 'ref') + above(154, true, h, 'after') : side(4, 'model', AFTER[0], 'ref') + side(154, c.kind, h, 'after');
    return s + lab(200, 126, 'rừng mẫu', 'model forest') + lab(200, 278, 'rừng này', 'this forest');
  }
  function bank(x) { return '<path d="M' + (x - 18) + ',170 L' + (x - 8) + ',104 H' + (x + 8) + ' L' + (x + 18) + ',170 Z" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>'; }
  var SITE = {
    flat: function () { return box(0, 96, 400, 74, DEEP) + box(0, 170, 400, 40, MUD) + wave(60, 98, 34, 'in') + wave(330, 98, 34, 'in'); },
    gap: function () { return box(0, 156, 400, 14, SEA) + box(0, 170, 400, 40, MUD) + [40, 100, 300, 360].map(function (x) { return at(x, 143, 0.9, duoc()); }).join(''); },
    edge: function () { return box(0, 156, 400, 14, SEA) + box(0, 170, 400, 40, MUD) + [40, 110].map(function (x) { return at(x, 143, 0.9, mam()); }).join('') + [180, 206, 232, 258, 284, 310, 336, 362].map(function (x) { return at(x, 156, 0.45, young()); }).join(''); },
    closed: function () { return box(0, 156, 400, 14, SEA) + box(0, 170, 400, 40, MUD) + box(70, 118, 260, 52, '#94a89a') + bank(70) + bank(330); },
    fenced: function () { return box(0, 160, 400, 10, SEA) + box(0, 170, 400, 40, MUD) + path('M60,170 V116 M120,170 V116 M280,170 V116 M340,170 V116 M50,130 H130 M50,150 H130 M270,130 H350 M270,150 H350', '#92400e', 5); },
    open: function () { return box(0, 156, 400, 14, SEA) + box(0, 170, 400, 40, MUD) + at(34, 143, 0.9, duoc()) + at(366, 143, 0.9, duoc()) + bank(96) + KL.svg.arrow(300, 128, 250, 128, BLUE) + [140, 260, 290].map(function (x) { return at(x, 156, 0.45, young()); }).join(''); }
  };
  /** The place; with the result only, what stands there a few years on. */
  function drawPlant(c, open) {
    var v = c.opts[c.answer], s = '<rect width="400" height="312" rx="16" fill="#f8fafc"/>' + SITE[c.site]();
    if (!open) return s + mark(200, 82) + lab(200, 246, 'vài năm sau?', 'a few years later?');
    s += '<g class="move" data-v="' + v + '">' + [168, 200, 232].map(function (x) { return v < 0 ? '<g class="later">' + at(x, 146, 0.8, dead()) + '</g>' : '<g class="later">' + at(x, v ? 146 : 149, v ? 0.8 : 0.7, young()) + '</g>'; }).join('') + '</g>';
    return s + lab(200, 246, 'vài năm sau', 'a few years later');
  }
  function draw(c, open) { return c.kind ? drawWaves(c, open) : drawPlant(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-mangrove-w', '.b8mgw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8mgw .wk-seg{flex-wrap:wrap}.b8mgw .wk-seg button{min-height:46px;min-width:48px}.b8mgw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8mgw'), redraw = [];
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
    var pic = KL.svg.create(400, 312, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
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

  mount.model = { marks: marks, WAVES: WAVES, PLANT: PLANT, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-mangrove/shore', mount);
})(typeof window !== 'undefined' ? window : globalThis);
