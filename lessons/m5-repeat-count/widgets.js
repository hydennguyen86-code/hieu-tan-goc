/* widgets.js — Interactive toss & spinner tally lab for m5-repeat-count. */
(function () {
  'use strict';

  var SIX_RUNS = [9, 12, 10, 8, 11, 13];
  var SIX_TOTAL = 20;

  function toss(mode, n, rnd) {
    var r = typeof rnd === 'function' ? rnd : Math.random;
    var threshold = mode === 'spinner' ? 0.25 : 0.5;
    var hits = 0;
    var list = [];
    for (var i = 0; i < n; i++) {
      var ok = r() < threshold;
      if (ok) hits++;
      list.push(ok ? 1 : 0);
    }
    return { hits: hits, total: n, list: list };
  }

  function makeChoices(hits, total) {
    var miss = total - hits;
    var correct = hits + '/' + total;
    var pool = [];
    if (miss > 0 && hits !== miss) {
      pool.push(hits + '/' + miss);
    }
    if (miss !== hits) {
      pool.push(miss + '/' + total);
    }
    var alt1 = (hits + 1 <= total ? hits + 1 : Math.max(0, hits - 1)) + '/' + total;
    var alt2 = (hits > 0 ? hits - 1 : Math.min(total, hits + 2)) + '/' + total;
    pool.push(alt1, alt2);
    var opts = [correct];
    for (var i = 0; i < pool.length && opts.length < 3; i++) {
      if (opts.indexOf(pool[i]) === -1) opts.push(pool[i]);
    }
    var shift = (hits + total) % 3;
    var ordered = [];
    for (var j = 0; j < 3; j++) {
      ordered.push(opts[(j + shift) % 3]);
    }
    return { options: ordered, answer: correct };
  }

  function biSpan(vi, en) {
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var sv = document.createElement('span');
    sv.className = 'vi';
    sv.textContent = vi;
    var se = document.createElement('span');
    se.className = 'en';
    se.textContent = en;
    wrap.appendChild(sv);
    wrap.appendChild(se);
    return wrap;
  }

  function makeBtn(role, vi, en, bg, fg, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-role', role);
    var isDark = bg === '#1d4ed8' || bg === '#0f766e' || bg === '#334155';
    var enColor = isDark ? '#ffffff' : '#475569';
    b.style.cssText =
      'min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid ' +
      (isDark ? bg : '#cbd5e1') + ';background:' + bg + ';color:' + fg +
      ';font-weight:700;font-size:15px;cursor:pointer;display:inline-flex;' +
      'flex-direction:column;align-items:center;justify-content:center;line-height:1.2;';
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    if (vi === en) { wrap.className = ''; wrap.textContent = vi; b.appendChild(wrap); b.onclick = onClick; return b; }
    var sv = document.createElement('span');
    sv.className = 'vi';
    sv.textContent = vi;
    var se = document.createElement('span');
    se.className = 'en';
    se.textContent = en;
    if (isDark) se.style.cssText = 'color:' + enColor + ';font-size:12px;font-weight:600;';
    wrap.appendChild(sv);
    wrap.appendChild(se);
    b.appendChild(wrap);
    b.onclick = onClick;
    return b;
  }

  function drawTallyGroup(g, x, y, count, color) {
    for (var i = 0; i < Math.min(count, 4); i++) {
      var lx = x + i * 9;
      var line = KL.svg.el('line', {
        x1: lx, y1: y, x2: lx, y2: y + 28,
        stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round'
      }, []);
      line.setAttribute('class', 'obj-tally');
      g.appendChild(line);
    }
    if (count === 5) {
      var diag = KL.svg.el('line', {
        x1: x - 3, y1: y + 24, x2: x + 31, y2: y + 4,
        stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round'
      }, []);
      diag.setAttribute('class', 'obj-tally');
      g.appendChild(diag);
    }
  }

  function drawTallyRow(svg, y, count, color, rowClass) {
    var row = KL.svg.el('g', {}, []);
    row.setAttribute('class', rowClass);
    var full = Math.floor(count / 5);
    var rem = count % 5;
    var idx = 0;
    for (var g = 0; g < full; g++) {
      var col = idx % 6;
      var subRow = Math.floor(idx / 6);
      drawTallyGroup(row, 132 + col * 42, y + subRow * 36, 5, color);
      idx++;
    }
    if (rem > 0) {
      var colR = idx % 6;
      var subRowR = Math.floor(idx / 6);
      drawTallyGroup(row, 132 + colR * 42, y + subRowR * 36, rem, color);
    }
    svg.appendChild(row);
  }

  function renderMainSvg(mode, hits, total) {
    var miss = total - hits;
    var hRows = Math.max(1, Math.ceil(Math.ceil(hits / 5) / 6));
    var mRows = Math.max(1, Math.ceil(Math.ceil(miss / 5) / 6));
    var row1H = Math.max(58, hRows * 38 + 20);
    var row2H = Math.max(58, mRows * 38 + 20);
    var H = 126 + row1H + row2H + 28;
    var svg = KL.svg.create(400, H);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: H - 8, rx: 14,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, []));

    if (mode === 'coin') {
      var coin = KL.svg.el('g', {}, [
        KL.svg.el('circle', { cx: 64, cy: 56, r: 34, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 3 }, []),
        KL.svg.el('circle', { cx: 64, cy: 56, r: 26, fill: 'none', stroke: '#f59e0b', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, []),
        KL.svg.el('polygon', { points: '64,39 69,51 82,51 71,59 75,71 64,63 53,71 57,59 46,51 59,51', fill: '#d97706' }, [])
      ]);
      coin.setAttribute('class', 'obj-coin');
      svg.appendChild(coin);
      svg.appendChild(KL.svg.biText(236, 46, {
        vi: 'Tung đồng xu',
        en: 'Coin toss'
      }, { size: 22, weight: 700, fill: '#0f172a', anchor: 'middle' }));
      svg.appendChild(KL.svg.biText(236, 86, {
        vi: 'Đếm vạch theo bó 5',
        en: 'Count tallies in fives'
      }, { size: 20, weight: 600, fill: '#475569', anchor: 'middle' }));
    } else {
      var sp = KL.svg.el('g', {}, [
        KL.svg.el('path', { d: 'M64,56 L64,22 A34,34 0 0,1 98,56 Z', fill: '#facc15', stroke: '#334155', 'stroke-width': 2 }, []),
        KL.svg.el('path', { d: 'M64,56 L98,56 A34,34 0 0,1 64,90 Z', fill: '#93c5fd', stroke: '#334155', 'stroke-width': 2 }, []),
        KL.svg.el('path', { d: 'M64,56 L64,90 A34,34 0 0,1 30,56 Z', fill: '#60a5fa', stroke: '#334155', 'stroke-width': 2 }, []),
        KL.svg.el('path', { d: 'M64,56 L30,56 A34,34 0 0,1 64,22 Z', fill: '#3b82f6', stroke: '#334155', 'stroke-width': 2 }, []),
        KL.svg.el('line', { x1: 64, y1: 56, x2: 84, y2: 36, stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, []),
        KL.svg.el('circle', { cx: 64, cy: 56, r: 5, fill: '#1e293b' }, [])
      ]);
      sp.setAttribute('class', 'obj-spinner');
      svg.appendChild(sp);
      svg.appendChild(KL.svg.biText(236, 46, {
        vi: 'Vòng quay 4 phần',
        en: 'Four-part spinner'
      }, { size: 22, weight: 700, fill: '#0f172a', anchor: 'middle' }));
      svg.appendChild(KL.svg.biText(236, 86, {
        vi: '1 phần vàng, 3 phần xanh',
        en: '1 yellow, 3 blue'
      }, { size: 20, weight: 600, fill: '#475569', anchor: 'middle' }));
    }

    var y1 = 122;
    svg.appendChild(KL.svg.el('rect', {
      x: 14, y: y1, width: 372, height: row1H, rx: 10,
      fill: '#fffbeb', stroke: '#f59e0b', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(24, y1 + 26, mode === 'coin'
      ? { vi: 'Ngửa', en: 'Heads' }
      : { vi: 'Vàng', en: 'Yellow' },
      { size: 22, weight: 700, fill: '#b45309', anchor: 'start' }));
    drawTallyRow(svg, y1 + 14, hits, '#b45309', 'tally-hit');

    var y2 = y1 + row1H + 10;
    svg.appendChild(KL.svg.el('rect', {
      x: 14, y: y2, width: 372, height: row2H, rx: 10,
      fill: '#eff6ff', stroke: '#3b82f6', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(24, y2 + 26, mode === 'coin'
      ? { vi: 'Sấp', en: 'Tails' }
      : { vi: 'Xanh', en: 'Blue' },
      { size: 22, weight: 700, fill: '#1d4ed8', anchor: 'start' }));
    drawTallyRow(svg, y2 + 14, miss, '#1d4ed8', 'tally-miss');

    return svg;
  }

  function renderPredictSvg(revealed) {
    var svg = KL.svg.create(400, 288);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: 280, rx: 14,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(200, 32, {
      vi: '6 lượt tung 20 lần (minh hoạ)',
      en: '6 runs of 20 tosses (sample)'
    }, { size: 22, weight: 700, fill: '#0f172a', anchor: 'middle' }));

    var baseY = 204;
    svg.appendChild(KL.svg.el('line', {
      x1: 36, y1: baseY, x2: 372, y2: baseY,
      stroke: '#64748b', 'stroke-width': 2
    }, []));
    svg.appendChild(KL.svg.el('line', {
      x1: 36, y1: baseY - 10 * 9, x2: 372, y2: baseY - 10 * 9,
      stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
    }, []));
    svg.appendChild(KL.svg.el('text', {
      x: 28, y: baseY - 10 * 9 + 6, 'text-anchor': 'end',
      'font-size': 20, 'font-weight': 700, fill: '#64748b', text: '10'
    }, []));

    for (var i = 0; i < SIX_RUNS.length; i++) {
      var val = SIX_RUNS[i];
      var bx = 52 + i * 52;
      var barH = revealed ? val * 9 : 18;
      var bar = KL.svg.el('g', {}, [
        KL.svg.el('rect', {
          x: bx, y: baseY - barH, width: 34, height: barH, rx: 6,
          fill: revealed ? (val === 10 ? '#0d9488' : '#2563eb') : '#cbd5e1'
        }, []),
        KL.svg.el('text', {
          x: bx + 17, y: baseY - barH - 6, 'text-anchor': 'middle',
          'font-size': 20, 'font-weight': 700, fill: '#0f172a',
          text: revealed ? String(val) : '?'
        }, []),
        KL.svg.el('text', {
          x: bx + 17, y: baseY + 22, 'text-anchor': 'middle',
          'font-size': 20, 'font-weight': 600, fill: '#475569',
          text: String(i + 1)
        }, [])
      ]);
      bar.setAttribute('class', 'obj-run');
      svg.appendChild(bar);
    }

    svg.appendChild(KL.svg.biText(200, 252, {
      vi: 'Số lần ra mặt ngửa mỗi lượt',
      en: 'Heads in each run'
    }, { size: 20, weight: 600, fill: '#334155', anchor: 'middle' }));
    return svg;
  }

  function mount(host, ctx) {
    var state = {
      tab: 'coin',
      hits: 0,
      total: 0,
      choices: null,
      picked: null,
      status: null,
      predGuess: null,
      predShown: false
    };

    function markDone(id) {
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    function doToss(n) {
      if (state.total + n > 60) n = Math.max(0, 60 - state.total);
      if (n <= 0) return;
      var res = toss(state.tab, n);
      state.hits += res.hits;
      state.total += res.total;
      state.picked = null;
      state.status = null;
      state.choices = state.total >= 10 ? makeChoices(state.hits, state.total) : null;
      render();
    }

    function render() {
      host.innerHTML = '';
      var box = document.createElement('div');
      box.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

      var tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
      tabs.appendChild(makeBtn('tab-coin', 'Đồng xu', 'Coin',
        state.tab === 'coin' ? '#1d4ed8' : '#f1f5f9',
        state.tab === 'coin' ? '#ffffff' : '#0f172a',
        function () {
          state.tab = 'coin';
          state.hits = 0; state.total = 0; state.choices = null; state.picked = null; state.status = null;
          render();
        }));
      tabs.appendChild(makeBtn('tab-spinner', 'Vòng quay', 'Spinner',
        state.tab === 'spinner' ? '#1d4ed8' : '#f1f5f9',
        state.tab === 'spinner' ? '#ffffff' : '#0f172a',
        function () {
          state.tab = 'spinner';
          state.hits = 0; state.total = 0; state.choices = null; state.picked = null; state.status = null;
          render();
        }));
      tabs.appendChild(makeBtn('tab-predict', 'Đoán trước', 'Predict',
        state.tab === 'predict' ? '#0f766e' : '#f1f5f9',
        state.tab === 'predict' ? '#ffffff' : '#0f172a',
        function () {
          state.tab = 'predict';
          render();
        }));
      box.appendChild(tabs);

      if (state.tab === 'predict') {
        var q = document.createElement('p');
        q.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
        q.appendChild(biSpan(
          'Hai bạn cùng tung đồng xu 20 lần. Số lần ngửa của hai bạn thế nào?',
          'Two pupils each toss a coin 20 times. How do their heads counts compare?'
        ));
        box.appendChild(q);

        var pRow = document.createElement('div');
        pRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
        var pOpts = [
          { id: 'same', vi: 'Luôn bằng nhau', en: 'Always equal' },
          { id: 'diff', vi: 'Có thể khác nhau', en: 'Can be different' },
          { id: 'ten', vi: 'Đều đúng 10 lần', en: 'Both exactly 10' }
        ];
        pOpts.forEach(function (o) {
          var active = state.predGuess === o.id;
          pRow.appendChild(makeBtn('pred-' + o.id, o.vi, o.en,
            active ? '#1d4ed8' : '#ffffff',
            active ? '#ffffff' : '#0f172a',
            function () { state.predGuess = o.id; render(); }));
        });
        box.appendChild(pRow);

        var revBtn = makeBtn('pred-reveal', 'Xem 6 lượt mẫu', 'Show 6 sample runs',
          state.predGuess ? '#0f766e' : '#cbd5e1',
          state.predGuess ? '#ffffff' : '#475569',
          function () {
            if (!state.predGuess) return;
            state.predShown = true;
            markDone('t-predict');
            render();
          });
        box.appendChild(revBtn);
        box.appendChild(renderPredictSvg(state.predShown));

        if (state.predShown) {
          var note = document.createElement('div');
          note.style.cssText = 'padding:10px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-weight:600;';
          note.appendChild(biSpan(
            'Sáu lượt ghi lại để minh hoạ cho ra 9, 12, 10, 8, 11, 13 lần ngửa. Kết quả mỗi lượt có thể khác nhau.',
            'Six recorded sample runs gave 9, 12, 10, 8, 11, and 13 heads. Runs can differ naturally.'
          ));
          box.appendChild(note);
        }
      } else {
        var ctrl = document.createElement('div');
        ctrl.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;';
        ctrl.appendChild(makeBtn('toss-1', 'Thử 1 lần', 'Try 1 time', '#1d4ed8', '#ffffff', function () { doToss(1); }));
        ctrl.appendChild(makeBtn('toss-10', 'Thử 10 lần', 'Try 10 times', '#0f766e', '#ffffff', function () { doToss(10); }));
        ctrl.appendChild(makeBtn('toss-reset', 'Làm lại', 'Reset', '#f1f5f9', '#0f172a', function () {
          state.hits = 0; state.total = 0; state.choices = null; state.picked = null; state.status = null;
          render();
        }));
        box.appendChild(ctrl);

        box.appendChild(renderMainSvg(state.tab, state.hits, state.total));

        if (state.total >= 60) {
          var full = document.createElement('div');
          full.style.cssText = 'padding:8px 12px;border-radius:10px;background:#f1f5f9;color:#334155;';
          full.appendChild(biSpan('Đủ 60 lần rồi. Muốn thử tiếp, con bấm Làm lại.', 'That is 60 tries. Press Reset to start again.'));
          box.appendChild(full);
        }
        if (state.total < 10) {
          var hint = document.createElement('div');
          hint.style.cssText = 'padding:8px 12px;border-radius:10px;background:#f1f5f9;color:#334155;';
          hint.appendChild(biSpan(
            'Hãy thử ít nhất 10 lần rồi đếm vạch để chọn tỉ số.',
            'Try at least 10 times, then count the tallies to pick the ratio.'
          ));
          box.appendChild(hint);
        } else if (state.choices) {
          var ask = document.createElement('p');
          ask.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
          ask.appendChild(state.tab === 'coin'
            ? biSpan('Con đếm vạch rồi chọn tỉ số số lần ngửa trên tổng số lần:', 'Count the tallies and pick the heads-to-total ratio:')
            : biSpan('Con đếm vạch rồi chọn tỉ số số lần vào ô vàng trên tổng số lần:', 'Count the tallies and pick the yellow-to-total ratio:'));
          box.appendChild(ask);

          var cRow = document.createElement('div');
          cRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
          state.choices.options.forEach(function (opt, idx) {
            var active = state.picked === opt;
            cRow.appendChild(makeBtn('choice-' + idx, opt, opt,
              active ? '#1d4ed8' : '#ffffff',
              active ? '#ffffff' : '#0f172a',
              function () {
                state.picked = opt;
                if (opt === state.choices.answer) {
                  state.status = 'ok';
                  markDone(state.tab === 'coin' ? 't-coin' : 't-spin');
                } else {
                  state.status = 'wrong';
                }
                render();
              }));
          });
          box.appendChild(cRow);

          if (state.status) {
            var fb = document.createElement('div');
            fb.style.cssText = state.status === 'ok'
              ? 'padding:10px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-weight:600;'
              : 'padding:10px 12px;border-radius:10px;background:#fff7ed;border:1px solid #f59e0b;color:#9a3412;font-weight:600;';
            fb.appendChild(state.status === 'ok'
              ? biSpan('Đúng rồi! Con đã đếm chính xác cả vạch từng hàng và tổng số lần.', 'Correct! You counted both the row tallies and the total trials.')
              : biSpan('Chưa khớp. Con đếm lại từng bó 5 vạch ở cả hai hàng rồi cộng tổng.', 'Not quite. Recount each bundle of 5 tallies in both rows and add the total.'));
            box.appendChild(fb);
          }
        }
      }

      host.appendChild(box);
    }

    render();
  }

  mount.model = {
    SIX_RUNS: SIX_RUNS,
    SIX_TOTAL: SIX_TOTAL,
    toss: toss,
    makeChoices: makeChoices,
    renderMainSvg: renderMainSvg,
    renderPredictSvg: renderPredictSvg
  };

  KL.widgets['m5-repeat-count/toss'] = mount;
})();
