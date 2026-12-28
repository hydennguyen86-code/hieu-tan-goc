/* Bộ luyện lớp 1 trong đời thực phần 2 (drills/toan1-ung-dung-2.js, drills/tnxh1-ung-dung-2.js) và lớp 2 ghép hai bài (drills/toan2-, tnxh2-ket-hop-1.js): mỗi lớp 12 kĩ năng × 2 câu, lớp 1 có 2 đáp án có hình, lớp 2 có 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI vật trong hình rồi tính đáp án và phương án sai. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js', 'drills/toan1-ung-dung-2.js', 'drills/tnxh1-ung-dung-2.js', 'drills/toan2-ket-hop-1.js', 'drills/tnxh2-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1UngDung2Drills, ...KL.tnxh1UngDung2Drills]);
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
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
  const t = (k) => 'm1-' + k, n = (id, c) => things(t(id), c), s = (id, k, c) => count(side(t(id), k), c);
  assert.equal(tags(t('n10-count-tt3'), 'data-part="cell"').length, 10); numeric(t('n10-count-tt3'), 10 - n('n10-count-tt3', 'egg'), [n('n10-count-tt3', 'egg')]);
  assert.equal(s('n10-count-tt4', 'before', 'apple'), s('n10-count-tt4', 'after', 'apple')); numeric(t('n10-count-tt4'), s('n10-count-tt4', 'after', 'apple'), [8]);
  numeric(t('n10-apply-tt3'), n('n10-apply-tt3', 'lit'), [n('n10-apply-tt3', 'lit') + n('n10-apply-tt3', 'out')]);
  const nói = labels(t('n10-apply-tt4')).map(Number); numeric(t('n10-apply-tt4'), [5, 6, 7, 8, 9].find((x) => !nói.includes(x)), [Math.max(...nói) + 1]);
  assert.ok(n('cm-pair-tt3', 'chair') > n('cm-pair-tt3', 'kid')); assert.match(right(t('cm-pair-tt3')), /^Đủ/);
  assert.ok(n('cm-pair-tt4', 'ball') > n('cm-pair-tt4', 'bear')); assert.equal(right(t('cm-pair-tt4')), 'Bóng');
  assert.equal(s('cm-apply-tt3', 'left', 'apple') - 1, s('cm-apply-tt3', 'right', 'apple') + 1); assert.equal(right(t('cm-apply-tt3')), 'Bằng nhau');
  const nhóm = ['g1', 'g2', 'g3'].map((k) => s('cm-apply-tt4', k, 'frog')); numeric(t('cm-apply-tt4'), nhóm.indexOf(Math.min(...nhóm)) + 1, [nhóm.indexOf(Math.max(...nhóm)) + 1]);
  ['r1', 'r2'].forEach((k) => assert.equal(s('pw-split-tt3', k, 'red') + s('pw-split-tt3', k, 'blue'), 7)); assert.equal(s('pw-split-tt3', 'r3', 'blue'), 0); numeric(t('pw-split-tt3'), 7 - s('pw-split-tt3', 'r3', 'red'), [2]);
  assert.deepEqual(labels(t('pw-split-tt4')), ['6', '0', '?']); numeric(t('pw-split-tt4'), 6 - 0, [0]);
  const kẹo = n('pw-apply-tt3', 'sweet'); numeric(t('pw-apply-tt3'), 9 - kẹo, [kẹo]);
  assert.equal(s('pw-apply-tt4', 'a', 'egg') + s('pw-apply-tt4', 'b', 'egg'), tags(t('pw-apply-tt4'), 'data-part="cell"').length); assert.equal(right(t('pw-apply-tt4')), 'Vừa đầy khay');
  const nhảy = tags(t('as-ops-tt3'), 'data-part="hop"').length; assert.equal(nhảy, 3); numeric(t('as-ops-tt3'), 4 + nhảy, [4 + nhảy - 1]);
  numeric(t('as-ops-tt4'), s('as-ops-tt4', 'a', 'frog') + s('as-ops-tt4', 'b', 'frog'), [7]);
  numeric(t('as-apply-tt3'), s('as-apply-tt3', 'before', 'balloon') - s('as-apply-tt3', 'now', 'balloon'), [s('as-apply-tt3', 'now', 'balloon')]);
  assert.equal(right(t('as-apply-tt4')), n('as-apply-tt4', 'bowl') + ' − ' + n('as-apply-tt4', 'spoon'));
});

test('Tự nhiên và Xã hội 1: hình khớp lời, đáp án khớp điều đã dạy', () => {
  const D1 = { 's1-sn-organs-tt3': 'Da', 's1-sn-organs-tt4': 'Tai', 's1-sn-safe-tt3': 'Hỏi người lớn', 's1-sn-safe-tt4': 'Chỗ đủ sáng', 's1-sk-sun-tt4': 'Phía đông', 's1-sk-night-tt3': 'Đêm quang mây', 's1-sk-night-tt4': 'Mặt Trăng' };
  Object.entries(D1).forEach(([k, v]) => assert.equal(right(k), v));
  const bóng = tags('s1-sk-sun-tt3', 'data-part="shadow"').map((x) => +x.rx); assert.equal(bóng.length, 2); assert.equal(right('s1-sk-sun-tt3'), 'Tranh ' + (bóng.indexOf(Math.min(...bóng)) + 1));
  assert.equal(tags('s1-sk-night-tt4', 'data-part="sun"').length, 0, 'không vẽ Mặt Trời cạnh trăng ban ngày');
});

/* ---------- lớp 2: hai tên trùng với phần trên nên để trong khối riêng ---------- */
{
  const SETS = plain([...KL.toan2KetHop1Drills, ...KL.tnxh2KetHop1Drills]);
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
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    }));
  });

  test('câu chữ cho bé lớp 2: ngắn, 3 đáp án, đủ hai thứ tiếng, chữ trong hình to', () => {
    QS.forEach((q) => {
      assert.equal(q.options.length, 3, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      assert.ok(words(q.prompt.vi) <= 22, q.id + ' ' + words(q.prompt.vi)); assert.ok(words(q.explain.vi) <= 25, q.id);
      q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id); assert.ok(words(o.feedback.vi) <= 25, q.id); });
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
  /** Chỉ một dòng của bảng đạt điều kiện. */
  const mot = (id, c, f, i) => assert.deepEqual(col(id, c).map(f), col(id, c).map((_, k) => k === i), id);

  test('Toán 2: tính lại đáp án từ số liệu của hình và của đề', () => {
    const M = (k) => 'm2-' + k;
    kq(M('a20-add-tt5'), kin(M('a20-add-tt5')) + 6); kq(M('a20-sub-tt5'), 10 + kin(M('a20-sub-tt5')) - 8);
    const o1 = D(M('a20-add-tt6')).o.map(nums); assert.notEqual(o1[0][1] + o1[0][2], o1[0][0]); assert.equal(o1[1][0] + o1[1][1], o1[1][2]); assert.equal(o1[2][0] + o1[2][1], o1[2][2]); say(M('a20-add-tt6'), /^Bước 1$/);
    const [bể, xô] = nums(byId[M('a20-sub-tt6')].prompt); assert.ok(bể - xô < xô); kq(M('a20-sub-tt6'), xô - (bể - xô)); say(M('a20-sub-tt6'), /^Đúng/);
    kq(M('ml-find-tt5'), bar(M('ml-find-tt5'))[0] - 7);
    const [gạo, hơn] = nums(byId[M('ml-find-tt6')].prompt); kq(M('ml-find-tt6'), gạo + gạo - hơn);
    const [cá, gà] = hinh(M('ml-who-tt5')); kq(M('ml-who-tt5'), cá - gà);
    const [lan, nam] = col(M('ml-who-tt6'), 1); assert.ok(nam + 3 < lan - 3); kq(M('ml-who-tt6'), lan - 3 - nam - 3); say(M('ml-who-tt6'), /^Đúng/);
    const bao = hinh(M('a100-add-tt5')); kq(M('a100-add-tt5'), bao[0] + bao[1] + 18);
    const o2 = D(M('a100-add-tt6')).o.map(nums); assert.deepEqual([o2[0][0] + o2[0][1], o2[2][0] + o2[2][1]], [o2[0][2], o2[2][2]]); assert.notEqual(27 + 16, 33); say(M('a100-add-tt6'), /^Bước 2$/);
    const [hạ, đông] = D(M('a100-sub-tt5')).cot.map((x) => x.do); kq(M('a100-sub-tt5'), hạ - đông); assert.notEqual(hạ - đông, đông);
    kq(M('a100-sub-tt6'), 51 - 24); assert.ok(51 - 24 < 30); say(M('a100-sub-tt6'), /^Sai/);
    kq(M('kl-mass-tt5'), bar(M('kl-mass-tt5')).reduce((x, y) => x + y));
    assert.equal(col(M('kl-mass-tt6'), 1).reduce((x, y) => x + y), 9); say(M('kl-mass-tt6'), /thăng bằng/);
    kq(M('kl-litre-tt5'), hinh(M('kl-litre-tt5')).reduce((x, y) => x + y));
    kq(M('kl-litre-tt6'), col(M('kl-litre-tt6'), 1).reduce((x, y) => x + y) + 9 - 25); say(M('kl-litre-tt6'), /^Tràn/);
  });

  test('Tự nhiên và Xã hội 2: đáp án khớp bảng, nhiệt kế và điều đã dạy', () => {
    const c = hinh('s2-hb-home-tt5'); kq('s2-hb-home-tt5', c[0] + c[1]);
    const [rô, sen, bàng] = col('s2-hb-home-tt6', 1); assert.ok(rô + sen > bàng); kq('s2-hb-home-tt6', rô + sen); say('s2-hb-home-tt6', /^Sai/);
    const r = col('s2-hb-keep-tt5', 1); kq('s2-hb-keep-tt5', r[0] - r[1]); say('s2-hb-keep-tt5', /^Sạch/); say('s2-hb-keep-tt6', /người lớn/);
    say('s2-se-know-tt5', /^Mùa hạ$/); const m = col('s2-se-know-tt6', 1); assert.ok(m[0] < m[1]); kq('s2-se-know-tt6', m[0]); say('s2-se-know-tt6', /^Sai/);
    const [A, B] = D('s2-se-wear-tt5').cot.map((x) => x.do); assert.ok(A < B); kq('s2-se-wear-tt5', B - A); say('s2-se-wear-tt5', /^Ngày A/);
    assert.deepEqual(D('s2-se-wear-tt6').hang.map((h) => /Mũ|Nước/.test(h[1].vi) && nums(h[2])[0] <= 2), [true, false, false]); say('s2-se-wear-tt6', /A$/);
    const x = QS.map((q) => right(q).text.vi); assert.ok(x.filter((s) => /^Đúng/.test(s)).length >= 2 && x.filter((s) => /^Sai/.test(s)).length >= 2, 'có cả đúng lẫn sai');
  });

  test('lớp 2: hình vẽ đúng số liệu', () => {
    const F = QS.filter((q) => q.figure); assert.equal(F.length, 19);
    F.filter((q) => q.data.loai === 'cot').forEach((q) => { const b = parts(q, 'data-part="bar"'), h = q.data; assert.equal(b.length, h.cot.length, q.id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, q.id)); });
  });
}
