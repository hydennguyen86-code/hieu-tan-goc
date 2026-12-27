/* Widget for c8-rust: (1) what is missing here, oxygen or water, or are both present; (2) which rust protection suits this object.
 * Every guess comes before its result; only the first guess of a case counts. The scenes are made up; drawings are not to scale.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. */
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
  var LINE = '#334155', STEEL = '#94a3b8', RUST = '#b45309', DEEP = '#7c2d12', WATER = '#bfdbfe', BLUE = '#1d4ed8', OIL = '#fde047';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function turn(a, art) { return '<g transform="rotate(' + a + ')">' + art + '</g>'; }
  /** A nail standing on its point: head at y = -42, point at y = 44. state: 'clean', 'spot' (a little rust), 'some', 'much', 'paint', 'oil'. */
  var BLOBS = [[0, -20], [-3, 2], [3, 18], [0, -34], [4, -8], [-4, 28], [-4, -28], [3, 8]];
  function nail(state) {
    var n = { spot: 2, some: 5, much: 8 }[state] || 0, fill = state === 'much' ? '#c2741f' : state === 'paint' ? '#22c55e' : STEEL;
    return (state === 'oil' ? shape('M-19,-49 H19 V-30 H12 V30 L0,54 L-12,30 V-30 H-19 Z', '#fef08a', '#a16207', 2, 'coat') : '') +
      shape('M-13,-43 H13 V-35 H5.5 V28 L0,44 L-5.5,28 V-35 H-13 Z', fill, state === 'much' ? DEEP : LINE, 2.5, 'nail ' + state) +
      BLOBS.slice(0, n).map(function (p, i) { return dot(p[0], p[1], state === 'much' ? 6 - i % 3 : 4, RUST, DEEP, 'rust'); }).join('');
  }
  /** A glass 76 wide, 100 high, centre 0,0. o: water (height), color, oil, lid, body (drawn inside). */
  function glass(o) {
    var w = o.water || 0, top = 50 - w;
    return (w ? box(-37, top, 74, w, o.color || WATER, o.color || WATER) : '') + (o.oil ? box(-37, top - 13, 74, 13, OIL, '#a16207', 0, 'oil') : '') + (o.body || '') +
      path('M-38,-50 V44 Q-38,50 -32,50 H32 Q38,50 38,44 V-50', LINE, 4) + (o.lid ? box(-43, -62, 86, 13, '#a16207', '#713f12', 4, 'lid') : '');
  }
  /** Side view of a bicycle, 236 wide. patch: rust spot where the paint is gone; chainRust. */
  function bike(o) {
    var c = o.color || '#2563eb';
    return [-72, 72].map(function (x) { return dot(x, 30, 42, 'none', LINE) + dot(x, 30, 37, 'none', '#94a3b8') + dot(x, 30, 5, STEEL); }).join('') +
      path('M-72,30 L-24,-34 H44 L0,30 L-24,-34 M-72,30 H0 M42,-46 L72,30', c, 8) + path('M0,36 L-72,33 M0,18 L-72,26', o.chain || '#64748b', 3.5) + dot(0, 28, 12, '#cbd5e1') +
      path('M-24,-34 L-29,-48 M42,-46 L38,-58 H56', LINE, 5) + shape('M-48,-50 Q-30,-58 -12,-50 L-20,-45 H-42 Z', '#1f2937') +
      (o.patch ? shape('M14,8 Q18,-6 30,-8 Q34,2 26,12 Q18,18 14,8 Z', RUST, DEEP, 2.5, 'patch') : '');
  }
  function brush() { return box(-9, -46, 18, 44, '#d97706', '#78350f', 7) + box(-19, -4, 38, 16, STEEL) + shape('M-19,12 H19 L14,44 H-14 Z', '#22c55e', '#166534', 2.5, 'paint'); }
  function oilCan() { return shape('M-34,40 V2 Q-34,-10 -20,-10 H10 Q24,-10 24,2 V40 Z', '#fca5a5', '#991b1b') + path('M14,-10 L40,-38', '#991b1b', 6) + shape('M46,-28 Q54,-14 46,-10 Q38,-14 46,-28 Z', OIL, '#a16207', 2, 'drop'); }
  function shine() { return shape('M-44,14 L-30,-10 H34 L44,14 V34 H-44 Z', '#e2e8f0', '#475569') + path('M-44,14 H44', '#475569', 2.5) + shape('M18,-44 L23,-29 L38,-24 L23,-19 L18,-4 L13,-19 L-2,-24 L13,-29 Z', '#fef9c3', '#0284c7', 2.5, 'shine'); }
  function spoon() { return shape('M-60,0 Q-60,-18 -38,-18 Q-18,-18 -12,-4 H66 V5 H-12 Q-18,18 -38,18 Q-60,18 -60,0 Z', '#e2e8f0', '#475569') + path('M-48,-6 Q-42,-11 -34,-11', '#ffffff', 4); }
  /** Six chain links in a row, 210 wide. */
  function links(col) { var s = '', i; for (i = 0; i < 6; i++) s += box(-104 + 34 * i, i % 2 ? -10 : -14, 42, i % 2 ? 20 : 28, i % 2 ? '#e2e8f0' : (col || STEEL), LINE, 10); for (i = 0; i < 7; i++) s += dot(-98 + 33.5 * i, 0, 5, '#f8fafc'); return s; }

  /* ---------- cases ---------- */
  var MISS = { o2: q('Thiếu oxygen', 'No oxygen'), h2o: q('Thiếu nước', 'No water'), both: q('Đủ cả hai', 'Both are there') };
  var WAY = { paint: q('Sơn', 'Paint'), oil: q('Dầu hoặc mỡ', 'Oil or grease'), inox: q('Làm bằng inox', 'Make it of stainless steel') };
  function mk(set) { return function (id, cause, opts, ask, why) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return set[k]; }), answer: opts.indexOf(cause), ask: ask, why: why }; }; }
  var miss = mk(MISS), way = mk(WAY);
  var JARS = [
    miss('k1', 'o2', ['o2', 'both', 'h2o'], q('Nước được đun sôi thật lâu để đuổi hết khí, rồi để nguội. Một lớp dầu ăn phủ kín mặt nước.', 'The water was boiled for a long time to drive out the gases, then cooled. A layer of cooking oil covers it.'), q('Trong nước không còn khí, còn lớp dầu chặn khí mới vào. Đinh hầu như không gỉ.', 'There is no gas left in the water, and the oil keeps new gas out. The nail hardly rusts.')),
    miss('k2', 'both', ['o2', 'h2o', 'both'], q('Đinh nằm trên miếng bông ướt, trong cái đĩa để mở.', 'The nail lies on wet cotton wool in an open dish.'), q('Bông cho nước, gió cho oxygen. Vài ngày sau đinh phủ nâu.', 'The cotton gives water and the air gives oxygen. A few days later the nail is brown.')),
    miss('k3', 'h2o', ['both', 'o2', 'h2o'], q('Đinh khô nằm trong lọ khô, nút kín, có thêm gói hút ẩm. Trong lọ vẫn còn không khí.', 'A dry nail sits in a dry jar with a tight lid and a drying packet. There is still air inside.'), q('Có oxygen, nhưng gói ấy giữ cho lọ thật khô. Đinh hầu như không gỉ.', 'There is oxygen, but the packet keeps the jar really dry. The nail hardly rusts.')),
    miss('k4', 'o2', ['both', 'o2', 'h2o'], q('Lọ đầy ắp nước máy, nút thật kín. Mấy hôm đầu đinh gỉ một chút, rồi ngừng hẳn. Lúc đã ngừng thì sao?', 'A jar is brim-full of tap water and tightly closed. The nail rusts a little for some days, then stops. What is it like once it has stopped?'), q('Trong nước máy có hoà tan một ít oxygen. Đinh dùng hết phần ấy rồi thì không gỉ thêm.', 'Tap water holds a little dissolved oxygen. Once the nail has used it up, it rusts no further.')),
    miss('k5', 'both', ['h2o', 'both', 'o2'], q('Đinh ngập hẳn trong cốc nước máy. Máy sủi bể cá thổi bọt khí vào suốt ngày.', 'The nail is fully under tap water. A fish-tank pump blows air bubbles in all day long.'), q('Bọt khí đem oxygen vào nước không ngừng. Ngập hẳn mà đinh vẫn gỉ.', 'The bubbles keep bringing oxygen into the water. The nail rusts even though it is fully covered.')),
    miss('k6', 'h2o', ['h2o', 'both', 'o2'], q('Một chiếc xe cũ bị bỏ nhiều năm giữa sa mạc. Ở đó hầu như không có mưa, cũng không có sương.', 'An old car was left in a desert for years. There is hardly any rain there, and no dew.'), q('Gió đem tới rất nhiều oxygen, nhưng chỗ này quá khô. Xe gỉ rất ít.', 'The wind brings plenty of oxygen, but the place is far too dry. The car rusts very little.'))
  ];
  var THINGS = [
    way('g1', 'oil', ['paint', 'oil', 'inox'], q('Bản lề cửa bằng thép. Ngày nào nó cũng xoay hàng chục lần.', 'A steel door hinge. It turns dozens of times every day.'), q('Sơn ở chỗ hai miếng thép cọ vào nhau sẽ tróc ngay. Dầu vừa che thép, vừa giúp xoay trơn.', 'Paint would rub off where the two steel parts slide. Oil covers the steel and helps it turn.')),
    way('g2', 'paint', ['paint', 'inox', 'oil'], q('Lan can cầu bằng thép, dài cả cây số. Người đi bộ hay vịn tay vào.', 'A steel bridge railing, a kilometre long. People walking by put their hands on it.'), q('Sơn che được cả đoạn dài với giá rẻ và không dính bẩn tay. Thỉnh thoảng phải sơn lại.', 'Paint covers a long railing cheaply and does not dirty hands. It needs repainting now and then.')),
    way('g3', 'inox', ['inox', 'paint', 'oil'], q('Thìa ăn canh. Ngày rửa ba lần, lúc nào cũng cho vào miệng.', 'A soup spoon. It is washed three times a day and goes into your mouth.'), q('Sơn có thể tróc vào thức ăn, dầu thì trôi khi rửa. Ở đây phải đổi chính loại thép.', 'Paint could chip into the food, and oil washes off. Here the steel itself has to be different.')),
    way('g4', 'oil', ['paint', 'inox', 'oil'], q('Lưỡi kéo thép cắt cành của bác làm vườn. Bác đang có sẵn cái kéo này và cứ vài tuần lại mài.', 'The gardener’s steel pruning blades. The gardener already owns them and sharpens them every few weeks.'), q('Mài thì lớp sơn mất ngay. Lau khô rồi thoa dầu là xong, lần nào mài cũng làm lại được.', 'Sharpening would take paint straight off. Wipe the blade dry and oil it. That is easy to repeat each time.')),
    way('g5', 'paint', ['oil', 'inox', 'paint'], q('Khung thép của mấy chục bộ bàn ghế ở sân trường. Học sinh ngồi mặc áo trắng.', 'Steel frames of dozens of tables and benches in a school yard. Pupils sit there in white shirts.'), q('Khung đứng yên nên sơn bền. Dầu sẽ dính vào áo, còn inox cho mấy chục bộ thì đắt.', 'The frames do not move, so paint lasts. Oil would stain the shirts, and stainless steel for so many would cost a lot.')),
    way('g6', 'inox', ['oil', 'inox', 'paint'], q('Khay đựng dụng cụ mổ. Ngày nào cũng hấp trong hơi nước rất nóng để diệt khuẩn.', 'A tray for surgical tools. Every day it is treated with very hot steam to kill germs.'), q('Hơi nóng làm hỏng dần lớp sơn, dầu thì làm khay bẩn. Phải dùng thép tự bảo vệ được mình.', 'Hot steam slowly spoils paint, and oil would make the tray dirty. It needs a steel that protects itself.'))
  ];
  var GAMES = [
    { id: 'jars', task: 'c8ru-t1', name: q('Thiếu gì?', 'What is missing?'), rule: q('Sắt ở đây có đủ oxygen và nước không? Con đoán trước, rồi xem nó có gỉ không.', 'Does the iron here have both oxygen and water? Guess first, then see if it rusts.'), cases: JARS },
    { id: 'ways', task: 'c8ru-t2', name: q('Che bằng gì?', 'How to protect it?'), rule: q('Con chọn cách hợp nhất: che được thép, không cản việc của đồ vật, không quá tốn tiền.', 'Choose what fits best: it covers the steel, does not get in the way of the job, and does not cost too much.'), cases: THINGS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  var SCENE = {
    k1: function () { return put(104, 108, 1.3, glass({ water: 74, oil: true, body: put(0, 8, 0.8, nail('clean')) })); },
    k2: function () { return box(24, 132, 160, 26, '#ffffff', '#64748b', 13) + [40, 72, 104, 136].map(function (x) { return dot(x + 14, 130, 17, '#e0f2fe', '#7dd3fc'); }).join('') + put(104, 106, 1, turn(-90, nail('clean'))); },
    k3: function () { return put(104, 112, 1.3, glass({ lid: true, body: put(-12, 4, 0.9, nail('clean')) + box(8, 22, 26, 26, '#fef3c7', '#a16207', 3) + path('M14,31 H28 M14,39 H28', '#a16207', 2.5) })); },
    k4: function () { return put(104, 112, 1.3, glass({ water: 98, lid: true, body: put(0, 4, 0.9, nail('spot')) })); },
    k5: function () { return put(104, 108, 1.3, glass({ water: 84, body: put(-12, 6, 0.8, nail('clean')) + path('M20,-62 V40', '#16a34a', 5) + [[26, 26], [18, 10], [27, -6], [19, -20], [6, 32], [8, 0]].map(function (p) { return dot(p[0], p[1], 4, '#ffffff', BLUE); }).join('') })); },
    k6: function () { return shape('M10,150 Q60,132 110,148 Q160,160 198,146 V190 H10 Z', '#fde68a', '#d97706') + dot(40, 44, 17, '#facc15', '#ca8a04') + shape('M42,140 V116 L66,112 L82,90 H126 L144,112 L172,118 V140 Z', '#cbd5e1') + shape('M84,96 H122 L134,112 H74 Z', '#e0f2fe') + dot(70, 141, 14, '#475569') + dot(144, 141, 14, '#475569'); },
    g1: function () { return box(48, 42, 48, 120, STEEL, LINE, 5) + box(112, 42, 48, 120, STEEL, LINE, 5) + box(95, 34, 18, 136, '#cbd5e1', LINE, 7) + [62, 102, 142].map(function (y) { return dot(70, y, 6, '#475569') + dot(138, y, 6, '#475569'); }).join(''); },
    g2: function () { return path('M14,70 H194 M14,112 H194', '#64748b', 9) + [30, 84, 138, 192].map(function (x) { return path('M' + x + ',58 V158', '#64748b', 9); }).join('') + path('M10,162 H198', LINE, 6); },
    g3: function () { return put(104, 104, 1.25, turn(-25, spoon())); },
    g4: function () { return path('M96,112 L56,168 M112,112 L152,168', '#dc2626', 13) + shape('M88,118 L122,26 Q136,56 116,116 Z', '#cbd5e1') + shape('M120,118 L84,40 Q72,72 94,120 Z', STEEL) + dot(104, 112, 8, '#475569'); },
    g5: function () { return box(34, 66, 140, 14, '#fcd34d', '#92400e', 4) + path('M52,82 V160 M156,82 V160 M52,128 H156', '#64748b', 9); },
    g6: function () { return shape('M24,104 H184 L170,140 H38 Z', '#e2e8f0') + path('M56,84 q8,-14 0,-28 q-8,-14 0,-28 M104,84 q8,-14 0,-28 q-8,-14 0,-28 M152,84 q8,-14 0,-28 q-8,-14 0,-28', '#94a3b8', 5); }
  };
  var LOOK = { k1: 'clean', k2: 'some', k3: 'clean', k4: 'spot', k5: 'some', k6: 'clean' };
  var TOOL = { paint: function () { return put(306, 104, 1.35, brush()); }, oil: function () { return put(302, 100, 1.35, oilCan()); }, inox: function () { return put(304, 98, 1.5, shine()); } };
  function draw(c, open) {
    var s = '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + SCENE[c.id]() + path('M212,24 V180', '#cbd5e1', 2);
    return s + (open ? '<g class="found" data-cause="' + c.cause + '">' + (LOOK[c.id] ? put(306, 102, 1.6, nail(LOOK[c.id])) : TOOL[c.cause]()) + '</g>' : big(306, 118, '?'));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-rust-w', '.c8ru .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ru .wk-seg{flex-wrap:wrap}.c8ru .wk-seg button{min-height:46px;min-width:48px}.c8ru .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ru'), redraw = [];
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

  mount.model = { marks: marks, MISS: MISS, WAY: WAY, JARS: JARS, THINGS: THINGS, GAMES: GAMES, LOOK: LOOK, NEED: NEED,
    draw: { path: path, shape: shape, dot: dot, box: box, put: put, turn: turn, nail: nail, glass: glass, bike: bike, brush: brush, oilCan: oilCan, shine: shine, spoon: spoon, links: links } };
  KL.registerWidget('c8-rust/rust-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
