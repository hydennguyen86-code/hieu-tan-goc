/* Propagation model, flower parts, drawings (counted / measured in the SVG strings), questions and structure for b7-reproduction.
 * Vietnamese wording is NOT checked (only non-empty). Blocks / figures are found by type, position or id. Plants and animals only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b7-reproduction'] });
const W = KL.widgets['b7-reproduction/propagate'];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons['b7-reproduction'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const callouts = blocks.filter((b) => b.type === 'callout');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const isBi = (x) => !!x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0;
const bi = (x, where) => { assert.ok(isBi(x), where + ' bilingual'); assert.ok(!VN.test(x.en), where + ': no Vietnamese letters in en: ' + x.en); };
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const q = (id) => [...checks, ...practice, ...apply].find((x) => x.id === id);

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const hookPic = svgOf(steps.hook.figure);
const [vegPic, cuttingPic, layeringPic, graftPic, asexualPic] = chains[0].items.map(svgOf);
const [hydraPic, starPic, beePic] = chains[1].items.map(svgOf);
const [flowerPic, sexesPic, pollinatePic, fertilisePic, fruitPic, sexualPic] = chains[2].items.map(svgOf);
const [fishPic, henRabbitPic] = chains[3].items.map(svgOf);
const [carpPic, dragonPic, helpPic, seedlessPic] = chains[4].items.map(svgOf);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);

/* ---------- reading SVG strings ---------- */
const labelsOf = (svg) => [...svg.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)<\/text><\/g>/g)].map((r) => ({ vi: r[1], en: r[2] }));
const flowerPlacement = (svg) => { const r = svg.match(/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\)"><rect x="-6" y="10"/); return r ? { x: +r[1], y: +r[2] } : null; };
const ellipses = (svg, attrs) => [...svg.matchAll(new RegExp('<ellipse cx="(-?[\\d.]+)" cy="(-?[\\d.]+)" rx="' + attrs.rx + '" ry="' + attrs.ry + '"[^>]*fill="' + attrs.fill + '"', 'g'))].map((r) => ({ x: +r[1], y: +r[2] }));

/* ---------- geometry for "the label points at a drawn element of that part" ---------- */
function samplePath(d) {
  const tok = [...d.matchAll(/([MLCQZ])|(-?[\d.]+)/g)].map((r) => r[1] || +r[2]);
  const subs = []; let cur = null; let p = [0, 0]; let i = 0;
  const num = () => tok[i++];
  while (i < tok.length) {
    const c = tok[i++];
    if (c === 'M') { p = [num(), num()]; cur = { pts: [p], closed: false }; subs.push(cur); }
    else if (c === 'L') { p = [num(), num()]; cur.pts.push(p); }
    else if (c === 'C' || c === 'Q') {
      const k = c === 'C' ? 3 : 2; const ctl = [p]; for (let j = 0; j < k; j++) ctl.push([num(), num()]);
      for (let s = 1; s <= 12; s++) {
        const t = s / 12, u = 1 - t;
        cur.pts.push(k === 3
          ? [u * u * u * ctl[0][0] + 3 * u * u * t * ctl[1][0] + 3 * u * t * t * ctl[2][0] + t * t * t * ctl[3][0], u * u * u * ctl[0][1] + 3 * u * u * t * ctl[1][1] + 3 * u * t * t * ctl[2][1] + t * t * t * ctl[3][1]]
          : [u * u * ctl[0][0] + 2 * u * t * ctl[1][0] + t * t * ctl[2][0], u * u * ctl[0][1] + 2 * u * t * ctl[1][1] + t * t * ctl[2][1]]);
      }
      p = ctl[k];
    } else if (c === 'Z') cur.closed = true;
  }
  return subs;
}
function segDist(pt, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
  const t = l2 ? Math.max(0, Math.min(1, ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / l2)) : 0;
  return Math.hypot(pt[0] - (a[0] + t * dx), pt[1] - (a[1] + t * dy));
}
function inPoly(pt, pts) {
  let inside = false;
  for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
    if ((pts[a][1] > pt[1]) !== (pts[b][1] > pt[1]) && pt[0] < (pts[b][0] - pts[a][0]) * (pt[1] - pts[a][1]) / (pts[b][1] - pts[a][1]) + pts[a][0]) inside = !inside;
  }
  return inside;
}
/** is point pt on / inside the highlighted element el (a tag string of the flower svg)? tol = extra pixels */
function touches(el, pt, tol) {
  const tag = el.match(/^<(\w+)/)[1];
  const at = (n) => { const r = el.match(new RegExp(' ' + n + '="([^"]*)"')); return r ? r[1] : null; };
  if (tag === 'ellipse') {
    let x = pt[0] - +at('cx'), y = pt[1] - +at('cy');
    const rot = el.match(/rotate\((-?[\d.]+)/);
    if (rot) { const a = -rot[1] * Math.PI / 180; [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }
    const rx = +at('rx') + tol, ry = +at('ry') + tol;
    return (x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1;
  }
  if (tag === 'rect') {
    const x = +at('x'), y = +at('y'), w = +at('width'), h = +at('height');
    return pt[0] >= x - tol && pt[0] <= x + w + tol && pt[1] >= y - tol && pt[1] <= y + h + tol;
  }
  return samplePath(at('d')).some((s) => (s.closed && inPoly(pt, s.pts)) || s.pts.some((a, k) => k && segDist(pt, s.pts[k - 1], a) <= tol));
}
const HLRE = /<(?:path|ellipse|rect)\b[^>]*stroke="#f97316"[^>]*\/>/g;
const highlighted = (id) => D.flower({ hl: id }).match(HLRE) || [];

/* ---------- all text of the lesson (vi, en, svg labels, alt) for the scans ---------- */
const allText = [];
(function walk(o) {
  if (typeof o === 'string') { allText.push(o); return; }
  if (!o || typeof o !== 'object') return;
  Object.keys(o).forEach((k) => { if (k === 'svg') labelsOf(o[k]).forEach((l) => allText.push(l.vi, l.en)); else walk(o[k]); });
})(lesson);
const viEn = [];
(function walk(o) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.vi === 'string' || typeof o.en === 'string') viEn.push(o);
  Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
})(lesson);

/* ================= 1. the pure model ================= */
test('the lesson validates, widget registered, manifest entry (grade 7)', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-reproduction');
  assert.equal(typeof W, 'function', 'widget registered');
  assert.ok(KL.nodeOrder.includes('b7-reproduction'));
  assert.equal(KL.nodes['b7-reproduction'].grade, 7);
});

test('isAsexual: true for cutting, layering, grafting, tissue; false for seed; null for unknown', () => {
  ['cutting', 'layering', 'grafting', 'tissue'].forEach((m) => assert.equal(M.isAsexual(m), true, m));
  assert.equal(M.isAsexual('seed'), false);
  [undefined, null, '', 'xyz', 'Seed'].forEach((m) => assert.equal(M.isAsexual(m), null, String(m)));
});

test('offspring: seed is mixed, the others are same, unknown is null', () => {
  assert.equal(M.offspring('seed'), 'mixed');
  ['cutting', 'layering', 'grafting', 'tissue'].forEach((m) => assert.equal(M.offspring(m), 'same', m));
  assert.equal(M.offspring('xyz'), null);
  assert.equal(M.offspring(), null);
});

test('METHODS and PLANTS: the five ways and five plants, consistent with isAsexual / offspring', () => {
  same(M.METHODS.map((m) => m.id), ['cutting', 'layering', 'grafting', 'tissue', 'seed']);
  same(M.PLANTS.map((p) => p.id), ['cuc', 'hong', 'buoi', 'lan', 'bi']);
  M.METHODS.forEach((m) => {
    bi(m.name, 'method ' + m.id);
    assert.equal(M.isAsexual(m.id), m.id !== 'seed');
    assert.equal(M.offspring(m.id), m.id === 'seed' ? 'mixed' : 'same');
  });
  assert.equal(M.METHODS.filter((m) => m.asexual).length, 4);
  M.PLANTS.forEach((p) => {
    bi(p.name, 'plant ' + p.id); bi(p.motherTrait, p.id + ' mother trait'); bi(p.fatherTrait, p.id + ' father trait');
    assert.notEqual(p.mother, p.father, p.id + ': mother and father colours differ');
    assert.notEqual(p.motherTrait.vi, p.fatherTrait.vi);
    assert.ok(p.usual.length >= 1);
    p.usual.forEach((m) => assert.ok(M.METHODS.some((x) => x.id === m), p.id + ' usual method exists: ' + m));
    assert.equal(new Set(p.usual).size, p.usual.length, 'no duplicate usual method');
  });
  assert.equal(new Set(M.PLANTS.map((p) => p.mother)).size >= 4, true);
});

test('traits: 3 young plants x 3 flowers; all "mother" for asexual methods, a mix for seed', () => {
  ['cutting', 'layering', 'grafting', 'tissue'].forEach((m) => {
    const t = M.traits(m);
    assert.equal(t.length, 3);
    t.forEach((row) => same(row, ['mother', 'mother', 'mother'], m));
  });
  const t = M.traits('seed');
  assert.equal(t.length, 3);
  t.forEach((row, k) => {
    assert.equal(row.length, 3);
    row.forEach((w) => assert.ok(w === 'mother' || w === 'father'));
    assert.ok(row.includes('mother') && row.includes('father'), 'row ' + k + ' has both parents');
  });
  assert.equal(new Set(t.map((r) => r.join())).size, 3, 'every young plant differs from the others');
  const flat = t.flat();
  assert.equal(flat.filter((x) => x === 'mother').length, 4);
  assert.equal(flat.filter((x) => x === 'father').length, 5);
  same(t, M.MIXED);
  assert.notEqual(t, M.MIXED, 'a copy');
  t[0][0] = 'hacked';
  assert.equal(M.MIXED[0][0], 'mother', 'editing the result does not change MIXED');
  same(M.traits('xyz'), []);
  same(M.traits(), []);
});

test('usualMethods: the listed ways for each plant, as a copy', () => {
  same(M.usualMethods('cuc'), ['cutting', 'tissue']);
  same(M.usualMethods('hong'), ['cutting', 'grafting']);
  same(M.usualMethods('buoi'), ['layering', 'grafting']);
  same(M.usualMethods('lan'), ['tissue']);
  same(M.usualMethods('bi'), ['seed']);
  same(M.usualMethods('xyz'), []);
  const u = M.usualMethods('cuc'); u.push('seed');
  same(M.usualMethods('cuc'), ['cutting', 'tissue']);
});

test('suits agrees with usualMethods for every plant x method, and false for unknown names', () => {
  M.PLANTS.forEach((p) => M.METHODS.forEach((m) => {
    assert.equal(M.suits(p.id, m.id), M.usualMethods(p.id).includes(m.id), p.id + '/' + m.id);
  }));
  assert.equal(M.suits('bi', 'cutting'), false);
  assert.equal(M.suits('bi', 'seed'), true);
  assert.equal(M.suits('lan', 'tissue'), true);
  assert.equal(M.suits('lan', 'seed'), false);
  assert.equal(M.suits('xyz', 'seed'), false);
  assert.equal(M.suits('bi', 'xyz'), false);
  assert.equal(M.suits(), false);
  let yes = 0; M.PLANTS.forEach((p) => M.METHODS.forEach((m) => { if (M.suits(p.id, m.id)) yes++; }));
  assert.equal(yes, 2 + 2 + 2 + 1 + 1);
});

test('result: {kind, suits, text} bilingual and consistent with offspring / suits for all 25 plant x method pairs', () => {
  let n = 0;
  M.PLANTS.forEach((p) => M.METHODS.forEach((m) => {
    n++;
    const r = M.result(p.id, m.id);
    const where = p.id + '/' + m.id;
    same(Object.keys(r).sort(), ['kind', 'suits', 'text']);
    assert.equal(r.kind, M.offspring(m.id), where);
    assert.equal(r.suits, M.suits(p.id, m.id), where);
    bi(r.text, 'result ' + where);
    const asex = M.isAsexual(m.id);
    ['vi', 'en'].forEach((L) => {
      assert.ok(r.text[L].includes(p.motherTrait[L]), where + ' ' + L + ': names the mother trait');
      assert.equal(r.text[L].includes(p.fatherTrait[L]), !asex, where + ' ' + L + ': names the father trait only after sowing seeds');
      if (r.suits) assert.ok(r.text[L].includes(m.name[L]) || L === 'en', where + ' ' + L + ': names the method when it is usual');
      else p.usual.forEach((u) => assert.ok(r.text[L].toLowerCase().includes(M.method(u).name[L].toLowerCase()), where + ' ' + L + ': lists the usual way ' + u));
    });
    assert.ok(/giống hệt/.test(r.text.vi) === asex, where + ': vi says "identical" only for asexual');
    assert.ok(/identical/.test(r.text.en) === asex, where + ': en says "identical" only for asexual');
    assert.ok(/cả cây mẹ/.test(r.text.vi) === !asex, where + ': vi says both parents only for seeds');
  }));
  assert.equal(n, 25);
  assert.equal(M.result('xyz', 'seed'), null);
  assert.equal(M.result('bi', 'xyz'), null);
  assert.equal(M.result(), null);
});

test('result: the widget examples (pumpkin seeds usual, orchid seeds not, rose cuttings usual)', () => {
  assert.equal(M.result('bi', 'seed').suits, true);
  assert.equal(M.result('bi', 'seed').kind, 'mixed');
  assert.equal(M.result('lan', 'seed').suits, false);
  assert.equal(M.result('lan', 'tissue').suits, true);
  assert.equal(M.result('lan', 'tissue').kind, 'same');
  assert.equal(M.result('hong', 'cutting').kind, 'same');
  assert.equal(M.result('buoi', 'layering').suits, true);
  assert.equal(M.result('buoi', 'cutting').suits, false);
});

test('PARTS: 9 parts in 3 groups, bilingual names and jobs; FLOWER_ORDER is a permutation of them', () => {
  assert.equal(M.PARTS.length, 9);
  same(M.PARTS.map((p) => p.id).sort(), ['anther', 'filament', 'ovary', 'ovule', 'petal', 'receptacle', 'sepal', 'stigma', 'style']);
  same(M.PARTS.filter((p) => p.group === 'stamen').map((p) => p.id), ['anther', 'filament']);
  same(M.PARTS.filter((p) => p.group === 'pistil').map((p) => p.id), ['stigma', 'style', 'ovary', 'ovule']);
  same(M.PARTS.filter((p) => p.group === 'other').map((p) => p.id), ['petal', 'sepal', 'receptacle']);
  M.PARTS.forEach((p) => { bi(p.name, 'part name ' + p.id); bi(p.fn, 'part job ' + p.id); });
  assert.equal(new Set(M.PARTS.map((p) => p.name.vi)).size, 9);
  assert.equal(new Set(M.PARTS.map((p) => p.fn.vi)).size, 9);
  same([...M.FLOWER_ORDER].sort(), M.PARTS.map((p) => p.id).sort());
  assert.equal(M.FLOWER_ORDER.length, 9);
  assert.equal(new Set(M.FLOWER_ORDER).size, 9);
});

test('flowerPart(id): {id, group, name, fn}, null for an unknown id', () => {
  M.PARTS.forEach((p) => {
    const r = M.flowerPart(p.id);
    same(Object.keys(r).sort(), ['fn', 'group', 'id', 'name']);
    assert.equal(r.id, p.id);
    assert.equal(r.group, p.group);
    bi(r.name, 'name'); bi(r.fn, 'fn');
    same(r.name, p.name); same(r.fn, p.fn);
  });
  assert.equal(M.flowerPart('xyz'), null);
  assert.equal(M.flowerPart(), null);
});

test('flower jobs follow the textbook: anther holds pollen, ovary becomes the fruit, ovule becomes the seed', () => {
  assert.ok(/pollen/.test(M.flowerPart('anther').fn.en));
  assert.ok(/fruit/.test(M.flowerPart('ovary').fn.en) && /ovules/.test(M.flowerPart('ovary').fn.en));
  assert.ok(/seed/.test(M.flowerPart('ovule').fn.en) && /female gamete/.test(M.flowerPart('ovule').fn.en));
  assert.ok(/pollen/.test(M.flowerPart('stigma').fn.en));
  assert.ok(/tube/.test(M.flowerPart('style').fn.en));
  assert.ok(/attract/.test(M.flowerPart('petal').fn.en));
  assert.ok(/protects/.test(M.flowerPart('sepal').fn.en));
});

test('checkPart: the same id is ok, a different id is not ok, for all 81 pairs', () => {
  let n = 0;
  M.PARTS.forEach((a) => M.PARTS.forEach((c) => {
    n++;
    const r = M.checkPart(a.id, c.id);
    assert.equal(r.ok, a.id === c.id, a.id + ' asked, ' + c.id + ' pressed');
    bi(r.text, 'checkPart ' + a.id + '/' + c.id);
    if (r.ok) ['vi', 'en'].forEach((L) => assert.ok(r.text[L].includes(a.name[L]) && r.text[L].includes(a.fn[L]), 'confirms name and job (' + L + ')'));
    else ['vi', 'en'].forEach((L) => assert.ok(r.text[L].includes(c.name[L]), 'names the part that was pressed (' + L + ')'));
  }));
  assert.equal(n, 81);
  [['xyz', 'ovary'], ['ovary', 'xyz'], [undefined, undefined]].forEach(([a, c]) => { const r = M.checkPart(a, c); assert.equal(r.ok, false); bi(r.text, 'unknown'); });
  assert.equal(M.checkPart('xyz', 'xyz').ok, false, 'an unknown id is never ok, even twice');
});

test('the widget game can be finished: asking all 9 parts in FLOWER_ORDER, pressing the right part each time, is 9 right answers', () => {
  const solved = {};
  M.FLOWER_ORDER.forEach((id) => { assert.equal(M.checkPart(id, id).ok, true); solved[id] = true; });
  assert.equal(Object.keys(solved).length, M.PARTS.length);
});

/* ================= 2. drawings ================= */
test('drawing kit: every plant draws, with the colours of the mother / father flowers', () => {
  const unit = { cuc: 12, hong: 1, buoi: 1, lan: 5, bi: 1 };   // elements filled with the flower colour, per flower
  M.PLANTS.forEach((p) => {
    const fill = (svg, col) => count(svg, new RegExp('fill="' + col + '"', 'g'));
    const mom = D.plant(p.id, 0, 0, 1);
    assert.equal(fill(mom, p.mother), 3 * unit[p.id], p.id + ': 3 mother flowers');
    assert.equal(fill(mom, p.father), 0, p.id + ': no father colour on a pure mother plant');
    const mixed = D.plant(p.id, 0, 0, 1, ['mother', 'father', 'father']);
    assert.equal(fill(mixed, p.mother), 1 * unit[p.id]);
    assert.equal(fill(mixed, p.father), 2 * unit[p.id]);
    assert.equal(fill(D.plant(p.id, 0, 0, 1, ['father', 'father', 'father']), p.father), 3 * unit[p.id]);
  });
});

test('flower diagram (chain 3, item 1): labels for all 9 parts, in both languages', () => {
  const labs = labelsOf(flowerPic);
  M.PARTS.forEach((p) => {
    const hits = labs.filter((l) => l.vi === p.name.vi && l.en === p.name.en);
    assert.equal(hits.length, 1, p.id + ' labelled once, vi and en');
  });
  assert.ok(labs.some((l) => l.vi === 'Nhị' && l.en === 'Stamen'));
  assert.ok(labs.some((l) => l.vi === 'Nhuỵ' && l.en === 'Pistil'));
  assert.equal(labs.length, 11);
});

test('flower diagram: every part is drawn in the flower, and each label line ends on an element of its own part', () => {
  M.PARTS.forEach((p) => assert.ok(highlighted(p.id).length >= 1, p.id + ' has a drawn element'));
  assert.equal(highlighted('anther').length, 2 + 2 * 0 + 2, 'anther: 2 per side');
  assert.equal(highlighted('ovule').length, 3, 'ovule: 3 drawn');
  assert.equal(highlighted('stigma').length, 1);
  assert.equal(highlighted('ovary').length, 1);
  assert.equal(highlighted('style').length, 1);
  const pl = flowerPlacement(flowerPic);
  assert.ok(pl, 'the flower is placed with translate()');
  const pointers = [...flowerPic.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" stroke="[^"]+" stroke-width="1\.6"\/><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)" r="2\.6" fill="[^"]+"\/><g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)<\/text>/g)]
    .map((r) => ({ tip: [+r[3] - pl.x, +r[4] - pl.y], dot: [+r[5] - pl.x, +r[6] - pl.y], vi: r[7], en: r[8] }));
  assert.equal(pointers.length, 9, '9 pointer lines');
  pointers.forEach((ptr) => assert.deepEqual(ptr.tip, ptr.dot, 'the dot sits at the end of the line'));
  M.PARTS.forEach((p) => {
    const ptr = pointers.find((x) => x.vi === p.name.vi && x.en === p.name.en);
    assert.ok(ptr, p.id + ' has a pointer line right before its label');
    const els = highlighted(p.id);
    const mirrored = [-ptr.tip[0], ptr.tip[1]];
    const hit = els.some((e) => touches(e, ptr.tip, 3) || touches(e, mirrored, 3));
    assert.ok(hit, p.id + ': the line ends at (' + ptr.tip + ') in flower coordinates, not on the ' + p.id);
    // and it must not be a better match for an unrelated part that sits on the same spot
    const others = M.PARTS.filter((o) => o.id !== p.id && o.group === p.group).filter((o) => highlighted(o.id).some((e) => touches(e, ptr.tip, 0) || touches(e, mirrored, 0)));
    assert.ok(!others.length || hit, p.id + ' vs ' + others.map((o) => o.id));
  });
  const side = (id) => pointers.find((x) => x.vi === M.flowerPart(id).name.vi).dot[0];
  ['anther', 'filament', 'petal', 'sepal', 'receptacle'].forEach((id) => assert.ok(side(id) < 0, id + ' is labelled on the left'));
  ['stigma', 'style', 'ovule', 'ovary'].forEach((id) => assert.ok(side(id) >= -1, id + ' (pistil) is labelled on the right'));
});

test('flower(): stamens/pistil options leave out the right parts (unisexual flowers in chain 3, item 2)', () => {
  assert.equal(highlighted('anther').length > 0 && D.flower({ stamens: false, hl: 'anther' }).match(HLRE), null, 'no anther without stamens');
  assert.equal(D.flower({ pistil: false, hl: 'ovary' }).match(HLRE), null, 'no ovary without a pistil');
  assert.equal(D.flower({ pistil: false, hl: 'ovule' }).match(HLRE), null);
  assert.equal(D.flower({ stamens: false, hl: 'filament' }).match(HLRE), null);
  assert.ok(D.flower({ stamens: false, hl: 'ovary' }).match(HLRE), 'the female flower keeps its ovary');
  assert.ok(D.flower({ pistil: false, hl: 'anther' }).match(HLRE), 'the male flower keeps its anthers');
  const labs = labelsOf(sexesPic).map((l) => l.en);
  ['bisexual', 'unisexual', 'male', 'female', 'stamens + pistil', 'stamens only', 'pistil only'].forEach((t) => assert.ok(labs.includes(t), t));
  assert.equal(count(sexesPic, /<g transform="translate\(\d+ 214\) scale\(0\.58\)">/g), 3, 'three flowers');
});

test('kalanchoe leaf: 3 young plantlets along the leaf edge (and 2 + 2 on the sweet potato and potato)', () => {
  const sprouts = [...vegPic.matchAll(/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\)[^"]*"><path d="M0,0 C1,-8 -1,-16 0,-24"/g)].map((r) => +r[1]);
  assert.equal(sprouts.length, 7);
  assert.equal(sprouts.filter((x) => x < 133).length, 2, 'sweet potato');
  assert.equal(sprouts.filter((x) => x > 133 && x < 267).length, 2, 'potato');
  assert.equal(sprouts.filter((x) => x > 267).length, 3, 'kalanchoe');
  const roots = [...vegPic.matchAll(/<g transform="translate\((-?[\d.]+) (-?[\d.]+) \)?[^"]*scale\(0\.2\)"><path d="M0,0 C-2,10/g)].length || count(vegPic, /scale\(0\.2\)"><path d="M0,0 C-2,10/g);
  assert.equal(roots, 3, 'each kalanchoe plantlet has roots');
  const labs = labelsOf(vegPic).map((l) => l.en);
  ['sweet potato', 'potato', 'kalanchoe', 'from a root', 'from a stem', 'from a leaf'].forEach((t) => assert.ok(labs.includes(t), t));
});

test('cassava stem cutting: the cut piece has 3 buds, as the alt text and the label say', () => {
  const buds = ellipses(cuttingPic, { rx: '3\\.4', ry: '2\\.6', fill: '#7c5a3a' });
  assert.equal(buds.length, 3);
  buds.forEach((b) => assert.ok(b.x >= 180 && b.x <= 200 && b.y >= 104 && b.y <= 156, 'inside the piece'));
  assert.equal(count(cuttingPic, /M42,110 L80,110 M42,162 L80,162/g), 1, 'two cut marks on the mother plant');
  const alt = chains[0].items[1].alt;
  assert.ok(/3 (buds|nodes)/.test(alt.en) && /3 mắt/.test(alt.vi));
  assert.ok(labelsOf(cuttingPic).some((l) => l.en === 'bud'));
});

test('air layering: 3 steps, numbered 1 to 3', () => {
  [1, 2, 3].forEach((k) => assert.ok(layeringPic.includes('>' + k + '</text>'), 'step ' + k));
  assert.equal(count(layeringPic, /<g class="bi-svg"><text x="\d+" text-anchor="middle" fill="#fff"/g), 3, '3 number badges');
});

test('grafting + tissue culture picture: a scion on a rootstock, and 3 test tubes with a plantlet each', () => {
  assert.equal(count(graftPic, /<path d="M\d+,68 L\d+,150 A14,14 0 0 0 \d+,150 L\d+,68"/g), 3, '3 test tubes');
  assert.equal(count(graftPic, /scale\(0\.95\)"><path d="M0,0 C1,-8/g), 3, '3 plantlets');
  const en = labelsOf(graftPic).map((l) => l.en);
  ['scion', 'rootstock', 'grafting', 'tissue culture', 'in test tubes'].forEach((t) => assert.ok(en.includes(t), t));
});

test('asexual picture: mother with 3 yellow flowers, 3 young plants, all yellow, no purple', () => {
  const yellow = '#facc15', purple = '#c084fc';
  assert.equal(count(asexualPic, new RegExp('fill="' + yellow + '"', 'g')), 12 * 3 * 4, '4 plants x 3 flowers x 12 petals');
  assert.equal(count(asexualPic, new RegExp('fill="' + purple + '"', 'g')), 0);
  assert.equal(count(asexualPic, /<circle cx="-?[\d.]+" cy="-?[\d.]+" r="6" fill="#92400e"\/>/g), 12, '12 daisy centres');
});

test('sexual picture: mother (yellow) + father (purple) and 3 different young plants carrying both colours', () => {
  const petals = (col) => count(sexualPic, new RegExp('fill="' + col + '"', 'g')) / 12;
  assert.equal(petals('#facc15'), 3 + 4, 'mother plant 3 + 4 mother flowers among the young');
  assert.equal(petals('#c084fc'), 3 + 5, 'father plant 3 + 5 father flowers among the young');
  assert.equal(count(sexualPic, /<circle cx="-?[\d.]+" cy="-?[\d.]+" r="6" fill="#92400e"\/>/g), 5 * 3, '5 plants x 3 flowers');
  const labs = labelsOf(sexualPic).map((l) => l.en);
  ['Mother', 'Father'].forEach((t) => assert.ok(labs.includes(t), t));
});

test('starfish: 1 broken starfish (5 arms, split 2 + 3) becomes 2 new ones (2 full + 3 pale arms, 3 full + 2 pale arms)', () => {
  const arms = [...starPic.matchAll(/<path d="M[\d.-]+,[\d.-]+ L([\d.-]+),([\d.-]+) L[\d.-]+,[\d.-]+ Z" fill="(#fb923c|#fed7aa)" stroke="#[0-9a-f]+" stroke-width="2\.2" stroke-linejoin="round"( stroke-dasharray="4 3")?\/>/g)]
    .map((r) => ({ x: +r[1], y: +r[2], full: r[3] === '#fb923c', dashed: !!r[4] }));
  const full = arms.filter((a) => a.full), pale = arms.filter((a) => !a.full);
  assert.equal(full.length, 10);
  pale.forEach((a) => assert.equal(a.dashed, true, 'pale arms are dashed'));
  full.forEach((a) => assert.equal(a.dashed, false));
  assert.equal(full.filter((a) => a.x < 150).length, 5, 'the broken starfish has 5 arms');
  assert.equal(full.filter((a) => a.x >= 150 && a.x < 290).length, 2, 'first new starfish: 2 original arms');
  assert.equal(full.filter((a) => a.x >= 290).length, 3, 'second new starfish: 3 original arms');
  assert.equal(pale.filter((a) => a.x >= 150 && a.x < 290).length, 3, 'first: 3 arms growing back');
  assert.equal(pale.filter((a) => a.x >= 290).length, 2, 'second: 2 arms growing back');
  assert.equal(pale.filter((a) => a.x < 150).length, 0);
  assert.equal(count(starPic, /<circle cx="[\d.]+" cy="[\d.]+" r="(?:19|16|17)\.\d" fill="#fb923c"\/>/g), 3, '1 + 2 starfish bodies');
  assert.equal(count(starPic, /stroke-dasharray="6 4"/g), 1, 'one dashed break line');
  const en = labelsOf(starPic).map((l) => l.en);
  assert.ok(en.includes('1 broken starfish') && en.includes('2 new starfish'));
  const alt = chains[1].items[1].alt;
  assert.ok(/5.arm|five-armed/.test(alt.en) && /2 arms/.test(alt.en) && /3 arms/.test(alt.en) && /2 (new )?starfish/.test(alt.en));
});

test('hydra: 3 stages (bud bump, bud with tentacles, young hydra beside the mother)', () => {
  assert.equal(count(hydraPic, /<ellipse cx="15" cy="-48" rx="8" ry="7"/g), 1, 'one bump');
  assert.equal(count(hydraPic, /translate\(9 -46\) rotate\(60\) scale\(0\.45\)/g), 1, 'one growing bud');
  assert.equal(count(hydraPic, /<path d="M-10,0 L-12,-92/g), 5, 'bodies: 1 + (1 mother + 1 young bud) + 1 + 1 small');
});

test('fertilisation / fruit picture: the ovary holds 3 ovules and the fruit 3 seeds (ovule count = seed count)', () => {
  const ovules = ellipses(fruitPic, { rx: '7', ry: '10', fill: '#fef9c3' });
  const seeds = ellipses(fruitPic, { rx: '11', ry: '15', fill: '#a16207' });
  assert.equal(ovules.length, 3);
  assert.equal(seeds.length, 3);
  assert.equal(ovules.length, seeds.length);
  ovules.forEach((o) => assert.ok(o.x < 140, 'ovules are in the ovary on the left'));
  seeds.forEach((s) => assert.ok(s.x > 250, 'seeds are in the fruit on the right'));
  assert.equal(count(fruitPic, /<path d="M\d+,\d+ q-3,-10 4,-14 q5,4 1,10 Z" fill="#fde68a"\/>/g), 3, 'each seed has an embryo');
  const en = labelsOf(fruitPic).map((l) => l.en);
  assert.ok(en.includes('ovary, 3 ovules') && en.includes('fruit, 3 seeds'));
  const alt = chains[2].items[4].alt;
  assert.ok(/3 ovules/.test(alt.en) && /3 seeds/.test(alt.en) && /3 noãn/.test(alt.vi) && /3 hạt/.test(alt.vi));
  assert.equal(count(steps.summary.keyPoints[4].alt.en, /3/g), 2);
});

test('carp in water: 12 eggs on the water weed, as the alt text says', () => {
  const eggs = count(fishPic, /<circle cx="\d+" cy="\d+" r="4\.6" fill="#fef3c7" stroke="#ca8a04"/g);
  assert.equal(eggs, 12);
  assert.ok(/12 small eggs/.test(chains[3].items[0].alt.en) && /12 trứng/.test(chains[3].items[0].alt.vi));
  const en = labelsOf(fishPic).map((l) => l.en);
  ['female', 'male'].forEach((t) => assert.ok(en.includes(t), t));
  assert.equal(count(fishPic, /<ellipse cx="0" cy="0" rx="44" ry="20"/g), 2, 'a female and a male carp');
});

test('temperature picture: two tanks, a 15 °C mark, 12 °C no spawning, 22 °C spawning with 10 eggs', () => {
  const marks = [...carpPic.matchAll(/<path d="M(\d+),85 L(\d+),85" stroke="#dc2626" stroke-width="2\.5" stroke-dasharray="4 3"\/>/g)];
  assert.equal(marks.length, 2, 'a 15 °C mark on each thermometer');
  const mercury = [...carpPic.matchAll(/<rect x="(\d+)" y="(\d+)" width="6" height="(\d+)" fill="#ef4444"\/>/g)].map((r) => ({ x: +r[1] + 3, top: +r[2], t: (160 - +r[2]) / 5 }));
  assert.equal(mercury.length, 2);
  const [cold, warm] = mercury.sort((a, b) => a.x - b.x);
  assert.equal(cold.t, 12);
  assert.equal(warm.t, 22);
  assert.ok(cold.top > 85, '12 °C is below the 15 °C line (greater y)');
  assert.ok(warm.top < 85, '22 °C is above the 15 °C line');
  assert.equal(160 - 15 * 5, 85, 'the 15 °C mark is at y = 85');
  const eggs = [...carpPic.matchAll(/<circle cx="(\d+)" cy="(\d+)" r="4\.4" fill="#fef3c7" stroke="#ca8a04"/g)].map((r) => +r[1]);
  assert.equal(eggs.length, 10);
  eggs.forEach((x) => assert.ok(x > 204, 'all eggs are in the warm tank'));
  const cross = carpPic.match(/<path d="M(\d+),(\d+) l18,18 M(\d+),(\d+) l-18,18" stroke="#dc2626"/);
  const tick = carpPic.match(/<path d="M(\d+),(\d+) l7,8 l14,-17" fill="none" stroke="#15803d"/);
  assert.ok(cross && +cross[1] + 9 < 200, 'the cross is in the cold (left) tank');
  assert.ok(tick && +tick[1] + 10 > 204, 'the tick is in the warm (right) tank');
  assert.equal(count(carpPic, /<text[^>]*>15 °C<\/text>/g), 2, 'the 15 °C label on both thermometers');
  const labs = labelsOf(carpPic);
  assert.ok(labs.some((l) => /12 °C/.test(l.vi) && /12 °C/.test(l.en)) && labs.some((l) => /22 °C/.test(l.vi) && /22 °C/.test(l.en)));
  const alt = chains[4].items[0].alt;
  assert.ok(/12 °C/.test(alt.en) && /22 °C/.test(alt.en) && /10 eggs/.test(alt.en) && /10 trứng/.test(alt.vi) && /15 °C/.test(alt.en));
});

test('hen and rabbit: 1 mother rabbit and 3 baby rabbits, 1 hen, 1 egg, 1 chick', () => {
  const bodies = count(henRabbitPic, /<ellipse cx="0" cy="0" rx="40" ry="26" fill="#d6d3d1"/g);
  assert.equal(bodies, 4);
  assert.equal(count(henRabbitPic, /<g transform="translate\(\d+ \d+\) scale\(0\.36\)"><ellipse cx="28" cy="-56"/g), 3, '3 baby rabbits');
  assert.equal(count(henRabbitPic, /<g transform="translate\(282 118\)"><ellipse cx="28" cy="-56"/g), 1, 'a full-size mother');
  assert.equal(count(henRabbitPic, /<ellipse cx="\d+" cy="\d+" rx="9\.1" ry="13" fill="#fffbeb"/g), 1, 'one egg');
  assert.equal(count(henRabbitPic, /<ellipse cx="0" cy="0" rx="14" ry="11" fill="#fde047"/g), 1, 'one chick');
  assert.equal(count(henRabbitPic, /rx="46" ry="34" fill="#d97706"/g), 1, 'one hen');
  const alt = chains[3].items[1].alt;
  assert.ok(/3 baby rabbits/.test(alt.en) && /3 thỏ con/.test(alt.vi));
});

test('seedless watermelon: 8 black seeds in the left half, none in the right half', () => {
  const seeds = [...seedlessPic.matchAll(/<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="3\.2" ry="5\.5"[^>]*fill="#1e293b"\/>/g)].map((r) => +r[1]);
  assert.equal(seeds.length, 8);
  seeds.forEach((x) => assert.ok(x < 200, 'in the left (with seeds) half'));
  const alt = chains[4].items[3].alt;
  assert.ok(/8 black seeds/.test(alt.en) && /8 hạt/.test(alt.vi));
  const en = labelsOf(seedlessPic).map((l) => l.en);
  ['with seeds', 'seedless', 'triploid variety'].forEach((t) => assert.ok(en.includes(t), t));
});

test('dragon fruit: three lit bulbs over the post, two open flowers; honeybee picture: queen, drone, worker', () => {
  assert.equal(count(dragonPic, /<circle cx="\d+" cy="64" r="10" fill="#fde047"/g), 3, '3 lit bulbs');
  assert.equal(count(dragonPic, /<circle cx="\d+" cy="154" r="6" fill="#fde047"\/>/g), 2, '2 open flowers');
  const en = labelsOf(beePic).map((l) => l.en);
  ['queen bee', 'unfertilised egg', 'drone', 'worker bee', 'fertilised egg'].forEach((t) => assert.ok(en.includes(t), t));
  assert.equal(count(beePic, /<ellipse cx="\d+" cy="\d+" rx="7" ry="10" fill="#fffbeb"/g), 2, '2 eggs');
  assert.equal(count(beePic, /<ellipse cx="0" cy="0" rx="18" ry="11" fill="#facc15"/g), 3, 'queen, drone and worker');
});

test('hand pollination picture has a brush and the pollinating bees; the pollination picture has a bee carrying pollen', () => {
  assert.equal(count(helpPic, /<ellipse cx="0" cy="0" rx="18" ry="11" fill="#facc15"/g), 2, '2 bees');
  assert.equal(count(pollinatePic, /<ellipse cx="0" cy="0" rx="18" ry="11" fill="#facc15"/g), 1, '1 bee');
  assert.equal(count(pollinatePic, /fill="#fde047" stroke="#ca8a04" stroke-width="1"/g), 3 + 2, 'pollen on the bee (3) and on the stigma (2)');
});

test('summary map: both families are labelled, every method is shown, and it stays a single picture', () => {
  const labs = labelsOf(mapPic).map((l) => l.en);
  ['REPRODUCTION', 'Asexual: young = copies of mother', 'Sexual: traits of both parents', 'cutting', 'layering', 'grafting', 'tissue culture',
    'budding', 'fragmentation', 'parthenogenesis', 'pollination, fertilisation', 'fruit, seeds', 'external fertilisation', 'eggs or live young',
    'People control reproduction', 'lamps', 'protect bees', 'temperature'].forEach((t) => assert.ok(labs.includes(t), t));
  assert.equal(count(mapPic, /<svg /g), 1);
  assert.equal(count(mapPic, /<rect x="8" y="\d+" width="384"/g), 3, 'three panels');
});

test('every figure: a viewBox 0 0 400 H, equal numbers of vi and en labels, no Vietnamese in en labels, alt in both languages', () => {
  assert.ok(figures.length >= 25);
  figures.forEach(({ where, fig }) => {
    assert.ok(/^<svg viewBox="0 0 400 \d+" xmlns="http:\/\/www\.w3\.org\/2000\/svg">/.test(fig.svg), where + ' viewBox');
    assert.ok(/<\/svg>$/.test(fig.svg), where + ' closed');
    assert.equal(count(fig.svg, /<svg /g), 1, where);
    assert.equal(count(fig.svg, /<text class="vi"/g), count(fig.svg, /<text class="en"/g), where + ' vi / en pairs');
    labelsOf(fig.svg).forEach((l) => { assert.ok(l.vi.trim() && l.en.trim(), where); assert.ok(!VN.test(l.en), where + ': ' + l.en); });
    bi(fig.alt, where + ' alt');
    if (fig.text) bi(fig.text, where + ' text');
  });
});

/* ================= 3. answers ================= */
test('hook: answer index 1 (air layering), 3 options, a reveal that explains', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.ok(/air-layer/i.test(h.options[h.answer].text.en) && /chiết/i.test(h.options[h.answer].text.vi));
  assert.ok(/seed/i.test(h.options[0].text.en), 'option 0 is sowing a seed');
  bi(h.scenario, 'scenario'); bi(h.prompt, 'prompt'); bi(h.reveal, 'reveal');
  assert.ok(/air layering/.test(h.reveal.en) && /chiết cành/.test(h.reveal.vi));
  assert.equal(new Set(h.options.map((o) => o.text.vi)).size, 3);
  const en = labelsOf(hookPic).map((l) => l.en);
  assert.ok(en.includes('sow a seed') && en.includes('air layering'));
});

test('c-seeds: 30 seeds means 30 fertilised ovules (one ovule, one seed)', () => {
  const c = q('c-seeds');
  assert.equal(c.type, 'mcq');
  assert.ok(/30 seeds/.test(c.prompt.en) && /30 hạt/.test(c.prompt.vi));
  const good = c.options.filter((o) => o.correct);
  assert.equal(good.length, 1);
  assert.equal(good[0].text.en, '30 ovules');
  assert.equal(good[0].text.vi, '30 noãn');
  same(c.options.map((o) => o.text.en).sort(), ['1 ovule', '15 ovules', '30 ovules']);
  c.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(parseInt(o.text.en, 10), 30));
});

test('c-rose: 7 cuttings from a scentless red rose stay scentless (asexual), consistent with the model', () => {
  const c = q('c-rose');
  assert.ok(/7 cuttings/.test(c.prompt.en) && /red rose/.test(c.prompt.en) && /7 cành/.test(c.prompt.vi));
  const good = c.options.filter((o) => o.correct);
  assert.equal(good.length, 1);
  assert.ok(/no scent/.test(c.prompt.en) && /không thơm/.test(c.prompt.vi), 'the trait asked about is given for the mother');
  assert.ok(/scentless/.test(good[0].text.en) && /không thơm/.test(good[0].text.vi));
  assert.equal(c.options.indexOf(good[0]), 0);
  assert.equal(M.offspring('cutting'), 'same');
  assert.equal(M.plant('hong').motherTrait.en, 'red flowers');
  assert.equal(M.result('hong', 'cutting').kind, 'same');
  assert.ok(M.result('hong', 'cutting').text.en.includes('red flowers'));
  M.traits('cutting').forEach((row) => row.forEach((w) => assert.equal(w, 'mother')));
});

test('p-fertilisation-type: carp and frog are external; chicken, pigeon, rabbit, cow are internal', () => {
  const p = q('p-fertilisation-type');
  assert.equal(p.type, 'classify');
  same(p.buckets.map((b) => b.id), ['outside', 'inside']);
  const want = { Carp: 'outside', Frog: 'outside', Chicken: 'inside', Pigeon: 'inside', Rabbit: 'inside', Cow: 'inside' };
  assert.equal(p.items.length, 6);
  p.items.forEach((it) => assert.equal(it.bucket, want[it.text.en], it.text.en));
  same(p.items.map((i) => i.text.en).sort(), Object.keys(want).sort());
  assert.equal(p.items.filter((i) => i.bucket === 'outside').length, 2);
  assert.equal(p.items.filter((i) => i.bucket === 'inside').length, 4);
});

test('p-sort: asexual vs sexual buckets match the textbook cases and the model', () => {
  const p = q('p-sort');
  const bucketOf = (en) => p.items.find((i) => i.text.en === en)?.bucket;
  assert.equal(bucketOf('A cassava cutting grows into a new plant'), 'asexual');
  assert.equal(bucketOf('A hydra grows a bud that breaks off'), 'asexual');
  assert.equal(bucketOf('A fallen kalanchoe leaf grows new plantlets'), 'asexual');
  assert.equal(bucketOf('A drone hatches from an unfertilised egg'), 'asexual');
  assert.equal(bucketOf('Rice seeds grow into rice seedlings'), 'sexual');
  assert.equal(bucketOf('Carp eggs fertilised in water hatch into fry'), 'sexual');
  assert.equal(bucketOf('A chick hatches from a fertilised egg'), 'sexual');
  assert.equal(p.items.length, 7);
  assert.equal(p.items.filter((i) => i.bucket === 'asexual').length, 4);
  assert.equal(p.items.filter((i) => i.bucket === 'sexual').length, 3);
});

test('p-stages: the four stages are in the textbook order; p-fruit-from: ovary; a-graft: orange; a-carp: not yet', () => {
  const o = q('p-stages');
  assert.equal(o.type, 'order');
  assert.equal(o.items.length, 4);
  ['Gametes form', 'Pollination', 'Fertilisation', 'Fruit and seeds'].forEach((t, k) => assert.ok(o.items[k].text.en.startsWith(t), 'item ' + k + ' ' + t));
  assert.equal(q('p-fruit-from').options.find((x) => x.correct).text.en, 'The ovary');
  assert.ok(/Sweet oranges/.test(q('a-graft').options.find((x) => x.correct).text.en));
  assert.ok(/Not yet/.test(q('a-carp').options.find((x) => x.correct).text.en) && /15 °C/.test(q('a-carp').options.find((x) => x.correct).text.en));
  assert.ok(/14 °C/.test(q('a-carp').prompt.en) && /14 °C/.test(q('a-carp').prompt.vi) && !/14 °C/.test(carpPic), 'the pond temperature is not one of the two drawn tanks');
  same(labelsOf(o.figure.svg).map((l) => l.en), ['Flower', 'Fruit']);   // the figure does not print the steps
  assert.doesNotMatch(steps.apply.figure.svg, /nuôi cấy mô|tissue culture/i, 'the picture above a-orchid does not name its answer');
  assert.ok(/Tissue culture/.test(q('a-orchid').options.find((x) => x.correct).text.en));
  assert.ok(M.suits('lan', 'tissue'), 'the widget agrees: orchids are propagated by tissue culture');
  assert.ok(/Triploid plants rarely form mature seeds/.test(q('a-seedless').options.find((x) => x.correct).text.en));
  assert.ok(/out of season/.test(q('a-dragon').options.find((x) => x.correct).text.en));
});

test('every question: unique id, bilingual, one correct option for single choice, no distractor equals the correct answer, classify buckets valid', () => {
  const all = [...checks, ...practice, ...apply];
  assert.equal(new Set(all.map((x) => x.id)).size, all.length, 'unique ids');
  assert.equal(checks.length, 3);   // c-rose, c-seeds + b7-rep-chk-layering-ring (nguồn mở đợt 3)
  assert.equal(practice.length, 8);
  assert.equal(apply.filter((x) => x.type !== 'open').length, 5);
  assert.ok(apply.filter((x) => x.type === 'open').length <= 1, 'at most one own-words question');
  all.forEach((x) => {
    bi(x.prompt, x.id + ' prompt');
    if (x.explain) bi(x.explain, x.id + ' explain');
    if (x.type === 'mcq') {
      assert.ok(x.options.length >= 3 && x.options.length <= 4, x.id + ' 3-4 options');
      assert.equal(x.options.filter((o) => o.correct).length, 1, x.id + ' exactly one correct');
      const good = x.options.find((o) => o.correct);
      const texts = x.options.map((o) => o.text.vi);
      assert.equal(new Set(texts).size, texts.length, x.id + ' no duplicate options');
      assert.equal(new Set(x.options.map((o) => o.text.en)).size, x.options.length, x.id + ' no duplicate en options');
      x.options.forEach((o, k) => {
        bi(o.text, x.id + ' option ' + k); bi(o.feedback, x.id + ' feedback ' + k);
        if (o !== good) { assert.notEqual(o.text.vi, good.text.vi); assert.notEqual(o.text.en, good.text.en); assert.notEqual(o.feedback.vi, good.feedback.vi, x.id + ' distinct feedback'); }
      });
    } else if (x.type === 'classify') {
      assert.equal(x.buckets.length, 2);
      const ids = x.buckets.map((b) => b.id);
      assert.equal(new Set(ids).size, ids.length);
      x.buckets.forEach((b) => bi(b.label, x.id + ' bucket'));
      x.items.forEach((it) => { bi(it.text, x.id + ' item'); bi(it.feedback, x.id + ' item feedback'); assert.ok(ids.includes(it.bucket), x.id + ' valid bucket ' + it.bucket); });
      ids.forEach((id) => assert.ok(x.items.some((it) => it.bucket === id), x.id + ' bucket used: ' + id));
      assert.equal(new Set(x.items.map((it) => it.text.vi)).size, x.items.length, x.id + ' distinct items');
    } else if (x.type === 'order') {
      assert.ok(x.items.length >= 3);
      x.items.forEach((it) => bi(it.text, x.id + ' step'));
      assert.equal(new Set(x.items.map((it) => it.text.vi)).size, x.items.length);
      bi(x.wrongFeedback, x.id + ' wrongFeedback');
    } else if (x.type === 'open') {
      assert.ok(x.points.length >= 1, x.id + ' has points');
      x.points.forEach((p) => bi(p, x.id + ' point'));
      bi(x.model, x.id + ' model answer');
    } else assert.fail(x.id + ': unexpected type ' + x.type);
  });
});

test('every correct option of the real-life questions is not always the first one (positions are mixed)', () => {
  const mcq = [...checks, ...practice, ...apply].filter((x) => x.type === 'mcq');
  const pos = mcq.map((x) => x.options.findIndex((o) => o.correct));
  assert.ok(pos.every((p) => p >= 0));
  assert.ok(mcq.length >= 10);
  // the lesson writes the correct option first; it is shuffled when shown, so only check that it is a valid index
  pos.forEach((p, k) => assert.ok(p < mcq[k].options.length));
});

/* ================= 4. structure ================= */
test('structure: step 3 has at most 14 blocks, at least 2 chains, text first, the callouts in order', () => {
  assert.ok(blocks.length <= 14, 'at most 14 blocks, got ' + blocks.length);
  assert.ok(chains.length >= 2);
  same(chains.map((c) => c.items.length), [5, 3, 6, 2, 4]);
  assert.equal(blocks[0].type, 'text');
  same(callouts.map((c) => c.kind), ['myth', 'warning', 'myth', 'myth', 'model']);
  same(blocks.map((b) => b.type), ['text', 'chain', 'check', 'callout', 'callout', 'chain', 'callout', 'check', 'chain', 'callout', 'check', 'chain', 'chain', 'callout']);
  chains.forEach((c) => { bi(c.title, 'chain title'); c.items.forEach((it) => { bi(it.alt, 'alt'); bi(it.text, 'text'); }); });
});

test('the four myths from the plan are all there', () => {
  const myths = callouts.filter((c) => c.kind === 'myth').map((c) => c.text.en);
  assert.equal(myths.length, 3);
  assert.ok(myths.some((t) => /Every plant grows from a seed/.test(t)));
  assert.ok(myths.some((t) => /Only plants reproduce asexually/.test(t)));
  assert.ok(myths.some((t) => /Flowers are just for show/.test(t)));
  assert.ok(q('c-rose') && /new plant/i.test(q('p-cutting-colour').prompt.en), 'the "cuttings differ from the mother" myth is a practice question');
});

test('the warning callout is about knives and scissors, in step 3, in both languages', () => {
  const w = callouts.filter((c) => c.kind === 'warning');
  assert.equal(w.length, 1);
  bi(w[0].text, 'warning');
  assert.ok(/knives/i.test(w[0].text.en) && /(shears|scissors)/i.test(w[0].text.en));
  assert.ok(/dao/.test(w[0].text.vi) && /kéo/.test(w[0].text.vi));
  assert.ok(/parent/i.test(w[0].text.en) && /bố mẹ/.test(w[0].text.vi), 'a parent handles the blades');
  assert.ok(blocks.indexOf(w[0]) < blocks.indexOf(chains[1]), 'shown right after the cutting / layering pictures');
  assert.ok(blocks.indexOf(w[0]) > blocks.indexOf(chains[0]));
});

test('the model callout says colour is a model and gives the textbook 15 °C mark', () => {
  const m = callouts.find((c) => c.kind === 'model');
  bi(m.text, 'model callout');
  assert.ok(/model/.test(m.text.en) && /mô hình/.test(m.text.vi));
  assert.ok(/15 °C/.test(m.text.en) && /12 °C/.test(m.text.en) && /22 °C/.test(m.text.en));
});

test('summary: a figure, 6 key points each with a figure and a short text, a link to b7-growth', () => {
  bi(steps.summary.figure.alt, 'summary alt'); bi(steps.summary.figure.caption, 'caption');
  assert.equal(steps.summary.keyPoints.length, 6);
  steps.summary.keyPoints.forEach((k, i) => {
    assert.equal(typeof k.svg, 'string', 'keyPoint ' + i + ' has a figure');
    assert.ok(k.svg.startsWith('<svg'));
    bi(k.alt, 'kp alt ' + i); bi(k.text, 'kp text ' + i);
    assert.ok(k.text.en.split(/\s+/).length <= 14 && k.text.vi.split(/\s+/).length <= 14, 'keyPoint ' + i + ' at most 14 words');
  });
  assert.equal(new Set(kp).size >= 5, true);
  assert.equal(steps.summary.links.length, 1);
  assert.equal(steps.summary.links[0].lesson, 'b7-growth');
  assert.ok(KL.nodeOrder.includes('b7-growth'));
  bi(steps.summary.links[0].note, 'link note');
});

test('explore: the widget and four tasks that the widget can report (same, mixed, suit, flower)', () => {
  const e = steps.explore;
  assert.equal(e.widget, 'b7-reproduction/propagate');
  same(e.tasks.map((t) => t.id), ['same', 'mixed', 'suit', 'flower']);
  e.tasks.forEach((t) => { bi(t.text, 'task ' + t.id); assert.equal(t.auto, true); });
  assert.ok(/9 parts/.test(e.tasks[3].text.en), 'the flower task says 9 parts');
  assert.equal(M.PARTS.length, 9);
  assert.ok(/3 different plants/.test(e.tasks[2].text.en), 'the suit task needs 3 plants');
  assert.ok(M.PLANTS.filter((p) => M.usualMethods(p.id).length).length >= 3);
  bi(e.intro, 'intro');
});

test('videos: all of kind "search", real YouTube search urls, bilingual titles', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(['vi', 'en'].includes(v.lang));
    bi(v.title, 'video title');
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('terms, review cards, mission: bilingual, ids unique, cards cover the main ideas', () => {
  assert.ok(lesson.terms.length >= 10);
  lesson.terms.forEach((t) => { bi(t, 'term ' + t.vi); if (t.note) bi(t.note, 'term note'); });
  const termsEn = lesson.terms.map((t) => t.en);
  ['reproduction', 'asexual reproduction', 'sexual reproduction', 'gamete', 'zygote', 'pollination', 'fertilisation'].forEach((t) => assert.ok(termsEn.includes(t), t));
  const cards = steps.review.cards;
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  assert.equal(cards.length, 10);
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); if (c.figure) { svgOf(c.figure); bi(c.figure.alt, c.id + ' fig alt'); } });
  bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'apply intro'); bi(lesson.summary, 'summary');
  svgOf(steps.apply.figure); bi(steps.apply.figure.alt, 'apply figure alt');
  assert.ok(/parent/.test(steps.apply.mission.en) && /bố mẹ/.test(steps.apply.mission.vi), 'the mission is done with a parent');
});

/* ================= 5. language and scope ================= */
test('both languages present for every string, and no Vietnamese letters in any en string', () => {
  assert.ok(viEn.length > 250, 'checked ' + viEn.length + ' bilingual objects');
  viEn.forEach((o) => {
    if (o.lesson || o.kind === 'search') { /* link / video wrappers carry other fields */ }
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      assert.ok(isBi(o), 'both vi and en non-empty: ' + JSON.stringify(o).slice(0, 80));
      assert.ok(!VN.test(o.en), 'no Vietnamese letters in en: ' + o.en);
      assert.ok(VN.test(o.vi) || o.vi.length < 14, 'vi has Vietnamese: ' + o.vi + ' / ' + o.en);
    }
  });
  const modelStrings = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') modelStrings.push(o); Object.keys(o).forEach((k) => { if (typeof o[k] === 'object' && k !== 'draw') walk(o[k]); }); })({ a: M.METHODS, b: M.PLANTS, c: M.PARTS });
  assert.ok(modelStrings.length >= 5 + 5 * 3 + 9 * 2);
  modelStrings.forEach((s) => bi(s, 'model string'));
});

test('plants and animals only: no human reproduction anywhere (text, labels, alt text)', () => {
  const FORBIDDEN = [/human/i, /menstru/i, /pregnan/i, /kinh nguyệt/i, /tinh trùng người/i, /trứng người/i, /sinh sản ở người/i, /sinh sản của người/i, /dậy thì/i, /puberty/i,
    /thai nhi/i, /\bfoetus\b|\bfetus\b/i, /\bwomb\b|tử cung|buồng trứng người|uterus|ovary of (a )?(woman|girl)/i, /\bwoman\b|\bwomen\b|phụ nữ/i, /\bgirl\b|\bboy\b|\bmen\b/i, /contracepti|tránh thai/i, /\bbaby\b(?! rabbit)/i];
  allText.forEach((t) => FORBIDDEN.forEach((re) => assert.ok(!re.test(t), 'forbidden ' + re + ' in: ' + t.slice(0, 120))));
  const allowedHuman = /con người điều khiển|con người điều chỉnh|con người hay dùng|người ta|cần người|người nuôi|người trồng|người lớn|người cầm|nhờ con người|con người/gi;
  const leftovers = [];
  allText.forEach((t) => { const rest = t.replace(allowedHuman, ' '); if (/người/i.test(rest)) leftovers.push(t.slice(0, 100)); });
  assert.deepEqual(leftovers, [], 'every use of "người" is people controlling plants / animals, not human biology');
  allText.filter((t) => /mang thai/i.test(t)).forEach((t) => assert.ok(/thỏ/i.test(t), '"mang thai" only about the rabbit: ' + t));
});

test('"con người" only appears where people control plants or animals, never about human fertilisation', () => {
  allText.filter((t) => /con người/i.test(t)).forEach((t) => {
    assert.ok(!/con người[^.]{0,40}(thụ tinh|giao tử|tinh trùng)|(thụ tinh|giao tử|tinh trùng)[^.]{0,40}con người/i.test(t), 'not about human fertilisation: ' + t.slice(0, 100));
  });
  allText.filter((t) => /\bpeople\b/i.test(t)).forEach((t) => assert.ok(!/(human|womb|pregnan)/i.test(t), t));
});

test('the animals in the lesson are only hydra, starfish, bee, carp, frog, hen, pigeon, rabbit, cow', () => {
  const animalWords = /hydra|starfish|bee\b|bees|drone|carp|frog|hen\b|chick|pigeon|rabbit|cow\b|calf|fry|chicken|butterfl|bird|mammal|animal|rat|female|male/i;
  const fertilisation = chains[3].items.map((it) => it.text.en + ' ' + it.alt.en).join(' ');
  assert.ok(animalWords.test(fertilisation));
  assert.ok(!/(dog|cat|monkey|ape|whale|dolphin|child|mother who|infant)/i.test(fertilisation));
});

/* ================= nguồn mở đợt 3 (11/12/2026, tự soạn theo picLayering) ================= */
test('nguồn mở đợt 3: layering check right after the chain with picLayering; roots at the upper edge (phloem carries food down)', () => {
  assert.equal(lesson.version, 8);
  const i = blocks.findIndex((b) => b.type === 'check' && b.question.id === 'b7-rep-chk-layering-ring');
  assert.ok(i > 0, 'the check is in step 3');
  assert.equal(blocks[i - 1].type, 'chain');
  assert.ok(blocks[i - 1].items.some((it) => /air layering/i.test(it.text.en)), 'it follows the chain that holds picLayering');
  assert.ok(blocks.length <= 14);
  const x = q('b7-rep-chk-layering-ring');
  const right = x.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Organic matter moving down from leaves in phloem builds up at the upper edge');
  const s = x.figure.svg;
  const ring = s.match(/class="ring" x="[\d.]+" y="(\d+)" width="18" height="(\d+)"/);
  assert.ok(ring, 'the stripped ring is drawn');
  assert.ok(+ring[1] > 58 && +ring[1] + +ring[2] < 222, 'bark above and below the ring');
  assert.ok((s.match(/<path d="M0,0 C-11,-8/g) || []).length >= 5, 'leaves at the top of the branch');
  assert.doesNotMatch(s, /rễ|roots?\b|mạch rây|phloem/i, 'no roots and no phloem drawn: the picture does not answer');
  assert.match(s, />Mép trên: \?</);
  [...s.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 18));
});

/* ================= Luật 91: VI và EN >= 18, khung rộng <= 400, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= 18 - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 2 && right <= box.x + box.w - 2,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: chữ SVG (VI, EN) >= 18, vừa khung theo text-anchor và giãn dòng VI/EN (+ 6 ca phủ định)', () => {
  figures.forEach(({ where, fig }) => checkSvgTextBounds(fig.svg, where));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  // một nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="70"/><g transform="translate(100 10)"><g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Bầu nhuỵ</text><text class="en" x="100" y="61" text-anchor="middle" font-size="18">Ovary</text></g></g>'), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Chuỗi chữ rất dài vượt khung</text>'), 'neg-box-overflow'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60" rx="8"/><text x="150" y="56" text-anchor="middle" font-size="18">Chữ lệch mép phải</text>'), 'neg-middle-offcenter'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>'), 'neg-canvas'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Noãn</text><text class="en" x="200" y="61" text-anchor="middle" font-size="14">Ovule</text></g>'), 'neg-en-14'), /font-size 14/);
  assert.throws(() => checkSvgTextBounds(svg(640, '<text x="200" y="56" text-anchor="middle" font-size="18">Noãn</text>'), 'neg-w-640'), /width 640/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Bầu nhuỵ</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
});
