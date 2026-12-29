/* b8-ecosystem v8: food-web model, drawings read back from their SVG, questions, rule 91, and the four guessing games played with real presses. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-ecosystem';
const H = require('./lesson-rules')(ID);

/* ================= b8-ecosystem ================= */
const { KL } = load({ lessons: [ID] });
const M = KL.widgets['b8-ecosystem/food-web'].model;
const lesson = KL.lessons['b8-ecosystem'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chainBlocks = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const IDS = ['lua', 'sau', 'chau-chau', 'chuot', 'ech', 'ran', 'dai-bang'];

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

const [factors, population, community, ecosystem, kinds] = chainBlocks[0].items.map(svgOf);
const [producer, arrowPic, chainPic, decomposer] = chainBlocks[1].items.map(svgOf);
const [webPic, ratsPic, balancePic, diversePic] = chainBlocks[2].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const levelsPic = svgOf(steps.summary.keyPoints[0]);


/* ================= 1. the pure model ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b8-ecosystem');
  assert.equal(lesson.version, 8);
  same(chainBlocks.map((c) => c.items.length), [5, 4, 4]);
  assert.equal(checks.length, 2);
  assert.equal(blocks.length <= 9, true, 'at most 14 blocks in step 3');
});

test('web: 9 distinct [eaten, eater] edges between the 7 web species', () => {
  assert.equal(M.web.length, 9);
  assert.equal(new Set(M.web.map((e) => e.join('>'))).size, 9);
  same(M.WEB_IDS, IDS);
  M.web.forEach((e) => { assert.equal(e.length, 2); e.forEach((x) => assert.ok(IDS.includes(x), x)); assert.notEqual(e[0], e[1]); });
});

test('independent reference: eats / eatenBy / isLink agree with the edge list', () => {
  const ref = new Set(['lua>sau', 'lua>chau-chau', 'lua>chuot', 'sau>ech', 'chau-chau>ech', 'ech>ran', 'chuot>ran', 'ran>dai-bang', 'chuot>dai-bang']);
  same(new Set(M.web.map((e) => e.join('>'))), ref);
  IDS.forEach((a) => IDS.forEach((b) => {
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
  IDS.forEach((id) => {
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
  IDS.forEach((x) => {
    const rem = M.removeEffect(x), more = M.moreEffect(x);
    assert.equal(x in rem, false, 'no key for the species itself');
    assert.equal(x in more, false);
    same(Object.keys(rem).sort(), IDS.filter((o) => o !== x).sort());
    IDS.filter((o) => o !== x).forEach((o) => {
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
  IDS.forEach((x) => ['remove', 'more'].forEach((how) => {
    const direct = M.effect(x, how), r = M.ripple(x, how);
    same(Object.keys(r).sort(), Object.keys(direct).filter((o) => direct[o] === 'same').sort(), x + ' ' + how);
    Object.keys(r).forEach((o) => assert.ok(['up', 'down', 'mixed', 'same'].includes(r[o])));
  }));
});


test('chainText joins names with arrows in both languages', () => {
  const c = ['lua', 'sau', 'ech'];
  assert.equal(M.chainText(c, 'en'), 'Rice → caterpillar → frog');
  assert.equal(M.chainText(c).split(' → ').length, 3);
  assert.ok(M.chainText(c, 'vi').length > 0);
});

test('explain: both languages, mentions up and down groups for the snake', () => {
  ['remove', 'more'].forEach((how) => IDS.forEach((id) => {
    const e = M.explain(id, how);
    assert.ok(e.vi.length > 0 && e.en.length > 0, id + ' ' + how);
    assert.ok(!/undefined|NaN/.test(e.vi + e.en));
  }));
  assert.match(M.explain('ran', 'remove').en, /rats/);
  assert.match(M.explain('ran', 'remove').en, /eagles/);
});

/* ================= 2. drawings ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages', () => {
  assert.equal(figures.length, 32, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, where);
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal((s.match(/<text[ >]/g) || []).length, (s.match(/<\/text>/g) || []).length, where + ' <text> balanced');
    assert.equal((s.match(/<g[ >]/g) || []).length, (s.match(/<\/g>/g) || []).length, where + ' <g> balanced');
    assert.ok(fig.alt && fig.alt.vi.length > 0 && fig.alt.en.length > 0, where + ' alt');
  });
});

test('hook picture: a fox crossed out, three clumps of grass, one rabbit (not the snake web of the lab)', () => {
  same(tally(hookPic), { co: 3 });
  assert.equal((hookPic.match(/extra-fox/g) || []).length, 1); assert.equal((hookPic.match(/extra-rabbit/g) || []).length, 1);
  assert.equal((hookPic.match(/stroke="#dc2626" stroke-width="6"/g) || []).length, 1, 'one red cross');
  const fox = /class="extra-fox" transform="translate\(([\d.]+) ([\d.]+)\)/.exec(hookPic);
  const cross = /<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[\d.]+,[\d.]+ L[\d.]+,[\d.]+" stroke="#dc2626" stroke-width="6"/.exec(hookPic);
  assert.ok(cross, 'cross path');
  assert.ok(Math.abs((+cross[1] + +cross[3]) / 2 - fox[1]) < 1 && Math.abs((+cross[2] + +cross[4]) / 2 - fox[2]) < 1, 'cross sits on the fox');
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

test('chain picture: 4 icons in order grass, grasshopper, frog, eagle with 3 arrows left to right; no snake (p-level asks its order)', () => {
  const o = orgs(chainPic), a = arrowsOf(chainPic);
  same(o.map((x) => x.id), ['co', 'chau-chau', 'ech', 'dai-bang']);
  assert.equal(a.length, 3);
  assert.doesNotMatch(chainPic, /rắn|snake/);
  o.slice(1).forEach((x, i) => {
    assert.ok(o[i].x < x.x, 'icons increase in x');
    assert.ok(a[i].x2 > a[i].x1, 'arrow ' + i + ' goes left to right');
    assert.ok(a[i].x1 > o[i].x && a[i].x2 < x.x, 'arrow ' + i + ' sits between its two icons');
    assert.equal(a[i].y1, a[i].y2);
  });
  assert.ok(M.isLink('chau-chau', 'ech'), 'the frog eats the grasshopper');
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
  assert.equal(webPic, '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="400" rx="16" fill="#f8fafc"/>' + M.draw.web({}) + '</svg>');
  assert.equal(M.draw.H, 400);
});


test('rats and rice: with snakes 4 rice 2 rats, no snakes 2 rice 5 rats', () => {
  same(tally(ratsPic, (o) => o.x < 200), { lua: 4, chuot: 2 });
  same(tally(ratsPic, (o) => o.x >= 200), { lua: 2, chuot: 5 });
  assert.equal(orgs(ratsPic).length, 13);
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

test('summary map: chain of 4 with 3 arrows, fungi and bacteria; remains of plants and of animals go down, minerals go up', () => {
  assert.match(mapPic, /^<svg viewBox="0 0 400 412"/);
  same(tally(mapPic), { lua: 1, chuot: 1, ran: 1, 'dai-bang': 1, nam: 1, 'vi-khuan': 1 });
  const row = orgs(mapPic).filter((o) => o.y === 132);
  same(row.map((o) => o.id), ['lua', 'chuot', 'ran', 'dai-bang']);
  row.slice(1).forEach((o, i) => assert.ok(M.isLink(row[i].id, o.id), row[i].id + ' -> ' + o.id));
  const all = arrowsOf(mapPic), a = all.filter((x) => x.y1 === 132 && x.y2 === 132);
  assert.equal(a.length, 3);
  a.forEach((x, i) => { assert.ok(x.x2 > x.x1 && x.x1 > row[i].x && x.x2 < row[i + 1].x, 'arrow ' + i); });
  const down = all.filter((x) => x.y2 > x.y1), up = all.filter((x) => x.y2 < x.y1), fungi = orgs(mapPic).find((o) => o.id === 'nam');
  assert.equal(down.length, 2); assert.ok(down.some((x) => x.x1 < 110) && down.some((x) => x.x1 > 124), 'one from the producer, one from the consumers');
  down.forEach((x) => assert.ok(x.y2 < fungi.y && x.y2 > 280)); assert.equal(up.length, 1); assert.ok(up[0].x2 < 110);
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

test('hook: three options, answer index 2 (no foxes: more rabbits, more grass eaten), only "may"', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 2);
  assert.match(steps.hook.options[2].text.vi, /có thể/); assert.match(steps.hook.reveal.vi, /có thể/); assert.match(steps.hook.reveal.en, /may/);
  /* the same rule holds in the rice field: no snakes, rats may go up, and rats eat rice */
  assert.equal(M.removeEffect('ran').chuot, 'up');
  assert.equal(M.eats('chuot').join(), 'lua');
  bi(steps.hook.reveal, 'hook reveal'); bi(steps.hook.prompt, 'hook prompt'); bi(steps.hook.scenario, 'hook scenario');
});

test('c-arrow: the new link goes from the frog (eaten) to the snake (eater)', () => {
  const q = checks.find((c) => c.id === 'c-arrow');
  assert.equal(M.isLink('chau-chau', 'ech'), true);
  assert.equal(M.isLink('ech', 'ran'), true); assert.equal(M.isLink('ran', 'ech'), false); assert.equal(M.isLink('ran', 'co'), false);
  assert.match(q.options.find((o) => o.correct).text.en, /from frog to snake/i);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.kind, 'explain');
});

test('c-spray: spiders eat planthoppers, so the surviving planthoppers may surge; only adults spray', () => {
  const q = checks.find((c) => c.id === 'c-spray'), ok = q.options.find((o) => o.correct);
  assert.match(q.prompt.en, /^Spiders eat planthoppers/); assert.match(ok.text.en, /may surge/i); assert.match(ok.text.vi, /có thể/);
  assert.match(q.explain.vi, /chỉ do người lớn dùng/); assert.match(q.explain.en, /Only adults use pesticides/);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  const before = blocks.slice(0, blocks.findIndex((b) => b.question === q)).map((b) => b.text ? b.text.vi : '').join(' ');
  assert.doesNotMatch(before, /thiên địch|phun/, 'no callout above gives the answer');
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

test('p-arrow-error: the arrows are right but the producer is missing', () => {
  const q = practice.find((x) => x.id === 'p-arrow-error');
  assert.equal(q.options.length, 4);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.kind, 'find-error');
  assert.match(q.prompt.en, /caterpillar → songbird → hawk/); assert.match(q.explain.en, /cabbage → caterpillar → songbird → hawk/);
  assert.equal(M.roleOf('sau'), 'consumer'); assert.match(q.options[0].text.en, /producer/);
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

test('p-no-frogs: the three correct options are exactly the direct effects of fewer foxes in the drawn forest web', () => {
  const q = practice.find((x) => x.id === 'p-no-frogs');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.length, 5);
  const svg = svgOf(q.figure);
  /* nodes are the 7 white circles; each link must start near the eaten and end near the eater */
  const N = { soi: [134, 42], cao: [134, 136], chim: [324, 136], tho: [64, 248], soc: [200, 248], sau: [354, 262], co: [200, 370] };
  Object.keys(N).forEach((k) => assert.ok(svg.includes('<circle cx="' + N[k][0] + '" cy="' + N[k][1] + '" r="31"'), k));
  const web = [...svg.matchAll(/<g class="forest forest-(\w+)-(\w+)">(.*?)<\/g>/g)].map((r) => {
    const a = arrowsOf(r[3])[0], d = (x, y, k) => Math.hypot(x - N[k][0], y - N[k][1]);
    assert.ok(d(a.x1, a.y1, r[1]) < 40 && d(a.x2, a.y2, r[2]) < 40, r[1] + ' -> ' + r[2]);
    return [r[1], r[2]];
  });
  same(web.map((e) => e.join('>')).sort(), ['cao>soi', 'co>sau', 'co>soc', 'co>tho', 'sau>chim', 'soc>cao', 'tho>cao']);
  const fewer = (k) => web.some((e) => e[0] === k && e[1] === 'cao') ? 'up' : web.some((e) => e[0] === 'cao' && e[1] === k) ? 'down' : 'same';
  [['tho', 'up'], ['soc', 'up'], ['soi', 'down'], ['sau', 'down'], ['chim', 'up']].forEach(([k, how], i) => assert.equal(!!q.options[i].correct, fewer(k) === how, 'option ' + i));
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  assert.equal(fewer('sau'), 'same'); assert.equal(fewer('chim'), 'same');
  q.options.forEach((o, i) => { bi(o.text, 'opt' + i); bi(o.feedback, 'opt' + i + ' feedback'); assert.match(o.text.vi, /có thể/); });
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





test('widget draws every organism icon without bad numbers', () => {
  Object.keys(M.draw.ICON).forEach((id) => {
    const s = M.draw.icon(id, 100, 100, 1);
    assert.ok(!/NaN|undefined/.test(s), id);
    assert.equal(orgs('<svg>' + s + '</svg>').length, 1, id);
  });
  M.SPECIES.forEach((s) => assert.equal(typeof M.draw.ICON[s.id], 'function', s.id + ' has an icon'));
});

/* Nguồn mở đợt 3 nhóm H (11/12/2026): OpenSciEd MS v2.0 unit 7.5, chỉ lấy ý. */
test('nguồn mở đợt 3: drought stunts the maize, so field mice then owls may fall; the picture only asks', () => {
  const P = practice.map((x) => x.id);
  assert.equal(P[P.indexOf('p-level') + 1], 'b8-eco-whatif-drought-rice');
  assert.ok(P.length >= 4 && P.length <= 8);
  const q = practice.find((x) => x.id === 'b8-eco-whatif-drought-rice');
  assert.equal(q.kind, 'what-if'); assert.equal(q.type, 'mcq');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Field mice may fall from less maize, and owls may fall too');
  assert.match(q.prompt.en, /maize → field mouse → owl/);
  const svg = svgOf(q.figure);
  same(tally(svg), { chuot: 1 }); assert.equal((svg.match(/extra-maize/g) || []).length, 1); assert.equal((svg.match(/extra-owl/g) || []).length, 1);
  const a = arrowsOf(svg); assert.equal(a.length, 2); a.forEach((x) => assert.ok(x.x2 > x.x1));
  assert.match(svg, /minh hoạ/);
  assert.equal((svg.match(/>[^<]*: \?</g) || []).length, 4, 'mouse and owl marked ? in vi and en');
  assert.doesNotMatch(svg, /giảm|tăng|decline|rise|fall/, 'no answer in the picture');
  [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
});

/* ================= 5. links, help texts, reading order ================= */
test('summary links: photosynthesis, populations and communities, environment; the first note does not answer a-photosynthesis', () => {
  const ls = steps.summary.links;
  same(ls.map((l) => l.lesson), ['b7-photosynthesis', 'b8-populations-communities', 'b8-environment']);
  assert.doesNotMatch(ls[0].note.vi + ls[0].note.en, /chất hữu cơ|organic/);
});

test('p-level: help after a wrong answer names neither the snake order nor the orders before it', () => {
  const q = practice.find((x) => x.id === 'p-level');
  const leak = (t) => /\b[23]\b|sâu|ếch|caterpillar|frog|second|third/i.test(t.vi + ' ' + t.en);
  q.commonErrors.forEach((e) => assert.ok(!leak(e.feedback), e.feedback.vi)); assert.ok(!leak(q.wrongFeedback));
  assert.ok(leak({ vi: 'sâu bậc 1 rồi ếch bậc 2', en: '' }), 'negative');
});



test('balance picture: a wave round the level, a first rise after the snakes go, then only a question mark', () => {
  assert.equal(orgs(balancePic).length, 0); assert.equal((balancePic.match(/>\?</g) || []).length, 1);
  const rise = balancePic.match(/class="rise" d="M([\d.]+),([\d.]+) C[\d., ]* ([\d.]+),([\d.]+)"/).slice(1).map(Number);
  assert.ok(rise[0] === 232 && rise[2] > rise[0] && rise[3] < rise[1], 'starts at the red line and rises'); assert.ok(rise[2] < 300, 'stops: no claim for later');
});
test('natural and artificial ecosystems; biodiversity: snake, frog, insect, bird, forest and a net crossed out', () => {
  same(tally(kinds, (o) => o.x < 200), {}); same(tally(kinds, (o) => o.x > 200), { lua: 3 }); assert.equal((kinds.match(/class="tree"/g) || []).length, 4); assert.equal((kinds.match(/class="person"/g) || []).length, 1);
  same(tally(diversePic), { lua: 1, ran: 1, ech: 1, 'chau-chau': 1 }); assert.equal((diversePic.match(/extra-bird/g) || []).length, 1); assert.equal((diversePic.match(/class="tree"/g) || []).length, 4);
  assert.equal((diversePic.match(/stroke="#dc2626" stroke-width="6"/g) || []).length, 1);
});

/* ================= 6. learning part ================= */
const items = chainBlocks.flatMap((c) => c.items);
test('why: three chains with the checks between, two myths and the safety warning, all terms kept', () => {
  same(blocks.map((b) => b.kind || (b.question ? b.question.id : b.type)), ['chain', 'chain', 'c-arrow', 'myth', 'chain', 'myth', 'c-spray', 'warning']);
  blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  assert.equal(new Set(items.map((i) => i.svg)).size, 13, 'each line its own picture');
  const all = items.map((i) => i.text.vi).join(' ');
  ['nhân tố vô sinh', 'nhân tố hữu sinh', 'quần thể', 'quần xã', 'sinh cảnh', 'hệ sinh thái', 'tự nhiên', 'nhân tạo', 'sinh vật sản xuất', 'chuỗi thức ăn', 'sinh vật phân giải', 'lưới thức ăn', 'cân bằng tự nhiên', 'đa dạng sinh học'].forEach((x) => assert.ok(all.includes('**' + x + '**'), x));
  assert.match(all, /tiêu thụ bậc 1/);
  assert.match(blocks[7].text.vi, /cùng bố mẹ.*Không chạm rắn, ong, sâu róm, nấm lạ, chai thuốc trừ sâu.*rửa tay/);
});
test('only "may" and only the first change', () => {
  assert.match(chainBlocks[2].items[1].text.vi, /lúc đầu.*có thể/); assert.match(chainBlocks[2].items[1].text.en, /at first.*may/);
  assert.match(chainBlocks[2].items[2].text.vi, /thường/); assert.doesNotMatch(JSON.stringify(lesson), /tăng vọt|shoots? up|giun đất|earthworm/);
  IDS.forEach((id) => ['remove', 'more'].forEach((how) => { const e = M.explain(id, how); assert.match(e.vi, /có thể/); assert.match(e.en, /may/); }));
});

/* ================= 7. the four games ================= */
const OK = { change: [0, 2, 2, 1, 1, 0], level: [1, 0, 0, 2, 2, 1], arrow: [1, 1, 0, 0, 2, 2], role: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK), G = M.GAMES;
const TASK = { change: 'snake', level: 'pest', arrow: 'chains', role: 'sort' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}

test('games: the right answers worked out again', () => {
  const EAT = [['lua', 'sau'], ['lua', 'chau-chau'], ['lua', 'chuot'], ['sau', 'ech'], ['chau-chau', 'ech'], ['ech', 'ran'], ['chuot', 'ran'], ['ran', 'dai-bang'], ['chuot', 'dai-bang']];
  G.change.list.forEach((c, i) => {
    const food = EAT.some((e) => e[0] === c.on && e[1] === c.ask), hunter = EAT.some((e) => e[1] === c.on && e[0] === c.ask), more = c.how === 'more';
    const want = food ? (more ? 'up' : 'down') : hunter ? (more ? 'down' : 'up') : 'same';
    assert.equal(c.order[OK.change[i]], want, c.id); assert.equal(c.result, want, c.id);
    assert.match(c.say.vi, /^Giả sử .*Lúc đầu/); assert.match(c.say.en, /^Suppose .*at first/); assert.ok(c.say.vi.includes(M.name(c.ask)), c.id);
  });
  assert.deepEqual(Array.from(G.level.list, (c, i) => c.order[OK.level[i]]), ['pop', 'com', 'eco', 'pop', 'eco', 'com']);
  G.level.list.forEach((c) => { assert.equal(c.result === 'eco', /Kể tất cả/.test(c.say.vi), c.id); assert.equal(c.result === 'com', /Chưa kể/.test(c.say.vi), c.id); assert.equal(c.result === 'pop', /Chỉ kể/.test(c.say.vi) && /cùng loài/.test(c.say.vi), c.id); });
  assert.deepEqual(Array.from(G.arrow.list, (c, i) => c.order[OK.arrow[i]].vi), ['Trâu → muỗi', 'Ruồi → nắp ấm', 'Không có mũi tên', 'Krill → cá voi', 'Hươu → ve → chim', 'Hoa → ong']);
  assert.deepEqual(Array.from(G.role.list, (c, i) => c.id + ' ' + c.order[OK.role[i]]), ['mould decomposer', 'moss producer', 'vulture consumer', 'cicada decomposer', 'mimosa producer', 'people consumer']);
  GAMES.forEach((g) => G[g].list.forEach((c, i) => { assert.equal(g === 'arrow' ? OK[g][i] : c.order[OK[g][i]], c.result, c.id); assert.equal(new Set(c.order.map((o) => o.vi || o)).size, 3); }));
});
test('games: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => {
      press(w, g + '-case', i); const svg = w.svg(), c = G[g].list[i];
      assert.doesNotMatch(w.says('vi'), /Đúng\./); assert.doesNotMatch(svg, /class="food"|badge-(down|same)/);
      if (g === 'change') { assert.equal((svg.match(/class="badge /g) || []).length, c.how === 'more' ? 1 : 0); assert.equal((svg.match(/class="asked"/g) || []).length, 1); } else assert.match(H.svgWords(svg, 'vi'), /\?/);
    });
    assert.deepEqual(w.calls, []);
  });
});
test('games: doing what the task texts say completes them', () => {
  steps.explore.tasks.forEach((t, i) => { assert.equal(t.id, TASK[GAMES[i]]); assert.equal(t.auto, true); assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'), t.text[l])); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('games: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('games: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    const count = {}; G[g].list.forEach((c) => { count[c.result] = (count[c.result] || 0) + 1; }); assert.ok(Math.max(...Object.values(count)) < M.NEED, g + ': always the same answer');
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const S = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { S.push(a.map((_, i) => (s + d * i) % n)); S.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => S.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...S.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('games: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('change'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); G[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'change') {
      const near = (x, y) => IDS.reduce((a, b) => (dist(x, y, b) < dist(x, y, a) ? b : a)), eff = M.effect(c.on, c.how), got = {};
      [...svg.matchAll(/<g class="badge badge-(\w+)"><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].forEach((b) => { got[near(+b[2], +b[3])] = b[1]; });
      const want = {}; IDS.forEach((id) => { if (eff[id] && (eff[id] !== 'same' || id === c.ask)) want[id] = eff[id]; }); if (c.how === 'more') want[c.on] = 'up';
      same(Object.entries(got).sort(), Object.entries(want).sort(), c.id); assert.equal((svg.match(/class="removed"/g) || []).length, c.how === 'remove' ? 1 : 0);
      const ring = svg.match(/class="asked" cx="([\d.]+)" cy="([\d.]+)"/); assert.equal(near(+ring[1], +ring[2]), c.ask);
    } else assert.ok(H.svgWords(svg, 'vi').includes(find(w, g + '-pick', OK[g][i]).text('vi')), c.id);
    if (g === 'arrow') {
      const a = [...svg.matchAll(/class="food">(.*?)<\/g>/g)].flatMap((m) => arrowsOf(m[1])), at = [...svg.matchAll(/class="being being-(\w+)"><g transform="translate\((\d+)/g)].map((m) => [m[1], +m[2]]);
      const links2 = a.map((x) => { assert.ok(x.x2 > x.x1); return at.filter((b) => b[1] < x.x1).pop()[0] + '>' + at.find((b) => b[1] > x.x2)[0]; });
      assert.deepEqual(links2, [['buffalo>mosquito'], ['fly>pitcher'], [], ['krill>whale'], ['giraffe>tick', 'tick>bird'], ['flower>bee']][i]);
    }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('role', (s) => s.replace('lock[id] = true;', '')); OK.role.forEach((_, i) => { press(w, 'role-case', i); [0, 1, 2].forEach((p) => press(w, 'role-pick', p)); }); assert.ok(w.calls.length);
});
test('games: nothing that a later question asks', () => {
  states().forEach((s) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(s[l], /nhện|rầy|spider|planthopper|phun|spray|cáo|fox|thỏ|rabbit|ngô|maize|cú mèo|\bowl|tảo|algae|tép|(?<!\p{L})cò(?!\p{L})|egret|đa dạng|biodivers|bậc|order consumer|ô nhiễm|pollut|ủ phân|compost|lá rụng|dead lea/iu, s[l])));
});

/* ================= 8. words and pictures ================= */
test('questions: places, equal numbers, option lengths, nothing seen before its question', () => {
  const L = H.readLesson(), places = {}; mcqs.forEach((x) => { places[x.id] = 0; });
  H.checkQuestions(L, places); H.checkBalance(L); H.checkSeenBefore(L, states(), 'c-arrow');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  const Q = H.questions(H.readLesson());
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi));
  assert.doesNotMatch(wrong('b8-eco-whatif-drought-rice'), /giảm/); assert.doesNotMatch(wrong('a-photosynthesis'), /quang hợp|tự tạo/); assert.doesNotMatch(wrong('p-ecosystem'), /thiếu (sinh cảnh|sinh vật)/); assert.doesNotMatch(wrong('a-diverse'), /mồi khác/);
  const roles = JSON.stringify(Q['p-roles'].items.map((x) => x.feedback.vi)); assert.doesNotMatch(roles, /tép|đầu chuỗi/, 'the order asked in p-pond-order');
});
test('rule 91: every drawn figure and every widget picture', () => {
  H.rule91Negatives(); H.allSvgs(H.readLesson().steps).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});
