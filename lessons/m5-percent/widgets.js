/* m5-percent/widgets.js — Trò "Đổi túi bi sang lưới 100 ô" (Toán lớp 5)
 * Biên soạn mới 100% cho Hiểu Tận Gốc. Không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** Exact percentage of part out of whole, rounded cleanly to 1 decimal place (no FP drift). */
  function percent(part, whole) {
    if (!whole) return 0;
    return Math.round((part * 1000) / whole) / 10;
  }

  /** Exact p% of whole, rounded cleanly to 1 decimal place (no FP drift). */
  function percentOf(p, whole) {
    return Math.round((p * whole) / 10) / 10;
  }

  /** Check whether assigning `cellsPerBall` cells to each of `whole` marbles fills exactly 100 cells. */
  function scaleCells(whole, cellsPerBall) {
    var total = whole * cellsPerBall;
    return { total: total, diff: total - 100, ok: total === 100 };
  }

  function fmtVi(n) { return String(n).replace('.', ','); }

  // 4 bags with totals 10, 20, 25, 50 (distinct answers from all lesson.js questions)
  var BAGS = [
    {
      id: 'b1', whole: 10, red: 7,
      label: { vi: '7 đỏ / 10 bi', en: '7 red / 10' },
      choices: [7, 70, 30]
    },
    {
      id: 'b2', whole: 20, red: 9,
      label: { vi: '9 đỏ / 20 bi', en: '9 red / 20' },
      choices: [45, 9, 55]
    },
    {
      id: 'b3', whole: 25, red: 6,
      label: { vi: '6 đỏ / 25 bi', en: '6 red / 25' },
      choices: [6, 30, 24]
    },
    {
      id: 'b4', whole: 50, red: 17,
      label: { vi: '17 đỏ / 50 bi', en: '17 red / 50' },
      choices: [17, 34, 66]
    }
  ];

  var SCALES = [1, 2, 4, 5, 10];

  var STYLES = [
    '.m5pc-wrap { font-family: system-ui, sans-serif; color: #0f172a; }',
    '.m5pc-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }',
    '.m5pc-btn { min-width: 56px; min-height: 56px; padding: 8px 14px; border-radius: 12px; border: 2px solid #cbd5e1; background: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }',
    '.m5pc-btn[aria-pressed="true"] { border-color: #0284c7; background: #e0f2fe; color: #0369a1; }',
    '.m5pc-btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }',
    '.m5pc-act { background: #0284c7; color: #fff; border-color: #0369a1; }',
    '.m5pc-ok { background: #16a34a; color: #fff; border-color: #15803d; }',
    '.m5pc-act .bi > .en, .m5pc-ok .bi > .en { color: #fff !important; }',
    '.m5pc-msg { padding: 10px 14px; border-radius: 10px; background: #f8fafc; border: 2px solid #e2e8f0; margin: 10px 0; font-size: 16px; font-weight: 600; min-height: 48px; }',
    '.m5pc-msg[data-state="ok"] { background: #dcfce7; border-color: #16a34a; color: #166534; }',
    '.m5pc-msg[data-state="err"] { background: #fef2f2; border-color: #dc2626; color: #991b1b; }',
    '.m5pc-svgbox { background: #f8fafc; border-radius: 14px; padding: 6px; border: 1px solid #e2e8f0; }'
  ].join('\n');

  function addBiText(svg, x, y, vi, en, opts) {
    var o = opts || {};
    var sz = o.size || 20;
    var g = KL.svg.el('g', { 'class': 'bi-svg' });
    var tVi = KL.svg.el('text', {
      'class': 'vi', x: x, y: y, 'text-anchor': o.anchor || 'middle',
      'font-size': sz, 'font-weight': o.weight || 700, fill: o.fill || '#0f172a'
    });
    tVi.textContent = vi;
    var tEn = KL.svg.el('text', {
      'class': 'en', x: x, y: y + Math.ceil(sz * 1.15), 'text-anchor': o.anchor || 'middle',
      'font-size': Math.max(16, sz - 3), 'font-weight': 600, fill: o.enFill || '#475569'
    });
    tEn.textContent = en;
    g.appendChild(tVi);
    g.appendChild(tEn);
    svg.appendChild(g);
  }

  function drawGrid100(svg, x0, y0, cell, filledRed, totalFilled, cls) {
    var g = KL.svg.el('g', { 'class': 'obj-grid ' + (cls || '') });
    var limit = Math.min(100, totalFilled);
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10);
      var c = i % 10;
      var fill = '#ffffff';
      var st = '#cbd5e1';
      var cellCls = 'pc-cell';
      if (i < filledRed) {
        fill = '#f87171';
        st = '#dc2626';
        cellCls = 'pc-cell on';
      } else if (i < limit) {
        fill = '#e2e8f0';
        st = '#94a3b8';
        cellCls = 'pc-cell bg';
      }
      g.appendChild(KL.svg.el('rect', {
        'class': cellCls,
        x: x0 + c * cell,
        y: y0 + r * cell,
        width: cell,
        height: cell,
        fill: fill,
        stroke: st,
        'stroke-width': 1.2
      }));
    }
    g.appendChild(KL.svg.el('rect', {
      x: x0, y: y0, width: cell * 10, height: cell * 10,
      fill: 'none', stroke: '#334155', 'stroke-width': 2
    }));
    svg.appendChild(g);
  }

  function mount(el, ctx) {
    var ui = KL.ui;
    ui.addStyle('m5-percent-grid', STYLES);

    var state = {
      mode: 'practice', // 'practice' | 'predict'
      bagIdx: 0,
      scale: 1,
      filled: false,
      fillOk: false,
      solvedIds: {},
      predictGuess: null,
      predictChecked: false,
      msgState: 'info',
      msg: {
        vi: 'Chọn một túi bi, chọn số ô ứng với 1 viên bi để đủ 100 ô rồi bấm Tô lưới.',
        en: 'Pick a marble bag, choose how many cells each marble fills to make 100, then press Fill grid.'
      }
    };

    function say(biObj) {
      if (KL.speak && KL.speak.say) KL.speak.say(biObj);
    }

    function currentBag() {
      return BAGS[state.bagIdx];
    }

    function renderSvg(svgBox) {
      ui.clear(svgBox);
      var svg = KL.svg.create(400, 226, { role: 'img', 'aria-label': 'Hundred grid' });
      svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 226, rx: 12, fill: '#f8fafc' }));

      if (state.mode === 'practice') {
        var b = currentBag();
        var sc = scaleCells(b.whole, state.scale);
        var redCells = state.filled ? Math.min(100, b.red * state.scale) : 0;
        var totCells = state.filled ? sc.total : 0;
        drawGrid100(svg, 24, 24, 17, redCells, totCells, 'main-grid');

        addBiText(svg, 298, 52, 'Túi: ' + b.red + ' đỏ / ' + b.whole + ' bi', 'Bag: ' + b.red + ' red / ' + b.whole, { size: 20, fill: '#0369a1' });
        addBiText(svg, 298, 114, '1 viên = ' + state.scale + ' ô', '1 marble = ' + state.scale + ' cells', { size: 20, fill: '#334155' });
        if (state.filled) {
          var statusVi = sc.ok ? 'Đủ 100 ô' : (sc.diff < 0 ? ('Thiếu ' + (-sc.diff) + ' ô') : ('Thừa ' + sc.diff + ' ô'));
          var statusEn = sc.ok ? 'Exactly 100' : (sc.diff < 0 ? ((-sc.diff) + ' cells short') : (sc.diff + ' cells over'));
          addBiText(svg, 298, 176, statusVi, statusEn, { size: 19, fill: sc.ok ? '#15803d' : '#dc2626' });
        } else {
          addBiText(svg, 298, 176, 'Chưa tô lưới', 'Not filled yet', { size: 19, fill: '#64748b' });
        }
      } else {
        // Predict mode: Bag A (6/10 -> 60%) vs Bag B (10/25 -> 40%)
        drawGrid100(svg, 26, 22, 13, state.predictChecked ? 60 : 0, state.predictChecked ? 100 : 0, 'grid-a');
        addBiText(svg, 91, 178, 'Túi A: 6 / 10', 'Bag A: 6 / 10', { size: 19, fill: '#0369a1' });

        drawGrid100(svg, 244, 22, 13, state.predictChecked ? 40 : 0, state.predictChecked ? 100 : 0, 'grid-b');
        addBiText(svg, 309, 178, 'Túi B: 10 / 25', 'Bag B: 10 / 25', { size: 19, fill: '#c2410c' });
      }

      svgBox.appendChild(svg);
    }

    function render() {
      ui.clear(el);
      var b = currentBag();
      var solvedCount = Object.keys(state.solvedIds).length;

      var wrap = ui.h('div', {
        'class': 'm5pc-wrap',
        'data-role': 'grid-widget',
        'data-mode': state.mode,
        'data-bag': b.id,
        'data-scale': String(state.scale),
        'data-filled': state.filled ? '1' : '0',
        'data-fill-ok': state.fillOk ? '1' : '0',
        'data-solved': String(solvedCount),
        'data-predict-checked': state.predictChecked ? '1' : '0'
      }, []);

      // Mode bar
      wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'mode-bar' }, [
        ui.h('button', {
          'class': 'm5pc-btn', type: 'button', 'data-role': 'mode-practice',
          'aria-pressed': state.mode === 'practice' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'practice';
            state.msgState = 'info';
            state.msg = { vi: 'Chọn túi bi, chọn số ô cho 1 viên bi rồi bấm Tô lưới.', en: 'Pick a bag, choose cells per marble, then press Fill grid.' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Đổi sang lưới 100', en: 'Fill 100-grid' })]),
        ui.h('button', {
          'class': 'm5pc-btn', type: 'button', 'data-role': 'mode-predict',
          'aria-pressed': state.mode === 'predict' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'predict';
            state.predictGuess = null;
            state.predictChecked = false;
            state.msgState = 'info';
            state.msg = { vi: 'Túi A có 6 đỏ/10 bi, túi B có 10 đỏ/25 bi. Đoán xem phần trăm bi đỏ của túi B cao hơn, bằng hay thấp hơn túi A?', en: 'Bag A has 6 red of 10; Bag B has 10 red of 25. Predict: is Bag B’s red percentage higher than, equal to or lower than Bag A’s?' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]));

      var svgBox = ui.h('div', { 'class': 'm5pc-svgbox', 'data-role': 'svg-box' }, []);
      renderSvg(svgBox);
      wrap.appendChild(svgBox);

      wrap.appendChild(ui.h('div', {
        'class': 'm5pc-msg',
        'data-role': 'message',
        'data-state': state.msgState,
        role: 'status',
        'aria-live': 'polite'
      }, [ui.bi(state.msg)]));

      if (state.mode === 'practice') {
        // Bag selector
        wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'bag-bar' }, BAGS.map(function (bag, idx) {
          var mark = state.solvedIds[bag.id] ? ' ✓' : '';
          return ui.h('button', {
            'class': 'm5pc-btn', type: 'button', 'data-role': 'bag-' + bag.id,
            'aria-pressed': state.bagIdx === idx ? 'true' : 'false',
            onclick: function () {
              state.bagIdx = idx;
              state.filled = false;
              state.fillOk = false;
              state.msgState = 'info';
              state.msg = {
                vi: 'Đã chọn túi ' + bag.red + ' đỏ trong ' + bag.whole + ' bi. Chọn số ô ứng với 1 viên bi rồi bấm Tô lưới.',
                en: 'Selected ' + bag.red + ' red out of ' + bag.whole + ' marbles. Pick cells per marble and press Fill grid.'
              };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: bag.label.vi + mark, en: bag.label.en + mark })]);
        })));

        // Scale buttons (cells per marble)
        wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'scale-bar' }, SCALES.map(function (sVal) {
          return ui.h('button', {
            'class': 'm5pc-btn', type: 'button', 'data-role': 'scale-' + sVal,
            'aria-pressed': state.scale === sVal ? 'true' : 'false',
            onclick: function () {
              state.scale = sVal;
              state.filled = false;
              state.fillOk = false;
              state.msgState = 'info';
              state.msg = {
                vi: 'Chọn 1 viên bi = ' + sVal + ' ô. Bấm Tô lưới để kiểm tra.',
                en: 'Selected 1 marble = ' + sVal + ' cells. Press Fill grid to check.'
              };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: sVal + ' ô/viên', en: sVal + '/marble' })]);
        })));

        // Fill button
        wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'act-bar' }, [
          ui.h('button', {
            'class': 'm5pc-btn m5pc-act', type: 'button', 'data-role': 'btn-fill',
            onclick: function () {
              var sc = scaleCells(b.whole, state.scale);
              state.filled = true;
              state.fillOk = sc.ok;
              if (sc.ok) {
                state.msgState = 'ok';
                state.msg = {
                  vi: 'Vừa khít 100 ô! Con đếm số ô đỏ trên lưới rồi chọn tỉ số phần trăm đúng.',
                  en: 'Exactly 100 cells! Count the red cells on the grid and pick the percentage.'
                };
              } else if (sc.diff < 0) {
                state.msgState = 'err';
                state.msg = {
                  vi: 'Mới được ' + sc.total + ' ô, còn thiếu ' + (-sc.diff) + ' ô mới đủ 100 ô. Con tăng số ô cho mỗi viên.',
                  en: 'Only ' + sc.total + ' cells — ' + (-sc.diff) + ' cells short of 100. Increase cells per marble.'
                };
              } else {
                state.msgState = 'err';
                state.msg = {
                  vi: 'Lên tới ' + sc.total + ' ô, thừa ' + sc.diff + ' ô so với 100 ô. Con giảm số ô cho mỗi viên.',
                  en: 'That makes ' + sc.total + ' cells — ' + sc.diff + ' cells over 100. Decrease cells per marble.'
                };
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Tô lưới', en: 'Fill grid' })])
        ]));

        // Percentage choice buttons only after exact 100-cell fill
        if (state.fillOk) {
          var rightPct = percent(b.red, b.whole);
          wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'choice-bar' }, b.choices.map(function (ch, ci) {
            return ui.h('button', {
              'class': 'm5pc-btn', type: 'button', 'data-role': 'choice-' + ci,
              onclick: function () {
                if (ch === rightPct) {
                  state.solvedIds[b.id] = true;
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Đúng rồi! ' + b.red + ' đỏ trong ' + b.whole + ' bi ứng với ' + fmtVi(rightPct) + ' ô trong 100 ô, tức ' + fmtVi(rightPct) + '%.',
                    en: 'Correct! ' + b.red + ' red of ' + b.whole + ' fills ' + rightPct + ' of 100 cells, so ' + rightPct + '%.'
                  };
                  if (ctx && ctx.done) {
                    ctx.done('fill-one');
                    if (Object.keys(state.solvedIds).length >= 3) ctx.done('fill-three');
                  }
                } else {
                  state.msgState = 'err';
                  state.msg = {
                    vi: 'Chưa khớp số ô đỏ trên lưới. Con nhìn lại có bao nhiêu hàng 10 ô và bao nhiêu ô lẻ màu đỏ.',
                    en: 'That does not match the red cells. Recount the full rows of 10 and extra red cells.'
                  };
                }
                say(state.msg);
                render();
              }
            }, [fmtVi(ch) + '%']);
          })));
        }
      } else {
        // Predict mode
        var guesses = [
          { id: 'higher', vi: 'Cao hơn túi A', en: 'Higher than Bag A' },
          { id: 'equal', vi: 'Bằng túi A', en: 'Equal to Bag A' },
          { id: 'lower', vi: 'Thấp hơn túi A', en: 'Lower than Bag A' }
        ];
        wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'guess-bar' }, guesses.map(function (g) {
          return ui.h('button', {
            'class': 'm5pc-btn', type: 'button', 'data-role': 'guess-' + g.id,
            'aria-pressed': state.predictGuess === g.id ? 'true' : 'false',
            onclick: function () {
              state.predictGuess = g.id;
              state.predictChecked = false;
              state.msgState = 'info';
              state.msg = {
                vi: 'Con đoán túi B ' + g.vi.toLowerCase() + '. Bấm Tô cả hai lưới để xem.',
                en: 'You predicted ' + g.en.toLowerCase() + '. Press Fill both grids to see.'
              };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: g.vi, en: g.en })]);
        })));

        wrap.appendChild(ui.h('div', { 'class': 'm5pc-bar', 'data-role': 'predict-act-bar' }, [
          ui.h('button', {
            'class': 'm5pc-btn m5pc-ok', type: 'button', 'data-role': 'btn-predict-fill',
            onclick: function () {
              if (!state.predictGuess) {
                state.msgState = 'err';
                state.msg = { vi: 'Con hãy chọn một dự đoán trước khi bấm Tô cả hai lưới.', en: 'Pick a prediction before pressing Fill both grids.' };
              } else {
                state.predictChecked = true;
                // Call ctx.done as soon as student has guessed and viewed the result (before right/wrong check)
                if (ctx && ctx.done) ctx.done('predict-compare');
                if (state.predictGuess === 'lower') {
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Đúng như con đoán! Túi A có 60 ô đỏ (60%), còn túi B chỉ có 40 ô đỏ (40%) dù nhiều bi đỏ hơn.',
                    en: 'Just as predicted! Bag A fills 60 red cells (60%), while Bag B fills 40 cells (40%) despite having more red marbles.'
                  };
                } else {
                  state.msgState = 'info';
                  state.msg = {
                    vi: 'Nhìn hai lưới vừa tô: túi A phủ tới 60 ô đỏ (60%), còn túi B chỉ phủ 40 ô đỏ (40%) vì tổng số bi của B lớn hơn.',
                    en: 'Look at both grids: Bag A covers 60 red cells (60%), while Bag B covers 40 cells (40%) because Bag B has more marbles in all.'
                  };
                }
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Tô cả hai lưới', en: 'Fill both grids' })])
        ]));
      }

      el.appendChild(wrap);
    }

    render();
  }

  mount.model = {
    percent: percent,
    percentOf: percentOf,
    scaleCells: scaleCells,
    BAGS: BAGS,
    SCALES: SCALES
  };

  KL.registerWidget('m5-percent/grid', mount);
})(typeof window !== 'undefined' ? window : globalThis);
