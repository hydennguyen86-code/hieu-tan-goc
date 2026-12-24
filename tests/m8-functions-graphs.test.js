/* [Qoder-dot11] Bài kiểm tra cho m8-functions-graphs (Chương trình GDPT 2018 lớp 8: hàm số và đồ thị).
 * Bốn việc chính:
 *  1) Khung bài hợp lệ (validate + metadata + 7 bước + links + ranh giới bài sau).
 *  2) Mọi con số trong bài được tính lại độc lập từ dữ liệu thô (S = 45t, y = x² − 1, y = 8/x, y = 3x, bảng nhiệt độ, biểu đồ ô tô).
 *  3) Mọi hình vẽ kiểm được bằng số: toạ độ điểm trên mặt phẳng, chiều cao điểm trên biểu đồ, ô trong bảng.
 *  4) Luật 91 cho mọi hình và các trạng thái chính của thí nghiệm, kèm ca hỏng mẫu cho từng loại lỗi.
 *  5) Chạy thật thí nghiệm trong DOM giả: từng nhiệm vụ, và không câu nào đã lộ đáp án trước đó.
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
const VI = /[\u00C0-\u00FF\u0100-\u017F\u1E00-\u1EFF]/;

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
const Q = (id) => questions.find((q) => q.id === id);
const plain = (x) => JSON.parse(JSON.stringify(x));
const num = (t) => Number(String(t).replace(/ /g, '').replace('−', '-').replace(',', '.'));
const pairOf = (t) => { const m = /\((−?\d+); (−?\d+)\)/.exec(t); return [num(m[1]), num(m[2])]; };
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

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
  assert.equal(lesson.version, 6);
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
    require('./helpers').assertVideo(v);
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
  assert.ok(links.indexOf('m8-linear-function') >= 0, 'should point on to next lesson');
});

test('boundary: nothing from linear function or slope leaks in', () => {
  const hay = JSON.stringify(lesson);
  ['ax + b', 'ax+b', '2x + 1', 'hệ số góc', 'slope', 'đồ thị hàm số bậc nhất', 'đường thẳng y ='].forEach((bad) => {
    assert.ok(hay.indexOf(bad) < 0, 'lesson contains out-of-scope text: ' + bad);
  });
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
  assert.equal(45 * 7, 315);
});

test('y = x² − 1 and y = 8/x: every table value recomputed from the formula', () => {
  M.rowsOf('sq').forEach((r) => assert.equal(r.y, r.x * r.x - 1));
  M.rowsOf('inv').forEach((r) => assert.equal(r.y, 8 / r.x));
  assert.equal(M.f('sq', -2), 3);
  assert.equal(M.f('sq', 0), -1);
  assert.equal(M.f('sq', -3), 8);
  assert.equal(M.f('sq', -4), 15);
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
  assert.equal(M.f('temp', 18), 20);
  assert.equal(M.f('temp', 6), 18);
  assert.equal(M.f('temp', 14), 25, 'the highest temperature');
  assert.equal(M.SALES.values.join(','), '14500,18000,21500,11000,20000');
  assert.equal(M.SALES.values[3], 11000, 'hook answer = month 4');
  assert.equal(Math.min.apply(null, M.SALES.values), 11000);
  assert.equal(Math.max.apply(null, M.SALES.values), 21500);
  assert.equal(M.SALES.values.indexOf(Math.max.apply(null, M.SALES.values)), 2, 'the circled dot is month 3');
  assert.equal(M.SALES.axisMax, 25000);
});

test('the two function-check tables say what the lesson says', () => {
  const A = M.ISFUNC;
  assert.equal(A.xs.length, A.ys.length);
  assert.equal(A.ys[0], A.ys[1], 'x = −3 and x = −1 both give 4');
  assert.equal(new Set(A.xs).size, A.xs.length, 'every x in A appears once');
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
  assert.equal(M.onGraph('sq', 2, 3), true);
  assert.equal(M.onGraph('sq', 2, 2), false);
  assert.equal(M.onGraph('inv', -4, -2), true);
  assert.equal(M.onGraph('inv', -4, 2), false);
  assert.equal(M.onGraph('inv', 2, 8), false);
  assert.equal(M.onGraph('sq', 5, 24), true, 'x = 5 is allowed by the rule even if the table stops at 2');
  assert.equal(M.onGraph('temp', 4, 16), false, 'the table says nothing about 4 giờ');
});

test('quadrant and axis claims used in the figures', () => {
  assert.equal(M.quadrant(2, 3), 'I');
  assert.equal(M.quadrant(-3, 2), 'II');
  assert.equal(M.quadrant(-2, -3), 'III');
  assert.equal(M.quadrant(2, -3), 'IV');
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
  assert.deepEqual(M.predict('sq').options.map((v) => String(v)).join('|'), '35|6|3|36');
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
  const drawn = allSvgs.filter((s) => /class="dot"/.test(s));
  assert.ok(drawn.length >= 3, 'expected at least three chart figures');
  const reading = steps.why.blocks.find((b) => b.type === 'chain' && b.title.en === 'Reading a table, reading a chart').items;
  [[steps.hook.figure.svg, M.SALES.values], [reading[1].svg, M.TEMP.ys], [reading[2].svg, M.SALES.values], [Q('c-table').figure.svg, M.TEMP.ys],
    [Q('p-read').figure.svg, M.SALES.values], [steps.apply.figure.svg, M.TEMP.ys]].forEach(([svg, values], k) => {
    assert.deepEqual([...svg.matchAll(/class="dot" data-i="\d+" data-v="([^"]+)"/g)].map((d) => +d[1]), plain(values), 'chart ' + k);
  });
  drawn.forEach((svg) => {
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
    const line = /<polyline class="chartline"[^>]*points="([^"]+)"/.exec(svg);
    assert.ok(line, 'no chart line');
    const flat = line[1].trim().split(/\s+/).join(',');
    assert.equal(flat, pts.map((p) => p.cx + ',' + p.cy).join(','));
  });
});

test('chart numbers and the labels of the walking graphs stay clear of the drawn line', () => {
  const crosses = (box, line) => {
    for (let i = 1; i < line.length; i++) for (let k = 0; k <= 200; k++) {
      const x = line[i - 1][0] + (line[i][0] - line[i - 1][0]) * k / 200, y = line[i - 1][1] + (line[i][1] - line[i - 1][1]) * k / 200;
      if (x > box.l && x < box.r && y > box.t && y < box.b) return true;
    }
    return false;
  };
  const boxes = (svg) => [...svg.matchAll(/<text([^>]*)>([^<]*)</g)].map((t) => {
    const at = (k) => (new RegExp('\\b' + k + '="([^"]*)"').exec(t[1]) || [])[1], fs = +at('font-size'), w = t[2].length * fs * 0.55, x = +at('x'), y = +at('y'), a = at('text-anchor');
    const l = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x;
    return { txt: t[2], x, y, l, r: l + w, t: y - 0.72 * fs - 2, b: y + 2 };
  });
  let charts = 0, walks = 0;
  Array.from(new Set(allSvgs)).forEach((svg) => {
    const poly = /<polyline class="chartline"[^>]*points="([^"]+)"/.exec(svg), dt = /<path class="dt" d="([^"]+)"/.exec(svg);
    if (!poly && !dt) return;
    const line = (poly ? poly[1].trim().split(/\s+/) : dt[1].replace(/[ML]/g, ' ').trim().split(/\s+/)).map((p) => p.split(',').map(Number));
    boxes(svg).forEach((b) => assert.ok(!crosses(b, line), '"' + b.txt + '" lies on the line'));
    if (poly) {
      charts++;
      [...svg.matchAll(/class="dot" data-i="\d+" data-v="([^"]+)" cx="([^"]+)" cy="([^"]+)"/g)].forEach((d) => {
        const b = boxes(svg).find((q) => q.txt === M.fmt(+d[1]) && Math.abs(q.x - d[2]) < 8 && Math.abs(q.y - d[3]) < 30);
        assert.ok(b && Math.abs(b.y - d[3]) >= 15.9, d[1] + ' stands at least 16 from its dot');
      });
    } else walks++;
  });
  assert.ok(charts >= 3 && walks === 2, charts + ' charts, ' + walks + ' walks');
  assert.equal(crosses({ l: 0, r: 60, t: 40, b: 60 }, [[0, 0], [100, 100]]), true, 'the check does see a crossing');
});

test('p-connect: (3; 135) sits on the ray S = 45t, and the "(? ; ?)" label is off both lines', () => {
  const svg = Q('p-connect').figure.svg, c = /<circle cx="(\d+)" cy="(\d+)"/.exec(svg), ray = /<line x1="66" y1="178" x2="(\d+)" y2="(\d+)" stroke="#0d9488"/.exec(svg);
  assert.equal((+c[1] - 66) / 3, 60, '60 px per hour'); assert.equal((178 - c[2]) / 135, 0.8, '0.8 px per km');
  assert.equal((178 - ray[2]) / (ray[1] - 66), 45 * 0.8 / 60, 'the slope of the ray');
  const l = /<text x="(\d+)" y="(\d+)"[^>]*>\(\? ; \?\)</.exec(svg);
  assert.ok(+l[1] > +c[1] + 7 && +l[2] - 19 * 0.76 > +c[2] + 7, 'below and to the right of the dot');
});

test('the value tables show the same numbers the model computes', () => {
  const tables = allSvgs.filter((s) => /class="cell"/.test(s));
  assert.ok(tables.length >= 5, 'expected several table figures, found ' + tables.length);
  const want = [
    ['1', '2', '3', '4'], ['45', '90', '135', '180'],
    ['2', '6', '10', '14', '18', '22'], ['16', '18', '22', '25', '20', '17'],
    ['−2', '−1', '0', '1', '2'], ['3', '0', '−1', '0', '3']
  ];
  const rows = [];
  tables.forEach((svg) => tableRows(svg).forEach((r) => rows.push(r.join('|'))));
  want.forEach((row) => {
    assert.ok(rows.indexOf(row.join('|')) >= 0, 'no figure draws the row ' + row.join(', '));
  });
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
  assert.equal(pv.answer, 15);
  assert.equal(3 * pv.answer, 45);
  pv.commonErrors.forEach((c) => assert.notEqual(c.value, pv.answer));
  const ct = byId['c-table'];
  const change = (o) => { const [a, b] = o.text.vi.match(/\d+/g).map(Number); return M.f('temp', b) - M.f('temp', a); };
  assert.deepEqual(plain(ct.options.map(change)), [-5, -3, 4, 2]);
  assert.equal(ct.options[0].correct, true);
  const drops = M.TEMP.xs.slice(1).map((x, i) => M.TEMP.ys[i + 1] - M.TEMP.ys[i]);
  assert.equal(Math.min.apply(null, drops), -5); assert.equal(drops.filter((d) => d === -5).length, 1, 'one steepest fall');
  assert.equal(ct.options[1].gate.options[0].text.vi, '3 °C');
  assert.equal(M.f('temp', 18), 20);
  assert.equal(ct.variants[0].options[0].text.vi, '18 °C');
  assert.equal(M.f('temp', 6), 18);
  const og = byId['p-ongraph'];
  og.variants[0].options.forEach((o) => { const [x, y] = pairOf(o.text.vi); assert.equal(x * y === 12, !!o.correct, 'the variant contradicts y = 12/x: ' + o.text.vi); });
  assert.match(og.variants[0].prompt.vi, /y = 12\/x/);
  assert.equal(3 * 3 - 4, 5, 'A(3; 5) is on y = x² − 4'); assert.equal((-3) * (-3) - 4, 5, 'and so is (−3; 5)');
  assert.deepEqual(plain(og.options.map((o) => !!o.correct)), [true, false, false]);
  assert.equal(-(3 * 3) - 4, -13, 'the lost-bracket trap'); assert.match(og.options[2].text.vi, /−13/); assert.match(og.options[1].text.vi, /−5/);
  const cv = byId['c-value'].variants;
  assert.equal(num(cv[0].options[0].text.vi), 45 * 6); assert.equal(num(cv[0].options[1].text.vi), 45 + 6); assert.equal(num(cv[0].options[2].text.vi), 45 / 6);
  assert.equal(num(cv[1].options[0].text.vi), 8 / -5); assert.equal(num(cv[1].options[2].text.vi), 8 * -5);
  assert.ok(M.GRAPHS.inv.xs.indexOf(-5) < 0, 'x = −5 is not a column of the lab table');
  assert.deepEqual(plain(pv.commonErrors.map((c) => c.value)), [45 * 3, 45 - 3, 45 + 3]);
  const ad = steps.apply.questions.find((q) => q.id === 'a-drive');
  assert.equal(ad.answer, 45 * 7);
  assert.equal(15 - 8, 7, '8 a.m. to 3 p.m.');
  assert.match(ad.prompt.en, /from 8 a\.m\. to 3 p\.m\./);
  assert.deepEqual(plain(ad.commonErrors.map((c) => c.value)), [45 + 7, 45, 45 * (8 - 3)]);
  assert.equal(ad.answer, 315);
});

test('c-coords, p-coords, p-quarter, p-func-table, p-whatif, p-read, a-chart, a-plant recomputed', () => {
  const name = { I: 'Góc phần tư thứ I', II: 'Góc phần tư thứ II', III: 'Góc phần tư thứ III', IV: 'Góc phần tư thứ IV', 'axis-y': 'Nằm trên trục Oy' };
  const cc = Q('c-coords');
  assert.equal(cc.options.find((o) => o.correct).text.vi, name[M.quadrant(-3 + 5, 2)]);
  assert.equal(cc.options[3].text.vi, name[M.quadrant(-3 + 3, 2)], 'three squares would stop on Oy');
  assert.deepEqual(plain(cc.options[1].gate.options.map((o) => pairOf(o.text.vi))), [[2, 2], [-3, 7], [-8, 2]]);
  assert.deepEqual(plain(Q('p-coords').options.map((o) => [pairOf(o.text.vi).join(), !!o.correct])), [['4,-2', true], ['-2,4', false], ['4,2', false]]);
  const pq = Q('p-quarter'), [px, py] = pairOf(pq.prompt.vi), [qx, qy] = pairOf(pq.prompt.vi.slice(pq.prompt.vi.indexOf('Q(')));
  assert.equal(py, qy, 'same height: parallel to Ox'); assert.notEqual(px, qx); assert.notEqual(py, 0, 'not through O');
  assert.match(pq.options.find((o) => o.correct).text.vi, /song với trục Ox/);
  const A = M.ISFUNC, xsOf = (y) => A.xs.filter((x, i) => A.ys[i] === y);
  assert.equal(xsOf(4).join(), '-3,-1'); assert.equal(xsOf(1).join(), '0,2');
  assert.match(Q('p-func-table').options[0].text.vi, /là một hàm số/); assert.equal(Q('p-func-table').options[0].correct, true);
  assert.match(Q('p-whatif').options[0].text.vi, /^Không, x không/); assert.equal(Q('p-whatif').options[0].correct, true);
  const v = M.SALES.values, pr = Q('p-read');
  assert.equal(v[4], 20000, 'what Mai calls the rise is the month 5 figure'); assert.equal(v[4] - v[3], 9000); assert.equal(v[3] + 20000, 31000);
  assert.ok(pr.options[0].correct && pr.explain.vi.includes('20 000 − 11 000 = 9 000'));
  assert.equal(M.TEMP.ys.filter((t) => t > 20).length, 2); assert.equal(M.TEMP.ys.filter((t) => t >= 20).length, 3, 'the trap counts 20 itself');
  const ap = Q('a-plant'), days = ap.prompt.en.match(/day \d/g).map((d) => +d.slice(4));
  assert.deepEqual(plain(days), [1, 3, 3, 5]); assert.equal(new Set([1, 3, 4, 5]).size, 4);
  assert.match(ap.options[2].text.en, /decreasing/);
});

test('the picture questions draw what they ask about and nothing that answers them', () => {
  const pts = (id) => [...Q(id).figure.svg.matchAll(/class="pt" data-x="([^"]+)" data-y="([^"]+)"/g)].map((m) => m[1] + ',' + m[2]);
  const labels = (id) => [...Q(id).figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]);
  assert.deepEqual(plain(pts('c-coords')), ['-3,2'], 'N only, not K');
  ['I', 'II', 'III', 'IV', 'K'].forEach((t) => assert.ok(!labels('c-coords').includes(t), t));
  assert.deepEqual(plain(pts('p-coords')), [], 'an empty plane');
  assert.deepEqual(plain(pts('p-ongraph')), ['3,5'], 'A only');
  ['-2,-3', '2,-3'].forEach((p) => assert.ok(pts('p-quarter').includes(p), p));
  const ax = steps.why.blocks.find((b) => b.type === 'chain' && b.title.en === 'The coordinate plane').items[1].svg;
  assert.ok(ax.indexOf('data-x="0" data-y="-2"') >= 0, 'A on Oy');
  assert.ok(ax.indexOf('data-x="-3" data-y="0"') >= 0, 'B on Ox');
  const on = steps.why.blocks.find((b) => b.type === 'chain' && b.title.en === 'The graph of a function').items[2].svg;
  assert.ok(on.indexOf('data-x="2" data-y="3"') >= 0);
  assert.ok(on.indexOf('data-x="2" data-y="2"') >= 0);
  assert.equal(M.onGraph('sq', 2, 2), false);
});

test('c-func has two tables of its own; p-func-table and p-whatif show table A alone', () => {
  const rows = tableRows(Q('c-func').figure.svg).map((r) => r.map(num));
  assert.deepEqual(plain(rows), [[-2, 0, 3, 5], [7, 1, 4, -1], [1, 4, 4, 9], [1, -2, 2, 3]]);
  assert.equal(new Set(rows[0]).size, 4, 'every x in C once'); assert.equal(rows[2].filter((x) => x === 4).length, 2, 'x = 4 twice in D');
  assert.equal(Q('c-func').options[0].text.vi, 'Chỉ bảng C'); assert.equal(Q('c-func').options[0].correct, true);
  assert.ok(!/class="vi"/.test(Q('c-func').figure.svg), 'no caption that concludes');
  ['p-func-table', 'p-whatif'].forEach((id) => {
    assert.deepEqual(plain(tableRows(Q(id).figure.svg).map((r) => r.map(num))), plain([M.ISFUNC.xs, M.ISFUNC.ys]), id);
    M.ISFUNC.xs.concat(M.ISFUNC.ys).forEach((v) => assert.ok(Q(id).figure.alt.vi.includes(M.fmt(v)), id + ' alt ' + v));
  });
});

test('the chart questions read the value the chart draws', () => {
  const hook = steps.hook;
  assert.equal(hook.options[hook.answer].text.vi, '11 000 chiếc');
  assert.equal(M.SALES.values[3], 11000);
  const read = steps.practice.questions.find((q) => q.id === 'p-read');
  assert.ok(read.figure.svg.indexOf('class="mark"') < 0, 'no dot is circled in the question');
  const circled = steps.why.blocks.find((b) => b.type === 'chain' && b.title.en === 'Reading a table, reading a chart').items[2].svg;
  assert.ok(circled.indexOf('class="mark" data-i="2"') >= 0, 'the circled dot of the chain is month 3');
  assert.equal(M.SALES.values[2], 21500);
  const ac = steps.apply.questions.find((q) => q.id === 'a-chart');
  assert.equal(ac.options.find((o) => o.correct).text.vi, 'Có hai lần đo được trên 20 °C');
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
  questions.forEach((q) => assert.ok(words(q.prompt.vi) <= 35, q.id + ' prompt: ' + words(q.prompt.vi)));
  const mcq = questions.filter((q) => q.type === 'mcq');
  ['vi', 'en'].forEach((lang) => ['max', 'min'].forEach((end) => {
    const alone = mcq.filter((q) => {
      const len = q.options.map((o) => o.text[lang].length), best = Math[end].apply(null, len);
      return len[q.options.findIndex((o) => o.correct)] === best && len.filter((l) => l === best).length === 1;
    });
    assert.ok(alone.length <= Math.ceil(mcq.length / 3), 'the right option is the only ' + end + ' in ' + lang + ': ' + alone.map((q) => q.id));
  }));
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

test('nguồn mở đợt 3: m8-fg-apply-walk-rest — flat from minute 15 to 25 at 1 200 m: rest 10 min; 8 px/min, 7 px per 100 m; no label points at the rest', () => {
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
  assert.doesNotMatch(q.figure.svg, /\?/);
  assert.doesNotMatch(q.prompt.vi + q.figure.alt.vi, /đoạn nằm ngang|dấu hỏi/);
  assert.doesNotMatch(q.figure.svg, />10</, 'the answer is not written');
  bigFonts(q.figure.svg);
});

/* ================= Rule 91 ================= */
/* Rule 91, measured on every figure and on the main widget states, in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18;
 * text width estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text stays 6 px off its sides; no two
 * labels on top of each other; no drawn line or box edge runs through a label; nested <g transform> measured; VI/EN lines >= 1.1 x size
 * apart; a "vi" text always has its "en" partner, and a label that is the same in both languages carries no class, or EN mode hides it. */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:km|II|III|IV|Oxy|Ox|Oy)\b/g;   // units and names that are the same in both languages
const SAME91 = 18;   // a formula or number without a language class: one line, 18 or more; Vietnamese words 21, English 18
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
    } else if (C === 'A') {   // circular arcs only
      let r = n(); const r2 = n(); n(); const large = n(), sweep = n(), a = ox + n(), b = oy + n(), h = Math.hypot(a - x, b - y) / 2;
      assert.ok(Math.abs(r - r2) < 0.01, 'only circular arcs are measured: ' + d); r = Math.max(r, h);
      const s = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1), cx = (x + a) / 2 - s * (b - y) / 2, cy = (y + b) / 2 + s * (a - x) / 2;
      const t0 = Math.atan2(y - cy, x - cx); let dt = Math.atan2(b - cy, a - cx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
      go((t) => [cx + r * Math.cos(t0 + dt * t), cy + r * Math.sin(t0 + dt * t)], Math.abs(dt) * r); x = a; y = b;
    } else assert.fail('path command ' + c + ' in ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
function inside91(p, poly) { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; }
function dark91(fill) { const m = /^#([0-9a-f]{6})$/i.exec(fill || ''); if (!m) return false; const v = parseInt(m[1], 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) < 150; }
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const rects = [], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d === undefined ? 0 : d);
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        subs = pathPoints91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
        if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0) rects.push({ x: m[4] + m[0] * x, y: m[5] + m[3] * y, w: m[0] * w, h: m[3] * h });
        if (m[0] * w >= W - 1) continue;
      } else if (tok[4] === 'line') subs = pathPoints91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = pathPoints91(attr(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = pathPoints91('M' + attr(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 73 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 36), g('cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      subs.forEach((s) => s.forEach((p) => assert.ok(p[0] >= -1 && p[0] <= W + 1 && p[1] >= -1 && p[1] <= H + 1, where + ': drawing leaves the canvas at ' + p.map(Math.round))));
      const fill = attr(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, fill, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[3], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a) });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    assert.ok((v && e) || all.every((t) => !t.vi && !t.en), where + ': "vi" label without its "en" partner "' + all[0].txt + '"');
    if (v) { assert.notEqual(v.txt, e.txt, where + ': same words, needs no class'); assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"', plain = t.txt.replace(NAMES91, '');
    assert.ok(t.fs >= (t.en ? 18 : t.vi ? 21 : SAME91) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(plain) || /\d,\d/.test(plain) || /[a-zà-ỹ]{2}/i.test(plain)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 12 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 12');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
    const mid = [(t.l + t.r) / 2, t.y - 0.35 * t.fs], under = shapes.filter((s) => s.solid && s.order < t.order && s.subs.some((p) => inside91(mid, p))).pop();
    if (t.en && under) assert.ok(!dark91(under.fill), name + ': English on a dark shape ' + under.fill);
    if (!t.rim) shapes.forEach((s) => s.subs.forEach((sub) => sub.forEach((p) => {
      if (p[0] <= t.l + 1 || p[0] >= t.r - 1 || p[1] <= t.y - 0.7 * t.fs || p[1] >= t.y) return;
      const hidden = shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q)));
      assert.ok(hidden, name + ': an outline runs through the label at ' + p.map(Math.round));
    })));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91(root) {   // every svg string below the lesson steps, whatever its key path (block figures, cards, games and open question too)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
const viTexts91 = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts91 = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
function rule91Negatives() {   // at least one failing picture per kind of defect
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#ffffff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(90 20) rotate(20) scale(-1 1)"><rect width="60" height="60"/></g>' + text(300, 56, '1234')), 'pos-turned-drawing');
  checkRule91Svg(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18°', 'text-anchor="middle" paint-order="stroke"')), 'pos-rim');
  checkRule91Svg(svg('<g class="bi-svg">' + text(200, 56, '95%') + '</g>'), 'pos-same-words');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '12345')), /- 12/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /turned group/);
  bad(svg('<g transform="scale(-1 1)">' + text(-200, 56, '1234') + '</g>'), /turned group/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="300" y="40" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="68" text-anchor="middle" font-size="18">Soil</text></g>'), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="390" cy="60" r="30"/>'), /leaves the canvas/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#15803d"/>' + pair(18, 65)), /English on a dark shape/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Nước</text><text class="en" x="100" y="65" text-anchor="middle" font-size="18">Water</text></g>'), /font-size 18/);
  bad(svg('<text x="200" y="56" text-anchor="middle" font-size="16">1234</text>'), /font-size 16/);
  bad(svg('<g transform="translate(0 -45)">' + text(200, 56, '1234') + '</g>'), /vertical overflow/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /without its "en" partner/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(pair(18, 65, '2,5 kg', '2,5 kg nước')), /Vietnamese or decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 kg', '2.5 kg of water')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
/** An svg element of the fake DOM as a string, so the widget is measured with the same rule. */
function svgOf(n) {
  if (n.tag === '#raw') return n.value;   // set through innerHTML
  if (n.tag === '#text') return n.value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.children.map(svgOf).join('') + '</' + n.tag + '>';
}
/** Everything read before question `id`, one language, svg labels included; `extra` = the widget texts, read at the explore step. */
function readBefore(steps, id, lang, extra) {
  const out = []; let stop = false;
  (function go(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push(...(lang === 'vi' ? viTexts91 : enTexts91)(v)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    if (key === 'explore') out.push(...extra);
    Object.keys(v).forEach((k) => go(v[k], k));
  })(steps, '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ');
}

test('Rule 91: every lesson figure', () => {
  const figs = allSvgs91(steps);
  assert.ok(figs.length >= 25, 'figures: ' + figs.length);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  assert.ok(enTexts91(Q('p-ongraph').figure.svg).includes('A(3; 5), y = x² − 4'), 'a caption that is the same in both languages stays in EN mode');
});

test('captions: the whole Vietnamese text, then the whole English text', () => {
  const lines = (foot) => [...M.tableSvg({ rows: [{ head: 'x', cells: [1, 2] }], foot }).matchAll(/<text( class="(vi|en)")?[^>]* y="([\d.]+)"[^>]*>([^<]*)</g)].filter((t) => t[2]).map((t) => ({ lang: t[2], y: +t[3], txt: t[4] }));
  const long = { vi: 'Đây là một chú thích dài hơn một dòng của hình', en: 'This is a caption that is longer than one line of the picture' };
  const got = lines(long);
  assert.equal(got.map((t) => t.lang).join(), 'vi,vi,en,en');
  assert.equal(got.slice(0, 2).map((t) => t.txt).join(' '), long.vi); assert.equal(got.slice(2).map((t) => t.txt).join(' '), long.en);
  got.slice(1).forEach((t, k) => assert.ok(t.y - got[k].y >= 23, 'line ' + k));
  checkRule91Svg(M.tableSvg({ rows: [{ head: 'x', cells: [1, 2] }], foot: long }), 'long caption');
  allSvgs91(steps).forEach(([where, svg]) => [...svg.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].forEach((g) => {
    assert.ok(!/<text[^>]*>\s*</.test(g[1]), where + ': an empty line');
    assert.ok(!/class="en"[\s\S]*class="vi"/.test(g[1]), where + ': Vietnamese after English');
  }));
});

/* ================= thí nghiệm chạy thật trong DOM giả ================= */
function fakeDocument() {
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this.hidden = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); if (ref) { this.children.splice(this.children.indexOf(ref), 0, this.children.pop()); } return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = v ? [{ tag: '#raw', value: String(v), children: [], textContent: '' }] : []; }
    getScreenCTM() { return { inverse: () => ({}) }; }
    createSVGPoint() { return { x: 0, y: 0, matrixTransform() { return { x: this.x, y: this.y }; } }; }
    querySelector() { return null; }
  }
  return {
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    getElementById: () => null, head: new Node('head'), body: new Node('body'),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment')
  };
}
function walkDom(node, fn) { fn(node); (node.children || []).forEach((c) => walkDom(c, fn)); }
function find(node, pred, out) {
  out = out || [];
  walkDom(node, (n) => { if (n.tag[0] !== '#' && pred(n)) out.push(n); });
  return out;
}


function mount(lang) {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [], host = env.ctx.document.createElement('div');
  env.ctx.KL.widgets[ID + '/point-lab'](host, { lessonId: ID, props: {}, done: (id) => done.push(id), grade: 8, lang: () => lang || 'vi' });
  const role = (r) => find(host, (n) => n.attrs['data-role'] === r)[0], fr = M.planeFrame();
  const press = (n) => { const l = n.listeners.click; assert.ok(l, 'no click listener'); l.forEach((fn) => fn({})); };
  const svg = find(host, (n) => n.tag === 'svg')[0];
  const texts = (n) => { const out = []; walkDom(n, (x) => { if (x.tag === '#text') out.push(x.value); }); return out; };
  return { done, host, svg, role, texts, msg: () => role('msg').textContent,
    go: (x, y) => svg.listeners.pointerdown.forEach((fn) => fn({ clientX: fr.X(x), clientY: fr.Y(y), preventDefault() {} })),
    pick: (r, v) => press(find(role(r), (n) => n.tag === 'button' && n.attrs['data-value'] === String(v))[0]),
    next: () => press(role('next')) };
}
const countOf = (w, id) => w.done.filter((d) => d === id).length;

test('widget: nothing is done on opening, and M opens on no graph point and in no graph column', () => {
  const w = mount();
  assert.deepEqual(plain(w.done), []);
  assert.match(w.msg(), /M\(4; 1\) không thuộc đồ thị/);
  assert.ok(M.GRAPHS.sq.xs.indexOf(4) < 0);
  assert.match(w.role('readout').textContent, /góc phần tư thứ I/);
  assert.equal(w.role('next').hidden === true || w.role('next').parent.hidden === true, true, '"Another one" is only for Table mode');
  w.pick('mode', 'table'); w.pick('graph', 'inv'); w.pick('mode', 'plane');
  assert.deepEqual(plain(w.done), [], 'changing mode or function is not a task');
});

test('widget task place: three different places, reported once', () => {
  const w = mount();
  w.go(5, 3); w.go(6, 3); w.go(5, 3); assert.equal(countOf(w, 'place'), 0, 'two places visited twice');
  w.go(7, -2); assert.equal(countOf(w, 'place'), 1); w.go(8, -2); assert.equal(countOf(w, 'place'), 1);
  assert.deepEqual(plain(w.done), ['place'], 'no graph column was touched');
});

test('widget task on: two points of the chosen graph, reported once, for both functions', () => {
  [['sq', [[2, 3], [0, -1]]], ['inv', [[-4, -2], [8, 1]]]].forEach(([gid, pts]) => {
    const w = mount();
    if (gid !== 'sq') w.pick('graph', gid);
    w.go(...pts[0]); w.go(5, 5); assert.equal(countOf(w, 'on'), 0);
    w.go(...pts[0]); assert.equal(countOf(w, 'on'), 0, 'the same point twice is one point');
    w.go(...pts[1]); assert.equal(countOf(w, 'on'), 1); w.go(...pts[0]); assert.equal(countOf(w, 'on'), 1);
    assert.match(w.msg(), /thuộc đồ thị/);
  });
  const mixed = mount(); mixed.go(2, 3); mixed.pick('graph', 'inv'); mixed.go(4, 2);
  assert.equal(countOf(mixed, 'on'), 0, 'one point on each of two graphs is not two points of the chosen one');
});

test('widget task same-x: only a column that has a drawn graph point', () => {
  const w = mount();
  w.go(3, 2); w.go(-6, 4); w.go(2, 3); assert.equal(countOf(w, 'same-x'), 0, 'x = 3 has no point in the picture; (2; 3) is on the graph');
  w.go(2, 1); assert.equal(countOf(w, 'same-x'), 1); w.go(1, 4); assert.equal(countOf(w, 'same-x'), 1);
});

test('widget task predict: right twice, not when wrong; the column text matches the shaded column', () => {
  M.GRAPH_IDS.forEach((gid) => {
    const w = mount(); w.pick('mode', 'table'); if (gid !== 'sq') w.pick('graph', gid);
    const p = M.predict(gid);
    w.pick('options', p.options[1]); w.next(); w.pick('options', p.options[2]); w.next();
    assert.deepEqual(plain(w.done), [], gid + ': wrong picks do not count');
    w.pick('options', p.y); assert.equal(countOf(w, 'predict'), 0); w.next(); w.pick('options', p.y);
    assert.deepEqual(plain(w.done), ['predict'], gid); w.next(); w.pick('options', p.y); assert.equal(countOf(w, 'predict'), 1);
  });
  const t = mount(); t.pick('mode', 'table'); t.pick('graph', 'temp');
  assert.match(t.msg(), /Đọc theo cột: cột tô màu có x = 10/); assert.match(t.msg(), /Read down the column: the shaded column has x = 10/);
  assert.doesNotMatch(t.msg(), /This is bảng/, 'the English line uses the English name');
  assert.deepEqual(plain(find(t.host, (n) => /m8f-ask/.test(n.className)).map((n) => n.textContent)), ['10', '22']);
});

const widgetTexts = [];
test('Rule 91: the lab at every graph point, at the corners and at the start; it names quadrants', () => {
  const see = (w, where) => { const t = svgOf(w.svg); assert.ok(!/NaN|undefined/.test(t), where); checkRule91Svg(t, where); widgetTexts.push(...w.texts(w.host)); };
  const seen = new Set();
  M.PLANE_GIDS.forEach((gid) => {
    const w = mount(); if (gid !== 'sq') w.pick('graph', gid);
    see(w, gid + ' start');
    for (let x = -9; x <= 9; x++) for (let y = -5; y <= 5; y++) {
      w.go(x, y); widgetTexts.push(w.msg());
      const want = M.QUADRANT_LABEL[M.quadrant(x, y)]; assert.ok(w.role('readout').textContent.includes(want.vi + want.en) || w.role('readout').textContent.includes(want.vi), x + ';' + y);
      seen.add(want.vi);
      if (M.onGraph(gid, x, y) || (Math.abs(x) === 9 && Math.abs(y) === 5)) see(w, gid + ' ' + x + ';' + y);
    }
  });
  ['I', 'II', 'III', 'IV'].forEach((q) => assert.ok(seen.has('góc phần tư thứ ' + q) && M.QUADRANT_LABEL[q].en === 'quadrant ' + q, q));
  M.GRAPH_IDS.forEach((gid) => M.predict(gid).options.forEach((v) => { const w = mount(); w.pick('mode', 'table'); if (gid !== 'sq') w.pick('graph', gid); widgetTexts.push(...w.texts(w.host)); w.pick('options', v); widgetTexts.push(...w.texts(w.host)); }));
});

test('nothing before a question solves it: widget, chains, figures, earlier explanations', () => {
  assert.ok(widgetTexts.length > 1000, 'the widget states are read too');
  const own = {
    'c-func': [/x = 4 (?:ứng|đi)/, /[Bb]ảng [CD]/], 'c-value': [/(?<!−)\b9 − 1/, /\(−3\)²/, /(?:giá trị|tung độ|y =|cho|=) 8(?![\/\d,])/], 'c-table': [/giảm 5/, /25 − 20/, /giảm nhiều nhất/], 'c-coords': [/sang phải/, /điểm K/],
    'p-func-table': [/cùng (?:ra|cho) y = 4/, /[Bb]ảng A (?:là|có mỗi)/], 'p-value': [/3x/, /x = 15\b/], 'p-read': [/9 000/, /mức tăng/], 'p-coords': [/[Oo]y 4 ô/, /Ox 2 ô/],
    'p-ongraph': [/x² − 4/], 'p-connect': [/điểm \(3; 135\)/i], 'p-whatif': [/x không (?:phải |còn )?là hàm số của y/], 'p-quarter': [/song song/, /\bPQ\b/],
    'a-chart': [/trên 20 °C/], 'a-drive': [/\b315\b/, /45 · 7/], 'a-plant': [/ngày 4\b/], 'm8-fg-apply-walk-rest': [/10 phút/, /25 − 15/]
  };
  questions.forEach((q) => {
    assert.ok(own[q.id], q.id + ' needs its line here');
    const before = readBefore(steps, q.id, 'vi', widgetTexts);
    own[q.id].forEach((re) => assert.doesNotMatch(before, re, q.id + ' is given away: ' + (before.match(re) || {})[0]));
  });
  // the pupil may drag M over any lattice point, so pairs are looked for in the lesson text only
  const bare = { 'c-coords': [/\(−3; 2\)/, /\(2; 2\)/], 'p-coords': [/\(4; −2\)/, /\(−2; 4\)/], 'p-ongraph': [/\(3; 5\)/, /\(−3; 5\)/], 'p-quarter': [/\(2; −3\)/] };
  Object.keys(bare).forEach((id) => bare[id].forEach((re) => assert.doesNotMatch(readBefore(steps, id, 'vi', []), re, id + ' pair already used')));
  assert.ok(readBefore(steps, 'c-func', 'vi', widgetTexts).includes('y = 35'), 'the test does read the widget');
  assert.match(readBefore(steps, 'c-table', 'vi', widgetTexts), /14 giờ thì 25 °C/);
});

test('both languages carry the same numbers in every option, and no figure text is Vietnamese only', () => {
  const nums = (t) => (t.replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d):00/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).map(Number).sort((a, b) => a - b).join();
  questions.forEach((q) => (q.options || []).forEach((o) => assert.equal(nums(o.text.vi), nums(o.text.en), q.id + ': ' + o.text.vi)));
});

test('Rule 91 negative self-tests', rule91Negatives);
