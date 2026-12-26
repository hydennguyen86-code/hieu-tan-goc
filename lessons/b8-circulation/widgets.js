/* [Opus] b8-circulation widgets.
 * "b8-circulation/red-cell-trip": four guess-first games about one red blood cell, one for each task:
 *   lungs = does its colour change here, organs = which kind of vessel, lap = which stop comes next, guess = does the valve open or shut.
 * Vessel colours are the usual diagram code (red = rich in O2, blue-violet = poor in O2); real blood is always red. In the games the
 * vessels stay grey: whether the pulmonary artery is rich or poor in O2 is a question of the Why step.
 * Heart seen FROM THE FRONT: the left of the picture is the person's RIGHT side (right atrium, right ventricle).
 * Pure model: KL.widgets['b8-circulation/red-cell-trip'].model (no DOM, unit-tested). model.draw = SVG string kit shared with lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* diagram colours: red = blood rich in O2, blue-violet = blood poor in O2 (a drawing code: real blood is always red) */
  var RICH = '#dc2626', POOR = '#4f46e5', MIX = '#9333ea', RICH_SOFT = '#fee2e2', POOR_SOFT = '#e0e7ff';
  var CELL_RICH = '#ef4444', CELL_POOR = '#7f1d1d', GREY = '#94a3b8';      // a real red blood cell: bright red with O2, dark red without
  var INK = '#1e293b', MUTED = '#64748b', HEART = '#fecdd3', HEART_EDGE = '#be123c';

  /* The loop, in the order the blood flows. o2 = is the blood rich in oxygen when it LEAVES this stage. */
  var STAGES = [
    { id: 'rv', kind: 'chamber', side: 'right', circuit: 'pulmonary', o2: false, name: { vi: 'tâm thất phải', en: 'right ventricle' },
      say: { vi: 'Tâm thất phải co lại, đẩy máu ra động mạch phổi. Van tim đóng lại, nên máu không chảy ngược lên tâm nhĩ.',
        en: 'The right ventricle squeezes and pushes blood out into the pulmonary artery. A valve shuts, so blood cannot flow back into the atrium.' } },
    { id: 'pulmonary-artery', kind: 'artery', dir: 'away', circuit: 'pulmonary', o2: false, name: { vi: 'động mạch phổi', en: 'pulmonary artery' },
      say: { vi: 'Động mạch phổi đưa máu đi khỏi tim, lên phổi. Hồng cầu vẫn đỏ sẫm như ở chặng trước.',
        en: 'The pulmonary artery carries blood away from the heart to the lungs. The red cell is still dark red, as at the stage before.' } },
    { id: 'lungs', kind: 'capillary', circuit: 'pulmonary', o2: true, gain: 'O2', lose: 'CO2', name: { vi: 'mao mạch phổi', en: 'lung capillaries' },
      say: { vi: 'Ở mao mạch phổi, hồng cầu nhận O₂ từ không khí trong phổi và thải CO₂ ra. Hồng cầu chuyển sang đỏ tươi.',
        en: 'In the lung capillaries the red cell takes O₂ from the air in the lungs and gives off CO₂. It turns bright red.' } },
    { id: 'pulmonary-vein', kind: 'vein', dir: 'toward', circuit: 'pulmonary', o2: true, name: { vi: 'tĩnh mạch phổi', en: 'pulmonary veins' },
      say: { vi: 'Tĩnh mạch phổi đưa máu từ phổi về tim. Hồng cầu vẫn đỏ tươi như ở chặng trước.',
        en: 'The pulmonary veins carry blood from the lungs back to the heart. The red cell is still bright red, as at the stage before.' } },
    { id: 'la', kind: 'chamber', side: 'left', circuit: 'pulmonary', o2: true, name: { vi: 'tâm nhĩ trái', en: 'left atrium' },
      say: { vi: 'Máu giàu O₂ về tâm nhĩ trái. Vòng tuần hoàn nhỏ kết thúc ở đây.',
        en: 'O₂-rich blood arrives in the left atrium. The pulmonary circulation ends here.' } },
    { id: 'lv', kind: 'chamber', side: 'left', circuit: 'systemic', o2: true, name: { vi: 'tâm thất trái', en: 'left ventricle' },
      say: { vi: 'Tâm thất trái co, đẩy máu ra động mạch chủ. Vòng tuần hoàn lớn bắt đầu ở đây.',
        en: 'The left ventricle squeezes and pushes blood into the aorta. The systemic circulation starts here.' } },
    { id: 'aorta', kind: 'artery', dir: 'away', circuit: 'systemic', o2: true, name: { vi: 'động mạch chủ', en: 'aorta' },
      say: { vi: 'Động mạch chủ là động mạch lớn nhất, đưa máu giàu O₂ đi khỏi tim tới khắp cơ thể.',
        en: 'The aorta is the biggest artery. It carries O₂-rich blood away from the heart to the whole body.' } },
    { id: 'organs', kind: 'capillary', circuit: 'systemic', o2: false, gain: 'CO2', lose: 'O2', name: { vi: 'mao mạch ở các cơ quan', en: 'capillaries in the organs' },
      say: { vi: 'Ở mao mạch các cơ quan, hồng cầu nhường O₂ cho tế bào và nhận CO₂. Hồng cầu chuyển sang đỏ sẫm.',
        en: 'In the capillaries of the organs the red cell gives O₂ to the body cells and picks up CO₂. It turns dark red.' } },
    { id: 'vena-cava', kind: 'vein', dir: 'toward', circuit: 'systemic', o2: false, name: { vi: 'tĩnh mạch chủ', en: 'vena cava' },
      say: { vi: 'Tĩnh mạch chủ đưa máu nghèo O₂ từ các cơ quan về tim.',
        en: 'The vena cava carries O₂-poor blood from the organs back to the heart.' } },
    { id: 'ra', kind: 'chamber', side: 'right', circuit: 'systemic', o2: false, name: { vi: 'tâm nhĩ phải', en: 'right atrium' },
      say: { vi: 'Máu về tâm nhĩ phải. Vòng tuần hoàn lớn kết thúc. Sau đó máu xuống tâm thất phải để lên phổi lần nữa.',
        en: 'Blood arrives in the right atrium. The systemic circulation ends. Next it goes down to the right ventricle and on to the lungs again.' } }
  ];
  var BY = {};
  STAGES.forEach(function (s, i) { s.index = i; BY[s.id] = s; });

  /* ---------------- geometry of the circuit diagram (viewBox 400 x 444; circuitH() gives the height with names and key) ----
   * Heart in the middle, lungs on top, organs below. Front view: picture-left = the person's right.
   * Vessels carry a number (1-4); their names stand below the drawing, so no word lies on a vessel. */
  var G = {
    W: 400, H: 444,
    lung: { x: 76, y: 8, w: 248, h: 84, cy: 74 },     // cy = the capillary line
    body: { x: 52, y: 346, w: 296, h: 84, cy: 368 },
    heart: { x: 44, y: 124, w: 312, h: 210 },
    ra: { x: 52, y: 132, w: 128, h: 88 }, la: { x: 220, y: 132, w: 128, h: 88 },
    rv: { x: 52, y: 222, w: 146, h: 104 }, lv: { x: 202, y: 222, w: 146, h: 104 },
    /* vessels: polylines in the direction of flow */
    pa: [[188, 222], [188, 112], [22, 112], [22, 74], [76, 74]],
    pv: [[324, 74], [378, 74], [378, 200], [348, 200]],
    ao: [[348, 300], [378, 300], [378, 368], [348, 368]],
    vc: [[52, 368], [22, 368], [22, 200], [52, 200]]
  };
  /* the four numbered vessels, in the order the blood meets them; x, y = the number badge */
  var VESSELS = [
    { id: 'pulmonary-artery', n: 1, loop: 'pulmonary', x: 22, y: 93 }, { id: 'pulmonary-vein', n: 2, loop: 'pulmonary', x: 378, y: 102 },
    { id: 'aorta', n: 3, loop: 'systemic', x: 378, y: 332 }, { id: 'vena-cava', n: 4, loop: 'systemic', x: 22, y: 292 }
  ];
  /* the path a red cell follows; points with a stage id are where it stops (never on a word) */
  var ROUTE = [
    [110, 300, 'rv'], [188, 300], [188, 222], [188, 112], [104, 112, 'pulmonary-artery'], [22, 112], [22, 74], [76, 74],
    [200, 74, 'lungs'], [324, 74], [378, 74], [378, 142, 'pulmonary-vein'], [378, 200], [348, 200], [320, 200, 'la'], [284, 200], [284, 224],
    [275, 300, 'lv'], [348, 300], [378, 300], [378, 368], [363, 368, 'aorta'], [348, 368], [200, 368, 'organs'],
    [52, 368], [22, 368], [22, 250, 'vena-cava'], [22, 200], [52, 200], [80, 200, 'ra'], [116, 200], [116, 224]
  ];

  function r2(x) { return Math.round(x * 100) / 100; }
  function idx(id) { var s = BY[id]; return s ? s.index : -1; }

  var model = {
    STAGES: STAGES, GEOM: G, ROUTE: ROUTE, VESSELS: VESSELS,
    COLORS: { rich: RICH, poor: POOR, mix: MIX, richSoft: RICH_SOFT, poorSoft: POOR_SOFT, cellRich: CELL_RICH, cellPoor: CELL_POOR },
    /** The stages of one full lap, in the order the blood flows (starts at the right ventricle). */
    loop: function () { return STAGES.map(function (s) { return s.id; }); },
    stage: function (id) { return BY[id] || null; },
    name: function (id) { return BY[id] ? BY[id].name : null; },
    next: function (id) { var i = idx(id); return i < 0 ? null : STAGES[(i + 1) % STAGES.length].id; },
    /** true when the blood LEAVING this stage is rich in oxygen; null for an unknown stage. */
    oxygenated: function (id) { return BY[id] ? BY[id].o2 : null; },
    /** 'pulmonary' (vong tuan hoan nho: right ventricle ... left atrium) or 'systemic' (vong lon: left ventricle ... right atrium). */
    circuit: function (id) { return BY[id] ? BY[id].circuit : null; },
    kind: function (id) { return BY[id] ? BY[id].kind : null; },
    /** For vessels: 'away' (artery: from the heart) or 'toward' (vein: to the heart). Chambers and capillaries: null. */
    direction: function (id) { return BY[id] && BY[id].dir ? BY[id].dir : null; },
    /** For capillaries: what the blood takes in and gives off there. */
    exchange: function (id) { var s = BY[id]; return s && s.gain ? { gain: s.gain, lose: s.lose } : null; },
    /** Diagram colour of the blood leaving a stage. */
    colour: function (id) { return BY[id] ? (BY[id].o2 ? RICH : POOR) : null; },
    /** Real colour of the red cell after this stage. */
    cellColour: function (id) { return BY[id] ? (BY[id].o2 ? CELL_RICH : CELL_POOR) : null; },
    /** Number of separate passes through the heart in a list of stage ids (cyclic: a lap that ends where it starts). */
    heartVisits: function (ids, cyclic) {
      var n = 0, L = ids.length;
      for (var i = 0; i < L; i++) {
        var here = BY[ids[i]] && BY[ids[i]].kind === 'chamber';
        var before = i > 0 ? ids[i - 1] : (cyclic ? ids[L - 1] : null);
        var wasIn = before && BY[before] && BY[before].kind === 'chamber';
        if (here && !wasIn) n++;
      }
      return n;
    },
    /** Where the cell stops for a stage: { x, y } in the diagram. */
    pos: function (id) {
      for (var i = 0; i < ROUTE.length; i++) if (ROUTE[i][2] === id) return { x: ROUTE[i][0], y: ROUTE[i][1] };
      return null;
    },
    /** Points the cell passes from one stage to the next one (both stops included). */
    path: function (from, to) {
      var a = -1, b = -1, i, out = [];
      for (i = 0; i < ROUTE.length; i++) { if (ROUTE[i][2] === from) a = i; if (ROUTE[i][2] === to) b = i; }
      if (a < 0 || b < 0) return [];
      for (i = a; ; i = (i + 1) % ROUTE.length) { out.push({ x: ROUTE[i][0], y: ROUTE[i][1] }); if (i === b) break; }
      return out;
    },
    /** Length of a list of points (for a steady animation speed). */
    length: function (pts) {
      var s = 0;
      for (var i = 1; i < pts.length; i++) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      return r2(s);
    },
    /** Point at distance d along a list of points. */
    along: function (pts, d) {
      for (var i = 1; i < pts.length; i++) {
        var L = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        if (d <= L || i === pts.length - 1) {
          var t = L ? Math.max(0, Math.min(1, d / L)) : 1;
          return { x: r2(pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t), y: r2(pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t) };
        }
        d -= L;
      }
      return pts.length ? { x: pts[0].x, y: pts[0].y } : null;
    }
  };

  /* ================= SVG string kit (shared with lesson.js) ================= */
  var T = function (x, y, vi, en, o) { return KL.svg.t(x, y, vi, en, o); };
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: color || INK, anchor: anchor }); }
  function pts(list) { return list.map(function (p) { return p[0] + ',' + p[1]; }).join(' '); }
  /* small filled arrowhead at (x, y) pointing at deg (0 = right, 90 = down) */
  function chev(x, y, deg, color, s) {
    s = s || 1;
    return '<path d="M' + (9 * s) + ',0 L' + (-6 * s) + ',' + (-7 * s) + ' L' + (-6 * s) + ',' + (7 * s) + ' Z" fill="' + (color || INK) + '" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>';
  }
  /* straight arrow with an open head */
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color, w); }
  function vessel(list, color, stage, o2, w, extra) {
    return '<polyline class="vessel" data-stage="' + stage + '" data-o2="' + (o2 ? 'rich' : 'poor') + '" points="' + pts(list) + '" fill="none" stroke="' + color +
      '" stroke-width="' + (w || 10) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  /* capillary bed drawn as a zigzag from x1 to x2 at height y; colour goes from c1 through purple to c2 */
  function capillary(x1, x2, y, c1, c2, stage, mid) {
    var n = 12, p = [], i, s = '';
    for (i = 0; i <= n; i++) p.push([r2(x1 + (x2 - x1) * i / n), i === 0 || i === n ? y : y + (i % 2 ? -8 : 8)]);
    [[0, 4, c1], [4, 8, mid || MIX], [8, 12, c2]].forEach(function (seg) {
      s += '<polyline class="capillary" data-stage="' + stage + '" points="' + pts(p.slice(seg[0], seg[1] + 1)) + '" fill="none" stroke="' + seg[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    return s;
  }
  function halo(list) { return '<polyline points="' + pts(list) + '" fill="none" stroke="#facc15" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>'; }
  function haloRect(r, pad) { pad = pad || 5; return '<rect x="' + (r.x - pad) + '" y="' + (r.y - pad) + '" width="' + (r.w + 2 * pad) + '" height="' + (r.h + 2 * pad) + '" rx="16" fill="none" stroke="#facc15" stroke-width="8" opacity="0.85"/>'; }

  /** Height of the drawing: 444, plus 104 for the two vessel names of each loop and 50 for the colour key. */
  function circuitH(o) {
    o = o || {};
    var rows = o.names ? (o.pul == null || o.pul === 1 ? 1 : 0) + (o.sys == null || o.sys === 1 ? 1 : 0) : 0;
    return G.H + rows * 104 + (o.key ? 50 : 0) + (rows && !o.key ? 4 : 0);
  }
  /** The double circulation (viewBox 400 x circuitH(o)).
   *  o: { labels: true, names: false (vessel names below), key: false, pul: 1, sys: 1 (opacity of each loop), hi: stageId,
   *       gas: 'lungs'|'organs'|'both', known: { stageId: true } (guess mode: a stage not in it is grey) } */
  function circuit(o) {
    o = o || {};
    var lb = o.labels !== false, s = '', pul = o.pul == null ? 1 : o.pul, sys = o.sys == null ? 1 : o.sys;
    var L = G.lung, B = G.body;
    function seen(id) { return !o.known || !!o.known[id]; }
    function col(id) { return seen(id) ? (BY[id].o2 ? RICH : POOR) : GREY; }
    function word(id) { return seen(id) ? (BY[id].o2 ? RICH : POOR) : INK; }
    function bed(x1, x2, y, id) { var a = BY[id].o2 ? POOR : RICH, z = BY[id].o2 ? RICH : POOR; return seen(id) ? capillary(x1, x2, y, a, z, id) : capillary(x1, x2, y, GREY, GREY, id, GREY); }
    function vess(list, id) { return vessel(list, col(id), id, BY[id].o2).replace(seen(id) ? /$^/ : / data-o2="\w+"/, ''); }
    function badges(loop) {
      return VESSELS.filter(function (v) { return v.loop === loop; }).map(function (v) {
        return '<rect class="badge" data-stage="' + v.id + '" x="' + (v.x - 14) + '" y="' + (v.y - 15) + '" width="28" height="30" rx="14" fill="#fff" stroke="' + col(v.id) + '" stroke-width="3"/>' + T(v.x, v.y + 7, String(v.n), String(v.n), { size: 22, weight: 800, fill: word(v.id) });
      }).join('');
    }
    /* highlight behind the current stage */
    if (o.hi === 'pulmonary-artery') s += halo(G.pa);
    if (o.hi === 'pulmonary-vein') s += halo(G.pv);
    if (o.hi === 'aorta') s += halo(G.ao);
    if (o.hi === 'vena-cava') s += halo(G.vc);
    if (o.hi === 'lungs') s += haloRect(L);
    if (o.hi === 'organs') s += haloRect(B);
    /* pulmonary loop: lungs, pulmonary artery (poor), pulmonary veins (rich) */
    s += '<g class="loop loop-pulmonary" opacity="' + pul + '">' +
      '<rect class="organ organ-lungs" x="' + L.x + '" y="' + L.y + '" width="' + L.w + '" height="' + L.h + '" rx="22" fill="#fce7f3" stroke="#f9a8d4" stroke-width="3"/>' +
      bed(L.x, L.x + L.w, L.cy, 'lungs') +
      vess(G.pa, 'pulmonary-artery') + vess(G.pv, 'pulmonary-vein') +
      chev(60, 112, 180, '#fff') + chev(150, 112, 180, '#fff') + chev(50, 74, 0, '#fff') + chev(350, 74, 0, '#fff') + chev(378, 172, 90, '#fff') +
      (lb ? lab(200, 32, 'Phổi', 'Lungs', '#9d174d', 23) + badges('pulmonary') : '') +
      '</g>';
    /* systemic loop: organs, aorta (rich), vena cava (poor) */
    s += '<g class="loop loop-systemic" opacity="' + sys + '">' +
      '<rect class="organ organ-body" x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" rx="22" fill="#ffedd5" stroke="#fdba74" stroke-width="3"/>' +
      bed(B.x + B.w, B.x, B.cy, 'organs') +
      vess(G.ao, 'aorta') + vess(G.vc, 'vena-cava') +
      chev(365, 300, 0, '#fff', 0.8) + chev(22, 336, -90, '#fff') + chev(22, 222, -90, '#fff') + chev(38, 368, 180, '#fff', 0.8) +
      (lb ? lab(o.gas ? 206 : 200, 398, 'Các cơ quan', 'Body organs', '#9a3412', 22) + badges('systemic') : '') +
      '</g>';
    /* gas exchange arrows */
    if (o.gas === 'lungs' || o.gas === 'both') {
      s += arrow(266, 18, 266, 58, '#0f766e', 4) + arrow(140, 58, 140, 18, MUTED, 4) +
        T(281, 44, 'O₂', 'O₂', { size: 22, weight: 800, fill: '#0f766e', anchor: 'start' }) + T(126, 44, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: MUTED, anchor: 'end' });
    }
    if (o.gas === 'organs' || o.gas === 'both') {
      s += arrow(296, 382, 296, 424, '#0f766e', 4) + arrow(115, 424, 115, 382, MUTED, 4) +
        T(311, 412, 'O₂', 'O₂', { size: 22, weight: 800, fill: '#0f766e', anchor: 'start' }) + T(101, 412, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: MUTED, anchor: 'end' });
    }
    /* heart: picture-left = person's right side (poor blood), picture-right = person's left side (rich blood) */
    var Hh = G.heart;
    s += '<rect class="heart" x="' + Hh.x + '" y="' + Hh.y + '" width="' + Hh.w + '" height="' + Hh.h + '" rx="24" fill="' + HEART + '" stroke="' + HEART_EDGE + '" stroke-width="2"/>';
    ['ra', 'rv', 'la', 'lv'].forEach(function (id) {
      var r = G[id], rich = BY[id].o2, sw = id === 'lv' ? 6 : 3;
      if (o.hi === id) s += haloRect(r, 4);
      s += '<rect class="chamber" data-stage="' + id + '" data-side="' + BY[id].side + '"' + (seen(id) ? ' data-o2="' + (rich ? 'rich' : 'poor') + '"' : '') + ' x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h +
        '" rx="12" fill="' + (seen(id) ? (rich ? RICH_SOFT : POOR_SOFT) : '#f1f5f9') + '" stroke="' + col(id) + '" stroke-width="' + sw + '"/>';
    });
    /* the stub of the pulmonary artery leaving the right ventricle is drawn again on top of the heart */
    s += '<g opacity="' + pul + '">' + vess([[188, 228], [188, 120]], 'pulmonary-artery') + chev(188, 170, -90, '#fff') + '</g>';
    /* one-way valves between atrium and ventricle */
    [116, 284].forEach(function (x) { s += '<path class="valve" d="M' + (x - 8) + ',214 L' + (x + 8) + ',214 L' + x + ',226 Z" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>'; });
    if (lb) {
      s += lab(116, 159, 'nhĩ phải', 'R atrium', word('ra'), 22) + lab(284, 159, 'nhĩ trái', 'L atrium', word('la'), 22) +
        lab(125, 255, 'thất phải', 'R ventricle', word('rv'), 22) + lab(275, 255, 'thất trái', 'L ventricle', word('lv'), 22);
    }
    var y = G.H + 20;
    if (o.names) ['pulmonary', 'systemic'].forEach(function (loop) {
      if ((loop === 'pulmonary' ? pul : sys) !== 1) return;
      VESSELS.filter(function (v) { return v.loop === loop; }).forEach(function (v, i) {
        s += lab(10, y + i * 52, v.n + ' ' + BY[v.id].name.vi, v.n + ' ' + BY[v.id].name.en, word(v.id), 22, 'start');
      });
      y += 104;
    });
    if (o.key) {
      s += '<rect class="key" x="12" y="' + (y - 11) + '" width="20" height="12" rx="4" fill="' + RICH + '"/>' + lab(42, y, 'giàu O₂', 'rich in O₂', INK, 22, 'start') +
        '<rect class="key" x="192" y="' + (y - 11) + '" width="20" height="12" rx="4" fill="' + POOR + '"/>' + lab(222, y, 'nghèo O₂', 'poor in O₂', INK, 22, 'start');
    }
    return s;
  }

  /* ---------- the heart alone, seen from the front (viewBox 400 x 340) ----------
   * o: { colour: 'o2' | 'plain', labels: true, sides: true } */
  var HB = { ra: { x: 10, y: 66, w: 182, h: 80 }, la: { x: 208, y: 66, w: 182, h: 80 }, rv: { x: 10, y: 154, w: 182, h: 126 }, lv: { x: 208, y: 154, w: 182, h: 126 } };
  function heartBig(o) {
    o = o || {};
    var s = '<path class="heart" d="M28,52 Q4,52 4,76 L4,240 Q8,292 130,312 Q210,326 262,330 Q346,310 382,274 Q396,256 396,232 L396,76 Q396,52 372,52 Z" fill="' + HEART + '" stroke="' + HEART_EDGE + '" stroke-width="3"/>';
    ['ra', 'la', 'rv', 'lv'].forEach(function (id) {
      var r = HB[id], rich = BY[id].o2, plain = o.colour !== 'o2';
      var fill = plain ? '#fff1f2' : (rich ? RICH_SOFT : POOR_SOFT), stroke = plain ? HEART_EDGE : (rich ? RICH : POOR);
      s += '<rect class="chamber" data-stage="' + id + '" data-side="' + BY[id].side + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="16" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (id === 'lv' ? 7 : 3) + '"/>';
    });
    s += '<rect class="septum" x="194" y="62" width="12" height="218" rx="4" fill="' + HEART_EDGE + '"/>';
    [101, 299].forEach(function (x) { s += '<path class="valve" d="M' + (x - 11) + ',145 L' + (x + 11) + ',145 L' + x + ',160 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; });
    if (o.labels !== false) {
      var cR = o.colour === 'o2' ? POOR : INK, cL = o.colour === 'o2' ? RICH : INK;
      s += lab(101, 100, 'Nhĩ phải', 'Right atrium', cR, 22) + lab(299, 100, 'Nhĩ trái', 'Left atrium', cL, 22) +
        lab(101, 188, 'Thất phải', 'Right ventricle', cR, 22) + lab(299, 188, 'Thất trái', 'Left ventricle', cL, 22);
    }
    if (o.sides !== false) s += lab(101, 22, 'phải cơ thể', "body's right", MUTED, 22) + lab(299, 22, 'trái cơ thể', "body's left", MUTED, 22);
    return s;
  }

  /* ---------- blood cells ---------- */
  /** red blood cell seen face on: a disc with a paler dent in the middle */
  function rbc(cx, cy, r, col) {
    col = col || CELL_RICH;
    return '<g class="cell cell-rbc"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="#991b1b" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r2(r * 0.45) + '" fill="#fca5a5" opacity="0.75"/></g>';
  }
  /** red blood cell seen from the side: thick rim, thin middle (dented on both faces) */
  function rbcSide(cx, cy, w) {
    var a = w / 2, t = w * 0.08, m = w * 0.035;
    return '<path class="cell cell-rbc-side" d="M' + r2(cx - a) + ',' + cy + ' C' + r2(cx - a) + ',' + r2(cy - t * 1.5) + ' ' + r2(cx - a * 0.4) + ',' + r2(cy - t * 1.3) + ' ' + cx + ',' + r2(cy - m) +
      ' C' + r2(cx + a * 0.4) + ',' + r2(cy - t * 1.3) + ' ' + r2(cx + a) + ',' + r2(cy - t * 1.5) + ' ' + r2(cx + a) + ',' + cy +
      ' C' + r2(cx + a) + ',' + r2(cy + t * 1.5) + ' ' + r2(cx + a * 0.4) + ',' + r2(cy + t * 1.3) + ' ' + cx + ',' + r2(cy + m) +
      ' C' + r2(cx - a * 0.4) + ',' + r2(cy + t * 1.3) + ' ' + r2(cx - a) + ',' + r2(cy + t * 1.5) + ' ' + r2(cx - a) + ',' + cy + ' Z" fill="' + CELL_RICH + '" stroke="#991b1b" stroke-width="1.5"/>';
  }
  /** white blood cell: bigger, pale, with a purple lobed nucleus */
  function wbc(cx, cy, r) {
    var k = r / 20;
    return '<g class="cell cell-wbc"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
      '<circle cx="' + r2(cx - 7 * k) + '" cy="' + r2(cy - 3 * k) + '" r="' + r2(6 * k) + '" fill="#7c3aed"/><circle cx="' + r2(cx + 2 * k) + '" cy="' + r2(cy + 5 * k) + '" r="' + r2(6 * k) + '" fill="#7c3aed"/>' +
      '<circle cx="' + r2(cx + 8 * k) + '" cy="' + r2(cy - 4 * k) + '" r="' + r2(5.5 * k) + '" fill="#7c3aed"/></g>';
  }
  /** platelet: a small irregular cell fragment */
  function platelet(cx, cy, s) {
    s = s || 1;
    var p = [[-6, -2], [-2, -6], [5, -5], [7, 1], [3, 6], [-4, 5]].map(function (q) { return [r2(cx + q[0] * s), r2(cy + q[1] * s)]; });
    return '<polygon class="cell cell-platelet" points="' + pts(p) + '" fill="#c084fc" stroke="#7e22ce" stroke-width="1.2" stroke-linejoin="round"/>';
  }
  /** a rod-shaped bacterium */
  function germ(cx, cy, deg) {
    return '<rect class="germ" x="' + (cx - 11) + '" y="' + (cy - 5) + '" width="22" height="10" rx="5" fill="#86efac" stroke="#15803d" stroke-width="2" transform="rotate(' + (deg || 0) + ' ' + cx + ' ' + cy + ')"/>';
  }

  model.draw = { circuit: circuit, circuitH: circuitH, heartBig: heartBig, rbc: rbc, rbcSide: rbcSide, wbc: wbc, platelet: platelet, germ: germ,
    chev: chev, lab: lab, pts: pts, arrow: arrow, vessel: vessel, capillary: capillary,
    C: { RICH: RICH, POOR: POOR, MIX: MIX, RICH_SOFT: RICH_SOFT, POOR_SOFT: POOR_SOFT, CELL_RICH: CELL_RICH, CELL_POOR: CELL_POOR, INK: INK, MUTED: MUTED, HEART: HEART, HEART_EDGE: HEART_EDGE } };

  /* ================= the four guess-first games ================= */
  function q(vi, en) { return { vi: vi, en: en }; }
  var TEAL = '#0f766e', PURPLE = '#7c3aed', TUBE = '#fecaca';
  function card(inner, H) { return '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function what(x, y) { return T(x, y, '?', '?', { size: 30, weight: 800, fill: PURPLE }); }
  function stroke(d, color, w, more) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more || '') + '/>'; }
  function heartMark(cx, cy, k) {
    var p = function (x, y) { return r2(cx + x * k) + ',' + r2(cy + y * k); };
    return '<path class="heart-mark" d="M' + p(0, 40) + ' C' + p(-40, 10) + ' ' + p(-60, -20) + ' ' + p(-40, -40) + ' C' + p(-22, -58) + ' ' + p(-4, -48) + ' ' + p(0, -34) + ' C' + p(4, -48) + ' ' + p(22, -58) + ' ' + p(40, -40) + ' C' + p(60, -20) + ' ' + p(40, 10) + ' ' + p(0, 40) + ' Z" fill="' + HEART + '" stroke="' + HEART_EDGE + '" stroke-width="3"/>';
  }

  /* game 1: one red cell before and after a place; both colours stay hidden until the guess */
  var PLACE = {
    sac: '<circle cx="200" cy="104" r="30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>',
    kidney: '<path d="M186,74 C150,74 150,134 190,134 C222,134 206,118 216,108 C232,96 226,74 186,74 Z" fill="#fca5a5" stroke="#9f1239" stroke-width="3"/>',
    bone: '<path d="M164,106 L236,106" stroke="#a8a29e" stroke-width="22" stroke-linecap="round"/><path d="M164,106 L236,106" stroke="#fafaf9" stroke-width="16" stroke-linecap="round"/>' + [[156, 96], [156, 116], [244, 96], [244, 116]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#fafaf9" stroke="#a8a29e" stroke-width="3"/>'; }).join(''),
    heart: heartMark(200, 108, 0.6),
    artery: chev(150, 106, 0, MUTED, 1.4) + chev(200, 106, 0, MUTED, 1.4) + chev(250, 106, 0, MUTED, 1.4),
    vein: chev(150, 106, 0, MUTED, 1.4) + chev(200, 106, 0, MUTED, 1.4) + chev(250, 106, 0, MUTED, 1.4)
  };
  function changeSvg(c, open) {
    var s = lab(200, 30, c.tag.vi, c.tag.en, INK, 22) + PLACE[c.id] + stroke('M24,168 L376,168', TUBE, 46) + chev(130, 168, 0, INK) + chev(270, 168, 0, INK);
    [[60, c.from], [340, c.to]].forEach(function (z, i) {
      var name = z[1] ? q('đỏ tươi', 'bright red') : q('đỏ sẫm', 'dark red');
      s += '<circle class="traveller" cx="' + z[0] + '" cy="168" r="17" fill="' + (open ? (z[1] ? CELL_RICH : CELL_POOR) : '#e2e8f0') + '" stroke="#fff" stroke-width="3"' + (open ? ' data-o2="' + (z[1] ? 'rich' : 'poor') + '"' : '') + '/>';
      s += open ? lab(z[0] + (i ? -6 : 6), 224, name.vi, name.en, INK, 22) : what(z[0], 230);
    });
    if (open && c.from !== c.to) s += (c.to ? arrow(200, 118, 200, 160, TEAL, 5) : arrow(200, 176, 200, 134, TEAL, 5)) + T(292, 128, 'O₂', 'O₂', { size: 22, weight: 800, fill: TEAL });
    return card(s, 258);
  }

  /* game 2: where in the body the vessel is, and a close look at it */
  function vesselSvg(c, open) {
    var skin = '#fde2cf', s = '<circle cx="100" cy="36" r="24" fill="' + skin + '"/>' + stroke('M100,84 L100,160', skin, 58) + stroke('M80,76 L38,168', skin, 18) + stroke('M120,76 L162,168', skin, 18) + stroke('M88,170 L82,290', skin, 24) + stroke('M112,170 L118,290', skin, 24);
    s += stroke(c.line, MUTED, 5, ' class="body-vessel"') + heartMark(106, 98, 0.32) + '<circle class="spot" cx="' + c.spot[0] + '" cy="' + c.spot[1] + '" r="14" fill="none" stroke="#f59e0b" stroke-width="5"/>';
    s += '<rect x="206" y="24" width="180" height="156" rx="16" fill="#fff" stroke="#f59e0b" stroke-width="4"/>';
    if (c.tiny) {
      [222, 276, 330].forEach(function (x) { s += '<rect class="body-cell" x="' + x + '" y="38" width="42" height="40" rx="9" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><rect class="body-cell" x="' + x + '" y="126" width="42" height="40" rx="9" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>'; });
      s += stroke('M214,102 L378,102', TUBE, 18) + [232, 264, 296, 328, 360].map(function (x) { return rbc(x, 102, 7); }).join('');
      if (open) s += arrow(270, 96, 270, 66, TEAL, 4) + arrow(324, 108, 324, 138, TEAL, 4);
    } else {
      s += heartMark(240, 102, 0.5) + stroke('M282,102 L368,102', TUBE, 32) + [296, 326, 356].map(function (x) { return rbc(x, 102, 7); }).join('');
      if (open) s += c.result === 'artery' ? arrow(284, 150, 366, 150, TEAL, 6) : arrow(366, 150, 284, 150, TEAL, 6);
    }
    s += open ? lab(296, 216, LABELS.organs[c.result].vi, LABELS.organs[c.result].en, TEAL, 23) : what(296, 222);
    return card(s, 310);
  }

  /* game 3: the red cell stands at one stop; after the guess its way to the next stop lights up */
  function stopSvg(c, open) {
    var at = open ? c.result : c.id, p = model.pos(at);
    return card((open ? halo(model.path(c.id, c.result).map(function (z) { return [z.x, z.y]; })) : '') + circuit({ hi: at, known: {} }) +
      '<circle class="traveller" data-at="' + at + '" cx="' + p.x + '" cy="' + p.y + '" r="10" fill="#b91c1c" stroke="#fff" stroke-width="3"/>', G.H);
  }

  /* game 4: one valve close up. The two flaps point the way blood may go: a push from behind opens them, a push from the front shuts them. */
  function valveSvg(c, open) {
    var up = c.dir === 'up', Y = function (y) { return up ? 260 - y : y; }, opens = c.result === 'open';
    var tip = !open ? [[116, 164], [144, 164]] : opens ? [[92, 174], [168, 174]] : [[128, 160], [132, 160]];
    var fromTop = c.push === 'top', a = fromTop ? 34 : 226, b = open && opens ? (fromTop ? 226 : 34) : fromTop ? 104 : 156;
    if (!opens) b = fromTop ? 78 : 182;
    var s = '<rect x="84" y="14" width="92" height="232" fill="#fee2e2"/>' + stroke('M84,14 L84,246 M176,14 L176,246', HEART_EDGE, 6) +
      '<path class="flaps" d="M86,' + Y(124) + ' L' + tip[0][0] + ',' + Y(tip[0][1]) + ' M174,' + Y(124) + ' L' + tip[1][0] + ',' + Y(tip[1][1]) + '" fill="none" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '<g class="push">' + arrow(130, a, 130, b, RICH, 7) + '</g>' +
      lab(196, 56, c.top.vi, c.top.en, INK, 22, 'start') + lab(196, 216, c.bottom.vi, c.bottom.en, INK, 22, 'start');
    s += open ? lab(196, 134, opens ? 'van mở' : 'van khép', opens ? 'valve open' : 'valve shut', TEAL, 23, 'start') : what(210, 142);
    return card(s, 260);
  }

  var LABELS = {
    lungs: { up: q('Sẫm thành tươi', 'Dark to bright'), down: q('Tươi thành sẫm', 'Bright to dark'), same: q('Giữ nguyên màu', 'Stays the same') },
    organs: { artery: q('Động mạch', 'Artery'), vein: q('Tĩnh mạch', 'Vein'), capillary: q('Mao mạch', 'Capillary') },
    lap: { ra: q('Tâm nhĩ phải', 'Right atrium'), rv: q('Tâm thất phải', 'Right ventricle'), lungs: q('Phổi', 'Lungs'), la: q('Tâm nhĩ trái', 'Left atrium'), lv: q('Tâm thất trái', 'Left ventricle'), organs: q('Các cơ quan', 'Body organs') },
    guess: { open: q('Van mở, máu đi qua', 'It opens, blood goes through'), shut: q('Van khép, máu bị chặn', 'It shuts, blood is held'), both: q('Van hở, máu đi hai chiều', 'It gapes, blood goes both ways') }
  };
  /* Puts the right option at its place (no simple rhythm of places wins a game, see the test); the others follow, turned round every other case. */
  function deal(list, places) {
    list.forEach(function (c, i) {
      var rest = c.options.filter(function (o) { return o !== c.result; });
      if (i % 2) rest.reverse();
      rest.splice(places[i], 0, c.result); c.order = rest;
    });
    return list;
  }
  var COLOURS = ['up', 'down', 'same'], KINDS = ['artery', 'vein', 'capillary'], FLOW = ['open', 'shut', 'both'];
  function stop(id, options, name, say) { return { id: id, result: options[0], options: options, name: name, say: say, why: BY[options[0]].say }; }
  var GAMES = {
    lungs: { task: 'lungs', need: 4, height: 258, labels: LABELS.lungs, draw: changeSvg, tab: q('Hồng cầu đổi màu', 'Colour change'), pickCase: q('Hồng cầu đi qua', 'The red cell passes'),
      rule: q('Hồng cầu **đỏ tươi** khi chở nhiều O₂, **đỏ sẫm** khi đã nhường O₂.', 'A red cell is **bright red** with plenty of O₂ and **dark red** once it has given O₂ away.'),
      alt: q('Một hồng cầu trước và sau khi đi qua một nơi trong cơ thể', 'One red cell before and after it passes a place in the body'),
      list: deal([
        { id: 'sac', from: false, to: true, result: 'up', options: COLOURS, name: q('Túi phổi', 'Air sac'), tag: q('túi khí trong phổi', 'air sac in the lung'),
          say: q('Hồng cầu đi qua mao mạch ôm quanh một túi khí nhỏ trong phổi. Màu của nó đổi thế nào?', 'The red cell passes a capillary wrapped round a tiny air sac in the lung. How does its colour change?'),
          why: q('O₂ từ không khí trong túi phổi ngấm vào máu.', 'O₂ from the air in the sac soaks into the blood.') },
        { id: 'artery', from: true, to: true, result: 'same', options: COLOURS, name: q('Động mạch chân', 'Leg artery'), tag: q('động mạch chân', 'leg artery'),
          say: q('Hồng cầu chạy dọc động mạch từ tim xuống chân, chưa tới mao mạch nào.', 'The red cell runs down the artery from the heart to the leg and has not reached a capillary yet.'),
          why: q('Máu chưa tới chỗ trao đổi khí nên vẫn đỏ tươi.', 'The blood has not reached a place where gases are swapped, so it is still bright red.') },
        { id: 'kidney', from: true, to: false, result: 'down', options: COLOURS, name: q('Quả thận', 'Kidney'), tag: q('mao mạch ở thận', 'kidney capillary'),
          say: q('Hồng cầu đi qua mao mạch nuôi tế bào thận.', 'The red cell passes capillaries that feed the kidney cells.'),
          why: q('Tế bào thận lấy O₂ của máu để làm việc.', 'Kidney cells take O₂ from the blood to do their work.') },
        { id: 'heart', from: true, to: true, result: 'same', options: COLOURS, name: q('Nửa tim trái', 'Left heart'), tag: q('hai ngăn bên trái', 'two left chambers'),
          say: q('Hồng cầu đi qua tâm nhĩ trái rồi tâm thất trái của tim.', 'The red cell passes the left atrium, then the left ventricle.'),
          why: q('Trong ngăn tim không có không khí, máu không nhận thêm O₂.', 'There is no air inside the chambers, so the blood gains no O₂ there.') },
        { id: 'bone', from: true, to: false, result: 'down', options: COLOURS, name: q('Xương đùi', 'Thigh bone'), tag: q('mao mạch ở xương', 'bone capillary'),
          say: q('Hồng cầu đi qua mao mạch bên trong xương đùi.', 'The red cell passes capillaries inside the thigh bone.'),
          why: q('Xương cũng có tế bào sống, chúng lấy O₂ của máu.', 'Bone has living cells too, and they take O₂ from the blood.') },
        { id: 'vein', from: false, to: false, result: 'same', options: COLOURS, name: q('Tĩnh mạch tay', 'Arm vein'), tag: q('tĩnh mạch tay', 'arm vein'),
          say: q('Hồng cầu đã qua mao mạch ở tay, giờ theo tĩnh mạch về tim.', 'The red cell has left the arm capillaries and rides a vein back to the heart.'),
          why: q('Dọc đường về, máu không gặp không khí nên vẫn đỏ sẫm.', 'On the way back the blood meets no air, so it stays dark red.') }
      ], [0, 2, 2, 1, 1, 0]) },

    organs: { task: 'organs', need: 4, height: 310, labels: LABELS.organs, draw: vesselSvg, tab: q('Loại mạch nào', 'Which vessel'), pickCase: q('Mạch máu', 'Vessel'),
      rule: q('**Động mạch** đưa máu rời tim. **Tĩnh mạch** đưa máu về tim. **Mao mạch** rất nhỏ, len giữa các tế bào.', '**Arteries** take blood away from the heart. **Veins** bring it back. **Capillaries** are tiny and run between the cells.'),
      alt: q('Hình người có khoanh một mạch máu, bên cạnh là hình phóng to mạch ấy', 'A body with one vessel circled, and a close-up of that vessel beside it'),
      list: deal([
        { id: 'toe', result: 'vein', options: KINDS, name: q('Từ ngón chân', 'From the toes'), line: 'M82,286 L88,170 L104,104', spot: [84, 256],
          say: q('Mạch này đưa máu từ ngón chân ngược lên tim.', 'This vessel brings blood from the toes up to the heart.'), why: q('Máu đang trở về tim.', 'The blood is on its way back to the heart.') },
        { id: 'head', result: 'artery', options: KINDS, name: q('Lên đầu', 'To the head'), line: 'M106,92 L102,36', spot: [103, 62],
          say: q('Mạch này đưa máu từ tim lên đầu.', 'This vessel takes blood from the heart to the head.'), why: q('Máu đang rời tim, dù là đi lên hay đi xuống.', 'The blood is leaving the heart, whether it goes up or down.') },
        { id: 'muscle', result: 'capillary', options: KINDS, tiny: true, name: q('Trong cơ đùi', 'In the thigh'), line: 'M106,100 L112,170 L116,214', spot: [116, 214],
          say: q('Mạch nằm giữa các tế bào cơ, hẹp tới mức hồng cầu phải đi hàng một.', 'This vessel runs between muscle cells, so narrow that red cells pass in single file.'), why: q('Mạch hẹp như vậy nằm sát tế bào, nên O₂ và CO₂ dễ qua lại.', 'A vessel this narrow lies right beside the cells, so O₂ and CO₂ cross easily.') },
        { id: 'skin', result: 'capillary', options: KINDS, tiny: true, name: q('Ở da tay', 'In arm skin'), line: 'M106,92 L80,78 L52,138', spot: [52, 138],
          say: q('Ở đây O₂ rời máu, vào thẳng tế bào da.', 'Here O₂ leaves the blood and goes straight into skin cells.'), why: q('Trao đổi khí với tế bào diễn ra ở loại mạch nhỏ nhất.', 'Gas is swapped with cells in the smallest kind of vessel.') },
        { id: 'back-hand', result: 'vein', options: KINDS, name: q('Gân tay', 'Hand “lines”'), line: 'M160,166 L120,78 L108,94', spot: [156, 158],
          say: q('Đường gân xanh nổi dưới da bàn tay là loại mạch nào?', 'Which kind of vessel is the bluish line you see under the skin of a hand?'), why: q('Mạch này đưa máu từ bàn tay về tim. Máu trong đó vẫn đỏ, nhìn qua da mới thấy xanh.', 'It brings blood from the hand to the heart. That blood is red; it only looks blue through the skin.') },
        { id: 'wrist', result: 'artery', options: KINDS, name: q('Chỗ bắt mạch', 'Pulse point'), line: 'M106,92 L80,78 L42,160', spot: [44, 154],
          say: q('Đặt tay lên cổ tay, con thấy mạch này nảy theo từng nhịp tim.', 'Put your fingers on your wrist: this vessel jumps with every heartbeat.'), why: q('Mỗi nhịp, tim đẩy một đợt máu ra, thành mạch căng lên rồi co lại.', 'With each beat the heart pushes out a wave of blood; the wall stretches and springs back.') }
      ], [1, 0, 0, 2, 2, 1]) },

    lap: { task: 'lap', need: 4, height: G.H, labels: LABELS.lap, draw: stopSvg, tab: q('Chặng kế tiếp', 'Next stop'), pickCase: q('Hồng cầu đang ở', 'The red cell is at'),
      rule: q('Hình nhìn từ phía trước, nên bên trái hình là bên phải của người.', 'The heart is seen from the front, so the left of the picture is the person’s right.'),
      alt: q('Sơ đồ tim ở giữa, phổi ở trên, các cơ quan ở dưới, và một hồng cầu đang dừng', 'A diagram with the heart in the middle, lungs above, organs below, and one red cell waiting'),
      list: deal([
        stop('ra', ['rv', 'la', 'organs'], LABELS.lap.ra, q('Hồng cầu vừa về tới tâm nhĩ phải. Chặng kế tiếp là đâu?', 'The red cell has just reached the right atrium. Where next?')),
        stop('lungs', ['la', 'organs', 'ra'], LABELS.lap.lungs, q('Hồng cầu vừa nhận O₂ ở phổi. Chặng kế tiếp là đâu?', 'The red cell has just picked up O₂ in the lungs. Where next?')),
        stop('lv', ['organs', 'la', 'lungs'], LABELS.lap.lv, q('Tâm thất trái co mạnh. Hồng cầu tới đâu?', 'The left ventricle squeezes hard. Where does the red cell go?')),
        stop('organs', ['ra', 'lungs', 'la'], LABELS.lap.organs, q('Hồng cầu vừa nhường O₂ cho tế bào chân. Chặng kế tiếp là đâu?', 'The red cell has just given O₂ to leg cells. Where next?')),
        stop('la', ['lv', 'ra', 'organs'], LABELS.lap.la, q('Hồng cầu đang ở tâm nhĩ trái. Chặng kế tiếp là đâu?', 'The red cell is in the left atrium. Where next?')),
        stop('rv', ['lungs', 'organs', 'lv'], LABELS.lap.rv, q('Tâm thất phải co lại. Hồng cầu tới đâu?', 'The right ventricle squeezes. Where does the red cell go?'))
      ], [1, 1, 0, 0, 2, 2]) },

    guess: { task: 'guess', need: 4, height: 260, labels: LABELS.guess, draw: valveSvg, tab: q('Van một chiều', 'One-way valve'), pickCase: q('Tình huống', 'Case'),
      rule: q('Hai lá van chĩa về phía máu được đi. Mũi tên là phía máu đang ép tới.', 'The two flaps point the way blood may go. The arrow shows where the blood is pushing from.'),
      alt: q('Một van trong lòng mạch, hai lá van và một mũi tên chỉ phía máu ép tới', 'A valve inside a tube, with two flaps and an arrow showing where blood pushes from'),
      list: deal([
        { id: 'stand', dir: 'up', push: 'top', result: 'shut', options: FLOW, name: q('Đứng yên', 'Standing still'), top: q('về tim', 'to the heart'), bottom: q('bàn chân', 'foot'),
          say: q('Con đứng yên. Máu trong tĩnh mạch chân bị trọng lực kéo xuống.', 'You stand still. Gravity pulls the blood in a leg vein down.'), why: q('Máu ép từ phía đầu lá van, hai lá chụm lại nên máu không tụt xuống chân.', 'Blood presses on the tips, the flaps close and the blood does not drop to the foot.') },
        { id: 'atrium', dir: 'down', push: 'top', result: 'open', options: FLOW, name: q('Tâm nhĩ co', 'Atrium squeezes'), top: q('tâm nhĩ phải', 'right atrium'), bottom: q('tâm thất phải', 'right ventricle'),
          say: q('Tâm nhĩ phải co, ép máu xuống van.', 'The right atrium squeezes and presses blood down on the valve.'), why: q('Máu ép từ phía sau nên đẩy hai lá van mở ra, xuống tâm thất.', 'Blood presses from behind, pushes the flaps apart and enters the ventricle.') },
        { id: 'walk', dir: 'up', push: 'bottom', result: 'open', options: FLOW, name: q('Đang bước đi', 'Walking'), top: q('về tim', 'to the heart'), bottom: q('bắp chân', 'calf muscle'),
          say: q('Con bước đi. Cơ bắp chân co, ép tĩnh mạch từ phía dưới van này.', 'You walk. The calf muscle squeezes the vein below this valve.'), why: q('Cơ ép máu lên, lá van mở về phía tim. Vì vậy đi lại giúp máu ở chân về tim.', 'The muscle pushes blood up and the flaps open towards the heart. That is how walking helps blood return.') },
        { id: 'ventricle', dir: 'down', push: 'bottom', result: 'shut', options: FLOW, name: q('Tâm thất co', 'Ventricle squeezes'), top: q('tâm nhĩ phải', 'right atrium'), bottom: q('tâm thất phải', 'right ventricle'),
          say: q('Tâm thất phải co, ép máu ngược lên van.', 'The right ventricle squeezes and presses blood up on the valve.'), why: q('Hai lá van bị ép khép lại. Máu phải ra bằng lối động mạch.', 'The flaps are pressed shut. The blood has to leave through the artery.') },
        { id: 'aorta', dir: 'up', push: 'bottom', result: 'open', options: FLOW, name: q('Lối ra', 'Way out'), top: q('động mạch chủ', 'aorta'), bottom: q('tâm thất trái', 'left ventricle'),
          say: q('Tâm thất trái co, ép máu vào van ở lối ra động mạch chủ.', 'The left ventricle squeezes blood against the valve at the way out to the aorta.'), why: q('Máu ép từ phía sau, van mở và máu vào động mạch chủ.', 'Blood presses from behind, the valve opens and blood enters the aorta.') },
        { id: 'rest', dir: 'up', push: 'top', result: 'shut', options: FLOW, name: q('Tâm thất giãn', 'Ventricle relaxes'), top: q('động mạch chủ', 'aorta'), bottom: q('tâm thất trái', 'left ventricle'),
          say: q('Tâm thất trái giãn ra. Máu trong động mạch chủ dội lại phía tim.', 'The left ventricle relaxes. Blood in the aorta falls back towards the heart.'), why: q('Máu dội lại làm hai lá van khép, không về lại tâm thất được.', 'The returning blood shuts the flaps, so it cannot get back into the ventricle.') }
      ], [2, 0, 0, 1, 1, 2]) }
  };

  /** Only the first guess of a case counts. A missed case waits for a new right one; when every open case is waiting, they all open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }
  model.GAMES = GAMES; model.marks = marks;

  /* ================= the widget ================= */
  function redCellTrip(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-circulation', '.bc8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.bc8-lab .wk-seg{flex-wrap:wrap}.bc8-lab .wk-seg button{min-height:46px;min-width:48px}.bc8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.bc8-lab'), redraw = [], mode = 'lungs';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Chọn trò', 'Choose a game'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        h('p.wk-readout', { 'data-role': 'rule-' + key }, [bi(g.rule)]),
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= g.need) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id).replace(/^<svg[^>]*>|<\/svg>$/g, '');   // the frame is already on the page
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  redCellTrip.model = model;

  KL.registerWidget('b8-circulation/red-cell-trip', redCellTrip);
})(typeof window !== 'undefined' ? window : globalThis);
