/* Widget for b8-organ-donation: (1) after giving a kidney or part of a liver, does something go up, stay or go down; (2) a message about donation: true, false, or a bad sign to tell an adult about.
 * Every guess comes before its result; only the first guess of a case counts. People and messages are made up; bars show more or less, not measured amounts.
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
  var LINE = '#334155', KID = '#c2616b', KIDLINE = '#7f1d1d', SKIN = '#f5d0b0', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '"/>'; }
  function box(x, y, w, h, r, fill, stroke, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function put(x, y, k, art) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + art + '</g>'; }
  function flip(art) { return '<g transform="scale(-1 1)">' + art + '</g>'; }
  /** A plain kidney, centre 0,0, about 50 wide and 72 high, its hollow side on the left. */
  function kidney(fill) { return shape('M0,-36 C26,-38 32,-10 28,10 C24,34 0,42 -12,30 C-20,20 -4,10 -6,0 C-6,-10 -20,-16 -16,-26 C-13,-35 -8,-36 0,-36 Z', fill || KID, KIDLINE, 3); }
  /** A plain liver, about 124 wide. cut = only the larger part, with the given part as an outline. */
  function liver(cut) {
    return cut ? shape('M-62,-8 Q-60,-34 -8,-34 L14,-35 L4,14 Q-20,40 -44,34 Q-62,24 -62,-8 Z', '#b45309', '#7c2d12', 3) + shape('M30,-34 Q54,-32 64,-18 Q44,4 20,12 Z', '#fed7aa', '#7c2d12', 3)
      : shape('M-62,-8 Q-60,-34 -8,-34 Q50,-37 64,-18 Q42,8 4,14 Q-20,40 -44,34 Q-62,24 -62,-8 Z', '#b45309', '#7c2d12', 3);
  }
  /** Head and shoulders, centre of the head 0,0. look: smile, calm, sad. */
  function body(shirt, look, skin, hair) {
    var m = path(look === 'sad' ? 'M-9,23 Q0,15 9,23' : look === 'calm' ? 'M-8,20 H8' : 'M-9,18 Q0,26 9,18', INK, 3);
    return shape('M-46,92 Q-46,46 0,46 Q46,46 46,92 Z', shirt) + box(-11, 30, 22, 22, 5, skin || SKIN, skin || SKIN) + '<circle cx="0" cy="4" r="34" fill="' + (skin || SKIN) + '" stroke="' + LINE + '" stroke-width="2.5"/><path d="M-34,0 Q-36,-36 0,-36 Q36,-36 34,0 Q0,-18 -34,0 Z" fill="' + (hair || '#292524') + '"/>' + dot(-12, 4, 3, INK, INK) + dot(12, 4, 3, INK, INK) + m;
  }
  /** Kidneys, ureters and bladder, centre 0,0, 130 wide. n = how many kidneys work (2 or 1). */
  function tract(n) {
    return path('M-30,-14 Q-26,30 -10,44', '#ca8a04', 6) + (n > 1 ? path('M30,-14 Q26,30 10,44', '#ca8a04', 6) : '') + put(-40, -22, 0.85, flip(kidney())) + (n > 1 ? put(40, -22, 0.85, kidney()) : '') + shape('M-20,42 Q0,34 20,42 Q24,66 0,70 Q-24,66 -20,42 Z', '#fde68a', '#a16207', 3);
  }

  /* ---------- cases ---------- */
  var OUT = { up: q('Tăng lên', 'Goes up'), same: q('Gần như cũ', 'About the same'), down: q('Giảm đi', 'Goes down') };
  var AFTER = { up: 92, same: 66, down: 44 };   // height of the "after" bar; "before" is 66
  function change(id, art, cause, keys, answer, ask, why) { return { id: id, art: art, cause: cause, keys: keys, opts: keys.map(function (k) { return OUT[k]; }), answer: answer, ask: ask, why: why }; }
  var CHANGE = [
    change('g1', 'one', 'up', ['up', 'down', 'same'], 0, q('Cô Hạnh khoẻ mạnh vừa cho một quả thận. Mỗi phút, quả còn lại lọc được nhiều hay ít hơn trước?', 'Aunt Hanh is healthy and has just given one kidney. Each minute, does the kidney that is left filter more or less than before?'), q('Máu dồn qua quả còn lại nhiều hơn, nên nó lọc được nhiều hơn.', 'More blood now flows through the kidney that is left, so it filters more.')),
    change('g2', 'liver', 'same', ['down', 'up', 'same'], 2, q('Cô Mai cho một phần lá gan. Vài tháng sau, lá gan của cô to cỡ nào so với lúc chưa cho?', 'Aunt Mai gives part of her liver. A few months later, how big is it compared with before?'), q('Phần gan còn lại lớn dần, về gần cỡ ban đầu.', 'The part that is left grows back to nearly its first size.')),
    change('g3', 'tract', 'down', ['same', 'up', 'down'], 2, q('Mỗi quả thận có một ống dẫn nước tiểu riêng xuống bóng đái. Sau khi cô Hạnh cho một quả, số ống đang dẫn nước tiểu thay đổi thế nào?', 'Each kidney has its own ureter down to the bladder. After Aunt Hanh gives one kidney, what happens to the number of ureters carrying urine?'), q('Còn một ống. Một ống vẫn đưa hết nước tiểu xuống được.', 'One is left, and one is enough to carry all the urine down.')),
    change('g4', 'size', 'up', ['same', 'up', 'down'], 1, q('Vài tháng sau khi cô Hạnh cho một quả thận, quả còn lại to ra hay nhỏ đi?', 'A few months after Aunt Hanh gives one kidney, is the other one bigger or smaller?'), q('Phần lọc máu của quả còn lại dày thêm. Đó là cách nó gánh thêm việc, không phải bệnh.', 'The filtering part of that kidney gets thicker. This is how it takes on more work, not an illness.')),
    change('g5', 'total', 'down', ['up', 'down', 'same'], 1, q('So với lúc còn đủ hai quả, tổng sức lọc máu của cô Hạnh bây giờ thế nào?', 'Compared with when there were two kidneys, how is Aunt Hanh’s total filtering power now?'), q('Có giảm một phần, vì quả còn lại làm thêm nhưng không bù hết. Với người khoẻ, chừng ấy vẫn đủ dùng.', 'It drops by a part, as the other kidney works more but does not make up for everything. For a healthy person that is still enough.')),
    change('g6', 'daily', 'same', ['same', 'down', 'up'], 0, q('Ba tháng sau khi cho thận, cô Hạnh đã hồi phục tốt. Sức đi lại, đi làm hằng ngày của cô so với trước thế nào?', 'Three months after giving a kidney, Aunt Hanh has recovered well. How do walking and going to work compare with before?'), q('Phần lớn người cho thận trở lại nhịp sống cũ sau khoảng ba tháng.', 'Most people who give a kidney are back to their normal activities after about three months.'))
  ];
  var SAY = { yes: q('Đúng', 'True'), no: q('Sai', 'False'), bad: q('Dấu hiệu xấu, kể người lớn', 'Bad sign, tell an adult') };
  function news(id, art, cause, keys, answer, ask, why) { return { id: id, art: art, cause: cause, keys: keys, opts: keys.map(function (k) { return SAY[k]; }), answer: answer, ask: ask, why: why }; }
  var NEWS = [
    news('n1', 'doctor', 'yes', ['no', 'yes', 'bad'], 1, q('“Trước khi cho thận, người cho phải được khám thật kĩ xem có đủ khoẻ không.”', '“Before giving a kidney, a person must be checked very carefully to see if they are healthy enough.”'), q('Bác sĩ lo cho cả hai người, không chỉ người nhận.', 'Doctors look after both people, not only the one who receives.')),
    news('n2', 'money', 'bad', ['bad', 'no', 'yes'], 0, q('“Cần thận gấp, trả mấy trăm triệu. Ai quan tâm nhắn riêng nhé.”', '“Kidney needed urgently, hundreds of millions paid. Send a private message.”'), q('Đây là rủ mua bán, luật cấm. Con không trả lời, đưa bố mẹ xem.', 'This is an offer to buy, and the law forbids it. Do not reply. Show it to your parents.')),
    news('n3', 'tract', 'no', ['no', 'bad', 'yes'], 0, q('“Ghép thận thì lúc nào cũng phải lấy hai quả thận cũ ra.”', '“In a kidney transplant the two old kidneys always have to come out.”'), q('Thường thì hai quả thận cũ vẫn để yên, trừ khi chúng gây bệnh.', 'Usually the two old kidneys stay where they are, unless they cause illness.')),
    news('n4', 'stranger', 'bad', ['yes', 'no', 'bad'], 2, q('Tài khoản lạ nhắn con: “Em cho anh nhóm máu và địa chỉ, anh kết nối ghép thận, có quà.”', 'A stranger writes to you: “Give me your blood group and address. I connect people for kidney transplants. You get a gift.”'), q('Người lạ xin thông tin của con rồi hứa quà thì đừng trả lời. Kể ngay với bố mẹ.', 'A stranger who asks for your details and promises a gift gets no reply. Tell your parents at once.')),
    news('n5', 'calendar', 'yes', ['bad', 'no', 'yes'], 2, q('“Người đã cho một quả thận nên đi khám lại mỗi năm.”', '“A person who has given a kidney should have a check-up every year.”'), q('Mỗi năm đo huyết áp, thử máu, thử nước tiểu, để biết quả còn lại vẫn khoẻ.', 'Blood pressure, blood and urine tests every year show whether the other kidney is still well.')),
    news('n6', 'family', 'no', ['yes', 'no', 'bad'], 1, q('“Anh chị em ruột thì chắc chắn hợp nhau, khỏi cần xét nghiệm.”', '“Brothers and sisters always match, so no tests are needed.”'), q('Anh chị em ruột có khi rất giống, có khi chẳng giống mấy. Phải xét nghiệm mới biết.', 'Brothers and sisters may match very well or hardly at all. Only tests can tell.'))
  ];
  var GAMES = [
    { id: 'change', task: 'b8od-t1', name: q('Sau khi cho thì sao?', 'What changes after giving?'), rule: q('Cột bên trái là lúc trước. Con đoán xem cột lúc sau cao hơn, thấp hơn hay gần bằng.', 'The left bar shows before. Guess whether the bar for after is taller, shorter or about the same.'), cases: CHANGE },
    { id: 'news', task: 'b8od-t2', name: q('Tin này thế nào?', 'What about this message?'), rule: q('Đọc từng tin rồi xếp vào một trong ba loại. Tin rủ mua bán hay xin thông tin của con là dấu hiệu xấu.', 'Read each message and put it in one of three groups. An offer to buy or sell, or a request for your details, is a bad sign.'), cases: NEWS }
  ];
  var NEED = 4;

  function big(x, y, s) { return KL.svg.t(x, y, s, s, { size: 48, weight: 800, fill: '#b45309' }); }
  function label(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || LINE }); }
  var MONEY = box(-34, -20, 68, 40, 5, '#bbf7d0', '#166534') + dot(0, 0, 11, '#ffffff', '#166534') + path('M-26,-12 h6 M20,12 h6', '#166534', 3);
  var CAL = box(-32, -30, 64, 62, 6, '#ffffff') + shape('M-32,-24 Q-32,-30 -26,-30 H26 Q32,-30 32,-24 V-12 H-32 Z', '#dc2626') + [0, 1, 2, 3, 4, 5].map(function (i) { return box(-24 + (i % 3) * 18, -4 + Math.floor(i / 3) * 16, 12, 10, 2, i === 4 ? '#fde68a' : '#e2e8f0', LINE, 1.5); }).join('');
  var DOCTOR = body('#ffffff', 'smile', '#e8b98d') + path('M-16,52 Q-14,78 2,78 Q18,78 16,52', '#1d4ed8', 4) + dot(2, 82, 6, '#cbd5e1');
  var ART = {
    one: function () { return put(82, 100, 1.5, kidney()); },
    size: function () { return put(82, 100, 1.5, kidney()) + path('M34,58 V142 M26,66 L34,56 L42,66 M26,134 L34,144 L42,134', LINE, 3); },
    liver: function () { return put(82, 100, 1.02, liver(true)); },
    tract: function () { return put(82, 90, 1.05, tract(2)); },
    total: function () { return put(56, 100, 1.05, flip(kidney())) + put(112, 100, 1.05, kidney()); },
    daily: function () { return put(82, 70, 1, body('#a7f3d0', 'smile', null, '#44403c')); },
    doctor: function () { return put(82, 72, 1, DOCTOR); },
    money: function () { return put(82, 72, 1, kidney()) + put(82, 146, 1, MONEY); },
    stranger: function () { return put(82, 72, 1, shape('M-46,92 Q-46,46 0,46 Q46,46 46,92 Z', '#94a3b8') + '<circle cx="0" cy="4" r="34" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="2.5"/>' + path('M-10,-4 Q-8,-16 2,-14 Q14,-10 2,2 V8', LINE, 5) + dot(2, 19, 2.5, LINE)); },
    calendar: function () { return put(82, 100, 1.4, CAL); },
    family: function () { return put(52, 78, 0.78, body('#bfdbfe', 'smile')) + put(116, 78, 0.78, body('#fde68a', 'smile')); }
  };
  function drawChange(c, open) {
    function bar(x, h, fill) { return '<rect class="bar" data-h="' + h + '" x="' + x + '" y="' + (144 - h) + '" width="52" height="' + h + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2.5"/>'; }
    var s = ART[c.art]() + path('M190,145 H386', LINE, 3) + bar(212, 66, '#94a3b8') + label(238, 170, 'trước', 'before');
    s += label(338, 170, 'sau', 'after', '#b45309');
    return s + (open ? '<g class="found" data-cause="' + c.cause + '">' + bar(312, AFTER[c.cause], '#f59e0b') + '</g>' : big(338, 120, '?'));
  }
  var STAMP = { yes: ['#dcfce7', '#15803d', 'M-26,2 L-8,20 L28,-20'], no: ['#fee2e2', '#b91c1c', 'M-22,-22 L22,22 M22,-22 L-22,22'], bad: ['#fef3c7', '#b45309', 'M0,-26 V6 M0,20 V24'] };
  function drawNews(c, open) {
    var s = put(8, 12, 0.88, ART[c.art]()) + S('M166,40 Q166,24 182,24 H366 Q382,24 382,40 V160 Q382,176 366,176 H182 Q166,176 166,160 V112 L150,100 L166,88 Z'), k = STAMP[c.cause];
    return s + (open ? '<g class="found" data-cause="' + c.cause + '">' + '<circle cx="274" cy="100" r="50" fill="' + k[0] + '" stroke="' + k[1] + '" stroke-width="5"/>' + put(274, 100, 1, path(k[2], k[1], 10, ' stroke-linecap="round"')) + '</g>' : big(274, 116, '?'));
  }
  function S(d) { return shape(d, '#ffffff', '#64748b', 3); }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + (c.id.charAt(0) === 'g' ? drawChange(c, open) : drawNews(c, open)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-organ-donation-w', '.b8od .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8od .wk-seg{flex-wrap:wrap}.b8od .wk-seg button{min-height:46px;min-width:48px}.b8od .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8od'), redraw = [];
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

  mount.model = { marks: marks, OUT: OUT, SAY: SAY, CHANGE: CHANGE, NEWS: NEWS, GAMES: GAMES, NEED: NEED, draw: { kidney: kidney, liver: liver, body: body, tract: tract, flip: flip, put: put, money: MONEY, calendar: CAL, doctor: DOCTOR } };
  KL.registerWidget('b8-organ-donation/giving-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
