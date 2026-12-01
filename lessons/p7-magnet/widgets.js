/* p7-magnet widgets (KHTN 7 KNTT, Bai 18-19).
 *
 * "p7-magnet/lab" (explore), three modes:
 *   force   - two bar magnets on a line. Flip the right bar, slide the gap; the two force arrows are always equal and opposite.
 *   compass - a compass the child DRAGS (mouse, touch, arrow keys) around a bar magnet. No arrows are drawn for the child:
 *             the child leaves their own marks and builds the field picture. An optional Earth field (pointing up the page = north)
 *             adds to the bar's field, so far from the bar the needle goes back to north.
 *   filings - iron filings on a card over the bar: tap the card to align them (stage 0 random, 1 rough, 2 aligned), then
 *             optionally draw the traced field lines (they leave N, enter S, are closed through the bar, never cross).
 * "p7-magnet/materials" (why): hold a magnet to eight everyday objects; steel and iron are attracted, aluminium, copper, plastic, wood are not.
 * "p7-magnet/fieldmap" (why, figure): field lines of the bar with arrows and "dense = strong" labels.
 * "p7-magnet/earth" (why): Earth as a bar magnet (S end of the magnet near geographic north); a compass at a chosen latitude.
 *
 * The pure geometry lives in KL.widgets['p7-magnet/lab'].model (tests/p7-magnet.test.js).
 * The bar field is the field of two opposite point poles at the ends of the bar: right for the outside of the bar,
 * wrong inside it (the figure draws a dashed return path there). Force and field numbers are illustrative indices.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MIDDLE = { x: 320, y: 160 };
  var HALF_LENGTH = 70;
  var BAR = { x0: 250, x1: 390, y0: 138, y1: 182 };
  var W = 640, H = 320;
  var BAR_SCALE = 32000;          // bar field in units where the Earth field has size 1 (illustrative)
  var EARTH = 1;
  var INK = '#172554', SOUTH = '#1d4ed8', NORTH = '#b91c1c';
  var DEG = 180 / Math.PI;

  // Two opposite point poles model the OUTSIDE of a bar magnet. N is on the right unless flipped.
  function fieldAt(x, y, flipped) {
    var leftX = MIDDLE.x - HALF_LENGTH;
    var rightX = MIDDLE.x + HALF_LENGTH;
    var dy = y - MIDDLE.y;
    var leftDistance = Math.hypot(x - leftX, dy);
    var rightDistance = Math.hypot(x - rightX, dy);
    var leftWeight = 1 / Math.pow(Math.max(leftDistance, 1), 3);
    var rightWeight = 1 / Math.pow(Math.max(rightDistance, 1), 3);
    var sign = flipped ? -1 : 1;
    return {
      x: sign * ((x - rightX) * rightWeight - (x - leftX) * leftWeight),
      y: sign * dy * (rightWeight - leftWeight)
    };
  }

  // Equal and opposite forces on the two bars. Length is a visual index, not a measurement.
  function forcePair(samePole, gap) {
    var size = 12 + 35 * Math.pow(60 / gap, 2);
    var sign = samePole ? -1 : 1;
    return { left: sign * size, right: -sign * size };
  }

  /** Total field at a point in screen coordinates (y down). Earth points up the page = geographic north. */
  function totalField(x, y, flipped, earthOn) {
    var b = fieldAt(x, y, flipped);
    return { x: BAR_SCALE * b.x, y: BAR_SCALE * b.y - (earthOn ? EARTH : 0) };
  }
  /** Direction the N end of a compass points, in degrees on the screen (0 = right, 90 = down, -90 = up = north). */
  function needleAngle(x, y, flipped, earthOn) {
    var v = totalField(x, y, flipped, earthOn);
    if (!earthOn && Math.hypot(v.x, v.y) === 0) return -90;
    return Math.atan2(v.y, v.x) * DEG;
  }
  /** Size of the bar's own field relative to the Earth field (Earth = 1). */
  function barStrength(x, y) { var b = fieldAt(x, y, false); return BAR_SCALE * Math.hypot(b.x, b.y); }

  var WORDS = [
    { vi: 'sang phải', en: 'to the right' }, { vi: 'chéo xuống phải', en: 'down and to the right' },
    { vi: 'xuống dưới', en: 'downwards' }, { vi: 'chéo xuống trái', en: 'down and to the left' },
    { vi: 'sang trái', en: 'to the left' }, { vi: 'chéo lên trái', en: 'up and to the left' },
    { vi: 'lên trên', en: 'upwards' }, { vi: 'chéo lên phải', en: 'up and to the right' }
  ];
  function headingWord(deg) {
    var d = ((deg % 360) + 360) % 360;
    return WORDS[Math.round(d / 45) % 8];
  }
  function strengthWord(s) {
    if (s > 2.5) return { vi: 'mạnh', en: 'strong' };
    if (s > 0.6) return { vi: 'vừa', en: 'moderate' };
    return { vi: 'yếu', en: 'weak' };
  }

  function insideBar(x, y, pad) {
    pad = pad || 0;
    return x >= BAR.x0 - pad && x <= BAR.x1 + pad && y >= BAR.y0 - pad && y <= BAR.y1 + pad;
  }

  /** Field line through (x0, y0): traced both ways until it reaches a pole (or leaves the picture). Returned from N to S. */
  function traceLine(x0, y0, flipped) {
    var nPole = { x: MIDDLE.x + (flipped ? -1 : 1) * HALF_LENGTH, y: MIDDLE.y };
    var sPole = { x: MIDDLE.x + (flipped ? 1 : -1) * HALF_LENGTH, y: MIDDLE.y };
    function walk(dir, target) {
      var pts = [], x = x0, y = y0;
      for (var i = 0; i < 900; i++) {
        var dist = Math.hypot(x - target.x, y - target.y);
        if (dist < 6) { pts.push({ x: target.x, y: target.y }); break; }
        if (x < 2 || x > W - 2 || y < 2 || y > H - 2) break;
        var step = Math.max(1.5, Math.min(5, 0.35 * dist));
        var b = fieldAt(x, y, flipped), l = Math.hypot(b.x, b.y) || 1;
        var mx = x + dir * step * 0.5 * b.x / l, my = y + dir * step * 0.5 * b.y / l;   // midpoint (RK2)
        var m = fieldAt(mx, my, flipped), ml = Math.hypot(m.x, m.y) || 1;
        x += dir * step * m.x / ml; y += dir * step * m.y / ml;
        pts.push({ x: x, y: y });
      }
      return pts;
    }
    var fwd = walk(1, sPole), back = walk(-1, nPole);
    return back.reverse().concat([{ x: x0, y: y0 }], fwd);
  }

  /** Field lines of the bar: seeds on a ring around the N pole, mirrored above/below the axis. */
  function fieldLines(flipped) {
    var angles = [0, 28, 56, 84, 112, 140], out = [];
    var nx = MIDDLE.x + (flipped ? -1 : 1) * HALF_LENGTH;
    angles.forEach(function (a) {
      [1, -1].forEach(function (sg) {
        if (a === 0 && sg === -1) return;
        var rad = a * sg / DEG, dirx = flipped ? -1 : 1;
        var sx = nx + dirx * 26 * Math.cos(rad), sy = MIDDLE.y - 26 * Math.sin(rad);
        if (insideBar(sx, sy, 2)) return;
        out.push(traceLine(sx, sy, flipped));
      });
    });
    return out;
  }

  /** Orientation (deg, line direction) of one iron filing. stage 0 = random, 1 = rough, 2 = aligned along the field. */
  function filingAngle(x, y, flipped, stage, index) {
    var s = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
    var rnd = s - Math.floor(s);
    var field = Math.atan2(fieldAt(x, y, flipped).y, fieldAt(x, y, flipped).x) * DEG;
    if (stage <= 0) return rnd * 180;
    if (stage === 1) return field + (rnd - 0.5) * 70;
    return field;
  }

  // ---- Earth as a bar magnet (side view). lat in degrees, north positive. Coordinates are maths (y up). ----
  /** Unit direction of the N end of a compass at latitude lat on a dipole field whose S end is at the geographic north. */
  function dipoleNeedle(lat) {
    var a = lat / DEG, ux = Math.cos(a), uy = Math.sin(a), nx = -Math.sin(a), ny = Math.cos(a);
    var fx = Math.cos(a) * nx - 2 * Math.sin(a) * ux, fy = Math.cos(a) * ny - 2 * Math.sin(a) * uy;
    var l = Math.hypot(fx, fy);
    return { x: fx / l, y: fy / l };
  }
  /** Angle of the needle below the horizontal (dip): 0 at the equator, 90 near the poles. Positive = pointing into the ground (north). */
  function dip(lat) { return Math.atan(2 * Math.tan(lat / DEG)) * DEG; }

  var OBJECTS = [
    { id: 'clip', vi: 'Kẹp giấy thép', en: 'Steel paper clip', magnetic: true, why: { vi: 'Thép chứa sắt nên là vật liệu từ. Riêng inox (thép không gỉ), nhiều loại hút rất yếu hoặc không hút.', en: 'Steel contains iron: a magnetic material. Stainless steel is the exception: many kinds are only weakly attracted or not at all.' } },
    { id: 'can-soda', vi: 'Lon nước ngọt', en: 'Soft-drink can', magnetic: false, why: { vi: 'Lon làm bằng nhôm, nhôm không phải vật liệu từ.', en: 'The can is aluminium, which is not a magnetic material.' } },
    { id: 'nail', vi: 'Đinh sắt', en: 'Iron nail', magnetic: true, why: { vi: 'Sắt là vật liệu từ điển hình.', en: 'Iron is the classic magnetic material.' } },
    { id: 'wire', vi: 'Dây đồng', en: 'Copper wire', magnetic: false, why: { vi: 'Đồng không bị nam châm hút rõ dù dẫn điện rất tốt.', en: 'Copper is not noticeably attracted, even though it conducts well.' } },
    { id: 'can-food', vi: 'Lon đồ hộp', en: 'Tin food can', magnetic: true, why: { vi: 'Lon đồ hộp là thép mạ thiếc nên bị hút.', en: 'A food can is tin-plated steel, so it is attracted.' } },
    { id: 'ruler', vi: 'Thước nhựa', en: 'Plastic ruler', magnetic: false, why: { vi: 'Nhựa không phải vật liệu từ.', en: 'Plastic is not a magnetic material.' } },
    { id: 'foil', vi: 'Lá nhôm', en: 'Aluminium foil', magnetic: false, why: { vi: 'Nhôm không bị hút rõ, nên nam châm không nhặt được lá nhôm.', en: 'Aluminium is not noticeably attracted, so a magnet cannot lift foil.' } },
    { id: 'stick', vi: 'Que tăm gỗ', en: 'Wooden toothpick', magnetic: false, why: { vi: 'Gỗ không phải vật liệu từ.', en: 'Wood is not a magnetic material.' } }
  ];

  var model = {
    forcePair: forcePair, fieldAt: fieldAt, totalField: totalField, needleAngle: needleAngle, barStrength: barStrength,
    traceLine: traceLine, fieldLines: fieldLines, filingAngle: filingAngle, headingWord: headingWord, strengthWord: strengthWord,
    insideBar: insideBar, dipoleNeedle: dipoleNeedle, dip: dip, objects: OBJECTS, BAR: BAR, MIDDLE: MIDDLE, HALF_LENGTH: HALF_LENGTH
  };

  function barRects(scene, x, y, width, reverse, S, el) {
    var labels = reverse ? ['N', 'S'] : ['S', 'N'];
    labels.forEach(function (letter, i) {
      var start = x + i * width / 2;
      scene.appendChild(el('rect', { x: start, y: y, width: width / 2, height: 44, rx: 3, fill: letter === 'N' ? NORTH : SOUTH }));
      scene.appendChild(S.biText(start + width / 4, y + 29, letter, { size: 21, fill: '#fff', weight: 800 }));
    });
  }

  function pathOf(pts) {
    return pts.map(function (p, i) { return (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1); }).join('');
  }

  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    var st = {
      mode: 'force', samePole: false, gap: 126, flipped: false, earth: false, stage: 0, lines: false,
      cx: 505, cy: 160, marks: [], cells: {}, seenForce: {}, observation: { vi: '', en: '' }
    };
    var svg = S.create(W, H, { alt: { vi: 'Bàn thử nam châm, la bàn và mạt sắt', en: 'Magnet, compass and iron filings lab' } });
    var forceHead = S.arrowMarker(svg, SOUTH, { size: 10 });
    var fieldHead = S.arrowMarker(svg, '#64748b', { size: 7 });
    var lineHead = S.arrowMarker(svg, '#0f766e', { size: 9 });
    var scene = el('g');
    svg.appendChild(scene);

    KL.ui.addStyle('p7-magnet', '.mg-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0;align-items:center}.mg-controls button{min-height:44px}.mg-controls .wk-group{min-width:200px}');
    function button(role, value, label, handler) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, 'data-value': value, onclick: handler }, bi(label));
    }
    function pressed(control, on) { control.setAttribute('aria-pressed', String(on)); }

    // ---- controls ----
    var modeForce = button('mode', 'force', { vi: 'Hút và đẩy', en: 'Push and pull' }, function () { st.mode = 'force'; draw(); });
    var modeCompass = button('mode', 'compass', { vi: 'La bàn dò từ trường', en: 'Compass probe' }, function () { st.mode = 'compass'; draw(); });
    var modeFilings = button('mode', 'filings', { vi: 'Mạt sắt', en: 'Iron filings' }, function () { st.mode = 'filings'; draw(); });

    var flipRight = button('flip-pole', 'flip', { vi: 'Lật thanh bên phải', en: 'Flip the right magnet' }, function () { st.samePole = !st.samePole; draw(); });
    var gapInput = h('input.wk-range', { type: 'range', min: 50, max: 170, step: 10, value: st.gap, 'data-role': 'gap', 'aria-label': I.plain({ vi: 'Khoảng cách giữa hai thanh', en: 'Gap between the magnets' }) });
    gapInput.addEventListener('input', function () { st.gap = parseInt(gapInput.value, 10); draw(); });
    var forceControls = h('div.mg-controls', null, [flipRight, h('div.wk-group', null, [bi({ vi: 'Khoảng cách hai thanh', en: 'Gap between magnets' }, 'span', 'wk-label'), gapInput])]);

    var flipBar = button('flip-field', 'flip', { vi: 'Đảo đầu thanh nam châm', en: 'Reverse the magnet' }, function () { st.flipped = !st.flipped; draw(); });
    var earthBtn = button('earth', 'toggle', { vi: 'Bật từ trường Trái Đất', en: 'Switch Earth\'s field on' }, function () { st.earth = !st.earth; draw(); });
    var markBtn = button('mark', 'add', { vi: 'Để lại mũi tên ở đây', en: 'Leave an arrow here' }, function () {
      if (st.marks.length < 30) st.marks.push({ x: st.cx, y: st.cy, a: needleAngle(st.cx, st.cy, st.flipped, st.earth) });
      draw();
    });
    var clearBtn = button('clear', 'marks', { vi: 'Xoá mũi tên', en: 'Clear arrows' }, function () { st.marks = []; draw(); });
    var PRESETS = [
      { id: 'east', x: 505, y: 160, label: { vi: 'Bên phải', en: 'Right' } },
      { id: 'above', x: 320, y: 80, label: { vi: 'Phía trên giữa', en: 'Above the middle' } },
      { id: 'west', x: 135, y: 160, label: { vi: 'Bên trái', en: 'Left' } },
      { id: 'far', x: 590, y: 40, label: { vi: 'Góc xa', en: 'Far corner' } }
    ];
    var presetButtons = PRESETS.map(function (p) { return button('probe', p.id, p.label, function () { place(p.x, p.y); draw(); }); });
    var compassControls = h('div.mg-controls', null, [flipBar, earthBtn, markBtn, clearBtn]);
    var presetRow = h('div.mg-controls', null, presetButtons);

    var tapBtn = button('tap', 'tap', { vi: 'Gõ nhẹ vào tờ bìa', en: 'Tap the card' }, function () { st.stage = Math.min(2, st.stage + 1); draw(); });
    var shakeBtn = button('reset', 'filings', { vi: 'Rắc lại mạt sắt', en: 'Scatter again' }, function () { st.stage = 0; st.lines = false; draw(); });
    var linesBtn = button('lines', 'toggle', { vi: 'Hiện đường sức', en: 'Show field lines' }, function () { st.lines = !st.lines; draw(); });
    var flipFil = button('flip-filings', 'flip', { vi: 'Đảo đầu thanh', en: 'Reverse the magnet' }, function () { st.flipped = !st.flipped; draw(); });
    var filingControls = h('div.mg-controls', null, [tapBtn, linesBtn, flipFil, shakeBtn]);
    var output = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });

    // ---- the compass (persistent so that it can be dragged) ----
    var compass = el('g', { 'data-role': 'compass', 'aria-label': I.plain({ vi: 'La bàn. Kéo hoặc dùng phím mũi tên để dời.', en: 'Compass. Drag it or use the arrow keys to move it.' }) });
    var hit = el('circle', { r: 34, fill: 'rgba(255,255,255,0.01)', cursor: 'grab' });
    var face = el('circle', { r: 26, fill: '#fff', stroke: INK, 'stroke-width': 3 });
    var needle = el('g', { 'data-role': 'needle' });
    needle.appendChild(el('path', { d: 'M0,-6 L22,0 L0,6 Z', fill: NORTH }));
    needle.appendChild(el('path', { d: 'M0,-6 L-22,0 L0,6 Z', fill: SOUTH }));
    var pivot = el('circle', { r: 3.5, fill: INK });
    var tipLabel = S.biText(0, 0, 'N', { size: 14, fill: NORTH, weight: 800 });
    tipLabel.setAttribute('pointer-events', 'none');
    [hit, face, needle, pivot].forEach(function (n) { compass.appendChild(n); });
    var angle = -90;

    function place(x, y) {
      x = Math.max(34, Math.min(W - 34, x)); y = Math.max(34, Math.min(H - 34, y));
      if (insideBar(x, y, 34)) return false;
      st.cx = x; st.cy = y;
      st.cells[Math.floor(x / 80) + ',' + Math.floor(y / 80)] = true;
      return true;
    }
    function updateCompass() {
      angle = needleAngle(st.cx, st.cy, st.flipped, st.earth);
      compass.setAttribute('transform', 'translate(' + st.cx + ' ' + st.cy + ')');
      needle.setAttribute('transform', 'rotate(' + angle.toFixed(1) + ')');
      var r = 42, a = angle / DEG;
      tipLabel.setAttribute('transform', 'translate(' + (st.cx + r * Math.cos(a)).toFixed(1) + ' ' + (st.cy + r * Math.sin(a) + 5).toFixed(1) + ')');
    }
    var disposeDrag = S.drag(svg, compass, {
      move: function (pt) { if (place(pt.x, pt.y)) update(); },
      key: function (dx, dy) { if (place(st.cx + dx * 14, st.cy + dy * 14)) update(); }
    });

    // ---- scene ----
    function line(x1, y1, x2, y2, color, width, marker) {
      scene.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': width, 'marker-end': marker }));
    }
    function barAt(x, y, width, reverse) { barRects(scene, x, y, width, reverse, S, el); }

    function drawForces() {
      var a = 320 - st.gap / 2, b = 320 + st.gap / 2;
      var f = forcePair(st.samePole, st.gap);
      barAt(a - 160, 120, 160, false);
      barAt(b, 120, 160, st.samePole);
      [a - 80, b + 80].forEach(function (x, i) {
        var len = 1.6 * Math.abs(i ? f.right : f.left), dir = (i ? f.right : f.left) > 0 ? 1 : -1;
        line(x, 220, x + dir * Math.max(6, len - 10), 220, SOUTH, 4, forceHead);
      });
      scene.appendChild(S.biText(320, 270, { vi: 'Mũi tên là lực lên mỗi thanh (chỉ số minh hoạ ' + Math.round(Math.abs(f.left)) + ')', en: 'Arrows are the force on each magnet (illustrative index ' + Math.round(Math.abs(f.left)) + ')' }, { size: 17, fill: INK, weight: 700 }));
      var seen = st.seenForce[st.gap] = st.seenForce[st.gap] || {};
      seen[st.samePole ? 'same' : 'diff'] = true;
      var gaps = Object.keys(st.seenForce);
      if (gaps.some(function (g) { return st.seenForce[g].same && st.seenForce[g].diff; })) ctx.done('poles');
      ['same', 'diff'].forEach(function (k) {
        var xs = gaps.filter(function (g) { return st.seenForce[g][k]; }).map(Number);
        if (xs.length > 1 && Math.max.apply(null, xs) - Math.min.apply(null, xs) >= 50) ctx.done('distance');
      });
      return st.samePole
        ? { vi: 'Hai cực N đối diện: hai thanh đẩy nhau, hai lực bằng nhau và ngược chiều.', en: 'Two N poles face: the magnets repel, with equal and opposite forces.' }
        : { vi: 'Cực N đối diện cực S: hai thanh hút nhau, hai lực bằng nhau và ngược chiều.', en: 'N faces S: the magnets attract, with equal and opposite forces.' };
    }

    function drawBarScene(under) {
      scene.appendChild(el('rect', { x: BAR.x0, y: BAR.y0, width: BAR.x1 - BAR.x0, height: BAR.y1 - BAR.y0, fill: 'none' }));
      if (!under) barAt(BAR.x0, BAR.y0, BAR.x1 - BAR.x0, st.flipped);
    }

    function drawMarks() {
      st.marks.forEach(function (m) {
        var a = m.a / DEG, x2 = m.x + 22 * Math.cos(a), y2 = m.y + 22 * Math.sin(a);
        line(m.x - 11 * Math.cos(a), m.y - 11 * Math.sin(a), x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), '#64748b', 3, fieldHead);
      });
    }

    function drawCompassScene() {
      drawBarScene(false);
      drawMarks();
      var word = headingWord(angle), sw = strengthWord(barStrength(st.cx, st.cy));
      var cell = Object.keys(st.cells).length;
      if (st.marks.length >= 5 && cell >= 4) ctx.done('probe');
      if (st.earth && barStrength(st.cx, st.cy) < 0.45) ctx.done('far');
      return {
        vi: 'Đầu N của kim chỉ ' + word.vi + '. Từ trường của thanh ở đây ' + sw.vi + (st.earth ? '. Ngoài ra còn có từ trường Trái Đất kéo kim về phía Bắc (lên trên).' : '.') + ' Đã để lại ' + st.marks.length + ' mũi tên.',
        en: 'The N end of the needle points ' + word.en + '. The bar\'s field here is ' + sw.en + (st.earth ? '; Earth\'s field also pulls the needle to the north (up).' : '.') + ' ' + st.marks.length + ' arrows left.'
      };
    }

    function drawFilingScene() {
      scene.appendChild(el('rect', { x: 8, y: 8, width: W - 16, height: H - 16, rx: 10, fill: '#fffbeb', stroke: '#d6d3d1', 'stroke-width': 2 }));
      drawBarScene(true);
      var idx = 0;
      for (var y = 16; y < H - 8; y += 20) {
        for (var x = 20; x < W - 10; x += 20) {
          idx++;
          if (insideBar(x, y, 6)) continue;
          var a = filingAngle(x, y, st.flipped, st.stage, idx) / DEG;
          var power = Math.min(1, 0.25 + 0.75 * Math.min(1, Math.sqrt(barStrength(x, y)) / 1.8));
          var dx = 6 * Math.cos(a), dy = 6 * Math.sin(a);
          scene.appendChild(el('line', { x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy, stroke: '#1e293b', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: st.stage ? power : 0.55 }));
        }
      }
      if (st.lines) {
        fieldLines(st.flipped).forEach(function (pts) {
          scene.appendChild(el('path', { d: pathOf(pts), fill: 'none', stroke: '#0f766e', 'stroke-width': 2.4, opacity: 0.85 }));
          var m = pts[Math.floor(pts.length * 0.55)], m2 = pts[Math.floor(pts.length * 0.55) + 2] || pts[pts.length - 1];
          var ang = Math.atan2(m2.y - m.y, m2.x - m.x);
          scene.appendChild(el('line', { x1: m.x, y1: m.y, x2: m.x + 1.5 * Math.cos(ang), y2: m.y + 1.5 * Math.sin(ang), stroke: '#0f766e', 'stroke-width': 2.4, 'marker-end': lineHead }));
        });
        var nx = MIDDLE.x + (st.flipped ? -1 : 1) * HALF_LENGTH, sx = MIDDLE.x - (st.flipped ? -1 : 1) * HALF_LENGTH;
        line(sx + 6, MIDDLE.y, nx - 14, MIDDLE.y, '#0f766e', 2.4, lineHead);
      }
      drawBarScene(false);
      if (st.stage >= 2 && st.lines) ctx.done('filings');
      return st.stage === 0
        ? { vi: 'Mạt sắt đang nằm lộn xộn. Hãy gõ nhẹ vào tờ bìa.', en: 'The filings lie in a jumble. Tap the card.' }
        : st.stage === 1
          ? { vi: 'Mạt sắt bắt đầu xoay theo từ trường. Gõ thêm một lần nữa.', en: 'The filings start to turn with the field. Tap once more.' }
          : st.lines
            ? { vi: 'Đường sức đi ra từ cực N, đi vào cực S; mau ở gần cực, thưa ở xa. Mạt sắt nằm dọc theo các đường này.', en: 'Field lines leave N and enter S; close together near the poles, spread out far away. The filings lie along them.' }
            : { vi: 'Mạt sắt xếp thành các đường cong nối hai cực, gọi là từ phổ. Bật "Hiện đường sức" để so sánh.', en: 'The filings form curves joining the poles: the magnetic field pattern. Switch on "Show field lines" to compare.' };
    }

    function update() {
      updateCompass();
      if (st.mode === 'compass') {
        draw();
      }
    }

    function draw() {
      S.clear(scene);
      scene.appendChild(el('rect', { width: W, height: H, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      pressed(modeForce, st.mode === 'force'); pressed(modeCompass, st.mode === 'compass'); pressed(modeFilings, st.mode === 'filings');
      forceControls.style.display = st.mode === 'force' ? '' : 'none';
      compassControls.style.display = st.mode === 'compass' ? '' : 'none';
      presetRow.style.display = st.mode === 'compass' ? '' : 'none';
      filingControls.style.display = st.mode === 'filings' ? '' : 'none';
      compass.style.display = st.mode === 'compass' ? '' : 'none';
      tipLabel.style.display = st.mode === 'compass' ? '' : 'none';
      pressed(flipRight, st.samePole);
      pressed(earthBtn, st.earth);
      pressed(linesBtn, st.lines);
      updateCompass();
      st.observation = st.mode === 'force' ? drawForces() : st.mode === 'compass' ? drawCompassScene() : drawFilingScene();
      if (st.mode === 'compass') { scene.appendChild(tipLabel); }
      KL.ui.clear(output);
      output.appendChild(bi(st.observation));
      svg.setAttribute('aria-label', I.plain(st.observation));
    }

    host.appendChild(h('div.mg-controls', null, [modeForce, modeCompass, modeFilings]));
    host.appendChild(svg);
    svg.appendChild(compass);
    host.appendChild(forceControls);
    host.appendChild(compassControls);
    host.appendChild(presetRow);
    host.appendChild(filingControls);
    host.appendChild(output);
    draw();
    ctx.onLang(function () { svg.setAttribute('aria-label', I.plain(st.observation)); });
    return { destroy: function () { disposeDrag(); } };
  }

  lab.model = model;
  KL.registerWidget('p7-magnet/lab', lab);

  // ---------------------------------------------------------------------------------------------------------------
  function materials(host) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    var picked = null;
    KL.ui.addStyle('p7-magnet-materials', '.mm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.5rem;margin:.5rem 0}.mm-grid button{min-height:44px}');
    var svg = S.create(640, 150, { alt: { vi: 'Nam châm thử với từng vật', en: 'A magnet tested on each object' } });
    var scene = el('g');
    svg.appendChild(scene);
    var out = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'result' });
    var grid = h('div.mm-grid', { role: 'group' });
    var buttons = OBJECTS.map(function (o) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'item', 'data-value': o.id, onclick: function () { picked = o; draw(); } }, bi({ vi: o.vi, en: o.en }));
      grid.appendChild(b);
      return b;
    });
    function draw() {
      S.clear(scene);
      scene.appendChild(el('rect', { width: 640, height: 150, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      var attracted = picked && picked.magnetic;
      var objX = picked ? (attracted ? 300 : 440) : 440;
      // magnet
      scene.appendChild(el('rect', { x: 120, y: 56, width: 80, height: 38, rx: 3, fill: SOUTH }));
      scene.appendChild(el('rect', { x: 200, y: 56, width: 80, height: 38, rx: 3, fill: NORTH }));
      scene.appendChild(S.biText(160, 82, 'S', { size: 20, fill: '#fff', weight: 800 }));
      scene.appendChild(S.biText(240, 82, 'N', { size: 20, fill: '#fff', weight: 800 }));
      if (picked) {
        scene.appendChild(el('rect', { x: objX, y: 58, width: 56, height: 34, rx: 8, fill: attracted ? '#cbd5e1' : '#fef3c7', stroke: attracted ? '#475569' : '#a16207', 'stroke-width': 3 }));
        scene.appendChild(S.biText(objX + 28, 134, { vi: picked.vi, en: picked.en }, { size: 14, fill: INK, weight: 700 }));
        scene.appendChild(S.biText(objX + 28, 44, attracted ? { vi: 'Bị hút', en: 'Attracted' } : { vi: 'Không hút', en: 'Not attracted' }, { size: 16, fill: attracted ? '#15803d' : '#b91c1c', weight: 800 }));
      } else {
        scene.appendChild(S.biText(440, 80, { vi: 'Chọn một vật bên dưới', en: 'Choose an object below' }, { size: 16, fill: '#475569', weight: 700 }));
      }
      buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(picked === OBJECTS[i])); });
      KL.ui.clear(out);
      out.appendChild(bi(picked ? picked.why : { vi: 'Đoán trước: vật nào sẽ bị hút? Rồi bấm để thử.', en: 'Predict first: which object will be attracted? Then press to test.' }));
      svg.setAttribute('aria-label', I.plain(picked ? { vi: picked.vi + (picked.magnetic ? ': bị hút' : ': không hút'), en: picked.en + (picked.magnetic ? ': attracted' : ': not attracted') } : { vi: 'Chưa chọn vật', en: 'No object chosen' }));
    }
    host.appendChild(svg); host.appendChild(grid); host.appendChild(out);
    draw();
  }
  materials.model = { objects: OBJECTS };
  KL.registerWidget('p7-magnet/materials', materials);

  // ---------------------------------------------------------------------------------------------------------------
  function fieldmap(host) {
    var S = KL.svg, el = S.el;
    var svg = S.create(W, H, { alt: { vi: 'Đường sức từ quanh thanh nam châm: đi ra từ N, đi vào S, mau gần cực và thưa ở xa; trong thanh nối từ S về N.', en: 'Field lines around a bar magnet: leaving N and entering S, close together near the poles and spread out far away; inside the bar they join S back to N.' } });
    var head = S.arrowMarker(svg, '#0f766e', { size: 9 });
    svg.appendChild(el('rect', { width: W, height: H, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
    fieldLines(false).forEach(function (pts) {
      svg.appendChild(el('path', { d: pathOf(pts), fill: 'none', stroke: '#0f766e', 'stroke-width': 2.4 }));
      var k = Math.floor(pts.length * 0.5), m = pts[k], m2 = pts[Math.min(pts.length - 1, k + 2)];
      var a = Math.atan2(m2.y - m.y, m2.x - m.x);
      svg.appendChild(el('line', { x1: m.x, y1: m.y, x2: m.x + 1.5 * Math.cos(a), y2: m.y + 1.5 * Math.sin(a), stroke: '#0f766e', 'stroke-width': 2.4, 'marker-end': head }));
    });
    svg.appendChild(el('line', { x1: BAR.x0 + 20, y1: 160, x2: BAR.x1 - 24, y2: 160, stroke: '#0f766e', 'stroke-width': 2.4, 'stroke-dasharray': '6 5', 'marker-end': head }));
    barRects(svg, BAR.x0, BAR.y0, BAR.x1 - BAR.x0, false, S, el);
    svg.appendChild(S.biText(450, 62, { vi: 'Gần cực, đường sức mau, từ trường mạnh', en: 'Near a pole: lines close together, strong field' }, { size: 15, fill: '#0f766e', weight: 800 }));
    svg.appendChild(S.biText(100, 290, { vi: 'Xa nam châm: thưa, từ trường yếu', en: 'Far away: spread out, weak field' }, { size: 15, fill: '#0f766e', weight: 800 }));
    svg.appendChild(S.biText(320, 214, { vi: 'Trong thanh, nét đứt đi từ S về N', en: 'Inside the bar: dashed, from S to N' }, { size: 14, fill: '#475569', weight: 700 }));
    host.appendChild(svg);
  }
  fieldmap.model = { fieldLines: fieldLines };
  KL.registerWidget('p7-magnet/fieldmap', fieldmap);

  // ---------------------------------------------------------------------------------------------------------------
  function earth(host) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, I = KL.i18n;
    var CX = 320, CY = 160, R = 74;
    var lat = 10;
    var svg = S.create(W, H, { alt: { vi: 'Trái Đất như một thanh nam châm và la bàn đặt ở một vĩ độ', en: 'Earth as a bar magnet with a compass at one latitude' } });
    var head = S.arrowMarker(svg, '#0f766e', { size: 8 });
    var scene = el('g');
    svg.appendChild(scene);
    KL.ui.addStyle('p7-magnet-earth', '.me-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:.5rem 0;align-items:center}.me-row button{min-height:44px}');
    var range = h('input.wk-range', { type: 'range', min: -80, max: 80, step: 10, value: lat, 'data-role': 'lat', 'aria-label': I.plain({ vi: 'Vĩ độ của la bàn', en: 'Latitude of the compass' }) });
    range.addEventListener('input', function () { lat = parseInt(range.value, 10); draw(); });
    function preset(label, v) { return h('button.wk-btn', { type: 'button', 'data-role': 'preset', 'data-value': String(v), onclick: function () { lat = v; range.value = v; draw(); } }, bi(label)); }
    var row = h('div.me-row', null, [
      h('div.wk-group', null, [bi({ vi: 'Vĩ độ của la bàn', en: 'Latitude of the compass' }, 'span', 'wk-label'), range]),
      preset({ vi: 'Xích đạo', en: 'Equator' }, 0), preset({ vi: 'Cần Thơ (khoảng 10° Bắc)', en: 'Can Tho (about 10° N)' }, 10), preset({ vi: 'Gần cực Bắc', en: 'Near the north pole' }, 80), preset({ vi: 'Nam bán cầu', en: 'Southern hemisphere' }, -40)
    ]);
    var out = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'earth-note' });
    function pt(l, r) { var a = l / DEG; return { x: CX + r * Math.cos(a), y: CY - r * Math.sin(a) }; }
    function draw() {
      S.clear(scene);
      scene.appendChild(el('rect', { width: W, height: H, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      // dipole field lines r = L cos^2(lat), both sides, arrows pointing towards the north end
      [1.5, 2.1, 2.9].forEach(function (L) {
        [1, -1].forEach(function (side) {
          var pts = [];
          for (var l = -72; l <= 72; l += 4) {
            var r = L * R * Math.pow(Math.cos(l / DEG), 2);
            var p = pt(l, r); pts.push({ x: CX + side * (p.x - CX), y: p.y });
          }
          scene.appendChild(el('path', { d: pathOf(pts), fill: 'none', stroke: '#0f766e', 'stroke-width': 2, opacity: 0.75 }));
          var mid = pts[Math.round(pts.length / 2) + 4], mid2 = pts[Math.round(pts.length / 2) + 6];
          scene.appendChild(el('line', { x1: mid.x, y1: mid.y, x2: mid.x + 1.2 * (mid2.x - mid.x), y2: mid.y + 1.2 * (mid2.y - mid.y), stroke: '#0f766e', 'stroke-width': 2, 'marker-end': head }));
        });
      });
      scene.appendChild(el('circle', { cx: CX, cy: CY, r: R, fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 3 }));
      // magnet inside: its S end is under the geographic north pole
      scene.appendChild(el('rect', { x: CX - 14, y: CY - 54, width: 28, height: 54, fill: SOUTH, rx: 3 }));
      scene.appendChild(el('rect', { x: CX - 14, y: CY, width: 28, height: 54, fill: NORTH, rx: 3 }));
      scene.appendChild(S.biText(CX, CY - 24, 'S', { size: 18, fill: '#fff', weight: 800 }));
      scene.appendChild(S.biText(CX, CY + 36, 'N', { size: 18, fill: '#fff', weight: 800 }));
      scene.appendChild(S.biText(CX, CY - R - 26, { vi: 'Bắc địa lí', en: 'Geographic north' }, { size: 15, fill: INK, weight: 800 }));
      scene.appendChild(S.biText(CX, CY + R + 22, { vi: 'Nam địa lí', en: 'Geographic south' }, { size: 15, fill: INK, weight: 800 }));
      // compass
      var p = pt(lat, R + 30), d = dipoleNeedle(lat), sx = d.x, sy = -d.y;
      scene.appendChild(el('circle', { cx: p.x, cy: p.y, r: 22, fill: '#fff', stroke: INK, 'stroke-width': 3 }));
      scene.appendChild(el('line', { x1: p.x - 17 * sx, y1: p.y - 17 * sy, x2: p.x, y2: p.y, stroke: SOUTH, 'stroke-width': 6, 'stroke-linecap': 'round' }));
      scene.appendChild(el('line', { x1: p.x, y1: p.y, x2: p.x + 17 * sx, y2: p.y + 17 * sy, stroke: NORTH, 'stroke-width': 6, 'stroke-linecap': 'round' }));
      scene.appendChild(el('circle', { cx: p.x, cy: p.y, r: 3.5, fill: INK }));
      
      var msg = Math.abs(lat) < 5
        ? { vi: 'Gần xích đạo, kim gần như nằm ngang và đầu N chỉ về hướng Bắc.', en: 'Near the equator the needle lies almost flat and its N end points north.' }
        : Math.abs(lat) < 50
          ? { vi: 'Ở vĩ độ trung bình, kim chỉ về phía Bắc và hơi chúc xuống (bán cầu Bắc) hoặc ngẩng lên (bán cầu Nam). Hình này là mô hình lý tưởng.', en: 'At middle latitudes the needle points north and tilts down (north) or up (south). The picture is an idealised model.' }
          : { vi: 'Gần cực, kim chúc xuống (hoặc ngẩng lên) rất nhiều vì đường sức gần như thẳng đứng. Hình này là mô hình lý tưởng.', en: 'Near the poles the needle tilts steeply because the field lines are almost vertical. The picture is an idealised model.' };
      KL.ui.clear(out);
      out.appendChild(bi(msg));
      svg.setAttribute('aria-label', I.plain(msg));
    }
    host.appendChild(svg); host.appendChild(row); host.appendChild(out);
    draw();
  }
  earth.model = { dipoleNeedle: dipoleNeedle, dip: dip };
  KL.registerWidget('p7-magnet/earth', earth);
})(typeof window !== 'undefined' ? window : globalThis);
