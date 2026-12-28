/* [Gemini] m1-add-sub-100 widgets · Cộng, trừ không nhớ bằng bó que (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Widget "m1-add-sub-100/bundles":
 *   - Tab 1 ("Xếp que" / "Build"): bắt đầu từ 22 (2 bó, 2 que rời — không trùng đáp số câu hỏi).
 *     Nút +1 que, −1 que, +1 bó, −1 bó, Xếp lại. Chặn chặt trong 0..99 và que rời 0..9.
 *     Nhiệm vụ 1 (add-sticks): thêm 3 que rời vào 22 để được 25.
 *     Nhiệm vụ 2 (sub-tens): bớt 1 bó chục từ 25 để còn 15.
 *   - Tab 2 ("Đoán trước" / "Predict"): có 31 que (3 bó, 1 que rời). Đoán khi thêm 2 bó thì
 *     chữ số nào đổi (Số chục đổi / Số đơn vị đổi) rồi bấm Xem thử (chưa hiện kết quả 51 trước khi bấm).
 *     Nhiệm vụ 3 (predict-tens): đoán đúng "Số chục đổi" rồi bấm Xem thử.
 * Pure model: KL.widgets['m1-add-sub-100/bundles'].model -> add, sub, noCarry, noBorrow, readVi, readEn.
 * Shared SVG art: KL.widgets['m1-add-sub-100/bundles'].art -> bundle, loose, board.
 * Toàn bộ mã và hình vẽ tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var UNITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var ONES_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS_EN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function validNum(n) {
    return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 0 && n <= 99;
  }

  var model = {
    MIN_VAL: 0,
    MAX_VAL: 99,
    MAX_TENS: 9,
    MAX_ONES: 9,
    noCarry: function (a, b) {
      if (!validNum(a) || !validNum(b)) return false;
      return (a + b) <= 99 && (a % 10) + (b % 10) <= 9;
    },
    noBorrow: function (a, b) {
      if (!validNum(a) || !validNum(b)) return false;
      return a >= b && (a % 10) >= (b % 10);
    },
    add: function (a, b) {
      var ok = model.noCarry(a, b);
      var val = Math.min(99, Math.max(0, a + b));
      return { value: val, tens: Math.floor(val / 10), ones: val % 10, noCarry: ok };
    },
    sub: function (a, b) {
      var ok = model.noBorrow(a, b);
      var val = Math.max(0, a - b);
      return { value: val, tens: Math.floor(val / 10), ones: val % 10, noBorrow: ok };
    },
    readVi: function (n) {
      if (!validNum(n)) return '';
      if (n === 0) return 'không';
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
      if (!validNum(n)) return '';
      if (n < 20) return ONES_EN[n];
      var t = Math.floor(n / 10), u = n % 10;
      return u === 0 ? TENS_EN[t] : TENS_EN[t] + '-' + ONES_EN[u];
    }
  };

  /** Draw 1 bundle of 10 countable sticks at top-left (x, y), width 34, height 54 (scaled by s). */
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

  /** Draw `tens` bundles (left) and `ones` loose sticks (right) in 400 x 192. */
  function boardSvg(tens, ones, labelVi, labelEn) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="192" rx="14" fill="#f8fafc"/>';
    out += '<line x1="252" y1="14" x2="252" y2="144" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 5"/>';
    var i;
    for (i = 0; i < tens; i++) {
      var col = i % 5, row = Math.floor(i / 5);
      out += bundleSvg(18 + col * 46, 16 + row * 66, 0.92);
    }
    for (i = 0; i < ones; i++) {
      var c2 = i % 5, r2 = Math.floor(i / 5);
      out += looseSvg(274 + c2 * 22, 16 + r2 * 66, 0.92);
    }
    if (labelVi) {
      out += T(200, 168, labelVi, labelEn || labelVi, { size: 26, weight: 800, fill: '#1e293b' });
    }
    return out;
  }

  function bundlesWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-add-sub-100',
      '.as100{display:flex;flex-direction:column;gap:.65rem}' +
      '.as100-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.as100 .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.as100-tabs .wk-btn[aria-pressed="true"],.as100-pick .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.as100 svg{width:100%;height:auto;display:block}' +
      '.as100-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.as100-read{text-align:center;font-size:1.35rem;font-weight:900;color:#1e293b}' +
      '.as100-pane[hidden]{display:none}' +
      '.as100-pick{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}');

    var st = { tab: 'build', tens: 2, ones: 2, guessPick: null, guessRevealed: false };
    var wrap = h('div.as100');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'as-msg' });

    function showMsg(bi_, speakNow) {
      KL.ui.clear(msg).appendChild(bi(bi_));
      if (speakNow && KL.speak) KL.speak.say(bi_);
    }

    var tabBuild = h('button.wk-btn', { type: 'button', 'data-role': 'tab-build', onclick: function () {
      st.tab = 'build';
      render();
      showMsg({ vi: 'Con bấm thêm hoặc bớt bó và que rời nhé.', en: 'Tap to add or take bundles and sticks.' }, true);
    } }, bi({ vi: 'Xếp que', en: 'Build' }));

    var tabGuess = h('button.wk-btn', { type: 'button', 'data-role': 'tab-guess', onclick: function () {
      st.tab = 'guess';
      render();
      showMsg({ vi: 'Có 31 que. Thêm 2 bó thì số nào đổi? Con đoán rồi bấm Xem thử.', en: 'There are 31 sticks. Add 2 tens: which digit changes? Guess, then tap Show.' }, true);
    } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    /* --- Tab 1: Add & Subtract bundles / loose sticks --- */
    var buildPane = h('div.as100-pane');
    var buildSvg = S.create(400, 192, { alt: { vi: 'Bảng bó chục và que rời', en: 'Board of bundles and loose sticks' } });
    buildSvg.setAttribute('data-role', 'build-svg');
    var readBox = h('div.as100-read', { 'data-role': 'read-val' });

    function announceValue(op) {
      var v = st.tens * 10 + st.ones;
      if (st.tens === 2 && st.ones === 5 && op === 'add-one') {
        ctx.done('add-sticks');
        showMsg({ vi: 'Đúng 25 rồi. Thêm 3 que rời chỉ đổi số que.', en: 'That is 25. Adding 3 sticks only changed the ones.' }, true);
      } else if (st.tens === 1 && st.ones === 5 && op === 'sub-ten') {
        ctx.done('sub-tens');
        showMsg({ vi: 'Đúng 15 rồi. Bớt 1 bó chục chỉ đổi số bó.', en: 'That is 15. Taking 1 bundle only changed the tens.' }, true);
      } else {
        showMsg({ vi: 'Bây giờ có ' + v + ', ' + model.readVi(v) + '.', en: 'Now there are ' + v + ', ' + model.readEn(v) + '.' }, true);
      }
    }

    var btnAddOne = h('button.wk-btn', { type: 'button', 'data-role': 'add-one', onclick: function () {
      if (st.ones >= model.MAX_ONES) return;
      st.ones++;
      render();
      announceValue('add-one');
    } }, bi({ vi: 'Thêm 1 que', en: 'Add 1 stick' }));

    var btnSubOne = h('button.wk-btn', { type: 'button', 'data-role': 'sub-one', onclick: function () {
      if (st.ones <= 0) return;
      st.ones--;
      render();
      announceValue('sub-one');
    } }, bi({ vi: 'Bớt 1 que', en: 'Take 1 stick' }));

    var btnAddTen = h('button.wk-btn', { type: 'button', 'data-role': 'add-ten', onclick: function () {
      if (st.tens >= model.MAX_TENS) return;
      st.tens++;
      render();
      announceValue('add-ten');
    } }, bi({ vi: 'Thêm 1 bó', en: 'Add 1 ten' }));

    var btnSubTen = h('button.wk-btn', { type: 'button', 'data-role': 'sub-ten', onclick: function () {
      if (st.tens <= 0) return;
      st.tens--;
      render();
      announceValue('sub-ten');
    } }, bi({ vi: 'Bớt 1 bó', en: 'Take 1 ten' }));

    var btnReset = h('button.wk-btn', { type: 'button', 'data-role': 'reset-btn', onclick: function () {
      st.tens = 2; st.ones = 2;
      render();
      showMsg({ vi: 'Bắt đầu lại từ 22 que.', en: 'Started again at 22 sticks.' }, true);
    } }, bi({ vi: 'Xếp lại', en: 'Reset' }));

    buildPane.appendChild(buildSvg);
    buildPane.appendChild(readBox);
    buildPane.appendChild(h('div.as100-row', null, [btnAddOne, btnSubOne, btnAddTen, btnSubTen, btnReset]));

    /* --- Tab 2: Predict adding 2 tens to 31 (never reveals 51 before tapping Show) --- */
    var guessPane = h('div.as100-pane');
    var guessSvg = S.create(400, 192, { alt: { vi: 'Ba bó chục và một que rời, thêm hai bó chục', en: 'Three bundles and one stick, adding two bundles' } });
    guessSvg.setAttribute('data-role', 'guess-svg');

    var pickTens = h('button.wk-btn', { type: 'button', 'data-role': 'pick-tens', onclick: function () {
      st.guessPick = 'tens';
      st.guessRevealed = false;
      render();
      showMsg({ vi: 'Con đoán số chục đổi. Bấm Xem thử nhé.', en: 'You guessed tens digit. Tap Show now.' }, true);
    } }, bi({ vi: 'Số chục đổi', en: 'Tens digit' }));

    var pickOnes = h('button.wk-btn', { type: 'button', 'data-role': 'pick-ones', onclick: function () {
      st.guessPick = 'ones';
      st.guessRevealed = false;
      render();
      showMsg({ vi: 'Con đoán số đơn vị đổi. Bấm Xem thử nhé.', en: 'You guessed ones digit. Tap Show now.' }, true);
    } }, bi({ vi: 'Số đơn vị đổi', en: 'Ones digit' }));

    var btnReveal = h('button.wk-btn', { type: 'button', 'data-role': 'reveal-btn', onclick: function () {
      if (!st.guessPick) {
        showMsg({ vi: 'Con chọn một ý đoán trước nhé.', en: 'Pick a guess first.' }, true);
        return;
      }
      st.guessRevealed = true;
      render();
      if (st.guessPick === 'tens') {
        ctx.done('predict-tens');
        showMsg({ vi: 'Đúng rồi. Thêm 2 bó thì 3 bó thành 5 bó, còn 1 que giữ nguyên.', en: 'Right. Adding 2 tens changes 3 tens to 5 tens; 1 stick stays.' }, true);
      } else {
        showMsg({ vi: 'Con nhìn hình kìa: thêm 2 bó nên chỉ số bó đổi. Con chọn lại nhé.', en: 'Look at the picture: adding 2 bundles only changes the tens. Try again.' }, true);
      }
    } }, bi({ vi: 'Xem thử', en: 'Show' }));

    guessPane.appendChild(guessSvg);
    guessPane.appendChild(h('div.as100-pick', null, [pickTens, pickOnes]));
    guessPane.appendChild(h('div.as100-row', null, [btnReveal]));

    function renderGuessSvg() {
      var T = KL.svg.t;
      if (st.guessRevealed) {
        return boardSvg(5, 1, '31 + 20 = 51', '31 + 20 = 51');
      }
      var out = '<rect width="400" height="192" rx="14" fill="#f8fafc"/>';
      out += bundleSvg(18, 22, 0.92) + bundleSvg(62, 22, 0.92) + bundleSvg(106, 22, 0.92) + looseSvg(156, 22, 0.92);
      out += T(94, 118, '31', '31', { size: 34, weight: 800, fill: '#1e293b' });
      out += T(204, 72, '+', '+', { size: 38, weight: 800, fill: '#2563eb' });
      out += '<rect x="234" y="14" width="144" height="86" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>';
      out += bundleSvg(254, 24, 0.92) + bundleSvg(312, 24, 0.92);
      out += T(306, 128, 'thêm 2 bó', 'add 2 tens', { size: 26, weight: 800, fill: '#2563eb' });
      out += T(200, 174, 'Số nào đổi?', 'Which digit changes?', { size: 26, weight: 800, fill: '#1e293b' });
      return out;
    }

    function render() {
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabGuess.setAttribute('aria-pressed', st.tab === 'guess' ? 'true' : 'false');
      buildPane.hidden = st.tab !== 'build';
      guessPane.hidden = st.tab !== 'guess';

      var v = st.tens * 10 + st.ones;
      buildSvg.innerHTML = boardSvg(st.tens, st.ones,
        st.tens + ' bó và ' + st.ones + ' que',
        st.tens + ' tens, ' + st.ones + ' ones');
      KL.ui.clear(readBox).appendChild(bi({
        vi: String(v) + ' — ' + model.readVi(v),
        en: String(v) + ' — ' + model.readEn(v)
      }));

      btnAddOne.disabled = st.ones >= model.MAX_ONES;
      btnSubOne.disabled = st.ones <= 0;
      btnAddTen.disabled = st.tens >= model.MAX_TENS;
      btnSubTen.disabled = st.tens <= 0;

      guessSvg.innerHTML = renderGuessSvg();
      pickTens.setAttribute('aria-pressed', st.guessPick === 'tens' ? 'true' : 'false');
      pickOnes.setAttribute('aria-pressed', st.guessPick === 'ones' ? 'true' : 'false');
      btnReveal.disabled = !st.guessPick;
    }

    wrap.appendChild(h('div.as100-tabs', null, [tabBuild, tabGuess]));
    wrap.appendChild(buildPane);
    wrap.appendChild(guessPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    showMsg({ vi: 'Từ 22 que, con bấm thêm 3 que để được 25 nhé.', en: 'From 22 sticks, tap Add 1 stick three times to make 25.' }, false);
    return { destroy: function () {} };
  }

  bundlesWidget.model = model;
  bundlesWidget.art = { bundle: bundleSvg, loose: looseSvg, board: boardSvg };
  KL.registerWidget('m1-add-sub-100/bundles', bundlesWidget);
})(typeof window !== 'undefined' ? window : globalThis);
