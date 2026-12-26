/* m8-hypotenuse-median widget "sliding-ladder" (Thang trượt): the midpoint M of a ladder whose two ends slide on a wall and a floor.
 *   trace: guess the shape of the marks left by M, then slide the foot and compare
 *   dist: measure OM (O = the corner) in three places, then say what part of the ladder it is
 *   tilt: the same with a leaning wall: find two places where OM is clearly different
 * Everything is drawn to scale (48 px for 1 m).
 * Pure model: KL.widgets['m8-hypotenuse-median/sliding-ladder'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** Distance from the corner to the top of the ladder, measured along the wall. Foot at x, wall at `angle` degrees from the floor. */
  function reach(L, x, angle) {
    var a = angle * Math.PI / 180, s = x * Math.sin(a);
    return x * Math.cos(a) + Math.sqrt(L * L - s * s);
  }
  /** Ends and midpoint in metres, corner at (0, 0), floor along +x, y upwards. */
  function place(L, x, angle) {
    var a = angle * Math.PI / 180, y = reach(L, x, angle), top = { x: y * Math.cos(a), y: y * Math.sin(a) };
    return { foot: { x: x, y: 0 }, top: top, mid: { x: (x + top.x) / 2, y: top.y / 2 } };
  }
  function midDistance(L, x, angle) { var m = place(L, x, angle).mid; return Math.hypot(m.x, m.y); }

  var LENGTHS = [4, 5], GAMES = ['trace', 'dist', 'tilt'], STEP = 0.25, XMIN = 0.5, X0 = 1, TILT = 60, NEED = 0.2;
  var SHAPES = ['line', 'in', 'out'], PARTS = ['third', 'half', 'most'];
  function xMax(L) { return L - 0.25; }

  /** Which side of its chord the path of M bulges to, worked out from three real places of M. */
  function shapeOf(L, angle) {
    var a = place(L, XMIN, angle).mid, b = place(L, xMax(L), angle).mid, m = place(L, L / 2, angle).mid;
    var d = (b.x - a.x) * (m.y - a.y) - (b.y - a.y) * (m.x - a.x);   // > 0: on the far side from the corner
    return Math.abs(d) < 1e-6 ? 'line' : d > 0 ? 'out' : 'in';
  }
  var RATIO = { third: 1 / 3, half: 1 / 2, most: 2 / 3 };
  /** The part of the ladder that OM is (vertical wall), from the numbers alone. */
  function partOf(L, x) {
    var r = midDistance(L, x, 90) / L;
    return PARTS.filter(function (p) { return Math.abs(RATIO[p] - r) < 0.01; })[0] || null;
  }

  var model = { reach: reach, place: place, midDistance: midDistance, shapeOf: shapeOf, partOf: partOf, xMax: xMax,
    LENGTHS: LENGTHS, GAMES: GAMES, STEP: STEP, XMIN: XMIN, X0: X0, TILT: TILT, NEED: NEED, SHAPES: SHAPES, PARTS: PARTS };

  /** 2 decimals, comma in VI; "≈" when rounded. */
  function num(v) {
    var r = Math.round(v * 100) / 100, s = String(r), sign = Math.abs(v - r) > 1e-9 ? '≈ ' : '';
    return { vi: sign + s.replace('.', ','), en: sign + s };
  }
  function say(vi, en, list) {
    function put(s, l) { return s.replace(/\{(\d)\}/g, function (_, i) { var v = list[i]; return typeof v === 'object' ? v[l] : String(v); }); }
    return { vi: put(vi, 'vi'), en: put(en, 'en') };
  }

  var OX = 60, OY = 270, K = 48;
  function px(p) { return (Math.round((OX + p.x * K) * 100) / 100) + ',' + (Math.round((OY - p.y * K) * 100) / 100); }
  function dot(cls, p, r, fill) { var q = px(p).split(','); return '<circle class="' + cls + '" cx="' + q[0] + '" cy="' + q[1] + '" r="' + r + '" fill="' + fill + '"/>'; }
  function letter(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 24, weight: 700, fill: fill }); }

  function draw(st) {
    var angle = st.game === 'tilt' ? TILT : 90, p = place(st.L, st.x, angle), a = angle * Math.PI / 180, end = { x: 5.2 / Math.sin(a) * Math.cos(a), y: 5.2 };
    var out = '<rect width="400" height="308" rx="16" fill="#f8fafc"/>';
    out += '<path class="wall" d="M' + px({ x: 0, y: 0 }) + ' L' + px(end) + '" fill="none" stroke="#475569" stroke-width="5"/><path class="floor" d="M24,' + OY + ' H384" fill="none" stroke="#475569" stroke-width="5"/>';
    if (st.won && st.game === 'trace') out += '<path class="arc" d="M' + px(place(st.L, XMIN, 90).mid) + ' A' + st.L * K / 2 + ',' + st.L * K / 2 + ' 0 0 1 ' + px(place(st.L, xMax(st.L), 90).mid) + '" fill="none" stroke="#5eead4" stroke-width="16" stroke-linecap="round"/>';
    if (st.game !== 'trace' || st.won) out += '<path class="om" d="M' + px({ x: 0, y: 0 }) + ' L' + px(p.mid) + '" fill="none" stroke="#0f766e" stroke-width="4" stroke-dasharray="8 5"/>';
    out += '<path class="ladder" d="M' + px(p.foot) + ' L' + px(p.top) + '" fill="none" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>';
    if (st.game === 'trace') st.dots.forEach(function (x) { out += dot('trace', place(st.L, x, 90).mid, 4, '#ef4444'); });
    out += dot('mid', p.mid, 7, '#b91c1c');
    return out + letter(OX, OY + 28, 'O', '#0f172a') + '<circle class="key" cx="330" cy="36" r="7" fill="#b91c1c"/>' + letter(356, 44, 'M', '#b91c1c');
  }

  var TAB = {
    trace: { vi: 'Đoán vết', en: 'Guess the trail' },
    dist: { vi: 'Đo OM', en: 'Measure OM' },
    tilt: { vi: 'Tường nghiêng', en: 'Leaning wall' }
  };
  var ASK = {
    trace: { vi: 'M là điểm giữa thang. Khi chân thang trượt, M để lại một vết chấm. Con đoán vết có dạng nào, rồi kéo chân thang để xem.', en: 'M is the middle of the ladder. As the foot slides, M leaves a trail of dots. Guess its shape, then slide the foot to see.' },
    dist: { vi: 'O là góc tường. Con đo OM ở ít nhất ba vị trí cách xa nhau, rồi chọn xem OM bằng mấy phần chiều dài thang.', en: 'O is the corner. Measure OM in at least three places far apart, then say what part of the ladder OM is.' },
    tilt: { vi: 'Bây giờ tường nghiêng, góc giữa tường và sàn là 60°. Con tìm hai vị trí có OM chênh nhau từ 0,2 m trở lên và đo cả hai.', en: 'Now the wall leans: the angle between wall and floor is 60°. Find two places where OM differs by 0.2 m or more, and measure both.' }
  };
  var SHAPE = {
    line: { vi: 'Đoạn thẳng', en: 'A straight line' },
    'in': { vi: 'Cong về phía góc tường', en: 'Bulging towards the corner' },
    out: { vi: 'Cong ra xa góc tường', en: 'Bulging away from the corner' }
  };
  var PART = {
    third: { vi: 'Một phần ba thang', en: 'A third of the ladder' },
    half: { vi: 'Một nửa thang', en: 'Half of the ladder' },
    most: { vi: 'Hai phần ba thang', en: 'Two thirds of the ladder' }
  };
  var GUESS_FIRST = { vi: 'Con chọn một dự đoán trước đã.', en: 'Choose a guess first.' };
  var OVER = { vi: 'Lượt này đã kiểm tra rồi. Con bấm Làm lại, hoặc đổi thang.', en: 'This round is already checked. Press Start again, or change the ladder.' };
  var OTHER = { vi: 'Con đổi sang chiếc thang kia rồi làm lại nhé.', en: 'Switch to the other ladder and try again.' };

  function slidingLadder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m8-hypotenuse-median', '.m8hm-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.m8hm-lab .wk-seg button,.m8hm-lab .wk-btn{min-height:46px;min-width:48px}.m8hm-lab .wk-group{margin-top:.6rem}.m8hm-lab .wk-range{height:44px}');
    var st = { game: 'trace', L: 4, x: X0, guess: null, dots: [], rows: [], over: false, won: false, note: null };
    var lock = {}, ok = {}, redraw = [];
    var wrap = h('div.m8hm-lab');
    host.appendChild(wrap);

    function id(L) { return st.game + L; }
    function restart() { st.x = X0; st.guess = null; st.dots = []; st.rows = []; st.over = false; st.won = false; st.note = null; }

    /** A labelled group of buttons, made once. */
    function seg(role, label, values, name, on, press, show) {
      var btns = values.map(function (v) {
        return { v: v, el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }, [bi(name(v))]) };
      });
      var box = h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
      redraw.push(function () {
        box.hidden = !!show && !show();
        btns.forEach(function (b) { b.el.setAttribute('aria-pressed', on(b.v) ? 'true' : 'false'); });
      });
      return box;
    }
    function btn(role, label, press) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: function () { press(); render(); } }, [bi(label)]);
    }

    wrap.appendChild(seg('game', { vi: 'Chọn trò', en: 'Pick a game' }, GAMES, function (g) { return TAB[g]; }, function (g) { return st.game === g; }, function (g) { st.game = g; restart(); }));
    wrap.appendChild(seg('ladder', { vi: 'Chiều dài thang', en: 'Ladder length' }, LENGTHS, function (v) { return { vi: 'Thang ' + v + ' m', en: v + ' m ladder' }; }, function (v) { return st.L === v; }, function (v) { st.L = v; restart(); }));
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), asked = '';
    wrap.appendChild(ask);
    wrap.appendChild(seg('shape', { vi: 'Con đoán vết của M', en: 'Your guess for the trail of M' }, SHAPES, function (v) { return SHAPE[v]; }, function (v) { return st.guess === v; }, function (v) {
      if (st.over) { st.note = OVER; return; }
      if (lock[id(st.L)]) { st.note = OTHER; return; }
      if (st.dots.length > 1) { st.note = { vi: 'Con đã bắt đầu kéo rồi. Con xem hết vết rồi bấm So với dự đoán.', en: 'You have started sliding. See the whole trail, then press Compare with my guess.' }; return; }
      st.guess = v; st.dots = [st.x]; st.note = null;
    }, function () { return st.game === 'trace'; }));

    var pic = KL.svg.create(400, 308, { alt: { vi: 'Chiếc thang vẽ đúng tỉ lệ, hai đầu tựa vào tường và sàn. O là góc tường, chấm đỏ M là điểm giữa thang.', en: 'A ladder drawn to scale with its ends on the wall and the floor. O is the corner, the red dot M is the middle of the ladder.' } });
    pic.setAttribute('data-role', 'picture');
    wrap.appendChild(pic);
    var slider = h('input.wk-range', { type: 'range', min: XMIN, max: xMax(4), step: STEP, value: X0, 'data-role': 'foot', 'aria-label': KL.i18n.plain({ vi: 'Kéo chân thang', en: 'Slide the foot of the ladder' }),
      oninput: function (e) { moveTo(Number(e.target.value)); render(); } });
    wrap.appendChild(h('div.wk-group', null, [h('span.wk-label', null, [bi({ vi: 'Kéo chân thang', en: 'Slide the foot of the ladder' })]), slider]));
    var checkBtn = btn('check', { vi: 'So với dự đoán', en: 'Compare with my guess' }, compare), measureBtn = btn('measure', { vi: 'Đo OM ở đây', en: 'Measure OM here' }, measure);
    wrap.appendChild(h('div.wk-controls', null, [btn('nearer', { vi: 'Lại gần tường', en: 'Nearer the wall' }, function () { moveTo(st.x - STEP); }), btn('farther', { vi: 'Ra xa tường', en: 'Farther out' }, function () { moveTo(st.x + STEP); }),
      measureBtn, checkBtn, btn('reset', { vi: 'Làm lại', en: 'Start again' }, restart)]));
    wrap.appendChild(seg('part', { vi: 'OM bằng', en: 'OM is' }, PARTS, function (v) { return PART[v]; }, function (v) { return st.guess === v; }, choosePart, function () { return st.game === 'dist'; }));
    var value = h('div.wk-value', { 'data-role': 'value' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(value); wrap.appendChild(msg);

    function moveTo(x) {
      x = Math.max(XMIN, Math.min(xMax(st.L), Math.round(x / STEP) * STEP));
      if (st.game === 'trace' && st.guess === null) { st.note = lock[id(st.L)] ? OTHER : GUESS_FIRST; return; }
      if (st.game === 'trace') {   // a quick drag leaves every dot on its way
        for (var t = st.x, s = x > st.x ? STEP : -STEP; t !== x;) { t += s; if (st.dots.indexOf(t) < 0) st.dots.push(t); }
      }
      if (!st.over) st.note = null;
      st.x = x;
    }

    /** A round is settled: right opens everything, wrong sends the child to the other ladder first. */
    function settle(right, text) {
      st.over = true;
      if (right) {
        lock = {}; ok[id(st.L)] = true; st.won = true;
        st.note = { vi: 'Đúng. ' + text.vi, en: 'Right. ' + text.en };
        ctx.done(st.game);
        return;
      }
      lock[id(st.L)] = true;
      var all = LENGTHS.every(function (v) { return lock[st.game + v] || ok[st.game + v]; });
      if (all) lock = {};
      st.note = { vi: 'Chưa khớp. ' + text.vi + ' ' + (all ? 'Con bấm Làm lại để thử lần nữa.' : OTHER.vi), en: 'Not a match. ' + text.en + ' ' + (all ? 'Press Start again for another try.' : OTHER.en) };
    }

    function compare() {
      if (st.over) { st.note = OVER; return; }
      if (st.guess === null) { st.note = lock[id(st.L)] ? OTHER : GUESS_FIRST; return; }
      if (Math.min.apply(null, st.dots) > XMIN || Math.max.apply(null, st.dots) < xMax(st.L)) { st.note = { vi: 'Vết còn ngắn. Con kéo chân thang vào sát tường nhất rồi ra xa nhất.', en: 'The trail is still short. Slide the foot as near as it goes, then as far as it goes.' }; return; }
      var right = st.guess === shapeOf(st.L, 90);
      settle(right, right ? { vi: 'Mọi chấm đều cách O như nhau, nên vết là một cung tròn có tâm ở góc tường.', en: 'Every dot is equally far from O, so the trail is an arc of a circle centred at the corner.' }
        : { vi: 'Con nhìn lại các chấm: ở giữa vết, chấm nằm về phía nào so với đường thẳng nối hai đầu?', en: 'Look at the dots again: on which side of the straight line joining the ends are the middle ones?' });
    }

    function measure() {
      if (st.over && st.game === 'dist') { st.note = OVER; return; }
      if (st.rows.some(function (r) { return r.x === st.x; })) { st.note = { vi: 'Chỗ này con đo rồi. Con kéo chân thang sang chỗ khác.', en: 'You have measured here. Slide the foot somewhere else.' }; return; }
      st.rows.push({ x: st.x, om: midDistance(st.L, st.x, st.game === 'tilt' ? TILT : 90) });
      st.note = null;
      if (st.game === 'tilt' && !st.over) {
        var all = st.rows.map(function (r) { return r.om; }), gap = Math.max.apply(null, all) - Math.min.apply(null, all);
        if (gap >= NEED) settle(true, { vi: 'Góc giữa tường và sàn không vuông thì OM thay đổi theo chỗ đặt chân thang.', en: 'When wall and floor do not meet at a right angle, OM changes with the place of the foot.' });
        else if (st.rows.length > 1) st.note = { vi: 'Hai số đo còn gần nhau quá. Con kéo chân thang đi xa hơn rồi đo tiếp.', en: 'The measurements are still too close. Slide the foot farther and measure again.' };
      }
    }

    function choosePart(v) {
      if (st.over) { st.note = OVER; return; }
      if (lock[id(st.L)]) { st.note = OTHER; return; }
      var xs = st.rows.map(function (r) { return r.x; });
      if (xs.length < 3 || Math.max.apply(null, xs) - Math.min.apply(null, xs) < 1.5) { st.note = { vi: 'Con đo đủ ba vị trí cách xa nhau rồi mới chọn.', en: 'Measure three places far apart before you choose.' }; return; }
      st.guess = v;
      var right = v === partOf(st.L, st.x);
      settle(right, right ? { vi: 'Đặt chân thang ở đâu thì OM cũng bằng nửa chiều dài thang.', en: 'Wherever the foot is, OM is half the length of the ladder.' }
        : { vi: 'Con lấy chiều dài thang chia cho OM vừa đo xem được mấy.', en: 'Divide the length of the ladder by the OM you measured.' });
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      checkBtn.hidden = st.game !== 'trace'; measureBtn.hidden = st.game === 'trace';
      slider.setAttribute('max', String(xMax(st.L))); slider.value = String(st.x);
      pic.innerHTML = draw(st);
      if (asked !== st.game) { clear(ask).appendChild(bi(ASK[st.game])); asked = st.game; }
      var list = st.rows.map(function (r) { return num(r.om); });
      clear(value).appendChild(bi(list.length ? { vi: 'Các lần đo OM (m): ' + list.map(function (n) { return n.vi; }).join('; '), en: 'OM measured (m): ' + list.map(function (n) { return n.en; }).join('; ') }
        : say('Chân thang cách góc tường {0} m', 'The foot is {0} m from the corner', [num(st.x)])));
      clear(msg).appendChild(bi(st.note || { vi: 'Đây là hình mô phỏng trên máy, không phải việc để làm với thang thật.', en: 'This is a computer picture, not something to do with a real ladder.' }));
    }
    render();
    return { destroy: function () {} };
  }

  slidingLadder.model = model;
  KL.registerWidget('m8-hypotenuse-median/sliding-ladder', slidingLadder);
})(typeof window !== 'undefined' ? window : globalThis);
