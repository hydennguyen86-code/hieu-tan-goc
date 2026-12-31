/* =====================================================================
   m4-data-series/widgets.js — Người ghi sổ cổng trường (Toán 4)
   Trò: m4-data-series/strip
   Nội dung gốc 100% — Biên soạn theo CT GDPT 2018 (CHỜ ĐỐI CHIẾU SGK).
   ===================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var GATE_COUNTS = [3, 5, 0, 4, 5, 2, 6, 3];
  var SORT_SERIES = [14, 7, 22, 11, 18, 11, 25];

  function count(series) {
    return Array.isArray(series) ? series.length : 0;
  }

  function distinct(series) {
    if (!Array.isArray(series)) return 0;
    var seen = {};
    var n = 0;
    for (var i = 0; i < series.length; i++) {
      var k = String(series[i]);
      if (!seen[k]) { seen[k] = true; n++; }
    }
    return n;
  }

  function times(series, v) {
    if (!Array.isArray(series)) return 0;
    var c = 0;
    for (var i = 0; i < series.length; i++) {
      if (series[i] === v) c++;
    }
    return c;
  }

  function sortAsc(series) {
    if (!Array.isArray(series)) return [];
    return series.slice().sort(function (a, b) { return a - b; });
  }

  function position(series, v) {
    var out = [];
    if (!Array.isArray(series)) return out;
    for (var i = 0; i < series.length; i++) {
      if (series[i] === v) out.push(i + 1);
    }
    return out;
  }

  var model = {
    GATE_COUNTS: GATE_COUNTS.slice(),
    SORT_SERIES: SORT_SERIES.slice(),
    count: count,
    distinct: distinct,
    times: times,
    sortAsc: sortAsc,
    position: position
  };

  function bi(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  function renderWidget(container, ctx) {
    var state = {
      tab: 'record',
      turn: 0,
      draftVal: 0,
      recorded: [null, null, null, null, null, null, null, null],
      cards: SORT_SERIES.slice(),
      selectedCard: -1,
      q1View: null,
      q1Ans: null,
      q2View: null,
      q2Ans: null,
      predChoice: null,
      predRevealed: false,
      statusHtml: '',
      statusTone: ''
    };

    var rootEl = document.createElement('div');
    rootEl.style.cssText = 'font-family:system-ui,sans-serif;background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:12px;max-width:640px;margin:0 auto;';
    container.innerHTML = '';
    container.appendChild(rootEl);

    function btnStyle(active) {
      if (active) {
        return 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #0f172a;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px;';
      }
      return 'min-height:44px;padding:8px 12px;border-radius:10px;border:1.5px solid #94a3b8;background:#f8fafc;color:#0f172a;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px;';
    }

    function applyWhiteBi(btn) {
      var spans = btn.querySelectorAll('.vi, .en');
      for (var i = 0; i < spans.length; i++) spans[i].style.color = '#ffffff';
    }

    function clearStatus() {
      state.statusHtml = '';
      state.statusTone = '';
    }

    function buildGateSvg(turnIdx) {
      var svg = KL.svg;
      var s = svg.create(400, 196);
      s.appendChild(svg.el('rect', { x: 4, y: 4, width: 392, height: 188, rx: 14, fill: '#f0f9ff', stroke: '#38bdf8', 'stroke-width': 1.8 }, []));
      // School gate pillars & arch
      s.appendChild(svg.el('rect', { x: 24, y: 54, width: 22, height: 112, rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 }, []));
      s.appendChild(svg.el('rect', { x: 354, y: 54, width: 22, height: 112, rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.6 }, []));
      s.appendChild(svg.el('rect', { x: 24, y: 154, width: 352, height: 14, rx: 4, fill: '#e2e8f0' }, []));
      s.appendChild(svg.biText(200, 26, {
        vi: 'Cổng trường — Phút thứ ' + (turnIdx + 1),
        en: 'School gate — Minute ' + (turnIdx + 1)
      }, { size: 19, weight: '700', fill: '#0c4a6e' }));

      var n = GATE_COUNTS[turnIdx];
      var colors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0891b2'];
      if (n === 0) {
        s.appendChild(svg.biText(200, 112, {
          vi: 'Cổng trống (không có bạn nào)',
          en: 'Empty gate (no pupils)'
        }, { size: 19, weight: '600', fill: '#64748b' }));
      } else {
        var span = 276;
        var startX = 200 - ((n - 1) * (span / Math.max(n, 6))) / 2;
        var step = n > 1 ? Math.min(48, span / (n - 1)) : 0;
        startX = 200 - ((n - 1) * step) / 2;
        for (var i = 0; i < n; i++) {
          var cx = startX + i * step;
          var g = svg.el('g', {}, []);
          g.setAttribute('class', 'obj-kid');
          g.appendChild(svg.el('circle', { cx: cx, cy: 96, r: 10, fill: '#fde68a', stroke: '#92400e', 'stroke-width': 1.5 }, []));
          g.appendChild(svg.el('rect', { x: cx - 10, y: 108, width: 20, height: 28, rx: 6, fill: colors[i % colors.length] }, []));
          g.appendChild(svg.el('line', { x1: cx - 4, y1: 136, x2: cx - 5, y2: 154, stroke: '#334155', 'stroke-width': 3, 'stroke-linecap': 'round' }, []));
          g.appendChild(svg.el('line', { x1: cx + 4, y1: 136, x2: cx + 5, y2: 154, stroke: '#334155', 'stroke-width': 3, 'stroke-linecap': 'round' }, []));
          s.appendChild(g);
        }
      }
      return s;
    }

    function buildPredictSvg() {
      var svg = KL.svg;
      var s = svg.create(400, 178);
      s.appendChild(svg.el('rect', { x: 4, y: 4, width: 392, height: 170, rx: 14, fill: '#fffbeb', stroke: '#f59e0b', 'stroke-width': 1.6 }, []));
      s.appendChild(svg.biText(200, 26, { vi: 'Dãy ban đầu và khi thêm số 9', en: 'Original series and after adding 9' }, { size: 19, weight: '700', fill: '#0f172a' }));
      var base = [4, 7, 9, 5, 9];
      for (var i = 0; i < base.length; i++) {
        var bx = 30 + i * 56;
        s.appendChild(svg.el('rect', { x: bx, y: 74, width: 46, height: 42, rx: 8, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 1.6 }, []));
        s.appendChild(svg.el('text', { x: bx + 23, y: 102, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': '800', fill: '#0f172a', text: String(base[i]) }, []));
      }
      var nx = 310;
      s.appendChild(svg.el('rect', {
        x: nx, y: 74, width: 52, height: 42, rx: 8,
        fill: state.predRevealed ? '#dcfce7' : '#fef3c7',
        stroke: state.predRevealed ? '#16a34a' : '#b45309',
        'stroke-width': 2
      }, []));
      s.appendChild(svg.el('text', { x: nx + 26, y: 102, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': '800', fill: state.predRevealed ? '#15803d' : '#92400e', text: '9' }, []));
      if (state.predRevealed) {
        s.appendChild(svg.biText(200, 144, { vi: 'Lớn nhất: 9 · Có 6 số liệu', en: 'Largest: 9 · 6 numbers' }, { size: 19, weight: '700', fill: '#15803d' }));
      } else {
        s.appendChild(svg.biText(200, 144, { vi: 'Điều gì thay đổi?', en: 'What changes?' }, { size: 19, weight: '600', fill: '#92400e' }));
      }
      return s;
    }

    function render() {
      rootEl.innerHTML = '';

      // Tabs
      var tabsRow = document.createElement('div');
      tabsRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
      var tabs = [
        { id: 'record',  role: 'tab-record',  vi: '1. Ghi sổ',      en: '1. Record' },
        { id: 'sort',    role: 'tab-sort',    vi: '2. Sắp & chọn',  en: '2. Sort & pick' },
        { id: 'predict', role: 'tab-predict', vi: '3. Đoán trước',  en: '3. Predict' }
      ];
      for (var ti = 0; ti < tabs.length; ti++) {
        (function (t) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', t.role);
          var act = state.tab === t.id;
          b.style.cssText = btnStyle(act);
          b.innerHTML = bi(t.vi, t.en);
          if (act) applyWhiteBi(b);
          b.addEventListener('click', function () {
            state.tab = t.id;
            clearStatus();
            render();
          });
          tabsRow.appendChild(b);
        })(tabs[ti]);
      }
      rootEl.appendChild(tabsRow);

      if (state.tab === 'record') {
        var gWrap = document.createElement('div');
        gWrap.style.cssText = 'margin-bottom:10px;';
        gWrap.appendChild(buildGateSvg(state.turn));
        rootEl.appendChild(gWrap);

        // Turn buttons
        var tRow = document.createElement('div');
        tRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;';
        for (var i = 0; i < 8; i++) {
          (function (idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', 'turn-' + idx);
            var isCur = state.turn === idx;
            b.style.cssText = btnStyle(isCur) + 'padding:6px 10px;';
            var valTxt = state.recorded[idx] === null ? '—' : String(state.recorded[idx]);
            b.innerHTML = bi('P' + (idx + 1) + ': ' + valTxt, 'M' + (idx + 1) + ': ' + valTxt);
            if (isCur) applyWhiteBi(b);
            b.addEventListener('click', function () {
              state.turn = idx;
              state.draftVal = state.recorded[idx] === null ? 0 : state.recorded[idx];
              clearStatus();
              render();
            });
            tRow.appendChild(b);
          })(i);
        }
        rootEl.appendChild(tRow);

        // Stepper + Record + Check
        var ctrl = document.createElement('div');
        ctrl.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;';

        var mBtn = document.createElement('button');
        mBtn.type = 'button';
        mBtn.setAttribute('data-role', 'val-minus');
        mBtn.style.cssText = btnStyle(false);
        mBtn.innerHTML = bi('− 1', '− 1');
        mBtn.addEventListener('click', function () {
          if (state.draftVal > 0) state.draftVal--;
          clearStatus();
          render();
        });
        ctrl.appendChild(mBtn);

        var valBox = document.createElement('div');
        valBox.setAttribute('data-role', 'draft-val');
        valBox.style.cssText = 'min-width:56px;text-align:center;font-size:20px;font-weight:800;color:#0f172a;padding:6px 10px;border:1.5px solid #cbd5e1;border-radius:10px;background:#f8fafc;';
        valBox.textContent = String(state.draftVal);
        ctrl.appendChild(valBox);

        var pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.setAttribute('data-role', 'val-plus');
        pBtn.style.cssText = btnStyle(false);
        pBtn.innerHTML = bi('+ 1', '+ 1');
        pBtn.addEventListener('click', function () {
          if (state.draftVal < 12) state.draftVal++;
          clearStatus();
          render();
        });
        ctrl.appendChild(pBtn);

        var saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.setAttribute('data-role', 'save-turn');
        saveBtn.style.cssText = btnStyle(true);
        saveBtn.innerHTML = bi('Ghi phút ' + (state.turn + 1), 'Record min ' + (state.turn + 1));
        applyWhiteBi(saveBtn);
        saveBtn.addEventListener('click', function () {
          state.recorded[state.turn] = state.draftVal;
          if (state.turn < 7) {
            state.turn++;
            state.draftVal = state.recorded[state.turn] === null ? 0 : state.recorded[state.turn];
          }
          clearStatus();
          render();
        });
        ctrl.appendChild(saveBtn);

        var chkBtn = document.createElement('button');
        chkBtn.type = 'button';
        chkBtn.setAttribute('data-role', 'check-record');
        chkBtn.style.cssText = btnStyle(true);
        chkBtn.innerHTML = bi('Kiểm tra dãy', 'Check series');
        applyWhiteBi(chkBtn);
        chkBtn.addEventListener('click', function () {
          var blanks = 0;
          var wrong = 0;
          for (var j = 0; j < 8; j++) {
            if (state.recorded[j] === null) blanks++;
            else if (state.recorded[j] !== GATE_COUNTS[j]) wrong++;
          }
          if (blanks > 0) {
            state.statusTone = 'info';
            state.statusHtml = bi(
              'Con hãy ghi đủ cả 8 phút trước khi kiểm tra (còn ' + blanks + ' ô trống).',
              'Please record all 8 minutes before checking (' + blanks + ' blank left).'
            );
          } else if (wrong > 0) {
            state.statusTone = 'warn';
            state.statusHtml = bi(
              'Có ' + wrong + ' số chưa khớp hình. Con bấm lại từng phút để đếm kĩ nhé.',
              'Numbers that do not match the picture: ' + wrong + '. Check each minute again.'
            );
          } else {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Đúng rồi. Dãy có 8 số liệu, tính cả số lặp lại và số 0.',
              'Right. The series has 8 numbers, including the repeats and the 0.'
            );
            if (ctx && typeof ctx.done === 'function') ctx.done('t-record');
          }
          render();
        });
        ctrl.appendChild(chkBtn);
        rootEl.appendChild(ctrl);
      } else if (state.tab === 'sort') {
        var origBar = document.createElement('div');
        origBar.style.cssText = 'padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;margin-bottom:8px;font-size:14px;';
        origBar.innerHTML = '<strong>' + bi('Số vòng ném trúng, lượt 1 đến 7: ', 'Hoops landed, turns 1 to 7: ') + '</strong>' + SORT_SERIES.join(' · ');
        rootEl.appendChild(origBar);

        var sortHint = document.createElement('div');
        sortHint.style.cssText = 'font-size:14px;color:#334155;margin-bottom:6px;';
        sortHint.innerHTML = bi('Bấm hai thẻ để đổi chỗ cho dãy tăng dần từ bé đến lớn:', 'Tap two cards to swap them into ascending order:');
        rootEl.appendChild(sortHint);

        var cardRow = document.createElement('div');
        cardRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;';
        for (var ci = 0; ci < state.cards.length; ci++) {
          (function (idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', 'card-' + idx);
            var isSel = state.selectedCard === idx;
            b.style.cssText = btnStyle(isSel) + 'min-width:48px;justify-content:center;';
            b.textContent = String(state.cards[idx]);
            b.addEventListener('click', function () {
              if (state.selectedCard === -1) {
                state.selectedCard = idx;
              } else if (state.selectedCard === idx) {
                state.selectedCard = -1;
              } else {
                var tmp = state.cards[state.selectedCard];
                state.cards[state.selectedCard] = state.cards[idx];
                state.cards[idx] = tmp;
                state.selectedCard = -1;
              }
              clearStatus();
              render();
            });
            cardRow.appendChild(b);
          })(ci);
        }
        rootEl.appendChild(cardRow);

        // Q1: Which turn had the smallest count? Choose strip first!
        var q1Box = document.createElement('div');
        q1Box.style.cssText = 'padding:8px 10px;border-radius:10px;background:#f0f9ff;border:1px solid #bae6fd;margin-bottom:8px;';
        var q1Title = document.createElement('div');
        q1Title.style.cssText = 'font-size:14px;font-weight:700;margin-bottom:6px;';
        q1Title.innerHTML = bi('Câu 1: Lượt nào trúng ít nhất? Con xem dãy nào để biết?', 'Q1: Which turn had the fewest? Which series tells you?');
        q1Box.appendChild(q1Title);

        var q1Row = document.createElement('div');
        q1Row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
        var q1Views = [
          { id: 'orig',   role: 'q1-orig',   vi: 'Xem dãy gốc',     en: 'Use original' },
          { id: 'sorted', role: 'q1-sorted', vi: 'Xem dãy đã sắp',  en: 'Use sorted' }
        ];
        for (var vi1 = 0; vi1 < q1Views.length; vi1++) {
          (function (v) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', v.role);
            var act = state.q1View === v.id;
            b.style.cssText = btnStyle(act);
            b.innerHTML = bi(v.vi, v.en);
            if (act) applyWhiteBi(b);
            b.addEventListener('click', function () { state.q1View = v.id; clearStatus(); render(); });
            q1Row.appendChild(b);
          })(q1Views[vi1]);
        }
        var q1Opts = [
          { id: 't1', role: 'q1-ans-t1', vi: 'Lượt 1', en: 'Turn 1' },
          { id: 't2', role: 'q1-ans-t2', vi: 'Lượt 2', en: 'Turn 2' },
          { id: 't7', role: 'q1-ans-t7', vi: 'Lượt 7', en: 'Turn 7' }
        ];
        for (var ai1 = 0; ai1 < q1Opts.length; ai1++) {
          (function (o) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', o.role);
            var act = state.q1Ans === o.id;
            b.style.cssText = btnStyle(act);
            b.innerHTML = bi(o.vi, o.en);
            if (act) applyWhiteBi(b);
            b.addEventListener('click', function () { state.q1Ans = o.id; clearStatus(); render(); });
            q1Row.appendChild(b);
          })(q1Opts[ai1]);
        }
        q1Box.appendChild(q1Row);
        rootEl.appendChild(q1Box);

        // Q2: How many values > 15? Choose strip first!
        var q2Box = document.createElement('div');
        q2Box.style.cssText = 'padding:8px 10px;border-radius:10px;background:#f0fdf4;border:1px solid #bbf7d0;margin-bottom:8px;';
        var q2Title = document.createElement('div');
        q2Title.style.cssText = 'font-size:14px;font-weight:700;margin-bottom:6px;';
        q2Title.innerHTML = bi('Câu 2: Có mấy số lớn hơn 15? Con thấy xem dãy nào nhanh hơn?', 'Q2: How many numbers are above 15? Which series is quicker for you?');
        q2Box.appendChild(q2Title);

        var q2Row = document.createElement('div');
        q2Row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
        var q2Views = [
          { id: 'orig',   role: 'q2-orig',   vi: 'Xem dãy gốc',     en: 'Use original' },
          { id: 'sorted', role: 'q2-sorted', vi: 'Xem dãy đã sắp',  en: 'Use sorted' }
        ];
        for (var vi2 = 0; vi2 < q2Views.length; vi2++) {
          (function (v) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', v.role);
            var act = state.q2View === v.id;
            b.style.cssText = btnStyle(act);
            b.innerHTML = bi(v.vi, v.en);
            if (act) applyWhiteBi(b);
            b.addEventListener('click', function () { state.q2View = v.id; clearStatus(); render(); });
            q2Row.appendChild(b);
          })(q2Views[vi2]);
        }
        var q2Opts = [
          { id: '2', role: 'q2-ans-2', vi: '2 số', en: '2 values' },
          { id: '3', role: 'q2-ans-3', vi: '3 số', en: '3 values' },
          { id: '4', role: 'q2-ans-4', vi: '4 số', en: '4 values' }
        ];
        for (var ai2 = 0; ai2 < q2Opts.length; ai2++) {
          (function (o) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', o.role);
            var act = state.q2Ans === o.id;
            b.style.cssText = btnStyle(act);
            b.innerHTML = bi(o.vi, o.en);
            if (act) applyWhiteBi(b);
            b.addEventListener('click', function () { state.q2Ans = o.id; clearStatus(); render(); });
            q2Row.appendChild(b);
          })(q2Opts[ai2]);
        }
        q2Box.appendChild(q2Row);
        rootEl.appendChild(q2Box);

        var chkS = document.createElement('button');
        chkS.type = 'button';
        chkS.setAttribute('data-role', 'check-sort');
        chkS.style.cssText = btnStyle(true);
        chkS.innerHTML = bi('Kiểm tra sắp xếp & trả lời', 'Check sorting & answers');
        applyWhiteBi(chkS);
        chkS.addEventListener('click', function () {
          if (!state.q1View || !state.q1Ans || !state.q2View || !state.q2Ans) {
            state.statusTone = 'info';
            state.statusHtml = bi(
              'Mỗi câu con chọn một dãy và một đáp án rồi hãy kiểm tra.',
              'For each question, pick a series and an answer before you check.'
            );
            render();
            return;
          }
          var target = sortAsc(SORT_SERIES);
          var isSorted = true;
          for (var k = 0; k < target.length; k++) {
            if (state.cards[k] !== target[k]) { isSorted = false; break; }
          }
          var q1Ok = state.q1View === 'orig' && state.q1Ans === 't2';
          var q2Ok = state.q2Ans === '3';
          if (isSorted && q1Ok && q2Ok) {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Đúng rồi. Muốn biết lượt nào thì phải xem dãy gốc. Đếm số lớn hơn 15 thì dãy nào cũng được, dãy đã sắp nhanh hơn.',
              'Right. To know which turn, you need the original. To count numbers above 15, either works, but the sorted one is quicker.'
            );
            if (ctx && typeof ctx.done === 'function') ctx.done('t-sort');
          } else {
            var errs = (isSorted ? 0 : 1) + (q1Ok ? 0 : 1) + (q2Ok ? 0 : 1);
            state.statusTone = 'warn';
            state.statusHtml = bi(
              'Còn ' + errs + ' phần chưa đúng. Con xem lại thứ tự các thẻ và từng câu.',
              'Parts to fix: ' + errs + '. Look again at the card order and each question.'
            );
          }
          render();
        });
        rootEl.appendChild(chkS);
      } else {
        var pWrap = document.createElement('div');
        pWrap.style.cssText = 'margin-bottom:10px;';
        pWrap.appendChild(buildPredictSvg());
        rootEl.appendChild(pWrap);

        var pPrompt = document.createElement('div');
        pPrompt.style.cssText = 'font-size:15px;color:#0f172a;margin-bottom:8px;';
        pPrompt.innerHTML = bi(
          'Dãy 4, 7, 9, 5, 9 được ghi thêm một số 9 ở cuối. Theo con, điều nào thay đổi?',
          'One more 9 is written at the end of 4, 7, 9, 5, 9. What do you think changes?'
        );
        rootEl.appendChild(pPrompt);

        var pRow = document.createElement('div');
        pRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
        var pOpts = [
          { id: 'max',   role: 'pred-max',   vi: 'Số lớn nhất tăng lên', en: 'The largest number goes up' },
          { id: 'count', role: 'pred-count', vi: 'Có thêm một số liệu', en: 'There is one more number' },
          { id: 'both',  role: 'pred-both',  vi: 'Cả hai điều trên', en: 'Both of these' }
        ];
        for (var pi = 0; pi < pOpts.length; pi++) {
          (function (po) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', po.role);
            var act = state.predChoice === po.id;
            b.disabled = state.predRevealed;
            b.style.cssText = btnStyle(act) + (state.predRevealed ? 'opacity:0.75;cursor:default;' : '');
            b.innerHTML = bi(po.vi, po.en);
            if (act) applyWhiteBi(b);
            b.addEventListener('click', function () {
              if (state.predRevealed) return;
              state.predChoice = po.id;
              clearStatus();
              render();
            });
            pRow.appendChild(b);
          })(pOpts[pi]);
        }
        rootEl.appendChild(pRow);

        var revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.setAttribute('data-role', 'pred-reveal');
        revBtn.disabled = state.predRevealed;
        revBtn.style.cssText = btnStyle(!state.predRevealed) + (state.predRevealed ? 'opacity:0.55;cursor:default;' : '');
        revBtn.innerHTML = bi('Xem kết quả', 'Reveal result');
        if (!state.predRevealed) applyWhiteBi(revBtn);
        revBtn.addEventListener('click', function () {
          if (state.predRevealed) return;
          if (!state.predChoice) {
            state.statusTone = 'info';
            state.statusHtml = bi('Con hãy chọn một dự đoán trước khi bấm xem kết quả.', 'Please pick a prediction before revealing.');
            render();
            return;
          }
          state.predRevealed = true;
          if (state.predChoice === 'count') {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Con đoán đúng. Số lớn nhất vẫn là 9. Dãy có 6 số liệu, trước đó có 5.',
              'Your guess is right. The largest is still 9. There were 5 numbers and now there are 6.'
            );
          } else {
            state.statusTone = 'info';
            state.statusHtml = bi(
              'Số lớn nhất vẫn là 9. Nhưng số 9 mới vẫn được đếm, nên dãy có 6 số liệu, không còn là 5.',
              'The largest is still 9. But the new 9 counts too, so there are now 6 numbers, not 5.'
            );
          }
          if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
          render();
        });
        rootEl.appendChild(revBtn);
      }

      if (state.statusHtml) {
        var st = document.createElement('div');
        st.setAttribute('data-role', 'status-msg');
        st.style.cssText = 'margin-top:10px;padding:10px 12px;border-radius:10px;font-size:14px;background:' +
          (state.statusTone === 'ok' ? '#dcfce7;color:#14532d;border:1px solid #86efac;'
            : state.statusTone === 'info' ? '#e0f2fe;color:#0c4a6e;border:1px solid #7dd3fc;'
            : '#fef3c7;color:#78350f;border:1px solid #fcd34d;');
        st.innerHTML = state.statusHtml;
        rootEl.appendChild(st);
      }
    }

    render();
  }

  renderWidget.model = model;
  KL.registerWidget('m4-data-series/strip', renderWidget);
})(typeof window !== 'undefined' ? window : globalThis);
