#!/usr/bin/env node
/* Đưa hình, trò chơi và câu tự trả lời (đề xuất lớp 3, lớp 7 do Gemini viết, Claude đã soát) vào bài học.
 *   node tools/hinh-tro-choi.js <thư mục Gemini sua tieng Viet>           # chỉ báo cáo
 *   node tools/hinh-tro-choi.js <thư mục Gemini sua tieng Viet> --write   # ghi khối cuối lessons/<bài>/lesson.js + js/skill-map.js
 * Đầu vào: lop3-hinh-tro-choi/{lop3-phan*.md, svg-lop3-phan*.md}, lop7-hinh-tro-choi/{lop7-phan*.md, svg-phan*.md}.
 * Mỗi bài nhận một khối KL.extendLesson(...) giữa hai dấu <hinh-tro-choi>; chạy lại sẽ thay khối cũ.
 * Chỉ thêm cái bài chưa có (hình, câu tự trả lời); không đổi đáp án. Mục nào không gắn được thì ghi vào báo cáo.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/helpers');

const SRC = process.argv[2];
const WRITE = process.argv.includes('--write');
if (!SRC) { console.error('Cần đường dẫn thư mục "Gemini sua tieng Viet"'); process.exit(1); }
const PAIRS = [
  ['lop3-hinh-tro-choi/lop3-phan1-toan.md', 'lop3-hinh-tro-choi/svg-lop3-phan1-toan.md'],
  ['lop3-hinh-tro-choi/lop3-phan2-toan.md', 'lop3-hinh-tro-choi/svg-lop3-phan2-toan.md'],
  ['lop3-hinh-tro-choi/lop3-phan3-tnxh.md', 'lop3-hinh-tro-choi/svg-lop3-phan3-tnxh.md'],
  ['lop7-hinh-tro-choi/lop7-phan1-toan.md', 'lop7-hinh-tro-choi/svg-phan1-toan.md'],
  ['lop7-hinh-tro-choi/lop7-phan2-toan.md', 'lop7-hinh-tro-choi/svg-phan2-toan.md'],
  ['lop7-hinh-tro-choi/lop7-phan3-sinh.md', 'lop7-hinh-tro-choi/svg-phan3-sinh.md'],
  ['lop7-hinh-tro-choi/lop7-phan4-ly.md', 'lop7-hinh-tro-choi/svg-phan4-ly.md'],
  ['lop7-hinh-tro-choi/lop7-phan5-hoa.md', 'lop7-hinh-tro-choi/svg-phan5-hoa.md']
];
const report = [];
const note = (lesson, msg) => report.push(lesson + ': ' + msg);

/* ---------- SVG: { lesson: { "<id>|<kind>": { svg, alt:{vi,en} } } } ---------- */
function parseSvg(text) {
  const out = {}; let q = '';
  const re = /^## (\S+)|^### (\S+) · loại: ([^\n]+)\n(?:alt vi: ([^\n]*)\n)?```svg\n([\s\S]*?)\n```/gm; let m;
  while ((m = re.exec(text))) {
    if (m[1]) { q = m[1]; out[q] = out[q] || {}; continue; }
    const alt = (m[4] || '').split(' | en: ');
    out[q][m[2] + '|' + m[3].trim()] = { svg: m[5].trim(), alt: { vi: (alt[0] || '').trim(), en: (alt[1] || alt[0] || '').trim() } };
  }
  return out;
}
const bi = (s) => { const p = s.split(' | en: '); return { vi: p[0].replace(/^vi: /, '').trim(), en: (p[1] || '').trim() }; };
function fields(line) {   // "vi: a | en: b | hình: c | nhóm: d | phản hồi sai vi: e | en: f"
  const parts = line.replace(/^- /, '').split(' | '), o = {}; let last = '';
  parts.forEach((p) => { const k = p.match(/^([^:]+): ?([\s\S]*)$/); if (!k) return; let key = k[1].trim(); if (key === 'en') key = last + '.en'; else last = key; o[key] = k[2].trim(); });
  return o;
}

/* ---------- nội dung: { lesson: {...} } ---------- */
function parseContent(text) {
  const out = {};
  text.split(/^## /m).slice(1).forEach((chunk) => {
    const id = chunk.split('\n')[0].trim(); if (!/^[a-z]\d{1,2}-/.test(id)) return;
    const L = out[id] = { hook: false, figs: [], prompts: {}, optPics: {}, cards: [], games: [], open: null };
    const secs = chunk.split(/^### /m).slice(1);
    secs.forEach((sec) => {
      const title = sec.split('\n')[0];
      const body = sec.split('\n').slice(1);
      if (/^Hình cho bước 1/.test(title)) { if (body.some((l) => /^- (`hook` · bước: 1 · )?hình:/.test(l))) L.hook = true; }
      else if (/^Hình cho câu có sẵn/.test(title)) {
        let cur = null;
        body.forEach((l) => {
          const m = l.match(/^- `([^`]+)` · bước: (\d)(.*)$/);
          if (m) { cur = m[1]; if (/hình:/.test(m[3])) L.figs.push(cur); if (/đáp án bằng hình/.test(m[3])) L.optPics[cur] = []; return; }
          const s = l.match(/^\s+đề ngắn hơn(?: \(nếu có\))?: (.+)$/);
          if (s && cur) { const b = bi(s[1]); L.prompts[cur] = b; return; }
          if (/^\s+đáp án bằng hình/.test(l) && cur) { L.optPics[cur] = []; return; }
          const o = l.match(/^\s+- ([A-E]): /);
          if (o && cur && L.optPics[cur]) L.optPics[cur].push(o[1]);
        });
      } else if (/^Thẻ ôn có hình/.test(title)) {
        body.forEach((l) => { const m = l.match(/^- `([^`]+)` · hình:/); if (m) L.cards.push(m[1]); });
      } else if (/^Trò chơi/.test(title)) {
        sec.split(/^#### /m).slice(1).forEach((g) => {
          const lines = g.split('\n');
          const h = lines[0].match(/^`([^`]+)` · bước: (\d) · loại: ([^·]+)· kind: (\S+) · kỹ năng: (\S+) · đổi từ: (\S+)/);
          if (!h) { note(id, 'không đọc được trò chơi: ' + lines[0]); return; }
          const G = { id: h[1], step: h[2] === '7' ? 'apply' : 'practice', type: /nhóm/.test(h[3]) ? 'classify' : 'order', kind: h[4], skill: h[5], replace: h[6] === 'không' ? null : h[6].replace(/`/g, ''), buckets: [], items: [] };
          lines.slice(1).forEach((l) => {
            if (/^vi: /.test(l)) G.prompt = bi(l);
            else if (/^nhóm/.test(l)) G.buckets = l.replace(/^[^:]+:\s*/, '').split(' ; ').map((b) => { const p = b.split(' / '); return { vi: p[0].trim(), en: (p[1] || p[0]).trim() }; });
            else if (/^- vi: /.test(l)) G.items.push(fields(l));
            else if (/^lời khen vi: /.test(l)) G.praise = bi(l.replace(/^lời khen /, ''));
            else if (/^giải thích vi: /.test(l)) G.explain = bi(l.replace(/^giải thích /, ''));
          });
          L.games.push(G);
        });
      } else if (/^Câu tự trả lời/.test(title)) {
        const o = { points: [] }; let last = '';
        body.forEach((l) => {
          const m = l.match(/^(id|loai|de|en|hinh|y|mau|vi-sao): ?(.*)$/) || l.match(/^(id): (\S+) · kỹ năng: (\S+)/);
          if (!m) return;
          const k = m[1], v = m[2].trim();
          if (k === 'id') { const mm = l.match(/^id: (\S+)(?: · kỹ năng: (\S+))?/); o.id = mm[1]; o.skill = mm[2]; }
          else if (k === 'loai') o.kind = v;
          else if (k === 'de') { o.prompt = { vi: v }; last = 'prompt'; }
          else if (k === 'y') { o.points.push({ vi: v }); last = 'point'; }
          else if (k === 'mau') { o.model = { vi: v }; last = 'model'; }
          else if (k === 'vi-sao') { o.explain = { vi: v }; last = 'explain'; }
          else if (k === 'hinh') { o.hasFig = true; }
          else if (k === 'en') {
            if (last === 'prompt') o.prompt.en = v; else if (last === 'point') o.points[o.points.length - 1].en = v;
            else if (last === 'model') o.model.en = v; else if (last === 'explain') o.explain.en = v;
          }
        });
        if (o.id) L.open = o;
      }
    });
  });
  return out;
}

/* ---------- ghép với bài thật ---------- */
const BEGIN = '/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */';
const END = '/* </hinh-tro-choi> */';
const strip = (src) => { const i = src.indexOf(BEGIN); return i < 0 ? src : src.slice(0, i).replace(/\s*$/, '\n'); };
const env = load({ lessons: false });   // load every lesson WITHOUT an earlier block, so a rerun sees the lesson as authored
const KL = env.KL;
KL.nodeOrder.forEach((id) => {
  env.run('lessons/' + id + '/widgets.js');
  require('vm').runInContext(strip(fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8')), env.ctx, { filename: id });
});
/* Questions borrowed by exams and semester review must stay as authored (they are shown alone, without the lesson). */
const PROTECTED = new Set();
['js', 'exams', 'drills'].forEach((dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.js')).forEach((f) => {
  const src = fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
  for (const m of src.matchAll(/(?:borrow\(|\[)'([a-z]\d{1,2}-[a-z0-9-]+)', *'([a-z0-9-]+)'/g)) PROTECTED.add(m[1] + '/' + m[2]);
}));
/* Items held back after review (a lesson test found a real problem): tools/hinh-tro-choi-bo/*.txt, one per line
 * "<bài> <hook|fig:<câu>|prompt:<câu>|opt:<câu>|card:<thẻ>|game:<trò>|open|openfig>  # lý do". */
const HOLD = new Set();
const holdDir = path.join(ROOT, 'tools/hinh-tro-choi-bo');
(fs.existsSync(holdDir) ? fs.readdirSync(holdDir).filter((f) => f.endsWith('.txt')) : []).forEach((f) => fs.readFileSync(path.join(holdDir, f), 'utf8').split('\n').forEach((l) => { const t = l.replace(/#.*/, '').trim().split(/\s+/); if (t.length === 2) HOLD.add(t[0] + ' ' + t[1]); }));
const held = (lesson, key) => HOLD.has(lesson + ' ' + key);
const fig = (S, key) => (S && S[key] ? { svg: S[key].svg, alt: S[key].alt } : null);
const plan = {};
const offered = {};   // lesson -> ids of the games / own-words question proposed for it, so held or skipped ones leave the skill lists
const stat = { lessons: 0, hook: 0, figs: 0, prompts: 0, optPics: 0, cards: 0, games: 0, open: 0, skipped: 0 };

PAIRS.forEach(([c, s]) => {
  const content = parseContent(fs.readFileSync(path.join(SRC, c), 'utf8'));
  const svgs = parseSvg(fs.readFileSync(path.join(SRC, s), 'utf8'));
  Object.keys(content).forEach((id) => {
    const L = KL.lessons[id], C = content[id], S = svgs[id];
    if (!L) { note(id, 'không có bài này trong app'); return; }
    if (!S) { note(id, 'không có SVG'); return; }
    const st = L.steps, P = (st.practice && st.practice.questions) || [], A = (st.apply && st.apply.questions) || [];
    const all = P.concat(A), byId = (q) => all.find((x) => x && x.id === q);
    const x = { figures: {}, prompts: {}, optionPics: {}, cards: {}, games: [] };
    offered[id] = C.games.map((G) => G.id).concat(C.open && C.open.id ? [C.open.id] : []).filter((q) => !byId(q));
    const skip = (m) => { note(id, m); stat.skipped++; };
    if (C.hook && !held(id, 'hook')) {
      const f = fig(S, 'hook|hình bước 1');
      if (!f) skip('thiếu SVG hình bước 1'); else if (st.hook.figure) skip('bước 1 đã có hình, giữ hình cũ'); else { x.hook = f; stat.hook++; }
    }
    C.figs.forEach((qid) => {
      if (held(id, 'fig:' + qid)) return;
      const q = byId(qid), f = fig(S, qid + '|hình đề');
      if (!q) return skip('không còn câu ' + qid);
      if (!f) return skip('thiếu SVG hình đề ' + qid);
      if (q.figure) return skip(qid + ' đã có hình, giữ hình cũ');
      if (PROTECTED.has(id + '/' + qid)) return skip(qid + ' được đề thi hoặc bộ ôn mượn, giữ nguyên');
      x.figures[qid] = f; stat.figs++;
      if (C.prompts[qid] && C.prompts[qid].vi && !held(id, 'prompt:' + qid)) { x.prompts[qid] = C.prompts[qid].vi; stat.prompts++; }
    });
    Object.keys(C.optPics).forEach((qid) => {
      if (held(id, 'opt:' + qid)) return;
      const q = byId(qid), letters = C.optPics[qid];
      if (!q || !q.options) return skip('không có câu chọn ' + qid + ' cho đáp án bằng hình');
      if (q.options.length !== letters.length) return skip(qid + ': ' + q.options.length + ' lựa chọn nhưng ' + letters.length + ' hình');
      if (q.options.some((o) => o.svg)) return skip(qid + ' đã có đáp án bằng hình');
      if (PROTECTED.has(id + '/' + qid)) return skip(qid + ' được đề thi hoặc bộ ôn mượn, giữ nguyên đáp án');
      const pics = letters.map((L2) => fig(S, qid + '|đáp án ' + L2));
      if (pics.some((p) => !p)) return skip('thiếu SVG đáp án ' + qid);
      x.optionPics[qid] = pics; stat.optPics++;
    });
    const cards = (st.review && st.review.cards) || [];
    C.cards.forEach((cid) => {
      if (held(id, 'card:' + cid)) return;
      const card = cards.find((k) => k.id === cid), f = fig(S, cid + '|thẻ ôn');
      if (!card) return skip('không có thẻ ôn ' + cid);
      if (!f) return skip('thiếu SVG thẻ ôn ' + cid);
      if (card.figure) return skip('thẻ ôn ' + cid + ' đã có hình');
      x.cards[cid] = f; stat.cards++;
    });
    let nP = P.length, nA = A.filter((q) => q && q.type !== 'open').length;
    C.games.forEach((G) => {
      if (held(id, 'game:' + G.id)) return;
      if (byId(G.id)) return skip('trò ' + G.id + ' trùng id có sẵn');
      G.replace = null;   // never replace an authored question: exams, tests and skills refer to it by id
      const items = G.items.map((it, i) => {
        const f = fig(S, G.id + '|thẻ ' + (i + 1));
        const o = { text: { vi: it.vi, en: it['vi.en'] || it.en || it.vi } };
        if (f) { o.svg = f.svg; o.alt = f.alt; }
        if (G.type === 'classify') {
          const b = G.buckets.findIndex((bk) => bk.vi === (it['nhóm'] || '').trim());
          o.bucket = 'b' + (b + 1);
          o.feedback = { vi: it['phản hồi sai vi'] || '', en: it['phản hồi sai vi.en'] || '' };
          if (b < 0) o.bucket = 'MISSING';
        }
        return o;
      });
      if (items.some((o) => !o.svg)) return skip('trò ' + G.id + ': thiếu SVG thẻ');
      if (items.some((o) => o.bucket === 'MISSING')) return skip('trò ' + G.id + ': thẻ ghi nhóm không có trong danh sách nhóm');
      const q = { id: G.id, type: G.type, kind: G.kind, prompt: G.prompt, explain: G.explain || G.prompt };
      if (G.type === 'classify') q.buckets = G.buckets.map((b, i) => ({ id: 'b' + (i + 1), label: b }));
      q.items = items;
      if (G.type === 'order') {
        const fb = G.items.map((it) => it['phản hồi sai vi']).filter(Boolean)[0];
        const fbEn = G.items.map((it) => it['phản hồi sai vi.en']).filter(Boolean)[0];
        q.wrongFeedback = fb ? { vi: fb, en: fbEn || fb } : G.explain;
      }
      const step = G.step;
      if (!G.replace) {
        if (step === 'practice' && nP >= 8) return skip('trò ' + G.id + ': bước 5 đã đủ 8 câu');
        if (step === 'apply' && nA >= 5) return skip('trò ' + G.id + ': bước 7 đã đủ 5 câu');
        if (step === 'practice') nP++; else nA++;
      }
      x.games.push({ step, replace: G.replace, q, skill: G.skill }); stat.games++;
    });
    if (C.open && !held(id, 'open')) {
      const O = C.open;
      if (A.some((q) => q && q.type === 'open')) skip('đã có câu tự trả lời, giữ câu cũ');
      else if (byId(O.id)) skip('câu tự trả lời ' + O.id + ' trùng id');
      else {
        const q = { id: O.id, type: 'open', kind: O.kind || 'explain', prompt: O.prompt, points: O.points, model: O.model, explain: O.explain };
        const f = fig(S, O.id + '|hình đề của a-own') || fig(S, O.id + '|hình đề');
        if (f && !held(id, 'openfig')) q.figure = f;   // 'openfig' keeps the own-words question but drops its picture
        x.open = q; x.openSkill = O.skill; stat.open++;
      }
    }
    plan[id] = x; stat.lessons++;
  });
});

/* ---------- ghi ---------- */
function block(id, x) {
  const data = { hook: x.hook, figures: x.figures, prompts: x.prompts, optionPics: x.optionPics, cards: x.cards, games: x.games.map((g) => ({ step: g.step, replace: g.replace, q: g.q })), open: x.open };
  Object.keys(data).forEach((k) => { const v = data[k]; if (v === undefined || v === null || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) || (Array.isArray(v) && !v.length)) delete data[k]; });
  return BEGIN + '\n(function (root) { root.KL.extendLesson(' + JSON.stringify(id) + ', ' + JSON.stringify(data, null, 1) + '); })(typeof window !== \'undefined\' ? window : globalThis);\n' + END + '\n';
}
if (WRITE) {
  Object.keys(plan).forEach((id) => {
    const f = path.join(ROOT, 'lessons', id, 'lesson.js');
    fs.writeFileSync(f, strip(fs.readFileSync(f, 'utf8')) + block(id, plan[id]));
  });
  // skill lists (js/today.js, js/skill-map.js, js/skill-map-sinh7.js): new questions join their skill, a replaced question leaves it
  const SKILL_FILES = ['js/today.js', 'js/skill-map.js', 'js/skill-map-sinh7.js'].map((f) => ({ f, src: fs.readFileSync(path.join(ROOT, f), 'utf8') }));
  const esc = (t) => t.replace(/[-]/g, '\\-');
  const add = (lesson, skill, qid, drop) => {
    const re = new RegExp("(S\\('" + esc(skill) + "', '" + lesson + "',[^\\n]*?, ')([^']*)('\\))");
    for (const F of SKILL_FILES) {
      if (!re.test(F.src)) continue;
      F.src = F.src.replace(re, (all, a, list, c) => { const ids = list.split(' ').filter((t) => t && t !== drop); if (!ids.includes(qid)) ids.push(qid); return a + ids.join(' ') + c; });
      return true;
    }
    return false;
  };
  const drop = (lesson, qid) => SKILL_FILES.forEach((F) => { F.src = F.src.replace(new RegExp("(S\\('[^']+', '" + lesson + "',[^\\n]*?, ')([^']*)('\\))", 'g'), (all, a, list, c) => a + list.split(' ').filter((t) => t !== qid).join(' ') + c); });
  const hasSkills = (lesson) => SKILL_FILES.some((F) => F.src.includes("', '" + lesson + "', '"));
  Object.keys(plan).forEach((id) => {
    if (!hasSkills(id)) return;
    const added = plan[id].games.map((g) => g.q.id).concat(plan[id].open ? [plan[id].open.id] : []);
    (offered[id] || []).filter((q) => !added.includes(q)).forEach((q) => drop(id, q));
    plan[id].games.forEach((g) => {
      if (g.replace) drop(id, g.replace);
      if (!add(id, g.skill, g.q.id)) note(id, 'kỹ năng ' + g.skill + ' không có, trò ' + g.q.id + ' chưa gắn kỹ năng');
    });
    if (plan[id].open && !add(id, plan[id].openSkill || '', plan[id].open.id)) note(id, 'kỹ năng ' + plan[id].openSkill + ' không có, câu ' + plan[id].open.id + ' chưa gắn kỹ năng');
  });
  SKILL_FILES.forEach((F) => fs.writeFileSync(path.join(ROOT, F.f), F.src));
}
console.log(JSON.stringify(stat));
console.log(report.join('\n'));
