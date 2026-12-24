/* Widget: m4-flag-gaps/bunting-string
 * Dây cờ ngày hội (Toán 4 × Thủ công): bề rộng cờ, khoảng hở giữa hai cờ và hai đầu dây buộc.
 * 4 chặng khóa bước: Dự đoán -> Thử (gồm cả 5 cờ và 1 cờ) -> Giải thích -> Tự giải.
 * Chỉ dùng API thật của app (KL.i18n.node, ctx.done).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(21, opt.size || 21);
    var fill = opt.fill || '#0f172a';
    var weight = opt.weight || '700';
    var anchor = opt.anchor || 'middle';
    var a = ' x="' + x + '" text-anchor="' + anchor + '" fill="' + fill + '" font-weight="' + weight + '"';
    if (!en || en === vi) {
      return '<text' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + fs + '">' + esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + gap) + '" font-size="' + enFs + '">' + esc(en) + '</text></g>';
  }

  function stringLength(nFlags, flagW, gapW, endMargin) {
    var n = Math.max(1, Math.round(nFlags));
    var gaps = n - 1;
    var flagsTotal = n * flagW;
    var gapsTotal = gaps * gapW;
    var endsTotal = 2 * endMargin;
    var total = flagsTotal + gapsTotal + endsTotal;
    return {
      nFlags: n,
      gaps: gaps,
      flagsTotal: flagsTotal,
      gapsTotal: gapsTotal,
      endsTotal: endsTotal,
      total: total
    };
  }

  function fitCheck(totalNeeded, availableRope) {
    var diff = availableRope - totalNeeded;
    return {
      diff: diff,
      status: diff > 0 ? 'enough' : (diff === 0 ? 'exact' : 'short')
    };
  }

  KL.models = KL.models || {};
  KL.models['m4-flag-gaps/bunting-string'] = {
    stringLength: stringLength,
    fitCheck: fitCheck
  };

  function setBi(el, vi, en) {
    el.innerHTML = '';
    el.appendChild(KL.i18n.node({ vi: vi, en: en }));
  }

  function setVisible(el, vis) {
    el.hidden = !vis;
    el.setAttribute('aria-hidden', vis ? 'false' : 'true');
    el.style.display = vis ? '' : 'none';
  }

  function renderBuntingSvg(nFlags, gapW, availRope) {
    var flagW = 15, endM = 10;
    var cur = stringLength(nFlags, flagW, gapW, endM);
    var ref = stringLength(3, 15, 5, 10); // 75 cm
    var fit = fitCheck(cur.total, availRope);
    var scale = 2.5; // 140 cm -> 350 px (x = 24..374)
    function xOf(cm) { return +(24 + cm * scale).toFixed(1); }

    var xAvail = xOf(availRope); // 274
    var xRef = xOf(ref.total);   // 211.5
    var xCur = xOf(cur.total);
    var ropeColor = fit.status === 'short' ? '#dc2626' : '#0284c7';

    // Draw hanging triangular flags to exact scale
    var flagsSvg = [];
    var pos = endM;
    for (var i = 0; i < cur.nFlags; i++) {
      var fx1 = xOf(pos);
      var fx2 = xOf(pos + flagW);
      var fmid = +((fx1 + fx2) / 2).toFixed(1);
      flagsSvg.push('<polygon class="flag" points="' + fx1 + ',134 ' + fx2 + ',134 ' + fmid + ',174" fill="' + (i % 2 === 0 ? '#0ea5e9' : '#f59e0b') + '" stroke="#0f172a" stroke-width="1.5"/>');
      pos += flagW;
      if (i < cur.nFlags - 1) {
        var gx2 = xOf(pos + gapW);
        flagsSvg.push('<line class="gap" x1="' + fx2 + '" y1="146" x2="' + gx2 + '" y2="146" stroke="#15803d" stroke-width="3" stroke-dasharray="3,2"/>');
        pos += gapW;
      }
    }

    var overflowSvg = fit.status === 'short'
      ? '<line x1="' + xAvail + '" y1="134" x2="' + xCur + '" y2="134" stroke="#dc2626" stroke-width="6"/>'
      : '';

    var statusVi = fit.status === 'short'
      ? ('Cần ' + cur.total + ' cm (thiếu ' + Math.abs(fit.diff) + ' cm)')
      : (fit.status === 'exact'
        ? ('Cần ' + cur.total + ' cm (vừa khít)')
        : ('Cần ' + cur.total + ' cm (dư ' + fit.diff + ' cm)'));
    var statusEn = fit.status === 'short'
      ? ('Need ' + cur.total + ' cm (short ' + Math.abs(fit.diff) + ' cm)')
      : (fit.status === 'exact'
        ? ('Need ' + cur.total + ' cm (exact fit)')
        : ('Need ' + cur.total + ' cm (' + fit.diff + ' cm spare)'));

    return [
      '<svg viewBox="0 0 400 308" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ chiều dài dây cờ ngày hội">',
      '<rect x="4" y="4" width="392" height="300" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 30, nFlags + ' cờ, ' + cur.gaps + ' khoảng hở (' + gapW + ' cm)', nFlags + (nFlags === 1 ? ' flag, ' : ' flags, ') + cur.gaps + ' gaps (' + gapW + ' cm)', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      // Reference baseline marker (75 cm)
      '<line x1="' + xRef + '" y1="86" x2="' + xRef + '" y2="188" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3"/>',
      T(xRef - 8, 86, 'Gốc 75', 'Base 75', { size: 21, anchor: 'end', fill: '#475569', weight: '600' }),
      // Available rope marker (100 cm)
      '<line x1="' + xAvail + '" y1="86" x2="' + xAvail + '" y2="196" stroke="#15803d" stroke-width="2.5" stroke-dasharray="5,3"/>',
      T(xAvail + 8, 86, 'Dây 100', 'Rope 100', { size: 21, anchor: 'start', fill: '#15803d', weight: '700' }),
      // Rope line
      '<line x1="24" y1="134" x2="' + xCur + '" y2="134" stroke="' + ropeColor + '" stroke-width="4"/>',
      overflowSvg,
      '<circle cx="24" cy="134" r="5" fill="#0f172a"/>',
      '<circle cx="' + xCur + '" cy="134" r="5" fill="' + ropeColor + '"/>',
      flagsSvg.join(''),
      T(200, 222, statusVi, statusEn, { size: 21, anchor: 'middle', fill: ropeColor, weight: '700' }),
      T(200, 270, 'Mỗi cờ 15 cm, hai đầu 20 cm', 'Each flag 15 cm, ends 20 cm', { size: 21, anchor: 'middle', fill: '#334155', weight: '600' }),
      '</svg>'
    ].join('');
  }

  KL.models['m4-flag-gaps/bunting-string'].renderBuntingSvg = renderBuntingSvg;

  KL.registerWidget('m4-flag-gaps/bunting-string', function (el, ctx) {
    var AVAIL = 100;
    var state = {
      stage: 1,
      prediction: null,
      nFlags: 3,
      gapW: 5,
      tried5: false,
      tried1: false,
      explained: false,
      solved: false,
      done: {}
    };

    var wrap = document.createElement('div');
    wrap.className = 'w-bunting-string';
    el.innerHTML = '';
    el.appendChild(wrap);

    function markDone(id) {
      if (state.done[id]) return;
      state.done[id] = true;
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    // --- Stage 1: Predict ---
    var s1 = document.createElement('section');
    s1.className = 'w-stage w-stage-1';
    var s1Title = document.createElement('p');
    s1Title.className = 'w-stage-title';
    setBi(s1Title,
      'Chặng 1 — Dự đoán: Mẫu gốc có 3 cờ (mỗi cờ 15 cm, hở 5 cm, chừa mỗi đầu 10 cm) hết 75 cm dây. Nếu tăng lên 5 cờ (giữ nguyên các số kia), dây 100 cm có đủ không?',
      'Stage 1 — Predict: The base has 3 flags (15 cm wide, 5 cm gap, 10 cm each end) using 75 cm. If you raise it to 5 flags (keeping other values fixed), is a 100 cm rope enough?');
    s1.appendChild(s1Title);

    var predRow = document.createElement('div');
    predRow.className = 'w-btn-row';
    var predOpts = [
      { id: 'enough', vi: 'Đủ và còn dư dây', en: 'Enough with spare rope' },
      { id: 'exact', vi: 'Vừa khít đúng 100 cm', en: 'Exact fit at 100 cm' },
      { id: 'short', vi: 'Không đủ, bị thiếu dây', en: 'Not enough, rope is short' }
    ];
    var predNote = document.createElement('p');
    predNote.className = 'w-feedback';
    predOpts.forEach(function (po) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-btn';
      btn.setAttribute('data-pred', po.id);
      setBi(btn, po.vi, po.en);
      btn.addEventListener('click', function () {
        state.prediction = po.id;
        Array.prototype.forEach.call(predRow.querySelectorAll('button'), function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        setBi(predNote,
          'Đã ghi nhận dự đoán của con! Hãy xuống Chặng 2 thử cả 5 cờ và 1 cờ để kiểm chứng nhé.',
          'Prediction recorded! Try both 5 flags and 1 flag in Stage 2 to check.');
        if (state.stage < 2) state.stage = 2;
        markDone('predict');
        sync();
      });
      predRow.appendChild(btn);
    });
    s1.appendChild(predRow);
    s1.appendChild(predNote);
    wrap.appendChild(s1);

    // --- Stage 2: Try ---
    var s2 = document.createElement('section');
    s2.className = 'w-stage w-stage-2';
    var s2Title = document.createElement('p');
    s2Title.className = 'w-stage-title';
    setBi(s2Title,
      'Chặng 2 — Thử nghiệm: Đổi số cờ hoặc khoảng hở rồi so với mẫu gốc 75 cm và dây 100 cm. Con thử cả "5 cờ" và "1 cờ".',
      'Stage 2 — Experiment: Change flag count or gap and compare with base 75 cm and 100 cm rope. Try both "5 flags" and "1 flag".');
    s2.appendChild(s2Title);

    var svgBox = document.createElement('div');
    svgBox.className = 'w-svg-box';
    s2.appendChild(svgBox);

    var flagRow = document.createElement('div');
    flagRow.className = 'w-btn-row';
    [1, 3, 4, 5].forEach(function (n) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-btn';
      btn.setAttribute('data-n', String(n));
      setBi(btn, n + ' cờ', n + (n === 1 ? ' flag' : ' flags'));
      btn.addEventListener('click', function () {
        if (state.stage < 2) return;
        state.nFlags = n;
        if (n === 5) state.tried5 = true;
        if (n === 1) state.tried1 = true;
        if (state.tried5 && state.tried1) {
          if (state.stage < 3) state.stage = 3;
          markDone('try');
        }
        sync();
      });
      flagRow.appendChild(btn);
    });
    s2.appendChild(flagRow);

    var gapRow = document.createElement('div');
    gapRow.className = 'w-btn-row';
    [5, 10].forEach(function (g) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-btn';
      btn.setAttribute('data-g', String(g));
      setBi(btn, 'Hở ' + g + ' cm', 'Gap ' + g + ' cm');
      btn.addEventListener('click', function () {
        if (state.stage < 2) return;
        state.gapW = g;
        sync();
      });
      gapRow.appendChild(btn);
    });
    s2.appendChild(gapRow);

    var readout = document.createElement('p');
    readout.className = 'w-readout';
    s2.appendChild(readout);

    var s2Hint = document.createElement('p');
    s2Hint.className = 'w-feedback';
    s2.appendChild(s2Hint);
    wrap.appendChild(s2);

    // --- Stage 3: Explain ---
    var s3 = document.createElement('section');
    s3.className = 'w-stage w-stage-3';
    var s3Title = document.createElement('p');
    s3Title.className = 'w-stage-title';
    setBi(s3Title,
      'Chặng 3 — Giải thích: Vì sao 5 lá cờ chỉ có 4 khoảng hở bên trong, còn 1 lá cờ có 0 khoảng hở?',
      'Stage 3 — Explain: Why do 5 flags have only 4 internal gaps, and 1 flag has 0 gaps?');
    s3.appendChild(s3Title);

    var expRow = document.createElement('div');
    expRow.className = 'w-btn-row';
    var expFb = document.createElement('p');
    expFb.className = 'w-feedback';
    var expOpts = [
      { id: 'n_minus_1', ok: true, vi: 'Khoảng hở nằm giữa hai cờ kề nhau nên số khoảng hở kém số cờ 1 đơn vị', en: 'Each gap sits between two adjacent flags, so there is 1 fewer gap than flags' },
      { id: 'equal_n', ok: false, vi: 'Số khoảng hở luôn bằng đúng số cờ nên 1 cờ vẫn có 1 khoảng hở', en: 'Gap count always equals flag count, so 1 flag still has 1 gap' },
      { id: 'ends_only', ok: false, vi: 'Khoảng hở chỉ tính ở hai đầu dây nên không đổi khi thêm cờ', en: 'Gaps only sit at the two rope ends, so adding flags never adds gaps' }
    ];
    expOpts.forEach(function (eo) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-btn';
      btn.setAttribute('data-exp', eo.id);
      setBi(btn, eo.vi, eo.en);
      btn.addEventListener('click', function () {
        if (state.stage < 3) return;
        Array.prototype.forEach.call(expRow.querySelectorAll('button'), function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (eo.ok) {
          state.explained = true;
          if (state.stage < 4) state.stage = 4;
          setBi(expFb,
            'Chính xác! Vì khoảng hở nằm giữa hai lá cờ kề nhau nên 5 cờ có 4 khoảng hở (115 cm, thiếu 15 cm), còn 1 cờ có 0 khoảng hở (35 cm).',
            'Exact! Each gap sits between two neighbouring flags, so 5 flags have 4 gaps (115 cm, 15 cm short) and 1 flag has 0 gaps (35 cm).');
          markDone('explain');
        } else {
          setBi(expFb,
            'Chưa đúng: con hãy nhìn lại Chặng 2 khi chọn 1 cờ (0 khoảng hở) và 5 cờ (4 khoảng hở).',
            'Not quite: check Stage 2 for 1 flag (0 gaps) and 5 flags (4 gaps).');
        }
        sync();
      });
      expRow.appendChild(btn);
    });
    s3.appendChild(expRow);
    s3.appendChild(expFb);
    wrap.appendChild(s3);

    // --- Stage 4: Solve new situation ---
    var s4 = document.createElement('section');
    s4.className = 'w-stage w-stage-4';
    var s4Title = document.createElement('p');
    s4Title.className = 'w-stage-title';
    setBi(s4Title,
      'Chặng 4 — Tự giải: Dây mới dài 120 cm. Mỗi cờ rộng 16 cm, hở giữa hai cờ 6 cm, chừa mỗi đầu 12 cm. Treo 5 cờ cần mấy cm dây và dây 120 cm đủ hay thiếu?',
      'Stage 4 — Solve: A new rope is 120 cm long. Each flag is 16 cm wide, gap is 6 cm, and each end leaves 12 cm. How much rope do 5 flags need, and is 120 cm enough?');
    s4.appendChild(s4Title);

    var solveRow = document.createElement('div');
    solveRow.className = 'w-btn-row';
    var solveFb = document.createElement('p');
    solveFb.className = 'w-feedback';
    var solveOpts = [
      { id: '128_short', ok: true, vi: 'Cần 128 cm → thiếu 8 cm', en: 'Need 128 cm → short 8 cm' },
      { id: '134_short', ok: false, vi: 'Cần 134 cm → thiếu 14 cm', en: 'Need 134 cm → short 14 cm' },
      { id: '116_enough', ok: false, vi: 'Cần 116 cm → dư 4 cm', en: 'Need 116 cm → 4 cm spare' }
    ];
    solveOpts.forEach(function (so) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-btn';
      btn.setAttribute('data-solve', so.id);
      setBi(btn, so.vi, so.en);
      btn.addEventListener('click', function () {
        if (state.stage < 4) return;
        Array.prototype.forEach.call(solveRow.querySelectorAll('button'), function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (so.ok) {
          state.solved = true;
          setBi(solveFb,
            'Tuyệt vời! 5 cờ có 4 khoảng hở: 5 × 16 + 4 × 6 + 2 × 12 = 80 + 24 + 24 = 128 cm, nên dây 120 cm bị thiếu 8 cm.',
            'Great! 5 flags have 4 gaps: 5 × 16 + 4 × 6 + 2 × 12 = 80 + 24 + 24 = 128 cm, so 120 cm is 8 cm short.');
          markDone('solve');
        } else {
          setBi(solveFb,
            'Chưa đúng: con tính lại đủ 3 phần gồm 5 lá cờ, 4 khoảng hở ở giữa và 2 đầu dây buộc nhé.',
            'Not quite: recheck all 3 parts — 5 flags, 4 internal gaps, and 2 tie-off ends.');
        }
      });
      solveRow.appendChild(btn);
    });
    s4.appendChild(solveRow);
    s4.appendChild(solveFb);
    wrap.appendChild(s4);

    function sync() {
      setVisible(s1, true);
      setVisible(s2, state.stage >= 2);
      setVisible(s3, state.stage >= 3);
      setVisible(s4, state.stage >= 4);

      svgBox.innerHTML = renderBuntingSvg(state.nFlags, state.gapW, AVAIL);
      Array.prototype.forEach.call(flagRow.querySelectorAll('button'), function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-n')) === state.nFlags);
      });
      Array.prototype.forEach.call(gapRow.querySelectorAll('button'), function (b) {
        b.classList.toggle('is-active', Number(b.getAttribute('data-g')) === state.gapW);
      });

      var cur = stringLength(state.nFlags, 15, state.gapW, 10);
      var fit = fitCheck(cur.total, AVAIL);
      var cmpVi = fit.status === 'short' ? ('thiếu ' + Math.abs(fit.diff) + ' cm') : ('dư ' + fit.diff + ' cm');
      var cmpEn = fit.status === 'short' ? ('short ' + Math.abs(fit.diff) + ' cm') : (fit.diff + ' cm spare');
      setBi(readout,
        'Ba phần: ' + cur.nFlags + '×15 + ' + cur.gaps + '×' + state.gapW + ' + 2×10 = ' + cur.total + ' cm (so với dây 100 cm: ' + cmpVi + ').',
        'Three parts: ' + cur.nFlags + '×15 + ' + cur.gaps + '×' + state.gapW + ' + 2×10 = ' + cur.total + ' cm (vs 100 cm rope: ' + cmpEn + ').');

      if (!state.tried5) {
        setBi(s2Hint, 'Con hãy bấm "5 cờ" để đối chiếu với dự đoán của mình.', 'Click "5 flags" to compare with your prediction.');
      } else if (!state.tried1) {
        setBi(s2Hint, 'Đã thử 5 cờ! Con bấm thêm "1 cờ" để thấy số khoảng hở bằng 0 rồi mở Chặng 3.', 'Tried 5 flags! Now click "1 flag" to see 0 gaps and unlock Stage 3.');
      } else {
        setBi(s2Hint, 'Đã thử cả 5 cờ và 1 cờ! Con có thể đổi khoảng hở 10 cm hoặc sang Chặng 3.', 'Tried both 5 flags and 1 flag! You can test a 10 cm gap or move to Stage 3.');
      }
    }

    sync();
  });
})(typeof window !== 'undefined' ? window : globalThis);
