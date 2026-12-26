/* b8-movement widget: "b8-movement/lever-lab" (Science 8, Human musculoskeletal system). Version 5: three games, guess first and only
 * then see the result (which part of the skeleton; which muscle pulls; bone, joint or muscle). Only the first guess of a case counts.
 * No case may use: the bones of b8-mv-p1, the knee being straightened (b8-mv-c2), the heel tendon (b8-mv-p2), bone without one of its
 * two components (b8-mv-c1, b8-mv-p3), a joint held by a cast (b8-mv-whatif-cast-joint), or say which bone breaks (b8-mv-p6).
 * Pure model and the lesson's drawing helpers: KL.widgets['b8-movement/lever-lab'].model. */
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
      return box(186, r[3], 206, 70, on ? '#b91c1c' : '#cbd5e1', on ? '#fef2f2' : '#fff') + t23(289, r[3] + 30, r[1], r[2], on ? '#b91c1c' : INK);
    }).join(''), 356);
  }

  /* A back seen from behind, vertebra by vertebra. kind 'good' | 'curved' (a spine with a side curve). */
  function backParts(kind, cx) {
    var n = 14, i;
    function off(v) { return kind === 'curved' ? 10 * Math.sin(2 * Math.PI * v) : 0; }
    function at(v) { return [r1(cx + off(v)), r1(66 + v * 112)]; }
    var neck = at(0), tilt = kind === 'curved' ? 3 : 0, sx = neck[0], s = '';
    s += dot(sx, 36, 22, '#334155') + line([sx, 54], [sx, 72], SKIN, 18);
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
  function boneParts(state, cx) {
    var cy = 92, s = dot(cx, cy, 72, BONE_EDGE), holes = [], i, j;
    if (state === 'osteoporosis') holes = [[-36, -26, 20], [6, -42, 21], [43, -13, 19], [-42, 18, 18], [-1, 3, 22], [35, 32, 20], [-8, 47, 19]];
    else for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) if (i * i + j * j < 7) holes.push([i * 24, j * 24, 7]);
    holes.forEach(function (h) { s += '<circle class="hole" cx="' + (cx + h[0]) + '" cy="' + (cy + h[1]) + '" r="' + h[2] + '" fill="#fffbeb"/>'; });
    return s;
  }
  function boneSvg() {
    return card(boneParts('normal', 104) + boneParts('osteoporosis', 296) + t23(104, 196, 'Xương khoẻ', 'Healthy bone', '#92400e') + t23(296, 196, 'Loãng xương', 'Osteoporosis', '#92400e') +
      t23(200, 250, 'Phóng to, cùng cỡ', 'Magnified, same size'), 284);
  }
  /** `kinds` = one or two of 'good' | 'curved', side by side. */
  function backSvg(kinds) {
    var names = { good: ['Lưng thẳng', 'A straight back'], curved: ['Cột sống vẹo', 'A curved spine'] }, n = kinds.length;
    return card(kinds.map(function (k, i) { var x = n === 1 ? 200 : 104 + i * 192; return backParts(k, x) + t23(x, 222, names[k][0], names[k][1], '#0369a1'); }).join('') + t23(200, 276, 'Nhìn từ sau', 'Seen from behind'), 310);
  }

  /* ================= Three games: guess first, then see the result ================= */
  var NEED = 4;
  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- game 1: which part of the skeleton? `at` = where the bone lies in skeleton() ---------- */
  var PART_NAME = { head: PARTS.head.name, trunk: PARTS.trunk.name, limbs: PARTS.limbs.name };
  var WHICH = [
    { id: 'jaw', name: q('Há miệng', 'Open your mouth'), bone: q('Xương hàm', 'Jaw bone'), at: [[96, 65, 20, 13]], result: 'head', order: ['head', 'limbs', 'trunk'],
      say: q('Con đặt ngón tay ngay trước tai rồi há miệng, thấy xương hàm dưới chuyển động. Xương này thuộc phần nào?', 'Put a finger just in front of your ear and open your mouth. You feel the lower jaw bone move. Which part does it belong to?'),
      why: q('Nhờ khớp ở trước tai, xương hàm dưới cử động được để con nhai và nói.', 'The joint in front of the ear lets the lower jaw move, so you can chew and talk.') },
    { id: 'collar', name: q('Dưới cổ', 'Below the neck'), bone: q('Xương đòn', 'Collar bone'), at: [[74, 98, 24, 9], [118, 98, 24, 9]], result: 'limbs', order: ['trunk', 'head', 'limbs'],
      say: q('Con sờ ngay dưới cổ, thấy hai xương nằm ngang, mỗi bên một chiếc. Đó là xương đòn. Nó thuộc phần nào?', 'Just below your neck you can feel two bones lying across, one on each side. These are the collar bones. Which part do they belong to?'),
      why: q('Xương đòn nối cánh tay với thân, nên được xếp cùng xương tay.', 'The collar bone joins the arm to the trunk, so it is grouped with the arm bones.') },
    { id: 'chest', name: q('Giữa ngực', 'Mid-chest'), bone: q('Xương ức', 'Breastbone'), at: [[96, 126, 12, 31]], result: 'trunk', order: ['limbs', 'head', 'trunk'],
      say: q('Con đặt tay lên giữa ngực, thấy một xương dẹt chạy dọc. Đó là xương ức. Nó thuộc phần nào?', 'Put a hand on the middle of your chest. You feel a flat bone running down it, the breastbone. Which part does it belong to?'),
      why: q('Xương ức nằm ở mặt trước của chiếc khung che tim và phổi.', 'The breastbone is at the front of the cage that shelters the heart and lungs.') },
    { id: 'toe', name: q('Vấp chân bàn', 'Stubbed toe'), bone: q('Ngón chân', 'Toe bone'), at: [[64, 344, 12, 9], [128, 344, 12, 9]], result: 'limbs', order: ['trunk', 'limbs', 'head'],
      say: q('Con vấp ngón út vào chân bàn, đau điếng. Xương ngón chân thuộc phần nào?', 'You hit your little toe on a table leg. Ouch! Which part do toe bones belong to?'),
      why: q('Tay và chân có rất nhiều xương nhỏ, nhờ vậy con cầm nắm và bước đi khéo léo.', 'Hands and feet have many small bones, so you can grip and walk skilfully.') },
    { id: 'tail', name: q('Ngồi phịch', 'Sit down hard'), bone: q('Xương cụt', 'Tailbone'), at: [[96, 222, 13, 13]], result: 'trunk', order: ['limbs', 'trunk', 'head'],
      say: q('Con ngồi phịch xuống sàn, đau ở mẩu xương dưới cùng của lưng. Đó là xương cụt. Nó thuộc phần nào?', 'You sit down hard on the floor. The lowest bit of bone in your back hurts: the tailbone. Which part does it belong to?'),
      why: q('Xương cụt ở gần chân, nhưng nó là đoạn cuối của lưng.', 'The tailbone is near the legs, but it is the very end of the back.') },
    { id: 'cheek', name: q('Gò má', 'Cheekbone'), bone: q('Xương gò má', 'Cheekbone'), at: [[79, 50, 8, 7], [113, 50, 8, 7]], result: 'head', order: ['head', 'trunk', 'limbs'],
      say: q('Con ấn nhẹ ngay dưới mắt, thấy một chỗ cứng nhô ra. Xương gò má thuộc phần nào?', 'Press gently just below your eye. You feel something hard that sticks out. Which part does the cheekbone belong to?'),
      why: q('Phần này gồm xương bao quanh não và các xương làm nên khuôn mặt.', 'This part has the bones around the brain and the bones that shape the face.') }
  ];

  /* ---------- game 2: which muscle pulls? move: bend | straight | hold ---------- */
  var BOTH = q('Cả hai cùng co', 'Both contract'), ARM_F = q('Cơ trước cánh tay', 'Front arm muscle'), ARM_B = q('Cơ sau cánh tay', 'Back arm muscle');
  var PULL_CASES = [
    { id: 'step', name: q('Nhấc chân', 'Lift a leg'), move: 'bend', joint: 'hip', from: 72, to: 6, result: 'front', order: ['back', 'front', 'both'],
      names: { front: q('Cơ trước hông', 'Front hip muscle'), back: q('Cơ mông', 'Buttock muscle'), both: BOTH },
      say: q('Con nhấc đùi lên để đặt chân lên bậc thang. Khớp hông gập lại. Cơ nào co?', 'You lift your thigh to put a foot on a stair. The hip joint bends. Which muscle contracts?'),
      why: q('Cơ này bám vào xương đùi. Nó co ngắn lại thì kéo đùi lên.', 'This muscle is attached to the thigh bone. As it shortens, it pulls the thigh up.') },
    { id: 'door', name: q('Đẩy cửa', 'Push a door'), move: 'straight', joint: 'elbow', from: -26, to: 57, result: 'back', order: ['back', 'both', 'front'],
      names: { front: ARM_F, back: ARM_B, both: BOTH },
      say: q('Con đẩy một cánh cửa nặng ra xa. Khớp khuỷu duỗi ra. Cơ nào co?', 'You push a heavy door away. The elbow joint straightens. Which muscle contracts?'),
      why: q('Bàn tay đẩy cửa, nhưng cơ thì vẫn kéo: nó kéo mỏm xương phía sau khuỷu, thế là cẳng tay duỗi ra.', 'The hand pushes the door, but the muscle still pulls: it pulls the bony tip behind the elbow, and the forearm straightens.') },
    { id: 'firm', name: q('Gồng tay', 'Hold firm'), move: 'hold', joint: 'elbow', from: -10, to: -10, result: 'both', order: ['both', 'back', 'front'],
      names: { front: ARM_F, back: ARM_B, both: BOTH },
      say: q('Bạn con hết kéo lại đẩy cẳng tay con. Con gồng lên cho khớp khuỷu đứng yên. Cơ nào co?', 'A friend pulls and then pushes your forearm. You tense up to keep the elbow joint still. Which muscle contracts?'),
      why: q('Mỗi cơ kéo về một phía. Hai bên cùng kéo thì khớp được giữ vững.', 'Each muscle pulls its own way. With both sides pulling, the joint is held steady.') },
    { id: 'up', name: q('Lên bậc', 'Step up'), move: 'straight', joint: 'hip', from: 6, to: 72, result: 'back', order: ['front', 'both', 'back'],
      names: { front: q('Cơ trước hông', 'Front hip muscle'), back: q('Cơ mông', 'Buttock muscle'), both: BOTH },
      say: q('Chân con đã đặt trên bậc cao. Con rướn người lên, khớp hông duỗi ra. Cơ nào co?', 'Your foot is already on a high step. You push yourself up and the hip joint straightens. Which muscle contracts?'),
      why: q('Cơ này bám vào phía sau xương đùi. Con đặt tay lên đó lúc leo cầu thang sẽ thấy nó cứng lại.', 'This muscle is attached to the back of the thigh bone. Put a hand there as you climb stairs and feel it harden.') },
    { id: 'bag', name: q('Xách túi', 'Carry a bag'), move: 'bend', joint: 'finger', result: 'front', order: ['both', 'back', 'front'],
      names: { front: q('Cơ cẳng tay, phía lòng tay', 'Forearm muscle, palm side'), back: q('Cơ cẳng tay, phía mu tay', 'Forearm muscle, other side'), both: q('Cơ nằm trong ngón tay', 'Muscles inside the fingers') },
      say: q('Con gập các ngón tay để xách quai túi. Cơ nào kéo ngón tay gập lại?', 'You bend your fingers around a bag handle. Which muscle pulls the fingers in?'),
      why: q('Cơ nằm ở cẳng tay, nối tới ngón tay bằng những sợi gân dài. Con nắm chặt tay rồi sờ cẳng tay sẽ thấy.', 'The muscle is in the forearm and reaches the fingers by long tendons. Make a fist and feel your forearm.') },
    { id: 'toes', name: q('Hếch mũi chân', 'Toes up'), move: 'bend', joint: 'ankle', from: 4, to: -24, result: 'front', order: ['back', 'front', 'both'],
      names: { front: q('Cơ trước cẳng chân', 'Front shin muscle'), back: q('Cơ bắp chân', 'Calf muscle'), both: BOTH },
      say: q('Con ngồi ghế, gót chạm sàn, hếch mũi chân lên. Khớp cổ chân gập lại. Cơ nào co?', 'You sit with your heel on the floor and lift your toes. The ankle joint bends. Which muscle contracts?'),
      why: q('Cơ này bám vào xương bàn chân. Con hếch mũi chân rồi sờ cạnh xương ống chân, chỗ đó cứng lên.', 'This muscle is attached to the bones of the foot. Lift your toes and touch beside the shin bone: it goes hard.') }
  ];

  /* ---------- game 3: which part is in trouble? ---------- */
  var TISSUE = { bone: q('Xương', 'Bone'), joint: q('Khớp', 'Joint'), muscle: q('Cơ', 'Muscle') };
  var TROUBLE = [
    { id: 'crack', name: q('Kêu “rắc”', 'A “pop”'), at: [34, 208, 15], result: 'joint', order: ['bone', 'muscle', 'joint'],
      say: q('Con kéo ngón tay, nghe “rắc” một tiếng. Tiếng ấy từ đâu ra?', 'You pull a finger and hear a “pop”. Where does the sound come from?'),
      why: q('Hai đầu xương tách nhau thật nhanh. Một bọng khí hiện ra trong chất lỏng ở giữa, chứ không phải xương nứt.', 'The two bone ends come apart very fast. A gas bubble appears in the fluid between them. No bone has cracked.') },
    { id: 'cramp', name: q('Đau nửa đêm', 'Pain at night'), at: [82, 300, 20], result: 'muscle', order: ['muscle', 'joint', 'bone'],
      say: q('Nửa đêm, bắp chân con tự cứng lại, đau nhói, vài phút sau thì hết. Phần nào gây đau?', 'In the night your calf goes hard by itself and hurts sharply. A few minutes later it stops. What caused the pain?'),
      why: q('Đó là chuột rút: cơ tự co dù con không muốn. Kéo dãn và xoa bắp chân có thể giúp đỡ đau.', 'This is a cramp: the muscle contracts although you do not want it to. Stretching and rubbing the calf may ease it.') },
    { id: 'knee', name: q('Gối của ông', 'Grandpa’s knee'), at: [118, 266, 17], result: 'joint', order: ['joint', 'bone', 'muscle'],
      say: q('Gối của ông đau và cứng. Bác sĩ nói lớp sụn trơn bọc hai đầu xương đã mòn. Phần nào có chuyện?', 'Grandpa’s knee is sore and stiff. The doctor says the smooth cartilage over the bone ends has worn down. Which part is in trouble?'),
      why: q('Sụn giúp hai đầu xương trượt lên nhau dễ dàng. Ông vẫn nên tập vừa sức theo lời bác sĩ.', 'Cartilage lets the two bone ends slide easily. Grandpa should still exercise gently, as the doctor advises.') },
    { id: 'short', name: q('Bà thấp đi', 'Grandma is shorter'), at: [100, 152, 24], result: 'bone', order: ['muscle', 'bone', 'joint'],
      say: q('Bà thấp hơn hồi trẻ thấy rõ. Bác sĩ chụp phim lưng, thấy vài đốt sống bị xẹp. Phần nào có chuyện?', 'Grandma is clearly shorter than when she was young. A back X-ray shows a few squashed vertebrae. Which part is in trouble?'),
      why: q('Đây có thể là dấu hiệu của loãng xương. Ai thấp đi rõ rệt thì nên đi khám.', 'This can be a sign of osteoporosis. Anyone who has clearly become shorter should see a doctor.') },
    { id: 'heal', name: q('Tấm phim thứ hai', 'The second X-ray'), at: [161, 178, 17], result: 'bone', order: ['joint', 'bone', 'muscle'],
      say: q('Linh bị gãy cẳng tay, đã được bác sĩ bó bột. Vài tuần sau chụp lại phim, vết nứt đang mờ đi. Phần nào tự lành?', 'Linh broke a forearm and a doctor put on a cast. A few weeks later a new X-ray shows the crack fading. Which part is healing itself?'),
      why: q('Các tế bào ở đó làm ra mô mới nối hai đầu gãy. Phần cứng nhất của cơ thể cũng là mô sống.', 'Cells there make new tissue that joins the broken ends. Even the hardest part of the body is alive.') },
    { id: 'eye', name: q('Mí mắt giật', 'Twitchy eyelid'), at: [111, 36, 9], result: 'muscle', order: ['joint', 'bone', 'muscle'],
      say: q('Mí mắt con giật giật mấy cái rồi thôi. Phần nào làm mí mắt giật?', 'Your eyelid twitches a few times and stops. What makes it twitch?'),
      why: q('Một cơ nhỏ ở mí mắt tự co. Lúc mệt hay lo thì dễ gặp, phần lớn là vô hại. Giật quá 2 tuần thì con đi khám.', 'A small muscle in the eyelid contracts by itself. It is common when you are tired or worried, and mostly harmless. If it lasts over 2 weeks, see a doctor.') }
  ];

  /* ---------- pictures of the games ---------- */
  function ring(x, y, rx, ry) { return '<ellipse class="ring" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + PURPLE + '" stroke-width="4"/>'; }
  function mark(x, y) { return T(x, y, '?', '?', { size: 60, weight: 800, fill: MUTED }); }
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  function drawWhich(c, open) {
    return back(356) + skeleton(open ? c.result : '') + (!open ? mark(290, 190) :
      c.at.map(function (r) { return ring(r[0], r[1], r[2] + 4, r[3] + 4); }).join('') +
      box(192, 90, 198, 150, '#b91c1c', '#fef2f2') + t23(291, 126, c.bone.vi, c.bone.en) + t23(291, 196, '✓ ' + PART_NAME[c.result].vi, '✓ ' + PART_NAME[c.result].en, '#b91c1c'));
  }
  function rad(d) { return d * Math.PI / 180; }
  function pull(a, b, len) {   // white-edged arrow from the attachment a towards b
    var L = Math.hypot(b[0] - a[0], b[1] - a[1]), to = [r1(a[0] + (b[0] - a[0]) * len / L), r1(a[1] + (b[1] - a[1]) * len / L)];
    return '<g class="pull">' + arrow(a[0], a[1], to[0], to[1], '#fff', 10) + arrow(a[0], a[1], to[0], to[1], PULL, 5) + dot(a[0], a[1], 5, PULL) + '</g>';
  }
  var JOINT_NAME = { elbow: q('Khớp khuỷu', 'Elbow joint'), hip: q('Khớp hông', 'Hip joint'), ankle: q('Khớp cổ chân', 'Ankle joint') };
  /** Elbow, hip or ankle from the side, the person facing right. `on` = '' | front | back | both. Returns the joint's own points too. */
  function sideJoint(kind, deg, on) {
    var J = [190, 150], u = [Math.cos(rad(deg)), Math.sin(rad(deg))], len = { elbow: 112, hip: 118, ankle: 86 }[kind], up = kind === 'hip' ? 92 : 62, lo = kind === 'ankle' ? 46 : 62;
    function along(k, side) { return [r1(J[0] + u[0] * k - (side || 0) * u[1]), r1(J[1] + u[1] * k + (side || 0) * u[0])]; }
    var W = along(len), low = 'M190,150 L' + W, top = 'M188,24 V150', hip = kind === 'hip';
    var s = path(top, 'none', SKIN_EDGE, up) + path(low, 'none', SKIN_EDGE, lo) + (kind === 'ankle' ? path('M190,150 L' + along(-22), 'none', SKIN_EDGE, 46) : '');
    var hand = along(len + 22);
    if (kind === 'elbow') s += dot(hand[0], hand[1], 25, SKIN, SKIN_EDGE, 2.5);
    s += path(top, 'none', SKIN, up - 5) + path(low, 'none', SKIN, lo - 5) + (kind === 'ankle' ? path('M190,150 L' + along(-22), 'none', SKIN, 41) : '');
    var tip = hip ? J : along(-20), F = along(hip ? 36 : 34, -4), B = hip ? along(34, 9) : tip;
    s += line([190, 26], [190, 146], BONE_EDGE, 17) + line([190, 26], [190, 146], BONE, 12) + line(tip, W, BONE_EDGE, 15) + line(tip, W, BONE, 10);
    if (hip) s += '<ellipse class="pelvis" cx="188" cy="122" rx="24" ry="19" fill="' + BONE + '" stroke="' + BONE_EDGE + '" stroke-width="2.5"/>';
    var f = on === 'front' || on === 'both', b = on === 'back' || on === 'both';
    s += muscle(1, 190, F, f ? 15 : 9, f ? ACTIVE : PALE, 'front');
    if (hip) {   // the buttock muscle goes round behind the joint to the back of the thigh bone
      var d = 'M170,112 Q' + r1(158 - (deg < 40 ? 6 : 0)) + ',' + (deg < 40 ? 186 : 160) + ' ' + B;
      s += path(d, 'none', '#b91c1c', b ? 25 : 17) + path(d, 'none', b ? ACTIVE : PALE, b ? 20 : 12, 'class="back"');
    } else s += muscle(-1, 190, B, b ? 14 : 8, b ? ACTIVE : PALE, 'back');
    s += dot(190, 150, 9, JOINT, '#fff', 2.5);
    if (f) s += pull(F, [208, 58], 52);
    if (b) s += pull(B, hip ? (deg < 40 ? [168, 176] : [160, 140]) : [172, 58], hip ? 40 : 52);
    return { svg: s, J: J, F: F, B: B, u: u, along: along };
  }
  function turnArrow(g, from, to, R) {   // a dashed arc round the joint, from the first to the last position
    var n = 12, p = [], i, a, k = from < to ? 1 : -1;
    for (i = 0; i <= n; i++) { a = rad(from + k * 6 + (to - from - k * 12) * i / n); p.push([r1(g.J[0] + R * Math.cos(a)), r1(g.J[1] + R * Math.sin(a))]); }
    return '<g class="turn">' + path('M' + p.slice(0, n).join(' L'), 'none', PURPLE, 5, 'stroke-dasharray="9 9"') + arrow(p[n - 1][0], p[n - 1][1], p[n][0], p[n][1], PURPLE, 5) + '</g>';
  }
  function fingerPic(open) {
    var f = open ? [[290, 118], [330, 126], [340, 160], [314, 176]] : [[290, 118], [326, 121], [356, 125], [382, 130]];
    function d(pts, dy) { return 'M' + pts.map(function (p) { return p[0] + ',' + (p[1] + dy); }).join(' L'); }
    var arm = 'M14,120 H232', s = path(arm, 'none', SKIN_EDGE, 82) + path('M232,120 H286', 'none', SKIN_EDGE, 56) + path(d(f, 0), 'none', SKIN_EDGE, 27) +
      path(arm, 'none', SKIN, 77) + path('M232,120 H286', 'none', SKIN, 51) + path(d(f, 0), 'none', SKIN, 22);
    s += line([10, 120], [226, 120], BONE_EDGE, 15) + line([10, 120], [226, 120], BONE, 10) + line([238, 120], [286, 118], BONE_EDGE, 13) + line([238, 120], [286, 118], BONE, 8);
    f.slice(1).forEach(function (p, i) { s += line(f[i], p, BONE_EDGE, 10) + line(f[i], p, BONE, 6); });
    /* tendons: along the outside (back of the hand) and the inside (palm) of the finger bones, both ending on the finger tip bone */
    var out = open ? 'M150,98 L286,108 L334,117 L350,160 L326,180' : 'M150,98 L286,108 L328,111 L360,115 L376,122', inn = open ? 'M150,142 L286,130 L322,133 L329,158 L318,166' : 'M150,142 L286,130 L326,132 L356,135 L374,137';
    s += path(out, 'none', TENDON, 4) + path(inn, 'none', TENDON, 4) +
      '<ellipse class="back" cx="96" cy="97" rx="62" ry="' + 8 + '" fill="' + PALE + '" stroke="#b91c1c" stroke-width="2.5"/>' +
      '<ellipse class="front" cx="96" cy="143" rx="' + (open ? 52 : 62) + '" ry="' + (open ? 13 : 8) + '" fill="' + (open ? ACTIVE : PALE) + '" stroke="#b91c1c" stroke-width="2.5"/>';
    if (open) s += pull([286, 130], [150, 142], 62) + dot(326, 146, 7, '#92400e') + path('M326,152 V196 M300,196 H352', 'none', '#92400e', 5);
    else s += '<g class="turn">' + path('M384,152 Q380,178 356,186', 'none', PURPLE, 5, 'stroke-dasharray="9 9"') + arrow(356, 186, 338, 188, PURPLE, 5) + '</g>';
    return s;
  }
  function state(name, on) { return q(name[0] + (on === null ? '' : on ? ': co' : ': dãn'), name[1] + (on === null ? '' : on ? ': pulls' : ': rests')); }
  function drawPull(c, open) {
    var f = open ? c.result !== 'back' : null, b = open ? c.result !== 'front' : null, N, g, s;
    function tag(x, y, name, on, anchor) { var w = state(name, on); return t23(x, y, w.vi, w.en, on ? '#b91c1c' : INK, anchor); }
    if (c.joint === 'finger') return back(330) + fingerPic(open) + tag(16, 34, ['Phía mu tay', 'Back of the hand'], b, 'start') + tag(16, 208, ['Phía lòng tay', 'Palm side'], f, 'start');
    N = [['Trước', 'Front'], ['Sau', 'Back']];
    g = sideJoint(c.joint, open ? c.to : c.from, open ? c.result : '');
    s = g.svg;
    if (!open && c.from !== c.to) s += turnArrow(g, c.from, c.to, { elbow: 170, hip: 165, ankle: 130 }[c.joint]);
    if (c.move === 'hold') s += '<g class="turn">' + arrow(330, 99, 330, 68, PURPLE, 5) + arrow(330, 158, 330, 189, PURPLE, 5) + '</g>';
    return back(330) + s + t23(10, 268, JOINT_NAME[c.joint].vi, JOINT_NAME[c.joint].en, JOINT, 'start') + tag(246, 34, N[0], f, 'start') + tag(10, 60, N[1], b, 'start');
  }
  /* a person from the front; the ring only says where */
  function body(x, y, k) {
    var limbs = 'M66,96 L44,152 L34,206 M134,96 L156,152 L166,206 M84,190 L82,262 L80,334 M116,190 L118,262 L120,334';
    return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + path(limbs, 'none', '#9a3412', 27) + dot(100, 38, 31, '#ffedd5', '#9a3412', 2.5) +
      path('M90,66 V80 Q64,82 60,98 L70,150 L68,204 H132 L130,150 L140,98 Q136,82 110,80 V66 Z', '#ffedd5', '#9a3412', 2.5) + path(limbs, 'none', '#ffedd5', 22) +
      path('M68,176 H132 L134,232 H106 L100,206 L94,232 H66 Z', '#93c5fd', '#1e3a8a', 2.5) + dot(89, 36, 3.5, '#334155') + dot(111, 36, 3.5, '#334155') + path('M90,50 Q100,57 110,50', 'none', '#9a3412', 2.5);
  }
  function tissue(kind) {   // drawn inside a circle of radius 72 round (298, 112)
    if (kind === 'muscle') return path('M240,112 H356', 'none', TENDON, 9) + path('M250,112 Q298,62 346,112 Q298,162 250,112 Z', ACTIVE, '#991b1b', 3, 'class="muscle"') + [-14, 0, 14].map(function (d) { return path('M264,112 Q298,' + (112 + d * 2) + ' 332,112', 'none', '#fecaca', 2.5); }).join('');
    if (kind === 'joint') return path('M284,46 V74 Q268,82 274,96 Q298,108 322,96 Q328,82 312,74 V46 Z', BONE, BONE_EDGE, 3, 'class="end"') + path('M284,178 V150 Q268,142 274,128 Q298,118 322,128 Q328,142 312,150 V178 Z', BONE, BONE_EDGE, 3, 'class="end"') +
      path('M275,97 Q298,109 321,97', 'none', '#38bdf8', 7) + path('M275,127 Q298,117 321,127', 'none', '#38bdf8', 7);
    return path('M256,92 Q240,84 250,72 Q262,66 268,80 L336,136 Q352,134 350,148 Q342,160 332,150 Q328,150 326,146 L260,96 Z', BONE, BONE_EDGE, 3, 'class="bone"') + path('M282,100 L316,128', 'none', BONE_EDGE, 2.5);
  }
  function drawTrouble(c, open) {
    var r = c.at, k = 0.78, x = 8, y = 6;
    return back(300) + body(x, y, k) + '</g>' + ring(r1(x + r[0] * k), r1(y + r[1] * k), r1(r[2] * k + 5), r1(r[2] * k + 5)) +
      dot(298, 112, 80, '#ffffff', PURPLE, 4) + (open ? tissue(c.result) + t23(298, 232, TISSUE[c.result].vi, TISSUE[c.result].en, '#b91c1c') : mark(298, 132));
  }

  function always(names) { return function () { return names; }; }
  var GAMES = {
    parts: { list: WHICH, draw: drawWhich, height: 356, names: always(PART_NAME), tab: q('Thuộc phần nào?', 'Which part?'),
      note: q('Con cứ sờ thử trên người mình trước khi đoán.', 'Feel for the bone on yourself before you guess.'),
      alt: q('Một bộ xương nhìn từ trước; đoán xong mới khoanh xương đang hỏi và tô phần chứa nó', 'A skeleton from the front; the bone and its part are marked only after the guess') },
    pull: { list: PULL_CASES, draw: drawPull, height: 330, names: function (c) { return c.names; }, tab: q('Cơ nào kéo?', 'Which muscle pulls?'),
      note: q('Mũi tên tím cho biết chuyện sắp xảy ra ở khớp. Con làm thử động tác rồi sờ xem chỗ nào cứng lên.', 'The purple arrow shows what is about to happen at the joint. Try the movement and feel which side goes hard.'),
      alt: q('Một khớp nhìn từ bên cạnh, có xương và hai cơ ở hai bên; đoán xong mới thấy cơ nào co', 'A joint from the side with its bones and a muscle on each side; the working muscle shows only after the guess') },
    health: { list: TROUBLE, draw: drawTrouble, height: 300, names: always(TISSUE), tab: q('Xương, khớp hay cơ?', 'Bone, joint or muscle?'),
      note: q('Vòng tím chỉ chỗ đang nói tới. Chỗ nào đau mãi không hết thì con nói với bố mẹ.', 'The purple ring shows the place. If something keeps hurting, tell your parents.'),
      alt: q('Một người nhìn từ trước, vòng tím ở chỗ đang hỏi; đoán xong mới hiện hình xương, khớp hay cơ', 'A person from the front with a purple ring; the bone, joint or muscle shows only after the guess') }
  };
  /** Tasks reached so far in the muscle game: `flex` = 4 cases, `extend` = at least 2 bending and 2 straightening ones. */
  function pullTasks(ok) {
    function n(move) { return PULL_CASES.filter(function (c) { return ok[c.id] && c.move === move; }).length; }
    return (Object.keys(ok).length >= NEED ? ['flex'] : []).concat(n('bend') >= 2 && n('straight') >= 2 ? ['extend'] : []);
  }

  var model = {
    parts: function () { return ['head', 'trunk', 'limbs']; },
    partInfo: function (id) { return PARTS[id] || PARTS.head; },
    armState: armState, boneHealth: boneHealth, postureRisk: postureRisk,
    WHICH: WHICH, PULL: PULL_CASES, TROUBLE: TROUBLE, NEED: NEED, marks: marks, pullTasks: pullTasks, sideJoint: sideJoint,
    draw: { pic: pic, lab: lab, box: box, t23: t23, line: line, path: path, dot: dot, armGeometry: armGeometry, armParts: armParts, partsSvg: partsSvg, armSvg: armSvg, backSvg: backSvg, boneSvg: boneSvg },
    colors: { ink: INK, muted: MUTED, blue: BLUE, red: RED, green: GREEN, orange: ORANGE, purple: PURPLE, bone: BONE, boneEdge: BONE_EDGE }
  };

  function leverLab(host, opts) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    var done = (opts && opts.done) || function () {};
    KL.ui.addStyle('b8-movement', '.mv8-lab .kl-svg{max-width:460px;display:block;margin:.6rem auto}.mv8-lab .wk-seg{flex-wrap:wrap}.mv8-lab .wk-seg button{min-height:46px;min-width:48px}.mv8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.mv8-lab'), redraw = [], mode = 'parts';
    host.appendChild(wrap);

    /* Buttons are built once; redraw only changes their state and words, so a keyboard user keeps the focus. */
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

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.names(c)[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var figure = S.create(400, g.height, { alt: g.alt });
      figure.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một chuyện', 'Pick a story'), g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, figure,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.names(now())[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (key === 'pull') pullTasks(b.ok).forEach(done);
          else if (b.count() >= NEED) done(key);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(g.note)])]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        figure.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  leverLab.model = model;
  KL.registerWidget('b8-movement/lever-lab', leverLab);
})(typeof window === 'undefined' ? globalThis : window);
