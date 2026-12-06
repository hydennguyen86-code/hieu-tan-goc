/* Câu sinh Toán 7 nhóm "hình" (js/gen-toan7-hinh.js): mọi mẫu x 600 seed. Đáp số được TÍNH LẠI ĐỘC LẬP từ đề tiếng Anh
 * (không gọi lại make): công thức riêng, đếm vét cạn, hoặc mô hình số đo góc. Fake data only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const SEEDS = 600;
const SKILLS = ['ang-pair', 'ang-bisect', 'par-pairs', 'cong-sum', 'rt-angle', 'iso-angle', 'tri-ineq', 'tm-centroid', 'box-cube', 'prism-volume', 'prism-faces'];
const VN = /[ĂăÂâĐđÊêÔôƠơƯưÀ-ÃÈ-ÊÌÍÒ-ÕÙÚÝà-ãè-êìíò-õùúýĨĩŨũẠ-ỹ]/;

function setup() {
  const env = load({ lessons: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/gen.js', 'js/gen-toan7-hinh.js', 'js/today.js'].forEach(env.run);
  const G = env.KL.gen;
  return { KL: env.KL, G, mine: G.templates().filter((t) => t.id.indexOf('t7h-') === 0) };
}
const nums = (s) => (s.replace(/ /g, '').match(/\d+(?:[.,]\d+)?/g) || []).map((x) => Number(x.replace(',', '.')));
const words = (s) => s.trim().split(/\s+/).length;

/* ---- mô hình góc cho hai đường song song a // b và cát tuyến c: ∠1,∠3,∠5,∠7 cùng số đo θ; ∠2,∠4,∠6,∠8 cùng số đo 180° − θ ---- */
function measureOf(g, x) { const theta = g % 2 === 1 ? x : 180 - x; return (k) => (k % 2 === 1 ? theta : 180 - theta); }
function crossing(k) { return k <= 4 ? 'P' : 'Q'; }
function relOf(a, b) {   // quan hệ theo tên bài m7-parallel (đã đọc từ SGK): so le trong (3,5)(4,6); đồng vị (k,k+4); trong cùng phía (4,5)(3,6)
  const s = [Math.min(a, b), Math.max(a, b)].join('-');
  if (s === '3-5' || s === '4-6') return 'alternate interior';
  if (Math.abs(a - b) === 4) return 'corresponding';
  if (s === '4-5' || s === '3-6') return 'co-interior';
  return null;
}
function wrap4(k, delta) { const base = k <= 4 ? 1 : 5; return base + ((k - base + delta) % 4 + 4) % 4; }

/* ---- lời giải độc lập, từ đề tiếng Anh ---- */
const SOLVE = {
  't7h-supp': (en) => 180 - nums(en)[0],
  't7h-vert-sum': (en) => 180 - nums(en)[0] / 2,
  't7h-supp-diff': (en) => {
    const m = en.match(/(∠\S+) is (\d+)° bigger than (∠\S+)\. Find (∠\S+)\./);
    assert.ok(m, en);
    const d = Number(m[2]);
    return m[4] === m[1] ? (180 + d) / 2 : (180 - d) / 2;
  },
  't7h-bis-half': (en) => nums(en)[0] / 2,
  't7h-bis-double': (en) => 2 * nums(en)[0],
  't7h-bis-supp': (en) => 180 - nums(en)[0] / 2,
  't7h-par-eq': (en) => parEq(en),
  't7h-par-co': (en) => parEq(en),
  't7h-par-two': (en) => {
    const given = en.match(/∠(\d) = (\d+)°\. ∠(\d) is (.+?) to ∠(\d), and ∠(\d) is (.+?) to ∠(\d)\. Find ∠(\d)\./);
    assert.ok(given, en);
    const g = Number(given[1]), x = Number(given[2]), w = Number(given[3]), f = Number(given[6]);
    assert.equal(Number(given[5]), g); assert.equal(Number(given[8]), w); assert.equal(Number(given[9]), f);
    assert.equal(given[4], relOf(g, w), 'relation 1 matches the pair');
    assert.notEqual(crossing(g), crossing(w));
    assert.equal(crossing(f), crossing(w));
    const delta = (f - w + 4) % 4;
    if (given[7] === 'vertical') assert.equal(delta, 2, 'vertical = opposite');
    else { assert.equal(given[7], 'adjacent supplementary'); assert.ok(delta === 1 || delta === 3, 'neighbours'); }
    const mo = measureOf(g, x);
    return mo(f);
  },
  't7h-tri-third': (en) => { const [a, b] = nums(en); return 180 - a - b; },
  't7h-tri-ext': (en) => { const [a, b] = nums(en); return a + b; },
  't7h-tri-ext-back': (en) => { const [a, e] = nums(en); const b = 180 - e, c = e - a; assert.ok(a > 0 && b > 0 && c > 0 && a + b + c === 180); return c; },
  't7h-rt-comp': (en) => 90 - nums(en)[0],
  't7h-rt-diff': (en) => {
    const d = nums(en)[0];
    return /Find ∠B\./.test(en) ? (90 + d) / 2 : (90 - d) / 2;
  },
  't7h-rt-ratio': (en) => {
    const [rb, rc] = nums(en);
    const unit = 90 / (rb + rc);
    assert.ok(Number.isInteger(unit));
    return /Find ∠B\./.test(en) ? rb * unit : rc * unit;
  },
  't7h-iso-base': (en) => (180 - nums(en)[0]) / 2,
  't7h-iso-apex': (en) => 180 - 2 * nums(en)[0],
  't7h-iso-ext': (en) => { const e = nums(en)[0], b = 180 - e; assert.ok(b > 0 && b < 90); return 180 - 2 * b; },
  't7h-ti-max': (en) => thirdSide(en).max,
  't7h-ti-min': (en) => thirdSide(en).min,
  't7h-ti-count': (en) => thirdSide(en).count,
  't7h-ctr-ag': (en) => { const m = nums(en)[0]; assert.equal(m % 3, 0); return m - m / 3; },
  't7h-ctr-am': (en) => { const g = nums(en)[0]; assert.equal(g % 2, 0); return g + g / 2; },
  't7h-ctr-two': (en) => { const [m, n] = nums(en); assert.equal((m + n) % 3, 0); return (2 * m + 2 * n) / 3; },
  't7h-box-vol': (en) => { const [a, b, c] = nums(en); return a * b * c; },
  't7h-box-height': (en) => { const [v, a, b] = nums(en); assert.equal(v % (a * b), 0); return v / (a * b); },
  't7h-box-lateral': (en) => { const [a, b, h] = nums(en); return 2 * (a + b) * h; },
  't7h-cube': (en) => {
    const [x] = nums(en);
    if (/Find its volume/.test(en)) return x ** 3;
    if (/Find its lateral/.test(en)) return 4 * x * x;
    if (/all six faces/.test(en)) return 6 * x * x;
    const root = (v, k) => { for (let e = 1; e <= 20; e++) if (e ** k === v) return e; throw new Error('no edge for ' + v); };
    return /has volume/.test(en) ? root(x, 3) : root(x / 4, 2);
  },
  't7h-tri-prism': (en) => { const [a, d, h] = nums(en); assert.equal((a * d) % 2, 0); return ((a * d) / 2) * h; },
  't7h-trap-prism': (en) => { const [a, b, d, h] = nums(en); assert.equal(((a + b) * d) % 2, 0); return (((a + b) * d) / 2) * h; },
  't7h-pf-faces': (en) => { const p = prisms(en); return p.a * faces(3) + p.b * faces(4); },
  't7h-pf-edges': (en) => { const p = prisms(en); return p.a * countEdges(3) + p.b * countEdges(4); },
  't7h-pf-vertices': (en) => {
    const f = en.match(/has (\d+) faces/);
    if (f) { assert.ok([5, 6].includes(Number(f[1])), 'only triangle or quadrilateral base'); return 2 * (Number(f[1]) - 2); }
    const p = prisms(en); return p.a * 2 * 3 + p.b * 2 * 4;
  },
  't7h-pf-faces-edges': (en) => {
    const e = en.match(/has (\d+) edges/);
    if (e) { assert.ok([9, 12].includes(Number(e[1])), 'only triangle or quadrilateral base'); return Number(e[1]) / 3 + 2; }
    const p = prisms(en); return p.a * 3 + p.b * 4;   // mặt bên = số cạnh đáy
  }
};
/* Chỉ có lăng trụ đứng tam giác và tứ giác (KNTT 7). Đọc đề tiếng Anh: một khối ("base a triangle|quadrilateral") hoặc a + b khối. */
function prisms(en) {
  const many = en.match(/You have (\d+) [a-z ]+? shaped like right triangular prisms and (\d+) [a-z ]+? shaped like right quadrilateral prisms/);
  if (many) { const a = Number(many[1]), b = Number(many[2]); assert.ok(a >= 1 && b >= 1); return { a, b }; }
  const one = en.match(/base a? ?(?:is a )?(triangle|quadrilateral)\b/);
  assert.ok(one, 'prism base is a triangle or a quadrilateral: ' + en);
  return one[1] === 'triangle' ? { a: 1, b: 0 } : { a: 0, b: 1 };
}
function faces(n) { return n + 2; }
function countEdges(n) { let c = 0; for (let i = 0; i < n; i++) c += 3; return c; }   // 2 mỗi đáy n cạnh + n cạnh bên: n + n + n
function parEq(en) {
  const m = en.match(/∠(\d) = (\d+)°\. Find ∠(\d) \((.+?) to ∠(\d)\)\./);
  assert.ok(m, en);
  const g = Number(m[1]), x = Number(m[2]), t = Number(m[3]);
  assert.equal(Number(m[5]), g);
  assert.equal(m[4], relOf(g, t), 'relation matches the pair');
  assert.notEqual(crossing(g), crossing(t));
  return measureOf(g, x)(t);
}
function thirdSide(en) {
  const [a, b] = nums(en);
  const ok = [];
  for (let c = 1; c <= a + b + 1; c++) if (a + b > c && a + c > b && b + c > a) ok.push(c);
  return { min: ok[0], max: ok[ok.length - 1], count: ok.length };
}

test('every template: 600 seeds, answers recomputed independently, bilingual, distinct errors, many different questions', () => {
  const { KL, G, mine } = setup();
  assert.ok(mine.length >= 20, 'templates: ' + mine.length);
  assert.deepEqual(new Set(mine.map((t) => t.id)), new Set(Object.keys(SOLVE)), 'every template has an independent solver');
  mine.forEach((t) => {
    assert.equal(t.num, 'real');
    assert.ok(!t.yccd, t.id + ' leaves yccd to the coordinator');
    const prompts = new Set();
    for (let seed = 1; seed <= SEEDS; seed++) {
      const id = G.idOf(t.id, seed), q = G.question(t.lesson, id), tag = id;
      assert.ok(q, tag + ' builds');
      assert.equal(q.num, 'real', tag);
      assert.ok(Number.isFinite(q.answer) && q.answer > 0, tag + ' answer ' + q.answer);
      assert.ok(Math.abs(q.answer * 1000 - Math.round(q.answer * 1000)) < 1e-6, tag + ' at most 3 decimals');
      assert.equal(q.answer, SOLVE[t.id](q.prompt.en), tag + ': ' + q.prompt.en);
      assert.deepEqual(nums(q.prompt.vi), nums(q.prompt.en), tag + ' same numbers vi/en');
      assert.ok(words(q.prompt.vi) <= 35, tag + ' words ' + words(q.prompt.vi));
      assert.ok(q.commonErrors.length >= 1 && q.commonErrors.length <= 3, tag + ' errors ' + q.commonErrors.length);
      const vals = q.commonErrors.map((e) => e.value);
      assert.equal(new Set(vals).size, vals.length, tag + ' distinct errors');
      vals.forEach((v) => { assert.notEqual(v, q.answer, tag + ' error equals answer'); assert.ok(Number.isFinite(v), tag + ' error finite'); });
      q.commonErrors.forEach((e) => assert.ok(e.code && e.feedback.vi && e.feedback.en && !VN.test(e.feedback.en), tag + ' error text'));
      ['prompt', 'wrongFeedback', 'explain'].forEach((k) => assert.ok(q[k].vi && q[k].en && !VN.test(q[k].en), tag + ' ' + k + ' bilingual, en without Vietnamese marks'));
      assert.ok(q.explain.vi.endsWith(G.dec(q.answer).vi + '.'), tag + ' vi explanation ends on the answer: ' + q.explain.vi);
      assert.ok(q.explain.en.endsWith(G.dec(q.answer).en + '.'), tag + ' en explanation ends on the answer');
      prompts.add(q.prompt.vi);
    }
    assert.ok(prompts.size >= 60, t.id + ' gives only ' + prompts.size + ' different questions');
  });
});

test('prisms: only triangle or quadrilateral bases; ratios in the question are in lowest terms; triangle questions name the triangle', () => {
  const { G } = setup();
  const gcd = (x, y) => (y ? gcd(y, x % y) : x);
  for (let seed = 1; seed <= SEEDS; seed++) {
    ['t7h-pf-faces', 't7h-pf-edges', 't7h-pf-vertices', 't7h-pf-faces-edges'].forEach((id) => {
      const q = G.question('m7-prisms', G.idOf(id, seed));
      assert.ok(!/polygon|\b(5|6|7|8|9|10)-?sided\b/.test(q.prompt.en), q.prompt.en);
      assert.ok(/triangle|triangular|quadrilateral|has (5|6) faces|has (9|12) edges/.test(q.prompt.en), q.prompt.en);
    });
    const r = G.question('m7-right-triangle-congruence', G.idOf('t7h-rt-ratio', seed)), [rb, rc] = nums(r.prompt.en);
    assert.equal(gcd(rb, rc), 1, 'ratio in lowest terms: ' + r.prompt.en);
    ['t7h-ti-max', 't7h-ti-min', 't7h-ti-count'].forEach((id) => {
      const q = G.question('m7-triangle-sides', G.idOf(id, seed));
      assert.ok(/^Tam giác [A-Z]{3} có /.test(q.prompt.vi) && /^Triangle [A-Z]{3} has /.test(q.prompt.en), q.prompt.vi);
    });
  }
});

test('geometry is real: every angle question describes a triangle that exists, with whole degrees', () => {
  const { G, mine } = setup();
  const angleIds = ['t7h-tri-third', 't7h-tri-ext', 't7h-tri-ext-back', 't7h-rt-comp', 't7h-rt-diff', 't7h-rt-ratio', 't7h-iso-base', 't7h-iso-apex', 't7h-iso-ext'];
  assert.ok(angleIds.every((id) => mine.some((t) => t.id === id)));
  for (let seed = 1; seed <= SEEDS; seed++) {
    let q = G.question('m7-congruent-triangles', G.idOf('t7h-tri-third', seed)), [a, b] = nums(q.prompt.en);
    assert.ok(a > 0 && b > 0 && q.answer > 0 && a + b + q.answer === 180, 'third angle ' + seed);
    q = G.question('m7-congruent-triangles', G.idOf('t7h-tri-ext', seed)); [a, b] = nums(q.prompt.en);
    assert.ok(a > 0 && b > 0 && a + b < 180 && q.answer < 180 && a + b + (180 - q.answer) === 180, 'exterior ' + seed);
    q = G.question('m7-isosceles', G.idOf('t7h-iso-base', seed)); const apex = nums(q.prompt.en)[0];
    assert.ok(apex > 0 && apex < 180 && Number.isInteger(q.answer) && apex + 2 * q.answer === 180, 'iso base ' + seed);
    q = G.question('m7-isosceles', G.idOf('t7h-iso-apex', seed)); const base = nums(q.prompt.en)[0];
    assert.ok(base > 0 && base < 90 && q.answer > 0 && q.answer + 2 * base === 180, 'iso apex ' + seed);
    q = G.question('m7-right-triangle-congruence', G.idOf('t7h-rt-diff', seed));
    assert.ok(Number.isInteger(q.answer) && q.answer > 0 && q.answer < 90, 'right diff ' + seed);
  }
});

test('skills: every template belongs to a Toán 7 skill of the same lesson; all eleven assigned skills are covered with 2 to 4 templates, levels 1 to 3', () => {
  const { KL, mine } = setup();
  const SK = KL.today.SKILLS;
  mine.forEach((t) => {
    const s = SK.find((x) => x.id === t.skill);
    assert.ok(s, t.id + ': skill ' + t.skill);
    assert.equal(s.course, 'toan7', t.id + ' course');
    assert.equal(s.lesson, t.lesson, t.id + ' lesson');
    assert.ok(KL.lessons[t.lesson], t.id + ' lesson exists');
    assert.ok([1, 2, 3].includes(t.level), t.id + ' level');
  });
  SKILLS.forEach((id) => {
    const list = mine.filter((t) => t.skill === id);
    assert.ok(list.length >= 2 && list.length <= 4, id + ' has ' + list.length + ' templates');
    const lv = list.map((t) => t.level);
    assert.ok(Math.min(...lv) === 1 && Math.max(...lv) >= 2, id + ' levels rise');
  });
  assert.equal(new Set(mine.map((t) => t.id)).size, mine.length);
});

test('ids: same id gives the same question; a wrong lesson gives null; forSkill hands out fresh ids', () => {
  const { G } = setup();
  const id = G.idOf('t7h-supp', 42);
  assert.deepEqual(G.question('m7-angles', id), G.question('m7-angles', id));
  assert.equal(G.question('m7-parallel', id), null);
  const a = G.forSkill('prism-faces', 8, null, 'child-a'), b = G.forSkill('prism-faces', 8, null, 'child-b');
  assert.equal(a.length, 8); assert.equal(new Set(a).size, 8);
  assert.notDeepEqual(a, b);
});
