/* Vietnamese rewrite checks and export for the fractions lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { load, ROOT } = require('./helpers');
const { scan, check, decode, encode, maths, units } = require('../tools/vi-roundtrip');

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
  const run = (...args) => execFileSync(process.execPath, [path.join(dir, 'tools', 'vi-roundtrip.js'), ...args], { cwd: dir, encoding: 'utf8', stdio: 'pipe' });
  /** A folder for the .md outside the copied repo, like the owner's "Gemini sua tieng Viet/<đợt>". */
  const outside = () => { const o = fs.mkdtempSync(path.join(os.tmpdir(), 'vi-md-out-')); t.after(() => fs.rmSync(o, { recursive: true, force: true })); return o; };
  return { dir, run, outside };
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
  assert.deepEqual(back.items, items.map(({ key, vi, en }) => ({ key, vi, en, viLines: 1 })));
});

test('markdown: tolerates a code fence, bullets and bold field labels, keeps ** inside the text', () => {
  const answer = [
    '```markdown', '# Sửa tiếng Việt · x', '<!-- vi-roundtrip id=semester:science7 · đừng xoá dòng này -->',
    'Luật: vi: không phải một mục', '---', '### `semester-review.js#7`', '- where: intro[1]', '- **en:** Keep this.',
    '- **vi:** **Quang hợp** là gì?   ', '### semester-review.js#8', '**vi**: Câu khác', '```'
  ].join('\n');
  assert.deepEqual(parseMarkdown(answer), { id: 'semester:science7', items: [
    { key: 'semester-review.js#7', en: 'Keep this.', vi: '**Quang hợp** là gì?', viLines: 1 },
    { key: 'semester-review.js#8', vi: 'Câu khác', viLines: 1 }
  ] });
});

test('export-md -> Gemini answer -> apply-md writes good lines and refuses the rest with a resendable .md', (t) => {
  const { dir, run, outside } = sandbox(t);
  const out = outside();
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
    [find('title')]: 'Đề ôn học kỳ 1 · Khoa học tự nhiên 7, bản dài hơn rất nhiều so với giới hạn số từ cho phép ở đây nhé con'  // too long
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
  const { dir, run, outside } = sandbox(t);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.invalid', ...a], { cwd: dir, stdio: 'ignore' });
  git('init', '-q'); git('add', 'js'); git('commit', '-qm', 'base');
  const file = path.join(dir, 'js', 'semester-review.js');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace("vi: 'Làm đề ôn · 20 câu'", "vi: 'Bắt đầu làm đề ôn · 20 câu'"));
  const out = outside();
  run('export-md', 'semester:science7', out, '--new-since', 'HEAD');
  const items = parseMarkdown(fs.readFileSync(path.join(out, 'semester-science7.md'), 'utf8')).items;
  assert.deepEqual(items.map((x) => x.vi), ['Bắt đầu làm đề ôn · 20 câu']);
  // a typo in the ref, or no ref at all, must stop the export instead of quietly exporting every string
  for (const bad of [['--new-since', 'HEADD'], ['--new-since']]) {
    assert.throws(() => run('export-md', 'semester:science7', outside(), ...bad), (e) => /--new-since/.test(String(e.stderr)), bad.join(' '));
  }
  // inside the repo, only a git-ignored folder may hold the .md and its sidecar
  assert.throws(() => run('export-md', 'semester:science7', path.join(dir, 'js', 'tmp-md')), (e) => /not git-ignored/.test(String(e.stderr)));
  assert.ok(!fs.existsSync(path.join(dir, 'js', 'tmp-md')));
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

test('markdown: a vi wrapped over several lines is read in full; text after a blank line is flagged, not dropped', () => {
  const md = ['### lesson.js#1', 'en: One.', 'vi: Dòng đầu của câu', '  và phần sau của câu.', '', '---',
    '### lesson.js#2', 'vi: Câu thứ hai.', '', 'Gemini thêm một đoạn nữa.', '---', '### lesson.js#3', 'vi: Câu ba.', '', '```'].join('\n');
  const items = parseMarkdown(md).items;
  assert.equal(items[0].vi, 'Dòng đầu của câu\nvà phần sau của câu.');
  assert.equal(items[0].viLines, 2);
  assert.equal(items[1].stray, true);
  assert.ok(!items[2].stray, 'blank line, fence and rule after the last line are fine');
});

test('check refuses a line that lost a large part of its words', () => {
  const orig = { vi: 'Hạt đậu đang nảy mầm trong hộp kín làm nước vôi trong vẩn đục. Năng lượng đến từ đâu?', en: 'x', maxWords: 30, svg: false };
  assert.match(check(orig, { vi: 'Hạt đậu nảy mầm làm nước vôi trong đục.', en: 'x' }), /bỏ bớt ý/);
  assert.equal(check(orig, { vi: 'Hạt đậu nảy mầm trong hộp kín làm nước vôi trong đục. Năng lượng từ đâu ra?', en: 'x' }), null);
});

test('apply-md on b7-respiration: Gemini wrapping a long vi: line no longer cuts the sentence', (t) => {
  const { dir, run, outside } = sandbox(t);
  const out = outside();
  run('export-md', 'b7-respiration', out);
  const mdFile = path.join(out, 'b7-respiration.md');
  let md = fs.readFileSync(mdFile, 'utf8');
  const summary = 'Hạt đậu đang nảy mầm trong hộp kín làm nước vôi trong vẩn đục. Phải chăng cây cũng “thở ra” carbon dioxide? Năng lượng cho mọi tế bào sống đến từ đâu?';
  const scenario = 'Con ngâm một nắm hạt đậu xanh cho nảy mầm, rồi đặt đĩa hạt vào một chuông thuỷ tinh kín cùng một cốc nước vôi trong. Nước vôi trong gặp khí carbon dioxide sẽ vẩn đục.';
  assert.ok(md.includes('### lesson.js#66\n') && md.includes('vi: ' + summary + '\n'), 'summary is lesson.js#66');
  assert.ok(md.includes('### lesson.js#89\n') && md.includes('vi: ' + scenario + '\n'), 'scenario is lesson.js#89');
  // exactly what Gemini desktop returned in the review: the same summary wrapped, and an edited scenario wrapped
  md = md.replace('vi: ' + summary + '\n', 'vi: Hạt đậu đang nảy mầm trong hộp kín làm nước vôi trong vẩn đục.\nPhải chăng cây cũng “thở ra” carbon dioxide? Năng lượng cho mọi tế bào sống đến từ đâu?\n');
  const edited = 'Con ngâm một nắm đậu xanh cho nảy mầm, rồi đặt đĩa hạt vào chuông thuỷ tinh kín cùng một cốc nước vôi trong. Nước vôi trong gặp khí carbon dioxide sẽ vẩn đục.';
  md = md.replace('vi: ' + scenario + '\n', 'vi: Con ngâm một nắm đậu xanh cho nảy mầm, rồi đặt đĩa hạt vào chuông thuỷ tinh kín\ncùng một cốc nước vôi trong.\nNước vôi trong gặp khí carbon dioxide sẽ vẩn đục.\n');
  fs.writeFileSync(path.join(out, 'b7-respiration-da-sua.md'), '```markdown\n' + md + '```\n');
  const log = run('apply-md', path.join(out, 'b7-respiration-da-sua.md'));
  assert.match(log, /accepted 1, unchanged \d+, rejected 0/);
  const src = fs.readFileSync(path.join(dir, 'lessons', 'b7-respiration', 'lesson.js'), 'utf8');
  assert.ok(src.includes(summary), 'the wrapped but unchanged summary keeps both questions');
  assert.ok(src.includes(edited), 'the edited scenario is written in full, last sentence included');
  // the answer must belong to the exported file
  fs.writeFileSync(path.join(out, 'b7-photosynthesis.md'), md);
  assert.throws(() => run('apply-md', 'b7-respiration', path.join(out, 'b7-photosynthesis.md')), (e) => /does not look like/.test(String(e.stderr)));
});

test('check refuses changed maths: names, relation and operation signs, minus signs, cubic units', () => {
  const C = (vi, next) => check({ vi, en: 'e', maxWords: 40, svg: false }, { vi: next, en: 'e' });
  const refused = [
    ['Cạnh AB đối diện với ∠C = 40°.', 'Cạnh AB đối diện với ∠B = 40°.'],
    ['Vì AB < BC nên góc nào lớn hơn?', 'Vì AB > BC nên góc nào lớn hơn?'],
    ['Con tìm được x = 10.', 'Con tìm được x = −10.'],
    ['Con tìm được x = 10.', 'Con tìm được x = -10.'],
    ['Viết a · a · a gọn lại.', 'Viết a + a + a gọn lại.'],
    ['Tính giá trị P(−1).', 'Tính giá trị P(1).'],
    ['Hộp có thể tích 8 cm³.', 'Hộp có thể tích 8 dm³.'],
    ['Đường thẳng MP ⊥ AB.', 'Đường thẳng MN ⊥ AB.'],
    ['Con chia 12 : 3 nhé.', 'Con chia 12 / 3 nhé.']
  ];
  for (const [vi, next] of refused) assert.match(C(vi, next) || '', /đổi (kí hiệu toán|đơn vị)/, vi + ' -> ' + next);
  // ordinary prose edits stay allowed: a colon used as punctuation, Vietnamese capitals, ranges with an en dash
  const fine = [
    ['Lý do: con quên nhân với 2.', 'Lý do là con quên nhân với 2.'],
    ['Bước 2: Đo lại chiều dài.', 'Bước 2, con đo lại chiều dài.'],
    ['Ở Hà Nội, trời 25–35 °C.', 'Trời Hà Nội khoảng 25–35 °C.'],
    ['Cạnh AB đối diện với ∠C = 40°.', 'Cạnh AB nằm đối diện ∠C = 40°.']
  ];
  for (const [vi, next] of fine) assert.equal(C(vi, next), null, vi + ' -> ' + next);
});

/* ---------- Gemini drops the colon that joins two ideas (mock exams, months 3–5) ---------- */
// The three lines Gemini desktop rewrote in exam-toan3-t3/t4 that apply-md refused as "đổi kí hiệu toán" (and one more it
// still must refuse). docs/VIET-STYLE.md asks to avoid a colon joining two ideas, so Gemini drops it very often.
const GEMINI_T3_5 = {
  dropped: [
    ['Số liền sau thì thêm 1: 99 999 + 1 = 100 000.', 'Số liền sau thì thêm 1, nên 99 999 + 1 = 100 000.'],                        // toan3-t3.js#41
    ['Kim dài chỉ số 10 (50 phút): 8 giờ 50 phút.', 'Kim dài chỉ số 10 (50 phút), tức 8 giờ 50 phút.'],                                 // toan3-t4.js#16
    ['Con lấy 19 − 10. Giờ buổi chiều, tối thì trừ 12: 19 − 12 = 7.', 'Con lấy 19 − 10 rồi. Đổi giờ buổi chiều, tối thì trừ 12, tức 19 − 12 = 7.']   // toan3-t4.js#22
  ],
  // toan3-t4.js#88: "=" and "−" written as words. That is a real change of maths signs, refused on purpose.
  signsAsWords: ['Tiền trả lại = tiền đưa − giá tiền: 50 000 − 28 000 = 22 000 (đồng).', 'Tiền trả lại bằng tiền đưa trừ giá tiền: 50 000 − 28 000 = 22 000 (đồng).']
};

test('check accepts a dropped colon that joined two ideas (Gemini, mock exams months 3–5)', () => {
  const C = (vi, next) => check({ vi, en: 'e', maxWords: 40, svg: false }, { vi: next, en: 'e' });
  for (const [vi, next] of GEMINI_T3_5.dropped) assert.equal(C(vi, next), null, vi + ' -> ' + next);
  assert.match(C(...GEMINI_T3_5.signsAsWords) || '', /đổi kí hiệu toán/);
  // the prose colon is not a maths sign, the division colon is
  assert.deepEqual(maths('Trừ 12: 19 − 12 = 7.'), ['−', '=']);
  assert.deepEqual(maths('Con chia 12 : 3 = 4, tỉ lệ 3 : 4 = 3/4, lúc 14:00.'), [':', '=', ':', '=', '/', ':']);
  assert.deepEqual(maths('v = s : t, 120 m : 40 s, 80° : 2, x⁵ : x²'), ['=', ':', ':', ':', ':']);
});

test('check still refuses a division colon that is changed or dropped', () => {
  const C = (vi, next) => check({ vi, en: 'e', maxWords: 40, svg: false }, { vi: next, en: 'e' });
  const refused = [
    ['Con chia 12 : 3 = 4.', 'Con chia 12 cho 3 = 4.'],
    ['Con chia 12 : 3 = 4.', 'Con chia 12 / 3 = 4.'],
    ['Con chia 12 : 3 = 4.', 'Con chia 12: 3 = 4.'],               // now reads as prose: a sign is gone
    ['Tỉ lệ 3 : 4 = 3/4.', 'Tỉ lệ 3 trên 4 = 3/4.'],
    ['Mỗi khoảng là (36 000 − 30 000) : 6 = 1 000.', 'Mỗi khoảng là (36 000 − 30 000), chia 6 = 1 000.'],
    ['Đồng hồ số ghi 14:00.', 'Đồng hồ số ghi 14 00.'],
    ['Đếm thẻ: 3 thẻ.', 'Đếm thẻ 12 : 4 rồi 3 thẻ.'],                // a division sign added is refused too (and a number)
    // operands that are lowercase letters, units, powers, degrees or ions (p7-speed, m7-proportion, m8-poly-ops, m7-angles, c7-molecules)
    ['Công thức v = s : t.', 'Công thức v = s nhân t.'],
    ['Công thức v = s : t.', 'Công thức v = s, t.'],
    ['Tốc độ 120 m : 40 s = 3 m/s.', 'Tốc độ 120 m và 40 s = 3 m/s.'],
    ['Tìm x, biết x : 2 = 5.', 'Tìm x, biết x chia 2 = 5.'],
    ['Tỉ lệ thức a : b = c : d.', 'Tỉ lệ thức a: b = c: d.'],
    ['Tỉ lệ thức a : b = c : d.', 'Tỉ lệ thức a : b = c, d.'],
    ['Chia 8x³ : 4x = 2x².', 'Chia 8x³ cho 4x = 2x².'],
    ['Góc 80° : 2 = 40°.', 'Góc 80° chia đôi = 40°.'],
    ['Tỉ lệ Na⁺ : Cl⁻ = 1 : 1.', 'Tỉ lệ Na⁺ với Cl⁻ = 1 : 1.']
  ];
  for (const [vi, next] of refused) assert.match(C(vi, next) || '', /đổi (kí hiệu toán|số)/, vi + ' -> ' + next);
  // rewording around a division that keeps it is fine
  assert.equal(C('Công thức v = s : t.', 'Con nhớ công thức v = s : t.'), null);
  assert.equal(C('Tốc độ 120 m : 40 s = 3 m/s.', 'Tốc độ là 120 m : 40 s = 3 m/s.'), null);
});

test('check: the old rules still run next to the colon fix', () => {
  const orig = { vi: 'Con vẽ **đoạn thẳng** dài 3 cm, rồi đo lại lần 2: AB = 3 cm.', en: 'e', maxWords: 18, svg: false };
  const C = (vi) => check(orig, { vi, en: 'e' });
  assert.equal(C('Con vẽ **đoạn thẳng** dài 3 cm, rồi đo lại lần 2 thì AB = 3 cm.'), null, 'prose colon dropped');
  const refused = [
    ['đổi số', 'Con vẽ **đoạn thẳng** dài 4 cm, rồi đo lại lần 2 thì AB = 4 cm.'],
    ['đổi đơn vị', 'Con vẽ **đoạn thẳng** dài 3 cm, rồi đo lại lần 2 thì AB = 3 dm.'],
    ['đổi phần \\*\\*đậm\\*\\*', 'Con vẽ đoạn thẳng dài 3 cm, rồi đo lại lần 2 thì AB = 3 cm.'],
    ['đổi kí hiệu toán', 'Con vẽ **đoạn thẳng** dài 3 cm, rồi đo lại lần 2 thì AC = 3 cm.'],
    ['đổi kí hiệu toán', 'Con vẽ **đoạn thẳng** dài 3 cm, rồi đo lại lần 2 thì AB < 3 cm.'],
    ['quá 18 từ', 'Con hãy vẽ một **đoạn thẳng** dài 3 cm, rồi con đo lại thật kĩ lần 2 thì thấy AB = 3 cm.'],
    ['bỏ bớt ý', '**đoạn thẳng** 3 cm, 2 AB = 3 cm.'],
    ['vi rỗng', ' '],
    ['đổi en', null]
  ];
  for (const [why, vi] of refused) assert.match((vi === null ? check(orig, { vi: orig.vi + ' ', en: 'x' }) : C(vi)) || '', new RegExp(why), why);
  // vi on several lines (Gemini wrapped it) is checked as a whole: dropping the joining colon there is fine too
  assert.equal(C('Con vẽ **đoạn thẳng** dài 3 cm,\nrồi đo lại lần 2 thì AB = 3 cm.'), null);
  // a word unit at the start of a sentence counts the same as in the middle ("Giờ" = "giờ"); symbols keep their case
  assert.deepEqual(units('Giờ buổi chiều trừ 12 giờ.'), ['giờ', 'giờ']);
  assert.deepEqual(units('Lực 5 N kéo vật 2 m.'), ['N', 'm']);
});

test('markdown: a broken vi: field line is flagged, not silently skipped', () => {
  const md = ['### a.js#1', 'en: One.', 'vi Câu một mất dấu hai chấm.', '---',
    '### a.js#2', 'en: Two.', '- **vi** - Câu hai sai nhãn.', '---',
    '### a.js#3', 'en: Three.', 'Câu ba không còn nhãn vi.', '---',
    '### a.js#4', 'en: Four.', '---',
    '### a.js#5', 'where: x', 'Ghi chú của Gemini.', 'vi: Câu năm vẫn đúng.'].join('\n');
  const items = parseMarkdown(md).items;
  assert.deepEqual(items.slice(0, 3).map((x) => [x.vi, x.broken]), [
    ['vi Câu một mất dấu hai chấm.', true], ['- **vi** - Câu hai sai nhãn.', true], ['Câu ba không còn nhãn vi.', true]]);
  assert.deepEqual(items[3], { key: 'a.js#4', en: 'Four.' }, 'no vi line and nothing else: left unchanged as before');
  assert.deepEqual(items[4], { key: 'a.js#5', vi: 'Câu năm vẫn đúng.', viLines: 1 }, 'a note before a good vi line is still ignored');
});

test('markdown: two vi: lines in one item (two versions) are flagged, never one picked silently', () => {
  const items = parseMarkdown(['### a.js#1', 'en: One.', 'vi: Bản một.', 'vi: Bản hai.', '---', '### a.js#2', '- **vi:** Câu hai.'].join('\n')).items;
  assert.equal(items[0].vi, 'Bản một.');
  assert.equal(items[0].twoVi, true);
  assert.ok(!items[1].twoVi);
});

test('apply-md on a mock exam: a dropped joining colon is accepted; division, broken vi line, two vi lines, wrong key, too long are refused', (t) => {
  const { dir, run, outside } = sandbox(t);
  const out = outside();
  run('export-md', 'exam:toan3-t3', out);
  const mdFile = path.join(out, 'exam-toan3-t3.md');
  let md = fs.readFileSync(mdFile, 'utf8');
  const keyOf = (vi) => { const m = md.match(new RegExp('### (\\S+)\\n(?:(?!### )[\\s\\S])*?\\nvi: ' + vi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\n')); assert.ok(m, vi); return m[1]; };
  const swap = (from, to) => { assert.ok(md.includes(from), from); md = md.replace(from, to); };
  const colon = 'Đúng rồi. Tuần 2: 12 500 + 2 300 = 14 800. Cả hai tuần: 12 500 + 14 800 = 27 300.';
  const colonFixed = 'Đúng rồi. Tuần 2 có 12 500 + 2 300 = 14 800. Cả hai tuần có 12 500 + 14 800 = 27 300.';
  const division = 'Mỗi khoảng là (36 000 − 30 000) : 6 = 1 000. Mũi tên cách 30 000 bốn khoảng, nên chỉ 34 000.';
  const broken = 'Các thẻ số trong hình tạo thành số nào?';
  const wrongKey = 'Con đổi chỗ hàng chục và hàng đơn vị. Có 5 thẻ 1 nên hàng đơn vị là 5, còn hàng chục là 0.';
  const tooLong = 'Ba thẻ 10 000, bốn thẻ 1 000, hai thẻ 100 và năm thẻ 1.';
  const twoVi = 'Con quên viết số 0 ở hàng chục. Không có thẻ 10 nào thì hàng chục vẫn phải ghi 0, số có đủ năm chữ số.';
  const keys = [colon, division, broken, wrongKey, tooLong, twoVi].map(keyOf);
  swap('vi: ' + colon + '\n', 'vi: Đúng rồi. Tuần 2 có 12 500 + 2 300 = 14 800.\nCả hai tuần có 12 500 + 14 800 = 27 300.\n');   // wrapped, as Gemini does
  swap('vi: ' + division + '\n', 'vi: Mỗi khoảng là (36 000 − 30 000) chia 6 = 1 000. Mũi tên cách 30 000 bốn khoảng, nên chỉ 34 000.\n');
  swap('vi: ' + broken + '\n', 'vi Các thẻ số trong hình ghép thành số nào?\n');
  swap('### ' + keys[3] + '\n', '### toan3-t3-sua.js#' + keys[3].split('#')[1] + '\n');
  swap('vi: ' + tooLong + '\n', 'vi: Con thấy có ba thẻ 10 000, có bốn thẻ 1 000, lại có hai thẻ 100 và cuối cùng là năm thẻ 1 nữa đó con, nhìn kĩ nhé.\n');
  swap('vi: ' + twoVi + '\n', 'vi: ' + twoVi + '\nvi: Con quên ghi số 0 ở hàng chục. Không có thẻ 10 thì hàng chục vẫn ghi 0, đủ năm chữ số.\n');
  fs.writeFileSync(path.join(out, 'exam-toan3-t3-da-sua.md'), '```markdown\n' + md + '```\n');

  const log = run('apply-md', path.join(out, 'exam-toan3-t3-da-sua.md'));
  assert.match(log, /accepted 1, unchanged \d+, rejected 5/);
  assert.match(log, new RegExp('missing from the answer \\(kept\\) 1: ' + keys[3].replace('.', '\\.')));
  const src = fs.readFileSync(path.join(dir, 'exams', 'toan3-t3.js'), 'utf8');
  assert.ok(src.includes("'" + colonFixed + "'"), 'the line without the joining colon is written');
  for (const old of [division, broken, wrongKey, tooLong]) assert.ok(src.includes("'" + old + "'"), 'refused line keeps the old text: ' + old);
  const rejected = fs.readFileSync(path.join(out, 'exam-toan3-t3.rejected.md'), 'utf8');
  const reasons = Object.fromEntries(parseMarkdown(rejected).items.map((x) => [x.key, (rejected.split('### ' + x.key + '\n')[1].match(/lý do bị từ chối: (.*)/) || [])[1]]));
  assert.match(reasons[keys[1]], /^đổi kí hiệu toán: \[− : =\] -> \[− =\]/);
  assert.match(reasons[keys[2]], /không thấy dòng "vi:"/);
  assert.match(reasons['toan3-t3-sua.js#' + keys[3].split('#')[1]], /key lạ/);
  assert.match(reasons[keys[4]], /^quá \d+ từ/);
  assert.match(reasons[keys[5]], /hai dòng "vi:"/);
  assert.ok(!rejected.includes('undefined'), 'an unknown key is written with blank where/maxWords, not "undefined"');
});
