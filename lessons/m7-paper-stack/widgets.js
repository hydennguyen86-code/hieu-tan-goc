/* Widget: m7-paper-stack/stack-gauge
 * Xưởng sách mini (Toán 7 × Đo lường):
 *   Giữ mẫu gốc (50 tờ không bìa = 5,0 mm, 0,10 mm/tờ) song song với chồng thử trên thước mm đúng đơn vị.
 *   Chặng 1 (Dự đoán): đoán độ dày khi tăng gấp đôi số tờ (50 -> 100) kèm thêm 2 bìa cứng tổng 4,0 mm.
 *   Chặng 2 (Thử): đổi số tờ (50 / 100 / 200) và bật/tắt 2 bìa cứng cố định (4,0 mm), so H và thương H/n.
 *   Chặng 3 (Giải thích): vì sao thêm 2 bìa cố định làm H không tỉ lệ thuận với n.
 *   Chặng 4 (Tự giải câu mới): sách 80 tờ + 2 bìa (3,0 mm) đo 11,0 mm -> độ dày 1 tờ = 0,10 mm.
 * Luật 78: dùng KL.i18n.node; Luật 81: chỉ dùng ctx.done.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function stackThickness(sheets, sheetMm, coverTotalMm) {
    var n = Math.max(1, Math.round(sheets));
    var t = Number(sheetMm);
    var c = Number(coverTotalMm || 0);
    var total = +(n * t + c).toFixed(4);
    var ratio = +(total / n).toFixed(4);
    return {
      sheets: n,
      sheetMm: t,
      coverTotalMm: c,
      totalMm: total,
      ratioPerSheet: ratio,
      isProportional: c === 0
    };
  }

  function estimatePerSheet(totalMm, sheets, coverTotalMm) {
    return +((Number(totalMm) - Number(coverTotalMm || 0)) / Number(sheets)).toFixed(4);
  }

  function diffEstimate(h1, n1, h2, n2) {
    return +((Number(h2) - Number(h1)) / (Number(n2) - Number(n1))).toFixed(4);
  }

  KL.models = KL.models || {};
  KL.models['m7-paper-stack/stack-gauge'] = {
    stackThickness: stackThickness,
    estimatePerSheet: estimatePerSheet,
    diffEstimate: diffEstimate
  };

  function el(doc, tag, cls) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }

  function setBi(node, vi, en) {
    node.textContent = '';
    node.appendChild(KL.i18n.node({ vi: vi, en: en }));
  }

  function setVisible(node, visible) {
    node.hidden = !visible;
    node.setAttribute('aria-hidden', visible ? 'false' : 'true');
    node.style.display = visible ? '' : 'none';
  }

  function fmtVi(x, d) {
    return Number(x).toFixed(d).replace('.', ',');
  }

  function renderRulerSvg(sheets, hasCover) {
    var ref = stackThickness(50, 0.10, 0);
    var cur = stackThickness(sheets, 0.10, hasCover ? 4.0 : 0);
    // Ruler scale: 0..25 mm mapped vertically from y=188 (0 mm) to y=75.5 (25 mm) -> 4.5 px per mm
    var baseY = 188, pxPerMm = 4.5;
    var ticks = [];
    for (var mm = 0; mm <= 25; mm += 5) {
      var ty = baseY - mm * pxPerMm;
      ticks.push('<line x1="58" y1="' + ty + '" x2="72" y2="' + ty + '" stroke="#334155" stroke-width="2"/>');
      ticks.push('<text x="52" y="' + (ty + 7) + '" font-size="21" text-anchor="end" fill="#334155" font-weight="600">' + mm + '</text>');
    }

    var refH = ref.totalMm * pxPerMm;
    var curPaperH = (cur.sheets * cur.sheetMm) * pxPerMm;
    var coverHalfH = hasCover ? (2.0 * pxPerMm) : 0;
    var curTotalH = cur.totalMm * pxPerMm;

    var curStackParts = [];
    if (hasCover) {
      curStackParts.push('<rect x="242" y="' + (baseY - coverHalfH) + '" width="96" height="' + coverHalfH + '" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>');
      curStackParts.push('<rect x="242" y="' + (baseY - coverHalfH - curPaperH) + '" width="96" height="' + curPaperH + '" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>');
      curStackParts.push('<rect x="242" y="' + (baseY - curTotalH) + '" width="96" height="' + coverHalfH + '" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>');
    } else {
      curStackParts.push('<rect x="242" y="' + (baseY - curPaperH) + '" width="96" height="' + curPaperH + '" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>');
    }

    var T = KL.svg && KL.svg.t ? KL.svg.t : function (x, y, vi, en, opts) {
      var sz = (opts && opts.size) || 21;
      var an = (opts && opts.anchor) || 'middle';
      return '<text x="' + x + '" y="' + y + '" font-size="' + sz + '" text-anchor="' + an + '">' + vi + '</text>';
    };

    return [
      '<svg viewBox="0 0 400 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paper stack ruler in mm">',
      '<rect x="4" y="4" width="392" height="224" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      T(200, 28, 'Thước đo độ dày (mm) — so mẫu gốc', 'Thickness ruler (mm) vs base', { size: 21, anchor: 'middle', fill: '#0c4a6e', weight: '700' }),
      '<line x1="72" y1="68" x2="72" y2="188" stroke="#334155" stroke-width="2.5"/>',
      '<line x1="72" y1="188" x2="368" y2="188" stroke="#64748b" stroke-width="2"/>',
      ticks.join(''),
      T(46, 54, 'mm', 'mm', { size: 21, anchor: 'middle', fill: '#0369a1', weight: '700' }),
      // Reference stack: 50 sheets, no cover = 5.0 mm
      '<rect x="108" y="' + (baseY - refH) + '" width="84" height="' + refH + '" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>',
      T(150, 212, 'Gốc: 50 tờ', 'Base: 50 sh', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      // Current test stack
      curStackParts.join(''),
      T(290, 212, 'Thử: ' + cur.sheets + ' tờ', 'Test: ' + cur.sheets + ' sh', { size: 21, anchor: 'middle', fill: hasCover ? '#92400e' : '#0369a1', weight: '700' }),
      '</svg>'
    ].join('');
  }

  KL.registerWidget('m7-paper-stack/stack-gauge', function (host, ctx) {
    var doc = host.ownerDocument;
    var rootBox = el(doc, 'div', 'kl-widget kl-stack-gauge');
    host.appendChild(rootBox);

    var state = {
      unlocked: 1,
      prediction: null,
      sheets: 50,
      hasCover: false,
      seenSheets: { 50: true },
      seenCoverOn: false,
      done: {}
    };

    function markDone(id) {
      if (state.done[id]) return;
      state.done[id] = true;
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    // --- Stage 1: Predict ---
    var s1 = el(doc, 'div', 'kl-stage kl-stage-1');
    var s1Title = el(doc, 'div', 'kl-stage-title');
    setBi(s1Title, 'Chặng 1 — Dự đoán: Mẫu gốc 50 tờ không bìa dày 5,0 mm. Nếu tăng lên 100 tờ cùng loại VÀ bọc thêm 2 bìa cứng (tổng bìa 4,0 mm), độ dày sẽ thế nào?', 'Stage 1 — Predict: Base 50 sheets (no cover) is 5.0 mm. At 100 sheets PLUS 2 covers (4.0 mm total), what happens to thickness?');
    s1.appendChild(s1Title);

    var s1Row = el(doc, 'div', 'kl-btn-row');
    var s1Note = el(doc, 'div', 'kl-note');
    var predOpts = [
      { id: 'eq10', vi: 'Đúng gấp đôi là 10,0 mm', en: 'Exactly double at 10.0 mm' },
      { id: 'gt10', vi: 'Lớn hơn 10,0 mm vì cộng thêm 2 bìa', en: 'More than 10.0 mm due to the 2 covers' },
      { id: 'lt10', vi: 'Nhỏ hơn 10,0 mm vì bìa ép chặt giấy', en: 'Less than 10.0 mm from compression' }
    ];
    predOpts.forEach(function (po) {
      var b = el(doc, 'button', 'kl-btn');
      b.setAttribute('type', 'button');
      setBi(b, po.vi, po.en);
      b.addEventListener('click', function () {
        state.prediction = po.id;
        setBi(s1Note, 'Đã ghi nhận dự đoán của em. Hãy thử thay số tờ và bật/tắt 2 bìa cứng ở Chặng 2 để đo trên thước mm!', 'Prediction recorded. Change sheet counts and toggle the 2 covers in Stage 2 to measure on the mm ruler!');
        if (state.unlocked < 2) {
          state.unlocked = 2;
          setVisible(s2, true);
        }
        markDone('predict');
      });
      s1Row.appendChild(b);
    });
    s1.appendChild(s1Row);
    s1.appendChild(s1Note);
    rootBox.appendChild(s1);

    // --- Stage 2: Try ---
    var s2 = el(doc, 'div', 'kl-stage kl-stage-2');
    var s2Title = el(doc, 'div', 'kl-stage-title');
    setBi(s2Title, 'Chặng 2 — Thử đo trên thước mm: Đổi số tờ (50, 100, 200) và bật chế độ thêm 2 bìa cứng (4,0 mm) để so với mẫu gốc 50 tờ.', 'Stage 2 — Try on mm ruler: Switch sheet counts (50, 100, 200) and turn on the 2 fixed covers (4.0 mm) to compare with the 50-sheet base.');
    s2.appendChild(s2Title);

    var s2SvgWrap = el(doc, 'div', 'kl-svg-wrap');
    var s2Readout = el(doc, 'div', 'kl-readout');
    var s2SheetRow = el(doc, 'div', 'kl-btn-row');
    var s2CoverRow = el(doc, 'div', 'kl-btn-row');
    var s2Hint = el(doc, 'div', 'kl-note');

    function updateTryView() {
      var cur = stackThickness(state.sheets, 0.10, state.hasCover ? 4.0 : 0);
      s2SvgWrap.innerHTML = renderRulerSvg(state.sheets, state.hasCover);
      var modeVi = state.hasCover ? 'Có 2 bìa cứng (+4,0 mm) — KHÔNG tỉ lệ thuận' : 'Không bìa — tỉ lệ thuận với n';
      var modeEn = state.hasCover ? 'With 2 covers (+4.0 mm) — NOT proportional' : 'No covers — directly proportional to n';
      setBi(
        s2Readout,
        'Mẫu gốc: 50 tờ = 5,0 mm (0,10 mm/tờ)  |  Chồng thử: ' + cur.sheets + ' tờ → H = ' + fmtVi(cur.totalMm, 1) + ' mm, H/n = ' + fmtVi(cur.ratioPerSheet, 2) + ' mm/tờ (' + modeVi + ')',
        'Base: 50 sh = 5.0 mm (0.10 mm/sh)  |  Test: ' + cur.sheets + ' sh → H = ' + cur.totalMm.toFixed(1) + ' mm, H/n = ' + cur.ratioPerSheet.toFixed(2) + ' mm/sh (' + modeEn + ')'
      );
      if (Object.keys(state.seenSheets).length >= 2 && state.seenCoverOn) {
        setBi(s2Hint, 'Em đã so cả hai chế độ: không bìa thì H/n luôn bằng 0,10 mm/tờ; có 2 bìa cố định thì H/n thay đổi theo n. Mời sang Chặng 3!', 'Both modes tested: without covers H/n stays 0.10 mm/sh; with fixed covers H/n varies with n. Stage 3 unlocked!');
        if (state.unlocked < 3) {
          state.unlocked = 3;
          setVisible(s3, true);
        }
        markDone('try');
      } else {
        setBi(s2Hint, 'Hãy thử đổi ít nhất 1 mức số tờ khác (100 hoặc 200 tờ) VÀ bật nút "Thêm 2 bìa cứng (4,0 mm)".', 'Try at least one other sheet count (100 or 200) AND click "Add 2 covers (4.0 mm)".');
      }
    }

    [50, 100, 200].forEach(function (n) {
      var b = el(doc, 'button', 'kl-btn');
      b.setAttribute('type', 'button');
      setBi(b, n + ' tờ', n + ' sheets');
      b.addEventListener('click', function () {
        if (state.unlocked < 2) return;
        state.sheets = n;
        state.seenSheets[n] = true;
        updateTryView();
      });
      s2SheetRow.appendChild(b);
    });

    var btnNoCover = el(doc, 'button', 'kl-btn');
    btnNoCover.setAttribute('type', 'button');
    setBi(btnNoCover, 'Không bìa (thuần)', 'No covers (pure)');
    btnNoCover.addEventListener('click', function () {
      if (state.unlocked < 2) return;
      state.hasCover = false;
      updateTryView();
    });

    var btnCover = el(doc, 'button', 'kl-btn');
    btnCover.setAttribute('type', 'button');
    setBi(btnCover, 'Thêm 2 bìa cứng (4,0 mm)', 'Add 2 covers (4.0 mm)');
    btnCover.addEventListener('click', function () {
      if (state.unlocked < 2) return;
      state.hasCover = true;
      state.seenCoverOn = true;
      updateTryView();
    });

    s2CoverRow.appendChild(btnNoCover);
    s2CoverRow.appendChild(btnCover);
    s2.appendChild(s2SvgWrap);
    s2.appendChild(s2Readout);
    s2.appendChild(s2SheetRow);
    s2.appendChild(s2CoverRow);
    s2.appendChild(s2Hint);
    rootBox.appendChild(s2);

    // --- Stage 3: Explain ---
    var s3 = el(doc, 'div', 'kl-stage kl-stage-3');
    var s3Title = el(doc, 'div', 'kl-stage-title');
    setBi(s3Title, 'Chặng 3 — Giải thích: Vì sao độ dày cả quyển (có 2 bìa cứng cố định 4,0 mm) KHÔNG tỉ lệ thuận với số tờ n?', 'Stage 3 — Explain: Why is total thickness with 2 fixed covers (4.0 mm) NOT directly proportional to sheet count n?');
    s3.appendChild(s3Title);

    var s3Row = el(doc, 'div', 'kl-btn-row');
    var s3Note = el(doc, 'div', 'kl-note');
    var expOpts = [
      { ok: false, vi: 'Vì độ dày từng tờ giấy tự thay đổi khi tăng số tờ', en: 'Because each sheet changes thickness as n grows' },
      { ok: true, vi: 'Vì phần 2 bìa 4,0 mm giữ nguyên không đổi nên thương H/n thay đổi theo n', en: 'Because the fixed 4.0 mm covers do not scale with n, so H/n varies' },
      { ok: false, vi: 'Vì 2 bìa cứng làm mỗi tờ giấy dày thêm 4,0 mm', en: 'Because the 2 covers make every sheet 4.0 mm thicker' }
    ];
    expOpts.forEach(function (eo) {
      var b = el(doc, 'button', 'kl-btn');
      b.setAttribute('type', 'button');
      setBi(b, eo.vi, eo.en);
      b.addEventListener('click', function () {
        if (state.unlocked < 3) return;
        if (eo.ok) {
          setBi(s3Note, 'Đúng rồi! H = t × n + 2c có hằng số cộng 2c ≠ 0 nên khi n tăng gấp đôi, H không tăng gấp đôi. Mời sang Chặng 4!', 'Right! H = t × n + 2c has a nonzero fixed term 2c, so doubling n does not double H. Proceed to Stage 4!');
          if (state.unlocked < 4) {
            state.unlocked = 4;
            setVisible(s4, true);
          }
          markDone('explain');
        } else {
          setBi(s3Note, 'Chưa đúng: các tờ giấy vẫn cùng loại (0,10 mm/tờ); chính phần bìa cố định 4,0 mm làm thương H/n thay đổi theo n.', 'Not quite: all sheets have the same 0.10 mm thickness; the fixed 4.0 mm covers make H/n change with n.');
        }
      });
      s3Row.appendChild(b);
    });
    s3.appendChild(s3Row);
    s3.appendChild(s3Note);
    rootBox.appendChild(s3);

    // --- Stage 4: Solve new problem (80 sheets + 2 covers 3.0 mm = 11.0 mm -> 0.10 mm/sheet) ---
    var s4 = el(doc, 'div', 'kl-stage kl-stage-4');
    var s4Title = el(doc, 'div', 'kl-stage-title');
    setBi(s4Title, 'Chặng 4 — Tự giải câu mới: Một quyển sổ gồm 80 tờ giấy cùng loại và 2 bìa cứng tổng dày 3,0 mm. Cả quyển đo được 11,0 mm. Độ dày 1 tờ giấy bằng bao nhiêu?', 'Stage 4 — Solve: A notebook has 80 identical sheets plus 2 covers totaling 3.0 mm. The whole book measures 11.0 mm. How thick is 1 sheet?');
    s4.appendChild(s4Title);

    var s4Row = el(doc, 'div', 'kl-btn-row');
    var s4Note = el(doc, 'div', 'kl-note');
    var solveOpts = [
      { ok: false, vi: '0,1375 mm (lấy 11,0 : 80)', en: '0.1375 mm (dividing 11.0 by 80)' },
      { ok: true, vi: '0,10 mm (trừ 3,0 mm bìa còn 8,0 mm rồi chia 80)', en: '0.10 mm (subtract 3.0 mm covers → 8.0 mm ÷ 80)' },
      { ok: false, vi: '0,175 mm (cộng 11,0 + 3,0 rồi chia 80)', en: '0.175 mm (adding 11.0 + 3.0 then ÷ 80)' }
    ];
    solveOpts.forEach(function (so) {
      var b = el(doc, 'button', 'kl-btn');
      b.setAttribute('type', 'button');
      setBi(b, so.vi, so.en);
      b.addEventListener('click', function () {
        if (state.unlocked < 4) return;
        if (so.ok) {
          setBi(s4Note, 'Chính xác! Phải trừ độ dày 2 bìa trước: (11,0 − 3,0) : 80 = 8,0 : 80 = 0,10 mm/tờ.', 'Exact! Subtract both covers first: (11.0 − 3.0) ÷ 80 = 8.0 ÷ 80 = 0.10 mm/sheet.');
          markDone('solve');
        } else {
          setBi(s4Note, 'Nhớ trừ tổng độ dày 2 bìa (3,0 mm) khỏi 11,0 mm để lấy phần giấy ruột trước khi chia cho 80 tờ nhé!', 'Remember to subtract total cover thickness (3.0 mm) from 11.0 mm before dividing by 80 sheets!');
        }
      });
      s4Row.appendChild(b);
    });
    s4.appendChild(s4Row);
    s4.appendChild(s4Note);
    rootBox.appendChild(s4);

    setVisible(s1, true);
    setVisible(s2, false);
    setVisible(s3, false);
    setVisible(s4, false);
    updateTryView();
  });
})(typeof window !== 'undefined' ? window : globalThis);
