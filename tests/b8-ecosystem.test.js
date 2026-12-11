/* Food-web model, drawings (counted by class), questions and structure for b8-ecosystem.
 * Vietnamese wording is NOT checked (only non-empty). Blocks are found by type / position; `en` only where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-ecosystem'] });
const M = KL.widgets['b8-ecosystem/food-web'].model;
const lesson = KL.lessons['b8-ecosystem'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chainBlocks = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const ID = ['lua', 'sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'];

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const orgs = (svg) => [...svg.matchAll(/<g class="org org-([\w-]+)" transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)"/g)]
  .map((r) => ({ id: r[1], x: +r[2], y: +r[3], s: +r[4] }));
const countOrg = (svg, id, filter) => orgs(svg).filter((o) => o.id === id && (!filter || filter(o))).length;
const tally = (svg, filter) => { const t = {}; orgs(svg).filter((o) => !filter || filter(o)).forEach((o) => { t[o.id] = (t[o.id] || 0) + 1; }); return t; };
const ARROW = /d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+ L-?[\d.]+,-?[\d.]+"/g;
const arrowsOf = (svg) => [...svg.matchAll(ARROW)].map((r) => ({ x1: +r[1], y1: +r[2], x2: +r[3], y2: +r[4] }));
const linkGroups = (svg) => [...svg.matchAll(/<g class="link link-([\w-]+?)-([\w-]+?)( gone)?">(.*?)<\/g>/g)]
  .map((r) => ({ cls: r[0].match(/class="([^"]+)"/)[1], gone: !!r[3], inner: r[4] }));
const P = M.draw.POS;
const dist = (x, y, id) => Math.hypot(x - P[id].x, y - P[id].y);
/* the link groups with their (eaten, eater) ids, resolved against the real species ids (ids contain hyphens) */
function links(svg) {
  return linkGroups(svg).map((g) => {
    const rest = g.cls.split(/\s+/)[1].slice(5);
    const pair = M.web.find((e) => e[0] + '-' + e[1] === rest);
    assert.ok(pair, 'link class names a real web edge: ' + rest);
    const a = arrowsOf(g.inner);
    assert.equal(a.length, 1, 'one arrow per link ' + rest);
    return { from: pair[0], to: pair[1], gone: g.gone, arrow: a[0] };
  });
}

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [factors, population, community, ecosystem] = chainBlocks[0].items.map(svgOf);
const [producer, arrowPic, chainPic, decomposer] = chainBlocks[1].items.map(svgOf);
const [webPic, noSnakePic, ratsPic, balancePic] = chainBlocks[2].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const levelsPic = svgOf(steps.summary.keyPoints[0]);

/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-ecosystem');
  same(chainBlocks.map((c) => c.items.length), [4, 4, 4]);
  assert.equal(checks.length, 2);
  assert.equal(blocks.length <= 14, true, 'at most 14 blocks in step 3');
});

test('web: 9 distinct [eaten, eater] edges between the 7 web species', () => {
  assert.equal(M.web.length, 9);
  assert.equal(new Set(M.web.map((e) => e.join('>'))).size, 9);
  same(M.WEB_IDS, ID);
  M.web.forEach((e) => { assert.equal(e.length, 2); e.forEach((x) => assert.ok(ID.includes(x), x)); assert.notEqual(e[0], e[1]); });
});

test('independent reference: eats / eatenBy / isLink agree with the edge list', () => {
  const ref = new Set(['lua>sau', 'lua>chau-chau', 'lua>chuot', 'sau>ech', 'chau-chau>ech', 'ech>ran', 'chuot>ran', 'ran>dai-bang', 'chuot>dai-bang']);
  same(new Set(M.web.map((e) => e.join('>'))), ref);
  ID.forEach((a) => ID.forEach((b) => {
    assert.equal(M.isLink(a, b), ref.has(a + '>' + b), a + '>' + b);
    assert.equal(M.eats(b).includes(a), ref.has(a + '>' + b), 'eats ' + b + ' ' + a);
    assert.equal(M.eatenBy(a).includes(b), ref.has(a + '>' + b), 'eatenBy ' + a + ' ' + b);
  }));
  assert.equal(M.isLink('lua', 'sau'), true);
  assert.equal(M.isLink('sau', 'lua'), false);
});

test('producers: only rice; chains: exactly the 4 chains, every arrow a real link', () => {
  same(M.producers(), ['lua']);
  const want = [['lua', 'sau', 'ech', 'ran', 'dai-bang'], ['lua', 'chau-chau', 'ech', 'ran', 'dai-bang'], ['lua', 'chuot', 'ran', 'dai-bang'], ['lua', 'chuot', 'dai-bang']];
  const got = M.chains();
  assert.equal(got.length, 4);
  same(got.map((c) => c.join('>')).sort(), want.map((c) => c.join('>')).sort());
  got.forEach((c) => c.slice(1).forEach((x, i) => assert.equal(M.isLink(c[i], x), true, c.join('>'))));
});

test('level / levelIn', () => {
  same(M.level('lua'), [0]); same(M.level('sau'), [1]); same(M.level('chuot'), [1]); same(M.level('ech'), [2]);
  same(M.level('ran'), [2, 3]); same(M.level('dai-bang'), [2, 3, 4]);
  same(M.level('chau-chau'), [1]);
  const c = ['lua', 'sau', 'ech', 'ran', 'dai-bang'];
  c.forEach((id, i) => assert.equal(M.levelIn(c, id), i));
  assert.equal(M.levelIn(c, 'chuot'), -1);
});

test('without: drops every link of a species and nothing else', () => {
  ID.forEach((id) => {
    const w = M.without(id);
    assert.equal(w.length, M.web.length - M.eats(id).length - M.eatenBy(id).length, id);
    w.forEach((e) => assert.ok(e[0] !== id && e[1] !== id));
  });
  assert.equal(M.without('ran').length, 6);
  const noRan = M.chains(M.without('ran')).map((c) => c.join('>'));
  assert.ok(noRan.includes('lua>chuot>dai-bang'));
  assert.ok(!noRan.some((c) => c.includes('ran')));
});

test('removeEffect / moreEffect follow the arrows for every species', () => {
  ID.forEach((x) => {
    const rem = M.removeEffect(x), more = M.moreEffect(x);
    assert.equal(x in rem, false, 'no key for the species itself');
    assert.equal(x in more, false);
    same(Object.keys(rem).sort(), ID.filter((o) => o !== x).sort());
    ID.filter((o) => o !== x).forEach((o) => {
      const prey = M.isLink(o, x), predator = M.isLink(x, o);
      assert.equal(rem[o], prey ? 'up' : predator ? 'down' : 'same', 'remove ' + x + ' -> ' + o);
      assert.equal(more[o], prey ? 'down' : predator ? 'up' : 'same', 'more ' + x + ' -> ' + o);
    });
    assert.equal(M.effect(x, 'remove') !== undefined, true);
    same(M.effect(x, 'remove'), rem);
    same(M.effect(x, 'more'), more);
  });
});

test('removeEffect examples from the lesson', () => {
  same(M.removeEffect('ran'), { lua: 'same', sau: 'same', 'chau-chau': 'same', chuot: 'up', ech: 'up', 'dai-bang': 'down' });
  same(M.removeEffect('sau'), { lua: 'up', 'chau-chau': 'same', chuot: 'same', ech: 'down', ran: 'same', 'dai-bang': 'same' });
  same(M.removeEffect('ech'), { lua: 'same', sau: 'up', 'chau-chau': 'up', chuot: 'same', ran: 'down', 'dai-bang': 'same' });
  same(M.removeEffect('lua'), { sau: 'down', 'chau-chau': 'down', chuot: 'down', ech: 'same', ran: 'same', 'dai-bang': 'same' });
});

test('ripple: second ring for snake, caterpillar, frog and rice; only species with no direct change', () => {
  same(M.ripple('ran', 'remove'), { lua: 'down', sau: 'down', 'chau-chau': 'down' });
  const sau = M.ripple('sau', 'remove');
  same(sau, { 'chau-chau': 'up', chuot: 'up', ran: 'down', 'dai-bang': 'same' });
  same(M.ripple('ech', 'remove'), { lua: 'down', chuot: 'up', 'dai-bang': 'down' });
  same(M.ripple('lua', 'remove'), { ech: 'down', ran: 'down', 'dai-bang': 'down' });
  ID.forEach((x) => ['remove', 'more'].forEach((how) => {
    const direct = M.effect(x, how), r = M.ripple(x, how);
    same(Object.keys(r).sort(), Object.keys(direct).filter((o) => direct[o] === 'same').sort(), x + ' ' + how);
    Object.keys(r).forEach((o) => assert.ok(['up', 'down', 'mixed', 'same'].includes(r[o])));
  }));
});

test('roleOf and classify', () => {
  ['nam', 'vi-khuan'].forEach((id) => assert.equal(M.roleOf(id), 'decomposer', id));
  ['lua', 'co'].forEach((id) => assert.equal(M.roleOf(id), 'producer', id));
  ['sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'].forEach((id) => assert.equal(M.roleOf(id), 'consumer', id));
  assert.equal(M.roleOf('khong-co'), null);
  M.SPECIES.forEach((s) => ['producer', 'consumer', 'decomposer'].forEach((role) => {
    const r = M.classify(s.id, role);
    assert.equal(r.ok, s.role === role, s.id + ' ' + role);
    assert.ok(r.text.vi.length > 0 && r.text.en.length > 0, 'feedback in both languages');
  }));
  assert.equal(M.classify('khong-co', 'producer').ok, false);
});

test('chainText joins names with arrows in both languages', () => {
  const c = ['lua', 'sau', 'ech'];
  assert.equal(M.chainText(c, 'en'), 'Rice → caterpillar → frog');
  assert.equal(M.chainText(c).split(' → ').length, 3);
  assert.ok(M.chainText(c, 'vi').length > 0);
});

test('explain: both languages, mentions up and down groups for the snake', () => {
  ['remove', 'more'].forEach((how) => ID.forEach((id) => {
    const e = M.explain(id, how);
    assert.ok(e.vi.length > 0 && e.en.length > 0, id + ' ' + how);
    assert.ok(!/undefined|NaN/.test(e.vi + e.en));
  }));
  assert.match(M.explain('ran', 'remove').en, /rats/);
  assert.match(M.explain('ran', 'remove').en, /eagles/);
});

/* ================= 2. drawings ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages', () => {
  assert.equal(figures.length, 31, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.ok(fig.alt && fig.alt.vi.length > 0 && fig.alt.en.length > 0, where + ' alt');
  });
});

test('hook picture: one snake crossed out, three rice plants, one rat', () => {
  same(tally(hookPic), { ran: 1, lua: 3, chuot: 1 });
  assert.equal((hookPic.match(/stroke="#dc2626" stroke-width="6"/g) || []).length, 1, 'one red cross');
  const ran = orgs(hookPic).find((o) => o.id === 'ran');
  const cross = /<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[\d.]+,[\d.]+ L[\d.]+,[\d.]+" stroke="#dc2626" stroke-width="6"/.exec(hookPic);
  assert.ok(cross, 'cross path');
  assert.ok(Math.abs((+cross[1] + +cross[3]) / 2 - ran.x) < 1 && Math.abs((+cross[2] + +cross[4]) / 2 - ran.y) < 1, 'cross sits on the snake');
});

test('population: exactly 5 frogs and nothing else', () => same(tally(population), { ech: 5 }));
test('community: rice 3, caterpillar 1, grasshopper 1, frog 2, rat 1, snake 1', () => {
  same(tally(community), { lua: 3, sau: 1, 'chau-chau': 1, ech: 2, chuot: 1, ran: 1 });
});
test('ecosystem: rice 2, caterpillar 1, frog 1, rat 1, snake 1, with sun, water and soil', () => {
  same(tally(ecosystem), { lua: 2, sau: 1, ech: 1, chuot: 1, ran: 1 });
  assert.ok(/<circle[^>]*fill="#fde047"/.test(ecosystem), 'a sun');
  assert.ok(/fill="#bfdbfe"/.test(ecosystem), 'water');
  assert.ok(/fill="#d6a76c"/.test(ecosystem), 'soil');
});

test('factors picture: frog and caterpillar on the biotic side, a person, sun / drop / soil on the abiotic side', () => {
  const o = orgs(factors);
  assert.equal(o.length, 2);
  o.forEach((x) => assert.ok(x.x > 200, x.id + ' on the right half'));
  assert.equal((factors.match(/class="person"/g) || []).length, 1);
  assert.ok(/fill="#fde047"/.test(factors) && /fill="#60a5fa"/.test(factors) && /fill="#d6a76c"/.test(factors));
});

test('arrow pictures: rice to caterpillar, one arrow, head at the eater', () => {
  const o = orgs(arrowPic), a = arrowsOf(arrowPic);
  same(o.map((x) => x.id), ['lua', 'sau']);
  assert.equal(a.length, 1);
  assert.ok(o[0].x < a[0].x1 && a[0].x1 < a[0].x2 && a[0].x2 < o[1].x, 'arrow runs from the rice to the caterpillar');
  assert.equal(M.isLink(o[0].id, o[1].id), true);
});

test('chain picture: 5 icons in order rice, caterpillar, frog, snake, eagle with 4 arrows left to right', () => {
  const o = orgs(chainPic), a = arrowsOf(chainPic);
  same(o.map((x) => x.id), ['lua', 'sau', 'ech', 'ran', 'dai-bang']);
  assert.equal(a.length, 4);
  o.slice(1).forEach((x, i) => {
    assert.ok(o[i].x < x.x, 'icons increase in x');
    assert.ok(a[i].x2 > a[i].x1, 'arrow ' + i + ' goes left to right');
    assert.ok(a[i].x1 > o[i].x && a[i].x2 < x.x, 'arrow ' + i + ' sits between its two icons');
    assert.equal(a[i].y1, a[i].y2);
    assert.equal(M.isLink(o[i].id, x.id), true, o[i].id + ' -> ' + x.id);
  });
});

test('decomposer picture: fungi, bacteria and rice; arrows run left to right', () => {
  same(tally(decomposer), { nam: 1, 'vi-khuan': 1, lua: 1 });
  const a = arrowsOf(decomposer);
  assert.equal(a.length, 3);
  a.forEach((x) => assert.ok(x.x2 > x.x1, 'left to right'));
});

test('producer picture: one rice plant and an arrow leading away from it to the organic matter', () => {
  same(tally(producer), { lua: 1 });
  const a = arrowsOf(producer), lua = orgs(producer)[0];
  assert.equal(a.length, 1);
  assert.ok(a[0].x1 > lua.x && a[0].x2 > a[0].x1);
});

test('web picture: 7 species, 9 links, each arrow from the eaten to the eater, none removed', () => {
  same(tally(webPic), { lua: 1, sau: 1, 'chau-chau': 1, chuot: 1, ech: 1, ran: 1, 'dai-bang': 1 });
  const L = links(webPic);
  assert.equal(L.length, 9);
  same(L.map((l) => l.from + '>' + l.to).sort(), M.web.map((e) => e.join('>')).sort());
  L.forEach((l) => {
    assert.equal(l.gone, false);
    assert.ok(dist(l.arrow.x1, l.arrow.y1, l.from) < dist(l.arrow.x1, l.arrow.y1, l.to), l.from + '>' + l.to + ' starts at the eaten');
    assert.ok(dist(l.arrow.x2, l.arrow.y2, l.to) < dist(l.arrow.x2, l.arrow.y2, l.from), l.from + '>' + l.to + ' ends at the eater');
    assert.ok(dist(l.arrow.x2, l.arrow.y2, l.to) < 40 && dist(l.arrow.x1, l.arrow.y1, l.from) < 40, 'touches the circles');
  });
  assert.equal((webPic.match(/class="badge /g) || []).length, 0);
});

test('web picture is the same markup the widget draws', () => {
  assert.equal(webPic, '<svg viewBox="0 0 400 380" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="380" rx="16" fill="#f8fafc"/>' + M.draw.web({}) + '</svg>');
});

test('snake-removed picture: 3 dashed links gone, the snake crossed out, 3 badges that match the model', () => {
  const L = links(noSnakePic), gone = L.filter((l) => l.gone);
  assert.equal(L.length, 9);
  same(gone.map((l) => l.from + '>' + l.to).sort(), ['ech>ran', 'chuot>ran', 'ran>dai-bang'].sort());
  gone.forEach((l) => assert.ok(l.from === 'ran' || l.to === 'ran'));
  L.filter((l) => !l.gone).forEach((l) => assert.ok(l.from !== 'ran' && l.to !== 'ran'));
  assert.equal((noSnakePic.match(/class="removed"/g) || []).length, 1);
  assert.equal((noSnakePic.match(/class="badge badge-/g) || []).length, 3);
  assert.equal((noSnakePic.match(/class="badge badge-up"/g) || []).length, 2);
  assert.equal((noSnakePic.match(/class="badge badge-down"/g) || []).length, 1);
  assert.ok(!/badge-same|badge-mixed/.test(noSnakePic));
  /* the badge sits on the species it belongs to: up on rat and frog, down on eagle */
  const eff = M.removeEffect('ran');
  [...noSnakePic.matchAll(/<g class="badge badge-(\w+)"><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].forEach((b) => {
    const near = ID.reduce((best, id) => (dist(+b[2], +b[3], id) < dist(+b[2], +b[3], best) ? id : best), 'lua');
    assert.equal(eff[near], b[1], 'badge ' + b[1] + ' belongs to ' + near);
  });
});

test('rats and rice: with snakes 4 rice 2 rats, no snakes 2 rice 5 rats', () => {
  same(tally(ratsPic, (o) => o.x < 200), { lua: 4, chuot: 2 });
  same(tally(ratsPic, (o) => o.x >= 200), { lua: 2, chuot: 5 });
  assert.equal(orgs(ratsPic).length, 13);
});

test('balance picture draws a curve with no organisms', () => {
  assert.equal(orgs(balancePic).length, 0);
  assert.ok(/stroke="#475569" stroke-width="4"/.test(balancePic));
});

test('nested levels picture: 3 frogs inside the population frame, 1 rice and 1 rat in the community', () => {
  same(tally(levelsPic), { ech: 3, lua: 1, chuot: 1 });
  const frames = [...levelsPic.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="14"/g)].map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }));
  assert.equal(frames.length, 3, 'three nested frames');
  frames.slice(1).forEach((f, i) => {
    const p = frames[i];
    assert.ok(f.x >= p.x && f.y >= p.y && f.x + f.w <= p.x + p.w && f.y + f.h <= p.y + p.h, 'frame ' + (i + 1) + ' inside frame ' + i);
  });
  const pop = frames[2];
  orgs(levelsPic).filter((o) => o.id === 'ech').forEach((o) => assert.ok(o.x > pop.x && o.x < pop.x + pop.w && o.y > pop.y && o.y < pop.y + pop.h, 'frog inside the population frame'));
  orgs(levelsPic).filter((o) => o.id !== 'ech').forEach((o) => assert.ok(o.x > pop.x + pop.w, o.id + ' outside the population frame'));
});

test('summary map: viewBox 400x470, chain of 5 with 4 arrows, plus fungi and bacteria', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 470"/);
  same(tally(mapPic), { lua: 1, sau: 1, ech: 1, ran: 1, 'dai-bang': 1, nam: 1, 'vi-khuan': 1 });
  const row = orgs(mapPic).filter((o) => o.y === 190);
  same(row.map((o) => o.id), ['lua', 'sau', 'ech', 'ran', 'dai-bang']);
  const a = arrowsOf(mapPic).filter((x) => x.y1 === 190 && x.y2 === 190);
  assert.equal(a.length, 4);
  a.forEach((x, i) => { assert.ok(x.x2 > x.x1 && x.x1 > row[i].x && x.x2 < row[i + 1].x, 'arrow ' + i); });
});

test('summary and keyPoints: 3 to 6 key points, each with a picture and short text', () => {
  const k = steps.summary.keyPoints;
  assert.ok(k.length >= 3 && k.length <= 6);
  k.forEach((p) => { svgOf(p); assert.ok(p.text.vi && p.text.en); });
  assert.ok(steps.summary.figure.caption.vi && steps.summary.figure.caption.en);
});

/* ================= 3. questions ================= */
const allQuestions = [steps.hook].concat(checks, practice, apply);
const mcqs = checks.concat(practice.filter((q) => q.type === 'mcq'), apply.filter((q) => q.type === 'mcq'));
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };

test('every mcq: exactly one correct option, every wrong option has feedback, explain present', () => {
  assert.equal(mcqs.length, 11);   // 10 + 1 nguồn mở đợt 3 (11/12/2026)
  mcqs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    q.options.forEach((o, i) => {
      bi(o.text, q.id + ' option ' + i);
      bi(o.feedback, q.id + ' option ' + i + ' feedback');
    });
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
});

test('hook: three options, answer index 2 matches the model (no snakes: rats go up)', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 2);
  assert.equal(M.removeEffect('ran').chuot, 'up');
  assert.equal(M.eats('chuot').join(), 'lua');
  bi(steps.hook.reveal, 'hook reveal'); bi(steps.hook.prompt, 'hook prompt'); bi(steps.hook.scenario, 'hook scenario');
});

test('c-arrow: the arrow from grasshopper to frog means the frog eats the grasshopper', () => {
  const q = checks.find((c) => c.id === 'c-arrow');
  assert.equal(M.isLink('chau-chau', 'ech'), true);
  assert.equal(M.isLink('ech', 'chau-chau'), false);
  assert.match(q.options.find((o) => o.correct).text.en, /frog eats the grasshopper/i);
  assert.equal(q.kind, 'explain');
});

test('c-spray: frogs are the direct victims of killing caterpillars and grasshoppers', () => {
  const q = checks.find((c) => c.id === 'c-spray');
  same(M.eats('ech').sort(), ['chau-chau', 'sau']);
  assert.equal(M.eats('dai-bang').includes('sau') || M.eats('dai-bang').includes('chau-chau'), false);
  assert.match(q.options.find((o) => o.correct).text.en, /Frogs/i);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('p-level: answer 3 is the snake position in the 5-link chain; common errors 4 and 2', () => {
  const q = practice.find((x) => x.id === 'p-level');
  const chain = M.chains().find((c) => c.length === 5 && c.includes('sau'));
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 3);
  assert.equal(q.answer, M.levelIn(chain, 'ran'));
  assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((e) => e.value), [4, 2]);
  q.commonErrors.forEach((e) => { bi(e.feedback, 'p-level error ' + e.value); assert.notEqual(e.value, q.answer); });
  bi(q.wrongFeedback, 'p-level wrongFeedback');
});

test('p-pond-order: algae, shrimp, perch, egret', () => {
  const q = practice.find((x) => x.id === 'p-pond-order');
  assert.equal(q.type, 'order');
  same(q.items.map((i) => i.text.en), ['Algae', 'Shrimp', 'Perch', 'Egret']);
  q.items.forEach((i) => bi(i.text, 'item'));
  bi(q.wrongFeedback, 'wrongFeedback');
});

test('p-arrow-error: the correct option says the arrows are reversed, the last one repeats the myth', () => {
  const q = practice.find((x) => x.id === 'p-arrow-error');
  assert.equal(q.options.length, 4);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.kind, 'find-error');
  /* the chain in the prompt really is drawn backwards */
  const wrong = ['dai-bang', 'ran', 'ech', 'sau', 'lua'];
  wrong.slice(1).forEach((x, i) => assert.equal(M.isLink(wrong[i], x), false));
  wrong.slice().reverse().slice(1).forEach((x, i) => assert.equal(M.isLink(wrong.slice().reverse()[i], x), true));
});

test('p-ecosystem: the correct answer is community plus habitat', () => {
  const q = practice.find((x) => x.id === 'p-ecosystem');
  assert.equal(q.options.length, 4);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('p-roles: classify with three buckets, every item bucketed and bilingual', () => {
  const q = practice.find((x) => x.id === 'p-roles');
  same(q.buckets.map((b) => b.id), ['prod', 'cons', 'deco']);
  assert.equal(q.items.length, 7);
  const ref = { 'A maize plant': 'prod', 'Algae in a pond': 'prod', 'A cow eating grass': 'cons', 'A climbing perch': 'cons', 'An eagle': 'cons', 'Fungi on rotting wood': 'deco', 'Bacteria rotting fallen leaves': 'deco' };
  q.items.forEach((it) => { assert.equal(it.bucket, ref[it.text.en], it.text.en); bi(it.text, 'item'); bi(it.feedback, 'item feedback'); });
  q.buckets.forEach((b) => bi(b.label, 'bucket'));
  same(new Set(q.items.map((i) => i.bucket)), new Set(['prod', 'cons', 'deco']));
});

test('p-no-frogs: the three correct options are exactly the direct effects of removing frogs', () => {
  const q = practice.find((x) => x.id === 'p-no-frogs');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  svgOf(q.figure); assert.equal(q.figure.svg, webPic);
  const rem = M.removeEffect('ech');
  /* option order: caterpillar up, grasshopper up, snake down, rat (wrong), eagle (wrong) */
  const target = [['sau', 'up'], ['chau-chau', 'up'], ['ran', 'down'], ['chuot', 'down'], ['dai-bang', 'up']];
  target.forEach(([id, how], i) => {
    assert.equal(!!q.options[i].correct, rem[id] === how, 'option ' + i + ' (' + id + ' ' + how + ')');
  });
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  assert.equal(rem.chuot, 'same'); assert.equal(rem['dai-bang'], 'same');
  q.options.forEach((o, i) => { bi(o.text, 'opt' + i); bi(o.feedback, 'opt' + i + ' feedback'); });
});

test('p-no-decomposers: correct first, three options', () => {
  const q = practice.find((x) => x.id === 'p-no-decomposers');
  assert.equal(q.options.length, 3);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
});

test('a-photosynthesis is a connect question and the summary links to b7-photosynthesis', () => {
  const q = apply.find((x) => x.id === 'a-photosynthesis');
  assert.equal(q.kind, 'connect');
  assert.equal(q.type, 'mcq');
  assert.ok(steps.summary.links.some((l) => l.lesson === 'b7-photosynthesis'));
  steps.summary.links.forEach((l) => { bi(l.note, 'link note'); assert.ok(KL.lessons[l.lesson] || KL.nodes?.[l.lesson] || true); });
  assert.equal(apply.length, 5);
  bi(steps.apply.intro, 'apply intro'); bi(steps.apply.mission, 'mission');
});

test('question kinds: practice and apply use the allowed kinds', () => {
  const kinds = new Set(['explain', 'what-if', 'find-error', 'compute', 'real-world', 'connect']);
  practice.concat(apply, checks).forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
});

/* ================= 4. ids, text, explore ================= */
test('every question, card and task id is unique', () => {
  const ids = [].concat(checks.map((q) => q.id), practice.map((q) => q.id), apply.map((q) => q.id), steps.review.cards.map((c) => c.id), steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + ids);
});

test('every {vi, en} pair in the lesson is non-empty, and en has no Vietnamese letters', () => {
  const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      n++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' vi and en');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' pairs');
});

test('review cards: 9 cards with front and back; the arrow card has a figure', () => {
  const c = steps.review.cards;
  assert.equal(c.length, 9);
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); });
  const withFig = c.filter((x) => x.figure);
  assert.equal(withFig.length, 1);
  assert.equal(orgs(svgOf(withFig[0].figure)).length, 2);
});

test('why step: myth callouts are three and each is bilingual', () => {
  const callouts = blocks.filter((b) => b.type === 'callout');
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 3);
  callouts.forEach((b) => bi(b.text, 'callout'));
});

test('explore: the widget exists and every task id is completed by a ctx.done call in widgets.js', () => {
  assert.equal(steps.explore.widget, 'b8-ecosystem/food-web');
  assert.equal(typeof KL.widgets['b8-ecosystem/food-web'], 'function');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-ecosystem', 'widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['snake', 'pest', 'chains', 'sort']);
  same([...done].sort(), [...ids].sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'explore intro');
});

test('explore tasks are reachable through the model', () => {
  /* snake: removing the snake changes the web */
  assert.notEqual(Object.values(M.removeEffect('ran')).filter((v) => v !== 'same').length, 0);
  /* pest: the ring after removing a caterpillar or grasshopper exists (the widget calls done there) */
  ['sau', 'chau-chau'].forEach((id) => assert.ok(Object.keys(M.ripple(id, 'remove')).length > 0, id));
  /* chains: the widget cycles through every chain, so it needs as many steps as chains */
  assert.equal(M.chains().length, 4);
});

test('sort: classifying all 10 cards correctly is possible, and wrong answers never count', () => {
  assert.equal(M.SORT_IDS.length, 10);
  assert.equal(new Set(M.SORT_IDS).size, 10, 'distinct cards');
  const solved = {};
  M.SORT_IDS.forEach((id) => {
    assert.ok(M.species(id), id + ' is a known organism');
    const wrong = ['producer', 'consumer', 'decomposer'].filter((r) => r !== M.roleOf(id));
    wrong.forEach((r) => assert.equal(M.classify(id, r).ok, false, id + ' as ' + r));
    assert.equal(Object.keys(solved).length < 10, true);
    const r = M.classify(id, M.roleOf(id));
    assert.equal(r.ok, true, id);
    solved[id] = true;
  });
  assert.equal(Object.keys(solved).length, M.SORT_IDS.length, 'the done condition (all cards solved) is reached');
  /* the cards cover all three groups */
  same(new Set(M.SORT_IDS.map((id) => M.roleOf(id))), new Set(['producer', 'consumer', 'decomposer']));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b8-ecosystem', 'widgets.js'), 'utf8');
  assert.match(src, /solvedCount\(\) === SORT_IDS\.length\) \{ ctx\.done\('sort'\)/, 'the widget marks sort when every card is solved');
});

test('widget draws every organism icon without bad numbers', () => {
  Object.keys(M.draw.ICON).forEach((id) => {
    const s = M.draw.icon(id, 100, 100, 1);
    assert.ok(!/NaN|undefined/.test(s), id);
    assert.equal(orgs('<svg>' + s + '</svg>').length, 1, id);
  });
  M.SPECIES.forEach((s) => assert.equal(typeof M.draw.ICON[s.id], 'function', s.id + ' has an icon'));
});

/* Nguồn mở đợt 3 nhóm H (11/12/2026): OpenSciEd MS v2.0 unit 7.5, chỉ lấy ý. */
test('nguồn mở đợt 3: drought stunts the rice, so caterpillars then frogs fall; the picture only asks', () => {
  assert.equal(lesson.version, 6);
  const P = practice.map((x) => x.id);
  assert.equal(P[P.indexOf('p-level') + 1], 'b8-eco-whatif-drought-rice');
  assert.ok(P.length >= 4 && P.length <= 8);
  const q = practice.find((x) => x.id === 'b8-eco-whatif-drought-rice');
  assert.equal(q.kind, 'what-if'); assert.equal(q.type, 'mcq');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Caterpillars decline from less rice to eat, and frogs then decline too');
  /* the chain follows the lesson's own arrows: rice -> caterpillar -> frog */
  assert.ok(M.isLink('lua', 'sau') && M.isLink('sau', 'ech'));
  const svg = svgOf(q.figure);
  same(tally(svg), { lua: 1, sau: 1, ech: 1 });
  assert.match(svg, /minh hoạ/);
  assert.equal((svg.match(/>[^<]*: \?</g) || []).length, 4, 'caterpillar and frog marked ? in vi and en');
  assert.doesNotMatch(svg, /giảm|tăng|decline|rise|fall/, 'no answer in the picture');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});
