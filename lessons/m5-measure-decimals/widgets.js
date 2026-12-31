/* CHỜ ĐỐI CHIẾU SGK — m5-measure-decimals/widgets.js
 * Nguồn và bản quyền: 100% tự viết mới và tự vẽ SVG gốc cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.
 * Pure model attached to KL.widgets['m5-measure-decimals/ruler'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.widgets = KL.widgets || {};

  function biHtml(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  function fmtDec(val, decimals, sep) {
    var s = val.toFixed(decimals).replace(/\.?0+$/, '');
    if (s.indexOf('.') === -1 && decimals > 0) return s;
    return sep === ',' ? s.replace('.', ',') : s;
  }

  /* ---------- Pure model (exact integer base units: cm, g, ml) ---------- */
  function toDecimal(parts, unit) {
    if (!parts || typeof parts !== 'object') return null;
    if (unit === 'm') {
      var cm = (parts.m || 0) * 100 + (parts.dm || 0) * 10 + (parts.cm || 0);
      return cm / 100;
    }
    if (unit === 'km') {
      var m = (parts.km || 0) * 1000 + (parts.m || 0);
      return m / 1000;
    }
    if (unit === 'kg') {
      var g = (parts.kg || 0) * 1000 + (parts.hg || 0) * 100 + (parts.dag || 0) * 10 + (parts.g || 0);
      return g / 1000;
    }
    if (unit === 'l') {
      var ml = (parts.l || 0) * 1000 + (parts.ml || 0);
      return ml / 1000;
    }
    return null;
  }

  function fromDecimal(value, unit) {
    if (typeof value !== 'number' || !isFinite(value) || value < 0) return null;
    if (unit === 'm') {
      var totalCm = Math.round(value * 100);
      var m = Math.floor(totalCm / 100);
      var rem = totalCm % 100;
      var dm = Math.floor(rem / 10);
      var cm = rem % 10;
      return { m: m, dm: dm, cm: cm, totalCm: totalCm };
    }
    if (unit === 'km') {
      var totalM = Math.round(value * 1000);
      return { km: Math.floor(totalM / 1000), m: totalM % 1000, totalM: totalM };
    }
    if (unit === 'kg') {
      var totalG = Math.round(value * 1000);
      var kg = Math.floor(totalG / 1000);
      var r = totalG % 1000;
      var hg = Math.floor(r / 100);
      var dag = Math.floor((r % 100) / 10);
      var g = r % 10;
      return { kg: kg, hg: hg, dag: dag, g: g, remG: r, totalG: totalG };
    }
    if (unit === 'l') {
      var totalMl = Math.round(value * 1000);
      return { l: Math.floor(totalMl / 1000), ml: totalMl % 1000, totalMl: totalMl };
    }
    return null;
  }

  function position(value, maxVal) {
    var cap = maxVal || 3;
    if (value <= 0) return 0;
    if (value >= cap) return 1;
    return value / cap;
  }

  /* 6 problems: 2 zero-in-middle, 1 no-zero, 1 zero-major, 2 reverse */
  var PROBLEMS = [
    {
      id: 'p0', kind: 'forward', unit: 'm',
      parts: { m: 2, dm: 0, cm: 6 },
      labelVi: '2 m 6 cm = ? m', labelEn: '2 m 6 cm = ? m'
    },
    {
      id: 'p1', kind: 'forward', unit: 'kg',
      parts: { kg: 1, hg: 0, dag: 8, g: 0 },
      labelVi: '1 kg 80 g = ? kg', labelEn: '1 kg 80 g = ? kg'
    },
    {
      id: 'p2', kind: 'forward', unit: 'm',
      parts: { m: 1, dm: 4, cm: 5 },
      labelVi: '1 m 45 cm = ? m', labelEn: '1 m 45 cm = ? m'
    },
    {
      id: 'p3', kind: 'forward', unit: 'm',
      parts: { m: 0, dm: 0, cm: 9 },
      labelVi: '9 cm = ? m', labelEn: '9 cm = ? m'
    },
    {
      id: 'p4', kind: 'reverse', unit: 'm',
      parts: { m: 1, dm: 8, cm: 0 },
      ask: { big: 1, small: 80, unit: 'cm', choices: [8, 80, 800] },
      labelVi: 'Đổi ngược: 1,8 m = 1 m ? cm', labelEn: 'Reverse: 1.8 m = 1 m ? cm'
    },
    {
      id: 'p5', kind: 'reverse', unit: 'kg',
      parts: { kg: 2, hg: 4, dag: 0, g: 0 },
      ask: { big: 2, small: 400, unit: 'g', choices: [400, 4, 40] },
      labelVi: 'Đổi ngược: 2,4 kg = 2 kg ? g', labelEn: 'Reverse: 2.4 kg = 2 kg ? g'
    }
  ];

  var model = {
    PROBLEMS: PROBLEMS,
    toDecimal: toDecimal,
    fromDecimal: fromDecimal,
    position: position
  };

  /* ---------- DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'html') node.innerHTML = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'style') node.setAttribute('style', attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c == null) return;
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else node.appendChild(c);
      });
    }
    return node;
  }

  function btnStyle(active) {
    return 'min-height:44px;padding:8px 12px;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;' +
      'border:2px solid ' + (active ? '#1d4ed8' : '#cbd5e1') + ';' +
      'background:' + (active ? '#1d4ed8' : '#ffffff') + ';' +
      'color:' + (active ? '#ffffff' : '#1e293b') + ';';
  }

  function setBtnColors(btn, active) {
    btn.setAttribute('style', btnStyle(active));
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '';
    }
  }

  /* ---------- SVG renderers ---------- */
  function renderRulerSvg(unit, targetVal, userVal, checked) {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 138', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 138, rx: 14, fill: '#f8fafc' }, []));
    var x0 = 26, x1 = 374, w = x1 - x0, yBar = 68;
    /* Ruler body */
    svg.appendChild(KL.svg.el('rect', { x: x0, y: yBar, width: w, height: 30, rx: 4, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 2 }, []));
    /* Major & minor ticks: 0 to 3 */
    for (var i = 0; i <= 30; i++) {
      var tx = x0 + (i / 30) * w;
      var isMajor = i % 10 === 0;
      var tickH = isMajor ? 18 : 9;
      svg.appendChild(KL.svg.el('line', {
        x1: tx, y1: yBar, x2: tx, y2: yBar + tickH,
        stroke: isMajor ? '#78350f' : '#b45309',
        'stroke-width': isMajor ? 2.2 : 1.1
      }, []));
      if (isMajor) {
        svg.appendChild(KL.svg.el('text', {
          x: tx, y: yBar + 48, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1e293b'
        }, [(i / 10) + ' ' + unit]));
      }
    }

    if (checked) {
      var targetX = x0 + position(targetVal, 3) * w;
      var userX = x0 + position(userVal, 3) * w;
      /* Target marker (green) */
      svg.appendChild(KL.svg.el('line', { x1: targetX, y1: 30, x2: targetX, y2: yBar, stroke: '#15803d', 'stroke-width': 3 }, []));
      svg.appendChild(KL.svg.el('circle', { cx: targetX, cy: 26, r: 7, fill: '#15803d' }, []));
      /* User marker (blue or red) */
      var match = Math.abs(targetVal - userVal) < 0.0001;
      var col = match ? '#15803d' : '#dc2626';
      svg.appendChild(KL.svg.el('line', { x1: userX, y1: 42, x2: userX, y2: yBar + 30, stroke: col, 'stroke-width': 3, 'stroke-dasharray': match ? 'none' : '4 3' }, []));
      svg.appendChild(KL.svg.el('polygon', {
        points: (userX - 7) + ',40 ' + (userX + 7) + ',40 ' + userX + ',52',
        fill: col
      }, []));
      if (!match) {
        svg.appendChild(KL.svg.el('line', {
          x1: Math.min(targetX, userX), y1: 58, x2: Math.max(targetX, userX), y2: 58,
          stroke: '#dc2626', 'stroke-width': 2.5
        }, []));
      }
    }
    return svg;
  }

  function renderPredictSvg() {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 206', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 206, rx: 14, fill: '#f8fafc' }, []));
    var x0 = 26, w = 348;
    var w205 = Math.round(position(2.05, 3) * w);
    var w250 = Math.round(position(2.5, 3) * w);
    /* Rope 1: 2 m 5 cm = 2,05 m */
    svg.appendChild(KL.svg.biText(200, 24, { vi: '2 m 5 cm = 2,05 m', en: '2 m 5 cm = 2.05 m' }, { size: 20, weight: 800, fill: '#1d4ed8' }));
    svg.appendChild(KL.svg.el('rect', { x: x0, y: 50, width: w205, height: 18, rx: 6, fill: '#3b82f6' }, []));
    /* Rope 2: 2,5 m = 2 m 50 cm */
    svg.appendChild(KL.svg.biText(200, 94, { vi: '2,5 m = 2 m 50 cm', en: '2.5 m = 2 m 50 cm' }, { size: 20, weight: 800, fill: '#b45309' }));
    svg.appendChild(KL.svg.el('rect', { x: x0, y: 120, width: w250, height: 18, rx: 6, fill: '#f59e0b' }, []));
    svg.appendChild(KL.svg.biText(200, 166,
      { vi: 'Hơn nhau 45 cm', en: 'The difference is 45 cm' },
      { size: 20, weight: 800, fill: '#15803d' }));
    return svg;
  }

  /* ---------- Widget factory ---------- */
  function widget(container, ctx) {
    var state = {
      tab: 'ruler',
      probIdx: 0,
      digits: [null, null, null],
      checked: false,
      small: null,
      predChoice: null,
      predRevealed: false
    };

    function colsFor(unit) {
      if (unit === 'm') {
        return [
          { key: 'm', vi: 'm', en: 'm' },
          { key: 'dm', vi: 'dm', en: 'dm' },
          { key: 'cm', vi: 'cm', en: 'cm' }
        ];
      }
      return [
        { key: 'kg', vi: 'kg', en: 'kg' },
        { key: 'hg', vi: 'trăm g', en: '100 g' },
        { key: 'dag', vi: 'chục g', en: '10 g' },
        { key: 'g', vi: 'g', en: 'g' }
      ];
    }

    function resetProb(idx) {
      state.probIdx = idx;
      var cols = colsFor(PROBLEMS[idx].unit);
      state.digits = cols.map(function () { return null; });
      state.checked = false;
      state.small = null;
    }

    function currentVal(prob) {
      if (state.digits.some(function (d) { return d === null; })) return null;
      if (prob.unit === 'm') {
        return toDecimal({ m: state.digits[0], dm: state.digits[1], cm: state.digits[2] }, 'm');
      }
      return toDecimal({ kg: state.digits[0], hg: state.digits[1], dag: state.digits[2], g: state.digits[3] }, 'kg');
    }

    /** Last step of a reverse task: read the filled columns as one number of the small unit. */
    function askRow(prob) {
      var box = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      prob.ask.choices.forEach(function (n) {
        var b = el('button', { type: 'button', 'data-role': 'small-' + n, text: n + ' ' + prob.ask.unit }, []);
        setBtnColors(b, state.small === n);
        b.addEventListener('click', function () {
          state.small = n;
          if (n === prob.ask.small && ctx && typeof ctx.done === 'function') ctx.done('t-reverse');
          render();
        });
        box.appendChild(b);
      });
      if (state.small !== null) {
        var ok = state.small === prob.ask.small, cols = colsFor(prob.unit).slice(1);
        box.appendChild(el('div', {
          style: 'flex-basis:100%;border-radius:10px;padding:10px;font-weight:700;' + (ok ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fff7ed;border:2px solid #ea580c;color:#9a3412;'),
          html: ok
            ? biHtml('Đúng rồi! Các cột sau dấu phẩy ghép lại thành ' + state.small + ' ' + prob.ask.unit + '.', 'Right! The columns after the point make ' + state.small + ' ' + prob.ask.unit + '.')
            : biHtml('Chưa đúng. Con đọc các cột ' + cols.map(function (c) { return c.vi; }).join(', ') + ' từ trái sang phải.', 'Not yet. Read the columns ' + cols.map(function (c) { return c.en; }).join(', ') + ' from left to right.')
        }, []));
      }
      return box;
    }

    function render() {
      container.innerHTML = '';
      var wrap = el('div', { style: 'font-family:inherit;display:flex;flex-direction:column;gap:12px;' }, []);

      var tabs = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      [
        { id: 'ruler', role: 'tab-ruler', vi: 'Đặt vào cột', en: 'Fill the columns' },
        { id: 'predict', role: 'tab-predict', vi: 'Đoán trước', en: 'Predict' }
      ].forEach(function (t) {
        var b = el('button', { type: 'button', 'data-role': t.role, html: biHtml(t.vi, t.en) }, []);
        setBtnColors(b, state.tab === t.id);
        b.addEventListener('click', function () { state.tab = t.id; render(); });
        tabs.appendChild(b);
      });
      wrap.appendChild(tabs);

      if (state.tab === 'ruler') {
        var prob = PROBLEMS[state.probIdx];
        var cols = colsFor(prob.unit);
        var targetVal = toDecimal(prob.parts, prob.unit);

        var pBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, []);
        PROBLEMS.forEach(function (p, i) {
          var b = el('button', { type: 'button', 'data-role': 'prob-' + i, html: biHtml('Đề ' + (i + 1), 'Task ' + (i + 1)) }, []);
          setBtnColors(b, i === state.probIdx);
          b.addEventListener('click', function () { resetProb(i); render(); });
          pBar.appendChild(b);
        });
        wrap.appendChild(pBar);

        wrap.appendChild(el('div', {
          style: 'font-size:17px;font-weight:800;color:#0f172a;',
          html: biHtml(prob.labelVi, prob.labelEn)
        }, []));

        var userVal = currentVal(prob);
        wrap.appendChild(renderRulerSvg(prob.unit, targetVal, userVal || 0, state.checked && userVal !== null));

        /* Place-value column controls */
        var colRow = el('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;' }, []);
        cols.forEach(function (c, i) {
          if (i === 1) {
            colRow.appendChild(el('span', {
              style: 'font-size:26px;font-weight:800;color:#1d4ed8;padding:0 2px;',
              html: biHtml(',', '.')
            }, []));
          }
          var box = el('div', {
            style: 'display:flex;flex-direction:column;align-items:center;gap:4px;background:#f1f5f9;border:2px solid #cbd5e1;border-radius:10px;padding:8px;min-width:74px;'
          }, []);
          box.appendChild(el('div', { style: 'font-size:13px;font-weight:700;color:#475569;', html: biHtml(c.vi, c.en) }, []));
          var valDisp = el('div', {
            'data-role': 'col-val-' + i,
            style: 'font-size:24px;font-weight:800;color:' + (state.digits[i] === null ? '#94a3b8' : '#0f172a') + ';',
            text: state.digits[i] === null ? '—' : String(state.digits[i])
          }, []);
          box.appendChild(valDisp);
          var btnGrp = el('div', { style: 'display:flex;gap:4px;' }, []);
          var inc = el('button', { type: 'button', 'data-role': 'col-inc-' + i, text: '+' }, []);
          setBtnColors(inc, false);
          inc.addEventListener('click', function () {
            state.digits[i] = state.digits[i] === null ? 1 : (state.digits[i] + 1) % 10;
            state.checked = false;
            state.small = null;
            render();
          });
          var zero = el('button', { type: 'button', 'data-role': 'col-zero-' + i, text: '0' }, []);
          setBtnColors(zero, state.digits[i] === 0);
          zero.addEventListener('click', function () {
            state.digits[i] = 0;
            state.checked = false;
            state.small = null;
            render();
          });
          btnGrp.appendChild(zero);
          btnGrp.appendChild(inc);
          box.appendChild(btnGrp);
          colRow.appendChild(box);
        });
        wrap.appendChild(colRow);

        var actRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        var checkBtn = el('button', { type: 'button', 'data-role': 'check-btn', html: biHtml('Kiểm tra', 'Check') }, []);
        setBtnColors(checkBtn, true);
        checkBtn.addEventListener('click', function () {
          state.checked = true;
          var uv = currentVal(prob);
          if (uv !== null && Math.abs(uv - targetVal) < 0.0001 && prob.kind === 'forward' && ctx && typeof ctx.done === 'function') {
            ctx.done('t-forward');
          }
          render();
        });
        var resetBtn = el('button', { type: 'button', 'data-role': 'reset-btn', html: biHtml('Xóa làm lại', 'Clear') }, []);
        setBtnColors(resetBtn, false);
        resetBtn.addEventListener('click', function () { resetProb(state.probIdx); render(); });
        actRow.appendChild(checkBtn);
        actRow.appendChild(resetBtn);
        wrap.appendChild(actRow);

        if (state.checked) {
          if (userVal === null) {
            wrap.appendChild(el('div', {
              style: 'background:#fff7ed;border:2px solid #ea580c;border-radius:10px;padding:10px;font-weight:700;color:#9a3412;',
              html: biHtml('Còn cột chưa có chữ số. Cột ấy có mấy đơn vị?', 'One column has no digit yet. How many units does it hold?')
            }, []));
          } else {
            var match = Math.abs(userVal - targetVal) < 0.0001;
            if (match) {
              var decs = prob.unit === 'm' ? 2 : 3;
              wrap.appendChild(el('div', {
                style: 'background:#ecfdf5;border:2px solid #16a34a;border-radius:10px;padding:10px;font-weight:700;color:#14532d;',
                html: biHtml(
                  'Hai dấu trùng khít: ' + fmtDec(targetVal, decs, ',') + ' ' + prob.unit + '.' + (prob.ask ? ' Vậy số đo này gồm ' + prob.ask.big + ' ' + prob.unit + ' và mấy ' + prob.ask.unit + '?' : ''),
                  'The two marks match: ' + fmtDec(targetVal, decs, '.') + ' ' + prob.unit + '.' + (prob.ask ? ' So how many ' + prob.ask.unit + ' go with ' + prob.ask.big + ' ' + prob.unit + '?' : '')
                )
              }, []));
              if (prob.ask) wrap.appendChild(askRow(prob));
            } else {
              var smallUnit = prob.unit === 'm' ? 'cm' : 'g';
              var factor = prob.unit === 'm' ? 100 : 1000;
              var diff = Math.abs(Math.round(userVal * factor) - Math.round(targetVal * factor));
              wrap.appendChild(el('div', {
                style: 'background:#fef2f2;border:2px solid #dc2626;border-radius:10px;padding:10px;font-weight:700;color:#991b1b;',
                html: biHtml(
                  'Chưa trùng: hai dấu trên thước đang cách nhau ' + diff + ' ' + smallUnit + '. Con xem lại từng cột.',
                  'Not a match: the two marks are ' + diff + ' ' + smallUnit + ' apart. Look at each column again.'
                )
              }, []));
            }
          }
        }
      } else {
        wrap.appendChild(el('div', {
          style: 'font-size:16px;font-weight:700;color:#1e293b;',
          html: biHtml(
            'Đoán trước: giữa 2 m 5 cm và 2,5 m, đoạn dây nào dài hơn hay hai đoạn bằng nhau?',
            'Guess first: between 2 m 5 cm and 2.5 m, which rope is longer or are they equal?'
          )
        }, []));
        var prRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        [
          { id: '2m5cm', role: 'pred-a', vi: '2 m 5 cm dài hơn', en: '2 m 5 cm is longer' },
          { id: 'equal', role: 'pred-equal', vi: 'Bằng nhau', en: 'They are equal' },
          { id: '2.5m', role: 'pred-b', vi: '2,5 m dài hơn', en: '2.5 m is longer' }
        ].forEach(function (opt) {
          var b = el('button', { type: 'button', 'data-role': opt.role, html: biHtml(opt.vi, opt.en) }, []);
          setBtnColors(b, state.predChoice === opt.id);
          b.addEventListener('click', function () { state.predChoice = opt.id; render(); });
          prRow.appendChild(b);
        });
        wrap.appendChild(prRow);

        if (state.predChoice !== null && !state.predRevealed) {
          var revBtn = el('button', { type: 'button', 'data-role': 'pred-reveal', html: biHtml('Xem hai đoạn dây', 'Show both ropes') }, []);
          setBtnColors(revBtn, true);
          revBtn.addEventListener('click', function () {
            state.predRevealed = true;
            if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
            render();
          });
          wrap.appendChild(el('div', {}, [revBtn]));
        }

        if (state.predRevealed) {
          wrap.appendChild(renderPredictSvg());
        }
      }

      container.appendChild(wrap);
    }

    render();
  }

  widget.model = model;
  KL.widgets['m5-measure-decimals/ruler'] = widget;
})(typeof window !== 'undefined' ? window : globalThis);
