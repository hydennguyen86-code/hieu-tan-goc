'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT, assertVideo } = require('./helpers');
const ID = 'm8-climate-charts', W = ID + '/two-axes';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[W].model;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);

/* The source table, copied by hand: WMO World Weather Information Service, cityId 308 and 309, averages 1991–2020.
 * month, HN max, HN rain, HN days, HCMC max, HCMC rain, HCMC days */
const T = [
  [1, 20.0, 28, 11, 32.0, 12, 2], [2, 21.3, 19, 12, 32.7, 8, 1], [3, 23.5, 55, 18, 33.6, 18, 1], [4, 27.7, 79, 16, 34.5, 57, 4],
  [5, 31.7, 188, 17, 34.9, 202, 13], [6, 33.8, 231, 16, 33.5, 224, 16], [7, 33.3, 300, 18, 33.0, 231, 19], [8, 32.5, 335, 18, 32.9, 219, 17],
  [9, 31.6, 195, 14, 32.6, 273, 18], [10, 29.6, 126, 10, 32.3, 240, 16], [11, 26.3, 48, 7, 32.4, 128, 9], [12, 22.1, 24, 7, 31.6, 41, 5]];
const COL = { hn: { temp: 1, rain: 2, days: 3 }, hcm: { temp: 4, rain: 5, days: 6 } };
const at = (c, mo, k) => T[mo - 1][COL[c][k]];
const col = (c, k) => T.map((r) => r[COL[c][k]]);
const sum = (a) => a.reduce((x, y) => x + y, 0);

test('schema, version, videos are searches or checked links', () => {
  const env = load({ lessons: [ID] });
  assert.equal(JSON.stringify(env.KL.validate.lesson(env.KL.lessons[ID])), '[]');
  assert.equal(lesson.version, 1); assert.ok(lesson.summary.vi.length <= 140);
  lesson.videos.forEach(assertVideo);
  assert.deepEqual(['vi', 'en'].map((l) => lesson.videos.filter((v) => v.lang === l).length), [4, 2]);
});

test('model: the data is the source table; read, total, range', () => {
  for (const c of ['hn', 'hcm']) {
    assert.deepEqual(plain(m.DATA[c].max), col(c, 'temp')); assert.deepEqual(plain(m.DATA[c].rain), col(c, 'rain')); assert.deepEqual(plain(m.DATA[c].days), col(c, 'days'));
    for (let i = 1; i <= 12; i++) for (const k of ['temp', 'rain', 'days']) assert.equal(m.read(c, i, k), at(c, i, k));
    assert.equal(m.total(c), sum(col(c, 'rain')));
  }
  assert.equal(m.total('hn'), 1628); assert.equal(m.total('hcm'), 1653); assert.equal(m.range('hn'), 13.8); assert.equal(m.range('hcm'), 3.3);
  assert.equal(m.read('hn', 13, 'rain'), null); assert.equal(m.read('hue', 1, 'rain'), null);
});

/* ===== every number printed about the cities is in the table ===== */
const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const digits = (s) => s.replace(new RegExp('\\b(' + EN_MONTHS.join('|') + ')s?\\b', 'g'), (x) => String(EN_MONTHS.indexOf(x.replace(/s$/, '')) + 1));
const tidy = (s) => s.replace(/(\d)[ ,](?=\d{3}(?!\d))/g, '$1');
function texts(o, at0, out) {
  out = out || [];
  if (!o || typeof o !== 'object') return out;
  if (typeof o.vi === 'string' && typeof o.en === 'string') { out.push([at0, o]); return out; }
  Object.keys(o).forEach((k) => texts(o[k], at0 + '.' + ((o[k] && o[k].id) || k), out));
  return out;
}
test('every value with °C or mm comes from the table, from a sum, or is a named exception', () => {
  const temp = new Set([...col('hn', 'temp'), ...col('hcm', 'temp')]), rain = new Set([...col('hn', 'rain'), ...col('hcm', 'rain')]);
  const okTemp = new Set([12, 13.8, 3.3, 9, 20, 30, 33]);                   // differences; about 9.5 (wrong option); levels on the axis; the limit of the camp
  const okRain = new Set([1628, 1653, 25, 102, 38, 866, 814, 2.5, 30, 100, 300, 350, 400, 480, 120, 50, 800, 240, 0]);   // sums, 28 : 11, levels, wrong options, the limit
  let n = 0;
  texts(lesson, 'lesson').forEach(([where, b]) => ['vi', 'en'].forEach((l) => {
    const s = l === 'vi' ? tidy(b.vi).replace(/(\d),(\d)/g, '$1.$2') : tidy(b.en);
    for (const x of s.matchAll(/(\d+(?:\.\d+)?) °C/g)) { n++; assert.ok(temp.has(+x[1]) || okTemp.has(+x[1]), where + ': ' + x[0]); }
    for (const x of s.matchAll(/(\d+(?:\.\d+)?) mm/g)) { n++; assert.ok(rain.has(+x[1]) || okRain.has(+x[1]), where + ': ' + x[0]); }
    for (const x of s.matchAll(/(\d+) (?:ngày mưa|rainy days)/g)) { n++; assert.ok(col('hn', 'days').includes(+x[1]) || col('hcm', 'days').includes(+x[1]), where + ': ' + x[0]); }
  }));
  assert.ok(n > 80, 'values found: ' + n);
});
test('values named with their city and month are the right cells', () => {
  const h = tidy(S.hook.reveal.vi);
  assert.ok(h.includes([1, 2, 3].map((i) => at('hn', i, 'rain')).join(' + ') + ' = ' + sum(col('hn', 'rain').slice(0, 3)))); assert.ok(h.includes([1, 2, 3].map((i) => at('hcm', i, 'rain')).join(' + ') + ' = ' + sum(col('hcm', 'rain').slice(0, 3))));
  const myth = S.why.blocks.filter((b) => b.kind === 'myth')[1].text;
  for (const l of ['vi', 'en']) assert.deepEqual(H.numbersIn(digits(myth[l])), [9, at('hn', 9, 'rain'), at('hcm', 9, 'rain')]);
  const a3 = Q['m8cc-a3'].model.vi;
  assert.deepEqual(H.numbersIn(a3), [10, at('hn', 10, 'days'), 3, at('hn', 3, 'days'), 10, 29.6, 23.5, 126, 55, 30]);
  assert.deepEqual([at('hn', 10, 'temp'), at('hn', 3, 'temp'), at('hn', 10, 'rain'), at('hn', 3, 'rain')], [29.6, 23.5, 126, 55]);
  assert.match(S.review.cards[4].back.vi, /Tháng 1 ở Hà Nội có 11 ngày mưa mà chỉ 28 mm, tháng 10 có 10 ngày mà tới 126 mm/);
});

/* ===== answers worked out again from T ===== */
const PLACE = { 'm8cc-c1': 1, 'm8cc-c2': 0, 'm8cc-p2': 2, 'm8cc-p3': 3, 'm8cc-p4': 1, 'm8cc-p6': 2, 'm8cc-a1': 3, 'm8cc-a2': 0 };
test('hook and answers follow from the table', () => {
  const q1 = (c) => sum(col(c, 'rain').slice(0, 3)); assert.equal(S.hook.answer, 2); assert.ok(q1('hn') > 2 * q1('hcm'));
  /* c1 */ near(at('hn', 8, 'rain') / 10, at('hn', 8, 'temp'), 1.1, 'the bar top and the point nearly touch'); assert.ok(at('hn', 8, 'rain') > 300 && at('hn', 8, 'temp') > 30);
  assert.ok(at('hn', 6, 'temp') > at('hn', 8, 'temp'), 'August is not the hottest');
  /* c2 */ const gap = T.map((r) => Math.abs(r[1] - r[4])); assert.equal(gap.indexOf(Math.max(...gap)), 0); near(gap[0], 12, 1e-9); near(gap[11], 9.5, 1e-9);
  assert.equal(col('hcm', 'temp').indexOf(Math.max(...col('hcm', 'temp'))), 4); assert.ok(gap[6] < 0.5);
  /* p1 */ const t = col('hn', 'temp'), p1 = Q['m8cc-p1']; near(Math.max(...t) - Math.min(...t), p1.answer, 1e-9);
  [t[0] - t[11], t[5] - t[11], t[6] - t[0]].forEach((v, i) => near(Math.abs(v), p1.commonErrors[i].value, 1e-9));
  /* p2 */ assert.ok(at('hn', 1, 'days') > at('hn', 10, 'days') && at('hn', 1, 'rain') < at('hn', 10, 'rain')); near(28 / 11, 2.5, 0.06);
  /* p3 */ assert.equal(at('hcm', 10, 'rain'), 240); assert.equal((240 / 800) / (240 / 400), 0.5);
  /* p4 */ const top = Math.max(...col('hn', 'rain'), ...col('hcm', 'rain')); assert.equal(top, 335);
  const ends = Q['m8cc-p4'].options.slice(0, 2).map((o) => H.numbersIn(o.text.vi)[1]); assert.deepEqual(ends.map((e) => e > top), [false, true]);
  /* p6 */ const s3 = (c) => sum(col(c, 'rain').slice(5, 8)) / sum(col(c, 'rain')); near(s3('hn'), 0.53, 0.005); assert.ok(s3('hcm') < 0.5); assert.equal(231 + 300 + 335, 866);
  /* a1 */ assert.equal(at('hcm', 5, 'days'), 13); assert.ok(13 < 31 / 2);
  /* a2 */ const fits = [2, 3, 4, 11].map((i) => at('hcm', i, 'rain') < 50 && at('hcm', i, 'temp') < 33); assert.deepEqual(fits, [true, false, false, false]);
  assert.deepEqual(Q['m8cc-a2'].options.map((o) => H.numbersIn(o.text.vi)[0]), [2, 3, 4, 11]); assert.deepEqual(Q['m8cc-a2'].options.map((o) => H.numbersIn(digits(o.text.en))[0]), [2, 3, 4, 11]);
  assert.ok(at('hcm', 3, 'rain') < 50 && at('hcm', 4, 'rain') > 50 && at('hcm', 4, 'temp') > 33 && at('hcm', 11, 'temp') < 33, 'feedback of a2');
});
test('p5: each sentence goes to the group the chart supports', () => {
  const truth = [at('hn', 4, 'rain') < at('hn', 10, 'rain'), null, at('hn', 9, 'rain') > at('hn', 8, 'rain'), at('hn', 5, 'temp') > at('hn', 3, 'temp'), null, at('hn', 12, 'temp') > 30];
  assert.deepEqual(Q['m8cc-p5'].items.map((x) => x.bucket), truth.map((v) => (v === null ? 'unknown' : v ? 'yes' : 'no')));
  assert.match(Q['m8cc-p5'].items[1].text.vi, /ngày mưa/); assert.match(Q['m8cc-p5'].items[4].text.vi, /độ ẩm/);
  assert.doesNotMatch(H.svgWords(Q['m8cc-p5'].figure.svg, 'vi'), /ngày|ẩm/);
});

/* ===== pictures measured against T ===== */
const PLOT = 200, FLOOR = 262;
const barsOf = (svg, c) => Array.from(svg.matchAll(new RegExp('<rect class="rain" data-city="' + c + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"', 'g')), (x) => x.slice(1).map(Number));
const pointsOf = (svg, c) => { const x = svg.match(new RegExp('<polyline class="temp" data-city="' + c + '" points="([^"]+)"')); return x && x[1].split(' ').map((p) => p.split(',').map(Number)); };
function checkBars(svg, c, max) {
  const b = barsOf(svg, c); assert.equal(b.length, 12);
  b.forEach((r, i) => { near(r[3] / PLOT * max, at(c, i + 1, 'rain'), 0.02, c + ' bar ' + (i + 1)); near(r[1] + r[3], FLOOR, 0.02); });
}
function checkLine(svg, c) { const p = pointsOf(svg, c); assert.equal(p.length, 12); p.forEach((q, i) => near((FLOOR - q[1]) / PLOT * 40, at(c, i + 1, 'temp'), 0.002, c + ' point ' + (i + 1))); }
/** Axis labels sit at the height of their value. */
function checkAxis(svg, side, max, step) {
  const lab = Array.from(svg.matchAll(new RegExp('<text x="[\\d.]+" text-anchor="' + (side === 'left' ? 'end' : 'start') + '"[^>]*y="([\\d.]+)" font-size="21">(\\d+)</text>', 'g')), (x) => [+x[1] - 7, +x[2]]);
  assert.deepEqual(lab.map((l) => l[1]), Array.from({ length: max / step + 1 }, (_, i) => i * step)); lab.forEach((l) => near((FLOOR - l[0]) / PLOT * max, l[1], max / PLOT * 0.06));
}
test('charts: heights, axes and scales match the numbers', () => {
  const c1 = S.why.blocks[1].items, c2 = S.why.blocks[4].items;
  checkBars(c1[0].svg, 'hn', 400); assert.equal(pointsOf(c1[0].svg, 'hn'), null); checkLine(c1[1].svg, 'hn'); assert.equal(barsOf(c1[1].svg, 'hn').length, 0);
  [c1[2].svg, Q['m8cc-c1'].figure.svg, Q['m8cc-p5'].figure.svg].forEach((s) => { checkBars(s, 'hn', 400); checkLine(s, 'hn'); checkAxis(s, 'left', 400, 100); checkAxis(s, 'right', 40, 10); });
  checkBars(Q['m8cc-p3'].figure.svg, 'hcm', 400); checkLine(Q['m8cc-p3'].figure.svg, 'hcm');
  [c2[1].svg, c2[2].svg].forEach((s) => { checkBars(s, 'hn', 400); checkBars(s, 'hcm', 400); checkAxis(s, 'left', 400, 100); checkAxis(s, 'right', 400, 100); });
  const p4 = Q['m8cc-p4'].figure.svg; checkBars(p4, 'hn', 400); checkBars(p4, 'hcm', 300); checkAxis(p4, 'left', 400, 100); checkAxis(p4, 'right', 300, 100);
  const two = Q['m8cc-c2'].figure.svg; checkLine(two, 'hn'); checkLine(two, 'hcm');
  assert.match(two, /data-city="hcm"[^>]*stroke-dasharray/); assert.doesNotMatch(two, /data-city="hn"[^>]*stroke-dasharray/);
  const all = S.summary.figure.svg; ['hn', 'hcm'].forEach((c) => { checkBars(all, c, 400); checkLine(all, c); });
  /* the dark bars of the last link are the tallest */
  ['hn', 'hcm'].forEach((c, i) => assert.equal(col(c, 'rain').indexOf(Math.max(...col(c, 'rain'))) + 1, [8, 9][i])); assert.equal((c2[2].svg.match(/class="rain"[^>]*fill="#1d4ed8"/g) || []).length, 2);
  assert.throws(() => checkBars(p4, 'hcm', 400), 'negative: wrong scale');
});
test('totals, pies, thirty years, tables', () => {
  [S.hook.figure.svg, S.why.blocks[4].items[0].svg].forEach((s) => { const w = Array.from(s.matchAll(/class="total"[^>]* width="([\d.]+)"/g), (x) => +x[1]); near(w[0] / w[1], 1628 / 1653, 0.0005); });
  const slices = Array.from(Q['m8cc-p6'].figure.svg.matchAll(/class="slice" d="M(\d+),(\d+) L\d+,\d+ A54,54 0 ([01]) 1 ([\d.]+),([\d.]+) Z"/g), (x) => { let a = Math.atan2(+x[4] - x[1], x[2] - x[5]) / (2 * Math.PI); if (a < 0) a += 1; assert.equal(+x[3], a > 0.5 ? 1 : 0); return a; });
  [0.25, 674 / 1653, 866 / 1628].forEach((v, i) => near(slices[i], v, 0.0005)); assert.equal(224 + 231 + 219, 674);
  assert.equal((S.summary.keyPoints[3].svg.match(/class="year"/g) || []).length, 30); assert.equal(2020 - 1991 + 1, 30);
  const f = (v) => v.toFixed(1), words = (id, l) => H.svgWords(Q[id].figure.svg.replace(/ en-swap/g, ''), l).split(' · ');
  const comma = (a) => a.map((v) => f(v).replace('.', ','));
  assert.deepEqual(words('m8cc-p1', 'vi').filter((x) => /,\d$/.test(x)), comma(col('hn', 'temp'))); assert.deepEqual(words('m8cc-p1', 'en').filter((x) => /\.\d$/.test(x)), col('hn', 'temp').map(f));
  assert.equal(words('m8cc-p2', 'vi').join(' '), 'Hà Nội tháng 1 10 ngày mưa 11 10 mưa (mm) 28 126');
  assert.equal(words('m8cc-a1', 'vi').join(' '), 'TP.HCM tháng 4 5 6 ngày mưa 4 13 16');
  assert.equal(words('m8cc-a2', 'vi').join(' '), 'TP.HCM tháng 2 3 4 11 mưa (mm) 8 18 57 128 °C 32,7 33,6 34,5 32,4');
  assert.equal(words('m8cc-a3', 'en').join(' '), 'Hanoi month 3 10 °C 23.5 29.6 rain (mm) 55 126 rainy days 18 10');
});
test('source and period are named in the first figure', () => {
  assert.match(H.svgWords(S.hook.figure.svg, 'vi'), /WMO, trung bình 1991–2020/); assert.match(S.hook.figure.caption.vi, /Tổ chức Khí tượng Thế giới.*1991–2020/);
});

/* ===== widget ===== */
const btn = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { assert.ok(btn(w, role, v), role + ' ' + v); btn(w, role, v).dispatch('click'); };
const type = (w, s) => { w.role('number').value = String(s); w.role('check').dispatch('click'); };
function answer(w, c, mo, kind, axis, s) { press(w, 'city', c); press(w, 'month', mo); press(w, 'kind', kind); if (axis) press(w, 'axis', axis); type(w, s); }
const SM = [5, 6, 7, 9], WET = { 5: 'hcm', 6: 'hn', 7: 'hn', 9: 'hcm' };

test('model: parse and judge, tolerance of half a grid step', () => {
  assert.equal(m.parse('31,7'), 31.7); assert.equal(m.parse(' 31.7 '), 31.7); ['', 'abc', '-5', '3,1,2'].forEach((s) => assert.equal(m.parse(s), null));
  for (const c of ['hn', 'hcm']) for (let i = 1; i <= 12; i++) {
    const r = at(c, i, 'rain'), t = at(c, i, 'temp');
    assert.equal(m.judge(c, i, 'rain', 'left', r + 25), 'ok'); assert.notEqual(m.judge(c, i, 'rain', 'left', r + 26), 'ok'); assert.equal(m.judge(c, i, 'temp', 'right', t - 2.4), 'ok'); assert.notEqual(m.judge(c, i, 'temp', 'right', t + 2.6), 'ok');
    assert.equal(m.judge(c, i, 'rain', 'right', r), 'axis'); assert.equal(m.judge(c, i, 'temp', 'right', t * 10), 'swap');
  }
  assert.equal(m.judge('hn', 5, 'rain', 'left', 18.8), 'swap'); assert.equal(m.judge('hn', 5, 'rain', null, 188), 'empty'); assert.equal(m.judge('hn', 5, 'rain', 'left', 100), 'low'); assert.equal(m.judge('hn', 5, 'rain', 'left', 300), 'high');
  plain(m.MONTHS).forEach((i) => ['hn', 'hcm'].forEach((c) => assert.notEqual(m.judge(c, i, 'rain', 'left', 0), 'ok', 'zero is never close enough')));
  SM.forEach((i) => assert.equal(m.wetter(i), at('hn', i, 'rain') > at('hcm', i, 'rain') ? 'hn' : 'hcm')); assert.deepEqual(plain(m.SCALE_MONTHS), SM);
});
test('widget: nothing is done at the start or by opening everything; no value is printed', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.says('vi'), /\d+ mm|\d °C/); assert.doesNotMatch(w.svg(), /class="guide"/);
  for (const g of ['read', 'scale']) { press(w, 'game', g); }
  press(w, 'game', 'read'); for (const c of ['hn', 'hcm']) for (const mo of [5, 7, 9, 11]) for (const k of ['rain', 'temp']) for (const a of ['left', 'right']) { press(w, 'city', c); press(w, 'month', mo); press(w, 'kind', k); press(w, 'axis', a); type(w, ''); }
  press(w, 'game', 'scale'); SM.forEach((mo) => { press(w, 'smonth', mo); press(w, 'scale', 'common'); assert.match(w.says('vi'), /đoán trước đã/); checkBars(w.svg(), 'hcm', 300); });
  assert.deepEqual(w.calls, []);
});
test('widget: reading two different bars / points ticks the task; wrong axis, wrong number, repeats do not', () => {
  for (const [kind, axis, other, task] of [['rain', 'left', 'right', 'read-rain'], ['temp', 'right', 'left', 'read-temp']]) {
    const w = H.mount();
    answer(w, 'hn', 5, kind, other, at('hn', 5, kind)); assert.match(w.says('vi'), /đơn vị/); assert.doesNotMatch(w.svg(), /guide/);
    press(w, 'axis', axis); type(w, kind === 'rain' ? 19 : 317); assert.match(w.says('vi'), /trục bên kia/);
    type(w, kind === 'rain' ? 120 : 20); assert.match(w.says('vi'), /cao hơn/); type(w, kind === 'rain' ? 350 : 39); assert.match(w.says('vi'), /thấp hơn/); assert.deepEqual(w.calls, []);
    type(w, kind === 'rain' ? 190 : 32); assert.match(w.svg(), /class="guide"/); assert.deepEqual(w.calls, []);
    type(w, kind === 'rain' ? 190 : 32); assert.deepEqual(w.calls, [], 'the same one twice counts once');
    press(w, 'month', 9); assert.doesNotMatch(w.svg(), /guide/, 'the guide goes away'); answer(w, 'hcm', 9, kind, axis, String(at('hcm', 9, kind)).replace('.', ',')); assert.deepEqual(w.calls, [task]);
  }
  const w = H.mount(); press(w, 'show', 'bars'); answer(w, 'hn', 5, 'rain', 'left', 188); assert.match(w.says('vi'), /đang tắt/); assert.equal(barsOf(w.svg(), 'hn').length, 0); assert.deepEqual(w.calls, []);
});
test('widget: three right first guesses tick same-scale; looks, one fixed city or alternating do not', () => {
  const run = (g) => { const w = H.mount(); press(w, 'game', 'scale'); SM.forEach((mo, i) => { press(w, 'smonth', mo); press(w, 'guess', g(mo, i)); }); return w; };
  assert.deepEqual(plain(run((mo) => WET[mo]).calls), ['same-scale', 'same-scale']);
  for (const g of [() => 'hn', () => 'hcm', (_, i) => ['hn', 'hcm'][i % 2], (_, i) => ['hcm', 'hn'][i % 2]]) assert.deepEqual(run(g).calls, []);
  SM.forEach((mo) => assert.ok(at('hcm', mo, 'rain') / 300 > at('hn', mo, 'rain') / 400, 'on its own scale HCMC always looks taller'));
  const w = H.mount(); press(w, 'game', 'scale'); press(w, 'smonth', 6); checkBars(w.svg(), 'hcm', 300); press(w, 'guess', 'hcm'); assert.match(w.says('vi'), /Chưa đúng/); checkBars(w.svg(), 'hcm', 400);
  press(w, 'guess', 'hn'); assert.match(w.says('vi'), /đoán rồi/); press(w, 'scale', 'own'); checkBars(w.svg(), 'hcm', 300); press(w, 'scale', 'common'); checkBars(w.svg(), 'hcm', 400);
  press(w, 'smonth', 5); press(w, 'guess', 'hcm'); press(w, 'smonth', 7); press(w, 'guess', 'hn'); assert.deepEqual(w.calls, []); press(w, 'smonth', 9); press(w, 'guess', 'hcm'); assert.deepEqual(w.calls, ['same-scale']);
  /* too few right: everything opens again */
  const x = run(() => 'hn'); assert.match(x.says('vi'), /đoán lại từ đầu/); SM.forEach((mo) => { press(x, 'smonth', mo); press(x, 'guess', WET[mo]); }); assert.ok(x.calls.includes('same-scale'));
});
test('widget: task ids are the ones the lesson lists; button names match the task texts', () => {
  assert.deepEqual(S.explore.tasks.map((t) => t.id), ['read-rain', 'read-temp', 'same-scale']); const w = H.mount();
  for (const l of ['vi', 'en']) { assert.ok(S.explore.tasks[0].text[l].includes(btn(w, 'game', 'read').text(l)) && S.explore.tasks[0].text[l].includes(btn(w, 'kind', 'rain').text(l))); assert.ok(S.explore.tasks[1].text[l].includes(btn(w, 'kind', 'temp').text(l))); assert.ok(S.explore.tasks[2].text[l].includes(btn(w, 'game', 'scale').text(l))); }
});

/* ===== labels ===== */
/** Table numbers "20,0" / "20.0" share one place (class en-swap): measured as one label of the same length. */
const oneNumber = (s) => s.replace(/<g class="bi-svg"><text class="vi"([^>]*)>(\d+),(\d)<\/text><text class="en en-swap"([^>]*)>(\d+)\.(\d)<\/text><\/g>/g, (_, a, b, c, d, e, f) => { assert.equal(a, d); assert.equal(b + c, e + f); return '<text' + a + '>' + b + 'x' + c + '</text>'; });
const STATES = (() => {
  const out = [], snap = (w) => out.push({ svg: w.svg(), vi: w.says('vi'), en: w.says('en') });
  for (const c of ['hn', 'hcm']) for (const mo of [5, 7, 9, 11]) for (const k of ['rain', 'temp']) { const w = H.mount(); answer(w, c, mo, k, null, ''); snap(w); answer(w, c, mo, k, k === 'rain' ? 'left' : 'right', at(c, mo, k)); snap(w); }
  SM.forEach((mo) => ['hn', 'hcm'].forEach((c) => { const w = H.mount(); press(w, 'game', 'scale'); press(w, 'smonth', mo); snap(w); press(w, 'guess', c); snap(w); }));
  return out;
})();
test('labels of every figure and widget picture fit, do not touch each other or a stroke', () => {
  H.rule91Negatives(); const figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.forEach((f) => H.checkRule91Svg(oneNumber(f[1]), f[0])); STATES.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== wording, balance, leaks ===== */
const mcqs = Object.values(Q).filter((q) => q.type === 'mcq');
test('questions: counts, kinds, places, option lengths', () => {
  const kinds = (k) => S.practice.questions.filter((q) => q.kind === k).length;
  assert.equal(S.practice.questions.length, 6); assert.equal(Object.values(Q).filter((q) => q.type !== 'open').length, 10); assert.equal(S.apply.questions[2].type, 'open');
  assert.ok(kinds('find-error') >= 1 && kinds('what-if') >= 1 && kinds('compute') <= 2 && S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  mcqs.forEach((q) => assert.equal(q.options.findIndex((o) => o.correct), PLACE[q.id], q.id)); assert.equal(mcqs.length, 8);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACE).filter((x) => x === p).length, 2));
  for (const l of ['vi', 'en']) {
    const len = mcqs.map((q) => ({ c: H.right(q, l).length, r: q.options.filter((o) => !o.correct).map((o) => o.text[l].length) }));
    assert.ok(len.filter((x) => x.r.every((v) => v < x.c)).length <= mcqs.length / 3, l + ' longest'); assert.ok(len.filter((x) => x.r.every((v) => v > x.c)).length <= mcqs.length / 3, l + ' shortest');
  }
});
test('the same numbers in Vietnamese and English', () => {
  texts(lesson.steps, 'steps').forEach(([where, b]) => {
    const n = (s) => [...new Set(H.numbersIn(digits(s).replace(/\b(\d+)(?:st|th)\b/g, '$1')))].sort((x, y) => x - y);
    const vi = n(b.vi.replace(/một phần tư/g, '')), en = n(b.en.replace(/two/g, ''));
    if (/tasks|quarter/.test(where + b.en)) return;
    assert.deepEqual(en, vi, where + ': ' + b.vi + ' | ' + b.en);
  });
});
test('nothing answers a question before it is asked', () => {
  /* month numbers on the axes are not data; "February" is only a month name in the hook; p1–a2 tables print the options as months */
  const hits = H.seenBefore(lesson, STATES, (_, id) => id === 'm8cc-p2' || id === 'm8cc-a1').filter((x) => !/m8cc-a2 prints its own answer|m8cc-a2: "(tháng 2|february)" already in hook/.test(x));
  assert.deepEqual(hits, []);
  const before = (id) => { const all = [S.hook.scenario, S.hook.prompt, S.hook.options, S.explore, S.why, S.summary, ...S.practice.questions, ...S.apply.questions], i = all.findIndex((x) => x.id === id); return JSON.stringify(all.slice(0, i)) + STATES.map((s) => s.vi + s.en).join(); };
  assert.doesNotMatch(before('m8cc-p1'), /13[,.]8/); assert.doesNotMatch(before('m8cc-p4'), /\b350\b/); assert.doesNotMatch(before('m8cc-p6'), /866|53%/);
  assert.doesNotMatch(before('m8cc-a1'), /dự báo|forecast/); assert.doesNotMatch(before('m8cc-p2'), /ngày mưa|rainy day/); assert.doesNotMatch(before('m8cc-p3'), /một nửa|half as tall/); assert.doesNotMatch(before('m8cc-p5'), /độ ẩm|humidity/);
  /* only the hook's reveal, shown at the end of step 3, gives its sums */
  assert.doesNotMatch(JSON.stringify([S.hook.scenario, S.hook.prompt, S.hook.options, S.explore, S.why, S.summary]), /\b(102|38) mm/);
});
test('wrong-answer feedback does not give the answer', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => {
    const fb = (q.options || []).filter((o) => !o.correct).map((o) => o.feedback[l]).concat((q.commonErrors || []).map((e) => e.feedback[l]), q.wrongFeedback ? [q.wrongFeedback[l]] : []);
    const ans = q.type === 'numeric' ? /13[,.]8|33[,.]8|20[,.]0/ : q.type === 'mcq' ? new RegExp(H.right(q, l).replace(/[.*+?()]/g, '\\$&') + '(?!\\d)', 'i') : null;
    fb.forEach((f) => { if (ans) assert.doesNotMatch(f, ans, q.id); });
  }));
  assert.doesNotMatch(JSON.stringify(Q['m8cc-p4'].options.filter((o) => !o.correct)), /350|335/);
});
test('style: myths name the mistake first, no "mấy", no lesson ids in the text, decimal marks', () => {
  const myths = S.why.blocks.filter((b) => b.kind === 'myth'); assert.equal(myths.length, 2);
  myths.forEach((b) => { assert.match(b.text.vi, /^Có bạn .+ Sai, vì /); assert.match(b.text.en, /^Some pupils .+[Ww]rong/); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  texts(lesson, 'lesson').forEach(([where, b]) => {
    assert.doesNotMatch(b.vi, /(^|\s)mấy(\s|\?)/, where); assert.doesNotMatch(b.vi + b.en, /m[78]-[a-z]/, where); assert.doesNotMatch(b.vi, /\d\.\d/, where); assert.doesNotMatch(b.en, /\d,\d(?!\d\d)/, where);
  });
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(ROOT, 'lessons', ID, f), 'utf8')).join(); assert.doesNotMatch(src, /fetch\(|import /);
});
