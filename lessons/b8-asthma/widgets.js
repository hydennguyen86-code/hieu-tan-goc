/* Widget for b8-asthma: (1) does the way for air get wider, narrower or stay the same, (2) which thing set off the wheeze, from two days that differ in one thing.
 * Every guess comes before its result; only the first guess of a case counts. People and stories are made up; tube sizes are for the picture only, not measurements.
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
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  /** A small airway cut across, centre 0,0: muscle ring outside, soft lining, the way for air (radius `way`) in the middle. */
  function ring(way, sick) {
    var out = 42 + way * 0.5, band = way < 20 && sick ? 14 : 8, i, s = '<circle class="muscle" cx="0" cy="0" r="' + out + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>' +
      '<circle class="lining" cx="0" cy="0" r="' + (out - band) + '" fill="' + (sick ? '#fda4af' : '#fbcfe8') + '" stroke="#be185d" stroke-width="2"/>' +
      '<circle class="way" cx="0" cy="0" r="' + way + '" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>';
    if (sick && way < 20) for (i = 0; i < 3; i++) s += dot((Math.cos(i * 2.1 + 0.5) * (way + 1)).toFixed(1), (Math.sin(i * 2.1 + 0.5) * (way + 1)).toFixed(1), 4, '#fde047', '#a16207', 'mucus');
    return s;
  }
  var ICON = {
    cat: shape('M-30,34 Q-36,2 -8,0 Q20,2 22,34 Z', '#fdba74') + shape('M-26,-8 L-24,-34 L-10,-22 H4 L18,-34 L20,-8 Q14,10 -3,10 Q-20,10 -26,-8 Z', '#fdba74') + dot(-12, -9, 2.5, INK, INK) + dot(6, -9, 2.5, INK, INK) + path('M-7,-1 L-3,2 L1,-1', LINE, 2.5) + path('M22,32 Q42,26 34,4', '#ea580c', 6),
    cold: path('M0,-34 V34 M-29,-17 L29,17 M-29,17 L29,-17', '#0284c7', 5) + path('M-9,-30 L0,-21 L9,-30 M-9,30 L0,21 L9,30 M-31,-6 L-19,-11 L-21,-24 M31,6 L19,11 L21,24 M-31,6 L-19,11 L-21,24 M31,-6 L19,-11 L21,-24', '#0284c7', 4),
    dust: shape('M-34,-8 Q0,-22 34,-8 V26 Q0,14 -34,26 Z', '#c4b5fd') + path('M-34,8 Q0,-6 34,8 M-12,-14 V19 M12,-14 V19', '#6d28d9', 2.5) + [[-22, -28], [-4, -32], [14, -27], [28, -22], [-30, -19]].map(function (p) { return dot(p[0], p[1], 3, '#a8a29e', '#57534e'); }).join(''),
    smoke: shape('M-20,18 H20 L15,36 H-15 Z', '#fcd34d') + path('M-7,18 V-6 M7,18 V-6', '#b91c1c', 4) + path('M-7,-10 q-10,-8 0,-14 q9,-6 1,-12 M7,-10 q-9,-8 2,-14 q10,-6 2,-12', '#64748b', 4),
    germ: '<circle cx="0" cy="0" r="18" fill="#86efac" stroke="#166534" stroke-width="3"/>' + path('M0,-18 V-32 M0,18 V32 M-18,0 H-32 M18,0 H32 M-13,-13 L-23,-23 M13,-13 L23,-23 M-13,13 L-23,23 M13,13 L23,23', '#166534', 4) + dot(-6, -4, 3, '#166534', '#166534') + dot(6, 5, 3, '#166534', '#166534'),
    pollen: path('M0,8 V36 M0,28 Q14,26 18,16', '#166534', 4) + [0, 1, 2, 3, 4].map(function (i) { var a = i * 72 * Math.PI / 180; return dot((15 * Math.sin(a)).toFixed(1), (-10 - 15 * Math.cos(a)).toFixed(1), 9, '#f9a8d4', '#be185d'); }).join('') + dot(0, -10, 8, '#facc15', '#a16207') + dot(28, -26, 3, '#facc15', '#a16207') + dot(34, -12, 3, '#facc15', '#a16207') + dot(29, 2, 3, '#facc15', '#a16207')
  };

  /* ---------- cases ---------- */
  var WAYS = { wide: q('Rộng ra', 'Gets wider'), narrow: q('Hẹp lại', 'Gets narrower'), same: q('Như cũ', 'Stays the same') };
  function tube(id, from, to, sick, opts, answer, ask, why) { return { id: id, from: from, to: to, sick: sick, cause: to > from ? 'wide' : to < from ? 'narrow' : 'same', opts: opts.map(function (k) { return WAYS[k]; }), keys: opts, answer: answer, ask: ask, why: why }; }
  var TUBES = [
    tube('w1', 25, 32, false, ['wide', 'same', 'narrow'], 0, q('Minh không bị hen. Minh hít vào một hơi sâu, ngực nở ra. Lối đi trong ống nhỏ của Minh thế nào?', 'Minh does not have asthma. Minh takes a deep breath in and the chest expands. What happens to the way through a small airway?'), q('Phổi nở ra kéo thành ống theo, nên ống rộng thêm một chút.', 'As the lungs expand they pull on the tube walls, so the tube opens a little.')),
    tube('w2', 32, 25, false, ['same', 'wide', 'narrow'], 2, q('Vẫn là Minh. Giờ Minh thở ra, ngực thu nhỏ lại. Lối đi trong ống thế nào?', 'Still Minh. Now Minh breathes out and the chest gets smaller. What happens to the way through?'), q('Phổi nhỏ lại thì ống cũng hẹp bớt. Người khoẻ hầu như không nhận ra.', 'As the lungs get smaller, the tubes narrow a little. A healthy person hardly notices.')),
    tube('w3', 25, 11, true, ['wide', 'same', 'narrow'], 2, q('Hải bị hen. Khói bếp bay tới làm Hải lên cơn. Lối đi trong ống của Hải thế nào?', 'Hai has asthma. Kitchen smoke drifts over and sets off an attack. What happens to the way through Hai’s airway?'), q('Ống của Hải rất nhạy. Gặp khói, nó phản ứng quá mạnh.', 'Hai’s airways are very sensitive. They react far too strongly to the smoke.')),
    tube('w4', 25, 25, false, ['narrow', 'same', 'wide'], 1, q('Lan không bị hen. Lan ngồi sát bên Hải lúc Hải lên cơn. Lối đi trong ống của Lan thế nào?', 'Lan does not have asthma. Lan sits right beside Hai during the attack. What happens to the way through Lan’s airway?'), q('Hen không lây. Lan cứ yên tâm ở lại giúp bạn.', 'Asthma is not catching. Lan can safely stay and help.')),
    tube('w5', 11, 23, true, ['narrow', 'wide', 'same'], 1, q('Cơ quanh ống của Hải đang siết. Hải dùng thuốc cắt cơn của mình, cơ ấy dãn ra. Lối đi thế nào?', 'The muscle around Hai’s airway is squeezing. Hai uses the reliever inhaler and the muscle relaxes. What happens to the way through?'), q('Vòng cơ lỏng ra thì khí có thêm chỗ để đi.', 'When the ring of muscle loosens, air has more room.')),
    tube('w6', 11, 11, true, ['same', 'narrow', 'wide'], 0, q('Hải đang lên cơn. Tú vỗ lưng Hải mấy cái cho dễ thở. Mấy cái vỗ ấy làm lối đi thế nào?', 'Hai is having an attack. Tu pats Hai on the back to help. What do the pats do to the way through?'), q('Vỗ lưng không làm cơ quanh ống dãn ra. Tú nên gọi người lớn.', 'Patting does not relax the muscle around the tube. Tu should call an adult.'))
  ];
  function clue(id, cause, opts, answer, ask, why) { return { id: id, cause: cause, opts: opts, answer: answer, ask: ask, why: why }; }
  var CLUES = [
    clue('g1', 'cat', [q('Món bánh', 'The cakes'), q('Con mèo', 'The cat'), q('Tấm chăn', 'The blanket')], 1, q('Hân sang nhà bà hai lần, đều ăn bánh và đắp tấm chăn của bà. Lần có mèo nằm cạnh, Hân khò khè. Lần mèo đi vắng, Hân khoẻ.', 'Han visits Grandma twice, eats the same cakes and uses the same blanket. With the cat lying near, Han wheezes. With the cat away, Han is fine.'), q('Chỉ con mèo là khác. Lông thú làm nhiều người lên cơn.', 'Only the cat was different. Animal fur sets off attacks in many people.')),
    clue('g2', 'cold', [q('Khí lạnh', 'Cold air'), q('Sân cỏ', 'The pitch'), q('Quả bóng', 'The ball')], 0, q('An đá bóng hai buổi, vẫn sân ấy, quả bóng ấy. Buổi sáng buốt giá, An khò khè. Buổi chiều ấm, An khoẻ.', 'An plays football twice, same pitch, same ball. On a freezing morning An wheezes. On a warm afternoon An is fine.'), q('Hai buổi chỉ khác nhau nóng lạnh. Vận động lúc lạnh dễ gợi cơn hơn.', 'Only the temperature differed. Exercise in the cold sets off attacks more easily.')),
    clue('g3', 'dust', [q('Bụi trong chăn', 'Dust in the quilt'), q('Chiếc gối', 'The pillow'), q('Căn phòng', 'The room')], 0, q('Khoa ngủ hai đêm trong một phòng, gối như nhau. Đêm đắp chăn cất tủ đã lâu, Khoa ho. Đêm đắp chăn vừa giặt, Khoa ngủ ngon.', 'Khoa sleeps two nights in one room with the same pillow. Under a quilt long stored in a cupboard, Khoa coughs. Under a freshly washed one, Khoa sleeps well.'), q('Chăn cất lâu có bụi nhà và con mạt nhỏ xíu. Giặt chăn thì bớt.', 'A quilt stored for long holds house dust and tiny mites. Washing gets rid of much of it.')),
    clue('g4', 'smoke', [q('Mâm cơm', 'The meal'), q('Lọ hoa', 'The flowers'), q('Khói nhang', 'Incense smoke')], 2, q('Hai ngày rằm, nhà Vy đều có mâm cơm và lọ hoa như nhau. Hôm thắp nhang, Vy tức ngực. Hôm không thắp, Vy khoẻ.', 'On two full-moon days Vy’s family sets out the same meal and flowers. With incense burning, Vy’s chest feels tight. Without it, Vy is fine.'), q('Khói nào cũng có thể gợi cơn, từ nhang, bếp cho tới thuốc lá.', 'Any smoke can set off an attack: incense, cooking or cigarettes.')),
    clue('g5', 'germ', [q('Con chó', 'The dog'), q('Căn phòng', 'The room'), q('Cơn cảm', 'The cold')], 2, q('Tuần trước Bình bị cảm, đêm nào cũng khò khè. Tuần này hết cảm, vẫn căn phòng ấy, vẫn con chó ấy, Bình ngủ ngon.', 'Last week Binh had a cold and wheezed every night. This week the cold is gone. Same room, same dog, and Binh sleeps well.'), q('Cảm cúm là thứ rất hay gợi cơn hen.', 'Colds and flu very often set off asthma.')),
    clue('g6', 'pollen', [q('Chiếc xe đạp', 'The bicycle'), q('Phấn hoa', 'Pollen'), q('Quãng đường', 'The distance')], 1, q('Mai đạp xe tới trường, vẫn chiếc xe ấy, quãng đường ấy. Tuần cỏ hoa nở rộ, Mai khò khè. Tuần hoa đã tàn, Mai khoẻ.', 'Mai cycles to school on the same bicycle over the same distance. While the grass is in bloom, Mai wheezes. Once the bloom is over, Mai is fine.'), q('Phấn hoa bay trong gió theo mùa, nên cơn hen cũng có thể theo mùa.', 'Pollen blows in the wind in season, so attacks can come in season too.'))
  ];
  var GAMES = [
    { id: 'tubes', task: 'b8as-t1', name: q('Ống rộng hay hẹp?', 'Wider or narrower?'), rule: q('Hình là một ống dẫn khí nhỏ trong phổi, cắt ngang và phóng to. Vòng đỏ là cơ, vòng hồng là lớp lót, ở giữa là lối đi của khí.', 'The picture shows a small airway in the lungs, cut across and enlarged. The red ring is muscle, the pink ring is the lining, and air goes through the middle.'), cases: TUBES },
    { id: 'clues', task: 'b8as-t2', name: q('Thứ gì gợi cơn?', 'What set it off?'), rule: q('Mỗi câu kể hai lần. Con tìm thứ chỉ có ở lần khó thở. Ngoài đời, hai lần mới là gợi ý, bác sĩ sẽ giúp tìm cho chắc.', 'Each case tells of two times. Find the thing that was there only when breathing was hard. In real life two times are just a hint; a doctor helps to make sure.'), cases: CLUES }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  function drawTube(c, open) {
    var a = put(108, 102, 1.25, ring(c.from, c.sick));
    if (!open) return a + big(300, 118, '?');
    return a + path('M190,102 H218 M206,90 L218,102 206,114', LINE, 5) + '<g class="found" data-cause="' + c.cause + '">' + put(302, 102, 1.25, ring(c.to, c.sick)) + '</g>';
  }
  /* Left: the bad time, tube narrow. Right: the good time, tube open. After the guess the thing appears on the left and is crossed out on the right. */
  function drawClue(c, open) {
    var s = '<rect x="10" y="10" width="184" height="184" rx="12" fill="#fff1f2" stroke="#fb7185" stroke-width="2.5"/><rect x="206" y="10" width="184" height="184" rx="12" fill="#f0fdf4" stroke="#4ade80" stroke-width="2.5"/>' + put(102, 142, 0.72, ring(11, true)) + put(298, 142, 0.72, ring(25, false));
    if (!open) return s + big(102, 74, '?') + big(298, 74, '?');
    return s + '<g class="found" data-cause="' + c.cause + '">' + put(102, 54, 0.95, ICON[c.cause]) + put(298, 54, 0.95, ICON[c.cause]) + '</g>' + path('M266,24 L330,84 M330,24 L266,84', '#dc2626', 7);
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'w' ? drawTube(c, open) : drawClue(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-asthma-w', '.b8as .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8as .wk-seg{flex-wrap:wrap}.b8as .wk-seg button{min-height:46px;min-width:48px}.b8as .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8as'), redraw = [];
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

  mount.model = { marks: marks, WAYS: WAYS, TUBES: TUBES, CLUES: CLUES, GAMES: GAMES, NEED: NEED, draw: { ring: ring, ICON: ICON } };
  KL.registerWidget('b8-asthma/airway-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
