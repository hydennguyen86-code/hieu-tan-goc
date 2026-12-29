/* Widget for b8-teeth: (1) which day keeps acid on the teeth longer, (2) how deep the decay has gone.
 * Every guess comes before its result; only the first guess of a case counts. The 30 minutes of game 1 is a made-up round number. */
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

  var CHOICES = {
    a: q('Bạn A lâu hơn', 'A has longer'), b: q('Bạn B lâu hơn', 'B has longer'), same: q('Bằng nhau', 'The same'),
    enamel: q('Men răng', 'Enamel'), dentine: q('Ngà răng', 'Dentine'), pulp: q('Tuỷ răng', 'Pulp')
  };
  /* Times are minutes after 13:00. Sweet: [first bite, last bite]. Acid stays HIT more minutes (made up). water: sips of plain water. */
  var HIT = 30;
  var DAYS = [
    { id: 'd1', a: [[30, 35]], b: [[30, 120]], opts: ['b', 'a', 'same'], answer: 0, ask: q('Hai lon nước ngọt giống nhau. Bạn A uống hết ngay. Bạn B nhấp từng ngụm suốt một tiếng rưỡi. Răng ai bị acid tấn công lâu hơn?', 'Two identical cans of soda. A drinks it at once. B sips it for an hour and a half. Whose teeth are under acid attack longer?'), why: q('Mỗi ngụm của B lại đưa thêm đường tới cho vi khuẩn.', 'Each sip B takes brings the bacteria more sugar.') },
    { id: 'd2', a: [[60, 65]], b: [[60, 65]], many: true, opts: ['a', 'b', 'same'], answer: 2, ask: q('Bạn A ăn 1 viên kẹo, bạn B ăn 4 viên, cùng trong 5 phút. Theo luật của trò này, răng ai bị tấn công lâu hơn?', 'A eats 1 sweet and B eats 4, both within 5 minutes. By the rule of this game, whose teeth are attacked longer?'), why: q('Trò này chỉ đếm thời gian. Ngoài đời, ăn nhiều đường vẫn hại răng hơn.', 'This game counts time only. In real life more sugar still does more harm.') },
    { id: 'd3', a: [[20, 25], [90, 95], [160, 165]], b: [[20, 30], [160, 170]], opts: ['same', 'b', 'a'], answer: 2, ask: q('Bạn A ăn vặt ba lần, mỗi lần một cái kẹo. Bạn B ăn hai lần, mỗi lần một cái bánh to. Răng ai bị tấn công lâu hơn?', 'A snacks three times, one sweet each time. B eats twice, a big cake each time. Whose teeth are attacked longer?'), why: q('Thêm một lần ăn là thêm một đợt acid, dù chỉ là cái kẹo nhỏ.', 'One more snack means one more acid attack, even for a small sweet.') },
    { id: 'd4', a: [[30, 35], [40, 45]], b: [[30, 35], [150, 155]], opts: ['a', 'b', 'same'], answer: 1, ask: q('Cả hai đều ăn một cái bánh và một cái kẹo. Bạn A ăn liền nhau, bạn B để kẹo tới chiều muộn. Răng ai bị tấn công lâu hơn?', 'Both eat one cake and one sweet. A eats them close together; B keeps the sweet for late afternoon. Whose teeth are attacked longer?'), why: q('Hai đợt của A chồng lên nhau, còn hai đợt của B tách rời.', 'A’s two attacks overlap, while B’s two are separate.') },
    { id: 'd5', a: [[30, 35], [130, 135]], b: [[30, 35]], water: [80, 130, 190], opts: ['b', 'a', 'same'], answer: 1, ask: q('Bạn A ăn hai cái kẹo, cách xa nhau. Bạn B ăn một cái kẹo rồi uống nước lọc ba lần. Răng ai bị tấn công lâu hơn?', 'A eats two sweets, far apart. B eats one sweet, then drinks plain water three times. Whose teeth are attacked longer?'), why: q('Nước lọc không có đường nên vi khuẩn không làm ra acid.', 'Plain water has no sugar, so bacteria make no acid from it.') },
    { id: 'd6', a: [[20, 25], [140, 145]], b: [[60, 65], [180, 185]], opts: ['same', 'a', 'b'], answer: 0, ask: q('Bạn A ăn hai cái kẹo. Bạn B ăn một gói bánh quy rồi uống một hộp sữa có đường. Cả hai đều chia làm hai lần. Răng ai bị tấn công lâu hơn?', 'A eats two sweets. B has a pack of biscuits, then a box of sweetened milk. Both have two separate snacks. Whose teeth are attacked longer?'), why: q('Vi khuẩn dùng được đường trong bánh và sữa, không chỉ trong kẹo.', 'Bacteria can use the sugar in biscuits and milk, not only in sweets.') }
  ];
  var DEPTH = [
    { id: 'l1', layer: 'dentine', opts: ['enamel', 'dentine', 'pulp'], answer: 1, ask: q('Nha sĩ khoan qua lớp cứng nhất và gặp chỗ sâu ở lớp vàng nhạt bên dưới. Chỗ sâu đã tới lớp nào?', 'The dentist drills through the hardest layer and finds decay in the pale yellow layer below. Which layer has it reached?'), why: q('Dưới men là ngà. Ngà không cứng bằng men.', 'Under the enamel is dentine. It is not as hard as enamel.') },
    { id: 'l2', layer: 'enamel', opts: ['enamel', 'pulp', 'dentine'], answer: 0, ask: q('Trên răng có một đốm trắng đục. Mặt răng còn liền, không đau. Chỗ hỏng ở lớp nào?', 'There is a chalky white spot. The surface is whole and nothing hurts. Which layer is affected?'), why: q('Đốm trắng là chỗ men vừa mất khoáng.', 'A white spot is enamel that has just lost minerals.') },
    { id: 'l3', layer: 'pulp', opts: ['pulp', 'enamel', 'dentine'], answer: 0, ask: q('Răng tự đau nhức dữ dội, kéo dài, dù chẳng ăn gì. Chỗ sâu có lẽ đã tới lớp nào?', 'The tooth aches badly and for a long time, even without food. Which layer has the decay probably reached?'), why: q('Dây thần kinh nằm trong tuỷ nên răng đau nhiều. Phải đi nha sĩ sớm.', 'The nerve is in the pulp, so it hurts a lot. See a dentist soon.') },
    { id: 'l4', layer: 'enamel', opts: ['dentine', 'pulp', 'enamel'], answer: 2, ask: q('Phim chụp răng cho thấy chỗ mất khoáng mới nằm ở lớp ngoài cùng của thân răng. Đó là lớp nào?', 'An X-ray shows mineral loss only in the outermost layer of the crown. Which layer is that?'), why: q('Men là lớp ngoài cùng của thân răng.', 'Enamel is the outermost layer of the crown.') },
    { id: 'l5', layer: 'dentine', opts: ['pulp', 'enamel', 'dentine'], answer: 2, ask: q('Ăn đồ lạnh hay ngọt thì răng buốt một chốc rồi hết. Chỗ sâu có lẽ đã tới lớp nào?', 'Cold or sweet food gives a short, sharp pain that soon stops. Which layer has the decay probably reached?'), why: q('Buốt thoáng qua là dấu hiệu hay gặp khi chỗ sâu đã qua lớp men.', 'A short, sharp pain is common once decay has passed the enamel.') },
    { id: 'l6', layer: 'pulp', opts: ['enamel', 'pulp', 'dentine'], answer: 1, ask: q('Nha sĩ phải làm sạch phần trong cùng của răng, nơi có mạch máu. Vi khuẩn đã tới lớp nào?', 'The dentist must clean out the innermost part of the tooth, where the blood vessels are. Which layer have the bacteria reached?'), why: q('Mạch máu nằm trong tuỷ, phần trong cùng của răng.', 'The blood vessels are in the pulp, the innermost part of the tooth.') }
  ];
  var GAMES = [
    { id: 'days', task: 'b8te-t1', name: q('Đếm giờ acid', 'Acid clock'), rule: q('Giả sử ăn uống đồ ngọt xong, acid còn tấn công răng thêm 30 phút. Ô hồng là lúc ăn uống đồ ngọt, giọt xanh là nước lọc.', 'Suppose acid goes on attacking for 30 minutes after something sweet. Pink boxes are sweet food or drink; blue drops are plain water.'), cases: DAYS },
    { id: 'depth', task: 'b8te-t2', name: q('Sâu tới lớp nào?', 'How deep is it?'), rule: q('Men ở ngoài, cứng nhất. Ngà ở giữa, sâu tới đây thì hay buốt. Tuỷ ở trong cùng, có mạch máu và dây thần kinh. Nha sĩ khám mới biết chắc.', 'Enamel is outside and hardest. Dentine is in the middle; decay here often gives sharp pain. Pulp is innermost, with blood vessels and nerves. Only a dentist can be sure.'), cases: DEPTH }
  ];
  var NEED = 4;

  /** Acid time as separate stretches, and the total in minutes. */
  function attacks(list) {
    var out = [];
    list.forEach(function (e) { var last = out[out.length - 1], end = e[1] + HIT; if (last && e[0] <= last[1]) last[1] = Math.max(last[1], end); else out.push([e[0], end]); });
    return out;
  }
  function total(list) { return attacks(list).reduce(function (s, e) { return s + e[1] - e[0]; }, 0); }

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function px(m) { return 64 + m * 1.25; }
  function row(name, y, list, water, open, many) {
    var s = KL.svg.t(28, y + 8, name, name, { size: 26, weight: 800, fill: INK });
    if (open) attacks(list).forEach(function (e) { s += '<rect class="acid" data-row="' + name + '" x="' + px(e[0]) + '" y="' + (y + 14) + '" width="' + (e[1] - e[0]) * 1.25 + '" height="16" fill="#ef4444"/>'; });
    s += path('M' + px(0) + ',' + (y + 14) + ' H' + px(240), LINE, 3);
    list.forEach(function (e) { s += '<rect class="sweet" x="' + px(e[0]) + '" y="' + (y - 14) + '" width="' + Math.max(10, (e[1] - e[0]) * 1.25) + '" height="24" rx="4" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/>'; });
    if (many) [1, 2, 3].forEach(function (k) { s += '<rect x="' + (px(list[0][0]) + 15 * k) + '" y="' + (y - 14) + '" width="10" height="24" rx="4" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/>'; });
    (water || []).forEach(function (m) { s += '<path class="water" d="M' + px(m) + ',' + (y - 16) + ' q14,20 0,26 q-14,-6 0,-26 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>'; });
    return s;
  }
  function drawDay(c, open) {
    var s = row('A', 40, c.a, null, open) + row('B', 112, c.b, c.water, open, c.many);
    [0, 120, 240].forEach(function (m) { s += path('M' + px(m) + ',154 V164', LINE, 3) + KL.svg.t(Math.min(px(m), 352), 188, (13 + m / 60) + ':00', (13 + m / 60) + ':00', { size: 22, weight: 700, fill: INK }); });
    return s;
  }

  /* A back tooth cut in half, drawn in a 120 x 190 box; not to scale. depth: how far down the brown part goes. */
  var DEEP = { enamel: 30, dentine: 50, pulp: 74 };
  function tooth(stage) {
    var s = '<path d="M-34,100 Q-8,84 14,92 L16,196 H-34 Z M154,100 Q128,84 106,92 L104,196 H154 Z" fill="#fda4af" stroke="#be123c" stroke-width="2"/>' +
      '<path class="enamel" d="M10,70 C4,30 14,6 34,8 Q48,10 60,20 Q72,10 86,8 C106,6 116,30 110,70 Q108,84 102,92 H18 Q12,84 10,70 Z" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/>' +
      '<path class="dentine" d="M24,70 C20,42 28,24 40,26 Q52,30 60,36 Q68,30 80,26 C92,24 100,42 96,70 L102,92 C102,130 98,166 86,184 C78,180 76,146 60,126 C44,146 42,180 34,184 C22,166 18,130 18,92 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' +
      '<path class="pulp" d="M44,62 C44,54 52,58 60,62 C68,58 76,54 76,62 L80,92 C82,120 86,150 85,172 C80,150 74,122 60,108 C46,122 40,150 35,172 C34,150 38,120 40,92 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2.5"/>';
    if (stage) { var y = DEEP[stage], w = stage === 'enamel' ? 7 : stage === 'dentine' ? 13 : 12; s += '<path class="cavity" data-depth="' + y + '" d="M54,16 L60,20 L66,16 L' + (60 + w) + ',' + Math.min(y - 4, 44) + ' Q60,' + (y + 4) + ' ' + (60 - w) + ',' + Math.min(y - 4, 44) + ' Z" fill="#451a03" stroke="#1c0a00" stroke-width="2"/>'; }
    return s;
  }
  function drawDepth(c, open) {
    return '<g transform="translate(140 4) scale(1)">' + tooth(open ? c.layer : null) + '</g>' + (open ? '' : KL.svg.t(330, 60, '?', '?', { size: 44, weight: 800, fill: '#b45309' }));
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.layer ? drawDepth(c, open) : drawDay(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }
  function result(c) {
    if (c.layer) return c.why;
    var a = total(c.a), b = total(c.b);
    return join(q('A bị ' + a + ' phút, B bị ' + b + ' phút. ', 'A: ' + a + ' minutes, B: ' + b + ' minutes. '), c.why);
  }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-teeth-w', '.b8te .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8te .wk-seg{flex-wrap:wrap}.b8te .wk-seg button{min-height:46px;min-width:48px}.b8te .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8te'), redraw = [];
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
      return { pressed: !!s && s.pick === i, label: CHOICES[now().opts[i]] };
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), result(c)) : join(result(c), AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), result(c)), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, CHOICES: CHOICES, DAYS: DAYS, DEPTH: DEPTH, GAMES: GAMES, NEED: NEED, HIT: HIT, DEEP: DEEP, total: total, attacks: attacks };
  KL.registerWidget('b8-teeth/tooth-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
