/* Widget: m5-round-decimals/zoom — Phóng to trục số làm tròn, tìm 3 số cùng mốc, đoán làm tròn thẳng vs nối tiếp */
(function (root) {
  'use strict';

  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  /* Pure integer thousandths conversion (0..9999), no floating-point rounding */
  function toThousandths(strOrInt) {
    if (typeof strOrInt === 'number') {
      if (!Number.isInteger(strOrInt) || strOrInt < 0) {
        throw new RangeError('Expected non-negative integer thousandths');
      }
      return strOrInt;
    }
    var s = String(strOrInt).trim().replace(',', '.');
    var parts = s.split('.');
    var whole = parseInt(parts[0] || '0', 10);
    var frac = (parts[1] || '').slice(0, 3);
    while (frac.length < 3) frac += '0';
    return whole * 1000 + parseInt(frac, 10);
  }

  function formatThousandths(val, places, sep) {
    var dot = sep || '.';
    var whole = Math.floor(val / 1000);
    if (places === 0) return String(whole);
    var rem = val % 1000;
    var s = String(rem);
    while (s.length < 3) s = '0' + s;
    return String(whole) + dot + s.slice(0, places);
  }

  function roundInt(val, places) {
    var step = places === 0 ? 1000 : (places === 1 ? 100 : 10);
    var rem = val % step;
    var base = val - rem;
    return rem * 2 >= step ? base + step : base;
  }

  function round(strOrInt, places) {
    var val = toThousandths(strOrInt);
    var r = roundInt(val, places);
    return formatThousandths(r, places, '.');
  }

  /* Chained rounding: 3dp -> 2dp -> 1dp -> 0dp */
  function chain(strOrInt) {
    var val = toThousandths(strOrInt);
    var r2 = roundInt(val, 2);
    var r1 = roundInt(r2, 1);
    var r0 = roundInt(r1, 0);
    return formatThousandths(r0, 0, '.');
  }

  /* All 2-decimal-place numbers (0.00..9.99) that round to target at given places (0 or 1) */
  function candidates(target, places) {
    var tStr = formatThousandths(toThousandths(target), places, '.');
    var out = [];
    for (var hund = 0; hund <= 999; hund++) {
      var val = hund * 10;
      if (round(val, places) === tStr) {
        out.push(formatThousandths(val, 2, '.'));
      }
    }
    return out;
  }

  var model = {
    toThousandths: toThousandths,
    formatThousandths: formatThousandths,
    roundInt: roundInt,
    round: round,
    chain: chain,
    candidates: candidates,
  };

  function svgEl(tag, attrs, children) {
    var el = document.createElementNS(NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k === 'text') el.textContent = attrs[k];
        else el.setAttribute(k, String(attrs[k]));
      }
    }
    if (children) {
      for (var j = 0; j < children.length; j++) {
        if (children[j]) el.appendChild(children[j]);
      }
    }
    return el;
  }

  function biSpan(vi, en) {
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var v = document.createElement('span');
    v.className = 'vi';
    v.textContent = vi;
    var e = document.createElement('span');
    e.className = 'en';
    e.textContent = en;
    wrap.appendChild(v);
    wrap.appendChild(e);
    return wrap;
  }

  function setBiText(el, vi, en) {
    el.innerHTML = '';
    el.appendChild(biSpan(vi, en));
  }

  function styleBtn(btn, active) {
    btn.style.minHeight = '44px';
    btn.style.padding = '8px 12px';
    btn.style.borderRadius = '10px';
    btn.style.border = active ? '2px solid #1d4ed8' : '1.5px solid #cbd5e1';
    btn.style.background = active ? '#1d4ed8' : '#ffffff';
    btn.style.color = active ? '#ffffff' : '#0f172a';
    btn.style.fontWeight = '600';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '15px';
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '#0f172a';
    }
  }

  function renderWidget(container, ctx) {
    /* Sample measurement for Tab 1: 5.368 (5368 thousandths) — distinct from all 9 questions */
    var SAMPLE = 5368;
    /* Target for Tab 2: 6.4 (6400 thousandths) — distinct from all 9 questions */
    var TARGET = 6400;

    var state = {
      tab: 'zoom',
      level: 0, /* 0 = whole (5..6), 1 = tenths (5.3..5.4), 2 = hundredths (5.36..5.37) */
      flag: null, /* 'low' | 'high' */
      checkedZoom: false,
      solvedLevels: {},
      cursor: 6320, /* 6.32 in thousandths (multiple of 10) */
      saved: [], /* array of thousandths */
      predPick: null,
      predRevealed: false,
      msg: { vi: '', en: '', kind: '' },
    };

    var rootEl = document.createElement('div');
    rootEl.style.display = 'flex';
    rootEl.style.flexDirection = 'column';
    rootEl.style.gap = '12px';
    rootEl.style.fontFamily = 'system-ui, -apple-system, sans-serif';

    var tabBar = document.createElement('div');
    tabBar.style.display = 'flex';
    tabBar.style.flexWrap = 'wrap';
    tabBar.style.gap = '8px';
    var tabs = [
      { id: 'zoom', role: 'tab-zoom', vi: '1. Phóng to trục số', en: '1. Zoom line' },
      { id: 'find', role: 'tab-find', vi: '2. Tìm 3 số cùng mốc', en: '2. Find 3 numbers' },
      { id: 'predict', role: 'tab-predict', vi: '3. Đoán trước', en: '3. Predict' },
    ];
    var tabBtns = {};
    for (var t = 0; t < tabs.length; t++) {
      (function (tab) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-role', tab.role);
        b.appendChild(biSpan(tab.vi, tab.en));
        b.addEventListener('click', function () {
          state.tab = tab.id;
          state.msg = { vi: '', en: '', kind: '' };
          render();
        });
        tabBtns[tab.id] = b;
        tabBar.appendChild(b);
      })(tabs[t]);
    }
    rootEl.appendChild(tabBar);

    var bodyEl = document.createElement('div');
    rootEl.appendChild(bodyEl);

    var msgEl = document.createElement('div');
    msgEl.setAttribute('data-role', 'status-msg');
    msgEl.style.minHeight = '28px';
    msgEl.style.padding = '8px 12px';
    msgEl.style.borderRadius = '8px';
    msgEl.style.fontSize = '15px';
    rootEl.appendChild(msgEl);

    container.innerHTML = '';
    container.appendChild(rootEl);

    function clearMsg() {
      state.msg = { vi: '', en: '', kind: '' };
    }

    function levelBounds(lvl) {
      var step = lvl === 0 ? 1000 : (lvl === 1 ? 100 : 10);
      var low = SAMPLE - (SAMPLE % step);
      return { step: step, low: low, high: low + step };
    }

    function renderZoomTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      var lvlRow = document.createElement('div');
      lvlRow.style.display = 'flex';
      lvlRow.style.flexWrap = 'wrap';
      lvlRow.style.gap = '8px';
      var lvlLabels = [
        { lvl: 0, vi: 'Mức 1: Số tự nhiên', en: 'Level 1: Whole' },
        { lvl: 1, vi: 'Mức 2: Phần mười', en: 'Level 2: Tenths' },
        { lvl: 2, vi: 'Mức 3: Phần trăm', en: 'Level 3: Hundredths' },
      ];
      for (var i = 0; i < lvlLabels.length; i++) {
        (function (item) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'level-' + item.lvl);
          var mark = state.solvedLevels[item.lvl] ? ' ✓' : '';
          b.appendChild(biSpan(item.vi + mark, item.en + mark));
          styleBtn(b, state.level === item.lvl);
          b.addEventListener('click', function () {
            state.level = item.lvl;
            state.flag = null;
            state.checkedZoom = false;
            clearMsg();
            render();
          });
          lvlRow.appendChild(b);
        })(lvlLabels[i]);
      }
      wrap.appendChild(lvlRow);

      var bnd = levelBounds(state.level);
      var lowVi = formatThousandths(bnd.low, state.level, ',');
      var lowEn = formatThousandths(bnd.low, state.level, '.');
      var highVi = formatThousandths(bnd.high, state.level, ',');
      var highEn = formatThousandths(bnd.high, state.level, '.');
      var frac = (SAMPLE - bnd.low) / bnd.step;
      var dotX = 44 + frac * 312;

      var svg = svgEl('svg', { viewBox: '0 0 400 180', width: '100%', style: 'max-width:440px;display:block;margin:0 auto;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;' });
      if (KL && KL.svg && KL.svg.biText) {
        svg.appendChild(KL.svg.biText(200, 26, { vi: 'Số đo: 5,368', en: 'Value: 5.368' }, { size: 18, weight: 700, fill: '#0f172a' }));
      }
      /* Axis line and 10 sub-ticks */
      svg.appendChild(svgEl('line', { x1: 44, y1: 96, x2: 356, y2: 96, stroke: '#334155', 'stroke-width': 3 }));
      for (var k = 0; k <= 10; k++) {
        var tx = 44 + k * 31.2;
        var h = (k === 0 || k === 10) ? 16 : (k === 5 ? 12 : 7);
        svg.appendChild(svgEl('line', { x1: tx.toFixed(1), y1: 96 - h, x2: tx.toFixed(1), y2: 96 + h, stroke: k === 5 ? '#dc2626' : '#334155', 'stroke-width': (k === 0 || k === 10) ? 3 : 1.8 }));
      }
      /* Distance bars revealed ONLY after clicking Check */
      if (state.checkedZoom) {
        svg.appendChild(svgEl('line', { x1: 44, y1: 74, x2: dotX.toFixed(1), y2: 74, stroke: '#0284c7', 'stroke-width': 5, 'stroke-linecap': 'round' }));
        svg.appendChild(svgEl('line', { x1: dotX.toFixed(1), y1: 64, x2: 356, y2: 64, stroke: '#d97706', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      }
      /* Flag on selected endpoint */
      if (state.flag) {
        var fx = state.flag === 'low' ? 44 : 356;
        svg.appendChild(svgEl('line', { x1: fx, y1: 96, x2: fx, y2: 52, stroke: '#0f766e', 'stroke-width': 3 }));
        svg.appendChild(svgEl('polygon', { points: fx + ',52 ' + (fx + (state.flag === 'low' ? 18 : -18)) + ',60 ' + fx + ',68', fill: '#0f766e' }));
      }
      /* Dot for 5.368 */
      svg.appendChild(svgEl('circle', { cx: dotX.toFixed(1), cy: 96, r: 8, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 2 }));

      /* Endpoint labels */
      if (KL && KL.svg && KL.svg.biText) {
        svg.appendChild(KL.svg.biText(44, 134, { vi: lowVi, en: lowEn }, { size: 18, weight: 700, fill: '#0284c7' }));
        svg.appendChild(KL.svg.biText(356, 134, { vi: highVi, en: highEn }, { size: 18, weight: 700, fill: '#b45309' }));
      }
      wrap.appendChild(svg);

      /* Flag buttons + Check */
      var btnRow = document.createElement('div');
      btnRow.style.display = 'flex';
      btnRow.style.flexWrap = 'wrap';
      btnRow.style.gap = '8px';

      var bLow = document.createElement('button');
      bLow.type = 'button';
      bLow.setAttribute('data-role', 'flag-low');
      bLow.appendChild(biSpan('Đặt cờ mốc ' + lowVi, 'Flag ' + lowEn));
      styleBtn(bLow, state.flag === 'low');
      bLow.addEventListener('click', function () {
        state.flag = 'low';
        state.checkedZoom = false;
        clearMsg();
        render();
      });

      var bHigh = document.createElement('button');
      bHigh.type = 'button';
      bHigh.setAttribute('data-role', 'flag-high');
      bHigh.appendChild(biSpan('Đặt cờ mốc ' + highVi, 'Flag ' + highEn));
      styleBtn(bHigh, state.flag === 'high');
      bHigh.addEventListener('click', function () {
        state.flag = 'high';
        state.checkedZoom = false;
        clearMsg();
        render();
      });

      var bCheck = document.createElement('button');
      bCheck.type = 'button';
      bCheck.setAttribute('data-role', 'check-zoom');
      bCheck.appendChild(biSpan('Kiểm tra', 'Check'));
      styleBtn(bCheck, true);
      bCheck.addEventListener('click', function () {
        if (!state.flag) {
          state.msg = { vi: 'Con đặt cờ vào một trong hai mốc trước khi kiểm tra nhé.', en: 'Place your flag on one endpoint before checking.', kind: 'warn' };
          render();
          return;
        }
        state.checkedZoom = true;
        var ans = roundInt(SAMPLE, state.level);
        var picked = state.flag === 'low' ? bnd.low : bnd.high;
        if (picked === ans) {
          state.solvedLevels[state.level] = true;
          var doneCount = Object.keys(state.solvedLevels).length;
          if (doneCount >= 3 && ctx && typeof ctx.done === 'function') ctx.done('t-zoom');
          state.msg = {
            vi: doneCount >= 3 ? 'Đúng cả 3 mức. Cùng một số mà mỗi hàng cho một kết quả khác nhau.' : 'Đúng rồi, mốc này gần hơn. Con sang mức khác nhé.',
            en: doneCount >= 3 ? 'All 3 levels are right. One number gives a different result at each place.' : 'Right, this mark is closer. Now try another level.',
            kind: 'ok',
          };
        } else {
          state.msg = {
            vi: 'Con so hai đoạn màu xanh và cam từ chấm đỏ tới hai mốc: đoạn nào ngắn hơn?',
            en: 'Compare the blue and orange distance bars from the red dot to see which endpoint is closer.',
            kind: 'err',
          };
        }
        render();
      });

      btnRow.appendChild(bLow);
      btnRow.appendChild(bHigh);
      btnRow.appendChild(bCheck);
      wrap.appendChild(btnRow);
      return wrap;
    }

    function renderFindTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      var prompt = document.createElement('div');
      prompt.style.fontWeight = '600';
      prompt.appendChild(biSpan(
        'Dịch chấm đỏ. Tìm 3 số có hai chữ số thập phân cùng làm tròn thành 6,4, trong đó có số bé hơn và có số lớn hơn 6,40.',
        'Move the red dot. Find 3 different numbers with two decimal places that round to 6.4. At least one must be below 6.40 and one above.'
      ));
      wrap.appendChild(prompt);

      /* SVG line from 6.30 to 6.50 */
      var svg = svgEl('svg', { viewBox: '0 0 400 156', width: '100%', style: 'max-width:440px;display:block;margin:0 auto;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;' });
      svg.appendChild(svgEl('line', { x1: 40, y1: 82, x2: 360, y2: 82, stroke: '#334155', 'stroke-width': 3 }));
      for (var k = 0; k <= 20; k++) {
        var x = 40 + k * 16;
        var h = (k === 0 || k === 10 || k === 20) ? 16 : (k % 5 === 0 ? 11 : 6);
        svg.appendChild(svgEl('line', { x1: x, y1: 82 - h, x2: x, y2: 82 + h, stroke: k === 10 ? '#0f766e' : '#475569', 'stroke-width': k % 10 === 0 ? 3 : 1.5 }));
      }
      /* Saved markers */
      for (var s = 0; s < state.saved.length; s++) {
        var sx = 40 + ((state.saved[s] - 6300) / 200) * 320;
        svg.appendChild(svgEl('circle', { cx: sx.toFixed(1), cy: 82, r: 5.5, fill: '#16a34a' }));
      }
      /* Current cursor */
      var cx = 40 + ((state.cursor - 6300) / 200) * 320;
      svg.appendChild(svgEl('circle', { cx: cx.toFixed(1), cy: 82, r: 8, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 2 }));
      if (KL && KL.svg && KL.svg.biText) {
        svg.appendChild(KL.svg.biText(200, 26, {
          vi: 'Đang chọn: ' + formatThousandths(state.cursor, 2, ','),
          en: 'Current: ' + formatThousandths(state.cursor, 2, '.'),
        }, { size: 18, weight: 700, fill: '#dc2626' }));
        svg.appendChild(KL.svg.biText(40, 122, { vi: '6,30', en: '6.30' }, { size: 17, weight: 700, fill: '#334155' }));
        svg.appendChild(KL.svg.biText(200, 122, { vi: '6,40', en: '6.40' }, { size: 17, weight: 700, fill: '#0f766e' }));
        svg.appendChild(KL.svg.biText(360, 122, { vi: '6,50', en: '6.50' }, { size: 17, weight: 700, fill: '#334155' }));
      }
      wrap.appendChild(svg);

      /* Step controls */
      var ctrl = document.createElement('div');
      ctrl.style.display = 'flex';
      ctrl.style.flexWrap = 'wrap';
      ctrl.style.gap = '6px';
      var steps = [
        { d: -50, role: 'step-m5', vi: '−0,05', en: '−0.05' },
        { d: -10, role: 'step-m1', vi: '−0,01', en: '−0.01' },
        { d: 10, role: 'step-p1', vi: '+0,01', en: '+0.01' },
        { d: 50, role: 'step-p5', vi: '+0,05', en: '+0.05' },
      ];
      for (var i = 0; i < steps.length; i++) {
        (function (st) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', st.role);
          b.appendChild(biSpan(st.vi, st.en));
          styleBtn(b, false);
          b.addEventListener('click', function () {
            var nxt = state.cursor + st.d;
            if (nxt < 6300) nxt = 6300;
            if (nxt > 6500) nxt = 6500;
            state.cursor = nxt;
            clearMsg();
            render();
          });
          ctrl.appendChild(b);
        })(steps[i]);
      }

      var saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.setAttribute('data-role', 'save-cand');
      saveBtn.appendChild(biSpan('Lưu số này', 'Save number'));
      styleBtn(saveBtn, true);
      saveBtn.addEventListener('click', function () {
        var r = round(state.cursor, 1);
        if (r !== '6.4') {
          state.msg = {
            vi: 'Số này chưa làm tròn thành 6,4. Con nhìn xem nó gần mốc 6,3; 6,4 hay 6,5 nhất.',
            en: 'This number does not round to 6.4. Check whether it is closer to 6.3, 6.4, or 6.5.',
            kind: 'err',
          };
          render();
          return;
        }
        if (state.saved.indexOf(state.cursor) >= 0) {
          state.msg = { vi: 'Con đã lưu số này rồi, hãy dịch chấm sang số khác nhé.', en: 'Already saved; move the dot to a different number.', kind: 'warn' };
          render();
          return;
        }
        state.saved.push(state.cursor);
        var hasLow = state.saved.some(function (v) { return v < TARGET; });
        var hasHigh = state.saved.some(function (v) { return v > TARGET; });
        if (state.saved.length >= 3 && hasLow && hasHigh) {
          if (ctx && typeof ctx.done === 'function') ctx.done('t-find');
          state.msg = {
            vi: 'Xong rồi! Nhiều số ở cả hai phía của 6,40 đều làm tròn thành 6,4.',
            en: 'Done! Numbers on both sides of 6.40 round to 6.4.',
            kind: 'ok',
          };
        } else {
          state.msg = {
            vi: 'Đã lưu ' + state.saved.length + ' số. Cần ít nhất 3 số, có số bé hơn và có số lớn hơn 6,40.',
            en: 'Saved: ' + state.saved.length + '. You need at least 3, with some below and some above 6.40.',
            kind: 'ok',
          };
        }
        render();
      });
      ctrl.appendChild(saveBtn);
      wrap.appendChild(ctrl);

      var list = document.createElement('div');
      list.style.fontSize = '14px';
      list.style.color = '#334155';
      var viList = state.saved.map(function (v) { return formatThousandths(v, 2, ','); }).join(' · ') || '—';
      var enList = state.saved.map(function (v) { return formatThousandths(v, 2, '.'); }).join(' · ') || '—';
      list.appendChild(biSpan('Các số đã lưu: ' + viList, 'Saved numbers: ' + enList));
      wrap.appendChild(list);

      return wrap;
    }

    function renderPredictTab() {
      var wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.gap = '10px';

      var q = document.createElement('div');
      q.style.fontWeight = '600';
      q.appendChild(biSpan(
        'Làm tròn thẳng một lần từ số ban đầu và làm tròn nối tiếp từng hàng (phần trăm → phần mười → số tự nhiên) có luôn ra cùng kết quả không?',
        'Round once straight away, or round step by step (hundredths → tenths → whole). Do they always give the same result?'
      ));
      wrap.appendChild(q);

      var opts = [
        { id: 'always', vi: 'Luôn ra cùng một kết quả', en: 'Always gives the same result' },
        { id: 'depends', vi: 'Tuỳ từng số, có số sẽ ra khác nhau', en: 'Depends on the number; some differ' },
        { id: 'never', vi: 'Không bao giờ ra cùng kết quả', en: 'Never gives the same result' },
      ];
      for (var i = 0; i < opts.length; i++) {
        (function (opt) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'pred-' + opt.id);
          b.appendChild(biSpan(opt.vi, opt.en));
          styleBtn(b, state.predPick === opt.id);
          if (state.predRevealed) {
            b.disabled = true;
            b.style.opacity = state.predPick === opt.id ? '1' : '0.6';
          }
          b.addEventListener('click', function () {
            if (state.predRevealed) return;
            state.predPick = opt.id;
            clearMsg();
            render();
          });
          wrap.appendChild(b);
        })(opts[i]);
      }

      var revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.setAttribute('data-role', 'pred-reveal');
      revBtn.appendChild(biSpan('Xem hai đường chạy', 'Compare both paths'));
      styleBtn(revBtn, true);
      if (state.predRevealed) revBtn.disabled = true;
      revBtn.addEventListener('click', function () {
        if (!state.predPick) {
          state.msg = { vi: 'Con chọn một dự đoán trước khi xem nhé.', en: 'Pick a prediction before viewing.', kind: 'warn' };
          render();
          return;
        }
        state.predRevealed = true;
        if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
        state.msg = {
          vi: state.predPick === 'depends'
            ? 'Đúng rồi! Với 2,449, làm tròn thẳng được 2, còn làm tròn nối tiếp lại đẩy lên 3 (sai).'
            : 'Xem hình với số 2,449 nhé: làm tròn thẳng được 2 (gần 2 hơn), còn làm tròn nối tiếp đẩy lên 3 (sai).',
          en: state.predPick === 'depends'
            ? 'Right. For 2.449, rounding once gives 2, but step by step it gets pushed up to 3, which is wrong.'
            : 'Look at 2.449. Rounding once gives 2, which is closer. Step by step it gets pushed up to 3, which is wrong.',
          kind: 'ok',
        };
        render();
      });
      wrap.appendChild(revBtn);

      if (state.predRevealed) {
        var svg = svgEl('svg', { viewBox: '0 0 400 342', width: '100%', style: 'max-width:440px;display:block;margin:0 auto;background:#f8fafc;border-radius:12px;border:1.5px solid #cbd5e1;' });
        var X = function (v) { return 50 + (v - 2) * 300; };
        var jump = function (from, to, y, h, col) {
          var dir = to > from ? 1 : -1;
          svg.appendChild(svgEl('path', { d: 'M' + from + ',' + (y - 10) + ' Q' + (from + to) / 2 + ',' + (y - h) + ' ' + to + ',' + (y - 14), fill: 'none', stroke: col, 'stroke-width': 3 }));
          svg.appendChild(svgEl('polygon', { points: to + ',' + (y - 9) + ' ' + (to - 11 * dir) + ',' + (y - 17) + ' ' + (to - 2 * dir) + ',' + (y - 24), fill: col }));
        };
        [
          { y: 86, col: '#15803d', title: { vi: 'Làm tròn thẳng: 2,449 → 2', en: 'Straight: 2.449 → 2' } },
          { y: 246, col: '#b91c1c', title: { vi: 'Từng hàng: 2,449 → 2,45 → 2,5 → 3', en: 'Step by step: 2.449 → 2.45 → 2.5 → 3' } },
        ].forEach(function (r, i) {
          svg.appendChild(svgEl('line', { x1: 50, y1: r.y, x2: 350, y2: r.y, stroke: '#334155', 'stroke-width': 3 }));
          [2, 2.5, 3].forEach(function (v) {
            svg.appendChild(svgEl('line', { x1: X(v), y1: r.y - 9, x2: X(v), y2: r.y + 9, stroke: '#334155', 'stroke-width': 2.5 }));
          });
          if (i === 0) jump(X(2.449), X(2), r.y, 60, r.col);
          else { jump(X(2.449), X(2.5) + 6, r.y, 34, r.col); jump(X(2.5) + 6, X(3), r.y, 60, r.col); }
          svg.appendChild(svgEl('circle', { cx: X(2.449), cy: r.y, r: 7, fill: r.col, stroke: '#ffffff', 'stroke-width': 2 }));
          svg.appendChild(svgEl('text', { x: 50, y: r.y + 30, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#334155', text: '2' }));
          svg.appendChild(svgEl('text', { x: 350, y: r.y + 30, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#334155', text: '3' }));
          svg.appendChild(KL.svg.biText(200, r.y + 60, r.title, { size: 18, weight: 700, fill: r.col }));
        });
        wrap.appendChild(svg);
      }

      return wrap;
    }

    function render() {
      for (var t = 0; t < tabs.length; t++) {
        styleBtn(tabBtns[tabs[t].id], state.tab === tabs[t].id);
      }
      bodyEl.innerHTML = '';
      if (state.tab === 'zoom') bodyEl.appendChild(renderZoomTab());
      else if (state.tab === 'find') bodyEl.appendChild(renderFindTab());
      else bodyEl.appendChild(renderPredictTab());

      if (state.msg.vi) {
        msgEl.style.display = 'block';
        setBiText(msgEl, state.msg.vi, state.msg.en);
        msgEl.style.background = state.msg.kind === 'ok' ? '#dcfce7' : state.msg.kind === 'err' ? '#fee2e2' : '#fef9c3';
        msgEl.style.color = state.msg.kind === 'ok' ? '#14532d' : state.msg.kind === 'err' ? '#7f1d1d' : '#713f12';
      } else {
        msgEl.innerHTML = '';
        msgEl.style.display = 'none';
      }
    }

    render();
  }

  renderWidget.model = model;
  KL.registerWidget('m5-round-decimals/zoom', renderWidget);
})(typeof window !== 'undefined' ? window : globalThis);
