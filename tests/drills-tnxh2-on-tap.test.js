/* Bộ luyện Tự nhiên và Xã hội 2 (drills/tnxh2-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js.
 * Kiểm khung và phủ kĩ năng, đếm và đo lại hình từ SVG, tính lại đáp án cùng phương án sai, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/tnxh2-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2OnTapDrills);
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

/** Kĩ năng → bài gốc. js/skill-map.js lúc soạn chưa có kĩ năng s2-*; khi điều phối thêm vào thì hai bên phải khớp. */
const SKILLS = { 's2-hb-home': 's2-habitats', 's2-hb-keep': 's2-habitats', 's2-se-know': 's2-seasons', 's2-se-wear': 's2-seasons' };
const MAPPED = plain(KL.skillMap.tnxh2 || []).filter((s) => !/^s2-(fl|bm|br|fw|ts|ur|sh|hs|ev|hc|tr)-/.test(s.id));   // bộ này soạn trước bài s2-floods-landslides
if (MAPPED.length) test('mã kĩ năng khớp js/skill-map.js', () => assert.deepEqual(Object.fromEntries(MAPPED.map((s) => [s.id, s.lesson])), SKILLS));

test('khung: mỗi bộ 6–12 câu, phủ mọi kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), Object.keys(SKILLS).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh2-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Tự nhiên và Xã hội 2 · /); assert.match(s.title.en, /^Nature and Society 2 · /);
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
const lessonText = (id) => ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, f), 'utf8')).join('\n');

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('s2-habitats', 'Nơi sống có thức ăn, nước và chỗ ở'); has('s2-habitats', 'Chân vịt có màng để bơi'); has('s2-habitats', 'Chân gà có ngón rời'); has('s2-habitats', 'Giữ nước sạch là giúp cá và cây dưới ao sống khoẻ');
  has('s2-seasons', 'Miền Nam có mùa mưa và mùa khô'); has('s2-seasons', 'Mùa thu trời mát, lá vàng rơi'); has('s2-seasons', 'Mùa xuân ấm dần, cây ra lộc'); has('s2-seasons', 'Trời nóng: mặc áo thun mát'); has('s2-seasons', 'Mùa khô: ít mưa, nắng nhiều');
});

test('con vật sống dưới nước: đối chiếu với cách xếp của bài gốc', () => {
  const M = KL.widgets['s2-habitats/sort'].model, id = { 'cá': 'fish', 'tôm': 'shrimp', 'cua': 'crab', 'gà': 'hen', 'mèo': 'cat' };
  byId['s2-hb-home-de1'].options.forEach((o) => {
    const names = o.text.vi.toLowerCase().split(', '); assert.equal(names.length, 3);
    assert.equal(names.every((n) => M.habitatOf(id[n]) === 'water'), !!o.correct, o.text.vi);
  });
  assert.deepEqual(labels('s2-hb-home-de1').sort(), Object.keys(id).sort());
  Object.values(id).forEach((k) => assert.equal(things('s2-hb-home-de1', k), 1, k));
});

test('bảng nơi sống: chỉ một nơi đủ cả ba thứ, chữ nằm giữa ô ở cả hai ngôn ngữ', () => {
  const c = labels('s2-hb-keep-de1'), rows = [1, 2, 3].map((r) => c.slice(4 * r, 4 * r + 4));
  assert.deepEqual(c.slice(0, 4), ['Nơi', 'Thức ăn', 'Nước', 'Chỗ ở']);
  assert.deepEqual(rows.filter((r) => r.slice(1).every((x) => x === 'có')).map((r) => 'Nơi ' + r[0]), [right('s2-hb-keep-de1')]);
  assert.equal(rows[0][2], 'không', 'nơi A thiếu nước'); assert.equal(rows[2][1], 'không', 'nơi C thiếu thức ăn');
  const texts = (svg('s2-hb-keep-de1').match(/<text[^>]*>/g) || []).map(attrs);
  tags('s2-hb-keep-de1', 'data-mid="cell"').forEach((b) => {
    const inside = texts.filter((t) => +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
    assert.ok(inside.length >= 1);
    inside.forEach((t) => { assert.equal(+t.x, +b.x + b.width / 2); assert.equal(+t.y, +b.y + b.height / 2 + 9); });
  });
});

test('hình: màng chân, lá rơi, thứ tự áo, hai miền', () => {
  assert.equal(tags('s2-hb-home-de2', 'data-part="web"').length, 1);
  assert.ok(tags('s2-se-know-de2', 'data-part="leaf"').length >= 5);
  const x = (k) => +new RegExp('class="obj-' + k + '" transform="translate\\(([\\d.]+)').exec(svg('s2-se-wear-de1'))[1];
  const order = ['coat', 'raincoat', 'tshirt'].sort((a, b) => x(a) - x(b));
  assert.equal(right('s2-se-wear-de1'), 'Áo số ' + (order.indexOf('tshirt') + 1));
  const w = KL.widgets['s2-seasons/wardrobe'].model;
  assert.ok(w.fits('south', 'dry', 'tshirt') && !w.fits('south', 'dry', 'coat') && !w.fits('south', 'dry', 'raincoat') && w.fits('north', 'summer', 'tshirt'));
  assert.equal(plain(w.seasonsOf('south')).length, 2); assert.equal(right('s2-se-wear-de2'), 'Áo thun mát');
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, ws) => { const s = (labels(id).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en).toLowerCase(); ws.forEach((w) => assert.ok(!s.includes(w), id + ': ' + w)); };
  none('s2-hb-home-de1', ['nước', 'water']); none('s2-hb-home-de2', ['ao', 'hồ', 'bơi', 'pond', 'swim']);
  none('s2-se-know-de1', ['khô', 'dry']); none('s2-se-know-de2', ['mùa', 'autumn']); none('s2-se-wear-de2', ['áo', 'shirt']);
});
