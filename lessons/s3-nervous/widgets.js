/* [Claude] s3-nervous widgets (TNXH 3, Con người và sức khoẻ, Bài 22–23): "s3-nervous/signal".
 *
 * "Đường truyền tin thần kinh". One body picture (seen from the front) with the three parts of the nervous system
 * marked 1 (não), 2 (tuỷ sống), 3 (dây thần kinh). All big buttons, no dragging.
 *   - Part quiz: the widget names a part, the child taps its number (on the picture or in the button row).
 *     Right: the name appears on the picture. Wrong: a hint (skull, backbone, branches to arms and legs).
 *     All three found -> task "parts".
 *   - Three situations: "Chạm cốc nước nóng" (task "hot"), "Thấy quả bóng bay tới" (task "ball") and
 *     "Nghe tiếng chuông gọi" (free, no task; RA-SOAT 07/12/2026). A light dot runs IN along the nerves to the
 *     spinal cord and brain (orange), then the order runs OUT to the arms or legs (blue) and the body reacts.
 *     The hot cup: the message goes to the spinal cord and the brain, the hand pulls back at once.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s3-nervous/signal'].model
 *   PARTS, ASK, TASKS, SITUATIONS
 *   partOf(num) -> 'brain' | 'spine' | 'nerves' | null;  numOf(part) -> 1 | 2 | 3 | null
 *   check(part, num) -> true when `num` is the number of `part`
 *   nextAsk(found) -> the next part to ask about (ASK order), or null when all three are found
 *   situation(id) -> { id, task, sense, react, ... } | null
 *   route(id, phase) -> 'in': one list of points from the sense organ to the brain;
 *                       'out': a list of point lists from the brain to the arms or legs (pose after the reaction)
 *   draw -> string drawing kit shared with lesson.js (body, icons, kid, card, T, arrow)
 * Picture classes (tests can count them): "organ organ-brain|organ-spine|organ-nerves", "num-mark" (data-part,
 *   data-num), "part-name", "route-in", "route-out", "kid".
 * Body frame 400 x 530 (the name of part 3 sits in the bottom strip): head centre (200,74), spinal cord x = 200 from y 82 to 292, hands at the end of the arms.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------------------------------------------------------------- data */
  var PARTS = [
    { id: 'brain', num: 1, name: q('Não', 'Brain'),
      found: q('Đúng rồi! Số 1 là não. Não nằm trong hộp sọ, điều khiển mọi hoạt động.', 'Right! Number 1 is the brain. It sits inside the skull and controls everything you do.') },
    { id: 'spine', num: 2, name: q('Tuỷ sống', 'Spinal cord'),
      found: q('Đúng rồi! Số 2 là tuỷ sống. Tuỷ sống nằm trong cột sống ở lưng.', 'Right! Number 2 is the spinal cord. It lies inside the backbone.') },
    { id: 'nerves', num: 3, name: q('Dây thần kinh', 'Nerves'),
      found: q('Đúng rồi! Số 3 là dây thần kinh. Dây thần kinh toả đi khắp tay chân.', 'Right! Number 3 is the nerves. They branch out all over the arms and legs.') }
  ];
  var ASK = ['brain', 'spine', 'nerves'];
  var TASKS = ['parts', 'hot', 'ball'];
  var SITUATIONS = [
    { id: 'hot', task: 'hot', sense: 'skin', react: 'pull', label: q('Chạm cốc nước nóng', 'Touch a hot cup'),
      msgIn: q('Da tay thấy nóng. Dây thần kinh báo tin về tuỷ sống và não.', 'The skin feels hot. Nerves carry the message to the spinal cord and brain.'),
      msgOut: q('Lệnh đi ra tay: rụt tay lại!', 'An order goes out to the hand: pull back!'),
      msgDone: q('Dây thần kinh báo tin nóng về tuỷ sống và não, rồi đưa lệnh rụt tay lại ngay.', 'Nerves send the hot message to the spinal cord and brain, then carry the order to pull the hand back at once.') },
    { id: 'ball', task: 'ball', sense: 'eye', react: 'catch', label: q('Thấy quả bóng bay tới', 'See a ball coming'),
      msgIn: q('Mắt thấy quả bóng. Dây thần kinh đưa tin về não.', 'The eyes see the ball. Nerves carry the message to the brain.'),
      msgOut: q('Não ra lệnh, lệnh đi qua tuỷ sống ra hai tay.', 'The brain sends an order down the spinal cord to both arms.'),
      msgDone: q('Mắt báo tin về não, não ra lệnh cho hai tay giơ lên bắt bóng.', 'The eyes tell the brain, and the brain tells both hands to go up and catch the ball.') },
    { id: 'bell', task: null, sense: 'ear', react: 'walk', label: q('Nghe tiếng chuông gọi', 'Hear the bell ring'),
      msgIn: q('Tai nghe tiếng chuông. Dây thần kinh đưa tin về não.', 'The ears hear the bell. Nerves carry the message to the brain.'),
      msgOut: q('Não ra lệnh, lệnh đi qua tuỷ sống xuống hai chân.', 'The brain sends an order down the spinal cord to both legs.'),
      msgDone: q('Tai báo tin về não, não ra lệnh cho đôi chân bước đi.', 'The ears tell the brain, and the brain tells the legs to walk.') }
  ];
  var ASK_MSG = {
    brain: q('Con chạm vào số chỉ não.', 'Tap the number of the brain.'),
    spine: q('Con chạm vào số chỉ tuỷ sống.', 'Tap the number of the spinal cord.'),
    nerves: q('Con chạm vào số chỉ dây thần kinh.', 'Tap the number of the nerves.')
  };
  var WRONG = q('Chưa đúng. Con nhìn hộp sọ, sống lưng và các nhánh đi ra tay chân rồi chọn lại.', 'Not quite. Look at the skull, the backbone and the branches going to the arms and legs, then try again.');
  var ALL_FOUND = q('Đủ ba bộ phận của cơ quan thần kinh: não, tuỷ sống và dây thần kinh.', 'All three parts of the nervous system: the brain, the spinal cord and the nerves.');

  function partById(id) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].id === id) return PARTS[i]; return null; }
  function sitById(id) { for (var i = 0; i < SITUATIONS.length; i++) if (SITUATIONS[i].id === id) return SITUATIONS[i]; return null; }

  /* ---------------------------------------------------------------- geometry */
  var BRAIN = [200, 64], CORD_TOP = [200, 84], ARM_J = [200, 156], LEG_J = [200, 288];
  var EYE = [214, 96], EAR = [250, 82];
  /** points of one arm: side -1 = left of the picture, +1 = right; pose 'down' | 'pull' | 'up' */
  function armPts(side, pose) {
    var S = [200 + 44 * side, 150];
    if (pose === 'pull') return [S, [200 + 92 * side, 222], [200 + 70 * side, 152]];
    if (pose === 'up') return [S, [200 + 76 * side, 96]];
    return [S, [200 + 92 * side, 290]];
  }
  function handOf(side, pose) { var p = armPts(side, pose); return p[p.length - 1]; }
  function armNerve(side, pose) { return [ARM_J].concat(armPts(side, pose)); }
  function legNerve(side) { return [LEG_J, [200 + 18 * side, 300], [200 + 27 * side, 440]]; }
  function poseFor(sit, phase) {
    var r = { L: 'down', R: 'down' };
    if (!sit || phase === 'in') return r;
    if (sit === 'hot') r.R = 'pull';
    if (sit === 'ball') r.L = r.R = 'up';
    return r;
  }
  function route(id, phase) {
    var p = poseFor(id, phase);
    if (id === 'hot') {
      if (phase === 'in') return armNerve(1, 'down').slice().reverse().concat([CORD_TOP, BRAIN]);
      return [[BRAIN, CORD_TOP].concat(armNerve(1, p.R))];
    }
    if (id === 'ball') {
      if (phase === 'in') return [EYE, [206, 80], BRAIN];
      return [[BRAIN, CORD_TOP].concat(armNerve(-1, p.L)), [BRAIN, CORD_TOP].concat(armNerve(1, p.R))];
    }
    if (id === 'bell') {
      if (phase === 'in') return [EAR, [234, 68], BRAIN];
      return [[BRAIN, CORD_TOP].concat(legNerve(-1)), [BRAIN, CORD_TOP].concat(legNerve(1))];
    }
    return null;
  }

  var model = {
    PARTS: PARTS, ASK: ASK, TASKS: TASKS, SITUATIONS: SITUATIONS, ASK_MSG: ASK_MSG, WRONG: WRONG, ALL_FOUND: ALL_FOUND,
    part: partById,
    partOf: function (num) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].num === +num) return PARTS[i].id; return null; },
    numOf: function (id) { var p = partById(id); return p ? p.num : null; },
    check: function (id, num) { var p = partById(id); return !!p && p.num === +num; },
    nextAsk: function (found) { found = found || []; for (var i = 0; i < ASK.length; i++) if (found.indexOf(ASK[i]) < 0) return ASK[i]; return null; },
    situation: sitById,
    route: route,
    poseFor: poseFor,
    handOf: handOf
  };

  /* ---------------------------------------------------------------- drawing kit (strings) */
  var INK = '#1e293b', MUTED = '#64748b', SKIN = '#fde7c8', SKINLINE = '#9a6b3f', PANTS = '#334155', SHIRT = '#bfdbfe', SHIRTLINE = '#1d4ed8';
  var BRAINC = '#f9a8d4', BRAINLINE = '#9d174d', NERVE = '#f59e0b', NERVELINE = '#b45309', HL = '#fde047';
  var IN = '#ea580c', OUT = '#2563eb', GREEN = '#15803d', RED = '#dc2626';
  function n1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /** bilingual label, same markup as KL.svg.t: T(x, y, vi, en, size, fill, anchor, weight) */
  function T(x, y, vi, en, size, fill, anchor, weight) {
    size = size || 22;
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="' + (weight || 800) + '"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  function arrow(x1, y1, x2, y2, color, width) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path class="arrow" d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + ' M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + n1(x2) + ',' + n1(y2) +
      ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (width || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function g(tx, ty, k, inner) { return '<g transform="translate(' + n1(tx) + ' ' + n1(ty) + ') scale(' + k + ')">' + inner + '</g>'; }
  function card(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function d(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + n1(p[0]) + ',' + n1(p[1]); }).join(' '); }
  function poly(pts, color, w, cls, extra) {
    return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d(pts) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function shift(pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
  /** a route drawn as a thick coloured line with an arrow head at its end */
  function routeLine(pts, color, cls, dx) {
    var p = shift(pts, dx || 0, 0), a = p[p.length - 2], b = p[p.length - 1];
    return '<g class="' + cls + '">' + poly(p, color, 6, '', ' opacity="0.9" stroke-dasharray="12 7"') + arrow(a[0], a[1], b[0], b[1], color, 5) + '</g>';
  }

  /* ---- small icons, centred on (x, y), k = scale ---- */
  function cup(x, y, k, hot) {
    var s = '<path d="M-16,-14 L16,-14 L13,20 Q13,24 9,24 L-9,24 Q-13,24 -13,20 Z" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' +
      '<path d="M16,-6 Q28,-6 28,4 Q28,14 14,14" fill="none" stroke="' + RED + '" stroke-width="3"/><rect x="-13" y="-10" width="26" height="7" fill="#fca5a5"/>';
    if (hot !== false) s += '<g fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"><path d="M-8,-20 q-5,-7 0,-14 t0,-14"/><path d="M0,-20 q-5,-7 0,-14 t0,-14"/><path d="M8,-20 q-5,-7 0,-14 t0,-14"/></g>';
    return g(x, y, k || 1, s);
  }
  function ball(x, y, r, lines) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + n1(x) + ',' + n1(y - r * 0.42) + ' l' + n1(r * 0.4) + ',' + n1(r * 0.29) + ' l' + n1(-r * 0.15) + ',' + n1(r * 0.47) + ' l' + n1(-r * 0.5) + ',0 l' + n1(-r * 0.15) + ',' + n1(-r * 0.47) + ' Z" fill="' + INK + '"/>';
    if (lines) s += '<path d="M' + (x + r + 8) + ',' + (y - 8) + ' l22,-6 M' + (x + r + 10) + ',' + (y + 4) + ' l26,-4 M' + (x + r + 8) + ',' + (y + 16) + ' l20,-2" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  function bell(x, y, k) {
    return g(x, y, k || 1, '<path d="M-18,12 Q-18,-18 0,-20 Q18,-18 18,12 L24,18 L-24,18 Z" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="22" r="5" fill="#a16207"/><circle cx="0" cy="-23" r="4" fill="#a16207"/>' +
      '<g fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round"><path d="M-30,-10 Q-36,0 -30,10"/><path d="M30,-10 Q36,0 30,10"/></g>');
  }
  /** helmet sitting on a head of radius r centred at (x, y) */
  function helmet(x, y, r, color) {
    color = color || '#16a34a';
    return '<path d="M' + n1(x - r - 4) + ',' + n1(y - 2) + ' A' + n1(r + 4) + ',' + n1(r + 4) + ' 0 0 1 ' + n1(x + r + 4) + ',' + n1(y - 2) + ' Z" fill="' + color + '" stroke="#14532d" stroke-width="2.5"/>' +
      '<path d="M' + n1(x - r * 0.4) + ',' + n1(y - r - 2) + ' L' + n1(x - r * 0.3) + ',' + n1(y - 4) + ' M' + n1(x + r * 0.3) + ',' + n1(y - r - 2) + ' L' + n1(x + r * 0.4) + ',' + n1(y - 4) + '" stroke="#bbf7d0" stroke-width="3"/>' +
      '<path d="M' + n1(x - r + 2) + ',' + n1(y) + ' Q' + n1(x) + ',' + n1(y + r * 1.3) + ' ' + n1(x + r - 2) + ',' + n1(y) + '" fill="none" stroke="#14532d" stroke-width="2"/>';
  }
  function clock(x, y, r, hour, minute) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>', i, a;
    for (i = 0; i < 12; i++) {
      a = i * 30 * Math.PI / 180;
      s += '<circle cx="' + n1(x + Math.sin(a) * r * 0.8) + '" cy="' + n1(y - Math.cos(a) * r * 0.8) + '" r="' + (i % 3 ? 1.6 : 2.8) + '" fill="' + INK + '"/>';
    }
    var ha = ((hour % 12) + (minute || 0) / 60) * 30 * Math.PI / 180, ma = (minute || 0) * 6 * Math.PI / 180;
    s += '<path d="M' + x + ',' + y + ' L' + n1(x + Math.sin(ha) * r * 0.5) + ',' + n1(y - Math.cos(ha) * r * 0.5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + x + ',' + y + ' L' + n1(x + Math.sin(ma) * r * 0.72) + ',' + n1(y - Math.cos(ma) * r * 0.72) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="3.5" fill="' + RED + '"/>';
    return s;
  }
  function phone(x, y, k) {
    return g(x, y, k || 1, '<path d="M-34,-16 L-14,-6 M-36,0 L-14,0 M-34,16 L-14,6" stroke="#fde047" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="-12" y="-22" width="24" height="44" rx="5" fill="#0f172a"/><rect x="-9" y="-17" width="18" height="32" rx="2" fill="#a5f3fc"/>');
  }
  function moon(x, y, r) {
    return '<path d="M' + n1(x + r * 0.3) + ',' + n1(y - r) + ' A' + r + ',' + r + ' 0 1 0 ' + n1(x + r * 0.3) + ',' + n1(y + r) + ' A' + n1(r * 0.78) + ',' + n1(r * 0.78) + ' 0 1 1 ' + n1(x + r * 0.3) + ',' + n1(y - r) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/>';
  }
  function star(x, y, r) {
    var s = '', i, a;
    for (i = 0; i < 10; i++) { a = (i * 36 - 90) * Math.PI / 180; s += (i ? 'L' : 'M') + n1(x + Math.cos(a) * (i % 2 ? r * 0.45 : r)) + ',' + n1(y + Math.sin(a) * (i % 2 ? r * 0.45 : r)) + ' '; }
    return '<path d="' + s + 'Z" fill="#fde68a"/>';
  }
  function tree(x, y, k) {
    return g(x, y, k || 1, '<rect x="-6" y="0" width="12" height="40" fill="#92400e"/><circle cx="0" cy="-14" r="28" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><circle cx="-18" cy="4" r="16" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/><circle cx="18" cy="4" r="16" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>');
  }
  function bike(x, y, k, color) {
    color = color || RED;
    return g(x, y, k || 1, '<circle cx="-40" cy="0" r="24" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="40" cy="0" r="24" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M-40,0 L-8,0 L22,-32 L-18,-32 Z M-8,0 L-22,-44 M40,0 L26,-46 L14,-50 M-30,-46 L-12,-46" fill="none" stroke="' + color + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>');
  }
  function moto(x, y, k) {
    return g(x, y, k || 1, '<circle cx="-48" cy="0" r="22" fill="#334155" stroke="' + INK + '" stroke-width="3"/><circle cx="-48" cy="0" r="9" fill="#cbd5e1"/>' +
      '<circle cx="50" cy="0" r="22" fill="#334155" stroke="' + INK + '" stroke-width="3"/><circle cx="50" cy="0" r="9" fill="#cbd5e1"/>' +
      '<path d="M-60,-24 Q-50,-44 -14,-42 L20,-42 Q40,-42 48,-24 L30,-4 L-30,-4 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-34" y="-54" width="44" height="12" rx="6" fill="#0f172a"/><path d="M40,-30 L30,-64 M22,-66 L40,-62" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>');
  }
  function kettle(x, y, k) {
    return g(x, y, k || 1, '<path d="M-34,30 Q-38,-12 0,-16 Q38,-12 34,30 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<path d="M34,10 L58,-10 L62,-6 L40,22" fill="#cbd5e1" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-22,-16 Q0,-44 22,-16" fill="none" stroke="#334155" stroke-width="5"/><rect x="-40" y="30" width="80" height="6" rx="3" fill="#475569"/>' +
      '<g fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"><path d="M60,-16 q-5,-8 0,-16 t0,-16"/><path d="M70,-14 q-5,-8 0,-16 t0,-16"/></g>');
  }
  function shuttle(x, y, k) {
    return g(x, y, k || 1, '<path d="M-14,-30 L-5,0 L5,0 L14,-30 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-6,-30 L-2,0 M6,-30 L2,0" stroke="#94a3b8" stroke-width="2"/><ellipse cx="0" cy="4" rx="8" ry="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>');
  }
  function eyeIcon(x, y, k) {
    return g(x, y, k || 1, '<path d="M-26,0 Q0,-22 26,0 Q0,22 -26,0 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><circle r="9" fill="#2563eb"/><circle r="4" fill="' + INK + '"/>');
  }
  function earIcon(x, y, k) {
    return g(x, y, k || 1, '<path d="M-10,22 Q-22,20 -18,6 Q-24,-24 2,-24 Q22,-22 18,0 Q14,12 4,14 Q0,26 -10,22 Z" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3"/><path d="M-6,8 Q-12,-12 4,-12 Q12,-10 8,2" fill="none" stroke="' + SKINLINE + '" stroke-width="2.5"/>');
  }
  function handIcon(x, y, k) {
    return g(x, y, k || 1, '<path d="M-14,26 L-16,-2 Q-24,-12 -20,-16 Q-14,-18 -8,-6 L-8,-26 Q-4,-32 0,-26 L0,-8 L2,-30 Q7,-35 10,-28 L10,-6 L12,-24 Q17,-28 19,-21 L18,26 Z" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3" stroke-linejoin="round"/>');
  }
  function footIcon(x, y, k) {
    return g(x, y, k || 1, '<path d="M-10,-26 L8,-26 L8,6 Q30,8 30,20 Q30,26 20,26 L-12,26 Q-16,0 -10,-26 Z" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3" stroke-linejoin="round"/>');
  }
  function brainIcon(x, y, k) {
    return g(x, y, k || 1, '<ellipse cx="0" cy="0" rx="38" ry="27" fill="' + BRAINC + '" stroke="' + BRAINLINE + '" stroke-width="3"/>' +
      '<path d="M-26,-6 q7,-10 14,0 t14,0 t14,0 t12,0 M-30,8 q7,9 14,0 t14,0 t14,0 t14,0 M0,-26 L0,24" fill="none" stroke="' + BRAINLINE + '" stroke-width="2.2"/>');
  }
  function zzz(x, y) { return T(x, y, 'z z Z', 'z z Z', 22, '#6366f1', 'start'); }

  /** a child with feet at (x, y); k = 1 is about 110 units tall. o: { pose: 'stand'|'run'|'kick'|'sit', shirt, helmet, arms: 'down'|'up'|'rub' } */
  function kid(x, y, k, o) {
    o = o || {};
    var shirt = o.shirt || '#60a5fa', pose = o.pose || 'stand', s = '', w = ' fill="none" stroke-linecap="round" stroke-linejoin="round"';
    if (pose === 'run') s += '<path d="M-5,-38 L-18,-18 L-30,-10" stroke="' + PANTS + '" stroke-width="10"' + w + '/><path d="M5,-38 L16,-18 L12,0" stroke="' + PANTS + '" stroke-width="10"' + w + '/>';
    else if (pose === 'kick') s += '<path d="M-5,-38 L-8,0" stroke="' + PANTS + '" stroke-width="10"' + w + '/><path d="M5,-38 L22,-24 L36,-30" stroke="' + PANTS + '" stroke-width="10"' + w + '/>';
    else if (pose === 'sit') s += '<path d="M-6,-36 L20,-36 L20,0" stroke="' + PANTS + '" stroke-width="10"' + w + '/><path d="M4,-38 L26,-38 L26,0" stroke="' + PANTS + '" stroke-width="10"' + w + '/>';
    else s += '<path d="M-7,-38 L-8,-2" stroke="' + PANTS + '" stroke-width="10"' + w + '/><path d="M7,-38 L8,-2" stroke="' + PANTS + '" stroke-width="10"' + w + '/>';
    var arms = o.arms || (pose === 'run' ? 'run' : 'down');
    if (arms === 'up') s += '<path d="M-12,-66 L-26,-96" stroke="' + shirt + '" stroke-width="9"' + w + '/><path d="M12,-66 L26,-96" stroke="' + shirt + '" stroke-width="9"' + w + '/><circle cx="-27" cy="-99" r="5" fill="' + SKIN + '"/><circle cx="27" cy="-99" r="5" fill="' + SKIN + '"/>';
    else if (arms === 'run') s += '<path d="M-12,-66 L-28,-52" stroke="' + shirt + '" stroke-width="9"' + w + '/><path d="M12,-66 L26,-78" stroke="' + shirt + '" stroke-width="9"' + w + '/>';
    else if (arms === 'rub') s += '<path d="M-13,-66 L-22,-42" stroke="' + shirt + '" stroke-width="9"' + w + '/><path d="M12,-66 L28,-74 L12,-92" stroke="' + shirt + '" stroke-width="9"' + w + '/><circle cx="10" cy="-93" r="5" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="1.5"/>';
    else if (arms === 'hold') s += '<path d="M-12,-66 L-22,-44" stroke="' + shirt + '" stroke-width="9"' + w + '/><path d="M12,-66 L22,-50 L30,-56" stroke="' + shirt + '" stroke-width="9"' + w + '/>';
    else s += '<path d="M-13,-66 L-22,-42" stroke="' + shirt + '" stroke-width="9"' + w + '/><path d="M13,-66 L22,-42" stroke="' + shirt + '" stroke-width="9"' + w + '/>';
    s += '<rect x="-16" y="-74" width="32" height="40" rx="10" fill="' + shirt + '" stroke="#1e3a8a" stroke-width="2"/>' +
      '<circle cx="0" cy="-92" r="16" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="2.5"/>' +
      (o.closed ? '<path d="M-8,-94 q3,3 6,0 M2,-94 q3,3 6,0" fill="none" stroke="' + INK + '" stroke-width="2"/>' : '<circle cx="-5" cy="-94" r="2.2" fill="' + INK + '"/><circle cx="5" cy="-94" r="2.2" fill="' + INK + '"/>') +
      '<path d="M-5,-85 Q0,-81 5,-85" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
    if (o.helmet) s += helmet(0, -96, 16, o.helmet);
    return '<g class="kid" transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + k + ')">' + s + '</g>';
  }

  /* ---- the body with the nervous system ---- */
  var MARK = {
    brain: { at: [290, 38], to: [234, 54], name: [316, 46, 'start'] },
    spine: { at: [54, 172], to: [196, 172], name: [54, 222, 'middle'] },
    nerves: { at: [42, 494], to: [171, 420], name: [72, 502, 'start'] }
  };
  function vertebrae() {
    var s = '', y;
    for (y = 128; y <= 284; y += 17) s += '<rect x="189" y="' + y + '" width="22" height="13" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>';
    return s;
  }
  /** o: { pose: {L, R}, hl: part id, nums: bool, names: true | [part ids], numsOnly: [ids], sit: situation id,
   *       phase: 'in' | 'out' | 'both', stim: bool (draw the cup / ball / bell), react: bool (motion marks) } */
  function body(o) {
    o = o || {};
    var pose = o.pose || poseFor(o.sit, o.phase === 'in' ? 'in' : (o.sit ? 'out' : null)), s = '', side;
    /* legs */
    [-1, 1].forEach(function (sd) {
      s += poly([[200 + 20 * sd, 296], [200 + 28 * sd, 444]], PANTS, 28) +
        '<ellipse cx="' + (200 + 36 * sd) + '" cy="452" rx="19" ry="9" fill="#475569"/>';
    });
    /* torso */
    s += '<rect x="148" y="134" width="104" height="170" rx="26" fill="' + SHIRT + '" stroke="' + SHIRTLINE + '" stroke-width="2.5"/>';
    /* arms */
    [['L', -1], ['R', 1]].forEach(function (a) {
      var pts = armPts(a[1], pose[a[0]]), h = pts[pts.length - 1];
      s += poly(pts, SKINLINE, 27) + poly(pts, SKIN, 22) + '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="14" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="2.5"/>';
    });
    /* neck, head, face */
    s += '<rect x="188" y="114" width="24" height="26" fill="' + SKIN + '"/>' +
      '<ellipse cx="250" cy="84" rx="8" ry="13" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="2.5"/>' +
      '<circle cx="200" cy="74" r="50" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="3"/>' +
      '<circle cx="186" cy="97" r="4.5" fill="' + INK + '"/><circle cx="214" cy="97" r="4.5" fill="' + INK + '"/>' +
      '<path d="M190,109 Q200,117 210,109" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += vertebrae();
    /* highlight halos */
    if (o.hl === 'brain') s += '<ellipse cx="200" cy="58" rx="46" ry="33" fill="' + HL + '" opacity="0.8"/>';
    if (o.hl === 'spine') s += poly([CORD_TOP, [200, 292]], HL, 26, '', ' opacity="0.8"');
    var nerveList = [armNerve(-1, pose.L), armNerve(1, pose.R), legNerve(-1), legNerve(1)];
    if (o.hl === 'nerves') nerveList.forEach(function (p) { s += poly(p, HL, 16, '', ' opacity="0.8"'); });
    /* the nervous system */
    s += '<g class="organ organ-nerves">';
    nerveList.forEach(function (p) { s += poly(p, NERVE, 4.5); });
    /* little side branches on the arms and legs */
    [armNerve(-1, pose.L), armNerve(1, pose.R), legNerve(-1), legNerve(1)].forEach(function (p) {
      var a = p[p.length - 2], b = p[p.length - 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      s += poly([[mx, my], [mx + (dx / L) * 12 - (dy / L) * 9, my + (dy / L) * 12 + (dx / L) * 9]], NERVE, 3) +
        poly([[mx, my], [mx + (dx / L) * 12 + (dy / L) * 9, my + (dy / L) * 12 - (dx / L) * 9]], NERVE, 3);
    });
    s += poly([EYE, [206, 80]], NERVE, 3) + poly([EAR, [234, 68]], NERVE, 3) + '</g>';
    s += '<g class="organ organ-spine">' + poly([CORD_TOP, [200, 292]], NERVELINE, 11) + poly([CORD_TOP, [200, 292]], NERVE, 7) + '</g>';
    s += '<g class="organ organ-brain"><ellipse cx="200" cy="58" rx="36" ry="24" fill="' + BRAINC + '" stroke="' + BRAINLINE + '" stroke-width="2.5"/>' +
      '<path d="M176,52 q6,-9 12,0 t12,0 t12,0 t12,0 M172,64 q6,8 12,0 t12,0 t12,0 t12,0 t12,0" fill="none" stroke="' + BRAINLINE + '" stroke-width="2"/></g>';
    /* routes */
    if (o.sit) {
      if (o.phase === 'in' || o.phase === 'both') s += routeLine(route(o.sit, 'in'), IN, 'route-in', -7);
      if (o.phase === 'out' || o.phase === 'both') route(o.sit, 'out').forEach(function (p) { s += routeLine(p, OUT, 'route-out', 7); });
    }
    /* what the body senses, and how it reacts */
    if (o.stim && o.sit === 'hot') {
      s += cup(322, 300, 1.15);
      if (pose.R === 'pull') s += '<path d="M296,170 q12,6 6,18 M308,160 q14,8 8,22" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    }
    if (o.stim && o.sit === 'ball') s += ball(330, 116, 18, true);
    if (o.stim && o.sit === 'bell') {
      s += bell(330, 112, 1);
      if (o.phase !== 'in') s += '<path d="M150,452 l-26,0 M154,438 l-30,0 M246,452 l26,0 M250,438 l30,0" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    }
    /* numbers and names */
    if (o.nums || o.names) {
      var named = o.names === true ? ASK : (o.names || []);
      ASK.forEach(function (id) {
        var m = MARK[id], p = partById(id), on = named.indexOf(id) >= 0;
        s += '<g class="num-mark" data-part="' + id + '" data-num="' + p.num + '" style="cursor:pointer">' +
          '<path d="M' + m.at[0] + ',' + m.at[1] + ' L' + m.to[0] + ',' + m.to[1] + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + m.to[0] + '" cy="' + m.to[1] + '" r="4" fill="' + INK + '"/>' +
          '<circle cx="' + m.at[0] + '" cy="' + m.at[1] + '" r="22" fill="' + (on ? '#fef08a' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' +
          T(m.at[0], m.at[1] + 9, String(p.num), String(p.num), 26, INK) + '</g>';
        if (on) s += '<g class="part-name">' + T(m.name[0], m.name[1], p.name.vi, p.name.en, 22, BRAINLINE, m.name[2]) + '</g>';
      });
    }
    return s;
  }
  var BODY_H = 530;

  model.draw = {
    T: T, arrow: arrow, g: g, card: card, poly: poly, body: body, BODY_H: BODY_H, kid: kid, cup: cup, ball: ball, bell: bell, helmet: helmet,
    clock: clock, phone: phone, moon: moon, star: star, tree: tree, bike: bike, moto: moto, kettle: kettle, shuttle: shuttle,
    eyeIcon: eyeIcon, earIcon: earIcon, handIcon: handIcon, footIcon: footIcon, brainIcon: brainIcon, zzz: zzz, routeLine: routeLine,
    C: { INK: INK, MUTED: MUTED, SKIN: SKIN, SKINLINE: SKINLINE, BRAIN: BRAINC, BRAINLINE: BRAINLINE, NERVE: NERVE, NERVELINE: NERVELINE, IN: IN, OUT: OUT, GREEN: GREEN, RED: RED, HL: HL }
  };

  /* ---------------------------------------------------------------- widget */
  var SIT_ICON = {
    hot: '<svg viewBox="0 0 64 64" aria-hidden="true">' + cup(30, 40, 0.95) + '</svg>',
    ball: '<svg viewBox="0 0 64 64" aria-hidden="true">' + ball(26, 34, 18, false) + '<path d="M50,24 l10,-4 M50,36 l12,-2 M50,46 l10,0" stroke="#64748b" stroke-width="3" stroke-linecap="round"/></svg>',
    bell: '<svg viewBox="0 0 64 64" aria-hidden="true">' + bell(32, 30, 0.95) + '</svg>'
  };

  function signal(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { found: [], ask: 'brain', sit: null, phase: null, timers: [] };
    KL.ui.addStyle('s3-nervous', '.nv3-lab .wk-btn{min-height:48px;font-size:1rem}' +
      '.nv3-fig{max-width:440px;margin:.2rem auto 0}.nv3-fig svg{display:block;width:100%;height:auto}.nv3-fig .num-mark{cursor:pointer}' +
      '.nv3-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem;justify-content:center}' +
      '.nv3-num{min-width:64px;font-size:1.3rem !important;font-weight:800}.nv3-num[aria-pressed="true"]{background:#fef08a;border-color:#ca8a04}' +
      '.nv3-sit{flex:1 1 100%;display:flex;align-items:center;gap:.4rem;text-align:left}.nv3-sit svg{width:44px;height:44px;flex:none}' +
      '.nv3-sit[aria-pressed="true"]{background:#e0f2fe;border-color:#2563eb}.nv3-h{font-weight:800;margin-top:.8rem;text-align:center}');
    var wrap = h('div.nv3-lab');
    host.appendChild(wrap);

    var fig = h('div.nv3-fig', { 'data-role': 'body', role: 'img' });
    fig.addEventListener('click', function (e) {
      var t = e.target, el = t && t.closest ? t.closest('[data-num]') : null;
      if (el) tapNum(+el.getAttribute('data-num'));
    });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nums = h('div.nv3-row', { role: 'group', 'data-role': 'nums' });
    var sits = h('div.nv3-row', { role: 'group', 'data-role': 'sit' });
    [1, 2, 3].forEach(function (n) {
      nums.appendChild(h('button.wk-btn.nv3-num', { type: 'button', 'data-value': String(n), 'aria-pressed': 'false', onclick: function () { tapNum(n); } }, String(n)));
    });
    SITUATIONS.forEach(function (x) {
      var b = h('button.wk-btn.nv3-sit', { type: 'button', 'data-value': x.id, 'aria-pressed': 'false', onclick: function () { play(x.id); } });
      var ic = h('span'); ic.innerHTML = SIT_ICON[x.id];
      b.appendChild(ic.firstChild); b.appendChild(bi(x.label));
      sits.appendChild(b);
    });
    wrap.appendChild(fig);
    wrap.appendChild(bi({ vi: 'Ba bộ phận', en: 'Three parts' }, 'div', 'nv3-h'));
    wrap.appendChild(nums);
    wrap.appendChild(bi({ vi: 'Chạm một tình huống', en: 'Tap a situation' }, 'div', 'nv3-h'));
    wrap.appendChild(sits);
    wrap.appendChild(msg);

    function say(b, extra) { KL.ui.clear(msg).appendChild(bi(b)); if (extra) msg.appendChild(bi(extra)); }
    function drawFig() {
      var opts = { nums: true, names: st.found, sit: st.sit, phase: st.phase === 'done' ? 'both' : st.phase, stim: !!st.sit };
      if (st.sit) opts.pose = poseFor(st.sit, st.phase === 'in' ? 'in' : 'out');
      var markup = '<svg viewBox="0 0 400 ' + BODY_H + '" xmlns="http://www.w3.org/2000/svg" class="kl-svg" aria-hidden="true"><rect width="400" height="' + BODY_H + '" rx="16" fill="#f8fafc"/>' + body(opts);
      if (st.sit && (st.phase === 'in' || st.phase === 'out') && !KL.svg.reducedMotion()) {
        var paths = st.phase === 'in' ? [route(st.sit, 'in')] : route(st.sit, 'out'), color = st.phase === 'in' ? IN : OUT;
        paths.forEach(function (p) {
          markup += '<circle r="10" fill="' + color + '" stroke="#fff" stroke-width="3"><animateMotion dur="1.1s" fill="freeze" path="' + d(shift(p, st.phase === 'in' ? -7 : 7, 0)) + '"/></circle>';
        });
      }
      fig.innerHTML = markup + '</svg>';
      var sv = fig.querySelector('svg');
      if (sv && sv.setCurrentTime) try { sv.setCurrentTime(0); } catch (e) { /* no SMIL: the routes still show */ }
      fig.setAttribute('aria-label', KL.i18n.plain({
        vi: 'Cơ thể bạn nhỏ: số 1 là não trong đầu, số 2 là tuỷ sống dọc lưng, số 3 là dây thần kinh ra tay chân.',
        en: 'A child’s body: number 1 is the brain in the head, 2 is the spinal cord down the back, 3 is the nerves going to the arms and legs.' }));
      Array.prototype.forEach.call(nums.children, function (b) {
        b.setAttribute('aria-pressed', st.found.indexOf(model.partOf(+b.getAttribute('data-value'))) >= 0 ? 'true' : 'false');
      });
      Array.prototype.forEach.call(sits.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === st.sit ? 'true' : 'false'); });
    }
    function tapNum(n) {
      if (!st.ask) { var p0 = model.part(model.partOf(n)); if (p0) say(p0.found); return; }
      if (model.check(st.ask, n)) {
        var p = model.part(st.ask);
        st.found.push(st.ask);
        st.ask = model.nextAsk(st.found);
        drawFig();
        if (!st.ask) { say(p.found, ALL_FOUND); ctx.done('parts'); }
        else say(p.found, ASK_MSG[st.ask]);
      } else say(WRONG, ASK_MSG[st.ask]);
    }
    function clearTimers() { st.timers.forEach(function (t) { root.clearTimeout(t); }); st.timers = []; }
    function play(id) {
      var x = sitById(id);
      if (!x) return;
      clearTimers();
      st.sit = id; st.phase = 'in'; drawFig(); say(x.msgIn);
      st.timers.push(root.setTimeout(function () {
        st.phase = 'out'; drawFig(); say(x.msgOut);
        st.timers.push(root.setTimeout(function () {
          st.phase = 'done'; drawFig(); say(x.msgDone);
          if (x.task) ctx.done(x.task);
        }, 1300));
      }, 1300));
    }
    drawFig();
    say({ vi: 'Hình có ba số. ' + ASK_MSG.brain.vi, en: 'The picture has three numbers. ' + ASK_MSG.brain.en });
    return { destroy: clearTimers };
  }
  signal.model = model;

  KL.registerWidget('s3-nervous/signal', signal);
})(typeof window !== 'undefined' ? window : globalThis);
