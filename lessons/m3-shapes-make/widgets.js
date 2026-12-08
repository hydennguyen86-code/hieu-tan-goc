/* [Claude] m3-shapes-make widgets: "tool-lab" = three tools on one board.
 *  - Ê ke (set square): pick one of three angles (70°, 90°, 110°); the set square is laid on it, corner on the vertex and one edge
 *    on one side; the child sees whether the other side fits, then answers "vuông" or "không vuông".
 *  - Compa (compass): pick the opening 2–5 cm; the circle is drawn with that radius; the child picks the diameter.
 *  - Ghép hình (grid): triangle A is fixed (right angle bottom-left of a 3 × 3 square on a 1 cm grid); the child turns triangle B
 *    (right angle at one of four corners) and puts it on the same square; only the opposite corner fills the square.
 * Missions tick by themselves: right (the 90° angle tested and called right), circle (opening 4 cm, diameter 8 cm), square.
 * Drag-and-turn of the source text is done with taps (pick, turn), which also works on a phone without precise dragging.
 * Pure model (no DOM): KL.widgets['m3-shapes-make/tool-lab'].model, also used by tests. Angles are drawn with trigonometry. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ANGLES = [{ id: 'A', deg: 70 }, { id: 'B', deg: 90 }, { id: 'C', deg: 110 }];
  var CM = 24;   // px per cm in the compass view (5 cm radius -> 240 px across)
  var CORNERS = ['bl', 'tl', 'tr', 'br'];   // where triangle B has its right angle
  function isRight(deg) { return deg === 90; }
  function diameter(r) { return 2 * r; }
  function diameterChoices(r) { return [r, 2 * r, r + 2].filter(function (v, i, a) { return a.indexOf(v) === i; }); }
  /** triangle A has its right angle at 'bl'; A + B fill the square only when B's right angle is at the opposite corner 'tr'. */
  function fillsSquare(corner) { return corner === 'tr'; }
  function mission(tool, st) {
    if (tool === 'square' && st.angle === 'B' && st.verdict === 'yes') return 'right';
    if (tool === 'compass' && st.r === 4 && st.d === 8) return 'circle';
    if (tool === 'grid' && fillsSquare(st.corner)) return 'square';
    return null;
  }
  var model = { ANGLES: ANGLES, CM: CM, CORNERS: CORNERS, isRight: isRight, diameter: diameter, diameterChoices: diameterChoices, fillsSquare: fillsSquare, mission: mission };

  /* ---------- pictures ---------- */
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', RED = '#dc2626', MUTED = '#64748b';
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function open(h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function txt(x, y, s, size, fill) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>'; }
  /** point at distance r from (cx, cy), angle deg counter-clockwise from the right */
  function pt(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }

  /** angle of `deg` at vertex (80, 190): one side to the right, the other at deg; the set square (90°) laid on it */
  function squareSvg(angleId, withTool) {
    var a = ANGLES.filter(function (x) { return x.id === angleId; })[0], vx = 110, vy = 200, L = 170, s = open(240);
    var p1 = pt(vx, vy, L, 0), p2 = pt(vx, vy, L, a.deg);
    if (withTool) {
      var t1 = pt(vx, vy, 120, 0), t2 = pt(vx, vy, 120, 90);
      s += '<polygon class="set-square" points="' + vx + ',' + vy + ' ' + f(t1[0]) + ',' + f(t1[1]) + ' ' + f(t2[0]) + ',' + f(t2[1]) + '" fill="#fde047" fill-opacity="0.75" stroke="#a16207" stroke-width="3"/>';
    }
    s += '<path class="angle" data-deg="' + a.deg + '" d="M' + f(p1[0]) + ',' + f(p1[1]) + ' L' + vx + ',' + vy + ' L' + f(p2[0]) + ',' + f(p2[1]) + '" fill="none" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="' + vx + '" cy="' + vy + '" r="6" fill="' + BLUE + '"/>' + txt(vx - 26, vy + 8, angleId, 24, BLUE);
    return s + '</svg>';
  }
  function compassSvg(r) {
    var cx = 200, cy = 150, R = r * CM, s = open(300);
    s += '<circle class="circle" cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="4"/>';
    s += '<line class="radius" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="' + ORANGE + '" stroke-width="5"/>';
    s += '<line class="diameter" x1="' + (cx - R) + '" y1="' + (cy + 0) + '" x2="' + cx + '" y2="' + cy + '" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="7 6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + INK + '"/>' + txt(cx, cy + 30, 'O', 22);
    s += txt(cx + R / 2, cy - 14, r + ' cm', 22, ORANGE);
    return s + '</svg>';
  }
  /** 4 × 4 grid of 1 cm (60 px); the 3 × 3 target square drawn dashed; triangle A fixed; triangle B at its corner (or waiting at the side) */
  function gridSvg(corner, placed) {
    var u = 56, x0 = 20, y0 = 20, n = 4, s = open(270), i;
    for (i = 0; i <= n; i++) s += '<line x1="' + (x0 + i * u) + '" y1="' + y0 + '" x2="' + (x0 + i * u) + '" y2="' + (y0 + n * u) + '" stroke="#cbd5e1" stroke-width="1.5"/>' +
      '<line x1="' + x0 + '" y1="' + (y0 + i * u) + '" x2="' + (x0 + n * u) + '" y2="' + (y0 + i * u) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
    var sx = x0 + u / 2, sy = y0 + u / 2, S = 3 * u;   // the target square, 3 × 3 cm
    s += '<rect class="target" x="' + sx + '" y="' + sy + '" width="' + S + '" height="' + S + '" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 6"/>';
    function tri(cx, cy, size, c, cls, color) {   // right angle at corner c of the box (cx, cy, size)
      var P = { bl: [cx, cy + size], tl: [cx, cy], tr: [cx + size, cy], br: [cx + size, cy + size] };
      var others = CORNERS.filter(function (k) { return k !== c && k !== { bl: 'tr', tl: 'br', tr: 'bl', br: 'tl' }[c]; });
      var pts = [P[c], P[others[0]], P[others[1]]];
      return '<polygon class="' + cls + '" data-corner="' + c + '" points="' + pts.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + color + '" fill-opacity="0.8" stroke="' + INK + '" stroke-width="2"/>';
    }
    s += tri(sx, sy, S, 'bl', 'piece-a', '#93c5fd');
    if (placed) s += tri(sx, sy, S, corner, 'piece-b', '#fdba74');
    else s += tri(290, 70, 90, corner, 'piece-b', '#fdba74');
    return s + '</svg>';
  }
  model.squareSvg = squareSvg; model.compassSvg = compassSvg; model.gridSvg = gridSvg;

  /* ---------- the widget ---------- */
  function toolLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m3-shapes-make',
      '.sm-lab .sm-pic{background:#fff;border:3px solid #bfdbfe;border-radius:16px;padding:.4rem;margin-top:.6rem}' +
      '.sm-lab .sm-pic svg{width:100%;height:auto;display:block}' +
      '.sm-lab .wk-seg button{font-size:1rem;min-width:2.6rem}' +
      '.sm-lab button[data-state="wrong"]{border-color:#dc2626;background:#fee2e2}' +
      '.sm-lab button[data-state="right"]{border-color:#15803d;background:#dcfce7}');
    var st = { tool: 'square', angle: 'A', tested: false, verdict: null, r: 3, d: null, corner: 'bl', placed: false };
    var box = h('div.sm-lab');
    host.appendChild(box);
    function seg(role, values, show) {
      var g = h('div.wk-seg', { role: 'group', 'data-role': role });
      values.forEach(function (v) { g.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': 'false', onclick: function () { act(role, v, this); } }, bi(show(v)))); });
      return g;
    }
    var toolSeg = seg('tool', ['square', 'compass', 'grid'], function (v) {
      return { square: { vi: 'Ê ke', en: 'Set square' }, compass: { vi: 'Compa', en: 'Compass' }, grid: { vi: 'Ghép hình', en: 'Build on a grid' } }[v];
    });
    box.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Dụng cụ', en: 'Tool' }, 'span', 'wk-label'), toolSeg])]));
    var controls = h('div', { 'data-role': 'controls' });
    var pic = h('div.sm-pic', { 'data-role': 'pic' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    box.appendChild(controls); box.appendChild(pic); box.appendChild(msg);
    function say(vi, en) { clear(msg).appendChild(bi({ vi: vi, en: en })); }
    function group(label, el) { return h('div.wk-controls', null, [h('div.wk-group', null, [bi(label, 'span', 'wk-label'), el])]); }

    function act(role, v, btn) {
      if (role === 'tool') { st.tool = v; build(); return; }
      if (role === 'angle') { st.angle = v; st.tested = false; st.verdict = null; build(); say('Bấm "Áp ê ke" để đặt ê ke lên góc ' + v + '.', 'Tap "Lay the set square" to put it on angle ' + v + '.'); return; }
      if (role === 'lay') { st.tested = true; draw(); say('Đỉnh ê ke trùng đỉnh góc, một cạnh trùng một cạnh góc. Cạnh kia có khít không?', 'The corner is on the vertex and one edge is on one side. Does the other side fit?'); return; }
      if (role === 'verdict') {
        if (!st.tested) { say('Con áp ê ke vào góc trước đã nhé.', 'Lay the set square on the angle first.'); return; }
        var a = ANGLES.filter(function (x) { return x.id === st.angle; })[0], right = isRight(a.deg) === (v === 'yes');
        btn.setAttribute('data-state', right ? 'right' : 'wrong');
        if (!right) { say('Nhìn lại cạnh thứ hai của góc: nó có nằm sát cạnh ê ke không?', 'Look at the second side again: does it lie along the edge of the set square?'); return; }
        st.verdict = v;
        if (v === 'yes') say('Hai cạnh góc khít hai cạnh ê ke, đúng là góc vuông rồi.', 'Both sides fit the edges of the set square: it is a right angle.');
        else say('Cạnh thứ hai không khít cạnh ê ke, nên góc ' + st.angle + ' không vuông.', 'The second side does not fit the set square, so angle ' + st.angle + ' is not a right angle.');
        var m = mission('square', st); if (m) ctx.done(m);
        return;
      }
      if (role === 'radius') { st.r = v; st.d = null; build(); say('Độ mở compa là ' + v + ' cm, đó là bán kính. Đường kính dài bao nhiêu?', 'The compass is open ' + v + ' cm: that is the radius. How long is the diameter?'); return; }
      if (role === 'diam') {
        if (v !== diameter(st.r)) { btn.setAttribute('data-state', 'wrong'); say('Đường kính đi từ mép này qua tâm sang mép kia, gồm hai bán kính.', 'The diameter goes from edge to edge through the centre: two radii.'); return; }
        btn.setAttribute('data-state', 'right'); st.d = v;
        pic.querySelector('.diameter') && pic.querySelector('.diameter').setAttribute('x2', String(200 + st.r * CM));
        say('Bán kính ' + st.r + ' cm thì đường kính là ' + st.r + ' × 2 = ' + v + ' cm.', 'A radius of ' + st.r + ' cm gives a diameter of ' + st.r + ' × 2 = ' + v + ' cm.');
        var m2 = mission('compass', st); if (m2) ctx.done(m2);
        return;
      }
      if (role === 'turn') { st.corner = CORNERS[(CORNERS.indexOf(st.corner) + 1) % 4]; st.placed = false; draw(); say('Mảnh cam đã xoay. Bấm "Đặt vào ô" để thử.', 'The orange piece turned. Tap "Put it in" to try.'); return; }
      if (role === 'place') {
        st.placed = true; draw();
        if (fillsSquare(st.corner)) { say('Con ghép rất khéo, hai nửa tam giác tạo thành hình vuông.', 'Well done: the two half-triangles make a square.'); ctx.done('square'); }
        else say('Hai mảnh chồng lên nhau, còn chỗ trống. Con xoay mảnh cam rồi thử lại nhé.', 'The pieces overlap and leave a gap. Turn the orange piece and try again.');
      }
    }
    function build() {
      toolSeg.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.tool ? 'true' : 'false'); });
      clear(controls);
      if (st.tool === 'square') {
        var ang = seg('angle', ANGLES.map(function (a) { return a.id; }), function (v) { return { vi: 'Góc ' + v, en: 'Angle ' + v }; });
        ang.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.angle ? 'true' : 'false'); });
        controls.appendChild(group({ vi: 'Chọn góc', en: 'Pick an angle' }, ang));
        controls.appendChild(group({ vi: 'Kiểm', en: 'Check' }, h('div.wk-seg', { role: 'group' }, [
          h('button.wk-btn', { type: 'button', 'data-role': 'lay', onclick: function () { act('lay'); } }, bi({ vi: 'Áp ê ke', en: 'Lay the set square' }))])));
        controls.appendChild(group({ vi: 'Góc này', en: 'This angle is' }, seg('verdict', ['yes', 'no'], function (v) { return v === 'yes' ? { vi: 'Góc vuông', en: 'A right angle' } : { vi: 'Không vuông', en: 'Not a right angle' }; })));
      } else if (st.tool === 'compass') {
        var rad = seg('radius', [2, 3, 4, 5], function (v) { return { vi: v + ' cm', en: v + ' cm' }; });
        rad.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === String(st.r) ? 'true' : 'false'); });
        controls.appendChild(group({ vi: 'Độ mở compa (bán kính)', en: 'Compass opening (radius)' }, rad));
        controls.appendChild(group({ vi: 'Đường kính', en: 'Diameter' }, seg('diam', diameterChoices(st.r), function (v) { return { vi: v + ' cm', en: v + ' cm' }; })));
      } else {
        controls.appendChild(group({ vi: 'Mảnh cam', en: 'Orange piece' }, h('div.wk-seg', { role: 'group' }, [
          h('button.wk-btn', { type: 'button', 'data-role': 'turn', onclick: function () { act('turn'); } }, bi({ vi: 'Xoay', en: 'Turn' })),
          h('button.wk-btn', { type: 'button', 'data-role': 'place', onclick: function () { act('place'); } }, bi({ vi: 'Đặt vào ô', en: 'Put it in' }))])));
      }
      draw();
      if (st.tool === 'square') say('Chọn một góc, áp ê ke, rồi nói góc đó có vuông không.', 'Pick an angle, lay the set square on it, then say whether it is a right angle.');
      if (st.tool === 'grid') say('Ghép mảnh cam với mảnh xanh cho kín hình vuông nét đứt.', 'Fit the orange piece with the blue one to fill the dashed square.');
    }
    function draw() {
      pic.innerHTML = st.tool === 'square' ? squareSvg(st.angle, st.tested) : st.tool === 'compass' ? compassSvg(st.r) : gridSvg(st.corner, st.placed);
      pic.setAttribute('data-tool', st.tool);
    }
    build();
    return { destroy: function () {} };
  }
  toolLab.model = model;

  KL.registerWidget('m3-shapes-make/tool-lab', toolLab);
})(typeof window !== 'undefined' ? window : globalThis);
