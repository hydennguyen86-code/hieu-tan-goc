/* [Opus] b6-classification widgets (KHTN 6, Bài 25 Hệ thống phân loại sinh vật, Bài 26 Khoá lưỡng phân): "b6-classification/key-lab".
 *
 * Two games, all buttons (no dragging):
 *   1. "walk":  the child picks one of six familiar animals, then answers the yes/no questions of the dichotomous key
 *               (KEY). The path lights up on the key; at the end the key names an animal. A wrong answer is pointed out
 *               (which question, and what the animal really has).
 *   2. "build": the child builds a key for the same six animals: for the group being split, pick a question. The machine
 *               says whether it splits the group in two (one contrasting feature, both parts non-empty). Questions with
 *               no fixed answer ("Big or small?") or with two sides that are not opposites ("Wings, or big?") are refused.
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b6-classification/key-lab'].model
 *   RANKS          the 7 taxonomic ranks in SGK order, LARGEST first: giới, ngành, lớp, bộ, họ, chi (giống), loài
 *                  ids kingdom, phylum, class, order, family, genus, species
 *   rankIndex(id)  0 (kingdom) .. 6 (species);  larger(a, b) -> the rank id that contains the other
 *   KINGDOMS       the 5 kingdoms (SGK order): Khởi sinh (Monera), Nguyên sinh (Protista), Nấm (Fungi), Thực vật (Plantae),
 *                  Động vật (Animalia), with { nucleus: false only for Monera, cells: 'one' | 'mostly-one' | 'one-or-many' | 'many' }
 *   TAXA           lion, tiger, cat: their group at every rank (Latin `path`, Vietnamese `viPath`), lion as in SGK Hình 25.2
 *   sharedRank(a, b)   smallest rank two taxa share: lion/tiger 'genus' (Panthera), lion/cat 'family' (Felidae)
 *   sciName(genus, species) -> 'Panthera leo' (genus capitalised, species lower case);  isSciName(s) checks that form
 *   ORGANISMS      cat, bird (sparrow), fish (carp), frog, butterfly, worm (earthworm) with their real traits
 *   TRAITS         legs, wings, feathers, fur, fins, fourLegs, sixLegs (real yes/no features); big (vague: no fixed answer);
 *                  wingsOrBig (mixed: the two sides are not opposites)
 *   KEY            binary tree { q: traitId, yes: node, no: node } | { org: organismId }:
 *                  legs? yes -> wings? (yes -> feathers? bird | butterfly ; no -> fur? cat | frog) ; no -> fins? fish | worm
 *   has(org, trait)            true/false (undefined for vague/mixed traits)
 *   identify(answers, tree?)   answers = [true|false...] from the root -> { done, organism, question, used, path }
 *   follow(org, tree?)         answers an animal's real features give -> { answers, organism (the leaf reached) }
 *   firstWrong(org, answers, tree?)  index of the first answer that does not match the animal, or -1
 *   splits(group, trait)       -> { yes: [...], no: [...] } (order kept), or null for vague/mixed traits
 *   splitReason(group, trait)  -> null when it splits, else 'single' | 'vague' | 'mixed' | 'nosplit'
 *   isValidSplit(group, trait) -> boolean
 *   organismsIn(node), leaves(node), questions(node) (count of questions), depth(node), nodeAt(tree, 'yn..')
 *   isKey(tree)                true binary tree, each leaf one organism, each question a valid split of the organisms
 *                              below it, and following every organism's real features ends at its own leaf
 *   startBuild(group), openPath(tree) (first group still to split, or null), applySplit(tree, path, trait) -> { tree, reason },
 *   isComplete(tree)
 *   draw.*         SVG string helpers shared with lesson.js: animal(id, cx, cy, s), mushroom, plant, bacterium, paramecium,
 *                  amoeba, cell, face(kind, cx, cy, s), yes(cx, cy), no(cx, cy), keySvg(tree, opts)
 * Picture classes (tests count them): "animal animal-<id>", "org org-<kind>" (mushroom, plant, bacterium, paramecium, amoeba,
 *   cell), "face face-<lion|tiger|cat>", "kq" one question node of a key, "kleaf" one leaf (org) of a key, "kgroup" one group
 *   still to split, "badge-yes" / "badge-no" the yes/no mark on a branch.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#2563eb', AMBER = '#f59e0b', LINE = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function n1(v) { return +(+v).toFixed(1); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------------------------------------------------------------- ranks, kingdoms, names */
  var RANKS = [
    { id: 'kingdom', vi: 'giới', en: 'kingdom' },
    { id: 'phylum', vi: 'ngành', en: 'phylum' },
    { id: 'class', vi: 'lớp', en: 'class' },
    { id: 'order', vi: 'bộ', en: 'order' },
    { id: 'family', vi: 'họ', en: 'family' },
    { id: 'genus', vi: 'chi (giống)', en: 'genus' },
    { id: 'species', vi: 'loài', en: 'species' }
  ];
  var KINGDOMS = [
    { id: 'monera', vi: 'Khởi sinh', en: 'Monera', nucleus: false, cells: 'one', text: q('đơn bào, nhân sơ', 'single-celled, prokaryotic'), example: q('vi khuẩn', 'bacteria') },
    { id: 'protista', vi: 'Nguyên sinh', en: 'Protista', nucleus: true, cells: 'mostly-one', text: q('phần lớn đơn bào, nhân thực', 'mostly single-celled, eukaryotic'), example: q('trùng giày, trùng biến hình', 'paramecium, amoeba') },
    { id: 'fungi', vi: 'Nấm', en: 'Fungi', nucleus: true, cells: 'one-or-many', text: q('đơn bào hoặc đa bào, nhân thực', 'single-celled or many-celled, eukaryotic'), example: q('nấm rơm, nấm men', 'straw mushroom, yeast') },
    { id: 'plantae', vi: 'Thực vật', en: 'Plantae', nucleus: true, cells: 'many', text: q('đa bào, nhân thực', 'many-celled, eukaryotic'), example: q('cây lúa, rêu', 'rice, moss') },
    { id: 'animalia', vi: 'Động vật', en: 'Animalia', nucleus: true, cells: 'many', text: q('đa bào, nhân thực', 'many-celled, eukaryotic'), example: q('mèo, cá chép', 'cat, carp') }
  ];
  var TAXA = {
    lion: { vi: 'sư tử', en: 'lion', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera leo'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Sư tử'] },
    tiger: { vi: 'hổ', en: 'tiger', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera tigris'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Hổ'] },
    cat: { vi: 'mèo nhà', en: 'house cat', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Felis', 'Felis catus'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Mèo', 'Mèo nhà'] }
  };
  function rankIndex(id) { for (var i = 0; i < RANKS.length; i++) if (RANKS[i].id === id) return i; return -1; }

  /* ---------------------------------------------------------------- the six animals and their features */
  var ORGANISMS = [
    { id: 'cat', vi: 'mèo', en: 'cat', full: q('mèo nhà', 'house cat'),
      traits: { legs: true, wings: false, feathers: false, fur: true, fins: false, fourLegs: true, sixLegs: false } },
    { id: 'bird', vi: 'chim', en: 'bird', full: q('chim sẻ', 'sparrow'),
      traits: { legs: true, wings: true, feathers: true, fur: false, fins: false, fourLegs: false, sixLegs: false } },
    { id: 'fish', vi: 'cá', en: 'fish', full: q('cá chép', 'carp'),
      traits: { legs: false, wings: false, feathers: false, fur: false, fins: true, fourLegs: false, sixLegs: false } },
    { id: 'frog', vi: 'ếch', en: 'frog', full: q('ếch', 'frog'),
      traits: { legs: true, wings: false, feathers: false, fur: false, fins: false, fourLegs: true, sixLegs: false } },
    { id: 'butterfly', vi: 'bướm', en: 'butterfly', full: q('bướm', 'butterfly'),
      traits: { legs: true, wings: true, feathers: false, fur: false, fins: false, fourLegs: false, sixLegs: true } },
    { id: 'worm', vi: 'giun', en: 'worm', full: q('giun đất', 'earthworm'),
      traits: { legs: false, wings: false, feathers: false, fur: false, fins: false, fourLegs: false, sixLegs: false } }
  ];
  var ALL = ORGANISMS.map(function (o) { return o.id; });
  var TRAITS = [
    { id: 'legs', short: q('Có chân?', 'Legs?'), ask: q('Có chân hay không có chân?', 'Legs or no legs?'), question: q('Con vật có chân không?', 'Does it have legs?'),
      yes: q('có chân', 'has legs'), no: q('không có chân', 'has no legs') },
    { id: 'wings', short: q('Có cánh?', 'Wings?'), ask: q('Có cánh hay không có cánh?', 'Wings or no wings?'), question: q('Con vật có cánh không?', 'Does it have wings?'),
      yes: q('có cánh', 'has wings'), no: q('không có cánh', 'has no wings') },
    { id: 'feathers', short: q('Có lông vũ?', 'Feathers?'), ask: q('Có lông vũ hay không có lông vũ?', 'Feathers or no feathers?'), question: q('Con vật có lông vũ (lông chim) không?', 'Does it have feathers?'),
      yes: q('có lông vũ', 'has feathers'), no: q('không có lông vũ', 'has no feathers') },
    { id: 'fur', short: q('Có lông mao?', 'Fur?'), ask: q('Có lông mao (lông thú) hay không?', 'Fur or no fur?'), question: q('Con vật có lông mao (lông thú) phủ người không?', 'Is its body covered in fur?'),
      yes: q('có lông mao', 'has fur'), no: q('không có lông mao', 'has no fur') },
    { id: 'fins', short: q('Có vây?', 'Fins?'), ask: q('Có vây hay không có vây?', 'Fins or no fins?'), question: q('Con vật có vây không?', 'Does it have fins?'),
      yes: q('có vây', 'has fins'), no: q('không có vây', 'has no fins') },
    { id: 'fourLegs', short: q('Có 4 chân?', '4 legs?'), ask: q('Có đúng 4 chân hay không?', 'Exactly 4 legs or not?'), question: q('Con vật có đúng 4 chân không?', 'Does it have exactly 4 legs?'),
      yes: q('có 4 chân', 'has 4 legs'), no: q('không có 4 chân', 'does not have 4 legs') },
    { id: 'sixLegs', short: q('Có 6 chân?', '6 legs?'), ask: q('Có đúng 6 chân hay không?', 'Exactly 6 legs or not?'), question: q('Con vật có đúng 6 chân không?', 'Does it have exactly 6 legs?'),
      yes: q('có 6 chân', 'has 6 legs'), no: q('không có 6 chân', 'does not have 6 legs') },
    { id: 'big', vague: true, short: q('To?', 'Big?'), ask: q('To hay nhỏ?', 'Big or small?') },
    { id: 'wingsOrBig', mixed: true, short: q('Có cánh hay to?', 'Wings or big?'), ask: q('Có cánh hay to?', 'Has wings, or is big?') }
  ];
  var KEY = {
    q: 'legs',
    yes: { q: 'wings',
      yes: { q: 'feathers', yes: { org: 'bird' }, no: { org: 'butterfly' } },
      no: { q: 'fur', yes: { org: 'cat' }, no: { org: 'frog' } } },
    no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } }
  };

  function organism(id) { return ORGANISMS.filter(function (o) { return o.id === id; })[0] || null; }
  function trait(id) { return TRAITS.filter(function (t) { return t.id === id; })[0] || null; }
  function has(orgId, traitId) {
    var o = organism(orgId), t = trait(traitId);
    if (!o || !t || t.vague || t.mixed) return undefined;
    return !!o.traits[traitId];
  }
  function organismsIn(node) {
    if (!node) return [];
    if (node.org) return [node.org];
    if (node.group) return node.group.slice();
    return organismsIn(node.yes).concat(organismsIn(node.no));
  }
  function leaves(node) { if (!node) return []; if (!node.q) return [node]; return leaves(node.yes).concat(leaves(node.no)); }
  function questions(node) { return node && node.q ? 1 + questions(node.yes) + questions(node.no) : 0; }
  function depth(node) { return node && node.q ? 1 + Math.max(depth(node.yes), depth(node.no)) : 0; }
  function nodeAt(tree, path) {
    var node = tree;
    for (var i = 0; i < (path || '').length && node; i++) node = path[i] === 'y' ? node.yes : node.no;
    return node || null;
  }

  function identify(answers, tree) {
    var node = tree || KEY, path = [];
    answers = answers || [];
    while (node && node.q && path.length < answers.length) {
      var a = answers[path.length];
      if (a !== true && a !== false) break;
      path.push(a);
      node = a ? node.yes : node.no;
    }
    return { done: !!(node && node.org), organism: node && node.org ? node.org : null, question: node && node.q ? node.q : null, used: path.length, path: path };
  }
  function follow(orgId, tree) {
    var node = tree || KEY, answers = [];
    while (node && node.q) { var a = has(orgId, node.q); if (a === undefined) break; answers.push(a); node = a ? node.yes : node.no; }
    return { answers: answers, organism: node && node.org ? node.org : null };
  }
  function firstWrong(orgId, answers, tree) {
    var node = tree || KEY;
    for (var i = 0; i < (answers || []).length && node && node.q; i++) {
      if (answers[i] !== has(orgId, node.q)) return i;
      node = answers[i] ? node.yes : node.no;
    }
    return -1;
  }

  function splits(group, traitId) {
    var t = trait(traitId);
    if (!t || t.vague || t.mixed) return null;
    return { yes: group.filter(function (id) { return has(id, traitId); }), no: group.filter(function (id) { return !has(id, traitId); }) };
  }
  function splitReason(group, traitId) {
    var t = trait(traitId);
    if (!group || group.length < 2) return 'single';
    if (!t || t.vague) return 'vague';
    if (t.mixed) return 'mixed';
    var s = splits(group, traitId);
    if (!s.yes.length || !s.no.length) return 'nosplit';
    return null;
  }
  function isValidSplit(group, traitId) { return splitReason(group, traitId) === null; }

  function sameSet(a, b) { return a.length === b.length && a.slice().sort().join() === b.slice().sort().join(); }
  function isKey(tree) {
    var all = organismsIn(tree), ok = true;
    if (!all.length || all.length !== all.filter(function (v, i) { return all.indexOf(v) === i; }).length) return false;
    (function check(node) {
      if (!ok) return;
      if (!node) { ok = false; return; }
      if (node.group) { ok = false; return; }
      if (node.org) { if (!organism(node.org) || node.yes || node.no) ok = false; return; }
      if (!node.q || !node.yes || !node.no) { ok = false; return; }
      var here = organismsIn(node), s = splits(here, node.q);
      if (!isValidSplit(here, node.q) || !sameSet(s.yes, organismsIn(node.yes)) || !sameSet(s.no, organismsIn(node.no))) { ok = false; return; }
      check(node.yes); check(node.no);
    })(tree);
    return ok && all.every(function (id) { return follow(id, tree).organism === id; });
  }

  function leafOf(ids) { return ids.length === 1 ? { org: ids[0] } : { group: ids.slice() }; }
  function startBuild(group) { return leafOf(group || ALL); }
  function openPath(tree) {
    var found = null;
    (function walk(node, path) {
      if (found !== null || !node) return;
      if (node.group && node.group.length > 1) { found = path; return; }
      if (node.q) { walk(node.yes, path + 'y'); walk(node.no, path + 'n'); }
    })(tree, '');
    return found;
  }
  function isComplete(tree) { return openPath(tree) === null; }
  function applySplit(tree, path, traitId) {
    var target = nodeAt(tree, path);
    if (!target || !target.group) return { tree: tree, reason: 'single' };
    var reason = splitReason(target.group, traitId);
    if (reason) return { tree: tree, reason: reason };
    var s = splits(target.group, traitId), fresh = { q: traitId, yes: leafOf(s.yes), no: leafOf(s.no) };
    if (!path) return { tree: fresh, reason: null };
    var out = copy(tree), parent = nodeAt(out, path.slice(0, -1));
    parent[path[path.length - 1] === 'y' ? 'yes' : 'no'] = fresh;
    return { tree: out, reason: null };
  }

  /* ---------------------------------------------------------------- drawings (SVG strings) */
  function G(cls, cx, cy, s, inner) { return '<g class="' + cls + '" transform="translate(' + n1(cx) + ',' + n1(cy) + ') scale(' + n1(s || 1) + ')">' + inner + '</g>'; }
  var ANIMALS = {
    cat: function () {
      var leg = function (x) { return '<rect x="' + x + '" y="4" width="6" height="19" rx="3" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>'; };
      return '<path d="M20,-1 Q32,-4 29,-19" fill="none" stroke="#9a3412" stroke-width="6" stroke-linecap="round"/><path d="M20,-1 Q32,-4 29,-19" fill="none" stroke="#fdba74" stroke-width="3" stroke-linecap="round"/>' +
        leg(-13) + leg(-5) + leg(8) + leg(15) +
        '<ellipse cx="3" cy="1" rx="20" ry="11" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>' +
        '<path d="M-1,-8 l2,6 M6,-9 l2,6 M13,-8 l1,5" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M-26,-13 L-25,-26 L-17,-19 Z M-15,-19 L-9,-26 L-8,-13 Z" fill="#fdba74" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="-17" cy="-10" r="10.5" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>' +
        '<circle cx="-21" cy="-12" r="1.9" fill="' + INK + '"/><circle cx="-13" cy="-12" r="1.9" fill="' + INK + '"/>' +
        '<path d="M-19,-7 L-15,-7 L-17,-5 Z" fill="#be185d"/><path d="M-22,-5 L-31,-7 M-22,-3 L-31,-1 M-12,-5 L-3,-7" stroke="#9a3412" stroke-width="1.2"/>';
    },
    bird: function () {
      return '<path d="M12,-1 L30,-9 L29,4 Z" fill="#78350f" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M-3,10 L-4,22 M-8,22 L0,22 M4,10 L5,22 M1,22 L9,22" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/>' +
        '<ellipse cx="0" cy="0" rx="17" ry="12" fill="#d6a461" stroke="#78350f" stroke-width="2"/>' +
        '<ellipse cx="-4" cy="5" rx="10" ry="5.5" fill="#fef3c7"/>' +
        '<path d="M-3,-6 Q11,-9 16,3 Q5,6 -3,2 Z" fill="#92400e" stroke="#78350f" stroke-width="1.5"/>' +
        '<path d="M3,-4 L7,3 M8,-4 L11,2" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="-14" cy="-10" r="8.5" fill="#92400e" stroke="#78350f" stroke-width="2"/>' +
        '<circle cx="-16" cy="-11" r="2.4" fill="#fff"/><circle cx="-16.5" cy="-11" r="1.3" fill="' + INK + '"/>' +
        '<path d="M-21,-12 L-30,-9 L-21,-6 Z" fill="' + AMBER + '" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>';
    },
    fish: function () {
      return '<path d="M18,0 L32,-12 L32,12 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-7,-10 Q1,-23 12,-9 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M4,10 Q9,18 14,9 Z" fill="#f97316" stroke="#9a3412" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<ellipse cx="0" cy="0" rx="22" ry="12" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
        '<path d="M-2,-6 q4,3 0,6 M5,-7 q4,3 0,6 M5,1 q4,3 0,6 M12,-5 q4,3 0,6" fill="none" stroke="#c2410c" stroke-width="1.6"/>' +
        '<path d="M-8,3 Q-4,12 1,5 Z" fill="#fdba74" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<circle cx="-13" cy="-3" r="3.2" fill="#fff" stroke="#9a3412" stroke-width="1"/><circle cx="-13.5" cy="-3" r="1.6" fill="' + INK + '"/>' +
        '<path d="M-22,2 L-18,2" stroke="#9a3412" stroke-width="1.6" stroke-linecap="round"/>';
    },
    frog: function () {
      return '<path d="M-13,5 Q-30,0 -27,17 L-15,19 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M13,5 Q30,0 27,17 L15,19 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-31,19 L-15,19 M15,19 L31,19" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="0" cy="4" rx="17" ry="13" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
        '<ellipse cx="0" cy="9" rx="10" ry="6.5" fill="#bbf7d0"/>' +
        '<path d="M-8,12 L-11,21 M8,12 L11,21 M-15,21 L-7,21 M7,21 L15,21" stroke="' + GREEN + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<circle cx="-8" cy="-8" r="6.2" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/><circle cx="8" cy="-8" r="6.2" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
        '<circle cx="-8" cy="-8" r="3.4" fill="#fff"/><circle cx="8" cy="-8" r="3.4" fill="#fff"/><circle cx="-8" cy="-8" r="1.8" fill="' + INK + '"/><circle cx="8" cy="-8" r="1.8" fill="' + INK + '"/>' +
        '<path d="M-8,0 Q0,5 8,0" fill="none" stroke="' + GREEN + '" stroke-width="1.8" stroke-linecap="round"/>';
    },
    butterfly: function () {
      var legs = '';
      [-4, 1, 6].forEach(function (y, i) { var dx = 9 + (i === 1 ? 1 : 0), dy = i === 0 ? -5 : i === 1 ? 2 : 11; legs += '<path d="M-2,' + y + ' L-' + dx + ',' + dy + ' M2,' + y + ' L' + dx + ',' + dy + '"/>'; });
      return '<ellipse cx="-12" cy="-7" rx="12.5" ry="9" transform="rotate(-25 -12 -7)" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>' +
        '<ellipse cx="12" cy="-7" rx="12.5" ry="9" transform="rotate(25 12 -7)" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>' +
        '<ellipse cx="-10" cy="10" rx="8.5" ry="7" fill="#c084fc" stroke="#6b21a8" stroke-width="2"/><ellipse cx="10" cy="10" rx="8.5" ry="7" fill="#c084fc" stroke="#6b21a8" stroke-width="2"/>' +
        '<circle cx="-15" cy="-9" r="2.6" fill="#fff"/><circle cx="15" cy="-9" r="2.6" fill="#fff"/>' +
        '<g stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round">' + legs + '</g>' +
        '<ellipse cx="0" cy="1" rx="3.2" ry="13" fill="#44403c"/><circle cx="0" cy="-13" r="3.6" fill="#44403c"/>' +
        '<path d="M-1,-15 Q-4,-22 -8,-25 M1,-15 Q4,-22 8,-25" fill="none" stroke="#44403c" stroke-width="1.6"/><circle cx="-8" cy="-25" r="1.8" fill="#44403c"/><circle cx="8" cy="-25" r="1.8" fill="#44403c"/>';
    },
    worm: function () {
      var d = 'M-27,7 C-18,-11 -8,17 2,3 S20,-9 27,-3';
      return '<path d="' + d + '" fill="none" stroke="#be185d" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#f9a8d4" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#db2777" stroke-width="9" stroke-dasharray="1.2 5" opacity="0.55"/>' +
        '<path d="M-14,2 C-11,4 -8,5 -5,6" fill="none" stroke="#f472b6" stroke-width="10" stroke-linecap="round"/>';
    }
  };
  function animal(id, cx, cy, s) { return G('animal animal-' + id, cx, cy, s, ANIMALS[id]()); }
  function mushroom(cx, cy, s, cap) {
    cap = cap || '#a16207';
    return G('org org-mushroom', cx, cy, s, '<path d="M-6,-1 L-8,22 Q0,26 8,22 L6,-1 Z" fill="#fef3c7" stroke="#a16207" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-26,1 Q-25,-24 0,-24 Q25,-24 26,1 Q0,6 -26,1 Z" fill="' + cap + '" stroke="#713f12" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-14,2 L-12,-1 M-6,3 L-5,0 M2,3 L2,0 M10,3 L9,0 M17,2 L15,-1" stroke="#713f12" stroke-width="1.4"/>' +
      '<circle cx="-10" cy="-12" r="3" fill="#fef3c7" opacity="0.8"/><circle cx="7" cy="-16" r="2.4" fill="#fef3c7" opacity="0.8"/>');
  }
  function plant(cx, cy, s, flower) {
    return G('org org-plant', cx, cy, s, '<path d="M-20,24 L20,24" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M0,24 L0,-12" stroke="#65a30d" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M0,12 Q-20,10 -22,-2 Q-6,-2 0,12 Z M0,4 Q20,2 22,-10 Q6,-10 0,4 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/>' +
      (flower ? '<circle cx="0" cy="-16" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><circle cx="0" cy="-16" r="3.4" fill="#ca8a04"/>'
        : '<path d="M0,-4 Q-12,-14 -6,-26 Q6,-16 0,-4 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" stroke-linejoin="round"/>'));
  }
  function bacterium(cx, cy, s) {
    return G('org org-bacterium', cx, cy, s, '<path d="M22,0 q6,-6 11,0 t10,0" fill="none" stroke="' + GREEN + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-23" y="-11" width="46" height="22" rx="11" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.4"/>' +
      '<path d="M-12,1 q3,-6 6,0 t6,0 t6,0 t6,0" fill="none" stroke="#166534" stroke-width="2" stroke-linecap="round"/>');
  }
  function paramecium(cx, cy, s) {
    var cilia = '';
    for (var i = 0; i < 28; i++) {
      var a = i / 28 * 2 * Math.PI, x = 26 * Math.cos(a), y = 11 * Math.sin(a), nx = Math.cos(a) / 26, ny = Math.sin(a) / 11, L = Math.sqrt(nx * nx + ny * ny);
      cilia += 'M' + n1(x) + ',' + n1(y) + ' l' + n1(5 * nx / L) + ',' + n1(5 * ny / L) + ' ';
    }
    return G('org org-paramecium', cx, cy, s, '<g transform="rotate(-12)"><path d="' + cilia + '" stroke="#0369a1" stroke-width="1.3"/>' +
      '<ellipse cx="0" cy="0" rx="26" ry="11" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>' +
      '<path d="M-6,4 Q2,0 8,5" fill="none" stroke="#0369a1" stroke-width="1.6"/><circle cx="6" cy="-2" r="5" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.6"/></g>');
  }
  function amoeba(cx, cy, s) {
    return G('org org-amoeba', cx, cy, s, '<path d="M-22,-2 Q-26,-14 -12,-12 Q-6,-24 6,-15 Q20,-20 22,-6 Q30,4 18,10 Q14,22 0,15 Q-12,22 -16,10 Q-28,8 -22,-2 Z" fill="#fef9c3" stroke="#a16207" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="-2" cy="0" r="6" fill="#a78bfa" stroke="#6d28d9" stroke-width="1.6"/><circle cx="12" cy="-6" r="2.4" fill="#fde047" stroke="#a16207" stroke-width="1"/><circle cx="9" cy="7" r="2" fill="#fde047" stroke="#a16207" stroke-width="1"/>');
  }
  function cell(cx, cy, s) {
    return G('org org-cell', cx, cy, s, '<circle cx="0" cy="0" r="22" fill="#fef9c3" stroke="#a16207" stroke-width="2.4"/>' +
      '<circle cx="3" cy="-2" r="8" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/><circle cx="-10" cy="9" r="2.4" fill="#fbbf24"/><circle cx="12" cy="10" r="2" fill="#fbbf24"/>');
  }
  function face(kind, cx, cy, s) {
    var eyes = '<circle cx="-6" cy="-3" r="2.2" fill="' + INK + '"/><circle cx="6" cy="-3" r="2.2" fill="' + INK + '"/>';
    var inner;
    if (kind === 'lion') {
      var mane = '';
      for (var i = 0; i < 14; i++) { var a = i / 14 * 2 * Math.PI; mane += '<circle cx="' + n1(24 * Math.cos(a)) + '" cy="' + n1(24 * Math.sin(a)) + '" r="9" fill="#b45309"/>'; }
      inner = mane + '<circle cx="0" cy="0" r="25" fill="#b45309"/>' +
        '<circle cx="-13" cy="-14" r="5.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/><circle cx="13" cy="-14" r="5.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>' +
        '<circle cx="0" cy="0" r="17" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' + eyes +
        '<ellipse cx="0" cy="8" rx="8" ry="6" fill="#fde68a"/><path d="M-3,3 L3,3 L0,7 Z" fill="#78350f"/><path d="M0,7 L0,10 M-4,10 Q0,14 4,10" fill="none" stroke="#78350f" stroke-width="1.6"/>';
    } else if (kind === 'tiger') {
      inner = '<circle cx="-15" cy="-16" r="7" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><circle cx="15" cy="-16" r="7" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
        '<circle cx="-15" cy="-16" r="3.2" fill="#fde68a"/><circle cx="15" cy="-16" r="3.2" fill="#fde68a"/>' +
        '<circle cx="0" cy="0" r="22" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
        '<path d="M-5,-21 L-3,-13 M5,-21 L3,-13 M0,-22 L0,-15 M-22,-3 L-13,-1 M-21,5 L-13,5 M22,-3 L13,-1 M21,5 L13,5" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<ellipse cx="-5" cy="9" rx="7" ry="5.5" fill="#fff"/><ellipse cx="5" cy="9" rx="7" ry="5.5" fill="#fff"/>' + eyes +
        '<path d="M-3,4 L3,4 L0,8 Z" fill="#9f1239"/>';
    } else {
      inner = '<path d="M-15,-6 L-14,-24 L-3,-14 Z M15,-6 L14,-24 L3,-14 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="0" r="16" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
        '<circle cx="-6" cy="-3" r="2.6" fill="#16a34a"/><circle cx="6" cy="-3" r="2.6" fill="#16a34a"/><path d="M-2,3 L2,3 L0,5.5 Z" fill="#db2777"/>' +
        '<path d="M-5,6 L-17,4 M-5,8 L-17,10 M5,6 L17,4 M5,8 L17,10" stroke="#475569" stroke-width="1.2"/>';
    }
    return G('face face-' + kind, cx, cy, s, inner);
  }
  function yesMark(cx, cy) {
    return '<g class="badge-yes"><circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="#fff" stroke="' + GREEN + '" stroke-width="2.6"/>' +
      '<path d="M' + n1(cx - 4.5) + ',' + n1(cy + 0.5) + ' l3.4,3.4 l6,-7" fill="none" stroke="' + GREEN + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function noMark(cx, cy) {
    return '<g class="badge-no"><circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="#fff" stroke="' + RED + '" stroke-width="2.6"/>' +
      '<path d="M' + n1(cx - 4) + ',' + n1(cy - 4) + ' l8,8 M' + n1(cx + 4) + ',' + n1(cy - 4) + ' l-8,8" stroke="' + RED + '" stroke-width="2.8" stroke-linecap="round"/></g>';
  }

  /* A key as a tree picture, 400 wide. Leaves share the width equally (one slot per animal), every question sits above the
   * middle of the animals below it, leaves are on one bottom row. Branches: green tick = yes (left), red cross = no (right).
   * opts: { path: 'yn' (answers walked so far: those branches turn blue), current: path of the node being asked,
   *         reached: path of the leaf reached, wrong: true when that leaf is not the animal looked for,
   *         focus: path of the group being split, legend: true } */
  var TOP = 34, GAP = 76, SIDE = 6;
  function textW(s, size) { return s.length * size * 0.54; }
  /* animal name under a leaf: Vietnamese 16, English 12 (not 13) so "butterfly" stays inside its 60-wide box */
  function leafName(x, y, o) { return T(n1(x), y, o.vi, o.en, { size: 16, weight: 800, fill: INK }).replace('font-size="13"', 'font-size="12"'); }
  function keySvg(tree, opts) {
    opts = opts || {};
    var all = organismsIn(tree), slot = (400 - 2 * SIDE) / all.length, D = depth(tree);
    var leafTop = D ? TOP + D * GAP - 16 : 12, H = leafTop + 104;
    var lines = '', marks = '', boxes = '', pills = '';
    function on(p) { return opts.path != null && p.length > 0 && opts.path.indexOf(p) === 0; }
    function edge(x1, y1, x2, y2, p) { return '<path d="M' + n1(x1) + ',' + n1(y1) + ' L' + n1(x2) + ',' + n1(y2) + '" stroke="' + (on(p) ? BLUE : LINE) + '" stroke-width="' + (on(p) ? 5 : 3) + '" stroke-linecap="round"/>'; }
    function place(node, start, d, p) {
      var k = organismsIn(node).length, x = SIDE + slot * (start + k / 2);
      if (node.q) {
        var y = TOP + d * GAP, t = trait(node.q), yb = y + 30;
        var yesX = SIDE + slot * (start + organismsIn(node.yes).length / 2);
        var noX = SIDE + slot * (start + organismsIn(node.yes).length + organismsIn(node.no).length / 2);
        var kids = [[node.yes, yesX, p + 'y', start], [node.no, noX, p + 'n', start + organismsIn(node.yes).length]];
        lines += edge(x, y + 6, x, yb, on(p + 'y') ? p + 'y' : p + 'n');
        kids.forEach(function (c, i) {
          var ct = c[0].q ? TOP + (d + 1) * GAP - 18 : leafTop, cp = c[2];
          lines += edge(x, yb, c[1], yb, cp) + edge(c[1], yb, c[1], ct, cp);
          marks += i === 0 ? yesMark(n1(c[1]), yb + 15) : noMark(n1(c[1]), yb + 15);
          place(c[0], c[3], d + 1, cp);
        });
        var w = Math.max(textW(t.short.vi, 16), textW(t.short.en, 13)) + 22, cur = opts.current === p;
        var fill = cur ? '#fde68a' : '#e0e7ff', stroke = '';
        pills += '<g class="kq" data-q="' + node.q + '" data-path="' + p + '">' +
          '<g class="en"><rect x="' + n1(x - w / 2) + '" y="' + (y + 1) + '" width="' + n1(w) + '" height="23" rx="10" fill="' + fill + '"' + stroke + '/></g>' +
          '<g class="vi"><rect x="' + n1(x - w / 2) + '" y="' + (y - 19) + '" width="' + n1(w) + '" height="27" rx="12" fill="' + fill + '"' + stroke + '/></g>' +
          T(n1(x), y, t.short.vi, t.short.en, { size: 16, weight: 800, fill: INK }) + '</g>';
      } else if (node.org) {
        var o = organism(node.org), hit = opts.reached === p;
        boxes += '<g class="kleaf" data-org="' + node.org + '" data-path="' + p + '"><rect x="' + n1(x - slot / 2 + 2) + '" y="' + leafTop + '" width="' + n1(slot - 4) + '" height="98" rx="12" fill="#fff" stroke="' +
          (hit ? (opts.wrong ? RED : BLUE) : '#cbd5e1') + '" stroke-width="' + (hit ? 4 : 2) + '"/>' +
          animal(node.org, x, leafTop + 32, 0.82) + leafName(x, leafTop + 72, o) + '</g>';
      } else {
        var f = opts.focus === p, x0 = SIDE + slot * start;
        boxes += '<g class="kgroup" data-path="' + p + '"><rect x="' + n1(x0 + 2) + '" y="' + leafTop + '" width="' + n1(slot * k - 4) + '" height="98" rx="12" fill="' + (f ? '#fef3c7' : '#fffbeb') + '" stroke="' + AMBER +
          '" stroke-width="' + (f ? 4 : 2) + '" stroke-dasharray="7 5"/>';
        node.group.forEach(function (id, i) {
          var ox = x0 + slot * (i + 0.5), oo = organism(id);
          boxes += animal(id, ox, leafTop + 32, 0.82) + leafName(ox, leafTop + 72, oo);
        });
        boxes += '</g>';
      }
    }
    place(tree, 0, 0, '');
    var legend = opts.legend && D ? yesMark(16, 20) + T(31, 26, 'có', 'yes', { size: 16, weight: 800, fill: GREEN, anchor: 'start' }) +
      noMark(82, 20) + T(97, 26, 'không', 'no', { size: 16, weight: 800, fill: RED, anchor: 'start' }) : '';
    return '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' +
      legend + lines + marks + boxes + pills + '</svg>';
  }

  var model = {
    RANKS: RANKS, KINGDOMS: KINGDOMS, TAXA: TAXA, ORGANISMS: ORGANISMS, ALL: ALL, TRAITS: TRAITS, KEY: KEY,
    rankIndex: rankIndex,
    larger: function (a, b) { return rankIndex(a) <= rankIndex(b) ? a : b; },
    sharedRank: function (a, b) {
      var A = TAXA[a].path, B = TAXA[b].path, i = -1;
      while (i + 1 < A.length && A[i + 1] === B[i + 1]) i++;
      return i < 0 ? null : RANKS[i].id;
    },
    sciName: function (genus, species) {
      genus = String(genus).trim(); species = String(species).trim();
      return genus.charAt(0).toUpperCase() + genus.slice(1).toLowerCase() + ' ' + species.toLowerCase();
    },
    isSciName: function (s) { return /^[A-Z][a-z]+ [a-z]+$/.test(String(s)); },
    organism: organism, trait: trait, has: has,
    identify: identify, follow: follow, firstWrong: firstWrong,
    splits: splits, splitReason: splitReason, isValidSplit: isValidSplit,
    organismsIn: organismsIn, leaves: leaves, questions: questions, depth: depth, nodeAt: nodeAt, isKey: isKey,
    startBuild: startBuild, openPath: openPath, applySplit: applySplit, isComplete: isComplete,
    draw: { animal: animal, mushroom: mushroom, plant: plant, bacterium: bacterium, paramecium: paramecium, amoeba: amoeba, cell: cell,
      face: face, yes: yesMark, no: noMark, keySvg: keySvg, colors: { INK: INK, MUTED: MUTED, GREEN: GREEN, RED: RED, BLUE: BLUE, AMBER: AMBER } }
  };

  /* ---------------------------------------------------------------- the widget */
  function keyLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'walk', org: 'cat', answers: [], found: {}, tree: startBuild(ALL), history: [] };
    KL.ui.addStyle('b6-classification', '.bcl-lab .wk-btn,.bcl-lab .wk-seg button{min-height:46px;font-size:.95rem;padding:.3rem .75rem}' +
      '.bcl-pane[hidden]{display:none}.bcl-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem;align-items:center}' +
      '.bcl-lab .wk-btn:disabled{opacity:.35;cursor:not-allowed}.bcl-fig{max-width:560px;margin:.4rem auto 0}.bcl-pic{max-width:300px;margin:.4rem auto 0}' +
      '.bcl-yes{border-color:#15803d !important;color:#15803d}.bcl-no{border-color:#dc2626 !important;color:#dc2626}');
    var wrap = h('div.bcl-lab'), redraws = [];
    host.appendChild(wrap);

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
      redraws.push(draw);
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function svgBox(markup, alt, cls) {
      var div = h('div.' + (cls || 'bcl-fig'), { role: 'img', 'aria-label': KL.i18n.plain(alt) });
      div.innerHTML = markup;
      var svg = div.firstChild;
      if (svg && svg.setAttribute) { svg.setAttribute('class', 'kl-svg'); svg.setAttribute('aria-hidden', 'true'); }
      return div;
    }
    function btn(role, label, onclick, cls) { return h('button.wk-btn' + (cls ? '.' + cls : ''), { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }
    function say(box, text) { KL.ui.clear(box).appendChild(bi(text)); }
    function names(ids) { return { vi: ids.map(function (id) { return organism(id).full.vi; }).join(', '), en: ids.map(function (id) { return organism(id).full.en; }).join(', ') }; }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò', en: 'Choose a game' }, [
      { value: 'walk', label: { vi: '1. Đi theo khoá', en: '1. Follow the key' } },
      { value: 'build', label: { vi: '2. Tự lập khoá', en: '2. Build a key' } }
    ], function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* ---------- game 1: follow the key ---------- */
    var wPane = h('div.bcl-pane'), wPic = h('div'), wFig = h('div'), wMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'walk-msg' });
    var wOut = h('div.wk-readout', { 'data-role': 'walk-out' });
    var yesBtn = btn('yes', { vi: 'Có', en: 'Yes' }, function () { answer(true); }, 'bcl-yes');
    var noBtn = btn('no', { vi: 'Không', en: 'No' }, function () { answer(false); }, 'bcl-no');
    wPane.appendChild(h('div.wk-controls', null, [seg({ vi: 'Con gặp con vật nào?', en: 'Which animal did you meet?' },
      ORGANISMS.map(function (o) { return { value: o.id, label: o.full }; }), function () { return st.org; }, function (v) { st.org = v; st.answers = []; drawWalk(); }, 'animal')]));
    wPane.appendChild(wPic);
    wPane.appendChild(wMsg);
    wPane.appendChild(h('div.bcl-row', null, [yesBtn, noBtn, btn('restart', { vi: 'Làm lại', en: 'Start again' }, function () { st.answers = []; drawWalk(); })]));
    wPane.appendChild(wFig);
    wPane.appendChild(wOut);
    function answer(a) {
      if (identify(st.answers).done) return;
      st.answers.push(a);
      drawWalk();
    }
    function drawWalk() {
      var r = identify(st.answers), o = organism(st.org), path = st.answers.map(function (a) { return a ? 'y' : 'n'; }).join('');
      KL.ui.clear(wPic).appendChild(svgBox('<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="130" rx="16" fill="#f8fafc"/>' + animal(st.org, 150, 66, 2.1) + '</svg>',
        { vi: 'Hình con ' + o.full.vi, en: 'Picture of a ' + o.full.en }, 'bcl-pic'));
      var wrong = r.done && r.organism !== st.org;
      KL.ui.clear(wFig).appendChild(svgBox(keySvg(KEY, { path: path, current: r.done ? null : path, reached: r.done ? path : null, wrong: wrong, legend: true }),
        { vi: 'Khoá lưỡng phân cho 6 con vật. Đường con đã đi được tô xanh.', en: 'A dichotomous key for 6 animals. The path you took is blue.' }));
      yesBtn.disabled = noBtn.disabled = r.done;
      if (!r.done) {
        var t = trait(r.question);
        say(wMsg, st.answers.length ? t.question : { vi: 'Nhìn kĩ con ' + o.full.vi + '. ' + t.question.vi, en: 'Look closely at the ' + o.full.en + '. ' + t.question.en });
      } else if (!wrong) {
        st.found[st.org] = true;
        say(wMsg, { vi: 'Khoá dẫn tới đúng con ' + o.full.vi + ' sau ' + r.used + ' câu hỏi. Mỗi câu chỉ hỏi một đặc điểm, trả lời có hoặc không.',
          en: 'The key leads to the ' + o.full.en + ' after ' + r.used + ' questions. Each question asks about one feature: yes or no.' });
        ctx.done('walk');
        if (Object.keys(st.found).length >= 3) ctx.done('three');
      } else {
        var i = firstWrong(st.org, st.answers), node = nodeAt(KEY, path.slice(0, i)), t2 = trait(node.q), real = has(st.org, node.q), got = organism(r.organism);
        say(wMsg, { vi: 'Khoá dẫn tới con ' + got.full.vi + ', không phải con ' + o.full.vi + '. Ở câu “' + t2.short.vi + '” con chọn “' + (st.answers[i] ? 'có' : 'không') + '”, nhưng con ' + o.full.vi + ' ' + (real ? t2.yes.vi : t2.no.vi) + '. Bấm “Làm lại” nhé.',
          en: 'The key leads to the ' + got.full.en + ', not the ' + o.full.en + '. At “' + t2.short.en + '” you chose “' + (st.answers[i] ? 'yes' : 'no') + '”, but the ' + o.full.en + ' ' + (real ? t2.yes.en : t2.no.en) + '. Press “Start again”.' });
      }
      KL.ui.clear(wOut).appendChild(bi({ vi: 'Đã tìm đúng: ' + Object.keys(st.found).length + '/6 con vật', en: 'Found correctly: ' + Object.keys(st.found).length + '/6 animals' }, 'span', 'wk-value'));
    }

    /* ---------- game 2: build a key ---------- */
    var bPane = h('div.bcl-pane'), bFig = h('div'), bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'build-msg' }), bOut = h('div.wk-readout', { 'data-role': 'build-out' });
    var traitRow = h('div.wk-seg', { role: 'group', 'data-role': 'traits' });
    TRAITS.forEach(function (t) { traitRow.appendChild(h('button', { type: 'button', 'data-value': t.id, 'aria-pressed': 'false', onclick: function () { pick(t.id); } }, bi(t.ask))); });
    var undoBtn = btn('undo', { vi: 'Bỏ bước vừa rồi', en: 'Undo' }, function () { if (st.history.length) { st.tree = st.history.pop(); drawBuild(null); } });
    bPane.appendChild(bFig);
    bPane.appendChild(bOut);
    bPane.appendChild(bMsg);
    bPane.appendChild(h('div.wk-group', null, [bi({ vi: 'Chọn một câu hỏi để tách nhóm có viền vàng đậm', en: 'Pick a question to split the group with the thick yellow border' }, 'span', 'wk-label'), traitRow]));
    bPane.appendChild(h('div.bcl-row', null, [undoBtn, btn('reset', { vi: 'Làm lại từ đầu', en: 'Start over' }, function () { st.tree = startBuild(ALL); st.history = []; drawBuild(null); })]));
    function pick(id) {
      var p = openPath(st.tree);
      if (p === null) return;
      var group = organismsIn(nodeAt(st.tree, p)), r = applySplit(st.tree, p, id), t = trait(id);
      if (r.reason) {
        if (r.reason === 'vague' || r.reason === 'mixed') ctx.done('vague');
        if (r.reason === 'vague') drawBuild({ vi: '“' + t.ask.vi + '” không có câu trả lời chắc chắn. Con mèo to hơn con bướm nhưng nhỏ hơn con chó. Hãy chọn đặc điểm mà ai nhìn cũng trả lời giống nhau.',
          en: '“' + t.ask.en + '” has no fixed answer. A cat is bigger than a butterfly but smaller than a dog. Pick a feature everyone answers the same way.' });
        else if (r.reason === 'mixed') drawBuild({ vi: '“' + t.ask.vi + '” ghép hai đặc điểm không đối lập nhau. Có con vừa có cánh vừa to, có con không có cánh mà cũng không to. Mỗi câu chỉ hỏi một đặc điểm: có hay không có.',
          en: '“' + t.ask.en + '” joins two features that are not opposites. Some animals have wings and are big; some have neither. Each question asks about one feature: has it or not.' });
        else {
          var all = splits(group, id).yes.length ? 'có' : 'không';
          drawBuild({ vi: 'Trong nhóm ' + names(group).vi + ', con nào cũng trả lời “' + all + '” cho câu “' + t.ask.vi + '”, nên nhóm không tách được thành hai. Chọn đặc điểm khác.',
            en: 'In the group ' + names(group).en + ', every animal gives the same answer to “' + t.ask.en + '”, so the group does not split in two. Pick another feature.' });
        }
        return;
      }
      st.history.push(st.tree);
      st.tree = r.tree;
      var s = splits(group, id);
      drawBuild(isComplete(st.tree)
        ? { vi: 'Xong! Mỗi nhóm chỉ còn một con vật. Khoá của con có ' + questions(st.tree) + ' câu hỏi cho 6 con vật.', en: 'Done! Every group has one animal left. Your key has ' + questions(st.tree) + ' questions for 6 animals.' }
        : { vi: 'Đã tách: ' + names(s.yes).vi + ' (có) và ' + names(s.no).vi + ' (không). Tách tiếp nhóm có viền vàng đậm.', en: 'Split: ' + names(s.yes).en + ' (yes) and ' + names(s.no).en + ' (no). Now split the group with the thick yellow border.' });
      if (isComplete(st.tree)) ctx.done('build');
    }
    function drawBuild(text) {
      var p = openPath(st.tree);
      KL.ui.clear(bFig).appendChild(svgBox(keySvg(st.tree, { focus: p, legend: true }),
        { vi: 'Khoá con đang lập. Nhóm còn phải tách có viền vàng.', en: 'The key you are building. Groups still to split have a yellow border.' }));
      if (text) say(bMsg, text);
      else if (p !== null) say(bMsg, { vi: 'Nhóm cần tách: ' + names(organismsIn(nodeAt(st.tree, p))).vi + '. Chọn một câu hỏi chia nhóm này thành hai.', en: 'Group to split: ' + names(organismsIn(nodeAt(st.tree, p))).en + '. Pick a question that splits it in two.' });
      undoBtn.disabled = !st.history.length;
      Array.prototype.forEach.call(traitRow.children, function (b) { b.disabled = p === null; });
      KL.ui.clear(bOut);
      bOut.appendChild(bi({ vi: 'Số câu hỏi: ' + questions(st.tree), en: 'Questions: ' + questions(st.tree) }, 'span', 'wk-value'));
      bOut.appendChild(bi({ vi: 'Số nhóm: ' + leaves(st.tree).length + '/6', en: 'Groups: ' + leaves(st.tree).length + '/6' }, 'span', 'wk-value'));
    }

    wrap.appendChild(wPane); wrap.appendChild(bPane);
    function show() {
      wPane.hidden = st.view !== 'walk'; bPane.hidden = st.view !== 'build';
      if (st.view === 'walk') drawWalk(); else drawBuild(null);
    }
    show();
    return { destroy: function () {} };
  }
  keyLab.model = model;

  KL.registerWidget('b6-classification/key-lab', keyLab);
})(typeof window !== 'undefined' ? window : globalThis);
