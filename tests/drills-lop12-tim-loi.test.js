/* Bộ luyện lớp 1 và lớp 2 tìm chỗ nhầm, đổi một điều (drills/toan1-, tnxh1-, toan2-, tnxh2-tim-loi-1.js): mỗi lớp 12 kĩ năng × 2 câu, lớp 1 có 2 đáp án có hình, lớp 2 có 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI vật trong hình rồi tìm dòng nhầm đầu tiên bằng cách tính độc lập, tính lại kết quả sau khi đổi. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-tim-loi-1.js', 'drills/tnxh1-tim-loi-1.js', 'drills/toan2-tim-loi-1.js', 'drills/tnxh2-tim-loi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1TimLoi1Drills, ...KL.tnxh1TimLoi1Drills]);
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
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const side = (id, k) => svg(id).split('data-side="' + k + '"').slice(1).map((x) => x.split(/data-side=/)[0]).join('');

test('kiểu câu: -tt7 tìm chỗ nhầm (3–4 câu “đúng hết”), -tt8 đổi một điều', () => {
  QS.forEach((q) => assert.equal(q.kind, /-tt7$/.test(q.id) ? 'find-error' : 'what-if', q.id));
  const ok = QS.filter((q) => /-tt7$/.test(q.id) && right(q.id) === 'Đúng hết rồi').map((q) => q.id);
  assert.deepEqual(ok, ['m1-cm-apply-tt7', 'm1-pw-apply-tt7', 's1-sn-safe-tt7', 's1-sk-night-tt7']);
});

test('Toán 1: đếm lại vật trong hình rồi tìm chỗ nhầm và kết quả sau khi đổi', () => {
  const t = (k) => 'm1-' + k, n = (id, c) => things(t(id), c), s = (id, k, c) => count(side(t(id), k), c), num = (id) => labels(t(id)).map(Number), offs = (x) => x.split('data-part="off"').length - 1, val = (id) => +/\d+/.exec(right(t(id)))[0];
  const dòng = (id, sai) => { assert.equal(sai.filter(Boolean).length, 1, id + ': đúng một dòng nhầm'); assert.match(right(t(id)), sai[0] ? /trên$/ : /dưới$/, id); };
  const [cam, dâu] = [s('n10-count-tt7', 'a', 'orange'), s('n10-count-tt7', 'b', 'berry')], thẻ = num('n10-count-tt7'); assert.deepEqual([cam === thẻ[0], dâu === thẻ[1]], [true, false]); assert.equal(right(t('n10-count-tt7')), 'Đĩa dâu');
  numeric(t('n10-count-tt8'), n('n10-count-tt8', 'cake') - 4, [num('n10-count-tt8')[0]]);
  const hàng = [s('n10-apply-tt7', 'top', 'marble') - offs(side(t('n10-apply-tt7'), 'top')), s('n10-apply-tt7', 'low', 'marble')]; assert.deepEqual(hàng, [7, 6]); dòng('n10-apply-tt7', num('n10-apply-tt7').map((x, i) => x !== hàng[i]));
  numeric(t('n10-apply-tt8'), n('n10-apply-tt8', 'cake') - 1, [n('n10-apply-tt8', 'cake') + 1]);
  const L = labels(t('cm-pair-tt7')); assert.deepEqual([L[1], L[4]], ['&gt;', '&gt;']); assert.equal(s('cm-pair-tt7', 'top', 'pip') + s('cm-pair-tt7', 'low', 'pip'), +L[0] + +L[2] + +L[3] + +L[5]); dòng('cm-pair-tt7', [+L[0] <= +L[2], +L[3] <= +L[5]]);
  assert.equal(n('cm-pair-tt8', 'cup'), n('cm-pair-tt8', 'lid')); assert.equal(right(t('cm-pair-tt8')), 'Cốc nhiều hơn');
  const ô = [['a', 'berry'], ['b', 'berry'], ['c', 'big'], ['d', 'small']].map(([k, c]) => ({ n: s('cm-apply-tt7', k, c), tick: /data-part="tick"/.test(side(t('cm-apply-tt7'), k)) })); assert.deepEqual(ô.map((x) => x.n), [6, 4, 3, 5]); [[0, 1], [2, 3]].forEach(([x, y]) => { assert.equal(ô[x].tick, ô[x].n > ô[y].n); assert.equal(ô[y].tick, ô[y].n > ô[x].n); });
  assert.ok(s('cm-apply-tt8', 'a', 'egg') - 1 > s('cm-apply-tt8', 'b', 'egg') - 1); assert.equal(right(t('cm-apply-tt8')), 'Rổ trái vẫn hơn');
  dòng('pw-split-tt7', ['top', 'low'].map((k, i) => s('pw-split-tt7', k, 'red') + s('pw-split-tt7', k, 'blue') !== num('pw-split-tt7')[i]));
  const [l, r] = ['l', 'r'].map((k) => s('pw-split-tt8', k, 'bean')); assert.equal(l + r, 8); assert.equal(right(t('pw-split-tt8')), (l - 1) + ' và ' + (r + 1));
  const ôKhay = tags(t('pw-apply-tt7'), 'data-part="cell"').length, có = n('pw-apply-tt7', 'egg') - 1; assert.deepEqual([ôKhay, ...num('pw-apply-tt7')], [10, có, ôKhay - có]);
  const trống = tags(t('pw-apply-tt8'), 'data-part="cell"').length - (n('pw-apply-tt8', 'egg') - 1); assert.equal(trống, 4); numeric(t('pw-apply-tt8'), trống - 1, [trống + 1]);
  const tính = labels(t('as-ops-tt7')).map((x) => { const m = /(\d+) ([+−]) (\d+) = (\d+)/.exec(x); return (m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3]) === +m[4]; }); assert.deepEqual(tính, [true, false]); assert.equal(right(t('as-ops-tt7')), 'Phép trừ');
  assert.equal(offs(svg(t('as-ops-tt8'))), 2); numeric(t('as-ops-tt8'), n('as-ops-tt8', 'orange') - 3, [n('as-ops-tt8', 'orange') - 1]);
  const thêm = [...svg(t('as-apply-tt7')).matchAll(/>\+ (\d)</g)].map((m) => +m[1]), tổng = ['top', 'low'].map((k) => s('as-apply-tt7', k, 'sweet')); assert.deepEqual(tổng, [4 + 6, 5 + 9]); dòng('as-apply-tt7', [6 - 4 !== thêm[0], 9 - 5 !== thêm[1]]);
  assert.equal(n('as-apply-tt8', 'orange'), 5); assert.equal(5 + val('as-apply-tt8'), 9);
});

test('Tự nhiên và Xã hội 1: bóng ngược phía Mặt Trời trừ tranh vẽ nhầm; đáp án khớp điều đã dạy', () => {
  const bóng = (s) => /data-dir="(\w+)"/.exec(s)[1];
  assert.equal(bóng(side('s1-sk-sun-tt7', 'one')), 'left'); assert.equal(bóng(side('s1-sk-sun-tt7', 'two')), 'left');
  assert.match(byId['s1-sk-sun-tt7'].figure.alt.vi, /Tranh 1: Mặt Trời bên phải.*Tranh 2: Mặt Trời bên trái/);
  assert.equal(bóng(svg('s1-sk-sun-tt8')), 'left');
  Object.entries({ 's1-sn-organs-tt7': 'Chỗ con mắt', 's1-sn-organs-tt8': 'Vẫn thấy chua', 's1-sn-safe-tt8': 'Bật đèn rồi đọc', 's1-sk-sun-tt7': 'Tranh 2', 's1-sk-sun-tt8': 'Về phía đông', 's1-sk-night-tt8': 'Vẫn còn, khó thấy hơn' }).forEach(([k, v]) => assert.equal(right(k), v));
  assert.equal(tags('s1-sk-night-tt7', 'data-part="moon"').length >= 1, true);
});

/* ---------- lớp 2: hai tên trùng với phần trên nên để trong khối riêng ---------- */
{
  const SETS = plain([...KL.toan2TimLoi1Drills, ...KL.tnxh2TimLoi1Drills]);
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
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
  const D = (id) => byId[id].data, M = (k) => 'm2-' + k;
  const ô = (id) => D(id).hang.map((r) => r.map((c) => c.vi)), bước = (id) => D(id).o.map((x) => x.vi);
  const say = (id) => right(byId[id]).text.vi;
  const đúng = (s) => { const m = /([\d+−]+)=(\d+)/.exec(s); let v = 0; m[1].replace(/([+−]?)(\d+)/g, (_, d, n) => { v += (d === '−' ? -1 : 1) * n; }); return v === +m[2]; };
  const ngoài = (xs) => (xs.findIndex((x) => !x) < 0 ? 'Đúng hết, không nhầm' : null);
  const nhầm = (id, tên, xs) => assert.equal(say(id), ngoài(xs) || 'Nhầm ở ' + tên + ' ' + (xs.findIndex((x) => !x) + 1), id + ' ' + xs.join());

  test('lớp 2, kiểu câu: -tt9 tìm chỗ nhầm (3 câu không nhầm), -tt10 đổi một điều', () => {
    QS.forEach((q) => assert.equal(q.kind, /-tt9$/.test(q.id) ? 'find-error' : 'what-if', q.id));
    assert.deepEqual(QS.filter((q) => /-tt9$/.test(q.id) && /^Đúng/.test(right(q).text.vi)).map((q) => q.id), ['m2-a20-sub-tt9', 'm2-kl-litre-tt9', 's2-hb-keep-tt9']);
  });

  test('Toán 2: tìm bước nhầm đầu tiên bằng cách tính lại', () => {
    const cộng = bước(M('a20-add-tt9')), tách = nums(cộng[0].slice(3)); assert.equal(tách[0], 5);
    nhầm(M('a20-add-tt9'), 'bước', [đúng('2+3=5') && tách[1] + tách[2] === 5, 8 + tách[1] === 10, nums(cộng[2].slice(3))[1] === tách[2] && 8 + 5 === nums(cộng[2].slice(3))[2]]);
    const trừ = bước(M('a20-sub-tt9')), h = nums(trừ[0].slice(3)); nhầm(M('a20-sub-tt9'), 'bước', [h[1] + h[2] === 6 && h[0] === 6, 14 - h[1] === 10 && đúng(trừ[1].slice(trừ[1].indexOf(':'))), 10 - h[2] === 14 - 6 && đúng(trừ[2])]);
    nhầm(M('ml-find-tt9'), 'bước', [/Lan hơn Minh 6/.test(bước(M('ml-find-tt9'))[0]), nums(bước(M('ml-find-tt9'))[1].slice(2)).pop() === 11 + 6, nums(bước(M('ml-find-tt9'))[2]).pop() === 11 + 6]);
    const ai = ô(M('ml-who-tt9')); nhầm(M('ml-who-tt9'), 'dòng', [ai[0][1] === 'An', ai[1][1] === 'Hà', nums(ai[2][1])[0] === 8 - 6]);
    const c = ô(M('a100-add-tt9')); nhầm(M('a100-add-tt9'), 'dòng', [đúng(c[0][1]), đúng(c[1][1]), +c[2][1] === 36 + 27]);
    const t = ô(M('a100-sub-tt9')); nhầm(M('a100-sub-tt9'), 'dòng', [đúng(t[0][1]), đúng(t[1][1]), +t[2][1] === 62 - 28]);
    assert.equal(say(M('kl-mass-tt9')), 'Nhầm ở dòng 2'); assert.deepEqual(ô(M('kl-mass-tt9'))[1], ['Quả trứng', '2 kg']);
    const [a, b] = D(M('kl-litre-tt9')).cot.map((x) => x.so); assert.equal(say(M('kl-litre-tt9')), 'Đúng, xô có ' + (a + b) + ' lít');
  });

  test('Toán 2: tính kết quả trước và sau khi đổi', () => {
    const kin = (id) => D(id).dong.join('').match(/#/g).length, hết = (id, v) => ['vi', 'en'].forEach((g) => assert.equal(nums(right(byId[id]).text[g]).pop(), v, id + ' ' + g));
    assert.equal(kin(M('a20-add-tt10')) + 4, 13); hết(M('a20-add-tt10'), kin(M('a20-add-tt10')) + 5);
    assert.equal(kin(M('a20-sub-tt10')) - 7, 8); hết(M('a20-sub-tt10'), kin(M('a20-sub-tt10')) - 9);
    const [đỏ, xanh] = D(M('ml-find-tt10')).cot.map((x) => x.so); hết(M('ml-find-tt10'), (xanh + 3) - (đỏ + 3));
    const [hai, ba] = D(M('ml-who-tt10')).hang.map((r) => r.soHinh * D(M('ml-who-tt10')).moiHinh); assert.equal(hai, ba); hết(M('ml-who-tt10'), hai + 5 - ba);
    assert.equal(48 + 25, 73); assert.ok(8 + 1 < 10); hết(M('a100-add-tt10'), 48 + 21); assert.match(say(M('a100-add-tt10')), /^Không nhớ/);
    assert.equal(54 - 19, 35); hết(M('a100-sub-tt10'), 55 - 20);
    const [trái, phải] = D(M('kl-mass-tt10')).hang.map((r) => r.soHinh); assert.equal(trái, phải); assert.ok(phải + 1 > trái - 1); assert.equal(say(M('kl-mass-tt10')), 'Đĩa phải hạ xuống');
    hết(M('kl-litre-tt10'), 4);
  });

  test('Tự nhiên và Xã hội 2: chỗ nhầm và đáp án khớp điều đã dạy', () => {
    const NOI = { 'Ếch': 'Cạn và nước', 'Sen': 'Dưới nước', 'Tôm': 'Dưới nước' }, MUA = { 'Miền Nam': 'Hai mùa', 'Miền Bắc': 'Bốn mùa', 'Mùa hạ': 'Trời nóng' }, AO = { 'Trời mưa': 'Áo mưa', 'Gió lạnh': 'Áo khoác', 'Nắng nóng': 'Áo mỏng' };
    [['s2-hb-home-tt9', NOI], ['s2-se-know-tt9', MUA], ['s2-se-wear-tt9', AO]].forEach(([id, bảng]) => { const xs = ô(id).map(([k, v]) => { assert.ok(bảng[k], k); return bảng[k] === v; }); assert.equal(xs.filter((x) => !x).length, 1, id); nhầm(id, 'dòng', xs); });
    Object.entries({ 's2-hb-home-tt10': 'Cá chép', 's2-hb-keep-tt10': 'Bướm ít dần đi', 's2-se-know-tt10': 'Tụt xuống thấp', 's2-se-wear-tt10': 'Áo mưa' }).forEach(([k, v]) => assert.equal(say(k), v));
    assert.ok(D('s2-se-know-tt10').cot[0].do >= 30);
  });

  test('lớp 2: gợi ý của câu tìm chỗ nhầm không chỉ ra bước nhầm; số hình đúng', () => {
    QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => { const k = right(q).text.vi.replace(/^Nhầm ở /, ''); q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!o.feedback.vi.toLowerCase().includes(k), q.id + ': ' + o.feedback.vi)); });
    const F = QS.filter((q) => q.figure); assert.equal(F.length, 18);
    F.filter((q) => q.data.loai === 'cot').forEach((q) => { const b = parts(q, 'data-part="bar"'), h = q.data; assert.equal(b.length, h.cot.length, q.id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, q.id)); });
  });
}
