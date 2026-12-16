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

  function compare(a, b) {
    var ra = rate(a);
    var rb = rate(b);
    if (ra > rb) return 'faster';
    if (ra < rb) return 'slower';
    return 'same';
  }

  function tasksDone(state) {
    var out = {};
    if (state.testedConc) out['t-conc'] = true;
    if (state.testedSurface) out['t-surface'] = true;
    if (state.testedCatalyst) out['t-cat'] = true;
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

    var board = svg.create(420, 260, {
      alt: {
        vi: 'Hai ống nghiệm so sánh tốc độ thoát bọt khí minh hoạ giữa ống chuẩn và ống thay đổi nồng độ, nhiệt độ, diện tích bề mặt và chất xúc tác',
        en: 'Two test tubes comparing illustrative bubble rates between a baseline tube and an experimental tube with adjustable concentration, temperature, surface area, and catalyst'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawTube(cx, liquidFill, bubbleCount, cond) {
      /* Glass tube */
      board.appendChild(el('rect', { x: cx - 34, y: 66, width: 68, height: 130, rx: 24, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 2.5 }));
      /* Liquid */
      board.appendChild(el('rect', { x: cx - 31, y: 108, width: 62, height: 85, rx: 18, fill: liquidFill }));
      /* Solid reactant at bottom */
      if (cond.surface === 'powder') {
        for (var i = 0; i < 7; i++) {
          board.appendChild(el('circle', { cx: cx - 18 + i * 6, cy: 184 - (i % 2) * 4, r: 3.5, fill: '#64748b' }));
        }
      } else {
        board.appendChild(el('rect', { x: cx - 14, y: 170, width: 28, height: 16, rx: 4, fill: '#64748b', stroke: '#334155', 'stroke-width': 1.5 }));
      }
      /* Catalyst grains (unchanged amber dots) */
      if (cond.catalyst) {
        board.appendChild(el('circle', { cx: cx - 22, cy: 178, r: 4, fill: '#d97706', stroke: '#92400e', 'stroke-width': 1 }));
        board.appendChild(el('circle', { cx: cx + 22, cy: 178, r: 4, fill: '#d97706', stroke: '#92400e', 'stroke-width': 1 }));
      }
      /* Illustrative gas bubbles */
      var n = Math.min(bubbleCount, 12);
      for (var b = 0; b < n; b++) {
        var bx = cx - 18 + ((b * 13) % 36);
        var by = 160 - Math.floor((b * 46) / Math.max(n, 1)) - (b % 2) * 6;
        board.appendChild(el('circle', { cx: bx, cy: by, r: 3.8, fill: '#ffffff', stroke: '#0284c7', 'stroke-width': 1.4 }));
      }
    }

    function draw() {
      var rBase = rate(baseCond);
      var rExp = rate(state);
      var rel = compare(state, baseCond);
      var liqColor = state.temp === 'hot' ? '#fed7aa' : (state.temp === 'warm' ? '#fef08a' : '#bae6fd');

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 420, height: 260, rx: 14, fill: '#f8fafc' }));

      board.appendChild(svg.biText(115, 24, { vi: 'Ống chuẩn (×1)', en: 'Baseline (×1)' }, { size: 18, weight: 700, fill: '#334155' }));
      board.appendChild(svg.biText(305, 24, { vi: 'Ống thử (×' + rExp + ')', en: 'Test tube (×' + rExp + ')' }, { size: 18, weight: 700, fill: '#0369a1' }));

      drawTube(115, '#bae6fd', 2, baseCond);
      drawTube(305, liqColor, Math.min(2 + Math.round(rExp * 0.5), 12), state);

      var statusVi = rel === 'faster' ? ('Nhanh gấp ' + rExp + ' lần (minh hoạ)') : 'Bằng ống chuẩn (×1)';
      var statusEn = rel === 'faster' ? (rExp + '× faster (illustrative)') : 'Same as baseline (×1)';
      board.appendChild(svg.biText(210, 224, { vi: statusVi, en: statusEn }, { size: 18, weight: 700, fill: rel === 'faster' ? '#15803d' : '#475569' }));

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Mức tốc độ minh hoạ: ×' + rExp + ' so với ống chuẩn (×' + rBase + '). ' + (state.catalyst ? 'Hạt xúc tác (màu cam) giúp tăng tốc độ nhưng vẫn còn nguyên sau phản ứng.' : 'Chưa thêm chất xúc tác.'),
        en: 'Illustrative rate level: ×' + rExp + ' vs baseline (×' + rBase + '). ' + (state.catalyst ? 'Catalyst grains (amber) speed up the reaction and remain unchanged afterward.' : 'No catalyst added yet.')
      }));

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Lưu ý: hệ số × chỉ là mô hình minh hoạ chiều tăng giảm theo SGK, không phải số đo cố định cho mọi phản ứng.',
        en: 'Note: the × multiplier is an illustrative model showing direction of change, not a fixed measurement for every reaction.'
      }));
    }

    var concBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.conc = state.conc === 'low' ? 'high' : 'low';
        if (state.conc === 'high') state.testedConc = true;
        checkTasks();
        draw();
      }
    }, [bi({ vi: 'Đổi nồng độ (0,1 M ↔ 1 M)', en: 'Toggle conc. (0.1 M ↔ 1 M)' })]);

    var tempBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.temp = state.temp === 'cold' ? 'warm' : (state.temp === 'warm' ? 'hot' : 'cold');
        checkTasks();
        draw();
      }
    }, [bi({ vi: 'Đổi nhiệt độ (Lạnh → Ấm → Nóng)', en: 'Cycle temp (Cold → Warm → Hot)' })]);

    var surfBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.surface = state.surface === 'chunk' ? 'powder' : 'chunk';
        if (state.surface === 'powder') state.testedSurface = true;
        checkTasks();
        draw();
      }
    }, [bi({ vi: 'Đổi dạng hạt (Viên ↔ Bột mịn)', en: 'Toggle form (Lump ↔ Powder)' })]);

    var catBtn = h('button.wk-btn', {
      type: 'button',
      onclick: function () {
        state.catalyst = !state.catalyst;
        if (state.catalyst) state.testedCatalyst = true;
        checkTasks();
        draw();
      }
    }, [bi({ vi: 'Thêm / bỏ chất xúc tác', en: 'Add / remove catalyst' })]);

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [concBtn, tempBtn, surfBtn, catBtn]));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  rateLab.model = {
    rate: rate,
    compare: compare,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-reaction-rate/rate-lab', rateLab);
})(typeof window === 'undefined' ? globalThis : window);
