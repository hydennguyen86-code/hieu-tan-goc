/* [Opus] b8-digestion widgets (KHTN 8, Chương VII): "b8-digestion/food-journey".
 *
 * Two views, all buttons (no dragging):
 *   1. "journey": nothing is picked at first; pick one food (rice = starch, lean meat = protein, cooking oil = lipid, greens = fibre), then press
 *      "Đi tiếp" to move it one organ along the digestive tract: plate -> mouth -> pharynx -> oesophagus -> stomach ->
 *      small intestine -> large intestine -> anus. The organ glows on the body picture; a second picture shows the
 *      nutrient: a long chain (whole), partly cut (partial), cut into the simplest units (small), or gone into the
 *      blood / lymph (absorbed). Starch starts in the mouth, protein in the stomach, lipid in the small intestine;
 *      all three finish in the small intestine. Fibre is never digested and leaves as part of the faeces.
 *   2. "tray": put up to 5 dishes on a lunch tray. balanced(tray) checks the groups: starchy food, protein food and
 *      vegetables / fruit must all be there; at most 1 fatty fried dish; no sweet drink; no group 3 times or more.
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
  function fibre(x, y) { return '<path class="fib" d="M' + x + ',' + y + ' q10,-10 20,0 t20,0 t20,0" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>'; }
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

  /** the nutrient picture of the journey, 400 x 130: gut on the left (x 16..290), a vessel on the right (x 306..388) */
  function stateSvg(n, state, place) {
    var s = '<svg viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="130" rx="14" fill="#f8fafc"/>' +
      '<rect x="12" y="10" width="282" height="110" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>';
    var lym = n === 'lipid', vessel = '<rect class="vessel" x="306" y="10" width="82" height="110" rx="12" fill="' + (lym ? '#fef9c3' : '#fee2e2') + '" stroke="' + (lym ? C.lymph : C.blood) + '" stroke-width="3"/>';
    s += vessel;
    var i;
    if (n === 'starch') {
      if (state === 'whole') s += starch(52, 65, 6, 40, 12);
      else if (state === 'partial') s += starch(40, 65, 4, 34, 12) + starch(206, 65, 2, 34, 12);
      else if (state === 'small') for (i = 0; i < 6; i++) s += glu(40 + i * 42, 65, 12);
      else for (i = 0; i < 6; i++) s += glu(330 + (i % 2) * 34, 32 + Math.floor(i / 2) * 33, 11);
    } else if (n === 'protein') {
      if (state === 'whole') s += protein(52, 65, 6, 40, 0, 11);
      else if (state === 'partial') s += protein(40, 65, 3, 32, 0, 11) + protein(176, 65, 3, 32, 3, 11);
      else if (state === 'small') for (i = 0; i < 6; i++) s += aa(40 + i * 42, 65, i, 11);
      else for (i = 0; i < 6; i++) s += aa(330 + (i % 2) * 34, 32 + Math.floor(i / 2) * 33, i, 11);
    } else if (n === 'lipid') {
      if (state === 'whole') s += drop(150, 65, 110, 46) + lipid(100, 65) + lipid(170, 65);
      else if (state === 'small') s += drop(46, 65, 30, 24) + drop(108, 92, 20, 16) + lipid(134, 50, true) + lipid(210, 72, true);
      else s += g(312, 30, 0.7, lipid(10, 20, true)) + g(312, 72, 0.7, lipid(10, 20, true));
    } else if (n === 'fibre') {
      if (place === 'anus') s += fibre(150, 50) + fibre(170, 80) + arrow(240, 65, 280, 65, '#92400e', 4);
      else s += fibre(40, 40) + fibre(110, 70) + fibre(60, 98) + fibre(190, 52) + fibre(200, 92);
    }
    return s + '</svg>';
  }

  model.draw = {
    T: T, arrow: arrow, g: g, body: body, icon: icon, ICON: ICON, C: C, P: P, SPOT: SPOT, PIN: PIN, tube: tube,
    glu: glu, starch: starch, aa: aa, protein: protein, lipid: lipid, gly: gly, tail: tail, drop: drop, fibre: fibre, villus: villus,
    stateSvg: stateSvg, esc: esc, n1: n1
  };

  /* ---------------------------------------------------------------- widget */
  /* What happens at each stop. What the enzymes do is left to the picture and the food line; no stop says "no enzyme here". */
  var DO = {
    mouth: { vi: 'Răng cắn, nghiền thức ăn; lưỡi đảo trộn với nước bọt.', en: 'Teeth bite and grind the food; the tongue mixes it with saliva.' },
    pharynx: { vi: 'Con nuốt, viên thức ăn đi qua hầu vào thực quản. Hình chất dinh dưỡng có đổi không?', en: 'You swallow, and the ball of food passes through the pharynx into the oesophagus. Has the nutrient picture changed?' },
    esophagus: { vi: 'Cơ co bóp từng đợt, đẩy thức ăn đi. Hình chất dinh dưỡng có đổi không?', en: 'Muscles squeeze in waves and push the food along. Has the nutrient picture changed?' },
    stomach: { vi: 'Dạ dày co bóp, nhào trộn thức ăn với dịch vị. Acid trong dịch vị diệt bớt vi khuẩn.', en: 'The stomach churns the food with gastric juice. The acid in the juice kills many germs.' },
    small: { vi: 'Ba loại dịch cùng đổ vào ruột non. Con so hình chất dinh dưỡng với chặng trước.', en: 'Three juices pour into the small intestine. Compare the nutrient picture with the stop before.' },
    large: { vi: 'Ruột già hấp thụ thêm nước. Phần không tiêu hoá được tạo thành phân.', en: 'The large intestine takes back more water. What could not be digested becomes faeces.' },
    anus: { vi: 'Phân thải ra ngoài qua hậu môn.', en: 'The faeces leave the body through the anus.' }
  };
  function foodMsg(food, place) {
    var n = food.nutrient, st = model.stateAt(n, place);
    var M = {
      rice: {
        whole: { vi: 'Cơm có nhiều tinh bột, là chuỗi dài gồm nhiều đơn vị glucose nối nhau.', en: 'Rice is rich in starch: a long chain of many glucose units joined together.' },
        partial: place === 'mouth'
          ? { vi: 'Một phần chuỗi đã ngắn đi: có cả đoạn chỉ còn 2 đơn vị, gọi là đường đôi.', en: 'Part of the chain is shorter now: one piece has only 2 units and is called a double sugar.' }
          : { vi: 'Tinh bột vẫn như lúc rời khỏi miệng.', en: 'The starch is still as it was when it left the mouth.' },
        small: { vi: 'Ở ruột non, tinh bột bị cắt hết thành glucose, chất đơn giản nhất. Glucose thấm vào máu.', en: 'In the small intestine all the starch is cut into glucose, the simplest unit. Glucose passes into the blood.' },
        absorbed: { vi: 'Glucose đã vào máu. Trong ruột không còn tinh bột.', en: 'The glucose is in the blood. No starch is left in the gut.' }
      },
      meat: {
        whole: place === 'plate'
          ? { vi: 'Thịt nạc có nhiều protein, là chuỗi dài gồm nhiều amino acid.', en: 'Lean meat is rich in protein: a long chain of many amino acids.' }
          : { vi: 'Thịt mới bị nghiền nhỏ (cơ học). Protein chưa bị cắt (hoá học).', en: 'The meat is only ground into small bits (mechanical). The protein is not cut yet (chemical).' },
        partial: { vi: 'Chuỗi protein dài đã thành hai chuỗi ngắn hơn.', en: 'The long protein chain has become two shorter chains.' },
        small: { vi: 'Ở ruột non, protein bị cắt hết thành từng amino acid. Amino acid thấm vào máu.', en: 'In the small intestine all the protein is cut into single amino acids, which pass into the blood.' },
        absorbed: { vi: 'Amino acid đã vào máu để cơ thể xây tế bào mới.', en: 'The amino acids are in the blood. The body uses them to build new cells.' }
      },
      oil: {
        whole: place === 'plate'
          ? { vi: 'Dầu ăn là lipid. Mỗi phân tử lipid gồm glycerol nối với 3 acid béo.', en: 'Cooking oil is a lipid. Each lipid molecule is glycerol joined to 3 fatty acids.' }
          : { vi: 'Lipid gần như chưa đổi so với lúc ở trên đĩa.', en: 'The lipid is almost the same as it was on the plate.' },
        small: { vi: 'Giọt dầu to đã chia thành giọt nhỏ. Lipid tách thành glycerol và acid béo.', en: 'The big oil drop has split into small droplets. The lipid has come apart into glycerol and fatty acids.' },
        absorbed: { vi: 'Glycerol và acid béo đã được hấp thụ, phần lớn đi vào mạch bạch huyết.', en: 'The glycerol and fatty acids have been absorbed, mostly into the lymph vessels.' }
      },
      veg: {
        whole: place === 'large'
          ? { vi: 'Chất xơ tới ruột già vẫn nguyên vẹn, giúp tạo phân mềm để đi ngoài dễ hơn.', en: 'The fibre reaches the large intestine whole. It helps make soft faeces that pass easily.' }
          : place === 'small'
            ? { vi: 'Enzyme của người không cắt được chất xơ. Vitamin và chất khoáng trong rau thì được hấp thụ luôn, không cần cắt.', en: 'Human enzymes cannot cut fibre. The vitamins and minerals in the greens are absorbed as they are, without cutting.' }
            : place === 'anus'
              ? { vi: 'Chất xơ ra ngoài cùng với phân.', en: 'The fibre leaves the body with the faeces.' }
              : (place === 'plate' ? { vi: 'Rau xanh có nhiều chất xơ.', en: 'Greens are rich in fibre.' } : { vi: 'Rau đã bị nghiền nhỏ, nhưng chất xơ vẫn là chất xơ.', en: 'The greens have been ground up, but the fibre is still fibre.' })
      }
    };
    return (M[food.id] || {})[st] || null;
  }

  function journey(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'journey', food: null, place: 'plate', seen: {}, tray: [], reported: {} };
    function markDone(id) { if (!st.reported[id]) { st.reported[id] = true; ctx.done(id); } }
    KL.ui.addStyle('b8-digestion', '.dg8-lab .wk-btn,.dg8-lab .wk-seg button{min-height:46px;font-size:.95rem}' +
      '.dg8-pane[hidden]{display:none}.dg8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.dg8-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.dg8-fig{max-width:440px;margin:.4rem auto 0}.dg8-fig svg{display:block;width:100%;height:auto}' +
      '.dg8-route{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.5rem}.dg8-chip{border:2px solid var(--line);border-radius:999px;padding:.15rem .55rem;font-size:.8rem;font-weight:800;background:#fff}' +
      '.dg8-chip[aria-current="true"]{background:#fef08a;border-color:#ca8a04}.dg8-chip.done{opacity:.55}');
    var wrap = h('div.dg8-lab');
    host.appendChild(wrap);

    /* the buttons stay the same elements, so the keyboard focus is kept; only aria-pressed changes */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en });
      var buttons = options.map(function (o) {
        return h('button', { type: 'button', 'aria-pressed': 'false', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } }, bi(o.label));
      });
      function draw() { buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); }
      buttons.forEach(function (b) { box.appendChild(b); });
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt) {
      var div = h('div.dg8-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'journey', label: { vi: '1. Hành trình miếng ăn', en: '1. Journey of a bite' } },
      { value: 'tray', label: { vi: '2. Khay ăn cân đối', en: '2. A balanced tray' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: the journey ---------- */
    var jPane = h('div.dg8-pane'), bodyFig = h('div'), molFig = h('div'), routeRow = h('div.dg8-route', { 'data-role': 'route' });
    var jOut = h('div.wk-readout', { 'data-role': 'journey-out' }), jMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var foodSeg = seg({ vi: 'Chọn món', en: 'Pick a food' }, FOODS.map(function (f) { return { value: f.id, label: f.name }; }),
      function () { return st.food; }, function (v) { st.food = v; st.place = 'plate'; drawJourney(); }, 'food');
    var nextBtn = btn('next', { vi: 'Đi tiếp', en: 'Next stop' }, function () {
      var f = food(), nx = model.next(st.place);
      if (!f || !nx) return;
      st.place = nx;
      st.seen[f.id + ':' + nx] = true;
      if (f.id === 'rice' && nx === 'small') markDone('rice');
      if (f.id === 'meat' && nx === 'stomach') markDone('meat');
      if (f.id === 'oil' && nx === 'small') markDone('oil');
      drawJourney();
    });
    var againBtn = btn('reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.place = 'plate'; drawJourney(); });
    jPane.appendChild(h('div.wk-controls', null, [foodSeg]));
    jPane.appendChild(bodyFig);
    jPane.appendChild(routeRow);
    jPane.appendChild(h('div.dg8-row', null, [nextBtn, againBtn]));
    jPane.appendChild(molFig);
    jPane.appendChild(jOut); jPane.appendChild(jMsg);
    function food() { return FOODS.filter(function (f) { return f.id === st.food; })[0] || null; }
    function drawJourney() {
      var f = food(), n = f && f.nutrient, place = st.place, state = f && model.stateAt(n, place), organ = place === 'plate' ? null : place;
      var markup = '<svg viewBox="40 0 320 450" xmlns="http://www.w3.org/2000/svg"><rect x="40" width="320" height="450" rx="16" fill="#f8fafc"/>' +
        body({ hl: organ, bolus: organ }) + '</svg>';
      KL.ui.clear(bodyFig).appendChild(svgBox(markup, { vi: 'Hệ tiêu hoá nhìn từ phía trước. Đang ở: ' + ORGAN[place].vi, en: 'The digestive system seen from the front. Now at: ' + ORGAN[place].en }));
      KL.ui.clear(routeRow);
      ['plate'].concat(ROUTE).forEach(function (p) {
        var i = ROUTE.indexOf(p), cur = ROUTE.indexOf(place);
        var shown = p === 'plate' || (i >= 0 && i <= cur);
        var chip = h('span.dg8-chip' + (i >= 0 && i < cur ? '.done' : ''), { 'aria-current': p === place ? 'true' : 'false', 'data-place': p }, bi(shown ? ORGAN[p] : { vi: '?', en: '?' }));
        routeRow.appendChild(chip);
      });
      nextBtn.disabled = place === 'anus' || !f;
      KL.ui.clear(molFig); KL.ui.clear(jOut); KL.ui.clear(jMsg);
      if (!f) { jMsg.appendChild(bi({ vi: 'Con chọn một món ở trên trước nhé.', en: 'Pick a food above first.' })); return; }
      var nutName = NUTRIENTS[n].name;
      KL.ui.clear(molFig).appendChild(svgBox(stateSvg(n, state, place), { vi: 'Hình phân tử ' + nutName.vi + ' lúc này', en: 'The ' + nutName.en + ' molecules right now' }));
      jOut.appendChild(bi({ vi: 'Đang ở: ' + ORGAN[place].vi, en: 'Now at: ' + ORGAN[place].en }, 'span', 'wk-value'));
      var juices = organ ? model.juiceAt(organ).map(function (id) { return model.gland(id).juice; }) : [];
      if (juices.length) jOut.appendChild(bi({ vi: 'Dịch đổ vào: ' + juices.map(function (j) { return j.vi; }).join(', '), en: 'Juices: ' + juices.map(function (j) { return j.en; }).join(', ') }, 'span', 'wk-value'));
      var SN = { whole: { vi: 'chưa bị cắt', en: 'not cut yet' }, partial: { vi: 'đã cắt một phần', en: 'partly cut' }, small: { vi: 'thành chất đơn giản', en: 'simple units' }, absorbed: { vi: 'đã vào máu', en: 'in the blood' } };
      if (n === 'lipid') SN.absorbed = { vi: 'phần lớn đã vào bạch huyết', en: 'mostly in the lymph' };
      if (n === 'fibre') SN.whole = { vi: 'còn nguyên', en: 'still whole' };
      jOut.appendChild(bi({ vi: nutName.vi.charAt(0).toUpperCase() + nutName.vi.slice(1) + ': ' + SN[state].vi, en: nutName.en.charAt(0).toUpperCase() + nutName.en.slice(1) + ': ' + SN[state].en }, 'span', 'wk-value'));
      if (organ) jMsg.appendChild(bi(DO[organ]));
      var fm = foodMsg(f, place);
      if (fm) jMsg.appendChild(bi(fm));
      if (!organ) jMsg.appendChild(bi({ vi: 'Con bấm “Đi tiếp” để đưa miếng ăn vào miệng. Ô bên phải trong hình chất dinh dưỡng là mạch máu (với lipid: mạch bạch huyết).', en: 'Press “Next stop” to put the bite in the mouth. The box on the right of the nutrient picture is a blood vessel (for lipid: a lymph vessel).' }));
      if (place === 'anus') jMsg.appendChild(bi({ vi: 'Hết đường rồi. Con chọn món khác để so sánh nhé.', en: 'End of the road. Pick another food to compare.' }));
    }

    /* ---------- view 2: the tray ---------- */
    var tPane = h('div.dg8-pane'), trayFig = h('div'), tOut = h('div.wk-readout', { 'data-role': 'tray-out' }), tMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tray-msg' });
    var dishBtns = {};
    DISHES.forEach(function (d) {
      dishBtns[d.id] = btn('dish-' + d.id, d.name, function () {
        if (st.tray.length >= TRAY_MAX) { st.trayFull = true; drawTray(); return; }
        st.tray.push(d.id); st.trayFull = false; drawTray();
      });
    });
    tPane.appendChild(trayFig);
    tPane.appendChild(h('div.dg8-row', { role: 'group', 'data-role': 'dishes', 'aria-label': 'Thêm món vào khay / Add a dish to the tray' }, DISHES.map(function (d) { return dishBtns[d.id]; })));
    tPane.appendChild(h('div.dg8-row', null, [
      btn('undo', { vi: 'Bỏ món vừa thêm', en: 'Remove the last dish' }, function () { st.tray.pop(); st.trayFull = false; drawTray(); }),
      btn('clear', { vi: 'Dọn khay', en: 'Clear the tray' }, function () { st.tray = []; st.trayFull = false; drawTray(); })
    ]));
    tPane.appendChild(tOut); tPane.appendChild(tMsg);
    function traySvg(tray) {
      var s = '<svg viewBox="0 0 400 170" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="170" rx="14" fill="#f8fafc"/>' +
        '<rect x="10" y="12" width="380" height="146" rx="22" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>';
      for (var i = 0; i < TRAY_MAX; i++) {
        var cx = 48 + i * 76;
        s += '<rect x="' + (cx - 32) + '" y="40" width="64" height="90" rx="12" fill="#fff" stroke="#7dd3fc" stroke-width="2.5"/>';
        if (tray[i]) s += '<g class="dish dish-' + tray[i] + '">' + icon(tray[i] === 'greens' ? 'greens' : tray[i], cx, 85, 0.95) + '</g>';
      }
      return s + '</svg>';
    }
    function drawTray() {
      var r = model.balanced(st.tray), m;
      KL.ui.clear(trayFig).appendChild(svgBox(traySvg(st.tray), { vi: 'Khay ăn có ' + st.tray.length + ' món', en: 'A lunch tray with ' + st.tray.length + ' dishes' }));
      KL.ui.clear(tOut);
      tOut.appendChild(bi({ vi: 'Số món: ' + st.tray.length + '/' + TRAY_MAX, en: 'Dishes: ' + st.tray.length + '/' + TRAY_MAX }, 'span', 'wk-value'));
      ['carb', 'protein', 'veg', 'fat', 'sweet'].forEach(function (k) {
        if (r.groups[k]) tOut.appendChild(bi({ vi: GROUP[k].vi + ': ' + r.groups[k], en: GROUP[k].en + ': ' + r.groups[k] }, 'span', 'wk-value'));
      });
      if (!st.tray.length) m = { vi: 'Con bấm tên món để xếp vào khay, tối đa 5 món. Ba nhóm chính là tinh bột, chất đạm và rau, quả.', en: 'Tap dishes to put them on the tray, up to 5. The three main groups are starchy food, protein food, and vegetables or fruit.' };
      else if (r.ok) m = { vi: 'Khay cân đối: đủ ba nhóm chính, không nhóm nào quá nhiều, không có món nhiều đường.', en: 'A balanced tray: all three main groups, not too much of any, and nothing high in sugar.' };
      else {
        var parts = [];
        /* never names the missing group nor a better drink: a-minh asks for exactly that */
        if (r.missing.length) parts.push({ vi: 'Khay còn thiếu ít nhất một nhóm chính. Con xem bảng đếm rồi đổi món nhé.', en: 'The tray still misses at least one main group. Look at the counts and swap a dish.' });
        if (r.limit.indexOf('sweet') >= 0) parts.push({ vi: 'Khay có món nhiều đường nên chưa được tính là cân đối.', en: 'The tray has something high in sugar, so it does not count as balanced yet.' });
        if (r.limit.indexOf('fat') >= 0) parts.push({ vi: 'Quá nhiều đồ chiên, dầu mỡ chỉ nên ăn ít.', en: 'Too much fried food: eat only a little fat.' });
        ['carb', 'protein', 'veg'].forEach(function (k) {
          if (r.limit.indexOf('too-much-' + k) >= 0) parts.push({ vi: 'Quá nhiều món ' + GROUP[k].vi + '. Ăn nhiều một nhóm không thay được nhóm khác.', en: 'Too much ' + GROUP[k].en + '. Lots of one group cannot replace the others.' });
        });
        m = { vi: parts.map(function (p) { return p.vi; }).join(' '), en: parts.map(function (p) { return p.en; }).join(' ') };
      }
      if (st.trayFull) m = { vi: 'Khay đã đủ 5 món. Con bỏ bớt một món trước đã.', en: 'The tray already has 5 dishes. Remove one first.' };
      KL.ui.clear(tMsg).appendChild(bi(m));
      if (r.ok) markDone('tray');
    }

    wrap.appendChild(jPane); wrap.appendChild(tPane);
    function show() {
      jPane.hidden = st.view !== 'journey'; tPane.hidden = st.view !== 'tray';
      if (st.view === 'journey') drawJourney(); else drawTray();
    }
    show();
    return { destroy: function () {} };
  }
  journey.model = model;

  KL.registerWidget('b8-digestion/food-journey', journey);
})(typeof window !== 'undefined' ? window : globalThis);
