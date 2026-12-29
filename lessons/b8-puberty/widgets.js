/* Widget for b8-puberty: (1) which change of puberty explains the clues, after someone guessed wrong, (2) what to do now: all is well, tell an adult, or see a doctor.
 * Every guess comes before its result; only the first guess of a case counts. All figures wear clothes. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (tuổi|ngày)/g, '$1\u00a0$2'), en: en.replace(/(\d) (years|days)/g, '$1\u00a0$2') }; }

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
    bone: q('Xương đang dài', 'Bones growing'), sweat: q('Tuyến mồ hôi', 'Sweat glands'), mood: q('Cảm xúc', 'Feelings'),
    calm: q('Cứ yên tâm', 'All is well'), tell: q('Kể người lớn', 'Tell an adult'), clinic: q('Đi khám', 'See a doctor')
  };
  /* Game 1: someone has already given a wrong reason; the clues show what puberty is really changing. */
  var CHANGES = [
    { id: 'p1', cause: 'bone', opts: ['bone', 'sweat', 'mood'], answer: 0, ask: q('Bố bảo quần của Nam bị giặt co lại. Nhưng áo khoác giặt chung một máy thì vẫn vừa. Cái gì đang đổi?', 'Dad says Nam’s trousers shrank in the wash. Yet the jacket washed with them still fits. What is changing?'), why: q('Quần không co. Xương chân dài ra nên ống quần thành ngắn.', 'The trousers did not shrink. Leg bones grew, so they look short.') },
    { id: 'p2', cause: 'mood', opts: ['bone', 'sweat', 'mood'], answer: 2, ask: q('Bạn thân đùa đúng câu mọi khi. Hôm nay Linh nghe xong thì bật khóc, lát sau lại thấy mình vô lí. Cái gì đang đổi?', 'Linh’s best friend makes the usual joke. Today Linh bursts into tears, then feels silly about it. What is changing?'), why: q('Câu đùa vẫn thế. Ở tuổi này, buồn vui đến nhanh và mạnh hơn.', 'The joke is the same. At this age, feelings come faster and stronger.') },
    { id: 'p3', cause: 'mood', opts: ['sweat', 'bone', 'mood'], answer: 2, ask: q('Tú gắt với em chỉ vì cái điều khiển ti vi, rồi thấy hối hận. Hồi trước Tú chẳng để ý chuyện ấy. Cái gì đang đổi?', 'Tu snaps at his little sister over the TV remote, then regrets it. He never used to mind. What is changing?'), why: q('Tú dễ cáu hơn trước. Biết thế thì Tú có thể ra ngoài một lát cho nguôi.', 'Tu gets cross more easily now. Knowing this, he can step outside to cool down.') },
    { id: 'p4', cause: 'sweat', opts: ['bone', 'sweat', 'mood'], answer: 1, ask: q('Bà bảo Hà lười tắm nên áo mới hôi. Nhưng tối nào Hà cũng tắm, còn áo thì mới thay sáng nay. Cái gì đang đổi?', 'Grandma says Ha’s top smells because Ha skips showers. But Ha washes every evening and put on this top this morning. What is changing?'), why: q('Hà không lười. Tuyến mồ hôi ở nách nay làm việc mạnh hơn hồi nhỏ.', 'Ha is not lazy. The sweat glands under the arms now work harder than before.') },
    { id: 'p5', cause: 'sweat', opts: ['mood', 'sweat', 'bone'], answer: 1, ask: q('Trời mát, cả lớp ngồi yên làm bài. Vậy mà nách áo của Quân vẫn ướt hai vệt. Cái gì đang đổi?', 'It is cool and the class sits still doing a test. Even so, there are two wet patches under Quan’s arms. What is changing?'), why: q('Đi học, Quân chọn áo thoáng và để sẵn một chiếc áo sạch là được.', 'For school, a light, airy top and a clean spare are all Quan needs.') },
    { id: 'p6', cause: 'bone', opts: ['bone', 'mood', 'sweat'], answer: 0, ask: q('Thầy bảo Bình đi đứng hậu đậu. Năm nay Bình đã đổi giày hai lần vì chật, và hay vấp bậc thềm. Cái gì đang đổi?', 'The teacher calls Binh clumsy. This year Binh has outgrown two pairs of shoes and keeps tripping on steps. What is changing?'), why: q('Bàn chân dài ra nhanh, bước đi chưa kịp quen. Rồi sẽ hết.', 'The feet grew fast and the steps have not caught up. It will pass.') }
  ];
  var ACTS = [
    { id: 's1', cause: 'clinic', opts: ['tell', 'clinic', 'calm'], answer: 1, ask: q('Bé Su là con gái, mới 6 tuổi mà đã có dấu hiệu dậy thì, lại cao vọt hẳn lên. Lúc này làm gì?', 'Little Su is a girl of only 6. She already shows signs of puberty and has shot up in height. What now?'), why: q('Su còn quá nhỏ so với tuổi thường gặp. Bố mẹ nên đưa Su đi khám.', 'Su is far younger than the usual age. Her parents should take her to a doctor.') },
    { id: 's2', cause: 'calm', opts: ['calm', 'tell', 'clinic'], answer: 0, ask: q('Phong là con trai, 12 tuổi, chưa thấy gì đổi. Bạn cùng bàn thì đã cao vọt. Phong vẫn khoẻ. Lúc này làm gì?', 'Phong is a boy of 12 with no changes yet, while his deskmate has shot up. Phong is well. What now?'), why: q('Mười hai tuổi vẫn nằm trong khoảng thường gặp. Phong cứ chờ nhịp của mình.', 'Twelve is well within the usual range. Phong can wait for his own pace.') },
    { id: 's3', cause: 'tell', opts: ['tell', 'calm', 'clinic'], answer: 0, ask: q('Cả tuần nay, một nhóm bạn cứ nhại giọng đang vỡ của Bảo. Bảo bắt đầu sợ tới lớp. Lúc này làm gì?', 'All week a group has been mimicking Bao’s breaking voice. Bao is starting to dread school. What now?'), why: q('Giọng Bảo không sao cả. Bị trêu tới mức sợ đi học thì phải có người lớn giúp.', 'Bao’s voice is fine. Teasing that makes school scary needs an adult’s help.') },
    { id: 's4', cause: 'clinic', opts: ['tell', 'calm', 'clinic'], answer: 2, ask: q('Kì kinh này của Ngân đã sang ngày thứ chín mà chưa dứt. Ngân thấy mệt. Lúc này làm gì?', 'Ngan’s period is now on its ninth day and has not stopped. Ngan feels tired. What now?'), why: q('Chín ngày là dài hơn khoảng thường gặp. Ngân nói với bố mẹ để đi khám.', 'Nine days is longer than usual. Ngan should tell her parents and see a doctor.') },
    { id: 's5', cause: 'tell', opts: ['calm', 'clinic', 'tell'], answer: 2, ask: q('Một người quen hay đẩy cửa vào lúc Thảo thay đồ, còn dặn: “Đừng nói với ai.” Thảo thấy sợ. Lúc này làm gì?', 'Someone the family knows keeps walking in while Thao is changing and says, “Do not tell anyone.” Thao is scared. What now?'), why: q('Thảo không có lỗi. Kể ngay với người lớn mình tin, hoặc gọi 111.', 'Thao is not to blame. Tell a trusted adult right away, or in Vietnam call 111.') },
    { id: 's6', cause: 'calm', opts: ['tell', 'calm', 'clinic'], answer: 1, ask: q('Kì kinh đầu tiên của Hoà chỉ ra một ít trong ba ngày rồi hết. Hoà khoẻ, mẹ cũng đã biết. Lúc này làm gì?', 'Hoa’s first period was light and ended after three days. Hoa is well and Mum already knows. What now?'), why: q('Những kì đầu thường ngắn và ít. Hoà ghi ngày vào lịch là được.', 'First periods are often short and light. Hoa can just note the date.') }
  ];
  var GAMES = [
    { id: 'changes', task: 'b8pu-t1', name: q('Cái gì đang đổi?', 'What is changing?'), rule: q('Các bạn trong trò này đang dậy thì. Có người đoán vội và đoán sai. Con dựa vào chi tiết trong chuyện để tìm đúng thứ đang đổi.', 'Everyone in this game is going through puberty. Some people guessed too fast and got it wrong. Use the clues to find what is really changing.'), cases: CHANGES },
    { id: 'acts', task: 'b8pu-t2', name: q('Lúc này làm gì?', 'What now?'), rule: q('Khoảng thường gặp: bắt đầu dậy thì lúc 8 đến 14 tuổi, mỗi kì kinh 2 đến 7 ngày. Con xem chuyện có nằm ngoài khoảng ấy không, và có ai làm bạn ấy sợ không.', 'The usual range: puberty starts between 8 and 14, and a period lasts 2 to 7 days. Check whether the story falls outside it, and whether someone is making the child scared.'), cases: ACTS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a', SKIN = '#f5c9a3', HAIR = '#292524';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 16) + ' Q' + (x + 13) + ',' + (y + 3) + ' ' + x + ',' + (y + 10) + ' Q' + (x - 13) + ',' + (y + 3) + ' ' + x + ',' + (y - 16) + ' Z" fill="#38bdf8" stroke="' + LINE + '" stroke-width="2"/>'; }
  /* Head and shoulders of a child in a shirt. mouth: path of the mouth. */
  function bust(x, k, mouth, top) { return '<g transform="translate(' + x + ' 0) scale(' + k + ')">' + shape('M-58,196 Q-62,112 0,110 Q62,112 58,196 Z', top || '#93c5fd') + dot(0, 68, 42, SKIN, LINE) + shape('M-42,66 Q-46,14 0,14 Q46,14 42,66 Q18,36 -42,66 Z', HAIR) + dot(-15, 70, 4, INK, INK) + dot(15, 70, 4, INK, INK) + path(mouth, INK, 3.5, ' stroke-linecap="round"') + '</g>'; }
  var FLAT = 'M-11,91 H11', SMILE = 'M-13,87 Q0,100 13,87';
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  function found(c, art) { return '<g class="found" data-cause="' + c + '">' + art + '</g>'; }
  function result(c) {
    if (c === 'bone') return found(c, shape('M96,72 H122 V182 H96 Z M150,72 H176 V182 H150 Z', SKIN) + shape('M90,16 H182 L180,136 H142 L136,60 L130,136 H92 Z', '#475569') + shape('M66,194 Q66,178 96,178 H122 V194 Z M206,194 Q206,178 176,178 H150 V194 Z', '#e2e8f0') + '<g transform="translate(300 104)">' + shape('M-12,-58 Q-32,-62 -26,-80 Q-10,-94 0,-80 Q10,-94 26,-80 Q32,-62 12,-58 V58 Q32,62 26,80 Q10,94 0,80 Q-10,94 -26,80 Q-32,62 -12,58 Z', '#fef9c3') + '</g>' + KL.svg.arrow(238, 158, 238, 48, '#15803d', 6));
    if (c === 'sweat') return found(c, shape('M168,34 Q200,54 232,34 L300,66 L280,116 L254,104 V186 H146 V104 L120,116 L100,66 Z', '#bae6fd') + '<ellipse cx="148" cy="106" rx="16" ry="24" fill="#0284c7"/><ellipse cx="252" cy="106" rx="16" ry="24" fill="#0284c7"/>' + drop(82, 142) + drop(318, 142));
    if (c === 'mood') return found(c, bust(112, 0.94, 'M-12,96 Q0,84 12,96') + bust(288, 0.94, SMILE) + path('M176,84 Q200,64 224,84 M224,112 Q200,132 176,112', '#6d28d9', 5, ' stroke-linecap="round"') + path('M212,80 L225,85 226,71 M188,116 L175,111 174,125', '#6d28d9', 5, ' stroke-linecap="round" stroke-linejoin="round"'));
    if (c === 'calm') return found(c, bust(160, 1, SMILE) + path('M252,100 L278,126 L326,68', '#15803d', 14, ' stroke-linecap="round" stroke-linejoin="round"'));
    if (c === 'tell') return found(c, bust(130, 0.86, FLAT) + bust(270, 1, SMILE, '#fcd34d') + shape('M172,18 H212 Q220,18 220,26 V44 Q220,52 212,52 H188 L176,64 V52 H172 Q164,52 164,44 V26 Q164,18 172,18 Z', '#ffffff') + path('M176,35 H208', LINE, 4, ' stroke-dasharray="4 7" stroke-linecap="round"'));
    return found(c, shape('M110,46 H290 V182 H110 Z', '#ffffff') + shape('M182,140 H218 V182 H182 Z', '#bae6fd') + path('M200,64 V118 M173,91 H227', '#1d4ed8', 16));
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (open ? result(c.cause) : bust(150, 1, FLAT) + ask(282, 118)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-puberty-w', '.b8pu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8pu .wk-seg{flex-wrap:wrap}.b8pu .wk-seg button{min-height:46px;min-width:48px}.b8pu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8pu'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, CHANGES: CHANGES, ACTS: ACTS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-puberty/puberty-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
