/* m5-calculator widgets: "calc-lab" = interactive hand-held calculator with real-style LCD (dot decimal, no spaces),
 * estimate checker ("near estimate" vs "far from estimate, check keys"), and Basic (left-to-right) vs Scientific
 * (multiply/divide first) mode switch.
 * Pure model: KL.widgets['m5-calculator/calc-lab'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var OPS = ['+', '−', '×', '÷'];

  function applyOp(a, op, b) {
    if (op === '+') return a + b;
    if (op === '−' || op === '-') return a - b;
    if (op === '×' || op === '*') return a * b;
    if (op === '÷' || op === '/' || op === ':') return b === 0 ? NaN : a / b;
    return b;
  }

  /** Four-function calculator: evaluates strictly left to right. */
  function evalBasic(tokens) {
    if (!tokens || !tokens.length) return 0;
    var acc = Number(tokens[0]);
    for (var i = 1; i + 1 < tokens.length; i += 2) {
      acc = applyOp(acc, tokens[i], Number(tokens[i + 1]));
    }
    return acc;
  }

  /** Scientific calculator: evaluates × and ÷ before + and −. */
  function evalSci(tokens) {
    if (!tokens || !tokens.length) return 0;
    var pass = [Number(tokens[0])];
    var i;
    for (i = 1; i + 1 < tokens.length; i += 2) {
      var op = tokens[i];
      var rhs = Number(tokens[i + 1]);
      if (op === '×' || op === '*' || op === '÷' || op === '/' || op === ':') {
        pass[pass.length - 1] = applyOp(pass[pass.length - 1], op, rhs);
      } else {
        pass.push(op, rhs);
      }
    }
    var acc = pass[0];
    for (i = 1; i + 1 < pass.length; i += 2) {
      acc = applyOp(acc, pass[i], pass[i + 1]);
    }
    return acc;
  }

  /** Delete the last digit of the current entry string (DEL / CE). */
  function backspace(entry) {
    var s = String(entry || '');
    if (s.length <= 1) return '0';
    return s.slice(0, -1);
  }

  /** Format number like a real hand-held calculator LCD: dot decimal, no thousand spaces. */
  function formatScreen(n) {
    if (typeof n !== 'number' || !isFinite(n)) return 'Err';
    var r = Math.round(n * 1000000) / 1000000;
    return String(r);
  }

  /** Format number in Vietnamese style: space thousands, comma decimal. */
  function formatVi(n) {
    if (typeof n !== 'number' || !isFinite(n)) return 'Lỗi';
    var r = Math.round(n * 1000000) / 1000000;
    var parts = String(r).split('.');
    var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts[1] ? intPart + ',' + parts[1] : intPart;
  }

  /** Check whether calculator output is reasonably close to the learner's estimate (within 25%). */
  function isNearEstimate(actual, estimate) {
    if (typeof actual !== 'number' || !isFinite(actual) || typeof estimate !== 'number' || estimate <= 0) return false;
    return Math.abs(actual - estimate) <= Math.max(1, estimate * 0.25);
  }

  /** Recover exact whole-number quotient and remainder from a calculator division. */
  function remainderFromCalc(dividend, divisor) {
    var q = Math.floor(dividend / divisor);
    var r = dividend - q * divisor;
    return { quotient: q, remainder: r, screen: formatScreen(dividend / divisor) };
  }

  /** Pure keypad step transition. State: { mode, tokens, entry, estimate, result, evaluated }. */
  function stepKey(st, key) {
    var next = {
      mode: st.mode || 'basic',
      tokens: (st.tokens || []).slice(),
      entry: String(st.entry != null ? st.entry : '0'),
      estimate: st.estimate,
      result: st.result,
      evaluated: !!st.evaluated
    };
    if (key === 'AC') {
      next.tokens = [];
      next.entry = '0';
      next.result = null;
      next.evaluated = false;
      next.estimate = null;
      return next;
    }
    if (key === 'DEL') {
      if (next.evaluated) {
        next.tokens = [];
        next.entry = '0';
        next.result = null;
        next.evaluated = false;
      } else {
        next.entry = backspace(next.entry);
      }
      return next;
    }
    if (/^[0-9]$/.test(key)) {
      if (next.evaluated) {
        next.tokens = [];
        next.entry = key;
        next.result = null;
        next.evaluated = false;
      } else if (next.entry === '0') {
        next.entry = key;
      } else if (next.entry.length < 9) {
        next.entry += key;
      }
      return next;
    }
    if (OPS.indexOf(key) >= 0) {
      if (next.evaluated) {
        next.tokens = [next.result, key];
        next.entry = '0';
        next.evaluated = false;
        next.result = null;
      } else {
        next.tokens.push(Number(next.entry), key);
        next.entry = '0';
      }
      return next;
    }
    if (key === '=') {
      var full = next.evaluated ? next.tokens.slice() : next.tokens.concat([Number(next.entry)]);
      var val = next.mode === 'sci' ? evalSci(full) : evalBasic(full);
      next.tokens = full;
      next.result = val;
      next.entry = formatScreen(val);
      next.evaluated = true;
      return next;
    }
    return next;
  }

  var model = {
    OPS: OPS,
    evalBasic: evalBasic,
    evalSci: evalSci,
    backspace: backspace,
    formatScreen: formatScreen,
    formatVi: formatVi,
    isNearEstimate: isNearEstimate,
    remainderFromCalc: remainderFromCalc,
    stepKey: stepKey
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function calcLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    // Opens pre-loaded with a typo: 12 × 300 (intended 12 × 30, estimate 360)
    // Task 1 (2 clicks): press DEL (300 -> 30) then = (360) -> t-fix-del
    // Task 2 (2 clicks): press preset 6 + 2 × 5 then switch basic/sci -> t-switch-mode
    // Task 3 (1 click): press AC -> t-clear-ac
    var st = {
      mode: 'basic',
      preset: 'fix',
      tokens: [12, '×'],
      entry: '300',
      estimate: 360,
      result: null,
      evaluated: false,
      seenOrderBasic: false,
      seenOrderSci: false
    };

    KL.ui.addStyle('m5-calculator',
      '.ca5-lab .wk-btn{min-height:44px;font-size:.98rem;font-weight:800}' +
      '.ca5-row2{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin:.38rem 0}' +
      '.ca5-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;margin:.45rem 0}' +
      '.ca5-lab .wk-btn[aria-pressed="true"]{background:#7c3aed;color:#fff;border-color:#7c3aed}' +
      '.ca5-btn-op{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}' +
      '.ca5-btn-clr{background:#fef2f2;border-color:#fca5a5;color:#dc2626}' +
      '.ca5-btn-eq{background:#15803d;border-color:#15803d;color:#fff}' +
      '.ca5-lab .wk-value.big{font-size:1.12rem;font-weight:800}'
    );

    var wrap = h('div.ca5-lab');
    host.appendChild(wrap);

    var modeRow = h('div.ca5-row2', { role: 'group', 'data-role': 'modes' });
    var presetRow = h('div.ca5-row2', { role: 'group', 'data-role': 'presets' });
    wrap.appendChild(modeRow);
    wrap.appendChild(presetRow);

    var svg = S.create(400, 188, {
      alt: {
        vi: 'Màn hình máy tính cầm tay hiển thị số kiểu dấu chấm và khung so sánh với ước lượng',
        en: 'Hand-held calculator LCD with dot decimal and an estimate check panel'
      }
    });
    svg.setAttribute('data-role', 'lcd');
    wrap.appendChild(svg);

    var pad = h('div.ca5-pad', { role: 'group', 'data-role': 'keypad' });
    wrap.appendChild(pad);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function loadPreset(name) {
      st.preset = name;
      if (name === 'fix') {
        st.tokens = [12, '×'];
        st.entry = '300';
        st.estimate = 360;
        st.result = null;
        st.evaluated = false;
      } else {
        st.tokens = [6, '+', 2, '×', 5];
        st.estimate = 16;
        st.evaluated = true;
        st.result = st.mode === 'sci' ? evalSci(st.tokens) : evalBasic(st.tokens);
        st.entry = formatScreen(st.result);
        if (st.mode === 'basic') st.seenOrderBasic = true;
        if (st.mode === 'sci') st.seenOrderSci = true;
      }
      paintTop();
      draw();
    }

    function switchMode(m) {
      st.mode = m;
      if (st.evaluated && st.tokens.length >= 3) {
        st.result = st.mode === 'sci' ? evalSci(st.tokens) : evalBasic(st.tokens);
        st.entry = formatScreen(st.result);
      }
      if (st.preset === 'order') {
        if (st.mode === 'basic') st.seenOrderBasic = true;
        if (st.mode === 'sci') st.seenOrderSci = true;
      }
      paintTop();
      draw();
    }

    function paintTop() {
      KL.ui.clear(modeRow);
      [
        { id: 'basic', vi: 'Máy bốn phép', en: '4-function' },
        { id: 'sci',   vi: 'Máy khoa học', en: 'Scientific' }
      ].forEach(function (m) {
        modeRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-mode': m.id,
          'aria-pressed': st.mode === m.id ? 'true' : 'false',
          onclick: function () { switchMode(m.id); }
        }, [bi({ vi: m.vi, en: m.en })]));
      });

      KL.ui.clear(presetRow);
      [
        { id: 'fix',   vi: 'Mẫu lỗi: 12 × 300', en: 'Typo: 12 × 300' },
        { id: 'order', vi: 'Thử: 6 + 2 × 5',    en: 'Try: 6 + 2 × 5' }
      ].forEach(function (p) {
        presetRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-preset': p.id,
          'aria-pressed': st.preset === p.id ? 'true' : 'false',
          onclick: function () { loadPreset(p.id); }
        }, [bi({ vi: p.vi, en: p.en })]));
      });
    }

    function buildPad() {
      var keys = [
        '7', '8', '9', '÷',
        '4', '5', '6', '×',
        '1', '2', '3', '−',
        '0', 'DEL', 'AC', '+',
        '='
      ];
      keys.forEach(function (k) {
        var cls = 'wk-btn';
        if (OPS.indexOf(k) >= 0) cls += ' ca5-btn-op';
        else if (k === 'AC' || k === 'DEL') cls += ' ca5-btn-clr';
        else if (k === '=') cls += ' ca5-btn-eq';
        var b = h('button', {
          type: 'button',
          class: cls,
          'data-key': k,
          onclick: function () {
            var next = stepKey(st, k);
            st.tokens = next.tokens;
            st.entry = next.entry;
            st.estimate = next.estimate;
            st.result = next.result;
            st.evaluated = next.evaluated;
            if (k === 'AC') {
              st.preset = 'free';
              paintTop();
              ctx.done('t-clear-ac');
            }
            if (st.preset === 'fix' && st.evaluated && st.result === 360) {
              ctx.done('t-fix-del');
            }
            draw();
          }
        }, [bi({ vi: k, en: k })]);
        if (k === '=') b.style.gridColumn = '1 / -1';
        pad.appendChild(b);
      });
    }

    function draw() {
      var tape = st.evaluated
        ? st.tokens.join(' ') + ' ='
        : (st.tokens.length ? st.tokens.join(' ') + ' ' + st.entry : st.entry);
      var screenVal = st.evaluated ? formatScreen(st.result) : st.entry;

      var s = '<rect width="400" height="188" rx="16" fill="#f8fafc"/>';
      // LCD bezel
      s += '<rect class="lcd-box" x="16" y="14" width="368" height="86" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>';
      s += '<text class="lcd-tape" x="370" y="42" text-anchor="end" font-size="22" font-weight="700" fill="#94a3b8">' + S.esc(tape) + '</text>';
      s += '<text class="lcd-val" x="370" y="86" text-anchor="end" font-size="30" font-weight="800" fill="#86efac">' + S.esc(screenVal) + '</text>';

      // Estimate comparison strip
      var boxBg = '#eff6ff', boxBd = '#2563eb', statusVi = 'Bấm phím để thử', statusEn = 'Tap keys to test', stFill = '#1d4ed8';
      if (st.estimate != null && st.evaluated) {
        if (isNearEstimate(st.result, st.estimate)) {
          boxBg = '#f0fdf4'; boxBd = '#15803d'; stFill = '#15803d';
          statusVi = 'Gần ước lượng (' + st.estimate + ')';
          statusEn = 'Near estimate (' + st.estimate + ')';
        } else {
          boxBg = '#fef2f2'; boxBd = '#dc2626'; stFill = '#dc2626';
          statusVi = 'Lệch xa ước lượng (' + st.estimate + ')';
          statusEn = 'Far from estimate (' + st.estimate + ')';
        }
      } else if (st.estimate != null) {
        boxBg = '#fff7ed'; boxBd = '#c2410c'; stFill = '#c2410c';
        statusVi = 'Ước lượng: ~' + st.estimate + ' · bấm =';
        statusEn = 'Estimate: ~' + st.estimate + ' · tap =';
      }
      s += '<rect class="est-box" x="16" y="112" width="368" height="62" rx="12" fill="' + boxBg + '" stroke="' + boxBd + '" stroke-width="2.5"/>';
      s += S.t(200, 140, statusVi, statusEn, { size: 22, weight: 800, fill: stFill });

      svg.innerHTML = s;

      KL.ui.clear(readout);
      var modeBi = st.mode === 'sci'
        ? { vi: 'Máy khoa học', en: 'Scientific' }
        : { vi: 'Máy bốn phép', en: '4-function' };
      readout.appendChild(bi({
        vi: modeBi.vi + ' · Màn hình: ' + screenVal,
        en: modeBi.en + ' · Screen: ' + screenVal
      }, 'span', 'wk-value big'));

      if (st.preset === 'fix' && !st.evaluated && st.entry === '300') {
        setBi(msg, {
          vi: 'Phép tính đang bị gõ thừa số 0 thành 12 × 300 (ước lượng 12 × 30 = 360). Bấm DEL để xoá số 0 rồi bấm =.',
          en: 'An extra zero turned 12 × 30 into 12 × 300 (estimate 360). Tap DEL to remove the zero, then tap =.'
        });
      } else if (st.preset === 'order') {
        setBi(msg, {
          vi: st.mode === 'basic'
            ? 'Máy bốn phép tính lần lượt: 6 + 2 = 8, rồi 8 × 5 = 40. Thử bấm “Máy khoa học” để so sánh.'
            : 'Máy khoa học nhân trước: 2 × 5 = 10, rồi 6 + 10 = 16. Cùng dãy phím nhưng hai loại máy ra hai số khác nhau!',
          en: st.mode === 'basic'
            ? 'A 4-function calculator goes left to right: 6 + 2 = 8, then 8 × 5 = 40. Switch to “Scientific” to compare.'
            : 'A scientific calculator multiplies first: 2 × 5 = 10, then 6 + 10 = 16. Same keys, two different answers!'
        });
      } else if (st.evaluated) {
        setBi(msg, {
          vi: 'Đọc theo tiếng Việt: ' + formatVi(st.result) + '. Luôn ước lượng nhanh để chắc không bấm nhầm phím.',
          en: 'Read the result: ' + screenVal + '. Always estimate quickly to catch mistyped keys.'
        });
      } else {
        setBi(msg, {
          vi: 'Con đang nhập phép tính. Dùng DEL để xoá chữ số vừa gõ, hoặc AC để xoá hết về 0.',
          en: 'Entering a calculation. Use DEL to erase the last digit, or AC to clear everything to 0.'
        });
      }

      if (st.seenOrderBasic && st.seenOrderSci) ctx.done('t-switch-mode');
    }

    paintTop();
    buildPad();
    draw();
    return { destroy: function () {} };
  }

  calcLab.model = model;
  KL.registerWidget('m5-calculator/calc-lab', calcLab);
})(typeof window !== 'undefined' ? window : globalThis);
