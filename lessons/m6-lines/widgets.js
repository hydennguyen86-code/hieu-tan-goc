/* Widget for m6-lines: move M and read the lengths, then work out from three lengths where M is. */
(function (root) {
  'use strict';
  var KL = root.KL;

  function dist(P, Q) { var dx = Q.x - P.x, dy = Q.y - P.y; return Math.sqrt(dx * dx + dy * dy); }
  function isBetween(A, B, C) { return Math.abs(dist(A, B) + dist(B, C) - dist(A, C)) < 1e-6; }
  function isMidpoint(A, B, M) { return isBetween(A, M, B) && Math.abs(dist(A, M) - dist(M, B)) < 1e-6; }

  /** Place of M from the three lengths: A at (0, 0), B at (ab, 0), M on or above line AB. */
  function place(c) {
    var x = (c.ab * c.ab + c.ma * c.ma - c.mb * c.mb) / (2 * c.ab);
    return { x: x, y: Math.sqrt(Math.max(0, c.ma * c.ma - x * x)) };
  }
  function kindOf(c) { return c.ma + c.mb === c.ab ? (c.ma === c.mb ? 'mid' : 'on') : 'off'; }

  function C(ab, ma, mb) { return { ab: ab, ma: ma, mb: mb }; }
  /* Seven cards in a set: 2 midpoints, 2 on the segment nearer one end, 2 off it with MA = MB, 1 off it with MA ≠ MB.
   * Two cards of one kind never stand side by side. */
  var SETS = [
    [C(14, 7, 7), C(16, 9, 9), C(11, 8, 3), C(7, 5, 6), C(9, 2, 7), C(18, 9, 9), C(8, 7, 7)],
    [C(16, 8, 8), C(9, 12, 3), C(20, 10, 10), C(17, 13, 4), C(13, 11, 11), C(17, 6, 11), C(15, 8, 8)],
    [C(22, 11, 11), C(8, 5, 12), C(24, 12, 12), C(15, 4, 11), C(14, 12, 12), C(19, 12, 7), C(19, 10, 10)]
  ];
  var NEED = 2, TASK = { on: 'on-segment', mid: 'find-midpoint', off: 'off-line' };

  function tasksDone(state) {
    var done = [];
    if (state && state.triedOnSeg) done.push('on-segment');
    if (state && state.triedMid) done.push('find-midpoint');
    if (state && state.triedOff) done.push('off-line');
    return done;
  }
  var model = { dist: dist, isBetween: isBetween, isMidpoint: isMidpoint, tasksDone: tasksDone, place: place, kindOf: kindOf, SETS: SETS, NEED: NEED };

  var ANSWERS = {
    mid: { vi: 'Là trung điểm của AB', en: 'The midpoint of AB' },
    on: { vi: 'Trên đoạn AB, lệch về một đầu', en: 'On segment AB, nearer one end' },
    off: { vi: 'Ngoài đoạn AB', en: 'Off segment AB' }
  };

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('m6-lines-w', '.m6li .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m6li .wk-seg button,.m6li .wk-btn{min-height:46px;min-width:46px}' +
      '.m6li .wk-group{margin-top:.6rem}.m6li-slide{display:flex;gap:.4rem;align-items:center}.m6li-slide .wk-btn{font-size:1.3rem}.m6li-slide input{flex:1;min-width:120px;height:46px}');
    var st = { mode: 'move', mx: 2, my: 0, set: 0, at: 0, seen: {}, note: null, count: { on: 0, mid: 0, off: 0 }, done: {} };
    var wrap = h('div.m6li'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), now = typeof o.label === 'string' ? o.label : o.label.vi;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          if (b.was !== now) { clear(b.el).appendChild(bi(o.label)); b.was = now; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
    function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
    function f(v) { return Math.round(v * 10) / 10; }
    function seat(x, y, c) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + c + '"/>'; }
    function bar(x1, y1, x2, y2, c, w, cls) { return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + c + '" stroke-width="' + w + '"/>'; }
    var BLUE = '#1d4ed8', GREEN = '#0f766e', ORANGE = '#c2410c', RED = '#b91c1c';
    /** A, B and M to scale; s units for 1 cm, A at x0, line AB at y0. */
    function scene(ab, M, s, x0, y0) {
      var mx = x0 + M.x * s, my = y0 - M.y * s, bx = x0 + ab * s;
      return bar(x0, y0, bx, y0, BLUE, 9, 'ab') + bar(x0, y0, mx, my, '#5eead4', 4, 'ma') + bar(bx, y0, mx, my, '#fdba74', 4, 'mb') + seat(x0, y0, BLUE) + seat(bx, y0, BLUE) + seat(mx, my, RED) +
        same(f(x0), y0 + 32, 'A', BLUE) + same(f(bx), y0 + 32, 'B', BLUE) + same(f(mx), f(my - 16), 'M', RED);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['move', 'guess'], function (v) {
      return { pressed: st.mode === v, label: v === 'move' ? { vi: 'Kéo điểm M', en: 'Move point M' } : { vi: 'Đoán chỗ của M', en: 'Where is M?' } };
    }, function (v) { st.mode = v; }));

    /* ---------- moving M ---------- */
    var AB = 8, pic = S.create(400, 192, { alt: { vi: 'Đoạn thẳng AB và điểm M con đang kéo', en: 'Segment AB and the point M you are moving' } });
    pic.setAttribute('data-role', 'picture');
    var msgMove = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-move' });
    function slide(k, label, min, max) {
      var input = h('input', { type: 'range', min: String(min), max: String(max), step: '1', value: String(st[k]), 'data-k': k, 'aria-label': KL.i18n && KL.i18n.plain ? KL.i18n.plain(label) : label.vi,
        oninput: function (e) { st[k] = Number(e.target.value); render(); } });
      function step(d, sign) {
        return h('button.wk-btn', { type: 'button', 'data-step': k + ':' + d, 'aria-label': sign + ' ' + label.vi, onclick: function () { st[k] = Math.max(min, Math.min(max, st[k] + d)); render(); } }, [sign]);
      }
      redraw.push(function () { input.value = String(st[k]); });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.m6li-slide', null, [step(-1, '−'), input, step(1, '+')])]);
    }
    var panelMove = h('div', { 'data-role': 'panel-move' }, [pic,
      slide('mx', { vi: 'Đưa M sang trái, sang phải', en: 'Move M left or right' }, 1, 7),
      slide('my', { vi: 'Nâng M lên khỏi AB', en: 'Lift M off AB' }, 0, 3), msgMove]);
    wrap.appendChild(panelMove);
    function drawMove() {
      pic.innerHTML = '<rect width="400" height="192" rx="16" fill="#f8fafc"/>' + scene(AB, { x: st.mx, y: st.my }, 34, 64, 148);
      var ma = f(dist({ x: 0, y: 0 }, { x: st.mx, y: st.my })), mb = f(dist({ x: AB, y: 0 }, { x: st.mx, y: st.my })), eq = st.my ? ' ≈ ' : ' = ';
      function say(l) { function n(v) { return l === 'vi' ? String(v).replace('.', ',') : String(v); } return 'MA' + eq + n(ma) + ' cm, MB' + eq + n(mb) + ' cm. MA + MB' + eq + n(f(ma + mb)) + ' cm. AB = ' + AB + ' cm.'; }
      clear(msgMove).appendChild(bi({ vi: say('vi'), en: say('en') }));
    }

    /* ---------- where is M? ---------- */
    var picG = S.create(400, 176, { alt: { vi: 'Ba độ dài AB, MA, MB; đoán xong thì hiện chỗ của M', en: 'The lengths AB, MA, MB; the place of M shows after your guess' } });
    picG.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function used() { return SETS[st.set].every(function (_, i) { return st.seen[i]; }); }
    var panelGuess = h('div', { 'data-role': 'panel-guess' }, [
      seg('card', { vi: 'Chọn một thẻ', en: 'Pick a card' }, [0, 1, 2, 3, 4, 5, 6], function (i) {
        return { pressed: st.at === i, label: (i + 1) + (st.seen[i] ? (st.seen[i] === kindOf(SETS[st.set][i]) ? ' ✓' : ' ✗') : '') };
      }, function (i) { st.at = i; st.note = null; }),
      picG,
      seg('guess', { vi: 'M nằm ở đâu?', en: 'Where is M?' }, ['mid', 'on', 'off'], function (v) { return { pressed: st.seen[st.at] === v, label: ANSWERS[v] }; }, guess),
      h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'new-set', onclick: function () {
        if (!used()) st.note = { vi: 'Con đoán hết các thẻ này rồi hãy lấy thẻ mới.', en: 'Use up these cards before taking new ones.' };
        else { st.set = (st.set + 1) % SETS.length; st.seen = {}; st.at = 0; st.note = null; }
        render();
      } }, [bi({ vi: 'Lấy thẻ mới', en: 'New cards' })])]),
      msg]);
    wrap.appendChild(panelGuess);

    function why(c) {
      var sum = c.ma + c.mb, k = kindOf(c);
      if (k === 'off') return { vi: 'MA + MB = ' + sum + ' cm, dài hơn AB (' + c.ab + ' cm) nên M ở ngoài đoạn AB' + (c.ma === c.mb ? ', dù MA = MB.' : '.'), en: 'MA + MB = ' + sum + ' cm, longer than AB (' + c.ab + ' cm), so M is off segment AB' + (c.ma === c.mb ? ' although MA = MB.' : '.') };
      return { vi: 'MA + MB = ' + sum + ' cm, vừa đúng AB nên M ở trên đoạn AB. ' + (k === 'mid' ? 'MA = MB nên M là trung điểm.' : 'MA khác MB nên M lệch về một đầu.'),
        en: 'MA + MB = ' + sum + ' cm, exactly AB, so M is on segment AB. ' + (k === 'mid' ? 'MA = MB, so M is the midpoint.' : 'MA and MB differ, so M is nearer one end.') };
    }
    function guess(v) {
      var c = SETS[st.set][st.at], k = kindOf(c), w = why(c);
      if (st.seen[st.at]) { st.note = { vi: 'Thẻ này con đoán rồi. ' + w.vi + ' Con chọn thẻ khác nhé.', en: 'You have used this card. ' + w.en + ' Pick another card.' }; return; }
      st.seen[st.at] = v;
      if (v === k) {
        if (k !== 'off' || c.ma === c.mb) st.count[k]++;
        if (st.count[k] >= NEED) { st.done[k] = true; ctx.done(TASK[k]); }
        st.note = { vi: 'Đúng. ' + w.vi, en: 'Right. ' + w.en };
      } else {
        ['on', 'mid', 'off'].forEach(function (x) { if (!st.done[x]) st.count[x] = 0; });
        st.note = { vi: 'Chưa đúng. ' + w.vi + ' Các nhiệm vụ chưa xong được đếm lại từ đầu.', en: 'Not this time. ' + w.en + ' Unfinished tasks start counting again.' };
      }
      if (used()) st.note = { vi: st.note.vi + ' Hết thẻ rồi, con bấm “Lấy thẻ mới”.', en: st.note.en + ' No cards left: press “New cards”.' };
    }
    function drawGuess() {
      var c = SETS[st.set][st.at], out, H;
      if (!st.seen[st.at]) {
        H = 176; var s = 330 / Math.max(c.ab, c.ma, c.mb);
        out = [['AB', c.ab, BLUE], ['MA', c.ma, GREEN], ['MB', c.mb, ORANGE]].map(function (r, i) {
          var y = 46 + 53 * i, t = r[0] + ' = ' + r[1] + ' cm';
          return bar(35, y, 35 + r[1] * s, y, r[2], 6, r[0].toLowerCase()) + '<path d="M35,' + (y - 7) + ' V' + (y + 7) + ' M' + f(35 + r[1] * s) + ',' + (y - 7) + ' V' + (y + 7) + '" stroke="' + r[2] + '" stroke-width="3" fill="none"/>' + same(35, y - 13, t, r[2], 'start');
        }).join('');
      } else {
        var M = place(c), lo = Math.min(0, M.x), hi = Math.max(c.ab, M.x), k = Math.min(310 / (hi - lo), M.y ? 110 / M.y : 99);
        H = 236;
        out = scene(c.ab, M, k, 200 - (hi + lo) * k / 2, 158) + same(200, 220, 'MA + MB = ' + (c.ma + c.mb) + ', AB = ' + c.ab);
      }
      picG.setAttribute('viewBox', '0 0 400 ' + H);
      picG.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + out;
    }
    function render() {
      panelMove.hidden = st.mode !== 'move'; panelGuess.hidden = st.mode !== 'guess';
      redraw.forEach(function (g) { g(); });
      drawMove(); drawGuess();
      var c = SETS[st.set][st.at], n = st.count;
      clear(msg).appendChild(bi(st.note || (st.seen[st.at] ? why(c) : { vi: 'So MA + MB với AB rồi đoán. Số lượt đúng: ' + n.mid + ' trung điểm, ' + n.on + ' lệch một đầu, ' + n.off + ' ở ngoài mà MA = MB.',
        en: 'Compare MA + MB with AB, then guess. Right so far: ' + n.mid + ' midpoint, ' + n.on + ' nearer one end, ' + n.off + ' off AB with MA = MB.' })));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-lines/midpoint-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
