/* Widget for c8-stoichiometry: guess first, then see. Game 1: moles of product from the equation. Game 2: which reactant runs out first?
 * Game 3: does the balance show less than theory, the same, or more? Only the first guess of each case counts.
 * All amounts are made up; standard conditions 25 °C, 1 bar as in the KHTN 8 book. */
(function (root) {
  'use strict';
  var KL = root.KL;
  var V_MOL = 24.79;   // litres of gas per mole at 25 °C, 1 bar
  var NEED = 4;

  /* ---------- calculations ---------- */
  function round(x, k) { return Math.round(x * k) / k; }
  function toMol(q, unit, M) {
    var val = Number(q);
    if (!(val >= 0)) return 0;
    if (unit === 'mol') return round(val, 10000);
    if (unit === 'L') return round(val / V_MOL, 10000);
    return M > 0 ? round(val / Number(M), 10000) : 0;
  }
  function byRatio(nA, a, b) { return a > 0 ? round(Number(nA) * Number(b) / Number(a), 10000) : 0; }
  function fromMol(n, unit, M) {
    if (unit === 'L') return round(Number(n) * V_MOL, 1000);
    if (unit === 'g') return round(Number(n) * Number(M), 1000);
    return round(Number(n), 10000);
  }
  function yieldPct(actual, theory) { return Number(theory) > 0 ? round(Number(actual) / Number(theory) * 100, 100) : 0; }
  function actualAmount(theory, H) { return round(Number(theory) * (Number(H) / 100), 1000); }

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

  /** the same number written in both languages */
  function n2(x) { var s = String(round(x, 1000)); return { vi: s.replace('.', ','), en: s }; }
  /** no-break space between a number and its unit */
  function tie(o) { function f(s) { return s.replace(/(\d) (?=(?:mol|g)(?![\wÀ-ỹ]))/g, '$1\u00a0'); } return { vi: f(o.vi), en: f(o.en) }; }

  /* ---------- game 1: n mol of a (coefficient ca) gives how many mol of b (coefficient cb)? opts = less, equal, more than n ---------- */
  var RATIOS = [
    { id: 'iron', name: { vi: 'Luyện sắt', en: 'Making iron' }, eq: 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O', a: 'Fe₂O₃', ca: 1, b: 'Fe', cb: 2, n: 0.3, opts: { less: 0.15, equal: 0.3, more: 0.6 }, result: 'more', order: ['more', 'less', 'equal'] },
    { id: 'ammonia', name: { vi: 'Làm ammonia', en: 'Making ammonia' }, eq: 'N₂ + 3H₂ → 2NH₃', a: 'H₂', ca: 3, b: 'NH₃', cb: 2, n: 0.6, opts: { less: 0.4, equal: 0.6, more: 0.9 }, result: 'less', order: ['equal', 'more', 'less'] },
    { id: 'coal', name: { vi: 'Đốt than', en: 'Burning coal' }, eq: 'C + O₂ → CO₂', a: 'C', ca: 1, b: 'CO₂', cb: 1, n: 0.7, opts: { less: 0.35, equal: 0.7, more: 1.4 }, result: 'equal', order: ['more', 'less', 'equal'] },
    { id: 'methane', name: { vi: 'Methane cháy', en: 'Burning methane' }, eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', a: 'CH₄', ca: 1, b: 'H₂O', cb: 2, n: 0.4, opts: { less: 0.2, equal: 0.4, more: 0.8 }, result: 'more', order: ['less', 'more', 'equal'] },
    { id: 'zinc', name: { vi: 'Kẽm và acid', en: 'Zinc and acid' }, eq: 'Zn + 2HCl → ZnCl₂ + H₂', a: 'HCl', ca: 2, b: 'H₂', cb: 1, n: 0.8, opts: { less: 0.4, equal: 0.8, more: 1.6 }, result: 'less', order: ['equal', 'less', 'more'] },
    { id: 'copper', name: { vi: 'Đồng hoá đen', en: 'Copper turns black' }, eq: '2Cu + O₂ → 2CuO', a: 'Cu', ca: 2, b: 'CuO', cb: 2, n: 0.5, opts: { less: 0.25, equal: 0.5, more: 1 }, result: 'equal', order: ['equal', 'more', 'less'] }
  ];

  /* ---------- game 2: na mol of a and nb mol of b are mixed ---------- */
  var MIXES = [
    { id: 'water', eq: '2H₂ + O₂ → 2H₂O', a: 'H₂', ca: 2, na: 3, b: 'O₂', cb: 1, nb: 2, result: 'a', order: ['both', 'a', 'b'] },
    { id: 'cucl2', eq: 'Cu + Cl₂ → CuCl₂', a: 'Cu', ca: 1, na: 0.4, b: 'Cl₂', cb: 1, nb: 0.4, result: 'both', order: ['both', 'b', 'a'] },
    { id: 'furnace', eq: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', a: 'Fe₂O₃', ca: 1, na: 0.5, b: 'CO', cb: 3, nb: 1.2, result: 'b', order: ['b', 'a', 'both'] },
    { id: 'gas', eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O', a: 'CH₄', ca: 1, na: 2, b: 'O₂', cb: 2, nb: 4, result: 'both', order: ['a', 'b', 'both'] },
    { id: 'alcl3', eq: '2Al + 3Cl₂ → 2AlCl₃', a: 'Al', ca: 2, na: 0.4, b: 'Cl₂', cb: 3, nb: 0.9, result: 'a', order: ['b', 'both', 'a'] },
    { id: 'nh3', eq: 'N₂ + 3H₂ → 2NH₃', a: 'N₂', ca: 1, na: 1, b: 'H₂', cb: 3, nb: 2, result: 'b', order: ['a', 'b', 'both'] }
  ];

  /* ---------- game 3: theory says THEORY grams of dry solid ---------- */
  var THEORY = 20;
  var WEIGH = [
    { id: 'stuck', name: { vi: 'Dính giấy lọc', en: 'Stuck on paper' }, kind: { vi: 'Lúc lọc, một ít chất rắn dính lại trên giấy lọc.', en: 'While filtering, a little solid stays on the filter paper.' }, result: 'less', got: 17, order: ['equal', 'less', 'more'],
      why: { vi: 'Phần dính lại cũng là sản phẩm nhưng không được đem cân.', en: 'What stays behind is product too, but it never reaches the balance.' } },
    { id: 'wet', name: { vi: 'Còn ướt', en: 'Still wet' }, kind: { vi: 'Chất rắn thu đủ, nhưng đem cân khi còn ướt.', en: 'All the solid is collected, but it is weighed while still wet.' }, result: 'more', got: 23, order: ['less', 'more', 'equal'],
      why: { vi: 'Số cân có cả nước. Phải sấy khô rồi cân lại.', en: 'The reading includes water. Dry it and weigh it again.' } },
    { id: 'extra', name: { vi: 'Lấy dư một chất', en: 'One in excess' }, kind: { vi: 'Thầy cô lấy dư gấp đôi một chất tan, chất kia phản ứng hết. Chất rắn được rửa sạch, sấy khô, thu đủ.', en: 'The teacher uses twice as much as needed of one dissolved substance, and the other one reacts completely. The solid is rinsed, dried and all collected.' }, result: 'equal', got: 20, order: ['equal', 'more', 'less'],
      why: { vi: 'Chất kia đã hết thì phần dư không tạo thêm được gì.', en: 'Once the other substance is used up, the extra makes nothing more.' } },
    { id: 'early', name: { vi: 'Dừng quá sớm', en: 'Stopped early' }, kind: { vi: 'Phản ứng chưa xong thì thầy cô đã lọc. Chất rắn được sấy khô, thu đủ.', en: 'The teacher filters before the reaction has finished. The solid is dried and all collected.' }, result: 'less', got: 13, order: ['less', 'equal', 'more'],
      why: { vi: 'Một phần chất ban đầu còn nằm trong dung dịch, chưa thành sản phẩm.', en: 'Some of the starting substance is still in the liquid and has not become product.' } },
    { id: 'clean', name: { vi: 'Làm thật kĩ', en: 'Done with care' }, kind: { vi: 'Phản ứng xảy ra hết. Chất rắn được rửa sạch, sấy khô, thu đủ từng hạt.', en: 'The reaction goes to the end. The solid is rinsed, dried and every grain is collected.' }, result: 'equal', got: 20, order: ['more', 'less', 'equal'],
      why: { vi: 'Không mất gì, không lẫn gì. Ngoài đời rất khó làm được như vậy.', en: 'Nothing lost, nothing mixed in. In real life this is very hard to do.' } },
    { id: 'paper', name: { vi: 'Quên trừ giấy', en: 'Paper included' }, kind: { vi: 'Chất rắn khô, thu đủ. Bạn đọc số cân của cả chất rắn lẫn tờ giấy lọc.', en: 'The solid is dry and complete. Your friend reads the mass of the solid together with the filter paper.' }, result: 'more', got: 21, order: ['less', 'equal', 'more'],
      why: { vi: 'Số cân có cả tờ giấy. Phải trừ khối lượng giấy đi.', en: 'The reading includes the paper. Its mass must be taken away.' } }
  ];

  /* ---------- pictures ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d';
  function text(x, y, o, fill, anchor) { return KL.svg.t(x, y, o.vi, o.en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor || 'start' }); }
  function same(s) { return { vi: s, en: s }; }
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#e8edf4"/>'; }
  /** a bar of k equal parts */
  function bar(cls, y, w, k, fill) {
    var s = '', i;
    for (i = 0; i < k; i++) s += '<rect class="' + cls + '" x="' + round(16 + w * i / k, 100) + '" y="' + y + '" width="' + round(w / k, 100) + '" height="22" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>';
    return s;
  }
  function mol(x, f) { var n = n2(x); return { vi: n.vi + ' mol ' + f, en: n.en + ' mol ' + f }; }
  function drawRatio(c, open) {
    var s = bg(236) + text(200, 34, same(c.eq), INK, 'middle') + text(16, 76, mol(c.n, c.a), BLUE) + bar('from', 108, c.n * 430, open ? c.ca : 1, BLUE);
    if (!open) return s + text(16, 166, same('? mol ' + c.b), ORANGE);
    var got = byRatio(c.n, c.ca, c.cb);
    return s + text(16, 166, mol(got, c.b), ORANGE) + bar('to', 198, got * 430, c.cb, ORANGE);
  }
  function share(n, k, first) { var a = n2(n), r = n2(n / k); return { vi: a.vi + ' / ' + k + ' = ' + r.vi + (first ? ' · hết trước' : ''), en: a.en + ' / ' + k + ' = ' + r.en + (first ? ' · runs out first' : '') }; }
  function drawMix(c, open) {
    var k = 180 / Math.max(c.na, c.nb), s = bg(260) + text(200, 34, same(c.eq), INK, 'middle');
    [[c.a, c.na, c.ca, 'a', BLUE, 78], [c.b, c.nb, c.cb, 'b', ORANGE, 176]].forEach(function (r) {
      var y = r[5];
      s += text(16, y, mol(r[1], r[0]), r[4]) + '<rect class="have" x="204" y="' + (y - 18) + '" width="' + round(r[1] * k, 100) + '" height="22" fill="' + r[4] + '"/>';
      s += open ? text(16, y + 46, share(r[1], r[2], c.result === r[3])) : text(16, y + 46, same('?'));
    });
    return s;
  }
  function drawWeigh(c, open) {
    var s = bg(210) + text(16, 36, { vi: 'Theo lí thuyết: ' + THEORY + ' g', en: 'In theory: ' + THEORY + ' g' }, BLUE) + bar('from', 68, THEORY * 15, 1, BLUE);
    if (!open) return s + text(16, 130, { vi: 'Cân được: ?', en: 'Balance shows: ?' }, ORANGE);
    return s + text(16, 130, { vi: 'Cân được: ' + c.got + ' g', en: 'Balance shows: ' + c.got + ' g' }, ORANGE) + bar('to', 162, c.got * 15, 1, ORANGE);
  }

  function ratioLabel(c, k) { return tie(mol(c.opts[k], c.b)); }
  function mixLabel(c, k) { var f = k === 'both' ? null : c[k]; return f ? { vi: f + ' hết trước', en: f + ' runs out first' } : { vi: 'Hết cùng lúc', en: 'Both run out together' }; }
  var AMOUNT = { less: { vi: 'Ít hơn 20\u00a0g', en: 'Less than 20\u00a0g' }, equal: { vi: 'Đúng 20\u00a0g', en: 'Exactly 20\u00a0g' }, more: { vi: 'Nhiều hơn 20\u00a0g', en: 'More than 20\u00a0g' } };

  var GAMES = {
    ratio: { task: 't-zn', list: RATIOS, height: 236, tab: { vi: 'Bao nhiêu mol?', en: 'How many moles?' }, pickCase: { vi: 'Phản ứng nào?', en: 'Which reaction?' }, label: ratioLabel, draw: drawRatio,
      ask: function (c) { var n = n2(c.n); return tie({ vi: 'Có ' + n.vi + ' mol ' + c.a + ' phản ứng hết, chất còn lại lấy dư. Thu được bao nhiêu mol ' + c.b + '?', en: n.en + ' mol of ' + c.a + ' reacts completely, with the other reactant in excess. How many moles of ' + c.b + ' form?' }); },
      why: function (c) { var n = n2(c.n), r = n2(byRatio(c.n, c.ca, c.cb)); return tie({ vi: 'Cứ ' + c.ca + ' mol ' + c.a + ' cho ' + c.cb + ' mol ' + c.b + ', nên ' + n.vi + ' × ' + c.cb + ' / ' + c.ca + ' = ' + r.vi + ' mol.', en: 'Every ' + c.ca + ' mol of ' + c.a + ' gives ' + c.cb + ' mol of ' + c.b + ', so ' + n.en + ' × ' + c.cb + ' / ' + c.ca + ' = ' + r.en + ' mol.' }); },
      alt: { vi: 'Phương trình và thanh số mol chất ban đầu; đoán xong mới hiện thanh số mol sản phẩm, chia theo hệ số', en: 'The equation and a bar for the moles at the start; the bar for the product, split by coefficient, shows only after the guess' } },
    mix: { task: 't-fe', list: MIXES, height: 260, tab: { vi: 'Chất nào hết trước?', en: 'What runs out first?' }, pickCase: { vi: 'Trộn hai chất nào?', en: 'Which two?' }, label: mixLabel, draw: drawMix,
      ask: function (c) { var a = n2(c.na), b = n2(c.nb); return tie({ vi: 'Trộn ' + a.vi + ' mol ' + c.a + ' với ' + b.vi + ' mol ' + c.b + ' cho phản ứng tới cùng. Chất nào hết trước?', en: a.en + ' mol of ' + c.a + ' and ' + b.en + ' mol of ' + c.b + ' react as far as they can. Which runs out first?' }); },
      why: function (c) {
        var a = share(c.na, c.ca), b = share(c.nb, c.cb), f = c[c.result];
        return { vi: 'Chia số mol cho hệ số. ' + c.a + ' có ' + a.vi + ', ' + c.b + ' có ' + b.vi + '. ' + (f ? f + ' ứng với số nhỏ hơn.' : 'Hai số bằng nhau.'),
          en: 'Divide moles by the coefficient. ' + c.a + ' has ' + a.en + ', ' + c.b + ' has ' + b.en + '. ' + (f ? f + ' has the smaller number.' : 'The two numbers are equal.') };
      },
      alt: { vi: 'Phương trình và hai thanh số mol của hai chất đem trộn; đoán xong mới hiện số mol chia cho hệ số', en: 'The equation and two bars for the moles mixed; moles divided by the coefficients show only after the guess' } },
    weigh: { task: 't-yield', list: WEIGH, height: 210, tab: { vi: 'Cân được bao nhiêu?', en: 'What does it weigh?' }, pickCase: { vi: 'Chuyện gì xảy ra?', en: 'What happened?' }, label: function (c, k) { return AMOUNT[k]; }, draw: drawWeigh,
      ask: function (c) { return { vi: 'Tính theo phương trình phải được 20\u00a0g chất rắn khô. ' + c.kind.vi + ' Số cân sẽ thế nào?', en: 'By the equation there should be 20\u00a0g of dry solid. ' + c.kind.en + ' What will the reading be?' }; },
      why: function (c) {
        var p = String(Math.round(yieldPct(c.got, THEORY))), sum = c.got + ' / ' + THEORY + ' = ' + p + '%';
        return c.got > THEORY ? { vi: c.why.vi + ' Lấy ' + sum + ' thì đó chưa phải hiệu suất thật.', en: c.why.en + ' So ' + sum + ' is not a real yield.' } : { vi: c.why.vi + ' Hiệu suất là ' + sum + '.', en: c.why.en + ' The yield is ' + sum + '.' };
      },
      alt: { vi: 'Thanh 20 g theo lí thuyết; đoán xong mới hiện thanh khối lượng cân được', en: 'A bar for 20 g in theory; the bar for the weighed mass shows only after the guess' } }
  };
  function caseName(c) { return c.name || same(c.a + ' + ' + c.b); }

  function stoichCalc(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, S = KL.svg;
    KL.ui.addStyle('c8-stoichiometry-w', '.c8st .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8st .wk-seg{flex-wrap:wrap}.c8st .wk-seg button{min-height:46px;min-width:48px}.c8st .wk-group{margin-top:.6rem}');
    var wrap = h('div.c8st'), redraw = [], mode = 'ratio';
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { was: '', v: v, el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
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

    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, Object.keys(GAMES), function (v) { return { pressed: mode === v, label: GAMES[v].tab }; }, function (v) { mode = v; }));

    Object.keys(GAMES).forEach(function (key) {
      var g = GAMES[key], st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; }));
      function now() { return g.list[st.at]; }
      function full(c) { var l = g.label(c, c.result), w = g.why(c); return { vi: l.vi + '. ' + w.vi, en: l.en + '. ' + w.en }; }
      var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This one is waiting. Get a new one right first.' };
      var pic = S.create(400, g.height, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask-' + key }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + key });
      var panel = h('div', { 'data-role': 'panel-' + key }, [
        seg(key + '-case', g.pickCase, g.list.map(function (_, i) { return i; }), function (i) {
          var c = g.list[i], m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '', name = caseName(c);
          return { pressed: st.at === i, mark: m, label: { vi: name.vi + t, en: name.en + t } };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg(key + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.label(now(), now().order[i]) }; }, function (i) {
          var c = now(), right = c.order[i] === c.result, res, f = full(c), tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The one you missed is open again.' } : { vi: '', en: '' })
            : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining ones again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new one right, then come back to this one.' };
          st.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      var was = '';
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== key;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || { vi: 'Đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', en: 'Guess first, then see the result. Right so far: ' + b.count() + '.' }));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  stoichCalc.model = { V_MOL: V_MOL, toMol: toMol, byRatio: byRatio, fromMol: fromMol, yieldPct: yieldPct, actualAmount: actualAmount,
    marks: marks, NEED: NEED, THEORY: THEORY, RATIOS: RATIOS, MIXES: MIXES, WEIGH: WEIGH };
  KL.registerWidget('c8-stoichiometry/stoich-calc', stoichCalc);
})(typeof window === 'undefined' ? globalThis : window);
