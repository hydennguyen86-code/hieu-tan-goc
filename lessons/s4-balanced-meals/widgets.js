/* =====================================================================
   s4-balanced-meals/widgets.js — Bảng thực đơn 3 ngày (Khoa học 4)
   Trò: s4-balanced-meals/week
   Nội dung gốc 100% — Biên soạn theo CT GDPT 2018 (CHỜ ĐỐI CHIẾU SGK).
   ===================================================================== */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var FOODS = [
    { id: 'com',     vi: 'Cơm',        en: 'Rice',          groups: ['carb'],            proteinSource: null,     color: '#f59e0b' },
    { id: 'bun',     vi: 'Bún',        en: 'Noodles',       groups: ['carb'],            proteinSource: null,     color: '#eab308' },
    { id: 'khoai',   vi: 'Khoai lang', en: 'Sweet potato',  groups: ['carb', 'vit'],     proteinSource: null,     color: '#d97706' },
    { id: 'ca',      vi: 'Cá kho',     en: 'Braised fish',  groups: ['protein', 'fat'],  proteinSource: 'animal', color: '#dc2626' },
    { id: 'trung',   vi: 'Trứng rán',  en: 'Fried egg',     groups: ['protein', 'fat'],  proteinSource: 'animal', color: '#ea580c' },
    { id: 'dau',     vi: 'Đậu phụ',    en: 'Tofu',          groups: ['protein'],         proteinSource: 'plant',  color: '#b45309' },
    { id: 'ga',      vi: 'Thịt gà',    en: 'Chicken',       groups: ['protein'],         proteinSource: 'animal', color: '#ef4444' },
    { id: 'lac',     vi: 'Lạc rang',   en: 'Peanuts',       groups: ['protein', 'fat'],  proteinSource: 'plant',  color: '#92400e' },
    { id: 'rau',     vi: 'Rau cải',    en: 'Greens',        groups: ['vit'],             proteinSource: null,     color: '#16a34a' },
    { id: 'carot',   vi: 'Cà rốt',     en: 'Carrot',        groups: ['vit'],             proteinSource: null,     color: '#f97316' },
    { id: 'bi',      vi: 'Canh bí',    en: 'Pumpkin soup',  groups: ['vit'],             proteinSource: null,     color: '#ca8a04' },
    { id: 'chuoi',   vi: 'Chuối',      en: 'Banana',        groups: ['vit'],             proteinSource: null,     color: '#eab308' },
    { id: 'cam',     vi: 'Cam',        en: 'Orange',        groups: ['vit'],             proteinSource: null,     color: '#f97316' },
    { id: 'suachua', vi: 'Sữa chua',   en: 'Yoghurt',       groups: ['protein', 'vit'],  proteinSource: 'animal', color: '#0284c7' }
  ];

  var FOOD_MAP = {};
  for (var fi = 0; fi < FOODS.length; fi++) FOOD_MAP[FOODS[fi].id] = FOODS[fi];

  var ALL_GROUPS = ['carb', 'protein', 'fat', 'vit'];
  var GROUP_META = {
    carb:    { vi: 'Bột đường',   en: 'Carbs',             color: '#d97706', bg: '#fef3c7' },
    protein: { vi: 'Chất đạm',    en: 'Protein',           color: '#dc2626', bg: '#fee2e2' },
    fat:     { vi: 'Chất béo',    en: 'Fats',              color: '#9333ea', bg: '#f3e8ff' },
    vit:     { vi: 'Vi-ta-min',   en: 'Vitamins & min.',   color: '#15803d', bg: '#dcfce7' }
  };

  function groups(foodOrId) {
    var id = typeof foodOrId === 'string' ? foodOrId : (foodOrId && foodOrId.id);
    var f = FOOD_MAP[id];
    return f ? f.groups.slice() : [];
  }

  function mealOk(foods) {
    if (!Array.isArray(foods) || foods.length === 0 || foods.length > 4) {
      return { ok: false, covered: [], missing: ALL_GROUPS.slice(), count: Array.isArray(foods) ? foods.length : 0 };
    }
    var seen = {};
    for (var i = 0; i < foods.length; i++) {
      var gs = groups(foods[i]);
      for (var j = 0; j < gs.length; j++) seen[gs[j]] = true;
    }
    var covered = [];
    var missing = [];
    for (var k = 0; k < ALL_GROUPS.length; k++) {
      if (seen[ALL_GROUPS[k]]) covered.push(ALL_GROUPS[k]);
      else missing.push(ALL_GROUPS[k]);
    }
    return { ok: missing.length === 0, covered: covered, missing: missing, count: foods.length };
  }

  function weekOk(days) {
    if (!Array.isArray(days) || days.length !== 3) {
      return { ok: false, unmetCount: 3, allDaysComplete: false, noDishOver2Days: false, bothProteinSources: false };
    }
    var allDaysComplete = true;
    var dayFreq = {};
    var hasAnimal = false;
    var hasPlant = false;

    for (var d = 0; d < 3; d++) {
      var list = Array.isArray(days[d]) ? days[d] : [];
      if (!mealOk(list).ok) allDaysComplete = false;
      var inThisDay = {};
      for (var i = 0; i < list.length; i++) {
        var id = typeof list[i] === 'string' ? list[i] : (list[i] && list[i].id);
        var f = FOOD_MAP[id];
        if (!f) continue;
        if (!inThisDay[id]) {
          inThisDay[id] = true;
          dayFreq[id] = (dayFreq[id] || 0) + 1;
        }
        if (f.proteinSource === 'animal') hasAnimal = true;
        if (f.proteinSource === 'plant') hasPlant = true;
      }
    }

    var noDishOver2Days = true;
    var keys = Object.keys(dayFreq);
    for (var ki = 0; ki < keys.length; ki++) {
      if (dayFreq[keys[ki]] > 2) { noDishOver2Days = false; break; }
    }
    var bothProteinSources = hasAnimal && hasPlant;

    var unmetCount = (allDaysComplete ? 0 : 1) + (noDishOver2Days ? 0 : 1) + (bothProteinSources ? 0 : 1);
    return {
      ok: unmetCount === 0,
      unmetCount: unmetCount,
      allDaysComplete: allDaysComplete,
      noDishOver2Days: noDishOver2Days,
      bothProteinSources: bothProteinSources
    };
  }

  var model = {
    FOODS: FOODS,
    ALL_GROUPS: ALL_GROUPS,
    groups: groups,
    mealOk: mealOk,
    weekOk: weekOk
  };

  function bi(vi, en) {
    return '<span class="bi"><span class="vi">' + vi + '</span><span class="en">' + en + '</span></span>';
  }

  function miniIconSvg(id) {
    var inner = '';
    if (id === 'com') {
      inner = '<path d="M4 16 Q16 26 28 16 Z" fill="#0284c7"/><path d="M6 16 Q16 6 26 16 Z" fill="#fefce8" stroke="#d97706" stroke-width="1.4"/>';
    } else if (id === 'bun') {
      inner = '<path d="M4 17 Q16 27 28 17 Z" fill="#0369a1"/><path d="M7 16 Q11 9 16 14 Q21 9 25 16" fill="none" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (id === 'khoai') {
      inner = '<ellipse cx="16" cy="16" rx="11" ry="6" transform="rotate(-20 16 16)" fill="#c2410c" stroke="#7c2d12" stroke-width="1.3"/><ellipse cx="18" cy="15" rx="4" ry="2.2" transform="rotate(-20 18 15)" fill="#fde047"/>';
    } else if (id === 'ca') {
      inner = '<ellipse cx="15" cy="16" rx="9" ry="5.5" fill="#ea580c" stroke="#9a3412" stroke-width="1.3"/><polygon points="23,16 29,11 29,21" fill="#ea580c"/><circle cx="11" cy="15" r="1.3" fill="#fff"/>';
    } else if (id === 'trung') {
      inner = '<ellipse cx="16" cy="16" rx="11" ry="8.5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/><circle cx="16" cy="16" r="4.5" fill="#f59e0b"/>';
    } else if (id === 'dau') {
      inner = '<rect x="6" y="10" width="10" height="10" rx="2" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/><rect x="16" y="12" width="10" height="10" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="1.4"/>';
    } else if (id === 'ga') {
      inner = '<ellipse cx="14" cy="14" rx="7.5" ry="5.5" transform="rotate(-25 14 14)" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3"/><line x1="20" y1="18" x2="26" y2="23" stroke="#fef3c7" stroke-width="3.2" stroke-linecap="round"/>';
    } else if (id === 'lac') {
      inner = '<ellipse cx="12" cy="17" rx="5" ry="4" fill="#d97706" stroke="#78350f" stroke-width="1.3"/><ellipse cx="20" cy="14" rx="5" ry="4" fill="#b45309" stroke="#78350f" stroke-width="1.3"/>';
    } else if (id === 'rau') {
      inner = '<path d="M8 24 Q12 12 20 8" fill="none" stroke="#15803d" stroke-width="2.4"/><ellipse cx="18" cy="12" rx="5" ry="2.8" transform="rotate(-35 18 12)" fill="#22c55e"/><ellipse cx="13" cy="17" rx="5" ry="2.6" transform="rotate(20 13 17)" fill="#16a34a"/>';
    } else if (id === 'carot') {
      inner = '<polygon points="7,24 21,9 24,12" fill="#f97316" stroke="#c2410c" stroke-width="1.2"/><line x1="22" y1="10" x2="26" y2="6" stroke="#16a34a" stroke-width="2.2"/>';
    } else if (id === 'bi') {
      inner = '<path d="M4 16 Q16 26 28 16 Z" fill="#15803d"/><ellipse cx="16" cy="16" rx="11" ry="3.5" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>';
    } else if (id === 'chuoi') {
      inner = '<path d="M8 22 Q18 24 24 10 Q18 17 8 18 Z" fill="#facc15" stroke="#a16207" stroke-width="1.3"/>';
    } else if (id === 'cam') {
      inner = '<circle cx="16" cy="17" r="8.5" fill="#fb923c" stroke="#c2410c" stroke-width="1.3"/><ellipse cx="19" cy="7" rx="3.5" ry="1.8" fill="#16a34a"/>';
    } else {
      inner = '<path d="M8 10 L24 10 L22 25 L10 25 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/><rect x="7" y="8" width="18" height="3" rx="1.2" fill="#38bdf8"/>';
    }
    return '<svg viewBox="0 0 32 32" width="24" height="24" style="flex-shrink:0" aria-hidden="true">' + inner + '</svg>';
  }

  function makeFoodSvg(id, cx, cy) {
    var svg = KL.svg;
    var g = svg.el('g', { transform: 'translate(' + (cx - 16) + ',' + (cy - 16) + ')' }, []);
    if (id === 'com') {
      g.appendChild(svg.el('path', { d: 'M4 16 Q16 26 28 16 Z', fill: '#0284c7' }, []));
      g.appendChild(svg.el('path', { d: 'M6 16 Q16 6 26 16 Z', fill: '#fefce8', stroke: '#d97706', 'stroke-width': 1.4 }, []));
    } else if (id === 'bun') {
      g.appendChild(svg.el('path', { d: 'M4 17 Q16 27 28 17 Z', fill: '#0369a1' }, []));
      g.appendChild(svg.el('path', { d: 'M7 16 Q11 9 16 14 Q21 9 25 16', fill: 'none', stroke: '#facc15', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, []));
    } else if (id === 'khoai') {
      g.appendChild(svg.el('ellipse', { cx: 16, cy: 16, rx: 11, ry: 6, transform: 'rotate(-20 16 16)', fill: '#c2410c', stroke: '#7c2d12', 'stroke-width': 1.3 }, []));
      g.appendChild(svg.el('ellipse', { cx: 18, cy: 15, rx: 4, ry: 2.2, transform: 'rotate(-20 18 15)', fill: '#fde047' }, []));
    } else if (id === 'ca') {
      g.appendChild(svg.el('ellipse', { cx: 15, cy: 16, rx: 9, ry: 5.5, fill: '#ea580c', stroke: '#9a3412', 'stroke-width': 1.3 }, []));
      g.appendChild(svg.el('polygon', { points: '23,16 29,11 29,21', fill: '#ea580c' }, []));
      g.appendChild(svg.el('circle', { cx: 11, cy: 15, r: 1.3, fill: '#fff' }, []));
    } else if (id === 'trung') {
      g.appendChild(svg.el('ellipse', { cx: 16, cy: 16, rx: 11, ry: 8.5, fill: '#fffbeb', stroke: '#d97706', 'stroke-width': 1.4 }, []));
      g.appendChild(svg.el('circle', { cx: 16, cy: 16, r: 4.5, fill: '#f59e0b' }, []));
    } else if (id === 'dau') {
      g.appendChild(svg.el('rect', { x: 6, y: 10, width: 10, height: 10, rx: 2, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 1.4 }, []));
      g.appendChild(svg.el('rect', { x: 16, y: 12, width: 10, height: 10, rx: 2, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 1.4 }, []));
    } else if (id === 'ga') {
      g.appendChild(svg.el('ellipse', { cx: 14, cy: 14, rx: 7.5, ry: 5.5, transform: 'rotate(-25 14 14)', fill: '#dc2626', stroke: '#7f1d1d', 'stroke-width': 1.3 }, []));
      g.appendChild(svg.el('line', { x1: 20, y1: 18, x2: 26, y2: 23, stroke: '#fef3c7', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, []));
    } else if (id === 'lac') {
      g.appendChild(svg.el('ellipse', { cx: 12, cy: 17, rx: 5, ry: 4, fill: '#d97706', stroke: '#78350f', 'stroke-width': 1.3 }, []));
      g.appendChild(svg.el('ellipse', { cx: 20, cy: 14, rx: 5, ry: 4, fill: '#b45309', stroke: '#78350f', 'stroke-width': 1.3 }, []));
    } else if (id === 'rau') {
      g.appendChild(svg.el('path', { d: 'M8 24 Q12 12 20 8', fill: 'none', stroke: '#15803d', 'stroke-width': 2.4 }, []));
      g.appendChild(svg.el('ellipse', { cx: 18, cy: 12, rx: 5, ry: 2.8, transform: 'rotate(-35 18 12)', fill: '#22c55e' }, []));
      g.appendChild(svg.el('ellipse', { cx: 13, cy: 17, rx: 5, ry: 2.6, transform: 'rotate(20 13 17)', fill: '#16a34a' }, []));
    } else if (id === 'carot') {
      g.appendChild(svg.el('polygon', { points: '7,24 21,9 24,12', fill: '#f97316', stroke: '#c2410c', 'stroke-width': 1.2 }, []));
      g.appendChild(svg.el('line', { x1: 22, y1: 10, x2: 26, y2: 6, stroke: '#16a34a', 'stroke-width': 2.2 }, []));
    } else if (id === 'bi') {
      g.appendChild(svg.el('path', { d: 'M4 16 Q16 26 28 16 Z', fill: '#15803d' }, []));
      g.appendChild(svg.el('ellipse', { cx: 16, cy: 16, rx: 11, ry: 3.5, fill: '#facc15', stroke: '#ca8a04', 'stroke-width': 1.2 }, []));
    } else if (id === 'chuoi') {
      g.appendChild(svg.el('path', { d: 'M8 22 Q18 24 24 10 Q18 17 8 18 Z', fill: '#facc15', stroke: '#a16207', 'stroke-width': 1.3 }, []));
    } else if (id === 'cam') {
      g.appendChild(svg.el('circle', { cx: 16, cy: 17, r: 8.5, fill: '#fb923c', stroke: '#c2410c', 'stroke-width': 1.3 }, []));
      g.appendChild(svg.el('ellipse', { cx: 19, cy: 7, rx: 3.5, ry: 1.8, fill: '#16a34a' }, []));
    } else {
      g.appendChild(svg.el('path', { d: 'M8 10 L24 10 L22 25 L10 25 Z', fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.4 }, []));
      g.appendChild(svg.el('rect', { x: 7, y: 8, width: 18, height: 3, rx: 1.2, fill: '#38bdf8' }, []));
    }
    return g;
  }

  function renderWidget(container, ctx) {
    var state = {
      tab: 'meal',
      activeDay: 0,
      days: [[], [], []],
      inspectMode: false,
      inspectedId: null,
      statusHtml: '',
      statusTone: '',
      predChoice: null,
      predRevealed: false
    };

    var rootEl = document.createElement('div');
    rootEl.style.cssText = 'font-family:system-ui,sans-serif;background:#fff;border:1.5px solid #cbd5e1;border-radius:14px;padding:12px;max-width:640px;margin:0 auto;';
    container.innerHTML = '';
    container.appendChild(rootEl);

    function btnStyle(active) {
      if (active) {
        return 'min-height:44px;padding:8px 12px;border-radius:10px;border:2px solid #0f172a;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px;';
      }
      return 'min-height:44px;padding:8px 12px;border-radius:10px;border:1.5px solid #94a3b8;background:#f8fafc;color:#0f172a;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-size:14px;';
    }

    function applyWhiteBi(btn) {
      var spans = btn.querySelectorAll('.vi, .en');
      for (var i = 0; i < spans.length; i++) spans[i].style.color = '#ffffff';
    }

    function clearStatus() {
      state.statusHtml = '';
      state.statusTone = '';
    }

    function buildMealSvg(dayList) {
      var svg = KL.svg;
      var s = svg.create(400, 195);
      s.appendChild(svg.el('rect', { x: 4, y: 4, width: 392, height: 187, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }, []));
      var dayLabelVi = state.tab === 'meal' ? 'Khay trưa (tối đa 4 món)' : ('Khay trưa Ngày ' + (state.activeDay + 1));
      var dayLabelEn = state.tab === 'meal' ? 'Lunch tray (up to 4 dishes)' : ('Day ' + (state.activeDay + 1) + ' lunch tray');
      s.appendChild(svg.biText(200, 26, { vi: dayLabelVi, en: dayLabelEn }, { size: 17, weight: '700', fill: '#0f172a' }));

      var centers = [
        { x: 54, y: 120 }, { x: 151, y: 120 }, { x: 248, y: 120 }, { x: 345, y: 120 }
      ];
      for (var i = 0; i < 4; i++) {
        var c = centers[i];
        var fid = dayList[i];
        s.appendChild(svg.el('rect', {
          x: c.x - 46, y: 74, width: 92, height: 104, rx: 10,
          fill: fid ? '#ffffff' : '#f1f5f9',
          stroke: fid ? '#0284c7' : '#cbd5e1',
          'stroke-width': fid ? 1.8 : 1.4,
          'stroke-dasharray': fid ? '' : '4 3'
        }, []));
        if (fid && FOOD_MAP[fid]) {
          s.appendChild(makeFoodSvg(fid, c.x, 102));
          s.appendChild(svg.biText(c.x, 138, { vi: FOOD_MAP[fid].vi, en: FOOD_MAP[fid].en }, { size: 17, weight: '600', fill: '#0f172a' }));
        } else {
          s.appendChild(svg.biText(c.x, 122, { vi: 'Ô ' + (i + 1), en: 'Slot ' + (i + 1) }, { size: 17, weight: '600', fill: '#94a3b8' }));
        }
      }
      return s;
    }

    function buildPredictSvg() {
      var svg = KL.svg;
      var s = svg.create(400, 195);
      s.appendChild(svg.el('rect', { x: 4, y: 4, width: 392, height: 187, rx: 14, fill: '#fffbeb', stroke: '#f59e0b', 'stroke-width': 1.5 }, []));
      s.appendChild(svg.biText(200, 26, { vi: 'Khay trưa của Nam (đã bỏ cá)', en: 'Nam\'s tray (fish removed)' }, { size: 17, weight: '700', fill: '#0f172a' }));

      var fixed = ['com', 'rau', 'chuoi'];
      var xs = [54, 151, 248];
      for (var i = 0; i < fixed.length; i++) {
        var f = FOOD_MAP[fixed[i]];
        s.appendChild(svg.el('rect', { x: xs[i] - 46, y: 74, width: 92, height: 104, rx: 10, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 1.4 }, []));
        s.appendChild(makeFoodSvg(f.id, xs[i], 102));
        s.appendChild(svg.biText(xs[i], 138, { vi: f.vi, en: f.en }, { size: 17, weight: '600', fill: '#0f172a' }));
      }
      var slotFill = state.predRevealed ? '#dcfce7' : '#fef2f2';
      var slotStroke = state.predRevealed ? '#16a34a' : '#dc2626';
      s.appendChild(svg.el('rect', { x: 299, y: 74, width: 92, height: 104, rx: 10, fill: slotFill, stroke: slotStroke, 'stroke-width': 2 }, []));
      if (state.predRevealed) {
        s.appendChild(makeFoodSvg('trung', 345, 102));
        s.appendChild(svg.biText(345, 138, { vi: 'Trứng rán', en: 'Fried egg' }, { size: 17, weight: '700', fill: '#15803d' }));
      } else {
        s.appendChild(svg.biText(345, 122, { vi: 'Món bù?', en: 'Swap?' }, { size: 17, weight: '700', fill: '#dc2626' }));
      }
      return s;
    }

    function render() {
      rootEl.innerHTML = '';

      // Top tabs
      var tabsRow = document.createElement('div');
      tabsRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
      var tabs = [
        { id: 'meal',    role: 'tab-meal',    vi: '1 bữa trưa',       en: '1 lunch' },
        { id: 'week',    role: 'tab-week',    vi: 'Thực đơn 3 ngày',  en: '3-day menu' },
        { id: 'predict', role: 'tab-predict', vi: 'Đoán trước',       en: 'Predict' }
      ];
      for (var ti = 0; ti < tabs.length; ti++) {
        (function (t) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', t.role);
          var isAct = state.tab === t.id;
          b.style.cssText = btnStyle(isAct);
          b.innerHTML = bi(t.vi, t.en);
          if (isAct) applyWhiteBi(b);
          b.addEventListener('click', function () {
            state.tab = t.id;
            if (t.id === 'meal') state.activeDay = 0;
            clearStatus();
            render();
          });
          tabsRow.appendChild(b);
        })(tabs[ti]);
      }
      rootEl.appendChild(tabsRow);

      if (state.tab === 'predict') {
        var pSvgWrap = document.createElement('div');
        pSvgWrap.style.cssText = 'margin-bottom:10px;';
        pSvgWrap.appendChild(buildPredictSvg());
        rootEl.appendChild(pSvgWrap);

        var pPrompt = document.createElement('div');
        pPrompt.style.cssText = 'font-size:15px;color:#0f172a;margin-bottom:10px;line-height:1.45;';
        pPrompt.innerHTML = bi(
          'Khay cũ có cá kho. Nam dị ứng cá nên phải bỏ món đó. Theo con, món nào bù được hết những nhóm chất vừa mất?',
          'The tray had braised fish. Nam is allergic to fish, so it was taken off. Which dish do you think brings back every nutrient group that was lost?'
        );
        rootEl.appendChild(pPrompt);

        var predRow = document.createElement('div');
        predRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
        var pOpts = [
          { id: 'dau', role: 'pred-dau', vi: 'Đậu phụ', en: 'Tofu' },
          { id: 'trung', role: 'pred-trung', vi: 'Trứng rán', en: 'Fried egg' },
          { id: 'suachua', role: 'pred-suachua', vi: 'Sữa chua', en: 'Yoghurt' }
        ];
        for (var pi = 0; pi < pOpts.length; pi++) {
          (function (po) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', po.role);
            var isSel = state.predChoice === po.id;
            b.style.cssText = btnStyle(isSel) + (state.predRevealed ? 'opacity:0.75;cursor:default;' : '');
            b.disabled = state.predRevealed;
            b.innerHTML = miniIconSvg(po.id) + bi(po.vi, po.en);
            if (isSel) applyWhiteBi(b);
            b.addEventListener('click', function () {
              if (state.predRevealed) return;
              state.predChoice = po.id;
              clearStatus();
              render();
            });
            predRow.appendChild(b);
          })(pOpts[pi]);
        }
        rootEl.appendChild(predRow);

        var revBtn = document.createElement('button');
        revBtn.type = 'button';
        revBtn.setAttribute('data-role', 'pred-reveal');
        revBtn.disabled = state.predRevealed || !state.predChoice;
        revBtn.style.cssText = btnStyle(!revBtn.disabled) + (revBtn.disabled ? 'opacity:0.55;cursor:default;' : '');
        revBtn.innerHTML = bi('Xem kết quả', 'Reveal result');
        if (!revBtn.disabled) applyWhiteBi(revBtn);
        revBtn.addEventListener('click', function () {
          if (state.predRevealed || !state.predChoice) return;
          state.predRevealed = true;
          if (state.predChoice === 'trung') {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Con đoán đúng. Bỏ cá thì mất chất đạm và chất béo. Trứng rán có nhiều cả hai.',
              'Your guess is right. Without fish, the tray loses protein and fat. Fried egg is rich in both.'
            );
          } else {
            state.statusTone = 'info';
            state.statusHtml = bi(
              'Bỏ cá thì mất chất đạm và chất béo. Món con chọn có nhiều đạm nhưng ít béo. Trứng rán có nhiều cả hai. Đậu phụ đem rán với dầu cũng bù được.',
              'Without fish, the tray loses protein and fat. Your dish has plenty of protein but little fat. Fried egg is rich in both. Tofu fried in oil would work too.'
            );
          }
          if (ctx && typeof ctx.done === 'function') ctx.done('t-predict');
          render();
        });
        rootEl.appendChild(revBtn);

        if (state.statusHtml) {
          var pSt = document.createElement('div');
          pSt.setAttribute('data-role', 'status-msg');
          pSt.style.cssText = 'margin-top:10px;padding:10px 12px;border-radius:10px;font-size:14px;background:' +
            (state.statusTone === 'ok' ? '#dcfce7;color:#14532d;border:1px solid #86efac;' : '#e0f2fe;color:#0c4a6e;border:1px solid #7dd3fc;');
          pSt.innerHTML = state.statusHtml;
          rootEl.appendChild(pSt);
        }
        return;
      }

      // Day selector for 3-day tab
      if (state.tab === 'week') {
        var dayRow = document.createElement('div');
        dayRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';
        for (var di = 0; di < 3; di++) {
          (function (idx) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('data-role', 'day-' + idx);
            var isCur = state.activeDay === idx;
            b.style.cssText = btnStyle(isCur);
            var cnt = state.days[idx].length;
            b.innerHTML = bi('Ngày ' + (idx + 1) + ' (' + cnt + '/4)', 'Day ' + (idx + 1) + ' (' + cnt + '/4)');
            if (isCur) applyWhiteBi(b);
            b.addEventListener('click', function () {
              state.activeDay = idx;
              clearStatus();
              render();
            });
            dayRow.appendChild(b);
          })(di);
        }
        rootEl.appendChild(dayRow);
      }

      var curList = state.days[state.activeDay];

      // Tray SVG
      var svgWrap = document.createElement('div');
      svgWrap.style.cssText = 'margin-bottom:10px;';
      svgWrap.appendChild(buildMealSvg(curList));
      rootEl.appendChild(svgWrap);

      // Slot remove buttons (for keyboard/touch clarity)
      if (curList.length > 0) {
        var slotRow = document.createElement('div');
        slotRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;';
        for (var si = 0; si < curList.length; si++) {
          (function (sIdx, fid) {
            var f = FOOD_MAP[fid];
            var rb = document.createElement('button');
            rb.type = 'button';
            rb.setAttribute('data-role', 'remove-slot-' + sIdx);
            rb.style.cssText = 'min-height:44px;padding:6px 10px;border-radius:9px;border:1.5px solid #cbd5e1;background:#fff1f2;color:#9f1239;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;';
            rb.innerHTML = bi('Bỏ ' + f.vi, 'Remove ' + f.en);
            rb.addEventListener('click', function () {
              state.days[state.activeDay].splice(sIdx, 1);
              clearStatus();
              render();
            });
            slotRow.appendChild(rb);
          })(si, curList[si]);
        }
        rootEl.appendChild(slotRow);
      }

      // Controls row: Soi chất + Clear + Check
      var ctrlRow = document.createElement('div');
      ctrlRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;';

      var inspBtn = document.createElement('button');
      inspBtn.type = 'button';
      inspBtn.setAttribute('data-role', 'inspect-toggle');
      inspBtn.style.cssText = btnStyle(state.inspectMode);
      inspBtn.innerHTML = bi(state.inspectMode ? 'Đang soi: bấm một món' : 'Soi chất', state.inspectMode ? 'Inspecting: tap a food' : 'Inspect food');
      if (state.inspectMode) applyWhiteBi(inspBtn);
      inspBtn.addEventListener('click', function () {
        state.inspectMode = !state.inspectMode;
        if (!state.inspectMode) state.inspectedId = null;
        clearStatus();
        render();
      });
      ctrlRow.appendChild(inspBtn);

      var clrBtn = document.createElement('button');
      clrBtn.type = 'button';
      clrBtn.setAttribute('data-role', 'clear-day');
      clrBtn.style.cssText = btnStyle(false);
      clrBtn.innerHTML = bi('Xoá khay này', 'Clear tray');
      clrBtn.addEventListener('click', function () {
        state.days[state.activeDay] = [];
        clearStatus();
        render();
      });
      ctrlRow.appendChild(clrBtn);

      var chkBtn = document.createElement('button');
      chkBtn.type = 'button';
      chkBtn.setAttribute('data-role', state.tab === 'meal' ? 'check-meal' : 'check-week');
      chkBtn.style.cssText = btnStyle(true);
      chkBtn.innerHTML = bi(
        state.tab === 'meal' ? 'Kiểm tra bữa trưa' : 'Kiểm tra 3 ngày',
        state.tab === 'meal' ? 'Check lunch' : 'Check 3 days'
      );
      applyWhiteBi(chkBtn);
      chkBtn.addEventListener('click', function () {
        if (state.tab === 'meal') {
          var r = mealOk(state.days[0]);
          if (r.ok) {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Khay trưa có đủ bốn nhóm chất, chỉ với ' + r.count + ' món.',
              'This lunch has all four nutrient groups in just ' + r.count + ' dishes.'
            );
            if (ctx && typeof ctx.done === 'function') ctx.done('t-meal');
          } else {
            state.statusTone = 'warn';
            state.statusHtml = bi(
              'Khay trưa còn thiếu ' + r.missing.length + ' nhóm chất. Bật Soi chất để kiểm tra từng món.',
              'Nutrient groups still missing: ' + r.missing.length + '. Turn on Inspect food and check each dish.'
            );
          }
        } else {
          var w = weekOk(state.days);
          if (w.ok) {
            state.statusTone = 'ok';
            state.statusHtml = bi(
              'Được rồi. Bữa nào cũng đủ nhóm, có đổi món, có đạm từ con vật và từ cây.',
              'Done. Every lunch has all the groups, the dishes change, and there is protein from animals and plants.'
            );
            if (ctx && typeof ctx.done === 'function') ctx.done('t-week');
          } else {
            state.statusTone = 'warn';
            state.statusHtml = bi(
              'Còn thiếu ' + w.unmetCount + ' điều kiện. Xem lại từng ngày, số lần lặp món và nguồn đạm.',
              'Rules not met yet: ' + w.unmetCount + '. Check each day, repeated dishes and where the protein comes from.'
            );
          }
        }
        render();
      });
      ctrlRow.appendChild(chkBtn);
      rootEl.appendChild(ctrlRow);

      // Inspector panel
      if (state.inspectMode && state.inspectedId && FOOD_MAP[state.inspectedId]) {
        var inf = FOOD_MAP[state.inspectedId];
        var panel = document.createElement('div');
        panel.setAttribute('data-role', 'inspect-panel');
        panel.style.cssText = 'margin-bottom:10px;padding:10px 12px;border-radius:10px;background:#f0f9ff;border:1.5px solid #38bdf8;font-size:14px;';
        var badges = '';
        for (var gi = 0; gi < inf.groups.length; gi++) {
          var gm = GROUP_META[inf.groups[gi]];
          badges += '<span style="display:inline-block;margin:2px 6px 2px 0;padding:3px 8px;border-radius:999px;background:' + gm.bg + ';color:' + gm.color + ';font-weight:700;">' + bi(gm.vi, gm.en) + '</span>';
        }
        var srcNote = '';
        if (inf.proteinSource === 'animal') srcNote = ' · ' + bi('Đạm từ con vật', 'Animal protein');
        if (inf.proteinSource === 'plant') srcNote = ' · ' + bi('Đạm từ cây', 'Plant protein');
        panel.innerHTML = '<strong>' + bi(inf.vi, inf.en) + '</strong>' + srcNote + '<div style="margin-top:6px;">' + badges + '</div>';
        rootEl.appendChild(panel);
      }

      // Status message
      if (state.statusHtml) {
        var st = document.createElement('div');
        st.setAttribute('data-role', 'status-msg');
        st.style.cssText = 'margin-bottom:10px;padding:10px 12px;border-radius:10px;font-size:14px;background:' +
          (state.statusTone === 'ok' ? '#dcfce7;color:#14532d;border:1px solid #86efac;' : '#fef3c7;color:#78350f;border:1px solid #fcd34d;');
        st.innerHTML = state.statusHtml;
        rootEl.appendChild(st);
      }

      // 14-food grid
      var grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;';
      for (var k = 0; k < FOODS.length; k++) {
        (function (food) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('data-role', 'food-' + food.id);
          var inTray = curList.indexOf(food.id) !== -1;
          b.style.cssText = btnStyle(inTray) + 'justify-content:flex-start;';
          b.innerHTML = miniIconSvg(food.id) + bi(food.vi, food.en);
          if (inTray) applyWhiteBi(b);
          b.addEventListener('click', function () {
            if (state.inspectMode) {
              state.inspectedId = food.id;
              clearStatus();
              render();
              return;
            }
            var idx = curList.indexOf(food.id);
            if (idx !== -1) {
              curList.splice(idx, 1);
            } else if (curList.length < 4) {
              curList.push(food.id);
            } else {
              state.statusTone = 'warn';
              state.statusHtml = bi('Khay đã đủ 4 món. Con bỏ bớt một món rồi mới thêm được.', 'The tray already has 4 dishes. Take one off before you add another.');
              render();
              return;
            }
            clearStatus();
            render();
          });
          grid.appendChild(b);
        })(FOODS[k]);
      }
      rootEl.appendChild(grid);
    }

    render();
  }

  renderWidget.model = model;
  KL.registerWidget('s4-balanced-meals/week', renderWidget);
})(typeof window !== 'undefined' ? window : globalThis);
