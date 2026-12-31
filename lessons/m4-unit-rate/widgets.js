/* widgets.js — Interactive equal-parts bar builder for m4-unit-rate. */
(function () {
  'use strict';

  var PROBLEMS = [
    {
      id: 'p-cake', kind: 'forward',
      n: 4, total: 480, targetN: 7,
      unitVi: 'g', unitEn: 'g',
      itemVi: 'hộp bánh', itemEn: 'cake boxes',
      promptVi: '4 hộp bánh nặng 480 g. Hỏi 7 hộp bánh như thế nặng bao nhiêu g?',
      promptEn: '4 cake boxes weigh 480 g. How much do 7 identical boxes weigh?'
    },
    {
      id: 'p-oil', kind: 'forward',
      n: 3, total: 6, targetN: 8,
      unitVi: 'lít', unitEn: 'litres',
      itemVi: 'chai dầu', itemEn: 'oil bottles',
      promptVi: '3 chai dầu có 6 lít. Hỏi 8 chai dầu như thế có bao nhiêu lít?',
      promptEn: '3 oil bottles hold 6 litres. How many litres do 8 bottles hold?'
    },
    {
      id: 'p-cloth', kind: 'forward',
      n: 5, total: 15, targetN: 9,
      unitVi: 'm', unitEn: 'm',
      itemVi: 'tấm vải', itemEn: 'cloth strips',
      promptVi: '5 tấm vải dài 15 m. Hỏi 9 tấm vải như thế dài bao nhiêu m?',
      promptEn: '5 cloth strips are 15 m long. How long are 9 identical strips?'
    },
    {
      id: 'p-egg', kind: 'inverse',
      n: 3, total: 36, targetTotal: 84,
      unitVi: 'quả', unitEn: 'eggs',
      itemVi: 'khay trứng', itemEn: 'egg trays',
      promptVi: '3 khay có 36 quả trứng. Cần mấy khay như thế để có 84 quả?',
      promptEn: '3 trays hold 36 eggs. How many trays are needed for 84 eggs?'
    },
    {
      id: 'p-rope', kind: 'inverse',
      n: 4, total: 60, targetTotal: 135,
      unitVi: 'm', unitEn: 'm',
      itemVi: 'cuộn dây', itemEn: 'rope rolls',
      promptVi: '4 cuộn dây dài 60 m. Cần mấy cuộn như thế để dài 135 m?',
      promptEn: '4 rope rolls measure 60 m. How many rolls make 135 m?'
    }
  ];

  function one(total, n) {
    return total / n;
  }

  function forMany(total, n, m) {
    return one(total, n) * m;
  }

  function howMany(total, n, target) {
    return target / one(total, n);
  }

  function makeUnitChoices(total, n) {
    var u = one(total, n);
    var opts = [u];
    var cand = [u + n, Math.max(1, u - 1), u * 2, u + 2, u + 10];
    for (var i = 0; i < cand.length && opts.length < 3; i++) {
      if (cand[i] > 0 && opts.indexOf(cand[i]) === -1) opts.push(cand[i]);
    }
    var shift = (total + n) % 3;
    return [opts[shift % 3], opts[(shift + 1) % 3], opts[(shift + 2) % 3]];
  }

  /** Three totals to choose from in a "how much for m parts" task. */
  function makeFinalChoices(p) {
    var ans = forMany(p.total, p.n, p.targetN), u = one(p.total, p.n);
    var opts = [ans];
    [p.total + (p.targetN - p.n), ans - u, ans + u].forEach(function (v) {
      if (opts.length < 3 && v > 0 && opts.indexOf(v) === -1) opts.push(v);
    });
    var shift = (ans + p.n) % 3;
    return { answer: ans, options: [opts[shift % 3], opts[(shift + 1) % 3], opts[(shift + 2) % 3]] };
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
    var isDark = bg === '#1d4ed8' || bg === '#0f766e' || bg === '#15803d';
    b.style.cssText =
      'min-height:44px;padding:7px 12px;border-radius:10px;border:2px solid ' +
      (isDark ? bg : '#cbd5e1') + ';background:' + bg + ';color:' + fg +
      ';font-weight:700;font-size:14px;cursor:pointer;display:inline-flex;' +
      'flex-direction:column;align-items:center;justify-content:center;line-height:1.2;';
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var sv = document.createElement('span');
    sv.className = 'vi';
    sv.textContent = vi;
    var se = document.createElement('span');
    se.className = 'en';
    se.textContent = en;
    if (isDark) se.style.cssText = 'color:#ffffff;font-size:12px;font-weight:600;';
    wrap.appendChild(sv);
    wrap.appendChild(se);
    b.appendChild(wrap);
    b.onclick = onClick;
    return b;
  }

  function renderBarSvg(p, split, unitOk, count) {
    var svg = KL.svg.create(400, 198);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: 190, rx: 14,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(200, 32, {
      vi: p.n + ' ' + p.itemVi + ': ' + p.total + ' ' + p.unitVi,
      en: p.n + ' ' + p.itemEn + ': ' + p.total + ' ' + p.unitEn
    }, { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }));

    var barW = 360;
    var shown = unitOk ? count : p.n;
    var segW = barW / Math.max(shown, p.n);
    var u = one(p.total, p.n);

    if (!split) {
      var whole = KL.svg.el('g', {}, [
        KL.svg.el('rect', { x: 20, y: 82, width: barW, height: 48, rx: 10, fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }, []),
        KL.svg.el('text', { x: 200, y: 114, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#1e3a8a', text: String(p.total) }, [])
      ]);
      whole.setAttribute('class', 'obj-whole');
      svg.appendChild(whole);
    } else {
      for (var i = 0; i < shown; i++) {
        var x = 20 + i * segW;
        var isExtra = i >= p.n;
        var g = KL.svg.el('g', {}, [
          KL.svg.el('rect', {
            x: x + 2, y: 82, width: segW - 4, height: 48, rx: 8,
            fill: isExtra ? '#dcfce7' : '#dbeafe',
            stroke: isExtra ? '#15803d' : '#1d4ed8',
            'stroke-width': 2
          }, []),
          KL.svg.el('text', {
            x: x + segW / 2, y: 113, 'text-anchor': 'middle',
            'font-size': shown > 9 ? 16 : 18, 'font-weight': 800,
            fill: '#0f172a', text: unitOk ? String(u) : '?'
          }, [])
        ]);
        g.setAttribute('class', 'obj-part');
        svg.appendChild(g);
      }
    }

    svg.appendChild(KL.svg.biText(200, 158, {
      vi: 'Đang có: ' + shown + ' phần',
      en: 'Now: ' + shown + ' parts'
    }, { size: 20, weight: 700, fill: '#334155', anchor: 'middle' }));
    return svg;
  }

  function renderPredictSvg(revealed) {
    var svg = KL.svg.create(400, 224);
    svg.appendChild(KL.svg.el('rect', {
      x: 4, y: 4, width: 392, height: 216, rx: 14,
      fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5
    }, []));
    svg.appendChild(KL.svg.biText(200, 32, {
      vi: revealed ? '4 thùng đầy 12 chậu' : '2 thùng đầy 6 chậu',
      en: revealed ? '4 tubs fill 12 buckets' : '2 tubs fill 6 buckets'
    }, { size: 22, weight: 800, fill: '#0f172a', anchor: 'middle' }));

    var tubs = revealed ? 4 : 2;
    for (var t = 0; t < tubs; t++) {
      var tx = 24 + t * 92;
      var tg = KL.svg.el('g', {}, [
        KL.svg.el('rect', { x: tx, y: 78, width: 78, height: 34, rx: 8, fill: '#bae6fd', stroke: '#0369a1', 'stroke-width': 2 }, []),
        KL.svg.el('text', { x: tx + 39, y: 101, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#0c4a6e', text: String(t + 1) }, [])
      ]);
      tg.setAttribute('class', 'obj-tub');
      svg.appendChild(tg);

      for (var b = 0; b < 3; b++) {
        var bx = tx + 6 + b * 24;
        var bg = KL.svg.el('g', {}, [
          KL.svg.el('rect', { x: bx, y: 132, width: 18, height: 26, rx: 4, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 1.5 }, [])
        ]);
        bg.setAttribute('class', 'obj-bucket');
        svg.appendChild(bg);
      }
    }
    svg.appendChild(KL.svg.biText(200, 188, {
      vi: revealed ? 'Mỗi thùng đầy 3 chậu' : 'Thêm 2 thùng nữa thì sao?',
      en: revealed ? 'Each tub fills 3 buckets' : 'What if we add 2 more tubs?'
    }, { size: 20, weight: 700, fill: '#0369a1', anchor: 'middle' }));
    return svg;
  }

  function mount(host, ctx) {
    var state = {
      tab: 'bars',
      idx: 0,
      split: false,
      unitOk: false,
      unitWrong: false,
      count: PROBLEMS[0].n,
      finalOk: false,
      finalWrong: false,
      predGuess: null,
      predShown: false
    };

    function markDone(id) {
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    function selectProblem(i) {
      state.idx = i;
      state.split = false;
      state.unitOk = false;
      state.unitWrong = false;
      state.count = PROBLEMS[i].n;
      state.finalOk = false;
      state.finalWrong = false;
    }

    function render() {
      host.innerHTML = '';
      var box = document.createElement('div');
      box.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

      var tabs = document.createElement('div');
      tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
      tabs.appendChild(makeBtn('tab-bars', 'Thanh chia phần', 'Equal-parts bar',
        state.tab === 'bars' ? '#1d4ed8' : '#f1f5f9',
        state.tab === 'bars' ? '#ffffff' : '#0f172a',
        function () { state.tab = 'bars'; render(); }));
      tabs.appendChild(makeBtn('tab-predict', 'Đoán trước', 'Predict',
        state.tab === 'predict' ? '#0f766e' : '#f1f5f9',
        state.tab === 'predict' ? '#ffffff' : '#0f172a',
        function () { state.tab = 'predict'; render(); }));
      box.appendChild(tabs);

      if (state.tab === 'predict') {
        var q = document.createElement('p');
        q.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
        q.appendChild(biSpan(
          '2 thùng nước làm đầy 6 chậu. Thêm 2 thùng nữa thì đầy mấy chậu tất cả?',
          '2 water tubs fill 6 buckets. Adding 2 more tubs fills how many buckets in all?'
        ));
        box.appendChild(q);

        var pRow = document.createElement('div');
        pRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
        [8, 12, 10].forEach(function (v) {
          var active = state.predGuess === v;
          pRow.appendChild(makeBtn('pred-' + v, v + ' chậu', v + ' buckets',
            active ? '#1d4ed8' : '#ffffff',
            active ? '#ffffff' : '#0f172a',
            function () { state.predGuess = v; render(); }));
        });
        box.appendChild(pRow);

        box.appendChild(makeBtn('pred-reveal', 'Xem kết quả', 'Show result',
          state.predGuess ? '#0f766e' : '#cbd5e1',
          state.predGuess ? '#ffffff' : '#475569',
          function () {
            if (!state.predGuess) return;
            state.predShown = true;
            markDone('t-predict');
            render();
          }));
        box.appendChild(renderPredictSvg(state.predShown));
      } else {
        var p = PROBLEMS[state.idx];
        var pBtns = document.createElement('div');
        pBtns.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
        PROBLEMS.forEach(function (pr, i) {
          var active = i === state.idx;
          pBtns.appendChild(makeBtn('prob-' + i, 'Đề ' + (i + 1), 'Task ' + (i + 1),
            active ? '#1d4ed8' : '#ffffff',
            active ? '#ffffff' : '#0f172a',
            function () { selectProblem(i); render(); }));
        });
        box.appendChild(pBtns);

        var desc = document.createElement('p');
        desc.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
        desc.appendChild(biSpan(p.promptVi, p.promptEn));
        box.appendChild(desc);

        box.appendChild(renderBarSvg(p, state.split, state.unitOk, state.count));

        if (!state.split) {
          box.appendChild(makeBtn('split-btn', 'Tách thành từng phần', 'Split into equal parts', '#0f766e', '#ffffff', function () {
            state.split = true;
            render();
          }));
        } else if (!state.unitOk) {
          var askU = document.createElement('p');
          askU.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
          askU.appendChild(biSpan('Bước 1: Chọn giá trị của 1 phần:', 'Step 1: Pick the value of 1 part:'));
          box.appendChild(askU);

          var uRow = document.createElement('div');
          uRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
          var uOpts = makeUnitChoices(p.total, p.n);
          var uAns = one(p.total, p.n);
          uOpts.forEach(function (v, idx) {
            uRow.appendChild(makeBtn('unit-' + idx, v + ' ' + p.unitVi, v + ' ' + p.unitEn, '#ffffff', '#0f172a', function () {
              if (v === uAns) {
                state.unitOk = true;
                state.unitWrong = false;
              } else {
                state.unitWrong = true;
              }
              render();
            }));
          });
          box.appendChild(uRow);
          if (state.unitWrong) {
            var uFb = document.createElement('div');
            uFb.style.cssText = 'padding:8px 12px;border-radius:10px;background:#fff7ed;border:1px solid #f59e0b;color:#9a3412;font-weight:600;';
            uFb.appendChild(biSpan('Chưa khớp. Con lấy số vừa chọn cộng lặp lại đúng ' + p.n + ' lần xem có ra ' + p.total + ' không.',
              'Not quite. Add your chosen number ' + p.n + ' times to check if it reaches ' + p.total + '.'));
            box.appendChild(uFb);
          }
        } else {
          var adjRow = document.createElement('div');
          adjRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;align-items:center;';
          adjRow.appendChild(makeBtn('part-minus', 'Bớt 1 phần', 'Remove 1 part', '#f1f5f9', '#0f172a', function () {
            if (state.count > 1) state.count--;
            state.finalOk = state.finalWrong = false;
            render();
          }));
          adjRow.appendChild(makeBtn('part-plus', 'Thêm 1 phần', 'Add 1 part', '#1d4ed8', '#ffffff', function () {
            if (state.count < 12) state.count++;
            state.finalOk = state.finalWrong = false;
            render();
          }));
          box.appendChild(adjRow);

          var askF = document.createElement('p');
          askF.style.cssText = 'margin:0;font-weight:700;color:#0f172a;';
          askF.appendChild(p.kind === 'forward'
            ? biSpan('Bước 2: Chỉnh đủ ' + p.targetN + ' phần rồi chọn kết quả:', 'Step 2: Adjust to ' + p.targetN + ' parts and pick the total:')
            : biSpan('Bước 2: Thêm hoặc bớt phần tới khi đủ ' + p.targetTotal + ' ' + p.unitVi + ', rồi bấm Kiểm tra:', 'Step 2: Add or remove parts until you have ' + p.targetTotal + ' ' + p.unitEn + ', then press Check:'));
          box.appendChild(askF);

          var finish = function (ok) {
            state.finalOk = ok === true;
            state.finalWrong = ok === true ? false : ok || 'value';
            if (state.finalOk) markDone(p.kind === 'forward' ? 't-forward' : 't-inverse');
            render();
          };
          if (p.kind === 'forward') {
            var fRow = document.createElement('div');
            fRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
            var fObj = makeFinalChoices(p);
            fObj.options.forEach(function (v, idx) {
              fRow.appendChild(makeBtn('final-' + idx, v + ' ' + p.unitVi, v + ' ' + p.unitEn, '#ffffff', '#0f172a', function () {
                finish(state.count !== p.targetN ? 'count' : v === fObj.answer);
              }));
            });
            box.appendChild(fRow);
          } else {
            box.appendChild(makeBtn('final-check', 'Kiểm tra', 'Check', '#0f766e', '#ffffff', function () {
              finish(state.count === howMany(p.total, p.n, p.targetTotal));
            }));
          }

          if (state.finalOk || state.finalWrong) {
            var unit = one(p.total, p.n);
            var fFb = document.createElement('div');
            fFb.style.cssText = state.finalOk
              ? 'padding:8px 12px;border-radius:10px;background:#ecfdf5;border:1px solid #10b981;color:#065f46;font-weight:600;'
              : 'padding:8px 12px;border-radius:10px;background:#fff7ed;border:1px solid #f59e0b;color:#9a3412;font-weight:600;';
            fFb.appendChild(state.finalOk
              ? (p.kind === 'forward'
                ? biSpan('Đúng rồi! ' + unit + ' × ' + p.targetN + ' = ' + unit * p.targetN + ' ' + p.unitVi + '.', 'Right! ' + unit + ' × ' + p.targetN + ' = ' + unit * p.targetN + ' ' + p.unitEn + '.')
                : biSpan('Đúng rồi! ' + p.targetTotal + ' : ' + unit + ' = ' + state.count + ' ' + p.itemVi + '.', 'Right! ' + p.targetTotal + ' ÷ ' + unit + ' = ' + state.count + ' ' + p.itemEn + '.'))
              : state.finalWrong === 'count'
                ? biSpan('Thanh chưa có đúng số phần đề hỏi. Con chỉnh lại rồi hãy chọn.', 'The bar does not have the number of parts asked for. Adjust it, then choose.')
                : biSpan('Chưa đúng. Con cộng số ghi trong tất cả các ô trên thanh xem được bao nhiêu.', 'Not yet. Add up the numbers in all the boxes on the bar.'));
            box.appendChild(fFb);
          }
        }
      }

      host.appendChild(box);
    }

    render();
  }

  mount.model = {
    PROBLEMS: PROBLEMS,
    one: one,
    forMany: forMany,
    howMany: howMany,
    makeUnitChoices: makeUnitChoices,
    makeFinalChoices: makeFinalChoices,
    renderBarSvg: renderBarSvg,
    renderPredictSvg: renderPredictSvg
  };

  KL.widgets['m4-unit-rate/bars'] = mount;
})();
