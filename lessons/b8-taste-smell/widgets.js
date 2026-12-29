/* Widget for b8-taste-smell: (1) who reports the news while eating: tongue, nose or heat/cold/pain nerve endings; (2) can a tasting result be trusted.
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
  var LINE = '#334155', INK = '#0f172a', TASTE = '#be123c', SMELL = '#7e22ce', HEAT = '#c2410c';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  var ROUND = ' stroke-linecap="round" stroke-linejoin="round"';

  /** A head cut in half, face to the left, in a box 200 x 200. o.stuffed: swollen lining and mucus fill the nose. */
  function head(o) {
    o = o || {};
    return shape('M62,28 Q104,-4 150,14 Q196,38 188,96 Q184,130 166,150 V198 H94 L92,178 Q68,182 58,172 Q53,164 57,156 L47,150 Q45,144 52,140 Q46,134 47,128 L52,122 L31,113 Q27,104 41,84 Q46,70 45,56 Q47,38 62,28 Z', '#f5d0b0') +
      shape('M78,50 Q84,18 126,16 Q172,20 174,58 Q170,84 134,82 Q90,84 78,50 Z', '#fbcfe8', '#be185d') + path('M98,40 Q112,30 122,42 Q134,30 148,42 M102,62 Q118,54 130,64 Q144,56 158,64', '#be185d', 2) +
      shape('M41,113 Q50,96 70,92 L112,92 Q128,98 128,118 V198 H112 V168 Q88,178 62,166 L54,146 Q58,130 74,128 H112 V118 Q104,113 88,114 Z', o.stuffed ? '#fee2e2' : '#e0f2fe', '#9f1239', 2) +
      (o.stuffed ? shape('M45,112 Q52,99 71,95 L111,95 Q123,100 124,114 L112,115 Q104,110 88,111 Z', '#a3b86c', '#4d5d1c', 2) : '') +
      shape('M60,160 Q62,138 88,137 Q112,139 110,166 Q86,175 60,160 Z', '#fb7185', '#9f1239', 2) + [70, 82, 94].map(function (x) { return dot(x, 141 + (x === 70 ? 2 : 0), 3, '#ffe4e6', '#9f1239', 'bud'); }).join('') +
      [82, 92, 102].map(function (x) { return dot(x, 95, 3.6, '#c084fc', '#581c87', 'cell'); }).join('');
  }
  var FOOD = '<rect class="food" x="74" y="126" width="16" height="11" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
  var FRONT = path('M8,132 Q24,126 44,108 Q58,98 76,102', SMELL, 5, ROUND + ' stroke-dasharray="2 9" class="front"') + path('M66,95 L78,102 67,109', SMELL, 4, ROUND);
  var BACK = path('M92,130 Q122,134 121,114 Q118,102 104,103', SMELL, 5, ROUND + ' stroke-dasharray="2 9" class="back"') + path('M114,96 L102,103 113,110', SMELL, 4, ROUND);
  var NERVE_S = path('M92,92 V68', SMELL, 5, ROUND), NERVE_T = path('M104,150 Q146,152 146,84', TASTE, 5, ROUND);
  function flame(x, y, k) { return put(x, y, k, shape('M0,-26 Q20,-4 14,12 Q8,24 0,24 Q-10,24 -14,12 Q-16,2 -8,-6 Q-4,2 0,-2 Q4,-12 0,-26 Z', '#fb923c', HEAT)); }
  function flake(x, y, k) { return put(x, y, k, path('M0,-22 V22 M-19,-11 L19,11 M-19,11 L19,-11', '#0284c7', 5, ROUND)); }
  /** A face from the front. eyes: 'open' or 'cover' (blindfold). */
  function face(eyes, clip) {
    return dot(0, 0, 44, '#f5d0b0') + '<path d="M-44,-4 Q-46,-48 0,-48 Q46,-48 44,-4 Q30,-28 0,-28 Q-30,-28 -44,-4 Z" fill="#292524"/>' + path('M-9,24 Q0,30 9,24', INK, 3, ROUND) + path('M0,4 Q-6,14 2,15', '#92400e', 3, ROUND) +
      (eyes === 'cover' ? shape('M-44,-14 Q0,-20 44,-14 V6 Q0,0 -44,6 Z', '#1d4ed8', '#1e3a8a') : [-16, 16].map(function (x) { return '<ellipse cx="' + x + '" cy="-5" rx="8" ry="6" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/>' + dot(x, -5, 3, INK, INK, 'eye'); }).join('')) +
      (clip ? shape('M-8,6 L-3,20 H3 L8,6 Z', '#facc15', '#854d0e', 2) : '');
  }
  function cup(x, y, fill, cls) { return put(x, y, 1, shape('M-24,-30 H24 L18,30 H-18 Z', '#ffffff') + '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M-22,-14 H22 L17.5,28 H-17.5 Z" fill="' + fill + '"/>'); }

  /* ---------- cases ---------- */
  var WHO = { tongue: q('Lưỡi báo vị', 'The tongue, a taste'), nose: q('Mũi báo mùi', 'The nose, a smell'), nerve: q('Dây báo nóng, lạnh, đau', 'Heat, cold or pain nerves') };
  var TRUST = { fair: q('Tin được', 'Yes, trust it'), see: q('Chưa, mắt đã mách', 'No, the eyes gave it away'), left: q('Chưa, vị cũ còn đọng', 'No, the last taste is still there') };
  function mk(names) { return function (id, keys, answer, ask, why) { return { id: id, keys: keys, cause: keys[answer], opts: keys.map(function (k) { return names[k]; }), answer: answer, ask: ask, why: why }; }; }
  var who = mk(WHO), trust = mk(TRUST);
  var NEWS = [
    who('w1', ['nerve', 'tongue', 'nose'], 2, q('Mẹ vừa mở nắp nồi chè. Lan đứng ngoài cửa, chưa nếm mà biết ngay chè nấu với lá dứa.', 'Mum has just lifted the lid off a pot of sweet soup. Lan is at the door and knows at once that it has pandan leaves in it.'), q('Hơi thơm bay tới mũi trước khi thìa chạm môi.', 'The scented steam reaches the nose before any spoon touches the lips.')),
    who('w2', ['nose', 'tongue', 'nerve'], 1, q('Bị đau họng, Minh súc miệng bằng nước muối loãng. Minh thấy mặn.', 'Minh has a sore throat and gargles with weak salt water. It feels salty.'), q('Mặn là một vị. Muối tan trong nước rồi thì gần như chẳng có mùi gì.', 'Salty is a taste. Salt dissolved in water has almost no smell.')),
    who('w3', ['tongue', 'nerve', 'nose'], 1, q('Nam ngậm kẹo bạc hà. Viên kẹo không lạnh mà miệng Nam mát rượi.', 'Nam is sucking a mint. The sweet is not cold, yet Nam’s mouth feels icy.'), q('Bạc hà đánh thức đầu dây thần kinh báo lạnh. Riêng mùi bạc hà thì vẫn do mũi nhận.', 'Mint wakes up the nerve endings that report cold. The minty scent itself is still picked up by the nose.')),
    who('w4', ['nose', 'nerve', 'tongue'], 0, q('Hai hũ sữa chua ngọt như nhau, chua như nhau. Hà nhắm mắt nếm, vẫn gọi đúng hũ nào là dâu, hũ nào là xoài.', 'Two pots of yoghurt are equally sweet and equally sour. With eyes closed, Ha still tells strawberry from mango.'), q('Vị ngọt, chua giống nhau thì lưỡi chịu. Mùi dâu với mùi xoài mới khác nhau.', 'If sweet and sour are the same, the tongue is stuck. It is the smells of strawberry and mango that differ.')),
    who('w5', ['nerve', 'nose', 'tongue'], 0, q('Đĩa gỏi đã để nguội. Khoa cắn trúng miếng ớt, miệng nóng rát.', 'The salad is cold. Khoa bites a piece of chilli and the mouth burns.'), q('Ớt đánh thức đầu dây thần kinh báo nóng và đau, dù món ăn nguội.', 'Chilli wakes up the nerve endings that report heat and pain, even in a cold dish.')),
    who('w6', ['nerve', 'nose', 'tongue'], 2, q('Bà ninh xương thật lâu, không bỏ đường. Nước dùng vẫn “ngọt thịt”.', 'Grandma simmers bones for hours and adds no sugar. The broth still tastes savoury.'), q('Đó là umami, một trong những vị mà lưỡi nhận ra được.', 'That is umami, one of the tastes a tongue can detect.'))
  ];
  var TESTS = [
    trust('g1', ['see', 'left', 'fair'], 1, q('Vy vừa ăn xong cái kẹo bạc hà thì nếm luôn hai loại trà. Vy bảo: “Trà nào cũng the the.”', 'Vy finishes a mint and tastes two teas straight away. “Both teas are minty,” Vy says.'), q('Cái the ấy là của viên kẹo. Vy nên súc miệng, chờ một lát rồi mới nếm trà.', 'The minty feeling comes from the sweet. Vy should rinse, wait a little, then taste the tea.')),
    trust('g2', ['see', 'fair', 'left'], 0, q('Tú bịt mũi, uống một ngụm trong cốc thuỷ tinh rồi nói: “Nước dưa hấu!” Các bạn vỗ tay khen lưỡi Tú tinh.', 'Tu holds the nose shut, sips from a clear glass and says, “Watermelon juice!” The others praise Tu’s sharp tongue.'), q('Nước đỏ au trong cốc trong suốt. Tú chỉ cần nhìn là đoán được.', 'The juice is bright red in a clear glass. One look is enough to guess.')),
    trust('g3', ['fair', 'left', 'see'], 0, q('An bịt mắt nếm hai cốc nước ép mát như nhau. An súc miệng trước mỗi cốc. Thứ tự do bốc thăm. An thử tám lượt như vậy.', 'An is blindfolded and tastes two equally cool juices, rinsing before each. The order is drawn by lot. An does this eight times.'), q('Mắt không mách được, vị cũ đã trôi, thứ tự lại xáo nhiều lần.', 'The eyes cannot help, the old taste is gone and the order was mixed many times.')),
    trust('g4', ['see', 'fair', 'left'], 2, q('Hai bát chè nấu y hệt nhau. Bịt mắt, Hoa ăn một thìa mật ong, nếm ngay bát thứ nhất rồi chê nhạt. Lát sau bát thứ hai lại thấy ngọt.', 'Two bowls of sweet soup are exactly alike. Blindfolded, Hoa eats a spoon of honey, tries the first bowl at once and calls it bland. Later the second bowl seems sweet.'), q('Mật ong rất ngọt còn đọng trong miệng, nên bát chè đầu bị thiệt.', 'Very sweet honey was still in the mouth, so the first bowl had no chance.')),
    trust('g5', ['fair', 'left', 'see'], 2, q('Bình bịt mũi nếm sữa dâu màu hồng và sữa vani màu trắng. Bình gọi đúng cả hai mà không cần nghĩ.', 'Binh holds the nose shut and tastes pink strawberry milk and white vanilla milk, naming both without a pause.'), q('Hồng thì đoán dâu, trắng thì đoán vani. Bình nên bịt mắt nữa.', 'Pink means strawberry, white means vanilla. A blindfold is needed too.')),
    trust('g6', ['left', 'fair', 'see'], 1, q('Mai muốn biết ông có nhận ra cốc nước chanh nhiều đường hơn không. Cốc kín có nắp, ống hút giống nhau. Ông súc miệng sau mỗi cốc, thứ tự được xáo mười lượt.', 'Mai wants to know if Grandpa can pick out the lemonade with more sugar. The cups have lids and the same straws. He rinses after each cup, and the order is mixed over ten rounds.'), q('Hai cốc chỉ khác nhau lượng đường, ông không có manh mối nào khác.', 'Only the amount of sugar differs, and Grandpa has no other clue.'))
  ];
  var GAMES = [
    { id: 'news', task: 'b8ts-t1', name: q('Ai báo tin?', 'Who reports it?'), rule: q('Hình là cái đầu cắt đôi, mặt quay sang trái. Con đoán xem tin trong chuyện chủ yếu do ai báo về não.', 'The picture is a head cut in half, facing left. Guess who mainly sends the news in the story to the brain.'), cases: NEWS },
    { id: 'tests', task: 'b8ts-t2', name: q('Tin được không?', 'Can we trust it?'), rule: q('Các bạn đang thử nếm. Con đoán xem kết quả có tin được không, hay có thứ gì đã làm hỏng phép thử.', 'Some people are doing taste tests. Guess whether each result can be trusted or something has spoiled the test.'), cases: TESTS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  var FOUND = {
    tongue: function () { return FOOD + NERVE_T + path('M58,136 Q84,122 112,138', TASTE, 4, ' stroke-dasharray="6 5"'); },
    nose: function () { return FRONT + BACK + NERVE_S; },
    nerve: function () { return flame(76, 122, 0.62) + flake(98, 126, 0.5) + path('M86,142 Q150,160 156,86', HEAT, 5, ROUND); }
  };
  function drawNews(c, open) { return put(100, 3, 0.99, head()) + (open ? '<g class="found" data-cause="' + c.cause + '">' + put(100, 3, 0.99, FOUND[c.cause]()) + '</g>' : big(346, 118, '?')); }
  function drop(x, y, cls) { return '<path class="' + cls + '" d="M' + x + ',' + (y - 9) + ' Q' + (x + 9) + ',' + (y + 3) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 9) + ',' + (y + 3) + ' ' + x + ',' + (y - 9) + ' Z" fill="#fde047" stroke="#854d0e" stroke-width="2"/>'; }
  function drawTest(c, open) {
    var s = cup(222, 116, '#cbd5e1') + cup(300, 116, '#cbd5e1');
    if (!open) return put(98, 104, 1.1, dot(0, 0, 44, '#f5d0b0') + '<path d="M-44,-4 Q-46,-48 0,-48 Q46,-48 44,-4 Q30,-28 0,-28 Q-30,-28 -44,-4 Z" fill="#292524"/>' + path('M-9,24 Q0,30 9,24', INK, 3, ROUND)) + s + big(261, 60, '?');
    if (c.cause === 'see') s = put(98, 104, 1.1, face('open')) + cup(222, 116, '#fb7185', 'tint') + cup(300, 116, '#fef3c7', 'tint') + path('M128,96 L188,106', '#0369a1', 4, ' stroke-dasharray="7 6"');
    else if (c.cause === 'left') s = put(98, 104, 1.1, face('cover')) + shape('M78,128 H118 V150 Q118,176 98,176 Q78,176 78,150 Z', '#fb7185', '#9f1239') + drop(88, 146, 'rest') + drop(108, 146, 'rest') + drop(98, 163, 'rest') + s;
    else s = put(98, 104, 1.1, face('cover')) + s + path('M340,112 L354,128 L380,92', '#15803d', 8, ROUND);
    return '<g class="found" data-cause="' + c.cause + '">' + s + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'w' ? drawNews(c, open) : drawTest(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-taste-smell-w', '.b8ts .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ts .wk-seg{flex-wrap:wrap}.b8ts .wk-seg button{min-height:46px;min-width:48px}.b8ts .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ts'), redraw = [];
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

  mount.model = { marks: marks, WHO: WHO, TRUST: TRUST, NEWS: NEWS, TESTS: TESTS, GAMES: GAMES, NEED: NEED, draw: { head: head, FOOD: FOOD, FRONT: FRONT, BACK: BACK, NERVE_S: NERVE_S, NERVE_T: NERVE_T, flame: flame, flake: flake, face: face, cup: cup } };
  KL.registerWidget('b8-taste-smell/taste-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
