/* Bộ luyện Vật lý 7 và Hoá học 7 tìm chỗ nhầm và đổi một dữ kiện (drills/vatly7-tim-loi-1.js, -2.js, hoahoc7-tim-loi-1.js): 48 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly7-tim-loi-1.js', 'drills/vatly7-tim-loi-2.js', 'drills/hoahoc7-tim-loi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.vatly7TimLoi1Drills, ...KL.vatly7TimLoi2Drills, ...KL.hoahoc7TimLoi1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 7 bộ, 48 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 96); assert.equal(new Set(QS.map((q) => q.id)).size, 96);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 48);
  SETS.forEach((s) => {
    assert.match(s.id, /^(vatly7|hoahoc7)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Vật lý|Hoá học) 7 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Physics|Chemistry) 7 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']);
      assert.ok(sk, l.key); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    });
  });
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); });
    });
    q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id));
  });
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; });
  at.forEach((n) => assert.ok(n >= 20 && n <= 28, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['p7-' + id] || byId['c7-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['force-friction', 'te-value', 'sound-travel', 'nm-graph', 'shadow', 'ps-path', 'atom-parts', 'table-layout', 'bond-share', 'valence-from-formula', 'magnet-field', 'et-limits'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 48);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const dv = q.data && q.data.loai === 'bang' ? ['dòng', 'in row'] : null, o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng hết, không (bước|dòng|ý) nào sai$|Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(All correct, no (step|row|point) is wrong$|Wrong (at step|in row|at point) \d, because )/, q.id);
      if (dv) { assert.ok(x.vi.includes(dv[0]), q.id); assert.ok(/row/.test(x.en), q.id); }
      assert.equal((x.vi.match(/^Sai \S+ (\d)/) || [])[1], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1], q.id);
    });
    assert.equal(o.filter((x) => /^Đúng hết/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.equal(new Set(k).size, 3, q.id);
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng hết/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 16, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng hết/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng hết/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };
/** Hoá trị, số proton và loại nguyên tố dùng để đối chiếu công thức. */
const Z = { H: 1, C: 6, N: 7, O: 8, F: 9, Na: 11, Mg: 12, K: 19, Cl: 17 }, SO = '₀₁₂₃₄₅₆₇₈₉', LA = { I: 1, II: 2, III: 3, IV: 4 };
const tach = (f) => [...f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].map(([, e, n]) => [e, n ? +[...n].map((c) => SO.indexOf(c)).join('') : 1]);
const ucln = (a, b) => (b ? ucln(b, a % b) : a);

test('Vật lý, bảng: tính lại từng dòng, dòng lệch là dòng đáp án nêu', () => {
  const so = (id, k) => cot(id, k).map((x) => nums(x)[0]), D3 = (id, f) => sai(id, [0, 1, 2].map(f), 'dòng');
  const dem = so('sound-pitch-tt9', 1), giay = so('sound-pitch-tt9', 2), tan = so('sound-pitch-tt9', 3); D3('sound-pitch-tt9', (i) => dem[i] / giay[i] === tan[i]);
  const bpm = so('tp-scale-tt9', 1), ph = so('tp-scale-tt9', 2); D3('tp-scale-tt9', (i) => gan(bpm[i] / 60, ph[i]));
  D3('tp-independent-tt9', (i) => { const [b, h] = nums(cot('tp-independent-tt9', 1)[i]), m = cot('tp-independent-tt9', 2)[i]; return m === 'Thử BPM' ? b !== 80 && h === 300 : b === 80 && h !== 300; });
  const db = so('nm-threshold-tt9', 1); D3('nm-threshold-tt9', (i) => (db[i] > 70 ? 'Vượt mốc' : 'Dưới mốc') === cot('nm-threshold-tt9', 2)[i]);
  const goc = so('ma-count-tt9', 1), anh = so('ma-count-tt9', 2); goc.forEach((g) => assert.equal(360 / g % 2, 0)); D3('ma-count-tt9', (i) => 360 / goc[i] - 1 === anh[i]);
  const g = so('ps-tilt-tt9', 1), tia = so('ps-tilt-tt9', 2); D3('ps-tilt-tt9', (i) => 2 * g[i] === tia[i]);
  Object.entries({ noise: ['Phản xạ tốt', 'Phản xạ tốt', 'Hấp thụ tốt'], mirror: ['Ảnh ảo', '18 cm', 'Không hứng được'], 'magnet-poles': ['Bị hút', 'Không hút', 'Bị hút'], 'em-design': ['Ngắt rơi ngay', 'Hút rất yếu', 'Còn giữ ghim'], 'cw-compass': ['Lệch', 'Chuẩn', 'Chuẩn'] })
    .forEach(([id, dung]) => { const c = cot(id + '-tt9', 1); assert.equal(c.length, 3, id); sai(id + '-tt9', c.map((x, i) => x === dung[i]), 'dòng'); });
});

test('Hoá học, bảng: đối chiếu công thức với hoá trị, số proton và loại nguyên tố', () => {
  const kl = new Set(['K', 'Mg', 'Na', 'Ca', 'Al', 'Zn']);
  sai('element-id-tt9', cot('element-id-tt9', 0).map((t, i) => ({ Oxygen: 'O', Magnesium: 'Mg', Potassium: 'K' })[t] === cot('element-id-tt9', 1)[i]), 'dòng');
  const m = { C: 12, O: 16, Na: 23 }; sai('element-table-tt9', D('element-table-tt9').hang.map((r) => { const [e, p, n] = r.map(cell); return +p === Z[e] && +n === m[e] - Z[e]; }), 'dòng');
  const vo = { Li: [2, 1], O: [2, 6], Mg: [2, 8, 2] }, LM = ['', 'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA']; sai('table-layout-tt9', D('table-layout-tt9').hang.map((r) => { const [e, ck, nh] = r.map(cell); return +ck === vo[e].length && nh === LM[vo[e].at(-1)]; }), 'dòng');
  sai('substance-tt9', D('substance-tt9').hang.map((r) => { const [f, l] = r.map(cell); return (tach(f).length === 1 ? 'Đơn chất' : 'Hợp chất') === l; }), 'dòng');
  sai('bond-model-tt9', D('bond-model-tt9').hang.map((r) => { const [f, l] = r.map(cell); return (tach(f).some(([e]) => kl.has(e)) ? 'Ion' : 'Cộng hoá trị') === l; }), 'dòng');
  sai('formula-write-ratio-tt9', D('formula-write-ratio-tt9').hang.map((r) => { const [c, h, f] = r.map(cell), t = tach(f), v = h.split(', ').map((x) => LA[x]); assert.deepEqual(t.map((x) => x[0]), c.split(', ')); return t[0][1] * v[0] === t[1][1] * v[1] && ucln(t[0][1], t[1][1]) === 1; }), 'dòng');
  const ht = { Zn: 2, O: 2, K: 1, S: 2, Mg: 2, Cl: 1 }; sai('formula-check-error-tt9', D('formula-check-error-tt9').hang.map((r) => { const [f, l] = r.map(cell), t = tach(f); return (t[0][1] * ht[t[0][0]] === t[1][1] * ht[t[1][0]] ? 'Đúng' : 'Sai') === l; }), 'dòng');
});

test('sơ đồ và lời ghi: đúng một bước sai đầu tiên, trùng bước đáp án nêu', () => {
  const o = (id) => D(id).o.map(cell);
  const S = (id, res, k) => { assert.equal(o(id).length, 3, id); sai(id, k, 'bước'); res.forEach((re, i) => assert.match(o(id)[i], re, id)); };
  S('speed-calc-tt9', [/30 phút = 0,3 giờ/, /v = s : t/, /12 : 0,3 = 40/], [gan(30 / 60, 0.3), true, gan(0.3 * 40, 12)]);
  S('te-expr-tt9', [/0,5v/, /15v/, /15,5v/], [true, gan(15 / 60, 15), 0.5 + 15 === 15.5]);
  S('te-value-tt9', [/0,4 · 15 \+ 2/, /= 6/, /6 \+ 2 = 8/], [true, gan(0.4 * 15, 6), 6 + 2 === 8]);
  S('road-safety-tt9', [/18 · 1 = 18/, /24 m/, /24 − 18 = 6/], [18 * 1 === 18, true, 18 + 24 === 6]);
  S('echo-tt9', [/340 m\/s và 0,6 s/, /= 204 m/, /cách 204 m/], [true, gan(340 * 0.6, 204), 204 / 2 === 204]);
  S('reflect-law-tt9', [/= 110°/, /= 55°/, /mặt gương: 55°/], [true, 110 / 2 === 55, 90 - 55 === 55]);
  S('atom-parts-tt9', [/7p nên vỏ có 7e/, /neutron không mang điện/, /\+7 cân bằng −7/], [Z.N === 7, true, 7 - 7 === 0]);
  S('atom-mass-tt9', [/19 \+ 20 = 39/, /thêm 19 amu/, /39 \+ 19 = 58/], [19 + 20 === 39, false, 39 + 19 === 58]);
  S('npk-mass-tt9', [/P₂O₅ chiếm 12%/, /50 : 12/, /4,17/], [true, gan(50 * 12 / 100, 50 / 12), Math.abs(50 / 12 - 4.17) < 0.01]);
  S('valence-read-tt9', [/chỉ số 1/, /1 · a = 2 · 2/, /hoá trị II$/], [true, true, 2 * 2 === 2]);
  S('formula-build-tt9', [/AlₓOᵧ/, /2:3/, /Al₃O₂$/], [true, 2 * 3 === 3 * 2, 3 * 3 === 2 * 2]);
  S('mass-percent-tt9', [/32 \+ 16 = 48/, /3 · 16 = 48/, /48 : 48 = 100%/], [32 + 3 * 16 === 48, 3 * 16 === 48, true]);
  S('valence-from-formula-tt9', [/3 · 2 = 6/, /tổng là 6/, /hoá trị III$/], [3 * 2 === 6, true, 6 / 2 === 3]);
  S('et-ratio-tt9', [/45 : 15 = 3/, /3 \+ 3 = 6/, /6 ghim/], [45 / 15 === 3, 3 * 3 === 6, true]);
  S('cw-triangle-tt9', [/220 \+ 350 = 570/, /nhỏ hơn 480/, /không tạo tam giác/], [220 + 350 === 570, false, true]);
  Object.entries({ 'light-beam': [2, /Mặt Trăng tự phát sáng/], 'substance-properties': [3, /cộng hoá trị/], 'bond-ion': [2, /Mg²⁻/], 'em-poles': [3, /vẫn hút cực S/] }).forEach(([id, [k, re]]) => { assert.match(o(id + '-tt9')[k - 1], re, id); sai(id + '-tt9', [1, 2, 3].map((x) => x !== k), 'bước'); });
  const d = D('speed-graph-tt9').diem.map((x) => x.so); sai('speed-graph-tt9', [d[1] - d[0] === 12, d[2] === d[1], d[3] - d[2] < d[1] - d[0]], 'ý');
  const n = D('nm-graph-tt9').diem.map((x) => x.so); sai('nm-graph-tt9', [n[1] - n[0] === 30, n[1] === 80 && Math.max(...n) === 80, n[1] - n[3] === 20], 'ý');
  const q = D('npk-element-tt9').phan; assert.equal(sum(q.map((x) => x.so)), 100); assert.equal(cell(q[2].nhan), 'K₂O'); sai('npk-element-tt9', [q[0].so === 18, false, q[3].so === 60], 'ý');
  sai('ma-flip-tt9', [1 % 2 === 1, 2 % 2 === 0, 3 % 2 === 0], 'ý');
});

test('đổi một dữ kiện: tính lại từ số trong hình và đề', () => {
  const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);
  assert.equal(D('force-friction-tt10').cot[1].so, 10); den('force-friction-tt10', 10);
  const c = D('speed-calc-tt10').duong[0].chang.map((x) => nums(cell(x))[0]); den('speed-calc-tt10', sum(c) / 1200, 2 * sum(c) / 1200);
  den('speed-graph-tt10', D('speed-graph-tt10').diem[2].so); den('te-expr-tt10', 0.5 + 0.5 + 0.5); den('te-value-tt10', 0.3 * 10); den('road-safety-tt10', 15, 15 * 1.6);
  den('sound-travel-tt10', 680 / 340); den('tp-scale-tt10', 60 / 120, 60 / 60); den('echo-tt10', 2 * 34 / 340, 2 * 51 / 340);
  const p = D('nm-threshold-tt10').cot.map((x) => x.so), v = (a) => a.filter((x) => x > 70).length; den('nm-threshold-tt10', v(p), v([p[0] - 12, p[1], p[2]]), 70);
  den('mirror-tt10', 0.8, 2.4, 2 * (1.2 + 0.4)); den('ma-count-tt10', 4, 360 / 45 - 1, 360 / 90 - 1); den('ps-tilt-tt10', 2 * 3, 2 * 1);
  den('atom-parts-tt10', 2); den('atom-mass-tt10', 13); den('element-id-tt10', 11 - 1); den('element-table-tt10', 20, 19); den('npk-element-tt10', 18, 8); den('npk-mass-tt10', 50 * 16 / 100, 16); den('table-layout-tt10', 3, 7); den('substance-tt10', 12 + 2 * 16);
  const e = Object.fromEntries(D('bond-share-tt10').cot.map((x) => [cell(x.nhan), x.so])); den('bond-share-tt10', 8 - e.O, 8 - e.N);
  const f = D('mass-percent-tt10').phan.map((x) => x.so); assert.deepEqual(f, [Math.round(1200 / 44), Math.round(3200 / 44)]); den('mass-percent-tt10', Math.round(1200 / 28), Math.round(1600 / 28));
  const g = D('et-ratio-tt10').cot.map((x) => x.so / nums(cell(x.nhan))[0]); g.forEach((x) => assert.ok(gan(x, 0.2))); den('et-ratio-tt10', 45 * 0.2, 0.2);
  const t = D('cw-triangle-tt10').chu.map((x) => nums(cell(x))[0]); assert.equal(t[0] + t[1], 700); say('cw-triangle-tt10', /B nằm giữa A và C/);
});

/** Bỏ khoảng trắng và đưa chỉ số trên, dưới về chữ số thường: hình vẽ chỉ số bằng cỡ chữ nhỏ và ngắt dòng ô dài. */
const gon = (x) => x.normalize('NFKC').replace(/&#39;|&apos;/g, "'").replace(/−/g, '-').replace(/\s+/g, '').normalize('NFC');

test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ cột và nhãn trong biểu đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, chu = gon(q.figure.svg.replace(/<[^>]*>/g, '')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu.includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
  });
  assert.equal(QS.filter((q) => q.figure).length, 56);
});
