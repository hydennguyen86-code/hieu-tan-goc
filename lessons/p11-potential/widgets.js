/* Widget for p11-potential: (1) sign of the work done by a uniform field; (2) where the potential is higher.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Sign of the work of a rightward field on charge t moved from M to N. */
  function work(c) { return c.t * (c.n[0] - c.m[0]); }
  /** Potential at a point: falls along a rightward field, or s/r round a charge at (90,130). */
  function volt(c, p) { return c.s ? c.s * 6000 / Math.hypot(p[0] - 90, p[1] - 130) : 260 - p[0]; }
  function found(c) { var v = c.game === 'work' ? work(c) : volt(c, c.m) - volt(c, c.n); return v > 1e-6 ? 0 : v < -1e-6 ? 1 : 2; }
  var WORKS = [q('Công dương', 'Positive work'), q('Công âm', 'Negative work'), q('Công bằng không', 'Zero work')];
  function haul(id, t, m, n, loop, answer, ask, why) { return { id: id, game: 'work', t: t, m: m, n: n, loop: loop, opts: WORKS, answer: answer, ask: ask, why: why }; }
  var HAULS = [
    haul('a1', 1, [90, 130], [310, 130], 0, 0, q('Hạt dương đi xuôi đường sức. Lực điện sinh công thế nào?', 'A positive grain moves along the field lines. What work does the field do?'), q('Lực và đường đi cùng chiều.', 'Force and movement point the same way.')),
    haul('a2', 1, [200, 210], [200, 60], 0, 2, q('Hạt dương đi vuông góc với đường sức. Lực điện sinh công thế nào?', 'A positive grain moves square across the lines. What work does the field do?'), q('Lực đẩy ngang, hạt đi dọc: lực không giúp cũng không cản.', 'The push is sideways, the move is up: no help, no hindrance.')),
    haul('a3', 1, [200, 200], [200, 200], 1, 2, q('Hạt dương đi một vòng rồi về chỗ cũ. Lực điện sinh công thế nào?', 'A positive grain goes round a loop, back to its start. What work does the field do?'), q('Lượt xuôi được bao nhiêu, lượt ngược mất bấy nhiêu.', 'What it gains going with the field it loses coming back.')),
    haul('a4', 1, [310, 130], [90, 130], 0, 1, q('Kéo hạt dương đi ngược đường sức. Lực điện sinh công thế nào?', 'Drag a positive grain against the lines. What work does the field do?'), q('Lực điện cản lại, giống khi con vác đồ lên dốc.', 'The field holds back, as gravity does when you climb.')),
    haul('a5', -1, [90, 130], [310, 130], 0, 1, q('Electron đi xuôi đường sức. Lực điện sinh công thế nào?', 'An electron moves along the lines. What work does the field do?'), q('Electron âm nên lực kéo nó về phía ngược lại.', 'It is negative, so the pull is the other way.')),
    haul('a6', -1, [310, 200], [90, 70], 0, 0, q('Electron đi chéo ngược đường sức. Lực điện sinh công thế nào?', 'An electron moves at a slant against the lines. What work does the field do?'), q('Chỉ phần dịch ngang là đáng kể, và nó cùng chiều với lực.', 'Only the sideways part counts, and it goes with the force.'))
  ];
  var LEVELS = [q('M cao hơn', 'M is higher'), q('N cao hơn', 'N is higher'), q('Bằng nhau', 'Equal')];
  function level(id, s, m, n, answer, ask, why) { return { id: id, game: 'volt', s: s, m: m, n: n, opts: LEVELS, answer: answer, ask: ask, why: why }; }
  var POINTS = [
    level('b1', 0, [150, 70], [150, 152], 2, q('M và N nằm trên đường vuông góc với đường sức. Điện thế nơi nào cao hơn?', 'M and N lie on a line square to the field lines. Where is the potential higher?'), q('Đi từ M sang N không tốn công, nên điện thế bằng nhau.', 'Going from M to N takes no work, so the potentials match.')),
    level('b2', 0, [70, 150], [230, 150], 0, q('M ở đầu đường sức, N ở cuối. Điện thế nơi nào cao hơn?', 'M is at the start of a field line, N at its end. Where is the potential higher?'), q('Đường sức luôn chỉ về phía điện thế thấp.', 'Field lines always point to lower potential.')),
    level('b3', 1, [140, 130], [240, 130], 0, q('M gần điện tích dương, N ở xa hơn. Điện thế nơi nào cao hơn?', 'M is near a positive charge, N further off. Where is the potential higher?'), q('Đường sức đi ra từ điện tích dương, càng xa càng thấp.', 'Lines run out of a positive charge, so it drops with distance.')),
    level('b4', -1, [140, 130], [240, 130], 1, q('M gần điện tích âm, N ở xa hơn. Điện thế nơi nào cao hơn?', 'M is near a negative charge, N further off. Where is the potential higher?'), q('Đường sức chạy vào điện tích âm, nên sát nó là thấp nhất.', 'Lines run into a negative charge, so right beside it is lowest.')),
    level('b5', 0, [220, 216], [90, 90], 1, q('M ở phía cuối đường sức, N ở phía đầu và cao hơn trên hình. Điện thế nơi nào cao hơn?', 'M is towards the end of the lines; N is towards the start and further up. Where is the potential higher?'), q('Chỉ xét theo chiều đường sức. Vị trí trên dưới không quan trọng.', 'Only the direction of the lines counts, not up or down.')),
    level('b6', 1, [180, 130], [90, 220], 2, q('M và N cách điện tích dương những đoạn bằng nhau. Điện thế nơi nào cao hơn?', 'M and N are equally far from a positive charge. Where is the potential higher?'), q('Cùng khoảng cách thì cùng điện thế.', 'Same distance, same potential.'))
  ];
  var GAMES = [
    { id: 'work', task: 'p11po-t1', name: q('Lực điện sinh công?', 'What work is done?'), rule: q('Điện trường đều hướng sang phải.', 'The field is uniform and points right.'), cases: HAULS },
    { id: 'volt', task: 'p11po-t2', name: q('Điện thế nơi nào cao?', 'Where is it higher?'), rule: q('Nhìn chiều đường sức rồi so M với N.', 'Look which way the lines run, then compare M and N.'), cases: POINTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ball(x, y, k, s) { var c = s > 0 ? '#dc2626' : s < 0 ? '#2563eb' : '#94a3b8', w = Math.max(5, k * 0.5); return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + (s ? path('M' + (x - w) + ',' + y + ' H' + (x + w) + (s > 0 ? ' M' + x + ',' + (y - w) + ' V' + (y + w) : ''), '#fff', 4) : ''); }
  function lines(x, w, ys) { return ys.map(function (y) { return KL.svg.arrow(x, y, x + w, y, '#94a3b8', 3); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), h;
    if (c.game === 'work') {
      s += lines(24, 350, [30, 100, 165, 240]);
      s += c.loop ? path('M200,200 C300,200 300,70 200,70 C100,70 100,200 200,200', '#7c3aed', 4) + ball(200, 200, 16, c.t) : path('M' + c.m[0] + ',' + c.m[1] + ' L' + c.n[0] + ',' + c.n[1], '#7c3aed', 4) + '<circle cx="' + c.n[0] + '" cy="' + c.n[1] + '" r="8" fill="#fff" stroke="#7c3aed" stroke-width="4"/>' + ball(c.m[0], c.m[1], 16, c.t);
      if (!done) return s;
      h = c.t > 0 ? 1 : -1;
      return s + '<g class="found" data-n="' + n + '" data-w="' + work(c) + '">' + go(c.m[0] + h * 22, c.m[1], c.m[0] + h * 74, c.m[1], RED) + '</g>';
    }
    s += c.s ? [0, 60, 120, 180, 240, 300].map(function (a) { var u = Math.cos(a * Math.PI / 180), v = Math.sin(a * Math.PI / 180), p = c.s > 0 ? [28, 62] : [62, 28]; return KL.svg.arrow(r1(90 + p[0] * u), r1(130 + p[0] * v), r1(90 + p[1] * u), r1(130 + p[1] * v), '#94a3b8', 3); }).join('') + ball(90, 130, 18, c.s) : lines(24, 250, [40, 116, 174, 240]);
    s += dot(c.m[0], c.m[1], 7, INK) + big(c.m[0] + 22, c.m[1] - 8, 'M', INK, 26) + dot(c.n[0], c.n[1], 7, INK) + big(c.n[0] + 22, c.n[1] - 8, 'N', INK, 26);
    if (!done) return s;
    h = [c.m, c.n].map(function (p) { return Math.round(c.s ? 90 + volt(c, p) * 0.7 : volt(c, p) * 0.75); });
    return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '"><rect x="306" y="' + (222 - h[0]) + '" width="32" height="' + h[0] + '" fill="#dc2626"/><rect x="350" y="' + (222 - h[1]) + '" width="32" height="' + h[1] + '" fill="#2563eb"/>' + path('M296,222 H392', INK, 3) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-potential-w', '.p11po .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11po .wk-seg{flex-wrap:wrap}.p11po .wk-seg button{min-height:46px;min-width:48px}.p11po .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11po'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HAULS: HAULS, POINTS: POINTS, work: work, volt: volt, ball: ball, lines: lines, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-potential/level-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
