/* Widget for b8-exercise: (1) does oxygen keep up with what the muscles need, (2) go on, ease off or stop.
 * Every guess comes before its result; only the first guess of a case counts. People and bar lengths are made up. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (m|phút|giây|minutes|seconds)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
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
    ok: q('Tới kịp', 'In time'), late: q('Không kịp', 'Too slow'), back: q('Đang bù thêm', 'Catching up'),
    go: q('Tập tiếp', 'Go on'), less: q('Bớt lại', 'Ease off'), stop: q('Dừng, báo người lớn', 'Stop, tell an adult')
  };
  /* need, got: oxygen needed and delivered, made-up units used only for the length of the bars. */
  function air(id, pose, cause, need, got, opts, ask, why) { return { id: id, pose: pose, cause: cause, need: need, got: got, opts: opts, answer: opts.indexOf(cause), ask: ask, why: why }; }
  var AIR = [
    air('c1', 'walk', 'ok', 4, 4, ['late', 'ok', 'back'], q('Vy đi bộ tới trường, vừa đi vừa kể chuyện phim. Oxygen tới cơ chân Vy thế nào?', 'Vy walks to school, telling a friend about a film. How does oxygen reach the leg muscles?'), q('Còn nói chuyện được là oxygen tới đủ. Vy đi cả giờ cũng được.', 'If Vy can chat, enough oxygen is arriving. Vy could walk for an hour.')),
    air('c2', 'run', 'late', 9, 6, ['late', 'back', 'ok'], q('Tuấn bứt tốc 80 m để về đích trước bạn. Lúc sắp tới đích, oxygen tới cơ chân thế nào?', 'Tuan sprints 80 m to beat a friend. Near the finish, how does oxygen reach the leg muscles?'), q('Gắng hết sức thì tim phổi chưa đưa kịp. Cơ phải lấy thêm năng lượng kiểu không cần oxygen.', 'In an all-out effort the heart and lungs cannot keep up. Muscles add energy made without oxygen.')),
    air('c3', 'bent', 'back', 2, 5, ['back', 'late', 'ok'], q('Hoa vừa chạy ào lên tầng bốn, giờ vịn lan can thở dốc. Lúc này oxygen thế nào?', 'Hoa has just raced up to the fourth floor and is holding the rail, panting. What is the oxygen doing now?'), q('Chân đã nghỉ mà Hoa vẫn thở mạnh. Oxygen tới nhiều hơn mức cần để cơ hồi lại.', 'The legs are resting but Hoa still breathes hard. More oxygen arrives than needed, so the muscles recover.')),
    air('c4', 'walk', 'ok', 5, 5, ['late', 'back', 'ok'], q('Bà tập đi nhanh quanh công viên nửa giờ, thở hơi nhanh mà vẫn chào được mọi người. Oxygen tới cơ thế nào?', 'Grandma walks briskly round the park for half an hour, breathing a little fast but still greeting people. How does oxygen reach the muscles?'), q('Thở nhanh hơn một chút là đủ đưa thêm oxygen. Đó là vận động vừa sức.', 'Breathing a little faster brings the extra oxygen. That is a comfortable effort.')),
    air('c5', 'bent', 'back', 2, 6, ['ok', 'late', 'back'], q('Hai đội vừa kéo co xong, ai cũng chống gối thở. Lúc này oxygen thế nào?', 'Two teams have just finished a tug of war. Everyone is bent over, breathing hard. What is the oxygen doing now?'), q('Hết kéo rồi, cơ cần ít đi. Thở mạnh thêm một lúc là để hồi lại.', 'The pulling is over and muscles need less. The hard breathing goes on for a while to recover.')),
    air('c6', 'run', 'late', 10, 6, ['ok', 'late', 'back'], q('Lâm nhảy dây nhanh hết cỡ để phá kỉ lục 30 giây. Ở những giây cuối, oxygen tới cơ thế nào?', 'Lam skips rope as fast as possible for a 30 seconds record. In the last seconds, how does oxygen reach the muscles?'), q('Càng về cuối chân càng nặng vì oxygen không theo kịp. Vì vậy kỉ lục kiểu này chỉ kéo dài được chốc lát.', 'Legs get heavier near the end because oxygen cannot keep up. That is why such records are short.'))
  ];
  function sign(id, pose, cause, opts, ask, why) { return { id: id, pose: pose, cause: cause, opts: opts, answer: opts.indexOf(cause), ask: ask, why: why }; }
  var SIGNS = [
    sign('s1', 'run', 'stop', ['go', 'less', 'stop'], q('Đang đá bóng, Kiên thấy ngực đau thắt lại. Kiên nên làm gì?', 'During a football game Kien feels a tight pain in the chest. What should Kien do?'), q('Đau ngực thì không cố thêm phút nào. Đau không dứt thì gọi 115.', 'With chest pain, do not go on for another minute. If it does not pass, call 115.')),
    sign('s2', 'run', 'go', ['less', 'go', 'stop'], q('Chạy nhẹ được 5 phút, Thảo ấm người, thở nhanh hơn nhưng vẫn nói được cả câu. Thảo nên làm gì?', 'After 5 minutes of jogging Thao feels warm and breathes faster, but can still say a whole sentence. What should Thao do?'), q('Thở nhanh, ấm người là chuyện bình thường khi vận động. Nói được cả câu là vừa sức.', 'Faster breathing and feeling warm are normal. Being able to say a whole sentence means the effort is comfortable.')),
    sign('s3', 'stand', 'less', ['stop', 'less', 'go'], q('Hôm qua Bảo leo núi. Hôm nay hai đùi ê đều, đi lại vẫn được, mà lớp lại có buổi chạy. Bảo nên làm gì?', 'Bao climbed a hill yesterday. Today both thighs are sore but walking is fine, and the class is going for a run. What should Bao do?'), q('Ê đều hai bên sau một việc lạ thường tự hết sau vài hôm. Hôm nay tập nhẹ thôi cho cơ kịp sửa.', 'Even soreness on both sides after something new usually passes in a few days. Keep it light today so the muscles can repair.')),
    sign('s4', 'run', 'less', ['less', 'go', 'stop'], q('Nghỉ hè hai tháng ít vận động, buổi đầu Nhi chạy ngay như hồi trước. Nhi mệt, chỉ nói được từng tiếng, không đau ở đâu. Nhi nên làm gì?', 'After two quiet months of holiday, Nhi runs just as before on day one. Nhi is tired and can say only single words, with no pain anywhere. What should Nhi do?'), q('Người chưa quen lại. Nhi đi bộ cho đỡ mệt, mấy tuần tới tăng dần. Nghỉ rồi mà vẫn khó thở thì báo người lớn.', 'The body is out of practice. Nhi should walk until it eases and build up over weeks. If breathing is still hard after a rest, tell an adult.')),
    sign('s5', 'stand', 'stop', ['stop', 'go', 'less'], q('Nhảy xuống bậc thềm, Quang thấy cổ chân đau nhói, đứng không vững. Quang nên làm gì?', 'Jumping off a step, Quang feels a sharp pain in the ankle and cannot stand steadily. What should Quang do?'), q('Khớp đau nhói mà không đứng nổi thì phải có người khám. Đừng cố đi cho quen.', 'A sharp joint pain with trouble standing needs a check-up. Do not try to walk it off.')),
    sign('s6', 'walk', 'go', ['less', 'stop', 'go'], q('Đạp xe hết con dốc, tim Yến đập nhanh. Đi chậm hai phút, tim đập chậm lại, Yến thấy khoẻ. Yến nên làm gì?', 'At the top of a hill Yen’s heart is beating fast. After two slow minutes it calms down and Yen feels fine. What should Yen do?'), q('Tim đập nhanh khi gắng sức rồi chậm lại khi nghỉ là bình thường.', 'It is normal for the heart to speed up with effort and calm down with rest.'))
  ];
  var GAMES = [
    { id: 'air', task: 'b8ex-t1', name: q('Oxygen có kịp không?', 'Is there enough oxygen?'), rule: q('Con để ý hai điều: bạn ấy đang gắng sức tới đâu, và đang vận động hay đã dừng.', 'Look at two things: how hard the person is working, and whether they are still moving or have stopped.'), cases: AIR },
    { id: 'signs', task: 'b8ex-t2', name: q('Tập tiếp hay dừng?', 'Go on or stop?'), rule: q('Mệt, thở nhanh và ê cơ khác với đau. Con tìm xem dấu hiệu nào là bình thường, dấu hiệu nào không.', 'Being tired, breathing fast and having sore muscles are different from pain. Which signs are normal, and which are not?'), cases: SIGNS }
  ];
  var NEED = 4;

  var LINE = '#334155', INK = '#0f172a';
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function txt(x, y, vi, en, size, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: size, weight: 800, fill: fill || INK, anchor: anchor }); }
  /* Joints: head, neck, hip, two arms and two legs (elbow/hand, knee/foot). */
  var POSE = {
    walk: [[2, 0], [0, 16], [0, 58], [-14, 38, -8, 54], [14, 38, 24, 50], [14, 84, 20, 112], [-8, 86, -24, 110]],
    run: [[10, 0], [5, 16], [-4, 56], [-14, 34, -24, 20], [19, 37, 34, 25], [21, 70, 15, 100], [-16, 82, -42, 88]],
    bent: [[36, 12], [22, 22], [-10, 50], [23, 50, 13, 78], [28, 50, 18, 80], [13, 80, 2, 112], [5, 82, -10, 112]],
    stand: [[0, 0], [0, 16], [0, 58], [-14, 38, -14, 58], [14, 38, 14, 58], [-8, 85, -10, 112], [8, 85, 10, 112]]
  };
  function kid(x, y, k, pose) {
    var p = POSE[pose], n = p[1], h = p[2], e = p[0], a = [n[0], n[1] + 7];
    function limb(from, to, c, w) { return path('M' + from[0] + ',' + from[1] + ' L' + to[0] + ',' + to[1] + ' L' + to[2] + ',' + to[3], c, w); }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + limb(a, p[3], '#d8a47f', 7) + limb(h, p[6], '#334155', 10) + limb(h, p[5], '#475569', 10) + path('M' + n[0] + ',' + (n[1] + 4) + ' L' + h[0] + ',' + h[1], '#60a5fa', 19) + limb(a, p[4], '#f0bd97', 7) +
      '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="14" fill="#f5c9a3" stroke="' + LINE + '" stroke-width="2"/><path d="M' + (e[0] - 14) + ',' + (e[1] - 1) + ' a14,14 0 0 1 28,0 Q' + e[0] + ',' + (e[1] - 9) + ' ' + (e[0] - 14) + ',' + (e[1] - 1) + ' Z" fill="#292524"/></g>';
  }
  /* After the guess: two bars, oxygen needed and oxygen delivered (15 px a unit). */
  function drawAir(c) {
    return '<g class="found" data-cause="' + c.cause + '"><rect class="need" x="222" y="40" width="' + c.need * 15 + '" height="32" rx="6" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/><rect class="got" x="222" y="112" width="' + c.got * 15 + '" height="32" rx="6" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2.5"/></g>' +
      txt(212, 64, 'cần', 'need', 22, '#9a3412', 'end') + txt(212, 136, 'tới', 'arrives', 22, '#1d4ed8', 'end');
  }
  /* After the guess: a sign. Shape and mark say it without colour. */
  function drawSign(c) {
    var s = c.cause === 'go' ? '<circle cx="290" cy="102" r="50" fill="#22c55e" stroke="#14532d" stroke-width="4"/>' + path('M264,102 H314 M296,82 L316,102 296,122', '#ffffff', 9)
      : c.cause === 'less' ? '<path d="M290,46 L350,150 H230 Z" fill="#facc15" stroke="#713f12" stroke-width="4"/>' + path('M290,84 V130 M274,116 L290,132 306,116', '#713f12', 8)
        : '<path d="M269,52 H311 L340,81 V123 L311,152 H269 L240,123 V81 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="4"/>' + path('M266,102 H314', '#ffffff', 14);
    return '<g class="found" data-cause="' + c.cause + '">' + s + '</g>';
  }
  function draw(c, open) { return '<rect width="400" height="204" rx="16" fill="#f8fafc"/>' + path('M20,176 H150', '#94a3b8', 3) + kid(84, 44, 1.15, c.pose) + (!open ? txt(290, 120, '?', '?', 48, '#b45309') : c.id.charAt(0) === 'c' ? drawAir(c) : drawSign(c)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-exercise-w', '.b8ex .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ex .wk-seg{flex-wrap:wrap}.b8ex .wk-seg button{min-height:46px;min-width:48px}.b8ex .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ex'), redraw = [];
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

  mount.model = { marks: marks, CHOICES: CHOICES, AIR: AIR, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-exercise/muscle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
