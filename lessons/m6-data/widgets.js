/* m6-data widgets (Toán 6 tập hai, Chương IX Bài 38–41, Kết nối tri thức).
 * "bar-chart-lab": interactive bar chart builder matching a 4-group frequency table.
 * Pure model: KL.widgets['m6-data/bar-chart-lab'].model (no DOM).
 * All data are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', GRID = '#e2e8f0', PAPER = '#f8fafc';
  var COLORS = ['#2563eb', '#16a34a', '#ea580c', '#7c3aed'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: compute exact bar pixel heights for data values at given scale (px per unit). */
  function barHeights(data, scale) {
    if (!Array.isArray(data)) return [];
    var s = Number(scale) || 0;
    return data.map(function (v) {
      var val = Math.max(0, Number(v) || 0);
      return r2(val * s);
    });
  }

  /** Pure chart geometry frame (vertical axis starts at 0). */
  function frame(o) {
    o = o || {};
    var w = o.w || 360, h = o.h || 260;
    var g = {
      w: w, h: h,
      x0: o.left === undefined ? 58 : o.left,
      x1: w - (o.right === undefined ? 18 : o.right),
      y0: o.top === undefined ? 64 : o.top,
      zeroY: o.zeroY === undefined ? 196 : o.zeroY,
      maxV: o.maxV || 24,
      step: o.step || 4
    };
    g.scale = (g.zeroY - g.y0) / g.maxV;
    g.ticks = [];
    for (var v = 0; v <= g.maxV + 1e-9; v += g.step) {
      g.ticks.push({ v: v, y: r2(g.zeroY - v * g.scale) });
    }
    return g;
  }

  /** Exact bar rectangles using barHeights(values, g.scale). */
  function barRects(values, g) {
    var heights = barHeights(values, g.scale);
    var n = values.length;
    var pitch = (g.x1 - g.x0) / n;
    var bw = Math.min(48, pitch * 0.62);
    return values.map(function (v, i) {
      var bh = heights[i];
      var cx = r2(g.x0 + i * pitch + pitch / 2);
      return {
        i: i, v: v,
        x: r2(cx - bw / 2),
        y: r2(g.zeroY - bh),
        w: r2(bw),
        h: bh,
        cx: cx
      };
    });
  }

  var DATASET = {
    title: { vi: 'Số sách đọc trong tháng', en: 'Books read this month' },
    labels: [
      { vi: 'Tổ 1', en: 'Gr 1' },
      { vi: 'Tổ 2', en: 'Gr 2' },
      { vi: 'Tổ 3', en: 'Gr 3' },
      { vi: 'Tổ 4', en: 'Gr 4' }
    ],
    target: [12, 20, 16, 8],
    maxV: 24,
    step: 4
  };

  /** Check which widget tasks are complete from state. */
  function tasksDone(state) {
    var s = state || {};
    var cur = Array.isArray(s.values) ? s.values : [];
    var tgt = Array.isArray(s.target) ? s.target : DATASET.target;
    var matched = cur.length === tgt.length && tgt.every(function (v, i) { return cur[i] === v; });
    return {
      matchChart: matched && !!s.checked,
      pickDiff: s.diffPick === 1
    };
  }

  /** Bilingual SVG text helper (viewBox width 360 -> font-size >= 16 meets 14 * 360 / 340 = 14.82). */
  function biText(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 18;
    var enSz = Math.max(15, Math.round(sz * 0.85));
    var anchor = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anchor + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anchor + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anchor + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function renderChartSvg(values, target, checked) {
    var g = frame({ w: 360, h: 256, maxV: DATASET.maxV, step: DATASET.step, top: 58, zeroY: 196 });
    var rects = barRects(values, g);
    var out = '<svg viewBox="0 0 ' + g.w + ' ' + g.h + '" xmlns="http://www.w3.org/2000/svg">';
    out += '<rect width="' + g.w + '" height="' + g.h + '" rx="14" fill="' + PAPER + '"/>';
    out += biText(g.w / 2, 24, DATASET.title.vi, DATASET.title.en, { size: 18, weight: 800 });
    g.ticks.forEach(function (t) {
      if (t.v > 0) out += '<line x1="' + g.x0 + '" y1="' + t.y + '" x2="' + g.x1 + '" y2="' + t.y + '" stroke="' + GRID + '" stroke-width="1.5"/>';
      out += '<text x="' + (g.x0 - 8) + '" y="' + r2(t.y + 6) + '" text-anchor="end" font-size="16" font-weight="700" fill="' + MUTED + '">' + t.v + '</text>';
    });
    out += '<path d="M' + g.x0 + ',' + (g.y0 - 8) + ' V' + g.zeroY + ' H' + g.x1 + '" fill="none" stroke="' + LINE + '" stroke-width="2.5" stroke-linecap="round"/>';
    rects.forEach(function (b, i) {
      var fill = COLORS[i % COLORS.length];
      if (checked) fill = (b.v === target[i]) ? '#16a34a' : '#dc2626';
      out += '<rect class="bar" data-i="' + i + '" data-v="' + b.v + '" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + Math.max(0, b.h) + '" rx="5" fill="' + fill + '"/>';
      out += '<text x="' + b.cx + '" y="' + r2(b.y - 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="' + INK + '">' + b.v + '</text>';
      out += biText(b.cx, g.zeroY + 24, DATASET.labels[i].vi, DATASET.labels[i].en, { size: 16, weight: 700 });
    });
    out += '</svg>';
    return out;
  }

  var model = {
    DATASET: DATASET,
    barHeights: barHeights,
    frame: frame,
    barRects: barRects,
    tasksDone: tasksDone,
    renderChartSvg: renderChartSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m6-data-bar',
      '.m6db-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m6db-tbl{border-collapse:collapse;width:100%;max-width:380px;font-size:.95rem}' +
      '.m6db-tbl th,.m6db-tbl td{border:1px solid #cbd5e1;padding:.25rem .45rem;text-align:center;font-weight:700}' +
      '.m6db-tbl th{background:#eff6ff;color:#1e3a8a}' +
      '.m6db-svg svg{display:block;width:100%;max-width:380px}' +
      '.m6db-ctrls{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;max-width:380px}' +
      '.m6db-col{display:flex;flex-direction:column;align-items:center;gap:.2rem;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:.3rem .2rem}' +
      '.m6db-row{display:flex;gap:.25rem}' +
      '.m6db-btn{border:1px solid #94a3b8;background:#fff;border-radius:8px;padding:.2rem .55rem;font-weight:800;cursor:pointer}' +
      '.m6db-btn:hover{background:#eff6ff}'
    );

    var state = { values: [4, 4, 4, 4], target: DATASET.target.slice(), checked: false, diffPick: null };
    var wrap = h('div.m6db-wrap');
    var tbl = h('table.m6db-tbl');
    var headRow = h('tr', null, [h('th', null, bi({ vi: 'Tổ', en: 'Group' }))].concat(
      DATASET.labels.map(function (lb) { return h('th', null, bi(lb)); })
    ));
    var valRow = h('tr', null, [h('th', null, bi({ vi: 'Số sách', en: 'Books' }))].concat(
      DATASET.target.map(function (v) { return h('td', null, String(v)); })
    ));
    tbl.appendChild(headRow);
    tbl.appendChild(valRow);

    var svgHost = h('div.m6db-svg', { 'data-role': 'chart' });
    var ctrls = h('div.m6db-ctrls');
    var actions = h('div.wk-seg');
    var qWrap = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function adjust(i, delta) {
      state.checked = false;
      state.values[i] = Math.max(0, Math.min(DATASET.maxV, state.values[i] + delta));
      draw();
    }

    function check() {
      state.checked = true;
      var done = tasksDone(state);
      draw();
      if (done.matchChart) {
        if (ctx && ctx.done) ctx.done('build-bars');
        say({
          vi: 'Chính xác! Cả 4 cột đều đúng chiều cao theo bảng (12, 20, 16, 8).',
          en: 'Spot on! All 4 bars match the table heights (12, 20, 16, 8).'
        });
      } else {
        var wrong = [];
        state.values.forEach(function (v, i) { if (v !== state.target[i]) wrong.push(DATASET.labels[i].vi); });
        say({
          vi: 'Cột màu đỏ chưa khớp bảng: ' + wrong.join(', ') + '. Chỉnh lại rồi bấm Kiểm tra nhé.',
          en: 'Red bars do not match the table yet. Adjust them and press Check again.'
        });
      }
    }

    function pickDiff(idx) {
      state.diffPick = idx;
      var done = tasksDone(state);
      draw();
      if (done.pickDiff) {
        if (ctx && ctx.done) ctx.done('read-diff');
        say({
          vi: 'Đúng! Tổ 2 đọc 20 quyển, nhiều hơn Tổ 4 (8 quyển) đúng 20 − 8 = 12 quyển.',
          en: 'Right! Group 2 read 20 books, which is 20 − 8 = 12 more than Group 4 (8).'
        });
      } else {
        say({
          vi: 'Chưa đúng. Tổ 4 có 8 quyển; tìm tổ có 8 + 12 = 20 quyển.',
          en: 'Not quite. Group 4 has 8 books; find the group with 8 + 12 = 20 books.'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderChartSvg(state.values, state.target, state.checked);
      ui.clear(ctrls);
      DATASET.labels.forEach(function (lb, i) {
        var col = h('div.m6db-col', null, [
          h('strong', null, bi(lb)),
          h('div.m6db-row', null, [
            h('button.m6db-btn', { type: 'button', 'data-role': 'dec-' + i, onclick: function () { adjust(i, -2); } }, '−'),
            h('button.m6db-btn', { type: 'button', 'data-role': 'inc-' + i, onclick: function () { adjust(i, 2); } }, '+')
          ])
        ]);
        ctrls.appendChild(col);
      });
      ui.clear(actions);
      actions.appendChild(h('button', { type: 'button', 'data-role': 'check', onclick: check }, bi({ vi: 'Kiểm tra biểu đồ', en: 'Check chart' })));
      actions.appendChild(h('button', { type: 'button', 'data-role': 'reset', onclick: function () { state.values = [4, 4, 4, 4]; state.checked = false; draw(); } }, bi({ vi: 'Đặt lại', en: 'Reset' })));

      ui.clear(qWrap);
      DATASET.labels.forEach(function (lb, i) {
        qWrap.appendChild(h('button', {
          type: 'button',
          'data-role': 'diff-' + i,
          'aria-pressed': String(state.diffPick === i),
          onclick: function () { pickDiff(i); }
        }, bi(lb)));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: '1. Chỉnh chiều cao 4 cột cho khớp bảng số liệu:', en: '1. Adjust the 4 bars to match the data table:' })));
    wrap.appendChild(tbl);
    wrap.appendChild(svgHost);
    wrap.appendChild(ctrls);
    wrap.appendChild(actions);
    wrap.appendChild(h('div.wk-label', null, bi({ vi: '2. Tổ nào đọc nhiều hơn Tổ 4 đúng 12 quyển?', en: '2. Which group read exactly 12 more books than Group 4?' })));
    wrap.appendChild(qWrap);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({ vi: 'Dùng nút + / − để chỉnh từng cột rồi bấm Kiểm tra biểu đồ.', en: 'Use + / − to adjust each bar, then press Check chart.' });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m6-data/bar-chart-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
