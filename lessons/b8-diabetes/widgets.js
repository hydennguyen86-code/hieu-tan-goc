/* Widget for b8-diabetes: (1) which way blood sugar goes, (2) what to do for a classmate with type 1 diabetes.
 * Every guess comes before its result; only the first guess of a case counts. People are made up; drawings are not to scale. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (phút|giờ|minutes|hours)/g, '$1\u00a0$2'); }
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
    up: q('Tăng', 'Goes up'), down: q('Giảm', 'Goes down'), hold: q('Gần như giữ', 'Stays about the same'),
    sugar: q('Cho đường, gọi người lớn', 'Give sugar, call an adult'), call: q('Gọi 115 ngay', 'Call 115 now'), usual: q('Cứ như thường', 'Carry on as usual')
  };
  /* Game 1: which way blood sugar goes in the time span named by the case. */
  var MOVES = [
    { id: 'c1', cause: 'up', opts: ['up', 'hold', 'down'], answer: 0, ask: q('An khoẻ mạnh, vừa ăn xong một đĩa xôi. Trong nửa giờ đầu, đường huyết của An thế nào?', 'An is healthy and has just eaten a plate of sticky rice. What happens to An’s blood sugar in the first half hour?'), why: q('Xôi đang tiêu hoá, glucose ngấm vào máu nhanh hơn tế bào kịp nhận.', 'The rice is being digested, and glucose enters the blood faster than cells take it in.') },
    { id: 'c2', cause: 'hold', opts: ['up', 'down', 'hold'], answer: 2, ask: q('Bình khoẻ mạnh, ngủ một mạch tám tiếng, không ăn gì. Đường huyết của Bình suốt đêm thế nào?', 'Binh is healthy and sleeps for eight hours without eating. What does Binh’s blood sugar do overnight?'), why: q('Gan nhả dần glucose đã cất, bù vào phần cơ thể dùng.', 'The liver slowly lets out stored glucose to replace what the body uses.') },
    { id: 'c3', cause: 'down', opts: ['up', 'hold', 'down'], answer: 2, ask: q('Nam mắc típ 1. Nam đã tiêm insulin cho bữa trưa rồi mải chơi, bỏ luôn bữa. Đường huyết của Nam thế nào?', 'Nam has type 1. Nam took insulin for lunch, then got busy playing and skipped the meal. What happens to Nam’s blood sugar?'), why: q('Insulin vẫn làm việc mà không có glucose mới vào. Vì vậy tiêm xong thì phải ăn theo kế hoạch.', 'The insulin keeps working but no new glucose comes in. That is why the meal must follow as planned.') },
    { id: 'c4', cause: 'up', opts: ['down', 'up', 'hold'], answer: 1, ask: q('Vy mắc típ 1 mà chưa ai biết. Tuỵ của Vy gần như không làm insulin nữa. Qua nhiều tuần, đường huyết của Vy thế nào?', 'Vy has type 1 but nobody knows yet. Vy’s pancreas makes almost no insulin. What happens to Vy’s blood sugar over the weeks?'), why: q('Không có insulin, glucose khó vào tế bào nên ứ lại. Vy cần được đưa đi khám ngay.', 'Without insulin, glucose can hardly enter cells and piles up. Vy needs a doctor right away.') },
    { id: 'c5', cause: 'down', opts: ['hold', 'down', 'up'], answer: 1, ask: q('An khoẻ mạnh, ăn trưa xong được một giờ, đường huyết đang ở mức cao nhất. Trong hai giờ tới nó thế nào?', 'An is healthy. One hour after lunch, blood sugar is at its highest. What will it do over the next two hours?'), why: q('Tuỵ đã tiết thêm insulin. Tế bào nhận glucose, gan cất phần dư.', 'The pancreas has released more insulin. Cells take glucose in and the liver stores the rest.') },
    { id: 'c6', cause: 'hold', opts: ['hold', 'up', 'down'], answer: 0, ask: q('Mẹ khoẻ mạnh, đi bộ thong thả nửa giờ trước bữa tối. Đường huyết của mẹ thế nào?', 'Mum is healthy and takes an easy half-hour walk before dinner. What does her blood sugar do?'), why: q('Cơ lấy glucose, gan nhả thêm để bù. Người dùng insulin thì khác, có thể bị xuống thấp.', 'Muscles take glucose and the liver lets out more. For someone on insulin it is different: it may drop too low.') }
  ];
  /* Game 2: what a classmate does. Rule: drowsy or signs of dangerous high sugar -> 115; low but able to swallow -> sugar; nothing wrong -> as usual. */
  var HELPS = [
    { id: 's1', cause: 'call', opts: ['usual', 'call', 'sugar'], answer: 1, ask: q('Khoa mắc típ 1, nằm gục trên bàn, lay gọi chỉ ú ớ. Con làm gì trước?', 'Khoa has type 1 and is slumped on the desk, only mumbling when called. What do you do first?'), why: q('Khoa không nuốt an toàn được, đổ gì vào miệng cũng dễ sặc. Con đặt bạn nằm nghiêng, gọi cả người lớn.', 'Khoa cannot swallow safely and could choke on anything given. Turn Khoa on one side and call an adult too.') },
    { id: 's2', cause: 'sugar', opts: ['sugar', 'usual', 'call'], answer: 0, ask: q('Mai mắc típ 1, giờ thể dục bỗng run tay, vã mồ hôi. Mai vẫn trả lời rõ. Con làm gì trước?', 'Mai has type 1 and starts shaking and sweating in PE, but answers clearly. What do you do first?'), why: q('Mai có dấu hiệu hạ đường huyết và còn nuốt được. Càng sớm càng tốt.', 'Mai shows signs of low blood sugar and can swallow. The sooner the better.') },
    { id: 's3', cause: 'usual', opts: ['usual', 'sugar', 'call'], answer: 0, ask: q('Mai mắc típ 1, đang khoẻ, rủ con ngồi chung bàn và ăn trưa cùng. Con làm gì?', 'Mai has type 1, feels fine and asks you to share a table at lunch. What do you do?'), why: q('Bệnh không lây. Đang khoẻ thì Mai không cần thêm đường.', 'It does not spread, and Mai does not need extra sugar when feeling fine.') },
    { id: 's4', cause: 'call', opts: ['sugar', 'usual', 'call'], answer: 2, ask: q('Hân mắc típ 1, nôn mấy lần từ sáng, giờ thở sâu và nhanh, cứ lịm đi. Con làm gì trước?', 'Han has type 1, has vomited several times today, is breathing deeply and fast and keeps dozing off. What do you do first?'), why: q('Đây có thể là lúc đường huyết cao tới mức nguy hiểm. Hân phải vào viện ngay.', 'Blood sugar may be dangerously high. Han must get to hospital now.') },
    { id: 's5', cause: 'usual', opts: ['call', 'sugar', 'usual'], answer: 2, ask: q('Khoa mắc típ 1, đã đo đường huyết và ăn nhẹ theo kế hoạch, giờ xin vào đội kéo co. Con làm gì?', 'Khoa has type 1, has checked blood sugar and had the planned snack, and wants to join the tug-of-war team. What do you do?'), why: q('Khoa chơi được như các bạn. Cứ để đồ ngọt gần sân phòng khi cần.', 'Khoa can play like anyone else. Just keep something sweet near the field.') },
    { id: 's6', cause: 'sugar', opts: ['call', 'sugar', 'usual'], answer: 1, ask: q('Nam mắc típ 1, bữa trưa ăn muộn. Nam kêu đói, chóng mặt, nói hơi lẫn, vẫn tự cầm cốc uống được. Con làm gì trước?', 'Nam has type 1 and lunch is late. Nam is hungry, dizzy and a little muddled but can still hold a cup and drink. What do you do first?'), why: q('Lú lẫn cũng là dấu hiệu hạ đường huyết. Con ở bên Nam, không đỡ hay lịm đi thì gọi 115.', 'Confusion can be a sign of low blood sugar too. Stay with Nam; if there is no improvement or Nam gets drowsy, call 115.') }
  ];
  var GAMES = [
    { id: 'moves', task: 'b8db-t1', name: q('Đường huyết đi đâu?', 'Where does it go?'), rule: q('Con nghĩ hai điều: glucose có đang vào máu không, và có gì đang lấy nó ra không.', 'Think of two things: is glucose entering the blood, and is anything taking it out?'), cases: MOVES },
    { id: 'helps', task: 'b8db-t2', name: q('Con làm gì?', 'What do you do?'), rule: q('Con nhìn xem bạn có gì lạ không, rồi xem bạn còn tỉnh để nuốt an toàn không.', 'See whether anything is wrong, then whether your friend is awake enough to swallow safely.'), cases: HELPS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function txt(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  function rect(x, y, w, h, r, fill, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + sw + '"/>'; }
  /* Game 1: a blood sugar line up to now; the rest is drawn only after the guess. */
  function drawMove(c, open) {
    var end = { up: 58, hold: 112, down: 166 }[c.cause];
    var s = path('M52,44 V184 H372', LINE, 4) + txt(200, 30, 'đường huyết', 'blood sugar', 22, '#b91c1c') + path('M56,112 H170', '#b91c1c', 6) + '<circle cx="170" cy="112" r="8" fill="#b91c1c"/>';
    if (!open) return s + txt(268, 126, '?', '?', 48, '#b45309');
    var y = end + (c.cause === 'up' ? 12 : c.cause === 'down' ? -12 : 0);
    return s + '<g class="found" data-cause="' + c.cause + '" data-end="' + end + '">' + path('M178,112 L330,' + y, '#b91c1c', 6) + path(c.cause === 'hold' ? 'M318,98 L334,112 L318,126' : c.cause === 'up' ? 'M312,62 L333,69 L322,88' : 'M312,162 L333,155 L322,136', '#b91c1c', 6) + '</g>';
  }
  /* Game 2: a classmate; after the guess, sugar cubes, a 115 phone or a ball. */
  function drawHelp(c, open) {
    var s = '<path d="M44,186 Q44,122 104,122 Q164,122 164,186 Z" fill="#bfdbfe" stroke="' + LINE + '" stroke-width="3"/><circle cx="104" cy="80" r="42" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="3"/><path d="M62,76 Q60,30 104,30 Q148,30 146,76 Q104,54 62,76 Z" fill="#292524"/><circle cx="89" cy="84" r="4" fill="' + INK + '"/><circle cx="119" cy="84" r="4" fill="' + INK + '"/>' + path('M93,103 H115', INK, 4);
    if (!open) return s + txt(288, 122, '?', '?', 48, '#b45309');
    s += path('M184,104 H226 M212,90 L226,104 212,118', LINE, 5) + '<g class="found" data-cause="' + c.cause + '">';
    if (c.cause === 'call') s += rect(256, 28, 84, 148, 14, '#1e293b', 3) + rect(264, 44, 68, 108, 4, '#fecaca', 1) + txt(298, 106, '115', '115', 28, '#7f1d1d');
    else if (c.cause === 'sugar') s += [[246, 112], [302, 112], [274, 64]].map(function (p) { return '<path d="M' + p[0] + ',' + p[1] + ' l26,-10 l26,10 v28 l-26,10 l-26,-10 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M' + p[0] + ',' + p[1] + ' l26,10 l26,-10 M' + (p[0] + 26) + ',' + (p[1] + 10) + ' v28', LINE, 3); }).join('');
    else s += '<circle cx="298" cy="104" r="52" fill="#ffffff" stroke="' + LINE + '" stroke-width="4"/><path d="M298,82 l21,16 l-8,24 h-26 l-8,-24 Z" fill="' + INK + '"/>' + path('M298,82 V53 M319,98 l28,-9 M311,122 l17,24 M285,122 l-17,24 M277,98 l-28,-9', LINE, 4);
    return s + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'c' ? drawMove(c, open) : drawHelp(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-diabetes-w', '.b8db .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8db .wk-seg{flex-wrap:wrap}.b8db .wk-seg button{min-height:46px;min-width:48px}.b8db .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8db'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, MOVES: MOVES, HELPS: HELPS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-diabetes/sugar-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
