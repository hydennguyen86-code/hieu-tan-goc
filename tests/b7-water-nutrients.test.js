/* Pure model, figures, questions and the widget of b7-water-nutrients (KHTN 7 Bài 29, k7 123-127).
 * Everything the child sees must follow from the model, and no task may tick before the child acts. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, isPhoto } = require('./helpers');

const ID = 'b7-water-nutrients';
const WIDGET = ID + '/nutrient-lab';
const { KL, warnings } = load({ lessons: [ID] });
const L = KL.lessons[ID];
const m = KL.widgets[WIDGET] && KL.widgets[WIDGET].model;
const VI_LETTERS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
/* the lesson files run inside a vm realm, so their arrays fail a strict prototype check -> compare by value */
const deepEq = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* every picture the lesson renders, named so a failure points at one frame */
function collectFigures() {
  const out = [];
  const add = (name, f) => { if (f && typeof f.svg === 'string') out.push([name, f.svg]); };
  add('hook', L.steps.hook.figure);
  L.steps.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') add('why' + i, b);
    if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '-' + j, it));
    if (b.type === 'check' && b.question.figure) add('why' + i + '-check', b.question.figure);
  });
  add('summary', L.steps.summary.figure);
  L.steps.summary.keyPoints.forEach((k, i) => add('key' + i, k));
  L.steps.practice.questions.forEach((qq) => add(qq.id, qq.figure));
  add('apply', L.steps.apply.figure);
  L.steps.apply.questions.forEach((qq) => add(qq.id, qq.figure));
  return out;
}
const FIGS = collectFigures();
const DRAWN = FIGS.filter(([, svg]) => !isPhoto(svg));   // AI pictures are checked by tests/lesson-images.test.js

/* ================================================================ 1. the pure model */
test('the lesson and its widget register cleanly', () => {
  assert.deepEqual(warnings, [], 'no registry warnings');
  assert.ok(L && KL.nodes[ID], 'lesson and manifest node exist');
    deepEq(KL.validate.lesson(L), [], KL.validate.lesson(L).join(' | '));
  assert.ok(m, 'widget exposes a pure model');
});

test('the model lists five nutrient groups and foods that cover all five', () => {
  deepEq(m.GROUPS.map((g) => g.id), ['dam', 'duong', 'beo', 'vitamin', 'khoang']);
  m.GROUPS.forEach((g) => {
    assert.ok(g.vi && g.en && /^#[0-9a-f]{6}$/.test(g.color), g.id + ' has a name and a colour');
    assert.ok(g.role.vi && g.role.en, g.id + ' states a role in both languages');
    assert.ok(!VI_LETTERS.test(g.en), g.en + ' is English');
  });
  assert.ok(m.FOODS.length >= 8, 'the tray offers ' + m.FOODS.length + ' foods');
  const filled = {};
  m.FOODS.forEach((f) => {
    assert.ok(f.vi && f.en && f.color, f.id + ' is labelled');
    assert.ok(Object.keys(f.g).length >= 1, f.id + ' carries at least one group');
    Object.keys(f.g).forEach((k) => {
      filled[m.groupOf(k)] = true;
      assert.equal(m.tray([f.id])[m.groupOf(k)], f.g[k], f.id + ' scores ' + k);
    });
  });
  assert.equal(Object.keys(m.tray([])).join(','), m.GROUPS.map((g) => g.id).join(','), 'an empty tray still scores every group');
  assert.equal(m.missing(m.tray([])).length, 5, 'an empty tray misses all five groups');
  assert.deepEqual(Object.keys(filled).sort(), ['beo', 'dam', 'duong', 'khoang', 'vitamin']);
});

test('tray() adds points per group, counts a food once and drops unknown ids', () => {
  deepEq(m.tray([]), { dam: 0, duong: 0, beo: 0, vitamin: 0, khoang: 0 });
  deepEq(m.tray(['com']), { dam: 0, duong: 3, beo: 0, vitamin: 0, khoang: 0 });
  deepEq(m.tray(['com', 'ca', 'rai']), { dam: 3, duong: 3, beo: 1, vitamin: 2, khoang: 2 });
  deepEq(m.tray(['com', 'com']), m.tray(['com']), 'a food pressed twice is not counted twice');
  deepEq(m.tray(['pizza-slice', 'com']), m.tray(['com']), 'unknown ids are ignored');
  deepEq(m.tray(null), m.tray([]), 'a missing list is an empty tray');
});

test('missing() names the empty groups, has()/ofGroup() answer "is this food in that group?"', () => {
  deepEq(m.missing(['com']), ['dam', 'beo', 'vitamin', 'khoang']);
  deepEq(m.missing(['com', 'ca', 'rai']), [], 'rice + fish + greens really closes the plate');
  deepEq(m.missing(m.tray(['keo'])), ['dam', 'beo', 'vitamin', 'khoang'], 'sweets are only starch');
  assert.equal(m.has(['dauho'], 'beo'), true, 'cooking oil is a fat');
  assert.equal(m.has(['com'], 'beo'), false, 'rice is not a fat');
  deepEq(m.ofGroup(['dauho', 'bo', 'thit'], 'beo'), ['dauho', 'bo', 'thit']);
  assert.match(m.roleOf('beo').vi, /ự trữ năng lượng/, 'the fat role is the one the myth denies');
});

test('waterBalance() adds the channels, clamps them to their own cap and finds the level point', () => {
  deepEq(m.waterBalance({}, {}), { inTotal: 0, outTotal: 0, delta: 0, even: true });
  const b = m.waterBalance({ drink: 1000, food: 500 }, { urine: 900, sweat: 300, breath: 300 });
  assert.equal(b.inTotal, 1500); assert.equal(b.outTotal, 1500); assert.equal(b.even, true);
  const c = m.waterBalance({ drink: 200 }, { urine: 1000 });
  assert.equal(c.delta, -800, 'more out than in'); assert.equal(c.even, false);
  assert.equal(m.waterBalance({ drink: 99999, food: 99999 }, {}).inTotal, 1600 + 1200, 'each channel stops at its own maximum');
  const e = m.waterBalance({ drink: 130 }, { breath: 50 });
  assert.equal(e.inTotal, 100, 'a channel snaps to its own step (100 mL)');
  assert.equal(e.outTotal, 50, 'breathing moves in 50 mL steps');
  assert.equal(m.waterBalance({}, { urine: 99999 }).outTotal, 1600, 'urine cannot overflow either');
  assert.equal(m.barOf(0), 0); assert.equal(m.barOf(m.CAP), 1); assert.equal(m.barOf(99), 1);
  assert.equal(m.waterBar(0), 0); assert.equal(m.waterBar(m.WATER_CAP), 1); assert.equal(m.waterBar(99999), 1);
  assert.equal(m.barOf(-4), 0, 'a negative never makes a bar grow backwards');
});

/* ================================================================ 2. the pictures */
test('every figure is a 400-wide card with balanced, inert tags', () => {
  assert.ok(FIGS.length >= 15, 'the lesson draws ' + FIGS.length + ' pictures');
  DRAWN.forEach(([name, svg]) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+" xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, name + ' opens as a 400-wide svg');
    assert.equal(svg.endsWith('</svg>'), true, name + ' closes the svg');
    ['svg', 'g', 'text'].forEach((tag) => {
      const open = (svg.match(new RegExp('<' + tag + '[ >]', 'g')) || []).length;
      const close = (svg.match(new RegExp('</' + tag + '>', 'g')) || []).length;
      assert.equal(open, close, name + ': <' + tag + '> ' + open + ' != </' + tag + '> ' + close);
    });
    assert.ok(!/<script|\son[a-z]+=|javascript:|<foreignObject|<image|href=["']https?:/i.test(svg), name + ' is inert markup');
  });
});

test('Vietnamese labels are drawn at 22px or more, English always smaller', () => {
  DRAWN.forEach(([name, svg]) => {
    const groups = svg.split('<g class="bi-svg').slice(1);
    assert.ok(groups.length >= 2, name + ' really carries labels');
    groups.forEach((g) => {
      const first = g.match(/<text[^>]*font-size="(\d+)"[^>]*>([^<]*)</);
      assert.ok(first, name + ': first label line parses');
      assert.ok(+first[1] >= 22, name + ': label "' + first[2] + '" is drawn at ' + first[1] + 'px (floor is 22)');
      const en = g.match(/class="en"[^>]*font-size="(\d+)"/);
      if (en) assert.ok(+en[1] < +first[1], name + ': the English line must be the smaller one');
    });
  });
});

test('nothing is drawn outside its frame and no two labels share a line', () => {
  DRAWN.forEach(([name, svg]) => {
    const h = +svg.match(/viewBox="0 0 400 (\d+)"/)[1];
    const rows = {};
    [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].forEach((mt) => {
      const attrs = mt[1], txt = mt[2];
      const x = +(attrs.match(/x="(-?[\d.]+)"/) || [])[1];
      const y = +(attrs.match(/y="(-?[\d.]+)"/) || [])[1];
      const size = +(attrs.match(/font-size="(\d+)"/) || [])[1];
      const anchor = (attrs.match(/text-anchor="(\w+)"/) || [])[1] || 'middle';
      assert.ok(Number.isFinite(x) && Number.isFinite(y), name + ': "' + txt + '" has a position');
      const wide = txt.length * size * 0.52;
      const left = anchor === 'middle' ? x - wide / 2 : anchor === 'end' ? x - wide : x;
      assert.ok(left >= -2, name + ': "' + txt + '" starts at x=' + left.toFixed(0));
      assert.ok(left + wide <= 402, name + ': "' + txt + '" ends at x=' + (left + wide).toFixed(0));
      assert.ok(y - size > 0 && y + size * 0.3 < h, name + ': "' + txt + '" at y=' + y + ' fits height ' + h);
      if (attrs.indexOf('class="en"') < 0) {
        const key = Math.round(y) + '@' + Math.round(left);
        assert.ok(!rows[key] || rows[key] === txt, name + ': "' + txt + '" collides with "' + rows[key] + '" on one line');
        rows[key] = txt;
      }
    });
    (svg.match(/<circle[^>]*>/g) || []).forEach((c) => {
      const cx = +(c.match(/cx="(-?[\d.]+)"/) || [])[1], cy = +(c.match(/cy="(-?[\d.]+)"/) || [])[1], r = +(c.match(/r="([\d.]+)"/) || [])[1];
      assert.ok(cx - r >= -2 && cx + r <= 402 && cy - r >= -2 && cy + r <= h + 2, name + ': circle ' + cx + ',' + cy + ' r=' + r + ' leaves the frame');
    });
  });
});

test('the molecule is drawn at exactly the angle it labels (104,5°, marked as beyond SGK)', () => {
  const svg = FIGS.find(([n]) => n === 'why1')[1];
  assert.match(svg, /104,5°/, 'Vietnamese uses the decimal comma');
  assert.match(svg, /104\.5°/, 'English uses the decimal point');
  assert.match(svg, /mở rộng/, 'the angle is labelled as an extension: SGK tr.122 does not give it');
  const cs = [...svg.matchAll(/<circle[^>]*>/g)].map((x) => {
    const a = (s) => +(x[0].match(new RegExp(s + '="([\\d.]+)"')) || [])[1];
    return [a('cx'), a('cy'), a('r')];
  });
  const O = cs.find((c) => c[2] > 20 && c[2] < 160 && c[0] > 150 && c[0] < 250);
  const Hs = cs.filter((c) => c !== O && c[2] < 20);
  assert.equal(Hs.length, 2, 'two hydrogen balls');
  const off = (c) => Math.abs(Math.atan2(c[0] - O[0], c[1] - O[1]) * 180 / Math.PI);
  assert.ok(Math.abs(off(Hs[0]) - 52.25) < 0.6, 'bond 1 sits 52,25° off vertical, got ' + off(Hs[0]).toFixed(2) + '°');
  assert.ok(Math.abs(off(Hs[1]) - 52.25) < 0.6, 'bond 2 sits 52,25° off vertical, got ' + off(Hs[1]).toFixed(2) + '°');
  assert.ok(Math.abs(Math.hypot(Hs[0][0] - O[0], Hs[0][1] - O[1]) - Math.hypot(Hs[1][0] - O[0], Hs[1][1] - O[1])) < 0.5, 'both bonds are the same length');
});

test('the body-water bars are drawn to scale, the summary map is a computed block diagram', () => {
  const bars = [...FIGS.find(([n]) => n === 'why6')[1].matchAll(/<rect x="20" y="\d+" width="(\d+)" height="36" rx="12" fill="(?!#e2e8f0)/g)].map((x) => +x[1]);
  assert.equal(bars.length, 3, 'three bars on one scale');
  assert.deepEqual(bars, [95, 90, 70].map((p) => Math.round(360 * p / 100)), 'widths follow 95 / 90 / 70 per cent');
  assert.ok(bars[0] > bars[1] && bars[1] > bars[2], 'jellyfish > water animals > human');

  const svg = L.steps.summary.figure.svg;
  const boxes = [...svg.matchAll(/<rect x="16" y="(\d+)" width="344" height="64"/g)].map((x) => +x[1]);
  assert.equal(boxes.length, 5, 'five boxes in the chain');
  const arrows = [...svg.matchAll(/<path d="M200,(\d+) L200,(\d+)/g)].map((x) => [+x[1], +x[2]]);
  assert.equal(arrows.length, 4, 'four gaps, four arrows');
  arrows.forEach(([a, b], i) => {
    assert.ok(a >= boxes[i] + 64 && b <= boxes[i + 1] && b > a, 'arrow ' + i + ' lives in the gap under box ' + i);
  });
  assert.match(svg, /stroke-dasharray="8 6"/, 'the route back to the environment is dashed, not a solid arrow');
});

test('chain steps and key points are picture cards with alt and a short line', () => {
  const chain = L.steps.why.blocks.filter((b) => b.type === 'chain');
  assert.equal(chain.length, 1, 'the why step carries exactly one reasoning chain');
  assert.ok(chain[0].items.length >= 2 && chain[0].items.length <= 6);
  chain[0].items.forEach((it) => {
    assert.ok(it.svg && it.alt && it.text, 'every step is a picture with words under it');
    assert.ok(!VI_LETTERS.test(it.alt.en) && !VI_LETTERS.test(it.text.en), 'English stays English: ' + it.alt.en);
  });
  assert.ok(L.steps.summary.keyPoints.length >= 3 && L.steps.summary.keyPoints.length <= 6);
  L.steps.summary.keyPoints.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point is a picture card');
    assert.ok(!VI_LETTERS.test(k.alt.en) && !VI_LETTERS.test(k.text.en), 'key point English is clean: ' + k.alt.en);
  });
});

/* ================================================================ 3. content rules */
test('the why step carries the misconception, safety and honesty callouts', () => {
  const kinds = L.steps.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind);
  assert.equal(kinds.filter((k) => k === 'myth').length, 3, 'three misconceptions are denied out loud');
  assert.ok(kinds.includes('warning'), 'the adult-mixes-the-fertiliser safety warning sits in step 3');
  assert.ok(kinds.includes('model'), 'a callout admits the numbers are estimates');
  assert.ok(L.steps.why.blocks.length >= 3 && L.steps.why.blocks.length <= 14, 'step 3 has ' + L.steps.why.blocks.length + ' blocks');
});

test('all four textbook misconceptions are refused by name', () => {
  const blob = JSON.stringify(L);
  assert.match(blob, /Chỉ khát mới cần uống nước/, 'thirst is not the only signal');
  assert.match(blob, /Chất béo chỉ có hại/, 'fat is not only harmful');
  assert.match(blob, /[Vv]itamin.*không.*(cấp| cung cấp) năng lượng/, 'vitamins do not supply energy');
  assert.match(blob, /chỉ có nước|nước là chưa đủ|cần chất khoáng/, 'water alone does not feed a plant');
});

test('every scored question answers back, and the choice types stay legal', () => {
  const scored = KL.mastery.scoredQuestions(L);
  assert.ok(scored.length >= 9, 'practice + apply carry ' + scored.length + ' questions');
  scored.forEach((qq) => {
    assert.ok(qq.prompt.vi && qq.prompt.en && qq.explain.vi, qq.id + ' asks and explains');
    assert.ok(!VI_LETTERS.test(qq.prompt.en), qq.id + ' prompt English is clean');
    if (qq.type === 'mcq') {
      assert.ok(qq.options.length >= 3 && qq.options.length <= 5, qq.id + ' has 3-5 options');
      assert.equal(qq.options.filter((o) => o.correct).length, 1, qq.id + ' has one answer');
      qq.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, qq.id + ' every option answers back'));
    }
    if (qq.type === 'multi') {
      assert.ok(qq.options.length >= 4, qq.id + ' has 4-5 options');
      assert.ok(qq.options.filter((o) => o.correct).length >= 2, qq.id + ' needs at least two right');
      assert.ok(qq.options.filter((o) => !o.correct).length >= 1, qq.id + ' needs at least one trap');
      qq.options.forEach((o) => assert.ok(o.feedback.vi && !VI_LETTERS.test(o.feedback.en), qq.id + ' feedback is bilingual and clean'));
    }
    if (qq.type === 'numeric') {
      assert.equal(typeof qq.answer, 'number', qq.id + ' answer is a number');
      assert.ok(Number.isFinite(qq.answer) && qq.wrongFeedback, qq.id + ' needs a wrong-feedback line');
      (qq.commonErrors || []).forEach((ce) => assert.notEqual(ce.value, qq.answer, qq.id + ' common error must not be the answer'));
    }
    if (qq.type === 'classify') {
      const bucketIds = qq.buckets.map((b) => b.id);
      assert.ok(qq.buckets.length >= 2 && qq.buckets.length <= 4, qq.id + ' has 2-4 buckets');
      assert.ok(qq.items.length >= 4 && qq.items.length <= 8, qq.id + ' has 4-8 items');
      qq.items.forEach((it) => {
        assert.ok(bucketIds.includes(it.bucket), qq.id + ' item ' + it.id + ' names a real bucket');
        assert.ok(it.feedback && it.feedback.vi && it.feedback.en, qq.id + ' item answers back');
      });
    }
  });
});

test('numbers follow Vietnamese house style and English stays free of diacritics', () => {
  const viStrings = [];
  const walk = (x, key) => {
    if (typeof x === 'string') { if (key === 'vi' && VI_LETTERS.test(x)) viStrings.push(x); }
    else if (Array.isArray(x)) x.forEach((y) => walk(y, key));
    else if (x && typeof x === 'object') Object.keys(x).forEach((k) => walk(x[k], k));
  };
  walk(L, 'root');
  assert.ok(viStrings.length > 40, 'the lesson is written in Vietnamese (' + viStrings.length + ' strings)');
  viStrings.forEach((s) => assert.ok(!/\d\.\d/.test(s), 'Vietnamese uses a decimal comma, not a point: ' + s.slice(0, 70)));
  assert.ok(viStrings.some((s) => /104,5/.test(s)), 'the bond angle appears as 104,5');
  assert.ok(viStrings.some((s) => /0,7/.test(s)), 'the 70 % calculation uses 0,7');
  const enStrings = [];
  const walkEn = (x) => {
    if (Array.isArray(x)) x.forEach(walkEn);
    else if (x && typeof x === 'object') { if (typeof x.en === 'string') enStrings.push(x.en); Object.keys(x).forEach((k) => walkEn(x[k])); }
  };
  walkEn(L);
  assert.ok(enStrings.length > 40, 'everything is bilingual (' + enStrings.length + ' English strings)');
  enStrings.forEach((s) => assert.ok(!VI_LETTERS.test(s), 'English keeps its own alphabet: ' + s.slice(0, 60)));
});

test('videos are search links only, never invented video ids', () => {
  assert.ok(L.videos.length >= 3, 'the book asks the child to look things up');
  L.videos.forEach((v) => {
    assert.equal(v.kind, 'search', (v.title.vi || '') + ' must be a search, not a claimed video');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=\S+$/);
    assert.ok(!/youtu\.be\/|watch\?v=/.test(v.url), 'no invented watch url: ' + v.url);
    assert.ok((v.lang === 'vi' || v.lang === 'en') && v.title.vi && v.title.en, 'each video says what to look for in both languages');
  });
  assert.ok(L.videos.some((v) => v.lang === 'vi') && L.videos.some((v) => v.lang === 'en'), 'both a Vietnamese and an English search');
});

test('the home mission is a real observation and needs an adult', () => {
  const vi = L.steps.apply.mission.vi;
  assert.match(vi, /bố mẹ|người lớn|người giám/, 'an adult takes part');
  assert.match(vi, /nước đun sôi|nước sạch|nước đóng chai/, 'only safe water is tasted');
  assert.ok(L.steps.apply.mission.en && !VI_LETTERS.test(L.steps.apply.mission.en));
});

test('the summary links only to lessons that exist and really taught the linked idea', () => {
  /* b7-metabolism (Bài 21) was never written, so the manifest has no prerequisite; the lesson links instead to
   * b7-photosynthesis (water is a raw material of photosynthesis, SGK tr.123) and b7-plant-transport. */
  assert.equal(KL.nodes[ID].prerequisites.join(','), '', 'the manifest declares no prerequisite');
  const links = L.steps.summary.links.map((l) => l.lesson);
  deepEq(links, ['b7-photosynthesis', 'b7-plant-transport']);
  links.forEach((id) => assert.ok(KL.nodes[id], id + ' is a real lesson'));
  assert.ok(!JSON.stringify(L).includes('b7-metabolism'), 'nothing points at the unwritten lesson');
  L.steps.summary.links.forEach((l) => {
    assert.ok(l.note.vi && l.note.en, l.lesson + ' note is bilingual');
    assert.ok(!VI_LETTERS.test(l.note.en), l.lesson + ' note English is clean');
  });
  const connect = KL.mastery.scoredQuestions(L).find((q) => q.kind === 'connect');
  assert.ok(connect, 'a connect question reuses the older lesson');
  assert.match(connect.prompt.vi, /Quang hợp/, 'the connect question is about the photosynthesis lesson it links to');
});

/* ================================================================ 4. explore tasks vs widget */
const SRC = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');

test('the explore tasks are exactly the ids the widget reports done', () => {
  const tasks = L.steps.explore.tasks.map((t) => t.id);
  assert.equal(tasks.join(','), 'plate-full,fat-role,water-even');
  tasks.forEach((t) => assert.ok(L.steps.explore.tasks.find((x) => x.id === t).auto, t + ' is auto-checked'));
  assert.equal(L.steps.explore.widget, WIDGET, 'the explore step points at this widget');
  const done = [...SRC.matchAll(/ctx\.done && ctx\.done\('([^']+)'\)/g)].map((x) => x[1]);
  assert.deepEqual([...new Set(done)].sort(), [...tasks].sort(), 'widgets.js reports exactly the task ids');
});

test('every explore task is reachable by driving the pure model alone', () => {
  deepEq(m.missing(['com', 'ca', 'rai']), [], 'plate-full: rice + fish + greens finishes the plate');
  assert.ok(m.ofGroup(['dauho'], 'beo').length, 'fat-role: pressing cooking oil is choosing a fat food');
  assert.equal(m.waterBalance({ drink: 1000, food: 500 }, { urine: 900, sweat: 300, breath: 300 }).even, true, 'water-even: a balanced day exists within the caps');
});

/* ================================================================ 5. the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() {
      const self = this;
      return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } };
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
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
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; return origAppend(c); };
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  assert.ok(node && !node.disabled, 'the button is pressable');
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn({ target: node, type: 'click' }));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounts');
  assert.deepEqual(env.warnings, [], 'mounting warns about nothing');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const inRole = (r, value) => {
    const found = findAll(host, (n) => n.tag === 'button' && n.attrs['data-role'] === r && String(n.attrs['data-value']) === String(value));
    assert.ok(found.length, 'there is a button ' + r + '/' + value);
    return found[0];
  };
  const textOf = (n) => n.textContent.replace(/ /g, ' ');
  return {
    host, done, role,
    text: (r) => textOf(role(r)),
    press: (r, value) => click(inRole(r, value)),
    pressed: (r) => findAll(host, (n) => n.tag === 'button' && n.attrs['data-role'] === r && n.attrs['aria-pressed'] === 'true')
      .map((n) => n.attrs['data-value']),
    ml: (channel) => textOf(findAll(host, (n) => n.attrs['data-role'] === 'ml' && n.attrs['data-channel'] === channel)[0]),
    scores: () => findAll(role('readout'), (n) => n.attrs['data-role'] === 'score')
      .reduce((o, n) => { o[n.attrs['data-group']] = +n.attrs['data-value']; return o; }, {}),
    points: () => findAll(host, (n) => n.attrs['data-role'] === 'bar').map((n) => n.attrs['data-group'] + ':' + n.attrs['data-points']),
    empties: () => findAll(host, (n) => n.attrs['data-role'] === 'empty').map((n) => n.attrs['data-group']),
    drops: () => findAll(host, (n) => n.attrs['data-role'] === 'drops').map((n) => n.attrs['data-count'])
  };
}

test('widget: nothing is ticked and nothing is pre-selected before the child presses', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'no task completes without a press');
  assert.deepEqual(w.scores(), { dam: 0, duong: 0, beo: 0, vitamin: 0, khoang: 0 });
  assert.deepEqual(w.empties(), ['dam', 'duong', 'beo', 'vitamin', 'khoang'], 'all five tracks start dashed');
  assert.deepEqual(w.pressed('mode'), ['plate'], 'the plate mode is the one showing');
  assert.deepEqual(w.pressed('food'), [], 'no food starts selected');
  assert.match(w.text('msg'), /Bấm vào món ăn/, 'the message tells the child what to do');
});

test('widget: the plate counts groups, names what is missing and completes its tasks in order', () => {
  const w = mount();
  w.press('food', 'com');
  assert.deepEqual(w.scores(), { dam: 0, duong: 3, beo: 0, vitamin: 0, khoang: 0 });
  assert.deepEqual(w.done, [], 'starch alone finishes nothing');
  assert.match(w.text('msg'), /còn thiếu: chất đạm/, 'the message names the missing groups');
  w.press('food', 'ca');
  assert.deepEqual(w.points(), ['dam:3', 'duong:3', 'beo:1'], 'the bars carry the same numbers as the model, in group order');
  assert.deepEqual(w.done, ['fat-role'], 'the fat task completes as soon as a fatty food is chosen');
  assert.match(w.text('msg'), /Chất béo không chỉ có hại/, 'the fat role is said out loud');
  w.press('food', 'rai');
  assert.deepEqual(w.empties(), [], 'no group is dashed any more');
  assert.deepEqual(w.drops(), [], 'the drop rows belong to water mode');
  assert.equal(w.done.filter((d) => d === 'plate-full').length, 1, 'the plate task ticks once the last group arrives');
  w.press('food', 'rai');
  assert.equal(w.scores().vitamin, 0, 'pressing a food again takes it off the tray');
  assert.deepEqual(w.empties(), ['vitamin', 'khoang'], 'taking the greens back empties two tracks and the message follows');
});

test('widget: the water mode keeps both bars on one scale and only reports balance after a move', () => {
  const w = mount();
  w.press('mode', 'water');
  assert.deepEqual(w.done, [], 'switching mode finishes nothing');
  assert.match(w.text('msg'), /số minh hoạ/, 'the sample numbers are announced as samples');
  assert.equal(w.ml('drink'), '0 mL');
  w.press('plus', 'drink'); w.press('plus', 'drink');
  assert.equal(w.ml('drink'), '200 mL', 'one press is one step');
  assert.deepEqual(w.done, [], '200 mL in against nothing out is not a balance');
  assert.match(w.text('readout'), /Vào nhiều hơn 200 mL/);
  w.press('plus', 'urine');
  assert.match(w.text('readout'), /Vào nhiều hơn 100 mL/, 'the readout states the real difference');
  w.press('plus', 'urine');
  assert.deepEqual(w.done, ['water-even'], 'level bars after a real move');
  assert.match(w.text('readout'), /Cân bằng/);
  assert.deepEqual(w.drops(), ['1', '1'], 'one drop per 200 mL on both bars');
  w.press('minus', 'drink');
  assert.match(w.text('msg'), /thiếu nước/, 'losing more than drinking is named');
});

test('widget: a channel cannot go below zero or past its own cap', () => {
  const w = mount();
  w.press('mode', 'water');
  w.press('minus', 'drink');
  assert.equal(w.ml('drink'), '0 mL', 'minus at zero changes nothing');
  for (let i = 0; i < 24; i++) w.press('plus', 'drink');
  assert.equal(w.ml('drink'), '1600 mL', 'drinking stops at its cap');
  for (let i = 0; i < 24; i++) w.press('plus', 'breath');
  assert.equal(w.ml('breath'), '600 mL', 'breathing stops at 600 mL and moves in 50 mL steps');
  assert.equal(m.waterBalance({ drink: 99999 }, { breath: 99999 }).inTotal, 1600, 'the model clamps the same way');
});

test('widget: drawn text is 28px or more inside a 640 frame and stays in the frame', () => {
  const w = mount();
  const svg = findAll(w.host, (n) => n.tag === 'svg')[0];
  assert.equal(svg.attrs.viewBox, '0 0 640 400', 'the board uses the 640 frame');
  const texts = findAll(svg, (n) => n.tag === 'text');
  assert.ok(texts.length >= 10, 'the board is labelled (' + texts.length + ' lines)');
  texts.forEach((t) => {
    const size = +t.attrs['font-size'];
    if (t.attrs.class === 'en') assert.ok(size >= 22, 'English sub-line stays readable at ' + size);
    else assert.ok(size >= 28, 'drawn text must be >= 28 in the 640 frame, got ' + size);
    const x = +t.attrs.x;
    assert.ok(x >= 0 && x <= 640, 'label "' + t.children.map((c) => c.value).join('') + '" at x=' + x);
  });
  findAll(svg, (n) => n.tag === 'rect').forEach((r) => {
    const x = +r.attrs.x || 0, wid = +r.attrs.width || 0;
    assert.ok(x >= 0 && x + wid <= 640, 'rect x=' + x + ' w=' + wid + ' stays inside 640');
  });
  w.press('mode', 'water');
  findAll(w.host, (n) => n.tag === 'text').forEach((t) => assert.ok(+t.attrs['font-size'] >= 22 || t.attrs.class === 'en', 'water mode keeps big text'));
});

/* Nguồn mở đợt 3 (11/12/2026, tự soạn): sứa biển 40 kg (đổi một dữ kiện của p-bodywater) và nốt sần đậu tương. */
test('nguồn mở đợt 3: jellyfish what-if (38 kg) and soybean nodules', () => {
  assert.ok(L.version >= 6);
  const P = L.steps.practice.questions, A = L.steps.apply.questions;
  const right = (q) => q.options.find((o) => o.correct).text.vi;
  const jf = P.find((q) => q.id === 'b7-wn-whatif-jellyfish');
  assert.equal(jf.kind, 'what-if');
  assert.equal(P.indexOf(jf), P.findIndex((q) => q.id === 'p-bodywater') + 1);
  assert.equal(right(jf), Math.round(40 * 0.95) + ' kg');
  deepEq(jf.options.map((o) => o.text.vi), ['38 kg', Math.round(40 * 0.7) + ' kg', Math.round(40 * 0.05) + ' kg']);
  /* water gauges: 100 px tall, filled to the share of water */
  const g = [...jf.figure.svg.matchAll(/class="water-gauge" data-p="(\d+)" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)].map((r) => [+r[1], +r[2], +r[3]]);
  deepEq(g.map((x) => x[0]), [70, 95]);
  g.forEach(([p, y, h]) => { assert.equal(h, p); assert.equal(y + h, 140); });
  assert.ok(!/>[^<]*38[^<]*</.test(jf.figure.svg), 'the answer is not drawn'); assert.match(jf.figure.svg, />\? kg nước</);
  const nd = A.find((q) => q.id === 'b7-wn-apply-nodules');
  assert.equal(nd.kind, 'real-world');
  assert.equal(A.indexOf(nd), A.findIndex((q) => q.id === 'a-breakfast') + 1);
  assert.match(right(nd), /^Nốt sần ở rễ đậu/);
  assert.ok(!/nốt sần/i.test(nd.figure.svg), 'no nodule label in the picture');
  assert.match(nd.figure.svg, />\?</);
  [jf, nd].forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
});
