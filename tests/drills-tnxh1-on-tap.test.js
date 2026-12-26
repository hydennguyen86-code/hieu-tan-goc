/* Bộ luyện Tự nhiên và Xã hội 1 (drills/tnxh1-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js.
 * Kiểm khung và phủ kĩ năng, đếm và đo lại hình từ SVG, tính lại đáp án cùng phương án sai, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/tnxh1-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1OnTapDrills);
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

/** Kĩ năng → bài gốc. js/skill-map.js lúc soạn chỉ có kĩ năng của s1-senses; s1-sk-* là mã đề xuất cho bài s1-sky. */
const SKILLS = { 's1-sn-organs': 's1-senses', 's1-sn-safe': 's1-senses', 's1-sk-sun': 's1-sky', 's1-sk-night': 's1-sky' };
test('mã kĩ năng khớp js/skill-map.js', () => plain(KL.skillMap.tnxh1).filter((s) => ['s1-senses', 's1-sky'].includes(s.lesson)).forEach((s) => assert.equal(SKILLS[s.id], s.lesson, s.id)));

test('khung: mỗi bộ 6–12 câu, phủ mọi kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), Object.keys(SKILLS).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh1-ot-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Tự nhiên và Xã hội 1 · /); assert.match(s.title.en, /^Nature and Society 1 · /);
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
const lessonText = (id) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');

test('lớp 1: đáp án nào cũng có hình', () => QS.forEach((q) => q.options.forEach((o) => assert.ok(o.svg && o.alt.vi && o.alt.en, q.id))));

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('s1-senses', 'Lưỡi để nếm'); has('s1-senses', 'Không có ánh sáng thì mắt không thấy'); has('s1-senses', 'Không nhét đồ vào tai, mũi'); has('s1-senses', 'tránh tiếng quá to');
  has('s1-sky', 'Sáng mọc đông, chiều lặn tây'); has('s1-sky', 'Mặt Trời phải ở bên ngược lại'); has('s1-sky', 'Sao vẫn ở đó, nắng chói nên con không thấy'); has('s1-sky', 'Không nhìn thẳng vào Mặt Trời');
});

test('an toàn: phương án nguy hiểm đều bị bác rõ, gọi người lớn, không nhìn thẳng Mặt Trời', () => {
  const wrong = (id) => byId[id].options.find((o) => !o.correct).feedback.vi;
  assert.match(wrong('s1-sn-safe-de1'), /không được.*gọi người lớn/); assert.match(byId['s1-sn-safe-de1'].options.find((o) => o.correct).feedback.vi, /gọi người lớn/);
  assert.match(byId['s1-sn-safe-de1'].explain.vi, /^Không nhét đồ vào tai, vào mũi/);
  assert.match(wrong('s1-sn-safe-de2'), /hại tai/); assert.match(wrong('s1-sk-night-de2'), /đừng nhìn thẳng Mặt Trời/);
});

test('đo hình: Mặt Trời, đông tây, sao, phòng tối', () => {
  const sun = tags('s1-sk-sun-de1', 'data-part="sun"')[0], pole = /data-part="pole"><line x1="([\d.]+)"/.exec(svg('s1-sk-sun-de1'));
  assert.equal(right('s1-sk-sun-de1'), +sun.cx > +pole[1] ? 'Bên trái' : 'Bên phải');
  assert.ok(+sun.cy > 82, 'Mặt Trời thấp hơn lá cờ');
  const panels = svg('s1-sk-sun-de2').split('data-panel=').slice(1).map((p) => {
    const x = (re) => +re.exec(p)[1];
    const s = x(/<circle cx="([\d.]+)"[^>]*data-part="sun"/), east = x(/x="([\d.]+)"[^>]*>đông</), west = x(/x="([\d.]+)"[^>]*>tây</);
    assert.ok(east > west, 'đông ở bên phải như bài gốc');
    return { n: p[1], rising: Math.abs(s - east) < Math.abs(s - west) };
  });
  assert.deepEqual(panels.filter((p) => p.rising).map((p) => 'Tranh ' + p.n), [right('s1-sk-sun-de2')]);
  assert.ok(tags('s1-sk-night-de1', 'data-part="star"').length >= 5 && tags('s1-sk-night-de1', 'data-part="moon"').length === 1);
  assert.equal(tags('s1-sk-night-de1', 'data-part="sun"').length, 0); assert.equal(right('s1-sk-night-de1'), 'Ban đêm');
  assert.equal(tags('s1-sk-night-de2', 'data-part="sun"').length, 1);
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, ws) => { const s = (labels(id).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en).toLowerCase(); ws.forEach((w) => assert.ok(!s.includes(w), id + ': ' + w)); };
  none('s1-sn-organs-de1', ['lưỡi', 'tongue']); none('s1-sn-organs-de2', ['bật', 'turn on']); none('s1-sk-sun-de1', ['bóng', 'shadow']);
  none('s1-sk-sun-de2', ['mọc', 'lặn', 'ris', 'sets']); none('s1-sk-night-de1', ['đêm', 'tối', 'night', 'dark']);
});
