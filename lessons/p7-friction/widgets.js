/* [Fable] p7-friction widgets. GOLD-STANDARD example of a self-written interactive (SPEC.md section 5.2).
 *
 * "p7-friction/pull-lab": pull a block with a spring scale over different floors.
 * Physics model (illustrative numbers, stated as such in the lesson):
 *   pressing force N = mass x 10 N/kg (block on a level floor)
 *   at rest:   friction = pull, as long as pull <= mu_s x N        (static friction adjusts itself)
 *   sliding:   friction = mu_k x N, opposite to the sliding        (mu_k < mu_s)
 *   on wheels: rolling resistance = mu_r x N                        (mu_r much smaller)
 *   contact area (flat / upright) deliberately has NO effect.
 * The pure model is exposed as KL.widgets['p7-friction/pull-lab'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SURFACES = [
    { id: 'ice',      name: { vi: 'Băng',        en: 'Ice' },          ms: 0.10, mk: 0.06, mr: 0.010, fill: '#dbeafe', line: '#93c5fd', bump: 1 },
    { id: 'wood',     name: { vi: 'Gỗ nhẵn',     en: 'Smooth wood' },  ms: 0.30, mk: 0.22, mr: 0.015, fill: '#f3d9b1', line: '#b7791f', bump: 3 },
    { id: 'concrete', name: { vi: 'Bê tông',     en: 'Concrete' },     ms: 0.55, mk: 0.42, mr: 0.020, fill: '#d6d3d1', line: '#78716c', bump: 5 },
    { id: 'rubber',   name: { vi: 'Thảm cao su', en: 'Rubber mat' },   ms: 0.90, mk: 0.70, mr: 0.040, fill: '#52525b', line: '#27272a', bump: 8 }
  ];
  var G = 10;         // N per kg, rounded like in school
  var F_MAX = 30;     // slider maximum (N)
  var V_MAX = 5;      // m/s, display cap

  var model = {
    SURFACES: SURFACES, G: G,
    surface: function (id) { return SURFACES.filter(function (s) { return s.id === id; })[0] || SURFACES[1]; },
    press: function (mass) { return mass * G; },
    /** Largest static friction (or rolling resistance when on wheels). */
    limit: function (cfg) { var s = model.surface(cfg.surface); return (cfg.wheels ? s.mr : s.ms) * model.press(cfg.mass); },
    /** Friction while moving. */
    moving: function (cfg) { var s = model.surface(cfg.surface); return (cfg.wheels ? s.mr : s.mk) * model.press(cfg.mass); },
    /** One time step. state = { v, x }. Returns { v, x, friction, kind: 'none'|'static'|'sliding'|'rolling', slipped }. */
    step: function (cfg, state, pull, dt) {
      var v = state.v, x = state.x, friction, kind, slipped = false;
      if (v <= 0) {
        if (pull <= model.limit(cfg) + 1e-9) {
          return { v: 0, x: x, friction: pull, kind: pull > 0 ? 'static' : 'none', slipped: false };
        }
        slipped = true; // pull just beat the largest static friction
      }
      friction = model.moving(cfg);
      kind = cfg.wheels ? 'rolling' : 'sliding';
      v = v + (pull - friction) / cfg.mass * dt;
      if (v <= 0) { v = 0; }
      if (v > V_MAX) v = V_MAX;
      x += v * dt;
      return { v: v, x: x, friction: v > 0 ? friction : Math.min(pull, model.limit(cfg)), kind: v > 0 ? kind : (pull > 0 ? 'static' : 'none'), slipped: slipped };
    }
  };

  function pullLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var cfg = { surface: 'wood', mass: 1, upright: false, wheels: false };
    var state = { v: 0, x: 0 };
    var pull = 0, heldFor = 0, slips = [], last = null;
    var W = 640, H = 300, FLOOR = 228, CX = 250;
    KL.ui.addStyle('p7-friction', '.fr-pull{margin-top:.6rem}.fr-pull-row{display:flex;gap:.6rem;align-items:center}.fr-pull-row .wk-range{flex:1}' +
      '.fr-logbox{margin-top:.6rem}.fr-log{margin:.2rem 0 0;padding-left:1.3rem;font-size:.85rem;font-weight:700;min-height:1.4rem}');

    var svg = S.create(W, H, { alt: { vi: 'Thí nghiệm kéo khối hộp bằng lực kế trên mặt sàn', en: 'Experiment: pulling a block with a spring scale across a floor' } });
    var HEAD = 16;   // fixed arrowhead; the SHAFT length shows how big the force is
    var arrowPull = S.arrowMarker(svg, C.blue, { size: HEAD }), arrowFric = S.arrowMarker(svg, C.red, { size: HEAD });
    var floor = el('rect', { x: 0, y: FLOOR, width: W, height: H - FLOOR });
    var texture = el('g');
    var blockG = el('g');
    var pullLine = el('line', { 'stroke-width': 6, stroke: C.blue, 'marker-end': arrowPull, 'data-role': 'pull-arrow' });
    var fricLine = el('line', { 'stroke-width': 6, stroke: C.red, 'marker-end': arrowFric, 'data-role': 'friction-arrow' });
    var pullLabel = el('g'), fricLabel = el('g');
    var scale = el('g');
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: FLOOR, fill: '#f8fafc' }));
    [floor, texture, scale, blockG, pullLine, fricLine, pullLabel, fricLabel].forEach(function (n) { svg.appendChild(n); });

    var readout = h('div.wk-readout', { 'aria-live': 'off' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var log = h('ol.fr-log');
    var slider = h('input.wk-range', { type: 'range', min: 0, max: F_MAX, step: 0.5, value: 0, 'data-role': 'pull', 'aria-label': KL.i18n.plain({ vi: 'Lực kéo (N)', en: 'Pull (N)' }) });
    slider.addEventListener('input', function () { pull = parseFloat(slider.value); });

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); stop(); draw(); drawStatic(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function stop() { slider.max = cfg.wheels ? 3 : F_MAX; slider.step = cfg.wheels ? 0.1 : 0.5; state.v = 0; pull = 0; slider.value = 0; heldFor = 0; last = null; }

    var controls = h('div.wk-controls', null, [
      seg({ vi: 'Mặt sàn', en: 'Floor' }, SURFACES.map(function (s) { return { value: s.id, label: s.name }; }), function () { return cfg.surface; }, function (v) { cfg.surface = v; }, 'surface'),
      seg({ vi: 'Khối lượng', en: 'Mass' }, [1, 2, 3].map(function (m) { return { value: m, label: m + ' kg' }; }), function () { return cfg.mass; }, function (v) { cfg.mass = v; }, 'mass'),
      seg({ vi: 'Cách đặt', en: 'Placement' }, [{ value: false, label: { vi: 'Nằm (mặt rộng)', en: 'Flat (wide face)' } }, { value: true, label: { vi: 'Dựng (mặt hẹp)', en: 'Upright (narrow face)' } }], function () { return cfg.upright; }, function (v) { cfg.upright = v; }, 'upright'),
      seg({ vi: 'Cách di chuyển', en: 'Moves by' }, [{ value: false, label: { vi: 'Trượt', en: 'Sliding' } }, { value: true, label: { vi: 'Lăn trên bánh xe', en: 'Rolling on wheels' } }], function () { return cfg.wheels; }, function (v) { cfg.wheels = v; }, 'wheels')
    ]);
    var pullRow = h('div.wk-group.fr-pull', null, [bi({ vi: 'Lực kéo (con kéo thanh trượt thật chậm sang phải)', en: 'Pull: drag the slider SLOWLY to the right' }, 'span', 'wk-label'),
      h('div.fr-pull-row', null, [slider, h('button.wk-btn', { type: 'button', 'data-role': 'stop', onclick: function () { stop(); } }, bi({ vi: 'Thả tay', en: 'Let go' }))])]);

    host.appendChild(svg); host.appendChild(pullRow); host.appendChild(readout); host.appendChild(msg); host.appendChild(controls);
    host.appendChild(h('div.fr-logbox', null, [bi({ vi: 'Sổ ghi lực kéo lúc khối bắt đầu chuyển động', en: 'Notebook: pull at the moment the block starts to move' }, 'span', 'wk-label'), log]));

    function blockSize() { return cfg.upright ? { w: 62, h: 124 } : { w: 124, h: 62 }; }

    function drawStatic() {
      var s = model.surface(cfg.surface), b = blockSize(), lift = cfg.wheels ? 16 : 0;
      floor.setAttribute('fill', s.fill);
      S.clear(blockG);
      var x0 = CX - b.w / 2, y0 = FLOOR - lift - b.h;
      blockG.appendChild(el('rect', { x: x0, y: y0, width: b.w, height: b.h, rx: 8, fill: ['#fdba74', '#fb923c', '#ea580c'][cfg.mass - 1], stroke: '#9a3412', 'stroke-width': 3 }));
      blockG.appendChild(el('text', { x: CX, y: y0 + b.h / 2 + 10, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 800, fill: '#431407', text: cfg.mass + ' kg' }));
      if (cfg.wheels) [x0 + 16, x0 + b.w - 16].forEach(function (wx) {
        blockG.appendChild(el('circle', { cx: wx, cy: FLOOR - 9, r: 9, fill: '#1e293b' }));
        blockG.appendChild(el('circle', { cx: wx, cy: FLOOR - 9, r: 3, fill: '#e2e8f0', class: 'fr-hub' }));
      });
      // contact strip: shows how much surface touches the floor
      if (!cfg.wheels) blockG.appendChild(el('rect', { x: x0, y: FLOOR - 4, width: b.w, height: 5, fill: '#facc15', opacity: 0.9 }));
      drawTexture();
    }

    function drawTexture() {
      var s = model.surface(cfg.surface), period = 40, off = -((state.x * 60) % period);
      S.clear(texture);
      var d = '';
      for (var x = off - period; x < W + period; x += period / 4) {
        d += (d ? ' L' : 'M') + x.toFixed(1) + ',' + (FLOOR + (Math.round((x - off) / (period / 4)) % 2 ? s.bump : 0));
      }
      texture.appendChild(el('path', { d: d, fill: 'none', stroke: s.line, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      for (var m = off - period; m < W + period; m += period) {
        texture.appendChild(el('line', { x1: m, y1: FLOOR + 22, x2: m - 14, y2: FLOOR + 50, stroke: s.line, 'stroke-width': 3, opacity: 0.55, 'stroke-linecap': 'round' }));
      }
    }

    function label(g, x, y, text, color, anchor) {
      S.clear(g);
      g.appendChild(S.biText(x, y, text, { size: 27, fill: color, weight: 800, anchor: anchor }));
    }
    var KIND = {
      none:    { vi: 'chưa có', en: 'none yet' },
      static:  { vi: 'ma sát nghỉ', en: 'static friction' },
      sliding: { vi: 'ma sát trượt', en: 'sliding friction' },
      rolling: { vi: 'ma sát lăn', en: 'rolling friction' }
    };
    function fmt(n) { var s = (Math.round(n * 10) / 10).toFixed(1); return KL.i18n.getMode() === 'en' ? s : s.replace('.', ','); }

    function drawDynamic(r) {
      var b = blockSize(), lift = cfg.wheels ? 16 : 0, ks = cfg.wheels ? 40 : 6.2, k = cfg.wheels ? 150 : 8.4; // ks: spring stretch px/N, k: arrow length px/N
      var yMid = FLOOR - lift - Math.min(b.h / 2, 46), xR = CX + b.w / 2, xL = CX - b.w / 2;
      // spring scale body + hand end moves with the pull
      S.clear(scale);
      var endX = xR + 70 + pull * ks;
      scale.appendChild(el('line', { x1: xR, y1: yMid, x2: xR + 34, y2: yMid, stroke: '#475569', 'stroke-width': 3 }));
      var zig = 'M' + (xR + 34) + ',' + yMid, n = 10, span = endX - 36 - (xR + 34);
      for (var i = 1; i <= n; i++) zig += ' L' + (xR + 34 + span * i / n).toFixed(1) + ',' + (yMid + (i % 2 ? -8 : 8) * (i === n ? 0 : 1));
      scale.appendChild(el('path', { d: zig, fill: 'none', stroke: '#64748b', 'stroke-width': 2.5 }));
      scale.appendChild(el('rect', { x: endX - 36, y: yMid - 13, width: 36, height: 26, rx: 6, fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2 }));
      scale.appendChild(el('circle', { cx: endX + 10, cy: yMid, r: 10, fill: 'none', stroke: '#475569', 'stroke-width': 3 }));
      // force arrows (drawn above the block so they never overlap the scale)
      var yA = FLOOR - lift - b.h - 18;
      if (pull > 0.05) { pullLine.setAttribute('visibility', 'visible'); setLine(pullLine, CX, yA, CX + Math.min(260, Math.max(4, pull * k - HEAD)), yA); }   // tip = CX + max(20, F x k)
      else pullLine.setAttribute('visibility', 'hidden');
      var yF = FLOOR + 14;
      if (r.friction > 0.05) { fricLine.setAttribute('visibility', 'visible'); setLine(fricLine, CX, yF, CX - Math.min(260, Math.max(4, r.friction * k - HEAD)), yF); }
      else fricLine.setAttribute('visibility', 'hidden');
      label(pullLabel, CX, yA - 30, { vi: 'Lực kéo ' + fmt(pull) + ' N', en: 'Pull ' + fmt(pull) + ' N' }, C.blue, 'start');
      if (r.friction <= 0.05) S.clear(fricLabel); else label(fricLabel, CX, yF + 34, { vi: 'Lực ma sát ' + fmt(r.friction) + ' N', en: 'Friction ' + fmt(r.friction) + ' N' }, C.red, 'end');
      void xL;
    }
    function setLine(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }

    function setReadout(r) {
      KL.ui.clear(readout);
      [
        { vi: 'Lực ép lên sàn: ' + model.press(cfg.mass) + ' N', en: 'Pressing force: ' + model.press(cfg.mass) + ' N' },
        { vi: 'Loại: ' + KIND[r.kind].vi, en: 'Type: ' + KIND[r.kind].en },
        { vi: 'Tốc độ: ' + fmt(r.v) + ' m/s', en: 'Speed: ' + fmt(r.v) + ' m/s' }
      ].forEach(function (x) { readout.appendChild(bi(x, 'span', 'wk-value')); });
    }
    function setMsg(key, r) {
      var text = {
        idle:    { vi: 'Khối đang đứng yên. Hãy kéo thanh trượt thật chậm và nhìn mũi tên đỏ.', en: 'The block is at rest. Drag the slider very slowly and watch the red arrow.' },
        static:  { vi: 'Khối vẫn đứng yên vì ma sát nghỉ tự lớn lên đúng bằng lực kéo, hai lực cân bằng nhau.', en: 'Still at rest: static friction grows to exactly match the pull, so the forces balance.' },
        sliding: { vi: 'Khối đang trượt. Ma sát trượt giữ nguyên khoảng ' + fmt(r.friction) + ' N, nhỏ hơn mức lớn nhất của ma sát nghỉ (' + fmt(model.limit(cfg)) + ' N).', en: 'Sliding: sliding friction stays at about ' + fmt(r.friction) + ' N, less than the largest static friction (' + fmt(model.limit(cfg)) + ' N).' },
        rolling: { vi: 'Khối lăn trên bánh xe nên ma sát lăn chỉ khoảng ' + fmt(r.friction) + ' N, nhỏ hơn ma sát trượt rất nhiều!', en: 'Rolling on wheels: rolling friction is only about ' + fmt(r.friction) + ' N. Far smaller than sliding friction!' },
        slowing: { vi: 'Lực kéo nhỏ hơn lực ma sát nên khối chậm dần rồi dừng.', en: 'The pull is smaller than friction, so the block slows down and stops.' }
      }[key];
      if (msg.getAttribute('data-key') === key && key !== 'sliding' && key !== 'rolling') return;
      msg.setAttribute('data-key', key);
      KL.ui.clear(msg).appendChild(bi(text));
    }

    function recordSlip() {
      var s = model.surface(cfg.surface);
      slips.push({ surface: cfg.surface, mass: cfg.mass, upright: cfg.upright, wheels: cfg.wheels, pull: pull });
      var row = h('li', null, bi({
        vi: s.name.vi + ', ' + cfg.mass + ' kg, ' + (cfg.wheels ? 'bánh xe' : cfg.upright ? 'dựng' : 'nằm') + ': ' + fmt(pull) + ' N',
        en: s.name.en + ', ' + cfg.mass + ' kg, ' + (cfg.wheels ? 'wheels' : cfg.upright ? 'upright' : 'flat') + ': ' + fmt(pull) + ' N' }));
      log.insertBefore(row, log.firstChild);
      while (log.children.length > 5) log.removeChild(log.lastChild);
      // explore tasks (ids match lesson.js steps.explore.tasks)
      if (cfg.wheels) { ctx.done('wheels'); return; }
      ctx.done('slip');
      var sl = slips.filter(function (x) { return !x.wheels; });
      var combos = {}; sl.forEach(function (x) { combos[x.surface + '/' + x.mass] = true; });
      if (Object.keys(combos).length >= 2) ctx.done('compare');
      if (sl.some(function (a) { return sl.some(function (b) { return a.surface === b.surface && a.mass === b.mass && a.upright !== b.upright; }); })) ctx.done('area');
    }

    function frame(dt) {
      var r = model.step(cfg, state, pull, dt);
      state.v = r.v; state.x = r.x;
      if (r.slipped) recordSlip();
      if (r.kind === 'static') { heldFor += dt; if (heldFor > 1.2 && pull >= 2) ctx.done('hold'); } else heldFor = 0;
      if (r.v > 0) drawTexture();
      var key = r.kind === 'none' ? 'idle' : r.kind === 'static' ? 'static' : (r.v > 0 && pull < r.friction - 1e-9) ? 'slowing' : r.kind;
      var sig = key + '|' + fmt(pull) + '|' + fmt(r.friction) + '|' + fmt(r.v) + '|' + cfg.surface + cfg.mass + cfg.upright + cfg.wheels;
      if (sig !== last) { last = sig; drawDynamic(r); setReadout(r); setMsg(key, r); }
    }

    drawStatic();
    frame(0);
    var stopAnim = S.animate(host, frame);
    return { destroy: function () { stopAnim(); } };
  }
  pullLab.model = model;

  KL.registerWidget('p7-friction/pull-lab', pullLab);
})(typeof window !== 'undefined' ? window : globalThis);
