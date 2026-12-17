/* c6-materials/pick-material — Choose the right material for everyday objects.
 * Pure model: materialOf(item) returns material id, properties, and explanation.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', RED = '#dc2626';

  var ITEMS = {
    'pot-body':   { vi: 'Thân nồi nấu',       en: 'Cooking pot body',    mat: 'metal',   prop: { vi: 'dẫn nhiệt tốt, cứng và bền', en: 'conducts heat well, hard and durable' } },
    'wire-coat':  { vi: 'Vỏ bọc dây điện',    en: 'Electric wire sheath', mat: 'plastic', prop: { vi: 'dẻo, nhẹ, không dẫn điện (cách điện)', en: 'flexible, light, does not conduct electricity' } },
    'window':     { vi: 'Cửa kính lấy sáng',  en: 'Glass window pane',   mat: 'glass',   prop: { vi: 'trong suốt, cho ánh sáng đi qua', en: 'transparent, lets light pass through' } },
    'tire':       { vi: 'Lốp xe đạp',         en: 'Bicycle tire',        mat: 'rubber',  prop: { vi: 'đàn hồi, bền, không thấm nước', en: 'elastic, durable, waterproof' } },
    'pot-handle': { vi: 'Quai cầm chảo',      en: 'Pan handle',          mat: 'wood',    prop: { vi: 'dẫn nhiệt kém, bền, dễ tạo hình', en: 'poor heat conductor, sturdy, easy to shape' } },
    'tea-cup':    { vi: 'Bát, ấm pha trà',    en: 'Tea pot & bowl',      mat: 'ceramic', prop: { vi: 'không bị ăn mòn, dẫn nhiệt kém', en: 'corrosion-resistant, poor heat conductor' } }
  };

  var MATERIALS = {
    metal:   { vi: 'Kim loại',  en: 'Metal',   color: '#2563eb' },
    plastic: { vi: 'Nhựa',      en: 'Plastic', color: '#ea580c' },
    glass:   { vi: 'Thủy tinh', en: 'Glass',   color: '#0891b2' },
    rubber:  { vi: 'Cao su',    en: 'Rubber',  color: '#334155' },
    wood:    { vi: 'Gỗ',        en: 'Wood',    color: '#b45309' },
    ceramic: { vi: 'Gốm, sứ',   en: 'Ceramic', color: '#16a34a' }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function materialOf(item) {
    var info = ITEMS[item];
    if (!info) return null;
    return {
      item: item,
      material: info.mat,
      label: MATERIALS[info.mat],
      prop: info.prop
    };
  }

  function renderSvg(curItem, chosenMat) {
    var res = materialOf(curItem);
    var correct = chosenMat && res && chosenMat === res.material;
    var col = correct ? GREEN : (chosenMat ? RED : BLUE);
    var matVi = chosenMat ? MATERIALS[chosenMat].vi : 'Chọn vật liệu?';
    var matEn = chosenMat ? MATERIALS[chosenMat].en : 'Pick material?';
    var rBg = correct ? '#dcfce7' : (chosenMat ? '#fee2e2' : '#eff6ff');

    var s = '<svg viewBox="0 0 360 156" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="156" rx="14" fill="' + PAPER + '"/>';
    s += '<rect x="14" y="28" width="144" height="100" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="86" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">' + esc(ITEMS[curItem].vi) + '</text>' +
      '<text class="en" x="86" y="94" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(ITEMS[curItem].en) + '</text>' +
      '</g>';
    s += '<line x1="166" y1="78" x2="188" y2="78" stroke="' + col + '" stroke-width="4"/>';
    s += '<polygon points="186,70 200,78 186,86" fill="' + col + '"/>';
    s += '<rect x="206" y="28" width="140" height="100" rx="12" fill="' + rBg + '" stroke="' + col + '" stroke-width="2.5"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="276" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="' + col + '">' + esc(matVi) + '</text>' +
      '<text class="en" x="276" y="94" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(matEn) + '</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('c6-mat-pick',
      '.c6mt-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.c6mt-svg svg{display:block;width:100%;max-width:380px}'
    );

    var curItem = 'pot-body';
    var chosenMat = null;
    var triedItems = { 'pot-body': true };
    var matchedCount = 0;

    var wrap = h('div.c6mt-wrap');
    var svgHost = h('div.c6mt-svg', { 'data-role': 'canvas' });
    var itemRow = h('div.wk-seg');
    var matRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function draw() {
      svgHost.innerHTML = renderSvg(curItem, chosenMat);
      ui.clear(itemRow);
      Object.keys(ITEMS).forEach(function (k) {
        itemRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'item-' + k,
          'aria-pressed': String(curItem === k),
          onclick: function () {
            curItem = k;
            chosenMat = null;
            triedItems[k] = true;
            if (Object.keys(triedItems).length >= 2 && ctx && ctx.done) ctx.done('pick-item');
            draw();
          }
        }, bi({ vi: ITEMS[k].vi, en: ITEMS[k].en })));
      });
      ui.clear(matRow);
      Object.keys(MATERIALS).forEach(function (m) {
        matRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'mat-' + m,
          'aria-pressed': String(chosenMat === m),
          onclick: function () {
            chosenMat = m;
            var res = materialOf(curItem);
            if (res && res.material === m) {
              matchedCount++;
              if (matchedCount >= 2 && ctx && ctx.done) ctx.done('match-material');
            }
            draw();
          }
        }, bi({ vi: MATERIALS[m].vi, en: MATERIALS[m].en })));
      });

      var res = materialOf(curItem);
      var correct = chosenMat && res && chosenMat === res.material;
      if (!chosenMat) {
        say({
          vi: 'Hãy chọn vật liệu phù hợp nhất cho "' + ITEMS[curItem].vi + '".',
          en: 'Pick the best material for "' + ITEMS[curItem].en + '".'
        });
      } else if (correct) {
        say({
          vi: 'Đúng rồi! ' + MATERIALS[res.material].vi + ' có tính chất: ' + res.prop.vi + '.',
          en: 'Correct! ' + MATERIALS[res.material].en + ' is: ' + res.prop.en + '.'
        });
      } else {
        say({
          vi: 'Chưa phù hợp. Gợi ý: đồ vật này cần vật liệu ' + res.prop.vi + '.',
          en: 'Not quite. Hint: this object needs a material that is ' + res.prop.en + '.'
        });
      }
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: 'Chọn đồ vật rồi ghép vật liệu phù hợp:', en: 'Pick an object and match its material:' })));
    wrap.appendChild(svgHost);
    wrap.appendChild(itemRow);
    wrap.appendChild(matRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { materialOf: materialOf, ITEMS: ITEMS, MATERIALS: MATERIALS, renderSvg: renderSvg };
  KL.registerWidget('c6-materials/pick-material', mount);
})(typeof window !== 'undefined' ? window : globalThis);
