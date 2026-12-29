/* [Gemini] m1-numbers-100 widgets · Bó que tính đến 100 (grade 1, Toán).
 * Tab 1 ("Xếp que"): add/remove loose sticks and bundles (clamped <= 100). When ones >= 10 and tens < 10,
 * press "Bó lại" to bundle 10 loose sticks into 1 ten.
 * Tab 2 ("Đoán số"): shows 4 bundles and 2 loose sticks (42) WITHOUT printing the answer digits;
 * learner picks a guess, then presses "Xem đáp án" to reveal.
 * Pure model at KL.widgets['m1-numbers-100/sticks'].model; reusable SVG art at .art.
 * All code and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var UNITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  var model = {
    MAX_TENS: 10,
    MAX_VAL: 100,
    value: function (tens, ones) {
      return Math.max(0, tens) * 10 + Math.max(0, ones);
    },
    bundle: function (tens, ones) {
      if (ones >= 10 && tens < model.MAX_TENS) {
        return { tens: tens + 1, ones: ones - 10, bundled: true };
      }
      return { tens: tens, ones: ones, bundled: false };
    },
    canAddOne: function (tens, ones) {
      return model.value(tens, ones) < model.MAX_VAL && ones < 10;
    },
    canBundle: function (tens, ones) {
      return ones >= 10 && tens < model.MAX_TENS;
    },
    readVi: function (n) {
      if (typeof n !== 'number' || !isFinite(n) || n < 0 || n > 100 || Math.floor(n) !== n) return '';
      if (n === 0) return 'không';
      if (n === 100) return 'một trăm';
      if (n < 10) return UNITS_VI[n];
      if (n === 10) return 'mười';
      if (n < 20) {
        var u1 = n % 10;
        return 'mười ' + (u1 === 5 ? 'lăm' : UNITS_VI[u1]);
      }
      var t = Math.floor(n / 10), u = n % 10;
      var head = UNITS_VI[t] + ' mươi';
      if (u === 0) return head;
      if (u === 1) return head + ' mốt';
      if (u === 4) return head + ' tư';
      if (u === 5) return head + ' lăm';
      return head + ' ' + UNITS_VI[u];
    },
    readEn: function (n) {
      if (typeof n !== 'number' || !isFinite(n) || n < 0 || n > 100 || Math.floor(n) !== n) return '';
      if (n === 100) return 'one hundred';
      if (n < 20) return ONES_EN[n];
      var t = Math.floor(n / 10), u = n % 10;
      return u === 0 ? TENS_EN[t] : TENS_EN[t] + '-' + ONES_EN[u];
    }
  };

  /** Draw 1 bundle of 10 countable sticks at top-left (x, y) with total width 34, height 56 (scaled by s). */
  function bundleSvg(x, y, s) {
    s = s || 1;
    var sw = 2.6, gap = 3.2, h = 54;
    var inner = '';
    for (var i = 0; i < 10; i++) {
      var sx = (i * gap).toFixed(1);
      inner += '<rect class="obj-stick" x="' + sx + '" y="0" width="' + sw + '" height="' + h + '" rx="1.2" fill="#f59e0b" stroke="#92400e" stroke-width="0.9"/>';
    }
    inner += '<rect x="-2" y="21" width="35.4" height="11" rx="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>';
    return '<g class="obj-bundle" transform="translate(' + x + ' ' + y + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';
  }

  /** Draw 1 loose stick at top-left (x, y), width 6, height 54 (scaled by s). */
  function looseSvg(x, y, s) {
    s = s || 1;
    return '<g class="obj-loose" transform="translate(' + x + ' ' + y + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + '">' +
      '<rect class="obj-stick" x="0" y="0" width="6" height="54" rx="2.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.5"/></g>';
  }

  /** Draw `tens` bundles on left and `ones` loose sticks on right inside 400 x 190 area. */
  function boardSvg(tens, ones, showDivider) {
    var out = '<rect width="400" height="190" rx="14" fill="#f8fafc"/>';
    if (showDivider) {
      out += '<line x1="252" y1="16" x2="252" y2="174" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 5"/>';
    }
    var i;
    for (i = 0; i < tens; i++) {
      var col = i % 5, row = Math.floor(i / 5);
      out += bundleSvg(18 + col * 46, 22 + row * 78, 1);
    }
    for (i = 0; i < ones; i++) {
      var c2 = i % 5, r2 = Math.floor(i / 5);
      out += looseSvg(274 + c2 * 22, 22 + r2 * 78, 1);
    }
    return out;
  }

  function sticksWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-numbers-100',
      '.st100{display:flex;flex-direction:column;gap:.65rem}' +
      '.st100-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.st100 .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.st100-tabs .wk-btn[aria-pressed="true"],.st100-pick .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.st100 svg{width:100%;height:auto;display:block}' +
      '.st100-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.st100-read{text-align:center;font-size:1.4rem;font-weight:900;color:#1e293b}' +
      '.st100-pane{display:flex;flex-direction:column;gap:.6rem}.st100-pane[hidden]{display:none}' +
      '.st100-pick{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}');

    // Default start: 13 (1 ten, 3 ones) — never used as a question answer
    var st = { tab: 'build', tens: 1, ones: 3, guessPick: null, guessRevealed: false };
    var wrap = h('div.st100');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'st-msg' });
    function say(bi_) { KL.ui.clear(msg).appendChild(bi(bi_)); if (KL.speak) KL.speak.say(bi_); }

    var tabBuild = h('button.wk-btn', { type: 'button', 'data-role': 'tab-build', onclick: function () { st.tab = 'build'; render(); } },
      bi({ vi: 'Xếp que', en: 'Build' }));
    var tabGuess = h('button.wk-btn', { type: 'button', 'data-role': 'tab-guess', onclick: function () { st.tab = 'guess'; render(); } },
      bi({ vi: 'Đoán số', en: 'Guess' }));

    /* --- Tab 1: Build & Bundle --- */
    var buildPane = h('div.st100-pane');
    var buildSvg = S.create(400, 190, { alt: { vi: 'Các bó chục và que rời trên bảng', en: 'Bundles of ten and loose sticks on the board' } });
    buildSvg.setAttribute('data-role', 'build-svg');
    var readBox = h('div.st100-read', { 'data-role': 'read-val' });

    var btnAddOne = h('button.wk-btn', { type: 'button', 'data-role': 'add-one', onclick: function () {
      if (!model.canAddOne(st.tens, st.ones)) return;
      st.ones++;
      render();
      var v = model.value(st.tens, st.ones);
      if (model.canBundle(st.tens, st.ones)) {
        say({ vi: 'Đủ 10 que rời rồi. Con bấm Bó lại nhé.', en: 'That is 10 loose sticks. Tap Bundle now.' });
      } else {
        say({ vi: String(v) + ', ' + model.readVi(v) + '.', en: String(v) + ', ' + model.readEn(v) + '.' });
      }
      if (st.tens === 3 && st.ones === 6) {
        ctx.done('build-36');
        say({ vi: 'Đúng 36 rồi: 3 bó chục và 6 que rời.', en: 'That is 36: 3 tens and 6 ones.' });
      }
    } }, bi({ vi: 'Thêm 1 que', en: 'Add 1 stick' }));

    var btnSubOne = h('button.wk-btn', { type: 'button', 'data-role': 'sub-one', onclick: function () {
      if (st.ones <= 0) return;
      st.ones--;
      render();
      var v = model.value(st.tens, st.ones);
      say({ vi: String(v) + ', ' + model.readVi(v) + '.', en: String(v) + ', ' + model.readEn(v) + '.' });
      if (st.tens === 3 && st.ones === 6) ctx.done('build-36');
    } }, bi({ vi: 'Bớt 1 que', en: 'Take 1 stick' }));

    var btnBundle = h('button.wk-btn', { type: 'button', 'data-role': 'bundle-btn', onclick: function () {
      var res = model.bundle(st.tens, st.ones);
      if (!res.bundled) return;
      st.tens = res.tens; st.ones = res.ones;
      render();
      ctx.done('bundle-ten');
      var v = model.value(st.tens, st.ones);
      say({ vi: 'Đã bó thành 1 chục. Bây giờ là ' + v + '.', en: 'Bundled into 1 ten. Now it is ' + v + '.' });
      if (st.tens === 3 && st.ones === 6) ctx.done('build-36');
    } }, bi({ vi: 'Bó lại', en: 'Bundle' }));

    var btnAddTen = h('button.wk-btn', { type: 'button', 'data-role': 'add-ten', onclick: function () {
      if (st.tens >= model.MAX_TENS) return;
      if (st.tens === model.MAX_TENS - 1 && st.ones > 0) return;
      st.tens++;
      render();
      var v = model.value(st.tens, st.ones);
      say({ vi: String(v) + ', ' + model.readVi(v) + '.', en: String(v) + ', ' + model.readEn(v) + '.' });
      if (st.tens === 3 && st.ones === 6) {
        ctx.done('build-36');
        say({ vi: 'Đúng 36 rồi: 3 bó chục và 6 que rời.', en: 'That is 36: 3 tens and 6 ones.' });
      }
    } }, bi({ vi: 'Thêm 1 bó', en: 'Add 1 ten' }));

    var btnReset = h('button.wk-btn', { type: 'button', 'data-role': 'reset-btn', onclick: function () {
      st.tens = 1; st.ones = 3;
      render();
      say({ vi: 'Bắt đầu lại từ 13 que.', en: 'Started again at 13 sticks.' });
    } }, bi({ vi: 'Xếp lại', en: 'Reset' }));

    buildPane.appendChild(buildSvg);
    buildPane.appendChild(readBox);
    buildPane.appendChild(h('div.st100-row', null, [btnAddOne, btnBundle, btnAddTen, btnSubOne, btnReset]));

    /* --- Tab 2: Predict / Guess 42 (4 tens, 2 ones — digits NEVER shown before Show!) --- */
    var guessPane = h('div.st100-pane');
    var guessSvg = S.create(400, 190, { alt: { vi: 'Bốn bó chục và hai que rời, chưa ghi số', en: 'Four bundles of ten and two loose sticks, number hidden' } });
    guessSvg.setAttribute('data-role', 'guess-svg');

    var pickA = h('button.wk-btn', { type: 'button', 'data-role': 'pick-42', onclick: function () {
      st.guessPick = 42;
      render();
      say({ vi: 'Con đoán số 42. Bấm Xem đáp án nhé.', en: 'You guessed 42. Tap Show now.' });
    } }, bi({ vi: 'Số 42', en: 'Number 42' }));

    var pickB = h('button.wk-btn', { type: 'button', 'data-role': 'pick-24', onclick: function () {
      st.guessPick = 24;
      render();
      say({ vi: 'Con đoán số 24. Bấm Xem đáp án nhé.', en: 'You guessed 24. Tap Show now.' });
    } }, bi({ vi: 'Số 24', en: 'Number 24' }));

    var btnReveal = h('button.wk-btn', { type: 'button', 'data-role': 'reveal-btn', onclick: function () {
      if (st.guessPick == null) {
        say({ vi: 'Con chọn một số đoán trước nhé.', en: 'Pick a guess first.' });
        return;
      }
      st.guessRevealed = true;
      render();
      if (st.guessPick === 42) {
        ctx.done('guess-42');
        say({ vi: 'Đúng rồi, 4 bó chục và 2 que rời là 42.', en: 'Right, 4 tens and 2 ones make 42.' });
      } else {
        say({ vi: 'Chưa đúng. Có 4 bó chục và 2 que rời, nên là 42. Con chọn lại rồi xem nhé.', en: 'Not quite. 4 tens and 2 ones make 42. Pick again and check.' });
      }
    } }, bi({ vi: 'Xem đáp án', en: 'Show' }));

    guessPane.appendChild(guessSvg);
    guessPane.appendChild(h('div.st100-pick', null, [pickA, pickB]));
    guessPane.appendChild(h('div.st100-row', null, [btnReveal]));

    function render() {
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabGuess.setAttribute('aria-pressed', st.tab === 'guess' ? 'true' : 'false');
      buildPane.hidden = st.tab !== 'build';
      guessPane.hidden = st.tab !== 'guess';

      buildSvg.innerHTML = boardSvg(st.tens, st.ones, true);
      var v = model.value(st.tens, st.ones);
      KL.ui.clear(readBox).appendChild(bi({
        vi: String(v) + ' — ' + model.readVi(v),
        en: String(v) + ' — ' + model.readEn(v)
      }));

      btnAddOne.disabled = !model.canAddOne(st.tens, st.ones);
      btnSubOne.disabled = st.ones <= 0;
      btnBundle.disabled = !model.canBundle(st.tens, st.ones);
      btnAddTen.disabled = st.tens >= model.MAX_TENS || (st.tens === model.MAX_TENS - 1 && st.ones > 0);

      guessSvg.innerHTML = boardSvg(4, 2, true);
      pickA.setAttribute('aria-pressed', st.guessPick === 42 ? 'true' : 'false');
      pickB.setAttribute('aria-pressed', st.guessPick === 24 ? 'true' : 'false');
      btnReveal.disabled = st.guessPick == null;
    }

    wrap.appendChild(h('div.st100-tabs', null, [tabBuild, tabGuess]));
    wrap.appendChild(buildPane);
    wrap.appendChild(guessPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    return { destroy: function () {} };
  }

  sticksWidget.model = model;
  sticksWidget.art = { bundle: bundleSvg, loose: looseSvg, board: boardSvg };
  KL.registerWidget('m1-numbers-100/sticks', sticksWidget);
})(typeof window !== 'undefined' ? window : globalThis);
