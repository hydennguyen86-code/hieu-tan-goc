/* [Gemini] m2-times-parts widgets (grade 2, Toán 2 · Thừa số, tích; số bị chia, số chia, thương).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "sort": equation alongside equal-group picture; tap a term card (shuffled order, NOT matching
 * equation order) then tap the matching number; matching highlights the corresponding part of
 * the group picture! Includes Predict tab (adding one group of 5).
 * Exports KL.widgets['m2-times-parts/sort'].model (pure).
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#64748b', ROSE = '#e11d48';

  var model = {
    /** Return named parts for multiplication (×) or exact division (:, ÷). */
    parts: function (a, op, b) {
      if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) return null;
      if (Math.floor(a) !== a || Math.floor(b) !== b || a <= 0 || b <= 0) return null;
      if (op === '×' || op === '*') {
        var prod = a * b;
        return {
          op: '×',
          opEn: '×',
          result: prod,
          items: [
            { role: 'factor', value: a, vi: 'Thừa số', en: 'Factor' },
            { role: 'factor', value: b, vi: 'Thừa số', en: 'Factor' },
            { role: 'product', value: prod, vi: 'Tích', en: 'Product' }
          ]
        };
      }
      if (op === ':' || op === '÷' || op === '/') {
        if (b === 0 || a % b !== 0) return null;
        var quot = a / b;
        return {
          op: ':',
          opEn: '÷',
          result: quot,
          items: [
            { role: 'dividend', value: a, vi: 'Số bị chia', en: 'Dividend' },
            { role: 'divisor', value: b, vi: 'Số chia', en: 'Divisor' },
            { role: 'quotient', value: quot, vi: 'Thương', en: 'Quotient' }
          ]
        };
      }
      return null;
    },
    /** Adding 1 more equal group of `size` to `groups` groups increases the product by `size`. */
    addGroup: function (size, groups) {
      if (typeof size !== 'number' || typeof groups !== 'number' || !isFinite(size) || !isFinite(groups)) return null;
      if (Math.floor(size) !== size || Math.floor(groups) !== groups || size <= 0 || groups <= 0) return null;
      var before = size * groups;
      var after = size * (groups + 1);
      return { size: size, groups: groups, before: before, after: after, increase: after - before };
    },
    /** 4 rounds in ×2, ×5, ÷2, ÷5 tables; NOT strictly alternating ([×, ×, :, :]). */
    ROUNDS: [
      { id: 'r1', a: 2, op: '×', b: 4, scene: { vi: '4 đĩa, mỗi đĩa 2 quả cam', en: '4 plates, 2 oranges on each' } },
      { id: 'r2', a: 5, op: '×', b: 4, scene: { vi: '4 giỏ, mỗi giỏ 5 quả táo', en: '4 baskets, 5 apples in each' } },
      { id: 'r3', a: 20, op: ':', b: 2, scene: { vi: '20 quả chia đều vào 2 hộp', en: '20 fruits shared into 2 boxes' } },
      { id: 'r4', a: 15, op: ':', b: 5, scene: { vi: '15 quả chia đều vào 5 khay', en: '15 fruits shared into 5 trays' } }
    ],
    /** Predict tab: 5 taken 2 times, add 1 more group of 5. */
    PREDICT: { size: 5, groups: 2 }
  };

  /** Division sign: ":" for Vietnamese and "÷" for English side by side, so neither runs into the label below. */
  function divSign(x, y, size) {
    return '<g class="bi-svg"><text class="vi" x="' + (x - 10) + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + INK + '">:</text>' +
      '<text class="en" x="' + (x + 9) + '" y="' + y + '" text-anchor="middle" font-size="' + Math.round(size * 0.8) + '" font-weight="800" fill="' + INK + '">÷</text></g>';
  }

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  /** Draw equal-group picture with highlights matching which equation slots are solved. */
  function groupPicture(r, p, matched) {
    var out = '';
    if (p.op === '×') {
      // a taken b times => b groups, each of a dots
      var groups = r.b, per = r.a;
      var gw = Math.min(82, Math.floor(340 / groups) - 10);
      var totalW = groups * gw + (groups - 1) * 10;
      var x0 = Math.round((400 - totalW) / 2);
      var hlSize = matched[0];
      var hlGroups = matched[1];
      var hlAll = matched[2];
      for (var g = 0; g < groups; g++) {
        var gx = x0 + g * (gw + 10);
        var boxFill = hlAll ? '#dcfce7' : (hlGroups ? '#dbeafe' : (hlSize && g === 0 ? '#fef3c7' : '#ffffff'));
        var boxStroke = hlAll ? GREEN : (hlGroups ? BLUE : (hlSize && g === 0 ? AMBER : '#cbd5e1'));
        var boxW = (hlAll || hlGroups || (hlSize && g === 0)) ? 2.6 : 1.6;
        out += '<g class="obj-group">' +
          '<rect x="' + gx + '" y="18" width="' + gw + '" height="66" rx="10" fill="' + boxFill + '" stroke="' + boxStroke + '" stroke-width="' + boxW + '"/>';
        // Draw `per` dots neatly inside box
        var cols = per <= 2 ? per : 3;
        var rows = Math.ceil(per / cols);
        for (var d = 0; d < per; d++) {
          var col = d % cols;
          var row = Math.floor(d / cols);
          var dx = gx + (gw / (cols + 1)) * (col + 1);
          var dy = 18 + (66 / (rows + 1)) * (row + 1);
          var dotFill = hlAll ? GREEN : (hlSize && g === 0 ? AMBER : '#f97316');
          out += '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="6.5" fill="' + dotFill + '" stroke="#9a3412" stroke-width="1.4"/>';
        }
        out += '</g>';
      }
    } else {
      // Division a : b = quot => b equal boxes, each holding quot items (total a)
      var boxes = r.b, each = p.result;
      var bw = Math.min(148, Math.floor(350 / boxes) - 8);
      var totW = boxes * bw + (boxes - 1) * 8;
      var bx0 = Math.round((400 - totW) / 2);
      var hlTotal = matched[0];
      var hlDivisor = matched[1];
      var hlQuot = matched[2];
      for (var k = 0; k < boxes; k++) {
        var bx = bx0 + k * (bw + 8);
        var fill = hlTotal ? '#fef3c7' : (hlDivisor ? '#dbeafe' : (hlQuot && k === 0 ? '#dcfce7' : '#ffffff'));
        var stroke = hlDivisor ? BLUE : (hlQuot && k === 0 ? GREEN : (hlTotal ? AMBER : '#cbd5e1'));
        var sw = (hlTotal || hlDivisor || (hlQuot && k === 0)) ? 2.6 : 1.6;
        out += '<g class="obj-group">' +
          '<rect x="' + bx + '" y="18" width="' + bw + '" height="66" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
        var dCols = each <= 5 ? each : 5;
        var dRows = Math.ceil(each / dCols);
        for (var j = 0; j < each; j++) {
          var dc = j % dCols;
          var dr = Math.floor(j / dCols);
          var px = bx + (bw / (dCols + 1)) * (dc + 1);
          var py = 18 + (66 / (dRows + 1)) * (dr + 1);
          var df = hlQuot && k === 0 ? GREEN : (hlTotal ? AMBER : '#3b82f6');
          out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5.5" fill="' + df + '" stroke="#1e3a8a" stroke-width="1.2"/>';
        }
        out += '</g>';
      }
    }
    return out;
  }

  /** Draw groups of 5 for the Predict tab. */
  function predictPicture(size, groups, added) {
    var totalGroups = added ? groups + 1 : groups;
    var gw = 92;
    var totW = totalGroups * gw + (totalGroups - 1) * 14;
    var x0 = Math.round((400 - totW) / 2);
    var out = '';
    for (var g = 0; g < totalGroups; g++) {
      var gx = x0 + g * (gw + 14);
      var isNew = added && g === totalGroups - 1;
      out += '<g class="obj-group">' +
        '<rect x="' + gx + '" y="22" width="' + gw + '" height="78" rx="12" fill="' + (isNew ? '#dcfce7' : '#ffffff') + '" stroke="' + (isNew ? GREEN : '#94a3b8') + '" stroke-width="' + (isNew ? 3 : 2) + '"/>';
      var pts = [[24, 46], [46, 46], [68, 46], [35, 74], [57, 74]];
      for (var d = 0; d < size; d++) {
        out += '<circle cx="' + (gx + pts[d][0]) + '" cy="' + pts[d][1] + '" r="7" fill="' + (isNew ? GREEN : '#f97316') + '" stroke="#1e293b" stroke-width="1.4"/>';
      }
      out += '</g>';
    }
    return out;
  }

  function sort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg, T = KL.svg.t;
    KL.ui.addStyle('m2-times-parts',
      '.tp{display:flex;flex-direction:column;gap:.65rem}' +
      '.tp svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.tp-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.tp .wk-btn{min-height:56px;min-width:5rem;font-size:1rem;font-weight:800;padding:.45rem .75rem}' +
      '.tp .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.tp .wk-btn.is-done{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.tp-stat{font-size:1.02rem;font-weight:800;text-align:center;color:#334155}'
    );

    var st = {
      tab: 'sort',
      roundIdx: 0,
      selectedRole: null,
      matched: [false, false, false],
      guess: null,
      added: false
    };

    var wrap = h('div', { 'class': 'tp' });
    var stat = h('div', { 'class': 'tp-stat', 'data-role': 'tp-stat' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'tp-msg' });
    var svg = S.create(400, 225, { alt: { vi: 'Hình nhóm đều và phép tính nhân chia', en: 'Equal groups picture and equation' } });
    svg.setAttribute('data-role', 'tp-board');

    var tabSort = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-sort', onclick: function () { switchTab('sort'); } }, [bi({ vi: 'Gắn tên', en: 'Label parts' })]);
    var tabPred = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, [bi({ vi: 'Đoán trước', en: 'Predict' })]);

    // Persistent term buttons (NOT in left-to-right equation order!) so keyboard focus stays on clicked button
    // Multiplication order: [Product, Factor]; Division order: [Quotient, Dividend, Divisor]
    var ALL_TERMS = [
      { role: 'product',  op: '×', vi: 'Tích',       en: 'Product' },
      { role: 'factor',   op: '×', vi: 'Thừa số',    en: 'Factor' },
      { role: 'quotient', op: ':', vi: 'Thương',     en: 'Quotient' },
      { role: 'dividend', op: ':', vi: 'Số bị chia', en: 'Dividend' },
      { role: 'divisor',  op: ':', vi: 'Số chia',    en: 'Divisor' }
    ];
    var termBtns = {};
    var termChildren = [];
    ALL_TERMS.forEach(function (t) {
      var b = h('button', {
        'class': 'wk-btn',
        type: 'button',
        'data-role': 'term-' + t.role,
        onclick: function () { selectTerm(t); }
      }, [bi({ vi: t.vi, en: t.en })]);
      termBtns[t.role] = { btn: b, info: t };
      termChildren.push(b);
    });
    var termRow = h('div', { 'class': 'tp-row', 'data-role': 'term-row' }, termChildren);

    // Persistent slot buttons (0, 1, 2) so keyboard focus stays on clicked button
    var slotBtns = [];
    for (var s = 0; s < 3; s++) {
      (function (idx) {
        var b = h('button', {
          'class': 'wk-btn',
          type: 'button',
          'data-role': 'slot-' + idx,
          onclick: function () { tapSlot(idx); }
        }, [bi({ vi: '0', en: '0' })]);
        slotBtns.push(b);
      })(s);
    }
    var slotRow = h('div', { 'class': 'tp-row', 'data-role': 'slot-row' }, slotBtns);
    var btnNext = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-next', onclick: function () { nextRound(); } }, [bi({ vi: 'Phép tính tiếp', en: 'Next equation' })]);
    var sortControls = h('div', { 'class': 'tp', 'data-role': 'sort-controls' }, [termRow, slotRow, h('div', { 'class': 'tp-row' }, [btnNext])]);

    var g1 = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-1', onclick: function () { pickGuess(1); } }, [bi({ vi: 'Tăng 1', en: 'Up by 1' })]);
    var g5 = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-5', onclick: function () { pickGuess(5); } }, [bi({ vi: 'Tăng 5', en: 'Up by 5' })]);
    var g10 = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-10', onclick: function () { pickGuess(10); } }, [bi({ vi: 'Tăng 10', en: 'Up by 10' })]);
    var btnAdd = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-add', onclick: function () { runAdd(); } }, [bi({ vi: 'Thêm nhóm', en: 'Add group' })]);
    var predControls = h('div', { 'class': 'tp-row', 'data-role': 'pred-controls', hidden: true }, [g1, g5, g10, btnAdd]);

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function curRound() { return model.ROUNDS[st.roundIdx]; }
    function curParts() { var r = curRound(); return model.parts(r.a, r.op, r.b); }

    function updateButtons() {
      var p = curParts();
      ALL_TERMS.forEach(function (t) {
        var entry = termBtns[t.role];
        entry.btn.hidden = (t.op !== p.op);
        entry.btn.setAttribute('class', 'wk-btn' + (st.selectedRole === t.role ? ' is-on' : ''));
      });
      for (var i = 0; i < 3; i++) {
        var val = String(p.items[i].value);
        setBi(slotBtns[i], { vi: val, en: val });
        slotBtns[i].setAttribute('class', 'wk-btn' + (st.matched[i] ? ' is-done' : ''));
      }
    }

    function draw() {
      tabSort.setAttribute('class', 'wk-btn' + (st.tab === 'sort' ? ' is-on' : ''));
      tabPred.setAttribute('class', 'wk-btn' + (st.tab === 'predict' ? ' is-on' : ''));
      sortControls.hidden = st.tab !== 'sort';
      predControls.hidden = st.tab !== 'predict';

      var out = '<rect width="400" height="225" rx="16" fill="#f8fafc"/>';
      if (st.tab === 'sort') {
        var r = curRound();
        var p = curParts();
        out += groupPicture(r, p, st.matched);

        var xs = [82, 200, 318];
        out += (p.op === p.opEn ? T(141, 144, p.op, p.opEn, { size: 34, weight: 800, fill: INK }) : divSign(141, 144, 34));
        out += '<text x="259" y="144" text-anchor="middle" font-size="36" font-weight="800" fill="' + INK + '">=</text>';
        for (var i = 0; i < 3; i++) {
          var it = p.items[i];
          var ok = st.matched[i];
          out += '<rect x="' + (xs[i] - 34) + '" y="106" width="68" height="48" rx="10" fill="' + (ok ? '#dcfce7' : '#ffffff') + '" stroke="' + (ok ? GREEN : '#94a3b8') + '" stroke-width="2.8"/>';
          out += '<text x="' + xs[i] + '" y="141" text-anchor="middle" font-size="32" font-weight="800" fill="' + INK + '">' + it.value + '</text>';
          if (ok) {
            out += T(xs[i], 182, it.vi, it.en, { size: 22, weight: 800, fill: GREEN });
          }
        }
        svg.setAttribute('data-round', r.id);
        svg.setAttribute('data-matched', String(st.matched.filter(Boolean).length));
        setBi(stat, { vi: 'Phép ' + (st.roundIdx + 1) + '/4: ' + r.scene.vi, en: 'Equation ' + (st.roundIdx + 1) + '/4: ' + r.scene.en });
        updateButtons();
      } else {
        var pr = model.PREDICT;
        var res = model.addGroup(pr.size, pr.groups);
        out += predictPicture(pr.size, pr.groups, st.added);
        if (!st.added) {
          out += T(200, 142, '5 × 2 = 10', '5 × 2 = 10', { size: 34, weight: 800, fill: INK });
          out += T(200, 182, 'Thêm 1 nhóm 5 thì tăng mấy?', 'Add 1 group of 5: up by?', { size: 22, weight: 800, fill: SLATE });
        } else {
          out += T(200, 142, '5 × 3 = 15', '5 × 3 = 15', { size: 34, weight: 800, fill: GREEN });
          out += T(200, 182, 'Tích tăng thêm ' + res.increase, 'Product grows by ' + res.increase, { size: 22, weight: 800, fill: GREEN });
        }
        svg.setAttribute('data-added', st.added ? '1' : '0');
        g1.setAttribute('class', 'wk-btn' + (st.guess === 1 ? ' is-on' : ''));
        g5.setAttribute('class', 'wk-btn' + (st.guess === 5 ? ' is-on' : ''));
        g10.setAttribute('class', 'wk-btn' + (st.guess === 10 ? ' is-on' : ''));
        btnAdd.disabled = st.guess === null;
        setBi(stat, { vi: 'Thêm một nhóm 5 nữa thì tích tăng thêm mấy?', en: 'Add one more group of 5: how much does the product grow?' });
      }
      svg.innerHTML = out;
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'sort') {
        showMsg({ vi: 'Con chạm một thẻ tên gọi rồi chạm số đúng chỗ nhé.', en: 'Tap a part name, then tap the matching number.' }, true);
      } else {
        showMsg({ vi: 'Đang có 2 nhóm 5. Thêm 1 nhóm 5 nữa thì tích tăng thêm mấy? Con đoán rồi bấm Thêm nhóm nhé.', en: 'There are 2 groups of 5. Guess how much the product grows if we add 1 group of 5, then tap Add group.' }, true);
      }
    }

    function selectTerm(t) {
      st.selectedRole = t.role;
      draw();
      showMsg({ vi: 'Con chọn ' + t.vi + '. Giờ chạm vào số tương ứng nhé.', en: 'You picked ' + t.en + '. Now tap the matching number.' }, true);
    }

    function tapSlot(idx) {
      if (!st.selectedRole) {
        showMsg({ vi: 'Con chạm chọn một thẻ tên gọi trước, rồi mới chạm số nhé.', en: 'Tap a part name first, then tap a number.' }, true);
        return;
      }
      var p = curParts();
      var item = p.items[idx];
      if (item.role === st.selectedRole) {
        st.matched[idx] = true;
        var allDone = st.matched[0] && st.matched[1] && st.matched[2];
        if (allDone) {
          if (p.op === '×') ctx.done('sort-mul');
          else ctx.done('sort-div');
        }
        draw();
        if (allDone) {
          showMsg({ vi: 'Giỏi lắm! Phần hình đã sáng lên theo đúng từng tên gọi. Bấm Phép tính tiếp nhé.', en: 'Well done! The picture lit up for every part. Tap Next equation.' }, true);
        } else {
          showMsg({ vi: 'Đúng rồi! ' + item.value + ' là ' + item.vi.toLowerCase() + '. Nhìn phần hình vừa sáng lên nhé.', en: 'Right! ' + item.value + ' is the ' + item.en.toLowerCase() + '. See the picture highlight.' }, true);
        }
      } else {
        showMsg({ vi: 'Chưa khớp rồi. Con nhìn vị trí của số ' + item.value + ' và hình nhóm đều nhé.', en: 'Not a match. Check where ' + item.value + ' sits and look at the groups.' }, true);
      }
    }

    function nextRound() {
      st.roundIdx = (st.roundIdx + 1) % model.ROUNDS.length;
      st.selectedRole = null;
      st.matched = [false, false, false];
      draw();
      showMsg({ vi: 'Phép tính mới: con chọn thẻ tên gọi rồi chạm số đúng chỗ nhé.', en: 'New equation: pick a part name, then tap the matching number.' }, true);
    }

    function pickGuess(val) {
      st.guess = val;
      st.added = false;
      draw();
      showMsg({ vi: 'Con đoán tích tăng thêm ' + val + '. Giờ bấm Thêm nhóm để kiểm tra nhé.', en: 'You guessed up by ' + val + '. Now tap Add group to check.' }, true);
    }

    function runAdd() {
      if (st.guess === null) {
        showMsg({ vi: 'Con chọn một phương án đoán trước rồi bấm Thêm nhóm nhé.', en: 'Pick a guess first, then tap Add group.' }, true);
        return;
      }
      st.added = true;
      draw();
      ctx.done('predict-group');
      if (st.guess === 5) {
        showMsg({ vi: 'Đoán đúng rồi! Thêm 1 nhóm 5 thì tích từ 10 tăng lên 15, tăng thêm đúng 5.', en: 'Spot on! Adding 1 group of 5 takes the product from 10 to 15, up by 5.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa: từ 2 nhóm 5 là 10, thêm 1 nhóm 5 thành 15, nên tích tăng thêm đúng 5.', en: 'Look: from 2 groups of 5 making 10, adding 1 group of 5 makes 15, so the product grows by 5.' }, true);
      }
    }

    wrap.appendChild(h('div', { 'class': 'tp-row' }, [tabSort, tabPred]));
    wrap.appendChild(stat);
    wrap.appendChild(svg);
    wrap.appendChild(sortControls);
    wrap.appendChild(predControls);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    showMsg({ vi: 'Con chạm một thẻ tên gọi ở trên, rồi chạm số đúng chỗ ở dưới nhé.', en: 'Tap a part name above, then tap the right number below.' }, false);

    return { destroy: function () {} };
  }

  sort.model = model;
  KL.registerWidget('m2-times-parts/sort', sort);
})(typeof window !== 'undefined' ? window : globalThis);
