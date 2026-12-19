/* c6-substances/sort-lab - Interactive classifier for objects (natural/man-made, living/non-living)
 * and properties (physical vs chemical) for KHTN 6 Lesson 9 (Sự đa dạng của chất).
 * Click-to-place UI works cleanly with keyboard and small screens. Pure model has zero DOM dependency.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var OBJECT_CARDS = [
    { id: 'bamboo', origin: 'natural', living: 'living',
      label: { vi: 'Cây tre', en: 'Bamboo tree' },
      explainOrigin: { vi: 'Cây tre mọc trong tự nhiên, không do con người chế tạo.', en: 'Bamboo grows in nature rather than being manufactured.' },
      explainLiving: { vi: 'Cây tre trao đổi chất, lớn lên và sinh sản nên là vật sống!', en: 'Bamboo exchanges matter, grows, and reproduces, so it is living!' } },
    { id: 'pebble', origin: 'natural', living: 'nonliving',
      label: { vi: 'Hòn đá cuội', en: 'River pebble' },
      explainOrigin: { vi: 'Đá cuội hình thành sẵn trong tự nhiên.', en: 'A river pebble forms naturally.' },
      explainLiving: { vi: 'Đá cuội không trao đổi chất, không lớn lên hay sinh sản nên là vật không sống.', en: 'A pebble does not grow or reproduce, so it is non-living.' } },
    { id: 'glass-cup', origin: 'manmade', living: 'nonliving',
      label: { vi: 'Cốc thuỷ tinh', en: 'Glass cup' },
      explainOrigin: { vi: 'Cốc thuỷ tinh do con người tạo ra (dù làm từ cát tự nhiên).', en: 'A glass cup is made by humans (even though its raw sand is natural).' },
      explainLiving: { vi: 'Cốc thuỷ tinh là đồ vật không sống.', en: 'A glass cup is a non-living object.' } },
    { id: 'fish', origin: 'natural', living: 'living',
      label: { vi: 'Con cá chép', en: 'Carp fish' },
      explainOrigin: { vi: 'Cá chép là sinh vật có sẵn trong tự nhiên.', en: 'A carp is a natural organism.' },
      explainLiving: { vi: 'Cá chép hô hấp, lớn lên và sinh sản nên là vật sống.', en: 'A carp breathes, grows, and reproduces, so it is living.' } },
    { id: 'bowl', origin: 'manmade', living: 'nonliving',
      label: { vi: 'Cái bát sứ', en: 'Ceramic bowl' },
      explainOrigin: { vi: 'Bát sứ do con người nặn và nung từ đất sét.', en: 'A ceramic bowl is shaped and fired by humans from clay.' },
      explainLiving: { vi: 'Bát sứ không lớn lên hay sinh sản nên là vật không sống.', en: 'A ceramic bowl cannot grow or reproduce, so it is non-living.' } }
  ];

  var PROP_CARDS = [
    { id: 'sugar-dissolve', propType: 'physical',
      label: { vi: 'Đường tan trong nước', en: 'Sugar dissolving in water' },
      explain: { vi: 'Vẫn là đường và nước, không tạo chất mới → tính chất vật lí.', en: 'Still sugar and water, no new substance forms → physical property.' } },
    { id: 'sugar-burn', propType: 'chemical',
      label: { vi: 'Đường đun nóng cháy thành than đen', en: 'Sugar burning into black char' },
      explain: { vi: 'Tạo ra chất mới (than đen, vị đắng) → tính chất hoá học.', en: 'Forms a new substance (black char, bitter) → chemical property.' } },
    { id: 'water-boil', propType: 'physical',
      label: { vi: 'Nước sôi ở 100 °C', en: 'Water boiling at 100 °C' },
      explain: { vi: 'Chỉ chuyển từ lỏng sang hơi nước, không tạo chất mới → tính chất vật lí.', en: 'Only changes from liquid to vapour, no new substance → physical property.' } },
    { id: 'iron-rust', propType: 'chemical',
      label: { vi: 'Đinh sắt để lâu bị gỉ nâu xốp', en: 'Iron nail rusting into brown flakes' },
      explain: { vi: 'Sắt biến đổi thành chất mới là gỉ sắt → tính chất hoá học.', en: 'Iron turns into a new substance (rust) → chemical property.' } },
    { id: 'copper-conduct', propType: 'physical',
      label: { vi: 'Dây đồng dẫn điện tốt', en: 'Copper wire conducts electricity' },
      explain: { vi: 'Tính dẫn điện không biến đồng thành chất khác → tính chất vật lí.', en: 'Conducting electricity does not create a new substance → physical property.' } }
  ];

  function cards(mode) {
    if (mode === 'props') return PROP_CARDS.slice();
    return OBJECT_CARDS.slice();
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
    cards: cards,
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
      '.c6s-tabs{display:flex;flex-wrap:wrap;gap:8px}' +
      '.c6s-tab{padding:7px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;cursor:pointer;font-weight:700;font-size:14px}' +
      '.c6s-tab[aria-pressed="true"]{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.c6s-list{display:flex;flex-direction:column;gap:8px}' +
      '.c6s-card{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#fff;border:1.5px solid #cbd5e1;border-radius:10px}' +
      '.c6s-card.ok{border-color:#15803d;background:#f0fdf4}' +
      '.c6s-card.bad{border-color:#dc2626;background:#fef2f2}' +
      '.c6s-btns{display:flex;gap:6px;flex-wrap:wrap}' +
      '.c6s-pick{padding:6px 10px;border:1.5px solid #94a3b8;border-radius:8px;background:#fff;cursor:pointer;font-weight:700;font-size:13px}' +
      '.c6s-pick[aria-pressed="true"]{background:#0f172a;color:#fff;border-color:#0f172a}' +
      '.c6s-msg{padding:10px 12px;background:#eff6ff;border-left:4px solid #1d4ed8;border-radius:8px;font-size:15px}'
    );

    var state = {
      mode: 'origin',
      answers: { origin: {}, living: {}, props: {} }
    };

    var rootEl = ui.h('div.c6s-box');
    var tabRow = ui.h('div.c6s-tabs', { 'data-role': 'tabs' });
    var listEl = ui.h('div.c6s-list', { 'data-role': 'list' });
    var msgBox = ui.h('div.c6s-msg', { 'data-role': 'msg' });

    function modeDef(id) {
      for (var i = 0; i < MODES.length; i++) if (MODES[i].id === id) return MODES[i];
      return MODES[0];
    }

    function setMsg(vi, en) {
      ui.clear(msgBox);
      msgBox.appendChild(ui.bi({ vi: vi, en: en }));
    }

    function explainCard(mode, cardObj) {
      if (mode === 'origin') return cardObj.explainOrigin;
      if (mode === 'living') return cardObj.explainLiving;
      return cardObj.explain;
    }

    function countCorrect(mode) {
      var list = cards(mode), ans = state.answers[mode], n = 0;
      for (var i = 0; i < list.length; i++) {
        var b = ans[list[i].id];
        if (b && check({ mode: mode, id: list[i].id, bucket: b }).ok) n++;
      }
      return { right: n, total: list.length };
    }

    function render() {
      var def = modeDef(state.mode);
      Array.prototype.forEach.call(tabRow.children, function (t) {
        if (t.setAttribute) t.setAttribute('aria-pressed', t.getAttribute('data-value') === state.mode ? 'true' : 'false');
      });
      ui.clear(listEl);
      var list = cards(state.mode);
      var ans = state.answers[state.mode];

      list.forEach(function (item) {
        var chosen = ans[item.id] || null;
        var res = chosen ? check({ mode: state.mode, id: item.id, bucket: chosen }) : null;
        var cls = 'c6s-card' + (res ? (res.ok ? ' ok' : ' bad') : '');
        var row = ui.h('div.' + cls.replace(/\s+/g, '.'), { 'data-card': item.id });
        row.appendChild(ui.bi(item.label, 'strong'));
        var btns = ui.h('div.c6s-btns');
        def.buckets.forEach(function (bk) {
          btns.appendChild(ui.h('button.c6s-pick', {
            type: 'button',
            'data-card': item.id,
            'data-bucket': bk.id,
            'aria-pressed': chosen === bk.id ? 'true' : 'false',
            onclick: function () {
              state.answers[state.mode][item.id] = bk.id;
              var r = check({ mode: state.mode, id: item.id, bucket: bk.id });
              var ex = explainCard(state.mode, item);
              if (r.ok) {
                setMsg('Đúng rồi! ' + ex.vi, 'Right! ' + ex.en);
              } else {
                setMsg('Chưa đúng. ' + ex.vi, 'Not quite. ' + ex.en);
              }
              var stats = countCorrect(state.mode);
              if (ctx && ctx.done) {
                if (state.mode === 'origin' && stats.right >= 2) ctx.done('sort-origin');
                if (state.mode === 'living' && stats.right >= 2) ctx.done('sort-living');
                if (state.mode === 'props' && stats.right >= 2) ctx.done('sort-props');
                if (stats.right === stats.total) ctx.done('full-board');
              }
              render();
            }
          }, ui.bi(bk.label)));
        });
        row.appendChild(btns);
        listEl.appendChild(row);
      });
    }

    MODES.forEach(function (md) {
      tabRow.appendChild(ui.h('button.c6s-tab', {
        type: 'button', 'data-value': md.id, 'aria-pressed': md.id === state.mode ? 'true' : 'false',
        onclick: function () {
          state.mode = md.id;
          setMsg('Bấm nút nhóm đúng bên cạnh từng thẻ để phân loại.', 'Click the matching group button next to each card.');
          render();
        }
      }, ui.bi(md.label)));
    });

    rootEl.appendChild(tabRow);
    rootEl.appendChild(listEl);
    rootEl.appendChild(msgBox);
    host.appendChild(rootEl);

    setMsg('Bấm nút nhóm đúng bên cạnh từng thẻ để phân loại.', 'Click the matching group button next to each card.');
    render();
  }

  widget.model = model;
  KL.registerWidget('c6-substances/sort-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);
