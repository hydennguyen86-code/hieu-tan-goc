/* Bộ luyện cho bốn bài lớp 1 mới (drills/toan1-, tnxh1-bai-moi-1.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI hình, bó chục, que rời và đo cạnh trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-1.js', 'drills/tnxh1-bai-moi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi1Drills, ...KL.tnxh1BaiMoi1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const polys = (s, cls) => [...s.matchAll(/<polygon class="obj-(\w+)" points="([^"]+)"/g)].filter((m) => m[1] === cls).map((m) => m[2].split(' ').map((p) => p.split(',').map(Number)));
const sides = (P) => P.map((p, i) => { const r = P[(i + 1) % P.length]; return Math.hypot(r[0] - p[0], r[1] - p[1]); });

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-(sh|nh)|s1-(pa|rs))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('2 đáp án có hình, song ngữ, chữ rất ngắn; gợi ý không đọc ra đáp án', () => {
  QS.forEach((q) => {
    assert.equal(q.options.length, 2, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(words(q.prompt.vi) <= 15, q.id + ' ' + words(q.prompt.vi)); assert.ok(words(q.explain.vi) <= 20, q.id + ' ' + words(q.explain.vi));
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 4, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 20, q.id + ' ' + o.feedback.vi); assert.match(o.svg, /^<svg viewBox="0 0 160 120"/, q.id); assert.ok(o.alt.vi && o.alt.en, q.id); });
    assert.match(q.figure.svg, /^<svg viewBox="0 0 400 \d+"/, q.id);
    [q.figure.svg, ...q.options.map((o) => o.svg)].forEach((s) => { assert.ok([...s.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 26), q.id); assert.doesNotMatch(s, /NaN|undefined/, q.id); });
    [q.prompt, q.explain, q.figure.alt, ...q.options.flatMap((o) => [o.text, o.feedback, o.alt])].forEach((t) => { assert.doesNotMatch(t.en, VI, q.id); assert.doesNotMatch(t.vi, /Con đã|câu trên|113|114|115/, q.id); });
    ['vi', 'en'].forEach((l) => assert.ok(!no(q).feedback[l].toLowerCase().includes(ok(q).text[l].toLowerCase()), q.id));
  });
});

test('đáp án đúng chia đều hai bên, không luôn dài nhất hay ngắn nhất', () => {
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

test('hình phẳng: đếm và đo cạnh trong tranh', () => {
  const s = svg('m1-sh-name-tt1'), tri = polys(s, 'tri'); tri.forEach((P) => assert.equal(P.length, 3));
  assert.equal(say('m1-sh-name-tt1'), tri.length + ' hình'); assert.equal(no(byId['m1-sh-name-tt1']).text.vi, tri.length - 1 + ' hình');
  const [vuông] = polys(s, 'square'), v = sides(vuông); assert.equal(vuông.length, 4); assert.ok(Math.max(...v) - Math.min(...v) < 0.01);
  const rect = (part) => [...svg('m1-sh-name-tt2').matchAll(new RegExp('data-part="' + part + '" x="[\\d.]+" y="[\\d.]+" width="(\\d+)" height="(\\d+)"', 'g'))].map((m) => [+m[1], +m[2]]);
  const [w, h] = rect('piece')[0], lỗ = rect('hole'); assert.ok(w > 1.5 * h); assert.equal(lỗ.length, 2);
  assert.deepEqual(lỗ.map(([a, b]) => a >= w && b >= h), [false, true]); assert.equal(lỗ[0][0], lỗ[0][1]); assert.equal(say('m1-sh-name-tt2'), 'Ô chữ nhật');
  const nửa = polys(svg('m1-sh-change-tt1'), 'half'); assert.equal(nửa.length, 2);
  nửa.forEach((P) => { const c = sides(P).sort((a, b) => a - b); assert.equal(c[0], c[1]); assert.ok(Math.abs(c[2] ** 2 - 2 * c[0] ** 2) < 0.01); }); assert.equal(say('m1-sh-change-tt1'), 'Hình vuông');
  const cờ = polys(svg('m1-sh-change-tt2'), 'flag').map((P) => sides(P).sort((a, b) => a - b)); assert.equal(cờ.length, 2); assert.deepEqual(cờ[0], cờ[1]); assert.match(say('m1-sh-change-tt2'), /^Đúng/);
});

test('số đến 100: đếm lại bó chục và que rời', () => {
  const s = svg('m1-nh-tens-tt1'), bó = obj(s, 'bundle'); assert.equal(count(s, 'fill="#d97706"'), bó * 10); assert.equal(obj(s, 'stick'), 0);
  assert.equal(say('m1-nh-tens-tt1'), bó * 10 + ' que'); assert.equal(no(byId['m1-nh-tens-tt1']).text.vi, bó + ' que');
  const thẻ = (o) => 10 * obj(o.svg, 'ten') + obj(o.svg, 'one'), q = byId['m1-nh-tens-tt2']; assert.match(q.figure.svg, />82</); assert.equal(thẻ(ok(q)), 82); assert.equal(thẻ(no(q)), 28);
  const [xanh, vàng] = svg('m1-nh-compare-tt1').split('data-side="yellow"').map((x) => 10 * obj(x, 'bundle') + obj(x, 'stick')); assert.deepEqual([xanh, vàng], [63, 68]); assert.equal(say('m1-nh-compare-tt1'), vàng > xanh ? 'Hộp vàng' : 'Hộp xanh');
  const g = byId['m1-nh-compare-tt2'].options.map((o) => +/\d+/.exec(o.text.vi)[0]); assert.equal(say('m1-nh-compare-tt2'), 'Ghế ' + Math.min(...g)); byId['m1-nh-compare-tt2'].options.forEach((o) => assert.ok(o.svg.includes('>' + /\d+/.exec(o.text.vi)[0] + '<')));
});

test('cây, con vật, đi đường: đáp án khớp bài; bé luôn đi cùng người lớn', () => {
  Object.entries({ 's1-pa-parts-tt1': 'Rễ cây', 's1-pa-parts-tt2': 'Thiếu nước', 's1-pa-care-tt1': 'Nước sạch', 's1-pa-care-tt2': 'Chờ mèo ăn xong', 's1-rs-walk-tt1': 'Có, vẫn đội', 's1-rs-walk-tt2': 'Vòng trên vỉa hè', 's1-rs-cross-tt1': 'Đèn hình người', 's1-rs-cross-tt2': 'Sai, vẫn nắm tay' }).forEach(([k, v]) => assert.equal(say(k), v));
  ['s1-rs-walk-tt2', 's1-rs-cross-tt2'].forEach((id) => { assert.equal(obj(svg(id), 'person'), 2, id); assert.equal(count(svg(id), 'data-part="hands"'), 1, id); });
  const vạch = [...svg('s1-rs-cross-tt2').matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"[^>]*data-part="zebra"/g)]; assert.equal(vạch.length, 4); vạch.forEach((m) => assert.ok(+m[1] > +m[2], 'vạch nằm dọc theo hướng xe chạy'));
  assert.match(svg('s1-pa-care-tt1'), /data-bowl="empty"/);
});
