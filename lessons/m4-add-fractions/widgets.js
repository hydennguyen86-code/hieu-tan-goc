/* m4-add-fractions/widgets.js — Trò "Chia lại và ghép băng phân số" (Toán 4)
 * Biên soạn mới 100% cho Hiểu Tận Gốc. Không sao chép nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function common(b, d) {
    return (b * d) / gcd(b, d);
  }

  function add(a, b, c, d) {
    var den = common(b, d);
    return { num: a * (den / b) + c * (den / d), den: den };
  }

  function sub(a, b, c, d) {
    var den = common(b, d);
    return { num: a * (den / b) - c * (den / d), den: den };
  }

  var TARGETS = [2, 3, 4, 6, 8, 12];

  // 5 đề thực hành (cả cộng và trừ, không trùng đáp số với câu hỏi trong lesson.js)
  var PROBLEMS = [
    {
      id: 'p1', op: '+', a: 1, b: 4, c: 2, d: 4,
      label: { vi: '1/4 + 2/4', en: '1/4 + 2/4' },
      choices: [
        { num: 3, den: 8, text: '3/8' },
        { num: 3, den: 4, text: '3/4' },
        { num: 1, den: 4, text: '1/4' }
      ]
    },
    {
      id: 'p2', op: '-', a: 5, b: 8, c: 2, d: 8,
      label: { vi: '5/8 − 2/8', en: '5/8 − 2/8' },
      choices: [
        { num: 3, den: 8, text: '3/8' },
        { num: 7, den: 8, text: '7/8' },
        { num: 3, den: 16, text: '3/16' }
      ]
    },
    {
      id: 'p3', op: '+', a: 1, b: 2, c: 1, d: 6,
      label: { vi: '1/2 + 1/6', en: '1/2 + 1/6' },
      choices: [
        { num: 2, den: 8, text: '2/8' },
        { num: 4, den: 6, text: '4/6' },
        { num: 2, den: 6, text: '2/6' }
      ]
    },
    {
      id: 'p4', op: '-', a: 3, b: 4, c: 1, d: 8,
      label: { vi: '3/4 − 1/8', en: '3/4 − 1/8' },
      choices: [
        { num: 2, den: 4, text: '2/4' },
        { num: 2, den: 8, text: '2/8' },
        { num: 5, den: 8, text: '5/8' }
      ]
    },
    {
      id: 'p5', op: '-', a: 11, b: 12, c: 1, d: 3,
      label: { vi: '11/12 − 1/3', en: '11/12 − 1/3' },
      choices: [
        { num: 7, den: 12, text: '7/12' },
        { num: 10, den: 9, text: '10/9' },
        { num: 10, den: 12, text: '10/12' }
      ]
    }
  ];

  function solve(p) {
    return p.op === '+' ? add(p.a, p.b, p.c, p.d) : sub(p.a, p.b, p.c, p.d);
  }

  function checkSplit(p, target) {
    var ok1 = target % p.b === 0;
    var ok2 = target % p.d === 0;
    return { ok: ok1 && ok2, ok1: ok1, ok2: ok2 };
  }

  var STYLES = [
    '.m4af-wrap { font-family: system-ui, sans-serif; color: #0f172a; }',
    '.m4af-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }',
    '.m4af-btn { min-width: 56px; min-height: 56px; padding: 8px 14px; border-radius: 12px; border: 2px solid #cbd5e1; background: #fff; font-size: 16px; font-weight: 700; cursor: pointer; }',
    '.m4af-btn[aria-pressed="true"] { border-color: #0284c7; background: #e0f2fe; color: #0369a1; }',
    '.m4af-btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }',
    '.m4af-act { background: #0284c7; color: #fff; border-color: #0369a1; }',
    '.m4af-act-join { background: #16a34a; color: #fff; border-color: #15803d; }',
    '.m4af-act .bi > .en, .m4af-act-join .bi > .en { color: #fff !important; }',
    '.m4af-msg { padding: 10px 14px; border-radius: 10px; background: #f8fafc; border: 2px solid #e2e8f0; margin: 10px 0; font-size: 16px; font-weight: 600; min-height: 48px; }',
    '.m4af-msg[data-state="ok"] { background: #dcfce7; border-color: #16a34a; color: #166534; }',
    '.m4af-msg[data-state="err"] { background: #fef2f2; border-color: #dc2626; color: #991b1b; }',
    '.m4af-svgbox { background: #f8fafc; border-radius: 14px; padding: 6px; border: 1px solid #e2e8f0; }'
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
      'class': 'en', x: x, y: y + Math.ceil(sz * 1.1), 'text-anchor': o.anchor || 'middle',
      'font-size': Math.max(16, sz - 3), 'font-weight': 600, fill: o.enFill || '#475569'
    });
    tEn.textContent = en;
    g.appendChild(tVi);
    g.appendChild(tEn);
    svg.appendChild(g);
  }

  function addPlainText(svg, x, y, txt, opts) {
    var o = opts || {};
    var t = KL.svg.el('text', {
      x: x, y: y, 'text-anchor': o.anchor || 'middle',
      'font-size': o.size || 20, 'font-weight': o.weight || 700, fill: o.fill || '#0f172a'
    });
    t.textContent = txt;
    svg.appendChild(t);
  }

  /** Draw one fraction strip of exact length W = 280 from x = 76, split into `den` equal pieces, `num` shaded. */
  function drawStrip(svg, y, den, num, fillOn, clsPrefix) {
    var x0 = 76, W = 280, H = 32;
    var g = KL.svg.el('g', { 'class': 'obj-strip ' + clsPrefix });
    var pw = W / den;
    for (var i = 0; i < den; i++) {
      var on = i < num;
      g.appendChild(KL.svg.el('rect', {
        'class': 'pc' + (on ? ' on' : ''),
        x: +(x0 + i * pw).toFixed(1),
        y: y,
        width: +pw.toFixed(1),
        height: H,
        fill: on ? fillOn : '#ffffff',
        stroke: '#334155',
        'stroke-width': 2
      }));
    }
    svg.appendChild(g);
  }

  function mount(el, ctx) {
    var ui = KL.ui;
    ui.addStyle('m4-add-fractions-strips', STYLES);

    var state = {
      mode: 'practice',
      probIdx: 0,
      target: 4,
      splitDone: false,
      joined: false,
      solvedIds: {},
      predictGuess: null,
      predictChecked: false,
      msgState: 'info',
      msg: {
        vi: 'Chọn số phần chia lại (2, 3, 4, 6, 8, 12), bấm Chia lại rồi bấm Ghép.',
        en: 'Pick a number of parts (2, 3, 4, 6, 8, 12), press Split, then press Join.'
      }
    };

    function say(biObj) {
      if (KL.speak && KL.speak.say) KL.speak.say(biObj);
    }

    function currentProb() {
      return PROBLEMS[state.probIdx];
    }

    function renderSvg(svgBox) {
      ui.clear(svgBox);
      var svg = KL.svg.create(400, 224, { role: 'img', 'aria-label': 'Fraction strips' });
      svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 224, rx: 12, fill: '#f8fafc' }));

      if (state.mode === 'practice') {
        var p = currentProb();
        var d1 = state.splitDone ? state.target : p.b;
        var n1 = state.splitDone ? p.a * (state.target / p.b) : p.a;
        var d2 = state.splitDone ? state.target : p.d;
        var n2 = state.splitDone ? p.c * (state.target / p.d) : p.c;

        addPlainText(svg, 38, 48, n1 + '/' + d1, { size: 22, fill: '#0369a1' });
        drawStrip(svg, 24, d1, n1, '#38bdf8', 'strip-a');

        addPlainText(svg, 38, 97, p.op === '+' ? '+' : '−', { size: 22, fill: '#475569' });
        addPlainText(svg, 38, 126, n2 + '/' + d2, { size: 22, fill: '#c2410c' });
        drawStrip(svg, 92, d2, n2, '#fb923c', 'strip-b');

        addBiText(svg, 38, 174, 'Kết quả', 'Result', { size: 18, fill: '#15803d' });
        if (state.joined) {
          var resNum = p.op === '+' ? (n1 + n2) : (n1 - n2);
          drawStrip(svg, 160, state.target, resNum, '#4ade80', 'strip-res');
        } else {
          drawStrip(svg, 160, state.splitDone ? state.target : 1, 0, '#4ade80', 'strip-res');
        }
      } else {
        // Predict mode: 1/2 + 1/4 vs 1 whole strip
        var dA = state.predictChecked ? 4 : 2;
        var nA = state.predictChecked ? 2 : 1;
        addPlainText(svg, 38, 48, nA + '/' + dA, { size: 22, fill: '#0369a1' });
        drawStrip(svg, 24, dA, nA, '#38bdf8', 'strip-pa');

        addPlainText(svg, 38, 106, '1/4', { size: 22, fill: '#c2410c' });
        drawStrip(svg, 84, 4, 1, '#fb923c', 'strip-pb');

        addBiText(svg, 38, 168, '1 băng', '1 whole', { size: 18, fill: '#15803d' });
        drawStrip(svg, 152, 4, state.predictChecked ? 3 : 0, '#4ade80', 'strip-pres');
      }

      svgBox.appendChild(svg);
    }

    function render() {
      ui.clear(el);
      var p = currentProb();
      var solvedCount = Object.keys(state.solvedIds).length;

      var wrap = ui.h('div', {
        'class': 'm4af-wrap',
        'data-role': 'strips-widget',
        'data-mode': state.mode,
        'data-prob': p.id,
        'data-target': String(state.target),
        'data-split': state.splitDone ? '1' : '0',
        'data-joined': state.joined ? '1' : '0',
        'data-solved': String(solvedCount),
        'data-predict-checked': state.predictChecked ? '1' : '0'
      }, []);

      // Mode switch
      var modeBar = ui.h('div', { 'class': 'm4af-bar', 'data-role': 'mode-bar' }, [
        ui.h('button', {
          'class': 'm4af-btn',
          type: 'button',
          'data-role': 'mode-practice',
          'aria-pressed': state.mode === 'practice' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'practice';
            state.msgState = 'info';
            state.msg = { vi: 'Chọn đề, chia lại cho cùng cỡ phần rồi ghép hoặc bớt.', en: 'Pick a problem, split into equal parts, then join or take away.' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Thực hành', en: 'Practice' })]),
        ui.h('button', {
          'class': 'm4af-btn',
          type: 'button',
          'data-role': 'mode-predict',
          'aria-pressed': state.mode === 'predict' ? 'true' : 'false',
          onclick: function () {
            state.mode = 'predict';
            state.predictGuess = null;
            state.predictChecked = false;
            state.msgState = 'info';
            state.msg = { vi: 'Đoán trước: 1/2 + 1/4 nhiều hơn hay ít hơn 1 cả băng?', en: 'Predict: is 1/2 + 1/4 more or less than 1 whole strip?' };
            say(state.msg);
            render();
          }
        }, [ui.bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]);
      wrap.appendChild(modeBar);

      var svgBox = ui.h('div', { 'class': 'm4af-svgbox', 'data-role': 'svg-box' }, []);
      renderSvg(svgBox);
      wrap.appendChild(svgBox);

      var msgEl = ui.h('div', {
        'class': 'm4af-msg',
        'data-role': 'message',
        'data-state': state.msgState,
        role: 'status',
        'aria-live': 'polite'
      }, [ui.bi(state.msg)]);
      wrap.appendChild(msgEl);

      if (state.mode === 'practice') {
        // Problem selector
        var probBtns = PROBLEMS.map(function (pr, idx) {
          var mark = state.solvedIds[pr.id] ? ' ✓' : '';
          return ui.h('button', {
            'class': 'm4af-btn',
            type: 'button',
            'data-role': 'prob-' + pr.id,
            'aria-pressed': state.probIdx === idx ? 'true' : 'false',
            onclick: function () {
              state.probIdx = idx;
              state.splitDone = false;
              state.joined = false;
              state.msgState = 'info';
              state.msg = { vi: 'Đề ' + pr.label.vi + '. Chọn số phần để chia lại hai băng.', en: 'Problem ' + pr.label.en + '. Choose how many parts to split into.' };
              say(state.msg);
              render();
            }
          }, [pr.label.vi + mark]);
        });
        wrap.appendChild(ui.h('div', { 'class': 'm4af-bar', 'data-role': 'prob-bar' }, probBtns));

        // Target denominator buttons
        var targetBtns = TARGETS.map(function (tVal) {
          return ui.h('button', {
            'class': 'm4af-btn',
            type: 'button',
            'data-role': 'target-' + tVal,
            'aria-pressed': state.target === tVal ? 'true' : 'false',
            onclick: function () {
              state.target = tVal;
              state.splitDone = false;
              state.joined = false;
              state.msgState = 'info';
              state.msg = { vi: 'Đã chọn chia thành ' + tVal + ' phần. Bấm Chia lại để thử.', en: 'Selected ' + tVal + ' parts. Press Split to test.' };
              say(state.msg);
              render();
            }
          }, [String(tVal)]);
        });
        wrap.appendChild(ui.h('div', { 'class': 'm4af-bar', 'data-role': 'target-bar' }, targetBtns));

        // Split and Join buttons
        var actBar = ui.h('div', { 'class': 'm4af-bar', 'data-role': 'action-bar' }, [
          ui.h('button', {
            'class': 'm4af-btn m4af-act',
            type: 'button',
            'data-role': 'btn-split',
            onclick: function () {
              var chk = checkSplit(p, state.target);
              if (chk.ok) {
                state.splitDone = true;
                state.joined = false;
                state.msgState = 'ok';
                state.msg = {
                  vi: 'Hai băng đã cùng chia ' + state.target + ' phần bằng nhau! ' + (p.op === '+' ? 'Bấm Ghép nhé.' : 'Bấm Bớt đi nhé.'),
                  en: 'Both strips now have ' + state.target + ' equal parts! ' + (p.op === '+' ? 'Press Join.' : 'Press Take away.')
                };
              } else {
                state.splitDone = false;
                state.joined = false;
                state.msgState = 'err';
                if (!chk.ok1 && !chk.ok2) {
                  state.msg = {
                    vi: 'Cả hai băng đều bị lẻ phần khi chia ' + state.target + '. Con chọn số khác.',
                    en: 'Both strips have uneven parts with ' + state.target + '. Try another number.'
                  };
                } else if (!chk.ok1) {
                  state.msg = {
                    vi: 'Băng trên (mẫu ' + p.b + ') bị lẻ phần khi chia ' + state.target + '. Chọn số chia hết cho ' + p.b + '.',
                    en: 'Top strip (denominator ' + p.b + ') does not split evenly into ' + state.target + '.'
                  };
                } else {
                  state.msg = {
                    vi: 'Băng dưới (mẫu ' + p.d + ') bị lẻ phần khi chia ' + state.target + '. Chọn số chia hết cho ' + p.d + '.',
                    en: 'Bottom strip (denominator ' + p.d + ') does not split evenly into ' + state.target + '.'
                  };
                }
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Chia lại', en: 'Split' })]),
          ui.h('button', {
            'class': 'm4af-btn m4af-act-join',
            type: 'button',
            'data-role': 'btn-join',
            onclick: function () {
              if (!state.splitDone) {
                state.msgState = 'err';
                state.msg = {
                  vi: 'Cần bấm Chia lại để hai băng cùng cỡ phần đã.',
                  en: 'Press Split first so both strips have equal-sized parts.'
                };
              } else {
                state.joined = true;
                state.msgState = 'ok';
                state.msg = {
                  vi: (p.op === '+' ? 'Đã ghép xong!' : 'Đã bớt xong!') + ' Con đếm số phần tô trên băng kết quả và chọn phân số đúng.',
                  en: (p.op === '+' ? 'Joined!' : 'Taken away!') + ' Count the shaded parts on the result strip and pick the fraction.'
                };
              }
              say(state.msg);
              render();
            }
          }, [ui.bi(p.op === '+' ? { vi: 'Ghép', en: 'Join' } : { vi: 'Bớt đi', en: 'Take away' })])
        ]);
        wrap.appendChild(actBar);

        // Answer choices after joining
        if (state.joined) {
          var ans = solve(p);
          var choiceBtns = p.choices.map(function (raw, ci) {
            // the right answer is written in the parts the child chose, e.g. 6/8 when 1/4 + 2/4 is split into 8
            var right = raw.num * ans.den === ans.num * raw.den;
            var ch = right ? { num: ans.num * state.target / ans.den, den: state.target } : raw;
            var chText = ch.num + '/' + ch.den;
            return ui.h('button', {
              'class': 'm4af-btn',
              type: 'button',
              'data-role': 'choice-' + ci,
              onclick: function () {
                if (right) {
                  state.solvedIds[p.id] = true;
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Đúng rồi! ' + p.label.vi + ' = ' + chText + '.',
                    en: 'Correct! ' + p.label.en + ' = ' + chText + '.'
                  };
                  if (ctx && ctx.done) {
                    ctx.done('split-and-join');
                    if (Object.keys(state.solvedIds).length >= 3) ctx.done('solve-three');
                  }
                } else {
                  state.msgState = 'err';
                  state.msg = {
                    vi: 'Chưa đúng. Con đếm lại số phần tô và tổng số phần trên băng kết quả.',
                    en: 'Not yet. Recount the shaded parts and total parts on the result strip.'
                  };
                }
                say(state.msg);
                render();
              }
            }, [chText]);
          });
          wrap.appendChild(ui.h('div', { 'class': 'm4af-bar', 'data-role': 'choice-bar' }, choiceBtns));
        }
      } else {
        // Predict mode UI
        var guesses = [
          { id: 'less', vi: 'Ít hơn 1', en: 'Less than 1' },
          { id: 'equal', vi: 'Bằng đúng 1', en: 'Equal to 1' },
          { id: 'more', vi: 'Nhiều hơn 1', en: 'More than 1' }
        ];
        var gBtns = guesses.map(function (g) {
          return ui.h('button', {
            'class': 'm4af-btn',
            type: 'button',
            'data-role': 'guess-' + g.id,
            'aria-pressed': state.predictGuess === g.id ? 'true' : 'false',
            onclick: function () {
              state.predictGuess = g.id;
              state.predictChecked = false;
              state.msgState = 'info';
              state.msg = {
                vi: 'Con đoán ' + g.vi + '. Bấm Ghép kiểm tra để xem băng kết quả.',
                en: 'You guessed ' + g.en + '. Press Join to check.'
              };
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: g.vi, en: g.en })]);
        });
        wrap.appendChild(ui.h('div', { 'class': 'm4af-bar', 'data-role': 'guess-bar' }, gBtns));

        wrap.appendChild(ui.h('div', { 'class': 'm4af-bar', 'data-role': 'predict-act-bar' }, [
          ui.h('button', {
            'class': 'm4af-btn m4af-act-join',
            type: 'button',
            'data-role': 'btn-predict-join',
            onclick: function () {
              if (!state.predictGuess) {
                state.msgState = 'err';
                state.msg = { vi: 'Con hãy chọn một dự đoán trước khi bấm Ghép kiểm tra.', en: 'Pick a guess before pressing Join to check.' };
              } else {
                state.predictChecked = true;
                if (ctx && ctx.done) ctx.done('predict-one');   // guessing, then looking, is the task; a wrong guess counts too
                if (state.predictGuess === 'less') {
                  state.msgState = 'ok';
                  state.msg = {
                    vi: 'Chuẩn luôn! 1/2 = 2/4, ghép với 1/4 thành 3/4, còn thiếu 1/4 nên ít hơn 1 cả băng.',
                    en: 'Spot on! 1/2 = 2/4, joined with 1/4 gives 3/4, which is less than 1 whole strip.'
                  };
                } else {
                  state.msgState = 'err';
                  state.msg = {
                    vi: 'Nhìn băng kết quả xem: 2/4 + 1/4 = 3/4, vẫn còn 1 ô trắng nên ít hơn 1 cả băng.',
                    en: 'Look at the result strip: 2/4 + 1/4 = 3/4, with 1 white part left, so it is less than 1.'
                  };
                }
              }
              say(state.msg);
              render();
            }
          }, [ui.bi({ vi: 'Ghép kiểm tra', en: 'Join to check' })])
        ]));
      }

      el.appendChild(wrap);
    }

    render();
  }

  mount.model = {
    add: add,
    sub: sub,
    common: common,
    checkSplit: checkSplit,
    solve: solve,
    PROBLEMS: PROBLEMS,
    TARGETS: TARGETS
  };

  KL.registerWidget('m4-add-fractions/strips', mount);
})(typeof window !== 'undefined' ? window : globalThis);
