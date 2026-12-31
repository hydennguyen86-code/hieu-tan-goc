/* CHỜ ĐỐI CHIẾU SGK — m4-smart-calc/widgets.js
 * Nguồn và bản quyền: 100% tự viết mới và tự vẽ SVG gốc cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.
 * Pure model attached to KL.widgets['m4-smart-calc/pairs'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.widgets = KL.widgets || {};

  function biHtml(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }
  function fmt(n) {
    var s = String(Math.round(n));
    if (s.length < 5) return s;
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* ---------- Pure model ---------- */
  var PAIRS_PROBLEMS = [
    { id: 'p0', op: '+', nums: [37, 45, 63, 55], bestPairs: [[37, 63], [45, 55]] },
    { id: 'p1', op: '+', nums: [28, 16, 72, 84, 15], bestPairs: [[28, 72], [16, 84]] },
    { id: 'p2', op: '×', nums: [4, 17, 25, 2], bestPairs: [[4, 25], [17, 2]] },
    { id: 'p3', op: '+', nums: [140, 290, 860, 710], bestPairs: [[140, 860], [290, 710]] },
    { id: 'p4', op: '×', nums: [5, 9, 20, 3], bestPairs: [[5, 20], [9, 3]] }
  ];

  var RECT_PROBLEMS = [
    { id: 'r0', rows: 6, cols: 14, startCut: 5, bestCut: 10 },
    { id: 'r1', rows: 8, cols: 13, startCut: 5, bestCut: 10 },
    { id: 'r2', rows: 7, cols: 15, startCut: 4, bestCut: 10 }
  ];

  function pairValue(op, a, b) {
    if (op === '+') return a + b;
    if (op === '×' || op === '*') return a * b;
    throw new Error('Unsupported op: ' + op);
  }

  function value(op, list) {
    if (!Array.isArray(list) || list.length === 0) return 0;
    var acc = list[0];
    for (var i = 1; i < list.length; i++) acc = pairValue(op, acc, list[i]);
    return acc;
  }

  /** The fewest "not round" steps any order of pairing can reach. */
  function fewestHard(op, list) {
    if (list.length < 2) return 0;
    var best = Infinity;
    for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) {
      var v = pairValue(op, list[i], list[j]);
      var rest = list.filter(function (_, k) { return k !== i && k !== j; });
      best = Math.min(best, (isRound(v) ? 0 : 1) + fewestHard(op, [v].concat(rest)));
    }
    return best;
  }

  function isRound(n) {
    return typeof n === 'number' && n > 0 && n % 10 === 0;
  }

  function split(rows, cols, cut) {
    if (cut < 1 || cut >= cols) return null;
    var leftCols = cut;
    var rightCols = cols - cut;
    return {
      rows: rows,
      cols: cols,
      cut: cut,
      leftCols: leftCols,
      rightCols: rightCols,
      left: rows * leftCols,
      right: rows * rightCols,
      total: rows * cols
    };
  }

  var model = {
    PAIRS_PROBLEMS: PAIRS_PROBLEMS,
    RECT_PROBLEMS: RECT_PROBLEMS,
    value: value,
    pairValue: pairValue,
    isRound: isRound,
    fewestHard: fewestHard,
    split: split
  };

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'html') node.innerHTML = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'style') node.setAttribute('style', attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c == null) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function btnStyle(active) {
    return 'min-height:44px;padding:8px 14px;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;' +
      'border:2px solid ' + (active ? '#1d4ed8' : '#cbd5e1') + ';' +
      'background:' + (active ? '#1d4ed8' : '#ffffff') + ';' +
      'color:' + (active ? '#ffffff' : '#1e293b') + ';';
  }

  function setBtnColors(btn, active) {
    btn.setAttribute('style', btnStyle(active));
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '';
    }
  }

  /** The right product and two that are one row of the grid off; the right one moves about. */
  function makeChoices(correct, rows, shift) {
    var opts = [correct, correct + rows, correct > rows ? correct - rows : correct + 2 * rows];
    return [opts[shift % 3], opts[(shift + 1) % 3], opts[(shift + 2) % 3]];
  }

  /** Bilingual label: KL.svg.biText takes one { vi, en } value. */
  function label(x, y, vi, en, opts) { return KL.svg.biText(x, y, { vi: vi, en: en }, opts); }

  /* ---------- SVG renderers ---------- */
  function renderRectSvg(rows, cols, cut) {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 240', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 240, rx: 14, fill: '#f8fafc' }, []));
    var cell = Math.min(Math.floor(340 / cols), Math.floor(132 / rows));
    var totalW = cols * cell;
    var totalH = rows * cell;
    var ox = Math.round((400 - totalW) / 2);
    var oy = 46;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var isLeft = c < cut;
        svg.appendChild(KL.svg.el('rect', {
          x: ox + c * cell,
          y: oy + r * cell,
          width: cell - 1,
          height: cell - 1,
          rx: 2,
          fill: isLeft ? '#93c5fd' : '#fcd34d',
          stroke: isLeft ? '#1d4ed8' : '#b45309',
          'stroke-width': 1.2
        }, []));
      }
    }
    var cutX = ox + cut * cell;
    svg.appendChild(KL.svg.el('line', {
      x1: cutX, y1: oy - 10, x2: cutX, y2: oy + totalH + 10,
      stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-dasharray': '6 4'
    }, []));
    var leftCx = ox + Math.round((cut * cell) / 2);
    var rightCx = cutX + Math.round(((cols - cut) * cell) / 2);
    var topLeft = KL.svg.el('text', {
      x: leftCx, y: 30, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1d4ed8'
    }, [rows + ' × ' + cut]);
    var topRight = KL.svg.el('text', {
      x: rightCx, y: 30, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#b45309'
    }, [rows + ' × ' + (cols - cut)]);
    svg.appendChild(topLeft);
    svg.appendChild(topRight);
    var lbl = label(200, oy + totalH + 30,
      'Cả hình: ' + rows + ' hàng × ' + cols + ' cột',
      'Whole grid: ' + rows + ' rows × ' + cols + ' columns',
      { size: 20, gap: 20, weight: 700, fill: '#1e293b' });
    svg.appendChild(lbl);
    return svg;
  }

  function renderPredictSvg() {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 236', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 236, rx: 14, fill: '#f8fafc' }, []));
    /* Row 1: + */
    svg.appendChild(KL.svg.el('rect', { x: 18, y: 18, width: 100, height: 28, rx: 6, fill: '#93c5fd', stroke: '#1d4ed8', 'stroke-width': 1.5 }, []));
    svg.appendChild(KL.svg.el('rect', { x: 120, y: 18, width: 52, height: 28, rx: 6, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.5 }, []));
    svg.appendChild(KL.svg.el('text', { x: 186, y: 38, 'font-size': 18, 'font-weight': 800, fill: '#15803d' }, ['25 + 13 = 13 + 25']));
    /* Row 2: × */
    svg.appendChild(KL.svg.el('rect', { x: 18, y: 74, width: 84, height: 42, rx: 6, fill: '#c4b5fd', stroke: '#6d28d9', 'stroke-width': 1.5 }, []));
    svg.appendChild(KL.svg.el('rect', { x: 112, y: 66, width: 42, height: 58, rx: 6, fill: '#c4b5fd', stroke: '#6d28d9', 'stroke-width': 1.5 }, []));
    svg.appendChild(KL.svg.el('text', { x: 186, y: 100, 'font-size': 18, 'font-weight': 800, fill: '#15803d' }, ['25 × 13 = 13 × 25']));
    /* Row 3: − */
    svg.appendChild(KL.svg.el('rect', { x: 18, y: 144, width: 100, height: 28, rx: 6, fill: '#fecaca', stroke: '#dc2626', 'stroke-width': 1.5 }, []));
    svg.appendChild(KL.svg.el('text', { x: 132, y: 164, 'font-size': 18, 'font-weight': 800, fill: '#dc2626' }, ['25 − 13  ≠  13 − 25']));
    svg.appendChild(label(200, 202,
      'Phép trừ không đổi chỗ được',
      'Subtraction cannot be swapped',
      { size: 20, gap: 20, weight: 800, fill: '#dc2626' }));
    return svg;
  }

  /* ---------- Widget factory ---------- */
  function widget(container, ctx) {
    var state = {
      mode: 'pairs',
      probIdx: 0,
      cards: PAIRS_PROBLEMS[0].nums.slice(),
      selected: [],
      steps: [],
      hardSteps: 0,
      rectIdx: 0,
      cut: RECT_PROBLEMS[0].startCut,
      leftPicked: null,
      rightPicked: null,
      predChoice: null
    };

    function resetPairs(idx) {
      state.probIdx = idx;
      state.cards = PAIRS_PROBLEMS[idx].nums.slice();
      state.selected = [];
      state.steps = [];
      state.hardSteps = 0;
    }

    function resetRect(idx) {
      state.rectIdx = idx;
      state.cut = RECT_PROBLEMS[idx].startCut;
      state.leftPicked = null;
      state.rightPicked = null;
    }

    function render() {
      container.innerHTML = '';
      var wrap = el('div', { style: 'font-family:inherit;display:flex;flex-direction:column;gap:12px;' }, []);

      /* Mode tabs */
      var tabs = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      var modeDefs = [
        { id: 'pairs', role: 'mode-pairs', vi: 'Ghép cặp', en: 'Pair up' },
        { id: 'rect', role: 'mode-rect', vi: 'Cắt hình chữ nhật', en: 'Split rectangle' },
        { id: 'predict', role: 'mode-predict', vi: 'Đoán đổi chỗ', en: 'Guess the swap' }
      ];
      modeDefs.forEach(function (m) {
        var b = el('button', { type: 'button', 'data-role': m.role, html: biHtml(m.vi, m.en) }, []);
        setBtnColors(b, state.mode === m.id);
        b.addEventListener('click', function () {
          state.mode = m.id;
          render();
        });
        tabs.appendChild(b);
      });
      wrap.appendChild(tabs);

      if (state.mode === 'pairs') {
        var prob = PAIRS_PROBLEMS[state.probIdx];
        var probBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, []);
        PAIRS_PROBLEMS.forEach(function (p, i) {
          var b = el('button', { type: 'button', 'data-role': 'prob-' + i, html: biHtml('Bài ' + (i + 1), 'Set ' + (i + 1)) }, []);
          setBtnColors(b, i === state.probIdx);
          b.addEventListener('click', function () { resetPairs(i); render(); });
          probBar.appendChild(b);
        });
        wrap.appendChild(probBar);

        var hint = el('div', {
          style: 'font-size:15px;color:#334155;',
          html: biHtml(
            'Chạm 2 thẻ số để ghép cặp (' + (prob.op === '+' ? 'phép cộng' : 'phép nhân') + ').',
            'Tap 2 number cards to pair them (' + (prob.op === '+' ? 'addition' : 'multiplication') + ').'
          )
        }, []);
        wrap.appendChild(hint);

        var cardRow = el('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;' }, []);
        state.cards.forEach(function (num, i) {
          if (i > 0) {
            cardRow.appendChild(el('span', { style: 'font-weight:800;font-size:20px;color:#475569;' }, [prob.op]));
          }
          var isSel = state.selected.indexOf(i) !== -1;
          var cb = el('button', {
            type: 'button',
            'data-role': 'card-' + i,
            text: fmt(num),
            style: 'min-height:48px;min-width:60px;padding:8px 14px;border-radius:12px;font-size:19px;font-weight:800;cursor:pointer;' +
              'border:2px solid ' + (isSel ? '#1d4ed8' : '#94a3b8') + ';' +
              'background:' + (isSel ? '#dbeafe' : '#ffffff') + ';color:#0f172a;'
          }, []);
          if (state.cards.length > 1) {
            cb.addEventListener('click', function () {
              var pos = state.selected.indexOf(i);
              if (pos !== -1) {
                state.selected.splice(pos, 1);
              } else {
                state.selected.push(i);
              }
              if (state.selected.length === 2) {
                var i1 = state.selected[0], i2 = state.selected[1];
                var a = state.cards[i1], bVal = state.cards[i2];
                var res = pairValue(prob.op, a, bVal);
                var round = isRound(res);
                if (!round) state.hardSteps += 1;
                state.steps.push({ a: a, b: bVal, res: res, round: round });
                var next = [];
                var minIdx = Math.min(i1, i2), maxIdx = Math.max(i1, i2);
                for (var k = 0; k < state.cards.length; k++) {
                  if (k === minIdx) next.push(res);
                  else if (k !== maxIdx) next.push(state.cards[k]);
                }
                state.cards = next;
                state.selected = [];
                if (state.cards.length === 1 && state.hardSteps === fewestHard(prob.op, prob.nums) && ctx && typeof ctx.done === 'function') {
                  ctx.done('t-pairs');
                }
              }
              render();
            });
          }
          cardRow.appendChild(cb);
        });
        wrap.appendChild(cardRow);

        if (state.steps.length > 0) {
          var log = el('div', { style: 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;font-size:15px;' }, []);
          state.steps.forEach(function (st) {
            var badge = st.round
              ? biHtml(' (số tròn)', ' (round)')
              : biHtml(' (chưa tròn)', ' (not round)');
            log.appendChild(el('div', {
              style: 'margin:4px 0;color:' + (st.round ? '#15803d' : '#b45309') + ';font-weight:700;',
              html: fmt(st.a) + ' ' + prob.op + ' ' + fmt(st.b) + ' = ' + fmt(st.res) + badge
            }, []));
          });
          wrap.appendChild(log);
        }

        if (state.cards.length === 1) {
          var ans = fmt(value(prob.op, prob.nums)), neat = state.hardSteps === fewestHard(prob.op, prob.nums);
          var how = prob.bestPairs.map(function (pr) { return fmt(pr[0]) + ' ' + prob.op + ' ' + fmt(pr[1]); });
          var summary = el('div', {
            style: 'border-radius:10px;padding:12px;font-size:15px;' + (neat ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fff7ed;border:2px solid #ea580c;color:#9a3412;'),
            html: neat
              ? biHtml('Kết quả ' + ans + ', cách này gọn nhất. Các cặp ghép: ' + how.join(' và ') + '.', 'The result is ' + ans + ', and no order is easier. The pairs: ' + how.join(' and ') + '.')
              : biHtml('Kết quả ' + ans + ' đúng rồi, nhưng có ' + state.hardSteps + ' bước chưa tròn. Con làm lại, tìm cặp ra số tròn trước.', 'The result ' + ans + ' is right, but ' + state.hardSteps + (state.hardSteps === 1 ? ' step was' : ' steps were') + ' not round. Try again and find round pairs first.')
          }, []);
          wrap.appendChild(summary);
        }

        var resetBtn = el('button', { type: 'button', 'data-role': 'pairs-reset', html: biHtml('Làm lại bài này', 'Reset this set') }, []);
        setBtnColors(resetBtn, false);
        resetBtn.addEventListener('click', function () { resetPairs(state.probIdx); render(); });
        wrap.appendChild(el('div', {}, [resetBtn]));
      } else if (state.mode === 'rect') {
        var rp = RECT_PROBLEMS[state.rectIdx];
        var sp = split(rp.rows, rp.cols, state.cut);

        var rectBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, []);
        RECT_PROBLEMS.forEach(function (r, i) {
          var b = el('button', { type: 'button', 'data-role': 'rect-' + i, text: r.rows + ' × ' + r.cols }, []);
          setBtnColors(b, i === state.rectIdx);
          b.addEventListener('click', function () { resetRect(i); render(); });
          rectBar.appendChild(b);
        });
        wrap.appendChild(rectBar);

        wrap.appendChild(renderRectSvg(rp.rows, rp.cols, state.cut));

        var cutBar = el('div', { style: 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;' }, []);
        var minusBtn = el('button', { type: 'button', 'data-role': 'cut-minus', html: biHtml('Dịch trái', 'Move left') }, []);
        setBtnColors(minusBtn, false);
        minusBtn.addEventListener('click', function () {
          if (state.cut > 1) { state.cut -= 1; state.leftPicked = null; state.rightPicked = null; render(); }
        });
        var plusBtn = el('button', { type: 'button', 'data-role': 'cut-plus', html: biHtml('Dịch phải', 'Move right') }, []);
        setBtnColors(plusBtn, false);
        plusBtn.addEventListener('click', function () {
          if (state.cut < rp.cols - 1) { state.cut += 1; state.leftPicked = null; state.rightPicked = null; render(); }
        });
        cutBar.appendChild(minusBtn);
        cutBar.appendChild(el('span', {
          style: 'font-weight:700;font-size:15px;color:#1e293b;',
          html: biHtml('Cắt tại cột ' + state.cut, 'Cut at column ' + state.cut)
        }, []));
        cutBar.appendChild(plusBtn);
        wrap.appendChild(cutBar);

        /* Left product choice */
        var leftChoices = makeChoices(sp.left, rp.rows, state.cut);
        var leftRow = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
          el('span', { style: 'font-weight:700;color:#1d4ed8;', html: biHtml('Phần trái (' + rp.rows + ' × ' + sp.leftCols + '):', 'Left part (' + rp.rows + ' × ' + sp.leftCols + '):') }, [])
        ]);
        leftChoices.forEach(function (val, idx) {
          var b = el('button', { type: 'button', 'data-role': 'left-' + idx, text: String(val) }, []);
          setBtnColors(b, state.leftPicked === val);
          b.addEventListener('click', function () {
            state.leftPicked = val;
            if (state.leftPicked === sp.left && state.rightPicked === sp.right && ctx && typeof ctx.done === 'function') {
              ctx.done('t-rect');
            }
            render();
          });
          leftRow.appendChild(b);
        });
        wrap.appendChild(leftRow);

        /* Right product choice */
        var rightChoices = makeChoices(sp.right, rp.rows, state.cut + 1);
        var rightRow = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
          el('span', { style: 'font-weight:700;color:#b45309;', html: biHtml('Phần phải (' + rp.rows + ' × ' + sp.rightCols + '):', 'Right part (' + rp.rows + ' × ' + sp.rightCols + '):') }, [])
        ]);
        rightChoices.forEach(function (val, idx) {
          var b = el('button', { type: 'button', 'data-role': 'right-' + idx, text: String(val) }, []);
          setBtnColors(b, state.rightPicked === val);
          b.addEventListener('click', function () {
            state.rightPicked = val;
            if (state.leftPicked === sp.left && state.rightPicked === sp.right && ctx && typeof ctx.done === 'function') {
              ctx.done('t-rect');
            }
            render();
          });
          rightRow.appendChild(b);
        });
        wrap.appendChild(rightRow);

        if (state.leftPicked !== null && state.rightPicked !== null) {
          var ok = state.leftPicked === sp.left && state.rightPicked === sp.right;
          wrap.appendChild(el('div', {
            style: 'border-radius:10px;padding:10px;font-weight:700;font-size:15px;' +
              (ok ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fef2f2;border:2px solid #dc2626;color:#991b1b;'),
            html: ok
              ? biHtml(
                  'Đúng rồi! ' + sp.left + ' + ' + sp.right + ' = ' + sp.total + ', bằng ' + rp.rows + ' × ' + rp.cols + '.' + (state.cut === rp.bestCut ? ' Cắt ở cột 10 thì nhẩm dễ nhất.' : ' Con thử tìm chỗ cắt dễ nhẩm hơn.'),
                  'Right! ' + sp.left + ' + ' + sp.right + ' = ' + sp.total + ', the same as ' + rp.rows + ' × ' + rp.cols + '.' + (state.cut === rp.bestCut ? ' Cutting at column 10 is the easiest.' : ' Can you find an easier place to cut?')
                )
              : biHtml('Chưa đúng. Mỗi phần có mấy hàng, mỗi hàng mấy ô?', 'Not yet. How many rows, and how many squares in a row, does each part have?')
          }, []));
        }
      } else {
        wrap.appendChild(el('div', {
          style: 'font-size:16px;font-weight:700;color:#1e293b;',
          html: biHtml(
            'Đoán trước: đổi chỗ hai số trong 25 + 13, 25 − 13, 25 × 13 — phép nào cho kết quả khác?',
            'Guess first: swap the two numbers in 25 + 13, 25 − 13, 25 × 13 — which gives a different result?'
          )
        }, []));
        var pRow = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, []);
        [
          { id: '+', role: 'pred-plus', vi: '25 + 13', en: '25 + 13' },
          { id: '−', role: 'pred-minus', vi: '25 − 13', en: '25 − 13' },
          { id: '×', role: 'pred-times', vi: '25 × 13', en: '25 × 13' }
        ].forEach(function (opt) {
          var b = el('button', { type: 'button', 'data-role': opt.role, text: opt.vi }, []);
          setBtnColors(b, state.predChoice === opt.id);
          b.addEventListener('click', function () {
            state.predChoice = opt.id;
            if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
            render();
          });
          pRow.appendChild(b);
        });
        wrap.appendChild(pRow);

        if (state.predChoice !== null) {
          var right = state.predChoice === '−';
          wrap.appendChild(el('div', {
            style: 'border-radius:10px;padding:10px;font-weight:700;font-size:15px;' +
              (right ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fff7ed;border:2px solid #ea580c;color:#9a3412;'),
            html: right
              ? biHtml('Đúng rồi! 25 − 13 = 12, còn 13 không đủ để trừ 25.', 'Right! 25 − 13 = 12, but 13 is not enough to take 25 from.')
              : biHtml('Con so từng hàng trong hình: hàng nào đổi chỗ thì khác đi?', 'Compare the rows in the picture: which one changes when swapped?')
          }, []));
          wrap.appendChild(renderPredictSvg());
        }
      }

      container.appendChild(wrap);
    }

    render();
  }

  widget.model = model;
  KL.widgets['m4-smart-calc/pairs'] = widget;
})(typeof window !== 'undefined' ? window : globalThis);
