/* m4-multiply-fractions/area — Thanh sô-cô-la nhân hai phân số (lớp 4).
 * Pure model: gcd, simplify, product, divide, PROBLEMS.
 * Two views: (1) Area chocolate bar (6 problems), (2) Predict before viewing (1/2 of 1/3 vs 1/3).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) { var t = a % b; a = b; b = t; }
    return a || 1;
  }

  function simplify(n, d) {
    if (d === 0) return { n: n, d: 0, text: String(n) + '/0' };
    var g = gcd(n, d);
    var sn = n / g, sd = d / g;
    return { n: sn, d: sd, text: sd === 1 ? String(sn) : sn + '/' + sd };
  }

  function product(a, b, c, d) {
    var rawN = a * c, rawD = b * d;
    var sim = simplify(rawN, rawD);
    return { rawN: rawN, rawD: rawD, rawText: rawN + '/' + rawD, n: sim.n, d: sim.d, text: sim.text };
  }

  function divide(a, b, c, d) {
    return product(a, b, d, c);
  }

  /* 6 irreducible multiplication problems (none overlaps lesson question answers) */
  var PROBLEMS = [
    { a: 1, b: 2, c: 1, d: 5 }, /* 1/10 */
    { a: 2, b: 3, c: 1, d: 5 }, /* 2/15 */
    { a: 3, b: 4, c: 1, d: 2 }, /* 3/8  */
    { a: 2, b: 5, c: 2, d: 3 }, /* 4/15 */
    { a: 3, b: 5, c: 1, d: 4 }, /* 3/20 */
    { a: 3, b: 4, c: 3, d: 5 }  /* 9/20 */
  ];

  var COLS_LIST = [2, 3, 4, 5];
  var ROWS_LIST = [2, 3, 4, 5];

  function say(bi) {
    if (KL.speak && KL.speak.say) KL.speak.say(bi);
  }

  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m4mf-area',
      '.m4mf-wrap{display:flex;flex-direction:column;gap:12px;max-width:460px;margin:0 auto}' +
      '.m4mf-tabs{display:flex;gap:8px;flex-wrap:wrap}' +
      '.m4mf-row{display:flex;flex-direction:column;gap:6px}' +
      '.m4mf-lbl{font-weight:700;color:#1e293b;font-size:15px}' +
      '.m4mf-btns{display:flex;gap:8px;flex-wrap:wrap}' +
      '.m4mf-btn{min-width:56px;min-height:56px;padding:8px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#1e293b;font-weight:700;font-size:16px;cursor:pointer}' +
      '.m4mf-btn.on{background:#1d4ed8;border-color:#1d4ed8;color:#fff}' +
      '.m4mf-btn.on .bi > .en{color:#fff !important}' +
      '.m4mf-btn.ok{background:#15803d;border-color:#15803d;color:#fff}' +
      '.m4mf-btn.ok .bi > .en{color:#fff !important}' +
      '.m4mf-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;color:#1e293b;font-size:15px;line-height:1.45}' +
      '.m4mf-card{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px}'
    );

    var state = {
      mode: 'area',
      probIdx: 0,
      solved: {},
      cols: 3, takeC: 1,
      rows: 2, takeR: 0,
      pickedAns: null,
      predChoice: null,
      predShown: false,
      msg: {
        vi: 'Chọn số phần chia dọc, chia ngang đúng với đề rồi chọn phân số ở phần tô hai lần.',
        en: 'Pick vertical and horizontal cuts to match the task, then pick the double-shaded fraction.'
      }
    };

    var msgBox = h('div.m4mf-msg', { 'data-role': 'msg', 'aria-live': 'polite' }, []);
    var body = h('div', { 'data-role': 'body' }, []);
    var tabArea = h('button.m4mf-btn', { type: 'button', 'data-role': 'tab-area', onclick: function () { switchMode('area'); } },
      [bi({ vi: 'Chia thanh sô-cô-la', en: 'Split chocolate bar' }, 'span')]);
    var tabPred = h('button.m4mf-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () { switchMode('predict'); } },
      [bi({ vi: 'Đoán trước', en: 'Predict first' }, 'span')]);

    var rootEl = h('div.m4mf-wrap', {}, [
      h('div.m4mf-tabs', {}, [tabArea, tabPred]),
      body,
      msgBox
    ]);
    KL.ui.clear(host);
    host.appendChild(rootEl);

    function setMsg(m, speakNow) {
      state.msg = m;
      KL.ui.clear(msgBox);
      msgBox.appendChild(bi(m, 'span'));
      if (speakNow) say(m);
    }

    function switchMode(m) {
      state.mode = m;
      if (m === 'area') {
        setMsg({
          vi: 'Chia thanh sô-cô-la theo hai chiều khớp với đề rồi chọn phân số kết quả.',
          en: 'Cut the chocolate bar both ways to match the task, then pick the fraction.'
        }, true);
      } else {
        state.predShown = false;
        setMsg({
          vi: 'Con đoán trước: 1/2 của 1/3 lớn hơn, bằng hay nhỏ hơn 1/3? Chọn rồi bấm Xem kết quả.',
          en: 'Predict first: is 1/2 of 1/3 larger, equal to, or smaller than 1/3? Choose then press View result.'
        }, true);
      }
      render();
    }

    function drawBarSvg(cols, takeC, rows, takeR, titleBi, roleName) {
      var svg = S.create(400, 236, { alt: titleBi });
      svg.setAttribute('data-role', roleName);
      svg.setAttribute('data-cols', String(cols));
      svg.setAttribute('data-takec', String(takeC));
      svg.setAttribute('data-rows', String(rows));
      svg.setAttribute('data-taker', String(takeR));
      svg.setAttribute('data-both', String(takeC * takeR));
      svg.setAttribute('data-total', String(cols * rows));

      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 400, height: 236, rx: 14, fill: '#f8fafc' }));
      svg.appendChild(S.biText(200, 30, titleBi, { size: 21, weight: 800, fill: '#1e293b', gap: 24 }));

      var bx = 48, by = 78, bw = 304, bh = 136;
      var cw = bw / cols, rh = bh / rows;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var inC = c < takeC, inR = r < takeR;
          var fill = '#fef3c7';
          var cls = 'cell';
          if (inC && inR) { fill = '#1d4ed8'; cls = 'cell both'; }
          else if (inC) { fill = '#fde68a'; cls = 'cell col-on'; }
          else if (inR) { fill = '#bfdbfe'; cls = 'cell row-on'; }
          svg.appendChild(S.el('rect', {
            class: cls,
            x: (bx + c * cw).toFixed(1),
            y: (by + r * rh).toFixed(1),
            width: cw.toFixed(1),
            height: rh.toFixed(1),
            fill: fill,
            stroke: '#78350f',
            'stroke-width': '3'
          }));
        }
      }
      return svg;
    }

    function optionsFor(p) {
      var prod = product(p.a, p.b, p.c, p.d);
      var w1 = (p.a + p.c) + '/' + (p.b + p.d);
      var w2 = (p.a * p.c) + '/' + (p.b + p.d);
      if (w2 === prod.rawText || w2 === w1) w2 = (p.a * p.d) + '/' + (p.b * p.c);
      var list = [prod.rawText, w1, w2];
      var shift = state.probIdx % 3;
      return [list[shift], list[(shift + 1) % 3], list[(shift + 2) % 3]];
    }

    /** Nói rõ chiều nào của thanh chưa khớp với đề (con được đổi chỗ hai chiều cho nhau). */
    function fixHint(p) {
      var F = function (n, d) { return n + '/' + d; };
      var one = F(p.a, p.b), two = F(p.c, p.d), v = F(state.takeC, state.cols), g = F(state.takeR, state.rows);
      if (v === one || v === two) {
        var needR = v === one ? two : one;
        return { vi: 'Chiều dọc đã khớp. Con chỉnh chiều ngang cho đúng ' + needR + '.', en: 'The vertical cuts match. Now make the horizontal cuts show ' + needR + '.' };
      }
      if (g === one || g === two) {
        var needC = g === one ? two : one;
        return { vi: 'Chiều ngang đã khớp. Con chỉnh chiều dọc cho đúng ' + needC + '.', en: 'The horizontal cuts match. Now make the vertical cuts show ' + needC + '.' };
      }
      return { vi: 'Con chỉnh chiều dọc cho đúng ' + one + ', rồi chiều ngang cho đúng ' + two + '.', en: 'Make the vertical cuts show ' + one + ', then the horizontal cuts show ' + two + '.' };
    }

    function renderArea() {
      var p = PROBLEMS[state.probIdx];
      var prod = product(p.a, p.b, p.c, p.d);
      var ready = (state.cols === p.b && state.takeC === p.a && state.rows === p.d && state.takeR === p.c) ||
                  (state.cols === p.d && state.takeC === p.c && state.rows === p.b && state.takeR === p.a);

      var solvedCount = Object.keys(state.solved).length;
      var header = h('div.m4mf-card', {}, [
        h('div.m4mf-lbl', {}, [bi({
          vi: 'Đề ' + (state.probIdx + 1) + '/' + PROBLEMS.length + ' (đã đúng ' + solvedCount + '): tìm ' + p.a + '/' + p.b + ' × ' + p.c + '/' + p.d,
          en: 'Task ' + (state.probIdx + 1) + '/' + PROBLEMS.length + ' (solved ' + solvedCount + '): find ' + p.a + '/' + p.b + ' × ' + p.c + '/' + p.d
        }, 'span')])
      ]);

      var titleBi = {
        vi: 'Dọc: ' + state.takeC + '/' + state.cols + ' · Ngang: ' + state.takeR + '/' + state.rows,
        en: 'Cols: ' + state.takeC + '/' + state.cols + ' · Rows: ' + state.takeR + '/' + state.rows
      };
      var svg = drawBarSvg(state.cols, state.takeC, state.rows, state.takeR, titleBi, 'area-svg');

      function rowButtons(lblBi, values, curVal, rolePrefix, onPick) {
        return h('div.m4mf-row', {}, [
          h('div.m4mf-lbl', {}, [bi(lblBi, 'span')]),
          h('div.m4mf-btns', { 'data-role': rolePrefix }, values.map(function (v) {
            return h('button.m4mf-btn' + (curVal === v ? '.on' : ''), {
              type: 'button',
              'data-role': rolePrefix + '-' + v,
              'data-value': String(v),
              onclick: function () { onPick(v); }
            }, [String(v)]);
          }))
        ]);
      }

      var takeCList = [];
      for (var i = 1; i <= state.cols; i++) takeCList.push(i);
      var takeRList = [];
      for (var j = 1; j <= state.rows; j++) takeRList.push(j);

      var ansRow = h('div.m4mf-row', {}, [
        h('div.m4mf-lbl', {}, [bi({ vi: 'Chọn phân số phần tô đậm hai lần:', en: 'Pick the double-shaded fraction:' }, 'span')]),
        h('div.m4mf-btns', { 'data-role': 'ans-group' }, optionsFor(p).map(function (txt) {
          var isOk = state.pickedAns === txt && txt === prod.rawText && ready;
          return h('button.m4mf-btn' + (isOk ? '.ok' : ''), {
            type: 'button',
            'data-role': 'ans-' + txt.replace('/', '_'),
            'data-value': txt,
            onclick: function () {
              state.pickedAns = txt;
              if (!ready) {
                setMsg({
                  vi: fixHint(p).vi,
                  en: fixHint(p).en
                }, true);
                render();
                return;
              }
              if (txt === prod.rawText) {
                state.solved[state.probIdx] = true;
                var cnt = Object.keys(state.solved).length;
                if (cnt >= 2 && ctx && ctx.done) ctx.done('make-two');
                setMsg({
                  vi: 'Đúng rồi! Có ' + prod.rawN + ' ô tô hai lần trong ' + prod.rawD + ' ô bằng nhau: ' + prod.rawText + '.',
                  en: 'Right! There are ' + prod.rawN + ' double-shaded squares out of ' + prod.rawD + ': ' + prod.rawText + '.'
                }, true);
              } else {
                setMsg({
                  vi: 'Chưa khớp hình đâu. Con đếm số ô xanh đậm (tô hai lần) và tổng số ô của cả thanh.',
                  en: 'Not quite. Count the dark blue squares and the total squares in the bar.'
                }, true);
              }
              render();
            }
          }, [txt]);
        }))
      ]);

      var nextBtn = h('button.m4mf-btn', {
        type: 'button',
        'data-role': 'next-prob',
        onclick: function () {
          state.probIdx = (state.probIdx + 1) % PROBLEMS.length;
          state.pickedAns = null;
          state.takeR = 0;
          setMsg({
            vi: 'Đề mới đã sẵn sàng. Con chia thanh theo hai chiều rồi chọn kết quả.',
            en: 'New task ready. Cut the bar both ways then pick the result.'
          }, true);
          render();
        }
      }, [bi({ vi: 'Đề tiếp theo', en: 'Next task' }, 'span')]);

      KL.ui.clear(body);
      body.appendChild(header);
      body.appendChild(svg);
      body.appendChild(rowButtons({ vi: 'Chia dọc thành mấy phần:', en: 'Parts across:' }, COLS_LIST, state.cols, 'cols', function (v) {
        state.cols = v;
        if (state.takeC > v) state.takeC = v;
        state.pickedAns = null;
        setMsg({ vi: 'Đã chia dọc thành ' + v + ' phần bằng nhau.', en: 'Split vertically into ' + v + ' equal parts.' }, true);
        render();
      }));
      body.appendChild(rowButtons({ vi: 'Lấy mấy phần dọc:', en: 'Take how many:' }, takeCList, state.takeC, 'takec', function (v) {
        state.takeC = v;
        state.pickedAns = null;
        setMsg({ vi: 'Đã lấy ' + v + '/' + state.cols + ' theo chiều dọc.', en: 'Took ' + v + '/' + state.cols + ' vertically.' }, true);
        render();
      }));
      body.appendChild(rowButtons({ vi: 'Chia ngang thành mấy phần:', en: 'Parts down:' }, ROWS_LIST, state.rows, 'rows', function (v) {
        state.rows = v;
        if (state.takeR > v) state.takeR = v;
        state.pickedAns = null;
        setMsg({ vi: 'Đã chia ngang thành ' + v + ' hàng bằng nhau.', en: 'Split horizontally into ' + v + ' equal rows.' }, true);
        render();
      }));
      body.appendChild(rowButtons({ vi: 'Lấy mấy phần ngang:', en: 'Take how many:' }, takeRList, state.takeR, 'taker', function (v) {
        state.takeR = v;
        state.pickedAns = null;
        setMsg({ vi: 'Đã lấy ' + v + '/' + state.rows + ' theo chiều ngang.', en: 'Took ' + v + '/' + state.rows + ' horizontally.' }, true);
        render();
      }));
      body.appendChild(ansRow);
      body.appendChild(nextBtn);
    }

    function renderPredict() {
      var qBox = h('div.m4mf-card', {}, [
        h('div.m4mf-lbl', {}, [bi({
          vi: 'Đoán trước: 1/2 của 1/3 lớn hơn, bằng hay nhỏ hơn 1/3?',
          en: 'Predict: is 1/2 of 1/3 larger, equal to, or smaller than 1/3?'
        }, 'span')])
      ]);

      var choices = [
        { id: 'bigger', vi: 'Lớn hơn 1/3', en: 'Larger than 1/3' },
        { id: 'same', vi: 'Bằng 1/3', en: 'Equal to 1/3' },
        { id: 'smaller', vi: 'Nhỏ hơn 1/3', en: 'Smaller than 1/3' }
      ];

      var pickRow = h('div.m4mf-btns', { 'data-role': 'pred-choices' }, choices.map(function (ch) {
        return h('button.m4mf-btn' + (state.predChoice === ch.id ? '.on' : ''), {
          type: 'button',
          'data-role': 'pred-' + ch.id,
          onclick: function () {
            state.predChoice = ch.id;
            state.predShown = false;
            setMsg({
              vi: 'Đã ghi dự đoán. Con bấm Xem kết quả để kiểm chứng.',
              en: 'Prediction picked. Now press View result to check.'
            }, true);
            render();
          }
        }, [bi({ vi: ch.vi, en: ch.en }, 'span')]);
      }));

      var viewBtn = h('button.m4mf-btn', {
        type: 'button',
        'data-role': 'pred-view',
        onclick: function () {
          if (!state.predChoice) {
            setMsg({
              vi: 'Con chọn một dự đoán trước rồi mới bấm xem nhé.',
              en: 'Pick a prediction first before viewing.'
            }, true);
            return;
          }
          state.predShown = true;
          if (ctx && ctx.done) ctx.done('predict-smaller');
          if (state.predChoice === 'smaller') {
            setMsg({
              vi: 'Đúng rồi! 1/3 thanh là 2 ô, còn 1/2 của 1/3 chỉ là 1 ô (1/6 thanh), nhỏ hơn 1/3.',
              en: 'Right! 1/3 of the bar is 2 squares, while 1/2 of 1/3 is 1 square (1/6), smaller than 1/3.'
            }, true);
          } else {
            setMsg({
              vi: 'Nhìn thanh sô-cô-la: 1/3 có 2 ô, lấy một nửa chỉ còn 1 ô (1/6 thanh), nhỏ hơn 1/3.',
              en: 'Look at the bar: 1/3 has 2 squares, so half of it is 1 square (1/6), smaller than 1/3.'
            }, true);
          }
          render();
        }
      }, [bi({ vi: 'Xem kết quả', en: 'View result' }, 'span')]);

      KL.ui.clear(body);
      body.appendChild(qBox);
      body.appendChild(pickRow);
      body.appendChild(viewBtn);

      if (state.predShown) {
        var svg = drawBarSvg(3, 1, 2, 1, {
          vi: '1/2 của 1/3 = 1/6 (1 ô nhỏ hơn 2 ô)',
          en: '1/2 of 1/3 = 1/6 (1 square < 2)'
        }, 'pred-svg');
        body.appendChild(svg);
      } else {
        var preSvg = drawBarSvg(3, 1, 1, 0, {
          vi: 'Thanh bánh đang có 1/3 phần màu vàng',
          en: 'Bar showing 1/3 in yellow'
        }, 'pred-pre-svg');
        body.appendChild(preSvg);
      }
    }

    function render() {
      tabArea.setAttribute('class', 'm4mf-btn' + (state.mode === 'area' ? ' on' : ''));
      tabPred.setAttribute('class', 'm4mf-btn' + (state.mode === 'predict' ? ' on' : ''));
      if (state.mode === 'area') renderArea();
      else renderPredict();
    }

    setMsg(state.msg, false);
    render();
  }

  widget.model = {
    gcd: gcd,
    simplify: simplify,
    product: product,
    divide: divide,
    PROBLEMS: PROBLEMS
  };

  KL.registerWidget('m4-multiply-fractions/area', widget);
})(typeof window !== 'undefined' ? window : globalThis);
