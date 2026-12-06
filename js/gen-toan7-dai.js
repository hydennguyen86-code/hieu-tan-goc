/* Mẫu câu sinh theo tham số cho Toán 7, nhóm "đại" (KL.gen, js/gen.js).
 * Kỹ năng và bài:
 *   prop-cross, prop-share   (m7-proportion)            tỉ lệ thức, chia theo tỉ lệ
 *   pq-direct, pq-inverse    (m7-proportional)          đại lượng tỉ lệ thuận, tỉ lệ nghịch
 *   poly-value, poly-root    (m7-polynomial)            giá trị tại x âm, nghiệm của đa thức
 *   pop-addsub, pop-mul, pop-check (m7-polynomial-operations)  cộng trừ, nhân đa thức, thử lại bằng một số
 *   data-pie                 (m7-data)                  góc ở tâm của hình quạt, 360° ứng với 100 %
 *   prob-value               (m7-probability)           xác suất khi các kết quả đồng khả năng (đáp số thập phân)
 * Đa thức viết như bài học: x², x³, dấu nhân " · ", dấu trừ thật "−". Mọi đáp số tính ở đây, test dựng lại độc lập.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.gen) return;
  var G = KL.gen, dec = G.dec;

  /* ---------- tiện ích ---------- */
  function rd(x) { return Math.round(x * 1e6) / 1e6; }
  /** thập phân hữu hạn, tối đa 3 chữ số sau dấu phẩy; không thì NaN (lỗi sai NaN sẽ bị bộ sinh bỏ) */
  function fin(x) {
    if (!isFinite(x)) return NaN;
    var y = Math.round(x * 1000) / 1000;
    return Math.abs(y - x) < 1e-9 ? rd(y) : NaN;
  }
  /** T('… {0} …', '… {0} …', [giá trị]): số thì viết theo G.dec (vi, en), chuỗi hoặc {vi,en} thì giữ nguyên */
  function T(vi, en, v) {
    v = v || [];
    function sub(s, l) {
      return s.replace(/\{(\d+)\}/g, function (_, i) {
        var x = v[+i];
        return typeof x === 'number' ? dec(x, l) : (x && typeof x === 'object' ? x[l] : x);
      });
    }
    return { vi: sub(vi, 'vi'), en: sub(en, 'en') };
  }
  function err(code, value, fb) { return { code: code, value: fin(value), feedback: fb }; }
  function done(o) {
    if (Math.abs(o.answer - Math.round(o.answer)) > 1e-9) o.tolerance = 0.001;
    return o;
  }
  /** số nguyên khác 0 trong [lo, hi] */
  function nz(r, lo, hi) { var v = r.int(lo, hi - 1); return v >= 0 ? v + 1 : v; }
  function paren(x) { return x < 0 ? '(' + dec(x, 'vi') + ')' : dec(x, 'vi'); }   // số nguyên: vi và en giống nhau

  /* đa thức: co[k] là hệ số của x^k */
  var XP = ['', 'x', 'x²', 'x³'], SUP = ['', '', '²', '³'];
  function joinTerms(items) {
    var s = '';
    items.forEach(function (it, i) { s += i === 0 ? (it.neg ? '−' : '') + it.body : (it.neg ? ' − ' : ' + ') + it.body; });
    return s || '0';
  }
  function poly(co) {
    var items = [];
    for (var k = co.length - 1; k >= 0; k--) {
      var c = co[k];
      if (!c) continue;
      var a = Math.abs(c);
      items.push({ neg: c < 0, body: k === 0 ? String(a) : (a === 1 ? '' : String(a)) + XP[k] });
    }
    return joinTerms(items);
  }
  function par(co) { return '(' + poly(co) + ')'; }
  function evalAt(co, m) { var s = 0; for (var k = 0; k < co.length; k++) s += (co[k] || 0) * Math.pow(m, k); return s; }
  function mulPoly(a, b) {
    var out = [];
    for (var i = 0; i < a.length + b.length - 1; i++) out.push(0);
    a.forEach(function (x, i) { b.forEach(function (y, j) { out[i + j] += x * y; }); });
    return out;
  }
  function kName(k) { return XP[k]; }   // 'x', 'x²', 'x³'

  /* =====================================================================
   * prop-cross  (m7-proportion): tìm số hạng chưa biết của tỉ lệ thức
   * ===================================================================== */
  var PC = 'm7-proportion';
  function pcPick(r) {
    var p = r.int(1, 8), q = r.int(1, 8), k1, k2;
    if (q === p) q = p === 8 ? 1 : p + 1;
    k1 = r.int(2, 7); k2 = r.int(2, 7);
    if (k2 === k1) k2 = k1 === 7 ? 2 : k1 + 1;
    return { p: p, q: q, k1: k1, k2: k2 };
  }

  G.define({ id: 't7-pc-top', lesson: PC, skill: 'prop-cross', level: 1, num: 'real',
    make: function (r) {
      var s = pcPick(r), x = s.p * s.k1, A = s.q * s.k1, B = s.p * s.k2, C = s.q * s.k2;
      return done({
        prompt: T('Tìm x, biết x/{0} = {1}/{2}.', 'Find x, given x/{0} = {1}/{2}.', [A, B, C]),
        answer: x,
        errors: [
          err('cross-swap', A * C / B, T('Con viết x · {0} = {1} · {2}, nhân chéo nhầm chỗ. x phải nhân với mẫu của vế bên kia: x · {2} = {1} · {0}.', 'You wrote x · {0} = {1} · {2}, crossing the wrong numbers. x multiplies the denominator of the other side: x · {2} = {1} · {0}.', [B, A, C])),
          err('no-divide', A * B, T('Con mới nhân {0} · {1} = {2}. Còn phải chia cho {3}.', 'You only multiplied {0} · {1} = {2}. You still have to divide by {3}.', [A, B, A * B, C]))
        ],
        wrongFeedback: T('Nhân chéo: x nhân với mẫu của vế bên kia, bằng tích hai số còn lại.', 'Cross-multiply: x times the other denominator equals the product of the other two numbers.'),
        explain: T('Nhân chéo: x · {0} = {1} · {2} = {3}. Vậy x = {3} : {0} = {4}.', 'Cross-multiply: x · {0} = {1} · {2} = {3}. So x = {3} ÷ {0} = {4}.', [C, A, B, A * B, x])
      });
    } });

  G.define({ id: 't7-pc-bottom', lesson: PC, skill: 'prop-cross', level: 2, num: 'real',
    make: function (r) {
      var s = pcPick(r), x = s.q * s.k1, A = s.p * s.k1, B = s.p * s.k2, C = s.q * s.k2;
      return done({
        prompt: T('Tìm x, biết {0}/x = {1}/{2}.', 'Find x, given {0}/x = {1}/{2}.', [A, B, C]),
        answer: x,
        errors: [
          err('cross-swap', A * B / C, T('Con viết x · {0} = {1} · {2}, nhân chéo nhầm chỗ. x đứng chéo với {2}, nên x · {2} = {1} · {0}.', 'You wrote x · {0} = {1} · {2}, crossing the wrong numbers. x sits diagonally from {2}, so x · {2} = {1} · {0}.', [C, A, B])),
          err('no-divide', A * C, T('Con mới nhân {0} · {1} = {2}. Còn phải chia cho {3}.', 'You only multiplied {0} · {1} = {2}. You still have to divide by {3}.', [A, C, A * C, B]))
        ],
        wrongFeedback: T('Nhân chéo: x nhân với số đứng chéo với nó, bằng tích hai số còn lại.', 'Cross-multiply: x times the number diagonally across from it equals the product of the other two.'),
        explain: T('Nhân chéo: {0} · {1} = x · {2}, tức {3} = x · {2}. Vậy x = {3} : {2} = {4}.', 'Cross-multiply: {0} · {1} = x · {2}, so {3} = x · {2}. So x = {3} ÷ {2} = {4}.', [A, C, B, A * C, x])
      });
    } });

  G.define({ id: 't7-pc-shift', lesson: PC, skill: 'prop-cross', level: 3, num: 'real',
    make: function (r) {
      var s = pcPick(r), X = s.p * s.k1, A = s.q * s.k1, B = s.p * s.k2, C = s.q * s.k2;
      var d = r.int(1, Math.min(6, X - 1)), plus = r.int(0, 1) === 0, op = plus ? '+' : '−';
      var ans = plus ? X - d : X + d, wrong = plus ? X + d : X - d;
      return done({
        prompt: T('Tìm x, biết (x ' + op + ' {0})/{1} = {2}/{3}.', 'Find x, given (x ' + op + ' {0})/{1} = {2}/{3}.', [d, A, B, C]),
        answer: ans,
        errors: [
          err('forgot-shift', X, T('Con mới tìm được x ' + op + ' {0} = {1}, chưa tìm x. Còn phải chuyển {0} sang vế bên kia.', 'You found x ' + op + ' {0} = {1}, not x yet. Now move {0} to the other side.', [d, X])),
          err('shift-sign', wrong, T('Chuyển {0} sang vế bên kia thì phải đổi dấu: x = {1} ' + (plus ? '−' : '+') + ' {0}, không phải ' + (plus ? '+' : '−') + '.', 'Moving {0} to the other side flips the sign: x = {1} ' + (plus ? '−' : '+') + ' {0}, not ' + (plus ? '+' : '−') + '.', [d, X]))
        ],
        wrongFeedback: T('Nhân chéo trước, ra x ' + op + ' {0} bằng bao nhiêu. Rồi mới tìm x.', 'Cross-multiply first to find what x ' + op + ' {0} equals. Then find x.', [d]),
        explain: T('Nhân chéo: (x ' + op + ' {0}) · {1} = {2} · {3} = {4}, nên x ' + op + ' {0} = {4} : {1} = {5}. Vậy x = {5} ' + (plus ? '−' : '+') + ' {0} = {6}.', 'Cross-multiply: (x ' + op + ' {0}) · {1} = {2} · {3} = {4}, so x ' + op + ' {0} = {4} ÷ {1} = {5}. So x = {5} ' + (plus ? '−' : '+') + ' {0} = {6}.', [d, C, A, B, A * B, X, ans])
      });
    } });

  /* =====================================================================
   * prop-share  (m7-proportion): chia một số theo tỉ lệ, hỏi một phần
   * ===================================================================== */
  var NAMES = [['An', 'An'], ['Bình', 'Binh'], ['Lan', 'Lan'], ['Mai', 'Mai'], ['Nam', 'Nam'], ['Hà', 'Ha'], ['Hùng', 'Hung'], ['Linh', 'Linh']];
  function nm(p) { return { vi: p[0], en: p[1] }; }
  var ITEMS = [
    { vi: 'cái kẹo', en: 'sweets' }, { vi: 'quyển vở', en: 'notebooks' }, { vi: 'viên bi', en: 'marbles' }, { vi: 'bông hoa', en: 'flowers' }, { vi: 'cái nhãn vở', en: 'labels' }
  ];

  G.define({ id: 't7-ps-two', lesson: PC, skill: 'prop-share', level: 1, num: 'real',
    make: function (r) {
      var a = r.int(1, 7), b = r.int(1, 7), k = r.int(2, 12), it = r.pick(ITEMS), i = r.int(0, NAMES.length - 1), j = r.int(0, NAMES.length - 2), who = r.int(0, 1);
      if (b === a) b = a === 7 ? 1 : a + 1;
      if (j >= i) j++;
      var sum = a + b, total = sum * k, mine = who ? b : a, other = who ? a : b, ans = k * mine;
      var n1 = nm(NAMES[i]), n2 = nm(NAMES[j]), asked = who ? n2 : n1;
      return done({
        prompt: T('Chia {0} ' + it.vi + ' cho {1} và {2} theo tỉ lệ {3} : {4}. {5} được bao nhiêu ' + it.vi + '?', 'Share {0} ' + it.en + ' between {1} and {2} in the ratio {3} : {4}. How many ' + it.en + ' does {5} get?', [total, n1, n2, a, b, asked]),
        answer: ans,
        unit: { vi: it.vi, en: it.en },
        errors: [
          err('other-share', k * other, T('Con tính phần của {0}, không phải của {1}. {1} ứng với {2} phần, nên được {2} · {3}.', 'You found {0}\'s share, not {1}\'s. {1} has {2} parts, so gets {2} · {3}.', [who ? n1 : n2, asked, mine, k])),
          err('one-part', k, T('Con mới tìm một phần: {0} : {1} = {2}. {3} có {4} phần nên còn phải nhân {4}.', 'You only found one part: {0} ÷ {1} = {2}. {3} has {4} parts, so multiply by {4}.', [total, sum, k, asked, mine]))
        ],
        wrongFeedback: T('Cộng các số trong tỉ lệ để biết có bao nhiêu phần, tìm một phần, rồi nhân với số phần của bạn được hỏi.', 'Add the numbers in the ratio to get the parts, find one part, then multiply by the asked person\'s parts.'),
        explain: T('Tổng số phần: {0} + {1} = {2}. Một phần là {3} : {2} = {4}. {5} có {6} phần: {6} · {4} = {7}.', 'Total parts: {0} + {1} = {2}. One part is {3} ÷ {2} = {4}. {5} has {6} parts: {6} · {4} = {7}.', [a, b, sum, total, k, asked, mine, ans])
      });
    } });

  var CLS = ['7A', '7B', '7C'], TRIO = [{ vi: 'cây', en: 'trees' }, { vi: 'quyển sách', en: 'books' }, { vi: 'chai nước', en: 'bottles of water' }];
  G.define({ id: 't7-ps-three', lesson: PC, skill: 'prop-share', level: 2, num: 'real',
    make: function (r) {
      var parts = [r.int(1, 6), r.int(1, 6), r.int(1, 6)], k = r.int(2, 10), it = r.pick(TRIO), who = r.int(0, 2);
      if (parts[0] === parts[1] && parts[1] === parts[2]) parts[2] = parts[2] === 6 ? 5 : parts[2] + 1;
      var sum = parts[0] + parts[1] + parts[2], total = sum * k, mine = parts[who], ans = k * mine;
      return done({
        prompt: T('Chia {0} ' + it.vi + ' cho ba lớp 7A, 7B, 7C theo tỉ lệ {1} : {2} : {3}. Lớp {4} được bao nhiêu ' + it.vi + '?', 'Share {0} ' + it.en + ' among classes 7A, 7B and 7C in the ratio {1} : {2} : {3}. How many ' + it.en + ' does class {4} get?', [total, parts[0], parts[1], parts[2], CLS[who]]),
        answer: ans,
        unit: { vi: it.vi, en: it.en },
        errors: [
          err('one-part', k, T('Con mới tìm một phần: {0} : {1} = {2}. Lớp {3} có {4} phần nên còn phải nhân {4}.', 'You only found one part: {0} ÷ {1} = {2}. Class {3} has {4} parts, so multiply by {4}.', [total, sum, k, CLS[who], mine])),
          err('equal-split', total / 3, T('Con chia đều cho ba lớp. Đề bảo chia theo tỉ lệ {0} : {1} : {2}, nên mỗi lớp có số phần khác nhau.', 'You split equally among three classes. The ratio is {0} : {1} : {2}, so the classes have different numbers of parts.', parts)),
          err('parts-as-amount', mine, T('Con lấy luôn số phần ({0}). Mỗi phần là {1} {2}, nên lớp {3} được {0} · {1}.', 'You gave the number of parts ({0}). Each part is {1} ' + it.en + ', so class {3} gets {0} · {1}.', [mine, k, it, CLS[who]]))
        ],
        wrongFeedback: T('Cộng cả ba số trong tỉ lệ để có tổng số phần, tìm một phần, rồi nhân với số phần của lớp được hỏi.', 'Add all three numbers of the ratio, find one part, then multiply by the asked class\'s parts.'),
        explain: T('Tổng số phần: {0} + {1} + {2} = {3}. Một phần là {4} : {3} = {5}. Lớp {6} có {7} phần: {7} · {5} = {8}.', 'Total parts: {0} + {1} + {2} = {3}. One part is {4} ÷ {3} = {5}. Class {6} has {7} parts: {7} · {5} = {8}.', [parts[0], parts[1], parts[2], sum, total, k, CLS[who], mine, ans])
      });
    } });

  G.define({ id: 't7-ps-diff', lesson: PC, skill: 'prop-share', level: 3, num: 'real',
    make: function (r) {
      var a = r.int(1, 8), b = r.int(a + 1, 9), k = r.int(2, 9), dd = (b - a) * k, ans = b * k;
      return done({
        prompt: T('Biết x/{0} = y/{1} và y − x = {2}. Tìm y.', 'Given x/{0} = y/{1} and y − x = {2}. Find y.', [a, b, dd]),
        answer: ans,
        errors: [
          err('sum-for-diff', dd * b / (a + b), T('Con lấy {0} + {1} = {2} làm mẫu, nhưng đề cho hiệu y − x. Phải dùng hiệu {1} − {0} = {3}.', 'You divided by {0} + {1} = {2}, but the problem gives the difference y − x. Use {1} − {0} = {3}.', [a, b, a + b, b - a])),
          err('one-part', k, T('Con mới tìm một phần: {0} : {1} = {2}. y có {3} phần nên còn phải nhân {3}.', 'You only found one part: {0} ÷ {1} = {2}. y has {3} parts, so multiply by {3}.', [dd, b - a, k, b])),
          err('found-x', a * k, T('Con tính ra x, nhưng đề hỏi y. y ứng với {0} phần: {0} · {1}.', 'You found x, but the question asks for y. y has {0} parts: {0} · {1}.', [b, k]))
        ],
        wrongFeedback: T('Dãy tỉ số bằng nhau: x/a = y/b = (y − x)/(b − a). Tìm một phần rồi nhân với số phần của y.', 'Equal ratios: x/a = y/b = (y − x)/(b − a). Find one part, then multiply by y\'s parts.'),
        explain: T('x/{0} = y/{1} = (y − x)/({1} − {0}) = {2}/{3} = {4}. Vậy y = {1} · {4} = {5}.', 'x/{0} = y/{1} = (y − x)/({1} − {0}) = {2}/{3} = {4}. So y = {1} · {4} = {5}.', [a, b, dd, b - a, k, ans])
      });
    } });

  /* =====================================================================
   * pq-direct  (m7-proportional): đại lượng tỉ lệ thuận
   * ===================================================================== */
  var PQ = 'm7-proportional';
  var GOODS = [
    { vi: 'quyển vở', en: 'notebooks', one: { vi: 'một quyển vở', en: 'one notebook' } },
    { vi: 'cái bút', en: 'pens', one: { vi: 'một cái bút', en: 'one pen' } },
    { vi: 'kg gạo', en: 'kg of rice', one: { vi: '1 kg gạo', en: '1 kg of rice' } },
    { vi: 'mét vải', en: 'metres of cloth', one: { vi: 'một mét vải', en: 'one metre of cloth' } },
    { vi: 'quả cam', en: 'oranges', one: { vi: 'một quả cam', en: 'one orange' } }
  ];
  G.define({ id: 't7-pd-price', lesson: PQ, skill: 'pq-direct', level: 1, num: 'real',
    make: function (r) {
      var g = r.pick(GOODS), A = r.int(3, 10), B = r.int(2, 15), u = r.int(4, 40) * 500;
      if (B === A) B = A + 1;
      var P = u * A, ans = u * B;
      return done({
        prompt: T('Mua {0} ' + g.vi + ' hết {1} đồng. Hỏi mua {2} ' + g.vi + ' cùng loại hết bao nhiêu đồng?', 'Buying {0} ' + g.en + ' costs {1} dong. How many dong do {2} ' + g.en + ' of the same kind cost?', [A, P, B]),
        answer: ans,
        unit: { vi: 'đồng', en: 'dong' },
        // one-unit đứng trước inverse: khi B = A² hai giá trị trùng nhau, bộ sinh giữ lỗi đứng trước (lời nhắn đúng hơn)
        errors: [
          err('one-unit', u, T('Con mới tìm giá {2}: {0} đồng. Còn phải nhân với {1}.', 'You only found the price of {2}: {0} dong. Now multiply by {1}.', [u, B, g.one])),
          err('inverse', P * A / B, T('Con chia như hai đại lượng tỉ lệ nghịch. Mua nhiều hơn thì tiền nhiều hơn: tiền và số lượng tỉ lệ thuận.', 'You treated them as inversely proportional. Buying more costs more: price and amount are directly proportional.')),
          err('no-divide', P * B, T('Con nhân thẳng {0} · {1}. Phải tìm giá {3} trước: {0} : {2}.', 'You multiplied {0} · {1} directly. First find the price of {3}: {0} ÷ {2}.', [P, B, A, g.one]))
        ],
        wrongFeedback: T('Tìm giá {0} trước, rồi nhân với số lượng cần mua.', 'Find the price of {0} first, then multiply by the amount you want.', [g.one]),
        explain: T('Giá {5}: {0} : {1} = {2} đồng. Mua {3} ' + g.vi + ': {2} · {3} = {4}.', 'Price of {5}: {0} ÷ {1} = {2} dong. Buying {3} ' + g.en + ': {2} · {3} = {4}.', [P, A, u, B, ans, g.one])
      });
    } });

  G.define({ id: 't7-pd-fuel', lesson: PQ, skill: 'pq-direct', level: 2, num: 'real',
    make: function (r) {
      var c = r.pick([0.02, 0.025, 0.03, 0.04, 0.05]), A = 20 * r.int(1, 6), B = 10 * r.int(2, 18);
      if (B === A) B = A + 10;
      var L = rd(c * A), ans = rd(c * B);
      return done({
        prompt: T('Xe máy đi {0} km hết {1} lít xăng. Hỏi đi {2} km hết bao nhiêu lít xăng?', 'A motorbike travels {0} km on {1} litres of petrol. How many litres does it use for {2} km?', [A, L, B]),
        answer: ans,
        unit: { vi: 'lít', en: 'litres' },
        errors: [
          err('inverse', L * A / B, T('Con chia như tỉ lệ nghịch. Đi xa hơn thì tốn nhiều xăng hơn: quãng đường và lượng xăng tỉ lệ thuận.', 'You treated them as inversely proportional. Going further uses more petrol: distance and petrol are directly proportional.')),
          err('no-divide', L * B, T('Con nhân thẳng {0} · {1}. Phải tìm lượng xăng cho 1 km trước: {0} : {2}.', 'You multiplied {0} · {1} directly. First find the petrol for 1 km: {0} ÷ {2}.', [L, B, A]))
        ],
        wrongFeedback: T('Tìm xăng cho 1 km trước, rồi nhân với số km cần đi.', 'Find the petrol for 1 km first, then multiply by the km to travel.'),
        explain: T('Xăng cho 1 km: {0} : {1} = {2} lít. Đi {3} km: {2} · {3} = {4}.', 'Petrol for 1 km: {0} ÷ {1} = {2} litres. For {3} km: {2} · {3} = {4}.', [L, A, c, B, ans])
      });
    } });

  G.define({ id: 't7-pd-coef', lesson: PQ, skill: 'pq-direct', level: 3, num: 'real',
    make: function (r) {
      var k = r.pick([1.5, 2.5, 3.5, 4.5, 2, 3, 4, 5, 6, 7]), x1 = r.pick([2, 4, 6, 8]), x2 = r.int(3, 15);
      if (x2 === x1) x2 = x1 + 1;
      var y1 = rd(k * x1), ans = rd(k * x2);
      return done({
        prompt: T('Hai đại lượng x và y tỉ lệ thuận. Khi x = {0} thì y = {1}. Tìm y khi x = {2}.', 'Two quantities x and y are directly proportional. When x = {0}, y = {1}. Find y when x = {2}.', [x1, y1, x2]),
        answer: ans,
        errors: [
          err('additive', y1 + x2 - x1, T('Con cộng thêm {0} vào y. Tỉ lệ thuận thì y gấp lên cùng số lần với x, không cộng thêm.', 'You added {0} to y. With direct proportion y is multiplied by the same factor as x, not added to.', [x2 - x1])),
          err('inverse', y1 * x1 / x2, T('Con nhân chéo như tỉ lệ nghịch. Tỉ lệ thuận thì y : x không đổi.', 'You cross-multiplied as for inverse proportion. In direct proportion y ÷ x stays the same.')),
          err('no-divide', y1 * x2, T('Con nhân thẳng {0} · {1}. Còn phải chia cho {2}, vì hệ số tỉ lệ là y : x.', 'You multiplied {0} · {1} directly. You still have to divide by {2}, since the constant is y ÷ x.', [y1, x2, x1]))
        ],
        wrongFeedback: T('Tìm hệ số tỉ lệ k = y : x trước. Rồi y = k · x.', 'Find the constant k = y ÷ x first. Then y = k · x.'),
        explain: T('Hệ số tỉ lệ: k = y : x = {0} : {1} = {2}. Khi x = {3}: y = {2} · {3} = {4}.', 'Constant: k = y ÷ x = {0} ÷ {1} = {2}. When x = {3}: y = {2} · {3} = {4}.', [y1, x1, k, x2, ans])
      });
    } });

  /* =====================================================================
   * pq-inverse  (m7-proportional): đại lượng tỉ lệ nghịch
   * ===================================================================== */
  var JOBS = [
    { vi: 'gặt xong một thửa ruộng', vi2: 'gặt xong thửa ruộng đó', en: 'harvest a field', en2: 'harvest that field' },
    { vi: 'đào xong một con mương', vi2: 'đào xong con mương đó', en: 'dig a ditch', en2: 'dig that ditch' },
    { vi: 'xây xong một bức tường', vi2: 'xây xong bức tường đó', en: 'build a wall', en2: 'build that wall' }
  ];
  G.define({ id: 't7-pi-workers', lesson: PQ, skill: 'pq-inverse', level: 1, num: 'real',
    make: function (r) {
      var A = r.pick([4, 5, 6, 8, 9, 10, 12, 15]), D = r.int(3, 16), W = A * D, job = r.pick(JOBS), opts = [];
      for (var d = 2; d <= 30; d++) if (W % d === 0 && d !== A && W / d !== D) opts.push(d);
      var B = r.pick(opts), ans = W / B;
      return done({
        prompt: T('{0} người ' + job.vi + ' trong {1} ngày. Hỏi {2} người (làm việc như nhau) ' + job.vi2 + ' trong mấy ngày?', '{0} workers can ' + job.en + ' in {1} days. How many days would {2} workers (working at the same rate) need to ' + job.en2 + '?', [A, D, B]),
        answer: ans,
        unit: { vi: 'ngày', en: 'days' },
        errors: [
          err('direct', D * B / A, T('Con làm như tỉ lệ thuận. Thêm hoặc bớt người thì số ngày đổi ngược lại: số người và số ngày tỉ lệ nghịch.', 'You treated it as direct proportion. More people means fewer days, fewer people means more: workers and days are inversely proportional.')),
          err('no-divide', W, T('Con mới tính tổng số ngày công: {0} · {1} = {2}. Còn phải chia cho {3} người.', 'You only found the total work: {0} · {1} = {2}. You still have to divide by {3} workers.', [A, D, W, B]))
        ],
        wrongFeedback: T('Tìm cả việc cần bao nhiêu ngày công (số người · số ngày), rồi chia cho số người mới.', 'Find the total work (people · days), then divide by the new number of people.'),
        explain: T('Cả việc cần {0} · {1} = {2} ngày công. Với {3} người: {2} : {3} = {4}.', 'The whole job takes {0} · {1} = {2} person-days. With {3} people: {2} ÷ {3} = {4}.', [A, D, W, B, ans])
      });
    } });

  /* vận tốc ô tô thực tế (30–80 km/h, bội của 5), thời gian là số giờ nguyên; quãng đường "từ A đến B" không gắn tên tỉnh để khỏi sai thực tế */
  var SPEEDS = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80];
  G.define({ id: 't7-pi-speed', lesson: PQ, skill: 'pq-inverse', level: 2, num: 'real',
    make: function (r) {
      var v1 = r.pick(SPEEDS), t1 = r.int(2, 6), D = v1 * t1, opts = [];
      SPEEDS.forEach(function (v) { if (v !== v1 && D % v === 0 && D / v >= 2 && D / v <= 10) opts.push(v); });
      if (!opts.length) { v1 = r.pick([40, 60]); t1 = r.pick([3, 6]); D = v1 * t1; opts = SPEEDS.filter(function (v) { return v !== v1 && D % v === 0 && D / v <= 10; }); }
      var v2 = r.pick(opts), t2 = D / v2;
      return done({
        prompt: T('Một ô tô đi từ A đến B với vận tốc {0} km/h thì hết {1} giờ. Nếu đi với vận tốc {2} km/h thì hết mấy giờ?', 'A car drives from A to B at {0} km/h and takes {1} hours. At {2} km/h, how many hours would it take?', [v1, t1, v2]),
        answer: t2,
        unit: { vi: 'giờ', en: 'hours' },
        errors: [
          err('direct', t1 * v2 / v1, T('Con làm như tỉ lệ thuận. Đi nhanh hơn thì mất ít thời gian hơn: vận tốc và thời gian tỉ lệ nghịch (quãng đường không đổi).', 'You treated it as direct proportion. Going faster takes less time: speed and time are inversely proportional (the distance stays the same).')),
          err('distance', D, T('Con mới tính quãng đường: {0} · {1} = {2} km. Còn phải chia cho vận tốc mới {3} km/h.', 'You only found the distance: {0} · {1} = {2} km. You still have to divide by the new speed {3} km/h.', [v1, t1, D, v2]))
        ],
        wrongFeedback: T('Quãng đường không đổi: lấy vận tốc nhân thời gian, rồi chia cho vận tốc mới.', 'The distance stays the same: speed times time, then divide by the new speed.'),
        explain: T('Quãng đường: {0} · {1} = {2} km. Với {3} km/h: {2} : {3} = {4}.', 'Distance: {0} · {1} = {2} km. At {3} km/h: {2} ÷ {3} = {4}.', [v1, t1, D, v2, t2])
      });
    } });

  G.define({ id: 't7-pi-const', lesson: PQ, skill: 'pq-inverse', level: 3, num: 'real',
    make: function (r) {
      var x1 = r.int(2, 12), y1 = r.int(2, 15), x2 = r.pick([2, 4, 5, 8, 10, 20]);
      if (x2 === x1) x2 = x1 === 2 ? 4 : 2;
      var k = x1 * y1, ans = rd(k / x2);
      return done({
        prompt: T('Hai đại lượng x và y tỉ lệ nghịch. Khi x = {0} thì y = {1}. Tìm y khi x = {2}.', 'Two quantities x and y are inversely proportional. When x = {0}, y = {1}. Find y when x = {2}.', [x1, y1, x2]),
        answer: ans,
        errors: [
          err('direct', y1 * x2 / x1, T('Con chia như tỉ lệ thuận (y : x không đổi). Tỉ lệ nghịch thì tích x · y không đổi.', 'You used direct proportion (y ÷ x constant). In inverse proportion the product x · y stays the same.')),
          err('no-divide', k, T('Con mới tính hằng số x · y = {0} · {1} = {2}. Còn phải chia cho x = {3}.', 'You only found the constant x · y = {0} · {1} = {2}. You still have to divide by x = {3}.', [x1, y1, k, x2])),
          err('additive', y1 + x1 - x2 > 0 ? y1 + x1 - x2 : NaN, T('Con cộng trừ x với y. Tỉ lệ nghịch thì tích x · y không đổi, không phải tổng.', 'You added and subtracted x and y. In inverse proportion the product x · y is constant, not the sum.'))
        ],
        wrongFeedback: T('Tìm hằng số a = x · y trước. Rồi y = a : x.', 'Find the constant a = x · y first. Then y = a ÷ x.'),
        explain: T('Hằng số: x · y = {0} · {1} = {2}. Khi x = {3}: y = {2} : {3} = {4}.', 'Constant: x · y = {0} · {1} = {2}. When x = {3}: y = {2} ÷ {3} = {4}.', [x1, y1, k, x2, ans])
      });
    } });

  /* =====================================================================
   * poly-value  (m7-polynomial): giá trị đa thức tại x âm
   * ===================================================================== */
  var PL = 'm7-polynomial';
  /** "2 · (−3)² − 5" */
  function substStr(co, m) {
    var ms = m < 0 ? '(−' + (-m) + ')' : String(m), items = [];
    for (var k = co.length - 1; k >= 0; k--) {
      var c = co[k];
      if (!c) continue;
      var a = Math.abs(c);
      // hạng tử đầu có hệ số âm khác −1 thì đặt hệ số trong ngoặc: "(−4) · (−5)²"
      if (!items.length && c < 0 && k > 0 && a !== 1) items.push({ neg: false, body: '(−' + a + ') · ' + ms + SUP[k] });
      else items.push({ neg: c < 0, body: k === 0 ? String(a) : (a === 1 ? '' : a + ' · ') + ms + SUP[k] });
    }
    return joinTerms(items);
  }
  /** "9 − 6 + 2": giá trị từng hạng tử */
  function valuesStr(co, m) {
    var items = [];
    for (var k = co.length - 1; k >= 0; k--) {
      if (!co[k]) continue;
      var v = co[k] * Math.pow(m, k);
      items.push({ neg: v < 0, body: String(Math.abs(v)) });
    }
    return joinTerms(items);
  }
  function valueQ(co, m, extraErrs, wrongFb) {
    var ans = evalAt(co, m);
    return done({
      prompt: T('Tính giá trị của đa thức P(x) = ' + poly(co) + ' tại x = {0}.', 'Find the value of P(x) = ' + poly(co) + ' at x = {0}.', [m]),
      answer: ans,
      errors: extraErrs,
      wrongFeedback: wrongFb,
      explain: T('Thay x = {0}: P({0}) = ' + substStr(co, m) + ' = ' + valuesStr(co, m) + ' = {1}.', 'Put x = {0}: P({0}) = ' + substStr(co, m) + ' = ' + valuesStr(co, m) + ' = {1}.', [m, ans])
    });
  }
  var VALUE_FB = T('Thay x bằng số đã cho, số âm đặt trong ngoặc. Luỹ thừa chẵn của số âm là số dương, luỹ thừa lẻ là số âm.', 'Put the given number in for x, negative numbers in brackets. An even power of a negative number is positive, an odd power is negative.');

  G.define({ id: 't7-pv-sq', lesson: PL, skill: 'poly-value', level: 1, num: 'real',
    make: function (r) {
      var a = nz(r, -4, 4), b = nz(r, -9, 9), n = r.int(1, 5), m = -n;
      return valueQ([b, 0, a], m, [
        err('square-sign', -a * n * n + b, T('Con tính (−{0})² thành −{1}. Bình phương số âm cho số dương: (−{0})² = {1}.', 'You made (−{0})² into −{1}. Squaring a negative number gives a positive one: (−{0})² = {1}.', [n, n * n])),
        err('square-as-double', a * (-2 * n) + b, T('Con tính x² như 2x. Luỹ thừa 2 nghĩa là nhân hai lần: (−{0}) · (−{0}) = {1}.', 'You treated x² as 2x. The power 2 means multiplying twice: (−{0}) · (−{0}) = {1}.', [n, n * n]))
      ], VALUE_FB);
    } });

  G.define({ id: 't7-pv-quad', lesson: PL, skill: 'poly-value', level: 2, num: 'real',
    make: function (r) {
      var a = r.pick([1, 1, 2, 3, -1, -2]), b = nz(r, -6, 6), c = nz(r, -9, 9), n = r.int(1, 5), m = -n;
      return valueQ([c, b, a], m, [
        err('square-sign', -a * n * n + b * m + c, T('Con tính (−{0})² thành −{1}. Bình phương số âm cho số dương: (−{0})² = {1}.', 'You made (−{0})² into −{1}. Squaring a negative number gives a positive one: (−{0})² = {1}.', [n, n * n])),
        err('linear-sign', a * n * n + b * n + c, T('Con bỏ dấu trừ của x ở hạng tử bậc nhất. Hạng tử đó là {0} · (−{1}), có dấu trừ của x.', 'You dropped the minus of x in the linear term. That term is {0} · (−{1}), and the minus stays.', [paren(b), n]))
      ], VALUE_FB);
    } });

  G.define({ id: 't7-pv-cubic', lesson: PL, skill: 'poly-value', level: 3, num: 'real',
    make: function (r) {
      var a = nz(r, -3, 3), b = nz(r, -4, 4), c = nz(r, -5, 5), d = nz(r, -9, 9), n = r.int(1, 3), m = -n;
      return valueQ([d, c, b, a], m, [
        err('cube-sign', a * n * n * n + b * n * n + c * m + d, T('Con tính (−{0})³ thành {1}. Luỹ thừa 3 của số âm là số âm: (−{0})³ = −{1}.', 'You made (−{0})³ into {1}. An odd power of a negative number is negative: (−{0})³ = −{1}.', [n, n * n * n])),
        err('square-sign', a * m * m * m - b * n * n + c * m + d, T('Con tính (−{0})² thành −{1}. Bình phương số âm cho số dương: (−{0})² = {1}.', 'You made (−{0})² into −{1}. Squaring a negative number gives a positive one: (−{0})² = {1}.', [n, n * n]))
      ], VALUE_FB);
    } });

  /* =====================================================================
   * poly-root  (m7-polynomial): nghiệm của đa thức ax + b
   * ===================================================================== */
  G.define({ id: 't7-pr-int', lesson: PL, skill: 'poly-root', level: 1, num: 'real',
    make: function (r) {
      var a = r.int(2, 9), x0 = nz(r, -9, 9), b = -a * x0;
      return done({
        prompt: T('Tìm nghiệm của đa thức ' + poly([b, a]) + '.', 'Find the root of the polynomial ' + poly([b, a]) + '.'),
        answer: x0,
        errors: [
          err('sign', b / a, T('Con chia {0} cho {1} mà quên đổi dấu. Chuyển {0} sang vế phải thì thành {2}.', 'You divided {0} by {1} but forgot to flip the sign. Moving {0} across gives {2}.', [b, a, -b])),
          err('no-divide', -b, T('Con mới chuyển vế: {0}x = {1}. Còn phải chia cho {0}.', 'You only moved the term: {0}x = {1}. You still have to divide by {0}.', [a, -b]))
        ],
        wrongFeedback: T('Nghiệm là số làm đa thức bằng 0: đặt đa thức = 0, chuyển số hạng tự do sang vế phải rồi chia cho hệ số của x.', 'A root makes the polynomial 0: set it equal to 0, move the constant across, then divide by the coefficient of x.'),
        explain: T('Đa thức bằng 0 khi ' + poly([b, a]) + ' = 0, nên {0}x = {1}. Vậy x = ' + paren(-b) + ' : ' + a + ' = {2}.', 'The polynomial is 0 when ' + poly([b, a]) + ' = 0, so {0}x = {1}. So x = ' + paren(-b) + ' ÷ ' + a + ' = {2}.', [a, -b, x0])
      });
    } });

  G.define({ id: 't7-pr-dec', lesson: PL, skill: 'poly-root', level: 2, num: 'real',
    make: function (r) {
      var a = r.pick([2, 4, 5, 8, -2, -4, -5]), b = nz(r, -20, 20), ans = rd(-b / a), at = poly([0, a]);
      return done({
        prompt: T('Tìm nghiệm của đa thức ' + poly([b, a]) + '.', 'Find the root of the polynomial ' + poly([b, a]) + '.'),
        answer: ans,
        errors: [
          err('sign', b / a, T('Con chia {0} cho {1} mà quên đổi dấu. Chuyển {0} sang vế phải thì thành {2}.', 'You divided {0} by {1} but forgot to flip the sign. Moving {0} across gives {2}.', [b, a, -b])),
          err('upside-down', -a / b, T('Con chia ngược. Phải lấy số hạng tự do chia cho hệ số của x: {0} : {1}, không phải {1} : {0}.', 'You divided upside down. Take the constant divided by the coefficient of x: {0} ÷ {1}, not {1} ÷ {0}.', [paren(-b), paren(a)])),
          err('no-divide', -b, T('Con mới chuyển vế: ' + at + ' = {0}. Còn phải chia cho {1}.', 'You only moved the term: ' + at + ' = {0}. You still have to divide by {1}.', [-b, a]))
        ],
        wrongFeedback: T('Đặt đa thức = 0, chuyển số hạng tự do sang vế phải (đổi dấu), rồi chia cho hệ số của x.', 'Set the polynomial = 0, move the constant across (flip its sign), then divide by the coefficient of x.'),
        explain: T('Đa thức bằng 0 khi ' + poly([b, a]) + ' = 0, nên ' + at + ' = {0}. Vậy x = ' + paren(-b) + ' : ' + paren(a) + ' = {1}.', 'The polynomial is 0 when ' + poly([b, a]) + ' = 0, so ' + at + ' = {0}. So x = ' + paren(-b) + ' ÷ ' + paren(a) + ' = {1}.', [-b, ans])
      });
    } });

  G.define({ id: 't7-pr-combine', lesson: PL, skill: 'poly-root', level: 3, num: 'real',
    make: function (r) {
      var A = r.int(2, 6), x0 = nz(r, -9, 9), B = -A * x0, a = r.int(1, 9), c = A - a, b = nz(r, -9, 9), d = B - b, tries = 0;
      while ((c === 0 || d === 0) && tries++ < 20) { a = r.int(1, 9); c = A - a; b = nz(r, -9, 9); d = B - b; }
      if (c === 0 || d === 0) return null;
      var terms = joinTerms([{ neg: false, body: (a === 1 ? '' : a) + 'x' }, { neg: b < 0, body: String(Math.abs(b)) }, { neg: c < 0, body: (Math.abs(c) === 1 ? '' : Math.abs(c)) + 'x' }, { neg: d < 0, body: String(Math.abs(d)) }]);
      return done({
        prompt: T('Thu gọn rồi tìm nghiệm của đa thức ' + terms + '.', 'Simplify, then find the root of the polynomial ' + terms + '.'),
        answer: x0,
        errors: [
          err('forgot-combine', -b / a, T('Con chỉ dùng hai hạng tử đầu. Phải gộp cả hai hạng tử có x ({0}x) và cả hai số tự do ({1}) trước.', 'You only used the first two terms. First combine both x terms ({0}x) and both constants ({1}).', [A, B])),
          err('sign', B / A, T('Sau khi thu gọn được ' + poly([B, A]) + ' = 0. Chuyển {0} sang vế phải thì đổi dấu: {1}x = {2}.', 'After simplifying: ' + poly([B, A]) + ' = 0. Moving {0} across flips the sign: {1}x = {2}.', [B, A, -B]))
        ],
        wrongFeedback: T('Gộp các hạng tử đồng dạng trước, rồi đặt đa thức thu gọn = 0 và giải.', 'Combine like terms first, then set the simplified polynomial = 0 and solve.'),
        explain: T('Thu gọn: ' + terms + ' = ' + poly([B, A]) + '. Cho bằng 0: {0}x = {1}. Vậy x = ' + paren(-B) + ' : {0} = {2}.', 'Simplify: ' + terms + ' = ' + poly([B, A]) + '. Set to 0: {0}x = {1}. So x = ' + paren(-B) + ' ÷ {0} = {2}.', [A, -B, x0])
      });
    } });

  /* =====================================================================
   * pop-addsub  (m7-polynomial-operations): hệ số sau khi cộng, trừ đa thức
   * ===================================================================== */
  var PO = 'm7-polynomial-operations';
  function rpoly(r, deg, asked) {
    var co = [];
    for (var k = 0; k <= deg; k++) co.push(k === asked || r.int(0, 4) > 0 ? nz(r, -7, 7) : 0);
    return co;
  }
  function kWord(k) { return { vi: 'hệ số của ' + kName(k), en: 'the coefficient of ' + kName(k) }; }

  G.define({ id: 't7-pa-add', lesson: PO, skill: 'pop-addsub', level: 1, num: 'real',
    make: function (r) {
      var k = r.int(1, 2), A = rpoly(r, 2, k), B = rpoly(r, 2, k), a = A[k], b = B[k], ans = a + b;
      return done({
        prompt: T('Cho A(x) = ' + poly(A) + ' và B(x) = ' + poly(B) + '. Tìm hệ số của ' + kName(k) + ' trong đa thức A(x) + B(x).', 'Let A(x) = ' + poly(A) + ' and B(x) = ' + poly(B) + '. Find the coefficient of ' + kName(k) + ' in A(x) + B(x).'),
        answer: ans,
        errors: [
          err('subtract', a - b, T('Đề bảo cộng, con lại trừ. Hệ số của ' + kName(k) + ' là {0} + ' + paren(b) + '.', 'The problem says add, but you subtracted. The coefficient of ' + kName(k) + ' is {0} + ' + paren(b) + '.', [a])),
          err('only-first', a, T('Con mới lấy hệ số của ' + kName(k) + ' trong A(x). B(x) cũng có ' + kName(k) + ', phải cộng thêm {0}.', 'You only took the coefficient of ' + kName(k) + ' in A(x). B(x) has one too: add {0}.', [b]))
        ],
        wrongFeedback: T('Gộp các hạng tử cùng bậc: cộng các hệ số của cùng một luỹ thừa của x.', 'Combine terms of the same degree: add the coefficients of the same power of x.'),
        explain: T('Hệ số của ' + kName(k) + ' trong A(x) là {0}, trong B(x) là {1}. Cộng: {0} + ' + paren(b) + ' = {2}.', 'The coefficient of ' + kName(k) + ' in A(x) is {0}, in B(x) it is {1}. Add: {0} + ' + paren(b) + ' = {2}.', [a, b, ans])
      });
    } });

  G.define({ id: 't7-pa-sub', lesson: PO, skill: 'pop-addsub', level: 2, num: 'real',
    make: function (r) {
      var k = r.int(1, 2), A = rpoly(r, 2, k), B = rpoly(r, 2, k), a = A[k], b = B[k], ans = a - b;
      return done({
        prompt: T('Cho A(x) = ' + poly(A) + ' và B(x) = ' + poly(B) + '. Tìm hệ số của ' + kName(k) + ' trong đa thức A(x) − B(x).', 'Let A(x) = ' + poly(A) + ' and B(x) = ' + poly(B) + '. Find the coefficient of ' + kName(k) + ' in A(x) − B(x).'),
        answer: ans,
        errors: [
          err('no-flip', a + b, T('Con quên đổi dấu hạng tử của B(x). Trừ cả đa thức B(x) thì mọi hạng tử của B(x) đổi dấu: {0} − ' + paren(b) + '.', 'You did not flip the sign of the terms of B(x). Subtracting all of B(x) flips every term: {0} − ' + paren(b) + '.', [a])),
          err('reversed', b - a, T('Con lấy B(x) − A(x). Đề bảo A(x) − B(x): lấy hệ số của A(x) trừ hệ số của B(x).', 'You did B(x) − A(x). The problem says A(x) − B(x): the coefficient of A(x) minus that of B(x).'))
        ],
        wrongFeedback: T('Khi trừ đa thức, đổi dấu tất cả hạng tử của đa thức đứng sau dấu trừ, rồi gộp hạng tử cùng bậc.', 'When subtracting, flip the sign of every term of the polynomial after the minus, then combine like terms.'),
        explain: T('Hệ số của ' + kName(k) + ' trong A(x) là {0}, trong B(x) là {1}. Trừ: {0} − ' + paren(b) + ' = {2}.', 'The coefficient of ' + kName(k) + ' in A(x) is {0}, in B(x) it is {1}. Subtract: {0} − ' + paren(b) + ' = {2}.', [a, b, ans])
      });
    } });

  G.define({ id: 't7-pa-three', lesson: PO, skill: 'pop-addsub', level: 3, num: 'real',
    make: function (r) {
      var k = r.int(1, 3), A = rpoly(r, 3, k), B = rpoly(r, 3, k), C = rpoly(r, 3, k), a = A[k], b = B[k], c = C[k], ans = a + b - c;
      return done({
        prompt: T('Cho A(x) = ' + poly(A) + ', B(x) = ' + poly(B) + ' và C(x) = ' + poly(C) + '. Tìm hệ số của ' + kName(k) + ' trong A(x) + B(x) − C(x).', 'Let A(x) = ' + poly(A) + ', B(x) = ' + poly(B) + ' and C(x) = ' + poly(C) + '. Find the coefficient of ' + kName(k) + ' in A(x) + B(x) − C(x).'),
        answer: ans,
        errors: [
          err('no-flip', a + b + c, T('Con quên đổi dấu hạng tử của C(x). Có dấu trừ trước C(x) nên hệ số của C(x) phải trừ đi: − ' + paren(c) + '.', 'You did not flip the sign of the terms of C(x). There is a minus before C(x), so its coefficient is subtracted: − ' + paren(c) + '.')),
          err('wrong-flip', a - b - c, T('Dấu trừ chỉ đứng trước C(x). B(x) vẫn được cộng: + ' + paren(b) + '.', 'The minus is only in front of C(x). B(x) is still added: + ' + paren(b) + '.'))
        ],
        wrongFeedback: T('Cộng B(x), còn C(x) thì trừ cả đa thức: đổi dấu mọi hạng tử của C(x), rồi gộp hạng tử cùng bậc.', 'Add B(x), but subtract the whole of C(x): flip every term of C(x), then combine like terms.'),
        explain: T('Hệ số của ' + kName(k) + ': trong A(x) là {0}, trong B(x) là {1}, trong C(x) là {2}. Tính: {0} + ' + paren(b) + ' − ' + paren(c) + ' = {3}.', 'The coefficient of ' + kName(k) + ': in A(x) {0}, in B(x) {1}, in C(x) {2}. Work out: {0} + ' + paren(b) + ' − ' + paren(c) + ' = {3}.', [a, b, c, ans])
      });
    } });

  /* =====================================================================
   * pop-mul  (m7-polynomial-operations): hệ số của x^k trong tích
   * ===================================================================== */
  G.define({ id: 't7-pm-mono', lesson: PO, skill: 'pop-mul', level: 1, num: 'real',
    make: function (r) {
      var c = nz(r, -6, 6), a = nz(r, -5, 5), b = nz(r, -9, 9), k = r.int(1, 2);
      var ans = k === 2 ? c * a : c * b, other = k === 2 ? c * b : c * a, plusOne = k === 2 ? a : b;
      var monoS = poly([0, c]);
      return done({
        prompt: T('Tìm hệ số của ' + kName(k) + ' trong tích ' + monoS + ' · ' + par([b, a]) + '.', 'Find the coefficient of ' + kName(k) + ' in the product ' + monoS + ' · ' + par([b, a]) + '.'),
        answer: ans,
        errors: [
          err('add-not-mul', c + plusOne, T('Con cộng hai hệ số. Nhân đơn thức thì nhân hệ số với hệ số: {0} · ' + paren(plusOne) + '.', 'You added the two coefficients. Multiplying monomials multiplies coefficient by coefficient: {0} · ' + paren(plusOne) + '.', [paren(c)])),
          err('wrong-term', other, T('Con lấy hệ số của hạng tử bậc khác. ' + kName(k) + ' do ' + monoS + ' nhân với ' + (k === 2 ? 'hạng tử có x' : 'số hạng tự do') + ' mà ra.', 'You took the coefficient of a term of a different degree. ' + kName(k) + ' comes from ' + monoS + ' times ' + (k === 2 ? 'the term with x' : 'the constant') + '.'))
        ],
        wrongFeedback: T('Nhân đơn thức với từng hạng tử của đa thức: nhân hệ số, cộng số mũ.', 'Multiply the monomial by each term of the polynomial: multiply the coefficients, add the exponents.'),
        explain: T('Nhân từng hạng tử: ' + monoS + ' · ' + par([b, a]) + ' = ' + poly([0, c * b, c * a]) + '. Hệ số của ' + kName(k) + ' là {0}.', 'Multiply term by term: ' + monoS + ' · ' + par([b, a]) + ' = ' + poly([0, c * b, c * a]) + '. The coefficient of ' + kName(k) + ' is {0}.', [ans])
      });
    } });

  function mn(c) { return c < 0 ? '(' + poly([0, c]) + ')' : poly([0, c]); }
  G.define({ id: 't7-pm-binom', lesson: PO, skill: 'pop-mul', level: 2, num: 'real',
    make: function (r) {
      var p = r.pick([1, 1, 2, 3, -1, -2]), q = r.pick([1, 1, 2, 3, -1, -2]), a = nz(r, -6, 6), b = nz(r, -6, 6);
      var ans = p * b + q * a;
      return done({
        prompt: T('Tìm hệ số của x trong tích ' + par([a, p]) + ' · ' + par([b, q]) + '.', 'Find the coefficient of x in the product ' + par([a, p]) + ' · ' + par([b, q]) + '.'),
        answer: ans,
        errors: [
          err('one-cross', p * b, T('Con mới có một tích chéo: {0} · ' + paren(b) + '. Còn thiếu {1} · ' + paren(a) + ' (hạng tử x của thừa số thứ hai nhân với số hạng tự do của thừa số thứ nhất).', 'You only have one cross product: {0} · ' + paren(b) + '. You are missing {1} · ' + paren(a) + ' (the x term of the second factor times the constant of the first).', [paren(p), paren(q)])),
          err('constants', a * b, T('Con nhân hai số hạng tự do: ' + paren(a) + ' · ' + paren(b) + '. Đó là số hạng tự do của tích, không phải hệ số của x.', 'You multiplied the two constants: ' + paren(a) + ' · ' + paren(b) + '. That is the constant of the product, not the coefficient of x.'))
        ],
        wrongFeedback: T('Nhân từng hạng tử của thừa số này với từng hạng tử của thừa số kia, rồi gộp các hạng tử có x.', 'Multiply each term of one factor by each term of the other, then combine the x terms.'),
        explain: T('Hạng tử có x: ' + mn(p) + ' · ' + paren(b) + ' và ' + paren(a) + ' · ' + mn(q) + '. Hệ số: ' + paren(p) + ' · ' + paren(b) + ' + ' + paren(a) + ' · ' + paren(q) + ' = {0}.', 'The x terms: ' + mn(p) + ' · ' + paren(b) + ' and ' + paren(a) + ' · ' + mn(q) + '. Coefficient: ' + paren(p) + ' · ' + paren(b) + ' + ' + paren(a) + ' · ' + paren(q) + ' = {0}.', [ans])
      });
    } });

  G.define({ id: 't7-pm-trinom', lesson: PO, skill: 'pop-mul', level: 3, num: 'real',
    make: function (r) {
      var A = [nz(r, -5, 5), nz(r, -5, 5), nz(r, -4, 4)], d = nz(r, -4, 4), e = nz(r, -6, 6), k = r.int(1, 2);
      // A = c + b·x + a·x²; thừa số thứ hai: e + d·x
      var c = A[0], b = A[1], a = A[2];
      var ans = k === 2 ? a * e + b * d : b * e + c * d;
      var P = paren, mx = function (c, kk) { var t = poly(kk === 1 ? [0, c] : [0, 0, c]); return c < 0 ? '(' + t + ')' : t; };
      var errs, expl;
      if (k === 2) {
        errs = [
          err('miss-term', a * e, T('Con mới có ' + P(a) + ' · ' + P(e) + '. x² còn do ' + mx(b, 1) + ' · ' + mx(d, 1) + ' nữa.', 'You only have ' + P(a) + ' · ' + P(e) + '. x² also comes from ' + mx(b, 1) + ' · ' + mx(d, 1) + '.')),
          err('miss-term-2', b * d, T('Con mới có ' + P(b) + ' · ' + P(d) + '. x² còn do ' + mx(a, 2) + ' · ' + P(e) + ' nữa.', 'You only have ' + P(b) + ' · ' + P(d) + '. x² also comes from ' + mx(a, 2) + ' · ' + P(e) + '.')),
          err('wrong-degree', a * d, T('Con lấy hệ số của x³ (' + P(a) + ' · ' + P(d) + '). Hệ số của x² do hai tích: ' + P(a) + ' · ' + P(e) + ' và ' + P(b) + ' · ' + P(d) + '.', 'You took the coefficient of x³ (' + P(a) + ' · ' + P(d) + '). The coefficient of x² comes from two products: ' + P(a) + ' · ' + P(e) + ' and ' + P(b) + ' · ' + P(d) + '.'))
        ];
        expl = T('Các tích cho ra x²: ' + mx(a, 2) + ' · ' + P(e) + ' và ' + mx(b, 1) + ' · ' + mx(d, 1) + '. Hệ số: ' + P(a) + ' · ' + P(e) + ' + ' + P(b) + ' · ' + P(d) + ' = {0}.', 'The products giving x²: ' + mx(a, 2) + ' · ' + P(e) + ' and ' + mx(b, 1) + ' · ' + mx(d, 1) + '. Coefficient: ' + P(a) + ' · ' + P(e) + ' + ' + P(b) + ' · ' + P(d) + ' = {0}.', [ans]);
      } else {
        errs = [
          err('miss-term', b * e, T('Con mới có ' + P(b) + ' · ' + P(e) + '. x còn do ' + P(c) + ' · ' + mx(d, 1) + ' nữa.', 'You only have ' + P(b) + ' · ' + P(e) + '. x also comes from ' + P(c) + ' · ' + mx(d, 1) + '.')),
          err('miss-term-2', c * d, T('Con mới có ' + P(c) + ' · ' + P(d) + '. x còn do ' + mx(b, 1) + ' · ' + P(e) + ' nữa.', 'You only have ' + P(c) + ' · ' + P(d) + '. x also comes from ' + mx(b, 1) + ' · ' + P(e) + '.')),
          err('constant', c * e, T('Con lấy số hạng tự do (' + P(c) + ' · ' + P(e) + '). Hệ số của x do hai tích: ' + P(b) + ' · ' + P(e) + ' và ' + P(c) + ' · ' + P(d) + '.', 'You took the constant term (' + P(c) + ' · ' + P(e) + '). The coefficient of x comes from two products: ' + P(b) + ' · ' + P(e) + ' and ' + P(c) + ' · ' + P(d) + '.'))
        ];
        expl = T('Các tích cho ra x: ' + mx(b, 1) + ' · ' + P(e) + ' và ' + P(c) + ' · ' + mx(d, 1) + '. Hệ số: ' + P(b) + ' · ' + P(e) + ' + ' + P(c) + ' · ' + P(d) + ' = {0}.', 'The products giving x: ' + mx(b, 1) + ' · ' + P(e) + ' and ' + P(c) + ' · ' + mx(d, 1) + '. Coefficient: ' + P(b) + ' · ' + P(e) + ' + ' + P(c) + ' · ' + P(d) + ' = {0}.', [ans]);
      }
      return done({
        prompt: T('Tìm hệ số của ' + kName(k) + ' trong tích ' + par(A) + ' · ' + par([e, d]) + '.', 'Find the coefficient of ' + kName(k) + ' in the product ' + par(A) + ' · ' + par([e, d]) + '.'),
        answer: ans,
        errors: errs,
        wrongFeedback: T('Nhân từng hạng tử với từng hạng tử. Hệ số của một luỹ thừa của x là tổng của mọi tích cho ra luỹ thừa đó.', 'Multiply every term by every term. The coefficient of a power of x is the sum of all products that give that power.'),
        explain: expl
      });
    } });

  /* =====================================================================
   * pop-check  (m7-polynomial-operations): thử lại bằng giá trị của tích tại một số
   * ===================================================================== */
  function checkQ(factors, m, errs, wrongFb, expl) {
    var ans = 1;
    factors.forEach(function (f) { ans *= evalAt(f, m); });
    var shown = factors.map(function (f, i) { return f.length === 2 && f[0] === 0 && i === 0 ? poly(f) : par(f); }).join(' · ');
    return done({
      prompt: T('Để thử lại phép nhân, hãy tính giá trị của tích ' + shown + ' tại x = {0}.', 'To check the multiplication, find the value of the product ' + shown + ' at x = {0}.', [m]),
      answer: ans,
      errors: errs(ans),
      wrongFeedback: wrongFb,
      explain: expl(ans)
    });
  }
  var CHECK_FB = T('Thay x bằng số đã cho vào từng thừa số, tính giá trị mỗi thừa số rồi nhân các giá trị đó với nhau.', 'Put the given number in for x in each factor, work out each factor, then multiply the values.');

  G.define({ id: 't7-chk-binom', lesson: PO, skill: 'pop-check', level: 1, num: 'real',
    make: function (r) {
      var a = nz(r, -6, 6), b = nz(r, -6, 6), m = r.pick([1, 2, 3, -1, -2]), tries = 0;
      while ((m + a === 0 || m + b === 0) && tries++ < 20) { a = nz(r, -6, 6); b = nz(r, -6, 6); }
      if (m + a === 0 || m + b === 0) return null;
      var u = m + a, v = m + b;
      return checkQ([[a, 1], [b, 1]], m, function () {
        return [
          err('sum', u + v, T('Con cộng hai giá trị: {0} + ' + paren(v) + '. Đây là phép nhân nên phải nhân: {0} · ' + paren(v) + '.', 'You added the two values: {0} + ' + paren(v) + '. This is a product, so multiply: {0} · ' + paren(v) + '.', [paren(u)])),
          err('one-factor', u, T('Con mới tính một thừa số ({0}). Còn thừa số kia bằng {1}, phải nhân cả hai.', 'You only worked out one factor ({0}). The other one is {1}: multiply both.', [u, v]))
        ];
      }, CHECK_FB, function (ans) {
        return T('Thay x = {0}: thừa số thứ nhất {0} + ' + paren(a) + ' = {1}, thừa số thứ hai {0} + ' + paren(b) + ' = {2}. Tích: ' + paren(u) + ' · ' + paren(v) + ' = {3}.', 'Put x = {0}: first factor {0} + ' + paren(a) + ' = {1}, second factor {0} + ' + paren(b) + ' = {2}. Product: ' + paren(u) + ' · ' + paren(v) + ' = {3}.', [m, u, v, ans]);
      });
    } });

  G.define({ id: 't7-chk-mono', lesson: PO, skill: 'pop-check', level: 2, num: 'real',
    make: function (r) {
      var c = r.pick([2, 3, 4, -2, -3]), b = nz(r, -6, 6), m = r.pick([2, 3, 4, 5, -2, -3]), tries = 0;
      while (m + b === 0 && tries++ < 20) b = nz(r, -6, 6);
      if (m + b === 0) return null;
      var u = c * m, v = m + b, mono = poly([0, c]);
      return checkQ([[0, c], [b, 1]], m, function () {
        return [
          // con nhân cx với x thành cx², còn số hạng tự do b giữ nguyên: c·m² + b
          err('not-distributed', c * m * m + b, T('Con chỉ nhân {0} với x, còn {1} giữ nguyên. Phải nhân {0} với cả x và {1}. Cách nhanh: tính từng thừa số rồi nhân: {2} · {3}.', 'You multiplied {0} by x only and left {1} as it was. {0} must multiply both x and {1}. Quick way: work out each factor, then multiply: {2} · {3}.', [mono, dec(b, 'vi'), paren(u), paren(v)])),
          err('sum', u + v, T('Con cộng hai giá trị: {0} + ' + paren(v) + '. Đây là tích, phải nhân: {0} · ' + paren(v) + '.', 'You added the two values: {0} + ' + paren(v) + '. This is a product, so multiply: {0} · ' + paren(v) + '.', [paren(u)]))
        ];
      }, CHECK_FB, function (ans) {
        return T('Thay x = {0}: thừa số thứ nhất {1} · ' + paren(m) + ' = {2}, thừa số thứ hai {0} + ' + paren(b) + ' = {3}. Tích: ' + paren(u) + ' · ' + paren(v) + ' = {4}.', 'Put x = {0}: first factor {1} · ' + paren(m) + ' = {2}, second factor {0} + ' + paren(b) + ' = {3}. Product: ' + paren(u) + ' · ' + paren(v) + ' = {4}.', [m, paren(c), u, v, ans]);
      });
    } });

  G.define({ id: 't7-chk-trinom', lesson: PO, skill: 'pop-check', level: 3, num: 'real',
    make: function (r) {
      var a = nz(r, -5, 5), b = nz(r, -4, 4), c = nz(r, -6, 6), n = r.int(1, 3), m = -n, tries = 0;
      while ((m + a === 0 || m * m + b * m + c === 0) && tries++ < 20) { a = nz(r, -5, 5); b = nz(r, -4, 4); c = nz(r, -6, 6); }
      if (m + a === 0 || m * m + b * m + c === 0) return null;
      var u = m + a, w = m * m + b * m + c;
      return checkQ([[a, 1], [c, b, 1]], m, function () {
        return [
          err('square-sign', u * (-n * n + b * m + c), T('Con tính (−{0})² thành −{1}. Bình phương số âm cho số dương: (−{0})² = {1}.', 'You made (−{0})² into −{1}. Squaring a negative number gives a positive one: (−{0})² = {1}.', [n, n * n])),
          err('linear-sign', u * (n * n + b * n + c), T('Con bỏ dấu trừ của x ở hạng tử bậc nhất. Hạng tử đó là {0} · (−{1}).', 'You dropped the minus of x in the linear term. That term is {0} · (−{1}).', [paren(b), n]))
        ];
      }, CHECK_FB, function (ans) {
        return T('Thay x = {0}: thừa số thứ nhất {0} + ' + paren(a) + ' = {1}, thừa số thứ hai ' + substStr([c, b, 1], m) + ' = {2}. Tích: ' + paren(u) + ' · ' + paren(w) + ' = {3}.', 'Put x = {0}: first factor {0} + ' + paren(a) + ' = {1}, second factor ' + substStr([c, b, 1], m) + ' = {2}. Product: ' + paren(u) + ' · ' + paren(w) + ' = {3}.', [m, u, w, ans]);
      });
    } });

  /* =====================================================================
   * data-pie  (m7-data): góc ở tâm của hình quạt, 360° ứng với 100 %
   * ===================================================================== */
  var PD = 'm7-data';
  var PIES = [
    { tvi: 'môn thể thao yêu thích của lớp', ten: 'the favourite sports of the class', xvi: 'bóng đá', xen: 'football' },
    { tvi: 'cách đến trường của học sinh', ten: 'how pupils get to school', xvi: 'đi xe đạp', xen: 'cycling' },
    { tvi: 'loại sách mượn ở thư viện', ten: 'the kinds of books borrowed from the library', xvi: 'truyện tranh', xen: 'comics' },
    { tvi: 'chi tiêu trong tháng của một gia đình', ten: 'a family\'s monthly spending', xvi: 'tiền ăn', xen: 'food' }
  ];
  G.define({ id: 't7-pie-angle', lesson: PD, skill: 'data-pie', level: 1, num: 'real',
    make: function (r) {
      var pct = r.pick([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90]), pie = r.pick(PIES), ans = rd(pct * 3.6);
      return done({
        prompt: T('Trong biểu đồ hình quạt tròn về ' + pie.tvi + ', quạt ' + pie.xvi + ' chiếm {0}%. Góc ở tâm của quạt đó là bao nhiêu độ?', 'In a pie chart about ' + pie.ten + ', the ' + pie.xen + ' sector is {0}% of the whole. What is its centre angle in degrees?', [pct]),
        answer: ans,
        unit: { vi: '°', en: '°' },
        errors: [
          err('percent-as-degree', pct, T('Con lấy luôn {0} làm số đo góc. 100% ứng với 360°, nên {0}% ứng với {0} · 3,6 độ.', 'You used {0} as the angle. 100% is 360°, so {0}% is {0} · 3.6 degrees.', [pct])),
          err('complement', 360 - ans, T('Con tính phần còn lại của hình tròn (360° − góc của quạt). Đề hỏi chính quạt đó.', 'You found the rest of the circle (360° − the sector). The question asks for the sector itself.')),
          err('comma-slip', pct * 36, T('Con nhân với 36 thay vì 3,6. 360° : 100 = 3,6° cho mỗi 1%.', 'You multiplied by 36 instead of 3.6. 360° ÷ 100 = 3.6° for each 1%.'))
        ],
        wrongFeedback: T('Cả hình tròn là 360° ứng với 100%. Mỗi 1% ứng với 3,6°. Nhân tỉ lệ phần trăm với 3,6.', 'The whole circle is 360°, which is 100%. Each 1% is 3.6°. Multiply the percentage by 3.6.'),
        explain: T('1% ứng với 360° : 100 = 3,6°. {0}% ứng với {0} · 3,6 = {1}.', '1% is 360° ÷ 100 = 3.6°. {0}% is {0} · 3.6 = {1}.', [pct, ans])
      });
    } });

  G.define({ id: 't7-pie-pct', lesson: PD, skill: 'data-pie', level: 2, num: 'real',
    make: function (r) {
      var pct = r.int(1, 19) * 5, deg = rd(pct * 3.6), pie = r.pick(PIES);
      return done({
        prompt: T('Trong biểu đồ hình quạt tròn về ' + pie.tvi + ', quạt ' + pie.xvi + ' có góc ở tâm {0}°. Quạt đó chiếm bao nhiêu phần trăm?', 'In a pie chart about ' + pie.ten + ', the ' + pie.xen + ' sector has a centre angle of {0}°. What percentage of the whole is it?', [deg]),
        answer: pct,
        unit: { vi: '%', en: '%' },
        errors: [
          err('degree-as-percent', deg, T('Con lấy luôn số đo góc làm phần trăm. 360° ứng với 100%, không phải 100°.', 'You used the angle as the percentage. 360° is 100%, not 100°.')),
          err('no-hundred', deg / 360, T('Con mới chia {0} : 360 = {1}, đó là một tỉ số. Muốn phần trăm thì nhân thêm 100.', 'You only did {0} ÷ 360 = {1}, which is a fraction of the circle. For a percentage multiply by 100.', [deg, deg / 360])),
          err('complement', 100 - pct, T('Con tính phần còn lại của hình tròn. Đề hỏi phần của chính quạt đó.', 'You found the rest of the circle. The question asks for this sector\'s share.'))
        ],
        wrongFeedback: T('Cả hình tròn là 360° ứng với 100%. Chia số đo góc cho 3,6 để ra phần trăm.', 'The whole circle is 360°, which is 100%. Divide the angle by 3.6 to get the percentage.'),
        explain: T('Mỗi 1% ứng với 3,6°. Số phần trăm: {0} : 3,6 = {1}.', 'Each 1% is 3.6°. The percentage: {0} ÷ 3.6 = {1}.', [deg, pct])
      });
    } });

  G.define({ id: 't7-pie-count', lesson: PD, skill: 'data-pie', level: 3, num: 'real',
    make: function (r) {
      var n = r.pick([20, 24, 25, 30, 36, 40, 45]), c = r.int(2, n - 2), cl = r.pick(['7A', '7B', '7C']), pie = r.pick(PIES.slice(0, 3));
      var pct = c * 100 / n, ans = rd(c * 360 / n);
      var like = { vi: ['thích bóng đá', 'đi xe đạp đến trường', 'mượn truyện tranh'], en: ['like football', 'cycle to school', 'borrow comics'] };
      var idx = PIES.indexOf(pie), what = { vi: ['bóng đá', 'đi xe đạp', 'truyện tranh'][idx], en: ['football', 'cycling', 'comics'][idx] };
      return done({
        prompt: T('Lớp {0} có {1} bạn, trong đó {2} bạn ' + like.vi[idx] + '. Vẽ biểu đồ hình quạt tròn thì góc ở tâm của quạt "' + what.vi + '" là bao nhiêu độ?', 'Class {0} has {1} students, and {2} of them ' + like.en[idx] + '. In a pie chart, what is the centre angle of the "' + what.en + '" sector?', [cl, n, c]),
        answer: ans,
        unit: { vi: '°', en: '°' },
        errors: [
          err('percent-as-degree', pct, T('Con mới tìm phần trăm: {0} : {1} · 100 = {2}%. Còn phải đổi sang độ: nhân với 3,6.', 'You only found the percentage: {0} ÷ {1} · 100 = {2}%. Now turn it into degrees: multiply by 3.6.', [c, n, pct])),
          err('count-as-percent', c * 3.6, T('Con lấy số bạn ({0}) nhân 3,6. Phải lấy tỉ lệ phần trăm của số bạn đó trong cả lớp.', 'You multiplied the number of students ({0}) by 3.6. Use the percentage of the whole class instead.', [c])),
          err('count-as-degree', c, T('Con lấy luôn số bạn làm số đo góc. Cả lớp {0} bạn ứng với 360°.', 'You used the number of students as the angle. The whole class of {0} is 360°.', [n]))
        ],
        wrongFeedback: T('Cả lớp ứng với 360°. Góc của quạt = số bạn : tổng số bạn · 360°.', 'The whole class is 360°. The sector angle = students ÷ total students · 360°.'),
        explain: T('Quạt này chiếm {0} : {1} của cả lớp. Góc ở tâm: {0} : {1} · 360 = {2}.', 'This sector is {0} ÷ {1} of the class. Centre angle: {0} ÷ {1} · 360 = {2}.', [c, n, ans])
      });
    } });

  /* =====================================================================
   * prob-value  (m7-probability): xác suất khi các kết quả đồng khả năng, đáp số thập phân
   * ===================================================================== */
  var PB = 'm7-probability';
  var COLORS = [['đỏ', 'red'], ['xanh', 'blue'], ['vàng', 'yellow'], ['trắng', 'white']];
  var DECIMAL_FB = T('Xác suất = số kết quả thuận lợi : tổng số kết quả (các kết quả như nhau). Rồi viết thành số thập phân.', 'Probability = favourable outcomes ÷ all outcomes (all equally likely). Then write it as a decimal.');

  G.define({ id: 't7-pb-balls', lesson: PB, skill: 'prob-value', level: 1, num: 'real',
    make: function (r) {
      var tot = r.pick([4, 5, 8, 10, 20, 25]), a = r.int(1, tot - 1), b = tot - a;
      var i = r.int(0, COLORS.length - 1), j = r.int(0, COLORS.length - 2), who = r.int(0, 1);
      if (j >= i) j++;
      var c1 = COLORS[i], c2 = COLORS[j], mine = who ? b : a, other = who ? a : b, cw = who ? c2 : c1, ans = rd(mine / tot);
      return done({
        prompt: T('Hộp có {0} bi ' + c1[0] + ' và {1} bi ' + c2[0] + ', cùng kích thước và khối lượng. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi ' + cw[0] + ' là bao nhiêu? Viết dưới dạng số thập phân.', 'A box has {0} ' + c1[1] + ' balls and {1} ' + c2[1] + ' balls of the same size and weight. Pick 1 ball at random. What is the probability of picking a ' + cw[1] + ' ball? Write it as a decimal.', [a, b]),
        answer: ans,
        errors: [
          err('ratio-not-prob', mine / other, T('Con chia số bi ' + cw[0] + ' cho số bi còn lại ({0} : {1}). Phải chia cho **tất cả** các bi: {0} : {2}.', 'You divided by the other balls only ({0} ÷ {1}). Divide by **all** the balls: {0} ÷ {2}.', [mine, other, tot])),
          err('complement', other / tot, T('Con tính xác suất của màu còn lại. Đề hỏi bi ' + cw[0] + ': {0} : {1}.', 'You found the probability of the other colour. The question asks for ' + cw[1] + ': {0} ÷ {1}.', [mine, tot])),
          err('count', mine, T('Con lấy luôn số bi ' + cw[0] + '. Xác suất là {0} chia cho tổng số bi ({1}).', 'You gave the number of ' + cw[1] + ' balls. The probability is {0} divided by the total ({1}).', [mine, tot]))
        ],
        wrongFeedback: DECIMAL_FB,
        explain: T('Có {0} + {1} = {2} bi, các bi như nhau. Có {3} bi ' + cw[0] + ', nên xác suất là {3} : {2} = {4}.', 'There are {0} + {1} = {2} balls, all equally likely. {3} of them are ' + cw[1] + ', so the probability is {3} ÷ {2} = {4}.', [a, b, tot, mine, ans])
      });
    } });

  var EVENTS = ['even', 'mult', 'greater', 'less'];
  G.define({ id: 't7-pb-cards', lesson: PB, skill: 'prob-value', level: 2, num: 'real',
    make: function (r) {
      var N = r.pick([20, 25, 40, 50]), ev = r.pick(EVENTS), cnt, evVi, evEn;
      if (ev === 'even') { cnt = Math.floor(N / 2); evVi = 'số chẵn'; evEn = 'an even number'; }
      else if (ev === 'mult') { var k = r.pick([3, 4, 5]); cnt = Math.floor(N / k); evVi = 'số chia hết cho ' + k; evEn = 'a multiple of ' + k; }
      else if (ev === 'greater') { var g = r.int(5, N - 5); cnt = N - g; evVi = 'số lớn hơn ' + g; evEn = 'a number greater than ' + g; }
      else { var s = r.int(6, N - 4); cnt = s - 1; evVi = 'số nhỏ hơn ' + s; evEn = 'a number less than ' + s; }
      var ans = rd(cnt / N);
      return done({
        prompt: T('Rút ngẫu nhiên một thẻ trong {0} thẻ ghi số từ 1 đến {0}. Xác suất thẻ rút được ghi ' + evVi + ' là bao nhiêu? Viết dưới dạng số thập phân.', 'A card is drawn at random from {0} cards numbered 1 to {0}. What is the probability that it shows ' + evEn + '? Write it as a decimal.', [N]),
        answer: ans,
        errors: [
          err('count', cnt, T('Con lấy luôn số thẻ thuận lợi ({0}). Xác suất là {0} chia cho tổng số thẻ ({1}).', 'You gave the number of favourable cards ({0}). The probability is {0} divided by the total ({1}).', [cnt, N])),
          err('ratio-not-prob', cnt / (N - cnt), T('Con chia cho số thẻ không thuận lợi ({0} : {1}). Phải chia cho **tất cả** {2} thẻ.', 'You divided by the unfavourable cards ({0} ÷ {1}). Divide by **all** {2} cards.', [cnt, N - cnt, N])),
          err('complement', (N - cnt) / N, T('Con tính xác suất của biến cố ngược lại. Đề hỏi: ' + evVi + '.', 'You found the probability of the opposite event. The question asks for: ' + evEn + '.'))
        ],
        wrongFeedback: DECIMAL_FB,
        explain: T('Có {0} thẻ giống nhau, chỉ khác số. Có {1} thẻ ghi ' + evVi + '. Xác suất: {1} : {0} = {2}.', 'There are {0} cards, the same except for the number. {1} of them show ' + evEn + '. Probability: {1} ÷ {0} = {2}.', [N, cnt, ans])
      });
    } });

  G.define({ id: 't7-pb-colours', lesson: PB, skill: 'prob-value', level: 3, num: 'real',
    make: function (r) {
      var tot = r.pick([8, 10, 20, 25]), a = r.int(1, tot - 2), b = r.int(1, tot - a - 1), c = tot - a - b;
      var cn = [a, b, c], i0 = r.int(0, COLORS.length - 1), idx = [i0, (i0 + 1) % 4, (i0 + 2) % 4];
      var col = idx.map(function (i) { return COLORS[i]; }), mode = r.int(0, 1), w = r.int(0, 2), cnt, askVi, askEn;
      // one-colour: con chỉ đếm một trong hai màu thuận lợi. Kiểu "không phải màu w" thì hai màu thuận lợi là hai màu còn lại
      // (nếu lấy cn[w] thì trùng biến cố ngược, đã có lỗi complement).
      var one, oneFb, o1 = (w + 1) % 3, o2 = (w + 2) % 3;
      if (mode === 0) {
        cnt = tot - cn[w]; askVi = 'bi không phải màu ' + col[w][0]; askEn = 'a ball that is not ' + col[w][1]; one = o1;
        oneFb = T('Con mới đếm bi ' + col[o1][0] + ' ({0} bi). Bi không phải màu ' + col[w][0] + ' gồm cả bi ' + col[o1][0] + ' và bi ' + col[o2][0] + ': {1} bi, rồi chia cho {2}.', 'You only counted the ' + col[o1][1] + ' balls ({0}). Balls that are not ' + col[w][1] + ' are the ' + col[o1][1] + ' and the ' + col[o2][1] + ' ones: {1} balls, then divide by {2}.', [cn[o1], cnt, tot]);
      } else {
        var w2 = o1; cnt = cn[w] + cn[w2]; askVi = 'bi ' + col[w][0] + ' hoặc bi ' + col[w2][0]; askEn = 'a ball that is ' + col[w][1] + ' or ' + col[w2][1]; one = w;
        oneFb = T('Con mới đếm bi ' + col[w][0] + ' ({0} bi). Phải đếm cả bi ' + col[w][0] + ' và bi ' + col[w2][0] + ': {1} bi, rồi chia cho {2}.', 'You only counted the ' + col[w][1] + ' balls ({0}). Count both the ' + col[w][1] + ' and the ' + col[w2][1] + ' ones: {1} balls, then divide by {2}.', [cn[w], cnt, tot]);
      }
      var ans = rd(cnt / tot);
      return done({
        prompt: T('Hộp có {0} bi ' + col[0][0] + ', {1} bi ' + col[1][0] + ' và {2} bi ' + col[2][0] + ', cùng kích thước và khối lượng. Lấy ngẫu nhiên 1 bi. Tính xác suất lấy được ' + askVi + '. Viết dưới dạng số thập phân.', 'A box has {0} ' + col[0][1] + ', {1} ' + col[1][1] + ' and {2} ' + col[2][1] + ' balls of the same size and weight. Pick 1 ball at random. What is the probability of picking ' + askEn + '? Write it as a decimal.', cn),
        answer: ans,
        errors: [
          err('one-colour', cn[one] / tot, oneFb),
          err('complement', (tot - cnt) / tot, T('Con tính xác suất của biến cố ngược lại. Đề hỏi ' + askVi + ': có {0} bi thuận lợi.', 'You found the probability of the opposite event. The question asks for ' + askEn + ': {0} favourable balls.', [cnt])),
          err('count', cnt, T('Con lấy luôn số bi thuận lợi ({0}). Xác suất là {0} chia cho tổng số bi ({1}).', 'You gave the number of favourable balls ({0}). The probability is {0} divided by the total ({1}).', [cnt, tot]))
        ],
        wrongFeedback: DECIMAL_FB,
        explain: T('Tổng số bi: {0} + {1} + {2} = {3}. Số bi thuận lợi (' + askVi + '): {4}. Xác suất: {4} : {3} = {5}.', 'Total balls: {0} + {1} + {2} = {3}. Favourable balls (' + askEn + '): {4}. Probability: {4} ÷ {3} = {5}.', [a, b, c, tot, cnt, ans])
      });
    } });
})(typeof window !== 'undefined' ? window : globalThis);
