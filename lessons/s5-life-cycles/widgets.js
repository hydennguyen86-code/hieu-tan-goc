/* Widget: s5-life-cycles/wheel — Vòng đời 4 giai đoạn, phân loại con non, đoán chum nước đậy kín */
(function (root) {
  'use strict';

  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  var CYCLES = {
    butterfly: ['egg', 'caterpillar', 'chrysalis', 'butterfly'],
    frog: ['egg', 'tadpole', 'froglet', 'frog'],
    bean: ['seed', 'sprout', 'seedling', 'flower-pod'],
  };

  var SPECIES_LABEL = {
    butterfly: { vi: 'Bướm', en: 'Butterfly' },
    frog: { vi: 'Ếch', en: 'Frog' },
    bean: { vi: 'Cây đậu', en: 'Bean plant' },
  };

  var STAGE_LABEL = {
    butterfly: {
      egg: { vi: 'Trứng', en: 'Eggs' },
      caterpillar: { vi: 'Sâu bướm', en: 'Caterpillar' },
      chrysalis: { vi: 'Nhộng', en: 'Chrysalis' },
      butterfly: { vi: 'Bướm', en: 'Butterfly' },
    },
    frog: {
      egg: { vi: 'Trứng ếch', en: 'Frog eggs' },
      tadpole: { vi: 'Nòng nọc', en: 'Tadpole' },
      froglet: { vi: 'Ếch con có đuôi', en: 'Tailed froglet' },
      frog: { vi: 'Ếch lớn', en: 'Adult frog' },
    },
    bean: {
      seed: { vi: 'Hạt đậu', en: 'Bean seed' },
      sprout: { vi: 'Cây mầm', en: 'Sprout' },
      seedling: { vi: 'Cây con', en: 'Young plant' },
      'flower-pod': { vi: 'Ra hoa kết quả', en: 'Flower and pod' },
    },
  };

  /* Cards intentionally shuffled — never grouped by category */
  var YOUNG_CARDS = [
    { id: 'tadpole', vi: 'Nòng nọc', en: 'Tadpole', group: 'diff' },
    { id: 'chick', vi: 'Gà con', en: 'Chick', group: 'same' },
    { id: 'caterpillar', vi: 'Sâu bướm', en: 'Caterpillar', group: 'diff' },
    { id: 'nymph', vi: 'Châu chấu non', en: 'Young grasshopper', group: 'same' },
    { id: 'wriggler', vi: 'Bọ gậy (muỗi non)', en: 'Wriggler (young mosquito)', group: 'diff' },
  ];

  /* Display order of stage cards in the tray (not in cycle order) */
  var TRAY_ORDER = {
    butterfly: ['chrysalis', 'egg', 'butterfly', 'caterpillar'],
    frog: ['froglet', 'egg', 'frog', 'tadpole'],
    bean: ['seedling', 'seed', 'flower-pod', 'sprout'],
  };

  function next(kind, stage) {
    var seq = CYCLES[kind];
    if (!seq) return null;
    var idx = seq.indexOf(stage);
    if (idx < 0) return null;
    return seq[(idx + 1) % seq.length];
  }

  function isCycle(kind, order) {
    var seq = CYCLES[kind];
    if (!seq || !Array.isArray(order) || order.length !== seq.length) return false;
    var start = seq.indexOf(order[0]);
    if (start < 0) return false;
    for (var i = 0; i < seq.length; i++) {
      if (order[i] !== seq[(start + i) % seq.length]) return false;
    }
    return true;
  }

  function wrongLinks(kind, order) {
    var seq = CYCLES[kind];
    if (!seq || !Array.isArray(order) || order.length !== seq.length) return 4;
    var seen = {};
    var bad = 0;
    for (var i = 0; i < seq.length; i++) {
      var cur = order[i];
      var nxt = order[(i + 1) % seq.length];
      if (!cur || !nxt || seen[cur] || next(kind, cur) !== nxt) bad++;
      if (cur) seen[cur] = true;
    }
    return bad;
  }

  function checkYoung(answers) {
    var wrong = 0;
    var missing = 0;
    for (var i = 0; i < YOUNG_CARDS.length; i++) {
      var c = YOUNG_CARDS[i];
      var pick = answers[c.id];
      if (!pick) missing++;
      else if (pick !== c.group) wrong++;
    }
    return { wrong: wrong, missing: missing, ok: wrong === 0 && missing === 0 };
  }

  var model = {
    CYCLES: CYCLES,
    YOUNG_CARDS: YOUNG_CARDS,
    next: next,
    isCycle: isCycle,
    wrongLinks: wrongLinks,
    checkYoung: checkYoung,
  };

  function svgEl(tag, attrs, children) {
    var el = document.createElementNS(NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k === 'text') el.textContent = attrs[k];
        else el.setAttribute(k, String(attrs[k]));
      }
    }
    if (children) {
      for (var j = 0; j < children.length; j++) {
        if (children[j]) el.appendChild(children[j]);
      }
    }
    return el;
  }

  function biSpan(vi, en) {
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var v = document.createElement('span');
    v.className = 'vi';
    v.textContent = vi;
    var e = document.createElement('span');
    e.className = 'en';
    e.textContent = en;
    wrap.appendChild(v);
    wrap.appendChild(e);
    return wrap;
  }

  function setBiText(el, vi, en) {
    el.innerHTML = '';
    el.appendChild(biSpan(vi, en));
  }

  function styleBtn(btn, active) {
    btn.style.minHeight = '44px';
    btn.style.padding = '8px 12px';
    btn.style.borderRadius = '10px';
    btn.style.border = active ? '2px solid #0f766e' : '1.5px solid #cbd5e1';
    btn.style.background = active ? '#0f766e' : '#ffffff';
    btn.style.color = active ? '#ffffff' : '#0f172a';
    btn.style.fontWeight = '600';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '15px';
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '#0f172a';
    }
  }

  /* Draw recognizable mini SVG icon for each stage inside a 72x56 box centered at (cx, cy) */
  function drawStageIcon(kind, stage, cx, cy) {
    var g = svgEl('g', { transform: 'translate(' + cx + ',' + cy + ')' });
    if (kind === 'butterfly' && stage === 'egg') {
      g.appendChild(svgEl('path', { d: 'M-26,8 Q0,-16 26,6 Q0,18 -26,8 Z', fill: '#86efac', stroke: '#15803d', 'stroke-width': 2 }));
      g.appendChild(svgEl('circle', { cx: -7, cy: 1, r: 4.5, fill: '#fef08a', stroke: '#a16207', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('circle', { cx: 3, cy: -2, r: 4.5, fill: '#fef08a', stroke: '#a16207', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('circle', { cx: 11, cy: 3, r: 4.5, fill: '#fef08a', stroke: '#a16207', 'stroke-width': 1.5 }));
    } else if (kind === 'butterfly' && stage === 'caterpillar') {
      var xs = [-18, -9, 0, 9, 18];
      for (var i = 0; i < xs.length; i++) {
        g.appendChild(svgEl('line', { x1: xs[i], y1: 6, x2: xs[i] - 2, y2: 14, stroke: '#14532d', 'stroke-width': 2 }));
        g.appendChild(svgEl('circle', { cx: xs[i], cy: (i % 2 === 0 ? 1 : -1), r: 7, fill: i === 4 ? '#4ade80' : '#22c55e', stroke: '#14532d', 'stroke-width': 1.8 }));
      }
      g.appendChild(svgEl('circle', { cx: 20, cy: -2, r: 1.8, fill: '#0f172a' }));
      g.appendChild(svgEl('path', { d: 'M22,-6 Q26,-13 29,-11', fill: 'none', stroke: '#14532d', 'stroke-width': 1.6 }));
    } else if (kind === 'butterfly' && stage === 'chrysalis') {
      g.appendChild(svgEl('line', { x1: -24, y1: -14, x2: 24, y2: -10, stroke: '#78350f', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      g.appendChild(svgEl('line', { x1: 0, y1: -12, x2: 0, y2: -5, stroke: '#78350f', 'stroke-width': 2 }));
      g.appendChild(svgEl('path', { d: 'M0,-5 C12,-4 12,15 0,20 C-12,15 -12,-4 0,-5 Z', fill: '#a3e635', stroke: '#3f6212', 'stroke-width': 2 }));
      g.appendChild(svgEl('line', { x1: -7, y1: 3, x2: 7, y2: 3, stroke: '#3f6212', 'stroke-width': 1.4 }));
      g.appendChild(svgEl('line', { x1: -6, y1: 10, x2: 6, y2: 10, stroke: '#3f6212', 'stroke-width': 1.4 }));
    } else if (kind === 'butterfly' && stage === 'butterfly') {
      g.appendChild(svgEl('ellipse', { cx: -13, cy: -5, rx: 13, ry: 9, fill: '#fb923c', stroke: '#9a3412', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('ellipse', { cx: 13, cy: -5, rx: 13, ry: 9, fill: '#fb923c', stroke: '#9a3412', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('ellipse', { cx: -10, cy: 7, rx: 9, ry: 7, fill: '#fdba74', stroke: '#9a3412', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('ellipse', { cx: 10, cy: 7, rx: 9, ry: 7, fill: '#fdba74', stroke: '#9a3412', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('rect', { x: -3, y: -11, width: 6, height: 22, rx: 3, fill: '#1e293b' }));
      g.appendChild(svgEl('path', { d: 'M-2,-11 Q-7,-18 -11,-17 M2,-11 Q7,-18 11,-17', fill: 'none', stroke: '#1e293b', 'stroke-width': 1.6 }));
    } else if (kind === 'frog' && stage === 'egg') {
      g.appendChild(svgEl('ellipse', { cx: 0, cy: 2, rx: 22, ry: 14, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.8 }));
      var pts = [[-9, -2], [1, -4], [10, 0], [-4, 6], [6, 7]];
      for (var p = 0; p < pts.length; p++) {
        g.appendChild(svgEl('circle', { cx: pts[p][0], cy: pts[p][1], r: 4.5, fill: '#e0f2fe', stroke: '#0369a1', 'stroke-width': 1.2 }));
        g.appendChild(svgEl('circle', { cx: pts[p][0], cy: pts[p][1], r: 2, fill: '#0f172a' }));
      }
    } else if (kind === 'frog' && stage === 'tadpole') {
      g.appendChild(svgEl('path', { d: 'M-2,0 Q14,-8 25,2 Q14,8 -2,4 Z', fill: '#475569', stroke: '#0f172a', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('ellipse', { cx: -10, cy: 1, rx: 12, ry: 9, fill: '#334155', stroke: '#0f172a', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('circle', { cx: -15, cy: -2, r: 2, fill: '#ffffff' }));
    } else if (kind === 'frog' && stage === 'froglet') {
      g.appendChild(svgEl('path', { d: 'M6,2 Q18,-2 24,5 Q16,9 6,6 Z', fill: '#4ade80', stroke: '#166534', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('ellipse', { cx: -4, cy: 2, rx: 13, ry: 9, fill: '#22c55e', stroke: '#166534', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('path', { d: 'M-12,9 L-16,15 M4,9 L8,15', stroke: '#166534', 'stroke-width': 2.4, 'stroke-linecap': 'round' }));
      g.appendChild(svgEl('circle', { cx: -11, cy: -4, r: 3, fill: '#ffffff', stroke: '#166534', 'stroke-width': 1.4 }));
      g.appendChild(svgEl('circle', { cx: -11, cy: -4, r: 1.3, fill: '#0f172a' }));
    } else if (kind === 'frog' && stage === 'frog') {
      g.appendChild(svgEl('ellipse', { cx: 0, cy: 4, rx: 16, ry: 11, fill: '#22c55e', stroke: '#14532d', 'stroke-width': 2 }));
      g.appendChild(svgEl('circle', { cx: -7, cy: -7, r: 4.5, fill: '#ffffff', stroke: '#14532d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('circle', { cx: 7, cy: -7, r: 4.5, fill: '#ffffff', stroke: '#14532d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('circle', { cx: -7, cy: -7, r: 2, fill: '#0f172a' }));
      g.appendChild(svgEl('circle', { cx: 7, cy: -7, r: 2, fill: '#0f172a' }));
      g.appendChild(svgEl('path', { d: 'M-14,10 L-22,16 M14,10 L22,16 M-8,12 L-10,18 M8,12 L10,18', stroke: '#14532d', 'stroke-width': 2.6, 'stroke-linecap': 'round' }));
    } else if (kind === 'bean' && stage === 'seed') {
      g.appendChild(svgEl('ellipse', { cx: 0, cy: 2, rx: 14, ry: 10, fill: '#b45309', stroke: '#78350f', 'stroke-width': 2 }));
      g.appendChild(svgEl('path', { d: 'M-5,-2 Q0,3 5,-2', fill: 'none', stroke: '#fef3c7', 'stroke-width': 2 }));
    } else if (kind === 'bean' && stage === 'sprout') {
      g.appendChild(svgEl('line', { x1: -24, y1: 12, x2: 24, y2: 12, stroke: '#92400e', 'stroke-width': 2 }));
      g.appendChild(svgEl('path', { d: 'M0,12 L0,-4', stroke: '#15803d', 'stroke-width': 3 }));
      g.appendChild(svgEl('ellipse', { cx: -8, cy: -7, rx: 8, ry: 4.5, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('ellipse', { cx: 8, cy: -7, rx: 8, ry: 4.5, fill: '#4ade80', stroke: '#15803d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('path', { d: 'M0,12 Q-4,17 -7,20 M0,12 Q4,17 7,20', fill: 'none', stroke: '#a16207', 'stroke-width': 1.8 }));
    } else if (kind === 'bean' && stage === 'seedling') {
      g.appendChild(svgEl('line', { x1: -24, y1: 14, x2: 24, y2: 14, stroke: '#92400e', 'stroke-width': 2 }));
      g.appendChild(svgEl('line', { x1: 0, y1: 14, x2: 0, y2: -14, stroke: '#15803d', 'stroke-width': 3.2 }));
      g.appendChild(svgEl('ellipse', { cx: -11, cy: 1, rx: 9, ry: 5, fill: '#22c55e', stroke: '#14532d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('ellipse', { cx: 11, cy: -2, rx: 9, ry: 5, fill: '#22c55e', stroke: '#14532d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('ellipse', { cx: -9, cy: -11, rx: 8, ry: 4.5, fill: '#4ade80', stroke: '#14532d', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('ellipse', { cx: 9, cy: -12, rx: 8, ry: 4.5, fill: '#4ade80', stroke: '#14532d', 'stroke-width': 1.6 }));
    } else if (kind === 'bean' && stage === 'flower-pod') {
      g.appendChild(svgEl('line', { x1: 0, y1: 16, x2: 0, y2: -14, stroke: '#15803d', 'stroke-width': 3 }));
      g.appendChild(svgEl('circle', { cx: -11, cy: -9, r: 5.5, fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 1.6 }));
      g.appendChild(svgEl('circle', { cx: -11, cy: -9, r: 2, fill: '#ea580c' }));
      g.appendChild(svgEl('path', { d: 'M3,-6 Q20,-2 15,14 Q6,10 3,-6 Z', fill: '#84cc16', stroke: '#3f6212', 'stroke-width': 1.8 }));
      g.appendChild(svgEl('circle', { cx: 10, cy: 1, r: 2.3, fill: '#fef08a' }));
      g.appendChild(svgEl('circle', { cx: 12, cy: 7, r: 2.3, fill: '#fef08a' }));
    }
    return g;
  }

  /* A picture for every young-animal card */
  function youngIcon(id) {
    if (id === 'tadpole') return drawStageIcon('frog', 'tadpole', 0, 0);
    if (id === 'caterpillar') return drawStageIcon('butterfly', 'caterpillar', 0, 0);
    var g = svgEl('g', {});
    var add = function (tag, a) { g.appendChild(svgEl(tag, a)); };
    if (id === 'chick') {
      add('path', { d: 'M-6,14 V22 M4,14 V22', stroke: '#ea580c', 'stroke-width': 2.5 });
      add('ellipse', { cx: -2, cy: 5, rx: 15, ry: 11, fill: '#fde047', stroke: '#a16207', 'stroke-width': 2 });
      add('circle', { cx: 11, cy: -8, r: 9, fill: '#fde047', stroke: '#a16207', 'stroke-width': 2 });
      add('path', { d: 'M19,-9 L27,-6 L19,-3 Z', fill: '#ea580c' });
      add('circle', { cx: 13, cy: -10, r: 1.8, fill: '#0f172a' });
    } else if (id === 'nymph') {
      add('path', { d: 'M-12,6 L-4,-14 L4,16 M8,8 L11,17 M15,7 L19,16', fill: 'none', stroke: '#166534', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      add('ellipse', { cx: 0, cy: 3, rx: 20, ry: 6.5, fill: '#4ade80', stroke: '#166534', 'stroke-width': 2 });
      add('ellipse', { cx: 6, cy: -2, rx: 7, ry: 3, fill: '#bbf7d0', stroke: '#166534', 'stroke-width': 1.4 });
      add('circle', { cx: 21, cy: -1, r: 6.5, fill: '#4ade80', stroke: '#166534', 'stroke-width': 2 });
      add('circle', { cx: 23, cy: -3, r: 1.8, fill: '#0f172a' });
      add('path', { d: 'M24,-7 Q29,-15 33,-14', fill: 'none', stroke: '#166534', 'stroke-width': 1.6 });
    } else {
      add('path', { d: 'M-30,-16 H30', stroke: '#0284c7', 'stroke-width': 2.5 });
      add('path', { d: 'M-8,-16 Q-2,-6 4,0 Q10,8 2,18', fill: 'none', stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' });
      add('circle', { cx: 1, cy: 18, r: 5.5, fill: '#334155' });
      add('path', { d: 'M8,2 L16,-1 M8,8 L16,9 M-2,-8 L-10,-5 M2,-2 L-5,3', stroke: '#475569', 'stroke-width': 1.6 });
    }
    return g;
  }

  function iconSvg(g) {
    var s = svgEl('svg', { viewBox: '-36 -26 72 52', width: 58, height: 42, 'aria-hidden': 'true' }, [g]);
    s.style.flex = 'none';
    return s;
  }

  function mosquito(x, y) {
    return svgEl('g', { transform: 'translate(' + x + ',' + y + ')' }, [
      svgEl('path', { d: 'M-8,3 L-12,14 M0,3 V15 M8,3 L12,14', stroke: '#334155', 'stroke-width': 1.4 }),
      svgEl('ellipse', { cx: -5, cy: -6, rx: 5, ry: 9, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.3, transform: 'rotate(-25)' }),
      svgEl('ellipse', { cx: 5, cy: -6, rx: 5, ry: 9, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.3, transform: 'rotate(25)' }),
      svgEl('path', { d: 'M-13,2 H12 L19,6', fill: 'none', stroke: '#1e293b', 'stroke-width': 3.5, 'stroke-linecap': 'round' }),
    ]);
  }

  function renderWidget(container, ctx) {
    var state = {
      tab: 'cycles',
      species: 'butterfly',
      slots: [null, null, null, null],
      selectedCard: null,
      solvedSpecies: {},
      youngAnswers: {},
      predPick: null,
      predRevealed: false,
      msg: { vi: '', en: '', kind: '' },
    };

    var rootEl = document.createElement('div');
    rootEl.style.display = 'flex';
    rootEl.style.flexDirection = 'column';
    rootEl.style.gap = '12px';
    rootEl.style.fontFamily = 'system-ui, -apple-system, sans-serif';

    /* Tabs */
    var tabBar = document.createElement('div');
    tabBar.style.display = 'flex';
    tabBar.style.flexWrap = 'wrap';
    tabBar.style.gap = '8px';

    var tabs = [
      { id: 'cycles', role: 'tab-cycles', vi: '1. Xếp vòng đời', en: '1. Build cycle' },
      { id: 'young', role: 'tab-young', vi: '2. Phân loại con non', en: '2. Sort young' },
      { id: 'predict', role: 'tab-predict', vi: '3. Đoán trước', en: '3. Predict' },
    ];
    var tabBtns = {};
    for (var t = 0; t < tabs.length; t++) {
      (function (tab) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-role', tab.role);
        b.appendChild(biSpan(tab.vi, tab.en));
        b.addEventListener('click', function () {
          state.tab = tab.id;
          state.msg = { vi: '', en: '', kind: '' };
          render();
        });
        tabBtns[tab.id] = b;
        tabBar.appendChild(b);
      })(tabs[t]);
    }
    rootEl.appendChild(tabBar);

    var bodyEl = document.createElement('div');
    rootEl.appendChild(bodyEl);

    var msgEl = document.createElement('div');
    msgEl.setAttribute('data-role', 'status-msg');
    msgEl.style.minHeight = '28px';
    msgEl.style.padding = '8px 12px';
    msgEl.style.borderRadius = '8px';
    msgEl.style.fontSize = '15px';
    rootEl.appendChild(msgEl);

    container.innerHTML = '';
    container.appendChild(rootEl);

    function clearMsg() {
      state.msg = { vi: '', en: '', kind: '' };
    }

    function renderCyclesTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      /* Species selector */
      var spRow = document.createElement('div');
      spRow.style.display = 'flex';
      spRow.style.flexWrap = 'wrap';
      spRow.style.gap = '8px';
      var spKeys = ['butterfly', 'frog', 'bean'];
      for (var i = 0; i < spKeys.length; i++) {
        (function (sp) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'species-' + sp);
          var doneMark = state.solvedSpecies[sp] ? ' ✓' : '';
          b.appendChild(biSpan(SPECIES_LABEL[sp].vi + doneMark, SPECIES_LABEL[sp].en + doneMark));
          styleBtn(b, state.species === sp);
          b.addEventListener('click', function () {
            state.species = sp;
            state.slots = [null, null, null, null];
            state.selectedCard = null;
            clearMsg();
            render();
          });
          spRow.appendChild(b);
        })(spKeys[i]);
      }
      wrap.appendChild(spRow);

      /* SVG Wheel (viewBox 0 0 400 280) */
      var svg = svgEl('svg', { viewBox: '0 0 400 280', width: '100%', style: 'max-width:440px;display:block;margin:0 auto;background:#f8fafc;border-radius:12px;border:1.5px solid #e2e8f0;' });

      /* Clockwise curved arrows connecting slots 0(top) -> 1(right) -> 2(bottom) -> 3(left) -> 0 */
      var arrowPaths = [
        'M 252 54 Q 318 68 326 106',
        'M 326 174 Q 318 212 252 226',
        'M 148 226 Q 82 212 74 174',
        'M 74 106 Q 82 68 148 54',
      ];
      for (var a = 0; a < arrowPaths.length; a++) {
        svg.appendChild(svgEl('path', { d: arrowPaths[a], fill: 'none', stroke: '#0f766e', 'stroke-width': 3 }));
      }
      /* Arrowheads */
      var heads = [
        '326,108 318,96 332,96',
        '250,226 263,218 263,232',
        '74,172 68,184 82,184',
        '150,54 137,48 137,62',
      ];
      for (var h = 0; h < heads.length; h++) {
        svg.appendChild(svgEl('polygon', { points: heads[h], fill: '#0f766e' }));
      }

      /* Center label */
      if (KL && KL.svg && KL.svg.biText) {
        svg.appendChild(KL.svg.biText(200, 134, SPECIES_LABEL[state.species], { size: 18, weight: 700, fill: '#0f172a' }));
      }

      var slotPos = [
        { x: 146, y: 12, cx: 200, cy: 42 },
        { x: 280, y: 110, cx: 334, cy: 140 },
        { x: 146, y: 206, cx: 200, cy: 236 },
        { x: 12, y: 110, cx: 66, cy: 140 },
      ];

      for (var s = 0; s < 4; s++) {
        var sp = slotPos[s];
        var placed = state.slots[s];
        svg.appendChild(svgEl('rect', {
          x: sp.x, y: sp.y, width: 108, height: 62, rx: 10,
          fill: placed ? '#ffffff' : '#e2e8f0',
          stroke: placed ? '#0f766e' : '#94a3b8',
          'stroke-width': 2,
          'stroke-dasharray': placed ? 'none' : '5,4',
        }));
        if (placed) {
          svg.appendChild(drawStageIcon(state.species, placed, sp.cx, sp.cy - 2));
        } else {
          svg.appendChild(svgEl('text', {
            x: sp.cx, y: sp.cy + 6, 'text-anchor': 'middle',
            'font-size': 18, 'font-weight': 700, fill: '#475569', text: String(s + 1),
          }));
        }
      }
      wrap.appendChild(svg);

      /* Slot buttons (accessible 44px+) */
      var slotRow = document.createElement('div');
      slotRow.style.display = 'flex';
      slotRow.style.flexWrap = 'wrap';
      slotRow.style.gap = '6px';
      var slotNames = [
        { vi: 'Ô 1 (trên)', en: 'Slot 1 (top)' },
        { vi: 'Ô 2 (phải)', en: 'Slot 2 (right)' },
        { vi: 'Ô 3 (dưới)', en: 'Slot 3 (bottom)' },
        { vi: 'Ô 4 (trái)', en: 'Slot 4 (left)' },
      ];
      for (var sl = 0; sl < 4; sl++) {
        (function (idx) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'slot-' + idx);
          var cur = state.slots[idx];
          var lbl = cur ? STAGE_LABEL[state.species][cur] : slotNames[idx];
          b.appendChild(biSpan(lbl.vi, lbl.en));
          styleBtn(b, Boolean(cur));
          b.addEventListener('click', function () {
            clearMsg();
            if (state.selectedCard) {
              for (var k = 0; k < 4; k++) {
                if (state.slots[k] === state.selectedCard) state.slots[k] = null;
              }
              state.slots[idx] = state.selectedCard;
              state.selectedCard = null;
            } else if (state.slots[idx]) {
              state.slots[idx] = null;
            }
            render();
          });
          slotRow.appendChild(b);
        })(sl);
      }
      wrap.appendChild(slotRow);

      /* Card tray */
      var trayLabel = document.createElement('div');
      trayLabel.style.fontSize = '14px';
      trayLabel.style.color = '#334155';
      trayLabel.appendChild(biSpan('Chọn một thẻ rồi bấm vào ô muốn đặt (bắt đầu từ ô nào cũng được):', 'Pick a card, then tap any slot to place it (start from any slot):'));
      wrap.appendChild(trayLabel);

      var cardRow = document.createElement('div');
      cardRow.style.display = 'flex';
      cardRow.style.flexWrap = 'wrap';
      cardRow.style.gap = '8px';
      var tray = TRAY_ORDER[state.species];
      for (var c = 0; c < tray.length; c++) {
        (function (stage) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'card-' + stage);
          var lbl = STAGE_LABEL[state.species][stage];
          b.appendChild(iconSvg(drawStageIcon(state.species, stage, 0, 0)));
          b.appendChild(biSpan(lbl.vi, lbl.en));
          styleBtn(b, state.selectedCard === stage);
          b.style.display = 'flex';
          b.style.alignItems = 'center';
          b.style.gap = '6px';
          if (state.selectedCard === stage) { b.style.background = '#ccfbf1'; b.querySelectorAll('.vi, .en').forEach(function (e) { e.style.color = '#0f172a'; }); }
          b.addEventListener('click', function () {
            clearMsg();
            if (state.selectedCard === stage) {
              state.selectedCard = null;
            } else {
              state.selectedCard = stage;
            }
            render();
          });
          cardRow.appendChild(b);
        })(tray[c]);
      }
      wrap.appendChild(cardRow);

      /* Check + Reset */
      var actRow = document.createElement('div');
      actRow.style.display = 'flex';
      actRow.style.gap = '8px';

      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.setAttribute('data-role', 'check-wheel');
      checkBtn.appendChild(biSpan('Kiểm tra', 'Check'));
      styleBtn(checkBtn, true);
      checkBtn.addEventListener('click', function () {
        if (state.slots.indexOf(null) >= 0) {
          state.msg = { vi: 'Con đặt đủ cả 4 thẻ vào 4 ô rồi bấm kiểm tra nhé.', en: 'Place all 4 cards into the 4 slots before checking.', kind: 'warn' };
          render();
          return;
        }
        if (isCycle(state.species, state.slots)) {
          state.solvedSpecies[state.species] = true;
          var count = Object.keys(state.solvedSpecies).length;
          if (count >= 2 && ctx && typeof ctx.done === 'function') {
            ctx.done('t-cycles');
          }
          state.msg = {
            vi: count >= 2 ? 'Đúng thứ tự rồi. Con đã xếp xong ' + count + ' loài.' : 'Đúng thứ tự rồi. Con thử thêm một loài nữa nhé.',
            en: count >= 2 ? 'Right cycle order! You have completed ' + count + ' species.' : 'Right cycle order! Try one more species.',
            kind: 'ok',
          };
        } else {
          var bad = wrongLinks(state.species, state.slots);
          state.msg = {
            vi: 'Còn ' + bad + ' chỗ nối theo mũi tên chưa đúng. Con xem lại chiều mũi tên nhé.',
            en: bad + ' arrow links are not in order yet. Follow the clockwise arrows.',
            kind: 'err',
          };
        }
        render();
      });
      actRow.appendChild(checkBtn);

      var clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.setAttribute('data-role', 'clear-wheel');
      clearBtn.appendChild(biSpan('Xếp lại', 'Reset'));
      styleBtn(clearBtn, false);
      clearBtn.addEventListener('click', function () {
        state.slots = [null, null, null, null];
        state.selectedCard = null;
        clearMsg();
        render();
      });
      actRow.appendChild(clearBtn);

      wrap.appendChild(actRow);
      return wrap;
    }

    function renderYoungTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      var hint = document.createElement('div');
      hint.style.fontSize = '15px';
      hint.appendChild(biSpan('Xếp 5 thẻ con non vào đúng nhóm:', 'Sort the 5 young-animal cards into the right group:'));
      wrap.appendChild(hint);

      for (var i = 0; i < YOUNG_CARDS.length; i++) {
        (function (card) {
          var row = document.createElement('div');
          row.style.display = 'flex';
          row.style.flexWrap = 'wrap';
          row.style.alignItems = 'center';
          row.style.justifyContent = 'space-between';
          row.style.gap = '8px';
          row.style.padding = '8px 10px';
          row.style.borderRadius = '10px';
          row.style.background = '#f8fafc';
          row.style.border = '1px solid #e2e8f0';

          var name = document.createElement('div');
          name.style.fontWeight = '700';
          name.style.display = 'flex';
          name.style.alignItems = 'center';
          name.style.gap = '6px';
          name.appendChild(iconSvg(youngIcon(card.id)));
          name.appendChild(biSpan(card.vi, card.en));
          row.appendChild(name);

          var btns = document.createElement('div');
          btns.style.display = 'flex';
          btns.style.gap = '6px';

          var bSame = document.createElement('button');
          bSame.type = 'button';
          bSame.setAttribute('data-role', 'young-' + card.id + '-same');
          bSame.appendChild(biSpan('Gần giống con lớn', 'Similar to adult'));
          styleBtn(bSame, state.youngAnswers[card.id] === 'same');
          bSame.addEventListener('click', function () {
            state.youngAnswers[card.id] = 'same';
            clearMsg();
            render();
          });

          var bDiff = document.createElement('button');
          bDiff.type = 'button';
          bDiff.setAttribute('data-role', 'young-' + card.id + '-diff');
          bDiff.appendChild(biSpan('Khác hẳn con lớn', 'Very different'));
          styleBtn(bDiff, state.youngAnswers[card.id] === 'diff');
          bDiff.addEventListener('click', function () {
            state.youngAnswers[card.id] = 'diff';
            clearMsg();
            render();
          });

          btns.appendChild(bSame);
          btns.appendChild(bDiff);
          row.appendChild(btns);
          wrap.appendChild(row);
        })(YOUNG_CARDS[i]);
      }

      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.setAttribute('data-role', 'check-young');
      checkBtn.appendChild(biSpan('Kiểm tra phân loại', 'Check sorting'));
      styleBtn(checkBtn, true);
      checkBtn.addEventListener('click', function () {
        var res = checkYoung(state.youngAnswers);
        if (res.missing > 0) {
          state.msg = {
            vi: 'Còn ' + res.missing + ' thẻ chưa chọn nhóm.',
            en: res.missing + ' cards still need a group.',
            kind: 'warn',
          };
        } else if (res.ok) {
          if (ctx && typeof ctx.done === 'function') ctx.done('t-young');
          state.msg = {
            vi: 'Đúng rồi. Có con non gần giống con lớn, có con non khác hẳn.',
            en: 'Right. Some young look similar to adults, while others look very different.',
            kind: 'ok',
          };
        } else {
          state.msg = {
            vi: 'Có ' + res.wrong + ' thẻ chưa đúng nhóm. Con nhớ lại hình dáng con lớn của từng loài nhé.',
            en: res.wrong + ' cards are in the wrong group. Picture the adult form of each animal.',
            kind: 'err',
          };
        }
        render();
      });
      wrap.appendChild(checkBtn);
      return wrap;
    }

    function renderPredictTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      var q = document.createElement('div');
      q.style.fontWeight = '600';
      q.appendChild(biSpan(
        'Trong chum nước đã có bọ gậy. Hôm nay người lớn đậy kín nắp nhưng không đổ nước đi. Hai tuần sau, trong chum có gì?',
        'There are already wrigglers in the water jar. Today the adults shut the lid tightly but do not empty the water. What is in the jar two weeks later?'
      ));
      wrap.appendChild(q);

      var opts = [
        { id: 'stay', vi: 'Vẫn là bọ gậy, chỉ to hơn', en: 'Still wrigglers, only bigger' },
        { id: 'die', vi: 'Không còn con nào, vì trong chum tối', en: 'Nothing, because it is dark inside' },
        { id: 'fly', vi: 'Có muỗi bay bên trong', en: 'Mosquitoes flying inside' },
      ];

      for (var i = 0; i < opts.length; i++) {
        (function (opt) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'pred-' + opt.id);
          b.appendChild(biSpan(opt.vi, opt.en));
          styleBtn(b, state.predPick === opt.id);
          if (state.predRevealed) {
            b.disabled = true;
            b.style.opacity = state.predPick === opt.id ? '1' : '0.6';
          }
          b.addEventListener('click', function () {
            if (state.predRevealed) return;
            state.predPick = opt.id;
            clearMsg();
            render();
          });
          wrap.appendChild(b);
        })(opts[i]);
      }

      var revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.setAttribute('data-role', 'pred-reveal');
      revBtn.appendChild(biSpan('Xem hình kết quả', 'See result'));
      styleBtn(revBtn, true);
      if (state.predRevealed) revBtn.disabled = true;
      revBtn.addEventListener('click', function () {
        if (!state.predPick) {
          state.msg = { vi: 'Con chọn một dự đoán trước khi xem hình nhé.', en: 'Pick a prediction before viewing the result.', kind: 'warn' };
          render();
          return;
        }
        state.predRevealed = true;
        if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
        state.msg = {
          vi: (state.predPick === 'fly' ? 'Con đoán đúng. ' : 'Con xem hình nhé. ') + 'Có nắp đậy, bọ gậy vẫn lớn tiếp thành muỗi. Vì vậy người lớn đổ hết nước, cọ sạch chum rồi mới đậy kín.',
          en: (state.predPick === 'fly' ? 'Your guess is right. ' : 'Look at the picture. ') + 'Even under a lid, wrigglers keep growing into mosquitoes. So adults empty the jar, scrub it, and only then cover it.',
          kind: 'ok',
        };
        render();
      });
      wrap.appendChild(revBtn);

      if (state.predRevealed) {
        var svg = svgEl('svg', { viewBox: '0 0 400 190', width: '100%', style: 'max-width:440px;display:block;margin:0 auto;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;' });
        var jar = function (x, water) {
          svg.appendChild(svgEl('path', { d: 'M' + (x - 34) + ',44 C' + (x - 58) + ',66 ' + (x - 56) + ',118 ' + (x - 32) + ',132 H' + (x + 32) + ' C' + (x + 56) + ',118 ' + (x + 58) + ',66 ' + (x + 34) + ',44 Z', fill: '#fff7ed', stroke: '#92400e', 'stroke-width': 3 }));
          if (water) svg.appendChild(svgEl('path', { d: 'M' + (x - 50) + ',98 H' + (x + 50) + ' Q' + (x + 46) + ',122 ' + (x + 30) + ',130 H' + (x - 30) + ' Q' + (x - 46) + ',122 ' + (x - 50) + ',98 Z', fill: '#bae6fd' }));
          svg.appendChild(svgEl('rect', { x: x - 42, y: 32, width: 84, height: 13, rx: 5, fill: '#0f766e' }));
          svg.appendChild(svgEl('rect', { x: x - 9, y: 24, width: 18, height: 9, rx: 3, fill: '#134e4a' }));
        };
        jar(100, true);
        svg.appendChild(mosquito(82, 66));
        svg.appendChild(mosquito(120, 76));
        svg.appendChild(svgEl('path', { d: 'M96,102 q6,7 1,14', fill: 'none', stroke: '#334155', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
        jar(300, false);
        svg.appendChild(svgEl('path', { d: 'M282,92 l10,11 l24,-26', fill: 'none', stroke: '#16a34a', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        svg.appendChild(KL.svg.biText(100, 156, { vi: 'Chỉ đậy nắp', en: 'Only covered' }, { size: 18, weight: 700, fill: '#991b1b' }));
        svg.appendChild(KL.svg.biText(300, 156, { vi: 'Đổ, cọ rồi đậy', en: 'Emptied, then covered' }, { size: 18, weight: 700, fill: '#166534' }));
        wrap.appendChild(svg);
      }

      return wrap;
    }

    function render() {
      for (var t = 0; t < tabs.length; t++) {
        styleBtn(tabBtns[tabs[t].id], state.tab === tabs[t].id);
      }
      bodyEl.innerHTML = '';
      if (state.tab === 'cycles') bodyEl.appendChild(renderCyclesTab());
      else if (state.tab === 'young') bodyEl.appendChild(renderYoungTab());
      else bodyEl.appendChild(renderPredictTab());

      if (state.msg.vi) {
        setBiText(msgEl, state.msg.vi, state.msg.en);
        msgEl.style.display = 'block';
        msgEl.style.background = state.msg.kind === 'ok' ? '#dcfce7' : state.msg.kind === 'err' ? '#fee2e2' : '#fef9c3';
        msgEl.style.color = state.msg.kind === 'ok' ? '#14532d' : state.msg.kind === 'err' ? '#7f1d1d' : '#713f12';
      } else {
        msgEl.innerHTML = '';
        msgEl.style.background = 'transparent';
        msgEl.style.display = 'none';
      }
    }

    render();
  }

  renderWidget.model = model;
  KL.registerWidget('s5-life-cycles/wheel', renderWidget);
})(typeof window !== 'undefined' ? window : globalThis);
