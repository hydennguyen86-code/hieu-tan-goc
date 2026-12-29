/* [Gemini] m2-sum-parts widgets (grade 2, Toán 2 · Số hạng, tổng; số bị trừ, số trừ, hiệu).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "labels": interactive equation part-labeller (tap a term, then tap the matching number) + Predict-swap tab.
 * Exports KL.widgets['m2-sum-parts/labels'].model (pure).
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#2563eb', GREY = '#475569', GREEN = '#15803d', AMBER = '#b45309';

  var model = {
    /** Return named parts and result for (a, op, b) within 0..100 (a >= b for '-'). */
    parts: function (a, op, b) {
      if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) return null;
      if (Math.floor(a) !== a || Math.floor(b) !== b || a < 0 || b < 0) return null;
      if (op === '+') {
        var sum = a + b;
        return {
          op: '+',
          result: sum,
          items: [
            { role: 'addend', value: a, vi: 'Số hạng', en: 'Addend' },
            { role: 'addend', value: b, vi: 'Số hạng', en: 'Addend' },
            { role: 'sum', value: sum, vi: 'Tổng', en: 'Sum' }
          ]
        };
      }
      if (op === '-' || op === '−') {
        if (a < b) return null;
        var diff = a - b;
        return {
          op: '−',
          result: diff,
          items: [
            { role: 'minuend', value: a, vi: 'Số bị trừ', en: 'Minuend' },
            { role: 'subtrahend', value: b, vi: 'Số trừ', en: 'Subtrahend' },
            { role: 'difference', value: diff, vi: 'Hiệu', en: 'Difference' }
          ]
        };
      }
      return null;
    },
    /** Swapping two addends keeps the sum unchanged. */
    swapSum: function (a, b) {
      if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) return null;
      var left = a + b;
      var right = b + a;
      return { a: a, b: b, left: left, right: right, same: left === right };
    },
    /** Non-alternating 4 rounds: +, +, −, − (all within 100, no regrouping). */
    ROUNDS: [
      { id: 'r1', a: 21, op: '+', b: 14, scene: { vi: 'Gộp hai rổ táo', en: 'Join two apple baskets' } },
      { id: 'r2', a: 12, op: '+', b: 36, scene: { vi: 'Gộp hai bó que tính', en: 'Join two stick bundles' } },
      { id: 'r3', a: 49, op: '−', b: 13, scene: { vi: 'Bớt một phần từ rổ quả', en: 'Take a part from the basket' } },
      { id: 'r4', a: 68, op: '−', b: 25, scene: { vi: 'Bớt một phần từ bó que', en: 'Take a part from the sticks' } }
    ],
    PREDICT: { a: 23, b: 15 }
  };

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  function basketIcon(cx, cy, n, stroke) {
    return '<path d="M' + (cx - 34) + ',' + (cy - 10) + ' L' + (cx - 26) + ',' + (cy + 24) + ' H' + (cx + 26) + ' L' + (cx + 34) + ',' + (cy - 10) + ' Z" fill="#fef3c7" stroke="' + stroke + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<line x1="' + (cx - 38) + '" y1="' + (cy - 10) + '" x2="' + (cx + 38) + '" y2="' + (cy - 10) + '" stroke="' + stroke + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + n + '</text>';
  }

  function labels(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg, T = KL.svg.t;
    KL.ui.addStyle('m2-sum-parts',
      '.sp{display:flex;flex-direction:column;gap:.65rem}' +
      '.sp svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.sp-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.sp .wk-btn{min-height:56px;min-width:5.5rem;font-size:1.02rem;font-weight:800;padding:.45rem .8rem}' +
      '.sp .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.sp .wk-btn.is-done{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.sp-stat{font-size:1.05rem;font-weight:800;text-align:center;color:#334155}'
    );

    var st = {
      tab: 'label',
      roundIdx: 0,
      selectedRole: null,
      matched: [false, false, false],
      solvedAdd: false,
      solvedSub: false,
      guess: null,
      swapped: false
    };

    var wrap = h('div', { 'class': 'sp' });
    var stat = h('div', { 'class': 'sp-stat', 'data-role': 'sp-stat' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'sp-msg' });
    var svg = S.create(400, 215, { alt: { vi: 'Hình minh hoạ phép tính và các thành phần', en: 'Equation parts illustration' } });
    svg.setAttribute('data-role', 'sp-board');

    var tabLabel = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-label', onclick: function () { switchTab('label'); } }, [bi({ vi: 'Gắn tên', en: 'Label parts' })]);
    var tabPred = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, [bi({ vi: 'Đoán trước', en: 'Predict' })]);

    var termRow = h('div', { 'class': 'sp-row', 'data-role': 'term-row' });
    var slotRow = h('div', { 'class': 'sp-row', 'data-role': 'slot-row' });
    var btnNext = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-next', onclick: function () { nextRound(); } }, [bi({ vi: 'Phép tính tiếp', en: 'Next equation' })]);
    var labelControls = h('div', { 'class': 'sp', 'data-role': 'label-controls' }, [termRow, slotRow, h('div', { 'class': 'sp-row' }, [btnNext])]);

    var gBig = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-bigger', onclick: function () { pickGuess('bigger'); } }, [bi({ vi: 'Lớn lên', en: 'Gets bigger' })]);
    var gSmall = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-smaller', onclick: function () { pickGuess('smaller'); } }, [bi({ vi: 'Bé đi', en: 'Gets smaller' })]);
    var gSame = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-same', onclick: function () { pickGuess('same'); } }, [bi({ vi: 'Giữ nguyên', en: 'Stays the same' })]);
    var btnSwap = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-swap', onclick: function () { runSwap(); } }, [bi({ vi: 'Đổi chỗ', en: 'Swap' })]);
    var predControls = h('div', { 'class': 'sp-row', 'data-role': 'pred-controls', hidden: true }, [gBig, gSmall, gSame, btnSwap]);

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function curRound() { return model.ROUNDS[st.roundIdx]; }
    function curParts() { var r = curRound(); return model.parts(r.a, r.op, r.b); }

    function rebuildButtons() {
      // the buttons are redrawn after each tap: keep the keyboard focus where it was
      var at = root.document && root.document.activeElement, role = at && at.getAttribute && at.getAttribute('data-role');
      var keep = /^(term|slot)-/.test(role || '') ? role : null;
      KL.ui.clear(termRow);
      KL.ui.clear(slotRow);
      var p = curParts();
      var roles = p.op === '+'
        ? [{ role: 'sum', vi: 'Tổng', en: 'Sum' }, { role: 'addend', vi: 'Số hạng', en: 'Addend' }]
        : [{ role: 'difference', vi: 'Hiệu', en: 'Difference' }, { role: 'minuend', vi: 'Số bị trừ', en: 'Minuend' }, { role: 'subtrahend', vi: 'Số trừ', en: 'Subtrahend' }];   // not in the order of the numbers

      roles.forEach(function (t) {
        var b = h('button', {
          'class': 'wk-btn' + (st.selectedRole === t.role ? ' is-on' : ''),
          type: 'button',
          'data-role': 'term-' + t.role,
          onclick: function () { selectTerm(t); }
        }, [bi({ vi: t.vi, en: t.en })]);
        termRow.appendChild(b);
      });

      p.items.forEach(function (it, idx) {
        var b = h('button', {
          'class': 'wk-btn' + (st.matched[idx] ? ' is-done' : ''),
          type: 'button',
          'data-role': 'slot-' + idx,
          onclick: function () { tapSlot(idx); }
        }, [bi({ vi: String(it.value), en: String(it.value) })]);
        slotRow.appendChild(b);
      });
      var again = keep && wrap.querySelector('[data-role="' + keep + '"]');
      if (again && again.focus) again.focus();
    }

    function draw() {
      tabLabel.setAttribute('class', 'wk-btn' + (st.tab === 'label' ? ' is-on' : ''));
      tabPred.setAttribute('class', 'wk-btn' + (st.tab === 'predict' ? ' is-on' : ''));
      labelControls.hidden = st.tab !== 'label';
      predControls.hidden = st.tab !== 'predict';

      var out = '<rect width="400" height="215" rx="16" fill="#f8fafc"/>';
      if (st.tab === 'label') {
        var r = curRound();
        var p = curParts();
        // Visual action row
        out += basketIcon(94, 52, r.a, AMBER);
        if (p.op === '+') {
          out += '<text x="160" y="64" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">+</text>';
          out += basketIcon(226, 52, r.b, AMBER);
          out += '<text x="292" y="64" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>';
          out += '<rect x="316" y="28" width="64" height="48" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
          out += '<text x="348" y="62" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">' + p.result + '</text>';
        } else {
          out += '<text x="160" y="64" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">−</text>';
          out += basketIcon(224, 52, r.b, GREY);
          out += '<text x="292" y="64" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>';
          out += '<rect x="316" y="28" width="64" height="48" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
          out += '<text x="348" y="62" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">' + p.result + '</text>';
        }

        // Equation boxes with matched labels underneath
        var xs = [84, 200, 316];
        out += '<text x="142" y="138" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">' + p.op + '</text>';
        out += '<text x="258" y="138" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">=</text>';
        for (var i = 0; i < 3; i++) {
          var it = p.items[i];
          var ok = st.matched[i];
          out += '<rect x="' + (xs[i] - 34) + '" y="102" width="68" height="46" rx="10" fill="' + (ok ? '#dcfce7' : '#ffffff') + '" stroke="' + (ok ? GREEN : '#94a3b8') + '" stroke-width="2.8"/>';
          out += '<text x="' + xs[i] + '" y="135" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">' + it.value + '</text>';
          if (ok) {
            out += T(xs[i], 174, it.vi, it.en, { size: 22, weight: 800, fill: GREEN });
          }
        }
        svg.setAttribute('data-round', r.id);
        svg.setAttribute('data-matched', String(st.matched.filter(Boolean).length));
        setBi(stat, { vi: 'Phép ' + (st.roundIdx + 1) + '/4: ' + r.scene.vi, en: 'Equation ' + (st.roundIdx + 1) + '/4: ' + r.scene.en });
        rebuildButtons();
      } else {
        var pr = model.PREDICT;
        var sw = model.swapSum(pr.a, pr.b);
        if (!st.swapped) {
          out += basketIcon(100, 62, pr.a, AMBER);
          out += '<text x="166" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">+</text>';
          out += basketIcon(232, 62, pr.b, AMBER);
          out += '<text x="298" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>';
          out += '<text x="348" y="74" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">' + sw.left + '</text>';
          out += T(200, 148, 'Đổi thành: ' + pr.b + ' + ' + pr.a, 'Swap to: ' + pr.b + ' + ' + pr.a, { size: 26, weight: 800, fill: GREY });
        } else {
          out += basketIcon(100, 62, pr.b, AMBER);
          out += '<text x="166" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">+</text>';
          out += basketIcon(232, 62, pr.a, AMBER);
          out += '<text x="298" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="' + INK + '">=</text>';
          out += '<text x="348" y="74" text-anchor="middle" font-size="36" font-weight="800" fill="' + GREEN + '">' + sw.right + '</text>';
          out += T(200, 148, 'Tổng giữ nguyên: ' + sw.right, 'Sum stays the same: ' + sw.right, { size: 26, weight: 800, fill: GREEN });
        }
        svg.setAttribute('data-swapped', st.swapped ? '1' : '0');
        gBig.setAttribute('class', 'wk-btn' + (st.guess === 'bigger' ? ' is-on' : ''));
        gSmall.setAttribute('class', 'wk-btn' + (st.guess === 'smaller' ? ' is-on' : ''));
        gSame.setAttribute('class', 'wk-btn' + (st.guess === 'same' ? ' is-on' : ''));
        btnSwap.disabled = st.guess === null;
        setBi(stat, { vi: 'Đổi chỗ 23 và 15: tổng lớn lên, bé đi hay giữ nguyên?', en: 'Swap 23 and 15: does the sum get bigger, smaller, or stay the same?' });
      }
      svg.innerHTML = out;
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'label') {
        showMsg({ vi: 'Con chạm một tên gọi ở hàng trên, rồi chạm số khớp ở hàng dưới nhé.', en: 'Tap a part name on the top row, then tap the matching number below.' }, true);
      } else {
        showMsg({ vi: 'Đổi chỗ hai số hạng thì tổng ra sao? Con đoán rồi bấm Đổi chỗ nhé.', en: 'What happens to the sum when you swap the addends? Guess, then tap Swap.' }, true);
      }
    }

    function selectTerm(t) {
      st.selectedRole = t.role;
      draw();
      showMsg({ vi: 'Con đã chọn ' + t.vi + '. Giờ chạm vào số tương ứng nhé.', en: 'You picked ' + t.en + '. Now tap the matching number.' }, true);
    }

    function tapSlot(idx) {
      if (!st.selectedRole) {
        showMsg({ vi: 'Con chạm chọn một tên gọi trước, rồi mới chạm vào số nhé.', en: 'Tap a part name first, then tap a number.' }, true);
        return;
      }
      var p = curParts();
      var item = p.items[idx];
      if (item.role === st.selectedRole) {
        st.matched[idx] = true;
        var allDone = st.matched[0] && st.matched[1] && st.matched[2];
        if (allDone) {
          if (p.op === '+') { st.solvedAdd = true; ctx.done('label-add'); }
          else { st.solvedSub = true; ctx.done('label-sub'); }
        }
        draw();
        if (allDone) {
          showMsg({ vi: 'Giỏi lắm! Con đã gắn đúng hết tên cho phép tính này. Bấm Phép tính tiếp nhé.', en: 'Well done! You labelled every part of this equation. Tap Next equation.' }, true);
        } else {
          showMsg({ vi: 'Đúng rồi! ' + item.value + ' là ' + item.vi.toLowerCase() + '. Con gắn tiếp phần còn lại nhé.', en: 'Right! ' + item.value + ' is the ' + item.en.toLowerCase() + '. Label the rest.' }, true);
        }
      } else {
        showMsg({ vi: 'Chưa khớp rồi. Con xem ' + item.value + ' là phần nào trong phép tính nhé.', en: 'Not a match. Check which part ' + item.value + ' plays in the equation.' }, true);
      }
    }

    function nextRound() {
      st.roundIdx = (st.roundIdx + 1) % model.ROUNDS.length;
      st.selectedRole = null;
      st.matched = [false, false, false];
      draw();
      showMsg({ vi: 'Phép tính mới: con chọn tên gọi rồi chạm số đúng chỗ nhé.', en: 'New equation: pick a part name, then tap the right number.' }, true);
    }

    function pickGuess(g) {
      st.guess = g;
      st.swapped = false;
      draw();
      var txt = g === 'bigger' ? { vi: 'Con đoán tổng lớn lên. Giờ bấm Đổi chỗ để xem nhé.', en: 'You guessed bigger. Now tap Swap to see.' }
        : g === 'smaller' ? { vi: 'Con đoán tổng bé đi. Giờ bấm Đổi chỗ để xem nhé.', en: 'You guessed smaller. Now tap Swap to see.' }
        : { vi: 'Con đoán tổng giữ nguyên. Giờ bấm Đổi chỗ để xem nhé.', en: 'You guessed stays the same. Now tap Swap to see.' };
      showMsg(txt, true);
    }

    function runSwap() {
      if (st.guess === null) {
        showMsg({ vi: 'Con chọn một phương án đoán trước rồi bấm Đổi chỗ nhé.', en: 'Pick a guess first, then tap Swap.' }, true);
        return;
      }
      st.swapped = true;
      draw();
      ctx.done('predict-swap');
      if (st.guess === 'same') {
        showMsg({ vi: 'Đoán đúng rồi! Đổi chỗ 23 và 15 thì tổng vẫn là 38, giữ nguyên.', en: 'Spot on! Swapping 23 and 15 still gives 38, the same sum.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa: đổi 23 cộng 15 thành 15 cộng 23, tổng vẫn bằng 38, không đổi.', en: 'Look: swapping 23 plus 15 to 15 plus 23 still gives 38, no change.' }, true);
      }
    }

    wrap.appendChild(h('div', { 'class': 'sp-row' }, [tabLabel, tabPred]));
    wrap.appendChild(stat);
    wrap.appendChild(svg);
    wrap.appendChild(labelControls);
    wrap.appendChild(predControls);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    showMsg({ vi: 'Con chạm một tên gọi ở trên, rồi chạm vào số tương ứng ở dưới nhé.', en: 'Tap a part name above, then tap the matching number below.' }, false);

    return { destroy: function () {} };
  }

  labels.model = model;
  KL.registerWidget('m2-sum-parts/labels', labels);
})(typeof window !== 'undefined' ? window : globalThis);
