/* Widget for b8-lake-bloom: (1) does a thing in the lake go up, down or stay; (2) does an action let more or less nitrogen and phosphorus in.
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

  /* scene: green (0 clear, 1 thick), sky (sun, moon, rain), what: the thing asked about, move: 1 up, 0 the same, -1 down */
  var CHANGE = [
    { id: 'w1', green: 0, sky: 'rain', add: 'run', what: 'algae', opts: [1, 0, -1], answer: 0, ask: q('Mưa cuốn phân bón thừa xuống một hồ nước trong. Sau đó nắng ấm cả tuần. Lượng tảo trong hồ thế nào?', 'Rain washes spare fertiliser into a clear lake. Then comes a week of warm sun. What happens to the amount of algae?'), why: q('Tảo có đủ cả nắng lẫn chất dinh dưỡng nên sinh sôi rất nhanh.', 'With both sunshine and nutrients, algae multiply fast.') },
    { id: 'w2', green: 1, sky: 'moon', what: 'oxygen', opts: [1, 0, -1], answer: 2, ask: q('Hồ đầy tảo, trời tối và lặng gió. Từ tối tới khuya, oxygen trong nước thế nào?', 'The lake is full of algae on a dark, still night. From evening to late night, what happens to the oxygen in the water?'), why: q('Không có nắng thì không có quang hợp. Tảo, cá và vi khuẩn vẫn hô hấp nên dùng dần oxygen.', 'Without sun there is no photosynthesis. Algae, fish and bacteria keep respiring and use up the oxygen.') },
    { id: 'w3', green: 0, sky: 'sun', what: 'algae', opts: [-1, 1, 0], answer: 2, ask: q('Một hồ trong, rất ít nitrogen và phosphorus, không có gì mới chảy vào. Nắng đẹp cả tuần. Lượng tảo thế nào?', 'A clear lake has very little nitrogen and phosphorus, and nothing new flows in. It is sunny all week. What happens to the amount of algae?'), why: q('Chỉ có nắng thôi chưa đủ. Thiếu chất dinh dưỡng thì tảo không đông lên được.', 'Sunshine alone is not enough. Without nutrients, algae cannot multiply.') },
    { id: 'w4', green: 1, sky: 'sun', what: 'oxygen', opts: [0, 1, -1], answer: 1, ask: q('Hồ đầy tảo, từ sáng tới trưa nắng to. Oxygen ở lớp nước mặt thế nào?', 'The lake is full of algae and the sun shines from morning to noon. What happens to the oxygen near the surface?'), why: q('Có nắng, tảo quang hợp và nhả oxygen ra lớp nước mặt.', 'In the sun, algae photosynthesise and give off oxygen near the surface.') },
    { id: 'w5', green: 1, sky: 'sun', what: 'light', opts: [1, -1, 0], answer: 1, ask: q('Hồ đang trong thì tảo mọc dày lên. Ánh nắng xuống tới rong dưới đáy thế nào?', 'A clear lake becomes thick with algae. What happens to the sunlight reaching the plants on the bed?'), why: q('Lớp tảo dày chặn nắng ngay ở trên, xuống sâu thì tối.', 'The thick layer of algae stops the sun near the top, and it is dark below.') },
    { id: 'w6', green: 0, sky: 'moon', what: 'oxygen', opts: [0, -1, 1], answer: 0, ask: q('Một hồ trong, rất ít tảo và ít cá, có gió nhẹ. Qua một đêm, oxygen trong nước thế nào?', 'A clear lake has very few algae and few fish, and a light wind blows. Over one night, what happens to the oxygen in the water?'), why: q('Ít sinh vật hô hấp thì oxygen mất đi rất ít, gió lại giúp oxygen từ không khí tan thêm vào.', 'With few living things respiring, little oxygen is used, and the wind helps more dissolve from the air.') }
  ];
  /* what: nitrogen and phosphorus going INTO the lake after the action */
  var SOURCE = [
    { id: 's1', act: 'net', opts: [-1, 0, 1], answer: 1, ask: q('Tuần nào cũng có đội đi vớt váng tảo trên mặt hồ. Cống nước thải vẫn chảy. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'Every week a team skims the scum off the lake. The waste-water pipe still runs. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Vớt váng làm hồ sạch mắt, còn cống vẫn mang thức ăn tới cho tảo.', 'Skimming makes the lake look better, but the pipe still brings food for algae.') },
    { id: 's2', act: 'bag', opts: [1, -1, 0], answer: 0, ask: q('Vườn rau sát hồ được rải thêm nhiều phân ngay trước cơn mưa to. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'A vegetable plot by the lake gets a lot of extra fertiliser just before heavy rain. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Rau chưa kịp hút thì mưa đã cuốn phân xuống hồ.', 'The rain washes the fertiliser into the lake before the plants can take it up.') },
    { id: 's3', act: 'gate', opts: [-1, 0, 1], answer: 0, ask: q('Thợ sửa xong cửa cống hỏng, nước thải lại chảy về trạm xử lí. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'Workers repair a broken gate, so waste water goes to the treatment plant again. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Nước thải không đổ thẳng vào hồ nữa nên tảo mất một nguồn thức ăn lớn.', 'Waste water no longer pours into the lake, so algae lose a big source of food.') },
    { id: 's4', act: 'jet', opts: [1, -1, 0], answer: 2, ask: q('Phường đặt một vòi phun nước cho đẹp ở giữa hồ, dùng chính nước hồ. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'The town puts a pretty fountain in the lake, using the lake’s own water. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Vòi chỉ phun lại nước có sẵn trong hồ, không chặn được nguồn nào.', 'The fountain only sprays water already in the lake. It blocks no source.') },
    { id: 's5', act: 'feed', opts: [0, -1, 1], answer: 2, ask: q('Khách tới hồ ném cả túi bánh mì cho cá, cá ăn không hết. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'Visitors throw whole bags of bread to the fish, more than they can eat. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Bánh thừa rã ra trong nước, thành thêm thức ăn cho tảo.', 'Leftover bread breaks down in the water and becomes more food for algae.') },
    { id: 's6', act: 'grass', opts: [0, -1, 1], answer: 1, ask: q('Người ta trồng một dải cỏ rộng quanh bờ, giữa vườn rau và hồ. Lượng nitrogen và phosphorus đi vào hồ thế nào?', 'A wide strip of grass is planted along the shore, between the plots and the lake. What happens to the nitrogen and phosphorus going into the lake?'), why: q('Dải cỏ chặn bớt đất và phân mà nước mưa cuốn theo.', 'The grass strip stops some of the soil and fertiliser carried by rain.') }
  ];
  var GAMES = [
    { id: 'change', task: 'b8lb-t1', name: q('Hồ thay đổi ra sao', 'How the lake changes'), rule: q('Con nhìn trời, nhìn màu nước, rồi đoán thứ được hỏi sẽ tăng, giảm hay gần như giữ nguyên.', 'Look at the sky and the colour of the water, then guess whether the thing asked about goes up, goes down or hardly changes.'), names: { '1': q('Tăng rõ', 'Clearly up'), '0': q('Gần như giữ nguyên', 'Hardly changes'), '-1': q('Giảm rõ', 'Clearly down') }, cases: CHANGE },
    { id: 'source', task: 'b8lb-t2', name: q('Thức ăn của tảo', 'Food for algae'), rule: q('Tảo cần nitrogen và phosphorus. Con đoán mỗi việc làm khiến hai chất ấy đi vào hồ nhiều hơn hay ít hơn.', 'Algae need nitrogen and phosphorus. Guess whether each action lets more or less of them into the lake.'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Vẫn như cũ', 'The same'), '-1': q('Ít hơn', 'Less') }, cases: SOURCE }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', CLEAR = '#bfe3f7', BLOOM = '#8fcf6a';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
  function spread(x, y, w, h, n, draw) { var s = ''; for (var i = 1; i <= n; i++) s += draw(n1(x + w * ((i * 0.7549) % 1)), n1(y + h * ((i * 0.5698) % 1)), i); return s; }
  function algae(x, y, w, h, n) { return spread(x, y, w, h, n, function (a, b, i) { return '<circle class="alga" cx="' + a + '" cy="' + b + '" r="' + (3 + i % 3) + '" fill="#15803d"/>'; }); }
  function sun(x, y) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += 'M' + n1(x + 23 * Math.cos(a)) + ',' + n1(y + 23 * Math.sin(a)) + ' L' + n1(x + 31 * Math.cos(a)) + ',' + n1(y + 31 * Math.sin(a)) + ' '; } return path(s, '#d97706', 4) + '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>'; }
  function moon(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 18) + ' Q' + (x - 22) + ',' + (y - 14) + ' ' + (x - 18) + ',' + (y + 6) + ' Q' + (x - 8) + ',' + (y + 24) + ' ' + (x + 14) + ',' + (y + 12) + ' Q' + (x - 10) + ',' + (y + 6) + ' ' + (x + 6) + ',' + (y - 18) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/>'; }
  function cloud(x, y) { return path('M' + (x - 12) + ',' + (y + 24) + ' l-7,14 M' + (x + 8) + ',' + (y + 24) + ' l-7,14 M' + (x + 28) + ',' + (y + 24) + ' l-7,14', '#2563eb', 3.5) + '<path d="M' + (x - 26) + ',' + (y + 16) + ' Q' + (x - 36) + ',' + (y - 6) + ' ' + (x - 10) + ',' + (y - 6) + ' Q' + (x + 6) + ',' + (y - 28) + ' ' + (x + 24) + ',' + (y - 6) + ' Q' + (x + 48) + ',' + (y - 4) + ' ' + (x + 38) + ',' + (y + 16) + ' Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>'; }
  function weed(x, y, ok) { return ok ? path('M' + x + ',' + y + ' q-7,-10 0,-20 q7,-10 0,-20 M' + (x + 12) + ',' + y + ' q7,-9 0,-18 q-5,-8 2,-14', '#16a34a', 5) : path('M' + x + ',' + y + ' q-4,-14 -18,-12 M' + (x + 12) + ',' + y + ' q2,-12 16,-9', '#a16207', 5); }
  function fish(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-12,0 L-26,-9 L-26,9 Z" fill="#fb923c" stroke="' + LINE + '" stroke-width="2"/><ellipse cx="2" cy="0" rx="17" ry="9" fill="#fb923c" stroke="' + LINE + '" stroke-width="2"/><circle cx="10" cy="-2" r="2.5" fill="' + INK + '"/></g>'; }
  function pipe(flow) { return (flow ? path('M58,72 q14,2 16,30', '#a16207', 9) : '') + '<rect x="6" y="60" width="52" height="24" rx="3" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/>' + (flow ? '' : '<rect class="gate" x="56" y="54" width="9" height="36" fill="#b91c1c" stroke="' + LINE + '" stroke-width="2"/>'); }
  function bag(x, y) { return '<path d="M' + (x - 20) + ',' + (y - 24) + ' H' + (x + 20) + ' L' + (x + 24) + ',' + (y + 24) + ' H' + (x - 24) + ' Z" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + path('M' + (x - 10) + ',' + (y + 10) + ' q10,-28 20,-20 q-3,20 -20,20', '#16a34a', 4); }
  var ACT = {
    net: function () { return pipe(true) + path('M330,28 L236,104', '#92400e', 5) + '<path d="M212,98 H252 L244,124 H220 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + algae(222, 104, 20, 14, 7); },
    bag: function () { return bag(40, 72) + cloud(150, 38); },
    gate: function () { return pipe(false); },
    jet: function () { return path('M200,100 V52 M200,100 Q196,50 164,82 M200,100 Q204,50 236,82', '#3b82f6', 4) + '<rect x="188" y="98" width="24" height="12" fill="#64748b" stroke="' + LINE + '" stroke-width="2"/>'; },
    feed: function () { return '<path d="M20,40 H60 L66,86 H14 Z" fill="#fcd9b6" stroke="#92400e" stroke-width="3"/>' + spread(84, 44, 90, 70, 12, function (a, b) { return '<rect x="' + a + '" y="' + b + '" width="9" height="7" rx="2" fill="#d97706"/>'; }); },
    grass: function () { var s = ''; for (var i = 0; i < 6; i++) s += 'M' + (14 + i * 9) + ',92 q-5,-14 ' + (i % 2 ? 3 : -3) + ',-30 '; return path(s, '#16a34a', 4) + cloud(150, 38); }
  };
  /** The gauge on the right: an arrow up, an arrow down or a level line. It appears only with the result. */
  function gauge(v) {
    return '<rect x="336" y="60" width="52" height="92" rx="10" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M362,140 V76 M348,92 L362,76 L376,92' : v < 0 ? 'M362,74 V138 M348,122 L362,138 L376,122' : 'M346,100 H378 M346,114 H378') + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function draw(c, open) {
    var s = '<rect width="400" height="200" rx="16" fill="' + (c.sky === 'moon' ? '#c7d2fe' : '#f8fafc') + '"/>', thick = c.act ? true : c.green === 1;
    var later = open && c.id === 'w1' ? true : thick;
    s += '<path class="water" d="M66,96 H322 Q318,186 290,186 H98 Q70,186 66,96 Z" fill="' + (later ? BLOOM : CLEAR) + '" stroke="#92400e" stroke-width="4"/>';
    s += algae(92, 106, 200, c.what === 'light' ? 22 : 62, later ? 46 : 4) + fish(186, 150);
    if (!later || c.what === 'light') s += weed(130, 182, !(later && open)) + weed(236, 182, !(later && open));   // bed plants wither only with the result
    if (c.act) s += ACT[c.act]();
    else s += c.sky === 'sun' ? sun(186, 44) : c.sky === 'moon' ? moon(186, 44) : cloud(180, 38) + bag(40, 72);
    return open ? s + gauge(c.opts[c.answer]) : s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-lake-bloom-w', '.b8lb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8lb .wk-seg{flex-wrap:wrap}.b8lb .wk-seg button{min-height:46px;min-width:48px}.b8lb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8lb'), redraw = [];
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
    var pic = KL.svg.create(400, 200, { alt: q('Hình cái hồ của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the lake in the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, CHANGE: CHANGE, SOURCE: SOURCE, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-lake-bloom/lake-watch', mount);
})(typeof window !== 'undefined' ? window : globalThis);
