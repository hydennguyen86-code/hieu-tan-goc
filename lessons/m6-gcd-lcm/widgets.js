/* [Opus] m6-gcd-lcm widgets: "two-beats" = two lamps blinking every a and b seconds on a time line (common multiples, LCM)
 * and two ribbons cut into equal pieces (common divisors, GCD), with the prime-factor way of finding both.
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
    /** Numbers the lamps can blink with (seconds) and the ribbon lengths (cm) the child can pick. */
    BEATS: [2, 3, 4, 5, 6, 8, 9, 10, 12, 15],
    LENGTHS: [8, 12, 18, 20, 24, 30, 36],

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
    /** Length of the time line: at least 2 rounds of the LCM (and about 24 s), one round when the LCM is 60 or more. */
    axisEnd: function (a, b) {
      var l = model.lcm(a, b);
      return l >= 60 ? l : l * Math.max(2, Math.ceil(24 / l));
    }
  };

  function twoBeats(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var RED = '#dc2626', RED_SOFT = '#fecaca', GREEN = '#16a34a', GREEN_SOFT = '#bbf7d0', GOLD = '#f59e0b', BLUE = '#2563eb';
    var st = { view: 'mult', a: 4, b: 6, t: 0, ra: 12, rb: 18, piece: 0, found: [], facts: false };
    KL.ui.addStyle('m6-gcd-lcm', '.gl6-lab .wk-seg button{min-height:44px;min-width:44px}.gl6-pane[hidden]{display:none}' +
      '.gl6-row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;margin-top:.6rem;align-items:flex-end}' +
      '.gl6-lab .wk-btn{min-height:46px}.gl6-facts{margin:.5rem 0 0;padding:.5rem .9rem;border-radius:12px;background:var(--soft);font-weight:700;line-height:1.5}' +
      '.gl6-facts[hidden]{display:none}.gl6-facts div{margin:.15rem 0}');
    var wrap = h('div.gl6-lab');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options().forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      var g = h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
      g.redraw = draw;
      return g;
    }
    function nums(list) { return function () { return list.map(function (n) { return { value: n, label: { vi: String(n), en: String(n) } }; }); }; }
    function btn(label, role, fn) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label)); }
    function text(x, y, s, size, fill, weight, anchor) {
      return el('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'font-size': size, 'font-weight': weight || 800, fill: fill || C.ink, text: String(s) });
    }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn cách xem', en: 'View' }, function () { return [
      { value: 'mult', label: { vi: 'Hai đèn nháy (bội chung)', en: 'Two blinking lamps (common multiples)' } },
      { value: 'div', label: { vi: 'Cắt hai dải ruy băng (ước chung)', en: 'Cut two ribbons (common divisors)' } }
    ]; }, function () { return st.view; }, function (v) { st.view = v; show(); }, 'view')]));

    /* the prime-factor way, shared by both views */
    var facts = h('div.gl6-facts', { 'data-role': 'facts', hidden: true });
    function drawFacts() {
      var a = st.view === 'mult' ? st.a : st.ra, b = st.view === 'mult' ? st.b : st.rb, r = model.byFactors(a, b);
      KL.ui.clear(facts);
      r.steps.forEach(function (s) { facts.appendChild(bi(s, 'div')); });
      facts.hidden = !st.facts;
    }
    function factsBtn() {
      return btn({ vi: 'Cách tính bằng thừa số nguyên tố', en: 'Use prime factors' }, 'facts-btn', function () {
        st.facts = !st.facts; drawFacts(); if (st.facts) ctx.done('factors');
      });
    }

    /* ---------- MULTIPLES: two lamps blink every a and every b seconds ---------- */
    var multPane = h('div.gl6-pane');
    var multSvg = S.create(640, 300, { alt: { vi: 'Hai đèn nháy trên một trục thời gian, đèn đỏ ở các bội của số thứ nhất, đèn xanh ở các bội của số thứ hai',
      en: 'Two lamps on a time line: the red one blinks at multiples of the first number, the green one at multiples of the second' } });
    var multOut = h('div.wk-readout', { 'data-role': 'mult-out' });
    var multMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function setPair(key) { return function (v) { st[key] = v; st.t = 0; drawMult(); }; }
    multPane.appendChild(multSvg);
    multPane.appendChild(h('div.gl6-row', null, [
      seg({ vi: 'Đèn đỏ nháy mỗi … giây', en: 'Red lamp blinks every … s' }, nums(model.BEATS), function () { return st.a; }, setPair('a'), 'a'),
      seg({ vi: 'Đèn xanh nháy mỗi … giây', en: 'Green lamp blinks every … s' }, nums(model.BEATS), function () { return st.b; }, setPair('b'), 'b')
    ]));
    multPane.appendChild(h('div.gl6-row', null, [
      btn({ vi: 'Nhịp tiếp theo', en: 'Next blink' }, 'next', function () { step(model.nextBeat(st.a, st.b, st.t)); }),
      btn({ vi: 'Tới lần cùng nháy', en: 'Jump to blinking together' }, 'together', function () { step(model.nextTogether(st.a, st.b, st.t)); }),
      btn({ vi: 'Làm lại', en: 'Start again' }, 'reset', function () { st.t = 0; drawMult(); })
    ]));
    multPane.appendChild(multOut); multPane.appendChild(multMsg);

    function step(t) {
      var end = model.axisEnd(st.a, st.b);
      st.t = t > end ? 0 : t;
      drawMult();
      var l = model.lcm(st.a, st.b);
      if (st.t === l && st.a !== st.b) {
        ctx.done('lcm');
        if (model.coprime(st.a, st.b)) ctx.done('coprime');
      }
    }

    function drawMult() {
      var a = st.a, b = st.b, t = st.t, N = model.axisEnd(a, b), l = model.lcm(a, b), g = model.gcd(a, b);
      var X0 = 120, X1 = 610, YA = 70, YB = 170, YAX = 232, unit = (X1 - X0) / N;
      var x = function (v) { return +(X0 + v * unit).toFixed(2); };
      var on = model.lit(a, b, t), i;
      S.clear(multSvg);
      /* the current second (drawn first: the gold guide of the LCM stays visible on top) */
      multSvg.appendChild(el('path', { d: 'M' + x(t) + ',' + (YA - 34) + ' L' + x(t) + ',' + (YAX - 4), stroke: BLUE, 'stroke-width': 3 }));
      multSvg.appendChild(el('path', { d: 'M' + (x(t) - 9) + ',' + (YA - 44) + ' L' + (x(t) + 9) + ',' + (YA - 44) + ' L' + x(t) + ',' + (YA - 32) + ' Z', fill: BLUE }));
      /* common multiples: dashed guides from the red row down to the axis (only the ones already reached are strong) */
      model.commonMultiples(a, b, N).forEach(function (m) {
        if (m === 0) return;
        var done = m <= t;
        multSvg.appendChild(el('path', { d: 'M' + x(m) + ',' + (YA - 22) + ' L' + x(m) + ',' + YAX, stroke: m === l && done ? GOLD : C.line,
          'stroke-width': m === l && done ? 5 : 2.5, 'stroke-dasharray': '7 6', opacity: done ? 1 : 0.45 }));
      });
      /* time axis */
      multSvg.appendChild(el('path', { d: 'M' + X0 + ',' + YAX + ' L' + (X1 + 14) + ',' + YAX, stroke: C.ink, 'stroke-width': 3 }));
      multSvg.appendChild(el('path', { d: 'M' + (X1 + 4) + ',' + (YAX - 7) + ' L' + (X1 + 16) + ',' + YAX + ' L' + (X1 + 4) + ',' + (YAX + 7), fill: 'none', stroke: C.ink, 'stroke-width': 3 }));
      model.commonMultiples(a, b, N).forEach(function (m) {
        multSvg.appendChild(el('path', { d: 'M' + x(m) + ',' + (YAX - 8) + ' L' + x(m) + ',' + (YAX + 8), stroke: C.ink, 'stroke-width': 3 }));
        multSvg.appendChild(text(x(m), YAX + 40, m, 28, m === l && t >= l ? '#b45309' : C.ink));
      });
      /* the beats of each lamp: filled once played, hollow ahead */
      [[a, YA, RED, RED_SOFT], [b, YB, GREEN, GREEN_SOFT]].forEach(function (row) {
        multSvg.appendChild(el('path', { d: 'M' + X0 + ',' + row[1] + ' L' + X1 + ',' + row[1], stroke: row[3], 'stroke-width': 4 }));
        model.multiples(row[0], N).forEach(function (m) {
          var played = m <= t;
          multSvg.appendChild(el('circle', { cx: x(m), cy: row[1], r: 8, fill: played ? row[2] : '#fff', stroke: row[2], 'stroke-width': 3, 'data-role': 'beat' }));
        });
      });
      /* the two lamps (lit when they blink at this second; both lit at 0, the start) */
      var litA = t === 0 || on.a, litB = t === 0 || on.b;
      [[YA, litA, RED, RED_SOFT, a], [YB, litB, GREEN, GREEN_SOFT, b]].forEach(function (L) {
        if (L[1]) for (i = 0; i < 8; i++) {
          var p0 = S.polar(48, L[0], 34, i * 45), p1 = S.polar(48, L[0], 46, i * 45);
          multSvg.appendChild(el('path', { d: 'M' + p0.x.toFixed(1) + ',' + p0.y.toFixed(1) + ' L' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1), stroke: L[2], 'stroke-width': 4, 'stroke-linecap': 'round' }));
        }
        multSvg.appendChild(el('circle', { cx: 48, cy: L[0], r: 28, fill: L[1] ? L[2] : L[3], stroke: L[2], 'stroke-width': 3, 'data-role': 'lamp', 'data-lit': L[1] ? 'yes' : 'no' }));
        multSvg.appendChild(text(48, L[0] + 10, L[4], 28, L[1] ? '#fff' : C.ink));
      });

      KL.ui.clear(multOut);
      var ma = model.multiples(a, N).filter(function (m) { return m <= t; }), mb = model.multiples(b, N).filter(function (m) { return m <= t; });
      var bc = model.commonMultiples(a, b, t);
      multOut.appendChild(bi({ vi: 'Giây thứ ' + t, en: 'Second ' + t }, 'span', 'wk-value'));
      multOut.appendChild(bi({ vi: 'Bội của ' + a + ': ' + joinVi(ma) + '; …', en: 'Multiples of ' + a + ': ' + joinEn(ma) + ', …' }, 'span', 'wk-value'));
      multOut.appendChild(bi({ vi: 'Bội của ' + b + ': ' + joinVi(mb) + '; …', en: 'Multiples of ' + b + ': ' + joinEn(mb) + ', …' }, 'span', 'wk-value'));
      multOut.appendChild(bi({ vi: 'Bội chung: ' + joinVi(bc) + '; …', en: 'Common multiples: ' + joinEn(bc) + ', …' }, 'span', 'wk-value'));
      var msg;
      if (t === 0) msg = { vi: 'Lúc bắt đầu (giây 0) hai đèn cùng nháy. Con bấm “Nhịp tiếp theo”. Giây thứ mấy chúng lại cùng nháy?',
        en: 'At the start (second 0) both lamps blink. Press “Next blink”. At which second do they blink together again?' };
      else if (on.both && t === l) msg = l < a * b
        ? { vi: 'Cùng nháy lần đầu ở giây ' + l + '! BCNN(' + a + ', ' + b + ') = ' + l + ', nhỏ hơn ' + a + ' · ' + b + ' = ' + (a * b) + ' vì ' + a + ' và ' + b + ' có ước chung ' + g + '.',
          en: 'Together for the first time at second ' + l + '! LCM(' + a + ', ' + b + ') = ' + l + ', less than ' + a + ' · ' + b + ' = ' + (a * b) + ' because ' + a + ' and ' + b + ' share the divisor ' + g + '.' }
        : { vi: 'Cùng nháy lần đầu ở giây ' + l + '! BCNN(' + a + ', ' + b + ') = ' + l + (a === b ? '.' : ', đúng bằng ' + a + ' · ' + b + ' vì ƯCLN(' + a + ', ' + b + ') = 1.'),
          en: 'Together for the first time at second ' + l + '! LCM(' + a + ', ' + b + ') = ' + l + (a === b ? '.' : ', exactly ' + a + ' · ' + b + ' because GCD(' + a + ', ' + b + ') = 1.') };
      else if (on.both) msg = { vi: 'Lại cùng nháy ở giây ' + t + '. Số ' + t + ' cũng là bội của ' + l + '.', en: 'Together again at second ' + t + '. ' + t + ' is also a multiple of ' + l + '.' };
      else if (on.a) msg = { vi: 'Giây ' + t + ': chỉ đèn đỏ nháy. ' + t + ' là bội của ' + a + ' nhưng không là bội của ' + b + '.', en: 'Second ' + t + ': only the red lamp. ' + t + ' is a multiple of ' + a + ' but not of ' + b + '.' };
      else msg = { vi: 'Giây ' + t + ': chỉ đèn xanh nháy. ' + t + ' là bội của ' + b + ' nhưng không là bội của ' + a + '.', en: 'Second ' + t + ': only the green lamp. ' + t + ' is a multiple of ' + b + ' but not of ' + a + '.' };
      KL.ui.clear(multMsg).appendChild(bi(msg));
      drawFacts();
    }

    /* ---------- DIVISORS: cut two ribbons into equal pieces with nothing left over ---------- */
    var divPane = h('div.gl6-pane');
    var divSvg = S.create(640, 230, { alt: { vi: 'Hai dải ruy băng vẽ đúng tỉ lệ, cắt thành các đoạn bằng nhau; phần thừa tô đỏ',
      en: 'Two ribbons drawn to scale and cut into equal pieces; any piece left over is red' } });
    var divOut = h('div.wk-readout', { 'data-role': 'div-out' });
    var divMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'div-msg' });
    var pieceSeg;
    function setRibbon(key) { return function (v) { st[key] = v; st.piece = 0; st.found = []; pieceSeg.redraw(); drawDiv(); }; }
    divPane.appendChild(divSvg);
    divPane.appendChild(h('div.gl6-row', null, [
      seg({ vi: 'Dải đỏ dài (cm)', en: 'Red ribbon (cm)' }, nums(model.LENGTHS), function () { return st.ra; }, setRibbon('ra'), 'ra'),
      seg({ vi: 'Dải xanh dài (cm)', en: 'Green ribbon (cm)' }, nums(model.LENGTHS), function () { return st.rb; }, setRibbon('rb'), 'rb')
    ]));
    pieceSeg = seg({ vi: 'Cắt mỗi đoạn dài (cm)', en: 'Cut pieces of (cm)' }, function () { return nums(model.pieceChoices(st.ra, st.rb))(); },
      function () { return st.piece; }, function (v) { cutAt(v); }, 'piece');
    divPane.appendChild(h('div.gl6-row', null, [pieceSeg]));
    divPane.appendChild(divOut); divPane.appendChild(divMsg);

    function cutAt(d) {
      st.piece = d;
      var ca = model.cut(st.ra, d), cb = model.cut(st.rb, d);
      if (ca.fits && cb.fits && st.found.indexOf(d) < 0) { st.found.push(d); st.found.sort(function (x, y) { return x - y; }); }
      drawDiv();
      if (d === model.gcd(st.ra, st.rb) && st.ra !== st.rb) ctx.done('gcd');
    }

    function drawDiv() {
      var A = st.ra, B = st.rb, d = st.piece, X0 = 76, unit = 500 / Math.max(A, B);   // both ribbons to the same scale
      S.clear(divSvg);
      [[A, 30, RED, RED_SOFT], [B, 130, GREEN, GREEN_SOFT]].forEach(function (R) {
        var len = R[0], y = R[1], c = d ? model.cut(len, d) : null, k;
        divSvg.appendChild(text(38, y + 36, len, 28, R[2]));
        if (!c) {
          divSvg.appendChild(el('rect', { x: X0, y: y, width: len * unit, height: 50, rx: 6, fill: R[3], stroke: R[2], 'stroke-width': 3 }));
          return;
        }
        for (k = 0; k < c.pieces; k++) {
          divSvg.appendChild(el('rect', { x: X0 + k * d * unit, y: y, width: d * unit, height: 50, fill: k % 2 ? R[3] : '#fff', stroke: R[2], 'stroke-width': 3, 'data-role': 'piece' }));
        }
        if (c.rest) {
          var rx = X0 + c.pieces * d * unit;
          divSvg.appendChild(el('rect', { x: rx, y: y, width: c.rest * unit, height: 50, fill: '#fee2e2', stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '6 5', 'data-role': 'rest' }));
          divSvg.appendChild(el('path', { d: 'M' + (rx + 4) + ',' + (y + 46) + ' L' + (rx + c.rest * unit - 4) + ',' + (y + 4), stroke: RED, 'stroke-width': 3 }));
          divSvg.appendChild(text(rx + c.rest * unit / 2, y + 82, '+' + c.rest, 26, RED));
        } else {
          divSvg.appendChild(el('path', { d: 'M' + (X0 + len * unit + 12) + ',' + (y + 27) + ' l10,12 l20,-26', fill: 'none', stroke: GREEN, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        }
      });
      KL.ui.clear(divOut);
      var msg;
      if (!d) msg = { vi: 'Con chọn độ dài mỗi đoạn. Đoạn dài nhất nào cắt vừa khít cả hai dải, không thừa chút nào?',
        en: 'Pick a piece length. What is the longest piece that cuts BOTH ribbons exactly, with nothing left over?' };
      else {
        var ca = model.cut(A, d), cb = model.cut(B, d), g = model.gcd(A, B);
        divOut.appendChild(bi({ vi: A + ' : ' + d + ' = ' + ca.pieces + (ca.rest ? ' (dư ' + ca.rest + ')' : ''), en: A + ' ÷ ' + d + ' = ' + ca.pieces + (ca.rest ? ' r ' + ca.rest : '') }, 'span', 'wk-value'));
        divOut.appendChild(bi({ vi: B + ' : ' + d + ' = ' + cb.pieces + (cb.rest ? ' (dư ' + cb.rest + ')' : ''), en: B + ' ÷ ' + d + ' = ' + cb.pieces + (cb.rest ? ' r ' + cb.rest : '') }, 'span', 'wk-value'));
        if (ca.fits && cb.fits && d === g) msg = { vi: 'Vừa khít cả hai, và không đoạn nào dài hơn làm được. ƯCLN(' + A + ', ' + B + ') = ' + g + '.',
          en: 'Both fit exactly, and no longer piece does. GCD(' + A + ', ' + B + ') = ' + g + '.' };
        else if (ca.fits && cb.fits) msg = { vi: 'Vừa khít cả hai: ' + d + ' là một ước chung của ' + A + ' và ' + B + '. Còn đoạn dài hơn cũng vừa khít không?',
          en: 'Both fit: ' + d + ' is a common divisor of ' + A + ' and ' + B + '. Is there a longer piece that also fits?' };
        else if (ca.fits) msg = { vi: 'Dải đỏ vừa khít nhưng dải xanh thừa ' + cb.rest + ' cm. ' + d + ' là ước của ' + A + ' nhưng không là ước của ' + B + '.',
          en: 'The red ribbon fits but the green one has ' + cb.rest + ' cm left. ' + d + ' divides ' + A + ' but not ' + B + '.' };
        else if (cb.fits) msg = { vi: 'Dải xanh vừa khít nhưng dải đỏ thừa ' + ca.rest + ' cm. ' + d + ' là ước của ' + B + ' nhưng không là ước của ' + A + '.',
          en: 'The green ribbon fits but the red one has ' + ca.rest + ' cm left. ' + d + ' divides ' + B + ' but not ' + A + '.' };
        else msg = { vi: 'Cả hai dải đều thừa.', en: 'Both ribbons have some left over.' };
      }
      if (st.found.length) divOut.appendChild(bi({ vi: 'Ước chung đã tìm: {' + joinVi(st.found) + '}', en: 'Common divisors found: {' + joinEn(st.found) + '}' }, 'span', 'wk-value'));
      KL.ui.clear(divMsg).appendChild(bi(msg));
      drawFacts();
    }

    var factsRow = h('div.gl6-row', null, [factsBtn()]);
    wrap.appendChild(multPane); wrap.appendChild(divPane); wrap.appendChild(factsRow); wrap.appendChild(facts);
    function show() {
      multPane.hidden = st.view !== 'mult'; divPane.hidden = st.view !== 'div';
      if (st.view === 'mult') drawMult(); else drawDiv();
    }
    show();
    return { destroy: function () {} };
  }
  twoBeats.model = model;

  KL.registerWidget('m6-gcd-lcm/two-beats', twoBeats);
})(typeof window !== 'undefined' ? window : globalThis);
