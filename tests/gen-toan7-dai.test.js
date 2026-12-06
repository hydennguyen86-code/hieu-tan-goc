/* Câu sinh Toán 7, nhóm "đại" (js/gen-toan7-dai.js): tỉ lệ, đa thức, thống kê hình quạt, xác suất.
 * Mỗi mẫu x 600 seed: câu dựng được, đáp số được TÍNH LẠI ĐỘC LẬP từ đề tiếng Anh (không gọi lại make), số trong vi/en giống nhau,
 * lỗi sai khác nhau và khác đáp số, lời giải kết thúc bằng đáp số, kỹ năng đúng bài, đủ đa dạng. Fake data only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const SEEDS = 600;
const SKILL_TEMPLATES = {
  'prop-cross': 3, 'prop-share': 3, 'pq-direct': 3, 'pq-inverse': 3, 'poly-value': 3, 'poly-root': 3,
  'pop-addsub': 3, 'pop-mul': 3, 'pop-check': 3, 'data-pie': 3, 'prob-value': 3
};

function setup() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/gen.js', 'js/gen-toan7-dai.js', 'js/today.js'].forEach(env.run);
  const KL = env.KL;
  const mine = KL.gen.templates().filter((t) => /^t7-/.test(t.id) && Object.prototype.hasOwnProperty.call(SKILL_TEMPLATES, t.skill));
  return { KL, G: KL.gen, T: KL.today, mine };
}

/* ---------- bộ giải độc lập (chỉ đọc đề tiếng Anh) ---------- */
const num = (s) => Number(String(s).replace(/[   ]/g, '').replace('−', '-'));
const SUPS = { '²': 2, '³': 3 };
function parsePoly(str) {   // "3x² − 2x + 5" -> [5, -2, 3]
  const s = str.replace(/\s/g, '').replace(/−/g, '-');
  const co = [0, 0, 0, 0];
  (s.match(/[+-]?[^+-]+/g) || []).forEach((t) => {
    const m = /^([+-]?)(\d*)(x([²³])?)?$/.exec(t);
    assert.ok(m, 'term ' + t + ' of ' + str);
    const k = m[3] ? (m[4] ? SUPS[m[4]] : 1) : 0;
    const c = m[2] === '' ? 1 : Number(m[2]);
    co[k] += (m[1] === '-' ? -1 : 1) * c;
  });
  return co;
}
const evalAt = (co, x) => co.reduce((s, c, k) => s + c * Math.pow(x, k), 0);
const mulPoly = (a, b) => { const o = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { o[i + j] += x * y; })); return o; };
const kOf = (s) => (s === 'x' ? 1 : SUPS[s.slice(1)]);
const factorsOf = (s) => s.split(' · ').map((f) => parsePoly(f.replace(/^\((.*)\)$/, '$1')));
const near = (a, b) => Math.abs(a - b) < 1e-9;
const rx = (re, s) => { const m = re.exec(s); assert.ok(m, 'no match ' + re + ' in ' + s); return m; };

const SOLVE = {
  't7-pc-top': (p) => { const m = rx(/x\/(\d+) = (\d+)\/(\d+)\./, p); return num(m[1]) * num(m[2]) / num(m[3]); },
  't7-pc-bottom': (p) => { const m = rx(/(\d+)\/x = (\d+)\/(\d+)\./, p); return num(m[1]) * num(m[3]) / num(m[2]); },
  't7-pc-shift': (p) => { const m = rx(/\(x ([+−]) (\d+)\)\/(\d+) = (\d+)\/(\d+)\./, p); const X = num(m[3]) * num(m[4]) / num(m[5]); return m[1] === '+' ? X - num(m[2]) : X + num(m[2]); },
  't7-ps-two': (p) => { const m = rx(/Share (\d+) .* between (\w+) and (\w+) in the ratio (\d+) : (\d+)\. How many .* does (\w+) get\?/, p); const t = num(m[1]), a = num(m[4]), b = num(m[5]); return t * (m[6] === m[2] ? a : b) / (a + b); },
  't7-ps-three': (p) => { const m = rx(/Share (\d+) .* in the ratio (\d+) : (\d+) : (\d+)\. How many .* does class (7[ABC]) get\?/, p); const v = [num(m[2]), num(m[3]), num(m[4])]; return num(m[1]) * v['ABC'.indexOf(m[5][1])] / (v[0] + v[1] + v[2]); },
  't7-ps-diff': (p) => { const m = rx(/x\/(\d+) = y\/(\d+) and y − x = (\d+)\./, p); return num(m[3]) * num(m[2]) / (num(m[2]) - num(m[1])); },
  't7-pd-price': (p) => { const m = rx(/costs? ([\d ]+) dong|Buying (\d+) .* costs ([\d ]+) dong\. How many dong do (\d+)/, p); return num(m[3]) / num(m[2]) * num(m[4]); },
  't7-pd-fuel': (p) => { const m = rx(/travels (\d+) km on ([\d.]+) litres .* for (\d+) km\?/, p); return num(m[2]) / num(m[1]) * num(m[3]); },
  't7-pd-coef': (p) => { const m = rx(/When x = (\d+), y = ([\d.]+)\. Find y when x = (\d+)\./, p); return num(m[2]) / num(m[1]) * num(m[3]); },
  't7-pi-workers': (p) => { const m = rx(/^(\d+) workers can .* in (\d+) days\. How many days would (\d+) workers/, p); return num(m[1]) * num(m[2]) / num(m[3]); },
  't7-pi-speed': (p) => { const m = rx(/at (\d+) km\/h and takes (\d+) hours\. At (\d+) km\/h/, p); return num(m[1]) * num(m[2]) / num(m[3]); },
  't7-pi-const': (p) => { const m = rx(/When x = (\d+), y = (\d+)\. Find y when x = (\d+)\./, p); return num(m[1]) * num(m[2]) / num(m[3]); },
  't7-pv-sq': (p) => valueOf(p), 't7-pv-quad': (p) => valueOf(p), 't7-pv-cubic': (p) => valueOf(p),
  't7-pr-int': (p) => rootOf(p), 't7-pr-dec': (p) => rootOf(p), 't7-pr-combine': (p) => rootOf(p),
  't7-pa-add': (p) => { const m = rx(/A\(x\) = (.+) and B\(x\) = (.+)\. Find the coefficient of (x[²³]?) in A\(x\) \+ B\(x\)\./, p); const k = kOf(m[3]); return parsePoly(m[1])[k] + parsePoly(m[2])[k]; },
  't7-pa-sub': (p) => { const m = rx(/A\(x\) = (.+) and B\(x\) = (.+)\. Find the coefficient of (x[²³]?) in A\(x\) − B\(x\)\./, p); const k = kOf(m[3]); return parsePoly(m[1])[k] - parsePoly(m[2])[k]; },
  't7-pa-three': (p) => { const m = rx(/A\(x\) = (.+), B\(x\) = (.+) and C\(x\) = (.+)\. Find the coefficient of (x[²³]?) in A\(x\) \+ B\(x\) − C\(x\)\./, p); const k = kOf(m[4]); return parsePoly(m[1])[k] + parsePoly(m[2])[k] - parsePoly(m[3])[k]; },
  't7-pm-mono': (p) => productCoef(p), 't7-pm-binom': (p) => productCoef(p), 't7-pm-trinom': (p) => productCoef(p),
  't7-chk-binom': (p) => productValue(p), 't7-chk-mono': (p) => productValue(p), 't7-chk-trinom': (p) => productValue(p),
  't7-pie-angle': (p) => { const m = rx(/is (\d+)% of the whole/, p); return num(m[1]) * 360 / 100; },
  't7-pie-pct': (p) => { const m = rx(/centre angle of ([\d.]+)°\. What percentage/, p); return num(m[1]) / 360 * 100; },
  't7-pie-count': (p) => { const m = rx(/has (\d+) students, and (\d+) of them/, p); return num(m[2]) / num(m[1]) * 360; },
  't7-pb-balls': (p) => { const m = rx(/has (\d+) (\w+) balls and (\d+) (\w+) balls.*picking a (\w+) ball/, p); return num(m[5] === m[2] ? m[1] : m[3]) / (num(m[1]) + num(m[3])); },
  't7-pb-cards': (p) => {
    const m = rx(/from (\d+) cards numbered 1 to \d+\. What is the probability that it shows (.+)\? Write/, p), N = num(m[1]), e = m[2];
    const pred = e === 'an even number' ? (v) => v % 2 === 0
      : /^a multiple of (\d+)$/.test(e) ? ((k) => (v) => v % k === 0)(Number(/(\d+)$/.exec(e)[1]))
        : /^a number greater than (\d+)$/.test(e) ? ((k) => (v) => v > k)(Number(/(\d+)$/.exec(e)[1]))
          : ((k) => (v) => v < k)(Number(/(\d+)$/.exec(e)[1]));
    let c = 0; for (let v = 1; v <= N; v++) if (pred(v)) c++;
    return c / N;
  },
  't7-pb-colours': (p) => {
    const m = rx(/has (\d+) (\w+), (\d+) (\w+) and (\d+) (\w+) balls.*probability of picking a ball that is (not )?(\w+)(?: or (\w+))?\?/, p);
    const cnt = { [m[2]]: num(m[1]), [m[4]]: num(m[3]), [m[6]]: num(m[5]) }, tot = num(m[1]) + num(m[3]) + num(m[5]);
    return (m[7] ? tot - cnt[m[8]] : cnt[m[8]] + cnt[m[9]]) / tot;
  }
};
function valueOf(p) { const m = rx(/value of P\(x\) = (.+) at x = (−\d+)\./, p); return evalAt(parsePoly(m[1]), num(m[2])); }
function rootOf(p) { const m = rx(/root of the polynomial (.+)\./, p), c = parsePoly(m[1]); return -c[0] / c[1]; }
function productCoef(p) { const m = rx(/coefficient of (x[²³]?) in the product (.+)\./, p); return factorsOf(m[2]).reduce(mulPoly)[kOf(m[1])]; }
function productValue(p) { const m = rx(/value of the product (.+) at x = (−?\d+)\./, p); return factorsOf(m[1]).reduce((s, f) => s * evalAt(f, num(m[2])), 1); }

const numbersIn = (s) => (s.replace(/[  ]/g, '').match(/\d+(?:[.,]\d+)?/g) || []).map((x) => x.replace(',', '.'));
const decimals = (x) => { const s = String(Math.round(Math.abs(x) * 1e6) / 1e6).split('.'); return s[1] ? s[1].length : 0; };

test('every template: right maths (recomputed from the English text), bilingual, distinct errors, many different questions', () => {
  const { KL, G, T, mine } = setup();
  assert.ok(mine.length >= 30, 'templates defined: ' + mine.length);
  mine.forEach((t) => {
    assert.ok(SOLVE[t.id], t.id + ': a solver exists in the test');
    const sk = T.SKILLS.find((s) => s.id === t.skill);
    assert.ok(sk && sk.course === 'toan7', t.id + ': skill is a Toán 7 skill');
    assert.equal(sk.lesson, t.lesson, t.id + ': lesson matches the skill');
    assert.ok(KL.lessons[t.lesson], t.id + ': lesson exists');
    assert.equal(t.num, 'real');
    assert.ok(t.level >= 1 && t.level <= 3, t.id + ' level');
    const prompts = new Set();
    let built = 0;
    for (let seed = 1; seed <= SEEDS; seed++) {
      const id = G.idOf(t.id, seed), q = G.question(t.lesson, id);
      if (!q) continue;
      built++;
      assert.equal(q.num, 'real', id);
      assert.ok(Number.isFinite(q.answer) && decimals(q.answer) <= 3, id + ' answer ' + q.answer);
      const solved = SOLVE[t.id](q.prompt.en);
      assert.ok(near(solved, q.answer), id + ': answer ' + q.answer + ' but recomputed ' + solved + ' from "' + q.prompt.en + '"');
      if (decimals(q.answer) > 0) assert.equal(q.tolerance, 0.001, id + ' tolerance'); else assert.equal(q.tolerance, 0, id + ' integer answer, no tolerance');
      assert.deepEqual(numbersIn(q.prompt.vi), numbersIn(q.prompt.en), id + ' same numbers vi/en');
      assert.ok((q.prompt.vi.match(/\p{L}{2,}/gu) || []).length <= 35, id + ' prompt is short: ' + q.prompt.vi);
      assert.ok(q.commonErrors.length >= 1 && q.commonErrors.length <= 3, id + ' errors ' + q.commonErrors.length);
      const vals = q.commonErrors.map((e) => e.value);
      vals.forEach((v, i) => {
        assert.ok(Number.isFinite(v) && decimals(v) <= 3, id + ' error value ' + v);
        assert.ok(!near(v, q.answer), id + ' error equals answer');
        vals.forEach((w, j) => { if (i < j) assert.ok(!near(v, w), id + ' duplicate errors'); });
      });
      q.commonErrors.forEach((e) => assert.ok(e.code && e.feedback.vi && e.feedback.en && !/[{}]|NaN|undefined/.test(e.feedback.vi + e.feedback.en), id + ' error text ' + e.feedback.vi));
      ['prompt', 'wrongFeedback', 'explain'].forEach((k) => {
        assert.ok(q[k].vi && q[k].en, id + ' ' + k);
        assert.ok(!/[{}]|NaN|undefined/.test(q[k].vi + q[k].en), id + ' ' + k + ' leftover: ' + q[k].vi);
        assert.ok(!/[ăâđêôơừ-ͯ]/i.test(q[k].en.normalize('NFD')), id + ' ' + k + ' en has Vietnamese: ' + q[k].en);
      });
      q.commonErrors.forEach((e) => assert.ok(!/[ăâđêôơừ-ͯ]/i.test(e.feedback.en.normalize('NFD')), id + ' error en: ' + e.feedback.en));
      assert.ok(q.explain.vi.endsWith(G.dec(q.answer).vi + '.'), id + ' explain.vi ends on the answer: ' + q.explain.vi);
      assert.ok(q.explain.en.endsWith(G.dec(q.answer).en + '.'), id + ' explain.en ends on the answer: ' + q.explain.en);
      assert.ok(!q.unit || (q.unit.vi && q.unit.en), id + ' unit');
      prompts.add(q.prompt.vi);
    }
    assert.ok(built >= SEEDS * 0.95, t.id + ' builds for ' + built + ' of ' + SEEDS + ' seeds');
    assert.ok(prompts.size >= 60, t.id + ' gives ' + prompts.size + ' different questions');
  });
});

test('every assigned skill has 2 to 4 templates, levels run 1 to 3, ids are unique', () => {
  const { G, mine } = setup();
  Object.keys(SKILL_TEMPLATES).forEach((sk) => {
    const list = mine.filter((t) => t.skill === sk);
    assert.ok(list.length >= 2 && list.length <= 4, sk + ': ' + list.length + ' templates');
    assert.equal(list.length, SKILL_TEMPLATES[sk], sk + ' count');
    assert.deepEqual(list.map((t) => t.level).sort(), [1, 2, 3].slice(0, list.length), sk + ' levels');
  });
  assert.equal(new Set(mine.map((t) => t.id)).size, mine.length);
  assert.ok(mine.every((t) => G.template(t.id) === t));
});

test('forSkill hands out ids of the new templates and the same id gives the same question', () => {
  const { G } = setup();
  Object.keys(SKILL_TEMPLATES).forEach((sk) => {
    const ids = G.forSkill(sk, 9, [], 'test-profile');
    assert.equal(ids.length, 9, sk);
    ids.forEach((id) => assert.equal(G.skillOf(id), sk));
    ids.forEach((id) => assert.deepEqual(G.question(null, id).prompt, G.question(null, id).prompt));
  });
});

test('the typical mistakes are really made by the numbers (spot checks)', () => {
  const { G } = setup();
  const get = (tid, seed) => G.question(null, G.idOf(tid, seed));
  // prop-share: "one part" and "other person's share" are both offered and wrong
  for (let s = 1; s <= 40; s++) {
    const q = get('t7-ps-two', s), codes = q.commonErrors.map((e) => e.code);
    assert.ok(codes.includes('one-part') || codes.includes('other-share'), 'ps-two ' + s);
  }
  // poly-value: dropping the sign of (−n)² is one of the offered mistakes for the quadratic
  let seen = 0;
  for (let s = 1; s <= 60; s++) { if (get('t7-pv-quad', s).commonErrors.some((e) => e.code === 'square-sign')) seen++; }
  assert.ok(seen > 40, 'square-sign offered in ' + seen + ' of 60');
  // data-pie: "percent as degree" (360° versus 100%) is offered for the angle questions
  for (let s = 1; s <= 40; s++) assert.ok(get('t7-pie-angle', s).commonErrors.some((e) => e.code === 'percent-as-degree'), 'pie-angle ' + s);
  // pq-inverse: treating it as direct proportion is offered
  let dir = 0;
  for (let s = 1; s <= 60; s++) { if (get('t7-pi-workers', s).commonErrors.some((e) => e.code === 'direct')) dir++; }
  assert.ok(dir > 30, 'direct offered in ' + dir + ' of 60');
});

test('review fixes stay fixed: brackets, no shouting, realistic numbers, error messages match their values', () => {
  const { G, mine } = setup();
  const get = (tid, seed) => G.question(null, G.idOf(tid, seed));
  const texts = (q) => [q.prompt, q.explain, q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).flatMap((t) => [t.vi, t.en]);
  mine.forEach((t) => {
    for (let s = 1; s <= 200; s++) {
      const q = get(t.id, s);
      if (!q) continue;
      texts(q).forEach((x) => {
        // a negative number after a multiplication or division sign is in brackets, and so is a negative first factor
        assert.ok(!/ [·:÷] −/.test(x), t.id + ' bracket after · or ÷: ' + x);
        assert.ok(!/(^|[\s(:=])−\d+(,\d+)? · /.test(x), t.id + ' bracket the negative first factor: ' + x);
        // no capitals for emphasis (use **bold**); a coefficient 1 is not written
        assert.ok(!/\p{Lu}{3,}/u.test(x.replace(/\b[A-Z]\(x\)/g, '')), t.id + ' capitals: ' + x);
        assert.ok(!/(^|[^\d,.])1x/.test(x), t.id + ' writes 1x: ' + x);
      });
      assert.ok(!/ : /.test(q.prompt.en.replace(/ratio [\d : ]+/, '')), t.id + ' English division uses ÷: ' + q.prompt.en);
    }
  });
  for (let s = 1; s <= 300; s++) {
    // a class has at most 45 pupils
    assert.ok(Number(/has (\d+) students/.exec(get('t7-pie-count', s).prompt.en)[1]) <= 45, 'pie-count class size ' + s);
    // car speeds are realistic
    (get('t7-pi-speed', s).prompt.en.match(/(\d+) km\/h/g) || []).forEach((v) => { const n = parseInt(v, 10); assert.ok(n >= 30 && n <= 80, 'pi-speed ' + v); });
    // pq additive mistakes that give nonsense were removed
    assert.ok(!get('t7-pd-fuel', s).commonErrors.some((e) => e.code === 'additive'), 'pd-fuel additive');
    assert.ok(!get('t7-pi-workers', s).commonErrors.some((e) => e.code === 'additive'), 'pi-workers additive');
    assert.ok(!get('t7-chk-binom', s).commonErrors.some((e) => e.code === 'constants'), 'chk-binom constants');
    // pd-price: the "price of one" mistake is listed first and names the real unit
    const pr = get('t7-pd-price', s);
    assert.equal(pr.commonErrors[0].code, 'one-unit', 'pd-price order ' + s);
    assert.ok(!/một cái/.test(texts(pr).join(' ')) || /cái bút/.test(pr.prompt.vi), 'pd-price unit ' + pr.prompt.vi);
    // chk-mono: "not distributed" = c·m² + b, and the message names the real monomial and constant
    const cm = get('t7-chk-mono', s), m1 = rx(/product (−?\d*x) · \(x ([+−]) (\d+)\) at x = (−?\d+)\./, cm.prompt.en);
    const c = m1[1] === 'x' ? 1 : m1[1] === '−x' ? -1 : num(m1[1].slice(0, -1)), b = (m1[2] === '−' ? -1 : 1) * num(m1[3]), m = num(m1[4]);
    const nd = cm.commonErrors.find((e) => e.code === 'not-distributed');
    if (nd) {
      assert.ok(near(nd.value, c * m * m + b), 'chk-mono value ' + s);
      assert.ok(nd.feedback.vi.includes('Con chỉ nhân ' + m1[1] + ' với x, còn ' + G.dec(b).vi + ' giữ nguyên'), 'chk-mono message: ' + nd.feedback.vi);
    }
    // pb-colours "not colour w": the one-colour mistake is one of the two other colours, never the opposite event
    const pc = get('t7-pb-colours', s), mc = rx(/has (\d+) (\w+), (\d+) (\w+) and (\d+) (\w+) balls.*picking a ball that is (not )?(\w+)/, pc.prompt.en);
    const oc = pc.commonErrors.find((e) => e.code === 'one-colour');
    if (mc[7] && oc) {
      const tot = num(mc[1]) + num(mc[3]) + num(mc[5]), cnt = { [mc[2]]: num(mc[1]), [mc[4]]: num(mc[3]), [mc[6]]: num(mc[5]) };
      const named = Object.keys(cnt).find((k) => k !== mc[8] && oc.feedback.en.includes('counted the ' + k + ' balls'));
      assert.ok(named, 'pb-colours one-colour names another colour: ' + oc.feedback.en);
      assert.ok(near(oc.value, cnt[named] / tot), 'pb-colours one-colour value ' + s);
    }
  }
  // the first typical mistake of every prob-value question can be typed (the e2e path types it)
  ['t7-pb-balls', 't7-pb-cards', 't7-pb-colours'].forEach((tid) => {
    for (let s = 1; s <= 200; s++) { const e = get(tid, s).commonErrors[0]; assert.ok(e && e.value >= 0 && decimals(e.value) <= 3, tid + ' first error ' + s); }
  });
});
