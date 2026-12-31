/* Bộ luyện Toán 2 (drills/toan2-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js.
 * Kiểm khung và phủ kĩ năng, đếm và đo lại hình từ SVG, tính lại đáp án cùng phương án sai, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan2-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const N_OPT = 3;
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

/** Kĩ năng → bài gốc. js/skill-map.js lúc soạn chưa có kĩ năng m2-*; khi điều phối thêm vào thì hai bên phải khớp. */
const SKILLS = {
  'm2-a20-add': 'm2-add-sub-20', 'm2-a20-sub': 'm2-add-sub-20', 'm2-ml-find': 'm2-more-less', 'm2-ml-who': 'm2-more-less',
  'm2-a100-add': 'm2-add-sub-100', 'm2-a100-sub': 'm2-add-sub-100', 'm2-kl-mass': 'm2-kg-litre', 'm2-kl-litre': 'm2-kg-litre'
};
const MAPPED = plain(KL.skillMap.toan2 || []).filter((s) => !/^(m2-(tm|nk|ck|le|ls|pg|ch|at|mo|nl|sp|pt|tp|et|lr)|s2-(fl|bm|br|fw|ts|ur|sh|hs|ev|hc|tr))-/.test(s.id));   // bộ này soạn trước hai bài m2-times-2-5, m2-numbers-1000
if (MAPPED.length) test('mã kĩ năng khớp js/skill-map.js', () => assert.deepEqual(Object.fromEntries(MAPPED.map((s) => [s.id, s.lesson])), SKILLS));

test('khung: mỗi bộ 6–12 câu, phủ mọi kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), Object.keys(SKILLS).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan2-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Toán 2 · /); assert.match(s.title.en, /^Maths 2 · /);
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

test('mỗi câu: 3 lựa chọn, một đáp án đúng, song ngữ, câu rất ngắn, giọng văn đúng quy ước', () => {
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
    assert.ok(words(q.prompt.vi) <= 25, q.id + ' đề dài ' + words(q.prompt.vi));
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ': ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 25, q.id + ': ' + o.feedback.vi); });
    assert.ok(words(q.explain.vi) <= 25, q.id);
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

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  numeric('m2-a20-add-de1', 5 - (10 - 6), [10 - 6, 5]);
  numeric('m2-a20-add-de2', 7 + 9, [7 + 9 - 1, 10 + 7]);
  numeric('m2-a20-sub-de2', 11 - 4, [10 + (4 - 1), 11 - 4 + 1]);
  assert.equal(right('m2-a20-sub-de1'), 'Chỉ bớt tiếp ' + (6 - (14 - 10)));
  numeric('m2-ml-find-de1', 7 + 6, [7 - 6, 7 + 6 - 1]);
  numeric('m2-ml-find-de2', 13 - 5, [13 + 5, 13 - 5 + 1]);
  numeric('m2-ml-who-de1', 11 - 2, [11 + 2, 2]);
  numeric('m2-a100-add-de2', 56 + 28, [56 + 28 - 10, +('' + (5 + 2) + (6 + 8))]);
  numeric('m2-a100-sub-de2', 82 - 48, [82 - 48 + 10, (8 - 4) * 10 + (8 - 2)]);
  assert.equal(right('m2-a100-add-de1'), 'Viết ' + (9 + 4) % 10 + ', nhớ ' + Math.floor((9 + 4) / 10));
  numeric('m2-kl-mass-de2', 7 - 5, [1, 5]);
  numeric('m2-kl-litre-de2', 15 - 8, [15 + 8, 8]);
  // Hoa: 38 là kết quả khi quên bớt 1 chục, không trùng với lỗi lấy số lớn trừ số bé
  assert.equal((5 - 2) * 10 + (14 - 6), 38); assert.notEqual((5 - 2) * 10 + (6 - 4), 38); assert.equal(54 - 26, 28);
  assert.match(right('m2-a100-sub-de1'), /^Quên bớt 1 chục/);
});

test('mọi phép tính viết đủ hai vế trong lời giải và phản hồi đều đúng', () => {
  let n = 0;
  QS.forEach((q) => [q.explain, ...q.options.map((o) => o.feedback)].forEach((b) => ['vi', 'en'].forEach((l) => {
    [...b[l].matchAll(/((?:\d+ [+−] )+\d+)((?: = [\d +−]*\d)+)/g)].forEach((m) => {
      const val = (s) => s.trim().replace(/−/g, '-').split(/ (?=[+-])/).reduce((t, p) => t + Number(p.replace(/ /g, '')), 0);
      const all = [m[1], ...m[2].split(' = ').slice(1)].map(val); n++;
      all.forEach((v) => assert.equal(v, all[0], q.id + ': ' + m[0]));
    });
  })));
  assert.ok(n >= 20, 'có đọc được phép tính: ' + n);
});

test('phạm vi số: hai bài đầu trong 20, bài có nhớ trong 100 (trừ lỗi viết cả hai chữ số)', () => {
  QS.forEach((q) => (JSON.stringify([q.prompt, q.explain, q.options.map((o) => [o.text, o.feedback])]).match(/\d+/g) || []).forEach((n) => {
    const top = /a100/.test(q.id) ? 100 : /litre|who-de2/.test(q.id) ? 23 : 20;
    assert.ok(+n <= top || q.id === 'm2-a100-add-de2' && n === '714', q.id + ': ' + n);
  }));
});

test('đếm và đọc lại hình', () => {
  const side = (id, k) => svg(id).split('data-side="' + k + '"')[1].split('data-side=')[0];
  assert.deepEqual([things('m2-a20-add-de1', 'red'), things('m2-a20-add-de1', 'blue')], [6, 5]);
  assert.deepEqual([count(side('m2-a20-add-de2', 'old'), 'boat'), count(side('m2-a20-add-de2', 'new'), 'boat')], [7, 9]);
  assert.equal(things('m2-a20-sub-de1', 'dot'), 14); assert.equal(tags('m2-a20-sub-de1', 'data-part="slash"').length, 4);
  assert.equal(things('m2-a20-sub-de2', 'egg'), 11); assert.equal(things('m2-ml-who-de1', 'tree'), 11);
  const book = labels('m2-ml-who-de2'); const at = (n) => +book[book.indexOf(n) + 1];
  numeric('m2-ml-who-de2', at('Hà') - at('Minh'), [at('Hà') + at('Minh'), at('Hà') - at('Tâm')]);
  assert.deepEqual(labels('m2-a100-add-de2').slice(2), ['Sáng', '56', 'Chiều', '28']);
  assert.deepEqual([tags('m2-a100-sub-de2', 'data-unit="ten"').length, tags('m2-a100-sub-de2', 'data-unit="one"').length], [80, 2]);
  const kg = tags('m2-kl-mass-de1', 'data-kg=').map((t) => +t['data-kg']);
  numeric('m2-kl-mass-de1', kg.reduce((a, b) => a + b), [kg.length, kg[0] + kg[1]]);
  assert.equal(count(side('m2-kl-litre-de1', 'tall'), 'mug'), count(side('m2-kl-litre-de1', 'low'), 'mug')); assert.equal(right('m2-kl-litre-de1'), 'Chứa bằng nhau');
});

test('đo hình: thanh so sánh, mực nước, độ nghiêng của cân, cột chục và đơn vị', () => {
  const cell = tags('m2-ml-find-de1', 'data-cell="a"'), w = +cell[0].width;
  assert.equal(cell.length, 7); assert.equal(tags('m2-ml-find-de1', 'data-cell="b"').length, 7);
  assert.equal(tags('m2-ml-find-de1', 'data-part="more"')[0].width / w, 6);
  assert.equal(tags('m2-ml-find-de2', 'data-cell="a"').length, 13);
  assert.equal(tags('m2-ml-find-de2', 'data-part="known"')[0].width / w, 13 - 5); assert.equal(tags('m2-ml-find-de2', 'data-part="less"')[0].width / w, 5);
  const water = tags('m2-kl-litre-de2', 'data-part="water"')[0], full = tags('m2-kl-litre-de2', 'data-part="full"')[0], bottom = +water.y + +water.height;
  assert.equal(water.height / (bottom - full.y1), 8 / 15);
  const beam = (id) => tags(id, 'data-part="beam"')[0];
  assert.equal(beam('m2-kl-mass-de1').y1, beam('m2-kl-mass-de1').y2, 'thăng bằng');
  assert.ok(+beam('m2-kl-mass-de2').y1 > +beam('m2-kl-mass-de2').y2, 'đĩa trái nặng hơn nên thấp hơn');
  ['m2-a100-add-de1', 'm2-a100-sub-de1'].forEach((id) => ['tens', 'ones'].forEach((c) => assert.equal(new Set(tags(id, 'data-col="' + c + '"').map((t) => t.x)).size, 1, id)));
  const read = (id, r) => +[...svg(id).matchAll(new RegExp('data-row="' + r + '"[^>]*>(\\d)<', 'g'))].map((m) => m[1]).join('');
  assert.deepEqual([read('m2-a100-add-de1', 'a'), read('m2-a100-add-de1', 'b')], [29, 34]);
  assert.deepEqual(['a', 'b', 'r'].map((r) => read('m2-a100-sub-de1', r)), [54, 26, 38]);
});

test('chữ trong ô bảng nằm giữa ô ở cả hai ngôn ngữ', () => {
  ['m2-ml-who-de2', 'm2-a100-add-de2'].forEach((id) => {
    const texts = (svg(id).match(/<text[^>]*>/g) || []).map(attrs);
    tags(id, 'data-mid="cell"').forEach((b) => {
      const inside = texts.filter((t) => +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length >= 1, id);
      inside.forEach((t) => { assert.equal(+t.x, +b.x + b.width / 2, id); assert.equal(+t.y, +b.y + b.height / 2 + 9, id); });
    });
  });
});
