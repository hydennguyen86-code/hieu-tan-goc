/* s4-food-label/fridge-check: interactive "Kiểm hàng tủ lạnh" widget.
 * 4 fridge items with drawn labels (assumed May dates, distinct from lesson March/Sept/Oct dates).
 * Buttons shift "today" (-1 / +1 day, 11/5..16/5); child sorts each item into "Dùng được / Dùng trước / Bỏ đi".
 * Pure model exposed on KL.widgets['s4-food-label/fridge-check'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#0284c7', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#475569';
  var MIN_DAY = 11, MAX_DAY = 16, DEFAULT_DAY = 12;

  /* Assumed May dates (month 5 has 31 days).
   * Note: no "after-opening" item here (Rule 74: after-opening is already in c2 & a3). */
  var ITEMS = [
    {
      id: 'juice',
      name: { vi: 'Sữa tươi (để ngoài nóng)', en: 'Fresh milk (left warm)' },
      tag: { vi: 'Cần tủ mát · Để ngoài', en: 'Keep cold · Left out' },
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
      name: { vi: 'Cá hộp (nắp phồng)', en: 'Canned fish (bulging lid)' },
      tag: { vi: 'Nơi khô ráo · Phồng nắp', en: 'Dry shelf · Bulged lid' },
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

  function itemById(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }

  /* Pure rule: bulged OR wrongStorage OR today > expDay => 'discard';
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
        ? { vi: 'Đúng. Hộp bị phồng phải bỏ ngay dù còn hạn trên vỏ.', en: 'Right. Discard any bulging can even if still in date.' }
        : { vi: 'Chưa đúng. Nắp hộp đã phồng, không dùng mà phải bỏ đi.', en: 'Not safe. The bulging lid means discard it right away.' };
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
    if (st === 'soon') {
      return ok
        ? { vi: 'Đúng. Còn ' + left + ' ngày tới HSD, nên xếp vào nhóm Dùng trước.', en: 'Right. Only ' + left + ' day(s) until EXP, so eat it soon.' }
        : { vi: 'Chưa tối ưu. Món này chỉ còn ' + left + ' ngày nữa là hết hạn, nên dùng trước.', en: 'Better check: only ' + left + ' day(s) left, so mark it Use first.' };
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
      var S = KL.svg;
      var warn = item.bulged || item.wrongStorage;
      var border = warn ? RED : BLUE;
      var fill = warn ? '#fef2f2' : '#f0f9ff';
      var icon = item.bulged
        ? '<path d="M36,78 Q66,54 96,78 L96,136 L36,136 Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>'
        : '<rect x="38" y="66" width="56" height="72" rx="10" fill="#fff" stroke="' + border + '" stroke-width="3"/>';
      return '<rect x="14" y="14" width="372" height="172" rx="14" fill="' + fill + '" stroke="' + border + '" stroke-width="2.5"/>' +
        icon +
        S.t(240, 56, 'Hôm nay: ' + today + '/05', 'Today: ' + today + ' May', { size: 21, weight: 800, fill: SLATE }) +
        S.t(240, 108, item.expText.vi, item.expText.en, { size: 22, weight: 800, fill: INK }) +
        S.t(240, 158, item.tag.vi, item.tag.en, { size: 21, weight: 700, fill: warn ? RED : AMBER });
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
      msg: { vi: 'Ngày giả sử trong tháng 5. Chọn một món, xem nhãn rồi bấm giỏ quyết định.', en: 'Assumed May dates. Pick an item, read its label, and choose a basket.' }
    };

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
        ctx.done('shift-day');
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
      var svg = S.create(400, 200, { alt: cur.name });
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
              ctx.done('judge-one');
              if (model.allSolved(st.picks, st.today)) ctx.done('sort-all');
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
