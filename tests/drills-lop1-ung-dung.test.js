/* Bộ luyện lớp 1 trong đời thực (drills/toan1-ung-dung-1.js, drills/tnxh1-ung-dung-1.js): 12 kĩ năng × 2 câu, mỗi câu 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI vật trong hình rồi tính đáp án và phương án sai. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1UngDung1Drills, ...KL.tnxh1UngDung1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const N_OPT = 2;
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const count = (s, cls) => s.split('class="obj-' + cls + '"').length - 1;
const things = (id, cls) => count(svg(id), cls);
/** Chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ. */
const labels = (id) => [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
const numeric = (id, answer, errors) => {
  const val = (s) => +/\d+/.exec(s)[0];
  assert.equal(val(right(id)), answer, id);
  assert.deepEqual(byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b), errors.slice().sort((a, b) => a - b), id);
  assert.equal(new Set([answer, ...errors]).size, N_OPT, id);
};

test('khung: 3 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(toan1|tnxh1)$/.test(s.course) && !/^(m1-(nh|sh|ah|cw|lc|ps|so|wp|ms)|s1-(pa|rs|fh|sc|hb|cm|we|bp|se))-/.test(s.id));
  assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 12);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('mỗi câu: 2 lựa chọn, một đáp án đúng, song ngữ, câu rất ngắn, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, N_OPT, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, N_OPT, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d[.,]\d|%/.test(b.vi + ' ' + b.en), q.id);
      assert.ok(!/Con đã|câu trên|như trên/i.test(b.vi), q.id);
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    assert.ok(words(q.prompt.vi) <= 15, q.id + ' đề dài ' + words(q.prompt.vi));
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ': ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 20, q.id + ': ' + o.feedback.vi); });
    assert.ok(words(q.explain.vi) <= 20, q.id);
  });
});

test('phản hồi của phương án sai không đọc ra đáp án', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d,A-Za-zÀ-ỹ])', 'i');
      assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]);
    }));
  });
});

test('đáp án đúng rải đều các vị trí; dài nhất / ngắn nhất duy nhất ≤ 1/3 số câu ở cả vi và en', () => {
  const pos = Array(N_OPT).fill(0);
  QS.forEach((q) => { pos[q.options.findIndex((o) => o.correct)]++; });
  assert.ok(Math.max(...pos) - Math.min(...pos) <= 1, pos.join(' '));
  ['vi', 'en'].forEach((l) => {
    let long = 0, short = 0;
    QS.forEach((q) => {
      const r = q.options.find((o) => o.correct).text[l].length, w = q.options.filter((o) => !o.correct).map((o) => o.text[l].length);
      if (r > Math.max(...w)) long++;
      if (r < Math.min(...w)) short++;
    });
    assert.ok(long <= QS.length / 3 && short <= QS.length / 3, l + ' ' + long + ' ' + short);
  });
});

test('hình: ít nhất 2/3 số câu, khung 400, chữ ≥ 22, an toàn, nhãn và mô tả song ngữ', () => {
  assert.ok(QS.filter((q) => q.figure).length >= QS.length * 2 / 3);
  const check = (id, s, alt, w) => {
    const h = +new RegExp('^<svg viewBox="0 0 ' + w + ' (\\d+)"').exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 22, id + ' ' + m));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < w && +m[2] > 15 && +m[2] < h, id));
    assert.ok(alt.vi && alt.en && !VI.test(alt.en), id);
    const pair = /<g class="bi-svg"><text class="vi"([^>]*)>([^<]*)<\/text><text class="en en-swap"([^>]*)>([^<]*)<\/text><\/g>/g;
    [...s.matchAll(pair)].forEach((p) => { assert.equal(p[1], p[3], id + ': hai ngôn ngữ cùng một chỗ'); assert.ok(!VI.test(p[4]), p[4]); });
    [...s.replace(pair, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]), id + ': ' + m[1]));
  };
  QS.forEach((q) => {
    if (q.figure) check(q.id, q.figure.svg, q.figure.alt, 400);
    q.options.forEach((o) => { if (o.svg) check(q.id, o.svg, o.alt, 160); });
  });
});

test('lớp 1: đáp án nào cũng có hình; hình số vẽ đúng số chấm', () => {
  QS.forEach((q) => q.options.forEach((o) => {
    assert.ok(o.svg && o.alt.vi, q.id);
    const m = /^Số (\d+) và số chấm/.exec(o.alt.vi);
    if (m) { assert.equal(count(o.svg, 'dot'), +m[1], q.id); assert.equal(+/\d+/.exec(o.text.vi)[0], +m[1], q.id); }
  }));
});

test('chỉ dùng số 0–10', () => {
  QS.forEach((q) => (JSON.stringify([q.prompt, q.explain, q.options.map((o) => [o.text, o.feedback])]).match(/\d+/g) || []).forEach((n) => assert.ok(+n <= 10, q.id + ': ' + n)));
});

test('đếm lại vật trong hình rồi tính đáp án và phương án sai', () => {
  const side = (id, k) => svg(id).split('data-side="' + k + '"').slice(1).map((x) => x.split(/data-side=/)[0]).join('');
  const thỏ = things('m1-n10-count-tt1', 'rabbit'); numeric('m1-n10-count-tt1', thỏ, [thỏ + things('m1-n10-count-tt1', 'chick')]);
  const tủ = labels('m1-n10-count-tt2'); numeric('m1-n10-count-tt2', tủ.indexOf('?') + 1, [9]); assert.deepEqual(tủ.map((x, i) => (x === '?' ? i + 1 : +x)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  numeric('m1-n10-apply-tt1', 6 + 1, [6 - 1]); assert.ok(!labels('m1-n10-apply-tt1').includes('7'));
  assert.deepEqual(labels('m1-n10-apply-tt2'), ['8', '7', '6', '?']); numeric('m1-n10-apply-tt2', 6 - 1, [6 + 1]);
  assert.equal(things('m1-cm-pair-tt1', 'kid'), things('m1-cm-pair-tt1', 'hat')); assert.equal(right('m1-cm-pair-tt1'), 'Bằng nhau');
  assert.ok(count(side('m1-cm-pair-tt2', 'left'), 'egg') === 5 && count(side('m1-cm-pair-tt2', 'right'), 'egg') > 5); assert.equal(right('m1-cm-pair-tt2'), 'Rổ phải');
  const v = count(side('m1-cm-apply-tt1', 'gold'), 'kid'), x = count(side('m1-cm-apply-tt1', 'green'), 'kid'); numeric('m1-cm-apply-tt1', x - v, [x]);
  const đ = ['p1', 'p2', 'p3'].map((k) => count(side('m1-cm-apply-tt2', k), 'berry')); numeric('m1-cm-apply-tt2', đ.indexOf(Math.max(...đ)) + 1, [3]); assert.equal(new Set(đ).size, 3);
  assert.equal(things('m1-pw-split-tt1', 'berry'), 8); byId['m1-pw-split-tt1'].options.forEach((o) => { const [a, b] = o.text.vi.match(/\d+/g).map(Number); assert.equal(a + b, 8); assert.equal(a === b, !!o.correct); });
  const c = things('m1-pw-split-tt2', 'pip'); numeric('m1-pw-split-tt2', 9 - c, [c]);
  const p = ['p1', 'p2', 'p3'].map((k) => count(side('m1-pw-apply-tt1', k), 'berry')); numeric('m1-pw-apply-tt1', p[0] + p[1] + p[2], [p[0] + p[1]]);
  const k = things('m1-pw-apply-tt2', 'kid'); numeric('m1-pw-apply-tt2', 8 - k, [k]);
  assert.equal(count(side('m1-as-ops-tt1', 'up'), 'apple'), 8 - 3); assert.equal(count(side('m1-as-ops-tt1', 'down'), 'apple'), 3); assert.equal(right('m1-as-ops-tt1'), '8 − 3');
  numeric('m1-as-ops-tt2', things('m1-as-ops-tt2', 'frog') - 0, [0]);
  numeric('m1-as-apply-tt1', 9 - things('m1-as-apply-tt1', 'sweet'), [9]);
  const b = things('m1-as-apply-tt2', 'pencil'); numeric('m1-as-apply-tt2', 10 - b, [b]);
});

test('Tự nhiên và Xã hội 1: hình không lộ đáp án, lời khớp điều đã dạy', () => {
  assert.equal(right('s1-sn-organs-tt1'), 'Mắt'); assert.equal(right('s1-sn-organs-tt2'), 'Không thấy'); assert.equal(right('s1-sn-safe-tt1'), 'Chờ nguội'); assert.equal(right('s1-sn-safe-tt2'), 'Gọi người lớn');
  assert.equal(tags('s1-sk-sun-tt1', 'data-part="shadow"').length, 1, 'chỉ vẽ bóng buổi trưa');
  const [trua, chieu] = tags('s1-sk-sun-tt1', 'data-part="sun"').map((s) => +s.cy); assert.ok(trua < chieu, 'chiều Mặt Trời thấp hơn');
  const rx = (o) => +/data-part="shadow"[^>]*rx="([\d.]+)"/.exec(o.svg)[1], O = byId['s1-sk-sun-tt1'].options; assert.ok(rx(O.find((o) => o.correct)) > 2 * rx(O.find((o) => !o.correct)));
  assert.equal(right('s1-sk-sun-tt2'), 'Phía đông'); assert.ok(!labels('s1-sk-sun-tt2').some((t) => /đông|tây/.test(t)));
  assert.equal(right('s1-sk-night-tt1'), 'Sau đám mây'); assert.equal(right('s1-sk-night-tt2'), 'Nhiều sao hơn'); assert.equal(tags('s1-sk-night-tt2', 'data-part="star"').length, 1);
});
