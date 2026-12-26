/* [Gemini] c8-fertilizers/npk-reader. Bản 3: ba trò đoán trước rồi mới thấy kết quả (đọc nhãn, chọn phép tính, so hai bao).
 * Chỉ tính lần đoán đầu của mỗi câu. Các nhãn và khối lượng là số giả sử.
 * No state may show 20% or 10 kg: c8fe-p4 asks for 50 kg x 20%. No state may show the bags of c8fe-p2 or c8fe-a2. */
(function (root) {
  'use strict';
  var KL = root.KL, NEED = 4, NB = '\u00a0';
  var NAMES = ['N', 'P₂O₅', 'K₂O'], COLOR = ['#22c55e', '#f59e0b', '#8b5cf6'];

  function nutrientKg(bagKg, pct) { return Math.round(bagKg * pct) / 100; }
  function bagBreakdown(bagKg, nPct, pPct, kPct) {
    var nKg = nutrientKg(bagKg, nPct), pKg = nutrientKg(bagKg, pPct), kKg = nutrientKg(bagKg, kPct);
    return { nKg: nKg, pKg: pKg, kKg: kKg, otherKg: Math.round((bagKg - nKg - pKg - kKg) * 100) / 100 };
  }
  function split(blend) { return blend.split('-').map(Number); }
  function vi(n) { return String(n).replace('.', ','); }
  function q(v, e) { return { vi: v, en: e }; }
  /** the same sentence in both languages with its numbers: {0}, {1} ... ; a number and its kg never part in Vietnamese */
  function fill(v, e, list) {
    function put(s, f) { return s.replace(/\{(\d)\}/g, function (_, i) { return f(list[i]); }); }
    return q(put(v, vi).replace(/(\d) kg/g, '$1' + NB + 'kg'), put(e, String));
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

  /* ---------- game 1: which of three equally heavy bags? order = the bags from left to right ---------- */
  var LABEL = [
    { id: 'most-k', name: q('Nhiều kali', 'Most potassium'), order: ['14-28-7', '7-14-28', '28-7-14'], result: '7-14-28', on: [2],
      say: q('Ba bao nặng bằng nhau. Bao nào có nhiều K₂O nhất?', 'Three bags weigh the same. Which one has the most K₂O?'),
      why: q('K₂O là số thứ ba. Ở bao này số thứ ba là 28.', 'K₂O is the third number. On this bag it is 28.') },
    { id: 'most-n', name: q('Nhiều đạm', 'Most nitrogen'), order: ['24-6-12', '12-24-6', '6-12-24'], result: '24-6-12', on: [0],
      say: q('Ba bao nặng bằng nhau. Bao nào có nhiều N nhất?', 'Three bags weigh the same. Which one has the most N?'),
      why: q('N là số thứ nhất. Ở bao này số thứ nhất là 24.', 'N is the first number. On this bag it is 24.') },
    { id: 'no-p', name: q('Không thêm lân', 'No phosphate'), order: ['18-0-22', '0-18-22', '22-18-0'], result: '18-0-22', on: [1],
      say: q('Đất đã thừa P. Bao nào không đưa thêm P vào đất?', 'The soil already has too much P. Which bag adds no P?'),
      why: q('Số ở giữa là 0, nên bao này không có lân.', 'The middle number is 0, so this bag has no phosphate.') },
    { id: 'double', name: q('Lân gấp đôi đạm', 'Double phosphate'), order: ['16-8-8', '8-8-16', '8-16-8'], result: '8-16-8', on: [0, 1],
      say: q('Bao nào có % P₂O₅ gấp đôi % N?', 'On which bag is the % of P₂O₅ double the % of N?'),
      why: q('Số giữa là 16, số đầu là 8, mà 16 = 2 × 8.', 'The middle number is 16 and the first is 8, and 16 = 2 × 8.') },
    { id: 'total', name: q('Tổng ba chất', 'All three together'), order: ['12-12-17', '30-4-4', '14-14-14'], result: '14-14-14', on: [0, 1, 2],
      say: q('Bao nào có tổng phần trăm N, P₂O₅ và K₂O lớn nhất?', 'Which bag has the largest total percentage of N, P₂O₅ and K₂O?'),
      why: q('Ba tổng là 41%, 38% và 42%. Một số lớn chưa chắc cho tổng lớn.', 'The totals are 41%, 38% and 42%. One big number need not give a big total.') },
    { id: 'low-n', name: q('Ít đạm, nhiều kali', 'Low N, high K₂O'), order: ['24-5-9', '5-9-24', '9-24-5'], result: '5-9-24', on: [0, 2],
      say: q('Người trồng cần ít N nhất và nhiều K₂O nhất. Chọn bao nào?', 'A grower needs the least N and the most K₂O. Which bag?'),
      why: q('Số đầu nhỏ nhất là 5, số cuối lớn nhất là 24, cùng ở một bao.', 'The smallest first number, 5, and the largest last number, 24, are on the same bag.') }
  ];

  /* ---------- game 2: which calculation? total kg of fertilizer, pct of it, part = the kilograms that pct stands for ---------- */
  var SETUP = [
    { id: 'k-bag', name: q('K₂O trong bao', 'K₂O in a bag'), blend: '16-16-8', total: 50, pct: 8, what: 'K₂O', order: ['50 × 8%', '50 × 16%', '50 × 40%'], result: '50 × 8%',
      say: fill('Bao {0} kg ghi 16-16-8. Tính khối lượng K₂O bằng phép nào?', 'A {0} kg bag says 16-16-8. How do you find the mass of K₂O?', [50]),
      why: fill('K₂O là số thứ ba, 8%. Cả bao {0} kg nên có {1} kg K₂O.', 'K₂O is the third number, 8%. The whole bag is {0} kg, so it has {1} kg of K₂O.', [50, 4]) },
    { id: 'part', name: q('Chỉ rải một phần', 'Only some spread'), blend: '30-6-9', total: 4, pct: 30, what: 'N', order: ['25 × 30%', '30 : 4', '4 × 30%'], result: '4 × 30%',
      say: fill('Từ bao {0} kg ghi 30-6-9, người ta mới rải {1} kg phân. Tính khối lượng N đã rải bằng phép nào?', 'From a {0} kg bag that says 30-6-9, only {1} kg has been spread. How do you find the mass of N spread?', [25, 4]),
      why: fill('Chỉ {0} kg phân ra ruộng, nên lấy 30% của {0} kg, được {1} kg N.', 'Only {0} kg reached the field, so take 30% of {0} kg, which is {1} kg of N.', [4, 1.2]) },
    { id: 'back', name: q('Cần bao nhiêu phân', 'How much to use'), blend: '12-12-17', total: 25, pct: 12, what: 'N', unknown: true, order: ['3 × 12%', '12 : 3', '3 : 12%'], result: '3 : 12%',
      say: fill('Ruộng cần {0} kg N. Phân ghi 12-12-17. Tính khối lượng phân bằng phép nào?', 'A field needs {0} kg of N. The fertilizer says 12-12-17. How do you find the mass of fertilizer?', [3]),
      why: fill('{0} kg chỉ là 12% của khối lượng phân, nên phân phải nặng hơn nhiều: {1} kg.', '{0} kg is only 12% of the fertilizer, so the fertilizer must weigh much more: {1} kg.', [3, 25]) },
    { id: 'small', name: q('Gói nhỏ', 'A small pack'), blend: '14-8-6', total: 5, pct: 14, what: 'N', order: ['5 × 28%', '5 × 14%', '14 : 5'], result: '5 × 14%',
      say: fill('Gói {0} kg ghi 14-8-6. Tính khối lượng N bằng phép nào?', 'A {0} kg pack says 14-8-6. How do you find the mass of N?', [5]),
      why: fill('N chỉ là số thứ nhất, 14%. Gói {0} kg có {1} kg N.', 'N is only the first number, 14%. A {0} kg pack has {1} kg of N.', [5, 0.7]) },
    { id: 'rest', name: q('Phần còn lại', 'The rest'), blend: '16-16-8', total: 50, pct: 60, what: '…', order: ['50 − 40', '50 × 60%', '50 × 40%'], result: '50 × 60%',
      say: fill('Bao {0} kg ghi 16-16-8. Phần không tính vào ba số ấy nặng bao nhiêu? Chọn phép tính.', 'A {0} kg bag says 16-16-8. How heavy is the part those three numbers do not count? Pick the calculation.', [50]),
      why: fill('Ba số cộng lại là 40%, còn 60%. Phần ấy nặng {0} kg, gồm các chất khác đi kèm.', 'The three numbers add up to 40%, which leaves 60%. That part weighs {0} kg and is other matter in the fertilizer.', [30]) },
    { id: 'p-bag', name: q('P₂O₅ trong bao', 'P₂O₅ in a bag'), blend: '12-8-16', total: 25, pct: 8, what: 'P₂O₅', order: ['25 × 8%', '25 × 12%', '8 : 25'], result: '25 × 8%',
      say: fill('Bao {0} kg ghi 12-8-16. Tính khối lượng P₂O₅ bằng phép nào?', 'A {0} kg bag says 12-8-16. How do you find the mass of P₂O₅?', [25]),
      why: fill('P₂O₅ là số ở giữa, 8%. Bao {0} kg có {1} kg, tính theo P₂O₅.', 'P₂O₅ is the middle number, 8%. A {0} kg bag has {1} kg, counted as P₂O₅.', [25, 2]) }
  ];

  /* ---------- game 3: two bags; at = which number of the label, by = kilograms or percent ---------- */
  var TWO = [
    { id: 'k-kg', name: q('Kali trong bao to', 'K₂O in a big bag'), a: [50, '16-16-8'], b: [25, '12-12-17'], at: 2, by: 'kg', order: ['same', 'a', 'b'],
      tip: q('Bao A nặng gấp đôi, nhưng % K₂O của bao B hơn gấp đôi.', 'Bag A is twice as heavy, but the % of K₂O on bag B is more than double.') },
    { id: 'pct', name: q('Phần trăm đạm', 'Percent of N'), a: [25, '16-16-8'], b: [50, '16-16-8'], at: 0, by: '%', order: ['same', 'b', 'a'],
      tip: q('Bao to hay nhỏ, cùng một loại phân thì phần trăm không đổi.', 'In a big or a small bag, the same fertilizer keeps the same percentage.') },
    { id: 'kg', name: q('Ki-lô-gam đạm', 'Kilograms of N'), a: [25, '16-16-8'], b: [50, '16-16-8'], at: 0, by: 'kg', order: ['b', 'same', 'a'],
      tip: q('Phần trăm bằng nhau, nhưng bao B nặng gấp đôi.', 'The percentages are equal, but bag B is twice as heavy.') },
    { id: 'p-kg', name: q('Lân trong bao nhỏ', 'P₂O₅ in a small bag'), a: [25, '16-8-16'], b: [5, '8-30-8'], at: 1, by: 'kg', order: ['same', 'a', 'b'],
      tip: q('30% nghe lớn, nhưng chỉ là 30% của một bao rất nhẹ.', '30% sounds like a lot, but it is 30% of a very light bag.') },
    { id: 'tie', name: q('Bao nhẹ, bao nặng', 'Light and heavy'), a: [8, '30-6-9'], b: [20, '12-12-17'], at: 0, by: 'kg', order: ['a', 'same', 'b'],
      tip: q('Bao nhẹ mà đậm đặc có thể bằng bao nặng mà loãng.', 'A light, strong bag can equal a heavy, weak one.') },
    { id: 'k-pct', name: q('Phần trăm kali', 'Percent of K₂O'), a: [5, '8-8-30'], b: [50, '16-16-8'], at: 2, by: '%', order: ['b', 'same', 'a'],
      tip: q('Hỏi phần trăm thì chỉ cần đọc nhãn, chưa cần khối lượng bao.', 'For a percentage, just read the label; the mass of the bag is not needed.') }
  ];
  TWO.forEach(function (c) {
    var U = c.by === '%' ? '%' : ' kg', n = NAMES[c.at];
    c.val = [c.a, c.b].map(function (b) { var p = split(b[1])[c.at]; return c.by === '%' ? p : nutrientKg(b[0], p); });
    c.result = c.val[0] === c.val[1] ? 'same' : c.val[0] > c.val[1] ? 'a' : 'b';
    c.say = c.by === '%' ? fill('Bao A {0} kg ghi ' + c.a[1] + '. Bao B {1} kg ghi ' + c.b[1] + '. Bao nào có phần trăm ' + n + ' cao hơn?', 'Bag A is {0} kg and says ' + c.a[1] + '. Bag B is {1} kg and says ' + c.b[1] + '. Which has the higher percentage of ' + n + '?', [c.a[0], c.b[0]])
      : fill('Bao A {0} kg ghi ' + c.a[1] + '. Bao B {1} kg ghi ' + c.b[1] + '. Bao nào có nhiều ki-lô-gam ' + n + ' hơn?', 'Bag A is {0} kg and says ' + c.a[1] + '. Bag B is {1} kg and says ' + c.b[1] + '. Which has more kilograms of ' + n + '?', [c.a[0], c.b[0]]);
    c.why = fill('Bao A {0}' + U + ', bao B {1}' + U + ' ' + n + '. ' + c.tip.vi, 'Bag A has {0}' + U + ' and bag B {1}' + U + ' ' + n + '. ' + c.tip.en, c.val);
  });

  /* ---------- pictures ---------- */
  function text(x, y, v, e, size, color) { return KL.svg.t(x, y, v, e, { size: size || 23, weight: 800, fill: color || '#0f172a' }); }
  function num(x, y, n, unit, color, pre) { pre = pre || ''; return text(x, y, pre + vi(n) + unit, pre + n + unit, 23, color); }
  var BACK = '<rect width="400" height="262" rx="16" fill="#f8fafc"/>';
  function sack(x, y, w, h, thick) {
    return '<path d="M' + (x + 12) + ',' + (y - 9) + 'H' + (x + w - 12) + 'L' + (x + w - 6) + ',' + y + 'H' + (x + 6) + 'Z" fill="#15803d"/>' +
      '<rect class="' + (thick ? 'pick' : 'bag') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="' + (thick ? 6 : 2.5) + '"/>';
  }
  /** After the guess each bag shows three columns, 4 units high for each 1%; the numbers asked about are the full-colour ones. */
  function drawLabel(c, open) {
    return BACK + c.order.map(function (b, i) {
      var x = 10 + 130 * i, s = sack(x, 20, 120, 56, open && b === c.result) + text(x + 60, 55, b, b, 21, '#14532d');
      if (!open) return s + text(x + 60, 170, '?', '?', 34, '#64748b');
      return s + split(b).map(function (v, k) {
        var cx = x + 24 + 36 * k;
        return (v ? '<rect class="col" data-v="' + v + '" x="' + (cx - 13) + '" y="' + (222 - 4 * v) + '" width="26" height="' + 4 * v + '" fill="' + (c.on.indexOf(k) < 0 ? '#cbd5e1' : COLOR[k]) + '"/>' : '') + text(cx, 248, 'NPK'[k], 'NPK'[k], 22);
      }).join('');
    }).join('');
  }
  /** The long bar is all the fertilizer, 2.2 units for each 1%; the coloured part appears after the guess. */
  function drawSetup(c, open) {
    var k = NAMES.indexOf(c.what), part = nutrientKg(c.total, c.pct), hide = c.unknown && !open;
    return BACK + sack(12, 46, 122, 170) + text(73, 92, 'NPK', 'NPK', 23, '#15803d') + text(73, 134, c.blend, c.blend, 21, '#14532d') +
      '<rect class="all" x="158" y="104" width="220" height="46" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
      (open ? '<rect class="part" data-kg="' + part + '" x="158" y="104" width="' + (2.2 * c.pct).toFixed(1) + '" height="46" fill="' + (k < 0 ? '#94a3b8' : COLOR[k]) + '"/>' : '') +
      (c.unknown ? num(268, 72, part, ' kg N') : open ? num(268, 72, part, ' kg' + (k < 0 ? '' : ' ' + c.what)) : text(268, 72, '? kg', '? kg')) +
      (hide ? text(268, 184, 'Tất cả: ? kg', 'In all: ? kg', 23, '#475569') : text(268, 184, 'Tất cả: ' + c.total + ' kg', 'In all: ' + c.total + ' kg', 23, '#475569'));
  }
  function drawTwo(c, open) {
    var top = Math.max(c.val[0], c.val[1]);
    return BACK + [['A', c.a, 28], ['B', c.b, 216]].map(function (r, i) {
      var x = r[2], m = x + 78;
      return sack(x, 20, 156, 126) + text(m, 48, 'Bao ' + r[0], 'Bag ' + r[0], 23, '#15803d') + text(m, 103, r[1][1], r[1][1], 23, '#14532d') + text(m, 136, r[1][0] + ' kg', r[1][0] + ' kg', 23, '#166534') +
        (open ? '<rect class="amount" data-v="' + c.val[i] + '" x="' + x + '" y="166" width="' + (156 * c.val[i] / top).toFixed(1) + '" height="30" fill="' + COLOR[c.at] + '"/>' + num(m, 230, c.val[i], (c.by === '%' ? '%' : ' kg') + ' ' + NAMES[c.at]) : text(m, 206, '?', '?', 34, '#64748b'));
    }).join('');
  }

  function same(list) { var o = {}; list.forEach(function (c) { c.order.forEach(function (s) { o[s] = q(s, s); }); }); return o; }
  var GAMES = {
    label: { task: 't-16168', list: LABEL, draw: drawLabel, tab: q('Chọn bao', 'Pick a bag'), pickCase: q('Người trồng cần gì?', 'What does the grower need?'), labels: same(LABEL), name: q('Bao ', 'Bag '),
      alt: q('Ba bao phân có nhãn ba số; đoán xong mới hiện các cột N, P, K của từng bao', 'Three bags with three-number labels; the N, P, K columns of each bag show only after the guess') },
    setup: { task: 't-highk', list: SETUP, draw: drawSetup, tab: q('Chọn phép tính', 'Pick the calculation'), pickCase: q('Con cần tính gì?', 'What do you need to find?'), labels: same(SETUP), name: q('Phép tính ', 'Calculation '),
      alt: q('Một bao phân và thanh dài chỉ cả phần phân; đoán xong mới tô phần cần tính', 'A bag and a long bar for all the fertilizer; the part asked for is coloured only after the guess') },
    two: { task: 't-25kg', list: TWO, draw: drawTwo, tab: q('So hai bao', 'Compare two bags'), pickCase: q('So chất nào?', 'Compare what?'), name: q('', ''),
      labels: { a: q('Bao A hơn', 'Bag A'), b: q('Bao B hơn', 'Bag B'), same: q('Bằng nhau', 'Equal') },
      alt: q('Hai bao phân A và B có nhãn và khối lượng; đoán xong mới hiện hai thanh để so', 'Bags A and B with labels and masses; the two bars to compare show only after the guess') }
  };

  function npkReader(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-fertilizers-w', '.c8fe .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8fe .wk-seg{flex-wrap:wrap}.c8fe .wk-seg button{min-height:46px;min-width:48px}.c8fe .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8fe'), redraw = [], mode = 'label';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.labels[c.result]; return q(g.name.vi + l.vi + '. ' + c.why.vi, g.name.en + l.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, 262, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
          return { pressed: st.at === i, mark: m, label: q(c.name.vi + t, c.name.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(c.say)); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  npkReader.model = { nutrientKg: nutrientKg, bagBreakdown: bagBreakdown, marks: marks, LABEL: LABEL, SETUP: SETUP, TWO: TWO, NEED: NEED };
  KL.registerWidget('c8-fertilizers/npk-reader', npkReader);
})(typeof window === 'undefined' ? globalThis : window);
