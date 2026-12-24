/* [Opus] c8-reactions widgets: "c8-reactions/change-lab".
 *
 * Mode "sort": one situation card at a time (a picture + a short line); the child taps
 *   "Biến đổi vật lí" or "Biến đổi hoá học". The question to ask is always: is there a NEW substance afterwards?
 * Mode "build": take reactant molecules apart (tap "Tách") and join the free atoms into product molecules (tap "Ghép").
 *   Three zones: reactants, free atoms, products. The atom counter over all three zones never changes:
 *   in a reaction only the bonds change, the atoms of each element stay.
 *
 * Pure model (no DOM): KL.widgets['c8-reactions/change-lab'].model, unit-tested in tests/c8-reactions.test.js.
 *   countAtoms(side)      side = '2H2 + O2' | ['H2', 'H2', 'O2'] | [[2, 'H2'], [1, 'O2']] | [{ formula: 'H2', n: 2 }]
 *                         -> { H: 4, O: 2 }  (unicode subscripts such as 'H₂O' are accepted too)
 *   isChemical(changeId)  -> true (chemical change) | false (physical change) | null (unknown id)
 *   classify(id, answer)  answer 'physical' | 'chemical' -> { ok, text }
 *   create / breakOne / canBuild / build / total / isDone for the build mode (states are never mutated).
 * model.draw holds the SVG STRING helpers (balls, molecules, situation icons) that lesson.js reuses, so the
 * pictures in the lesson and in the widget are the same. Every atom ball is a <circle class="atom atom-X">,
 * so a test can count the atoms of each element in any figure.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', BROWN = '#92400e';

  /* ------------------------------------------------------------------ formulas and atom counting */
  var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
  var TO_SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  function plain(s) { return String(s).replace(/[₀-₉]/g, function (c) { return SUB[c]; }).replace(/\s+/g, ''); }
  /** 'H2O' -> 'H₂O' (digits after a symbol become subscripts; a leading coefficient stays normal). */
  function pretty(f) {
    var p = plain(f), m = /^(\d*)(.*)$/.exec(p);
    return m[1] + m[2].replace(/\d/g, function (d) { return TO_SUB[d]; });
  }
  /** Atoms in ONE molecule: 'H2O' -> { H: 2, O: 1 }. */
  function parse(formula) {
    var out = {}, re = /([A-Z][a-z]?)(\d*)/g, m, f = plain(formula), seen = '';
    while ((m = re.exec(f))) { out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); seen += m[0]; }
    if (!seen || seen !== f) throw new Error('bad formula: ' + formula);
    return out;
  }
  function addInto(acc, atoms, k) { Object.keys(atoms).forEach(function (e) { acc[e] = (acc[e] || 0) + atoms[e] * k; }); return acc; }
  function terms(side) {
    if (typeof side === 'string') {
      return plain(side).split('+').filter(Boolean).map(function (t) { var m = /^(\d*)(.+)$/.exec(t); return [m[1] ? +m[1] : 1, m[2]]; });
    }
    return side.map(function (x) {
      if (typeof x === 'string') { var m = /^(\d*)(.+)$/.exec(plain(x)); return [m[1] ? +m[1] : 1, m[2]]; }
      if (Array.isArray(x)) return [x[0], x[1]];
      return [x.n == null ? 1 : x.n, x.formula];
    });
  }
  function countAtoms(side) {
    var acc = {};
    terms(side).forEach(function (t) { addInto(acc, parse(t[1]), t[0]); });
    return acc;
  }
  function sameAtoms(a, b) {
    var keys = Object.keys(a).concat(Object.keys(b));
    return keys.every(function (k) { return (a[k] || 0) === (b[k] || 0); });
  }

  /* ------------------------------------------------------------------ sort mode: situation cards */
  var CHANGES = [
    { id: 'ice-melt', chem: false, label: { vi: 'Nước đá tan thành nước lỏng', en: 'Ice melts into liquid water' },
      why: { vi: 'Đúng rồi. Vẫn là nước (H₂O), chỉ đổi từ thể rắn sang thể lỏng. Cho vào ngăn đá, nước lại đông thành đá.', en: 'Right. It is still water (H₂O), only solid turned liquid. Put it in the freezer and it turns back into ice.' },
      trap: { vi: 'Chưa đúng. Hình dạng thay đổi nhưng chất vẫn là nước. Cho vào ngăn đá, nước lại đông thành đá như cũ.', en: 'Not quite. The shape changes but the substance is still water. Put it in the freezer and it becomes ice again.' } },
    { id: 'cut-paper', chem: false, label: { vi: 'Cắt tờ giấy thành nhiều mảnh', en: 'Cutting a sheet of paper into pieces' },
      why: { vi: 'Chuẩn rồi. Mảnh nhỏ vẫn là giấy, viết lên được và đốt vẫn cháy như giấy, chỉ có kích thước thay đổi thôi.', en: 'Right. Each piece is still paper: you can write on it and it burns like paper. Only the size changed.' },
      trap: { vi: 'Chưa đúng đâu. Mảnh giấy nhỏ vẫn là giấy, đổi hình dạng hay kích thước thì chưa có chất mới.', en: 'Not quite. A small piece of paper is still paper. A new shape or size is not a new substance.' } },
    { id: 'salt-dissolve', chem: false, label: { vi: 'Hoà tan muối ăn vào nước', en: 'Dissolving table salt in water' },
      why: { vi: 'Chính xác. Nước vẫn mặn, tức là muối vẫn còn trong nước. Phơi khô nước muối, con lại thu được muối.', en: 'Right. The water tastes salty, so the salt is still there. Let the salt water dry and you get the salt back.' },
      trap: { vi: 'Chưa đúng. Muối không mất đi đâu, nước vẫn mặn và phơi khô thì con thu lại được muối như cũ.', en: 'Not quite. The salt has not gone: the water is salty, and drying it gives the same salt back.' } },
    { id: 'water-evaporate', chem: false, label: { vi: 'Vũng nước mưa trên sân cạn dần khi trời nắng', en: 'A rain puddle on the yard dries up in the sun' },
      why: { vi: 'Đúng rồi. Nước chỉ bay hơi thành hơi nước, mà hơi nước vẫn là nước ở thể khí.', en: 'Right. The water evaporates into water vapour, which is still water, as a gas.' },
      trap: { vi: 'Chưa đúng lắm. Nước không biến thành chất khác mà chỉ chuyển thành hơi nước, vẫn là nước ở thể khí.', en: 'Not quite. The water does not become another substance; it becomes water vapour, still water as a gas.' } },
    { id: 'boil-water', chem: false, bubbles: true, label: { vi: 'Nước sôi sủi bọt trong nồi', en: 'Water bubbling as it boils in a pot' },
      why: { vi: 'Chính xác. Bọt trong nồi là hơi nước, vẫn là nước. Có sủi bọt chưa chắc đã có phản ứng.', en: 'Right. The bubbles are water vapour, still water. Bubbles do not always mean a reaction.' },
      trap: { vi: 'Chưa đúng đâu. Bọt ở đây chỉ là hơi nước, vẫn là nước. Sủi bọt chỉ là gợi ý, con phải xem có chất mới không.', en: 'Not quite. These bubbles are just water vapour, still water. Bubbles are only a hint: ask whether there is a new substance.' } },
    { id: 'burn-paper', chem: true, label: { vi: 'Đốt cháy tờ giấy', en: 'Burning a sheet of paper' },
      why: { vi: 'Đúng vậy. Giấy đã biến thành tro, khí carbon dioxide và hơi nước, không thể ghép tro lại thành giấy được.', en: 'Right. The paper becomes ash, carbon dioxide and water vapour. You cannot put the ash back into paper.' },
      trap: { vi: 'Chưa đúng. Tro đen không phải giấy, khói bay đi cũng không phải giấy, tức là đã có chất mới.', en: 'Not quite. Black ash is not paper, and the smoke is not paper either. New substances have formed.' } },
    { id: 'iron-rust', chem: true, label: { vi: 'Đinh sắt để chỗ ẩm bị gỉ', en: 'An iron nail rusts in a damp place' },
      why: { vi: 'Chuẩn rồi. Gỉ sắt màu nâu, xốp và dễ bong, là chất mới do sắt phản ứng với oxygen và nước.', en: 'Right. Rust is brown, crumbly and flakes off: a new substance made from iron, oxygen and water.' },
      trap: { vi: 'Chưa đúng lắm. Gỉ không phải lớp bẩn bám bên ngoài mà là chất mới, vì sắt đã biến thành gỉ.', en: 'Not quite. Rust is not dirt stuck on the nail: it is a new substance, the iron itself has turned into rust.' } },
    { id: 'egg-cook', chem: true, label: { vi: 'Luộc chín quả trứng', en: 'Boiling an egg until it is cooked' },
      why: { vi: 'Đúng rồi. Lòng trắng đổi từ trong suốt sang trắng đục, để nguội cũng không trở lại như cũ vì đã có chất mới.', en: 'Right. The egg white turns from clear to solid white and stays so when cool: a new substance.' },
      trap: { vi: 'Chưa đúng. Trứng chín để nguội không trở lại thành trứng sống. Lòng trắng đã biến đổi thành chất khác.', en: 'Not quite. A cooked egg does not turn raw again when it cools. The egg white has changed into other substances.' } },
    { id: 'vinegar-soda', chem: true, bubbles: true, label: { vi: 'Đổ giấm vào muối nở (baking soda)', en: 'Pouring vinegar onto baking soda' },
      why: { vi: 'Đúng vậy. Bọt ở đây là khí carbon dioxide, một chất mới sinh ra từ giấm và muối nở.', en: 'Right. These bubbles are carbon dioxide gas, a new substance made from the vinegar and the baking soda.' },
      trap: { vi: 'Chưa đúng đâu. Không hề đun sôi mà vẫn có bọt, đó là khí carbon dioxide mới sinh ra.', en: 'Not quite. Nothing is boiling, yet there are bubbles: they are carbon dioxide, a newly made gas.' } },
    { id: 'sugar-caramel', chem: true, label: { vi: 'Đun đường trên chảo đến khi hoá nâu', en: 'Heating sugar in a pan until it turns brown' },
      why: { vi: 'Chính xác. Đường hoá nâu, có vị đắng và mùi thơm khét nên đã thành chất mới (caramel).', en: 'Right. The sugar turns brown, bitter and smells toasty: it has become new substances (caramel).' },
      trap: { vi: 'Chưa đúng. Đường nâu không còn ngọt như đường trắng mà hơi đắng, tức là đã có chất mới chứ không chỉ nóng chảy.', en: 'Not quite. Brown caramel is no longer sweet like sugar but a bit bitter: new substances, not just melting.' } }
  ];
  function change(id) { return CHANGES.filter(function (c) { return c.id === id; })[0] || null; }

  /* ------------------------------------------------------------------ build mode: reactions */
  var REACTIONS = [
    { id: 'water', reactants: [[2, 'H2'], [1, 'O2']], products: [[2, 'H2O']],
      words: { vi: 'khí hydrogen + khí oxygen → nước', en: 'hydrogen + oxygen → water' } },
    { id: 'hcl', reactants: [[1, 'H2'], [1, 'Cl2']], products: [[2, 'HCl']],
      words: { vi: 'khí hydrogen + khí chlorine → hydrogen chloride', en: 'hydrogen + chlorine → hydrogen chloride' } },
    { id: 'carbon', reactants: [[1, 'C'], [1, 'O2']], products: [[1, 'CO2']],
      words: { vi: 'carbon + khí oxygen → khí carbon dioxide', en: 'carbon + oxygen → carbon dioxide' } },
    { id: 'methane', reactants: [[1, 'CH4'], [2, 'O2']], products: [[1, 'CO2'], [2, 'H2O']],
      words: { vi: 'khí methane + khí oxygen → khí carbon dioxide + nước', en: 'methane + oxygen → carbon dioxide + water' } }
  ];
  function reaction(id) { return REACTIONS.filter(function (r) { return r.id === id; })[0] || REACTIONS[0]; }
  function expand(list) { var out = []; list.forEach(function (t) { for (var i = 0; i < t[0]; i++) out.push(t[1]); }); return out; }
  function equation(id) {
    var r = reaction(id);
    function side(list) { return list.map(function (t) { return (t[0] > 1 ? t[0] : '') + pretty(t[1]); }).join(' + '); }
    return side(r.reactants) + ' → ' + side(r.products);
  }
  function clone(st) { var f = {}; Object.keys(st.free).forEach(function (k) { f[k] = st.free[k]; });
    return { rxn: st.rxn, slots: st.slots.slice(), free: f, made: st.made.slice() }; }

  var ORDER = ['C', 'H', 'O', 'Cl'];
  var model = {
    CHANGES: CHANGES, REACTIONS: REACTIONS, parse: parse, pretty: pretty, countAtoms: countAtoms, sameAtoms: sameAtoms,
    change: change, reaction: reaction, equation: equation,
    /** true = chemical change (a new substance forms), false = physical change, null = unknown id. */
    isChemical: function (id) { var c = change(id); return c ? c.chem : null; },
    classify: function (id, answer) {
      var c = change(id);
      if (!c) return { ok: false, text: { vi: '?', en: '?' } };
      var ok = (answer === 'chemical') === c.chem;
      return { ok: ok, text: ok ? c.why : c.trap };
    },
    /** Every reaction in the lab keeps the atoms of each element (left side = right side). */
    balanced: function (id) { var r = reaction(id); return sameAtoms(countAtoms(r.reactants), countAtoms(r.products)); },
    /** Build-mode state. slots[i] = reactant formula still whole, or null once taken apart. made = product molecules joined. */
    create: function (id) { var r = reaction(id); return { rxn: r.id, slots: expand(r.reactants), free: {}, made: [] }; },
    breakOne: function (st, i) {
      if (!st.slots[i]) return st;
      var n = clone(st); addInto(n.free, parse(n.slots[i]), 1); n.slots[i] = null; return n;
    },
    /** Products still to be made, as a list of formulas. */
    todo: function (st) {
      var left = expand(reaction(st.rxn).products);
      st.made.forEach(function (f) { var k = left.indexOf(f); if (k >= 0) left.splice(k, 1); });
      return left;
    },
    canBuild: function (st, formula) {
      if (model.todo(st).indexOf(formula) < 0) return { ok: false, reason: 'notNeeded' };
      var need = parse(formula), miss = {};
      Object.keys(need).forEach(function (e) { if ((st.free[e] || 0) < need[e]) miss[e] = need[e] - (st.free[e] || 0); });
      return Object.keys(miss).length ? { ok: false, reason: 'missing', missing: miss } : { ok: true };
    },
    build: function (st, formula) {
      if (!model.canBuild(st, formula).ok) return st;
      var n = clone(st), need = parse(formula);
      Object.keys(need).forEach(function (e) { n.free[e] -= need[e]; });
      n.made.push(formula);
      return n;
    },
    /** Atoms in all three zones together (reactants still whole + free atoms + products made). */
    total: function (st) {
      var acc = {};
      st.slots.forEach(function (f) { if (f) addInto(acc, parse(f), 1); });
      addInto(acc, st.free, 1);
      st.made.forEach(function (f) { addInto(acc, parse(f), 1); });
      Object.keys(acc).forEach(function (k) { if (!acc[k]) delete acc[k]; });
      return acc;
    },
    start: function (st) { return countAtoms(reaction(st.rxn).reactants); },
    freeCount: function (st) { return Object.keys(st.free).reduce(function (s, k) { return s + st.free[k]; }, 0); },
    isDone: function (st) { return st.slots.every(function (f) { return !f; }) && model.freeCount(st) === 0 && model.todo(st).length === 0; },
    /** A list of actions that finishes the reaction (used by tests and the "show me" button). */
    solve: function (id) {
      var st = model.create(id), steps = [];
      st.slots.forEach(function (f, i) { st = model.breakOne(st, i); steps.push({ act: 'break', i: i }); });
      expand(reaction(id).products).forEach(function (f) { st = model.build(st, f); steps.push({ act: 'build', formula: f }); });
      return { steps: steps, state: st };
    },
    /** '4 H · 2 O' style text of an atom map (same style as the lesson pictures), elements in a fixed order. */
    atomsText: function (map) {
      return ORDER.filter(function (e) { return map[e]; }).map(function (e) { return map[e] + ' ' + e; }).join(' · ');
    }
  };

  /* ------------------------------------------------------------------ SVG string kit (shared with lesson.js) */
  var BALL = { H: { r: 13, fill: '#f8fafc', stroke: '#475569' }, O: { r: 16, fill: '#fecaca', stroke: RED },
    C: { r: 15, fill: '#cbd5e1', stroke: INK }, Cl: { r: 18, fill: '#bbf7d0', stroke: '#15803d' } };
  function f1(v) { return (+v).toFixed(1); }
  /** One atom: <circle class="atom atom-X">; label = draw the symbol (font 21). */
  function ball(x, y, sym, label, r) {
    var b = BALL[sym], rr = r || b.r;
    return '<circle class="atom atom-' + sym + '" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + rr + '" fill="' + b.fill + '" stroke="' + b.stroke + '" stroke-width="2.5"/>' +
      (label === false ? '' : '<text x="' + f1(x) + '" y="' + f1(y + 7.5) + '" text-anchor="middle" font-size="21" font-weight="800" fill="' + b.stroke + '">' + sym + '</text>');
  }
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }; }
  /** A space-filling molecule centred near (cx, cy). Balls overlap a little = bonded. Supported: H2 O2 Cl2 HCl H2O CO2 CH4 C. */
  function mol(formula, cx, cy, label) {
    var f = plain(formula), s = '';
    if (f === 'H2') return ball(cx - 12, cy, 'H', label) + ball(cx + 12, cy, 'H', label);
    if (f === 'O2') return ball(cx - 14, cy, 'O', label) + ball(cx + 14, cy, 'O', label);
    if (f === 'Cl2') return ball(cx - 15, cy, 'Cl', label) + ball(cx + 15, cy, 'Cl', label);
    if (f === 'HCl') return ball(cx - 18, cy, 'H', label) + ball(cx + 9, cy, 'Cl', label);
    if (f === 'C') return ball(cx, cy, 'C', label);
    if (f === 'H2O') {
      var a = polar(cx, cy - 4, 27, 217.75), b = polar(cx, cy - 4, 27, 322.25);
      return ball(a.x, a.y, 'H', label) + ball(b.x, b.y, 'H', label) + ball(cx, cy - 4, 'O', label);
    }
    if (f === 'CO2') return ball(cx - 29, cy, 'O', label) + ball(cx + 29, cy, 'O', label) + ball(cx, cy, 'C', label);
    if (f === 'CH4') {
      [45, 135, 225, 315].forEach(function (d) { var p = polar(cx, cy, 27, d); s += ball(p.x, p.y, 'H', label); });
      return s + ball(cx, cy, 'C', label);
    }
    throw new Error('no drawing for ' + formula);
  }
  /** Arrow with an open head (string). */
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + f1(x2 - L * Math.cos(a - 0.5)) + ',' + f1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 +
      ' L' + f1(x2 - L * Math.cos(a + 0.5)) + ',' + f1(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function glass(cx, top, bottom, level, water, stroke) {
    var w = 36, n = 6;
    var lx = cx - w + n * (level - top) / (bottom - top), rx = cx + w - n * (level - top) / (bottom - top);
    return '<path d="M' + f1(lx) + ',' + level + ' L' + f1(rx) + ',' + level + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx - w + n) + ',' + bottom + ' Z" fill="' + (water || '#bfdbfe') + '"/>' +
      '<path d="M' + (cx - w) + ',' + top + ' L' + (cx - w + n) + ',' + bottom + ' L' + (cx + w - n) + ',' + bottom + ' L' + (cx + w) + ',' + top + '" fill="none" stroke="' + (stroke || INK) + '" stroke-width="3" stroke-linejoin="round"/>';
  }
  function flame(cx, base, hgt, color) {
    var w = hgt * 0.42, gas = color === '#60a5fa';
    return '<path d="M' + cx + ',' + (base - hgt) + ' C' + f1(cx + w) + ',' + f1(base - hgt * 0.55) + ' ' + f1(cx + w * 1.1) + ',' + base + ' ' + cx + ',' + base +
      ' C' + f1(cx - w * 1.1) + ',' + base + ' ' + f1(cx - w) + ',' + f1(base - hgt * 0.55) + ' ' + cx + ',' + (base - hgt) + ' Z" fill="' + (color || '#fb923c') + '" stroke="' + (gas ? '#1d4ed8' : '#c2410c') + '" stroke-width="2"/>' +
      '<path d="M' + cx + ',' + f1(base - hgt * 0.5) + ' C' + f1(cx + w * 0.45) + ',' + f1(base - hgt * 0.28) + ' ' + f1(cx + w * 0.5) + ',' + base + ' ' + cx + ',' + base +
      ' C' + f1(cx - w * 0.5) + ',' + base + ' ' + f1(cx - w * 0.45) + ',' + f1(base - hgt * 0.28) + ' ' + cx + ',' + f1(base - hgt * 0.5) + ' Z" fill="' + (gas ? '#bfdbfe' : '#fde047') + '"/>';
  }
  function bubbles(list, stroke) {
    return list.map(function (b) { return '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="#fff" fill-opacity="0.7" stroke="' + (stroke || BLUE) + '" stroke-width="2"/>'; }).join('');
  }
  function steam(x, y) {
    return '<path d="M' + x + ',' + y + ' c-8,-10 8,-16 0,-26 c-8,-10 8,-16 0,-26" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>';
  }
  function nail(x, top, len, rusty) {
    var body = rusty ? '#b45309' : '#94a3b8', edge = rusty ? '#78350f' : '#475569', s = '';
    s += '<rect x="' + (x - 18) + '" y="' + top + '" width="36" height="9" rx="3" fill="' + body + '" stroke="' + edge + '" stroke-width="2.5"/>';
    s += '<path d="M' + (x - 6) + ',' + (top + 9) + ' L' + (x + 6) + ',' + (top + 9) + ' L' + (x + 6) + ',' + (top + len - 18) + ' L' + x + ',' + (top + len) + ' L' + (x - 6) + ',' + (top + len - 18) + ' Z" fill="' + body + '" stroke="' + edge + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (rusty) {
      [[x - 3, top + 30, 5], [x + 3, top + 58, 4], [x - 2, top + 84, 5], [x + 9, top + 44, 4], [x - 10, top + 70, 4], [x + 12, top + 6, 4]].forEach(function (p) {
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ea580c" stroke="#7c2d12" stroke-width="1.5"/>';
      });
    } else s += '<path d="M' + (x - 2) + ',' + (top + 16) + ' L' + (x - 2) + ',' + (top + len - 24) + '" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>';
    return s;
  }
  function pan(cx, y, fill) {
    return '<path d="M' + (cx - 70) + ',' + y + ' Q' + cx + ',' + (y + 40) + ' ' + (cx + 70) + ',' + y + ' Z" fill="' + (fill || '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (cx + 68) + ',' + (y + 2) + ' L' + (cx + 120) + ',' + (y - 8) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  }
  function grains(list, fill) {
    return list.map(function (g) { return '<rect x="' + (g[0] - 3.5) + '" y="' + (g[1] - 3.5) + '" width="7" height="7" fill="' + (fill || '#fff') + '" stroke="' + MUTED + '" stroke-width="1.5" transform="rotate(' + (g[2] || 0) + ' ' + g[0] + ' ' + g[1] + ')"/>'; }).join('');
  }
  function spoon(x, y, ang) {
    return '<g transform="rotate(' + ang + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="11" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + (x + 19) + ',' + y + ' L' + (x + 70) + ',' + y + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
  }

  /** Situation icons, each drawn in a 400 x 200 box (no words inside: the label lives outside). */
  var ICON = {
    'ice-melt': function () {
      return '<rect x="62" y="56" width="76" height="76" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" transform="rotate(-8 100 94)"/>' +
        '<path d="M80,74 L104,70 M78,88 L92,86" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M96,146 q-6,10 0,14 q6,-4 0,-14 Z M120,140 q-5,8 0,11 q5,-3 0,-11 Z" fill="#60a5fa"/>' +
        arrow(165, 100, 235, 100) + glass(300, 46, 160, 92);
    },
    'cut-paper': function () {
      return '<rect x="44" y="40" width="92" height="120" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M58,66 L122,66 M58,86 L122,86 M58,106 L122,106 M58,126 L104,126" stroke="#cbd5e1" stroke-width="3"/>' +
        '<circle cx="180" cy="132" r="13" fill="none" stroke="' + RED + '" stroke-width="5"/><circle cx="220" cy="132" r="13" fill="none" stroke="' + RED + '" stroke-width="5"/>' +
        '<path d="M188,121 L224,62 M212,121 L176,62" stroke="#475569" stroke-width="6" stroke-linecap="round"/>' +
        [[284, 60, -12], [336, 70, 14], [290, 120, 8], [344, 132, -18]].map(function (p) {
          return '<rect x="' + (p[0] - 24) + '" y="' + (p[1] - 22) + '" width="48" height="44" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="3" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"/>';
        }).join('');
    },
    'salt-dissolve': function () {
      return glass(100, 46, 160, 80) + spoon(84, 30, 18) + grains([[78, 30, 10], [88, 28, 30], [96, 32, 0]]) +
        grains([[92, 104, 20], [108, 122, 0], [96, 140, 40], [112, 150, 10], [86, 152, 0], [102, 92, 30]]) +
        arrow(165, 100, 235, 100) + glass(300, 46, 160, 80) +
        '<path d="M300,60 L318,156" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>';
    },
    'sugar-dissolve': function () {
      return ICON['salt-dissolve'](); // Both soluble solids use the same unlabelled particle sketch.
    },
    'water-evaporate': function () {
      var sun = '<circle cx="76" cy="58" r="24" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>';
      for (var k = 0; k < 8; k++) { var p = polar(76, 58, 33, k * 45), q = polar(76, 58, 44, k * 45); sun += '<path d="M' + f1(p.x) + ',' + f1(p.y) + ' L' + f1(q.x) + ',' + f1(q.y) + '" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>'; }
      return sun + '<path d="M30,166 L370,166" stroke="' + MUTED + '" stroke-width="3"/>' +
        '<ellipse cx="240" cy="160" rx="96" ry="18" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="3"/>' +
        '<path d="M198,136 c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-26 M240,132 c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-26 M282,136 c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-26" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>';
    },
    'boil-water': function () {
      return '<rect x="120" y="76" width="160" height="88" rx="10" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="128" y="92" width="144" height="64" rx="6" fill="#bfdbfe"/>' +
        '<path d="M120,84 L100,84 M280,84 L300,84" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
        bubbles([[150, 140, 6], [172, 116, 8], [200, 136, 5], [226, 110, 7], [250, 132, 6], [186, 100, 5], [240, 96, 4]]) +
        steam(170, 70) + steam(205, 66) + steam(240, 70) +
        flame(160, 192, 24, '#60a5fa') + flame(200, 192, 28, '#60a5fa') + flame(240, 192, 24, '#60a5fa');
    },
    'burn-paper': function () {
      return '<rect x="56" y="88" width="84" height="84" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M56,88 L140,88" stroke="#7c2d12" stroke-width="5"/>' + flame(98, 92, 70) +
        arrow(165, 120, 235, 120) +
        '<path d="M262,172 Q300,128 338,172 Z" fill="#475569" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<path d="M282,160 l6,-6 M306,150 l4,-8 M320,162 l6,-4" stroke="#94a3b8" stroke-width="3"/>' +
        '<circle cx="290" cy="96" r="16" fill="#cbd5e1"/><circle cx="312" cy="78" r="20" fill="#e2e8f0"/><circle cx="296" cy="54" r="16" fill="#e2e8f0"/><circle cx="322" cy="38" r="12" fill="#f1f5f9"/>';
    },
    'iron-rust': function () {
      return nail(110, 34, 130, false) + arrow(165, 100, 235, 100) + nail(300, 34, 130, true) +
        '<path d="M344,70 q-6,10 0,14 q6,-4 0,-14 Z M256,120 q-6,10 0,14 q6,-4 0,-14 Z M340,140 q-5,8 0,11 q5,-3 0,-11 Z" fill="#60a5fa"/>';
    },
    'egg-cook': function () {
      return '<path d="M40,110 Q100,190 160,110 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="100" cy="112" rx="50" ry="16" fill="#e0f2fe" fill-opacity="0.6" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<circle cx="104" cy="110" r="13" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>' +
        arrow(175, 110, 235, 110) +
        '<ellipse cx="308" cy="106" rx="50" ry="62" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="308" cy="112" r="25" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>';
    },
    'vinegar-soda': function () {
      return glass(200, 54, 170, 112, '#fef9c3') +
        bubbles([[176, 150, 7], [196, 132, 9], [220, 152, 6], [210, 120, 6], [186, 116, 5], [228, 132, 7]], '#a16207') +
        bubbles([[172, 52, 11], [192, 42, 13], [214, 46, 12], [232, 56, 9], [200, 26, 9], [180, 30, 7], [222, 30, 7]], '#a16207') +
        '<path d="M62,170 L62,98 Q62,86 74,80 L74,58 L92,58 L92,80 Q104,86 104,98 L104,170 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="72" y="46" width="22" height="12" rx="3" fill="' + RED + '"/>' +
        spoon(306, 120, -18) + grains([[300, 120, 0], [310, 116, 20], [316, 124, 40], [304, 128, 10]]);
    },
    'sugar-caramel': function () {
      return pan(170, 120, '#b45309') + '<path d="M124,124 Q170,148 216,124" fill="none" stroke="#78350f" stroke-width="3"/>' +
        flame(140, 186, 24, '#60a5fa') + flame(170, 186, 28, '#60a5fa') + flame(200, 186, 24, '#60a5fa') +
        spoon(270, 50, 0) + grains([[262, 48, 0], [272, 46, 30], [280, 52, 10], [268, 54, 40]]) +
        '<path d="M150,94 c-6,-8 6,-12 0,-20 M184,94 c-6,-8 6,-12 0,-20" fill="none" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>';
    }
  };
  /** Icon of change `id` placed with its 400x200 box scaled by s and moved to (dx, dy). */
  function icon(id, dx, dy, s) {
    return '<g transform="translate(' + (dx || 0) + ' ' + (dy || 0) + ') scale(' + (s || 1) + ')">' + ICON[id]() + '</g>';
  }

  model.draw = { ball: ball, mol: mol, arrow: arrow, glass: glass, flame: flame, bubbles: bubbles, steam: steam, nail: nail, pan: pan,
    grains: grains, spoon: spoon, icon: icon, polar: polar, BALL: BALL };

  /* ------------------------------------------------------------------ widget */
  function lab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    var st = { mode: props.mode === 'build' ? 'build' : 'sort', idx: 0, solved: {}, answered: false, rxn: 'water', reported: {} };
    function markDone(id) { if (!st.reported[id]) { st.reported[id] = true; if (ctx && ctx.done) ctx.done(id); } }
    var bs = model.create(st.rxn);
    KL.ui.addStyle('c8-reactions', '.c8r .wk-btn{min-height:48px}.c8r-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.c8r-pane[hidden]{display:none}.c8r-big{flex:1 1 9rem;font-weight:800}.c8r-done{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;background:#dcfce7;border:2px solid #16a34a;font-weight:700}' +
      '.c8r-done[hidden]{display:none}.c8r-count{margin-top:.5rem;font-weight:700}.c8r-count .ok{color:#15803d}.c8r svg g[data-role^="react-"]{cursor:pointer}');
    var wrap = h('div.c8r');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en });
      var buttons = options.map(function (o) {   // built once, so the button in use keeps the keyboard focus
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } }, bi(o.label));
        box.appendChild(b);
        return b;
      });
      function draw() { buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'sort', label: { vi: 'Phân loại biến đổi', en: 'Sort the changes' } },
      { value: 'build', label: { vi: 'Tháo và lắp phân tử', en: 'Take apart and rebuild' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')]));

    /* ---------- SORT ---------- */
    var sortPane = h('div.c8r-pane', { 'data-role': 'sort' });
    var sortSvg = S.create(400, 200, { alt: { vi: 'Hình một tình huống biến đổi của chất', en: 'A picture of a change happening to a substance' } });
    var sortG = el('g');
    sortSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 200, rx: 14, fill: '#f8fafc' }));
    sortSvg.appendChild(sortG);
    var cardLabel = h('div.wk-value', { 'data-role': 'card' });
    var sortMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var sortScore = h('div.wk-readout', { 'data-role': 'score' });
    var btnPhys = h('button.wk-btn.c8r-big', { type: 'button', 'data-role': 'physical', onclick: function () { answer('physical'); } }, bi({ vi: 'Biến đổi vật lí', en: 'Physical change' }));
    var btnChem = h('button.wk-btn.c8r-big', { type: 'button', 'data-role': 'chemical', onclick: function () { answer('chemical'); } }, bi({ vi: 'Biến đổi hoá học', en: 'Chemical change' }));
    var btnNext = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { next(); } }, bi({ vi: 'Thẻ tiếp theo', en: 'Next card' }));
    sortPane.appendChild(sortSvg);
    sortPane.appendChild(cardLabel);
    sortPane.appendChild(h('div.c8r-acts', null, [btnPhys, btnChem]));
    sortPane.appendChild(sortMsg);
    sortPane.appendChild(h('div.c8r-acts', null, [btnNext]));
    sortPane.appendChild(sortScore);
    wrap.appendChild(sortPane);

    function solvedCount() { return Object.keys(st.solved).length; }
    function drawSort() {
      var c = CHANGES[st.idx];
      sortG.innerHTML = ICON[c.id]();
      sortSvg.setAttribute('aria-label', c.label.vi + ' / ' + c.label.en);
      KL.ui.clear(cardLabel).appendChild(bi(c.label));
      say(sortScore, { vi: 'Đã xếp đúng: ' + solvedCount() + '/' + CHANGES.length + ' thẻ', en: 'Sorted correctly: ' + solvedCount() + '/' + CHANGES.length + ' cards' });
    }
    function answer(kind) {
      var c = CHANGES[st.idx], r = model.classify(c.id, kind);
      say(sortMsg, r.text);
      if (r.ok) {
        st.solved[c.id] = true;
        if (st.solved['boil-water'] && st.solved['vinegar-soda']) markDone('bubbles');
        if (solvedCount() === CHANGES.length) { markDone('sort'); say(sortMsg, { vi: r.text.vi + ' Con đã xếp đúng cả ' + CHANGES.length + ' thẻ.', en: r.text.en + ' You have sorted all ' + CHANGES.length + ' cards.' }); }
      }
      drawSort();
    }
    function next() {
      for (var k = 1; k <= CHANGES.length; k++) {
        var j = (st.idx + k) % CHANGES.length;
        if (!st.solved[CHANGES[j].id] || solvedCount() === CHANGES.length) { st.idx = j; break; }
      }
      say(sortMsg, solvedCount() === CHANGES.length
        ? { vi: 'Con đã xếp đúng cả ' + CHANGES.length + ' thẻ. Xem lại từng thẻ, hoặc chuyển sang trò Tháo và lắp phân tử.', en: 'You have sorted all ' + CHANGES.length + ' cards. Look through them again, or try Take apart and rebuild.' }
        : { vi: 'Sau biến đổi này, có chất mới nào tạo ra không?', en: 'After this change, has any new substance formed?' });
      drawSort();
    }

    /* ---------- BUILD ---------- */
    var W = 400, H = 298, XR = 84, XF = 226, XP = 342;   // centres of the three zones
    var buildPane = h('div.c8r-pane', { 'data-role': 'build' });
    var bSvg = S.create(W, H, { alt: { vi: 'Ba vùng: phân tử chất phản ứng, nguyên tử rời và phân tử sản phẩm', en: 'Three zones: reactant molecules, free atoms and product molecules' } });
    var bG = el('g');
    bSvg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: '#f8fafc' }));
    bSvg.appendChild(el('path', { d: 'M168,62 L168,286 M284,62 L284,286', stroke: '#cbd5e1', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }));
    bSvg.appendChild(S.biText(XR + 1, 26, { vi: 'Chất phản ứng', en: 'Reactants' }, { size: 22.5, weight: 800, fill: INK }));
    bSvg.appendChild(S.biText(XF, 26, { vi: 'Nguyên tử', en: 'Free atoms' }, { size: 22.5, weight: 800, fill: MUTED }));
    bSvg.appendChild(S.biText(XP, 26, { vi: 'Sản phẩm', en: 'Products' }, { size: 22.5, weight: 800, fill: '#15803d' }));
    bSvg.appendChild(bG);
    var eq = h('div.wk-value', { 'data-role': 'equation' });
    var bActs = h('div.c8r-acts', { 'data-role': 'acts' });
    var bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'bmsg' });
    var counter = h('div.c8r-count', { 'data-role': 'counter' });
    var bDone = h('div.c8r-done', { 'data-role': 'done', hidden: true });
    buildPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn phản ứng', en: 'Choose a reaction' }, REACTIONS.map(function (r) {
      var e = equation(r.id).split(' → ')[0];
      return { value: r.id, label: { vi: e, en: e } };
    }), function () { return st.rxn; }, function (v) { st.rxn = v; bs = model.create(v); say(bMsg, introBuild()); renderBuild(); }, 'reaction')]));
    buildPane.appendChild(bSvg);
    buildPane.appendChild(eq);
    buildPane.appendChild(bActs);
    buildPane.appendChild(bMsg);
    buildPane.appendChild(counter);
    buildPane.appendChild(bDone);
    wrap.appendChild(buildPane);

    function introBuild() {
      return { vi: 'Con bấm **Tách** (hoặc chạm vào một phân tử bên trái) để phá liên kết, rồi bấm **Ghép** để nối các nguyên tử rời thành phân tử sản phẩm.',
        en: 'Press **Take apart** (or tap a molecule on the left) to break its bonds. Then press **Join** to link free atoms into product molecules.' };
    }
    function slotYs(n) { return n === 1 ? [174] : n === 2 ? [128, 222] : [102, 176, 250]; }
    /** What had the keyboard focus before a redraw: { role, formula }, or null. */
    function focused() {
      var a = document.activeElement, r = a && a.getAttribute ? a.getAttribute('data-role') : null;
      return r && buildPane.contains(a) && /^(break|build|reset|react-\d)$/.test(r) ? { role: r, formula: a.getAttribute('data-formula') } : null;
    }
    /** Give the focus back to the same control; if it is gone, to the next useful one. */
    function refocus(f) {
      if (!f) return;
      var find = function (sel) { return buildPane.querySelector(sel); };
      var t = f.formula ? find('[data-role="' + f.role + '"][data-formula="' + f.formula + '"]') : f.role === 'reset' ? find('[data-role="reset"]') : find('[data-role^="react-"]');
      t = t || find('[data-role="break"]') || find('[data-role="build"]') || find('[data-role="reset"]');
      if (t) t.focus({ preventScroll: true });
    }
    function renderBuild() {
      var had = focused();
      var r = reaction(bs.rxn), ys = slotYs(bs.slots.length), s = '';
      bG.innerHTML = '';
      bs.slots.forEach(function (f, i) {
        if (f) {
          var g = el('g', { 'data-role': 'react-' + i, role: 'button', tabindex: '0', 'aria-label': 'Tách phân tử ' + pretty(f) + ' / Take apart ' + pretty(f) });
          g.innerHTML = '<rect x="' + (XR - 57) + '" y="' + (ys[i] - 36) + '" width="114" height="72" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + mol(f, XR, ys[i]);
          g.addEventListener('click', function () { doBreak(i); });
          g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doBreak(i); } });
          bG.appendChild(g);
        } else {
          s += '<rect x="' + (XR - 45) + '" y="' + (ys[i] - 24) + '" width="90" height="48" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>';
        }
      });
      var atoms = [];
      ORDER.forEach(function (e) { for (var k = 0; k < (bs.free[e] || 0); k++) atoms.push(e); });
      atoms.forEach(function (e, k) {
        var row = Math.floor(k / 3), col = k % 3, inRow = Math.min(3, atoms.length - row * 3);
        s += ball(XF + (col - (inRow - 1) / 2) * 38, 92 + row * 44, e);
      });
      var want = expand(r.products), pys = slotYs(want.length), made = bs.made.slice();
      want.forEach(function (f, i) {
        var k = made.indexOf(f);
        if (k >= 0) { made.splice(k, 1); s += mol(f, XP, pys[i]); }
        else s += '<rect x="' + (XP - 45) + '" y="' + (pys[i] - 24) + '" width="90" height="48" rx="12" fill="none" stroke="#86efac" stroke-width="2" stroke-dasharray="5 5"/>';
      });
      var extra = el('g'); extra.innerHTML = s; bG.appendChild(extra);
      KL.ui.clear(eq).appendChild(bi({ vi: equation(bs.rxn) + '   (' + r.words.vi + ')', en: equation(bs.rxn) + '   (' + r.words.en + ')' }));
      renderActs();
      renderCount();
      if (model.isDone(bs)) {
        bDone.hidden = false;
        var n0 = model.atomsText(model.start(bs));
        say(bDone, { vi: 'Xong! Liên kết cũ đã bị phá, liên kết mới đã hình thành, tạo ra chất mới. Số nguyên tử vẫn là ' + n0 + ', không mất, không thêm.',
          en: 'Done! The old bonds broke and new bonds formed, making new substances. The atoms are still ' + n0 + ': none lost, none added.' });
      } else bDone.hidden = true;
      refocus(had);
    }
    function renderActs() {
      KL.ui.clear(bActs);
      var seen = {};
      bs.slots.forEach(function (f, i) {
        if (!f || seen[f]) return; seen[f] = true;
        bActs.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'break', 'data-formula': f, onclick: function () { doBreak(bs.slots.indexOf(f)); } },
          bi({ vi: 'Tách 1 phân tử ' + pretty(f), en: 'Take apart 1 ' + pretty(f) })));
      });
      var seenP = {};
      model.todo(bs).forEach(function (f) {
        if (seenP[f]) return; seenP[f] = true;
        bActs.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'build', 'data-formula': f, onclick: function () { doBuild(f); } },
          bi({ vi: 'Ghép 1 phân tử ' + pretty(f), en: 'Join 1 ' + pretty(f) })));
      });
      bActs.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () { bs = model.create(bs.rxn); say(bMsg, introBuild()); renderBuild(); } },
        bi({ vi: 'Làm lại', en: 'Start again' })));
    }
    function renderCount() {
      var a = model.start(bs), now = model.total(bs), same = model.sameAtoms(a, now);
      KL.ui.clear(counter).appendChild(bi({
        vi: 'Đếm nguyên tử cả ba vùng: ' + model.atomsText(now) + '. Lúc đầu: ' + model.atomsText(a) + (same ? '. Bằng nhau.' : '.'),
        en: 'Atoms in all three zones: ' + model.atomsText(now) + '. At the start: ' + model.atomsText(a) + (same ? '. Equal.' : '.')
      }, 'div', same ? 'ok' : ''));
    }
    function doBreak(i) {
      if (i < 0 || !bs.slots[i]) return;
      var f = bs.slots[i];
      bs = model.breakOne(bs, i);
      say(bMsg, f === 'C'
        ? { vi: 'Nguyên tử C đã rời khỏi khối than, sẵn sàng ghép.', en: 'The C atom has left the lump of charcoal, ready to join.' }
        : { vi: 'Liên kết trong phân tử ' + pretty(f) + ' bị phá. Các nguyên tử rời ra nhưng không mất đi.', en: 'The bonds in ' + pretty(f) + ' are broken. The atoms come apart but are not lost.' });
      renderBuild();
    }
    function doBuild(f) {
      var chk = model.canBuild(bs, f);
      if (!chk.ok) {
        var miss = model.atomsText(chk.missing || {});
        say(bMsg, { vi: 'Chưa đủ nguyên tử rời để ghép ' + pretty(f) + ' (còn thiếu ' + miss + '). Hãy tách thêm một phân tử chất phản ứng.',
          en: 'Not enough free atoms to make ' + pretty(f) + ' (missing ' + miss + '). Take apart another reactant molecule.' });
        return;
      }
      bs = model.build(bs, f);
      say(bMsg, { vi: 'Đã hình thành liên kết mới: thêm 1 phân tử ' + pretty(f) + '.', en: 'New bonds formed: one more ' + pretty(f) + ' molecule.' });
      renderBuild();
      if (model.isDone(bs)) { if (bs.rxn === 'water') markDone('water'); else markDone('more'); }
    }

    function show() {
      sortPane.hidden = st.mode !== 'sort';
      buildPane.hidden = st.mode !== 'build';
    }
    say(sortMsg, { vi: 'Sau biến đổi này, có chất mới nào tạo ra không?', en: 'After this change, has any new substance formed?' });
    drawSort();
    say(bMsg, introBuild());
    renderBuild();
    show();
    return { destroy: function () {} };
  }
  lab.model = model;

  KL.registerWidget('c8-reactions/change-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
