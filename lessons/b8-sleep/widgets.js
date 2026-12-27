/* Widget for b8-sleep: (1) what keeps someone awake: too little time awake, a brain clock not at night, or caffeine, (2) which way light moves the brain clock.
 * Every guess comes before its result; only the first guess of a case counts. People and stories are made up; drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (giờ|tiếng|phút|hours)/g, '$1\u00a0$2').replace(/giờ (\d)/g, 'giờ\u00a0$1'); }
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
    short: q('Thức chưa đủ lâu', 'Not awake long enough'), clock: q('Đồng hồ chưa tới đêm', 'Brain clock not at night'), caf: q('Caffeine che mất', 'Caffeine hides it'),
    late: q('Đẩy muộn đi', 'Pushes it later'), early: q('Kéo sớm lại', 'Pulls it earlier'), none: q('Không đẩy', 'No push')
  };
  /* Game 1: someone lies awake. One of three reasons fits the story; the other two are ruled out by its details. */
  var CAUSES = [
    { id: 'c1', cause: 'short', opts: ['short', 'caf', 'clock'], answer: 0, ask: q('Chú Hải chạy xe ca sáng, về nhà ngủ một giấc từ 16 giờ tới 19 giờ. 22 giờ chú nằm mãi vẫn tỉnh. Chú không uống trà hay cà phê. Vì sao?', 'Hai drives the morning shift, then sleeps from 16:00 to 19:00. At 22:00 he lies wide awake. He had no tea or coffee. Why?'), why: q('Giấc ngủ chiều đã xả bớt sức ép ngủ. Chú mới thức có 3 tiếng.', 'The late nap drained the sleep pressure. He has been up for only 3 hours.') },
    { id: 'c2', cause: 'caf', opts: ['clock', 'caf', 'short'], answer: 1, ask: q('Chị Nga dậy từ 6 giờ. Tối chị đi cổ vũ bóng đá, uống một lon nước tăng lực. 23 giờ chị nằm mà đầu óc vẫn tỉnh. Mọi hôm giờ này chị ngủ say. Vì sao?', 'Nga has been up since 6:00. In the evening she watches a match and has an energy drink. At 23:00 her mind is wide awake. On other days she is fast asleep by then. Why?'), why: q('Chị đã thức cả ngày, giờ giấc vẫn như mọi hôm. Chỉ có lon nước là mới.', 'She has been up all day and keeps her usual hours. Only the drink is new.') },
    { id: 'c3', cause: 'clock', opts: ['short', 'clock', 'caf'], answer: 1, ask: q('Cô Lan vừa bay từ Pháp về. Cô thức suốt chuyến bay, chỉ uống nước lọc. 22 giờ ở Việt Nam, bên Pháp mới xế chiều. Cô nằm mãi không ngủ. Vì sao?', 'Lan has just flown home from France. She stayed awake on the plane and drank only water. At 22:00 in Vietnam it is still afternoon in France. She cannot fall asleep. Why?'), why: q('Đồng hồ trong não cô vẫn theo giờ Pháp. Phải vài ngày nó mới chỉnh xong.', 'Her brain clock is still on French time. It needs a few days to reset.') },
    { id: 'c4', cause: 'clock', opts: ['caf', 'short', 'clock'], answer: 2, ask: q('Chú Bảy trực đêm suốt một tháng, ngày ngủ, đêm thức. Hôm nay chú được nghỉ, đã thức 15 giờ, không uống cà phê. 23 giờ chú vẫn tỉnh. Vì sao?', 'Bay has worked nights for a month, sleeping by day. Today is a day off. He has been up 15 hours without coffee. At 23:00 he is still wide awake. Why?'), why: q('Đồng hồ trong não chú đã quen coi đêm là giờ làm việc.', 'His brain clock has got used to treating night as working time.') },
    { id: 'c5', cause: 'caf', opts: ['short', 'clock', 'caf'], answer: 2, ask: q('Bà Sáu ngủ dậy đúng giờ, trưa không chợp mắt. Tối nay có khách, bà uống mấy chén trà đặc. Tới giờ ngủ quen thuộc mà bà cứ trằn trọc. Vì sao?', 'Sau keeps regular hours and took no nap today. Guests came tonight and she drank several cups of strong tea. At her usual bedtime she tosses and turns. Why?'), why: q('Trà đặc có nhiều caffeine. Sức ép ngủ vẫn còn đó, bà chỉ không cảm thấy.', 'Strong tea has a lot of caffeine. The sleep pressure is still there; she just does not feel it.') },
    { id: 'c6', cause: 'short', opts: ['short', 'clock', 'caf'], answer: 0, ask: q('Bà ngoại đi xe khách cả chiều, trên xe cứ ngủ gà ngủ gật. Tới nhà bà chỉ uống nước lọc. Đến giờ ngủ mọi hôm, bà chưa buồn ngủ. Vì sao?', 'Grandma dozed on and off all afternoon on the coach. At home she drank only water. At her usual bedtime she does not feel sleepy. Why?'), why: q('Mỗi lần gật là một lần xả bớt sức ép ngủ, nên tối nay bình của bà chưa đầy.', 'Each doze drained a little sleep pressure, so tonight the tank is not full yet.') }
  ];
  /* Game 2: light in the evening and early night delays the clock, light early in the morning advances it (Carskadon and Tarokh 2014). */
  var LIGHTS = [
    { id: 's1', cause: 'late', icon: 'lamp', opts: ['early', 'none', 'late'], answer: 2, ask: q('Tối nào Vy cũng ngồi dưới dàn đèn trắng rất sáng tới 23 giờ 30. Ánh sáng làm gì với đồng hồ trong não Vy?', 'Every night Vy sits under very bright white lights until 23:30. What does the light do to Vy’s brain clock?'), why: q('Khuya rồi mà mắt vẫn báo “còn sáng”, nên đêm của cơ thể tới muộn hơn.', 'It is late, but the eyes still report light, so the body’s night comes later.') },
    { id: 's2', cause: 'early', icon: 'sun', opts: ['early', 'late', 'none'], answer: 0, ask: q('Sáng nào Đức cũng đạp xe ngoài trời nắng nhẹ từ 6 giờ 15. Ánh sáng làm gì với đồng hồ trong não Đức?', 'Every morning Duc cycles outdoors in gentle sun from 6:15. What does the light do to Duc’s brain clock?'), why: q('Ánh sáng sớm báo ngày đã bắt đầu, nên tối đến Đức cũng buồn ngủ sớm hơn.', 'Early light says the day has begun, so sleepiness also comes earlier at night.') },
    { id: 's3', cause: 'none', icon: 'dark', opts: ['none', 'early', 'late'], answer: 0, ask: q('21 giờ 30, Khoa tắt hết đèn rồi nằm nghe kể chuyện bằng chiếc loa nhỏ. Ánh sáng làm gì với đồng hồ trong não Khoa?', 'At 21:30 Khoa turns off every light and listens to a story on a small speaker. What does light do to Khoa’s brain clock?'), why: q('Phòng tối thì không có ánh sáng nào để đẩy. Đồng hồ cứ thế chạy tới giờ đêm.', 'In a dark room there is no light to push it. The clock simply runs on into night.') },
    { id: 's4', cause: 'late', icon: 'lamp', opts: ['none', 'late', 'early'], answer: 1, ask: q('Tuần nào chú An cũng đánh cầu lông năm tối, dưới đèn pha sáng rực, tới 23 giờ. Ánh sáng làm gì với đồng hồ trong não chú?', 'Five nights a week An plays badminton under powerful floodlights until 23:00. What does the light do to his brain clock?'), why: q('Đèn pha lúc khuya làm não tưởng ngày còn dài. Chơi sớm hơn thì đỡ.', 'Floodlights late at night tell the brain the day is still going. An earlier game would help.') },
    { id: 's5', cause: 'early', icon: 'sun', opts: ['late', 'early', 'none'], answer: 1, ask: q('Nghỉ hè, Hân muốn hết dậy muộn nên sáng sớm nào cũng ra sân tưới cây lúc trời vừa sáng rõ. Ánh sáng làm gì với đồng hồ trong não Hân?', 'In the holidays Han wants to stop waking late, so Han waters the garden as soon as it is light each morning. What does the light do to Han’s brain clock?'), why: q('Trời sáng ngoài sân mạnh hơn đèn trong nhà rất nhiều, nên kéo được đồng hồ về.', 'Daylight outdoors is far stronger than indoor lamps, so it can pull the clock back.') },
    { id: 's6', cause: 'none', icon: 'dark', opts: ['late', 'early', 'none'], answer: 2, ask: q('Cả xóm mất điện từ chập tối. Nhà Tâm nằm trò chuyện trong bóng tối tới lúc ngủ. Ánh sáng làm gì với đồng hồ trong não Tâm?', 'The power is out in the whole village from dusk. Tam’s family chat in the dark until they sleep. What does light do to Tam’s brain clock?'), why: q('Không có đèn thì không có gì đẩy đồng hồ muộn đi.', 'With no lamps, nothing pushes the clock later.') }
  ];
  var GAMES = [
    { id: 'causes', task: 'b8sl-t1', name: q('Vì sao chưa ngủ được?', 'Why still awake?'), rule: q('Để buồn ngủ cần hai điều: thức đã đủ lâu, và đồng hồ trong não đã tới đêm. Caffeine trong trà, cà phê, nước tăng lực thì che cơn buồn ngủ đi. Con tìm điều nào đang vướng.', 'Two things bring sleep: being awake long enough, and a brain clock that has reached night. Caffeine in tea, coffee and energy drinks hides sleepiness. Find what is in the way.'), cases: CAUSES },
    { id: 'lights', task: 'b8sl-t2', name: q('Ánh sáng đẩy đồng hồ', 'Light and the clock'), rule: q('Đồng hồ trong não chỉnh giờ theo ánh sáng vào mắt. Con đoán ánh sáng làm giờ buồn ngủ muộn đi, sớm lại, hay không đẩy gì cả.', 'The brain clock sets itself by the light that enters the eyes. Guess whether the light makes sleepiness come later, earlier, or gives no push.'), cases: LIGHTS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function txt(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  function awake(x, y) {
    return '<rect x="' + (x - 62) + '" y="' + (y - 40) + '" width="124" height="76" rx="16" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + x + '" cy="' + y + '" r="32" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (x - 32) + ',' + (y - 4) + ' Q' + (x - 34) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 34) + ',' + (y - 38) + ' ' + (x + 32) + ',' + (y - 4) + ' Q' + x + ',' + (y - 20) + ' ' + (x - 32) + ',' + (y - 4) + ' Z" fill="#292524"/>' +
      '<circle cx="' + (x - 11) + '" cy="' + (y + 2) + '" r="4" fill="' + INK + '"/><circle cx="' + (x + 11) + '" cy="' + (y + 2) + '" r="4" fill="' + INK + '"/>' + path('M' + (x - 8) + ',' + (y + 17) + ' H' + (x + 8), INK, 3) + '<rect x="' + (x - 70) + '" y="' + (y + 36) + '" width="140" height="58" rx="12" fill="#93c5fd" stroke="' + LINE + '" stroke-width="2.5"/>';
  }
  function tank(x, y, f) { var h = Math.round(92 * f); return '<rect x="' + (x - 28) + '" y="' + (y - 50) + '" width="56" height="100" rx="9" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="3"/><rect class="fill" x="' + (x - 24) + '" y="' + (y + 46 - h) + '" width="48" height="' + h + '" rx="5" fill="#f59e0b"/>'; }
  function dial(x, y, r, deg) {   // the brain clock: pink ring; one hand
    var a = deg * Math.PI / 180;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 12) + '" fill="#fbcfe8" stroke="#be185d" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + x + ',' + y + ' L' + (x + Math.sin(a) * r * 0.7).toFixed(1) + ',' + (y - Math.cos(a) * r * 0.7).toFixed(1), INK, 5, ' stroke-linecap="round"') + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>';
  }
  function sun(x, y, r) { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += (i ? ' ' : '') + 'M' + (x + Math.cos(a) * (r + 5)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 5)).toFixed(1) + ' L' + (x + Math.cos(a) * (r + 14)).toFixed(1) + ',' + (y + Math.sin(a) * (r + 14)).toFixed(1); } return path(s, '#d97706', 4) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fde047" stroke="#d97706" stroke-width="2"/>'; }
  /* Before the guess: a person awake in bed and a question mark. After it: what stands in the way. */
  function drawCause(c, open) {
    var s = awake(104, 74);
    if (!open) return s + txt(290, 118, '?', '?', 48, '#b45309');
    s += '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'short') s += tank(290, 74, 0.25) + '</g>' + txt(290, 158, 'bình chưa đầy', 'tank not full', 22);
    else if (c.cause === 'clock') s += dial(290, 74, 38, 90) + sun(364, 34, 11) + '</g>' + txt(290, 158, 'não báo ngày', 'still daytime', 22);
    else s += tank(326, 74, 0.9) + '<path d="M284,38 H368 V96 Q347,106 326,96 Q305,86 284,96 Z" fill="#a16207" stroke="#713f12" stroke-width="3"/><path d="M212,60 H262 Q260,100 246,104 H228 Q214,100 212,60 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="237" cy="60" rx="25" ry="7" fill="#78350f" stroke="' + LINE + '" stroke-width="2.5"/></g>' + txt(290, 158, 'bình đầy bị che', 'full but hidden', 22);
    return s;
  }
  var AT = { late: ['#b91c1c', 'muộn hơn', 'later'], early: ['#166534', 'sớm hơn', 'earlier'], none: ['#475569', 'giữ nguyên', 'no change'] };
  function drawLight(c, open) {
    var s = '';
    if (c.icon === 'sun') s += sun(92, 84, 26);
    else if (c.icon === 'lamp') s += path('M92,24 V50', LINE, 4) + '<path d="M60,84 Q62,50 92,50 Q122,50 124,84 Z" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/><path d="M78,84 Q92,108 106,84 Z" fill="#fde047" stroke="#d97706" stroke-width="2.5"/>' + path('M64,98 l-12,16 M92,112 V130 M120,98 l12,16', '#d97706', 5);
    else s += '<rect x="42" y="36" width="100" height="100" rx="12" fill="#1e293b"/><path d="M98,58 Q66,62 72,90 Q82,116 114,102 Q90,96 98,58 Z" fill="#fde68a"/>';
    s += dial(286, 78, 42, 0);
    if (!open) return s + txt(188, 98, '?', '?', 48, '#b45309');
    var o = AT[c.cause], d = c.cause === 'late' ? 'M262,150 H334 M320,138 L334,150 320,162' : c.cause === 'early' ? 'M334,150 H262 M276,138 L262,150 276,162' : 'M274,146 H322 M274,156 H322';
    return s + '<g class="found" data-cause="' + c.cause + '">' + path(d, o[0], 5) + '</g>' + txt(166, 172, o[1], o[2], 22, o[0]);
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'c' ? drawCause(c, open) : drawLight(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-sleep-w', '.b8sl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8sl .wk-seg{flex-wrap:wrap}.b8sl .wk-seg button{min-height:46px;min-width:48px}.b8sl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8sl'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, CAUSES: CAUSES, LIGHTS: LIGHTS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-sleep/night-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
