/* CHỜ ĐỐI CHIẾU SGK — s5-environment/widgets.js
 * Nguồn và bản quyền: 100% tự viết mới và tự vẽ SVG gốc cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.
 * Pure model attached to KL.widgets['s5-environment/valley'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.widgets = KL.widgets || {};

  function biHtml(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  /* ---------- Pure simplified valley model (16 states = 2^4) ---------- */
  var KEYS = ['forest', 'factory', 'litter', 'fertilizer'];

  var RANK = {
    water: { clean: 3, littered: 2, muddy: 1, algae: 1, polluted: 0 },
    soil: { held: 1, washed: 0 },
    fish: { healthy: 2, stressed: 1, gone: 0 },
    litter: { clean: 1, downstream: 0 }
  };

  function run(state) {
    var s = state || {};
    var forest = s.forest === 'cut' ? 'cut' : 'keep';
    var factory = s.factory === 'dump' ? 'dump' : 'filter';
    var litterIn = s.litter === 'stream' ? 'stream' : 'collect';
    var fertilizer = s.fertilizer === 'excess' ? 'excess' : 'balanced';

    var soil = forest === 'cut' ? 'washed' : 'held';
    var litter = litterIn === 'stream' ? 'downstream' : 'clean';

    var water = 'clean';
    if (factory === 'dump' || (forest === 'cut' && fertilizer === 'excess')) {
      water = 'polluted';
    } else if (forest === 'cut') {
      water = 'muddy';
    } else if (fertilizer === 'excess') {
      water = 'algae';
    } else if (litterIn === 'stream') {
      water = 'littered';
    }

    var harms = (forest === 'cut' ? 1 : 0) +
      (factory === 'dump' ? 2 : 0) +
      (litterIn === 'stream' ? 1 : 0) +
      (fertilizer === 'excess' ? 1 : 0);
    var fish = harms === 0 ? 'healthy' : (harms === 1 ? 'stressed' : 'gone');

    return { water: water, soil: soil, fish: fish, litter: litter };
  }

  function cause(before, after) {
    var b = before || {};
    var a = after || {};
    var changed = KEYS.filter(function (k) { return b[k] !== a[k]; });
    var bOut = run(b);
    var aOut = run(a);
    var improved = [];
    var worsened = [];
    ['water', 'soil', 'fish', 'litter'].forEach(function (metric) {
      var br = RANK[metric][bOut[metric]];
      var ar = RANK[metric][aOut[metric]];
      if (ar > br) improved.push(metric);
      else if (ar < br) worsened.push(metric);
    });
    return {
      changed: changed,
      before: bOut,
      after: aOut,
      improved: improved,
      worsened: worsened
    };
  }

  var model = {
    KEYS: KEYS,
    run: run,
    cause: cause
  };

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'html') node.innerHTML = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'style') node.setAttribute('style', attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c == null) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function btnStyle(active, warn) {
    var bg = active ? (warn ? '#b91c1c' : '#1d4ed8') : '#ffffff';
    var bd = active ? (warn ? '#b91c1c' : '#1d4ed8') : '#cbd5e1';
    var col = active ? '#ffffff' : '#1e293b';
    return 'min-height:44px;padding:8px 12px;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;' +
      'border:2px solid ' + bd + ';background:' + bg + ';color:' + col + ';';
  }

  function setBtnColors(btn, active, warn) {
    btn.setAttribute('style', btnStyle(active, warn));
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '';
    }
  }

  /* ---------- Top-down Valley SVG ---------- */
  function renderValleySvg(state, rained) {
    var out = rained ? run(state) : { water: 'clean', soil: 'held', fish: 'healthy', litter: 'clean' };
    var waterCol = {
      clean: '#38bdf8',
      littered: '#60a5fa',
      muddy: '#b45309',
      algae: '#65a30d',
      polluted: '#64748b'
    }[out.water] || '#38bdf8';

    var svg = KL.svg.el('svg', { viewBox: '0 0 400 250', width: '100%', role: 'img' }, []);
    /* Meadow background */
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 14, fill: '#ecfdf5' }, []));
    /* Hillside top-left */
    svg.appendChild(KL.svg.el('path', {
      d: 'M0,14 Q0,0 14,0 L185,0 Q165,68 115,98 Q62,122 0,112 Z',
      fill: state.forest === 'cut' ? '#d6d3d1' : '#bbf7d0'
    }, []));

    /* Trees or stumps on hillside */
    if (state.forest === 'keep') {
      [[34, 34], [74, 28], [116, 36], [54, 72], [98, 66]].forEach(function (pt) {
        svg.appendChild(KL.svg.el('g', { class: 'obj-tree' }, [
          KL.svg.el('circle', { cx: pt[0], cy: pt[1], r: 15, fill: '#15803d' }, []),
          KL.svg.el('circle', { cx: pt[0] - 4, cy: pt[1] - 4, r: 7, fill: '#22c55e' }, [])
        ]));
      });
    } else {
      [[34, 34], [74, 28], [116, 36], [54, 72], [98, 66]].forEach(function (pt) {
        svg.appendChild(KL.svg.el('g', { class: 'obj-stump' }, [
          KL.svg.el('circle', { cx: pt[0], cy: pt[1], r: 7, fill: '#92400e' }, []),
          KL.svg.el('circle', { cx: pt[0], cy: pt[1], r: 3, fill: '#fde68a' }, [])
        ]));
      });
      if (rained) {
        svg.appendChild(KL.svg.el('path', {
          d: 'M116,72 Q132,92 150,112 M112,92 Q126,112 144,130',
          fill: 'none', stroke: '#92400e', 'stroke-width': 5, 'stroke-linecap': 'round'
        }, []));
      }
    }

    /* Stream curving from top-mid to bottom-right */
    svg.appendChild(KL.svg.el('path', {
      d: 'M172,0 C176,65 138,108 188,154 C228,192 268,204 345,250 L292,250 C228,210 190,196 152,158 C102,108 136,64 134,0 Z',
      fill: waterCol
    }, []));

    /* Farm fields top-right */
    svg.appendChild(KL.svg.el('rect', {
      x: 242, y: 18, width: 136, height: 78, rx: 10,
      fill: state.fertilizer === 'excess' ? '#d9f99d' : '#bef264',
      stroke: '#65a30d', 'stroke-width': 2
    }, []));
    [30, 88].forEach(function (ry) {
      svg.appendChild(KL.svg.el('line', { x1: 254, y1: ry, x2: 366, y2: ry, stroke: '#4d7c0f', 'stroke-width': 2, 'stroke-dasharray': '8 4' }, []));
    });
    if (rained && state.fertilizer === 'excess') {
      svg.appendChild(KL.svg.el('path', {
        d: 'M242,74 Q208,82 178,104',
        fill: 'none', stroke: '#4d7c0f', 'stroke-width': 5, 'stroke-dasharray': '5 4'
      }, []));
    }

    /* Small workshop bottom-left */
    svg.appendChild(KL.svg.el('g', { class: 'obj-workshop' }, [
      KL.svg.el('rect', { x: 24, y: 146, width: 68, height: 42, rx: 6, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 2 }, []),
      KL.svg.el('rect', { x: 34, y: 134, width: 14, height: 14, fill: '#64748b' }, []),
      KL.svg.el('line', { x1: 92, y1: 168, x2: 148, y2: 168, stroke: '#475569', 'stroke-width': 5 }, [])
    ]));
    if (rained && state.factory === 'dump') {
      svg.appendChild(KL.svg.el('circle', { cx: 158, cy: 168, r: 12, fill: '#475569', opacity: 0.75 }, []));
    }

    /* Village houses bottom-right */
    [[326, 134], [356, 168]].forEach(function (h) {
      svg.appendChild(KL.svg.el('g', { class: 'obj-house' }, [
        KL.svg.el('rect', { x: h[0], y: h[1], width: 26, height: 22, rx: 3, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2 }, []),
        KL.svg.el('polygon', { points: (h[0] - 3) + ',' + h[1] + ' ' + (h[0] + 13) + ',' + (h[1] - 12) + ' ' + (h[0] + 29) + ',' + h[1], fill: '#ea580c' }, [])
      ]));
    });

    /* Fish in stream */
    if (out.fish === 'healthy') {
      [[154, 72], [174, 140], [234, 198]].forEach(function (f) {
        svg.appendChild(KL.svg.el('g', { class: 'obj-fish' }, [
          KL.svg.el('ellipse', { cx: f[0], cy: f[1], rx: 8, ry: 4, fill: '#f97316' }, []),
          KL.svg.el('polygon', { points: (f[0] - 7) + ',' + f[1] + ' ' + (f[0] - 13) + ',' + (f[1] - 4) + ' ' + (f[0] - 13) + ',' + (f[1] + 4), fill: '#f97316' }, [])
        ]));
      });
    } else if (out.fish === 'stressed') {
      svg.appendChild(KL.svg.el('g', { class: 'obj-fish' }, [
        KL.svg.el('ellipse', { cx: 154, cy: 72, rx: 7, ry: 4, fill: '#fdba74' }, []),
        KL.svg.el('polygon', { points: '147,72 142,68 142,76', fill: '#fdba74' }, [])
      ]));
    }

    /* Litter downstream if dumped in stream and rained */
    if (rained && out.litter === 'downstream') {
      [[252, 206], [278, 222], [302, 232]].forEach(function (pt) {
        svg.appendChild(KL.svg.el('g', { class: 'obj-litter' }, [
          KL.svg.el('rect', { x: pt[0], y: pt[1], width: 11, height: 7, rx: 2, fill: '#ef4444' }, []),
          KL.svg.el('circle', { cx: pt[0] + 15, cy: pt[1] + 4, r: 4, fill: '#facc15' }, [])
        ]));
      });
    }

    /* Rain drops if rained */
    if (rained) {
      [[48, 12], [198, 16], [296, 10], [362, 112]].forEach(function (r) {
        svg.appendChild(KL.svg.el('line', {
          x1: r[0], y1: r[1], x2: r[0] - 4, y2: r[1] + 10,
          stroke: '#0284c7', 'stroke-width': 2, 'stroke-linecap': 'round'
        }, []));
      });
    }

    /* Bilingual labels (>= 17) */
    svg.appendChild(KL.svg.biText(64, 104, { vi: 'Rừng dốc', en: 'Hill forest' }, { size: 20, weight: 800, fill: '#14532d' }));
    svg.appendChild(KL.svg.biText(310, 56, { vi: 'Ruộng', en: 'Fields' }, { size: 20, weight: 800, fill: '#365314' }));
    svg.appendChild(KL.svg.biText(58, 212, { vi: 'Xưởng', en: 'Workshop' }, { size: 20, weight: 800, fill: '#334155' }));
    svg.appendChild(KL.svg.biText(356, 212, { vi: 'Xóm', en: 'Village' }, { size: 20, weight: 800, fill: '#9a3412' }));
    return svg;
  }

  function renderPredictSvg() {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 184', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 184, rx: 14, fill: '#f8fafc' }, []));
    /* Stream band */
    svg.appendChild(KL.svg.el('path', {
      d: 'M24,62 Q140,48 220,76 Q300,104 376,84 L376,120 Q300,140 220,112 Q140,84 24,98 Z',
      fill: '#60a5fa'
    }, []));
    /* Flow arrow */
    svg.appendChild(KL.svg.el('path', {
      d: 'M78,76 L154,84 M142,76 L154,84 L141,92',
      fill: 'none', stroke: '#ffffff', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, []));
    /* Litter gathered downstream */
    [[294, 96], [318, 102], [340, 94]].forEach(function (pt) {
      svg.appendChild(KL.svg.el('rect', { x: pt[0], y: pt[1], width: 12, height: 8, rx: 2, fill: '#ef4444' }, []));
    });
    svg.appendChild(KL.svg.biText(86, 26, { vi: 'Thượng nguồn', en: 'Upstream' }, { size: 20, weight: 800, fill: '#1e293b' }));
    svg.appendChild(KL.svg.biText(318, 26, { vi: 'Hạ lưu', en: 'Downstream' }, { size: 20, weight: 800, fill: '#b91c1c' }));
    svg.appendChild(KL.svg.biText(200, 152, { vi: 'Nước chảy cuốn rác về hạ lưu', en: 'Flowing water carries litter down' }, { size: 20, weight: 800, fill: '#1d4ed8' }));
    return svg;
  }

  /* ---------- Widget factory ---------- */
  function widget(container, ctx) {
    var state = {
      tab: 'explore',
      cfg: { forest: 'keep', factory: 'filter', litter: 'collect', fertilizer: 'balanced' },
      rained: false,
      seen: {},
      detStart: { forest: 'cut', factory: 'filter', litter: 'stream', fertilizer: 'balanced' },
      detCfg: { forest: 'cut', factory: 'filter', litter: 'stream', fertilizer: 'balanced' },
      detChecked: false,
      predChoice: null,
      predRevealed: false
    };

    var TOGGLES = [
      { key: 'forest', good: 'keep', bad: 'cut', viLabel: 'Rừng dốc:', enLabel: 'Hill forest:', viGood: 'Giữ rừng', enGood: 'Keep trees', viBad: 'Chặt trụi', enBad: 'Cut all' },
      { key: 'factory', good: 'filter', bad: 'dump', viLabel: 'Nước xưởng:', enLabel: 'Workshop:', badFirst: true, viGood: 'Lọc trước', enGood: 'Filter it', viBad: 'Xả thẳng', enBad: 'Pour out' },
      { key: 'litter', good: 'collect', bad: 'stream', viLabel: 'Rác thải:', enLabel: 'Litter:', badFirst: true, viGood: 'Bỏ thùng', enGood: 'Use bins', viBad: 'Vứt suối', enBad: 'In stream' },
      { key: 'fertilizer', good: 'balanced', bad: 'excess', viLabel: 'Phân bón:', enLabel: 'Fertiliser:', viGood: 'Vừa đủ', enGood: 'Balanced', viBad: 'Quá nhiều', enBad: 'Too much' }
    ];

    function summaryText(out) {
      var waterVi = { clean: 'trong', littered: 'có rác nổi', muddy: 'đục bùn', algae: 'xanh vì nhiều tảo', polluted: 'ô nhiễm nặng' }[out.water];
      var waterEn = { clean: 'clear', littered: 'littered', muddy: 'muddy', algae: 'green with algae', polluted: 'heavily polluted' }[out.water];
      var fishVi = { healthy: 'cá bơi khoẻ', stressed: 'cá ít đi', gone: 'cá biến mất' }[out.fish];
      var fishEn = { healthy: 'the fish are healthy', stressed: 'there are fewer fish', gone: 'the fish are gone' }[out.fish];
      return {
        vi: 'Sau một tuần mưa: nước suối ' + waterVi + ', ' + fishVi + (out.soil === 'washed' ? ', đất trên dốc bị trôi' : '') + (out.litter === 'downstream' ? ', rác dồn về xóm' : '') + '.',
        en: 'After a week of rain: the stream is ' + waterEn + ', ' + fishEn + (out.soil === 'washed' ? ', soil has washed off the hill' : '') + (out.litter === 'downstream' ? ', litter has reached the village' : '') + '.'
      };
    }

    function renderToggleGrid(cfgObj, prefix, onChange) {
      var grid = el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;' }, []);
      TOGGLES.forEach(function (t) {
        var box = el('div', { style: 'background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;' }, []);
        box.appendChild(el('div', { style: 'font-size:14px;font-weight:800;color:#334155;', html: biHtml(t.viLabel, t.enLabel) }, []));
        var row = el('div', { style: 'display:flex;gap:6px;' }, []);
        var bGood = el('button', { type: 'button', 'data-role': prefix + '-' + t.key + '-good', html: biHtml(t.viGood, t.enGood) }, []);
        var bBad = el('button', { type: 'button', 'data-role': prefix + '-' + t.key + '-bad', html: biHtml(t.viBad, t.enBad) }, []);
        setBtnColors(bGood, cfgObj[t.key] === t.good, false);
        setBtnColors(bBad, cfgObj[t.key] === t.bad, false);
        bGood.addEventListener('click', function () { cfgObj[t.key] = t.good; onChange(); });
        bBad.addEventListener('click', function () { cfgObj[t.key] = t.bad; onChange(); });
        (t.badFirst ? [bBad, bGood] : [bGood, bBad]).forEach(function (b) { row.appendChild(b); });
        box.appendChild(row);
        grid.appendChild(box);
      });
      return grid;
    }

    function render() {
      container.innerHTML = '';
      var wrap = el('div', { style: 'font-family:inherit;display:flex;flex-direction:column;gap:12px;' }, []);

      var tabs = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      [
        { id: 'explore', role: 'tab-explore', vi: 'Thử thung lũng', en: 'Test valley' },
        { id: 'detective', role: 'tab-detective', vi: 'Tìm nguyên nhân', en: 'Find cause' },
        { id: 'predict', role: 'tab-predict', vi: 'Đoán trước', en: 'Predict' }
      ].forEach(function (t) {
        var b = el('button', { type: 'button', 'data-role': t.role, html: biHtml(t.vi, t.en) }, []);
        setBtnColors(b, state.tab === t.id, false);
        b.addEventListener('click', function () { state.tab = t.id; render(); });
        tabs.appendChild(b);
      });
      wrap.appendChild(tabs);

      if (state.tab === 'explore') {
        wrap.appendChild(renderValleySvg(state.cfg, state.rained));
        wrap.appendChild(renderToggleGrid(state.cfg, 'exp', function () { state.rained = false; render(); }));
        var rainBtn = el('button', { type: 'button', 'data-role': 'run-rain', html: biHtml('Cho mưa một tuần', 'Rain for a week') }, []);
        setBtnColors(rainBtn, true, false);
        rainBtn.addEventListener('click', function () {
          state.rained = true;
          state.seen[KEYS.map(function (k) { return state.cfg[k]; }).join('-')] = true;
          if (Object.keys(state.seen).length >= 2 && ctx && typeof ctx.done === 'function') ctx.done('t-rain');
          render();
        });
        wrap.appendChild(el('div', {}, [rainBtn]));
        if (state.rained) {
          var s = summaryText(run(state.cfg));
          wrap.appendChild(el('div', {
            style: 'background:#eff6ff;border:2px solid #2563eb;border-radius:10px;padding:10px;font-weight:700;color:#1e3a8a;',
            html: biHtml(s.vi, s.en)
          }, []));
        }
      } else if (state.tab === 'detective') {
        wrap.appendChild(el('div', {
          style: 'font-size:15px;font-weight:700;color:#1e293b;',
          html: biHtml(
            'Suối đang đục bùn. Vì đâu? Con chỉ đổi một chỗ rồi cho mưa thử.',
            'The stream is muddy. Why? Change just one thing, then make it rain.'
          )
        }, []));
        wrap.appendChild(renderValleySvg(state.detChecked ? state.detCfg : state.detStart, true));
        wrap.appendChild(renderToggleGrid(state.detCfg, 'det', function () { state.detChecked = false; render(); }));
        var detBtn = el('button', { type: 'button', 'data-role': 'det-rain', html: biHtml('Cho mưa một tuần', 'Rain for a week') }, []);
        setBtnColors(detBtn, true, false);
        detBtn.addEventListener('click', function () {
          state.detChecked = true;
          var diff = cause(state.detStart, state.detCfg);
          if (diff.changed.length === 1 && diff.after.soil === 'held' && ctx && typeof ctx.done === 'function') {
            ctx.done('t-detective');
          }
          render();
        });
        wrap.appendChild(el('div', {}, [detBtn]));
        if (state.detChecked) {
          var diff = cause(state.detStart, state.detCfg);
          if (diff.changed.length === 1 && diff.after.soil === 'held') {
            wrap.appendChild(el('div', {
              style: 'background:#ecfdf5;border:2px solid #16a34a;border-radius:10px;padding:10px;font-weight:700;color:#14532d;',
              html: biHtml(
                'Đúng rồi! Rễ cây giữ đất nên suối hết bùn. Rác nổi thì vẫn còn: đó là do việc khác.',
                'Right! Tree roots hold the soil, so the mud is gone. The litter is still there: something else causes that.'
              )
            }, []));
          } else if (diff.changed.length !== 1) {
            wrap.appendChild(el('div', {
              style: 'background:#fff7ed;border:2px solid #ea580c;border-radius:10px;padding:10px;font-weight:700;color:#9a3412;',
              html: biHtml(
                'So với lúc đầu, con cần đổi đúng một chỗ. Đổi nhiều chỗ thì không biết chỗ nào là nguyên nhân.',
                'Change exactly one thing from the start. If you change more, you cannot tell which one is the cause.'
              )
            }, []));
          } else {
            wrap.appendChild(el('div', {
              style: 'background:#fef2f2;border:2px solid #dc2626;border-radius:10px;padding:10px;font-weight:700;color:#991b1b;',
              html: biHtml(
                'Suối vẫn đục bùn. Con trả chỗ này về như cũ rồi nghĩ xem bùn từ đâu trôi xuống.',
                'The stream is still muddy. Put this one back, then think where the mud comes from.'
              )
            }, []));
          }
        }
      } else {
        wrap.appendChild(el('div', {
          style: 'font-size:16px;font-weight:700;color:#1e293b;',
          html: biHtml(
            'Đoán trước: nếu vứt rác xuống suối ở thượng nguồn, sau một tuần mưa rác sẽ ở đâu?',
            'Guess first: if litter is dumped into the stream upstream, where will it be after a week of rain?'
          )
        }, []));
        var pRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        [
          { id: 'gone', role: 'pred-gone', vi: 'Tan biến hết', en: 'Disappears completely' },
          { id: 'stay', role: 'pred-stay', vi: 'Nằm yên tại chỗ', en: 'Stays in the same place' },
          { id: 'down', role: 'pred-down', vi: 'Trôi về xóm hạ lưu', en: 'Washes down to the village' }
        ].forEach(function (opt) {
          var b = el('button', { type: 'button', 'data-role': opt.role, html: biHtml(opt.vi, opt.en) }, []);
          setBtnColors(b, state.predChoice === opt.id, false);
          b.addEventListener('click', function () { state.predChoice = opt.id; render(); });
          pRow.appendChild(b);
        });
        wrap.appendChild(pRow);

        if (state.predChoice !== null && !state.predRevealed) {
          var revBtn = el('button', { type: 'button', 'data-role': 'pred-reveal', html: biHtml('Xem sau cơn mưa', 'See after the rain') }, []);
          setBtnColors(revBtn, true, false);
          revBtn.addEventListener('click', function () {
            state.predRevealed = true;
            if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
            render();
          });
          wrap.appendChild(el('div', {}, [revBtn]));
        }
        if (state.predRevealed) {
          wrap.appendChild(renderPredictSvg());
        }
      }

      container.appendChild(wrap);
    }

    render();
  }

  widget.model = model;
  KL.widgets['s5-environment/valley'] = widget;
})(typeof window !== 'undefined' ? window : globalThis);
