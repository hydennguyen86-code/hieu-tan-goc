/* [Gemini] m8-probability/trial-lab — Phòng thí nghiệm xác suất lí thuyết và thực nghiệm */
(function (root) {
  'use strict';
  var KL = root.KL;

  var SETUPS = [
    { id: 'die', n: 6, vi: 'Xúc xắc 6 mặt (1–6)', en: '6-sided die (1–6)' },
    { id: 'spinner', n: 8, vi: 'Vòng quay 8 phần (1–8)', en: '8-sector spinner (1–8)' },
    { id: 'cards', n: 10, vi: '10 thẻ số (1–10)', en: '10 number cards (1–10)' }
  ];

  var EVENTS = [
    { id: 'even', vi: 'Số chẵn', en: 'Even number' },
    { id: 'mult4', vi: 'Chia hết cho 4', en: 'Multiple of 4' },
    { id: 'prime', vi: 'Số nguyên tố', en: 'Prime number' }
  ];

  function isPrime(x) {
    if (x < 2) return false;
    for (var i = 2; i * i <= x; i++) if (x % i === 0) return false;
    return true;
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) { var t = a % b; a = b; b = t; }
    return a || 1;
  }

  function setups() {
    return SETUPS.map(function (s) { return { id: s.id, n: s.n, vi: s.vi, en: s.en }; });
  }

  function outcomes(setupId) {
    var s = SETUPS.find(function (x) { return x.id === setupId; }) || SETUPS[0];
    var out = [];
    for (var i = 1; i <= s.n; i++) out.push(i);
    return out;
  }

  function favourable(setupId, eventId) {
    var all = outcomes(setupId);
    return all.filter(function (x) {
      if (eventId === 'even') return x % 2 === 0;
      if (eventId === 'mult4') return x % 4 === 0;
      if (eventId === 'prime') return isPrime(x);
      return false;
    });
  }

  function probability(fav, total) {
    if (total <= 0) return { num: 0, den: 1, ratio: 0 };
    var g = gcd(fav, total);
    return { num: fav / g, den: total / g, ratio: fav / total };
  }

  function rng(seed) {
    var s = (Number(seed) || 1) >>> 0;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function simulate(setupId, eventId, n, seed) {
    var all = outcomes(setupId);
    var fav = favourable(setupId, eventId);
    var favSet = {};
    fav.forEach(function (x) { favSet[x] = true; });
    var next = rng(seed);
    var hits = 0;
    var trials = Math.max(1, Math.round(n));
    for (var i = 0; i < trials; i++) {
      var pick = all[Math.floor(next() * all.length)];
      if (favSet[pick]) hits++;
    }
    return { hits: hits, n: trials, pExp: hits / trials };
  }

  function estimateCount(pExp, N) {
    return Math.round(pExp * N);
  }

  function tasksDone(state) {
    var out = {};
    if (state.changedEvent) out['t-list'] = true;
    if (state.changedSetup) out['t-ratio'] = true;
    if (state.ran20) out['t-run20'] = true;
    if (state.ran200) out['t-run200'] = true;
    return out;
  }

  /** At most 3 decimals, no trailing zeros: 0.4 -> '0,4' (vi) or '0.4' (en). k/20 and k/200 are always exact this way. */
  function decimal(x, lang) {
    var s = String(Math.round(x * 1000) / 1000);
    return lang === 'vi' ? s.replace('.', ',') : s;
  }
  /** True when the value has at most 3 decimals, so '=' may be written instead of '≈'. */
  function isExact(x) { return Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-9; }

  function trialLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      setupId: 'cards',
      eventId: 'prime',
      seed: 17,
      runs: {},             /* { 20: result, 200: result } for the setup and event on screen */
      changedEvent: false,
      changedSetup: false,
      ran20: false,
      ran200: false         /* the task compares two runs, so it needs both of them */
    };

    var board = svg.create(400, 226, {
      alt: {
        vi: 'Các kết quả có thể, kết quả thuận lợi được tô đậm; ba thanh so P(E) với k/n của lần chạy 20 và 200 lần thử',
        en: 'Possible outcomes with favourable ones highlighted; three bars compare P(E) with k/n from the 20-trial and 200-trial runs'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    var doneSent = {};
    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id] && !doneSent[id]) { doneSent[id] = true; ctx.done(id); } });
    }

    function label(x, y, text, fill, anchor) {
      board.appendChild(el('text', { x: x, y: y, 'font-size': 21, 'font-weight': 700, 'text-anchor': anchor || 'middle', fill: fill, text: text }));
    }
    /* A number whose decimal mark differs between the languages: same place, one language at a time. */
    function decimalLabel(x, y, value, fill) {
      var vi = decimal(value, 'vi'), en = decimal(value, 'en');
      if (vi === en) { label(x, y, vi, fill, 'start'); return; }
      var at = { x: x, y: y, 'font-size': 21, 'font-weight': 700, 'text-anchor': 'start', fill: fill };
      board.appendChild(el('g', { class: 'bi-svg' }, [
        el('text', Object.assign({ class: 'vi', text: vi }, at)),
        el('text', Object.assign({ class: 'en en-swap', text: en }, at))
      ]));
    }

    var BAR_X = 90, BAR_W = 210;
    function bar(y, name, ratio, color, ink) {
      label(82, y + 20, name, ink, 'end');
      board.appendChild(el('rect', { x: BAR_X, y: y, width: BAR_W, height: 26, rx: 6, fill: '#e2e8f0' }));
      if (ratio != null) board.appendChild(el('rect', { class: 'lab-bar', x: BAR_X, y: y, width: BAR_W * ratio, height: 26, fill: color }));
    }

    function draw() {
      KL.ui.clear(board);
      var all = outcomes(state.setupId);
      var fav = favourable(state.setupId, state.eventId);
      var favSet = {};
      fav.forEach(function (v) { favSet[v] = true; });
      var p = probability(fav.length, all.length);

      board.appendChild(el('rect', { width: 400, height: 226, rx: 14, fill: '#f8fafc' }));

      /* Row of outcome chips */
      var n = all.length;
      var gap = 6;
      var chipW = Math.min(46, Math.floor((368 - gap * (n - 1)) / n));
      var totalW = chipW * n + gap * (n - 1);
      var startX = Math.round((400 - totalW) / 2);
      all.forEach(function (val, idx) {
        var x = startX + idx * (chipW + gap);
        var ok = !!favSet[val];
        board.appendChild(el('rect', {
          x: x, y: 18, width: chipW, height: 44, rx: 8,
          fill: ok ? '#dcfce7' : '#ffffff',
          stroke: ok ? '#15803d' : '#cbd5e1',
          'stroke-width': ok ? 2.5 : 1.5
        }));
        label(x + chipW / 2, 47, String(val), ok ? '#14532d' : '#475569');
      });

      bar(84, 'P(E)', p.ratio, '#2563eb', '#1d4ed8');
      label(BAR_X + BAR_W + 8, 104, p.num + '/' + p.den, '#1e3a8a', 'start');
      [20, 200].forEach(function (count, i) {
        var y = 130 + i * 46, run = state.runs[count];
        bar(y, 'k/' + count, run ? run.pExp : null, '#ea580c', '#c2410c');
        if (run) decimalLabel(BAR_X + BAR_W + 8, y + 20, run.pExp, '#9a3412');
      });

      KL.ui.clear(readout);
      var sign = isExact(p.ratio) ? ' = ' : ' ≈ ';
      readout.appendChild(bi({
        vi: 'Thuận lợi: ' + fav.length + ' trong ' + all.length + ' ⇒ P(E) = ' + p.num + '/' + p.den + sign + decimal(p.ratio, 'vi'),
        en: 'Favourable: ' + fav.length + ' of ' + all.length + ' ⇒ P(E) = ' + p.num + '/' + p.den + sign + decimal(p.ratio, 'en')
      }));

      KL.ui.clear(note);
      note.appendChild(bi(message()));
      [setupBtns, eventBtns].forEach(function (group, i) {
        var on = i ? state.eventId : state.setupId;
        group.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-value') === on)); });
      });
    }

    function message() {
      var a = state.runs[20], b = state.runs[200];
      function line(r, lang) {
        return lang === 'vi'
          ? 'Thử ' + r.n + ' lần, E xảy ra ' + r.hits + ' lần: k/n = ' + decimal(r.pExp, 'vi') + '.'
          : r.n + ' trials, E happened ' + r.hits + ' times: k/n = ' + decimal(r.pExp, 'en') + '.';
      }
      if (a && b) return {
        vi: line(a, 'vi') + ' ' + line(b, 'vi') + ' Khi thử rất nhiều lần, k/n thường gần P(E) hơn, có lúc vẫn lệch.',
        en: line(a, 'en') + ' ' + line(b, 'en') + ' With very many trials k/n is usually closer to P(E), but it can still be off.'
      };
      if (a) return { vi: line(a, 'vi') + ' Con so với P(E), rồi thử 200 lần.', en: line(a, 'en') + ' Compare with P(E), then run 200 trials.' };
      if (b) return { vi: line(b, 'vi') + ' Con thử thêm 20 lần để so hai kết quả.', en: line(b, 'en') + ' Now run 20 trials to compare the two results.' };
      return { vi: 'E là biến cố con chọn. Thử 20 lần, rồi 200 lần, để so k/n với P(E).', en: 'E is the event you pick. Run 20 trials, then 200, to compare k/n with P(E).' };
    }

    function choice(item, onPick) {
      return h('button', { type: 'button', 'data-value': item.id, 'aria-pressed': 'false', onclick: onPick }, [bi({ vi: item.vi, en: item.en })]);
    }
    var setupBtns = SETUPS.map(function (s) {
      return choice(s, function () {
        if (s.id === state.setupId) return;
        state.changedSetup = state.changedSetup || s.id !== 'cards';
        state.setupId = s.id;
        state.runs = {};
        draw();
        checkTasks();
      });
    });
    var eventBtns = EVENTS.map(function (ev) {
      return choice(ev, function () {
        if (ev.id === state.eventId) return;
        state.changedEvent = true;
        state.eventId = ev.id;
        state.runs = {};
        draw();
        checkTasks();
      });
    });
    var simBtns = [20, 200].map(function (count) {
      return h('button.wk-btn', {
        type: 'button',
        'data-value': 'run' + count,
        onclick: function () {
          state.seed += 13;
          state.runs[count] = simulate(state.setupId, state.eventId, count, state.seed);
          if (count === 20) state.ran20 = true;
          if (state.runs[20] && state.runs[200]) state.ran200 = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: 'Thử ' + count + ' lần', en: 'Run ' + count + ' trials' })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', null, setupBtns)]));
    host.appendChild(h('div.wk-controls', null, [h('div.wk-seg', null, eventBtns)]));
    host.appendChild(h('div.wk-controls', null, simBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  trialLab.model = {
    setups: setups,
    outcomes: outcomes,
    favourable: favourable,
    gcd: gcd,
    probability: probability,
    rng: rng,
    simulate: simulate,
    estimateCount: estimateCount,
    decimal: decimal,
    isExact: isExact,
    tasksDone: tasksDone
  };

  KL.registerWidget('m8-probability/trial-lab', trialLab);
})(typeof window === 'undefined' ? globalThis : window);
