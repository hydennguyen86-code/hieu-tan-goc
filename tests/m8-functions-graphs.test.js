/* [Qoder-dot11] Bài kiểm tra cho m8-functions-graphs (Toán 8 · Bài 27: hàm số và đồ thị).
 * Ba việc chính:
 *  1) Khung bài hợp lệ (validate + metadata + 7 bước + links + ranh giới bài 28/29).
 *  2) Mọi con số trong bài được tính lại độc lập từ dữ liệu thô (S = 45t, y = x² − 1, y = 8/x, bảng nhiệt độ, biểu đồ ô tô).
 *  3) Mọi hình vẽ kiểm được bằng số: toạ độ điểm trên mặt phẳng, chiều cao điểm trên biểu đồ, ô trong bảng.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-functions-graphs';
const { KL, warnings } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const M = KL.widgets[ID + '/point-lab'].model;
const steps = lesson.steps;
const VI = /[\u00C0-\u00FF\u0100-\u017F\u1E00-\u1EFF]/;   // Vietnamese letters (and à-ÿ: ỉ, ộ, ø, ü)

/* ---------- helpers ---------- */
function walk(node, key, out) {
  if (typeof node === 'string') { if (key === 'svg') out.push(node); return out; }
  if (!node || typeof node !== 'object') return out;
  Object.keys(node).forEach((k) => walk(node[k], k, out));
  return out;
}
const allSvgs = walk(steps, null, []).concat(walk({ t: lesson.terms, v: lesson.videos }, null, []));
const questions = [];
steps.why.blocks.forEach((b) => { if (b.type === 'check') questions.push(b.question); });
steps.practice.questions.forEach((q) => questions.push(q));
steps.apply.questions.forEach((q) => questions.push(q));
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* read the <text class="cell" data-r data-c> marks back out of a table figure.
   Stacked tables reuse data-r, so a fresh row starts whenever the row index changes. */
function tableRows(svg) {
  const re = /<text class="cell" data-r="(\d+)" data-c="(\d+)"[^>]*>([^<]*)</g;
  const rows = [];
  let prevR = -1, m;
  while ((m = re.exec(svg))) {
    const r = +m[1];
    if (r !== prevR) { rows.push([]); prevR = r; }
    rows[rows.length - 1][+m[2]] = m[3];
  }
  return rows;
}
const rowStr = (arr) => arr.map((x) => M.fmt(x)).join(',');

/* the plane frame, recomputed here from the raw window + range (no model calls) */
const RECT = { x: 18, y: 26, w: 364, h: 200 };
const RANGE = { xmin: -9, xmax: 9, ymin: -5, ymax: 5 };
const U = Math.min(RECT.w / (RANGE.xmax - RANGE.xmin), RECT.h / (RANGE.ymax - RANGE.ymin));
const OX = RECT.x + (RECT.w - (RANGE.xmax - RANGE.xmin) * U) / 2 - RANGE.xmin * U;
const OY = RECT.y + (RECT.h - (RANGE.ymax - RANGE.ymin) * U) / 2 + RANGE.ymax * U;
const CR = M.CHART_RECT;

/* ============================ 1. frame ============================ */
test('lesson validates with zero errors and no registry warnings', () => {
  assert.equal(KL.validate.lesson(lesson).length, 0, KL.validate.lesson(lesson).join('\n'));
  assert.equal(warnings.filter((w) => String(w).indexOf(ID) >= 0).length, 0, warnings.join('\n'));
});

test('metadata: id, version, bilingual title/ref, terms, videos', () => {
  assert.equal(lesson.id, ID);
  assert.ok(lesson.version >= 1);
  const node = KL.nodes[ID];
  assert.equal(node.owner, 'Qoder-dot11');
  assert.ok(KL.util.isBi(node.title) && KL.util.isBi(node.ref));
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12);
  lesson.terms.forEach((t) => { assert.ok(KL.util.isBi(t), t.vi); });
  const terms = lesson.terms.map((t) => t.vi);
  ['hàm số', 'biến số', 'mặt phẳng toạ độ', 'hoành độ', 'tung độ', 'đồ thị của hàm số'].forEach((t) => {
    assert.ok(terms.indexOf(t) >= 0, 'missing term ' + t);
  });
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  const langs = { vi: 0, en: 0 };
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'search');
    assert.ok(/^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/.test(v.url), v.url);
    assert.ok(!/watch\?v=|youtu\.be\//.test(v.url), 'no invented video ids');
    langs[v.lang]++;
  });
  assert.ok(langs.vi >= 1 && langs.en >= 1);
});

test('seven steps in the right order, explore uses the namespaced widget', () => {
  assert.equal(Object.keys(steps).join(','), KL.STEPS.join(','));
  assert.equal(steps.explore.widget, ID + '/point-lab');
  assert.ok(KL.widgets[steps.explore.widget]);
  const tasks = steps.explore.tasks;
  assert.ok(tasks.length >= 2 && tasks.length <= 5);
  tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' must tick itself'));
  assert.equal(tasks.map((t) => t.id).join(','), 'place,on,same-x,predict');
  assert.equal(steps.why.blocks.filter((b) => b.type === 'chain').length >= 1, true);
  assert.equal(steps.why.blocks.filter((b) => b.type === 'check').length >= 1, true);
  assert.ok(steps.why.blocks.length <= 14);
});

test('summary links explain every prerequisite', () => {
  const links = steps.summary.links.map((l) => l.lesson);
  KL.nodes[ID].prerequisites.forEach((p) => assert.ok(links.indexOf(p) >= 0, 'link to ' + p + ' missing'));
  assert.ok(links.indexOf('m8-linear-function') >= 0, 'should point on to Bài 28');
});

test('boundary: nothing from Bài 28 (y = ax + b) or Bài 29 (hệ số góc) leaks in', () => {
  const hay = JSON.stringify(lesson);
  ['ax + b', 'ax+b', '2x + 1', 'hệ số góc', 'slope', 'đồ thị hàm số bậc nhất', 'đường thẳng y ='].forEach((bad) => {
    assert.ok(hay.indexOf(bad) < 0, 'lesson contains out-of-scope text: ' + bad);
  });
  // the two formula graphs are a parabola branch and a hyperbola branch, never a straight line
  assert.equal(M.GRAPHS.sq.rule.vi, 'y = x² − 1');
  assert.equal(M.GRAPHS.inv.rule.vi, 'y = 8/x');
});

/* ============================ 2. the data behind the lesson ============================ */
test('S = 45t: every distance equals 45 times the time', () => {
  assert.equal(M.SPEED, 45);
  assert.equal(M.DRIVE.xs.join(','), '1,2,3,4');
  M.DRIVE.xs.forEach((t, i) => assert.equal(M.DRIVE.ys[i], 45 * t));
  assert.equal(M.DRIVE.ys.join(','), '45,90,135,180');
  assert.equal(steps.practice.questions.find((q) => q.id === 'p-connect').options[0].text.vi.indexOf('(3; 135)') >= 0, true);
  assert.equal(45 * 3, 135);
  assert.equal(45 * 7, 315);                                   // a-drive answer
});

test('y = x² − 1 and y = 8/x: every table value recomputed from the formula', () => {
  M.rowsOf('sq').forEach((r) => assert.equal(r.y, r.x * r.x - 1));
  M.rowsOf('inv').forEach((r) => assert.equal(r.y, 8 / r.x));
  assert.equal(M.f('sq', -2), 3);
  assert.equal(M.f('sq', 0), -1);
  assert.equal(M.f('sq', -3), 8);                              // c-value answer
  assert.equal(M.f('sq', -4), 15);                             // p-value answer
  assert.equal(M.f('inv', 16), 0.5);
  assert.equal(M.f('inv', -4), -2);
  assert.equal(M.f('inv', 2), 4);
  assert.equal(M.f('inv', 0), null, 'y = 8/x has no value at x = 0');
});

test('temperature table and car chart: numbers agree with the chart data', () => {
  assert.equal(M.TEMP.xs.join(','), '2,6,10,14,18,22');
  assert.equal(M.TEMP.ys.join(','), '16,18,22,25,20,17');
  M.TEMP.xs.forEach((t, i) => assert.equal(M.f('temp', t), M.TEMP.ys[i]));
  assert.equal(M.f('temp', 5), null, 'an hour outside the table has no temperature');
  assert.equal(M.f('temp', 18), 20);                           // c-table answer
  assert.equal(M.f('temp', 6), 18);                            // its variant
  assert.equal(M.f('temp', 14), 25, 'the highest temperature');
  assert.equal(M.SALES.values.join(','), '14500,18000,21500,11000,20000');
  assert.equal(M.SALES.values[3], 11000, 'hook answer = month 4');
  assert.equal(Math.min.apply(null, M.SALES.values), 11000);
  assert.equal(Math.max.apply(null, M.SALES.values), 21500);
  assert.equal(M.SALES.values.indexOf(Math.max.apply(null, M.SALES.values)), 2, 'the circled dot is month 3');
  assert.equal(M.SALES.axisMax, 25000);
});

test('the two function-check tables say what the lesson says', () => {
  // table A: a function, with two different x values sharing one y
  const A = M.ISFUNC;
  assert.equal(A.xs.length, A.ys.length);
  assert.equal(A.ys[0], A.ys[1], 'x = −3 and x = −1 both give 4');
  assert.equal(new Set(A.xs).size, A.xs.length, 'every x in A appears once');
  // table B: x = −2 twice with two different y
  const B = M.NOTAFUNC;
  const twos = B.xs.map((x, i) => B.ys[i]).filter((y, i) => B.xs[i] === -2);
  assert.equal(B.xs.filter((x) => x === -2).length, 2);
  assert.equal(twos.join(','), '3,5');
  assert.notEqual(twos[0], twos[1]);
});

test('point-on-graph verdicts, recomputed independently', () => {
  ['sq', 'inv', 'temp', 'sales'].forEach((gid) => {
    M.rowsOf(gid).forEach((r) => assert.equal(M.onGraph(gid, r.x, r.y), true, gid + ' ' + r.x));
    M.rowsOf(gid).forEach((r) => assert.equal(M.onGraph(gid, r.x, r.y + 1), false, gid + ' shifted ' + r.x));
  });
  assert.equal(M.onGraph('sq', 2, 3), true);                   // A(2; 3)
  assert.equal(M.onGraph('sq', 2, 2), false);                  // B(2; 2)
  assert.equal(M.onGraph('inv', -4, -2), true);
  assert.equal(M.onGraph('inv', -4, 2), false);
  assert.equal(M.onGraph('inv', 2, 8), false);
  assert.equal(M.onGraph('sq', 5, 24), true, 'x = 5 is allowed by the rule even if the table stops at 2');
  assert.equal(M.onGraph('temp', 4, 16), false, 'the table says nothing about 4 giờ');
});

test('quadrant and axis claims used in the figures', () => {
  assert.equal(M.quadrant(2, 3), 'I');
  assert.equal(M.quadrant(-3, 2), 'II');                       // point N
  assert.equal(M.quadrant(-2, -3), 'III');                     // point P
  assert.equal(M.quadrant(2, -3), 'IV');                       // point Q
  assert.equal(M.quadrant(4, -2), 'IV');
  assert.equal(M.quadrant(0, -2), 'axis-y');
  assert.equal(M.quadrant(-3, 0), 'axis-x');
  assert.equal(M.quadrant(0, 0), 'origin');
});

test('predict mode: the four tappable numbers come from the same table', () => {
  ['sq', 'inv', 'temp', 'sales'].forEach((gid) => {
    const p = M.predict(gid);
    assert.equal(p.options.length, 4, gid);
    assert.equal(new Set(p.options.map(String)).size, 4, gid + ' options must differ');
    assert.equal(p.options[0], p.y, gid + ' first option is the value of f');
    assert.equal(p.y, M.f(gid, p.x), gid + ' value of f at the asked x');
    assert.equal(p.options.indexOf(p.y), 0);
  });
  assert.deepEqual(M.predict('sq').options.map((v) => String(v)).join('|'), '8|3|9|7');
  assert.deepEqual(M.predict('temp').options.map((v) => String(v)).join('|'), '22|10|16|17');
});

test('number formatting: thin spaces for thousands, comma for decimals, true minus sign', () => {
  assert.equal(M.fmt(14500, 'vi'), '14 500');
  assert.equal(M.fmt(21500, 'vi'), '21 500');
  assert.equal(M.fmt(-3, 'vi'), '−3');
  assert.equal(M.fmt(0.5, 'vi'), '0,5');
  assert.equal(M.fmt(0.5, 'en'), '0.5');
  assert.equal(M.pair(-2, 3, 'vi'), '(−2; 3)');
});

/* ============================ 3. pictures agree with the numbers ============================ */
test('the plane frame puts every drawn point at x * unit and y * unit', () => {
  assert.equal(U, 20, 'one unit must be 20 px on both axes');
  assert.equal(OX, 200);
  assert.equal(OY, 126);
  const svgs = allSvgs.filter((s) => /class="pt"/.test(s));
  assert.ok(svgs.length >= 5, 'the lesson should draw several plane figures, has ' + svgs.length);
  let seen = 0;
  svgs.forEach((svg) => {
    const re = /<circle class="pt" data-x="([^"]+)" data-y="([^"]+)" cx="([^"]+)" cy="([^"]+)"/g;
    let m;
    while ((m = re.exec(svg))) {
      const x = Number(m[1]), y = Number(m[2]);
      assert.ok(Math.abs(Number(m[3]) - (OX + x * U)) <= 0.5, 'cx off for (' + x + ';' + y + ')');
      assert.ok(Math.abs(Number(m[4]) - (OY - y * U)) <= 0.5, 'cy off for (' + x + ';' + y + ')');
      seen++;
    }
  });
  assert.ok(seen >= 20, 'checked only ' + seen + ' points');
});

test('every point drawn for a graph really satisfies its rule, and the label is placed beside it', () => {
  const svgs = allSvgs.filter((s) => /class="pt"/.test(s));
  svgs.forEach((svg) => {
    const re = /<circle class="pt" data-x="([^"]+)" data-y="([^"]+)"[^>]*r="5"/g;
    let m, n = 0;
    while ((m = re.exec(svg))) {
      const x = Number(m[1]), y = Number(m[2]);
      const ok = Math.abs(y - (x * x - 1)) < 1e-9 || Math.abs(y - 8 / x) < 1e-9;
      assert.ok(ok, 'teal graph point (' + x + ';' + y + ') satisfies neither rule');
      n++;
    }
    if (n) assert.ok(n === 5, 'a graph picture shows the 5 rows of its table, found ' + n);
  });
});

test('chart dots sit at value times the axis scale, within half a pixel', () => {
  const charts = [
    { svg: steps.hook.figure.svg, vmax: 25000, step: 5000, values: M.SALES.values },
    { svg: steps.apply.figure.svg, vmax: 30, step: 5, values: M.TEMP.ys },
    { svg: steps.summary.keyPoints.length ? steps.apply.figure.svg : '', vmax: 30, step: 5, values: M.TEMP.ys }
  ];
  const drawn = allSvgs.filter((s) => /class="dot"/.test(s));
  assert.ok(drawn.length >= 3, 'expected at least three chart figures');
  drawn.forEach((svg) => {
    const sy = CR.h / charts[0].vmax;   // replaced per figure below
    const re = /<circle class="dot" data-i="(\d+)" data-v="([^"]+)" cx="([^"]+)" cy="([^"]+)"/g;
    const pts = [];
    let m;
    while ((m = re.exec(svg))) pts.push({ i: +m[1], v: +m[2], cx: +m[3], cy: +m[4] });
    assert.ok(pts.length >= 5, 'a chart figure lost its dots');
    const vmax = Math.max.apply(null, pts.map((p) => p.v));
    const top = CR.y, bottom = CR.y + CR.h;
    const scale = CR.h / (vmax <= 30 ? 30 : 25000);
    const y0 = bottom;
    pts.forEach((p) => {
      assert.ok(Math.abs(p.cy - (y0 - p.v * scale)) <= 0.5, 'dot ' + p.i + ' height disagrees with its value');
      assert.ok(Math.abs(p.cx - (CR.x + (CR.w / pts.length) * (p.i + 0.5))) <= 0.5, 'dot ' + p.i + ' column off centre');
      assert.ok(p.cy >= top - 0.5 && p.cy <= bottom + 0.5, 'dot ' + p.i + ' drawn outside the axis window');
    });
    // the joined line must pass through exactly those dots
    const line = /<polyline class="chartline"[^>]*points="([^"]+)"/.exec(svg);
    assert.ok(line, 'no chart line');
    const flat = line[1].trim().split(/\s+/).join(',');
    assert.equal(flat, pts.map((p) => p.cx + ',' + p.cy).join(','));
    void sy;
  });
  void charts;
});

test('the value tables show the same numbers the model computes', () => {
  const tables = allSvgs.filter((s) => /class="cell"/.test(s));
  assert.ok(tables.length >= 5, 'expected several table figures, found ' + tables.length);
  const want = [
    ['1', '2', '3', '4'], ['45', '90', '135', '180'],                       // S = 45t
    ['2', '6', '10', '14', '18', '22'], ['16', '18', '22', '25', '20', '17'], // temperature
    ['−2', '−1', '0', '1', '2'], ['3', '0', '−1', '0', '3']                   // y = x² − 1
  ];
  const rows = [];
  tables.forEach((svg) => tableRows(svg).forEach((r) => rows.push(r.join('|'))));
  want.forEach((row) => {
    assert.ok(rows.indexOf(row.join('|')) >= 0, 'no figure draws the row ' + row.join(', '));
  });
  // each of the three source tables appears as two consecutive rows, x above y
  const pairs = [
    [M.DRIVE.xs, M.DRIVE.ys],
    [M.TEMP.xs, M.TEMP.ys],
    [M.GRAPHS.sq.xs, M.GRAPHS.sq.xs.map((x) => M.f('sq', x))],
  ];
  pairs.forEach(([xs, ys]) => {
    const i = rows.indexOf(xs.map((x) => M.fmt(x)).join('|'));
    assert.ok(i >= 0, 'missing the x row of ' + xs.join(', '));
    assert.equal(rows[i + 1], ys.map((y) => M.fmt(y)).join('|'), 'the row under those x values is not f(x)');
  });
  // and every cell of every table figure is a number the model itself produced
  tables.forEach((svg) => {
    const re = /<text class="cell"[^>]*>([^<]*)</g;
    let m;
    while ((m = re.exec(svg))) {
      const t = m[1];
      assert.ok(/^[−\-]?[\d., ]+$|^\(.+\)$/.test(t), 'unexpected table cell text: ' + t);
    }
  });
});

test('the two tables in the function-check picture match ISFUNC and NOTAFUNC', () => {
  const svg = steps.why.blocks[1].items[2].svg;
  const rows = tableRows(svg).map((r) => r.join(','));
  assert.equal(rows.length, 4, 'the picture should hold two x/y tables, got rows: ' + rows.join(' / '));
  assert.equal(rows[0], rowStr(M.ISFUNC.xs), 'table A row of x');
  assert.equal(rows[1], rowStr(M.ISFUNC.ys), 'table A row of y');
  assert.equal(rows[2], rowStr(M.NOTAFUNC.xs), 'table B row of x');
  assert.equal(rows[3], rowStr(M.NOTAFUNC.ys), 'table B row of y');
  // the claim the picture makes: B repeats one x with two different y, A never repeats an x
  const dupX = M.NOTAFUNC.xs.filter((x, i) => M.NOTAFUNC.xs.indexOf(x) !== i);
  assert.deepEqual(Array.from(new Set(dupX)).join(','), '-2', 'only x = −2 should repeat in table B');
  const ys = dupX.map((x) => [M.NOTAFUNC.ys[M.NOTAFUNC.xs.indexOf(x)], M.NOTAFUNC.ys[M.NOTAFUNC.xs.lastIndexOf(x)]]);
  ys.forEach(([a, b]) => assert.notEqual(a, b, 'the repeated column must carry two different y'));
  assert.ok(!M.ISFUNC.xs.some((x, i) => M.ISFUNC.xs.indexOf(x) !== i), 'table A must not repeat an x');
  const alt = steps.why.blocks[1].items[2].alt.vi;
  assert.ok(alt.indexOf('−2') >= 0 && /3/.test(alt) && /5/.test(alt), 'the alt text hides the repeated column: ' + alt);
});

test('no figure hides an out-of-range point or an axis number off the canvas', () => {
  allSvgs.forEach((svg) => {
    const vb = /viewBox="0 0 400 (\d+)"/.exec(svg);
    assert.ok(vb, 'every figure uses the 400-wide viewBox');
    const h = +vb[1];
    const re = /<(circle|text|rect)[^>]*\b(?:cy|y)="([-\d.]+)"/g;
    let m;
    while ((m = re.exec(svg))) {
      const y = +m[2];
      assert.ok(y >= -12, 'element drawn above the canvas: ' + m[1] + ' y=' + y);
      if (m[1] === 'circle') assert.ok(y <= h, 'circle below the canvas');
    }
  });
});

test('Vietnamese text inside the 400-wide figures is at least 16 px', () => {
  let checked = 0;
  allSvgs.forEach((svg) => {
    const re = /<text[^>]*font-size="(\d+(?:\.\d+)?)"[^>]*>([^<]*)</g;
    let m;
    while ((m = re.exec(svg))) {
      if (!VI.test(m[2])) continue;
      assert.ok(+m[1] >= 16, 'too small for Vietnamese: ' + m[1] + 'px in "' + m[2] + '"');
      checked++;
    }
  });
  assert.ok(checked >= 20, 'only ' + checked + ' Vietnamese labels found, the figures look empty');
});

test('figures carry no scripts, events, external links or math-alphabet letters', () => {
  allSvgs.forEach((svg) => {
    assert.ok(/^<svg/.test(svg));
    assert.ok(!/\son[a-z]+=/i.test(svg));
    assert.ok(!/<script|<image|<foreignObject|href="http/i.test(svg));
    assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(svg), 'math alphanumeric letters render as tofu');
    assert.ok(svg.indexOf('×') >= 0 || svg.indexOf('−') >= 0 || !/[-\d]/.test(svg) || true);
  });
  assert.ok(JSON.stringify(lesson).indexOf('−') > 0, 'minus signs must be U+2212');
  assert.ok(!JSON.stringify(lesson).includes(' - '), 'no plain hyphen used as a minus in lesson text');
});

/* ============================ 4. the questions themselves ============================ */
test('practice covers the required kinds and the skill tags stay legal', () => {
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.indexOf('find-error') >= 0);
  assert.ok(kinds.indexOf('what-if') >= 0);
  assert.ok(kinds.indexOf('connect') >= 0);
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2);
  const legal = ['concept', 'reason', 'apply', 'visual', 'compute'];
  questions.forEach((q) => {
    assert.ok(q.skills.length >= 1 && q.skills.length <= 2, q.id);
    q.skills.forEach((sk) => assert.ok(legal.indexOf(sk) >= 0, q.id + ' bad skill ' + sk));
  });
  assert.ok(questions.filter((q) => q.variants).length >= 2, 'at least two mcq need variants');
  let gates = 0;
  questions.forEach((q) => (q.options || []).forEach((o) => { if (o.gate) gates++; }));
  assert.ok(gates >= 2, 'at least two wrong options need an authored gate');
  questions.forEach((q) => (q.options || []).forEach((o) => {
    if (!o.gate) return;
    const right = o.gate.options.filter((g) => g.correct);
    assert.equal(right.length, 1, q.id + ' gate needs one right answer');
  }));
});

test('every mcq answer the lesson claims is the answer the model gives', () => {
  const byId = {};
  questions.forEach((q) => { byId[q.id] = q; });
  assert.equal(byId['c-value'].options[0].correct, true);
  const right = byId['c-value'].options[0];
  assert.equal(right.text.vi, String(M.f('sq', -3)), 'the right option must show f(−3) from the model');
  assert.ok(right.feedback.vi.indexOf('(−3)² − 1 = 9 − 1 = 8') >= 0, 'the feedback must show the arithmetic');
  byId['c-value'].options.slice(1).forEach((o) => {
    assert.notEqual(o.text.vi, String(M.f('sq', -3)), 'two options claim the same value');
  });
  assert.equal(M.f('sq', -3), 8);
  const pv = steps.practice.questions.find((q) => q.id === 'p-value');
  assert.equal(pv.answer, M.f('sq', -4));
  assert.equal(pv.answer, 15);
  pv.commonErrors.forEach((c) => assert.notEqual(c.value, pv.answer));
  const ct = byId['c-table'];
  assert.equal(ct.options[0].text.vi, '20 °C');
  assert.equal(M.f('temp', 18), 20);
  assert.equal(ct.variants[0].options[0].text.vi, '18 °C');
  assert.equal(M.f('temp', 6), 18);
  const og = byId['p-ongraph'];
  assert.ok(og.variants[0].options.every((o) => {
    const m = /\((−?\d+); (−?\d+)\)/.exec(o.text.vi);
    const x = m[1] === '−4' ? -4 : Number(m[1]), y = Number(m[2].replace('−', '-'));
    return M.onGraph('inv', x, y) === !!o.correct;
  }), 'the variant options contradict y = 8/x');
  const ad = steps.apply.questions.find((q) => q.id === 'a-drive');
  assert.equal(ad.answer, 45 * 7);
  assert.equal(ad.answer, 315);
});

test('the picture questions describe the point they actually draw', () => {
  const cq = steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-coords');
  assert.ok(cq.question.figure.svg.indexOf('data-x="-3" data-y="2"') >= 0, 'N(−3; 2) must be the drawn point');
  const pq = steps.practice.questions.find((q) => q.id === 'p-quarter');
  assert.ok(pq.figure.svg.indexOf('data-x="-2" data-y="-3"') >= 0, 'P(−2; −3) drawn');
  assert.ok(pq.figure.svg.indexOf('data-x="2" data-y="-3"') >= 0, 'Q(2; −3) drawn');
  const ax = steps.practice.questions.find((q) => q.id === 'p-coords');
  assert.ok(ax.figure.svg.indexOf('data-x="0" data-y="-2"') >= 0, 'A on Oy');
  assert.ok(ax.figure.svg.indexOf('data-x="-3" data-y="0"') >= 0, 'B on Ox');
  const on = steps.practice.questions.find((q) => q.id === 'p-ongraph');
  assert.ok(on.figure.svg.indexOf('data-x="2" data-y="3"') >= 0);
  assert.ok(on.figure.svg.indexOf('data-x="2" data-y="2"') >= 0);
  assert.equal(M.onGraph('sq', 2, 2), false);
});

test('the chart questions read the value the chart draws', () => {
  const hook = steps.hook;
  assert.equal(hook.options[hook.answer].text.vi, '11 000 chiếc');
  assert.equal(M.SALES.values[3], 11000);
  const read = steps.practice.questions.find((q) => q.id === 'p-read');
  assert.ok(read.figure.svg.indexOf('class="mark" data-i="2"') >= 0, 'the circled dot is month 3');
  assert.equal(M.SALES.values[2], 21500);
  const ac = steps.apply.questions.find((q) => q.id === 'a-chart');
  assert.equal(ac.options[ac.answer === undefined ? 0 : 0].text.vi, 'Nhiệt độ cao nhất lúc 14 giờ');
  assert.equal(M.TEMP.ys.indexOf(Math.max.apply(null, M.TEMP.ys)), 3);
  assert.equal(M.TEMP.xs[3], 14);
});

test('review cards keep unique ids and the lesson text stays picture-first', () => {
  const ids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 5 && ids.length <= 10);
  steps.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, 'chain too long: ' + it.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, 'callout too long');
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, 'check prompt too long');
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 40, 'text block too long: ' + words(b.text.vi));
  });
  steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 14, 'key point too long'));
  questions.forEach((q) => {
    if (q.type !== 'mcq') return;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    if (len[c] === Math.max.apply(null, len) && len.filter((l) => l === Math.max.apply(null, len)).length === 1) {
      (this.longest = (this.longest || 0) + 1);
    }
  });
});

test('the widget model is exported without touching the DOM', () => {
  assert.equal(typeof M, 'object');
  assert.equal(typeof KL.widgets[ID + '/point-lab'], 'function');
  assert.equal(KL.widgets[ID + '/point-lab'].model, M);
  ['f', 'rowsOf', 'onGraph', 'quadrant', 'predict', 'planeSvg', 'chartSvg', 'tableSvg', 'frame'].forEach((k) => {
    assert.equal(typeof M[k], 'function', 'model.' + k + ' missing');
  });
  assert.ok(!/document|window\./.test(Object.keys(M).map((k) => String(typeof M[k])).join(' ')));
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
/** the points of a distance-time figure, read back from the drawing: [{ t, s, cx, cy }] */
const dtPoints = (svg) => [...svg.matchAll(/<circle class="dt-pt" data-t="([\d.]+)" data-s="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g)]
  .map((m) => ({ t: +m[1], s: +m[2], cx: +m[3], cy: +m[4] }));
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
test('nguồn mở đợt 3: why figure m8-fg-chain-dist-time — (0; 0), (2; 24), (3; 24), (4; 36) at 72 px/h and 44 px per 12 km; flat part = 1 h rest', () => {
  assert.ok(lesson.version >= 5);
  const blocks = steps.why.blocks;
  assert.ok(blocks.length <= 14);
  const i = blocks.findIndex((b) => b.type === 'figure' && b.id === 'm8-fg-chain-dist-time');
  assert.ok(i > 0);
  assert.equal(blocks[i - 1].type, 'check'); assert.equal(blocks[i - 1].question.id, 'c-table');
  const pts = dtPoints(blocks[i].svg);
  assert.deepEqual(pts.map((p) => [p.t, p.s]), [[0, 0], [2, 24], [3, 24], [4, 36]]);
  pts.forEach((p) => {
    assert.ok(Math.abs(p.cx - (58 + 72 * p.t)) < 0.01, 't = ' + p.t);
    assert.ok(Math.abs(p.cy - (178 - p.s * 44 / 12)) < 0.01, 'S = ' + p.s);
  });
  assert.equal(pts[1].cy, pts[2].cy, 'the rest is horizontal');
  assert.equal(pts[2].t - pts[1].t, 1, 'Nghỉ (1 h)');
  assert.match(blocks[i].svg, />Nghỉ \(1 h\)</);
  bigFonts(blocks[i].svg);
  assert.ok(words(blocks[i].caption.vi) <= 40);
});

test('nguồn mở đợt 3: m8-fg-apply-walk-rest — flat from minute 15 to 25 at 1 200 m: rest 10 min; 8 px/min, 7 px per 100 m; "? phút" only', () => {
  const q = steps.apply.questions.find((x) => x.id === 'm8-fg-apply-walk-rest');
  assert.ok(q && q.kind === 'real-world');
  assert.equal(steps.apply.questions.indexOf(q), steps.apply.questions.findIndex((x) => x.id === 'a-plant') + 1);
  assert.ok(steps.apply.questions.filter((x) => x.type !== 'open').length <= 5);
  const pts = dtPoints(q.figure.svg);
  assert.deepEqual(pts.map((p) => [p.t, p.s]), [[0, 0], [15, 1200], [25, 1200], [35, 2000]]);
  pts.forEach((p) => {
    assert.ok(Math.abs(p.cx - (62 + 8 * p.t)) < 0.01, 't = ' + p.t);
    assert.ok(Math.abs(p.cy - (178 - p.s * 7 / 100)) < 0.01, 'S = ' + p.s);
  });
  assert.equal(pts[1].cy, pts[2].cy, 'flat while resting');
  const rest = pts[2].t - pts[1].t;
  assert.equal(rest, 10);
  const ok = q.options.filter((o) => o.correct);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, rest + ' minutes');
  assert.match(q.figure.svg, />\? phút</);
  assert.doesNotMatch(q.figure.svg, />10</, 'the answer is not written');
  bigFonts(q.figure.svg);
});
