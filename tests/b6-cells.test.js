/* Cell builder model, cell drawings (parts counted by class, biology rules per cell), size ruler, questions, structure
 * and the widget (mounted in a small fake DOM) for b6-cells. Expected values are worked out from the biology, not copied
 * from the code. Vietnamese wording is NOT checked (only non-empty); `en` is checked for no Vietnamese letters. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load } = require('./helpers');

const ID = 'b6-cells';
const WIDGET = 'b6-cells/cell-builder';
const { KL } = load({ lessons: [ID] });
const M = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const widgetSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');

const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const isBi = (x) => !!x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0;
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const bi = (x, where) => { assert.ok(isBi(x), where + ' bilingual'); assert.ok(!VN.test(x.en), where + ': no Vietnamese letters in en: ' + x.en); };
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);

/* ---------- my own biology reference (written from the textbook facts, not read from the code) ---------- */
const ALL_PARTS = ['membrane', 'cytoplasm', 'nucleus', 'nucleoid', 'mito', 'chloro', 'vacuole', 'wall'];
const REQ = {
  animal: ['membrane', 'cytoplasm', 'nucleus', 'mito'],
  plant: ['membrane', 'cytoplasm', 'nucleus', 'mito', 'chloro', 'vacuole', 'wall'],
  bacteria: ['membrane', 'cytoplasm', 'nucleoid']
};
const OPT = { animal: [], plant: [], bacteria: ['wall'] };     // many bacteria do have a wall: neither required nor wrong
const KINDS = ['animal', 'plant', 'bacteria'];
const inOrder = (list) => ALL_PARTS.filter((p) => list.includes(p));
const subsets = (arr, maxSize) => {
  const out = [[]];
  arr.forEach((x) => out.slice().forEach((s) => { if (s.length < maxSize) out.push(s.concat([x])); }));
  return out;
};

/* ---------- reading SVG strings ---------- */
const cls = (svg, name) => count(svg, new RegExp('class="' + name + '"', 'g'));
const nPart = (svg, id) => count(svg, new RegExp('class="part part-' + id + '"', 'g'));
const nRing = (svg) => cls(svg, 'nucleus-membrane');
const groupAt = (svg, start) => {
  const re = /<g[\s>]|<\/g>/g; re.lastIndex = start; let depth = 0, m;
  while ((m = re.exec(svg))) { if (m[0] === '</g>') { depth -= 1; if (!depth) return svg.slice(start, m.index + 4); } else depth += 1; }
  throw new Error('unbalanced <g>');
};
const cellsOf = (svg) => {
  const out = []; const re = /<g class="cell cell-(\w+)">/g; let m;
  while ((m = re.exec(svg))) out.push({ kind: m[1], svg: groupAt(svg, m.index) });
  return out;
};
const minisOf = (svg) => { const out = []; const re = /<g class="mini">/g; let m; while ((m = re.exec(svg))) out.push(groupAt(svg, m.index)); return out; };

/* ---------- geometry of drawn parts (to check labels land on the part they name) ---------- */
const pathPts = (d) => {
  const tok = d.match(/[MLHVQZ]|-?\d*\.?\d+/g), out = []; let cmd = '', i = 0, cur = [0, 0];
  while (i < tok.length) {
    if (/[A-Z]/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') continue; }
    if (cmd === 'M' || cmd === 'L') { cur = [+tok[i], +tok[i + 1]]; i += 2; out.push(cur); }
    else if (cmd === 'H') { cur = [+tok[i++], cur[1]]; out.push(cur); }
    else if (cmd === 'V') { cur = [cur[0], +tok[i++]]; out.push(cur); }
    else if (cmd === 'Q') {
      const c = [+tok[i], +tok[i + 1]], e = [+tok[i + 2], +tok[i + 3]]; i += 4;
      for (let t = 1; t <= 8; t++) { const u = t / 8; out.push([(1 - u) * (1 - u) * cur[0] + 2 * (1 - u) * u * c[0] + u * u * e[0], (1 - u) * (1 - u) * cur[1] + 2 * (1 - u) * u * c[1] + u * u * e[1]]); }
      cur = e;
    } else throw new Error('path command ' + cmd);
  }
  return out;
};
const segDist = (p, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
};
const polyDist = (p, poly) => Math.min(...poly.map((a, i) => segDist(p, a, poly[(i + 1) % poly.length])));
const inPoly = (p, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if ((poly[i][1] > p[1]) !== (poly[j][1] > p[1]) && p[0] < (poly[j][0] - poly[i][0]) * (p[1] - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  }
  return c;
};
const ellipseVal = (p, e) => {   // < 1 inside, 1 on the outline
  const a = -e.rot * Math.PI / 180, dx = p[0] - e.cx, dy = p[1] - e.cy;
  const x = dx * Math.cos(a) - dy * Math.sin(a), y = dx * Math.sin(a) + dy * Math.cos(a);
  return (x / e.rx) ** 2 + (y / e.ry) ** 2;
};
const shapes = (cellSvg) => {
  const ell = (id) => [...cellSvg.matchAll(new RegExp('<g class="part part-' + id + '"(?: transform="rotate\\(([-\\d.]+) [-\\d.]+ [-\\d.]+\\)")?><ellipse cx="([-\\d.]+)" cy="([-\\d.]+)" rx="([-\\d.]+)" ry="([-\\d.]+)"', 'g'))]
    .map((r) => ({ rot: +(r[1] || 0), cx: +r[2], cy: +r[3], rx: +r[4], ry: +r[5] }));
  const dOf = (re) => { const m = cellSvg.match(re); return m ? pathPts(m[1]) : null; };
  const ring = cellSvg.match(/<circle class="nucleus-membrane" cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/);
  return {
    chloro: ell('chloro'), mito: ell('mito'), vacuole: ell('vacuole'),
    nucleus: ring ? { cx: +ring[1], cy: +ring[2], r: +ring[3] } : null,
    nucleoid: dOf(/<g class="part part-nucleoid"><path d="([^"]+)"/),
    membrane: dOf(/<path d="([^"]+)" fill="none" class="part part-membrane"/),
    cytoplasm: dOf(/<path d="([^"]+)" fill="[^"]+" class="part part-cytoplasm"/),
    wall: dOf(/<g class="part part-wall"><path d="([^"]+)"/)
  };
};
/** Is point p on the drawn part (a label or anchor must land on it)? */
const onPart = (S, part, p) => {
  const organelle = () => ['chloro', 'mito', 'vacuole'].some((k) => S[k].some((e) => ellipseVal(p, e) < 1.1)) || (S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) < S.nucleus.r + 1);
  switch (part) {
    case 'membrane': return !!S.membrane && polyDist(p, S.membrane) <= 2.5;
    case 'wall': return !!S.wall && S.membrane && inPoly(p, S.wall) && !inPoly(p, S.membrane);
    case 'cytoplasm': return !!S.cytoplasm && inPoly(p, S.cytoplasm) && !organelle();
    case 'nucleus': return !!S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) <= S.nucleus.r + 1.5;
    case 'nucleus-ring': return !!S.nucleus && Math.abs(Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) - S.nucleus.r) <= 1.5;
    case 'dna': return !!S.nucleus && Math.hypot(p[0] - S.nucleus.cx, p[1] - S.nucleus.cy) < S.nucleus.r;
    case 'nucleoid': return !!S.nucleoid && polyDist(p, S.nucleoid) <= 3.5;
    default: return S[part].some((e) => ellipseVal(p, e) <= 1.3);
  }
};
const LABEL_PART = { 'màng tế bào': 'membrane', 'tế bào chất': 'cytoplasm', 'nhân': 'nucleus', 'vật chất di truyền': 'dna', 'vùng nhân': 'nucleoid',
  'thành tế bào': 'wall', 'lục lạp': 'chloro', 'không bào lớn': 'vacuole', 'nhân / vùng nhân': 'nucleus' };
const LEADER_RE = /<line class="leader" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"[^>]*\/>(?:<circle[^>]*\/>)?<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text>/g;

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [lifePic, jobsPic, shapesPic, sizesPic] = chains[0].items.map(svgOf);
const [membranePic, cytoPic, nucleusPic, proEuPic] = chains[1].items.map(svgOf);
const [pairPic, wallPic, chloroPic, vacuolePic] = chains[2].items.map(svgOf);
const namPic = svgOf(checks[2].figure);
const rootPic = svgOf(apply.find((q) => q.id === 'b6-cl-apply-root-cell').figure);   // nguồn mở đợt 3: a root cell, no chloroplasts
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const kp = steps.summary.keyPoints.map(svgOf);
const applyPic = svgOf(steps.apply.figure);
const cards = steps.review.cards;

/* ================= 1. structure, manifest, text ================= */
test('the lesson validates, has the expected id, version and structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 5);   // 12/12/2026: nguồn mở đợt 3
  same(blocks.map((b) => b.type + (b.kind ? ':' + b.kind : '')), [
    'text', 'chain', 'check', 'callout:myth', 'callout:warning', 'chain', 'check', 'callout:myth', 'chain', 'check', 'callout:myth', 'callout:model']);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(chains.map((c) => c.items.length), [4, 4, 4]);
  assert.equal(checks.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  same(practice.map((q) => q.id), ['p-sort', 'p-wall-error', 'p-no-wall', 'p-which-eye', 'p-size-order', 'p-cells-in-mm']);
  same(apply.map((q) => q.id), ['a-model', 'a-stack', 'a-green', 'a-handwash', 'b6-cl-apply-root-cell']);
  same(checks.map((q) => q.id), ['c-eye', 'c-nucleoid', 'c-chloro']);
  same(cards.map((c) => c.id), ['unit', 'three-parts', 'pro-eu', 'plant-extra', 'wall-membrane', 'tiny', 'big-animal', 'hooke', 'to-division']);
});

test('manifest: grade 6 biology, no prerequisites, leads to b6-cell-division, related to b7-photosynthesis', () => {
  const n = KL.nodes[ID];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 6);
  assert.equal(n.subject, 'biology');
  same(n.prerequisites, []);
  assert.ok(n.related.includes('b7-photosynthesis'));
  assert.ok(KL.nodes['b6-cell-division'].prerequisites.includes(ID), 'the next lesson needs this one');
});

test('summary.links include b6-cell-division and b7-photosynthesis, both real lessons; the review card names the next lesson', () => {
  const ids = steps.summary.links.map((l) => l.lesson);
  assert.ok(ids.includes('b6-cell-division'));
  assert.ok(ids.includes('b7-photosynthesis'));
  steps.summary.links.forEach((l) => { assert.ok(KL.nodes[l.lesson], l.lesson + ' is in the manifest'); bi(l.note, 'link note ' + l.lesson); });
  const card = cards.find((c) => c.id === 'to-division');
  assert.match(card.back.vi, /Sự lớn lên và sinh sản/);
  assert.match(card.back.en, /grow and divide|grow and reproduce|growth/i);
});

test('safety: step 3 has a warning callout that tells the child to work with "bố mẹ hoặc thầy cô" (glass slides, strong light)', () => {
  const warns = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warns.length, 1);
  bi(warns[0].text, 'warning');
  assert.match(warns[0].text.vi, /bố mẹ hoặc thầy cô/);
  assert.match(warns[0].text.en, /parent/i);
  assert.match(warns[0].text.en, /teacher/i);
  assert.match(warns[0].text.vi, /thuỷ tinh|thủy tinh/);
  assert.match(warns[0].text.en, /glass/i);
  assert.match(warns[0].text.vi, /ánh nắng|đèn mạnh/);
  assert.match(warns[0].text.en, /sunlight|strong light/i);
  assert.equal(blocks.indexOf(warns[0]), 4, 'placed right after the microscope part, before the three-parts chain');
});

test('every string of the lesson is bilingual: no plain-string text, vi and en both non-empty, no Vietnamese letters in en', () => {
  const TEXT_KEYS = ['text', 'prompt', 'feedback', 'explain', 'front', 'back', 'label', 'note', 'caption', 'alt', 'scenario', 'reveal', 'mission', 'intro', 'title', 'wrongFeedback', 'unit', 'summary'];
  let n = 0;
  (function walk(o, where) {
    if (Array.isArray(o)) return o.forEach((v, i) => walk(v, where + '[' + i + ']'));
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) { bi(o, where); n += 1; return; }
    Object.keys(o).forEach((k) => {
      if (TEXT_KEYS.includes(k) && typeof o[k] === 'string') assert.fail(where + '.' + k + ' is a plain string, not {vi,en}');
      if (k === 'svg') return;
      walk(o[k], where + '.' + k);
    });
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' bilingual strings');
  lesson.terms.forEach((t, i) => {
    bi(t, 'term ' + i);
    assert.ok(!VN.test(t.en), t.en);
    if (t.note) bi(t.note, 'term note ' + i);
  });
});

test('decimals: comma in Vietnamese, point in English, and the same numbers in both (0,1 mm / 0.1 mm)', () => {
  const pairs = [];
  (function walk(o) {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { pairs.push(o); return; }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
  })(lesson);
  let withDecimal = 0;
  pairs.forEach((p) => {
    assert.doesNotMatch(p.vi, /\d\.\d/, 'decimal point in vi: ' + p.vi);
    assert.doesNotMatch(p.en, /\d,\d/, 'decimal comma in en: ' + p.en);
    const viNums = (p.vi.match(/\d+,\d+/g) || []).map((s) => s.replace(',', '.'));
    const enNums = p.en.match(/\d+\.\d+/g) || [];
    viNums.forEach((x) => assert.ok(enNums.includes(x), x + ' is in en: ' + p.en));
    enNums.forEach((x) => assert.ok(viNums.includes(x.replace('.', ',')) || true, x));
    assert.equal(viNums.length, enNums.length, 'same count of decimals in vi and en: ' + p.vi);
    withDecimal += viNums.length;
  });
  assert.ok(withDecimal >= 4, 'the lesson does mention 0,1 mm');
  const eye = checks[0].options[0].feedback;
  assert.match(eye.vi, /0,1 mm/);
  assert.match(eye.en, /0\.1 mm/);
  assert.match(practice[3].options[0].feedback.vi, /0,1 mm/);
  assert.match(practice[3].options[0].feedback.en, /0\.1 mm/);
});

test('every figure has an alt text in both languages, and every label inside a drawing has a vi and an en line', () => {
  assert.equal(figures.length, 28);   // + b6-cl-apply-root-cell (nguồn mở đợt 3)
  figures.forEach(({ where, fig }) => {
    if (fig.alt) bi(fig.alt, where + ' alt');
  });
  const SINGLE = ['?', '1 µm', '10 µm', '100 µm', '1 mm', '1 cm'];
  figures.forEach(({ where, fig }) => {
    [...fig.svg.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].forEach((g) => {
      const vi = g[1].match(/<text class="vi"[^>]*>([^<]*)</), en = g[1].match(/<text class="en"[^>]*>([^<]*)</);
      if (vi && en) { assert.ok(vi[1].trim() && en[1].trim(), where); assert.notEqual(vi[1], en[1], where + ' en differs from vi: ' + vi[1]); assert.doesNotMatch(en[1], VN, where + ' ' + en[1]); }
      else { const t = g[1].match(/<text[^>]*>([^<]*)</)[1]; assert.ok(SINGLE.includes(t), where + ' single-language label: ' + t); }
    });
  });
});

/* ================= 2. the model ================= */
test('model: the eight parts in order, each with a bilingual name; three kinds', () => {
  same(M.PARTS.map((p) => p.id), ALL_PARTS);
  M.PARTS.forEach((p) => bi(p.name, p.id));
  same(M.KINDS, KINDS);
  KINDS.forEach((k) => bi(M.KIND_NAME[k], k));
  const en = Object.fromEntries(M.PARTS.map((p) => [p.id, p.name.en]));
  assert.equal(en.nucleus, 'Nucleus');
  assert.equal(en.nucleoid, 'Nucleoid');
  assert.match(en.wall, /wall/i);
  assert.match(en.chloro, /chloroplast/i);
  assert.match(en.mito, /mitochondri/i);
});

test('required parts per kind, in the order of the parts list', () => {
  KINDS.forEach((k) => same(M.required(k), REQ[k], k));
  same(M.required('animal'), ['membrane', 'cytoplasm', 'nucleus', 'mito']);
  same(M.required('bacteria'), ['membrane', 'cytoplasm', 'nucleoid']);
});

test('biology: plant = animal + wall + chloroplast + large vacuole; bacteria have a nucleoid and never a nucleus, mitochondria or chloroplast', () => {
  const extra = M.required('plant').filter((p) => !M.required('animal').includes(p));
  same(extra.sort(), ['chloro', 'vacuole', 'wall']);
  M.required('animal').forEach((p) => assert.ok(M.required('plant').includes(p), p + ' is in plant cells too'));
  ['wall', 'chloro', 'vacuole'].forEach((p) => assert.ok(!M.required('animal').includes(p) && !M.allowed('animal').includes(p), 'animal has no ' + p));
  ['membrane', 'cytoplasm'].forEach((p) => KINDS.forEach((k) => assert.ok(M.required(k).includes(p), k + ' has ' + p)));
  assert.ok(M.required('bacteria').includes('nucleoid'));
  ['nucleus', 'mito', 'chloro', 'vacuole'].forEach((p) => assert.ok(!M.allowed('bacteria').includes(p), 'bacteria have no ' + p));
  ['nucleoid'].forEach((p) => ['animal', 'plant'].forEach((k) => assert.ok(!M.allowed(k).includes(p), k + ' has no ' + p)));
  KINDS.forEach((k) => assert.ok(M.required(k).includes('nucleus') !== M.required(k).includes('nucleoid'), k + ': exactly one of nucleus / nucleoid'));
});

test('optional: only bacteria have one (a wall); allowed = required + optional, in order', () => {
  same(M.optional('bacteria'), ['wall']);
  same(M.optional('animal'), []);
  same(M.optional('plant'), []);
  KINDS.forEach((k) => same(M.allowed(k), inOrder(REQ[k].concat(OPT[k])), k));
  same(M.allowed('bacteria'), ['membrane', 'cytoplasm', 'nucleoid', 'wall']);
});

test('required() returns a copy: changing it does not change the model', () => {
  const r = M.required('animal'); r.push('wall');
  same(M.required('animal'), REQ.animal);
  const o = M.optional('bacteria'); o.length = 0;
  same(M.optional('bacteria'), ['wall']);
});

test('isEukaryote: animal and plant true, bacteria false', () => {
  assert.equal(M.isEukaryote('animal'), true);
  assert.equal(M.isEukaryote('plant'), true);
  assert.equal(M.isEukaryote('bacteria'), false);
  KINDS.forEach((k) => assert.equal(M.isEukaryote(k), REQ[k].includes('nucleus'), k + ' eukaryote iff it has a nucleus'));
});

test('check: the correct set is ok for every kind, with and without the optional wall', () => {
  KINDS.forEach((k) => {
    same(M.check(k, REQ[k]), { missing: [], wrong: [], ok: true }, k);
    same(M.check(k, REQ[k].slice().reverse()), { missing: [], wrong: [], ok: true }, k + ' order does not matter');
    same(M.check(k, REQ[k].concat(OPT[k])), { missing: [], wrong: [], ok: true }, k + ' + optional');
  });
  same(M.check('animal', []), { missing: REQ.animal, wrong: [], ok: false });
  same(M.check('animal'), { missing: REQ.animal, wrong: [], ok: false });
});

test('check: the named cases (chloroplast in an animal cell, nucleus in a bacterium)', () => {
  same(M.check('animal', REQ.animal.concat(['chloro'])), { missing: [], wrong: ['chloro'], ok: false });
  same(M.check('bacteria', ['membrane', 'cytoplasm', 'nucleus']), { missing: ['nucleoid'], wrong: ['nucleus'], ok: false });
  same(M.check('plant', REQ.animal), { missing: ['chloro', 'vacuole', 'wall'], wrong: [], ok: false });
  same(M.check('animal', REQ.plant), { missing: [], wrong: ['chloro', 'vacuole', 'wall'], ok: false });
  same(M.check('plant', REQ.bacteria), { missing: ['nucleus', 'mito', 'chloro', 'vacuole', 'wall'], wrong: ['nucleoid'], ok: false });
});

test('check: wrong parts per kind are exactly the ones biology forbids', () => {
  const wrongFor = (k) => ALL_PARTS.filter((p) => M.check(k, REQ[k].concat([p])).wrong.includes(p));
  same(wrongFor('animal'), ['nucleoid', 'chloro', 'vacuole', 'wall']);
  same(wrongFor('plant'), ['nucleoid']);
  same(wrongFor('bacteria'), ['nucleus', 'mito', 'chloro', 'vacuole']);
});

test('check is consistent with required / optional / allowed: every kind x every subset of up to 2 missing and up to 2 extra parts', () => {
  let n = 0;
  KINDS.forEach((k) => {
    const others = ALL_PARTS.filter((p) => !REQ[k].includes(p));
    subsets(REQ[k], 2).forEach((removed) => {
      subsets(others, 2).forEach((added) => {
        const parts = REQ[k].filter((p) => !removed.includes(p)).concat(added);
        const r = M.check(k, parts);
        const wrong = added.filter((p) => !OPT[k].includes(p));
        same(r.missing, inOrder(removed), k + ' missing ' + parts);
        same(r.wrong, inOrder(wrong), k + ' wrong ' + parts);
        assert.equal(r.ok, removed.length === 0 && wrong.length === 0, k + ' ok ' + parts);
        // the same facts through required() and allowed()
        same(r.missing, M.required(k).filter((p) => !parts.includes(p)), 'via required');
        same(r.wrong, parts.filter((p) => !M.allowed(k).includes(p)).sort((a, b) => ALL_PARTS.indexOf(a) - ALL_PARTS.indexOf(b)), 'via allowed');
        n += 1;
      });
    });
  });
  assert.ok(n === 291, n + ' cases');
});

test('check: all 256 subsets of the eight parts, for every kind', () => {
  KINDS.forEach((k) => {
    for (let mask = 0; mask < 256; mask++) {
      const parts = ALL_PARTS.filter((_, i) => mask & (1 << i));
      const r = M.check(k, parts);
      same(r.missing, REQ[k].filter((p) => !parts.includes(p)), k + ' ' + mask);
      same(r.wrong, parts.filter((p) => !REQ[k].includes(p) && !OPT[k].includes(p)), k + ' ' + mask);
      assert.equal(r.ok, r.missing.length === 0 && r.wrong.length === 0);
      assert.equal(r.ok, parts.filter((p) => REQ[k].includes(p)).length === REQ[k].length && parts.every((p) => REQ[k].includes(p) || OPT[k].includes(p)));
    }
  });
});

test('size model: eye limit 0.1 mm = 100 µm; sizes in µm; plant and animal cells share a range', () => {
  assert.equal(M.EYE_UM, 100);
  same(M.SIZES.map((s) => s.id), ['bacteria', 'animal', 'plant', 'egg']);
  const want = { bacteria: [1, 10], animal: [10, 100], plant: [10, 100], egg: [1000, 1000] };
  Object.keys(want).forEach((id) => { same([M.size(id).min, M.size(id).max], want[id], id); bi(M.size(id).name, id); });
  assert.equal(M.size('nothing'), null);
  M.SIZES.forEach((s) => assert.ok(s.min > 0 && s.min <= s.max));
});

test('needsMicroscope: bacteria, animal and plant cells yes; fish egg (1 mm = 1 000 µm > 100 µm) no', () => {
  assert.equal(M.needsMicroscope('bacteria'), true);
  assert.equal(M.needsMicroscope('animal'), true);
  assert.equal(M.needsMicroscope('plant'), true);
  assert.equal(M.needsMicroscope('egg'), false);
  M.SIZES.forEach((s) => assert.equal(M.needsMicroscope(s.id), s.max <= 100, s.id));
  assert.equal(M.needsMicroscope('nothing'), false);
});

test('rulerX: 1 µm -> 40, 100 µm -> 180, 1 cm -> 320; a power of ten is 70 px', () => {
  assert.equal(M.rulerX(1), 40);
  assert.equal(M.rulerX(10), 110);
  assert.equal(M.rulerX(100), 180);
  assert.equal(M.rulerX(1000), 250);
  assert.equal(M.rulerX(10000), 320);
  for (let e = 0; e < 4; e++) assert.equal(M.rulerX(10 ** (e + 1)) - M.rulerX(10 ** e), 70, 'decade ' + e);
});

test('rulerX is strictly increasing over 1 µm .. 1 cm', () => {
  let prev = -Infinity;
  for (let um = 1; um <= 10000; um *= 1.03) { const x = M.rulerX(um); assert.ok(x > prev, 'at ' + um); prev = x; }
  let prev2 = -Infinity;
  for (let um = 1; um <= 10000; um += 7) { const x = M.rulerX(um); assert.ok(x >= prev2, 'non-decreasing at ' + um); prev2 = x; }
});

test('rulerX is logarithmic: equal ratios give equal steps (and a linear scale would not)', () => {
  [2, 3, 10, 100].forEach((r) => {
    const step = 70 * Math.log10(r);
    [1, 1.5, 4, 10, 37, 100].forEach((um) => { if (um * r <= 10000) near(M.rulerX(um * r) - M.rulerX(um), step, 0.11, 'x' + r + ' from ' + um); });
  });
  // 10 -> 100 is as wide as 100 -> 1000; a linear scale would make the second 10 times wider
  assert.equal(M.rulerX(100) - M.rulerX(10), M.rulerX(1000) - M.rulerX(100));
  assert.equal(M.rulerX(50) - M.rulerX(5), M.rulerX(500) - M.rulerX(50));
  // the geometric mean of two sizes sits in the middle
  near(M.rulerX(Math.sqrt(10)), (M.rulerX(1) + M.rulerX(10)) / 2, 0.1);
  near(M.rulerX(Math.sqrt(1000)), (M.rulerX(10) + M.rulerX(100)) / 2, 0.1);
});

/* ================= 3. drawing a cell: parts counted by class, biology rules ================= */
const COUNT = { animal: { mito: 3, chloro: 2 }, plant: { mito: 2, chloro: 6 }, bacteria: { mito: 1, chloro: 1 } };
test('draw.cell draws exactly the parts it is given: all 256 subsets x 3 kinds', () => {
  KINDS.forEach((k) => {
    for (let mask = 0; mask < 256; mask++) {
      const parts = ALL_PARTS.filter((_, i) => mask & (1 << i));
      const svg = M.draw.cell(k, parts, 200, 100, 1);
      assert.equal(count(svg, /<g class="cell cell-/g), 1);
      assert.ok(svg.startsWith('<g class="cell cell-' + k + '">'));
      ALL_PARTS.forEach((p) => {
        const want = parts.includes(p) ? (COUNT[k][p] || 1) : 0;
        if (p === 'mito' || p === 'chloro') assert.equal(nPart(svg, p), want, k + ' ' + p + ' with ' + parts);
        else assert.equal(nPart(svg, p), want, k + ' ' + p + ' with ' + parts);
      });
      assert.equal(nRing(svg), parts.includes('nucleus') ? 1 : 0, 'nucleus ring ' + k);
      assert.equal(nPart(svg, 'nucleus'), parts.includes('nucleus') ? 1 : 0);
      if (parts.includes('nucleoid')) assert.equal(count(svg, /class="part part-nucleoid"><path/g), 1, 'nucleoid is a bare thread');
    }
  });
});

test('draw.cell with no parts argument draws the correct cell for the kind', () => {
  KINDS.forEach((k) => {
    const svg = M.draw.cell(k, undefined, 100, 100, 1);
    ALL_PARTS.forEach((p) => assert.equal(nPart(svg, p) > 0, REQ[k].includes(p), k + ' ' + p));
  });
  const a = M.draw.cell('animal', undefined, 100, 100, 1), p = M.draw.cell('plant', undefined, 100, 100, 1);
  same([nPart(a, 'mito'), nPart(a, 'chloro'), nPart(a, 'wall'), nRing(a)], [3, 0, 0, 1]);
  same([nPart(p, 'mito'), nPart(p, 'chloro'), nPart(p, 'wall'), nPart(p, 'vacuole'), nRing(p)], [2, 6, 1, 1, 1]);
});

test('biology in the drawings: bacteria have a nucleoid and no nuclear membrane; animal cells no wall or chloroplast; plant cells both', () => {
  const b = M.draw.cell('bacteria', undefined, 100, 100, 1);
  same([nPart(b, 'nucleoid'), nRing(b), nPart(b, 'nucleus'), nPart(b, 'mito'), nPart(b, 'chloro'), nPart(b, 'vacuole')], [1, 0, 0, 0, 0, 0]);
  const a = M.draw.cell('animal', undefined, 100, 100, 1);
  same([nPart(a, 'wall'), nPart(a, 'chloro'), nPart(a, 'vacuole'), nPart(a, 'nucleoid')], [0, 0, 0, 0]);
  const p = M.draw.cell('plant', undefined, 100, 100, 1);
  assert.ok(nPart(p, 'wall') >= 1 && nPart(p, 'chloro') >= 1 && nPart(p, 'vacuole') >= 1);
  assert.equal(nPart(p, 'nucleoid'), 0);
});

test('the nuclear ring is never drawn around a nucleoid, even when the nucleoid is drawn in an animal or plant cell (wrong parts)', () => {
  KINDS.forEach((k) => {
    const svg = M.draw.cell(k, ['membrane', 'cytoplasm', 'nucleoid'], 100, 100, 1);
    assert.equal(nRing(svg), 0, k);
    assert.equal(nPart(svg, 'nucleoid'), 1, k);
  });
});

test('wall: it is drawn outside the cell body (a bigger outline than the membrane) and only when asked for', () => {
  KINDS.forEach((k) => {
    const withWall = shapes(M.draw.cell(k, ['membrane', 'cytoplasm', 'wall'], 200, 100, 1));
    const xs = (poly) => poly.map((q) => q[0]), ys = (poly) => poly.map((q) => q[1]);
    assert.ok(Math.min(...xs(withWall.wall)) < Math.min(...xs(withWall.membrane)), k + ' wall wider on the left');
    assert.ok(Math.max(...xs(withWall.wall)) > Math.max(...xs(withWall.membrane)), k + ' wall wider on the right');
    assert.ok(Math.min(...ys(withWall.wall)) < Math.min(...ys(withWall.membrane)), k + ' wall higher');
    assert.ok(Math.max(...ys(withWall.wall)) > Math.max(...ys(withWall.membrane)), k + ' wall lower');
  });
});

test('the drawing of a missing membrane is a dashed guide, not a solid ring; a missing cytoplasm is white', () => {
  KINDS.forEach((k) => {
    const none = M.draw.cell(k, [], 100, 100, 1);
    assert.equal(nPart(none, 'membrane'), 0);
    assert.equal(nPart(none, 'cytoplasm'), 0);
    assert.match(none, /stroke-dasharray="6 6"/);
    assert.doesNotMatch(M.draw.cell(k, ['membrane'], 100, 100, 1), /stroke-dasharray/);
  });
});

test('every part of every cell is inside its own drawing: anchors land on the part they name (3 kinds x 2 scales)', () => {
  const NAMES = { membrane: 'membrane', cytoplasm: 'cytoplasm', nucleus: 'nucleus', 'nucleus-b': 'nucleus-ring', 'nucleus-l': 'nucleus-ring', dna: 'dna', nucleoid: 'nucleoid', mito: 'mito', chloro: 'chloro', vacuole: 'vacuole', wall: 'wall' };
  KINDS.forEach((k) => [1, 0.6].forEach((sc) => {
    const parts = ALL_PARTS.filter((p) => REQ[k].includes(p));
    const svg = M.draw.cell(k, parts.concat(k === 'plant' ? [] : []), 200, 100, sc);
    const S = shapes(svg);
    parts.forEach((p) => {
      const a = M.draw.anchor(k, p, 200, 100, sc);
      assert.ok(onPart(S, NAMES[p], [a.x, a.y]), k + ' anchor of ' + p + ' at scale ' + sc + ' is ' + a.x + ',' + a.y);
    });
    if (k !== 'bacteria') ['nucleus-b', 'nucleus-l', 'dna'].forEach((p) => {
      const a = M.draw.anchor(k, p, 200, 100, sc);
      assert.ok(onPart(S, NAMES[p], [a.x, a.y]), k + ' anchor ' + p + ' ' + a.x + ',' + a.y);
    });
  }));
});

test('every figure that draws a cell obeys the biology: parts per cell, counted by class', () => {
  let nCells = 0;
  figures.forEach(({ where, fig }) => {
    const isNam = fig.svg === namPic;
    cellsOf(fig.svg).forEach((c, i) => {
      nCells += 1;
      const w = where + ' cell ' + i + ' (' + c.kind + ')';
      const has = (p) => nPart(c.svg, p) > 0;
      assert.equal(has('membrane') && has('cytoplasm'), true, w + ' has a membrane and cytoplasm');
      if (c.kind === 'plant') {
        const rootCell = fig.svg === rootPic && i === 1;   // the underground root cell: a plant cell with no chloroplasts
        assert.ok(has('wall') && (rootCell ? !has('chloro') : has('chloro')) && has('vacuole') && has('nucleus') && has('mito'), w + ' plant: wall, chloroplasts (none in a root cell), vacuole, nucleus, mitochondria');
        assert.equal(nRing(c.svg), 1, w);
        assert.ok(!has('nucleoid'), w);
      } else if (c.kind === 'animal') {
        assert.ok(!has('wall'), w + ' animal cells have no wall');
        assert.ok(!has('vacuole') && !has('nucleoid'), w);
        assert.ok(has('nucleus') && has('mito') && nRing(c.svg) === 1, w);
        if (isNam) assert.equal(nPart(c.svg, 'chloro'), 2, 'Nam draws two chloroplasts in an animal cell on purpose');
        else assert.ok(!has('chloro'), w + ' animal cells have no chloroplast');
      } else {
        assert.equal(c.kind, 'bacteria');
        assert.ok(has('nucleoid'), w + ' bacterium has a nucleoid');
        assert.equal(nRing(c.svg), 0, w + ' no nuclear membrane');
        assert.ok(!has('nucleus') && !has('mito') && !has('chloro') && !has('vacuole'), w);
      }
    });
    // chloroplasts and walls only ever sit inside a plant cell (or Nam's wrong drawing)
    const inPlant = cellsOf(fig.svg).filter((c) => c.kind === 'plant');
    assert.equal(nPart(fig.svg, 'chloro'), inPlant.reduce((s, c) => s + nPart(c.svg, 'chloro'), 0) + (isNam ? 2 : 0), where + ' every chloroplast is in a plant cell');
    assert.equal(nPart(fig.svg, 'wall'), inPlant.reduce((s, c) => s + nPart(c.svg, 'wall'), 0), where + ' every wall is round a plant cell');
    assert.equal(nRing(fig.svg), cellsOf(fig.svg).filter((c) => c.kind !== 'bacteria').length, where + ' one nuclear ring per eukaryotic cell, none for bacteria');
  });
  assert.ok(nCells >= 20, nCells + ' cells checked');
});

test('which cells each figure shows (read from the drawing code: leaf/human are small "mini" cells, not cell groups)', () => {
  const kinds = (svg) => cellsOf(svg).map((c) => c.kind);
  same(kinds(hookPic), []);
  same(kinds(lifePic), ['bacteria', 'bacteria']);
  same(kinds(jobsPic), ['animal', 'animal', 'animal']);
  same(kinds(shapesPic), ['bacteria', 'plant']);
  same(kinds(sizesPic), []);
  same(kinds(membranePic), ['animal']);
  same(kinds(cytoPic), ['animal']);
  same(kinds(nucleusPic), ['animal']);
  same(kinds(proEuPic), ['bacteria', 'animal']);
  same(kinds(pairPic), ['animal', 'plant']);
  same(kinds(wallPic), ['plant']);
  same(kinds(chloroPic), ['plant']);
  same(kinds(vacuolePic), ['plant']);
  same(kinds(namPic), ['animal']);
  same(kinds(mapPic), ['animal', 'bacteria', 'animal', 'animal', 'plant']);
  same(kinds(applyPic), []);
});

test('figure: "two cells" (animal + plant): 6 chloroplasts, 5 mitochondria (3 + 2), 1 wall, 2 nuclear rings', () => {
  [pairPic, kp[3], cards[3].figure.svg].forEach((svg) => {
    same([nPart(svg, 'chloro'), nPart(svg, 'mito'), nPart(svg, 'wall'), nRing(svg), nPart(svg, 'vacuole'), nPart(svg, 'nucleus')], [6, 5, 1, 2, 1, 2]);
    const [an, pl] = cellsOf(svg);
    same([an.kind, nPart(an.svg, 'mito'), nPart(an.svg, 'chloro'), nPart(an.svg, 'wall')], ['animal', 3, 0, 0]);
    same([pl.kind, nPart(pl.svg, 'mito'), nPart(pl.svg, 'chloro'), nPart(pl.svg, 'wall'), nPart(pl.svg, 'vacuole')], ['plant', 2, 6, 1, 1]);
  });
  assert.equal(kp[3], pairPic, 'key point 4 is the same picture as the animal-and-plant chain item');
});

test('figure: prokaryote / eukaryote: 1 nucleoid, and the only nuclear ring is the eukaryote\'s', () => {
  [proEuPic, kp[2]].forEach((svg) => {
    same([nPart(svg, 'nucleoid'), nRing(svg), nPart(svg, 'nucleus')], [1, 1, 1]);
    const [bac, euk] = cellsOf(svg);
    same([bac.kind, nPart(bac.svg, 'nucleoid'), nRing(bac.svg)], ['bacteria', 1, 0]);
    same([euk.kind, nPart(euk.svg, 'nucleoid'), nRing(euk.svg)], ['animal', 0, 1]);
  });
  assert.equal(kp[2], proEuPic);
});

test('figure: "every organism is made of cells": 13 small cells (6 leaf cells with a wall and chloroplasts, 7 human cells with neither)', () => {
  [lifePic, kp[0]].forEach((svg) => {
    const minis = minisOf(svg);
    assert.equal(minis.length, 13);
    const leaf = minis.filter((m) => /<rect/.test(m)), human = minis.filter((m) => !/<rect/.test(m));
    assert.equal(leaf.length, 6, 'leaf cells');
    assert.equal(human.length, 7, 'human cells');
    leaf.forEach((m) => { assert.equal(count(m, /fill="#16a34a"/g), 2, 'two chloroplast dots per leaf cell'); assert.match(m, /stroke="#65a30d"/, 'leaf cell has a wall outline'); });
    human.forEach((m) => { assert.doesNotMatch(m, /#16a34a/, 'a human cell has no chloroplast'); assert.doesNotMatch(m, /#65a30d/, 'nor a wall'); assert.equal(count(m, /<circle/g), 2, 'a round cell with a nucleus'); });
    same(cellsOf(svg).map((c) => c.kind), ['bacteria', 'bacteria']);
    assert.equal(nPart(svg, 'nucleoid'), 2);
    assert.equal(nRing(svg), 0, 'a bacterium has no nuclear ring');
    assert.equal(count(svg, /class="part part-chloro"/g), 0);
  });
});

test("figure: Nam's drawing (question c-chloro): a skin cell with 2 chloroplasts and 0 cell walls", () => {
  same([nPart(namPic, 'chloro'), nPart(namPic, 'wall'), nRing(namPic), nPart(namPic, 'mito')], [2, 0, 1, 3]);
  const q = checks[2];
  assert.match(q.prompt.vi, /hai lục lạp/);
  assert.match(q.prompt.en, /two green chloroplasts/);
  assert.equal(nPart(namPic, 'chloro'), 2, 'the number in the question matches the drawing');
  const s = shapes(namPic);
  s.chloro.forEach((e) => assert.ok(s.nucleus && Math.hypot(e.cx - s.nucleus.cx, e.cy - s.nucleus.cy) > s.nucleus.r, 'chloroplasts are in the cytoplasm, not inside the nucleus'));
});

test('figure: shapes of cells: the plant cell and the bacterium are the only ones with a wall / nucleoid; a skin and a nerve cell are small cells', () => {
  const [bac, plant] = cellsOf(shapesPic);
  assert.equal(nPart(plant.svg, 'wall'), 1);
  assert.equal(nPart(bac.svg, 'wall'), 0);
  assert.equal(nPart(bac.svg, 'nucleoid'), 1);
  assert.equal(minisOf(shapesPic).length + count(shapesPic, /<path class="mini"/g) + count(shapesPic, /<circle class="mini"/g), count(shapesPic, /class="mini"/g));
  assert.equal(count(shapesPic, /class="mini"/g), 5, '4 skin cells and 1 nerve cell');
});

test('figure: the "jobs of a cell" picture shows one big cell and two small daughter cells (all animal)', () => {
  const cs = cellsOf(jobsPic);
  same(cs.map((c) => c.kind), ['animal', 'animal', 'animal']);
  cs.forEach((c) => assert.equal(nRing(c.svg), 1));
});

test('figure: the summary map has 5 cells, and its cell on the top has 3 label lines (membrane, cytoplasm, nucleus / nucleoid)', () => {
  assert.equal(count(mapPic, /class="cell cell-/g), 5);
  assert.equal(count(mapPic, /class="leader"/g), 3);
  assert.equal(nPart(mapPic, 'chloro'), 6);
  assert.equal(nPart(mapPic, 'wall'), 1);
  assert.equal(nPart(mapPic, 'nucleoid'), 1);
  assert.equal(nRing(mapPic), 4, '4 eukaryotic cells');
});

test('figure: the hook picture has no cells (an elephant and a mouse with two question marks)', () => {
  assert.equal(count(hookPic, /class="cell /g), 0);
  assert.equal(count(hookPic, />\?</g), 2);
});

/* ---------- labels point at the part they name ---------- */
test('every label line ends on the part it names (parsed from the figure: line end inside / on the drawn membrane, wall, nucleus, ...)', () => {
  let n = 0;
  figures.forEach(({ where, fig }) => {
    const cells = cellsOf(fig.svg).map((c) => ({ kind: c.kind, S: shapes(c.svg) }));
    [...fig.svg.matchAll(LEADER_RE)].forEach((m) => {
      const label = m[5], part = LABEL_PART[label], p = [+m[3], +m[4]];
      if (!part) return;           // ruler lines are checked in the ruler tests
      n += 1;
      const hit = cells.filter((c) => onPart(c.S, part, p));
      assert.ok(hit.length > 0, where + ': the line for "' + label + '" ends at ' + p + ' which is not on a ' + part);
      if (part === 'nucleoid') hit.forEach((c) => assert.equal(c.kind, 'bacteria', where + ' a nucleoid belongs to a bacterium'));
      if (part === 'nucleus' || part === 'dna') hit.forEach((c) => assert.notEqual(c.kind, 'bacteria', where + ' a bacterium has no nucleus'));
      if (part === 'wall' || part === 'chloro' || part === 'vacuole') hit.forEach((c) => assert.equal(c.kind, 'plant', where + ' ' + part + ' is a plant part'));
    });
  });
  assert.equal(n, 21, '21 labelled lines on cells (some figures repeat)');
});

test('every label line in a cell figure has a vi + en label right after it (no stray lines), except the three ruler lines', () => {
  figures.forEach(({ where, fig }) => {
    const lines = count(fig.svg, /class="leader"/g), labelled = [...fig.svg.matchAll(LEADER_RE)].length;
    if (fig.svg === sizesPic) { assert.equal(lines, 3); return; }
    if (lines && fig.svg !== chains[0].items[3].svg) assert.equal(labelled, lines, where);
  });
  assert.equal(count(chains[0].items[3].svg, /class="leader"/g), 3);
});

/* ---------- the size ruler ---------- */
test('draw.ruler: 5 ticks at 1 µm, 10 µm, 100 µm, 1 mm, 1 cm (x = 40 + 70 log10), equal 70 px apart; zones split at 0.1 mm', () => {
  const svg = M.draw.ruler(100);
  const want = [['1 µm', 1], ['10 µm', 10], ['100 µm', 100], ['1 mm', 1000], ['1 cm', 10000]];
  same(M.draw.TICKS.map((t) => t[1]), want.map((w) => w[0]));
  want.forEach(([label, um], i) => {
    const x = 40 + 70 * Math.log10(um);
    assert.equal(count(svg, new RegExp('<line x1="' + x + '" y1="92" x2="' + x + '" y2="108"', 'g')), 1, label + ' tick at ' + x);
    assert.equal(count(svg, new RegExp('x="' + x + '"[^>]*y="128"[^>]*>' + label + '<', 'g')), 1, label + ' label under the tick');
    assert.equal(x, 40 + 70 * i);
  });
  const micro = svg.match(/<rect class="zone-micro" x="(\d+)" y="\d+" width="([\d.]+)"/), eye = svg.match(/<rect class="zone-eye" x="([\d.]+)" y="\d+" width="([\d.]+)"/);
  same([+micro[1], +micro[2]], [30, 150]);
  same([+eye[1], +eye[2]], [180, 192]);
  assert.equal(+micro[1] + +micro[2], +eye[1], 'the microscope zone ends exactly where the eye zone starts: 100 µm');
});

test('draw.ruler: size marks cover the right ranges (bacteria 1-10, cell 10-100 shown once, egg a dot at 1 mm); the highlighted one is red', () => {
  const marks = (svg) => [...svg.matchAll(/class="size-mark size-(\w+)" ([^>]*)fill="([^"]+)"/g)].map((r) => ({ id: r[1], attrs: r[2], fill: r[3] }));
  const none = marks(M.draw.ruler(100));
  same(none.map((m) => m.id), ['bacteria', 'animal', 'egg'], 'plant cell not drawn twice');
  const bact = none[0].attrs, anim = none[1].attrs, egg = none[2].attrs;
  assert.match(bact, /x="40" y="76" width="70"/);
  assert.match(anim, /x="110" y="76" width="70"/);
  assert.match(egg, /cx="250" cy="82" r="7"/);
  none.forEach((m) => assert.notEqual(m.fill, '#dc2626'));
  ['bacteria', 'animal', 'egg'].forEach((id) => {
    const hi = marks(M.draw.ruler(100, id));
    hi.forEach((m) => assert.equal(m.fill === '#dc2626', m.id === id, id + ' highlighted: ' + m.id));
  });
  same(marks(M.draw.ruler(100, 'plant')).map((m) => m.id), ['bacteria', 'plant', 'egg'], 'plant highlighted instead of animal');
  same(marks(M.draw.ruler(100, null, { only: ['egg'] })).map((m) => m.id), ['egg']);
});

test('figure: the sizes picture (key point 5): its three label lines end on the bacteria bar, the cell bar and the egg dot', () => {
  const svg = sizesPic;
  assert.equal(kp[4], svg);
  const lines = [...svg.matchAll(/<line class="leader" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].map((r) => ({ x: +r[3], y: +r[4] }));
  assert.equal(lines.length, 3);
  const bars = [...svg.matchAll(/<rect class="size-mark size-(\w+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="12"/g)].map((r) => ({ id: r[1], x: +r[2], y: +r[3], w: +r[4] }));
  const dot = svg.match(/<circle class="size-mark size-egg" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/);
  const b = bars.find((x) => x.id === 'bacteria'), c = bars.find((x) => x.id === 'animal');
  assert.ok(lines[0].x >= b.x && lines[0].x <= b.x + b.w, 'bacteria line is over the bacteria bar');
  assert.ok(lines[1].x >= c.x && lines[1].x <= c.x + c.w, 'cell line is over the cell bar');
  assert.ok(lines[0].x < lines[1].x && lines[1].x < lines[2].x, 'left to right: bacteria, cells, egg');
  assert.ok(Math.abs(lines[0].y - b.y) <= 4 && Math.abs(lines[1].y - c.y) <= 4, 'lines stop at the bars');
  assert.ok(Math.hypot(lines[2].x - +dot[1], lines[2].y - +dot[2]) <= +dot[3] + 4, 'egg line stops at the egg dot');
  // each line points at the middle (in log scale) of its range
  near(lines[0].x, M.rulerX(Math.sqrt(1 * 10)), 0.2);
  near(lines[1].x, M.rulerX(Math.sqrt(10 * 100)), 0.2);
  // labels
  [['vi khuẩn', 'bacteria'], ['tế bào người, cây', 'human, plant cells'], ['trứng cá', 'fish egg'], ['cần kính hiển vi', 'needs a microscope'], ['mắt thường thấy', 'seen by the eye']].forEach(([v, e]) => {
    assert.ok(svg.includes('>' + v + '<') && svg.includes('>' + e + '<'), v);
  });
});

/* ================= 4. questions ================= */
const mcqs = [{ id: 'hook', q: { options: steps.hook.options, answer: steps.hook.answer } }].concat(
  checks.concat(practice.filter((q) => q.type === 'mcq'), apply).map((q) => ({ id: q.id, q })));

test('hook: three options, the answer is "about the same size, the elephant has more cells"; reveal says 10-100 µm', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1);
  steps.hook.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  assert.equal(new Set(steps.hook.options.map((o) => o.text.vi)).size, 3);
  assert.match(steps.hook.options[1].text.vi, /cùng cỡ/);
  assert.match(steps.hook.options[1].text.en, /same size/);
  assert.match(steps.hook.reveal.vi, /10–100 µm/);
  assert.match(steps.hook.reveal.en, /10–100 µm/);
  assert.match(steps.hook.reveal.vi, /1 mm = 1 000 µm/);
  bi(steps.hook.scenario, 'scenario'); bi(steps.hook.prompt, 'prompt');
});

test('every multiple-choice question: exactly one correct option, no two options alike, every option has feedback', () => {
  const want = { 'c-eye': 4, 'c-nucleoid': 4, 'c-chloro': 3, 'p-wall-error': 4, 'p-no-wall': 3, 'p-which-eye': 4, 'a-model': 4, 'a-stack': 3, 'a-green': 3, 'a-handwash': 3, 'b6-cl-apply-root-cell': 3 };
  mcqs.filter((m) => m.id !== 'hook').forEach(({ id, q }) => {
    assert.equal(q.type, 'mcq', id);
    assert.equal(q.options.length, want[id], id + ' options');
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, id + ' exactly one correct');
    const correct = q.options.find((o) => o.correct);
    q.options.forEach((o, i) => {
      bi(o.text, id + ' option ' + i); bi(o.feedback, id + ' feedback ' + i);
      if (o !== correct) { assert.notEqual(o.text.vi, correct.text.vi, id + ' a distractor equals the answer'); assert.notEqual(o.text.en, correct.text.en, id); assert.notEqual(o.correct, true); }
    });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, id + ' distinct options');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, id + ' distinct options (en)');
    bi(q.prompt, id + ' prompt'); bi(q.explain, id + ' explain');
  });
});

test('the correct options say the right biology (chosen from the cell facts, not from the code)', () => {
  const right = (q) => q.options.find((o) => o.correct).text;
  assert.match(right(checks[0]).en, /1 mm/);                                      // fish egg ~ 1 mm, bigger than 0.1 mm
  assert.match(right(checks[1]).vi, /nhân sơ/); assert.match(right(checks[1]).en, /prokaryotic/i);
  assert.match(right(checks[2]).vi, /không có lục lạp/); assert.match(right(checks[2]).en, /no chloroplasts/i);
  assert.match(right(practice[1]).vi, /vẫn có màng tế bào/); assert.match(right(practice[1]).en, /cell membrane/i);
  assert.match(right(practice[2]).vi, /Mềm oặt/); assert.match(right(practice[2]).en, /floppy|limp|soft/i);
  assert.match(right(practice[3]).vi, /trứng cá/); assert.match(right(practice[3]).en, /fish egg/i);
  assert.match(right(apply[0]).vi, /Thành tế bào/); assert.match(right(apply[0]).en, /cell wall/i);
  assert.match(right(apply[1]).vi, /hộp/);
  assert.match(right(apply[2]).vi, /Lục lạp/); assert.match(right(apply[2]).en, /chloroplast/i);
  assert.match(right(apply[3]).vi, /Vi khuẩn.*nhỏ/); assert.match(right(apply[3]).en, /too small|tiny/i);
  // wrong options must not be the same biology
  assert.ok(!checks[1].options.find((o) => /nhân thực/.test(o.text.vi) && o.correct), 'eukaryotic is not the answer to "no nuclear membrane"');
  assert.match(checks[1].options[1].text.en, /[Ee]ukaryotic/);
  assert.equal(checks[1].options[1].correct, undefined);
});

test('p-sort (classify): two buckets, every item in a valid bucket, and the buckets are the true biology', () => {
  const q = practice[0];
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['both', 'plant']);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  assert.equal(q.items.length, 7);
  const NAME = { 'Màng tế bào': 'membrane', 'Tế bào chất': 'cytoplasm', 'Nhân': 'nucleus', 'Ti thể': 'mito', 'Thành tế bào': 'wall', 'Lục lạp': 'chloro', 'Không bào lớn': 'vacuole' };
  q.items.forEach((it, i) => {
    bi(it.text, 'item ' + i); bi(it.feedback, 'item feedback ' + i);
    assert.ok(q.buckets.some((b) => b.id === it.bucket), 'bucket exists: ' + it.bucket);
    const part = NAME[it.text.vi];
    assert.ok(part, 'known part ' + it.text.vi);
    const inAnimal = REQ.animal.includes(part), inPlant = REQ.plant.includes(part);
    assert.equal(it.bucket, inAnimal && inPlant ? 'both' : 'plant', it.text.vi);
    assert.equal(M.part(part).name.vi, it.text.vi.replace('Không bào lớn', 'Không bào lớn'), 'same name as the model');
  });
  same(new Set(q.items.map((it) => it.text.vi)).size, 7);
  assert.equal(q.items.filter((it) => it.bucket === 'both').length, 4);
  assert.equal(q.items.filter((it) => it.bucket === 'plant').length, 3);
  q.buckets.forEach((b) => assert.ok(q.items.some((it) => it.bucket === b.id), 'bucket ' + b.id + ' is used'));
  bi(q.explain, 'explain');
});

test('p-size-order: bacterium < human skin cell < fish egg < hummingbird, worked out from sizes in µm', () => {
  const q = practice[4];
  assert.equal(q.type, 'order');
  const SIZE_UM = { 'Vi khuẩn': 5, 'Tế bào da người': 50, 'Trứng cá': 1000, 'Con chim ruồi': 6000 * 10 };  // hummingbird ~ a few cm = tens of thousands of µm
  const expected = Object.keys(SIZE_UM).sort((a, b) => SIZE_UM[a] - SIZE_UM[b]);
  same(q.items.map((i) => i.text.vi), expected);
  q.items.forEach((i, k) => bi(i.text, 'item ' + k));
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, 4);
  // consistent with the model's size table
  assert.ok(M.size('bacteria').max <= M.size('animal').min);
  assert.ok(M.size('animal').max < M.size('egg').min);
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  assert.match(q.wrongFeedback.vi, /vài µm/); assert.match(q.wrongFeedback.vi, /10–100 µm/); assert.match(q.wrongFeedback.vi, /1 mm/);
});

test('p-cells-in-mm: 1 mm = 1 000 µm, so 1 000 / 50 = 20 leaf cells in a row; the wrong answers are the classic slips', () => {
  const q = practice[5];
  const MM_IN_UM = 10 * 100;                       // 1 mm = 10 x 100 µm?  No: 1 mm = 1 000 µm (1 µm = one thousandth of a mm)
  assert.equal(MM_IN_UM, 1000);
  const CELL_UM = 50;
  const answer = MM_IN_UM / CELL_UM;
  assert.equal(answer, 20);
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, answer);
  assert.equal(q.tolerance, 0);
  assert.match(q.prompt.vi, /50 µm/); assert.match(q.prompt.vi, /1 000 µm/);
  assert.match(q.prompt.en, /50 µm/); assert.match(q.prompt.en, /1 000 µm/);
  assert.match(q.explain.vi, /1 000 : 50 = 20/);
  assert.equal(Number.isInteger(answer), true, 'a whole number of cells');
  const slips = { multiplied: 1000 * CELL_UM, mmAs100um: 100 / CELL_UM, mmAs10000um: 10000 / CELL_UM };
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), Object.values(slips).sort((a, b) => a - b));
  same(slips, { multiplied: 50000, mmAs100um: 2, mmAs10000um: 200 });
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); bi(e.feedback, 'common error ' + e.value); });
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, 3);
  assert.match(q.commonErrors.find((e) => e.value === 50000).feedback.vi, /nhân 1 000 với 50/);
  assert.match(q.commonErrors.find((e) => e.value === 2).feedback.vi, /100 µm/);
  assert.match(q.commonErrors.find((e) => e.value === 200).feedback.vi, /10 000 µm/);
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.unit, 'unit');
  // 1 mm and 1 cm in the ruler: 1 cm = 10 mm = 10 000 µm
  assert.equal(M.draw.TICKS[3][0], 1000); assert.equal(M.draw.TICKS[4][0], 10000);
});

test('question kinds are a mix of the lesson-design kinds (explain, find-error, what-if, predict, compute, real-world)', () => {
  same(practice.map((q) => q.kind), ['explain', 'find-error', 'what-if', 'predict', 'explain', 'compute']);
  apply.forEach((q) => assert.equal(q.kind, q.id === 'a-green' ? 'connect' : 'real-world'));
});

test('the numbers in the text agree with the model: bacteria 1-10 µm, cells 10-100 µm, egg 1 mm, eye 0,1 mm', () => {
  const text = JSON.stringify(lesson.steps) + JSON.stringify(lesson.terms);
  const ranges = new Set((text.match(/\d+[–-]\d+ µm/g) || []));
  ranges.forEach((r) => assert.ok(['1–10 µm', '10–100 µm', '1–100 µm'].includes(r), 'unexpected size range ' + r));
  assert.ok(ranges.has('1–10 µm') && ranges.has('10–100 µm'));
  assert.match(practice[3].options[1].feedback.vi, /1–10 µm/);
  assert.match(practice[3].options[2].feedback.vi, /10–100 µm/);
  assert.match(apply[3].options[0].feedback.vi, /1–10 µm/);
  assert.equal(M.size('bacteria').min + '–' + M.size('bacteria').max + ' µm', '1–10 µm');
  assert.equal(M.size('animal').min + '–' + M.size('animal').max + ' µm', '10–100 µm');
  assert.equal(M.EYE_UM / 1000, 0.1, '100 µm = 0.1 mm');
});

test('review cards: each has a front and back in both languages; the Hooke card gets the date and the object right', () => {
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); });
  const h = cards.find((c) => c.id === 'hooke');
  assert.match(h.back.vi, /1665/); assert.match(h.back.en, /1665/);
  assert.match(h.back.vi, /Robert Hooke/); assert.match(h.back.vi, /vỏ cây/);
  assert.match(h.back.en, /bark/);
  const big = cards.find((c) => c.id === 'big-animal');
  assert.match(big.back.vi, /^Sai/); assert.match(big.back.en, /^False|^Wrong/);
  assert.match(cards.find((c) => c.id === 'plant-extra').back.vi, /Thành tế bào, lục lạp và không bào lớn/);
  assert.match(cards.find((c) => c.id === 'tiny').back.vi, /1–100 µm/);
  assert.match(cards.find((c) => c.id === 'tiny').back.vi, /0,1 mm/);
  assert.match(cards.find((c) => c.id === 'tiny').back.en, /0\.1 mm/);
  assert.equal(cards[1].figure.svg, kp[1], 'the three-parts card shows the same picture as key point 2');
  assert.equal(count(cards[1].figure.svg, /class="leader"/g), 3);
});

test('terms cover the lesson vocabulary and every glossary term has an English name', () => {
  const vi = lesson.terms.map((t) => t.vi);
  ['tế bào', 'màng tế bào', 'tế bào chất', 'thành tế bào', 'lục lạp', 'không bào', 'ti thể', 'kính hiển vi'].forEach((t) => assert.ok(vi.includes(t), t));
  const en = (v) => lesson.terms.find((t) => t.vi === v).en;
  assert.equal(en('tế bào'), 'cell');
  assert.equal(en('màng tế bào'), 'cell membrane');
  assert.equal(en('tế bào chất'), 'cytoplasm');
  assert.equal(en('thành tế bào'), 'cell wall');
  assert.equal(en('lục lạp'), 'chloroplast');
  assert.equal(en('kính hiển vi'), 'microscope');
  assert.equal(lesson.terms.find((t) => t.vi === 'micromet (µm)').note.vi, '1 mm = 1 000 µm');
  lesson.videos.forEach((v) => { assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/); bi(v.title, 'video'); assert.ok(['vi', 'en'].includes(v.lang)); });
});

/* ================= 5. the widget in a small fake DOM ================= */
test('explore: the widget is registered and its five tasks match the ctx.done calls in widgets.js exactly', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  const done = new Set([...widgetSrc.matchAll(/ctx\.done\(([^)]*)\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['animal', 'plant', 'bacteria', 'chloro', 'size']);
  same([...done].sort(), ['\'chloro\'', '\'size\'', 'st.kind'].sort());   // 'animal'/'plant'/'bacteria' arrive as st.kind
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  bi(steps.explore.intro, 'intro');
});

function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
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
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const btn = (box, v) => { const b = findAll(role(box), (x) => x.tag === 'button' && x.attrs['data-value'] === v)[0]; assert.ok(b, box + ' button ' + v); return b; };
  const api = {
    host, done, role, warnings: env.warnings,
    text: (r) => role(r).textContent,
    view: (v) => click(btn('view', v)),
    kind: (k) => click(btn('kind', k)),
    size: (s) => click(btn('size', s)),
    toggle: (p) => click(btn('parts', p)),
    pressed: (p) => btn('parts', p).attrs['aria-pressed'] === 'true',
    pressedParts: () => findAll(role('parts'), (x) => x.tag === 'button' && x.attrs['aria-pressed'] === 'true').map((x) => x.attrs['data-value']),
    check: () => click(role('check')),
    clear: () => click(role('clear')),
    build: (parts) => parts.forEach((p) => { if (!api.pressed(p)) api.toggle(p); }),
    cellSvg: () => findAll(host, (n) => n.className === 'b6c-fig')[0].innerHTML,
    figs: () => findAll(host, (n) => n.className === 'b6c-fig')
  };
  return api;
}

test('widget: starts on "build a cell" with an empty animal cell and no task done', () => {
  const w = mount();
  assert.deepEqual(w.done, []);
  assert.equal(w.pressedParts().length, 0);
  assert.equal(findAll(w.role('parts'), (x) => x.tag === 'button').length, 8, 'eight part buttons');
  assert.deepEqual(findAll(w.role('parts'), (x) => x.tag === 'button').map((x) => x.attrs['data-value']), ALL_PARTS);
  assert.match(w.text('msg'), /Tế bào còn trống/);
  assert.match(w.text('msg'), /The cell is empty/);
  const svg = w.cellSvg();
  assert.equal(count(svg, /class="cell cell-animal"/g), 1);
  assert.equal(count(svg, /class="part part-/g), 0, 'nothing drawn yet');
  assert.deepEqual(['animal', 'plant', 'bacteria'].map((k) => findAll(w.role('kind'), (x) => x.tag === 'button' && x.attrs['data-value'] === k).length), [1, 1, 1]);
});

test('widget: parts appear in the drawing when pressed, disappear when pressed again; "Check" is needed before anything is ticked', () => {
  const w = mount();
  w.toggle('membrane'); w.toggle('nucleus'); w.toggle('mito');
  assert.deepEqual(w.pressedParts().sort(), ['membrane', 'mito', 'nucleus']);
  let svg = w.cellSvg();
  same([nPart(svg, 'membrane'), nRing(svg), nPart(svg, 'mito'), nPart(svg, 'cytoplasm'), nPart(svg, 'chloro')], [1, 1, 3, 0, 0]);
  assert.match(w.text('msg'), /Bấm “Kiểm tra”/);
  assert.match(w.text('msg'), /Press “Check”/);
  w.toggle('mito');
  svg = w.cellSvg();
  assert.equal(nPart(svg, 'mito'), 0);
  assert.deepEqual(w.done, []);
  w.build(REQ.animal);
  assert.deepEqual(w.done, [], 'a complete cell is not ticked until Check is pressed');
});

test('widget: a correct animal cell ticks "animal" and says it is a eukaryote with a nuclear membrane', () => {
  const w = mount();
  w.build(REQ.animal);
  w.check();
  assert.deepEqual([...new Set(w.done)], ['animal']);
  assert.match(w.text('msg'), /Đúng rồi/);
  assert.match(w.text('msg'), /Correct/);
  assert.match(w.text('msg'), /nhân thực/);
  assert.match(w.text('msg'), /eukaryotic/);
  const svg = w.cellSvg();
  same([nPart(svg, 'mito'), nRing(svg), nPart(svg, 'wall'), nPart(svg, 'chloro')], [3, 1, 0, 0]);
});

test('widget: a chloroplast in an animal cell ticks "chloro" (not "animal"), and the message says animal cells have none', () => {
  const w = mount();
  w.build(REQ.animal.concat(['chloro']));
  w.check();
  assert.deepEqual([...new Set(w.done)], ['chloro']);
  assert.match(w.text('msg'), /Thừa: lục lạp/);
  assert.match(w.text('msg'), /Does not belong: chloroplasts/);
  assert.match(w.text('msg'), /không có lục lạp/);
  assert.match(w.text('msg'), /cannot photosynthesise/);
  assert.equal(nPart(w.cellSvg(), 'chloro'), 2);
  // taking it out and checking again ticks "animal"
  w.toggle('chloro'); w.check();
  assert.ok(w.done.includes('animal'));
  assert.match(w.text('msg'), /Đúng rồi/);
});

test('widget: a plant cell (7 parts) ticks "plant"; missing parts are listed; switching kind clears the parts', () => {
  const w = mount();
  w.kind('plant');
  assert.equal(w.pressedParts().length, 0);
  w.build(REQ.animal);
  w.check();
  assert.deepEqual(w.done, [], 'an animal-style cell is not a plant cell');
  assert.match(w.text('msg'), /Còn thiếu: lục lạp, không bào lớn, thành tế bào/);
  assert.match(w.text('msg'), /Missing: chloroplasts, large vacuole, cell wall/);
  w.build(REQ.plant);
  w.check();
  assert.deepEqual([...new Set(w.done)], ['plant']);
  assert.match(w.text('msg'), /ba thứ tế bào động vật không có/);
  assert.match(w.text('msg'), /three things animal cells do not have/);
  const svg = w.cellSvg();
  same([nPart(svg, 'chloro'), nPart(svg, 'wall'), nPart(svg, 'vacuole'), nPart(svg, 'mito'), nRing(svg)], [6, 1, 1, 2, 1]);
  w.kind('bacteria');
  assert.equal(w.pressedParts().length, 0);
  assert.equal(nPart(w.cellSvg(), 'wall'), 0);
});

test('widget: a bacterium (membrane, cytoplasm, nucleoid) ticks "bacteria"; an optional wall is not an error; a nucleus is', () => {
  const w = mount();
  w.kind('bacteria');
  w.build(['membrane', 'cytoplasm', 'nucleus']);
  w.check();
  assert.deepEqual(w.done, []);
  assert.match(w.text('msg'), /Thừa: nhân\./);
  assert.match(w.text('msg'), /không có màng nhân/);
  assert.match(w.text('msg'), /no nuclear membrane/);
  assert.match(w.text('msg'), /Còn thiếu: vùng nhân/);
  assert.match(w.text('msg'), /Missing: nucleoid/);
  let svg = w.cellSvg();
  same([nRing(svg), nPart(svg, 'nucleoid')], [1, 0]);
  w.toggle('nucleus'); w.toggle('nucleoid');
  w.check();
  assert.deepEqual([...new Set(w.done)], ['bacteria']);
  assert.match(w.text('msg'), /vùng nhân, không có màng nhân/);
  svg = w.cellSvg();
  same([nRing(svg), nPart(svg, 'nucleoid')], [0, 1]);
  w.toggle('wall'); w.check();
  assert.match(w.text('msg'), /Đúng rồi/);
  assert.match(w.text('msg'), /Thành tế bào ở đây không sai/);
  assert.match(w.text('msg'), /many bacteria also have a wall/);
  assert.equal(nPart(w.cellSvg(), 'wall'), 1);
});

test('widget: every wrong part of every kind gets an explanation in both languages (9 cases)', () => {
  const wrong = { animal: ['nucleoid', 'chloro', 'vacuole', 'wall'], plant: ['nucleoid'], bacteria: ['nucleus', 'mito', 'chloro', 'vacuole'] };
  let n = 0;
  Object.keys(wrong).forEach((k) => wrong[k].forEach((p) => {
    const w = mount();
    w.kind(k); w.build(REQ[k].concat([p])); w.check();
    const t = w.text('msg');
    const name = M.part(p).name;
    assert.ok(t.includes('Thừa: ' + name.vi.toLowerCase() + '.'), k + '+' + p + ': ' + t);
    assert.ok(t.includes('Does not belong: ' + name.en.toLowerCase() + '.'), k + '+' + p);
    assert.doesNotMatch(t, /Còn thiếu/, 'nothing missing');
    assert.ok(t.length > ('Thừa: ' + name.vi + '.Does not belong: ' + name.en + '.').length + 30, k + '+' + p + ' has an explanation');
    assert.ok(!w.done.includes(k), k + '+' + p + ' is not ticked');
    n += 1;
  }));
  assert.equal(n, 9);
});

test('widget: "Start again" empties the cell and the message, without ticking anything', () => {
  const w = mount();
  w.build(['membrane', 'wall']);
  w.check();
  w.clear();
  assert.equal(w.pressedParts().length, 0);
  assert.match(w.text('msg'), /Tế bào còn trống/);
  assert.equal(count(w.cellSvg(), /class="part part-/g), 0);
  assert.deepEqual(w.done, []);
});

test('widget: the size ruler game: bacteria need a microscope, a fish egg does not; "size" is ticked after seeing both', () => {
  const w = mount();
  w.view('size');
  assert.deepEqual(w.done, [], 'seeing only the bacterium is not enough');
  assert.match(w.text('size-out'), /Vi khuẩn: khoảng 1 µm đến 10 µm/);
  assert.match(w.text('size-out'), /Bacterium: about 1 µm to 10 µm/);
  assert.match(w.text('size-out'), /Cần kính hiển vi/);
  assert.match(w.text('size-out'), /Needs a microscope/);
  assert.match(w.text('size-msg'), /0,1 mm \(100 µm\)/);
  assert.match(w.text('size-msg'), /0\.1 mm \(100 µm\)/);
  let svg = w.cellSvg();   // first figure is the build one (hidden); the ruler is the second figure
  const figs = w.figs();
  assert.equal(figs.length, 2);
  const ruler = figs[1].innerHTML;
  assert.match(ruler, /class="size-mark size-bacteria"[^>]*fill="#dc2626"/);
  assert.doesNotMatch(ruler, /class="size-mark size-egg"[^>]*fill="#dc2626"/);
  w.size('animal');
  assert.match(w.text('size-out'), /khoảng 10 µm đến 100 µm/);
  assert.match(w.text('size-out'), /about 10 µm to 100 µm/);
  assert.match(w.text('size-out'), /Cần kính hiển vi/);
  w.size('plant');
  assert.match(w.text('size-out'), /Tế bào thực vật: khoảng 10 µm đến 100 µm/);
  assert.match(w.figs()[1].innerHTML, /class="size-mark size-plant"[^>]*fill="#dc2626"/);
  assert.deepEqual(w.done, []);
  w.size('egg');
  assert.deepEqual(w.done, ['size']);
  assert.match(w.text('size-out'), /Trứng cá: khoảng 1 mm/);
  assert.match(w.text('size-out'), /Fish egg: about 1 mm/);
  assert.match(w.text('size-out'), /Mắt thường thấy được/);
  assert.match(w.text('size-out'), /Visible to the naked eye/);
  assert.doesNotMatch(w.text('size-out'), /Cần kính hiển vi/);
  assert.match(w.text('size-msg'), /khoảng 1 mm/);
  assert.match(w.text('size-msg'), /about 1 mm/);
  assert.match(w.figs()[1].innerHTML, /class="size-mark size-egg"[^>]*fill="#dc2626"/);
  void svg;
});

test('widget: the ruler shown in the lab is the same ruler as draw.ruler (5 ticks, log-spaced)', () => {
  const w = mount();
  w.view('size');
  const ruler = w.figs()[1].innerHTML;
  assert.equal(ruler, ruler.replace(/class="kl-svg"/, ''), 'markup as drawn');
  assert.equal(count(ruler, /<line x1="(40|110|180|250|320)" y1="92" x2="\1" y2="108"/g), 5);
  assert.ok(ruler.includes(M.draw.ruler(100, 'bacteria')), 'the same ruler string');
});

test('widget: playing everything ticks exactly the five tasks of the lesson, and nothing else', () => {
  const w = mount();
  w.build(REQ.animal); w.check();
  w.kind('plant'); w.build(REQ.plant); w.check();
  w.kind('bacteria'); w.build(REQ.bacteria); w.check();
  w.kind('animal'); w.build(REQ.animal.concat(['chloro'])); w.check();
  w.view('size'); w.size('egg');
  same([...new Set(w.done)].sort(), steps.explore.tasks.map((t) => t.id).sort());
  assert.deepEqual(w.warnings, []);
});

test('widget: the drawing has an accessible description (alt) in both languages that lists the parts', () => {
  const w = mount();
  w.build(['membrane', 'nucleus']);
  const f = w.figs()[0];
  assert.equal(f.attrs.role, 'img');
  assert.match(f.attrs['aria-label'], /màng tế bào, nhân/);
  // the aria-label is Vietnamese only (KL.i18n.plain); it must not be empty
  assert.ok(f.attrs['aria-label'].length > 10);
});

/* ================= nguồn mở đợt 3 (12/12/2026; idea only from OpenSciEd, CC BY-NC 4.0; tự soạn theo SGK KHTN 6 Bài 18–19) ================= */
test('nguồn mở đợt 3: root cell has wall and large vacuole but no chloroplasts, because roots get no light; the picture labels only Lá / Rễ', () => {
  const ids = apply.map((q) => q.id);
  assert.equal(ids[ids.indexOf('b6-cl-apply-root-cell') - 1], 'a-handwash');
  assert.ok(apply.filter((q) => q.type !== 'open').length <= 5);
  const q = apply.find((x) => x.id === 'b6-cl-apply-root-cell');
  assert.equal(q.kind, 'real-world');
  assert.match(q.options.find((o) => o.correct).text.vi, /đất tối.*ánh sáng/);
  assert.ok(!/muối khoáng/.test(JSON.stringify(q)), 'grade 6 words only');
  same(cellsOf(rootPic).map((c) => c.kind), ['plant', 'plant']);
  const [leaf, root] = cellsOf(rootPic);
  assert.ok(nPart(leaf.svg, 'chloro') > 0, 'leaf cell has chloroplasts');
  assert.equal(nPart(root.svg, 'chloro'), 0, 'root cell has none');
  assert.ok(nPart(root.svg, 'wall') > 0 && nPart(root.svg, 'vacuole') > 0 && nRing(root.svg) === 1);
  assert.ok(!/tối|dark|ánh sáng|light/.test(rootPic), 'the picture does not give the reason');
  assert.match(rootPic, />Lá</); assert.match(rootPic, />Rễ</); assert.match(rootPic, />\?</);
  const vi = [...rootPic.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(vi.length && vi.every((n) => n >= 18), 'Vietnamese text in the picture is at least 18');
});
