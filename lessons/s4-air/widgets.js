/* [Opus] s4-air widgets: "air-lab" = (1) a syringe with its tip sealed: press / pull / let go, the 12 air particles move closer or
 * further apart but there are always 12; (2) an "empty" cup with dry paper inside pushed straight down into water, then tilted.
 * Pure model: KL.widgets['s4-air/air-lab'].model (no DOM). The drawing helpers syringeSvg / cupSvg / tankSvg return SVG strings,
 * so lesson.js draws its pictures with exactly the same syringe and cup as the lab.
 * Counting classes for tests: <circle class="gas"> = one air particle, <circle class="bubble"> = one air bubble,
 * <path class="paper dry|wet"> = the crumpled paper, <path class="cup-water"> = water inside the cup.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------- syringe ---------- */
  var PX = 14;                 // drawing units per ml along the barrel
  var X0 = 38;                 // inner left end of the chamber (the sealed tip side)
  var H = 84;                  // inner height of the chamber
  var ROD = 146;               // piston rod: long enough that the handle is always outside the barrel
  var COLS = 3, ROWS = 4, COUNT = COLS * ROWS;
  var V_REST = 10, V_MIN = 4, V_MAX = 14;
  /* fixed "random" offsets so the particles look scattered, but the same pattern only stretches or shrinks with the volume */
  var JIT = [[0.1, -0.08], [-0.12, 0.06], [0.06, 0.1], [-0.08, -0.07], [0.12, 0.03], [-0.04, 0.1],
    [0.08, -0.04], [-0.12, -0.1], [0.03, 0.08], [-0.1, 0.01], [0.12, -0.06], [-0.06, 0.07]];

  function clampV(v) { return Math.max(V_MIN, Math.min(V_MAX, Math.round(v))); }
  function f1(v) { return +v.toFixed(1); }

  /** Centres of the 12 air particles inside a chamber holding `volume` ml (chamber from x = 38 to 38 + 14 * volume, y from -42 to 42). */
  function particles(volume) {
    var L = volume * PX, out = [];
    for (var i = 0; i < COUNT; i++) {
      var c = i % COLS, r = Math.floor(i / COLS);
      out.push({ x: f1(X0 + (c + 0.5 + JIT[i][0]) / COLS * L), y: f1(-H / 2 + (r + 0.5 + JIT[i][1]) / ROWS * H) });
    }
    return out;
  }

  /** A sealed syringe holding `volume` ml of air, as SVG markup. Natural size: x 0..398, y -60..60 (tip on the left).
   *  opts: { push: true } draws a pushing hand-arrow at the handle; { pull: true } a pulling arrow. Exactly 12 <circle class="gas">. */
  function syringeSvg(volume, opts) {
    opts = opts || {};
    var v = clampV(volume), px = X0 + v * PX, hx = px + 8 + ROD, s = '';
    // barrel (glass) and its finger grip
    s += '<rect x="34" y="-46" width="204" height="92" rx="8" fill="#f0f9ff" stroke="#475569" stroke-width="4"/>';
    s += '<rect x="236" y="-60" width="10" height="120" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>';
    // scale marks: one per ml, longer every 5 ml
    for (var k = 1; k <= V_MAX; k++) {
      var mx = X0 + k * PX, long = k % 5 === 0;
      s += '<path d="M' + mx + ',-46 L' + mx + ',' + (long ? -30 : -38) + '" stroke="#64748b" stroke-width="' + (long ? 3 : 2) + '"/>';
    }
    // nozzle and the red cap that seals it
    s += '<rect x="16" y="-10" width="20" height="20" fill="#f0f9ff" stroke="#475569" stroke-width="3"/>';
    s += '<rect class="cap" x="4" y="-16" width="16" height="32" rx="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="3"/>';
    // the air (light blue) in the chamber, then the particles
    s += '<rect x="' + X0 + '" y="' + (-H / 2) + '" width="' + (px - X0) + '" height="' + H + '" fill="#e0f2fe"/>';
    particles(v).forEach(function (p) {
      s += '<circle class="gas" cx="' + p.x + '" cy="' + p.y + '" r="6.5" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>';
    });
    // piston (rubber), rod and handle
    s += '<rect x="' + px + '" y="-44" width="8" height="88" rx="2" fill="#334155"/>';
    s += '<rect x="' + (px + 8) + '" y="-7" width="' + ROD + '" height="14" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    s += '<rect x="' + hx + '" y="-40" width="10" height="80" rx="4" fill="#64748b" stroke="#334155" stroke-width="2"/>';
    return s;
  }

  /* ---------- cup and water ---------- */
  var CUP_H = 96, RIM = 44, BASE = 34;   // an ordinary glass, drawn upside down: the open rim at the bottom
  function halfWidth(fromRim) { return RIM - (RIM - BASE) * fromRim / CUP_H; }

  /** A glass turned upside down. (cx, rimY) = middle of the open rim; the closed base is CUP_H above it.
   *  opts: { water: 0..1 = part of the cup filled with water from the rim up, paper: 'dry'|'wet'|null, tilt: degrees (clockwise) } */
  function cupSvg(cx, rimY, opts) {
    opts = opts || {};
    var top = rimY - CUP_H, s = '';
    var outline = 'M' + (cx - RIM) + ',' + rimY + ' L' + (cx - BASE) + ',' + top + ' L' + (cx + BASE) + ',' + top + ' L' + (cx + RIM) + ',' + rimY;
    s += '<path d="' + outline + ' Z" fill="#ffffff" fill-opacity="0.75"/>';                  // the air inside
    var w = opts.water || 0;
    if (w > 0) {
      var hTop = CUP_H * w, wy = rimY - hTop, hw = halfWidth(hTop);
      s += '<path class="cup-water" d="M' + (cx - RIM) + ',' + rimY + ' L' + f1(cx - hw) + ',' + f1(wy) + ' L' + f1(cx + hw) + ',' + f1(wy) + ' L' + (cx + RIM) + ',' + rimY +
        ' Z" fill="#60a5fa" fill-opacity="0.75"/>';
    }
    if (opts.paper) {   // a crumpled ball of paper pressed into the base
      var py = top + 6, wet = opts.paper === 'wet';
      s += '<path class="paper ' + (wet ? 'wet' : 'dry') + '" d="M' + (cx - 28) + ',' + py + ' L' + (cx + 28) + ',' + py + ' L' + (cx + 24) + ',' + (py + 14) + ' L' + (cx + 12) + ',' + (py + 26) +
        ' L' + (cx - 2) + ',' + (py + 20) + ' L' + (cx - 14) + ',' + (py + 28) + ' L' + (cx - 25) + ',' + (py + 16) + ' Z" fill="' + (wet ? '#94a3b8' : '#fde68a') +
        '" stroke="' + (wet ? '#334155' : '#b45309') + '" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M' + (cx - 14) + ',' + (py + 8) + ' L' + (cx - 4) + ',' + (py + 14) + ' L' + (cx + 8) + ',' + (py + 8) + '" fill="none" stroke="' + (wet ? '#334155' : '#b45309') + '" stroke-width="2"/>';
    }
    s += '<path d="' + outline + '" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    if (opts.tilt) s = '<g transform="rotate(' + opts.tilt + ' ' + cx + ' ' + (rimY - CUP_H / 2) + ')">' + s + '</g>';
    return s;
  }

  /** A tank of water: walls from (x, y) to (x + w, y + h), water surface at surfaceY. */
  function tankSvg(x, y, w, h, surfaceY) {
    return '<rect x="' + x + '" y="' + surfaceY + '" width="' + w + '" height="' + (y + h - surfaceY) + '" fill="#bfdbfe"/>' +
      '<path d="M' + x + ',' + surfaceY + ' L' + (x + w) + ',' + surfaceY + '" stroke="#3b82f6" stroke-width="3"/>' +
      '<path d="M' + x + ',' + y + ' L' + x + ',' + (y + h) + ' L' + (x + w) + ',' + (y + h) + ' L' + (x + w) + ',' + y + '" fill="none" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>';
  }
  function bubbleSvg(x, y, r) {
    return '<circle class="bubble" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" fill-opacity="0.85" stroke="#2563eb" stroke-width="2.5"/>';
  }

  /** The whole cup experiment in a 400 x 280 frame (tank 30..370 x 100..270, water surface at y = 120), as in the lab.
   *  pos 'up' | 'down' | 'tilt'; wet: the paper is wet; arrow: draw a "push down" arrow beside the cup. Tilted: 3 bubbles. */
  function cupScene(pos, wet, arrow) {
    var s = tankSvg(30, 100, 340, 170, 120);
    if (pos === 'up') s += cupSvg(200, 104, { paper: wet ? 'wet' : 'dry' });
    else if (pos === 'down') s += cupSvg(200, 250, { paper: wet ? 'wet' : 'dry', water: model.waterIn('down') });
    else {
      s += cupSvg(200, 236, { paper: 'wet', water: 1, tilt: -35 });   // a little higher so the tilted rim stays off the floor
      // tilted anticlockwise, the rim's upper edge is on the right: the air escapes there and rises
      [[268, 180, 9], [278, 154, 7], [266, 130, 9]].forEach(function (b) { s += bubbleSvg(b[0], b[1], b[2]); });
    }
    if (arrow) s += '<path d="M330,20 L330,84 M316,68 L330,86 L344,68" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  }

  var model = {
    PARTICLES: COUNT,
    particleCount: COUNT,
    V_REST: V_REST, V_MIN: V_MIN, V_MAX: V_MAX,
    /** Average distance between neighbouring particles along the barrel (drawing units) when the air fills `volume` ml.
     *  It is proportional to the volume: half the volume, half the distance. The number of particles never changes. */
    compress: function (volume) { return f1(clampV(volume) * PX / COLS); },
    particles: particles,
    /** One press of the piston: 1 ml less, but never below 4 ml (air pushes back harder and harder). */
    press: function (volume) { return clampV(volume - 1); },
    /** One pull of the piston: 1 ml more, at most 14 ml. */
    pull: function (volume) { return clampV(volume + 1); },
    /** Let go of the handle: squeezed air expands and stretched air is pushed back, until it is back to 10 ml. */
    release: function () { return V_REST; },
    /** 'squeezed' below 10 ml, 'stretched' above, 'normal' at 10 ml. */
    state: function (volume) { var v = clampV(volume); return v < V_REST ? 'squeezed' : v > V_REST ? 'stretched' : 'normal'; },

    /** The cup experiment. pos: 'up' (above the water), 'down' (pushed straight down), 'tilt' (tilted under water).
     *  The paper gets wet only if water fills the cup, which only happens when the cup is tilted and the air escapes. */
    cupStart: function () { return { pos: 'up', wet: false }; },
    cupStep: function (st, action) {
      if (action === 'reset') return { pos: 'up', wet: false };
      if (action === 'down' && st.pos === 'up') return { pos: 'down', wet: st.wet };
      if (action === 'tilt' && st.pos === 'down') return { pos: 'tilt', wet: true };
      if (action === 'lift' && st.pos !== 'up') return { pos: 'up', wet: st.wet };
      return { pos: st.pos, wet: st.wet };
    },
    /** Part of the cup filled with water: none in the air, only a little when pushed straight down
     *  (the trapped air is squeezed a little), full when tilted (the air bubbles out). */
    waterIn: function (pos) { return pos === 'tilt' ? 1 : pos === 'down' ? 0.12 : 0; },
    airIn: function (pos) { return pos !== 'tilt'; },

    syringeSvg: syringeSvg,
    cupSvg: cupSvg,
    tankSvg: tankSvg,
    bubbleSvg: bubbleSvg,
    cupScene: cupScene,
    CUP_H: CUP_H
  };

  /* ---------- the lab ---------- */
  function airLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'syringe', v: V_REST, cup: model.cupStart(), wasSqueezed: false, sawDry: false, done: {} };
    KL.ui.addStyle('s4-air', '.air4-lab .wk-seg button{min-height:46px}.air4-pane[hidden]{display:none}.air4-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.air4-row .wk-btn{min-height:48px;font-size:1rem}.air4-row .wk-btn:disabled{opacity:.35;cursor:not-allowed}');
    var wrap = h('div.air4-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': 'view' });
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
    function btn(role, label, fn) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label));
    }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn thí nghiệm', en: 'Choose an experiment' }, [
      { value: 'syringe', label: { vi: 'Xi lanh bịt kín', en: 'Sealed syringe' } },
      { value: 'cup', label: { vi: 'Úp cốc xuống nước', en: 'Cup in water' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- SYRINGE ---------- */
    var synPane = h('div.air4-pane');
    var synSvg = S.create(400, 130, { alt: { vi: 'Xi lanh bịt kín đầu, bên trong có các hạt không khí', en: 'A syringe with its tip sealed, with air particles inside' } });
    var synOut = h('div.wk-readout', { 'data-role': 'syringe-out' });
    var synMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var bPress = btn('press', { vi: 'Nén vào', en: 'Push in' }, function () { st.v = model.press(st.v); if (st.v < V_REST) st.wasSqueezed = true; drawSyringe('press'); });
    var bPull = btn('pull', { vi: 'Kéo ra', en: 'Pull out' }, function () { st.v = model.pull(st.v); drawSyringe('pull'); });
    var bLet = btn('release', { vi: 'Thả tay', en: 'Let go' }, function () {
      var before = st.v; st.v = model.release(st.v); drawSyringe('release', before);
    });
    synPane.appendChild(synSvg);
    synPane.appendChild(h('div.air4-row', null, [bPress, bLet, bPull]));
    synPane.appendChild(synOut); synPane.appendChild(synMsg);

    function drawSyringe(action, before) {
      S.clear(synSvg);
      var gg = g(syringeSvg(st.v)); gg.setAttribute('transform', 'translate(0 65)'); synSvg.appendChild(gg);
      bPress.disabled = st.v <= V_MIN; bPull.disabled = st.v >= V_MAX; bLet.disabled = st.v === V_REST;
      var state = model.state(st.v);
      KL.ui.clear(synOut);
      synOut.appendChild(bi({ vi: 'Không khí: ' + st.v + ' ml', en: 'Air: ' + st.v + ' ml' }, 'span', 'wk-value'));
      synOut.appendChild(bi({ vi: 'Số hạt khí: ' + model.particleCount, en: 'Air particles: ' + model.particleCount }, 'span', 'wk-value'));
      synOut.appendChild(bi(state === 'squeezed' ? { vi: 'Bị nén lại', en: 'Squeezed' } : state === 'stretched' ? { vi: 'Giãn ra', en: 'Spread out' } : { vi: 'Bình thường', en: 'Normal' }, 'span', 'wk-value'));
      var msg;
      if (action === 'release' && before < V_REST) msg = { vi: 'Con vừa thả tay. Không khí bị nén giãn ra, đẩy pít-tông lùi về 10 ml.', en: 'You let go. The squeezed air spreads out and pushes the piston back to 10 ml.' };
      else if (action === 'release' && before > V_REST) msg = { vi: 'Con vừa thả tay. Không khí bên ngoài đẩy pít-tông về lại 10 ml.', en: 'You let go. The air outside pushes the piston back to 10 ml.' };
      else if (st.v <= V_MIN) msg = { vi: 'Ấn hết sức rồi mà vẫn còn đủ 12 hạt. Các hạt chỉ sát lại gần nhau thôi.', en: 'Pushed as far as it goes, and there are still 12 particles. They are just closer together.' };
      else if (state === 'squeezed') msg = { vi: 'Không khí bị nén lại. Con đếm thử xem có mất hạt nào không?', en: 'The air is squeezed. Count the particles: did any go missing?' };
      else if (state === 'stretched') msg = { vi: 'Khoang xi lanh rộng hơn, các hạt khí thưa dần nhưng đếm vẫn đủ 12 hạt.', en: 'The chamber gets wider and the particles thin out, yet all 12 are still there.' };
      else msg = { vi: 'Đầu xi lanh đã bịt kín, không khí không ra vào được. Con bấm “Nén vào” xem sao.', en: 'The tip is sealed, so no air can get in or out. Press “Push in” and watch.' };
      KL.ui.clear(synMsg).appendChild(bi(msg));
      if (st.v <= V_MIN && !st.done['squeeze']) { st.done['squeeze'] = true; ctx.done('squeeze'); }
      if (action === 'release' && before < V_REST && !st.done['spring-back']) { st.done['spring-back'] = true; ctx.done('spring-back'); }
    }

    /* ---------- CUP ---------- */
    var cupPane = h('div.air4-pane');
    var cupSvgEl = S.create(400, 280, { alt: { vi: 'Một cái cốc có giấy khô ở đáy và một chậu nước', en: 'A cup with dry paper at the bottom and a tank of water' } });
    var cupOut = h('div.wk-readout', { 'data-role': 'cup-out' });
    var cupMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cup-msg' });
    var bDown = btn('down', { vi: 'Úp thẳng xuống', en: 'Push straight down' }, function () { cupDo('down'); });
    var bTilt = btn('tilt', { vi: 'Nghiêng cốc', en: 'Tilt the cup' }, function () { cupDo('tilt'); });
    var bLift = btn('lift', { vi: 'Nhấc cốc lên', en: 'Lift the cup' }, function () { cupDo('lift'); });
    var bReset = btn('reset', { vi: 'Thay giấy khô', en: 'New dry paper' }, function () { cupDo('reset'); });
    cupPane.appendChild(cupSvgEl);
    cupPane.appendChild(h('div.air4-row', null, [bDown, bTilt, bLift, bReset]));
    cupPane.appendChild(cupOut); cupPane.appendChild(cupMsg);

    function cupDo(action) {
      var was = st.cup.pos;
      st.cup = model.cupStep(st.cup, action);
      if (action === 'down' && st.cup.pos === 'down' && !st.cup.wet) st.sawDry = true;
      drawCup(action, was);
    }
    function drawCup(action, was) {
      var c = st.cup;
      S.clear(cupSvgEl);
      cupSvgEl.appendChild(g(cupScene(c.pos, c.wet, c.pos === 'up')));
      bDown.disabled = c.pos !== 'up' || c.wet; bTilt.disabled = c.pos !== 'down'; bLift.disabled = c.pos === 'up'; bReset.disabled = !c.wet;
      KL.ui.clear(cupOut);
      cupOut.appendChild(bi(c.wet ? { vi: 'Giấy: ướt', en: 'Paper: wet' } : { vi: 'Giấy: khô', en: 'Paper: dry' }, 'span', 'wk-value'));
      if (c.pos !== 'up') cupOut.appendChild(bi(model.airIn(c.pos) ? { vi: 'Trong cốc: không khí', en: 'In the cup: air' } : { vi: 'Trong cốc: nước', en: 'In the cup: water' }, 'span', 'wk-value'));
      var msg;
      if (c.pos === 'up' && !c.wet && was === 'down') msg = { vi: 'Con sờ thử đi, giấy vẫn khô! Không khí trong cốc đã giữ nước lại bên ngoài.', en: 'Feel it: the paper is still dry! The air in the cup kept the water out.' };
      else if (c.pos === 'up' && c.wet) msg = { vi: 'Giấy ướt rồi. Lúc nghiêng cốc, không khí thoát ra nên nước tràn vào. Bấm “Thay giấy khô” để làm lại.', en: 'The paper is wet. When you tilted the cup, the air escaped and water came in. Press “New dry paper” to try again.' };
      else if (c.pos === 'up') msg = { vi: 'Cốc này trông rỗng. Con úp thẳng cốc xuống nước thử xem, giấy có ướt không?', en: 'This cup looks empty. Push it straight down into the water. Will the paper get wet?' };
      else if (c.pos === 'down') msg = { vi: 'Nước chỉ vào được một chút ở miệng cốc. Phần còn lại đầy không khí, chiếm hết chỗ nên nước không vào thêm được.', en: 'Water only gets a little way into the cup. The rest is air: it takes up the space, so the water cannot get in.' };
      else msg = { vi: 'Nghiêng cốc thì bọt khí thoát ra và nổi lên. Nước tràn vào chỗ không khí vừa đi ra.', en: 'Tilt the cup and bubbles of air escape and rise. Water flows into the space the air left.' };
      KL.ui.clear(cupMsg).appendChild(bi(msg));
      if (action === 'lift' && was === 'down' && !c.wet && !st.done['dry-paper']) { st.done['dry-paper'] = true; ctx.done('dry-paper'); }
      if (action === 'tilt' && c.pos === 'tilt' && !st.done['bubbles']) { st.done['bubbles'] = true; ctx.done('bubbles'); }
    }

    wrap.appendChild(synPane); wrap.appendChild(cupPane);
    function show() {
      synPane.hidden = st.view !== 'syringe'; cupPane.hidden = st.view !== 'cup';
      if (st.view === 'syringe') drawSyringe(); else drawCup();
    }
    show();
    return { destroy: function () {} };
  }
  airLab.model = model;

  KL.registerWidget('s4-air/air-lab', airLab);
})(typeof window !== 'undefined' ? window : globalThis);
