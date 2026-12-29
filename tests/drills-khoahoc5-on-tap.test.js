/* Ôn tập kĩ năng Khoa học 5 (drills/khoahoc5-on-tap.js). Tự nạp tệp của mình, không dựa vào việc nối sẵn ở js/drills.js hay js/skill-map.js.
 * Kiểm khung và phủ kĩ năng, TÍNH LẠI đáp án và phương án sai dạng số, đọc lại bảng và đo hình từ SVG rồi suy ra đáp án,
 * đối chiếu điều dùng trong câu với bài gốc, kiểm lời dặn an toàn, cân bằng vị trí và độ dài đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/khoahoc5-on-tap.js', ...pathScripts()].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc5OnTapDrills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const svg = (id) => byId[id].figure.svg;
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.11), (msg || '') + ' ' + a + ' ≠ ' + b);
const val = (s) => +/\d+(?:,\d+)?/.exec(s)[0].replace(',', '.');
const lessonText = (id) => fs.readFileSync(path.join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, re) => (svg(id).match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const one = (id, part) => { const l = tags(id, 'data-part="' + part + '"'); assert.equal(l.length, 1, id + ' ' + part); return l[0]; };
const pts = (s) => s.split(' ').map((p) => p.split(',').map(Number));
/** Các ô của bảng: chữ hiện ở chế độ tiếng Việt, theo thứ tự vẽ, bỏ hàng tiêu đề. */
const cells = (id, cols) => {
  const all = [...svg(id).matchAll(/<text(?: class="(\w+)[^"]*")?[^>]*>([^<]*)<\/text>/g)].filter((m) => m[1] !== 'en').map((m) => m[2]);
  assert.equal(all.length % cols, 0, id);
  return Array.from({ length: all.length / cols - 1 }, (_, r) => all.slice(cols * (r + 1), cols * (r + 2)));
};
const only = (list, msg) => { assert.equal(list.length, 1, msg); return list[0]; };

test('khung: mỗi bộ 8–15 câu, phủ mọi kĩ năng s5-*, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.skillMap.khoahoc5).filter((s) => /^s5-/.test(s.id) && !/^s5-(ec|ba|ns|ce|ay|np|en|fu|lc)-/.test(s.id));   // Mạch điện: bài mới, chưa có câu luyện
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc5-[a-z0-9-]+$/);
    assert.match(s.title.vi, /^Khoa học 5 · /); assert.match(s.title.en, /^Science 5 · /);
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(s.questions.map((q) => q.level), s.levels.flatMap((l) => [l.key, l.key]));
    s.levels.forEach((l) => {
      assert.equal(l.count, 2);
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
      qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review]); });
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, dấu thập phân đúng, giọng văn đúng quy ước', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi) && !/\d,\d/.test(b.en), q.id + ' dấu thập phân: ' + b.vi);
      assert.ok(!/Con đã|câu trên|như trên/i.test(b.vi), q.id);
      const nums = (s) => (s.replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).sort();
      assert.deepEqual(nums(b.vi).filter((n) => +n > 9), nums(b.en).filter((n) => +n > 9), q.id + ' số vi/en');
    });
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$|\?”.*\?$/, q.id);
    assert.ok(q.prompt.vi.split(/\s+/).length <= 45, q.id + ' đề dài ' + q.prompt.vi.split(/\s+/).length);
  });
  ['find-error', 'what-if', 'compute'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 2, k));
});

test('phản hồi của phương án sai không đọc ra đáp số', () => {
  QS.forEach((q) => {
    const ok = q.options.find((o) => o.correct);
    ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => {
      const re = new RegExp('(^|[^\\d,.A-Za-zÀ-ỹ])' + ok.text[l].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\d,A-Za-zÀ-ỹ])', 'i');
      assert.ok(!re.test(o.feedback[l]), q.id + ' (' + l + '): ' + o.feedback[l]);
    }));
  });
});

test('đáp án đúng rải đều bốn vị trí; dài nhất / ngắn nhất duy nhất ≤ 1/3 số câu ở cả vi và en', () => {
  const pos = [0, 0, 0, 0];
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

test('câu có đáp số: tính lại đáp án và từng phương án sai', () => {
  const numeric = (id, answer, errors) => {
    near(val(right(id)), answer, id, 1e-9);
    const got = byId[id].options.filter((o) => !o.correct).map((o) => val(o.text.vi)).sort((a, b) => a - b);
    errors.slice().sort((a, b) => a - b).forEach((e, i) => near(got[i], e, id + ' wrong', 1e-9));
    assert.equal(new Set([answer, ...errors]).size, 4, id);
  };
  const soil = 200, water = 80;
  numeric('s5-sl-comp-de2', water, [soil, soil - water, soil + water]);
  // cột đọc từ hình: 3,2 đơn vị vẽ cho 1 kg
  const [bare, grass, forest] = tags('s5-sl-apply-de1', 'data-bar=').map((b) => { near(b.height / 3.2, +b['data-bar'], 'cột', 0.02); return +b['data-bar']; });
  numeric('s5-sl-apply-de1', bare / grass, [bare - grass, bare / forest, bare + grass]);
  numeric('s5-mx-kind-de2', 200 + 15, [200, 200 - 15, 15]);
  numeric('s5-mx-apply-de1', 1.5 * 1000 / 30, [30 * 1.5, 30 / 1.5, 1.5 * 100 / 30]);
  assert.deepEqual(QS.filter((q) => q.kind === 'compute').map((q) => q.id).sort(), ['s5-mx-apply-de1', 's5-mx-kind-de2', 's5-sl-apply-de1', 's5-sl-comp-de2']);
});

test('điều dùng trong câu có trong bài gốc', () => {
  const has = (lesson, s) => assert.ok(lessonText(lesson).includes(s), lesson + ': ' + s);
  has('s5-soil', 'Hạt sét mịn lắng chậm nhất'); has('s5-soil', 'Rễ bám chặt vào đất giúp cây đứng vững trước gió'); has('s5-soil', 'Cây ở chậu đất mùn tốt hơn ở chậu chỉ có cát');
  has('s5-mixtures', 'Nam châm không hút nhôm, đồng'); has('s5-mixtures', '**Dung dịch** là hỗn hợp trong đó một chất hoà tan đều vào chất lỏng');
  has('s5-flowers', 'bầu nhuỵ chứa noãn'); has('s5-flowers', 'Hoa đực không có bầu nhuỵ');
  has('s5-life-stages', 'Tuổi vị thành niên (10–19)'); has('s5-life-stages', '31,7 mm'); has('s5-life-stages', 'để bà nằm yên tại chỗ');
  has('s5-body-safety', '**111** (miễn phí, 24/7)'); has('s5-body-safety', 'gọi **113**');
});

test('an toàn cơ thể: lời trung tính, không đổ lỗi cho trẻ, lựa chọn giữ bí mật bị bác rõ, đúng số cần gọi', () => {
  const bs = QS.filter((q) => /^s5-bs-/.test(q.id)); assert.equal(bs.length, 4);
  bs.forEach((q) => {
    const s = JSON.stringify([q.prompt, q.options.map((o) => [o.text, o.feedback]), q.explain]);
    assert.ok(!/xâm hại|lạm dụng|đồ lót|abuse/i.test(s), q.id);
    assert.ok(!/tại con|do con|lỗi của con(?!\.)|đáng lẽ/i.test(s.replace(/không bao giờ là lỗi của con/g, '')), q.id);
    (s.match(/\b11\d\b/g) || []).forEach((n) => assert.ok(['111', '113'].includes(n), q.id));
    // mọi phương án giữ kín, giấu, chờ đợi đều phải được bác bằng lời rõ ràng và chỉ tới việc kể ra
    q.options.filter((o) => !o.correct && /giấu|giữ|dặn đừng|cất kín|chờ/i.test(o.text.vi)).forEach((o) => {
      assert.match(o.feedback.vi, /không giữ|đừng giữ|không cần giấu|không phải bí mật vui|chưa ai biết|Không cần chờ/, q.id + ': ' + o.text.vi);
      assert.match(o.feedback.vi, /[Kk]ể|bố mẹ|người lớn|nói ra/, q.id + ': ' + o.text.vi);
    });
  });
  ['s5-bs-tell-de1', 's5-bs-tell-de2'].forEach((id) => assert.match(byId[id].explain.vi, /tin cậy.*111 \(miễn phí, 24\/7\)/));
  assert.match(byId['s5-ls-care-de2'].explain.vi, /đừng kéo ông dậy; gọi người lớn và 115/);
});

test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, an toàn, nhãn và mô tả song ngữ', () => {
  const figs = QS.filter((q) => q.figure);
  assert.ok(figs.length >= QS.length / 3);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +/^<svg viewBox="0 0 400 (\d+)"/.exec(s)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 20, q.id + ' ' + m));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] > 0 && +m[1] < 400 && +m[2] > 15 && +m[2] < h, q.id));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    [...s.matchAll(/<g class="bi-svg"><text class="vi"[^>]*>([^<]*)<\/text><text class="en(?: en-swap)?"[^>]*>([^<]*)<\/text><\/g>/g)].forEach((p) => assert.ok(!VI.test(p[2]), p[2]));
    [...s.replace(/<g class="bi-svg">.*?<\/g>/g, '').matchAll(/<text[^>]*>([^<]*)</g)].forEach((m) => assert.ok(!VI.test(m[1]) && !/\d,\d/.test(m[1]), q.id + ': ' + m[1]));
  });
});

test('chữ trong ô bảng và ô sơ đồ nằm giữa ô, thẳng hàng, ở cả ba chế độ song ngữ, chỉ vi, chỉ en', () => {
  const shown = { both: (c) => !/en-swap/.test(c), vi: (c) => !/\ben\b/.test(c), en: (c) => !/\bvi\b/.test(c) };
  QS.filter((q) => q.figure).forEach((q) => {
    const texts = (svg(q.id).match(/<text[^>]*>/g) || []).map(attrs);
    tags(q.id, 'data-mid=').forEach((b) => Object.keys(shown).forEach((mode) => {
      const inside = texts.filter((t) => shown[mode](t.class || '') && +t.x > +b.x && +t.x < +b.x + +b.width && +t.y > +b.y && +t.y < +b.y + +b.height);
      assert.ok(inside.length, q.id + ' ' + mode + ': ô trống');
      // chữ cỡ 20: đường chân chữ ở dưới giữa ô 7 đơn vị
      inside.forEach((t) => { near(+t.y, +b.y + b.height / 2 + 7, q.id + ' ' + mode, 0.6); assert.equal(+t['font-size'], 20); });
      assert.equal(new Set(inside.map((t) => t.x)).size, inside.length, q.id + ' ' + mode + ': hai dòng chồng trong một ô');
    }));
  });
});

test('bảng: đọc lại từ hình rồi suy ra đáp án', () => {
  const pots = cells('s5-sl-role-de2', 4), pairs = [];
  pots.forEach((a, i) => pots.slice(i + 1).forEach((b) => { if (a[3] !== b[3] && a[1] === b[1] && a[2] === b[2]) pairs.push([a[0], b[0]]); }));
  assert.equal(right('s5-sl-role-de2'), 'Chậu ' + only(pairs).join(' và chậu '));
  assert.equal(right('s5-fl-parts-de2'), 'Hoa ' + cells('s5-fl-parts-de2', 3).filter((r) => r[2] === 'có').map((r) => r[0]).join(' và hoa '));
  const beds = cells('s5-fl-poll-de2', 3); assert.equal(beds[0][1], beds[1][1], 'số hoa cái đã có và bằng nhau'); assert.ok(+beds[0][2] > +beds[1][2]);
  assert.equal(right('s5-ls-care-de1'), 'Món số ' + only(cells('s5-ls-care-de1', 3).filter((r) => val(r[2]) < 31.7))[0]);
});

test('đo hình: lớp đất, rây, hoa, trục tuổi khớp đáp án', () => {
  const tip = (id, n) => { const t = only(tags(id, 'data-tip="' + n + '"')); return [+t.cx, +t.cy]; };
  const layer = Object.fromEntries(tags('s5-sl-comp-de1', 'data-layer=').map((l) => [l['data-layer'], [+l.y, +l.y + +l.height]]));
  assert.ok(layer.fine[1] === layer.medium[0] && layer.medium[1] === layer.coarse[0], 'mịn trên, hạt nhỏ giữa, hạt to dưới');
  const inL = (n, k) => { const y = tip('s5-sl-comp-de1', n)[1]; return y > layer[k][0] && y < layer[k][1]; };
  assert.ok(inL(2, 'fine') && inL(3, 'medium') && inL(4, 'coarse')); assert.equal(right('s5-sl-comp-de1'), 'Số 2');
  const L = one('s5-mx-sep-de1', 'wireL'), R = one('s5-mx-sep-de1', 'wireR'), hole = R.x1 - L.x2, g = {};
  tags('s5-mx-sep-de1', 'data-grain=').forEach((c) => (g[c['data-grain']] = g[c['data-grain']] || []).push(2 * c.r));
  near(hole / 7, 3, 'lỗ rây 3 mm', 0.01);
  assert.equal(right('s5-mx-sep-de1'), 'Cặp ' + only(Object.keys(g).filter((k) => (g[k][0] > hole) !== (g[k][1] > hole))));
  const part = (k) => tags('s5-fl-parts-de1', 'data-part="' + k + '"'), inE = (n, e) => { const [x, y] = tip('s5-fl-parts-de1', n); return ((x - e.cx) / e.rx) ** 2 + ((y - e.cy) / e.ry) ** 2 < 1; };
  assert.ok(part('anther').some((e) => inE(1, e))); assert.ok(inE(2, part('stigma')[0])); assert.ok(inE(3, part('ovary')[0]));
  const ov = part('ovary')[0]; part('ovule').forEach((o) => assert.ok(((o.cx - ov.cx) / ov.rx) ** 2 + ((o.cy - ov.cy) / ov.ry) ** 2 < 1, 'noãn nằm trong bầu nhuỵ')); assert.equal(right('s5-fl-parts-de1'), 'Số 3');
  const age = tags('s5-ls-stages-de1', 'data-age=').map((a) => [a['data-age'], (a.x2 - 26) / 4.4]);
  assert.deepEqual(age.map((a) => Math.round(a[1])), [5, 14, 27, 66]); assert.equal(right('s5-ls-stages-de1'), 'Số ' + only(age.filter((a) => a[1] >= 10 && a[1] < 20))[0]);
  const scrap = [...svg('s5-mx-apply-de2').matchAll(/class="vi"[^>]*>([^<]*)</g)].map((m) => m[1]).filter((s) => s !== 'Nam châm');
  assert.equal(right('s5-mx-apply-de2').toLowerCase(), scrap.filter((s) => !/thép|sắt/.test(s)).join(' và ').toLowerCase());
});

test('hình và mô tả không ghi đáp án', () => {
  const none = (id, words) => { const s = [...svg(id).matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + ' ' + byId[id].figure.alt.vi + ' ' + byId[id].figure.alt.en; words.forEach((w) => assert.ok(!s.toLowerCase().includes(w), id + ': ' + w)); };
  none('s5-sl-comp-de1', ['sét', 'cát', 'sỏi', 'mùn', 'clay', 'sand', 'gravel', 'humus']);
  none('s5-mx-kind-de2', ['215']);
  none('s5-mx-sep-de1', ['lọt', 'fall']);
  none('s5-fl-parts-de1', ['noãn', 'bầu', 'ovary', 'ovule']);
  none('s5-fl-poll-de2', ['ong', 'bee', 'phấn', 'pollen']);
  none('s5-bs-tell-de1', ['kể', 'tell']);
  none('s5-ls-stages-de1', ['vị thành niên', 'adolescen']);
  none('s5-ls-care-de1', ['31,7', 'lọt', 'fits']);
});
