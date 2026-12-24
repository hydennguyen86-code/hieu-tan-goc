/* b8-movement widgets: "b8-movement/lever-lab" (Science 8, Chapter VII, Lesson 31: Human musculoskeletal system).
 * Three views:
 *   1) Bộ xương (parts): find the skull, trunk and limb bones. Opens with nothing selected.
 *   2) Đòn bẩy tay (arm): opens at rest; bend or straighten to see which muscle contracts and where it pulls.
 *   3) Lưng & xương (health): sitting straight or crooked (seen from behind), healthy bone or osteoporosis (magnified).
 * Pure model & drawing helpers exported at KL.widgets['b8-movement/lever-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626',
    GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed', BONE = '#fef3c7', BONE_EDGE = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function pic(inner, h) {
    h = h || 240;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) {
    return T(x, y, vi, en, { size: size || 22, weight: 700, fill: color || INK, anchor: anchor });
  }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }

  var PARTS = {
    head: {
      id: 'head', name: q('Xương đầu', 'Skull'),
      role: q('Bảo vệ não và tạo hình khuôn mặt; các khớp sọ là khớp bất động.', 'Protects the brain and shapes the face; skull joints are fixed.')
    },
    trunk: {
      id: 'trunk', name: q('Xương thân', 'Trunk bones'),
      role: q('Nâng đỡ cơ thể, che chở tim và phổi.', 'Holds the body up and shelters the heart and lungs.')
    },
    limbs: {
      id: 'limbs', name: q('Xương chi', 'Limb bones'),
      role: q('Xương ở tay và chân nối với nhau qua các khớp động, giúp cầm nắm và đi lại.', 'Bones in the arms and legs meet at movable joints, for gripping and walking.')
    }
  };

  function armState(mode) {
    if (mode === 'rest') {
      return {
        mode: 'rest', biceps: 'relaxed', triceps: 'relaxed', fulcrum: 'elbow',
        desc: q('Hai cơ đều đang nghỉ. Con bấm một nút để tay cử động.', 'Both muscles are resting. Press a button to move the arm.')
      };
    }
    if (mode === 'extend') {
      return {
        mode: 'extend', biceps: 'relaxed', triceps: 'contracted', fulcrum: 'elbow',
        desc: q('Khi duỗi tay: cơ sau (cơ tam đầu) co, kéo mỏm xương phía sau khuỷu nên cẳng tay duỗi ra; cơ trước (cơ nhị đầu) dãn.', 'Straightening: the back muscle (triceps) contracts and pulls the bony tip behind the elbow, so the forearm straightens; the front muscle (biceps) relaxes.')
      };
    }
    return {
      mode: 'flex', biceps: 'contracted', triceps: 'relaxed', fulcrum: 'elbow',
      desc: q('Khi co tay: cơ trước (cơ nhị đầu) co ngắn, kéo xương cẳng tay quay lên quanh khớp khuỷu; cơ sau (cơ tam đầu) dãn.', 'Bending: the front muscle (biceps) contracts and pulls the forearm up around the elbow joint; the back muscle (triceps) relaxes.')
    };
  }

  function boneHealth(state) {
    if (state === 'osteoporosis') {
      return {
        state: 'osteoporosis', density: 'low', fractureRisk: 'high', minerals: 'deficient',
        desc: q('Khối lượng xương giảm. Con so lỗ và vách xương trong hai hình.', 'There is less bone. Compare the holes and the bone walls in the two pictures.')
      };
    }
    return {
      state: 'normal', density: 'high', fractureRisk: 'low', minerals: 'sufficient',
      desc: q('Xương khoẻ có đủ cả chất khoáng và chất hữu cơ.', 'Healthy bone has enough of both minerals and organic matter.')
    };
  }

  function postureRisk(state) {
    if (state === 'slouch') {
      return {
        state: 'slouch', spine: 'curved', risk: 'scoliosis',   // code kept for tests/b8-cum4-bosung.test.js; the shown words do not claim that posture causes scoliosis
        desc: q('Ngồi lệch hoặc mang nặng một bên lâu làm lưng dễ mỏi và đau.', 'Sitting crooked or carrying a heavy load on one side for long makes the back tire and ache.')
      };
    }
    return {
      state: 'good', spine: 'aligned', risk: 'low',
      desc: q('Ngồi thẳng, hai vai cân thì lưng đỡ mỏi.', 'Sitting straight with level shoulders tires the back less.')
    };
  }

  /* ---------- Drawing kit. Two-language labels are size 23 (EN 18). ---------- */
  var SKIN = '#fde8d0', SKIN_EDGE = '#d6a77a', TENDON = '#94a3b8', PULL = '#111827', JOINT = '#0369a1', PALE = '#fecaca', ACTIVE = '#ef4444';
  function card(inner, h) { return pic(inner, h); }
  function t23(x, y, vi, en, color, anchor) { return T(x, y, vi, en, { size: 23, weight: 800, fill: color || '#0f172a', anchor: anchor }); }
  function line(a, b, color, w) {
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  }
  function path(d, fill, stroke, w, extra) {
    return '<path ' + (extra || '') + ' d="' + d + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* One arm seen from the side. Both muscles run from the upper-arm bone, across the elbow, to the forearm bone: the front one in
   * front of the joint, the back one to the bony tip BEHIND the joint. `ox` moves the arm sideways. */
  function armGeometry(mode, ox) {
    var E = [ox, 160], W = mode === 'flex' ? [ox + 108, 109] : mode === 'extend' ? [ox + 52, 240] : [ox + 84, 212];
    var d = Math.hypot(W[0] - E[0], W[1] - E[1]), u = [(W[0] - E[0]) / d, (W[1] - E[1]) / d];
    function along(k) { return [r1(E[0] + u[0] * k), r1(E[1] + u[1] * k)]; }
    return { elbow: E, wrist: W, hand: along(d + 22), front: along(34), back: along(-20), u: u };
  }
  function muscle(side, ox, end, fat, color, cls) {
    var top = [ox + side * 5, 38], p = [ox + side * 18, 58], c = [r1((p[0] + end[0]) / 2), r1((p[1] + end[1]) / 2)];
    var len = Math.hypot(end[0] - p[0], end[1] - p[1]), deg = r1(Math.atan2(end[1] - p[1], end[0] - p[0]) * 180 / Math.PI);
    return path('M' + top.join(',') + ' L' + p.join(',') + ' L' + end.join(','), 'none', TENDON, 6) +
      '<ellipse class="' + cls + '" cx="' + c[0] + '" cy="' + c[1] + '" rx="' + r1(len * 0.38) + '" ry="' + fat + '" transform="rotate(' + deg + ' ' + c[0] + ' ' + c[1] + ')" fill="' + color + '" stroke="#b91c1c" stroke-width="2.5"/>';
  }
  /** mode 'flex' | 'extend' | 'rest'; show = colour the working muscle and draw its pull, starting where it is attached. */
  function armParts(mode, ox, show) {
    var g = armGeometry(mode, ox), E = g.elbow, W = g.wrist, H = g.hand, flex = mode === 'flex', ext = mode === 'extend';
    var limb = 'M' + (ox - 2) + ',30 L' + (ox - 2) + ',160 L' + W[0] + ',' + W[1];
    var fist = [-7, 1, 9].map(function (k) {
      var a = [H[0] + g.u[0] * 8 - g.u[1] * k, H[1] + g.u[1] * 8 + g.u[0] * k];
      return line([r1(a[0]), r1(a[1])], [r1(a[0] + g.u[0] * 12), r1(a[1] + g.u[1] * 12)], SKIN_EDGE, 2.5);
    }).join('');
    var s = path(limb, 'none', SKIN_EDGE, 62) + dot(H[0], H[1], 25, SKIN, SKIN_EDGE, 2.5) + path(limb, 'none', SKIN, 57) + fist +
      line([ox, 32], E, BONE_EDGE, 17) + line([ox, 32], E, BONE, 12) + line(g.back, W, BONE_EDGE, 15) + line(g.back, W, BONE, 10) +
      muscle(1, ox, g.front, flex ? 16 : ext ? 9 : 11, show && flex ? ACTIVE : PALE, 'biceps') +
      muscle(-1, ox, g.back, ext ? 14 : flex ? 8 : 10, show && ext ? ACTIVE : PALE, 'triceps') +
      dot(E[0], E[1], 9, JOINT, '#fff', 2.5);
    if (show && (flex || ext)) {
      var from = flex ? g.front : g.back, q = [ox + (flex ? 18 : -18), 58], L = Math.hypot(q[0] - from[0], q[1] - from[1]);
      var to = [r1(from[0] + (q[0] - from[0]) * 56 / L), r1(from[1] + (q[1] - from[1]) * 56 / L)];
      s += '<g class="pull">' + arrow(from[0], from[1], to[0], to[1], '#fff', 10) + arrow(from[0], from[1], to[0], to[1], PULL, 5) + dot(from[0], from[1], 5, PULL) + '</g>';
    }
    return s;
  }
  function armSvg(mode) {
    var flex = mode === 'flex', ext = mode === 'extend', ox = 90, joint = [ox + 13, 164];
    var s = armParts(mode, ox, true);
    if (flex) s += t23(178, 44, 'Cơ trước co', 'Front contracts', '#b91c1c', 'start') + line(joint, [178, 212], JOINT, 2) + t23(184, 220, 'Khớp khuỷu', 'Elbow joint', JOINT, 'start');
    else if (ext) s += t23(178, 60, 'Cơ sau co', 'Back contracts', '#b91c1c', 'start') + line(joint, [178, 166], JOINT, 2) + t23(184, 172, 'Khớp khuỷu', 'Elbow joint', JOINT, 'start');
    else s += t23(178, 60, 'Tay đang nghỉ', 'The arm is at rest', INK, 'start') + line(joint, [204, 146], JOINT, 2) + t23(210, 144, 'Khớp khuỷu', 'Elbow joint', JOINT, 'start');
    return card(s, 300);
  }

  /* The skeleton from the front: skull with a jaw, vertebrae, curved ribs, pelvis, TWO bones in each forearm and lower leg.
   * Collar bones and hip bones carry the arms and legs, so they are coloured with the limbs. */
  function skeleton(sel) {
    function tone(id) { return sel === id ? { e: '#b91c1c', f: '#fde68a' } : { e: BONE_EDGE, f: BONE }; }
    function bone(a, b, c, w) { return line(a, b, c.e, w + 3.5) + line(a, b, c.f, w); }
    var h = tone('head'), k = tone('trunk'), l = tone('limbs'), cx = 96, i, s = '';
    var limbs = [-1, 1].map(function (m) {
      function X(d) { return cx + m * d; }
      return line([X(4), 101], [X(38), 95], l.e, 4.5) +
        path('M' + (cx + m * 5) + ',206 C' + (cx + m * 12) + ',194 ' + (cx + m * 30) + ',188 ' + (cx + m * 33) + ',198 C' + (cx + m * 34) + ',210 ' + (cx + m * 24) + ',214 ' + (cx + m * 19) + ',222 L' + (cx + m * 4) + ',230 Z', l.f, l.e, 2.5, 'class="pelvis"') +
        bone([X(40), 98], [X(50), 154], l, 5) + bone([X(48), 162], [X(56), 210], l, 3) + bone([X(55), 160], [X(63), 207], l, 3) +
        [0, 1, 2, 3].map(function (n) { return line([X(57 + n * 3), 217], [X(56 + n * 5), 232 - Math.abs(n - 1.5) * 2], l.e, 2.5); }).join('') +
        bone([X(17), 214], [X(20), 268], l, 7) + dot(X(20), 276, 4.5, l.f, l.e, 2) +
        bone([X(18), 285], [X(17), 330], l, 5) + bone([X(26), 287], [X(24), 329], l, 2) +
        path('M' + X(15) + ',338 L' + X(34) + ',343', 'none', l.e, 7) + path('M' + X(15) + ',338 L' + X(34) + ',343', 'none', l.f, 3.5);
    }).join('');
    for (i = 0; i < 4; i++) s += '<rect class="vertebra" x="' + (cx - 5) + '" y="' + (78 + i * 6) + '" width="10" height="4.5" rx="1.5" fill="' + k.f + '" stroke="' + k.e + '" stroke-width="1.5"/>';
    for (i = 0; i < 5; i++) s += '<rect class="vertebra" x="' + (cx - 7) + '" y="' + (166 + i * 8) + '" width="14" height="6.5" rx="2" fill="' + k.f + '" stroke="' + k.e + '" stroke-width="1.5"/>';
    s += line([cx, 104], [cx, 164], k.e, 5);
    [-1, 1].forEach(function (m) {
      [22, 27, 30, 32, 32, 30, 26].forEach(function (w, n) {
        var y = 104 + n * 8;
        s += path('M' + (cx + m * 4) + ',' + (y + 2) + ' C' + (cx + m * w * 0.7) + ',' + (y - 6) + ' ' + (cx + m * (w + 5)) + ',' + (y + 1) + ' ' + (cx + m * w) + ',' + (y + 10), 'none', k.e, 3, 'class="rib"');
      });
    });
    s += path('M' + (cx - 7) + ',207 H' + (cx + 7) + ' L' + cx + ',228 Z', k.f, k.e, 2, 'class="sacrum"');
    s += path('M' + (cx - 3.5) + ',102 H' + (cx + 3.5) + ' V144 L' + cx + ',152 L' + (cx - 3.5) + ',144 Z', k.f, k.e, 2, 'class="sternum"');
    var head = path('M74,40 C72,8 120,8 118,40 C118,50 112,52 111,58 H81 C80,52 74,50 74,40 Z', h.f, h.e, 2.5) +
      path('M80,54 C80,66 86,74 96,74 C106,74 112,66 112,54 L108,60 H84 Z', h.f, h.e, 2.5, 'class="jaw"') +
      '<ellipse cx="86.500" cy="41" rx="6" ry="6.500" fill="' + h.e + '"/><ellipse cx="105.500" cy="41" rx="6" ry="6.500" fill="' + h.e + '"/>' +
      path('M96,46 L99,52 H93 Z', h.e) + line([87, 64], [105, 64], h.e, 1.5);
    return '<g class="sk-limbs">' + limbs + '</g><g class="sk-trunk">' + s + '</g><g class="sk-head">' + head + '</g>';
  }
  function partsSvg(sel) {
    var rows = [['head', '1. Xương đầu', '1. Skull', 14], ['trunk', '2. Xương thân', '2. Trunk', 114], ['limbs', '3. Xương chi', '3. Limbs', 252]];
    return card(skeleton(sel) + rows.map(function (r) {
      var on = sel === r[0];
      return box(196, r[3], 194, 70, on ? '#b91c1c' : '#cbd5e1', on ? '#fef2f2' : '#fff') + t23(293, r[3] + 30, r[1], r[2], on ? '#b91c1c' : INK);
    }).join(''), 356);
  }

  /* A back seen from behind, vertebra by vertebra. kind 'good' | 'slouch' (leaning to one side) | 'curved' (a spine with a side curve). */
  function backParts(kind) {
    var cx = 106, n = 14, i;
    function off(v) { return kind === 'slouch' ? 30 * (1 - v) * (1 - v) - 16 * Math.sin(Math.PI * v) : kind === 'curved' ? 10 * Math.sin(2 * Math.PI * v) : 0; }
    function at(v) { return [r1(cx + off(v)), r1(66 + v * 112)]; }
    var neck = at(0), tilt = kind === 'slouch' ? 9 : kind === 'curved' ? 3 : 0, sx = neck[0], s = '';
    s += dot(sx + (kind === 'slouch' ? 9 : 0), 36, 22, '#334155') + line([sx + (kind === 'slouch' ? 5 : 0), 54], [sx, 72], SKIN, 18);
    s += path('M' + (sx - 12) + ',70 Q' + (sx - 48) + ',' + (72 - tilt) + ' ' + (sx - 54) + ',' + (96 - tilt) + ' Q' + (cx - 44) + ',150 ' + (cx - 38) + ',192 H' + (cx + 38) + ' Q' + (cx + 44) + ',150 ' + (sx + 54) + ',' + (96 + tilt) + ' Q' + (sx + 48) + ',' + (72 + tilt) + ' ' + (sx + 12) + ',70 Z', '#e0f2fe', '#7dd3fc', 2.5);
    s += [-1, 1].map(function (m) { return path('M' + (cx + m * 4) + ',184 Q' + (cx + m * 26) + ',166 ' + (cx + m * 30) + ',176 Q' + (cx + m * 26) + ',190 ' + (cx + m * 5) + ',192 Z', BONE, BONE_EDGE, 2); }).join('');
    for (i = 0; i < n; i++) {
      var v = i / (n - 1), p = at(v), a = at(Math.max(0, v - 0.01)), b = at(Math.min(1, v + 0.01)), w = r1(10 + 6 * v);
      var deg = r1(-Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI);
      s += '<rect class="vertebra" x="' + r1(p[0] - w / 2) + '" y="' + r1(p[1] - 3) + '" width="' + w + '" height="6" rx="2" transform="rotate(' + deg + ' ' + p[0] + ' ' + p[1] + ')" fill="' + BONE + '" stroke="' + BONE_EDGE + '" stroke-width="1.5"/>';
    }
    return s;
  }
  /* A magnified round piece of bone, same outer size in both states; only holes and walls differ. */
  function boneParts(state) {
    var cx = 302, cy = 100, s = dot(cx, cy, 72, BONE_EDGE), holes = [], i, j;
    if (state === 'osteoporosis') holes = [[-36, -26, 20], [6, -42, 21], [43, -13, 19], [-42, 18, 18], [-1, 3, 22], [35, 32, 20], [-8, 47, 19]];
    else for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) if (i * i + j * j < 7) holes.push([i * 24, j * 24, 7]);
    holes.forEach(function (h) { s += '<circle class="hole" cx="' + (cx + h[0]) + '" cy="' + (cy + h[1]) + '" r="' + h[2] + '" fill="#fffbeb"/>'; });
    return s;
  }
  function healthSvg(posture, bone) {
    var osteo = bone === 'osteoporosis';
    var name = posture === 'slouch' ? ['Ngồi lệch', 'Sitting crooked'] : posture === 'curved' ? ['Cột sống vẹo', 'A curved spine'] : ['Lưng thẳng', 'A straight back'];
    return card(box(8, 8, 196, 296, '#0369a1', '#f0f9ff') + backParts(posture) + t23(106, 222, name[0], name[1], '#0369a1') +
      t23(106, 273, 'nhìn từ sau', 'seen from behind', INK) +
      box(212, 8, 180, 296, BONE_EDGE, '#fffbeb') + boneParts(bone) + t23(302, 222, osteo ? 'Loãng xương' : 'Xương khoẻ', osteo ? 'Osteoporosis' : 'Healthy bone', '#92400e') +
      t23(302, 273, 'phóng to', 'magnified', INK), 312);
  }

  var model = {
    parts: function () { return ['head', 'trunk', 'limbs']; },
    partInfo: function (id) { return PARTS[id] || PARTS.head; },
    armState: armState,
    boneHealth: boneHealth,
    postureRisk: postureRisk,
    draw: { pic: pic, lab: lab, box: box, t23: t23, line: line, path: path, dot: dot, armGeometry: armGeometry, armParts: armParts, partsSvg: partsSvg, armSvg: armSvg, healthSvg: healthSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, red: RED, green: GREEN, orange: ORANGE, purple: PURPLE, bone: BONE, boneEdge: BONE_EDGE }
  };

  function leverLab(host, opts) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var doneCb = (opts && opts.done) || function () {};
    var reported = {};
    function reportDone(id) {
      if (!reported[id]) {
        reported[id] = true;
        doneCb(id);
      }
    }
    var seen = {};
    function visit(key, required, task) {
      seen[key] = true;
      if (required.every(function (id) { return seen[id]; })) reportDone(task);
    }
    var st = { tab: 'parts', part: '', arm: 'rest', posture: 'good', bone: 'normal' };

    KL.ui.addStyle('b8-movement', '.mv8-lab .wk-seg button{min-height:44px}.mv8-pane[hidden]{display:none}.mv8-row{margin-top:.6rem}.mv8-note{margin-top:.65rem;padding:.75rem;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1}');

    var rootEl = h('div.mv8-lab');
    var tabs = h('div.wk-seg', { role: 'group', 'aria-label': 'Chọn phần xem / Choose a view' });
    var panes = {};

    var tabDefs = [
      ['parts', '1. Bộ xương', '1. Skeleton'],
      ['arm', '2. Đòn bẩy tay', '2. Arm lever'],
      ['health', '3. Lưng & xương', '3. Back & bone']
    ];
    var tabBtns = tabDefs.map(function (td) {
      var b = h('button', {
        type: 'button',
        'data-tab': td[0],
        'aria-pressed': td[0] === st.tab ? 'true' : 'false',
        onclick: function () { st.tab = td[0]; render(); }
      }, [bi(q(td[1], td[2]), 'span')]);
      tabs.appendChild(b);
      return b;
    });
    rootEl.appendChild(tabs);

    /* Pane 1: parts */
    var pParts = h('div.mv8-pane');
    var partsFig = h('div.fig', { role: 'img' });
    var partsNote = h('div.mv8-note', { 'aria-live': 'polite' });
    var partDefs = [
      ['head', 'Xương đầu', 'Skull'],
      ['trunk', 'Xương thân', 'Trunk'],
      ['limbs', 'Xương chi', 'Limbs']
    ];
    var partBtns = partDefs.map(function (pd) {
      return h('button', {
        type: 'button',
        'data-part': pd[0],
        'aria-pressed': pd[0] === st.part ? 'true' : 'false',
        onclick: function () {
          st.part = pd[0];
          visit(pd[0], ['head', 'trunk', 'limbs'], 'parts');
          render();
        }
      }, [bi(q(pd[1], pd[2]), 'span')]);
    });
    pParts.appendChild(partsFig);
    pParts.appendChild(h('div.mv8-row', null, [h('div.wk-seg', { role: 'group', 'aria-label': 'Phần của bộ xương / Part of the skeleton' }, partBtns)]));
    pParts.appendChild(partsNote);
    panes.parts = pParts;

    /* Pane 2: arm lever */
    var pArm = h('div.mv8-pane');
    var armFig = h('div.fig', { role: 'img' });
    var armNote = h('div.mv8-note', { 'aria-live': 'polite' });
    var armDefs = [
      ['flex', 'Co tay', 'Bend'],
      ['extend', 'Duỗi tay', 'Straighten']
    ];
    var armBtns = armDefs.map(function (ad) {
      return h('button', {
        type: 'button',
        'data-arm': ad[0],
        'aria-pressed': ad[0] === st.arm ? 'true' : 'false',
        onclick: function () {
          st.arm = ad[0];
          reportDone(ad[0]);
          render();
        }
      }, [bi(q(ad[1], ad[2]), 'span')]);
    });
    pArm.appendChild(armFig);
    pArm.appendChild(h('div.mv8-row', null, [h('div.wk-seg', { role: 'group', 'aria-label': 'Cử động của tay / Arm movement' }, armBtns)]));
    pArm.appendChild(armNote);
    panes.arm = pArm;

    /* Pane 3: spine & bone */
    var pHealth = h('div.mv8-pane');
    var healthFig = h('div.fig', { role: 'img' });
    var healthNote = h('div.mv8-note', { 'aria-live': 'polite' });
    var postureDefs = [
      ['good', 'Ngồi thẳng', 'Sitting straight'],
      ['slouch', 'Ngồi lệch', 'Sitting crooked']
    ];
    var postureBtns = postureDefs.map(function (pd) {
      return h('button', {
        type: 'button',
        'data-posture': pd[0],
        'aria-pressed': pd[0] === st.posture ? 'true' : 'false',
        onclick: function () {
          st.posture = pd[0];
          if (pd[0] === 'slouch') visit('slouch', ['slouch', 'osteoporosis'], 'health');
          render();
        }
      }, [bi(q(pd[1], pd[2]), 'span')]);
    });
    var boneDefs = [
      ['normal', 'Xương khoẻ', 'Healthy bone'],
      ['osteoporosis', 'Loãng xương', 'Osteoporosis']
    ];
    var boneBtns = boneDefs.map(function (bd) {
      return h('button', {
        type: 'button',
        'data-bone': bd[0],
        'aria-pressed': bd[0] === st.bone ? 'true' : 'false',
        onclick: function () {
          st.bone = bd[0];
          if (bd[0] === 'osteoporosis') visit('osteoporosis', ['slouch', 'osteoporosis'], 'health');
          render();
        }
      }, [bi(q(bd[1], bd[2]), 'span')]);
    });
    pHealth.appendChild(healthFig);
    pHealth.appendChild(h('div.mv8-row', null, [h('div.wk-seg', { role: 'group', 'aria-label': 'Tư thế ngồi / Sitting posture' }, postureBtns)]));
    pHealth.appendChild(h('div.mv8-row', null, [h('div.wk-seg', { role: 'group', 'aria-label': 'Mẩu xương / Piece of bone' }, boneBtns)]));
    pHealth.appendChild(healthNote);
    panes.health = pHealth;

    Object.keys(panes).forEach(function (k) { rootEl.appendChild(panes[k]); });

    function render() {
      tabBtns.forEach(function (b) {
        var on = b.getAttribute('data-tab') === st.tab;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      partBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-part') === st.part ? 'true' : 'false');
      });
      armBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-arm') === st.arm ? 'true' : 'false');
      });
      postureBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-posture') === st.posture ? 'true' : 'false');
      });
      boneBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-bone') === st.bone ? 'true' : 'false');
      });
      Object.keys(panes).forEach(function (k) { panes[k].hidden = k !== st.tab; });

      partsFig.innerHTML = partsSvg(st.part);
      KL.ui.clear(partsNote);
      partsNote.appendChild(bi(st.part ? PARTS[st.part].role : q('Con bấm một phần để tìm nó trên bộ xương.', 'Press a part to find it on the skeleton.'), 'p'));
      partsFig.setAttribute('aria-label', 'Bộ xương người nhìn từ phía trước / A human skeleton seen from the front');

      armFig.innerHTML = armSvg(st.arm);
      armFig.setAttribute('aria-label', 'Xương, khớp khuỷu và hai cơ của cánh tay / Bones, elbow joint and two muscles of the arm');
      KL.ui.clear(armNote);
      armNote.appendChild(bi(armState(st.arm).desc, 'p'));

      healthFig.innerHTML = healthSvg(st.posture, st.bone);
      healthFig.setAttribute('aria-label', 'Lưng nhìn từ phía sau và một mẩu xương phóng to / A back seen from behind and a magnified piece of bone');
      KL.ui.clear(healthNote);
      healthNote.appendChild(bi(postureRisk(st.posture).desc, 'p'));
      healthNote.appendChild(bi(boneHealth(st.bone).desc, 'p'));
    }

    host.appendChild(rootEl);
    render();
  }

  leverLab.model = model;
  KL.registerWidget('b8-movement/lever-lab', leverLab);
})(typeof window === 'undefined' ? globalThis : window);
