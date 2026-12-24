/* b8-fish-count/pond-capture-lab: a real mark-recapture experiment (Lincoln-Petersen).
 * The pond holds 262 fish, 40 of them marked. Every cast draws 50 fish at random, without replacement, so each haul is
 * different. The child counts the marked fish (task cast-net), then picks the most sensible estimate for THIS haul
 * (task predict-total). A wrong choice closes the haul: the child must cast again. The true number stays hidden until then.
 * ctx.props.rng (a function giving 0..1) replaces Math.random in tests; model.seeded(n) makes one from a seed.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var MARKED_M = 40, SAMPLE_N = 50, TRUE_TOTAL = 262, MAX_TRIES = 3;

  /** 50 fish drawn from 262 without replacement: true = marked. The order is random, so it can be drawn as it comes. */
  function sample(rng) {
    rng = rng || Math.random;
    var left = TRUE_TOTAL, marked = MARKED_M, out = [];
    for (var i = 0; i < SAMPLE_N; i++) { var hit = rng() < marked / left; out.push(hit); if (hit) marked--; left--; }
    return out;
  }
  function seeded(seed) {   // mulberry32
    var a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function countMarked(haul) { return haul.filter(Boolean).length; }
  /** null when m = 0: no estimate is possible. */
  function estimate(M, n, m) { return m > 0 ? Math.round(M * n / m) : null; }
  function sampleRatio(m, n) { return m / n; }
  /** The estimate and three wrong ways of combining the numbers, sorted; none within 20% of the estimate. */
  function choices(m) {
    var best = estimate(MARKED_M, SAMPLE_N, m);
    if (best === null) return [];
    var wrong = [];
    [MARKED_M + SAMPLE_N, MARKED_M * m, SAMPLE_N * m, MARKED_M * SAMPLE_N, SAMPLE_N, MARKED_M].forEach(function (v) {
      if (wrong.length < 3 && wrong.indexOf(v) < 0 && Math.abs(v - best) > 0.2 * best) wrong.push(v);
    });
    return wrong.concat(best).sort(function (a, b) { return a - b; });
  }

  function vi(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function en(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function fish(x, y, marked) {
    return '<g data-marked="' + marked + '" transform="translate(' + x + ',' + y + ') scale(0.62)"><path d="M18,0L30,-10V10Z" fill="#0369a1"/><ellipse cx="0" cy="0" rx="21" ry="12" fill="#0369a1"/><circle cx="-13" cy="-3" r="2.4" fill="#ffffff"/>' +
      (marked ? '<circle cx="4" cy="0" r="8" fill="#f97316" stroke="#ffffff" stroke-width="2.5"/>' : '') + '</g>';
  }
  function draw(haul) {
    function T(x, y, v, e, fill, size) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 800, fill: fill }); }
    var s = '';
    if (!haul) {
      s += '<rect x="12" y="70" width="376" height="176" rx="16" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>' + T(200, 30, 'Ao có 40 con mang dấu', '40 marked fish in the pond', '#0369a1') + T(200, 172, '?', '?', '#0369a1', 48);
      [[52, 104], [112, 128], [84, 176], [60, 220], [290, 100], [344, 140], [268, 216], [336, 206]].forEach(function (p, i) { s += fish(p[0], p[1], i === 2 || i === 5); });
    } else {
      s += '<rect x="8" y="70" width="384" height="176" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5"/>' + T(200, 30, 'Mẻ lưới lần 2: 50 con', 'Round 2 haul: 50 fish', '#c2410c');
      haul.forEach(function (marked, i) { s += fish(30 + (i % 10) * 37.5, 90 + Math.floor(i / 10) * 34, marked); });
    }
    return KL.svg.card(s, 258);
  }

  function pondCaptureWidget(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var rng = ctx && ctx.props && typeof ctx.props.rng === 'function' ? ctx.props.rng : Math.random;
    /* stage: start -> count -> estimate -> right | wrong (cast again); zero and miscount also need a new cast */
    var state = { stage: 'start', haul: null, m: 0, tries: 0, entered: null, pick: null, past: [], solved: false };
    var reported = {};
    function markDone(id) { if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); } }

    var picture = h('div', { 'data-role': 'picture', role: 'img' });
    var castBtn = h('button.wk-btn', { type: 'button', 'data-action': 'cast-net', onclick: cast }, bi({ vi: 'Thả lưới (50 con)', en: 'Cast net (50 fish)' }));
    var countIn = h('input', { type: 'number', min: '0', max: '50', step: '1', inputmode: 'numeric', 'data-role': 'count', 'aria-label': 'Số cá có dấu / Number of marked fish',
      style: 'width:5rem;min-height:44px;font-size:1.1rem;font-weight:800;text-align:center;border:2px solid var(--line);border-radius:12px',
      onkeydown: function (e) { if (e && e.key === 'Enter') { if (e.preventDefault) e.preventDefault(); count(); } } });
    var countBtn = h('button.wk-btn', { type: 'button', 'data-action': 'count', onclick: count }, bi({ vi: 'Kiểm tra số đếm', en: 'Check my count' }));
    var countRow = h('div.wk-controls', { 'data-role': 'count-row' }, [bi({ vi: 'Con đếm được bao nhiêu con mang dấu cam?', en: 'How many fish with orange marks did you count?' }, 'span', 'wk-label'), countIn, countBtn]);
    var seg = h('div.wk-seg', { role: 'group', 'aria-label': 'Ước lượng cả ao / Estimate for the whole pond' });
    var guessBtns = [0, 1, 2, 3].map(function (i) {
      var b = h('button', { type: 'button', 'data-choice': String(i), 'aria-pressed': 'false', onclick: function () { guess(i); } });
      seg.appendChild(b); return b;
    });
    var guessRow = h('div.wk-group', { 'data-role': 'guess-row' }, [bi({ vi: 'Theo mẻ này, cả ao có khoảng bao nhiêu con?', en: 'Judging by this haul, about how many fish are in the pond?' }, 'div', 'wk-label'), seg]);
    var message = h('div.wk-msg', { 'data-role': 'message', 'aria-live': 'polite' });
    var past = h('div.muted.small', { 'data-role': 'past' });
    [picture, h('div.wk-controls', null, [castBtn]), countRow, guessRow, message, past].forEach(function (el) { host.appendChild(el); });

    function cast() {
      state.haul = sample(rng); state.m = countMarked(state.haul);
      state.stage = 'count'; state.tries = 0; state.entered = null; state.pick = null;
      countIn.value = '';
      render();
    }
    function count() {
      if (state.stage !== 'count') return;
      var raw = String(countIn.value).trim(), value = Number(raw);
      if (raw === '' || !isFinite(value) || value < 0 || value > SAMPLE_N || value !== Math.floor(value)) { state.entered = 'bad'; render(); return; }
      state.entered = value;
      if (value === state.m) { markDone('cast-net'); state.stage = state.m ? 'estimate' : 'zero'; }
      else if (++state.tries >= MAX_TRIES) state.stage = 'miscount';
      render();
    }
    function guess(i) {
      if (state.stage !== 'estimate') return;
      state.pick = choices(state.m)[i];
      var best = estimate(MARKED_M, SAMPLE_N, state.m);
      if (state.pick === best) { state.stage = 'right'; state.solved = true; state.past.push(best); markDone('predict-total'); }
      else state.stage = 'wrong';
      render();
    }

    function words() {
      var m = state.m, best = estimate(MARKED_M, SAMPLE_N, m);
      switch (state.stage) {
        case 'start': return { vi: 'Bấm Thả lưới. Máy bốc ngẫu nhiên 50 con cá trong ao.', en: 'Press Cast net. The computer picks 50 fish from the pond at random.' };
        case 'count':
          if (state.entered === 'bad') return { vi: 'Con nhập một số nguyên từ 0 đến 50.', en: 'Enter a whole number from 0 to 50.' };
          if (state.entered !== null) return { vi: 'Số ' + state.entered + ' chưa khớp với mẻ lưới. Con đếm lại từng hàng, từ trái sang phải.', en: state.entered + ' does not match the haul. Count again row by row, from left to right.' };
          return { vi: 'Con đếm từng hàng, tìm những con mang dấu cam.', en: 'Count row by row and look for the orange marks.' };
        case 'miscount': return { vi: 'Ba lần chưa khớp rồi. Con thả lưới lấy mẻ khác và đếm thật chậm.', en: 'Three counts did not match. Cast again for a new haul and count slowly.' };
        case 'zero': return { vi: 'Mẻ này không có con nào mang dấu nên chưa ước lượng được. Con kéo lại nhé.', en: 'No marked fish in this haul, so there is no estimate yet. Cast again.' };
        case 'estimate': return { vi: 'Đếm đúng: ' + m + ' trong 50 con có dấu. Cả ao có 40 con mang dấu. Con chọn một ước lượng.', en: 'Right count: ' + m + ' of the 50 fish are marked. The whole pond has 40 marked fish. Choose an estimate.' };
        case 'wrong': return state.pick < best
          ? { vi: 'Khoảng ' + vi(state.pick) + ' con là quá ít so với mẻ này. Con thả lưới lấy mẻ khác, đếm rồi ước lượng lại.', en: 'About ' + en(state.pick) + ' fish is far too few for this haul. Cast again, count, and make a new estimate.' }
          : { vi: 'Khoảng ' + vi(state.pick) + ' con là quá nhiều so với mẻ này. Con thả lưới lấy mẻ khác, đếm rồi ước lượng lại.', en: 'About ' + en(state.pick) + ' fish is far too many for this haul. Cast again, count, and make a new estimate.' };
        default: return { vi: 'Hợp lí. Mẻ này cho khoảng ' + vi(best) + ' con. Ao thật có ' + TRUE_TOTAL + ' con. Con kéo thêm mẻ khác xem số ước lượng có đổi không.', en: 'Sensible. This haul gives about ' + en(best) + ' fish. The pond really has ' + TRUE_TOTAL + '. Cast again and see whether the estimate changes.' };
      }
    }
    function say(el, text) { ui.clear(el); if (text) el.appendChild(bi(text)); el.hidden = !text; }

    function render() {
      picture.innerHTML = draw(state.haul);
      picture.setAttribute('aria-label', state.haul ? 'Mẻ lưới 50 con cá, vài con có thể mang dấu cam / A haul of 50 fish, some may carry orange marks' : 'Ao cá chưa biết có bao nhiêu con / A pond with an unknown number of fish');
      countRow.hidden = state.stage !== 'count'; countRow.style.display = countRow.hidden ? 'none' : '';   // .wk-controls sets display, so [hidden] alone is not enough
      var asked = state.stage === 'estimate' || state.stage === 'right' || state.stage === 'wrong';
      guessRow.hidden = !asked; guessRow.style.display = asked ? '' : 'none';
      if (asked) choices(state.m).forEach(function (v, i) {
        ui.clear(guessBtns[i]).appendChild(bi({ vi: 'Khoảng ' + vi(v) + ' con', en: 'About ' + en(v) + ' fish' }));
        guessBtns[i].setAttribute('data-value', String(v));
        guessBtns[i].setAttribute('aria-pressed', String(state.pick === v));
      });
      say(message, words());
      say(past, state.past.length ? { vi: 'Các ước lượng của con: ' + state.past.map(vi).join('; ') + '. Số thật: ' + TRUE_TOTAL + '.', en: 'Your estimates: ' + state.past.map(en).join('; ') + '. True number: ' + TRUE_TOTAL + '.' } : null);
    }
    render();
  }

  pondCaptureWidget.model = { MARKED_M: MARKED_M, SAMPLE_N: SAMPLE_N, TRUE_TOTAL: TRUE_TOTAL, sample: sample, seeded: seeded, countMarked: countMarked, estimate: estimate, sampleRatio: sampleRatio, choices: choices };
  KL.registerWidget('b8-fish-count/pond-capture-lab', pondCaptureWidget);
})(typeof window !== 'undefined' ? window : globalThis);
