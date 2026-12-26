/* m9-circle-intro widget (Toán 9 tập một, Chương V Bài 13, Kết nối tri thức).
 * "point-pos": two guessing games. "point": where is M? "mirror": where does the reflection N of M land?
 * The picture answers only after the guess; only the first guess of each case counts.
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', AMBER = '#92400e', GREY = '#64748b';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify point M at distance OM from center O of (O; R): 'in' | 'on' | 'out'. */
  function position(OM, R) {
    var d = Number(OM), r = Number(R);
    if (!(r > 0) || d < 0 || !isFinite(d)) throw new Error('invalid OM or R');
    if (Math.abs(d - r) < 1e-9) return 'on';
    return d < r ? 'in' : 'out';
  }
  /** Pure helper: Euclidean distance from origin. */
  function dist(x, y) { return Math.hypot(Number(x), Number(y)); }
  function tasksDone(state) {
    var seen = state && Array.isArray(state.seen) ? state.seen : [];
    return { hitOn: seen.indexOf('on') >= 0, hitOut: seen.indexOf('out') >= 0 };
  }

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

  /* Game 1: the radius or its double (given = 'r' | 'dia'), then OM in cm, or x cm to the right and y cm up. order = the buttons from left to right. */
  var POINTS = [
    { id: 'p1', given: 'dia', r: 3, om: 4, order: ['out', 'in', 'on'] },
    { id: 'p2', given: 'r', r: 5, x: 3, y: 4, order: ['in', 'out', 'on'] },
    { id: 'p3', given: 'r', r: 4, x: 2, y: 3, order: ['out', 'on', 'in'] },
    { id: 'p4', given: 'dia', r: 2.5, om: 2.5, order: ['in', 'on', 'out'] },
    { id: 'p5', given: 'r', r: 4, x: 4, y: 1, order: ['on', 'out', 'in'] },
    { id: 'p6', given: 'dia', r: 3.5, om: 3.1, order: ['in', 'on', 'out'] }
  ];
  /* Game 2: O = (0, 0), R = 1, M at angle m (degrees, anticlockwise). through = 'O' | 'I' (a point) | 'd' (a line).
   * A line has direction dir and passes at signed distance off from O; I is a point [x, y]. */
  var MIRRORS = [
    { id: 's1', through: 'd', m: 60, dir: 15, off: 0.3, nl: [-0.2, -1], order: ['on', 'in', 'out'] },
    { id: 's2', through: 'd', m: 125, dir: 75, off: 0, ol: [-1, 0], order: ['on', 'out', 'in'] },
    { id: 's3', through: 'I', m: 40, at: [-0.4, 0.1], order: ['out', 'on', 'in'] },
    { id: 's4', through: 'I', m: 30, at: [0.6, 0.1], order: ['out', 'on', 'in'] },
    { id: 's5', through: 'd', m: 150, dir: 100, off: -0.25, order: ['on', 'in', 'out'] },
    { id: 's6', through: 'O', m: 155, order: ['in', 'on', 'out'] }
  ];
  var NEED = 4, UNIT = 21;

  function rad(deg) { return deg * Math.PI / 180; }
  /** Game 2: M, its reflection N and the midpoint of MN; y upwards. */
  function reflect(c) {
    var M = [Math.cos(rad(c.m)), Math.sin(rad(c.m))], P;
    if (c.through === 'd') {
      var u = [Math.cos(rad(c.dir)), Math.sin(rad(c.dir))], v = [-u[1], u[0]], k = M[0] * v[0] + M[1] * v[1] - c.off;
      P = [M[0] - k * v[0], M[1] - k * v[1]];
    } else P = c.through === 'I' ? c.at : [0, 0];
    return { M: M, P: P, N: [2 * P[0] - M[0], 2 * P[1] - M[1]] };
  }
  function om(c) { return c.om === undefined ? dist(c.x, c.y) : c.om; }
  function answer(mode, c) {
    if (mode === 'point') return position(om(c), c.r);
    var N = reflect(c).N; return position(r2(dist(N[0], N[1])), 1);
  }

  /* ---------- pictures ---------- */
  function lab(x, y, s, fill, anchor) { return KL.svg.t(r2(x), r2(y), s, s, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function seg(x1, y1, x2, y2, color, w, cls, dash) { return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
  function dot(x, y, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r2(x) + '" cy="' + r2(y) + '" r="5.5" fill="' + color + '"/>'; }
  function ring(x, y, r) { return '<circle class="ring" cx="' + x + '" cy="' + y + '" r="' + r2(r) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>'; }
  var W = 400, HT = 270, BG = '<rect width="400" height="270" rx="16" fill="#f8fafc"/>';
  function cm(v) { return String(v).replace('.', ','); }

  /** Circle (O; R) with a bar for the given length, 21 units for 1 cm; M and OM only when open. */
  function drawPoint(c, open) {
    var x = 200, y = 118, R = c.r * UNIT, end = c.given === 'r' ? x : x + R, size = c.given === 'r' ? c.r : 2 * c.r;
    var out = BG + ring(x, y, R) + seg(x - R, 246, end, 246, BLUE, 3, 'bar') + seg(x - R, 239, x - R, 253, BLUE) + seg(end, 239, end, 253, BLUE) +
      KL.svg.t(r2(x - R - 12), 254, cm(size) + ' cm', size + ' cm', { size: 23, weight: 700, fill: BLUE, anchor: 'end' });
    if (!open) return out + dot(x, y, INK) + lab(x, y - 14, 'O');
    var mx, my, left = c.om !== undefined;
    if (left) { mx = x + c.om * UNIT * Math.cos(rad(25)); my = y - c.om * UNIT * Math.sin(rad(25)); }
    else { mx = x + c.x * UNIT; my = y - c.y * UNIT; out += seg(x, y, mx, y, AMBER, 3, 'x') + seg(mx, y, mx, my, AMBER, 3, 'y') + lab((x + mx) / 2, y + 27, String(c.x), AMBER) + (c.y > 1 ? lab(mx + 11, y - 12, String(c.y), AMBER, 'start') : lab(mx + 14, y + 20, String(c.y), AMBER, 'start')); }
    var far = position(om(c), c.r) !== 'in' ? [15, 0, 'start'] : left ? [0, 28, 'end'] : [-19, 10, 'end'];
    return out + seg(x, y, mx, my, RED, 4, 'OM') + dot(x, y, INK) + dot(mx, my, RED, 'M') + lab(x - 14, y + 8, 'O', INK, 'end') + lab(mx + far[0], my + far[1], 'M', RED, far[2]);
  }

  /** Circle with M and the mirror (a point or a line); N only when open. R = 92 units. */
  function drawMirror(c, open) {
    var x = 190, y = 134, R = 92, g = reflect(c), out = BG + ring(x, y, R);
    function sx(p) { return x + R * p[0]; } function sy(p) { return y - R * p[1]; }
    /** a label beyond p, seen from O (or towards the given direction) */
    function beside(p, s, color, dir) {
      var l = dir || (dist(p[0], p[1]) > 0.01 ? [p[0] / dist(p[0], p[1]), p[1] / dist(p[0], p[1])] : [0, -1]);
      var k = dir ? 22 : 27; return lab(sx(p) + k * l[0], sy(p) - k * l[1] + 8, s, color);
    }
    if (c.through === 'd') {
      var u = [Math.cos(rad(c.dir)), Math.sin(rad(c.dir))], foot = [-u[1] * c.off, u[0] * c.off], a = [foot[0] + 1.32 * u[0], foot[1] + 1.32 * u[1]], b = [foot[0] - 1.32 * u[0], foot[1] - 1.32 * u[1]];
      out += seg(sx(a), sy(a), sx(b), sy(b), AMBER, 4, 'd') + lab(sx(a) + (c.dir > 45 ? 20 : 8), sy(a) + (c.dir > 45 ? 14 : -12), 'd', AMBER);
    }
    if (open) out += seg(sx(g.M), sy(g.M), sx(g.N), sy(g.N), RED, 3, 'MN', true);
    if (c.through === 'I') out += dot(sx(c.at), sy(c.at), AMBER, 'I') + beside(c.at, 'I', AMBER, c.il || [0.3, -1]);
    out += dot(sx([0, 0]), y, INK) + beside([0, 0], 'O', INK, c.ol || [0, -1]) + dot(sx(g.M), sy(g.M), GREEN, 'M') + beside(g.M, 'M', GREEN);
    return open ? out + dot(sx(g.N), sy(g.N), RED, 'N') + beside(g.N, 'N', RED, c.nl) : out;
  }

  /* ---------- words ---------- */
  var NAME = { 'in': { vi: 'Trong đường tròn', en: 'Inside the circle' }, on: { vi: 'Trên đường tròn', en: 'On the circle' }, out: { vi: 'Ngoài đường tròn', en: 'Outside the circle' } };
  function ask(mode, c) {
    if (mode === 'point') {
      var size = c.given === 'r' ? { vi: 'bán kính ' + cm(c.r), en: 'radius ' + c.r } : { vi: 'đường kính ' + cm(2 * c.r), en: 'diameter ' + 2 * c.r };
      var way = c.om !== undefined ? { vi: 'OM = ' + cm(c.om) + ' cm.', en: 'OM = ' + c.om + ' cm.' } : { vi: 'Từ O sang phải ' + c.x + ' cm rồi lên ' + c.y + ' cm thì tới M.', en: 'From O, go ' + c.x + ' cm to the right and ' + c.y + ' cm up to reach M.' };
      return { vi: 'Đường tròn tâm O có ' + size.vi + ' cm. ' + way.vi + ' M ở đâu?', en: 'The circle with centre O has ' + size.en + ' cm. ' + way.en + ' Where is M?' };
    }
    if (c.through === 'd') {
      var on = c.off === 0;
      return { vi: 'M nằm trên đường tròn. Đường thẳng d ' + (on ? 'đi qua' : 'không đi qua') + ' tâm O. N đối xứng với M qua d. N ở đâu?', en: 'M is on the circle. Line d ' + (on ? 'passes through' : 'misses') + ' the centre O. N is the reflection of M across d. Where is N?' };
    }
    return c.through === 'O' ? { vi: 'M nằm trên đường tròn. N đối xứng với M qua tâm O. N ở đâu?', en: 'M is on the circle. N is the reflection of M through the centre O. Where is N?' }
      : { vi: 'M nằm trên đường tròn, điểm I khác O. N đối xứng với M qua I. N ở đâu?', en: 'M is on the circle and point I is not O. N is the reflection of M through I. Where is N?' };
  }
  function why(mode, c) {
    var a = answer(mode, c);
    if (mode === 'point') {
      var s = a === 'on' ? '=' : a === 'in' ? '<' : '>';
      if (c.om !== undefined) return { vi: 'Bán kính là ' + cm(c.r) + ' cm, nên OM ' + s + ' R.', en: 'The radius is ' + c.r + ' cm, so OM ' + s + ' R.' };
      var q = c.x * c.x + c.y * c.y, z = c.r * c.r;
      return { vi: 'OM² = ' + c.x + '² + ' + c.y + '² = ' + q + ', còn R² = ' + z + ', nên OM ' + s + ' R.', en: 'OM² = ' + c.x + '² + ' + c.y + '² = ' + q + ' and R² = ' + z + ', so OM ' + s + ' R.' };
    }
    if (a === 'on') return c.through === 'O' ? { vi: 'O là trung điểm của MN nên ON = OM.', en: 'O is the midpoint of MN, so ON = OM.' } : { vi: 'Gấp theo d thì O đứng yên, M rơi vào N, nên ON = OM.', en: 'Fold along d: O stays put and M lands on N, so ON = OM.' };
    var what = c.through === 'd' ? { vi: 'd không đi qua O', en: 'd misses O' } : { vi: 'I không phải là tâm', en: 'I is not the centre' };
    return a === 'in' ? { vi: 'Vì ' + what.vi + ' nên ON khác OM. Ở hình này ON ngắn hơn.', en: 'Since ' + what.en + ', ON is not equal to OM. Here ON is shorter.' }
      : { vi: 'Vì ' + what.vi + ' nên ON khác OM. Ở hình này ON dài hơn.', en: 'Since ' + what.en + ', ON is not equal to OM. Here ON is longer.' };
  }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con đoán đúng một hình mới rồi quay lại hình này.', en: 'Get a new case right, then come back to this one.' };
  var REOPEN = { vi: 'Các hình còn lại đã mở lại cho con thử.', en: 'The remaining cases are open again.' };
  var FREED = { vi: 'Hình đoán sai lúc trước đã mở lại.', en: 'The cases you missed are open again.' };

  var model = { position: position, dist: dist, tasksDone: tasksDone, marks: marks, answer: answer, reflect: reflect, om: om, POINTS: POINTS, MIRRORS: MIRRORS, NEED: NEED, UNIT: UNIT };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-ci-pos', '.m9ci .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9ci .wk-seg button{min-height:46px;min-width:46px}.m9ci .wk-group{margin-top:.6rem}.m9ci .wk-readout{font-weight:700}');
    var SETS = { point: POINTS, mirror: MIRRORS }, TASK = { point: 'hit-on', mirror: 'hit-out' };   // ids kept from the first version: the first and the second task
    var book = { point: marks(POINTS.map(function (c) { return c.id; })), mirror: marks(MIRRORS.map(function (c) { return c.id; })) };
    var st = { mode: 'point', at: { point: 0, mirror: 0 }, shown: { point: null, mirror: null }, note: { point: null, mirror: null } };   // shown: what was picked for the case on screen
    var redraw = [];
    function cur() { return SETS[st.mode][st.at[st.mode]]; }

    /** A labelled group of buttons, made once; look(i) is read again after each press. */
    function group(role, label, count, look, press) {
      var btns = [];
      for (var i = 0; i < count; i++) (function (k) {
        btns.push({ was: '', el: h('button', { type: 'button', onclick: function () { press(k); render(); } }) });
      })(i);
      redraw.push(function () {
        btns.forEach(function (b, k) {
          var o = look(k);
          b.el.setAttribute('data-value', o.value); b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { ui.clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    var MODES = [{ id: 'point', name: { vi: 'Điểm ở đâu?', en: 'Where is the point?' } }, { id: 'mirror', name: { vi: 'Lấy đối xứng', en: 'Reflect it' } }];
    var pic = KL.svg.create(W, HT, { alt: { vi: 'Đường tròn tâm O; đoán xong điểm cần tìm mới hiện ra', en: 'A circle with centre O; the point you look for appears after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var askBox = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), was = { ask: '', msg: '' };

    var wrap = h('div.m9ci', null, [
      group('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, 2, function (k) { return { value: MODES[k].id, pressed: st.mode === MODES[k].id, label: MODES[k].name }; }, function (k) { st.mode = MODES[k].id; }),
      group('case', { vi: 'Hình số', en: 'Case' }, 6, function (k) {
        var id = SETS[st.mode][k].id, b = book[st.mode], m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', s = (k + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { value: String(k), pressed: st.at[st.mode] === k, mark: m, label: { vi: s, en: s } };
      }, function (k) { st.at[st.mode] = k; st.shown[st.mode] = null; st.note[st.mode] = null; }),
      askBox, pic,
      group('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (k) { var v = cur().order[k]; return { value: v, pressed: st.shown[st.mode] === v, label: NAME[v] }; }, guess),
      msg]);
    host.appendChild(wrap);

    function guess(k) {
      var m = st.mode, c = cur(), b = book[m], v = c.order[k], right = v === answer(m, c);
      if (b.ok[c.id]) { st.note[m] = { vi: 'Hình này con đoán đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another case.' }; return; }
      if (b.lock[c.id]) { st.note[m] = join({ vi: 'Hình này đang để sau.', en: 'This case is waiting.' }, AGAIN); return; }
      var res = b.guess(c.id, right);
      st.shown[m] = v;
      st.note[m] = join(join(right ? { vi: 'Con đoán đúng.', en: 'Your guess is right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, why(m, c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED && ctx && ctx.done) ctx.done(TASK[m]);
    }
    function say(box, key, note) { if (was[key] !== note.vi) { ui.clear(box).appendChild(bi(note)); was[key] = note.vi; } }
    function render() {
      var m = st.mode, c = cur(), b = book[m], open = st.shown[m] !== null || !!b.ok[c.id] || !!b.lock[c.id];
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = m === 'mirror' ? drawMirror(c, open) : drawPoint(c, open);
      say(askBox, 'ask', ask(m, c));
      say(msg, 'msg', st.note[m] || { vi: 'Con đọc đề rồi đoán. Đã đúng ' + b.count() + ' hình.', en: 'Read the question, then guess. Right so far: ' + b.count() + '.' });
    }
    render();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-circle-intro/point-pos', mount);
})(typeof window !== 'undefined' ? window : globalThis);
