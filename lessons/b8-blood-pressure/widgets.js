/* Widget for b8-blood-pressure: (1) does blood pass under a cuff, given the two blood pressure numbers, (2) spot the mistake in a check.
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

  var FLOW = { none: q('Không giọt nào qua', 'No blood gets through'), burst: q('Qua từng đợt', 'It passes in bursts'), free: q('Chảy suốt', 'It flows all the time') };
  /* top and low: the two blood pressure numbers; cuff: pressure of the cuff, all in mmHg */
  var CUFF = [
    { id: 'k1', top: 122, low: 74, cuff: 150, opts: ['none', 'burst', 'free'], answer: 0, why: q('Lúc mạnh nhất máu mới ép 122, vẫn thua băng quấn. Động mạch bị ép kín.', 'Even at its peak the blood presses with 122, less than the cuff. The artery is squeezed shut.') },
    { id: 'k2', top: 122, low: 74, cuff: 95, opts: ['none', 'free', 'burst'], answer: 2, why: q('Khi tim co, máu ép 122 nên thắng. Khi tim nghỉ, máu ép 74 nên thua. Vì vậy máu qua từng đợt.', 'When the heart squeezes, 122 wins. When it rests, 74 loses. So blood passes in bursts.') },
    { id: 'k3', top: 122, low: 74, cuff: 60, opts: ['burst', 'none', 'free'], answer: 2, why: q('Ngay cả lúc yếu nhất, 74 vẫn hơn 60. Máu không bị chặn lúc nào.', 'Even at its weakest, 74 beats 60. The blood is never stopped.') },
    { id: 'k4', top: 164, low: 98, cuff: 150, opts: ['none', 'burst', 'free'], answer: 1, why: q('Vẫn băng quấn 150, nhưng máu người này lên tới 164 nên lọt qua được ở mỗi nhịp.', 'The cuff is 150 again, but this person’s blood reaches 164, so it gets through at every beat.') },
    { id: 'k5', top: 164, low: 98, cuff: 85, opts: ['burst', 'free', 'none'], answer: 1, why: q('Lúc tim nghỉ, máu vẫn ép 98, hơn 85. Máu chảy suốt.', 'Even at rest the blood presses with 98, more than 85. It flows all the time.') },
    { id: 'k6', top: 106, low: 66, cuff: 115, opts: ['none', 'free', 'burst'], answer: 0, why: q('Máu lên cao nhất là 106, chưa tới 115. Băng quấn thắng cả lúc tim co.', 'The blood peaks at 106, short of 115. The cuff wins even when the heart squeezes.') }
  ];
  CUFF.forEach(function (c) { c.ask = q('Huyết áp người này là ' + c.top + '/' + c.low + '. Băng quấn đang ép ' + c.cuff + ' mmHg. Máu qua chỗ bị ép thế nào?', 'This person’s blood pressure is ' + c.top + '/' + c.low + '. The cuff presses with ' + c.cuff + ' mmHg. How does blood pass the squeezed spot?'); });
  var ASK = q('Người trong hình đang đo huyết áp. Điều gì làm số đo kém tin nhất?', 'The person in the picture is having a blood pressure check. What makes the reading least reliable?');
  /* look: how the person is drawn; spot: the ring that marks the mistake after the guess */
  var SCENES = [
    { id: 's1', look: { glasses: true, talk: true }, spot: [160, 21, 33], opts: [q('Đeo kính', 'Wearing glasses'), q('Đang nói chuyện', 'Talking'), q('Đặt tay trên bàn', 'Arm on the table')], answer: 1, why: q('Nói chuyện làm huyết áp nhích lên. Ngồi im tới khi máy đo xong.', 'Talking nudges blood pressure up. Stay silent until the machine has finished.') },
    { id: 's2', look: { legs: 'cross', shirt: '#fca5a5' }, spot: [146, 132, 30], opts: [q('Vắt chân', 'Crossing the legs'), q('Mặc áo đỏ', 'Wearing a red shirt'), q('Tựa lưng vào ghế', 'Leaning on the chair back')], answer: 0, why: q('Vắt chân làm số đo cao lên. Hai chân nên đặt phẳng trên sàn.', 'Crossed legs raise the reading. Both feet should be flat on the floor.') },
    { id: 's3', look: { sleeve: true, cap: true }, spot: [96, 83, 27], opts: [q('Quấn ngoài tay áo dày', 'Cuff over a thick sleeve'), q('Đội mũ', 'Wearing a cap'), q('Hai chân chạm sàn', 'Feet flat on the floor')], answer: 0, why: q('Lớp vải dày chen giữa băng quấn và cánh tay. Băng phải quấn sát da.', 'Thick cloth sits between the cuff and the arm. The cuff goes on bare skin.') },
    { id: 's4', look: { stool: true, watch: true }, spot: [54, 98, 26], opts: [q('Đeo đồng hồ', 'Wearing a watch'), q('Đặt máy trên bàn', 'Machine on the table'), q('Lưng không có chỗ tựa', 'No support for the back')], answer: 2, why: q('Không có chỗ tựa, cơ lưng phải gồng. Người đo cần được thả lỏng.', 'With no support, the back muscles stay tense. The person needs to be relaxed.') },
    { id: 's5', look: { cup: true, socks: true, shirt: '#c4b5fd' }, spot: [160, 88, 25], opts: [q('Đi tất hồng', 'Wearing pink socks'), q('Ngồi ghế gỗ', 'Sitting on a wooden chair'), q('Vừa uống cà phê', 'Coffee just now')], answer: 2, why: q('Cà phê có thể làm huyết áp tăng một lúc. Uống xong phải chờ ít nhất 30 phút.', 'Coffee can raise blood pressure for a while. Wait at least 30 minutes after it.') },
    { id: 's6', look: { low: true, shirt: '#fde68a' }, spot: [129, 93, 25], opts: [q('Để tóc ngắn', 'Short hair'), q('Băng quấn dưới khuỷu tay', 'Cuff below the elbow'), q('Ngậm miệng', 'Mouth closed')], answer: 1, why: q('Máy này đo ở bắp tay, phía trên khuỷu. Quấn sai chỗ thì máy dò sai nhịp máu.', 'This machine measures on the upper arm, above the elbow. In the wrong place it misreads the beats.') }
  ];
  SCENES.forEach(function (c) { c.ask = ASK; });
  function optOf(c, i) { return typeof c.opts[i] === 'string' ? FLOW[c.opts[i]] : c.opts[i]; }
  var GAMES = [
    { id: 'cuff', task: 'b8bp-t1', name: q('Băng quấn ép tay', 'The cuff squeezes'), rule: q('Số trước là áp suất máu lúc tim co, số sau là lúc tim nghỉ. Máu chỉ qua được khi ép mạnh hơn băng quấn. Đường đỏ là áp suất máu lên xuống theo nhịp.', 'The first number is the blood pressure when the heart squeezes, the second when it rests. Blood passes only when it presses harder than the cuff. The red line is the pressure going up and down.'), cases: CUFF },
    { id: 'mistake', task: 'b8bp-t2', name: q('Soi lỗi khi đo', 'Spot the mistake'), rule: q('Muốn số đo đáng tin, người đo phải được thả lỏng, ngồi yên, và băng quấn phải ở đúng chỗ.', 'For a reading you can trust, the person must be relaxed and still, and the cuff must be in the right place.'), cases: SCENES }
  ];
  var NEED = 4;

  var INK = '#0f172a', LINE = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8', BLOOD = '#ef4444';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  /* A person on a chair, seen from the side, about 240 x 190. o: hang (arm down), legs 'cross', talk, sleeve, stool (no back), low (cuff below the elbow),
   * glasses, cap, socks, watch, cup, shirt, spot: [x, y, r] ring drawn on the point that matters. */
  function sitter(o) {
    var skin = '#fdba74', shirt = o.shirt || '#5eead4', s = '';
    function limb(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="' + (w + 4) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
    s += path((o.stool ? 'M52,138' : 'M50,62 V138') + ' H108 M56,138 V184 M104,138 V184', '#92400e', 7);
    s += limb('M80,124 H130 V172', '#64748b', 15) + limb('M130,177 H145', o.socks ? '#f472b6' : INK, 8);
    if (o.legs === 'cross') s += limb('M80,122 L136,112 L158,146', '#94a3b8', 15) + limb('M159,152 L172,146', INK, 8);
    s += limb('M80,76 V118', shirt, 30);
    s += '<circle cx="82" cy="34" r="19" fill="' + skin + '" stroke="' + LINE + '" stroke-width="2.5"/>' + (o.cap ? '<path d="M62,30 Q64,10 84,11 Q100,13 102,27 H116 V32 H62 Z" fill="#facc15" stroke="' + LINE + '" stroke-width="2.5"/>' : '<path d="M63,38 Q58,12 82,12 Q98,13 100,26 Q82,24 74,30 Q72,40 66,46 Z" fill="' + INK + '"/>');
    s += '<circle cx="93" cy="34" r="2.5" fill="' + INK + '"/>' + (o.glasses ? '<circle cx="93" cy="34" r="7" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + path('M86,34 H70', INK, 2.5) : '');
    s += o.talk ? '<ellipse cx="96" cy="45" rx="4" ry="5" fill="#7f1d1d"/>' + '<path d="M126,18 Q126,4 146,4 H176 Q194,4 194,20 Q194,36 176,36 H140 L122,44 L130,32 Q126,28 126,18 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M140,16 H180 M140,25 H168', LINE, 3) : path('M91,46 H99', INK, 2.5);
    if (!o.noTable) {
      s += path('M138,104 H244 M232,104 V184', '#92400e', 7);
      s += '<rect x="188" y="64" width="46" height="36" rx="5" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="2.5"/><rect x="195" y="70" width="32" height="16" fill="#bbf7d0" stroke="' + LINE + '" stroke-width="1.5"/>';
      if (o.cup) s += '<path d="M148,78 H172 L169,100 H151 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M172,83 Q182,84 171,93', LINE, 2.5) + path('M151,83 H169', '#78350f', 5);
    }
    var sl = o.sleeve ? '#a16207' : shirt;
    if (o.hang) {
      s += path('M72,96 Q150,132 188,88', LINE, 2.5) + limb('M80,74 L78,112 L84,146', skin, 11) + limb('M80,73 V77', shirt, 15) + '<path class="cuff" d="M79,88 L78,106" fill="none" stroke="' + BLUE + '" stroke-width="20"/>';
    } else {
      s += limb('M82,72 L108,93 L' + (o.cup ? 142 : 164) + ',92', skin, 11) + (o.sleeve ? limb('M82,72 L108,93 L146,92', sl, 17) : limb('M82,72 L85,74', shirt, 15));
      s += o.low ? '<path class="cuff" d="M120,93 H138" fill="none" stroke="' + BLUE + '" stroke-width="20"/>' + path('M132,84 Q160,60 188,82', LINE, 2.5) : '<path class="cuff" d="M89,78 L101,87" fill="none" stroke="' + BLUE + '" stroke-width="' + (o.sleeve ? 25 : 20) + '"/>' + path('M104,82 Q150,50 188,82', LINE, 2.5);
      if (o.watch) s += path('M150,85 V99', INK, 5);
    }
    if (o.spot) s += '<circle class="spot" cx="' + o.spot[0] + '" cy="' + o.spot[1] + '" r="' + o.spot[2] + '" fill="none" stroke="' + RED + '" stroke-width="4"/>';
    return s;
  }
  /** What gets through a cuff that presses with c.cuff. */
  function flow(c) { return c.cuff > c.top ? 'none' : c.cuff > c.low ? 'burst' : 'free'; }
  function yOf(p) { return +(188 - (p - 40) * 1.2).toFixed(1); }   // 40 to 180 mmHg
  function drawCuff(c, open) {
    var hi = yOf(c.top), lo = yOf(c.low), d = 'M18,' + lo, i, x, f = flow(c), half = { none: 1, burst: 11, free: 19 }[f], s = '';
    for (i = 0; i < 3; i++) { x = 18 + 56 * i; d += ' L' + (x + 14) + ',' + hi + ' Q' + (x + 26) + ',' + ((hi + lo) / 2).toFixed(1) + ' ' + (x + 56) + ',' + lo; }
    s += '<rect x="12" y="14" width="180" height="178" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><path class="wave" d="' + d + '" fill="none" stroke="' + BLOOD + '" stroke-width="4" stroke-linejoin="round"/>';
    s += path('M208,102 H394', '#fdba74', 118) + '<rect x="208" y="83" width="64" height="38" fill="' + BLOOD + '"/>';
    if (!open) return s + '<rect x="334" y="83" width="60" height="38" fill="#cbd5e1"/>' + path('M334,83 H394 M334,121 H394 M208,83 H272 M208,121 H272', RED, 3) + '<rect class="closed" x="270" y="30" width="66" height="144" rx="10" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<path class="line" d="M12,' + yOf(c.cuff) + ' H192" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="9 5"/>';
    s += '<rect x="334" y="83" width="60" height="38" fill="' + (f === 'free' ? BLOOD : '#ffffff') + '"/>';
    if (f !== 'none') s += '<rect x="270" y="' + (102 - half) + '" width="66" height="' + 2 * half + '" fill="' + BLOOD + '"/>';
    if (f === 'burst') s += '<rect x="342" y="85" width="13" height="34" rx="6" fill="' + BLOOD + '"/><rect x="370" y="85" width="13" height="34" rx="6" fill="' + BLOOD + '"/>';
    s += path('M334,83 H394 M334,121 H394 M208,83 H272 M208,121 H272', RED, 3);
    return s + '<rect class="top" x="270" y="30" width="66" height="' + (72 - half) + '" rx="6" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/><rect class="bottom" x="270" y="' + (102 + half) + '" width="66" height="' + (72 - half) + '" rx="6" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>';
  }
  function drawScene(c, open) {
    var o = {}, k;
    for (k in c.look) o[k] = c.look[k];
    if (open) o.spot = c.spot;
    return '<g transform="translate(70 16)">' + sitter(o) + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="206" rx="16" fill="#f8fafc"/>' + (c.look ? drawScene(c, open) : drawCuff(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-blood-pressure-w', '.b8bp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bp .wk-seg{flex-wrap:wrap}.b8bp .wk-seg button{min-height:46px;min-width:48px}.b8bp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bp'), redraw = [];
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
    var pic = KL.svg.create(400, 206, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: optOf(now(), i) };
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

  mount.model = { marks: marks, FLOW: FLOW, CUFF: CUFF, SCENES: SCENES, GAMES: GAMES, NEED: NEED, flow: flow };
  KL.registerWidget('b8-blood-pressure/cuff-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
