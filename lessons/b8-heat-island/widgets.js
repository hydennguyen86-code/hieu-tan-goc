/* Widget for b8-heat-island: (1) is a surface storing heat, giving it back, or neither; (2) how one change alters the night air of a street.
 * Every guess comes before its result; only the first guess of a case counts. All cases are made up; the sources are in lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  /** In Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:°C|giờ|m)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }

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

  /* opts: 1 stores more, 0 hardly changes, -1 gives back */
  var STORE = [
    { id: 'd1', art: 'road', sky: 'sun', opts: [1, -1, 0], answer: 0, ask: q('11 giờ trưa, trời nắng chang chang. Mặt đường nhựa lúc này đang làm gì?', 'It is 11 a.m. under a blazing sun. What is the asphalt road doing now?'), why: q('Nắng đưa nhiệt vào nhiều hơn phần mặt đường toả ra.', 'The Sun brings in more heat than the road gives off.') },
    { id: 'd2', art: 'wall', sky: 'moon', opts: [1, 0, -1], answer: 2, ask: q('20 giờ, trời quang. Bức tường bê tông đã phơi nắng cả ngày. Bức tường lúc này đang làm gì?', 'It is 8 p.m. with a clear sky. A concrete wall lay in the sun all day. What is it doing now?'), why: q('Không còn nắng, tường lại nóng hơn không khí nên nhiệt đi ra.', 'There is no sun, and the wall is hotter than the air, so heat goes out.') },
    { id: 'd3', art: 'tunnel', sky: '', opts: [-1, 1, 0], answer: 2, ask: q('Một căn hầm sâu dưới đất. Tường và không khí trong hầm ấm bằng nhau, ngày đêm không đổi. Tường hầm đang làm gì?', 'A cellar deep underground. Its walls and air are equally warm, day and night. What are the walls doing?'), why: q('Hai bên ấm bằng nhau, chẳng có nắng, nên nhiệt vào ra ngang nhau.', 'Both sides are equally warm and there is no sun, so as much heat goes in as comes out.') },
    { id: 'd4', art: 'road', sky: 'dawn', opts: [0, 1, -1], answer: 1, ask: q('8 giờ sáng, mặt đường còn mát sau một đêm. Nắng vừa chiếu tới. Mặt đường đang làm gì?', 'It is 8 a.m. The road is still cool from the night, and sunlight has just reached it. What is the road doing?'), why: q('Mặt đường còn mát mà nắng đã chiếu, nên nhiệt đi vào.', 'The road is cool and the Sun is on it, so heat goes in.') },
    { id: 'd5', art: 'shade', sky: 'sun', opts: [1, -1, 0], answer: 1, ask: q('16 giờ, mặt đường đang nóng bỏng thì bóng một toà nhà phủ kín lên. Không khí mát hơn mặt đường nhiều. Mặt đường đang làm gì?', 'It is 4 p.m. The road is burning hot when the shadow of a building covers it. The air is much cooler than the road. What is the road doing?'), why: q('Hết nắng rọi vào, chỗ nóng hơn đưa nhiệt sang chỗ mát hơn. Chẳng cần đợi tới tối.', 'The Sun no longer reaches it, and heat goes from hotter to cooler. It need not wait for night.') },
    { id: 'd6', art: 'room', sky: 'moon', opts: [0, -1, 1], answer: 0, ask: q('Một phòng kín luôn giữ 27 °C suốt nhiều ngày, không có nắng lọt vào. Sàn phòng cũng 27 °C. Sàn đang làm gì?', 'A closed room has stayed at 27 °C for days, with no sunlight coming in. Its floor is 27 °C too. What is the floor doing?'), why: q('Sàn và không khí cùng 27 °C nên nhiệt vào ra ngang nhau.', 'Floor and air are both at 27 °C, so as much heat goes in as comes out.') }
  ];
  /* opts: 1 hotter, 0 hardly changes, -1 cooler, for the air of the street at 22:00 */
  var CHANGE = [
    { id: 'e1', art: 'pots', opts: [-1, 0, 1], answer: 1, ask: q('Con phố dài 500 m toàn bê tông. Người ta đặt thêm mười chậu hoa nhỏ. Đêm nay phố thế nào?', 'A 500 m street is all concrete. Ten small flower pots are added. What is the street like tonight?'), why: q('Mười chậu hoa rất đẹp, nhưng quá nhỏ so với cả con phố.', 'Ten pots are pretty, but far too small for a whole street.') },
    { id: 'e2', art: 'asphalt', opts: [1, 0, -1], answer: 0, ask: q('Bãi cỏ rộng giữa khu phố bị trải nhựa đường làm bãi xe, không che gì. Đêm hè ở đó thế nào?', 'A wide meadow in the middle of town is covered with asphalt for an open car park. What are summer nights like there?'), why: q('Mất cỏ thì mất nước bay hơi, lại thêm nhựa đường cất nhiệt.', 'Without grass there is no water to evaporate, and the asphalt stores heat.') },
    { id: 'e3', art: 'towers', opts: [1, -1, 0], answer: 0, ask: q('Một dãy nhà cao, sát nhau được xây chắn ngang lối gió vẫn thổi vào phố. Đêm hè, phố thế nào?', 'A row of tall buildings, close together, is built across the path of the breeze into the street. What are summer nights like there?'), why: q('Gió khó vào thì khí nóng quẩn lại trong phố lâu hơn.', 'With little breeze, hot air lingers in the street for longer.') },
    { id: 'e4', art: 'roofs', opts: [0, 1, -1], answer: 2, ask: q('Cả khu phố có mái bê tông màu sẫm. Người ta sơn lại toàn bộ thành màu trắng. Đêm hè, phố thế nào?', 'A whole district has dark concrete roofs. All of them are repainted white. What are summer nights like there?'), why: q('Mái trắng hắt lại nhiều nắng, nên ban ngày cất ít nhiệt hơn hẳn.', 'White roofs throw back much sunlight, so they store far less heat by day.') },
    { id: 'e5', art: 'bucket', opts: [-1, 1, 0], answer: 2, ask: q('18 giờ, một nhà hắt một xô nước ra con đường nhựa dài 500 m. Tới 22 giờ, cả con phố thế nào?', 'At 6 p.m. one family throws a bucket of water on a 500 m asphalt road. At 10 p.m., what is the whole street like?'), why: q('Một xô nước chỉ mát một chỗ trong chốc lát. Cả con đường còn đầy nhiệt.', 'One bucket cools one spot for a moment. The whole road is still full of heat.') },
    { id: 'e6', art: 'park', opts: [1, -1, 0], answer: 1, ask: q('Bãi đỗ xe bê tông rất rộng được đổi thành công viên có cây lớn, cỏ và hồ. Đêm hè ở đó thế nào?', 'A huge concrete car park is turned into a park with big trees, grass and a pond. What are summer nights like there?'), why: q('Ít bê tông cất nhiệt hơn, lại có bóng cây và nước bay hơi.', 'Less concrete to store heat, plus tree shade and evaporating water.') }
  ];
  var GAMES = [
    { id: 'store', task: 'b8hn-t1', name: q('Cất hay nhả', 'Store or release'), rule: q('Con nghĩ xem nhiệt đi vào hay đi ra nhiều hơn. Tính cả phần vào lẫn phần ra. Các tình huống đều là giả sử.', 'Decide whether more heat goes in or comes out. Count both. All cases are made up (suppose).'), names: { '1': q('Cất thêm nhiệt', 'Storing more heat'), '0': q('Gần như không đổi', 'Hardly changing'), '-1': q('Nhả bớt nhiệt', 'Giving heat back') }, cases: STORE },
    { id: 'change', task: 'b8hn-t2', name: q('Sửa con phố', 'Change the street'), rule: q('Con phố thay đổi như trong câu. Con đoán không khí ở đó lúc 22 giờ so với trước khi đổi. Các tình huống đều là giả sử.', 'The street changes as described. Guess how its air at 10 p.m. compares with before. All cases are made up (suppose).'), names: { '1': q('Nóng hơn trước', 'Hotter than before'), '0': q('Gần như cũ', 'About the same'), '-1': q('Mát hơn trước', 'Cooler than before') }, cases: CHANGE }
  ];
  var NEED = 4;

  var LINE = '#334155', HOT = '#ea580c', BLUE = '#1d4ed8';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function rect(x, y, w, h, fill, r, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function sun(x, y, r) { var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>'; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += path('M' + n1(x + (r + 5) * Math.cos(a)) + ',' + n1(y + (r + 5) * Math.sin(a)) + ' L' + n1(x + (r + 13) * Math.cos(a)) + ',' + n1(y + (r + 13) * Math.sin(a)), '#ca8a04', 3); } return s; }
  function moon(x, y) { return path('M' + (x + 7) + ',' + (y - 18) + ' C' + (x - 16) + ',' + (y - 16) + ' ' + (x - 16) + ',' + (y + 16) + ' ' + (x + 7) + ',' + (y + 18) + ' C' + (x - 3) + ',' + (y + 7) + ' ' + (x - 3) + ',' + (y - 7) + ' ' + (x + 7) + ',' + (y - 18) + ' Z', '#ca8a04', 2, '#fde68a'); }
  function house(x, y, w, h, fill, lit) { var s = rect(x, y - h, w, h, fill, 2, LINE); for (var r = 0; r * 28 + 36 < h; r++) for (var c = 0; c * 22 + 24 < w; c++) s += rect(x + 9 + c * 22, y - h + 12 + r * 28, 11, 15, lit ? '#fde047' : '#e0f2fe', 1); return s; }
  function tree(x, y, k) { return rect(n1(x - 4 * k), n1(y - 34 * k), n1(8 * k), n1(34 * k), '#92400e') + '<circle cx="' + x + '" cy="' + n1(y - 54 * k) + '" r="' + n1(28 * k) + '" fill="#22c55e" stroke="#166534" stroke-width="2.5"/>'; }
  /** The result: heat arrows into (1) or out of (-1) the thing, or a level sign. */
  function flow(x, y, v) {
    if (!v) return rect(x - 27, y - 30, 54, 46, '#ffffff', 10, BLUE) + '<path class="move" data-v="0" d="M' + (x - 13) + ',' + (y - 13) + ' H' + (x + 13) + ' M' + (x - 13) + ',' + (y - 1) + ' H' + (x + 13) + '" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>';
    return [-46, 0, 46].map(function (d, i) { var a = x + d, up = v < 0;
      return '<path ' + (i ? '' : 'class="move" data-v="' + v + '" ') + 'd="M' + a + ',' + (y - 38) + ' V' + y + (up ? ' M' + (a - 10) + ',' + (y - 27) + ' L' + a + ',' + (y - 38) + ' L' + (a + 10) + ',' + (y - 27) : ' M' + (a - 10) + ',' + (y - 11) + ' L' + a + ',' + y + ' L' + (a + 10) + ',' + (y - 11)) + '" fill="none" stroke="' + HOT + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('');
  }
  function drawStore(c, open) {
    var v = c.opts[c.answer], dark = c.sky === 'moon' && c.art !== 'room', s = rect(10, 10, 380, 230, dark ? '#1e293b' : c.sky === 'dawn' ? '#ffedd5' : '#e0f2fe', 14);
    if (c.art === 'tunnel') {
      s = rect(10, 10, 380, 230, '#a16207', 14) + rect(10, 10, 380, 40, '#e0f2fe', 14) + rect(70, 100, 260, 110, '#fef9c3', 4) + rect(56, 86, 288, 16, '#94a3b8', 2, LINE) + rect(56, 208, 288, 16, '#94a3b8', 2, LINE) + rect(56, 102, 16, 106, '#94a3b8', 0, LINE) + rect(328, 102, 16, 106, '#94a3b8', 0, LINE);
      return s + (open ? flow(200, 164, v) : '');
    }
    if (c.art === 'room') {
      s = rect(10, 10, 380, 230, '#f1f5f9', 14) + rect(40, 30, 320, 172, '#fff7ed', 4, LINE) + rect(40, 202, 320, 22, '#d6a765', 0, LINE) + rect(64, 132, 76, 12, '#92400e', 2) + rect(70, 144, 8, 58, '#92400e') + rect(126, 144, 8, 58, '#92400e');
      return s + (open ? flow(240, 170, v) : '');
    }
    s += c.sky === 'moon' ? moon(60, 56) : c.sky === 'dawn' ? sun(50, 150, 18) : sun(62, 60, 22);
    if (c.art === 'wall') return s + rect(10, 216, 380, 24, '#475569') + rect(110, 130, 230, 86, '#94a3b8', 2, LINE) + path('M110,158 H340 M110,187 H340 M186,130 V158 M264,130 V158 M150,158 V187 M226,158 V187 M302,158 V187 M186,187 V216 M264,187 V216', '#64748b', 2) + (open ? flow(225, 112, v) : '');
    if (c.art === 'shade') s += rect(10, 186, 380, 54, '#64748b') + rect(196, 186, 194, 54, '#1e293b') + house(104, 186, 92, 150, '#cbd5e1') + (open ? flow(292, 170, v) : '');
    else s += house(320, 186, 56, 120, '#cbd5e1') + rect(10, 186, 380, 54, '#64748b') + path('M40,213 H84 M120,213 H164 M200,213 H244 M280,213 H324', '#f8fafc', 4) + (open ? flow(200, 170, v) : '');
    return s;
  }
  function towers(n) { var s = ''; for (var i = 0; i < n; i++) s += house(150 + i * 38, 196, 34, 150 - (i % 2) * 18, i % 2 ? '#a8a29e' : '#94a3b8', true); return s; }
  function drawChange(c, open) {
    var v = c.opts[c.answer], s = rect(10, 10, 380, 230, '#1e293b', 14) + moon(330, 44), floor = c.art === 'park' ? '#4d7c0f' : '#475569';
    s += rect(10, 196, 380, 44, floor);
    if (c.art === 'pots') { s += house(24, 196, 78, 130, '#94a3b8', true) + house(110, 196, 60, 96, '#a8a29e', true) + house(178, 196, 78, 140, '#94a3b8', true); for (var i = 0; i < 10; i++) s += rect(30 + i * 23, 200, 11, 9, '#b45309') + '<circle cx="' + (35.5 + i * 23) + '" cy="197" r="5" fill="#f472b6"/>'; }
    if (c.art === 'asphalt') s += path('M40,200 V236 M100,200 V236 M160,200 V236 M220,200 V236 M280,200 V236', '#f8fafc', 4) + [54, 174].map(function (x) { return path('M' + x + ',224 V212 L' + (x + 8) + ',202 H' + (x + 26) + ' L' + (x + 34) + ',212 V224 Z', LINE, 2, '#f87171'); }).join('');
    if (c.art === 'roofs') s += [[24, 96], [92, 130], [160, 104], [228, 124]].map(function (b) { return house(b[0], 196, 60, b[1], '#94a3b8', true) + rect(b[0] - 5, 188 - b[1], 70, 14, '#ffffff', 2, LINE); }).join('');
    if (c.art === 'bucket') s += house(24, 196, 78, 130, '#94a3b8', true) + path('M126,174 L160,166 L166,190 L138,196 Z', LINE, 2.5, '#94a3b8') + '<ellipse cx="190" cy="214" rx="26" ry="7" fill="#60a5fa"/>' + path('M164,176 q16,4 22,30', '#60a5fa', 5);
    if (c.art === 'towers') s += KL.svg.arrow(26, 110, 82, 110, '#93c5fd', 5) + KL.svg.arrow(26, 150, 82, 150, '#93c5fd', 5) + towers(4);
    if (c.art === 'park') s += '<ellipse cx="212" cy="219" rx="64" ry="13" fill="#38bdf8"/>' + tree(56, 200, 1.4) + tree(130, 200, 1.1) + tree(284, 200, 1.1);
    if (!open) return s;
    /* a thermometer with an arrow */
    return s + rect(318, 78, 64, 108, '#ffffff', 12, BLUE) + '<path class="move" data-v="' + v + '" d="' + (v > 0 ? 'M350,170 V96 M334,113 L350,96 L366,113' : v < 0 ? 'M350,94 V168 M334,151 L350,168 L366,151' : 'M333,124 H367 M333,140 H367') + '" fill="none" stroke="' + (v > 0 ? HOT : BLUE) + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function draw(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + (c.sky === undefined ? drawChange(c, open) : drawStore(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-heat-island-w', '.b8hn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8hn .wk-seg{flex-wrap:wrap}.b8hn .wk-seg button{min-height:46px;min-width:48px}.b8hn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8hn'), redraw = [];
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
    var pic = KL.svg.create(400, 250, { alt: q('Hình cảnh của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture of the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, STORE: STORE, CHANGE: CHANGE, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-heat-island/night-street', mount);
})(typeof window !== 'undefined' ? window : globalThis);
