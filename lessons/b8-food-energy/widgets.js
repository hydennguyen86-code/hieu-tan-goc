/* Widget for b8-food-energy: (1) in a small story, where does the energy go: into the body, off as heat, or left behind;
 * (2) what happens in the end to the number of hunters at the top of the pyramid. Every guess comes before its result; only the first guess of a case counts.
 * All stories are assumed, and the amounts in the pictures are not real counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  /** Two languages; in Vietnamese a number stays on one line with its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:kg|km|con)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }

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

  /* Value: 1 stays in the body as growth, 0 leaves as heat, -1 is left behind without being used by this animal */
  var WHERE = [
    { id: 'w1', who: 'calf', opts: [1, -1, 0], answer: 0, ask: q('Tháng này con nghé bú sữa mẹ và nặng thêm 15 kg. Phần năng lượng nằm trong 15 kg ấy thì xếp vào đâu?', 'This month a buffalo calf drank its mother’s milk and gained 15 kg. Where does the energy held in those 15 kg belong?'), why: q('Sữa đã thành xương thịt mới. Đây là phần mà con vật khác có thể ăn được.', 'The milk became new bone and muscle. This is the part another animal could eat.') },
    { id: 'w2', who: 'dog', opts: [-1, 1, 0], answer: 2, ask: q('Con chó đuổi bóng khắp sân, thở hổn hển, sờ vào thấy nóng ran. Phần năng lượng nó dùng để chạy cuối cùng đi đâu?', 'A dog chases a ball all over the yard. It pants and feels hot. Where does the energy it used for running end up?'), why: q('Chạy xong, năng lượng ấy đã ra ngoài không khí. Không con vật nào ăn lại được.', 'After the run, that energy is out in the air. No animal can eat it again.') },
    { id: 'w3', who: 'owl', opts: [1, 0, -1], answer: 2, ask: q('Cú mèo nuốt cả con chuột. Vài giờ sau nó nhả ra một cục lông và xương. Năng lượng trong cục ấy thì sao?', 'An owl swallows a whole mouse. A few hours later it brings up a pellet of fur and bones. What about the energy in that pellet?'), why: q('Cú không tiêu hoá được lông và xương nên chưa hề dùng tới. Nấm, vi khuẩn sẽ phân giải dần.', 'The owl cannot digest fur and bones, so it never used that energy. Fungi and bacteria will slowly break them down.') },
    { id: 'w4', who: 'buffalo', opts: [0, -1, 1], answer: 1, ask: q('Bẻ một miếng phân trâu khô, con thấy còn rất nhiều sợi cỏ. Năng lượng trong các sợi cỏ ấy thì sao?', 'Dry buffalo dung is still full of grass fibres. What about the energy in those fibres?'), why: q('Trâu chưa lấy được phần này. Vì còn năng lượng nên phân trâu khô mới đốt cháy được.', 'The buffalo never got this part. Dried dung can burn because it still holds energy.') },
    { id: 'w5', who: 'hen', opts: [1, 0, -1], answer: 1, ask: q('Gà mái nằm ấp suốt ngày đêm, giữ cho ổ trứng luôn ấm. Phần năng lượng nó dùng để ủ ấm ổ trứng đi đâu?', 'A hen sits on her eggs day and night to keep them warm. Where does the energy she uses to warm the nest go?'), why: q('Hơi ấm truyền sang trứng rồi ra không khí. Vì vậy gà ấp thường gầy đi.', 'The warmth passes to the eggs and then to the air. That is why a sitting hen often gets thinner.') },
    { id: 'w6', who: 'frog', opts: [1, 0, -1], answer: 0, ask: q('Ếch con ăn sâu bọ cả mùa mưa, nay đã to gấp ba. Phần năng lượng làm nó to ra thì xếp vào đâu?', 'A young frog ate insects all through the rainy season and is now three times as big. Where does the energy that made it bigger belong?'), why: q('Phần này thành thịt ếch. Rắn ăn ếch thì lấy được đúng phần này thôi.', 'This part became frog meat. A snake that eats the frog gets this part and no other.') }
  ];
  /* Value: more (1), as many (0) or fewer (-1) hunters at the top after many years */
  var TOP = [
    { id: 't1', who: 'hawk', opts: [0, 1, -1], answer: 1, ask: q('Mấy năm liền mưa đều, cỏ trên cánh đồng mọc dày gấp đôi, chuột sinh sôi theo. Lâu dần số diều hâu ở đây thế nào?', 'For several years it rains well. The grass grows twice as thick and mice multiply. In time, what happens to the number of hawks here?'), why: q('Đáy tháp rộng ra thì đỉnh tháp có thể nuôi thêm vài con.', 'With a wider base, the pyramid can feed a few more at the top.') },
    { id: 't2', who: 'hawk', opts: [-1, 0, 1], answer: 0, ask: q('Một nửa cánh đồng cỏ bị đổ bê tông làm bãi đỗ xe. Không ai bắn diều hâu cả. Lâu dần số diều hâu thế nào?', 'Half of a grass field is covered with concrete for a car park. Nobody shoots any hawks. In time, what happens to their number?'), why: q('Mất nửa đồng cỏ là mất nửa đáy tháp. Mồi ít đi nên diều hâu có thể đói hoặc bay đi nơi khác.', 'Half the grass gone means half the base gone. With fewer prey, hawks may go hungry or fly elsewhere.') },
    { id: 't3', who: 'hawk', opts: [0, 1, -1], answer: 0, ask: q('Cánh đồng đã có đủ diều hâu so với số chuột. Người ta thả thêm 10 con nữa, cỏ và chuột vẫn như cũ. Nhiều năm sau số diều hâu thế nào?', 'A field already has as many hawks as its mice can feed. People release 10 more, while the grass and mice stay the same. What is the number of hawks many years later?'), why: q('Đáy tháp không rộng thêm nên không nuôi thêm được. Những con dư có thể phải bay đi.', 'The base is no wider, so it cannot feed more. The extra ones may have to leave.') },
    { id: 't4', who: 'tiger', opts: [0, -1, 1], answer: 2, ask: q('Khu rừng rộng nhưng nai từng bị bẫy gần hết. Nay hết bẫy, nai đông trở lại, hổ được bảo vệ. Lâu dần số hổ thế nào?', 'A forest is wide, but its deer were nearly all trapped. Now the traps are gone, the deer are back and tigers are protected. In time, what happens to the number of tigers?'), why: q('Tầng nai đầy lại thì năng lượng lên tới hổ nhiều hơn. Hổ sinh chậm nên phải chờ nhiều năm.', 'With the deer layer full again, more energy reaches the tigers. They breed slowly, so it takes many years.') },
    { id: 't5', who: 'tiger', opts: [-1, 1, 0], answer: 2, ask: q('Ở một khu rừng khác, cách đây 500 km, cây cỏ và nai tăng mạnh. Khu rừng của ta không có gì đổi. Số hổ của rừng ta thế nào?', 'In another forest 500 km away, plants and deer increase a lot. Nothing changes in our forest. What happens to the number of tigers in ours?'), why: q('Mỗi khu rừng có tháp của riêng nó. Hổ ở đây chỉ sống nhờ cỏ cây và nai ở đây.', 'Each forest has its own pyramid. Tigers here live only on the plants and deer here.') },
    { id: 't6', who: 'tiger', opts: [1, -1, 0], answer: 1, ask: q('Rừng vẫn xanh, không ai bắn hổ. Nhưng thợ săn bắn nai, lợn rừng mang ra chợ gần hết. Lâu dần số hổ thế nào?', 'The forest is still green and nobody shoots tigers. But hunters shoot nearly all the deer and wild pigs for the market. In time, what happens to the number of tigers?'), why: q('Tầng giữa bị lấy mất, năng lượng của cỏ cây không lên tới hổ được.', 'The middle layer has been taken away, so energy from the plants cannot reach the tigers.') }
  ];
  var GAMES = [
    { id: 'where', task: 'b8fe-t1', name: q('Năng lượng đi đâu', 'Where does it go'), rule: q('Con đọc chuyện rồi đoán: phần năng lượng được hỏi nằm lại trong thân con vật, toả thành nhiệt, hay bị bỏ lại chưa dùng?', 'Read the story, then guess: does the energy in question stay in the animal’s body, leave as heat, or stay behind unused?'), names: { '1': q('Nằm lại trong thân', 'Stays in the body'), '0': q('Toả thành nhiệt', 'Leaves as heat'), '-1': q('Bỏ lại, chưa dùng', 'Left behind, unused') }, cases: WHERE },
    { id: 'top', task: 'b8fe-t2', name: q('Trên đỉnh tháp', 'At the top'), rule: q('Diều hâu và hổ ở đỉnh tháp năng lượng. Con đoán xem nhiều năm sau số con ở đỉnh ra sao. Mỗi chấm thay cho vài con.', 'Hawks and tigers are at the top of the energy pyramid. Guess how many there are after many years. Each dot stands for a few animals.'), names: { '1': q('Nhiều hơn', 'More'), '0': q('Vẫn thế', 'The same'), '-1': q('Ít đi', 'Fewer') }, cases: TOP }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', BLUE = '#1d4ed8', RED = '#b91c1c';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }
  function cow(c) { return shape('M-34,8 V30 H-24 V10 Z M-20,8 V30 H-10 V10 Z M14,8 V30 H24 V10 Z M26,8 V30 H36 V8 Z', c) + shape('M-42,-14 Q-40,-22 -28,-22 H28 Q40,-22 40,-8 V8 Q38,14 28,14 H-30 Q-42,14 -42,2 Z', c) + shape('M34,-26 Q46,-32 58,-24 L64,-8 Q60,0 50,-2 L36,-8 Z', c) + path('M42,-28 Q40,-38 48,-40 M-42,-12 Q-52,-4 -48,12', LINE, 3.5) + eye(52, -18, 2.6); }
  function hen(c) { return path('M-4,18 V30 H4 M8,18 V30 H16', '#d97706', 3.5) + shape('M-40,-20 Q-30,-2 -10,-6 Q8,-8 14,-26 Q30,-34 34,-18 Q36,14 6,20 Q-30,22 -40,-20 Z', c || '#fdba74') + shape('M34,-22 L46,-17 L34,-13 Z', '#facc15', '#a16207') + shape('M16,-28 Q16,-40 22,-32 Q26,-42 29,-30 Z', '#ef4444', RED, 2) + eye(27, -20, 2.6) + path('M-18,2 Q-6,12 6,2', '#9a3412', 3); }
  function tiger() { return shape('M-34,6 V30 H-24 V8 Z M22,6 V30 H32 V6 Z M-18,8 V30 H-10 V8 Z M10,8 V30 H18 V8 Z', '#fb923c') + shape('M-42,-8 Q-34,-20 0,-18 Q30,-20 36,-6 Q36,12 20,12 H-28 Q-42,12 -42,-8 Z', '#fb923c') + '<circle cx="46" cy="-14" r="16" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="37" cy="-29" r="5" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="55" cy="-29" r="5" fill="#fb923c" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-26,-16 V-2 M-14,-17 V0 M-2,-17 V-2 M10,-17 V0 M22,-17 V-4 M-42,-4 Q-58,-8 -56,-26', INK, 3.5) + eye(42, -16, 2.2) + eye(52, -16, 2.2) + path('M44,-7 H50', INK, 2.5); }
  function dog() { return shape('M-32,6 V30 H-23 V8 Z M16,6 V30 H25 V6 Z', '#d6a36a') + shape('M-38,-8 Q-30,-14 20,-12 Q32,-8 28,10 H-30 Q-40,8 -38,-8 Z', '#d6a36a') + shape('M20,-26 Q36,-34 42,-20 L54,-14 Q52,-4 36,-4 L20,-8 Z', '#d6a36a') + shape('M22,-28 Q12,-20 18,-6 Q28,-10 28,-26 Z', '#92400e') + path('M-38,-4 Q-52,-10 -50,-24', '#92400e', 5) + eye(38, -20, 2.4); }
  function owl() { return shape('M-22,-14 Q-24,-38 -14,-34 Q0,-28 14,-34 Q24,-38 22,-14 Q30,20 0,28 Q-30,20 -22,-14 Z', '#a16207') + '<circle cx="-9" cy="-14" r="9" fill="#fef9c3" stroke="' + LINE + '" stroke-width="2"/><circle cx="9" cy="-14" r="9" fill="#fef9c3" stroke="' + LINE + '" stroke-width="2"/>' + eye(-9, -14, 3.5) + eye(9, -14, 3.5) + shape('M-4,-6 L4,-6 L0,4 Z', '#facc15', '#a16207', 2) + path('M-10,12 q5,5 10,0 q5,5 10,0', '#fde68a', 2.5); }
  function pellet() { return '<ellipse cx="0" cy="16" rx="24" ry="13" fill="#78716c" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-12,14 L2,20 M4,10 L14,16', '#f5f5f4', 4); }
  function dung() { return shape('M-32,30 Q-36,14 -16,12 Q-16,0 0,-2 Q16,0 16,12 Q36,14 32,30 Z', '#78350f', '#451a03') + path('M-20,22 l10,-4 M-2,10 l9,4 M8,24 l12,-3', '#a3e635', 3); }
  function frog() { return shape('M-38,26 Q-46,4 -20,-4 Q-6,-20 18,-16 Q42,-12 40,4 Q34,18 14,18 L22,30 H4 L-4,22 L-14,30 H-34 Z', '#4ade80', '#166534') + '<circle cx="20" cy="-18" r="8" fill="#bbf7d0" stroke="#166534" stroke-width="2.5"/>' + eye(21, -18, 3) + path('M26,4 Q34,4 38,0', '#166534', 2.5); }
  function nest() { return '<ellipse cx="-14" cy="26" rx="10" ry="8" fill="#fffbeb" stroke="#a16207" stroke-width="2"/><ellipse cx="6" cy="27" rx="10" ry="8" fill="#fffbeb" stroke="#a16207" stroke-width="2"/>' + path('M-42,24 Q0,46 44,24 M-36,32 Q0,50 38,32', '#a16207', 5); }
  function hawk() { return shape('M-4,-4 Q-34,-34 -62,-20 Q-40,-8 -20,10 Z M10,-4 Q34,-36 62,-24 Q42,-8 24,10 Z', '#92400e') + shape('M-16,24 Q-22,-6 4,-12 Q26,-10 20,16 L8,34 H-8 Z', '#d6a36a') + '<circle cx="9" cy="-18" r="11" fill="#d6a36a" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M19,-21 L31,-13 L18,-11 Z', '#facc15', '#a16207') + eye(13, -19, 2.4); }
  var WHO = {
    calf: function () { return at(200, 62, 1, cow('#a8a29e')); },
    buffalo: function () { return at(150, 60, 1.05, cow('#78716c')) + at(270, 60, 0.9, dung()); },
    dog: function () { return at(170, 60, 1.1, dog()) + '<circle cx="270" cy="82" r="12" fill="#ef4444" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M112,50 H92 M108,68 H84', LINE, 4); },
    owl: function () { return at(150, 62, 1.1, owl()) + at(256, 62, 1, pellet()); },
    hen: function () { return at(200, 58, 1, nest()) + at(200, 44, 1.1, hen('#fdba74')); },
    frog: function () { return at(120, 74, 0.45, frog()) + KL.svg.arrow(156, 72, 196, 72, LINE) + at(256, 58, 1.1, frog()); },
    hawk: function () { return at(200, 62, 1.1, hawk()); },
    tiger: function () { return at(200, 62, 1.15, tiger()); }
  };
  function lab(x, y, vi, en) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: INK }); }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 40, weight: 700, fill: BLUE }); }
  var PLACE = [[1, 70, 'vào thân', 'in the body'], [0, 200, 'nhiệt', 'heat'], [-1, 330, 'bỏ lại', 'left behind']];
  /** The animal on top; three places below; with the result only, the energy lies in one of them. */
  function drawWhere(c, open) {
    var v = c.opts[c.answer], s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + WHO[c.who]();
    PLACE.forEach(function (p) {
      var hit = open && p[0] === v;
      s += '<rect x="' + (p[1] - 55) + '" y="124" width="110" height="84" rx="14" fill="' + (hit ? '#fef9c3' : '#ffffff') + '" stroke="' + (hit ? BLUE : '#94a3b8') + '" stroke-width="' + (hit ? 5 : 2.5) + '"/>';
      if (!open) s += ask(p[1], 180);
      if (hit) { s += '<g class="move" data-v="' + v + '">'; for (var i = 0; i < 6; i++) s += '<path class="spark" d="M' + (p[1] - 26 + 26 * (i % 3)) + ',' + (136 + 34 * Math.floor(i / 3)) + ' l-8,14 h7 l-4,12 l12,-16 h-7 l5,-10 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>'; s += '</g>'; }
      s += lab(p[1], 234, p[2], p[3]);
    });
    return s;
  }
  function dots(x, n, name) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="' + name + '" cx="' + (x + 35 + 30 * (i % 4)) + '" cy="' + (150 + 28 * Math.floor(i / 4)) + '" r="9" fill="#f97316" stroke="' + LINE + '" stroke-width="2"/>'; return s; }
  /** The hunter on top; how many before; with the result only, how many after. */
  function drawTop(c, open) {
    var v = c.opts[c.answer], s = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>' + WHO[c.who]();
    [20, 220].forEach(function (x, i) { s += '<rect x="' + x + '" y="118" width="160" height="92" rx="14" fill="#ecfccb" stroke="' + (i ? BLUE : '#4d7c0f') + '" stroke-width="3"/>'; });
    s += dots(20, 4, 'was') + (open ? '<g class="move" data-v="' + v + '">' + dots(220, v > 0 ? 7 : v < 0 ? 1 : 4, 'later') + '</g>' : ask(300, 178));
    return s + lab(100, 236, 'lúc đầu', 'at first') + lab(300, 236, 'nhiều năm sau', 'years later');
  }
  function draw(c, open) { return c.id.charAt(0) === 'w' ? drawWhere(c, open) : drawTop(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-food-energy-w', '.b8few .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8few .wk-seg{flex-wrap:wrap}.b8few .wk-seg button{min-height:46px;min-width:48px}.b8few .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8few'), redraw = [];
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
    var pic = KL.svg.create(400, 270, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, WHERE: WHERE, TOP: TOP, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-food-energy/follow', mount);
})(typeof window !== 'undefined' ? window : globalThis);
