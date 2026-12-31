/* m5-mixed-numbers/widgets.js — Khay bánh hỗn số & tia số đoán trước (Toán 5).
 * Nguyên bản 100%, tự vẽ bằng SVG. Không dùng thư viện ngoài, không kết nối mạng.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }

  var PUZZLES = [
    { id: 'p11-4', num: 11, den: 4 },
    { id: 'p7-2',  num: 7,  den: 2 },
    { id: 'p13-5', num: 13, den: 5 },
    { id: 'p14-3', num: 14, den: 3 },
    { id: 'p19-6', num: 19, den: 6 },
    { id: 'p25-8', num: 25, den: 8 }
  ];

  var PREDICT = {
    a: { whole: 3, num: 1, den: 5 },
    b: { whole: 2, num: 4, den: 5 },
    answer: 'a'
  };

  function toMixed(num, den) {
    if (!Number.isInteger(num) || !Number.isInteger(den) || den <= 0 || num < 0) {
      throw new RangeError('Invalid fraction inputs');
    }
    return { whole: Math.floor(num / den), num: num % den, den: den };
  }

  function toFraction(whole, num, den) {
    if (!Number.isInteger(whole) || !Number.isInteger(num) || !Number.isInteger(den) || den <= 0 || whole < 0 || num < 0) {
      throw new RangeError('Invalid mixed number inputs');
    }
    return { num: whole * den + num, den: den };
  }

  function position(whole, num, den) {
    if (den <= 0) throw new RangeError('Denominator must be positive');
    return whole + num / den;
  }

  function checkPack(puzzle, packedWholes, wholePick, remPick) {
    var target = toMixed(puzzle.num, puzzle.den);
    var loose = puzzle.num - packedWholes * puzzle.den;
    if (loose >= puzzle.den) {
      return {
        ok: false,
        kind: 'underpacked',
        msg: q(
          'Khay lẻ vẫn còn đủ miếng để gom thêm một cái bánh nguyên nữa.',
          'The loose tray still has enough slices to pack another whole cake.'
        )
      };
    }
    if (packedWholes > target.whole || loose < 0) {
      return {
        ok: false,
        kind: 'overpacked',
        msg: q(
          'Con đã gom quá số miếng đang có. Mở bớt một cái bánh nhé.',
          'You packed more slices than you have. Unpack one cake.'
        )
      };
    }
    if (wholePick !== target.whole && remPick !== target.num) {
      return {
        ok: false,
        kind: 'both-wrong',
        msg: q(
          'Khay bánh gom chuẩn rồi, nhưng cả phần nguyên lẫn số miếng lẻ con chọn đều chưa khớp hình.',
          'The trays are packed well, but both your whole number and leftover slices do not match the picture.'
        )
      };
    }
    if (wholePick !== target.whole) {
      return {
        ok: false,
        kind: 'whole-wrong',
        msg: q(
          'Phần nguyên chưa khớp. Con đếm lại số bánh đầy ở hàng trên.',
          'The whole number does not match. Count the full cakes in the top row.'
        )
      };
    }
    if (remPick !== target.num) {
      return {
        ok: false,
        kind: 'rem-wrong',
        msg: q(
          'Số miếng lẻ chưa khớp. Con đếm lại số miếng nằm ở khay lẻ bên dưới.',
          'The leftover slices do not match. Count the slices in the loose tray below.'
        )
      };
    }
    return {
      ok: true,
      kind: 'correct',
      msg: q(
        'Đúng rồi! ' + puzzle.num + ' miếng gom thành ' + target.whole + ' bánh nguyên và ' + target.num + '/' + target.den + ' bánh.',
        'Correct! ' + puzzle.num + ' slices pack into ' + target.whole + ' whole cakes and ' + target.num + '/' + target.den + ' of a cake.'
      )
    };
  }

  var model = {
    PUZZLES: PUZZLES,
    PREDICT: PREDICT,
    toMixed: toMixed,
    toFraction: toFraction,
    position: position,
    checkPack: checkPack
  };

  /* Helper: wedge path for slice i of den in circle (cx, cy, r) */
  function wedgePath(cx, cy, r, i, den) {
    var a1 = -Math.PI / 2 + (i * 2 * Math.PI) / den;
    var a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / den;
    var x1 = (cx + r * Math.cos(a1)).toFixed(2);
    var y1 = (cy + r * Math.sin(a1)).toFixed(2);
    var x2 = (cx + r * Math.cos(a2)).toFixed(2);
    var y2 = (cy + r * Math.sin(a2)).toFixed(2);
    var large = (a2 - a1) > Math.PI ? 1 : 0;
    return 'M' + cx + ',' + cy + ' L' + x1 + ',' + y1 + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x2 + ',' + y2 + ' Z';
  }

  function drawTraySvg(puzzle, packedWholes) {
    var svg = KL.svg.create(400, 280, { role: 'img' });
    svg.setAttribute('data-widget', 'm5-mixed-numbers/trays');
    svg.setAttribute('data-slices', String(puzzle.num));
    var el = KL.svg.el;

    svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 280, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.biText(200, 24,
      q(puzzle.num + ' miếng (mỗi bánh ' + puzzle.den + ' miếng)', puzzle.num + ' slices (' + puzzle.den + ' per cake)'),
      { size: 20, weight: 800, fill: INK, anchor: 'middle' }
    ));

    var loose = Math.max(0, puzzle.num - packedWholes * puzzle.den);
    var r = 28;
    /* Top row: packed whole cakes (max 5) */
    if (packedWholes === 0) {
      svg.appendChild(KL.svg.biText(200, 88,
        q('Chưa gom cái bánh nguyên nào', 'No whole cakes packed yet'),
        { size: 20, weight: 700, fill: MUTED, anchor: 'middle' }
      ));
    } else {
      var gap = 74;
      var startX = 200 - ((packedWholes - 1) * gap) / 2;
      for (var w = 0; w < packedWholes; w++) {
        var cx = startX + w * gap;
        var cy = 92;
        var cakeG = el('g', { class: 'obj-cake' }, []);
        for (var s = 0; s < puzzle.den; s++) {
          var sg = el('g', { class: 'obj-slice' }, [
            el('path', {
              d: wedgePath(cx, cy, r, s, puzzle.den),
              fill: '#fde68a', stroke: ORANGE, 'stroke-width': 2
            })
          ]);
          cakeG.appendChild(sg);
        }
        svg.appendChild(cakeG);
      }
    }

    /* Bottom box: loose slices, arranged in equal-sized partial circles so every slice has the exact same size */
    svg.appendChild(el('rect', { x: 14, y: 140, width: 372, height: 128, rx: 10, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
    svg.appendChild(KL.svg.biText(200, 158,
      q('Khay lẻ: ' + loose + ' miếng', 'Loose tray: ' + loose + (loose === 1 ? ' slice' : ' slices')),
      { size: 20, weight: 700, fill: BLUE, anchor: 'middle' }
    ));

    if (loose > 0) {
      var groups = Math.ceil(loose / puzzle.den);
      var maxCols = Math.min(groups, 5);
      var lGap = Math.min(72, Math.floor(340 / Math.max(maxCols, 1)));
      var lStart = 200 - ((maxCols - 1) * lGap) / 2;
      var remaining = loose;
      for (var g = 0; g < groups; g++) {
        var col = g % 5;
        var gcx = lStart + col * lGap;
        var gcy = 226;
        var count = Math.min(remaining, puzzle.den);
        remaining -= count;
        /* Faint guide ring of the same cake size */
        svg.appendChild(el('circle', { cx: gcx, cy: gcy, r: r, fill: 'none', stroke: '#e2e8f0', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }));
        for (var k = 0; k < count; k++) {
          svg.appendChild(el('g', { class: 'obj-slice' }, [
            el('path', {
              d: wedgePath(gcx, gcy, r, k, puzzle.den),
              fill: '#bfdbfe', stroke: BLUE, 'stroke-width': 2
            })
          ]));
        }
      }
    }

    return svg;
  }

  function drawLineSvg(revealed) {
    var svg = KL.svg.create(400, 210, { role: 'img' });
    svg.setAttribute('data-widget', 'm5-mixed-numbers/line');
    var el = KL.svg.el;

    svg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 210, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.biText(200, 28,
      q('Tia số từ 0 đến 4 (chia 5 phần)', 'Number line 0 to 4 (fifths)'),
      { size: 20, weight: 800, fill: INK, anchor: 'middle' }
    ));

    var x0 = 32, x4 = 368, y = 122, step = (x4 - x0) / 4;
    svg.appendChild(el('line', { x1: x0, y1: y, x2: x4 + 12, y2: y, stroke: INK, 'stroke-width': 3 }));
    svg.appendChild(el('path', { d: 'M' + (x4 + 6) + ',' + (y - 6) + ' L' + (x4 + 14) + ',' + y + ' L' + (x4 + 6) + ',' + (y + 6), fill: 'none', stroke: INK, 'stroke-width': 3 }));

    for (var i = 0; i <= 20; i++) {
      var tx = x0 + (i / 5) * step;
      var isWhole = (i % 5 === 0);
      svg.appendChild(el('line', {
        x1: tx.toFixed(1), y1: isWhole ? y - 12 : y - 6,
        x2: tx.toFixed(1), y2: isWhole ? y + 12 : y + 6,
        stroke: isWhole ? INK : MUTED, 'stroke-width': isWhole ? 3 : 1.5
      }));
      if (isWhole) {
        svg.appendChild(el('text', {
          x: tx.toFixed(1), y: y + 32, 'text-anchor': 'middle',
          'font-size': 20, 'font-weight': 800, fill: INK
        }, [String(i / 5)]));
      }
    }

    if (revealed) {
      var posA = position(PREDICT.a.whole, PREDICT.a.num, PREDICT.a.den);
      var posB = position(PREDICT.b.whole, PREDICT.b.num, PREDICT.b.den);
      var ax = x0 + posA * step;
      var bx = x0 + posB * step;

      svg.appendChild(el('circle', { class: 'obj-dot', cx: bx.toFixed(1), cy: y, r: 7, fill: PURPLE, stroke: '#ffffff', 'stroke-width': 2 }));
      svg.appendChild(KL.svg.biText(bx - 16, y - 44, q('2 và 4/5', '2 and 4/5'), { size: 20, weight: 800, fill: PURPLE, anchor: 'middle' }));

      svg.appendChild(el('circle', { class: 'obj-dot', cx: ax.toFixed(1), cy: y, r: 7, fill: GREEN, stroke: '#ffffff', 'stroke-width': 2 }));
      svg.appendChild(KL.svg.biText(ax + 12, y + 60, q('3 và 1/5', '3 and 1/5'), { size: 20, weight: 800, fill: GREEN, anchor: 'middle' }));
    } else {
      svg.appendChild(KL.svg.biText(200, 178,
        q('Chọn dự đoán rồi xem hai điểm hiện ra', 'Predict first to reveal both points'),
        { size: 20, weight: 700, fill: MUTED, anchor: 'middle' }
      ));
    }

    return svg;
  }

  function traysWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('m5-mn-style',
      '.m5mn-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.m5mn-tabs,.m5mn-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.m5mn-btn{padding:8px 12px;min-height:44px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;font-size:15px}' +
      '.m5mn-btn.active{border-color:#1d4ed8;background:#eff6ff;color:#1d4ed8}' +
      '.m5mn-btn.primary{border-color:#15803d;background:#15803d;color:#fff}.m5mn-btn.primary .bi > .en{color:#fff !important}' +
      '.m5mn-msg{padding:10px 12px;border-radius:10px;background:#f1f5f9;font-size:15px;font-weight:600}' +
      '.m5mn-msg.ok{background:#dcfce7;color:#14532d}.m5mn-msg.err{background:#ffedd5;color:#9a3412}'
    );

    var state = {
      tab: 'pack',
      pIdx: 0,
      packed: 0,
      wholePick: 1,
      remPick: 1,
      msg: null,
      msgOk: false,
      solvedDens: {},
      predictPick: null,
      predictRevealed: false
    };

    function currentPuzzle() { return PUZZLES[state.pIdx]; }

    function selectPuzzle(idx) {
      state.pIdx = idx;
      state.packed = 0;
      state.wholePick = 1;
      state.remPick = 1;
      state.msg = null;
      state.msgOk = false;
      render();
    }

    function render() {
      KL.ui.clear(host);
      var wrap = h('div', { class: 'm5mn-wrap' }, []);

      var tabs = h('div', { class: 'm5mn-tabs' }, [
        h('button', {
          type: 'button',
          class: 'm5mn-btn' + (state.tab === 'pack' ? ' active' : ''),
          'data-role': 'tab-pack',
          onclick: function () { state.tab = 'pack'; render(); }
        }, [bi(q('1. Gom khay bánh', '1. Pack cake trays'))]),
        h('button', {
          type: 'button',
          class: 'm5mn-btn' + (state.tab === 'predict' ? ' active' : ''),
          'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; render(); }
        }, [bi(q('2. Đoán trên tia số', '2. Predict on number line'))])
      ]);
      wrap.appendChild(tabs);

      if (state.tab === 'pack') {
        var pz = currentPuzzle();
        var pRow = h('div', { class: 'm5mn-row' }, PUZZLES.map(function (p, i) {
          var mark = state.solvedDens[p.den] ? ' ✓' : '';
          return h('button', {
            type: 'button',
            class: 'm5mn-btn' + (i === state.pIdx ? ' active' : ''),
            'data-role': 'puzzle-' + i,
            onclick: function () { selectPuzzle(i); }
          }, [p.num + '/' + p.den + mark]);
        }));
        wrap.appendChild(pRow);
        wrap.appendChild(drawTraySvg(pz, state.packed));

        var packRow = h('div', { class: 'm5mn-row' }, [
          h('button', {
            type: 'button', class: 'm5mn-btn', 'data-role': 'unpack-one',
            onclick: function () {
              if (state.packed > 0) { state.packed--; state.msg = null; render(); }
            }
          }, [bi(q('− Mở 1 bánh', '− Unpack 1 cake'))]),
          h('button', {
            type: 'button', class: 'm5mn-btn active', 'data-role': 'pack-one',
            onclick: function () {
              if (pz.num - state.packed * pz.den >= pz.den) { state.packed++; state.msg = null; }
              else {
                state.msgOk = false;
                state.msg = q('Khay lẻ không còn đủ ' + pz.den + ' miếng để gom thêm một bánh.', 'The loose tray does not have ' + pz.den + ' slices left for another cake.');
              }
              render();
            }
          }, [bi(q('+ Gom 1 bánh', '+ Pack 1 cake'))])
        ]);
        wrap.appendChild(packRow);

        var wholeRow = h('div', { class: 'm5mn-row' }, [
          h('span', {}, [bi(q('Phần nguyên:', 'Whole:'))])
        ].concat([1, 2, 3, 4, 5].map(function (n) {
          return h('button', {
            type: 'button',
            class: 'm5mn-btn' + (state.wholePick === n ? ' active' : ''),
            'data-role': 'whole-' + n,
            onclick: function () { state.wholePick = n; state.msg = null; render(); }
          }, [String(n)]);
        })));
        wrap.appendChild(wholeRow);

        var remChoices = [];
        for (var r = 1; r < pz.den; r++) remChoices.push(r);
        var remRow = h('div', { class: 'm5mn-row' }, [
          h('span', {}, [bi(q('Số miếng lẻ (trên ' + pz.den + '):', 'Leftover slices (out of ' + pz.den + '):'))])
        ].concat(remChoices.map(function (n) {
          return h('button', {
            type: 'button',
            class: 'm5mn-btn' + (state.remPick === n ? ' active' : ''),
            'data-role': 'rem-' + n,
            onclick: function () { state.remPick = n; state.msg = null; render(); }
          }, [n + '/' + pz.den]);
        })));
        wrap.appendChild(remRow);

        wrap.appendChild(h('div', { class: 'm5mn-row' }, [
          h('button', {
            type: 'button', class: 'm5mn-btn primary', 'data-role': 'check-btn',
            onclick: function () {
              var res = checkPack(pz, state.packed, state.wholePick, state.remPick);
              state.msg = res.msg;
              state.msgOk = res.ok;
              if (res.ok) {
                state.solvedDens[pz.den] = true;
                if (ctx && ctx.done) {
                  ctx.done('t-pack');
                  if (Object.keys(state.solvedDens).length >= 2) ctx.done('t-more');
                }
              }
              render();
            }
          }, [bi(q('Kiểm tra', 'Check'))])
        ]));

        if (state.msg) {
          wrap.appendChild(h('div', { class: 'm5mn-msg ' + (state.msgOk ? 'ok' : 'err') }, [bi(state.msg)]));
        }
      } else {
        wrap.appendChild(h('div', { class: 'm5mn-msg' }, [
          bi(q('Đoán trước: 3 và 1/5 với 2 và 4/5, số nào lớn hơn?', 'Predict first: which is greater, 3 and 1/5 or 2 and 4/5?'))
        ]));
        var choices = [
          { id: 'a', label: q('3 và 1/5 lớn hơn', '3 and 1/5 is greater') },
          { id: 'b', label: q('2 và 4/5 lớn hơn', '2 and 4/5 is greater') },
          { id: 'eq', label: q('Hai số bằng nhau', 'They are equal') }
        ];
        wrap.appendChild(h('div', { class: 'm5mn-row' }, choices.map(function (c) {
          return h('button', {
            type: 'button',
            class: 'm5mn-btn' + (state.predictPick === c.id ? ' active' : ''),
            'data-role': 'pred-' + c.id,
            onclick: function () {
              state.predictPick = c.id;
              state.predictRevealed = true;
              if (ctx && ctx.done) ctx.done('t-predict');
              render();
            }
          }, [bi(c.label)]);
        })));
        wrap.appendChild(drawLineSvg(state.predictRevealed));
        if (state.predictRevealed) {
          var isRight = state.predictPick === PREDICT.answer;
          var fb = isRight
            ? q('Đúng rồi! 3 và 1/5 nằm bên phải mốc 3, còn 2 và 4/5 chưa tới mốc 3.', 'Right! 3 and 1/5 lies past 3, while 2 and 4/5 is still below 3.')
            : q('Nhìn tia số nhé: 3 và 1/5 đã vượt mốc 3, còn 2 và 4/5 vẫn ở trước mốc 3 nên 3 và 1/5 lớn hơn.', 'Look at the number line: 3 and 1/5 is past 3, while 2 and 4/5 is still before 3, so 3 and 1/5 is greater.');
          wrap.appendChild(h('div', { class: 'm5mn-msg ' + (isRight ? 'ok' : 'err') }, [bi(fb)]));
        }
      }

      host.appendChild(wrap);
    }

    render();
  }

  traysWidget.model = model;
  KL.registerWidget('m5-mixed-numbers/trays', traysWidget);
})(typeof window !== 'undefined' ? window : globalThis);
