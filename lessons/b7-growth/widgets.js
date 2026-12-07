/* [Opus] b7-growth widgets: "vườn ươm" (plant nursery) + ordering life cycles.
 *
 * "b7-growth/nursery"
 *   Mode 1 (grow): a bean seedling in a pot, 4 cm tall, with a red ribbon tied 2 cm above the soil. The child sets
 *   the temperature, the water and the light (3 levels each: too little / just right / too much) and presses
 *   "one week passes" (up to 6 weeks).
 *     - growth(conditions): relative growth this week, 1 = best. Each factor multiplies it; every factor is best at the
 *       MIDDLE level (too cold or too hot, too dry or waterlogged, too dim or harsh sun all slow growth).
 *     - height gain per week = 6 cm x growth. Dim light: the stem stretches (etiolation), so with only the light
 *       too low it gains 6 cm x 1.15 = 6.9 cm, MORE than in good light, but the stem is thin, the leaves small and pale,
 *       growth stays 0.4 and it does not flower: the plant grows longer, not bigger.
 *     - development: from 20 cm the plant flowers, from 26 cm it makes pods (only when it is not wilting and has light).
 *     - the ribbon never moves: the stem gets longer only at its tip (apical meristem).
 *   All numbers are an ILLUSTRATIVE model (qualitative, right direction), not measurements; the lesson says so.
 *   Mode 2 (order): tap the stages of a life cycle in order (butterfly, frog, mosquito, chicken).
 *
 * Pure model (no DOM) for tests: KL.widgets['b7-growth/nursery'].model
 *   growth(cond), status(cond), heightGain(cond), start(), step(state, cond), stage(state), describe(cond, state),
 *   lifeCycle(animal), isOrdered(stages), checkPick(animal, placed, id)
 * The drawing kit (SVG strings) is model.draw, reused by lesson.js so the pictures and the widget match.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', LEAFC = '#4ade80', STEM = '#4d7c0f', SOIL = '#7c4a1d',
    BLUE = '#2563eb', WATER = '#93c5fd', SUN = '#fbbf24', SUNLINE = '#f59e0b', PALE = '#ecfccb', PALELINE = '#a3a33a',
    YELLOWLEAF = '#fde047', YELLOWLINE = '#a16207', RED = '#dc2626';

  /* ------------------------------------------------------------------ pure model */
  var LEVELS = ['low', 'mid', 'high'];
  var FACTOR = {
    temp:  { low: 0.3,  mid: 1, high: 0.35 },
    water: { low: 0.25, mid: 1, high: 0.3 },
    light: { low: 0.4,  mid: 1, high: 0.75 }
  };
  var START_CM = 4, CM_PER_WEEK = 6, WEEKS = 6, FLOWER_CM = 20, POD_CM = 26, RIBBON_CM = 2, STRETCH = 1.15;   // dim light stretches the stem

  function pick(v, def) { return LEVELS.indexOf(v) >= 0 ? v : def; }
  function norm(c) { c = c || {}; return { temp: pick(c.temp, 'mid'), water: pick(c.water, 'mid'), light: pick(c.light, 'mid') }; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function r1(v) { return Math.round(v * 10) / 10; }

  var REASON = {
    temp:  { low: { vi: 'Trời lạnh nên cây lớn chậm.', en: 'It is cold, so the plant grows slowly.' },
             high: { vi: 'Trời quá nóng, cây mất nhiều nước và lớn chậm.', en: 'It is too hot: the plant loses water and grows slowly.' } },
    water: { low: { vi: 'Thiếu nước nên cây héo rũ.', en: 'Too little water, so the plant wilts.' },
             high: { vi: 'Đất ngập nước, rễ thiếu oxygen nên lá vàng.', en: 'The soil is flooded: the roots lack oxygen and the leaves turn yellow.' } },
    light: { low: { vi: 'Thiếu sáng nên thân vươn dài nhưng mảnh, lá nhỏ và nhạt màu.', en: 'Too little light: the stem stretches but stays thin, with small pale leaves.' },
             high: { vi: 'Nắng gắt cả ngày làm lá cháy mép, cây lớn chậm hơn.', en: 'Harsh sun all day scorches the leaf edges and slows growth.' } }
  };

  var ANIMALS = {
    butterfly: { name: { vi: 'Bướm', en: 'Butterfly' }, stages: [
      { id: 'bf-egg', name: { vi: 'Trứng', en: 'Egg' } },
      { id: 'bf-larva', name: { vi: 'Ấu trùng (sâu)', en: 'Larva (caterpillar)' } },
      { id: 'bf-pupa', name: { vi: 'Nhộng', en: 'Pupa' } },
      { id: 'bf-adult', name: { vi: 'Bướm trưởng thành', en: 'Adult butterfly' } }],
      done: { vi: 'Đúng: trứng, ấu trùng (sâu), nhộng, bướm. Con sâu không giống con bướm chút nào, hình dạng đổi hẳn qua từng giai đoạn.',
        en: 'Right: egg, larva (caterpillar), pupa, butterfly. The caterpillar looks nothing like the butterfly: its body changes completely from stage to stage.' } },
    frog: { name: { vi: 'Ếch', en: 'Frog' }, stages: [
      { id: 'fr-egg', name: { vi: 'Trứng đã thụ tinh', en: 'Fertilised eggs' } },
      { id: 'fr-tadpole', name: { vi: 'Ấu trùng (nòng nọc)', en: 'Larva (tadpole)' } },
      { id: 'fr-froglet', name: { vi: 'Ếch con', en: 'Froglet' } },
      { id: 'fr-adult', name: { vi: 'Ếch trưởng thành', en: 'Adult frog' } }],
      done: { vi: 'Đúng: trứng, nòng nọc, ếch con, ếch trưởng thành. Nòng nọc có đuôi, sống dưới nước; lớn lên mọc chân, mất đuôi.',
        en: 'Right: eggs, tadpole, froglet, adult frog. A tadpole has a tail and lives in water; as it grows it gets legs and loses the tail.' } },
    mosquito: { name: { vi: 'Muỗi', en: 'Mosquito' }, stages: [
      { id: 'mq-egg', name: { vi: 'Trứng', en: 'Eggs' } },
      { id: 'mq-larva', name: { vi: 'Ấu trùng (bọ gậy)', en: 'Larva (wriggler)' } },
      { id: 'mq-pupa', name: { vi: 'Nhộng (cung quăng)', en: 'Pupa (tumbler)' } },
      { id: 'mq-adult', name: { vi: 'Muỗi trưởng thành', en: 'Adult mosquito' } }],
      done: { vi: 'Đúng: trứng, bọ gậy, cung quăng, muỗi. Ba giai đoạn đầu đều sống trong nước đọng, nên đổ nước đọng là cắt được vòng đời muỗi.',
        en: 'Right: eggs, wriggler, tumbler, mosquito. The first three stages all live in still water, so emptying still water breaks the cycle.' } },
    chicken: { name: { vi: 'Gà', en: 'Chicken' }, stages: [
      { id: 'ck-egg', name: { vi: 'Trứng', en: 'Egg' } },
      { id: 'ck-hatch', name: { vi: 'Gà mới nở', en: 'Newly hatched chick' } },
      { id: 'ck-chick', name: { vi: 'Gà con', en: 'Young chicken' } },
      { id: 'ck-adult', name: { vi: 'Gà trưởng thành', en: 'Adult hen' } }],
      done: { vi: 'Đúng: trứng, gà mới nở, gà con, gà trưởng thành. Gà con đã gần giống gà mẹ, chủ yếu lớn lên về kích thước.',
        en: 'Right: egg, newly hatched chick, young chicken, adult hen. The chick already looks much like the hen; it mostly grows in size.' } }
  };
  var ANIMAL_IDS = ['butterfly', 'frog', 'mosquito', 'chicken'];
  function animalOf(stageId) {
    for (var i = 0; i < ANIMAL_IDS.length; i++) {
      if (ANIMALS[ANIMAL_IDS[i]].stages.some(function (s) { return s.id === stageId; })) return ANIMAL_IDS[i];
    }
    return null;
  }

  var model = {
    LEVELS: LEVELS, FACTOR: FACTOR, START_CM: START_CM, CM_PER_WEEK: CM_PER_WEEK, WEEKS: WEEKS, FLOWER_CM: FLOWER_CM, POD_CM: POD_CM,
    RIBBON_CM: RIBBON_CM, ANIMALS: ANIMALS, ANIMAL_IDS: ANIMAL_IDS,
    norm: norm,
    /** relative growth in one week, 0..1; 1 only when temperature, water and light are all at the middle level */
    growth: function (c) { c = norm(c); return r3(FACTOR.temp[c.temp] * FACTOR.water[c.water] * FACTOR.light[c.light]); },
    /** 'fast' (>= 0.8), 'slow' (>= 0.3) or 'wilt' (< 0.3) */
    status: function (c) { var g = model.growth(c); return g >= 0.8 ? 'fast' : g >= 0.3 ? 'slow' : 'wilt'; },
    /** cm added to the stem in one week (dim light: the stem stretches although the plant grows less) */
    heightGain: function (c) {
      c = norm(c);
      var g = model.growth(c);
      return r1(CM_PER_WEEK * (c.light === 'low' ? Math.min(STRETCH, STRETCH / FACTOR.light.low * g) : g));
    },
    start: function () { return { week: 0, height: START_CM, mass: 1, last: null, ribbon: RIBBON_CM }; },
    /** one week passes; returns a NEW state (the ribbon stays at RIBBON_CM: growth in length happens at the tip) */
    step: function (state, c) {
      c = norm(c);
      state = state || model.start();
      if (state.week >= WEEKS) return state;
      var g = model.growth(c);
      return { week: state.week + 1, height: r1(state.height + model.heightGain(c)), mass: r3(state.mass * (1 + g)), last: c, ribbon: RIBBON_CM };
    },
    /** development stage: 'seedling' | 'leafy' | 'flowering' | 'pods' */
    stage: function (state) {
      var ok = !state.last || (model.status(state.last) !== 'wilt' && state.last.light !== 'low');
      if (state.height >= POD_CM && ok) return 'pods';
      if (state.height >= FLOWER_CM && ok) return 'flowering';
      return state.height >= 10 ? 'leafy' : 'seedling';
    },
    /** what happened this week, in words: { vi, en } */
    describe: function (c, state) {
      c = norm(c);
      var st = model.status(c), parts = { vi: [], en: [] };
      ['temp', 'water', 'light'].forEach(function (k) {
        if (c[k] !== 'mid') { parts.vi.push(REASON[k][c[k]].vi); parts.en.push(REASON[k][c[k]].en); }
      });
      var head = st === 'fast' ? { vi: 'Cây lớn nhanh vì nhiệt độ, nước và ánh sáng đều vừa phải.', en: 'The plant grows fast: temperature, water and light are all just right.' }
        : st === 'slow' ? { vi: 'Cây lớn chậm.', en: 'The plant grows slowly.' }
        : { vi: 'Cây gần như không lớn, còi cọc và héo.', en: 'The plant hardly grows: it is stunted and wilting.' };
      var out = { vi: [head.vi].concat(parts.vi).join(' '), en: [head.en].concat(parts.en).join(' ') };
      if (state && state.week >= 1) {
        out.vi += ' Dây đỏ vẫn ở chỗ cũ, cách đất ' + RIBBON_CM + ' cm.';
        out.en += ' The red ribbon is still ' + RIBBON_CM + ' cm above the soil.';
      }
      return out;
    },
    /** the stages of a life cycle, in order, starting from the egg */
    lifeCycle: function (animal) { var a = ANIMALS[animal]; return a ? a.stages.map(function (s) { return { id: s.id, name: s.name }; }) : null; },
    /** true when stages (ids or { id }) are the whole life cycle of one animal, in order, starting from the egg */
    isOrdered: function (stages) {
      if (!Array.isArray(stages) || !stages.length) return false;
      var ids = stages.map(function (s) { return typeof s === 'string' ? s : s && s.id; });
      var a = animalOf(ids[0]);
      if (!a) return false;
      var want = ANIMALS[a].stages.map(function (s) { return s.id; });
      return ids.length === want.length && ids.every(function (id, i) { return id === want[i]; });
    },
    animalOf: animalOf,
    /** placed = how many stages are already in place; id = the stage the child taps next */
    checkPick: function (animal, placed, id) {
      var a = ANIMALS[animal];
      if (!a) return { ok: false, text: { vi: '?', en: '?' } };
      var want = a.stages[placed];
      if (want && want.id === id) return { ok: true, done: placed + 1 === a.stages.length, text: placed + 1 === a.stages.length ? a.done : { vi: 'Đúng rồi. Giai đoạn tiếp theo là gì?', en: 'Right. What comes next?' } };
      if (placed === 0) return { ok: false, text: { vi: 'Chưa đúng. Vòng đời bắt đầu từ trứng.', en: 'Not yet. A life cycle starts from the egg.' } };
      var prev = a.stages[placed - 1].name;
      return { ok: false, text: { vi: 'Chưa đúng. Sau “' + prev.vi + '” là giai đoạn nào? Con vật lớn dần, hình dạng thay đổi dần.', en: 'Not yet. What comes after “' + prev.en + '”? The animal grows and its shape changes step by step.' } };
    }
  };

  /* ------------------------------------------------------------------ drawing kit (SVG strings) */
  function n(v) { return (Math.round(v * 10) / 10).toString(); }
  /** point at distance r from (x,y), direction deg measured from straight UP, clockwise (+ = right) */
  function up(x, y, r, deg) { var a = deg * Math.PI / 180; return { x: x + r * Math.sin(a), y: y - r * Math.cos(a) }; }
  function quad(p0, p1, p2, t) {
    var u = 1 - t;
    return { x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x, y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
      dx: 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x), dy: 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y) };
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 12;
    return '<path d="M' + n(x1) + ',' + n(y1) + ' L' + n(x2) + ',' + n(y2) + ' M' + n(x2 - L * Math.cos(a - 0.5)) + ',' + n(y2 - L * Math.sin(a - 0.5)) + ' L' + n(x2) + ',' + n(y2) +
      ' L' + n(x2 - L * Math.cos(a + 0.5)) + ',' + n(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** arc arrow on a circle (cx, cy, r) from angle a0 to a1 (degrees from up, clockwise) */
  function arcArrow(cx, cy, r, a0, a1, color, w) {
    var p0 = up(cx, cy, r, a0), p1 = up(cx, cy, r, a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    var tip = up(cx, cy, r, a1), back = up(cx, cy, r, a1 - 8);
    var a = Math.atan2(tip.y - back.y, tip.x - back.x), L = 12;
    return '<path d="M' + n(p0.x) + ',' + n(p0.y) + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + n(p1.x) + ',' + n(p1.y) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>' +
      '<path d="M' + n(tip.x - L * Math.cos(a - 0.5)) + ',' + n(tip.y - L * Math.sin(a - 0.5)) + ' L' + n(tip.x) + ',' + n(tip.y) + ' L' + n(tip.x - L * Math.cos(a + 0.5)) + ',' + n(tip.y - L * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function at(x, y, s, inner) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')">' + inner + '</g>'; }
  /** a leaf with its base at (x,y), pointing at deg (from up, clockwise); kind: '' | 'pale' | 'yellow' | 'scorch' */
  function leaf(x, y, deg, s, kind) {
    var fill = kind === 'pale' ? PALE : kind === 'yellow' ? YELLOWLEAF : LEAFC, line = kind === 'pale' ? PALELINE : kind === 'yellow' ? YELLOWLINE : GREEN;
    var tip = kind === 'scorch' ? '<path d="M-11,-22 C-12,-28 -8,-34 0,-40 C8,-34 12,-28 11,-22 Q6,-27 3,-22 Q0,-28 -4,-22 Q-7,-27 -11,-22 Z" fill="#92400e" stroke="#78350f" stroke-width="1"/>' : '';
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(deg) + ') scale(' + s + ')"><path d="M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z" fill="' + fill +
      '" stroke="' + line + '" stroke-width="' + n(2.5 / s) + '" stroke-linejoin="round"/>' + tip + '<path d="M0,-3 L0,-32" stroke="' + line + '" stroke-width="' + n(1.5 / s) + '"/></g>';
  }
  function sun(x, y, r, long) {
    var s = '', k = long ? 12 : 10;
    for (var i = 0; i < k; i++) {
      var a = i * 2 * Math.PI / k, r1 = r + 5, r2 = r + (long ? 20 : 13);
      s += '<line x1="' + n(x + Math.cos(a) * r1) + '" y1="' + n(y + Math.sin(a) * r1) + '" x2="' + n(x + Math.cos(a) * r2) + '" y2="' + n(y + Math.sin(a) * r2) + '" stroke="' + SUNLINE + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + r + '" fill="' + SUN + '" stroke="' + SUNLINE + '" stroke-width="3"/>';
  }
  function cloud(x, y, s) {
    return at(x, y, s || 1, '<path d="M-38,14 Q-44,-6 -24,-8 Q-20,-28 2,-24 Q16,-36 30,-18 Q48,-16 42,4 Q46,16 30,16 L-30,16 Q-40,16 -38,14 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>');
  }
  function snowflake(x, y, r) {
    var s = '';
    [0, 60, 120].forEach(function (d) { var a = up(x, y, r, d), b = up(x, y, r, d + 180); s += '<path d="M' + n(a.x) + ',' + n(a.y) + ' L' + n(b.x) + ',' + n(b.y) + '" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>'; });
    return s;
  }
  function heat(x, y) {
    var s = '';
    [-10, 0, 10].forEach(function (dx) { s += '<path d="M' + (x + dx) + ',' + (y + 14) + ' q-6,-7 0,-14 q6,-7 0,-14" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>'; });
    return s;
  }
  /** thermometer, bulb at (x, yb), tube height hgt; level 'low' | 'mid' | 'high' */
  function thermo(x, yb, hgt, level) {
    var top = yb - hgt, f = level === 'low' ? 0.22 : level === 'high' ? 0.92 : 0.55, fy = yb - 10 - (hgt - 16) * f;
    var col = level === 'low' ? '#38bdf8' : '#ef4444', lineC = level === 'low' ? '#0284c7' : '#b91c1c';
    return '<rect x="' + (x - 8) + '" y="' + top + '" width="16" height="' + hgt + '" rx="8" fill="#fff" stroke="#64748b" stroke-width="2.5"/>' +
      '<rect x="' + (x - 4) + '" y="' + n(fy) + '" width="8" height="' + n(yb - fy) + '" fill="' + col + '"/>' +
      '<circle cx="' + x + '" cy="' + yb + '" r="13" fill="' + col + '" stroke="' + lineC + '" stroke-width="2.5"/>';
  }
  /** cut-away pot; soil surface at y; water: 'low' (dry, cracked) | 'mid' | 'high' (flooded) */
  function pot(cx, y, w, h, water) {
    var b = w - 16, soil = water === 'low' ? '#b08968' : water === 'high' ? '#4a2c14' : SOIL;
    var s = '<path d="M' + (cx - w) + ',' + y + ' L' + (cx + w) + ',' + y + ' L' + (cx + b) + ',' + (y + h) + ' L' + (cx - b) + ',' + (y + h) + ' Z" fill="' + soil + '"/>';
    if (water === 'low') s += '<path d="M' + (cx - w * 0.6) + ',' + (y + 6) + ' l10,10 l-4,10 M' + (cx + w * 0.2) + ',' + (y + 4) + ' l-8,12 l8,8 M' + (cx + w * 0.62) + ',' + (y + 8) + ' l-6,10" fill="none" stroke="#7c5a3c" stroke-width="2.5" stroke-linecap="round"/>';
    if (water === 'high') s += '<rect x="' + (cx - w + 2) + '" y="' + (y - 9) + '" width="' + (2 * w - 4) + '" height="11" fill="' + WATER + '" opacity="0.9"/>' +
      '<path d="M' + (cx - w + 10) + ',' + (y - 5) + ' q8,-4 16,0 M' + (cx + w - 34) + ',' + (y - 5) + ' q8,-4 16,0" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<path d="M' + (cx - w) + ',' + y + ' L' + (cx - b) + ',' + (y + h) + ' L' + (cx + b) + ',' + (y + h) + ' L' + (cx + w) + ',' + y + '" fill="none" stroke="#9a3412" stroke-width="5" stroke-linejoin="round"/>' +
      '<rect x="' + (cx - w - 6) + '" y="' + (y - 4) + '" width="' + (2 * w + 12) + '" height="12" rx="3" fill="#ea580c" stroke="#9a3412" stroke-width="2.5"/>';
    return s;
  }
  /** a small 5-petal bean flower */
  function flower(x, y, s) {
    var p = '';
    for (var i = 0; i < 5; i++) { var q = up(0, 0, 6, i * 72); p += '<circle cx="' + n(q.x) + '" cy="' + n(q.y) + '" r="5" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.6"/>'; }
    return at(x, y, s || 1, p + '<circle cx="0" cy="0" r="3" fill="#facc15"/>');
  }
  function pod(x, y, s, dir) {
    return at(x, y, s || 1, '<path d="M0,0 C' + (dir * 8) + ',6 ' + (dir * 10) + ',26 ' + (dir * 4) + ',40 C' + (dir * 1) + ',30 ' + (dir * -1) + ',14 0,0 Z" fill="#65a30d" stroke="#365314" stroke-width="1.8" stroke-linejoin="round"/>');
  }
  /** red ribbon tied round the stem at (x, y) */
  function ribbon(x, y) {
    return '<path d="M' + (x + 4) + ',' + (y + 1) + ' l14,7 l-3,-9 Z M' + (x + 4) + ',' + (y + 1) + ' l12,-6 l-1,8 Z" fill="' + RED + '" stroke="#991b1b" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 6) + '" y="' + (y - 3) + '" width="12" height="7" rx="2" fill="' + RED + '" stroke="#991b1b" stroke-width="1.5"/>';
  }
  /** a bean plant. o: { x, y (soil line), cm, px (per cm), pairs, leafScale, kind ('', 'pale', 'yellow', 'scorch'), wilt, thin,
   *  flowers, pods, ribbonCm } -> SVG string */
  function plant(o) {
    var px = o.px || 5, H = o.cm * px, x = o.x, y = o.y;
    var p0 = { x: x, y: y }, p1, p2;
    if (o.wilt) { p1 = { x: x - 2, y: y - H * 0.9 }; p2 = { x: x + H * 0.32, y: y - H * 0.72 }; } else { p1 = { x: x, y: y - H / 2 }; p2 = { x: x, y: y - H }; }
    var sw = o.thin ? 3 : Math.max(3.5, Math.min(7, 3 + H / 40));
    var stemC = o.kind === 'pale' ? '#bef264' : STEM;
    var s = '<path d="M' + n(p0.x) + ',' + n(p0.y) + ' Q' + n(p1.x) + ',' + n(p1.y) + ' ' + n(p2.x) + ',' + n(p2.y) + '" fill="none" stroke="' + stemC + '" stroke-width="' + n(sw) + '" stroke-linecap="round"/>';
    var pairs = Math.max(1, o.pairs || 1), ls = o.leafScale || 0.8, kind = o.kind || '';
    var spread = o.wilt ? 125 : 58, nodes = [];
    for (var k = 0; k < pairs; k++) {
      var t = (k + 1) / (pairs + 0.55), q = quad(p0, p1, p2, t);
      var dir = Math.atan2(q.dx, -q.dy) * 180 / Math.PI;
      var sc = ls * (0.7 + 0.3 * (1 - k / pairs));
      var lk = kind === 'yellow' && k < Math.ceil(pairs / 2) ? 'yellow' : kind === 'yellow' ? '' : kind;
      s += leaf(q.x, q.y, dir - spread, sc, lk) + leaf(q.x, q.y, dir + spread, sc, lk);
      nodes.push(q);
    }
    // the growing tip: two tiny folded leaves
    var tdir = Math.atan2(quad(p0, p1, p2, 1).dx, -quad(p0, p1, p2, 1).dy) * 180 / Math.PI;
    s += leaf(p2.x, p2.y, tdir - 22, 0.3, kind === 'yellow' ? '' : kind) + leaf(p2.x, p2.y, tdir + 22, 0.3, kind === 'yellow' ? '' : kind);
    if (o.flowers) {
      nodes.slice(-3).forEach(function (q, i) { s += flower(q.x + (i % 2 ? 9 : -9), q.y - 4, 1); });
    }
    if (o.pods) {
      nodes.slice(Math.max(0, nodes.length - 5), nodes.length - 2).forEach(function (q, i) { s += pod(q.x + (i % 2 ? 9 : -9), q.y + 4, 0.85, i % 2 ? 1 : -1); });
    }
    if (o.ribbonCm) s += ribbon(x, y - o.ribbonCm * px);
    return s;
  }
  /** the plant described by a nursery state (same rules as the widget) */
  function plantFor(state, x, y, px) {
    var c = state.last ? norm(state.last) : { temp: 'mid', water: 'mid', light: 'mid' };
    var st = state.last ? model.status(c) : 'fast', stage = model.stage(state);
    var grown = state.height - START_CM;
    return plant({ x: x, y: y, cm: state.height, px: px || 5, pairs: Math.min(7, 1 + Math.floor(grown / 4)),
      leafScale: c.light === 'low' ? 0.55 : st === 'wilt' ? 0.6 : st === 'slow' ? 0.72 : 0.85,
      kind: c.light === 'low' ? 'pale' : c.water === 'high' ? 'yellow' : c.light === 'high' ? 'scorch' : '',
      thin: c.light === 'low', wilt: st === 'wilt' || c.water === 'low', flowers: stage === 'flowering' || stage === 'pods', pods: stage === 'pods',
      ribbonCm: RIBBON_CM });
  }
  /** a whole nursery scene, 400 x 330: sky, light, thermometer, ruler, pot and plant */
  function scene(cond, state, opts) {
    var c = norm(cond); opts = opts || {};
    var sky = c.light === 'low' ? '#e2e8f0' : c.light === 'high' ? '#fef9c3' : '#e0f2fe';
    var s = '<rect x="0" y="0" width="400" height="330" rx="14" fill="' + sky + '"/>';
    if (c.light === 'low') s += sun(286, 50, 16) + cloud(294, 58, 1.05);
    else if (c.light === 'high') s += sun(288, 52, 26, true);
    else s += sun(288, 50, 20);
    s += thermo(362, 214, 160, c.temp) + (c.temp === 'low' ? snowflake(332, 130, 11) + snowflake(328, 180, 8) : c.temp === 'high' ? heat(330, 150) : '');
    // ruler: 0..40 cm at 5 px / cm, soil at y = 262
    var Y0 = 262, PX = 5;
    s += '<rect x="96" y="' + (Y0 - 40 * PX - 6) + '" width="26" height="' + (40 * PX + 6) + '" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>';
    for (var cm = 0; cm <= 40; cm += 5) {
      var yy = Y0 - cm * PX;
      s += '<path d="M' + (cm % 10 ? 112 : 106) + ',' + yy + ' L122,' + yy + '" stroke="#b45309" stroke-width="2"/>';
      if (cm % 10 === 0 && cm > 0) s += '<text x="90" y="' + (yy + 6) + '" text-anchor="end" font-size="18" font-weight="700" fill="#92400e">' + cm + '</text>';
    }
    s += '<text x="109" y="' + (Y0 - 40 * PX - 12) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#92400e">cm</text>';
    s += pot(210, Y0, 64, 52, c.water);
    s += plantFor(state || model.start(), 210, Y0, PX);
    if (opts.label) s += opts.label;
    return s;
  }

  /* ---- life-cycle icons, each drawn round (0, 0) inside about -42..42 ---- */
  function hen() {
    var x = 0, y = 8;
    return '<path d="M' + (x - 30) + ',' + (y - 6) + ' L' + (x - 52) + ',' + (y - 36) + ' L' + (x - 42) + ',' + (y - 6) + ' L' + (x - 56) + ',' + (y - 20) + ' L' + (x - 34) + ',' + (y + 6) + ' Z" fill="#92400e" stroke="#78350f" stroke-width="2"/>' +
      '<path d="M' + (x - 6) + ',' + (y + 22) + ' L' + (x - 6) + ',' + (y + 34) + ' M' + (x + 8) + ',' + (y + 22) + ' L' + (x + 8) + ',' + (y + 34) + '" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="33" ry="24" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M' + (x - 18) + ',' + (y - 4) + ' q16,20 36,3" fill="#b45309" stroke="#92400e" stroke-width="2"/>' +
      '<circle cx="' + (x + 27) + '" cy="' + (y - 26) + '" r="13" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M' + (x + 18) + ',' + (y - 36) + ' q3,-9 6,-1 q3,-9 6,-1 q5,-8 6,2 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>' +
      '<path d="M' + (x + 39) + ',' + (y - 30) + ' L' + (x + 48) + ',' + (y - 26) + ' L' + (x + 39) + ',' + (y - 22) + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="1.2"/>' +
      '<ellipse cx="' + (x + 37) + '" cy="' + (y - 17) + '" rx="3" ry="4.5" fill="#ef4444"/><circle cx="' + (x + 31) + '" cy="' + (y - 29) + '" r="2.4" fill="' + INK + '"/>';
  }
  function chick(s, withShell) {
    var p = '<path d="M-6,20 L-6,30 M6,20 L6,30" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="4" rx="22" ry="18" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<path d="M-10,2 q8,9 16,1" fill="none" stroke="#ca8a04" stroke-width="2"/>' +
      '<circle cx="14" cy="-16" r="12" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<circle cx="18" cy="-19" r="2.3" fill="' + INK + '"/>' +
      '<path d="M25,-17 L34,-14 L25,-11 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.2"/>';
    if (withShell) {
      p = '<path d="M-30,-2 L-22,-14 L-14,-4 L-30,-2 Z" fill="#fffbeb" stroke="#a8a29e" stroke-width="2" stroke-linejoin="round"/>' + p +
        '<path d="M-26,10 Q-26,34 0,34 Q26,34 26,10 L18,18 L10,8 L0,18 L-10,8 L-18,18 Z" fill="#fffbeb" stroke="#a8a29e" stroke-width="2.2" stroke-linejoin="round"/>';
    }
    return at(0, 0, s || 1, p);
  }
  function frogBody(s, tail) {
    var p = (tail ? '<path d="M-20,6 Q-36,4 -44,14 Q-34,10 -20,14 Z" fill="#4d7c0f" stroke="#365314" stroke-width="2"/>' : '') +
      '<ellipse cx="-18" cy="16" rx="13" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2"/><ellipse cx="18" cy="16" rx="13" ry="8" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<ellipse cx="0" cy="6" rx="26" ry="17" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>' +
      '<path d="M-10,20 L-14,28 M10,20 L14,28" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-11" cy="-10" r="7" fill="#fff" stroke="#14532d" stroke-width="2"/><circle cx="11" cy="-10" r="7" fill="#fff" stroke="#14532d" stroke-width="2"/>' +
      '<circle cx="-10" cy="-10" r="3" fill="' + INK + '"/><circle cx="12" cy="-10" r="3" fill="' + INK + '"/>' +
      '<path d="M-10,6 q10,6 20,0" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>';
    return at(0, 0, s || 1, p);
  }
  /** the water inside a round icon frame (radius 42): the part of the circle below the line y */
  function waterBand(y) {
    var R = 42, x = Math.sqrt(R * R - y * y), big = y < 0 ? 1 : 0;
    return '<path d="M' + n(-x) + ',' + y + ' L' + n(x) + ',' + y + ' A' + R + ',' + R + ' 0 ' + big + ' 1 ' + n(-x) + ',' + y + ' Z" fill="#bae6fd"/>' +
      '<path d="M' + n(-x) + ',' + y + ' L' + n(x) + ',' + y + '" stroke="#0284c7" stroke-width="2.5"/>';
  }
  var ICON = {
    'bf-egg': function () {
      return '<path d="M-40,18 C-24,-18 22,-26 42,-4 C22,20 -12,30 -40,18 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/><path d="M-36,16 C-10,6 18,-2 40,-4" fill="none" stroke="#15803d" stroke-width="1.8"/>' +
        '<ellipse cx="0" cy="-4" rx="9" ry="12" fill="#fef9c3" stroke="#a16207" stroke-width="2.2"/><path d="M-5,-12 L-5,4 M0,-15 L0,7 M5,-12 L5,4" stroke="#ca8a04" stroke-width="1.2"/>';
    },
    'bf-larva': function () {
      var s = '<path d="M-42,22 L42,22" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>';
      for (var i = 0; i < 6; i++) {
        var x = -30 + i * 11, y = 8 - 5 * Math.sin(i * 0.9);
        s += '<path d="M' + n(x) + ',' + n(y + 8) + ' L' + n(x) + ',' + 20 + '" stroke="#1e293b" stroke-width="2.5"/>' +
          '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="9" fill="#fde047" stroke="#1e293b" stroke-width="2"/>' +
          '<path d="M' + n(x - 3) + ',' + n(y - 8) + ' L' + n(x - 3) + ',' + n(y + 8) + ' M' + n(x + 3) + ',' + n(y - 8) + ' L' + n(x + 3) + ',' + n(y + 8) + '" stroke="#1e293b" stroke-width="2.4"/>';
      }
      return s + '<circle cx="38" cy="2" r="9" fill="#1e293b"/><path d="M40,-6 l4,-10 M34,-6 l-2,-10" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>';
    },
    'bf-pupa': function () {
      return '<path d="M-36,-32 L36,-32" stroke="#92400e" stroke-width="5" stroke-linecap="round"/><path d="M0,-32 L0,-26" stroke="#64748b" stroke-width="2.5"/>' +
        '<path d="M0,-26 C16,-22 18,8 0,34 C-18,8 -16,-22 0,-26 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>' +
        '<path d="M-11,-8 Q0,-4 11,-8" fill="none" stroke="#ca8a04" stroke-width="2.5"/><circle cx="-6" cy="6" r="2" fill="#ca8a04"/><circle cx="6" cy="6" r="2" fill="#ca8a04"/>';
    },
    'bf-adult': function () {
      return '<path d="M-2,-4 C-20,-34 -46,-30 -42,-10 C-40,2 -20,4 -2,0 Z" fill="#fb923c" stroke="#1e293b" stroke-width="3"/>' +
        '<path d="M2,-4 C20,-34 46,-30 42,-10 C40,2 20,4 2,0 Z" fill="#fb923c" stroke="#1e293b" stroke-width="3"/>' +
        '<path d="M-2,2 C-18,6 -34,16 -26,28 C-18,36 -6,20 -2,6 Z" fill="#f97316" stroke="#1e293b" stroke-width="3"/>' +
        '<path d="M2,2 C18,6 34,16 26,28 C18,36 6,20 2,6 Z" fill="#f97316" stroke="#1e293b" stroke-width="3"/>' +
        '<path d="M-30,-20 L-14,-8 M30,-20 L14,-8" stroke="#1e293b" stroke-width="2"/>' +
        '<ellipse cx="0" cy="4" rx="3.5" ry="18" fill="#1e293b"/><path d="M-1,-13 Q-6,-26 -12,-30 M1,-13 Q6,-26 12,-30" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>';
    },
    'fr-egg': function () {
      var s = '', pts = [[-20, -14], [0, -16], [20, -14], [-28, 4], [-9, 2], [10, 2], [29, 4], [-18, 20], [2, 20], [21, 20]];
      pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#1e293b"/>'; });
      return s;
    },
    'fr-tadpole': function () {
      return '<path d="M2,-6 C16,-14 26,-2 36,-8 C44,-12 46,-2 40,2 C30,8 18,4 2,8 Z" fill="#64748b" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>' +
        '<ellipse cx="-10" cy="0" rx="17" ry="13" fill="#334155"/><circle cx="-18" cy="-4" r="3" fill="#fff"/><circle cx="-18" cy="-4" r="1.4" fill="#0f172a"/>';
    },
    'fr-froglet': function () { return frogBody(0.75, true); },
    'fr-adult': function () { return frogBody(1.1, false); },
    'mq-egg': function () {
      var s = waterBand(0);
      for (var i = 0; i < 7; i++) s += '<ellipse cx="' + (-18 + i * 6) + '" cy="-3" rx="2.6" ry="7" fill="#57534e" stroke="#292524" stroke-width="1"/>';
      return s;
    },
    'mq-larva': function () {
      return waterBand(-24) + '<path d="M10,-24 L4,-10" stroke="#44403c" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M4,-10 Q0,4 -2,16" fill="none" stroke="#78716c" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M-4,-4 l-7,-3 M6,-2 l7,-3 M-5,6 l-7,-2 M4,8 l7,-2" stroke="#44403c" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="-3" cy="24" r="7" fill="#57534e"/>';
    },
    'mq-pupa': function () {
      return waterBand(-24) + '<path d="M-6,-24 L-4,-16 M6,-24 L4,-16" stroke="#44403c" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="0" cy="-4" r="14" fill="#a8a29e" stroke="#57534e" stroke-width="2.5"/>' +
        '<path d="M10,4 Q16,22 2,28 Q-8,30 -6,22" fill="none" stroke="#78716c" stroke-width="6" stroke-linecap="round"/><circle cx="-4" cy="-8" r="2.4" fill="#1e293b"/>';
    },
    'mq-adult': function () {
      return '<ellipse cx="-12" cy="-12" rx="16" ry="6" transform="rotate(-25 -12 -12)" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" opacity="0.95"/>' +
        '<ellipse cx="8" cy="-14" rx="16" ry="6" transform="rotate(-150 8 -14)" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" opacity="0.95"/>' +
        '<path d="M-6,2 L-24,22 L-28,34 M0,4 L-6,24 L-8,36 M6,2 L18,22 L26,34 M10,0 L30,10 L40,24 M-10,0 L-32,8 L-42,20 M4,4 L8,26 L10,36" fill="none" stroke="#44403c" stroke-width="1.8" stroke-linecap="round"/>' +
        '<ellipse cx="-14" cy="0" rx="18" ry="4.5" transform="rotate(12 -14 0)" fill="#57534e"/><ellipse cx="6" cy="0" rx="8" ry="6" fill="#44403c"/>' +
        '<circle cx="16" cy="-2" r="5" fill="#292524"/><path d="M20,0 L38,8" stroke="#292524" stroke-width="2" stroke-linecap="round"/>';
    },
    'ck-egg': function () { return '<ellipse cx="0" cy="2" rx="21" ry="27" fill="#fef3c7" stroke="#a8a29e" stroke-width="2.5"/><ellipse cx="-7" cy="-8" rx="5" ry="8" fill="#fff" opacity="0.8"/>'; },
    'ck-hatch': function () { return chick(0.8, true); },
    'ck-chick': function () { return chick(1.15, false); },
    'ck-adult': function () { return at(4, -2, 0.78, hen()); }
  };
  function icon(id, x, y, s) { return ICON[id] ? at(x, y, s || 1, ICON[id]()) : ''; }

  /** a whole life cycle on a circle: stage k at angle k * 90 (from up, clockwise), arc arrows between.
   *  opts: { r, s (icon scale), labels: true, placed (number of stages shown, others drawn as empty numbered slots) } */
  function cycle(animal, cx, cy, opts) {
    opts = opts || {};
    var st = ANIMALS[animal].stages, R = opts.r || 92, s = opts.s || 1, out = '', m = st.length, shown = opts.placed == null ? m : opts.placed;
    for (var k = 0; k < m; k++) {
      var a0 = k * 360 / m + 26, a1 = (k + 1) * 360 / m - 26;
      out += arcArrow(cx, cy, R, a0, a1, opts.arrow || '#64748b', 4);
    }
    st.forEach(function (stg, k) {
      var p = up(cx, cy, R, k * 360 / m);
      if (k < shown) {
        out += '<circle cx="' + n(p.x) + '" cy="' + n(p.y) + '" r="' + n(44 * s) + '" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + icon(stg.id, p.x, p.y, s * 0.92);
      } else {
        out += '<circle cx="' + n(p.x) + '" cy="' + n(p.y) + '" r="' + n(44 * s) + '" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' +
          '<text x="' + n(p.x) + '" y="' + n(p.y + 10) + '" text-anchor="middle" font-size="28" font-weight="800" fill="#94a3b8">' + (k + 1) + '</text>';
      }
    });
    return out;
  }

  /** a person standing on y, h tall; head = ratio of height (babies have big heads) */
  function person(x, y, h, ratio, shirt) {
    var hr = h * ratio / 2, neck = y - h + 2 * hr, legTop = y - h * 0.47, w = Math.max(5, h * 0.075);
    return '<path d="M' + n(x - w * 0.7) + ',' + n(legTop) + ' L' + n(x - w * 0.8) + ',' + y + ' M' + n(x + w * 0.7) + ',' + n(legTop) + ' L' + n(x + w * 0.8) + ',' + y + '" stroke="#334155" stroke-width="' + n(w * 1.1) + '" stroke-linecap="round"/>' +
      '<path d="M' + n(x - w * 1.5) + ',' + n(neck + h * 0.06) + ' L' + n(x - w * 2.2) + ',' + n(legTop + h * 0.02) + ' M' + n(x + w * 1.5) + ',' + n(neck + h * 0.06) + ' L' + n(x + w * 2.2) + ',' + n(legTop + h * 0.02) + '" stroke="#fcd9b6" stroke-width="' + n(w * 0.9) + '" stroke-linecap="round"/>' +
      '<rect x="' + n(x - w * 1.6) + '" y="' + n(neck) + '" width="' + n(w * 3.2) + '" height="' + n(legTop - neck + w * 0.6) + '" rx="' + n(w) + '" fill="' + shirt + '"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(y - h + hr) + '" r="' + n(hr) + '" fill="#fcd9b6" stroke="#b45309" stroke-width="2"/>' +
      '<path d="M' + n(x - hr) + ',' + n(y - h + hr * 0.8) + ' Q' + n(x) + ',' + n(y - h - hr * 0.35) + ' ' + n(x + hr) + ',' + n(y - h + hr * 0.8) + '" fill="#3f2a14"/>';
  }

  /* ------------------------------------------------------------------ the widget */
  function nursery(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    var st = { mode: props.mode === 'order' ? 'order' : 'grow', cond: { temp: 'mid', water: 'mid', light: 'mid' }, plant: model.start(), animal: 'butterfly', placed: 0, solved: {} };
    KL.ui.addStyle('b7-growth', '.b7g .wk-btn{min-height:48px}.b7g-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.b7g-pane[hidden]{display:none}' +
      '.b7g-big{flex:1 1 9rem;font-weight:800}.b7g-picks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin-top:.6rem}' +
      '.b7g-pick{display:flex;flex-direction:column;align-items:center;gap:.2rem;padding:.4rem}.b7g-pick svg{width:84px;height:72px}.b7g-pick[disabled]{opacity:.35}');
    var wrap = h('div.b7g');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var bx = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(bx);
        options.forEach(function (o) {
          bx.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), bx]);
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'grow', label: { vi: 'Vườn ươm', en: 'Plant nursery' } },
      { value: 'order', label: { vi: 'Xếp vòng đời', en: 'Order a life cycle' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')]));

    /* ---------- GROW ---------- */
    var growPane = h('div.b7g-pane', { 'data-role': 'grow' });
    var gSvg = S.create(400, 330, { alt: { vi: 'Chậu cây đậu có thước đo chiều cao, dây đỏ buộc ở gốc thân, mặt trời và nhiệt kế', en: 'A bean plant in a pot with a height ruler, a red ribbon near the base, the sun and a thermometer' } });
    var gG = el('g');
    gSvg.appendChild(gG);
    var weekVal = h('div.wk-value', { 'data-role': 'week' }), heightVal = h('div.wk-value', { 'data-role': 'height' }), rateVal = h('div.wk-value', { 'data-role': 'rate' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var nextBtn = h('button.wk-btn.b7g-big', { type: 'button', 'data-role': 'week-next', onclick: function () { week(); } }, bi({ vi: 'Qua 1 tuần', en: 'One week passes' }));
    growPane.appendChild(gSvg);
    growPane.appendChild(h('div.b7g-acts', null, [nextBtn,
      h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { st.plant = model.start(); render(); say(gMsg, intro); } }, bi({ vi: 'Trồng lại', en: 'Plant again' }))]));
    growPane.appendChild(h('div.wk-readout', null, [weekVal, heightVal, rateVal]));
    growPane.appendChild(gMsg);
    var three = function (lo, mid, hi) { return [{ value: 'low', label: lo }, { value: 'mid', label: mid }, { value: 'high', label: hi }]; };
    growPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Nhiệt độ', en: 'Temperature' }, three({ vi: 'Lạnh', en: 'Cold' }, { vi: 'Ấm vừa', en: 'Mild' }, { vi: 'Quá nóng', en: 'Too hot' }),
        function () { return st.cond.temp; }, function (v) { st.cond.temp = v; render(); }, 'temp'),
      seg({ vi: 'Nước tưới', en: 'Water' }, three({ vi: 'Thiếu', en: 'Too little' }, { vi: 'Vừa đủ', en: 'Just right' }, { vi: 'Ngập úng', en: 'Flooded' }),
        function () { return st.cond.water; }, function (v) { st.cond.water = v; render(); }, 'water'),
      seg({ vi: 'Ánh sáng', en: 'Light' }, three({ vi: 'Thiếu sáng', en: 'Too dim' }, { vi: 'Vừa đủ', en: 'Just right' }, { vi: 'Nắng gắt', en: 'Harsh sun' }),
        function () { return st.cond.light; }, function (v) { st.cond.light = v; render(); }, 'light')
    ]));
    wrap.appendChild(growPane);
    var intro = { vi: 'Cây đậu đang cao ' + START_CM + ' cm. Dây đỏ buộc ở thân, cách đất ' + RIBBON_CM + ' cm. Chọn điều kiện rồi bấm “Qua 1 tuần”.',
      en: 'The bean plant is ' + START_CM + ' cm tall. A red ribbon is tied ' + RIBBON_CM + ' cm above the soil. Choose the conditions, then press “One week passes”.' };

    function fmt(v) { var s = String(r1(v)); return KL.i18n.getMode() === 'en' ? s : s.replace('.', ','); }
    function render() {
      // the pot shows the conditions chosen now; the plant shows what the past weeks did to it
      gG.innerHTML = scene(st.cond, st.plant);
      say(weekVal, { vi: 'Tuần ' + st.plant.week + '/' + WEEKS, en: 'Week ' + st.plant.week + '/' + WEEKS });
      say(heightVal, { vi: 'Chiều cao: ' + fmt(st.plant.height) + ' cm', en: 'Height: ' + fmt(st.plant.height).replace(',', '.') + ' cm' });
      var g = st.plant.last ? model.growth(st.plant.last) : null;
      say(rateVal, g == null ? { vi: 'Mức sinh trưởng: chưa đo', en: 'Growth rate: not yet measured' }
        : { vi: 'Mức sinh trưởng tuần qua: ' + Math.round(g * 100) + ' %', en: 'Growth rate last week: ' + Math.round(g * 100) + ' %' });
      nextBtn.disabled = st.plant.week >= WEEKS;
    }
    function week() {
      if (st.plant.week >= WEEKS) return;
      st.plant = model.step(st.plant, st.cond);
      render();
      var text = model.describe(st.cond, st.plant), stg = model.stage(st.plant);
      if (stg === 'flowering') { text = { vi: text.vi + ' Cây đã ra hoa!', en: text.en + ' The plant has flowered!' }; }
      if (stg === 'pods') { text = { vi: text.vi + ' Cây đã có quả đậu!', en: text.en + ' The plant has bean pods!' }; }
      if (st.plant.week >= WEEKS) { text = { vi: text.vi + ' Hết ' + WEEKS + ' tuần, bấm “Trồng lại” để thử điều kiện khác.', en: text.en + ' That is ' + WEEKS + ' weeks; press “Plant again” to try other conditions.' }; }
      say(gMsg, text);
      if (stg === 'flowering' || stg === 'pods') ctx.done('flower');
      if (st.cond.temp !== 'mid' || st.cond.water !== 'mid' || st.cond.light !== 'mid') ctx.done('limit');
      if (st.plant.week >= 2 && st.plant.height >= 10) ctx.done('ribbon');
    }

    /* ---------- ORDER ---------- */
    var orderPane = h('div.b7g-pane', { 'data-role': 'order' });
    var oSvg = S.create(400, 300, { alt: { vi: 'Vòng tròn có bốn ô trống, mũi tên chạy theo chiều kim đồng hồ', en: 'A circle with four empty slots and arrows going clockwise' } });
    var oG = el('g');
    oSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 300, rx: 14, fill: '#f8fafc' }));
    oSvg.appendChild(oG);
    var picks = h('div.b7g-picks', { 'data-role': 'picks' });
    var oMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'order-msg' });
    orderPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Con vật', en: 'Animal' }, ANIMAL_IDS.map(function (a) { return { value: a, label: ANIMALS[a].name }; }),
      function () { return st.animal; }, function (v) { st.animal = v; st.placed = 0; drawOrder(); say(oMsg, startText()); }, 'animal')]));
    orderPane.appendChild(oSvg);
    orderPane.appendChild(oMsg);
    orderPane.appendChild(picks);
    orderPane.appendChild(h('div.b7g-acts', null, [h('button.wk-btn', { type: 'button', 'data-role': 'order-reset', onclick: function () { st.placed = 0; drawOrder(); say(oMsg, startText()); } }, bi({ vi: 'Xếp lại', en: 'Start again' }))]));
    wrap.appendChild(orderPane);

    var SHUFFLE = [2, 0, 3, 1];   // fixed order of the answer buttons (no randomness)
    function startText() { return { vi: 'Bấm các hình theo đúng thứ tự vòng đời của ' + ANIMALS[st.animal].name.vi.toLowerCase() + ', bắt đầu từ trứng.', en: 'Tap the pictures in the order of the ' + ANIMALS[st.animal].name.en.toLowerCase() + '\'s life cycle, starting from the egg.' }; }
    function drawOrder() {
      var stages = ANIMALS[st.animal].stages;
      oG.innerHTML = cycle(st.animal, 200, 150, { r: 98, s: 1, placed: st.placed });
      KL.ui.clear(picks);
      SHUFFLE.forEach(function (k) {
        var stg = stages[k], done = k < st.placed;
        var ic = S.create(120, 100, { alt: stg.name });
        ic.appendChild(el('g')).innerHTML = icon(stg.id, 60, 50, 1);
        picks.appendChild(h('button.wk-btn.b7g-pick', { type: 'button', 'data-role': 'pick', 'data-value': stg.id, disabled: done, onclick: function () { choose(stg.id); } }, [ic, bi(stg.name)]));
      });
    }
    function choose(id) {
      var r = model.checkPick(st.animal, st.placed, id);
      if (r.ok) {
        st.placed++;
        if (r.done) {
          st.solved[st.animal] = true;
          if (st.animal === 'butterfly') ctx.done('cycle');
          if (Object.keys(st.solved).some(function (a) { return a !== 'butterfly'; })) ctx.done('cycle2');
        }
        drawOrder();
      }
      say(oMsg, r.text);
    }

    function show() { growPane.hidden = st.mode !== 'grow'; orderPane.hidden = st.mode !== 'order'; }
    render();
    say(gMsg, intro);
    drawOrder();
    say(oMsg, startText());
    show();
    return { destroy: function () {} };
  }
  nursery.model = model;
  model.draw = { up: up, quad: quad, arrow: arrow, arcArrow: arcArrow, at: at, leaf: leaf, sun: sun, cloud: cloud, snowflake: snowflake, heat: heat, thermo: thermo,
    pot: pot, flower: flower, pod: pod, ribbon: ribbon, plant: plant, plantFor: plantFor, scene: scene, hen: hen, chick: chick, frogBody: frogBody,
    icon: icon, ICON: ICON, cycle: cycle, person: person };

  KL.registerWidget('b7-growth/nursery', nursery);
})(typeof window !== 'undefined' ? window : globalThis);
