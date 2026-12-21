/* s5-life-stages/family-care — Hai màn: (1) Ống thử đồ nhỏ 31,7 mm cho em dưới 3 tuổi; (2) Nhà an toàn cho ông bà.
 * Original code and SVG drawings for Hiểu Tận Gốc (CT GDPT 2018 Khoa học 5).
 * Small-parts cylinder diameter 31.7 mm follows QCVN 3:2019/BKHCN and TCVN 6238-1:2017 (ISO 8124-1).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;

  var TUBE_MM = 31.7;
  var PX_PER_MM = 2;

  var ITEMS = [
    { id: 'marble', mm: 16, color: '#38bdf8', vi: 'Viên bi (16 mm)', en: 'Marble (16 mm)' },
    { id: 'button', mm: 18, color: '#f472b6', vi: 'Cúc áo (18 mm)', en: 'Button (18 mm)' },
    { id: 'cap',    mm: 30, color: '#facc15', vi: 'Nắp chai (30 mm)', en: 'Bottle cap (30 mm)' },
    { id: 'block',  mm: 45, color: '#4ade80', vi: 'Khối gỗ (45 mm)', en: 'Wood block (45 mm)' },
    { id: 'ball',   mm: 60, color: '#fb923c', vi: 'Bóng mềm (60 mm)', en: 'Soft ball (60 mm)' }
  ];

  var HAZARDS = [
    { id: 'wet',  x: 34,  y: 122, w: 120, h: 48, vi: 'Sàn ướt', en: 'Wet floor' },
    { id: 'cord', x: 176, y: 128, w: 108, h: 40, vi: 'Dây điện', en: 'Loose cord' },
    { id: 'lamp', x: 146, y: 24,  w: 108, h: 44, vi: 'Đèn tắt', en: 'Lamp off' },
    { id: 'toy',  x: 296, y: 122, w: 86,  h: 48, vi: 'Đồ trên bậc', en: 'Toys on step' }
  ];

  function fitsTube(mm) {
    return mm <= TUBE_MM;
  }

  function itemWidthPx(mm) {
    return Math.round(mm * PX_PER_MM);
  }

  function tubeWidthPx() {
    return Math.round(TUBE_MM * PX_PER_MM);
  }

  function findItem(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return ITEMS[0];
  }

  function renderTubeScene(itemId) {
    var it = findItem(itemId);
    var tw = tubeWidthPx(); // 63 px
    var iw = itemWidthPx(it.mm);
    var small = fitsTube(it.mm);
    var cx = 200;
    var tubeLeft = Math.round(cx - tw / 2);
    var itemX = Math.round(cx - iw / 2);
    var itemY = small ? 132 : 52;
    var badgeFill = small ? '#fee2e2' : '#dcfce7';
    var badgeStroke = small ? '#dc2626' : '#15803d';

    var s = '<svg viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg" role="img">';
    s += '<rect width="400" height="264" rx="16" fill="#f8fafc"/>';
    // Cylinder walls drawn to exact proportional width (63 px for 31.7 mm)
    s += '<rect class="tube-wall" x="' + tubeLeft + '" y="94" width="' + tw + '" height="96" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>';
    // Tested object drawn to exact proportional width
    s += '<rect class="test-item" x="' + itemX + '" y="' + itemY + '" width="' + iw + '" height="34" rx="10" fill="' + it.color + '" stroke="#1e293b" stroke-width="2.5"/>';
    // Dimension labels
    s += T(84, 146, 'Ống 31,7 mm', 'Tube 31.7 mm', { size: 22, weight: 700, fill: '#334155' });
    s += T(318, 146, it.mm + ' mm', it.mm + ' mm', { size: 22, weight: 800, fill: badgeStroke });
    // Status banner
    s += '<rect x="14" y="206" width="372" height="44" rx="10" fill="' + badgeFill + '" stroke="' + badgeStroke + '" stroke-width="2"/>';
    if (small) {
      s += T(200, 236, 'Lọt ống: cất khỏi tầm em!', 'Fits tube: keep away!', { size: 22, weight: 800, fill: '#dc2626' });
    } else {
      s += T(200, 236, 'Không lọt: to hơn ống thử', 'Too big to fit the tube', { size: 22, weight: 800, fill: '#15803d' });
    }
    s += '</svg>';
    return s;
  }

  function renderHomeScene(fixedMap) {
    var count = 0;
    HAZARDS.forEach(function (h) { if (fixedMap[h.id]) count++; });
    var bg = fixedMap.lamp ? '#fefce8' : '#e2e8f0';

    var s = '<svg viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg" role="img">';
    s += '<rect width="400" height="264" rx="16" fill="' + bg + '"/>';
    // Hallway floor
    s += '<rect x="14" y="108" width="372" height="82" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
    // Lamp at top
    s += '<circle cx="200" cy="46" r="18" fill="' + (fixedMap.lamp ? '#facc15' : '#94a3b8') + '" stroke="#475569" stroke-width="3"/>';
    s += T(200, 88, fixedMap.lamp ? 'Đèn đã bật' : 'Đèn tắt', fixedMap.lamp ? 'Lamp on' : 'Lamp off', { size: 22, weight: 700, fill: fixedMap.lamp ? '#15803d' : '#dc2626' });
    // Wet puddle
    if (!fixedMap.wet) {
      s += '<ellipse class="hazard-wet" cx="84" cy="148" rx="44" ry="18" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/>';
      s += T(84, 155, 'Sàn ướt', 'Wet', { size: 22, weight: 700, fill: '#0369a1' });
    } else {
      s += T(84, 155, 'Đã lau khô', 'Dry', { size: 22, weight: 700, fill: '#15803d' });
    }
    // Cord
    if (!fixedMap.cord) {
      s += '<path class="hazard-cord" d="M156,158 Q200,132 246,158" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>';
      s += T(200, 178, 'Dây vướng', 'Cord', { size: 22, weight: 700, fill: '#dc2626' });
    } else {
      s += T(200, 155, 'Dây gọn', 'Tidy', { size: 22, weight: 700, fill: '#15803d' });
    }
    // Toys on step
    if (!fixedMap.toy) {
      s += '<rect class="hazard-toy" x="314" y="128" width="26" height="26" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>';
      s += '<circle cx="354" cy="142" r="12" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>';
      s += T(334, 178, 'Đồ chơi', 'Toys', { size: 22, weight: 700, fill: '#dc2626' });
    } else {
      s += T(334, 155, 'Lối thoáng', 'Clear', { size: 22, weight: 700, fill: '#15803d' });
    }
    // Bottom counter
    s += '<rect x="14" y="206" width="372" height="44" rx="10" fill="' + (count === 4 ? '#dcfce7' : '#eff6ff') + '" stroke="' + (count === 4 ? '#15803d' : '#2563eb') + '" stroke-width="2"/>';
    s += T(200, 236, 'Đã sửa: ' + count + ' / 4 chỗ', 'Fixed: ' + count + ' / 4 spots', { size: 22, weight: 800, fill: count === 4 ? '#15803d' : '#1d4ed8' });
    s += '</svg>';
    return s;
  }

  function setBi(el, bi) {
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(KL.i18n.node(bi));
  }

  function mount(host, ctx) {
    var state = { tab: 'tube', item: 'marble', fixed: {} };
    var wrap = document.createElement('div');
    wrap.className = 'w-life-stages';

    var tabRow = document.createElement('div');
    tabRow.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-bottom:8px;';
    var stage = document.createElement('div');
    var info = document.createElement('p');
    info.style.cssText = 'margin:8px 0;font-weight:700;text-align:center;';
    var ctrlRow = document.createElement('div');
    ctrlRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0;';

    var tabBtns = {};

    function renderControls() {
      while (ctrlRow.firstChild) ctrlRow.removeChild(ctrlRow.firstChild);
      if (state.tab === 'tube') {
        ITEMS.forEach(function (it) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn';
          b.setAttribute('aria-pressed', String(state.item === it.id));
          b.appendChild(KL.i18n.node({ vi: it.vi, en: it.en }));
          b.addEventListener('click', function () {
            state.item = it.id;
            if (fitsTube(it.mm)) ctx.done('test-small');
            else ctx.done('test-large');
            update();
          });
          ctrlRow.appendChild(b);
        });
      } else {
        HAZARDS.forEach(function (hz) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn';
          var isFixed = !!state.fixed[hz.id];
          b.setAttribute('aria-pressed', String(isFixed));
          b.appendChild(KL.i18n.node({
            vi: (isFixed ? 'Đã sửa: ' : 'Sửa: ') + hz.vi,
            en: (isFixed ? 'Fixed: ' : 'Fix: ') + hz.en
          }));
          b.addEventListener('click', function () {
            state.fixed[hz.id] = !state.fixed[hz.id];
            var fixedCount = HAZARDS.filter(function (x) { return state.fixed[x.id]; }).length;
            if (fixedCount >= 2) ctx.done('fix-home');
            update();
          });
          ctrlRow.appendChild(b);
        });
      }
    }

    function update() {
      ['tube', 'home'].forEach(function (t) {
        tabBtns[t].setAttribute('aria-pressed', String(state.tab === t));
      });
      if (state.tab === 'tube') {
        var it = findItem(state.item);
        stage.innerHTML = renderTubeScene(state.item);
        setBi(info, fitsTube(it.mm)
          ? { vi: it.vi + ' nhỏ hơn 31,7 mm: cất khỏi tầm tay em dưới 3 tuổi.', en: it.en + ' fits inside 31.7 mm: keep away from under-3s.' }
          : { vi: it.vi + ' lớn hơn 31,7 mm: an toàn hơn khi có người lớn trông.', en: it.en + ' is wider than 31.7 mm: safer with adult supervision.' });
      } else {
        stage.innerHTML = renderHomeScene(state.fixed);
        var c = HAZARDS.filter(function (x) { return state.fixed[x.id]; }).length;
        setBi(info, {
          vi: 'Bấm từng nút để dọn nhà an toàn cho ông bà (' + c + '/4 chỗ đã sửa).',
          en: 'Tap each button to make the home safer for grandparents (' + c + '/4 fixed).'
        });
      }
      renderControls();
    }

    [
      { id: 'tube', vi: '1. Ống thử đồ nhỏ', en: '1. Small-parts tube' },
      { id: 'home', vi: '2. Nhà an toàn cho bà', en: '2. Safe home for Grandma' }
    ].forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.appendChild(KL.i18n.node({ vi: t.vi, en: t.en }));
      b.addEventListener('click', function () { state.tab = t.id; update(); });
      tabBtns[t.id] = b;
      tabRow.appendChild(b);
    });

    wrap.appendChild(tabRow);
    wrap.appendChild(stage);
    wrap.appendChild(info);
    wrap.appendChild(ctrlRow);
    host.appendChild(wrap);
    update();
  }

  mount.model = {
    TUBE_MM: TUBE_MM,
    PX_PER_MM: PX_PER_MM,
    ITEMS: ITEMS,
    HAZARDS: HAZARDS,
    fitsTube: fitsTube,
    itemWidthPx: itemWidthPx,
    tubeWidthPx: tubeWidthPx,
    renderTubeScene: renderTubeScene,
    renderHomeScene: renderHomeScene
  };
  KL.registerWidget('s5-life-stages/family-care', mount);
})(typeof window !== 'undefined' ? window : globalThis);
