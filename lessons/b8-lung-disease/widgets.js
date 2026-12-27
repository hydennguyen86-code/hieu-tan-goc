/* Widget for b8-lung-disease: (1) which part of the lung is in trouble, from what a doctor has found, (2) what to do now: rest and watch, see a doctor, or call 115.
 * Every guess comes before its result; only the first guess of a case counts. Drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (tuần|ngày)/g, '$1\u00a0$2'), en: en.replace(/(\d) (weeks|days)/g, '$1\u00a0$2') }; }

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
    tube: q('Ống hẹp lại', 'Narrow tubes'), sac: q('Phế nang ứ dịch', 'Fluid in the sacs'), harm: q('Mô phổi bị hỏng', 'Damaged tissue'),
    home: q('Nghỉ, theo dõi', 'Rest and watch'), clinic: q('Đi khám', 'See a doctor'), call: q('Gọi 115', 'Call 115')
  };
  /* Game 1 starts from what a doctor has already found, so the child never names an illness from a cough. */
  var PLACES = [
    { id: 'p1', cause: 'tube', opts: ['tube', 'harm', 'sac'], answer: 0, ask: q('Bác sĩ khám cho Hải: không có mầm bệnh, phế nang thông. Nhưng cơ quanh ống dẫn khí đang siết chặt. Khí bị cản ở đâu?', 'The doctor examines Hai: no germs and clear air sacs, but the muscle around the airways is squeezing hard. Where is the trouble?'), why: q('Cơ siết thì lối đi của khí nhỏ lại. Đó là chuyện xảy ra trong cơn hen.', 'Tight muscle makes the way for air smaller. That is what happens in an asthma attack.') },
    { id: 'p2', cause: 'sac', opts: ['tube', 'harm', 'sac'], answer: 2, ask: q('Sau cúm, bé Na sốt cao. Bác sĩ nghe phổi thấy tiếng lép bép. Trên phim, một vùng trắng mờ vì chỗ chứa khí nay đầy mủ. Khí bị cản ở đâu?', 'After the flu, little Na has a high fever. The doctor hears crackles in the lungs. The X-ray shows a cloudy patch where the space for air is now full of pus. Where is the trouble?'), why: q('Mủ và dịch chiếm chỗ của khí. Bác sĩ kết luận bé bị viêm phổi.', 'Pus and fluid take the place of air. The doctor finds that it is pneumonia.') },
    { id: 'p3', cause: 'harm', opts: ['sac', 'tube', 'harm'], answer: 2, ask: q('Chú Toàn ho dai và sụt cân mà không đi khám. Nay thử đờm thấy vi khuẩn lao. Chúng đã sống trong phổi chú khá lâu. Khí bị cản ở đâu?', 'Mr Toan had a long cough and lost weight but saw no doctor. Now a phlegm test finds TB bacteria. They have lived in his lungs for quite a while. Where is the trouble?'), why: q('Vi khuẩn lao ở lâu làm hỏng mô phổi. Chữa sớm thì tránh được.', 'TB bacteria that stay long damage lung tissue. Early treatment prevents this.') },
    { id: 'p4', cause: 'tube', opts: ['sac', 'tube', 'harm'], answer: 1, ask: q('Gặp phòng nhiều khói, ngực Mai thắt lại, thở ra khò khè. Bác sĩ thấy lớp lót trong đường thở sưng dày lên. Khí bị cản ở đâu?', 'In a smoky room Mai’s chest goes tight and she wheezes. The doctor finds that the lining of her airway has swollen. Where is the trouble?'), why: q('Lớp lót sưng dày làm lòng ống nhỏ lại. Khói là thứ hay gây ra cơn hen.', 'A swollen lining leaves less room inside the tube. Smoke is a common trigger of asthma.') },
    { id: 'p5', cause: 'harm', opts: ['tube', 'harm', 'sac'], answer: 1, ask: q('Bà Sáu chữa lao xong, vi khuẩn đã hết. Phim vẫn còn một vùng phổi không lành lại như cũ. Khí bị cản ở đâu?', 'Mrs Sau has finished TB treatment and the bacteria are gone. The X-ray still shows an area that did not heal fully. Where is the trouble?'), why: q('Bà đã khỏi lao, nhưng chữa muộn nên để lại chỗ hỏng.', 'She is cured of TB, but treatment came late and left some damage.') },
    { id: 'p6', cause: 'sac', opts: ['sac', 'harm', 'tube'], answer: 0, ask: q('Khí xuống tới tận cuối ống, ống vẫn rộng. Nhưng oxygen vướng một lớp dịch dày nên khó sang máu. Khí bị cản ở đâu?', 'Air reaches the very end of the tubes and they are wide. But oxygen meets a thick layer of fluid and struggles to reach the blood. Where is the trouble?'), why: q('Dịch nằm trong phế nang, đúng nơi oxygen phải đi qua.', 'The fluid is in the air sacs, just where oxygen has to cross.') }
  ];
  var ACTS = [
    { id: 's1', cause: 'clinic', opts: ['call', 'clinic', 'home'], answer: 1, ask: q('Cô Hạnh ho đã 18 ngày. Cô vẫn đi làm, thở bình thường. Lúc này làm gì?', 'Ms Hanh has been coughing for 18 days. She still goes to work and breathes normally. What now?'), why: q('Ho đã quá 2 tuần. Vẫn đi làm được cũng nên để bác sĩ tìm nguyên nhân.', 'That is more than 2 weeks. Even if she can work, a doctor should look for the cause.') },
    { id: 's2', cause: 'call', opts: ['clinic', 'call', 'home'], answer: 1, ask: q('Em bé thở rất gấp. Mỗi lần hít vào, da dưới xương sườn lõm sâu xuống. Lúc này làm gì?', 'A baby is breathing very fast. With each breath in, the skin under the ribs sinks deeply. What now?'), why: q('Da lõm sâu là dấu hiệu em đang phải gắng sức mới thở được.', 'Skin sinking in shows that the baby is struggling to breathe.') },
    { id: 's3', cause: 'home', opts: ['home', 'call', 'clinic'], answer: 0, ask: q('Bình sổ mũi, ho nhẹ từ hôm kia. Bình vẫn ăn, chơi và ngủ ngon, không sốt. Lúc này làm gì?', 'Binh has had a runny nose and a light cough since the day before yesterday. He eats, plays and sleeps well, with no fever. What now?'), why: q('Kể với bố mẹ, nghỉ ngơi và để ý. Nặng lên hay ho quá 2 tuần thì đi khám.', 'Tell your parents, rest and keep watch. If it gets worse or lasts over 2 weeks, see a doctor.') },
    { id: 's4', cause: 'clinic', opts: ['clinic', 'home', 'call'], answer: 0, ask: q('Chị Lan khạc ra đờm lẫn vài vệt máu. Chị vẫn thở đều, nói chuyện bình thường. Lúc này làm gì?', 'Lan coughs up phlegm with a few streaks of blood. She breathes evenly and talks as usual. What now?'), why: q('Có máu thì đi ngay trong ngày. Ra nhiều máu hay khó thở thì gọi 115.', 'With blood, go the same day. If there is a lot, or breathing gets hard, call 115.') },
    { id: 's5', cause: 'call', opts: ['home', 'clinic', 'call'], answer: 2, ask: q('Bà đang bị viêm phổi. Chiều nay bà bỗng lú lẫn, thở dốc, gọi mãi mới đáp. Lúc này làm gì?', 'Grandma has pneumonia. This afternoon she is suddenly confused, short of breath and slow to answer. What now?'), why: q('Bỗng lú lẫn và khó thở là cấp cứu, không chờ tới hẹn khám.', 'Sudden confusion with hard breathing is an emergency. Do not wait for an appointment.') },
    { id: 's6', cause: 'home', opts: ['call', 'clinic', 'home'], answer: 2, ask: q('Nam cảm đã 6 ngày. Còn ho lác đác, mỗi ngày một bớt, chơi vẫn khoẻ. Lúc này làm gì?', 'Nam has had a cold for 6 days. He still coughs now and then, less each day, and plays happily. What now?'), why: q('Ho đang bớt dần. Nam cứ theo dõi thêm, chưa cần thuốc gì đặc biệt.', 'The cough is fading. Nam can keep watching it and needs no special medicine yet.') }
  ];
  var GAMES = [
    { id: 'places', task: 'b8ld-t1', name: q('Khí bị cản ở đâu?', 'Where is the trouble?'), rule: q('Bác sĩ đã khám xong và kể lại cho con. Con tìm xem chỗ nào trong phổi đang gặp rắc rối.', 'The doctor has finished the check-up and tells you what was found. Work out which part of the lung is in trouble.'), cases: PLACES },
    { id: 'acts', task: 'b8ld-t2', name: q('Lúc này làm gì?', 'What now?'), rule: q('Con để ý ba điều: ho bao lâu, có máu hay sốt cao không, thở có quá khó không. Lần nào con cũng báo người lớn.', 'Look at three things: how long the cough has lasted, any blood or high fever, and how hard breathing is. Tell an adult every time.'), cases: ACTS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  /* The piece of lung of lesson.js, in a 190 x 190 box. st: null before the guess. */
  var SACS = [[57, 118, 31], [133, 118, 31], [95, 136, 33]];
  function lung(st) {
    var half = st === 'tube' ? 5 : 15, s = '', i;
    SACS.forEach(function (c) { s += dot(c[0], c[1], c[2], '#e0f2fe', LINE); });
    s += '<path d="M69,6 V104 H121 V6 Z" fill="' + (st === 'tube' ? '#fca5a5' : '#fbcfe8') + '" stroke="' + LINE + '" stroke-width="2.5"/>';
    SACS.forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (c[2] - 1.5) + '" fill="#e0f2fe"/>'; });
    s += '<path d="M' + (95 - half) + ',6 H' + (95 + half) + ' V112 H' + (95 - half) + ' Z" fill="#e0f2fe"/>';
    for (i = 0; i < 3; i++) s += path('M69,' + (22 + 24 * i) + ' H' + (95 - half) + ' M' + (95 + half) + ',' + (22 + 24 * i) + ' H121', '#be123c', st === 'tube' ? 9 : 4);
    if (st === 'tube') s += '<path class="found" data-cause="tube" d="M20,50 H56 M44,38 L58,50 44,62 M170,50 H134 M146,38 L132,50 146,62" fill="none" stroke="#b91c1c" stroke-width="6"/>';
    if (st === 'sac') s += '<g class="found" data-cause="sac">' + SACS.map(function (c) { var d = Math.sqrt(c[2] * c[2] - (106 - c[1]) * (106 - c[1])); return '<path d="M' + (c[0] - d).toFixed(1) + ',106 A' + c[2] + ',' + c[2] + ' 0 1 0 ' + (c[0] + d).toFixed(1) + ',106 Z" fill="#facc15"/>'; }).join('') + '</g>';
    if (st === 'harm') s += '<path class="found" data-cause="harm" d="M28,108 L42,96 50,104 64,92 74,106 88,112 80,126 86,142 68,146 56,152 44,140 30,136 36,122 Z" fill="#a8a29e" stroke="#44403c" stroke-width="3"/>' + path('M44,112 l10,8 -6,10 12,8 M66,104 l-4,12 10,8', '#44403c', 3);
    return s + path('M8,130 Q12,182 95,182', '#7c3aed', 9) + path('M95,182 Q178,182 182,130', st === 'sac' || st === 'tube' ? '#a21caf' : '#dc2626', 9);
  }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  function drawPlace(c, open) { return '<g transform="translate(105 6)">' + (open ? lung(c.cause) : lung(null) + '<rect x="-2" y="0" width="194" height="192" rx="14" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5" stroke-dasharray="6 5"/>') + '</g>' + (open ? '' : ask(200, 110)); }
  /* Three doors: a home, a clinic, a phone with 115. Before the guess: a coughing child and a question mark. */
  function drawAct(c, open) {
    if (!open) return '<circle cx="150" cy="104" r="48" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="3"/><path d="M104,92 Q102,42 150,42 Q198,42 196,92 Q150,66 104,92 Z" fill="#292524"/>' + dot(133, 102, 4, INK, INK) + dot(167, 102, 4, INK, INK) + '<ellipse cx="150" cy="128" rx="9" ry="8" fill="#7f1d1d"/>' + path('M208,116 l18,-10 M210,128 h22 M208,140 l18,10', '#0369a1', 4) + ask(282, 118);
    if (c.cause === 'home') return '<g class="found" data-cause="home"><path d="M118,100 L200,34 282,100 Z" fill="#fb923c" stroke="' + LINE + '" stroke-width="3"/><path d="M136,100 H264 V176 H136 Z" fill="#fef3c7" stroke="' + LINE + '" stroke-width="3"/><path d="M156,152 V128 H176 V140 H244 V160 H156 Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="3"/></g>';
    if (c.cause === 'clinic') return '<g class="found" data-cause="clinic"><path d="M110,56 H290 V176 H110 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/><path d="M182,136 H218 V176 H182 Z" fill="#bae6fd" stroke="' + LINE + '" stroke-width="3"/>' + path('M200,70 V120 M175,95 H225', '#1d4ed8', 15) + '</g>';
    return '<g class="found" data-cause="call"><rect x="152" y="20" width="96" height="164" rx="14" fill="#ffffff" stroke="#b91c1c" stroke-width="6"/>' + path('M134,58 q-14,40 0,80 M266,58 q14,40 0,80', '#b91c1c', 5) + '</g>' + KL.svg.t(200, 114, '115', '115', { size: 38, weight: 800, fill: '#b91c1c' });
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'p' ? drawPlace(c, open) : drawAct(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-lung-disease-w', '.b8ld .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ld .wk-seg{flex-wrap:wrap}.b8ld .wk-seg button{min-height:46px;min-width:48px}.b8ld .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ld'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, PLACES: PLACES, ACTS: ACTS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-lung-disease/lung-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
