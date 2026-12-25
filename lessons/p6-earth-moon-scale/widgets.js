/* p6-earth-moon-scale/widgets.js: xưởng chọn vật làm Mặt Trăng và mặt bằng lớp học 8 m
 * Mô hình thuần túy tách rời DOM để kiểm thử bằng node --test.
 * Hằng số chuẩn (NASA Moon Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html, truy cập 24/12/2026;
 *   NASA Earth Fact Sheet: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, truy cập 24/12/2026):
 *   EARTH_KM = 12742, MOON_KM = 3474, DIST_KM = 384400 (khoảng cách trung bình tâm tới tâm).
 * Vật làm Mặt Trăng: bóng bàn khoảng 4 cm, quả chanh khoảng 5,5 cm, quả cam khoảng 7,5 cm.
 * Hai bước, luôn đoán trước rồi mới thấy kết quả:
 *   Bước 1 (predict-moon-ball): ba cỡ Trái Đất 15, 20, 28 cm, mỗi cỡ hợp với một vật khác nhau. Cần đúng ngay lần đầu ở hai cỡ,
 *     nên bấm mãi một nút không xong. Hình vẽ Trái Đất và ba vật cùng một tỉ lệ (5 đơn vị = 1 cm).
 *   Bước 2 (test-sizes): thanh trượt 12 đến 36 cm, bước 4 cm; cần đúng ngay lần đầu ở 3 cỡ, có cỡ vừa phòng và có cỡ vượt phòng.
 *     Mặt bằng 28 đơn vị = 1 m; hai quả và khoảng cách vẽ đúng tỉ lệ, dấu tam giác chỉ chỗ vì hai quả rất nhỏ.
 * Cỡ đoán sai phải chờ tới khi đoán đúng một cỡ MỚI. Khi mọi cỡ còn lại đều đang chờ thì mở lại hết. "Bỏ chọn" không xoá dấu nào.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.models = KL.models || {};

  var EARTH_KM = 12742, MOON_KM = 3474, DIST_KM = 384400;
  var SIZE_RATIO = MOON_KM / EARTH_KM, DIST_RATIO = DIST_KM / EARTH_KM, ROOM_M = 8;

  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function fmtVi(n) { return String(n).replace('.', ','); }

  /* không xếp theo cỡ, để thứ tự nút không trùng thứ tự các cỡ Trái Đất */
  var MOON_CANDIDATES = [
    { id: 'lime', cm: 5.5, name: q('quả chanh', 'lime'), say: 'a lime', fill: '#84cc16', edge: '#3f6212' },
    { id: 'pingpong', cm: 4, name: q('bóng bàn', 'ping-pong'), say: 'a ping-pong ball', fill: '#ffffff', edge: '#475569' },
    { id: 'orange', cm: 7.5, name: q('quả cam', 'orange'), say: 'an orange', fill: '#fb923c', edge: '#9a3412' }
  ];
  var STEP1_CASES = [
    { earthCm: 15, expect: 'pingpong' },
    { earthCm: 20, expect: 'lime' },
    { earthCm: 28, expect: 'orange' }
  ];
  var SIZES = [12, 16, 20, 24, 28, 32, 36];
  var FITS = { fits: q('vừa phòng 8 m', 'that it fits the 8 m room'), overflow: q('vượt phòng 8 m', 'that it does not fit the 8 m room') };

  function computeScale(earthCm) {
    var d = Math.max(12, Math.min(36, Number(earthCm) || 16)), distM = r1(d * DIST_RATIO / 100);
    return { earthCm: d, moonCm: r1(d * SIZE_RATIO), distM: distM, fitsRoom: distM <= ROOM_M, scaleDenom: Math.round(EARTH_KM * 100000 / d) };
  }

  /** The marks of one step. guess(key, right) -> { counted, reopened, freed }. */
  function marks(cases) {
    var ok = {}, wait = {};
    function free() { Object.keys(wait).forEach(function (k) { delete wait[k]; }); }
    return {
      ok: ok, wait: wait,
      guess: function (key, right) {
        var out = { counted: false, reopened: false, freed: false };
        key = String(key);
        if (right && ok[key]) out.counted = true;
        else if (right && !wait[key]) { ok[key] = true; out.counted = true; out.freed = Object.keys(wait).length > 0; free(); }
        else if (!right && !ok[key]) wait[key] = true;
        if (Object.keys(wait).length && cases.every(function (k) { return ok[k] || wait[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function createModel() {
    return {
      view: 'moon', caseIdx: 0, lastPick: null, shown: {}, balls: marks(STEP1_CASES.map(function (c) { return c.earthCm; })),
      earthCm: 16, fitChoice: null, revealedSizes: {}, sizes: marks(SIZES)
    };
  }
  function currentCase(state) { return STEP1_CASES[state.caseIdx]; }
  function spoken(id) { var c = MOON_CANDIDATES.filter(function (x) { return x.id === id; })[0]; return q(c.name.vi, c.say); }

  var AGAIN = q(' Con làm đúng một ca mới rồi hãy quay lại.', ' Get a new case right, then come back.');
  var REOPEN = q(' Con được thử lại tất cả các ca.', ' You can try every case again.');
  function verdict(right, res, chosen, result, more) {
    var end = res.reopened ? REOPEN : AGAIN;
    if (!right) return q('Con đoán ' + chosen.vi + ', kết quả là ' + result.vi + '.' + end.vi, 'You predicted ' + chosen.en + '; the result is ' + result.en + '.' + end.en);
    if (!res.counted) return q('Dự đoán của con đúng, nhưng ca này chưa được tính.' + end.vi, 'Your prediction is right, but this case does not count yet.' + end.en);
    return q('Dự đoán của con đúng. ' + more.vi + (res.freed ? ' Con có thể quay lại ca đã sai.' : ''), 'Your prediction is right. ' + more.en + (res.freed ? ' You can go back to a case you got wrong.' : ''));
  }

  function setCase(state, earthCm) {
    STEP1_CASES.forEach(function (c, i) { if (c.earthCm === Number(earthCm)) state.caseIdx = i; });
    state.lastPick = null;
  }
  function submitMoonPick(state, pickId) {
    var cur = currentCase(state), right = pickId === cur.expect, res = state.balls.guess(cur.earthCm, right), sc = computeScale(cur.earthCm);
    state.lastPick = pickId;
    state.shown[cur.earthCm] = true;
    var done = getTaskStates(state)['predict-moon-ball'];
    var more = q('Trái Đất ' + cur.earthCm + ' cm thì Mặt Trăng rộng khoảng ' + fmtVi(sc.moonCm) + ' cm. ' + (done ? 'Con sang Bước 2 được rồi.' : 'Con thử tiếp một cỡ khác.'),
      'With a ' + cur.earthCm + ' cm Earth, the Moon is about ' + sc.moonCm + ' cm wide. ' + (done ? 'You can go on to Step 2.' : 'Now try another size.'));
    return { correct: right, counted: right && res.counted, reopened: res.reopened, msg: verdict(right, res, spoken(pickId), spoken(cur.expect), more) };
  }

  function setEarthCm(state, cm) {
    var sc = computeScale(Math.round(Number(cm)));
    state.earthCm = sc.earthCm;
    state.fitChoice = null;
    return sc;
  }
  function submitFitPick(state, choice) {
    var sc = computeScale(state.earthCm), answer = sc.fitsRoom ? 'fits' : 'overflow', right = choice === answer, res = state.sizes.guess(sc.earthCm, right);
    state.revealedSizes[sc.earthCm] = true;
    state.fitChoice = null;
    var more = q('Trái Đất ' + sc.earthCm + ' cm thì Mặt Trăng cách khoảng ' + fmtVi(sc.distM) + ' m.', 'With a ' + sc.earthCm + ' cm Earth, the Moon is about ' + sc.distM + ' m away.');
    return { correct: right, counted: right && res.counted, reopened: res.reopened, sc: sc, msg: verdict(right, res, FITS[choice], FITS[answer], more) };
  }
  /** Only the choice on screen goes; what was right or wrong stays. */
  function resetState(state) { state.fitChoice = null; state.lastPick = null; }

  function getTaskStates(state) {
    var good = Object.keys(state.sizes.ok).map(function (k) { return computeScale(k).fitsRoom; });
    return {
      'predict-moon-ball': Object.keys(state.balls.ok).length >= 2,
      'test-sizes': good.length >= 3 && good.indexOf(true) >= 0 && good.indexOf(false) >= 0
    };
  }

  KL.models['p6-earth-moon-scale/scale-lab'] = {
    EARTH_KM: EARTH_KM, MOON_KM: MOON_KM, DIST_KM: DIST_KM, SIZE_RATIO: SIZE_RATIO, DIST_RATIO: DIST_RATIO, ROOM_M: ROOM_M,
    MOON_CANDIDATES: MOON_CANDIDATES, STEP1_CASES: STEP1_CASES, SIZES: SIZES,
    computeScale: computeScale, createModel: createModel, currentCase: currentCase, setCase: setCase, submitMoonPick: submitMoonPick,
    setEarthCm: setEarthCm, submitFitPick: submitFitPick, resetState: resetState, getTaskStates: getTaskStates
  };

  if (!KL.registerWidget) return;

  var W = 400, PX_CM = 5, PX_M = 28, X0 = 24, Y = 164;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', RED = '#b91c1c', GREY = '#475569';

  KL.registerWidget('p6-earth-moon-scale/scale-lab', function (host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi, state = createModel(), note = null;
    KL.ui.addStyle('p6-earth-moon-scale', '.p6em-lab .kl-svg{max-width:460px;display:block;margin:0 auto}.p6em-lab .wk-seg button,.p6em-lab .wk-btn{min-height:46px}' +
      '.p6em-lab .wk-group{margin-top:.7rem}.p6em-row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.6rem}' +
      '.p6em-lab .is-ok{border-left:4px solid #15803d;padding-left:.6rem}.p6em-lab .is-warn{border-left:4px solid #d97706;padding-left:.6rem}');
    var wrap = h('div.p6em-lab');
    host.appendChild(wrap);

    var svg = S.create(W, 262, { alt: q('Hình thay đổi theo bước con chọn', 'The picture changes with the step') });
    svg.setAttribute('data-role', 'picture');
    var stats = h('div.wk-readout', { 'data-role': 'stats' });
    var msgEl = h('div.wk-msg', { 'data-role': 'msg', 'aria-live': 'polite' });

    function put(el, text) { KL.ui.clear(el).appendChild(bi(text)); }
    /** a row of buttons built once, so the keyboard focus is never lost */
    function seg(role, attr, items, onPick) {
      var btns = items.map(function (it) {
        var a = { type: 'button', 'aria-pressed': 'false', 'data-value': String(it.value), onclick: function () { onPick(it.value); render(); } };
        if (attr) a[attr] = String(it.value);
        return h('button', a, bi(it.label));
      });
      var box = h('div.wk-seg', { role: 'group', 'data-role': role }, btns);
      box.press = function (value) { btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === String(value) ? 'true' : 'false'); }); };
      box.btns = btns;
      return box;
    }
    function lbl(text, role) { var e = h('div.wk-label', role ? { 'data-role': role } : null); if (text) put(e, text); return e; }

    var stepSeg = seg('step', null, [{ value: 'moon', label: q('Bước 1: chọn Mặt Trăng', 'Step 1: pick the Moon') }, { value: 'room', label: q('Bước 2: bày trong phòng', 'Step 2: set it out') }],
      function (v) { state.view = v; state.lastPick = null; state.fitChoice = null; note = null; });

    /* Bước 1 */
    var caseSeg = seg('earth-size', null, STEP1_CASES.map(function (c) { return { value: c.earthCm, label: c.earthCm + ' cm' }; }), function (v) { setCase(state, v); note = null; });
    var moonLabel = lbl(null, 'step1-label');
    var moonSeg = seg('moon-picks', 'data-moon-pick', MOON_CANDIDATES.map(function (c) {
      return { value: c.id, label: q(c.name.vi + ', khoảng ' + fmtVi(c.cm) + ' cm', c.say.replace(/^an? /, '') + ', about ' + c.cm + ' cm') };
    }), function (v) { var r = submitMoonPick(state, v); note = { text: r.msg, tone: r.counted ? 'ok' : 'warn' }; });
    var box1 = h('div', null, [h('div.wk-group', null, [lbl(q('Trái Đất rộng', 'Earth is this wide')), caseSeg]), h('div.wk-group', null, [moonLabel, moonSeg])]);

    /* Bước 2 */
    var slider = h('input.wk-range', { type: 'range', min: '12', max: '36', step: '4', value: '16', 'data-role': 'earth-slider',
      'aria-label': 'Đường kính quả cầu Trái Đất, từ 12 đến 36 xăng-ti-mét. Width of the Earth ball, from 12 to 36 centimetres',
      oninput: function () { setEarthCm(state, slider.value); note = null; render(); } });
    var valBadge = h('span.wk-value', { 'data-role': 'size' });
    var fitSeg = seg('fit-picks', 'data-fit-pick', ['fits', 'overflow'].map(function (id) { return { value: id, label: id === 'fits' ? q('Vừa phòng 8 m', 'Fits the 8 m room') : q('Vượt phòng 8 m', 'Does not fit') }; }),
      function (v) { state.fitChoice = v; });
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'check-fit', onclick: function () {
      if (!state.fitChoice) note = { text: q('Con chọn một dự đoán trước đã.', 'Pick a prediction first.'), tone: 'warn' };
      else { var r = submitFitPick(state, state.fitChoice); note = { text: r.msg, tone: r.counted ? 'ok' : 'warn' }; }
      render();
    } }, bi(q('Kiểm tra cỡ này', 'Check this size')));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
      resetState(state);
      note = { text: q('Đã bỏ lựa chọn. Những ca đã làm vẫn giữ nguyên.', 'Choice cleared. The cases you have done stay as they are.'), tone: '' };
      render();
    } }, bi(q('Bỏ chọn', 'Clear choice')));
    var box2 = h('div', null, [
      h('div.wk-group', null, [lbl(q('Đổi cỡ quả cầu Trái Đất', 'Change the size of the Earth ball')), slider, valBadge]),
      h('div.wk-group', null, [lbl(q('Đoán: Mặt Trăng cách khoảng 30 lần bề rộng Trái Đất. Mô hình vừa hay vượt phòng?', 'Predict: the Moon is about 30 Earth widths away. Does the model fit the room?')), fitSeg]),
      h('div.p6em-row', null, [checkBtn, resetBtn])]);

    [stepSeg, svg, stats, msgEl, box1, box2].forEach(function (e) { wrap.appendChild(e); });

    function t(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 23, weight: 800, fill: fill || INK, anchor: anchor || 'middle' }); }
    function circle(x, y, r, fill, edge, w, more) { return '<circle cx="' + r2(x) + '" cy="' + y + '" r="' + r2(r) + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
    function line(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r2(x1) + '" y1="' + y1 + '" x2="' + r2(x2) + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
    function pointer(x, c) { return '<path d="M' + r2(x) + ',' + (Y - 7) + ' L' + r2(x - 7) + ',' + (Y - 20) + ' L' + r2(x + 7) + ',' + (Y - 20) + ' Z" fill="' + c + '"/>'; }

    /** Earth and the three objects at one scale: 5 units = 1 cm. */
    function drawMoon(cur, seen) {
      var out = '<rect width="400" height="262" rx="16" fill="#f8fafc"/>' + circle(92, 100, cur.earthCm * PX_CM / 2, BLUE, '#1e3a8a', 0, ' data-body="earth"') +
        t(92, 204, 'Trái Đất', 'Earth', INK);
      MOON_CANDIDATES.forEach(function (c, i) {
        var y = 50 + 76 * i, match = seen && c.id === cur.expect;
        if (match) out += '<rect x="188" y="' + (y - 35) + '" width="206" height="70" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3" data-role="match" data-id="' + c.id + '"/>';
        out += circle(218, y, c.cm * PX_CM / 2, c.fill, c.edge, 0, ' data-object="' + c.id + '"') + circle(218, y, c.cm * PX_CM / 2 - 1, 'none', c.edge, 2) + t(252, y + 1, c.name.vi, c.name.en, INK, 'start');
      });
      return out;
    }
    /** Floor plan, 28 units = 1 m, centre of Earth on the wall at 0 m. */
    function drawRoom(sc, seen) {
      var end = X0 + ROOM_M * PX_M, mx = X0 + sc.distM * PX_M, c = sc.fitsRoom ? GREEN : RED, m;
      var out = '<rect width="400" height="262" rx="16" fill="#f8fafc"/><rect x="' + X0 + '" y="24" width="' + ROOM_M * PX_M + '" height="176" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3" data-role="room"/>' +
        t((X0 + end) / 2, 56, 'lớp học 8 m', '8 m room', '#1d4ed8') + t(end + 58, 56, 'ngoài', 'outside', GREY);
      for (m = 0; m <= 12; m++) out += line(X0 + m * PX_M, 200, X0 + m * PX_M, m % 4 ? 207 : 213, INK, 2);
      [0, 4, 8, 12].forEach(function (x) { var s = x === 12 ? '12 m' : String(x); out += t(X0 + x * PX_M, 240, s, s); });
      if (seen) out += line(X0, Y, mx, Y, c, 2.5, true) + pointer(mx, GREY) + circle(mx, Y, sc.moonCm / 100 * PX_M / 2, INK, 'none', 0, ' data-body="moon"');
      else out += '<text x="178" y="176" text-anchor="middle" font-size="40" font-weight="800" fill="#6d28d9">?</text>';
      return out + pointer(X0, BLUE) + circle(X0, Y, sc.earthCm / 100 * PX_M / 2, BLUE, 'none', 0, ' data-body="earth"');
    }

    function show(e, on) { e.hidden = !on; e.style.display = on ? '' : 'none'; }
    function render() {
      var one = state.view === 'moon', cur = currentCase(state), sc = computeScale(one ? cur.earthCm : state.earthCm);
      var seen = one ? state.lastPick !== null : !!state.revealedSizes[sc.earthCm], facts = [], d;
      stepSeg.press(state.view); caseSeg.press(cur.earthCm); moonSeg.press(state.lastPick); fitSeg.press(state.fitChoice);
      show(box1, one); show(box2, !one);
      put(moonLabel, q('Đoán: Mặt Trăng rộng gần bằng 1/4 Trái Đất. Vật nào hợp với Trái Đất ' + cur.earthCm + ' cm?', 'Predict: the Moon is nearly 1/4 as wide as Earth. Which object goes with a ' + cur.earthCm + ' cm Earth?'));
      put(valBadge, state.earthCm + ' cm');
      slider.value = String(state.earthCm);
      slider.setAttribute('aria-valuetext', state.earthCm + ' cm');

      svg.innerHTML = one ? drawMoon(cur, seen) : drawRoom(sc, seen);
      svg.setAttribute('aria-label', KL.i18n.plain(one ? q('Trái Đất ' + cur.earthCm + ' cm bên cạnh quả chanh, bóng bàn và quả cam, vẽ cùng tỉ lệ.', 'A ' + cur.earthCm + ' cm Earth next to a lime, a ping-pong ball and an orange, at one scale.')
        : q('Lớp học dài 8 m nhìn từ trên, Trái Đất ' + sc.earthCm + ' cm ở sát tường.', 'An 8 m classroom from above, with a ' + sc.earthCm + ' cm Earth at the wall.')));

      facts.push(q('Trái Đất ' + sc.earthCm + ' cm', 'Earth ' + sc.earthCm + ' cm'));
      if (seen) {
        facts.push(q('Mặt Trăng khoảng ' + fmtVi(sc.moonCm) + ' cm', 'Moon about ' + sc.moonCm + ' cm'));
        if (!one) facts.push(q('Khoảng cách khoảng ' + fmtVi(sc.distM) + ' m', 'Distance about ' + sc.distM + ' m'));
      }
      KL.ui.clear(stats);
      facts.forEach(function (f) { stats.appendChild(bi(f, 'span', 'wk-value')); });

      d = note || (one ? { text: q('Con bấm vật con chọn. Lần đoán đầu tiên của mỗi cỡ mới được tính.', 'Press the object you pick. Only the first guess for each size counts.') }
        : { text: q('Con chọn cỡ, đoán, rồi bấm "Kiểm tra cỡ này".', 'Pick a size, predict, then press "Check this size".') });
      msgEl.className = 'wk-msg' + (d.tone ? ' is-' + d.tone : '');
      put(msgEl, d.text);

      var ts = getTaskStates(state);
      Object.keys(ts).forEach(function (k) { if (ts[k]) ctx.done(k); });
    }

    render();
    return { destroy: function () {} };
  });
})(typeof window !== 'undefined' ? window : globalThis);
