/* [Opus] b7-reproduction widgets: "nhân giống cây" (propagating plants) + matching the parts of a flower to their jobs.
 *
 * "b7-reproduction/propagate"
 *   Mode 1 (grow): the child picks a plant (chrysanthemum, rose, pomelo, orchid, pumpkin) and a way to propagate it
 *   (cutting, air layering, grafting, tissue culture, sowing seeds), then presses "Propagate". Three young plants appear:
 *     - an asexual method (cutting, layering, grafting, tissue culture) makes young plants IDENTICAL to the mother plant
 *       (every flower / fruit / grain has the mother's colour);
 *     - sowing seeds (sexual reproduction: pollination + fertilisation) gives young plants that carry traits of BOTH the
 *       mother and the father plant, and they differ from each other.
 *   Traits are shown as colours: a deliberate simplification, said so in the lesson (callout "model").
 *   suits(plant, method) says whether people usually propagate that plant this way (examples from KHTN 7, Lesson 39).
 *   Mode 2 (flower): a cut-away flower without labels; the widget names a job and the child presses the part that does it.
 *
 * Pure model (no DOM) for tests: KL.widgets['b7-reproduction/propagate'].model
 *   isAsexual(method), offspring(method) -> 'same'|'mixed', suits(plant, method), usualMethods(plant),
 *   traits(method) -> 3 arrays of 'mother'|'father', result(plant, method) -> { kind, suits, text },
 *   flowerPart(id) -> { id, name, fn, group }, checkPart(askedId, chosenId) -> { ok, text }, FLOWER_ORDER
 * The drawing kit (SVG strings) is model.draw, reused by lesson.js so the pictures match the widget.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', STEM = '#4d7c0f', LEAF = '#4ade80', LEAFLINE = '#15803d', BARK = '#92400e', BARKLINE = '#78350f',
    PETAL = '#f9a8d4', PETALLINE = '#db2777', HL = '#f97316';

  /* ------------------------------------------------------------------ pure model */
  var METHODS = [
    { id: 'cutting', asexual: true, name: { vi: 'Giâm cành', en: 'Cutting' } },
    { id: 'layering', asexual: true, name: { vi: 'Chiết cành', en: 'Air layering' } },
    { id: 'grafting', asexual: true, name: { vi: 'Ghép', en: 'Grafting' } },
    { id: 'tissue', asexual: true, name: { vi: 'Nuôi cấy mô', en: 'Tissue culture' } },
    { id: 'seed', asexual: false, name: { vi: 'Gieo hạt', en: 'Sowing seeds' } }
  ];
  /** usual: the ways people normally propagate this plant (KHTN 7 Lesson 39 examples + common practice). */
  var PLANTS = [
    { id: 'cuc', name: { vi: 'Hoa cúc', en: 'Chrysanthemum' }, usual: ['cutting', 'tissue'],
      mother: '#facc15', father: '#c084fc', motherTrait: { vi: 'hoa vàng', en: 'yellow flowers' }, fatherTrait: { vi: 'hoa tím', en: 'purple flowers' } },
    { id: 'hong', name: { vi: 'Hoa hồng', en: 'Rose' }, usual: ['cutting', 'grafting'],
      mother: '#e11d48', father: '#fde047', motherTrait: { vi: 'hoa đỏ', en: 'red flowers' }, fatherTrait: { vi: 'hoa vàng', en: 'yellow flowers' } },
    { id: 'buoi', name: { vi: 'Bưởi', en: 'Pomelo' }, usual: ['layering', 'grafting'],
      mother: '#facc15', father: '#65a30d', motherTrait: { vi: 'quả vỏ vàng', en: 'yellow fruit' }, fatherTrait: { vi: 'quả vỏ xanh', en: 'green fruit' } },
    { id: 'lan', name: { vi: 'Phong lan', en: 'Orchid' }, usual: ['tissue'],
      mother: '#c026d3', father: '#facc15', motherTrait: { vi: 'hoa tím hồng', en: 'magenta flowers' }, fatherTrait: { vi: 'hoa vàng', en: 'yellow flowers' } },
    { id: 'bi', name: { vi: 'Bí ngô', en: 'Pumpkin' }, usual: ['seed'],
      mother: '#f97316', father: '#65a30d', motherTrait: { vi: 'quả cam', en: 'orange fruit' }, fatherTrait: { vi: 'quả xanh', en: 'green fruit' } }
  ];
  /** which parent each of the 3 flowers / fruits / grain heads of the 3 young plants comes from, after sowing seeds */
  var MIXED = [['mother', 'father', 'mother'], ['father', 'father', 'mother'], ['mother', 'father', 'father']];

  var PARTS = [
    { id: 'anther', group: 'stamen', name: { vi: 'bao phấn', en: 'anther' },
      fn: { vi: 'Chứa hạt phấn, mang giao tử đực', en: 'Holds the pollen grains, which carry the male gametes' } },
    { id: 'filament', group: 'stamen', name: { vi: 'chỉ nhị', en: 'filament' },
      fn: { vi: 'Nâng đỡ bao phấn', en: 'Holds up the anther' } },
    { id: 'stigma', group: 'pistil', name: { vi: 'đầu nhuỵ', en: 'stigma' },
      fn: { vi: 'Nhận hạt phấn khi thụ phấn', en: 'Catches the pollen during pollination' } },
    { id: 'style', group: 'pistil', name: { vi: 'vòi nhuỵ', en: 'style' },
      fn: { vi: 'Đường cho ống phấn đi xuống bầu nhuỵ', en: 'The path the pollen tube grows down to the ovary' } },
    { id: 'ovary', group: 'pistil', name: { vi: 'bầu nhuỵ', en: 'ovary' },
      fn: { vi: 'Chứa noãn, sau thụ tinh lớn lên thành quả', en: 'Holds the ovules and grows into the fruit after fertilisation' } },
    { id: 'ovule', group: 'pistil', name: { vi: 'noãn', en: 'ovule' },
      fn: { vi: 'Mang giao tử cái, sau thụ tinh thành hạt', en: 'Carries the female gamete and becomes a seed after fertilisation' } },
    { id: 'petal', group: 'other', name: { vi: 'tràng hoa', en: 'petals' },
      fn: { vi: 'Cánh hoa có màu, có hương, thu hút côn trùng', en: 'Coloured, scented petals that attract insects' } },
    { id: 'sepal', group: 'other', name: { vi: 'lá đài', en: 'sepal' },
      fn: { vi: 'Bao bọc, bảo vệ hoa khi còn là nụ', en: 'Wraps and protects the flower while it is a bud' } },
    { id: 'receptacle', group: 'other', name: { vi: 'đế hoa', en: 'receptacle' },
      fn: { vi: 'Nơi các bộ phận của hoa gắn vào', en: 'Where all the parts of the flower are attached' } }
  ];
  var FLOWER_ORDER = ['stigma', 'anther', 'ovary', 'ovule', 'petal', 'style', 'filament', 'sepal', 'receptacle'];

  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0] || null; }
  function method(id) { return byId(METHODS, id); }
  function plant(id) { return byId(PLANTS, id); }
  function listNames(ids, lang) { return ids.map(function (m) { return method(m).name[lang].toLowerCase(); }).join(lang === 'vi' ? ', ' : ', '); }

  var model = {
    METHODS: METHODS, PLANTS: PLANTS, PARTS: PARTS, FLOWER_ORDER: FLOWER_ORDER, MIXED: MIXED,
    method: method, plant: plant,
    /** true for cutting, layering, grafting, tissue culture; false for sowing seeds; null for an unknown method */
    isAsexual: function (m) { var x = method(m); return x ? x.asexual : null; },
    /** 'same' = identical to the mother plant (asexual); 'mixed' = traits of both parents (seeds); null if unknown */
    offspring: function (m) { var x = method(m); return x ? (x.asexual ? 'same' : 'mixed') : null; },
    usualMethods: function (p) { var x = plant(p); return x ? x.usual.slice() : []; },
    /** does this plant usually get propagated this way? */
    suits: function (p, m) { var x = plant(p); return !!(x && method(m) && x.usual.indexOf(m) >= 0); },
    /** for each of the 3 young plants, which parent each of its 3 flowers / fruits / grain heads takes after */
    traits: function (m) {
      var kind = model.offspring(m);
      if (!kind) return [];
      return kind === 'same' ? [0, 1, 2].map(function () { return ['mother', 'mother', 'mother']; }) : MIXED.map(function (r) { return r.slice(); });
    },
    /** What the child sees after propagating plant p by method m. */
    result: function (p, m) {
      var P = plant(p), M = method(m);
      if (!P || !M) return null;
      var kind = M.asexual ? 'same' : 'mixed', ok = P.usual.indexOf(m) >= 0, vi = [], en = [];
      if (kind === 'same') {
        vi.push('Cây con mọc từ một phần của cây mẹ, không có giao tử đực kết hợp giao tử cái, nên giống hệt cây mẹ (' + P.motherTrait.vi + ').');
        en.push('The young plants grow from a part of the mother plant, with no joining of male and female gametes, so they are identical to her (' + P.motherTrait.en + ').');
      } else {
        vi.push('Hạt có từ thụ phấn, thụ tinh. Cây con mang đặc điểm của cả cây mẹ (' + P.motherTrait.vi + ') và cây bố (' + P.fatherTrait.vi + '), mỗi cây một khác.');
        en.push('Seeds come from pollination and fertilisation. The young plants carry traits of both the mother (' + P.motherTrait.en + ') and the father (' + P.fatherTrait.en + '), and each one is different.');
      }
      if (ok) {
        vi.push(M.name.vi + ' là cách hay dùng để nhân giống ' + P.name.vi.toLowerCase() + '.');
        en.push(M.name.en + ' is a usual way to propagate this plant.');
      } else {
        vi.push('Người ta ít nhân giống ' + P.name.vi.toLowerCase() + ' bằng cách này. Cách hay dùng: ' + listNames(P.usual, 'vi') + '.');
        en.push('People rarely propagate this plant this way. Usual way: ' + listNames(P.usual, 'en') + '.');
      }
      return { kind: kind, suits: ok, text: { vi: vi.join(' '), en: en.join(' ') } };
    },
    flowerPart: function (id) { var x = byId(PARTS, id); return x ? { id: x.id, group: x.group, name: x.name, fn: x.fn } : null; },
    /** the widget names the job of part askedId; the child pressed chosenId */
    checkPart: function (askedId, chosenId) {
      var a = byId(PARTS, askedId), c = byId(PARTS, chosenId);
      if (!a || !c) return { ok: false, text: { vi: 'Con chọn một bộ phận của hoa.', en: 'Choose a part of the flower.' } };
      if (askedId === chosenId) return { ok: true, text: { vi: 'Đúng là ' + a.name.vi + '. ' + a.fn.vi + '.', en: 'Yes, the ' + a.name.en + '. ' + a.fn.en + '.' } };
      return { ok: false, text: { vi: 'Chưa đúng. Đó là ' + c.name.vi + ': ' + c.fn.vi.charAt(0).toLowerCase() + c.fn.vi.slice(1) + '.',
        en: 'Not quite. That is the ' + c.name.en + ': ' + c.fn.en.charAt(0).toLowerCase() + c.fn.en.slice(1) + '.' } };
    }
  };

  /* ------------------------------------------------------------------ drawing kit (SVG strings) */
  function n(v) { return Math.round(v * 10) / 10; }
  function at(x, y, s, inner) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>'; }
  function mirror(inner) { return '<g transform="scale(-1 1)">' + inner + '</g>'; }
  function arrow(x1, y1, x2, y2, color, w) { return KL.svg.arrow(x1, y1, x2, y2, color || MUTED, w || 4); }
  /** a leaf with its base at (x, y), pointing at angle deg (0 = up, clockwise), length 30*s */
  function leaf(x, y, deg, s, fill, line) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + deg + ') scale(' + (s || 1) + ')"><path d="M0,0 C-11,-8 -11,-22 0,-30 C11,-22 11,-8 0,0 Z" fill="' + (fill || LEAF) + '" stroke="' + (line || LEAFLINE) + '" stroke-width="1.8"/>' +
      '<path d="M0,-2 L0,-26" stroke="' + (line || LEAFLINE) + '" stroke-width="1.2"/></g>';
  }
  function soil(x, y, w, h) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="6" fill="#a16207" opacity="0.85"/><path d="M' + n(x) + ',' + n(y) + ' L' + n(x + w) + ',' + n(y) + '" stroke="#78350f" stroke-width="3"/>'; }
  function roots(x, y, s) {
    return at(x, y, s || 1, '<path d="M0,0 C-2,10 -10,18 -14,30 M0,0 C1,12 2,22 0,34 M0,0 C4,10 12,16 15,28 M-6,14 l-8,4 M6,14 l8,3" fill="none" stroke="#fef3c7" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M0,0 C-2,10 -10,18 -14,30 M0,0 C1,12 2,22 0,34 M0,0 C4,10 12,16 15,28" fill="none" stroke="#d6b25e" stroke-width="0.8"/>');
  }
  function sprout(x, y, s) {   // a small shoot with two leaves growing up from (x, y)
    return at(x, y, s || 1, '<path d="M0,0 C1,-8 -1,-16 0,-24" fill="none" stroke="' + STEM + '" stroke-width="3" stroke-linecap="round"/>' + leaf(0, -18, -55, 0.55) + leaf(0, -22, 50, 0.6));
  }

  /* ---- the five plants of the widget; base at (0, 0), about 120 tall; c = colours of the 3 flowers / fruits / grain heads ---- */
  function daisy(x, y, col) {
    var s = '';
    for (var k = 0; k < 12; k++) {
      var a = k * 30, r = a * Math.PI / 180, cx = n(x + 11 * Math.sin(r)), cy = n(y - 11 * Math.cos(r));
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="4.5" ry="9" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')" fill="' + col + '" stroke="' + INK + '" stroke-opacity="0.35" stroke-width="1"/>';
    }
    return s + '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="6" fill="#92400e"/>';
  }
  function cuc(c) {
    var tips = [[-26, -88], [0, -106], [26, -88]], s = '';
    tips.forEach(function (p) { s += '<path d="M0,0 Q' + n(p[0] * 0.25) + ',-50 ' + p[0] + ',' + p[1] + '" fill="none" stroke="' + STEM + '" stroke-width="4" stroke-linecap="round"/>'; });
    s += leaf(-4, -26, -60, 0.8) + leaf(4, -40, 60, 0.8) + leaf(-10, -58, -55, 0.7) + leaf(10, -62, 55, 0.7);
    tips.forEach(function (p, j) { s += daisy(p[0], p[1], c[j]); });
    return s;
  }
  function trunk() { return '<path d="M-7,0 L-5,-48 L5,-48 L7,0 Z" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>'; }
  function rose(x, y, col) {
    return '<path d="M' + n(x - 9) + ',' + n(y + 7) + ' l-4,6 M' + n(x + 9) + ',' + n(y + 7) + ' l4,6" stroke="' + STEM + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="12" fill="' + col + '" stroke="' + INK + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
      '<path d="M' + n(x - 2) + ',' + n(y + 1) + ' a3,3 0 1 1 4,2 a6,6 0 1 1 -9,-6 a8.5,8.5 0 1 1 14,9" fill="none" stroke="' + INK + '" stroke-opacity="0.4" stroke-width="1.3"/>';
  }
  function hong(c) {
    var tips = [[-24, -86], [2, -106], [26, -84]], s = '';
    tips.forEach(function (p) {
      s += '<path d="M0,0 Q' + n(p[0] * 0.2) + ',-50 ' + p[0] + ',' + (p[1] + 10) + '" fill="none" stroke="' + STEM + '" stroke-width="4" stroke-linecap="round"/>';
    });
    s += '<path d="M-3,-30 l-5,-3 M3,-52 l5,-3 M-9,-66 l-5,-2 M13,-70 l5,-1" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>';
    s += leaf(-3, -24, -65, 0.75) + leaf(3, -40, 65, 0.75) + leaf(-10, -60, -50, 0.65) + leaf(12, -60, 50, 0.65);
    tips.forEach(function (p, j) { s += rose(p[0], p[1], c[j]); });
    return s;
  }
  function trunk() { return '<path d="M-7,0 L-5,-48 L5,-48 L7,0 Z" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>'; }
  function buoi(c) {
    var s = trunk() + '<ellipse cx="0" cy="-80" rx="48" ry="38" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<path d="M-28,-94 q8,-8 16,0 M6,-106 q8,-8 16,0 M18,-78 q8,-8 16,0" fill="none" stroke="#15803d" stroke-width="1.6"/>';
    [[-22, -62], [6, -94], [24, -58]].forEach(function (p, j) {
      s += '<path d="M' + p[0] + ',' + (p[1] - 12) + ' l2,-5" stroke="' + STEM + '" stroke-width="2.2"/>' +
        '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="12" fill="' + c[j] + '" stroke="' + INK + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<circle cx="' + (p[0] - 4) + '" cy="' + (p[1] - 4) + '" r="2.5" fill="#fff" opacity="0.5"/>';
    });
    return s;
  }
  function orchid(x, y, col) {
    var s = '';
    for (var k = 0; k < 5; k++) {
      var a = k * 72, r = a * Math.PI / 180, cx = n(x + 8 * Math.sin(r)), cy = n(y - 8 * Math.cos(r));
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="5.5" ry="10" transform="rotate(' + a + ' ' + cx + ' ' + cy + ')" fill="' + col + '" stroke="' + INK + '" stroke-opacity="0.4" stroke-width="1"/>';
    }
    return s + '<circle cx="' + n(x) + '" cy="' + n(y + 2) + '" r="4.5" fill="#fef3c7" stroke="#a16207" stroke-width="1.2"/>';
  }
  function lan(c) {
    var s = '<path d="M0,0 C-30,-6 -50,-20 -58,-36 C-36,-28 -16,-16 0,-6 Z" fill="' + LEAF + '" stroke="' + LEAFLINE + '" stroke-width="2"/>' +
      mirror('<path d="M0,0 C-30,-6 -50,-20 -58,-36 C-36,-28 -16,-16 0,-6 Z" fill="' + LEAF + '" stroke="' + LEAFLINE + '" stroke-width="2"/>') +
      '<path d="M0,-2 C-24,-8 -38,-12 -48,-14" fill="none" stroke="' + LEAFLINE + '" stroke-width="1"/>' +
      '<path d="M2,-4 C6,-50 20,-90 44,-110" fill="none" stroke="#65a30d" stroke-width="3.2" stroke-linecap="round"/>';
    [[13.5, -61], [26, -89], [44, -110]].forEach(function (p, j) { s += orchid(p[0] - 10, p[1], c[j]); });
    return s;
  }
  function bi(c) {
    var s = '<path d="M-56,-6 C-36,-14 -20,0 0,-8 C20,-16 36,-2 56,-10" fill="none" stroke="#65a30d" stroke-width="4" stroke-linecap="round"/>';
    [[-38, -16, -1], [-4, -22, 1], [30, -18, 1]].forEach(function (l) {
      s += '<path d="M' + l[0] + ',-8 L' + l[0] + ',' + (l[1] - 26) + '" stroke="#65a30d" stroke-width="3"/>' +
        '<path d="M' + l[0] + ',' + (l[1] - 26) + ' c-16,-2 -22,-18 -10,-26 c4,-8 16,-8 20,0 c12,8 6,24 -10,26 Z" fill="' + LEAF + '" stroke="' + LEAFLINE + '" stroke-width="2"/>' +
        '<path d="M' + l[0] + ',' + (l[1] - 26) + ' l0,-18 M' + l[0] + ',' + (l[1] - 30) + ' l-8,-10 M' + l[0] + ',' + (l[1] - 30) + ' l8,-10" stroke="' + LEAFLINE + '" stroke-width="1.2"/>';
    });
    [[-24, -16], [12, -18], [44, -16]].forEach(function (p, j) {
      s += '<path d="M' + p[0] + ',' + (p[1] - 13) + ' l-2,-7" stroke="#3f6212" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="16" ry="13" fill="' + c[j] + '" stroke="' + INK + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<path d="M' + (p[0] - 6) + ',' + (p[1] - 12) + ' q-4,12 0,24 M' + (p[0] + 6) + ',' + (p[1] - 12) + ' q4,12 0,24" fill="none" stroke="' + INK + '" stroke-opacity="0.3" stroke-width="1.3"/>';
    });
    return s;
  }
  var PLANT_DRAW = { cuc: cuc, hong: hong, buoi: buoi, lan: lan, bi: bi };
  /** one plant of the widget at (x, y) scale s. who: array of 3 'mother'|'father' (default: all mother) */
  function plantIcon(id, x, y, s, who) {
    var P = plant(id) || PLANTS[0];
    who = who || ['mother', 'mother', 'mother'];
    return at(x, y, s, PLANT_DRAW[P.id](who.map(function (w) { return w === 'father' ? P.father : P.mother; })));
  }

  /* ---- a flower cut lengthwise (bisexual: stamens and pistil). Origin = top of the receptacle; about 184 wide, from y -146 to +68.
   *  opts.hl: id of a part to outline in orange; opts.stamens / opts.pistil = false to leave them out (unisexual flowers);
   *  opts.noStalk: no flower stalk. ---- */
  function flower(opts) {
    opts = opts || {};
    var hl = opts.hl, st = function (id, base, w) { return hl === id ? ' stroke="' + HL + '" stroke-width="5"' : ' stroke="' + base + '" stroke-width="' + (w || 2) + '"'; };
    var s = '';
    if (!opts.noStalk) s += '<rect x="-6" y="10" width="12" height="58" rx="4" fill="#65a30d" stroke="#3f6212" stroke-width="1.5"/>';
    var sepal = '<path d="M-30,4 C-58,10 -80,-4 -88,-26 C-66,-22 -46,-14 -30,-4 Z" fill="#22c55e"' + st('sepal', '#15803d') + '/>';
    s += sepal + mirror(sepal);
    var petal = '<path d="M-22,-6 C-70,-12 -104,-70 -92,-136 C-68,-120 -44,-80 -14,-14 Z" fill="' + PETAL + '"' + st('petal', PETALLINE) + '/>';
    s += petal + mirror(petal);
    s += '<path d="M-38,-2 C-30,22 30,22 38,-2 Z" fill="#bef264"' + st('receptacle', '#4d7c0f') + '/>';
    if (opts.stamens !== false) {
      var fil = '<path d="M-20,-2 C-30,-40 -48,-70 -52,-104 M-12,-2 C-18,-40 -28,-64 -30,-88" fill="none"' + (hl === 'filament' ? ' stroke="' + HL + '" stroke-width="5"' : ' stroke="#ca8a04" stroke-width="3"') + ' stroke-linecap="round"/>';
      var ant = '<ellipse cx="-53" cy="-115" rx="7" ry="12" transform="rotate(-12 -53 -115)" fill="#facc15"' + st('anther', '#a16207') + '/>' +
        '<ellipse cx="-31" cy="-98" rx="6" ry="11" transform="rotate(-8 -31 -98)" fill="#facc15"' + st('anther', '#a16207') + '/>' +
        '<circle cx="-62" cy="-126" r="2.2" fill="#eab308"/><circle cx="-44" cy="-128" r="2" fill="#eab308"/>';
      s += fil + ant + mirror(fil + ant);
    }
    if (opts.pistil !== false) {
      s += '<rect x="-4" y="-128" width="8" height="72" rx="3" fill="#86efac"' + st('style', '#15803d', 1.8) + '/>' +
        '<ellipse cx="0" cy="-30" rx="22" ry="28" fill="#bbf7d0"' + st('ovary', '#15803d', 2.2) + '/>' +
        '<path d="M-16,-135 Q-10,-148 0,-140 Q10,-148 16,-135 Q8,-126 0,-128 Q-8,-126 -16,-135 Z" fill="#84cc16"' + st('stigma', '#3f6212') + '/>';
      [[0, -42], [-9, -22], [9, -22]].forEach(function (p) {
        s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="7" fill="#fef9c3"' + st('ovule', '#a16207', 1.5) + '/>';
      });
    }
    return s;
  }
  /** a honeybee centred at (x, y), facing right; pollen = yellow dots on the legs */
  function bee(x, y, s, pollen) {
    var p = '<ellipse cx="-6" cy="-16" rx="12" ry="7" transform="rotate(-25 -6 -16)" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5" opacity="0.95"/>' +
      '<ellipse cx="6" cy="-16" rx="11" ry="6" transform="rotate(20 6 -16)" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="1.5" opacity="0.95"/>' +
      '<ellipse cx="0" cy="0" rx="18" ry="11" fill="#facc15" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M-6,-10 L-6,10 M2,-11 L2,11 M10,-9 L10,9" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="20" cy="-2" r="7" fill="' + INK + '"/><path d="M24,-8 q4,-8 9,-8 M22,-8 q1,-9 5,-11" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M-18,0 L-24,0" stroke="' + INK + '" stroke-width="2.5"/>';
    if (pollen) p += '<circle cx="-4" cy="14" r="3.5" fill="#fde047" stroke="#ca8a04" stroke-width="1"/><circle cx="6" cy="14" r="3.5" fill="#fde047" stroke="#ca8a04" stroke-width="1"/><circle cx="1" cy="19" r="3" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>';
    return at(x, y, s || 1, p);
  }
  /** method pictograms (about 60 x 60, centred on 0, 0) used in the widget and in the lesson map */
  var METHOD_ICON = {
    cutting: function () {
      return soil(-28, 10, 56, 22) + '<path d="M-10,22 L10,-26" stroke="#a16207" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="-4" cy="8" r="2.6" fill="#78350f"/><circle cx="3" cy="-8" r="2.6" fill="#78350f"/>' + leaf(9, -24, 30, 0.5) + roots(-9, 22, 0.35);
    },
    layering: function () {
      return '<path d="M-30,24 L26,-26" stroke="' + BARK + '" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="-2" cy="0" rx="13" ry="11" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M-12,-6 L8,8 M-8,-10 L12,4" stroke="#e2e8f0" stroke-width="2"/>' +
        leaf(22, -24, 40, 0.55) + leaf(16, -20, -20, 0.5);
    },
    grafting: function () {
      return '<rect x="-7" y="0" width="14" height="28" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>' +
        '<rect x="-5" y="-26" width="10" height="28" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
        '<rect x="-10" y="-4" width="20" height="8" rx="2" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="1.5"/>' + leaf(0, -24, -40, 0.5) + leaf(0, -24, 40, 0.5);
    },
    tissue: function () {
      return '<path d="M-12,-28 L-12,20 A12,12 0 0 0 12,20 L12,-28" fill="#eff6ff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
        '<path d="M-11,6 L11,6 L11,20 A11,11 0 0 1 -11,20 Z" fill="#fde68a"/>' + sprout(0, 8, 0.6) + '<rect x="-15" y="-32" width="30" height="6" rx="2" fill="#93c5fd"/>';
    },
    seed: function () {
      return soil(-28, 6, 56, 24) + '<ellipse cx="-12" cy="16" rx="6" ry="4" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>' +
        '<ellipse cx="12" cy="18" rx="6" ry="4" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>' + sprout(12, 14, 0.6);
    }
  };
  function methodIcon(id, x, y, s) { return at(x, y, s || 1, (METHOD_ICON[id] || METHOD_ICON.seed)()); }

  model.draw = { at: at, mirror: mirror, arrow: arrow, leaf: leaf, soil: soil, roots: roots, sprout: sprout, daisy: daisy, orchid: orchid,
    plant: plantIcon, flower: flower, bee: bee, methodIcon: methodIcon, trunk: trunk };

  /* ------------------------------------------------------------------ the widget */
  function propagate(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    var st = { mode: props.mode === 'flower' ? 'flower' : 'grow', plant: 'buoi', method: 'seed', shown: false, suited: {}, ask: 0, solved: {} };
    KL.ui.addStyle('b7-reproduction', '.b7rp .wk-btn{min-height:48px}.b7rp-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.b7rp-pane[hidden]{display:none}' +
      '.b7rp-big{flex:1 1 9rem;font-weight:800}.b7rp-parts{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.6rem}.b7rp-parts .wk-btn{flex:1 1 7rem}' +
      '.b7rp-parts .wk-btn[data-ok="true"]{border-color:#16a34a;background:#dcfce7}');
    var wrap = h('div.b7rp');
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
      { value: 'grow', label: { vi: 'Nhân giống cây', en: 'Propagate a plant' } },
      { value: 'flower', label: { vi: 'Bộ phận của hoa', en: 'Parts of a flower' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')]));

    /* ---------- GROW ---------- */
    var growPane = h('div.b7rp-pane', { 'data-role': 'grow' });
    var gSvg = S.create(400, 340, { alt: { vi: 'Cây mẹ (và cây bố khi gieo hạt) ở trên, ba cây con ở dưới', en: 'The mother plant (and the father plant when sowing seeds) above, three young plants below' } });
    var gG = el('g');
    gSvg.appendChild(gG);
    var outVal = h('div.wk-value', { 'data-role': 'kind' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    growPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Cây', en: 'Plant' }, PLANTS.map(function (p) { return { value: p.id, label: p.name }; }),
        function () { return st.plant; }, function (v) { st.plant = v; st.shown = false; render(); }, 'plant'),
      seg({ vi: 'Cách nhân giống', en: 'Way to propagate' }, METHODS.map(function (m) { return { value: m.id, label: m.name }; }),
        function () { return st.method; }, function (v) { st.method = v; st.shown = false; render(); }, 'method')
    ]));
    growPane.appendChild(gSvg);
    growPane.appendChild(h('div.b7rp-acts', null, [
      h('button.wk-btn.b7rp-big', { type: 'button', 'data-role': 'go', onclick: function () { st.shown = true; render(); check(); } }, bi({ vi: 'Nhân giống', en: 'Propagate' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'again', onclick: function () { st.shown = false; render(); } }, bi({ vi: 'Làm lại', en: 'Start again' }))
    ]));
    growPane.appendChild(h('div.wk-readout', null, [outVal]));
    growPane.appendChild(gMsg);
    wrap.appendChild(growPane);

    function scene() {
      var P = plant(st.plant), asex = model.isAsexual(st.method), T = S.t, s = '<rect x="0" y="0" width="400" height="340" rx="14" fill="#f8fafc"/>';
      if (asex) {
        s += plantIcon(P.id, 200, 140, 1) + T(200, 164, 'Cây mẹ', 'Mother plant', { size: 18, weight: 800, fill: INK });
      } else {
        s += plantIcon(P.id, 110, 140, 1) + plantIcon(P.id, 290, 140, 1, ['father', 'father', 'father']) +
          T(200, 92, '+', '+', { size: 34, weight: 800, fill: MUTED }) +
          T(110, 164, 'Cây mẹ', 'Mother', { size: 18, weight: 800, fill: INK }) + T(290, 164, 'Cây bố', 'Father', { size: 18, weight: 800, fill: INK });
      }
      s += arrow(200, 192, 200, 226, MUTED, 4) + methodIcon(st.method, 262, 210, 0.62);
      var rows = model.traits(st.method);
      [80, 200, 320].forEach(function (x, k) {
        if (st.shown) s += plantIcon(P.id, x, 330, 0.72, rows[k]);
        else s += '<rect x="' + (x - 40) + '" y="238" width="80" height="94" rx="12" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="7 6"/>' +
          T(x, 296, '?', '?', { size: 30, weight: 800, fill: '#94a3b8' });
      });
      return s;
    }
    function render() {
      gG.innerHTML = scene();
      var M = method(st.method), P = plant(st.plant);
      if (!st.shown) {
        say(outVal, { vi: P.name.vi + ' · ' + M.name.vi, en: P.name.en + ' · ' + M.name.en });
        say(gMsg, { vi: 'Bấm “Nhân giống” để xem ba cây con. Con đoán trước: cây con giống hệt cây mẹ, hay mang đặc điểm cả bố và mẹ?',
          en: 'Press “Propagate” to see three young plants. Guess first: identical to the mother, or traits of both parents?' });
        return;
      }
      var r = model.result(st.plant, st.method);
      say(outVal, r.kind === 'same' ? { vi: 'Cây con giống hệt cây mẹ', en: 'Young plants identical to the mother' } : { vi: 'Cây con mang đặc điểm cả bố và mẹ', en: 'Young plants with traits of both parents' });
      say(gMsg, r.text);
    }
    function check() {
      var r = model.result(st.plant, st.method);
      ctx.done(r.kind === 'same' ? 'same' : 'mixed');
      if (r.suits) { st.suited[st.plant] = true; if (Object.keys(st.suited).length >= 3) ctx.done('suit'); }
    }

    /* ---------- FLOWER ---------- */
    var flPane = h('div.b7rp-pane', { 'data-role': 'flower' });
    var fSvg = S.create(400, 300, { alt: { vi: 'Hoa cắt dọc, chưa ghi tên các bộ phận', en: 'A flower cut lengthwise, parts not labelled' } });
    var fG = el('g');
    fSvg.appendChild(fG);
    var askVal = h('div.wk-value', { 'data-role': 'ask' });
    var fMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'flower-msg' });
    var score = h('div.wk-readout', { 'data-role': 'score' });
    var partBox = h('div.b7rp-parts', { role: 'group', 'data-role': 'parts' });
    flPane.appendChild(fSvg);
    flPane.appendChild(askVal);
    flPane.appendChild(partBox);
    flPane.appendChild(fMsg);
    flPane.appendChild(h('div.b7rp-acts', null, [h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { nextAsk(); } }, bi({ vi: 'Câu tiếp', en: 'Next job' }))]));
    flPane.appendChild(score);
    wrap.appendChild(flPane);
    var chosen = null;
    PARTS.forEach(function (p) {
      partBox.appendChild(h('button.wk-btn', { type: 'button', 'data-part': p.id, onclick: function () { pick(p.id); } }, bi(p.name)));
    });
    function solvedCount() { return Object.keys(st.solved).length; }
    function drawFlower() {
      fG.innerHTML = '<rect x="0" y="0" width="400" height="300" rx="14" fill="#f8fafc"/>' + at(200, 222, 1, flower({ hl: chosen }));
      var asked = FLOWER_ORDER[st.ask];
      say(askVal, { vi: 'Bộ phận nào: ' + model.flowerPart(asked).fn.vi.charAt(0).toLowerCase() + model.flowerPart(asked).fn.vi.slice(1) + '?',
        en: 'Which part: ' + model.flowerPart(asked).fn.en.charAt(0).toLowerCase() + model.flowerPart(asked).fn.en.slice(1) + '?' });
      Array.prototype.forEach.call(partBox.children, function (b) { b.setAttribute('data-ok', st.solved[b.getAttribute('data-part')] ? 'true' : 'false'); });
      say(score, { vi: 'Đã ghép đúng: ' + solvedCount() + '/' + PARTS.length + ' bộ phận', en: 'Matched: ' + solvedCount() + '/' + PARTS.length + ' parts' });
    }
    function pick(id) {
      chosen = id;
      var asked = FLOWER_ORDER[st.ask], r = model.checkPart(asked, id);
      if (r.ok) { st.solved[asked] = true; if (solvedCount() === PARTS.length) ctx.done('flower'); }
      say(fMsg, r.text);
      drawFlower();
    }
    function nextAsk() {
      for (var k = 1; k <= FLOWER_ORDER.length; k++) {
        var j = (st.ask + k) % FLOWER_ORDER.length;
        if (!st.solved[FLOWER_ORDER[j]] || solvedCount() === PARTS.length) { st.ask = j; break; }
      }
      chosen = null;
      say(fMsg, solvedCount() === PARTS.length ? { vi: 'Con đã ghép đúng cả ' + PARTS.length + ' bộ phận.', en: 'You have matched all ' + PARTS.length + ' parts.' }
        : { vi: 'Đọc chức năng ở trên rồi bấm tên bộ phận. Phần con chọn sẽ hiện viền cam trên hình.', en: 'Read the job above, then press the part. Your choice is outlined in orange.' });
      drawFlower();
    }

    function show() { growPane.hidden = st.mode !== 'grow'; flPane.hidden = st.mode !== 'flower'; }
    render();
    say(fMsg, { vi: 'Đọc chức năng ở trên rồi bấm tên bộ phận. Phần con chọn sẽ hiện viền cam trên hình.', en: 'Read the job above, then press the part. Your choice is outlined in orange.' });
    drawFlower();
    show();
    return { destroy: function () {} };
  }
  propagate.model = model;

  KL.registerWidget('b7-reproduction/propagate', propagate);
})(typeof window !== 'undefined' ? window : globalThis);
