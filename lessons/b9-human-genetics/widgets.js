/* Widget for b9-human-genetics: three small games on family trees. Predict first; only the first check of each tree counts.
 * "Ba đời" as in Điều 3 khoản 18, Luật Hôn nhân và gia đình 52/2014/QH13. Chances: one ancestor Aa, nobody else carries a. */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Kept from the first version: order of kinship risk, without percentages. */
  var RANK = { unrelated: ['low', 1, 1], distant: ['medium', 2, 2], close: ['high', 3, 4] };
  function riskLevel(relation) {
    var key = RANK[relation] ? relation : 'unrelated', r = RANK[key];
    return { relation: key, level: r[0], rank: r[1], bars: r[2], prohibited: key === 'close' };
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  function b(vi, en) { return { vi: vi, en: en }; }
  /* A tree: n = people { id: [sex m/f/?, x, row] }; c = couples; k = child: [parent] or [parent, parent]; aa = carriers (Aa). */

  /* ---------- Game 1: which generation? ---------- */
  var GEN = { g2: b('Đời thứ hai', 'Second'), g3: b('Đời thứ ba', 'Third'), out: b('Ngoài ba đời', 'Beyond the third') };
  var GENS = [
    { id: 'cousins', order: ['g2', 'out', 'g3'], answer: 'g3', pair: ['a', 'b'],
      ask: b('Hai người tô vàng là con chú, con bác.', 'The two yellow people are cousins: their fathers are brothers.'),
      why: b('Ông bà chung là đời 1, hai anh em trai là đời 2, hai người này là đời 3. Luật cấm kết hôn.', 'The shared grandparents are generation 1, the two brothers 2, these two 3. The law forbids marriage.'),
      tree: { n: { p: ['m', 200, 0], q: ['f', 270, 0], s: ['m', 150, 1], t: ['m', 320, 1], a: ['m', 150, 2], b: ['f', 320, 2] }, c: [['p', 'q']], k: { s: ['p', 'q'], t: ['p', 'q'], a: ['s'], b: ['t'] } } },
    { id: 'half', order: ['g3', 'out', 'g2'], answer: 'g2', pair: ['a', 'b'],
      ask: b('Hai người tô vàng có cùng mẹ nhưng khác bố.', 'The two yellow people have the same mother but different fathers.'),
      why: b('Mẹ chung là đời 1, hai con là đời 2. Khác bố vẫn là họ hàng gần. Luật cấm kết hôn.', 'The shared mother is generation 1, her two children are 2. Different fathers, still close kin. The law forbids marriage.'),
      tree: { n: { p: ['m', 135, 0], q: ['f', 235, 0], r: ['m', 335, 0], a: ['m', 185, 1], b: ['f', 285, 1] }, c: [['p', 'q'], ['q', 'r']], k: { a: ['p', 'q'], b: ['q', 'r'] } } },
    { id: 'second', order: ['out', 'g3', 'g2'], answer: 'out', pair: ['a', 'b'],
      ask: b('Hai người tô vàng có chung cụ. Bố mẹ của họ là anh em họ của nhau.', 'The two yellow people share great-grandparents. Their parents are cousins.'),
      why: b('Đếm từ hai cụ, hai người này là đời 4, tức là ngoài ba đời. Luật không cấm vì lí do họ hàng.', 'Counting from the great-grandparents, these two are generation 4, beyond the third. The law does not forbid it on kinship grounds.'),
      tree: { n: { p: ['m', 200, 0], q: ['f', 270, 0], s: ['m', 150, 1], t: ['f', 320, 1], u: ['f', 150, 2], v: ['m', 320, 2], a: ['m', 150, 3], b: ['f', 320, 3] }, c: [['p', 'q']], k: { s: ['p', 'q'], t: ['p', 'q'], u: ['s'], v: ['t'], a: ['u'], b: ['v'] } } },
    { id: 'siblings', order: ['out', 'g2', 'g3'], answer: 'g2', pair: ['a', 'b'],
      ask: b('Hai người tô vàng là anh em ruột.', 'The two yellow people are brother and sister.'),
      why: b('Bố mẹ là đời 1, các con là đời 2. Luật cấm kết hôn.', 'The parents are generation 1, their children are 2. The law forbids marriage.'),
      tree: { n: { p: ['m', 200, 0], q: ['f', 270, 0], a: ['m', 170, 1], b: ['f', 300, 1] }, c: [['p', 'q']], k: { a: ['p', 'q'], b: ['p', 'q'] } } },
    { id: 'uncle', order: ['g3', 'out', 'g2'], answer: 'g3', pair: ['a', 'b'],
      ask: b('Hai người tô vàng là cậu ruột và cháu gái. Con xét người ở xa gốc hơn.', 'The two yellow people are an uncle and his niece. Look at the one further from the root.'),
      why: b('Cậu là đời 2, cháu là đời 3, cả hai đều trong ba đời. Luật cấm kết hôn.', 'The uncle is generation 2, the niece is 3, both within three generations. The law forbids marriage.'),
      tree: { n: { p: ['m', 200, 0], q: ['f', 270, 0], a: ['m', 150, 1], t: ['f', 320, 1], b: ['f', 320, 2] }, c: [['p', 'q']], k: { a: ['p', 'q'], t: ['p', 'q'], b: ['t'] } } }
  ];

  /* ---------- Game 2: how many ways can the allele a reach the baby? ---------- */
  var WAY = { w0: b('Không đường nào', 'No way'), w1: b('Một đường', 'One way'), w2: b('Hai đường', 'Two ways') };
  var WAYS = [
    { id: 'strangers', order: ['w2', 'w0', 'w1'], answer: 'w1',
      ask: b('Bố và mẹ của em bé không có họ hàng. Ông nội mang Aa.', 'The baby\'s parents are not related. The father\'s father is Aa.'),
      why: b('Allele a chỉ đi qua phía bố. Em bé nhận nhiều nhất một a, nên không thể là aa.', 'The allele a comes only through the father. The baby gets one a at most, so it cannot be aa.'),
      tree: { n: { p: ['m', 90, 0], q: ['f', 150, 0], u: ['m', 250, 0], v: ['f', 310, 0], a: ['m', 150, 1], b: ['f', 250, 1], z: ['?', 200, 2] }, c: [['p', 'q'], ['u', 'v'], ['a', 'b']], k: { a: ['p', 'q'], b: ['u', 'v'], z: ['a', 'b'] }, aa: ['p'] },
      paths: [['p', 'a', 'z']] },
    { id: 'cousins', order: ['w1', 'w0', 'w2'], answer: 'w2',
      ask: b('Bố và mẹ của em bé là anh em họ. Ông của cả hai người mang Aa.', 'The baby\'s parents are cousins. The grandfather they share is Aa.'),
      why: b('Allele a đi được qua cả bố lẫn mẹ. Em bé có thể nhận hai a và thành aa.', 'The allele a can come through both father and mother. The baby could get two a and be aa.'),
      tree: { n: { p: ['m', 170, 0], q: ['f', 230, 0], s: ['m', 110, 1], t: ['f', 290, 1], a: ['m', 145, 2], b: ['f', 255, 2], z: ['?', 200, 3] }, c: [['p', 'q'], ['a', 'b']], k: { s: ['p', 'q'], t: ['p', 'q'], a: ['s'], b: ['t'], z: ['a', 'b'] }, aa: ['p'] },
      paths: [['p', 's', 'a', 'z'], ['p', 't', 'b', 'z']] },
    { id: 'aunt-husband', order: ['w0', 'w2', 'w1'], answer: 'w0',
      ask: b('Người mang Aa là chồng của cô em bé. Cô là em gái của bố.', 'The Aa person is the husband of the baby\'s aunt. She is the father\'s sister.'),
      why: b('Chồng của cô không sinh ra bố hay mẹ của em bé, nên a của người ấy không tới được em bé.', 'The aunt\'s husband is not an ancestor of the baby, so his a cannot reach the baby.'),
      tree: { n: { p: ['m', 150, 0], q: ['f', 210, 0], h: ['m', 70, 1], s: ['f', 130, 1], a: ['m', 230, 1], b: ['f', 310, 1], z: ['?', 270, 2] }, c: [['p', 'q'], ['h', 's'], ['a', 'b']], k: { s: ['p', 'q'], a: ['p', 'q'], z: ['a', 'b'] }, aa: ['h'] },
      paths: [] },
    { id: 'uncle-wife', order: ['w1', 'w2', 'w0'], answer: 'w1',
      ask: b('Bố và mẹ của em bé là anh em họ. Người mang Aa là bà nội của em bé, không phải ông bà chung của bố và mẹ.', 'The baby\'s parents are cousins. The Aa person is the baby\'s father\'s mother, not a grandparent shared by both parents.'),
      why: b('Bà nội chỉ là mẹ của bố em bé. Allele a của bà chỉ có một đường đi.', 'She is only the mother of the baby\'s father. Her a has just one way down.'),
      tree: { n: { p: ['m', 200, 0], q: ['f', 260, 0], w: ['f', 80, 1], s: ['m', 140, 1], t: ['f', 320, 1], a: ['m', 160, 2], b: ['f', 280, 2], z: ['?', 220, 3] }, c: [['p', 'q'], ['w', 's'], ['a', 'b']], k: { s: ['p', 'q'], t: ['p', 'q'], a: ['w', 's'], b: ['t'], z: ['a', 'b'] }, aa: ['w'] },
      paths: [['w', 'a', 'z']] },
    { id: 'second', order: ['w1', 'w2', 'w0'], answer: 'w2',
      ask: b('Bố và mẹ của em bé có chung cụ. Cụ ông mang Aa.', 'The baby\'s parents share great-grandparents. The great-grandfather is Aa.'),
      why: b('Vẫn có hai đường, nhưng mỗi đường dài hơn nên a khó đi hết cả hai.', 'There are still two ways, but each is longer, so a is less likely to travel down both.'),
      tree: { n: { p: ['m', 170, 0], q: ['f', 230, 0], s: ['m', 110, 1], t: ['f', 290, 1], u: ['f', 110, 2], v: ['m', 290, 2], a: ['m', 145, 3], b: ['f', 255, 3], z: ['?', 200, 4] }, c: [['p', 'q'], ['a', 'b']], k: { s: ['p', 'q'], t: ['p', 'q'], u: ['s'], v: ['t'], a: ['u'], b: ['v'], z: ['a', 'b'] }, aa: ['p'] },
      paths: [['p', 's', 'u', 'a', 'z'], ['p', 't', 'v', 'b', 'z']] }
  ];

  /* ---------- Game 3: compare two families ---------- */
  function cousins(x, who) {
    return { n: { p: ['m', x - 25, 0], q: ['f', x + 25, 0], s: ['m', x - 55, 1], t: ['f', x + 55, 1], a: ['m', x - 35, 2], b: ['f', x + 35, 2], z: ['?', x, 3] }, c: [['p', 'q'], ['a', 'b']], k: { s: ['p', 'q'], t: ['p', 'q'], a: ['s'], b: ['t'], z: ['a', 'b'] }, aa: [who], paths: [[who, 's', 'a', 'z'], [who, 't', 'b', 'z']], chance: '1/64' };
  }
  function second(x) {
    return { n: { p: ['m', x - 25, 0], q: ['f', x + 25, 0], s: ['m', x - 55, 1], t: ['f', x + 55, 1], u: ['f', x - 55, 2], v: ['m', x + 55, 2], a: ['m', x - 35, 3], b: ['f', x + 35, 3], z: ['?', x, 4] }, c: [['p', 'q'], ['a', 'b']], k: { s: ['p', 'q'], t: ['p', 'q'], u: ['s'], v: ['t'], a: ['u'], b: ['v'], z: ['a', 'b'] }, aa: ['p'], paths: [['p', 's', 'u', 'a', 'z'], ['p', 't', 'v', 'b', 'z']], chance: '1/256' };
  }
  function strangers(x, who) {
    return { n: { p: ['m', x - 38, 0], q: ['f', x + 8, 0], a: ['m', x - 35, 1], b: ['f', x + 45, 1], z: ['?', x + 5, 2] }, c: [['p', 'q'], ['a', 'b']], k: { a: ['p', 'q'], z: ['a', 'b'] }, aa: [who], paths: [[who, 'a', 'z']], chance: '0' };
  }
  function carriers(x) {
    return { n: { a: ['m', x - 35, 0], b: ['f', x + 35, 0], z: ['?', x, 1] }, c: [['a', 'b']], k: { z: ['a', 'b'] }, aa: ['a', 'b'], paths: [['a', 'z'], ['b', 'z']], chance: '1/4' };
  }
  var HOME = { A: b('Nhà A', 'Family A'), B: b('Nhà B', 'Family B'), same: b('Như nhau', 'The same') };
  var HOMES = [
    { id: 'kin-or-not', order: ['same', 'A', 'B'], answer: 'A', trees: [cousins(100, 'p'), strangers(300, 'p')],
      ask: b('Nhà A: bố mẹ là anh em họ, ông chung mang Aa. Nhà B: bố mẹ không họ hàng, ông nội mang Aa.', 'Family A: the parents are cousins and their shared grandfather is Aa. Family B: the parents are not related; the father\'s father is Aa.'),
      why: b('Nhà A có hai đường cho a, cơ hội là 1/64. Nhà B chỉ có một đường nên em bé không thể là aa.', 'Family A has two ways for a: a chance of 1/64. Family B has only one way, so the baby cannot be aa.') },
    { id: 'near-or-far', order: ['same', 'B', 'A'], answer: 'B', trees: [second(100), cousins(300, 'p')],
      ask: b('Nhà A: bố mẹ có chung cụ. Nhà B: bố mẹ có chung ông bà. Một người ở đời 1 mang Aa.', 'Family A: the parents share great-grandparents. Family B: the parents share grandparents. One person in generation 1 is Aa.'),
      why: b('Mỗi lần truyền, a chỉ có một nửa cơ hội đi tiếp. Nhà A qua 8 lần truyền, nhà B chỉ 6 lần.', 'At each step a has only half a chance to go on. Family A needs 8 steps, family B only 6.') },
    { id: 'grandpa-or-grandma', order: ['A', 'B', 'same'], answer: 'same', trees: [cousins(100, 'p'), cousins(300, 'q')],
      ask: b('Hai nhà đều có bố mẹ là anh em họ. Nhà A ông chung mang Aa, nhà B bà chung mang Aa.', 'In both families the parents are cousins. In A the shared grandfather is Aa, in B the shared grandmother.'),
      why: b('Ông và bà truyền gene trên nhiễm sắc thể thường như nhau, nên hai nhà cùng là 1/64.', 'Grandfather and grandmother pass on ordinary chromosomes in the same way, so both are 1/64.') },
    { id: 'both-carriers', order: ['A', 'same', 'B'], answer: 'B', trees: [cousins(100, 'p'), carriers(300)],
      ask: b('Nhà A: bố mẹ là anh em họ, ông chung mang Aa. Nhà B: bố mẹ không họ hàng, xét nghiệm thấy cả hai đều là Aa.', 'Family A: the parents are cousins and their shared grandfather is Aa. Family B: the parents are not related, but tests show both are Aa.'),
      why: b('Nhà B chắc chắn cả bố lẫn mẹ có a, nên cơ hội là 1/4. Không họ hàng vẫn có thể cùng mang a.', 'In family B both parents surely have a: a chance of 1/4. Unrelated people can carry the same allele too.') },
    { id: 'one-side', order: ['same', 'B', 'A'], answer: 'same', trees: [strangers(100, 'p'), strangers(300, 'q')],
      ask: b('Hai nhà đều có bố mẹ không họ hàng. Nhà A ông nội mang Aa, nhà B bà nội mang Aa.', 'In both families the parents are not related. In A the father\'s father is Aa, in B the father\'s mother.'),
      why: b('Ở cả hai nhà, a chỉ đến từ phía bố nên không em bé nào là aa.', 'In both families a can come only from the father\'s side, so neither baby can be aa.') }
  ];
  var GAMES = {
    gen: { task: 'b9hg-t1', name: b('Đời thứ mấy?', 'Which generation?'), cases: GENS, words: GEN, h: 248,
      tell: b('Luật tính người sinh ra chung là đời 1. Người tô vàng ở xa gốc hơn thuộc đời nào?', 'The law counts the shared parents or grandparents as generation 1. In which generation is the yellow person further from them?') },
    way: { task: 'b9hg-t2', name: b('Đường của allele a', 'Ways for allele a'), cases: WAYS, words: WAY, h: 252,
      tell: b('Người tô đỏ mang Aa, những người khác không mang a. Từ người tô đỏ, a có mấy đường xuống em bé (hình thoi)?', 'The red person is Aa; nobody else has a. How many ways can a go from there down to the baby (diamond)?') },
    home: { task: 'b9hg-t3', name: b('So hai nhà', 'Compare two families'), cases: HOMES, words: HOME, h: 268,
      tell: b('Người tô đỏ mang Aa, những người khác không mang a. Em bé nhà nào dễ nhận đủ hai allele a hơn?', 'Red people are Aa; nobody else has a. Which baby is more likely to get two alleles a?') }
  };
  var NEED = 4;

  /* ---------- pictures ---------- */
  var INK = '#0f172a', RED = '#b91c1c';
  function link(T, gap, top, r, child, from) {   // from: a parent, for a red path; else the whole joint
    var ps = T.k[child], c = T.n[child], y = top + T.n[ps[0]][2] * gap, x0 = T.n[from || ps[0]][1];
    var mid = ps.length > 1 ? (T.n[ps[0]][1] + T.n[ps[1]][1]) / 2 : x0;
    return 'M' + x0 + ',' + y + ' H' + mid + ' V' + (y + gap / 2) + ' H' + c[1] + ' V' + (top + c[2] * gap - r);
  }
  function drawTree(T, o) {
    var out = '', gap = o.gap, top = o.top, r = o.r;
    T.c.forEach(function (p) { var y = top + T.n[p[0]][2] * gap; out += '<path d="M' + T.n[p[0]][1] + ',' + y + ' H' + T.n[p[1]][1] + '" stroke="#475569" stroke-width="3" fill="none"/>'; });
    Object.keys(T.k).forEach(function (k) { out += '<path d="' + link(T, gap, top, r, k) + '" stroke="#475569" stroke-width="3" fill="none"/>'; });
    (o.paths || []).forEach(function (p) { for (var i = 1; i < p.length; i++) out += '<path class="way" d="' + link(T, gap, top, r, p[i], p[i - 1]) + '" stroke="' + RED + '" stroke-width="7" fill="none" stroke-linejoin="round"/>'; });
    Object.keys(T.n).forEach(function (id) {
      var n = T.n[id], x = n[1], y = top + n[2] * gap, aa = (T.aa || []).indexOf(id) >= 0, hot = (o.pair || []).indexOf(id) >= 0;
      var paint = ' class="person" fill="' + (aa ? '#fca5a5' : hot ? '#fde047' : '#ffffff') + '" stroke="' + (aa ? RED : INK) + '" stroke-width="' + (aa || hot ? 5 : 3) + '"/>';
      out += n[0] === 'm' ? '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '"' + paint
        : n[0] === 'f' ? '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + paint
          : '<polygon points="' + x + ',' + (y - r) + ' ' + (x + r) + ',' + y + ' ' + x + ',' + (y + r) + ' ' + (x - r) + ',' + y + '"' + paint;
      if (aa) { var right = T.c.some(function (p) { return p[1] === id; }); out += KL.svg.t(right ? x + r + 10 : x - r - 10, y + 8, 'Aa', 'Aa', { size: 22, weight: 700, fill: RED, anchor: right ? 'start' : 'end' }); }
    });
    return out;
  }
  /** The picture of one case; open = the first guess has been checked. */
  function picture(game, i, open) {
    var c = GAMES[game].cases[i], H = GAMES[game].h, out = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>', t = KL.svg.t;
    if (game === 'gen') {
      out += drawTree(c.tree, { gap: 58, top: 30, r: 15, pair: c.pair });
      if (open) {
        var rows = Math.max.apply(null, Object.keys(c.tree.n).map(function (k) { return c.tree.n[k][2]; }));
        for (var g = 0; g <= rows; g++) out += t(48, 38 + 58 * g, 'Đời ' + (g + 1), 'Gen. ' + (g + 1), { size: 22, weight: 700, fill: g > 2 ? '#475569' : '#1e3a8a' });
        if (rows > 2) out += '<path class="limit" d="M96,175 H388" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6" fill="none"/>';
      }
    } else if (game === 'way') out += drawTree(c.tree, { gap: 48, top: 28, r: 15, paths: open ? c.paths : null });
    else {
      out += '<path d="M200,14 V' + (H - 14) + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 6" fill="none"/>' + t(100, 30, 'A', 'A', { size: 23, weight: 700, fill: INK }) + t(300, 30, 'B', 'B', { size: 23, weight: 700, fill: INK });
      c.trees.forEach(function (T, k) {
        out += drawTree(T, { gap: 40, top: 60, r: 11, paths: open ? T.paths : null });
        if (open) out += t(100 + 200 * k, 257, T.chance, T.chance, { size: 23, weight: 700, fill: '#1e3a8a' });
      });
    }
    return out;
  }

  var AGAIN = b(' Con làm đúng một hình mới rồi mới quay lại hình này.', ' Get a new one right before coming back to this one.');
  var REOPEN = b(' Con được thử lại các hình còn lại.', ' You can try the remaining ones again.');
  var FREED = b(' Hình làm sai lúc trước đã mở lại.', ' The one you missed is open again.');
  function join(a, c) { return c ? { vi: a.vi + c.vi, en: a.en + c.en } : a; }

  function widget(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('b9-human-genetics-w', '.b9hgw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9hgw .wk-seg button,.b9hgw .wk-btn{min-height:46px;min-width:48px}.b9hgw .wk-group{margin-top:.6rem}.b9hgw .wk-readout{margin-top:.6rem}');
    var names = Object.keys(GAMES), st = { game: 'gen' }, book = {}, at = {};
    names.forEach(function (g) { book[g] = marks(GAMES[g].cases.map(function (c) { return c.id; })); at[g] = { i: 0, pick: null, seen: null, note: null }; });
    var wrap = h('div.b9hgw'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    function now() { return GAMES[st.game].cases[at[st.game].i]; }

    wrap.appendChild(seg('mode', b('Con chọn trò nào?', 'Which game?'), names, function (g) { return { pressed: st.game === g, label: GAMES[g].name }; }, function (g) { st.game = g; }));
    wrap.appendChild(seg('case', b('Con chọn hình nào?', 'Which picture?'), [0, 1, 2, 3, 4], function (i) {
      var id = GAMES[st.game].cases[i].id, m = book[st.game].ok[id] ? 'ok' : book[st.game].lock[id] ? 'lock' : '', s = (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: at[st.game].i === i, mark: m, label: b(s, s) };
    }, function (i) {
      var a = at[st.game];
      if (book[st.game].lock[GAMES[st.game].cases[i].id]) { a.note = b('Hình này đang để sau. Con làm đúng một hình mới đã.', 'This one is waiting. Get a new one right first.'); return; }
      a.i = i; a.pick = null; a.seen = null; a.note = null;
    }));
    var pic = S.create(400, 240, { alt: b('Cây gia đình: hình vuông là nam, hình tròn là nữ, hình thoi là em bé', 'A family tree: squares are male, circles are female, a diamond is the baby') });
    pic.setAttribute('data-role', 'picture');
    var tell = h('div.wk-readout', { 'data-role': 'tell' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(tell);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', b('Con đoán', 'Your guess'), [0, 1, 2], function (k) { return { pressed: at[st.game].pick === k, label: GAMES[st.game].words[now().order[k]] }; }, function (k) {
      var a = at[st.game], id = now().id, m = book[st.game];
      if (a.seen && !m.ok[id] && !m.lock[id]) a.seen = null;   // opened again: a new guess starts it afresh
      if (a.seen) { a.note = done(); return; }
      a.pick = k; a.note = null;
    }));
    wrap.appendChild(h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'check', onclick: function () { check(); render(); } }, [bi(b('Kiểm tra', 'Check'))])]));
    wrap.appendChild(msg);

    function done() { return b('Hình này đã kiểm tra rồi. Con chọn hình khác nhé.', 'This one has been checked. Pick another one.'); }
    function check() {
      var g = st.game, a = at[g], c = now(), m = book[g];
      if (a.seen || m.ok[c.id]) { a.note = done(); return; }
      if (a.pick === null) { a.note = b('Con đoán trước rồi hãy kiểm tra.', 'Make a guess before you check.'); return; }
      var right = c.order[a.pick] === c.answer, res = m.guess(c.id, right);
      a.seen = c.id;
      a.note = join(join(right ? b('Đúng. ', 'Right. ') : b('Chưa đúng. ', 'Not yet. '), c.why), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (m.count() >= NEED) ctx.done(GAMES[g].task);
    }
    var told = '';
    function render() {
      var g = st.game, a = at[g], c = now();
      redraw.forEach(function (f) { f(); });
      pic.setAttribute('viewBox', '0 0 400 ' + GAMES[g].h);
      pic.innerHTML = picture(g, a.i, a.seen === c.id);
      if (told !== g + c.id) { clear(tell).appendChild(bi(join(join(c.ask, b(' ', ' ')), GAMES[g].tell))); told = g + c.id; }
      var n = book[g].count();
      clear(msg).appendChild(bi(a.note || b('Đoán rồi bấm Kiểm tra. Đã đúng ' + n + ' hình.', 'Guess, then press Check. Right so far: ' + n + '.')));
    }
    render();
  }

  widget.model = { RELATIONS: ['unrelated', 'distant', 'close'], riskLevel: riskLevel, marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b9-human-genetics/consanguinity-risk', widget);
})(typeof window !== 'undefined' ? window : globalThis);
