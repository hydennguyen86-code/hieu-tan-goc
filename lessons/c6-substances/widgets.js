/* c6-substances/sort-lab - Interactive classifier for objects (natural/man-made, living/non-living)
 * and properties (physical vs chemical) for KHTN 6 Lesson 9 (Sự đa dạng của chất).
 * Click-to-place UI works cleanly with keyboard and small screens. Pure model has zero DOM dependency.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Two sets of five cards per tab. The orders are chosen so that no repeating
   * left/right rhythm of two or three clicks gets a whole set right. */
  var OBJECT_CARDS = [
    { id: 'bamboo', set: 0, origin: 'natural', living: 'living',
      label: { vi: 'Cây tre', en: 'Bamboo plant' },
      explainOrigin: { vi: 'Cây tre mọc trong tự nhiên, không do con người chế tạo.', en: 'Bamboo grows in nature rather than being manufactured.' },
      explainLiving: { vi: 'Cây tre trao đổi chất, lớn lên và sinh sản nên là vật sống.', en: 'Bamboo exchanges matter, grows, and reproduces, so it is living.' } },
    { id: 'pebble', set: 0, origin: 'natural', living: 'nonliving',
      label: { vi: 'Hòn đá cuội', en: 'River pebble' },
      explainOrigin: { vi: 'Đá cuội hình thành sẵn trong tự nhiên.', en: 'A river pebble forms naturally.' },
      explainLiving: { vi: 'Đá cuội không trao đổi chất, không lớn lên hay sinh sản nên là vật không sống.', en: 'A pebble does not exchange matter, grow or reproduce, so it is non-living.' } },
    { id: 'glass-cup', set: 0, origin: 'manmade', living: 'nonliving',
      label: { vi: 'Cốc thuỷ tinh', en: 'Glass cup' },
      explainOrigin: { vi: 'Cốc thuỷ tinh do con người nấu chảy và tạo hình.', en: 'People melt and shape glass to make a cup.' },
      explainLiving: { vi: 'Cốc thuỷ tinh không lớn lên hay sinh sản nên là vật không sống.', en: 'A glass cup does not grow or reproduce, so it is non-living.' } },
    { id: 'bowl', set: 0, origin: 'manmade', living: 'nonliving',
      label: { vi: 'Cái bát sứ', en: 'Ceramic bowl' },
      explainOrigin: { vi: 'Bát sứ do người thợ nặn rồi nung mới có.', en: 'A potter shapes and fires a ceramic bowl.' },
      explainLiving: { vi: 'Bát sứ không lớn lên hay sinh sản nên là vật không sống.', en: 'A ceramic bowl cannot grow or reproduce, so it is non-living.' } },
    { id: 'fish', set: 0, origin: 'natural', living: 'living',
      label: { vi: 'Con cá chép', en: 'Carp (a fish)' },
      explainOrigin: { vi: 'Cá chép là sinh vật có sẵn trong tự nhiên.', en: 'A carp is an animal found in nature.' },
      explainLiving: { vi: 'Cá chép hô hấp, lớn lên và sinh sản nên là vật sống.', en: 'A carp breathes, grows, and reproduces, so it is living.' } },

    { id: 'jumper', set: 1, origin: 'manmade', living: 'nonliving',
      label: { vi: 'Áo len', en: 'Woollen jumper' },
      explainOrigin: { vi: 'Áo len do con người đan hoặc dệt.', en: 'People knit or weave a woollen jumper.' },
      explainLiving: { vi: 'Áo len không lớn lên, không sinh sản nên là vật không sống.', en: 'A jumper does not grow or reproduce, so it is non-living.' } },
    { id: 'cloud', set: 1, origin: 'natural', living: 'nonliving',
      label: { vi: 'Đám mây', en: 'Cloud' },
      explainOrigin: { vi: 'Mây tự hình thành trên trời, không do con người làm ra.', en: 'A cloud forms in the sky by itself; people do not make it.' },
      explainLiving: { vi: 'Mây bay là nhờ gió, to ra là do thêm nhiều giọt nước. Mây không trao đổi chất, không sinh sản nên là vật không sống.', en: 'Wind moves a cloud, and it gets bigger only as more droplets gather. It does not exchange matter or reproduce, so it is non-living.' } },
    { id: 'key', set: 1, origin: 'manmade', living: 'nonliving',
      label: { vi: 'Chiếc chìa khoá', en: 'Door key' },
      explainOrigin: { vi: 'Chìa khoá do con người cắt và dũa theo ổ khoá.', en: 'People cut and file a key to fit its lock.' },
      explainLiving: { vi: 'Chìa khoá không lớn lên, không sinh sản nên là vật không sống.', en: 'A key does not grow or reproduce, so it is non-living.' } },
    { id: 'moss', set: 1, origin: 'natural', living: 'living',
      label: { vi: 'Đám rêu trên đá', en: 'Moss on a rock' },
      explainOrigin: { vi: 'Rêu tự mọc ở chỗ ẩm, không do con người làm ra.', en: 'Moss grows by itself in damp places; people do not make it.' },
      explainLiving: { vi: 'Rêu đứng yên một chỗ nhưng vẫn trao đổi chất, lớn lên và sinh sản nên là vật sống.', en: 'Moss stays in one place, yet it exchanges matter, grows and reproduces, so it is living.' } },
    { id: 'earthworm', set: 1, origin: 'natural', living: 'living',
      label: { vi: 'Con giun đất', en: 'Earthworm' },
      explainOrigin: { vi: 'Giun đất là sinh vật có sẵn trong tự nhiên.', en: 'An earthworm is an animal found in nature.' },
      explainLiving: { vi: 'Giun đất hô hấp, lớn lên và sinh sản nên là vật sống.', en: 'An earthworm breathes, grows and reproduces, so it is living.' } }
  ];

  var PROP_CARDS = [
    { id: 'sugar-dissolve', set: 0, propType: 'physical',
      label: { vi: 'Đường tan trong nước', en: 'Sugar dissolving in water' },
      explain: { vi: 'Vẫn là đường và nước, không tạo chất mới → tính chất vật lí.', en: 'Still sugar and water, no new substance forms → physical property.' } },
    { id: 'copper-conduct', set: 0, propType: 'physical',
      label: { vi: 'Dây đồng dẫn điện tốt', en: 'Copper wire conducts electricity' },
      explain: { vi: 'Dẫn điện không biến đồng thành chất khác → tính chất vật lí.', en: 'Conducting electricity does not turn copper into another substance → physical property.' } },
    { id: 'sugar-burn', set: 0, propType: 'chemical',
      label: { vi: 'Đường đun nóng cháy thành than đen', en: 'Sugar burning into black char' },
      explain: { vi: 'Đường không còn, tạo ra chất mới là than đen → tính chất hoá học.', en: 'The sugar is gone and a new substance, black char, forms → chemical property.' } },
    { id: 'choco-melt', set: 0, propType: 'physical',
      label: { vi: 'Sôcôla chảy mềm khi trời nóng', en: 'Chocolate goes soft in hot weather' },
      explain: { vi: 'Vẫn là sôcôla, chỉ mềm ra → tính chất vật lí.', en: 'Still chocolate, only softer → physical property.' } },
    { id: 'iron-rust', set: 0, propType: 'chemical',
      label: { vi: 'Đinh sắt để lâu bị gỉ nâu xốp', en: 'Iron nail rusting into brown flakes' },
      explain: { vi: 'Sắt biến đổi thành chất mới là gỉ sắt → tính chất hoá học.', en: 'Iron turns into a new substance (rust) → chemical property.' } },

    { id: 'wax-melt', set: 1, propType: 'physical',
      label: { vi: 'Sáp nến mềm ra khi để chỗ nóng', en: 'Candle wax softens in a hot place' },
      explain: { vi: 'Vẫn là sáp, để nguội lại cứng như cũ → tính chất vật lí.', en: 'Still wax; it hardens again when cool → physical property.' } },
    { id: 'leaf-rot', set: 1, propType: 'chemical',
      label: { vi: 'Lá rụng ủ lâu mục thành phân bón', en: 'Fallen leaves slowly rot into compost' },
      explain: { vi: 'Các chất trong lá biến đổi thành những chất mới → tính chất hoá học.', en: 'Substances in the leaves change into new ones → chemical property.' } },
    { id: 'rice-spoil', set: 1, propType: 'chemical',
      label: { vi: 'Cơm để lâu ngày bị thiu', en: 'Cooked rice left too long goes off' },
      explain: { vi: 'Vi khuẩn làm cơm biến đổi, sinh ra những chất mới, không chỉ đổi mùi → tính chất hoá học. Cơm thiu thì không ăn.', en: 'Bacteria change the rice and new substances form, not just a new smell → chemical property. Do not eat rice that has gone off.' } },
    { id: 'glass-clear', set: 1, propType: 'physical',
      label: { vi: 'Thuỷ tinh cho ánh sáng đi qua', en: 'Glass lets light through' },
      explain: { vi: 'Ánh sáng đi qua, thuỷ tinh vẫn là thuỷ tinh → tính chất vật lí.', en: 'Light passes and the glass is still glass → physical property.' } },
    { id: 'rubber-stretch', set: 1, propType: 'physical',
      label: { vi: 'Dây chun kéo dài rồi co lại', en: 'A rubber band stretches and springs back' },
      explain: { vi: 'Chỉ đổi hình dạng, dây vẫn là cao su → tính chất vật lí.', en: 'Only the shape changes; the band is still rubber → physical property.' } }
  ];

  var NEED = 3;

  /* cards(mode) -> all ten cards of a tab; cards(mode, set) -> the five of one set */
  function cards(mode, set) {
    var all = mode === 'props' ? PROP_CARDS : OBJECT_CARDS;
    return all.filter(function (c) { return set === undefined || c.set === set; });
  }

  /* Result of one round of one set: rec = { cardId: { bucket, ok } } (first clicks only) */
  function tally(mode, set, rec) {
    var groups = {}, right = 0, seen = 0, list = cards(mode, set);
    list.forEach(function (c) {
      var r = rec[c.id];
      if (!r) return;
      seen++;
      if (r.ok) { right++; groups[r.bucket] = true; }
    });
    return {
      right: right, seen: seen, total: list.length, finished: seen === list.length,
      pass: right >= NEED && Object.keys(groups).length === 2,
      full: right === list.length
    };
  }

  function kindOf(id) {
    for (var i = 0; i < OBJECT_CARDS.length; i++) {
      if (OBJECT_CARDS[i].id === id) {
        return { origin: OBJECT_CARDS[i].origin, living: OBJECT_CARDS[i].living };
      }
    }
    return null;
  }

  function propertyType(id) {
    for (var i = 0; i < PROP_CARDS.length; i++) {
      if (PROP_CARDS[i].id === id) return PROP_CARDS[i].propType;
    }
    return null;
  }

  function check(placement) {
    if (!placement || !placement.mode || !placement.id || !placement.bucket) {
      return { ok: false, expected: null };
    }
    if (placement.mode === 'origin') {
      var k1 = kindOf(placement.id);
      return { ok: !!(k1 && k1.origin === placement.bucket), expected: k1 ? k1.origin : null };
    }
    if (placement.mode === 'living') {
      var k2 = kindOf(placement.id);
      return { ok: !!(k2 && k2.living === placement.bucket), expected: k2 ? k2.living : null };
    }
    if (placement.mode === 'props') {
      var pt = propertyType(placement.id);
      return { ok: !!(pt && pt === placement.bucket), expected: pt };
    }
    return { ok: false, expected: null };
  }

  var model = {
    OBJECT_CARDS: OBJECT_CARDS,
    PROP_CARDS: PROP_CARDS,
    NEED: NEED,
    cards: cards,
    tally: tally,
    kindOf: kindOf,
    propertyType: propertyType,
    check: check
  };

  var MODES = [
    { id: 'origin', label: { vi: 'Tự nhiên / Nhân tạo', en: 'Natural / Man-made' },
      buckets: [
        { id: 'natural', label: { vi: 'Vật thể tự nhiên', en: 'Natural object' } },
        { id: 'manmade', label: { vi: 'Vật thể nhân tạo', en: 'Man-made object' } }
      ] },
    { id: 'living', label: { vi: 'Vật sống / Không sống', en: 'Living / Non-living' },
      buckets: [
        { id: 'living', label: { vi: 'Vật sống', en: 'Living thing' } },
        { id: 'nonliving', label: { vi: 'Vật không sống', en: 'Non-living thing' } }
      ] },
    { id: 'props', label: { vi: 'Tính chất vật lí / Hoá học', en: 'Physical / Chemical' },
      buckets: [
        { id: 'physical', label: { vi: 'Tính chất vật lí', en: 'Physical property' } },
        { id: 'chemical', label: { vi: 'Tính chất hoá học', en: 'Chemical property' } }
      ] }
  ];

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('c6-substances-w',
      '.c6s-box{display:flex;flex-direction:column;gap:12px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px}' +
      '.c6s-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}' +
      '.c6s-tabs{display:flex;flex-wrap:wrap;gap:8px}' +
      '.c6s-tab{min-height:44px;padding:7px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;cursor:pointer;font-weight:700;font-size:14px}' +
      '.c6s-box .c6s-tab[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}' +
      '.c6s-set{min-height:44px;padding:6px 12px;border:1.5px solid #94a3b8;border-radius:8px;background:#e2e8f0;color:#1e293b;cursor:pointer;font-weight:700;font-size:14px}' +
      '.c6s-name{font-weight:800;font-size:15px;color:#334155}' +
      '.c6s-list{display:flex;flex-direction:column;gap:8px}' +
      '.c6s-card{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px}' +
      '.c6s-card.ok{border-color:#15803d;background:#f0fdf4}' +
      '.c6s-card.bad{border-color:#dc2626;background:#fef2f2}' +
      '.c6s-btns{display:flex;gap:6px;flex-wrap:wrap}' +
      '.c6s-box .wk-seg button{min-height:44px}' +
      '.c6s-pick{min-height:44px;padding:6px 10px;border:1.5px solid #94a3b8;border-radius:8px;background:#fff;cursor:pointer;font-weight:700;font-size:14px}' +
      '.c6s-pick:disabled{opacity:.55;cursor:not-allowed}' +
      '.c6s-box .c6s-pick[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1e293b;opacity:1}' +
      '.c6s-msg{padding:10px 12px;background:#eff6ff;border-left:4px solid #1d4ed8;border-radius:8px;font-size:15px}'
    );

    var TASK = { origin: 'sort-origin', living: 'sort-living', props: 'sort-props' };
    var state = {
      mode: 'origin',
      set: { origin: 0, living: 0, props: 0 },
      rec: { origin: [{}, {}], living: [{}, {}], props: [{}, {}] }
    };
    var openBtns = [];

    var rootEl = ui.h('div.c6s-box');
    var topBar = ui.h('div.c6s-top');
    var tabRow = ui.h('div.c6s-tabs.wk-seg', { 'data-role': 'tabs' });
    var setBtn = ui.h('button.c6s-set', {
      type: 'button', 'data-role': 'other-set', onclick: otherSet
    }, ui.bi({ vi: 'Bộ thẻ khác', en: 'Another set' }));
    topBar.appendChild(tabRow);
    topBar.appendChild(setBtn);

    var setName = ui.h('div.c6s-name', { 'data-role': 'set-name' });
    var listEl = ui.h('div.c6s-list', { 'data-role': 'list' });
    var msgBox = ui.h('div.c6s-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });

    function modeDef(id) {
      for (var i = 0; i < MODES.length; i++) if (MODES[i].id === id) return MODES[i];
      return MODES[0];
    }
    function rec() { return state.rec[state.mode][state.set[state.mode]]; }

    function setMsg(vi, en) {
      ui.clear(msgBox);
      msgBox.appendChild(ui.bi({ vi: vi, en: en }));
    }
    function askMsg() {
      setMsg('Chọn nhóm cho từng thẻ. Chỉ lần bấm đầu của mỗi thẻ được tính.', 'Choose a group for each card. Only the first click on each card counts.');
    }

    /* The other set opens at once. A set that is already sorted opens for a new round
     * only after the set on screen is sorted too, so its marks cannot be wiped at will. */
    function otherSet() {
      var mode = state.mode, cur = state.set[mode], next = 1 - cur;
      if (tally(mode, next, state.rec[mode][next]).finished) {
        if (!tally(mode, cur, state.rec[mode][cur]).finished) {
          setMsg('Con xếp hết 5 thẻ của bộ này đã, rồi bộ kia mới mở lại.', 'Sort all 5 cards of this set first; then the other set opens again.');
          return;
        }
        state.rec[mode][next] = {};
      }
      state.set[mode] = next;
      askMsg();
      render();
    }

    function explainCard(mode, cardObj) {
      if (mode === 'origin') return cardObj.explainOrigin;
      if (mode === 'living') return cardObj.explainLiving;
      return cardObj.explain;
    }

    function choose(item, bucket) {
      var r = rec();
      if (r[item.id]) return;
      var ok = check({ mode: state.mode, id: item.id, bucket: bucket }).ok;
      r[item.id] = { bucket: bucket, ok: ok };
      var ex = explainCard(state.mode, item), t = tally(state.mode, state.set[state.mode], r);
      var tailVi = t.finished ? ' Bộ này đúng ' + t.right + '/5 thẻ. Con có thể bấm Bộ thẻ khác.' : '';
      var tailEn = t.finished ? ' You got ' + t.right + ' of 5 cards in this set. You can press Another set.' : '';
      if (ok) setMsg('Đúng ngay lần bấm đầu! ' + ex.vi + tailVi, 'Right on the first click! ' + ex.en + tailEn);
      else setMsg('Chưa đúng ở thẻ "' + item.label.vi + '". ' + ex.vi + ' Thẻ này không được tính.' + tailVi,
        'Not quite on "' + item.label.en + '". ' + ex.en + ' This card does not count.' + tailEn);
      if (ctx && ctx.done) {
        if (t.pass) ctx.done(TASK[state.mode]);
        if (t.full) ctx.done('full-board');
      }
      render();
      /* the clicked button is gone: keep the keyboard on the next open card */
      var go = openBtns[0] || setBtn;
      if (go.focus) go.focus({ preventScroll: true });
    }

    function render() {
      var def = modeDef(state.mode), r = rec(), set = state.set[state.mode];
      Array.prototype.forEach.call(tabRow.children, function (t) {
        if (t.setAttribute) t.setAttribute('aria-pressed', t.getAttribute('data-value') === state.mode ? 'true' : 'false');
      });
      ui.clear(setName);
      setName.appendChild(ui.bi({ vi: 'Bộ thẻ ' + (set + 1), en: 'Set ' + (set + 1) }));
      ui.clear(listEl);
      openBtns = [];
      cards(state.mode, set).forEach(function (item) {
        var entry = r[item.id] || null;
        var row = ui.h('div.c6s-card' + (entry ? (entry.ok ? '.ok' : '.bad') : ''), { 'data-card': item.id });
        row.appendChild(ui.bi(item.label, 'strong'));
        var btns = ui.h('div.c6s-btns.wk-seg');
        def.buckets.forEach(function (bk, i) {
          var btn = ui.h('button.c6s-pick', {
            type: 'button', 'data-card': item.id, 'data-bucket': bk.id,
            'aria-pressed': entry && entry.bucket === bk.id ? 'true' : 'false',
            disabled: !!entry,
            onclick: function () { choose(item, bk.id); }
          }, ui.bi(bk.label));
          if (!entry && i === 0) openBtns.push(btn);
          btns.appendChild(btn);
        });
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    }

    MODES.forEach(function (md) {
      tabRow.appendChild(ui.h('button.c6s-tab', {
        type: 'button', 'data-value': md.id, 'aria-pressed': md.id === state.mode ? 'true' : 'false',
        onclick: function () { state.mode = md.id; askMsg(); render(); }
      }, ui.bi(md.label)));
    });

    rootEl.appendChild(topBar);
    rootEl.appendChild(setName);
    rootEl.appendChild(listEl);
    rootEl.appendChild(msgBox);
    host.appendChild(rootEl);

    askMsg();
    render();
  }

  widget.model = model;
  KL.registerWidget('c6-substances/sort-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);
