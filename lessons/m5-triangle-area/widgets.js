/* m5-triangle-area/widgets.js — Trò "Dời đỉnh và ghép đôi tam giác trên giấy kẻ ô" (Toán lớp 5)
 * Biên soạn mới 100% cho Hiểu Tận Gốc. Không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** Pure triangle area S = a * h / 2 (clean 1-decimal rounding, no FP drift). */
  function triangle(a, h) {
    return Math.round(a * h * 5) / 10;
  }

  /** Pure trapezium area S = (a + b) * h / 2 (clean 1-decimal rounding, no FP drift). */
  function trapezium(a, b, h) {
    return Math.round((a + b) * h * 5) / 10;
  }

  /** Grid vertex coordinates for a triangle with horizontal base on y=0 and apex at (apexOffset, h). */
  function vertices(base, h, apexOffset) {
    return [[0, 0], [base, 0], [apexOffset, h]];
  }

  /** Polygon area from vertex coordinates using the shoelace formula (for independent verification). */
  function shoelace(pts) {
    var sum = 0;
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i];
      var b = pts[(i + 1) % pts.length];
      sum += a[0] * b[1] - b[0] * a[1];
    }
    return Math.round(Math.abs(sum) * 5) / 10;
  }

  function fmtVi(n) { return String(n).replace('.', ','); }

  // 4 distinct triangles on the grid (areas 12, 10, 7, 15 — distinct from all lesson.js questions)
  var TASKS = [
    { id: 't1', base: 6, targetH: 4, initH: 3, initApex: 2, choices: [24, 12, 10] },
    { id: 't2', base: 5, targetH: 4, initH: 2, initApex: 1, choices: [10, 20, 9] },
    { id: 't3', base: 7, targetH: 2, initH: 4, initApex: 3, choices: [14, 9, 7] },
    { id: 't4', base: 6, targetH: 5, initH: 3, initApex: 4, choices: [30, 15, 11] }
  ];

  var STYLES = [
    '.m5ta-wrap { font-family: system-ui, sans-serif; color: #0f172a; }',
    '.m5ta-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }',
    '.m5ta-btn { min-width: 56px; min-height: 56px; padding: 8px 14px; border-radius: 12px; border: 2px solid #cbd5e1; background: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }',
    '.m5ta-btn[aria-pressed="true"] { border-color: #0284c7; background: #e0f2fe; color: #0369a1; }',
    '.m5ta-btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }',
    '.m5ta-act { background: #0284c7; color: #fff; border-color: #0369a1; }',
    '.m5ta-ok { background: #16a34a; color: #fff; border-color: #15803d; }',
    '.m5ta-act .bi > .en, .m5ta-ok .bi > .en { color: #fff !important; }',
    '.m5ta-msg { padding: 10px 14px; border-radius: 10px; background: #f8fafc; border: 2px solid #e2e8f0; margin: 10px 0; font-size: 16px; font-weight: 600; min-height: 48px; }',
    '.m5ta-msg[data-state="ok"] { background: #dcfce7; border-color: #16a34a; color: #166534; }',
    '.m5ta-msg[data-state="err"] { background: #fef2f2; border-color: #dc2626; color: #991b1b; }',
    '.m5ta-svgbox { background: #f8fafc; border-radius: 14px; padding: 6px; border: 1px solid #e2e8f0; }'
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

  function mount(el, ctx) {
    var ui = KL.ui;
    ui.addStyle('m5-triangle-area-shear', STYLES);

    var state = {
      mode: 'practice', // 'practice' | 'predict'
      taskIdx: 0,
      h: TASKS[0].initH,
      apex: TASKS[0].initApex,
      doubled: false,
      solvedIds: {},
      predictGuess: null,
      predictChecked: false,
      msgState: 'info',
      msg: {
        vi: 'Chỉnh chiều cao đúng với đề, có thể dời đỉnh trái/phải, bấm Ghép đôi rồi chọn diện tích.',
        en: 'Set the height to match the task, optionally shift the apex, press Double up, then pick the area.'
      }
    };

    function say(biObj) {
      if (KL.speak && KL.speak.say) KL.speak.say(biObj);
    }

    function currentTask() {
      return TASKS[state.taskIdx];
    }

    function renderSvg(svgBox) {
      ui.clear(svgBox);
      var svg = KL.svg.create(400, 224, { role: 'img', 'aria-label': 'Triangle on square grid' });
      svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 224, rx: 12, fill: '#f8fafc' }));

      // Grid origin: 16 cols x 7 rows, cell = 22 px, x0 = 24, yBase = 186
      var cell = 22, gx0 = 24, gy0 = 32, cols = 16, rows = 7;
      var gridG = KL.svg.el('g', { 'class': 'obj-grid' });
      for (var c = 0; c <= cols; c++) {
        gridG.appendChild(KL.svg.el('line', {
          x1: gx0 + c * cell, y1: gy0, x2: gx0 + c * cell, y2: gy0 + rows * cell,
          stroke: '#e2e8f0', 'stroke-width': 1.2
        }));
      }
      for (var r = 0; r <= rows; r++) {
        gridG.appendChild(KL.svg.el('line', {
          x1: gx0, y1: gy0 + r * cell, x2: gx0 + cols * cell, y2: gy0 + r * cell,
          stroke: '#e2e8f0', 'stroke-width': 1.2
        }));
      }
      svg.appendChild(gridG);

      var base, h, apex, showDouble;
      if (state.mode === 'practice') {
        var t = currentTask();
        base = t.base;
        h = state.h;
        apex = state.apex;
        showDouble = state.doubled;
      } else {
        // Predict mode: base 6, h 3, apex moves from 2 to 5 (+3 right)
        base = 6;
        h = 3;
        apex = state.predictChecked ? 5 : 2;
        showDouble = state.predictChecked;
      }

      // Map logical (x, y) to SVG pixels with origin at grid col 3, row 6 (y=0 on row 6)
      var ox = gx0 + 3 * cell;
      var oy = gy0 + 6 * cell;
      function px(x) { return ox + x * cell; }
      function py(y) { return oy - y * cell; }

      var pts = vertices(base, h, apex);
      var triStr = pts.map(function (p) { return px(p[0]) + ',' + py(p[1]); }).join(' ');

      // Second equal triangle, cut along its height: the two pieces fill the corners of the rectangle
      if (showDouble) {
        [[0, apex], [base, base - apex]].forEach(function (c) {
          if (!c[1]) return;
          svg.appendChild(KL.svg.el('polygon', {
            'class': 'obj-tri-copy',
            points: px(c[0]) + ',' + py(0) + ' ' + px(c[0]) + ',' + py(h) + ' ' + px(apex) + ',' + py(h),
            fill: '#fed7aa', 'fill-opacity': '0.78', stroke: '#ea580c', 'stroke-width': 2.2, 'stroke-dasharray': '5 3'
          }));
        });
      }

      // Main triangle
      svg.appendChild(KL.svg.el('polygon', {
        'class': 'obj-tri',
        points: triStr,
        fill: '#bae6fd',
        'fill-opacity': '0.82',
        stroke: '#0284c7',
        'stroke-width': 2.6
      }));

      // Height dashed line + right-angle mark
      svg.appendChild(KL.svg.el('line', {
        'class': 'obj-height',
        x1: px(apex), y1: py(h), x2: px(apex), y2: py(0),
        stroke: '#dc2626', 'stroke-width': 2.4, 'stroke-dasharray': '5 3'
      }));
      var sq = 8;
      var sqDir = apex === base ? -sq : sq;
      svg.appendChild(KL.svg.el('path', {
        d: 'M ' + px(apex) + ' ' + (py(0) - sq) + ' L ' + (px(apex) + sqDir) + ' ' + (py(0) - sq) + ' L ' + (px(apex) + sqDir) + ' ' + py(0),
        fill: 'none', stroke: '#dc2626', 'stroke-width': 2
      }));

      // Top title (bilingual with VI/EN decimals if any)
      var titleVi = 'Đáy ' + base + ' ô · Cao ' + h + ' ô';
      var titleEn = 'Base ' + base + ' · Height ' + h;
      addBiText(svg, 200, 20, titleVi, titleEn, { size: 19, fill: '#0f172a' });

      svgBox.appendChild(svg);
    }

    function render() {
      ui.clear(el);
      var t = currentTask();
      var solvedCount = Object.keys(state.solvedIds).length;

      var wrap = ui.h('div', {
        'class': 'm5ta-wrap',
        'data-role': 'shear-widget',
        'data-mode': state.mode,
        'data-task': t.id,
        'data-base': String(t.base),
        'data-h': String(state.h),
        'data-apex': String(state.apex),
        'data-doubled': state.doubled ? '1' : '0',
        'data-solved': String(solvedCount),
        'data-predict-checked': state.predictChecked ? '1' : '0'
      }, []);

      // Mode bar
      wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'mode-bar' }, [
        ui.h('button', {
          'class': 'm5ta-btn', type: 'button', 'data-role': 'mode-practice',
          'aria-pressed': state.mode === 'practice' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'practice';
            state.msgState = 'info';
            state.msg = { vi: 'Chọn hình, chỉnh chiều cao theo đề, bấm Ghép đôi rồi chọn diện tích.', en: 'Pick a triangle, set its height, press Double up, then choose the area.' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Ghép đôi trên lưới', en: 'Double on grid' })]),
        ui.h('button', {
          'class': 'm5ta-btn', type: 'button', 'data-role': 'mode-predict',
          'aria-pressed': state.mode === 'predict' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'predict';
            state.predictGuess = null;
            state.predictChecked = false;
            state.msgState = 'info';
            state.msg = { vi: 'Dời đỉnh sang phải 3 ô nhưng giữ nguyên chiều cao 3 ô. Đoán xem diện tích tăng, giảm hay giữ nguyên?', en: 'Shift the apex 3 units right while keeping height 3. Predict: does the area grow, shrink, or stay the same?' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]));

      var svgBox = ui.h('div', { 'class': 'm5ta-svgbox', 'data-role': 'svg-box' }, []);
      renderSvg(svgBox);
      wrap.appendChild(svgBox);

      wrap.appendChild(ui.h('div', {
        'class': 'm5ta-msg',
        'data-role': 'message',
        'data-state': state.msgState,
        role: 'status',
        'aria-live': 'polite'
      }, [ui.bi(state.msg)]));

      if (state.mode === 'practice') {
        // Task selector
        wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'task-bar' }, TASKS.map(function (tk, idx) {
          var mark = state.solvedIds[tk.id] ? ' ✓' : '';
          return ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'task-' + tk.id,
            'aria-pressed': state.taskIdx === idx ? 'true' : 'false',
            onclick: function () {
              state.taskIdx = idx;
              state.h = tk.initH;
              state.apex = tk.initApex;
              state.doubled = false;
              state.msgState = 'info';
              state.msg = {
                vi: 'Hình ' + (idx + 1) + ': đáy ' + tk.base + ' ô, cần chỉnh chiều cao thành ' + tk.targetH + ' ô rồi bấm Ghép đôi.',
                en: 'Shape ' + (idx + 1) + ': base ' + tk.base + ', set height to ' + tk.targetH + ', then press Double up.'
              };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đáy ' + tk.base + ', cao ' + tk.targetH + mark, en: 'Base ' + tk.base + ', h ' + tk.targetH + mark })]);
        })));

        // Shift apex & change height controls
        wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'ctrl-bar' }, [
          ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'apex-left',
            onclick: function () {
              if (state.apex > 0) state.apex -= 1;
              state.msgState = 'info';
              state.msg = { vi: 'Đỉnh cách góc trái ' + state.apex + ' ô. Đáy ' + t.base + ' ô và chiều cao ' + state.h + ' ô không đổi.', en: 'Apex is ' + state.apex + ' from the left corner. Base ' + t.base + ' and height ' + state.h + ' stay unchanged.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đỉnh ◀', en: 'Apex ◀' })]),
          ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'apex-right',
            onclick: function () {
              if (state.apex < t.base) state.apex += 1;
              state.msgState = 'info';
              state.msg = { vi: 'Đỉnh cách góc trái ' + state.apex + ' ô. Đáy ' + t.base + ' ô và chiều cao ' + state.h + ' ô không đổi.', en: 'Apex is ' + state.apex + ' from the left corner. Base ' + t.base + ' and height ' + state.h + ' stay unchanged.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Đỉnh ▶', en: 'Apex ▶' })]),
          ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'h-down',
            onclick: function () {
              if (state.h > 2) state.h -= 1;
              state.doubled = false;
              state.msgState = 'info';
              state.msg = { vi: 'Chiều cao hiện tại là ' + state.h + ' ô (đề yêu cầu ' + t.targetH + ' ô).', en: 'Height is now ' + state.h + ' (target is ' + t.targetH + ').' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Cao −1', en: 'Height −1' })]),
          ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'h-up',
            onclick: function () {
              if (state.h < 5) state.h += 1;
              state.doubled = false;
              state.msgState = 'info';
              state.msg = { vi: 'Chiều cao hiện tại là ' + state.h + ' ô (đề yêu cầu ' + t.targetH + ' ô).', en: 'Height is now ' + state.h + ' (target is ' + t.targetH + ').' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Cao +1', en: 'Height +1' })]),
          ui.h('button', {
            'class': 'm5ta-btn m5ta-act', type: 'button', 'data-role': 'btn-double',
            onclick: function () {
              if (state.h !== t.targetH) {
                state.doubled = false;
                state.msgState = 'err';
                state.msg = {
                  vi: 'Chiều cao đang là ' + state.h + ' ô, chưa đúng đề (' + t.targetH + ' ô). Con chỉnh chiều cao trước nhé.',
                  en: 'Height is ' + state.h + ', not the target ' + t.targetH + '. Adjust the height first.'
                };
              } else {
                state.doubled = true;
                state.msgState = 'ok';
                state.msg = {
                  vi: 'Hình thứ hai cắt theo đường cao, ghép vào được hình chữ nhật ' + t.base + ' × ' + state.h + ' ô. Một tam giác rộng bao nhiêu ô?',
                  en: 'A second triangle, cut along its height, fits to make a ' + t.base + ' × ' + state.h + ' rectangle. How many squares is one triangle?'
                };
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Ghép đôi', en: 'Double up' })])
        ]));

        // Area choices after doubling with correct height
        if (state.doubled && state.h === t.targetH) {
          var rightArea = triangle(t.base, t.targetH);
          wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'choice-bar' }, t.choices.map(function (ch, ci) {
            return ui.h('button', {
              'class': 'm5ta-btn', type: 'button', 'data-role': 'choice-' + ci,
              onclick: function () {
                if (ch === rightArea) {
                  state.solvedIds[t.id] = true;
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Đúng rồi! Hình chữ nhật có ' + (t.base * t.targetH) + ' ô vuông, nên một tam giác có ' + fmtVi(rightArea) + ' ô vuông.',
                    en: 'Correct! The rectangle has ' + (t.base * t.targetH) + ' square units, so one triangle has ' + rightArea + '.'
                  };
                  if (ctx && ctx.done) {
                    ctx.done('double-one');
                    if (Object.keys(state.solvedIds).length >= 4) ctx.done('solve-four');
                  }
                } else {
                  state.msgState = 'err';
                  state.msg = {
                    vi: 'Chưa khớp. Hình chữ nhật có mấy ô vuông, và ghép từ mấy tam giác bằng nhau?',
                    en: 'Not yet. How many squares are in the rectangle, and how many equal triangles make it?'
                  };
                }
                say(state.msg);
                render();
              }
            }, [ui.bi({ vi: fmtVi(ch) + ' ô vuông', en: ch + ' squares' })]);
          })));
        }
      } else {
        // Predict mode
        var guesses = [
          { id: 'more', vi: 'Tăng lên', en: 'Grows larger' },
          { id: 'same', vi: 'Giữ nguyên', en: 'Stays the same' },
          { id: 'less', vi: 'Giảm đi', en: 'Shrinks smaller' }
        ];
        wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'guess-bar' }, guesses.map(function (g) {
          return ui.h('button', {
            'class': 'm5ta-btn', type: 'button', 'data-role': 'guess-' + g.id,
            'aria-pressed': state.predictGuess === g.id ? 'true' : 'false',
            onclick: function () {
              state.predictGuess = g.id;
              state.predictChecked = false;
              state.msgState = 'info';
              state.msg = { vi: 'Con đoán: ' + g.vi + '. Bấm Dời đỉnh & Ghép đôi để xem.', en: 'You predicted: ' + g.en + '. Press Shift & Double to see.' };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: g.vi, en: g.en })]);
        })));

        wrap.appendChild(ui.h('div', { 'class': 'm5ta-bar', 'data-role': 'predict-act-bar' }, [
          ui.h('button', {
            'class': 'm5ta-btn m5ta-ok', type: 'button', 'data-role': 'btn-predict-check',
            onclick: function () {
              if (!state.predictGuess) {
                state.msgState = 'err';
                state.msg = { vi: 'Con chọn một dự đoán trước khi bấm Dời đỉnh & Ghép đôi nhé.', en: 'Pick a prediction before pressing Shift & Double.' };
              } else {
                state.predictChecked = true;
                // Call ctx.done immediately once student has guessed and viewed result
                if (ctx && ctx.done) ctx.done('predict-shear');
                if (state.predictGuess === 'same') {
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Đúng như con đoán! Đáy vẫn 6 ô và chiều cao vẫn 3 ô, nên diện tích giữ nguyên là 9 ô vuông.',
                    en: 'Just as predicted! Base stays 6 and height stays 3, so the area stays 9 square units.'
                  };
                } else {
                  state.msgState = 'info';
                  state.msg = {
                    vi: 'Nhìn hình sau khi dời đỉnh: đáy vẫn 6 ô và chiều cao vẫn 3 ô, nên diện tích giữ nguyên là 9 ô vuông.',
                    en: 'Look after shifting the apex: base is still 6 and height is still 3, so the area stays 9 square units.'
                  };
                }
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Dời đỉnh & Ghép đôi', en: 'Shift & Double' })])
        ]));
      }

      el.appendChild(wrap);
    }

    render();
  }

  mount.model = {
    triangle: triangle,
    trapezium: trapezium,
    vertices: vertices,
    shoelace: shoelace,
    TASKS: TASKS
  };

  KL.registerWidget('m5-triangle-area/shear', mount);
})(typeof window !== 'undefined' ? window : globalThis);
