/* widgets.js — Interactive plant propagation garden & bean sprouting lab for s5-new-plants. */
(function () {
  'use strict';

  var PLANTS = [
    { id: 'dau-xanh', vi: 'Đậu xanh', en: 'Mung bean', parts: ['hat'] },
    { id: 'ngo', vi: 'Ngô', en: 'Maize', parts: ['hat'] },
    { id: 'khoai-tay', vi: 'Khoai tây', en: 'Potato', parts: ['cu'] },
    { id: 'gung', vi: 'Gừng', en: 'Ginger', parts: ['cu'] },
    { id: 'mia', vi: 'Mía', en: 'Sugarcane', parts: ['than'] },
    { id: 'rau-muong', vi: 'Rau muống', en: 'Water spinach', parts: ['hat', 'than'] },
    { id: 'la-bong', vi: 'Lá bỏng', en: 'Life plant', parts: ['la', 'than'] },
    { id: 'khoai-lang', vi: 'Khoai lang', en: 'Sweet potato', parts: ['cu', 'than'] }
  ];

  var PARTS = [
    { id: 'hat', vi: 'Hạt', en: 'Seed' },
    { id: 'than', vi: 'Thân', en: 'Stem' },
    { id: 'cu', vi: 'Củ', en: 'Tuber' },
    { id: 'la', vi: 'Lá', en: 'Leaf' }
  ];

  var RARE = { 'khoai-tay': ['hat', 'than'], 'gung': ['hat'], 'mia': ['hat'], 'la-bong': ['hat'], 'khoai-lang': ['hat'] };

  function findPlant(id) {
    for (var i = 0; i < PLANTS.length; i++) {
      if (PLANTS[i].id === id) return PLANTS[i];
    }
    return null;
  }

  function grow(id, part) {
    var p = findPlant(id);
    if (!p) return { ok: false, stage: 'invalid', plant: null, part: part };
    var ok = p.parts.indexOf(part) !== -1;
    // 'none': the plant has no such part; 'rare': possible or seldom seen, but growers hardly ever do it
    var stage = ok ? 'sprout' : part === 'cu' ? 'none' : (RARE[id] || []).indexOf(part) !== -1 ? 'rare' : 'wilt';
    return {
      ok: ok,
      stage: stage,
      plant: p,
      part: part
    };
  }

  /** Where the new plant came out: the embryo of a seed, a node of a stem, a bud on a tuber, or the leaf edge. */
  function spot(res) {
    return { hat: { vi: 'phôi trong hạt', en: 'embryo in the seed' }, than: { vi: 'mắt trên thân', en: 'node on the stem' },
      cu: { vi: 'chồi trên củ', en: 'bud on the tuber' }, la: { vi: 'mép lá', en: 'leaf edge' } }[res.part];
  }

  function sprout(dish, day) {
    var d = Math.max(0, Math.min(4, Number(day) || 0));
    if (dish === 'damp') {
      return {
        dish: 'damp',
        day: d,
        rootLen: d === 0 ? 0 : d * 9,
        shootLen: d < 2 ? 0 : (d - 1) * 11,
        healthy: true
      };
    }
    if (dish === 'dry') {
      return { dish: 'dry', day: d, rootLen: 0, shootLen: 0, healthy: false };
    }
    return {
      dish: 'flood',
      day: d,
      rootLen: d >= 2 ? 4 : 0,
      shootLen: 0,
      healthy: false
    };
  }

  function biSpan(vi, en) {
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var sv = document.createElement('span');
    sv.className = 'vi';
    sv.textContent = vi;
    var se = document.createElement('span');
    se.className = 'en';
    se.textContent = en;
    wrap.appendChild(sv);
    wrap.appendChild(se);
    return wrap;
  }

  function makeBtn(role, vi, en, bg, fg, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-role', role);
    var isDark = bg === '#15803d' || bg === '#0f766e' || bg === '#1d4ed8';
    b.style.cssText =
      'min-height:44px;padding:7px 12px;border-radius:10px;border:2px solid ' +
      (isDark ? bg : '#cbd5e1') + ';background:' + bg + ';color:' + fg +
      ';font-weight:700;font-size:14px;cursor:pointer;display:inline-flex;' +
      'flex-direction:column;align-items:center;justify-content:center;line-height:1.2;';
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var sv = document.createElement('span');
    sv.className = 'vi';
    sv.textContent = vi;
    var se = document.createElement('span');
    se.className = 'en';
    se.textContent = en;
    if (isDark) se.style.cssText = 'color:#ffffff;font-size:12px;font-weight:600;';
    wrap.appendChild(sv);
    wrap.appendChild(se);
    b.appendChild(wrap);
    b.onclick = onClick;
    return b;
  }

  var LEAF = {
    'dau-xanh': 'M150,172 Q160,128 200,124 Q240,128 250,172 Q200,184 150,172 Z',
    'ngo': 'M110,172 Q190,136 290,150 Q210,164 110,176 Z',
    'khoai-tay': 'M152,170 Q164,130 200,126 Q236,130 248,170 Q200,182 152,170 Z',
    'gung': 'M112,170 Q200,130 288,158 Q200,176 112,174 Z',
    'mia': 'M100,172 Q190,132 300,146 Q210,162 100,176 Z',
    'rau-muong': 'M200,120 L158,172 L200,160 L242,172 Z',
    'khoai-lang': 'M200,174 Q136,150 160,128 Q184,116 200,134 Q216,116 240,128 Q264,150 200,174 Z'
  };
  function put(g, tag, attrs) { g.appendChild(KL.svg.el(tag, attrs, [])); }
  /** One small shoot with two leaves, growing up from (x, y). */
  function shoot(g, x, y) {
    put(g, 'path', { d: 'M' + x + ',' + y + ' L' + x + ',' + (y - 46), stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' });
    put(g, 'ellipse', { cx: x - 13, cy: y - 48, rx: 13, ry: 7, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 });
    put(g, 'ellipse', { cx: x + 13, cy: y - 48, rx: 13, ry: 7, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 });
  }
  /** Draws the part the child picked, on the soil: never another part of the plant. */
  function drawPart(g, id, part, stage) {
    var dead = stage === 'wilt', live = stage === 'sprout';
    if (OWN[id] && OWN[id].part === part) OWN[id].draw(g, dead, live);
    else if (part === 'hat') {
      put(g, 'ellipse', { cx: 200, cy: 166, rx: 14, ry: 10, fill: '#a16207', stroke: '#713f12', 'stroke-width': 2.5 });
      if (live) shoot(g, 200, 156);
    } else if (part === 'than') {
      put(g, 'path', { d: 'M136,166 L264,158', stroke: dead ? '#a8a29e' : '#16a34a', 'stroke-width': 10, 'stroke-linecap': 'round' });
      put(g, 'circle', { cx: 200, cy: 162, r: 5, fill: dead ? '#78716c' : '#14532d' });
      if (live) shoot(g, 200, 156);
    } else if (part === 'la') {
      put(g, 'path', { d: LEAF[id], fill: dead ? '#c8b89a' : '#4ade80', stroke: dead ? '#78716c' : '#15803d', 'stroke-width': 2.5 });
    }
  }
  var OWN = {
    'dau-xanh': { part: 'hat', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('ellipse', { cx: 200, cy: 164, rx: 22, ry: 14, fill: dead ? '#a8a29e' : '#22c55e', stroke: '#166534', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('ellipse', { cx: 198, cy: 158, rx: 5, ry: 2.5, fill: '#f8fafc' }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M200,150 Q198,118 200,98', fill: 'none', stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: 184, cy: 100, rx: 16, ry: 8, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: 216, cy: 100, rx: 16, ry: 8, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } },
    'ngo': { part: 'hat', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('path', { d: 'M184,154 Q200,142 216,154 L210,174 Q200,178 190,174 Z', fill: dead ? '#a8a29e' : '#facc15', stroke: '#a16207', 'stroke-width': 2.5 }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M200,148 L200,96', stroke: '#15803d', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('path', { d: 'M200,118 Q174,104 166,112 Q180,124 200,126 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('path', { d: 'M200,110 Q226,96 234,104 Q220,116 200,118 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } },
    'khoai-tay': { part: 'cu', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('ellipse', { cx: 200, cy: 160, rx: 52, ry: 28, fill: dead ? '#a8a29e' : '#d97706', stroke: '#92400e', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('circle', { cx: 176, cy: 152, r: 4, fill: '#78350f' }, []));
      g.appendChild(KL.svg.el('circle', { cx: 204, cy: 146, r: 4, fill: '#78350f' }, []));
      g.appendChild(KL.svg.el('circle', { cx: 226, cy: 156, r: 4, fill: '#78350f' }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M204,144 Q202,114 206,96', fill: 'none', stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: 192, cy: 100, rx: 14, ry: 7, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: 218, cy: 96, rx: 14, ry: 7, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } },
    'gung': { part: 'cu', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('ellipse', { cx: 184, cy: 164, rx: 28, ry: 18, fill: dead ? '#a8a29e' : '#eab308', stroke: '#a16207', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('ellipse', { cx: 218, cy: 162, rx: 24, ry: 16, fill: dead ? '#a8a29e' : '#eab308', stroke: '#a16207', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('ellipse', { cx: 204, cy: 148, rx: 16, ry: 12, fill: dead ? '#a8a29e' : '#facc15', stroke: '#a16207', 'stroke-width': 2 }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M204,138 L204,92', stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('path', { d: 'M204,108 Q182,94 176,104 Q190,114 204,114 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('path', { d: 'M204,102 Q226,88 232,98 Q218,108 204,108 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } },
    'mia': { part: 'than', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('rect', { x: 132, y: 152, width: 136, height: 22, rx: 6, fill: dead ? '#a8a29e' : '#84cc16', stroke: '#3f6212', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('line', { x1: 176, y1: 152, x2: 176, y2: 174, stroke: '#3f6212', 'stroke-width': 3 }, []));
      g.appendChild(KL.svg.el('line', { x1: 224, y1: 152, x2: 224, y2: 174, stroke: '#3f6212', 'stroke-width': 3 }, []));
      g.appendChild(KL.svg.el('circle', { cx: 176, cy: 152, r: 4, fill: '#fef08a', stroke: '#3f6212', 'stroke-width': 1.5 }, []));
      g.appendChild(KL.svg.el('circle', { cx: 224, cy: 152, r: 4, fill: '#fef08a', stroke: '#3f6212', 'stroke-width': 1.5 }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M176,148 Q174,116 176,94', fill: 'none', stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('path', { d: 'M176,108 Q154,96 148,104 Q162,114 176,114 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('path', { d: 'M224,148 Q226,120 224,102', fill: 'none', stroke: '#15803d', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, []));
      }
    } },
    'rau-muong': { part: 'than', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('path', { d: 'M146,166 Q200,152 254,166', fill: 'none', stroke: dead ? '#a8a29e' : '#16a34a', 'stroke-width': 8, 'stroke-linecap': 'round' }, []));
      g.appendChild(KL.svg.el('circle', { cx: 186, cy: 159, r: 4, fill: '#14532d' }, []));
      g.appendChild(KL.svg.el('circle', { cx: 218, cy: 160, r: 4, fill: '#14532d' }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M186,156 L186,104', stroke: '#15803d', 'stroke-width': 3.5 }, []));
        g.appendChild(KL.svg.el('polygon', { points: '186,90 172,114 200,114', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('path', { d: 'M218,156 L224,110', stroke: '#15803d', 'stroke-width': 3.5 }, []));
        g.appendChild(KL.svg.el('polygon', { points: '226,96 212,118 238,118', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } },
    'la-bong': { part: 'la', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('ellipse', { cx: 200, cy: 160, rx: 56, ry: 22, fill: dead ? '#a8a29e' : '#4ade80', stroke: '#15803d', 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('line', { x1: 154, y1: 160, x2: 246, y2: 160, stroke: '#166534', 'stroke-width': 2 }, []));
      if (live) {
        var notches = [166, 200, 234];
        for (var i = 0; i < notches.length; i++) {
          var nx = notches[i];
          g.appendChild(KL.svg.el('path', { d: 'M' + nx + ',140 L' + nx + ',112', stroke: '#15803d', 'stroke-width': 3 }, []));
          g.appendChild(KL.svg.el('ellipse', { cx: nx - 8, cy: 112, rx: 8, ry: 5, fill: '#86efac', stroke: '#15803d', 'stroke-width': 1.5 }, []));
          g.appendChild(KL.svg.el('ellipse', { cx: nx + 8, cy: 112, rx: 8, ry: 5, fill: '#86efac', stroke: '#15803d', 'stroke-width': 1.5 }, []));
        }
      }
    } },
    'khoai-lang': { part: 'cu', draw: function (g, dead, live) {
      g.appendChild(KL.svg.el('path', { d: 'M140,164 Q170,136 200,142 Q232,148 260,164 Q230,182 200,180 Q168,180 140,164 Z', fill: dead ? '#a8a29e' : '#a855f7', stroke: '#6b21a8', 'stroke-width': 2.5 }, []));
      if (live) {
        g.appendChild(KL.svg.el('path', { d: 'M198,142 Q194,116 202,96', fill: 'none', stroke: '#15803d', 'stroke-width': 4, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('path', { d: 'M202,102 Q184,92 184,106 Q194,114 202,108 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
        g.appendChild(KL.svg.el('path', { d: 'M202,98 Q220,88 220,102 Q210,110 202,104 Z', fill: '#4ade80', stroke: '#15803d', 'stroke-width': 2 }, []));
      }
    } }
  };

  function renderGardenSvg(plantId, part, stage) {
    var p = findPlant(plantId) || PLANTS[0];
    var svg = KL.svg.create(400, 232);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: 224, rx: 14,
      fill: '#f0fdf4', stroke: '#86efac', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(200, 34, { vi: p.vi, en: p.en }, {
      size: 22, weight: 800, fill: '#14532d', anchor: 'middle'
    }));
    var plantG = KL.svg.el('g', {}, []);
    plantG.setAttribute('class', 'obj-plant');
    if (part && stage !== 'none') drawPart(plantG, p.id, part, stage);
    put(plantG, 'rect', { x: 24, y: 178, width: 352, height: 34, rx: 8, fill: '#d6b38c', stroke: '#92400e', 'stroke-width': 1.5 });
    svg.appendChild(plantG);
    return svg;
  }

  function renderDishSvg(day) {
    var svg = KL.svg.create(400, 236);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: 228, rx: 14,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(200, 32, {
      vi: 'Ngày ' + day + ' (3 đĩa hạt đậu)',
      en: 'Day ' + day + ' (3 bean dishes)'
    }, { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }));

    var dishes = [
      { id: 'damp', x: 70, vi: 'Bông ẩm', en: 'Damp', bg: '#dcfce7', rim: '#16a34a' },
      { id: 'dry', x: 200, vi: 'Bông khô', en: 'Dry', bg: '#fef3c7', rim: '#d97706' },
      { id: 'flood', x: 330, vi: 'Ngập nước', en: 'Flooded', bg: '#dbeafe', rim: '#2563eb' }
    ];

    dishes.forEach(function (d) {
      var st = sprout(d.id, day);
      var g = KL.svg.el('g', {}, []);
      g.setAttribute('class', 'obj-dish');
      if (d.id === 'flood') {
        g.appendChild(KL.svg.el('rect', { x: d.x - 46, y: 112, width: 92, height: 42, rx: 8, fill: '#93c5fd', opacity: '0.65' }, []));
      }
      g.appendChild(KL.svg.el('ellipse', { cx: d.x, cy: 152, rx: 46, ry: 12, fill: d.bg, stroke: d.rim, 'stroke-width': 2.5 }, []));
      g.appendChild(KL.svg.el('ellipse', { cx: d.x, cy: 144, rx: 14, ry: 9, fill: '#22c55e', stroke: '#166534', 'stroke-width': 2 }, []));
      if (st.rootLen > 0) {
        g.appendChild(KL.svg.el('line', { x1: d.x, y1: 153, x2: d.x, y2: 153 + Math.min(18, st.rootLen), stroke: '#854d0e', 'stroke-width': 2.5 }, []));
      }
      if (st.shootLen > 0) {
        var topY = 136 - st.shootLen;
        g.appendChild(KL.svg.el('line', { x1: d.x, y1: 136, x2: d.x, y2: topY, stroke: '#15803d', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: d.x - 9, cy: topY, rx: 9, ry: 5, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 1.5 }, []));
        g.appendChild(KL.svg.el('ellipse', { cx: d.x + 9, cy: topY, rx: 9, ry: 5, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 1.5 }, []));
      }
      g.appendChild(KL.svg.biText(d.x, 190, { vi: d.vi, en: d.en }, {
        size: 20, weight: 700, fill: '#0f172a', anchor: 'middle'
      }));
      svg.appendChild(g);
    });
    return svg;
  }

  function mount(host, ctx) {
    var state = {
      tab: 'garden',
      plantId: 'dau-xanh',
      part: null,
      stage: 'ready',
      lastResult: null,
      seedDone: {},
      otherDone: {},
      predGuess: null,
      day: 0
    };

    function markDone(id) {
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    function render() {
      host.innerHTML = '';
      var box = document.createElement('div');
      box.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

      var tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
      tabs.appendChild(makeBtn('tab-garden', 'Vườn ươm 8 cây', '8-plant nursery',
        state.tab === 'garden' ? '#15803d' : '#f1f5f9',
        state.tab === 'garden' ? '#ffffff' : '#0f172a',
        function () { state.tab = 'garden'; render(); }));
      tabs.appendChild(makeBtn('tab-predict', 'Đoán trước', 'Predict',
        state.tab === 'predict' ? '#0f766e' : '#f1f5f9',
        state.tab === 'predict' ? '#ffffff' : '#0f172a',
        function () { state.tab = 'predict'; render(); }));
      box.appendChild(tabs);

      if (state.tab === 'predict') {
        var q = document.createElement('p');
        q.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
        q.appendChild(biSpan(
          'Ba đĩa hạt đậu để 4 ngày: bông ẩm, bông khô, ngập kín trong nước. Đĩa nào nảy mầm tốt nhất?',
          'Three bean dishes sit for 4 days: damp cotton, dry cotton, submerged in water. Which sprouts best?'
        ));
        box.appendChild(q);

        var pRow = document.createElement('div');
        pRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
        var pOpts = [
          { id: 'damp', vi: 'Đĩa bông ẩm', en: 'Damp cotton' },
          { id: 'dry', vi: 'Đĩa bông khô', en: 'Dry cotton' },
          { id: 'flood', vi: 'Đĩa ngập nước', en: 'Flooded dish' }
        ];
        pOpts.forEach(function (o) {
          var active = state.predGuess === o.id;
          pRow.appendChild(makeBtn('pred-' + o.id, o.vi, o.en,
            active ? '#1d4ed8' : '#ffffff',
            active ? '#ffffff' : '#0f172a',
            function () { state.predGuess = o.id; render(); }));
        });
        box.appendChild(pRow);

        var stepRow = document.createElement('div');
        stepRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
        stepRow.appendChild(makeBtn('day-next', 'Xem ngày tiếp', 'Next day',
          state.predGuess ? '#0f766e' : '#cbd5e1',
          state.predGuess ? '#ffffff' : '#475569',
          function () {
            if (!state.predGuess) return;
            if (state.day < 4) state.day++;
            if (state.day >= 4) markDone('t-predict');
            render();
          }));
        stepRow.appendChild(makeBtn('day-reset', 'Về ngày 0', 'Reset day 0', '#f1f5f9', '#0f172a', function () {
          state.day = 0;
          render();
        }));
        box.appendChild(stepRow);
        box.appendChild(renderDishSvg(state.day));

        if (state.day >= 4) {
          var note = document.createElement('div');
          note.style.cssText = 'padding:10px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-weight:600;';
          note.appendChild(biSpan(
            'Đĩa bông ẩm nảy mầm tốt nhất vì đủ nước và không khí. Đĩa khô thiếu nước; đĩa ngập nước thiếu không khí.',
            'The damp cotton sprouts best with both water and air. Dry lacks water; flooded lacks air.'
          ));
          box.appendChild(note);
        }
      } else {
        var plantRow = document.createElement('div');
        plantRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
        PLANTS.forEach(function (p) {
          var active = state.plantId === p.id;
          plantRow.appendChild(makeBtn('plant-' + p.id, p.vi, p.en,
            active ? '#15803d' : '#ffffff',
            active ? '#ffffff' : '#0f172a',
            function () {
              state.plantId = p.id;
              state.part = null;
              state.stage = 'ready';
              state.lastResult = null;
              render();
            }));
        });
        box.appendChild(plantRow);

        var partRow = document.createElement('div');
        partRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;';
        PARTS.forEach(function (pt) {
          var active = state.part === pt.id;
          partRow.appendChild(makeBtn('part-' + pt.id, pt.vi, pt.en,
            active ? '#1d4ed8' : '#f1f5f9',
            active ? '#ffffff' : '#0f172a',
            function () {
              state.part = pt.id;
              state.stage = 'ready';
              state.lastResult = null;
              render();
            }));
        });
        partRow.appendChild(makeBtn('grow-btn', 'Chờ vài tuần', 'Wait a few weeks',
          state.part ? '#0f766e' : '#cbd5e1', state.part ? '#ffffff' : '#475569', function () {
          if (!state.part) return;
          var res = grow(state.plantId, state.part);
          state.stage = res.stage;
          state.lastResult = res;
          if (res.ok) {
            if (state.part === 'hat') {
              state.seedDone[state.plantId] = true;
              if (Object.keys(state.seedDone).length >= 2) markDone('t-seed');
            } else {
              state.otherDone[state.plantId] = true;
              if (Object.keys(state.otherDone).length >= 2) markDone('t-other');
            }
          }
          render();
        }));
        box.appendChild(partRow);

        box.appendChild(renderGardenSvg(state.plantId, state.part, state.stage));

        if (state.lastResult) {
          var fb = document.createElement('div');
          fb.style.cssText = state.lastResult.ok
            ? 'padding:10px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-weight:600;'
            : 'padding:10px 12px;border-radius:10px;background:#fff7ed;border:1px solid #f59e0b;color:#9a3412;font-weight:600;';
          fb.appendChild(state.lastResult.ok
            ? biSpan('Mọc rồi! Cây con nhú lên từ ' + spot(state.lastResult).vi + '.',
                'It grew! The young plant sprouted from the ' + spot(state.lastResult).en + '.')
            : state.lastResult.stage === 'none'
              ? biSpan('Cây này không có củ. Con chọn một bộ phận khác.', 'This plant has no tuber. Pick another part.')
              : state.lastResult.stage === 'rare'
                ? biSpan('Cách này rất ít người dùng để trồng cây ấy. Con thử bộ phận khác xem.', 'Growers hardly ever plant it this way. Try another part.')
                : biSpan('Không có cây con nào mọc ra. Con nghĩ xem bộ phận nào của cây này có phôi hoặc chồi.', 'No new plant grew. Think which part of this plant has an embryo or a bud.'));
          box.appendChild(fb);
        }
      }

      host.appendChild(box);
    }

    render();
  }

  mount.model = {
    PLANTS: PLANTS,
    PARTS: PARTS,
    grow: grow,
    sprout: sprout,
    renderGardenSvg: renderGardenSvg,
    renderDishSvg: renderDishSvg
  };

  KL.widgets['s5-new-plants/garden'] = mount;
})();
