/* [Opus] b8-digestion - Nutrition and digestion in humans (KHTN 8, Chapter VII).
 * All words, questions and pictures are original (no textbook text or figures).
 * Pictures reuse the drawing kit of the widget (KL.widgets['b8-digestion/food-journey'].model.draw), so the body,
 * organs and molecules look the same in the lab and in the lesson. The body is always seen FROM THE FRONT:
 * the person's right side (liver) is on the LEFT of the picture, the stomach on the RIGHT.
 * Classes tests can count: "glu" glucose unit, "aa" amino acid, "gly" glycerol, "fa" fatty acid, "villus", "organ organ-<id>".
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var D = KL.widgets['b8-digestion/food-journey'].model.draw;
  var body = D.body, icon = D.icon, arrow = D.arrow, g = D.g;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb', PURPLE = '#7c3aed', PINK = '#be123c';

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function line(x1, y1, x2, y2, color) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="2" stroke-dasharray="4 3"/>'; }
  /** body placed so that its centre line (x = 200) is at cx, top at ty, scale k; M() maps a body point to the picture */
  function placed(cx, ty, k) {
    var tx = cx - 200 * k;
    return { tx: tx, ty: ty, k: k, M: function (x, y) { return [+(tx + k * x).toFixed(1), +(ty + k * y).toFixed(1)]; },
      draw: function (o) { return g(tx, ty, k, body(o)); } };
  }
  function crumbs(cx, cy) {
    var s = '';
    [[-12, -6], [0, -9], [12, -5], [-7, 5], [6, 6], [16, 7], [-17, 6]].forEach(function (p) {
      s += '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="5" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    });
    return s;
  }
  function lump(cx, cy, r) {
    return '<path d="M' + (cx - r) + ',' + cy + ' Q' + (cx - r) + ',' + (cy - r) + ' ' + cx + ',' + (cy - r) + ' Q' + (cx + r + 2) + ',' + (cy - r + 2) + ' ' + (cx + r) + ',' + (cy + 2) +
      ' Q' + (cx + r - 2) + ',' + (cy + r) + ' ' + cx + ',' + (cy + r) + ' Q' + (cx - r) + ',' + (cy + r - 2) + ' ' + (cx - r) + ',' + cy + ' Z" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 8) + ',' + (cy - 4) + ' l5,-2 M' + (cx + 3) + ',' + (cy + 5) + ' l5,-2 M' + (cx - 2) + ',' + (cy - 11) + ' l4,1" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>';
  }
  function tray(x, y, w, h, dishes, k) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>';
    var cols = 2, cw = w / cols, rh = h / Math.ceil(dishes.length / cols);
    dishes.forEach(function (d, i) {
      var cx = x + cw * (i % cols) + cw / 2, cy = y + rh * Math.floor(i / cols) + rh / 2;
      s += '<g class="dish dish-' + d + '">' + icon(d, cx, cy, k || 0.75) + '</g>';
    });
    return s;
  }

  /* ---------------- hook: lunch -> where does it go? ---------------- */
  var picHook = (function () {
    var B = placed(312, 4, 0.47), q = B.M(200, 318);
    return pic(
      '<rect x="14" y="40" width="186" height="110" rx="18" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
      icon('rice', 52, 95, 0.85) + icon('meat', 107, 95, 0.85) + icon('greens', 162, 95, 0.85) +
      lab(107, 182, 'Bữa trưa', 'Lunch', INK, 18) + arrow(208, 95, 246, 95, MUTED, 5) +
      B.draw({ glands: false }) +
      '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="22" fill="#fff" stroke="' + PURPLE + '" stroke-width="3"/>' +
      T(q[0], q[1] + 11, '?', '?', { size: 30, weight: 800, fill: PURPLE }), 220);
  })();

  /* ---------------- chain A: the digestive system ---------------- */
  var picNutrients = pic(
    icon('rice', 55, 50, 0.9) + icon('meat', 150, 50, 0.9) + icon('oil', 250, 50, 0.9) + icon('orange', 345, 52, 0.95) +
    lab(55, 106, 'carbohydrate', 'carbohydrate', ORANGE) + lab(150, 106, 'protein', 'protein', RED) + lab(250, 106, 'lipid', 'lipid', '#a16207') + lab(345, 106, 'vitamin', 'vitamin', ORANGE) +
    icon('salt', 100, 168, 0.9) + icon('water', 200, 168, 0.9) + icon('greens', 300, 166, 0.9) +
    lab(100, 222, 'chất khoáng', 'minerals', MUTED) + lab(200, 222, 'nước', 'water', BLUE) + lab(300, 222, 'chất xơ', 'fibre', GREEN), 250);

  var picTract = (function () {
    var B = placed(200, 4, 0.86), M = B.M, s = B.draw({ glands: false });
    function tag(lx, ly, px, py, vi, en, anchorEnd) {
      var p = M(px, py);
      return line(anchorEnd ? lx + 4 : lx - 4, ly - 5, p[0], p[1]) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + INK + '"/>' +
        lab(lx, ly, vi, en, INK, 18, anchorEnd ? 'end' : 'start');
    }
    s += tag(104, 50, 187, 62, 'Miệng', 'Mouth', true) + tag(104, 96, 196, 88, 'Hầu', 'Pharynx', true) + tag(104, 140, 197, 128, 'Thực quản', 'Oesophagus', true) +
      tag(100, 300, 134, 344, 'Ruột già', ['Large', 'intestine'], true) + tag(104, 378, 201, 432, 'Hậu môn', 'Anus', true) +
      tag(300, 168, 272, 214, 'Dạ dày', 'Stomach', false) + tag(300, 266, 248, 340, 'Ruột non', ['Small', 'intestine'], false);
    return pic(s, 400);
  })();

  var picGlands = (function () {
    var B = placed(196, 8, 0.82), M = B.M, s = B.draw({ fade: true, dots: true });
    function tag(lx, ly, px, py, vi, en, anchorEnd, color) {
      var p = M(px, py);
      return line(anchorEnd ? lx + 4 : lx - 4, ly - 5, p[0], p[1], color) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + (color || INK) + '"/>' +
        lab(lx, ly, vi, en, color || INK, 18, anchorEnd ? 'end' : 'start');
    }
    s += tag(140, 28, 166, 56, 'Tuyến nước bọt', 'Salivary glands', true, PURPLE) +
      tag(104, 158, 128, 208, 'Gan', 'Liver', true, '#7c2d12') + tag(104, 236, 156, 247, 'Túi mật', 'Gallbladder', true, GREEN) +
      tag(294, 150, 262, 200, 'Tuyến vị', 'Gastric glands', false, PURPLE) + tag(294, 222, 262, 274, 'Tuỵ', 'Pancreas', false, '#a16207') +
      tag(294, 300, 228, 354, 'Tuyến ruột', ['Intestinal', 'glands'], false, PURPLE);
    return pic(s, 400);
  })();

  var picSides = (function () {
    var k = 1.5, tx = 200 - k * 200, ty = 40 - k * 170;
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="260" rx="16" fill="#f8fafc"/>' +
      g(tx, ty, k, body({ glands: true })) +
      '<rect x="72" y="82" width="80" height="46" rx="12" fill="#fff" stroke="#7c2d12" stroke-width="2.5"/>' + T(112, 102, 'Gan', 'Liver', { size: 20, weight: 800, fill: '#7c2d12' }) +
      '<rect x="252" y="100" width="96" height="46" rx="12" fill="#fff" stroke="#9d174d" stroke-width="2.5"/>' + T(300, 120, 'Dạ dày', 'Stomach', { size: 20, weight: 800, fill: '#9d174d' }) +
      '<rect x="0" y="0" width="400" height="44" fill="#f8fafc"/>' +
      lab(100, 20, 'Bên PHẢI cơ thể', 'Body\'s RIGHT side', ORANGE, 18) + lab(300, 20, 'Bên TRÁI cơ thể', 'Body\'s LEFT side', BLUE, 18) +
      '<rect x="0" y="220" width="400" height="40" fill="#f8fafc"/>' +
      lab(200, 238, 'Hình vẽ nhìn từ phía trước', 'Drawn as seen from the front', INK, 18) +
      '<rect x="1.5" y="1.5" width="397" height="257" rx="15" fill="none" stroke="#e2e8f0" stroke-width="3"/></svg>';
  })();

  var picMechChem = pic(
    '<line x1="200" y1="14" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 30, 'Tiêu hoá cơ học', 'Mechanical digestion', TEAL, 18) + lab(300, 30, 'Tiêu hoá hoá học', 'Chemical digestion', ORANGE, 18) +
    lump(100, 84, 22) + arrow(100, 112, 100, 140, MUTED, 4) + icon('tooth', 148, 124, 0.7) + crumbs(100, 160) +
    D.starch(250, 80, 6, 20, 9) + arrow(300, 98, 300, 136, MUTED, 4) + icon('scissors', 345, 116, 0.75) +
    D.glu(240, 160) + D.glu(264, 160) + D.glu(288, 160) + D.glu(312, 160) + D.glu(336, 160) + D.glu(360, 160) +
    lab(100, 204, 'nhỏ ra, chất vẫn thế', 'smaller, same substance', TEAL, 18) + lab(300, 204, 'enzyme tạo chất mới', 'new substances form', ORANGE, 18), 236);

  /* ---------------- chain B: the journey of a meal ---------------- */
  /* left: the small body with the organ lit (k = 0.36, centre x 56); right: what happens there */
  function stage(organ, inner, vi, en, h) {
    var B = placed(56, 8, 0.36);
    return pic(B.draw({ hl: organ, bolus: organ }) + lab(80, 196, vi, en, INK, 18) + inner, h || 226);
  }
  var picMouth = stage('mouth',
    icon('tooth', 136, 60, 0.8) + lump(190, 60, 18) + arrow(214, 60, 242, 60, MUTED, 4) + crumbs(272, 60) + lab(350, 56, 'nhai nhỏ', 'chewing', TEAL) +
    D.starch(132, 124, 6, 18, 8) + arrow(232, 124, 256, 124, MUTED, 4) + D.starch(268, 124, 4, 18, 8) + D.starch(350, 124, 2, 18, 8) +
    lab(252, 162, 'nước bọt cắt một phần tinh bột', 'saliva cuts some of the starch', ORANGE), 'Miệng', 'Mouth');

  var picGullet = stage('esophagus',
    '<path d="M172,26 L208,26 L208,78 Q197,90 208,102 L208,192 L172,192 L172,102 Q183,90 172,78 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="190" cy="138" r="14" fill="#fde047" stroke="#a16207" stroke-width="3"/>' +
    arrow(140, 90, 164, 90, RED, 4) + arrow(240, 90, 216, 90, RED, 4) + arrow(256, 70, 256, 170, MUTED, 5) +
    lab(332, 86, 'co bóp từng đợt', 'squeezes in waves', RED) + lab(332, 150, 'không có enzyme', 'no enzymes', MUTED), 'Hầu, thực quản', 'Pharynx, oesophagus');

  var picStomach = stage('stomach',
    D.tube('M162,4 Q164,26 174,42', 11, '#fbcfe8', '#9d174d', 'gullet') + D.tube('M134,146 Q120,150 118,164 L118,170', 11, '#fda4af', '#be123c', 'duo') +
    '<path d="M172,40 C178,20 226,14 248,40 C270,66 266,122 238,146 C212,168 162,166 138,150 L130,146 L134,132 C152,140 180,138 194,122 C206,106 204,72 186,62 C178,58 170,52 172,40 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3"/>' +
    '<circle cx="226" cy="58" r="4" fill="' + PURPLE + '"/><circle cx="240" cy="90" r="4" fill="' + PURPLE + '"/><circle cx="224" cy="124" r="4" fill="' + PURPLE + '"/><circle cx="190" cy="148" r="4" fill="' + PURPLE + '"/><circle cx="160" cy="150" r="4" fill="' + PURPLE + '"/>' +
    arrow(280, 96, 262, 96, RED, 4) + arrow(214, 186, 210, 166, RED, 4) +
    D.protein(284, 56, 6, 19, 0, 8) + arrow(332, 74, 332, 98, MUTED, 4) + D.protein(276, 118, 3, 19, 0, 8) + D.protein(340, 118, 3, 19, 3, 8) +
    lab(318, 160, 'dịch vị cắt protein', 'gastric juice cuts protein', ORANGE), 'Dạ dày', 'Stomach');

  var picSmall = stage('small',
    D.starch(122, 36, 4, 17, 7.5) + D.starch(198, 36, 2, 17, 7.5) + arrow(228, 36, 246, 36, MUTED, 4) +
    D.glu(258, 36, 8) + D.glu(280, 36, 8) + D.glu(302, 36, 8) + D.glu(324, 36, 8) + D.glu(346, 36, 8) + D.glu(368, 36, 8) + lab(313, 66, 'glucose', 'glucose', ORANGE) +
    D.protein(122, 104, 3, 17, 0, 7.5) + D.protein(180, 104, 3, 17, 3, 7.5) + arrow(228, 104, 246, 104, MUTED, 4) +
    D.aa(258, 104, 0, 8) + D.aa(280, 104, 1, 8) + D.aa(302, 104, 2, 8) + D.aa(324, 104, 3, 8) + D.aa(346, 104, 4, 8) + D.aa(368, 104, 5, 8) + lab(313, 134, 'amino acid', 'amino acids', RED) +
    D.drop(174, 172, 42, 22) + D.lipid(146, 172) + arrow(228, 172, 246, 172, MUTED, 4) + D.lipid(266, 172, true) +
    lab(313, 214, 'glycerol, acid béo', 'glycerol, fatty acids', '#a16207') +
    lab(200, 254, 'dịch tuỵ + dịch ruột + dịch mật', 'pancreatic juice + intestinal juice + bile', PURPLE), 'Ruột non', 'Small intestine', 280);

  var picLarge = stage('large',
    '<rect x="116" y="70" width="216" height="56" rx="28" fill="#f3c98b" stroke="#92400e" stroke-width="3"/>' +
    D.fibre(140, 98) + '<circle cx="222" cy="96" r="8" fill="#a16207"/><circle cx="240" cy="104" r="7" fill="#a16207"/>' + D.fibre(256, 92) +
    icon('water', 150, 30, 0.45) + icon('water', 224, 30, 0.45) + icon('water', 298, 30, 0.45) +
    arrow(150, 66, 150, 46, BLUE, 3) + arrow(224, 66, 224, 46, BLUE, 3) + arrow(298, 66, 298, 46, BLUE, 3) +
    arrow(338, 98, 366, 98, '#92400e', 4) + '<circle cx="380" cy="98" r="9" fill="#a16207"/>' +
    lab(224, 152, 'hấp thụ thêm nước', 'takes back water', BLUE) + lab(268, 192, 'chất xơ, chất bã thành phân', 'fibre and waste become faeces', '#92400e'), 'Ruột già', 'Large intestine');

  /* ---------------- chain C: why the small intestine absorbs so well ---------------- */
  var picFolds = (function () {
    var s = g(95 - 1.1 * 194, 112 - 1.1 * 317, 1.1, D.tube(D.P.small, 10, '#fda4af', '#be123c', 'organ organ-small'));
    var cx = 290, cy = 108, pts = [], i;
    for (i = 0; i <= 360; i++) {
      var a = i * Math.PI / 180, r = 46 - 11 * Math.cos(10 * a) - 4 * Math.max(0, Math.sin(60 * a));
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="80" fill="#fda4af" stroke="#be123c" stroke-width="3"/>' +
      '<polygon points="' + pts.join(' ') + '" fill="#fff7ed" stroke="#be123c" stroke-width="2"/>' +
      '<circle cx="114" cy="158" r="14" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + line(126, 150, 214, 92, INK) + line(124, 168, 222, 148, INK) +
      lab(95, 214, 'rất dài, cuộn lại', 'very long, coiled', PINK) + lab(290, 214, 'nếp gấp, lông ruột', 'folds and villi', PINK);
    return pic(s, 240);
  })();

  var picVillus = pic(
    '<rect x="14" y="240" width="372" height="22" rx="6" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>' +
    D.villus(200, 242, 200, 90, true) +
    D.glu(70, 44, 10) + D.aa(104, 66, 1, 9) + D.aa(66, 82, 4, 9) + arrow(124, 74, 150, 96, MUTED, 3) +
    D.g(276, 36, 0.8, D.lipid(0, 20, true)) + arrow(282, 76, 250, 98, MUTED, 3) +
    line(150, 146, 173, 146, RED) + lab(144, 150, 'mao mạch máu', 'blood capillary', RED, 18, 'end') +
    line(254, 146, 202, 146, '#a16207') + lab(260, 150, 'mạch bạch huyết', 'lymph vessel', '#a16207', 18, 'start') +
    line(272, 202, 246, 202, PINK) + lab(280, 206, 'lông ruột', 'villus', PINK, 18, 'start'), 270);

  var picSurface = (function () {
    var s = '<rect x="40" y="88" width="320" height="14" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>', i;
    for (i = 0; i < 5; i++) s += D.glu(72 + i * 64, 76, 7);
    s += lab(70, 36, 'mặt phẳng', 'flat surface', MUTED, 18, 'start');
    s += '<rect x="40" y="242" width="320" height="14" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>';
    for (i = 0; i < 8; i++) s += D.villus(60 + i * 40, 244, 66, 26, false);
    for (i = 0; i < 8; i++) s += D.glu(60 + i * 40, 168, 7);
    for (i = 0; i < 7; i++) s += D.glu(80 + i * 40, 224, 6);
    s += lab(70, 132, 'có lông ruột', 'with villi', PINK, 18, 'start');
    return pic(s, 270);
  })();

  /* ---------------- chain D: eat enough, eat clean ---------------- */
  var picTower = (function () {
    var top = 30, bot = 330, half = 108, ax = 122, s = '';
    function hw(y) { return (y - top) / (bot - top) * half; }
    var bands = [[30, 90, '#e2e8f0'], [90, 150, '#fef08a'], [150, 210, '#fecaca'], [210, 270, '#bbf7d0'], [270, 330, '#fde68a']];
    bands.forEach(function (b) {
      s += '<polygon points="' + (ax - hw(b[0])).toFixed(1) + ',' + b[0] + ' ' + (ax + hw(b[0])).toFixed(1) + ',' + b[0] + ' ' + (ax + hw(b[1])).toFixed(1) + ',' + b[1] + ' ' + (ax - hw(b[1])).toFixed(1) + ',' + b[1] +
        '" fill="' + b[2] + '" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
    });
    function side(y) { return Math.round(ax + hw(y) + 12); }   // label starts just right of the slope
    s += icon('salt', ax, 76, 0.42) + lab(side(60), 56, 'đường, muối: hạn chế', 'sugar, salt: limit', MUTED, 18, 'start');
    s += icon('oil', ax, 124, 0.5) + lab(side(120), 116, 'dầu, mỡ: ăn ít', 'fats: a little', '#a16207', 18, 'start');
    s += icon('fish', 100, 182, 0.45) + icon('egg', 146, 182, 0.42) + lab(side(180), 176, 'chất đạm', 'protein food', RED, 18, 'start');
    s += icon('greens', 92, 242, 0.55) + icon('banana', 152, 244, 0.55) + lab(side(240), 236, 'rau, quả', 'vegetables, fruit', GREEN, 18, 'start');
    s += icon('rice', 76, 302, 0.6) + icon('bread', 166, 302, 0.6) + lab(side(300), 296, 'tinh bột: nhiều nhất', 'starchy food: most', ORANGE, 18, 'start');
    return pic(s, 344);
  })();

  var picTrays = pic(
    tray(14, 16, 178, 150, ['rice', 'fish', 'greens', 'banana']) + tray(208, 16, 178, 150, ['meat', 'egg', 'fish', 'tofu']) +
    icon('tick', 40, 194, 0.9) + lab(118, 196, 'đủ nhóm chất', 'all the groups', GREEN, 18) +
    icon('cross', 234, 194, 0.9) + lab(312, 196, 'chỉ toàn đạm', 'protein only', RED, 18), 228);

  var picClean = pic(
    icon('hands', 100, 52, 1.1) + icon('pot', 300, 54, 1.1) + icon('tooth', 100, 160, 1.1) + icon('clock', 300, 160, 1.1) +
    lab(100, 104, 'rửa tay trước khi ăn', 'wash hands before eating', BLUE) + lab(300, 104, 'ăn chín, uống sôi', 'cooked food, boiled water', ORANGE) +
    lab(100, 210, 'nhai kĩ', 'chew well', TEAL) + lab(300, 210, 'ăn đúng giờ', 'eat at regular times', PURPLE), 236);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="600" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,194 L130,206 M298,194 L270,206 M130,258 L102,270 M270,258 L298,270 M200,258 L200,442"/></g>';
    var A = placed(102, 10, 0.3), B = placed(298, 10, 0.3);
    s += box(8, 8, 188, 186, PINK) + A.draw({ glands: false }) + lab(102, 166, 'Ống tiêu hoá: 7 phần', 'Digestive tract: 7 parts', PINK, 18);
    s += box(204, 8, 188, 186, PURPLE) + B.draw({ fade: true, dots: true }) + lab(298, 166, 'Tuyến tiêu hoá', 'Digestive glands', PURPLE, 18);
    s += '<rect x="50" y="206" width="300" height="52" rx="18" fill="#ffe4e6" stroke="' + PINK + '" stroke-width="4"/>' +
      T(200, 230, 'TIÊU HOÁ', 'DIGESTION', { size: 22, weight: 800, fill: '#881337' });
    s += box(8, 270, 188, 162, ORANGE) + lump(44, 304, 13) + arrow(64, 304, 86, 304, MUTED, 3) + crumbs(118, 304) +
      D.starch(32, 352, 4, 16, 7) + arrow(90, 352, 108, 352, MUTED, 3) + D.glu(122, 352, 7) + D.glu(140, 352, 7) + D.glu(158, 352, 7) + D.glu(176, 352, 7) +
      lab(102, 398, 'cơ học, hoá học', 'mechanical, chemical', ORANGE, 18);
    s += box(204, 270, 188, 162, TEAL) + '<rect x="224" y="378" width="148" height="12" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2"/>' +
      D.villus(270, 380, 84, 34, true) + D.villus(326, 380, 84, 34, true) +
      lab(298, 410, 'ruột non hấp thụ', 'small intestine absorbs', TEAL, 18);
    s += box(8, 442, 384, 150, GREEN) + icon('rice', 52, 496, 0.8) + icon('fish', 116, 496, 0.8) + icon('greens', 180, 494, 0.8) + icon('banana', 244, 496, 0.8) +
      icon('hands', 322, 494, 0.85) + lab(200, 560, 'ăn đủ chất, ăn sạch', 'eat every group, eat clean', GREEN, 18);
    return s + '</svg>';
  })();

  /* ---------------- apply: Minh's tray & bridge to circulation ---------------- */
  var picMinh = pic(
    '<rect x="14" y="20" width="372" height="120" rx="20" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    icon('rice', 66, 80, 0.95) + icon('meat', 155, 80, 0.95) + icon('friedegg', 244, 80, 1) + icon('soda', 333, 82, 0.95) +
    lab(66, 166, 'cơm', 'rice', INK) + lab(155, 166, 'thịt rang', 'fried pork', INK) + lab(244, 166, 'trứng rán', 'fried egg', INK) + lab(333, 166, 'nước ngọt', 'fizzy drink', INK), 196);

  var picDigestCircCell = pic(
    box(10, 22, 114, 134, PINK, '#fff1f2') +
    D.villus(67, 112, 56, 36, false) + D.glu(48, 46, 7) + D.aa(86, 46, 1, 7) +
    lab(67, 138, 'Ruột non', 'Small gut', PINK, 18) +
    arrow(128, 86, 152, 86, RED, 5) +
    box(156, 22, 108, 134, RED, '#fef2f2') +
    '<rect x="168" y="64" width="84" height="26" rx="13" fill="#fecaca" stroke="' + RED + '" stroke-width="2.5"/>' +
    D.glu(194, 77, 6) + D.aa(224, 77, 1, 6) +
    lab(210, 138, 'Máu', 'Blood', RED, 18) +
    arrow(268, 86, 292, 86, RED, 5) +
    box(296, 22, 94, 134, ORANGE, '#fffbeb') +
    '<circle cx="343" cy="76" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/><circle cx="343" cy="76" r="7" fill="#ca8a04"/>' +
    lab(343, 138, 'Tế bào', 'Cells', ORANGE, 18) +
    lab(200, 196, 'Tiêu hoá → Tuần hoàn → Tế bào', 'Digestion → Circulation → Cells', INK, 18), 220);

  /* ---- open-source idea batch 2 (OpenSciEd 7.3 Metabolic Reactions, idea only; drawings and wording our own) ---- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  /* Mục 1: saliva enzyme cuts a long starch chain (6 units, not sweet) into 3 short sugar pieces of 2 (sweet) */
  var picSweetRice = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
    D.starch(32, 92, 6, 26, 9) + lab(98, 140, 'Tinh bột (chuỗi dài)', 'Starch (long chain)', BLUE, 18) +
    arrow(176, 92, 228, 92, ORANGE, 5) +
    D.starch(242, 92, 2, 20, 9) + D.starch(290, 92, 2, 20, 9) + D.starch(338, 92, 2, 20, 9) +
    lab(300, 140, 'Đường (vị ngọt)', 'Sugar (sweet)', ORANGE, 18) +
    '<path d="M116,182 Q104,198 108,204 Q116,214 124,204 Q128,198 116,182 Z" fill="#7dd3fc" stroke="' + BLUE + '" stroke-width="2"/>' +
    lab(206, 200, 'Enzyme nước bọt', 'Saliva enzyme', TEAL, 18), 236);

  /* Mục 2: folded wall with villi (6 arrows in) vs smooth wall (2 arrows in), same 6 nutrient units above each */
  var picSmoothGut = (function () {
    var s = T(386, 24, 'Minh hoạ', 'Diagram', DIAG) + box(14, 52, 178, 136, GREEN) + box(208, 52, 178, 136, RED), i;
    [0, 1].forEach(function (k) {
      var x0 = k ? 208 : 14;
      for (i = 0; i < 6; i++) s += D.glu(x0 + 26 + i * 25, 72, 7);
      s += '<rect x="' + (x0 + 10) + '" y="140" width="158" height="14" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>';
      s += '<path d="M' + (x0 + 10) + ',170 L' + (x0 + 168) + ',170" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    });
    for (i = 0; i < 6; i++) s += D.villus(40 + i * 25, 142, 42, 16, false);
    for (i = 0; i < 6; i++) s += arrow(40 + i * 25, 84, 40 + i * 25, 96, ORANGE, 3);
    [264, 330].forEach(function (x) { s += arrow(x, 84, x, 134, ORANGE, 3); });
    s += lab(103, 214, 'Có lông ruột:', 'With villi:', GREEN, 18) + lab(103, 254, 'thấm nhiều', 'high uptake', GREEN, 18) +
      lab(297, 214, 'Trơn phẳng:', 'Smooth wall:', RED, 18) + lab(297, 254, 'thấm ít', 'low uptake', RED, 18);
    return pic(s, 284);
  })();

  KL.registerLesson({
    id: 'b8-digestion',
    version: 7,
    minutes: 35,
    summary: { vi: 'Nhai cơm thật lâu, con thấy miệng ngọt dần. Vậy bữa cơm đi qua những đâu, biến thành gì, và vào máu ở chỗ nào?', en: 'Chew rice for a long time and it starts to taste sweet. So where does a meal go, what does it become, and where does it enter the blood?' },

    terms: [
      { vi: 'dinh dưỡng', en: 'nutrition', note: { vi: 'thu nhận, biến đổi và sử dụng chất dinh dưỡng để sống', en: 'taking in, changing and using nutrients to stay alive' } },
      { vi: 'chất dinh dưỡng', en: 'nutrient' },
      { vi: 'ống tiêu hoá', en: 'digestive tract', note: { vi: 'đường ống từ miệng tới hậu môn', en: 'the tube from the mouth to the anus' } },
      { vi: 'tuyến tiêu hoá', en: 'digestive gland' },
      { vi: 'tiêu hoá cơ học', en: 'mechanical digestion' },
      { vi: 'tiêu hoá hoá học', en: 'chemical digestion' },
      { vi: 'enzyme', en: 'enzyme', note: { vi: 'chất trong dịch tiêu hoá giúp cắt chất lớn thành chất nhỏ', en: 'a substance in digestive juices that helps cut big molecules into small ones' } },
      { vi: 'dịch mật', en: 'bile', note: { vi: 'do gan tiết ra, chứa trong túi mật', en: 'made by the liver, stored in the gallbladder' } },
      { vi: 'hấp thụ', en: 'absorption' },
      { vi: 'lông ruột', en: 'villi (one villus)' },
      { vi: 'tháp dinh dưỡng', en: 'food pyramid' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chế độ dinh dưỡng hợp lí và an toàn vệ sinh thực phẩm', en: 'Balanced nutrition and food safety practices' },
        url: 'https://www.youtube.com/watch?v=JpnRZgLK2hk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chất dinh dưỡng và quá trình tiêu hóa ở người', en: 'Nutrients and the human digestive process' },
        url: 'https://www.youtube.com/watch?v=eOwDeQrwLXg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nguyên nhân và cách phòng sâu răng, viêm loét dạ dày', en: 'Causes and prevention of tooth decay and stomach ulcers' },
        url: 'https://www.youtube.com/watch?v=cu0MM6k2GuA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hệ tiêu hoá của người (tiếng Anh)', en: 'The human digestive system explained' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('human digestive system explained for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Trưa nay con ăn cơm, thịt kho và rau luộc. Nhai cơm thật lâu, con thấy miệng ngọt dần. Vài giờ sau, bữa trưa đã thành chất nuôi cơ thể.', en: 'For lunch you eat rice, braised pork and boiled greens. Chew the rice for a long time and it tastes sweeter. A few hours later, the lunch has become food for your body.' },
        figure: { svg: picHook, alt: { vi: 'Khay cơm có cơm, thịt và rau; mũi tên chỉ sang một cơ thể người với dấu hỏi ở bụng.', en: 'A tray with rice, meat and greens; an arrow points to a human body with a question mark on the belly.' } },
        prompt: { vi: 'Phần lớn thức ăn tiêu hoá xong và hấp thụ vào máu ở đâu?', en: 'Where is most food finally digested and absorbed into the blood?' },
        options: [
          { text: { vi: 'Ở dạ dày', en: 'In the stomach' } },
          { text: { vi: 'Ở ruột non', en: 'In the small intestine' } },
          { text: { vi: 'Ở ruột già', en: 'In the large intestine' } },
          { text: { vi: 'Ngay ở miệng', en: 'Right in the mouth' } }
        ],
        answer: 1,
        reveal: { vi: 'Đó là **ruột non**. Ở miệng, enzyme trong nước bọt mới cắt một phần tinh bột nên cơm ngọt dần. Dạ dày bắt đầu cắt protein. Tới ruột non, dịch tuỵ, dịch ruột và dịch mật biến tinh bột, protein, lipid thành chất đơn giản, rồi lông ruột hấp thụ vào máu và bạch huyết.', en: 'It is the **small intestine**. In the mouth, an enzyme in saliva cuts only part of the starch, which is why rice turns sweet. The stomach starts on proteins. In the small intestine, pancreatic juice, intestinal juice and bile turn starch, protein and lipid into simple substances, and the villi absorb them.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Máy thí nghiệm có hai trò. Ở trò **Hành trình miếng ăn**, con chọn một món rồi bấm “Đi tiếp” để đưa thức ăn qua từng cơ quan; hình dưới cho thấy chất dinh dưỡng nhỏ dần. Ở trò **Khay ăn cân đối**, con xếp một bữa trưa đủ chất.', en: 'The lab has two games. In **Journey of a bite**, pick a food and press “Next stop” to move it through each organ; the lower picture shows the nutrient being cut smaller. In **A balanced tray**, build a healthy lunch.' },
        widget: 'b8-digestion/food-journey',
        tasks: [
          { id: 'rice', auto: true, text: { vi: 'Đưa **cơm** tới ruột non. Tinh bột bắt đầu biến đổi ở đâu và cắt nhỏ hết ở đâu?', en: 'Take the **rice** to the small intestine. Where does starch start to change, and where is it cut up completely?' } },
          { id: 'meat', auto: true, text: { vi: 'Đưa **thịt nạc** tới dạ dày. Ở miệng, protein đã bị cắt chưa?', en: 'Take the **lean meat** to the stomach. Was the protein cut in the mouth?' } },
          { id: 'oil', auto: true, text: { vi: 'Đưa **dầu ăn** tới ruột non. Dịch nào chia giọt dầu to thành giọt nhỏ?', en: 'Take the **cooking oil** to the small intestine. Which juice breaks the big oil drop into small droplets?' } },
          { id: 'tray', auto: true, text: { vi: 'Ở trò **Khay ăn cân đối**, con xếp một khay được khen là cân đối.', en: 'In **A balanced tray**, build a tray that is called balanced.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong máy thí nghiệm, món nào cũng đi chung một đường ống nhưng biến đổi ở những chỗ khác nhau. Ta xem bộ máy tiêu hoá trước, rồi theo một bữa ăn đi qua từng chặng.', en: 'In the lab, every food went down the same tube but changed in different places. First look at the digestive system, then follow a meal stop by stop.' } },
          { type: 'chain', title: { vi: 'Bộ máy tiêu hoá', en: 'The digestive system' }, items: [
            { svg: picNutrients, alt: { vi: 'Bảy hình: bát cơm (carbohydrate), miếng thịt (protein), chai dầu (lipid), quả cam (vitamin), lọ muối (chất khoáng), giọt nước (nước), bó rau (chất xơ).', en: 'Seven pictures: a bowl of rice (carbohydrate), meat (protein), a bottle of oil (lipid), an orange (vitamin), a salt shaker (minerals), a drop (water), greens (fibre).' },
              text: { vi: 'Thức ăn chứa các chất dinh dưỡng: carbohydrate, protein, lipid, vitamin, chất khoáng. Cơ thể còn cần nước và chất xơ.', en: 'Food contains nutrients: carbohydrates, proteins, lipids, vitamins and minerals. The body also needs water and fibre.' } },
            { svg: picTract, alt: { vi: 'Cơ thể nhìn từ phía trước, vẽ ống tiêu hoá có nhãn: miệng, hầu, thực quản, dạ dày, ruột non cuộn ở giữa bụng, ruột già bao quanh, hậu môn.', en: 'A body seen from the front, with the digestive tract labelled: mouth, pharynx, oesophagus, stomach, the small intestine coiled in the middle, the large intestine around it, anus.' },
              text: { vi: '**Ống tiêu hoá** là một đường ống liền: miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn.', en: 'The **digestive tract** is one continuous tube: mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus.' } },
            { svg: picGlands, alt: { vi: 'Cùng cơ thể, ống tiêu hoá vẽ mờ. Nổi rõ: tuyến nước bọt cạnh miệng, gan và túi mật, tuỵ dưới dạ dày; chấm tím là tuyến vị trong thành dạ dày và tuyến ruột trong thành ruột non.', en: 'The same body with the tract drawn faint. Standing out: salivary glands by the mouth, the liver and gallbladder, the pancreas under the stomach; purple dots are gastric glands in the stomach wall and intestinal glands in the small intestine wall.' },
              text: { vi: '**Tuyến tiêu hoá** tiết dịch tiêu hoá. Gan tạo mật, túi mật chứa mật. Tuyến nước bọt, gan và tuỵ nằm ngoài ống.', en: '**Digestive glands** make digestive juices. The liver makes bile, and the gallbladder stores it. Salivary glands, the liver and pancreas lie outside the digestive tract.' } },
            { svg: picSides, alt: { vi: 'Phóng to vùng bụng trên nhìn từ phía trước: gan to ở bên trái hình, tức bên phải cơ thể; dạ dày ở bên phải hình, tức bên trái cơ thể.', en: 'Close-up of the upper belly seen from the front: the big liver is on the left of the picture, the body\'s right side; the stomach is on the right of the picture, the body\'s left side.' },
              text: { vi: 'Hình vẽ nhìn từ phía trước, nên bên phải cơ thể nằm bên trái hình. Gan ở bên phải, dạ dày lệch trái.', en: 'The picture is seen from the front, so the body\'s right is on the picture\'s left. The liver is on the right, the stomach to the left.' } },
            { svg: picMechChem, alt: { vi: 'Bên trái, răng nghiền miếng cơm thành nhiều mẩu nhỏ nhưng vẫn là cơm. Bên phải, chiếc kéo enzyme cắt chuỗi 6 hạt glucose thành 6 hạt rời.', en: 'Left: a lump of rice ground by teeth into small crumbs, still rice. Right: a chain of 6 glucose units cut by enzyme scissors into 6 single units.' },
              text: { vi: '**Tiêu hoá cơ học** làm thức ăn nhỏ ra. **Tiêu hoá hoá học** dùng enzyme biến chất lớn thành chất mới, đơn giản hơn.', en: '**Mechanical digestion** makes food smaller. **Chemical digestion** uses enzymes to turn big molecules into new, simpler ones.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Gan nằm trong ống tiêu hoá."** Thức ăn không hề đi qua gan. Gan nằm ngoài ống, tiết dịch mật rồi đưa vào ruột non qua ống dẫn mật.', en: '**"The liver is part of the digestive tract."** Food never passes through the liver. The liver sits outside the tube, makes bile and sends it into the small intestine through the bile duct.' } },
          { type: 'check', question: { id: 'c-liver', type: 'mcq', kind: 'explain',
            prompt: { vi: 'An kể các phần của ống tiêu hoá: miệng, thực quản, dạ dày, gan, ruột non. An xếp nhầm cơ quan nào vào ống?', en: 'An lists parts of the digestive tract: mouth, oesophagus, stomach, liver, small intestine. Which one does not belong in the tube?' },
            options: [
              { text: { vi: 'Gan, vì gan là tuyến nằm ngoài ống', en: 'The liver: it is a gland outside the tube' }, correct: true, feedback: { vi: 'Thức ăn không đi qua gan. Gan chỉ gửi dịch mật vào ruột non qua ống dẫn mật.', en: 'Food never goes through the liver. It only sends bile into the small intestine through a duct.' } },
              { text: { vi: 'Thực quản, vì thực quản chỉ là chỗ để nuốt', en: 'The oesophagus: it is only for swallowing' }, feedback: { vi: 'Thực quản không tiêu hoá hoá học, nhưng thức ăn vẫn đi qua nên thực quản là một đoạn của ống.', en: 'The oesophagus does no chemical digestion, but food passes through it, so it is part of the tube.' } },
              { text: { vi: 'Dạ dày, vì dạ dày là tuyến tiết dịch vị', en: 'The stomach: it is a gland making gastric juice' }, feedback: { vi: 'Tuyến vị nằm trong thành dạ dày, còn dạ dày là đoạn ống đón thức ăn đi qua và nhào trộn.', en: 'The gastric glands are in the stomach wall, but the stomach itself is a part of the tube that food goes through.' } }
            ],
            explain: { vi: 'Ống tiêu hoá là đường thức ăn đi qua. Tuyến tiêu hoá chỉ tiết dịch, có tuyến nằm ngoài ống (tuyến nước bọt, gan, tuỵ), có tuyến nằm trong thành ống (tuyến vị, tuyến ruột).', en: 'The tract is the path food travels. Glands only make juices: some are outside the tube (salivary glands, liver, pancreas), some in its wall (gastric and intestinal glands).' } } },
          { type: 'chain', title: { vi: 'Theo một bữa ăn đi qua ống tiêu hoá', en: 'Follow a meal through the tract' }, items: [
            { svg: picMouth, alt: { vi: 'Miệng sáng lên trên hình cơ thể. Răng nghiền miếng cơm thành mẩu nhỏ. Chuỗi 6 hạt tinh bột thành chuỗi 4 hạt và một cặp 2 hạt.', en: 'The mouth lights up on the body. Teeth grind a lump of rice into crumbs. A chain of 6 starch units becomes a chain of 4 and a pair of 2.' },
              text: { vi: '**Miệng**: răng nghiền, lưỡi đảo trộn (cơ học). Enzyme trong nước bọt biến một phần tinh bột thành đường, nên nhai lâu thấy ngọt.', en: '**Mouth**: teeth grind, the tongue mixes (mechanical). An enzyme in saliva turns some starch into sugar, so long chewing tastes sweet.' } },
            { svg: picGullet, alt: { vi: 'Thực quản sáng lên. Đoạn ống thực quản thắt lại phía trên viên thức ăn, đẩy viên thức ăn xuống dưới.', en: 'The oesophagus lights up. The tube squeezes above the ball of food and pushes it down.' },
              text: { vi: '**Hầu, thực quản**: con nuốt, cơ thực quản co bóp từng đợt đẩy thức ăn xuống dạ dày. Ở đây không có enzyme.', en: '**Pharynx, oesophagus**: you swallow, and the oesophagus squeezes in waves to push food down to the stomach. No enzymes here.' } },
            { svg: picStomach, alt: { vi: 'Dạ dày sáng lên, co bóp cùng dịch vị, cắt chuỗi 6 hạt protein thành hai chuỗi 3 hạt.', en: 'The stomach lights up. It churns with gastric juice. A chain of 6 protein units is cut into two chains of 3.' },
              text: { vi: '**Dạ dày** co bóp, nhào trộn thức ăn với dịch vị. Enzyme của dịch vị cắt một phần protein thành chuỗi ngắn hơn.', en: 'The **stomach** churns food with gastric juice. An enzyme in it cuts part of the protein into shorter chains.' } },
            { svg: picSmall, alt: { vi: 'Ruột non sáng lên. Tinh bột thành 6 hạt glucose, protein thành 6 amino acid, lipid tách thành glycerol và 3 acid béo, nhờ dịch tuỵ, dịch ruột và dịch mật.', en: 'The small intestine lights up. Starch becomes 6 glucose units, protein 6 amino acids, lipid splits into glycerol and 3 fatty acids, thanks to pancreatic juice, intestinal juice and bile.' },
              text: { vi: '**Ruột non** nhận dịch tuỵ, dịch ruột và dịch mật, biến đổi tinh bột, protein, lipid thành chất đơn giản.', en: 'The **small intestine** gets pancreatic juice, intestinal juice and bile. Starch, protein and lipid all become simple substances.' } },
            { svg: picLarge, alt: { vi: 'Ruột già sáng lên, hút lại giọt nước từ trong ruột, còn chất xơ và chất bã đi tiếp thành phân.', en: 'The large intestine lights up. Water drops are taken out of the gut; fibre and waste move on as faeces.' },
              text: { vi: '**Ruột già** hấp thụ thêm nước. Chất xơ và phần không tiêu hoá được tạo thành phân, thải ra qua hậu môn.', en: 'The **large intestine** takes back more water. Fibre and what could not be digested form faeces, which leave through the anus.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Thức ăn được tiêu hoá chủ yếu ở dạ dày."** Dạ dày mới cắt một phần protein. Ruột non mới là nơi tiêu hoá xong tinh bột, protein, lipid và hấp thụ chủ yếu các chất.', en: '**"Food is digested mainly in the stomach."** The stomach only cuts part of the protein. Starch, protein and lipid are finished in the small intestine, and most absorption happens there too.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Chiếc kéo và chuỗi hạt chỉ là **mô hình**. Enzyme không phải kéo thật, mà là chất giúp việc cắt nhỏ xảy ra nhanh ở nhiệt độ cơ thể. Mỗi enzyme thường chỉ tác dụng lên một loại chất.', en: 'The scissors and bead chains are only a **model**. An enzyme is not real scissors but a substance that makes the cutting happen fast at body temperature. Each enzyme usually works on one kind of substance only.' } },
          { type: 'check', question: { id: 'c-revise-starch', type: 'mcq', kind: 'explain',
            figure: { svg: picSweetRice, alt: { vi: 'Hình minh hoạ enzyme trong nước bọt cắt chuỗi dài tinh bột (không ngọt) thành các đoạn đường ngắn có vị ngọt.', en: 'Diagram showing saliva enzymes cutting long unsweet starch chains into shorter sweet sugar pieces.' },
              caption: { vi: 'Enzyme nước bọt cắt chuỗi tinh bột dài thành đoạn đường ngắn có vị ngọt.', en: 'Saliva enzyme cuts the long starch chain into short, sweet sugar pieces.' } },
            prompt: { vi: 'Hà đoán "miệng chỉ nghiền nát cơm chứ không đổi chất". Thực tế nhai cơm trắng thật lâu thấy vị ngọt (có đường). Bằng chứng này buộc Hà sửa mô hình thế nào?', en: 'Ha guesses "the mouth only grinds rice without changing it". Yet chewing plain rice for a while tastes sweet (sugar appears). How must Ha revise the model?' },
            options: [
              { text: { vi: 'Ngoài nghiền cơ học, enzyme nước bọt còn biến đổi tinh bột thành đường', en: 'Besides grinding, saliva enzymes chemically change starch into sugar' }, correct: true,
                feedback: { vi: 'Cơm trắng ban đầu không ngọt. Vị ngọt xuất hiện chứng tỏ chất mới (đường) đã tạo ra nhờ enzyme trong nước bọt cắt tinh bột.', en: 'Plain rice starts unsweet. Sweetness shows a new substance (sugar) formed as saliva enzymes broke down starch.' } },
              { text: { vi: 'Trong hạt cơm vốn có sẵn đường, chỉ cần nhai nhỏ là đường chảy ra', en: 'Sugar was already inside rice grains; chewing just squeezes it out' },
                feedback: { vi: 'Nếu cơm đã sẵn đường thì vừa nhai vài giây đã thấy ngọt. Phải nhai lâu để nước bọt trộn đều và enzyme kịp cắt tinh bột.', en: 'If sugar were already free, rice would taste sweet immediately. Chewing longer gives saliva enzymes time to break down starch.' } },
              { text: { vi: 'Cơm không hề đổi chất, chỉ do lưỡi tự tạo ra vị ngọt khi mỏi', en: 'Rice does not change; a tired tongue simply imagines a sweet taste' },
                feedback: { vi: 'Vị ngọt đến từ phân tử đường thật sự được tạo ra khi enzyme trong nước bọt phân giải một phần tinh bột chín.', en: 'The sweetness comes from real sugar molecules formed when saliva enzymes break down part of cooked starch.' } }
            ],
            explain: { vi: 'Hiện tượng nhai cơm lâu thấy ngọt chứng minh ở miệng có cả tiêu hoá cơ học (răng nghiền) lẫn tiêu hoá hoá học (enzyme nước bọt cắt tinh bột thành đường).', en: 'Sweet-tasting chewed rice proves the mouth performs both mechanical grinding and chemical breakdown of starch into sugar by saliva enzymes.' } } },
          { type: 'check', question: { id: 'c-oil', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lipid trong món rau xào bắt đầu bị biến đổi hoá học ở đâu?', en: 'Where does the lipid in stir-fried greens start to change chemically?' },
            options: [
              { text: { vi: 'Ở ruột non, nhờ dịch mật và dịch tuỵ', en: 'In the small intestine, thanks to bile and pancreatic juice' }, correct: true, feedback: { vi: 'Dịch mật chia giọt dầu to thành giọt nhỏ, rồi enzyme của dịch tuỵ và dịch ruột cắt lipid thành glycerol và acid béo.', en: 'Bile breaks big oil drops into small droplets, then enzymes in pancreatic and intestinal juice cut the lipid into glycerol and fatty acids.' } },
              { text: { vi: 'Ở miệng, nhờ enzyme trong nước bọt', en: 'In the mouth, thanks to the enzyme in saliva' }, feedback: { vi: 'Enzyme trong nước bọt tác dụng lên tinh bột, không cắt lipid. Ở trò chơi, dầu ăn qua miệng vẫn còn nguyên.', en: 'The enzyme in saliva works on starch, not lipid. In the lab, the oil left the mouth unchanged.' } },
              { text: { vi: 'Ở dạ dày, nhờ dịch vị nhào trộn', en: 'In the stomach, thanks to gastric juice' }, feedback: { vi: 'Dịch vị bắt đầu cắt protein. Qua dạ dày, giọt dầu trong trò chơi vẫn chưa đổi.', en: 'Gastric juice starts on protein. After the stomach, the oil drop in the lab had still not changed.' } }
            ],
            explain: { vi: 'Mỗi chất bắt đầu biến đổi ở một chỗ, tinh bột ở miệng, protein ở dạ dày, lipid ở ruột non. Cả ba đều tiêu hoá xong ở ruột non.', en: 'Each nutrient starts in its own place: starch in the mouth, protein in the stomach, lipid in the small intestine. All three are finished in the small intestine.' } } },
          { type: 'chain', title: { vi: 'Vì sao ruột non hấp thụ giỏi?', en: 'Why is the small intestine so good at absorbing?' }, items: [
            { svg: picFolds, alt: { vi: 'Bên trái là ruột non cuộn nhiều vòng. Bên phải là lát cắt ngang ruột non phóng to, mặt trong có nhiều nếp gấp phủ đầy lông ruột li ti.', en: 'Left: the small intestine in many coils. Right: an enlarged cross-section, the inner surface has many folds covered in tiny villi.' },
              text: { vi: 'Ruột non rất dài, cuộn gọn trong bụng. Mặt trong có rất nhiều nếp gấp, trên nếp gấp lại có vô số lông ruột.', en: 'The small intestine is very long and coiled up in the belly. Its inner surface has many folds, and the folds are covered in countless villi.' } },
            { svg: picVillus, alt: { vi: 'Một lông ruột phóng to, bên trong có mao mạch máu (đỏ và xanh) và mạch bạch huyết ở giữa. Glucose, amino acid và glycerol, acid béo đi vào lông ruột.', en: 'One villus enlarged, with a blood capillary (red and blue) and a lymph vessel in the middle. Glucose, amino acids, glycerol and fatty acids go into the villus.' },
              text: { vi: 'Trong lông ruột có mao mạch máu và mạch bạch huyết. Glucose, amino acid vào máu; glycerol, acid béo chủ yếu vào bạch huyết.', en: 'Inside a villus are blood capillaries and a lymph vessel. Glucose and amino acids go into the blood; glycerol and fatty acids mostly into the lymph.' } },
            { svg: picSurface, alt: { vi: 'Ở trên là mặt phẳng nên chỉ có 5 hạt chạm vào. Ở dưới cùng bề rộng nhưng có 8 lông ruột nên tới 15 hạt chạm vào.', en: 'Top: a flat surface, only 5 units touch it. Bottom: the same width with 8 villi, 15 units touch it.' },
              text: { vi: 'So với mặt phẳng, nếp gấp và lông ruột làm mặt hấp thụ rộng hơn rất nhiều, nên nhiều chất thấm vào cùng lúc.', en: 'Compared with a flat surface, folds and villi make the absorbing surface far bigger, so much more can pass in at once.' } }
          ] },
          { type: 'chain', title: { vi: 'Ăn thế nào cho đủ và sạch?', en: 'How to eat enough and eat clean' }, items: [
            { svg: picTower, alt: { vi: 'Tháp dinh dưỡng 5 tầng. Đáy rộng nhất: tinh bột (cơm, bánh mì). Rồi rau, quả; chất đạm (cá, trứng); dầu mỡ ăn ít; đỉnh nhỏ nhất: đường, muối hạn chế.', en: 'A food pyramid with 5 levels. Widest base: starchy food (rice, bread). Then vegetables and fruit; protein food (fish, eggs); a little fat; the smallest top: limit sugar and salt.' },
              text: { vi: '**Tháp dinh dưỡng**: tinh bột ăn nhiều nhất, rồi rau quả, chất đạm; dầu mỡ ăn ít; đường, muối nên hạn chế.', en: 'The **food pyramid**: most starchy food, then vegetables and fruit, then protein food; a little fat; limit sugar and salt.' } },
            { svg: picTrays, alt: { vi: 'Khay trái gồm cơm, cá, rau, chuối và có dấu tích. Khay phải gồm thịt, trứng, cá, đậu phụ, toàn chất đạm và có dấu gạch chéo.', en: 'Left tray: rice, fish, greens, a banana, with a tick. Right tray: meat, egg, fish, tofu, all protein, with a cross.' },
              text: { vi: 'Khay bên trái đủ tinh bột, chất đạm, rau quả. Khay bên phải chỉ toàn chất đạm, thiếu nhiều chất khác.', en: 'The left tray has starchy food, protein and vegetables or fruit. The right tray is only protein and misses the rest.' } },
            { svg: picClean, alt: { vi: 'Bốn hình: rửa tay dưới vòi nước, nồi nấu sôi, chiếc răng (nhai kĩ), đồng hồ (ăn đúng giờ).', en: 'Four pictures: hands washed under a tap, a pot boiling, a tooth (chew well), a clock (eat at regular times).' },
              text: { vi: 'Bảo vệ hệ tiêu hoá: rửa tay trước khi ăn, ăn chín uống sôi, nhai kĩ, ăn đúng giờ.', en: 'Look after your digestive system: wash your hands before eating, eat cooked food and boiled water, chew well, eat at regular times.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Chỉ cần ăn thật nhiều đạm là khoẻ."** Mỗi nhóm chất làm một việc riêng, tinh bột cho năng lượng, đạm giúp lớn lên, rau quả cho vitamin, chất khoáng, chất xơ. Thiếu nhóm nào cũng không tốt.', en: '**"Lots of protein is all you need."** Each group has its own job: starchy food for energy, protein to grow, vegetables and fruit for vitamins, minerals and fibre. Missing any group is bad for you.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Thức ăn ôi thiu, để qua đêm không đậy, rau sống chưa rửa sạch có thể gây ngộ độc. Nếu đau bụng dữ dội hay nôn nhiều, con báo ngay cho bố mẹ hoặc thầy cô.', en: 'Spoiled food, food left uncovered overnight and badly washed raw vegetables can cause food poisoning. If you get a bad stomach ache or keep vomiting, tell a parent or teacher at once.' } },
          { type: 'check', question: { id: 'c-tray', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Bữa trưa của Lan có cơm, cá kho, canh rau và một quả chuối. Khay của Lan đã cân đối chưa?', en: 'Lan\'s lunch is rice, braised fish, vegetable soup and a banana. Is her tray balanced?' },
            options: [
              { text: { vi: 'Rồi, có tinh bột, chất đạm và rau quả', en: 'Yes: starchy food, protein and vegetables or fruit' }, correct: true, feedback: { vi: 'Cơm cho tinh bột, cá cho chất đạm, rau và chuối cho vitamin, chất khoáng, chất xơ. Món kho, món canh cũng có chút dầu mỡ, muối.', en: 'Rice gives starch, fish gives protein, greens and banana give vitamins, minerals and fibre. The cooked dishes also have a little fat and salt.' } },
              { text: { vi: 'Chưa, vì bữa nào cũng phải có thịt', en: 'No, because every meal must have meat' }, feedback: { vi: 'Cá, trứng, đậu phụ cũng là chất đạm như thịt. Không nhất thiết phải là thịt.', en: 'Fish, eggs and tofu are protein food just like meat. It does not have to be meat.' } },
              { text: { vi: 'Chưa, vì thiếu nước ngọt để có năng lượng', en: 'No, it needs a fizzy drink for energy' }, feedback: { vi: 'Cơm đã cho nhiều năng lượng. Nước ngọt nhiều đường nên hạn chế, uống nước lọc thì tốt hơn.', en: 'The rice already gives plenty of energy. Fizzy drinks are full of sugar and should be limited; water is better.' } }
            ],
            explain: { vi: 'Bữa ăn cân đối cần đủ nhóm: tinh bột, chất đạm, rau quả, một ít dầu mỡ. Mỗi nhóm có thể chọn nhiều món khác nhau.', en: 'A balanced meal has every group: starchy food, protein food, vegetables or fruit, and a little fat. Each group can come from many different dishes.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là tiêu hoá. Trên trái: ống tiêu hoá 7 phần. Trên phải: tuyến tiêu hoá. Giữa trái: tiêu hoá cơ học (cắt nhỏ) và hoá học (chuỗi tinh bột thành glucose). Giữa phải: lông ruột ở ruột non hấp thụ. Dưới: bữa ăn đủ chất và rửa tay.', en: 'Map: digestion in the centre. Top left: the 7-part digestive tract. Top right: the digestive glands. Middle left: mechanical digestion (smaller bits) and chemical digestion (a starch chain into glucose). Middle right: villi of the small intestine absorbing. Bottom: a meal with every group, and hand washing.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picTract, alt: { vi: 'Ống tiêu hoá có nhãn từ miệng tới hậu môn.', en: 'The digestive tract labelled from the mouth to the anus.' },
            text: { vi: 'Ống tiêu hoá đi từ miệng tới hậu môn; gan, tuỵ nằm ngoài ống.', en: 'The tract runs from the mouth to the anus; the liver and pancreas are outside it.' } },
          { svg: picGlands, alt: { vi: 'Các tuyến tiêu hoá: tuyến nước bọt, gan, tuỵ, tuyến vị, tuyến ruột.', en: 'The digestive glands: salivary glands, liver, pancreas, gastric and intestinal glands.' },
            text: { vi: 'Tuyến nước bọt, tuyến vị, gan, tuỵ, tuyến ruột tiết dịch tiêu hoá.', en: 'Salivary glands, gastric glands, liver, pancreas and intestinal glands make digestive juices.' } },
          { svg: picMechChem, alt: { vi: 'Cơ học: cắt nhỏ. Hoá học: enzyme cắt chuỗi tinh bột thành glucose.', en: 'Mechanical: smaller bits. Chemical: enzymes cut a starch chain into glucose.' },
            text: { vi: 'Cơ học làm thức ăn nhỏ ra; hoá học dùng enzyme tạo chất mới.', en: 'Mechanical digestion makes food smaller; chemical digestion uses enzymes to make new substances.' } },
          { svg: picVillus, alt: { vi: 'Một lông ruột với mao mạch máu và mạch bạch huyết.', en: 'A villus with a blood capillary and a lymph vessel.' },
            text: { vi: 'Ruột non tiêu hoá và hấp thụ chủ yếu, nhờ rất nhiều lông ruột.', en: 'The small intestine does most digestion and absorption, thanks to its many villi.' } },
          { svg: picTrays, alt: { vi: 'Khay đủ nhóm chất và khay chỉ toàn đạm.', en: 'A tray with every group and a protein-only tray.' },
            text: { vi: 'Ăn đủ các nhóm chất, ăn chín uống sôi, rửa tay trước khi ăn.', en: 'Eat every food group, eat cooked food and boiled water, wash hands before eating.' } }
        ],
        links: [
          { lesson: 'c8-reactions', note: { vi: 'Tiêu hoá hoá học là một biến đổi hoá học vì enzyme cắt tinh bột thành glucose, tạo ra chất mới.', en: 'Chemical digestion is a chemical change: enzymes cut starch into glucose, making a new substance.' } },
          { lesson: 'b8-circulation', note: { vi: 'Lông ruột hấp thụ glucose và amino acid vào mao mạch máu, rồi hệ tuần hoàn chở chất dinh dưỡng tới từng tế bào.', en: 'Villi absorb glucose and amino acids into blood capillaries, and circulation carries them to every cell.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-route', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp các cơ quan theo đúng thứ tự miếng thịt đi qua, bắt đầu từ miệng.', en: 'Put the organs in the order a piece of meat passes through them, starting with the mouth.' },
            items: [
              { text: { vi: 'Miệng', en: 'Mouth' } },
              { text: { vi: 'Thực quản', en: 'Oesophagus' } },
              { text: { vi: 'Dạ dày', en: 'Stomach' } },
              { text: { vi: 'Ruột non', en: 'Small intestine' } },
              { text: { vi: 'Ruột già', en: 'Large intestine' } },
              { text: { vi: 'Hậu môn', en: 'Anus' } }
            ],
            wrongFeedback: { vi: 'Con nhớ lại các ô trên hàng chặng ở trò Hành trình miếng ăn. Ruột non nằm ngay sau dạ dày, còn ruột già nối với hậu môn.', en: 'Think of the row of stops in Journey of a bite. The small intestine comes right after the stomach; the large intestine leads to the anus.' },
            explain: { vi: 'Miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn. Thức ăn đi một chiều qua ống này.', en: 'Mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus. Food moves one way along this tube.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi bộ phận vào đúng nhóm.', en: 'Put each part in the right group.' },
            buckets: [ { id: 'tract', label: { vi: 'Ống tiêu hoá (thức ăn đi qua)', en: 'Digestive tract (food passes through)' } }, { id: 'gland', label: { vi: 'Tuyến tiêu hoá ngoài ống', en: 'Digestive gland outside the tube' } } ],
            items: [
              { text: { vi: 'Dạ dày', en: 'Stomach' }, bucket: 'tract', feedback: { vi: 'Thức ăn ở lại dạ dày vài giờ để dạ dày nhào trộn.', en: 'Food stays in the stomach for a few hours to be churned.' } },
              { text: { vi: 'Gan', en: 'Liver' }, bucket: 'gland', feedback: { vi: 'Gan tiết dịch mật đưa vào ruột non. Thức ăn không đi qua gan.', en: 'The liver makes bile for the small intestine. Food never goes through it.' } },
              { text: { vi: 'Thực quản', en: 'Oesophagus' }, bucket: 'tract', feedback: { vi: 'Thực quản là đoạn ống nối hầu với dạ dày.', en: 'The oesophagus is the tube from the pharynx to the stomach.' } },
              { text: { vi: 'Tuỵ', en: 'Pancreas' }, bucket: 'gland', feedback: { vi: 'Tuỵ nằm dưới dạ dày, đổ dịch tuỵ vào ruột non qua ống dẫn.', en: 'The pancreas lies under the stomach and sends its juice into the small intestine through a duct.' } },
              { text: { vi: 'Ruột già', en: 'Large intestine' }, bucket: 'tract', feedback: { vi: 'Chất bã đi qua ruột già để thành phân.', en: 'Waste passes through the large intestine to become faeces.' } },
              { text: { vi: 'Tuyến nước bọt', en: 'Salivary glands' }, bucket: 'gland', feedback: { vi: 'Tuyến nước bọt nằm quanh miệng, tiết nước bọt vào khoang miệng.', en: 'Salivary glands sit around the mouth and pour saliva into it.' } },
              { text: { vi: 'Ruột non', en: 'Small intestine' }, bucket: 'tract', feedback: { vi: 'Ruột non là đoạn ống dài nhất, nơi tiêu hoá và hấp thụ chủ yếu.', en: 'The small intestine is the longest part of the tube, where most digestion and absorption happen.' } }
            ],
            explain: { vi: 'Con chỉ cần hỏi xem thức ăn có đi qua chỗ đó không. Có là ống tiêu hoá; không, chỉ gửi dịch vào, là tuyến tiêu hoá.', en: 'Ask: does food pass through it? Yes: part of the tract. No, it only sends juice in: a digestive gland.' } },

          { id: 'p-stomach-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: “Dạ dày to nhất và co bóp mạnh nhất, nên phần lớn thức ăn được tiêu hoá và hấp thụ ở dạ dày.” Nam sai ở đâu?', en: 'Nam says: “The stomach is the biggest and churns hardest, so most food is digested and absorbed in the stomach.” Where is he wrong?' },
            options: [
              { text: { vi: 'Phần lớn tiêu hoá xong và hấp thụ ở ruột non', en: 'Most is digested and absorbed in the small intestine' }, correct: true, feedback: { vi: 'Dạ dày mới cắt một phần protein. Ruột non có ba loại dịch và vô số lông ruột nên làm phần lớn công việc.', en: 'The stomach only cuts part of the protein. The small intestine has three juices and countless villi, so it does most of the work.' } },
              { text: { vi: 'Nam đúng, cơ quan to nhất làm việc nhiều nhất', en: 'Nam is right: the biggest organ does the most work' }, feedback: { vi: 'Kích thước không quyết định. Ở trò chơi, tinh bột và lipid qua dạ dày hầu như chưa đổi.', en: 'Size does not decide it. In the lab, starch and lipid passed the stomach almost unchanged.' } },
              { text: { vi: 'Sai, vì thức ăn đã tiêu hoá xong ở miệng', en: 'Wrong, because food is fully digested in the mouth' }, feedback: { vi: 'Ở miệng mới chỉ có một phần tinh bột bị cắt. Protein và lipid chưa đổi gì.', en: 'In the mouth only part of the starch is cut. Protein and lipid have not changed at all.' } },
              { text: { vi: 'Sai, vì dạ dày không co bóp, chỉ chứa thức ăn', en: 'Wrong, because the stomach only stores food, it does not churn' }, feedback: { vi: 'Dạ dày có co bóp nhào trộn thật. Lỗi của Nam nằm ở chỗ nơi tiêu hoá và hấp thụ chính.', en: 'The stomach really does churn. Nam\'s mistake is about where most digestion and absorption happen.' } }
            ],
            explain: { vi: 'Dạ dày chủ yếu nhào trộn và bắt đầu cắt protein. Ruột non mới là nơi tiêu hoá xong và hấp thụ chủ yếu.', en: 'The stomach mainly churns and starts on protein. The small intestine is where digestion is finished and most absorption happens.' } },

          { id: 'p-bile', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu ống dẫn mật bị tắc, dịch mật không xuống được ruột non, chất nào sẽ khó tiêu hoá nhất?', en: 'If the bile duct is blocked and bile cannot reach the small intestine, which nutrient will be hardest to digest?' },
            options: [
              { text: { vi: 'Lipid, vì mật chia lipid thành giọt nhỏ', en: 'Lipid: bile breaks it into small droplets' }, correct: true, feedback: { vi: 'Không có mật, dầu mỡ đọng thành giọt to, enzyme khó tiếp xúc để cắt.', en: 'Without bile, fat stays in big drops and the enzymes can hardly reach it to cut it.' } },
              { text: { vi: 'Tinh bột, vì dịch mật có enzyme cắt tinh bột', en: 'Starch, because bile has an enzyme for starch' }, feedback: { vi: 'Dịch mật không có enzyme. Dịch tuỵ và dịch ruột vẫn cắt được tinh bột.', en: 'Bile has no enzymes. Starch is still cut by pancreatic and intestinal juice.' } },
              { text: { vi: 'Protein, vì dịch mật cắt protein thay dịch vị', en: 'Protein, because bile cuts protein instead of gastric juice' }, feedback: { vi: 'Dịch vị, dịch tuỵ và dịch ruột cắt protein, không cần dịch mật.', en: 'Protein is cut by gastric, pancreatic and intestinal juice; bile is not needed.' } },
              { text: { vi: 'Chất xơ, vì chỉ có dịch mật cắt được chất xơ', en: 'Fibre, because only bile can cut fibre' }, feedback: { vi: 'Cơ thể người không cắt được chất xơ, kể cả khi có mật.', en: 'The human body cannot cut fibre at all, even with bile.' } }
            ],
            explain: { vi: 'Dịch mật không có enzyme nhưng giúp chia lipid thành giọt nhỏ, để enzyme của dịch tuỵ và dịch ruột cắt dễ hơn.', en: 'Bile has no enzymes, but it breaks lipid into small droplets so pancreatic and intestinal enzymes can cut it more easily.' } },

          { id: 'p-smooth', type: 'mcq', kind: 'what-if',
            figure: { svg: picSmoothGut, alt: { vi: 'Hình minh hoạ so sánh thành ruột non có nhiều lông ruột thấm nhiều chất dinh dưỡng với thành ruột trơn phẳng thấm rất ít.', en: 'Diagram comparing a folded villi wall with high nutrient uptake against a smooth wall with very low uptake.' },
              caption: { vi: 'Có lông ruột: nhiều chỗ thấm. Trơn phẳng: ít chỗ thấm.', en: 'With villi: many places to absorb. Smooth wall: few.' } },
            prompt: { vi: 'Giả sử ruột non vẫn dài như cũ, nhưng thành trong trơn phẳng hoàn toàn, không có nếp gấp và lông ruột. Việc hấp thụ chất dinh dưỡng đổi thế nào?', en: 'Suppose the small intestine kept its length, but its inner wall were completely smooth with no folds or villi. How would absorption change?' },
            options: [
              { text: { vi: 'Hấp thụ giảm đi rất nhiều vì diện tích tiếp xúc bị thu nhỏ hẳn', en: 'Absorption drops sharply because surface area becomes much smaller' }, correct: true,
                feedback: { vi: 'Nếp gấp và hàng triệu lông ruột làm diện tích tiếp xúc tăng gấp nhiều lần. Mất chúng, rất ít chất dinh dưỡng kịp thấm vào máu.', en: 'Folds and millions of villi multiply surface area. Without them, far fewer nutrients can pass into the blood in time.' } },
              { text: { vi: 'Hấp thụ tăng nhanh hơn vì thức ăn trôi tuột qua ruột không bị vướng', en: 'Absorption speeds up because food slides smoothly without catching' },
                feedback: { vi: 'Thức ăn trôi quá nhanh trên thành trơn ít diện tích sẽ không kịp thấm vào mao mạch máu, làm cơ thể thiếu dinh dưỡng.', en: 'Food sliding fast past a small smooth wall leaves too little surface and time for nutrients to enter capillaries.' } },
              { text: { vi: 'Hấp thụ giữ nguyên vì chiều dài tổng cộng của ruột non không đổi', en: 'Absorption stays the same since total intestine length did not change' },
                feedback: { vi: 'Chiều dài chỉ là một phần; chính nếp gấp và lông ruột tạo ra diện tích hấp thụ khổng lồ cho ruột non.', en: 'Length alone is not enough; folds and villi create the huge surface area needed for effective absorption.' } }
            ],
            explain: { vi: 'Nếp gấp và lông ruột giúp tăng diện tích tiếp xúc của ruột non lên rất nhiều lần; nếu trơn phẳng, khả năng hấp thụ giảm mạnh.', en: "Folds and villi vastly expand the small intestine's surface area; a smooth wall would sharply reduce nutrient absorption." } },

          { id: 'p-chem-where', type: 'multi', kind: 'predict',
            prompt: { vi: 'Ở những cơ quan nào có tiêu hoá hoá học, tức là có enzyme cắt chất dinh dưỡng?', en: 'In which organs is there chemical digestion, with enzymes cutting nutrients?' },
            options: [
              { text: { vi: 'Miệng', en: 'Mouth' }, correct: true, feedback: { vi: 'Enzyme trong nước bọt cắt một phần tinh bột.', en: 'An enzyme in saliva cuts part of the starch.' } },
              { text: { vi: 'Dạ dày', en: 'Stomach' }, correct: true, feedback: { vi: 'Enzyme trong dịch vị cắt một phần protein.', en: 'An enzyme in gastric juice cuts part of the protein.' } },
              { text: { vi: 'Ruột non', en: 'Small intestine' }, correct: true, feedback: { vi: 'Dịch tuỵ và dịch ruột có nhiều enzyme, cắt xong cả ba loại chất.', en: 'Pancreatic and intestinal juice have many enzymes and finish all three nutrients.' } },
              { text: { vi: 'Thực quản', en: 'Oesophagus' }, feedback: { vi: 'Thực quản chỉ co bóp đẩy thức ăn đi, không tiết enzyme.', en: 'The oesophagus only squeezes food along; it makes no enzymes.' } },
              { text: { vi: 'Hầu', en: 'Pharynx' }, feedback: { vi: 'Hầu là chỗ thức ăn đi qua khi nuốt, không có enzyme.', en: 'The pharynx is where food passes when you swallow; there are no enzymes.' } }
            ],
            explain: { vi: 'Có enzyme ở miệng, dạ dày và ruột non. Hầu và thực quản chỉ đưa thức ăn đi.', en: 'Enzymes work in the mouth, stomach and small intestine. The pharynx and oesophagus only move food along.' } },

          { id: 'p-count', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Ống tiêu hoá của người gồm bao nhiêu phần nối liền nhau, kể từ miệng tới hậu môn (tính cả hai đầu)?', en: 'How many connected parts make up the human digestive tract, from the mouth to the anus (counting both ends)?' },
            answer: 7, tolerance: 0, unit: { vi: 'phần', en: 'parts' },
            commonErrors: [
              { value: 6, feedback: { vi: 'Con quên hầu rồi. Hầu nằm giữa miệng và thực quản.', en: 'You forgot the pharynx, between the mouth and the oesophagus.' } },
              { value: 8, feedback: { vi: 'Có lẽ con tính cả gan hoặc tuỵ. Đó là tuyến nằm ngoài ống.', en: 'You probably counted the liver or pancreas. They are glands outside the tube.' } },
              { value: 9, feedback: { vi: 'Con đã tính cả gan và tuỵ. Thức ăn không đi qua hai tuyến này.', en: 'You counted the liver and pancreas too. Food does not pass through these glands.' } }
            ],
            wrongFeedback: { vi: 'Con đếm lại từng ô trên hàng chặng ở trò chơi, bỏ ô “Trên đĩa”.', en: 'Count the stops in the lab again, leaving out “On the plate”.' },
            explain: { vi: 'Miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn: 7 phần.', en: 'Mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus: 7 parts.' } },

          { id: 'p-fibre', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu một bạn gần như không ăn rau, quả trong nhiều tuần, điều gì dễ xảy ra nhất?', en: 'If someone eats almost no vegetables or fruit for weeks, what is most likely to happen?' },
            options: [
              { text: { vi: 'Thiếu chất xơ và vitamin, dễ bị táo bón', en: 'Too little fibre and vitamins; constipation is likely' }, correct: true, feedback: { vi: 'Chất xơ giúp ruột già tạo phân mềm, dễ đi. Rau quả còn cho vitamin và chất khoáng.', en: 'Fibre helps the large intestine make soft faeces. Vegetables and fruit also give vitamins and minerals.' } },
              { text: { vi: 'Không sao, vì chất xơ không được tiêu hoá', en: 'No problem, since fibre is never digested anyway' }, feedback: { vi: 'Cơ thể không hấp thụ chất xơ nhưng chất xơ vẫn có ích vì giúp ruột già hoạt động tốt.', en: 'Fibre is not absorbed, but it is still useful: it keeps the large intestine working well.' } },
              { text: { vi: 'Ruột non ngừng hấp thụ glucose và amino acid', en: 'The small intestine stops absorbing glucose and amino acids' }, feedback: { vi: 'Ruột non vẫn hấp thụ chất từ cơm, thịt. Vấn đề là thiếu chất xơ, vitamin.', en: 'The small intestine still absorbs what comes from rice and meat. The problem is missing fibre and vitamins.' } }
            ],
            explain: { vi: 'Không có thứ gì là "thừa", chất xơ không vào máu nhưng giúp ruột làm việc tốt. Vì thế rau quả là một tầng của tháp dinh dưỡng.', en: 'Fibre never enters the blood, yet it helps the gut work. That is why vegetables and fruit are a level of the food pyramid.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Những gì con biết về hệ tiêu hoá giúp con ăn uống đúng cách ở nhà và ở trường.', en: 'What you know about the digestive system helps you eat well at home and at school.' },
        questions: [
          { id: 'a-chew', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao nên nhai kĩ, không nuốt vội?', en: 'Why should you chew well and not gulp your food?' },
            options: [
              { text: { vi: 'Thức ăn nhỏ ra, enzyme cắt dễ hơn', en: 'Food gets smaller, so enzymes cut it more easily' }, correct: true, feedback: { vi: 'Mẩu nhỏ có tổng bề mặt lớn hơn, enzyme tiếp xúc được nhiều hơn, tiêu hoá hoá học nhanh hơn.', en: 'Small bits have more surface in total, so enzymes reach more of the food and chemical digestion is faster.' } },
              { text: { vi: 'Nhai lâu thì cơm biến hết thành glucose', en: 'Long chewing turns all the rice into glucose' }, feedback: { vi: 'Ở miệng chỉ một phần tinh bột bị cắt, và mới thành đường đôi. Glucose chủ yếu tạo ra ở ruột non.', en: 'In the mouth only part of the starch is cut, and only into a double sugar. Glucose is made mostly in the small intestine.' } },
              { text: { vi: 'Nhai kĩ thì ruột non không phải làm gì', en: 'Chewing well means the small intestine has nothing to do' }, feedback: { vi: 'Ruột non vẫn phải cắt xong protein, lipid, tinh bột rồi hấp thụ. Nhai kĩ chỉ giúp ruột non làm việc nhẹ nhàng hơn.', en: 'The small intestine still has to finish protein, lipid and starch and absorb them. Chewing only makes its job easier.' } }
            ],
            explain: { vi: 'Tiêu hoá cơ học giúp tiêu hoá hoá học, thức ăn nghiền nhỏ trước rồi enzyme cắt sau.', en: 'Mechanical digestion helps chemical digestion: break it up first, then enzymes cut it.' } },

          { id: 'a-minh', type: 'mcq', kind: 'real-world',
            figure: { svg: picMinh, alt: { vi: 'Khay của Minh: bát cơm, đĩa thịt rang, trứng rán và một lon nước ngọt.', en: 'Minh\'s tray: a bowl of rice, fried pork, a fried egg and a can of fizzy drink.' } },
            prompt: { vi: 'Khay của Minh có cơm, thịt rang, trứng rán và nước ngọt. Minh nên đổi khay thế nào?', en: 'Minh\'s tray has rice, fried pork, a fried egg and a fizzy drink. How should he change it?' },
            options: [
              { text: { vi: 'Thêm rau quả, đổi nước ngọt lấy nước lọc', en: 'Add vegetables or fruit; swap the fizzy drink for water' }, correct: true, feedback: { vi: 'Khay đang thiếu rau quả và có đồ uống nhiều đường. Sửa hai chỗ này là đủ nhóm chất.', en: 'The tray has no vegetables or fruit and a sugary drink. Fixing those two gives every group.' } },
              { text: { vi: 'Thêm một đĩa thịt nữa cho đủ chất đạm', en: 'Add another plate of meat for more protein' }, feedback: { vi: 'Khay đã có hai món đạm. Thêm đạm không bù được phần rau quả đang thiếu.', en: 'There are already two protein dishes. More protein cannot replace the missing vegetables and fruit.' } },
              { text: { vi: 'Bỏ cơm đi vì tinh bột không cần thiết', en: 'Drop the rice, because starch is not needed' }, feedback: { vi: 'Tinh bột là nguồn năng lượng chính, ở tầng rộng nhất của tháp dinh dưỡng.', en: 'Starch is the main source of energy, the widest level of the food pyramid.' } }
            ],
            explain: { vi: 'Xem khay có đủ tinh bột, chất đạm, rau quả chưa, rồi bớt đồ ngọt, đồ nhiều dầu mỡ.', en: 'Check for starchy food, protein food and vegetables or fruit, then cut down on sweet and fatty things.' } },

          { id: 'a-reaction', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Ở bài phản ứng hoá học, con đã biết cách nhận ra biến đổi hoá học. Enzyme cắt tinh bột thành glucose là biến đổi gì?', en: 'In the lesson on chemical reactions you learned to spot a chemical change. Enzymes cutting starch into glucose is which kind of change?' },
            options: [
              { text: { vi: 'Hoá học, vì tạo ra chất mới là glucose', en: 'Chemical, because a new substance, glucose, forms' }, correct: true, feedback: { vi: 'Glucose là chất khác hẳn tinh bột vì tan trong nước và có vị ngọt. Có chất mới tạo ra nên đây là biến đổi hoá học.', en: 'Glucose is quite different from starch: it dissolves and tastes sweet. A new substance means a chemical change.' } },
              { text: { vi: 'Vật lí, vì chỉ cắt nhỏ như lúc nhai cơm', en: 'Physical, because it only cuts things up like chewing' }, feedback: { vi: 'Nhai chỉ làm mẩu cơm nhỏ đi, vẫn là cơm. Enzyme phá liên kết trong phân tử tinh bột, tạo chất mới.', en: 'Chewing only makes smaller bits of the same rice. Enzymes break bonds inside the starch molecule and make a new substance.' } },
              { text: { vi: 'Vật lí, vì tinh bột chỉ hoà tan vào dịch', en: 'Physical, because the starch only dissolves in the juice' }, feedback: { vi: 'Hoà tan thì chất vẫn giữ nguyên. Ở đây tinh bột đã thành glucose, một chất khác.', en: 'When something dissolves it stays the same substance. Here starch has become glucose, a different one.' } }
            ],
            explain: { vi: 'Tiêu hoá cơ học là biến đổi vật lí, còn tiêu hoá hoá học là biến đổi hoá học vì có chất mới tạo thành.', en: 'Mechanical digestion is a physical change; chemical digestion is a chemical change, because new substances form.' } },

          { id: 'a-boil', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao nên ăn chín, uống nước đã đun sôi?', en: 'Why should you eat cooked food and drink boiled water?' },
            options: [
              { text: { vi: 'Nhiệt diệt nhiều vi khuẩn, trứng giun sán', en: 'Heat kills many germs and worm eggs' }, correct: true, feedback: { vi: 'Vi khuẩn, giun sán trong đồ sống, nước lã dễ gây tiêu chảy, ngộ độc. Đun sôi, nấu chín sẽ diệt phần lớn mầm bệnh.', en: 'Germs and worms in raw food or unboiled water can cause diarrhoea and poisoning. Boiling and cooking kill most of them.' } },
              { text: { vi: 'Đồ chín luôn nhiều chất dinh dưỡng hơn đồ sống', en: 'Cooked food always has more nutrients than raw' }, feedback: { vi: 'Nấu chín không thêm chất dinh dưỡng, có khi còn làm mất bớt vitamin. Lí do chính là diệt mầm bệnh.', en: 'Cooking adds no nutrients and can even lose some vitamins. The main reason is to kill germs.' } },
              { text: { vi: 'Nước sôi giúp enzyme trong ruột chạy nhanh hơn', en: 'Boiled water makes gut enzymes work faster' }, feedback: { vi: 'Nước nguội rồi mới uống, nên không làm enzyme nhanh hơn. Đun sôi là để diệt mầm bệnh.', en: 'You drink the water once it has cooled, so it does not speed up enzymes. Boiling is to kill germs.' } }
            ],
            explain: { vi: 'Ăn chín, uống sôi, rửa tay trước khi ăn đều nhằm chặn mầm bệnh vào ống tiêu hoá.', en: 'Cooked food, boiled water and clean hands all stop germs getting into the digestive tract.' } },

          { id: 'a-to-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picDigestCircCell, alt: { vi: 'Sơ đồ nối ba hệ: ruột non có lông ruột hấp thụ glucose và amino acid, mũi tên đỏ đưa sang máu tuần hoàn, rồi mũi tên đỏ đưa tới tế bào cơ thể.', en: 'Bridge diagram: small intestine villi absorb glucose and amino acids, a red arrow leads to circulating blood, and another red arrow leads to body cells.' } },
            prompt: { vi: 'Nhìn sơ đồ nối tiêu hoá và tuần hoàn. Sau bữa cơm, làm thế nào glucose tới được tế bào cơ ở chân?', en: 'Look at the diagram linking digestion and circulation. After a meal, how does glucose reach muscle cells in your legs?' },
            options: [
              { text: { vi: 'Lông ruột hấp thụ vào máu, máu chở tới tế bào', en: 'Villi absorb it into blood, which carries it to cells' }, correct: true, feedback: { vi: 'Ruột non cắt tinh bột thành glucose và hấp thụ qua lông ruột vào mao mạch, rồi hệ tuần hoàn đưa đi khắp cơ thể.', en: 'The small intestine cuts starch into glucose and absorbs it through villi into capillaries, then circulation delivers it.' } },
              { text: { vi: 'Ruột non tự kéo dài xuống chân để đưa trực tiếp', en: 'The small intestine stretches down to the legs directly' }, feedback: { vi: 'Ruột non cuộn gọn trong ổ bụng. Hệ tuần hoàn mới là mạng lưới vận chuyển chất tới mọi cơ quan.', en: 'The small intestine stays coiled in the belly. Blood circulation is what transports nutrients everywhere.' } },
              { text: { vi: 'Hạt cơm theo mạch máu đi thẳng từ dạ dày xuống chân', en: 'Bits of rice travel in blood straight from stomach to legs' }, feedback: { vi: 'Mảnh cơm quá to không qua được thành ruột. Tinh bột phải cắt thành glucose ở ruột non rồi mới vào máu.', en: 'Rice bits are too big to cross the gut wall. Starch must become glucose in the small intestine before entering blood.' } }
            ],
            explain: { vi: 'Hệ tiêu hoá biến thức ăn thành chất nhỏ và hấp thụ ở ruột non, còn hệ tuần hoàn chở chất đó tới từng tế bào.', en: 'Digestion breaks food down and absorbs it in the small intestine; circulation carries those nutrients to every cell.' } }
        ],
        mission: { vi: 'Rửa tay sạch, rồi lấy một miếng cơm trắng nhỏ, nhai thật kĩ khoảng một phút mới nuốt. Vị cơm thay đổi thế nào? Con giải thích bằng enzyme trong nước bọt. Tối nay, con xem bữa cơm nhà mình đã đủ các tầng của tháp dinh dưỡng chưa.', en: 'Wash your hands, then chew a small mouthful of plain rice for about a minute before swallowing. How does the taste change? Explain it with the enzyme in saliva. Tonight, check whether your family dinner has every level of the food pyramid.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'dg-route', front: { vi: 'Kể theo thứ tự các phần của ống tiêu hoá.', en: 'Name the parts of the digestive tract in order.' },
            back: { vi: 'Miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn.', en: 'Mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus.' },
            figure: { svg: picTract, alt: { vi: 'Ống tiêu hoá có nhãn.', en: 'The labelled digestive tract.' } } },
          { id: 'dg-glands', front: { vi: 'Kể năm tuyến tiêu hoá và nơi chúng đổ dịch.', en: 'Name the five digestive glands and where their juice goes.' },
            back: { vi: 'Tuyến nước bọt vào miệng; tuyến vị ở dạ dày; gan (dịch mật), tuỵ, tuyến ruột vào ruột non.', en: 'Salivary glands into the mouth; gastric glands in the stomach; liver (bile), pancreas and intestinal glands into the small intestine.' } },
          { id: 'dg-liver-myth', front: { vi: 'Thức ăn có đi qua gan không? Vì sao?', en: 'Does food pass through the liver? Why?' },
            back: { vi: 'Không. Gan là tuyến nằm ngoài ống tiêu hoá, chỉ gửi dịch mật vào ruột non.', en: 'No. The liver is a gland outside the tract; it only sends bile into the small intestine.' } },
          { id: 'dg-stomach-myth', front: { vi: 'Thức ăn được tiêu hoá chủ yếu ở dạ dày, đúng không?', en: 'Is food digested mainly in the stomach?' },
            back: { vi: 'Không. Dạ dày mới cắt một phần protein. Ruột non mới tiêu hoá xong và hấp thụ chủ yếu.', en: 'No. The stomach only cuts part of the protein. The small intestine finishes digestion and does most absorption.' } },
          { id: 'dg-mech-chem', front: { vi: 'Tiêu hoá cơ học khác tiêu hoá hoá học thế nào? Cho mỗi loại một ví dụ.', en: 'How does mechanical digestion differ from chemical digestion? Give an example of each.' },
            back: { vi: 'Cơ học làm nhỏ, chất giữ nguyên (răng nhai). Hoá học dùng enzyme tạo chất mới (tinh bột thành đường).', en: 'Mechanical makes food smaller, same substance (chewing). Chemical uses enzymes to make new substances (starch into sugar).' } },
          { id: 'dg-where', front: { vi: 'Tinh bột, protein, lipid bắt đầu bị biến đổi hoá học ở đâu?', en: 'Where does each nutrient start to change chemically: starch, protein, lipid?' },
            back: { vi: 'Tinh bột ở miệng, protein ở dạ dày, lipid ở ruột non. Cả ba tiêu hoá xong ở ruột non.', en: 'Starch in the mouth, protein in the stomach, lipid in the small intestine. All three finish in the small intestine.' } },
          { id: 'dg-villi', front: { vi: 'Vì sao ruột non hấp thụ được rất nhiều chất dinh dưỡng?', en: 'Why can the small intestine absorb so many nutrients?' },
            back: { vi: 'Ruột non rất dài, có nhiều nếp gấp và vô số lông ruột chứa mao mạch, nên mặt hấp thụ rất rộng.', en: 'It is very long, with many folds and countless villi full of capillaries, so its absorbing surface is huge.' },
            figure: { svg: picVillus, alt: { vi: 'Một lông ruột phóng to.', en: 'One villus, enlarged.' } } },
          { id: 'dg-protein-myth', front: { vi: 'Chỉ ăn thật nhiều đạm thì có khoẻ không?', en: 'Will eating lots of protein alone keep you healthy?' },
            back: { vi: 'Không. Cần đủ các nhóm: tinh bột, chất đạm, rau quả, một ít dầu mỡ; hạn chế đường, muối.', en: 'No. You need every group: starchy food, protein, vegetables and fruit, a little fat; limit sugar and salt.' } },
          { id: 'dg-chem-change', front: { vi: 'Vì sao tiêu hoá hoá học là một biến đổi hoá học?', en: 'Why is chemical digestion a chemical change?' },
            back: { vi: 'Vì có chất mới tạo thành, như tinh bột thành glucose và protein thành amino acid.', en: 'Because new substances form: starch becomes glucose, protein becomes amino acids.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-digestion", [
 {
  "q": "c-oil",
  "img": "stir-fried-vegetables",
  "h": 225,
  "alt": {
   "vi": "Một đĩa sứ trắng đựng món rau xanh xào bóng nhẹ lớp dầu ăn đặt trên bàn ăn gỗ kiểu Việt Nam.",
   "en": "A white ceramic plate of freshly stir-fried green vegetables glistening lightly with cooking oil on a wooden dining table."
  }
 },
 {
  "q": "c-tray",
  "img": "balanced-lunch-tray",
  "h": 225,
  "alt": {
   "vi": "Một khay cơm trưa inox gồm bát cơm trắng, đĩa cá kho nhỏ, bát canh rau xanh và một quả chuối chín vàng.",
   "en": "A stainless steel school lunch tray holding white rice, braised fish, green vegetable soup, and one yellow banana."
  }
 },
 {
  "q": "a-chew",
  "img": "student-eating-rice",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam ngồi ăn cơm trắng từ tốn bằng đũa tại bàn ăn gỗ trong phòng ăn sáng sủa.",
   "en": "A smiling Vietnamese middle school student sitting calmly at a wooden dining table eating white rice with chopsticks."
  }
 },
 {
  "q": "a-boil",
  "img": "boiled-water-cooked-food",
  "h": 225,
  "alt": {
   "vi": "Một ấm đun nước inox sáng bóng và cốc nước lọc trong suốt đặt cạnh nồi canh nấu chín đậy nắp trên bàn bếp.",
   "en": "A stainless steel kettle and a clear glass of drinking water beside a covered pot of cooked soup on a kitchen counter."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
