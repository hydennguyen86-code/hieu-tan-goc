/* [Opus] s3-digestion widgets (TNXH 3, Con người và sức khoẻ): "s3-digestion/rice-trip".
 *
 * Two views, all big buttons (no dragging):
 *   1. "trip":   "Chuyến đi của miếng cơm". The child presses "Đi tiếp" and a bite of rice moves one stop along the
 *                digestive tract: plate -> mouth -> oesophagus -> stomach -> small intestine -> large intestine -> anus.
 *                The organ lights up on a labelled body picture; a second picture shows what happens there.
 *                A toggle shows the digestive glands (salivary glands, liver, pancreas).
 *   2. "habits": "Thói quen tốt hay chưa tốt?" One habit card at a time; the child taps "Tốt" or "Chưa tốt".
 *                A card answered wrongly goes back to the end of the pile, so the game ends with every card right.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s3-digestion/rice-trip'].model
 *   PATH                 -> the 6 parts of the tract in the order food passes (TNXH 3 does not name the pharynx)
 *   PART, GLANDS, HABITS -> names (Bi), glands { id, pours }, habits { id, good, icon, name, why }
 *   next(part)           -> the stop after `part`: 'plate' -> 'mouth' ... 'large' -> 'anus', 'anus' -> null, unknown -> null
 *   isOrdered(parts, full) -> true when every part is on PATH, none repeats, in the order food passes (full: all 6)
 *   inPath(part)         -> true for the 6 parts of the tract, false for glands
 *   glandsAt(part)       -> ids of the glands whose juice pours into `part`
 *   healthy(habit)       -> true (good habit) | false (not good) | null (unknown); habit = id or { id }
 *   sortHabits(ids)      -> { good: [...], notGood: [...] }
 *   draw                 -> string drawing kit shared with lesson.js (body, tract card, stop cards, icons, kids)
 * Picture classes (tests can count them): "organ organ-<id>" each organ / gland, "bolus" the bite of rice,
 *   "flow" one direction chevron on the tract, "stop-num" the numbered circle of a stop, "kid" one child.
 * Drawing convention (same as b8-digestion): the body is seen FROM THE FRONT, so the person's right side (liver)
 * is on the LEFT of the picture and the stomach is on the RIGHT of the picture.
 * Body frame (copied and simplified from b8-digestion): x 94..306, y 6..440, centre line x = 200.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------------------------------------------------------- data */
  var PATH = ['mouth', 'esophagus', 'stomach', 'small', 'large', 'anus'];
  var PART = {
    plate: { vi: 'Bát cơm', en: 'Bowl of rice' },
    mouth: { vi: 'Miệng', en: 'Mouth' },
    esophagus: { vi: 'Thực quản', en: 'Oesophagus' },
    stomach: { vi: 'Dạ dày', en: 'Stomach' },
    small: { vi: 'Ruột non', en: 'Small intestine' },
    large: { vi: 'Ruột già', en: 'Large intestine' },
    anus: { vi: 'Hậu môn', en: 'Anus' },
    salivary: { vi: 'Tuyến nước bọt', en: 'Salivary glands' },
    liver: { vi: 'Gan', en: 'Liver' },
    pancreas: { vi: 'Tuỵ', en: 'Pancreas' }
  };
  /* digestive glands sit OUTSIDE the tube and pour their juice into it */
  var GLANDS = [
    { id: 'salivary', pours: 'mouth', juice: { vi: 'nước bọt', en: 'saliva' } },
    { id: 'liver', pours: 'small', juice: { vi: 'dịch mật', en: 'bile' } },
    { id: 'pancreas', pours: 'small', juice: { vi: 'dịch tuỵ', en: 'pancreatic juice' } }
  ];
  var HABITS = [
    { id: 'wash', good: true, icon: 'hands', name: { vi: 'Rửa tay trước khi ăn', en: 'Wash your hands before eating' },
      why: { vi: 'Tay sạch thì vi khuẩn không theo thức ăn vào bụng.', en: 'Clean hands keep germs out of your food and your tummy.' } },
    { id: 'cooked', good: true, icon: 'pot', name: { vi: 'Ăn chín, uống nước đun sôi', en: 'Eat cooked food, drink boiled water' },
      why: { vi: 'Nấu chín, đun sôi giết bớt vi khuẩn gây đau bụng.', en: 'Cooking and boiling kill many germs that cause tummy aches.' } },
    { id: 'chew', good: true, icon: 'tooth', name: { vi: 'Ăn chậm, nhai kĩ', en: 'Eat slowly, chew well' },
      why: { vi: 'Thức ăn nhai kĩ thì nhỏ, mềm, dạ dày đỡ vất vả.', en: 'Well-chewed food is small and soft, so the stomach works less hard.' } },
    { id: 'ontime', good: true, icon: 'clock', name: { vi: 'Ăn đủ bữa, đúng giờ', en: 'Eat every meal, on time' },
      why: { vi: 'Ăn đúng giờ giúp cơ quan tiêu hoá làm việc đều đặn.', en: 'Eating on time helps the digestive system work regularly.' } },
    { id: 'water', good: true, icon: 'glass', name: { vi: 'Uống đủ nước, ăn rau', en: 'Drink enough water, eat vegetables' },
      why: { vi: 'Nước và rau giúp phân mềm, đi ngoài dễ.', en: 'Water and vegetables keep poo soft and easy to pass.' } },
    { id: 'run', good: false, icon: 'runner', name: { vi: 'Ăn xong chạy nhảy ngay', en: 'Run and jump right after eating' },
      why: { vi: 'Dạ dày đang co bóp, chạy nhảy ngay dễ đau bụng. Nghỉ một lát đã.', en: 'The stomach is busy churning; running at once can give a tummy ache. Rest a while first.' } },
    { id: 'skip', good: false, icon: 'empty', name: { vi: 'Bỏ bữa sáng', en: 'Skip breakfast' },
      why: { vi: 'Bụng đói lâu, con mệt, khó học. Nên ăn đủ bữa.', en: 'A long empty tummy makes you tired and hard to learn. Eat every meal.' } },
    { id: 'tap', good: false, icon: 'tap', name: { vi: 'Uống nước lã chưa đun sôi', en: 'Drink water that is not boiled' },
      why: { vi: 'Nước lã có thể có vi khuẩn. Nên uống nước đã đun sôi.', en: 'Unboiled water may have germs. Drink boiled water.' } },
    { id: 'gulp', good: false, icon: 'gulp', name: { vi: 'Ăn vội, nuốt chửng', en: 'Eat fast, swallow without chewing' },
      why: { vi: 'Miếng to, chưa nhai, dễ hóc và khó tiêu.', en: 'Big unchewed bites can make you choke and are hard to digest.' } },
    { id: 'overeat', good: false, icon: 'stack', name: { vi: 'Ăn quá no', en: 'Eat far too much' },
      why: { vi: 'Ăn quá no, dạ dày căng, bụng khó chịu.', en: 'Too much food stretches the stomach and the tummy feels bad.' } }
  ];

  /* ---------------------------------------------------------------- model */
  function habitOf(h) {
    var id = h && typeof h === 'object' ? h.id : h;
    return HABITS.filter(function (x) { return x.id === id; })[0] || null;
  }
  var model = {
    PATH: PATH, PART: PART, GLANDS: GLANDS, HABITS: HABITS,
    path: function () { return PATH.slice(); },
    /** The next stop: 'plate' -> 'mouth' ... 'large' -> 'anus'; 'anus' -> null; unknown -> null. */
    next: function (part) {
      if (part === 'plate') return PATH[0];
      var i = PATH.indexOf(part);
      return i >= 0 && i < PATH.length - 1 ? PATH[i + 1] : null;
    },
    inPath: function (part) { return PATH.indexOf(part) >= 0; },
    /** true when every part is on the path, none repeats, and they come in the order food passes.
     *  full = true: it must be the whole path (all 6). Empty list -> false. */
    isOrdered: function (parts, full) {
      if (!parts || !parts.length) return false;
      var last = -1;
      for (var i = 0; i < parts.length; i++) {
        var k = PATH.indexOf(parts[i]);
        if (k < 0 || k <= last) return false;
        last = k;
      }
      return full ? parts.length === PATH.length : true;
    },
    glandsAt: function (part) { return GLANDS.filter(function (g) { return g.pours === part; }).map(function (g) { return g.id; }); },
    gland: function (id) { return GLANDS.filter(function (g) { return g.id === id; })[0] || null; },
    habit: habitOf,
    healthy: function (h) { var x = habitOf(h); return x ? x.good : null; },
    sortHabits: function (ids) {
      var out = { good: [], notGood: [] };
      (ids || []).forEach(function (id) { var x = habitOf(id); if (!x) throw new Error('unknown habit ' + id); (x.good ? out.good : out.notGood).push(x.id); });
      return out;
    }
  };

  /* ---------------------------------------------------------------- drawing kit (strings) */
  var INK = '#1e293b', HL = '#facc15', MUTED = '#64748b', RED = '#dc2626', BLUE = '#2563eb', PINK = '#be123c', BROWN = '#92400e', GREEN = '#15803d';
  var C = {
    skin: '#fff7ed', skinLine: '#d6b48f', mouth: '#f472b6', mouthLine: '#9d174d', tube: '#fbcfe8', tubeLine: '#9d174d',
    stomach: '#f9a8d4', stomachLine: '#9d174d', small: '#fda4af', smallLine: '#be123c', large: '#f3c98b', largeLine: '#92400e',
    liver: '#c8643b', liverLine: '#7c2d12', pancreas: '#fde68a', pancreasLine: '#a16207', saliva: '#c4b5fd', salivaLine: '#6d28d9'
  };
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

  /* ---- the body ---- */
  var TORSO = 'M182,106 C150,108 112,110 98,128 L94,250 C94,330 102,400 122,440 L278,440 C298,400 306,330 306,250 L302,128 C288,110 250,108 218,106 Z';
  var P = {
    esophagus: 'M200,72 L200,152 Q201,180 213,194',
    stomach: 'M211,194 C224,180 262,180 278,204 C294,234 272,270 238,272 C216,273 200,265 190,257 L186,249 C198,251 212,252 226,246 C242,238 244,216 232,208 C224,203 215,202 211,194 Z',
    small: 'M188,252 C171,252 160,258 160,270 C160,284 170,291 186,291 L230,291 Q244,291 244,303 L244,326 L160,326 A7,7 0 0 0 160,340 L244,340 A7,7 0 0 1 244,354 L160,354 A7,7 0 0 0 160,368 L244,368 A7,7 0 0 1 244,382 L146,382',
    large: 'M134,402 L134,318 Q134,306 146,306 L258,306 Q270,306 270,318 L270,384 Q270,404 250,405 L220,406 Q207,407 207,418 L207,428',
    liver: 'M104,196 Q140,170 208,184 Q216,190 207,199 Q182,216 158,236 Q128,254 110,240 Q98,220 104,196 Z',
    pancreas: 'M170,268 Q172,284 190,284 L262,277 Q273,271 265,264 Q232,262 200,266 Q186,262 177,262 Q168,262 170,268 Z',
    duct: 'M152,238 Q158,250 164,259'
  };
  /* where the bite of rice sits at each stop; where label lines point; the navel */
  var SPOT = { mouth: [200, 62], esophagus: [200, 132], stomach: [250, 230], small: [202, 340], large: [270, 350], anus: [207, 428] };
  var PIN = { mouth: [212, 62], esophagus: [203, 120], stomach: [276, 222], small: [244, 334], large: [270, 372], anus: [212, 433],
    salivary: [231, 58], liver: [130, 214], pancreas: [262, 274], navel: [200, 336] };
  /* direction chevrons along the tract: [x, y, angle in degrees, 0 = towards picture right, 90 = down] */
  var FLOW = [[200, 100, 90], [200, 150, 90], [214, 291, 0], [202, 340, 0], [186, 382, 180],
    [134, 364, -90], [204, 306, 0], [270, 344, 90], [234, 406, 180]];
  function tube(d, w, fill, line, cls) {
    return '<g class="' + cls + '"><path d="' + d + '" fill="none" stroke="' + line + '" stroke-width="' + (w + 5) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function glowPath(d, w) { return '<path class="glow" d="' + d + '" fill="none" stroke="' + HL + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>'; }
  function chev(x, y, deg, color, s) {
    var a = deg * Math.PI / 180, L = s || 6, w = 0.75;
    return '<path class="flow" d="M' + n1(x - L * Math.cos(a - w)) + ',' + n1(y - L * Math.sin(a - w)) + ' L' + n1(x + 0.6 * L * Math.cos(a)) + ',' + n1(y + 0.6 * L * Math.sin(a)) +
      ' L' + n1(x - L * Math.cos(a + w)) + ',' + n1(y - L * Math.sin(a + w)) + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** the rice ball: white rice early on, brown waste in the large intestine and at the anus */
  function bolus(x, y, place, r) {
    r = r || 9;
    var waste = place === 'large' || place === 'anus';
    return '<circle class="bolus" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (waste ? '#a16207' : '#fffbeb') + '" stroke="' + (waste ? '#713f12' : '#a16207') + '" stroke-width="3"/>';
  }
  /**
   * The body with the digestive system, base frame (x 94..306, y 6..440).
   * o.empty: only the outline (no organs); o.hl: id to light up (a part of PATH or a gland id);
   * o.glands: draw salivary glands, liver, pancreas (default false); o.fade: draw the tract pale;
   * o.flow: direction chevrons; o.bolus: place of the bite of rice; o.navel: draw the navel.
   */
  function body(o) {
    o = o || {};
    var hl = o.hl, op = o.fade ? ' opacity="0.35"' : '', s = '';
    s += '<path d="' + TORSO + '" fill="' + C.skin + '" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<rect x="184" y="74" width="32" height="36" fill="' + C.skin + '"/><path d="M184,76 L184,108 M216,76 L216,108" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<ellipse cx="200" cy="44" rx="34" ry="38" fill="' + C.skin + '" stroke="' + C.skinLine + '" stroke-width="3"/>' +
      '<circle cx="188" cy="36" r="3" fill="' + INK + '"/><circle cx="212" cy="36" r="3" fill="' + INK + '"/>';
    if (o.empty) {
      s += '<path d="M190,60 Q200,68 210,60" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
      if (o.navel) s += '<path d="M195,336 Q200,342 205,336" fill="none" stroke="' + C.skinLine + '" stroke-width="3" stroke-linecap="round"/>';
      return s;
    }
    if (o.glands) {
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
    if (o.glands) {
      if (hl === 'liver') s += glowPath(P.liver, 12);
      s += '<path class="organ organ-liver" d="' + P.liver + '" fill="' + C.liver + '" stroke="' + C.liverLine + '" stroke-width="3"/>' +
        '<path d="' + P.duct + '" fill="none" stroke="' + C.liverLine + '" stroke-width="3" stroke-linecap="round"/>';
    }
    s += '<g' + op + '>';
    if (hl === 'esophagus') s += glowPath(P.esophagus, 22);
    s += tube(P.esophagus, 10, C.tube, C.tubeLine, 'organ organ-esophagus');
    if (hl === 'mouth') s += '<ellipse cx="200" cy="62" rx="19" ry="12" fill="' + HL + '"/>';
    s += '<ellipse class="organ organ-mouth" cx="200" cy="62" rx="13" ry="7" fill="' + C.mouth + '" stroke="' + C.mouthLine + '" stroke-width="2.5"/>';
    if (hl === 'anus') s += '<ellipse cx="207" cy="433" rx="15" ry="10" fill="' + HL + '"/>';
    s += '<ellipse class="organ organ-anus" cx="207" cy="433" rx="8" ry="5" fill="#7c2d12" stroke="#451a03" stroke-width="2"/>';
    s += '</g>';
    if (o.glands) {
      if (hl === 'salivary') s += '<ellipse cx="169" cy="58" rx="12" ry="15" fill="' + HL + '"/><ellipse cx="231" cy="58" rx="12" ry="15" fill="' + HL + '"/>';
      [[169, 58, 7, 10], [231, 58, 7, 10], [186, 77, 6, 4], [214, 77, 6, 4]].forEach(function (p) {
        s += '<ellipse class="organ organ-salivary" cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + C.saliva + '" stroke="' + C.salivaLine + '" stroke-width="2"/>';
      });
    }
    if (o.flow) FLOW.forEach(function (f) { s += chev(f[0], f[1], f[2], INK); });
    if (o.navel) s += '<circle cx="' + PIN.navel[0] + '" cy="' + PIN.navel[1] + '" r="6" fill="' + C.skin + '" stroke="#7c2d12" stroke-width="3"/>';
    if (o.bolus && SPOT[o.bolus]) s += bolus(SPOT[o.bolus][0], SPOT[o.bolus][1], o.bolus);
    return s;
  }
  /** body placed so that its centre line is at cx, its top at ty, scale k; M() maps a body point into the picture */
  function placed(cx, ty, k) {
    var tx = cx - 200 * k;
    return { k: k, M: function (x, y) { return [n1(tx + k * x), n1(ty + k * y)]; }, draw: function (o) { return g(tx, ty, k, body(o)); } };
  }
  function tag(B, lx, ly, pin, vi, en, color, num, on) {
    var p = B.M(pin[0], pin[1]), s = '';
    s += '<path d="M' + (lx - 4) + ',' + (ly - 7) + ' L' + p[0] + ',' + p[1] + '" stroke="' + (on ? color : MUTED) + '" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="' + INK + '"/>';
    var tx = lx;
    if (num) {
      s += '<circle class="stop-num" cx="' + (lx + 12) + '" cy="' + (ly - 7) + '" r="16" fill="' + (on ? HL : '#fff') + '" stroke="' + color + '" stroke-width="2.5"/>' + T(lx + 12, ly + 1, String(num), String(num), 22, color);
      tx = lx + 34;
    }
    return s + T(tx, ly, vi, en, 22, on ? color : INK, 'start');
  }
  /** Labelled tract, body on the left (k = 0.78), 6 numbered labels on the right. o as body(); o.hl lights a label too. */
  function tractSvg(o) {
    o = o || {};
    var B = placed(118, 6, 0.78), s = B.draw({ hl: o.hl, glands: o.glands, flow: o.flow !== false, bolus: o.bolus });
    var LY = { mouth: 52, esophagus: 112, stomach: 176, small: 238, large: 294, anus: 350 };
    PATH.forEach(function (p, i) { s += tag(B, 210, LY[p], PIN[p], PART[p].vi, PART[p].en, PINK, i + 1, o.hl === p); });
    return card(s, 380);
  }
  /** Digestive glands: the tract pale, the three glands bright, labelled on the right. */
  function glandsSvg(o) {
    o = o || {};
    var B = placed(118, 6, 0.78), s = B.draw({ glands: true, fade: true, hl: o.hl });
    s += tag(B, 214, 52, PIN.salivary, PART.salivary.vi, PART.salivary.en, '#6d28d9', 0, true) +
      tag(B, 214, 186, PIN.liver, PART.liver.vi, PART.liver.en, '#7c2d12', 0, true) +
      tag(B, 214, 252, PIN.pancreas, PART.pancreas.vi, PART.pancreas.en, '#a16207', 0, true);
    s += '<rect x="212" y="292" width="180" height="70" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
      T(302, 322, 'nằm ngoài ống', 'outside the tube', 22, MUTED);
    return card(s, 380);
  }

  /* ---- small things: icons centred on (0,0), about 56 units across ---- */
  var ICON = {
    rice: '<path d="M-26,0 L26,0 Q24,24 0,26 Q-24,24 -26,0 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5"/><path d="M-24,0 Q-22,-20 0,-22 Q22,-20 24,0 Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M-12,-8 l4,-2 M-2,-14 l4,-1 M8,-6 l4,-2 M-6,-4 l4,1" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>',
    empty: '<path d="M-26,0 L26,0 Q24,24 0,26 Q-24,24 -26,0 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5"/><ellipse cx="0" cy="0" rx="26" ry="6" fill="#dbeafe" stroke="#1e40af" stroke-width="2.5"/>' +
      '<circle cx="-30" cy="-30" r="9" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/><path d="M-30,-44 l0,-5 M-44,-30 l-5,0 M-40,-40 l-4,-4 M-20,-40 l4,-4" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>',
    greens: '<path d="M0,24 L0,2 M0,24 L-12,-4 M0,24 L12,-4" stroke="#166534" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="-13" cy="-6" rx="9" ry="18" transform="rotate(-28 -13 -6)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/><ellipse cx="13" cy="-6" rx="9" ry="18" transform="rotate(28 13 -6)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>' +
      '<ellipse cx="0" cy="-10" rx="9" ry="19" fill="#22c55e" stroke="#166534" stroke-width="2.5"/>',
    banana: '<path d="M-26,-16 Q-22,18 20,16 Q28,14 27,8 Q-6,10 -18,-18 Z" fill="#fde047" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>',
    fish: '<path d="M14,0 L30,-12 L30,12 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5" stroke-linejoin="round"/><path d="M-26,0 Q-6,-17 18,0 Q-6,17 -26,0 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2.5"/><circle cx="-15" cy="-3" r="2.5" fill="#1e3a8a"/>',
    tooth: '<path d="M-16,-18 Q-8,-25 0,-19 Q8,-25 16,-18 Q23,-6 15,6 Q12,22 6,22 Q2,8 0,8 Q-2,8 -6,22 Q-12,22 -15,6 Q-23,-6 -16,-18 Z" fill="#fff" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>',
    clock: '<circle r="22" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M0,0 L0,-14 M0,0 L10,5" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><circle r="2.5" fill="' + INK + '"/>',
    pot: '<path d="M-20,-14 Q-24,-26 -12,-30 M2,-14 Q-2,-26 10,-30 M22,-14 Q18,-26 30,-30" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="-26" y="-10" width="52" height="30" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/><path d="M-32,-4 L-26,-4 M26,-4 L32,-4" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-14,26 Q-18,20 -12,16 Q-10,22 -6,20 Q-4,26 -8,28 Z M6,26 Q2,20 8,16 Q10,22 14,20 Q16,26 12,28 Z" fill="#f97316"/>',
    kettle: '<path d="M-6,-24 Q-10,-34 -2,-38 M6,-24 Q2,-34 10,-38" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M-12,-14 Q0,-30 12,-14" fill="none" stroke="#334155" stroke-width="3.5"/><path d="M18,4 L32,-12" stroke="#334155" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M-22,22 L22,22 Q26,-4 12,-14 L-12,-14 Q-26,-4 -22,22 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>' +
      '<path d="M-14,26 Q-18,20 -12,16 Q-10,22 -6,20 Q-4,26 -8,28 Z M6,26 Q2,20 8,16 Q10,22 14,20 Q16,26 12,28 Z" fill="#f97316"/>',
    hands: '<path d="M-20,-28 L0,-28 L0,-22" fill="none" stroke="#64748b" stroke-width="5" stroke-linejoin="round"/><path d="M-4,-16 l0,6 M0,-14 l0,7 M4,-16 l0,6" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g fill="#fed7aa" stroke="#9a3412" stroke-width="2"><rect x="-26" y="-2" width="5" height="14" rx="2.5"/><rect x="-20.5" y="-5" width="5" height="17" rx="2.5"/><rect x="-15" y="-4" width="5" height="16" rx="2.5"/><rect x="-9.5" y="-1" width="5" height="13" rx="2.5"/>' +
      '<rect x="-26" y="8" width="21.5" height="18" rx="6"/><rect x="-3" y="10" width="5" height="12" rx="2.5" transform="rotate(-35 -3 10)"/>' +
      '<rect x="21" y="-2" width="5" height="14" rx="2.5"/><rect x="15.5" y="-5" width="5" height="17" rx="2.5"/><rect x="10" y="-4" width="5" height="16" rx="2.5"/><rect x="4.5" y="-1" width="5" height="13" rx="2.5"/>' +
      '<rect x="4.5" y="8" width="21.5" height="18" rx="6"/></g>' +
      '<circle cx="-15" cy="16" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="15" cy="18" r="3.5" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="0" cy="2" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>',
    glass: '<path d="M-15,-24 L15,-24 L11,24 L-11,24 Z" fill="#f0f9ff" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/><path d="M-13,-8 L13,-8 L11,22 L-11,22 Z" fill="#7dd3fc"/>' +
      '<path d="M-15,-24 L15,-24 L11,24 L-11,24 Z" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>',
    tap: '<path d="M-28,-26 L4,-26 Q14,-26 14,-16 L14,-10" fill="none" stroke="#64748b" stroke-width="8" stroke-linejoin="round"/><rect x="-12" y="-36" width="8" height="10" fill="#64748b"/>' +
      '<path d="M14,-2 q-3,5 0,7 q3,-2 0,-7 Z M14,10 q-3,5 0,7 q3,-2 0,-7 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>' +
      '<path d="M2,18 L26,18 L23,36 L5,36 Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5" stroke-linejoin="round"/>',
    toilet: '<rect x="-16" y="-40" width="32" height="20" rx="4" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' +
      '<path d="M-26,-16 L26,-16 Q24,8 8,12 L10,26 L-10,26 L-8,12 Q-24,8 -26,-16 Z" fill="#fff" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="0" cy="-16" rx="26" ry="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>',
    stack: '<g stroke="#1e40af" stroke-width="2.5"><path d="M-26,18 L26,18 Q24,34 0,36 Q-24,34 -26,18 Z" fill="#60a5fa"/><path d="M-26,0 L26,0 Q24,16 0,18 Q-24,16 -26,0 Z" fill="#60a5fa"/>' +
      '<path d="M-26,-18 L26,-18 Q24,-2 0,0 Q-24,-2 -26,-18 Z" fill="#60a5fa"/></g><path d="M-24,-18 Q-22,-44 0,-46 Q22,-44 24,-18 Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>',
    tick: '<path d="M-14,0 L-4,12 L16,-14" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
    cross: '<path d="M-12,-12 L12,12 M12,-12 L-12,12" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>',
    sun: '<circle r="13" fill="#fde047" stroke="#f59e0b" stroke-width="3"/><g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><path d="M0,-19 L0,-26 M0,19 L0,26 M-19,0 L-26,0 M19,0 L26,0 M-13,-13 L-18,-18 M13,13 L18,18 M-13,13 L-18,18 M13,-13 L18,-18"/></g>',
    moon: '<circle r="20" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/><circle cx="11" cy="-7" r="17" fill="#f8fafc"/>',
    bandage: '<g transform="rotate(-30)"><rect x="-28" y="-9" width="56" height="18" rx="9" fill="#fcd34d" stroke="#b45309" stroke-width="2.5"/><rect x="-9" y="-9" width="18" height="18" fill="#fef3c7" stroke="#b45309" stroke-width="2"/></g>',
    gulp: '<path d="M-24,0 Q-24,-24 0,-24 Q26,-22 24,2 Q22,24 0,24 Q-24,22 -24,0 Z" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/><path d="M-10,-6 l5,-2 M4,6 l5,-2 M-2,-14 l4,1" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M30,-12 L44,-12 M32,0 L48,0 M30,12 L44,12" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>'
  };
  function icon(name, x, y, k) { return g(x, y, k || 1, ICON[name] || ''); }
  function lump(cx, cy, r) {
    return '<path d="M' + (cx - r) + ',' + cy + ' Q' + (cx - r) + ',' + (cy - r) + ' ' + cx + ',' + (cy - r) + ' Q' + (cx + r + 2) + ',' + (cy - r + 2) + ' ' + (cx + r) + ',' + (cy + 2) +
      ' Q' + (cx + r - 2) + ',' + (cy + r) + ' ' + cx + ',' + (cy + r) + ' Q' + (cx - r) + ',' + (cy + r - 2) + ' ' + (cx - r) + ',' + cy + ' Z" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/>';
  }
  function crumbs(cx, cy) {
    var s = '';
    [[-12, -6], [0, -9], [12, -5], [-7, 5], [6, 6], [16, 7], [-17, 6]].forEach(function (p) {
      s += '<circle cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="5" fill="#fff" stroke="#94a3b8" stroke-width="2"/>';
    });
    return s;
  }
  /** a child standing on (x, y) = feet; k = 1 is 100 units tall. pose: 'stand' | 'run' | 'sit' */
  function kid(x, y, k, pose, shirt) {
    shirt = shirt || '#60a5fa';
    var pants = '#334155', skin = '#fde7c8', line = '#9a6b3f', s = '', w = ' fill="none" stroke-linecap="round" stroke-linejoin="round"';
    if (pose === 'run') {
      s += '<path d="M-5,-36 L-18,-16 L-30,-8" stroke="' + pants + '" stroke-width="9"' + w + '/><path d="M5,-36 L16,-16 L12,0" stroke="' + pants + '" stroke-width="9"' + w + '/>' +
        '<path d="M-12,-62 L-28,-50" stroke="' + shirt + '" stroke-width="8"' + w + '/><path d="M12,-62 L26,-72" stroke="' + shirt + '" stroke-width="8"' + w + '/>';
    } else if (pose === 'sit') {
      s += '<path d="M-6,-34 L18,-34 L18,-4" stroke="' + pants + '" stroke-width="9"' + w + '/><path d="M2,-36 L24,-36 L24,-4" stroke="' + pants + '" stroke-width="9"' + w + '/>' +
        '<path d="M-12,-62 L-20,-40" stroke="' + shirt + '" stroke-width="8"' + w + '/><path d="M12,-62 L22,-46" stroke="' + shirt + '" stroke-width="8"' + w + '/>';
    } else {
      s += '<path d="M-7,-36 L-8,-2" stroke="' + pants + '" stroke-width="9"' + w + '/><path d="M7,-36 L8,-2" stroke="' + pants + '" stroke-width="9"' + w + '/>' +
        '<path d="M-13,-62 L-22,-40" stroke="' + shirt + '" stroke-width="8"' + w + '/><path d="M13,-62 L22,-40" stroke="' + shirt + '" stroke-width="8"' + w + '/>';
    }
    s += '<rect x="-15" y="-70" width="30" height="38" rx="10" fill="' + shirt + '" stroke="#1e3a8a" stroke-width="2"/>' +
      '<circle cx="0" cy="-86" r="15" fill="' + skin + '" stroke="' + line + '" stroke-width="2.5"/><circle cx="-5" cy="-88" r="2" fill="' + INK + '"/><circle cx="5" cy="-88" r="2" fill="' + INK + '"/>' +
      '<path d="M-5,-80 Q0,-76 5,-80" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>';
    return '<g class="kid" transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + k + ')">' + s + '</g>';
  }
  function chair(x, y, k) {
    return g(x, y, k, '<path d="M-14,-36 L-14,-90 M-14,-36 L22,-36 M-10,-36 L-10,0 M20,-36 L20,0" fill="none" stroke="#a16207" stroke-width="6" stroke-linecap="round"/>');
  }
  function drop(x, y, k) { return g(x, y, k || 1, '<path d="M0,-14 C6,-5 10,0 10,4 A10,10 0 0 1 -10,4 C-10,0 -6,-5 0,-14 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>'); }

  /* ---- stop cards: what happens at each stop ---- */
  var STOP_H = 258;
  function detail(part) {
    var s = '';
    if (part === 'plate') {
      s += icon('rice', 250, 142, 1.8) + '<path d="M290,70 L236,118 M300,78 L246,124" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>' + lump(240, 116, 13) +
        T(250, 224, 'miếng cơm', 'a bite of rice');
    } else if (part === 'mouth') {
      s += '<ellipse cx="180" cy="132" rx="54" ry="42" fill="' + C.mouth + '" stroke="' + C.mouthLine + '" stroke-width="3"/>' +
        '<ellipse cx="180" cy="132" rx="44" ry="31" fill="#7f1d1d"/><ellipse cx="180" cy="150" rx="32" ry="12" fill="#fb7185"/>';
      for (var i = 0; i < 6; i++) {
        s += '<rect x="' + (150 + i * 10.5) + '" y="102" width="9" height="11" rx="2" fill="#fff" stroke="#94a3b8" stroke-width="1"/>' +
          '<rect x="' + (153 + i * 9) + '" y="153" width="8" height="9" rx="2" fill="#fff" stroke="#94a3b8" stroke-width="1"/>';
      }
      s += lump(180, 132, 13) + drop(152, 138, 0.8) + drop(208, 140, 0.8) +
        arrow(242, 132, 282, 132, MUTED, 5) + crumbs(330, 132) +
        T(180, 224, 'nước bọt', 'saliva', 22, BLUE) + T(330, 224, 'nhai nhỏ', 'chewed small', 22, '#0f766e');
    } else if (part === 'esophagus') {
      s += '<rect x="232" y="72" width="36" height="128" fill="' + C.tube + '"/><ellipse cx="250" cy="152" rx="26" ry="22" fill="' + C.tube + '"/>' +
        '<path d="M232,72 L232,120 Q234,126 232,134 Q222,152 232,170 L232,200 M268,72 L268,120 Q266,126 268,134 Q278,152 268,170 L268,200" fill="none" stroke="' + C.tubeLine + '" stroke-width="3"/>' +
        bolus(250, 152, 'esophagus', 15) + arrow(196, 112, 226, 112, RED, 4) + arrow(304, 112, 274, 112, RED, 4) + arrow(340, 84, 340, 190, MUTED, 6) +
        T(250, 224, 'bóp, đẩy xuống', 'squeezes it down', 22, RED);
    } else if (part === 'stomach') {
      s += g(80, 56, 0.85, tube('M166,18 Q166,30 174,42', 11, C.tube, C.tubeLine, 'gullet') + tube('M134,146 Q122,150 120,160', 11, C.small, C.smallLine, 'duo') +
        '<path d="M172,40 C178,20 226,14 248,40 C270,66 266,122 238,146 C212,168 162,166 138,150 L130,146 L134,132 C152,140 180,138 194,122 C206,106 204,72 186,62 C178,58 170,52 172,40 Z" fill="' + C.stomach + '" stroke="' + C.stomachLine + '" stroke-width="3"/>' +
        '<g fill="#fef3c7" stroke="#d97706" stroke-width="1.5"><circle cx="226" cy="46" r="8"/><circle cx="244" cy="74" r="9"/><circle cx="244" cy="106" r="8"/><circle cx="222" cy="134" r="9"/><circle cx="190" cy="148" r="8"/><circle cx="158" cy="146" r="7"/></g>') +
        arrow(336, 120, 310, 120, RED, 4) + arrow(296, 66, 280, 82, RED, 4) +
        T(250, 224, 'co bóp, nhào nhuyễn', 'churns it to mush', 22, '#9d174d');
    } else if (part === 'small') {
      s += g(-4, -168, 0.95, tube(P.small, 10, C.small, C.smallLine, 'coil'));
      [[150, 108, '#facc15'], [196, 142, '#22c55e'], [176, 182, '#fb923c'], [214, 196, '#facc15'], [160, 152, '#22c55e']].forEach(function (d) {
        s += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="5" fill="' + d[2] + '" stroke="#334155" stroke-width="1.5"/>';
      });
      s += '<rect x="300" y="76" width="34" height="124" rx="16" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>';
      [['#facc15', 96], ['#22c55e', 122], ['#fb923c', 148], ['#facc15', 174]].forEach(function (d) {
        s += '<circle cx="317" cy="' + d[1] + '" r="6" fill="' + d[0] + '" stroke="#334155" stroke-width="1.5"/>';
      });
      s += arrow(242, 138, 292, 138, RED, 5) + T(172, 224, 'chất bổ dưỡng', 'nutrients', 22, '#a16207') + T(324, 224, 'vào máu', 'into the blood', 22, RED);
    } else if (part === 'large') {
      s += '<rect x="128" y="120" width="244" height="50" rx="25" fill="' + C.large + '" stroke="' + C.largeLine + '" stroke-width="3"/>' +
        '<circle cx="196" cy="146" r="10" fill="#a16207"/><circle cx="244" cy="143" r="9" fill="#a16207"/><circle cx="300" cy="147" r="11" fill="#a16207"/>' +
        arrow(160, 116, 160, 96, BLUE, 3) + arrow(250, 116, 250, 96, BLUE, 3) + arrow(340, 116, 340, 96, BLUE, 3) +
        drop(160, 84, 0.9) + drop(250, 84, 0.9) + drop(340, 84, 0.9) +
        T(172, 224, 'hút bớt nước', 'takes back water', 22, BLUE) + T(328, 224, 'thành phân', 'becomes poo', 22, BROWN);
    } else if (part === 'anus') {
      s += '<path d="M222,72 L222,140 Q222,160 240,164 L260,164 Q278,160 278,140 L278,72" fill="' + C.large + '" stroke="' + C.largeLine + '" stroke-width="3"/>' +
        '<ellipse cx="250" cy="166" rx="12" ry="6" fill="#7c2d12" stroke="#451a03" stroke-width="2"/><circle cx="250" cy="118" r="11" fill="#a16207"/>' +
        arrow(250, 176, 250, 200, BROWN, 4) + arrow(296, 150, 320, 150, MUTED, 4) + icon('toilet', 352, 164, 1) +
        T(250, 224, 'thải ra ngoài', 'leaves the body', 22, BROWN);
    }
    return s;
  }
  /** One stop card (400 x 258). inset = true: small body on the left with the organ lit, and the stop number. */
  function stopSvg(part, inset) {
    var s = '', i = PATH.indexOf(part);
    if (inset) {
      s += g(56 - 72, 12, 0.36, body({ hl: part === 'plate' ? null : part, bolus: part, flow: false }));
      if (i >= 0) s += '<circle class="stop-num" cx="56" cy="206" r="20" fill="' + HL + '" stroke="' + PINK + '" stroke-width="3"/>' + T(56, 214, String(i + 1), String(i + 1), 24, PINK);
      s += T(250, 36, PART[part].vi, PART[part].en, 24, PINK) + detail(part);
    } else {
      s += T(200, 36, PART[part].vi, PART[part].en, 24, PINK) + '<g transform="translate(-50 0)">' + detail(part) + '</g>';
    }
    return card(s, STOP_H);
  }
  /** One habit card (400 x 150) for the sorting game. */
  function habitSvg(id) {
    var h = habitOf(id), s = '';
    if (!h) return card('', 150);
    if (h.icon === 'runner') s += icon('rice', 110, 92, 1.3) + arrow(156, 84, 196, 84, MUTED, 4) + kid(262, 138, 1.1, 'run', '#f97316') + '<path d="M300,62 L326,62 M304,80 L334,80 M300,98 L326,98" stroke="' + MUTED + '" stroke-width="3" stroke-linecap="round"/>';
    else if (h.icon === 'hands') s += icon('hands', 200, 80, 1.8);
    else if (h.icon === 'pot') s += icon('pot', 140, 84, 1.6) + icon('kettle', 270, 84, 1.6);
    else if (h.icon === 'tooth') s += icon('tooth', 120, 76, 1.5) + lump(206, 76, 16) + arrow(232, 76, 262, 76, MUTED, 4) + crumbs(302, 76);
    else if (h.icon === 'clock') s += icon('sun', 100, 64, 1.1) + icon('rice', 100, 116, 0.8) + icon('sun', 200, 50, 1.1) + icon('rice', 200, 116, 0.8) + icon('moon', 300, 64, 1.1) + icon('rice', 300, 116, 0.8);
    else if (h.icon === 'glass') s += icon('glass', 150, 80, 1.6) + icon('greens', 250, 80, 1.6);
    else if (h.icon === 'empty') s += icon('empty', 210, 96, 1.6);
    else if (h.icon === 'tap') s += icon('tap', 200, 80, 1.7);
    else if (h.icon === 'gulp') s += icon('gulp', 190, 78, 1.6);
    else if (h.icon === 'stack') s += icon('stack', 200, 92, 1.4);
    return card(s, 150);
  }

  model.draw = {
    T: T, arrow: arrow, g: g, card: card, body: body, placed: placed, tag: tag, tractSvg: tractSvg, glandsSvg: glandsSvg,
    stopSvg: stopSvg, habitSvg: habitSvg, detail: detail, icon: icon, ICON: ICON, lump: lump, crumbs: crumbs, kid: kid, chair: chair, drop: drop,
    bolus: bolus, chev: chev, tube: tube, C: C, P: P, PIN: PIN, SPOT: SPOT, STOP_H: STOP_H, esc: esc, n1: n1
  };

  /* ---------------------------------------------------------------- widget */
  var DO = {
    plate: { vi: 'Một miếng cơm sắp vào miệng. Con bấm “Đi tiếp” nhé.', en: 'A bite of rice is about to go into the mouth. Press “Next stop”.' },
    mouth: { vi: 'Răng cắn, nghiền nhỏ cơm. Lưỡi đảo, nước bọt làm cơm mềm và ướt. Nhai lâu, cơm ngọt dần.', en: 'Teeth bite and grind the rice. The tongue mixes it and saliva makes it soft and wet. Chew for long and it tastes sweet.' },
    esophagus: { vi: 'Con nuốt. Thực quản bóp từng đợt, đẩy miếng cơm xuống dạ dày. Cơm không tự rơi xuống.', en: 'You swallow. The oesophagus squeezes in waves and pushes the rice down to the stomach. It does not just fall.' },
    stomach: { vi: 'Dạ dày co bóp, nhào trộn cơm thật nhuyễn, giống như cháo.', en: 'The stomach squeezes and churns the rice into a soft mush, like rice porridge.' },
    small: { vi: 'Ruột non rất dài, cuộn nhiều vòng. Ở đây, thức ăn thành chất bổ dưỡng, thấm vào máu, đi nuôi cơ thể.', en: 'The small intestine is very long and coiled. Here the food becomes nutrients, which pass into the blood and feed the body.' },
    large: { vi: 'Phần còn lại là cặn bã. Ruột già hút bớt nước, cặn bã thành phân.', en: 'What is left is waste. The large intestine takes back water, and the waste becomes poo.' },
    anus: { vi: 'Phân thải ra ngoài qua hậu môn. Hết chuyến đi rồi!', en: 'The poo leaves the body through the anus. End of the trip!' }
  };
  var GLAND_MSG = {
    mouth: { vi: 'Tuyến nước bọt tiết nước bọt vào miệng.', en: 'The salivary glands pour saliva into the mouth.' },
    small: { vi: 'Gan và tuỵ nằm ngoài ống. Dịch của gan và tuỵ chảy vào ruột non, giúp biến đổi thức ăn.', en: 'The liver and pancreas sit outside the tube. Their juices flow into the small intestine and help change the food.' }
  };

  function riceTrip(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'trip', place: 'plate', glands: false, queue: HABITS.map(function (x) { return x.id; }), answered: null, right: 0, tries: 0 };
    KL.ui.addStyle('s3-digestion', '.dg3-lab .wk-btn,.dg3-lab .wk-seg button{min-height:48px;font-size:1rem}' +
      '.dg3-pane[hidden]{display:none}.dg3-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.dg3-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}' +
      '.dg3-fig{max-width:440px;margin:.4rem auto 0}.dg3-fig svg{display:block;width:100%;height:auto}' +
      '.dg3-route{display:flex;flex-wrap:wrap;gap:.3rem;margin-top:.5rem}.dg3-chip{border:2px solid var(--line);border-radius:999px;padding:.15rem .6rem;font-size:.85rem;font-weight:800;background:#fff}' +
      '.dg3-chip[aria-current="true"]{background:#fef08a;border-color:#ca8a04}.dg3-chip.done{opacity:.55}' +
      '.dg3-name{font-size:1.15rem;font-weight:800;text-align:center;margin-top:.4rem}.dg3-big{flex:1;min-width:130px;min-height:56px !important;font-size:1.1rem !important}' +
      '.dg3-big.good{border-color:#15803d}.dg3-big.bad{border-color:#dc2626}');
    var wrap = h('div.dg3-lab');
    host.appendChild(wrap);

    function svgBox(markup, alt) {
      var div = h('div.dg3-fig', { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick, cls) { return h('button.wk-btn' + (cls || ''), { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'trip', label: { vi: '1. Chuyến đi của miếng cơm', en: '1. The trip of a bite of rice' } },
      { value: 'habits', label: { vi: '2. Thói quen tốt hay chưa tốt?', en: '2. Good habit or not?' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- view 1: the trip ---------- */
    var tPane = h('div.dg3-pane'), bodyFig = h('div'), stopFig = h('div'), route = h('div.dg3-route', { 'data-role': 'route' });
    var tMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nextBtn = btn('next', { vi: 'Đi tiếp', en: 'Next stop' }, function () {
      var nx = model.next(st.place);
      if (!nx) return;
      st.place = nx;
      if (nx === 'stomach') ctx.done('stomach');
      if (nx === 'small') ctx.done('small');
      if (nx === 'anus') ctx.done('trip');
      if (st.glands && nx === 'small') ctx.done('glands');
      drawTrip();
    });
    var againBtn = btn('reset', { vi: 'Làm lại', en: 'Start again' }, function () { st.place = 'plate'; drawTrip(); });
    var glandBtn = h('button.wk-btn', { type: 'button', 'data-role': 'glands', 'aria-pressed': 'false', onclick: function () {
      st.glands = !st.glands;
      if (st.glands && st.place === 'small') ctx.done('glands');
      drawTrip();
    } });
    tPane.appendChild(bodyFig);
    tPane.appendChild(route);
    tPane.appendChild(h('div.dg3-row', null, [nextBtn, againBtn, glandBtn]));
    tPane.appendChild(stopFig);
    tPane.appendChild(tMsg);
    function drawTrip() {
      var place = st.place, organ = place === 'plate' ? null : place;
      KL.ui.clear(bodyFig).appendChild(svgBox(tractSvg({ hl: organ, bolus: organ, glands: st.glands }),
        { vi: 'Cơ quan tiêu hoá nhìn từ phía trước, đánh số 6 chặng. Đang ở: ' + PART[place].vi, en: 'The digestive system seen from the front, with 6 numbered stops. Now at: ' + PART[place].en }));
      KL.ui.clear(route);
      ['plate'].concat(PATH).forEach(function (p) {
        var i = PATH.indexOf(p), cur = PATH.indexOf(place);
        route.appendChild(h('span.dg3-chip' + ((i >= 0 && i < cur) || (p === 'plate' && place !== 'plate') ? '.done' : ''), { 'aria-current': p === place ? 'true' : 'false', 'data-place': p }, bi(PART[p])));
      });
      KL.ui.clear(stopFig).appendChild(svgBox(stopSvg(place, false), { vi: 'Việc xảy ra ở ' + PART[place].vi.toLowerCase(), en: 'What happens: ' + PART[place].en.toLowerCase() }));
      KL.ui.clear(tMsg).appendChild(bi(DO[place]));
      if (st.glands && GLAND_MSG[place]) tMsg.appendChild(bi(GLAND_MSG[place]));
      glandBtn.setAttribute('aria-pressed', st.glands ? 'true' : 'false');
      KL.ui.clear(glandBtn).appendChild(bi(st.glands ? { vi: 'Ẩn tuyến tiêu hoá', en: 'Hide digestive glands' } : { vi: 'Hiện tuyến tiêu hoá', en: 'Show digestive glands' }));
      nextBtn.disabled = place === 'anus';
    }

    /* ---------- view 2: good habit or not ---------- */
    var hPane = h('div.dg3-pane'), hFig = h('div'), hName = h('div.dg3-name', { 'data-role': 'habit-name' });
    var hOut = h('div.wk-readout', { 'data-role': 'habit-out' }), hMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'habit-msg' });
    function answer(good) {
      if (st.answered || !st.queue.length) return;
      var id = st.queue[0], ok = model.healthy(id) === good;
      st.tries++;
      st.answered = { id: id, ok: ok };
      if (ok) st.right++;
      drawHabits();
    }
    var goodBtn = btn('good', { vi: 'Tốt', en: 'Good' }, function () { answer(true); }, '.dg3-big.good');
    var badBtn = btn('bad', { vi: 'Chưa tốt', en: 'Not good' }, function () { answer(false); }, '.dg3-big.bad');
    var nextCard = btn('next-card', { vi: 'Thẻ tiếp', en: 'Next card' }, function () {
      if (!st.answered) return;
      var id = st.queue.shift();
      if (!st.answered.ok) st.queue.push(id);   // a wrong card comes back at the end
      st.answered = null;
      if (!st.queue.length) ctx.done('habits');
      drawHabits();
    });
    var restart = btn('restart', { vi: 'Chơi lại', en: 'Play again' }, function () {
      st.queue = HABITS.map(function (x) { return x.id; }); st.answered = null; st.right = 0; st.tries = 0; drawHabits();
    });
    hPane.appendChild(hFig); hPane.appendChild(hName);
    hPane.appendChild(h('div.dg3-row', null, [goodBtn, badBtn]));
    hPane.appendChild(h('div.dg3-row', null, [nextCard, restart]));
    hPane.appendChild(hOut); hPane.appendChild(hMsg);
    function drawHabits() {
      KL.ui.clear(hOut);
      hOut.appendChild(bi({ vi: 'Còn ' + st.queue.length + ' thẻ', en: st.queue.length + ' cards left' }, 'span', 'wk-value'));
      hOut.appendChild(bi({ vi: 'Đúng ngay: ' + st.right + '/' + st.tries, en: 'Right: ' + st.right + '/' + st.tries }, 'span', 'wk-value'));
      KL.ui.clear(hMsg); KL.ui.clear(hName); KL.ui.clear(hFig);
      if (!st.queue.length) {
        hMsg.appendChild(bi({ vi: 'Xong cả 10 thẻ! Con đã biết thói quen nào giữ cho cơ quan tiêu hoá khoẻ.', en: 'All 10 cards done! You know which habits keep your digestive system healthy.' }));
        goodBtn.disabled = badBtn.disabled = nextCard.disabled = true;
        return;
      }
      var x = model.habit(st.queue[0]);
      hFig.appendChild(svgBox(habitSvg(x.id), x.name));
      hName.appendChild(bi(x.name));
      goodBtn.disabled = badBtn.disabled = !!st.answered;
      nextCard.disabled = !st.answered;
      if (!st.answered) hMsg.appendChild(bi({ vi: 'Thói quen này tốt hay chưa tốt cho cơ quan tiêu hoá?', en: 'Is this habit good or not good for the digestive system?' }));
      else {
        var verdict = x.good ? { vi: 'Đây là thói quen tốt.', en: 'This is a good habit.' } : { vi: 'Đây là thói quen chưa tốt.', en: 'This is not a good habit.' };
        hMsg.appendChild(bi(st.answered.ok ? { vi: 'Đúng rồi! ' + verdict.vi, en: 'Right! ' + verdict.en } : { vi: 'Chưa đúng. ' + verdict.vi + ' Thẻ này sẽ quay lại sau.', en: 'Not quite. ' + verdict.en + ' This card will come back later.' }));
        hMsg.appendChild(bi(x.why));
      }
    }

    wrap.appendChild(tPane); wrap.appendChild(hPane);
    function show() {
      tPane.hidden = st.view !== 'trip'; hPane.hidden = st.view !== 'habits';
      if (st.view === 'trip') drawTrip(); else drawHabits();
    }
    show();
    return { destroy: function () {} };
  }
  riceTrip.model = model;

  KL.registerWidget('s3-digestion/rice-trip', riceTrip);
})(typeof window !== 'undefined' ? window : globalThis);
