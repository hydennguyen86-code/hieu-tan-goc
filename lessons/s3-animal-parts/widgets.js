/* [Opus] s3-animal-parts widgets (grade 3, TNXH 3: Bộ phận của động vật).
 *
 * "s3-animal-parts/animal-sort": "phân loại con vật".
 *   - A grid of 10 animal buttons (mèo, chó, gà, chim sẻ, cá, rắn, rùa, cua, ếch, giun đất). Tapping one shows it big,
 *     with a magnifier close-up of its body covering, and the readout: covering, ways of moving, moving parts, legs.
 *   - "Xếp theo": by body covering (lông mao, lông vũ, vảy, mai/vỏ cứng, da trần) or by way of moving (đi/chạy, nhảy,
 *     bay, bơi, bò/trườn). The child taps an animal, then a group button. A right group puts the animal in that box;
 *     a wrong one gets a clue that sends the child back to the picture.
 *   Ways of moving are the MAIN ways a child sees (an animal can have more than one, e.g. ếch: nhảy, bơi).
 *   When sorting by moving, any of the animal's ways counts as right.
 *
 * Pure model (no DOM), for tests: KL.widgets['s3-animal-parts/animal-sort'].model
 *   ANIMALS, COVERINGS, MOVES, animal(id), name(id), covering(id), moves(id), legs(id), organs(id),
 *   group(ids, by) with by = 'covering' | 'moves', check(id, by, groupId) -> { ok, msg }, hasLegs(id)
 * model.draw is the drawing kit (SVG strings), reused by lesson.js so the pictures and the widget match.
 * Every animal drawing marks its parts with classes, so tests can count them:
 *   class="leg" (one per leg drawn), "wing", "fin", "claw", "scale", "quill", "web" (webbed foot), "shell", "beak", "comb".
 * Science sources: CK-12 Science for Utah SEEd grade 4, 4.1.1 Survival ("Animal Body Structures": limbs and how
 * animals move; beaver fur, porcupine quills, bobcat camouflage) and grade 3 ("Physical Traits": brown mouse).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b';

  /* ------------------------------------------------------------------ pure model */
  var COVERINGS = [
    { id: 'fur', name: { vi: 'Lông mao', en: 'Fur' }, look: { vi: 'lông mềm, mảnh như sợi chỉ', en: 'soft hair, thin like threads' } },
    { id: 'feathers', name: { vi: 'Lông vũ', en: 'Feathers' }, look: { vi: 'mỗi chiếc lông có cuống ở giữa, hai bên xoè ra', en: 'each feather has a stalk in the middle and spreads out on both sides' } },
    { id: 'scales', name: { vi: 'Vảy', en: 'Scales' }, look: { vi: 'những miếng nhỏ, cứng, xếp lớp như mái ngói', en: 'small hard pieces in rows, like roof tiles' } },
    { id: 'shell', name: { vi: 'Mai, vỏ cứng', en: 'Hard shell' }, look: { vi: 'một tấm cứng che lưng, như cái khiên', en: 'one hard cover on the back, like a shield' } },
    { id: 'skin', name: { vi: 'Da trần', en: 'Bare skin' }, look: { vi: 'da trơn, ẩm, không có lông, không có vảy', en: 'smooth wet skin, with no hair and no scales' } }
  ];
  var MOVES = [
    { id: 'walk', name: { vi: 'Đi, chạy', en: 'Walk, run' } },
    { id: 'jump', name: { vi: 'Nhảy', en: 'Jump' } },
    { id: 'fly', name: { vi: 'Bay', en: 'Fly' } },
    { id: 'swim', name: { vi: 'Bơi', en: 'Swim' } },
    { id: 'crawl', name: { vi: 'Bò, trườn', en: 'Crawl, slither' } }
  ];
  /* legs = legs drawn and real (the crab also has 2 claws); organs = parts used for moving */
  var ANIMALS = [
    { id: 'cat', name: { vi: 'Mèo', en: 'Cat' }, covering: 'fur', moves: ['walk', 'jump'], legs: 4, organs: ['legs'],
      how: { vi: 'Mèo đi, chạy, nhảy bằng bốn chân.', en: 'A cat walks, runs and jumps on four legs.' } },
    { id: 'dog', name: { vi: 'Chó', en: 'Dog' }, covering: 'fur', moves: ['walk'], legs: 4, organs: ['legs'],
      how: { vi: 'Chó đi, chạy bằng bốn chân.', en: 'A dog walks and runs on four legs.' } },
    { id: 'hen', name: { vi: 'Gà', en: 'Hen' }, covering: 'feathers', moves: ['walk', 'fly'], legs: 2, organs: ['legs', 'wings'],
      how: { vi: 'Gà đi, chạy bằng hai chân. Gà chỉ bay thấp, bay ngắn.', en: 'A hen walks and runs on two legs. It only flies low and for a short way.' } },
    { id: 'sparrow', name: { vi: 'Chim sẻ', en: 'Sparrow' }, covering: 'feathers', moves: ['fly', 'jump'], legs: 2, organs: ['wings', 'legs'],
      how: { vi: 'Chim sẻ bay bằng hai cánh. Dưới đất, chim sẻ nhảy bằng hai chân.', en: 'A sparrow flies with two wings. On the ground it hops on two legs.' } },
    { id: 'fish', name: { vi: 'Cá', en: 'Fish' }, covering: 'scales', moves: ['swim'], legs: 0, organs: ['fins'],
      how: { vi: 'Cá không có chân. Cá bơi bằng vây và đuôi.', en: 'A fish has no legs. It swims with its fins and tail.' } },
    { id: 'snake', name: { vi: 'Rắn', en: 'Snake' }, covering: 'scales', moves: ['crawl'], legs: 0, organs: ['body'],
      how: { vi: 'Rắn không có chân. Rắn trườn bằng cả thân.', en: 'A snake has no legs. It slithers with its whole body.' } },
    { id: 'turtle', name: { vi: 'Rùa', en: 'Turtle' }, covering: 'shell', moves: ['crawl', 'swim'], legs: 4, organs: ['legs'],
      how: { vi: 'Rùa bò chậm bằng bốn chân. Rùa ở ao hồ còn bơi được.', en: 'A turtle crawls slowly on four legs. Pond turtles can swim too.' } },
    { id: 'crab', name: { vi: 'Cua', en: 'Crab' }, covering: 'shell', moves: ['crawl'], legs: 8, organs: ['legs'],
      how: { vi: 'Cua bò ngang bằng tám chân. Cua còn có hai càng để kẹp.', en: 'A crab crawls sideways on eight legs. It also has two claws for pinching.' } },
    { id: 'frog', name: { vi: 'Ếch', en: 'Frog' }, covering: 'skin', moves: ['jump', 'swim'], legs: 4, organs: ['legs'],
      how: { vi: 'Ếch có chân sau dài, có màng. Ếch nhảy xa và bơi giỏi.', en: 'A frog has long back legs with webbed feet. It jumps far and swims well.' } },
    { id: 'worm', name: { vi: 'Giun đất', en: 'Earthworm' }, covering: 'skin', moves: ['crawl'], legs: 0, organs: ['body'],
      how: { vi: 'Giun đất không có chân. Giun bò bằng cả thân.', en: 'An earthworm has no legs. It crawls with its whole body.' } }
  ];
  /* extra clue when a child puts an animal in a tempting wrong box */
  var SPECIAL = {
    'snake:skin': { vi: 'Da rắn trông bóng nhưng khô. Nhìn qua kính lúp sẽ thấy rắn có vảy nhỏ xếp lớp.', en: 'A snake looks shiny but it is dry. Look in the magnifier: it has small scales in rows.' },
    'worm:scales': { vi: 'Giun đất không có vảy. Da giun trơn và ẩm.', en: 'An earthworm has no scales. Its skin is smooth and wet.' },
    'crab:scales': { vi: 'Cua không có vảy. Lưng cua là một tấm mai cứng.', en: 'A crab has no scales. Its back is one hard shell.' },
    'turtle:scales': { vi: 'Lưng rùa là một cái mai to, cứng như cái khiên.', en: 'A turtle’s back is one big hard shell, like a shield.' }
  };

  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function animal(id) { return find(ANIMALS, id); }
  var model = {
    ANIMALS: ANIMALS,
    COVERINGS: COVERINGS,
    MOVES: MOVES,
    animal: animal,
    name: function (id) { var a = animal(id); return a ? a.name : null; },
    /** body covering id: 'fur' | 'feathers' | 'scales' | 'shell' | 'skin' (null if unknown) */
    covering: function (id) { var a = animal(id); return a ? a.covering : null; },
    /** main ways of moving, as a new array, e.g. moves('frog') -> ['jump', 'swim'] */
    moves: function (id) { var a = animal(id); return a ? a.moves.slice() : []; },
    legs: function (id) { var a = animal(id); return a ? a.legs : null; },
    hasLegs: function (id) { var a = animal(id); return !!a && a.legs > 0; },
    organs: function (id) { var a = animal(id); return a ? a.organs.slice() : []; },
    /** { groupId: [animal ids] } with every group as a key. by 'covering': one group each; by 'moves': every way it moves. */
    group: function (ids, by) {
      var list = by === 'moves' ? MOVES : COVERINGS, out = {};
      list.forEach(function (g) { out[g.id] = []; });
      (ids || []).forEach(function (id) {
        var a = animal(id);
        if (!a) return;
        if (by === 'moves') a.moves.forEach(function (m) { out[m].push(id); });
        else out[a.covering].push(id);
      });
      return out;
    },
    /** The child puts animal id into group g (by 'covering' or 'moves'). */
    check: function (id, by, g) {
      var a = animal(id);
      var list = by === 'moves' ? MOVES : COVERINGS, grp = find(list, g);
      if (!a || !grp) return { ok: false, msg: { vi: 'Con chọn một con vật trước nhé.', en: 'Pick an animal first.' } };
      var cov = find(COVERINGS, a.covering);
      if (by === 'moves') {
        if (a.moves.indexOf(g) >= 0) {
          var other = a.moves.filter(function (m) { return m !== g; }).map(function (m) { return find(MOVES, m).name; });
          return { ok: true, msg: { vi: 'Đúng! ' + a.how.vi + (other.length ? ' (' + a.name.vi + ' còn: ' + other.map(function (n) { return n.vi.toLowerCase(); }).join(', ') + '.)' : ''),
            en: 'Right! ' + a.how.en + (other.length ? ' (' + a.name.en + ' can also: ' + other.map(function (n) { return n.en.toLowerCase(); }).join(', ') + '.)' : '') } };
        }
        return { ok: false, msg: { vi: 'Chưa đúng. ' + a.how.vi, en: 'Not this one. ' + a.how.en } };
      }
      if (a.covering === g) return { ok: true, msg: { vi: 'Đúng! ' + a.name.vi + ' có ' + cov.name.vi.toLowerCase() + ': ' + cov.look.vi + '.', en: 'Right! The ' + a.name.en.toLowerCase() + ' has ' + cov.name.en.toLowerCase() + ': ' + cov.look.en + '.' } };
      var sp = SPECIAL[id + ':' + g];
      return { ok: false, msg: sp ? { vi: 'Chưa đúng. ' + sp.vi, en: 'Not this one. ' + sp.en }
        : { vi: 'Chưa đúng. Nhìn kính lúp xem: ' + cov.look.vi + '.', en: 'Not this one. Look in the magnifier: ' + cov.look.en + '.' } };
    }
  };

  /* ------------------------------------------------------------------ drawing kit (SVG strings) */
  function f1(n) { return Math.round(n * 10) / 10; }
  function wrap(inner, x, y, s, flip) {
    return '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + inner + '</g>';
  }
  /* a thick limb with a dark outline: line from (x1,y1) to (x2,y2) */
  function limb(x1, y1, x2, y2, w, fill, line, cls) {
    return '<g class="' + (cls || 'leg') + '"><path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + line + '" stroke-width="' + (w + 5) + '" stroke-linecap="round"/>' +
      '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + fill + '" stroke-width="' + w + '" stroke-linecap="round"/></g>';
  }
  function eye(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><circle cx="' + (x + r * 0.25) + '" cy="' + y + '" r="' + (r * 0.55) + '" fill="' + INK + '"/>';
  }

  /* Anchors: where each named part is, in the animal's own coordinates (ground at y = 0 for standing animals,
   * centre at 0,0 for fish, snake, crab, frog and worm). at() turns them into card coordinates. */
  var ANCHOR = {
    cat: { head: [60, -92], body: [-2, -62], legs: [24, -22], backLegs: [-52, -22], tail: [-86, -122], fur: [-10, -74] },
    dog: { head: [64, -92], body: [-2, -62], legs: [24, -22], backLegs: [-52, -22], tail: [-78, -118] },
    hen: { head: [36, -104], beak: [60, -103], wing: [0, -62], legs: [4, -14], tail: [-58, -118], body: [-14, -40], comb: [36, -126] },
    sparrow: { head: [34, -88], beak: [60, -86], wing: [-2, -62], legs: [4, -14], tail: [-66, -38], body: [10, -40] },
    swallow: { head: [36, -2], wing: [30, -56], tail: [-62, 0], body: [0, 2] },
    fish: { head: [58, -4], body: [2, 6], fin: [6, -44], tail: [-88, 0], scales: [-14, 12], gill: [42, 0] },
    snake: { head: [106, -12], body: [-40, 0], scales: [25, 10], tail: [-118, 8] },
    turtle: { shell: [0, -64], head: [96, -48], legs: [36, -10], tail: [-80, -18] },
    crab: { shell: [0, 0], legs: [80, 14], claw: [60, -64] },
    frog: { head: [0, -46], body: [0, 12], legs: [-60, 22], web: [-74, 80], frontLegs: [-40, -16], skin: [14, 16] },
    worm: { body: [0, 0], head: [88, 0] }
  };
  function at(kind, part, x, y, s, flip) {
    var p = ANCHOR[kind][part];
    return [f1(x + (flip ? -p[0] : p[0]) * s), f1(y + p[1] * s)];
  }

  /* --- mammals (side view, facing right, feet on y = 0) --- */
  function mammalBody(c, o) {
    var s = '';
    s += limb(-38, -46, -40, -6, 13, c.far, c.line) + limb(38, -46, 40, -6, 13, c.far, c.line);   // far legs
    s += '<ellipse cx="-2" cy="-62" rx="60" ry="27" fill="' + c.body + '" stroke="' + c.line + '" stroke-width="3"/>';
    s += limb(-52, -46, -54, -6, 14, c.body, c.line) + limb(24, -46, 26, -6, 14, c.body, c.line);   // near legs
    return s;
  }
  function cat(x, y, sc, o) {
    o = o || {};
    var c = { body: o.color || '#fb923c', far: o.far || '#ea580c', line: '#9a3412', stripe: '#c2410c' };
    var s = '<path class="tail" d="M-58,-72 C-88,-80 -100,-108 -84,-128" fill="none" stroke="' + c.line + '" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M-58,-72 C-88,-80 -100,-108 -84,-128" fill="none" stroke="' + c.body + '" stroke-width="10" stroke-linecap="round"/>';
    s += mammalBody(c, o);
    s += '<g fill="none" stroke="' + c.stripe + '" stroke-width="5" stroke-linecap="round"><path d="M-30,-86 q4,12 0,22"/><path d="M-10,-88 q4,12 0,22"/><path d="M10,-87 q4,12 0,22"/></g>';
    s += '<path d="M38,-110 L42,-138 L60,-116 Z M66,-117 L84,-134 L86,-106 Z" fill="' + c.body + '" stroke="' + c.line + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<circle cx="62" cy="-92" r="28" fill="' + c.body + '" stroke="' + c.line + '" stroke-width="3"/>';
    s += eye(72, -98, 5) + '<path d="M84,-88 l6,2 l-5,5 Z" fill="#be185d"/>' +
      '<path d="M84,-82 L106,-88 M84,-79 L106,-76" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }
  function dog(x, y, sc, o) {
    o = o || {};
    var c = { body: o.color || '#d6a06b', far: '#b07b46', line: '#78350f' };
    var s = '<path class="tail" d="M-60,-74 Q-84,-98 -78,-120" fill="none" stroke="' + c.line + '" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M-60,-74 Q-84,-98 -78,-120" fill="none" stroke="' + c.body + '" stroke-width="9" stroke-linecap="round"/>';
    s += mammalBody(c, o);
    s += '<ellipse cx="62" cy="-92" rx="26" ry="24" fill="' + c.body + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<ellipse cx="88" cy="-82" rx="18" ry="12" fill="' + c.body + '" stroke="' + c.line + '" stroke-width="3"/>' +
      '<circle cx="104" cy="-86" r="5" fill="' + INK + '"/>' +
      '<path d="M48,-110 C34,-106 34,-84 44,-72 C54,-80 56,-98 56,-110 Z" fill="#92400e" stroke="' + c.line + '" stroke-width="2.5" stroke-linejoin="round"/>' + eye(70, -100, 4.5);
    return wrap(s, x, y, sc, o.flip);
  }
  function mouse(x, y, sc, color, flip) {
    var line = '#44403c';
    var s = '<path class="tail" d="M-32,-16 C-58,-6 -70,-32 -94,-20" fill="none" stroke="' + line + '" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="leg" stroke="' + line + '" stroke-width="4" stroke-linecap="round"><path d="M-18,-8 L-20,0"/><path d="M-6,-8 L-6,0"/><path d="M14,-8 L14,0"/><path d="M24,-8 L26,0"/></g>' +
      '<ellipse cx="0" cy="-20" rx="34" ry="17" fill="' + color + '" stroke="' + line + '" stroke-width="2.5"/>' +
      '<path d="M26,-36 C40,-36 52,-28 58,-22 C50,-16 38,-12 26,-14 Z" fill="' + color + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="28" cy="-40" r="9" fill="' + color + '" stroke="' + line + '" stroke-width="2.5"/><circle cx="58" cy="-22" r="3" fill="' + INK + '"/>' + eye(40, -28, 3);
    return wrap(s, x, y, sc, flip);
  }

  /* --- birds --- */
  function hen(x, y, sc, o) {
    o = o || {};
    var line = '#b45309';
    var s = '<path class="tail" d="M-40,-80 C-70,-96 -76,-128 -58,-140 C-52,-114 -40,-100 -28,-92 Z M-44,-74 C-78,-82 -88,-110 -76,-124 C-66,-100 -54,-90 -36,-84 Z" fill="#7c2d12" stroke="#431407" stroke-width="2" stroke-linejoin="round"/>';
    s += '<g class="leg" stroke="#d97706" stroke-width="6" stroke-linecap="round" fill="none"><path d="M-8,-30 L-10,-2 M-10,-2 L2,-2 M-10,-2 L-18,-2"/></g>' +
      '<g class="leg" stroke="#d97706" stroke-width="6" stroke-linecap="round" fill="none"><path d="M14,-30 L16,-2 M16,-2 L28,-2 M16,-2 L8,-2"/></g>';
    s += '<ellipse cx="-2" cy="-62" rx="46" ry="34" fill="#fff7ed" stroke="' + line + '" stroke-width="3"/>';
    s += '<path d="M22,-82 C26,-96 24,-110 30,-118 L46,-112 C44,-100 44,-90 38,-74 Z" fill="#fff7ed"/>';
    s += '<circle cx="36" cy="-104" r="18" fill="#fff7ed" stroke="' + line + '" stroke-width="3"/>';
    s += '<g class="comb" fill="#ef4444" stroke="#b91c1c" stroke-width="2"><circle cx="26" cy="-122" r="6"/><circle cx="35" cy="-126" r="7"/><circle cx="44" cy="-122" r="6"/></g>';
    s += '<path class="beak" d="M52,-109 L68,-103 L52,-97 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>' +
      '<ellipse cx="50" cy="-90" rx="4.5" ry="7" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/>' + eye(42, -108, 3.5);
    s += '<path class="wing" d="M-28,-72 C-6,-86 24,-78 22,-58 C10,-44 -20,-46 -32,-56 Z" fill="#fde68a" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-16,-60 L12,-62 M-14,-52 L8,-52" stroke="' + line + '" stroke-width="2" stroke-linecap="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }
  function sparrow(x, y, sc, o) {
    o = o || {};
    var line = '#78350f';
    var s = '<path class="tail" d="M-34,-60 L-84,-52 L-80,-30 L-30,-42 Z" fill="#92400e" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<g class="leg" stroke="#78350f" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-4,-32 L-6,-2 M-6,-2 L4,-2 M-6,-2 L-14,-2"/></g>' +
      '<g class="leg" stroke="#78350f" stroke-width="4" stroke-linecap="round" fill="none"><path d="M10,-32 L12,-2 M12,-2 L22,-2 M12,-2 L4,-2"/></g>';
    s += '<ellipse cx="0" cy="-58" rx="40" ry="28" fill="#d97706" stroke="' + line + '" stroke-width="3"/>' +
      '<ellipse cx="10" cy="-44" rx="26" ry="12" fill="#fde68a"/>';
    s += '<circle cx="34" cy="-88" r="20" fill="#92400e" stroke="' + line + '" stroke-width="3"/>' +
      '<path d="M30,-80 C38,-70 50,-74 52,-82 C44,-84 36,-84 30,-80 Z" fill="#fef3c7"/>' +
      '<path class="beak" d="M52,-93 L66,-87 L52,-81 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>' + eye(42, -92, 3.5);
    s += '<path class="wing" d="M-24,-70 C0,-82 28,-72 22,-52 C8,-42 -20,-44 -32,-52 Z" fill="#78350f" stroke="#451a03" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-14,-60 L14,-60 M-12,-52 L8,-50" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }
  /* swallow in flight (side view, wings up), centre (0,0), heading right */
  function swallow(x, y, sc, o) {
    o = o || {};
    var s = '<path class="wing" d="M-4,-4 C-30,-40 -40,-62 -56,-76 C-20,-66 14,-40 18,-6 Z" fill="#1e3a8a" stroke="#172554" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path class="tail" d="M-30,-2 L-74,-16 L-50,2 L-74,18 Z" fill="#1e3a8a" stroke="#172554" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<ellipse cx="0" cy="2" rx="36" ry="12" fill="#1e3a8a" stroke="#172554" stroke-width="2.5"/><path d="M-20,8 C0,16 26,14 34,6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="36" cy="-2" r="12" fill="#1e3a8a" stroke="#172554" stroke-width="2.5"/><path d="M38,6 C42,10 46,8 47,4" fill="#ef4444"/>' +
      '<path class="beak" d="M46,-5 L56,-1 L46,2 Z" fill="' + INK + '"/>' + eye(40, -4, 2.5);
    s += '<path class="wing" d="M-12,-2 C-6,-42 14,-68 40,-88 C28,-56 22,-28 16,-2 Z" fill="#2563eb" stroke="#172554" stroke-width="2.5" stroke-linejoin="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- fish, centre (0,0), facing right --- */
  function fish(x, y, sc, o) {
    o = o || {};
    var body = o.color || '#fbbf24', finC = o.fin || '#f97316', line = '#b45309';
    var s = '<path class="fin tail" d="M-60,0 L-100,-32 Q-90,0 -100,32 Z" fill="' + finC + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="fin" d="M-24,-28 Q-2,-64 34,-30 Z" fill="' + finC + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="fin" d="M-34,28 Q-24,48 -8,30 Z M6,32 Q16,50 28,30 Z" fill="' + finC + '" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<path d="M-66,0 C-40,-46 50,-46 80,0 C50,46 -40,46 -66,0 Z" fill="' + body + '" stroke="' + line + '" stroke-width="3"/>';
    if (!o.plain) {
      var rows = [-18, -6, 6, 18], i, k;
      for (i = 0; i < rows.length; i++) for (k = 0; k < 7; k++) {
        var cx = -44 + k * 13 + (i % 2 ? 6.5 : 0), cy = rows[i];
        if (cx > 34) continue;
        var ex = (cx - 7) / 66, ey = (cy + 4) / 36;
        if (ex * ex + ey * ey > 0.72) continue;
        s += '<path class="scale" d="M' + f1(cx - 7) + ',' + cy + ' A7,7 0 0 0 ' + f1(cx + 7) + ',' + cy + '" fill="none" stroke="' + line + '" stroke-width="1.8"/>';
      }
    }
    s += '<path d="M44,-24 Q32,0 44,24" fill="none" stroke="' + line + '" stroke-width="3"/>' +
      '<path class="fin" d="M30,6 Q16,26 6,12 Z" fill="' + finC + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>' + eye(58, -8, 6) +
      '<path d="M76,4 l4,2" stroke="' + line + '" stroke-width="2.5" stroke-linecap="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- snake, centre (0,0), head on the right --- */
  var SNAKE_PATH = 'M-120,10 C-95,-30 -60,-30 -40,0 S0,40 25,10 S70,-30 95,-10';
  function snake(x, y, sc, o) {
    o = o || {};
    var s = '<path d="' + SNAKE_PATH + '" fill="none" stroke="#365314" stroke-width="29" stroke-linecap="round"/>' +
      '<path d="' + SNAKE_PATH + '" fill="none" stroke="#84cc16" stroke-width="23" stroke-linecap="round"/>';
    if (!o.plain) s += '<path class="scale" d="' + SNAKE_PATH + '" fill="none" stroke="#4d7c0f" stroke-width="15" stroke-dasharray="7 7"/>' +
      '<path d="' + SNAKE_PATH + '" fill="none" stroke="#d9f99d" stroke-width="2" stroke-dasharray="4 10"/>';
    s += '<path d="M126,-12 L140,-12 L146,-18 M140,-12 L146,-6" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<ellipse cx="108" cy="-12" rx="20" ry="14" fill="#84cc16" stroke="#365314" stroke-width="3"/>' + eye(114, -17, 3.5);
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- turtle (side view, feet on y = 0). o.hide: head and legs pulled into the shell --- */
  function turtle(x, y, sc, o) {
    o = o || {};
    var skin = '#84cc16', far = '#65a30d', line = '#3f6212', s = '';
    if (!o.hide) {
      s += limb(-28, -26, -30, -4, 15, far, line) + limb(50, -26, 54, -4, 15, far, line);
      s += '<path class="tail" d="M-66,-24 L-88,-16 L-64,-14 Z" fill="' + skin + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>';
      s += '<path d="M54,-30 Q74,-38 86,-46" fill="none" stroke="' + line + '" stroke-width="19" stroke-linecap="round"/><path d="M54,-30 Q74,-38 86,-46" fill="none" stroke="' + skin + '" stroke-width="14" stroke-linecap="round"/>' +
        '<ellipse cx="96" cy="-48" rx="18" ry="13" fill="' + skin + '" stroke="' + line + '" stroke-width="3"/>' + eye(102, -52, 3.5);
      s += limb(-44, -26, -46, -4, 17, skin, line) + limb(34, -26, 38, -4, 17, skin, line);
    }
    var dy = o.hide ? 20 : 0;
    s += '<g transform="translate(0 ' + dy + ')">';
    s += '<path class="shell" d="M-70,-24 C-66,-94 66,-94 70,-24 Z" fill="#a16207" stroke="#713f12" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M-24,-74 L24,-74 L36,-46 L0,-30 L-36,-46 Z M-24,-74 L-46,-70 M24,-74 L46,-70 M-36,-46 L-62,-40 M36,-46 L62,-40 M0,-30 L0,-24" fill="#ca8a04" stroke="#713f12" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-74" y="-30" width="148" height="10" rx="5" fill="#ca8a04" stroke="#713f12" stroke-width="3"/>';
    if (o.hide) s += '<ellipse cx="66" cy="-27" rx="7" ry="4" fill="#422006"/><ellipse cx="-66" cy="-27" rx="7" ry="4" fill="#422006"/>';
    s += '</g>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- crab, top view, centre (0,0): 8 legs (4 a side) and 2 claws --- */
  function crab(x, y, sc, o) {
    o = o || {};
    var line = '#7c2d12', s = '', i, side;
    for (side = -1; side <= 1; side += 2) for (i = 0; i < 4; i++) {
      var y0 = -10 + i * 12, kx = side * 70, ky = -18 + i * 18, tx = side * 86, ty = 4 + i * 20;
      s += '<path class="leg" d="M' + side * 38 + ',' + y0 + ' L' + kx + ',' + ky + ' L' + tx + ',' + ty + '" fill="none" stroke="' + line + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    for (side = -1; side <= 1; side += 2) {
      s += '<g class="claw"><path d="M' + side * 26 + ',-24 L' + side * 48 + ',-46" stroke="' + line + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M' + side * 46 + ',-50 C' + side * 40 + ',-74 ' + side * 66 + ',-84 ' + side * 74 + ',-70 L' + side * 58 + ',-64 L' + side * 72 + ',-56 C' + side * 66 + ',-44 ' + side * 52 + ',-42 ' + side * 46 + ',-50 Z" fill="#c2410c" stroke="' + line + '" stroke-width="3" stroke-linejoin="round"/></g>';
    }
    s += '<path d="M-10,-28 L-12,-40 M10,-28 L12,-40" stroke="' + line + '" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="-42" r="5" fill="' + INK + '"/><circle cx="12" cy="-42" r="5" fill="' + INK + '"/>';
    s += '<ellipse class="shell" cx="0" cy="0" rx="46" ry="32" fill="#c2410c" stroke="' + line + '" stroke-width="4"/>' +
      '<path d="M-28,-10 Q0,-22 28,-10 M-20,8 Q0,0 20,8" fill="none" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- frog, top view, head up, centre (0,0): 4 legs, the 2 back feet webbed --- */
  function frog(x, y, sc, o) {
    o = o || {};
    var g = '#4ade80', line = '#15803d', s = '', side;
    for (side = -1; side <= 1; side += 2) {
      var m = function (v) { return side * v; };
      s += '<g class="leg back">' +
        '<path d="M' + m(22) + ',28 L' + m(60) + ',8 L' + m(52) + ',56" fill="none" stroke="' + line + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + m(22) + ',28 L' + m(60) + ',8 L' + m(52) + ',56" fill="none" stroke="' + g + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path class="web" d="M' + m(52) + ',56 L' + m(88) + ',70 Q' + m(78) + ',76 ' + m(82) + ',88 Q' + m(72) + ',86 ' + m(68) + ',98 Q' + m(60) + ',88 ' + m(52) + ',96 Z" fill="#86efac" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M' + m(52) + ',56 L' + m(88) + ',70 M' + m(52) + ',56 L' + m(82) + ',88 M' + m(52) + ',56 L' + m(68) + ',98 M' + m(52) + ',56 L' + m(52) + ',96" stroke="' + line + '" stroke-width="2.5" stroke-linecap="round"/></g>';
      s += '<g class="leg front">' +
        '<path d="M' + m(20) + ',-18 L' + m(42) + ',-8 L' + m(44) + ',-32" fill="none" stroke="' + line + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + m(20) + ',-18 L' + m(42) + ',-8 L' + m(44) + ',-32" fill="none" stroke="' + g + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + m(44) + ',-32 L' + m(38) + ',-42 M' + m(44) + ',-32 L' + m(46) + ',-44 M' + m(44) + ',-32 L' + m(54) + ',-40" stroke="' + line + '" stroke-width="3.5" stroke-linecap="round"/></g>';
    }
    s += '<ellipse cx="0" cy="8" rx="34" ry="44" fill="' + g + '" stroke="' + line + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="-36" rx="30" ry="22" fill="' + g + '" stroke="' + line + '" stroke-width="3"/>' +
      '<path d="M-28,-30 C-14,-24 14,-24 28,-30" fill="' + g + '" stroke="none"/>' +
      '<g fill="#16a34a"><ellipse cx="-12" cy="6" rx="6" ry="4"/><ellipse cx="12" cy="20" rx="5" ry="4"/><ellipse cx="2" cy="34" rx="6" ry="4"/><ellipse cx="-14" cy="26" rx="4" ry="3"/></g>' +
      '<g class="skin" fill="#fff" opacity="0.85"><ellipse cx="14" cy="-2" rx="5" ry="2.5" transform="rotate(-30 14 -2)"/><ellipse cx="-18" cy="-24" rx="4" ry="2" transform="rotate(-30 -18 -24)"/><ellipse cx="18" cy="38" rx="4" ry="2" transform="rotate(-30 18 38)"/></g>' +
      '<circle cx="-18" cy="-50" r="10" fill="' + g + '" stroke="' + line + '" stroke-width="3"/><circle cx="18" cy="-50" r="10" fill="' + g + '" stroke="' + line + '" stroke-width="3"/>' +
      '<circle cx="-18" cy="-51" r="5" fill="' + INK + '"/><circle cx="18" cy="-51" r="5" fill="' + INK + '"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- earthworm, centre (0,0), head on the right --- */
  var WORM_PATH = 'M-90,6 C-66,-24 -40,-24 -20,0 S26,26 50,0 S80,-10 90,-4';
  function worm(x, y, sc, o) {
    o = o || {};
    var s = '<path d="' + WORM_PATH + '" fill="none" stroke="#be185d" stroke-width="20" stroke-linecap="round"/>' +
      '<path d="' + WORM_PATH + '" fill="none" stroke="#f9a8d4" stroke-width="15" stroke-linecap="round"/>' +
      '<path class="segment" d="' + WORM_PATH + '" fill="none" stroke="#db2777" stroke-width="15" stroke-dasharray="2 9"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- porcupine (side view, feet on y = 0) with quills --- */
  function porcupine(x, y, sc, o) {
    o = o || {};
    var s = '', i, n = o.up ? 13 : 11;
    s += '<g class="leg" stroke="#44403c" stroke-width="8" stroke-linecap="round"><path d="M-40,-12 L-42,-2"/><path d="M-24,-12 L-24,-2"/><path d="M22,-12 L22,-2"/><path d="M36,-12 L38,-2"/></g>';
    for (i = 0; i < n; i++) {
      var a = Math.PI * (0.95 - 0.9 * i / (n - 1)), cx = -6, cy = -36, rx = 50, ry = 28;
      var px = cx + Math.cos(a) * rx * 0.85, py = cy - Math.sin(a) * ry * 0.85, L = o.up ? 46 : 30;
      var qx = px + Math.cos(a + (o.up ? 0 : 0.5)) * L, qy = py - Math.sin(a + (o.up ? 0 : 0.5)) * L;
      s += '<path class="quill" d="M' + f1(px) + ',' + f1(py) + ' L' + f1(qx) + ',' + f1(qy) + '" stroke="#292524" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + f1(px + (qx - px) * 0.7) + ',' + f1(py + (qy - py) * 0.7) + ' L' + f1(qx) + ',' + f1(qy) + '" stroke="#f5f5f4" stroke-width="4" stroke-linecap="round"/>';
    }
    s += '<ellipse cx="-6" cy="-34" rx="52" ry="26" fill="#78716c" stroke="#44403c" stroke-width="3"/>' +
      '<ellipse cx="52" cy="-24" rx="22" ry="14" fill="#a8a29e" stroke="#44403c" stroke-width="3"/><circle cx="74" cy="-22" r="4" fill="' + INK + '"/>' + eye(58, -28, 3.5) +
      '<circle cx="44" cy="-36" r="5" fill="#a8a29e" stroke="#44403c" stroke-width="2"/>';
    return wrap(s, x, y, sc, o.flip);
  }

  /* --- close-up of a body covering inside a magnifier: circle centre (cx, cy), radius r --- */
  function inCircle(px, py, cx, cy, r) { var dx = px - cx, dy = py - cy; return dx * dx + dy * dy <= r * r; }
  function closeUp(kind, cx, cy, r, handle) {
    var bg = { fur: '#fdba74', feathers: '#fef3c7', scales: '#fbbf24', shell: '#a16207', skin: '#4ade80' }[kind] || '#fff';
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + bg + '"/>', i, j;
    if (kind === 'fur') {
      for (i = -4; i <= 4; i++) for (j = -4; j <= 4; j++) {
        var fx = cx + i * r / 4.4 + (j % 2 ? r / 9 : 0), fy = cy + j * r / 4.4;
        if (!inCircle(fx, fy, cx, cy, r - 12)) continue;
        s += '<path d="M' + f1(fx) + ',' + f1(fy - 8) + ' q5,8 0,16" fill="none" stroke="' + ((i + j) % 2 ? '#c2410c' : '#9a3412') + '" stroke-width="2.5" stroke-linecap="round"/>';
      }
    } else if (kind === 'feathers') {
      var L = r * 0.8;
      s += '<path class="feather" d="M' + f1(cx - L * 0.7) + ',' + f1(cy + L * 0.7) + ' C' + f1(cx - L * 0.2) + ',' + f1(cy - L * 0.2) + ' ' + f1(cx + L * 0.2) + ',' + f1(cy - L * 0.7) + ' ' + f1(cx + L * 0.6) + ',' + f1(cy - L * 0.75) +
        ' C' + f1(cx + L * 0.5) + ',' + f1(cy - L * 0.1) + ' ' + f1(cx + L * 0.1) + ',' + f1(cy + L * 0.3) + ' ' + f1(cx - L * 0.45) + ',' + f1(cy + L * 0.45) +
        ' C' + f1(cx - L * 0.5) + ',' + f1(cy) + ' ' + f1(cx) + ',' + f1(cy - L * 0.6) + ' ' + f1(cx + L * 0.6) + ',' + f1(cy - L * 0.75) + '" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>';
      s += '<path d="M' + f1(cx - L * 0.75) + ',' + f1(cy + L * 0.78) + ' C' + f1(cx - L * 0.2) + ',' + f1(cy + L * 0.1) + ' ' + f1(cx + L * 0.2) + ',' + f1(cy - L * 0.4) + ' ' + f1(cx + L * 0.6) + ',' + f1(cy - L * 0.75) + '" fill="none" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round"/>';
      for (i = 1; i <= 5; i++) {
        var t = i / 6.5, bx = cx - L * 0.55 + t * L * 1.05, by = cy + L * 0.55 - t * L * 1.2;
        s += '<path d="M' + f1(bx) + ',' + f1(by) + ' l' + f1(L * 0.2) + ',' + f1(L * 0.08) + ' M' + f1(bx) + ',' + f1(by) + ' l' + f1(-L * 0.08) + ',' + f1(-L * 0.2) + '" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>';
      }
    } else if (kind === 'scales') {
      var st = r / 3.2;
      for (j = -4; j <= 4; j++) for (i = -5; i <= 5; i++) {
        var sx = cx + i * st + (j % 2 ? st / 2 : 0), sy = cy + j * st * 0.62;
        if (!inCircle(sx, sy, cx, cy, r - st * 0.6)) continue;
        s += '<path class="scale" d="M' + f1(sx - st / 2) + ',' + f1(sy) + ' A' + f1(st / 2) + ',' + f1(st / 2) + ' 0 0 0 ' + f1(sx + st / 2) + ',' + f1(sy) + ' Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
      }
    } else if (kind === 'shell') {
      var hs = r / 2.6;
      for (j = -3; j <= 3; j++) for (i = -3; i <= 3; i++) {
        var hx = cx + i * hs * 1.5, hy = cy + j * hs * 1.7 + (i % 2 ? hs * 0.85 : 0);
        if (!inCircle(hx, hy, cx, cy, r - hs * 0.4)) continue;
        var pts = [];
        for (var k = 0; k < 6; k++) { var ang = Math.PI / 3 * k; pts.push(f1(hx + Math.cos(ang) * hs * 0.92) + ',' + f1(hy + Math.sin(ang) * hs * 0.92)); }
        s += '<path class="plate" d="M' + pts.join(' L') + ' Z" fill="#ca8a04" stroke="#713f12" stroke-width="3" stroke-linejoin="round"/>';
      }
    } else if (kind === 'skin') {
      s += '<g fill="#16a34a"><ellipse cx="' + f1(cx - r * 0.4) + '" cy="' + f1(cy - r * 0.2) + '" rx="' + f1(r * 0.14) + '" ry="' + f1(r * 0.09) + '"/><ellipse cx="' + f1(cx + r * 0.3) + '" cy="' + f1(cy + r * 0.35) + '" rx="' + f1(r * 0.12) + '" ry="' + f1(r * 0.08) + '"/></g>';
      [[-0.1, -0.45], [0.45, -0.15], [-0.45, 0.4], [0.05, 0.15]].forEach(function (d) {
        var dx = cx + d[0] * r, dy = cy + d[1] * r, dr = r * 0.09;
        s += '<path class="drop" d="M' + f1(dx) + ',' + f1(dy - dr * 1.8) + ' C' + f1(dx + dr) + ',' + f1(dy - dr * 0.4) + ' ' + f1(dx + dr) + ',' + f1(dy + dr) + ' ' + f1(dx) + ',' + f1(dy + dr) +
          ' C' + f1(dx - dr) + ',' + f1(dy + dr) + ' ' + f1(dx - dr) + ',' + f1(dy - dr * 0.4) + ' ' + f1(dx) + ',' + f1(dy - dr * 1.8) + ' Z" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>';
      });
      s += '<path d="M' + f1(cx - r * 0.55) + ',' + f1(cy - r * 0.5) + ' q' + f1(r * 0.2) + ',' + f1(-r * 0.2) + ' ' + f1(r * 0.45) + ',' + f1(-r * 0.2) + '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#334155" stroke-width="7"/>';
    if (handle) {
      var hx0 = cx + r * 0.72, hy0 = cy + r * 0.72;
      s += '<path d="M' + f1(hx0) + ',' + f1(hy0) + ' L' + f1(hx0 + handle * 0.7) + ',' + f1(hy0 + handle * 0.7) + '" stroke="#334155" stroke-width="12" stroke-linecap="round"/>';
    }
    return s;
  }

  /* icon of an animal fitted in a 160 × 120 box */
  var FIT = {
    cat: [76, 110, 0.7], dog: [74, 110, 0.7], hen: [82, 114, 0.76], sparrow: [86, 108, 0.86], fish: [90, 62, 0.8],
    snake: [74, 60, 0.54], turtle: [72, 96, 0.72], crab: [80, 54, 0.62], frog: [80, 50, 0.6], worm: [80, 62, 0.78]
  };
  var DRAW = { cat: cat, dog: dog, hen: hen, sparrow: sparrow, fish: fish, snake: snake, turtle: turtle, crab: crab, frog: frog, worm: worm };
  /** animal id drawn in a 160 × 120 box placed with its centre at (cx, cy), k times the icon size */
  function icon(id, cx, cy, k) {
    var f = FIT[id], kk = k || 1;
    if (!f) return '';
    return DRAW[id]((cx == null ? 80 : cx) + (f[0] - 80) * kk, (cy == null ? 60 : cy) + (f[1] - 60) * kk, f[2] * kk);
  }

  model.draw = { cat: cat, dog: dog, mouse: mouse, hen: hen, sparrow: sparrow, swallow: swallow, fish: fish, snake: snake, turtle: turtle, crab: crab,
    frog: frog, worm: worm, porcupine: porcupine, closeUp: closeUp, icon: icon, at: at, ANCHOR: ANCHOR, FIT: FIT };

  /* ------------------------------------------------------------------ the widget */
  function animalSort(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-animal-parts', '.ap-lab .wk-btn{min-height:48px;font-size:1rem}' +
      '.ap-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:.45rem;margin-top:.5rem}' +
      '.ap-animal{border:3px solid #cbd5e1;border-radius:14px;background:#fff;padding:.2rem .2rem .3rem;cursor:pointer;font-weight:800;font-size:.95rem;display:flex;flex-direction:column;align-items:center;min-height:48px}' +
      '.ap-animal svg{width:100%;max-width:96px;height:auto;display:block}' +
      '.ap-animal[aria-pressed="true"]{border-color:#f59e0b;background:#fef3c7;box-shadow:0 0 0 3px #fde68a}' +
      '.ap-animal[data-placed="1"]{border-color:#16a34a;background:#dcfce7}' +
      '.ap-groups{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:.45rem;margin-top:.5rem}' +
      '.ap-group{border:3px dashed #94a3b8;border-radius:14px;background:#f8fafc;padding:.35rem .4rem;cursor:pointer;text-align:left;font-weight:800;font-size:1rem;min-height:72px}' +
      '.ap-group[data-flash="ok"]{border-color:#16a34a;border-style:solid}.ap-group[data-flash="no"]{border-color:#dc2626;border-style:solid}' +
      '.ap-slot{display:flex;flex-wrap:wrap;gap:.15rem;margin-top:.2rem}.ap-slot svg{width:44px;height:33px}' +
      '.ap-info{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.5rem}.ap-big{max-width:520px;margin:0 auto;display:block}');

    var st = { by: 'covering', sel: 'cat', seen: {}, placed: { covering: {}, moves: {} } };
    var wrapEl = h('div.ap-lab');
    host.appendChild(wrapEl);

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
    function miniSvg(id, w, hgt) {
      var sv = S.create(160, 120, { alt: model.name(id) });
      sv.setAttribute('width', w); sv.setAttribute('height', hgt);
      var g = el('g'); g.innerHTML = icon(id); sv.appendChild(g);
      return sv;
    }

    /* big picture: the animal on the left, the magnifier on the right (no words inside the picture) */
    var big = S.create(400, 230, { class: 'ap-big', alt: { vi: 'Con vật con vừa chọn và kính lúp phóng to lớp bao phủ cơ thể.', en: 'The chosen animal, and a magnifier showing its body covering up close' } });
    big.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 230, rx: 16, fill: '#f0f9ff' }));
    var bigG = el('g');
    big.appendChild(bigG);
    var info = h('div.ap-info', { 'data-role': 'info' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var count = h('div.wk-value', { 'data-role': 'count' });

    wrapEl.appendChild(big);
    wrapEl.appendChild(info);
    wrapEl.appendChild(bi({ vi: 'Bấm vào một con vật:', en: 'Tap an animal:' }, 'div', 'wk-label'));
    var grid = h('div.ap-grid', { role: 'group', 'data-role': 'animals' });
    var aBtns = {};
    ANIMALS.forEach(function (a) {
      var b = h('button.ap-animal', { type: 'button', 'data-animal': a.id, 'aria-pressed': 'false', onclick: function () { pick(a.id); } }, [miniSvg(a.id, 96, 72), bi(a.name)]);
      aBtns[a.id] = b; grid.appendChild(b);
    });
    wrapEl.appendChild(grid);
    wrapEl.appendChild(h('div.wk-controls', null, [seg({ vi: 'Xếp theo', en: 'Sort by' }, [
      { value: 'covering', label: { vi: 'Lớp bao phủ', en: 'Body covering' } },
      { value: 'moves', label: { vi: 'Cách di chuyển', en: 'Way of moving' } }
    ], function () { return st.by; }, function (v) { st.by = v; drawGroups(); refresh(); say(msg, startMsg()); }, 'by')]));
    var groupsBox = h('div.ap-groups', { role: 'group', 'data-role': 'groups' });
    wrapEl.appendChild(groupsBox);
    wrapEl.appendChild(msg);
    wrapEl.appendChild(h('div.wk-controls', null, [count, h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: function () {
      st.placed[st.by] = {}; drawGroups(); refresh(); say(msg, startMsg());
    } }, bi({ vi: 'Xếp lại từ đầu', en: 'Start sorting again' }))]));

    function startMsg() {
      return st.by === 'moves'
        ? { vi: 'Bấm một con vật, rồi bấm vào nhóm cách di chuyển đúng.', en: 'Tap an animal, then tap the way it moves.' }
        : { vi: 'Bấm một con vật, rồi bấm vào nhóm lớp bao phủ đúng.', en: 'Tap an animal, then tap its body covering.' };
    }
    var gBtns = {};
    function drawGroups() {
      KL.ui.clear(groupsBox); gBtns = {};
      (st.by === 'moves' ? MOVES : COVERINGS).forEach(function (g) {
        var slot = h('div.ap-slot');
        var b = h('button.ap-group', { type: 'button', 'data-group': g.id, onclick: function () { drop(g.id); } }, [bi(g.name), slot]);
        b._slot = slot; gBtns[g.id] = b; groupsBox.appendChild(b);
      });
      fillGroups();
    }
    function fillGroups() {
      var placed = st.placed[st.by];
      Object.keys(gBtns).forEach(function (gid) { KL.ui.clear(gBtns[gid]._slot); });
      ANIMALS.forEach(function (a) { var g = placed[a.id]; if (g && gBtns[g]) gBtns[g]._slot.appendChild(miniSvg(a.id, 44, 33)); });
    }
    function refresh() {
      var placed = st.placed[st.by];
      ANIMALS.forEach(function (a) {
        aBtns[a.id].setAttribute('aria-pressed', st.sel === a.id ? 'true' : 'false');
        aBtns[a.id].setAttribute('data-placed', placed[a.id] ? '1' : '0');
      });
      var n = Object.keys(placed).length;
      say(count, { vi: 'Đã xếp: ' + n + '/' + ANIMALS.length + ' con', en: 'Sorted: ' + n + '/' + ANIMALS.length + ' animals' });
    }
    function drawBig() {
      var a = model.animal(st.sel);
      bigG.innerHTML = icon(a.id, 130, 118, 1.45) + closeUp(a.covering, 318, 100, 62, 34);
      big.setAttribute('aria-label', KL.i18n.plain(a.name) + ' · ' + KL.i18n.plain(find(COVERINGS, a.covering).name));
      KL.ui.clear(info);
      var cov = find(COVERINGS, a.covering), mv = a.moves.map(function (m) { return find(MOVES, m).name; });
      info.appendChild(bi(a.name, 'span', 'wk-value'));
      info.appendChild(bi({ vi: 'Lớp bao phủ: ' + cov.name.vi.toLowerCase(), en: 'Covering: ' + cov.name.en.toLowerCase() }, 'span', 'wk-value'));
      info.appendChild(bi({ vi: 'Di chuyển: ' + mv.map(function (n) { return n.vi.toLowerCase(); }).join(', '), en: 'Moves: ' + mv.map(function (n) { return n.en.toLowerCase(); }).join(', ') }, 'span', 'wk-value'));
      info.appendChild(bi({ vi: 'Số chân: ' + a.legs, en: 'Legs: ' + a.legs }, 'span', 'wk-value'));
      info.appendChild(bi(a.how, 'span', 'wk-value'));
    }
    function pick(id) {
      st.sel = id; st.seen[id] = true;
      drawBig(); refresh();
      say(msg, st.placed[st.by][id] ? { vi: 'Con này đã ở đúng nhóm rồi. Con chọn con khác.', en: 'This one is already in the right group. Pick another.' }
        : { vi: 'Con chọn ' + model.name(id).vi.toLowerCase() + '. Giờ bấm vào nhóm đúng của nó.', en: 'You picked the ' + model.name(id).en.toLowerCase() + '. Now tap its group.' });
      if (Object.keys(st.seen).length >= 4) ctx.done('look');
      if (id === 'snake') ctx.done('snake');
    }
    function drop(gid) {
      if (!st.sel) { say(msg, { vi: 'Con bấm chọn một con vật trước.', en: 'Tap an animal first.' }); return; }
      if (st.placed[st.by][st.sel]) { say(msg, { vi: 'Con này đã xếp xong. Con chọn con khác.', en: 'This one is done. Pick another.' }); return; }
      var r = model.check(st.sel, st.by, gid);
      say(msg, r.msg);
      Object.keys(gBtns).forEach(function (k) { gBtns[k].removeAttribute('data-flash'); });
      gBtns[gid].setAttribute('data-flash', r.ok ? 'ok' : 'no');
      msg.setAttribute('data-ok', r.ok ? '1' : '0');
      if (r.ok) {
        st.placed[st.by][st.sel] = gid;
        fillGroups(); refresh();
        if (Object.keys(st.placed[st.by]).length === ANIMALS.length) {
          ctx.done(st.by === 'moves' ? 'sort-move' : 'sort-cover');
          msg.appendChild(bi(st.by === 'moves'
            ? { vi: ' Con đã xếp đủ 10 con theo cách di chuyển!', en: ' All 10 animals are sorted by how they move!' }
            : { vi: ' Con đã xếp đủ 10 con theo lớp bao phủ! Giờ thử xếp theo cách di chuyển.', en: ' All 10 animals are sorted by covering! Now try sorting by how they move.' }));
        }
      }
    }

    drawGroups(); drawBig(); refresh();
    say(msg, startMsg());
    return { destroy: function () {} };
  }
  animalSort.model = model;

  KL.registerWidget('s3-animal-parts/animal-sort', animalSort);
})(typeof window !== 'undefined' ? window : globalThis);
