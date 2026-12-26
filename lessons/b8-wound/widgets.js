/* Widget for b8-wound: (1) who does this repair job (platelets, fibrin threads or skin cells), (2) small cut: care for it at home, see a doctor or call 115.
 * Every guess comes before its result; only the first guess of a case counts. People and stories are made up; drawings are not to scale.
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
  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function redCell(x, y, cls) { return '<ellipse class="' + (cls || 'red') + '" cx="' + x + '" cy="' + y + '" rx="13" ry="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="5" ry="3" fill="#fca5a5" stroke="#fca5a5" stroke-width="1"/>'; }
  /** A platelet: a small yellow star with six points. */
  function platelet(x, y) {
    var d = '', i, a, r;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; r = i % 2 ? 5 : 10; d += (i ? ' L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1); }
    return shape(d + ' Z', '#fde047', '#854d0e', 2, 'plt');
  }
  function drop(x, y) { return shape('M' + x + ',' + (y - 9) + ' Q' + (x + 8) + ',' + (y + 3) + ' ' + x + ',' + (y + 6) + ' Q' + (x - 8) + ',' + (y + 3) + ' ' + x + ',' + (y - 9) + ' Z', '#f87171', '#7f1d1d', 1.5, 'drop'); }
  var PLUG = [[-22, 1], [22, 0], [-7, 5], [9, -4], [-14, -13], [16, 14], [0, 18]];
  /** A small blood vessel cut lengthwise, 380 wide, centre line y = 0. o: half (half width inside), gap (half width of the tear), plt (count),
   *  net (threads), held (red cells caught), leak (drops outside). */
  function vessel(o) {
    var H = o.half, G = o.gap || 0, top = -H - 12, i, s = box(-190, -H, 380, 2 * H, '#fee2e2', '#fee2e2');
    if (G) s += box(-190, top, 190 - G, 12, '#fb923c', '#9a3412', 0, 'wall') + box(G, top, 190 - G, 12, '#fb923c', '#9a3412', 0, 'wall'); else s += box(-190, top, 380, 12, '#fb923c', '#9a3412', 0, 'wall');
    s += box(-190, H, 380, 12, '#fb923c', '#9a3412', 0, 'wall');
    [-160, -112, -66, 66, 110, 158].forEach(function (x, j) { s += redCell(x, (j % 2 ? 1 : -1) * Math.max(0, H - 13)); });
    for (i = 0; i < (o.leak || 0); i++) s += drop(-12 + 24 * (i % 2), top - 8 - 15 * i);
    if (o.held) s += [[-15, 4], [15, 8], [0, -9]].map(function (p) { return redCell(p[0], p[1] - H + 6, 'held'); }).join('');
    PLUG.slice(0, o.plt || 0).forEach(function (p) { s += platelet(p[0] * Math.min(1, G / 28), -H - 6 + p[1]); });
    if (o.net) s += path('M' + (-G - 8) + ',' + (top + 1) + ' L' + (G + 6) + ',' + (-H + 18) + ' M' + (-G - 8) + ',' + (-H + 4) + ' L' + (G + 8) + ',' + (top + 3) + ' M' + (-G) + ',' + (-H + 22) + ' L' + (G + 8) + ',' + (-H - 4) + ' M-10,' + (top - 5) + ' L6,' + (-H + 28) + ' M12,' + (top - 5) + ' L-12,' + (-H + 28), '#0f766e', 3, ' class="net"');
    return s;
  }
  function brick(x, y, w, cls) { return box(x, y, w, 15, cls ? '#fbcfe8' : '#fcd9b6', cls ? '#be185d' : '#c2410c', 5, cls || 'old'); }
  /** Skin seen from the side, 380 wide; the surface is y = 0. o: open (half width of the hole), fresh (rows of new cells from each edge, 'all' closes it), scab. */
  function skin(o) {
    var W = o.open, s = box(-190, 30, 380, 46, '#fee2e2', '#fecaca'), x;
    [0, 15].forEach(function (y) { for (x = -190; x < -W - 1; x += 38) s += brick(x, y, Math.min(38, -W - x)); for (x = 190; x > W + 1; x -= 38) s += brick(x - Math.min(38, x - W), y, Math.min(38, x - W)); });
    if (o.fresh === 'all') for (x = -W; x < W; x += 19) s += brick(x, 15, 19, 'fresh');
    else if (o.fresh && !o.scab) for (x = 0; x < o.fresh; x++) s += brick(-W + 19 * x, 15, 19, 'fresh') + brick(W - 19 * (x + 1), 15, 19, 'fresh');
    if (o.scab) s += box(-W, 13, 2 * W, 18, '#fee2e2', '#fee2e2') + (o.fresh ? [-1, 1].map(function (d) { var r = ''; for (x = 0; x < o.fresh; x++) r += brick(d < 0 ? -W + 19 * x : W - 19 * (x + 1), 15, 19, 'fresh'); return r; }).join('') : '') + shape('M' + (-W - 8) + ',-2 Q' + (-W / 2) + ',-20 0,-15 Q' + (W / 2) + ',-20 ' + (W + 8) + ',-2 L' + W + ',13 H' + (-W) + ' Z', '#92400e', '#451a03', 2.5, 'scab');
    return s;
  }
  /** A fingertip pointing right, about 130 wide, centre 0,0; state: 'cut', 'plaster', 'gauze' or nothing. */
  function finger(state, col) {
    return shape('M-76,-21 H34 Q58,-21 58,0 Q58,21 34,21 H-76 Z', col || '#f5d0b0') + shape('M30,-17 Q50,-16 51,-2 H32 Q26,-9 30,-17 Z', '#fff1f2', '#b45309', 2) +
      (state === 'cut' ? path('M-10,-7 L6,7', '#b91c1c', 4, ' stroke-linecap="round"') : state === 'plaster' ? box(-22, -23, 34, 46, '#fdba74', '#9a3412', 5) + box(-14, -10, 18, 20, '#ffedd5', '#ffedd5', 2) : state === 'gauze' ? box(-32, -31, 52, 62, '#ffffff', '#64748b', 6) + path('M-20,-30 V30 M-6,-30 V30 M8,-30 V30 M-31,-12 H19 M-31,8 H19', '#cbd5e1', 1.5) : '');
  }
  function tap() { return shape('M-46,-20 H4 Q22,-20 22,-2 V12 H4 V-2 H-46 Z', '#cbd5e1') + path('M-22,-20 V-34 M-36,-34 H-8', LINE, 6); }
  function water(x, y, h) { return path('M' + (x - 6) + ',' + y + ' V' + (y + h) + ' M' + (x + 6) + ',' + y + ' V' + (y + h), '#0ea5e9', 5); }
  function phone() { return box(-26, -48, 52, 96, '#1e293b', '#0f172a', 9) + box(-20, -38, 40, 72, '#fee2e2', '#fee2e2', 3) + path('M-8,-14 Q-10,8 10,14 L14,6 L6,2 L2,5 Q-3,0 -4,-6 L0,-10 L-4,-18 Z', '#b91c1c', 3); }
  function doctor() { return dot(0, -24, 17, '#f5d0b0') + shape('M-28,44 Q-28,-4 0,-4 Q28,-4 28,44 Z', '#ffffff') + path('M0,10 V32 M-11,21 H11', '#1d4ed8', 7); }
  function clock() { return dot(0, 0, 36, '#ffffff', LINE) + '<path d="M0,0 L0,-29 A29,29 0 0 1 25.1,14.5 Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/>' + path('M0,0 V-26 M0,0 L25,14', INK, 4); }
  function cat() { return shape('M-26,-8 L-24,-34 L-10,-22 H4 L18,-34 L20,-8 Q14,14 -3,14 Q-20,14 -26,-8 Z', '#cbd5e1') + dot(-12, -8, 2.5, INK, INK) + dot(6, -8, 2.5, INK, INK) + path('M-7,1 L-3,4 L1,1 M-30,0 H-18 M12,0 H24', LINE, 2.5); }

  /* ---------- cases ---------- */
  var WHO = { plt: q('Tiểu cầu', 'Platelets'), fib: q('Sợi tơ máu', 'Fibrin threads'), skin: q('Tế bào da', 'Skin cells') };
  var DO = { home: q('Rửa, băng, kể bố mẹ', 'Wash, cover, tell parents'), doc: q('Nhờ đưa đi khám ngay', 'Get taken to a doctor now'), call: q('Gọi 115', 'Call 115') };
  function mk(set) { return function (id, cause, opts, ask, why) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return set[k]; }), answer: opts.indexOf(cause), ask: ask, why: why }; }; }
  var job = mk(WHO), care = mk(DO);
  var JOBS = [
    job('w1', 'plt', ['plt', 'skin', 'fib'], q('Mạch máu vừa rách được vài giây. Thứ gì bám vào mép rách trước tiên?', 'A vessel tore a few seconds ago. What clings to the torn edge first?'), q('Tiểu cầu trôi sẵn trong máu nên có mặt ngay.', 'Platelets are already drifting in the blood, so they are there at once.')),
    job('w2', 'fib', ['plt', 'skin', 'fib'], q('Nút bịt còn mềm, dòng máu cứ đẩy vào nó. Thứ gì chằng nút lại cho chắc?', 'The plug is still soft and the blood keeps pushing. What ties it down?'), q('Các sợi đan ngang dọc như lưới, giữ nút ở yên một chỗ.', 'The threads cross like a net and hold the plug in place.')),
    job('w3', 'skin', ['fib', 'plt', 'skin'], q('Vết trầy rộng đang hẹp dần từ hai mép vào giữa. Thứ gì đang bò vào?', 'A wide graze is shrinking from both edges. What is creeping in?'), q('Tế bào ở mép phân chia, con cháu của chúng lấn dần vào chỗ trống.', 'Cells at the edge divide, and the new ones spread into the gap.')),
    job('w4', 'fib', ['skin', 'fib', 'plt'], q('Mấy hồng cầu đang trôi qua bỗng mắc kẹt ở chỗ rách. Thứ gì giữ chúng lại?', 'Some red cells were drifting past and got stuck at the tear. What holds them?'), q('Hồng cầu vướng vào lưới. Vì vậy cục máu đông có màu đỏ sẫm.', 'Red cells get caught in the net. That is why a clot looks dark red.')),
    job('w5', 'plt', ['fib', 'plt', 'skin'], q('Có chỗ rách bé tới mức chưa cần đến lưới. Thứ gì bịt tạm được chỗ ấy?', 'Some tears are so tiny that no net is needed yet. What can seal them for now?'), q('Chỗ rách rất nhỏ thì vài mảnh dính chồng lên nhau đã đủ bịt tạm.', 'For a very small tear, a few pieces stuck together can seal it for a time.')),
    job('w6', 'skin', ['skin', 'fib', 'plt'], q('Hai tuần sau, vảy đã rơi. Thứ gì làm thành lớp mới nằm dưới vảy?', 'Two weeks later the scab has dropped off. What makes up the new layer that was under it?'), q('Lớp mới còn mỏng và hồng, rồi dày lên dần.', 'The new layer is still thin and pink. It slowly gets thicker.'))
  ];
  var CARE = [
    care('g1', 'home', ['doc', 'home', 'call'], q('Mép giấy cứa ngón tay An. Ép gạc một lúc thì máu ngừng, vết nông và sạch.', 'A paper edge cuts An’s finger. After some pressing the bleeding stops. The cut is shallow and clean.'), q('Vết nông, sạch, máu đã ngừng thì chăm ở nhà được.', 'A shallow, clean cut that has stopped bleeding can be cared for at home.')),
    care('g2', 'call', ['call', 'doc', 'home'], q('Chú thợ bị mảnh tôn cứa. Máu đỏ tươi vọt ra từng nhịp.', 'A sheet of metal cuts a worker. Bright red blood comes out in spurts.'), q('Máu vọt từng nhịp là cấp cứu. Trong lúc chờ, người lớn ép thật chặt.', 'Blood in spurts is an emergency. While waiting, an adult presses hard.')),
    care('g3', 'doc', ['doc', 'home', 'call'], q('Mèo lạ cắn vào tay Vy. Vết nhỏ, máu ngừng ngay. Vy đã rửa với xà phòng 15 phút.', 'A strange cat bites Vy’s hand. The mark is small and stops bleeding at once. Vy has washed it with soap for 15 minutes.'), q('Mèo cũng có thể truyền bệnh dại. Bác sĩ sẽ quyết định có cần tiêm không.', 'Cats can pass on rabies too. A doctor decides whether injections are needed.')),
    care('g4', 'call', ['home', 'doc', 'call'], q('Bố bị dao cứa, đã ép liền tay hơn 10 phút mà máu vẫn chảy.', 'A knife cuts Dad. He has pressed without a break for more than 10 minutes and it still bleeds.'), q('Ép liền chừng ấy mà chưa ngừng thì không nên tự xoay xở nữa.', 'If that much steady pressing has not stopped it, do not try to manage alone.')),
    care('g5', 'home', ['doc', 'call', 'home'], q('Hà ngã, trầy da đầu gối. Rửa dưới vòi thì đất trôi hết, máu cũng ngừng.', 'Ha falls and grazes a knee. Under the tap all the dirt washes off, and the bleeding stops.'), q('Vết nông, đã sạch. Hà băng lại rồi để ý thêm vài ngày.', 'It is shallow and clean now. Ha covers it and keeps an eye on it for some days.')),
    care('g6', 'doc', ['call', 'doc', 'home'], q('Mảnh sành cứa vào chân Bình. Máu đã ngừng, nhưng vết sâu, hai mép há ra.', 'A piece of pottery cuts Binh’s foot. The bleeding has stopped, but the cut is deep and its edges gape.'), q('Vết sâu, há miệng có thể phải khâu, dù máu đã ngừng.', 'A deep, gaping cut may need stitches, even after the bleeding stops.'))
  ];
  var GAMES = [
    { id: 'jobs', task: 'b8wd-t1', name: q('Ai làm việc này?', 'Who does this job?'), rule: q('Hình là chỗ bị thương được phóng to. Con đoán xem ai làm việc ở chỗ có dấu hỏi.', 'The picture shows the injured spot, enlarged. Guess who does the job at the question mark.'), cases: JOBS },
    { id: 'care', task: 'b8wd-t2', name: q('Tự lo hay gọi giúp?', 'Manage it or get help?'), rule: q('Mỗi câu kể một vết thương. Con chọn việc hợp nhất. Vết nào con cũng kể với người lớn.', 'Each case tells of one injury. Choose what fits best. Always tell an adult, whatever the injury.'), cases: CARE }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  var SCENE = {
    w1: [function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, leak: 2 })); }, function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, plt: 3, leak: 2 })); }],
    w2: [function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, plt: 7 })); }, function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, plt: 7, net: true })); }],
    w3: [function () { return put(200, 104, 1, skin({ open: 76 })); }, function () { return put(200, 104, 1, skin({ open: 76, fresh: 2 }) + path('M-34,-10 H-10 M-18,-18 L-10,-10 L-18,-2 M34,-10 H10 M18,-18 L10,-10 L18,-2', LINE, 4)); }],
    w4: [function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, held: true })); }, function () { return put(200, 142, 1, vessel({ half: 26, gap: 28, held: true, net: true })); }],
    w5: [function () { return put(200, 142, 1, vessel({ half: 26, gap: 9, leak: 1 })); }, function () { return put(200, 142, 1, vessel({ half: 26, gap: 9, plt: 4 })); }],
    w6: [function () { return put(200, 104, 1, skin({ open: 38 })); }, function () { return put(200, 104, 1, skin({ open: 38, fresh: 'all' })); }],
    g1: function () { return put(104, 78, 1, finger('cut')) + put(110, 156, 1, shape('M-50,-20 H40 L52,18 H-38 Z', '#ffffff') + path('M-34,-8 H30 M-30,4 H34', '#94a3b8', 2.5)); },
    g2: function () { return put(100, 126, 1, finger('cut')) + drop(108, 92) + drop(128, 74) + drop(152, 66) + drop(176, 74) + drop(192, 96); },
    g3: function () { return put(100, 66, 1.25, cat()) + put(104, 146, 1, finger()) + [[-6, -6], [8, -6]].map(function (p) { return dot(104 + p[0], 146 + p[1], 2.5, '#b91c1c', '#b91c1c'); }).join(''); },
    g4: function () { return put(100, 60, 1.05, clock()) + put(104, 148, 1, finger('gauze')); },
    g5: function () { return put(120, 58, 1, tap()) + water(133, 74, 48) + put(104, 150, 1, shape('M-70,24 Q-64,-26 0,-26 Q64,-26 70,24 Z', '#f5d0b0') + path('M-20,-10 H16 M-26,0 H22 M-16,10 H12', '#f87171', 3)); },
    g6: function () { return put(104, 100, 1.1, shape('M-76,-34 H76 V34 H-76 Z', '#f5d0b0') + shape('M-44,0 Q0,-22 44,0 Q0,22 -44,0 Z', '#fda4af', '#9f1239', 3)); }
  };
  var RESULT = { home: function () { return put(320, 100, 1, finger('plaster')); }, doc: function () { return put(310, 92, 1.25, doctor()); }, call: function () { return put(310, 102, 1.2, phone()); } };
  function draw(c, open) {
    var s = '<rect width="400" height="204" rx="16" fill="#f8fafc"/>';
    if (c.id.charAt(0) === 'w') return s + (open ? '<g class="found" data-cause="' + c.cause + '">' + SCENE[c.id][1]() + '</g>' : SCENE[c.id][0]() + big(200, c.cause === 'skin' ? 84 : 48, '?'));
    return s + SCENE[c.id]() + path('M208,24 V180', '#cbd5e1', 2) + (open ? '<g class="found" data-cause="' + c.cause + '">' + RESULT[c.cause]() + '</g>' : big(310, 118, '?'));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-wound-w', '.b8wd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8wd .wk-seg{flex-wrap:wrap}.b8wd .wk-seg button{min-height:46px;min-width:48px}.b8wd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8wd'), redraw = [];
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

  mount.model = { marks: marks, WHO: WHO, DO: DO, JOBS: JOBS, CARE: CARE, GAMES: GAMES, NEED: NEED,
    draw: { path: path, shape: shape, dot: dot, box: box, put: put, redCell: redCell, platelet: platelet, drop: drop, vessel: vessel, skin: skin, finger: finger, tap: tap, water: water, phone: phone, doctor: doctor, clock: clock } };
  KL.registerWidget('b8-wound/repair-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
