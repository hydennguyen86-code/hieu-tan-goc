/* [Opus] s5-soil widgets (Khoa học 5): "s5-soil/soil-lab".
 *
 * Two views, all buttons (no dragging):
 *   1. "jar":   a jar of water with a spoon of soil (garden soil, sandy soil or clay soil). "Lắc lọ" mixes it (muddy water),
 *               then each press of "Để lắng" lets one more layer settle, heaviest and biggest grains first:
 *               gravel, then sand, then the fine clay. Humus is light: it floats up under the water surface.
 *               Settled, the layers from the bottom up are gravel, sand, clay, water, humus; each layer is drawn
 *               exactly parts × U thick, so its thickness follows the (illustrative) make-up of the sample.
 *   2. "roots": a potted plant. The child turns water, air and minerals on or off for the soil; the plant is fresh
 *               only with all three. No water: dry cracked soil, wilted. No air: waterlogged soil, wilted.
 *               No minerals: yellow leaves, a small plant.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s5-soil/soil-lab'].model
 *   SAMPLES, PARTS (= 20 parts in every sample), STILL (= -1: before shaking), LAST (= 3: fully settled)
 *   layers(sample)        -> [{ id, name, parts, ratio, floats }] in settling order from the bottom up
 *                            (gravel, sand, clay, then humus floating on top); ratios add up to 1. Illustrative, not measured.
 *   settleOrder()         -> ['gravel', 'sand', 'clay'] (big, heavy grains first)
 *   settled(sample, ph)   -> ids of the layers already on the bottom at phase ph (0 = just shaken ... 3 = all settled)
 *   thickest(sample)      -> id of the thickest layer
 *   cloudiness(ph)        -> 0..1, how muddy the water looks
 *   plantOk(needs)        -> true only when needs.water && needs.air && needs.minerals
 *   missing(needs)        -> ids of what is missing, in the order water, air, minerals
 *   plantLook(needs)      -> { ok, droop, yellow }
 *   jarSvg(cx, by, sample, ph), potSvg(cx, by, needs, opts), plantSvg(x, y, look, k) -> SVG strings
 *                            (lesson.js draws its pictures with the same functions, so pictures and lab match).
 * Counting classes for tests: <rect class="layer gravel|sand|clay|humus" data-parts="n">, <circle class="speck">,
 *   <ellipse class="pore water|air">, <path class="mineral">, <g class="plant fresh|wilted|yellow">, <path class="crack">.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PARTS = 20, STILL = -1, LAST = 3;
  var ORDER = ['gravel', 'sand', 'clay', 'humus'];        // bottom -> top once settled
  var SETTLE = ['gravel', 'sand', 'clay'];                 // what sinks, in the order it reaches the bottom
  /* Illustrative make-up of each sample, in parts out of 20 (not measured values; the lesson says so). */
  var MAKEUP = {
    garden: { gravel: 2, sand: 7, clay: 6, humus: 5 },
    sandy:  { gravel: 3, sand: 14, clay: 2, humus: 1 },
    clay:   { gravel: 1, sand: 3, clay: 14, humus: 2 }
  };
  var SAMPLES = ['garden', 'sandy', 'clay'];
  var SAMPLE_NAME = {
    garden: { vi: 'Đất vườn', en: 'Garden soil' },
    sandy: { vi: 'Đất cát', en: 'Sandy soil' },
    clay: { vi: 'Đất sét', en: 'Clay soil' }
  };
  var LAYER_NAME = {
    gravel: { vi: 'sỏi', en: 'gravel' }, sand: { vi: 'cát', en: 'sand' },
    clay: { vi: 'sét', en: 'clay' }, humus: { vi: 'mùn', en: 'humus' }
  };
  var COLOR = { gravel: '#a8a29e', sand: '#f3cf8a', clay: '#b8794f', humus: '#3f2d20' };
  var NEEDS = ['water', 'air', 'minerals'];
  var NEED_NAME = {
    water: { vi: 'Nước', en: 'Water' }, air: { vi: 'Không khí', en: 'Air' }, minerals: { vi: 'Chất khoáng', en: 'Minerals' }
  };

  function n1(v) { return +(+v).toFixed(1); }
  function sampleOf(s) { return MAKEUP[s] ? s : 'garden'; }

  /* ---------------------------------------------------------------- model */
  function layers(sample) {
    var m = MAKEUP[sampleOf(sample)];
    return ORDER.map(function (id) {
      return { id: id, name: LAYER_NAME[id], parts: m[id], ratio: m[id] / PARTS, floats: id === 'humus' };
    });
  }
  function settled(sample, phase) {
    if (phase == null || phase <= 0) return [];
    return SETTLE.slice(0, Math.min(phase, SETTLE.length));
  }
  function thickest(sample) {
    var best = null;
    layers(sample).forEach(function (l) { if (!best || l.parts > best.parts) best = l; });
    return best.id;
  }
  function cloudiness(phase) {
    if (phase === STILL) return 0;
    return [0.9, 0.72, 0.48, 0.1][Math.max(0, Math.min(LAST, phase))];
  }
  function plantOk(needs) { return !!(needs && needs.water && needs.air && needs.minerals); }
  function missing(needs) { needs = needs || {}; return NEEDS.filter(function (k) { return !needs[k]; }); }
  function plantLook(needs) {
    needs = needs || {};
    return { ok: plantOk(needs), droop: !needs.water || !needs.air, yellow: !needs.minerals };
  }

  /* ---------------------------------------------------------------- drawing: the jar */
  var JW = 108;          // inner width of the jar
  var WATER_H = 160;     // water depth from the inner bottom
  var U = 4.5;           // drawing units per part: 20 parts of soil = 90 units
  var JAR_TOP = 202;     // the jar is 202 tall (without its lid)
  /* fixed scattered positions (fractions of the muddy water box) so the specks look random but never move */
  var SPECKS = [[0.12, 0.2], [0.35, 0.1], [0.62, 0.18], [0.86, 0.12], [0.22, 0.42], [0.5, 0.34], [0.78, 0.4], [0.1, 0.66],
    [0.4, 0.58], [0.66, 0.62], [0.9, 0.7], [0.28, 0.84], [0.56, 0.8], [0.8, 0.9], [0.16, 0.94], [0.46, 0.92]];

  function texture(id, x, y, w, h) {
    var s = '';
    if (id === 'gravel') {
      for (var gx = x + 7, i = 0; gx < x + w - 4; gx += 13, i++) {
        var r = Math.min(5, h / 2 - 0.5);
        if (r > 1.5) s += '<circle cx="' + n1(gx) + '" cy="' + n1(y + h / 2 + (i % 2 ? 1 : -1) * Math.max(0, h / 2 - r - 1) * 0.5) + '" r="' + n1(r) + '" fill="#78716c"/>';
      }
    } else if (id === 'sand') {
      for (var row = 0; row * 7 + 4 < h; row++) {
        for (var sx = x + 5 + (row % 2) * 4; sx < x + w - 2; sx += 9) s += '<circle cx="' + n1(sx) + '" cy="' + n1(y + 4 + row * 7) + '" r="1.4" fill="#b45309"/>';
      }
    } else if (id === 'humus') {
      for (var hx = x + 6, j = 0; hx < x + w - 8; hx += 15, j++) {
        var hy = y + h / 2 + (j % 2 ? 3 : -3);
        s += '<path d="M' + n1(hx) + ',' + n1(hy) + ' l8,' + (j % 2 ? -3 : 3) + '" stroke="#8b6b4a" stroke-width="2" stroke-linecap="round"/>';
      }
    }
    return s;
  }
  function layerRect(id, parts, x, y, w, h) {
    return '<rect class="layer ' + id + '" data-parts="' + parts + '" x="' + n1(x) + '" y="' + n1(y) + '" width="' + w + '" height="' + n1(h) + '" fill="' + COLOR[id] + '"/>' +
      texture(id, x, y, w, h);
  }

  /** A jar with soil and water. (cx, by) = middle of the outer bottom. Size: x cx-60..cx+60, y by-216..by.
   *  phase: STILL (-1) = soil lying unsorted on the bottom under clear water; 0 = just shaken (muddy);
   *  1, 2, 3 = gravel, then sand, then clay have settled. Humus floats under the surface from phase 1. */
  function jarSvg(cx, by, sample, phase) {
    sample = sampleOf(sample);
    var m = MAKEUP[sample], x0 = cx - JW / 2, bottom = by - 6, surf = bottom - WATER_H, s = '';
    // the glass and the water in it
    s += '<rect x="' + (cx - 60) + '" y="' + (by - JAR_TOP) + '" width="120" height="' + JAR_TOP + '" rx="14" fill="#f0f9ff"/>';
    s += '<rect x="' + x0 + '" y="' + surf + '" width="' + JW + '" height="' + WATER_H + '" fill="#bfdbfe"/>';
    if (phase === STILL) {
      // unsorted soil: one mixed heap, all parts together
      var hh = PARTS * U, top = bottom - hh;
      s += '<rect class="soil-mix" x="' + x0 + '" y="' + top + '" width="' + JW + '" height="' + hh + '" fill="#7c5a3e"/>';
      var cols = ['#a8a29e', '#f3cf8a', '#b8794f', '#2a1d14'];
      for (var i = 0; i < 24; i++) {
        var px = x0 + 6 + (i * 37) % (JW - 12), py = top + 6 + ((i * 53) % (hh - 12));
        s += '<circle cx="' + n1(px) + '" cy="' + n1(py) + '" r="' + (i % 4 === 0 ? 4 : 2.2) + '" fill="' + cols[i % 4] + '"/>';
      }
    } else {
      var y = bottom, done = settled(sample, phase);
      done.forEach(function (id) { var h = m[id] * U; y -= h; s += layerRect(id, m[id], x0, y, JW, h); });
      // muddy water above whatever has settled
      var c = cloudiness(phase);
      if (c > 0) s += '<rect class="mud" x="' + x0 + '" y="' + surf + '" width="' + JW + '" height="' + n1(y - surf) + '" fill="#9a6b45" fill-opacity="' + c + '"/>';
      // specks still floating about: every kind that has not settled yet (humus too, until it has risen at phase 1)
      var floating = ORDER.filter(function (id) { return done.indexOf(id) < 0 && !(id === 'humus' && phase >= 1); });
      if (floating.length && phase < LAST) {
        var hBox = y - surf - (phase >= 1 ? m.humus * U : 0) - 8, yBox = surf + (phase >= 1 ? m.humus * U : 0) + 4;
        SPECKS.forEach(function (p, k) {
          var id = floating[k % floating.length];
          s += '<circle class="speck ' + id + '" cx="' + n1(x0 + 6 + p[0] * (JW - 12)) + '" cy="' + n1(yBox + p[1] * hBox) + '" r="' + (id === 'gravel' ? 4 : id === 'clay' ? 1.8 : 2.6) +
            '" fill="' + (id === 'humus' ? '#2a1d14' : id === 'clay' ? '#7c4a2a' : id === 'sand' ? '#d4a24c' : '#78716c') + '"/>';
        });
      }
      if (phase >= 1) s += layerRect('humus', m.humus, x0, surf, JW, m.humus * U);
    }
    s += '<path d="M' + x0 + ',' + surf + ' L' + (x0 + JW) + ',' + surf + '" stroke="#3b82f6" stroke-width="3"/>';
    // glass outline over everything, then the lid
    s += '<rect x="' + (cx - 57) + '" y="' + (by - JAR_TOP + 3) + '" width="114" height="' + (JAR_TOP - 6) + '" rx="12" fill="none" stroke="#475569" stroke-width="6"/>';
    s += '<rect x="' + (cx - 50) + '" y="' + (by - JAR_TOP - 14) + '" width="100" height="18" rx="5" fill="#64748b" stroke="#334155" stroke-width="3"/>';
    s += '<path d="M' + (cx - 44) + ',' + (by - 150) + ' L' + (cx - 44) + ',' + (by - 60) + '" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>';
    return s;
  }
  /** y of the top of each settled layer, bottom-up, for labels: { gravel: {top, mid}, ... , water: {mid}, humus: {mid} } */
  function jarLayout(by, sample) {
    var m = MAKEUP[sampleOf(sample)], bottom = by - 6, surf = bottom - WATER_H, y = bottom, out = {};
    SETTLE.forEach(function (id) { var h = m[id] * U; out[id] = { top: n1(y - h), bottom: n1(y), mid: n1(y - h / 2) }; y -= h; });
    out.humus = { top: surf, bottom: n1(surf + m.humus * U), mid: n1(surf + m.humus * U / 2) };
    out.water = { top: out.humus.bottom, bottom: n1(y), mid: n1((out.humus.bottom + y) / 2) };
    return out;
  }

  /* ---------------------------------------------------------------- drawing: the potted plant */
  function leaf(x, y, deg, len, fill, stroke) {
    return '<ellipse cx="' + n1(x + len / 2) + '" cy="' + n1(y) + '" rx="' + n1(len / 2) + '" ry="' + n1(len / 4.4) + '" transform="rotate(' + deg + ' ' + n1(x) + ' ' + n1(y) + ')" fill="' + fill +
      '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /** A small plant whose stem foot is at (x, y). look = { droop, yellow, small }; k scales it. Height about 110 k. */
  function plantSvg(x, y, look, k) {
    look = look || {}; k = k || 1;
    var h = (look.yellow || look.small ? 84 : 110) * k;
    var fill = look.yellow ? '#facc15' : look.droop ? '#a3c95a' : '#4ade80', stroke = look.yellow ? '#a16207' : look.droop ? '#4d7c0f' : '#15803d';
    var cls = look.droop ? 'wilted' : look.yellow ? 'yellow' : 'fresh', s = '<g class="plant ' + cls + '">';
    if (!look.droop) {
      s += '<path d="M' + x + ',' + y + ' L' + x + ',' + n1(y - h) + '" stroke="#15803d" stroke-width="' + n1(5 * k) + '" stroke-linecap="round"/>';
      [0.3, 0.55, 0.8].forEach(function (f, i) {
        var ly = y - h * f, L = (40 - i * 6) * k;
        s += leaf(x, ly, -30, L, fill, stroke) + leaf(x, ly, -150, L, fill, stroke);
      });
      s += leaf(x, y - h, -90, 26 * k, fill, stroke);
    } else {
      // the stem bends over like a hook and the leaves hang down
      var top = y - h * 0.9, tx = x + 40 * k, ty = y - h * 0.55;
      s += '<path d="M' + x + ',' + y + ' L' + x + ',' + n1(top + 14 * k) + ' Q' + x + ',' + n1(top - 8 * k) + ' ' + n1(x + 22 * k) + ',' + n1(top - 4 * k) + ' Q' + n1(tx) + ',' + n1(top) + ' ' + n1(tx) + ',' + n1(ty) +
        '" fill="none" stroke="#65a30d" stroke-width="' + n1(5 * k) + '" stroke-linecap="round" stroke-linejoin="round"/>';
      [y - h * 0.5, y - h * 0.72].forEach(function (ly, i) {
        var L = (32 - i * 4) * k;
        s += leaf(x, ly, 55, L, fill, stroke) + leaf(x, ly, 125, L, fill, stroke);
      });
      s += leaf(tx, ty, 90, 24 * k, fill, stroke);
    }
    return s + '</g>';
  }
  var PORES = [[-48, 14], [-20, 10], [10, 16], [40, 12], [-36, 32], [-6, 34], [24, 30], [50, 30], [-30, 52], [-4, 54], [20, 52], [40, 48]];
  var MINERALS = [[-34, 22], [26, 22], [-8, 24], [-42, 44], [32, 42], [6, 46]];
  /** A pot of soil with a plant, drawn cut open. (cx, by) = middle of the pot's base. Pot: x cx-88..cx+88, y by-100..by;
   *  soil surface at by-72, plant above (to about by-190).
   *  needs = { water, air, minerals }; opts = { soil: 'sand' (pale sandy soil: always a small yellowish plant), plant: false } */
  function potSvg(cx, by, needs, opts) {
    needs = needs || {}; opts = opts || {};
    var sand = opts.soil === 'sand', soilTop = by - 72, s = '';
    var soilFill = sand ? '#ecd29b' : !needs.water ? '#a98467' : '#5b3d27';
    var wAt = function (y) { return 62 + (80 - 62) * (by - y) / 86; };   // half-width of the pot's inside at height y
    // inside of the pot (empty part), soil, flood water
    s += '<path d="M' + n1(cx - wAt(by - 86)) + ',' + (by - 86) + ' L' + n1(cx + wAt(by - 86)) + ',' + (by - 86) + ' L' + (cx + 62) + ',' + by + ' L' + (cx - 62) + ',' + by + ' Z" fill="#fff7ed"/>';
    s += '<path d="M' + n1(cx - wAt(soilTop)) + ',' + soilTop + ' L' + n1(cx + wAt(soilTop)) + ',' + soilTop + ' L' + (cx + 62) + ',' + by + ' L' + (cx - 62) + ',' + by + ' Z" fill="' + soilFill + '"/>';
    if (needs.water && !needs.air && !sand) {
      s += '<path class="flood" d="M' + n1(cx - wAt(by - 84)) + ',' + (by - 84) + ' L' + n1(cx + wAt(by - 84)) + ',' + (by - 84) + ' L' + n1(cx + wAt(soilTop)) + ',' + soilTop + ' L' + n1(cx - wAt(soilTop)) + ',' + soilTop +
        ' Z" fill="#60a5fa" fill-opacity="0.9"/>';
    }
    if (sand) {
      for (var i = 0; i < 30; i++) s += '<circle cx="' + n1(cx - 56 + (i * 29) % 112) + '" cy="' + n1(soilTop + 6 + (i * 17) % 60) + '" r="1.6" fill="#b45309"/>';
    } else {
      PORES.forEach(function (p, i) {
        if (!needs.water && !needs.air) return;                       // packed hard: no gaps left
        var wet = needs.water && (!needs.air || i % 2 === 1);
        s += '<ellipse class="pore ' + (wet ? 'water' : 'air') + '" cx="' + (cx + p[0]) + '" cy="' + (soilTop + p[1]) + '" rx="6.5" ry="4.5" fill="' + (wet ? '#60a5fa' : '#ffffff') +
          '" stroke="' + (wet ? '#1d4ed8' : '#94a3b8') + '" stroke-width="1.5"/>';
      });
      if (!needs.water) {
        s += '<path class="crack" d="M' + (cx - 40) + ',' + soilTop + ' l6,12 l-5,10 l7,12" fill="none" stroke="#3f2d20" stroke-width="2.5" stroke-linejoin="round"/>' +
          '<path class="crack" d="M' + (cx + 36) + ',' + soilTop + ' l-6,10 l6,10 l-4,10" fill="none" stroke="#3f2d20" stroke-width="2.5" stroke-linejoin="round"/>';
      }
      if (needs.minerals) MINERALS.forEach(function (p) {
        var mx = cx + p[0], my = soilTop + p[1];
        s += '<path class="mineral" d="M' + mx + ',' + (my - 5) + ' L' + (mx + 5) + ',' + my + ' L' + mx + ',' + (my + 5) + ' L' + (mx - 5) + ',' + my + ' Z" fill="#f97316" stroke="#9a3412" stroke-width="1.5"/>';
      });
    }
    // roots
    s += '<path d="M' + cx + ',' + soilTop + ' L' + cx + ',' + (by - 12) + ' M' + cx + ',' + (soilTop + 10) + ' q-14,10 -26,28 M' + cx + ',' + (soilTop + 10) + ' q14,10 26,28 M' + cx + ',' + (soilTop + 30) +
      ' q-10,8 -16,22 M' + cx + ',' + (soilTop + 30) + ' q10,8 16,22" fill="none" stroke="#f5f5f4" stroke-width="3" stroke-linecap="round"/>';
    if (opts.plant !== false) s += plantSvg(cx, soilTop, sand ? { small: true, yellow: true } : plantLook(needs));
    // the pot itself (walls and rim), drawn over the edges
    s += '<path d="M' + (cx - 80) + ',' + (by - 86) + ' L' + (cx - 62) + ',' + by + ' L' + (cx + 62) + ',' + by + ' L' + (cx + 80) + ',' + (by - 86) + '" fill="none" stroke="#9a3412" stroke-width="7" stroke-linejoin="round"/>';
    s += '<rect x="' + (cx - 88) + '" y="' + (by - 100) + '" width="176" height="16" rx="5" fill="#ea580c" stroke="#9a3412" stroke-width="3"/>';
    return s;
  }

  var model = {
    SAMPLES: SAMPLES, SAMPLE_NAME: SAMPLE_NAME, LAYER_NAME: LAYER_NAME, NEEDS: NEEDS, NEED_NAME: NEED_NAME, COLOR: COLOR,
    PARTS: PARTS, STILL: STILL, LAST: LAST, U: U, WATER_H: WATER_H,
    layers: layers,
    settleOrder: function () { return SETTLE.slice(); },
    settled: settled,
    thickest: thickest,
    cloudiness: cloudiness,
    /** one press of "Để lắng": the next phase, never past LAST; from STILL (not shaken) nothing happens */
    settleStep: function (phase) { return phase === STILL ? STILL : Math.min(LAST, phase + 1); },
    plantOk: plantOk,
    missing: missing,
    plantLook: plantLook,
    jarSvg: jarSvg,
    jarLayout: jarLayout,
    potSvg: potSvg,
    plantSvg: plantSvg
  };

  /* ---------------------------------------------------------------- the lab */
  function soilLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'jar', sample: 'garden', phase: STILL, seen: {}, needs: { water: false, air: true, minerals: true } };
    KL.ui.addStyle('s5-soil', '.soil5-lab .wk-seg button{min-height:46px}.soil5-pane[hidden]{display:none}.soil5-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.soil5-row .wk-btn{min-height:48px;font-size:1rem}.soil5-row .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.soil5-chip{display:inline-block;width:.9em;height:.9em;border-radius:3px;margin-right:.35em;vertical-align:-.1em;border:1px solid #475569}' +
      '.soil5-toggle[aria-pressed="false"]{text-decoration:line-through;opacity:.7}');
    var wrap = h('div.soil5-lab');
    host.appendChild(wrap);

    function seg(label, role, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': o.value,
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = S.el('g'); n.innerHTML = markup; return n; }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn thí nghiệm', en: 'Choose an experiment' }, 'view', [
      { value: 'jar', label: { vi: 'Lọ đất', en: 'Soil jar' } },
      { value: 'roots', label: { vi: 'Rễ cần gì?', en: 'What do roots need?' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- JAR ---------- */
    var jarPane = h('div.soil5-pane');
    jarPane.appendChild(seg({ vi: 'Mẫu đất', en: 'Soil sample' }, 'sample', SAMPLES.map(function (id) { return { value: id, label: SAMPLE_NAME[id] }; }),
      function () { return st.sample; }, function (v) { st.sample = v; st.phase = STILL; drawJar('pick'); }));
    var jarSvgEl = S.create(400, 262, { alt: { vi: 'Lọ nước có đất ở đáy', en: 'A jar of water with soil at the bottom' } });
    var jarOut = h('div.wk-readout', { 'data-role': 'jar-out' });
    var jarMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var bShake = btn('shake', { vi: 'Lắc lọ', en: 'Shake the jar' }, function () { st.phase = 0; drawJar('shake'); });
    var bSettle = btn('settle', { vi: 'Để lắng', en: 'Let it settle' }, function () { st.phase = model.settleStep(st.phase); drawJar('settle'); });
    jarPane.appendChild(jarSvgEl);
    jarPane.appendChild(h('div.soil5-row', null, [bShake, bSettle]));
    jarPane.appendChild(jarOut); jarPane.appendChild(jarMsg);

    function drawJar(action) {
      S.clear(jarSvgEl);
      var jg = g(jarSvg(200, 240, st.sample, st.phase)); jg.setAttribute('transform', 'translate(200 258) scale(1.12) translate(-200 -240)'); jarSvgEl.appendChild(jg);
      bSettle.disabled = st.phase === STILL || st.phase >= LAST;
      KL.ui.clear(jarOut);
      var done = settled(st.sample, st.phase);
      if (st.phase === LAST) {
        layers(st.sample).slice().reverse().forEach(function (l) {
          var span = bi({ vi: l.name.vi + ': ' + l.parts + ' phần', en: l.name.en + ': ' + l.parts + (l.parts === 1 ? ' part' : ' parts') }, 'span', 'wk-value');
          span.insertBefore(h('span.soil5-chip', { style: 'background:' + COLOR[l.id] }), span.firstChild);
          jarOut.appendChild(span);
        });
        jarOut.appendChild(bi({ vi: 'Cả lọ: 20 phần (số minh hoạ)', en: 'Whole jar: 20 parts (made-up numbers)' }, 'span', 'wk-value'));
      } else if (st.phase >= 0) {
        jarOut.appendChild(bi({ vi: 'Đã lắng: ' + done.length + ' lớp', en: 'Settled: ' + done.length + (done.length === 1 ? ' layer' : ' layers') }, 'span', 'wk-value'));
      }
      var name = SAMPLE_NAME[st.sample], msg;
      if (st.phase === STILL) msg = { vi: name.vi + ' nằm dưới đáy lọ nước. Con bấm “Lắc lọ” để trộn đều.', en: name.en + ' lies at the bottom of the water. Press “Shake the jar” to mix it.' };
      else if (st.phase === 0) msg = { vi: 'Nước đục ngầu, các hạt đất bay khắp lọ. Con bấm “Để lắng” xem hạt nào chìm xuống trước.', en: 'The water is muddy and the bits of soil are everywhere. Press “Let it settle” to see what sinks first.' };
      else if (st.phase === 1) msg = { vi: 'Sỏi to, nặng nhất nên chìm xuống đáy trước. Mùn nhẹ nổi lên trên.', en: 'Gravel is the biggest and heaviest, so it sinks first. Light humus floats up.' };
      else if (st.phase === 2) msg = { vi: 'Cát lắng tiếp, nằm trên lớp sỏi. Nước vẫn còn hơi đục.', en: 'Sand settles next, on top of the gravel. The water is still a bit cloudy.' };
      else {
        var th = LAYER_NAME[thickest(st.sample)];
        msg = { vi: 'Hạt sét mịn lắng chậm nhất, nước trong dần. Lớp dày nhất ở mẫu này là ' + th.vi + '.', en: 'The fine clay settles last and the water clears. The thickest layer in this sample is ' + th.en + '.' };
      }
      KL.ui.clear(jarMsg).appendChild(bi(msg));
      if (action === 'settle' && st.phase === LAST) {
        st.seen[st.sample] = true;
        ctx.done('settle');
        if (Object.keys(st.seen).length >= 2) ctx.done('compare');
      }
    }

    /* ---------- ROOTS ---------- */
    var rootPane = h('div.soil5-pane');
    var potSvgEl = S.create(400, 240, { alt: { vi: 'Chậu cây với đất, rễ cây ở trong đất', en: 'A potted plant, its roots in the soil' } });
    var toggles = h('div.soil5-row', { role: 'group', 'data-role': 'needs' });
    var potOut = h('div.wk-readout', { 'data-role': 'pot-out' });
    var potMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'pot-msg' });
    rootPane.appendChild(bi({ vi: 'Bấm để bật hay tắt cho đất trong chậu:', en: 'Press to turn on or off for the soil in the pot:' }, 'div', 'wk-label'));
    rootPane.appendChild(toggles); rootPane.appendChild(potSvgEl); rootPane.appendChild(potOut); rootPane.appendChild(potMsg);

    function drawToggles() {
      KL.ui.clear(toggles);
      NEEDS.forEach(function (k) {
        toggles.appendChild(h('button.wk-btn.soil5-toggle', { type: 'button', 'data-role': 'need-' + k, 'aria-pressed': st.needs[k] ? 'true' : 'false',
          onclick: function () { st.needs[k] = !st.needs[k]; drawPot(true); } },
        bi({ vi: NEED_NAME[k].vi + (st.needs[k] ? ': có' : ': không'), en: NEED_NAME[k].en + (st.needs[k] ? ': on' : ': off') })));
      });
    }
    function drawPot(changed) {
      drawToggles();
      S.clear(potSvgEl);
      potSvgEl.appendChild(g(potSvg(200, 232, st.needs)));
      var look = plantLook(st.needs), miss = missing(st.needs);
      KL.ui.clear(potOut);
      potOut.appendChild(bi(look.ok ? { vi: 'Cây: tươi tốt', en: 'Plant: healthy' } : look.droop ? { vi: 'Cây: héo', en: 'Plant: wilting' } : { vi: 'Cây: lá vàng, còi', en: 'Plant: yellow and small' }, 'span', 'wk-value'));
      if (miss.length) potOut.appendChild(bi({ vi: 'Thiếu: ' + miss.map(function (k) { return NEED_NAME[k].vi.toLowerCase(); }).join(', '),
        en: 'Missing: ' + miss.map(function (k) { return NEED_NAME[k].en.toLowerCase(); }).join(', ') }, 'span', 'wk-value'));
      var n = st.needs, msg;
      if (look.ok) msg = { vi: 'Đất có đủ nước, không khí và chất khoáng. Rễ lấy được cả ba nên cây tươi tốt.', en: 'The soil has water, air and minerals. The roots get all three, so the plant is healthy.' };
      else if (!n.water && !n.air) msg = { vi: 'Đất khô cứng, không còn khe chứa nước hay không khí. Cây héo.', en: 'The soil is dry and packed hard, with no gaps for water or air. The plant wilts.' };
      else if (!n.water) msg = { vi: 'Đất khô nứt nẻ. Rễ không có nước để hút nên cây héo.', en: 'The soil is dry and cracked. The roots have no water to take up, so the plant wilts.' };
      else if (!n.air) msg = { vi: 'Đất ngập nước, nước chiếm hết khe đất, không còn không khí. Rễ không thở được nên cây héo.', en: 'The soil is flooded. Water fills every gap and there is no air left. The roots cannot breathe, so the plant wilts.' };
      else msg = { vi: 'Đủ nước và không khí, nhưng thiếu chất khoáng. Lá vàng, cây còi.', en: 'Water and air, but no minerals. The leaves turn yellow and the plant stays small.' };
      KL.ui.clear(potMsg).appendChild(bi(msg));
      if (changed && look.ok) ctx.done('fresh');
      if (changed && n.water && !n.air) ctx.done('no-air');
    }

    wrap.appendChild(jarPane); wrap.appendChild(rootPane);
    function show() {
      jarPane.hidden = st.view !== 'jar'; rootPane.hidden = st.view !== 'roots';
      if (st.view === 'jar') drawJar(); else drawPot(false);
    }
    show();
    return { destroy: function () {} };
  }
  soilLab.model = model;

  KL.registerWidget('s5-soil/soil-lab', soilLab);
})(typeof window !== 'undefined' ? window : globalThis);
