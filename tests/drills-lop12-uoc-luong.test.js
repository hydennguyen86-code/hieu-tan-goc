/* Bộ luyện lớp 1 và lớp 2 “nói thế có đúng không, chọn cách làm” (drills/toan1-, tnxh1-, toan2-, tnxh2-uoc-luong-1.js): mỗi lớp 12 kĩ năng × 2 câu, lớp 1 có 2 đáp án có hình, lớp 2 có 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án và Đúng/Sai; ĐẾM LẠI vật trong hình rồi tính đáp án và phương án sai. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-uoc-luong-1.js', 'drills/tnxh1-uoc-luong-1.js', 'drills/toan2-uoc-luong-1.js', 'drills/tnxh2-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1UocLuong1Drills, ...KL.tnxh1UocLuong1Drills]);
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
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

test('lớp 1: câu “bạn nói thế có đúng không” có cả Đúng lẫn Sai', () => {
  const v = QS.filter((q) => /-tt5$/.test(q.id)).map((q) => right(q.id)); v.forEach((x) => assert.match(x, /^(Đúng|Sai), /));
  assert.equal(v.length, 12); assert.equal(v.filter((x) => /^Đúng/.test(x)).length, 6);
});

test('đếm lại vật trong hình rồi tính đáp án và phương án sai', () => {
  const side = (id, k) => svg(id).split('data-side="' + k + '"').slice(1).map((x) => x.split(/data-side=/)[0]).join('');
  const t = (k) => 'm1-' + k, n = (id, c) => things(t(id), c), s = (id, k, c) => count(side(t(id), k), c), opt = (id, ok) => byId[t(id)].options.find((o) => !!o.correct === ok).svg;
  const say = (id, re) => assert.match(right(t(id)), re, id), hops = (x) => x.split('data-part="hop"').length - 1;
  numeric(t('n10-count-tt5'), n('n10-count-tt5', 'leaf'), [5]); say('n10-count-tt5', /^Đúng/);
  assert.equal(n('n10-count-tt6', 'button'), 8);
  assert.equal(tags(t('n10-apply-tt5'), 'data-part="cell"').length, 10); numeric(t('n10-apply-tt5'), n('n10-apply-tt5', 'in') + n('n10-apply-tt5', 'more'), [n('n10-apply-tt5', 'in') - 1]); say('n10-apply-tt5', /^Sai/);
  assert.equal(n('n10-apply-tt6', 'marble'), 9); [true, false].forEach((k) => assert.equal(hops(opt('n10-apply-tt6', k)), 1)); say('n10-apply-tt6', /lùi/);
  assert.equal(n('cm-pair-tt5', 'pencil') - n('cm-pair-tt5', 'rubber'), 2); say('cm-pair-tt5', /^Đúng, bút/);
  assert.equal(n('cm-pair-tt6', 'blue') - n('cm-pair-tt6', 'red'), 1);
  assert.deepEqual([s('cm-apply-tt5', 'big', 'big'), s('cm-apply-tt5', 'small', 'small')], [4, 6]); say('cm-apply-tt5', /^Sai, bóng nhỏ/);
  assert.equal(n('cm-apply-tt6', 'kid'), n('cm-apply-tt6', 'cake'));
  numeric(t('pw-split-tt5'), n('pw-split-tt5', 'sweet'), [9]); say('pw-split-tt5', /^Sai/);
  assert.equal(s('pw-split-tt6', 'l', 'bean'), 5); assert.equal(s('pw-split-tt6', 'r', 'bean'), 1);
  numeric(t('pw-apply-tt5'), s('pw-apply-tt5', 'a', 'cake') + s('pw-apply-tt5', 'b', 'cake'), [6]); say('pw-apply-tt5', /^Đúng/);
  assert.equal(n('pw-apply-tt6', 'pencil') + hops(opt('pw-apply-tt6', true)), 7);
  numeric(t('as-ops-tt5'), n('as-ops-tt5', 'orange') - 3, [10]); say('as-ops-tt5', /^Sai/);
  const giữ = (k) => count(opt('as-ops-tt6', k), 'keep'); assert.equal(giữ(true) + count(opt('as-ops-tt6', true), 'off'), 5); assert.equal(count(opt('as-ops-tt6', true), 'off'), 2); assert.equal(giữ(false), 5); assert.equal(count(opt('as-ops-tt6', false), 'add'), 2);
  const còn = s('as-apply-tt5', 'stay', 'balloon'), bay = s('as-apply-tt5', 'gone', 'balloon'); assert.equal(còn + bay, 7); numeric(t('as-apply-tt5'), còn, [còn + bay + bay]); say('as-apply-tt5', /^Đúng/);
  [[true, 4], [false, 2]].forEach(([k, m]) => { const [vào, ra] = opt('as-apply-tt6', k).split('data-side="go"'); assert.equal(count(vào, 'frog'), m); assert.equal(count(ra, 'frog'), 2); });
});

test('Tự nhiên và Xã hội 1: hình khớp lời, đáp án khớp điều đã dạy', () => {
  const D1 = { 's1-sn-organs-tt5': 'Đúng, mắt vẫn nhìn', 's1-sn-organs-tt6': 'Lắc nhẹ rồi nghe', 's1-sn-safe-tt5': 'Sai, mắt bị chói', 's1-sn-safe-tt6': 'Nhờ người lớn xem', 's1-sk-sun-tt6': 'Xem bóng của con', 's1-sk-night-tt5': 'Đúng, Mặt Trời lặn rồi', 's1-sk-night-tt6': 'Ngắm trời nhiều ngày' };
  Object.entries(D1).forEach(([k, v]) => assert.equal(right(k), v));
  const dài = (o) => +/data-part="shadow"[^>]* rx="([\d.]+)"/.exec(o.svg)[1], O = byId['s1-sk-sun-tt5'].options; assert.ok(dài(O.find((o) => o.correct)) * 3 < dài(O.find((o) => !o.correct))); assert.match(right('s1-sk-sun-tt5'), /^Sai/);
  assert.equal(tags('s1-sk-night-tt5', 'data-part="sun"').length, 0, 'ban đêm không vẽ Mặt Trời');
});

/* ---------- lớp 2: hai tên trùng với phần trên nên để trong khối riêng ---------- */
{
  const SETS = plain([...KL.toan2UocLuong1Drills, ...KL.tnxh2UocLuong1Drills]);
  const QS = SETS.flatMap((s) => s.questions);
  const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
  const right = (q) => q.options.find((o) => o.correct);
  const words = (s) => s.trim().split(/\s+/).length;
  const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
  const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

  test('lớp 2, khung: 3 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
    const skills = plain(KL.today.SKILLS).filter((s) => /^(toan2|tnxh2)$/.test(s.course) && !/^(m2-(tm|nk|ck|le|ls|pg|ch|at|mo|nl|sp|pt|tp|et|lr)|s2-(fl|bm|br|fw|ts|ur|sh|hs|ev|hc|tr))-/.test(s.id));
    assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 12);
    assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
    SETS.forEach((s) => s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    }));
  });

  test('câu chữ cho bé lớp 2: ngắn, 3 đáp án, đủ hai thứ tiếng, chữ trong hình to', () => {
    QS.forEach((q) => {
      assert.equal(q.options.length, 3, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      assert.ok(words(q.prompt.vi) <= 22, q.id + ' ' + words(q.prompt.vi)); assert.ok(words(q.explain.vi) <= 25, q.id);
      q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 25, q.id); });
      ['vi', 'en'].forEach((g) => { assert.equal(new Set(q.options.map((o) => o.text[g])).size, 3, q.id); [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); }); });
      if (q.figure) { assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 22), q.id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
    });
    const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 5 && n <= 10, at.join()));
  });

  const nums = (c) => (String(c.vi || c).match(/\d+/g) || []).map(Number);
  const D = (id) => byId[id].data;
  const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
  const bar = (id) => D(id).cot.map((c) => c.so);
  const hinh = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
  const kin = (id) => D(id).dong.join('').match(/#/g).length;
  const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  const kq = (id, v) => ['vi', 'en'].forEach((g) => assert.ok(nums(right(byId[id]).text[g]).includes(v), id + ' ' + g + ' ≠ ' + v));

  const deNums = (id) => nums(byId[id].prompt), says = (id) => right(byId[id]).text.vi;
  const wrongVals = (id) => byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi);

  test('Toán 2: tính lại đáp án từ số liệu của hình và của đề', () => {
    const M = (k) => 'm2-' + k;
    assert.equal(kin(M('a20-add-tt7')), deNums(M('a20-add-tt7'))[0]); assert.ok(8 + 6 > 10); kq(M('a20-add-tt7'), 10 - kin(M('a20-add-tt7')));
    assert.equal(kin(M('a20-add-tt8')), 8); const [bảy, a, b] = nums(right(byId[M('a20-add-tt8')]).text); assert.deepEqual([bảy, a + b, 8 + a], [7, 7, 10]);
    byId[M('a20-add-tt8')].options.forEach((o) => { const [x, y, z] = nums(o.text); assert.equal(y + z, x); assert.equal(8 + y === 10, !!o.correct); });
    assert.equal(kin(M('a20-sub-tt7')), 15); assert.ok(15 - 7 < 10); say(M('a20-sub-tt7'), /^Đúng/);
    assert.equal(kin(M('a20-sub-tt8')), 13); byId[M('a20-sub-tt8')].options.forEach((o) => assert.equal(13 - nums(o.text)[0] === 10, !!o.correct));
    const [minh, kém, chi] = deNums(M('ml-find-tt7')); assert.equal(minh - kém, chi); assert.ok(minh + kém > minh); say(M('ml-find-tt7'), /^Sai, Chi/); assert.equal(col(M('ml-find-tt7'), 1)[0], minh);
    assert.equal(col(M('ml-find-tt8'), 1)[0], 14); say(M('ml-find-tt8'), /^Lấy 14 trừ 6$/);
    const [cam, lê] = bar(M('ml-who-tt7')); kq(M('ml-who-tt7'), cam + lê); assert.notEqual(cam - lê, 26); say(M('ml-who-tt7'), /^Không/);
    const [h, m] = hinh(M('ml-who-tt8')); assert.equal(says(M('ml-who-tt8')), 'Lấy ' + h + ' trừ ' + m);
    const bi = col(M('a100-add-tt7'), 1); assert.ok(bi[0] + bi[1] > 60 && bi[0] + bi[1] < 70); say(M('a100-add-tt7'), /^Đúng, có hơn 60/);
    say(M('a100-add-tt8'), /^48 \+ 10 rồi bớt 1$/); assert.equal(48 + 10 - 1, 48 + 9);
    const [cả, đọc] = col(M('a100-sub-tt7'), 1); assert.ok(cả - đọc < 40); say(M('a100-sub-tt7'), /^Sai, còn ít hơn 40/);
    const [sốbị, trừ, hiệu] = deNums(M('a100-sub-tt8')); assert.equal(sốbị - trừ, hiệu); assert.equal(says(M('a100-sub-tt8')), hiệu + ' + ' + trừ);
    const kg = col(M('kl-mass-tt7'), 1); assert.ok(kg[0] > 2 * kg[1]); say(M('kl-mass-tt7'), /^Không, cặp nhẹ/); say(M('kl-mass-tt8'), /mỗi túi một bên/);
    assert.equal(col(M('kl-litre-tt7'), 1)[0], 20); say(M('kl-litre-tt7'), /^Có, cốc chưa tới 1 l/);
    const [to, nhỏ] = bar(M('kl-litre-tt8')); assert.equal(to - nhỏ, deNums(M('kl-litre-tt8'))[0]); say(M('kl-litre-tt8'), /^Rót đầy can nhỏ$/);
  });

  test('Tự nhiên và Xã hội 2: đáp án khớp bảng, nhiệt kế và điều đã dạy; Đúng và Sai cân nhau', () => {
    assert.match(D('s2-hb-home-tt7').hang[1][1].vi, /Vây, mang/); say('s2-hb-home-tt7', /^Có, vây/); say('s2-hb-home-tt8', /Vây, chân hay cánh/);
    say('s2-hb-keep-tt7', /^Có/); say('s2-hb-keep-tt8', /^Đứng xa/);
    const [bắc, nam] = D('s2-se-know-tt7').cot.map((x) => x.do); assert.ok(bắc < 20 && nam >= 28); say('s2-se-know-tt7', /^Sai, miền Nam/); say('s2-se-know-tt8', /Mưa/);
    assert.ok(D('s2-se-wear-tt7').cot[0].do < 20); say('s2-se-wear-tt7', /^Không, trời vẫn rét/); say('s2-se-wear-tt8', /dự báo/);
    const v = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi); assert.equal(v.filter((x) => /^(Đúng|Có)/.test(x)).length, 6); assert.equal(v.filter((x) => /^(Sai|Không)/.test(x)).length, 6);
    QS.forEach((q) => assert.equal(new Set(wrongVals(q.id)).size, 2, q.id));
  });

  test('lớp 2: hình vẽ đúng số liệu', () => {
    const F = QS.filter((q) => q.figure); assert.equal(F.length, 17);
    F.filter((q) => q.data.loai === 'cot').forEach((q) => { const b = parts(q, 'data-part="bar"'), h = q.data; assert.equal(b.length, h.cot.length, q.id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, q.id)); });
  });
}
