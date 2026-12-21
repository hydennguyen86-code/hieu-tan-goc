/* [new-n2] m3-clock: pure model of the clock + calendar widgets, plus the generic lesson gates for this lesson.
 * The lesson is not in lessons/manifest.js yet (see docs/requests/new-n2.md), so the test adds its manifest row itself. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ROW = {
  id: 'm3-clock', grade: 3, subject: 'math', owner: 'new-n2',
  title: { vi: 'Xem đồng hồ, tháng và năm', en: 'Telling time, months and years' },
  ref: { vi: 'Toán 3 · Xem đồng hồ, tháng – năm', en: 'Math 3 · Telling time, months and years' },
  prerequisites: [], related: ['m3-mul-div']
};
const env = load({ lessons: ['m3-mul-div'] });
const { KL, run } = env;
if (!KL.nodes['m3-clock']) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/m3-clock/widgets.js');
run('lessons/m3-clock/lesson.js');
const m = KL.widgets['m3-clock/clock'].model;
const lesson = KL.lessons['m3-clock'];

test('lesson registers and passes the schema validator', () => {
  assert.ok(lesson);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.deepEqual(env.warnings, []);
});

test('hands: minute hand 6 degrees per minute, hour hand 0.5 degree per minute', () => {
  assert.equal(m.minuteAngle(m.make(8, 45)), 270);
  assert.equal(m.hourAngle(m.make(8, 45)), 262.5);   // just short of the 9 (270 degrees)
  assert.equal(m.hourAngle(m.make(6, 0)), 180);       // exactly on the 6
  assert.equal(m.hourAngle(m.make(6, 30)), 195);      // halfway between 6 (180) and 7 (210)
  assert.equal(m.hourAngle(m.make(12, 0)), 0);
  for (let t = 0; t < 1440; t++) assert.equal(m.hourAngle(t), m.hourAngle(t + 720), 'same on the 12-hour dial');
});

test('myth: the hour hand is on a number only when the minutes are 0', () => {
  for (let h = 1; h <= 12; h++) for (let min = 0; min < 60; min++) {
    const t = m.make(h, min), onNumber = m.hourAngle(t) % 30 === 0;
    assert.equal(onNumber, min === 0, h + ':' + min);
  }
  const b = m.hourBetween(m.make(6, 30));
  assert.deepEqual([b.from, b.to, b.fraction], [6, 7, 0.5]);
  const w = m.hourBetween(m.make(12, 40));
  assert.deepEqual([w.from, w.to], [12, 1]);
});

test('one full turn of the minute hand moves the hour hand exactly one number (30 degrees)', () => {
  for (let t = 0; t < 1440; t += 7) assert.equal(m.hourAngle(t + 60) - m.hourAngle(t) + (m.norm(t + 60) % 720 < m.norm(t) % 720 ? 360 : 0), 30);
});

test('every number is 5 minutes: 60 / 12 and number x 5', () => {
  assert.equal(60 / 12, 5);
  for (let n = 1; n <= 12; n++) assert.equal(m.minuteAngle(m.make(1, n * 5 % 60)), (n * 30) % 360);
  assert.deepEqual(JSON.parse(JSON.stringify(m.minuteReading(47))), { numbers: 9, ticks: 2 });
  assert.deepEqual(JSON.parse(JSON.stringify(m.minuteReading(35))), { numbers: 7, ticks: 0 });
});

test('afternoon: 2 pm = 14, 7 pm = 19, noon stays 12, midnight is 0', () => {
  assert.equal(m.to24(2, true), 14);
  assert.equal(m.to24(7, true), 19);
  assert.equal(m.to24(12, false), 0);
  assert.equal(m.to24(12, true), 12);
  assert.equal(m.digital(m.make(15, 20)), '15:20');
  assert.equal(m.digital(m.make(8, 5)), '08:05');
  const p = m.parts(m.make(14, 20));
  assert.deepEqual([p.h12, p.m, p.pm], [2, 20, true]);
  assert.equal(14 - 12, 2);
  assert.equal(m.period(8), 'morning'); assert.equal(m.period(12), 'noon'); assert.equal(m.period(15), 'afternoon'); assert.equal(m.period(19), 'evening');
});

test('elapsed time: the lesson numbers', () => {
  assert.equal(m.elapsed(m.make(7, 15), m.make(7, 50)), 35);
  assert.equal(m.elapsed(m.make(7, 45), m.make(8, 10)), 25);
  assert.equal(m.elapsed(m.make(9, 30), m.make(9, 50)), 20);
  assert.equal(m.elapsed(m.make(8, 10), m.make(8, 55)), 45);
  assert.equal(m.elapsed(m.make(6, 45), m.make(7, 10)), 25);
  assert.equal(m.elapsed(m.make(15, 0), m.make(15, 0) + 90), 90);       // film 1 h 30 from 3 pm
  assert.equal(m.digital(m.make(15, 0) + 90), '16:30');
  assert.equal(15 + 20, 35); assert.equal(20 + 25, 45); assert.equal(30 + 50, 80);   // the wrong "added" answers
  assert.equal(m.elapsed(m.make(23, 30), m.make(0, 15)), 45);          // across midnight
});

test('dragging the minute hand takes the short way round the dial', () => {
  assert.equal(m.shortStep(58, 2), 4);
  assert.equal(m.shortStep(2, 58), -4);
  assert.equal(m.shortStep(10, 15), 5);
  assert.equal(m.minuteFromAngle(0), 0); assert.equal(m.minuteFromAngle(90), 15); assert.equal(m.minuteFromAngle(359), 0); assert.equal(m.minuteFromAngle(-90), 45);
  // simulate a full turn of the pointer: the hour hand advances exactly one hour
  let t = m.make(3, 0), last = 0;
  for (let deg = 0; deg <= 360; deg += 6) { const mi = m.minuteFromAngle(deg); t += m.shortStep(last, mi); last = mi; }
  assert.equal(t, m.make(4, 0));
});

test('calendar: weekdays (0 = Monday), month lengths, leap years', () => {
  assert.equal(m.weekday(2026, 11, 30), 0);   // Monday
  assert.equal(m.weekday(2027, 2, 1), 0);     // Monday
  assert.equal(m.weekday(2027, 3, 1), 0);     // 28 days later: same weekday
  assert.equal(m.weekday(2028, 2, 1), 1);     // Tuesday
  assert.equal(m.weekday(2024, 2, 29), 3);    // Thursday
  assert.equal(m.weekday(1970, 1, 1), 3);     // Thursday
  assert.equal(m.weekday(2000, 3, 1), 2);     // Wednesday
  assert.equal(m.daysInMonth(2027, 2), 28); assert.equal(m.daysInMonth(2028, 2), 29);
  assert.equal(m.daysInMonth(2026, 4), 30); assert.equal(m.daysInMonth(2026, 12), 31);
  const long = [1, 3, 5, 7, 8, 10, 12], short = [4, 6, 9, 11];
  long.forEach((x) => assert.equal(m.daysInMonth(2026, x), 31));
  short.forEach((x) => assert.equal(m.daysInMonth(2026, x), 30));
  let total = 0; for (let x = 1; x <= 12; x++) total += m.daysInMonth(2026, x); assert.equal(total, 365);
  total = 0; for (let x = 1; x <= 12; x++) total += m.daysInMonth(2028, x); assert.equal(total, 366);
  assert.ok(m.isLeap(2028) && !m.isLeap(2026) && !m.isLeap(1900) && m.isLeap(2000));
});

test('calendar: N days later = weekday + (N mod 7); the lesson example (Monday + 10 = Thursday)', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(m.divRem(10, 7))), { q: 1, r: 3 });
  assert.equal(m.weekdayAfter(0, 10), 3);           // Thursday
  assert.equal(m.weekdayAfter(0, 7), 0);            // a whole week: same day
  assert.equal(m.weekdayAfter(0, 28), 0);
  // agrees with real dates for every start day and every N up to 60
  for (let d = 1; d <= 28; d++) for (let n = 0; n <= 60; n++) {
    const t = m.addDays(2026, 11, d, n);
    assert.equal(m.weekday(t.y, t.m, t.d), m.weekdayAfter(m.weekday(2026, 11, d), n), d + '+' + n);
  }
  assert.deepEqual(JSON.parse(JSON.stringify(m.addDays(2026, 11, 28, 5))), { y: 2026, m: 12, d: 3 });
  assert.deepEqual(JSON.parse(JSON.stringify(m.addDays(2026, 12, 30, 3))), { y: 2027, m: 1, d: 2 });
  assert.deepEqual(JSON.parse(JSON.stringify(m.addDays(2028, 2, 28, 1))), { y: 2028, m: 2, d: 29 });
});

test('calendar widget: only Monday-first columns, wrong readings are the lesson distractors', () => {
  assert.equal(m.weekdayAfter(0, 2), 2);   // "Wednesday" (counting today as day 1) is not Thursday
  assert.notEqual(m.weekdayAfter(0, 2), m.weekdayAfter(0, 10));
  assert.equal(m.weekdayAfter(0, 10 % 7), 3);
});

/* ---- generic gates for this lesson (the shared tests only see lessons that are in the real manifest) ---- */
test('option balance: the correct answer is not usually the longest', () => {
  const s = lesson.steps, qs = [];
  s.why.blocks.forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  s.practice.questions.concat(s.apply.questions).forEach((x) => qs.push(x));
  let n = 0, longest = 0;
  qs.forEach((x) => {
    if (x.type !== 'mcq') return;
    n++;
    const len = x.options.map((o) => o.text.vi.length), c = x.options.findIndex((o) => o.correct), mx = Math.max(...len);
    if (len[c] === mx && len.filter((l) => l === mx).length === 1) longest++;
  });
  assert.ok(longest / n <= 0.4, longest + '/' + n);
});

test('grade 3 reading level: short prompts and options', () => {
  const s = lesson.steps;
  s.practice.questions.concat(s.apply.questions).forEach((x) => {
    assert.ok(x.prompt.vi.split(/\s+/).length <= 30, x.id + ' prompt too long');
    (x.options || []).forEach((o) => assert.ok(o.text.vi.split(/\s+/).length <= 14, x.id + ' option too long: ' + o.text.vi));
  });
});

test('no emoji, no fetch, only youtube search links', () => {
  const fs = require('fs'), path = require('path');
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'lessons', 'm3-clock', f), 'utf8')).join('\n');
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(src));
  assert.ok(!/\bfetch\s*\(|XMLHttpRequest|localStorage/.test(src));
  lesson.videos.forEach((v) => require('./helpers').assertVideo(v));
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 3 Unit 6, idea only; see docs/spec-lop3/m3-clock.md). */
test('nguồn mở đợt 3: two 5-minute timeline questions, answers recomputed, ticks match the times', () => {
  const s = lesson.steps;
  assert.equal(lesson.version, 9);
  const p = s.practice.questions.map((x) => x.id), a = s.apply.questions.map((x) => x.id);
  assert.equal(p[p.indexOf('m3-clk-whatif-start') - 1], 'p-dur');
  assert.equal(a[a.indexOf('m3-clk-apply-art-timeline') - 1], 'a-school');
  const w = s.practice.questions.find((x) => x.id === 'm3-clk-whatif-start');
  const art = s.apply.questions.find((x) => x.id === 'm3-clk-apply-art-timeline');
  assert.equal(w.kind, 'what-if');
  assert.equal(w.options.find((o) => o.correct).text.vi, (55 - 15) + ' phút');
  assert.equal(art.options.find((o) => o.correct).text.vi, (45 - 10) + ' phút');
  const ticks = (svg) => (svg.match(/class="tick"/g) || []).length;
  assert.equal(ticks(w.figure.svg), (55 - 10) / 5 + 1);   // 8:10 … 8:55
  assert.equal(ticks(art.figure.svg), (45 - 10) / 5 + 1);   // 9:10 … 9:45
  assert.equal((art.figure.svg.match(/class="jump"/g) || []).length, 7);
  assert.ok(!/>40<|>35</.test(w.figure.svg + art.figure.svg), 'pictures do not show the answer');
});

test('luật 91: chữ trong hộp SVG không tràn khung (cả VI và EN)', () => {
  const svgs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ p, svg: o.svg });
    for (const k of Object.keys(o)) if (k !== 'svg') walk(o[k], p + '.' + k);
  })(lesson, 'm3-clock');
  for (const { p, svg } of svgs) {
    const vbM = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    const vbW = vbM ? +vbM[1] : 400;
    const rects = [...svg.matchAll(/<rect\b([^>]*)\/>/g)].map((m) => {
      const a = m[1];
      const get = (k) => { const r = a.match(new RegExp(k + '="([\\d.]+)"')); return r ? +r[1] : 0; };
      return { x: get('x'), y: get('y'), w: get('width'), h: get('height') };
    }).filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= vbW - 1));
    for (const tm of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
      const a = tm[1], txt = tm[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      const xM = a.match(/\bx="([\d.]+)"/), yM = a.match(/\by="([\d.]+)"/), fsM = a.match(/font-size="([\d.]+)"/);
      if (!xM || !yM || !fsM) continue;
      const x = +xM[1], y = +yM[1], fs = +fsM[1];
      const isEn = /class="[^"]*\ben\b/.test(a);
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 15).sort((a, b) => a.w - b.w)[0];
      if (enc) assert.ok(est < enc.w - 16, p + ': «' + txt + '» (' + est.toFixed(1) + 'px) >= ' + (enc.w - 16) + 'px');
    }
  }
});
