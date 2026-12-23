/* [Qoder-dot9] s3-states widgets: "s3-states/water-changer" — heat and cool one glass of water.
 *
 * The child moves the temperature with "Lạnh hơn" / "Nóng hơn", puts a lid on the pot and pours the water
 * into another bowl. Twenty-four particles are drawn in every state so the shape story is visible, not told.
 * Cards use a 400-wide frame and Vietnamese labels of size 22 or bigger (AGENTS.md, DOT9 item 1).
 * Nothing ticks by itself: ctx.done is called only inside a click handler.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s3-states/water-changer'].model
 *   stateAt(t) -> 'solid' | 'mixed' | 'liquid' | 'boiling'
 *   name(state) / keepsShape(state) / takesVesselShape(state) / spreadsEverywhere(state)
 *   make() -> a fresh world; cool(w) / heat(w) / lid(w) / pour(w, vessel) -> a new world
 *   history(w) -> the states the child has actually watched
 *   tasksDone(w) -> ids of explore tasks the child really completed
 *   particles(state, vessel) -> exactly 24 points; scene(w) -> SVG markup for the 400-wide card
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#be123c', GREEN = '#15803d', AMBER = '#b45309';
  var ICE = '#cfe9f7', ICEL = '#5b9ec4', WATER = '#7dd3fc', WATERL = '#0369a1', STEAM = '#cbd5e1';
  var H = 280, TOP = 58, BOTTOM = 208, NAMEY = 246;
  var MIN_T = -15, MAX_T = 100, STEP_T = 25; /* nồi hở: nước sôi giữ ở 100 °C, không nóng hơn */

  var STATE_NAME = {
    solid: { vi: 'Rắn (nước đá)', en: 'Solid (ice)' },
    mixed: { vi: 'Đá tan dần', en: 'Melting: ice + water' },
    liquid: { vi: 'Lỏng (nước)', en: 'Liquid (water)' },
    boiling: { vi: 'Sôi + hơi nước', en: 'Boiling + water vapour' }
  };
  var KEEPS = { solid: true, mixed: true, liquid: false, boiling: false };
  var VESSEL = {
    cup: { name: { vi: 'cốc', en: 'glass' }, x: 168, w: 124, top: 118 },
    bowl: { name: { vi: 'bát', en: 'bowl' }, x: 122, w: 216, top: 152 },
    plate: { name: { vi: 'đĩa', en: 'plate' }, x: 96, w: 268, top: 180 }
  };
  var VESSEL_ORDER = ['cup', 'bowl', 'plate'];

  function q(vi, en) { return { vi: vi, en: en }; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function stateAt(t) {
    if (t < 0) return 'solid';
    if (t === 0) return 'mixed';
    if (t < 100) return 'liquid';
    return 'boiling';
  }
  function isHot(t) { return t >= 100; }
  function lbl(x, y, vi, en, color, anchor) {
    return S.t(x, y, vi, en, { size: 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' });
  }

  /* ---------- the world: temperature, lid, vessel, and what the child has watched ---------- */
  function make() { return { t: 25, lid: false, vessel: 'cup', seen: {}, melted: false, boiled: false, lidOnSteam: false, pours: 0 }; }
  function watch(w) {
    var st = stateAt(w.t);
    if (!w.seen) w.seen = {};
    w.seen[st] = (w.seen[st] || 0) + 1;
    if (st === 'liquid' && w.seen.solid) w.melted = true;
    if (st === 'boiling' && (w.seen.liquid || w.seen.mixed)) w.boiled = true;
    if (w.lid && st === 'boiling') w.lidOnSteam = true;
    return w;
  }
  function cool(w) { var n = copy(w); n.t = clamp(n.t - STEP_T, MIN_T, MAX_T); return watch(n); }
  function heat(w) { var n = copy(w); n.t = clamp(n.t + STEP_T, MIN_T, MAX_T); return watch(n); }
  function lid(w) { var n = copy(w); n.lid = !n.lid; return watch(n); }
  function pour(w, vessel) {
    var n = copy(w);
    if (!VESSEL[vessel]) return n;
    if (n.vessel !== vessel) {
      n.vessel = vessel;
      if (stateAt(n.t) === 'liquid') n.pours++;
    }
    return watch(n);
  }
  function copy(w) {
    var seen = {}, k;
    for (k in w.seen) if (Object.prototype.hasOwnProperty.call(w.seen, k)) seen[k] = w.seen[k];
    return { t: w.t, lid: w.lid, vessel: w.vessel, seen: seen, melted: w.melted, boiled: w.boiled,
      lidOnSteam: w.lidOnSteam, pours: w.pours };
  }

  var model = {
    MIN_T: MIN_T, MAX_T: MAX_T, STEP_T: STEP_T, VESSELS: VESSEL_ORDER,
    stateAt: stateAt,
    name: function (st) { return STATE_NAME[st] || STATE_NAME.liquid; },
    keepsShape: function (st) { return !!KEEPS[st]; },
    takesVesselShape: function (st) { return st === 'liquid' || st === 'boiling'; },
    spreadsEverywhere: function (st) { return st === 'boiling'; },
    make: function () { return watch(make()); },
    cool: cool, heat: heat, lid: lid, pour: pour,
    history: function (w) {
      var out = [];
      ['solid', 'mixed', 'liquid', 'boiling'].forEach(function (k) { if (w.seen && w.seen[k]) out.push(k); });
      return { seen: out, current: stateAt(w.t) };
    },
    tasksDone: function (w) {
      w = w || {};
      var out = [];
      if (w.seen && w.seen.solid) out.push('ice');
      if (w.melted) out.push('melt');
      if (w.boiled) out.push('boil');
      if (w.lidOnSteam) out.push('lid');
      if ((w.pours || 0) >= 2) out.push('shape');
      return out;
    },
    /* ---------- the 24 particles of each state ---------- */
    particles: function (st, vessel, covered) {
      var v = VESSEL[vessel] || VESSEL.cup, pts = [], i, col, row;
      var left = v.x + 12, span = v.w - 24, base = BOTTOM - 14;
      if (st === 'solid') {
        for (row = 0; row < 4; row++) for (col = 0; col < 6; col++)
          pts.push({ x: Math.round(left + 8 + col * (span - 16) / 5), y: Math.round(base - 76 + row * 24), r: 6, fix: true });
      } else if (st === 'mixed') {
        for (row = 0; row < 2; row++) for (col = 0; col < 6; col++)
          pts.push({ x: Math.round(left + 8 + col * (span - 16) / 5), y: Math.round(base - 74 + row * 22), r: 6, fix: true });
        for (i = 0; i < 12; i++)
          pts.push({ x: Math.round(left + 6 + (i % 6) * (span - 12) / 5), y: base - 22 + (i % 2) * 12, r: 6, fix: false });
      } else if (st === 'liquid') {
        for (i = 0; i < 24; i++)
          pts.push({ x: Math.round(left + 6 + (i % 6) * (span - 12) / 5), y: base - 44 + Math.floor(i / 6) * 13 + (i % 2) * 5, r: 6, fix: false });
      } else {
        for (i = 0; i < (covered ? 24 : 15); i++)
          pts.push({ x: Math.round(left + 6 + (i % 5) * (span - 12) / 4), y: base - 26 + Math.floor(i / 5) * 11, r: 6, fix: false });
        if (!covered) {
          for (i = 0; i < 9; i++)
            pts.push({ x: Math.round(v.x + v.w / 2 - 96 + i * 24 + (i % 3) * 5), y: TOP + 42 - (i % 3) * 14, r: 5, fix: false, up: true });
        }
      }
      return pts;
    },
    scene: function (w) { return scene(w); }
  };

  /* ---------- drawing ---------- */
  function thermometer(t) {
    var top = TOP + 32, bottom = BOTTOM - 24, span = bottom - top;   /* chừa chỗ cho nhãn 100 °C dưới dòng tiêu đề */
    var y = Math.round(bottom - (clamp(t, MIN_T, MAX_T) - MIN_T) / (MAX_T - MIN_T) * span);
    var freeze = Math.round(bottom - (0 - MIN_T) / (MAX_T - MIN_T) * span);
    var boil = Math.round(bottom - (100 - MIN_T) / (MAX_T - MIN_T) * span);
    return '<rect x="20" y="' + top + '" width="22" height="' + (bottom - top) + '" rx="11" fill="#ffffff" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect x="24" y="' + y + '" width="14" height="' + (bottom - y) + '" rx="7" fill="' + (t >= 60 ? RED : BLUE) + '"/>' +
      '<circle cx="31" cy="' + (bottom + 4) + '" r="13" fill="' + (t >= 60 ? RED : BLUE) + '" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<line x1="46" y1="' + freeze + '" x2="58" y2="' + freeze + '" stroke="' + ICEL + '" stroke-width="3"/>' +
      '<line x1="46" y1="' + boil + '" x2="58" y2="' + boil + '" stroke="' + RED + '" stroke-width="3"/>' +
      lbl(58, freeze - 6, '0 °C', '0 °C', ICEL, 'start') +
      lbl(58, boil - 6, '100 °C', '100 °C', RED, 'start');
  }
  function vesselShape(v, key) {
    var x = v.x, w = v.w, top = key === 'plate' ? v.top - 6 : v.top;
    return '<path d="M' + x + ',' + top + ' L' + (x + w) + ',' + top + ' L' + (x + w - 12) + ',' + (BOTTOM + 6) +
      ' Q' + (x + w - 14) + ',' + (BOTTOM + 16) + ' ' + (x + w - 26) + ',' + (BOTTOM + 16) + ' L' + (x + 26) + ',' + (BOTTOM + 16) +
      ' Q' + (x + 14) + ',' + (BOTTOM + 16) + ' ' + (x + 12) + ',' + (BOTTOM + 6) + ' Z" fill="#ffffff" fill-opacity="0.55" stroke="' + MUTED + '" stroke-width="4"/>';
  }
  function waterBody(st, v) {
    if (st === 'solid') {
      return '<rect x="' + (v.x + 10) + '" y="' + (BOTTOM - 100) + '" width="' + (v.w - 20) + '" height="' + 106 + '" rx="12" fill="' + ICE + '" stroke="' + ICEL + '" stroke-width="4"/>';
    }
    var surface = st === 'mixed' ? BOTTOM - 86 : (v.top + 16);
    return '<path d="M' + (v.x + 12) + ',' + surface + ' L' + (v.x + v.w - 12) + ',' + surface + ' L' + (v.x + v.w - 24) + ',' + (BOTTOM + 6) +
      ' Q' + (v.x + v.w - 26) + ',' + (BOTTOM + 14) + ' ' + (v.x + v.w - 34) + ',' + (BOTTOM + 14) + ' L' + (v.x + 34) + ',' + (BOTTOM + 14) +
      ' Q' + (v.x + 26) + ',' + (BOTTOM + 14) + ' ' + (v.x + 24) + ',' + (BOTTOM + 6) + ' Z" fill="' + WATER + '" fill-opacity="0.8"/>' +
      '<path d="M' + (v.x + 12) + ',' + surface + ' q' + (v.w / 6) + ',-8 ' + (v.w / 3) + ',0 t' + (v.w / 3) + ',0 t' + (v.w / 3) + ',0" fill="none" stroke="' + WATERL + '" stroke-width="3"/>';
  }
  function particleDots(st, v) {
    return model.particles(st, v.key, v.lid).map(function (p) {
      return '<circle class="pt" cx="' + p.x + '" cy="' + p.y + '" r="' + p.r + '" fill="' + (p.fix ? '#ffffff' : WATERL) + '" stroke="' + (p.fix ? ICEL : 'none') + '" stroke-width="' + (p.fix ? 3 : 0) + '"/>';
    }).join('');
  }
  function lattice(st, v) {
    if (st !== 'solid' && st !== 'mixed') return '';
    var pts = model.particles(st, v.key).filter(function (p) { return p.fix; });
    var s = '';
    for (var i = 0; i < pts.length; i++) {
      for (var k = i + 1; k < pts.length; k++) {
        var dx = Math.abs(pts[i].x - pts[k].x), dy = Math.abs(pts[i].y - pts[k].y);
        if ((dx < 34 && dy === 0) || (dy < 30 && dx === 0)) {
          s += '<line class="bond" x1="' + pts[i].x + '" y1="' + pts[i].y + '" x2="' + pts[k].x + '" y2="' + pts[k].y + '" stroke="' + ICEL + '" stroke-width="3"/>';
        }
      }
    }
    return s;
  }
  function steam(v, on) {
    if (!on) return '';
    var s = '', cx = v.x + v.w / 2;
    /* hơi nước mắt không thấy: vòng nét đứt, không vẽ làn sóng */
    for (var i = 0; i < 6; i++) {
      s += '<ellipse class="vapour" cx="' + (cx - 60 + i * 24) + '" cy="' + (v.top - 6) + '" rx="5" ry="5" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 3"/>';
    }
    return s;
  }
  function lidDraw(v, on, st) {
    if (!on) return '';
    var cx = v.x + v.w / 2, y = v.top - 4;
    var s = '<path d="M' + (cx - v.w / 2 + 6) + ',' + y + ' a' + (v.w / 2 - 6) + ',26 0 0 1 ' + (v.w - 12) + ',0 Z" fill="' + STEAM + '" stroke="' + MUTED + '" stroke-width="4"/>' +
      '<rect x="' + (cx - 16) + '" y="' + (y - 40) + '" width="32" height="16" rx="8" fill="' + MUTED + '"/>';
    if (st === 'boiling') {
      for (var i = 0; i < 6; i++) {
        var x = Math.round(cx - 66 + i * 26);
        s += '<path class="drop" d="M' + x + ',' + (y + 4) + ' q-6,10 0,13 q6,-3 0,-13 Z" fill="' + WATERL + '"/>';
      }
    }
    return s;
  }
  function scene(w) {
    var st = stateAt(w.t), key = VESSEL[w.vessel] ? w.vessel : 'cup', v = VESSEL[key];
    v = { key: key, x: v.x, w: v.w, top: v.top, name: v.name, lid: !!w.lid };
    var s = thermometer(w.t) + vesselShape(v, key) + waterBody(st, v) + lattice(st, v) + particleDots(st, v) +
      steam(v, st === 'boiling' && !v.lid) + lidDraw(v, w.lid, st);
    s += lbl(200, 34, model.name(st).vi + ' · ' + w.t + ' °C', model.name(st).en + ' · ' + w.t + ' °C', st === 'solid' || st === 'mixed' ? ICEL : (st === 'boiling' ? RED : BLUE));
    if (st === 'solid') s += lbl(v.x + v.w / 2, NAMEY, 'Giữ hình của mình', 'Keeps its own shape', ICEL);
    else if (st === 'mixed') s += lbl(v.x + v.w / 2, NAMEY, 'Đá nổi, nước chảy xuống', 'Ice floats, water runs down', BLUE);
    else if (st === 'liquid') s += lbl(v.x + v.w / 2, NAMEY, 'Loang theo hình ' + v.name.vi, 'Takes the shape of the ' + v.name.en, BLUE);
    else s += lbl(v.x + v.w / 2, NAMEY, 'Hơi bay khắp nơi', 'Vapour spreads everywhere', RED);
    return S.card(s, H);
  }

  /* ---------- the widget ---------- */
  function waterChanger(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var world = model.make();
    var fired = {};
    var art = h('div', { 'aria-hidden': 'true', 'data-role': 'scene' });
    var readout = h('p.wk-readout', { 'data-role': 'readout' });
    var msg = h('p.wk-msg', { 'data-role': 'msg' });
    var vesselBtns = [];
    KL.ui.addStyle('s3-states', '.s3-wch .wk-btn,.s3-wch .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .8rem}' +
      '.s3-wch svg{display:block;width:100%;max-width:400px;margin:auto}' +
      '.s3-wch .wk-seg{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0 .5rem}');
    var lab = h('div.s3-wch');
    host.appendChild(lab);

    function emit() {
      model.tasksDone(world).forEach(function (id) {
        if (!fired[id]) { fired[id] = true; ctx.done(id); }
      });
    }
    function act(fn) { world = fn(world); emit(); draw(); }
    var coolBtn = h('button.wk-btn', { type: 'button', 'data-role': 'cool', onclick: function () { act(model.cool); } }, bi({ vi: 'Lạnh hơn', en: 'Cooler' }));
    var hotBtn = h('button.wk-btn', { type: 'button', 'data-role': 'heat', onclick: function () { act(model.heat); } }, bi({ vi: 'Nóng hơn', en: 'Hotter' }));
    var lidBtn = h('button.wk-btn', { type: 'button', 'data-role': 'lid', onclick: function () { act(model.lid); } }, bi({ vi: 'Đậy vung', en: 'Put the lid on' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { act(function () { return model.make(); }); } }, bi({ vi: 'Làm lại', en: 'Start again' }));
    var vesselSeg = h('div.wk-seg', { role: 'group', 'data-role': 'vessel' });
    VESSEL_ORDER.forEach(function (key) {
      var b = h('button', { type: 'button', 'data-value': key, onclick: function () { act(function (w) { return model.pour(w, key); }); } }, bi(vesselLabel(key)));
      vesselBtns.push({ key: key, btn: b });
      vesselSeg.appendChild(b);
    });
    function vesselLabel(key) {
      var names = { cup: { vi: 'Đổ ra cốc', en: 'Pour into the glass' }, bowl: { vi: 'Đổ ra bát', en: 'Pour into the bowl' }, plate: { vi: 'Đổ ra đĩa', en: 'Pour onto the plate' } };
      return names[key];
    }

    lab.append(
      h('div.wk-controls', null, [coolBtn, hotBtn]),
      h('div.wk-controls', null, [lidBtn, resetBtn]),
      h('p.wk-label', null, bi({ vi: 'Nước đang ở trong', en: 'The water sits in' })), vesselSeg,
      art, readout, msg);

    function draw() {
      var st = model.stateAt(world.t);
      art.innerHTML = model.scene(world);
      KL.ui.clear(readout).appendChild(bi({
        vi: world.t + ' °C · ' + model.name(st).vi + '. ' + shapeLine(st, world),
        en: world.t + ' °C · ' + model.name(st).en + '. ' + shapeLineEn(st, world)
      }, 'span', 'wk-value'));
      lidBtn.setAttribute('aria-pressed', world.lid ? 'true' : 'false');
      vesselBtns.forEach(function (e) { e.btn.setAttribute('aria-pressed', e.key === world.vessel ? 'true' : 'false'); });
      KL.ui.clear(msg).appendChild(bi(nextHint(st, world)));
    }
    function shapeLine(st, w) {
      if (st === 'solid') return 'Khối đá vẫn giữ hình của nó.';
      if (st === 'mixed') return 'Đá còn nổi, nước đã chảy xuống đáy.';
      if (st === 'liquid') return 'Nước loang ra theo hình cái ' + VESSEL[w.vessel].name.vi + '.';
      return 'Nước sôi bốc hơi, hơi bay lên khắp nơi.';
    }
    function shapeLineEn(st, w) {
      if (st === 'solid') return 'The ice keeps its own shape.';
      if (st === 'mixed') return 'Ice still floats while water runs to the bottom.';
      if (st === 'liquid') return 'The water takes the shape of the ' + VESSEL[w.vessel].name.en + '.';
      return 'Boiling water makes vapour that spreads everywhere.';
    }
    function nextHint(st, w) {
      var done = model.tasksDone(w);
      if (!w.seen.solid) return { vi: 'Bấm “Lạnh hơn” cho tới khi nước đóng đá.', en: 'Press “Cooler” until the water turns to ice.' };
      if (!w.melted) return { vi: 'Bấm “Nóng hơn” để thấy đá tan thành nước.', en: 'Press “Hotter” to watch the ice melt into water.' };
      if (!w.boiled) return { vi: 'Bấm “Nóng hơn” tới 100 °C để nước sôi.', en: 'Press “Hotter” up to 100 °C so the water boils.' };
      if (!w.lidOnSteam) return { vi: 'Bấm “Đậy vung” khi nước đang sôi.', en: 'Press “Put the lid on” while the water boils.' };
      if (w.pours < 2) return { vi: 'Đổ nước ra hai đồ vật khác nhau và xem hình nó đổi.', en: 'Pour the water into two other things and watch its shape change.' };
      return { vi: 'Năm việc đều xong. Đá giữ hình, nước lỏng theo vật chứa, hơi bay đi.', en: 'All five tasks are done. Ice keeps its shape, liquid water follows its container, vapour drifts away.' };
    }

    draw();
  }

  waterChanger.model = model;
  KL.registerWidget('s3-states/water-changer', waterChanger);
})(typeof window !== 'undefined' ? window : globalThis);
