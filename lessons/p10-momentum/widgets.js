/* Widget for p10-momentum: (1) which cart has more momentum, (2) change of momentum, force and speed in a hit.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from momentum() and found().
 * Frame copied from p10-energy. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg·m\/s|N·m|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  var WHO = [q('Xe A', 'Cart A'), q('Xe B', 'Cart B'), q('Bằng nhau', 'Equal')];
  /** Two carts: a and b are [mass in kg, speed in m/s]. */
  function duel(id, a, b, answer, ask, why) { return { id: id, game: 'duel', a: a, b: b, opts: WHO, answer: answer, ask: ask, why: why }; }
  var DUELS = [
    duel('j1', [10, 1], [2, 3], 0, q('Xe A nặng mà chậm, xe B nhẹ mà nhanh.', 'A is heavy and slow, B light and fast.'), q('10 × 1 = 10, còn 2 × 3 = 6.', '10 × 1 = 10, but 2 × 3 = 6.')),
    duel('j2', [4, 3], [6, 2], 2, q('Xe B nặng hơn, xe A nhanh hơn.', 'B is heavier, A is faster.'), q('4 × 3 = 6 × 2. Khối lượng bù cho vận tốc.', '4 × 3 = 6 × 2. Mass makes up for speed.')),
    duel('j3', [5, 4], [10, 2], 2, q('Xe B nặng gấp đôi, xe A nhanh gấp đôi.', 'B has twice the mass, A twice the speed.'), q('Cả hai cùng ra 20.', 'Both come to 20.')),
    duel('j4', [8, 1], [3, 4], 1, q('Xe A nặng hơn hẳn.', 'A is far heavier.'), q('8 × 1 = 8, còn 3 × 4 = 12. Nặng hơn chưa chắc thắng.', '8 × 1 = 8, but 3 × 4 = 12. Heavier need not win.')),
    duel('j5', [2, 5], [4, 3], 1, q('Xe A nhanh hơn hẳn.', 'A is far faster.'), q('2 × 5 = 10, còn 4 × 3 = 12.', '2 × 5 = 10, but 4 × 3 = 12.')),
    duel('j6', [6, 3], [1, 9], 0, q('Xe B nhanh gấp ba xe A.', 'B is three times as fast as A.'), q('6 × 3 = 18, còn 1 × 9 = 9.', '6 × 3 = 18, but 1 × 9 = 9.'))
  ];
  /** A hit on a ball of mass m: speed before u, after v (right is positive), lasting t seconds; want: dp, F or v. */
  function hit(id, o, keys, answer, ask, why) { var U = { dp: 'kg·m/s', F: 'N', v: 'm/s' }[o.want]; return { id: id, game: 'hit', m: o.m, u: o.u, v: o.v, t: o.t || 0, want: o.want, keys: keys, opts: keys.map(function (n) { var d = dec(n); return q(d.vi + ' ' + U, d.en + ' ' + U); }), answer: answer, ask: ask, why: why }; }
  var HITS = [
    hit('k1', { m: 1, u: 0, v: 6, want: 'dp' }, [5, 7, 6], 2, q('Bóng 1 kg đang nằm yên, bị đá thành 6 m/s. Động lượng đổi bao nhiêu?', 'A 1 kg ball at rest is kicked to 6 m/s. By how much does its momentum change?'), q('Từ 0 lên 1 × 6.', 'From 0 up to 1 × 6.')),
    hit('k2', { m: 1, u: 4, v: 0, want: 'dp' }, [4, 0, 8], 0, q('Bóng 1 kg bay 4 m/s, bị bắt dính. Độ lớn phần thay đổi?', 'A 1 kg ball at 4 m/s is caught. How large is the change?'), q('Từ 4 về 0.', 'From 4 down to 0.')),
    hit('k3', { m: 1, u: 4, v: -4, want: 'dp' }, [8, 0, 4], 0, q('Bóng 1 kg bay 4 m/s, bật ngược lại 4 m/s. Độ lớn phần thay đổi?', 'A 1 kg ball at 4 m/s bounces straight back at 4 m/s. How large is the change?'), q('Từ +4 sang −4: phải qua 0 rồi đi tiếp thêm 4.', 'From +4 to −4: down to 0 and then 4 more.')),
    hit('k4', { m: 1, u: 4, v: -4, t: 0.1, want: 'F' }, [0.8, 80, 8], 1, q('Cú bật ấy kéo dài 0,1 s. Lực trung bình là bao nhiêu?', 'That bounce lasts 0.1 s. What is the average force?'), q('Lấy phần thay đổi chia cho thời gian: 8 : 0,1.', 'Divide the change by the time: 8 : 0.1.')),
    hit('k5', { m: 1, u: 4, v: -4, t: 0.4, want: 'F' }, [80, 20, 3.2], 1, q('Bóng mềm hơn, cũng bật như thế nhưng chạm lâu 0,4 s. Lực trung bình?', 'A softer ball bounces the same way, but the touch lasts 0.4 s. The average force?'), q('Thời gian gấp bốn thì lực còn một phần tư: 8 : 0,4.', 'Four times the time, a quarter of the force: 8 : 0.4.')),
    hit('k6', { m: 2, u: 0, v: 5, t: 0.2, want: 'v' }, [10, 25, 5], 2, q('Đẩy bóng 2 kg đang yên bằng lực 50 N trong 0,2 s. Vận tốc sau đó?', 'Push a 2 kg ball at rest with 50 N for 0.2 s. Its speed afterwards?'), q('50 × 0,2 = 10 là động lượng. Chia cho 2 kg.', '50 × 0.2 = 10 is the momentum. Divide by 2 kg.'))
  ];
  var GAMES = [
    { id: 'duel', task: 'p10mm-t1', name: q('Xe nào khó dừng hơn?', 'Which is harder to stop?'), rule: q('So khối lượng nhân vận tốc của hai xe.', 'Compare mass times speed for the two carts.'), cases: DUELS },
    { id: 'hit', task: 'p10mm-t2', name: q('Cú va chạm', 'The hit'), rule: q('Chiều sang phải là chiều dương.', 'To the right is positive.'), cases: HITS }
  ];
  var NEED = 4;

  function momentum(m, v) { return Math.round(m * v * 100) / 100; }
  function found(c) { var d = Math.abs(momentum(c.m, c.v) - momentum(c.m, c.u)); return c.want === 'dp' ? d : c.want === 'F' ? Math.round(d / c.t * 100) / 100 : c.v; }
  function cart(x, y, m, v) {   // body size follows the mass, arrow follows the speed
    var w = 34 + m * 5, h = 16 + m * 3, a = Math.abs(v) * 12;
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 12 - h) + '" width="' + w + '" height="' + h + '" rx="5" fill="#fdba74" stroke="' + INK + '" stroke-width="2.5"/>' + dot(x - w / 3, y - 8, 8, INK) + dot(x + w / 3, y - 8, 8, INK) + (v ? KL.svg.arrow(x + (v > 0 ? 1 : -1) * (w / 2 + 6), y - 20, x + (v > 0 ? 1 : -1) * (w / 2 + 18 + a), y - 20, GREEN, 6) : '');
  }
  /** Force against time as a block: width t, height F, so its area is the impulse. */
  function block(x, y, t, F, kx, ky, fill) { return '<rect class="imp" data-j="' + r1(t * F) + '" x="' + x + '" y="' + r1(y - F * ky) + '" width="' + r1(t * kx) + '" height="' + r1(F * ky) + '" fill="' + (fill || '#93c5fd') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function duelPic(c, done) {
    return [[c.a, 104, 'A'], [c.b, 214, 'B']].map(function (r) {
      var m = r[0][0], v = r[0][1], y = r[1], s = path('M20,' + y + ' H380', '#64748b', 4) + same(30, y - 30, r[2]) + cart(100, y - 2, m, v) + num(330, y - 46, m, 'kg') + num(330, y - 14, v, 'm/s', GREEN);
      if (done) s += '<g class="found" data-p="' + momentum(m, v) + '"><rect x="40" y="' + (y + 8) + '" width="' + r1(momentum(m, v) * 9) + '" height="16" fill="#c4b5fd" stroke="' + INK + '" stroke-width="2"/>' + num(300, y + 26, momentum(m, v), 'kg·m/s', RED) + '</g>';
      return s;
    }).join('');
  }
  function hitPic(c, done) {
    var A = function (x, y, v) { return v ? KL.svg.arrow(x + (v > 0 ? 20 : -20), y, x + (v > 0 ? 28 : -28) + v * 13, y, GREEN, 6) : ''; };
    var s = path('M200,24 V170', '#94a3b8', 2, ' stroke-dasharray="6 5"') + lab(100, 34, 'trước', 'before') + lab(300, 34, 'sau', 'after');
    s += dot(90, 110, 16, '#f97316') + A(90, 110, c.u) + num(90, 158, Math.abs(c.u), 'm/s', GREEN);
    s += dot(300, 110, 16, '#f97316') + (c.want === 'v' && !done ? same(300, 160, '?', RED) : A(300, 110, c.v) + num(300, 158, Math.abs(c.v), 'm/s', c.want === 'v' ? RED : GREEN));
    s += path('M20,184 H380', '#64748b', 3) + num(70, 212, c.m, 'kg');
    if (c.t) s += num(190, 212, c.t, 's');
    if (c.want === 'v') s += num(310, 212, 50, 'N', BLUE);
    if (done) s += '<g class="found" data-n="' + found(c) + '">' + num(200, 266, found(c), { dp: 'kg·m/s', F: 'N', v: 'm/s' }[c.want], RED) + '</g>';
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + (c.game === 'duel' ? duelPic(c, done) : hitPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-momentum-w', '.p10mm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10mm .wk-seg{flex-wrap:wrap}.p10mm .wk-seg button{min-height:46px;min-width:48px}.p10mm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10mm'), redraw = [];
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, DUELS: DUELS, HITS: HITS, GAMES: GAMES, NEED: NEED, momentum: momentum, found: found, cart: cart, block: block, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-momentum/hit-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
