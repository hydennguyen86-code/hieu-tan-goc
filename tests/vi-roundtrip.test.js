/* Vietnamese rewrite checks and export for the fractions lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { load, ROOT } = require('./helpers');
const { scan, check, decode, encode } = require('../tools/vi-roundtrip');

test('check accepts a rewrite that preserves the number, unit, bold text and English', () => {
  const orig = { vi: 'Con vẽ **đoạn thẳng** dài 3 cm.', en: 'Draw a **line segment** 3 cm long.', maxWords: 7, svg: false };
  assert.equal(check(orig, { vi: 'Vẽ **đoạn thẳng** dài 3 cm nhé.', en: orig.en }), null);
});

test('check rejects a changed fraction or a missing number', () => {
  const orig = { vi: 'Tô 3 phần, tức là 3/4 cái bánh.', en: 'Colour 3 pieces, or 3/4 of the cake.', maxWords: 14, svg: false };
  assert.match(check(orig, { vi: 'Tô 3 phần, tức là 3/5 cái bánh.', en: orig.en }), /\S/, 'changed denominator');
  assert.match(check(orig, { vi: 'Tô số phần bằng 3/4 cái bánh.', en: orig.en }), /\S/, 'removed standalone 3');
});

test('check rejects changes to units, bold text or English, extra words, and empty Vietnamese', () => {
  const orig = { vi: 'Con vẽ **đoạn thẳng** dài 3 cm.', en: 'Draw a **line segment** 3 cm long.', maxWords: 7, svg: false };
  const cases = [
    ['changed unit', 'Con vẽ **đoạn thẳng** dài 3 m.', orig.en],
    ['removed bold marks', 'Con vẽ đoạn thẳng dài 3 cm.', orig.en],
    ['changed bold text', 'Con vẽ **đường thẳng** dài 3 cm.', orig.en],
    ['exceeded word limit', 'Con hãy vẽ **đoạn thẳng** dài 3 cm.', orig.en],
    ['changed English', orig.vi, 'Draw a 3 cm **line segment**.'],
    ['empty Vietnamese', '', orig.en],
    ['whitespace-only Vietnamese', ' \n ', orig.en]
  ];
  for (const [label, vi, en] of cases) assert.match(check(orig, { vi, en }), /\S/, label);
});

test('check applies the character limit only to SVG text', () => {
  const orig = { vi: 'Chia bánh.', en: 'Divide the cake.', maxWords: 3, svg: true };
  const atLimit = { vi: 'Cắt bánh ra', en: orig.en };  // 11 characters, up 10%
  const overLimit = { vi: 'Cắt bánh ra.', en: orig.en };  // 12 characters, up 20%
  const longer = { vi: 'Chia bánh ra.', en: orig.en };  // 13 characters, up 30%
  assert.equal(check(orig, atLimit), null);
  assert.match(check(orig, overLimit), /\S/);
  assert.equal(check({ ...orig, svg: false }, longer), null);
});

test('encode and decode preserve quotes, backslashes, newlines and Vietnamese letters', () => {
  const original = "Dấu nháy ' và dấu \\ ở đây.\nTiếng Việt";
  const escaped = encode(original);
  assert.equal(escaped, String.raw`Dấu nháy \' và dấu \\ ở đây.\nTiếng Việt`);
  assert.equal(decode(escaped), original);
});

test('scan finds bilingual literals in source order and flags SVG labels', () => {
  const src = String.raw`
    q('Dấu nháy \'đơn\'', 'It\'s a single quote');
    ({ vi: 'phân số', en: 'fraction' });
    T(200, 180, 'tử số', 'numerator', { size: 20 });
    T(x + 165, y + 150, 'mẫu số', 'denominator', { size: 20 });
    T(+(px + w / 2).toFixed(1), y, 'bằng nhau', 'equal', { size: 20 });
    ['một nửa', 'one half'];
    ['half', 'halves'];
    S.biText(320, 225, { vi: 'Tô màu', en: 'Colour' }, { size: 17 });
  `;
  assert.deepEqual(scan(src).map(({ vi, en, svg }) => [vi, en, svg]), [
    ["Dấu nháy 'đơn'", "It's a single quote", false],
    ['phân số', 'fraction', false],
    ['tử số', 'numerator', true],
    ['mẫu số', 'denominator', true],
    ['bằng nhau', 'equal', true],
    ['một nửa', 'one half', true],
    ['Tô màu', 'Colour', true]
  ]);
});

test('export writes bilingual items with unique keys and the fractions lesson word limits', (t) => {
  const id = 'm4-fractions';
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vi-roundtrip-'));
  t.after(() => fs.rmSync(outDir, { recursive: true, force: true }));
  execFileSync(process.execPath, ['tools/vi-roundtrip.js', 'export', id, outDir], { cwd: ROOT });
  const items = JSON.parse(fs.readFileSync(path.join(outDir, id + '.json'), 'utf8'));

  assert.ok(Array.isArray(items) && items.length > 0);
  const keys = new Set();
  for (const item of items) {
    assert.deepEqual(Object.keys(item).sort(), ['en', 'key', 'maxWords', 'vi', 'where']);
    const { key, where, vi, en, maxWords } = item;
    assert.match(key, /^(lesson|widgets)\.js#\d+$/);
    assert.ok(!keys.has(key), `duplicate key ${key}`);
    keys.add(key);
    assert.match(where, /\S/, key);
    assert.equal(typeof vi, 'string', key);
    assert.equal(typeof en, 'string', key);
    assert.notEqual(vi, en, key);
    assert.ok(Number.isInteger(maxWords) && maxWords > 0, key);
  }
  assert.ok(items.some(({ key }) => key.startsWith('widgets.js#')), 'widget text is exported');

  const { KL } = load({ lessons: [id] });
  const { why, summary } = KL.lessons[id].steps;
  const chainPaths = [];
  why.blocks.forEach((block, blockIndex) => {
    if (block.type !== 'chain') return;
    block.items.forEach((item, itemIndex) => chainPaths.push(`steps.why.blocks[${blockIndex}].items[${itemIndex}].text`));
  });
  const keyPointPaths = Array.from(summary.keyPoints, (item, index) => `steps.summary.keyPoints[${index}].text`);
  const chainTexts = items.filter(({ where }) => /^steps\.why\.blocks\[\d+\]\.items\[\d+\]\.text$/.test(where));
  const keyPointTexts = items.filter(({ where }) => /^steps\.summary\.keyPoints\[\d+\]\.text$/.test(where));
  assert.deepEqual(chainTexts.map(({ where }) => where).sort(), chainPaths.sort());
  assert.deepEqual(keyPointTexts.map(({ where }) => where).sort(), keyPointPaths.sort());
  for (const { where, maxWords } of chainTexts) assert.equal(maxWords, 14, where);
  for (const { where, maxWords } of keyPointTexts) assert.equal(maxWords, 8, where);
});

/* ---------- Markdown round trip (export-md / apply-md) ---------- */
const { toMarkdown, parseMarkdown } = require('../tools/vi-roundtrip');

/** A throwaway copy of the app (apply-md writes into source files, so never run it on the real tree). */
function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vi-md-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  ['js', 'lessons', 'vendor', 'exams', 'tools'].forEach((d) => fs.cpSync(path.join(ROOT, d), path.join(dir, d), { recursive: true }));
  fs.mkdirSync(path.join(dir, 'tests'));
  fs.copyFileSync(path.join(ROOT, 'tests', 'helpers.js'), path.join(dir, 'tests', 'helpers.js'));
  const run = (...args) => execFileSync(process.execPath, [path.join(dir, 'tools', 'vi-roundtrip.js'), ...args], { cwd: dir, encoding: 'utf8' });
  return { dir, run };
}

test('markdown: every item has a fixed key heading, en, maxWords and a vi line, and parses back unchanged', () => {
  const items = [
    { key: 'lesson.js#3', where: 'steps.why.blocks[0].text', vi: 'Lá cây **hấp thụ** 2 thứ.\nDòng hai', en: 'Leaves **absorb** 2 things.', maxWords: 9 },
    { key: 'khtn7-t1.js#12', where: 'questions[0].prompt', vi: '**Quang hợp** cần gì?', en: 'What does **photosynthesis** need?', maxWords: 6 }
  ];
  const md = toMarkdown('b7-photosynthesis', items, 7);
  assert.match(md, /<!-- vi-roundtrip id=b7-photosynthesis/);
  assert.match(md, /maxWords/);
  assert.match(md, /```markdown/, 'tells Gemini to answer inside one markdown code block');
  for (const x of items) {
    assert.ok(md.includes('### ' + x.key + '\n'), x.key);
    assert.ok(md.includes('maxWords: ' + x.maxWords + '\n'), x.key);
  }
  const back = parseMarkdown(md);
  assert.equal(back.id, 'b7-photosynthesis');
  assert.deepEqual(back.items, items.map(({ key, vi, en }) => ({ key, vi, en })));
});

test('markdown: tolerates a code fence, bullets and bold field labels, keeps ** inside the text', () => {
  const answer = [
    '```markdown', '# Sửa tiếng Việt · x', '<!-- vi-roundtrip id=semester:science7 · đừng xoá dòng này -->',
    'Luật: vi: không phải một mục', '---', '### `semester-review.js#7`', '- where: intro[1]', '- **en:** Keep this.',
    '- **vi:** **Quang hợp** là gì?   ', '### semester-review.js#8', '**vi**: Câu khác', 'vi: dòng vi thứ hai bị bỏ qua', '```'
  ].join('\n');
  assert.deepEqual(parseMarkdown(answer), { id: 'semester:science7', items: [
    { key: 'semester-review.js#7', en: 'Keep this.', vi: '**Quang hợp** là gì?' },
    { key: 'semester-review.js#8', vi: 'Câu khác' }
  ] });
});

test('export-md -> Gemini answer -> apply-md writes good lines and refuses the rest with a resendable .md', (t) => {
  const { dir, run } = sandbox(t);
  const out = path.join(dir, 'gemini', 'dot-thu');
  run('export-md', 'semester:science7', out);
  const mdFile = path.join(out, 'semester-science7.md');
  assert.ok(fs.existsSync(path.join(out, '.vi-roundtrip', 'semester-science7.orig.json')), 'sidecar kept next to the .md, hidden');
  const md = fs.readFileSync(mdFile, 'utf8');
  const exported = parseMarkdown(md).items;
  assert.ok(exported.length >= 5, 'title, entry, intro and labels are exported');
  assert.ok(!md.includes('Nộp bài và xem lời giải'), 'page buttons are not part of the exam text');
  assert.ok(!md.includes('Hô hấp tế bào diễn ra ở đâu?'), 'questions borrowed from lessons are not exported');
  const find = (where) => {
    const m = md.match(new RegExp('### (\\S+)\\n\\nwhere: ' + where.replace(/[[\]]/g, '\\$&') + '\\n'));
    assert.ok(m, where);
    return m[1];
  };
  const edits = {
    [find('intro[0]')]: '20 câu, làm trong khoảng 30 phút. Nộp bài xong con xem lời giải và điểm từng phần.',   // fine
    [find('entry')]: 'Làm đề ôn · 25 câu',                                                                         // number changed
    [find('title')]: 'Đề ôn học kỳ 1 · Khoa học tự nhiên 7 · bản dài hơn rất nhiều so với giới hạn số từ cho phép ở đây nhé con'  // too long
  };
  let answer = '```markdown\n' + md.replace(/### (\S+)\n([\s\S]*?)\nvi: [^\n]*/g, (all, key, mid) => edits[key] ? '### ' + key + '\n' + mid + '\nvi: ' + edits[key] : all) + '```\n';
  answer = answer.replace(/en: Add 3 magnetism questions if on your syllabus\nvi: [^\n]*/, 'en: Add 3 magnet questions\nvi: Thêm 3 câu về nam châm');   // en changed
  fs.writeFileSync(mdFile, answer);

  const log = run('apply-md', mdFile);
  assert.match(log, /accepted 1, unchanged \d+, rejected 3/);
  const src = fs.readFileSync(path.join(dir, 'js', 'semester-review.js'), 'utf8');
  assert.ok(src.includes("vi: '20 câu, làm trong khoảng 30 phút."), 'accepted line written');
  assert.ok(src.includes("vi: 'Làm đề ôn · 20 câu'"), 'refused line keeps the old text');
  const rejected = fs.readFileSync(path.join(out, 'semester-science7.rejected.md'), 'utf8');
  assert.match(rejected, /lý do bị từ chối: đổi số/);
  assert.match(rejected, /lý do bị từ chối: quá \d+ từ/);
  assert.match(rejected, /lý do bị từ chối: đổi en/);
  assert.equal(parseMarkdown(rejected).items.length, 3, 'the refused lines can be sent again as they are');
});

test('export-md --new-since only lists text that is new since a git ref', (t) => {
  const { dir, run } = sandbox(t);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.invalid', ...a], { cwd: dir, stdio: 'ignore' });
  git('init', '-q'); git('add', 'js'); git('commit', '-qm', 'base');
  const file = path.join(dir, 'js', 'semester-review.js');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace("vi: 'Làm đề ôn · 20 câu'", "vi: 'Bắt đầu làm đề ôn · 20 câu'"));
  run('export-md', 'semester:science7', path.join(dir, 'out'), '--new-since', 'HEAD');
  const items = parseMarkdown(fs.readFileSync(path.join(dir, 'out', 'semester-science7.md'), 'utf8')).items;
  assert.deepEqual(items.map((x) => x.vi), ['Bắt đầu làm đề ôn · 20 câu']);
});

test('export-md works for lessons and monthly exams too (one .md each)', (t) => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'vi-md-out-'));
  t.after(() => fs.rmSync(out, { recursive: true, force: true }));
  execFileSync(process.execPath, ['tools/vi-roundtrip.js', 'export-md', 'b7-respiration', out], { cwd: ROOT });
  execFileSync(process.execPath, ['tools/vi-roundtrip.js', 'export-md', 'exam:khtn7-t1', out], { cwd: ROOT });
  for (const f of ['b7-respiration.md', 'exam-khtn7-t1.md']) {
    const { id, items } = parseMarkdown(fs.readFileSync(path.join(out, f), 'utf8'));
    assert.equal(id, f === 'b7-respiration.md' ? 'b7-respiration' : 'exam:khtn7-t1');
    assert.ok(items.length > 20, f);
    assert.ok(items.every((x) => x.vi && x.en), f);
  }
});
