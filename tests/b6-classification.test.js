/* Key-lab model, drawings (read from the SVG strings), questions, structure and the widget (fake DOM) for b6-classification.
 * Every expected value below comes from biology (the TRUTH table and the lion/tiger/cat classification), not from what the code returns.
 * Vietnamese wording is checked only where a message must name something; elsewhere only non-empty. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

const ID = 'b6-classification';
const WIDGET = ID + '/key-lab';
const { KL } = load({ lessons: [ID] });
const W = KL.widgets[WIDGET];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const callouts = blocks.filter((b) => b.type === 'callout');
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const byId = (list, id) => { const q = list.find((x) => x.id === id); assert.ok(q, 'question ' + id); return q; };
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

/* ---------- biology, written down independently of the code ---------- */
const SIX = ['cat', 'bird', 'fish', 'frog', 'butterfly', 'worm'];
const HAS = {   // which animals have each feature (cat = house cat, bird = sparrow, fish = carp, worm = earthworm)
  legs: ['cat', 'bird', 'frog', 'butterfly'],
  wings: ['bird', 'butterfly'],
  feathers: ['bird'],
  fur: ['cat'],
  fins: ['fish'],
  fourLegs: ['cat', 'frog'],
  sixLegs: ['butterfly']
};
const REAL = Object.keys(HAS);
const has = (o, t) => HAS[t].includes(o);
const ANSWERS = { cat: [true, false, true], bird: [true, true, true], butterfly: [true, true, false], frog: [true, false, false], fish: [false, true], worm: [false, false] };
const FULL = { cat: ['mèo nhà', 'house cat'], bird: ['chim sẻ', 'sparrow'], fish: ['cá chép', 'carp'], frog: ['ếch', 'frog'], butterfly: ['bướm', 'butterfly'], worm: ['giun đất', 'earthworm'] };
const SHORT = { cat: ['mèo', 'cat'], bird: ['chim', 'bird'], fish: ['cá', 'fish'], frog: ['ếch', 'frog'], butterfly: ['bướm', 'butterfly'], worm: ['giun', 'worm'] };
const QTEXT = { legs: ['Có chân?', 'Legs?'], wings: ['Có cánh?', 'Wings?'], feathers: ['Có lông vũ?', 'Feathers?'], fur: ['Có lông mao?', 'Fur?'], fins: ['Có vây?', 'Fins?'], fourLegs: ['Có 4 chân?', '4 legs?'], sixLegs: ['Có 6 chân?', '6 legs?'] };
const subsets = (arr) => { const out = []; for (let m = 1; m < (1 << arr.length); m++) out.push(arr.filter((_, i) => m & (1 << i))); return out; };

/* a plain tree: { q, yes, no } | { org } | { group } */
const members = (n) => (n.org ? [n.org] : n.group ? n.group : members(n.yes).concat(members(n.no)));
const sorted = (a) => a.slice().sort();
function walkTree(tree, id) {   // the leaf an animal reaches by its real features
  let n = tree;
  while (n.q) n = has(id, n.q) ? n.yes : n.no;
  return n;
}
/* every question splits its group in two non-empty groups by a real feature; every animal appears once and its real features lead to its own leaf */
function checkTree(tree, opts, where) {
  opts = opts || {};
  const all = members(tree);
  same(sorted(all), sorted(SIX), where + ': each of the six animals exactly once');
  let questionsN = 0, leavesN = 0;
  (function walk(n, p) {
    if (n.org) { leavesN++; assert.ok(SIX.includes(n.org), where + ': leaf ' + p + ' is an animal'); assert.ok(!n.yes && !n.no); return; }
    if (n.group) { assert.ok(opts.groups, where + ': no unfinished group in a finished key'); assert.ok(n.group.length >= 2, where + ': a group has at least 2'); leavesN++; return; }
    questionsN++;
    assert.ok(REAL.includes(n.q), where + ': ' + n.q + ' is a real yes/no feature');
    assert.ok(n.yes && n.no, where + ': binary node at "' + p + '"');
    const here = members(n), yes = members(n.yes), no = members(n.no);
    assert.ok(yes.length >= 1 && no.length >= 1, where + ': both parts non-empty at "' + p + '"');
    same(sorted(yes), sorted(here.filter((o) => has(o, n.q))), where + ': yes part of ' + n.q + ' at "' + p + '"');
    same(sorted(no), sorted(here.filter((o) => !has(o, n.q))), where + ': no part of ' + n.q + ' at "' + p + '"');
    walk(n.yes, p + 'y'); walk(n.no, p + 'n');
  })(tree, '');
  if (!opts.groups) {
    assert.equal(leavesN, 6, where + ': 6 leaves');
    assert.equal(questionsN, 5, where + ': 5 questions (leaves - 1)');
    SIX.forEach((o) => assert.equal(walkTree(tree, o).org, o, where + ': ' + o + ' reaches its own leaf'));
  } else {
    assert.equal(leavesN, questionsN + 1, where + ': a binary tree has one more leaf than questions');
  }
  return { questions: questionsN, leaves: leavesN };
}

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const viewBox = (s) => { const m = s.match(/^<svg viewBox="0 0 (\d+) (\d+)"/); assert.ok(m, 'svg has a viewBox'); return { w: +m[1], h: +m[2] }; };
const GROUPS = (s, cls) => [...s.matchAll(new RegExp('<g class="((?:' + cls + ')[ \\w-]*)" transform="translate\\((-?[\\d.]+),(-?[\\d.]+)\\) scale\\(([\\d.]+)\\)"', 'g'))]
  .map((r) => ({ cls: r[1], id: r[1].split(' ')[1].replace(/^[a-z]+-/, ''), x: +r[2], y: +r[3], s: +r[4], at: r.index }));
const animals = (s) => GROUPS(s, 'animal').map((a) => ({ ...a, id: a.cls.split('animal-')[1] }));
const orgs = (s) => GROUPS(s, 'org').map((a) => ({ ...a, id: a.cls.split('org-')[1] }));
const faces = (s) => GROUPS(s, 'face').map((a) => ({ ...a, id: a.cls.split('face-')[1] }));
const unesc = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
/* every label made by KL.svg.t: { vi, en (null when the same), x, y, anchor, size } */
function labels(s) {
  return [...s.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].map((m) => {
    const t = [...m[1].matchAll(/<text( class="(vi|en)")? x="(-?[\d.]+)" text-anchor="(\w+)"[^>]* y="(-?[\d.]+)" font-size="([\d.]+)">([^<]*)<\/text>/g)];
    const vi = t.find((r) => r[2] !== 'en'), en = t.find((r) => r[2] === 'en');
    assert.ok(vi, 'label has a first text');
    return { vi: unesc(vi[7]), en: en ? unesc(en[7]) : null, x: +vi[3], y: +vi[5], anchor: vi[4], size: +vi[6], n: t.length };
  });
}
const label = (s, vi) => { const l = labels(s).filter((x) => x.vi === vi); assert.equal(l.length, 1, 'one label "' + vi + '" got ' + l.length); return l[0]; };
const textsOf = (s, cls) => [...s.matchAll(new RegExp('<text' + (cls ? ' class="' + cls + '"' : '(?: class="vi")?') + '[^>]*>([^<]*)</text>', 'g'))].map((r) => unesc(r[1]));
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 0.2 : eps), (msg || '') + ' expected ' + b + ' got ' + a);
const brackets = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L-?[\d.]+,(-?[\d.]+) L(-?[\d.]+),\3 L-?[\d.]+,\2"/g)].map((r) => ({ x1: +r[1], x2: +r[4], y: +r[2] }));

/* the key figures: rebuild the tree from kq / kleaf / kgroup elements */
function parseKey(svg) {
  const starts = [...svg.matchAll(/<g class="(kq|kleaf|kgroup)"/g)].map((m) => ({ kind: m[1], at: m.index }));
  const nodes = {};
  starts.forEach((st, i) => {
    const seg = svg.slice(st.at, i + 1 < starts.length ? starts[i + 1].at : svg.length);
    const p = seg.match(/data-path="([yn]*)"/)[1];
    assert.ok(!(p in nodes), 'path "' + p + '" used twice');
    if (st.kind === 'kq') {
      const r = seg.match(/<g class="vi"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)"/);
      const ty = seg.match(/<text class="vi"[^>]* y="(-?[\d.]+)"/);
      const vi = seg.match(/<text class="vi"[^>]*>([^<]*)<\/text>/)[1], en = seg.match(/<text class="en"[^>]*>([^<]*)<\/text>/)[1];
      nodes[p] = { kind: 'q', q: seg.match(/data-q="(\w+)"/)[1], x: +r[1] + r[3] / 2, y: +ty[1], w: +r[3], vi, en, fill: r ? seg.match(/fill="(#[0-9a-f]+)"/)[1] : null };
    } else if (st.kind === 'kleaf') {
      const a = animals(seg);
      assert.equal(a.length, 1, 'one animal in a leaf');
      assert.equal(a[0].id, seg.match(/data-org="(\w+)"/)[1], 'the drawing matches data-org');
      const box = seg.match(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="98" rx="12" fill="#fff" stroke="(#[0-9a-f]+)" stroke-width="(\d)"/);
      nodes[p] = { kind: 'org', org: a[0].id, x: a[0].x, y: a[0].y, boxW: +box[3], stroke: box[4], strokeW: +box[5], texts: [...seg.matchAll(/<text( class="(vi|en)")?[^>]* font-size="([\d.]+)">([^<]*)<\/text>/g)].map((r) => ({ cls: r[2], size: +r[3], t: r[4] })) };
    } else {
      const a = animals(seg);
      nodes[p] = { kind: 'group', ids: a.map((x) => x.id), xs: a.map((x) => x.x), strokeW: /stroke-dasharray="7 5"/.test(seg) ? +seg.match(/stroke-width="(\d)" stroke-dasharray/)[1] : 0, vi: [...seg.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]), en: [...seg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]) };
    }
  });
  const seen = new Set();
  function build(p) {
    const n = nodes[p];
    assert.ok(n, 'figure has a node at "' + p + '"');
    seen.add(p);
    if (n.kind === 'q') return { q: n.q, yes: build(p + 'y'), no: build(p + 'n'), path: p };
    if (n.kind === 'org') return { org: n.org, path: p };
    return { group: n.ids, path: p };
  }
  const tree = build('');
  assert.equal(seen.size, Object.keys(nodes).length, 'no orphan nodes in the figure');
  return { tree, nodes };
}
const badges = (svg) => [...svg.matchAll(/<g class="badge-(yes|no)"><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].map((r) => ({ kind: r[1], x: +r[2], y: +r[3] }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const hookPic = svgOf(steps.hook.figure);
const [picMess, picSorted] = chains[0].items.map(svgOf);
const [picRanks, picCats, picSci] = chains[1].items.map(svgOf);
const [picProk, picProtist, picThree] = chains[2].items.map(svgOf);
const [picStep1, picStep2, picKey] = chains[3].items.map(svgOf);
const mapPic = svgOf(steps.summary.figure);
const picFive = svgOf(steps.summary.keyPoints[2]);
const keyFigures = figures.filter((f) => /class="(kq|kleaf|kgroup)"/.test(f.fig.svg));

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  assert.equal(lesson.minutes, 30);
  assert.ok(KL.nodeOrder.includes(ID), 'listed in the manifest');
  assert.equal(typeof W, 'function', 'widget registered');
  same(chains.map((c) => c.items.length), [2, 3, 3, 3]);
  assert.equal(blocks.length, 11);
  assert.equal(blocks[0].type, 'text');
  same(callouts.map((b) => b.kind), ['tip', 'myth', 'myth', 'model']);
  same(checks.map((c) => c.id), ['c-rank', 'c-split']);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(practice.length, 8);
  assert.equal(apply.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.equal(steps.review.cards.length, 9);
  assert.equal(lesson.videos.length, 4);
  same(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'en', 'en']);
  lesson.videos.forEach((v) => { assert.ok(v.url.startsWith('https://www.youtube.com/results?search_query='), 'a YouTube search link'); bi(v.title, 'video'); });
});

test('terms: the 12 terms are in SGK order and the 7 ranks match the model', () => {
  same(lesson.terms.map((t) => t.en), ['biological classification', 'taxonomic rank', 'kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species', 'scientific name', 'local name', 'dichotomous key']);
  same(lesson.terms.slice(2, 9).map((t) => t.vi), ['giới', 'ngành', 'lớp', 'bộ', 'họ', 'chi (giống)', 'loài']);
  same(lesson.terms.slice(2, 9).map((t) => t.en), M.RANKS.map((r) => r.en));
  same(lesson.terms.slice(2, 9).map((t) => t.vi), M.RANKS.map((r) => r.vi));
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim() && t.en.trim()); if (t.note) bi(t.note, 'term note'); });
  assert.match(lesson.terms.find((t) => t.en === 'kingdom').note.en, /largest/);
  assert.match(lesson.terms.find((t) => t.en === 'species').note.en, /smallest/);
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = [steps.hook].concat(checks, practice, apply).map((q) => q.id).filter(Boolean);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  same(qids, ['c-rank', 'c-split', 'p-order', 'p-kingdom', 'p-bacteria', 'p-error', 'p-whatif', 'p-split', 'p-related', 'p-count', 'a-names', 'a-walk', 'a-mushroom']);
  const tids = steps.explore.tasks.map((t) => t.id);
  same(tids, ['walk', 'three', 'vague', 'build']);
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
});

test('every string has both vi and en (lesson and model); `en` has no Vietnamese letters', () => {
  let pairs = 0;
  function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      if (typeof o.vi === 'string' && typeof o.en === 'string' && Object.keys(o).filter((k) => k !== 'vi' && k !== 'en').length === 0) {
        pairs++;
        assert.ok(o.vi.trim().length > 0, where + ' vi empty');
        assert.ok(o.en.trim().length > 0, where + ' en empty');
        assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
        return;
      }
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], where + '.' + k); });
  }
  walk(lesson, 'lesson');
  assert.ok(pairs > 150, 'checked ' + pairs + ' pairs');
  /* the model's own labels */
  let m = 0;
  [M.ORGANISMS, M.TRAITS, M.KINGDOMS, M.RANKS].forEach((list, i) => list.forEach((x) => {
    const where = ['organism', 'trait', 'kingdom', 'rank'][i] + ' ' + x.id;
    assert.ok(typeof x.vi === 'string' || x.short, where);
    const pairsHere = [];
    (function collect(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string' && typeof o.en === 'string') pairsHere.push(o); Object.keys(o).forEach((k) => { if (k !== 'traits') collect(o[k]); }); })(x);
    pairsHere.forEach((p) => { m++; assert.ok(p.vi.trim() && p.en.trim() && !VN.test(p.en), where + ' bilingual'); });
  }));
  Object.keys(M.TAXA).forEach((k) => { bi(M.TAXA[k], 'taxon ' + k); assert.equal(M.TAXA[k].path.length, 7); assert.equal(M.TAXA[k].viPath.length, 7); });
  assert.ok(m > 40, 'checked ' + m + ' model pairs');
  /* every mcq option and feedback */
  [steps.hook].concat(checks, practice, apply).forEach((q) => {
    bi(q.prompt, q.id || 'hook prompt');
    (q.options || []).forEach((o, i) => { bi(o.text, (q.id || 'hook') + ' option ' + i); if (q.id) bi(o.feedback, q.id + ' feedback ' + i); });
    if (q.id) bi(q.explain, q.id + ' explain');
  });
  bi(steps.hook.scenario, 'scenario'); bi(steps.hook.reveal, 'reveal'); bi(steps.explore.intro, 'intro'); bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'apply intro');
  steps.review.cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); });
  figures.forEach((f) => bi(f.fig.alt, f.where + ' alt'));
});

test('every drawing: labels come in vi + en pairs, no Vietnamese in en, every shape sits inside the picture', () => {
  assert.ok(figures.length >= 20, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg, vb = viewBox(s);
    const ls = labels(s);
    assert.equal(count(s, /<text[ >]/g), ls.reduce((a, l) => a + l.n, 0), where + ': every text is in a bi-svg label');
    ls.forEach((l) => {
      assert.ok(l.vi.trim().length > 0, where + ' empty label');
      if (l.en !== null) { assert.ok(l.en.trim().length > 0 && l.en !== l.vi, where + ' en label'); assert.ok(!VN.test(l.en), where + ' en has Vietnamese letters: ' + l.en); assert.equal(l.n, 2); }
      else assert.equal(l.n, 1);
      assert.ok(l.y > 0 && l.y < vb.h, where + ' label "' + l.vi + '" y inside');
      assert.ok(l.x >= 0 && l.x <= vb.w, where + ' label "' + l.vi + '" x inside');
    });
    [].concat(animals(s), orgs(s), faces(s)).forEach((a) => {
      assert.ok(a.x >= 10 && a.x <= vb.w - 10 && a.y >= 10 && a.y <= vb.h - 10, where + ' ' + a.cls + ' at ' + a.x + ',' + a.y + ' is inside ' + vb.w + 'x' + vb.h);
    });
  });
});

/* ================= 2. ranks ================= */
test('ranks: seven, largest first, in SGK order', () => {
  same(M.RANKS.map((r) => r.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  same(M.RANKS.map((r) => r.vi), ['giới', 'ngành', 'lớp', 'bộ', 'họ', 'chi (giống)', 'loài']);
  same(M.RANKS.map((r) => r.en), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  M.RANKS.forEach((r, i) => assert.equal(M.rankIndex(r.id), i));
  assert.equal(M.rankIndex('kingdom'), 0);
  assert.equal(M.rankIndex('species'), 6);
  assert.equal(M.rankIndex('nonsense'), -1);
  assert.equal(M.larger('order', 'family'), 'order');
  assert.equal(M.larger('family', 'order'), 'order');
  assert.equal(M.larger('species', 'genus'), 'genus');
  assert.equal(M.larger('kingdom', 'species'), 'kingdom');
  assert.equal(M.larger('class', 'class'), 'class');
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) assert.equal(M.larger(M.RANKS[j].id, M.RANKS[i].id), M.RANKS[i].id);
});

test('lion, tiger and house cat: classification and the rank they share', () => {
  same(M.TAXA.lion.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera leo']);
  same(M.TAXA.tiger.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera tigris']);
  same(M.TAXA.cat.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Felis', 'Felis catus']);
  same(M.TAXA.lion.viPath, ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Sư tử']);
  assert.equal(M.sharedRank('lion', 'tiger'), 'genus');
  assert.equal(M.sharedRank('tiger', 'lion'), 'genus');
  assert.equal(M.sharedRank('lion', 'cat'), 'family');
  assert.equal(M.sharedRank('tiger', 'cat'), 'family');
  assert.equal(M.sharedRank('cat', 'cat'), 'species');
  assert.equal(M.sharedRank('lion', 'lion'), 'species');
  /* the smaller the shared rank, the closer the relatives: lion is closer to tiger than to the cat */
  assert.ok(M.rankIndex(M.sharedRank('lion', 'tiger')) > M.rankIndex(M.sharedRank('lion', 'cat')));
  Object.keys(M.TAXA).forEach((k) => {
    const t = M.TAXA[k];
    assert.ok(M.isSciName(t.path[6]), k + ' scientific name is "Genus species": ' + t.path[6]);
    assert.equal(t.path[6].split(' ')[0], t.path[5], k + ': binomial starts with its genus');
    t.path.slice(0, 6).forEach((n) => assert.match(n, /^[A-Z][a-z]+$/, k + ': taxon name ' + n + ' is capitalised'));
  });
});

test('the five kingdoms: order, nuclei and cells', () => {
  same(M.KINGDOMS.map((k) => k.en), ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']);
  same(M.KINGDOMS.map((k) => k.vi), ['Khởi sinh', 'Nguyên sinh', 'Nấm', 'Thực vật', 'Động vật']);
  same(M.KINGDOMS.map((k) => k.nucleus), [false, true, true, true, true]);
  same(M.KINGDOMS.map((k) => k.cells), ['one', 'mostly-one', 'one-or-many', 'many', 'many']);
  M.KINGDOMS.forEach((k) => { bi(k.text, k.id + ' text'); bi(k.example, k.id + ' example'); assert.match(k.en, /^[A-Z][a-z]+$/); });
  assert.equal(M.KINGDOMS.filter((k) => !k.nucleus).length, 1, 'only Monera is prokaryotic');
  assert.match(M.KINGDOMS[0].text.en, /prokaryotic/);
  M.KINGDOMS.slice(1).forEach((k) => assert.match(k.text.en, /eukaryotic/));
  assert.match(M.KINGDOMS[3].text.en, /many-celled/);
  assert.match(M.KINGDOMS[4].text.en, /many-celled/);
});

test('scientific names are written "Genus species"', () => {
  assert.equal(M.sciName('panthera', 'Leo'), 'Panthera leo');
  assert.equal(M.sciName('PANTHERA', 'LEO'), 'Panthera leo');
  assert.equal(M.sciName(' felis ', ' catus '), 'Felis catus');
  assert.equal(M.sciName('Panthera', 'tigris'), 'Panthera tigris');
  ['Panthera leo', 'Panthera tigris', 'Felis catus', 'Channa striata'].forEach((n) => assert.equal(M.isSciName(n), true, n));
  ['panthera Leo', 'panthera leo', 'Panthera Leo', 'PANTHERA LEO', 'Panthera', 'Panthera  leo', 'Panthera leo ', 'Panthera leo tigris', '', 'lion'].forEach((n) => assert.equal(M.isSciName(n), false, JSON.stringify(n)));
});

/* ================= 3. animals and traits ================= */
test('the six animals have their real features', () => {
  same(M.ALL, SIX);
  same(M.ORGANISMS.map((o) => o.id), SIX);
  SIX.forEach((id) => {
    assert.equal(M.organism(id).id, id);
    REAL.forEach((t) => assert.equal(M.has(id, t), has(id, t), id + ' ' + t));
    assert.equal(M.organism(id).vi, SHORT[id][0]);
    assert.equal(M.organism(id).en, SHORT[id][1]);
    assert.equal(M.organism(id).full.vi, FULL[id][0]);
    assert.equal(M.organism(id).full.en, FULL[id][1]);
  });
  assert.equal(M.organism('dragon'), null);
  /* spelled out from biology */
  assert.equal(M.has('cat', 'fur'), true); assert.equal(M.has('cat', 'fourLegs'), true); assert.equal(M.has('cat', 'legs'), true);
  assert.equal(M.has('cat', 'feathers'), false); assert.equal(M.has('cat', 'wings'), false); assert.equal(M.has('cat', 'fins'), false);
  assert.equal(M.has('bird', 'feathers'), true); assert.equal(M.has('bird', 'wings'), true); assert.equal(M.has('bird', 'fur'), false);
  assert.equal(M.has('bird', 'fourLegs'), false, 'a bird has two legs, not four');
  assert.equal(M.has('butterfly', 'wings'), true); assert.equal(M.has('butterfly', 'feathers'), false); assert.equal(M.has('butterfly', 'sixLegs'), true);
  assert.equal(M.has('butterfly', 'fourLegs'), false); assert.equal(M.has('butterfly', 'fur'), false);
  assert.equal(M.has('frog', 'fur'), false); assert.equal(M.has('frog', 'fourLegs'), true); assert.equal(M.has('frog', 'wings'), false);
  assert.equal(M.has('fish', 'fins'), true); assert.equal(M.has('fish', 'legs'), false); assert.equal(M.has('fish', 'fourLegs'), false);
  assert.equal(M.has('worm', 'legs'), false); assert.equal(M.has('worm', 'fins'), false);
  REAL.forEach((t) => assert.equal(M.has('worm', t), false, 'an earthworm has none of: ' + t));
  /* only the fish has fins, only the cat has fur, only the bird has feathers */
  same(SIX.filter((o) => M.has(o, 'fins')), ['fish']);
  same(SIX.filter((o) => M.has(o, 'fur')), ['cat']);
  same(SIX.filter((o) => M.has(o, 'feathers')), ['bird']);
  /* a feature that implies another one: fourLegs / sixLegs / feathers / fur... all imply "legs" except fins */
  SIX.forEach((o) => { ['fourLegs', 'sixLegs'].forEach((t) => { if (M.has(o, t)) assert.ok(M.has(o, 'legs'), o + ' ' + t + ' implies legs'); }); });
  SIX.forEach((o) => assert.ok(!(M.has(o, 'fourLegs') && M.has(o, 'sixLegs')), o + ' cannot have both 4 and 6 legs'));
  SIX.forEach((o) => assert.ok(!(M.has(o, 'fins') && M.has(o, 'legs')), o + ': fins and legs (this class of animals)'));
  SIX.forEach((o) => { if (M.has(o, 'feathers')) assert.ok(M.has(o, 'wings'), 'feathers only on a winged animal here'); });
});

test('traits: seven real yes/no features, one vague, one mixed', () => {
  same(M.TRAITS.map((t) => t.id), ['legs', 'wings', 'feathers', 'fur', 'fins', 'fourLegs', 'sixLegs', 'big', 'wingsOrBig']);
  M.TRAITS.forEach((t) => { bi(t.short, t.id + ' short'); bi(t.ask, t.id + ' ask'); });
  REAL.forEach((id) => {
    const t = M.trait(id);
    bi(t.question, id + ' question'); bi(t.yes, id + ' yes'); bi(t.no, id + ' no');
    assert.equal(t.short.vi, QTEXT[id][0]);
    assert.equal(t.short.en, QTEXT[id][1]);
    assert.ok(!t.vague && !t.mixed);
  });
  assert.equal(M.trait('big').vague, true);
  assert.equal(M.trait('wingsOrBig').mixed, true);
  assert.equal(M.trait('nonsense'), null);
  assert.equal(M.has('cat', 'big'), undefined, 'a vague feature has no true/false answer');
  assert.equal(M.has('cat', 'wingsOrBig'), undefined);
  assert.equal(M.has('cat', 'nonsense'), undefined);
  assert.equal(M.has('nonsense', 'legs'), undefined);
});

/* ================= 4. the key ================= */
test('KEY: legs? yes -> wings? (feathers? bird | butterfly ; fur? cat | frog) ; no -> fins? fish | worm', () => {
  const K = JSON.parse(JSON.stringify(M.KEY));
  same(K, { q: 'legs',
    yes: { q: 'wings', yes: { q: 'feathers', yes: { org: 'bird' }, no: { org: 'butterfly' } }, no: { q: 'fur', yes: { org: 'cat' }, no: { org: 'frog' } } },
    no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } } });
  assert.equal(M.isKey(M.KEY), true);
  assert.equal(M.questions(M.KEY), 5);
  assert.equal(M.depth(M.KEY), 3);
  assert.equal(M.leaves(M.KEY).length, 6);
  same(sorted(M.organismsIn(M.KEY)), sorted(SIX));
  assert.equal(M.questions(M.KEY), SIX.length - 1, 'a binary tree with n leaves has n - 1 questions');
  const r = checkTree(M.KEY, {}, 'KEY');
  assert.equal(r.questions, 5);
  SIX.forEach((id) => {
    const f = M.follow(id);
    assert.equal(f.organism, id);
    same(f.answers, ANSWERS[id], id + ' answers');
  });
  assert.equal(M.nodeAt(M.KEY, '').q, 'legs');
  assert.equal(M.nodeAt(M.KEY, 'y').q, 'wings');
  assert.equal(M.nodeAt(M.KEY, 'yy').q, 'feathers');
  assert.equal(M.nodeAt(M.KEY, 'yyy').org, 'bird');
  assert.equal(M.nodeAt(M.KEY, 'yyn').org, 'butterfly');
  assert.equal(M.nodeAt(M.KEY, 'yn').q, 'fur');
  assert.equal(M.nodeAt(M.KEY, 'yny').org, 'cat');
  assert.equal(M.nodeAt(M.KEY, 'ynn').org, 'frog');
  assert.equal(M.nodeAt(M.KEY, 'ny').org, 'fish');
  assert.equal(M.nodeAt(M.KEY, 'nn').org, 'worm');
  assert.equal(M.nodeAt(M.KEY, 'nnn'), null);
});

test('identify: follows the answers; stops at a leaf; ignores non-boolean answers', () => {
  assert.equal(M.identify([true, false, true]).organism, 'cat');
  assert.equal(M.identify([true, false, true]).done, true);
  assert.equal(M.identify([true, false, true]).used, 3);
  assert.equal(M.identify([false, true]).organism, 'fish');
  assert.equal(M.identify([false, true]).used, 2);
  assert.equal(M.identify([false, false]).organism, 'worm');
  assert.equal(M.identify([true, true, true]).organism, 'bird');
  assert.equal(M.identify([true, true, false]).organism, 'butterfly');
  assert.equal(M.identify([true, false, false]).organism, 'frog');
  const r0 = M.identify([]);
  assert.equal(r0.done, false); assert.equal(r0.question, 'legs'); assert.equal(r0.used, 0); assert.equal(r0.organism, null);
  const r1 = M.identify([true]);
  assert.equal(r1.done, false); assert.equal(r1.question, 'wings');
  const r2 = M.identify([true, true]);
  assert.equal(r2.question, 'feathers');
  assert.equal(M.identify([true, false]).question, 'fur');
  assert.equal(M.identify([false]).question, 'fins');
  /* extra answers after a leaf are not used */
  assert.equal(M.identify([false, true, true, true]).organism, 'fish');
  assert.equal(M.identify([false, true, true, true]).used, 2);
  /* a non-boolean stops the walk */
  assert.equal(M.identify([true, 'x', true]).used, 1);
  assert.equal(M.identify(undefined).question, 'legs');
  SIX.forEach((id) => assert.equal(M.identify(ANSWERS[id]).organism, id, 'following the real answers of ' + id));
});

test('firstWrong: the wrong walk for the cat (yes, no, no) ends at the frog and points at "Fur?"', () => {
  assert.equal(M.identify([true, false, false]).organism, 'frog');
  assert.equal(M.firstWrong('cat', [true, false, false]), 2);
  assert.equal(M.nodeAt(M.KEY, 'yn').q, 'fur', 'question 2 on that path is the fur question');
  assert.equal(M.firstWrong('cat', [true, false, true]), -1);
  assert.equal(M.firstWrong('cat', [false]), 0, 'the cat has legs');
  assert.equal(M.firstWrong('worm', [true]), 0);
  assert.equal(M.firstWrong('frog', [true, true]), 1, 'a frog has no wings');
  assert.equal(M.firstWrong('bird', [true, true, false]), 2, 'a bird has feathers');
  assert.equal(M.firstWrong('butterfly', [true, true, true]), 2, 'a butterfly has no feathers');
  assert.equal(M.firstWrong('fish', [false, false]), 1);
  assert.equal(M.firstWrong('cat', []), -1);
  SIX.forEach((id) => assert.equal(M.firstWrong(id, ANSWERS[id]), -1, id));
});

test('splits and splitReason: one real feature, both parts non-empty (checked over all 63 groups)', () => {
  assert.equal(M.splitReason(M.ALL, 'big'), 'vague');
  assert.equal(M.splitReason(M.ALL, 'wingsOrBig'), 'mixed');
  assert.equal(M.splitReason(['cat', 'frog'], 'legs'), 'nosplit');
  assert.equal(M.splitReason(['cat', 'frog'], 'fourLegs'), 'nosplit');
  assert.equal(M.splitReason(['cat', 'frog'], 'fur'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'fins'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'wings'), 'nosplit');
  assert.equal(M.splitReason(['cat'], 'fur'), 'single');
  assert.equal(M.splitReason([], 'fur'), 'single');
  assert.equal(M.splitReason(M.ALL, 'nonsense'), 'vague');
  same(M.splits(M.ALL, 'legs'), { yes: ['cat', 'bird', 'frog', 'butterfly'], no: ['fish', 'worm'] });
  same(M.splits(M.ALL, 'wings'), { yes: ['bird', 'butterfly'], no: ['cat', 'fish', 'frog', 'worm'] });
  same(M.splits(['cat', 'bird', 'frog', 'butterfly'], 'fourLegs'), { yes: ['cat', 'frog'], no: ['bird', 'butterfly'] });
  assert.equal(M.splits(M.ALL, 'big'), null);
  assert.equal(M.splits(M.ALL, 'wingsOrBig'), null);
  let checked = 0;
  subsets(SIX).forEach((g) => {
    REAL.forEach((t) => {
      const yes = g.filter((o) => has(o, t)), no = g.filter((o) => !has(o, t));
      same(M.splits(g, t), { yes, no }, g + ' ' + t);
      const expect = g.length < 2 ? 'single' : (yes.length && no.length) ? null : 'nosplit';
      assert.equal(M.splitReason(g, t), expect, g + ' ' + t);
      assert.equal(M.isValidSplit(g, t), expect === null);
      checked++;
    });
    ['big', 'wingsOrBig'].forEach((t) => {
      assert.equal(M.splitReason(g, t), g.length < 2 ? 'single' : t === 'big' ? 'vague' : 'mixed', g + ' ' + t);
      assert.equal(M.isValidSplit(g, t), false);
    });
  });
  assert.equal(checked, 63 * 7);
});

test('isKey rejects broken keys', () => {
  const K = () => JSON.parse(JSON.stringify(M.KEY));
  assert.equal(M.isKey(K()), true);
  let k = K(); k.yes.yes.yes = { org: 'butterfly' }; k.yes.yes.no = { org: 'bird' };
  assert.equal(M.isKey(k), false, 'bird and butterfly swapped');
  k = K(); k.yes.yes.no = { org: 'bird' };
  assert.equal(M.isKey(k), false, 'bird twice, butterfly missing');
  k = K(); k.yes.yes = { org: 'bird' };
  assert.equal(M.isKey(k), true, 'a valid key for the five animals that remain (isKey does not demand all six)');
  assert.throws(() => checkTree(k, {}, 'five animals'), /exactly once/, 'but it is not a key for the six');
  k = K(); k.q = 'big';
  assert.equal(M.isKey(k), false, 'a vague root question');
  k = K(); k.q = 'wingsOrBig';
  assert.equal(M.isKey(k), false);
  k = K(); k.no = { q: 'wings', yes: { org: 'fish' }, no: { org: 'worm' } };
  assert.equal(M.isKey(k), false, 'wings do not split the fish from the worm');
  k = K(); k.yes.no = { group: ['cat', 'frog'] };
  assert.equal(M.isKey(k), false, 'an unfinished group');
  k = K(); delete k.no;
  assert.equal(M.isKey(k), false, 'a missing branch');
  k = K(); k.yes.no.yes = { org: 'dragon' };
  assert.equal(M.isKey(k), false, 'unknown animal');
  assert.equal(M.isKey({ org: 'cat' }), true, 'one animal is a (trivial) key');
  assert.equal(M.isKey(null), false);
  /* a different but valid key: split by four legs first */
  const alt = { q: 'legs', yes: { q: 'fourLegs', yes: { q: 'fur', yes: { org: 'cat' }, no: { org: 'frog' } }, no: { q: 'feathers', yes: { org: 'bird' }, no: { org: 'butterfly' } } }, no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } } };
  assert.equal(M.isKey(alt), true);
  checkTree(alt, {}, 'alt key');
});

test('building: legs, wings, feathers, fur, fins (always the first open group) gives KEY; every complete key has 5 questions', () => {
  let t = M.startBuild(M.ALL);
  same(t, { group: M.ALL });
  assert.equal(M.openPath(t), '');
  assert.equal(M.isComplete(t), false);
  ['legs', 'wings', 'feathers', 'fur', 'fins'].forEach((trait) => {
    const p = M.openPath(t);
    assert.notEqual(p, null);
    const r = M.applySplit(t, p, trait);
    assert.equal(r.reason, null, trait);
    t = r.tree;
  });
  assert.equal(M.isComplete(t), true);
  assert.equal(M.openPath(t), null);
  same(t, M.KEY);
  /* a refused split changes nothing */
  const start = M.startBuild(M.ALL);
  ['big', 'wingsOrBig'].forEach((tr) => { const r = M.applySplit(start, '', tr); assert.equal(r.reason, tr === 'big' ? 'vague' : 'mixed'); same(r.tree, start); });
  const afterLegs = M.applySplit(start, '', 'legs').tree;
  assert.equal(M.applySplit(afterLegs, 'y', 'legs').reason, 'nosplit');
  assert.equal(M.applySplit(afterLegs, 'n', 'wings').reason, 'nosplit');
  assert.equal(M.applySplit(afterLegs, 'yy', 'legs').reason, 'single', 'no group at that path');
  assert.equal(M.applySplit(M.KEY, '', 'legs').reason, 'single', 'a finished key has nothing to split');
  /* original tree is not mutated by a successful split */
  const copy = JSON.stringify(afterLegs);
  M.applySplit(afterLegs, 'y', 'wings');
  assert.equal(JSON.stringify(afterLegs), copy);
  /* all complete keys reachable by always splitting the first open group */
  let keys = 0;
  (function grow(tree) {
    const p = M.openPath(tree);
    if (p === null) {
      keys++;
      assert.equal(M.isKey(tree), true);
      assert.equal(M.questions(tree), 5);
      checkTree(JSON.parse(JSON.stringify(tree)), {}, 'built key ' + keys);
      return;
    }
    const group = M.organismsIn(M.nodeAt(tree, p));
    const valid = REAL.filter((tr) => { const y = group.filter((o) => has(o, tr)); return y.length > 0 && y.length < group.length; });
    const invalid = REAL.filter((tr) => !valid.includes(tr));
    assert.ok(valid.length > 0, 'every group can be split: ' + group);
    invalid.forEach((tr) => assert.equal(M.applySplit(tree, p, tr).reason, 'nosplit'));
    valid.forEach((tr) => grow(M.applySplit(tree, p, tr).tree));
  })(start);
  assert.ok(keys > 20, 'many different complete keys: ' + keys);
});

/* ================= 5. figures ================= */
test('hook figure: the six animals, then the "big ones" / "small ones" boxes', () => {
  const s = hookPic;
  same(animals(s).filter((a) => a.y < 100).map((a) => a.id), SIX);
  SIX.forEach((id) => { const a = animals(s).find((x) => x.id === id && x.y < 100); const l = labels(s).find((x) => x.vi === SHORT[id][0]); assert.ok(l, 'name ' + id); assert.equal(l.en, SHORT[id][1]); near(l.x, a.x, id + ' label under its animal'); });
  assert.equal(count(s, /stroke-dasharray="7 5"/g), 2, 'two dashed boxes');
  const big = label(s, 'con to'), small = label(s, 'con nhỏ');
  assert.equal(big.en, 'big ones'); assert.equal(small.en, 'small ones');
  const cat = animals(s).filter((a) => a.id === 'cat' && a.y > 100);
  assert.equal(cat.length, 1, 'a second cat stands between the boxes');
  assert.ok(cat[0].x > big.x && cat[0].x < small.x, 'the cat is between "big" and "small"');
  assert.equal(label(s, '?').vi, '?');
});

test('mess and sorted pictures: the same 10 living things, 2 fungi, 2 plants, 6 animals', () => {
  [picMess, picSorted].forEach((s, i) => {
    const a = animals(s), o = orgs(s);
    assert.equal(a.length + o.length, 10, 'picture ' + i + ' has 10 drawings');
    assert.equal(o.filter((x) => x.id === 'mushroom').length, 2, 'two fungi');
    assert.equal(o.filter((x) => x.id === 'plant').length, 2, 'two plants');
    assert.equal(a.length, 6);
    same(sorted(a.map((x) => x.id)), sorted(SIX), 'the six different animals');
    assert.equal(count(s, /class="animal /g), 6);
    assert.equal(count(s, /class="org /g), 4);
  });
  /* two different colours of mushroom and two different plants (one with a flower) */
  assert.equal(count(picMess, /#78716c/g) >= 1, true, 'a grey mushroom cap');
  assert.equal(count(picMess, /#ca8a04/g) >= 1, true, 'one plant has a flower');
  assert.ok(labels(picMess).some((l) => l.vi === '?'));
});

test('sorted picture: fungi box, plants box, animals box, each with its own members and label', () => {
  const s = picSorted;
  const boxes = [...s.matchAll(/<rect x="(\d+)" y="10" width="(\d+)" height="160" rx="14" fill="(#[0-9a-f]+)" stroke="(#[0-9a-f]+)"/g)].map((r) => ({ x1: +r[1], x2: +r[1] + +r[2] }));
  assert.equal(boxes.length, 3);
  const inBox = (b, x) => x > b.x1 && x < b.x2;
  const want = [{ ids: ['mushroom', 'mushroom'], vi: 'Nấm', en: 'Fungi' }, { ids: ['plant', 'plant'], vi: 'Thực vật', en: 'Plants' }, { ids: SIX, vi: 'Động vật', en: 'Animals' }];
  boxes.forEach((b, i) => {
    const mem = [].concat(animals(s), orgs(s)).filter((x) => inBox(b, x.x));
    same(sorted(mem.map((x) => x.id)), sorted(want[i].ids), 'box ' + i + ' members');
    const l = label(s, want[i].vi);
    assert.equal(l.en, want[i].en);
    assert.ok(inBox(b, l.x), 'label ' + want[i].vi + ' is under its own box');
    mem.forEach((x) => assert.ok(x.y > 10 && x.y < 170, 'inside box height'));
  });
  assert.ok(boxes[0].x2 <= boxes[1].x1 && boxes[1].x2 <= boxes[2].x1, 'boxes do not overlap');
  /* the alt says 2, 2, 6 */
  const alt = chains[0].items[1].alt;
  assert.match(alt.en, /Fungi 2, Plants 2, Animals 6/);
  assert.match(alt.vi, /Nấm có 2, Thực vật có 2, Động vật có 6/);
});

test('ranks picture: 7 nested boxes largest first, labelled with the lion\'s own ranks, lion face innermost', () => {
  const s = picRanks;
  const boxes = [...s.matchAll(/<g class="rank" data-rank="(\w+)"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
    .map((r) => ({ id: r[1], x: +r[2], y: +r[3], w: +r[4], h: +r[5] }));
  assert.equal(count(s, /class="rank"/g), 7);
  same(boxes.map((b) => b.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  for (let i = 1; i < 7; i++) {
    const o = boxes[i - 1], n = boxes[i];
    assert.ok(n.x > o.x && n.y > o.y && n.x + n.w < o.x + o.w && n.y + n.h < o.y + o.h, M.RANKS[i].id + ' sits strictly inside ' + M.RANKS[i - 1].id);
  }
  const vi = ['Giới Động vật', 'Ngành Dây sống', 'Lớp Động vật có vú', 'Bộ Ăn thịt', 'Họ Mèo', 'Giống Báo (Panthera)', 'Loài Sư tử'];
  const en = ['Kingdom Animalia', 'Phylum Chordata', 'Class Mammalia', 'Order Carnivora', 'Family Felidae', 'Genus Panthera', 'Species Panthera leo'];
  const ls = labels(s);
  assert.equal(ls.length, 7);
  ls.forEach((l, i) => {
    assert.equal(l.vi, vi[i]); assert.equal(l.en, en[i]);
    const b = boxes[i];
    assert.ok(l.x > b.x && l.x < b.x + b.w && l.y > b.y && l.y < b.y + 42, 'label ' + i + ' sits at the top of its own box');
    assert.equal(l.anchor, 'start');
  });
  const f = faces(s);
  assert.equal(f.length, 1); assert.equal(f[0].id, 'lion');
  const inner = boxes[6];
  assert.ok(f[0].x > inner.x && f[0].x < inner.x + inner.w && f[0].y > inner.y && f[0].y < inner.y + inner.h, 'the lion is inside the species box');
  /* every box has a different colour, so the nesting is readable */
  const fills = [...s.matchAll(/<g class="rank"[^>]*><rect[^>]* fill="(#[0-9a-f]+)"/g)].map((r) => r[1]);
  assert.equal(new Set(fills).size, 7);
});

test('lion / tiger / cat picture: faces, binomial names in italics, the genus and family brackets', () => {
  const s = picCats;
  const f = faces(s);
  same(f.map((x) => x.id), ['lion', 'tiger', 'cat']);
  const names = [['sư tử', 'lion'], ['hổ', 'tiger'], ['mèo nhà', 'house cat']], sci = ['Panthera leo', 'Panthera tigris', 'Felis catus'];
  f.forEach((face, i) => {
    const l = label(s, names[i][0]); assert.equal(l.en, names[i][1]); near(l.x, face.x, 'label under face ' + i);
    const n = label(s, sci[i]); assert.equal(n.en, null, 'a Latin name has no translation'); near(n.x, face.x, 'name under face ' + i);
    assert.ok(M.isSciName(n.vi), sci[i] + ' formatted as Genus species');
  });
  same(sci, f.map((x) => M.TAXA[x.id].path[6]), 'names match the model');
  const it = s.indexOf('<g font-style="italic">'), br = s.indexOf('<path d="M22,168');
  assert.ok(it > 0 && br > it, 'italic group exists');
  sci.forEach((n) => { const at = s.indexOf('>' + n + '<'); assert.ok(at > it && at < br, n + ' is inside the italic group'); });
  ['sư tử', 'hổ', 'mèo nhà'].forEach((v) => assert.ok(s.indexOf('>' + v + '<') < it, v + ' is not italic'));
  const b = brackets(s).sort((p, q) => p.y - q.y);
  assert.equal(b.length, 2);
  const [genus, family] = b;
  assert.ok(genus.x1 < f[0].x && f[0].x < genus.x2 && genus.x1 < f[1].x && f[1].x < genus.x2, 'the genus bracket covers lion and tiger');
  assert.ok(f[2].x > genus.x2, 'but not the house cat');
  f.forEach((x) => assert.ok(family.x1 < x.x && x.x < family.x2, 'the family bracket covers ' + x.id));
  const gl = label(s, 'cùng giống Panthera'), fl = label(s, 'cùng họ Mèo (Felidae)');
  assert.equal(gl.en, 'same genus Panthera'); assert.equal(fl.en, 'same family Felidae');
  assert.ok(gl.y > genus.y && gl.y < family.y, 'genus label under the genus bracket');
  assert.ok(fl.y > family.y, 'family label under the family bracket');
  assert.ok(gl.x > genus.x1 && gl.x < genus.x2);
  /* it agrees with the model: lion/tiger share a genus, all three share a family */
  assert.equal(M.sharedRank('lion', 'tiger'), 'genus'); assert.equal(M.sharedRank('lion', 'cat'), 'family');
});

test('scientific-name picture: genus first with a capital, species in lower case, labels under the right part', () => {
  const s = picSci;
  const g = [...s.matchAll(/<text( class="vi")? x="(-?[\d.]+)" text-anchor="(\w+)"[^>]*font-size="34">(\w+)<\/text>/g)].map((r) => ({ x: +r[2], anchor: r[3], t: r[4] }));
  same(g.map((x) => x.t), ['Panthera', 'leo']);
  assert.equal(g[0].anchor, 'end'); assert.equal(g[1].anchor, 'start');
  assert.match(g[0].t, /^[A-Z]/); assert.match(g[1].t, /^[a-z]+$/);
  assert.equal(M.isSciName(g[0].t + ' ' + g[1].t), true);
  assert.equal(g[0].t + ' ' + g[1].t, M.TAXA.lion.path[6]);
  assert.ok(g[0].x < g[1].x, 'the genus is written first');
  assert.ok(s.indexOf('<g font-style="italic">') < s.indexOf('>Panthera<'), 'in italics');
  const b = brackets(s).sort((p, q) => p.x1 - q.x1);
  assert.equal(b.length, 0, 'the two brackets are drawn as one path with two parts');
  const m = s.match(/d="M(\d+),112 L\d+,120 L(\d+),120 L\d+,112 M(\d+),112 L\d+,120 L(\d+),120 L\d+,112"/);
  assert.ok(m, 'two brackets');
  const genusB = { x1: +m[1], x2: +m[2] }, speciesB = { x1: +m[3], x2: +m[4] };
  assert.ok(genusB.x2 <= g[0].x && genusB.x1 < g[0].x - 100, 'the genus bracket sits under "Panthera"');
  assert.ok(speciesB.x1 >= g[1].x - 4, 'the species bracket sits under "leo"');
  const gl = [label(s, 'tên giống (chi)'), label(s, 'viết hoa chữ đầu')], sl = [label(s, 'tên loài'), label(s, 'viết thường')];
  same(gl.map((l) => l.en), ['genus name', 'capital first letter']);
  same(sl.map((l) => l.en), ['species name', 'lower case']);
  gl.forEach((l) => assert.ok(l.x > genusB.x1 && l.x < genusB.x2, l.vi + ' under the genus'));
  sl.forEach((l) => assert.ok(l.x > speciesB.x1 && l.x < speciesB.x2, l.vi + ' under the species'));
  const f = faces(s); assert.equal(f.length, 1); assert.equal(f[0].id, 'lion');
  assert.equal(label(s, 'Tên địa phương: sư tử').en, 'Local name: lion');
});

test('kingdom pictures: bacterium has no nucleus, the eukaryotes have one; labels under their drawings', () => {
  /* drawings: only the bacterium has no purple nucleus */
  const nucleus = '#a78bfa';
  const one = (s, id) => { const a = s.split('<g class="org org-' + id + '"')[1]; assert.ok(a, id); return a.split('</g>')[0]; };
  assert.equal(one(picProk, 'bacterium').includes(nucleus), false, 'a bacterium has no nucleus');
  assert.equal(one(picProk, 'cell').includes(nucleus), true, 'the cell on the right has a nucleus');
  assert.equal(one(picProtist, 'paramecium').includes(nucleus), true);
  assert.equal(one(picProtist, 'amoeba').includes(nucleus), true);
  /* prok: bacterium left of the dashed divider, labelled Monera; the other four on the right */
  const o = orgs(picProk), divider = 200;
  same(o.map((x) => x.id), ['bacterium', 'cell']);
  assert.ok(o[0].x < divider && o[1].x > divider);
  const mon = label(picProk, 'Khởi sinh'); assert.equal(mon.en, 'Monera'); near(mon.x, o[0].x);
  const sub = label(picProk, 'đơn bào, nhân sơ'); assert.equal(sub.en, 'one cell, prokaryotic'); near(sub.x, o[0].x);
  const rest = label(picProk, 'Bốn giới còn lại'); assert.equal(rest.en, 'The other four kingdoms'); near(rest.x, o[1].x);
  const eu = label(picProk, 'nhân thực'); assert.equal(eu.en, 'eukaryotic'); near(eu.x, o[1].x);
  /* the pointer to "nucleus" starts inside the cell's nucleus */
  const nu = label(picProk, 'nhân'); assert.equal(nu.en, 'nucleus');
  const pm = picProk.match(/<path d="M(\d+),(\d+) L(\d+),(\d+)" stroke="#6d28d9"/);
  assert.ok(pm, 'pointer line');
  const cell = o[1], nx = cell.x + 3 * cell.s, ny = cell.y - 2 * cell.s, nr = 8 * cell.s;
  assert.ok(Math.hypot(+pm[1] - nx, +pm[2] - ny) < nr, 'the pointer starts on the nucleus');
  assert.ok(Math.hypot(+pm[3] - nu.x, +pm[4] - nu.y) < 60, 'and ends near its label');
  /* protists: two single cells, each labelled */
  const p = orgs(picProtist);
  same(p.map((x) => x.id), ['paramecium', 'amoeba']);
  const l1 = label(picProtist, 'trùng giày'), l2 = label(picProtist, 'trùng biến hình');
  assert.equal(l1.en, 'paramecium'); assert.equal(l2.en, 'amoeba');
  near(l1.x, p[0].x); near(l2.x, p[1].x);
  const cap = label(picProtist, 'Nguyên sinh: phần lớn đơn bào'); assert.equal(cap.en, 'Protista: mostly one cell');
  /* fungi, plants, animals: cell counts */
  const t = [orgs(picThree).find((x) => x.id === 'mushroom'), orgs(picThree).find((x) => x.id === 'plant'), animals(picThree)[0]];
  assert.equal(animals(picThree).length, 1); assert.equal(animals(picThree)[0].id, 'cat');
  assert.equal(orgs(picThree).length, 2);
  [['Nấm', 'Fungi'], ['Thực vật', 'Plants'], ['Động vật', 'Animals']].forEach((n, i) => { const l = label(picThree, n[0]); assert.equal(l.en, n[1]); near(l.x, t[i].x, n[0] + ' under its drawing'); });
  const cellsUnder = (x) => labels(picThree).filter((l) => Math.abs(l.x - x) < 0.2 && /bào/.test(l.vi));
  same(cellsUnder(t[0].x).map((l) => l.vi), ['đơn bào', 'hoặc đa bào']);
  same(cellsUnder(t[0].x).map((l) => l.en), ['single-celled', 'or many-celled']);
  same(cellsUnder(t[1].x).map((l) => l.vi), ['đa bào']); same(cellsUnder(t[1].x).map((l) => l.en), ['many-celled']);
  same(cellsUnder(t[2].x).map((l) => l.vi), ['đa bào']); same(cellsUnder(t[2].x).map((l) => l.en), ['many-celled']);
});

test('five kingdoms picture: one drawing and one label per kingdom, in SGK order', () => {
  const s = picFive;
  const drawn = [].concat(orgs(s), animals(s)).sort((a, b) => a.at - b.at);
  same(drawn.map((d) => d.cls.split(/ (animal|org)-/).pop() || d.id), ['bacterium', 'paramecium', 'mushroom', 'plant', 'cat']);
  const ls = labels(s);
  same(ls.map((l) => l.vi), ['Khởi sinh', 'Nguyên sinh', 'Nấm', 'Thực vật', 'Động vật']);
  same(ls.map((l) => l.en), ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']);
  same(ls.map((l) => l.vi), M.KINGDOMS.map((k) => k.vi));
  ls.forEach((l, i) => { near(l.x, drawn[i].x, l.vi + ' label under its drawing'); assert.ok(l.y > drawn[i].y, 'label below the drawing'); });
  assert.ok(orgs(s).find((o) => o.id === 'plant') && s.includes('#fde047'), 'the plant has a flower');
});

test('map picture: 7 ranks (shrinking bars), 5 kingdoms, a one-question key, and the scientific name', () => {
  const s = mapPic;
  const bars = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="12" rx="5" fill="(#[0-9a-f]+)"/g)].map((r) => ({ x: +r[1], y: +r[2], w: +r[3] }));
  assert.equal(bars.length, M.RANKS.length);
  for (let i = 1; i < bars.length; i++) { assert.ok(bars[i].w < bars[i - 1].w, 'bars shrink from kingdom to species'); assert.ok(bars[i].y > bars[i - 1].y); near(bars[i].x + bars[i].w / 2, bars[0].x + bars[0].w / 2, 'bars are centred'); }
  const seven = label(s, '7 đơn vị phân loại'); assert.equal(seven.en, '7 ranks');
  const t1 = label(s, 'Giới → … → loài'); assert.equal(t1.en, 'Kingdom → … → species');
  const five = label(s, '5 giới'); assert.equal(five.en, '5 kingdoms');
  /* five little drawings, one per kingdom */
  const small = [].concat(orgs(s), animals(s)).filter((x) => x.s < 0.65 && x.y < 200 && x.x > 206).sort((a, b) => a.at - b.at);
  same(small.map((x) => x.cls.split(/ (animal|org)-/).pop()), ['bacterium', 'paramecium', 'mushroom', 'plant', 'cat']);
  assert.equal(label(s, 'Nấm là giới riêng').en, 'Fungi: own kingdom');
  /* mini key: "Wings?" with the bird on the yes branch and the fish on the no branch */
  const wl = label(s, 'Có cánh?'); assert.equal(wl.en, 'Wings?');
  const by = badges(s).filter((b) => b.y > 300 && b.y < 400);
  const yes = by.find((b) => b.kind === 'yes'), no = by.find((b) => b.kind === 'no');
  assert.ok(yes && no);
  const bird = animals(s).find((a) => a.id === 'bird'), fish = animals(s).find((a) => a.id === 'fish');
  near(yes.x, bird.x); near(no.x, fish.x);
  assert.equal(M.has('bird', 'wings'), true); assert.equal(M.has('fish', 'wings'), false);
  assert.ok(yes.x < no.x, 'yes is on the left');
  const sci = label(s, 'Panthera leo'); assert.equal(sci.en, null);
  assert.ok(s.indexOf('<g font-style="italic">') < s.indexOf('>Panthera leo<'), 'scientific name in italics');
  const lion = faces(s); assert.equal(lion.length, 1); assert.equal(lion[0].id, 'lion'); near(lion[0].x, sci.x);
  assert.equal(label(s, 'tên giống + tên loài').en, 'genus + species');
  assert.equal(label(s, 'mỗi bước tách đôi').en, 'split in two each step');
  /* the numbers in the labels agree with the model */
  assert.equal(M.RANKS.length, 7); assert.equal(M.KINGDOMS.length, 5);
});

/* ================= 6. the key figures ================= */
test('there are key figures in the why step, the summary, the what-if question and the apply step', () => {
  const where = keyFigures.map((f) => f.where);
  assert.ok(where.some((w) => /why\.blocks\.7/.test(w)), 'why chain');
  assert.ok(where.some((w) => /summary\.keyPoints/.test(w)), 'summary key point');
  assert.ok(where.some((w) => /practice\.questions\.4\.figure/.test(w)), 'what-if question');
  assert.ok(where.some((w) => /apply\.figure/.test(w)), 'apply figure');
  assert.equal(keyFigures.length, 6, 'step 1, step 2, and the full key four times');
  assert.equal(new Set(keyFigures.map((f) => f.fig.svg)).size, 3);
});

test('step 1 figure: one question "Legs?" splits the six into two groups', () => {
  const { tree, nodes } = parseKey(picStep1);
  assert.equal(count(picStep1, /class="kq"/g), 1);
  assert.equal(count(picStep1, /class="kgroup"/g), 2);
  assert.equal(count(picStep1, /class="kleaf"/g), 0);
  assert.equal(tree.q, 'legs');
  same(sorted(tree.yes.group), sorted(['cat', 'bird', 'frog', 'butterfly']));
  same(sorted(tree.no.group), sorted(['fish', 'worm']));
  checkTree(tree, { groups: true }, 'step 1');
  assert.equal(nodes[''].vi, 'Có chân?'); assert.equal(nodes[''].en, 'Legs?');
  assert.equal(count(picStep1, /<g class="badge-yes">/g), 2, 'one on the branch, one in the legend');
  assert.equal(count(picStep1, /<g class="badge-no">/g), 2);
});

test('step 2 figure: three questions, groups [bird, butterfly], [cat, frog] and leaves fish and worm', () => {
  const { tree, nodes } = parseKey(picStep2);
  assert.equal(count(picStep2, /class="kq"/g), 3);
  assert.equal(count(picStep2, /class="kgroup"/g), 2);
  assert.equal(count(picStep2, /class="kleaf"/g), 2);
  assert.equal(tree.q, 'legs'); assert.equal(tree.yes.q, 'wings'); assert.equal(tree.no.q, 'fins');
  same(sorted(tree.yes.yes.group), ['bird', 'butterfly']);
  same(sorted(tree.yes.no.group), ['cat', 'frog']);
  assert.equal(tree.no.yes.org, 'fish'); assert.equal(tree.no.no.org, 'worm');
  checkTree(tree, { groups: true }, 'step 2');
  assert.equal(nodes['y'].vi, 'Có cánh?'); assert.equal(nodes['n'].vi, 'Có vây?');
});

test('full key figure: 5 questions, 6 leaves, 5 yes and 5 no branch marks (plus the legend), no groups', () => {
  const s = picKey, { tree, nodes } = parseKey(s);
  assert.equal(count(s, /class="kq"/g), 5);
  assert.equal(count(s, /class="kleaf"/g), 6);
  assert.equal(count(s, /class="kgroup"/g), 0);
  assert.equal(count(s, /<g class="badge-yes">/g), 5 + 1, '5 branch marks + 1 legend mark');
  assert.equal(count(s, /<g class="badge-no">/g), 5 + 1);
  assert.equal(badges(s).filter((b) => b.y > 30).filter((b) => b.kind === 'yes').length, 5);
  assert.equal(badges(s).filter((b) => b.y > 30).filter((b) => b.kind === 'no').length, 5);
  checkTree(tree, {}, 'full key figure');
});

test('every key figure is a binary tree with the right questions, one animal per leaf, leaves on one row, names correct', () => {
  keyFigures.forEach(({ where, fig }) => {
    const s = fig.svg, { tree, nodes } = parseKey(s);
    const full = !/class="kgroup"/.test(s);
    checkTree(JSON.parse(JSON.stringify(tree)), { groups: !full }, where);
    const vb = viewBox(s);
    /* question text: the label agrees with the feature of the node */
    Object.keys(nodes).forEach((p) => {
      const n = nodes[p];
      if (n.kind === 'q') {
        assert.equal(n.vi, QTEXT[n.q][0], where + ' question label vi'); assert.equal(n.en, QTEXT[n.q][1], where + ' question label en');
        assert.ok(n.x - n.w / 2 >= 0 && n.x + n.w / 2 <= vb.w, where + ' pill inside');
        /* a question sits above the middle of the animals below it */
        const below = [];
        (function collect(q) { const nd = nodes[q]; if (nd.kind === 'q') { collect(q + 'y'); collect(q + 'n'); } else if (nd.kind === 'org') below.push(nd.x); else nd.xs.forEach((x) => below.push(x)); })(p);
        near(n.x, (Math.min(...below) + Math.max(...below)) / 2, where + ' question "' + p + '" centred above its animals', 1.5);
        /* a deeper question is lower */
        if (p) assert.ok(n.y > nodes[p.slice(0, -1)].y, where + ' child question below its parent');
      } else if (n.kind === 'org') {
        const names = n.texts.filter((t) => t.cls === 'vi' || !t.cls).map((t) => t.t), en = n.texts.filter((t) => t.cls === 'en').map((t) => t.t);
        same(names, [SHORT[n.org][0]], where + ' leaf name'); same(en, [SHORT[n.org][1]], where + ' leaf name en');
        n.texts.filter((t) => t.cls === 'en').forEach((t) => assert.ok(t.t.length * t.size * 0.54 <= n.boxW, where + ' "' + t.t + '" fits in its box'));
      } else {
        n.ids.forEach((id, i) => { assert.equal(n.vi[i], SHORT[id][0], where + ' group name'); assert.equal(n.en[i], SHORT[id][1]); });
      }
    });
    /* all leaves/groups on one row */
    const ys = new Set(Object.values(nodes).filter((n) => n.kind === 'org').map((n) => n.y));
    assert.ok(ys.size <= 1, where + ' leaves on one row');
    /* pills at the same height do not overlap */
    const pills = Object.values(nodes).filter((n) => n.kind === 'q');
    pills.forEach((a) => pills.forEach((b) => { if (a !== b && Math.abs(a.y - b.y) < 1) assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2, where + ' pills do not overlap'); }));
    /* branch marks: a yes mark on every "yes" child, a no mark on every "no" child, at the child's x */
    const centre = (p) => { const n = nodes[p]; return n.kind === 'q' ? n.x : n.kind === 'org' ? n.x : (Math.min(...n.xs) + Math.max(...n.xs)) / 2; };
    const marks = badges(s).filter((b) => b.y > 30);
    const children = Object.keys(nodes).filter((p) => p.length > 0);
    assert.equal(marks.length, children.length, where + ': one mark per branch');
    children.forEach((p) => {
      const kind = p.endsWith('y') ? 'yes' : 'no';
      assert.ok(marks.some((m) => m.kind === kind && Math.abs(m.x - centre(p)) < 0.3), where + ': ' + kind + ' mark at path ' + p);
    });
    /* yes branch is on the left of its sibling */
    Object.keys(nodes).filter((p) => nodes[p].kind === 'q').forEach((p) => assert.ok(centre(p + 'y') < centre(p + 'n'), where + ' yes is left of no at "' + p + '"'));
  });
});

test('the picture of the full key uses all six animals with the right drawings (legs, wings, fins, fur)', () => {
  const s = picKey;
  const a = animals(s);
  same(sorted(a.map((x) => x.id)), sorted(SIX));
  const draw = (id) => D.animal(id, 0, 0, 1);
  /* the cat: four leg rectangles, fur strokes, whiskers; the others have no fur strokes */
  assert.equal(count(draw('cat'), /<rect x="-?\d+" y="4" width="6" height="19"/g), 4, 'a cat has four legs');
  assert.ok(draw('cat').includes('#c2410c'), 'the cat has fur strokes');
  ['bird', 'fish', 'frog', 'butterfly', 'worm'].forEach((id) => assert.ok(!draw(id).includes('#c2410c') || id === 'fish', id + ' has no fur strokes (fish scales are the same orange)'));
  /* the butterfly: three pairs of legs = six legs, and four wings */
  const legsGroup = draw('butterfly').match(/<g stroke="#1e293b" stroke-width="1.7" stroke-linecap="round">(.*?)<\/g>/)[1];
  assert.equal(count(legsGroup, /M/g), 6, 'a butterfly has six legs');
  assert.equal(count(draw('butterfly'), /<ellipse[^>]*transform="rotate/g) + count(draw('butterfly'), /<ellipse cx="-?10" cy="10"/g), 4, 'four wings');
  /* the bird: two legs (two legs, each with a foot), a beak, a wing */
  const birdLegs = draw('bird').match(/<path d="(M-3,10[^"]*)" stroke="#b45309"/)[1];
  assert.equal(count(birdLegs, /M/g), 4, 'two legs, each with a foot line');
  assert.equal(count(birdLegs, /L-?\d+,22 M|L-?\d+,22$/g) >= 2, true);
  assert.ok(draw('bird').includes('#f59e0b'), 'a beak');
  /* the fish: fins (tail, back fin, belly fin, side fin) and no legs */
  assert.ok(count(draw('fish'), /<path d="M[^"]*" fill="#(?:ea580c|f97316|fdba74)"/g) >= 4, 'the fish has four fins');
  assert.equal(count(draw('fish'), /<rect/g), 0, 'a fish has no leg rectangles');
  /* the worm: a single tube, no legs, no fins, no eyes, no wings */
  const worm = draw('worm');
  assert.equal(count(worm, /<(rect|ellipse|circle)/g), 0, 'an earthworm is only a tube');
  assert.equal(count(worm, /<path/g), 4);
  /* the frog: legs and no fur and no wings */
  assert.ok(!draw('frog').includes('#c2410c'));
  assert.ok(count(draw('frog'), /stroke-linecap="round"/g) >= 2, 'the frog has legs');
  /* the animals in a leaf of the key are drawn with these exact drawings */
  a.forEach((x) => assert.ok(s.includes(D.animal(x.id, x.x, x.y, x.s)), x.id + ' drawn by the model'));
});

test('walk figure for each key figure is wired to the same tree as the model KEY', () => {
  const { tree } = parseKey(D.keySvg(M.KEY, { legend: true }));
  assert.equal(JSON.stringify(tree), JSON.stringify(parseKey(picKey).tree));
  /* keySvg with a path / reached / wrong options */
  const walked = D.keySvg(M.KEY, { path: 'yn', current: 'yn', legend: true });
  assert.equal(count(walked, /stroke="#2563eb" stroke-width="5"/g) > 0, true, 'walked branches are blue');
  assert.equal(parseKey(walked).nodes['yn'].fill, '#fde68a', 'the question being asked is highlighted');
  assert.equal(parseKey(walked).nodes['y'].fill, '#e0e7ff');
  const ok = parseKey(D.keySvg(M.KEY, { path: 'yny', reached: 'yny', wrong: false })).nodes['yny'];
  assert.equal(ok.stroke, '#2563eb'); assert.equal(ok.strokeW, 4); assert.equal(ok.org, 'cat');
  const bad = parseKey(D.keySvg(M.KEY, { path: 'ynn', reached: 'ynn', wrong: true })).nodes['ynn'];
  assert.equal(bad.stroke, '#dc2626'); assert.equal(bad.strokeW, 4); assert.equal(bad.org, 'frog');
  const none = parseKey(D.keySvg(M.KEY, {})).nodes['yny'];
  assert.equal(none.stroke, '#cbd5e1'); assert.equal(none.strokeW, 2);
  assert.equal(count(D.keySvg(M.KEY, {}), /<g class="badge-yes">/g), 5, 'no legend unless asked');
  /* a partial key: group in focus */
  const part = parseKey(D.keySvg(M.applySplit(M.startBuild(M.ALL), '', 'legs').tree, { focus: 'y' }));
  assert.equal(part.nodes['y'].strokeW, 4); assert.equal(part.nodes['n'].strokeW, 2);
  assert.equal(count(D.keySvg(M.startBuild(M.ALL), {}), /class="kgroup"/g), 1);
  assert.equal(count(D.keySvg({ org: 'cat' }, {}), /class="kleaf"/g), 1);
});

/* ================= 7. ranks in the right order everywhere they are listed ================= */
const RANK_VI = [['kingdom', /giới/], ['phylum', /ngành/], ['class', /lớp/], ['order', /bộ/], ['family', /họ/], ['genus', /chi|giống(?! nhau)/], ['species', /loài/]];
const RANK_EN = [['kingdom', /kingdom/], ['phylum', /phylum/], ['class', /class/], ['order', /order/], ['family', /family/], ['genus', /genus/], ['species', /species/]];
function rankTokens(str, table) {
  const found = [];
  table.forEach(([id, re], i) => {
    const m = new RegExp('(?<![\\p{L}])(?:' + re.source + ')(?![\\p{L}])', 'iu').exec(str);
    if (m) found.push({ id, i, at: m.index });
  });
  return found;
}
/* every position of each rank word: the ranks named must be readable in canonical order (a word such as "loài" may also appear earlier in ordinary use) */
function inOrder(str, table) {
  const pos = table.map(([id, re]) => ({ id, at: [...str.matchAll(new RegExp('(?<![\\p{L}])(?:' + re.source + ')(?![\\p{L}])', 'giu'))].map((m) => m.index) })).filter((x) => x.at.length);
  let last = -1;
  for (const p of pos) { const next = p.at.find((a) => a > last); if (next === undefined) return false; last = next; }
  return true;
}
function collectStrings(root, skipSvg) {
  const out = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { out.push({ where, vi: o.vi, en: o.en }); return; }
    Object.keys(o).forEach((k) => { if (!(skipSvg && k === 'svg')) walk(o[k], where + '.' + k); });
  })(root, '');
  return out;
}
test('ranks listed in text always appear largest first (any string that names 5 or more ranks)', () => {
  const strs = collectStrings(lesson, true);
  let lists = 0;
  strs.forEach((s) => {
    [['vi', RANK_VI], ['en', RANK_EN]].forEach(([lang, table]) => {
      const f = rankTokens(s[lang], table);
      if (f.length >= 5) {
        lists++;
        assert.ok(inOrder(s[lang], table), s.where + ' (' + lang + '): ranks not listed from kingdom to species: ' + s[lang]);
      }
    });
  });
  assert.ok(lists >= 14, 'found ' + lists + ' lists of ranks in the text');
  /* the picture alt texts and the ranks term note too */
  assert.match(lesson.terms[1].note.vi, /giới, ngành, lớp, bộ, họ, chi \(giống\), loài/);
  assert.match(lesson.terms[1].note.en, /kingdom, phylum, class, order, family, genus, species/);
});

test('ranks in the pictures: the labels read kingdom ... species from the outside in', () => {
  const vi = [].concat(labels(picRanks).map((l) => l.vi)).join(' | '), en = labels(picRanks).map((l) => l.en).join(' | ');
  same(rankTokens(vi, RANK_VI).map((x) => x.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  same(rankTokens(en, RANK_EN).map((x) => x.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  ['vi', 'en'].forEach((lang, k) => {
    const f = rankTokens(k ? en : vi, k ? RANK_EN : RANK_VI);
    same(f.map((x) => x.at), f.map((x) => x.at).slice().sort((a, b) => a - b));
  });
  /* the model's own list too */
  const ranks = M.RANKS.map((r) => r.id);
  same(ranks, RANK_EN.map((r) => r[0]));
  /* the map and key points say the same */
  assert.match(steps.summary.keyPoints[1].text.vi, /Giới, ngành, lớp, bộ, họ, chi \(giống\), loài: từ lớn đến nhỏ/);
  assert.match(steps.summary.keyPoints[1].text.en, /Kingdom, phylum, class, order, family, genus, species: largest to smallest/);
  /* the review card, the order question and the explain texts */
  const card = steps.review.cards.find((c) => c.id === 'ranks');
  assert.match(card.back.vi, /^Giới, ngành, lớp, bộ, họ, chi \(giống\), loài\.$/);
  assert.match(card.back.en, /^Kingdom, phylum, class, order, family, genus, species\.$/);
  assert.match(card.front.vi, /từ lớn đến nhỏ/); assert.match(card.front.en, /largest to smallest/);
});

/* ================= 8. questions ================= */
const expectedMcq = {   // question id -> English text of the one right option
  'c-rank': 'The order contains the family',
  'c-split': 'Fins or no fins?',
  'p-bacteria': 'Monera',
  'p-error': 'Capitals swapped: it should be “Panthera leo”',
  'p-whatif': 'The butterfly box: add a question',
  'p-split': 'Fur or no fur?',
  'p-related': 'The tiger: same genus Panthera',
  'a-names': 'One shared scientific name',
  'a-walk': 'The cat box',
  'a-mushroom': 'Fungi'
};
test('single-choice questions: exactly one correct option, three options, no distractor equals the correct answer', () => {
  const all = checks.concat(practice, apply).filter((q) => q.type === 'mcq');
  same(all.map((q) => q.id).sort(), Object.keys(expectedMcq).sort());
  all.forEach((q) => {
    assert.equal(q.options.length, 3, q.id + ' has 3 options');
    const right = q.options.filter((o) => o.correct === true);
    assert.equal(right.length, 1, q.id + ' exactly one correct');
    assert.equal(right[0].text.en, expectedMcq[q.id], q.id + ' the right option');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(o.text.vi, right[0].text.vi, q.id + ' distractor equals the answer (vi)');
      assert.notEqual(o.text.en, right[0].text.en, q.id + ' distractor equals the answer (en)');
      assert.ok(o.feedback.vi.trim() && o.feedback.en.trim(), q.id + ' a wrong option explains why');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, 3, q.id + ' options differ');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3);
    assert.ok(right[0].feedback.en.trim(), q.id + ' the right option has feedback');
  });
  /* the hook has an index answer */
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1);
  assert.match(steps.hook.options[1].text.en, /depends on what you compare with/);
  assert.equal(new Set(steps.hook.options.map((o) => o.text.en)).size, 3);
});

test('the answers agree with the biology and the model', () => {
  /* c-rank: the order contains the family */
  assert.equal(M.larger('order', 'family'), 'order');
  /* c-split: of the carp and earthworm, only fins splits them (wings do not; "bigger" is vague) */
  const valid = (g) => REAL.filter((t) => { const y = g.filter((o) => has(o, t)); return y.length && y.length < g.length; });
  same(valid(['fish', 'worm']), ['fins'], 'only fins split a carp from an earthworm');
  assert.ok(valid(['fish', 'worm']).includes('fins'));
  assert.ok(!valid(['fish', 'worm']).includes('wings'), 'neither has wings');
  assert.equal(M.splitReason(['fish', 'worm'], 'fins'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'wings'), 'nosplit');
  assert.equal(M.splitReason(['fish', 'worm'], 'big'), 'vague');
  /* p-split: cat and frog: fur splits, four legs does not */
  assert.equal(M.splitReason(['cat', 'frog'], 'fur'), null);
  assert.equal(M.splitReason(['cat', 'frog'], 'fourLegs'), 'nosplit');
  assert.equal(has('cat', 'fourLegs') && has('frog', 'fourLegs'), true, 'both have 4 legs');
  /* p-bacteria: the only prokaryotic kingdom is Monera */
  assert.equal(M.KINGDOMS.find((k) => !k.nucleus).en, 'Monera');
  /* p-error: the right spelling */
  assert.equal(M.sciName('panthera', 'Leo'), 'Panthera leo');
  const err = byId(practice, 'p-error');
  assert.match(err.prompt.vi, /“panthera Leo”/); assert.match(err.prompt.en, /“panthera Leo”/);
  assert.equal(M.isSciName('panthera Leo'), false);
  assert.match(err.options.find((o) => o.correct).text.en, /“Panthera leo”/);
  assert.equal(M.isSciName('Panthera leo'), true);
  /* p-whatif: a dragonfly (legs, wings, no feathers) is sent to the butterfly box */
  const dragonfly = { legs: true, wings: true, feathers: false, fur: false };
  let n = M.KEY;
  while (n.q) n = dragonfly[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'butterfly');
  const wi = byId(practice, 'p-whatif');
  assert.match(wi.prompt.en, /6 legs, 4 wings, no feathers/);
  assert.equal(wi.figure.svg, picKey);
  /* p-related: the lion shares a genus with the tiger, only the family with the cat */
  assert.ok(M.rankIndex(M.sharedRank('lion', 'tiger')) > M.rankIndex(M.sharedRank('lion', 'cat')));
  assert.equal(M.TAXA.lion.path[5], M.TAXA.tiger.path[5]);
  assert.notEqual(M.TAXA.lion.path[5], M.TAXA.cat.path[5]);
  assert.match(byId(practice, 'p-related').prompt.en, /Panthera leo.*Panthera tigris.*Felis catus/);
  /* a-walk: 4 legs, no wings, fur -> the cat box */
  const dog = { legs: true, wings: false, fur: true };
  n = M.KEY; while (n.q) n = dog[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'cat');
  const frogFeatures = { legs: true, wings: false, fur: false };
  n = M.KEY; while (n.q) n = frogFeatures[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'frog');
  /* a-mushroom: fungi have no chlorophyll, so they are not plants; shiitake is a fungus */
  assert.equal(M.KINGDOMS[2].en, 'Fungi');
  assert.match(byId(apply, 'a-mushroom').options.find((o) => o.correct).feedback.en, /no chlorophyll/);
  /* a-names: Channa striata is a proper binomial and the snakehead's name */
  assert.match(byId(apply, 'a-names').options.find((o) => o.correct).feedback.en, /Channa striata/);
  assert.equal(M.isSciName('Channa striata'), true);
});

test('p-order: the six ranks from phylum to species, in order, matching the model', () => {
  const q = byId(practice, 'p-order');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), ['phylum', 'class', 'order', 'family', 'genus', 'species']);
  same(q.items.map((i) => i.text.vi), ['ngành', 'lớp', 'bộ', 'họ', 'chi (giống)', 'loài']);
  same(q.items.map((i) => i.text.en), M.RANKS.slice(1).map((r) => r.en));
  same(q.items.map((i) => i.text.vi), M.RANKS.slice(1).map((r) => r.vi));
  assert.ok(q.items.length >= 3 && q.items.length <= 6);
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, q.items.length);
  assert.ok(q.prompt.en.includes('largest to smallest'));
  assert.match(q.explain.vi, /giới, ngành, lớp, bộ, họ, chi \(giống\), loài/);
  assert.match(q.explain.en, /kingdom, phylum, class, order, family, genus, species/);
});

test('p-kingdom: every living thing goes to its real kingdom', () => {
  const q = byId(practice, 'p-kingdom');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['fungi', 'plantae', 'animalia']);
  same(q.buckets.map((b) => b.label.en), ['Fungi', 'Plantae', 'Animalia']);
  same(q.buckets.map((b) => b.id), M.KINGDOMS.slice(2).map((k) => k.id));
  const truth = { 'straw mushroom': 'fungi', 'baker\'s yeast': 'fungi', 'green mould on old bread': 'fungi', moss: 'plantae', 'rice plant': 'plantae', snail: 'animalia', earthworm: 'animalia' };
  assert.equal(q.items.length, 7);
  q.items.forEach((it) => {
    assert.equal(it.bucket, truth[it.text.en], it.text.en);
    assert.ok(q.buckets.some((b) => b.id === it.bucket));
    bi(it.feedback, it.text.en + ' feedback');
  });
  same(sorted(q.items.map((i) => i.text.en)), sorted(Object.keys(truth)));
  q.buckets.forEach((b) => assert.ok(q.items.some((i) => i.bucket === b.id), b.id + ' bucket is not empty'));
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, q.items.length);
  assert.equal(q.items.filter((i) => i.bucket === 'fungi').length, 3, 'more than one fungus that is not a mushroom cap');
});

test('p-count: 5 questions for 6 animals (distractors 6 and 3 are the number of animals and the depth)', () => {
  const q = byId(practice, 'p-count');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 5);
  assert.equal(q.tolerance, 0);
  assert.equal(q.answer, M.questions(M.KEY));
  assert.equal(q.answer, SIX.length - 1);
  same(q.commonErrors.map((c) => c.value), [6, 3]);
  q.commonErrors.forEach((c) => { assert.notEqual(c.value, q.answer, 'a common error is not the answer'); bi(c.feedback, 'common error ' + c.value); });
  assert.equal(q.commonErrors[0].value, SIX.length, '6 = number of animals');
  assert.equal(q.commonErrors[1].value, M.depth(M.KEY), '3 = the longest path');
  assert.match(q.explain.vi, /6 − 1 = 5/); assert.match(q.explain.en, /6 − 1 = 5/);
  bi(q.wrongFeedback, 'wrong feedback');
  /* the "5" is what the figures say: 6 con vật cần 5 câu hỏi */
  assert.match(chains[3].items[2].text.vi, /6 con vật cần 5 câu hỏi/);
  assert.match(chains[3].items[2].text.en, /6 animals need 5 questions/);
  /* the lesson's own numbers: the key in the figure has 5 questions */
  assert.equal(count(picKey, /class="kq"/g), q.answer);
});

test('texts say what the model says: names, numbers and facts', () => {
  const t = (b) => b.text;
  /* Whittaker 1969, two kingdoms before, three domains today */
  const model = callouts[3].text;
  assert.match(model.en, /Whittaker/); assert.match(model.en, /1969/); assert.match(model.vi, /1969/);
  assert.match(model.en, /two: plants and animals/); assert.match(model.en, /three domains/);
  /* the mushroom myth: fungi are their own kingdom, with no chlorophyll */
  assert.equal(callouts[1].kind, 'myth');
  assert.match(callouts[1].text.en, /Fungi have no green chlorophyll/); assert.match(callouts[1].text.en, /kingdom of their own/);
  /* the other myth: vague questions refused */
  assert.match(callouts[2].text.en, /Big or small\?/); assert.match(callouts[2].text.en, /Wings, or big\?/);
  /* chi = giống */
  assert.match(callouts[0].text.vi, /chi.*giống/); assert.match(callouts[0].text.en, /italics/);
  /* the cat family contains the lion, tiger, cat; the order contains the dogs and bears too */
  assert.match(byId(checks, 'c-rank').options[1].feedback.en, /dog family/);
  /* c-split feedback */
  assert.match(byId(checks, 'c-split').options.find((o) => o.correct).feedback.en, /carp has fins and the earthworm does not/);
  assert.match(byId(checks, 'c-split').options[2].feedback.en, /Neither has wings/);
  /* the kingdoms text in the why step */
  assert.match(chains[2].items[0].text.en, /Monera.*single-celled, prokaryotic/);
  assert.match(chains[2].items[0].text.en, /other four kingdoms are all eukaryotic/);
  assert.match(chains[2].items[1].text.en, /Protista.*mostly single-celled, eukaryotic/);
  assert.match(chains[2].items[2].text.en, /Fungi.*single-celled and many-celled/);
  assert.match(chains[2].items[2].text.en, /Plantae.*Animalia.*many-celled/);
  /* the cat, lion, tiger */
  assert.match(chains[1].items[1].text.en, /lion and tiger share the genus Panthera/);
  /* key alt text names the same tree as KEY */
  const alt = chains[3].items[2].alt;
  assert.match(alt.en, /Legs\? No: fins\? Yes is the fish, no is the earthworm\. Legs: wings\? With wings: feathers\? Yes is the bird, no is the butterfly\. No wings: fur\? Yes is the cat, no is the frog\./);
  assert.match(alt.vi, /Có chân\? Không: có vây\? Có là cá, không là giun đất\. Có chân: có cánh\? Có cánh: có lông vũ\? Có là chim, không là bướm\. Không cánh: có lông mao\? Có là mèo, không là ếch\./);
  [steps.summary.keyPoints[4].alt, steps.apply.figure.alt, byId(practice, 'p-whatif').figure.alt].forEach((a) => same(a, alt));
  /* the hook asks about the six cards */
  assert.match(steps.hook.scenario.en, /cat, a sparrow, a carp, a frog, a butterfly and an earthworm/);
  /* the mission is about six things, one yes/no question per step */
  assert.match(steps.apply.mission.en, /6 things/);
  /* scientific names written in text */
  const wrong = [];
  collectStrings(lesson, true).forEach((s) => ['vi', 'en'].forEach((l) => {
    [...s[l].matchAll(/\b(Panthera|Felis|Channa)\s+([A-Za-z]+)/gi)].forEach((m) => { if (!M.isSciName(m[0])) wrong.push(s.where + ': ' + m[0]); });
  }));
  /* the only badly written name is the deliberate mistake in p-error's question (vi and en) */
  same(wrong, ['.steps.practice.questions.3.prompt: panthera Leo', '.steps.practice.questions.3.prompt: panthera Leo']);
  assert.ok(t(callouts[0]));
});

/* ================= 9. explore tasks ================= */
test('explore: the widget exists and every task id is completed by a ctx.done call in widgets.js', () => {
  assert.equal(steps.explore.widget, WIDGET);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['walk', 'three', 'vague', 'build']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
});

/* ================= 10. the widget in a small fake DOM ================= */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => { const n = findAll(host, (x) => x.attrs['data-role'] === r)[0]; assert.ok(n, 'role ' + r); return n; };
  const api = {
    host, done, role, env,
    text: (r) => role(r).textContent.replace(/ /g, ' '),
    pick: (r, v) => { const b = findAll(role(r), (x) => x.tag === 'button' && x.attrs['data-value'] === String(v))[0]; assert.ok(b, r + ' ' + v); click(b); },
    button: (r, v) => findAll(role(r), (x) => x.tag === 'button' && x.attrs['data-value'] === String(v))[0],
    yes: () => click(role('yes')), no: () => click(role('no')),
    answer: (list) => list.forEach((a) => (a ? api.yes() : api.no())),
    figures: () => findAll(host, (x) => x.className.split(' ').includes('bcl-fig')).map((x) => x.innerHTML),
    fig: () => { const f = api.figures(); assert.ok(f.length >= 1); return f[f.length - 1]; },
    walkFig: () => api.figures()[0],
    walkPic: () => findAll(host, (x) => x.className.split(' ').includes('bcl-pic'))[0].innerHTML,
    traits: () => findAll(role('traits'), (x) => x.tag === 'button')
  };
  return api;
}
const sleepless = (w, lang) => w.text(lang);

test('widget: starts on game 1 with the cat selected, the first question and nothing ticked', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  assert.match(w.text('walk-msg'), /Nhìn kĩ con mèo nhà\. Con vật có chân không\?/);
  assert.match(w.text('walk-msg'), /Look closely at the house cat\. Does it have legs\?/);
  assert.match(w.text('walk-out'), /Đã tìm đúng: 0\/6 con vật/);
  assert.match(w.text('walk-out'), /Found correctly: 0\/6 animals/);
  /* six animals to pick from, the cat pressed */
  const btns = findAll(w.role('animal'), (x) => x.tag === 'button');
  same(btns.map((b) => b.attrs['data-value']), SIX);
  btns.forEach((b) => assert.equal(b.attrs['aria-pressed'], b.attrs['data-value'] === 'cat' ? 'true' : 'false'));
  assert.equal(w.role('yes').disabled, false);
  assert.equal(w.role('no').disabled, false);
  /* the picture is the cat; the key picture is the full key with nothing walked yet */
  assert.equal(animals(w.walkPic()).length, 1);
  assert.equal(animals(w.walkPic())[0].id, 'cat');
  const { tree, nodes } = parseKey(w.walkFig());
  checkTree(tree, {}, 'walk figure');
  assert.equal(nodes[''].fill, '#fde68a', 'the root question is highlighted');
  assert.equal(count(w.walkFig(), /stroke="#2563eb" stroke-width="5"/g), 0);
  /* the second pane is hidden, the first is shown */
  const panes = findAll(w.host, (x) => x.className.split(' ').includes('bcl-pane'));
  assert.equal(panes.length, 2);
  assert.equal(panes[0].hidden, false); assert.equal(panes[1].hidden, true);
});

test('widget walk: the right answers for the cat (yes, no, yes) lead to the cat and tick "walk"', () => {
  const w = mount();
  w.yes();
  assert.match(w.text('walk-msg'), /Con vật có cánh không\?/);
  assert.match(w.text('walk-msg'), /Does it have wings\?/);
  assert.equal(parseKey(w.walkFig()).nodes['y'].fill, '#fde68a', 'now asking about wings');
  assert.ok(count(w.walkFig(), /stroke="#2563eb" stroke-width="5"/g) > 0, 'the walked branch is blue');
  assert.deepEqual(w.done, []);
  w.no();
  assert.match(w.text('walk-msg'), /lông mao/); assert.match(w.text('walk-msg'), /covered in fur/);
  assert.deepEqual(w.done, []);
  w.yes();
  assert.deepEqual(w.done, ['walk']);
  assert.match(w.text('walk-msg'), /Khoá dẫn tới đúng con mèo nhà sau 3 câu hỏi/);
  assert.match(w.text('walk-msg'), /leads to the house cat after 3 questions/);
  assert.match(w.text('walk-out'), /Đã tìm đúng: 1\/6 con vật/);
  const leaf = parseKey(w.walkFig()).nodes['yny'];
  assert.equal(leaf.org, 'cat'); assert.equal(leaf.stroke, '#2563eb'); assert.equal(leaf.strokeW, 4);
  assert.equal(w.role('yes').disabled, true); assert.equal(w.role('no').disabled, true);
  w.yes();   /* pressing a disabled button does nothing */
  assert.deepEqual(w.done, ['walk']);
});

test('widget walk: the wrong walk for the cat (yes, no, no) ends at the frog, a red border, and points at "Fur?"', () => {
  const w = mount();
  w.answer([true, false, false]);
  assert.deepEqual(w.done, [], 'a wrong walk ticks nothing');
  const leaf = parseKey(w.walkFig()).nodes['ynn'];
  assert.equal(leaf.org, 'frog'); assert.equal(leaf.stroke, '#dc2626'); assert.equal(leaf.strokeW, 4);
  assert.match(w.text('walk-msg'), /Khoá dẫn tới con ếch, không phải con mèo nhà/);
  assert.match(w.text('walk-msg'), /Ở câu “Có lông mao\?” con chọn “không”, nhưng con mèo nhà có lông mao/);
  assert.match(w.text('walk-msg'), /leads to the frog, not the house cat/);
  assert.match(w.text('walk-msg'), /At “Fur\?” you chose “no”, but the house cat has fur/);
  assert.match(w.text('walk-out'), /0\/6/);
  assert.equal(w.role('yes').disabled, true);
  /* start again: back to the first question, buttons enabled */
  click(w.role('restart'));
  assert.equal(w.role('yes').disabled, false);
  assert.match(w.text('walk-msg'), /Con vật có chân không\?/);
  assert.equal(count(w.walkFig(), /stroke="#dc2626" stroke-width="4"/g), 0);
});

test('widget walk: other wrong walks name the right feature (frog has no wings, worm has no legs, butterfly has no feathers)', () => {
  let w = mount();
  w.pick('animal', 'frog');
  assert.equal(animals(w.walkPic())[0].id, 'frog');
  w.answer([true, true, false]);   /* "wings? yes" is wrong for a frog; ends at the butterfly */
  assert.match(w.text('walk-msg'), /Khoá dẫn tới con bướm, không phải con ếch/);
  assert.match(w.text('walk-msg'), /Ở câu “Có cánh\?” con chọn “có”, nhưng con ếch không có cánh/);
  assert.match(w.text('walk-msg'), /At “Wings\?” you chose “yes”, but the frog has no wings/);
  assert.equal(parseKey(w.walkFig()).nodes['yyn'].stroke, '#dc2626');
  w = mount();
  w.pick('animal', 'worm');
  w.answer([true, true, true]);
  assert.match(w.text('walk-msg'), /Khoá dẫn tới con chim sẻ, không phải con giun đất/);
  assert.match(w.text('walk-msg'), /Ở câu “Có chân\?” con chọn “có”, nhưng con giun đất không có chân/);
  assert.match(w.text('walk-msg'), /but the earthworm has no legs/);
  w = mount();
  w.pick('animal', 'butterfly');
  w.answer([true, true, true]);
  assert.match(w.text('walk-msg'), /Khoá dẫn tới con chim sẻ, không phải con bướm/);
  assert.match(w.text('walk-msg'), /Ở câu “Có lông vũ\?” con chọn “có”, nhưng con bướm không có lông vũ/);
  assert.deepEqual(w.done, []);
  w = mount();
  w.pick('animal', 'fish');
  w.answer([false, false]);
  assert.match(w.text('walk-msg'), /Khoá dẫn tới con giun đất, không phải con cá chép/);
  assert.match(w.text('walk-msg'), /Ở câu “Có vây\?” con chọn “không”, nhưng con cá chép có vây/);
});

test('widget walk: every animal, answered with its real features, is found and "three" ticks on the third different animal', () => {
  const w = mount();
  const order = ['cat', 'fish', 'bird', 'frog', 'butterfly', 'worm'];
  order.forEach((id, i) => {
    w.pick('animal', id);
    assert.equal(animals(w.walkPic())[0].id, id, 'the picture shows the ' + id);
    w.answer(ANSWERS[id]);
    assert.match(w.text('walk-msg'), new RegExp('Khoá dẫn tới đúng con ' + FULL[id][0] + ' sau ' + ANSWERS[id].length + ' câu hỏi'));
    assert.match(w.text('walk-msg'), new RegExp('leads to the ' + FULL[id][1] + ' after ' + ANSWERS[id].length + ' questions'));
    assert.match(w.text('walk-out'), new RegExp('Đã tìm đúng: ' + (i + 1) + '/6'));
    const found = Object.values(parseKey(w.walkFig()).nodes).filter((n) => n.kind === 'org' && n.stroke === '#2563eb');
    same(found.map((n) => n.org), [id], 'the reached leaf is blue and is the ' + id);
    assert.equal(w.done.includes('walk'), true);
    assert.equal(w.done.includes('three'), i >= 2, 'three ticks from the third animal on (' + (i + 1) + ' found)');
  });
  assert.match(w.text('walk-out'), /6\/6/);
  assert.ok(w.done.includes('walk') && w.done.includes('three'));
  assert.ok(!w.done.includes('vague') && !w.done.includes('build'), 'game 2 tasks are not ticked by game 1');
});

test('widget walk: the same animal twice does not count as three; changing the animal restarts the walk', () => {
  const w = mount();
  w.answer(ANSWERS.cat); click(w.role('restart')); w.answer(ANSWERS.cat);
  assert.ok(w.done.includes('walk'));
  assert.ok(!w.done.includes('three'));
  assert.match(w.text('walk-out'), /1\/6/);
  w.pick('animal', 'bird'); w.answer(ANSWERS.bird);
  assert.ok(!w.done.includes('three'), 'only two different animals');
  assert.match(w.text('walk-out'), /2\/6/);
  /* a wrong walk does not count either */
  w.pick('animal', 'frog'); w.answer([true, false, true]);
  assert.ok(!w.done.includes('three'));
  assert.match(w.text('walk-out'), /2\/6/);
  /* switching animal in the middle of a walk starts over */
  w.pick('animal', 'fish'); w.yes();
  w.pick('animal', 'worm');
  assert.match(w.text('walk-msg'), /Nhìn kĩ con giun đất\. Con vật có chân không\?/);
  assert.equal(count(w.walkFig(), /stroke="#2563eb" stroke-width="5"/g), 0);
  w.pick('animal', 'frog'); w.answer(ANSWERS.frog);
  assert.ok(w.done.includes('three'));
});

test('widget build: switching to game 2 shows an unsplit group of all six animals and the counters', () => {
  const w = mount();
  w.pick('view', 'build');
  const panes = findAll(w.host, (x) => x.className.split(' ').includes('bcl-pane'));
  assert.equal(panes[0].hidden, true); assert.equal(panes[1].hidden, false);
  const f = w.fig();
  assert.equal(count(f, /class="kgroup"/g), 1);
  same(sorted(parseKey(f).nodes[''].ids), sorted(SIX));
  assert.match(w.text('build-out'), /Số câu hỏi: 0/); assert.match(w.text('build-out'), /Số nhóm: 1\/6/);
  assert.match(w.text('build-out'), /Questions: 0/); assert.match(w.text('build-out'), /Groups: 1\/6/);
  assert.match(w.text('build-msg'), /Nhóm cần tách: mèo nhà, chim sẻ, cá chép, ếch, bướm, giun đất/);
  assert.match(w.text('build-msg'), /Group to split: house cat, sparrow, carp, frog, butterfly, earthworm/);
  same(w.traits().map((b) => b.attrs['data-value']), ['legs', 'wings', 'feathers', 'fur', 'fins', 'fourLegs', 'sixLegs', 'big', 'wingsOrBig']);
  assert.equal(w.role('undo').disabled, true);
  assert.deepEqual(w.done, []);
});

test('widget build: the vague and the mixed questions are refused and tick "vague"', () => {
  let w = mount();
  w.pick('view', 'build');
  w.pick('traits', 'big');
  assert.deepEqual(w.done, ['vague']);
  assert.match(w.text('build-msg'), /“To hay nhỏ\?” không có câu trả lời chắc chắn/);
  assert.match(w.text('build-msg'), /Con mèo to hơn con bướm nhưng nhỏ hơn con chó/);
  assert.match(w.text('build-msg'), /“Big or small\?” has no fixed answer/);
  assert.match(w.text('build-out'), /Số câu hỏi: 0/);
  assert.equal(count(w.fig(), /class="kq"/g), 0, 'the key did not change');
  w = mount();
  w.pick('view', 'build');
  w.pick('traits', 'wingsOrBig');
  assert.deepEqual(w.done, ['vague']);
  assert.match(w.text('build-msg'), /“Có cánh hay to\?” ghép hai đặc điểm không đối lập/);
  assert.match(w.text('build-msg'), /“Has wings, or is big\?” joins two features that are not opposites/);
  assert.equal(count(w.fig(), /class="kq"/g), 0);
});

test('widget build: a question that does not split the group is refused and does not tick anything', () => {
  const w = mount();
  w.pick('view', 'build');
  w.pick('traits', 'legs');
  assert.match(w.text('build-msg'), /Đã tách: mèo nhà, chim sẻ, ếch, bướm \(có\) và cá chép, giun đất \(không\)/);
  assert.match(w.text('build-msg'), /Split: house cat, sparrow, frog, butterfly \(yes\) and carp, earthworm \(no\)/);
  assert.match(w.text('build-out'), /Số câu hỏi: 1/); assert.match(w.text('build-out'), /Số nhóm: 2\/6/);
  /* the open group is the yes group: all four have legs, so "legs" no longer splits */
  w.pick('traits', 'legs');
  assert.match(w.text('build-msg'), /Trong nhóm mèo nhà, chim sẻ, ếch, bướm, con nào cũng trả lời “có” cho câu “Có chân hay không có chân\?”, nên nhóm không tách được thành hai/);
  assert.match(w.text('build-msg'), /In the group house cat, sparrow, frog, butterfly, every animal gives the same answer to “Legs or no legs\?”/);
  w.pick('traits', 'fins');
  assert.match(w.text('build-msg'), /con nào cũng trả lời “không” cho câu “Có vây hay không có vây\?”/);
  assert.match(w.text('build-msg'), /every animal gives the same answer to “Fins or no fins\?”/);
  assert.match(w.text('build-out'), /Số câu hỏi: 1/, 'unchanged');
  assert.deepEqual(w.done, [], 'a refusal for "no split" does not tick "vague"');
  const nodes = parseKey(w.fig()).nodes;
  assert.equal(nodes['y'].strokeW, 4, 'the yes group is the one to split');
  assert.equal(nodes['n'].strokeW, 2);
  /* undo goes back to the unsplit group */
  click(w.role('undo'));
  assert.match(w.text('build-out'), /Số câu hỏi: 0/);
  assert.equal(w.role('undo').disabled, true);
});

test('widget build: legs, wings, feathers, fur, fins builds the key (5 questions) and ticks "build"', () => {
  const w = mount();
  w.pick('view', 'build');
  ['legs', 'wings', 'feathers', 'fur'].forEach((t) => { w.pick('traits', t); assert.ok(!w.done.includes('build'), 'not done after ' + t); });
  assert.match(w.text('build-out'), /Số câu hỏi: 4/); assert.match(w.text('build-out'), /Số nhóm: 5\/6/);
  w.pick('traits', 'fins');
  assert.deepEqual(w.done, ['build']);
  assert.match(w.text('build-msg'), /Xong! Mỗi nhóm chỉ còn một con vật\. Khoá của con có 5 câu hỏi cho 6 con vật/);
  assert.match(w.text('build-msg'), /Done! Every group has one animal left\. Your key has 5 questions for 6 animals/);
  assert.match(w.text('build-out'), /Số câu hỏi: 5/); assert.match(w.text('build-out'), /Số nhóm: 6\/6/);
  const { tree } = parseKey(w.fig());
  same(JSON.parse(JSON.stringify(tree, (k, v) => (k === 'path' ? undefined : v))), M.KEY);
  checkTree(tree, {}, 'built key');
  w.traits().forEach((b) => assert.equal(b.disabled, true, 'every question is disabled when the key is complete'));
  w.pick('traits', 'legs');   /* disabled: nothing happens */
  assert.match(w.text('build-out'), /Số câu hỏi: 5/);
  /* undo steps back; start over empties the key */
  click(w.role('undo'));
  assert.match(w.text('build-out'), /Số câu hỏi: 4/);
  assert.equal(w.traits()[0].disabled, false);
  click(w.role('reset'));
  assert.match(w.text('build-out'), /Số câu hỏi: 0/);
  assert.match(w.text('build-out'), /Số nhóm: 1\/6/);
  assert.equal(w.role('undo').disabled, true);
});

test('widget build: a different valid order (legs, 4 legs, fur, feathers, fins) also completes with 5 questions', () => {
  const w = mount();
  w.pick('view', 'build');
  ['legs', 'fourLegs'].forEach((t) => w.pick('traits', t));
  assert.match(w.text('build-msg'), /Đã tách: mèo nhà, ếch \(có\) và chim sẻ, bướm \(không\)/);
  assert.match(w.text('build-msg'), /Split: house cat, frog \(yes\) and sparrow, butterfly \(no\)/);
  /* on [cat, frog], 4 legs is useless; fur is the question */
  w.pick('traits', 'fourLegs');
  assert.match(w.text('build-msg'), /không tách được thành hai/);
  w.pick('traits', 'fur');
  w.pick('traits', 'sixLegs');   /* [bird, butterfly]: only the butterfly has six legs */
  assert.ok(!w.done.includes('build'));
  w.pick('traits', 'fins');
  assert.deepEqual(w.done, ['build']);
  const { tree, nodes } = parseKey(w.fig());
  checkTree(tree, {}, 'alternative key');
  assert.equal(nodes['yy'].q, 'fur'); assert.equal(nodes['yn'].q, 'sixLegs');
  assert.match(w.text('build-out'), /Số câu hỏi: 5/);
});

test('widget: all four explore tasks can be ticked and only by the right actions', () => {
  const w = mount();
  w.answer(ANSWERS.cat);
  assert.deepEqual([...new Set(w.done)], ['walk']);
  ['fish', 'bird'].forEach((id) => { w.pick('animal', id); w.answer(ANSWERS[id]); });
  assert.deepEqual([...new Set(w.done)].sort(), ['three', 'walk']);
  w.pick('view', 'build');
  w.pick('traits', 'big');
  assert.deepEqual([...new Set(w.done)].sort(), ['three', 'vague', 'walk']);
  ['legs', 'wings', 'feathers', 'fur', 'fins'].forEach((t) => w.pick('traits', t));
  same([...new Set(w.done)].sort(), steps.explore.tasks.map((t) => t.id).sort());
});
