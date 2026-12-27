/* Widget for p10-work: (1) does a force do positive, negative or no work, (2) work in joules from force, path and angle.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from work(c).
 * Frame copied from p10-moment. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (N·m|J|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var SIGN = [q('Công dương', 'Positive work'), q('Công âm', 'Negative work'), q('Không sinh công', 'No work')];
  /** f and s: directions of the force and of the motion as [right, up]; s null means nothing moves. */
  function scene(id, art, f, s, answer, ask, why) { return { id: id, game: 'sign', art: art, f: f, s: s, opts: SIGN, answer: answer, ask: ask, why: why }; }
  var SCENES = [
    scene('j1', 'box', [1, 0], [1, 0], 0, q('Kéo thùng về bên phải, thùng trượt về bên phải. Lực kéo.', 'Pull a crate to the right; it slides to the right. The pull.'), q('Lực cùng hướng đường đi nên truyền thêm năng lượng cho thùng.', 'The force points along the motion, so it feeds energy to the crate.')),
    scene('j2', 'bag', [0, 1], [1, 0], 2, q('Xách cặp đi trên đường phẳng. Lực nâng của tay.', 'Carry a bag along a flat road. The lifting force of the hand.'), q('Lực hướng lên, cặp đi ngang: hai hướng vuông góc.', 'The force points up, the bag goes sideways: they are at right angles.')),
    scene('j3', 'wall', [1, 0], null, 2, q('Đẩy bức tường, tường không nhúc nhích. Lực đẩy.', 'Push a wall that does not budge. The push.'), q('Vật không dịch chuyển thì lực không sinh công, dù con mỏi tay.', 'If nothing moves, no work is done on it, even if your arms ache.')),
    scene('j4', 'box', [-1, 0], [1, 0], 1, q('Thùng trượt về bên phải rồi chậm dần. Lực ma sát.', 'A crate slides to the right and slows down. The friction.'), q('Ma sát ngược hướng đi, lấy bớt năng lượng của thùng.', 'Friction points against the motion and takes energy away.')),
    scene('j5', 'ball', [0, -1], [0, 1], 1, q('Bóng vừa ném đang bay lên. Trọng lực.', 'A ball just thrown is going up. Gravity.'), q('Trọng lực kéo xuống trong khi bóng đi lên, nên bóng chậm dần.', 'Gravity pulls down while the ball goes up, so it slows.')),
    scene('j6', 'lift', [0, 1], [0, 1], 0, q('Thang máy đi lên. Lực kéo của dây cáp.', 'A lift goes up. The pull of the cable.'), q('Dây kéo lên, thang đi lên: cùng hướng.', 'The cable pulls up and the lift goes up: same direction.'))
  ];
  /** f in N, s in m, a: angle between the force and the motion, in degrees. */
  function pull(id, f, s, a, keys, answer, ask, why) { return { id: id, game: 'joule', f: f, s: s, a: a, keys: keys, opts: keys.map(function (n) { var t = String(n).replace('-', '−') + ' J'; return q(t, t); }), answer: answer, ask: ask, why: why }; }
  var PULLS = [
    pull('k1', 20, 5, 0, [20, 4, 100], 2, q('Lực 20 N cùng hướng đường đi 5 m.', 'A 20 N force along a path of 5 m.'), q('Cùng hướng thì chỉ việc nhân: 20 × 5.', 'Same direction, so just multiply: 20 × 5.')),
    pull('k2', 20, 5, 60, [50, 100, 0], 0, q('Vẫn 20 N và 5 m, lực xiên 60°.', 'Still 20 N and 5 m, but slanted at 60°.'), q('Chỉ một nửa lực nằm dọc đường đi: 10 × 5.', 'Just half of the force lies along the path: 10 × 5.')),
    pull('k3', 40, 5, 60, [100, 200, 50], 0, q('Lực xiên 60° tăng lên 40 N.', 'The 60° force grows to 40 N.'), q('Một nửa của 40 là 20. Rồi 20 × 5.', 'Half of 40 is 20. Then 20 × 5.')),
    pull('k4', 20, 5, 90, [100, 0, 50], 1, q('Lực 20 N vuông góc với đường đi.', 'A 20 N force at right angles to the path.'), q('Không có phần nào của lực nằm dọc đường đi.', 'No part of the force lies along the path.')),
    pull('k5', 20, 5, 180, [100, -100, 0], 1, q('Lực 20 N ngược hướng đường đi 5 m.', 'A 20 N force against a path of 5 m.'), q('Ngược hướng thì lấy bớt năng lượng: dấu trừ.', 'Against the motion it takes energy away: a minus sign.')),
    pull('k6', 10, 8, 120, [80, 40, -40], 2, q('Lực 10 N ngả về phía sau 120°, đường đi 8 m.', 'A 10 N force leaning back at 120°, a path of 8 m.'), q('Phần dọc đường đi là 5 N, hướng ngược lại: −5 × 8.', 'The part along the path is 5 N, pointing back: −5 × 8.'))
  ];
  var GAMES = [
    { id: 'sign', task: 'p10wk-t1', name: q('Lực có sinh công không?', 'Does the force do work?'), rule: q('F là hướng của lực, s là hướng vật đi.', 'F shows the way of the force, s the way the object moves.'), cases: SCENES },
    { id: 'joule', task: 'p10wk-t2', name: q('Bao nhiêu jun?', 'How many joules?'), rule: q('cos 60° = 0,5. Con tính công của lực F.', 'cos 60° = 0.5. Work out the work done by F.'), cases: PULLS }
  ];
  var NEED = 4;

  /** Work in joules (or just its sign for a scene): force times path times the cosine of the angle between them. */
  function work(c) { return c.game === 'sign' ? (c.s ? c.f[0] * c.s[0] + c.f[1] * c.s[1] : 0) : Math.round(c.f * c.s * Math.cos(c.a * Math.PI / 180)); }
  function crate(x, y, w, h, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (fill || '#fdba74') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** Force at angle a (degrees above the way ahead) from (x, y), with its angle marked. */
  function slant(x, y, len, a, r) {
    var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), out = '';
    if (a > 0 && a < 180) out += path('M' + x + ',' + y + ' H' + (x + r + 30), '#64748b', 2, ' stroke-dasharray="6 5"') + path('M' + (x + r) + ',' + y + ' A' + r + ',' + r + ' 0 0 0 ' + r1(x + r * c) + ',' + r1(y - r * s), RED, 3);
    return out + KL.svg.arrow(x, y, r1(x + len * c), r1(y - len * s), BLUE, 7) + dot(x, y, 5, INK);
  }
  function signPic(c, done) {
    var s = '', x = 200, y = 140, f = c.f, m = c.s;
    if (c.art !== 'ball' && c.art !== 'lift') s += path('M30,186 H370', '#64748b', 4);
    if (c.art === 'box') { s += crate(160, 124, 80, 60); x = f[0] > 0 ? 242 : 158; y = f[0] > 0 ? 150 : 174; }
    if (c.art === 'bag') { s += crate(170, 134, 60, 42, '#93c5fd') + path('M186,132 V118 H214 V132', INK, 4); y = 114; }
    if (c.art === 'wall') { s += crate(270, 60, 34, 124, '#cbd5e1') + dot(150, 92, 14, '#fcd3a5') + path('M150,108 V148 L132,182 M150,148 L172,182', '#7c3aed', 8); x = 170; y = 122; }
    if (c.art === 'ball') { s += dot(200, 130, 22, '#f97316'); y = 156; }
    if (c.art === 'lift') { s += crate(160, 120, 80, 92, '#cbd5e1') + path('M200,124 V208', INK, 2.5); y = 114; }
    s += KL.svg.arrow(x, y, x + f[0] * 70, y - f[1] * 60, BLUE, 7) + same(x + f[0] * 50 + (f[1] ? 26 : 0), y - (f[1] ? f[1] * 34 : 16), 'F', BLUE);
    if (m) s += m[0] ? KL.svg.arrow(150, 216, 250, 216, GREEN, 6) + same(274, 224, 's', GREEN) : KL.svg.arrow(310, 200, 310, 110, GREEN, 6) + same(334, 160, 's', GREEN);
    if (done) { var w = work(c); s += '<g class="found" data-a="' + w + '">' + same(80, 50, w > 0 ? 'A > 0' : w < 0 ? 'A < 0' : 'A = 0', RED) + '</g>'; }
    return s.replace(/A < 0/g, 'A &lt; 0').replace(/A > 0/g, 'A &gt; 0');
  }
  function joulePic(c, done) {
    var a = c.a, len = 60 + c.f * 1.2, rad = a * Math.PI / 180, s = path('M30,186 H370', '#64748b', 4) + crate(170, 124, 60, 60);
    s += slant(200, 150, len, a, 46) + num(r1(200 + (len + 34) * Math.cos(rad)), r1((a % 180 ? 150 : 138) - (len + 16) * Math.sin(rad)), c.f, 'N', BLUE);
    if (a % 180) s += same(r1(200 + 74 * Math.cos(rad / 2)), r1(156 - 74 * Math.sin(rad / 2)), a + '°', RED);
    s += KL.svg.arrow(200 - c.s * 14, 214, 200 + c.s * 14, 214, GREEN, 6) + num(200, 246, c.s, 'm', GREEN);
    if (done) s += '<g class="found" data-a="' + work(c) + '">' + same(70, 46, String(work(c)).replace('-', '−') + ' J', RED) + '</g>';
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>' + (c.game === 'sign' ? signPic(c, done) : joulePic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-work-w', '.p10wk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10wk .wk-seg{flex-wrap:wrap}.p10wk .wk-seg button{min-height:46px;min-width:48px}.p10wk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10wk'), redraw = [];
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

  mount.model = { marks: marks, SCENES: SCENES, PULLS: PULLS, GAMES: GAMES, NEED: NEED, work: work, crate: crate, slant: slant, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-work/work-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
