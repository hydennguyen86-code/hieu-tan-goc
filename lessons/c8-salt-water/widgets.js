/* Widget for c8-salt-water: (1) does this change make the water saltier, fresher, or neither; (2) may this water go on this crop, now.
 * Every guess comes before its result; only the first guess of a case counts. Readings and stories are made up; the crop limits come from the
 * Ben Tre agriculture department (2022), see lesson.js. Dots stand for salt: dots per height of water follow the real change.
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
  var LINE = '#334155', FRESH = '#bfdbfe', SALTY = '#5eead4', BLUE = '#1d4ed8';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2.5"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** A tank standing on y = 0, centre x = 0. o: w, H (wall height), water (height), n (salt dots, evenly spread), mud, lid. */
  function tank(o) {
    var w = o.w || 112, H = o.H || 104, h = o.water, rows = Math.ceil(o.n / 4), s = '', i, r, c;
    for (i = 0; i < o.n; i++) { r = Math.floor(i / 4); c = i % 4; s += dot((-w / 2 + w * (c + 0.5) / 4).toFixed(1), (-h * (r + 0.5) / rows).toFixed(1), 5, '#ffffff', '#0f766e', 'salt'); }
    return box(-w / 2, -h, w, h, o.color || FRESH, o.color || FRESH, 0, 'water') + s + (o.mud ? [[-40, -4], [-14, -5], [12, -4], [38, -5]].map(function (p) { return dot(p[0], p[1], 5, '#92400e', '#451a03', 'mud'); }).join('') : '') +
      path('M' + (-w / 2) + ',' + (-H) + ' V0 H' + (w / 2) + ' V' + (-H), LINE, 4) + (o.lid ? box(-w / 2 - 6, -H - 10, w + 12, 12, '#a16207', '#713f12', 4, 'lid') : '');
  }
  function sun(r) { var s = '', i, a; r = r || 16; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += 'M' + (Math.cos(a) * (r + 5)).toFixed(1) + ',' + (Math.sin(a) * (r + 5)).toFixed(1) + ' L' + (Math.cos(a) * (r + 13)).toFixed(1) + ',' + (Math.sin(a) * (r + 13)).toFixed(1) + ' '; } return dot(0, 0, r, '#facc15', '#ca8a04') + path(s.trim(), '#ca8a04', 3.5); }
  function rain() { return shape('M-40,4 Q-46,-18 -24,-18 Q-14,-36 8,-26 Q34,-32 36,-8 Q48,4 34,8 H-34 Z', '#cbd5e1') + path('M-24,16 l-5,12 M-4,16 l-5,12 M16,16 l-5,12', BLUE, 4); }
  function vapour() { return path('M-24,0 q8,-9 0,-18 q-8,-9 0,-18 M0,0 q8,-9 0,-18 q-8,-9 0,-18 M24,0 q8,-9 0,-18 q-8,-9 0,-18', '#64748b', 4); }
  function drop(k, fill) { return put(0, 0, k || 1, shape('M0,-26 Q22,4 14,16 Q0,30 -14,16 Q-22,4 0,-26 Z', fill || '#60a5fa', BLUE, 2.5, 'drop')); }
  /** Pocket meter, 60 wide, 130 high, centre 0,0: a pen with an empty screen. */
  function meter() { return box(-24, -60, 48, 84, '#fde68a', '#92400e', 9) + box(-16, -48, 32, 26, '#ecfccb', LINE, 3, 'screen') + dot(0, 4, 7, '#f87171') + shape('M-14,24 H14 L8,58 H-8 Z', '#e2e8f0'); }
  /** A tree, foot at 0,0, about 110 high. */
  function tree(kind) {
    var f = { mango: '#f59e0b', soursop: '#65a30d', rambutan: '#dc2626', longan: '#a16207' }[kind];
    if (kind === 'rice') return [-30, -10, 10, 30].map(function (x) { return path('M' + x + ',0 Q' + (x - 2) + ',-50 ' + (x + 12) + ',-76 M' + x + ',0 Q' + (x - 8) + ',-30 ' + (x - 14) + ',-44', '#65a30d', 5) + [0, 9, 18].map(function (d) { return dot(x + 13 + d / 5, -76 + d, 4, '#fbbf24', '#a16207'); }).join(''); }).join('');
    if (kind === 'banana') return path('M0,0 V-58', '#84cc16', 13) + ['M0,-58 Q-30,-96 -56,-54 Q-28,-66 0,-58 Z', 'M0,-58 Q30,-96 56,-54 Q28,-66 0,-58 Z', 'M0,-58 Q-24,-112 -8,-114 Q10,-96 0,-58 Z'].map(function (d) { return shape(d, '#22c55e', '#166534'); }).join('') + path('M14,-48 q10,8 4,20 M22,-50 q10,8 4,20', '#facc15', 7);
    if (kind === 'coconut') return path('M0,0 Q10,-40 2,-78', '#a16207', 10) + ['M2,-78 Q-28,-108 -54,-74 Q-24,-84 2,-78 Z', 'M2,-78 Q34,-108 58,-74 Q28,-84 2,-78 Z', 'M2,-78 Q-20,-70 -36,-40 Q-8,-56 2,-78 Z', 'M2,-78 Q24,-70 40,-40 Q12,-56 2,-78 Z'].map(function (d) { return shape(d, '#22c55e', '#166534'); }).join('') + dot(-4, -68, 7, '#a3e635') + dot(9, -66, 7, '#a3e635');
    if (kind === 'durian') return path('M0,0 V-50', '#92400e', 10) + shape('M0,-114 L42,-40 H-42 Z', '#16a34a', '#14532d') + [[-14, -52], [14, -56]].map(function (p) { return shape('M' + (p[0] - 11) + ',' + p[1] + ' l4,-9 l4,3 l3,-7 l4,7 l4,-3 l3,9 l-4,10 h-14 Z', '#d9f99d', '#3f6212', 2); }).join('');
    return path('M0,0 V-44', '#92400e', 11) + dot(0, -72, 38, '#22c55e', '#166534') + [[-20, -64], [0, -88], [18, -62], [-2, -54]].map(function (p) { return dot(p[0], p[1], 7, f, '#422006'); }).join('');
  }
  /** A sluice gate across a canal, 120 wide, foot at 0,0. */
  function gate(open) { return box(-56, -100, 14, 100, '#94a3b8') + box(42, -100, 14, 100, '#94a3b8') + box(-56, -114, 112, 14, '#64748b') + box(-42, open ? -100 : -62, 84, open ? 36 : 62, '#f59e0b', '#92400e', 2, open ? 'gate-open' : 'gate-shut'); }

  /* ---------- cases ---------- */
  var MOVE = { up: q('Mặn hơn', 'Saltier'), down: q('Nhạt hơn', 'Less salty'), same: q('Vẫn như cũ', 'No change') };
  var CARE = { go: q('Tưới được', 'Water with it'), wait: q('Chưa tưới, chờ nước nhạt hơn', 'Not yet, wait for fresher water'), test: q('Chưa biết, phải đo đã', 'Not known, measure first') };
  function mk(set) { return function (id, cause, opts, ask, why, more) { return { id: id, cause: cause, keys: opts, opts: opts.map(function (k) { return set[k]; }), answer: opts.indexOf(cause), ask: ask, why: why, more: more }; }; }
  var move = mk(MOVE), care = mk(CARE);
  // more = [salt dots, water height] after the change; every tank starts with 8 dots in a height of 50.
  var MIX = [
    move('m1', 'down', ['down', 'up', 'same'], q('Lu mở nắp, bên trong có nước lợ. Một cơn mưa rào làm nước trong lu dâng cao gần gấp đôi.', 'An open jar holds slightly salty water. A heavy shower nearly doubles the height of the water.'), q('Nước mưa gần như không có muối. Muối cũ chia ra trong nhiều nước hơn.', 'Rain water has almost no salt. The old salt is now spread through more water.'), [8, 90]),
    move('m2', 'same', ['up', 'down', 'same'], q('Lấy gáo múc nửa lu nước lợ đem đi. Phần nước còn lại trong lu thì sao?', 'Half of the slightly salty water is scooped out and taken away. What about the water left in the jar?'), q('Gáo múc đi cả nước lẫn muối. Mỗi 1 000 g nước còn lại vẫn có chừng ấy gam muối.', 'The scoop takes away both water and salt. Each 1,000 g of what is left still has as many grams of salt.'), [4, 25]),
    move('m3', 'up', ['same', 'down', 'up'], q('Một đĩa nước biển để trên bệ cửa sổ. Mấy hôm sau, nước trong đĩa vơi đi gần một nửa.', 'A dish of sea water stands on a window sill. A few days later almost half of the water has gone.'), q('Chỉ có nước bay hơi. Muối ở lại trong phần nước còn lại.', 'Only the water evaporated. The salt stayed in what is left.'), [8, 28]),
    move('m4', 'down', ['same', 'down', 'up'], q('Lu đang có nước 3‰. Đổ thêm vào đó một lượng nước giếng 1‰.', 'A jar holds water at 3‰. Some well water at 1‰ is poured in.'), q('Nước giếng cũng có muối, nhưng ít hơn. Trộn vào thì độ mặn nằm giữa 1‰ và 3‰.', 'The well water has salt too, but less. The mixture ends up between 1‰ and 3‰.'), [11, 90]),
    move('m5', 'same', ['up', 'same', 'down'], q('Nước lợ lẫn bùn được rót qua mấy lớp vải. Nước chảy xuống trong veo.', 'Muddy, slightly salty water is poured through layers of cloth. It comes out clear.'), q('Vải giữ được hạt bùn. Muối đã tan nên lọt qua hết cùng với nước.', 'Cloth holds back grains of mud. The salt is dissolved, so it passes through with the water.'), [8, 50]),
    move('m6', 'up', ['up', 'same', 'down'], q('Cô cho nước lợ vào nồi mở nắp, đun sôi thật lâu. Nước cạn đi thấy rõ.', 'A teacher boils slightly salty water for a long time in an open pot. The level goes down clearly.'), q('Hơi bay lên là hơi nước. Đun càng lâu, nước còn lại càng mặn.', 'What rises is water vapour. The longer it boils, the saltier the rest gets.'), [8, 30])
  ];
  // more = [crop drawing, highest salinity for that crop, reading in ‰ or null when there is no reading to trust]
  var FIELD = [
    care('f1', 'wait', ['test', 'wait', 'go'], q('Chôm chôm chỉ nên tưới bằng nước dưới 0,3‰. Vừa đo nước rạch được 0,7‰.', 'Rambutan should only get water below 0.3‰. The creek has just been measured at 0.7‰.'), q('0,7 lớn hơn 0,3. Tạm dùng nước đã trữ và đo lại khi con nước đổi.', '0.7 is more than 0.3. Use stored water for now and measure again when the tide changes.'), ['rambutan', 0.3, 0.7]),
    care('f2', 'go', ['go', 'test', 'wait'], q('Xoài chịu được nước dưới 3‰. Vừa đo nước mương được 1,2‰.', 'Mango can take water below 3‰. The ditch has just been measured at 1.2‰.'), q('1,2 còn dưới 3 khá xa. Vẫn nên tưới vừa đủ, để đất khỏi nhận thêm nhiều muối.', '1.2 is well below 3. Still, water only as much as needed, so the soil does not get much extra salt.'), ['mango', 3, 1.2]),
    care('f3', 'test', ['test', 'go', 'wait'], q('Nhãn chịu được nước dưới 1‰. Số đo 0,6‰ là của tuần trước. Từ đó tới nay triều lên rất cao.', 'Longan can take water below 1‰. The reading of 0.6‰ is a week old, and the tides have been very high since.'), q('Triều cao có thể đã đẩy nước mặn vào sâu hơn. Số đo cũ không nói được về nước hôm nay.', 'High tides may have pushed salt water further in. An old reading says nothing about today’s water.'), ['longan', 1, null]),
    care('f4', 'wait', ['test', 'go', 'wait'], q('Lúa đang trổ, chịu được nước dưới 1‰. Vừa đo nước kênh được 1,6‰.', 'The rice is flowering and can take water below 1‰. The canal has just been measured at 1.6‰.'), q('1,6 đã vượt 1. Lúc trổ bông, cây lúa lại càng sợ mặn.', '1.6 is above 1. Rice is especially easy to harm while it flowers.'), ['rice', 1, 1.6]),
    care('f5', 'test', ['wait', 'go', 'test'], q('Chuối chịu được nước dưới 1‰. Chú chấm một giọt nước rạch lên lưỡi rồi bảo: “Không mặn.”', 'Banana can take water below 1‰. A neighbour puts a drop of creek water on the tongue and says: “Not salty.”'), q('Lưỡi không cho ra con số. Muốn so với mức 1‰ thì phải có máy đo.', 'A tongue gives no number. To compare with 1‰ you need a meter.'), ['banana', 1, null]),
    care('f6', 'go', ['wait', 'go', 'test'], q('Mãng cầu xiêm chịu được nước dưới 3‰. Vừa đo nước ao được 0,9‰.', 'Soursop can take water below 3‰. The pond has just been measured at 0.9‰.'), q('0,9 nhỏ hơn 3 nhiều. Nước này mà đem tưới chôm chôm thì lại không được.', '0.9 is much less than 3. The same water would not be fit for rambutan.'), ['soursop', 3, 0.9])
  ];
  var GAMES = [
    { id: 'mix', task: 'c8sw-t1', name: q('Mặn hay nhạt?', 'Saltier or not?'), rule: q('Độ mặn của nước thay đổi thế nào? Mỗi chấm trắng trong hình thay cho một ít muối đã tan.', 'How does the salinity change? Each white dot in the picture stands for a little dissolved salt.'), cases: MIX },
    { id: 'field', task: 'c8sw-t2', name: q('Tưới được chưa?', 'Ready to water?'), rule: q('Con so nước với mức cây chịu được. Số đo trong trò là giả sử. Mức cho từng cây lấy theo ngành nông nghiệp Bến Tre.', 'Compare the water with what the crop can take. The readings are made up. The limits come from the Ben Tre agriculture department.'), cases: FIELD }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 46, weight: 800, fill: '#b45309' }); }
  var SIDE = {
    m1: function () { return put(104, 42, 0.9, rain()); },
    m2: function () { return put(104, 40, 1, box(-26, -14, 52, 26, '#d97706', '#78350f', 8) + path('M26,-6 H70', '#78350f', 7)); },
    m3: function () { return put(104, 40, 1, sun(15)); },
    m4: function () { return put(104, 40, 1, shape('M-34,-18 L16,-18 L30,14 L-20,14 Z', '#94a3b8') + path('M-32,-14 q-8,14 -8,34', '#60a5fa', 6)); },
    m5: function () { return shape('M44,32 H164 L122,60 H86 Z', '#fef3c7', '#a16207') + path('M64,40 H144 M80,50 H128', '#a16207', 2.5); },
    m6: function () { return put(104, 62, 1, vapour()) + path('M72,196 q8,-14 0,-20 M104,196 q8,-14 0,-20 M136,196 q8,-14 0,-20', '#ea580c', 5); }
  };
  var SIGN = { go: function () { return put(300, 104, 1.9, drop(1)); }, wait: function () { return put(300, 160, 1, gate(false)); }, test: function () { return put(300, 104, 1.1, meter()); } };
  function draw(c, open) {
    var mix = !!SIDE[c.id], foot = c.id === 'm6' ? 170 : 184;
    var s = '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (mix ? SIDE[c.id]() + put(104, foot, 1, tank({ water: 50, n: 8, H: 96, mud: c.id === 'm5' })) : put(104, 170, 1.15, tree(c.more[0])) + path('M34,172 H176', '#92400e', 6)) + path('M212,24 V180', '#cbd5e1', 2);
    return s + (open ? '<g class="found" data-cause="' + c.cause + '">' + (mix ? put(306, foot, 1, tank({ water: c.more[1], n: c.more[0], H: 96 })) : SIGN[c.cause]()) + '</g>' : big(306, 122, '?'));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-salt-water-w', '.c8sw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8sw .wk-seg{flex-wrap:wrap}.c8sw .wk-seg button{min-height:46px;min-width:48px}.c8sw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8sw'), redraw = [];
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

  mount.model = { marks: marks, MOVE: MOVE, CARE: CARE, MIX: MIX, FIELD: FIELD, GAMES: GAMES, NEED: NEED,
    draw: { path: path, shape: shape, dot: dot, box: box, put: put, tank: tank, sun: sun, rain: rain, vapour: vapour, drop: drop, meter: meter, tree: tree, gate: gate } };
  KL.registerWidget('c8-salt-water/salt-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
