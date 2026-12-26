/* Widget for b8-food-safety: (1) what germs do at the temperature of a food, (2) store, reheat or throw away a dish.
 * Every guess comes before its result; only the first guess of a case counts. Dot counts show the direction, not measured numbers. */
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

  var LABELS = {
    grow: q('Sinh sôi rất nhanh', 'They multiply fast'), sleep: q('Gần như ngủ yên', 'They are nearly asleep'), die: q('Chết gần hết', 'Nearly all die'),
    store: q('Cất tủ lạnh ngay', 'Put it in the fridge now'), heat: q('Hâm nóng kĩ rồi ăn', 'Reheat well, then eat'), toss: q('Bỏ đi', 'Throw it away')
  };
  /* t: temperature of the food in °C */
  var GERMS = [
    { id: 'g1', t: 40, opts: ['grow', 'sleep', 'die'], answer: 0, ask: q('Cháo trong bình ủ đã nguội bớt, còn 40 °C. Vi khuẩn trong cháo thế nào?', 'Porridge in a flask has cooled to 40 °C. What happens to germs in it?'), why: q('Cháo còn ấm tay nhưng 40 °C lại rất hợp với vi khuẩn.', 'The porridge still feels warm, but 40 °C suits germs very well.') },
    { id: 'g2', t: 100, opts: ['sleep', 'grow', 'die'], answer: 2, ask: q('Nồi canh sôi sùng sục khắp nồi ở 100 °C. Vi khuẩn trong canh thế nào?', 'A pot of soup is boiling all through at 100 °C. What happens to germs in it?'), why: q('Nóng tới mức này thì vi khuẩn chết gần hết.', 'At this heat nearly all germs die.') },
    { id: 'g3', t: -18, opts: ['die', 'grow', 'sleep'], answer: 2, ask: q('Cá để trong ngăn đông ở −18 °C đã một tuần. Vi khuẩn trên cá thế nào?', 'Fish has been in the freezer at −18 °C for a week. What about the germs on it?'), why: q('Ngăn đông không giết hết vi khuẩn. Phần lớn chúng nằm im chờ ấm lên.', 'A freezer does not kill all germs. Most of them lie still until it gets warm.') },
    { id: 'g4', t: 30, opts: ['sleep', 'grow', 'die'], answer: 1, ask: q('Đĩa cơm để trên bàn, cơm và phòng đều 30 °C. Vi khuẩn trong cơm thế nào?', 'A plate of rice is on the table. Rice and room are both 30 °C. What happens to germs in it?'), why: q('Đủ ấm, đủ ẩm, có sẵn thức ăn nên chúng tăng rất nhanh.', 'It is warm and moist and there is food, so they increase fast.') },
    { id: 'g5', t: 3, opts: ['grow', 'sleep', 'die'], answer: 1, ask: q('Hộp thịt chín nằm trong ngăn mát ở 3 °C. Vi khuẩn trong hộp thế nào?', 'A box of cooked meat is in the fridge at 3 °C. What about the germs in it?'), why: q('Lạnh làm chúng tăng rất chậm, nhưng chúng vẫn còn sống.', 'Cold makes them increase very slowly, but they are still alive.') },
    { id: 'g6', t: 80, opts: ['die', 'sleep', 'grow'], answer: 0, ask: q('Miếng gà vừa rán xong, chỗ giữa miếng cũng đạt 80 °C. Vi khuẩn trong miếng gà thế nào?', 'A piece of chicken has just been fried, and even its middle is at 80 °C. What happens to germs in it?'), why: q('Giữa miếng cũng đủ nóng thì mới gọi là chín kĩ.', 'Food is cooked through only when its middle is hot enough too.') }
  ];
  /* min: minutes since cooking (or since it went into the fridge); air: room temperature */
  var DISHES = [
    { id: 'd1', min: 60, air: 28, opts: ['heat', 'store', 'toss'], answer: 1, ask: q('Đĩa rau xào nấu xong được 60 phút, để trên bàn, phòng 28 °C. Cả nhà no rồi. Nên làm gì?', 'A plate of fried greens was cooked 60 minutes ago and is on the table; the room is 28 °C. Everyone is full. What now?'), why: q('Chưa hết 2 giờ nên cất lúc này vẫn kịp.', 'It is under 2 hours, so there is still time to store it.') },
    { id: 'd2', min: 90, air: 36, opts: ['toss', 'store', 'heat'], answer: 0, ask: q('Đĩa cá rán để ngoài hiên 90 phút, trời 36 °C. Nên làm gì?', 'A plate of fried fish has been on the porch for 90 minutes; it is 36 °C. What now?'), why: q('Trời nóng trên 32 °C thì chỉ để ngoài được 1 giờ, đĩa cá đã quá giờ.', 'Above 32 °C the limit is only 1 hour, and the fish is past it.') },
    { id: 'd3', min: 960, fridge: true, opts: ['heat', 'toss', 'store'], answer: 0, ask: q('Hộp thịt kho cất tủ lạnh sớm từ tối qua. Trưa nay cả nhà muốn ăn. Nên làm gì?', 'A box of braised pork went into the fridge early last night. The family wants it for lunch today. What now?'), why: q('Mới chưa tới 1 ngày. Hâm cho nóng bốc hơi đều khắp rồi ăn.', 'It is less than 1 day old. Heat it until it steams all through, then eat.') },
    { id: 'd4', min: 7200, fridge: true, opts: ['store', 'heat', 'toss'], answer: 2, ask: q('Bát canh cất trong tủ lạnh đã 5 ngày, ngửi không thấy gì lạ. Nên làm gì?', 'A bowl of soup has been in the fridge for 5 days and has no odd smell. What now?'), why: q('Tủ lạnh chỉ làm vi khuẩn chậm lại. Quá 2 ngày rồi thì đừng trông vào mùi.', 'A fridge only slows germs down. After more than 2 days, do not rely on smell.') },
    { id: 'd5', min: 30, air: 35, opts: ['toss', 'heat', 'store'], answer: 2, ask: q('Bát đậu phụ sốt nấu xong được 30 phút, trời 35 °C. Để dành cho bữa tối. Nên làm gì?', 'A bowl of tofu in sauce was cooked 30 minutes ago; it is 35 °C. It is for dinner. What now?'), why: q('Trời nóng thì có 1 giờ để cất, bát đậu mới qua nửa giờ.', 'On a hot day you have 1 hour to store it, and only half an hour has gone.') },
    { id: 'd6', min: 300, fridge: true, opts: ['store', 'heat', 'toss'], answer: 1, ask: q('Hộp cơm cất tủ lạnh ngay sau bữa sáng, tới giờ được 5 tiếng. Con đói bụng. Nên làm gì?', 'A box of rice went into the fridge right after breakfast, 5 hours ago. You are hungry. What now?'), why: q('Cơm được cất sớm và mới có vài giờ. Hâm nóng kĩ là ăn được.', 'The rice was stored early and only hours ago. Reheat it well and it is fine to eat.') }
  ];
  var GAMES = [
    { id: 'germs', task: 'b8fs-t1', name: q('Nóng hay lạnh', 'Hot or cold'), rule: q('Mỗi chấm xanh là một nhóm vi khuẩn. Con nhìn nhiệt kế rồi đoán ô bên phải.', 'Each green dot is a group of germs. Look at the thermometer, then guess what the right-hand box will show.'), cases: GERMS },
    { id: 'dishes', task: 'b8fs-t2', name: q('Cất hay bỏ', 'Keep or throw'), rule: q('Món chín để ngoài tối đa 2 giờ, trời trên 32 °C thì 1 giờ. Cất tủ lạnh thì ăn trong 2 ngày. Vạch đỏ trên thanh là hạn ấy.', 'Cooked food may stay out for 2 hours at most, or 1 hour above 32 °C. From the fridge, eat it within 2 days. The red mark on the bar is that limit.'), cases: DISHES }
  ];
  var NEED = 4;

  var LINE = '#334155', RED = '#b91c1c', GREEN = '#15803d';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="3"/>'; }
  /** n germs in rows of six; the first `alive` are drawn alive, the others crossed out. */
  function germs(x, y, n, alive) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var cx = x + 18 * (i % 6), cy = y + 20 * Math.floor(i / 6);
      s += i < alive ? '<ellipse class="live" cx="' + cx + '" cy="' + cy + '" rx="7" ry="5" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>'
        : '<ellipse class="dead" cx="' + cx + '" cy="' + cy + '" rx="7" ry="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>' + path('M' + (cx - 5) + ',' + (cy - 7) + ' l10,14', '#64748b', 2);
    }
    return s;
  }
  var ALIVE = { grow: 30, sleep: 12, die: 1 };
  function level(t) { return +(168 - (t + 20) * 1.15).toFixed(1); }   // −20 °C at 168, 100 °C at 30
  function thermo(x, t, open) {
    return (open ? '<rect class="zone" x="' + (x - 24) + '" y="' + level(60) + '" width="48" height="' + (level(4) - level(60)).toFixed(1) + '" fill="#fecaca"/>' : '') +
      '<rect x="' + (x - 8) + '" y="22" width="16" height="150" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect class="mercury" x="' + (x - 4) + '" y="' + level(t) + '" width="8" height="' + (172 - level(t)).toFixed(1) + '" fill="' + RED + '"/><circle cx="' + x + '" cy="178" r="13" fill="' + RED + '" stroke="' + LINE + '" stroke-width="2.5"/>';
  }
  function bowl(cx, y) { return '<ellipse cx="' + cx + '" cy="' + y + '" rx="46" ry="12" fill="#fdba74" stroke="' + LINE + '" stroke-width="3"/><path d="M' + (cx - 46) + ',' + y + ' Q' + (cx - 40) + ',' + (y + 44) + ' ' + cx + ',' + (y + 44) + ' Q' + (cx + 40) + ',' + (y + 44) + ' ' + (cx + 46) + ',' + y + ' Q' + cx + ',' + (y + 24) + ' ' + (cx - 46) + ',' + y + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>'; }
  function limit(c) { return c.fridge ? 2880 : c.air > 32 ? 60 : 120; }
  function draw(c, open) {
    var s = '<rect width="400" height="200" rx="16" fill="#f8fafc"/>', kind = c.opts[c.answer];
    if (c.t !== undefined) {
      s += thermo(44, c.t, open) + box(92, 40, 122, 124, '#ffffff') + germs(108, 62, 12, 12) + path('M224,102 h24 m-9,-8 l9,8 l-9,8', LINE, 4) + box(260, 40, 122, 124, '#ffffff');
      return s + (open ? germs(276, 62, Math.max(12, ALIVE[kind]), ALIVE[kind]) : path('M310,86 q2,-18 18,-16 q16,3 10,18 q-12,8 -12,20 M326,122 v3', '#64748b', 6, ' stroke-linecap="round"'));
    }
    if (c.fridge) s += box(26, 18, 150, 164, '#e0f2fe') + path('M36,142 H166 M36,60 H166', '#0284c7', 4) + path('M60,28 v24 M49,34 l22,12 M71,34 l-22,12', '#0284c7', 3) + bowl(101, 94);
    else s += (c.air > 32 ? '<circle class="sun" cx="54" cy="46" r="18" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>' + path('M54,18 v-8 M54,74 v8 M26,46 h-8 M82,46 h8', '#b45309', 3) : '') + bowl(106, 94) + path('M20,144 H192 M40,144 V184 M172,144 V184', '#92400e', 7);
    s += box(210, 84, 172, 32, '#ffffff');   // the allowed time: the red mark is the limit
    if (open) {
      var share = Math.min(1.5, c.min / limit(c));
      s += '<rect class="used" x="213" y="87" width="' + (110 * share).toFixed(1) + '" height="26" fill="' + (share > 1 ? '#fca5a5' : '#86efac') + '"/>';
    }
    s += path('M323,70 V130', RED, 4);
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-food-safety-w', '.b8fs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8fs .wk-seg{flex-wrap:wrap}.b8fs .wk-seg button{min-height:46px;min-width:48px}.b8fs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8fs'), redraw = [];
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
      return { pressed: !!s && s.pick === i, label: LABELS[now().opts[i]] };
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

  mount.model = { marks: marks, LABELS: LABELS, GERMS: GERMS, DISHES: DISHES, GAMES: GAMES, NEED: NEED, limit: limit, ALIVE: ALIVE };
  KL.registerWidget('b8-food-safety/keep-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
