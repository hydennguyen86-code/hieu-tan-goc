/* Widget for b8-gut-care: (1) which part of the gut is in trouble, from what a doctor has found, (2) what to do now: watch at home, book a doctor, or emergency.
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
    gullet: q('Thực quản', 'Gullet'), stomach: q('Dạ dày', 'Stomach'), colon: q('Ruột già', 'Large bowel'),
    home: q('Theo dõi ở nhà', 'Watch at home'), clinic: q('Hẹn đi khám', 'Book a doctor'), call: q('Cấp cứu ngay', 'Emergency now')
  };
  /* Game 1 starts from what a doctor has already found, so the child never names an illness from a tummy ache. */
  var PLACES = [
    { id: 'p1', cause: 'colon', opts: ['stomach', 'colon', 'gullet'], answer: 1, ask: q('Thức ăn của Hải đã được hấp thụ xong từ lâu. Nhưng phần bã còn lại đi chậm quá, mãi chưa ra ngoài. Bã đang kẹt ở đâu?', 'Hai’s food was absorbed long ago. But the waste that is left moves too slowly and has not come out yet. Where is it stuck?'), why: q('Bã thức ăn tới đây thành phân. Đi chậm quá thì Hải bị táo bón.', 'Here the waste turns into stool. When it moves too slowly, Hai is constipated.') },
    { id: 'p2', cause: 'gullet', opts: ['gullet', 'stomach', 'colon'], answer: 0, ask: q('Bác sĩ đưa ống soi nhỏ qua miệng cô Lan. Vừa qua cổ họng, chưa tới chỗ chứa thức ăn, đã thấy thành ống đỏ rát. Chỗ nào đang rát?', 'A doctor passes a tiny camera through Lan’s mouth. Just past the throat, before the place where food is held, the wall of the tube is red and sore. Where is it sore?'), why: q('Ống ấy đưa thức ăn từ họng xuống. Chất chua trào ngược lên nhiều lần làm nó rát.', 'That tube carries food down from the throat. Sour liquid coming up again and again has made it sore.') },
    { id: 'p3', cause: 'stomach', opts: ['stomach', 'gullet', 'colon'], answer: 0, ask: q('Ống soi của chú Bình qua hết đường ống mà vẫn bình thường. Tới cái túi nhào trộn thức ăn thì thấy một vết lở. Vết lở ở đâu?', 'The camera goes all the way down Binh’s food tube and finds nothing wrong. In the bag that churns food there is a sore. Where is the sore?'), why: q('Vết lở trên thành dạ dày là vết loét. Bác sĩ sẽ tìm xem do đâu.', 'A sore on the stomach wall is an ulcer. The doctor will look for its cause.') },
    { id: 'p4', cause: 'colon', opts: ['gullet', 'stomach', 'colon'], answer: 2, ask: q('Bác sĩ nắn bụng bé Na, thấy nhiều cục cứng ở gần cuối đường tiêu hoá. Chỗ nào đang ứ lại?', 'A doctor gently feels little Na’s belly and finds many hard lumps near the end of the gut. Where are things piling up?'), why: q('Đó là phân khô bị ứ. Bác sĩ sẽ bày cách làm phân mềm ra.', 'That is dry stool piling up. The doctor will show how to soften it.') },
    { id: 'p5', cause: 'stomach', opts: ['colon', 'gullet', 'stomach'], answer: 2, ask: q('Xét nghiệm của ông Tư có vi khuẩn H. pylori. Chúng bám đúng nơi tiết ra acid. Chỗ nào đang gặp nguy?', 'Mr Tu’s test shows H. pylori bacteria. They live right where acid is made. Which place is at risk?'), why: q('Vi khuẩn này làm yếu lớp che của dạ dày trước acid.', 'These bacteria weaken the stomach’s coating against acid.') },
    { id: 'p6', cause: 'gullet', opts: ['colon', 'gullet', 'stomach'], answer: 1, ask: q('Mỗi lần ăn quá no rồi cúi xuống, Mai thấy nóng rát giữa ngực và chua trong miệng. Bác sĩ nói acid đã đi lạc chỗ. Nó đang làm rát chỗ nào?', 'When Mai overeats and bends down, there is a burning feeling in the middle of the chest and a sour taste. The doctor says acid has gone astray. Which place is it burning?'), why: q('Acid đi ngược từ dạ dày lên. Người ta gọi đó là ợ nóng.', 'Acid has come back up from the stomach. People call this heartburn.') }
  ];
  var ACTS = [
    { id: 's1', cause: 'clinic', opts: ['call', 'home', 'clinic'], answer: 2, ask: q('Cô Hạnh ợ nóng gần như ngày nào cũng bị, đã hơn một tháng. Cô vẫn ăn ngủ được. Lúc này làm gì?', 'Hanh has had heartburn almost every day for over a month. She still eats and sleeps. What now?'), why: q('Không gấp, nhưng bị gần như mỗi ngày thì nên để bác sĩ xem.', 'It is not urgent, but if it comes most days a doctor should take a look.') },
    { id: 's2', cause: 'home', opts: ['home', 'clinic', 'call'], answer: 0, ask: q('Tối qua đi ăn cỗ, Bình ăn quá no nên đầy bụng. Sáng nay Bình hết khó chịu, lại chạy chơi. Lúc này làm gì?', 'Binh overate at a party last night and felt bloated. This morning he feels fine and is running about. What now?'), why: q('Đã hết khó chịu thì cứ theo dõi. Đau trở lại và tăng dần thì đi khám.', 'If it has passed, just keep watch. If pain returns and keeps growing, see a doctor.') },
    { id: 's3', cause: 'call', opts: ['call', 'home', 'clinic'], answer: 0, ask: q('Bà Sáu nôn ra máu đỏ tươi. Bà còn tỉnh và bảo không sao. Lúc này làm gì?', 'Mrs Sau has vomited bright red blood. She is awake and says she is fine. What now?'), why: q('Nôn ra máu là cấp cứu, dù bà còn tỉnh. Gọi 115 và người lớn.', 'Vomiting blood is an emergency, even if she is awake. Call 115 and an adult.') },
    { id: 's4', cause: 'home', opts: ['clinic', 'home', 'call'], answer: 1, ask: q('Bé Bống hai hôm chưa đi ngoài. Bống không đau, vẫn ăn và chơi vui. Lúc này làm gì?', 'Little Bong has not had a poo for two days. Bong has no pain, eats well and plays happily. What now?'), why: q('Báo bố mẹ, cho Bống thêm nước, rau quả. Đau, nôn hay kéo dài thì đi khám.', 'Tell the parents, and offer more water, fruit and vegetables. With pain, vomiting, or if it lasts, see a doctor.') },
    { id: 's5', cause: 'clinic', opts: ['call', 'clinic', 'home'], answer: 1, ask: q('Khôi đi ngoài phải rặn suốt ba tuần nay, dù đã uống đủ nước và ăn thêm rau. Khôi vẫn đi học. Lúc này làm gì?', 'Khoi has had to strain for three weeks, even with enough water and more vegetables. He still goes to school. What now?'), why: q('Đã đổi thói quen mà ba tuần chưa đỡ thì để bác sĩ tìm nguyên nhân.', 'If better habits have not helped in three weeks, let a doctor find the cause.') },
    { id: 's6', cause: 'call', opts: ['clinic', 'home', 'call'], answer: 2, ask: q('Đang ngồi, chú Tân bỗng đau bụng dữ dội. Bụng chú cứng như tấm gỗ, chạm vào là đau. Lúc này làm gì?', 'Tan is sitting down when a severe belly pain strikes. His belly is hard as a board and hurts to touch. What now?'), why: q('Đau dữ dội đột ngột kèm bụng cứng thì gọi 115 ngay.', 'Sudden severe pain with a hard belly means calling 115 at once.') }
  ];
  var GAMES = [
    { id: 'places', task: 'b8gc-t1', name: q('Rắc rối ở đâu?', 'Where is the trouble?'), rule: q('Bác sĩ đã khám xong và kể lại cho con. Con tìm xem chỗ nào của đường tiêu hoá đang gặp rắc rối.', 'The doctor has finished the check-up and tells you what was found. Work out which part of the gut is in trouble.'), cases: PLACES },
    { id: 'acts', task: 'b8gc-t2', name: q('Lúc này làm gì?', 'What now?'), rule: q('Con để ý ba điều: đau có dữ dội không, có máu không, đã kéo dài bao lâu. Lần nào con cũng báo người lớn.', 'Look at three things: how severe the pain is, any blood, and how long it has lasted. Tell an adult every time.'), cases: ACTS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function tube(d, w, fill) { return path(d, LINE, w + 5, ' stroke-linecap="round" stroke-linejoin="round"') + path(d, fill, w, ' stroke-linecap="round" stroke-linejoin="round"'); }
  /* The gut of lesson.js, in a 200 x 230 box. st: null before the guess; the place found gets a strong colour and an arrow. */
  function gut(st) {
    var hot = '#ef4444';
    return tube('M104,8 V46 Q104,60 118,66', 12, st === 'gullet' ? hot : '#fbcfe8') +
      tube('M96,128 Q74,132 72,150 H130 Q142,152 142,162 Q142,172 130,172 H74 Q62,174 62,184 Q62,194 74,194 H122', 9, '#fed7aa') +
      '<path d="M110,64 Q112,42 136,44 Q170,48 166,84 Q160,116 122,116 Q102,116 94,108 L98,96 Q118,100 122,88 Q124,76 110,64 Z" fill="' + (st === 'stomach' ? hot : '#fda4af') + '" stroke="' + LINE + '" stroke-width="2.5"/>' +
      path('M40,204 Q38,214 46,218', LINE, 10, ' stroke-linecap="round"') + path('M40,204 Q38,214 46,218', '#fde68a', 5.5, ' stroke-linecap="round"') +
      tube('M38,198 V142 Q38,130 50,130 H160 Q172,130 172,142 V190 Q172,212 150,212 H112 Q102,212 102,226', 17, st === 'colon' ? hot : '#d6b38a') +
      (st ? '<path class="found" data-cause="' + st + '" d="' + { gullet: 'M246,30 H126 M142,16 L126,30 142,44', stomach: 'M282,82 H180 M196,68 L180,82 196,96', colon: 'M290,166 H192 M208,152 L192,166 208,180' }[st] + '" fill="none" stroke="#b91c1c" stroke-width="7"/>' : '');
  }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  function drawPlace(c, open) { return '<g transform="translate(60 4) scale(.82)">' + gut(open ? c.cause : null) + '</g>' + (open ? '' : ask(300, 112)); }
  /* Three doors: a home, a clinic, a phone with 115. Before the guess: a child holding the belly and a question mark. */
  function drawAct(c, open) {
    if (!open) return '<path d="M96,196 Q92,112 150,110 Q208,112 204,196 Z" fill="#93c5fd" stroke="' + LINE + '" stroke-width="3"/><circle cx="150" cy="68" r="42" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="3"/><path d="M109,58 Q108,14 150,14 Q192,14 191,58 Q150,36 109,58 Z" fill="#292524"/>' + dot(135, 68, 4, INK, INK) + dot(165, 68, 4, INK, INK) + path('M138,92 Q150,82 162,92', INK, 3.5) + path('M104,140 Q116,172 144,164 M196,140 Q184,172 156,164', '#f5c9a3', 14, ' stroke-linecap="round"') + ask(282, 118);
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
    KL.ui.addStyle('b8-gut-care-w', '.b8gc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8gc .wk-seg{flex-wrap:wrap}.b8gc .wk-seg button{min-height:46px;min-width:48px}.b8gc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8gc'), redraw = [];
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
  KL.registerWidget('b8-gut-care/gut-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
