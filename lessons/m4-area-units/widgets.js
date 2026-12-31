/* CHỜ ĐỐI CHIẾU SGK — m4-area-units/widgets.js
 * Nguồn và bản quyền: 100% tự viết mới và tự vẽ SVG gốc cho dự án Hiểu Tận Gốc; không sao chép hay chuyển thể từ nguồn bên ngoài.
 * Pure model attached to KL.widgets['m4-area-units/tiles'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.widgets = KL.widgets || {};

  function biHtml(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  /* ---------- Pure model ---------- */
  var UNITS = [
    { id: 'mm²', factor: 1, viName: 'mi-li-mét vuông', enName: 'square millimetres' },
    { id: 'cm²', factor: 100, viName: 'xăng-ti-mét vuông', enName: 'square centimetres' },
    { id: 'dm²', factor: 10000, viName: 'đề-xi-mét vuông', enName: 'square decimetres' },
    { id: 'm²', factor: 1000000, viName: 'mét vuông', enName: 'square metres' }
  ];

  var UNIT_MAP = {};
  UNITS.forEach(function (u) { UNIT_MAP[u.id] = u; });

  function convert(n, from, to) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) return null;
    var f = UNIT_MAP[from];
    var t = UNIT_MAP[to];
    if (!f || !t) return null;
    if (f.factor >= t.factor) {
      return n * (f.factor / t.factor);
    }
    var ratio = t.factor / f.factor;
    if (n % ratio !== 0) return null;
    return n / ratio;
  }

  var OBJECTS = [
    {
      id: 'sesame',
      vi: 'Hạt vừng',
      en: 'Sesame seed',
      fits: ['mm²'],
      noteVi: 'Hạt vừng chỉ rộng vài mm².',
      noteEn: 'A sesame seed covers just a few mm².'
    },
    {
      id: 'stamp',
      vi: 'Con tem',
      en: 'Postage stamp',
      fits: ['cm²', 'mm²'],
      noteVi: 'Con tem thường rộng khoảng 6 tới 12 cm².',
      noteEn: 'A stamp is often about 6 to 12 cm².'
    },
    {
      id: 'notebook',
      vi: 'Bìa quyển vở',
      en: 'Notebook cover',
      fits: ['cm²', 'dm²'],
      noteVi: 'Bìa vở khoảng 4 dm², tức là khoảng 400 cm².',
      noteEn: 'A notebook cover is about 4 dm², which is about 400 cm².'
    },
    {
      id: 'desk',
      vi: 'Mặt bàn học',
      en: 'Study desk top',
      fits: ['dm²'],
      noteVi: 'Mặt bàn học khoảng 60 dm², chưa tới 1 m².',
      noteEn: 'A desk top is about 60 dm², less than 1 m².'
    },
    {
      id: 'door',
      vi: 'Cánh cửa',
      en: 'Wooden door',
      fits: ['dm²', 'm²'],
      noteVi: 'Cánh cửa cao khoảng 2 m, rộng gần 1 m, nên gần 2 m².',
      noteEn: 'A door is about 2 m tall and nearly 1 m wide, so nearly 2 m².'
    },
    {
      id: 'floor',
      vi: 'Nền lớp học',
      en: 'Classroom floor',
      fits: ['m²'],
      noteVi: 'Nền lớp học rộng mấy chục mét vuông.',
      noteEn: 'A classroom floor covers tens of square metres.'
    }
  ];

  var OBJ_MAP = {};
  OBJECTS.forEach(function (o) { OBJ_MAP[o.id] = o; });

  function fits(objectId, unit) {
    var obj = OBJ_MAP[objectId];
    if (!obj) return false;
    return obj.fits.indexOf(unit) !== -1;
  }

  /** 0 when the unit fits, 1 when it is too big for the object, -1 when it is too small. */
  function misfit(objectId, unit) {
    var obj = OBJ_MAP[objectId], u = UNIT_MAP[unit];
    if (!obj || !u) return null;
    if (fits(objectId, unit)) return 0;
    return u.factor > UNIT_MAP[obj.fits[0]].factor ? 1 : -1;
  }

  var PAIRS = [
    { id: 'cm-mm', big: '1 cm²', small: '1 mm²', sideBig: '1 cm = 10 mm', scaleVi: 'Hình phóng to, không đúng cỡ thật', scaleEn: 'Zoomed in, not actual size' },
    { id: 'dm-cm', big: '1 dm²', small: '1 cm²', sideBig: '1 dm = 10 cm', scaleVi: 'Hình thu nhỏ, không đúng cỡ thật', scaleEn: 'Scaled down, not actual size' },
    { id: 'm-dm', big: '1 m²', small: '1 dm²', sideBig: '1 m = 10 dm', scaleVi: 'Hình thu nhỏ, không đúng cỡ thật', scaleEn: 'Scaled down, not actual size' }
  ];

  var model = {
    UNITS: UNITS,
    OBJECTS: OBJECTS,
    PAIRS: PAIRS,
    convert: convert,
    fits: fits,
    misfit: misfit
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
    return 'min-height:44px;padding:8px 14px;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;' +
      'border:2px solid ' + (active ? '#0f766e' : '#cbd5e1') + ';' +
      'background:' + (active ? '#0f766e' : '#ffffff') + ';' +
      'color:' + (active ? '#ffffff' : '#1e293b') + ';';
  }

  function setBtnColors(btn, active) {
    btn.setAttribute('style', btnStyle(active));
    var spans = btn.querySelectorAll('.vi, .en');
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.color = active ? '#ffffff' : '';
    }
  }

  /** Bilingual label: KL.svg.biText takes one { vi, en } value. */
  function label(x, y, vi, en, opts) { return KL.svg.biText(x, y, { vi: vi, en: en }, opts); }

  /* ---------- SVG renderers ---------- */
  function renderTileSvg(pair, rowsTiled) {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 250', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 14, fill: '#f8fafc' }, []));
    var ox = 120, oy = 38, cell = 16;
    /* Outer big square */
    svg.appendChild(KL.svg.el('rect', { x: ox, y: oy, width: 160, height: 160, fill: '#ffffff', stroke: '#0f766e', 'stroke-width': 3 }, []));
    /* Grid lines + filled rows */
    for (var r = 0; r < 10; r++) {
      for (var c = 0; c < 10; c++) {
        var filled = r < rowsTiled;
        svg.appendChild(KL.svg.el('rect', {
          x: ox + c * cell,
          y: oy + r * cell,
          width: cell,
          height: cell,
          fill: filled ? (r % 2 === 0 ? '#5eead4' : '#2dd4bf') : 'none',
          stroke: filled ? '#0f766e' : '#cbd5e1',
          'stroke-width': filled ? 1 : 0.7
        }, []));
      }
    }
    svg.appendChild(KL.svg.el('text', { x: 200, y: 26, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#0f766e' }, [pair.sideBig]));
    svg.appendChild(KL.svg.el('text', { x: 64, y: 122, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: '#1e293b' }, [pair.big]));
    svg.appendChild(KL.svg.el('text', { x: 340, y: 112, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#0f766e' }, [rowsTiled + ' / 10']));
    svg.appendChild(label(340, 134, 'hàng', 'rows', { size: 20, gap: 19, weight: 700, fill: '#475569' }));
    svg.appendChild(label(200, 222, pair.scaleVi, pair.scaleEn, { size: 20, gap: 20, weight: 600, fill: '#475569' }));
    return svg;
  }

  function renderObjectSvg(obj) {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 185', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 185, rx: 14, fill: '#f8fafc' }, []));

    if (obj.id === 'sesame') {
      /* Fingertip holding a tiny sesame seed */
      svg.appendChild(KL.svg.el('path', { d: 'M90,145 Q130,68 205,72 Q265,76 290,145 Z', fill: '#fed7aa', stroke: '#c2410c', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('ellipse', { cx: 200, cy: 96, rx: 10, ry: 5, fill: '#fef3c7', stroke: '#92400e', 'stroke-width': 1.8, transform: 'rotate(-15 200 96)' }, []));
      svg.appendChild(KL.svg.el('circle', { cx: 200, cy: 96, r: 22, fill: 'none', stroke: '#0f766e', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, []));
    } else if (obj.id === 'stamp') {
      /* Perforated postage stamp with mountain & sun */
      svg.appendChild(KL.svg.el('rect', { x: 140, y: 24, width: 120, height: 96, rx: 4, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 152, y: 34, width: 96, height: 76, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.5 }, []));
      svg.appendChild(KL.svg.el('circle', { cx: 224, cy: 54, r: 10, fill: '#facc15' }, []));
      svg.appendChild(KL.svg.el('polygon', { points: '154,110 186,64 214,110', fill: '#15803d' }, []));
      svg.appendChild(KL.svg.el('polygon', { points: '196,110 222,74 246,110', fill: '#166534' }, []));
    } else if (obj.id === 'notebook') {
      /* School notebook with spine and white label */
      svg.appendChild(KL.svg.el('rect', { x: 145, y: 20, width: 110, height: 108, rx: 6, fill: '#3b82f6', stroke: '#1d4ed8', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 145, y: 20, width: 16, height: 108, rx: 3, fill: '#1e40af' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 174, y: 40, width: 66, height: 34, rx: 4, fill: '#ffffff', stroke: '#1e3a8a', 'stroke-width': 1.5 }, []));
      svg.appendChild(KL.svg.el('line', { x1: 182, y1: 52, x2: 232, y2: 52, stroke: '#94a3b8', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('line', { x1: 182, y1: 64, x2: 224, y2: 64, stroke: '#94a3b8', 'stroke-width': 2 }, []));
    } else if (obj.id === 'desk') {
      /* Wooden study desk in 3/4 view */
      svg.appendChild(KL.svg.el('polygon', { points: '110,48 290,48 318,78 82,78', fill: '#fdba74', stroke: '#9a3412', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 96, y: 78, width: 14, height: 50, fill: '#9a3412' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 290, y: 78, width: 14, height: 50, fill: '#9a3412' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 120, y: 78, width: 10, height: 36, fill: '#7c2d12' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 270, y: 78, width: 10, height: 36, fill: '#7c2d12' }, []));
    } else if (obj.id === 'door') {
      /* Wooden panelled door with handle */
      svg.appendChild(KL.svg.el('rect', { x: 162, y: 18, width: 76, height: 112, rx: 3, fill: '#d97706', stroke: '#78350f', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 174, y: 30, width: 52, height: 36, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 1.5 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 174, y: 76, width: 52, height: 42, fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 1.5 }, []));
      svg.appendChild(KL.svg.el('circle', { cx: 228, cy: 76, r: 4, fill: '#fef08a', stroke: '#78350f', 'stroke-width': 1.5 }, []));
    } else {
      /* Classroom floor with tile grid & student desks */
      svg.appendChild(KL.svg.el('polygon', { points: '85,34 315,34 355,126 45,126', fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 2.5 }, []));
      for (var gx = 125; gx <= 275; gx += 50) {
        svg.appendChild(KL.svg.el('line', { x1: gx, y1: 34, x2: gx + (gx - 200) * 0.3, y2: 126, stroke: '#94a3b8', 'stroke-width': 1.2 }, []));
      }
      svg.appendChild(KL.svg.el('line', { x1: 68, y1: 74, x2: 332, y2: 74, stroke: '#94a3b8', 'stroke-width': 1.2 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 150, y: 20, width: 100, height: 14, rx: 2, fill: '#15803d' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 112, y: 54, width: 42, height: 18, rx: 2, fill: '#fbbf24', stroke: '#92400e', 'stroke-width': 1.2 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 246, y: 54, width: 42, height: 18, rx: 2, fill: '#fbbf24', stroke: '#92400e', 'stroke-width': 1.2 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 100, y: 88, width: 46, height: 20, rx: 2, fill: '#fbbf24', stroke: '#92400e', 'stroke-width': 1.2 }, []));
      svg.appendChild(KL.svg.el('rect', { x: 254, y: 88, width: 46, height: 20, rx: 2, fill: '#fbbf24', stroke: '#92400e', 'stroke-width': 1.2 }, []));
    }

    svg.appendChild(label(200, 154, obj.vi, obj.en, { size: 22, gap: 20, weight: 800, fill: '#1e293b' }));
    return svg;
  }

  function renderPredictSvg() {
    var svg = KL.svg.el('svg', { viewBox: '0 0 400 185', width: '100%', role: 'img' }, []);
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 185, rx: 14, fill: '#f8fafc' }, []));
    /* Two 1 dm² squares divided into 10x10 cm² grids */
    for (var sIdx = 0; sIdx < 2; sIdx++) {
      var ox = 76 + sIdx * 136, oy = 24;
      svg.appendChild(KL.svg.el('rect', { x: ox, y: oy, width: 110, height: 110, fill: '#ccfbf1', stroke: '#0f766e', 'stroke-width': 2.5 }, []));
      for (var k = 1; k < 10; k++) {
        svg.appendChild(KL.svg.el('line', { x1: ox + k * 11, y1: oy, x2: ox + k * 11, y2: oy + 110, stroke: '#5eead4', 'stroke-width': 1 }, []));
        svg.appendChild(KL.svg.el('line', { x1: ox, y1: oy + k * 11, x2: ox + 110, y2: oy + k * 11, stroke: '#5eead4', 'stroke-width': 1 }, []));
      }
    }
    svg.appendChild(label(200, 156,
      '2 dm² = 200 cm²: ô nhỏ, số lớn',
      '2 dm² = 200 cm²: smaller unit, larger number',
      { size: 20, gap: 20, weight: 800, fill: '#0f766e' }));
    return svg;
  }

  /* ---------- Widget factory ---------- */
  function widget(container, ctx) {
    var state = {
      mode: 'tile',
      pairIdx: 0,
      rowsTiled: 0,
      totalPicked: null,
      objIdx: 0,
      unitPicked: null,
      found: {},
      predChoice: null
    };

    function render() {
      container.innerHTML = '';
      var wrap = el('div', { style: 'font-family:inherit;display:flex;flex-direction:column;gap:12px;' }, []);

      var tabs = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
      [
        { id: 'tile', role: 'mode-tile', vi: 'Lát ô', en: 'Tile rows' },
        { id: 'unit', role: 'mode-unit', vi: 'Chọn đơn vị', en: 'Pick a unit' },
        { id: 'predict', role: 'mode-predict', vi: 'Đoán số đo', en: 'Predict number' }
      ].forEach(function (m) {
        var b = el('button', { type: 'button', 'data-role': m.role, html: biHtml(m.vi, m.en) }, []);
        setBtnColors(b, state.mode === m.id);
        b.addEventListener('click', function () { state.mode = m.id; render(); });
        tabs.appendChild(b);
      });
      wrap.appendChild(tabs);

      if (state.mode === 'tile') {
        var pair = PAIRS[state.pairIdx];
        var pBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, []);
        PAIRS.forEach(function (p, i) {
          var b = el('button', { type: 'button', 'data-role': 'pair-' + i, text: p.big + ' → ' + p.small }, []);
          setBtnColors(b, i === state.pairIdx);
          b.addEventListener('click', function () {
            state.pairIdx = i;
            state.rowsTiled = 0;
            state.totalPicked = null;
            render();
          });
          pBar.appendChild(b);
        });
        wrap.appendChild(pBar);

        wrap.appendChild(renderTileSvg(pair, state.rowsTiled));

        var actBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        var addBtn = el('button', { type: 'button', 'data-role': 'tile-add', html: biHtml('Lát thêm 1 hàng (10 ô)', 'Add 1 row (10 squares)') }, []);
        setBtnColors(addBtn, false);
        addBtn.addEventListener('click', function () {
          if (state.rowsTiled < 10) { state.rowsTiled += 1; render(); }
        });
        var fillBtn = el('button', { type: 'button', 'data-role': 'tile-fill', html: biHtml('Lát đủ 10 hàng', 'Fill all 10 rows') }, []);
        setBtnColors(fillBtn, false);
        fillBtn.addEventListener('click', function () {
          state.rowsTiled = 10;
          render();
        });
        var rstBtn = el('button', { type: 'button', 'data-role': 'tile-reset', html: biHtml('Lát lại', 'Reset') }, []);
        setBtnColors(rstBtn, false);
        rstBtn.addEventListener('click', function () {
          state.rowsTiled = 0;
          state.totalPicked = null;
          render();
        });
        actBar.appendChild(addBtn);
        actBar.appendChild(fillBtn);
        actBar.appendChild(rstBtn);
        wrap.appendChild(actBar);

        if (state.rowsTiled === 10) {
          wrap.appendChild(el('div', {
            style: 'font-weight:700;font-size:15px;color:#1e293b;',
            html: biHtml(
              'Đã lát kín 10 hàng, mỗi hàng 10 ô. Tổng cộng có bao nhiêu ô ' + pair.small + '?',
              'All 10 rows of 10 squares are filled. How many ' + pair.small + ' squares in total?'
            )
          }, []));
          var cRow = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, []);
          [[20, 100, 10], [100, 10, 20], [10, 20, 100]][state.pairIdx].forEach(function (val, idx) {
            var b = el('button', { type: 'button', 'data-role': 'total-' + idx, text: String(val) }, []);
            setBtnColors(b, state.totalPicked === val);
            b.addEventListener('click', function () {
              state.totalPicked = val;
              if (val === 100 && ctx && typeof ctx.done === 'function') ctx.done('t-tile');
              render();
            });
            cRow.appendChild(b);
          });
          wrap.appendChild(cRow);

          if (state.totalPicked !== null) {
            var ok = state.totalPicked === 100;
            wrap.appendChild(el('div', {
              style: 'border-radius:10px;padding:10px;font-weight:700;font-size:15px;' +
                (ok ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fef2f2;border:2px solid #dc2626;color:#991b1b;'),
              html: ok
                ? biHtml('Đúng rồi! 10 hàng × 10 ô = 100 ô, nên ' + pair.big + ' = 100 ' + pair.small.replace('1 ', '') + '.',
                    'Right! 10 rows × 10 squares = 100 squares, so ' + pair.big + ' = 100 ' + pair.small.replace('1 ', '') + '.')
                : biHtml('Thử đếm lại: 10 hàng, mỗi hàng 10 ô nhỏ.', 'Count again: 10 rows of 10 small squares.')
            }, []));
          }
        }
      } else if (state.mode === 'unit') {
        var obj = OBJECTS[state.objIdx];
        var objBar = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;' }, []);
        OBJECTS.forEach(function (o, i) {
          var b = el('button', { type: 'button', 'data-role': 'obj-' + i, html: biHtml(o.vi, o.en) }, []);
          setBtnColors(b, i === state.objIdx);
          b.addEventListener('click', function () {
            state.objIdx = i;
            state.unitPicked = null;
            render();
          });
          objBar.appendChild(b);
        });
        wrap.appendChild(objBar);

        wrap.appendChild(renderObjectSvg(obj));

        var uRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        UNITS.forEach(function (u, i) {
          var b = el('button', { type: 'button', 'data-role': 'unit-' + i, text: u.id }, []);
          setBtnColors(b, state.unitPicked === u.id);
          b.addEventListener('click', function () {
            state.unitPicked = u.id;
            if (fits(obj.id, u.id)) state.found[obj.id] = true;
            if (Object.keys(state.found).length >= 3 && ctx && typeof ctx.done === 'function') ctx.done('t-unit');
            render();
          });
          uRow.appendChild(b);
        });
        wrap.appendChild(uRow);

        if (state.unitPicked !== null) {
          var good = fits(obj.id, state.unitPicked);
          wrap.appendChild(el('div', {
            style: 'border-radius:10px;padding:10px;font-weight:700;font-size:15px;' +
              (good ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fff7ed;border:2px solid #ea580c;color:#9a3412;'),
            html: good
              ? biHtml('Hợp lí! ' + obj.noteVi, 'Good choice! ' + obj.noteEn)
              : (misfit(obj.id, state.unitPicked) > 0
                ? biHtml('Đơn vị này lớn quá: một ô vuông đã rộng hơn cả vật.', 'That unit is too big: one square is larger than the object.')
                : biHtml('Đơn vị này nhỏ quá: phải lát rất nhiều ô, số đo sẽ dài.', 'That unit is too small: it takes a great many squares and a long number.'))
          }, []));
        }
      } else {
        wrap.appendChild(el('div', {
          style: 'font-size:16px;font-weight:700;color:#1e293b;',
          html: biHtml(
            'Đoán trước: tờ giấy rộng 2 dm². Nếu đo lại bằng cm², con số sẽ lớn hơn hay nhỏ hơn 2?',
            'Guess first: a sheet has area 2 dm². Measured in cm², will the number be bigger or smaller than 2?'
          )
        }, []));
        var prRow = el('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;' }, []);
        [
          { id: 'bigger', role: 'pred-bigger', vi: 'Lớn hơn 2', en: 'Bigger than 2' },
          { id: 'same', role: 'pred-same', vi: 'Vẫn bằng 2', en: 'Still 2' },
          { id: 'smaller', role: 'pred-smaller', vi: 'Nhỏ hơn 2', en: 'Smaller than 2' }
        ].forEach(function (opt) {
          var b = el('button', { type: 'button', 'data-role': opt.role, html: biHtml(opt.vi, opt.en) }, []);
          setBtnColors(b, state.predChoice === opt.id);
          b.addEventListener('click', function () {
            state.predChoice = opt.id;
            if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
            render();
          });
          prRow.appendChild(b);
        });
        wrap.appendChild(prRow);

        if (state.predChoice !== null) {
          var right = state.predChoice === 'bigger';
          wrap.appendChild(el('div', {
            style: 'border-radius:10px;padding:10px;font-weight:700;font-size:15px;' +
              (right ? 'background:#ecfdf5;border:2px solid #16a34a;color:#14532d;' : 'background:#fff7ed;border:2px solid #ea580c;color:#9a3412;'),
            html: right
              ? biHtml('Đúng rồi! Ô cm² nhỏ hơn nên cần tới 200 ô mới phủ kín 2 dm².', 'Right! Each cm² is smaller, so 200 squares cover 2 dm².')
              : biHtml('Xem hình: ô cm² nhỏ hơn nhiều nên số ô đếm được lớn hơn hẳn (200).', 'Look at the picture: cm² squares are much smaller, so the count is much bigger (200).')
          }, []));
          wrap.appendChild(renderPredictSvg());
        }
      }

      container.appendChild(wrap);
    }

    render();
  }

  widget.model = model;
  KL.widgets['m4-area-units/tiles'] = widget;
})(typeof window !== 'undefined' ? window : globalThis);
