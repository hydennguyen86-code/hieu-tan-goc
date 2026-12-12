'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeEl(tag) {
  return {
    tag: String(tag).toLowerCase(), attrs: {}, children: [], style: {}, dataset: {},
    textContent: '', value: '', _listeners: {},
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    appendChild(c) { if (c) this.children.push(c); return c; },
    replaceChildren(...cs) { this.children = cs.filter(Boolean); },
    addEventListener(ev, fn) { (this._listeners[ev] = this._listeners[ev] || []).push(fn); },
    dispatchEvent(ev) { (this._listeners[ev.type] || []).forEach((fn) => fn(ev)); },
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html || ''; }
  };
}

function loadAtlas() {
  const env = load({ lessons: [] });
  env.ctx.window = env.ctx;
  function h(spec, attrs, children) {
    const parts = spec.split('.');
    const el = makeEl(parts[0] || 'div');
    if (parts.length > 1) el.attrs.class = parts.slice(1).join(' ');
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'value') { el.value = String(v); el.attrs.value = String(v); }
        else el.attrs[k] = String(v);
      }
    }
    const list = Array.isArray(children) ? children : (children != null ? [children] : []);
    for (const c of list) {
      if (c == null) continue;
      if (typeof c === 'string' || typeof c === 'number') el.appendChild({ tag: '#text', textContent: String(c), children: [] });
      else el.appendChild(c);
    }
    return el;
  }
  function bi(obj, tag) {
    const wrap = h(tag || 'span');
    wrap.appendChild(h('span.vi', null, obj && obj.vi != null ? obj.vi : ''));
    wrap.appendChild(h('span.en', null, obj && obj.en != null ? obj.en : ''));
    return wrap;
  }
  env.KL.ui = { h, bi, clear(el) { el.children = []; el.textContent = ''; } };
  env.run('js/atlas-figures.js');
  return env;
}

function runModelStates(env, a, b) {
  const { KL } = env;
  const card = KL.atlasFigures({ a, b });
  assert.ok(card, `atlasFigures returned null for ${a} + ${b}`);
  const walk = (n, out = []) => { if (!n || typeof n !== 'object') return out; out.push(n); (n.children || []).forEach((c) => walk(c, out)); return out; };
  const all = walk(card);
  const slider = all.find((n) => n.tag === 'input');
  const canvas = all.find((n) => n.attrs && (n.attrs.class || '').includes('model-canvas'));
  const result = all.find((n) => n.attrs && (n.attrs.class || '').includes('model-result'));
  const min = Number(slider.attrs.min), max = Number(slider.attrs.max), step = Number(slider.attrs.step), start = Number(slider.attrs.value);
  const states = [];
  for (let v = min; v <= max + 1e-9; v = Math.round((v + step) * 1000) / 1000) {
    slider.value = String(v);
    slider.dispatchEvent({ type: 'input' });
    const svg = canvas.innerHTML;
    assert.ok(!/NaN|Infinity|undefined/.test(svg), `Bad SVG at ${a}+${b} n=${v}`);
    assert.ok(!/https?:\/\/|<image\b/.test(svg), `External asset forbidden in ${a}+${b} n=${v}`);
    const texts = walk(result).filter((n) => n.attrs && n.attrs.class);
    const viNode = texts.find((n) => n.attrs.class === 'vi');
    const enNode = texts.find((n) => n.attrs.class === 'en');
    const getText = (node) => walk(node).map((x) => x.textContent || '').join('').trim();
    const vi = getText(viNode), en = getText(enNode);
    assert.ok(vi && en, `Missing bilingual explain at ${a}+${b} n=${v}`);
    for (const m of svg.matchAll(/<text\b[^>]*font-size="(\d+(?:\.\d+)?)"/g)) {
      assert.ok(Number(m[1]) >= 19, `Font size ${m[1]} < 19 in ${a}+${b} n=${v}`);
    }
    states.push({ n: v, svg, vi, en });
  }
  const rev = KL.atlasFigures({ a: b, b: a });
  assert.ok(rev, `Reversed pair ${b}+${a} must resolve`);
  return { min, max, step, start, states };
}

test('atlasModelPairs keeps all 18 baseline models plus unique new pairs without reverse duplicates', () => {
  const { KL } = loadAtlas();
  const pairs = KL.atlasModelPairs();
  const keys = pairs.map((p) => [p[0], p[1]].sort().join('|'));
  assert.equal(new Set(keys).size, pairs.length, 'Duplicate pair detected');
  assert.equal(pairs.length, 56, `Expected 56 unique pairs, got ${pairs.length}`);
  for (const [a, b] of pairs) {
    assert.ok(KL.nodes[a], `Unknown node ${a}`);
    assert.ok(KL.nodes[b], `Unknown node ${b}`);
  }
});

test('Lô 01 · 01 m3-money + m3-mul-div: quotient is integer and remainder < price for every step', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'm3-money', 'm3-mul-div');
  assert.deepEqual([res.min, res.max, res.step, res.start], [3, 9, 1, 6]);
  for (const st of res.states) {
    const q = Math.floor(20 / st.n);
    const r = 20 % st.n;
    assert.ok(r >= 0 && r < st.n);
    assert.equal(q * st.n + r, 20);
    assert.ok(st.svg.includes(`${q} × ${st.n} + ${r} = 20`), `Formula mismatch at n=${st.n}`);
    assert.ok(st.vi.includes(`${q} quyển`), `VI count mismatch at n=${st.n}`);
    assert.ok(st.vi.includes(`${q * st.n} 000 đồng`), `VI spent mismatch at n=${st.n}`);
  }
});

test('Lô 01 · 02 m3-clock + m3-roman: IV/IX convention, cardinal positions, both hands visible at 12', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'm3-clock', 'm3-roman');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 12, 1, 4]);
  const expected = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  for (const st of res.states) {
    const rom = expected[st.n - 1];
    assert.ok(st.svg.includes(`>${rom}<`), `Missing Roman ${rom} at n=${st.n}`);
    assert.ok(st.svg.includes(`>${st.n}:00<`), `Missing hour ${st.n}:00`);
    // Cardials XII top (y<60), III right (x>160), VI bottom (y>170), IX left (x<60)
    assert.match(st.svg, /x="112" y="51"[^>]*>XII</);
    assert.match(st.svg, /x="180" y="119"[^>]*>III</);
    assert.match(st.svg, /x="112" y="187"[^>]*>VI</);
    assert.match(st.svg, /x="44" y="119"[^>]*>IX</);
    for (const label of expected) assert.ok(st.svg.includes('>'+label+'<'), 'Missing dial label '+label);
    if (st.n === 12) {
      // Minute hand reaches y=61 (tip at 55 below XII), hour hand reaches y=68 -> both distinct
      assert.ok(st.svg.includes('L112 61'), 'Minute hand missing at 12');
      assert.ok(st.svg.includes('L112 68'), 'Hour hand missing at 12');
    }
  }
});

test('Lô 02 · 03 s3-plant-parts + m3-data-tables: true leaf count matches highlighted table row', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 's3-plant-parts', 'm3-data-tables');
  assert.deepEqual([res.min, res.max, res.step, res.start], [2, 8, 2, 4]);
  const expected = { 2: 0, 4: 2, 6: 4, 8: 6 };
  for (const st of res.states) {
    const leaves = expected[st.n];
    assert.ok(st.vi.includes(`ngày ${st.n}`) && st.vi.includes(`${leaves} lá thật`), `Mismatch at day ${st.n}`);
    // Count drawn leaf pairs (each leaf uses fill="#44b984" in plant, plus 1 tiny header icon)
    const leafPaths = (st.svg.match(/fill="#44b984"/g) || []).length - 1;
    assert.equal(leafPaths, leaves, `Drawn leaves (${leafPaths}) != table leaves (${leaves}) at day ${st.n}`);
  }
});

test('Lô 02 · 04 s3-day-night + m3-clock: clear day vs night hemisphere and no terminator ambiguity', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 's3-day-night', 'm3-clock');
  assert.deepEqual([res.min, res.max, res.step, res.start], [0, 20, 4, 12]);
  for (const st of res.states) {
    const m = st.svg.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="10" fill="#d93829"/);
    assert.ok(m, `Missing red marker at ${st.n}`);
    const mx = Number(m[1]);
    const isDay = st.n === 8 || st.n === 12 || st.n === 16;
    // Earth center x=146; left half (<146) is lit day, right half (>146) is dark night
    if (isDay) assert.ok(mx < 130, `Day hour ${st.n} must be clearly in lit left half (x=${mx})`);
    else assert.ok(mx > 162, `Night hour ${st.n} must be clearly in dark right half (x=${mx})`);
    const hh = (st.n < 10 ? '0' : '') + st.n + ':00';
    assert.ok(st.svg.includes(`>${hh}<`), `Clock label ${hh} missing`);
  }
});

test('js/atlas.js pairPrompts resolves cross-subject prompts per pair without colliding on m3-clock', () => {
  const fs = require('node:fs');
  const src = fs.readFileSync(require('node:path').join(__dirname, '..', 'js/atlas.js'), 'utf8');
  assert.ok(src.includes("'m3-data-tables|s3-plant-parts'"), 'Missing pairPrompt for 03');
  assert.ok(src.includes("'m3-clock|s3-day-night'"), 'Missing pairPrompt for 04');
  assert.ok(src.includes("Từ lúc thấy chớp đến lúc nghe sấm là mấy giây?"), 'Legacy m3-clock prompt must stay intact');
  assert.ok(src.includes('(pairSet && pairSet[el.dataset.stop]) || prompts[el.dataset.stop]'), 'Pair lookup precedence missing');
});

test('Lô 03 · 05 m7-triangle-sides + m7-isosceles: real triangle, equilateral at 5, no triangle for base >= 10', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'm7-triangle-sides', 'm7-isosceles');
  assert.deepEqual([res.min, res.max, res.step, res.start], [2, 12, 1, 6]);
  for (const st of res.states) {
    if (st.n < 10) {
      assert.ok(st.svg.includes('<polygon'), `Expected triangle polygon at n=${st.n}`);
      if (st.n === 5) assert.ok(st.vi.includes('tam giác đều'), 'Equilateral special case missing at n=5');
    } else {
      assert.ok(!st.svg.includes('<polygon'), `Must NOT draw fake triangle polygon at n=${st.n}`);
      assert.ok(st.vi.includes('không tạo thành tam giác'), `Must state no triangle at n=${st.n}`);
    }
  }
});

test('Lô 03 · 06 m7-polynomial + m7-algebraic-expressions: 3n+1 sticks and each edge drawn once', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'm7-polynomial', 'm7-algebraic-expressions');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 6, 1, 4]);
  for (const st of res.states) {
    const expected = 3 * st.n + 1;
    assert.ok(st.svg.includes(`3n + 1 = ${expected}`), `Formula mismatch at n=${st.n}`);
    assert.ok(st.svg.includes(`4 + 3 × ${st.n - 1} = ${expected}`), `Expanded formula mismatch at n=${st.n}`);
    // Count drawn stick paths (stroke-width="5") -> must equal exact 3n+1 (no double-drawn shared edges!)
    const sticks = (st.svg.match(/stroke-width="5"/g) || []).length;
    assert.equal(sticks, expected, `Drawn sticks (${sticks}) != 3n+1 (${expected}) at n=${st.n}`);
  }
});

test('Lô 04 · 07 p7-sound + p7-sound-reflection: round-trip 2d and 1/15 s echo threshold', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'p7-sound', 'p7-sound-reflection');
  assert.deepEqual([res.min, res.max, res.step, res.start], [5, 35, 5, 15]);
  for (const st of res.states) {
    const t = (2 * st.n) / 340;
    assert.ok(st.svg.includes(`2d = ${2 * st.n} m`), `Missing 2d at d=${st.n}`);
    assert.ok(st.svg.includes(`t = ${t.toFixed(3)} s`), `Time mismatch at d=${st.n}`);
    if (st.n <= 10) {
      assert.ok(st.svg.includes('&lt; 1/15 s') || st.svg.includes('< 1/15 s'), `Expected < 1/15 s at d=${st.n}`);
      assert.ok(st.vi.includes('chưa thành tiếng vang'), `Expected no echo at d=${st.n}`);
    } else {
      assert.ok(st.svg.includes('≥ 1/15 s'), `Expected >= 1/15 s at d=${st.n}`);
      assert.ok(st.vi.includes('tiếng vang riêng biệt'), `Expected echo at d=${st.n}`);
    }
  }
});

test('Lô 04 · 08 p7-methods + m7-data: highlights selected trial and handles outlier responsibly', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'p7-methods', 'm7-data');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 5, 1, 4]);
  const vals = [2.4, 2.5, 2.4, 3.6, 2.5];
  for (const st of res.states) {
    assert.ok(st.svg.includes(`${vals[st.n - 1].toFixed(1)} s`), `Missing reading at trial ${st.n}`);
    if (st.n === 4) {
      assert.ok(st.vi.includes('Không tự ý xóa bỏ') && st.vi.includes('đo lại'), 'Outlier guidance missing');
    }
  }
  const fs = require('node:fs');
  const src = fs.readFileSync(require('node:path').join(__dirname, '..', 'js/atlas.js'), 'utf8');
  assert.ok(src.includes("'m7-data|p7-methods'"), 'Missing pairPrompts for 08');
});

test('Lô 05 · 09 c7-molecules + c7-bonds: H2, O2, H2O shared pairs and model-limit disclosure', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'c7-molecules', 'c7-bonds');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 3, 1, 2]);
  const expectedPairs = { 1: 1, 2: 2, 3: 2 };
  const expectedLabels = { 1: 'H₂', 2: 'O₂', 3: 'H₂O' };
  for (const st of res.states) {
    assert.ok(st.svg.includes(expectedLabels[st.n]), `Missing label ${expectedLabels[st.n]}`);
    const pills = (st.svg.match(/fill="#e6f8f1"/g) || []).length;
    assert.equal(pills, expectedPairs[st.n], `Shared-pair pills (${pills}) != ${expectedPairs[st.n]} at n=${st.n}`);
    assert.ok(st.vi.includes('sơ đồ phẳng') || st.vi.includes('Sơ đồ phẳng'), 'Missing flat-model limit note');
  }
});

test('Lô 05 · 10 c7-formula-write + m7-proportion: x*a = y*b valence balance and inverse ratio', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'c7-formula-write', 'm7-proportion');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 3, 1, 2]);
  const specs = [
    { n: 1, f: 'MgO', x: 1, a: 2, y: 1, b: 2 },
    { n: 2, f: 'Al₂O₃', x: 2, a: 3, y: 3, b: 2 },
    { n: 3, f: 'CO₂', x: 1, a: 4, y: 2, b: 2 }
  ];
  for (const sp of specs) {
    const st = res.states.find((s) => s.n === sp.n);
    assert.equal(sp.x * sp.a, sp.y * sp.b);
    assert.ok(st.svg.includes(sp.f), `Missing formula ${sp.f}`);
    assert.ok(st.svg.includes(`${sp.x} × ${sp.a} = ${sp.y} × ${sp.b} = ${sp.x * sp.a}`), `Balance mismatch for ${sp.f}`);
    assert.ok(st.svg.includes(`${sp.x}/${sp.y} = ${sp.b}/${sp.a}`), `Inverse ratio mismatch for ${sp.f}`);
  }
  const fs = require('node:fs');
  const src = fs.readFileSync(require('node:path').join(__dirname, '..', 'js/atlas.js'), 'utf8');
  assert.ok(src.includes("'c7-formula-write|m7-proportion'"), 'Missing pairPrompts for 10');
});

test('Lô 06 · 11 b7-plant-transport + b7-photosynthesis: xylem upward vs phloem bidirectional source-to-sink', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'b7-plant-transport', 'b7-photosynthesis');
  assert.deepEqual([res.min, res.max, res.step, res.start], [0, 1, 1, 0]);
  const s0 = res.states.find((s) => s.n === 0);
  const s1 = res.states.find((s) => s.n === 1);
  assert.ok(s0.svg.includes('>H₂O<') && s0.svg.includes('>↑<'), 'Xylem state must show H2O upward');
  assert.ok(s0.vi.includes('không hút đường từ đất'), 'Xylem must counter root-sugar misconception');
  assert.ok(s1.svg.includes('>C₆H₁₂O₆<') && s1.svg.includes('>↑  ↓<'), 'Phloem state must show bidirectional sugar flow');
  assert.ok(s1.vi.includes('không phải luôn chỉ đi xuống'), 'Phloem must counter downward-only misconception');
});

test('Lô 06 · 12 b7-growth + m7-data-problems: zero baseline, tallest at week 4 vs max growth at week 1->2', () => {
  const env = loadAtlas();
  const res = runModelStates(env, 'b7-growth', 'm7-data-problems');
  assert.deepEqual([res.min, res.max, res.step, res.start], [1, 4, 1, 2]);
  const hs = [0, 4, 14, 20, 22];
  for (const st of res.states) {
    const hNow = hs[st.n], dh = hs[st.n] - hs[st.n - 1];
    assert.ok(st.svg.includes(`${hNow} cm (+${dh})`), `Mismatch at week ${st.n}`);
    assert.ok(st.svg.includes('>0<'), 'Zero baseline tick missing');
    const expectedY = 184 - hNow * 6;
    assert.ok(st.svg.includes(`y1="${expectedY}"`), `Ruler-chart alignment mismatch at week ${st.n}`);
  }
  const fs = require('node:fs');
  const src = fs.readFileSync(require('node:path').join(__dirname, '..', 'js/atlas.js'), 'utf8');
  assert.ok(src.includes("'b7-growth|m7-data-problems'"), 'Missing pairPrompts for 12');
});

test('Sector count, aligned rulers and conserved area at every slider position', () => {
  const env=loadAtlas();
  for(const {n,svg} of runModelStates(env,'m7-probability','m7-rational').states){
    assert.equal((svg.match(/A84 84 /g)||[]).length,8);
    assert.equal((svg.match(/fill="white"/g)||[]).length,n);
    assert.ok(svg.includes((n/8*100)+'%'));
  }
  for(const {n,svg} of runModelStates(env,'p6-measuring','m6-fractions').states){
    assert.equal((svg.match(/<circle /g)||[]).length,2);
    assert.ok(svg.includes(n+'/5 cm') && svg.includes(2*n+'/10 cm'));
    assert.equal(svg.split('cx="'+(40+56*n)+'"').length,3);
  }
  for(const {n,svg} of runModelStates(env,'m8-identities','m8-factoring').states){
    const areas=Array.from(svg.matchAll(/<rect [^>]*width="(\d+)" height="(\d+)" [^>]*fill="#(?:92bdfd|65d6b7)"/g), m=>m[1]*m[2]/225);
    assert.equal(areas[0]+areas[1],36-n*n);
    assert.equal(areas[2]+areas[3],36-n*n);
  }
});

test('Pond readings are a 24-hour example and echoes use a round trip',()=>{
  const env=loadAtlas();
  const pond=runModelStates(env,'b7-animal-exchange','m7-data').states;
  assert.equal(pond.length,25);
  assert.match(pond[12].svg,/18:00.*10 mg\/L/);
  assert.match(pond[23].svg,/05:00.*4 mg\/L/);
  for (const {n,svg} of runModelStates(env,'b7-responses','p7-sound-reflection').states){
    assert.ok(svg.includes('÷ 2 = '+(17*n/100)+' m'));
  }
});

test('Folds, roots, recovery, shadows and pressure keep their reference quantities',()=>{
  const env=loadAtlas();
  for(const {n,svg} of runModelStates(env,'m3-symmetry','m3-shapes-make').states){
    assert.ok(svg.includes('x="180" y="'+(21+37*n)+'" width="35"'));
    assert.equal((svg.match(/fill="#2353bc"/g)||[]).length,4);
  }
  for(const {n,svg} of runModelStates(env,'m7-powers','m7-real').states){
    assert.ok(svg.includes('√'+n*n+' = '+Math.abs(n)));
    assert.equal((svg.match(/<rect /g)||[]).length,n*n);
  }
  const recovery=runModelStates(env,'b8-circulation','m8-functions-graphs').states;
  assert.match(recovery[3].svg,/140 bpm/);
  assert.match(recovery[4].svg,/115 bpm/);
  assert.match(recovery[8].svg,/80 bpm/);
  for(const {n,svg} of runModelStates(env,'p7-light-shadow','m7-proportional').states){
    assert.ok(svg.includes('l'+24*n+' '+32*n+'"'));
    assert.ok(svg.includes('1.5 m') && svg.includes('>'+2*n+' m<'));
  }
  for(const {n,svg,vi} of runModelStates(env,'p8-pressure','m8-functions-graphs').states){
    assert.ok(svg.includes('600 N') && vi.includes(Math.round(600/(n/10000))+' Pa'));
  }
});

test('s79 keeps both routes fixed and compares arrival times on one scale', () => {
  const {states,start}=runModelStates(loadAtlas(),'p7-speed','m7-data');
  assert.equal(start,80);
  assert.equal(states.length,10);
  for (const {n,svg,vi,en} of states) {
    assert.ok(svg.includes('M15 138V81H129V138') && svg.includes('M15 138L129 138'));
    assert.ok(svg.includes('M200 173L270 113'));
    assert.ok(svg.includes('M200 173L'+(200+7*(1200/n))+' 53'));
    assert.ok(vi.includes(n===120?'đến cùng lúc':n<120?'An đến trước':'Bình đến trước'));
    assert.ok(en.includes(n===120?'arrive together':n<120?'An arrives first':'Bình arrives first'));
    assert.ok(vi.includes(String(Number((1200/n).toFixed(2))).replace('.',',')+' phút'));
  }
});

test('cup fractions, compass directions and garden tiles follow every control position', () => {
  const env=loadAtlas();
  for(const {n,svg} of runModelStates(env,'s4-air','m4-fractions').states){
    assert.ok(svg.includes((4-n)+'/4 + '+n+'/4 = 1'));
    assert.equal((svg.match(/>≈</g)||[]).length,n+1);
  }
  for(const {n,vi,en} of runModelStates(env,'s4-wind','m4-angles').states){
    assert.ok(vi.includes(['Bắc sang Nam','Đông sang Tây','Nam sang Bắc','Tây sang Đông'][n/90]));
    assert.ok(en.includes(['north to south','east to west','south to north','west to east'][n/90]));
  }
  for(const {n,svg} of runModelStates(env,'s5-soil','m5-decimals').states){
    assert.equal((svg.match(/#8ae1b6/g)||[]).length,4*n);
    assert.equal((svg.match(/#f6cea1/g)||[]).length,20-4*n);
  }
  for(const {n,svg} of runModelStates(env,'s5-flowers','m5-decimals').states){
    assert.equal((svg.match(/#df503a/g)||[]).length,7+n);
    assert.equal((svg.match(/#ffcd6b/g)||[]).length,5*(23-n));
  }
});

test('negative temperatures, masses, evaporation, paper circuits and energy stay consistent', () => {
  const env=loadAtlas();
  for(const {n,svg} of runModelStates(env,'p6-measuring','m6-integers').states)
    assert.ok(svg.includes('−3 '+(n<0?'− ':'+ ')+Math.abs(n)+' = '+String(n-3).replace('-','−')+' °C'));
  for(const {n,svg} of runModelStates(env,'p8-density','m8-slope').states)
    assert.ok(svg.includes('Al · '+27*n/10+' g') && svg.includes('Fe · '+78*n/10+' g'));
  for(const {n,svg} of runModelStates(env,'b8-skin-temperature','m8-functions-graphs').states)
    assert.ok(svg.includes('A · '+[0,3,5,7,8,9][n]+'/10') && svg.includes('B · '+n+'/10'));
  for(const {n,svg} of runModelStates(env,'p8-circuits','m8-linear-eq').states)
    assert.equal((svg.match(/#ffd255/g)||[]).length,n);
  for(const {n,svg} of runModelStates(env,'p9-mechanical-energy','m9-quadratic').states)
    assert.equal((svg.match(/#ec973e/g)||[]).length,n*n);
});

test('count feet rather than wings, read smaller bearings and conserve water', () => {
  const env=loadAtlas();
  for (const {n,svg} of runModelStates(env,'s3-animal-parts','m3-expressions').states) {
    assert.equal((svg.match(/y="67" width="10" height="6"/g)||[]).length,12+2*n);
    assert.ok(svg.includes((6-n)+' × 2 + '+n+' × 4 = '+(12+2*n)));
  }
  for (const {n,svg} of runModelStates(env,'p7-magnet','m7-angles').states) {
    assert.ok(svg.includes('rotate('+n+' 125 112)'));
    assert.ok(svg.includes('>'+Math.min(n,360-n)+'°<'));
  }
  for (const {n,svg} of runModelStates(env,'s3-materials','m3-data-tables').states)
    assert.ok(svg.includes('100 − '+n+' = '+(100-n)));
});

test('daylight overlap includes both boundary readings and a notch changes only one edge', () => {
  const env=loadAtlas();
  const {states}=runModelStates(env,'s3-day-night','m3-data-compare');
  assert.equal(states.length,29);
  for(const {n,en} of states){
    assert.equal(en.includes('both intervals.' ) && !en.includes('outside'), n>=6.5 && n<=17.5);
    assert.equal(en.includes('outside'), n<5.5 || n>18.5);
  }
  for(const {n,svg,vi} of runModelStates(env,'s3-plant-parts','m3-symmetry').states){
    assert.ok(svg.includes('L'+(271-24*n)+' 115'));
    assert.equal(vi.includes('mọi hàng'),n===0);
  }
});
