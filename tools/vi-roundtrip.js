#!/usr/bin/env node
/* Vietnamese round trip: let another model polish the `vi` text WITHOUT touching the .js files.
 *
 * Ids it understands:
 *   <lessonId>          a lesson (lessons/<id>/lesson.js + widgets.js)
 *   exam:<name>         a monthly mock exam (exams/<name>.js)
 *   semester:<key>      a semester review, KL.semesterExams.<key> (js/semester-*.js). Only the exam's OWN text is exported
 *                       (title, intro, labels, group titles, its own questions); questions borrowed from lessons are not,
 *                       nor the page's buttons. Example: semester:science7, semester:math7.
 *
 * JSON (another agent edits the file):
 *   node tools/vi-roundtrip.js export <id> [outDir] [--new-since <git-ref>]   -> <outDir>/<base>.json (default outDir: scratchpad/vi)
 *   node tools/vi-roundtrip.js apply  <id> [file]                             -> writes accepted `vi` back into the .js file(s)
 *
 * Markdown (the owner pastes the file into Gemini desktop and pastes the answer back into the same file):
 *   node tools/vi-roundtrip.js export-md <id> <outDir> [--new-since <git-ref>]  -> <outDir>/<base>.md (+ <outDir>/.vi-roundtrip/<base>.orig.json)
 *   node tools/vi-roundtrip.js apply-md  [<id>] <file.md>                       -> writes accepted `vi` back; refused lines go to <base>.rejected.md
 *   One .md per lesson/exam. Each string is one "### <key>" section with fixed lines where:, maxWords:, en: and the vi: line
 *   Gemini rewrites. The head of the file tells Gemini the rules and to answer with the whole file inside one ```markdown block
 *   (so the ** marks survive copying). apply-md reads the original text and maxWords from the hidden sidecar, never from the .md.
 *   A vi: wrapped over several lines (Gemini desktop does that) is read in full and joined; extra text after a blank line in the
 *   same item is refused, never cut. export-md refuses an output folder inside the repo unless git ignores it (scratchpad/).
 *
 * --new-since <ref>: export only strings that are new or changed compared with that git ref (e.g. origin/qoder-noi-dung),
 *   so Gemini only sees the text written in this batch. A missing or unknown ref is an error (never a silent full export). <base> is the id with ":" replaced by "-" (exam-toan3-t1, semester-science7).
 *
 * The JSON is a list of { key, where, vi, en, maxWords }. Edit only `vi`. Keys look like "lesson.js#17" (17th
 * bilingual pair in that file); a sidecar <id>.orig.json keeps the original text so `apply` can check every change.
 * `apply` / `apply-md` REFUSE a line (and keep the old text) when it:
 *   - changes a number, a unit, a maths sign or name (AB, ∠C, <, =, ·, a minus sign…) or a **bold** part, or `en` or the key
 *     (a division colon "12 : 3" is a maths sign; a colon joining two ideas, "thêm 1: 99 999 + 1", may be dropped);
 *   - (apply-md) has no readable `vi:` line but other text in its section (the field line broke, e.g. "vi Câu…"),
 *     or two `vi:` lines;
 *   - has more words than maxWords, or (6+ word lines) loses more than 40% of its words, which usually means a dropped idea;
 *   - is text inside an SVG picture and is more than 10% longer (in characters) than before.
 * Refused lines are printed with the reason and written to <base>.rejected.json / .rejected.md (plus `reason`), ready to resend.
 * Pairs picked up: q('vi', 'en') · { vi: '…', en: '…' } · T(x, y, 'vi', 'en', …) · ['vi', 'en'] (SVG titles). Text built by
 * string concatenation (mostly widget messages) is not exported. Pairs whose vi equals en (numbers, formulas) are skipped.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { load, ROOT } = require('../tests/helpers');

const STR = "'((?:[^'\\\\\\n]|\\\\.)*)'";
const PATTERNS = [
  { svg: false, re: new RegExp('\\bq\\(\\s*' + STR + ',\\s*' + STR + '\\s*\\)', 'g') },
  { svg: false, re: new RegExp('\\bvi:\\s*' + STR + ',\\s*en:\\s*' + STR, 'g') },
  { svg: true, re: new RegExp('\\bT\\([^,()]*(?:\\([^()]*\\)[^,()]*)*,[^,()]*(?:\\([^()]*\\)[^,()]*)*,\\s*' + STR + ',\\s*' + STR, 'g') },
  { svg: true, viOnly: true, re: new RegExp('\\[\\s*' + STR + ',\\s*' + STR + '\\s*\\]', 'g') }
];
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const UNITS = ['mm', 'cm', 'dm', 'm', 'km', 'cm²', 'm²', 'dm²', 'km²', 'mm³', 'cm³', 'dm³', 'm³', 'g', 'kg', 'mg', 'ml', 'l', 'lít', 'N', 'kN', '°', '°C', '%', 'đồng', 'giờ', 'phút', 'giây', 'ngày', 'tuần', 'tháng', 'năm', 'Hz', 'dB', 'm/s', 'km/h'];

function decode(s) { return s.replace(/\\(u[0-9a-fA-F]{4}|.)/g, (m, c) => c[0] === 'u' && c.length === 5 ? String.fromCharCode(parseInt(c.slice(1), 16)) : c === 'n' ? '\n' : c === 't' ? '\t' : c); }
function encode(s) { return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n'); }
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const numbers = (s) => (s.match(/\d+(?:[.,]\d+)*(?:\/\d+)?/g) || []).sort();
const bolds = (s) => (s.match(/\*\*[\s\S]*?\*\*/g) || []);
/** Units written as Vietnamese words count the same at the start of a sentence ("Giờ" = "giờ"); symbols keep their case (N, m). */
const WORD_UNITS = ['lít', 'đồng', 'giờ', 'phút', 'giây', 'ngày', 'tuần', 'tháng', 'năm'];
const units = (s) => s.split(/[^\p{L}\p{N}°²%/]+/u).map((w) => (WORD_UNITS.indexOf(w.toLowerCase()) >= 0 ? w.toLowerCase() : w))
  .filter((w) => UNITS.indexOf(w) >= 0).sort();
/** Maths in order: capital-letter names standing alone (AB, ∠C, MP, P(…)), relation and operation signs, and the minus
 *  sign of a negative number ("-" or "−" before a digit). "/" counts only between numbers/names. ":" is division or a ratio
 *  whenever a space stands before it, whatever the operands ("12 : 3", "v = s : t", "120 m : 40 s", "8x³ : 4x", "80° : 2",
 *  "a : b = c : d", "Na⁺ : Cl⁻"): Vietnamese prose never puts a space before a colon. Written tight it counts only between
 *  numbers/names ("14:00", "3:4"). A colon stuck to the word before it and followed by a space ("thêm 1: 99 999 + 1",
 *  "(50 phút): 8 giờ") joins two ideas in prose, and Gemini may drop it (docs/VIET-STYLE.md asks to avoid that colon).
 *  So the app always writes division with a space on both sides: "12 : 3", never "12: 3".
 *  "·" only between short Latin/number operands (a · a, 2 · 3), not as the separator in "20 câu · khoảng 30 phút". */
const MATH = /(?<![\p{L}\p{N}])[A-Z]{1,4}(?!\p{L})|[<>=≤≥≠⊥∥∠×+]|(?<=(?:^|[\s(])[A-Za-z0-9]{1,3}\s?)·(?=\s?[A-Za-z0-9(])|−|(?<![\p{L}\p{N}])-(?=\s?\d)|(?<=[\d)A-Z]\s?)\/(?=\s?[\d(A-Z])|(?<=\s):|(?<=[\d)A-Z]):(?=[\d(A-Z])/gu;
const maths = (s) => (s.match(MATH) || []).map((m) => (m === '-' ? '−' : m));
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/** All bilingual literal pairs of one source file, in order, with their position of the vi literal. */
/* Exam files (exams/*.js) build questions with o(vi, en, fbVi, fbEn) and q(id, kind, pVi, pEn, …, eVi, eEn): any two string
 * literals in a row where the first is Vietnamese and the second is not are a pair there. Lessons keep the patterns above. */
const PAIR = { svg: false, generic: true, re: new RegExp(STR + ',\\s*' + STR, 'g') };

function scan(src, opts) {
  const hits = [];
  PATTERNS.concat(opts && opts.pairs ? [PAIR] : []).forEach((p) => {
    p.re.lastIndex = 0;
    let m;
    while ((m = p.re.exec(src))) {
      const viRaw = m[1], enRaw = m[2];
      const viStart = m.index + m[0].indexOf("'" + viRaw + "'") + 1;   // first literal of the match is the vi one
      const vi = decode(viRaw);
      if (p.viOnly && !VI_CHARS.test(vi)) continue;   // ['half', 'halves'] is not a Vietnamese/English pair
      if (p.generic && (!VI_CHARS.test(vi) || VI_CHARS.test(decode(enRaw)))) { p.re.lastIndex = m.index + 1; continue; }
      const svg = p.svg || /biText\([^;]*$/.test(src.slice(Math.max(0, m.index - 80), m.index));   // widget SVG label
      hits.push({ svg: svg, at: viStart, len: viRaw.length, vi: vi, en: decode(enRaw) });
    }
  });
  hits.sort((a, b) => a.at - b.at);
  return hits.filter((h, i) => !hits.slice(0, i).some((o) => h.at < o.at + o.len + 1 && o.at < h.at + h.len + 1)); // no overlaps
}

/** Every { vi, en } under an object, keyed by vi+en, with its path (first one wins). */
function walkPlaces(root, limitFor) {
  const out = new Map();
  (function walk(v, p, parent) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      const k = v.vi + '\u0000' + v.en;
      if (!out.has(k)) out.set(k, { where: p, limit: limitFor ? limitFor(p, parent) : null });
    }
    Object.keys(v).forEach((k) => walk(v[k], p ? (Array.isArray(v) ? p + '[' + k + ']' : p + '.' + k) : k, v));
  })(root, '', null);
  return out;
}

/** Where each { vi, en } sits in the loaded lesson, with the word limit that applies there (SPEC §21). */
function placesOf(id) {
  if (id.indexOf('exam:') === 0) return examPlacesOf(id.slice(5));
  if (id.indexOf('semester:') === 0) return semesterOf(id.slice(9)).places;
  const { KL } = load({ lessons: [id] });
  const lesson = KL.lessons[id];
  if (!lesson) throw new Error('unknown lesson ' + id);
  const grade = KL.nodes[id].grade, young = grade <= 5;
  // grades 1–2: docs/LOP1-LOP2.md §2.1 (also checked by tests/visual-first.test.js)
  const EARLY = { 1: { chain: 8, text: 12, callout: 20, check: 12, keyPoint: 5, prompt: 12, option: 4, feedback: 20 },
    2: { chain: 10, text: 15, callout: 24, check: 15, keyPoint: 6, prompt: 15, option: 6, feedback: 25 } };
  const L = EARLY[grade] || (young ? { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 } : { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 });
  function limitFor(p, parent) {
    if (EARLY[grade]) {
      if (/^steps\.(hook|practice\.questions\[\d+\]|apply\.questions\[\d+\])\.prompt$/.test(p)) return L.prompt;
      if (/options\[\d+\]\.text$/.test(p)) return L.option;
      if (/(options\[\d+\]\.feedback|\.explain)$/.test(p)) return L.feedback;
    }
    if (/^steps\.why\.blocks\[\d+\]\.items\[\d+\]\.text$/.test(p)) return L.chain;
    if (/^steps\.why\.blocks\[\d+\]\.text$/.test(p)) return parent && parent.type === 'callout' ? L.callout : L.text;
    if (/^steps\.why\.blocks\[\d+\]\.question\.prompt$/.test(p)) return L.check;
    if (/^steps\.summary\.keyPoints\[\d+\]\.text$/.test(p)) return L.keyPoint;
    return null;
  }
  return walkPlaces(lesson, limitFor);
}

/** Monthly mock exam (exams/<name>.js, id "exam:<name>"): every { vi, en } with its path; no word limits beyond the default. */
function examPlacesOf(name) {
  const { KL } = load({ lessons: true, exams: [name] });
  const exam = KL.mockExams.get(name);
  if (!exam) throw new Error('unknown exam ' + name);
  return walkPlaces(exam);
}

/** Semester review KL.semesterExams.<key>: its places (groups() resolved) and the js/semester-*.js file that defines it. */
function semesterOf(key) {
  const { KL, run } = load({ lessons: true });
  ['js/components.js', 'js/semester-math7.js', 'js/semester-review.js'].forEach(run);
  const exam = KL.semesterExams[key];
  if (!exam) throw new Error('unknown semester exam ' + key + ' (have: ' + Object.keys(KL.semesterExams).join(', ') + ')');
  const plain = Object.assign({}, exam, { groups: typeof exam.groups === 'function' ? exam.groups() : exam.groups });
  const re = new RegExp('semesterExams\\.' + key + '\\s*=');
  const file = fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^semester-.*\.js$/.test(f))
    .find((f) => re.test(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8')));
  if (!file) throw new Error('no js/semester-*.js defines semesterExams.' + key);
  return { places: walkPlaces(plain), file: 'js/' + file, grade: exam.grade };
}

function files(id) {
  if (id.indexOf('exam:') === 0) return [{ name: id.slice(5) + '.js', file: path.join(ROOT, 'exams', id.slice(5) + '.js') }].filter((f) => fs.existsSync(f.file));
  if (id.indexOf('semester:') === 0) { const rel = semesterOf(id.slice(9)).file; return [{ name: path.basename(rel), file: path.join(ROOT, rel) }]; }
  return ['lesson.js', 'widgets.js'].map((f) => ({ name: f, file: path.join(ROOT, 'lessons', id, f) })).filter((f) => fs.existsSync(f.file));
}

/** Exams and semester reviews build questions with plain helper calls: scan any vi/en literal pair there. */
const pairsFor = (id) => id.indexOf('exam:') === 0 || id.indexOf('semester:') === 0;

/** File name for an id: lessons keep their id; "exam:toan3-t1" -> "exam-toan3-t1" (no colon in file names). */
function fileBase(id) { return id.replace(':', '-'); }

function gradeOf(id) {
  try {
    if (id.indexOf('exam:') === 0) return load({ lessons: true, exams: [id.slice(5)] }).KL.mockExams.get(id.slice(5)).grade;
    if (id.indexOf('semester:') === 0) return semesterOf(id.slice(9)).grade;
    return load({ lessons: [id] }).KL.nodes[id].grade;
  } catch (e) { return null; }
}

/** A --new-since ref must name a commit: a typo must stop the export, not quietly export every string. */
function checkRef(ref) {
  if (!ref || /^-/.test(ref)) throw new Error('--new-since needs a git ref, e.g. --new-since origin/qoder-noi-dung');
  try { execFileSync('git', ['rev-parse', '--verify', '--quiet', ref + '^{commit}'], { cwd: ROOT, stdio: 'ignore' }); }
  catch (e) { throw new Error('--new-since: "' + ref + '" is not a commit in this repo (git fetch first?)'); }
}

/** The vi/en pairs a file had at a (checked) git ref; empty when the file did not exist there yet. */
function pairsAt(ref, file, id) {
  let src;
  try { src = execFileSync('git', ['show', ref + ':' + path.relative(ROOT, file).split(path.sep).join('/')], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch (e) { return new Set(); }
  return new Set(scan(src, { pairs: pairsFor(id) }).map((h) => h.vi + '\u0000' + h.en));
}

/** The strings worth polishing, with their key and limits. opts.newSince: only pairs not present at that git ref. */
function collect(id, opts) {
  opts = opts || {};
  if ('newSince' in opts) checkRef(opts.newSince);
  const places = placesOf(id), items = [];
  const ownOnly = id.indexOf('semester:') === 0;   // a semester file also holds the page's buttons and messages
  files(id).forEach((f) => {
    const src = fs.readFileSync(f.file, 'utf8');
    const old = opts.newSince ? pairsAt(opts.newSince, f.file, id) : null;
    scan(src, { pairs: pairsFor(id) }).forEach((h, n) => {
      if (h.vi === h.en || !h.en || !/\p{L}/u.test(h.vi)) return;   // numbers, formulas, signs: nothing to polish
      const place = places.get(h.vi + '\u0000' + h.en);
      if (ownOnly && !place) return;
      if (old && old.has(h.vi + '\u0000' + h.en)) return;
      const varName = (src.slice(0, h.at).match(/var (\w+) = [^;]*$/) || [])[1];
      const where = h.svg ? 'svg' + (varName ? ':' + varName : '') + ' (chữ trong hình, chỗ hẹp)' : place ? place.where : f.name + (varName ? ':' + varName : '');
      const own = words(h.vi);
      const maxWords = Math.max(own, (place && place.limit) || (h.svg ? own + 1 : Math.ceil(own * 1.3) + 2));
      items.push({ key: f.name + '#' + n, where, vi: h.vi, en: h.en, maxWords, svg: h.svg });
    });
  });
  return items;
}

function exportLesson(id, outDir, opts) {
  const items = collect(id, opts);
  fs.mkdirSync(outDir, { recursive: true });
  const pub = items.map((x) => ({ key: x.key, where: x.where, vi: x.vi, en: x.en, maxWords: x.maxWords }));
  const base = fileBase(id);
  fs.writeFileSync(path.join(outDir, base + '.json'), JSON.stringify(pub, null, 2) + '\n');
  fs.writeFileSync(path.join(outDir, base + '.orig.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(items.length + ' Vietnamese strings -> ' + path.join(outDir, base + '.json'));
  return items;
}

/** Why a proposed vi must be refused, or null when it is fine. */
function check(orig, next) {
  if (typeof next.vi !== 'string' || !next.vi.trim()) return 'vi rỗng';
  if (next.en !== orig.en) return 'đổi en';
  if (!same(numbers(next.vi), numbers(orig.vi))) return 'đổi số: [' + numbers(orig.vi).join(' ') + '] -> [' + numbers(next.vi).join(' ') + ']';
  if (!same(maths(next.vi), maths(orig.vi))) return 'đổi kí hiệu toán: [' + maths(orig.vi).join(' ') + '] -> [' + maths(next.vi).join(' ') + ']';
  if (!same(units(next.vi), units(orig.vi))) return 'đổi đơn vị: [' + units(orig.vi).join(' ') + '] -> [' + units(next.vi).join(' ') + ']';
  if (!same(bolds(next.vi), bolds(orig.vi))) return 'đổi phần **đậm**: ' + JSON.stringify(bolds(orig.vi)) + ' -> ' + JSON.stringify(bolds(next.vi));
  if (words(next.vi) > orig.maxWords) return 'quá ' + orig.maxWords + ' từ (' + words(next.vi) + ')';
  if (words(orig.vi) >= 6 && words(next.vi) < words(orig.vi) * 0.6) return 'ngắn hơn bản cũ quá nhiều, có thể bỏ bớt ý (' + words(orig.vi) + ' -> ' + words(next.vi) + ' từ)';
  if (orig.svg && next.vi.length > orig.vi.length * 1.1) return 'chữ trong hình dài hơn bản cũ quá 10% (' + orig.vi.length + ' -> ' + next.vi.length + ' ký tự)';
  return null;
}

/** Check every proposal against the originals and write the accepted ones into the source. Returns { accepted, changes, unchanged, rejected }. */
function applyItems(id, origList, proposed) {
  const byKey = new Map(origList.map((o) => [o.key, o]));
  const accepted = new Map(), rejected = [], seen = new Set();
  let unchanged = 0;
  proposed.forEach((p) => {
    const o = byKey.get(p && p.key);
    if (!o) { rejected.push(Object.assign({}, p, { reason: 'key lạ' })); return; }
    if (seen.has(o.key)) { rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: 'key lặp' }); return; }
    seen.add(o.key);
    if (p.broken) { rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: 'không thấy dòng "vi:" (dòng trường bị hỏng, ví dụ mất dấu hai chấm sau vi)' }); return; }
    if (p.twoVi) { rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: 'có hai dòng "vi:" trong một mục, không rõ chọn dòng nào' }); return; }
    if (p.stray) { rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: 'vi có thêm đoạn chữ sau một dòng trống, không rõ câu hết ở đâu' }); return; }
    if (p.vi === o.vi) { unchanged++; return; }   // nothing to write, whatever the en line says
    const why = check(o, p);
    if (why) rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: why });
    else accepted.set(o.key, p.vi);
  });
  files(id).forEach((f) => {
    let src = fs.readFileSync(f.file, 'utf8');
    const hits = scan(src, { pairs: pairsFor(id) }).map((h, n) => Object.assign(h, { key: f.name + '#' + n }));
    hits.filter((h) => accepted.has(h.key)).sort((a, b) => b.at - a.at).forEach((h) => {
      const o = byKey.get(h.key);
      if (h.vi !== o.vi || h.en !== o.en) {   // the file changed since export: never guess
        rejected.push({ key: h.key, where: o.where, vi: accepted.get(h.key), en: o.en, maxWords: o.maxWords, old: o.vi, reason: 'tệp đã đổi từ lúc export' });
        accepted.delete(h.key);
        return;
      }
      src = src.slice(0, h.at) + encode(accepted.get(h.key)) + src.slice(h.at + h.len);
    });
    fs.writeFileSync(f.file, src);
  });
  const changes = [...accepted].map(([key, vi]) => ({ key, old: byKey.get(key).vi, vi }));
  return { accepted: accepted.size, changes, unchanged, rejected, missing: origList.filter((o) => !seen.has(o.key)).map((o) => o.key) };
}

function report(r, rejectedFile) {
  console.log('accepted ' + r.accepted + ', unchanged ' + r.unchanged + ', rejected ' + r.rejected.length + (r.rejected.length ? ' -> ' + rejectedFile : '') +
    (r.missing && r.missing.length ? ', missing from the answer (kept) ' + r.missing.length + ': ' + r.missing.join(' ') : ''));
  r.changes.forEach((c) => console.log('  ✓ ' + c.key + '\n    - ' + c.old + '\n    + ' + c.vi));
  r.rejected.forEach((x) => console.log('  ✗ ' + x.key + ' (' + x.reason + '): ' + x.vi));
}

function applyLesson(id, inFile) {
  const dir = path.dirname(inFile);
  const origList = JSON.parse(fs.readFileSync(path.join(dir, fileBase(id) + '.orig.json'), 'utf8'));
  const proposed = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  if (!Array.isArray(proposed)) throw new Error(inFile + ' is not a JSON list');
  const r = applyItems(id, origList, proposed);
  const out = path.join(dir, fileBase(id) + '.rejected.json');
  fs.writeFileSync(out, JSON.stringify(r.rejected, null, 2) + '\n');
  report(r, out);
  return r;
}

/* ---------- Markdown round trip (Gemini desktop: the owner pastes the file in and the answer back) ---------- */

const MD_SIDECAR = '.vi-roundtrip';
const mdLine = (s) => String(s).replace(/\r?\n/g, '\\n');
const mdUnline = (s) => s.replace(/\\n/g, '\n');

function mdHead(id, grade, count) {
  const who = grade ? 'học sinh lớp ' + grade + ' (' + (grade + 5) + ' tuổi)' : 'học sinh lớp 3 đến lớp 9';
  const len = grade && grade <= 2 ? 10 : grade && grade <= 5 ? 15 : 25;
  // grades 1–2 cannot read yet: the app reads every line aloud with the device voice (docs/LOP1-LOP2.md)
  const how = grade && grade <= 2 ? ', chưa tự đọc được: app đọc to từng câu bằng giọng máy, nên câu phải nghe rõ, dễ hiểu khi nghe' : ', tự đọc một mình trên máy';
  return [
    '# Sửa tiếng Việt · ' + id,
    '',
    '<!-- vi-roundtrip id=' + id + ' · đừng xoá dòng này -->',
    '',
    '## Hướng dẫn cho Gemini',
    '',
    'Bạn là biên tập viên tiếng Việt cho app học song ngữ Việt–Anh theo SGK Kết nối tri thức. Người đọc là ' + who + how + '. Tệp có ' + count + ' mục, mỗi mục là một câu trong app. Hãy sửa dòng `vi:` cho tự nhiên, như bố mẹ Việt Nam kiên nhẫn nói với con, không giọng dịch từ tiếng Anh.',
    '',
    'Luật bắt buộc:',
    '1. Chỉ sửa phần chữ sau `vi:`. Không đổi dòng `### …` (key), không đổi các dòng `where:`, `maxWords:`, `en:`. Không thêm, bớt hay đổi thứ tự mục.',
    '2. Giữ nguyên nghĩa. Giữ nguyên mọi con số, đơn vị, kí hiệu, công thức, thuật ngữ SGK và các đoạn **in đậm** (y nguyên cả hai cặp dấu `**`).',
    '3. Số từ của dòng `vi:` không vượt `maxWords`. Mục có `where:` ghi "chữ trong hình" thì không được dài hơn bản cũ.',
    '4. Không thêm ý, không thêm câu đệm ("Nói cách khác", "Thật thú vị"). Câu đã tự nhiên thì để nguyên.',
    '5. Mỗi câu `vi:` nằm trên một dòng.',
    '',
    'Giọng văn (theo docs/VIET-STYLE.md của app): gọi học sinh là "con"; người viết không xưng "cô", "thầy", "mình". Câu ngắn, mỗi câu một ý (khoảng ' + len + ' chữ trở xuống). Tránh: dùng dấu hai chấm để nối hai ý; danh từ hoá ("sự…", "việc…"); bị động kiểu Anh ("được … bởi"); từ cứng khi có từ thường ("tiến hành", "thực hiện", "xác định"); chữ IN HOA để nhấn mạnh; "nhé" ở quá nhiều câu. Tên nguyên tố theo SGK mới (hydrogen, oxygen, carbon…), không đổi sang "hiđro, oxi".',
    '',
    'Cách trả lời: chép lại TOÀN BỘ tệp này (cả phần đầu) trong MỘT khối mã ```markdown, chỉ khác ở các dòng `vi:` đã sửa. Không giải thích thêm.',
    ''
  ].join('\n');
}

function mdItem(x, extra) {
  const v = (s) => (s === undefined || s === null ? '' : mdLine(s));   // an unknown key has no where/maxWords: blank, not "undefined"
  return ['---', '', '### ' + x.key, '', 'where: ' + v(x.where), 'maxWords: ' + v(x.maxWords), 'en: ' + v(x.en)]
    .concat(extra || []).concat(['vi: ' + mdLine(x.vi), '']).join('\n');
}

function toMarkdown(id, items, grade) {
  return mdHead(id, grade, items.length) + '\n' + items.map((x) => mdItem(x)).join('\n');
}

const MD_KEY = /^\s{0,3}#{1,6}\s+`?([A-Za-z0-9_.\-]+\.js#\d+)`?\s*$/;
const MD_FIELD = (name) => new RegExp('^\\s*(?:[-*+]\\s+)?(?:\\*\\*' + name + ':\\*\\*|\\*\\*' + name + '\\*\\*:|' + name + ':)[ \\t]?(.*)$');
const MD_VI = MD_FIELD('vi'), MD_EN = MD_FIELD('en');
const MD_OTHER = ['where', 'maxWords', 'lý do bị từ chối', 'bản cũ'].map(MD_FIELD);
const MD_STOP = /^\s*(?:-{3,}|\*{3,}|_{3,}|```.*|<!--.*)\s*$/;   // item rule, code fence, comment

/** Parse an edited .md: { id, items: [{ key, vi, en, viLines?, stray?, broken?, twoVi? }] }. Lines outside "### key" sections (the head) are ignored.
 *  Gemini desktop often wraps a long `vi:` line: the lines right under it (up to a blank line, a field, a rule or a fence)
 *  belong to vi and are kept with "\n" between them (viLines > 1); apply-md joins them with spaces unless the original had
 *  line breaks. More text after a blank line inside the same item is marked `stray` and the item is refused, never cut.
 *  A section with no `vi:` line but with other text (the field line broke: "vi Câu…", "vi - Câu…", "Câu…" with no label)
 *  is marked `broken` (its text kept in vi) and refused, never silently left unchanged. A second `vi:` line in the same
 *  section (Gemini offering two versions) marks it `twoVi` and it is refused too: the tool never picks one. */
function parseMarkdown(text) {
  const idm = text.match(/<!--\s*vi-roundtrip id=(\S+)/);
  const items = [];
  let cur = null, open = false;
  text.split(/\r?\n/).forEach((line) => {
    const k = line.match(MD_KEY);
    if (k) { cur = { key: k[1] }; items.push(cur); open = false; return; }
    if (!cur) return;
    let m;
    if (MD_STOP.test(line)) { open = false; return; }
    if (cur.vi === undefined && (m = line.match(MD_VI))) { cur.vi = mdUnline(m[1].replace(/\s+$/, '')); cur.viLines = 1; open = true; return; }
    if (cur.en === undefined && (m = line.match(MD_EN))) { cur.en = mdUnline(m[1].replace(/\s+$/, '')); open = false; return; }
    if (cur.vi !== undefined && MD_VI.test(line)) { cur.twoVi = true; open = false; return; }   // two answers: never pick one
    if (MD_OTHER.some((re) => re.test(line)) || MD_EN.test(line)) { open = false; return; }
    if (!line.trim()) { open = false; return; }
    if (cur.vi === undefined) { cur.loose = (cur.loose ? cur.loose + '\n' : '') + line.trim(); return; }   // notes, or a broken vi line
    if (open) { cur.vi = (cur.vi ? cur.vi + '\n' : '') + mdUnline(line.trim()); cur.viLines++; }
    else cur.stray = true;
  });
  items.forEach((x) => {
    if (x.vi === undefined && x.loose) { x.vi = x.loose; x.broken = true; }
    delete x.loose;
  });
  return { id: idm ? idm[1] : null, items };
}

/** The .md and its sidecar must never end up in git: inside the repo only an ignored folder (scratchpad/) is allowed. */
function realish(p) {   // realpath of a folder that may not exist yet (/var -> /private/var on macOS)
  p = path.resolve(p);
  let head = p, tail = '';
  while (!fs.existsSync(head) && path.dirname(head) !== head) { tail = path.join(path.basename(head), tail); head = path.dirname(head); }
  return path.join(fs.realpathSync(head), tail);
}
function checkOutDir(outDir) {
  const rel = path.relative(realish(ROOT), realish(outDir));
  if (rel.startsWith('..') || path.isAbsolute(rel)) return;
  try { execFileSync('git', ['check-ignore', '-q', path.join(rel, 'x.md')], { cwd: ROOT, stdio: 'ignore' }); }
  catch (e) { throw new Error(outDir + ' is inside the repo and not git-ignored: put the .md outside the repo (or in scratchpad/)'); }
}

function exportMarkdown(id, outDir, opts) {
  checkOutDir(outDir);
  const items = collect(id, opts);
  const base = fileBase(id);
  fs.mkdirSync(path.join(outDir, MD_SIDECAR), { recursive: true });
  fs.writeFileSync(path.join(outDir, MD_SIDECAR, base + '.orig.json'), JSON.stringify(items, null, 2) + '\n');
  fs.writeFileSync(path.join(outDir, base + '.md'), toMarkdown(id, items, gradeOf(id)));
  console.log(items.length + ' Vietnamese strings -> ' + path.join(outDir, base + '.md'));
  return items;
}

function applyMarkdown(id, mdFile) {
  const dir = path.dirname(mdFile);
  const parsed = parseMarkdown(fs.readFileSync(mdFile, 'utf8'));
  id = id || parsed.id;
  if (!id) throw new Error(mdFile + ': no "vi-roundtrip id=" line, pass the id: apply-md <id> <file.md>');
  if (parsed.id && parsed.id !== id) throw new Error(mdFile + ' is for ' + parsed.id + ', not ' + id);
  const base = fileBase(id);
  // the answer may be saved under another name (semester-science7-da-sua.md), but it must start with the exported name
  const own = path.basename(mdFile);
  if (own.indexOf(base) !== 0 || !/^[.\-_ ]/.test(own.slice(base.length))) throw new Error(mdFile + ' does not look like the file for ' + id + ' (expected ' + base + '….md)');
  const origList = JSON.parse(fs.readFileSync(path.join(dir, MD_SIDECAR, base + '.orig.json'), 'utf8'));
  const byKey = new Map(origList.map((o) => [o.key, o]));
  // a section without an en: line keeps the original English; without a vi: line it is left unchanged.
  // A vi wrapped over several lines is joined with spaces (or kept on its lines when the original had line breaks).
  const proposed = parsed.items.map((p) => {
    const o = byKey.get(p.key);
    let vi = p.vi === undefined && o ? o.vi : p.vi;   // (a broken item keeps its loose text in vi, to show in .rejected.md)
    if (p.viLines > 1 && !(o && o.vi.indexOf('\n') >= 0)) vi = vi.replace(/\s*\n\s*/g, ' ');
    return { key: p.key, vi: vi, en: p.en === undefined && o ? o.en : p.en, stray: p.stray, broken: p.broken, twoVi: p.twoVi };
  });
  const r = applyItems(id, origList, proposed);
  const out = path.join(dir, base + '.rejected.md');
  if (r.rejected.length) {
    fs.writeFileSync(out, mdHead(id, gradeOf(id), r.rejected.length) + '\n' + r.rejected.map((x) =>
      mdItem(Object.assign({}, byKey.get(x.key) || x, { vi: x.vi || '' }), ['lý do bị từ chối: ' + mdLine(x.reason), 'bản cũ: ' + mdLine(x.old || '')])).join('\n'));
  } else if (fs.existsSync(out)) fs.rmSync(out);
  report(r, out);
  return r;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const flag = argv.indexOf('--new-since');
  const opts = flag >= 0 ? { newSince: argv[flag + 1] } : {};   // checked in collect(): missing or unknown ref is an error
  const [cmd, id, arg] = flag >= 0 ? argv.slice(0, flag).concat(argv.slice(flag + 2)) : argv;
  const dir = path.join(ROOT, 'scratchpad', 'vi');
  try {
    if (cmd === 'export' && id) exportLesson(id, path.resolve(arg || dir), opts);
    else if (cmd === 'apply' && id) applyLesson(id, path.resolve(arg || path.join(dir, fileBase(id) + '.json')));
    else if (cmd === 'export-md' && id && arg) exportMarkdown(id, path.resolve(arg), opts);
    else if (cmd === 'apply-md' && id) arg ? applyMarkdown(id, path.resolve(arg)) : applyMarkdown(null, path.resolve(id));
    else {
      console.error('usage: node tools/vi-roundtrip.js export|apply <id> [dir|file] [--new-since <ref>]\n' +
        '       node tools/vi-roundtrip.js export-md <id> <dir> [--new-since <ref>]\n' +
        '       node tools/vi-roundtrip.js apply-md [<id>] <file.md>\n' +
        '  <id>: lesson id, exam:<name> or semester:<key>');
      process.exit(2);
    }
  } catch (e) { console.error('vi-roundtrip: ' + e.message); process.exit(1); }
}

module.exports = { scan, check, decode, encode, words, numbers, units, bolds, maths, collect, toMarkdown, parseMarkdown, exportMarkdown, applyMarkdown, fileBase };
