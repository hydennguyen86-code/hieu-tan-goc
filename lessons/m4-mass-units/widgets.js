/* m4-mass-units/load-truck: 1-screen interactive "Chất hàng lên xe" widget.
 * Select 2 trucks (1 tan 2 ta = 1200 kg; 3 ta 4 yen = 340 kg), add loads in +1 tan / +1 ta / +2 yen / +1 yen,
 * watch multi-unit readout (tan, ta, yen, kg) and capacity bar (under / exact / over).
 * Pure model exposed on KL.widgets['m4-mass-units/load-truck'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#0284c7', GREEN = '#15803d', RED = '#dc2626', AMBER = '#b45309', SLATE = '#475569';

  var TRUCKS = [
    { id: 't1', label: { vi: 'Xe 1 (1 tấn 2 tạ)', en: 'Truck 1 (1t 2q)' }, limitKg: 1200 },
    { id: 't2', label: { vi: 'Xe 2 (3 tạ 4 yến)', en: 'Truck 2 (3q 4y)' }, limitKg: 340 }
  ];

  var ITEMS = [
    { id: 'tan1', kg: 1000, label: { vi: '+1 tấn', en: '+1 t' } },
    { id: 'ta1', kg: 100, label: { vi: '+1 tạ', en: '+1 q' } },
    { id: 'yen2', kg: 20, label: { vi: '+2 yến', en: '+2 y' } },
    { id: 'yen1', kg: 10, label: { vi: '+1 yến', en: '+1 y' } }
  ];

  function truckById(id) {
    for (var i = 0; i < TRUCKS.length; i++) if (TRUCKS[i].id === id) return TRUCKS[i];
    return TRUCKS[0];
  }

  function decompose(kg) {
    var rem = Math.max(0, Math.round(kg));
    var tan = Math.floor(rem / 1000); rem -= tan * 1000;
    var ta = Math.floor(rem / 100); rem -= ta * 100;
    var yen = Math.floor(rem / 10); rem -= yen * 10;
    return { tan: tan, ta: ta, yen: yen, kg: rem, totalKg: Math.max(0, Math.round(kg)) };
  }

  function status(kg, limitKg) {
    if (kg > limitKg) return 'over';
    if (kg === limitKg) return 'exact';
    return 'under';
  }

  function truckSvg(kg, limitKg, boxCount) {
    var st = status(kg, limitKg);
    var fill = st === 'over' ? RED : (st === 'exact' ? GREEN : BLUE);
    var bg = st === 'over' ? '#fef2f2' : (st === 'exact' ? '#f0fdf4' : '#f0f9ff');
    var stroke = st === 'over' ? '#fca5a5' : (st === 'exact' ? '#86efac' : '#7dd3fc');
    var ratio = limitKg > 0 ? Math.min(1, kg / limitKg) : 0;
    var barW = Math.round(316 * ratio);
    var shown = Math.min(8, Math.max(0, boxCount || 0));

    var out = '<rect x="12" y="12" width="376" height="198" rx="14" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2.5"/>';
    // Truck bed and cab
    out += '<rect x="44" y="88" width="210" height="58" rx="6" fill="#e2e8f0" stroke="' + SLATE + '" stroke-width="2.5"/>';
    out += '<path d="M254,102 L322,102 L340,122 L340,146 L254,146 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>';
    out += '<circle cx="96" cy="152" r="15" fill="#334155"/><circle cx="292" cy="152" r="15" fill="#334155"/>';

    // Cargo boxes on truck bed
    for (var i = 0; i < shown; i++) {
      var col = i % 4, row = Math.floor(i / 4);
      var bx = 54 + col * 48, by = 118 - row * 26;
      out += '<rect class="cargo-box" x="' + bx + '" y="' + by + '" width="40" height="22" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
    }

    // Load gauge bar
    out += '<rect x="42" y="42" width="316" height="22" rx="11" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>';
    if (barW > 0) {
      out += '<rect class="cap-fill" x="42" y="42" width="' + barW + '" height="22" rx="11" fill="' + fill + '"/>';
    }
    out += '<text x="200" y="194" text-anchor="middle" font-size="22" font-weight="800" fill="' + fill + '">' +
      kg + ' / ' + limitKg + ' kg</text>';
    return out;
  }

  var model = {
    TRUCKS: TRUCKS,
    ITEMS: ITEMS,
    truckById: truckById,
    decompose: decompose,
    status: status,
    truckSvg: truckSvg
  };

  function setBi(el, bi) {
    KL.ui.clear(el);
    el.appendChild(KL.i18n.node(bi));
  }

  function loadTruck(host, ctx) {
    var S = KL.svg, h = KL.ui.h;
    var st = {
      truckId: 't1',
      kg: 0,
      boxes: 0,
      solved: {},
      msg: { vi: 'Bấm các nút hàng để chất vừa đúng tải trọng của xe.', en: 'Tap load buttons to match the truck capacity.' }
    };

    KL.ui.addStyle('m4-mass-units',
      '.m4ms-lab .wk-seg{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem}' +
      '.m4ms-lab .wk-btn{min-height:44px;font-weight:700}' +
      '.m4ms-btns{display:flex;gap:.5rem;flex-wrap:wrap;margin:.6rem 0}' +
      '.m4ms-ok{border-color:#16a34a !important;background:#f0fdf4 !important}');

    var wrap = h('div.m4ms-lab');
    host.appendChild(wrap);

    var seg = h('div.wk-seg', { 'data-role': 'trucks' });
    var stage = h('div', { 'data-role': 'stage' });
    var read = h('div.wk-readout', { 'data-role': 'readout' });
    var btns = h('div.m4ms-btns', { 'data-role': 'items' });
    var msgEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg);
    wrap.appendChild(stage);
    wrap.appendChild(read);
    wrap.appendChild(btns);
    wrap.appendChild(msgEl);

    function draw() {
      var truck = truckById(st.truckId);
      KL.ui.clear(seg);
      TRUCKS.forEach(function (tr) {
        var btn = h('button.wk-btn' + (st.solved[tr.id] ? '.m4ms-ok' : ''), {
          type: 'button', 'data-truck': tr.id, 'aria-pressed': st.truckId === tr.id ? 'true' : 'false',
          onclick: function () {
            st.truckId = tr.id;
            st.kg = 0;
            st.boxes = 0;
            st.msg = { vi: 'Đã đổi xe. Con chất hàng vừa đúng tải trọng nhé.', en: 'Switched trucks. Load to match the limit.' };
            draw();
          }
        });
        setBi(btn, tr.label);
        seg.appendChild(btn);
      });

      KL.ui.clear(stage);
      var svg = S.create(400, 222, { alt: { vi: 'Xe tải và vạch tải trọng đang chất hàng', en: 'Truck and load capacity bar' } });
      var g = S.el('g');
      g.innerHTML = model.truckSvg(st.kg, truck.limitKg, st.boxes);
      svg.appendChild(g);
      stage.appendChild(svg);

      var d = model.decompose(st.kg);
      var stat = model.status(st.kg, truck.limitKg);
      setBi(read, {
        vi: 'Đang chất: ' + d.tan + ' tấn · ' + d.ta + ' tạ · ' + d.yen + ' yến (= ' + d.totalKg + ' kg)',
        en: 'Loaded: ' + d.tan + ' t · ' + d.ta + ' q · ' + d.yen + ' y (= ' + d.totalKg + ' kg)'
      });

      KL.ui.clear(btns);
      ITEMS.forEach(function (it) {
        var btn = h('button.wk-btn', {
          type: 'button', 'data-add': it.id,
          onclick: function () {
            st.kg += it.kg;
            st.boxes += 1;
            var curStat = model.status(st.kg, truck.limitKg);
            if (curStat === 'exact') {
              st.solved[truck.id] = true;
              if (truck.id === 't1') ctx.done('fit-truck-1');
              if (truck.id === 't2') ctx.done('fit-truck-2');
              st.msg = { vi: 'Vừa khít tải trọng! Xe đủ tải an toàn để chạy.', en: 'Exact match! The truck is safely loaded.' };
            } else if (curStat === 'over') {
              ctx.done('test-over');
              st.msg = { vi: 'Quá tải rồi! Hàng vượt mức cho phép của xe, con bấm "Dỡ hết" để xếp lại.', en: 'Overloaded! Cargo exceeds the limit; tap Unload to retry.' };
            } else {
              var rem = truck.limitKg - st.kg;
              st.msg = { vi: 'Còn chất thêm được ' + rem + ' kg nữa.', en: 'Room left for ' + rem + ' kg more.' };
            }
            draw();
          }
        });
        setBi(btn, it.label);
        btns.appendChild(btn);
      });

      var resetBtn = h('button.wk-btn', {
        type: 'button', 'data-action': 'reset',
        onclick: function () {
          st.kg = 0;
          st.boxes = 0;
          st.msg = { vi: 'Đã dỡ hết hàng xuống xe.', en: 'Unloaded all cargo from the truck.' };
          draw();
        }
      });
      setBi(resetBtn, { vi: 'Dỡ hết', en: 'Unload' });
      btns.appendChild(resetBtn);

      setBi(msgEl, st.msg);
    }

    draw();
    return { destroy: function () {} };
  }

  loadTruck.model = model;
  KL.registerWidget('m4-mass-units/load-truck', loadTruck);
})(typeof window !== 'undefined' ? window : globalThis);
