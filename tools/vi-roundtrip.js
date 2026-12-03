#!/usr/bin/env node
/* Vietnamese round trip: let another model polish the `vi` text of a lesson WITHOUT touching the .js files.
 *   node tools/vi-roundtrip.js export <lessonId> [outDir]   -> <outDir>/<id>.json  (default outDir: scratchpad/vi)
 *   node tools/vi-roundtrip.js apply  <lessonId> [file]     -> writes accepted `vi` back into lessons/<id>/*.js
 *   Monthly mock exams: use the id exam:<name> (file exams/<name>.js; JSON files are named exam-<name>.json).
 *
 * The JSON is a list of { key, where, vi, en, maxWords }. Edit only `vi`. Keys look like "lesson.js#17" (17th
 * bilingual pair in that file); a sidecar <id>.orig.json keeps the original text so `apply` can check every change.
 * `apply` REFUSES a line (and keeps the old text) when it:
 *   - changes a number, a unit or a **bold** part, or changes `en` or the key;
 *   - has more words than maxWords;
 *   - is text inside an SVG picture and is more than 10% longer (in characters) than before.
 * Refused lines are printed with the reason and written to <id>.rejected.json (same shape plus `reason`), ready to resend.
 * Pairs picked up: q('vi', 'en') · { vi: '…', en: '…' } · T(x, y, 'vi', 'en', …) · ['vi', 'en'] (SVG titles). Text built by
 * string concatenation (mostly widget messages) is not exported. Pairs whose vi equals en (numbers, formulas) are skipped.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/helpers');

const STR = "'((?:[^'\\\\\\n]|\\\\.)*)'";
const PATTERNS = [
  { svg: false, re: new RegExp('\\bq\\(\\s*' + STR + ',\\s*' + STR + '\\s*\\)', 'g') },
  { svg: false, re: new RegExp('\\bvi:\\s*' + STR + ',\\s*en:\\s*' + STR, 'g') },
  { svg: true, re: new RegExp('\\bT\\([^,()]*(?:\\([^()]*\\)[^,()]*)*,[^,()]*(?:\\([^()]*\\)[^,()]*)*,\\s*' + STR + ',\\s*' + STR, 'g') },
  { svg: true, viOnly: true, re: new RegExp('\\[\\s*' + STR + ',\\s*' + STR + '\\s*\\]', 'g') }
];
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const UNITS = ['mm', 'cm', 'dm', 'm', 'km', 'cm²', 'm²', 'dm²', 'km²', 'g', 'kg', 'mg', 'ml', 'l', 'lít', 'N', 'kN', '°', '°C', '%', 'đồng', 'giờ', 'phút', 'giây', 'ngày', 'tuần', 'tháng', 'năm', 'Hz', 'dB', 'm/s', 'km/h'];

function decode(s) { return s.replace(/\\(u[0-9a-fA-F]{4}|.)/g, (m, c) => c[0] === 'u' && c.length === 5 ? String.fromCharCode(parseInt(c.slice(1), 16)) : c === 'n' ? '\n' : c === 't' ? '\t' : c); }
function encode(s) { return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n'); }
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const numbers = (s) => (s.match(/\d+(?:[.,]\d+)*(?:\/\d+)?/g) || []).sort();
const bolds = (s) => (s.match(/\*\*[\s\S]*?\*\*/g) || []);
const units = (s) => s.split(/[^\p{L}\p{N}°²%/]+/u).filter((w) => UNITS.indexOf(w) >= 0).sort();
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

/** Where each { vi, en } sits in the loaded lesson, with the word limit that applies there (SPEC §21). */
function placesOf(id) {
  if (id.indexOf('exam:') === 0) return examPlacesOf(id.slice(5));
  const { KL } = load({ lessons: [id] });
  const lesson = KL.lessons[id];
  if (!lesson) throw new Error('unknown lesson ' + id);
  const young = KL.nodes[id].grade <= 5;
  const L = young ? { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 } : { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
  const out = new Map();
  function limitFor(p, parent) {
    if (/^steps\.why\.blocks\[\d+\]\.items\[\d+\]\.text$/.test(p)) return L.chain;
    if (/^steps\.why\.blocks\[\d+\]\.text$/.test(p)) return parent && parent.type === 'callout' ? L.callout : L.text;
    if (/^steps\.why\.blocks\[\d+\]\.question\.prompt$/.test(p)) return L.check;
    if (/^steps\.summary\.keyPoints\[\d+\]\.text$/.test(p)) return L.keyPoint;
    return null;
  }
  (function walk(v, p, parent) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      const k = v.vi + '\u0000' + v.en;
      if (!out.has(k)) out.set(k, { where: p, limit: limitFor(p, parent) });
    }
    Object.keys(v).forEach((k) => walk(v[k], p ? (Array.isArray(v) ? p + '[' + k + ']' : p + '.' + k) : k, v));
  })(lesson, '', null);
  return out;
}

/** Monthly mock exam (exams/<name>.js, id "exam:<name>"): every { vi, en } with its path; no word limits beyond the default. */
function examPlacesOf(name) {
  const { KL } = load({ lessons: true, exams: [name] });
  const exam = KL.mockExams.get(name);
  if (!exam) throw new Error('unknown exam ' + name);
  const out = new Map();
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string') {
      const k = v.vi + '\u0000' + v.en;
      if (!out.has(k)) out.set(k, { where: p, limit: null });
    }
    Object.keys(v).forEach((k) => walk(v[k], p ? (Array.isArray(v) ? p + '[' + k + ']' : p + '.' + k) : k));
  })(exam, '');
  return out;
}

function files(id) {
  if (id.indexOf('exam:') === 0) return [{ name: id.slice(5) + '.js', file: path.join(ROOT, 'exams', id.slice(5) + '.js') }].filter((f) => fs.existsSync(f.file));
  return ['lesson.js', 'widgets.js'].map((f) => ({ name: f, file: path.join(ROOT, 'lessons', id, f) })).filter((f) => fs.existsSync(f.file));
}

/** File name for an id: lessons keep their id; "exam:toan3-t1" -> "exam-toan3-t1" (no colon in file names). */
function fileBase(id) { return id.replace(':', '-'); }

function exportLesson(id, outDir) {
  const places = placesOf(id), items = [];
  files(id).forEach((f) => {
    const src = fs.readFileSync(f.file, 'utf8');
    scan(src, { pairs: id.indexOf('exam:') === 0 }).forEach((h, n) => {
      if (h.vi === h.en || !h.en || !/\p{L}/u.test(h.vi)) return;   // numbers, formulas, signs: nothing to polish
      const varName = (src.slice(0, h.at).match(/var (\w+) = [^;]*$/) || [])[1];
      const place = places.get(h.vi + '\u0000' + h.en);
      const where = h.svg ? 'svg' + (varName ? ':' + varName : '') + ' (chữ trong hình, chỗ hẹp)' : place ? place.where : f.name + (varName ? ':' + varName : '');
      const own = words(h.vi);
      const maxWords = Math.max(own, (place && place.limit) || (h.svg ? own + 1 : Math.ceil(own * 1.3) + 2));
      items.push({ key: f.name + '#' + n, where, vi: h.vi, en: h.en, maxWords, svg: h.svg });
    });
  });
  fs.mkdirSync(outDir, { recursive: true });
  const pub = items.map((x) => ({ key: x.key, where: x.where, vi: x.vi, en: x.en, maxWords: x.maxWords }));
  const base = fileBase(id);
  fs.writeFileSync(path.join(outDir, base + '.json'), JSON.stringify(pub, null, 2) + '\n');
  fs.writeFileSync(path.join(outDir, base + '.orig.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(items.length + ' Vietnamese strings -> ' + path.join(outDir, base + '.json'));
}

/** Why a proposed vi must be refused, or null when it is fine. */
function check(orig, next) {
  if (typeof next.vi !== 'string' || !next.vi.trim()) return 'vi rỗng';
  if (next.en !== orig.en) return 'đổi en';
  if (!same(numbers(next.vi), numbers(orig.vi))) return 'đổi số: [' + numbers(orig.vi).join(' ') + '] -> [' + numbers(next.vi).join(' ') + ']';
  if (!same(units(next.vi), units(orig.vi))) return 'đổi đơn vị: [' + units(orig.vi).join(' ') + '] -> [' + units(next.vi).join(' ') + ']';
  if (!same(bolds(next.vi), bolds(orig.vi))) return 'đổi phần **đậm**: ' + JSON.stringify(bolds(orig.vi)) + ' -> ' + JSON.stringify(bolds(next.vi));
  if (words(next.vi) > orig.maxWords) return 'quá ' + orig.maxWords + ' từ (' + words(next.vi) + ')';
  if (orig.svg && next.vi.length > orig.vi.length * 1.1) return 'chữ trong hình dài hơn bản cũ quá 10% (' + orig.vi.length + ' -> ' + next.vi.length + ' ký tự)';
  return null;
}

function applyLesson(id, inFile) {
  const dir = path.dirname(inFile);
  const origList = JSON.parse(fs.readFileSync(path.join(dir, fileBase(id) + '.orig.json'), 'utf8'));
  const proposed = JSON.parse(fs.readFileSync(inFile, 'utf8'));
  if (!Array.isArray(proposed)) throw new Error(inFile + ' is not a JSON list');
  const byKey = new Map(origList.map((o) => [o.key, o]));
  const accepted = new Map(), rejected = [];
  let unchanged = 0;
  proposed.forEach((p) => {
    const o = byKey.get(p && p.key);
    if (!o) { rejected.push(Object.assign({}, p, { reason: 'key lạ' })); return; }
    if (p.vi === o.vi) { unchanged++; return; }
    const why = check(o, p);
    if (why) rejected.push({ key: o.key, where: o.where, vi: p.vi, en: o.en, maxWords: o.maxWords, old: o.vi, reason: why });
    else accepted.set(o.key, p.vi);
  });
  files(id).forEach((f) => {
    let src = fs.readFileSync(f.file, 'utf8');
    const hits = scan(src, { pairs: id.indexOf('exam:') === 0 }).map((h, n) => Object.assign(h, { key: f.name + '#' + n }));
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
  fs.writeFileSync(path.join(dir, fileBase(id) + '.rejected.json'), JSON.stringify(rejected, null, 2) + '\n');
  console.log('accepted ' + accepted.size + ', unchanged ' + unchanged + ', rejected ' + rejected.length + (rejected.length ? ' -> ' + path.join(dir, fileBase(id) + '.rejected.json') : ''));
  rejected.forEach((r) => console.log('  ✗ ' + r.key + ' (' + r.reason + '): ' + r.vi));
  return { accepted: accepted.size, rejected };
}

if (require.main === module) {
  const [cmd, id, arg] = process.argv.slice(2);
  const dir = path.join(ROOT, 'scratchpad', 'vi');
  if (cmd === 'export' && id) exportLesson(id, path.resolve(arg || dir));
  else if (cmd === 'apply' && id) applyLesson(id, path.resolve(arg || path.join(dir, fileBase(id) + '.json')));
  else { console.error('usage: node tools/vi-roundtrip.js export|apply <lessonId> [dir|file]'); process.exit(2); }
}

module.exports = { scan, check, decode, encode, words, numbers, units, bolds };
