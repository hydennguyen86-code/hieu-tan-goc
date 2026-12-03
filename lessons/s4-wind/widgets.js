/* [Opus] s4-wind widgets: "wind-box" = (1) the box with two chimneys A (left) and B (right): light the candle under one chimney,
 * hold the incense stick over one chimney, and the smoke shows how the air moves (cooler air is drawn DOWN the chimney without
 * the candle, flows across the box, and the warm air rises UP and out of the chimney above the candle); (2) wind levels:
 * calm, light wind, strong wind, storm, with the tree, the leaves and a safety tip.
 * Pure model: KL.widgets['s4-wind/wind-box'].model (no DOM). The drawing helpers boxSvg / sceneSvg / houseSvg / candleSvg return
 * SVG strings, so lesson.js draws its pictures with exactly the same box, tree and house as the lab.
 * Classes for tests: <rect class="chimney chimney-A|chimney-B">, <path class="flame">, <g class="incense" data-side>,
 * <path class="flow flow-in|flow-across|flow-out" data-x1 data-y1 data-x2 data-y2> (air arrows, tip at x2,y2),
 * <path class="smoke-trail">, <circle class="puff">, <g class="tree" data-bend>, <ellipse class="leaf-fly">, <path class="gust">,
 * <path class="rain">, <path class="roof-off">, <path class="branch-down">, <path class="tie-rope">, <rect class="sandbag">.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var RED = '#dc2626', BLUE = '#2563eb';

  /* ---------- the box with two chimneys (natural frame 400 x 270) ---------- */
  var CH = { left: 120, right: 280 };          // chimney centre x
  var NAME = { left: 'A', right: 'B' };        // chimney A is on the left, B on the right
  var CH_HALF = 22, Y_TOP = 50, Y_BOX = 120, Y_BOT = 250, X_L = 40, X_R = 360, Y_ACROSS = 142;
  var LEVELS = [
    { id: 'calm', bend: 0, leaves: 0, gusts: 0,
      label: { vi: 'Lặng gió', en: 'Calm' },
      signs: { vi: 'Lá cây đứng yên, không đung đưa.', en: 'The leaves stay still.' },
      advice: { vi: 'Không có gió nên cây đứng yên. Cây không tự tạo ra gió.', en: 'There is no wind, so the tree stays still. Trees do not make wind.' } },
    { id: 'light', bend: 6, leaves: 2, gusts: 2,
      label: { vi: 'Gió nhẹ', en: 'Light wind' },
      signs: { vi: 'Lá rung rinh, cành nhỏ đung đưa.', en: 'Leaves flutter and small twigs sway.' },
      advice: { vi: 'Gió nhẹ rất có ích, giúp phơi quần áo mau khô, thả diều và làm mát.', en: 'A light wind helps: clothes dry fast, kites fly, you feel cool.' } },
    { id: 'strong', bend: 18, leaves: 5, gusts: 4,
      label: { vi: 'Gió mạnh', en: 'Strong wind' },
      signs: { vi: 'Cành to lắc mạnh, đi ngược gió rất khó.', en: 'Big branches shake hard and walking into the wind is hard.' },
      advice: { vi: 'Con tránh xa cây to và cột điện, không thả diều gần dây điện.', en: 'Keep away from big trees and power poles. No kites near power lines.' } },
    { id: 'storm', bend: 34, leaves: 9, gusts: 6,
      label: { vi: 'Bão', en: 'Storm' },
      signs: { vi: 'Cây gãy đổ, mái nhà bị tốc, mưa rất to.', en: 'Trees break and fall, roofs are torn off, heavy rain.' },
      advice: { vi: 'Con ở trong nhà, tránh xa cửa kính, nghe lời người lớn. Không ra ngoài xem bão.', en: 'Stay indoors, away from glass windows, and listen to adults. Do not go out to watch the storm.' } }
  ];

  /** green ground at y 196..220 with the frame's rounded bottom corners */
  var GROUND = '<path d="M0,196 L400,196 L400,204 A16,16 0 0 1 384,220 L16,220 A16,16 0 0 1 0,204 Z" fill="#86efac"/><path d="M0,196 L400,196" stroke="#15803d" stroke-width="3"/>';
  function f1(v) { return +(+v).toFixed(1); }
  function other(side) { return side === 'left' ? 'right' : 'left'; }
  function side(s) { return s === 'left' || s === 'right' ? s : null; }
  function onCircle(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return { x: f1(cx + r * Math.cos(a)), y: f1(cy + r * Math.sin(a)) }; }

  /** How the air moves when the candle burns under `hotSide` ('left' | 'right' | null = no candle).
   *  up: the chimney where warm air rises out; down: the chimney where cooler air comes in; inside: direction across the box. */
  function flow(hotSide) {
    var h = side(hotSide);
    if (!h) return { hot: null, up: null, down: null, inside: null, moving: false };
    return { hot: h, up: h, down: other(h), upName: NAME[h], downName: NAME[other(h)], inside: h === 'left' ? 'toLeft' : 'toRight', moving: true };
  }
  /** Where the incense smoke goes: 'through' (drawn down the cold chimney, out of the hot one), 'up-fast' (held over the
   *  hot chimney: carried straight up by the warm air), 'drift' (no candle: the smoke just rises slowly from the stick). */
  function smoke(hotSide, incenseSide) {
    var h = side(hotSide), i = side(incenseSide);
    if (!h || !i) return 'drift';
    return i === h ? 'up-fast' : 'through';
  }
  function tipOf(incenseSide) { var c = CH[incenseSide]; return { x: c + 10, y: 40 }; }
  /** The smoke's path as points in the 400 x 270 frame (first point = tip of the incense stick). */
  function route(hotSide, incenseSide) {
    var i = side(incenseSide) || 'right', t = tipOf(i), how = smoke(hotSide, i);
    if (how === 'through') {
      var c = CH[i], h = CH[hotSide];
      return [t, { x: c, y: 58 }, { x: c, y: Y_ACROSS }, { x: h, y: Y_ACROSS }, { x: h, y: 40 }, { x: h, y: 4 }];
    }
    if (how === 'up-fast') return [t, { x: t.x - 4, y: 22 }, { x: t.x - 8, y: 2 }];
    return [t, { x: t.x + 8, y: 30 }, { x: t.x + 2, y: 20 }, { x: t.x + 10, y: 10 }, { x: t.x + 4, y: 0 }];
  }
  /** Air arrows for the box (none without a candle). Each: { role: 'in'|'across'|'out', x1, y1, x2, y2 } (tip at x2, y2). */
  function arrows(hotSide) {
    var h = side(hotSide);
    if (!h) return [];
    var hx = CH[h], cx = CH[other(h)];
    return [
      { role: 'in', x1: cx, y1: 62, x2: cx, y2: 110 },
      { role: 'across', x1: f1(cx + (hx - cx) * 0.11), y1: Y_ACROSS, x2: f1(hx + (cx - hx) * 0.19), y2: Y_ACROSS },
      { role: 'out', x1: hx, y1: 152, x2: hx, y2: 16 }
    ];
  }
  /** Point at fraction f (0..1) along a polyline. */
  function pointAt(pts, f) {
    var lens = [], total = 0;
    for (var i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); lens.push(d); total += d; }
    var goal = Math.max(0, Math.min(1, f)) * total;
    for (var k = 0; k < lens.length; k++) {
      if (goal <= lens[k] || k === lens.length - 1) {
        var u = lens[k] ? Math.min(1, goal / lens[k]) : 0;
        return { x: f1(pts[k].x + (pts[k + 1].x - pts[k].x) * u), y: f1(pts[k].y + (pts[k + 1].y - pts[k].y) * u) };
      }
      goal -= lens[k];
    }
    return pts[pts.length - 1];
  }
  /** Speed of the smoke along its path (part of the path per second). */
  function speed(how) { return how === 'through' ? 0.13 : how === 'up-fast' ? 0.45 : 0.1; }
  /** Wind level 0..3 (calm, light wind, strong wind, storm): labels, signs, safety advice and how the tree is drawn. */
  function windLevel(n) {
    var k = Math.max(0, Math.min(3, Math.round(+n || 0))), L = LEVELS[k];
    return { n: k, id: L.id, label: L.label, signs: L.signs, advice: L.advice, bend: L.bend, leaves: L.leaves, gusts: L.gusts,
      helpful: k === 1, danger: k >= 2, storm: k === 3, stayIndoors: k === 3 };
  }

  /* ---------- drawings (strings) ---------- */
  function farrow(a, color, w, cls) {
    var ang = Math.atan2(a.y2 - a.y1, a.x2 - a.x1), L = 14;
    var hx = f1(a.x2 - L * Math.cos(ang - 0.5)), hy = f1(a.y2 - L * Math.sin(ang - 0.5)), kx = f1(a.x2 - L * Math.cos(ang + 0.5)), ky = f1(a.y2 - L * Math.sin(ang + 0.5));
    return '<path class="' + cls + '" data-x1="' + a.x1 + '" data-y1="' + a.y1 + '" data-x2="' + a.x2 + '" data-y2="' + a.y2 + '" d="M' + a.x1 + ',' + a.y1 + ' L' + a.x2 + ',' + a.y2 +
      ' M' + hx + ',' + hy + ' L' + a.x2 + ',' + a.y2 + ' L' + kx + ',' + ky + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** A candle standing on y (wick top at y - 46k). Lit: a flame (class "flame"). Same shape as in s4-air. */
  function candleSvg(x, y, lit, k) {
    k = k || 1;
    var top = y - 46 * k, s = '<g class="candle"><rect x="' + f1(x - 11 * k) + '" y="' + f1(top) + '" width="' + f1(22 * k) + '" height="' + f1(46 * k) + '" rx="3" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>' +
      '<path d="M' + x + ',' + f1(top) + ' L' + x + ',' + f1(top - 7 * k) + '" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
    if (lit) {
      var b = top - 5 * k;
      s += '<path class="flame" d="M' + x + ',' + f1(b - 30 * k) + ' C' + f1(x + 13 * k) + ',' + f1(b - 12 * k) + ' ' + f1(x + 11 * k) + ',' + f1(b) + ' ' + x + ',' + f1(b) + ' C' + f1(x - 11 * k) + ',' + f1(b) + ' ' + f1(x - 13 * k) + ',' + f1(b - 12 * k) + ' ' + x + ',' + f1(b - 30 * k) +
        ' Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
        '<path d="M' + x + ',' + f1(b - 16 * k) + ' C' + f1(x + 6 * k) + ',' + f1(b - 7 * k) + ' ' + f1(x + 5 * k) + ',' + f1(b - 2 * k) + ' ' + x + ',' + f1(b - 2 * k) + ' C' + f1(x - 5 * k) + ',' + f1(b - 2 * k) + ' ' + f1(x - 6 * k) + ',' + f1(b - 7 * k) + ' ' + x + ',' + f1(b - 16 * k) + ' Z" fill="#fde047"/>';
    }
    return s + '</g>';
  }
  function incenseSvg(incenseSide) {
    var t = tipOf(incenseSide);
    return '<g class="incense" data-side="' + incenseSide + '"><path d="M' + t.x + ',' + t.y + ' L' + (t.x + 58) + ',' + (t.y - 34) + '" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (t.x + 30) + ',' + (t.y - 16) + ' L' + (t.x + 58) + ',' + (t.y - 34) + '" stroke="#b91c1c" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="' + t.x + '" cy="' + t.y + '" r="4.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/></g>';
  }
  function puffSvg(x, y, r, op) { return '<circle class="puff" cx="' + x + '" cy="' + y + '" r="' + (r || 6) + '" fill="#94a3b8" fill-opacity="' + (op == null ? 0.75 : op) + '"/>'; }
  /** The box experiment as SVG markup in a 400 x 270 frame.
   *  hotSide: candle lit under 'left' (A) / 'right' (B), or null; opts: { candleAt: where an unlit candle stands, incense: 'left'|'right'|null,
   *  arrows: draw air arrows, smoke: 'trail' (the whole path) | 'start' (a short wisp at the stick only) | null, labels: draw the letters A and B } */
  function boxSvg(hotSide, opts) {
    opts = opts || {};
    var h = side(hotSide), s = '';
    // the box: wooden frame, glass front
    s += '<rect class="box" x="' + X_L + '" y="' + Y_BOX + '" width="' + (X_R - X_L) + '" height="' + (Y_BOT - Y_BOX) + '" rx="6" fill="#f0f9ff" stroke="#92400e" stroke-width="6"/>';
    ['left', 'right'].forEach(function (k) {
      var c = CH[k];
      s += '<rect class="chimney chimney-' + NAME[k] + '" x="' + (c - CH_HALF) + '" y="' + Y_TOP + '" width="' + 2 * CH_HALF + '" height="' + (Y_BOX - Y_TOP + 3) + '" fill="#f0f9ff" stroke="#475569" stroke-width="4"/>';
      s += '<rect x="' + (c - CH_HALF + 2) + '" y="' + (Y_BOX - 5) + '" width="' + (2 * CH_HALF - 4) + '" height="10" fill="#f0f9ff"/>';   // the hole in the lid
      if (opts.labels) s += KL.svg.t(k === 'left' ? c - 46 : c + 46, 96, NAME[k], NAME[k], { size: 28, weight: 800, fill: '#334155' });
    });
    var at = h || side(opts.candleAt);
    if (at) s += candleSvg(CH[at], Y_BOT - 4, !!h, 1);
    var inc = side(opts.incense);
    if (opts.smoke === 'trail' && inc) {
      var pts = route(h, inc);
      s += '<path class="smoke-trail" d="M' + pts.map(function (p) { return p.x + ',' + p.y; }).join(' L') + '" fill="none" stroke="#94a3b8" stroke-opacity="0.55" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (opts.smoke === 'start' && inc) {
      var t = tipOf(inc);
      s += puffSvg(t.x + 6, t.y - 6, 8, 0.8) + puffSvg(t.x - 6, t.y - 2, 7, 0.7) + puffSvg(t.x + 2, t.y + 6, 6, 0.6);
    }
    if (inc) s += incenseSvg(inc);
    if (opts.arrows && h) arrows(h).forEach(function (a) { s += farrow(a, a.role === 'out' ? RED : BLUE, 6, 'flow flow-' + a.role); });
    return s;
  }

  /** A scene for wind level n (0..3) in a 400 x 220 frame: sky, ground, a tree bent by the wind (wind blows left to right), a house. */
  function sceneSvg(n) {
    var L = windLevel(n), s = '';
    var sky = L.storm ? '#94a3b8' : L.n === 2 ? '#cbd5e1' : '#e0f2fe';
    s += '<rect x="0" y="0" width="400" height="220" rx="16" fill="' + sky + '"/>' + GROUND;
    if (L.n <= 1) s += '<circle class="sun" cx="40" cy="40" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>';
    else s += '<path d="M14,52 q0,-20 22,-18 q8,-18 30,-10 q20,-6 26,12 q16,2 14,16 Z" fill="' + (L.storm ? '#475569' : '#e2e8f0') + '" stroke="#64748b" stroke-width="2"/>';
    // gusts: wind lines blowing from the left
    var G = [[14, 92, 70], [20, 128, 60], [150, 30, 60], [176, 150, 54], [10, 172, 56], [150, 62, 46]];
    for (var g = 0; g < L.gusts; g++) {
      var q = G[g];
      s += '<path class="gust" d="M' + q[0] + ',' + q[1] + ' l' + q[2] + ',0 q12,0 12,-8" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>';
    }
    // the tree: trunk bends to the right by `bend` degrees
    var bx = 110, by = 196, top = onCircle(bx, by, 100, L.bend);
    s += '<g class="tree" data-bend="' + L.bend + '">';
    s += '<path d="M' + (bx - 9) + ',' + by + ' Q' + (bx - 4) + ',' + (by - 50) + ' ' + top.x + ',' + top.y + ' Q' + (bx + 6) + ',' + (by - 50) + ' ' + (bx + 9) + ',' + by + ' Z" fill="#92400e" stroke="#78350f" stroke-width="3"/>';
    var c1 = onCircle(bx, by, 108, L.bend * 1.1), c2 = onCircle(bx, by, 86, L.bend * 1.25 - 14), c3 = onCircle(bx, by, 86, L.bend * 1.25 + 14);
    [[c2, 30], [c3, 30], [c1, 36]].forEach(function (c) { s += '<circle class="crown" cx="' + c[0].x + '" cy="' + c[0].y + '" r="' + c[1] + '" fill="#22c55e" stroke="#15803d" stroke-width="3"/>'; });
    s += '</g>';
    if (L.storm) s += '<path class="branch-down" d="M150,192 L206,184 M176,188 L188,174 M190,186 L204,176" fill="none" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="190" cy="176" r="9" fill="#22c55e" stroke="#15803d" stroke-width="2"/><circle cx="206" cy="180" r="8" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    // flying leaves, to the right of the crown
    var LF = [[196, 96], [214, 120], [236, 84], [226, 150], [256, 112], [190, 140], [250, 80], [270, 140], [212, 66]];
    for (var i = 0; i < L.leaves; i++) {
      var p = LF[i];
      s += '<ellipse class="leaf-fly" cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="4" transform="rotate(' + (i * 47 % 180) + ' ' + p[0] + ' ' + p[1] + ')" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>';
    }
    // the house; in a storm its roof sheet is torn off
    s += '<rect x="262" y="140" width="104" height="56" fill="#fde68a" stroke="#92400e" stroke-width="3"/><rect x="300" y="160" width="26" height="36" fill="#a16207"/>';
    if (L.storm) {
      s += '<path d="M252,142 L314,104 L314,142 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>';
      s += '<path d="M314,104 L376,142" stroke="#7f1d1d" stroke-width="3" stroke-dasharray="6 5"/>';
      s += '<path class="roof-off" d="M334,74 L384,90 L378,104 L328,88 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>';
      for (var r = 0; r < 12; r++) { var rx = 30 + r * 31, ry = 70 + (r * 37) % 90; s += '<path class="rain" d="M' + rx + ',' + ry + ' l10,18" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>'; }
    } else s += '<path d="M252,142 L314,104 L376,142 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>';
    return s;
  }

  /** A house ready for a storm: the roof tied down with 4 ropes to stakes and weighed down with 3 sandbags.
   *  Drawn with its ground at y, centred on cx (about 180 wide). */
  function houseSvg(cx, y) {
    var s = '';
    s += '<rect x="' + (cx - 60) + '" y="' + (y - 64) + '" width="120" height="64" fill="#fde68a" stroke="#92400e" stroke-width="3"/>';
    s += '<rect x="' + (cx - 14) + '" y="' + (y - 42) + '" width="28" height="42" fill="#a16207"/>';
    s += '<rect x="' + (cx - 48) + '" y="' + (y - 50) + '" width="22" height="20" fill="#bae6fd" stroke="#92400e" stroke-width="2"/><rect x="' + (cx + 26) + '" y="' + (y - 50) + '" width="22" height="20" fill="#bae6fd" stroke="#92400e" stroke-width="2"/>';
    s += '<path d="M' + (cx - 74) + ',' + (y - 62) + ' L' + cx + ',' + (y - 110) + ' L' + (cx + 74) + ',' + (y - 62) + ' Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>';
    // 3 sandbags on the roof
    [[-38, -78], [0, -100], [38, -78]].forEach(function (b) {
      s += '<rect class="sandbag" x="' + (cx + b[0] - 13) + '" y="' + (y + b[1] - 8) + '" width="26" height="16" rx="6" fill="#d6d3d1" stroke="#57534e" stroke-width="2.5"/>';
    });
    // 4 ropes from the roof to stakes in the ground
    [[-60, -70, -96], [-30, -88, -86], [30, -88, 86], [60, -70, 96]].forEach(function (r) {
      s += '<path class="tie-rope" d="M' + (cx + r[0]) + ',' + (y + r[1]) + ' L' + (cx + r[2]) + ',' + (y - 2) + '" stroke="#1e293b" stroke-width="3"/>';
      s += '<path d="M' + (cx + r[2]) + ',' + (y - 6) + ' L' + (cx + r[2]) + ',' + (y + 8) + '" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>';
    });
    return s;
  }

  var model = {
    CHIMNEY: NAME,
    CH_X: CH,
    flow: flow,
    smoke: smoke,
    route: route,
    arrows: arrows,
    pointAt: pointAt,
    speed: speed,
    windLevel: windLevel,
    LEVELS: LEVELS.length,
    boxSvg: boxSvg,
    sceneSvg: sceneSvg,
    houseSvg: houseSvg,
    GROUND: GROUND,
    candleSvg: candleSvg
  };

  /* ---------- the lab ---------- */
  function windBox(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'box', candle: 'left', lit: false, incense: 'right', level: 1, wasLit: false };
    KL.ui.addStyle('s4-wind', '.wind4-lab .wk-seg button{min-height:46px}.wind4-pane[hidden]{display:none}.wind4-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.wind4-row .wk-btn{min-height:48px;font-size:1rem}.wind4-row .wk-btn[aria-pressed="true"]{outline:3px solid #2563eb;outline-offset:1px}');
    var wrap = h('div.wind4-lab');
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
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function g(markup) { var n = el('g'); n.innerHTML = markup; return n; }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phần', en: 'Choose a part' }, [
      { value: 'box', label: { vi: 'Hộp hai ống', en: 'Two-chimney box' } },
      { value: 'level', label: { vi: 'Mức gió', en: 'Wind levels' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); })]));

    /* ---------- BOX ---------- */
    var boxPane = h('div.wind4-pane');
    var boxSvgEl = S.create(400, 270, { alt: { vi: 'Hộp kín có hai ống A và B, một cây nến và một que hương', en: 'A closed box with two chimneys A and B, a candle and an incense stick' } });
    var scene = el('g'), puffs = el('g');
    boxSvgEl.appendChild(scene); boxSvgEl.appendChild(puffs);
    var bLitA = btn('light-left', { vi: 'Thắp nến ở ống A', en: 'Light the candle under A' }, function () { st.candle = 'left'; st.lit = true; st.wasLit = true; drawBox('light'); });
    var bLitB = btn('light-right', { vi: 'Thắp nến ở ống B', en: 'Light the candle under B' }, function () { st.candle = 'right'; st.lit = true; st.wasLit = true; drawBox('light'); });
    var bOut = btn('blow-out', { vi: 'Tắt nến', en: 'Blow out the candle' }, function () { var was = st.lit; st.lit = false; drawBox(was ? 'out' : null); });
    var bIncA = btn('incense-left', { vi: 'Hương ở ống A', en: 'Incense at A' }, function () { st.incense = 'left'; drawBox('incense'); });
    var bIncB = btn('incense-right', { vi: 'Hương ở ống B', en: 'Incense at B' }, function () { st.incense = 'right'; drawBox('incense'); });
    var boxOut = h('div.wk-readout', { 'data-role': 'box-out' });
    var boxMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    boxPane.appendChild(boxSvgEl);
    boxPane.appendChild(h('div.wind4-row', null, [bLitA, bLitB, bOut]));
    boxPane.appendChild(h('div.wind4-row', null, [bIncA, bIncB]));
    boxPane.appendChild(boxOut); boxPane.appendChild(boxMsg);

    var N_PUFF = 12, puffEls = [], curRoute = null, curSpeed = 0.1, clock = 0;
    for (var i = 0; i < N_PUFF; i++) {
      var c = el('circle', { class: 'puff', r: 6, fill: '#94a3b8', 'fill-opacity': 0.7 });
      puffs.appendChild(c); puffEls.push(c);
    }
    function placePuffs() {
      if (!curRoute) return;
      puffEls.forEach(function (c, k) {
        var f = ((k / N_PUFF) + clock * curSpeed) % 1, p = pointAt(curRoute, f);
        c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
        c.setAttribute('r', (4 + 5 * f).toFixed(1));
        c.setAttribute('fill-opacity', (0.8 * (1 - f * 0.7)).toFixed(2));
      });
    }
    function drawBox(action) {
      var hot = st.lit ? st.candle : null, fl = flow(hot), how = smoke(hot, st.incense);
      S.clear(scene);
      scene.appendChild(g(boxSvg(hot, { candleAt: st.candle, incense: st.incense, arrows: true, labels: true })));
      curRoute = route(hot, st.incense); curSpeed = speed(how);
      placePuffs();
      bLitA.setAttribute('aria-pressed', st.lit && st.candle === 'left' ? 'true' : 'false');
      bLitB.setAttribute('aria-pressed', st.lit && st.candle === 'right' ? 'true' : 'false');
      bOut.disabled = !st.lit;
      bIncA.setAttribute('aria-pressed', st.incense === 'left' ? 'true' : 'false');
      bIncB.setAttribute('aria-pressed', st.incense === 'right' ? 'true' : 'false');
      KL.ui.clear(boxOut);
      boxOut.appendChild(bi(st.lit ? { vi: 'Nến: cháy dưới ống ' + NAME[st.candle], en: 'Candle: burning under ' + NAME[st.candle] } : { vi: 'Nến: chưa cháy', en: 'Candle: not lit' }, 'span', 'wk-value'));
      var where = how === 'through' ? { vi: 'Khói: vào ống ' + fl.downName + ', ra ống ' + fl.upName, en: 'Smoke: in at ' + fl.downName + ', out at ' + fl.upName }
        : how === 'up-fast' ? { vi: 'Khói: bay vọt lên', en: 'Smoke: shoots up' } : { vi: 'Khói: bay lên từ từ', en: 'Smoke: rises slowly' };
      boxOut.appendChild(bi(where, 'span', 'wk-value'));
      var msg;
      if (how === 'through') msg = { vi: 'Nến làm không khí ở ống ' + fl.upName + ' nóng lên và bay lên. Không khí lạnh hơn tràn vào ống ' + fl.downName + ' để thế chỗ, kéo khói hương theo.',
        en: 'The candle warms the air in ' + fl.upName + ', and the warm air rises. Cooler air flows in through ' + fl.downName + ' to take its place, and the smoke goes with it.' };
      else if (how === 'up-fast') msg = { vi: 'Hương ở ngay trên ống có nến. Không khí nóng bay lên cuốn khói vọt lên theo, nên khói không vào hộp.', en: 'The incense is right above the candle\'s chimney. The rising warm air carries the smoke straight up; it does not go into the box.' };
      else if (action === 'out') msg = { vi: 'Tắt nến thì không khí trong hộp không chuyển động nữa. Khói hương chỉ bay lên từ từ, không bị hút vào ống.', en: 'With the candle out, the air in the box stops moving. The smoke only rises slowly and is not drawn into the chimney.' };
      else msg = { vi: 'Nến chưa cháy. Con thử thắp nến ở một ống rồi xem khói hương đi đâu nhé.', en: 'The candle is not lit. Light it under one chimney and watch where the smoke goes.' };
      KL.ui.clear(boxMsg).appendChild(bi(msg));
      if (how === 'through' && hot === 'left') ctx.done('light-a');
      if (how === 'through' && hot === 'right') ctx.done('light-b');
      if (action === 'out' && st.wasLit) ctx.done('no-candle');
    }

    /* ---------- WIND LEVELS ---------- */
    var levPane = h('div.wind4-pane');
    var levSvg = S.create(400, 220, { alt: { vi: 'Cái cây và ngôi nhà trong gió', en: 'A tree and a house in the wind' } });
    var levOut = h('div.wk-readout', { 'data-role': 'level-out' });
    var levMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'level-msg' });
    var levBtns = [0, 1, 2, 3].map(function (n) {
      return btn('level-' + n, windLevel(n).label, function () { st.level = n; drawLevel(); });
    });
    levPane.appendChild(levSvg);
    levPane.appendChild(h('div.wind4-row', null, levBtns));
    levPane.appendChild(levOut); levPane.appendChild(levMsg);
    function drawLevel() {
      var L = windLevel(st.level);
      S.clear(levSvg); levSvg.appendChild(g(sceneSvg(L.n)));
      levBtns.forEach(function (b, n) { b.setAttribute('aria-pressed', n === L.n ? 'true' : 'false'); });
      KL.ui.clear(levOut);
      levOut.appendChild(bi(L.label, 'span', 'wk-value'));
      levOut.appendChild(bi(L.signs, 'span', 'wk-value'));
      KL.ui.clear(levMsg).appendChild(bi(L.advice));
      if (L.storm) ctx.done('storm');
    }

    wrap.appendChild(boxPane); wrap.appendChild(levPane);
    function show() {
      boxPane.hidden = st.view !== 'box'; levPane.hidden = st.view !== 'level';
      if (st.view === 'box') drawBox(); else drawLevel();
    }
    show();
    var still = S.reducedMotion();
    var stop = S.animate(host, function (dt) { if (still || st.view !== 'box') return; clock += dt; placePuffs(); });
    return { destroy: function () { stop(); } };
  }
  windBox.model = model;

  KL.registerWidget('s4-wind/wind-box', windBox);
})(typeof window !== 'undefined' ? window : globalThis);
