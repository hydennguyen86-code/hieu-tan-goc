/* [Sonnet-C] s3-plant-parts widgets.
 *
 * "s3-plant-parts/plant-lab": a drawn plant with root, stem, leaf, flower and fruit.
 * The child taps a part to read its job, then switches light / water / roots on and off and watches what happens.
 * Simple model (drawn pictures are simplified, not to scale):
 *   water reaches the leaves only if there is water AND the roots are there   (roots take it in, the stem carries it)
 *   food is made in the leaves only if water reached them AND there is light  (carbon dioxide is always in the air)
 *   no water up -> the plant wilts; water but no light -> no food, the plant gets weak
 * The pure model is exposed as KL.widgets['s3-plant-parts/plant-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PARTS = [
    { id: 'root', name: { vi: 'Rễ', en: 'Root' },
      job: { vi: 'Rễ hút nước và chất khoáng từ đất. Rễ giữ cho cây đứng vững.', en: 'Roots take in water and minerals from the soil. Roots hold the plant firmly.' } },
    { id: 'stem', name: { vi: 'Thân', en: 'Stem' },
      job: { vi: 'Thân nâng cây lên. Thân là ống dẫn: đưa nước lên lá, đưa thức ăn đi nuôi cây.', en: 'The stem holds the plant up. It is a set of pipes: it lifts water to the leaves and carries food around.' } },
    { id: 'leaf', name: { vi: 'Lá', en: 'Leaf' },
      job: { vi: 'Lá làm ra thức ăn cho cây từ nắng, nước và khí carbon dioxide. Lá còn thở và thoát hơi nước.', en: 'Leaves make food for the plant from sunlight, water and carbon dioxide. Leaves also breathe and let water vapour out.' } },
    { id: 'flower', name: { vi: 'Hoa', en: 'Flower' },
      job: { vi: 'Hoa được thụ phấn rồi tạo ra quả và hạt.', en: 'After pollination, flowers make fruits and seeds.' } },
    { id: 'fruit', name: { vi: 'Quả', en: 'Fruit' },
      job: { vi: 'Quả bảo vệ hạt và giúp hạt đi xa. Hạt khoẻ gặp đất ẩm, có không khí và đủ ấm sẽ mọc thành cây mới.', en: 'A fruit protects the seeds and helps them travel. A healthy seed with damp soil, air and enough warmth grows into a new plant.' } }
  ];

  var model = {
    PARTS: PARTS,
    part: function (id) { return PARTS.filter(function (p) { return p.id === id; })[0] || null; },
    /** cfg = { light: bool, water: bool, roots: bool }. */
    evaluate: function (cfg) {
      var waterUp = !!(cfg.water && cfg.roots);
      var foodMade = !!(cfg.light && waterUp);
      var key = !cfg.roots ? 'cut' : !cfg.water ? 'dry' : !cfg.light ? 'dark' : 'healthy';
      return { waterUp: waterUp, foodMade: foodMade, foodDown: foodMade, key: key,
        status: !waterUp ? 'wilting' : (foodMade ? 'healthy' : 'weak') };
    }
  };

  var MSG = {
    healthy: { vi: 'Cây khoẻ! Rễ hút nước, thân đưa nước lên lá. Lá dùng nắng, nước và khí carbon dioxide để làm thức ăn. Thức ăn chạy đi nuôi cả cây.',
      en: 'A healthy plant! Roots take in water and the stem lifts it to the leaves. Leaves use sunlight, water and carbon dioxide to make food. The food travels to feed the whole plant.' },
    dark: { vi: 'Tối quá! Nước vẫn lên tới lá, nhưng không có nắng nên lá không làm được thức ăn. Cây sẽ yếu dần.',
      en: 'Too dark! Water still reaches the leaves, but with no sunlight they cannot make food. The plant will get weak.' },
    dry: { vi: 'Không có nước! Rễ không có gì để hút, lá cũng không có nước để làm thức ăn. Cây héo.',
      en: 'No water! The roots have nothing to take in, and the leaves have no water to make food. The plant wilts.' },
    cut: { vi: 'Rễ bị cắt! Cây không hút được nước từ đất nên héo, dù đất còn ướt hay đã khô.',
      en: 'Roots cut off! The plant cannot take in water from the soil, so it wilts whether the soil is wet or dry.' }
  };

  function plantLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var cfg = { light: true, water: true, roots: true };
    var visited = {}, held = { dark: 0, dry: 0, cut: 0 }, selected = null;
    var W = 640, H = 400, GROUND = 280, CX = 320;
    var droop = -12, droopTarget = -12;   // leaf angle: negative = tilted up, positive = hanging down
    var reduce = S.reducedMotion();

    KL.ui.addStyle('s3-plant-parts', '.pp-legend{display:flex;flex-wrap:wrap;gap:.4rem .9rem;margin-top:.5rem;font-weight:800;font-size:.85rem}' +
      '.pp-legend span.pp-chip{display:inline-flex;align-items:center;gap:.35rem}.pp-dot{width:14px;height:14px;border-radius:50%;display:inline-block}' +
      '.pp-info{margin-top:.5rem;padding:.55rem .8rem;border-radius:12px;background:#fff;border:2px solid var(--line);min-height:3.2rem;font-weight:700}' +
      '.pp-fact{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;background:#fef9c3;border:2px solid #facc15;font-weight:800;font-size:.95rem}' +
      '.pp-part-btn{min-width:64px;min-height:48px;font-size:1rem}');

    var svg = S.create(W, H, { alt: { vi: 'Một cây có rễ, thân, lá, hoa và quả. Con bấm vào từng bộ phận và bật tắt nắng, nước, rễ.', en: 'A plant with roots, stem, leaves, a flower and a fruit. Tap each part and switch sunlight, water and roots on and off.' } });
    var defs = el('defs', null, [el('filter', { id: 'pp-glow', x: '-40%', y: '-40%', width: '180%', height: '180%' }, [
      el('feDropShadow', { dx: 0, dy: 0, stdDeviation: 5, 'flood-color': '#f59e0b', 'flood-opacity': 1 })])]);
    svg.appendChild(defs);
    var arrowSun = S.arrowMarker(svg, '#f59e0b'), arrowAir = S.arrowMarker(svg, '#64748b');

    var sky = el('rect', { x: 0, y: 0, width: W, height: GROUND, fill: '#f0f9ff' });
    var soil = el('rect', { x: 0, y: GROUND, width: W, height: H - GROUND, fill: '#a9784a' });
    var soilDecor = el('g');
    svg.appendChild(sky); svg.appendChild(soil); svg.appendChild(soilDecor);
    svg.appendChild(el('line', { x1: 0, y1: GROUND, x2: W, y2: GROUND, stroke: '#4d7c0f', 'stroke-width': 5 }));

    // sun (covered when the light is off)
    var sunG = el('g');
    var rays = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<line x1="' + (72 + Math.cos(a) * 42).toFixed(1) + '" y1="' + (70 + Math.sin(a) * 42).toFixed(1) + '" x2="' + (72 + Math.cos(a) * 58).toFixed(1) + '" y2="' + (70 + Math.sin(a) * 58).toFixed(1) + '" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>';
    }
    var sunBody = el('g'), sunCover = el('g');
    sunBody.innerHTML = rays + '<circle cx="72" cy="70" r="34" fill="#fbbf24" stroke="#f59e0b" stroke-width="4"/>';
    sunCover.innerHTML = '<circle cx="72" cy="70" r="40" fill="#475569" stroke="#1e293b" stroke-width="4"/><line x1="50" y1="48" x2="94" y2="92" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/><line x1="94" y1="48" x2="50" y2="92" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round"/>';
    sunG.appendChild(sunBody); sunG.appendChild(sunCover);
    svg.appendChild(sunG);
    var sunLabel = el('g');
    svg.appendChild(sunLabel);

    // sunlight arrows to the leaves + carbon dioxide arrows from the air
    var beams = el('g');
    [[118, 108, 218, 212], [124, 92, 238, 176]].forEach(function (b) {
      beams.appendChild(el('line', { x1: b[0], y1: b[1], x2: b[2], y2: b[3], stroke: '#f59e0b', 'stroke-width': 5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round', 'marker-end': arrowSun }));
    });
    svg.appendChild(beams);
    var air = el('g');
    [[560, 238, 456, 228], [560, 196, 420, 188]].forEach(function (b) {
      air.appendChild(el('line', { x1: b[0], y1: b[1], x2: b[2], y2: b[3], stroke: '#64748b', 'stroke-width': 4, 'stroke-dasharray': '3 8', 'stroke-linecap': 'round', 'marker-end': arrowAir }));
    });
    air.appendChild(S.biText(624, 162, { vi: 'Khí carbon dioxide', en: 'Carbon dioxide (CO2)' }, { size: 15, anchor: 'end', fill: '#475569', weight: 800 }));
    svg.appendChild(air);

    // ---------- plant parts (each part is a clickable group) ----------
    var groups = {};
    function partGroup(id) {
      var g = el('g', { 'data-part': id, style: 'cursor:pointer' });
      g.addEventListener('click', function () { select(id); });
      groups[id] = g; svg.appendChild(g); return g;
    }
    var rootG = partGroup('root');
    var stemG = partGroup('stem');
    var leafG = partGroup('leaf');
    var flowerG = partGroup('flower');
    var fruitG = partGroup('fruit');

    var rootsLive = el('g'), rootsCut = el('g');
    [['M320,280 C320,312 304,330 276,352', 5], ['M320,280 C322,316 338,334 366,354', 5], ['M320,280 C320,320 320,340 322,368', 5],
      ['M296,326 C284,328 272,326 262,318', 3.5], ['M344,330 C358,330 370,326 380,318', 3.5]].forEach(function (r) {
      rootsLive.appendChild(el('path', { d: r[0], fill: 'none', stroke: '#7c2d12', 'stroke-width': r[1], 'stroke-linecap': 'round' }));
    });
    rootsCut.appendChild(el('path', { d: 'M320,280 L320,292', fill: 'none', stroke: '#7c2d12', 'stroke-width': 5, 'stroke-linecap': 'round' }));
    rootsCut.appendChild(el('path', { d: 'M296,300 L344,300', fill: 'none', stroke: '#dc2626', 'stroke-width': 3, 'stroke-dasharray': '6 5' }));
    rootG.appendChild(rootsLive); rootG.appendChild(rootsCut);
    rootG.appendChild(el('rect', { x: 250, y: 282, width: 140, height: 90, fill: 'transparent' }));

    stemG.appendChild(el('path', { d: 'M320,280 L320,108', stroke: '#4d7c0f', 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' }));
    stemG.appendChild(el('path', { d: 'M320,150 L372,128', stroke: '#4d7c0f', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }));
    stemG.appendChild(el('rect', { x: 306, y: 110, width: 28, height: 170, fill: 'transparent' }));

    var LEAF = 'M0,0 C-34,-36 -86,-40 -122,-14 C-90,20 -34,22 0,0 Z';
    var leaves = [
      { x: CX, y: 238, s: 1, side: -1 }, { x: CX, y: 238, s: 1, side: 1 },
      { x: CX, y: 192, s: 0.8, side: -1 }, { x: CX, y: 192, s: 0.8, side: 1 }
    ].map(function (L) {
      var g = el('g');
      g.appendChild(el('path', { d: LEAF, 'stroke-width': 4, 'stroke-linejoin': 'round', class: 'pp-leaf' }));
      g.appendChild(el('path', { d: 'M0,0 L-104,-8', stroke: 'rgba(20,83,45,.55)', 'stroke-width': 2.5, fill: 'none', 'stroke-linecap': 'round' }));
      leafG.appendChild(g);
      L.g = g; return L;
    });

    var petals = '';
    for (var k = 0; k < 6; k++) {
      var pa = k * Math.PI / 3;
      petals += '<circle class="pp-petal" cx="' + (320 + Math.cos(pa) * 17).toFixed(1) + '" cy="' + (94 + Math.sin(pa) * 17).toFixed(1) + '" r="12" stroke="#be185d" stroke-width="3"/>';
    }
    flowerG.innerHTML = petals + '<circle cx="320" cy="94" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';

    fruitG.innerHTML = '<path d="M376,128 C378,134 380,138 382,141" stroke="#4d7c0f" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle class="pp-fruitbody" cx="385" cy="158" r="17" stroke="#9a3412" stroke-width="4"/>' +
      '<circle cx="389" cy="154" r="3" fill="#fff7ed"/><circle cx="381" cy="163" r="3" fill="#fff7ed"/>';

    // part labels
    var labels = el('g'); labels.setAttribute('style', 'paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round');
    [[{ vi: 'Hoa', en: 'Flower' }, 352, 82, 'start'], [{ vi: 'Quả', en: 'Fruit' }, 414, 150, 'start'],
      [{ vi: 'Lá', en: 'Leaf' }, 190, 214, 'end'], [{ vi: 'Thân', en: 'Stem' }, 298, 140, 'end'],
      [{ vi: 'Rễ', en: 'Root' }, 256, 336, 'end']].forEach(function (l) {
      labels.appendChild(S.biText(l[1], l[2], l[0], { size: 19, anchor: l[3], weight: 800, fill: '#1e293b' }));
    });
    svg.appendChild(labels);

    // moving dots: water goes up, food goes down / to the flower
    var WATER = [
      [[282, 340], [320, 290], [320, 238], [208, 224]], [[360, 344], [320, 290], [320, 238], [432, 224]],
      [[320, 360], [320, 290], [320, 192], [244, 182]], [[300, 330], [320, 290], [320, 192], [398, 182]],
      [[340, 332], [320, 290], [320, 112], [320, 108]]
    ];
    var FOOD = [
      [[232, 236], [320, 236], [320, 290], [296, 332]], [[408, 236], [320, 236], [320, 290], [348, 336]],
      [[250, 190], [320, 190], [320, 130], [320, 104]], [[390, 188], [320, 188], [320, 150], [378, 134], [384, 152]]
    ];
    function polyAt(pts, t) {
      var lens = [], total = 0, i;
      for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(d); total += d; }
      var want = t * total;
      for (i = 0; i < lens.length; i++) {
        if (want <= lens[i]) { var f = lens[i] ? want / lens[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; }
        want -= lens[i];
      }
      return pts[pts.length - 1];
    }
    var dotsWater = el('g'), dotsFood = el('g');
    var waterDots = [], foodDots = [];
    WATER.forEach(function (p, i) {
      [0, 0.5].forEach(function (off) {
        var c = el('circle', { r: 6.5, fill: '#0ea5e9', stroke: '#075985', 'stroke-width': 2 }); dotsWater.appendChild(c);
        waterDots.push({ el: c, path: p, off: off + i * 0.13 });
      });
    });
    FOOD.forEach(function (p, i) {
      [0, 0.5].forEach(function (off) {
        var c = el('rect', { width: 11, height: 11, rx: 2, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 2 }); dotsFood.appendChild(c);
        foodDots.push({ el: c, path: p, off: off + i * 0.17 });
      });
    });
    svg.appendChild(dotsWater); svg.appendChild(dotsFood);

    // ---------- controls and text ----------
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var fact = h('div.pp-fact', { 'data-role': 'fact' }, bi({ vi: 'Nhớ nhé: thức ăn của cây do LÁ làm ra. Cây không ăn đất.', en: 'Remember: a plant\'s food is made by its LEAVES. Plants do not eat soil.' }));
    var info = h('div.pp-info', { 'data-role': 'partinfo', 'aria-live': 'polite' }, bi({ vi: 'Bấm vào một bộ phận của cây để biết nó làm việc gì.', en: 'Tap a part of the plant to see what it does.' }));
    var partBtns = {};
    var partRow = h('div.wk-seg', { role: 'group', 'data-role': 'part' });
    PARTS.forEach(function (p) {
      var b = h('button.pp-part-btn', { type: 'button', 'aria-pressed': 'false', 'data-value': p.id, onclick: function () { select(p.id); } }, bi(p.name));
      partBtns[p.id] = b; partRow.appendChild(b);
    });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button.pp-part-btn', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); applyState(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    var controls = h('div.wk-controls', null, [
      seg({ vi: 'Ánh sáng', en: 'Sunlight' }, [{ value: 'on', label: { vi: 'Có nắng', en: 'Sun' } }, { value: 'off', label: { vi: 'Che tối', en: 'Dark' } }],
        function () { return cfg.light ? 'on' : 'off'; }, function (v) { cfg.light = v === 'on'; }, 'light'),
      seg({ vi: 'Nước', en: 'Water' }, [{ value: 'on', label: { vi: 'Có nước', en: 'Water' } }, { value: 'off', label: { vi: 'Đất khô', en: 'Dry soil' } }],
        function () { return cfg.water ? 'on' : 'off'; }, function (v) { cfg.water = v === 'on'; }, 'water'),
      seg({ vi: 'Rễ', en: 'Roots' }, [{ value: 'on', label: { vi: 'Còn rễ', en: 'Roots' } }, { value: 'off', label: { vi: 'Cắt rễ', en: 'Cut roots' } }],
        function () { return cfg.roots ? 'on' : 'off'; }, function (v) { cfg.roots = v === 'on'; }, 'roots')
    ]);
    function chip(color, shape, text) {
      return h('span.pp-chip', null, [h('span.pp-dot', { style: 'background:' + color + (shape === 'sq' ? ';border-radius:3px' : '') }), bi(text)]);
    }
    var legend = h('div.pp-legend', null, [
      chip('#0ea5e9', 'dot', { vi: 'Nước', en: 'Water' }), chip('#f59e0b', 'sq', { vi: 'Thức ăn do lá làm', en: 'Food made by leaves' }),
      chip('#fbbf24', 'dot', { vi: 'Ánh sáng', en: 'Sunlight' })]);
    var note = bi({ vi: 'Hình vẽ đơn giản, không đúng tỉ lệ. Cây thật có nhiều lá và nhiều rễ nhỏ.', en: 'A simple drawing, not to scale. A real plant has many leaves and many small roots.' }, 'p', 'muted');

    [svg, legend, partRow, info, controls, msg, fact, note].forEach(function (n) { host.appendChild(n); });

    function select(id) {
      selected = id; visited[id] = true;
      PARTS.forEach(function (p) { partBtns[p.id].setAttribute('aria-pressed', p.id === id ? 'true' : 'false'); });
      Object.keys(groups).forEach(function (k) { groups[k].setAttribute('filter', k === id ? 'url(#pp-glow)' : ''); if (k !== id) groups[k].removeAttribute('filter'); });
      var p = model.part(id);
      KL.ui.clear(info).appendChild(h('div', null, [bi(p.name, 'strong'), bi(p.job)]));
      if (PARTS.every(function (x) { return visited[x.id]; })) ctx.done('parts');
    }

    var lastKey = null;
    function applyState() {
      var r = model.evaluate(cfg);
      var healthy = r.status === 'healthy', weak = r.status === 'weak';
      var leafFill = healthy ? '#4ade80' : weak ? '#d9f99d' : '#e7c76a', leafLine = healthy ? '#15803d' : weak ? '#65a30d' : '#a16207';
      leaves.forEach(function (L) { var p = L.g.querySelector('.pp-leaf'); p.setAttribute('fill', leafFill); p.setAttribute('stroke', leafLine); });
      droopTarget = healthy ? -12 : weak ? 8 : 52;
      if (reduce) droop = droopTarget;
      var fl = flowerG.querySelectorAll('.pp-petal'); for (var i = 0; i < fl.length; i++) fl[i].setAttribute('fill', r.status === 'wilting' ? '#d6c3b3' : '#f472b6');
      fruitG.querySelector('.pp-fruitbody').setAttribute('fill', r.status === 'wilting' ? '#c8a98a' : '#f97316');
      sky.setAttribute('fill', cfg.light ? '#f0f9ff' : '#94a3b8');
      sunCover.setAttribute('visibility', cfg.light ? 'hidden' : 'visible');
      sunBody.setAttribute('visibility', cfg.light ? 'visible' : 'hidden');
      beams.setAttribute('visibility', cfg.light ? 'visible' : 'hidden');
      rootsLive.setAttribute('visibility', cfg.roots ? 'visible' : 'hidden');
      rootsCut.setAttribute('visibility', cfg.roots ? 'hidden' : 'visible');
      soil.setAttribute('fill', cfg.water ? '#8a5a35' : '#d2a679');
      S.clear(soilDecor);
      if (cfg.water) { [[90, 320], [150, 352], [210, 310], [440, 334], [500, 312], [560, 350], [120, 380], [470, 376]].forEach(function (d) {
        soilDecor.appendChild(el('circle', { cx: d[0], cy: d[1], r: 6, fill: '#0ea5e9', opacity: 0.85, stroke: '#075985', 'stroke-width': 1.5 })); }); }
      else { [[60, 300, 120, 316], [180, 330, 236, 322], [440, 304, 500, 318], [520, 350, 590, 340], [90, 366, 140, 372]].forEach(function (d) {
        soilDecor.appendChild(el('path', { d: 'M' + d[0] + ',' + d[1] + ' L' + (d[0] + d[2]) / 2 + ',' + (d[1] + 8) + ' L' + d[2] + ',' + d[3], fill: 'none', stroke: '#7c4a1d', 'stroke-width': 2.5 })); }); }
      dotsWater.setAttribute('visibility', r.waterUp ? 'visible' : 'hidden');
      dotsFood.setAttribute('visibility', r.foodDown ? 'visible' : 'hidden');
      S.clear(sunLabel);
      sunLabel.appendChild(S.biText(72, 150, cfg.light ? { vi: 'Ánh sáng', en: 'Sunlight' } : { vi: 'Đã che nắng', en: 'Sun covered' }, { size: 16, weight: 800, fill: '#1e293b' }));
      if (lastKey !== r.key) { lastKey = r.key; KL.ui.clear(msg).appendChild(bi(MSG[r.key])); msg.setAttribute('data-key', r.key); }
    }

    function drawLeaves() {
      leaves.forEach(function (L) {
        L.g.setAttribute('transform', 'translate(' + L.x + ' ' + L.y + ') rotate(' + (L.side * droop).toFixed(1) + ') scale(' + (-L.side * L.s) + ' ' + L.s + ')');
      });
    }
    function frame(dt, t) {
      if (!reduce) droop += (droopTarget - droop) * Math.min(1, dt * 3.5); else droop = droopTarget;
      drawLeaves();
      var phase = reduce ? 0.3 : t * 0.22;
      waterDots.forEach(function (d) { var p = polyAt(d.path, ((phase + d.off) % 1 + 1) % 1); d.el.setAttribute('cx', p[0].toFixed(1)); d.el.setAttribute('cy', p[1].toFixed(1)); });
      foodDots.forEach(function (d) { var p = polyAt(d.path, ((phase * 0.9 + d.off) % 1 + 1) % 1); d.el.setAttribute('x', (p[0] - 5.5).toFixed(1)); d.el.setAttribute('y', (p[1] - 5.5).toFixed(1)); });
      var r = model.evaluate(cfg);
      ['dark', 'dry', 'cut'].forEach(function (k) {
        if (r.key === k) { held[k] += dt; if (held[k] >= 1) ctx.done(k); } else held[k] = 0;
      });
    }

    applyState(); drawLeaves(); frame(0, 0);
    var stop = S.animate(host, frame);
    void selected;
    return { destroy: function () { stop(); } };
  }
  plantLab.model = model;

  KL.registerWidget('s3-plant-parts/plant-lab', plantLab);
})(typeof window !== 'undefined' ? window : globalThis);
