/* [Opus] p8-pressure widgets.
 * "p8-pressure/sand", version 7: five games, guess first. "face": one brick each side, which sinks deeper; "force": which arrow is the
 * pressing force; "stack": different faces and stacks, which sinks deeper; "same": how many bricks sink just as deep as the other side;
 * "life": what a change does to the dent, and why. Only the first guess of a case counts.
 * The brick is 20 cm x 10 cm x 5 cm, 3 kg (weight 30 N with g ≈ 10 N/kg). Drawing rules: front faces 4 px per cm, the depth of a dent
 * proportional to p (0,006 px per Pa, exaggerated), the face on the sand drawn below at 3 px per cm in cells of 50 cm2.
 * In "life" the pictures only say deeper or shallower.
 * Pure model: KL.widgets['p8-pressure/sand'].model (no DOM, unit-tested).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var G = 10;   // N per kg, approximate value used in Grade 8 exercises (weight of 1 kg ≈ 10 N)
  var BRICK = { a: 20, b: 10, c: 5, m: 3 };   // cm, cm, cm, kg
  /* Each way of standing the brick: w x d is the face on the sand (cm), h is the height of one brick (cm). */
  var FACES = [
    { id: 'big',   name: { vi: 'Mặt lớn', en: 'Big face' },      w: 20, d: 10, h: 5 },
    { id: 'mid',   name: { vi: 'Mặt vừa', en: 'Middle face' },   w: 20, d: 5,  h: 10 },
    { id: 'small', name: { vi: 'Mặt nhỏ', en: 'Small face' },    w: 10, d: 5,  h: 20 }
  ];
  var MAX_COUNT = 3, SINK_PER_PA = 0.006;

  function round(x, k) { var p = Math.pow(10, k == null ? 6 : k); return Math.round(x * p) / p; }

  var model = {
    G: G, BRICK: BRICK, FACES: FACES, MAX_COUNT: MAX_COUNT, SINK_PER_PA: SINK_PER_PA,
    /** Weight in N of a mass in kg (g ≈ 10 N/kg). */
    weight: function (mKg) { return round(mKg * G); },
    /** p = F / S with F in N and S in m2 -> Pa (N/m2). NaN when S <= 0 or F is not a number. */
    pressure: function (F, S_m2) { return (S_m2 > 0 && isFinite(F)) ? round(F / S_m2) : NaN; },
    /** cm2 -> m2: divide by 10 000 (1 m2 = 100 cm x 100 cm). */
    cm2ToM2: function (x) { return round(x / 10000, 8); },
    /** m2 -> cm2: multiply by 10 000. */
    m2ToCm2: function (x) { return round(x * 10000, 6); },
    face: function (id) { return FACES.filter(function (f) { return f.id === id; })[0] || null; },
    /** Area of a face of the brick in cm2: big 200, mid 100, small 50. null for an unknown face. */
    area: function (faceId) { var f = model.face(faceId); return f ? f.w * f.d : null; },
    /** `count` bricks (1-3) stacked on `face`: { face, count, F (N), Scm2, S (m2), p (Pa), height (cm) }. null if invalid. */
    brick: function (faceId, count) {
      var f = model.face(faceId);
      if (!f || count !== Math.floor(count) || count < 1 || count > MAX_COUNT) return null;
      var F = model.weight(BRICK.m) * count, Scm2 = f.w * f.d, S = model.cm2ToM2(Scm2);
      return { face: f.id, count: count, F: F, Scm2: Scm2, S: S, p: model.pressure(F, S), height: f.h * count };
    },
    /** How deep the stack sinks, in drawing units: proportional to p (6 units per 1000 Pa). 0 for p <= 0 or not a number. */
    sinkDepth: function (p) { return p > 0 && isFinite(p) ? round(p * SINK_PER_PA, 3) : 0; },
    /** The face that really sinks deepest with 1 brick (smallest area): 'small'. */
    deepestFace: function () { return FACES.slice().sort(function (a, b) { return a.w * a.d - b.w * b.d; })[0].id; },
    /** Every setup the widget offers, sorted from the smallest to the biggest pressure. */
    setups: function () {
      var out = [];
      FACES.forEach(function (f) { for (var n = 1; n <= MAX_COUNT; n++) out.push(model.brick(f.id, n)); });
      return out.sort(function (a, b) { return a.p - b.p; });
    },
    /** Number text: Vietnamese decimal comma, English decimal point; from 5 digits on groups of 3 (6000; 18 000 in Vietnamese, 18,000 in English). */
    num: function (x, lang) {
      var s = String(round(x, 6)), parts = s.split('.'), int = parts[0];
      if (int.replace('-', '').length >= 5) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : ' ');
      return parts.length > 1 ? int + (lang === 'en' ? '.' : ',') + parts[1] : int;
    }
  };

  var NEED = 3, TASK = { face: 'faces', force: 'explain', stack: 'stack', same: 'same-p', life: 'deepest' };
  /** right: number of cases right in each game, for example { face: 3 } */
  function tasksDone(right) {
    var out = {};
    Object.keys(TASK).forEach(function (k) { if (((right || {})[k] || 0) >= NEED) out[TASK[k]] = true; });
    return out;
  }

  /** First tries of a group of cases. A miss locks the case until a NEW one is right the first time; when every case left is
   *  locked, the others open again. The one just missed stays shut unless it is the last one. */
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
          var others = ids.filter(function (k) { return k !== id && !ok[k]; });
          lock[id] = true;
          if (others.every(function (k) { return lock[k]; })) {
            out.reopened = true;
            (others.length ? others : [id]).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- cases: the places of the right button are 0 1 1 2, 1 1 2 2, 0 0 2 2, 1 1 0 0 and 2 1 1 0 ---------- */
  /** Vietnamese numbers stay on one line with their unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:N|cm²|cm)(?![\p{L}\d²]))/gu, '$1\u00a0'), en: en }; }
  /* a side is [face, number of bricks]; a third item 1 = the brick is turned so that its short side is in front */
  var FACE = [
    { id: 'f1', a: ['small', 1], b: ['mid', 1] },
    { id: 'f2', a: ['big', 1], b: ['big', 1, 1] },
    { id: 'f3', a: ['mid', 1, 1], b: ['mid', 1] },
    { id: 'f4', a: ['big', 1], b: ['mid', 1, 1] }
  ];
  var STACK = [
    { id: 'k1', a: ['big', 3], b: ['mid', 1] },
    { id: 'k2', a: ['small', 1], b: ['big', 3] },
    { id: 'k3', a: ['big', 3], b: ['mid', 2] },
    { id: 'k4', a: ['mid', 1], b: ['mid', 3] }
  ];
  /* how many bricks on face b sink as deep as side a */
  var SAME = [
    { id: 's1', a: ['mid', 1], b: 'big', ask: [1, 2, 3] },
    { id: 's2', a: ['small', 1], b: 'big', ask: [3, 4, 5] },
    { id: 's3', a: ['big', 2], b: 'mid', ask: [1, 2, 3] },
    { id: 's4', a: ['small', 1], b: 'mid', ask: [2, 3, 4] }
  ];
  /* at: the point on the pressed surface; into: direction into the surface, in degrees (0 = right, 90 = down); dirs: arrows 1, 2, 3 */
  var FORCE = [
    { id: 'a1', at: [262, 130], into: 0, dirs: [90, 0, 180] },
    { id: 'a2', at: [200, 150], into: 90, dirs: [0, 90, 270] },
    { id: 'a3', at: [200, 152], into: 120, dirs: [30, 90, 120] },
    { id: 'a4', at: [200, 122], into: 270, dirs: [90, 180, 270] }
  ];
  /* dent: depth in px before and after the change, only "deeper or shallower" */
  var LIFE = [
    { id: 'd1', key: 2, dent: [46, 14] },
    { id: 'd2', key: 1, dent: [16, 48] },
    { id: 'd3', key: 1, dent: [10, 46] },
    { id: 'd4', key: 0, dent: [12, 34] }
  ];

  /** pressure of a side, any number of bricks */
  function pOf(side) { return model.pressure(model.weight(BRICK.m) * side[1], model.cm2ToM2(model.area(side[0]))); }
  /** newtons on each 50 cm2 cell of the face on the sand */
  function perCell(side) { return round(30 * side[1] / (model.area(side[0]) / 50)); }
  /** place of the right button */
  function answer(game, c) {
    if (game === 'face' || game === 'stack') return 1 + Math.sign(pOf(c.b) - pOf(c.a));
    if (game === 'same') return c.ask.findIndex(function (k) { return pOf([c.b, k]) === pOf(c.a); });
    if (game === 'force') return c.dirs.indexOf(c.into);
    return c.key;
  }

  /* ---------- drawings ---------- */
  var INK = '#1e293b', RED = '#b91c1c', GREY = '#64748b', BLUE = '#0369a1';
  var BR_FRONT = '#d9653b', BR_TOP = '#f2a27e', BR_SIDE = '#b44a26', BR_EDGE = '#7c2d12', SAND = '#fcd34d', SAND_TOP = '#fef3c7', SAND_EDGE = '#b45309';
  var PX = 4, OBL = 0.35, TOP = 196, BOT = 276, GAP = 34, CELL = 3;
  function n1(v) { return +v.toFixed(2); }
  function label(x, y, vi, en, color, size) { return S.t(x, y, vi, en == null ? vi : en, { size: size || 22, weight: 800, fill: color || INK }); }
  function rect(cls, x, y, w, h, fill, stroke, extra) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke) { return '<polygon points="' + pts.map(function (p) { return n1(p[0]) + ',' + n1(p[1]); }).join(' ') + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"' : '') + '/>'; }
  function tag(svg, cls) { return svg.replace('<path ', '<path class="' + cls + '" '); }
  function shape(side) { var f = model.face(side[0]); return { id: f.id, w: side[2] ? f.d : f.w, d: side[2] ? f.w : f.d, h: f.h }; }
  /** sand of one half: x is its left edge; 28 px deep, so the deepest brick (20 cm) just fits */
  function sandBox(x, top, bot) { return poly([[x, top], [x + 156, top], [x + 184, top - 28], [x + 28, top - 28]], SAND_TOP, SAND_EDGE) + poly([[x + 156, top], [x + 184, top - 28], [x + 184, bot - 28], [x + 156, bot]], '#f2c230', SAND_EDGE) + rect('', x, top, 156, bot - top, SAND, SAND_EDGE); }
  /** red bracket: how deep something went in */
  function bracket(x, top, dep) {
    return '<path class="dent" data-depth="' + n1(dep) + '" d="M' + n1(x - 6) + ',' + top + 'H' + n1(x + 6) + ' M' + n1(x) + ',' + top + 'V' + n1(top + dep) + ' M' + n1(x - 6) + ',' + n1(top + dep) + 'H' + n1(x + 6) + '" fill="none" stroke="' + RED + '" stroke-width="4"/>';
  }
  /** n bricks over the sand (dep = null) or sunk by dep px */
  function pile(cx, side, dep) {
    var f = shape(side), w = f.w * PX, h = f.h * PX, o = f.d * PX * OBL, x = cx - w / 2, yb = dep == null ? TOP - GAP : TOP + dep, out = '';
    for (var k = 0; k < side[1]; k++) {
      var b = yb - k * h, t = b - h;
      out += poly([[x + w, b], [x + w + o, b - o], [x + w + o, t - o], [x + w, t]], BR_SIDE, BR_EDGE);
      if (k === side[1] - 1) out += poly([[x, t], [x + w, t], [x + w + o, t - o], [x + o, t - o]], BR_TOP, BR_EDGE);
      out += rect('brick', x, t, w, h, BR_FRONT, BR_EDGE, ' data-w="' + f.w + '" data-h="' + f.h + '"');
    }
    if (dep != null) {   // sand in front of the sunk part: the side face disappears, the front face stays visible through the glass
      out += rect('', x, TOP, w, dep, SAND, null, ' opacity="0.4"') + poly([[x + w + 1, TOP], [x + w + o + 1.5, TOP - o + 0.5], [x + w + o + 1.5, TOP]], SAND_TOP) + rect('', x + w + 1, TOP, o + 1, dep + 1, SAND) +
        '<path d="M' + n1(x - 4) + ',' + TOP + 'H' + n1(x + w + 4) + '" fill="none" stroke="' + SAND_EDGE + '" stroke-width="2.5" stroke-dasharray="6 4"/>' + bracket(x - 13, TOP, dep);
    }
    return out;
  }
  /** the face on the sand seen from below, long side across, in cells of 50 cm2 (10 cm x 5 cm) */
  function cells(cx, faceId, y) {
    var f = model.face(faceId), long = Math.max(f.w, f.d), short = Math.min(f.w, f.d), out = '';
    for (var i = 0; i < long / 10; i++) for (var j = 0; j < short / 5; j++) out += rect('cell', cx - long * CELL / 2 + i * 10 * CELL, y - short * CELL / 2 + j * 5 * CELL, 10 * CELL, 5 * CELL, BR_TOP, BR_EDGE);
    return out;
  }
  function half(i, side, seen, unknown) {
    var x = i ? 208 : 8, cx = x + 82, mid = x + 92, F = side[1] * 30, S2 = model.area(side[0]) + ' cm²', each = perCell(side);
    return sandBox(x, TOP, BOT) + pile(cx, side, seen ? model.sinkDepth(pOf(side)) : null) + label(x + 18, 34, 'AB'[i], null, i ? BLUE : RED, 24) + (seen ? '' : label(cx, 246, '?', null, RED, 26)) +
      cells(mid, side[0], 302) + label(mid, 342, (unknown ? '?' : F) + ' N, ' + S2, null, INK, 21) +
      (seen ? label(mid, 370, 'mỗi ô ' + model.num(each, 'vi') + ' N', model.num(each, 'en') + ' N per cell', RED) : '');
  }
  function pairPicture(c, seen) { return half(0, c.a, seen) + half(1, c.b, seen); }
  function samePicture(c, seen, i) { return half(0, c.a, seen) + (seen ? half(1, [c.b, c.ask[i]], true) : half(1, [c.b, 1], false, true)); }

  var LEN = 74;
  function rad(d) { return d * Math.PI / 180; }
  function scene(id) {
    var wood = '#d6a25e', edge = '#78350f', skin = '#fcd9bd';
    if (id === 'a1') return rect('surface', 262, 30, 24, 200, '#e2e8f0', '#94a3b8') + rect('', 214, 100, 48, 60, '#818cf8', '#3730a3') + rect('', 90, 106, 124, 46, skin, '#c2410c', ' rx="20"');
    if (id === 'a2') return rect('surface', 40, 150, 320, 16, wood, edge) + rect('', 56, 166, 14, 68, wood, edge) + rect('', 330, 166, 14, 68, wood, edge) + rect('', 140, 128, 120, 22, '#818cf8', '#3730a3') + rect('', 148, 106, 104, 22, '#fca5a5', '#991b1b');
    if (id === 'a3') {   // slope of 30 degrees through (200, 152), going down to the right; the box stands on it
      var u = [Math.cos(rad(30)), Math.sin(rad(30))], n = [u[1], -u[0]], at = function (s, t) { return [200 + s * u[0] + t * n[0], 152 + s * u[1] + t * n[1]]; };
      return poly([at(-170, 0), at(166, 0), [at(-170, 0)[0], at(166, 0)[1]]], '#e7e5e4', '#57534e') + poly([at(-42, 0), at(42, 0), at(42, 62), at(-42, 62)], '#fdba74', '#9a3412');
    }
    return rect('surface', 40, 102, 320, 20, '#e2e8f0', '#94a3b8') + rect('', 191, 122, 18, 110, wood, edge) + rect('', 40, 232, 320, 12, '#d6d3d1', '#57534e');
  }
  function forcePicture(c, seen) {
    var ok = c.dirs.indexOf(c.into), x = c.at[0], y = c.at[1], out = scene(c.id);
    c.dirs.forEach(function (d, i) {
      var ux = Math.cos(rad(d)), uy = Math.sin(rad(d)), lit = seen && i === ok;
      out += tag(S.arrow(x, y, n1(x + LEN * ux), n1(y + LEN * uy), lit ? RED : seen ? '#94a3b8' : BLUE, lit ? 7 : 5), lit ? 'lit' : 'arrow');
      var side = c.id === 'a3' && d === 90 ? 8 : 0;
      out += rect('badge', x + (LEN + 20) * ux + side - 15, y + (LEN + 20) * uy - 15, 30, 30, '#fff', lit ? RED : BLUE, ' rx="15"') + label(n1(x + (LEN + 20) * ux + side), n1(y + (LEN + 20) * uy + 7), String(i + 1), null, lit ? RED : BLUE);
    });
    if (seen) {   // right angle between the arrow and the surface
      var a = rad(c.into), i1 = [Math.cos(a), Math.sin(a)], s1 = [-i1[1], i1[0]], k = 15;
      out += '<path class="square" d="M' + n1(x + k * s1[0]) + ',' + n1(y + k * s1[1]) + ' L' + n1(x + k * (s1[0] + i1[0])) + ',' + n1(y + k * (s1[1] + i1[1])) + ' L' + n1(x + k * i1[0]) + ',' + n1(y + k * i1[1]) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    }
    return out + '<circle class="point" cx="' + x + '" cy="' + y + '" r="6" fill="' + INK + '" stroke="#fff" stroke-width="2"/>';
  }

  var LTOP = 214, LBOT = 288;
  function thing(id, after, cx, yb) {
    var wood = '#d6a25e', edge = '#78350f';
    if (id === 'd1') return rect('', cx - 5, yb - 118, 10, 118, '#94a3b8', '#334155') + rect('', cx - 8, yb - 122, 16, 34, '#1e293b') + (after ? rect('ring', cx - 34, yb - 10, 68, 8, BLUE, '#0c4a6e') : '') + S.arrow(cx + 34, yb - 122, cx + 34, yb - 76, RED, 5);
    if (id === 'd2') return (after ? poly([[cx - 9, yb - 116], [cx + 9, yb - 116], [cx + 9, yb - 26], [cx, yb], [cx - 9, yb - 26]], '#f8fafc', '#334155') : rect('', cx - 9, yb - 116, 18, 116, '#f8fafc', '#334155')) + S.arrow(cx + 34, yb - 122, cx + 34, yb - 76, RED, 5);
    if (id === 'd3') return (after ? rect('', cx - 4, yb - 118, 8, 66, wood, edge) + rect('', cx - 4, yb - 54, 8, 54, '#94a3b8', '#334155') : '<path d="M' + (cx + 30) + ',' + (yb - 6) + ' L' + (cx + 52) + ',' + (yb - 92) + '" fill="none" stroke="' + edge + '" stroke-width="8" stroke-linecap="round"/>' + rect('', cx - 34, yb - 8, 68, 8, '#94a3b8', '#334155')) + S.arrow(after ? cx + 34 : cx, yb - 122, after ? cx + 34 : cx, yb - 76, RED, 5);
    var level = after ? 62 : 18;
    return '<path d="M' + (cx - 40) + ',' + (yb - 74) + ' Q' + cx + ',' + (yb - 138) + ' ' + (cx + 40) + ',' + (yb - 74) + '" fill="none" stroke="#475569" stroke-width="4"/>' + rect('', cx - 40, yb - 74, 80, 74, '#fecaca', '#991b1b') + rect('water', cx - 38, yb - 2 - level, 76, level, '#38bdf8');
  }
  function lifePicture(c, seen) {
    return [0, 1].map(function (i) {
      var x = i ? 208 : 8, cx = x + 78, dep = i && !seen ? -20 : c.dent[i], yb = LTOP + dep, inside = dep > 0 ? rect('', x + 1, LTOP, 154, dep, SAND, null, ' opacity="0.35"') : '';
      return sandBox(x, LTOP, LBOT) + thing(c.id, !!i, cx, yb) + inside + label(x + 92, 30, i ? 'Sau' : 'Trước', i ? 'After' : 'Before') + (dep > 0 ? bracket(x + 16, LTOP, dep) : label(cx, 262, '?', null, RED, 26));
    }).join('');
  }

  /* ---------- words ---------- */
  function sideWords(side, l) {
    var f = shape(side), n = side[1];
    return l === 'vi' ? n + ' viên, mặt chạm cát ' + f.w + ' × ' + f.d + ' cm' : n + (n > 1 ? ' bricks' : ' brick') + ', face on the sand ' + f.w + ' × ' + f.d + ' cm';
  }
  function pairWhy(sides) {
    var a = perCell(sides[0]), b = perCell(sides[1]), w = 1 + Math.sign(b - a);
    var vi = 'Mỗi ô bên A chịu ' + model.num(a, 'vi') + ' N, mỗi ô bên B chịu ' + model.num(b, 'vi') + ' N. ', en = 'Each cell takes ' + model.num(a, 'en') + ' N under A and ' + model.num(b, 'en') + ' N under B. ';
    return w === 1 ? q(vi + 'Hai bên lún sâu bằng nhau.', en + 'Both sink equally deep.') : q(vi + 'Bên ' + 'AB'[w / 2] + ' lún sâu hơn.', en + 'AB'[w / 2] + ' sinks deeper.');
  }
  var AB = [q('A sâu hơn', 'A is deeper'), q('Bằng nhau', 'The same'), q('B sâu hơn', 'B is deeper')];
  var FORCE_W = {
    a1: { what: q('Tay ấn miếng lau vào bảng.', 'A hand presses a wiper onto a board.'), on: q('miếng lau lên mặt bảng', 'the wiper on the board'),
      alt: q('Bảng dựng đứng, tay ấn miếng lau vào bảng', 'An upright board; a hand presses a wiper onto it'), why: q('Mặt bảng dựng đứng, nên áp lực nằm ngang và hướng vào bảng.', 'The board is upright, so the pressing force points sideways, into the board.') },
    a2: { what: q('Chồng sách nằm yên trên bàn.', 'A pile of books lies still on a table.'), on: q('chồng sách lên mặt bàn', 'the books on the table'),
      alt: q('Chồng sách nằm trên mặt bàn nằm ngang', 'A pile of books on a level table'), why: q('Mặt bàn nằm ngang, nên áp lực hướng thẳng xuống, vào mặt bàn.', 'The table is level, so the pressing force points straight down, into the table.') },
    a3: { what: q('Thùng hàng nằm yên trên mặt dốc.', 'A box rests on a slope.'), on: q('thùng hàng lên mặt dốc', 'the box on the slope'),
      alt: q('Thùng hàng nằm trên mặt dốc nghiêng 30 độ', 'A box on a 30 degree slope'), why: q('Mặt dốc nghiêng, nên áp lực cũng nghiêng theo để vuông góc với mặt dốc. Mũi tên thẳng đứng không vuông góc với mặt dốc.', 'The surface is tilted, so the pressing force is tilted too, at right angles to the slope. The vertical arrow is not at right angles to it.') },
    a4: { what: q('Cây cột chống chặt vào trần nhà.', 'A post is wedged tightly against a ceiling.'), on: q('cây cột lên trần nhà', 'the post on the ceiling'),
      alt: q('Cây cột đứng trên sàn, đầu trên chống vào trần', 'A post standing on the floor, its top against the ceiling'), why: q('Cột ép vào trần từ dưới lên, nên áp lực hướng thẳng lên, vào trần nhà.', 'The post presses on the ceiling from below, so the force points straight up, into the ceiling.') }
  };
  var ARROW = { 0: q('sang phải', 'to the right'), 30: q('dọc theo mặt dốc', 'along the slope'), 90: q('thẳng xuống', 'straight down'), 120: q('xiên xuống bên trái', 'down to the left'), 180: q('sang trái', 'to the left'), 270: q('thẳng lên', 'straight up') };
  var LIFE_W = {
    d1: { ask: q('Gậy leo núi được lắp thêm một vành rộng sát đầu gậy. Con chống gậy xuống cát, ấn mạnh như cũ. Vết lún thế nào?', 'A hiking pole gets a wide ring near its tip. You push it into sand as hard as before. What happens to the dent?'),
      alt: q('Trước là gậy đầu nhỏ. Sau là gậy có vành rộng ở đầu', 'Before: a pole with a thin tip. After: the same pole with a wide ring at the tip'), why: q('Vành rộng nằm lên mặt cát, nên cùng lực ấy trải ra rộng hơn. Áp suất giảm, gậy lún nông hơn.', 'The wide ring rests on the sand, so the same force is spread over more area. The pressure drops and the pole sinks less.') },
    d2: { ask: q('Cọc ô che nắng đầu bằng được thay bằng cọc đầu nhọn. Con ấn cọc xuống cát, mạnh như cũ. Vết lún thế nào?', 'A beach umbrella pole with a flat end is changed for one with a sharp end. You push it into sand as hard as before. What happens to the dent?'),
      alt: q('Trước là cọc đầu bằng. Sau là cọc đầu nhọn', 'Before: a pole with a flat end. After: a pole with a sharp end'), why: q('Cùng lực ấy dồn vào đầu nhọn rất nhỏ. Áp suất tăng, cọc cắm sâu hơn.', 'The same force goes onto a tiny sharp end. The pressure rises and the pole goes in deeper.') },
    d3: { ask: q('Con úp phẳng cái xẻng xuống cát rồi ấn. Sau đó con dựng xẻng lên, ấn bằng lưỡi xẻng, mạnh như cũ. Vết lún thế nào?', 'You lay a spade flat on sand and push. Then you stand it up and push on its edge, as hard as before. What happens to the dent?'),
      alt: q('Trước là xẻng úp phẳng trên cát. Sau là xẻng dựng đứng trên lưỡi', 'Before: a spade lying flat on the sand. After: the spade standing on its edge'), why: q('Cùng lực ấy dồn vào lưỡi xẻng mỏng. Áp suất tăng, xẻng cắm sâu hơn.', 'The same force goes onto the thin edge. The pressure rises and the spade goes in deeper.') },
    d4: { ask: q('Xô nước vơi đứng trên cát. Con đổ thêm nước cho gần đầy. Đáy xô vẫn rộng như cũ. Vết lún thế nào?', 'A bucket with a little water stands on sand. You add water until it is almost full. Its base is as wide as before. What happens to the dent?'),
      alt: q('Trước là xô còn ít nước. Sau là xô gần đầy nước', 'Before: a bucket with a little water. After: the bucket almost full'), why: q('Thêm nước thì xô nặng hơn, ép mạnh hơn lên đáy rộng như cũ. Áp suất tăng, xô lún sâu hơn.', 'More water makes the bucket heavier, so it presses harder on the same area. The pressure rises and the bucket sinks deeper.') }
  };
  var LIFE_O = [q('Sâu hơn, vì ép mạnh hơn', 'Deeper: it presses harder'), q('Sâu hơn, vì chỗ chạm nhỏ đi', 'Deeper: it touches less area'), q('Nông hơn, vì chỗ chạm rộng ra', 'Shallower: it touches more area')];
  var CELL_HINT = 'Hình màu cam dưới khay là mặt chạm cát, chia thành các ô 50 cm². Con thử tính xem mỗi ô chịu bao nhiêu niutơn.', CELL_HINT_EN = 'The orange shape under each tray is the face on the sand, split into 50 cm² cells. Try to work out how many newtons each cell takes.';
  function pairAlt(c, seen, right) {
    function one(s, l) { return sideWords(s, l) + (seen ? (l === 'vi' ? ', mỗi ô chịu ' : ', each cell takes ') + model.num(perCell(s), l) + ' N' : ''); }
    return q('Hai khay cát. A có ' + one(c.a, 'vi') + '. B có ' + (right ? one(right, 'vi') : 'gạch đặt mặt ' + model.area(c.b) + ' cm², chưa biết mấy viên') + '.', 'Two trays of sand. A: ' + one(c.a, 'en') + '. B: ' + (right ? one(right, 'en') : 'bricks on a ' + model.area(c.b) + ' cm² face, number not known yet') + '.');
  }
  var GAMES = {
    face: {
      tab: q('Đổi mặt gạch', 'Turn the brick'), list: FACE, height: 406, draw: pairPicture,
      alt: function (c, seen) { return pairAlt(c, seen, c.b); },
      ask: function () { return q('Mỗi bên có một viên gạch giống hệt nhau, chỉ khác cách đặt. Đặt xuống cát, bên nào lún sâu hơn?', 'Each side has one brick. The bricks are identical but placed differently. Which one sinks deeper into the sand?'); },
      label: function (c, i) { return AB[i]; }, why: function (c) { return pairWhy([c.a, c.b]); }, hint: q(CELL_HINT, CELL_HINT_EN)
    },
    force: {
      tab: q('Tìm áp lực', 'Find the pressing force'), list: FORCE, height: 270, draw: forcePicture,
      alt: function (c, seen) {
        var w = FORCE_W[c.id], ok = c.dirs.indexOf(c.into);
        function list(l) { return c.dirs.map(function (d, i) { return (i + 1) + ' ' + ARROW[d][l]; }).join(', '); }
        return q(w.alt.vi + '. Mũi tên ' + list('vi') + '.' + (seen ? ' Mũi tên ' + (ok + 1) + ' tô đỏ.' : ''), w.alt.en + '. Arrows: ' + list('en') + '.' + (seen ? ' Arrow ' + (ok + 1) + ' is red.' : ''));
      },
      ask: function (c) { var w = FORCE_W[c.id]; return q(w.what.vi + ' Mũi tên nào vẽ đúng áp lực của ' + w.on.vi + '?', w.what.en + ' Which arrow shows the pressing force of ' + w.on.en + '?'); },
      label: function (c, i) { return q('Mũi tên ' + (i + 1), 'Arrow ' + (i + 1)); }, why: function (c) { return FORCE_W[c.id].why; },
      hint: q('Áp lực là lực ép vuông góc với mặt bị ép. Con tìm mặt bị ép trước nhé.', 'A pressing force pushes at right angles to the surface. Find the surface first.')
    },
    stack: {
      tab: q('Chồng gạch', 'Stack the bricks'), list: STACK, height: 406, draw: pairPicture,
      alt: function (c, seen) { return pairAlt(c, seen, c.b); },
      ask: function () { return q('Số viên gạch và cách đặt đều có thể khác nhau. Bên nào lún sâu hơn?', 'The number of bricks and the way they are placed may both differ. Which side sinks deeper?'); },
      label: function (c, i) { return AB[i]; }, why: function (c) { return pairWhy([c.a, c.b]); }, hint: q(CELL_HINT, CELL_HINT_EN)
    },
    same: {
      tab: q('Lún bằng nhau', 'Equal dents'), list: SAME, height: 406, draw: samePicture,
      alt: function (c, seen, i) { return pairAlt(c, seen, seen ? [c.b, c.ask[i]] : null); },
      ask: function (c) { return q('Bên B phải chồng mấy viên, đặt mặt ' + model.area(c.b) + ' cm² xuống cát, để lún sâu bằng bên A?', 'How many bricks must be stacked on side B, on their ' + model.area(c.b) + ' cm² face, to sink as deep as side A?'); },
      label: function (c, i) { return q(c.ask[i] + ' viên', c.ask[i] + (c.ask[i] > 1 ? ' bricks' : ' brick')); },
      why: function (c, i) { return pairWhy([c.a, [c.b, c.ask[i]]]); }, hint: q(CELL_HINT, CELL_HINT_EN)
    },
    life: {
      tab: q('Ngoài bãi cát', 'On the beach'), list: LIFE, height: 300, draw: lifePicture,
      alt: function (c, seen) { var w = LIFE_W[c.id], r = c.key === 2 ? q('Lần sau lún nông hơn.', 'The second dent is shallower.') : q('Lần sau lún sâu hơn.', 'The second dent is deeper.'); return q(w.alt.vi + '.' + (seen ? ' ' + r.vi : ''), w.alt.en + '.' + (seen ? ' ' + r.en : '')); },
      ask: function (c) { return LIFE_W[c.id].ask; },
      label: function (c, i) { return LIFE_O[i]; }, why: function (c) { return LIFE_W[c.id].why; },
      hint: q('Con xem lực ép có đổi không, rồi xem chỗ chạm cát có đổi không. Hình chỉ cho biết sâu hơn hay nông hơn.', 'Check whether the push changes, then whether the area touching the sand changes. The picture only shows deeper or shallower.')
    }
  };
  function picture(game, c, seen, i) { return S.card(GAMES[game].draw(c, seen, i), GAMES[game].height); }

  function sand(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, redraw = [], mode = 'face', reported = {};
    KL.ui.addStyle('p8-pressure', '.pr8 .kl-svg{max-width:460px;display:block;margin:.6rem auto}.pr8 .wk-seg{flex-wrap:wrap}.pr8 .wk-seg button{min-height:46px;min-width:48px}.pr8 .wk-group{margin-top:.6rem}');
    var wrap = h('div.pr8');
    host.appendChild(wrap);

    /* buttons are made once and only their state changes, so the keyboard focus stays */
    function seg(role, title, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) {
      return { pressed: mode === v, label: q(GAMES[v].tab.vi + (reported[TASK[v]] ? ' ✓' : ''), GAMES[v].tab.en + (reported[TASK[v]] ? ' ✓' : '')) };
    }, function (v) { mode = v; }));

    var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], b = marks(g.list.map(function (c) { return c.id; })), st = { at: 0, pick: null, seen: false, note: null }, was = '';
      function now() { return g.list[st.at]; }
      var pic = S.create(400, g.height, { alt: g.alt(g.list[0], false) });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', q('Con xem câu nào?', 'Which case?'), [0, 1, 2, 3], function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q('Câu ' + (i + 1) + t, 'Case ' + (i + 1) + t) };
        }, function (i) {
          st.at = i; st.seen = !!b.ok[now().id]; st.pick = st.seen ? answer(key, now()) : null;
          st.note = st.seen ? g.why(now(), st.pick) : b.lock[now().id] ? WAIT : null;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), i) }; }, function (i) {
          var c = now(), right = answer(key, c) === i, f, res, tail, count = {};
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = true; f = g.why(c, i);
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? (b.lock[c.id] ? q(' Con được thử lại các câu sai trước đó.', ' You can try the ones you missed earlier again.') : q(' Con được thử lại câu này.', ' You can try this one again.')) : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          count[key] = b.count();
          Object.keys(tasksDone(count)).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
        }),
        msg, h('p.wk-label', { style: 'margin-top:.6rem' }, [bi(g.hint)])]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = picture(key, c, st.seen, st.pick).replace(/^<svg[^>]*>|<\/svg>$/g, '');
        pic.setAttribute('aria-label', KL.i18n.plain(g.alt(c, st.seen, st.pick)));
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi hình mới hiện kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then the picture shows the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  Object.assign(model, { NEED: NEED, GAMES: GAMES, marks: marks, answer: answer, pOf: pOf, perCell: perCell, tasksDone: tasksDone, picture: picture });
  sand.model = model;

  KL.registerWidget('p8-pressure/sand', sand);
})(typeof window !== 'undefined' ? window : globalThis);
