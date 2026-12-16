/* [Gemini] c8-fertilizers/npk-reader — Đọc ba chỉ số % khối lượng N, P₂O₅, K₂O trên bao phân NPK */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PRESETS = [
    {
      id: '16-16-8',
      label: 'NPK 16-16-8',
      n: 16, p: 16, k: 8,
      noteVi: 'Cân đối đạm–lân cho giai đoạn sinh trưởng.',
      noteEn: 'Balanced N–P for vegetative growth.'
    },
    {
      id: '20-20-15',
      label: 'NPK 20-20-15',
      n: 20, p: 20, k: 15,
      noteVi: 'Hàm lượng cao, bổ sung đều N, P₂O₅, K₂O.',
      noteEn: 'High-analysis blend of N, P₂O₅, and K₂O.'
    },
    {
      id: '15-5-20',
      label: 'NPK 15-5-20',
      n: 15, p: 5, k: 20,
      noteVi: 'Giàu kali giúp cứng cây, đậu quả và chịu lạnh.',
      noteEn: 'High potassium for sturdy stems and fruiting.'
    }
  ];

  var BAG_WEIGHTS = [25, 50];

  function findPreset(id) {
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].id === id) return PRESETS[i];
    }
    return PRESETS[0];
  }

  function nutrientKg(bagKg, pct) {
    return Math.round(bagKg * pct) / 100;
  }

  function bagBreakdown(bagKg, nPct, pPct, kPct) {
    var nKg = nutrientKg(bagKg, nPct);
    var pKg = nutrientKg(bagKg, pPct);
    var kKg = nutrientKg(bagKg, kPct);
    var otherKg = Math.round((bagKg - nKg - pKg - kKg) * 100) / 100;
    return { nKg: nKg, pKg: pKg, kKg: kKg, otherKg: otherKg };
  }

  function tasksDone(state) {
    var seen = (state && state.seen) || {};
    var out = {};
    if (seen['16-16-8:50']) out['t-16168'] = true;
    if (seen['15-5-20:50'] || seen['15-5-20:25']) out['t-highk'] = true;
    if (seen['16-16-8:25'] || seen['20-20-15:25'] || seen['15-5-20:25']) out['t-25kg'] = true;
    return out;
  }

  function npkReader(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = { presetId: '16-16-8', bagKg: 50, seen: { '16-16-8:50': true } };

    var board = svg.create(420, 214, {
      alt: {
        vi: 'Biểu đồ thanh hiển thị phần trăm và khối lượng N, P₂O₅, K₂O theo công thức NPK và khối lượng bao',
        en: 'Bar chart showing mass percentage and kilograms of N, P₂O₅, and K₂O for the chosen NPK bag'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function draw() {
      var p = findPreset(state.presetId);
      var b = bagBreakdown(state.bagKg, p.n, p.p, p.k);
      var scale = 8; /* 8 px per 1% => max 20% = 160 px */

      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 420, height: 214, rx: 14, fill: '#f8fafc' }));

      /* Generic bag card */
      board.appendChild(el('rect', { x: 16, y: 18, width: 112, height: 176, rx: 12, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }));
      board.appendChild(el('text', { x: 72, y: 60, 'text-anchor': 'middle', fill: '#15803d', 'font-size': 20, 'font-weight': 800 }, ['NPK']));
      board.appendChild(el('text', { x: 72, y: 100, 'text-anchor': 'middle', fill: '#14532d', 'font-size': 20, 'font-weight': 800 }, [p.id]));
      board.appendChild(el('text', { x: 72, y: 142, 'text-anchor': 'middle', fill: '#166534', 'font-size': 20, 'font-weight': 800 }, [state.bagKg + ' kg']));

      /* 3 proportional bars */
      var rows = [
        { label: 'N', pct: p.n, kg: b.nKg, y: 34, fill: '#22c55e', txt: '#15803d' },
        { label: 'P₂O₅', pct: p.p, kg: b.pKg, y: 92, fill: '#f59e0b', txt: '#b45309' },
        { label: 'K₂O', pct: p.k, kg: b.kKg, y: 150, fill: '#8b5cf6', txt: '#6d28d9' }
      ];
      rows.forEach(function (r) {
        board.appendChild(el('text', { x: 144, y: r.y + 22, fill: r.txt, 'font-size': 18, 'font-weight': 800 }, [r.label]));
        board.appendChild(el('rect', { x: 204, y: r.y, width: r.pct * scale, height: 28, rx: 6, fill: r.fill }));
        board.appendChild(el('text', { x: 212 + r.pct * scale, y: r.y + 21, fill: '#0f172a', 'font-size': 18, 'font-weight': 700 }, [r.pct + '% (' + r.kg + ' kg)']));
      });

      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: p.label + ' (' + state.bagKg + ' kg): ' + b.nKg + ' kg N, ' + b.pKg + ' kg P₂O₅, ' + b.kKg + ' kg K₂O (phụ gia: ' + b.otherKg + ' kg). ' + p.noteVi,
        en: p.label + ' (' + state.bagKg + ' kg): ' + b.nKg + ' kg N, ' + b.pKg + ' kg P₂O₅, ' + b.kKg + ' kg K₂O (filler: ' + b.otherKg + ' kg). ' + p.noteEn
      }));
    }

    var pBtns = PRESETS.map(function (item) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.presetId = item.id;
          state.seen[state.presetId + ':' + state.bagKg] = true;
          checkTasks();
          draw();
        }
      }, [item.label]);
    });

    var wBtns = BAG_WEIGHTS.map(function (w) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.bagKg = w;
          state.seen[state.presetId + ':' + state.bagKg] = true;
          checkTasks();
          draw();
        }
      }, [w + ' kg']);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, pBtns));
    host.appendChild(h('div.wk-controls', null, wBtns));
    host.appendChild(readout);
    checkTasks();
    draw();
  }

  npkReader.model = {
    PRESETS: PRESETS,
    BAG_WEIGHTS: BAG_WEIGHTS,
    nutrientKg: nutrientKg,
    bagBreakdown: bagBreakdown,
    tasksDone: tasksDone
  };

  KL.registerWidget('c8-fertilizers/npk-reader', npkReader);
})(typeof window === 'undefined' ? globalThis : window);
