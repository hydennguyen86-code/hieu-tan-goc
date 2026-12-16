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
    { id: 'gt4', vi: 'Lớn hơn 4', en: 'Greater than 4' },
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
      if (eventId === 'gt4') return x > 4;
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

  function trialLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      setupId: 'die',
      eventId: 'even',
      seed: 17,
      lastSim: null,
      changedEvent: false,
      changedSetup: false,
      ran20: false,
      ran200: false
    };

    var board = svg.create(400, 230, {
      alt: {
        vi: 'Các kết quả có thể, kết quả thuận lợi được tô đậm và thanh so sánh xác suất lí thuyết với thực nghiệm',
        en: 'Possible outcomes with favourable ones highlighted and bars comparing theoretical and experimental probability'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function fmtDec(x, lang) {
      var s = x.toFixed(2);
      return lang === 'vi' ? s.replace('.', ',') : s;
    }

    function draw() {
      KL.ui.clear(board);
      var all = outcomes(state.setupId);
      var fav = favourable(state.setupId, state.eventId);
      var favSet = {};
      fav.forEach(function (v) { favSet[v] = true; });
      var p = probability(fav.length, all.length);

      board.appendChild(el('rect', { width: 400, height: 230, rx: 14, fill: '#f8fafc' }));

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
          x: x, y: 20, width: chipW, height: 42, rx: 8,
          fill: ok ? '#dcfce7' : '#ffffff',
          stroke: ok ? '#15803d' : '#cbd5e1',
          'stroke-width': ok ? 2.5 : 1.5
        }));
        board.appendChild(svg.biText(x + chipW / 2, 47, String(val), {
          size: 18, weight: 700, fill: ok ? '#14532d' : '#475569'
        }));
      });

      /* Theoretical bar */
      var barX = 128, barW = 220;
      board.appendChild(svg.biText(118, 114, { vi: 'P(E)', en: 'P(E)' }, {
        size: 18, weight: 700, fill: '#1d4ed8', anchor: 'end'
      }));
      board.appendChild(el('rect', { x: barX, y: 94, width: barW, height: 26, rx: 6, fill: '#e2e8f0' }));
      board.appendChild(el('rect', {
        x: barX, y: 94, width: Math.round(barW * p.ratio), height: 26, rx: 6, fill: '#2563eb'
      }));
      board.appendChild(svg.biText(barX + barW + 8, 114, p.num + '/' + p.den, {
        size: 18, weight: 700, fill: '#1e3a8a', anchor: 'start'
      }));

      /* Experimental bar */
      board.appendChild(svg.biText(118, 164, { vi: 'k / n', en: 'k / n' }, {
        size: 18, weight: 700, fill: '#c2410c', anchor: 'end'
      }));
      board.appendChild(el('rect', { x: barX, y: 144, width: barW, height: 26, rx: 6, fill: '#e2e8f0' }));
      if (state.lastSim) {
        board.appendChild(el('rect', {
          x: barX, y: 144, width: Math.round(barW * state.lastSim.pExp), height: 26, rx: 6, fill: '#ea580c'
        }));
        board.appendChild(svg.biText(barX + barW + 8, 164, fmtDec(state.lastSim.pExp, 'en'), {
          size: 18, weight: 700, fill: '#9a3412', anchor: 'start'
        }));
      } else {
        board.appendChild(svg.biText(barX + barW / 2, 163, '—', {
          size: 18, weight: 700, fill: '#64748b'
        }));
      }

      /* Readout */
      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Thuận lợi: ' + fav.length + ' / ' + all.length + ' ⇒ P(E) = ' + p.num + '/' + p.den + ' ≈ ' + fmtDec(p.ratio, 'vi'),
        en: 'Favourable: ' + fav.length + ' / ' + all.length + ' ⇒ P(E) = ' + p.num + '/' + p.den + ' ≈ ' + fmtDec(p.ratio, 'en')
      }));

      KL.ui.clear(note);
      if (state.lastSim) {
        var est = estimateCount(state.lastSim.pExp, 1000);
        note.appendChild(bi({
          vi: 'Thử ' + state.lastSim.n + ' lần: xảy ra ' + state.lastSim.hits + ' lần (k/n ≈ ' + fmtDec(state.lastSim.pExp, 'vi') + '). Dự báo trên 1 000 lần: khoảng ' + est + ' lần.',
          en: 'Ran ' + state.lastSim.n + ' trials: ' + state.lastSim.hits + ' hits (k/n ≈ ' + fmtDec(state.lastSim.pExp, 'en') + '). Forecast in 1,000 trials: about ' + est + '.'
        }));
      } else {
        note.appendChild(bi({
          vi: 'Bấm chạy thử 20 lần rồi 200 lần để so sánh k/n với P(E).',
          en: 'Run 20 trials then 200 trials to compare k/n with P(E).'
        }));
      }
    }

    var setupBtns = SETUPS.map(function (s) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.setupId = s.id;
          state.lastSim = null;
          state.changedSetup = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: s.vi, en: s.en })]);
    });

    var eventBtns = EVENTS.map(function (ev) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.eventId = ev.id;
          state.lastSim = null;
          state.changedEvent = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: ev.vi, en: ev.en })]);
    });

    var simBtns = [20, 200].map(function (count) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () {
          state.seed += 13;
          state.lastSim = simulate(state.setupId, state.eventId, count, state.seed);
          if (count === 20) state.ran20 = true;
          if (count === 200) state.ran200 = true;
          draw();
          checkTasks();
        }
      }, [bi({ vi: 'Thử ' + count + ' lần', en: 'Run ' + count + ' trials' })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, setupBtns));
    host.appendChild(h('div.wk-controls', null, eventBtns));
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
    tasksDone: tasksDone
  };

  KL.registerWidget('m8-probability/trial-lab', trialLab);
})(typeof window === 'undefined' ? globalThis : window);
