/* Widget for b8-snakebite: (1) how far does the venom get in the lymph vessel when the person does this, (2) who should do this: me, an adult, nobody.
 * Every guess comes before its result; only the first guess of a case counts. The distances are a made-up model, not measurements.
 * The drawing functions are pure (SVG strings) and are used by lesson.js too, so pictures and game match. No wound is drawn. */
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
  var LINE = '#334155', INK = '#0f172a', SKIN = '#f5d0b0', LYMPH = '#15803d', VENOM = '#7c3aed';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function oval(x, y, rx, ry, fill, stroke) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function venom(x, y) { return dot(x, y, 5, VENOM, '#4c1d95', 'venom'); }
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"';
  function limb(p, col, w) { return path('M' + p.map(function (a) { return a[0] + ',' + a[1]; }).join(' L'), col, w, ROUND); }
  /** A simple person from points. o: head, body (2 points), arms, legs (lists of points), shirt, trousers, hair. */
  function person(o) {
    var h = o.head;
    return o.legs.map(function (p) { return limb(p, o.trousers || '#1e3a8a', 13) + dot(p[p.length - 1][0], p[p.length - 1][1], 6, SKIN, LINE); }).join('') + limb(o.body, o.shirt || '#0891b2', 27) +
      o.arms.map(function (p) { return limb(p, SKIN, 8); }).join('') + dot(h[0], h[1], 15, SKIN, LINE) +
      path('M' + (h[0] - 14) + ',' + (h[1] - 4) + ' A15,15 0 0 1 ' + (h[0] + 14) + ',' + (h[1] - 4), o.hair || '#1f2937', 6);
  }
  function splint(x, y, w) { return box(x, y, w, 8, '#d6a35c', '#7c4a12', 2, 'splint') + path('M' + (x + 10) + ',' + (y - 4) + ' v20 M' + (x + w - 10) + ',' + (y - 4) + ' v20', '#ffffff', 6) + path('M' + (x + 6) + ',' + (y - 4) + ' v20 M' + (x + w - 6) + ',' + (y - 4) + ' v20', '#64748b', 1.5); }
  function lying(o) {
    return person({ head: [20, 0], body: [[46, 2], [84, 2]], arms: [[[50, -2], [66, 8], [82, 2]]], legs: [[[88, 4], [142, 4]]], shirt: o && o.shirt }) + (o && o.splint ? splint(98, 0, 46) : '');
  }
  var STAND = { head: [0, -58], body: [[0, -30], [0, 4]], arms: [[[-6, -30], [-20, -8]], [[6, -30], [20, -8]]], legs: [[[-5, 8], [-9, 56]], [[5, 8], [9, 56]]] };
  function standing(more) { var o = {}, k; for (k in STAND) o[k] = STAND[k]; for (k in more || {}) o[k] = more[k]; return person(o); }
  /** Two adults with a stretcher, about 230 wide, centre 0,0. */
  function carry() {
    return standing2(-104, 1) + standing2(104, -1) + path('M-88,-2 H88', '#7c4a12', 6) + box(-72, -4, 144, 9, '#fef3c7', '#a16207', 3) + put(-78, -18, 1, lying({ splint: true, shirt: '#ea580c' }));
  }
  function standing2(x, d) { return put(x, 0, 1, standing({ arms: [[[0, -28], [d * 14, -2]]], legs: [[[-3, 8], [-12, 56]], [[3, 8], [12, 56]]], shirt: '#475569' })); }
  /** A small calm snake moving right, about 120 wide. */
  function snake(col, dark) {
    var d = 'M-56,10 Q-42,-14 -26,4 Q-10,22 4,4 Q16,-12 34,-2';
    return path(d, dark || '#365314', 15, ROUND) + path(d, col || '#84cc16', 10, ROUND) + oval(42, -3, 14, 9, col || '#84cc16', dark || '#365314') + dot(46, -6, 2, INK, INK) + path('M56,-3 h8 l5,-4 M64,-3 l5,4', '#b91c1c', 2);
  }
  function phone() { return box(-26, -48, 52, 96, '#1e293b', '#0f172a', 9) + box(-20, -38, 40, 72, '#fee2e2', '#fee2e2', 3) + path('M-8,-14 Q-10,8 10,14 L14,6 L6,2 L2,5 Q-3,0 -4,-6 L0,-10 L-4,-18 Z', '#b91c1c', 3); }
  function hand(x, y) { return put(x, y, 1, shape('M-34,40 V-4 Q-34,-12 -26,-12 V-30 Q-26,-38 -18,-38 Q-10,-38 -10,-30 V-36 Q-10,-44 -2,-44 Q6,-44 6,-36 V-30 Q6,-38 14,-38 Q22,-38 22,-30 V-10 Q34,-20 38,-10 L22,14 V40 Z', SKIN)); }
  function ban(k) { return dot(0, 0, 34 * k, 'none', '#dc2626') + path('M' + -24 * k + ',' + -24 * k + ' L' + 24 * k + ',' + 24 * k, '#dc2626', 6); }

  /* The lower leg lying down, foot on the left, knee on the right, 236 wide; the lymph vessel is y = 0 with one-way valves. */
  var VALVES = [82, 112, 142, 172, 202], REACH = { near: 72, mid: 134, far: 222 };
  function valve(x) { return path('M' + (x - 5) + ',-8 L' + (x + 3) + ',0 L' + (x - 5) + ',8', '#14532d', 2.5, ' class="valve"'); }
  function leg(level, squeeze) {
    var i, s = shape('M236,-42 Q150,-46 70,-26 L54,-28 L44,-62 Q34,-74 20,-64 L14,16 Q16,28 32,28 L70,26 Q150,46 236,40 Z', SKIN, '#b45309');
    if (squeeze) s += oval(118, -24, 34, 9, '#f87171', '#991b1b') + oval(186, -27, 34, 9, '#f87171', '#991b1b') + oval(118, 24, 34, 8, '#f87171', '#991b1b') + oval(186, 27, 34, 8, '#f87171', '#991b1b');
    s += box(46, -9, 190, 18, '#dcfce7', LYMPH, 5) + VALVES.map(valve).join('');
    if (!level) return s + [[34, -8], [30, 6], [42, 14], [40, -18], [28, -22], [54, 0]].map(function (p) { return venom(p[0], p[1]); }).join('');
    for (i = 0; i < 6; i++) s += venom(+(34 + (REACH[level] - 34) * i / 5).toFixed(1), i ? (i % 2 ? -2 : 2) : -12);
    return s;
  }

  /* ---------- cases ---------- */
  var FAR = { near: q('Đi một đoạn ngắn', 'Only a short way'), mid: q('Tới lưng chừng', 'About halfway'), far: q('Đi rất xa', 'A long way') };
  var WHO = { me: q('Con làm được ngay', 'I can do it now'), adult: q('Để người lớn làm', 'Leave it to an adult'), no: q('Đừng ai làm', 'Nobody should do it') };
  function mk(set) { return function (id, cause, opts, ask, why) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return set[k]; }), answer: opts.indexOf(cause), ask: ask, why: why }; }; }
  var move = mk(FAR), task = mk(WHO);
  var MOVES = [
    move('m1', 'far', ['far', 'near', 'mid'], q('Chú Hai bật dậy, chạy ra cổng gọi xe.', 'Hai jumps up and runs to the gate to call a car.'), q('Chạy thì bắp chân co rất mạnh và liên tục. Mỗi lần co là một lần ép.', 'Running makes the calf squeeze hard, again and again. Every squeeze is a push.')),
    move('m2', 'near', ['mid', 'far', 'near'], q('Chú Hai nằm yên trên chõng, chân đã nẹp.', 'Hai lies still on a bench with the leg in a splint.'), q('Bắp chân nghỉ, ít có gì ép, nên các chấm đi rất chậm.', 'The calf is resting. Little pushes on the vessel, so the dots move very slowly.')),
    move('m3', 'far', ['near', 'mid', 'far'], q('Chú Hai tự đạp xe tới trạm y tế.', 'Hai cycles alone to the health station.'), q('Ngồi trên yên nhưng bắp chân vẫn co theo từng vòng đạp.', 'Hai is sitting, but the calf still squeezes with every turn of the pedals.')),
    move('m4', 'mid', ['far', 'mid', 'near'], q('Chú Hai nằm, nhưng chốc chốc lại co duỗi cổ chân xem còn đau không.', 'Hai lies down but bends the ankle now and then to see if it still hurts.'), q('Cử động nhỏ thì cơ cũng co. Ít hơn chạy, mà vẫn hơn nằm yên.', 'Small movements use muscles too. It is less than running but more than lying still.')),
    move('m5', 'mid', ['near', 'mid', 'far'], q('Chú Hai đứng dậy thay chiếc quần lấm bùn rồi mới nằm xuống.', 'Hai gets up to change muddy trousers, then lies down.'), q('Đứng lên, nhấc chân, cúi người đều dùng cơ. Quần bẩn cứ để đó.', 'Getting up, lifting a leg and bending all use muscles. The muddy trousers can wait.')),
    move('m6', 'near', ['near', 'far', 'mid'], q('Chú Hai nằm trên cáng, hai người khiêng ra xe. Chân đã nẹp.', 'Hai lies on a stretcher while two people carry it to a car. The leg is in a splint.'), q('Chú vẫn tới được xe, còn cơ dùng sức là cơ của người khiêng.', 'Hai still gets to the car, but the muscles at work belong to the carriers.'))
  ];
  var TASKS = [
    task('g1', 'me', ['no', 'me', 'adult'], q('Bác Tư bị cắn ở mu bàn tay. Tháo nhẫn và đồng hồ ở tay ấy ra.', 'Tu was bitten on the back of the hand. Take the ring and watch off that hand.'), q('Làm sớm thì dễ. Tay sưng lên rồi thì nhẫn thắt chặt lại.', 'It is easy early on. Once the hand swells, the ring gets tight.')),
    task('g2', 'adult', ['adult', 'no', 'me'], q('Buộc thanh gỗ dọc cẳng chân bị cắn cho chân khỏi cử động.', 'Tie a piece of wood along the bitten leg so that it cannot move.'), q('Nẹp là việc nên làm, nhưng cần tay người lớn để không lay chân nhiều.', 'A splint is a good idea, but it takes adult hands to do it without moving the leg much.')),
    task('g3', 'no', ['no', 'adult', 'me'], q('Rạch vết cắn rồi hút nọc ra.', 'Cut the bite and suck the venom out.'), q('Cách này không có ích, còn làm chảy máu và nhiễm trùng.', 'It does not help, and it can cause bleeding and infection.')),
    task('g4', 'adult', ['me', 'no', 'adult'], q('Đưa bác Tư ra xe mà bác không phải bước.', 'Get Tu to the car without Tu taking a step.'), q('Người lớn khiêng bằng cáng, võng hay ghế. Con đi trước mở cửa, soi đèn.', 'Adults carry with a stretcher, a hammock or a chair. You can go ahead, open doors and hold a light.')),
    task('g5', 'me', ['adult', 'no', 'me'], q('Gọi 115, nói địa chỉ và giờ bị cắn.', 'Call 115 and give the address and the time of the bite.'), q('Con nói rõ được địa chỉ là giúp được rất nhiều rồi.', 'Giving a clear address is already a great help.')),
    task('g6', 'no', ['me', 'no', 'adult'], q('Chườm đá lên vết cắn cho đỡ sưng.', 'Put ice on the bite to bring the swelling down.'), q('WHO và Bệnh viện Bạch Mai đều dặn đừng chườm đá vết rắn cắn.', 'WHO and Bach Mai Hospital both say not to put ice on a snakebite.'))
  ];
  var GAMES = [
    { id: 'moves', task: 'b8sb-t1', name: q('Nọc đi được bao xa?', 'How far does it get?'), rule: q('Giả sử chú Hai vừa bị rắn cắn ở bàn chân. Chấm tím là nọc, ống xanh là mạch bạch huyết chạy về phía tim. Đoán xem sau cùng một lúc, nọc đi tới đâu.', 'Suppose a snake has just bitten Hai on the foot. Purple dots are venom; the green tube is a lymph vessel running towards the heart. Guess how far the venom gets in the same time.'), cases: MOVES },
    { id: 'tasks', task: 'b8sb-t2', name: q('Việc này của ai?', 'Whose job is it?'), rule: q('Bác Tư vừa bị rắn cắn, có con và mấy người lớn ở đó. Con chọn xem việc này nên để ai làm.', 'A snake has just bitten Tu. You and some adults are there. Choose who should do this.'), cases: TASKS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  var SCENE = {
    m1: function () { return person({ head: [84, 36], body: [[80, 62], [70, 98]], arms: [[[80, 64], [102, 80], [116, 66]], [[78, 64], [54, 78], [46, 94]]], legs: [[[70, 102], [98, 116], [92, 150]], [[68, 102], [48, 130], [18, 134]]] }); },
    m2: function () { return box(4, 118, 144, 10, '#d6a35c', '#7c4a12', 3) + path('M18,130 V156 M134,130 V156', '#7c4a12', 6) + put(4, 102, 0.94, lying({ splint: true })); },
    m3: function () { return dot(36, 138, 22, 'none', LINE) + dot(118, 138, 22, 'none', LINE) + path('M36,138 L64,104 H104 L118,138 M64,104 L78,138 L104,104 M104,104 L100,84 H112', LINE, 4) + person({ head: [80, 28], body: [[76, 54], [64, 86]], arms: [[[78, 56], [108, 82]]], legs: [[[64, 90], [90, 106], [80, 142]]] }); },
    m4: function () { return box(4, 118, 144, 10, '#d6a35c', '#7c4a12', 3) + path('M18,130 V156 M134,130 V156', '#7c4a12', 6) + put(4, 102, 0.94, lying({})) + path('M118,84 Q136,72 146,88 M146,88 l-10,-2 M146,88 l4,-10', '#b45309', 4); },
    m5: function () { return person({ head: [70, 34], body: [[72, 62], [66, 92]], arms: [[[74, 64], [98, 88], [104, 108]]], legs: [[[62, 98], [56, 152]], [[68, 98], [100, 104], [96, 132]]] }) + shape('M84,122 L114,118 L120,152 L104,154 L102,138 L98,156 L82,156 Z', '#a16207', '#713f12'); },
    m6: function () { return put(78, 104, 0.6, carry()); },
    g1: function () { return hand(104, 96) + path('M96,72 H112', '#eab308', 7) + box(68, 122, 62, 14, '#1e293b', '#0f172a', 3) + dot(99, 129, 13, '#e0f2fe', '#0f172a'); },
    g2: function () { return put(20, 84, 1.15, lying({ splint: true, shirt: '#0891b2' })); },
    g3: function () { return shape('M44,124 L58,116 L150,58 Q160,56 158,64 L66,130 Z', '#e2e8f0', LINE) + shape('M20,140 L48,120 L58,132 L30,152 Q18,152 20,140 Z', '#7c2d12', '#451a03'); },
    g4: function () { return put(104, 104, 0.8, carry()); },
    g5: function () { return put(104, 100, 1.25, phone()); },
    g6: function () { return [[58, 90], [98, 84], [138, 92], [78, 126], [118, 128]].map(function (p) { return box(p[0] - 17, p[1] - 17, 34, 34, '#e0f2fe', '#0284c7', 6) + path('M' + (p[0] - 9) + ',' + (p[1] - 7) + ' h9', '#ffffff', 4); }).join(''); }
  };
  function child() { return standing({ shirt: '#f59e0b' }); }
  var RESULT = {
    me: function () { return put(310, 112, 1.05, child()) + path('M346,60 l10,12 l20,-26', LYMPH, 7); },
    adult: function () { return put(290, 108, 1.15, standing({ shirt: '#475569' })) + put(346, 126, 0.85, child()); },
    no: function () { return put(310, 100, 1.6, ban(1)); }
  };
  function draw(c, open) {
    var s = '<rect width="400" height="204" rx="16" fill="#f8fafc"/>', g = open ? '<g class="found" data-cause="' + c.cause + '">' : '';
    if (c.id.charAt(0) === 'm') return s + SCENE[c.id]() + (open ? g + put(154, 110, 1, leg(c.cause, c.cause !== 'near')) + '</g>' : put(154, 110, 1, leg()) + big(330, 54, '?'));
    return s + SCENE[c.id]() + path('M216,24 V180', '#cbd5e1', 2) + (open ? g + RESULT[c.cause]() + '</g>' : big(310, 118, '?'));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-snakebite-w', '.b8sb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sb .wk-seg{flex-wrap:wrap}.b8sb .wk-seg button{min-height:46px;min-width:48px}.b8sb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sb'), redraw = [];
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

  mount.model = { marks: marks, FAR: FAR, WHO: WHO, MOVES: MOVES, TASKS: TASKS, GAMES: GAMES, NEED: NEED, REACH: REACH,
    draw: { path: path, shape: shape, dot: dot, box: box, oval: oval, put: put, venom: venom, limb: limb, person: person, standing: standing, lying: lying, carry: carry, snake: snake, phone: phone, hand: hand, ban: ban, valve: valve, splint: splint } };
  KL.registerWidget('b8-snakebite/venom-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
