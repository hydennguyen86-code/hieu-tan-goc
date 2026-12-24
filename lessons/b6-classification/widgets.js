/* [Opus] b6-classification widgets (KHTN 6, Bài 25 Hệ thống phân loại sinh vật, Bài 26 Khoá lưỡng phân): "b6-classification/key-lab".
 *
 * Two games, all buttons (no dragging). In both only the FIRST guess of a case counts; a wrong case is locked until another NEW case is right,
 * and every case opens again when no new one is left, so nobody gets stuck.
 *   1. "walk":  the child picks one of six specimens (a picture without a name) and answers the yes/no questions of the key (KEY).
 *               Task "walk": right at the first try on a specimen whose answers are not all the same (not the bird, not the worm).
 *               Task "three": right at the first try on three different specimens.
 *   2. "build": the child builds a key for the same six animals. After picking a question they first say how many animals of the group
 *               answer "Yes" (0-4); then the group splits. Task "build": a finished key with right first guesses in at least two of its splits
 *               whose numbers differ, so neither one fixed number nor pressing the questions from left to right is enough.
 *               Task "vague": the right reason at the first try for BOTH bad questions (big; wingsOrBig).
 *
 * Pure model (no DOM, unit-tested): KL.widgets['b6-classification/key-lab'].model
 *   RANKS          the 7 taxonomic ranks in SGK order, LARGEST first: giới, ngành, lớp, bộ, họ, chi (giống), loài
 *                  ids kingdom, phylum, class, order, family, genus, species
 *   rankIndex(id)  0 (kingdom) .. 6 (species);  larger(a, b) -> the rank id that contains the other
 *   KINGDOMS       the 5 kingdoms (SGK order): Khởi sinh (Monera), Nguyên sinh (Protista), Nấm (Fungi), Thực vật (Plantae),
 *                  Động vật (Animalia), with { nucleus: false only for Monera, cells: 'one' | 'mostly-one' | 'one-or-many' | 'many' }
 *   TAXA           lion, tiger, cat, wolf, jackal, fox: their group at every rank (Latin `path`, Vietnamese `viPath`), lion as in SGK Hình 25.2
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
 *   cell), "face face-<lion|tiger|cat|wolf|jackal|fox>", "kq" one question node of a key, "kleaf" one leaf (org) of a key, "kgroup" one group
 *   still to split, "badge-yes" / "badge-no" the yes/no mark on a branch.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#2563eb', AMBER = '#f59e0b', LINE = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function n1(v) { return +(+v).toFixed(1); }
  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* Two-language SVG text (rule 91): VI 23, EN 18, EN one line (1.1 x size) below VI */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var size = opts.size || 23;
    var enSize = opts.enSize || Math.max(18, Math.round(size * 0.78));
    var gap = Math.ceil(size * 1.1);
    var fill = opts.fill || INK;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 700;
    var base = ' x="' + x + '" text-anchor="' + anchor + '" font-weight="' + weight + '" fill="' + fill + '"';
    if (!en || en === vi) {
      return '<g class="bi-svg"><text' + base + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text></g>';
    }
    return '<g class="bi-svg"><text class="vi"' + base + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>' +
      '<text class="en"' + base + ' y="' + (y + gap) + '" font-size="' + enSize + '">' + esc(en) + '</text></g>';
  }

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
    { id: 'plantae', vi: 'Thực vật', en: 'Plantae', nucleus: true, cells: 'many', text: q('phần lớn đa bào, nhân thực', 'mostly many-celled, eukaryotic'), example: q('cây lúa, rêu', 'rice, moss') },
    { id: 'animalia', vi: 'Động vật', en: 'Animalia', nucleus: true, cells: 'many', text: q('đa bào, nhân thực', 'many-celled, eukaryotic'), example: q('mèo, cá chép', 'cat, carp') }
  ];
  var TAXA = {
    lion: { vi: 'sư tử', en: 'lion', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera leo'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Sư tử'] },
    tiger: { vi: 'hổ', en: 'tiger', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera tigris'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Hổ'] },
    cat: { vi: 'mèo nhà', en: 'house cat', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Felis', 'Felis catus'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Mèo', 'Mèo nhà'] },
    wolf: { vi: 'sói xám', en: 'grey wolf', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Canidae', 'Canis', 'Canis lupus'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Chó', 'Chó', 'Sói xám'] },
    jackal: { vi: 'chó rừng', en: 'golden jackal', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Canidae', 'Canis', 'Canis aureus'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Chó', 'Chó', 'Chó rừng lông vàng'] },
    fox: { vi: 'cáo đỏ', en: 'red fox', path: ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Canidae', 'Vulpes', 'Vulpes vulpes'],
      viPath: ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Chó', 'Cáo', 'Cáo đỏ'] }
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
      var d = 'M-27,7 C-18,-11 -8,17 2,3 C12,-11 20,-9 27,-3';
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
    return G('org org-bacterium', cx, cy, s, '<path d="M22,0 q6,-6 11,0 q5,6 10,0" fill="none" stroke="' + GREEN + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-23" y="-11" width="46" height="22" rx="11" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.4"/>' +
      '<path d="M-12,1 q3,-6 6,0 q3,6 6,0 q3,-6 6,0 q3,6 6,0" fill="none" stroke="#166534" stroke-width="2" stroke-linecap="round"/>');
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
    } else if (kind === 'wolf') {
      inner = '<path d="M-16,-6 L-18,-25 L-4,-14 Z M16,-6 L18,-25 L4,-14 Z" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-19,0 Q-18,-17 0,-18 Q18,-17 19,0 L11,16 L0,20 L-11,16 Z" fill="#94a3b8" stroke="#334155" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-11,4 Q0,1 11,4 L8,16 L0,19 L-8,16 Z" fill="#e2e8f0"/>' +
        '<circle cx="-7" cy="-4" r="2.4" fill="#f59e0b"/><circle cx="7" cy="-4" r="2.4" fill="#f59e0b"/>' +
        '<circle cx="-7" cy="-4" r="1.2" fill="' + INK + '"/><circle cx="7" cy="-4" r="1.2" fill="' + INK + '"/>' +
        '<path d="M-4,9 L4,9 L0,14 Z" fill="' + INK + '"/>';
    } else if (kind === 'jackal') {   // golden jackal: narrow muzzle, pointed ears that stand up
      inner = '<g transform="scale(0.33) translate(-200,-94)"><path d="M136,86 L142,22 L182,58 Z M264,86 L258,22 L218,58 Z" fill="#d6a45c" stroke="#7c4a12" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M148,64 L150,38 L168,56 Z M252,64 L250,38 L232,56 Z" fill="#fbe3c0"/>' +
        '<path d="M136,80 C150,46 250,46 264,80 C268,112 232,130 214,160 C208,170 192,170 186,160 C168,130 132,112 136,80 Z" fill="#d6a45c" stroke="#7c4a12" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M176,112 C184,104 216,104 224,112 C220,132 212,146 208,156 L192,156 C188,146 180,132 176,112 Z" fill="#fbe3c0"/>' +
        '<circle cx="174" cy="90" r="7" fill="' + INK + '"/><circle cx="226" cy="90" r="7" fill="' + INK + '"/><ellipse cx="200" cy="154" rx="11" ry="8" fill="' + INK + '"/></g>';
    } else if (kind === 'fox') {
      inner = '<path d="M-16,-7 L-20,-26 L-3,-15 Z M16,-7 L20,-26 L3,-15 Z" fill="#ea580c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-15,-12 L-17,-21 L-7,-15 Z M15,-12 L17,-21 L7,-15 Z" fill="#1e293b"/>' +
        '<path d="M-21,0 Q-17,-16 0,-16 Q17,-16 21,0 L0,19 Z" fill="#f97316" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M-15,5 L0,19 L15,5 Q0,10 -15,5 Z" fill="#fff"/>' + eyes +
        '<circle cx="0" cy="14" r="3" fill="' + INK + '"/>';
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

  /* A key as an indented tree, 400 wide: a question, then its "yes" branch, then its "no" branch, each one step to the right of the question.
   * Two animals that end the same question share a row. A coloured line and a badge (green tick = yes, red cross = no) lead to every branch.
   * VI labels are 23 and EN labels 18, so the long names keep clear of their frames in both languages (rule 91). */
  var ROW = 62, STEP = 30, LEFT = 8, RIGHT = 392;
  function textW(o) { return Math.max(o.vi.length * 23, o.en.length * 18) * 0.62; }
  function leafW(o) { return n1(52 + Math.max(textW(o), 56) + 9); }
  function groupRows(ids, room) {   // cells of a group, wrapped into rows that fit
    var rows = [[]], used = 0;
    ids.forEach(function (id) {
      var w = Math.max(60, textW(organism(id)) + 14);
      if (used + w > room - 6 && rows[rows.length - 1].length) { rows.push([]); used = 0; }
      rows[rows.length - 1].push({ id: id, w: w }); used += w;
    });
    return rows;
  }
  function keySvg(tree, opts) {
    opts = opts || {};
    var lines = '', hot = '', marks = '', boxes = '', pills = '', y = 8;
    function on(p) { return opts.path != null && p.length > 0 && opts.path.indexOf(p) === 0; }
    function line(d, p) { var one = '<path d="' + d + '" fill="none" stroke="' + (on(p) ? BLUE : LINE) + '" stroke-width="' + (on(p) ? 5 : 3) + '" stroke-linecap="round"/>'; if (on(p)) hot += one; else lines += one; }
    function leaf(node, x, p) {
      var o = organism(node.org), hit = opts.reached === p, w = leafW(o);
      boxes += '<g class="kleaf" data-org="' + node.org + '" data-path="' + p + '"><rect x="' + n1(x) + '" y="' + y + '" width="' + w + '" height="56" rx="12" fill="#fff" stroke="' +
        (hit ? (opts.wrong ? RED : BLUE) : '#cbd5e1') + '" stroke-width="' + (hit ? 4 : 2) + '"/>' + animal(node.org, x + 25, y + 28, 0.6) +
        T(n1(x + 52), y + 22, o.vi, o.en, { size: 23, enSize: 18, weight: 800, anchor: 'start' }) + '</g>';
      return w;
    }
    /* draws the node with its left edge at x, moves y below it; returns the middle of its first row */
    function place(node, x, p) {
      var mid = y + 27;
      if (node.org) { leaf(node, x, p); y += ROW; return mid; }
      if (node.group) {
        var f = opts.focus === p, rows = groupRows(node.group, RIGHT - x), h = rows.length * 98 + 6;
        var wide = Math.max.apply(null, rows.map(function (r) { return r.reduce(function (s, c) { return s + c.w; }, 0); })) + 6, inner = '';
        rows.forEach(function (r, i) {
          var cx = x + 3;
          r.forEach(function (c) { var o = organism(c.id), top = y + 3 + i * 98; inner += animal(c.id, cx + c.w / 2, top + 26, 0.8) + T(n1(cx + c.w / 2), top + 68, o.vi, o.en, { size: 23, enSize: 18, weight: 800 }); cx += c.w; });
        });
        boxes += '<g class="kgroup" data-path="' + p + '"><rect x="' + n1(x) + '" y="' + y + '" width="' + n1(wide) + '" height="' + h + '" rx="12" fill="' + (f ? '#fef3c7' : '#fffbeb') + '" stroke="' + AMBER +
          '" stroke-width="' + (f ? 4 : 2) + '" stroke-dasharray="7 5"/>' + inner + '</g>';
        y += h + 6;
        return mid;
      }
      var t = trait(node.q), fill = opts.current === p ? '#fde68a' : '#e0e7ff', w = n1(textW(t.short) + 20), ty = y + 22;
      pills += '<g class="kq" data-q="' + node.q + '" data-path="' + p + '"><g class="en"><rect x="' + x + '" y="' + (ty + 9) + '" width="' + w + '" height="24" rx="9" fill="' + fill + '"/></g>' +
        '<g class="vi"><rect x="' + x + '" y="' + (ty - 22) + '" width="' + w + '" height="32" rx="11" fill="' + fill + '"/></g>' +
        T(n1(x + w / 2), ty, t.short.vi, t.short.en, { size: 23, enSize: 18, weight: 800 }) + '</g>';
      var from = y + 32, spine = x + 10, kx = x + STEP;
      y += ROW;
      var yw = node.yes.org ? leafW(organism(node.yes.org)) : 0, nw = node.no.org ? leafW(organism(node.no.org)) : 0;
      if (yw && nw && kx + yw + nw + 26 <= RIGHT) {
        var m = y + 27, bx = n1(kx + yw + 13);
        line('M' + spine + ',' + from + ' L' + spine + ',' + m + ' L' + kx + ',' + m, p + 'y'); line('M' + spine + ',' + from + ' L' + spine + ',' + (y - 3) + ' L' + bx + ',' + (y - 3) + ' L' + bx + ',' + m + ' L' + n1(kx + yw + 26) + ',' + m, p + 'n');
        marks += yesMark(spine, m) + noMark(bx, m);
        leaf(node.yes, kx, p + 'y'); leaf(node.no, kx + yw + 26, p + 'n'); y += ROW;
        return mid;
      }
      var my = place(node.yes, kx, p + 'y'), mn = place(node.no, kx, p + 'n');
      line('M' + spine + ',' + from + ' L' + spine + ',' + mn + ' L' + kx + ',' + mn, p + 'n'); line('M' + spine + ',' + from + ' L' + spine + ',' + my + ' L' + kx + ',' + my, p + 'y');
      marks += yesMark(spine, my) + noMark(spine, mn);
      return mid;
    }
    place(tree, LEFT, '');
    var H = y + 4, legend = opts.legend && tree.q ? yesMark(224, 23) + T(242, 30, 'có', 'yes', { size: 23, enSize: 18, weight: 800, fill: GREEN, anchor: 'start' }) +
      noMark(300, 23) + T(318, 30, 'không', 'no', { size: 23, enSize: 18, weight: 800, fill: RED, anchor: 'start' }) : '';
    return '<svg viewBox="0 0 400 ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' +
      legend + lines + hot + marks + boxes + pills + '</svg>';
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
    mixedPath: function (org) { var a = follow(org).answers; return a.indexOf(true) >= 0 && a.indexOf(false) >= 0; },
    startBuild: startBuild, openPath: openPath, applySplit: applySplit, isComplete: isComplete,
    draw: { animal: animal, mushroom: mushroom, plant: plant, bacterium: bacterium, paramecium: paramecium, amoeba: amoeba, cell: cell,
      face: face, yes: yesMark, no: noMark, keySvg: keySvg, colors: { INK: INK, MUTED: MUTED, GREEN: GREEN, RED: RED, BLUE: BLUE, AMBER: AMBER } }
  };

  /* ---------------------------------------------------------------- the widget */
  /* the first button is wrong for both bad questions */
  var REASONS = [
    { value: 'same', label: q('Mọi con vật trong nhóm đều trả lời giống nhau', 'Every animal in the group gives the same answer') },
    { value: 'mixed', label: q('Ghép hai đặc điểm không đối lập nhau', 'Joins two features that are not opposites') },
    { value: 'vague', label: q('Không có câu trả lời chắc chắn, tuỳ so với con nào', 'No fixed answer; it depends on what you compare with') }
  ];
  var BAD = ['big', 'wingsOrBig'], RIGHT_VI = 'Dự đoán của con đúng.', RIGHT_EN = 'Your prediction is right.', AGAIN = q('Con được thử lại tất cả các ca.', 'You can try every case again.');
  function caseOf(group, traitId) { return group.slice().sort().join('+') + ':' + traitId; }
  /* every split a child can meet while building: used only to know when no new case is left */
  var CASES = (function () {
    var seen = {}, out = [];
    (function go(group) {
      if (group.length < 2 || seen[group.join()]) return;
      seen[group.join()] = true;
      TRAITS.forEach(function (t) { if (isValidSplit(group, t.id)) { var s = splits(group, t.id); out.push(caseOf(group, t.id)); go(s.yes); go(s.no); } });
    })(ALL);
    return out;
  })();

  function keyLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    /* marks: 'ok' = right at the first guess, 'bad' = locked. walk: by specimen, why: by bad question, split: by group and question */
    var st = { view: 'walk', org: 'cat', answers: [], walk: {}, tree: startBuild(ALL), history: [], pending: null, why: {}, split: {} };
    KL.ui.addStyle('b6-classification', '.bcl-lab .wk-btn,.bcl-lab .wk-seg button{min-height:46px;font-size:.95rem;padding:.3rem .75rem}' +
      '.bcl-lab [hidden]{display:none}.bcl-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem;align-items:center}' +
      '.bcl-lab .wk-btn:disabled,.bcl-lab .wk-seg button:disabled{opacity:.35;cursor:not-allowed}.bcl-fig{max-width:440px;margin:.4rem auto 0}.bcl-pic{max-width:300px;margin:.4rem auto 0}' +
      '.bcl-ask{border:2px solid #f59e0b;border-radius:12px;padding:.5rem .7rem;margin-top:.6rem}' +
      '.bcl-yes{border-color:#15803d !important;color:#15803d}.bcl-no{border-color:#dc2626 !important;color:#dc2626}');
    var wrap = h('div.bcl-lab');
    host.appendChild(wrap);

    function buttons(role, list, onpick) {   // [{value, label}] -> a row whose pressed button is set by mark()
      return h('div.wk-seg', { role: 'group', 'data-role': role }, list.map(function (o) {
        return h('button', { type: 'button', 'aria-pressed': 'false', 'data-value': String(o.value), onclick: function () { onpick(o.value); } }, bi(o.label));
      }));
    }
    function mark(row, value) { Array.prototype.forEach.call(row.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === String(value) ? 'true' : 'false'); }); }
    function group(label, row) { return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), row]); }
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
    function join() { var a = Array.prototype.slice.call(arguments).filter(Boolean); return { vi: a.map(function (t) { return t.vi; }).join(' '), en: a.map(function (t) { return t.en; }).join(' ') }; }
    /* the first guess of a case; true when that opened every locked case again because no new one was left */
    function judge(marks, all, id, right) {
      if (right) Object.keys(marks).forEach(function (k) { if (marks[k] === 'bad') delete marks[k]; });
      marks[id] = right ? 'ok' : 'bad';
      if (right || all.some(function (k) { return !marks[k]; })) return false;
      Object.keys(marks).forEach(function (k) { if (marks[k] === 'bad') delete marks[k]; });
      return true;
    }

    var viewRow = buttons('view', [{ value: 'walk', label: q('1. Đi theo khoá', '1. Follow the key') }, { value: 'build', label: q('2. Tự lập khoá', '2. Build a key') }], function (v) { st.view = v; show(); });
    wrap.appendChild(h('div.wk-controls', null, [group(q('Chọn trò', 'Choose a game'), viewRow)]));

    /* ---------- game 1: follow the key ---------- */
    var wPane = h('div', { 'data-role': 'walk-pane' }), wPic = h('div'), wFig = h('div', { 'data-role': 'walk-fig' }), wMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'walk-msg' }), wOut = h('div.wk-readout', { 'data-role': 'walk-out' });
    var yesBtn = btn('yes', q('Có', 'Yes'), function () { answer(true); }, 'bcl-yes'), noBtn = btn('no', q('Không', 'No'), function () { answer(false); }, 'bcl-no');
    var againBtn = btn('restart', q('Làm lại', 'Start again'), function () { st.answers = []; drawWalk(); });
    var animalRow = buttons('animal', ORGANISMS.map(function (o, i) { return { value: o.id, label: q('Mẫu ' + (i + 1), 'Specimen ' + (i + 1)) }; }), function (v) { st.org = v; st.answers = []; drawWalk(); });
    [h('div.wk-controls', null, [group(q('Chọn một mẫu để định tên', 'Pick a specimen to identify'), animalRow)]), wPic, wMsg,
      h('div.bcl-row', null, [yesBtn, noBtn, againBtn]), wFig, wOut].forEach(function (e) { wPane.appendChild(e); });
    function found() { return ALL.filter(function (id) { return st.walk[id] === 'ok'; }); }
    function answer(a) {
      if (identify(st.answers).done) return;
      st.answers.push(a);
      var r = identify(st.answers), text = null;
      if (r.done) text = walkResult(r);
      drawWalk(text);
      if (r.done) focus(againBtn);   // “Yes” and “No” are off now: the keyboard must not lose its place
    }
    function walkResult(r) {
      var id = st.org, o = organism(id), before = st.walk[id], right = r.organism === id;
      var reopened = before ? false : judge(st.walk, ALL, id, right);
      if (right) {
        if (before === 'bad') return q('Khoá dẫn tới con ' + o.full.vi + ', nhưng mẫu này chưa tính lại được. Con làm đúng một mẫu mới rồi hãy quay lại.', 'The key leads to the ' + o.full.en + ', but this specimen does not count again yet. Get a new specimen right, then come back.');
        if (model.mixedPath(id) && st.walk[id] === 'ok') ctx.done('walk');
        if (found().length >= 3) ctx.done('three');
        return q('Khoá dẫn tới đúng con ' + o.full.vi + '. Mỗi câu chỉ hỏi một đặc điểm: có hay không.', 'The key leads to the ' + o.full.en + ', as in the picture. Each question asks about one feature: yes or no.');
      }
      var i = firstWrong(id, st.answers), path = st.answers.map(function (a) { return a ? 'y' : 'n'; }).join(''), t = trait(nodeAt(KEY, path.slice(0, i)).q), real = has(id, t.id), got = organism(r.organism);
      return join(q('Khoá dẫn tới con ' + got.full.vi + ', không khớp với hình. Ở câu “' + t.short.vi + '” con chọn “' + (st.answers[i] ? 'Có' : 'Không') + '”, nhưng con vật trong hình ' + (real ? t.yes.vi : t.no.vi) + '.',
        'The key leads to the ' + got.full.en + ', which does not match the picture. At “' + t.short.en + '” you chose “' + (st.answers[i] ? 'Yes' : 'No') + '”, but the animal shown ' + (real ? t.yes.en : t.no.en) + '.'),
      reopened ? AGAIN : before === 'ok' ? null : q('Con làm đúng một mẫu mới rồi hãy quay lại.', 'Get a new specimen right, then come back.'));
    }
    function drawWalk(text) {
      var r = identify(st.answers), path = st.answers.map(function (a) { return a ? 'y' : 'n'; }).join('');
      mark(animalRow, st.org);
      KL.ui.clear(wPic).appendChild(svgBox('<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg"><rect width="300" height="130" rx="16" fill="#f8fafc"/>' + animal(st.org, 150, 66, 2.1) + '</svg>',
        { vi: 'Hình con vật đang quan sát', en: 'Picture of the animal being observed' }, 'bcl-pic'));
      KL.ui.clear(wFig).appendChild(svgBox(keySvg(KEY, { path: path, current: r.done ? null : path, reached: r.done ? path : null, wrong: r.done && r.organism !== st.org, legend: true }),
        { vi: 'Khoá lưỡng phân cho 6 con vật. Đường con đã đi được tô xanh.', en: 'A dichotomous key for 6 animals. The path you took is blue.' }));
      yesBtn.disabled = noBtn.disabled = r.done;
      if (text) say(wMsg, text);
      else {
        var ask = trait(r.question).question;
        say(wMsg, st.answers.length ? ask : st.walk[st.org] === 'bad' ? join(q('Mẫu này đang khoá: con làm đúng một mẫu mới rồi hãy quay lại.', 'This specimen is locked: get a new one right, then come back.'), ask)
          : join(q('Con nhìn kĩ hình con vật.', 'Look closely at the animal.'), ask));
      }
      KL.ui.clear(wOut).appendChild(bi({ vi: 'Đúng ngay lần đầu: ' + found().length + '/6 mẫu', en: 'Right on the first try: ' + found().length + '/6 specimens' }, 'span', 'wk-value'));
    }

    /* ---------- game 2: build a key ---------- */
    var bPane = h('div', { 'data-role': 'build-pane' }), bFig = h('div', { 'data-role': 'build-fig' }), bMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'build-msg' }), bOut = h('div.wk-readout', { 'data-role': 'build-out' });
    var traitRow = buttons('traits', TRAITS.map(function (t) { return { value: t.id, label: t.ask }; }), pick);
    var whyTitle = h('div.wk-label'), whyRow = buttons('vague-why', REASONS, function (v) { var id = st.pending; pickReason(v); back(id); }), whyBox = h('div.bcl-ask', { 'data-role': 'why-box', tabindex: '-1' }, [whyTitle, whyRow]);
    var countRow = buttons('yes-count', [0, 1, 2, 3, 4].map(function (n) { return { value: n, label: q(String(n), String(n)) }; }), guess);
    var countTitle = h('div.wk-label'), countBox = h('div.bcl-ask', { 'data-role': 'count-box', tabindex: '-1' }, [countTitle, countRow]);
    var undoBtn = btn('undo', q('Bỏ bước vừa rồi', 'Undo'), function () { if (st.history.length) { st.tree = st.history.pop(); st.pending = null; drawBuild(null); } });
    var resetBtn = btn('reset', q('Làm lại từ đầu', 'Start over'), function () { st.tree = startBuild(ALL); st.history = []; st.pending = null; drawBuild(null); });
    [bFig, bOut, bMsg, countBox, whyBox, group(q('Chọn một câu hỏi để tách nhóm có viền vàng đậm', 'Pick a question to split the group with the thick yellow border'), traitRow),
      h('div.bcl-row', null, [undoBtn, resetBtn])].forEach(function (e) { bPane.appendChild(e); });

    function openGroup() { var p = openPath(st.tree); return p === null ? null : organismsIn(nodeAt(st.tree, p)); }
    /* the question box opens above the buttons: go there; when it closes, go back to the question button */
    function focus(b) { if (b.focus) b.focus({ preventScroll: true }); }
    function back(id) { focus(openGroup() ? Array.prototype.filter.call(traitRow.children, function (b) { return b.getAttribute('data-value') === id; })[0] : resetBtn); }
    function pick(id) { choose(id); if (!whyBox.hidden) focus(whyBox); else if (!countBox.hidden) focus(countBox); else back(id); }
    function choose(id) {
      var g = openGroup(), t = trait(id);
      if (!g) return;
      st.pending = id;
      if (BAD.indexOf(id) >= 0) {
        var other = trait(BAD[1 - BAD.indexOf(id)]).ask;
        if (st.why[id] === 'bad') { st.pending = null; drawBuild(q('Câu “' + t.ask.vi + '” đang khoá. Con chọn đúng lí do của câu “' + other.vi + '” rồi hãy quay lại.', '“' + t.ask.en + '” is locked. Get the reason for “' + other.en + '” right, then come back.')); }
        else if (st.why[id] === 'ok') { st.pending = null; drawBuild(q('Con đã chọn đúng lí do câu này không dùng được. Con chọn câu khác.', 'You already found why this question does not work. Pick another one.')); }
        else drawBuild(q('Máy không nhận câu “' + t.ask.vi + '”. Con chọn lí do.', 'The machine refuses “' + t.ask.en + '”. Pick the reason.'));
        return;
      }
      if (st.split[caseOf(g, id)]) { split(null); return; }   // guessed before: it runs, but does not count again
      drawBuild(q('Máy đang chờ con đoán.', 'The machine is waiting for your guess.'));
    }
    function guess(n) { var id = st.pending; if (id && BAD.indexOf(id) < 0) { split(n); back(id); } }
    /* n = the child's guess, or null when this case was guessed before */
    function split(n) {
      var id = st.pending, p = openPath(st.tree), g = openGroup(), key = caseOf(g, id), t = trait(id), s = splits(g, id), real = s.yes.length, r = applySplit(st.tree, p, id), head = null, reopened = false;
      st.pending = null;
      if (n !== null) {
        if (!r.reason) reopened = judge(st.split, CASES, key, n === real);
        head = n === real ? q(RIGHT_VI, RIGHT_EN) : join(q('Con đoán ' + n + ', kết quả là ' + real + '.', 'You predicted ' + n + '; the result is ' + real + '.'),
          reopened ? AGAIN : r.reason ? null : q('Con làm đúng một lần tách mới rồi hãy quay lại.', 'Get a new split right, then come back.'));
      } else head = st.split[key] === 'bad' ? q('Lần tách này chưa tính lại được. Con làm đúng một lần tách mới rồi hãy quay lại.', 'This split does not count again yet. Get a new split right, then come back.') : null;
      if (r.reason) {
        var all = real ? q('có', 'yes') : q('không', 'no');
        drawBuild(join(head, q('Con nào trong nhóm cũng trả lời “' + all.vi + '”, nên câu “' + t.ask.vi + '” không tách được nhóm. Con chọn câu khác.', 'Every animal in the group answers “' + all.en + '”, so “' + t.ask.en + '” does not split it. Pick another question.')));
        return;
      }
      st.history.push(st.tree);
      st.tree = r.tree;
      if (!isComplete(st.tree)) {
        drawBuild(join(head, q('Có: ' + names(s.yes).vi + '. Không: ' + names(s.no).vi + '.', 'Yes: ' + names(s.yes).en + '. No: ' + names(s.no).en + '.')));
        return;
      }
      var done = q('Xong! Mỗi nhóm chỉ còn một con vật.', 'Done! Every group has just one animal.');
      if (rightNumbers().length >= 2) { drawBuild(join(head, done)); ctx.done('build'); }
      else drawBuild(join(head, done, q('Khoá này chưa có hai lần tách đoán đúng ngay lần đầu với hai số khác nhau. Con bấm “Làm lại từ đầu” và thử câu hỏi khác.', 'This key does not yet have two splits guessed right on the first try with different numbers. Press “Start over” and try other questions.')));
    }
    /* the different numbers guessed right at the first guess in the splits of the key on screen */
    function rightNumbers() {
      var out = [];
      (function walk(node) {
        if (!node.q) return;
        var n = organismsIn(node.yes).length;
        if (st.split[caseOf(organismsIn(node), node.q)] === 'ok' && out.indexOf(n) < 0) out.push(n);
        walk(node.yes); walk(node.no);
      })(st.tree);
      return out;
    }
    function pickReason(value) {
      var id = st.pending, t = trait(id);
      if (BAD.indexOf(id) < 0) return;
      var right = value === (t.vague ? 'vague' : 'mixed'), reopened = judge(st.why, BAD, id, right), other = trait(BAD[1 - BAD.indexOf(id)]).ask;
      st.pending = null;
      if (!right) {
        if (reopened) st.why = {};   // both reasons have to be right again
        drawBuild(join(q('Chưa đúng lí do của câu “' + t.ask.vi + '”.', 'That is not the reason for “' + t.ask.en + '”.'), reopened ? AGAIN : q('Con chọn đúng lí do của câu “' + other.vi + '” rồi hãy quay lại.', 'Get the reason for “' + other.en + '” right, then come back.')));
        return;
      }
      if (BAD.every(function (b) { return st.why[b] === 'ok'; })) ctx.done('vague');
      drawBuild(t.vague ? q('Đúng. Con mèo to hơn con bướm nhưng nhỏ hơn con chó, nên mỗi bạn trả lời một kiểu.', 'Right. A cat is bigger than a butterfly but smaller than a dog, so people answer differently.')
        : q('Đúng. Có con vừa có cánh vừa to, có con không có cánh cũng không to. Mỗi câu chỉ hỏi một đặc điểm.', 'Right. Some animals have wings and are big; some have neither. Ask about one feature at a time.'));
    }
    function drawBuild(text) {
      var p = openPath(st.tree), g = openGroup(), bad = BAD.indexOf(st.pending) >= 0, t = st.pending && trait(st.pending);
      KL.ui.clear(bFig).appendChild(svgBox(keySvg(st.tree, { focus: p, legend: true }),
        { vi: 'Khoá con đang lập. Nhóm còn phải tách có viền vàng.', en: 'The key you are building. Groups still to split have a yellow border.' }));
      whyBox.hidden = !bad; countBox.hidden = !t || bad;
      if (bad) KL.ui.clear(whyTitle).appendChild(bi({ vi: 'Vì sao câu “' + t.ask.vi + '” không dùng được?', en: 'Why can’t “' + t.ask.en + '” be used?' }));
      else if (t) KL.ui.clear(countTitle).appendChild(bi({ vi: '“' + t.short.vi + '” Trong nhóm này, mấy con trả lời “Có”?', en: '“' + t.short.en + '” In this group, how many answer “Yes”?' }));
      if (text) say(bMsg, text);
      else if (g) say(bMsg, { vi: 'Nhóm cần tách: ' + names(g).vi + '. Con chọn một câu hỏi.', en: 'Group to split: ' + names(g).en + '. Pick a question.' });
      else say(bMsg, q('Mỗi nhóm chỉ còn một con vật.', 'Every group has just one animal.'));
      undoBtn.disabled = !st.history.length;
      mark(traitRow, st.pending);
      Array.prototype.forEach.call(traitRow.children, function (b) { b.disabled = !g; });
      KL.ui.clear(bOut).appendChild(bi({ vi: 'Số nhóm: ' + leaves(st.tree).length + '/6', en: 'Groups: ' + leaves(st.tree).length + '/6' }, 'span', 'wk-value'));
    }

    wrap.appendChild(wPane); wrap.appendChild(bPane);
    function show() {
      mark(viewRow, st.view);
      wPane.hidden = st.view !== 'walk'; bPane.hidden = st.view !== 'build';
      if (st.view === 'walk') { st.answers = []; drawWalk(); } else { st.pending = null; drawBuild(null); }
    }
    show();
    return { destroy: function () {} };
  }
  keyLab.model = model;

  KL.registerWidget('b6-classification/key-lab', keyLab);
})(typeof window !== 'undefined' ? window : globalThis);
