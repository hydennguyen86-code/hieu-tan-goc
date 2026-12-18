/* Widget for m6-integer-ops: interactive bracket sign-flipping lab & integer divisors explorer. */
(function (root) {
  'use strict';

  function removeBrackets(expr) {
    if (!expr || !Array.isArray(expr.terms)) return null;
    var flip = expr.outsideSign === '-';
    var outTerms = expr.terms.map(function (t) {
      var s = t.sign === '-' ? '-' : '+';
      if (flip) s = s === '+' ? '-' : '+';
      return { sign: s, value: Math.abs(Number(t.value) || 0) };
    });
    var sum = Number(expr.lead || 0);
    for (var i = 0; i < outTerms.length; i++) {
      sum += outTerms[i].sign === '+' ? outTerms[i].value : -outTerms[i].value;
    }
    return {
      lead: Number(expr.lead || 0),
      terms: outTerms,
      sum: sum
    };
  }

  function divisors(n) {
    var num = Math.abs(Math.floor(Number(n)));
    if (!isFinite(num) || num === 0) return [];
    var pos = [];
    for (var d = 1; d <= num; d++) {
      if (num % d === 0) pos.push(d);
    }
    var neg = pos.slice().reverse().map(function (d) { return -d; });
    return neg.concat(pos);
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.solvedMinus) done.push('minus-bracket');
    if (state.solvedPlus) done.push('plus-bracket');
    if (state.sawDivisors) done.push('divisors');
    return done;
  }

  var EXAMPLES = [
    {
      id: 'm1',
      lead: 20,
      outsideSign: '-',
      terms: [
        { sign: '+', value: 12 },
        { sign: '-', value: 5 },
        { sign: '+', value: 3 }
      ]
    },
    {
      id: 'm2',
      lead: 35,
      outsideSign: '-',
      terms: [
        { sign: '+', value: 15 },
        { sign: '-', value: 8 },
        { sign: '-', value: 4 }
      ]
    },
    {
      id: 'p1',
      lead: 14,
      outsideSign: '+',
      terms: [
        { sign: '+', value: 9 },
        { sign: '-', value: 6 },
        { sign: '+', value: 2 }
      ]
    }
  ];

  var model = {
    removeBrackets: removeBrackets,
    divisors: divisors,
    tasksDone: tasksDone,
    EXAMPLES: EXAMPLES
  };

  function formatOriginal(ex) {
    var inner = ex.terms.map(function (t, i) {
      if (i === 0 && t.sign === '+') return String(t.value);
      return (t.sign === '-' ? '−' : '+') + (i === 0 ? '' : ' ') + t.value;
    }).join(' ');
    var out = ex.outsideSign === '-' ? '−' : '+';
    return ex.lead + ' ' + out + ' (' + inner + ')';
  }

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      mode: 'brackets',
      exIdx: 0,
      userSigns: ['+', '-', '+'],
      checked: false,
      lastOk: false,
      divN: 6,
      solvedMinus: false,
      solvedPlus: false,
      sawDivisors: false
    };

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function loadExample(idx) {
      state.exIdx = idx;
      state.userSigns = EXAMPLES[idx].terms.map(function (t) { return t.sign; });
      state.checked = false;
      state.lastOk = false;
    }

    function render() {
      clear(container);

      var tabRow = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.mode === 'brackets' ? ' is-active' : ''),
          onclick: function () {
            state.mode = 'brackets';
            render();
          }
        }, [bi({ vi: 'Thực hành bỏ ngoặc', en: 'Bracket lab' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.mode === 'divisors' ? ' is-active' : ''),
          onclick: function () {
            state.mode = 'divisors';
            state.sawDivisors = true;
            sync();
            render();
          }
        }, [bi({ vi: 'Ước số nguyên', en: 'Integer divisors' })])
      ]);
      container.appendChild(tabRow);

      if (state.mode === 'brackets') {
        var ex = EXAMPLES[state.exIdx];
        var expected = removeBrackets(ex);

        var exRow = h('div', { class: 'wk-row' }, [
          h('button', {
            type: 'button',
            class: 'wk-btn' + (state.exIdx === 0 ? ' is-active' : ''),
            onclick: function () { loadExample(0); render(); }
          }, [bi({ vi: 'Bài 1: dấu (−)', en: 'Ex 1: (−) bracket' })]),
          h('button', {
            type: 'button',
            class: 'wk-btn' + (state.exIdx === 1 ? ' is-active' : ''),
            onclick: function () { loadExample(1); render(); }
          }, [bi({ vi: 'Bài 2: dấu (−)', en: 'Ex 2: (−) bracket' })]),
          h('button', {
            type: 'button',
            class: 'wk-btn' + (state.exIdx === 2 ? ' is-active' : ''),
            onclick: function () { loadExample(2); render(); }
          }, [bi({ vi: 'Bài 3: dấu (+)', en: 'Ex 3: (+) bracket' })])
        ]);
        container.appendChild(exRow);

        var svgHtml = '<svg viewBox="0 0 400 94" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
          '<text x="200" y="38" text-anchor="middle" font-size="22" font-weight="700" fill="#1e293b">' + formatOriginal(ex) + '</text>' +
          '<text x="200" y="74" text-anchor="middle" font-size="20" font-weight="700" fill="' + (ex.outsideSign === '-' ? '#dc2626' : '#0f766e') + '">= ' +
          ex.lead + ' ' + ex.terms.map(function (t, i) {
            return (state.userSigns[i] === '-' ? '−' : '+') + ' ' + t.value;
          }).join(' ') + '</text>' +
          '</svg>';
        var figBox = h('div');
        figBox.innerHTML = svgHtml;
        container.appendChild(figBox);

        var termBtns = ex.terms.map(function (t, i) {
          var s = state.userSigns[i] === '-' ? '−' : '+';
          return h('button', {
            type: 'button',
            class: 'wk-btn',
            onclick: function () {
              state.userSigns[i] = state.userSigns[i] === '+' ? '-' : '+';
              state.checked = false;
              render();
            }
          }, [s + ' ' + t.value]);
        });
        container.appendChild(h('div', { class: 'wk-row' }, [
          h('span', { class: 'wk-label' }, [bi({ vi: 'Chạm số hạng để đổi dấu:', en: 'Tap term to flip sign:' })])
        ].concat(termBtns)));

        var checkRow = h('div', { class: 'wk-row' }, [
          h('button', {
            type: 'button',
            class: 'wk-btn is-active',
            onclick: function () {
              var ok = true;
              for (var i = 0; i < expected.terms.length; i++) {
                if (state.userSigns[i] !== expected.terms[i].sign) ok = false;
              }
              state.checked = true;
              state.lastOk = ok;
              if (ok) {
                if (ex.outsideSign === '-') state.solvedMinus = true;
                else state.solvedPlus = true;
                sync();
              }
              render();
            }
          }, [bi({ vi: 'Kiểm tra kết quả', en: 'Check answer' })])
        ]);
        container.appendChild(checkRow);

        var msgText = !state.checked
          ? {
              vi: ex.outsideSign === '-'
                ? 'Gợi ý: trước ngoặc có dấu (−), hãy chạm đổi dấu từng số hạng bên trong rồi bấm Kiểm tra.'
                : 'Gợi ý: trước ngoặc có dấu (+), dấu các số hạng bên trong giữ nguyên.',
              en: ex.outsideSign === '-'
                ? 'Hint: minus before brackets flips every term inside. Tap each term, then press Check.'
                : 'Hint: plus before brackets keeps every sign unchanged.'
            }
          : state.lastOk
            ? {
                vi: 'Chính xác! Sau khi bỏ ngoặc, giá trị biểu thức bằng ' + expected.sum + '.',
                en: 'Correct! After removing brackets, the expression equals ' + expected.sum + '.'
              }
            : {
                vi: 'Chưa khớp hết dấu rồi! Kiểm tra lại từng số hạng bên trong ngoặc nhé.',
                en: 'Not all signs match yet! Recheck each term inside the brackets.'
              };
        container.appendChild(h('div', { class: 'wk-msg' }, [bi(msgText)]));
      } else {
        var divs = divisors(state.divN);
        var pickRow = h('div', { class: 'wk-row' }, [4, 6, -8, 12, -10].map(function (v) {
          return h('button', {
            type: 'button',
            class: 'wk-btn' + (state.divN === v ? ' is-active' : ''),
            onclick: function () {
              state.divN = v;
              state.sawDivisors = true;
              sync();
              render();
            }
          }, [v < 0 ? '−' + Math.abs(v) : String(v)]);
        }));
        container.appendChild(pickRow);

        var negList = divs.filter(function (d) { return d < 0; }).map(function (d) { return '−' + Math.abs(d); }).join('; ');
        var posList = divs.filter(function (d) { return d > 0; }).join('; ');
        var divSvg = '<svg viewBox="0 0 400 116" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
          '<rect x="14" y="14" width="372" height="40" rx="8" fill="#fee2e2" stroke="#dc2626"/>' +
          '<text x="200" y="40" text-anchor="middle" font-size="18" font-weight="700" fill="#991b1b">' + negList + '</text>' +
          '<rect x="14" y="64" width="372" height="40" rx="8" fill="#ecfdf5" stroke="#0f766e"/>' +
          '<text x="200" y="90" text-anchor="middle" font-size="18" font-weight="700" fill="#065f46">' + posList + '</text>' +
          '</svg>';
        var dBox = h('div');
        dBox.innerHTML = divSvg;
        container.appendChild(dBox);

        var nStr = state.divN < 0 ? '−' + Math.abs(state.divN) : String(state.divN);
        container.appendChild(h('div', { class: 'wk-msg' }, [
          bi({
            vi: 'Số ' + nStr + ' có ' + divs.length + ' ước nguyên (' + (divs.length / 2) + ' ước dương và ' + (divs.length / 2) + ' ước âm đối nhau).',
            en: 'Integer ' + nStr + ' has ' + divs.length + ' divisors (' + (divs.length / 2) + ' positive and ' + (divs.length / 2) + ' negative opposites).'
          })
        ]));
      }
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m6-integer-ops/bracket-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);
