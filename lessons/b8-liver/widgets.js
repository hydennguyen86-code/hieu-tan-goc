/* Widget for b8-liver: (1) which job of the liver stands out in a story, (2) which way a hepatitis virus can travel in a story.
 * Every guess comes before its result; only the first guess of a case counts. People and stories are made up; dots are for the picture only, not measurements.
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
  /** The liver seen from the front, centre 0,0, about 140 wide. Its big lobe is on the viewer's left. */
  function liver(sick) { return shape('M-68,4 Q-70,-38 -30,-40 Q22,-44 70,-24 Q58,2 18,10 Q-6,16 -20,34 Q-34,46 -54,38 Q-66,28 -68,4 Z', sick || '#c2674a', '#7c2d12', 3) + path('M14,-37 Q8,-12 14,8', '#7c2d12', 2); }
  function sugar(x, y, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" rx="2" fill="#fde047" stroke="#a16207" stroke-width="2"/>'; }
  function toxin(x, y, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="M' + x + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 6) + ' H' + (x - 8) + ' Z" fill="#a855f7" stroke="#581c87" stroke-width="2"/>'; }
  function harmless(x, y, cls) { return dot(x, y, 5.5, '#bbf7d0', '#166534', cls); }
  /** Vessel in (left) and out (right) of a liver at 200,92. */
  function vessels() { return shape('M8,76 H150 V108 H8 Z', '#fee2e2', '#be123c', 2.5) + shape('M250,76 H392 V108 H250 Z', '#fee2e2', '#be123c', 2.5) + put(200, 92, 1.08, liver()); }
  function row(xs, f, cls) { return xs.map(function (x, i) { return f(x, 86 + 12 * (i % 2), cls); }).join(''); }
  function store(n) { var s = '', i; for (i = 0; i < n; i++) s += sugar(158 + 15 * (i % 5), 74 + 15 * Math.floor(i / 5), 'kept'); return s; }
  var FLOW = {
    keep: function () { return row([18, 34, 50, 66, 82, 98, 114], sugar, 'in') + store(10) + row([290, 330, 370], sugar, 'out'); },
    give: function () { return row([26, 74], sugar, 'in') + store(3) + row([270, 290, 310, 330, 350, 370], sugar, 'out'); },
    change: function () { return row([22, 46, 70, 94], toxin, 'in') + path('M176,92 H214 M204,82 L216,92 204,102', '#ffffff', 5) + row([280, 306, 332, 358], harmless, 'out'); }
  };
  function virus(x, y, k) { return put(x, y, k, path('M0,-20 V-31 M0,20 V31 M-20,0 H-31 M20,0 H31 M-14,-14 L-22,-22 M14,-14 L22,-22 M-14,14 L-22,22 M14,14 L22,22', '#9f1239', 4) + dot(0, 0, 19, '#fda4af', '#9f1239') + dot(-6, -5, 3.5, '#9f1239', '#9f1239') + dot(7, 5, 3.5, '#9f1239', '#9f1239')); }
  var ROUTE = {
    food: shape('M-46,0 H46 Q40,36 14,38 H-14 Q-40,36 -46,0 Z', '#e0f2fe') + path('M-26,-10 Q-30,-22 -22,-32 M0,-10 Q-4,-22 4,-32 M26,-10 Q22,-22 30,-32', '#16a34a', 6, ' stroke-linecap="round"'),
    blood: shape('M0,-40 Q32,2 28,16 A28,28 0 0 1 -28,16 Q-32,2 0,-40 Z', '#dc2626', '#7f1d1d', 3) + path('M-14,14 Q-12,26 0,29', '#fecaca', 4),
    none: dot(-26, -22, 14, '#f5d0b0') + dot(26, -22, 14, '#e8b98d') + shape('M-46,36 Q-46,-4 -26,-4 Q-8,-4 -6,36 Z', '#bfdbfe') + shape('M6,36 Q8,-4 26,-4 Q46,-4 46,36 Z', '#bbf7d0') + path('M-34,12 Q0,26 34,12', '#f5d0b0', 7, ' stroke-linecap="round"')
  };

  /* ---------- cases ---------- */
  var JOBS = { keep: q('Cất glucose', 'Stores glucose'), give: q('Trả glucose ra máu', 'Returns glucose to the blood'), change: q('Biến đổi chất độc', 'Changes harmful substances') };
  var WAYS = { food: q('Qua đồ ăn, nước uống', 'By food or water'), blood: q('Qua máu', 'By blood'), none: q('Không lây viêm gan', 'It does not spread this way') };
  function mk(names) { return function (id, keys, answer, ask, why) { return { id: id, keys: keys, cause: keys[answer], opts: keys.map(function (k) { return names[k]; }), answer: answer, ask: ask, why: why }; }; }
  var job = mk(JOBS), way = mk(WAYS);
  var WORK = [
    job('w1', ['keep', 'give', 'change'], 0, q('Lan vừa ăn xong tô phở và chén chè. Máu từ ruột tới gan đang rất nhiều đường.', 'Lan has just had noodle soup and a sweet dessert. Blood coming from the gut is full of sugar.'), q('Gan giữ bớt đường lại, nên máu ra khỏi gan không quá ngọt.', 'The liver holds some sugar back, so the blood leaving it is not too sugary.')),
    job('w2', ['change', 'keep', 'give'], 2, q('Bốn giờ sáng, Minh ngủ say. Từ bữa tối tới giờ Minh chưa ăn gì, mà não vẫn cần đường.', 'It is four in the morning and Minh is fast asleep. Minh has not eaten since dinner, yet the brain still needs sugar.'), q('Ruột chẳng còn gì đưa vào. Gan mở kho nuôi não.', 'Nothing more comes from the gut. The liver opens its store to feed the brain.')),
    job('w3', ['give', 'keep', 'change'], 2, q('Bà uống một viên thuốc bác sĩ kê. Thuốc ngấm qua ruột, vào máu rồi tới gan.', 'Grandma takes a pill the doctor prescribed. It passes through the gut into the blood and reaches the liver.'), q('Gan đổi thuốc thành dạng khác để cơ thể thải dần ra.', 'The liver turns the medicine into other forms that the body can get rid of.')),
    job('w4', ['keep', 'change', 'give'], 1, q('Cơ thể dùng protein thì sinh ra ammonia, một chất độc. Máu đưa ammonia tới gan.', 'When the body uses protein, it makes ammonia, which is poisonous. The blood brings ammonia to the liver.'), q('Gan đổi ammonia thành urea, ít độc hơn nhiều. Thận thải urea ra.', 'The liver turns ammonia into urea, which is far less poisonous. The kidneys remove the urea.')),
    job('w5', ['change', 'give', 'keep'], 1, q('Hà đạp xe đường dài, đã mấy tiếng chưa ăn. Cơ lấy đường trong máu rất nhanh.', 'Ha is on a long bike ride and has not eaten for hours. The muscles are taking sugar from the blood fast.'), q('Gan đưa thêm đường ra để máu không bị thiếu.', 'The liver sends out more sugar so the blood does not run short.')),
    job('w6', ['keep', 'give', 'change'], 0, q('Tiệc sinh nhật vừa xong, Khoa ăn bánh kem và xôi. Đường từ ruột vào máu dồn dập.', 'A birthday party has just ended. Khoa had cake and sticky rice, and sugar is rushing from the gut into the blood.'), q('Lúc no là lúc gan đầy kho, để dành cho khi đói.', 'A full stomach is when the liver fills its store for hungry hours.'))
  ];
  var TRIPS = [
    way('g1', ['blood', 'food', 'none'], 1, q('Quán rửa rau sống bằng nước bẩn có virus. Khách ăn luôn đĩa rau ấy.', 'A food stall washes salad leaves in dirty water that carries a virus. A customer eats them raw.'), q('Virus viêm gan A và E hay đi đường này.', 'Hepatitis A and E viruses often travel this way.')),
    way('g2', ['blood', 'none', 'food'], 0, q('Một tiệm xỏ lỗ tai dùng lại kim, chưa khử trùng. Người khách trước mắc viêm gan B.', 'An ear-piercing shop reuses a needle without sterilising it. The customer before had hepatitis B.'), q('Kim còn dính chút máu, mắt thường khó thấy.', 'A trace of blood stays on the needle, hard to see with the naked eye.')),
    way('g3', ['none', 'blood', 'food'], 0, q('Mai mắc viêm gan B. Mai và Vy ôm nhau mừng thắng trận, tay chân không có vết thương nào.', 'Mai has hepatitis B. Mai and Vy hug after winning a match. Neither has any wound.'), q('Ôm nhau thì máu không đi từ người này sang người kia.', 'A hug does not carry blood from one person to the other.')),
    way('g4', ['blood', 'none', 'food'], 2, q('Người nấu bếp mắc viêm gan A, đi vệ sinh xong không rửa tay rồi trộn nộm.', 'A cook with hepatitis A does not wash hands after using the toilet, then mixes a salad.'), q('Virus theo tay bẩn vào món ăn. Rửa tay bằng xà phòng chặn được đường này.', 'The virus goes from dirty hands into the food. Washing with soap blocks this way.')),
    way('g5', ['food', 'blood', 'none'], 2, q('Nam mắc viêm gan B, ngồi ăn chung mâm cơm với cả nhà.', 'Nam has hepatitis B and shares a family meal at the same table.'), q('Viêm gan B không theo cơm canh mà lây. Cả nhà cứ ăn cùng Nam.', 'Hepatitis B does not travel in rice or soup. The family can go on eating with Nam.')),
    way('g6', ['none', 'blood', 'food'], 1, q('Một người mẹ mắc viêm gan B sinh em bé. Em bé chưa kịp tiêm gì.', 'A mother with hepatitis B gives birth. The baby has not had any injection yet.'), q('Lúc sinh, bé chạm vào máu của mẹ. Vì vậy bé cần được tiêm thật sớm.', 'During birth the baby touches the mother’s blood. That is why the baby needs an injection very soon.'))
  ];
  var GAMES = [
    { id: 'work', task: 'b8lv-t1', name: q('Gan đang làm gì?', 'What is the liver doing?'), rule: q('Bên trái là mạch đưa máu từ ruột tới gan, bên phải là mạch đưa máu ra. Con đoán việc nào của gan nổi bật nhất trong chuyện.', 'On the left, a vessel brings blood from the gut to the liver. On the right, blood leaves. Guess which job stands out most in the story.'), cases: WORK },
    { id: 'trips', task: 'b8lv-t2', name: q('Virus đi đường nào?', 'Which way does the virus go?'), rule: q('Viêm gan do virus có nhiều loại. Con đoán xem trong chuyện này, virus có thể sang người khác bằng đường nào.', 'There are several kinds of viral hepatitis. Guess which way the virus could reach another person in this story.'), cases: TRIPS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  function drawWork(c, open) {
    var s = vessels() + KL.svg.t(78, 168, 'vào gan', 'in', { size: 22, weight: 700, fill: LINE }) + KL.svg.t(312, 168, 'ra khỏi gan', 'out', { size: 22, weight: 700, fill: LINE });
    return open ? s + '<g class="found" data-cause="' + c.cause + '">' + FLOW[c.cause]() + '</g>' : s + big(74, 58, '?') + big(320, 58, '?');
  }
  function drawTrip(c, open) {
    var s = virus(62, 102, 1.15) + put(318, 102, 0.98, liver());
    if (!open) return s + big(172, 118, '?');
    return s + path('M106,102 H122', LINE, 5) + '<g class="found" data-cause="' + c.cause + '">' + put(172, 102, 0.92, ROUTE[c.cause]) + '</g>' + (c.cause === 'none' ? path('M222,86 L246,118 M246,86 L222,118', '#dc2626', 7) : path('M222,102 H242 M234,92 L246,102 234,112', LINE, 5));
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'w' ? drawWork(c, open) : drawTrip(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-liver-w', '.b8lv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8lv .wk-seg{flex-wrap:wrap}.b8lv .wk-seg button{min-height:46px;min-width:48px}.b8lv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8lv'), redraw = [];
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

  mount.model = { marks: marks, JOBS: JOBS, WAYS: WAYS, WORK: WORK, TRIPS: TRIPS, GAMES: GAMES, NEED: NEED, draw: { liver: liver, sugar: sugar, toxin: toxin, harmless: harmless, vessels: vessels, FLOW: FLOW, virus: virus, ROUTE: ROUTE } };
  KL.registerWidget('b8-liver/liver-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
