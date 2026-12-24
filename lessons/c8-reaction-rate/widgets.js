/* [Gemini] c8-reaction-rate/rate-lab — Phòng thí nghiệm mô phỏng 4 yếu tố ảnh hưởng tốc độ phản ứng */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CONC_FACTOR = { low: 1, high: 2 };
  var TEMP_FACTOR = { cold: 1, warm: 2, hot: 3 };
  var SURF_FACTOR = { chunk: 1, powder: 2 };

  function rate(cond) {
    var c = cond || {};
    var cf = CONC_FACTOR[c.conc] || 1;
    var tf = TEMP_FACTOR[c.temp] || 1;
    var sf = SURF_FACTOR[c.surface] || 1;
    var catf = c.catalyst ? 3 : 1;
    return cf * tf * sf * catf;
  }

  /* Lưu ý: hệ số × chỉ là mô hình minh hoạ chiều tăng giảm theo SGK, không phải số đo cố định cho mọi phản ứng.
   * The factors only put the 24 settings in order; no number of times is ever shown to the pupil. */
  var LEVELS = (function () {
    var seen = [];
    [1, 2].forEach(function (c) { [1, 2, 3].forEach(function (t) { [1, 2].forEach(function (p) { [1, 3].forEach(function (k) {
      if (seen.indexOf(c * t * p * k) < 0) seen.push(c * t * p * k);
    }); }); }); });
    return seen.sort(function (a, b) { return a - b; });
  })();
  /** Bubbles drawn in a tube: one rule for both tubes, the same contents give the same number, a faster setting gives more. */
  function bubbles(cond) { return 3 + Math.round(LEVELS.indexOf(rate(cond)) * 1.5); }

  function compare(a, b) {
    var ra = rate(a);
    var rb = rate(b);
    if (ra > rb) return 'faster';
    if (ra < rb) return 'slower';
    return 'same';
  }

  function tasksDone(state) {
    var out = {};
    if (state && state.testedConc) out['t-conc'] = true;
    if (state && state.testedSurface) out['t-surface'] = true;
    if (state && state.testedCatalyst) out['t-cat'] = true;
    return out;
  }

  function rateLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var baseCond = { conc: 'low', temp: 'cold', surface: 'chunk', catalyst: false };
    var state = {
      conc: 'low',
      temp: 'cold',
      surface: 'chunk',
      catalyst: false,
      testedConc: false,
      testedSurface: false,
      testedCatalyst: false
    };
    var reported = {};

    var board = svg.create(400, 282, {
      alt: {
        vi: 'Hai ống nghiệm hở miệng đặt cạnh nhau: ống chuẩn không đổi, ống thử đổi theo các nút. Số bọt khí minh hoạ tốc độ phản ứng.',
        en: 'Two open test tubes side by side: the baseline tube stays the same, the test tube follows the buttons. The bubbles illustrate the reaction rate.'
      }
    });
    var readout = h('p.wk-msg', { 'aria-live': 'polite' });
    var note = h('p.wk-label', { style: 'margin-top:.5rem' }, [bi({
      vi: 'Đây là mô hình chung, chỉ cho thấy nhanh lên hay chậm đi, không phải số đo của một phản ứng. Thí nghiệm thật với HCl, H₂O₂ do thầy cô thực hiện.',
      en: 'This is a general model: it only shows faster or slower, not measurements of one reaction. Real HCl and H₂O₂ experiments are done by the teacher.'
    })]);
    var TEMP = { cold: { vi: 'Lạnh', en: 'Cold' }, warm: { vi: 'Ấm', en: 'Warm' }, hot: { vi: 'Nóng', en: 'Hot' } };
    var LIQUID = { cold: '#bae6fd', warm: '#fef08a', hot: '#fed7aa' };

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) {
          reported[id] = true;
          ctx.done(id);
        }
      });
    }

    function drawTube(cx, cond) {
      var l = cx - 48, r = cx + 48, i;
      board.appendChild(el('path', { d: 'M' + l + ' 100 V184 Q' + l + ' 212 ' + cx + ' 212 Q' + r + ' 212 ' + r + ' 184 V100 Z', fill: LIQUID[cond.temp] }));
      board.appendChild(el('path', { d: 'M' + (l - 7) + ' 62 H' + l + ' V184 Q' + l + ' 212 ' + cx + ' 212 Q' + r + ' 212 ' + r + ' 184 V62 H' + (r + 7), fill: 'none', stroke: '#475569', 'stroke-width': 3 }));
      /* the solid: one lump of 32 x 18, or 16 grains of 6 x 6 with the same total area */
      if (cond.surface === 'powder') {
        for (i = 0; i < 16; i++) board.appendChild(el('rect', { class: 'solid', x: cx - 28 + (i % 8) * 7, y: 201 - Math.floor(i / 8) * 7, width: 6, height: 6, fill: '#64748b' }));
      } else {
        board.appendChild(el('rect', { class: 'solid', x: cx - 16, y: 189, width: 32, height: 18, fill: '#64748b' }));
      }
      /* catalyst: black grains, always the same four */
      if (cond.catalyst) [[-36, 190], [-33, 180], [36, 190], [33, 180]].forEach(function (p) {
        board.appendChild(el('circle', { class: 'catalyst', cx: cx + p[0], cy: p[1], r: 4, fill: '#111827' }));
      });
      /* bubbles: always the first n places of one list, so equal tubes look equal */
      for (i = 0; i < bubbles(cond); i++) {
        board.appendChild(el('circle', { class: 'bubble', cx: cx - 36 + Math.round((0.1 + i * 0.7549) % 1 * 72), cy: 172 - Math.round((0.2 + i * 0.5698) % 1 * 64), r: 4, fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.5 }));
      }
    }

    function draw() {
      var faster = compare(state, baseCond) === 'faster';
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 282, rx: 14, fill: '#f8fafc' }));
      board.appendChild(svg.biText(105, 26, { vi: 'Ống chuẩn', en: 'Baseline' }, { size: 23, weight: 700, fill: '#334155' }));
      board.appendChild(svg.biText(295, 26, { vi: 'Ống thử', en: 'Test tube' }, { size: 23, weight: 700, fill: '#0369a1' }));
      drawTube(105, baseCond);
      drawTube(295, state);
      board.appendChild(svg.biText(200, 244, faster ? { vi: 'Nhanh hơn ống chuẩn', en: 'Faster than the baseline' } : { vi: 'Bằng ống chuẩn', en: 'Same as the baseline' },
        { size: 23, weight: 700, fill: faster ? '#15803d' : '#475569' }));

      concBtn.setAttribute('aria-pressed', state.conc === 'high' ? 'true' : 'false');
      tempBtn.setAttribute('aria-pressed', state.temp !== 'cold' ? 'true' : 'false');
      surfBtn.setAttribute('aria-pressed', state.surface === 'powder' ? 'true' : 'false');
      catBtn.setAttribute('aria-pressed', state.catalyst ? 'true' : 'false');
      KL.ui.clear(tempBtn);
      tempBtn.appendChild(bi({ vi: 'Nhiệt độ: ' + TEMP[state.temp].vi, en: 'Temperature: ' + TEMP[state.temp].en }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Ống chuẩn: 0,2 M, lạnh, dạng viên, không có chất xúc tác. Ống thử: ' + (state.conc === 'high' ? '2 M' : '0,2 M') + ', ' + TEMP[state.temp].vi.toLowerCase() + ', ' +
          (state.surface === 'powder' ? 'dạng bột mịn' : 'dạng viên') + '. ' + (state.catalyst ? 'Đã thêm chất xúc tác (hạt đen).' : 'Chưa thêm chất xúc tác.'),
        en: 'Baseline tube: 0.2 M, cold, lump, no catalyst. Test tube: ' + (state.conc === 'high' ? '2 M' : '0.2 M') + ', ' + TEMP[state.temp].en.toLowerCase() + ', ' +
          (state.surface === 'powder' ? 'fine powder' : 'lump') + '. ' + (state.catalyst ? 'Catalyst added (black grains).' : 'No catalyst added yet.')
      }));
    }

    function button(role, label, change) {
      return h('button.wk-btn', { type: 'button', 'data-factor': role, 'aria-pressed': 'false', onclick: function () { change(); checkTasks(); draw(); } }, label ? [bi(label)] : null);
    }
    var concBtn = button('conc', { vi: 'Nồng độ 2 M', en: 'Concentration 2 M' }, function () {
      state.conc = state.conc === 'low' ? 'high' : 'low';
      if (state.conc === 'high') state.testedConc = true;
    });
    var tempBtn = button('temp', null, function () {
      state.temp = state.temp === 'cold' ? 'warm' : (state.temp === 'warm' ? 'hot' : 'cold');
    });
    var surfBtn = button('surface', { vi: 'Dạng bột mịn', en: 'Fine powder' }, function () {
      state.surface = state.surface === 'chunk' ? 'powder' : 'chunk';
      if (state.surface === 'powder') state.testedSurface = true;
    });
    var catBtn = button('catalyst', { vi: 'Chất xúc tác', en: 'Catalyst' }, function () {
      state.catalyst = !state.catalyst;
      if (state.catalyst) state.testedCatalyst = true;
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-seg', { role: 'group', 'aria-label': 'Điều kiện của ống thử / Conditions of the test tube' }, [concBtn, tempBtn, surfBtn, catBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  rateLab.model = {
    rate: rate,
    bubbles: bubbles,
    compare: compare,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-reaction-rate/rate-lab', rateLab);
})(typeof window === 'undefined' ? globalThis : window);
