/* m9-regular-polygons widgets (Toán 9 tập hai, Chương IX Bài 30, Kết nối tri thức).
 * "rotate-pentagon": predict where vertex A stops after a rotation about O, then predict the angle of a rotation.
 * Every guess comes before its result; only the first guess of a picture counts.
 * Pure model: KL.widgets['m9-regular-polygons/rotate-pentagon'].model (no DOM). All examples are self-written.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  function keepsShape(n, angle) {
    if (!Number.isInteger(n) || n < 3 || !Number.isFinite(angle)) return false;
    var step = 360 / n;
    var norm = ((angle % 360) + 360) % 360;
    var rem = norm % step;
    return rem < 1e-6 || Math.abs(rem - step) < 1e-6;
  }
  function interiorAngle(n) {
    if (!Number.isInteger(n) || n < 3) return NaN;
    return ((n - 2) * 180) / n;
  }
  function stepAngle(n) {
    if (!Number.isInteger(n) || n < 3) return NaN;
    return 360 / n;
  }
  function polyPoints(cx, cy, R, n, rotDeg) {
    var pts = [];
    for (var i = 0; i < n; i++) {
      var deg = -90 + i * (360 / n) + rotDeg;
      var rad = deg * Math.PI / 180;
      pts.push({
        x: Math.round((cx + R * Math.cos(rad)) * 10) / 10,
        y: Math.round((cy + R * Math.sin(rad)) * 10) / 10
      });
    }
    return pts;
  }
  /** Where a vertex lands: names go clockwise, dir is 1 (clockwise) or -1. null = between two vertices. */
  function image(n, from, dir, deg) {
    if (!keepsShape(n, deg)) return null;
    var k = 'ABCDEFGH'.indexOf(from) + dir * Math.round(deg * n / 360);
    return 'ABCDEFGH'.charAt(((k % n) + n) % n);
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Cases already right stay right. */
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

  /* Game 1: where does A stop? options are vertex names; null = between two vertices. */
  var LANDS = [
    { id: 'p1', n: 5, dir: 1, deg: 144, options: ['C', null, 'B'], answer: 0, why: q('Mỗi bước là 360° : 5 = 72°. 144° là 2 bước, A qua B rồi tới C.', 'Each step is 360° : 5 = 72°. 144° is 2 steps: A passes B and reaches C.') },
    { id: 'p2', n: 6, dir: 1, deg: 90, options: ['B', 'C', null], answer: 2, why: q('Mỗi bước là 360° : 6 = 60°. 90° là 1 bước rưỡi nên A dừng giữa B và C.', 'Each step is 360° : 6 = 60°. 90° is one and a half steps, so A stops between B and C.') },
    { id: 'p3', n: 4, dir: 1, deg: 270, options: ['B', null, 'D'], answer: 2, why: q('Mỗi bước là 360° : 4 = 90°. 270° là 3 bước, A qua B, C rồi tới D.', 'Each step is 360° : 4 = 90°. 270° is 3 steps: A passes B and C and reaches D.') },
    { id: 'p4', n: 6, dir: -1, deg: 120, options: ['C', 'E', null], answer: 1, why: q('120° là 2 bước 60°. Quay ngược chiều nên A qua F rồi tới E.', '120° is 2 steps of 60°. The turn is counterclockwise, so A passes F and reaches E.') },
    { id: 'p5', n: 5, dir: 1, deg: 180, options: ['D', null, 'C'], answer: 1, why: q('Mỗi bước là 72°. 180° là 2 bước rưỡi nên A dừng giữa C và D.', 'Each step is 72°. 180° is two and a half steps, so A stops between C and D.') },
    { id: 'p6', n: 8, dir: 1, deg: 90, options: ['C', 'B', null], answer: 0, why: q('Mỗi bước là 360° : 8 = 45°. 90° là 2 bước, A qua B rồi tới C.', 'Each step is 360° : 8 = 45°. 90° is 2 steps: A passes B and reaches C.') }
  ];
  /* Game 2: which angle takes one vertex to the other in the given direction? */
  var ANGLES = [
    { id: 'r1', n: 5, dir: -1, from: 'A', to: 'B', options: [72, 288, 108], answer: 1, why: q('Quay ngược chiều, A phải qua E, D, C rồi mới tới B. Đó là 4 bước 72°, tức 288°.', 'Going counterclockwise, A passes E, D and C before B. That is 4 steps of 72°, or 288°.') },
    { id: 'r2', n: 6, dir: 1, from: 'A', to: 'E', options: [240, 120, 300], answer: 0, why: q('Quay thuận chiều, từ A tới E là 4 bước 60°, tức 240°.', 'Going clockwise, A to E is 4 steps of 60°, or 240°.') },
    { id: 'r3', n: 4, dir: -1, from: 'A', to: 'B', options: [270, 90, 180], answer: 0, why: q('Quay ngược chiều, A phải qua D, C rồi mới tới B. Đó là 3 bước 90°, tức 270°.', 'Going counterclockwise, A passes D and C before B. That is 3 steps of 90°, or 270°.') },
    { id: 'r4', n: 5, dir: 1, from: 'A', to: 'D', options: [144, 108, 216], answer: 2, why: q('Quay thuận chiều, từ A tới D là 3 bước 72°, tức 216°.', 'Going clockwise, A to D is 3 steps of 72°, or 216°.') },
    { id: 'r5', n: 8, dir: -1, from: 'A', to: 'G', options: [270, 45, 90], answer: 2, why: q('Quay ngược chiều, A qua H rồi tới G. Đó là 2 bước 45°, tức 90°.', 'Going counterclockwise, A passes H and reaches G. That is 2 steps of 45°, or 90°.') },
    { id: 'r6', n: 6, dir: -1, from: 'B', to: 'F', options: [240, 120, 60], answer: 1, why: q('Quay ngược chiều, B qua A rồi tới F. Đó là 2 bước 60°, tức 120°.', 'Going counterclockwise, B passes A and reaches F. That is 2 steps of 60°, or 120°.') }
  ];
  var GAMES = [
    { id: 'land', task: 'hit-144', name: q('A tới đâu?', 'Where does A go?'), cases: LANDS },
    { id: 'angle', task: 'flip-dir', name: q('Quay mấy độ?', 'How many degrees?'), cases: ANGLES }
  ];
  var NEED = 4;
  var NAME = { 3: q('tam giác đều', 'equilateral triangle'), 4: q('hình vuông', 'square'), 5: q('ngũ giác đều', 'regular pentagon'), 6: q('lục giác đều', 'regular hexagon'), 8: q('bát giác đều', 'regular octagon') };

  function option(c, v) {
    if (c.to) return q(v + '°', v + '°');
    return v ? q('Chỗ của ' + v, 'The place of ' + v) : q('Giữa hai đỉnh', 'Between two vertices');
  }
  function ask(c) {
    var way = c.dir > 0 ? q('thuận chiều kim đồng hồ', 'clockwise') : q('ngược chiều kim đồng hồ', 'counterclockwise'), s = NAME[c.n];
    if (c.to) return q('Quay ' + s.vi + ' quanh O, ' + way.vi + '. Quay bao nhiêu độ thì ' + c.from + ' tới chỗ của ' + c.to + '?', 'Turn the ' + s.en + ' ' + way.en + ' about O. How many degrees take ' + c.from + ' to the place of ' + c.to + '?');
    return q('Quay ' + s.vi + ' ' + c.deg + '° quanh O, ' + way.vi + '. Đỉnh A dừng ở đâu?', 'Turn the ' + s.en + ' ' + c.deg + '° ' + way.en + ' about O. Where does vertex A stop?');
  }

  /* ---------- picture: names clockwise from the top, R = 82 ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#166534', CX = 124, CY = 128, R = 82;
  function at(r, deg) { return KL.svg.onCircle(CX, CY, r, deg); }
  function lab(x, y, vi, en, fill, anchor) { return KL.svg.t(x, y, vi, en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function poly(cls, n, rot, fill, line, extra) {
    var p = []; for (var i = 0; i < n; i++) { var a = at(R, i * 360 / n + rot); p.push(a.x + ',' + a.y); }
    return '<polygon class="' + cls + '" points="' + p.join(' ') + '" fill="' + fill + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  /** Curved arrow from a to b degrees (clockwise when b > a). */
  function bend(cls, r, a, b, color, w) {
    var s = b > a ? 1 : -1, p = at(r, a), e = at(r, b), t = (b - s * 600 / r + (s > 0 ? 0 : 180)) * Math.PI / 180;
    function h(k) { return (e.x - 13 * Math.cos(t + k)).toFixed(2) + ',' + (e.y - 13 * Math.sin(t + k)).toFixed(2); }
    return '<path class="' + cls + '" data-from="' + a + '" data-to="' + b + '" d="M' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 ' + (Math.abs(b - a) > 180 ? 1 : 0) + ' ' + (s > 0 ? 1 : 0) + ' ' + e.x + ',' + e.y + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>' +
      '<path d="M' + h(0.5) + ' L' + e.x + ',' + e.y + ' L' + h(-0.5) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>';
  }
  function draw(c, open) {
    var from = c.from || 'A', start = 'ABCDEFGH'.indexOf(from) * 360 / c.n, deg = c.to ? c.options[c.answer] : c.deg, fits = keepsShape(c.n, deg), s, p, i;
    s = '<rect width="400" height="256" rx="16" fill="#f8fafc"/><circle class="ring" cx="' + CX + '" cy="' + CY + '" r="' + R + '" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 5"/>';
    s += open ? poly('new', c.n, c.dir * deg, fits ? '#bbf7d0' : '#fed7aa', fits ? GREEN : ORANGE) + poly('old', c.n, 0, 'none', BLUE, ' stroke-dasharray="8 6"') : poly('old', c.n, 0, '#dbeafe', BLUE);
    if (open) { s += bend('path', R, start, start + c.dir * deg, ORANGE, 5); p = at(R, start + c.dir * deg); s += '<circle class="stop" cx="' + p.x + '" cy="' + p.y + '" r="8" fill="' + ORANGE + '"/>'; }
    p = at(R, start); s += '<circle class="start" cx="' + p.x + '" cy="' + p.y + '" r="8" fill="' + (open ? '#ffffff' : ORANGE) + '" stroke="' + ORANGE + '" stroke-width="3"/>';
    s += bend('way', 26, c.dir > 0 ? -70 : 70, c.dir > 0 ? 70 : -70, INK, 3) + '<circle cx="' + CX + '" cy="' + CY + '" r="4.5" fill="' + INK + '"/>' + lab(CX, CY + 28, 'O', 'O');
    for (i = 0; i < c.n; i++) { p = at(R + 26, i * 360 / c.n); s += lab(p.x, p.y + 8, 'ABCDEFGH'.charAt(i), 'ABCDEFGH'.charAt(i), 'ABCDEFGH'.charAt(i) === from ? ORANGE : INK); }
    s += lab(318, 84, from + ' → ' + (c.to || '?'), from + ' → ' + (c.to || '?'), ORANGE) + lab(318, 134, c.to && !open ? '?' : deg + '°', c.to && !open ? '?' : deg + '°');
    return s + (open ? (fits ? lab(318, 184, 'khít', 'it fits', GREEN) : lab(318, 184, 'không khít', 'no fit', ORANGE)) : '');
  }

  var AGAIN = q(' Con đoán đúng một hình mới rồi hãy quay lại hình này.', ' Get a new picture right, then come back to this one.');
  var REOPEN = q(' Các hình còn lại đã mở lại, con bấm vào một hình để thử tiếp.', ' The remaining pictures are open again. Press one to go on.');
  var FREED = q(' Hình đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-rp-w', '.m9rp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9rp .wk-seg{flex-wrap:wrap}.m9rp .wk-seg button{min-height:46px;min-width:48px}.m9rp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m9rp'), redraw = [];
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
    var pic = KL.svg.create(400, 256, { alt: q('Đa giác đều tâm O của câu đang chọn; con đoán xong hình mới quay', 'The regular polygon of the chosen question, center O; it turns after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Hình số', 'Picture'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var c = now(), s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: option(c, c.options[i]) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a picture first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đoán trước rồi hình mới quay. Đã đúng ' + n + ' trên ' + NEED + ' hình cần có.', 'Guess first, then the picture turns. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Hình này đã hiện kết quả. Con chọn một hình khác nhé.', 'This one already shows its result. Choose another picture.');
      if (s.old) return book[g].ok[s.id] ? join(q('Hình này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var open = !!st.shown[st.game], c = now();
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = draw(c, open);
      clear(msg).appendChild(bi(note()));
    }
    render();
    return { destroy: function () { clear(container); } };
  }

  mount.model = { keepsShape: keepsShape, interiorAngle: interiorAngle, stepAngle: stepAngle, polyPoints: polyPoints, image: image, marks: marks, LANDS: LANDS, ANGLES: ANGLES, GAMES: GAMES, NEED: NEED, ask: ask };
  KL.registerWidget('m9-regular-polygons/rotate-pentagon', mount);
})(typeof window !== 'undefined' ? window : globalThis);
