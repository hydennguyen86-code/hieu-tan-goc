/* Widget for b8-addiction: (1) a model of the "do it again" signal: dots of dopamine and open receivers, (2) what kind of pressure a sentence uses.
 * Every guess comes before its result; only the first guess of a case counts. The numbers of dots and receivers are a model, not measurements. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#0f172a', LINE = '#334155', GREEN = '#166534', AMBER = '#d97706', RED = '#b91c1c';
  function q(vi, en) { return { vi: vi, en: en }; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }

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

  var LEVELS = { low: q('Dưới mức thường', 'Below the usual'), same: q('Ngang mức thường', 'At the usual level'), high: q('Trên mức thường', 'Above the usual') };
  var KINDS = { crowd: q('Làm con sợ lẻ loi', 'Fear of being left out'), less: q('Nói cho bớt đáng sợ', 'Making it sound harmless'), dare: q('Khích cho con tự ái', 'A dare to your pride') };
  /* dots: dopamine let out; gates: open receivers out of 8; the everyday level is 4 dots x 8 receivers */
  var SIGNALS = [
    { id: 's1', dots: 8, gates: 8, sub: true, opts: ['high', 'low', 'same'], answer: 0, ask: q('Não chưa từng gặp chất gây nghiện. Lần này chất ấy làm tế bào thả 8 chấm, cả 8 cổng còn mở. Tín hiệu ở mức nào?', 'This brain has never met an addictive substance. Now one makes the cell let out 8 dots, and all 8 receivers are open. Where is the signal?'), why: q('Số chấm gấp đôi mà cổng vẫn đủ, nên tín hiệu mạnh gấp đôi mức thường.', 'Twice the dots with all receivers open, so the signal is twice the usual.') },
    { id: 's2', dots: 4, gates: 4, opts: ['high', 'same', 'low'], answer: 2, ask: q('Não đã bớt còn 4 cổng mở. Hôm nay không có chất gây nghiện, tế bào thả 4 chấm như bình thường. Tín hiệu ở mức nào?', 'The brain has cut down to 4 open receivers. Today there is no substance, and the cell lets out 4 dots as normal. Where is the signal?'), why: q('Chấm như cũ nhưng cổng chỉ còn một nửa, nên tín hiệu cũng chỉ còn một nửa.', 'The dots are the same but only half the receivers are open, so the signal is halved.') },
    { id: 's3', dots: 8, gates: 4, sub: true, opts: ['low', 'high', 'same'], answer: 2, ask: q('Não còn 4 cổng mở. Chất gây nghiện làm tế bào thả 8 chấm. Tín hiệu ở mức nào?', 'The brain has 4 open receivers. The substance makes the cell let out 8 dots. Where is the signal?'), why: q('Chấm gấp đôi, cổng còn một nửa, hai thứ bù nhau. Có chất ấy mà não chỉ vừa bằng người thường.', 'Twice the dots, half the receivers: they cancel out. Even with the substance, this brain only reaches the usual level.') },
    { id: 's4', dots: 4, gates: 6, opts: ['same', 'low', 'high'], answer: 1, ask: q('Não mới bớt còn 6 cổng mở. Không có chất gây nghiện, tế bào thả 4 chấm. Tín hiệu ở mức nào?', 'The brain has just cut down to 6 open receivers. Without the substance the cell lets out 4 dots. Where is the signal?'), why: q('Mới mất 2 cổng mà tín hiệu của ngày thường đã yếu đi.', 'Only 2 receivers are lost, yet the signal on an ordinary day is already weaker.') },
    { id: 's5', dots: 8, gates: 6, sub: true, opts: ['same', 'high', 'low'], answer: 1, ask: q('Não còn 6 cổng mở. Chất gây nghiện làm tế bào thả 8 chấm. Tín hiệu ở mức nào?', 'The brain has 6 open receivers. The substance makes the cell let out 8 dots. Where is the signal?'), why: q('Vẫn trên mức thường, nhưng đã thấp hơn lúc còn đủ 8 cổng.', 'Still above the usual, but lower than when all 8 receivers were open.') },
    { id: 's6', dots: 4, gates: 8, opts: ['same', 'low', 'high'], answer: 0, ask: q('Người này ngừng dùng chất gây nghiện đã lâu, trong mô hình 8 cổng đều mở lại. Tế bào thả 4 chấm. Tín hiệu ở mức nào?', 'This person stopped long ago, and in the model all 8 receivers are open again. The cell lets out 4 dots. Where is the signal?'), why: q('Đủ cổng thì tín hiệu ngày thường trở lại. Não thật hồi phục chậm, và có người giúp thì dễ hơn.', 'With all receivers back, the everyday signal returns. A real brain recovers slowly, and help makes it easier.') }
  ];
  var TALK = [
    { id: 't1', kind: 'less', opts: ['crowd', 'less', 'dare'], answer: 1, ask: q('“Loại này có vị trái cây nên lành lắm.” Câu này gây sức ép bằng cách nào?', '“This one is fruit-flavoured, so it’s gentle.” How does this sentence press you?'), why: q('Mùi trái cây không làm mất nicotine. Con có thể đáp: “Thơm thì vẫn là thuốc lá.”', 'A fruity smell does not take away nicotine. You could say, “It smells nice, but it’s still tobacco.”') },
    { id: 't2', kind: 'crowd', opts: ['crowd', 'dare', 'less'], answer: 0, ask: q('“Nhóm mình ai cũng có một cái, còn mỗi cậu.” Câu này gây sức ép bằng cách nào?', '“Everyone in our group has one except you.” How does this sentence press you?'), why: q('Người nói muốn con thấy mình đứng ngoài nhóm. Con thử tự hỏi: “ai cũng” là bao nhiêu người thật?', 'The speaker wants you to feel outside the group. Ask yourself: how many people is “everyone” really?') },
    { id: 't3', kind: 'dare', opts: ['dare', 'less', 'crowd'], answer: 0, ask: q('“Lớp 8 rồi mà nhát thế, không dám à?” Câu này gây sức ép bằng cách nào?', '“You’re in grade 8 and still a chicken? Don’t you dare?” How does this sentence press you?'), why: q('Người nói đánh vào lòng tự ái. Dám nói không trước mặt bạn bè mới cần can đảm.', 'The speaker pokes at your pride. Saying no in front of friends is what takes courage.') },
    { id: 't4', kind: 'dare', opts: ['less', 'crowd', 'dare'], answer: 2, ask: q('“Cạn cốc này mới là người lớn.” Câu này gây sức ép bằng cách nào?', '“Empty this glass and you’re a grown-up.” How does this sentence press you?'), why: q('Đó là lời thách. Một cốc bia không làm ai lớn hơn, tự quyết định cho mình thì có.', 'It is a dare. A glass of beer makes no one older; deciding for yourself does.') },
    { id: 't5', kind: 'crowd', opts: ['less', 'dare', 'crowd'], answer: 2, ask: q('“Cậu không uống thì cả bàn mất vui, chẳng ai chơi với cậu nữa.” Câu này gây sức ép bằng cách nào?', '“If you don’t drink, you spoil the party and no one will hang out with you.” How does this sentence press you?'), why: q('Người nói đem tình bạn ra doạ. Bạn thật vẫn chơi với con khi con uống nước lọc.', 'The speaker uses friendship as a threat. Real friends still like you when you drink water.') },
    { id: 't6', kind: 'less', opts: ['dare', 'less', 'crowd'], answer: 1, ask: q('“Có chút xíu cồn thôi, như nước ngọt ấy mà.” Câu này gây sức ép bằng cách nào?', '“There’s only a tiny bit of alcohol, it’s like a soft drink.” How does this sentence press you?'), why: q('Câu này làm ethanol nghe như vô hại. Não đang lớn thì không có mức nào là cần thử.', 'It makes ethanol sound harmless. A growing brain needs no amount of it.') }
  ];
  var GAMES = [
    { id: 'signal', task: 'b8ad-t1', name: q('Tín hiệu trong não', 'Signals in the brain'), names: LEVELS, rule: q('Mức thường là khi tế bào thả 4 chấm và 8 cổng đều mở. Nhiều chấm thì tín hiệu mạnh lên, ít cổng thì tín hiệu yếu đi. Hình thoi tím là chất gây nghiện.', 'The usual level is 4 dots with all 8 receivers open. More dots make the signal stronger, fewer receivers make it weaker. Purple diamonds are the addictive substance.'), cases: SIGNALS },
    { id: 'talk', task: 'b8ad-t2', name: q('Nhận ra lời rủ', 'Spot the pressure'), names: KINDS, rule: q('Người rủ hay dùng ba cách: làm con sợ lẻ loi, nói cho bớt đáng sợ, hoặc khích cho con tự ái. Biết người ta đang dùng cách nào thì dễ từ chối hơn.', 'People often press in three ways: making you fear being left out, making it sound harmless, or daring your pride. Spotting which one makes it easier to say no.'), cases: TALK }
  ];
  var NEED = 4;

  /* A model, not anatomy. o.dots: how much the sending cell lets out; o.gates: open receivers out of 8; o.sub: an addictive substance is there.
   * Signal = dots x gates / 8; the dashed line is the everyday level, 4. */
  function level(o) { return o.dots * o.gates / 8; }
  function meter(x, bottom, v, hide) {
    var s = '<rect x="' + (x - 19) + '" y="' + (bottom - 136) + '" width="38" height="136" rx="4" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>';
    if (hide) return s + S.t(x, bottom - 24, '?', '?', { size: 24, weight: 800, fill: INK });
    return s + '<rect class="signal" data-v="' + v + '" x="' + (x - 14) + '" y="' + (bottom - 2 - 16 * v) + '" width="28" height="' + 16 * v + '" fill="' + AMBER + '"/>' + path('M' + (x - 28) + ',' + (bottom - 66) + ' H' + (x + 28), INK, 3, ' class="usual" stroke-dasharray="7 4"');
  }
  function synapse(o) {
    var s = '<rect x="18" y="24" width="82" height="152" rx="26" fill="#fef3c7" stroke="' + LINE + '" stroke-width="3"/><rect x="236" y="24" width="66" height="152" rx="18" fill="#dbeafe" stroke="' + LINE + '" stroke-width="3"/>';
    for (var k = 0; k < 6; k++) s += '<circle cx="' + (46 + 27 * (k % 2)) + '" cy="' + (62 + 36 * Math.floor(k / 2)) + '" r="7" fill="#ffffff" stroke="' + AMBER + '" stroke-width="3"/>';
    if (o.sub) for (k = 0; k < 3; k++) s += '<rect class="sub" x="90" y="' + (48 + 42 * k) + '" width="17" height="17" transform="rotate(45 98.5 ' + (56.5 + 42 * k) + ')" fill="#6d28d9" stroke="#ffffff" stroke-width="2"/>';
    for (k = 0; k < o.dots; k++) s += '<circle class="dot" cx="' + (o.dots > 4 ? 138 + 38 * (k % 2) : 157) + '" cy="' + (48 + 34 * (o.dots > 4 ? Math.floor(k / 2) : k)) + '" r="8" fill="' + AMBER + '"/>';
    var shut = o.gates === 8 ? [] : o.gates === 6 ? [2, 5] : [1, 3, 4, 6];
    for (k = 0; k < 8; k++) {
      var y = 39 + 17.5 * k;
      s += shut.indexOf(k) < 0 ? '<rect class="gate" x="214" y="' + (y - 5) + '" width="26" height="10" rx="4" fill="' + GREEN + '"/>' : '<rect class="shut" x="214" y="' + (y - 5) + '" width="26" height="10" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    return s + (o.bare ? '' : S.arrow(307, 100, 323, 100, LINE)) + meter(358, 176, level(o), o.hide);
  }
  function bust(cx, cy, shirt, hair) {
    return '<path d="M' + (cx - 34) + ',' + (cy + 58) + ' Q' + (cx - 30) + ',' + (cy + 28) + ' ' + cx + ',' + (cy + 26) + ' Q' + (cx + 30) + ',' + (cy + 28) + ' ' + (cx + 34) + ',' + (cy + 58) + ' Z" fill="' + shirt + '" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="' + cx + '" cy="' + cy + '" r="26" fill="#fed7aa" stroke="' + LINE + '" stroke-width="2.5"/><path d="M' + (cx - 26) + ',' + (cy - 2) + ' Q' + (cx - 22) + ',' + (cy - 32) + ' ' + cx + ',' + (cy - 31) + ' Q' + (cx + 22) + ',' + (cy - 32) + ' ' + (cx + 26) + ',' + (cy - 2) + ' Q' + cx + ',' + (cy - 26) + ' ' + (cx - 26) + ',' + (cy - 2) + ' Z" fill="' + hair + '"/><circle cx="' + (cx - 9) + '" cy="' + (cy + 3) + '" r="3" fill="' + INK + '"/><circle cx="' + (cx + 9) + '" cy="' + (cy + 3) + '" r="3" fill="' + INK + '"/>' + path('M' + (cx - 7) + ',' + (cy + 14) + ' h14', INK, 2.5);
  }
  /* the picture in the bubble: a crowd and one apart; a warning sign half rubbed out; a flag on steps */
  function sign(kind) {
    var s = '', k;
    if (kind === 'crowd') { for (k = 0; k < 4; k++) s += '<circle cx="' + (146 + 24 * k) + '" cy="52" r="8" fill="#1d4ed8"/>' + path('M' + (137 + 24 * k) + ',80 q9,-22 18,0', '#1d4ed8', 6); return '<g class="sign" data-k="crowd">' + s + '<circle cx="258" cy="52" r="8" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + path('M249,80 q9,-22 18,0', LINE, 3) + '</g>'; }
    if (kind === 'less') return '<g class="sign" data-k="less">' + path('M200,36 L232,86 H168 Z', RED, 4, ' stroke-dasharray="6 5"') + path('M200,54 V68 M200,75 V79', RED, 5) + path('M160,40 L240,82', '#64748b', 7) + '</g>';
    return '<g class="sign" data-k="dare">' + path('M150,86 H176 V72 H202 V58 H228 V44 H246', LINE, 4) + path('M236,44 V24', LINE, 3) + '<path d="M236,24 l22,7 l-22,7 z" fill="' + RED + '"/></g>';
  }
  function draw(c, open) {
    var s = '<rect width="400" height="200" rx="16" fill="#f8fafc"/>';
    if (c.dots) return s + synapse({ dots: c.dots, gates: c.gates, sub: c.sub, hide: !open });
    return s + bust(62, 128, '#fca5a5', '#7c2d12') + bust(338, 128, '#93c5fd', '#1e293b') + '<path d="M130,14 H270 Q284,14 284,28 V88 Q284,102 270,102 H146 L104,122 L118,96 Q116,92 116,88 V28 Q116,14 130,14 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + (open ? sign(c.kind) : S.t(200, 68, '?', '?', { size: 30, weight: 800, fill: INK }));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-addiction-w', '.b8ad .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ad .wk-seg{flex-wrap:wrap}.b8ad .wk-seg button{min-height:46px;min-width:48px}.b8ad .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ad'), redraw = [];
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
    var pic = KL.svg.create(400, 200, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: GAMES[st.game].names[now().opts[i]] };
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
      var told = join(join(GAMES[g].names[c.opts[c.answer]], q('. ', '. ')), c.why);
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), told) : join(told, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), told), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, LEVELS: LEVELS, KINDS: KINDS, SIGNALS: SIGNALS, TALK: TALK, GAMES: GAMES, NEED: NEED, level: level };
  KL.registerWidget('b8-addiction/signal-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
