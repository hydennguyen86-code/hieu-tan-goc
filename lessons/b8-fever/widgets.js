/* Widget for b8-fever: (1) body temperature against the level set by the brain: warm up, hold or cool down, (2) which step fits a person with a fever: home, doctor or 115.
 * Every guess comes before its result; only the first guess of a case counts. People and numbers are made up; the thermometer is drawn to scale (36 to 41 degrees). */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (°C)/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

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
    warm: q('Nóng lên', 'Warm up'), hold: q('Giữ yên', 'Hold steady'), cool: q('Hạ xuống', 'Cool down'),
    home: q('Chăm ở nhà', 'Care at home'), doctor: q('Đi khám ngay', 'Doctor now'), call: q('Gọi 115', 'Call 115')
  };
  /* Game 1: compare the body with the level set by the brain. The label of the answer follows from the two numbers. */
  function heat(id, body, set, opts, answer, ask, why) {
    return { id: id, body: body, set: set, cause: body < set ? 'warm' : body > set ? 'cool' : 'hold', opts: opts, answer: answer, ask: ask, why: why };
  }
  var BODIES = [
    heat('f1', 37.6, 39.8, ['cool', 'hold', 'warm'], 2, q('Lan mới bị cúm. Não vừa nâng mức đặt lên 39,8 °C, cơ thể mới 37,6 °C. Cơ thể Lan sẽ làm gì?', 'Lan has just caught the flu. The brain has raised the set level to 39.8 °C, and the body is at 37.6 °C. What will Lan’s body do?'), q('Lan run cầm cập, da tái và thấy rét, cho tới khi cơ thể nóng tới mức đặt.', 'Lan shivers, looks pale and feels cold until the body reaches the set level.')),
    heat('f2', 37, 37, ['hold', 'warm', 'cool'], 0, q('Huy khoẻ mạnh, đang ngồi đọc sách. Mức đặt 37 °C, cơ thể 37 °C. Cơ thể Huy sẽ làm gì?', 'Huy is healthy and sits reading. The set level is 37 °C and the body is at 37 °C. What will Huy’s body do?'), q('Nhiệt sinh ra bằng nhiệt toả đi, nên Huy thấy dễ chịu.', 'Heat made equals heat lost, so Huy feels fine.')),
    heat('f3', 37.9, 37, ['cool', 'warm', 'hold'], 0, q('Vân khoẻ mạnh, vừa đá cầu xong. Mức đặt 37 °C, cơ thể 37,9 °C. Cơ thể Vân sẽ làm gì?', 'Van is healthy and has just finished a game of shuttlecock. The set level is 37 °C and the body is at 37.9 °C. What will Van’s body do?'), q('Da đỏ lên, mồ hôi túa ra. Vân nóng vì chơi hăng, đó không phải là sốt.', 'The skin turns red and sweat pours out. Van is hot from playing hard, and that is not a fever.')),
    heat('f4', 37.2, 38.4, ['hold', 'warm', 'cool'], 1, q('Long bị viêm họng, vừa mới thấy khó chịu. Mức đặt lên 38,4 °C, cơ thể mới 37,2 °C. Cơ thể Long sẽ làm gì?', 'Long has a throat infection and has just begun to feel unwell. The set level has gone up to 38.4 °C and the body is at 37.2 °C. What will Long’s body do?'), q('Long ớn lạnh, nổi da gà. Lúc này nên đo nhiệt độ, vì sờ trán dễ nhầm.', 'Long feels chilly and gets goose bumps. Use a thermometer now, because a hand on the forehead can mislead.')),
    heat('f5', 39.3, 39.3, ['warm', 'hold', 'cool'], 1, q('Mai sốt từ trưa, giờ hết run rồi. Mức đặt 39,3 °C, cơ thể cũng 39,3 °C. Cơ thể Mai sẽ làm gì?', 'Mai has had a fever since noon and no longer shivers. The set level is 39.3 °C, and so is the body. What will Mai’s body do?'), q('Mai vẫn đang sốt, da nóng rực và mệt. Hết run chưa phải là hết bệnh.', 'Mai still has a fever, with hot skin and little energy. No more shivering does not mean the illness is over.')),
    heat('f6', 38.6, 37, ['hold', 'warm', 'cool'], 2, q('Sáng nay bệnh cúm của Lan lui. Não kéo mức đặt về 37 °C, cơ thể còn 38,6 °C. Cơ thể Lan sẽ làm gì?', 'This morning Lan’s flu is easing. The brain has brought the set level back to 37 °C, and the body is still at 38.6 °C. What will Lan’s body do?'), q('Mồ hôi ướt áo, Lan thấy nóng và đạp chăn ra. Nhớ uống bù nước.', 'Sweat soaks the shirt, and Lan feels hot and kicks off the blanket. Remember to drink.'))
  ];
  /* Game 2: which step fits. The rule on screen holds every sign that the cases use. */
  function care(id, cause, opts, answer, ask, why) { return { id: id, cause: cause, opts: opts, answer: answer, ask: ask, why: why }; }
  var FRIENDS = [
    care('h1', 'home', ['home', 'call', 'doctor'], 0, q('Vy mới sốt chiều nay. Vy uống nước đều, đi tiểu bình thường, còn ngồi xếp hình. Nhà Vy nên làm gì?', 'Vy’s fever began this afternoon. Vy drinks well, passes urine as usual and is doing a puzzle. What should the family do?'), q('Cho Vy nghỉ, uống nước, mặc mỏng. Đo và ghi lại, có gì lạ thì đi khám.', 'Let Vy rest, drink and wear light clothes. Measure and note, and see a doctor if anything changes.')),
    care('h2', 'call', ['doctor', 'call', 'home'], 1, q('Bé Tí đang sốt thì bỗng cứng người, tay chân giật liên hồi, gọi không thưa. Nhà bé nên làm gì?', 'Ti has a fever. Suddenly the body goes stiff, the arms and legs jerk and Ti does not answer. What should the family do?'), q('Đó là co giật. Đừng nhét gì vào miệng bé. Hết giật thì đặt bé nằm nghiêng.', 'That is a fit. Put nothing in Ti’s mouth. When the jerking stops, turn Ti onto one side.')),
    care('h3', 'home', ['call', 'home', 'doctor'], 1, q('Cô Hạnh sốt nhẹ từ sáng, đau họng, sổ mũi. Cô tỉnh táo, ăn được cháo, uống được nước. Cô nên làm gì?', 'Hanh has had a mild fever since morning, with a sore throat and a runny nose. Hanh is alert, eats porridge and drinks. What should Hanh do?'), q('Cô nghỉ làm, uống nhiều nước, đeo khẩu trang và theo dõi thêm.', 'Hanh stays off work, drinks plenty, wears a mask and keeps watching.')),
    care('h4', 'doctor', ['home', 'call', 'doctor'], 2, q('Quân sốt mấy hôm nay. Sáng nay đánh răng thấy lợi chảy máu, chân có nhiều chấm đỏ. Quân vẫn tỉnh. Nhà Quân nên làm gì?', 'Quan has had a fever for some days. This morning the gums bled and there are many red spots on the legs. Quan is alert. What should the family do?'), q('Chảy máu khi đang sốt có thể là sốt xuất huyết. Bác sĩ sẽ khám và thử máu.', 'Bleeding during a fever may mean dengue. A doctor will examine Quan and test the blood.')),
    care('h5', 'doctor', ['call', 'home', 'doctor'], 2, q('Thảo sốt đã sang ngày thứ ba mà chưa lui. Thảo tỉnh, không khó thở, nhưng cả ngày chỉ đi tiểu một lần. Nhà Thảo nên làm gì?', 'Thao’s fever is in its third day and has not gone down. Thao is alert and breathes easily but has passed urine only once all day. What should the family do?'), q('Sốt kéo dài và tiểu ít, có thể Thảo đang thiếu nước. Mang theo sổ ghi nhiệt độ.', 'A long fever and little urine: Thao may be short of water. Take the temperature record along.')),
    care('h6', 'call', ['call', 'home', 'doctor'], 0, q('Bác Lộc sốt và ho. Bác thở hổn hển, không nói hết nổi một câu, môi tím lại. Nhà bác nên làm gì?', 'Loc has a fever and a cough. Loc gasps, cannot finish a sentence and the lips have turned blue. What should the family do?'), q('Bác đang thiếu oxygen. Gọi xong thì ở bên bác cho tới khi xe tới.', 'Loc is short of oxygen. After the call, stay close until the ambulance comes.'))
  ];
  var GAMES = [
    { id: 'bodies', task: 'b8fv-t1', name: q('Cơ thể sẽ làm gì?', 'What will the body do?'), rule: q('Cột đỏ là nhiệt độ cơ thể. Dấu tím là mức đặt, tức là nhiệt độ mà não muốn. Cơ thể luôn tìm cách về gần dấu tím.', 'The red column is the body’s temperature. The purple mark is the set level, the temperature the brain wants. The body always tries to get close to the purple mark.'), cases: BODIES },
    { id: 'friends', task: 'b8fv-t2', name: q('Chăm bạn đang sốt', 'Caring for a friend'), rule: q('Gọi 115: khó thở, môi tím, cứng cổ, nói lẫn, khó gọi dậy, co giật. Đi khám ngay: đau bụng nhiều, nôn liên tục, chảy máu, lừ đừ, tiểu ít, sốt hai ngày chưa lui. Không có dấu hiệu nào: chăm ở nhà và canh chừng.', 'Call 115: trouble breathing, blue lips, stiff neck, confusion, hard to wake, a fit. Doctor now: bad belly pain, constant vomiting, bleeding, listlessness, little urine, two days of fever. None of these: care at home and keep watch.'), cases: FRIENDS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', PURPLE = '#6d28d9';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function txt(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  function ty(v) { return +(148 - (v - 36) * 27).toFixed(1); }
  function face(mood) {
    var s = '<path d="M-46,86 Q-46,46 0,46 Q46,46 46,86 Z" fill="#bfdbfe" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="0" cy="8" r="34" fill="' + (mood === 'warm' ? '#f7e3cf' : mood === 'cool' ? '#fdba9a' : '#f5c9a3') + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,4 Q-36,-32 0,-32 Q36,-32 34,4 Q0,-14 -34,4 Z" fill="#292524"/><circle cx="-12" cy="10" r="3.5" fill="' + INK + '"/><circle cx="12" cy="10" r="3.5" fill="' + INK + '"/>';
    if (mood === 'warm') s += path('M-12,26 l5,-4 l5,4 l5,-4 l5,4 l5,-4', INK, 2.5) + path('M-52,-10 l-7,8 l7,8 l-7,8 M52,-10 l7,8 l-7,8 l7,8', '#1d4ed8', 4);
    else s += path('M-9,24 H9', INK, 3);
    if (mood === 'cool') s += [[-46, 0], [46, -2], [-52, 28], [52, 26]].map(function (p) { return '<path d="M' + p[0] + ',' + p[1] + ' q8,12 0,17 q-8,-5 0,-17 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>'; }).join('');
    return s;
  }
  /* Before the guess: the two levels only. After it: how the person looks and which way the red column will go. */
  function drawBody(c, open) {
    var b = String(c.body), s = String(c.set), y = ty(c.body), m = ty(c.set);
    var out = '<rect x="101" y="16" width="26" height="150" rx="13" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="114" cy="174" r="20" fill="#dc2626" stroke="' + LINE + '" stroke-width="2.5"/><rect class="body" data-v="' + c.body + '" x="107" y="' + y + '" width="14" height="' + +(170 - y).toFixed(1) + '" fill="#dc2626"/>' +
      '<path class="set" data-v="' + c.set + '" d="M97,' + m + ' H131 M133,' + m + ' l14,-9 v18 Z" fill="' + PURPLE + '" stroke="' + PURPLE + '" stroke-width="4"/>' + txt(82, y + 8, b.replace('.', ','), b, 24, '#b91c1c', 'end') + txt(162, m + 8, s.replace('.', ','), s, 24, PURPLE, 'start');
    if (!open) return out + txt(318, 118, '?', '?', 48, '#b45309');
    out += '<g class="found" data-cause="' + c.cause + '"><g transform="translate(318 78) scale(0.9)">' + face(c.cause) + '</g>';
    out += c.cause === 'hold' ? path('M233,96 H255 M233,108 H255', INK, 6) : c.cause === 'warm' ? path('M244,130 V72 M230,88 L244,72 L258,88', '#b91c1c', 6) : path('M244,72 V130 M230,114 L244,130 L258,114', '#1d4ed8', 6);
    return out + '</g>';
  }
  function drawFriend(c, open) {
    var s = '<rect x="30" y="126" width="196" height="24" rx="6" fill="#a16207" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M42,152 V176 M214,152 V176', LINE, 7) + '<rect x="36" y="98" width="56" height="28" rx="12" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="80" cy="86" r="26" fill="#fdba9a" stroke="' + LINE + '" stroke-width="2.5"/><path d="M55,92 Q48,60 78,60 Q92,60 98,68 Q72,68 55,92 Z" fill="#292524"/><circle cx="86" cy="86" r="3.5" fill="' + INK + '"/><path d="M100,126 Q104,86 150,88 Q216,84 222,126 Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>';
    if (!open) return s + txt(308, 118, '?', '?', 48, '#b45309');
    s += '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'home') s += '<path d="M250,96 L310,44 L370,96 V166 H250 Z" fill="#dcfce7" stroke="#166534" stroke-width="4"/><path d="M290,102 H330 L324,152 H296 Z" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="3"/>';
    else if (c.cause === 'doctor') s += '<rect x="248" y="46" width="124" height="120" rx="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/>' + path('M310,76 V136 M280,106 H340', '#1d4ed8', 18);
    else s += '<path d="M240,66 H328 V84 H352 L374,112 V146 H240 Z" fill="#ffffff" stroke="#b91c1c" stroke-width="4"/><circle cx="264" cy="148" r="15" fill="' + LINE + '"/><circle cx="346" cy="148" r="15" fill="' + LINE + '"/><rect x="276" y="50" width="26" height="14" rx="5" fill="#dc2626"/>' + txt(284, 116, '115', '115', 34, '#b91c1c');
    return s + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.set ? drawBody(c, open) : drawFriend(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-fever-w', '.b8fv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8fv .wk-seg{flex-wrap:wrap}.b8fv .wk-seg button{min-height:46px;min-width:48px}.b8fv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8fv'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, BODIES: BODIES, FRIENDS: FRIENDS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-fever/fever-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
