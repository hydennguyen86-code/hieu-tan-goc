/* m5-decimal-ops/widgets.js — Bảng đặt tính số thập phân (m5-decimal-ops/align)
 * Kéo/bấm dịch hàng cho thẳng dấu phẩy, gộp thanh phần mười & ô phần trăm, đổi 10 phần mười = 1.
 * Biên soạn mới 100%, không dùng nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function toH(x) { return Math.round(x * 100); }
  function fromH(n) { return n / 100; }

  function fmtH(h, lang) {
    var neg = h < 0;
    var a = Math.abs(h);
    var whole = Math.floor(a / 100);
    var rem = a % 100;
    var sep = lang === 'en' ? '.' : ',';
    if (rem === 0) return (neg ? '−' : '') + String(whole);
    var dec = rem < 10 ? ('0' + rem) : String(rem);
    if (dec.charAt(1) === '0') dec = dec.charAt(0);
    return (neg ? '−' : '') + whole + sep + dec;
  }

  function add(a, b) {
    var ah = toH(a), bh = toH(b), sh = ah + bh;
    var at = Math.floor((ah % 100) / 10), bt = Math.floor((bh % 100) / 10);
    var au = ah % 10, bu = bh % 10;
    var carryH = (au + bu) >= 10 ? 1 : 0;
    var carryT = (at + bt + carryH) >= 10;
    return {
      exact: fromH(sh),
      hundredths: sh,
      vi: fmtH(sh, 'vi'),
      en: fmtH(sh, 'en'),
      carryTenths: carryT
    };
  }

  function sub(a, b) {
    var ah = toH(a), bh = toH(b), dh = ah - bh;
    var at = Math.floor((ah % 100) / 10), bt = Math.floor((bh % 100) / 10);
    var au = ah % 10, bu = bh % 10;
    var borrowH = au < bu ? 1 : 0;
    var borrowT = (at - borrowH) < bt;
    return {
      exact: fromH(dh),
      hundredths: dh,
      vi: fmtH(dh, 'vi'),
      en: fmtH(dh, 'en'),
      borrowTenths: borrowT
    };
  }

  function times(a, n) {
    var sh = toH(a) * n;
    return {
      exact: fromH(sh),
      hundredths: sh,
      vi: fmtH(sh, 'vi'),
      en: fmtH(sh, 'en')
    };
  }

  function share(a, n) {
    var ah = toH(a);
    var qh = Math.round(ah / n);
    return {
      exact: fromH(qh),
      hundredths: qh,
      vi: fmtH(qh, 'vi'),
      en: fmtH(qh, 'en')
    };
  }

  function misalignedNote(shift) {
    if (shift > 0) {
      return {
        vi: 'Dấu phẩy đang lệch sang phải! Hàng đơn vị của số dưới đang đứng chung cột với hàng phần mười của số trên. Con bấm Dịch trái để đặt thẳng dấu phẩy.',
        en: 'The point is shifted right! Ones of the bottom number sit under tenths of the top number. Press Shift left to align the points.'
      };
    }
    return {
      vi: 'Dấu phẩy đang lệch sang trái! Hàng phần mười của số dưới đang đứng chung cột với hàng đơn vị của số trên. Con bấm Dịch phải để đặt thẳng dấu phẩy.',
      en: 'The point is shifted left! Tenths of the bottom number sit under ones of the top number. Press Shift right to align the points.'
    };
  }

  function digitsOf(h) {
    return {
      ones: Math.floor(h / 100),
      tenths: Math.floor((h % 100) / 10),
      hundredths: h % 10
    };
  }

  var PUZZLES = [
    {
      id: 'p1', op: 'add', a: 1.4, b: 2.3, initShift: 1,
      choices: [3.6, 3.7, 1.63], correct: 1
    },
    {
      id: 'p2', op: 'add', a: 2.6, b: 1.8, initShift: -1,
      choices: [3.14, 3.4, 4.4], correct: 2
    },
    {
      id: 'p3', op: 'add', a: 3.5, b: 1.24, initShift: 1,
      choices: [4.74, 1.59, 4.29], correct: 0
    },
    {
      id: 'p4', op: 'sub', a: 4, b: 1.3, initShift: -1,
      choices: [3.3, 3.7, 2.7], correct: 2
    },
    {
      id: 'p5', op: 'sub', a: 5.2, b: 2.6, initShift: 1,
      choices: [3.4, 2.6, 3.6], correct: 1
    }
  ];

  var MODEL = {
    toHundredths: toH,
    fromHundredths: fromH,
    fmtH: fmtH,
    add: add,
    sub: sub,
    times: times,
    share: share,
    misalignedNote: misalignedNote,
    PUZZLES: PUZZLES
  };

  var STYLE_ID = 'm5-decimal-ops-align-style';
  var CSS = [
    '.m5do-wrap{max-width:560px;margin:0 auto;font-family:inherit}',
    '.m5do-tabs{display:flex;gap:8px;margin-bottom:10px}',
    '.m5do-tab{flex:1;min-height:56px;padding:8px 10px;border:2px solid #cbd5e1;border-radius:12px;background:#fff;cursor:pointer;font-weight:700;color:#0f172a}',
    '.m5do-tab.active{background:#0284c7;border-color:#0284c7;color:#fff}',
    '.m5do-tab.active .bi > .en{color:#fff !important}',
    '.m5do-status{min-height:52px;padding:10px 12px;border-radius:10px;background:#f1f5f9;color:#0f172a;margin:8px 0;font-weight:600;line-height:1.4}',
    '.m5do-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}',
    '.m5do-btn{min-height:56px;min-width:96px;padding:8px 14px;border:2px solid #94a3b8;border-radius:12px;background:#fff;color:#0f172a;font-weight:700;font-size:17px;cursor:pointer}',
    '.m5do-btn-pri{background:#0284c7;border-color:#0284c7;color:#fff}',
    '.m5do-btn-pri .bi > .en{color:#fff !important}',
    '.m5do-btn.sel{background:#0369a1;border-color:#0369a1;color:#fff}',
    '.m5do-btn.sel .bi > .en{color:#fff !important}',
    '.m5do-btn:disabled{opacity:0.45;cursor:not-allowed}',
    '.m5do-prog{display:flex;gap:6px;justify-content:center;margin:6px 0}',
    '.m5do-dot{width:14px;height:14px;border-radius:50%;background:#cbd5e1}',
    '.m5do-dot.ok{background:#16a34a}',
    '.m5do-dot.cur{outline:3px solid #0284c7}'
  ].join('');

  function biEl(vi, en) {
    return KL.ui.bi({ vi: vi, en: en });
  }

  /** KL.svg.el takes a list of children; here every shape is added straight to its parent. */
  function svgEl(tag, attrs, parent) {
    var n = KL.svg.el(tag, attrs);
    if (parent) parent.appendChild(n);
    return n;
  }
  function svgBoard(h, data) {
    var svg = KL.svg.create(400, h);
    Object.keys(data).forEach(function (k) { svg.setAttribute(k, data[k]); });
    return svg;
  }
  /** Decimal mark: comma in Vietnamese, point in English, drawn in the same place. */
  function mark(parent, x, y, fill) {
    var a = { x: x, y: y, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: fill };
    var g = svgEl('g', { 'class': 'bi-svg' }, parent);
    svgEl('text', Object.assign({ 'class': 'vi' }, a), g).textContent = ',';
    svgEl('text', Object.assign({ 'class': 'en en-swap' }, a), g).textContent = '.';
  }

  function svgTextBi(parent, x, y, vi, en, opts) {
    var o = opts || {};
    var g = svgEl('g', { 'class': 'bi-svg' }, parent);
    var t1 = svgEl('text', {
      'class': 'vi', x: x, y: y,
      'text-anchor': o.anchor || 'middle',
      'font-size': o.size || 20,
      'font-weight': o.weight || 700,
      fill: o.fill || '#0f172a'
    }, g);
    t1.textContent = vi;
    var t2 = svgEl('text', {
      'class': 'en', x: x, y: y + (o.dy || 22),
      'text-anchor': o.anchor || 'middle',
      'font-size': o.enSize || 16,
      'font-weight': 600,
      fill: o.enFill || '#475569'
    }, g);
    t2.textContent = en;
    return g;
  }

  function mount(el, ctx) {
    KL.ui.addStyle(STYLE_ID, CSS);

    var state = {
      tab: 'board', // 'board' | 'predict'
      idx: 0,
      shift: PUZZLES[0].initShift,
      computed: false,
      solved: {},
      wrongFlash: false,
      predChoice: null, // 'gt' | 'eq' | 'lt'
      predRan: false,
      msg: {
        vi: 'Con bấm Dịch trái hoặc Dịch phải cho hai dấu phẩy thẳng cột rồi bấm Tính.',
        en: 'Press Shift left or Shift right to line up the decimal points, then press Compute.'
      }
    };

    var rootWrap = KL.ui.h('div', { 'class': 'm5do-wrap' }, []);
    el.appendChild(rootWrap);

    function say(m) {
      state.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function curPuzzle() { return PUZZLES[state.idx]; }

    function solvedCount() {
      var k = 0;
      for (var i = 0; i < PUZZLES.length; i++) if (state.solved[PUZZLES[i].id]) k++;
      return k;
    }

    function drawBoardSvg() {
      var p = curPuzzle();
      var svg = svgBoard(224, {
        'data-role': 'place-board',
        'data-shift': String(state.shift),
        'data-computed': state.computed ? '1' : '0',
        'data-solved': state.solved[p.id] ? '1' : '0'
      });
      svgEl('rect', { x: 0, y: 0, width: 400, height: 224, rx: 12, fill: '#f8fafc' }, svg);

      var sym = p.op === 'add' ? '+' : '−';
      svgTextBi(svg, 200, 24,
        'Đề ' + (state.idx + 1) + ': ' + fmtH(toH(p.a), 'vi') + ' ' + sym + ' ' + fmtH(toH(p.b), 'vi'),
        'Task ' + (state.idx + 1) + ': ' + fmtH(toH(p.a), 'en') + ' ' + sym + ' ' + fmtH(toH(p.b), 'en'),
        { size: 20, enSize: 16, dy: 20, fill: '#0369a1' }
      );

      // 4 place columns: Tens(72), Ones(148), Tenths(244), Hundredths(320), comma at x=196
      var cols = [
        { x: 76, vi: 'Chục', en: 'Tens' },
        { x: 152, vi: 'Đơn vị', en: 'Ones' },
        { x: 248, vi: 'Phần 10', en: 'Tenths' },
        { x: 324, vi: 'Phần 100', en: 'Hundredths' }
      ];
      for (var c = 0; c < cols.length; c++) {
        svgEl('rect', {
          x: cols[c].x - 34, y: 54, width: 68, height: 112, rx: 8,
          fill: (state.shift !== 0 && state.computed) ? '#fef2f2' : '#ffffff',
          stroke: (state.shift !== 0 && state.computed) ? '#ef4444' : '#cbd5e1',
          'stroke-width': 1.6
        }, svg);
        svgTextBi(svg, cols[c].x, 72, cols[c].vi, cols[c].en, { size: 16.6, weight: 700, enSize: 13, dy: 16, fill: '#334155' });
      }
      // Decimal point line
      svgEl('line', { x1: 200, y1: 54, x2: 200, y2: 166, stroke: '#0284c7', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, svg);

      var da = digitsOf(toH(p.a));
      var db = digitsOf(toH(p.b));

      function drawDigit(x, y, ch, fill) {
        var t = svgEl('text', {
          x: x, y: y, 'text-anchor': 'middle',
          'font-size': 26, 'font-weight': 800, fill: fill || '#0f172a'
        }, svg);
        t.textContent = ch;
      }

      // Row 1 (number a, fixed)
      drawDigit(152, 118, String(da.ones), '#0f172a');
      mark(svg, 200, 118, '#0284c7');
      drawDigit(248, 118, String(da.tenths), '#0f172a');
      if (da.hundredths > 0 || db.hundredths > 0) drawDigit(324, 118, String(da.hundredths), '#0f172a');

      // Operator on left
      drawDigit(30, 150, sym, '#0284c7');

      // Row 2 (number b, shifted by state.shift)
      var colX = [76, 152, 248, 324, 380];   // the last one: digits pushed off the board
      var baseIdx = 1 + state.shift; // 0=tens, 1=ones, 2=tenths
      var bFill = state.shift === 0 ? '#15803d' : '#b91c1c';
      if (baseIdx >= 0 && baseIdx < 4) drawDigit(colX[baseIdx], 154, String(db.ones), bFill);
      if (baseIdx + 1 >= 0 && baseIdx + 1 < 4) drawDigit(colX[baseIdx + 1], 154, String(db.tenths), bFill);
      if ((db.hundredths > 0 || da.hundredths > 0) && baseIdx + 2 >= 0 && baseIdx + 2 < 5) {
        drawDigit(colX[baseIdx + 2], 154, String(db.hundredths), bFill);
      }
      // Decimal point for row 2
      var ptX = baseIdx === 0 ? 114 : (baseIdx === 1 ? 200 : 286);
      mark(svg, ptX, 154, bFill);

      // Visual tenths/regrouping bar below when computed & aligned
      if (state.computed && state.shift === 0) {
        var res = p.op === 'add' ? add(p.a, p.b) : sub(p.a, p.b);
        var labelVi = p.op === 'add'
          ? (res.carryTenths ? 'Đổi 10 phần mười thành 1 đơn vị!' : 'Thẳng cột rồi — chọn đáp án bên dưới')
          : (res.borrowTenths ? 'Mượn 1 đơn vị = 10 phần mười!' : 'Thẳng cột rồi — chọn đáp án bên dưới');
        var labelEn = p.op === 'add'
          ? (res.carryTenths ? 'Trade 10 tenths for 1 whole!' : 'Aligned — pick the answer below')
          : (res.borrowTenths ? 'Borrow 1 whole = 10 tenths!' : 'Aligned — pick the answer below');
        if (state.solved[p.id]) {
          labelVi = fmtH(toH(p.a), 'vi') + ' ' + sym + ' ' + fmtH(toH(p.b), 'vi') + ' = ' + res.vi;
          labelEn = fmtH(toH(p.a), 'en') + ' ' + sym + ' ' + fmtH(toH(p.b), 'en') + ' = ' + res.en;
        }
        svgTextBi(svg, 200, 192, labelVi, labelEn, { size: 18, enSize: 15, dy: 20, fill: '#15803d' });
      } else if (state.computed && state.shift !== 0) {
        svgTextBi(svg, 200, 192, 'Hai dấu phẩy chưa thẳng cột!', 'Decimal points are not aligned!', { size: 18, enSize: 15, dy: 20, fill: '#b91c1c' });
      } else {
        svgTextBi(svg, 200, 192, 'Dời số dưới cho thẳng dấu phẩy', 'Shift the bottom row to align points', { size: 18, enSize: 15, dy: 20, fill: '#475569' });
      }
      return svg;
    }

    function drawPredictSvg() {
      var svg = svgBoard(210, {
        'data-role': 'predict-board',
        'data-ran': state.predRan ? '1' : '0'
      });
      svgEl('rect', { x: 0, y: 0, width: 400, height: 210, rx: 12, fill: '#f8fafc' }, svg);
      svgTextBi(svg, 200, 26, 'Đoán trước: 0,3 × 5 so với 1', 'Predict: 0.3 × 5 compared with 1', { size: 20, enSize: 16, dy: 22, fill: '#0369a1' });

      // 5 groups of 3 tenths; once combined they fill one bar of 10 and half of the next
      var tone = ['#38bdf8', '#fb923c'];
      function cell(x, w, fill) {
        svgEl('rect', { x: x, y: 78, width: w - 2, height: 34, rx: 2, fill: fill, stroke: '#475569', 'stroke-width': 1 }, svg);
      }
      for (var i = 0; i < (state.predRan ? 20 : 15); i++) {
        var g = Math.floor(i / 3);
        if (state.predRan) cell((i < 10 ? 32 : 48) + i * 16, 16, i < 15 ? tone[g % 2] : '#e2e8f0');
        else cell(19 + g * 74 + (i % 3) * 22, 22, tone[g % 2]);
      }

      if (!state.predRan) {
        svgTextBi(svg, 200, 138, '5 nhóm, mỗi nhóm 3 phần mười', '5 groups of 3 tenths', { size: 17, enSize: 14, dy: 18, fill: '#334155' });
        svgTextBi(svg, 200, 182, 'Chọn dự đoán rồi bấm Gộp thử', 'Pick a guess then press Combine', { size: 17, enSize: 15, dy: 18, fill: '#475569' });
      } else {
        svgTextBi(svg, 112, 138, 'Đầy 1 thanh', '1 full bar', { size: 17, enSize: 14, dy: 18, fill: '#15803d' });
        svgTextBi(svg, 288, 138, 'Thêm 5 phần mười', '5 more tenths', { size: 17, enSize: 14, dy: 18, fill: '#c2410c' });
        svgTextBi(svg, 200, 182, '0,3 × 5 = 1,5 (lớn hơn 1)', '0.3 × 5 = 1.5 (greater than 1)', { size: 18, enSize: 15, dy: 18, fill: '#15803d' });
      }
      return svg;
    }

    function render() {
      KL.ui.clear(rootWrap);

      // Tabs
      var tabBoard = KL.ui.h('button', {
        type: 'button',
        'class': 'm5do-tab' + (state.tab === 'board' ? ' active' : ''),
        'data-role': 'tab-board',
        onclick: function () {
          state.tab = 'board';
          say({
            vi: 'Con dời số dưới cho thẳng dấu phẩy rồi bấm Tính.',
            en: 'Shift the bottom number to line up the points, then press Compute.'
          });
          render();
        }
      }, [biEl('Bảng hàng', 'Place board')]);

      var tabPred = KL.ui.h('button', {
        type: 'button',
        'class': 'm5do-tab' + (state.tab === 'predict' ? ' active' : ''),
        'data-role': 'tab-predict',
        onclick: function () {
          state.tab = 'predict';
          say({
            vi: 'Con đoán 0,3 × 5 lớn hơn hay bé hơn 1 rồi bấm Gộp thử.',
            en: 'Guess whether 0.3 × 5 is greater or less than 1, then press Combine.'
          });
          render();
        }
      }, [biEl('Đoán trước', 'Predict')]);

      rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-tabs' }, [tabBoard, tabPred]));

      if (state.tab === 'board') {
        // Progress dots
        var dots = [];
        for (var i = 0; i < PUZZLES.length; i++) {
          dots.push(KL.ui.h('span', {
            'class': 'm5do-dot' + (state.solved[PUZZLES[i].id] ? ' ok' : '') + (i === state.idx ? ' cur' : '')
          }, []));
        }
        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-prog' }, dots));
        rootWrap.appendChild(drawBoardSvg());
        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-status', 'data-role': 'status' }, [biEl(state.msg.vi, state.msg.en)]));

        var p = curPuzzle();
        var btnL = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn', 'data-role': 'shift-left',
          disabled: state.shift <= -1,
          onclick: function () {
            if (state.shift > -1) state.shift--;
            state.computed = false;
            state.wrongFlash = false;
            say({
              vi: state.shift === 0 ? 'Hai dấu phẩy đã thẳng cột! Con bấm Tính để xem.' : 'Đã dịch sang trái một cột. Con nhìn lại hai dấu phẩy.',
              en: state.shift === 0 ? 'The decimal points line up! Press Compute.' : 'Shifted left one column. Check the decimal points.'
            });
            render();
          }
        }, [biEl('← Dịch trái', '← Shift left')]);

        var btnR = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn', 'data-role': 'shift-right',
          disabled: state.shift >= 1,
          onclick: function () {
            if (state.shift < 1) state.shift++;
            state.computed = false;
            state.wrongFlash = false;
            say({
              vi: state.shift === 0 ? 'Hai dấu phẩy đã thẳng cột! Con bấm Tính để xem.' : 'Đã dịch sang phải một cột. Con nhìn lại hai dấu phẩy.',
              en: state.shift === 0 ? 'The decimal points line up! Press Compute.' : 'Shifted right one column. Check the decimal points.'
            });
            render();
          }
        }, [biEl('Dịch phải →', 'Shift right →')]);

        var btnCalc = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn m5do-btn-pri', 'data-role': 'compute',
          onclick: function () {
            state.computed = true;
            state.wrongFlash = false;
            if (state.shift !== 0) {
              say(misalignedNote(state.shift));
            } else {
              say({
                vi: 'Hai dấu phẩy thẳng cột rồi! Con chọn kết quả đúng bên dưới.',
                en: 'Points are aligned! Pick the right result below.'
              });
            }
            render();
          }
        }, [biEl('Tính', 'Compute')]);

        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-row' }, [btnL, btnCalc, btnR]));

        // Choices row
        var choiceBtns = [];
        for (var ci = 0; ci < p.choices.length; ci++) {
          (function (idxC) {
            var valH = toH(p.choices[idxC]);
            choiceBtns.push(KL.ui.h('button', {
              type: 'button', 'class': 'm5do-btn', 'data-role': 'choice-' + idxC,
              onclick: function () {
                if (!state.computed || state.shift !== 0) {
                  say({
                    vi: 'Con hãy đặt thẳng dấu phẩy rồi bấm Tính trước khi chọn đáp án.',
                    en: 'Line up the decimal points and press Compute before choosing.'
                  });
                  render();
                  return;
                }
                if (idxC === p.correct) {
                  state.solved[p.id] = true;
                  state.wrongFlash = false;
                  var sc = solvedCount();
                  if (ctx && ctx.done) {
                    if (sc >= 1) ctx.done('align-one');
                    if (sc >= PUZZLES.length) ctx.done('solve-five');
                  }
                  say({
                    vi: 'Đúng rồi! Con đã hoàn thành ' + sc + '/' + PUZZLES.length + ' đề.',
                    en: 'Correct! You finished ' + sc + '/' + PUZZLES.length + ' tasks.'
                  });
                } else {
                  state.wrongFlash = true;
                  delete state.solved[p.id];
                  say({
                    vi: 'Chưa đúng. Con tính lại từ hàng bên phải sang hàng bên trái nhé.',
                    en: 'Not quite. Work again from the right-hand column to the left.'
                  });
                }
                render();
              }
            }, [biEl(fmtH(valH, 'vi'), fmtH(valH, 'en'))]));
          })(ci);
        }
        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-row' }, choiceBtns));

        // Puzzle navigation
        var btnPrev = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn', 'data-role': 'prev-puzzle',
          onclick: function () {
            state.idx = (state.idx + PUZZLES.length - 1) % PUZZLES.length;
            state.shift = PUZZLES[state.idx].initShift;
            state.computed = false;
            say({ vi: 'Chuyển sang đề ' + (state.idx + 1) + '. Con đặt thẳng dấu phẩy nhé.', en: 'Switched to task ' + (state.idx + 1) + '. Align the decimal points.' });
            render();
          }
        }, [biEl('Đề trước', 'Previous')]);

        var btnNext = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn', 'data-role': 'next-puzzle',
          onclick: function () {
            state.idx = (state.idx + 1) % PUZZLES.length;
            state.shift = PUZZLES[state.idx].initShift;
            state.computed = false;
            say({ vi: 'Chuyển sang đề ' + (state.idx + 1) + '. Con đặt thẳng dấu phẩy nhé.', en: 'Switched to task ' + (state.idx + 1) + '. Align the decimal points.' });
            render();
          }
        }, [biEl('Đề tiếp', 'Next')]);

        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-row' }, [btnPrev, btnNext]));
      } else {
        // Predict tab
        rootWrap.appendChild(drawPredictSvg());
        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-status', 'data-role': 'status' }, [biEl(state.msg.vi, state.msg.en)]));

        var opts = [
          { key: 'gt', vi: 'Lớn hơn 1', en: 'Greater than 1' },
          { key: 'eq', vi: 'Bằng đúng 1', en: 'Equal to 1' },
          { key: 'lt', vi: 'Bé hơn 1', en: 'Less than 1' }
        ];
        var gBtns = [];
        for (var j = 0; j < opts.length; j++) {
          (function (o) {
            gBtns.push(KL.ui.h('button', {
              type: 'button',
              'class': 'm5do-btn' + (state.predChoice === o.key ? ' sel' : ''),
              'data-role': 'pred-' + o.key,
              onclick: function () {
                state.predChoice = o.key;
                state.predRan = false; // hide previous result on re-guess
                say({
                  vi: 'Con đã chọn dự đoán. Giờ bấm Gộp thử để xem kết quả trên thanh phần mười.',
                  en: 'Guess chosen. Now press Combine to see the tenths bars.'
                });
                render();
              }
            }, [biEl(o.vi, o.en)]));
          })(opts[j]);
        }
        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-row' }, gBtns));

        var btnRun = KL.ui.h('button', {
          type: 'button', 'class': 'm5do-btn m5do-btn-pri', 'data-role': 'pred-run',
          onclick: function () {
            if (!state.predChoice) {
              say({
                vi: 'Con chọn một dự đoán trước khi bấm Gộp thử.',
                en: 'Pick a guess before pressing Combine.'
              });
              render();
              return;
            }
            state.predRan = true;
            if (ctx && ctx.done) ctx.done('predict-times');
            if (state.predChoice === 'gt') {
              say({
                vi: 'Chính xác! 3 phần mười lấy 5 lần được 15 phần mười, tức 1,5.',
                en: 'Spot on! 3 tenths taken 5 times makes 15 tenths, or 1.5.'
              });
            } else {
              say({
                vi: 'Con nhìn thanh vừa gộp: 15 phần mười lấp đầy 1 thanh và còn 5 phần mười, tức 1,5.',
                en: 'Look at the bars: 15 tenths fill 1 whole bar with 5 tenths left over, or 1.5.'
              });
            }
            render();
          }
        }, [biEl('Gộp thử', 'Combine')]);

        rootWrap.appendChild(KL.ui.h('div', { 'class': 'm5do-row' }, [btnRun]));
      }
    }

    render();
  }

  mount.model = MODEL;
  KL.registerWidget('m5-decimal-ops/align', mount);
})(typeof window !== 'undefined' ? window : globalThis);
