/* [Opus] b8-digestion widgets (KHTN 8, Chương VII): "b8-digestion/food-journey".
 *
 * Version 9: four games, guess first and only then see the result (where cutting starts; where a substance goes from the small
 * intestine; what happens when a part is missing; is this tray balanced). Only the first guess of a case counts.
 * Kept out of the lab because later questions ask for it: that saliva does the cutting (c-revise-starch), bile (c-liver, c-oil, p-bile),
 * a gut without villi (p-smooth), constipation (p-fibre), a tray without vegetables or with a sweet drink (a-minh), glucose on its way (a-to-circulation).
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b8-digestion/food-journey'].model
 *   ROUTE (7 organs of the tract, in order), ORGAN names, GLANDS ({ id, pours, outside, enzyme }), NUTRIENTS, FOODS, DISHES
 *   route()                -> copy of ROUTE
 *   next(place)            -> the place after `place` ('plate' -> 'mouth', ..., 'anus' -> null)
 *   inTract(part)          -> true for the 7 organs of the tract, false for glands (liver, pancreas...)
 *   gland(id), juiceAt(organ) -> gland ids whose juice works in that organ
 *   digestAt(nutrient)     -> { start, end } organ where chemical digestion starts / is finished (fibre: nulls)
 *   stateAt(nutrient, place) -> 'whole' | 'partial' | 'small' | 'absorbed'
 *   products(nutrient)     -> Bi name of the simplest units
 *   balanced(tray)         -> { ok, groups: {carb, protein, veg, fat, sweet}, missing: [...], limit: [...] }
 *   draw                   -> string drawing kit shared with lesson.js (body, icons, molecules)
 * Picture classes (tests count them): "organ organ-<id>" every organ / gland shape, "bolus" the food ball,
 *   "glu" one glucose unit (hexagon), "aa" one amino acid (circle), "gly" one glycerol bar, "fa" one fatty acid tail,
 *   "fib" one fibre strand, "villus" one villus, "dish dish-<id>" one dish on a tray.
 * Drawing convention: the body is seen FROM THE FRONT, so the person's right side (liver, appendix side) is on the
 * LEFT of the picture and the stomach is on the RIGHT of the picture.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- data */
  var ROUTE = ['mouth', 'pharynx', 'esophagus', 'stomach', 'small', 'large', 'anus'];
  var ORGAN = {
    plate: { vi: 'Trên đĩa', en: 'On the plate' },
    mouth: { vi: 'Miệng', en: 'Mouth' },
    pharynx: { vi: 'Hầu', en: 'Pharynx' },
    esophagus: { vi: 'Thực quản', en: 'Oesophagus' },
    stomach: { vi: 'Dạ dày', en: 'Stomach' },
    small: { vi: 'Ruột non', en: 'Small intestine' },
    large: { vi: 'Ruột già', en: 'Large intestine' },
    anus: { vi: 'Hậu môn', en: 'Anus' }
  };
  /* outside: the gland sits outside the tube and sends its juice in through a duct */
  var GLANDS = [
    { id: 'salivary', pours: 'mouth', outside: true, enzyme: true, name: { vi: 'Tuyến nước bọt', en: 'Salivary glands' }, juice: { vi: 'nước bọt', en: 'saliva' } },
    { id: 'gastric', pours: 'stomach', outside: false, enzyme: true, name: { vi: 'Tuyến vị', en: 'Gastric glands' }, juice: { vi: 'dịch vị', en: 'gastric juice' } },
    { id: 'liver', pours: 'small', outside: true, enzyme: false, name: { vi: 'Gan', en: 'Liver' }, juice: { vi: 'dịch mật', en: 'bile' } },
    { id: 'pancreas', pours: 'small', outside: true, enzyme: true, name: { vi: 'Tuỵ', en: 'Pancreas' }, juice: { vi: 'dịch tuỵ', en: 'pancreatic juice' } },
    { id: 'intestinal', pours: 'small', outside: false, enzyme: true, name: { vi: 'Tuyến ruột', en: 'Intestinal glands' }, juice: { vi: 'dịch ruột', en: 'intestinal juice' } }
  ];
  var NUTRIENTS = {
    starch: { start: 'mouth', end: 'small', name: { vi: 'tinh bột', en: 'starch' }, product: { vi: 'glucose', en: 'glucose' } },
    protein: { start: 'stomach', end: 'small', name: { vi: 'protein', en: 'protein' }, product: { vi: 'amino acid', en: 'amino acids' } },
    lipid: { start: 'small', end: 'small', name: { vi: 'lipid', en: 'lipid (fat)' }, product: { vi: 'glycerol và acid béo', en: 'glycerol and fatty acids' } },
    fibre: { start: null, end: null, name: { vi: 'chất xơ', en: 'fibre' }, product: null }
  };
  var FOODS = [
    { id: 'rice', nutrient: 'starch', name: { vi: 'Cơm', en: 'Rice' } },
    { id: 'meat', nutrient: 'protein', name: { vi: 'Thịt nạc', en: 'Lean meat' } },
    { id: 'oil', nutrient: 'lipid', name: { vi: 'Dầu ăn', en: 'Cooking oil' } },
    { id: 'veg', nutrient: 'fibre', name: { vi: 'Rau xanh', en: 'Greens' } }
  ];
  var DISHES = [
    { id: 'rice', group: 'carb', name: { vi: 'Cơm', en: 'Rice' } },
    { id: 'bread', group: 'carb', name: { vi: 'Bánh mì', en: 'Bread' } },
    { id: 'potato', group: 'carb', name: { vi: 'Khoai lang', en: 'Sweet potato' } },
    { id: 'meat', group: 'protein', name: { vi: 'Thịt', en: 'Meat' } },
    { id: 'fish', group: 'protein', name: { vi: 'Cá', en: 'Fish' } },
    { id: 'egg', group: 'protein', name: { vi: 'Trứng', en: 'Egg' } },
    { id: 'tofu', group: 'protein', name: { vi: 'Đậu phụ', en: 'Tofu' } },
    { id: 'greens', group: 'veg', name: { vi: 'Rau xanh', en: 'Greens' } },
    { id: 'banana', group: 'veg', name: { vi: 'Chuối', en: 'Banana' } },
    { id: 'fries', group: 'fat', name: { vi: 'Đồ chiên', en: 'Fried food' } },
    { id: 'soda', group: 'sweet', name: { vi: 'Nước ngọt', en: 'Fizzy drink' } }
  ];
  var GROUP = {
    carb: { vi: 'tinh bột', en: 'starchy food' },
    protein: { vi: 'chất đạm', en: 'protein food' },
    veg: { vi: 'rau, quả', en: 'vegetables, fruit' },
    fat: { vi: 'dầu mỡ', en: 'fats' },
    sweet: { vi: 'đồ ngọt', en: 'sweet things' }
  };
  var TRAY_MAX = 5;

  /* ---------------------------------------------------------------- model */
  var model = {
    ROUTE: ROUTE, ORGAN: ORGAN, GLANDS: GLANDS, NUTRIENTS: NUTRIENTS, FOODS: FOODS, DISHES: DISHES, GROUP: GROUP, TRAY_MAX: TRAY_MAX,
    route: function () { return ROUTE.slice(); },
    /** The next place along the tract: 'plate' -> 'mouth' ... 'large' -> 'anus' -> null. Unknown -> null. */
    next: function (place) {
      if (place === 'plate') return ROUTE[0];
      var i = ROUTE.indexOf(place);
      return i >= 0 && i < ROUTE.length - 1 ? ROUTE[i + 1] : null;
    },
    /** Is this a part of the tube food passes through? (glands are not) */
    inTract: function (part) { return ROUTE.indexOf(part) >= 0; },
    gland: function (id) { return GLANDS.filter(function (g) { return g.id === id; })[0] || null; },
    /** ids of the glands whose juice works in `organ` */
    juiceAt: function (organ) { return GLANDS.filter(function (g) { return g.pours === organ; }).map(function (g) { return g.id; }); },
    /** where chemical digestion of a nutrient starts and where it is finished */
    digestAt: function (n) {
      var s = NUTRIENTS[n];
      if (!s) return null;
      return { start: s.start, end: s.end };
    },
    /** state of a nutrient when the food is at `place` ('plate' or an organ of ROUTE) */
    stateAt: function (n, place) {
      var s = NUTRIENTS[n], i = place === 'plate' ? -1 : ROUTE.indexOf(place);
      if (!s || (i < 0 && place !== 'plate')) return null;
      if (!s.start) return 'whole';                       // fibre: our enzymes cannot cut it
      var a = ROUTE.indexOf(s.start), b = ROUTE.indexOf(s.end);
      if (i < a) return 'whole';
      if (i < b) return 'partial';
      if (i === b) return 'small';
      return 'absorbed';
    },
    products: function (n) { return NUTRIENTS[n] ? NUTRIENTS[n].product : null; },
    dish: function (id) { return DISHES.filter(function (d) { return d.id === id; })[0] || null; },
    /** A balanced lunch tray: starchy food + protein food + vegetables/fruit; at most one fried dish; no sweet drink;
     *  no group 3 times or more (e.g. only meat, fish and egg). */
    balanced: function (tray) {
      var g = { carb: 0, protein: 0, veg: 0, fat: 0, sweet: 0 }, missing = [], limit = [];
      (tray || []).forEach(function (id) { var d = model.dish(id); if (!d) throw new Error('unknown dish ' + id); g[d.group]++; });
      ['carb', 'protein', 'veg'].forEach(function (k) { if (!g[k]) missing.push(k); });
      if (g.fat > 1) limit.push('fat');
      if (g.sweet > 0) limit.push('sweet');
      ['carb', 'protein', 'veg'].forEach(function (k) { if (g[k] >= 3) limit.push('too-much-' + k); });
      return { ok: !missing.length && !limit.length && (tray || []).length <= TRAY_MAX, groups: g, missing: missing, limit: limit };
    }
  };

  /* ---------------------------------------------------------------- drawing kit (strings) */
  var INK = '#1e293b', HL = '#facc15';
  var C = {
    skin: '#fff7ed', skinLine: '#d6b48f', mouth: '#f472b6', mouthLine: '#9d174d', tube: '#fbcfe8', tubeLine: '#9d174d',
    stomach: '#f9a8d4', stomachLine: '#9d174d', small: '#fda4af', smallLine: '#be123c', large: '#f3c98b', largeLine: '#92400e',
    liver: '#c8643b', liverLine: '#7c2d12', gall: '#86efac', gallLine: '#15803d', pancreas: '#fde68a', pancreasLine: '#a16207',
    saliva: '#c4b5fd', salivaLine: '#6d28d9', blood: '#dc2626', lymph: '#eab308'
  };
  function n1(v) { return +(+v).toFixed(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /** bilingual label, same markup as KL.svg.t */
  function T(x, y, vi, en, size, fill, anchor, weight) {
    var a = ' x="' + x + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '" font-weight="' + (weight || 800) + '"';
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }
  function arrow(x1, y1, x2, y2, color, width) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path class="arrow" d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + ' M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + n1(x2) + ',' + n1(y2) +
      ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || '#64748b') + '" stroke-width="' + (width || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function g(tx, ty, k, inner) { return '<g transform="translate(' + n1(tx) + ' ' + n1(ty) + ') scale(' + k + ')">' + inner + '</g>'; }

  /* ---- the body, base frame: x 94..306, y 6..440, centre line x = 200 ---- */
  var TORSO = 'M182,106 C150,108 112,110 98,128 L94,250 C94,330 102,400 122,440 L278,440 C298,400 306,330 306,250 L302,128 C288,110 250,108 218,106 Z';
  var P = {
    pharynx: 'M200,70 L200,100',
    esophagus: 'M200,100 L200,152 Q201,180 213,194',
    stomach: 'M211,194 C224,180 262,180 278,204 C294,234 272,270 238,272 C216,273 200,265 190,257 L186,249 C198,251 212,252 226,246 C242,238 244,216 232,208 C224,203 215,202 211,194 Z',
    small: 'M188,252 C171,252 160,258 160,270 C160,284 170,291 186,291 L230,291 Q244,291 244,303 L244,326 L160,326 A7,7 0 0 0 160,340 L244,340 A7,7 0 0 1 244,354 L160,354 A7,7 0 0 0 160,368 L244,368 A7,7 0 0 1 244,382 L146,382',
    large: 'M134,402 L134,318 Q134,306 146,306 L258,306 Q270,306 270,318 L270,384 Q270,404 250,405 L220,406 Q207,407 207,418 L207,428',
    liver: 'M104,196 Q140,170 208,184 Q216,190 207,199 Q182,216 158,236 Q128,254 110,240 Q98,220 104,196 Z',
    pancreas: 'M170,268 Q172,284 190,284 L262,277 Q273,271 265,264 Q232,262 200,266 Q186,262 177,262 Q168,262 170,268 Z',
    bile: 'M163,253 Q167,262 160,268'
  };
  /* where the food ball sits in each place, and good label targets */
  var SPOT = { plate: null, mouth: [200, 62], pharynx: [200, 86], esophagus: [200, 140], stomach: [250, 230], small: [202, 354], large: [270, 350], anus: [207, 428] };
  var PIN = {
    mouth: [212, 62], pharynx: [204, 86], esophagus: [204, 140], stomach: [278, 226], small: [244, 347], large: [134, 350], anus: [207, 434],
    liver: [120, 214], gall: [154, 246], pancreas: [252, 278], salivary: [231, 58], gastric: [262, 238], intestinal: [222, 361]
  };
  function tube(d, w, fill, line, cls) {
    return '<g class="' + cls + '"><path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (w + 5) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function glowPath(d, w) { return '<path class="glow" d="' + d + '" fill="none" stroke="' + HL + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>'; }
  /**
   * The whole body with the digestive system, base frame (x 94..306, y 6..440).
   * o.hl: id to light up (an organ of ROUTE or 'liver' | 'pancreas' | 'salivary' | 'gall'); o.glands (default true);
   * o.fade: draw the tube pale (to make the glands stand out); o.dots: gland dots in the stomach and small intestine wall;
   * o.bolus: place of the food ball.
   */
  function body(o) {
    o = o || {};
    var hl = o.hl, glands = o.glands !== false, op = o.fade ? ' opacity="0.35"' : '', s = '';
    s += '<path d="' + TORSO + '" fill="' + C.skin + '" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<rect x="184" y="74" width="32" height="36" fill="' + C.skin + '"/><path d="M184,76 L184,108 M216,76 L216,108" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<ellipse cx="200" cy="44" rx="34" ry="38" fill="' + C.skin + '" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<circle cx="188" cy="36" r="3" fill="' + INK + '"/><circle cx="212" cy="36" r="3" fill="' + INK + '"/>';
    if (glands) {
      if (hl === 'pancreas') s += glowPath(P.pancreas, 12);
      s += '<path class="organ organ-pancreas" d="' + P.pancreas + '" fill="' + C.pancreas + '" stroke="' + C.pancreasLine + '" stroke-width="2.5"/>';
    }
    s += '<g' + op + '>';
    if (hl === 'small') s += glowPath(P.small, 22);
    s += tube(P.small, 10, C.small, C.smallLine, 'organ organ-small');
    if (hl === 'large') s += glowPath(P.large, 32);
    s += tube(P.large, 20, C.large, C.largeLine, 'organ organ-large');
    if (hl === 'stomach') s += glowPath(P.stomach, 12);
    s += '<path class="organ organ-stomach" d="' + P.stomach + '" fill="' + C.stomach + '" stroke="' + C.stomachLine + '" stroke-width="3"/>';
    s += '</g>';
    if (o.dots) {
      [[236, 192], [262, 200], [272, 222], [266, 248], [244, 262], [218, 262]].forEach(function (p) { s += '<circle class="dot-gastric" cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#7c3aed"/>'; });
      [[176, 326], [212, 326], [196, 340], [228, 354], [180, 354], [210, 368]].forEach(function (p) { s += '<circle class="dot-intestinal" cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#7c3aed"/>'; });
    }
    if (glands) {
      if (hl === 'liver') s += glowPath(P.liver, 12);
      s += '<path class="organ organ-liver" d="' + P.liver + '" fill="' + C.liver + '" stroke="' + C.liverLine + '" stroke-width="3"/>';
      if (hl === 'gall') s += '<ellipse cx="158" cy="245" rx="12" ry="16" transform="rotate(-25 158 245)" fill="' + HL + '"/>';
      s += '<ellipse class="organ organ-gall" cx="158" cy="245" rx="7" ry="11" transform="rotate(-25 158 245)" fill="' + C.gall + '" stroke="' + C.gallLine + '" stroke-width="2.5"/>' +
        '<path d="' + P.bile + '" fill="none" stroke="' + C.gallLine + '" stroke-width="3" stroke-linecap="round"/>';
    }
    s += '<g' + op + '>';
    if (hl === 'esophagus') s += glowPath(P.esophagus, 22);
    s += tube(P.esophagus, 9, C.tube, C.tubeLine, 'organ organ-esophagus');
    if (hl === 'pharynx') s += glowPath(P.pharynx, 22);
    s += tube(P.pharynx, 11, C.tube, C.tubeLine, 'organ organ-pharynx');
    if (hl === 'mouth') s += '<ellipse cx="200" cy="62" rx="19" ry="12" fill="' + HL + '"/>';
    s += '<ellipse class="organ organ-mouth" cx="200" cy="62" rx="13" ry="7" fill="' + C.mouth + '" stroke="' + C.mouthLine + '" stroke-width="2.5"/>';
    if (hl === 'anus') s += '<ellipse cx="207" cy="433" rx="15" ry="10" fill="' + HL + '"/>';
    s += '<ellipse class="organ organ-anus" cx="207" cy="433" rx="8" ry="5" fill="#7c2d12" stroke="#451a03" stroke-width="2"/>';
    s += '</g>';
    if (glands) {
      if (hl === 'salivary') s += '<ellipse cx="169" cy="58" rx="12" ry="15" fill="' + HL + '"/><ellipse cx="231" cy="58" rx="12" ry="15" fill="' + HL + '"/>';
      [[169, 58, 7, 10], [231, 58, 7, 10], [186, 77, 6, 4], [214, 77, 6, 4]].forEach(function (p) {
        s += '<ellipse class="organ organ-salivary" cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + C.saliva + '" stroke="' + C.salivaLine + '" stroke-width="2"/>';
      });
    }
    if (o.bolus && SPOT[o.bolus]) s += '<circle class="bolus" cx="' + SPOT[o.bolus][0] + '" cy="' + SPOT[o.bolus][1] + '" r="8" fill="#fde047" stroke="#a16207" stroke-width="3"/>';
    return s;
  }

  /* ---- food icons, centred on (0,0), about 56 units across ---- */
  var ICON = {
    rice: '<path d="M-26,0 L26,0 Q24,24 0,26 Q-24,24 -26,0 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5"/><path d="M-24,0 Q-22,-20 0,-22 Q22,-20 24,0 Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M-12,-8 l4,-2 M-2,-14 l4,-1 M8,-6 l4,-2 M-6,-4 l4,1" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>',
    bread: '<path d="M-30,6 Q-28,-12 0,-13 Q28,-12 30,6 Q28,13 0,13 Q-28,13 -30,6 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><path d="M-14,-6 l-6,10 M0,-7 l-6,10 M14,-6 l-6,10" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>',
    potato: '<ellipse rx="28" ry="13" transform="rotate(-15)" fill="#a21caf" stroke="#581c87" stroke-width="2.5"/><path d="M-10,-2 l3,1 M8,-6 l3,1 M2,6 l3,1" stroke="#581c87" stroke-width="2" stroke-linecap="round"/>',
    meat: '<path d="M-26,-8 Q-20,-20 4,-18 Q26,-16 26,2 Q24,18 0,18 Q-24,18 -26,-8 Z" fill="#f87171" stroke="#991b1b" stroke-width="2.5"/><path d="M-14,-4 Q2,-12 16,-2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
    fish: '<path d="M14,0 L30,-12 L30,12 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><path d="M-26,0 Q-6,-17 18,0 Q-6,17 -26,0 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5"/><circle cx="-15" cy="-3" r="2.5" fill="#1e3a8a"/>',
    egg: '<ellipse rx="17" ry="22" fill="#fffbeb" stroke="#a16207" stroke-width="2.5"/>',
    friedegg: '<path d="M-24,2 Q-26,-16 -8,-18 Q4,-26 16,-16 Q28,-10 24,6 Q22,20 4,20 Q-20,22 -24,2 Z" fill="#fff" stroke="#a16207" stroke-width="2.5"/><circle cx="-1" cy="0" r="9" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>',
    tofu: '<path d="M-20,-6 L-10,-16 L20,-16 L10,-6 Z" fill="#fef9c3" stroke="#a16207" stroke-width="2"/><path d="M10,-6 L20,-16 L20,14 L10,24 Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/><rect x="-20" y="-6" width="30" height="30" fill="#fefce8" stroke="#a16207" stroke-width="2"/>',
    greens: '<path d="M0,24 L0,2 M0,24 L-12,-4 M0,24 L12,-4" stroke="#166534" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="-13" cy="-6" rx="9" ry="18" transform="rotate(-28 -13 -6)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="13" cy="-6" rx="9" ry="18" transform="rotate(28 13 -6)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="-10" rx="9" ry="19" fill="#22c55e" stroke="#166534" stroke-width="2.5"/>',
    banana: '<path d="M-26,-16 Q-22,18 20,16 Q28,14 27,8 Q-6,10 -18,-18 Z" fill="#fde047" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>',
    fries: '<rect x="-13" y="-22" width="5" height="26" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><rect x="-5" y="-26" width="5" height="30" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><rect x="3" y="-21" width="5" height="25" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><rect x="10" y="-24" width="5" height="28" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>' +
      '<path d="M-18,-4 L18,-4 L14,24 L-14,24 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5" stroke-linejoin="round"/>',
    soda: '<rect x="-14" y="-22" width="28" height="46" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><rect x="-14" y="-6" width="28" height="12" fill="#fff"/><circle cx="-4" cy="-30" r="2.5" fill="none" stroke="#64748b" stroke-width="1.5"/><circle cx="5" cy="-34" r="2" fill="none" stroke="#64748b" stroke-width="1.5"/>',
    milk: '<path d="M-14,-22 L14,-22 L11,24 L-11,24 Z" fill="#fff" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>',
    oil: '<path d="M-6,-26 L6,-26 L6,-16 Q17,-10 17,0 L17,22 Q17,26 13,26 L-13,26 Q-17,26 -17,22 L-17,0 Q-17,-10 -6,-16 Z" fill="#fde047" stroke="#a16207" stroke-width="2.5"/><rect x="-7" y="-31" width="14" height="7" rx="2" fill="#16a34a"/>',
    salt: '<rect x="-14" y="-8" width="28" height="32" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/><path d="M-14,-8 Q-14,-26 0,-26 Q14,-26 14,-8 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' +
      '<circle cx="-5" cy="-16" r="2" fill="#475569"/><circle cx="5" cy="-16" r="2" fill="#475569"/><circle cx="0" cy="-21" r="2" fill="#475569"/>',
    water: '<path d="M0,-26 C10,-10 18,0 18,8 A18,18 0 0 1 -18,8 C-18,0 -10,-10 0,-26 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>',
    orange: '<circle r="20" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><path d="M0,-20 Q8,-31 17,-27 Q10,-18 0,-20 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>',
    tooth: '<path d="M-16,-18 Q-8,-25 0,-19 Q8,-25 16,-18 Q23,-6 15,6 Q12,22 6,22 Q2,8 0,8 Q-2,8 -6,22 Q-12,22 -15,6 Q-23,-6 -16,-18 Z" fill="#fff" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>',
    scissors: '<circle cx="-16" cy="-9" r="7" fill="none" stroke="#475569" stroke-width="3.5"/><circle cx="-16" cy="9" r="7" fill="none" stroke="#475569" stroke-width="3.5"/>' +
      '<path d="M-10,-6 L24,8 M-10,6 L24,-8" stroke="#475569" stroke-width="4" stroke-linecap="round"/>',
    clock: '<circle r="22" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M0,0 L0,-14 M0,0 L10,5" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><circle r="2.5" fill="' + INK + '"/>',
    pot: '<path d="M-20,-14 Q-24,-26 -12,-30 M2,-14 Q-2,-26 10,-30 M22,-14 Q18,-26 30,-30" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="-26" y="-10" width="52" height="30" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/><path d="M-32,-4 L-26,-4 M26,-4 L32,-4" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-14,26 Q-18,20 -12,16 Q-10,22 -6,20 Q-4,26 -8,28 Z M6,26 Q2,20 8,16 Q10,22 14,20 Q16,26 12,28 Z" fill="#f97316"/>',
    hands: '<path d="M-20,-28 L0,-28 L0,-22" fill="none" stroke="#64748b" stroke-width="5" stroke-linejoin="round"/><path d="M-4,-16 l0,6 M0,-14 l0,7 M4,-16 l0,6" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g fill="#fed7aa" stroke="#9a3412" stroke-width="2"><rect x="-26" y="-2" width="5" height="14" rx="2.5"/><rect x="-20.5" y="-5" width="5" height="17" rx="2.5"/><rect x="-15" y="-4" width="5" height="16" rx="2.5"/><rect x="-9.5" y="-1" width="5" height="13" rx="2.5"/>' +
      '<rect x="-26" y="8" width="21.5" height="18" rx="6"/><rect x="-3" y="10" width="5" height="12" rx="2.5" transform="rotate(-35 -3 10)"/>' +
      '<rect x="21" y="-2" width="5" height="14" rx="2.5"/><rect x="15.5" y="-5" width="5" height="17" rx="2.5"/><rect x="10" y="-4" width="5" height="16" rx="2.5"/><rect x="4.5" y="-1" width="5" height="13" rx="2.5"/>' +
      '<rect x="4.5" y="8" width="21.5" height="18" rx="6"/></g>' +
      '<circle cx="-15" cy="16" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="15" cy="18" r="3.5" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="0" cy="2" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>',
    tick: '<path d="M-14,0 L-4,12 L16,-14" fill="none" stroke="#15803d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
    cross: '<path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>'
  };
  function icon(name, x, y, k) { return g(x, y, k || 1, ICON[name] || ''); }

  /* ---- molecules (kept simple: a model, not real shapes) ---- */
  var AA = ['#60a5fa', '#34d399', '#f472b6', '#a78bfa', '#fb923c', '#facc15'];
  function hexPts(x, y, r) {
    var pts = [];
    for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; pts.push(n1(x + r * Math.cos(a)) + ',' + n1(y + r * Math.sin(a))); }
    return pts.join(' ');
  }
  /** one glucose unit */
  function glu(x, y, r) { return '<polygon class="glu" points="' + hexPts(x, y, r || 9) + '" fill="#fde047" stroke="#a16207" stroke-width="2"/>'; }
  /** n glucose units in a chain (starch when n is big, maltose when n = 2), first centre at (x, y), step apart */
  function starch(x, y, n, step, r) {
    step = step || 20; var s = '';
    if (n > 1) s += '<path d="M' + x + ',' + y + ' L' + (x + (n - 1) * step) + ',' + y + '" stroke="#a16207" stroke-width="3"/>';
    for (var i = 0; i < n; i++) s += glu(x + i * step, y, r);
    return s;
  }
  function aa(x, y, i, r) { return '<circle class="aa" cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + (r || 8) + '" fill="' + AA[i % AA.length] + '" stroke="#334155" stroke-width="2"/>'; }
  /** a chain of n amino acids (protein, or a shorter chain), colour index from c0 */
  function protein(x, y, n, step, c0, r) {
    step = step || 19; var s = '';
    if (n > 1) s += '<path d="M' + x + ',' + y + ' L' + (x + (n - 1) * step) + ',' + y + '" stroke="#334155" stroke-width="3"/>';
    for (var i = 0; i < n; i++) s += aa(x + i * step, y, (c0 || 0) + i, r);
    return s;
  }
  function tail(x, y) {   // one fatty acid: a zigzag going right from (x, y)
    return '<path class="fa" d="M' + x + ',' + y + ' l7,-5 l7,5 l7,-5 l7,5 l7,-5" fill="none" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function gly(x, y) { return '<rect class="gly" x="' + (x - 4) + '" y="' + (y - 16) + '" width="8" height="32" rx="3" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>'; }
  /** a lipid: glycerol + 3 fatty acids; apart = true when cut into glycerol and 3 free fatty acids */
  function lipid(x, y, apart) {
    if (!apart) return gly(x, y) + tail(x + 4, y - 10) + tail(x + 4, y) + tail(x + 4, y + 10);
    return gly(x, y) + tail(x + 18, y - 14) + tail(x + 22, y) + tail(x + 18, y + 14);
  }
  function drop(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || rx) + '" fill="#fef08a" fill-opacity="0.8" stroke="#ca8a04" stroke-width="2"/>'; }
  function fibre(x, y) { return '<path class="fib" d="M' + x + ',' + y + ' q10,-10 20,0 q10,10 20,0 q10,-10 20,0" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>'; }
  /** one villus: a finger standing on y = base, centred x, height h, width w; blood capillary inside (red up, blue down), lymph vessel in the middle */
  function villus(x, base, h, w, inside) {
    var r = w / 2, s = '<path class="villus" d="M' + n1(x - r) + ',' + base + ' L' + n1(x - r) + ',' + n1(base - h + r) + ' A' + r + ',' + r + ' 0 0 1 ' + n1(x + r) + ',' + n1(base - h + r) + ' L' + n1(x + r) + ',' + base +
      '" fill="#fecdd3" stroke="#be123c" stroke-width="2.5"/>';
    if (inside) {
      var q = r * 0.55;
      s += '<path d="M' + n1(x - q) + ',' + base + ' L' + n1(x - q) + ',' + n1(base - h + r) + ' A' + n1(q) + ',' + n1(q) + ' 0 0 1 ' + n1(x + q) + ',' + n1(base - h + r) + '" fill="none" stroke="' + C.blood + '" stroke-width="' + n1(Math.max(2, w / 14)) + '"/>' +
        '<path d="M' + n1(x + q) + ',' + n1(base - h + r) + ' L' + n1(x + q) + ',' + base + '" fill="none" stroke="#991b1b" stroke-width="' + n1(Math.max(2, w / 14)) + '"/>' +
        '<path d="M' + x + ',' + base + ' L' + x + ',' + n1(base - h + r + q) + '" stroke="' + C.lymph + '" stroke-width="' + n1(Math.max(2.5, w / 10)) + '" stroke-linecap="round"/>';
    }
    return s;
  }

  model.draw = {
    T: T, arrow: arrow, g: g, body: body, icon: icon, ICON: ICON, C: C, P: P, SPOT: SPOT, PIN: PIN, tube: tube,
    glu: glu, starch: starch, aa: aa, protein: protein, lipid: lipid, gly: gly, tail: tail, drop: drop, fibre: fibre, villus: villus,
    esc: esc, n1: n1
  };

  /* ---------------------------------------------------------------- the four games */
  function q(v, e) { return { vi: v, en: e }; }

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

  /* game 1: the organ where enzymes start cutting this nutrient */
  var START_L = { mouth: ORGAN.mouth, stomach: ORGAN.stomach, small: ORGAN.small };
  var START = [
    { id: 'potato', nutrient: 'starch', result: 'mouth', order: ['mouth', 'small', 'stomach'], name: q('Khoai lang luộc', 'Boiled sweet potato'),
      say: q('Khoai lang luộc có nhiều tinh bột. Chuỗi tinh bột bắt đầu bị cắt ở đâu?', 'Boiled sweet potato is rich in starch. Where does the starch chain start to be cut?'),
      why: q('Mới ở đây mà một phần chuỗi đã ngắn đi. Phần còn lại tới ruột non mới thành glucose.', 'Already here part of the chain is shorter. The rest becomes glucose only in the small intestine.') },
    { id: 'butter', nutrient: 'lipid', result: 'small', order: ['stomach', 'mouth', 'small'], name: q('Miếng bơ', 'A piece of butter'),
      say: q('Bơ gần như toàn lipid. Phần lớn lipid bắt đầu bị cắt ở đâu?', 'Butter is almost all lipid. Where does most of the lipid start to be cut?'),
      why: q('Trước đó giọt mỡ gần như giữ nguyên. Tới đây lipid mới tách thành glycerol và acid béo.', 'Before this the fat drop hardly changes. Here the lipid comes apart into glycerol and fatty acids.') },
    { id: 'egg', nutrient: 'protein', result: 'stomach', order: ['small', 'mouth', 'stomach'], name: q('Trứng luộc', 'A boiled egg'),
      say: q('Lòng trắng trứng có nhiều protein. Chuỗi protein bắt đầu bị cắt ở đâu?', 'Egg white is rich in protein. Where does the protein chain start to be cut?'),
      why: q('Răng chỉ nghiền trứng nhỏ ra. Tới đây chuỗi dài mới thành những chuỗi ngắn hơn.', 'Teeth only grind the egg into bits. Here the long chain becomes shorter chains.') },
    { id: 'pork', nutrient: 'lipid', result: 'small', order: ['mouth', 'small', 'stomach'], name: q('Mỡ thịt ba chỉ', 'Fat of pork belly'),
      say: q('Phần trắng của thịt ba chỉ là mỡ. Phần lớn lipid ở đó bắt đầu bị cắt ở đâu?', 'The white part of pork belly is fat. Where does most of that lipid start to be cut?'),
      why: q('Mỡ lợn hay bơ đều là lipid nên bị cắt ở cùng một chỗ. Đổi món không đổi chỗ cắt.', 'Pork fat and butter are both lipid, so they are cut in the same place. A new dish does not change that.') },
    { id: 'bread', nutrient: 'starch', result: 'mouth', order: ['stomach', 'mouth', 'small'], name: q('Bánh mì không', 'Plain bread'),
      say: q('Bánh mì làm từ bột mì, nhiều tinh bột. Chuỗi tinh bột bắt đầu bị cắt ở đâu?', 'Bread is made from wheat flour, rich in starch. Where does the starch chain start to be cut?'),
      why: q('Bánh mì nhạt nhai lâu cũng hơi ngọt, vì một phần tinh bột đã thành đường.', 'Plain bread chewed for long also tastes slightly sweet, because part of the starch is now sugar.') },
    { id: 'tofu', nutrient: 'protein', result: 'stomach', order: ['stomach', 'small', 'mouth'], name: q('Đậu phụ', 'Tofu'),
      say: q('Đậu phụ là món từ thực vật, nhiều protein. Chuỗi protein bắt đầu bị cắt ở đâu?', 'Tofu comes from a plant and is rich in protein. Where does the protein chain start to be cut?'),
      why: q('Protein của cây hay của con vật đều là chuỗi amino acid nên bắt đầu bị cắt ở cùng một chỗ.', 'Protein from plants or animals is a chain of amino acids, so cutting starts in the same place.') }
  ];

  /* game 2: where a substance goes from the small intestine */
  var DEST_L = { blood: q('Vào máu', 'Into the blood'), lymph: q('Vào bạch huyết', 'Into the lymph'), out: q('Tới ruột già', 'To the large intestine') };
  var DEST = [
    { id: 'corn', look: 'fibre', result: 'out', order: ['blood', 'out', 'lymph'], name: q('Vỏ hạt ngô', 'Corn skins'),
      say: q('Vỏ hạt ngô có nhiều cellulose, một loại chất xơ. Từ ruột non, phần lớn nó đi đâu?', 'Corn skins hold a lot of cellulose, a kind of fibre. Where does most of it go from the small intestine?'),
      why: q('Người không có enzyme cắt cellulose. Chuỗi còn nguyên thì quá to để qua thành ruột.', 'Humans have no enzyme that cuts cellulose. An uncut chain is too big to cross the gut wall.') },
    { id: 'shrimp', look: 'aa', result: 'blood', order: ['blood', 'lymph', 'out'], name: q('Protein của tôm', 'Shrimp protein'),
      say: q('Protein của tôm đã bị cắt thành từng amino acid. Phần lớn amino acid đi đâu?', 'Shrimp protein has been cut into single amino acids. Where do most amino acids go?'),
      why: q('Amino acid nhỏ và tan trong nước. Cơ thể dùng chúng để xây tế bào mới.', 'Amino acids are small and dissolve in water. The body uses them to build new cells.') },
    { id: 'peanut', look: 'fa', result: 'lymph', order: ['lymph', 'out', 'blood'], name: q('Chất béo của lạc', 'Peanut fat'),
      say: q('Chất béo của lạc đã bị cắt thành glycerol và acid béo. Phần lớn chúng đi đâu?', 'Peanut fat has been cut into glycerol and fatty acids. Where do most of them go?'),
      why: q('Chất béo không hoà với nước nên đi đường riêng, mãi sau mới nhập vào dòng máu.', 'Fats do not mix with water, so they take a road of their own and join the bloodstream later.') },
    { id: 'guava', look: 'vitc', result: 'blood', order: ['out', 'lymph', 'blood'], name: q('Vitamin C của ổi', 'Vitamin C in guava'),
      say: q('Vitamin C của ổi là phân tử nhỏ, tan trong nước. Phần lớn nó đi đâu?', 'Vitamin C in guava is a small molecule that dissolves in water. Where does most of it go?'),
      why: q('Nó đã nhỏ sẵn nên không cần enzyme cắt. Chất nào tan trong nước thì đi đường này.', 'It is small already, so no enzyme has to cut it. Substances that dissolve in water take this road.') },
    { id: 'spinach', look: 'fibre', result: 'out', order: ['lymph', 'blood', 'out'], name: q('Sợi xơ rau muống', 'Water spinach fibre'),
      say: q('Rau muống già hay dắt răng vì có nhiều sợi xơ. Từ ruột non, các sợi xơ ấy đi đâu?', 'Old water spinach gets stuck in teeth because of its fibres. Where do those fibres go from the small intestine?'),
      why: q('Nhai kĩ thì sợi xơ ngắn hơn, nhưng enzyme của người vẫn không cắt được nó.', 'Good chewing makes the fibres shorter, but human enzymes still cannot cut them.') },
    { id: 'salmon', look: 'vitd', result: 'lymph', order: ['out', 'lymph', 'blood'], name: q('Vitamin D của cá hồi', 'Vitamin D in salmon'),
      say: q('Vitamin D của cá hồi không tan trong nước mà tan trong dầu mỡ. Phần lớn nó đi đâu?', 'Vitamin D in salmon does not dissolve in water; it dissolves in fat. Where does most of it go?'),
      why: q('Tan trong dầu mỡ nên nó đi cùng đường với chất béo.', 'It dissolves in fat, so it takes the same road as fats.') }
  ];

  /* game 3: one part is missing or weak; top = chain that arrives, cut = what is left of it */
  var LACK_L = { swap: q('Chỗ khác cắt thay được', 'Another part can cut it'), uncut: q('Có chất không được cắt hết', 'Something stays uncut'), water: q('Mất nhiều nước hơn', 'More water is lost') };
  var LACK = [
    { id: 'dry', at: 'salivary', result: 'swap', order: ['uncut', 'swap', 'water'], top: [6], cut: [1, 1, 1, 1, 1, 1], name: q('Khô miệng', 'A dry mouth'),
      say: q('Bà Tư uống một loại thuốc làm khô miệng, nước bọt rất ít. Tinh bột trong bát cháo của bà sẽ ra sao?', 'A medicine gives Grandma Tu a dry mouth with very little saliva. What happens to the starch in her porridge?'),
      why: q('Ruột non mới là nơi cắt phần lớn tinh bột. Nhưng khô miệng thì khó nhai nuốt, dễ sâu răng.', 'Most starch is cut in the small intestine anyway. Still, a dry mouth makes eating hard and teeth decay easily.') },
    { id: 'colon', at: 'large', result: 'water', order: ['uncut', 'water', 'swap'], name: q('Đã cắt ruột già', 'No large intestine'),
      say: q('Chú Sáu đã mổ cắt ruột già. Chất bã đi thẳng từ ruột non ra một chiếc túi. Điều gì dễ xảy ra?', 'Uncle Sau has had his large intestine removed. Waste goes straight from the small intestine into a bag. What easily happens?'),
      why: q('Thiếu nơi lấy lại nước cuối cùng, chất bã còn lỏng. Chú phải uống nước theo lời bác sĩ.', 'The last place that takes back water is gone, so the waste stays runny. He must drink as his doctor advises.') },
    { id: 'pancreas', at: 'pancreas', result: 'uncut', order: ['uncut', 'water', 'swap'], top: [6], cut: [4, 2], name: q('Tuỵ thiếu enzyme', 'Too few pancreas enzymes'),
      say: q('Tuỵ của cô Năm bị bệnh, tiết quá ít enzyme. Bữa ăn của cô qua ruột non sẽ ra sao?', 'Aunt Nam has a sick pancreas that makes too few enzymes. What happens to her meal in the small intestine?'),
      why: q('Tuỵ góp phần lớn enzyme cho ruột non. Thiếu chúng, cô ăn đủ mà vẫn hấp thụ được ít. Bệnh này cần bác sĩ chữa.', 'The pancreas supplies most enzymes there. Without them she eats enough but absorbs little. This needs a doctor.') },
    { id: 'sucrase', at: 'small', result: 'uncut', order: ['uncut', 'swap', 'water'], top: [2], cut: [2], name: q('Thiếu một enzyme', 'One enzyme missing'),
      say: q('Em Mây sinh ra đã thiếu enzyme cắt đường mía ở ruột non. Các enzyme khác vẫn đủ. Đường mía em ăn sẽ ra sao?', 'Little May was born without the small-intestine enzyme that cuts cane sugar. Her other enzymes are fine. What happens to the cane sugar she eats?'),
      why: q('Mỗi enzyme chỉ hợp với vài chất, nên enzyme khác không làm thay. Đường còn nguyên trôi xuống ruột già và gây đau bụng.', 'Each enzyme fits only a few substances, so others cannot step in. The uncut sugar moves on and causes a stomach ache.') },
    { id: 'stomach', at: 'stomach', result: 'swap', order: ['water', 'uncut', 'swap'], top: [6], cut: [1, 1, 1, 1, 1, 1], protein: true, name: q('Đã cắt dạ dày', 'No stomach'),
      say: q('Ông Ba phải mổ cắt toàn bộ dạ dày. Ông vẫn ăn cá. Protein của cá sẽ ra sao?', 'Mr Ba had his whole stomach removed. He still eats fish. What happens to the fish protein?'),
      why: q('Ở ruột non cũng có enzyme cắt protein. Nhưng ông mất chỗ chứa nên phải ăn từng bữa nhỏ và theo dõi với bác sĩ.', 'The small intestine has protein-cutting enzymes too. But with no store, he must eat small meals and see his doctor.') },
    { id: 'rush', at: 'large', fast: true, result: 'water', order: ['swap', 'uncut', 'water'], name: q('Đi ngoài phân lỏng', 'Runny stools'),
      say: q('Bị tiêu chảy, chất bã chạy qua ruột già quá nhanh. Điều gì dễ xảy ra?', 'With diarrhoea, waste rushes through the large intestine. What easily happens?'),
      why: q('Ruột già không kịp lấy lại nước. Đi ngoài phân lỏng nhiều lần thì con báo ngay người lớn.', 'The large intestine has no time to take water back. If you pass runny stools many times, tell an adult at once.') }
  ];

  /* game 4: judge a tray by the rules of balanced() */
  var TRAY_L = { ok: q('Đã cân đối', 'Balanced'), miss: q('Thiếu một nhóm chính', 'A main group is missing'), much: q('Có nhóm quá nhiều', 'Too much of one group') };
  var TRAY = [
    { id: 'sweetpotato', tray: ['potato', 'meat', 'greens'], result: 'ok', order: ['much', 'miss', 'ok'], name: q('Khay khoai lang', 'Sweet potato tray'),
      say: q('Khoai lang, thịt, rau xanh. Khay này không có cơm. Con chấm thế nào?', 'Sweet potato, meat, greens. There is no rice. How do you judge it?'),
      why: q('Khoai lang đã lo phần tinh bột nên thiếu cơm cũng không sao.', 'Sweet potato fills the starchy group, so going without rice is fine.') },
    { id: 'fishfruit', tray: ['fish', 'greens', 'banana'], result: 'miss', order: ['miss', 'ok', 'much'], name: q('Khay cá', 'Fish tray'),
      say: q('Cá, rau xanh, chuối. Con chấm khay này thế nào?', 'Fish, greens, a banana. How do you judge it?'),
      why: q('Không có món tinh bột nào, là nguồn năng lượng chính của bữa ăn.', 'There is no starchy food, the main source of energy in a meal.') },
    { id: 'friestwice', tray: ['rice', 'fish', 'greens', 'fries', 'fries'], result: 'much', order: ['much', 'miss', 'ok'], name: q('Khay hai món chiên', 'Tray with two fried dishes'),
      say: q('Cơm, cá, rau xanh và hai phần đồ chiên. Con chấm khay này thế nào?', 'Rice, fish, greens and two helpings of fried food. How do you judge it?'),
      why: q('Ba nhóm chính đã đủ, nhưng hai phần đồ chiên thì quá nhiều dầu mỡ.', 'The three main groups are there, but two fried helpings bring too much fat.') },
    { id: 'breadfries', tray: ['bread', 'meat', 'greens', 'fries'], result: 'ok', order: ['miss', 'ok', 'much'], name: q('Khay bánh mì', 'Bread tray'),
      say: q('Bánh mì, thịt, rau xanh và một phần đồ chiên. Con chấm khay này thế nào?', 'Bread, meat, greens and one helping of fried food. How do you judge it?'),
      why: q('Dầu mỡ không phải thứ cấm, chỉ nên ăn ít. Một món chiên vẫn nằm trong luật.', 'Fat is not forbidden, just eat a little. One fried dish is within the rules.') },
    { id: 'threecarbs', tray: ['rice', 'bread', 'potato', 'meat', 'greens'], result: 'much', order: ['ok', 'much', 'miss'], name: q('Khay năm món', 'Tray of five dishes'),
      say: q('Cơm, bánh mì, khoai lang, thịt, rau xanh. Con chấm khay này thế nào?', 'Rice, bread, sweet potato, meat, greens. How do you judge it?'),
      why: q('Ba món đều là tinh bột. Chỉ cần giữ lại một món là vừa.', 'Three of them are starchy food. Keeping just one would do.') },
    { id: 'twocarbs', tray: ['bread', 'potato', 'greens', 'banana'], result: 'miss', order: ['ok', 'much', 'miss'], name: q('Khay bốn món', 'Tray of four dishes'),
      say: q('Bánh mì, khoai lang, rau xanh, chuối. Con chấm khay này thế nào?', 'Bread, sweet potato, greens, a banana. How do you judge it?'),
      why: q('Bốn món mà chưa có món chất đạm nào để cơ thể lớn lên.', 'Four dishes, yet none is a protein food to help the body grow.') }
  ];

  /* ---------- pictures of the games ---------- */
  function back(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  var SMALL_K = 0.52;
  function person(o, more) { return g(80 - 200 * SMALL_K, 12, SMALL_K, body(o) + (more || '')); }
  var AT = { mouth: q('Ở miệng', 'Mouth'), stomach: q('Ở dạ dày', 'Stomach'), small: q('Ở ruột non', 'Small intestine') };
  function drawStart(c, open) {
    var n = c.nutrient, s = back(262) + person({ glands: false, hl: open ? c.result : null, bolus: open ? c.result : null });
    s += T(272, 32, 'Trên đĩa', 'On the plate', 23, '#475569') + arrow(272, 112, 272, 140, '#64748b', 4);
    s += '<g class="before">' + (n === 'starch' ? starch(182, 84, 6, 36, 11) : n === 'protein' ? protein(182, 84, 6, 36, 0, 11) : drop(272, 84, 56, 24) + lipid(252, 84)) + '</g>';
    if (!open) return s + T(272, 214, '?', '?', 46, '#475569');
    s += T(272, 170, AT[c.result].vi, AT[c.result].en, 23, '#0f766e') + '<g class="after">';
    if (n === 'starch') s += starch(176, 224, 4, 32, 11) + starch(328, 224, 2, 32, 11);
    else if (n === 'protein') s += protein(182, 224, 3, 32, 0, 11) + protein(298, 224, 3, 32, 3, 11);
    else s += drop(178, 224, 14, 12) + lipid(212, 224, true) + lipid(304, 224, true);
    return s + '</g>';
  }
  function speck(look, x, y) {
    if (look === 'aa') return aa(x, y, 1, 11);
    if (look === 'fa') return '<circle cx="' + x + '" cy="' + y + '" r="23" fill="#fff" stroke="#a16207" stroke-width="2"/>' + tail(x - 17, y + 2);
    if (look === 'fibre') return fibre(x - 30, y);
    return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="' + (look === 'vitc' ? '#fb923c' : '#facc15') + '" stroke="#7c2d12" stroke-width="2"/>';
  }
  function drawDest(c, open) {
    var s = back(292) + '<rect x="14" y="262" width="372" height="18" rx="6" fill="#fda4af" stroke="#be123c" stroke-width="2.5"/>' + villus(200, 264, 198, 88, true);
    s += '<path d="M112,186 H174" stroke="' + C.blood + '" stroke-width="2"/>' + T(104, 192, 'Máu', 'Blood', 23, C.blood, 'end') +
      '<path d="M244,186 H203" stroke="#a16207" stroke-width="2"/>' + T(253, 192, 'Bạch huyết', 'Lymph', 22, '#a16207', 'start');
    var to = { blood: [176, 142], lymph: [200, 142], out: [346, 34] }[c.result];
    if (!open) return s + '<g class="speck" data-at="lumen">' + speck(c.look, 60, 34) + '</g>' + T(112, 96, '?', '?', 46, '#475569');
    return s + (c.result === 'out' ? arrow(104, 34, 298, 34, '#92400e', 5) : c.result === 'blood' ? arrow(84, 48, 150, 116, '#64748b', 5) : arrow(84, 40, 178, 112, '#64748b', 5)) +
      '<g class="speck" data-at="' + c.result + '">' + speck(c.look, to[0], to[1]) + '</g>';
  }
  function row(sizes, y, isProtein) {   // chains of the given sizes side by side, centred on x = 272
    var step = sizes.length === 6 ? 38 : 32, wide = (sizes.reduce(function (a, b) { return a + b; }, 0) - 1) * step + (sizes.length > 1 && sizes[0] > 1 ? 14 : 0), x = 272 - wide / 2, s = '', c0 = 0;
    sizes.forEach(function (n) { s += isProtein ? protein(x, y, n, step, c0, 11) : starch(x, y, n, step, 11); x += n * step + (n > 1 ? 14 : 0); c0 += n; });
    return s;
  }
  function drawLack(c, open) {
    var p = c.at === 'pancreas' ? [216, 273] : c.at === 'large' ? [270, 350] : c.at === 'small' ? [202, 347] : c.at === 'stomach' ? [250, 226] : PIN.salivary;
    var mark = c.fast ? '<path class="fast" d="M254,318 l16,16 l16,-16 M254,340 l16,16 l16,-16 M254,362 l16,16 l16,-16" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' : '<g class="missing">' + icon('cross', p[0], p[1], 1.5) + '</g>';
    var s = back(256) + person({ hl: open && c.result === 'swap' ? 'small' : null }, mark), i;
    if (!open) return s + T(272, 146, '?', '?', 60, '#475569');
    s += '<g class="end end-' + c.result + '">';
    if (c.result === 'water') { for (i = 0; i < 3; i++) s += icon('water', 200 + i * 72, 84, 1) + arrow(200 + i * 72, 124, 200 + i * 72, 176, '#0369a1', 5); return s + '</g>'; }
    return s + row(c.top, 76, c.protein) + arrow(272, 104, 272, 146, '#64748b', 5) + row(c.cut, 176, c.protein) + '</g>';
  }
  function drawTrayCase(c, open) {
    var s = back(268) + '<rect x="10" y="12" width="380" height="126" rx="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>', n = c.tray.length, r = model.balanced(c.tray).groups;
    c.tray.forEach(function (d, i) { s += '<g class="dish dish-' + d + '">' + icon(d, 200 + (i - (n - 1) / 2) * 72, 76, 0.95) + '</g>'; });
    if (!open) return s + T(200, 218, '?', '?', 46, '#475569');
    return s + [['carb', 72], ['protein', 200], ['veg', 328]].map(function (k) {
      return T(k[1], 170, GROUP[k[0]].vi, k[0] === 'veg' ? 'veg, fruit' : k[0] === 'carb' ? 'starchy' : 'protein', 23, INK) + T(k[1], 238, String(r[k[0]]), String(r[k[0]]), 32, '#0369a1');
    }).join('');
  }

  var NEED = 4;
  var GAMES = {
    start: { task: 'rice', list: START, draw: drawStart, height: 262, labels: START_L, tab: q('1. Bắt đầu cắt ở đâu?', '1. Where does cutting start?'),
      note: q('Chuỗi hạt là mô hình của phân tử. Enzyme cắt chuỗi dài thành chuỗi ngắn, rồi thành hạt rời.', 'The bead chains are models of molecules. Enzymes cut long chains into short ones, then into single beads.'),
      alt: q('Cơ thể nhìn từ phía trước và phân tử của món ăn lúc còn trên đĩa; đoán xong mới thấy chỗ cắt', 'A body from the front and the molecule on the plate; where it is cut shows only after the guess') },
    dest: { task: 'meat', list: DEST, draw: drawDest, height: 292, labels: DEST_L, tab: q('2. Rồi đi đâu?', '2. Where does it go next?'),
      note: q('Hình phóng to một lông ruột, “ngón tay” tí hon ở mặt trong ruột non. Bên trong có mạch máu và mạch bạch huyết.', 'The picture enlarges one villus, a tiny “finger” inside the small intestine. It holds blood vessels and a lymph vessel.'),
      alt: q('Một lông ruột phóng to có mạch máu và mạch bạch huyết; đoán xong mới thấy chất ấy đi đâu', 'One enlarged villus with blood and lymph vessels; where the substance goes shows only after the guess') },
    lack: { task: 'oil', list: LACK, draw: drawLack, height: 256, labels: LACK_L, tab: q('3. Thiếu một phần thì sao?', '3. What if a part is missing?'),
      note: q('Dấu × đỏ là phần bị cắt bỏ hoặc làm việc kém. Mũi tên đỏ là chất bã chạy quá nhanh.', 'The red × marks a part that is gone or works badly. Red arrows mean waste rushing through.'),
      alt: q('Cơ thể nhìn từ phía trước, phần bị thiếu có dấu đỏ; đoán xong mới thấy điều xảy ra', 'A body from the front with the missing part marked in red; what happens shows only after the guess') },
    tray: { task: 'tray', list: TRAY, draw: drawTrayCase, height: 268, labels: TRAY_L, tab: q('4. Chấm khay ăn', '4. Judge the tray'),
      note: q('Luật chấm của trò này: đủ tinh bột, chất đạm, rau quả; không nhóm nào tới 3 món; nhiều nhất 1 món chiên.', 'Rules of this game: starchy food, protein food and vegetables or fruit are all there; no group has 3 dishes; at most 1 fried dish.'),
      alt: q('Một khay ăn; đoán xong mới thấy số món của mỗi nhóm', 'A lunch tray; the count for each group shows only after the guess') }
  };

  /* ---------------------------------------------------------------- widget */
  function journey(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b8-digestion', '.dg8-lab .kl-svg{max-width:440px;display:block;margin:.6rem auto}.dg8-lab .wk-seg{flex-wrap:wrap}.dg8-lab .wk-seg button{min-height:46px;min-width:48px}.dg8-lab .wk-group{margin-top:.6rem}');
    var wrap = h('div.dg8-lab'), redraw = [], mode = 'start';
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

    wrap.appendChild(seg('mode', q('Chọn trò', 'Choose a game'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var game = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(game.list.map(function (c) { return c.id; }));
      function now() { return game.list[st.at]; }
      function full(c) { var l = game.labels[c.result]; return q(l.vi + '. ' + c.why.vi, l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, game.height, { alt: game.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Chọn một câu', 'Pick a case'), game.list.map(function (_, i) { return i; }), function (i) {
          var c = game.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: game.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(game.task);
        }),
        msg, h('p.muted', { 'data-role': 'note-' + key }, [bi(game.note)])]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = game.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  model.marks = marks; model.NEED = NEED; model.START = START; model.DEST = DEST; model.LACK = LACK; model.TRAY = TRAY;
  journey.model = model;

  KL.registerWidget('b8-digestion/food-journey', journey);
})(typeof window !== 'undefined' ? window : globalThis);
