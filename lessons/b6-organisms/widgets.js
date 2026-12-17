/* b6-organisms/level-order — Order the 5 levels of multicellular organisation from smallest to largest.
 * Pure model: levelOrder() returns the canonical 5-level array; checkOrder(arr) verifies student sequence.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  var LEVELS = [
    { id: 'cell',     vi: 'Tế bào',      en: 'Cell',         ex: { vi: 'tế bào cơ, tế bào biểu bì', en: 'muscle cell, epidermal cell' } },
    { id: 'tissue',   vi: 'Mô',          en: 'Tissue',       ex: { vi: 'mô cơ, mô mạch gỗ', en: 'muscle tissue, xylem tissue' } },
    { id: 'organ',    vi: 'Cơ quan',     en: 'Organ',        ex: { vi: 'dạ dày, tim, lá, rễ', en: 'stomach, heart, leaf, root' } },
    { id: 'system',   vi: 'Hệ cơ quan',  en: 'Organ system', ex: { vi: 'hệ hô hấp, hệ rễ, hệ chồi', en: 'respiratory system, root/shoot system' } },
    { id: 'organism', vi: 'Cơ thể',      en: 'Organism',     ex: { vi: 'con thỏ, cây hoa mai, người', en: 'rabbit, apricot tree, human' } }
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function levelOrder() {
    return LEVELS.map(function (lv) { return lv.id; });
  }

  function checkOrder(seq) {
    var target = levelOrder();
    if (!Array.isArray(seq) || seq.length !== target.length) return false;
    for (var i = 0; i < target.length; i++) {
      if (seq[i] !== target[i]) return false;
    }
    return true;
  }

  function renderSvg(picked) {
    var s = '<svg viewBox="0 0 360 186" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="186" rx="14" fill="' + PAPER + '"/>';
    s += '<g class="bi-svg">' +
      '<text class="vi" x="180" y="22" text-anchor="middle" font-size="15" font-weight="800" fill="' + INK + '">Thứ tự từ nhỏ đến lớn (' + picked.length + '/5)</text>' +
      '<text class="en" x="180" y="39" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Smallest to largest (' + picked.length + '/5)</text>' +
      '</g>';

    var target = levelOrder();
    for (var i = 0; i < 5; i++) {
      var col = i < 3 ? i : i - 3;
      var x = i < 3 ? (14 + col * 114) : (70 + col * 114);
      var y = i < 3 ? 54 : 120;
      var id = picked[i];
      var lv = null;
      if (id) {
        for (var j = 0; j < LEVELS.length; j++) if (LEVELS[j].id === id) lv = LEVELS[j];
      }
      var right = id && id === target[i];
      var stroke = !id ? '#cbd5e1' : (right ? GREEN : RED);
      var fill = !id ? '#ffffff' : (right ? '#dcfce7' : '#fee2e2');
      s += '<rect x="' + x + '" y="' + y + '" width="104" height="54" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>';
      if (lv) {
        s += '<g class="bi-svg">' +
          '<text class="vi" x="' + (x + 52) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + stroke + '">' + (i + 1) + '. ' + esc(lv.vi) + '</text>' +
          '<text class="en" x="' + (x + 52) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">' + esc(lv.en) + '</text>' +
          '</g>';
      } else {
        s += '<g class="bi-svg">' +
          '<text class="vi" x="' + (x + 52) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="15" font-weight="700" fill="' + MUTED + '">Cấp ' + (i + 1) + '</text>' +
          '<text class="en" x="' + (x + 52) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="15" font-weight="600" fill="' + MUTED + '">Step ' + (i + 1) + '</text>' +
          '</g>';
      }
    }
    s += '</svg>';
    return s;
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-org-order',
      '.b6or-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.b6or-svg svg{display:block;width:100%;max-width:380px}'
    );

    var picked = [];
    var displayOrder = ['organ', 'cell', 'organism', 'tissue', 'system'];
    var wrap = h('div.b6or-wrap');
    var svgHost = h('div.b6or-svg', { 'data-role': 'canvas' });
    var btnRow = h('div.wk-seg');
    var actRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function findLv(id) {
      for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
      return null;
    }

    function draw() {
      svgHost.innerHTML = renderSvg(picked);
      ui.clear(btnRow);
      displayOrder.forEach(function (id) {
        var lv = findLv(id);
        var used = picked.indexOf(id) >= 0;
        btnRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'lv-' + id,
          'aria-pressed': String(used),
          disabled: used,
          onclick: function () {
            if (picked.indexOf(id) >= 0) return;
            picked.push(id);
            if (picked.length >= 2 && ctx && ctx.done) ctx.done('start-order');
            if (checkOrder(picked) && ctx && ctx.done) ctx.done('full-order');
            draw();
          }
        }, bi({ vi: lv.vi, en: lv.en })));
      });

      ui.clear(actRow);
      actRow.appendChild(h('button', {
        type: 'button',
        'data-role': 'reset',
        onclick: function () { picked = []; draw(); }
      }, bi({ vi: 'Xếp lại từ đầu', en: 'Reset order' })));

      if (picked.length === 0) {
        say({
          vi: 'Bấm lần lượt các thẻ để xếp 5 cấp tổ chức từ nhỏ nhất đến lớn nhất.',
          en: 'Tap cards in order from the smallest level to the largest.'
        });
      } else if (picked.length < 5) {
        var last = findLv(picked[picked.length - 1]);
        var idx = picked.length - 1;
        var ok = picked[idx] === levelOrder()[idx];
        if (ok) {
          say({
            vi: 'Đúng vị trí ' + (idx + 1) + '! ' + last.vi + ' (ví dụ: ' + last.ex.vi + '). Chọn cấp tiếp theo.',
            en: 'Right at step ' + (idx + 1) + '! ' + last.en + ' (e.g., ' + last.ex.en + '). Pick the next level.'
          });
        } else {
          say({
            vi: 'Vị trí ' + (idx + 1) + ' chưa đúng. Hãy bấm "Xếp lại từ đầu" và bắt đầu từ đơn vị nhỏ nhất là tế bào.',
            en: 'Step ' + (idx + 1) + ' is out of order. Tap Reset and start from the smallest unit: cell.'
          });
        }
      } else if (checkOrder(picked)) {
        say({
          vi: 'Hoàn hảo! Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể.',
          en: 'Perfect! Cell → Tissue → Organ → Organ system → Organism.'
        });
      } else {
        say({
          vi: 'Thứ tự chưa chuẩn (ô đỏ bị lệch). Bấm "Xếp lại từ đầu" để thử lại nhé!',
          en: 'Not quite in order (red boxes are misplaced). Tap Reset to try again!'
        });
      }
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: 'Xếp 5 cấp độ tổ chức cơ thể đa bào từ nhỏ đến lớn:',
      en: 'Order the 5 levels of a multicellular organism from smallest to largest:'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(btnRow);
    wrap.appendChild(actRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { levelOrder: levelOrder, checkOrder: checkOrder, LEVELS: LEVELS, renderSvg: renderSvg };
  KL.registerWidget('b6-organisms/level-order', mount);
})(typeof window !== 'undefined' ? window : globalThis);
