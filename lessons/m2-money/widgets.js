/* [Gemini] m2-money widgets (grade 2, Toán 2 · Làm quen với tiền Việt Nam).
 * "m2-money/wallet": two tabs (mỗi màn một việc):
 *   1. Ghép tiền (Build amount): child taps +100, +200, +500 (or Remove / Clear) to assemble
 *      the target amount (default 700 đồng, alternate 900 đồng) using stylised practice notes.
 *      ANY valid combination summing to target is accepted when tapping "Kiểm tra" (Check)
 *      -> ctx.done('build-700').
 *   2. Đoán trước (Predict): Wallet A has 500 + 100, Wallet B has 200 + 200 + 100 + 100: equal money.
 *      Child predicts which wallet has more (or equal), then taps "Đếm thử" (Count)
 *      -> reveals totals and completes ctx.done('predict-wallet').
 *      Changing guess hides the previous reveal.
 * Stylised practice notes ONLY: pale coloured rectangle, big number, "đồng" and "tiền tập đếm"
 * (NO portraits, NO national emblem, NO serial numbers, NOT realistic banknotes).
 * Pure model exposed at KL.widgets['m2-money/wallet'].model:
 *   total(notes), ways(target), more(a, b).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DENOMS = [100, 200, 500, 1000];
  var DESC = [1000, 500, 200, 100];

  var model = {
    W: 400,
    H: 320,
    DENOMS: DENOMS.slice(),
    total: function (notes) {
      if (!Array.isArray(notes)) return 0;
      var sum = 0;
      for (var i = 0; i < notes.length; i++) {
        var v = Number(notes[i]);
        if (isFinite(v) && v > 0) sum += v;
      }
      return sum;
    },
    ways: function (target) {
      var res = [];
      if (typeof target !== 'number' || target < 0 || target > 1000 || target % 100 !== 0) {
        return res;
      }
      function dfs(rem, startIdx, cur) {
        if (rem === 0) {
          res.push(cur.slice());
          return;
        }
        for (var i = startIdx; i < DESC.length; i++) {
          var d = DESC[i];
          if (d <= rem) {
            cur.push(d);
            dfs(rem - d, i, cur);
            cur.pop();
          }
        }
      }
      dfs(target, 0, []);
      return res;
    },
    more: function (a, b) {
      var ta = model.total(a);
      var tb = model.total(b);
      if (ta > tb) return 'a';
      if (tb > ta) return 'b';
      return 'equal';
    }
  };

  /* Stylised practice note art (pale colour, big number, "đồng", "tiền tập đếm" - NOT real money) */
  var NOTE_STYLE = {
    100: { fill: '#fef3c7', stroke: '#b45309', ink: '#78350f' },
    200: { fill: '#ffedd5', stroke: '#c2410c', ink: '#7c2d12' },
    500: { fill: '#fce7f3', stroke: '#be185d', ink: '#831843' },
    1000: { fill: '#e0e7ff', stroke: '#4338ca', ink: '#312e81' }
  };

  function fmtNum(n, isEn) {
    return n === 1000 ? (isEn ? '1,000' : '1 000') : String(n);
  }

  /* Short label: English shows in place of the Vietnamese (EN mode only), never as a second line */
  function sw(x, y, vi, en, o) {
    return KL.svg.t(x, y, vi, en, o).replace(/<text class="en"([^>]*?) y="[^"]*" font-size="[^"]*"/, '<text class="en en-swap"$1 y="' + y + '" font-size="' + o.size + '"');
  }

  function noteArt(x, y, w, h, val, opts) {
    var o = opts || {};
    var st = NOTE_STYLE[val] || NOTE_STYLE[100];
    var viTxt = fmtNum(val, false);
    var enTxt = fmtNum(val, true);
    var numSize = o.numSize || (w >= 110 ? 28 : 22);
    var cls = o.cls === false ? '' : ' class="obj-note"';
    var tag = o.showTag && h >= 68;
    var numY = tag ? h * 0.48 : h / 2 + numSize * 0.36;
    var out = '<g' + cls + ' transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="8" fill="' + st.fill + '" stroke="' + st.stroke + '" stroke-width="2.4"/>' +
      '<rect x="5" y="5" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="5" fill="none" stroke="' + st.stroke + '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.6"/>' +
      sw(w / 2, numY, viTxt, enTxt, { size: numSize, weight: 800, fill: st.ink });
    if (tag) {
      out += sw(w / 2, h - 13, 'đồng', 'dong', { size: 22, weight: 700, fill: st.ink });
    }
    out += '</g>';
    return out;
  }

  var TARGETS = [700, 900];
  var PREDICT_A = [500, 100];
  var PREDICT_B = [200, 200, 100, 100];

  function renderWalletSvg(st) {
    var T = KL.svg.t;
    var out = '<rect width="400" height="320" rx="14" fill="#f8fafc"/>';
    if (st.tab === 'build') {
      var target = TARGETS[st.targetIdx];
      var curTotal = model.total(st.notes);
      out += '<rect x="14" y="10" width="372" height="44" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>';
      out += sw(200, 41, 'Cần ghép: ' + target + ' đồng', 'Build: ' + target + ' dong', { size: 24, weight: 800, fill: '#1e3a8a' });

      // Wallet tray
      out += '<rect x="14" y="62" width="372" height="178" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>';
      if (st.notes.length === 0) {
        out += T(200, 148, 'Ví đang trống', 'Wallet is empty', { size: 24, weight: 700, fill: '#64748b' });
      } else {
        var maxShow = Math.min(st.notes.length, 9);
        for (var i = 0; i < maxShow; i++) {
          var col = i % 3;
          var row = Math.floor(i / 3);
          out += noteArt(26 + col * 118, 72 + row * 54, 110, 48, st.notes[i], { numSize: 24 });
        }
      }

      // The total stays hidden until the child taps Check, so the adding is theirs
      if (st.checked) out += T(200, 278, 'Trong ví: ' + curTotal + ' đồng', 'In wallet: ' + curTotal + ' dong', { size: 26, weight: 800, fill: curTotal === target ? '#15803d' : '#1e293b' });
      else out += T(200, 278, 'Có ' + st.notes.length + ' tờ. Tất cả mấy đồng?', st.notes.length + (st.notes.length === 1 ? ' note' : ' notes') + '. How many dong?', { size: 24, weight: 800, fill: '#1e293b' });
    } else {
      // Predict tab: Wallet A (500 + 100) vs Wallet B (200 + 200 + 100 + 100): fewer notes, same money
      [[14, 'A', PREDICT_A], [206, 'B', PREDICT_B]].forEach(function (w) {
        out += '<rect x="' + w[0] + '" y="16" width="180" height="224" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2.4"/>';
        out += sw(w[0] + 90, 46, 'Ví ' + w[1] + ' · ' + w[2].length + ' tờ', 'Wallet ' + w[1] + ' · ' + w[2].length, { size: 24, weight: 800, fill: '#1e293b' });
        w[2].forEach(function (v, i) { out += noteArt(w[0] + 10 + (i % 2) * 83, (w[2].length > 2 ? 64 : 92) + Math.floor(i / 2) * 60, 77, 50, v, { numSize: 26 }); });
        if (st.predictShown) out += sw(w[0] + 90, 222, model.total(w[2]) + ' đồng', model.total(w[2]) + ' dong', { size: 26, weight: 800, fill: '#334155' });
      });

      if (!st.predictShown) {
        out += T(200, 282, 'Ví nào nhiều tiền hơn?', 'Which wallet has more?', { size: 24, weight: 800, fill: '#1e293b' });
      } else {
        out += T(200, 282, 'Hai ví bằng nhau', 'Both wallets are equal', { size: 24, weight: 800, fill: '#15803d' });
      }
    }
    return out;
  }

  function walletWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-money',
      '.mn{display:flex;flex-direction:column;gap:.65rem}.mn svg{width:100%;height:auto;display:block}' +
      '.mn-row{display:flex;flex-wrap:wrap;gap:.45rem;justify-content:center;align-items:center}' +
      '.mn .wk-btn{min-height:56px;min-width:56px;font-size:1rem;font-weight:800;padding:.4rem .75rem}' +
      '.mn .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = {
      tab: 'build',
      targetIdx: 0,
      notes: [],
      checked: false,
      predictGuess: null,
      predictShown: false
    };

    var wrap = h('div', { 'class': 'mn' }, []);
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'mn-msg' }, []);

    function showMsg(x, shouldSpeak) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (shouldSpeak && KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, {
      alt: { vi: 'Ví tiền tập đếm dùng các tờ 100, 200 và 500 đồng cách điệu', en: 'Practice wallet with stylised 100, 200 and 500 dong notes' }
    });
    svg.setAttribute('data-role', 'mn-board');

    function makeBtn(label, attrs, onClick) {
      var a = Object.assign({ type: 'button', 'class': 'wk-btn', onclick: onClick }, attrs || {});
      return h('button', a, [bi(label)]);
    }

    var tabBuild = makeBtn({ vi: 'Ghép tiền', en: 'Build amount' }, { 'data-role': 'tab-build' }, function () {
      st.tab = 'build';
      draw();
      var target = TARGETS[st.targetIdx];
      showMsg({ vi: 'Con chạm thêm tờ 100, 200 hoặc 500 đồng để ghép đủ ' + target + ' đồng, rồi bấm Kiểm tra nhé.', en: 'Tap 100, 200 or 500 notes to make ' + target + ' dong, then tap Check.' }, true);
    });

    var tabPredict = makeBtn({ vi: 'Đoán trước', en: 'Predict' }, { 'data-role': 'tab-predict' }, function () {
      st.tab = 'predict';
      draw();
      showMsg({ vi: 'Ví A có 2 tờ, ví B có 4 tờ. Con đoán xem ví nào nhiều tiền hơn hay bằng nhau, rồi bấm Đếm thử nhé.', en: 'Wallet A has 2 notes, Wallet B has 4 notes. Guess which has more or if they are equal, then tap Count.' }, true);
    });

    function addNote(val) {
      if (st.notes.length >= 9) {
        showMsg({ vi: 'Ví đã có 9 tờ rồi. Con bấm Bớt tờ cuối hoặc Xoá ví để ghép gọn hơn nhé.', en: 'The wallet has 9 notes already. Tap Remove or Clear to try a neater way.' }, true);
        return;
      }
      st.notes.push(val);
      st.checked = false;
      draw();
      showMsg({ vi: 'Đã thêm 1 tờ ' + val + ' đồng. Con cộng xem trong ví có mấy đồng rồi.', en: 'Added a ' + val + ' dong note. Add up how much is in the wallet now.' }, true);
    }

    var add100 = makeBtn({ vi: '+100', en: '+100' }, { 'data-role': 'add-100' }, function () { addNote(100); });
    var add200 = makeBtn({ vi: '+200', en: '+200' }, { 'data-role': 'add-200' }, function () { addNote(200); });
    var add500 = makeBtn({ vi: '+500', en: '+500' }, { 'data-role': 'add-500' }, function () { addNote(500); });

    var popBtn = makeBtn({ vi: 'Bớt 1 tờ', en: 'Remove' }, { 'data-role': 'pop-note' }, function () {
      if (st.notes.length === 0) {
        showMsg({ vi: 'Ví đang trống, chưa có tờ nào để bớt.', en: 'The wallet is empty, nothing to remove.' }, true);
        return;
      }
      var removed = st.notes.pop();
      st.checked = false;
      draw();
      showMsg({ vi: 'Đã bớt 1 tờ ' + removed + ' đồng. Con cộng lại xem còn mấy đồng nhé.', en: 'Removed a ' + removed + ' dong note. Add up what is left.' }, true);
    });

    var clearBtn = makeBtn({ vi: 'Xoá ví', en: 'Clear' }, { 'data-role': 'clear-wallet' }, function () {
      st.notes = [];
      st.checked = false;
      draw();
      showMsg({ vi: 'Đã xoá trống ví. Con ghép lại cho đủ ' + TARGETS[st.targetIdx] + ' đồng nhé.', en: 'Wallet cleared. Build ' + TARGETS[st.targetIdx] + ' dong again.' }, true);
    });

    var checkBuildBtn = makeBtn({ vi: 'Kiểm tra', en: 'Check' }, { 'data-role': 'check-build' }, function () {
      var target = TARGETS[st.targetIdx];
      var tot = model.total(st.notes);
      if (st.notes.length === 0) {
        showMsg({ vi: 'Con thêm tờ tiền vào ví trước rồi hãy bấm Kiểm tra nhé.', en: 'Add some notes to the wallet first, then tap Check.' }, true);
        return;
      }
      st.checked = true;
      draw();
      if (tot === target) {
        showMsg({
          vi: 'Đúng rồi! Con đã ghép đủ ' + target + ' đồng bằng ' + st.notes.length + ' tờ. Có nhiều cách ghép khác nhau đều đúng.',
          en: 'Right! You made ' + target + ' dong with ' + st.notes.length + ' notes. Many combinations work.'
        }, true);
        ctx.done('build-700');
      } else if (tot < target) {
        showMsg({
          vi: 'Ví đang có ' + tot + ' đồng, vẫn còn thiếu so với ' + target + ' đồng. Con thêm tờ tiền nhé.',
          en: 'You have ' + tot + ' dong, still short of ' + target + ' dong. Add more notes.'
        }, true);
      } else {
        showMsg({
          vi: 'Ví đang có ' + tot + ' đồng, đã vượt quá ' + target + ' đồng rồi. Con bấm Bớt 1 tờ nhé.',
          en: 'You have ' + tot + ' dong, which is over ' + target + ' dong. Tap Remove.'
        }, true);
      }
    });

    var nextTargetBtn = makeBtn({ vi: 'Đổi số', en: 'Next goal' }, { 'data-role': 'next-target' }, function () {
      st.targetIdx = (st.targetIdx + 1) % TARGETS.length;
      st.notes = [];
      st.checked = false;
      draw();
      showMsg({ vi: 'Mục tiêu mới: ghép đủ ' + TARGETS[st.targetIdx] + ' đồng nhé.', en: 'New goal: build ' + TARGETS[st.targetIdx] + ' dong.' }, true);
    });

    var guessABtn = makeBtn({ vi: 'Ví A hơn', en: 'Wallet A' }, { 'data-role': 'guess-a' }, function () {
      st.predictGuess = 'a';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán Ví A nhiều tiền hơn. Bấm Đếm thử để kiểm tra nhé.', en: 'You guessed Wallet A has more. Tap Count to check.' }, true);
    });

    var guessBBtn = makeBtn({ vi: 'Ví B hơn', en: 'Wallet B' }, { 'data-role': 'guess-b' }, function () {
      st.predictGuess = 'b';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán Ví B nhiều tiền hơn. Bấm Đếm thử để kiểm tra nhé.', en: 'You guessed Wallet B has more. Tap Count to check.' }, true);
    });

    var guessEqBtn = makeBtn({ vi: 'Bằng nhau', en: 'Equal' }, { 'data-role': 'guess-eq' }, function () {
      st.predictGuess = 'equal';
      st.predictShown = false;
      draw();
      showMsg({ vi: 'Con đoán hai ví bằng nhau. Bấm Đếm thử để kiểm tra nhé.', en: 'You guessed both are equal. Tap Count to check.' }, true);
    });

    var countBtn = makeBtn({ vi: 'Đếm thử', en: 'Count' }, { 'data-role': 'count-predict' }, function () {
      if (!st.predictGuess) {
        showMsg({ vi: 'Con chọn một ô dự đoán trước rồi bấm Đếm thử nhé.', en: 'Pick a prediction first, then tap Count.' }, true);
        return;
      }
      st.predictShown = true;
      draw();
      var winner = model.more(PREDICT_A, PREDICT_B);
      if (st.predictGuess === winner) {
        showMsg({
          vi: 'Đúng rồi! Ví A là 500 cộng 100, ví B là 200 cộng 200 cộng 100 cộng 100. Cả hai đều được 600 đồng.',
          en: 'Right! Wallet A is 500 plus 100. Wallet B is 200 plus 200 plus 100 plus 100. Both make 600 dong.'
        }, true);
      } else {
        showMsg({
          vi: 'Con cộng giá trị từng tờ nhé: ví A được 600 đồng, ví B cũng được 600 đồng. Số tờ khác nhau mà tiền bằng nhau.',
          en: 'Add the value of each note: Wallet A makes 600 dong and Wallet B makes 600 dong too. Different numbers of notes, same money.'
        }, true);
      }
      ctx.done('predict-wallet');
    });

    var tabRow = h('div', { 'class': 'mn-row' }, [tabBuild, tabPredict]);
    var addRow = h('div', { 'class': 'mn-row' }, [add100, add200, add500]);
    var actRow = h('div', { 'class': 'mn-row' }, [popBtn, clearBtn, checkBuildBtn, nextTargetBtn]);
    var predictRow = h('div', { 'class': 'mn-row' }, [guessABtn, guessBBtn, guessEqBtn, countBtn]);

    function draw() {
      svg.innerHTML = renderWalletSvg(st);
      svg.setAttribute('data-total', String(model.total(st.notes)));
      svg.setAttribute('data-predict-shown', st.predictShown ? '1' : '0');
      tabBuild.setAttribute('aria-pressed', st.tab === 'build' ? 'true' : 'false');
      tabPredict.setAttribute('aria-pressed', st.tab === 'predict' ? 'true' : 'false');
      guessABtn.setAttribute('aria-pressed', st.predictGuess === 'a' ? 'true' : 'false');
      guessBBtn.setAttribute('aria-pressed', st.predictGuess === 'b' ? 'true' : 'false');
      guessEqBtn.setAttribute('aria-pressed', st.predictGuess === 'equal' ? 'true' : 'false');
      addRow.hidden = st.tab !== 'build';
      actRow.hidden = st.tab !== 'build';
      predictRow.hidden = st.tab !== 'predict';
    }

    wrap.appendChild(tabRow);
    wrap.appendChild(svg);
    wrap.appendChild(addRow);
    wrap.appendChild(actRow);
    wrap.appendChild(predictRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    showMsg({ vi: 'Chạm +100, +200 hoặc +500 để ghép đủ 700 đồng vào ví, rồi bấm Kiểm tra nhé.', en: 'Tap +100, +200 or +500 to make 700 dong in your wallet, then tap Check.' }, false);

    return { destroy: function () {} };
  }

  walletWidget.model = model;
  walletWidget.art = { noteArt: noteArt, sw: sw };
  KL.registerWidget('m2-money/wallet', walletWidget);
})(typeof window !== 'undefined' ? window : globalThis);
