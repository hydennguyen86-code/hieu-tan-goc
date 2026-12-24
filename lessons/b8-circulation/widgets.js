/* [Opus] b8-circulation widgets.
 * "b8-circulation/red-cell-trip": follow one red blood cell round the double circulation, one stage per tap:
 *   right ventricle -> pulmonary artery -> lung capillaries -> pulmonary veins -> left atrium -> left ventricle -> aorta
 *   -> capillaries in the organs -> vena cava -> right atrium -> (back to the right ventricle).
 * The cell is bright red when its blood is rich in oxygen and dark red when it is poor (real colours); the vessels use the
 * usual diagram code: red = rich in O2, blue-violet = poor in O2. Mode "guess": predict the colour at the next stage first.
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

  /** Height of the drawing: 444, plus 52 for each row of vessel names and 50 for the colour key. */
  function circuitH(o) {
    o = o || {};
    var rows = o.names ? (o.pul == null || o.pul === 1 ? 1 : 0) + (o.sys == null || o.sys === 1 ? 1 : 0) : 0;
    return G.H + rows * 52 + (o.key ? 50 : 0) + (rows && !o.key ? 4 : 0);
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
        return '<circle class="badge" data-stage="' + v.id + '" cx="' + v.x + '" cy="' + v.y + '" r="14" fill="#fff" stroke="' + col(v.id) + '" stroke-width="3"/>' + T(v.x, v.y + 8, String(v.n), String(v.n), { size: 22, weight: 800, fill: word(v.id) });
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
      (lb ? lab(200, 400, 'Các cơ quan', 'Body organs', '#9a3412', 23) + badges('systemic') : '') +
      '</g>';
    /* gas exchange arrows */
    if (o.gas === 'lungs' || o.gas === 'both') {
      s += arrow(266, 18, 266, 58, '#0f766e', 4) + arrow(134, 58, 134, 18, MUTED, 4) +
        T(276, 44, 'O₂', 'O₂', { size: 22, weight: 800, fill: '#0f766e', anchor: 'start' }) + T(124, 44, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: MUTED, anchor: 'end' });
    }
    if (o.gas === 'organs' || o.gas === 'both') {
      s += arrow(284, 382, 284, 424, '#0f766e', 4) + arrow(116, 424, 116, 382, MUTED, 4) +
        T(296, 412, 'O₂', 'O₂', { size: 22, weight: 800, fill: '#0f766e', anchor: 'start' }) + T(104, 412, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: MUTED, anchor: 'end' });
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
      s += lab(116, 154, 'nhĩ phải', 'right atrium', word('ra'), 22) + lab(284, 154, 'nhĩ trái', 'left atrium', word('la'), 22) +
        lab(118, 250, 'thất phải', 'R. ventricle', word('rv'), 22) + lab(277, 250, 'thất trái', 'L. ventricle', word('lv'), 22);
    }
    var y = G.H + 20;
    if (o.names) ['pulmonary', 'systemic'].forEach(function (loop) {
      if ((loop === 'pulmonary' ? pul : sys) !== 1) return;
      VESSELS.filter(function (v) { return v.loop === loop; }).forEach(function (v, i) {
        s += lab(i ? 204 : 4, y, v.n + ' ' + BY[v.id].name.vi, v.n + ' ' + BY[v.id].name.en, word(v.id), 22, 'start');
      });
      y += 52;
    });
    if (o.key) {
      s += '<rect class="key" x="12" y="' + (y - 11) + '" width="20" height="12" rx="4" fill="' + RICH + '"/>' + lab(38, y, 'giàu O₂', 'rich in O₂', INK, 22, 'start') +
        '<rect class="key" x="142" y="' + (y - 11) + '" width="20" height="12" rx="4" fill="' + POOR + '"/>' + lab(168, y, 'nghèo O₂ (quy ước)', 'poor in O₂ (code)', INK, 22, 'start');
    }
    return s;
  }

  /* ---------- the heart alone, seen from the front (viewBox 400 x 340) ----------
   * o: { colour: 'o2' | 'plain', labels: true, sides: true } */
  var HB = { ra: { x: 22, y: 66, w: 168, h: 80 }, la: { x: 210, y: 66, w: 168, h: 80 }, rv: { x: 22, y: 154, w: 170, h: 126 }, lv: { x: 208, y: 154, w: 170, h: 126 } };
  function heartBig(o) {
    o = o || {};
    var s = '<path class="heart" d="M34,52 Q10,52 10,76 L10,240 Q14,292 130,312 Q210,326 262,330 Q340,310 376,274 Q390,256 390,232 L390,76 Q390,52 366,52 Z" fill="' + HEART + '" stroke="' + HEART_EDGE + '" stroke-width="3"/>';
    ['ra', 'la', 'rv', 'lv'].forEach(function (id) {
      var r = HB[id], rich = BY[id].o2, plain = o.colour !== 'o2';
      var fill = plain ? '#fff1f2' : (rich ? RICH_SOFT : POOR_SOFT), stroke = plain ? HEART_EDGE : (rich ? RICH : POOR);
      s += '<rect class="chamber" data-stage="' + id + '" data-side="' + BY[id].side + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="16" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (id === 'lv' ? 7 : 3) + '"/>';
    });
    s += '<rect class="septum" x="194" y="62" width="12" height="218" rx="4" fill="' + HEART_EDGE + '"/>';
    [106, 294].forEach(function (x) { s += '<path class="valve" d="M' + (x - 11) + ',145 L' + (x + 11) + ',145 L' + x + ',160 Z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; });
    if (o.labels !== false) {
      var cR = o.colour === 'o2' ? POOR : INK, cL = o.colour === 'o2' ? RICH : INK;
      s += lab(106, 100, 'Tâm nhĩ phải', 'Right atrium', cR, 22) + lab(294, 100, 'Tâm nhĩ trái', 'Left atrium', cL, 22) +
        lab(106, 188, 'Tâm thất phải', 'Right ventricle', cR, 22) + lab(293, 188, 'Tâm thất trái', 'Left ventricle', cL, 22);
    }
    if (o.sides !== false) s += lab(106, 22, 'phải của người', "person's right", MUTED, 22) + lab(294, 22, 'trái của người', "person's left", MUTED, 22);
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

  /* ================= the widget ================= */
  var CIRCUIT_NAME = { pulmonary: { vi: 'vòng tuần hoàn nhỏ (tim → phổi → tim)', en: 'pulmonary circulation (heart → lungs → heart)' },
    systemic: { vi: 'vòng tuần hoàn lớn (tim → các cơ quan → tim)', en: 'systemic circulation (heart → organs → heart)' } };

  function redCellTrip(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { at: 'rv', mode: 'watch', laps: 0, visits: 0, walk: 0, streak: 0, rich: false, poor: false, known: {}, anim: null };
    var reported = {};
    function markDone(id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } }
    KL.ui.addStyle('b8-circulation', '.bc8-lab .kl-svg{max-width:440px;display:block;margin:0 auto}' +
      '.bc8-row{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.6rem}.bc8-row .wk-btn{min-height:52px;font-size:1rem;flex:1 1 9rem}' +
      '.bc8-key{display:flex;flex-wrap:wrap;gap:.4rem 1rem;font-size:.85rem;font-weight:700;margin:.3rem 0 0;justify-content:center}' +
      '.bc8-sw{display:inline-block;width:1.5rem;height:.75rem;border-radius:4px;margin-right:.35rem;vertical-align:middle}' +
      '.bc8-names{display:grid;grid-template-columns:repeat(auto-fit,minmax(10.5rem,1fr));gap:.3rem .8rem;margin:.5rem auto 0;padding:0;max-width:440px;list-style:none;font-weight:700}' +
      '.bc8-names li{display:flex;align-items:center;gap:.4rem}.bc8-n{flex:none;width:1.7rem;height:1.7rem;border-radius:50%;border:2px solid currentColor;display:inline-flex;align-items:center;justify-content:center}' +
      '.bc8-lab .wk-seg button{min-height:46px}.bc8-rich{border-color:#dc2626!important}.bc8-poor{border-color:#7f1d1d!important}');
    var wrap = h('div.bc8-lab');
    host.appendChild(wrap);

    var svg = S.create(G.W, G.H, { alt: { vi: 'Sơ đồ hai vòng tuần hoàn: tim ở giữa, phổi ở trên, các cơ quan ở dưới, và một hồng cầu đang đi theo dòng máu',
      en: 'Diagram of the double circulation: the heart in the middle, the lungs above, the organs below, and one red blood cell moving with the blood' } });
    var g = S.el('g');
    var cell = S.el('circle', { r: 10, cx: 0, cy: 0, fill: CELL_POOR, stroke: '#fff', 'stroke-width': 3, 'data-role': 'cell' });
    var dent = S.el('circle', { r: 4.5, cx: 0, cy: 0, fill: '#fca5a5', opacity: 0.7 });
    svg.appendChild(g); svg.appendChild(cell); svg.appendChild(dent);

    var names = h('ul.bc8-names', null, VESSELS.map(function (v) { return h('li', { 'data-vessel': v.id }, [h('span.bc8-n', null, String(v.n)), bi(BY[v.id].name)]); }));
    var greyKey = h('span', null, [h('span.bc8-sw', { style: 'background:' + GREY }), bi({ vi: 'màu xám: con chưa đoán', en: 'grey: not guessed yet' }, 'span')]);
    var key = h('div.bc8-key', null, [
      h('span', null, [h('span.bc8-sw', { style: 'background:' + RICH }), bi({ vi: 'mạch đỏ: máu giàu O₂', en: 'red vessel: O₂-rich blood' }, 'span')]),
      h('span', null, [h('span.bc8-sw', { style: 'background:' + POOR }), bi({ vi: 'mạch xanh tím (màu quy ước): máu nghèo O₂', en: 'blue-violet (diagram code): O₂-poor blood' }, 'span')]), greyKey]);
    var modeSeg = h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain({ vi: 'Chọn chế độ', en: 'Choose a mode' }), 'data-role': 'mode' });
    var row = h('div.bc8-row');
    var where = h('div.wk-value', { 'data-role': 'stage' });
    var loopV = h('div.wk-value', { 'data-role': 'circuit' });
    var o2V = h('div.wk-value', { 'data-role': 'oxygen' });
    var countV = h('div.wk-value', { 'data-role': 'count' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(svg);
    wrap.appendChild(names);
    wrap.appendChild(key);
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chế độ', en: 'Mode' }, 'span', 'wk-label'), modeSeg])]));
    wrap.appendChild(row);
    wrap.appendChild(h('div.wk-readout', null, [where, loopV, o2V, countV]));
    wrap.appendChild(msg);

    function setCell(x, y, colour) {
      cell.setAttribute('cx', x); cell.setAttribute('cy', y); dent.setAttribute('cx', x); dent.setAttribute('cy', y);
      if (colour) cell.setAttribute('fill', colour);
    }
    function stopAnim() { if (st.anim) { st.anim.stop = true; st.anim = null; } }
    function glide(from, to) {
      stopAnim();
      var p = model.path(from, to), end = model.pos(to), col = model.cellColour(to);
      var start = model.pos(from); setCell(start.x, start.y, model.cellColour(from));   // quick presses: never keep an older colour
      var raf = root.requestAnimationFrame, still = KL.svg.reducedMotion && KL.svg.reducedMotion();
      if (!raf || still || p.length < 2) { setCell(end.x, end.y, col); return; }
      var total = model.length(p), speed = 300, t0 = null, a = { stop: false };
      st.anim = a;
      /* safety net: if animation frames are paused (background tab), still land on the stop */
      if (root.setTimeout) root.setTimeout(function () { if (st.anim === a) { a.stop = true; st.anim = null; setCell(end.x, end.y, col); } }, total / speed * 1000 + 250);
      function frame(ts) {
        if (a.stop || !svg.isConnected) return;
        if (t0 == null) t0 = ts;
        var d = (ts - t0) / 1000 * speed;
        if (d >= total) { setCell(end.x, end.y, col); st.anim = null; return; }
        var q = model.along(p, d);
        setCell(q.x, q.y, null);
        raf(frame);
      }
      raf(frame);
    }

    function step(guessRich) {
      var from = st.at, to = model.next(from), fb = null;
      if (guessRich != null) {
        var right = guessRich === model.oxygenated(to);
        st.streak = right ? st.streak + 1 : 0;
        /* the run must hold both colours: pressing one button over and over is not guessing */
        if (!right) { st.rich = false; st.poor = false; } else if (guessRich) st.rich = true; else st.poor = true;
        if (from === 'rv') st.known = {};
        st.known[to] = true;
        fb = { right: right, to: to };
        if (st.streak >= 5 && st.rich && st.poor) markDone('guess');
      } else {
        st.walk++;
        if (to === 'lungs') markDone('lungs');
        if (to === 'organs') markDone('organs');
        if (to === 'rv' && st.walk >= STAGES.length) markDone('lap');   // a whole lap walked in watch mode
      }
      if (model.kind(to) === 'chamber' && model.kind(from) !== 'chamber') st.visits++;
      if (to === 'rv') st.laps++;
      st.at = to;
      glide(from, to);
      draw(fb);
    }
    function fresh() { st.walk = 0; st.streak = 0; st.rich = false; st.poor = false; st.known = {}; }
    function reset() { stopAnim(); st.at = 'rv'; st.laps = 0; st.visits = 0; fresh(); var p = model.pos('rv'); setCell(p.x, p.y, model.cellColour('rv')); draw(null); }

    function drawMode() {
      KL.ui.clear(modeSeg);
      [{ v: 'watch', t: { vi: 'Đi theo hồng cầu', en: 'Follow the red cell' } }, { v: 'guess', t: { vi: 'Đoán trước màu', en: 'Guess the colour first' } }].forEach(function (m) {
        modeSeg.appendChild(h('button', { type: 'button', 'data-value': m.v, 'aria-pressed': st.mode === m.v ? 'true' : 'false',
          onclick: function () { if (st.mode !== m.v) { st.mode = m.v; fresh(); } draw(null); } }, bi(m.t)));
      });
    }
    function drawRow() {
      KL.ui.clear(row);
      if (st.mode === 'watch') {
        row.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { step(null); } }, bi({ vi: 'Bước tiếp →', en: 'Next step →' })));
      } else {
        row.appendChild(h('button.wk-btn.bc8-rich', { type: 'button', 'data-role': 'guess-rich', onclick: function () { step(true); } }, bi({ vi: 'Đỏ tươi: giàu O₂', en: 'Bright red: rich in O₂' })));
        row.appendChild(h('button.wk-btn.bc8-poor', { type: 'button', 'data-role': 'guess-poor', onclick: function () { step(false); } }, bi({ vi: 'Đỏ sẫm: nghèo O₂', en: 'Dark red: poor in O₂' })));
      }
      row.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: reset }, bi({ vi: 'Về tâm thất phải', en: 'Back to the right ventricle' })));
    }
    function draw(fb) {
      var s = model.stage(st.at), nx = model.stage(model.next(st.at));
      g.innerHTML = circuit({ hi: st.at, labels: true, known: st.mode === 'guess' ? st.known : null });
      greyKey.hidden = st.mode !== 'guess';
      /* the buttons are drawn anew: keep the keyboard focus on the same one */
      var act = root.document.activeElement, held = act && wrap.contains && wrap.contains(act) ? (act.getAttribute('data-role') || act.getAttribute('data-value')) : null;
      drawMode(); drawRow();
      if (held) { var back = wrap.querySelector('button[data-role="' + held + '"],button[data-value="' + held + '"]'); if (back) back.focus(); }
      KL.ui.clear(where).appendChild(bi({ vi: 'Chặng ' + (s.index + 1) + '/10: ' + s.name.vi, en: 'Stage ' + (s.index + 1) + '/10: ' + s.name.en }));
      KL.ui.clear(loopV).appendChild(bi({ vi: 'Thuộc ' + CIRCUIT_NAME[s.circuit].vi, en: 'Part of the ' + CIRCUIT_NAME[s.circuit].en }));
      KL.ui.clear(o2V).appendChild(bi(s.o2 ? { vi: 'Hồng cầu đỏ tươi: máu giàu O₂', en: 'Red cell bright red: blood rich in O₂' } : { vi: 'Hồng cầu đỏ sẫm: máu nghèo O₂', en: 'Red cell dark red: blood poor in O₂' }));
      KL.ui.clear(countV).appendChild(bi({ vi: 'Số vòng đã đi: ' + st.laps, en: 'Laps done: ' + st.laps }));
      var m;
      if (st.mode === 'guess' && !fb) m = { vi: 'Chặng sau là ' + nx.name.vi + '. Ở đó hồng cầu màu gì? Con bấm một nút để đoán.', en: 'The next stage is the ' + nx.name.en + '. What colour is the red cell there? Press a button to guess.' };
      else if (fb && fb.right) m = { vi: 'Con đoán đúng (' + st.streak + ' lần liền). ' + s.say.vi + (st.mode === 'guess' ? ' Chặng sau: ' + nx.name.vi + '.' : ''), en: 'Right guess (' + st.streak + ' in a row). ' + s.say.en + (st.mode === 'guess' ? ' Next: the ' + nx.name.en + '.' : '') };
      else if (fb) m = { vi: 'Chưa đúng, con xem lại nhé. ' + s.say.vi + ' Chặng sau: ' + nx.name.vi + '.', en: 'Not this time, look again. ' + s.say.en + ' Next: the ' + nx.name.en + '.' };
      else if (st.at === 'rv' && st.laps > 0) m = { vi: 'Xong ' + st.laps + ' vòng, hồng cầu đã về lại tâm thất phải. Con tự đếm xem hồng cầu đã qua tim mấy lượt trong một vòng nhé. ' + s.say.vi, en: st.laps + ' lap(s) done, back at the right ventricle. Count how many times the red cell entered the heart in one lap. ' + s.say.en };
      else m = s.say;
      if (fb && fb.right && st.streak >= 5 && !(st.rich && st.poor)) m = { vi: m.vi + ' Chuỗi đúng cần có cả hai màu, con đoán tiếp nhé.', en: m.en + ' The run needs both colours, so keep guessing.' };
      KL.ui.clear(msg).appendChild(bi(m));
    }
    reset();
    return { destroy: stopAnim };
  }
  redCellTrip.model = model;

  KL.registerWidget('b8-circulation/red-cell-trip', redCellTrip);
})(typeof window !== 'undefined' ? window : globalThis);
