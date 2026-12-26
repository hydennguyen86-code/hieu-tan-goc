/* Widget for b8-toxin-chain: (1) does the amount of a toxin in each kg of fish go up, down or stay; (2) which of two animals holds more in each kg.
 * Every guess comes before its result; only the first guess of a case counts. Dots are only an illustration; the fish values come from the US FDA (see lesson.js). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  /** In Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:mg|kg|tuổi)(?![\wà-ỹ]))/g, '$1\u00a0').replace(/mỗi kg/g, 'mỗi\u00a0kg'), en: en }; }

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

  /* v: 1 up, 0 the same, -1 down. in / out: thickness of the arrows of toxin entering and leaving (0 none, 1 thin, 3 thick) */
  var BUILD = [
    { id: 'd1', art: 'fish', into: 3, out: 1, start: 6, opts: [1, -1, 0], answer: 0, ask: q('Ngày nào cá lớn cũng ăn cá nhỏ có thuỷ ngân. Thuỷ ngân ra khỏi cơ thể rất chậm. Sau nhiều năm, lượng trong mỗi kg cá thế nào?', 'Every day a big fish eats small fish with mercury. Mercury leaves its body very slowly. After many years, what happens to the amount in each kg?'), why: q('Vào nhiều mà ra ít thì phần ở lại cứ dày thêm.', 'Much comes in and little goes out, so what stays keeps growing.') },
    { id: 'd2', art: 'fish', into: 0, out: 3, start: 14, opts: [0, 1, -1], answer: 2, ask: q('Cá ăn phải một lần chất Y. Chất này hai ngày là ra gần hết, và cá không ăn thêm nữa. Sau một tuần, lượng Y trong mỗi kg cá thế nào?', 'A fish swallows substance Y once. Nearly all of Y leaves within two days, and the fish eats no more of it. After a week, what happens to the amount of Y in each kg?'), why: q('Không vào thêm mà ra nhanh, nên chẳng còn mấy.', 'Nothing more comes in and it leaves fast, so little remains.') },
    { id: 'd3', art: 'pond', into: 0, out: 1, start: 14, opts: [0, 1, -1], answer: 2, ask: q('Một con cá trưởng thành có thuỷ ngân được chuyển sang ao sạch, thức ăn cũng sạch. Sau nhiều tháng, lượng trong mỗi kg cá thế nào?', 'A full-grown fish with mercury is moved to a clean pond with clean food. After many months, what happens to the amount in each kg?'), why: q('Ra chậm nhưng không còn vào thêm, nên vẫn vơi dần.', 'It leaves slowly, but nothing more comes in, so it slowly drops.') },
    { id: 'd4', art: 'cut', into: 0, out: 0, start: 14, opts: [1, 0, -1], answer: 1, ask: q('Người bán cắt đôi một con cá lớn. Con so nửa con với cả con: lượng thuỷ ngân trong mỗi kg thịt cá thế nào?', 'A fishmonger cuts a big fish in half. Compare half a fish with the whole one: what happens to the mercury in each kg of flesh?'), why: q('Thuỷ ngân ở khắp phần thịt. Thịt còn một nửa thì thuỷ ngân cũng còn một nửa.', 'Mercury is spread through the flesh. Half the flesh holds half the mercury.') },
    { id: 'd5', art: 'fish', into: 2, out: 2, start: 10, opts: [-1, 0, 1], answer: 1, ask: q('Mỗi tuần một con cá trưởng thành ăn vào bao nhiêu chất Z thì cũng thải ra đúng ngần ấy. Sau một tháng, lượng Z trong mỗi kg cá thế nào?', 'Each week a full-grown fish takes in some of substance Z and gets rid of exactly as much. After a month, what happens to the amount of Z in each kg?'), why: q('Vào bằng ra thì phần ở lại không đổi.', 'In equals out, so what stays does not change.') },
    { id: 'd6', art: 'fish', into: 3, out: 1, start: 6, opts: [1, -1, 0], answer: 0, ask: q('Cá lóc con ăn tôm nhỏ. Lớn lên, nó chuyển sang ăn những con cá đã ăn tôm ấy. Lượng thuỷ ngân trong mỗi kg cá lóc thế nào?', 'A young snakehead eats small shrimp. Grown up, it eats fish that have eaten those shrimp. What happens to the mercury in each kg of snakehead?'), why: q('Món mới đã được gom thuỷ ngân thêm một bậc nữa.', 'In the new food, mercury has already been gathered one step more.') }
  ];
  /* v: 1 the left one holds more in each kg, 0 about the same, -1 the right one. nums: mean mg per kg measured by the US FDA, 1990-2012 */
  var PAIRS = [
    { id: 'e1', left: 'small', right: 'sword', names: [q('cá cơm', 'anchovy'), q('cá kiếm', 'swordfish')], nums: [0.016, 0.995], opts: [0, -1, 1], answer: 1, ask: q('Cá cơm nhỏ xíu và cá kiếm to, chuyên săn cá khác. Mỗi kg cá nào có nhiều thuỷ ngân hơn?', 'A tiny anchovy and a big swordfish that hunts other fish. Which has more mercury in each kg?'), why: q('Cá kiếm ở gần cuối chuỗi thức ăn, cá cơm ở gần đầu chuỗi.', 'The swordfish is near the end of the food chain, the anchovy near the start.') },
    { id: 'e2', left: 'small', right: 'small', names: [q('cá mòi', 'sardine'), q('cá rô phi', 'tilapia')], nums: [0.013, 0.013], opts: [0, 1, -1], answer: 0, ask: q('Cá mòi ngoài biển và cá rô phi trong ao. Cả hai ăn tảo và mồi rất nhỏ. Mỗi kg cá nào có nhiều thuỷ ngân hơn?', 'A sardine from the sea and a tilapia from a pond. Both eat algae and very tiny food. Which has more mercury in each kg?'), why: q('Cả hai đều ăn ở gần đầu chuỗi nên cùng có rất ít.', 'Both feed near the start of the chain, so both have very little.') },
    { id: 'e3', left: 'shark', right: 'salmon', names: [q('cá mập', 'shark'), q('cá hồi', 'salmon')], nums: [0.979, 0.022], opts: [1, -1, 0], answer: 0, ask: q('Cá mập sống rất lâu và ăn cả cá to. Cá hồi ăn tôm và cá nhỏ. Mỗi kg cá nào có nhiều thuỷ ngân hơn?', 'A shark lives very long and eats even big fish. A salmon eats shrimp and small fish. Which has more mercury in each kg?'), why: q('Cá mập ăn mồi ở bậc cao và có nhiều năm để gom lại.', 'The shark eats prey from high steps and has many years to gather it.') },
    { id: 'e4', left: 'young', right: 'old', names: [q('2 tuổi', 'aged 2'), q('9 tuổi', 'aged 9')], nums: null, opts: [1, 0, -1], answer: 2, ask: q('Hai con cá săn mồi cùng loài, cùng hồ, cùng món ăn. Một con 2 tuổi, một con 9 tuổi. Mỗi kg cá nào thường có nhiều thuỷ ngân hơn?', 'Two hunting fish of one species, one lake, one diet. One is 2 years old, the other 9. Which usually has more mercury in each kg?'), why: q('Con già hơn đã ăn nhiều năm hơn, mà thuỷ ngân thì ra rất chậm.', 'The older one has been eating for more years, and mercury leaves very slowly.') },
    { id: 'e5', left: 'eagle', right: 'sparrow', names: [q('đại bàng', 'eagle'), q('chim sẻ', 'sparrow')], nums: null, opts: [0, -1, 1], answer: 2, ask: q('Một vùng sông có DDT. Đại bàng ăn cá lớn. Chim sẻ chỉ ăn hạt cỏ. Mỗi kg cơ thể chim nào thường có nhiều DDT hơn?', 'A river area has DDT in it. Eagles eat big fish. Sparrows eat only grass seeds. Which bird usually has more DDT in each kg of body?'), why: q('DDT đi qua nhiều con vật rồi mới tới đại bàng, bậc nào cũng gom thêm.', 'DDT passes through several animals before the eagle, and each step gathers more.') },
    { id: 'e6', left: 'salmon', right: 'small', names: [q('cá hồi', 'salmon'), q('cá cơm', 'anchovy')], nums: [0.022, 0.016], opts: [1, 0, -1], answer: 1, ask: q('Cá hồi to hơn cá cơm nhiều, nhưng nó ăn mồi nhỏ và không sống lâu như cá mập. Mỗi kg cá nào có nhiều thuỷ ngân hơn?', 'A salmon is much bigger than an anchovy, but it eats small prey and does not live as long as a shark. Which has more mercury in each kg?'), why: q('Hai số đo đều rất nhỏ. Chỉ to xác thôi thì chưa đủ để có nhiều thuỷ ngân.', 'Both values are tiny. Being big is not enough to hold much mercury.') }
  ];
  var GAMES = [
    { id: 'build', task: 'b8tc-t1', name: q('Dồn lại hay vơi đi', 'Builds up or drops'), rule: q('Con so phần chất độc đi vào với phần đi ra, rồi đoán lượng trong mỗi kg cá sẽ thế nào. Các tình huống đều là giả sử.', 'Compare how much toxin goes in with how much goes out, then guess what happens to the amount in each kg. All cases are made up (suppose).'), names: { '1': q('Nhiều lên', 'Goes up'), '0': q('Gần như giữ nguyên', 'Hardly changes'), '-1': q('Ít đi', 'Goes down') }, cases: BUILD },
    { id: 'pairs', task: 'b8tc-t2', name: q('Ai mang nhiều hơn', 'Who carries more'), rule: q('Con xem mỗi con vật ăn gì, sống bao lâu, rồi đoán trong mỗi kg cơ thể, bên nào có nhiều chất độc hơn. Số hiện ra là số đo trung bình ở Mỹ, 1990 tới 2012.', 'Look at what each animal eats and how long it lives, then guess which side has more toxin in each kg of body. The numbers shown are US averages, 1990 to 2012.'), names: { '1': q('Bên trái nhiều hơn', 'Left has more'), '0': q('Gần bằng nhau', 'About the same'), '-1': q('Bên phải nhiều hơn', 'Right has more') }, cases: PAIRS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function dots(x, y, w, h, n) { var s = ''; for (var i = 1; i <= n; i++) s += '<circle class="hg" cx="' + n1(x + w * ((i * 0.618) % 1)) + '" cy="' + n1(y + h * ((i * 0.5698) % 1)) + '" r="3" fill="' + RED + '"/>'; return s; }
  function big(n, sword, color) {
    return (sword ? path('M58,0 L100,-3', LINE, 5) : '') + path('M-54,0 L-82,-26 L-74,0 L-82,26 Z', LINE, 2.5, '#94a3b8') + path('M-12,-24 L4,-44 L18,-22 Z', LINE, 2.5, '#94a3b8') +
      '<ellipse cx="0" cy="0" rx="62" ry="26" fill="' + (color || '#cbd5e1') + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="42" cy="-6" r="3.6" fill="' + INK + '"/>' + dots(-42, -14, 72, 30, n);
  }
  function small(n) { return path('M-32,0 L-62,-20 L-62,20 Z', LINE, 3, '#fdba74') + '<ellipse cx="2" cy="0" rx="40" ry="20" fill="#fdba74" stroke="' + LINE + '" stroke-width="3"/><circle cx="26" cy="-5" r="4" fill="' + INK + '"/>' + dots(-22, -9, 38, 20, n); }
  function eagle(n) { return path('M-6,18 V34 M8,18 V34', '#ca8a04', 3) + path('M-22,4 L-44,20 L-26,18 Z', LINE, 2, '#f8fafc') + '<ellipse cx="0" cy="2" rx="27" ry="18" fill="#a16207" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="26" cy="-16" r="12" fill="#f8fafc" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M37,-19 Q50,-18 47,-6 L37,-11 Z', LINE, 2, '#facc15') + '<circle cx="29" cy="-18" r="2.4" fill="' + INK + '"/>' + dots(-18, -8, 34, 20, Math.min(n, 14)); }
  function sparrow(n) { return path('M-4,16 V30 M8,16 V30', '#92400e', 3) + path('M-20,2 L-44,-6 L-24,12 Z', LINE, 2, '#a16207') + '<ellipse cx="0" cy="2" rx="25" ry="16" fill="#d6b48a" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="21" cy="-13" r="11" fill="#d6b48a" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M31,-16 L42,-12 L31,-9 Z', LINE, 2, '#475569') + '<circle cx="24" cy="-15" r="2.4" fill="' + INK + '"/>' + dots(-14, -6, 26, 16, n); }
  var DRAW = {
    small: function (x, y, n) { return at(x, y, 0.62, small(n)); },
    salmon: function (x, y, n) { return at(x + 2, y, 0.7, big(n, false, '#fda4af')); },
    sword: function (x, y, n) { return at(x - 7, y, 0.8, big(n, true)); },
    shark: function (x, y, n) { return at(x + 4, y, 0.86, big(n)); },
    young: function (x, y, n) { return at(x, y, 0.62, big(n)); },
    old: function (x, y, n) { return at(x + 4, y, 0.86, big(n)); },
    eagle: function (x, y, n) { return at(x, y, 1.2, eagle(n)); },
    sparrow: function (x, y, n) { return at(x, y, 0.8, sparrow(n)); }
  };
  function sea(x, w, c) { return '<rect x="' + x + '" y="12" width="' + w + '" height="176" rx="14" fill="' + (c || '#bfe3f7') + '"/>'; }
  /** The gauge: an arrow up, an arrow down or a level line. It appears only with the result. */
  function gauge(v) {
    return '<rect x="338" y="60" width="50" height="92" rx="10" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M363,140 V76 M349,92 L363,76 L377,92' : v < 0 ? 'M363,74 V138 M349,122 L363,138 L377,122' : 'M347,100 H379 M347,114 H379') + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function flow(x, w) { return w ? KL.svg.arrow(x, 100, x + 44, 100, RED, 2 * w) : ''; }
  function drawBuild(c, open) {
    var v = c.opts[c.answer], n = c.start + (open ? v > 0 ? 18 : v < 0 ? (c.out === 3 ? -13 : -8) : 0 : 0);
    var s = sea(10, 316, c.art === 'pond' ? '#dcfce7' : null);
    if (c.art === 'cut') s += at(168, 100, 1.25, big(n)) + path('M168,34 V166', LINE, 4);
    else s += flow(22, c.into) + at(168, 100, 1, big(n)) + flow(264, c.out);
    return open ? s + gauge(v) : s;
  }
  function num(v, comma) { var s = String(v); return comma ? s.replace('.', ',') : s; }
  /** Two animals; dots and the = or > sign come only with the result. */
  function drawPair(c, open) {
    var v = c.opts[c.answer], few = 2, many = 24, land = c.left === 'eagle' ? '#dcfce7' : null, s = sea(8, 170, land) + sea(222, 170, land), t = function (x, y, vi, en, f) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: f || INK }); };
    s += DRAW[c.left](93, 78, open ? (v > 0 ? many : few) : 0) + DRAW[c.right](307, 78, open ? (v < 0 ? many : few) : 0);
    s += t(93, 142, c.names[0].vi, c.names[0].en) + t(307, 142, c.names[1].vi, c.names[1].en);
    if (!open) return s;
    if (c.nums) s += t(93, 218, num(c.nums[0], true) + ' mg/kg', num(c.nums[0]) + ' mg/kg', '#b91c1c') + t(307, 218, num(c.nums[1], true) + ' mg/kg', num(c.nums[1]) + ' mg/kg', '#b91c1c');
    return s + '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M191,80 L210,94 L191,108' : v < 0 ? 'M210,80 L191,94 L210,108' : 'M190,88 H211 M190,101 H211') + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
  }
  function draw(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + (c.names ? drawPair(c, open) : '<g transform="translate(0 24)">' + drawBuild(c, open) + '</g>'); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-toxin-chain-w', '.b8tc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tc .wk-seg{flex-wrap:wrap}.b8tc .wk-seg button{min-height:46px;min-width:48px}.b8tc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tc'), redraw = [];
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
    var pic = KL.svg.create(400, 250, { alt: q('Hình con vật của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the animals in the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, BUILD: BUILD, PAIRS: PAIRS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-toxin-chain/build-up', mount);
})(typeof window !== 'undefined' ? window : globalThis);
