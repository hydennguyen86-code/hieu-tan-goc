/* Widget for m6-sets: inspect decimal place values and explore Roman numerals 1..30. */
(function (root) {
  'use strict';

  function placeValue(n, pos) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    var p = Math.max(0, Math.floor(Number(pos) || 0));
    var multiplier = Math.pow(10, p);
    var digit = Math.floor(num / multiplier) % 10;
    return {
      pos: p,
      digit: digit,
      multiplier: multiplier,
      value: digit * multiplier
    };
  }

  function decompose(n) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    var len = Math.max(4, String(num).length);
    var out = [];
    for (var p = len - 1; p >= 0; p--) {
      out.push(placeValue(num, p));
    }
    return out;
  }

  function toRoman(n) {
    var num = Math.floor(Number(n));
    if (!isFinite(num) || num < 1 || num > 30) return null;
    var tens = ['', 'X', 'XX', 'XXX'];
    var ones = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
    return tens[Math.floor(num / 10)] + ones[num % 10];
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.inspected) done.push('inspect');
    if (state.changedDigit) done.push('change-digit');
    if (state.sawRoman) done.push('roman');
    return done;
  }

  var model = {
    placeValue: placeValue,
    decompose: decompose,
    toRoman: toRoman,
    tasksDone: tasksDone
  };

  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  var PLACE_NAMES = [
    { vi: 'Hàng đơn vị', en: 'Ones (1)' },
    { vi: 'Hàng chục', en: 'Tens (10)' },
    { vi: 'Hàng trăm', en: 'Hundreds (100)' },
    { vi: 'Hàng nghìn', en: 'Thousands (1 000)' }
  ];

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      mode: 'decimal',
      digits: [4, 5, 0, 8], /* [thousands, hundreds, tens, ones] */
      selectedPos: 2,
      romanN: 14,
      inspected: false,
      changedDigit: false,
      sawRoman: false
    };

    function currentNumber() {
      return state.digits[0] * 1000 + state.digits[1] * 100 + state.digits[2] * 10 + state.digits[3];
    }

    function sync() {
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);

      var tabRow = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.mode === 'decimal' ? ' is-active' : ''),
          onClick: function () {
            state.mode = 'decimal';
            render();
          }
        }, [bi({ vi: 'Hệ thập phân', en: 'Decimal places' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.mode === 'roman' ? ' is-active' : ''),
          onClick: function () {
            state.mode = 'roman';
            if (state.romanN === 14 || state.romanN === 19) state.sawRoman = true;
            sync();
            render();
          }
        }, [bi({ vi: 'Số La Mã (1–30)', en: 'Roman numerals (1–30)' })])
      ]);
      container.appendChild(tabRow);

      if (state.mode === 'decimal') {
        var n = currentNumber();
        var sel = placeValue(n, state.selectedPos);
        var cols = [
          { idx: 0, pos: 3, x: 16, col: '#1d4ed8', bg: '#eff6ff' },
          { idx: 1, pos: 2, x: 112, col: '#0f766e', bg: '#ecfdf5' },
          { idx: 2, pos: 1, x: 208, col: '#475569', bg: '#f1f5f9' },
          { idx: 3, pos: 0, x: 304, col: '#b45309', bg: '#fef3c7' }
        ];

        var parts = [];
        for (var i = 0; i < cols.length; i++) {
          var c = cols[i];
          var d = state.digits[c.idx];
          var pv = placeValue(n, c.pos);
          var active = state.selectedPos === c.pos;
          var stroke = active ? '#dc2626' : c.col;
          var sw = active ? '3' : '1.5';
          parts.push(
            '<rect x="' + c.x + '" y="14" width="80" height="114" rx="8" fill="' + c.bg + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
            '<text x="' + (c.x + 40) + '" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="' + c.col + '">' + fmtNum(pv.multiplier) + '</text>' +
            '<text x="' + (c.x + 40) + '" y="82" text-anchor="middle" font-size="28" font-weight="700" fill="#0f172a">' + d + '</text>' +
            '<text x="' + (c.x + 40) + '" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="' + c.col + '">' + fmtNum(pv.value) + '</text>'
          );
        }

        var figBox = h('div');
        figBox.innerHTML = '<svg viewBox="0 0 400 142" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#ffffff;border-radius:10px;border:1px solid #cbd5e1">' + parts.join('') + '</svg>';
        container.appendChild(figBox);

        var colBtnRow = h('div', { class: 'wk-row' }, cols.map(function (c) {
          return h('button', {
            type: 'button',
            class: 'wk-btn' + (state.selectedPos === c.pos ? ' is-active' : ''),
            onClick: function () {
              state.selectedPos = c.pos;
              state.inspected = true;
              sync();
              render();
            }
          }, [bi(PLACE_NAMES[c.pos])]);
        }));
        container.appendChild(colBtnRow);

        var selIdx = 3 - state.selectedPos;
        var adjustRow = h('div', { class: 'wk-row' }, [
          h('span', { class: 'wk-label' }, [bi({ vi: 'Đổi chữ số đang chọn:', en: 'Adjust selected digit:' })]),
          h('button', {
            type: 'button',
            class: 'wk-btn',
            onClick: function () {
              var minD = selIdx === 0 ? 1 : 0;
              state.digits[selIdx] = state.digits[selIdx] > minD ? state.digits[selIdx] - 1 : 9;
              state.changedDigit = true;
              sync();
              render();
            }
          }, ['−1']),
          h('button', {
            type: 'button',
            class: 'wk-btn',
            onClick: function () {
              state.digits[selIdx] = state.digits[selIdx] < 9 ? state.digits[selIdx] + 1 : (selIdx === 0 ? 1 : 0);
              state.changedDigit = true;
              sync();
              render();
            }
          }, ['+1'])
        ]);
        container.appendChild(adjustRow);

        var expanded = state.digits[0] + '×1 000 + ' + state.digits[1] + '×100 + ' + state.digits[2] + '×10 + ' + state.digits[3];
        container.appendChild(h('div', { class: 'wk-value' }, [
          bi({
            vi: fmtNum(n) + ' = ' + expanded,
            en: fmtNum(n) + ' = ' + expanded
          })
        ]));
        container.appendChild(h('div', { class: 'wk-msg' }, [
          bi({
            vi: PLACE_NAMES[sel.pos].vi + ': chữ số ' + sel.digit + ' có giá trị ' + sel.digit + ' × ' + fmtNum(sel.multiplier) + ' = ' + fmtNum(sel.value) + '.',
            en: PLACE_NAMES[sel.pos].en + ': digit ' + sel.digit + ' has value ' + sel.digit + ' × ' + fmtNum(sel.multiplier) + ' = ' + fmtNum(sel.value) + '.'
          })
        ]));
      } else {
        var rom = toRoman(state.romanN);
        var sliderRow = h('div', { class: 'wk-row' }, [
          h('span', { class: 'wk-label' }, [bi({ vi: 'Chọn số (1 đến 30):', en: 'Pick number (1 to 30):' })]),
          h('input', {
            type: 'range',
            min: 1,
            max: 30,
            step: 1,
            value: state.romanN,
            onInput: function (e) {
              state.romanN = Number(e.target.value);
              if (state.romanN === 14 || state.romanN === 19) state.sawRoman = true;
              sync();
              render();
            }
          })
        ]);
        var quickRow = h('div', { class: 'wk-row' }, [4, 9, 14, 19, 24, 29].map(function (v) {
          return h('button', {
            type: 'button',
            class: 'wk-btn' + (state.romanN === v ? ' is-active' : ''),
            onClick: function () {
              state.romanN = v;
              if (v === 14 || v === 19) state.sawRoman = true;
              sync();
              render();
            }
          }, [String(v)]);
        }));

        var romBox = h('div');
        romBox.innerHTML = '<svg viewBox="0 0 400 116" style="width:100%;max-width:440px;display:block;margin:8px auto;background:#fefce8;border-radius:10px;border:1px solid #f59e0b">' +
          '<text x="110" y="68" text-anchor="middle" font-size="36" font-weight="700" fill="#1d4ed8">' + state.romanN + '</text>' +
          '<text x="200" y="68" text-anchor="middle" font-size="28" font-weight="700" fill="#64748b">=</text>' +
          '<text x="295" y="68" text-anchor="middle" font-size="36" font-weight="700" fill="#92400e">' + rom + '</text>' +
          '</svg>';

        container.appendChild(sliderRow);
        container.appendChild(quickRow);
        container.appendChild(romBox);
        container.appendChild(h('div', { class: 'wk-msg' }, [
          bi({
            vi: 'Số ' + state.romanN + ' viết bằng số La Mã là ' + rom + '. Lưu ý: hệ La Mã không có số 0.',
            en: 'Number ' + state.romanN + ' in Roman numerals is ' + rom + '. Note: Roman numerals have no 0.'
          })
        ]));
      }
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m6-sets/place-value', widget);
})(typeof window === 'undefined' ? globalThis : window);
