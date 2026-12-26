/* Widget for c8-iron-water: (1) where is the iron now: dissolved, floating as grains, or settled / held in the sand; (2) what to do next:
 * let the water meet air, let it settle and filter it, or send a sample to be tested.
 * Every guess comes before its result; only the first guess of a case counts. The stories are made up; the facts behind them are in lesson.js.
 * Eight marks stand for the iron in every picture: hollow = dissolved, brown = solid grains. The drawing functions are pure (SVG strings)
 * and are used by lesson.js too, so pictures and game match. */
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

  /* ---------- drawings ---------- */
  var LINE = '#334155', CLEAR = '#dbeafe', YELLOW = '#fde68a', BROWN = '#9a3412', BLUE = '#1d4ed8', SAND = '#e7c98f', SOIL = '#d6a56b';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** One mark of iron: 'tan' dissolved (hollow), 'hat' a floating grain, 'day' a grain that lies still. */
  function iron(x, y, kind) { return kind === 'tan' ? dot(x, y, 4.5, '#ffffff', '#0f766e', 'iron-tan') : dot(x, y, 5.5, BROWN, '#431407', 'iron-' + kind); }
  function spread(n, w, h, kind) {
    var s = '', i, c = 4, rows = Math.ceil(n / c);
    for (i = 0; i < n; i++) { var r = Math.floor(i / c); s += iron((-w / 2 + w * (i % c + 0.5 + (r % 2 ? 0.07 : -0.07)) / c).toFixed(1), (-h * (r + 0.5) / rows).toFixed(1), kind); }
    return s;
  }
  function lying(n, w, y) { var s = '', i; for (i = 0; i < n; i++) s += iron((-w / 2 + w * (i + 0.5) / n).toFixed(1), y, 'day'); return s; }
  /** A container standing on y = 0, centre x = 0. o: w, H (wall), water (height), color, tan, hat, day (marks of iron), lid. */
  function tank(o) {
    var w = o.w || 112, H = o.H || 100, h = o.water === undefined ? H - 14 : o.water, c = o.color || CLEAR;
    return box(-w / 2, -h, w, h, c, c, 0, 'water') + (o.tan && o.hat ? put(0, -h / 2, 1, spread(o.tan, w, h / 2, 'tan')) + spread(o.hat, w, h / 2, 'hat') : spread(o.tan || 0, w, h, 'tan') + spread(o.hat || 0, w, h, 'hat')) + lying(o.day || 0, w, -7) +
      path('M' + (-w / 2) + ',' + (-H) + ' V0 H' + (w / 2) + ' V' + (-H), LINE, 4) + (o.lid ? box(-w / 2 - 6, -H - 10, w + 12, 12, '#64748b', LINE, 4, 'lid') : '');
  }
  /** Sand bed in a box, 116 wide, foot at 0,0; o: day (grains held on the sand), tan (dissolved, running through), color (water above). */
  function sand(o) {
    o = o || {};
    var s = box(-58, -84, 116, 26, o.color || CLEAR, o.color || CLEAR) + box(-58, -58, 116, 36, SAND, '#a16207') + box(-58, -22, 116, 22, '#cbd5e1', '#64748b'), i;
    for (i = 0; i < 6; i++) s += dot(-48 + 19 * i, -11, 7, '#94a3b8', '#475569');
    for (i = 0; i < 9; i++) s += dot(-48 + 12 * i, i % 2 ? -34 : -44, 1.2, '#a16207', '#a16207');
    return s + lying(o.day || 0, 108, -63) + path('M-58,-100 V0 H58 V-100', LINE, 4);
  }
  /** Rain tray: a pipe with holes, 120 wide, pipe at y = 0, drops down to y = 46. */
  function tray() {
    var s = box(-60, -8, 120, 14, '#94a3b8', LINE, 6, 'tray'), i;
    for (i = 0; i < 6; i++) s += path('M' + (-48 + 19 * i) + ',16 v7 M' + (-48 + 19 * i) + ',34 v7', '#3b82f6', 4);
    return s;
  }
  /** Hand pump, foot at 0,0; water falls at x = 46. */
  function pump() { return box(-14, -72, 28, 72, '#64748b', LINE, 4) + path('M-10,-72 Q-30,-96 -52,-62', LINE, 6) + path('M14,-56 H40 Q46,-56 46,-46', '#64748b', 10); }
  function house(x, k, roof) { return put(x, 0, k, box(-30, -44, 60, 44, '#fef3c7', '#92400e') + shape('M-40,-44 L0,-78 L40,-44 Z', roof, '#7f1d1d') + box(-9, -26, 18, 26, '#92400e', '#451a03')); }
  /** Sample bottle and a test tube rack for "send it to be tested", foot at 0,0, about 130 wide. */
  function lab() {
    return box(-62, -56, 40, 56, CLEAR, LINE, 6, 'sample') + box(-52, -70, 20, 14, '#1d4ed8', LINE, 3) + box(-58, -40, 32, 18, '#ffffff', LINE, 2) + path('M-16,-26 H4 M-4,-34 L4,-26 L-4,-18', LINE, 4) +
      [18, 40, 62].map(function (x, i) { return shape('M' + (x - 7) + ',-66 V-10 Q' + x + ',2 ' + (x + 7) + ',-10 V-66 Z', ['#bfdbfe', '#fbcfe8', '#bbf7d0'][i]); }).join('') + box(6, -44, 68, 10, '#a16207', '#713f12', 3, 'rack');
  }
  function moon() { return shape('M8,-18 A20,20 0 1 0 18,10 A16,16 0 0 1 8,-18 Z', '#fde047', '#a16207'); }
  /** Under the ground: soil, water between grains, a well pipe. */
  function ground() {
    var s = box(-80, -110, 160, 40, SOIL, '#92400e') + box(-80, -70, 160, 70, CLEAR, BLUE), i;
    for (i = 0; i < 10; i++) s += dot(-66 + 31 * (i % 5) + (i > 4 ? 8 : 0), i > 4 ? -16 : -50, 9, '#cbd5e1', '#64748b');
    return s + box(-8, -132, 16, 104, '#f8fafc', LINE, 0, 'pipe');
  }

  /* ---------- cases ---------- */
  var WHERE = { tan: q('Còn tan trong nước', 'Still dissolved'), hat: q('Thành hạt lơ lửng', 'Grains, floating'), day: q('Thành hạt nằm lại', 'Grains, lying still') };
  var NEXT = { air: q('Cho nước gặp không khí trước', 'Let the water meet air first'), sift: q('Để lắng rồi lọc qua cát', 'Let it settle, then use sand'), test: q('Đem mẫu nước đi xét nghiệm', 'Send a water sample for testing') };
  function mk(set) { return function (id, cause, opts, ask, why, scene) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return set[k]; }), answer: opts.indexOf(cause), ask: ask, why: why, scene: scene }; }; }
  var where = mk(WHERE), next = mk(NEXT);
  var IRON = [
    where('i1', 'tan', ['tan', 'hat', 'day'], q('Nước còn nằm sâu dưới đất, giữa các hạt cát. Ở đó hầu như không có oxygen.', 'The water is still deep underground, between grains of sand. There is almost no oxygen there.'), q('Không có oxygen thì muối iron(II) cứ tan trong nước như vậy.', 'Without oxygen the iron(II) salts simply stay dissolved.'), 'ground'),
    where('i2', 'day', ['hat', 'tan', 'day'], q('Xô nước giếng để yên từ tối. Sáng ra, nước phía trên trong, đáy xô có một lớp nâu đỏ.', 'A bucket of well water has stood still since evening. In the morning the water above is clear and the bottom has a red-brown layer.'), q('Hạt nâu nặng hơn nước. Để yên đủ lâu thì chúng chìm xuống đáy.', 'The brown grains are heavier than water. Given enough time they sink to the bottom.'), 'night'),
    where('i3', 'hat', ['tan', 'day', 'hat'], q('Nước rơi qua giàn mưa xuống bể. Cả bể đang vàng đục, chỗ nào cũng như nhau.', 'Water has fallen through a rain tray into a tank. The whole tank is cloudy yellow, the same everywhere.'), q('Sắt đã thành hạt rắn rất nhỏ. Hạt chưa kịp chìm nên nước đục.', 'The iron has turned into tiny solid grains. They have not had time to sink, so the water is cloudy.'), 'tray'),
    where('i4', 'tan', ['day', 'tan', 'hat'], q('Nước vừa ra khỏi vòi bơm, trong veo. Để một lúc nữa nó mới ngả vàng.', 'The water has just left the pump and is perfectly clear. It will turn yellow only later.'), q('Nước ngả vàng về sau, vậy lúc này sắt đã có trong đó rồi, chỉ là mắt chưa thấy.', 'It turns yellow later, so the iron is already in there now. It just cannot be seen.'), 'pump'),
    where('i5', 'day', ['tan', 'day', 'hat'], q('Nước vàng đục chảy qua bể cát. Mặt cát dần có màu nâu, nước ở dưới chảy ra trong.', 'Cloudy yellow water runs through a bed of sand. The top of the sand slowly turns brown and the water below comes out clear.'), q('Các hạt mắc lại ở lớp cát trên. Vì vậy cát đổi màu, còn nước thì trong.', 'The grains get caught in the top of the sand. So the sand changes colour and the water is clear.'), 'sand'),
    where('i6', 'hat', ['hat', 'day', 'tan'], q('Đáy xô đang có lớp nâu. Em bé cầm que khuấy mạnh, cả xô lại đục ngầu.', 'The bucket has a brown layer at the bottom. A small child stirs hard with a stick and the whole bucket is cloudy again.'), q('Khuấy chỉ làm hạt nổi lên khắp xô. Hạt vẫn là chất rắn, không tan trở lại.', 'Stirring only lifts the grains. They are still solid and do not dissolve again.'), 'stir')
  ];
  var STEP = [
    next('s1', 'test', ['sift', 'air', 'test'], q('Giếng mới khoan xong. Nước trong, không mùi, để cả ngày vẫn trong. Cả nhà định dùng để uống.', 'A new well is ready. The water is clear, has no smell and stays clear all day. The family plans to drink it.'), q('Mắt và mũi không nhận ra được mọi chất tan trong nước. Giếng mới thì phải xét nghiệm trước khi uống.', 'Eyes and noses miss many dissolved substances. A new well must be tested before anyone drinks from it.'), 'pump'),
    next('s2', 'air', ['air', 'test', 'sift'], q('Nước đi thẳng từ giếng qua bể cát, chảy ra trong. Để một lúc nó lại ngả vàng. Muốn lấy bớt sắt thì sửa thế nào?', 'Water goes straight from the well through sand and comes out clear. After a while it turns yellow. How can more iron be taken out?'), q('Lúc qua cát, sắt vẫn đang tan nên lọt hết. Phải cho nó thành hạt trước đã.', 'The iron was still dissolved when it met the sand, so it slipped through. It must become grains first.'), 'sand'),
    next('s3', 'sift', ['sift', 'test', 'air'], q('Nước rơi qua giàn mưa xong thì vàng đục, đầy hạt nâu nhỏ. Muốn nước trong thì làm gì tiếp?', 'After falling through a rain tray the water is cloudy yellow, full of tiny brown grains. What next, to make it clear?'), q('Sắt đã thành hạt rồi. Giờ chỉ còn việc tách hạt ra khỏi nước.', 'The iron is already in grains. What is left is to separate the grains from the water.'), 'tray'),
    next('s4', 'test', ['air', 'test', 'sift'], q('Ở xã bên vừa tìm thấy nhiều giếng có arsenic. Nước nhà mình đã lọc cát, uống không thấy vị gì lạ.', 'Many wells with arsenic have just been found in the next village. Our water is filtered through sand and tastes normal.'), q('Arsenic không có vị. Lọc cát rồi vẫn có thể còn, nên phải đo mới biết.', 'Arsenic has no taste. Some can remain even after sand, so only a measurement will tell.'), 'village'),
    next('s5', 'sift', ['test', 'sift', 'air'], q('Nước trong bể đã vàng đều từ sáng, màu không đậm thêm nữa. Chú định phun lại qua giàn mưa cho trong.', 'The water in the tank has been evenly yellow since morning and is not getting darker. An uncle plans to spray it again to make it clear.'), q('Phun nữa cũng không làm hạt biến mất. Hạt chỉ ra khỏi nước khi chìm xuống hoặc mắc lại trong cát.', 'More spraying does not make grains disappear. They leave the water only by sinking or getting caught in sand.'), 'yellow'),
    next('s6', 'air', ['test', 'sift', 'air'], q('Vòi bơm cắm ngập trong bể lắng kín. Nước vào bể vẫn trong, nằm cả buổi mà không có hạt nào chìm.', 'The pump pipe ends under water in a closed settling tank. The water stays clear for hours and no grains sink.'), q('Nước gần như chưa gặp oxygen nên chưa có hạt để lắng. Nên cho nước rơi qua giàn mưa rồi mới vào bể.', 'The water has hardly met any oxygen, so there are no grains to settle. Let it fall through a rain tray first.'), 'closed')
  ];
  var GAMES = [
    { id: 'where', task: 'c8iw-t1', name: q('Sắt đang ở đâu?', 'Where is the iron?'), rule: q('Nước giếng này có sắt. Lúc này sắt đang ở dạng nào? Trong hình kết quả, chấm rỗng là sắt đã tan, chấm nâu là hạt rắn.', 'This well water contains iron. What form is it in right now? In the result, hollow dots are dissolved iron and brown dots are solid grains.'), cases: IRON },
    { id: 'next', task: 'c8iw-t2', name: q('Làm gì tiếp?', 'What next?'), rule: q('Mỗi câu là một nhà dùng nước giếng (chuyện giả sử). Con chọn việc cần làm tiếp.', 'Each case is a family with a well (made-up stories). Choose what to do next.'), cases: STEP }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  var SCENE = {
    ground: function () { return put(104, 178, 1, ground()); },
    night: function () { return put(156, 48, 1, moon()) + put(92, 178, 1, tank({ H: 92, water: 74, color: '#e2e8f0' })); },
    tray: function () { return put(104, 40, 1.1, tray()) + put(104, 180, 1, tank({ w: 140, H: 84, water: 62, color: YELLOW })); },
    pump: function () { return put(82, 178, 1.3, pump()) + path('M142,122 V146', '#3b82f6', 6) + put(154, 178, 1, tank({ w: 56, H: 40, water: 24 })); },
    sand: function () { return path('M104,28 V66', '#3b82f6', 6) + put(104, 172, 1, sand()); },
    stir: function () { return put(104, 178, 1, tank({ H: 92, water: 74, color: YELLOW })) + path('M84,160 L138,40', '#92400e', 7); },
    village: function () { return put(0, 170, 1, house(62, 1.1, '#fca5a5') + house(154, 1.1, '#93c5fd')) + path('M18,172 H196', '#65a30d', 6); },
    yellow: function () { return put(104, 178, 1, tank({ w: 150, H: 108, water: 88, color: YELLOW })); },
    closed: function () { return put(104, 178, 1, tank({ w: 150, H: 108, water: 92, lid: true })) + path('M52,28 V140', '#64748b', 10); }
  };
  var FOUND = {
    tan: function () { return put(306, 178, 1, tank({ w: 128, H: 108, water: 90, tan: 8 })); },
    hat: function () { return put(306, 178, 1, tank({ w: 128, H: 108, water: 90, hat: 8, color: YELLOW })); },
    day: function (c) { return c.scene === 'sand' ? put(306, 172, 1.2, sand({ day: 8 })) : put(306, 178, 1, tank({ w: 128, H: 108, water: 90, day: 8 })); },
    air: function () { return put(306, 60, 1.2, tray()) + put(306, 178, 1, tank({ w: 150, H: 56, water: 34, color: YELLOW })); },
    sift: function () { return put(306, 172, 1.2, sand({ day: 8, color: YELLOW })); },
    test: function () { return put(300, 150, 1.25, lab()); }
  };
  function draw(c, open) {
    return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + SCENE[c.scene]() + path('M212,24 V180', '#cbd5e1', 2) +
      (open ? '<g class="found" data-cause="' + c.cause + '">' + FOUND[c.cause](c) + '</g>' : big(306, 122, '?'));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-iron-water-w', '.c8iw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8iw .wk-seg{flex-wrap:wrap}.c8iw .wk-seg button{min-height:46px;min-width:48px}.c8iw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8iw'), redraw = [];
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

  mount.model = { marks: marks, WHERE: WHERE, NEXT: NEXT, IRON: IRON, STEP: STEP, GAMES: GAMES, NEED: NEED,
    draw: { path: path, shape: shape, dot: dot, box: box, put: put, iron: iron, tank: tank, sand: sand, tray: tray, pump: pump, house: house, lab: lab, moon: moon, ground: ground } };
  KL.registerWidget('c8-iron-water/iron-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
