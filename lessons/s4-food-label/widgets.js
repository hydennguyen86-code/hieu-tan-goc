/* s4-food-label/fridge-check: interactive "Kiểm hàng tủ lạnh" widget.
 * 4 fridge items with drawn labels (assumed May dates, distinct from lesson March/Sept/Oct dates).
 * Buttons shift "today" (-1 / +1 day, 11/5..16/5); child sorts each item into "Dùng được / Dùng trước / Bỏ đi".
 * Pure model exposed on KL.widgets['s4-food-label/fridge-check'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#0284c7', SLATE = '#475569';
  var MIN_DAY = 11, MAX_DAY = 16, DEFAULT_DAY = 12;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function T(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(21, opt.size || 21);
    var fill = opt.fill || INK;
    var weight = opt.weight || 800;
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

  /* Assumed May dates (month 5 has 31 days).
   * Note: no bulging milk carton (in hook) and no after-opening item (in c2 & a3). */
  var ITEMS = [
    {
      id: 'juice',
      name: { vi: 'Sữa tươi (để ngoài nóng)', en: 'Fresh milk (left warm)' },
      tag: { vi: 'Cần lạnh · Để ngoài', en: 'Keep cold · Left out' },
      expDay: 25,
      expText: { vi: 'HSD: 25/05', en: 'EXP: 25 May' },
      wrongStorage: true,
      bulged: false
    },
    {
      id: 'yogurt',
      name: { vi: 'Sữa chua (còn kín)', en: 'Yogurt (sealed)' },
      tag: { vi: 'Bảo quản: ngăn mát', en: 'Storage: keep cold' },
      expDay: 14,
      expText: { vi: 'HSD: 14/05', en: 'EXP: 14 May' },
      wrongStorage: false,
      bulged: false
    },
    {
      id: 'can',
      name: { vi: 'Cá hộp (móp sâu mép)', en: 'Canned fish (seam dent)' },
      tag: { vi: 'Móp sâu mép · Rỉ sét', en: 'Deep seam dent · Rust' },
      expDay: 28,
      expText: { vi: 'HSD: 28/05', en: 'EXP: 28 May' },
      wrongStorage: false,
      bulged: true
    },
    {
      id: 'cheese',
      name: { vi: 'Phô mai (còn kín)', en: 'Cheese pack (sealed)' },
      tag: { vi: 'Bảo quản: ngăn mát', en: 'Storage: keep cold' },
      expDay: 22,
      expText: { vi: 'HSD: 22/05', en: 'EXP: 22 May' },
      wrongStorage: false,
      bulged: false
    }
  ];

  /* Drawings, 80 px tall, same outline for all. The frame is the same for every item (itemSvg), so only
   * the dent at the seam and the rust on the can, and the words of the label, tell the child anything. */
  var LINE = ' stroke="' + SLATE + '" stroke-width="3" stroke-linejoin="round"/>';
  function shape(d, fill, cls) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="' + fill + '"' + LINE; }
  function dot(cls, x, y, r, fill) { return '<circle class="' + cls + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>'; }
  var PICS = {
    juice: shape('M18,2 H54 V12 H18 Z', '#e2e8f0') + shape('M10,30 L18,12 H54 L62,30 Z', '#e2e8f0') + shape('M10,30 H62 V80 H10 Z', '#fff') +
      '<path d="M36,38 Q50,56 46,63 Q36,74 26,63 Q22,56 36,38 Z" fill="#bae6fd"/>',
    yogurt: shape('M10,20 H64 L56,80 H18 Z', '#fff') + '<path d="M14.5,40 H59.5 L57,60 H17 Z" fill="#bae6fd"/>' +
      shape('M4,11 H70 V21 H4 Z', '#e2e8f0') + shape('M70,11 H79 Q84,16 79,21 H70 Z', '#e2e8f0'),
    can: shape('M8,14 V68 Q38,84 68,68 V42 L52,31 L68,20 V14 Z', '#fff') + '<ellipse cx="38" cy="14" rx="30" ry="9" fill="#e2e8f0"' + LINE +
      '<path d="M18,54 Q32,42 46,54 Q32,66 18,54 Z M45,54 L56,46 V62 Z" fill="#bae6fd"/>' +
      shape('M68,20 L52,31 L68,42', '#cbd5e1', 'dent') +
      dot('rust', 15, 31, 3, '#b45309') + dot('rust', 22, 35, 2, '#b45309') + dot('rust', 46, 34, 2.5, '#b45309'),
    cheese: shape('M4,42 L62,14 L86,38 Z', '#fef3c7') + shape('M4,42 L86,38 V72 L4,78 Z', '#fde68a') +
      '<circle cx="26" cy="58" r="7" fill="#fef3c7" stroke="' + SLATE + '" stroke-width="2"/><circle cx="52" cy="62" r="5" fill="#fef3c7" stroke="' + SLATE + '" stroke-width="2"/><circle cx="70" cy="50" r="6" fill="#fef3c7" stroke="' + SLATE + '" stroke-width="2"/>'
  };

  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  /* Pure rule: damaged/seam-dented OR wrongStorage OR today > expDay => 'discard';
   * 0 <= expDay - today <= 2 => 'soon' (Dùng trước); else => 'ok' (Dùng được). */
  function statusFor(item, today) {
    if (item.bulged) return 'discard';
    if (item.wrongStorage) return 'discard';
    var left = item.expDay - today;
    if (left < 0) return 'discard';
    if (left <= 2) return 'soon';
    return 'ok';
  }

  function reasonFor(item, today, ok) {
    var st = statusFor(item, today);
    if (item.bulged) {
      return ok
        ? { vi: 'Đúng. Lon móp sâu ở mép dễ bị hở, vi khuẩn lọt vào. Bỏ đi và báo người lớn.', en: 'Right. A deep dent at the seam can let germs in. Discard it and tell an adult.' }
        : { vi: 'Chưa đúng. Lon bị móp sâu ở mép ghép, không dùng mà phải bỏ đi.', en: 'Not safe. The deep seam dent means discard it right away.' };
    }
    if (item.wrongStorage) {
      return ok
        ? { vi: 'Đúng. Nhãn yêu cầu giữ lạnh nhưng đã để ngoài trời nóng, nên bỏ đi.', en: 'Right. Label requires chilling, yet it was left warm, so discard.' }
        : { vi: 'Chưa đúng. Món này cần giữ lạnh mà bị để ngoài nóng, không nên dùng.', en: 'Not safe. This item needs chilling and was left warm, so discard it.' };
    }
    var left = item.expDay - today;
    if (st === 'discard') {
      return ok
        ? { vi: 'Đúng. Hôm nay ' + today + '/05 đã qua HSD ' + item.expDay + '/05 nên bỏ đi.', en: 'Right. Today ' + today + ' May is past EXP ' + item.expDay + ' May, so discard.' }
        : { vi: 'Chưa đúng. Món này đã quá hạn ' + item.expDay + '/05, cần bỏ đi.', en: 'Not safe. This item is past EXP ' + item.expDay + ' May; discard it.' };
    }
    if (st === 'soon' && left === 0) {
      return ok
        ? { vi: 'Đúng. Hôm nay là ngày cuối còn hạn, nên dùng trước.', en: 'Right. Today is the last day it is in date, so use it first.' }
        : { vi: 'Chưa đúng. Con so ngày hôm nay với HSD: đây là ngày cuối còn hạn.', en: 'Not quite. Compare today with the EXP date: this is the last day it is in date.' };
    }
    if (st === 'soon') {
      var days = left + (left === 1 ? ' day' : ' days');
      return ok
        ? { vi: 'Đúng. Còn ' + left + ' ngày tới HSD, nên xếp vào nhóm Dùng trước.', en: 'Right. Only ' + days + ' until EXP, so use it first.' }
        : { vi: 'Chưa đúng. Món này chỉ còn ' + left + ' ngày nữa là hết hạn, nên dùng trước.', en: 'Not quite. Only ' + days + ' left, so use it first.' };
    }
    return ok
      ? { vi: 'Đúng. Vỏ kín, bảo quản đúng và còn ' + left + ' ngày nữa nên dùng được.', en: 'Right. Sealed, chilled and ' + left + ' days left, so safe to use.' }
      : { vi: 'Món này vỏ kín, còn tới ' + left + ' ngày nữa mới hết hạn nên vẫn dùng được.', en: 'This sealed pack still has ' + left + ' days left, so it is safe to use.' };
  }

  var model = {
    ITEMS: ITEMS,
    MIN_DAY: MIN_DAY,
    MAX_DAY: MAX_DAY,
    DEFAULT_DAY: DEFAULT_DAY,
    itemById: itemById,
    statusFor: statusFor,
    checkChoice: function (id, today, choice) {
      var it = itemById(id);
      if (!it) return false;
      return statusFor(it, today) === choice;
    },
    allSolved: function (picks, today) {
      return ITEMS.every(function (it) { return picks && picks[it.id] === statusFor(it, today); });
    },
    itemSvg: function (item, today) {
      return '<rect x="14" y="14" width="372" height="208" rx="14" fill="#f0f9ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<g class="item-pic" transform="translate(28 76)">' + PICS[item.id] + '</g>' +
        T(256, 50, 'Hôm nay: ' + today + '/05', 'Today: ' + today + ' May', { size: 21, weight: 800, fill: SLATE }) +
        T(256, 112, item.expText.vi, item.expText.en, { size: 22, weight: 800, fill: INK }) +
        T(256, 174, item.tag.vi, item.tag.en, { size: 21, weight: 700, fill: SLATE });
    }
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function fridgeCheck(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = {
      today: DEFAULT_DAY,
      itemId: 'juice',
      picks: {},
      done: {},
      msg: { vi: 'Ngày giả sử trong tháng 5. Chọn một món, xem nhãn rồi bấm giỏ quyết định.', en: 'Assumed May dates. Pick an item, read its label, and choose a basket.' }
    };

    function markDone(id) {
      if (st.done[id]) return;
      st.done[id] = true;
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    }

    KL.ui.addStyle('s4-food-label',
      '.s4fl-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.s4fl-daybar{display:flex;align-items:center;justify-content:space-between;gap:.5rem;margin-bottom:.6rem;flex-wrap:wrap}' +
      '.s4fl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin:.6rem 0}' +
      '.s4fl-choices{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0}' +
      '.s4fl-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    var wrap = h('div.s4fl-lab');
    host.appendChild(wrap);

    var dayBar = h('div.s4fl-daybar', { 'data-role': 'daybar' });
    var body = h('div', { 'data-role': 'body' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(dayBar);
    wrap.appendChild(body);
    wrap.appendChild(msgEl);

    function shiftDay(delta) {
      var next = Math.max(MIN_DAY, Math.min(MAX_DAY, st.today + delta));
      if (next !== st.today) {
        st.today = next;
        st.picks = {};
        markDone('shift-day');
        st.msg = { vi: 'Đã đổi sang ngày ' + st.today + '/05 (giả sử). Con kiểm lại hạn các món nhé.', en: 'Shifted to ' + st.today + ' May (assumed). Re-check each item.' };
        draw();
      }
    }

    function draw() {
      KL.ui.clear(dayBar);
      var prevBtn = h('button.wk-btn', { type: 'button', 'data-day': 'prev', disabled: st.today <= MIN_DAY, onclick: function () { shiftDay(-1); } });
      setBi(prevBtn, { vi: '− 1 ngày', en: '− 1 day' });
      var dayLbl = h('div.wk-readout', { 'data-role': 'today' });
      setBi(dayLbl, { vi: 'Hôm nay: ' + st.today + '/05 (giả sử)', en: 'Today: ' + st.today + ' May (assumed)' });
      var nextBtn = h('button.wk-btn', { type: 'button', 'data-day': 'next', disabled: st.today >= MAX_DAY, onclick: function () { shiftDay(1); } });
      setBi(nextBtn, { vi: '+ 1 ngày', en: '+ 1 day' });
      dayBar.appendChild(prevBtn);
      dayBar.appendChild(dayLbl);
      dayBar.appendChild(nextBtn);

      KL.ui.clear(body);
      var cur = itemById(st.itemId);
      var svg = S.create(400, 236, { alt: cur.name });
      var g = S.el('g');
      g.innerHTML = model.itemSvg(cur, st.today);
      svg.appendChild(g);
      body.appendChild(svg);

      var grid = h('div.s4fl-grid', { 'data-role': 'items' });
      ITEMS.forEach(function (it) {
        var solved = st.picks[it.id] === statusFor(it, st.today);
        var btn = h('button.wk-btn' + (solved ? '.s4fl-ok' : ''), {
          type: 'button', 'data-item': it.id, 'aria-pressed': st.itemId === it.id ? 'true' : 'false',
          onclick: function () {
            st.itemId = it.id;
            st.msg = it.name;
            draw();
          }
        });
        setBi(btn, it.name);
        grid.appendChild(btn);
      });
      body.appendChild(grid);

      var choices = h('div.s4fl-choices', { 'data-role': 'choices' });
      [
        { id: 'ok', label: { vi: 'Dùng được', en: 'Safe to use' } },
        { id: 'soon', label: { vi: 'Dùng trước', en: 'Use first' } },
        { id: 'discard', label: { vi: 'Bỏ đi', en: 'Discard' } }
      ].forEach(function (c) {
        var btn = h('button.wk-btn', {
          type: 'button', 'data-choice': c.id,
          onclick: function () {
            var ok = model.checkChoice(cur.id, st.today, c.id);
            if (ok) {
              st.picks[cur.id] = c.id;
              markDone('judge-one');
              if (model.allSolved(st.picks, st.today)) markDone('sort-all');
            }
            st.msg = reasonFor(cur, st.today, ok);
            draw();
          }
        });
        setBi(btn, c.label);
        choices.appendChild(btn);
      });
      body.appendChild(choices);
      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  fridgeCheck.model = model;
  KL.registerWidget('s4-food-label/fridge-check', fridgeCheck);
})(typeof window !== 'undefined' ? window : globalThis);
