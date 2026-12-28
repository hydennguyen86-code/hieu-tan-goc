/* Bộ luyện Toán 1 (drills/toan1-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js.
 * Kiểm khung và phủ kĩ năng, đếm và đo lại hình từ SVG, tính lại đáp án cùng phương án sai, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan1-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1OnTapDrills);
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

/** Kĩ năng → bài gốc, đọc từ js/skill-map.js. */
const SKILLS = Object.fromEntries(plain(KL.skillMap.toan1).filter((s) => /^m1-/.test(s.lesson) && !/^m1-(nh|sh|ah|cw|lc|ps|so|wp|ms)-/.test(s.id)).map((s) => [s.id, s.lesson]));

test('khung: mỗi bộ 6–12 câu, phủ mọi kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), Object.keys(SKILLS).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan1-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Toán 1 · /); assert.match(s.title.en, /^Maths 1 · /);
    assert.ok(s.questions.length >= 6 && s.questions.length <= 12, s.id);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = s.questions.filter((q) => q.level === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, SKILLS[l.key], q.id); assert.ok(KL.lessons[q.review], q.id); });
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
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
  const side = (id, k) => { const s = svg(id).split('data-side="' + k + '"').slice(1).map((x) => x.split(/data-side=/)[0]); return s.join(''); };
  const n = things('m1-n10-count-de1', 'chick'); numeric('m1-n10-count-de1', n, [n - 1]);
  assert.equal(things('m1-n10-count-de2', 'bird'), 1);
  const at = /class="obj-bird" transform="translate\([\d.]+ ([\d.]+)\)/.exec(svg('m1-n10-count-de2'));
  assert.ok(+at[1] < 86, 'chim đậu cành trên'); assert.equal(right('m1-n10-count-de2'), 'Cành dưới');
  assert.equal(things('m1-n10-apply-de1', 'kid'), 6 + 1); numeric('m1-n10-apply-de1', 6 + 1, [6]);
  const tagged = tags('m1-n10-apply-de2', 'data-tag=').length;
  assert.equal(things('m1-n10-apply-de2', 'butterfly'), tagged + 1); numeric('m1-n10-apply-de2', tagged + 1, [tagged]);
  const rab = things('m1-cm-pair-de1', 'rabbit'), car = things('m1-cm-pair-de1', 'carrot');
  assert.equal(tags('m1-cm-pair-de1', 'class="pair"').length, Math.min(rab, car)); assert.ok(rab > car); assert.equal(right('m1-cm-pair-de1'), 'Thỏ nhiều hơn');
  assert.equal(count(side('m1-cm-pair-de2', 'left'), 'berry'), count(side('m1-cm-pair-de2', 'right'), 'berry')); assert.equal(right('m1-cm-pair-de2'), 'Dấu =');
  const [l, r] = ['left', 'right'].map((k) => count(side('m1-cm-apply-de1', k), 'egg')); assert.deepEqual([l, r], [7, 9]); assert.equal(right('m1-cm-apply-de1'), l < r ? 'Rổ trái' : 'Rổ phải');
  const kids = things('m1-cm-apply-de2', 'kid'), hats = things('m1-cm-apply-de2', 'hat'); numeric('m1-cm-apply-de2', kids - hats, [hats]);
  const parts = (id) => tags(id, 'data-part="bond"').length;
  ['m1-pw-split-de1', 'm1-pw-split-de2', 'm1-as-apply-de1'].forEach((id) => assert.equal(parts(id), 3, id));
  assert.deepEqual([things('m1-pw-split-de1', 'red'), things('m1-pw-split-de1', 'blue')], [5, 9 - 5]); assert.equal(right('m1-pw-split-de1'), '5 và ' + (9 - 5));
  assert.deepEqual([things('m1-pw-split-de2', 'red'), things('m1-pw-split-de2', 'blue')], [7, 10 - 7]); assert.notEqual(7 + 2, 10); assert.equal(right('m1-pw-split-de2'), 'Sai rồi');
  const out = things('m1-pw-apply-de1', 'chick'); assert.equal(out, 3); numeric('m1-pw-apply-de1', 8 - out, [8]);
  const bags = svg('m1-pw-apply-de2').split('data-bag=').slice(1).map((s) => count(s, 'sweet')); assert.deepEqual(bags, [5, 4, 5]);
  assert.equal(bags.flatMap((a, i) => bags.slice(i + 1).map((b) => a + b)).filter((t) => t === 10).length, 1); assert.equal(right('m1-pw-apply-de2'), '5 và 5');
  assert.deepEqual(['wire', 'fly'].map((k) => count(side('m1-as-ops-de1', k), 'bird')), [7, 2]); assert.equal(right('m1-as-ops-de1'), '7 + 2');
  numeric('m1-as-ops-de2', 9 - 3, [9 - 3 + 1]);
  byId['m1-as-apply-de1'].options.forEach((o) => { const [a, b, c] = o.text.vi.match(/\d+/g).map(Number); assert.equal(a - b === c, !!o.correct); });
  assert.equal(count(side('m1-as-apply-de2', 'in'), 'car') + count(side('m1-as-apply-de2', 'out'), 'car'), 10);
  assert.equal(count(side('m1-as-apply-de2', 'out'), 'car'), 4); numeric('m1-as-apply-de2', 10 - 4, [10 - 4 + 1]);
});

test('đo hình: vạch tia số cách đều, ếch đứng ở số 9, mũi tên chỉ sang trái', () => {
  const t = tags('m1-as-ops-de2', 'data-tick=').map((a) => +a.x1);
  assert.equal(t.length, 11); t.slice(1).forEach((x, i) => assert.equal(x - t[i], t[1] - t[0]));
  assert.equal(+/class="obj-frog" transform="translate\(([\d.]+)/.exec(svg('m1-as-ops-de2'))[1], t[9]);
  const a = tags('m1-as-ops-de2', 'stroke="#166534" stroke-width="5"').find((x) => x.x1); assert.ok(+a.x2 < +a.x1);
});

test('mô tả hình của câu đếm không nói đáp số', () => {
  ['m1-n10-count-de1', 'm1-n10-apply-de1', 'm1-n10-apply-de2', 'm1-cm-pair-de1', 'm1-cm-pair-de2', 'm1-cm-apply-de1', 'm1-cm-apply-de2', 'm1-pw-apply-de2', 'm1-as-ops-de1', 'm1-as-apply-de2'].forEach((id) => assert.ok(!/\d/.test(byId[id].figure.alt.vi + byId[id].figure.alt.en), id));
  assert.ok(!labels('m1-as-ops-de2').includes('6 bước'));
});
