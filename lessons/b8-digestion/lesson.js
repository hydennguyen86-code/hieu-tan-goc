/* [Opus] b8-digestion - Nutrition and digestion in humans (KHTN 8, Chapter VII).
 * All words, questions and pictures are original (no textbook text or figures).
 * Pictures reuse the drawing kit of the widget (KL.widgets['b8-digestion/food-journey'].model.draw), so the body,
 * organs and molecules look the same in the lab and in the lesson. The body is always seen FROM THE FRONT:
 * the person's right side (liver) is on the LEFT of the picture, the stomach on the RIGHT.
 * Version 9 (26/12/2026). Sources opened that day:
 *   starch cut from the mouth on, pancreatic amylase doing the "heavy lifting"; virtually all lipid digested in the small intestine; protein from the
 *   stomach on; fatty substances into the lacteals, water-soluble nutrients into the blood; no human enzyme for cellulose:
 *   OpenStax, Anatomy and Physiology 2e, 23.7, https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look
 *   peristalsis, bile made by the liver, water taken back by the large intestine: NIDDK, Your Digestive System & How it Works,
 *   https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works
 *   too few pancreatic enzymes: NIDDK, https://www.niddk.nih.gov/health-information/digestive-diseases/exocrine-pancreatic-insufficiency/definition-facts
 *   small meals for life after the stomach is removed: NHS, https://www.nhs.uk/tests-and-treatments/gastrectomy/recovery
 *   harder to stay hydrated without the large intestine: NHS, https://www.nhs.uk/tests-and-treatments/ileostomy/complications/
 *   dry mouth from medicines, tooth decay: NHS, https://www.nhs.uk/symptoms/dry-mouth/
 *   an enzyme for cane sugar missing from birth: MedlinePlus, https://medlineplus.gov/genetics/condition/congenital-sucrase-isomaltase-deficiency/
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
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: color || INK, anchor: anchor }); }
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
    var B = placed(312, 4, 0.47);
    return pic(
      '<rect x="14" y="40" width="186" height="110" rx="18" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
      icon('rice', 52, 95, 0.85) + icon('meat', 107, 95, 0.85) + icon('greens', 162, 95, 0.85) +
      lab(107, 182, 'Bữa trưa', 'Lunch', INK, 22) + arrow(208, 95, 246, 95, MUTED, 5) +
      B.draw({ glands: false }) + T(228, 72, '?', '?', { size: 40, weight: 800, fill: PURPLE }), 224);
  })();

  /* ---------------- chain A: the digestive system ---------------- */
  var picNutrients = pic(
    icon('rice', 58, 48, 0.85) + icon('meat', 156, 48, 0.85) + icon('oil', 252, 48, 0.85) + icon('orange', 344, 50, 0.9) +
    lab(58, 104, 'tinh bột', 'starch', ORANGE, 22) + lab(156, 104, 'protein', 'protein', RED, 22) + lab(252, 104, 'lipid', 'lipid', '#a16207', 22) + lab(344, 104, 'vitamin', 'vitamin', ORANGE, 22) +
    icon('salt', 92, 168, 0.85) + icon('water', 200, 168, 0.85) + icon('greens', 308, 166, 0.85) +
    lab(92, 222, 'chất khoáng', 'minerals', MUTED, 22) + lab(200, 222, 'nước', 'water', BLUE, 22) + lab(308, 222, 'chất xơ', 'fibre', GREEN, 22), 258);

  var picTract = (function () {
    var B = placed(211, 8, 0.74), M = B.M, s = B.draw({ glands: false });
    function tag(lx, ly, px, py, vi, en, anchorEnd) {
      var p = M(px, py);
      return line(anchorEnd ? lx + 4 : lx - 4, ly + 4, p[0], p[1]) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + INK + '"/>' +
        lab(lx, ly, vi, en, INK, 22, anchorEnd ? 'end' : 'start');
    }
    s += tag(124, 46, 187, 62, 'Miệng', 'Mouth', true) + tag(124, 92, 196, 88, 'Hầu', 'Pharynx', true) + tag(124, 142, 197, 128, 'Thực quản', 'Oesophagus', true) +
      tag(124, 256, 134, 344, 'Ruột già', ['Large', 'intestine'], true) + tag(124, 326, 201, 432, 'Hậu môn', 'Anus', true) +
      tag(297, 158, 272, 214, 'Dạ dày', 'Stomach', false) + tag(297, 244, 248, 340, 'Ruột non', ['Small', 'intestine'], false);
    return pic(s, 366);
  })();

  var picGlands = (function () {
    var B = placed(207, 12, 0.80), M = B.M, s = B.draw({ fade: true, dots: true });
    function tag(lx, ly, px, py, vi, en, anchorEnd, color) {
      var p = M(px, py);
      return line(anchorEnd ? lx + 4 : lx - 4, ly + 4, p[0], p[1], color) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + (color || INK) + '"/>' +
        lab(lx, ly, vi, en, color || INK, 22, anchorEnd ? 'end' : 'start');
    }
    s += tag(118, 34, 166, 56, ['Tuyến', 'nước bọt'], ['Salivary', 'glands'], true, PURPLE) +
      tag(113, 162, 128, 208, 'Gan', 'Liver', true, '#7c2d12') + tag(113, 242, 156, 247, 'Túi mật', 'Gallbladder', true, GREEN) +
      tag(298, 142, 262, 200, 'Tuyến vị', ['Gastric', 'glands'], false, PURPLE) + tag(298, 224, 262, 274, 'Tuỵ', 'Pancreas', false, '#a16207') +
      tag(298, 304, 228, 354, ['Tuyến', 'ruột'], ['Intestinal', 'glands'], false, PURPLE);
    return pic(s, 412);
  })();

  var picMechChem = pic(
    '<line x1="200" y1="14" x2="200" y2="292" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    lab(100, 28, 'Tiêu hoá cơ học', ['Mechanical', 'digestion'], TEAL, 22) + lab(300, 28, 'Tiêu hoá hoá học', ['Chemical', 'digestion'], ORANGE, 22) +
    lump(100, 114, 22) + arrow(100, 140, 100, 168, MUTED, 4) + icon('tooth', 148, 152, 0.7) + crumbs(100, 188) +
    D.starch(250, 110, 6, 20, 9) + arrow(300, 128, 300, 164, MUTED, 4) + icon('scissors', 345, 146, 0.75) +
    D.glu(240, 188) + D.glu(264, 188) + D.glu(288, 188) + D.glu(312, 188) + D.glu(336, 188) + D.glu(360, 188) +
    lab(100, 226, ['nhỏ ra,', 'cùng chất'], ['smaller,', 'same kind'], TEAL, 22) + lab(300, 226, ['enzyme tạo', 'chất mới'], ['new substances', 'form'], ORANGE, 22), 308);

  /* ---------------- chain B: the journey of a meal ---------------- */
  function stage(organ, inner, vi, en, h) {
    var B = placed(56, 8, 0.36);
    return pic(B.draw({ hl: organ, bolus: organ }) + lab(74, 198, vi, en, INK, 22) + inner, h || 242);
  }
  var picMouth = stage('mouth',
    icon('tooth', 136, 60, 0.8) + lump(190, 60, 18) + arrow(214, 60, 242, 60, MUTED, 4) + crumbs(272, 60) + lab(346, 56, 'nhai nhỏ', 'chewing', TEAL, 22) +
    D.starch(132, 124, 6, 18, 8) + arrow(232, 124, 256, 124, MUTED, 4) + D.starch(268, 124, 4, 18, 8) + D.starch(350, 124, 2, 18, 8) +
    lab(254, 162, ['nước bọt cắt', 'một phần tinh bột'], ['saliva cuts some', 'of the starch'], ORANGE, 22), 'Miệng', 'Mouth', 262);

  var picStomach = stage('stomach',
    D.tube('M162,4 Q164,26 174,42', 11, '#fbcfe8', '#9d174d', 'gullet') + D.tube('M134,146 Q120,150 118,164 L118,170', 11, '#fda4af', '#be123c', 'duo') +
    '<path d="M172,40 C178,20 226,14 248,40 C270,66 266,122 238,146 C212,168 162,166 138,150 L130,146 L134,132 C152,140 180,138 194,122 C206,106 204,72 186,62 C178,58 170,52 172,40 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3"/>' +
    '<circle cx="226" cy="58" r="4" fill="' + PURPLE + '"/><circle cx="240" cy="90" r="4" fill="' + PURPLE + '"/><circle cx="224" cy="124" r="4" fill="' + PURPLE + '"/><circle cx="190" cy="148" r="4" fill="' + PURPLE + '"/><circle cx="160" cy="150" r="4" fill="' + PURPLE + '"/>' +
    arrow(280, 96, 262, 96, RED, 4) + arrow(214, 186, 210, 166, RED, 4) +
    D.protein(284, 56, 6, 19, 0, 8) + arrow(332, 74, 332, 98, MUTED, 4) + D.protein(276, 118, 3, 19, 0, 8) + D.protein(340, 118, 3, 19, 3, 8) +
    lab(314, 160, ['dịch vị cắt', 'protein'], ['gastric juice', 'cuts protein'], ORANGE, 22), 'Dạ dày', 'Stomach', 262);

  var picSmall = stage('small',
    D.starch(122, 36, 4, 17, 7.5) + D.starch(198, 36, 2, 17, 7.5) + arrow(228, 36, 246, 36, MUTED, 4) +
    D.glu(258, 36, 8) + D.glu(280, 36, 8) + D.glu(302, 36, 8) + D.glu(324, 36, 8) + D.glu(346, 36, 8) + D.glu(368, 36, 8) + lab(313, 66, 'glucose', 'glucose', ORANGE, 22) +
    D.protein(122, 108, 3, 17, 0, 7.5) + D.protein(180, 108, 3, 17, 3, 7.5) + arrow(228, 108, 246, 108, MUTED, 4) +
    D.aa(258, 108, 0, 8) + D.aa(280, 108, 1, 8) + D.aa(302, 108, 2, 8) + D.aa(324, 108, 3, 8) + D.aa(346, 108, 4, 8) + D.aa(368, 108, 5, 8) + lab(313, 138, 'amino acid', 'amino acids', RED, 22) +
    D.drop(174, 202, 42, 22) + D.lipid(146, 202) + arrow(228, 202, 246, 202, MUTED, 4) + D.lipid(266, 202, true) +
    lab(313, 244, ['glycerol,', 'acid béo'], ['glycerol,', 'fatty acids'], '#a16207', 22) +
    lab(200, 342, 'dịch tuỵ + dịch ruột + dịch mật', ['pancreatic juice +', 'intestinal juice + bile'], PURPLE, 22), 'Ruột non', ['Small', 'intestine'], 402);

  var picLarge = stage('large',
    '<rect x="116" y="70" width="216" height="56" rx="28" fill="#f3c98b" stroke="#92400e" stroke-width="3"/>' +
    D.fibre(140, 98) + '<circle cx="222" cy="96" r="8" fill="#a16207"/><circle cx="240" cy="104" r="7" fill="#a16207"/>' + D.fibre(256, 92) +
    icon('water', 150, 30, 0.45) + icon('water', 224, 30, 0.45) + icon('water', 298, 30, 0.45) +
    arrow(150, 66, 150, 46, BLUE, 3) + arrow(224, 66, 224, 46, BLUE, 3) + arrow(298, 66, 298, 46, BLUE, 3) +
    arrow(338, 98, 366, 98, '#92400e', 4) + '<circle cx="380" cy="98" r="9" fill="#a16207"/>' +
    lab(256, 152, 'hấp thụ thêm nước', 'takes back water', BLUE, 22) + lab(256, 204, ['chất xơ, bã', 'thành phân'], ['fibre and waste', 'become faeces'], '#92400e', 22), 'Ruột già', ['Large', 'intestine'], 288);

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
      lab(95, 212, ['rất dài,', 'cuộn lại'], ['very long,', 'coiled'], PINK, 22) + lab(290, 212, ['nếp gấp,', 'lông ruột'], ['folds and', 'villi'], PINK, 22);
    return pic(s, 292);
  })();

  var picVillus = pic(
    '<rect x="14" y="290" width="372" height="22" rx="6" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>' +
    D.villus(200, 292, 250, 90, true) +
    D.glu(70, 44, 10) + D.aa(104, 66, 1, 9) + D.aa(66, 82, 4, 9) + arrow(124, 74, 150, 96, MUTED, 3) +
    D.g(276, 36, 0.8, D.lipid(0, 20, true)) + arrow(282, 76, 250, 98, MUTED, 3) +
    line(150, 146, 173, 146, RED) + lab(144, 144, ['mao mạch', 'máu'], ['blood', 'capillary'], RED, 22, 'end') +
    line(254, 146, 202, 146, '#a16207') + lab(260, 144, ['mạch', 'bạch huyết'], ['lymph', 'vessel'], '#a16207', 22, 'start') +
    line(128, 252, 153, 252, PINK) + lab(122, 250, 'lông ruột', 'villus', PINK, 22, 'end'), 326);

  /* ---------------- chain D: eat enough, eat clean ---------------- */
  var picTower = (function () {
    var top = 30, bot = 330, half = 104, ax = 118, s = '';
    function hw(y) { return (y - top) / (bot - top) * half; }
    var bands = [[30, 90, '#e2e8f0'], [90, 150, '#fef08a'], [150, 210, '#fecaca'], [210, 270, '#bbf7d0'], [270, 330, '#fde68a']];
    bands.forEach(function (b) {
      s += '<polygon points="' + (ax - hw(b[0])).toFixed(1) + ',' + b[0] + ' ' + (ax + hw(b[0])).toFixed(1) + ',' + b[0] + ' ' + (ax + hw(b[1])).toFixed(1) + ',' + b[1] + ' ' + (ax - hw(b[1])).toFixed(1) + ',' + b[1] +
        '" fill="' + b[2] + '" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
    });
    function side(y) { return Math.round(ax + hw(y) + 17); }
    s += icon('salt', ax, 76, 0.42) + lab(side(60), 54, 'đường, muối: ít', 'sugar, salt: limit', MUTED, 22, 'start');
    s += icon('oil', ax, 124, 0.5) + lab(side(120), 114, 'dầu, mỡ: ít', 'fats: a little', '#a16207', 22, 'start');
    s += icon('fish', 96, 182, 0.45) + icon('egg', 142, 182, 0.42) + lab(side(180), 174, 'chất đạm', 'protein food', RED, 22, 'start');
    s += icon('greens', 88, 242, 0.55) + icon('banana', 148, 244, 0.55) + lab(side(240), 234, 'rau, quả', 'greens, fruit', GREEN, 22, 'start');
    s += icon('rice', 72, 302, 0.6) + icon('bread', 162, 302, 0.6) + lab(side(300), 294, 'tinh bột', 'starchy food', ORANGE, 22, 'start');
    return pic(s, 348);
  })();

  /* tray 1 is another balanced tray than the one of c-tray; no tick, no cross */
  var picTrays = pic(
    tray(14, 16, 178, 150, ['bread', 'egg', 'greens', 'orange']) + tray(208, 16, 178, 150, ['meat', 'egg', 'fish', 'tofu']) +
    lab(103, 196, 'Khay 1', 'Tray 1', INK, 22) + lab(297, 196, 'Khay 2', 'Tray 2', INK, 22), 236);

  var picClean = pic(
    icon('hands', 100, 48, 1.05) + icon('pot', 300, 50, 1.05) + icon('tooth', 100, 196, 1.05) + icon('clock', 300, 196, 1.05) +
    lab(100, 102, 'rửa tay sạch', 'wash hands', BLUE, 22) + lab(300, 102, ['ăn chín,', 'uống sôi'], 'cooked & boiled', ORANGE, 22) +
    lab(100, 248, 'nhai kĩ', 'chew well', TEAL, 22) + lab(300, 248, 'ăn đúng giờ', 'regular meals', PURPLE, 22), 288);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="600" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M102,194 L130,206 M298,194 L270,206 M130,258 L102,270 M270,258 L298,270 M200,258 L200,442"/></g>';
    var A = placed(102, 10, 0.3), B = placed(298, 10, 0.3);
    s += box(8, 8, 188, 186, PINK) + A.draw({ glands: false }) + lab(102, 162, 'Ống tiêu hoá', 'Digestive tract', PINK, 22);
    s += box(204, 8, 188, 186, PURPLE) + B.draw({ fade: true, dots: true }) + lab(298, 162, 'Tuyến tiêu hoá', 'Digestive glands', PURPLE, 22);
    s += '<rect x="50" y="206" width="300" height="52" rx="18" fill="#ffe4e6" stroke="' + PINK + '" stroke-width="4"/>' +
      T(200, 230, 'TIÊU HOÁ', 'DIGESTION', { size: 22, weight: 800, fill: '#881337' });
    s += box(8, 270, 188, 162, ORANGE) + lump(44, 304, 13) + arrow(64, 304, 86, 304, MUTED, 3) + crumbs(118, 304) +
      D.starch(32, 352, 4, 16, 7) + arrow(90, 352, 108, 352, MUTED, 3) + D.glu(122, 352, 7) + D.glu(140, 352, 7) + D.glu(158, 352, 7) + D.glu(176, 352, 7) +
      lab(102, 396, 'cơ học, hoá học', 'mech. & chem.', ORANGE, 22);
    s += box(204, 270, 188, 162, TEAL) + '<rect x="224" y="370" width="148" height="12" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2"/>' +
      D.villus(270, 372, 78, 34, true) + D.villus(326, 372, 78, 34, true) +
      lab(298, 404, 'hấp thụ', 'absorption', TEAL, 22);
    s += box(8, 442, 384, 150, GREEN) + icon('rice', 52, 492, 0.8) + icon('fish', 116, 492, 0.8) + icon('greens', 180, 490, 0.8) + icon('banana', 244, 492, 0.8) +
      icon('hands', 322, 490, 0.85) + lab(200, 554, 'ăn đủ chất, ăn sạch', 'balanced & clean food', GREEN, 22);
    return s + '</svg>';
  })();

  /* ---------------- apply: Minh's tray & bridge to circulation ---------------- */
  var picMinh = pic(
    '<rect x="14" y="20" width="372" height="120" rx="20" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' +
    icon('rice', 62, 80, 0.9) + icon('meat', 152, 80, 0.9) + icon('friedegg', 244, 80, 0.95) + icon('soda', 336, 82, 0.9) +
    lab(62, 166, 'cơm', 'rice', INK, 22) + lab(152, 166, ['thịt', 'rang'], ['fried', 'pork'], INK, 22) + lab(244, 166, ['trứng', 'rán'], ['fried', 'egg'], INK, 22) + lab(336, 166, ['nước', 'ngọt'], ['fizzy', 'drink'], INK, 22), 246);

  /* a-to-circulation: the start and the end are drawn; the way between them is the question */
  var picGutToLeg = pic(
    '<path d="M36,52 Q36,34 60,34 H120 Q142,34 142,54 Q142,74 120,74 H60 Q40,74 40,92 Q40,110 60,112 H120 Q142,112 142,130" fill="none" stroke="#be123c" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M36,52 Q36,34 60,34 H120 Q142,34 142,54 Q142,74 120,74 H60 Q40,74 40,92 Q40,110 60,112 H120 Q142,112 142,130" fill="none" stroke="#fda4af" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>' +
    D.glu(62, 74, 7) + D.glu(86, 74, 7) + D.glu(110, 74, 7) + arrow(164, 86, 234, 86, PURPLE, 5) + T(199, 70, '?', '?', { size: 36, weight: 800, fill: PURPLE }) +
    '<path d="M272,20 C268,60 276,88 280,108 L276,150 H330 L326,140 Q306,136 306,108 C318,80 320,50 316,20 Z" fill="#fde8d0" stroke="#d6a77a" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse class="leg-muscle" cx="288" cy="62" rx="11" ry="30" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>' +
    lab(92, 176, 'Ruột non', 'Small intestine', PINK, 22) + lab(300, 180, 'Cơ chân', 'Leg muscle', '#b91c1c', 22), 218);

  /* c-revise-starch: two tubes after iodine; only what is seen, no name of any product */
  function testTube(x, color, n) {
    return '<path class="tube-' + n + '" d="M' + (x - 27) + ',62 V120 Q' + (x - 27) + ',149 ' + x + ',149 Q' + (x + 27) + ',149 ' + (x + 27) + ',120 V62 Z" fill="' + color + '"/>' +
      '<path d="M' + (x - 30) + ',30 V120 Q' + (x - 30) + ',152 ' + x + ',152 Q' + (x + 30) + ',152 ' + (x + 30) + ',120 V30 M' + (x - 38) + ',30 H' + (x + 38) + '" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>' +
      T(x, 184, n, n, { size: 26, weight: 800, fill: INK });
  }
  var picTwoTubes = pic(testTube(104, '#d9a441', '1') + testTube(296, '#1e2a5a', '2') +
    lab(104, 212, 'có nước bọt', 'with saliva', BLUE, 22) + lab(296, 212, 'chỉ có nước', 'water only', BLUE, 22) + lab(200, 262, 'Sau khi nhỏ iodine', 'After adding iodine', INK, 22), 296);

  /* p-smooth: two walls of the same length; the picture does not say which absorbs more */
  var picSmoothGut = (function () {
    var wall = '<rect class="wall" x="12" y="150" width="180" height="20" rx="4" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>', s = wall + wall.replace('x="12"', 'x="208"'), i;
    for (i = 0; i < 6; i++) s += D.villus(30 + i * 29, 152, 80, 20, false);
    return pic(s + lab(102, 34, 'Có lông ruột', 'With villi', GREEN, 22) + lab(298, 34, 'Trơn phẳng', 'Smooth', BLUE, 22) + lab(200, 204, 'Đoạn ruột dài bằng nhau', 'Same length of gut', INK, 22), 240);
  })();

  KL.registerLesson({
    id: 'b8-digestion',
    version: 9,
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
      { vi: 'dịch mật', en: 'bile', note: { vi: 'dịch màu vàng xanh đổ vào ruột non', en: 'a yellow-green juice poured into the small intestine' } },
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
        figure: { svg: picHook, alt: { vi: 'Khay cơm có cơm, thịt và rau; mũi tên có dấu hỏi chỉ sang một cơ thể người.', en: 'A tray with rice, meat and greens; an arrow with a question mark points to a human body.' } },
        prompt: { vi: 'Phần lớn thức ăn tiêu hoá xong và hấp thụ vào máu ở đâu?', en: 'Where is most food finally digested and absorbed into the blood?' },
        options: [
          { text: { vi: 'Ở dạ dày', en: 'In the stomach' } },
          { text: { vi: 'Ở ruột non', en: 'In the small intestine' } },
          { text: { vi: 'Ở ruột già', en: 'In the large intestine' } },
          { text: { vi: 'Ngay ở miệng', en: 'Right in the mouth' } }
        ],
        answer: 1,
        reveal: { vi: 'Đó là **ruột non**. Miệng và dạ dày mới nghiền, trộn và biến đổi một phần bữa ăn. Tới ruột non, thức ăn mới thành chất nhỏ rồi thấm vào máu ngay tại đó. Cơm nhai lâu thấy ngọt vì một phần tinh bột đã thành đường từ trong miệng.', en: 'It is the **small intestine**. The mouth and stomach only grind, mix and change part of the meal. In the small intestine food finally becomes small substances and passes into the blood right there. Long-chewed rice tastes sweet because part of its starch is already sugar in the mouth.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Bốn trò, trò nào cũng đoán trước rồi mới thấy kết quả. Đoán sai thì câu đó tạm để lại, con đoán đúng một câu mới là nó mở ra.', en: 'Four games. In each one you guess first and only then see the result. After a wrong guess that case waits; get a new one right and it opens again.' },
        widget: 'b8-digestion/food-journey',
        tasks: [
          { id: 'rice', auto: true, text: { vi: '**1. Bắt đầu cắt ở đâu?** Đoán chỗ enzyme bắt đầu cắt món ăn, đúng ngay lần đầu 4 câu.', en: '**1. Where does cutting start?** Guess where enzymes start cutting the food: get 4 cases right on the first guess.' } },
          { id: 'meat', auto: true, text: { vi: '**2. Rồi đi đâu?** Đoán đường đi của từng chất từ ruột non, đúng ngay lần đầu 4 câu.', en: '**2. Where does it go next?** Guess where each substance goes from the small intestine: get 4 cases right on the first guess.' } },
          { id: 'oil', auto: true, text: { vi: '**3. Thiếu một phần thì sao?** Đoán điều xảy ra khi một phần làm việc kém, đúng ngay lần đầu 4 câu.', en: '**3. What if a part is missing?** Guess what happens when a part works badly: get 4 cases right on the first guess.' } },
          { id: 'tray', auto: true, text: { vi: '**4. Chấm khay ăn** Chấm khay theo luật ghi dưới hình, đúng ngay lần đầu 4 câu.', en: '**4. Judge the tray** Judge the trays by the rules under the picture: get 4 cases right on the first guess.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Phân tử tinh bột, protein, lipid quá to nên không qua được thành ruột. Cơ thể phải biến chúng thành chất nhỏ trước đã. Ai làm việc đó, và làm ở đâu?', en: 'Molecules of starch, protein and lipid are too big to cross the gut wall. The body must first turn them into small substances. What does that job, and where?' } },
          { type: 'chain', title: { vi: 'Bộ máy tiêu hoá', en: 'The digestive system' }, items: [
            { svg: picNutrients, alt: { vi: 'Bảy hình: bát cơm (carbohydrate), miếng thịt (protein), chai dầu (lipid), quả cam (vitamin), lọ muối (chất khoáng), giọt nước (nước), bó rau (chất xơ).', en: 'Seven pictures: a bowl of rice (carbohydrate), meat (protein), a bottle of oil (lipid), an orange (vitamin), a salt shaker (minerals), a drop (water), greens (fibre).' },
              text: { vi: 'Thức ăn cho ta **chất dinh dưỡng**: carbohydrate, protein, lipid, vitamin, chất khoáng. Cơ thể còn cần nước và chất xơ.', en: 'Food gives us **nutrients**: carbohydrates, proteins, lipids, vitamins and minerals. The body also needs water and fibre.' } },
            { svg: picTract, alt: { vi: 'Cơ thể nhìn từ phía trước, vẽ ống tiêu hoá có nhãn: miệng, hầu, thực quản, dạ dày, ruột non cuộn ở giữa bụng, ruột già bao quanh, hậu môn.', en: 'A body seen from the front, with the digestive tract labelled: mouth, pharynx, oesophagus, stomach, the small intestine coiled in the middle, the large intestine around it, anus.' },
              text: { vi: '**Ống tiêu hoá** là một ống liền từ miệng tới hậu môn. Cơ ở thành ống co bóp từng đợt, đẩy thức ăn đi.', en: 'The **digestive tract** is one tube from the mouth to the anus. Muscles in its wall squeeze in waves and push food along.' } },
            { svg: picGlands, alt: { vi: 'Cùng cơ thể, ống tiêu hoá vẽ mờ. Nổi rõ: tuyến nước bọt cạnh miệng, gan và túi mật, tuỵ sau dạ dày; chấm tím là tuyến vị trong thành dạ dày và tuyến ruột trong thành ruột non.', en: 'The same body with the tract drawn faint. Standing out: salivary glands by the mouth, the liver and gallbladder, the pancreas behind the stomach; purple dots are gastric glands in the stomach wall and intestinal glands in the small intestine wall.' },
              text: { vi: '**Tuyến tiêu hoá** tiết dịch tiêu hoá. Có tuyến nằm trong thành ống, có tuyến nằm ngoài và đổ dịch vào qua ống dẫn.', en: '**Digestive glands** make digestive juices. Some lie in the wall of the tract; others lie outside and send juice in through ducts.' } },
            { svg: picMechChem, alt: { vi: 'Bên trái, răng nghiền miếng cơm thành nhiều mẩu nhỏ nhưng vẫn là cơm. Bên phải, chiếc kéo enzyme cắt chuỗi 6 hạt glucose thành 6 hạt rời.', en: 'Left: a lump of rice ground by teeth into small crumbs, still rice. Right: a chain of 6 glucose units cut by enzyme scissors into 6 single units.' },
              text: { vi: '**Tiêu hoá cơ học** làm thức ăn nhỏ ra. **Tiêu hoá hoá học** dùng enzyme biến chất lớn thành chất mới, đơn giản hơn.', en: '**Mechanical digestion** makes food smaller. **Chemical digestion** uses enzymes to turn big molecules into new, simpler ones.' } }
          ] },
          { type: 'check', question: { id: 'c-liver', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Một người đã mổ cắt túi mật. Bác sĩ nói dịch mật vẫn chảy xuống ruột non của người ấy. Vì sao?', en: 'A person has had the gallbladder removed. The doctor says bile still flows into their small intestine. Why?' },
            options: [
              { text: { vi: 'Gan vẫn tạo ra dịch mật', en: 'The liver still makes bile' }, correct: true, feedback: { vi: 'Túi mật chỉ là chỗ chứa. Không còn túi mật, mật từ gan chảy thẳng theo ống dẫn xuống ruột non.', en: 'The gallbladder only stores bile. Without it, bile runs straight from the liver down the duct to the small intestine.' } },
              { text: { vi: 'Dạ dày tạo mật thay túi mật', en: 'The stomach makes bile instead' }, feedback: { vi: 'Dạ dày tiết dịch vị, không tạo dịch mật.', en: 'The stomach makes gastric juice, not bile.' } },
              { text: { vi: 'Tuỵ tạo mật thay cho túi mật', en: 'The pancreas makes bile instead' }, feedback: { vi: 'Tuỵ tiết một loại dịch khác, gọi là dịch tuỵ.', en: 'The pancreas makes a different juice, called pancreatic juice.' } }
            ],
            explain: { vi: 'Gan là tuyến tiêu hoá tạo dịch mật, túi mật chỉ dự trữ. Cả hai nằm ngoài ống tiêu hoá.', en: 'The liver is the digestive gland that makes bile; the gallbladder only stores it. Both lie outside the digestive tract.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**“Thức ăn đi qua gan.”** Không. Gan nằm ngoài ống tiêu hoá, tiết dịch mật rồi đưa vào ruột non qua ống dẫn mật.', en: '**“Food passes through the liver.”** No. The liver sits outside the tract, makes bile and sends it into the small intestine through the bile duct.' } },
          { type: 'check', question: { id: 'c-revise-starch', type: 'mcq', kind: 'explain',
            figure: { svg: picTwoTubes, alt: { vi: 'Sau khi nhỏ iodine: ống 1 có nước bọt màu vàng nâu, ống 2 chỉ có nước màu xanh đen.', en: 'After iodine: tube 1 with saliva is yellow-brown, tube 2 with water only is blue-black.' },
              caption: { vi: 'Hai ống sau khi nhỏ iodine.', en: 'The two tubes after adding iodine.' } },
            prompt: { vi: 'Hà nghĩ miệng chỉ nghiền nhỏ cơm. Thầy cô ủ ấm hồ tinh bột với nước bọt (ống 1), với nước (ống 2). Nhỏ iodine: chỉ ống 2 xanh đen. Kết luận nào đúng?', en: 'Ha thinks the mouth only grinds rice. A teacher warms starch paste with saliva (tube 1) and with water (tube 2). With iodine, only tube 2 turns blue-black. What follows?' },
            options: [
              { text: { vi: 'Nước bọt đã biến đổi tinh bột', en: 'Saliva has changed the starch' }, correct: true, feedback: { vi: 'Ống 1 không còn hoá xanh đen, nghĩa là tinh bột ở đó đã thành chất khác. Hà phải thêm việc này của nước bọt vào mô hình.', en: 'Tube 1 no longer turns blue-black, so its starch has become something else. Ha must add this job of saliva to the model.' } },
              { text: { vi: 'Nước bọt chỉ làm loãng tinh bột', en: 'Saliva has only thinned the starch' }, feedback: { vi: 'Ống 2 cũng được pha loãng bằng nước mà vẫn hoá xanh đen.', en: 'Tube 2 was thinned with water as well, yet it still turned blue-black.' } },
              { text: { vi: 'Cả hai ống đều hết tinh bột', en: 'Both tubes have run out of starch' }, feedback: { vi: 'Iodine hoá xanh đen khi gặp tinh bột, nên ống 2 vẫn còn tinh bột.', en: 'Iodine turns blue-black with starch, so tube 2 still has starch.' } }
            ],
            explain: { vi: 'Hai ống chỉ khác nhau ở nước bọt. Vậy miệng vừa nghiền nhỏ vừa bắt đầu tiêu hoá hoá học. Đường tạo ra ở miệng chủ yếu là maltose; glucose tạo ra chủ yếu ở ruột non.', en: 'The tubes differ only in the saliva. So the mouth both grinds food and starts chemical digestion. The sugar made in the mouth is mostly maltose; glucose is made mostly in the small intestine.' } } },
          { type: 'chain', title: { vi: 'Miệng và dạ dày mở đầu', en: 'The mouth and stomach make a start' }, items: [
            { svg: picMouth, alt: { vi: 'Miệng sáng lên trên hình cơ thể. Răng nghiền miếng cơm thành mẩu nhỏ. Chuỗi 6 hạt tinh bột thành chuỗi 4 hạt và một cặp 2 hạt.', en: 'The mouth lights up on the body. Teeth grind a lump of rice into crumbs. A chain of 6 starch units becomes a chain of 4 and a pair of 2.' },
              text: { vi: '**Miệng**: răng nghiền, lưỡi đảo trộn. Enzyme nước bọt cắt một phần tinh bột thành đường maltose, nên cơm nhai lâu thấy ngọt.', en: '**Mouth**: teeth grind, the tongue mixes. A saliva enzyme cuts some starch into a sugar, maltose, so long-chewed rice tastes sweet.' } },
            { svg: picStomach, alt: { vi: 'Dạ dày sáng lên, co bóp cùng dịch vị, cắt chuỗi 6 hạt protein thành hai chuỗi 3 hạt.', en: 'The stomach lights up. It churns with gastric juice. A chain of 6 protein units is cut into two chains of 3.' },
              text: { vi: '**Dạ dày** nhào trộn thức ăn với dịch vị. Dịch vị có acid diệt bớt vi khuẩn và enzyme bắt đầu cắt protein.', en: 'The **stomach** churns food with gastric juice. This juice has acid that kills many germs and an enzyme that starts cutting protein.' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Chiếc kéo và chuỗi hạt chỉ là **mô hình**. Enzyme là chất giúp việc cắt xảy ra nhanh. Mỗi enzyme thường chỉ hợp với một loại chất.', en: 'The scissors and bead chains are only a **model**. An enzyme is a substance that makes the cutting fast. Each enzyme usually fits one kind of substance.' } },
          { type: 'check', question: { id: 'c-oil', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Dầu trong món rau xào đi qua miệng và dạ dày mà gần như không đổi, tới ruột non mới bị cắt. Ruột non có gì mà hai chỗ kia không có?', en: 'The oil in stir-fried greens passes the mouth and stomach almost unchanged and is cut only in the small intestine. What does the small intestine have that they lack?' },
            options: [
              { text: { vi: 'Dịch mật và enzyme của dịch tuỵ', en: 'Bile and the enzymes of pancreatic juice' }, correct: true, feedback: { vi: 'Dịch mật chia giọt dầu to thành giọt nhỏ, rồi enzyme của dịch tuỵ và dịch ruột cắt lipid thành glycerol và acid béo.', en: 'Bile breaks big oil drops into small droplets, then enzymes in pancreatic and intestinal juice cut the lipid into glycerol and fatty acids.' } },
              { text: { vi: 'Acid mạnh và sự nhào trộn liên tục', en: 'Strong acid and constant churning' }, feedback: { vi: 'Đó là dạ dày. Ở đó dầu gần như chưa đổi.', en: 'That is the stomach, and there the oil is almost unchanged.' } },
              { text: { vi: 'Nhiều nước bọt hơn trong miệng', en: 'More saliva than there is in the mouth' }, feedback: { vi: 'Enzyme nước bọt tác dụng lên tinh bột, không cắt lipid.', en: 'The enzyme in saliva works on starch. It does not cut lipid.' } }
            ],
            explain: { vi: 'Mỗi chất bắt đầu biến đổi ở một chỗ: tinh bột ở miệng, protein ở dạ dày, lipid ở ruột non. Cả ba đều tiêu hoá xong ở ruột non.', en: 'Each nutrient starts in its own place: starch in the mouth, protein in the stomach, lipid in the small intestine. All three finish in the small intestine.' } } },
          { type: 'chain', title: { vi: 'Ruột non cắt xong và hấp thụ', en: 'The small intestine finishes and absorbs' }, items: [
            { svg: picSmall, alt: { vi: 'Ruột non sáng lên. Tinh bột thành 6 hạt glucose, protein thành 6 amino acid, lipid tách thành glycerol và 3 acid béo, nhờ dịch tuỵ, dịch ruột và dịch mật.', en: 'The small intestine lights up. Starch becomes 6 glucose units, protein 6 amino acids, lipid splits into glycerol and 3 fatty acids, thanks to pancreatic juice, intestinal juice and bile.' },
              text: { vi: '**Ruột non** nhận dịch tuỵ, dịch ruột và dịch mật, biến đổi tinh bột thành glucose, protein và lipid thành chất đơn giản.', en: 'The **small intestine** receives pancreatic juice, intestinal juice and bile, turning starch into glucose, and protein and lipid into simple units.' } },
            { svg: picFolds, alt: { vi: 'Bên trái là ruột non cuộn nhiều vòng. Bên phải là lát cắt ngang ruột non phóng to, mặt trong có nhiều nếp gấp phủ đầy lông ruột li ti.', en: 'Left: the small intestine in many coils. Right: an enlarged cross-section, the inner surface has many folds covered in tiny villi.' },
              text: { vi: 'Ruột non rất dài. Mặt trong gấp nếp và phủ đầy **lông ruột** tí hon, nên bề mặt **hấp thụ** rất rộng.', en: 'The small intestine is very long. Its inside is folded and covered in tiny **villi**, so the surface for **absorption** is huge.' } },
            { svg: picVillus, alt: { vi: 'Một lông ruột phóng to, bên trong có mao mạch máu (đỏ tươi và đỏ sẫm) và mạch bạch huyết ở giữa. Glucose, amino acid và glycerol, acid béo đi vào lông ruột.', en: 'One villus enlarged, with a blood capillary (bright and dark red) and a lymph vessel in the middle. Glucose, amino acids, glycerol and fatty acids go into the villus.' },
              text: { vi: 'Trong lông ruột có mao mạch máu và mạch bạch huyết. Glucose, amino acid vào máu; glycerol, acid béo chủ yếu vào bạch huyết.', en: 'A villus holds blood capillaries and a lymph vessel. Glucose and amino acids enter the blood; glycerol and fatty acids mostly enter the lymph.' } },
            { svg: picLarge, alt: { vi: 'Ruột già sáng lên, hút lại giọt nước từ trong ruột, còn chất xơ và chất bã đi tiếp thành phân.', en: 'The large intestine lights up. Water drops are taken out of the gut; fibre and waste move on as faeces.' },
              text: { vi: '**Ruột già** hấp thụ thêm nước. Chất xơ và phần không tiêu hoá được tạo thành phân, thải ra qua hậu môn.', en: 'The **large intestine** takes back more water. Fibre and what could not be digested form faeces, which leave through the anus.' } }
          ] },
          { type: 'chain', title: { vi: 'Ăn đủ, ăn sạch', en: 'Eat enough, eat clean' }, items: [
            { svg: picTower, alt: { vi: 'Tháp dinh dưỡng 5 tầng. Đáy rộng nhất: tinh bột (cơm, bánh mì). Rồi rau, quả; chất đạm (cá, trứng); dầu mỡ ăn ít; đỉnh nhỏ nhất: đường, muối hạn chế.', en: 'A food pyramid with 5 levels. Widest base: starchy food (rice, bread). Then vegetables and fruit; protein food (fish, eggs); a little fat; the smallest top: limit sugar and salt.' },
              text: { vi: '**Tháp dinh dưỡng**: tinh bột ăn nhiều nhất, rồi rau quả, chất đạm; dầu mỡ dùng ít; đường, muối nên hạn chế.', en: 'The **food pyramid**: most starchy food, then vegetables and fruit, then protein food; a little fat; limit sugar and salt.' } },
            { svg: picClean, alt: { vi: 'Bốn hình: rửa tay dưới vòi nước, nồi nấu sôi, chiếc răng (nhai kĩ), đồng hồ (ăn đúng giờ).', en: 'Four pictures: hands washed under a tap, a pot boiling, a tooth (chew well), a clock (eat at regular times).' },
              text: { vi: 'Bảo vệ hệ tiêu hoá: rửa tay trước khi ăn, ăn chín uống sôi, nhai kĩ, ăn đúng giờ.', en: 'Look after your digestive system: wash your hands before eating, eat cooked food and boiled water, chew well, eat at regular times.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**“Chỉ cần ăn thật nhiều đạm là khoẻ.”** Tinh bột cho năng lượng, đạm giúp lớn lên, rau quả cho vitamin, chất khoáng và chất xơ.', en: '**“Lots of protein is all you need.”** Starchy food gives energy, protein helps you grow, vegetables and fruit bring vitamins, minerals and fibre.' } },
          { type: 'callout', kind: 'warning', text: { vi: 'Đồ ăn ôi thiu, để qua đêm không đậy, rau sống chưa rửa sạch dễ gây ngộ độc. Đau bụng dữ dội hay nôn nhiều: báo ngay người lớn.', en: 'Spoiled food, food left uncovered overnight and badly washed raw vegetables can cause food poisoning. If you get a bad stomach ache or keep vomiting, tell an adult at once.' } },
          { type: 'check', question: { id: 'c-tray', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Khay trưa của Lan có cơm, cá kho, canh rau và chuối chín. Vì sao khay ăn này vẫn cân đối dù không có món thịt?', en: 'Lan\'s lunch tray has rice, braised fish, vegetable soup and a banana. Why is her tray balanced even without meat?' },
            options: [
              { text: { vi: 'Cá thay thịt trong nhóm chất đạm', en: 'Fish fills the protein group instead of meat' }, correct: true, feedback: { vi: 'Cá, trứng, đậu phụ đều thuộc nhóm chất đạm như thịt; kết hợp cùng cơm và rau quả giúp bữa ăn đủ nhóm chất.', en: 'Fish, eggs and tofu all belong to the protein group like meat; together with rice, vegetables and fruit, the meal covers every group.' } },
              { text: { vi: 'Cơm trắng đã có sẵn đủ chất đạm', en: 'White rice already has enough protein' }, feedback: { vi: 'Cơm chủ yếu cho tinh bột, chỉ có rất ít đạm. Bữa chỉ có cơm vẫn thiếu một nhóm.', en: 'Rice mainly gives starch and only a little protein. A meal of rice alone still misses a group.' } },
              { text: { vi: 'Canh rau và chuối thay được chất đạm', en: 'Vegetable soup and banana replace protein' }, feedback: { vi: 'Canh rau và chuối cho vitamin, chất khoáng, chất xơ nhưng rất ít đạm.', en: 'Vegetable soup and bananas bring vitamins, minerals and fibre but very little protein.' } }
            ],
            explain: { vi: 'Bữa ăn cân đối phối hợp đa dạng các nhóm chất; mỗi nhóm đều có nhiều món thay thế cho nhau như cá, trứng, đậu phụ hay thịt.', en: 'A balanced meal mixes diverse food groups, and each group can be filled by many options such as fish, eggs, tofu, or meat.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là tiêu hoá. Trên trái: ống tiêu hoá liền mạch. Trên phải: tuyến tiêu hoá. Giữa trái: tiêu hoá cơ học (cắt nhỏ) và hoá học (chuỗi tinh bột thành glucose). Giữa phải: lông ruột ở ruột non hấp thụ. Dưới: bữa ăn đủ chất và rửa tay.', en: 'Map: digestion in the centre. Top left: the continuous digestive tract. Top right: the digestive glands. Middle left: mechanical digestion (smaller bits) and chemical digestion (a starch chain into glucose). Middle right: villi of the small intestine absorbing. Bottom: a meal with every group, and hand washing.' },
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
          { svg: picTrays, alt: { vi: 'Khay 1 có bánh mì, trứng, rau xanh, cam; khay 2 có thịt, trứng, cá, đậu phụ.', en: 'Tray 1 with bread, egg, greens and orange; tray 2 with meat, egg, fish and tofu.' },
            text: { vi: 'Ăn đủ các nhóm chất, ăn chín uống sôi, rửa tay trước khi ăn.', en: 'Eat every food group, eat cooked food and boiled water, wash hands before eating.' } }
        ],
        links: [
          { lesson: 'c8-reactions', note: { vi: 'Con dùng dấu hiệu "có chất mới" để xét enzyme và răng.', en: 'Use the sign "a new substance forms" to judge enzymes and teeth.' } },
          { lesson: 'b8-circulation', note: { vi: 'Con xem tiếp máu chảy theo đường nào và chở những gì.', en: 'See next which way the blood flows and what it carries.' } }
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
            wrongFeedback: { vi: 'Con lần theo ống trong hình ống tiêu hoá, từ trên xuống, rồi xem đoạn nào nối vào đoạn nào.', en: 'Follow the tube in the picture of the digestive tract from the top down and see which part joins which.' },
            explain: { vi: 'Miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn. Thức ăn đi một chiều qua ống này.', en: 'Mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus. Food moves one way along this tube.' } },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Phân loại từng cơ quan tiêu hoá vào nhóm ống tiêu hoá hay tuyến tiêu hoá nằm ngoài ống.', en: 'Classify each digestive organ as part of the digestive tract or an external digestive gland.' },
            buckets: [ { id: 'tract', label: { vi: 'Ống tiêu hoá (thức ăn đi qua)', en: 'Digestive tract (food passes through)' } }, { id: 'gland', label: { vi: 'Tuyến tiêu hoá ngoài ống', en: 'Digestive gland outside the tube' } } ],
            items: [
              { text: { vi: 'Dạ dày', en: 'Stomach' }, bucket: 'tract', feedback: { vi: 'Thức ăn ở lại dạ dày vài giờ để dạ dày nhào trộn.', en: 'Food stays in the stomach for a few hours to be churned.' } },
              { text: { vi: 'Gan', en: 'Liver' }, bucket: 'gland', feedback: { vi: 'Gan tiết dịch mật đưa vào ruột non. Thức ăn không đi qua gan.', en: 'The liver makes bile for the small intestine. Food never goes through it.' } },
              { text: { vi: 'Thực quản', en: 'Oesophagus' }, bucket: 'tract', feedback: { vi: 'Thực quản là đoạn ống nối hầu với dạ dày.', en: 'The oesophagus is the tube from the pharynx to the stomach.' } },
              { text: { vi: 'Tuỵ', en: 'Pancreas' }, bucket: 'gland', feedback: { vi: 'Tuỵ nằm phía sau dạ dày, đổ dịch tuỵ vào ruột non qua ống dẫn.', en: 'The pancreas lies behind the stomach and sends its juice into the small intestine through a duct.' } },
              { text: { vi: 'Ruột già', en: 'Large intestine' }, bucket: 'tract', feedback: { vi: 'Chất bã đi qua ruột già để thành phân.', en: 'Waste passes through the large intestine to become faeces.' } },
              { text: { vi: 'Tuyến nước bọt', en: 'Salivary glands' }, bucket: 'gland', feedback: { vi: 'Tuyến nước bọt nằm quanh miệng, tiết nước bọt vào khoang miệng.', en: 'Salivary glands sit around the mouth and pour saliva into it.' } },
              { text: { vi: 'Ruột non', en: 'Small intestine' }, bucket: 'tract', feedback: { vi: 'Ruột non là đoạn ống dài nhất, nơi tiêu hoá và hấp thụ chủ yếu.', en: 'The small intestine is the longest part of the tube, where most digestion and absorption happen.' } }
            ],
            explain: { vi: 'Con chỉ cần hỏi xem thức ăn có đi qua chỗ đó không. Có là ống tiêu hoá; không, chỉ gửi dịch vào, là tuyến tiêu hoá.', en: 'Ask: does food pass through it? Yes: part of the tract. No, it only sends juice in: a digestive gland.' } },

          { id: 'p-stomach-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam nói: “Ở dạ dày, dịch vị cắt hoàn toàn cả tinh bột, protein và lipid thành chất đơn giản ngay tại chỗ.” Nam nhầm ở đâu?', en: 'Nam says: “In the stomach, gastric juice completely breaks down starch, protein, and lipid right there.” Where is he wrong?' },
            options: [
              { text: { vi: 'Dịch vị mới cắt được một phần protein', en: 'Gastric juice only cuts part of the protein' }, correct: true, feedback: { vi: 'Enzyme dịch vị chỉ bắt đầu cắt một phần protein thành chuỗi ngắn hơn; lipid và phần tinh bột còn lại chờ xuống ruột non.', en: 'Gastric juice only starts cutting protein into shorter chains; lipid and remaining starch are finished in the small intestine.' } },
              { text: { vi: 'Nam không nhầm, dịch vị cắt được cả ba', en: 'He is not wrong; gastric juice cuts all three' }, feedback: { vi: 'Mỗi enzyme thường chỉ hợp với một loại chất. Con nhớ lại miếng bơ: nó bắt đầu bị cắt ở đâu?', en: 'Each enzyme usually fits one kind of substance. Think of the piece of butter: where did cutting start?' } },
              { text: { vi: 'Cả ba chất đã được cắt xong ở miệng', en: 'All three were already finished in the mouth' }, feedback: { vi: 'Ở miệng mới chỉ có một phần tinh bột bị cắt thành maltose. Protein và lipid chưa đổi gì.', en: 'In the mouth only part of the starch becomes maltose. Protein and lipid have not changed at all.' } },
              { text: { vi: 'Dạ dày chỉ chứa, không tiết ra enzyme', en: 'The stomach only stores and makes no enzyme' }, feedback: { vi: 'Thành dạ dày có tuyến vị, và dịch vị do tuyến này tiết ra có enzyme.', en: 'The stomach wall has gastric glands, and the juice they make contains an enzyme.' } }
            ],
            explain: { vi: 'Dạ dày co bóp nhào trộn và mới bắt đầu cắt một phần protein; cả ba nhóm chất đều tiêu hoá hoàn toàn ở ruột non.', en: 'The stomach churns food and only begins cutting protein; all three main nutrients finish digestion in the small intestine.' } },

          { id: 'p-bile', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu ống dẫn mật bị tắc, dịch mật không xuống được ruột non, chất nào sẽ khó tiêu hoá nhất?', en: 'If the bile duct is blocked and bile cannot reach the small intestine, which nutrient will be hardest to digest?' },
            options: [
              { text: { vi: 'Lipid', en: 'Lipid' }, correct: true, feedback: { vi: 'Không có mật, dầu mỡ đọng thành giọt to, enzyme khó tiếp xúc để cắt.', en: 'Without bile, fat stays in big drops and the enzymes can hardly reach it to cut it.' } },
              { text: { vi: 'Tinh bột', en: 'Starch' }, feedback: { vi: 'Dịch mật không có enzyme. Dịch tuỵ và dịch ruột vẫn cắt được tinh bột.', en: 'Bile has no enzymes. Starch is still cut by pancreatic and intestinal juice.' } },
              { text: { vi: 'Protein', en: 'Protein' }, feedback: { vi: 'Dịch vị, dịch tuỵ và dịch ruột cắt protein, không cần dịch mật.', en: 'Protein is cut by gastric, pancreatic and intestinal juice; bile is not needed.' } },
              { text: { vi: 'Chất xơ', en: 'Fibre' }, feedback: { vi: 'Cơ thể người không cắt được chất xơ, kể cả khi có mật.', en: 'The human body cannot cut fibre at all, even with bile.' } }
            ],
            explain: { vi: 'Dịch mật không có enzyme nhưng giúp chia lipid thành giọt nhỏ, để enzyme của dịch tuỵ và dịch ruột cắt dễ hơn.', en: 'Bile has no enzymes, but it breaks lipid into small droplets so pancreatic and intestinal enzymes can cut it more easily.' } },

          { id: 'p-smooth', type: 'mcq', kind: 'what-if',
            figure: { svg: picSmoothGut, alt: { vi: 'Hai đoạn ruột dài bằng nhau, một đoạn có lông ruột, một đoạn trơn phẳng.', en: 'Two pieces of gut of the same length, one with villi and one smooth.' },
              caption: { vi: 'Hai đoạn ruột dài bằng nhau.', en: 'Two pieces of gut of the same length.' } },
            prompt: { vi: 'Giả sử ruột non vẫn dài như cũ, nhưng thành trong trơn phẳng hoàn toàn, không có nếp gấp và lông ruột. Việc hấp thụ chất dinh dưỡng đổi thế nào?', en: 'Suppose the small intestine kept its length, but its inner wall were completely smooth with no folds or villi. How would absorption change?' },
            options: [
              { text: { vi: 'Hấp thụ giảm mạnh vì diện tích tiếp xúc bị thu nhỏ', en: 'Absorption drops sharply as surface area shrinks' }, correct: true,
                feedback: { vi: 'Nếp gấp và hàng triệu lông ruột làm diện tích tiếp xúc tăng gấp nhiều lần. Mất chúng, rất ít chất dinh dưỡng kịp thấm vào máu.', en: 'Folds and millions of villi multiply surface area. Without them, far fewer nutrients can pass into the blood in time.' } },
              { text: { vi: 'Hấp thụ nhanh hơn vì thức ăn trôi qua không bị vướng', en: 'Absorption speeds up as food slides past smoothly' },
                feedback: { vi: 'Trôi nhanh thì chất dinh dưỡng ở cạnh thành ruột ít thời gian hơn. Như vậy có lợi cho việc thấm qua không?', en: 'Sliding fast leaves nutrients less time beside the gut wall. Does that help them pass through?' } },
              { text: { vi: 'Hấp thụ giữ nguyên vì chiều dài ruột non không đổi', en: 'Absorption stays unchanged since length stays the same' },
                feedback: { vi: 'Dài bằng nhau chưa chắc mặt trong đã rộng bằng nhau. Con so lại hai đoạn ruột trong hình.', en: 'Equal length does not mean equal inner surface. Compare the two pieces of gut in the picture again.' } }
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
            wrongFeedback: { vi: 'Con đếm lại từng cơ quan thức ăn đi qua trên hình ống tiêu hoá từ miệng tới hậu môn.', en: 'Count each organ food passes through on the tract diagram from mouth to anus.' },
            explain: { vi: 'Miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn: 7 phần.', en: 'Mouth, pharynx, oesophagus, stomach, small intestine, large intestine, anus: 7 parts.' } },

          { id: 'p-fibre', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu một bạn gần như không ăn rau, quả trong nhiều tuần, điều gì dễ xảy ra nhất?', en: 'If someone eats almost no vegetables or fruit for weeks, what is most likely to happen?' },
            options: [
              { text: { vi: 'Thiếu chất xơ và vitamin, dễ bị táo bón hơn', en: 'Too little fibre and vitamins; constipation is likely' }, correct: true, feedback: { vi: 'Chất xơ giúp ruột già tạo phân mềm, dễ đi. Rau quả còn cho vitamin và chất khoáng.', en: 'Fibre helps the large intestine make soft faeces. Vegetables and fruit also give vitamins and minerals.' } },
              { text: { vi: 'Không sao vì chất xơ vốn không bị cắt', en: 'No problem at all since fibre is never digested' }, feedback: { vi: 'Không bị cắt chưa phải là vô ích. Con nghĩ xem chất xơ đi tiếp tới đoạn ruột nào và làm gì ở đó.', en: 'Not being cut does not mean useless. Think about which part of the gut fibre reaches next and what it does there.' } },
              { text: { vi: 'Ruột non ngừng hấp thụ glucose và amino acid', en: 'The small intestine stops absorbing glucose and amino acids' }, feedback: { vi: 'Ruột non vẫn hấp thụ glucose, amino acid từ cơm, thịt như thường. Con tìm thứ mà rau, quả có nhiều còn cơm, thịt có ít.', en: 'The small intestine still absorbs glucose and amino acids from rice and meat as usual. Look for what greens and fruit have plenty of and rice and meat lack.' } }
            ],
            explain: { vi: 'Chất xơ không vào máu nhưng giúp ruột làm việc tốt. Vì thế rau quả là một tầng quan trọng của tháp dinh dưỡng.', en: 'Fibre never enters the blood, yet it helps the gut work. That is why vegetables and fruit are a key level of the food pyramid.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Những gì con biết về hệ tiêu hoá giúp con ăn uống đúng cách ở nhà và ở trường.', en: 'What you know about the digestive system helps you eat well at home and at school.' },
        questions: [
          { id: 'a-chew', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao nên nhai kĩ, không nuốt vội?', en: 'Why should you chew well and not gulp your food?' },
            options: [
              { text: { vi: 'Thức ăn nhỏ ra giúp enzyme tiếp xúc cắt dễ hơn', en: 'Smaller food pieces let enzymes break them down faster' }, correct: true, feedback: { vi: 'Mẩu nhỏ có tổng bề mặt lớn hơn, enzyme tiếp xúc được nhiều hơn, tiêu hoá hoá học nhanh hơn.', en: 'Small bits have more surface in total, so enzymes reach more of the food and chemical digestion is faster.' } },
              { text: { vi: 'Nhai thật lâu thì cơm biến hết thành glucose', en: 'Long chewing turns all the rice straight into glucose' }, feedback: { vi: 'Ở miệng chỉ một phần tinh bột bị cắt thành đường đôi maltose. Glucose chủ yếu tạo ra ở ruột non.', en: 'In the mouth only part of the starch turns into maltose. Glucose is made mostly in the small intestine.' } },
              { text: { vi: 'Nhai kĩ thì ruột non không phải tiêu hoá nữa', en: 'Chewing well means the small intestine does nothing' }, feedback: { vi: 'Ruột non vẫn phải cắt xong protein, lipid, tinh bột rồi hấp thụ. Nhai kĩ chỉ giúp ruột non làm việc nhẹ nhàng hơn.', en: 'The small intestine still has to finish protein, lipid and starch and absorb them. Chewing only makes its job easier.' } }
            ],
            explain: { vi: 'Tiêu hoá cơ học giúp tiêu hoá hoá học: thức ăn nghiền nhỏ trước rồi enzyme cắt sau.', en: 'Mechanical digestion helps chemical digestion: break it up first, then enzymes cut it.' } },

          { id: 'a-minh', type: 'mcq', kind: 'real-world',
            figure: { svg: picMinh, alt: { vi: 'Khay của Minh: bát cơm, đĩa thịt rang, trứng rán và một lon nước ngọt.', en: 'Minh\'s tray: a bowl of rice, fried pork, a fried egg and a can of fizzy drink.' } },
            prompt: { vi: 'Khay của Minh có cơm, thịt rang, trứng rán và nước ngọt. Minh nên bổ sung và điều chỉnh thế nào để cân đối hơn?', en: 'Minh\'s tray has rice, fried pork, a fried egg and a fizzy drink. How could he balance it better?' },
            options: [
              { text: { vi: 'Thêm rau quả, đổi nước ngọt thành nước lọc', en: 'Add vegetables or fruit; swap the fizzy drink for water' }, correct: true, feedback: { vi: 'Khay đang thiếu rau quả và có đồ uống nhiều đường. Bổ sung rau quả và chọn nước lọc giúp đủ nhóm chất hơn.', en: 'The tray lacks vegetables or fruit and includes a sugary drink. Adding vegetables or fruit and choosing water balances the groups.' } },
              { text: { vi: 'Thêm một đĩa thịt kho cho nhiều chất đạm', en: 'Add a plate of braised pork for even more protein' }, feedback: { vi: 'Khay đã có hai món đạm rồi. Con đếm xem nhóm chính nào chưa có món nào.', en: 'There are already two protein dishes. Check which main group has no dish yet.' } },
              { text: { vi: 'Bỏ cơm ra, vì bữa ăn không cần tinh bột', en: 'Take the rice away, as a meal needs no starchy food' }, feedback: { vi: 'Tinh bột là nguồn năng lượng chính, ở tầng rộng nhất của tháp dinh dưỡng.', en: 'Starch is the main source of energy, the widest level of the food pyramid.' } }
            ],
            explain: { vi: 'Xem khay có đủ tinh bột, chất đạm, rau quả chưa, rồi chọn đồ uống ít đường như nước lọc.', en: 'Check for starchy food, protein food and vegetables or fruit, and choose low-sugar drinks like water.' } },

          { id: 'a-reaction', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Nối với bài phản ứng hoá học: vì sao enzyme cắt tinh bột là biến đổi hoá học, còn răng nhai cơm thì không?', en: 'Link to the chemical reactions lesson: why is enzymes cutting starch a chemical change, while teeth chewing rice is not?' },
            options: [
              { text: { vi: 'Enzyme tạo ra chất khác là đường', en: 'Enzymes make a different substance, sugar' }, correct: true, feedback: { vi: 'Glucose là chất khác hẳn tinh bột vì tan trong nước và có vị ngọt. Có chất mới tạo ra nên đây là biến đổi hoá học.', en: 'Glucose is quite different from starch: it dissolves and tastes sweet. A new substance means a chemical change.' } },
              { text: { vi: 'Enzyme cắt cơm thành mẩu nhỏ hơn răng', en: 'Enzymes cut rice into smaller bits than teeth' }, feedback: { vi: 'Mẩu nhỏ đến đâu mà vẫn là cơm thì vẫn là biến đổi vật lí.', en: 'However small the bits, if they are still rice, it is a physical change.' } },
              { text: { vi: 'Enzyme làm tinh bột tan vào nước bọt', en: 'Enzymes make the starch dissolve in saliva' }, feedback: { vi: 'Hoà tan thì chất vẫn giữ nguyên, như muối tan trong canh. Con thử hỏi: thứ thu được có còn là tinh bột không?', en: 'When something dissolves it stays the same substance, like salt in soup. Ask yourself: is what you get still starch?' } }
            ],
            explain: { vi: 'Tiêu hoá cơ học là biến đổi vật lí, còn tiêu hoá hoá học là biến đổi hoá học vì có chất mới tạo thành.', en: 'Mechanical digestion is a physical change; chemical digestion is a chemical change, because new substances form.' } },

          { id: 'a-boil', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Vì sao nên ăn chín, uống nước đã đun sôi?', en: 'Why should you eat cooked food and drink boiled water?' },
            options: [
              { text: { vi: 'Nhiệt diệt phần lớn vi khuẩn, trứng giun sán', en: 'Heat kills most germs and parasite eggs' }, correct: true, feedback: { vi: 'Vi khuẩn, giun sán trong đồ sống, nước lã dễ gây tiêu chảy, ngộ độc. Đun sôi, nấu chín diệt phần lớn mầm bệnh.', en: 'Germs and worms in raw food or unboiled water can cause diarrhoea and poisoning. Boiling and cooking kill most of them.' } },
              { text: { vi: 'Đồ chín luôn nhiều chất dinh dưỡng hơn đồ sống', en: 'Cooked food always has more nutrients than raw' }, feedback: { vi: 'Nấu chín không thêm chất dinh dưỡng, có khi còn làm mất bớt vitamin.', en: 'Cooking adds no nutrients and can even lose some vitamins.' } },
              { text: { vi: 'Nước sôi giúp enzyme ở ruột non làm việc nhanh', en: 'Boiled water speeds up gut enzymes' }, feedback: { vi: 'Nước nguội rồi con mới uống, nên nó không làm enzyme chạy nhanh hơn.', en: 'You drink the water once it has cooled, so it does not speed up enzymes.' } }
            ],
            explain: { vi: 'Ăn chín, uống sôi, rửa tay trước khi ăn giúp hạn chế mầm bệnh vào ống tiêu hoá.', en: 'Cooked food, boiled water and clean hands help stop germs from entering the digestive tract.' } },

          { id: 'a-to-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picGutToLeg, alt: { vi: 'Ruột non có glucose, mũi tên có dấu hỏi, và cơ ở chân.', en: 'The small intestine with glucose, an arrow with a question mark, and a leg muscle.' } },
            prompt: { vi: 'Nối với bài tuần hoàn: sau bữa cơm, glucose từ ruột non tới tế bào cơ ở chân bằng đường nào?', en: 'Link to the circulation lesson: after a meal, how does glucose get from the small intestine to the muscle cells in your leg?' },
            options: [
              { text: { vi: 'Thấm qua lông ruột vào máu, rồi theo máu tới cơ', en: 'Through the villi into the blood, then with the blood to the muscle' }, correct: true, feedback: { vi: 'Ruột non cắt tinh bột thành glucose và hấp thụ qua lông ruột vào mao mạch, rồi hệ tuần hoàn đưa đi khắp cơ thể.', en: 'The small intestine cuts starch into glucose and absorbs it through villi into capillaries, then circulation delivers it.' } },
              { text: { vi: 'Đi hết ruột già rồi thấm thẳng sang cơ chân', en: 'Along the large intestine, then straight into the leg muscle' }, feedback: { vi: 'Ruột nằm trong bụng, không chạm tới cơ chân. Glucose cần có thứ gì chở đi xa.', en: 'The intestines lie in the belly and do not touch the leg muscles. Something has to carry glucose that far.' } },
              { text: { vi: 'Theo các mẩu cơm nhỏ trôi trong máu xuống chân', en: 'Inside tiny bits of rice that float in the blood to the leg' }, feedback: { vi: 'Mảnh cơm quá to, không qua được thành ruột.', en: 'Bits of rice are too big to cross the gut wall.' } }
            ],
            explain: { vi: 'Hệ tiêu hoá biến thức ăn thành chất nhỏ và hấp thụ ở ruột non, còn hệ tuần hoàn chở chất đó tới từng tế bào.', en: 'Digestion breaks food down and absorbs it in the small intestine; circulation carries those nutrients to every cell.' } }
        ],
        mission: { vi: 'Rửa tay sạch, rồi lấy một miếng cơm trắng nhỏ, nhai thật kĩ khoảng một phút mới nuốt. Vị cơm thay đổi thế nào? Con giải thích bằng enzyme trong nước bọt tạo đường maltose. Tối nay, con xem bữa cơm nhà mình đã đủ các tầng của tháp dinh dưỡng chưa.', en: 'Wash your hands, then chew a small mouthful of plain rice for about a minute before swallowing. How does the taste change? Explain it with saliva enzymes turning starch into maltose. Tonight, check whether your family dinner covers the food pyramid levels.' }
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
            back: { vi: 'Cơ học làm nhỏ, chất giữ nguyên (răng nhai). Hoá học dùng enzyme tạo chất mới (tinh bột thành đường maltose/glucose).', en: 'Mechanical makes food smaller, same substance (chewing). Chemical uses enzymes to make new substances (starch into maltose/glucose).' } },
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
   "vi": "Một đĩa trắng đựng rau xanh xào bóng dầu, đặt trên bàn gỗ.",
   "en": "A white plate of green stir-fried vegetables, shiny with oil, on a wooden table."
  }
 },
 {
  "q": "c-tray",
  "img": "balanced-lunch-tray",
  "h": 225,
  "alt": {
   "vi": "Một khay xám có bát cơm trắng, đĩa cá, bát canh rau xanh và một quả chuối vàng.",
   "en": "A grey tray with a bowl of white rice, a fish on a plate, a bowl of green vegetable soup and a yellow banana."
  }
 },
 {
  "q": "a-chew",
  "img": "student-eating-rice",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh ngồi ở bàn gỗ, cầm đũa ăn một bát cơm trắng.",
   "en": "A student at a wooden table eating a bowl of white rice with chopsticks."
  }
 },
 {
  "q": "a-boil",
  "img": "boiled-water-cooked-food",
  "h": 225,
  "alt": {
   "vi": "Một ấm đun nước màu xám, một cốc nước và một chiếc nồi có nắp đậy.",
   "en": "A grey kettle, a glass of water and a cooking pot with its lid on."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
