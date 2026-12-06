/* [rewrite-r2] s3-plant-parts widgets (grade 3).
 *
 * "s3-plant-parts/plant-lab" has two views:
 *   1. "build":  the child picks a part card (root, stem, leaf, flower, fruit) and taps the place where it belongs on a
 *                grey plant outline. A wrong place gets a clue about what that place needs; a right place shows the job.
 *   2. "grow":   a virtual experiment with two young mung bean plants in clear cups. Plant A always gets everything.
 *                The child changes ONE thing for plant B (water, light, soil) and skips days to see what happens.
 * Illustrative model (numbers are for the picture, not measurements):
 *   all good       -> grows steadily, green leaves
 *   no water       -> stops growing, wilts in a few days, leaves dry out
 *   waterlogged    -> roots lack air, growth stops, lower leaves turn yellow, roots go dark
 *   dark           -> stretches TALLER and thin, leaves pale then yellow (it burns the food stored in the seed), then flops
 *   poor sand      -> looks normal for a few days (seed stores), then stays small with yellow-green leaves
 *   too much fert. -> roots get "burnt": wilts, leaf edges go brown
 * Pure model is exposed as KL.widgets['s3-plant-parts/plant-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- model */
  var PARTS = [
    { id: 'root', name: { vi: 'Rễ', en: 'Root' },
      job: { vi: 'Rễ bám chặt vào đất. Rễ hút nước và chất khoáng cho cây.', en: 'Roots grip the soil. They take in water and minerals for the plant.' },
      clue: { vi: 'Chỗ này nằm dưới đất. Bộ phận ở đây bám đất và hút nước.', en: 'This place is under the ground. The part here grips the soil and takes in water.' } },
    { id: 'stem', name: { vi: 'Thân', en: 'Stem' },
      job: { vi: 'Thân nâng lá và hoa lên cao. Thân dẫn nước từ rễ lên lá.', en: 'The stem holds leaves and flowers up. It carries water from the roots to the leaves.' },
      clue: { vi: 'Chỗ này nối rễ với lá. Bộ phận ở đây nâng cây lên.', en: 'This place joins the roots to the leaves. The part here holds the plant up.' } },
    { id: 'leaf', name: { vi: 'Lá', en: 'Leaf' },
      job: { vi: 'Lá đón ánh sáng. Lá làm ra thức ăn cho cả cây.', en: 'Leaves catch the light. They make food for the whole plant.' },
      clue: { vi: 'Chỗ này mỏng và xoè rộng để đón nắng.', en: 'This place is thin and spread out to catch the sun.' } },
    { id: 'flower', name: { vi: 'Hoa', en: 'Flower' },
      job: { vi: 'Hoa có màu đẹp. Sau này hoa sẽ tạo ra quả.', en: 'The flower is colourful. Later it turns into a fruit.' },
      clue: { vi: 'Chỗ này ở trên ngọn, có cánh màu hồng.', en: 'This place is at the top and has pink petals.' } },
    { id: 'fruit', name: { vi: 'Quả', en: 'Fruit' },
      job: { vi: 'Quả chứa hạt bên trong. Hạt gieo xuống đất sẽ mọc thành cây mới.', en: 'A fruit holds seeds inside. A seed in the soil can grow into a new plant.' },
      clue: { vi: 'Chỗ này tròn, treo trên cành, bên trong có hạt.', en: 'This place is round, hangs on a branch and has seeds inside.' } }
  ];

  var DEFAULT = { water: 'ok', light: 'on', soil: 'good' };
  var OPTIONS = { water: ['none', 'ok', 'flood'], light: ['on', 'off'], soil: ['good', 'sand', 'lots'] };
  var COLOR_NAMES = [
    { vi: 'lá xanh', en: 'green leaves' }, { vi: 'lá xanh nhạt', en: 'pale leaves' },
    { vi: 'lá vàng', en: 'yellow leaves' }, { vi: 'lá khô, mép nâu', en: 'dry leaves, brown edges' }];

  function rise(d, top, k) { return top * (1 - Math.exp(-d / k)); }
  function r1(x) { return Math.round(x * 10) / 10; }

  /* one changed factor -> what the plant looks like on day d */
  var EFFECT = {
    ok: function (d) { return { height: 4 + rise(d, 10, 7), leaves: Math.min(8, 2 + 2 * Math.floor(d / 4)), color: 0, droop: 0 }; },
    'water:none': function (d) { return { height: 4 + Math.min(d, 1) * 0.6, leaves: 2, color: d < 3 ? 0 : d < 5 ? 2 : 3, droop: Math.min(1, d / 3) }; },
    'water:flood': function (d) { return { height: 4 + rise(Math.min(d, 2), 10, 7), leaves: Math.min(4, 2 + 2 * Math.floor(d / 4)), color: d < 3 ? 0 : d < 6 ? 1 : 2,
      droop: d < 5 ? 0 : Math.min(0.7, (d - 5) / 6), rootsDark: d >= 3 }; },
    'light:off': function (d) { return { height: 4 + rise(d, 14, 5), leaves: d >= 3 ? 4 : 2, color: d < 2 ? 0 : d < 5 ? 1 : 2,
      droop: d < 8 ? 0 : Math.min(0.8, (d - 8) / 6), thin: d >= 1, smallLeaves: d >= 3 }; },
    // seed stores carry it for the first days: identical to plant A up to day 4, then it falls behind
    'soil:sand': function (d) {
      if (d <= 4) return EFFECT.ok(d);
      var h4 = EFFECT.ok(4).height;
      return { height: h4 + rise(d - 4, 0.8, 4), leaves: d < 12 ? 4 : 6, color: d < 6 ? 0 : d < 10 ? 1 : 2, droop: 0, smallLeaves: d >= 8 };
    },
    'soil:lots': function (d) { return { height: 4 + Math.min(d, 1) * 0.4, leaves: 2, color: d < 2 ? 0 : d < 4 ? 2 : 3, droop: Math.min(0.9, d / 5), rootsDark: d >= 2 }; }
  };

  /* when the change is clearly visible (used for messages and for ticking the tasks) */
  var VISIBLE = { 'water:none': 3, 'water:flood': 5, 'light:off': 7, 'soil:sand': 10, 'soil:lots': 5 };

  var model = {
    PARTS: PARTS,
    DEFAULT: DEFAULT,
    OPTIONS: OPTIONS,
    MAX_DAY: 14,
    VISIBLE: VISIBLE,
    COLOR_NAMES: COLOR_NAMES,
    part: function (id) { return PARTS.filter(function (p) { return p.id === id; })[0] || null; },
    /** Put a part card on a place of the drawing. */
    place: function (card, slot) {
      var c = model.part(card), s = model.part(slot);
      if (!c || !s) return { ok: false, msg: { vi: 'Con chọn một thẻ trước nhé.', en: 'Pick a card first.' } };
      if (card === slot) return { ok: true, msg: { vi: 'Đúng chỗ! ' + c.job.vi, en: 'Right place! ' + c.job.en } };
      return { ok: false, msg: { vi: '“' + c.name.vi + '” chưa đúng chỗ này. ' + s.clue.vi, en: '“' + c.name.en + '” does not go here. ' + s.clue.en } };
    },
    /** Which settings differ from "everything the plant needs": e.g. ['light:off']. */
    changes: function (cfg) {
      return ['water', 'light', 'soil'].filter(function (k) { return cfg[k] !== DEFAULT[k]; }).map(function (k) { return k + ':' + cfg[k]; });
    },
    /** Plant on day d (0..MAX_DAY) under cfg. Several changes: take the worst of each. */
    grow: function (cfg, day) {
      var d = Math.max(0, Math.min(model.MAX_DAY, day));
      var ch = model.changes(cfg);
      var keys = ch.length ? ch : ['ok'];
      var out = { height: Infinity, leaves: Infinity, color: 0, droop: 0, thin: false, smallLeaves: false, rootsDark: false };
      keys.forEach(function (k) {
        var e = EFFECT[k](d);
        out.height = Math.min(out.height, e.height); out.leaves = Math.min(out.leaves, e.leaves);
        out.color = Math.max(out.color, e.color); out.droop = Math.max(out.droop, e.droop);
        out.thin = out.thin || !!e.thin; out.smallLeaves = out.smallLeaves || !!e.smallLeaves; out.rootsDark = out.rootsDark || !!e.rootsDark;
      });
      if (ch.length > 1 && ch.indexOf('light:off') >= 0) out.thin = true;
      out.height = r1(out.height); out.day = d; out.changes = ch;
      out.key = ch.length === 0 ? 'ok' : ch.length > 1 ? 'multi' : ch[0];
      out.visible = ch.length === 1 ? d >= VISIBLE[ch[0]] : ch.length > 1 && d >= 3;
      return out;
    },
    /** Explore task (if any) that this run proves: only a fair test (exactly one change) counts. */
    task: function (cfg, day) {
      var ch = model.changes(cfg);
      if (ch.length !== 1 || day < VISIBLE[ch[0]]) return null;
      return { 'water:none': 'dry', 'light:off': 'dark', 'soil:sand': 'minerals', 'water:flood': 'too-much', 'soil:lots': 'too-much' }[ch[0]];
    }
  };

  var MSG = {
    start: { vi: 'Ngày 0: hai cây con giống hệt nhau. Đổi một thứ cho cây B, rồi bấm “Qua 1 ngày”.', en: 'Day 0: the two young plants are the same. Change ONE thing for plant B, then press “Next day”.' },
    ok: { vi: 'Cây B được đủ mọi thứ, giống cây A. Hai cây lớn như nhau. Hãy đổi một thứ cho cây B.', en: 'Plant B gets everything, like plant A. They grow the same. Now change one thing for plant B.' },
    multi: { vi: 'Con đổi nhiều thứ một lúc. Cây B yếu vì thứ nào? Không biết được! Mỗi lần chỉ đổi một thứ.', en: 'You changed several things at once. Which one made B weak? We cannot tell! Change only one thing at a time.' },
    'water:none': [{ vi: 'Đất khô dần. Cây B bắt đầu rũ lá. Qua thêm vài ngày xem sao.', en: 'The soil is drying. Plant B starts to droop. Skip a few more days.' },
      { vi: 'Không có nước, rễ không có gì để hút. Cây B ngừng lớn, héo rũ, lá khô. Cây cần nước.', en: 'With no water the roots have nothing to take in. Plant B stops growing, wilts and dries out. Plants need water.' }],
    'water:flood': [{ vi: 'Đất ngập nước. Mới đầu cây B chưa thấy khác. Qua thêm vài ngày xem sao.', en: 'The soil is flooded. At first plant B looks the same. Skip a few more days.' },
      { vi: 'Ngập lâu, rễ thiếu không khí nên thâm lại. Cây B ngừng lớn, lá vàng. Nhiều nước quá cũng hại!', en: 'Flooded for long, the roots lack air and turn dark. Plant B stops growing and turns yellow. Too much water hurts too!' }],
    'light:off': [{ vi: 'Trong tối, cây B vươn cao nhanh. Nhưng nhìn màu lá xem. Qua thêm vài ngày nữa.', en: 'In the dark, plant B stretches up fast. But look at the leaf colour. Skip a few more days.' },
      { vi: 'Cây B cao hơn nhưng thân mảnh, lá vàng. Không có ánh sáng, lá không làm được thức ăn. Cao chưa chắc là khoẻ!', en: 'Plant B is taller but thin, with yellow leaves. With no light, leaves cannot make food. Taller is not always healthier!' }],
    'soil:sand': [{ vi: 'Mấy ngày đầu, cây B còn giống cây A. Cây đang dùng thức ăn để dành trong hạt. Qua thêm nhiều ngày.', en: 'For the first days plant B looks like A. It is using the food stored in the seed. Skip more days.' },
      { vi: 'Cát này thiếu chất khoáng. Cây B còi, lá vàng nhạt, dù đủ nước và nắng. Cây cần đủ chất khoáng.', en: 'This sand has few minerals. Plant B is small with pale yellow leaves, even with water and sun. Plants need enough minerals.' }],
    'soil:lots': [{ vi: 'Con đổ quá nhiều phân bón vào cốc. Cây B bắt đầu rũ. Qua thêm vài ngày.', en: 'You put far too much fertiliser in the cup. Plant B starts to droop. Skip a few more days.' },
      { vi: 'Quá nhiều phân làm hại rễ. Cây B héo, mép lá cháy nâu. Bón phân phải vừa đủ.', en: 'Too much fertiliser hurts the roots. Plant B wilts and the leaf edges go brown. Use just the right amount.' }]
  };
  model.MSG = MSG;
  model.message = function (cfg, day) {
    var g = model.grow(cfg, day);
    if (g.day === 0) return MSG.start;
    if (g.key === 'ok' || g.key === 'multi') return MSG[g.key];
    return MSG[g.key][g.visible ? 1 : 0];
  };

  /* ---------------------------------------------------------------- drawing helpers */
  var LEAF_FILL = ['#4ade80', '#bef264', '#facc15', '#b45309'];
  var LEAF_LINE = ['#15803d', '#65a30d', '#a16207', '#78350f'];
  var LEAF = 'M0,0 C-26,-28 -66,-30 -92,-10 C-68,16 -26,18 0,0 Z';

  function plantLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-plant-parts', '.pp-lab .wk-btn.pp-big,.pp-lab .pp-card{min-height:48px;font-size:1rem;padding:.35rem .9rem}' +
      '.pp-pane[hidden]{display:none}.pp-row{display:flex;flex-wrap:wrap;gap:.5rem .9rem;align-items:flex-end;margin-top:.6rem}' +
      '.pp-cards{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}' +
      '.pp-card{border:3px solid #94a3b8;border-radius:14px;background:#fff;font-weight:800;cursor:pointer;min-width:84px}' +
      '.pp-card[aria-pressed="true"]{border-color:#f59e0b;background:#fef3c7;box-shadow:0 0 0 3px #fde68a}' +
      '.pp-card[data-done="1"]{border-color:#16a34a;background:#dcfce7;color:#14532d;cursor:default}' +
      '.pp-info{margin-top:.5rem;padding:.55rem .8rem;border-radius:12px;background:#fff;border:2px solid var(--line,#cbd5e1);min-height:3rem;font-weight:700}' +
      '.pp-day{font-size:1.25rem;font-weight:800}.pp-lab [data-slot]:focus:not(:focus-visible){outline:none}.pp-lab .kl-svg{touch-action:manipulation}');

    var root0 = h('div.pp-lab');
    host.appendChild(root0);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return { node: h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), redraw: draw };
    }

    var st = { view: 'build', card: null, placed: {}, cfg: { water: 'ok', light: 'on', soil: 'good' }, day: 0 };

    var viewSeg = seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'build', label: { vi: '1. Ghép bộ phận', en: '1. Build the plant' } },
      { value: 'grow', label: { vi: '2. Thí nghiệm hai cây', en: '2. Two-plant test' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view');
    root0.appendChild(h('div.wk-controls', null, [viewSeg.node]));

    /* ================= BUILD view ================= */
    var buildPane = h('div.pp-pane', { 'data-pane': 'build' });
    var bSvg = S.create(640, 420, { alt: { vi: 'Hình một cái cây màu xám có năm dấu hỏi: dưới đất, ở thân, ở lá, ở ngọn và trên cành.', en: 'A grey plant with five question marks: under the ground, on the stem, on a leaf, at the top and on a branch.' } });
    var GROUND = 318;
    bSvg.appendChild(el('rect', { x: 0, y: 0, width: 640, height: GROUND, fill: '#f0f9ff' }));
    bSvg.appendChild(el('rect', { x: 0, y: GROUND, width: 640, height: 420 - GROUND, fill: '#a9784a' }));
    bSvg.appendChild(el('line', { x1: 0, y1: GROUND, x2: 640, y2: GROUND, stroke: '#4d7c0f', 'stroke-width': 5 }));

    // the parts: each has a grey "ghost" and a coloured "real" version
    var partDraw = {
      root: function (on) {
        var g = el('g', { fill: 'none', stroke: on ? '#7c2d12' : '#d6d3d1', 'stroke-linecap': 'round' });
        ['M320,318 C320,346 304,364 276,384', 'M320,318 C322,350 338,368 366,388', 'M320,318 C320,354 320,374 322,404', 'M298,356 C286,358 274,356 264,348', 'M342,360 C356,360 368,356 378,348']
          .forEach(function (d, i) { g.appendChild(el('path', { d: d, 'stroke-width': i < 3 ? 6 : 4, 'stroke-dasharray': on ? null : '8 7' })); });
        return g;
      },
      stem: function (on) {
        var g = el('g', { fill: 'none', stroke: on ? '#4d7c0f' : '#cbd5e1', 'stroke-linecap': 'round', 'stroke-dasharray': on ? null : '10 8' });
        g.appendChild(el('path', { d: 'M320,318 L320,112', 'stroke-width': 14 }));
        g.appendChild(el('path', { d: 'M320,158 L372,136', 'stroke-width': 6 }));
        return g;
      },
      leaf: function (on) {
        var g = el('g');
        [[320, 236, 1.25, -1], [320, 236, 1.25, 1], [320, 190, 1, -1], [320, 190, 1, 1]].forEach(function (L) {
          var lg = el('g', { transform: 'translate(' + L[0] + ' ' + L[1] + ') rotate(' + (L[3] * -12) + ') scale(' + (-L[3] * L[2]) + ' ' + L[2] + ')' });
          lg.appendChild(el('path', { d: LEAF, fill: on ? '#4ade80' : '#f1f5f9', stroke: on ? '#15803d' : '#cbd5e1', 'stroke-width': 3, 'stroke-dasharray': on ? null : '7 6', 'stroke-linejoin': 'round' }));
          if (on) lg.appendChild(el('path', { d: 'M0,0 L-78,-6', stroke: 'rgba(20,83,45,.55)', 'stroke-width': 2, fill: 'none' }));
          g.appendChild(lg);
        });
        return g;
      },
      flower: function (on) {
        var g = el('g');
        for (var k = 0; k < 6; k++) {
          var a = k * Math.PI / 3;
          g.appendChild(el('circle', { cx: (320 + Math.cos(a) * 18).toFixed(1), cy: (90 + Math.sin(a) * 18).toFixed(1), r: 13, fill: on ? '#f472b6' : '#f8fafc', stroke: on ? '#be185d' : '#cbd5e1', 'stroke-width': 3, 'stroke-dasharray': on ? null : '6 5' }));
        }
        g.appendChild(el('circle', { cx: 320, cy: 90, r: 10, fill: on ? '#fde047' : '#f8fafc', stroke: on ? '#ca8a04' : '#cbd5e1', 'stroke-width': 3 }));
        return g;
      },
      fruit: function (on) {
        var g = el('g');
        g.appendChild(el('path', { d: 'M376,136 C378,142 380,146 382,149', stroke: on ? '#4d7c0f' : '#cbd5e1', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
        g.appendChild(el('circle', { cx: 386, cy: 168, r: 20, fill: on ? '#f97316' : '#f8fafc', stroke: on ? '#9a3412' : '#cbd5e1', 'stroke-width': 4, 'stroke-dasharray': on ? null : '7 6' }));
        if (on) { g.appendChild(el('circle', { cx: 390, cy: 163, r: 3, fill: '#fff7ed' })); g.appendChild(el('circle', { cx: 381, cy: 173, r: 3, fill: '#fff7ed' })); }
        return g;
      }
    };
    var ORDER = ['root', 'stem', 'leaf', 'flower', 'fruit'];   // drawing order (back to front)
    var SLOT = { root: [320, 372], stem: [320, 286], leaf: [214, 228], flower: [320, 90], fruit: [386, 168] };
    var LABEL = { root: [400, 372, 'start'], stem: [300, 280, 'end'], leaf: [176, 276, 'middle'], flower: [356, 66, 'start'], fruit: [418, 174, 'start'] };
    var partLayer = el('g'), slotLayer = el('g'), labelLayer = el('g', { style: 'paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round' });
    bSvg.appendChild(partLayer); bSvg.appendChild(labelLayer); bSvg.appendChild(slotLayer);

    var slotEls = {};
    ORDER.forEach(function (id) {
      var p = SLOT[id];
      var g = el('g', { 'data-slot': id, role: 'button', tabindex: '0', style: 'cursor:pointer', 'aria-label': 'slot ' + id });
      g.appendChild(el('circle', { cx: p[0], cy: p[1], r: 30, fill: 'transparent' }));
      g.appendChild(el('circle', { class: 'pp-q', cx: p[0], cy: p[1], r: 23, fill: '#fff', stroke: '#f59e0b', 'stroke-width': 4 }));
      g.appendChild(el('text', { class: 'pp-q', x: p[0], y: p[1] + 10, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#b45309', text: '?' }));
      g.addEventListener('click', function () { tapSlot(id); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapSlot(id); } });
      slotEls[id] = g; slotLayer.appendChild(g);
    });

    function drawParts() {
      S.clear(partLayer); S.clear(labelLayer);
      ORDER.forEach(function (id) { partLayer.appendChild(partDraw[id](!!st.placed[id])); });
      ORDER.forEach(function (id) {
        var on = !!st.placed[id];
        slotEls[id].querySelectorAll('.pp-q').forEach(function (n) { n.setAttribute('visibility', on ? 'hidden' : 'visible'); });
        if (on) { var L = LABEL[id]; labelLayer.appendChild(S.biText(L[0], L[1], model.part(id).name, { size: 30, anchor: L[2], weight: 800, fill: '#1e293b' })); }
      });
    }

    var cardRow = h('div.pp-cards', { role: 'group', 'data-role': 'cards' });
    var cardBtns = {};
    ['leaf', 'root', 'fruit', 'stem', 'flower'].forEach(function (id) {
      var b = h('button.pp-card', { type: 'button', 'data-card': id, 'aria-pressed': 'false', onclick: function () { pickCard(id); } }, bi(model.part(id).name));
      cardBtns[id] = b; cardRow.appendChild(b);
    });
    var bMsg = h('div.pp-info', { 'aria-live': 'polite', 'data-role': 'build-msg' }, bi({ vi: 'Bấm một thẻ bên dưới, rồi bấm vào dấu hỏi đúng chỗ của nó trên cây.', en: 'Tap a card below, then tap the question mark where it belongs on the plant.' }));
    var resetB = h('button.wk-btn.pp-big', { type: 'button', 'data-role': 'build-reset', onclick: function () {
      st.placed = {}; st.card = null; refreshCards(); drawParts();
      KL.ui.clear(bMsg).appendChild(bi({ vi: 'Làm lại từ đầu. Bấm một thẻ, rồi bấm vào chỗ của nó.', en: 'Start again. Tap a card, then tap its place.' }));
    } }, bi({ vi: 'Làm lại', en: 'Start again' }));

    buildPane.appendChild(bSvg);
    buildPane.appendChild(bi({ vi: 'Thẻ bộ phận:', en: 'Part cards:' }, 'div', 'wk-label'));
    buildPane.appendChild(cardRow);
    buildPane.appendChild(bMsg);
    buildPane.appendChild(h('div.pp-row', null, [resetB]));

    function refreshCards() {
      Object.keys(cardBtns).forEach(function (id) {
        var b = cardBtns[id], done = !!st.placed[id];
        b.setAttribute('aria-pressed', st.card === id ? 'true' : 'false');
        b.setAttribute('data-done', done ? '1' : '0');
        b.disabled = done;
      });
    }
    function pickCard(id) {
      if (st.placed[id]) return;
      st.card = id; refreshCards();
      KL.ui.clear(bMsg).appendChild(bi({ vi: 'Con chọn thẻ “' + model.part(id).name.vi + '”. Giờ bấm vào chỗ của nó trên cây.', en: 'You picked “' + model.part(id).name.en + '”. Now tap its place on the plant.' }));
    }
    function tapSlot(slot) {
      if (st.placed[slot]) return;
      if (!st.card) { KL.ui.clear(bMsg).appendChild(bi({ vi: model.part(slot).clue.vi + ' Chọn thẻ hợp với chỗ này.', en: model.part(slot).clue.en + ' Pick the card that fits.' })); return; }
      var r = model.place(st.card, slot);
      KL.ui.clear(bMsg).appendChild(bi(r.msg));
      bMsg.setAttribute('data-ok', r.ok ? '1' : '0');
      if (r.ok) {
        st.placed[slot] = true; st.card = null; refreshCards(); drawParts();
        if (ORDER.every(function (id) { return st.placed[id]; })) {
          ctx.done('build');
          bMsg.appendChild(bi({ vi: 'Con ghép đủ 5 bộ phận! Giờ thử trò 2: thí nghiệm hai cây.', en: 'All 5 parts are in place! Now try game 2: the two-plant test.' }));
        }
      }
    }
    drawParts(); refreshCards();

    /* ================= GROW view ================= */
    var growPane = h('div.pp-pane', { 'data-pane': 'grow' });
    var W = 640, H = 420, SOIL = 306, PX = 13, AX = 170, BX = 470;
    var gSvg = S.create(W, H, { alt: { vi: 'Hai cây đậu xanh con trong hai cốc nhựa trong. Cây A được đủ mọi thứ. Cây B thiếu hoặc thừa một thứ con chọn.', en: 'Two young mung bean plants in clear plastic cups. Plant A gets everything. Plant B misses, or gets too much of, one thing you choose.' } });
    var gBack = el('g'), gA = el('g'), gB = el('g'), gTop = el('g');
    [gBack, gA, gB, gTop].forEach(function (n) { gSvg.appendChild(n); });

    function cup(g, x, soil, water, rootsDark, grams) {
      // clear plastic cup: rim at y=SOIL-14, bottom at 400
      var top = SOIL - 16, bot = 398;
      var soilFill = { good: '#7c4a1d', sand: '#e7d3a1', lots: '#7c4a1d' }[soil];
      if (water === 'none') soilFill = soil === 'sand' ? '#f3e7c4' : '#c9a27a';
      g.appendChild(el('path', { d: 'M' + (x - 62) + ',' + top + ' L' + (x + 62) + ',' + top + ' L' + (x + 48) + ',' + bot + ' L' + (x - 48) + ',' + bot + ' Z', fill: '#e0f2fe', 'fill-opacity': 0.5, stroke: '#64748b', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      g.appendChild(el('path', { d: 'M' + (x - 59) + ',' + SOIL + ' L' + (x + 59) + ',' + SOIL + ' L' + (x + 47) + ',' + (bot - 2) + ' L' + (x - 47) + ',' + (bot - 2) + ' Z', fill: soilFill }));
      if (soil === 'sand') for (var i = 0; i < 18; i++) g.appendChild(el('circle', { cx: x - 44 + (i * 37) % 88, cy: SOIL + 10 + (i * 23) % 78, r: 2, fill: '#b59b62' }));
      if (water === 'none') [[-40, 14, -14, 22], [6, 10, 34, 20], [-24, 50, 4, 58]].forEach(function (c) {
        g.appendChild(el('path', { d: 'M' + (x + c[0]) + ',' + (SOIL + c[1]) + ' L' + (x + (c[0] + c[2]) / 2) + ',' + (SOIL + c[3]) + ' L' + (x + c[2]) + ',' + (SOIL + c[1] + 4), fill: 'none', stroke: '#7c4a1d', 'stroke-width': 2.5 })); });
      if (water === 'ok') [[-30, 30], [22, 46], [-6, 70], [34, 76]].forEach(function (c) { g.appendChild(el('circle', { cx: x + c[0], cy: SOIL + c[1], r: 4, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 1 })); });
      // roots inside the clear cup
      var rc = rootsDark ? '#44403c' : '#fef3c7', rl = rootsDark ? '#1c1917' : '#a16207';
      ['M0,0 C0,24 -14,40 -34,58', 'M0,0 C2,26 14,44 34,60', 'M0,0 C0,30 0,52 2,74'].forEach(function (d) {
        g.appendChild(el('path', { d: d, transform: 'translate(' + x + ' ' + SOIL + ')', fill: 'none', stroke: rl, 'stroke-width': 6, 'stroke-linecap': 'round' }));
        g.appendChild(el('path', { d: d, transform: 'translate(' + x + ' ' + SOIL + ')', fill: 'none', stroke: rc, 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
      });
      if (soil === 'lots') for (var j = 0; j < 14; j++) g.appendChild(el('circle', { cx: x - 50 + j * 7.5, cy: SOIL - 3 + (j % 3) * 2, r: 3.5, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1 }));
      if (water === 'flood') g.appendChild(el('rect', { x: x - 61, y: top + 2, width: 122, height: SOIL - top - 1, fill: '#38bdf8', 'fill-opacity': 0.7 }));
      void grams;
    }

    function plantAt(g, x, p) {
      var hp = p.height * PX, droop = p.droop;
      var tipX = x + droop * 46, tipY = SOIL - hp * (1 - 0.38 * droop);
      var cX = x + droop * 6, cY = SOIL - hp * 0.6;
      var sw = p.thin ? 4 : 8;
      g.appendChild(el('path', { d: 'M' + x + ',' + SOIL + ' Q' + cX.toFixed(1) + ',' + cY.toFixed(1) + ' ' + tipX.toFixed(1) + ',' + tipY.toFixed(1), fill: 'none', stroke: p.color >= 2 ? '#a3a33a' : '#4d7c0f', 'stroke-width': sw, 'stroke-linecap': 'round' }));
      function on(t) { // point on the quadratic stem
        var u = 1 - t;
        return [u * u * x + 2 * u * t * cX + t * t * tipX, u * u * SOIL + 2 * u * t * cY + t * t * tipY];
      }
      var pairs = Math.max(1, Math.round(p.leaves / 2));
      var s0 = p.smallLeaves ? 0.42 : 0.7;
      for (var i = 0; i < pairs; i++) {
        var t = pairs === 1 ? 0.92 : 0.45 + 0.5 * (i / (pairs - 1));
        var pt = on(t), sc = s0 * (pairs === 1 ? 1 : 0.75 + 0.35 * (1 - i / pairs));
        // older (lower) leaves show the colour first
        var col = Math.max(0, Math.min(3, p.color - (i === pairs - 1 && pairs > 1 && p.color < 3 ? 1 : 0)));
        [-1, 1].forEach(function (side) {
          var ang = side * (-18 + 58 * droop);
          var lg = el('g', { transform: 'translate(' + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(' + (-side * sc).toFixed(2) + ' ' + sc.toFixed(2) + ')' });
          lg.appendChild(el('path', { d: LEAF, fill: LEAF_FILL[col], stroke: LEAF_LINE[col], 'stroke-width': 3 / sc * 0.7, 'stroke-linejoin': 'round' }));
          g.appendChild(lg);
        });
      }
    }

    function drawGrow() {
      var A = model.grow(model.DEFAULT, st.day), B = model.grow(st.cfg, st.day);
      S.clear(gBack); S.clear(gA); S.clear(gB); S.clear(gTop);
      gBack.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f0f9ff' }));
      gBack.appendChild(el('rect', { x: 0, y: SOIL + 92, width: W, height: H - SOIL - 92, fill: '#e2e8f0' }));
      // sun (top left) for plant A, and for B too unless B is in the dark
      var sun = el('g');
      for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5; sun.appendChild(el('line', { x1: (40 + Math.cos(a) * 26).toFixed(1), y1: (96 + Math.sin(a) * 26).toFixed(1), x2: (40 + Math.cos(a) * 36).toFixed(1), y2: (96 + Math.sin(a) * 36).toFixed(1), stroke: '#f59e0b', 'stroke-width': 4, 'stroke-linecap': 'round' })); }
      sun.appendChild(el('circle', { cx: 40, cy: 96, r: 20, fill: '#fbbf24', stroke: '#f59e0b', 'stroke-width': 3 }));
      gBack.appendChild(sun);
      // ruler between the cups
      var rx = 320;
      gBack.appendChild(el('rect', { x: rx - 13, y: SOIL - 18 * PX - 4, width: 26, height: 18 * PX + 4, fill: '#fef9c3', stroke: '#ca8a04', 'stroke-width': 2, rx: 3 }));
      for (var cm = 0; cm <= 18; cm++) {
        var y = SOIL - cm * PX;
        gBack.appendChild(el('line', { x1: rx - 13, y1: y, x2: rx - (cm % 5 === 0 ? 1 : 6), y2: y, stroke: '#92400e', 'stroke-width': cm % 5 === 0 ? 2 : 1 }));
        if (cm % 5 === 0 && cm > 0) gBack.appendChild(el('text', { x: rx + 16, y: y + 10, 'font-size': 30, 'font-weight': 800, fill: '#92400e', stroke: '#f0f9ff', 'stroke-width': 4, 'paint-order': 'stroke', text: String(cm) }));
      }
      gBack.appendChild(el('text', { x: rx, y: SOIL + 34, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, fill: '#92400e', text: 'cm' }));

      cup(gA, AX, 'good', 'ok', false);
      plantAt(gA, AX, A);
      cup(gB, BX, st.cfg.soil, st.cfg.water, B.rootsDark);
      plantAt(gB, BX, B);
      if (st.cfg.light === 'off') {
        gTop.appendChild(el('rect', { x: BX - 132, y: 50, width: 264, height: SOIL + 94 - 50, rx: 10, fill: '#1e293b', 'fill-opacity': 0.28, stroke: '#1e293b', 'stroke-width': 3, 'stroke-dasharray': '10 7' }));
      }
      /* short names in the picture (big enough on a phone); what each plant gets is written under the picture */
      gTop.appendChild(S.biText(AX, 34, { vi: 'Cây A', en: 'Plant A' }, { size: 32, weight: 800, fill: '#14532d' }));
      gTop.appendChild(S.biText(BX, 34, { vi: 'Cây B', en: 'Plant B' }, { size: 32, weight: 800, fill: '#7c2d12' }));

      KL.ui.clear(dayOut).appendChild(bi({ vi: 'Ngày ' + st.day, en: 'Day ' + st.day }, 'span', 'pp-day'));
      KL.ui.clear(readA).appendChild(bi({ vi: 'Cây A (đủ mọi thứ): cao ' + fmt(A.height, 'vi') + ' cm, ' + COLOR_NAMES[A.color].vi, en: 'Plant A (everything): ' + fmt(A.height, 'en') + ' cm tall, ' + COLOR_NAMES[A.color].en }, 'span', 'wk-value'));
      var gotB = B.changes.length ? { vi: B.changes.map(function (k) { return SHORT[k].vi; }).join(', '), en: B.changes.map(function (k) { return SHORT[k].en; }).join(', ') } : { vi: 'đủ mọi thứ', en: 'everything' };
      KL.ui.clear(readB).appendChild(bi({ vi: 'Cây B (' + gotB.vi + '): cao ' + fmt(B.height, 'vi') + ' cm, ' + COLOR_NAMES[B.color].vi + (B.droop > 0.3 ? ', rũ xuống' : ''), en: 'Plant B (' + gotB.en + '): ' + fmt(B.height, 'en') + ' cm tall, ' + COLOR_NAMES[B.color].en + (B.droop > 0.3 ? ', drooping' : '') }, 'span', 'wk-value'));
      var m = model.message(st.cfg, st.day);
      KL.ui.clear(gMsg).appendChild(bi(m));
      gMsg.setAttribute('data-key', B.key);
      nextBtn.disabled = st.day >= model.MAX_DAY; skipBtn.disabled = st.day >= model.MAX_DAY;
      var task = model.task(st.cfg, st.day);
      if (task) ctx.done(task);
    }
    function fmt(x, lang) { var s = String(Math.round(x)); return lang === 'vi' ? s.replace('.', ',') : s; }
    var SHORT = {
      'water:none': { vi: 'không tưới', en: 'no water' }, 'water:flood': { vi: 'ngập nước', en: 'flooded' },
      'light:off': { vi: 'trong tối', en: 'in the dark' }, 'soil:sand': { vi: 'cát thiếu khoáng', en: 'poor sand' },
      'soil:lots': { vi: 'quá nhiều phân', en: 'too much fertiliser' } };

    function setCfg(k, v) { st.cfg[k] = v; st.day = 0; drawGrow(); }
    var waterSeg = seg({ vi: 'Nước cho cây B', en: 'Water for B' }, [
      { value: 'none', label: { vi: 'Không tưới', en: 'No water' } }, { value: 'ok', label: { vi: 'Vừa đủ', en: 'Just right' } }, { value: 'flood', label: { vi: 'Ngập úng', en: 'Flooded' } }
    ], function () { return st.cfg.water; }, function (v) { setCfg('water', v); }, 'water');
    var lightSeg = seg({ vi: 'Ánh sáng cho cây B', en: 'Light for B' }, [
      { value: 'on', label: { vi: 'Có nắng', en: 'Sunlight' } }, { value: 'off', label: { vi: 'Trong tối', en: 'Dark' } }
    ], function () { return st.cfg.light; }, function (v) { setCfg('light', v); }, 'light');
    var soilSeg = seg({ vi: 'Đất cho cây B', en: 'Soil for B' }, [
      { value: 'sand', label: { vi: 'Cát thiếu khoáng', en: 'Poor sand' } }, { value: 'good', label: { vi: 'Đất tốt', en: 'Good soil' } }, { value: 'lots', label: { vi: 'Quá nhiều phân', en: 'Too much fertiliser' } }
    ], function () { return st.cfg.soil; }, function (v) { setCfg('soil', v); }, 'soil');
    var dayOut = h('div', { 'data-role': 'day' });
    var readA = h('div', { 'data-role': 'read-a' }), readB = h('div', { 'data-role': 'read-b' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nextBtn = h('button.wk-btn.pp-big', { type: 'button', 'data-role': 'next-day', onclick: function () { st.day = Math.min(model.MAX_DAY, st.day + 1); drawGrow(); } }, bi({ vi: 'Qua 1 ngày', en: 'Next day' }));
    var skipBtn = h('button.wk-btn.pp-big', { type: 'button', 'data-role': 'skip', onclick: function () { st.day = Math.min(model.MAX_DAY, st.day + 3); drawGrow(); } }, bi({ vi: 'Qua 3 ngày', en: 'Skip 3 days' }));
    var againBtn = h('button.wk-btn.pp-big', { type: 'button', 'data-role': 'restart', onclick: function () { st.day = 0; drawGrow(); } }, bi({ vi: 'Về ngày 0', en: 'Back to day 0' }));
    var fairBtn = h('button.wk-btn.pp-big', { type: 'button', 'data-role': 'all-good', onclick: function () {
      st.cfg = { water: 'ok', light: 'on', soil: 'good' }; st.day = 0; waterSeg.redraw(); lightSeg.redraw(); soilSeg.redraw(); drawGrow();
    } }, bi({ vi: 'Cho B đủ mọi thứ', en: 'Give B everything' }));

    growPane.appendChild(gSvg);
    growPane.appendChild(h('div.wk-readout', null, [dayOut, readA, readB]));
    growPane.appendChild(h('div.pp-row', null, [nextBtn, skipBtn, againBtn]));
    growPane.appendChild(h('div.pp-row', null, [waterSeg.node, lightSeg.node, soilSeg.node]));
    growPane.appendChild(h('div.pp-row', null, [fairBtn]));
    growPane.appendChild(gMsg);
    growPane.appendChild(bi({ vi: 'Hình minh hoạ, số đo chỉ để so sánh. Cây thật lớn nhanh hay chậm còn tuỳ trời nóng, lạnh.', en: 'An illustration; the numbers are only for comparing. Real plants grow faster or slower with the weather.' }, 'p', 'muted'));

    root0.appendChild(buildPane);
    root0.appendChild(growPane);
    function showView() {
      buildPane.hidden = st.view !== 'build'; growPane.hidden = st.view !== 'grow';
      if (st.view === 'grow') drawGrow(); else drawParts();
    }
    showView();
    return { destroy: function () {} };
  }
  plantLab.model = model;

  KL.registerWidget('s3-plant-parts/plant-lab', plantLab);
})(typeof window !== 'undefined' ? window : globalThis);
