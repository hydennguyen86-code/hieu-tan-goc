/* Widget for b8-brain-care: (1) what is going on inside the brain, from what a doctor has found, (2) what to do now: stay and time it, call 115, or stop playing and get checked.
 * Every guess comes before its result; only the first guess of a case counts. Drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi.replace(/(\d) (phút|giây|tuần)/g, '$1\u00a0$2'), en: en.replace(/(\d) (minutes|seconds|weeks)/g, '$1\u00a0$2') }; }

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
    surge: q('Điện bùng lên', 'A burst of signals'), shake: q('Não bị xô', 'The brain is jolted'), lost: q('Tế bào mất dần', 'Cells slowly lost'),
    stay: q('Ở bên, ghi giờ', 'Stay and time it'), call: q('Gọi 115', 'Call 115'), stop: q('Nghỉ chơi, đi khám', 'Stop, get checked')
  };
  /* Game 1 starts from what a doctor has already found, so the child never names an illness from one sign. */
  var INSIDE = [
    { id: 'p1', cause: 'surge', opts: ['surge', 'lost', 'shake'], answer: 0, ask: q('Máy đo sóng não của chị Thu đang vẽ nét nhỏ. Bỗng mọi nét vọt cao cùng lúc, nửa phút sau lại nhỏ như cũ. Trong não có chuyện gì?', 'Thu’s brain-wave test shows small lines. Suddenly every line shoots up together, and half a minute later they are small again. What is going on inside?'), why: q('Mọi nét cùng vọt lên nghĩa là rất nhiều tế bào phát điện một lượt.', 'All the lines jump together because a great many cells fire at once.') },
    { id: 'p2', cause: 'lost', opts: ['surge', 'shake', 'lost'], answer: 2, ask: q('Ông Sáu để tay yên trên đùi thì tay run, mỗi năm một chậm hơn. Bác sĩ nói não ông làm ra ngày càng ít dopamine. Trong não có chuyện gì?', 'Mr Sau’s hand shakes when it rests on his lap, and each year he moves more slowly. The doctor says his brain makes less and less dopamine. What is going on inside?'), why: q('Tế bào làm ra dopamine ít dần thì chất ấy cũng ít dần. Đó là bệnh Parkinson.', "As the cells that make dopamine die, there is less of it. This is Parkinson's disease.") },
    { id: 'p3', cause: 'lost', opts: ['shake', 'surge', 'lost'], answer: 2, ask: q('Bà Tâm kể rất rõ chuyện hồi bé mà quên sáng nay đã ăn. Bệnh nặng thêm qua nhiều năm, bà chưa từng bị ngã. Trong não có chuyện gì?', 'Mrs Tam tells childhood stories clearly but forgets that she had breakfast. It has grown worse over many years, and she never had a fall. What is going on inside?'), why: q('Nặng dần qua nhiều năm vì tế bào não hỏng dần. Bác sĩ kết luận đó là Alzheimer.', "It grows worse over years as brain cells fail. The doctor finds that it is Alzheimer's.") },
    { id: 'p4', cause: 'shake', opts: ['lost', 'shake', 'surge'], answer: 1, ask: q('Linh trượt chân, gáy đập xuống nền. Da không xước, nhưng Linh choáng và hỏi mãi một câu. Trong não có chuyện gì?', 'Linh slips and the back of her head hits the floor. There is no scratch, but she is dazed and keeps asking one question. What is going on inside?'), why: q('Đầu dừng gấp, não xô vào thành sọ. Da lành không có nghĩa là não không sao.', 'The head stops short and the brain hits the skull. Unbroken skin does not mean an unhurt brain.') },
    { id: 'p5', cause: 'shake', opts: ['surge', 'shake', 'lost'], answer: 1, ask: q('Hai bạn cùng nhảy bắt bóng, đầu đụng đầu. Một lát sau Phú buồn nôn và thấy chói mắt. Trong não có chuyện gì?', 'Two children jump for a ball and knock heads. A little later Phu feels sick and the light hurts his eyes. What is going on inside?'), why: q('Cú đụng làm não bị lắc. Buồn nôn, chói mắt là dấu hiệu của chấn động não.', 'The knock shook the brain. Feeling sick and hurting eyes are signs of a concussion.') },
    { id: 'p6', cause: 'surge', opts: ['surge', 'shake', 'lost'], answer: 0, ask: q('Mai đang ăn bỗng nhìn trân trân, gọi không đáp. Một phút sau Mai ăn tiếp như thường. Chuyện này đã gặp nhiều lần. Trong não có chuyện gì?', 'While eating, Mai suddenly stares and does not answer. A minute later she eats on as usual. It has happened many times. What is going on inside?'), why: q('Tới bất ngờ rồi hết nhanh là kiểu của tín hiệu điện. Bác sĩ đo sóng não mới biết chắc.', 'Coming suddenly and passing quickly fits electrical signals. A doctor checks with a brain-wave test.') }
  ];
  var ACTS = [
    { id: 's1', cause: 'stay', opts: ['call', 'stop', 'stay'], answer: 2, ask: q('Huy bị động kinh từ nhỏ. Cơn giật vừa bắt đầu được nửa phút, giống mọi lần, chỗ nằm rộng rãi. Cô giáo đã tới. Con làm gì?', 'Huy has had epilepsy for years. This seizure started half a minute ago, like his usual ones, and there is plenty of space. The teacher is here. What do you do?'), why: q('Cơn quen của Huy thường tự hết. Phải xem giờ mới biết khi nào thành quá lâu.', 'His usual seizures end by themselves. Only a clock tells you when one is too long.') },
    { id: 's2', cause: 'call', opts: ['call', 'stay', 'stop'], answer: 0, ask: q('Trên xe buýt, một chú lạ bỗng ngã xuống co giật. Chú đi một mình, không ai biết chú có bệnh gì. Con làm gì?', 'On the bus a man you do not know falls and starts jerking. He is alone, and nobody knows if he has an illness. What do you do?'), why: q('Không biết đây có phải lần đầu không thì cứ gọi. Con báo cả bác tài nữa.', 'If nobody knows whether it is the first time, call. Tell the driver too.') },
    { id: 's3', cause: 'call', opts: ['call', 'stop', 'stay'], answer: 0, ask: q('Bé Bo ngã cầu trượt. Nửa tiếng sau bé nôn ba lần, ngủ gà ngủ gật, gọi to mới hé mắt. Con làm gì?', 'Little Bo fell off a slide. Half an hour later he has vomited three times, keeps dozing off and opens his eyes only when you shout. What do you do?'), why: q('Nôn nhiều lần và khó gọi dậy sau cú ngã là dấu hiệu nguy hiểm.', 'Repeated vomiting and being hard to wake after a fall are danger signs.') },
    { id: 's4', cause: 'stop', opts: ['stay', 'stop', 'call'], answer: 1, ask: q('Bóng đập vào trán An. An hơi nhức đầu, vẫn nói rõ, nhớ hết mọi chuyện và xin đá nốt. An nên làm gì?', 'A ball hits An on the forehead. An has a slight headache, speaks clearly, remembers everything and wants to finish the match. What should An do?'), why: q('Chưa có dấu hiệu nguy hiểm, nhưng An phải ra sân và để người lớn đưa đi khám.', 'There is no danger sign yet, but An must come off, and an adult takes An to be checked.') },
    { id: 's5', cause: 'stop', opts: ['call', 'stop', 'stay'], answer: 1, ask: q('Hôm qua Yến cộc đầu vào cột. Hôm nay ngồi học, đầu óc Yến như có sương mù, ánh đèn làm khó chịu. Chiều nay có buổi tập võ. Yến nên làm gì?', 'Yesterday Yen bumped her head on a post. Today in class her mind feels foggy and the lights bother her. She has martial arts this afternoon. What should she do?'), why: q('Dấu hiệu hôm sau mới rõ vẫn là dấu hiệu. Yến bỏ buổi tập và đi khám.', 'Signs that show up a day later still count. Yen skips training and sees a doctor.') },
    { id: 's6', cause: 'stay', opts: ['call', 'stop', 'stay'], answer: 2, ask: q('Cơn giật quen thuộc của Huy dứt sau một phút. Huy nằm nghiêng, thở đều, còn lơ mơ. Cô đang gọi cho mẹ Huy. Con làm gì?', 'Huy’s usual kind of seizure ended after a minute. He is on his side, breathing evenly, still drowsy. The teacher is phoning his mum. What do you do?'), why: q('Lơ mơ một lúc là thường gặp. Có bạn ở bên, Huy đỡ sợ, và ta biết ngay nếu có cơn nữa.', 'Being drowsy for a while is common. With a friend near, Huy is less afraid, and you will see at once if another one starts.') }
  ];
  var GAMES = [
    { id: 'inside', task: 'b8br-t1', name: q('Trong não có chuyện gì?', 'What is going on inside?'), rule: q('Bác sĩ đã khám những người này. Con để ý chuyện tới nhanh hay chậm, có bị va đầu không, rồi đoán.', 'A doctor has examined these people. Notice whether it came fast or slowly and whether there was a knock, then guess.'), cases: INSIDE },
    { id: 'acts', task: 'b8br-t2', name: q('Con làm gì?', 'What do you do?'), rule: q('Con để ý ba điều: có ai biết bệnh này không, cơn đã lâu chưa, sau va đầu có dấu hiệu nặng không. Lần nào cũng báo người lớn.', 'Look at three things: is this illness known, how long has it lasted, and are there serious signs after a knock. Tell an adult every time.'), cases: ACTS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  var SPOTS = [[142, 62], [200, 46], [256, 64], [136, 118], [198, 104], [262, 122], [168, 158], [232, 158]];
  function star(x, y) { var p = []; for (var i = 0; i < 16; i++) { var r = i % 2 ? 13 : 24, a = Math.PI * i / 8; p.push((x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(' ') + '" fill="#fde047" stroke="#a16207" stroke-width="2"/>'; }
  function cell(c, gone) {
    var x = c[0], y = c[1], d = 'M' + (x - 20) + ',' + (y - 11) + ' L' + x + ',' + y + ' L' + (x + 20) + ',' + (y - 12) + ' M' + (x - 18) + ',' + (y + 12) + ' L' + x + ',' + y + ' L' + (x + 18) + ',' + (y + 14);
    return gone ? path(d, '#94a3b8', 2.5, ' stroke-dasharray="4 4"') + '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 4"/>' : path(d, '#7c3aed', 4) + dot(x, y, 9, '#c4b5fd', '#5b21b6');
  }
  function ask(x, y) { return KL.svg.t(x, y, '?', '?', { size: 44, weight: 800, fill: '#b45309' }); }
  /* A skull from the side. Before the guess it is closed; after it: cells firing, the brain pushed aside, or cells gone. */
  function drawInside(c, open) {
    var s = '<ellipse cx="200" cy="102" rx="118" ry="90" fill="' + (open ? '#fff1f2' : '#e2e8f0') + '" stroke="' + LINE + '" stroke-width="7"/>';
    if (!open) return s + ask(200, 118);
    if (c.cause === 'surge') return s + '<g class="found" data-cause="surge">' + SPOTS.map(function (p) { return star(p[0], p[1]) + cell(p); }).join('') + '</g>';
    if (c.cause === 'lost') return s + '<g class="found" data-cause="lost">' + SPOTS.map(function (p, i) { return cell(p, i > 2); }).join('') + '</g>';
    return s + '<g class="found" data-cause="shake"><path d="M178,150 Q152,140 158,112 Q158,74 192,66 Q222,46 254,60 Q290,60 302,88 Q314,118 292,138 Q266,160 238,150 Q206,164 178,150 Z" fill="#fecdd3" stroke="#9f1239" stroke-width="3"/>' + path('M182,100 Q200,82 216,100 Q232,118 254,98 M176,126 Q198,114 214,130 Q236,144 260,126 Q276,112 296,122 M230,74 Q246,86 266,80', '#be123c', 3) + '</g>' + path('M104,102 h36 M126,90 l14,12 -14,12', '#b91c1c', 5);
  }
  /* Before the guess: a clock, a friend and a question mark. After it: two friends and a clock, a phone with 115, or a bench and a medical cross. */
  function person(x, y, shirt) { return '<path d="M' + (x - 30) + ',' + (y + 78) + ' Q' + (x - 30) + ',' + (y + 34) + ' ' + x + ',' + (y + 34) + ' Q' + (x + 30) + ',' + (y + 34) + ' ' + (x + 30) + ',' + (y + 78) + ' Z" fill="' + shirt + '" stroke="' + LINE + '" stroke-width="2.5"/>' + dot(x, y, 28, '#f5c9a3', LINE) + '<path d="M' + (x - 28) + ',' + (y - 4) + ' Q' + (x - 26) + ',' + (y - 38) + ' ' + x + ',' + (y - 38) + ' Q' + (x + 26) + ',' + (y - 38) + ' ' + (x + 28) + ',' + (y - 4) + ' Q' + x + ',' + (y - 22) + ' ' + (x - 28) + ',' + (y - 4) + ' Z" fill="#292524"/>' + dot(x - 10, y + 2, 3, INK, INK) + dot(x + 10, y + 2, 3, INK, INK); }
  function drawAct(c, open) {
    if (!open) return person(130, 74, '#86efac') + ask(262, 118);
    if (c.cause === 'stay') return '<g class="found" data-cause="stay">' + person(104, 74, '#86efac') + person(178, 74, '#7dd3fc') + dot(296, 100, 46, '#ffffff', LINE) + path('M296,100 V66 M296,100 L318,112 M296,58 v6 M296,142 v-6 M254,100 h6 M338,100 h-6', LINE, 4.5) + '</g>';
    if (c.cause === 'stop') return '<g class="found" data-cause="stop">' + person(118, 60, '#fdba74') + path('M66,142 H170 M80,142 V178 M156,142 V178', '#92400e', 8) + path('M206,102 H246 M232,90 L246,102 232,114', '#1d4ed8', 5) + path('M306,66 V138 M270,102 H342', '#1d4ed8', 22) + '</g>';
    return '<g class="found" data-cause="call"><rect x="152" y="20" width="96" height="164" rx="14" fill="#ffffff" stroke="#b91c1c" stroke-width="6"/>' + path('M134,58 q-14,40 0,80 M266,58 q14,40 0,80', '#b91c1c', 5) + '</g>' + KL.svg.t(200, 114, '115', '115', { size: 38, weight: 800, fill: '#b91c1c' });
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'p' ? drawInside(c, open) : drawAct(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-brain-care-w', '.b8br .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8br .wk-seg{flex-wrap:wrap}.b8br .wk-seg button{min-height:46px;min-width:48px}.b8br .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8br'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, INSIDE: INSIDE, ACTS: ACTS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-brain-care/brain-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
