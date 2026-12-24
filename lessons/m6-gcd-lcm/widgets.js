/* [Opus] m6-gcd-lcm widgets: "two-beats" = two lamps blinking every a and b seconds on a time line (common multiples, LCM)
 * and two ribbons cut into equal pieces (common divisors, GCD), with the prime-factor way of finding both.
 * The child predicts first: only the first guess of a pair counts, and the drawing shows nothing that has not happened yet.
 * Pure model: KL.widgets['m6-gcd-lcm/two-beats'].model (no DOM; unit tests in tests/m6-gcd-lcm.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
  function sup(k) { return String(k).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function joinVi(list) { return list.join('; '); }   // SGK writes sets as {1; 2; 3; 6}
  function joinEn(list) { return list.join(', '); }

  var model = {
    /** Lamp pairs (seconds) with three guesses for the first shared blink. No pair is used in a question of the lesson. */
    LAMPS: [
      { key: '9-12', a: 9, b: 12, guesses: [21, 36, 108] },
      { key: '6-15', a: 6, b: 15, guesses: [21, 90, 30] },
      { key: '5-8', a: 5, b: 8, guesses: [40, 13, 1] },
      { key: '3-11', a: 3, b: 11, guesses: [33, 14, 1] }
    ],
    /** Ribbon pairs (cm): guesses for the longest piece, and ways of writing the GCD as [prime, power] lists. */
    RIBBONS: [
      { key: '18-27', a: 18, b: 27, guesses: [9, 3, 6], ways: [[[3, 3]], [[3, 2]], [[2, 1], [3, 3]]] },
      { key: '24-32', a: 24, b: 32, guesses: [4, 8, 6], ways: [[[2, 3]], [[2, 5]], [[2, 3], [3, 1]]] },
      { key: '10-25', a: 10, b: 25, guesses: [2, 10, 5], ways: [[[5, 2]], [[2, 1], [5, 2]], [[5, 1]]] }
    ],
    /** The time line always shows 80 seconds, so its length gives no hint; every lamp pair meets at least twice. */
    SPAN: 80,

    /** First guesses of a group of cases: only the first guess of a case counts. */
    book: function (keys) { return { keys: keys, state: {}, guess: {}, seen: {} }; },
    bookOpen: function (b, key) { return !b.state[key]; },
    /** Notes the first guess (null: the result was seen without a guess). A right one opens the other missed cases again. */
    bookPut: function (b, key, guess, ok) {
      if (b.state[key]) return false;
      b.state[key] = ok ? 'right' : 'used'; b.guess[key] = guess;
      if (ok) model.bookReopen(b, key);
      return true;
    },
    bookReopen: function (b, but) {
      b.keys.forEach(function (k) { if (k !== but && b.state[k] === 'used') { delete b.state[k]; delete b.guess[k]; delete b.seen[k]; } });
    },
    /** Every case is used up and at least one was missed: a new round is needed. */
    bookSpent: function (b) {
      return b.keys.every(function (k) { return b.state[k]; }) && b.keys.some(function (k) { return b.state[k] === 'used'; });
    },

    /** Greatest common divisor (Euclid). gcd(a, 0) = a. */
    gcd: function (a, b) {
      a = Math.abs(a); b = Math.abs(b);
      while (b) { var r = a % b; a = b; b = r; }
      return a;
    },
    /** Least common multiple of two numbers other than 0: a · b / gcd(a, b). */
    lcm: function (a, b) { return a && b ? a / model.gcd(a, b) * b : 0; },
    /** All divisors of n >= 1, smallest first: divisors(12) = [1, 2, 3, 4, 6, 12]. */
    divisors: function (n) {
      var out = [];
      for (var d = 1; d <= n; d++) if (n % d === 0) out.push(d);
      return out;
    },
    /** Multiples of n up to max, starting at 0 like the SGK's B(n): multiples(4, 20) = [0, 4, 8, 12, 16, 20]. */
    multiples: function (n, max) {
      var out = [];
      for (var m = 0; m <= max; m += n) out.push(m);
      return out;
    },
    /** ƯC(a, b): divisors of both numbers. commonDivisors(12, 18) = [1, 2, 3, 6]. */
    commonDivisors: function (a, b) { return model.divisors(a).filter(function (d) { return b % d === 0; }); },
    /** BC(a, b) up to max, with 0 first like the SGK: commonMultiples(4, 6, 30) = [0, 12, 24]. */
    commonMultiples: function (a, b, max) {
      return model.multiples(a, max).filter(function (m) { return m % b === 0; });
    },
    /** Two numbers are coprime (nguyên tố cùng nhau) when their GCD is 1. */
    coprime: function (a, b) { return model.gcd(a, b) === 1; },
    /** Prime factorisation, smallest prime first: factorize(60) = [[2, 2], [3, 1], [5, 1]]; factorize(1) = []. */
    factorize: function (n) {
      var out = [], p = 2;
      while (n > 1) {
        if (p * p > n) { out.push([n, 1]); break; }
        if (n % p === 0) { var k = 0; while (n % p === 0) { n /= p; k++; } out.push([p, k]); }
        p++;
      }
      return out;
    },
    /** One prime power as text: power(2, 3) = '2³', power(5, 1) = '5'. */
    power: function (p, k) { return k === 1 ? String(p) : p + sup(k); },
    /** [[2, 2], [3, 1], [5, 1]] -> '2² · 3 · 5' (an empty list is the number 1). */
    formatFactors: function (list) {
      return list.length ? list.map(function (f) { return model.power(f[0], f[1]); }).join(' · ') : '1';
    },
    /** Value of a factor list: [[2, 2], [3, 1]] -> 12. */
    valueOf: function (list) {
      return list.reduce(function (v, f) { return v * Math.pow(f[0], f[1]); }, 1);
    },
    /** The SGK method. GCD: common prime factors, each with its SMALLEST power.
     *  LCM: common AND own prime factors, each with its LARGEST power. steps are bilingual lines for the screen. */
    byFactors: function (a, b) {
      var fa = model.factorize(a), fb = model.factorize(b);
      var ka = {}, kb = {}, primes = [];
      fa.forEach(function (f) { ka[f[0]] = f[1]; primes.push(f[0]); });
      fb.forEach(function (f) { kb[f[0]] = f[1]; if (!ka[f[0]]) primes.push(f[0]); });
      primes.sort(function (x, y) { return x - y; });
      var common = primes.filter(function (p) { return ka[p] && kb[p]; });
      var own = primes.filter(function (p) { return !(ka[p] && kb[p]); });
      var gcdFactors = common.map(function (p) { return [p, Math.min(ka[p], kb[p])]; });
      var lcmFactors = primes.map(function (p) { return [p, Math.max(ka[p] || 0, kb[p] || 0)]; });
      var g = model.valueOf(gcdFactors), l = model.valueOf(lcmFactors);
      /* '2² · 3 = 12', but just '2' when the product is a single prime (no '2 = 2') */
      var gTxt = model.formatFactors(gcdFactors) === String(g) ? String(g) : model.formatFactors(gcdFactors) + ' = ' + g;
      var lTxt = model.formatFactors(lcmFactors) === String(l) ? String(l) : model.formatFactors(lcmFactors) + ' = ' + l;
      var cVi = common.length ? joinVi(common) : 'không có', cEn = common.length ? joinEn(common) : 'none';
      var oVi = own.length ? joinVi(own) : 'không có', oEn = own.length ? joinEn(own) : 'none';
      var steps = [
        { vi: a + ' = ' + model.formatFactors(fa), en: a + ' = ' + model.formatFactors(fa) },
        { vi: b + ' = ' + model.formatFactors(fb), en: b + ' = ' + model.formatFactors(fb) },
        { vi: 'Thừa số nguyên tố chung: ' + cVi + '. Riêng: ' + oVi + '.', en: 'Common prime factors: ' + cEn + '. Not shared: ' + oEn + '.' },
        { vi: 'ƯCLN(' + a + ', ' + b + ') = ' + (common.length ? gTxt + ' (thừa số chung, số mũ nhỏ nhất)' : '1 (không có thừa số chung)'),
          en: 'GCD(' + a + ', ' + b + ') = ' + (common.length ? gTxt + ' (common factors, smallest powers)' : '1 (no common factor)') },
        { vi: 'BCNN(' + a + ', ' + b + ') = ' + lTxt + ' (thừa số chung và riêng, số mũ lớn nhất)',
          en: 'LCM(' + a + ', ' + b + ') = ' + lTxt + ' (all the prime factors, largest powers)' },
        { vi: 'Kiểm tra: ' + g + ' · ' + l + ' = ' + (g * l) + ' = ' + a + ' · ' + b, en: 'Check: ' + g + ' · ' + l + ' = ' + (g * l) + ' = ' + a + ' · ' + b }
      ];
      return { gcd: g, lcm: l, fa: fa, fb: fb, common: common, own: own, gcdFactors: gcdFactors, lcmFactors: lcmFactors, steps: steps };
    },
    /** Reduce n/d to its simplest form by dividing both by gcd(n, d). */
    simplify: function (n, d) {
      var g = model.gcd(n, d);
      return { n: n / g, d: d / g, by: g, simplest: g === 1, text: (n / g) + '/' + (d / g) };
    },
    /** Cut a ribbon of length len into pieces of length piece: how many whole pieces and what is left. */
    cut: function (len, piece) {
      var rest = len % piece;
      return { pieces: (len - rest) / piece, rest: rest, fits: rest === 0 };
    },
    /** Piece lengths offered for two ribbons: every divisor of a or of b. */
    pieceChoices: function (a, b) {
      var all = model.divisors(a).concat(model.divisors(b).filter(function (d) { return a % d !== 0; }));
      return all.sort(function (x, y) { return x - y; });
    },
    /** Which lamp is lit at second t (t > 0): lamp A blinks at the multiples of a, lamp B at the multiples of b. */
    lit: function (a, b, t) {
      var A = t > 0 && t % a === 0, B = t > 0 && t % b === 0;
      return { a: A, b: B, both: A && B };
    },
    /** The next second after t when at least one lamp blinks. */
    nextBeat: function (a, b, t) {
      var na = (Math.floor(t / a) + 1) * a, nb = (Math.floor(t / b) + 1) * b;
      return Math.min(na, nb);
    },
    /** The next second after t when both lamps blink together (the next common multiple). */
    nextTogether: function (a, b, t) {
      var l = model.lcm(a, b);
      return (Math.floor(t / l) + 1) * l;
    },
    /** What the first shared blink says about a and b: equal lamps, coprime numbers, one a multiple of the other, or a shared divisor. */
    meetText: function (a, b) {
      var l = model.lcm(a, b), g = model.gcd(a, b), p = '(' + a + ', ' + b + ')';
      if (a === b) return { vi: 'Hai đèn nháy như nhau nên lần nào cũng cùng nháy: BCNN' + p + ' = ' + l + '.', en: 'The lamps blink alike, so they are together every time: LCM' + p + ' = ' + l + '.' };
      if (g === 1) return { vi: 'BCNN' + p + ' = ' + l + ', đúng bằng ' + a + ' · ' + b + ', vì ' + a + ' và ' + b + ' chỉ có ước chung là 1.', en: 'LCM' + p + ' = ' + l + ', exactly ' + a + ' · ' + b + ', because 1 is the only common divisor of ' + a + ' and ' + b + '.' };
      if (l === a || l === b) return { vi: 'BCNN' + p + ' = ' + l + ', vì ' + l + ' đã là bội của ' + Math.min(a, b) + '.', en: 'LCM' + p + ' = ' + l + ', because ' + l + ' is already a multiple of ' + Math.min(a, b) + '.' };
      return { vi: 'BCNN' + p + ' = ' + l + ', nhỏ hơn ' + a + ' · ' + b + ' = ' + (a * b) + ', vì ' + a + ' và ' + b + ' có ước chung ' + g + '.', en: 'LCM' + p + ' = ' + l + ', less than ' + a + ' · ' + b + ' = ' + (a * b) + ', because ' + a + ' and ' + b + ' share the divisor ' + g + '.' };
    }
  };

  function twoBeats(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var RED = '#dc2626', RED_SOFT = '#fecaca', GREEN = '#16a34a', GREEN_SOFT = '#bbf7d0', GOLD = '#f59e0b', BLUE = '#2563eb';
    function keys(list) { return list.map(function (c) { return c.key; }); }
    var st = { view: 'mult', lamp: model.LAMPS[0], t: 0, rib: model.RIBBONS[0], piece: 0, found: [], facts: false };
    var books = { lamp: model.book(keys(model.LAMPS)), rib: model.book(keys(model.RIBBONS)), way: model.book(keys(model.RIBBONS)) };
    var ticked = {};
    function done(id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } }
    KL.ui.addStyle('m6-gcd-lcm', '.gl6-lab .wk-seg button{min-height:46px;min-width:46px}.gl6-pane[hidden],.gl6-facts[hidden],.gl6-rest[hidden]{display:none}' +
      '.gl6-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.gl6-lab .wk-btn{min-height:46px}.gl6-pane svg{display:block;width:100%;max-width:560px;height:auto}' +
      '.gl6-ask{margin-top:.6rem;padding:.6rem .8rem;border-radius:12px;border:2px solid #c2410c;background:#fff7ed;color:#1e293b}' +
      '.gl6-ask .wk-label{color:#1e293b}.gl6-ask .wk-seg button{min-width:60px;font-size:1.1rem}.gl6-ask button[aria-disabled="true"]{cursor:default}' +
      '.gl6-ask button[aria-disabled="true"][aria-pressed="false"]{opacity:.5}.gl6-note{margin-top:.4rem;font-weight:700}' +
      '.gl6-facts{margin:.5rem 0 0;padding:.5rem .9rem;border-radius:12px;background:var(--soft);font-weight:700;line-height:1.5}.gl6-facts .bi{display:block;margin:.15rem 0}.gl6-facts button .bi{display:inline;margin:0}');
    var wrap = h('div.gl6-lab');
    host.appendChild(wrap);

    /* ---------- small helpers ---------- */
    function same(s) { return { vi: String(s), en: String(s) }; }
    function join(a, b) { return { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en }; }
    function say(box, m) { KL.ui.clear(box).appendChild(bi(m)); }
    /** A row of choice buttons that stay the same elements, so the keyboard focus is kept. */
    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var btns = options.map(function (o) {
        var b = h('button', { type: 'button', 'data-value': String(o.value), onclick: function () { set(o.value); draw(); } }, bi(o.label));
        box.appendChild(b);
        return b;
      });
      function draw() { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', get() === options[i].value ? 'true' : 'false'); }); }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function text(x, y, s, size, fill, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size, 'font-weight': 800, fill: fill || C.ink, text: String(s) });
    }
    function line(x1, y1, x2, y2, color, w, dash) {
      var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: color, 'stroke-width': w, 'stroke-linecap': 'round' };
      if (dash) a['stroke-dasharray'] = dash;
      return el('line', a);
    }
    function pairs(list, unit) {
      return list.map(function (c) { return { value: c.key, label: { vi: c.a + ' và ' + c.b + ' ' + unit, en: c.a + ' and ' + c.b + ' ' + unit } }; });
    }
    function pick(list, key) { return list.filter(function (c) { return c.key === key; })[0]; }
    /** The box with three guesses and one line about the state of this case. */
    function guessBox(label, role, book, current, values, answer, show, texts) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) });
      var note = h('div.gl6-note', { 'aria-live': 'polite', 'data-role': role + '-note' });
      var btns = [0, 1, 2].map(function (i) {
        var b = h('button', { type: 'button', onclick: function () {
          var c = current();
          if (!model.bookPut(book, c.key, i, values(c)[i] === answer(c))) return;   // only the first guess counts
          texts.after();
        } });
        box.appendChild(b);
        return b;
      });
      function draw() {
        var c = current(), g = book.guess[c.key], open = model.bookOpen(book, c.key);
        btns.forEach(function (b, i) {
          var v = show(values(c)[i]);
          KL.ui.clear(b).appendChild(bi(same(v)));
          b.setAttribute('data-value', v);
          b.setAttribute('aria-pressed', g === i ? 'true' : 'false');
          b.setAttribute('aria-disabled', open ? 'false' : 'true');
        });
        say(note, open ? texts.open : !book.seen[c.key] ? texts.check(show(values(c)[g]))
          : book.state[c.key] === 'right' ? { vi: 'Con đoán đúng ngay lần đầu.', en: 'You were right first time.' }
            : join(g === null ? { vi: 'Con chưa đoán nên lượt này không tính.', en: 'You did not predict, so this one does not count.' }
              : { vi: 'Con đoán ' + show(values(c)[g]) + ', chưa đúng.', en: 'You predicted ' + show(values(c)[g]) + ', not right.' },
            model.bookSpent(book) ? { vi: 'Con bấm “Làm lại” để có lượt đoán mới.', en: 'Press “Start again” for new guesses.' }
              : { vi: 'Đoán đúng ngay ở cặp khác thì cặp này mở lại.', en: 'Be right first time at another pair and this pair opens again.' }));
      }
      return { node: h('div.gl6-ask', null, [h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]), note]), draw: draw };
    }
    /** The result of this case is on screen now. Without a guess before it, the case is used up. */
    function reveal(book, key) { model.bookPut(book, key, null, false); book.seen[key] = true; }
    function verdict(book, key) {
      return book.guess[key] === null ? null : book.state[key] === 'right' ? { vi: 'Con đoán đúng.', en: 'Your prediction is right.' } : { vi: 'Con đoán chưa đúng.', en: 'Your prediction is not right.' };
    }
    function withVerdict(book, key, m) { var v = verdict(book, key); return v ? join(v, m) : m; }
    function newRound(book) { if (model.bookSpent(book)) model.bookReopen(book); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn cách xem', en: 'View' }, [
      { value: 'mult', label: { vi: 'Hai đèn nháy (bội chung)', en: 'Two blinking lamps (common multiples)' } },
      { value: 'div', label: { vi: 'Cắt hai dải ruy băng (ước chung)', en: 'Cut two ribbons (common divisors)' } }
    ], function () { return st.view; }, function (v) { st.view = v; showView(); }, 'view')]));

    /* ---------- MULTIPLES: two lamps blink every a and every b seconds ---------- */
    var multPane = h('div.gl6-pane');
    var multSvg = S.create(400, 214, { alt: { vi: 'Hai đèn nháy trên một trục thời gian, chỉ vẽ những lần đã nháy: đèn đỏ ở hàng trên, đèn xanh ở hàng dưới',
      en: 'Two lamps on a time line, showing only the blinks so far: the red lamp above, the green lamp below' } });
    multSvg.setAttribute('data-role', 'mult-svg');
    var multOut = h('div.wk-readout', { 'data-role': 'mult-out' });
    var multMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var lampAsk = guessBox({ vi: 'Đoán giây đầu tiên cùng nháy (BCNN)', en: 'Predict the first shared blink (LCM)' }, 'guess-lcm', books.lamp, function () { return st.lamp; },
      function (c) { return c.guesses; }, function (c) { return model.lcm(c.a, c.b); }, String, {
        open: { vi: 'Con đoán trước rồi mới cho đèn nháy.', en: 'Predict first, then let the lamps blink.' },
        check: function (v) { return { vi: 'Con đoán ' + v + ' giây. Bấm “Nhịp tiếp theo” để kiểm chứng.', en: 'You predicted ' + v + ' seconds. Press “Next blink” to check.' }; },
        after: function () { drawMult(); }
      });
    multPane.appendChild(h('div.gl6-row', null, [seg({ vi: 'Đèn đỏ và đèn xanh nháy mỗi …', en: 'Red and green lamps blink every ...' }, pairs(model.LAMPS, 's').map(function (o) {
      return { value: o.value, label: { vi: o.label.vi.replace(/ s$/, ' giây'), en: o.label.en } };
    }), function () { return st.lamp.key; }, function (k) { newRound(books.lamp); st.lamp = pick(model.LAMPS, k); st.t = 0; drawMult(); }, 'lamps')]));
    multPane.appendChild(multSvg);
    multPane.appendChild(lampAsk.node);
    multPane.appendChild(h('div.gl6-row', null, [
      btn({ vi: 'Nhịp tiếp theo', en: 'Next blink' }, 'next', function () { step(model.nextBeat(st.lamp.a, st.lamp.b, st.t)); }),
      btn({ vi: 'Tới lần cùng nháy', en: 'Jump to blinking together' }, 'together', function () { step(model.nextTogether(st.lamp.a, st.lamp.b, st.t)); }),
      btn({ vi: 'Làm lại', en: 'Start again' }, 'reset', function () { newRound(books.lamp); st.t = 0; drawMult(); })
    ]));
    multPane.appendChild(multMsg); multPane.appendChild(multOut);

    function step(t) {
      var c = st.lamp, l = model.lcm(c.a, c.b);
      st.t = t > model.SPAN ? 0 : t;
      if (st.t >= l) {
        reveal(books.lamp, c.key);
        if (books.lamp.state[c.key] === 'right') done(model.coprime(c.a, c.b) ? 'coprime' : 'lcm');
      }
      drawMult();
    }

    function drawMult() {
      var a = st.lamp.a, b = st.lamp.b, t = st.t, N = model.SPAN, l = model.lcm(a, b);
      var X0 = 84, X1 = 376, YA = 56, YB = 118, YAX = 164, unit = (X1 - X0) / N, i;
      var x = function (v) { return +(X0 + v * unit).toFixed(2); };
      var on = model.lit(a, b, t), bc = model.commonMultiples(a, b, t);
      S.clear(multSvg);
      /* the current second */
      multSvg.appendChild(line(x(t), YA - 30, x(t), YAX, BLUE, 3));
      multSvg.appendChild(el('path', { d: 'M' + (x(t) - 9) + ',' + (YA - 44) + ' L' + (x(t) + 9) + ',' + (YA - 44) + ' L' + x(t) + ',' + (YA - 30) + ' Z', fill: BLUE }));
      /* shared blinks so far: a dashed guide, a mark and the number on the axis */
      bc.forEach(function (m) { if (m) multSvg.appendChild(line(x(m), YA, x(m), YAX, m === l ? GOLD : '#94a3b8', m === l ? 5 : 3, '7 6')); });
      multSvg.appendChild(line(X0, YAX, X1 + 12, YAX, C.ink, 3));
      multSvg.appendChild(el('path', { d: 'M' + (X1 + 4) + ',' + (YAX - 7) + ' L' + (X1 + 13) + ',' + YAX + ' L' + (X1 + 4) + ',' + (YAX + 7), fill: 'none', stroke: C.ink, 'stroke-width': 3 }));
      bc.forEach(function (m) {
        multSvg.appendChild(line(x(m), YAX - 7, x(m), YAX + 7, C.ink, 3));
        multSvg.appendChild(text(x(m), YAX + 32, m, 24, m === l ? '#b45309' : C.ink));
      });
      /* the blinks of each lamp so far; nothing is drawn ahead */
      [[a, YA, RED, RED_SOFT], [b, YB, GREEN, GREEN_SOFT]].forEach(function (row) {
        multSvg.appendChild(line(X0, row[1], X1, row[1], row[3], 4));
        model.multiples(row[0], t).forEach(function (m) {
          multSvg.appendChild(el('circle', { cx: x(m), cy: row[1], r: 4.5, fill: row[2], stroke: row[2], 'stroke-width': 1, 'data-role': 'beat' }));
        });
      });
      /* the two lamps (both lit at 0, the start) */
      [[YA, t === 0 || on.a, RED, RED_SOFT, a], [YB, t === 0 || on.b, GREEN, GREEN_SOFT, b]].forEach(function (L) {
        if (L[1]) for (i = 0; i < 8; i++) {
          var p0 = S.polar(38, L[0], 24, i * 45), p1 = S.polar(38, L[0], 30, i * 45);
          multSvg.appendChild(line(p0.x.toFixed(1), p0.y.toFixed(1), p1.x.toFixed(1), p1.y.toFixed(1), L[2], 4));
        }
        multSvg.appendChild(el('circle', { cx: 38, cy: L[0], r: 20, fill: L[1] ? L[2] : L[3], stroke: L[2], 'stroke-width': 3, 'data-role': 'lamp', 'data-lit': L[1] ? 'yes' : 'no' }));
        multSvg.appendChild(text(38, L[0] + 8, L[4], 23, L[1] ? '#fff' : C.ink));
      });

      KL.ui.clear(multOut);
      [{ vi: 'Giây thứ ' + t, en: 'Second ' + t },
        { vi: 'Bội của ' + a + ': ' + joinVi(model.multiples(a, t)) + '; …', en: 'Multiples of ' + a + ': ' + joinEn(model.multiples(a, t)) + ', …' },
        { vi: 'Bội của ' + b + ': ' + joinVi(model.multiples(b, t)) + '; …', en: 'Multiples of ' + b + ': ' + joinEn(model.multiples(b, t)) + ', …' },
        { vi: 'Bội chung: ' + joinVi(bc) + '; …', en: 'Common multiples: ' + joinEn(bc) + ', …' }
      ].forEach(function (m) { multOut.appendChild(bi(m, 'span', 'wk-value')); });
      say(multMsg, t === 0 ? { vi: 'Lúc bắt đầu (giây 0) hai đèn cùng nháy. Giây thứ mấy chúng lại cùng nháy?', en: 'At the start (second 0) both lamps blink. At which second do they blink together again?' }
        : on.both && t === l ? withVerdict(books.lamp, st.lamp.key, join({ vi: 'Cùng nháy lần đầu ở giây ' + l + '!', en: 'Together for the first time at second ' + l + '!' }, model.meetText(a, b)))
          : on.both ? { vi: 'Lại cùng nháy ở giây ' + t + '. Số ' + t + ' cũng là bội của ' + l + '.', en: 'Together again at second ' + t + '. ' + t + ' is also a multiple of ' + l + '.' }
            : on.a ? { vi: 'Giây ' + t + ': chỉ đèn đỏ nháy. ' + t + ' là bội của ' + a + ' nhưng không là bội của ' + b + '.', en: 'Second ' + t + ': only the red lamp. ' + t + ' is a multiple of ' + a + ' but not of ' + b + '.' }
              : { vi: 'Giây ' + t + ': chỉ đèn xanh nháy. ' + t + ' là bội của ' + b + ' nhưng không là bội của ' + a + '.', en: 'Second ' + t + ': only the green lamp. ' + t + ' is a multiple of ' + b + ' but not of ' + a + '.' });
      lampAsk.draw();
    }

    /* ---------- DIVISORS: cut two ribbons into equal pieces with nothing left over ---------- */
    var divPane = h('div.gl6-pane');
    var divSvg = S.create(400, 186, { alt: { vi: 'Hai dải ruy băng vẽ đúng tỉ lệ, cắt thành các đoạn bằng nhau; phần thừa gạch đỏ',
      en: 'Two ribbons drawn to scale and cut into equal pieces; any piece left over is struck in red' } });
    divSvg.setAttribute('data-role', 'div-svg');
    var divOut = h('div.wk-readout', { 'data-role': 'div-out' });
    var divMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'div-msg' });
    function gcdOf(c) { return model.gcd(c.a, c.b); }
    var ribAsk = guessBox({ vi: 'Đoán đoạn dài nhất vừa khít cả hai (ƯCLN)', en: 'Predict the longest piece that fits both (GCD)' }, 'guess-gcd', books.rib, function () { return st.rib; },
      function (c) { return c.guesses; }, gcdOf, String, {
        open: { vi: 'Con đoán trước rồi mới cắt.', en: 'Predict first, then cut.' },
        check: function (v) { return { vi: 'Con đoán ' + v + ' cm. Cắt thử vài độ dài để kiểm chứng.', en: 'You predicted ' + v + ' cm. Try some cuts to check.' }; },
        after: function () { drawDiv(); }
      });
    var pieceBox = h('div.wk-seg', { role: 'group', 'data-role': 'piece', 'aria-label': KL.i18n.plain({ vi: 'Cắt mỗi đoạn dài (cm)', en: 'Cut pieces of (cm)' }) }), pieceBtns = [];
    function buildPieces() {
      KL.ui.clear(pieceBox);
      pieceBtns = model.pieceChoices(st.rib.a, st.rib.b).map(function (d) {
        var b = h('button', { type: 'button', 'data-value': String(d), onclick: function () { cutAt(d); } }, String(d));
        pieceBox.appendChild(b);
        return b;
      });
    }
    divPane.appendChild(h('div.gl6-row', null, [seg({ vi: 'Dải đỏ và dải xanh dài', en: 'Red and green ribbons' }, pairs(model.RIBBONS, 'cm'),
      function () { return st.rib.key; }, function (k) { newRound(books.rib); newRound(books.way); st.rib = pick(model.RIBBONS, k); st.piece = 0; st.found = []; buildPieces(); drawDiv(); }, 'ribbons')]));
    divPane.appendChild(divSvg);
    divPane.appendChild(ribAsk.node);
    divPane.appendChild(h('div.gl6-row', null, [h('div.wk-group', null, [bi({ vi: 'Cắt mỗi đoạn dài (cm)', en: 'Cut pieces of (cm)' }, 'span', 'wk-label'), pieceBox])]));
    divPane.appendChild(divMsg); divPane.appendChild(divOut);

    function cutAt(d) {
      var c = st.rib;
      st.piece = d;
      if (model.cut(c.a, d).fits && model.cut(c.b, d).fits && st.found.indexOf(d) < 0) { st.found.push(d); st.found.sort(function (x, y) { return x - y; }); }
      if (d === gcdOf(c)) {
        reveal(books.rib, c.key);
        if (books.rib.state[c.key] === 'right') done('gcd');
      }
      drawDiv();
    }

    function drawDiv() {
      var A = st.rib.a, B = st.rib.b, d = st.piece, g = gcdOf(st.rib), X0 = 54, unit = 288 / Math.max(A, B);   // both ribbons to the same scale
      S.clear(divSvg);
      [[A, 14, RED, RED_SOFT], [B, 100, GREEN, GREEN_SOFT]].forEach(function (R) {
        var len = R[0], y = R[1], H = 42, c = d ? model.cut(len, d) : null, k;
        divSvg.appendChild(text(27, y + 29, len, 24, R[2]));
        if (!c) {
          divSvg.appendChild(el('rect', { x: X0, y: y, width: len * unit, height: H, rx: 6, fill: R[3], stroke: R[2], 'stroke-width': 3 }));
          return;
        }
        for (k = 0; k < c.pieces; k++) {
          divSvg.appendChild(el('rect', { x: +(X0 + k * d * unit).toFixed(2), y: y, width: +(d * unit).toFixed(2), height: H, fill: k % 2 ? R[3] : '#fff', stroke: R[2], 'stroke-width': 3, 'data-role': 'part' }));
        }
        if (c.rest) {
          var rx = X0 + c.pieces * d * unit, rw = c.rest * unit;
          divSvg.appendChild(el('rect', { x: +rx.toFixed(2), y: y, width: +rw.toFixed(2), height: H, fill: '#fee2e2', stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '6 5', 'data-role': 'rest' }));
          divSvg.appendChild(line(+(rx + 3).toFixed(2), y + H - 4, +(rx + rw - 3).toFixed(2), y + 4, RED, 3));
          divSvg.appendChild(text(+(rx + rw / 2).toFixed(2), y + H + 26, '+' + c.rest, 24, RED));
        } else {
          divSvg.appendChild(el('path', { d: 'M' + (X0 + len * unit + 10) + ',' + (y + 23) + ' l9,11 l18,-24', fill: 'none', stroke: GREEN, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        }
      });
      pieceBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === String(d) ? 'true' : 'false'); });
      KL.ui.clear(divOut);
      var msg;
      if (!d) msg = { vi: 'Đoạn dài nhất nào cắt vừa khít cả hai dải, không thừa chút nào?', en: 'What is the longest piece that cuts BOTH ribbons exactly, with nothing left over?' };
      else {
        var ca = model.cut(A, d), cb = model.cut(B, d);
        [[A, ca], [B, cb]].forEach(function (r) {
          divOut.appendChild(bi({ vi: r[0] + ' : ' + d + ' = ' + r[1].pieces + (r[1].rest ? ' (dư ' + r[1].rest + ')' : ''), en: r[0] + ' ÷ ' + d + ' = ' + r[1].pieces + (r[1].rest ? ' r ' + r[1].rest : '') }, 'span', 'wk-value'));
        });
        if (ca.fits && cb.fits && d === g) msg = withVerdict(books.rib, st.rib.key, { vi: 'Đoạn ' + g + ' cm vừa khít cả hai, và không đoạn nào dài hơn làm được. ƯCLN(' + A + ', ' + B + ') = ' + g + '.',
          en: 'Pieces of ' + g + ' cm fit both, and no longer piece does. GCD(' + A + ', ' + B + ') = ' + g + '.' });
        else if (ca.fits && cb.fits) msg = { vi: 'Vừa khít cả hai: ' + d + ' là một ước chung của ' + A + ' và ' + B + '. Còn đoạn dài hơn cũng vừa khít không?',
          en: 'Both fit: ' + d + ' is a common divisor of ' + A + ' and ' + B + '. Is there a longer piece that also fits?' };
        else if (ca.fits) msg = { vi: 'Dải đỏ vừa khít nhưng dải xanh thừa ' + cb.rest + ' cm. ' + d + ' là ước của ' + A + ' nhưng không là ước của ' + B + '.',
          en: 'The red ribbon fits but the green one has ' + cb.rest + ' cm left. ' + d + ' divides ' + A + ' but not ' + B + '.' };
        else msg = { vi: 'Dải xanh vừa khít nhưng dải đỏ thừa ' + ca.rest + ' cm. ' + d + ' là ước của ' + B + ' nhưng không là ước của ' + A + '.',
          en: 'The green ribbon fits but the red one has ' + ca.rest + ' cm left. ' + d + ' divides ' + B + ' but not ' + A + '.' };
      }
      if (st.found.length) divOut.appendChild(bi({ vi: 'Ước chung đã tìm: {' + joinVi(st.found) + '}', en: 'Common divisors found: {' + joinEn(st.found) + '}' }, 'span', 'wk-value'));
      say(divMsg, msg);
      ribAsk.draw();
      drawFacts();
    }

    /* ---------- the prime-factor way, for the two ribbon lengths ---------- */
    var facts = h('div.gl6-facts', { 'data-role': 'facts', hidden: true });
    var twoLines = h('div', { 'data-role': 'facts-two' }), restLines = h('div.gl6-rest', { 'aria-live': 'polite', 'data-role': 'facts-rest' });
    var wayAsk = guessBox({ vi: 'ƯCLN viết thế nào?', en: 'How is the GCD written?' }, 'guess-way', books.way, function () { return st.rib; },
      function (c) { return c.ways; }, function (c) { return c.ways.filter(function (w) { return model.valueOf(w) === gcdOf(c); })[0]; }, model.formatFactors, {
        open: { vi: 'Con chọn cách viết ƯCLN từ hai dòng trên.', en: 'Use the two lines above to choose how to write the GCD.' },
        check: function () { return same(''); },
        after: function () {
          var c = st.rib;
          books.way.seen[c.key] = true;
          reveal(books.rib, c.key);   // the GCD is on screen now
          if (books.way.state[c.key] === 'right') done('factors');
          drawDiv();
        }
      });
    facts.appendChild(twoLines); facts.appendChild(wayAsk.node); facts.appendChild(restLines);
    var factsBtn = btn({ vi: 'Cách tính bằng thừa số nguyên tố', en: 'Use prime factors' }, 'facts-btn', function () { st.facts = !st.facts; drawFacts(); });
    divPane.appendChild(h('div.gl6-row', null, [factsBtn,
      btn({ vi: 'Làm lại', en: 'Start again' }, 'div-reset', function () { newRound(books.rib); newRound(books.way); st.piece = 0; st.found = []; drawDiv(); })]));
    divPane.appendChild(facts);

    function drawFacts() {
      var c = st.rib, r = model.byFactors(c.a, c.b), g = books.way.guess[c.key], shown = !!books.way.seen[c.key];
      facts.hidden = !st.facts;
      factsBtn.setAttribute('aria-expanded', st.facts ? 'true' : 'false');
      KL.ui.clear(twoLines); KL.ui.clear(restLines);
      r.steps.slice(0, 2).forEach(function (s) { twoLines.appendChild(bi(s, 'div')); });
      wayAsk.draw();
      restLines.hidden = !shown;
      if (!shown) return;
      if (books.way.state[c.key] !== 'right') {
        var w = c.ways[g], v = model.valueOf(w), W = model.formatFactors(w), bad = [c.a, c.b].filter(function (n) { return n % v !== 0; });
        restLines.appendChild(bi({ vi: W + (W === String(v) ? '' : ' = ' + v) + ', nhưng ' + bad.join(' và ') + ' không chia hết cho ' + v + '.', en: W + (W === String(v) ? '' : ' = ' + v) + ', but ' + bad.join(' and ') + (bad.length > 1 ? ' are' : ' is') + ' not divisible by ' + v + '.' }, 'div'));
      }
      r.steps.slice(2).forEach(function (s) { restLines.appendChild(bi(s, 'div')); });
    }

    wrap.appendChild(multPane); wrap.appendChild(divPane);
    function showView() { multPane.hidden = st.view !== 'mult'; divPane.hidden = st.view !== 'div'; }
    buildPieces();
    drawMult();
    drawDiv();
    showView();
    return { destroy: function () {} };
  }
  twoBeats.model = model;

  KL.registerWidget('m6-gcd-lcm/two-beats', twoBeats);
})(typeof window !== 'undefined' ? window : globalThis);
