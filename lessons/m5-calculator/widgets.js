/* m5-calculator widgets: "calc-lab" = a practice calculator that behaves like a real one: point as decimal mark, 8 digits,
 * AC clears all, C clears the number being typed, DEL removes one digit, a second operation key replaces the first one,
 * running total on a four-function machine (left to right), × ÷ first on a scientific one.
 * Guessing: only the first guess of each calculation counts; after a wrong one the child guesses another calculation.
 * Pure model: KL.widgets['m5-calculator/calc-lab'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var OPS = ['+', '−', '×', '÷'], DIGITS = 8;

  function applyOp(a, op, b) {
    if (op === '+') return a + b;
    if (op === '−') return a - b;
    if (op === '×') return a * b;
    if (op === '÷') return b === 0 ? NaN : a / b;
    return b;
  }

  /** Four-function calculator: works strictly left to right. */
  function evalBasic(tokens) {
    if (!tokens || !tokens.length) return 0;
    var acc = Number(tokens[0]);
    for (var i = 1; i + 1 < tokens.length; i += 2) acc = applyOp(acc, tokens[i], Number(tokens[i + 1]));
    return acc;
  }

  /** Scientific calculator: works out × and ÷ before + and −. */
  function evalSci(tokens) {
    if (!tokens || !tokens.length) return 0;
    var pass = [Number(tokens[0])];
    for (var i = 1; i + 1 < tokens.length; i += 2) {
      var op = tokens[i], rhs = Number(tokens[i + 1]);
      if (op === '×' || op === '÷') pass[pass.length - 1] = applyOp(pass[pass.length - 1], op, rhs);
      else pass.push(op, rhs);
    }
    return evalBasic(pass);
  }
  function evalOn(mode, tokens) { return mode === 'sci' ? evalSci(tokens) : evalBasic(tokens); }

  /** The number being typed after DEL: one digit fewer, 0 when nothing is left. */
  function backspace(entry) {
    var s = String(entry || '');
    return s.length <= 1 ? '0' : s.slice(0, -1);
  }

  /** What an 8-digit screen shows: point as decimal mark, no spaces, "E" when the number does not fit or does not exist. */
  function formatScreen(n) {
    if (typeof n !== 'number' || !isFinite(n)) return 'E';
    var whole = String(Math.floor(Math.abs(n))).length;
    if (Math.abs(n) >= 1e8) return 'E';
    var s = n.toFixed(DIGITS - whole);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    if (s.replace('-', '').split('.')[0].length > DIGITS) return 'E';
    return s === '-0' ? '0' : s;
  }
  /** True when the screen could not show every decimal digit (10 ÷ 3). */
  function isRounded(n) { return Math.abs(Number(formatScreen(n)) - n) > 1e-12 * Math.max(1, Math.abs(n)); }

  /** The same number as written in Vietnamese: space between thousands, comma as decimal mark. */
  function formatVi(n) { return formatEn(n).replace('.', ','); }
  function formatEn(n) {
    var parts = formatScreen(n).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts.join('.');
  }

  /** Is the result reasonably close to the estimate (within 25%)? */
  function isNearEstimate(actual, estimate) {
    if (typeof actual !== 'number' || !isFinite(actual) || typeof estimate !== 'number' || estimate <= 0) return false;
    return Math.abs(actual - estimate) <= Math.max(1, estimate * 0.25);
  }

  /** Whole-number quotient and remainder of a division, next to what the screen shows. */
  function remainderFromCalc(dividend, divisor) {
    var q = Math.floor(dividend / divisor);
    return { quotient: q, remainder: dividend - q * divisor, screen: formatScreen(dividend / divisor) };
  }

  /* ---- key presses. State: { mode, tokens, entry, result, evaluated, error }.
   * tokens = number, operation, number, operation...; entry = digits being typed ('' = nothing typed yet). ---- */
  function fresh(mode) { return { mode: mode || 'basic', tokens: [], entry: '0', result: null, evaluated: false, error: false }; }

  /** The big number on the screen. */
  function display(st) {
    if (st.error) return 'E';
    if (st.evaluated) return formatScreen(st.result);
    if (st.entry !== '') return st.entry;
    if (st.cleared || !st.tokens.length) return '0';
    var last = st.tokens[st.tokens.length - 1], nums = st.tokens.slice(0, -1);
    if (st.mode !== 'sci') return formatScreen(evalBasic(nums));   // running total: 5 + 3 × already shows 8
    if (last === '+' || last === '−') return formatScreen(evalSci(nums));
    for (var i = nums.length - 2; i > 0 && (nums[i] === '×' || nums[i] === '÷');) i -= 2;
    return formatScreen(evalSci(nums.slice(i + 1)));   // a scientific machine still waits with the sum
  }

  function stepKey(st, key) {
    var n = { mode: st.mode || 'basic', tokens: (st.tokens || []).slice(), entry: st.entry == null ? '' : String(st.entry),
      result: st.result == null ? null : st.result, evaluated: !!st.evaluated, error: !!st.error, cleared: false };
    var len = n.tokens.length;
    if (key === 'AC') return fresh(n.mode);
    if (key === 'C') {
      if (n.error) {   // the last number is wiped, the calculation goes on (as in the manual)
        if (n.entry === '' && !n.evaluated) n.tokens.pop();
        n.tokens.pop();
        n.entry = ''; n.error = false; n.evaluated = false; n.result = null; n.cleared = true;
      } else if (n.evaluated) return fresh(n.mode);
      else if (n.entry !== '') { n.entry = len ? '' : '0'; n.cleared = true; }
      else n.cleared = !!st.cleared;
      return n;
    }
    if (n.error) return n;   // only AC and C work while the screen shows E
    if (key === 'DEL') {
      if (n.evaluated || n.entry === '') { n.cleared = !!st.cleared; return n; }   // nothing is being typed
      n.entry = backspace(n.entry);
      return n;
    }
    if (/^[0-9]$/.test(key)) {
      if (n.evaluated) { n = fresh(n.mode); n.entry = key; }
      else if (n.entry === '' || n.entry === '0') n.entry = key;
      else if (n.entry.length < DIGITS) n.entry += key;
      return n;
    }
    if (OPS.indexOf(key) >= 0) {
      if (n.evaluated) { n.tokens = [Number(formatScreen(n.result)), key]; n.evaluated = false; n.result = null; }
      else if (n.entry === '') { if (len) n.tokens[len - 1] = key; else n.tokens = [0, key]; }   // wrong operation: the new one replaces it
      else n.tokens.push(Number(n.entry), key);
      n.entry = '';
      if (display(n) === 'E') n.error = true;
      return n;
    }
    if (key === '=') {
      if (n.evaluated || n.entry === '') { n.cleared = !!st.cleared; return n; }   // "5 + =": a number is still missing
      n.tokens.push(Number(n.entry));
      n.entry = '';
      n.result = evalOn(n.mode, n.tokens);
      n.evaluated = true;
      if (formatScreen(n.result) === 'E') n.error = true;
      return n;
    }
    return n;
  }

  /* ---- the guessing calculations a + b × c ---- */
  var FIRST = [[5, 3, 4], [6, 2, 7], [4, 5, 3], [3, 4, 6]];
  /** Calculation number k (0, 1, 2...): it never runs out. */
  function guessTokens(k) {
    var t = FIRST[k] || [2 + (k * 5) % 7, 2 + (k * 3) % 8, 3 + (k * 2) % 5];
    return [t[0], '+', t[1], '×', t[2]];
  }
  /** Three numbers to choose from; the right one stands at another place on each machine and in each calculation. */
  function guessChoices(mode, k) {
    var t = guessTokens(k), left = evalBasic(t), sci = evalSci(t), part = t[2] * t[4];
    var list = mode === 'sci' ? [sci, part, left] : [sci, left, part];   // part: the first number is forgotten
    for (var i = 0; i < k % 3; i++) list.push(list.shift());
    return list;
  }

  function calcLab(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var MACHINE = { basic: { vi: 'Máy bốn phép', en: '4-function' }, sci: { vi: 'Máy khoa học', en: 'Scientific' } };
    var FIX = { left: 12, meant: 30, typed: '300', est: 300 };   // meant 12 × 30, estimate 10 × 30
    var st, view, typed, lastKey;                  // view: 'fix' | 'guess' | 'free'; typed: 3 = the child typed number, operation, number
    var turn = { basic: 0, sci: 0 }, guess = { basic: null, sci: null }, won = { basic: false, sci: false };

    KL.ui.addStyle('m5-calculator',
      '.ca5-lab .wk-btn{min-height:44px;font-size:.98rem}' +
      '.ca5-lab [hidden]{display:none!important}' +
      '.ca5-row{display:grid;grid-template-columns:repeat(2,1fr);gap:.4rem;margin:.4rem 0}' +
      '.ca5-guess{display:grid;grid-template-columns:repeat(3,1fr);gap:.4rem;margin:.4rem 0}' +
      '.ca5-pad{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;margin:.45rem 0}' +
      '.ca5-pad .ca5-wide{grid-column:span 2}' +
      '.ca5-lab .wk-seg button[aria-pressed="true"]{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.ca5-lab .wk-seg button[aria-pressed="true"] .en{color:#ede9fe}' +
      '.ca5-pad .ca5-op{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}' +
      '.ca5-pad .ca5-clr{background:#fef2f2;border-color:#fca5a5;color:#b91c1c}' +
      '.ca5-pad .ca5-eq{background:#15803d;border-color:#15803d;color:#fff}'
    );

    function button(data, label, onclick, cls) {
      var a = { type: 'button', class: 'wk-btn' + (cls ? ' ' + cls : ''), onclick: onclick };
      Object.keys(data).forEach(function (k) { a['data-' + k] = data[k]; });
      return h('button', a, [bi(typeof label === 'string' ? { vi: label, en: label } : label)]);
    }
    function group(cls, role, label, kids) { return h('div.' + cls, { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, kids); }
    function setText(el, b) { KL.ui.clear(el); el.appendChild(bi(b)); }

    var modeBtns = ['basic', 'sci'].map(function (m) { return button({ mode: m }, MACHINE[m], function () { switchMode(m); }); });
    var viewBtns = [
      button({ preset: 'fix' }, { vi: 'Mẫu lỗi: 12 × 300', en: 'Typo: 12 × 300' }, loadFix),
      button({ preset: 'guess' }, { vi: 'Đoán màn hình', en: 'Guess the screen' }, loadGuess)
    ];
    var svg = S.create(400, 188, { alt: { vi: 'Màn hình máy tính: dòng nhỏ là phép tính, dòng lớn là số đang hiện', en: 'Calculator screen: the small line is the calculation, the big line is the number shown' } });
    svg.setAttribute('data-role', 'picture');
    var guessBtns = [0, 1, 2].map(function (i) { return button({ guess: String(i) }, '0', function () { pick(i); }); });
    var guessRow = group('ca5-guess.wk-seg', 'guess', { vi: 'Con đoán màn hình hiện số nào', en: 'Guess the number on the screen' }, guessBtns);
    var nextBtn = button({ role: 'next' }, { vi: 'Phép tính khác', en: 'Another calculation' }, function () { loadGuess(); guessBtns[0].focus(); });
    var KEYS = ['AC', 'C', 'DEL', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '='];
    var pad = group('ca5-pad', 'keypad', { vi: 'Bàn phím máy tính', en: 'Calculator keys' }, KEYS.map(function (k) {
      var cls = OPS.indexOf(k) >= 0 ? 'ca5-op' : k === '=' ? 'ca5-eq ca5-wide' : k === '0' ? 'ca5-wide' : /[A-Z]/.test(k) ? 'ca5-clr' : '';
      return button({ key: k }, k, function () { press(k); }, cls);
    }));
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(h('div.ca5-lab', null, [
      group('ca5-row.wk-seg', 'modes', { vi: 'Loại máy', en: 'Kind of calculator' }, modeBtns),
      group('ca5-row.wk-seg', 'presets', { vi: 'Việc cần thử', en: 'What to try' }, viewBtns),
      svg, guessRow, nextBtn, pad, readout, msg]));

    /* ---- actions ---- */
    function loadFix() {
      st = fresh(st ? st.mode : 'basic');
      st.tokens = [FIX.left, '×']; st.entry = FIX.typed;
      view = 'fix'; typed = 0; lastKey = '';
      draw();
    }
    /** A guessed calculation is never offered again: coming back brings another one. */
    function loadGuess() {
      view = 'guess'; typed = 0; lastKey = '';
      if (guess[st.mode] != null) { turn[st.mode]++; guess[st.mode] = null; }
      draw();
    }
    function switchMode(m) {
      st.mode = m; lastKey = '';
      if (view === 'guess') { loadGuess(); return; }
      if (st.evaluated || st.error) {   // the same keys pressed on the other machine
        var t = st.tokens.slice();
        if (!st.evaluated) t.pop();
        st.result = evalOn(m, t); st.tokens = t; st.entry = ''; st.evaluated = true;
        st.error = formatScreen(st.result) === 'E';
        noteSeen();
      }
      draw();
    }
    function same(a, b) { return a.join(' ') === b.join(' '); }
    /** A calculation whose result the child has already made the machine show cannot be guessed any more. */
    function noteSeen() {
      if (st.evaluated && guess[st.mode] == null && same(st.tokens, guessTokens(turn[st.mode]))) turn[st.mode]++;
    }
    function pick(i) {
      var m = st.mode, k = turn[m];
      if (guess[m] != null) return;   // only the first guess counts
      guess[m] = guessChoices(m, k)[i];
      st.tokens = guessTokens(k); st.entry = ''; st.result = evalOn(m, st.tokens); st.evaluated = true; st.error = false;
      if (guess[m] === st.result) {
        won[m] = true;
        if (won.basic && won.sci) ctx.done('t-switch-mode');
      }
      draw();
    }
    function press(k) {
      if (view === 'guess' && guess[st.mode] == null && k !== 'AC') { lastKey = 'wait'; draw(); return; }
      if (k === 'AC') {
        if (typed === 3) ctx.done('t-clear-ac');
        lastKey = typed === 3 ? 'AC' : 'AC-early';
        st = stepKey(st, 'AC'); view = 'free'; typed = 0;
        draw(); return;
      }
      if (/^\d$/.test(k) && !st.error) {
        if (st.evaluated) { typed = typed === 3 ? 3 : 1; view = 'free'; }
        else if (typed === 2) typed = 3;
        else if (typed === 0 && !st.tokens.length) typed = 1;
      } else if (OPS.indexOf(k) >= 0 && !st.error) {
        if (st.evaluated) { view = 'free'; if (typed < 2) typed = 2; }
        else if (typed < 2) typed = 2;
      }
      if (k === 'C' && st.evaluated && !st.error) view = 'free';   // the result is wiped
      lastKey = k;
      var had = st.evaluated;
      st = stepKey(st, k);
      if (k === '=' && st.evaluated && !had) {
        if (same(st.tokens, [FIX.left, '×', FIX.meant]) || same(st.tokens, [FIX.meant, '×', FIX.left])) ctx.done('t-fix-del');
        noteSeen();
      }
      draw();
    }

    /* ---- drawing ---- */
    function tape() {
      var t = view === 'guess' && guess[st.mode] == null ? guessTokens(turn[st.mode]).concat('=')
        : st.evaluated ? st.tokens.concat('=') : st.tokens.concat(st.entry === '' ? [] : [st.entry]);
      var s = t.join(' ');
      return s.length > 26 ? '… ' + s.slice(-24) : s;
    }
    /** The estimate belongs to 12 × 30 only, so it judges nothing but a try at 12 × something. */
    function fixTry() { return view === 'fix' && st.evaluated && !st.error && st.tokens.length === 3 && st.tokens[0] === FIX.left && st.tokens[1] === '×'; }

    function strip() {
      if (view === 'guess') return guess[st.mode] == null ? ['Con đoán trước nhé', 'Guess first', '#c2410c', '#fff7ed']
        : ['Máy này hiện ' + display(st), 'This machine shows ' + display(st), '#1d4ed8', '#eff6ff'];
      if (view === 'fix') {
        var c = !fixTry() ? ['#1d4ed8', '#eff6ff'] : isNearEstimate(st.result, FIX.est) ? ['#15803d', '#f0fdf4'] : ['#b91c1c', '#fef2f2'];
        return ['Ước lượng: 10 × 30 = 300', 'Estimate: 10 × 30 = 300'].concat(c);
      }
      return ['Con tự nhập phép tính', 'Type your own calculation', '#1d4ed8', '#eff6ff'];
    }

    function result() {
      var scr = display(st), vi = formatVi(st.result), en = formatEn(st.result), r = isRounded(st.result);
      if (st.result < 0) return { vi: 'Kết quả nhỏ hơn 0 nên máy hiện dấu trừ phía trước. Lên lớp 6 con sẽ học số âm.', en: 'The result is below 0, so a minus sign shows in front. You will learn negative numbers later.' };
      if (r) return { vi: 'Màn hình chỉ đủ 8 chữ số, nên ' + vi + ' là kết quả gần đúng.', en: 'The screen holds only 8 digits, so ' + en + ' is a rounded result.' };
      if (scr === vi) return { vi: 'Máy hiện ' + vi + '. Con ước lượng nhanh xem có hợp lí không.', en: 'The screen shows ' + en + '. Estimate quickly: is it reasonable?' };
      return { vi: 'Màn hình ghi ' + scr + '. Con viết ra vở là ' + vi + '.', en: 'The screen shows ' + scr + (en === scr ? '. Estimate quickly: is it reasonable?' : '. On paper we write ' + en + '.') };
    }
    function message() {
      var m = st.mode, g = guess[m];
      if (view === 'guess') {
        if (g == null) {
          if (lastKey === 'wait') return { vi: 'Con chọn một số đoán trước, rồi bàn phím mới dùng được.', en: 'Choose a guess first; then the keys will work.' };
          return { vi: 'Bấm liền ' + guessTokens(turn[m]).join(' ') + ' = trên máy này. Màn hình sẽ hiện số nào?', en: 'Press ' + guessTokens(turn[m]).join(' ') + ' = straight through on this machine. What will the screen show?' };
        }
        if (g !== st.result) return { vi: 'Con đoán ' + g + ', nhưng máy hiện ' + st.result + '. Con xem máy đã làm phép nào trước, rồi thử phép tính khác.', en: 'You guessed ' + g + ', but the screen shows ' + st.result + '. See which step it did first, then try another calculation.' };
        if (won.basic && won.sci) return { vi: 'Đúng rồi! Hai loại máy hiện hai số khác nhau. Kết quả đúng theo thứ tự phép tính là bao nhiêu?', en: 'Right! The two machines show different numbers. What should it be by the order of operations?' };
        return { vi: 'Đúng rồi! Giờ con đổi sang loại máy kia và đoán tiếp.', en: 'Right! Now switch to the other machine and guess again.' };
      }
      if (st.error) return { vi: 'E là báo lỗi: số quá 8 chữ số hoặc chia cho 0. Con bấm AC để làm lại.', en: 'E means error: more than 8 digits, or dividing by 0. Press AC to start again.' };
      if (lastKey === 'AC') return { vi: 'Màn hình về 0. Phép tính con vừa nhập còn lại gì không?', en: 'The screen is back to 0. Is anything left of your calculation?' };
      if (lastKey === 'AC-early') return { vi: 'Con nhập một phép tính, ví dụ hai số và một dấu, rồi bấm AC để xem.', en: 'Type a calculation, such as two numbers and a sign, then press AC and watch.' };
      if (lastKey === 'C' || lastKey === 'DEL') {
        if (lastKey === 'DEL' && (st.evaluated || st.entry === '')) return { vi: 'Không có số nào đang gõ nên DEL không xoá gì.', en: 'No number is being typed, so DEL erases nothing.' };
        return { vi: 'Con nhìn cả hai dòng: phím ' + lastKey + ' vừa xoá những gì?', en: 'Look at both lines: what did ' + lastKey + ' just erase?' };
      }
      if (lastKey === '=' && !st.evaluated) return { vi: 'Còn thiếu một số sau dấu phép tính.', en: 'A number is still missing after the sign.' };
      if (fixTry()) return isNearEstimate(st.result, FIX.est)
        ? { vi: display(st) + ' gần với ước lượng 300 nên hợp lí.', en: display(st) + ' is close to the estimate 300, so it is reasonable.' }
        : { vi: display(st) + ' cách xa ước lượng 300. Con xem lại số vừa gõ, rồi thử lại.', en: display(st) + ' is far from the estimate 300. Look at the number you typed and try again.' };
      if (st.evaluated) return result();
      if (view === 'fix' && lastKey === '') return { vi: 'Định tính 12 × 30 nhưng gõ thừa một số 0. Con sửa lại, rồi bấm =.', en: 'Meant 12 × 30, but one 0 too many was typed. Fix it, then press =.' };
      return { vi: 'Con gõ tiếp, rồi bấm = để xem kết quả.', en: 'Keep typing, then press = to see the result.' };
    }

    function draw() {
      var m = st.mode, waiting = view === 'guess' && guess[m] == null, screen = waiting ? '?' : display(st), b = strip();
      modeBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-mode') === m)); });
      viewBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-preset') === view)); });
      guessRow.hidden = view !== 'guess';
      nextBtn.hidden = view !== 'guess' || waiting;
      if (view === 'guess') guessChoices(m, turn[m]).forEach(function (v, i) {
        setText(guessBtns[i], { vi: 'Đoán ' + v, en: 'Guess ' + v });
        guessBtns[i].setAttribute('aria-pressed', String(guess[m] === v));
      });
      svg.innerHTML = '<rect width="400" height="188" rx="16" fill="#f8fafc"/>' +
        '<rect x="16" y="14" width="368" height="86" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2.5"/>' +
        '<text class="lcd-tape" x="370" y="42" text-anchor="end" font-size="23" font-weight="700" fill="#cbd5e1">' + S.esc(tape()) + '</text>' +
        '<text class="lcd-val" x="370" y="86" text-anchor="end" font-size="32" font-weight="800" fill="#86efac">' + S.esc(screen) + '</text>' +
        '<rect class="est-box" x="16" y="112" width="368" height="62" rx="12" fill="' + b[3] + '" stroke="' + b[2] + '" stroke-width="2.5"/>' +
        S.t(200, 138, b[0], b[1], { size: 23, weight: 800, fill: b[2] });
      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: MACHINE[m].vi + ' · Màn hình: ' + screen, en: MACHINE[m].en + ' · Screen: ' + screen }, 'span', 'wk-value'));
      setText(msg, message());
    }

    loadFix();
    return { destroy: function () {} };
  }

  calcLab.model = { OPS: OPS, DIGITS: DIGITS, evalBasic: evalBasic, evalSci: evalSci, backspace: backspace, formatScreen: formatScreen, isRounded: isRounded,
    formatVi: formatVi, formatEn: formatEn, isNearEstimate: isNearEstimate, remainderFromCalc: remainderFromCalc, fresh: fresh, display: display, stepKey: stepKey,
    guessTokens: guessTokens, guessChoices: guessChoices };
  KL.registerWidget('m5-calculator/calc-lab', calcLab);
})(typeof window !== 'undefined' ? window : globalThis);
