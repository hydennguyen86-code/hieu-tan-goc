/* b7-sweat-refill/widgets.js — Phòng thử: Tính lượng nước bù sau trận từ hai lần cân (Vòng 3)
 * Luật 74: học sinh tự tính lượng bù sau trận (1,5× mức cân giảm) từ cân trước–sau bằng nút + / − và bấm Kiểm tra.
 * Luật 77: viewBox 400×280, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (KL.i18n không có hàm set).
 * Luật 81: chỉ gọi api.done(id).
 * Luật 82: số liệu (54,0→53,4 kg = 900 mL; 58,0→57,0 kg = 1 500 mL) không trùng bất kỳ câu hỏi nào trong bài; không hiện "vạch đỏ 2%".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  var CASES = {
    short: {
      id: 'short',
      taskId: 'refill-short',
      labelVi: 'Trận ngắn',
      labelEn: 'Short match',
      beforeKg: 54.0,
      afterKg: 53.4,
      dropKg: 0.6,
      targetMl: 900
    },
    long: {
      id: 'long',
      taskId: 'refill-long',
      labelVi: 'Trận dài',
      labelEn: 'Long match',
      beforeKg: 58.0,
      afterKg: 57.0,
      dropKg: 1.0,
      targetMl: 1500
    }
  };
  var MIN_ML = 0;
  var MAX_ML = 2400;

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function createModel() {
    return {
      caseId: 'short',
      selectedMl: 0,
      checked: false,
      solved: { short: false, long: false }
    };
  }

  function selectCase(st, caseId) {
    if (CASES[caseId]) {
      st.caseId = caseId;
      st.selectedMl = 0;
      st.checked = false;
    }
    return st;
  }

  function adjustMl(st, delta) {
    st.selectedMl = Math.max(MIN_ML, Math.min(MAX_ML, st.selectedMl + delta));
    st.checked = false;
    return st;
  }

  function evaluateAttempt(st) {
    var c = CASES[st.caseId] || CASES.short;
    var diff = st.selectedMl - c.targetMl;
    var exact = diff === 0;
    return {
      caseData: c,
      selectedMl: st.selectedMl,
      targetMl: c.targetMl,
      diffMl: diff,
      exact: exact
    };
  }

  function submitCheck(st) {
    st.checked = true;
    var res = evaluateAttempt(st);
    if (res.exact) st.solved[st.caseId] = true;
    return res;
  }

  function getTaskStates(st) {
    return {
      'refill-short': !!st.solved.short,
      'refill-long': !!st.solved.long
    };
  }

  KL.models = KL.models || {};
  KL.models['b7-sweat-refill/hydration-pace'] = {
    CASES: CASES,
    MIN_ML: MIN_ML,
    MAX_ML: MAX_ML,
    createModel: createModel,
    selectCase: selectCase,
    adjustMl: adjustMl,
    evaluateAttempt: evaluateAttempt,
    submitCheck: submitCheck,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('b7-sweat-refill/hydration-pace', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();
    function esc(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function T(x, y, vi, en, opt) {
      opt = opt || {};
      var fs = opt.size || 21;
      var enFs = Math.max(18, Math.round(fs * 0.86));
      var gap = Math.ceil(fs * 1.15);
      var w = opt.weight || 700;
      var fill = opt.fill || '#0f172a';
      var anchor = opt.anchor || 'middle';
      return '<g class="bi-svg">' +
        '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
        '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.86">' + esc(en) + '</text>' +
        '</g>';
    }

    function el(tag, cls) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var intro = el('p', 'wk-msg');
    setBi(intro, {
      vi: 'Chọn trận (số tham khảo cho người lớn, giả sử), bấm + / − đặt mức bù 1,5 lần lượng cân giảm rồi bấm Kiểm tra.',
      en: 'Pick a match (sample adult reference data), tap + / − to set the 1.5× refill, then tap Check.'
    });
    wrap.appendChild(intro);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 310');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Mô phỏng chọn lượng nước bù sau trận từ hai lần cân');
    wrap.appendChild(svg);

    var caseRow = el('div', 'wk-row');
    var caseBtns = {};
    ['short', 'long'].forEach(function (cid) {
      var c = CASES[cid];
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-case', cid);
      setBi(b, { vi: c.labelVi, en: c.labelEn });
      b.addEventListener('click', function () {
        selectCase(st, cid);
        render();
      });
      caseRow.appendChild(b);
      caseBtns[cid] = b;
    });
    wrap.appendChild(caseRow);

    var ctrlRow = el('div', 'wk-row');
    var steps = [
      { delta: -100, vi: '−100 mL', en: '−100 mL' },
      { delta: 100, vi: '+100 mL', en: '+100 mL' },
      { delta: 500, vi: '+500 mL', en: '+500 mL' }
    ];
    steps.forEach(function (s) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-delta', String(s.delta));
      setBi(b, { vi: s.vi, en: s.en });
      b.addEventListener('click', function () {
        adjustMl(st, s.delta);
        render();
      });
      ctrlRow.appendChild(b);
    });

    var checkBtn = el('button', 'wk-btn');
    checkBtn.type = 'button';
    checkBtn.setAttribute('data-action', 'check');
    setBi(checkBtn, { vi: 'Kiểm tra', en: 'Check' });
    checkBtn.addEventListener('click', function () {
      submitCheck(st);
      render();
    });
    ctrlRow.appendChild(checkBtn);
    wrap.appendChild(ctrlRow);

    var readout = el('p', 'wk-msg');
    wrap.appendChild(readout);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['refill-short']) api.done('refill-short');
        if (ts['refill-long']) api.done('refill-long');
      }
    }

    function render() {
      var res = evaluateAttempt(st);
      var c = res.caseData;
      var barW = 320;
      var fillW = Math.round((st.selectedMl / MAX_ML) * barW);
      var barCol = '#0284c7';
      var statusVi = 'Bấm + / − rồi bấm Kiểm tra';
      var statusEn = 'Tap + / − then tap Check';
      var statusCol = '#334155';

      if (st.checked) {
        if (res.exact) {
          barCol = '#047857';
          statusVi = 'Đúng mức bù ' + c.targetMl + ' mL!';
          statusEn = 'Exact ' + c.targetMl + ' mL refill!';
          statusCol = '#047857';
        } else if (res.diffMl < 0) {
          barCol = '#b45309';
          statusVi = 'Còn thiếu so với mức 1,5 lần';
          statusEn = 'Still below the 1.5× level';
          statusCol = '#b45309';
        } else {
          barCol = '#b91c1c';
          statusVi = 'Đã vượt mức 1,5 lần';
          statusEn = 'Above the 1.5× level';
          statusCol = '#b91c1c';
        }
      }

      var bStr = c.beforeKg.toFixed(1).replace('.', ',');
      var aStr = c.afterKg.toFixed(1).replace('.', ',');
      var parts = [
        '<rect width="400" height="310" rx="14" fill="#f8fafc"/>',
        T(200, 26, c.labelVi + ' (số giả sử)', c.labelEn + ' (sample)', { size: 21, weight: 800, fill: '#0f172a' }),
        '<rect x="14" y="66" width="180" height="82" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>',
        T(104, 96, 'Trước: ' + bStr + ' kg', 'Before: ' + c.beforeKg.toFixed(1) + ' kg', { size: 21, weight: 700, fill: '#0369a1' }),
        '<rect x="206" y="66" width="180" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>',
        T(296, 96, 'Sau: ' + aStr + ' kg', 'After: ' + c.afterKg.toFixed(1) + ' kg', { size: 21, weight: 700, fill: '#92400e' }),
        '<rect x="40" y="164" width="' + barW + '" height="30" rx="8" fill="#e2e8f0"/>',
        '<rect x="40" y="164" width="' + fillW + '" height="30" rx="8" fill="' + barCol + '"/>',
        T(200, 220, 'Đang chọn: ' + st.selectedMl + ' mL', 'Selected: ' + st.selectedMl + ' mL', { size: 21, weight: 800, fill: '#0f172a' }),
        T(200, 276, statusVi, statusEn, { size: 21, weight: 700, fill: statusCol })
      ];
      svg.innerHTML = parts.join('');

      ['short', 'long'].forEach(function (cid) {
        caseBtns[cid].setAttribute('aria-pressed', st.caseId === cid ? 'true' : 'false');
      });

      setBi(readout, {
        vi: 'Mức chọn: ' + st.selectedMl + ' mL · Trận ngắn: ' + (st.solved.short ? 'Xong' : 'Chưa') + ' · Trận dài: ' + (st.solved.long ? 'Xong' : 'Chưa'),
        en: 'Selected: ' + st.selectedMl + ' mL · Short: ' + (st.solved.short ? 'Done' : 'Pending') + ' · Long: ' + (st.solved.long ? 'Done' : 'Pending')
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
