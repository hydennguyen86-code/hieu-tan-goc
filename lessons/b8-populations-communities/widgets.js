/* b8-populations-communities widgets: "b8-populations-communities/ecology-lab"
 * (Science 8, Chapter VIII, Lessons 42-43, SGK KHTN 8 KNTT pp. 174-179).
 * Three parts. In each one the child answers first, then the result is shown and compared with the answer:
 *   classify  - one opening guess (population or community?), then 4 scenarios; only the FIRST choice of each scenario counts.
 *   density   - age pyramids A, B, C without their names: may this population grow, stay stable or shrink?
 *   diversity - the child picks two communities and guesses which has more species; the (illustrative) counts come after.
 * A wrong answer is explained and locks that case: the child goes on with another case or starts the part again.
 * "Start again" shuffles the cases, so pressing the buttons in turn never finishes a part.
 * Pure model & drawing helpers (SVG strings) exported at KL.widgets['b8-populations-communities/ecology-lab'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#0f172a', LINE = '#334155', GREEN = '#15803d', BLUE = '#0369a1', BROWN = '#92400e', ORANGE = '#c2410c', VIOLET = '#7c3aed';

  /* ------------------------------------------------------------------ data */
  var KINDS = { population: { vi: 'quần thể', en: 'population' }, community: { vi: 'quần xã', en: 'community' } };

  /* opening guesses; a wrong one leads to the next case */
  var GUESSES = [
    { kind: 'community', vi: 'Cá suối, cua đá, rêu và ấu trùng chuồn chuồn trong một con suối', en: 'Stream fish, rock crabs, moss and dragonfly larvae in one stream', note: { vi: 'Ở suối này có nhiều loài cùng sống.', en: 'Many species live together in this stream.' } },
    { kind: 'population', vi: 'Các cây dừa cùng loài, trồng lâu năm trong một vườn', en: 'Coconut palms of one species, long grown in one garden', note: { vi: 'Các cây này cùng loài, cùng nơi và sinh sản được với nhau.', en: 'These palms are one species, in one place, able to breed together.' } }
  ];

  var SCENARIOS = [
    { id: 'lotus', kind: 'population', vi: 'Các cây sen hồng cùng loài mọc trong một đầm sen', en: 'Pink lotus plants of one species in one marsh', note: { vi: 'Cùng một loài, cùng nơi, sinh sản được với nhau.', en: 'One species in one place, able to breed together.' } },
    { id: 'pond_fish', kind: 'community', vi: 'Ốc, cá nhỏ, bèo và chuồn chuồn ở một cái ao', en: 'Snails, small fish, duckweed and dragonflies at one pond', note: { vi: 'Nhiều loài khác nhau cùng sống ở một nơi.', en: 'Many different species live in one place.' } },
    { id: 'forest', kind: 'community', vi: 'Cây chò chỉ, khỉ, chim chào mào và nấm trong rừng Cúc Phương', en: 'Dipterocarp trees, monkeys, bulbuls and fungi in Cuc Phuong forest', note: { vi: 'Nhiều quần thể khác loài cùng sống trong rừng.', en: 'Many populations of different species live in the forest.' } },
    { id: 'cabbage', kind: 'population', vi: 'Giả sử 1 800 cây ngô cùng giống trồng trên một thửa đất 300 m²', en: 'Suppose 1 800 maize plants of one variety grow on one 300 m² plot', note: { vi: 'Một loài cây, cùng một thửa, cùng một vụ.', en: 'One plant species, on one plot, in one season.' } }
  ];

  var TRENDS = {
    growing: { vi: 'có thể tăng', en: 'may grow' },
    stable: { vi: 'có thể ổn định', en: 'may stay stable' },
    declining: { vi: 'có thể giảm', en: 'may shrink' }
  };
  /* pre / repro / post = number of individuals (illustration); bars are drawn 1.2 px wide per individual */
  var PYRAMIDS = [
    { id: 'growing', name: { vi: 'tháp phát triển', en: 'a growing pyramid' }, pre: 150, repro: 100, post: 50, note: { vi: 'Nhóm trước sinh sản nhiều hơn hẳn nhóm sinh sản', en: 'The pre-reproductive group is much larger than the reproductive group' } },
    { id: 'stable', name: { vi: 'tháp ổn định', en: 'a stable pyramid' }, pre: 112, repro: 108, post: 54, note: { vi: 'Nhóm trước sinh sản gần bằng nhóm sinh sản', en: 'The pre-reproductive group nearly equals the reproductive group' } },
    { id: 'declining', name: { vi: 'tháp suy thoái', en: 'a declining pyramid' }, pre: 68, repro: 120, post: 72, note: { vi: 'Nhóm trước sinh sản ít hơn hẳn nhóm sinh sản', en: 'The pre-reproductive group is much smaller than the reproductive group' } }
  ];
  /* which pyramid stands behind A, B, C in each round: never growing, stable, declining (the order of the answer buttons) */
  var ROUNDS = [['declining', 'growing', 'stable'], ['stable', 'declining', 'growing'], ['growing', 'declining', 'stable'], ['declining', 'stable', 'growing'], ['stable', 'growing', 'declining']];

  /* species = illustrative number of species found on equal areas */
  var BIOMES = [
    { id: 'tropical', rank: 1, species: 260, name: { vi: 'Rừng nhiệt đới', en: 'Tropical forest' } },
    { id: 'temperate', rank: 2, species: 105, name: { vi: 'Rừng ôn đới', en: 'Temperate forest' } },
    { id: 'grassland', rank: 3, species: 54, name: { vi: 'Đồng cỏ', en: 'Grassland' } },
    { id: 'desert', rank: 4, species: 16, name: { vi: 'Sa mạc', en: 'Desert' } }
  ];
  /* order of the buttons and pictures: not the order of diversity */
  var SHOWN = ['grassland', 'tropical', 'desert', 'temperate'];
  var LETTERS = ['A', 'B', 'C'];

  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0] || null; }

  var model = {
    GUESSES: GUESSES, SCENARIOS: SCENARIOS, PYRAMIDS: PYRAMIDS, BIOMES: BIOMES, SHOWN: SHOWN, TRENDS: TRENDS,
    /** individuals per unit of area or volume; null when the area or volume is not positive */
    density: function (count, area) { return area > 0 ? count / area : null; },
    classifyScenario: function (id) { var s = byId(SCENARIOS, id); return s ? s.kind : null; },
    /** the four scenarios as shown in round r: each new round starts one card later */
    scenarioOrder: function (r) { return SCENARIOS.map(function (_, i) { return SCENARIOS[(i + r) % SCENARIOS.length].id; }); },
    /** trend read from the age groups: compare the pre-reproductive with the reproductive group */
    trend: function (pre, repro) { var k = pre / repro; return k > 1.15 ? 'growing' : k < 0.85 ? 'declining' : 'stable'; },
    pyramidOrder: function (r) { return ROUNDS[r % ROUNDS.length].slice(); },
    diversityOrder: function () { return BIOMES.map(function (b) { return b.id; }); },
    moreSpecies: function (a, b) { return byId(BIOMES, a).species > byId(BIOMES, b).species ? a : b; }
  };

  /* ------------------------------------------------------------------ drawing kit: SVG strings, y = 0 at the feet or middle */
  function T(x, y, vi, en, fill, anchor, size) { return KL.svg.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w) { return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, null, stroke, w); }
  function rect(x, y, w, h, fill, stroke, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (stroke ? sw || 2.5 : 0) + '"/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function oval(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function at(x, y, k, inner, cls) { return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }

  var ICON = {
    tree: function (c) { c = c || '#16a34a'; return rect(-5, -30, 10, 30, BROWN, null, 2) + circle(0, -48, 24, c, '#14532d', 2) + circle(-16, -38, 15, c) + circle(16, -38, 15, c); },
    pine: function () { return rect(-4, -14, 8, 14, BROWN, null, 1) + path('M0,-72 L20,-38 L10,-38 L24,-14 L-24,-14 L-10,-38 L-20,-38 Z', '#166534', '#052e16', 2); },
    acacia: function (c) { return rect(-4, -44, 8, 44, BROWN, null, 1) + oval(0, -54, 17, 26, c || '#4d7c0f', '#365314', 2); },
    maize: function () { return path('M0,0 L0,-46 M0,-12 Q-14,-30 -20,-16 M0,-18 Q14,-38 20,-22 M0,-30 Q-10,-46 -16,-36 M0,-34 Q10,-50 16,-40', null, GREEN, 4); },
    grass: function () { return path('M-14,0 Q-12,-14 -18,-22 M-5,0 L-5,-28 M5,0 Q6,-16 12,-26 M14,0 Q14,-10 22,-16', null, '#16a34a', 4); },
    fish: function (c) { c = c || '#0284c7'; return path('M18,0 L32,-10 L32,10 Z', c, LINE, 1.5) + oval(0, 0, 21, 11, c, LINE, 1.5) + circle(-12, -3, 2.4, '#fff'); },
    bird: function () { return oval(0, 0, 16, 10, '#38bdf8', LINE, 1.5) + circle(-14, -8, 7, '#38bdf8', LINE, 1.5) + path('M-20,-8 L-30,-5 L-20,-4 Z', '#f59e0b') + circle(-16, -10, 1.6, INK) + path('M-2,-2 Q8,-16 20,-10 Q12,2 0,4 Z', '#1d4ed8', LINE, 1.2); },
    flying: function () { return path('M-18,-6 Q-8,-16 0,0 Q8,-16 18,-6', null, LINE, 4); },
    bee: function () { return oval(-5, -5, 5, 3, '#e0f2fe', '#64748b', 1) + oval(5, -5, 5, 3, '#e0f2fe', '#64748b', 1) + oval(0, 0, 7, 4.5, '#facc15', INK, 1.5); },
    butterfly: function () { return path('M0,0 Q-16,-18 -14,2 Q-10,10 0,2 Q10,10 14,2 Q16,-18 0,0 Z', '#fde68a', '#a16207', 1.5); },
    snail: function () { return path('M-20,8 Q0,14 24,8 L28,-6', null, '#a16207', 7) + circle(0, -4, 13, '#d97706', '#78350f', 2) + circle(0, -4, 6, '#fbbf24', '#78350f', 2); },
    cactus: function () { return path('M0,0 L0,-44 M0,-20 L-14,-20 L-14,-32 M0,-14 L14,-14 L14,-28', null, GREEN, 9); }
  };
  function put(name, x, y, k, color) { return at(x, y, k || 1, ICON[name](color), 'thing thing-' + name); }

  /* one species (5 fish) beside several species */
  function levelsSvg() {
    return line(200, 16, 200, 176, '#cbd5e1', 2.5) +
      [[50, 52], [110, 40], [158, 66], [70, 104], [132, 110]].map(function (p) { return put('fish', p[0], p[1], 0.9); }).join('') +
      put('fish', 248, 54, 0.9) + put('fish', 334, 46, 0.9, '#f97316') + put('snail', 264, 112, 0.95) + put('grass', 340, 124, 1) +
      T(100, 156, 'Quần thể', 'Population', GREEN) + T(300, 156, 'Quần xã', 'Community', BLUE);
  }
  var LEVELS_H = 194;

  /* bars centred on x = 104, 1.2 px per individual */
  function pyramidSvg(id, vi, en) {
    var p = byId(PYRAMIDS, id), rows = [[p.post, '#1e3a8a', 'Sau sinh sản', 'Post-repro'], [p.repro, '#a16207', 'Sinh sản', 'Reproductive'], [p.pre, '#be185d', 'Trước sinh sản', 'Pre-repro']];
    return rows.map(function (r, i) {
      var w = r[0] * 1.2, y = 18 + i * 58;
      return '<rect class="age" x="' + (104 - w / 2).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="50" rx="5" fill="' + r[1] + '"/>' + T(204, y + 21, r[2], r[3], r[1], 'start', 22);
    }).join('') + T(200, 218, vi, en, INK);
  }
  var PYRAMID_H = 254;
  var PYRAMID_LINE = {
    growing: ['Đáy rộng: có thể tăng', 'Wide base: may grow'],
    stable: ['Đáy vừa: ổn định', 'Even base: stable'],
    declining: ['Đáy hẹp: có thể giảm', 'Narrow base: may shrink']
  };

  var SCENE = {
    grassland: ['#fef9c3', '#4d7c0f', function (x, y) { return [30, 60, 90, 120, 150].map(function (d) { return put('grass', x + d, y + 78, 0.85); }).join('') + put('flying', x + 98, y + 32, 0.8); }],
    tropical: ['#dcfce7', GREEN, function (x, y) { return [30, 60, 92, 124, 152].map(function (d, i) { return put(i % 3 ? 'tree' : 'acacia', x + d, y + (i % 2 ? 80 : 76), i % 2 ? 0.95 : 0.8, i % 3 ? '#16a34a' : '#166534'); }).join(''); }],
    desert: ['#fed7aa', ORANGE, function (x, y) { return path('M' + (x + 3) + ',' + (y + 72) + ' Q' + (x + 50) + ',' + (y + 44) + ' ' + (x + 100) + ',' + (y + 66) + ' Q' + (x + 140) + ',' + (y + 80) + ' ' + (x + 177) + ',' + (y + 60) + ' L' + (x + 177) + ',' + (y + 80) + ' L' + (x + 3) + ',' + (y + 80) + ' Z', '#fdba74') + put('cactus', x + 136, y + 64, 0.8); }],
    temperate: ['#ecfccb', '#3f6212', function (x, y) { return put('tree', x + 38, y + 78, 0.95, '#65a30d') + put('tree', x + 92, y + 78, 0.95, '#ea580c') + put('tree', x + 146, y + 78, 0.95, '#65a30d'); }]
  };
  function cell(id, x, y, on) {
    var s = SCENE[id], n = byId(BIOMES, id).name;
    return rect(x, y, 180, 84, s[0], on ? VIOLET : s[1], 10, on ? 5 : 2.5) + s[2](x, y) + T(x + 90, y + 112, n.vi, n.en, s[1]);
  }
  /* the four places; no numbers and no ranking. chosen = ids with a thick frame */
  function diversitySvg(chosen) {
    return SHOWN.map(function (id, i) { return cell(id, i % 2 ? 208 : 12, i < 2 ? 10 : 160, (chosen || []).indexOf(id) >= 0); }).join('');
  }
  var DIVERSITY_H = 308;
  /* two places side by side; the counts only when shown = true */
  function pairSvg(a, b, shown) {
    return [a, b].map(function (id, i) {
      var x = i ? 208 : 12, n = byId(BIOMES, id).species;
      return cell(id, x, 10) + T(x + 90, 182, (shown ? n : '?') + ' loài', (shown ? n : '?') + ' species', shown ? INK : VIOLET);
    }).join('');
  }
  var PAIR_H = 220;

  model.draw = { T: T, path: path, line: line, rect: rect, circle: circle, oval: oval, at: at, put: put, levelsSvg: levelsSvg, pyramidSvg: pyramidSvg, diversitySvg: diversitySvg, pairSvg: pairSvg,
    PYRAMID_LINE: PYRAMID_LINE, LEVELS_H: LEVELS_H, PYRAMID_H: PYRAMID_H, DIVERSITY_H: DIVERSITY_H, PAIR_H: PAIR_H };

  /* ---------------------------------- DOM widget ---------------------------------- */
  function ecologyLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var reported = {};
    function markDone(id) { if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); } }

    KL.ui.addStyle('b8-pop-comm', '.pc8-lab .wk-seg button{min-height:46px}.pc8-pane[hidden]{display:none}.pc8-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.pc8-row .wk-btn{min-height:48px;font-size:1rem}.pc8-lab button:disabled{opacity:.5;cursor:default}' +
      '.pc8-lab .kl-svg{max-width:440px;display:block;margin:.4rem auto 0}.pc8-lab .wk-group{margin-top:.6rem}.pc8-pred{background:#f0fdf4;border:2px solid #86efac;border-radius:12px;padding:.75rem;margin:.6rem 0}');
    var wrap = h('div.pc8-lab');
    host.appendChild(wrap);

    function say(node, vi, en) { KL.ui.clear(node).appendChild(bi({ vi: vi, en: en })); }
    function btn(role, label, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function msgBox(role) { return h('div.wk-msg', { 'aria-live': 'polite', 'data-role': role }); }
    /** A labelled group of choice buttons, built once. paint(isOn) sets aria-pressed; lock(true) disables them. */
    function seg(label, role, options, fn) {
      var btns = options.map(function (o) {
        return h('button', { type: 'button', 'aria-pressed': 'false', 'data-value': o.value, onclick: function () { fn(o.value); } }, bi(o.label));
      });
      var lab = h('span.wk-label', null, bi(label));
      return {
        node: h('div.wk-group', null, [lab, h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label.vi + ' / ' + label.en }, btns)]),
        paint: function (isOn) { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', isOn(options[i].value) ? 'true' : 'false'); }); },
        lock: function (off) { btns.forEach(function (b, i) { b.disabled = typeof off === 'function' ? !!off(options[i].value) : !!off; }); },
        relabel: function (i, t) { KL.ui.clear(btns[i]).appendChild(bi(t)); }
      };
    }
    function picture(alt) { var s = S.create(400, 200, { alt: alt }); s.setAttribute('data-role', 'picture'); s.setAttribute('aria-label', alt.vi + ' / ' + alt.en); return s; }
    function paint(svg, inner, height) {
      svg.setAttribute('viewBox', '0 0 400 ' + height);
      svg.innerHTML = '<rect x="0" y="0" width="400" height="' + height + '" rx="16" fill="#f8fafc"/>' + inner;
    }
    var AGAIN = { vi: 'Làm lại từ đầu', en: 'Start again' };

    var view = 'classify';
    var viewSeg = seg({ vi: 'Chọn phần', en: 'Choose a part' }, 'view', [
      { value: 'classify', label: { vi: '1. Quần thể hay quần xã?', en: '1. Population or community?' } },
      { value: 'density', label: { vi: '2. Tháp tuổi quần thể', en: '2. Age pyramids' } },
      { value: 'diversity', label: { vi: '3. Độ đa dạng quần xã', en: '3. Community diversity' } }
    ], function (v) { view = v; show(); });
    wrap.appendChild(viewSeg.node);

    /* ---------- Part 1: opening guess, then 4 scenarios ---------- */
    var c = { guess: 0, guessed: null, right: false, round: 0, idx: 0, first: {} };
    var cPane = h('div.pc8-pane');
    var guessText = h('p.wk-label', { 'data-role': 'guess-text' });
    var guessMsg = msgBox('predict-msg');
    var bPop = btn('pred-pop', { vi: 'Là một quần thể', en: 'It is a population' }, function () { guess('population'); });
    var bCom = btn('pred-comm', { vi: 'Là một quần xã', en: 'It is a community' }, function () { guess('community'); });
    var bGuessNext = btn('pred-next', { vi: 'Thử câu khác', en: 'Try another one' }, function () { c.guess++; c.guessed = null; drawGuess(); });
    cPane.appendChild(h('div.pc8-pred', { 'data-role': 'predict-box' }, [guessText, h('div.pc8-row', null, [bPop, bCom, bGuessNext]), guessMsg]));
    var cSvg = picture({ vi: 'Bên trái là năm con cá cùng loài. Bên phải là hai loài cá, một con ốc và cỏ nước.', en: 'Left: five fish of one species. Right: two kinds of fish, a snail and water grass.' });
    paint(cSvg, levelsSvg(), LEVELS_H);
    var cardBox = h('div.wk-msg', { 'data-role': 'card-text' });
    var bPickPop = btn('pick-population', { vi: 'Quần thể', en: 'Population' }, function () { sort('population'); });
    var bPickCom = btn('pick-community', { vi: 'Quần xã', en: 'Community' }, function () { sort('community'); });
    var bNextCard = btn('next-card', { vi: 'Tình huống tiếp', en: 'Next scenario' }, function () { c.idx = (c.idx + 1) % SCENARIOS.length; drawCard(); });
    var bAgain = btn('sort-again', AGAIN, function () { c.round++; c.idx = 0; c.first = {}; drawCard(); });
    var cMsg = msgBox('classify-msg');
    cPane.appendChild(cSvg); cPane.appendChild(cardBox); cPane.appendChild(h('div.pc8-row', null, [bPickPop, bPickCom, bNextCard, bAgain])); cPane.appendChild(cMsg);

    function drawGuess() {
      var g = GUESSES[c.guess % GUESSES.length], open = !c.guessed;
      KL.ui.clear(guessText).appendChild(bi({ vi: 'Dự đoán trước: "' + g.vi + '" là quần thể hay quần xã?', en: 'Predict first: is "' + g.en + '" a population or a community?' }));
      bPop.setAttribute('aria-pressed', c.guessed === 'population' ? 'true' : 'false'); bCom.setAttribute('aria-pressed', c.guessed === 'community' ? 'true' : 'false');
      bPop.disabled = bCom.disabled = !open;
      bGuessNext.disabled = open || c.right;
      if (open) say(guessMsg, 'Con chọn một trong hai câu trả lời.', 'Choose one of the two answers.');
      drawCard();
    }
    function guess(kind) {
      var g = GUESSES[c.guess % GUESSES.length];
      if (c.guessed) return;
      c.guessed = kind;
      c.right = kind === g.kind;
      drawGuess();
      if (c.right) { say(guessMsg, 'Khớp dự đoán. ' + g.note.vi + ' Đó là một ' + KINDS[g.kind].vi + '. Giờ con làm 4 tình huống bên dưới.', 'Your prediction fits. ' + g.note.en + ' It is a ' + KINDS[g.kind].en + '. Now try the 4 scenarios below.'); markDone('predict'); }
      else say(guessMsg, 'Khác dự đoán. Con chọn ' + KINDS[kind].vi + ', nhưng đây là ' + KINDS[g.kind].vi + '. ' + g.note.vi + ' Con bấm "Thử câu khác".', 'Not as predicted. You chose ' + KINDS[kind].en + ', but this is a ' + KINDS[g.kind].en + '. ' + g.note.en + ' Press "Try another one".');
    }
    function rightCount() { return Object.keys(c.first).filter(function (k) { return c.first[k]; }).length; }
    function drawCard() {
      var id = model.scenarioOrder(c.round)[c.idx], s = byId(SCENARIOS, id), ready = c.right, used = id in c.first, n = c.idx + 1, all = Object.keys(c.first).length === SCENARIOS.length;
      say(cardBox, 'Tình huống ' + n + '/4: ' + s.vi, 'Scenario ' + n + '/4: ' + s.en);
      bPickPop.disabled = bPickCom.disabled = !ready || used;
      if (!ready) say(cMsg, 'Con trả lời đúng một câu dự đoán ở khung trên trước nhé.', 'Get one prediction right in the box above first.');
      else if (all && rightCount() < 3) say(cMsg, 'Con đúng ngay ' + rightCount() + '/4 tình huống, cần ít nhất 3. Con bấm "Làm lại từ đầu".', 'You got ' + rightCount() + '/4 right at the first try; you need at least 3. Press "Start again".');
      else if (used) say(cMsg, 'Con đã trả lời tình huống này. Con bấm "Tình huống tiếp".', 'You have answered this one. Press "Next scenario".');
      else say(cMsg, 'Con chọn quần thể hay quần xã. Chỉ tính lần chọn đầu tiên của mỗi tình huống.', 'Choose population or community. Only your first choice counts.');
    }
    function sort(kind) {
      var id = model.scenarioOrder(c.round)[c.idx], s = byId(SCENARIOS, id), ok = kind === s.kind;
      if (!c.right || id in c.first) return;
      c.first[id] = ok;
      drawCard();
      var need = Object.keys(c.first).length === SCENARIOS.length && rightCount() < 3;
      say(cMsg, (ok ? 'Đúng ngay lần đầu. ' : 'Chưa đúng. ') + s.note.vi + ' Đó là ' + KINDS[s.kind].vi + '. Đúng ngay: ' + rightCount() + '/4.' + (need ? ' Cần ít nhất 3, con bấm "Làm lại từ đầu".' : ''),
        (ok ? 'Right at the first try. ' : 'Not quite. ') + s.note.en + ' It is a ' + KINDS[s.kind].en + '. Right at first try: ' + rightCount() + '/4.' + (need ? ' You need at least 3: press "Start again".' : ''));
      if (rightCount() >= 3) markDone('classify');
    }

    /* ---------- Part 2: age pyramids without names ---------- */
    var p = { round: 0, sel: null, seen: {} };
    var pPane = h('div.pc8-pane');
    var pSeg = seg({ vi: 'Chọn một tháp tuổi', en: 'Choose an age pyramid' }, 'pyramid', LETTERS.map(function (l) { return { value: l, label: { vi: 'Tháp ' + l, en: 'Pyramid ' + l } }; }), function (l) { p.sel = l; drawPyramid(); });
    var pSvg = picture({ vi: 'Tháp tuổi có ba thanh: sau sinh sản ở trên, sinh sản ở giữa, trước sinh sản ở dưới.', en: 'An age pyramid with three bars: post-reproductive on top, reproductive in the middle, pre-reproductive at the bottom.' });
    var aSeg = seg({ vi: 'Theo con, số cá thể của quần thể này sẽ ra sao?', en: 'What do you think will happen to this population?' }, 'trend', ['growing', 'stable', 'declining'].map(function (k) { return { value: k, label: { vi: 'Có' + TRENDS[k].vi.slice(2), en: 'May' + TRENDS[k].en.slice(3) } }; }), function (k) { answerTrend(k); });
    var pMsg = msgBox('pyr-msg');
    [pSeg.node, pSvg, aSeg.node, h('div.pc8-row', null, [btn('pyr-again', AGAIN, function () { p.round++; p.sel = null; p.seen = {}; drawPyramid(); })]), pMsg].forEach(function (n) { pPane.appendChild(n); });
    function pyrId(l) { return model.pyramidOrder(p.round)[LETTERS.indexOf(l)]; }
    function pyrRight() { return LETTERS.filter(function (l) { return p.seen[l] && p.seen[l] === pyrId(l); }).length; }
    function drawPyramid() {
      var a = p.sel && p.seen[p.sel];
      pSeg.paint(function (l) { return l === p.sel; });
      aSeg.paint(function (k) { return !!a && k === a; });
      aSeg.lock(!p.sel || !!a);
      if (!p.sel) {
        paint(pSvg, T(200, 96, 'Chọn tháp A, B hoặc C', 'Choose pyramid A, B or C', '#64748b'), 200);
        say(pMsg, 'Con xem tháp, trả lời trước rồi mới thấy tên tháp. Đúng cả 3 tháp trong một lượt là xong.', 'Look at the pyramid and answer first; its name comes after. Get all 3 right in one round.');
        return;
      }
      var id = pyrId(p.sel), l = PYRAMID_LINE[id];
      if (!a) { paint(pSvg, pyramidSvg(id, 'Tăng, ổn định hay giảm?', 'Grow, stay stable or shrink?'), PYRAMID_H); say(pMsg, 'Con so thanh dưới cùng với thanh ở giữa rồi chọn câu trả lời.', 'Compare the bottom bar with the middle bar, then choose an answer.'); return; }
      paint(pSvg, pyramidSvg(id, l[0], l[1]), PYRAMID_H);
      var py = byId(PYRAMIDS, id), ok = a === id, all = Object.keys(p.seen).length === 3, n = pyrRight();
      var endVi = n === 3 ? ' Con đúng cả 3 tháp.' : all ? ' Lượt này đúng ' + n + '/3. Con bấm "Làm lại từ đầu".' : ' Con xem tháp khác.';
      var endEn = n === 3 ? ' You got all 3 right.' : all ? ' This round: ' + n + '/3 right. Press "Start again".' : ' Look at another pyramid.';
      say(pMsg, (ok ? 'Khớp dự đoán. ' : 'Khác dự đoán: con chọn "' + TRENDS[a].vi + '". ') + py.note.vi + ' nên số cá thể ' + TRENDS[id].vi + '. Đây là ' + py.name.vi + '.' + endVi,
        (ok ? 'Your prediction fits. ' : 'Not as predicted: you chose "' + TRENDS[a].en + '". ') + py.note.en + ', so the population ' + TRENDS[id].en + '. This is ' + py.name.en + '.' + endEn);
    }
    function answerTrend(k) {
      if (!p.sel || p.seen[p.sel]) return;
      p.seen[p.sel] = k;
      drawPyramid();
      if (pyrRight() === 3) markDone('pyramids');
    }

    /* ---------- Part 3: which community has more species? ---------- */
    var d = { pair: [], seen: {} };
    var dPane = h('div.pc8-pane');
    var dSeg = seg({ vi: 'Chọn hai quần xã để so sánh', en: 'Choose two communities to compare' }, 'biome', SHOWN.map(function (id) { return { value: id, label: byId(BIOMES, id).name }; }), function (id) { choose(id); });
    var dSvg = picture({ vi: 'Bốn quần xã: đồng cỏ, rừng nhiệt đới, sa mạc và rừng ôn đới.', en: 'Four communities: grassland, tropical forest, desert and temperate forest.' });
    var mSeg = seg({ vi: 'Theo con, nơi nào có nhiều loài hơn?', en: 'Which do you think has more species?' }, 'more', [{ value: '0', label: { vi: 'Nơi thứ nhất', en: 'First place' } }, { value: '1', label: { vi: 'Nơi thứ hai', en: 'Second place' } }], function (i) { answerMore(+i); });
    var dMsg = msgBox('div-msg');
    [dSeg.node, dSvg, mSeg.node, h('div.pc8-row', null, [btn('div-again', AGAIN, function () { d.pair = []; d.seen = {}; drawPair(); })]), dMsg].forEach(function (n) { dPane.appendChild(n); });
    function key() { return d.pair.slice().sort().join('+'); }
    function divRight() { return Object.keys(d.seen).filter(function (k) { return d.seen[k].ok; }).length; }
    /* two wrong pairs end the round, so always pressing the first (or second) place does not finish it */
    function stuck() { return divRight() < 3 && Object.keys(d.seen).length - divRight() >= 2; }
    function choose(id) {
      if (stuck()) return;
      if (d.pair.length === 2) d.pair = [];   // a full pair is replaced by a new one
      var i = d.pair.indexOf(id);
      if (i >= 0) d.pair.splice(i, 1); else d.pair.push(id);
      drawPair();
    }
    function drawPair() {
      var full = d.pair.length === 2, a = full && d.seen[key()];
      dSeg.paint(function (id) { return d.pair.indexOf(id) >= 0; });
      dSeg.lock(stuck());
      [0, 1].forEach(function (i) { mSeg.relabel(i, full ? byId(BIOMES, d.pair[i]).name : i ? { vi: 'Nơi thứ hai', en: 'Second place' } : { vi: 'Nơi thứ nhất', en: 'First place' }); });
      mSeg.paint(function (i) { return !!a && a.pick === d.pair[+i]; });
      mSeg.lock(!full || !!a);
      if (!full) {
        paint(dSvg, diversitySvg(d.pair), DIVERSITY_H);
        say(dMsg, d.pair.length ? 'Con chọn thêm một quần xã nữa.' : 'Con chọn hai quần xã, đoán trước rồi mới thấy số loài. Đúng 3 cặp mà sai không quá 1 cặp là xong.', d.pair.length ? 'Choose one more community.' : 'Choose two communities and guess first; the counts come after. Get 3 pairs right with at most 1 wrong.');
        return;
      }
      paint(dSvg, pairSvg(d.pair[0], d.pair[1], !!a), PAIR_H);
      if (!a) { say(dMsg, 'Giả sử khảo sát hai nơi rộng như nhau. Con đoán nơi nào có nhiều loài hơn.', 'Suppose two equal areas are surveyed. Guess which has more species.'); return; }
      var win = byId(BIOMES, model.moreSpecies(d.pair[0], d.pair[1])), lose = byId(BIOMES, d.pair[0] === win.id ? d.pair[1] : d.pair[0]), n = divRight(), over = stuck();
      say(dMsg, (a.ok ? 'Khớp dự đoán. ' : 'Khác dự đoán: con chọn ' + lose.name.vi.toLowerCase() + '. ') + win.name.vi + ' có ' + win.species + ' loài, ' + lose.name.vi.toLowerCase() + ' có ' + lose.species + ' loài (số minh hoạ). Số cặp đúng: ' + n + '.' + (n >= 3 ? '' : over ? ' Lượt này sai 2 cặp, con bấm "Làm lại từ đầu".' : ' Con chọn cặp khác.'),
        (a.ok ? 'Your prediction fits. ' : 'Not as predicted: you chose ' + lose.name.en.toLowerCase() + '. ') + win.name.en + ' has ' + win.species + ' species, ' + lose.name.en.toLowerCase() + ' has ' + lose.species + ' (illustrative numbers). Pairs right: ' + n + '.' + (n >= 3 ? '' : over ? ' That is 2 wrong pairs: press "Start again".' : ' Choose another pair.'));
    }
    function answerMore(i) {
      if (d.pair.length !== 2 || d.seen[key()]) return;
      var pick = d.pair[i];
      d.seen[key()] = { pick: pick, ok: pick === model.moreSpecies(d.pair[0], d.pair[1]) };
      drawPair();
      if (divRight() >= 3) markDone('diversity');
    }

    wrap.appendChild(cPane); wrap.appendChild(pPane); wrap.appendChild(dPane);
    function show() {
      viewSeg.paint(function (v) { return v === view; });
      cPane.hidden = view !== 'classify';
      pPane.hidden = view !== 'density';
      dPane.hidden = view !== 'diversity';
    }
    drawGuess(); drawPyramid(); drawPair(); show();
    return { destroy: function () {} };
  }

  ecologyLab.model = model;
  KL.registerWidget('b8-populations-communities/ecology-lab', ecologyLab);
})(typeof window !== 'undefined' ? window : globalThis);
