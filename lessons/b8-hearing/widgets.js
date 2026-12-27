/* Widget for b8-hearing: (1) which part of the ear stops the sound, (2) which ear hears a bell first, seen from above.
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

  var NAMES = { outer: q('Tai ngoài', 'Outer ear'), middle: q('Tai giữa', 'Middle ear'), inner: q('Tai trong', 'Inner ear'), left: q('Tai trái trước', 'Left ear first'), right: q('Tai phải trước', 'Right ear first'), same: q('Hai tai cùng lúc', 'Both together') };
  /* stop: place of the red cross in the picture */
  var STUCK = [
    { id: 's1', opts: ['outer', 'inner', 'middle'], answer: 0, stop: 146, ask: q('Ráy tai đóng thành một nút, bịt kín ống tai. Âm bị chặn ở phần nào?', 'Earwax has formed a plug that fills the ear canal. Which part stops the sound?'), why: q('Ống tai thuộc tai ngoài. Màng nhĩ vẫn lành nhưng chỉ rung rất yếu.', 'The canal belongs to the outer ear. The eardrum is fine but shakes only weakly.') },
    { id: 's2', opts: ['inner', 'outer', 'middle'], answer: 2, stop: 246, ask: q('Chiếc xương con cuối cùng bị dính cứng, không đẩy được cửa sổ bầu dục. Âm bị chặn ở phần nào?', 'The last of the small bones is stuck and cannot push the oval window. Which part stops the sound?'), why: q('Ba xương con nằm trong tai giữa. Màng nhĩ rung mà lực không truyền tiếp được.', 'The three bones sit in the middle ear. The eardrum shakes, but the push is not passed on.') },
    { id: 's3', opts: ['middle', 'outer', 'inner'], answer: 2, stop: 312, ask: q('Màng nhĩ và xương con rung tốt. Dịch cũng gợn sóng, nhưng nhiều túm lông đã xẹp. Âm bị chặn ở phần nào?', 'The eardrum and the bones shake well. The fluid ripples too, but many hair tufts are flat. Which part stops the sound?'), why: q('Các túm lông nằm trong ốc tai, thuộc tai trong. Gợn sóng không đổi được thành xung thần kinh.', 'The tufts are in the cochlea, in the inner ear. The ripples cannot become nerve signals.') },
    { id: 's4', opts: ['middle', 'outer', 'inner'], answer: 1, stop: 146, ask: q('Bơi xong, một ít nước còn đọng trước màng nhĩ. Âm bị cản ở phần nào?', 'After swimming, a little water is still sitting in front of the eardrum. Which part holds back the sound?'), why: q('Trước màng nhĩ là ống tai, thuộc tai ngoài. Con nghiêng đầu cho nước tự chảy ra.', 'In front of the eardrum is the canal, part of the outer ear. Tilt your head and let the water run out.') },
    { id: 's5', opts: ['outer', 'inner', 'middle'], answer: 1, stop: 312, ask: q('Xương con đẩy cửa sổ bầu dục đều đặn, thế mà dây thần kinh không nhận được xung nào. Chỗ hỏng ở phần nào?', 'The small bones push the oval window steadily, yet the nerve gets no signals. Which part has the trouble?'), why: q('Rung động đã qua tai ngoài và tai giữa. Chỉ còn ốc tai chưa làm xong việc của nó.', 'The vibration has passed the outer and middle ear. Only the cochlea has not done its job.') },
    { id: 's6', opts: ['middle', 'outer', 'inner'], answer: 0, stop: 222, ask: q('Phía sau màng nhĩ đầy dịch đặc, ba xương con khó rung. Âm bị cản ở phần nào?', 'Thick fluid fills the space behind the eardrum, and the three bones can hardly move. Which part holds back the sound?'), why: q('Khoang sau màng nhĩ là tai giữa. Bình thường ở đó chỉ có không khí.', 'The space behind the eardrum is the middle ear. Normally it holds only air.') }
  ];
  /* face, bell: directions in the picture, in degrees clockwise from the top */
  var FIRST = [
    { id: 'd1', face: 90, bell: 0, opts: ['same', 'right', 'left'], answer: 2, ask: q('Bạn này nhìn sang phải của hình. Chuông ở phía trên hình. Tai nào nghe chuông trước?', 'This child looks towards the right of the picture. The bell is at the top. Which ear hears it first?'), why: q('Nhìn sang phải hình thì tai trái quay lên trên, về phía chuông.', 'Facing right, the child’s left ear points up, towards the bell.') },
    { id: 'd2', face: 0, bell: 180, opts: ['same', 'left', 'right'], answer: 0, ask: q('Bạn này nhìn lên phía trên hình. Chuông ở ngay phía dưới. Tai nào nghe chuông trước?', 'This child looks towards the top of the picture. The bell is straight below. Which ear hears it first?'), why: q('Chuông ở ngay sau lưng nên cách hai tai bằng nhau.', 'The bell is straight behind, equally far from both ears.') },
    { id: 'd3', face: 0, bell: 50, opts: ['right', 'same', 'left'], answer: 0, ask: q('Bạn này nhìn lên phía trên hình. Chuông ở góc trên bên phải. Tai nào nghe chuông trước?', 'This child looks towards the top. The bell is in the top right corner. Which ear hears it first?'), why: q('Chuông ở chếch bên phải nên tai phải gần hơn.', 'The bell is off to the right, so the right ear is nearer.') },
    { id: 'd4', face: 180, bell: 270, opts: ['left', 'right', 'same'], answer: 1, ask: q('Bạn này nhìn xuống phía dưới hình. Chuông ở bên trái hình. Tai nào nghe chuông trước?', 'This child looks towards the bottom. The bell is on the left of the picture. Which ear hears it first?'), why: q('Bạn ấy quay mặt xuống nên bên trái của hình lại là bên phải của bạn ấy.', 'Facing down, the left of the picture is the child’s right side.') },
    { id: 'd5', face: 270, bell: 270, opts: ['left', 'same', 'right'], answer: 1, ask: q('Bạn này nhìn sang trái của hình. Chuông cũng ở bên trái hình. Tai nào nghe chuông trước?', 'This child looks towards the left. The bell is on the left too. Which ear hears it first?'), why: q('Chuông ở ngay trước mặt nên cách hai tai bằng nhau.', 'The bell is straight ahead, equally far from both ears.') },
    { id: 'd6', face: 270, bell: 180, opts: ['same', 'right', 'left'], answer: 2, ask: q('Bạn này nhìn sang trái của hình. Chuông ở phía dưới hình. Tai nào nghe chuông trước?', 'This child looks towards the left. The bell is at the bottom. Which ear hears it first?'), why: q('Nhìn sang trái hình thì tai trái quay xuống dưới, về phía chuông.', 'Facing left, the child’s left ear points down, towards the bell.') }
  ];
  var GAMES = [
    { id: 'stuck', task: 'b8hr-t1', name: q('Nghẽn ở đâu', 'Where is it stuck'), rule: q('Từ trái sang: tai ngoài màu cam, tai giữa màu vàng, tai trong màu xanh. Âm đi từ trái sang phải.', 'From the left: outer ear in orange, middle ear in yellow, inner ear in blue. Sound goes from left to right.'), cases: STUCK },
    { id: 'first', task: 'b8hr-t2', name: q('Tai nào nghe trước', 'Which ear hears first'), rule: q('Hình nhìn từ trên xuống đỉnh đầu. Mũi chỉ về phía bạn ấy đang nhìn. Tai nào gần chuông hơn thì nghe trước.', 'You look down on the top of a head. The nose shows where the child is looking. The ear nearer to the bell hears it first.'), cases: FIRST }
  ];
  var NEED = 4;

  var RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BONE = '#92400e', WAVE = '#0369a1';
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }

  /* Sound waves going right: k curved lines, the last one the palest. */
  function waves(x, cy, h, k, color) { var s = ''; for (var i = 0; i < k; i++) s += path('M' + (x + i * 13) + ',' + (cy - h) + ' Q' + (x + 9 + i * 13) + ',' + cy + ' ' + (x + i * 13) + ',' + (cy + h), color || WAVE, 3.5); return s; }
  /* Snail shell of the cochlea, 2.5 turns, centre (cx, cy). */
  function snail(cx, cy, r, dead) {
    var p = [];
    for (var i = 0; i <= 100; i++) { var a = Math.PI + i / 100 * 5 * Math.PI, rr = r * (1 - 0.86 * i / 100); p.push(n1(cx + rr * Math.cos(a)) + ',' + n1(cy + rr * Math.sin(a))); }
    return ['#0e7490', dead ? '#cbd5e1' : '#a5f3fc'].map(function (c, k) { return '<polyline class="snail" points="' + p.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="' + (k ? 9 : 14) + '" stroke-linejoin="round"/>'; }).join('');
  }
  /* The ear cut open. o.wax: plug in the canal; o.fluid: fluid in the middle ear; o.shut: Eustachian tube swollen shut. The middle line is y = 100. */
  function ear(o) {
    o = o || {};
    var s = '<path d="M76,34 C34,10 8,52 14,98 C18,138 40,170 62,170 C80,170 84,150 78,132 L78,66 Z" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/>' + path('M66,54 C40,42 28,70 32,98 C36,126 48,142 60,144', '#c2410c', 3);
    s += path('M228,140 Q236,176 280,186', '#c2410c', o.shut ? 20 : 16) + path('M228,140 Q236,176 280,186', o.shut ? '#fdba74' : '#fff7ed', o.shut ? 14 : 9);
    s += '<rect class="canal" x="74" y="82" width="110" height="36" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>';
    s += '<rect class="middle" x="186" y="58" width="78" height="86" rx="16" fill="' + (o.fluid ? '#bae6fd' : '#fef9c3') + '" stroke="' + LINE + '" stroke-width="3"/>';
    s += path('M184,76 Q194,100 184,124', RED, 6);
    s += path('M190,102 L204,78 M216,80 L226,100 M226,100 L238,90 H250 M226,100 L238,110 H250 M250,88 V112', BONE, 5) + '<circle cx="206" cy="76" r="8" fill="#fde68a" stroke="' + BONE + '" stroke-width="3"/><circle cx="218" cy="77" r="7" fill="#fde68a" stroke="' + BONE + '" stroke-width="3"/>';
    s += snail(312, 100, 44, o.dead) + path('M263,86 V114', BLUE, 7) + path('M334,140 Q352,158 392,150', '#eab308', 9);
    if (o.wax) s += '<ellipse class="wax" cx="146" cy="100" rx="24" ry="17" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>';
    return s;
  }

  function at(deg, r) { var a = deg * Math.PI / 180; return [n1(200 + r * Math.sin(a)), n1(116 - r * Math.cos(a))]; }
  /** Places of the two ears and the bell in the picture seen from above. */
  function plan(c) { return { left: at(c.face - 90, 42), right: at(c.face + 90, 42), bell: at(c.bell, 94), nose: at(c.face, 57) }; }
  function drawStuck(c, open) {
    var s = '<g transform="translate(0 16)"><rect x="4" y="6" width="178" height="188" rx="10" fill="#ffedd5"/><rect x="184" y="6" width="80" height="188" rx="10" fill="#fef9c3"/><rect x="266" y="6" width="130" height="188" rx="10" fill="#e0f2fe"/>' + ear() + waves(20, 100, 11, 2);
    if (!open) return s + '</g>';
    if (c.stop > 160) s += waves(96, 100, 11, 5);
    return s + '<circle class="stop" cx="' + c.stop + '" cy="100" r="19" fill="#ffffff" stroke="' + RED + '" stroke-width="4"/>' + path('M' + (c.stop - 8) + ',92 l16,16 M' + (c.stop + 8) + ',92 l-16,16', RED, 5) + '</g>';
  }
  function drawFirst(c, open) {
    var p = plan(c), b = p.bell, a = at(c.face - 14, 38), z = at(c.face + 14, 38), s = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    ['left', 'right'].forEach(function (k) { s += '<circle class="ear-' + k + '" cx="' + p[k][0] + '" cy="' + p[k][1] + '" r="10" fill="#fdba74" stroke="' + LINE + '" stroke-width="3"/>'; });
    s += '<path d="M' + a + ' L' + p.nose + ' L' + z + ' Z" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/><circle cx="200" cy="116" r="38" fill="#1e293b"/>';
    s += '<circle class="bell" cx="' + b[0] + '" cy="' + b[1] + '" r="13" fill="#facc15" stroke="' + BONE + '" stroke-width="3"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="4" fill="' + BONE + '"/>';
    if (open) (c.opts[c.answer] === 'left' ? ['right', 'left'] : ['left', 'right']).forEach(function (k) {   // the winning way on top
      var o = k === 'left' ? 'right' : 'left', d = Math.hypot(b[0] - p[k][0], b[1] - p[k][1]), e = Math.hypot(b[0] - p[o][0], b[1] - p[o][1]), near = d < e + 0.5;
      s += '<path class="way-' + k + '" data-near="' + near + '" d="M' + b + ' L' + p[k] + '" fill="none" stroke="' + (near ? '#16a34a' : '#94a3b8') + '" stroke-width="' + (near ? 6 : 4) + '"' + (near ? '' : ' stroke-dasharray="8 6"') + '/>';
    });
    return s;
  }
  function draw(c, open) { return c.face === undefined ? drawStuck(c, open) : drawFirst(c, open); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-hearing-w', '.b8hr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8hr .wk-seg{flex-wrap:wrap}.b8hr .wk-seg button{min-height:46px;min-width:48px}.b8hr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8hr'), redraw = [];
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
    var pic = KL.svg.create(400, 232, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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
      return { pressed: !!s && s.pick === i, label: NAMES[now().opts[i]] };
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

  mount.model = { marks: marks, NAMES: NAMES, STUCK: STUCK, FIRST: FIRST, GAMES: GAMES, NEED: NEED, plan: plan };
  KL.registerWidget('b8-hearing/ear-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
