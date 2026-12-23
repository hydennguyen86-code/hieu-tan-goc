/* [Qoder-dot9] m3-symmetry widgets — "fold-and-build": ba bàn chơi.
 *  1) bàn "Gấp giấy": bấm từng đường kẻ để xem gấp có khít không, rồi đếm số đường khít
 *  2) bàn "Tô nửa kia": lưới ô vuông, tô các ô còn thiếu sao cho hình đối xứng qua đường kẻ
 *  3) bàn "Lăn và xếp": chọn đồ vật theo khối lăn được / khối xếp chồng vững
 * Mô hình thuần: KL.widgets['m3-symmetry/fold-and-build'].model — số đường đối xứng KHÔNG khai báo sẵn,
 * mà suy ra bằng phép gương toạ độ trên đa giác vẽ trong bài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', DPURPLE = '#6d28d9', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626';

  /* ---------------- 1) toạ độ thật của từng hình (trong hộp 0..100) ---------------- */
  function triEqu(cx, cy, R) {
    return [90, 210, 330].map(function (d) {
      var a = d * Math.PI / 180;
      return [cx + R * Math.cos(a), cy - R * Math.sin(a)];
    });
  }
  var SHAPE_IDS = ['square', 'rectangle', 'tri-equ', 'tri-iso', 'parallelogram'];
  function verts(shape) {
    if (shape === 'square') return [[10, 10], [90, 10], [90, 90], [10, 90]];
    if (shape === 'rectangle') return [[0, 20], [100, 20], [100, 80], [0, 80]];
    if (shape === 'tri-equ') return triEqu(50, 56, 46);
    if (shape === 'tri-iso') return [[50, 8], [12, 92], [88, 92]];
    if (shape === 'parallelogram') return [[2, 80], [68, 80], [98, 24], [32, 24]];
    throw new Error('bài này chưa có hình: ' + shape);
  }
  function centroid(V) {
    var x = 0, y = 0;
    V.forEach(function (p) { x += p[0]; y += p[1]; });
    return [x / V.length, y / V.length];
  }
  function scale(V, k) {   // phóng to quanh tâm: hình to hơn nhưng số đường đối xứng không đổi
    var c = centroid(V);
    return V.map(function (p) { return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]; });
  }
  /* ---------------- 2) tìm đường đối xứng bằng phép gương ---------------- */
  function reflect(p, c, ang) {
    var a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
    var t = (p[0] - c[0]) * ux + (p[1] - c[1]) * uy;
    return [2 * (c[0] + t * ux) - p[0], 2 * (c[1] + t * uy) - p[1]];
  }
  function foldsOn(V, ang) {   // mọi đỉnh gương qua đường này phải rơi đúng vào một đỉnh khác
    var c = centroid(V);
    return V.every(function (p) {
      var q = reflect(p, c, ang);
      return V.some(function (r) { return Math.abs(r[0] - q[0]) < 0.5 && Math.abs(r[1] - q[1]) < 0.5; });
    });
  }
  function norm(deg) { return ((deg % 180) + 180) % 180; }
  function angleBetween(c, p) { return norm(Math.atan2(p[1] - c[1], p[0] - c[0]) * 180 / Math.PI); }
  /** Đường đối xứng của đa giác luôn đi qua tâm và qua một đỉnh hoặc trung điểm một cạnh. */
  function axisAngles(V) {
    var c = centroid(V), cand = [], out = [];
    for (var i = 0; i < V.length; i++) {
      cand.push(angleBetween(c, V[i]));
      cand.push(angleBetween(c, [(V[i][0] + V[(i + 1) % V.length][0]) / 2, (V[i][1] + V[(i + 1) % V.length][1]) / 2]));
    }
    cand.forEach(function (a) {
      if (out.some(function (o) { return Math.abs(o - a) < 0.5; })) return;
      if (foldsOn(V, a)) out.push(a);
    });
    return out.sort(function (x, y) { return x - y; });
  }
  function bbox(V) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    V.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    return [x0, y0, x1, y1];
  }
  /** Đoạn vẽ cho một đường đối xứng: kéo từ tâm ra tới sát khung hình, nới thêm `pad`. */
  function segment(V, ang, pad) {
    var c = centroid(V), b = bbox(V), a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), t = 1e9;
    [[dx, c[0], b[0] - pad, b[2] + pad], [dy, c[1], b[1] - pad, b[3] + pad]].forEach(function (row) {
      if (Math.abs(row[0]) < 1e-9) return;
      t = Math.min(t, (row[3] - row[1]) / Math.abs(row[0]), (row[1] - row[2]) / Math.abs(row[0]));
    });
    return { angle: ang, x1: c[0] - t * dx, y1: c[1] - t * dy, x2: c[0] + t * dx, y2: c[1] + t * dy };
  }
  var OBVIOUS = [0, 45, 90, 135];   // bốn hướng gấp mà trẻ hay nghĩ tới nhất

  /* ---------------- 3) lưới ô vuông cho bàn "Tô nửa kia" ---------------- */
  var GRID = { cols: 6, rows: 4 };
  var PATTERNS = [
    { axis: 'v', cells: [2, 8, 13, 20] },
    { axis: 'v', cells: [1, 7, 8, 14] },
    { axis: 'h', cells: [0, 1, 3, 7, 8, 10] }
  ];
  function cellRC(idx) { return [Math.floor(idx / GRID.cols), idx % GRID.cols]; }
  function cellAt(r, c) { return r * GRID.cols + c; }
  function cellMirror(idx, axis) {
    var rc = cellRC(idx);
    if (axis === 'v') return cellAt(rc[0], GRID.cols - 1 - rc[1]);
    if (axis === 'h') return cellAt(GRID.rows - 1 - rc[0], rc[1]);
    throw new Error('trục lạ: ' + axis);
  }
  function sortedNums(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function sameList(a, b) {
    var x = sortedNums(a), y = sortedNums(b);
    return x.length === y.length && x.every(function (v, i) { return v === y[i]; });
  }

  /* ---------------- 4) bốn khối và đồ vật thật ---------------- */
  var SOLID_IDS = ['cube', 'cuboid', 'cylinder', 'sphere'];
  var FACES = {
    cube: { flat: 6, curved: 0, square: 6 },
    cuboid: { flat: 6, curved: 0, square: 0 },
    cylinder: { flat: 2, curved: 1, square: 0 },
    sphere: { flat: 0, curved: 1, square: 0 }
  };
  var OBJECTS = { 'xúc xắc': 'cube', 'hộp sữa': 'cuboid', 'lon nước': 'cylinder', 'quả bóng': 'sphere', 'viên bi': 'sphere', 'hộp bút': 'cuboid' };

  var model = {
    SHAPE_IDS: SHAPE_IDS,
    shapeLabel: function (id) {
      var L = { square: ['hình vuông', 'square'], rectangle: ['hình chữ nhật', 'rectangle'], 'tri-equ': ['tam giác đều', 'equilateral triangle'], 'tri-iso': ['tam giác cân', 'isosceles triangle'], parallelogram: ['hình bình hành', 'parallelogram'] };
      if (!L[id]) throw new Error('bài này chưa có hình: ' + id);
      return { vi: L[id][0], en: L[id][1] };
    },
    verts: verts,
    scaledVerts: function (shape, k) { return scale(verts(shape), k); },
    /** Số đường đối xứng của một hình đã cho (tính bằng phép gương, không phải số chép sẵn). */
    axesOf: function (shape) { return axisAngles(verts(shape)).length; },
    /** Số đường đối xứng của một bộ đỉnh bất kỳ (dùng khi phóng to/thu nhỏ). */
    axesOfVerts: function (V) { return axisAngles(V).length; },
    /** Các đường để bé gấp thử: đường thật + đường dễ nhầm, kèm đáp án gấp khít hay lệch. */
    foldCandidates: function (shape) {
      var V = verts(shape), angles = axisAngles(V);
      OBVIOUS.forEach(function (a) { if (!angles.some(function (o) { return Math.abs(o - a) < 0.5; })) angles.push(a); });
      return angles.sort(function (x, y) { return x - y; }).map(function (a, i) {
        return { id: 'l' + i, angle: a, label: i + 1, ok: foldsOn(V, a) };
      });
    },
    foldMatch: function (shape, id) {
      var hit = model.foldCandidates(shape).filter(function (c) { return c.id === id; })[0];
      if (!hit) throw new Error('hình ' + shape + ' không có đường ' + id);
      return hit.ok;
    },
    foldLines: function (shape) {
      return model.foldCandidates(shape).map(function (c) {
        var s = segment(verts(shape), c.angle, 12);
        return { id: c.id, label: c.label, ok: c.ok, x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2 };
      });
    },
    axisLines: function (shape) {
      return axisAngles(verts(shape)).map(function (a) { return segment(verts(shape), a, 12); });
    },
    /** Hình nào nhiều đường nhất trong danh sách. Bằng nhau thì báo lỗi để người soạn sửa câu hỏi. */
    mostAxes: function (names) {
      if (!names.length) throw new Error('danh sách rỗng');
      var best = names.slice().sort(function (a, b) { return model.axesOf(b) - model.axesOf(a); });
      if (model.axesOf(best[0]) === model.axesOf(best[1])) throw new Error('hai hình cùng số đường: ' + best.join(', '));
      return best[0];
    },
    GRID: GRID,
    PATTERNS: PATTERNS,
    cellRC: cellRC,
    cellAt: cellAt,
    cellMirror: cellMirror,
    /** Bức thứ `level`: nửa đã tô + nửa bé phải tô thêm. */
    mirrorPattern: function (level) {
      var p = PATTERNS[((level % PATTERNS.length) + PATTERNS.length) % PATTERNS.length];
      return { axis: p.axis, cells: p.cells.slice(), answer: sortedNums(p.cells.map(function (i) { return cellMirror(i, p.axis); })) };
    },
    /** Ô nào thuộc nửa được tô (nửa kia để trống cho bé tô). */
    cellSide: function (idx, axis) {
      var rc = cellRC(idx);
      return axis === 'v' ? (rc[1] < GRID.cols / 2 ? 'given' : 'answer') : (rc[0] < GRID.rows / 2 ? 'given' : 'answer');
    },
    mirrorOk: function (level, picked) { return sameList(picked, model.mirrorPattern(level).answer); },
    SOLID_IDS: SOLID_IDS,
    solidLabel: function (id) {
      var L = { cube: ['khối lập phương', 'cube'], cuboid: ['khối hộp chữ nhật', 'cuboid'], cylinder: ['khối trụ', 'cylinder'], sphere: ['khối cầu', 'sphere'] };
      if (!L[id]) throw new Error('bài này chưa có khối: ' + id);
      return { vi: L[id][0], en: L[id][1] };
    },
    solidFaces: function (name) {
      if (!FACES[name]) throw new Error('bài này chưa có khối: ' + name);
      return { flat: FACES[name].flat, curved: FACES[name].curved, square: FACES[name].square };
    },
    isSolidRollable: function (name) {
      if (!FACES[name]) throw new Error('bài này chưa có khối: ' + name);
      return name === 'cylinder' || name === 'sphere';
    },
    stacksSteadily: function (name) {
      if (!FACES[name]) throw new Error('bài này chưa có khối: ' + name);
      return FACES[name].flat >= 2;
    },
    solidOf: function (object) {
      if (!OBJECTS[object]) throw new Error('đồ vật chưa có trong bài: ' + object);
      return OBJECTS[object];
    },
    rollSet: function () { return SOLID_IDS.filter(function (s) { return model.isSolidRollable(s); }); },
    stackSet: function () { return SOLID_IDS.filter(function (s) { return model.stacksSteadily(s); }); },
    /** Số đường đối xứng của chữ/số vẽ trong bài (chữ S và 8 vẽ đúng như hình, không theo font máy). */
    letterAxes: function (ch) {
      var L = { A: 1, V: 1, M: 1, S: 0, '8': 2 };
      if (!(ch in L)) throw new Error('chưa vẽ chữ này: ' + ch);
      return L[ch];
    },
    OBJECT_LABELS: Object.keys(OBJECTS)
  };

  /* ---------------- khung vẽ và hình khối ---------------- */
  function frame(w, hgt, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + hgt + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="' + w + '" height="' + hgt + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function num(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 32) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** Đa giác 0..100 -> vị trí thật trên khung 640. */
  function put(V, ox, oy, k) {
    return V.map(function (p) { return (ox + p[0] * k).toFixed(1) + ',' + (oy + p[1] * k).toFixed(1); }).join(' ');
  }
  /** Khối vẽ nghiêng: mặt bên luôn là hình bình hành thật (cùng một vectơ lệch). */
  function solid(kind, cx, cy, s) {
    var ox = s * 0.34, oy = s * 0.34, s2 = s, w = s, h = s, x = cx - s / 2, y = cy - s / 2, out = '', DASH = ' stroke-dasharray="7 6"';
    function P(px, py) { return px.toFixed(1) + ',' + py.toFixed(1); }
    if (kind === 'sphere') {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (s / 2).toFixed(1) + '" fill="#dbeafe" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M' + P(cx - s / 2 + 4, cy) + ' A' + (s / 2 - 4).toFixed(1) + ',' + (s * 0.17).toFixed(1) + ' 0 0 0 ' + P(cx + s / 2 - 4, cy) + '" fill="none" stroke="' + MUTED + '" stroke-width="3"/>' +
        '<path d="M' + P(cx - s / 2 + 4, cy) + ' A' + (s / 2 - 4).toFixed(1) + ',' + (s * 0.17).toFixed(1) + ' 0 0 1 ' + P(cx + s / 2 - 4, cy) + '" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="7 6"/>';
    }
    if (kind === 'cylinder') {
      var r = s * 0.34, hh = s * 0.86, top = cy - hh / 2, bot = cy + hh / 2;
      return '<path d="M' + P(cx - r, top) + ' L' + P(cx - r, bot) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>' +
        '<path d="M' + P(cx + r, top) + ' L' + P(cx + r, bot) + '" stroke="' + INK + '" stroke-width="4" fill="none"/>' +
        '<path d="M' + P(cx - r, bot) + ' A' + r.toFixed(1) + ',' + (r * 0.34).toFixed(1) + ' 0 0 0 ' + P(cx + r, bot) + '" fill="#fed7aa" stroke="' + INK + '" stroke-width="4"/>' +
        '<ellipse cx="' + cx + '" cy="' + top.toFixed(1) + '" rx="' + r.toFixed(1) + '" ry="' + (r * 0.34).toFixed(1) + '" fill="#ffedd5" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M' + P(cx - r, bot) + ' A' + r.toFixed(1) + ',' + (r * 0.34).toFixed(1) + ' 0 0 1 ' + P(cx + r, bot) + '" fill="none" stroke="' + MUTED + '" stroke-width="3"' + DASH + '/>';
    }
    if (kind === 'cuboid') { w = s * 1.22; h = s * 0.78; x = cx - w / 2; y = cy - h / 2; }
    var x2 = x + w, y2 = y + h;
    out += '<polygon points="' + P(x, y) + ' ' + P(x2, y) + ' ' + P(x2 + ox, y - oy) + ' ' + P(x + ox, y - oy) + '" class="face" fill="#ddd6fe" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
    out += '<polygon points="' + P(x2, y) + ' ' + P(x2 + ox, y - oy) + ' ' + P(x2 + ox, y2 - oy) + ' ' + P(x2, y2) + '" class="face" fill="#c7d2fe" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
    out += '<polygon points="' + P(x, y) + ' ' + P(x2, y) + ' ' + P(x2, y2) + ' ' + P(x, y2) + '" class="face" fill="#ede9fe" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
    out += '<path d="M' + P(x, y2) + ' L' + P(x + ox, y2 - oy) + ' L' + P(x2 + ox, y2 - oy) + ' M' + P(x + ox, y2 - oy) + ' L' + P(x + ox, y - oy) + '" fill="none" stroke="' + MUTED + '" stroke-width="3"' + DASH + '/>';
    return out;
  }

  function escXml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function wt(x, y, vi, en, opts) {
    opts = opts || {};
    var vs = Math.max(22, opts.size || 22);
    var es = Math.max(20, Math.round(vs * 0.85));
    var gap = Math.max(Math.ceil(vs * 1.15), 26);
    var anchor = opts.anchor || 'middle';
    var fill = opts.fill || INK;
    var weight = opts.weight || 700;
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + vs + '" font-weight="' + weight + '" fill="' + fill + '">' + escXml(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + es + '" font-weight="' + weight + '" fill="' + fill + '">' + escXml(en) + '</text></g>';
  }
  function foldAndBuild(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m3-symmetry',
      '.sy-pane[hidden]{display:none}.sy-row{display:flex;flex-wrap:wrap;gap:.5rem .7rem;margin-top:.6rem;align-items:center}' +
      '.sy-row button{min-height:46px;font-weight:800}.sy-row button[aria-pressed="true"]{border-color:var(--subj, var(--primary));background:var(--subj-soft, var(--info-soft));box-shadow:inset 0 0 0 2px var(--subj, var(--primary))}.sy-grid{display:grid;gap:3px;margin:.6rem auto 0;width:max-content}' +
      '.sy-grid button{width:46px;height:46px;border:2px solid #94a3b8;border-radius:8px;background:#fff;padding:0}' +
      '.sy-grid .sy-given{background:#c4b5fd;border-color:#6d28d9}.sy-grid .sy-pick{background:#fde68a;border-color:#c2410c}' +
      '.sy-grid .sy-axv{border-right:7px solid #6d28d9}.sy-grid .sy-axh{border-bottom:7px solid #6d28d9}' +
      '.sy-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.sy-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TABS = [{ id: 'fold', vi: 'Gấp giấy', en: 'Fold' }, { id: 'mirror', vi: 'Tô nửa kia', en: 'Mirror' }, { id: 'solid', vi: 'Lăn và xếp', en: 'Roll & stack' }];
    function showTab(id) {
      TABS.forEach(function (t) { panes[t.id].hidden = t.id !== id; tabs[t.id].setAttribute('aria-pressed', t.id === id ? 'true' : 'false'); });
    }
    TABS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'aria-pressed': 'false', onclick: function () { showTab(t.id); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.sy-pane', { 'data-role': 'pane-' + t.id });
    });
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bàn gấp hình', en: 'Shape bench' }, 'span', 'wk-label'), tabBox])]));
    TABS.forEach(function (t) { wrap.appendChild(panes[t.id]); });
    function btn(role, label, fn, extra) {
      var attrs = { type: 'button', 'data-role': role, onclick: fn };
      Object.keys(extra || {}).forEach(function (k) { attrs[k] = extra[k]; });
      return h('button.wk-btn', attrs, typeof label === 'string' ? label : bi(label));
    }
    function setMsg(box, m) { KL.ui.clear(box); if (m) box.appendChild(bi(m)); }

    /* ---------------- bàn 1: GẤP GIẤY ---------------- */
    (function () {
      var pane = panes.fold, st = { shape: 'square', tried: {}, done: {} };
      var art = h('div'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'fold-msg' });
      var count = h('span.wk-value', { 'data-role': 'fold-count' });
      var shapes = h('div.wk-seg', { role: 'group', 'data-role': 'shape' });
      var lines = h('div.sy-row', { 'data-role': 'line-row' });
      SHAPE_IDS.forEach(function (id) {
        var lab = model.shapeLabel(id);
        shapes.appendChild(btn('shape', lab, function () { st.shape = id; st.tried = {}; draw(); }, { 'data-value': id }));
      });
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Chọn hình', en: 'Pick a shape' }, 'span', 'wk-label'), shapes])]));
      pane.appendChild(art);
      pane.appendChild(h('div.sy-row', null, [bi({ vi: 'Số đường gấp khít:', en: 'Lines that fold shut:' }, 'span', 'wk-label'), count]));
      pane.appendChild(lines);
      pane.appendChild(msg);
      pane.appendChild(h('p.sy-note', null, bi({ vi: 'Bấm từng đường xem hai nửa có đè khít không.', en: 'Press each line to see whether the halves land on each other.' })));
      function draw() {
        var V = verts(st.shape), cands = model.foldCandidates(st.shape), k = 1.45, ox = 36, oy = 42, s = '';
        s += '<polygon points="' + put(V, ox, oy, k) + '" fill="#e0e7ff" stroke="' + DPURPLE + '" stroke-width="4" stroke-linejoin="round"/>';
        var rings = [];
        cands.forEach(function (c) {
          var seg = segment(V, c.angle, 10), a = seg.angle * Math.PI / 180;
          /* số đặt ở đầu x2,y2; nếu đè vòng số trước thì đặt ở đầu kia của đường */
          function ringAt(px, py, dir) { return [ox + px * k + dir * 14 * Math.cos(a), oy + py * k + dir * 14 * Math.sin(a)]; }
          var ring = ringAt(seg.x2, seg.y2, 1);
          if (rings.some(function (q) { return Math.hypot(q[0] - ring[0], q[1] - ring[1]) < 34; })) ring = ringAt(seg.x1, seg.y1, -1);
          rings.push(ring);
          var col = st.tried[c.id] ? (c.ok ? GREEN : RED) : MUTED;
          s += '<line class="ax" x1="' + (ox + seg.x1 * k).toFixed(1) + '" y1="' + (oy + seg.y1 * k).toFixed(1) + '" x2="' + (ox + seg.x2 * k).toFixed(1) +
            '" y2="' + (oy + seg.y2 * k).toFixed(1) + '" stroke="' + col + '" stroke-width="3.5" stroke-dasharray="9 7"/>';
          s += '<circle class="ring" cx="' + ring[0].toFixed(1) + '" cy="' + ring[1].toFixed(1) +
            '" r="15" fill="#ffffff" stroke="' + col + '" stroke-width="2.5"/>';
          s += num(ring[0].toFixed(1), (ring[1] + 8).toFixed(1), String(c.label), col, 24);
        });
        s += num(332, 74, String(Object.keys(st.tried).length ? cands.filter(function (c) { return st.tried[c.id] && c.ok; }).length : 0), GREEN, 48);
        s += S.arrow(236, 120, 272, 120, MUTED);
        /* đáp số chỉ hiện khi con đã thử hết các đường (trước đó là dấu ?) */
        var allTried = cands.every(function (c) { return st.tried[c.id]; });
        s += num(332, 178, allTried ? String(model.axesOf(st.shape)) : '?', DPURPLE, 48);
        art.innerHTML = frame(400, 240, s);
        count.textContent = Object.keys(st.tried).length ? cands.filter(function (c) { return st.tried[c.id] && c.ok; }).length + ' / ' + cands.length : '—';
        KL.ui.clear(lines);
        cands.forEach(function (c) {
          lines.appendChild(btn('line', { vi: 'Đường ' + c.label, en: 'Line ' + c.label }, function () { tryLine(c.id); }, { 'data-value': c.id }));
        });
        Array.prototype.forEach.call(shapes.children, function (b) {
          if (b.getAttribute('data-role') === 'shape') b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.shape ? 'true' : 'false');
        });
      }
      function tryLine(id) {
        var cands = model.foldCandidates(st.shape), hit = cands.filter(function (c) { return c.id === id; })[0];
        st.tried[id] = true;
        var all = cands.every(function (c) { return st.tried[c.id]; });
        if (hit.ok) setMsg(msg, { vi: 'Khít! Đường ' + hit.label + ' là đường đối xứng.', en: 'It folds shut! Line ' + hit.label + ' is a line of symmetry.' });
        else setMsg(msg, { vi: 'Lệch. Hai nửa thò ra ngoài, đường ' + hit.label + ' không phải đường đối xứng.', en: 'Not shut. The halves stick out, so line ' + hit.label + ' is not a line of symmetry.' });
        if (all) {
          var n = model.axesOf(st.shape);
          setMsg(msg, { vi: 'Hình này gấp khít được ' + n + ' đường.', en: 'This shape folds shut along ' + n + (n === 1 ? ' line.' : ' lines.') });
          if (st.shape === 'square' && n === 4 && !st.done.sq) { st.done.sq = true; ctx.done('fold4'); }
          if (st.shape === 'parallelogram' && !st.done.pa) { st.done.pa = true; ctx.done('fold0'); }
        }
        draw();
      }
      draw();
      setMsg(msg, { vi: 'Chọn một hình rồi bấm từng đường.', en: 'Pick a shape, then press each line.' });
    })();

    /* ---------------- bàn 2: TÔ NỬA KIA ---------------- */
    (function () {
      var pane = panes.mirror, st = { level: 0, picked: {}, solved: {} };
      var art = h('div'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'mirror-msg' });
      var grid = h('div.sy-grid', { 'data-role': 'grid' });
      pane.appendChild(art);
      pane.appendChild(grid);
      pane.appendChild(h('div.sy-row', { 'data-role': 'mirror-row' }, [
        btn('mirror-check', { vi: 'Kiểm tra', en: 'Check' }, function () { check(); }),
        btn('mirror-next', { vi: 'Hình khác', en: 'Another one' }, function () { st.level++; st.picked = {}; draw(); }),
        btn('mirror-clear', { vi: 'Xoá bớt', en: 'Erase' }, function () { st.picked = {}; draw(); })
      ]));
      pane.appendChild(msg);
      function draw() {
        var p = model.mirrorPattern(st.level), s = '';
        s += wt(96, 44, 'Đường kẻ', 'Fold line', { size: 22, weight: 800, fill: DPURPLE });
        s += p.axis === 'v'
          ? '<line x1="196" y1="20" x2="196" y2="180" stroke="' + DPURPLE + '" stroke-width="5" stroke-dasharray="10 8"/>'
          : '<line x1="20" y1="104" x2="190" y2="104" stroke="' + DPURPLE + '" stroke-width="5" stroke-dasharray="10 8"/>';
        s += wt(306, 44, 'Tô bên kia', 'Fill across', { size: 22, weight: 800, fill: INK });
        s += num(306, 120, String(p.cells.length + p.answer.length), DPURPLE, 44);
        s += wt(306, 158, 'ô cả hình', 'cells total', { size: 22, weight: 700, fill: MUTED });
        art.innerHTML = frame(400, 200, s);
        KL.ui.clear(grid);
        grid.style.gridTemplateColumns = 'repeat(' + GRID.cols + ', 46px)';
        for (var i = 0; i < GRID.cols * GRID.rows; i++) {
          (function (idx) {
            var rc = model.cellRC(idx), side = model.cellSide(idx, p.axis);
            var cls = 'sy-cell';
            if (p.cells.indexOf(idx) >= 0) cls += ' sy-given';   // chỉ các ô đã tô; ô còn lại của nửa cho sẵn để trắng và vẫn khoá
            if (st.picked[idx]) cls += ' sy-pick';
            if (p.axis === 'v' && rc[1] === GRID.cols / 2 - 1) cls += ' sy-axv';
            if (p.axis === 'h' && rc[0] === GRID.rows / 2 - 1) cls += ' sy-axh';
            var b = h('button', {
              type: 'button', 'class': cls, 'data-role': 'cell', 'data-value': String(idx),
              'aria-label': 'Hàng ' + (rc[0] + 1) + ', cột ' + (rc[1] + 1) + ' | Row ' + (rc[0] + 1) + ', column ' + (rc[1] + 1),
              disabled: side === 'given', onclick: function () { if (side !== 'given') { st.picked[idx] = !st.picked[idx]; draw(); } }
            });
            grid.appendChild(b);
          })(i);
        }
      }
      function check() {
        var p = model.mirrorPattern(st.level), picked = Object.keys(st.picked).filter(function (k) { return st.picked[k]; }).map(Number);
        if (!picked.length) { setMsg(msg, { vi: 'Con chưa tô ô nào. Hãy bấm các ô bên kia đường kẻ.', en: 'No cell yet. Press cells on the other side of the line.' }); return; }
        if (model.mirrorOk(st.level, picked)) {
          setMsg(msg, { vi: 'Đúng! Gấp theo đường kẻ là hai nửa đè khít.', en: 'Yes! Fold along the line and the halves match.' });
          if (!st.solved[st.level]) {
            st.solved[st.level] = true;
            if (Object.keys(st.solved).length >= 2) ctx.done('mirror');
          }
        } else {
          var miss = p.answer.filter(function (i) { return picked.indexOf(i) < 0; }).length;
          var extra = picked.filter(function (i) { return p.answer.indexOf(i) < 0; }).length;
          setMsg(msg, { vi: 'Còn thiếu ' + miss + ' ô, tô thừa ' + extra + ' ô. Đếm ô cách đường kẻ cho bằng nhau.', en: 'Missing ' + miss + (miss === 1 ? ' cell, ' : ' cells, ') + extra + ' too many. Count cells away from the line on both sides.' });
        }
      }
      draw();
      setMsg(msg, { vi: 'Tô các ô để nửa bên kia giống nửa bên này.', en: 'Fill the cells so the other half matches.' });
    })();

    /* ---------------- bàn 3: LĂN VÀ XẾP ---------------- */
    (function () {
      var pane = panes.solid, st = { mode: 'roll', picked: {}, rolls: 0 };
      var art = h('div'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'solid-msg' });
      var modeSeg = h('div.wk-seg', { role: 'group', 'data-role': 'mode' });
      var picks = h('div.sy-row', { 'data-role': 'solid-row' });
      pane.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Câu hỏi', en: 'Question' }, 'span', 'wk-label'), modeSeg])]));
      pane.appendChild(art);
      pane.appendChild(picks);
      pane.appendChild(h('div.sy-row', null, [btn('solid-check', { vi: 'Kiểm tra', en: 'Check' }, function () { check(); })]));
      pane.appendChild(msg);
      [['roll', { vi: 'lăn được', en: 'can roll' }], ['stack', { vi: 'xếp chồng vững', en: 'stack well' }]].forEach(function (row) {
        modeSeg.appendChild(btn('mode', row[1], function () { st.mode = row[0]; st.picked = {}; draw(); }, { 'data-value': row[0] }));
      });
      function want(solid) {
        return st.mode === 'roll' ? model.isSolidRollable(solid) : model.stacksSteadily(solid);
      }
      function draw() {
        var s = '', i;
        for (i = 0; i < SOLID_IDS.length; i++) {
          s += solid(SOLID_IDS[i], 52 + i * 97, 82, 54);
          s += num(52 + i * 97, 166, String(i + 1), INK, 28);
        }
        art.innerHTML = frame(400, 190, s);
        KL.ui.clear(picks);
        SOLID_IDS.forEach(function (id, k) {
          var lab = model.solidLabel(id);
          picks.appendChild(btn('solid', { vi: (k + 1) + '. ' + lab.vi, en: (k + 1) + '. ' + lab.en },
            function () { st.picked[id] = !st.picked[id]; draw(); }, { 'data-value': id, 'aria-pressed': st.picked[id] ? 'true' : 'false' }));
        });
        Array.prototype.forEach.call(modeSeg.children, function (b) {
          if (b.getAttribute('data-value')) b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.mode ? 'true' : 'false');
        });
      }
      function check() {
        var picked = Object.keys(st.picked).filter(function (k) { return st.picked[k]; });
        if (!picked.length) { setMsg(msg, { vi: 'Con chưa chọn khối nào.', en: 'No block chosen yet.' }); return; }
        var good = picked.every(function (id) { return want(id); });
        var need = (st.mode === 'roll' ? model.rollSet() : model.stackSet()).filter(function (id) { return picked.indexOf(id) < 0; });
        var label = st.mode === 'roll' ? { vi: 'lăn được', en: 'can roll' } : { vi: 'xếp chồng vững', en: 'stack well' };
        if (good && !need.length) {
          setMsg(msg, { vi: 'Đúng! Cả ' + picked.length + ' khối này đều ' + label.vi + '.', en: 'Yes! All ' + picked.length + ' of these ' + label.en + '.' });
          if (st.mode === 'roll') {
            st.rolls++;
            if (st.rolls >= 2) ctx.done('roll');
          } else ctx.done('stack');
        } else if (!good) {
          var bad = picked.filter(function (id) { return !want(id); })[0];
          setMsg(msg, st.mode === 'roll'
            ? { vi: model.solidLabel(bad).vi + ' có mặt phẳng nên không lăn, nó chỉ trượt.', en: 'The ' + model.solidLabel(bad).en + ' has flat faces, so it slides instead of rolling.' }
            : { vi: model.solidLabel(bad).vi + ' lăn ra khỏi chồng vì thiếu mặt phẳng.', en: 'The ' + model.solidLabel(bad).en + ' rolls out of the stack: too few flat faces.' });
        } else {
          setMsg(msg, { vi: 'Đúng rồi, nhưng còn thiếu ' + model.solidLabel(need[0]).vi + '.', en: 'Right so far, but the ' + model.solidLabel(need[0]).en + ' is missing.' });
        }
      }
      draw();
      setMsg(msg, { vi: 'Chọn các khối, rồi bấm Kiểm tra.', en: 'Choose blocks, then press Check.' });
    })();

    showTab('fold');
    return { destroy: function () {} };
  }
  foldAndBuild.model = model;

  KL.registerWidget('m3-symmetry/fold-and-build', foldAndBuild);
})(typeof window !== 'undefined' ? window : globalThis);
/* Đường đối xứng: mở rộng (Toán 6 KNTT Bài 21); khối lập phương, khối hộp chữ nhật: Toán 3 KNTT Bài 21. */
