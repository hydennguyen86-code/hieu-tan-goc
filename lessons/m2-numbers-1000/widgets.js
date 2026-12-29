/* [Gemini] m2-numbers-1000 widgets (grade 2, Toán).
 * "blocks": base-ten place-value board (hundreds flats, tens rods, ones cubes) with 2 modes:
 *   1. Xếp khối (Build): add/remove hundreds, tens, ones; when ones >= 10 or tens >= 10, tap "Đổi" (Trade)
 *      to regroup 10 ones -> 1 ten or 10 tens -> 1 hundred.
 *      - Task "trade-ten": reach >= 10 ones and tap Trade.
 *      - Task "make-zero": build 204 (2 hundreds, 0 tens, 4 ones — zero placeholder in tens).
 *   2. Đoán số (Guess): shows blocks for 430 (4 flats, 3 rods, 0 cubes). Child picks from [403, 430, 340]
 *      BEFORE tapping "Nghe" (Listen/Check). Only the right guess + Check completes "guess-read".
 * Pure model exposed at KL.widgets['m2-numbers-1000/blocks'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var D_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function readTensVi(t, o) {
    if (t === 1) {
      if (o === 0) return 'mười';
      if (o === 5) return 'mười lăm';
      return 'mười ' + D_VI[o];
    }
    var base = D_VI[t] + ' mươi';
    if (o === 0) return base;
    if (o === 1) return base + ' mốt';
    if (o === 4) return base + ' tư';
    if (o === 5) return base + ' lăm';
    return base + ' ' + D_VI[o];
  }

  function under100En(n) {
    if (n < 20) return ONES_EN[n];
    var t = Math.floor(n / 10), o = n % 10;
    return o ? (TENS_EN[t] + '-' + ONES_EN[o]) : TENS_EN[t];
  }

  var model = {
    W: 400, H: 264, MAX: 1000,
    START: { h: 1, t: 1, o: 2 },
    TARGET_ZERO: 204,
    GUESS: { h: 4, t: 3, o: 0, choices: [403, 430, 340] },
    value: function (h, t, o) {
      return (Number(h) || 0) * 100 + (Number(t) || 0) * 10 + (Number(o) || 0);
    },
    trade: function (h, t, o) {
      h = Math.max(0, Math.floor(Number(h) || 0));
      t = Math.max(0, Math.floor(Number(t) || 0));
      o = Math.max(0, Math.floor(Number(o) || 0));
      var traded = false;
      if (o >= 10) {
        var addT = Math.floor(o / 10);
        t += addT;
        o -= addT * 10;
        traded = true;
      }
      if (t >= 10) {
        var addH = Math.floor(t / 10);
        h += addH;
        t -= addH * 10;
        traded = true;
      }
      return { h: h, t: t, o: o, traded: traded };
    },
    readVi: function (n) {
      n = Math.floor(Number(n));
      if (!Number.isFinite(n) || n < 0 || n > 1000) return '';
      if (n === 0) return 'không';
      if (n === 1000) return 'một nghìn';
      var h = Math.floor(n / 100), rem = n % 100, t = Math.floor(rem / 10), o = rem % 10;
      if (h === 0) return t === 0 ? D_VI[o] : readTensVi(t, o);
      var out = D_VI[h] + ' trăm';
      if (rem === 0) return out;
      if (t === 0) return out + ' linh ' + D_VI[o];
      return out + ' ' + readTensVi(t, o);
    },
    readEn: function (n) {
      n = Math.floor(Number(n));
      if (!Number.isFinite(n) || n < 0 || n > 1000) return '';
      if (n === 0) return 'zero';
      if (n === 1000) return 'one thousand';
      var h = Math.floor(n / 100), rem = n % 100;
      if (h === 0) return under100En(rem);
      return rem === 0 ? (ONES_EN[h] + ' hundred') : (ONES_EN[h] + ' hundred and ' + under100En(rem));
    },
    compare: function (a, b) {
      a = Math.floor(Number(a)); b = Math.floor(Number(b));
      if (a === b) return { winner: null, dir: 0, place: 'equal' };
      var ah = Math.floor(a / 100), bh = Math.floor(b / 100);
      var at = Math.floor((a % 100) / 10), bt = Math.floor((b % 100) / 10);
      var place = ah !== bh ? 'hundreds' : at !== bt ? 'tens' : 'ones';
      return { winner: a > b ? a : b, dir: a > b ? 1 : -1, place: place };
    }
  };

  function formatVi(n) { return n === 1000 ? '1 000' : String(n); }
  function formatEn(n) { return n === 1000 ? '1,000' : String(n); }

  function drawBoard(h, t, o, hideNum) {
    var s = '<rect width="400" height="264" rx="14" fill="#f8fafc"/>';
    // 3 columns: hundreds (14..134), tens (142..258), ones (266..386)
    s += '<rect x="14" y="14" width="120" height="156" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>';
    s += '<rect x="142" y="14" width="116" height="156" rx="10" fill="#ecfdf5" stroke="#86efac" stroke-width="2"/>';
    s += '<rect x="266" y="14" width="120" height="156" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>';
    // Hundreds flats
    var showH = Math.min(h, 10);
    for (var i = 0; i < showH; i++) {
      var hr = Math.floor(i / 2), hc = i % 2;
      s += '<rect class="obj-flat" x="' + (26 + hc * 50) + '" y="' + (24 + hr * 28) + '" width="42" height="22" rx="3" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>';
    }
    // Tens rods
    var showT = Math.min(t, 12);
    for (var j = 0; j < showT; j++) {
      var tr = Math.floor(j / 6), tc = j % 6;
      s += '<rect class="obj-rod" x="' + (152 + tc * 16) + '" y="' + (26 + tr * 66) + '" width="11" height="58" rx="2" fill="#34d399" stroke="#047857" stroke-width="1.8"/>';
    }
    // Ones cubes
    var showO = Math.min(o, 12);
    for (var k = 0; k < showO; k++) {
      var or = Math.floor(k / 4), oc = k % 4;
      s += '<rect class="obj-cube" x="' + (278 + oc * 24) + '" y="' + (30 + or * 32) + '" width="18" height="18" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>';
    }
    // Place counts at bottom; in Guess mode they would give the answer away, so they show only after a right guess
    var val = model.value(h, t, o);
    if (hideNum) return s + '<text x="200" y="222" text-anchor="middle" font-size="40" font-weight="800" fill="#2563eb">?</text>';
    s += '<text x="74" y="206" text-anchor="middle" font-size="28" font-weight="800" fill="#1d4ed8">' + h + '</text>';
    s += '<text x="200" y="206" text-anchor="middle" font-size="28" font-weight="800" fill="#047857">' + t + '</text>';
    s += '<text x="326" y="206" text-anchor="middle" font-size="28" font-weight="800" fill="#b45309">' + o + '</text>';
    s += '<text x="200" y="250" text-anchor="middle" font-size="34" font-weight="800" fill="#1e293b">= ' + formatVi(val) + '</text>';
    return s;
  }

  function blocks(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-numbers-1000',
      '.bk{display:flex;flex-direction:column;gap:.65rem}.bk svg{width:100%;height:auto;display:block}' +
      '.bk-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.bk .wk-btn{min-height:56px;font-size:1.02rem;font-weight:800;min-width:3.5rem}' +
      '.bk .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.bk-note{font-size:.95rem;text-align:center;opacity:.85}');

    var st = {
      view: 'build',
      h: model.START.h, t: model.START.t, o: model.START.o,
      guess: null, revealed: false
    };

    var wrap = h('div.bk');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'bk-msg' });
    var note = h('div.bk-note', { 'data-role': 'bk-note' });
    var svg = S.create(model.W, model.H, { alt: { vi: 'Bảng trăm, chục, đơn vị', en: 'Hundreds, tens and ones board' } });
    svg.setAttribute('data-role', 'bk-board');

    function say(x) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (KL.speak) KL.speak.say(x);
    }

    function btn(text, role, handler, extra) {
      var attrs = Object.assign({ type: 'button', 'data-role': role, onclick: handler }, extra || {});
      return h('button.wk-btn', attrs, [typeof text === 'string' ? h('span', { text: text }) : bi(text)]);
    }

    function announceValue() {
      var v = model.value(st.h, st.t, st.o);
      if (st.o < 10 && st.t < 10 && v <= 1000) {
        say({ vi: formatVi(v) + ': ' + model.readVi(v) + '.', en: formatEn(v) + ': ' + model.readEn(v) + '.' });
        if (st.h === 2 && st.t === 0 && st.o === 4) ctx.done('make-zero');
      } else {
        say({ vi: 'Đã đủ 10 rồi! Con bấm Đổi để gom lên hàng lớn hơn.', en: 'That is 10! Tap Trade to regroup to the next place.' });
      }
    }

    var vBuild = btn({ vi: 'Xếp khối', en: 'Build' }, 'view-build', function () { st.view = 'build'; KL.ui.clear(msg); draw(); });
    var vGuess = btn({ vi: 'Đoán số', en: 'Guess' }, 'view-guess', function () { st.view = 'guess'; KL.ui.clear(msg); draw(); });

    /** One more block of `step`, unless the board would pass 1,000 (then Trade could never bring it back). */
    function add(key, max, step) {
      if (st[key] >= max) return;
      if (model.value(st.h, st.t, st.o) + step > model.MAX) {
        say({ vi: 'Bài này chỉ xếp đến 1 000. Con bớt khối khác trước nhé.', en: 'This board stops at 1,000. Take some blocks away first.' });
        return;
      }
      st[key]++; draw(); announceValue();
    }

    var addH = btn({ vi: '+ Trăm', en: '+ 100' }, 'add-h', function () { add('h', 10, 100); });
    var subH = btn({ vi: '− Trăm', en: '− 100' }, 'sub-h', function () { if (st.h > 0) { st.h--; draw(); announceValue(); } });
    var addT = btn({ vi: '+ Chục', en: '+ 10' }, 'add-t', function () { add('t', 12, 10); });
    var subT = btn({ vi: '− Chục', en: '− 10' }, 'sub-t', function () { if (st.t > 0) { st.t--; draw(); announceValue(); } });
    var addO = btn({ vi: '+ Đơn vị', en: '+ 1' }, 'add-o', function () { add('o', 12, 1); });
    var subO = btn({ vi: '− Đơn vị', en: '− 1' }, 'sub-o', function () { if (st.o > 0) { st.o--; draw(); announceValue(); } });

    var tradeBtn = btn({ vi: 'Đổi', en: 'Trade' }, 'trade', function () {
      var hadOnes = st.o >= 10;
      var res = model.trade(st.h, st.t, st.o);
      if (!res.traded) {
        say({ vi: 'Chưa đủ 10 khối đơn vị hay 10 thanh chục để đổi.', en: 'You need at least 10 ones or 10 tens to trade.' });
        return;
      }
      st.h = res.h; st.t = res.t; st.o = res.o;
      draw();
      var v = model.value(st.h, st.t, st.o);
      say({ vi: 'Đã đổi xong! Số mới là ' + formatVi(v) + '.', en: 'Traded! The number is now ' + formatEn(v) + '.' });
      if (hadOnes) ctx.done('trade-ten');
      if (st.h === 2 && st.t === 0 && st.o === 4) ctx.done('make-zero');
    });

    var guessBtns = model.GUESS.choices.map(function (val) {
      return btn(String(val), 'guess-' + val, function () {
        st.guess = val;
        st.revealed = false;
        draw();
        say({ vi: 'Con chọn ' + val + '. Bấm Nghe để kiểm tra.', en: 'You picked ' + val + '. Tap Listen to check.' });
      }, { 'data-guess': String(val) });
    });

    var listenBtn = btn({ vi: 'Nghe', en: 'Listen' }, 'listen', function () {
      if (st.guess == null) {
        say({ vi: 'Con chọn một số trước khi bấm Nghe nhé.', en: 'Pick a number before tapping Listen.' });
        return;
      }
      var target = model.value(model.GUESS.h, model.GUESS.t, model.GUESS.o);
      if (st.guess === target) {
        st.revealed = true;
        draw();
        say({ vi: 'Đúng rồi! ' + target + ' đọc là ' + model.readVi(target) + '.', en: 'Right! ' + target + ' is ' + model.readEn(target) + '.' });
        ctx.done('guess-read');
      } else {
        st.revealed = false;
        draw();
        say({ vi: 'Chưa đúng. Con đếm lại từng cột trăm, chục, đơn vị nhé.', en: 'Not yet. Count the hundreds, tens and ones columns again.' });
      }
    });

    var buildRows = h('div', null, [
      h('div.bk-row', null, [addH, subH, addT, subT]),
      h('div.bk-row', null, [addO, subO, tradeBtn])
    ]);
    var guessRows = h('div', null, [
      h('div.bk-row', null, guessBtns.concat([listenBtn]))
    ]);

    function draw() {
      if (st.view === 'build') {
        svg.innerHTML = drawBoard(st.h, st.t, st.o, false);
        svg.setAttribute('data-value', String(model.value(st.h, st.t, st.o)));
      } else {
        svg.innerHTML = drawBoard(model.GUESS.h, model.GUESS.t, model.GUESS.o, !st.revealed);
        svg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      }
      vBuild.setAttribute('aria-pressed', st.view === 'build' ? 'true' : 'false');
      vGuess.setAttribute('aria-pressed', st.view === 'guess' ? 'true' : 'false');
      guessBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', Number(b.getAttribute('data-guess')) === st.guess ? 'true' : 'false');
      });
      buildRows.hidden = st.view !== 'build';
      guessRows.hidden = st.view !== 'guess';
      tradeBtn.disabled = st.o < 10 && st.t < 10;

      var noteBi = st.view === 'build'
        ? { vi: 'Cột trái: trăm · Cột giữa: chục · Cột phải: đơn vị.', en: 'Left: hundreds · Middle: tens · Right: ones.' }
        : { vi: 'Con đoán số rồi bấm Nghe để máy đọc to.', en: 'Guess the number, then tap Listen.' };
      KL.ui.clear(note).appendChild(bi(noteBi));
    }

    wrap.appendChild(h('div.bk-row', null, [vBuild, vGuess]));
    wrap.appendChild(svg);
    wrap.appendChild(buildRows);
    wrap.appendChild(guessRows);
    wrap.appendChild(msg);
    wrap.appendChild(note);
    host.appendChild(wrap);
    draw();

    return { destroy: function () {} };
  }

  blocks.model = model;
  KL.registerWidget('m2-numbers-1000/blocks', blocks);
})(typeof window !== 'undefined' ? window : globalThis);
