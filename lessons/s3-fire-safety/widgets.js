/* s3-fire-safety widgets (TNXH 3 · Bài 2, Phòng tránh hoả hoạn khi ở nhà): "s3-fire-safety/hazards".
 * "Tìm chỗ nguy hiểm": 8 spots in a Vietnamese home (5 fire hazards, 3 safe items).
 * Tap any spot to inspect it; hazards turn red with a reason, safe items turn green.
 * Tasks ticked via ctx.done: find-electric (outlet + wire), find-flame (stove + candle + lighter), find-all (all 5).
 * Pure model: KL.widgets['s3-fire-safety/hazards'].model. Shared SVG helpers: .draw.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c';

  function q(vi, en) { return { vi: vi, en: en }; }

  var SPOTS = [
    { id: 'stove', hazard: true, group: 'flame', label: q('Bếp ga gần rèm', 'Gas stove near curtain'),
      reason: q('Nguy cơ cháy! Lửa bếp ga rất dễ bén vào rèm vải gần đó.', 'Fire hazard! The gas flame can easily ignite the nearby curtain.') },
    { id: 'outlet', hazard: true, group: 'electric', label: q('Ổ cắm quá tải', 'Overloaded socket'),
      reason: q('Nguy cơ cháy! Cắm quá nhiều phích làm ổ điện nóng và dễ chập cháy.', 'Fire hazard! Too many plugs overheat the socket and can cause a fire.') },
    { id: 'candle', hazard: true, group: 'flame', label: q('Nến gần sách vở', 'Candle near books'),
      reason: q('Nguy cơ cháy! Nến đang cháy dễ đổ làm bén lửa sang giấy vở.', 'Fire hazard! A lit candle can tip over and set paper on fire.') },
    { id: 'wire', hazard: true, group: 'electric', label: q('Dây điện hở vỏ', 'Frayed power cord'),
      reason: q('Nguy cơ cháy! Dây điện hở dễ phát tia lửa và gây giật, cần báo người lớn.', 'Fire hazard! A frayed cord can spark or shock you; tell an adult.') },
    { id: 'lighter', hazard: true, group: 'flame', label: q('Bật lửa trên bàn', 'Lighter on low table'),
      reason: q('Nguy cơ cháy! Bật lửa và diêm phải cất cao, xa tầm tay trẻ nhỏ.', 'Fire hazard! Lighters and matches must be kept high, away from kids.') },
    { id: 'jug', hazard: false, group: 'safe', label: q('Bình nước lọc', 'Water pitcher'),
      reason: q('An toàn. Bình nước lọc trên bàn không tự gây cháy.', 'Safe. A pitcher of drinking water cannot start a fire.') },
    { id: 'pillow', hazard: false, group: 'safe', label: q('Gối trên giường', 'Bed pillow'),
      reason: q('An toàn. Gối đặt xa đèn và ổ điện không gây cháy.', 'Safe. A pillow away from lamps and sockets is safe.') },
    { id: 'books', hazard: false, group: 'safe', label: q('Kệ sách gọn gàng', 'Tidy bookshelf'),
      reason: q('An toàn. Kệ sách đặt xa bếp và nến rất gọn gàng, an toàn.', 'Safe. A bookshelf kept away from stoves and candles is safe.') }
  ];
  var BY = {};
  SPOTS.forEach(function (s) { BY[s.id] = s; });

  var HAZARD_IDS = SPOTS.filter(function (s) { return s.hazard; }).map(function (s) { return s.id; });
  var TASK_REQ = {
    'find-electric': ['outlet', 'wire'],
    'find-flame': ['stove', 'candle', 'lighter'],
    'find-all': HAZARD_IDS.slice()
  };

  function toIdList(set) {
    if (!set) return [];
    if (Array.isArray(set)) return set;
    if (typeof set.forEach === 'function' && typeof set.has === 'function') {
      var arr = []; set.forEach(function (v) { arr.push(v); }); return arr;
    }
    return Object.keys(set).filter(function (k) { return !!set[k]; });
  }

  var model = {
    SPOTS: SPOTS,
    TASKS: Object.keys(TASK_REQ),
    TASK_REQ: TASK_REQ,
    hazards: function () { return HAZARD_IDS.slice(); },
    isHazard: function (id) { return !!(BY[id] && BY[id].hazard); },
    infoOf: function (id) { return BY[id] || null; },
    found: function (set) {
      var list = toIdList(set), seen = {};
      return HAZARD_IDS.filter(function (id) {
        if (list.indexOf(id) >= 0 && !seen[id]) { seen[id] = true; return true; }
        return false;
      });
    },
    tasksDone: function (set) {
      var f = model.found(set);
      return model.TASKS.filter(function (t) {
        return TASK_REQ[t].every(function (id) { return f.indexOf(id) >= 0; });
      });
    }
  };

  /* ---------- drawing kit ---------- */
  function g(x, y, s, inner, cls) {
    return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function flame(x, y, s) {
    return g(x, y, s || 1,
      '<path d="M0,-22 C12,-10 14,4 0,14 C-14,4 -12,-10 0,-22 Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
      '<path d="M0,-10 C6,-2 6,6 0,12 C-6,6 -6,-2 0,-10 Z" fill="#fde047"/>');
  }
  function stoveIcon() {
    return '<rect x="-42" y="4" width="84" height="28" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<circle cx="-20" cy="18" r="5" fill="#475569"/><circle cx="20" cy="18" r="5" fill="#475569"/>' +
      '<path d="M-24,4 L-24,-6 L24,-6 L24,4" fill="none" stroke="#334155" stroke-width="3"/>' +
      flame(0, -14, 0.9) +
      '<path d="M32,-38 Q48,-10 34,26 L54,26 L54,-38 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="2.5"/>';
  }
  function outletIcon() {
    return '<rect x="-44" y="-8" width="88" height="30" rx="6" fill="#fff" stroke="#475569" stroke-width="3"/>' +
      '<rect x="-32" y="-26" width="16" height="20" rx="3" fill="#334155"/>' +
      '<rect x="-8" y="-28" width="16" height="22" rx="3" fill="#334155"/>' +
      '<rect x="16" y="-26" width="16" height="20" rx="3" fill="#334155"/>' +
      '<path d="M-24,-26 q-10,-12 4,-16 M0,-28 q0,-14 14,-14 M24,-26 q12,-10 2,-16" fill="none" stroke="#1e293b" stroke-width="3"/>' +
      '<path d="M-38,-36 L-28,-22 M38,-36 L28,-22 M0,-44 L0,-30" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
  }
  function candleIcon() {
    return '<rect x="-28" y="-2" width="16" height="34" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      flame(-20, -14, 0.65) +
      '<rect x="-4" y="10" width="46" height="12" rx="2" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<rect x="-2" y="22" width="48" height="12" rx="2" fill="#bbf7d0" stroke="#15803d" stroke-width="2.2"/>';
  }
  function wireIcon() {
    return '<path d="M-46,10 Q-16,-14 0,8 Q18,28 46,2" fill="none" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="0" cy="8" r="10" fill="#fef08a" stroke="#dc2626" stroke-width="2.5"/>' +
      '<path d="M-6,-14 L0,-2 L8,-14 M-10,20 L0,14 L10,22" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>';
  }
  function lighterIcon() {
    return '<rect x="-14" y="-8" width="28" height="40" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>' +
      '<rect x="-12" y="-18" width="24" height="12" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>' +
      flame(0, -28, 0.55);
  }
  function jugIcon() {
    return '<path d="M18,-10 q14,0 14,14 q0,14 -14,14" fill="none" stroke="#0284c7" stroke-width="4"/>' +
      '<path d="M-18,-24 L18,-24 L20,30 L-20,30 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-18,-4 L18,-4 L20,30 L-20,30 Z" fill="#7dd3fc"/>';
  }
  function pillowIcon() {
    return '<rect x="-36" y="-16" width="72" height="40" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>' +
      '<path d="M-20,-4 Q0,6 20,-4" fill="none" stroke="#93c5fd" stroke-width="3" stroke-linecap="round"/>';
  }
  function booksIcon() {
    return '<rect x="-40" y="22" width="80" height="8" rx="3" fill="#b45309"/>' +
      '<rect x="-32" y="-18" width="16" height="40" rx="2" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>' +
      '<rect x="-12" y="-24" width="16" height="46" rx="2" fill="#4ade80" stroke="#15803d" stroke-width="2"/>' +
      '<rect x="8" y="-14" width="16" height="36" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>';
  }
  function noMark(x, y, r) {
    var d = (r * 0.7).toFixed(1);
    return '<g class="no-mark"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="5.5"/>' +
      '<path d="M' + (x - d) + ',' + (y - d) + ' L' + (x + +d) + ',' + (y + +d) + '" stroke="' + RED + '" stroke-width="5.5" stroke-linecap="round"/></g>';
  }
  function hazardMark(x, y, r) {
    r = r || 14;
    return '<g class="hazard-mark"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + RED + '" stroke="#fff" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">!</text></g>';
  }
  function okMark(x, y) {
    return '<g class="ok-mark"><circle cx="' + x + '" cy="' + y + '" r="14" fill="' + GREEN + '"/>' +
      '<path d="M' + (x - 6) + ',' + y + ' l4,5 l9,-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }

  var ICONS = {
    stove: stoveIcon, outlet: outletIcon, candle: candleIcon, wire: wireIcon,
    lighter: lighterIcon, jug: jugIcon, pillow: pillowIcon, books: booksIcon
  };

  function hazardsWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-fire-safety',
      '.fs{display:flex;flex-direction:column;gap:.65rem}' +
      '.fs-bar{display:flex;justify-content:space-between;align-items:center;padding:.45rem .7rem;border-radius:12px;background:#fff7ed;border:2px solid #fdba74;font-weight:800;font-size:1.05rem}' +
      '.fs-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:.5rem}' +
      '.fs-spot{display:flex;flex-direction:column;align-items:center;gap:.2rem;padding:.35rem;min-height:60px;border:3px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;font-weight:800;font-size:.98rem;line-height:1.25}' +
      '.fs-spot svg{width:100%;max-width:140px;height:auto;display:block}' +
      '.fs-spot[data-state="hazard"]{border-color:#dc2626;background:#fef2f2}' +
      '.fs-spot[data-state="safe"]{border-color:#16a34a;background:#f0fdf4}' +
      '.fs .wk-btn{min-height:48px;font-size:1rem}');

    var checked = {};
    var wrap = h('div.fs', { 'data-role': 'fs-board' });
    var counter = h('div.fs-bar', { 'data-role': 'fs-counter' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'fs-msg' });
    var btns = {};

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }

    var grid = h('div.fs-grid', { 'data-role': 'fs-grid' }, SPOTS.map(function (sp) {
      var b = h('button.fs-spot', { type: 'button', 'data-spot': sp.id, 'data-role': 'spot-' + sp.id });
      b.innerHTML = '<svg viewBox="0 0 140 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        g(70, 52, 0.95, ICONS[sp.id]()) + '</svg>';
      b.appendChild(bi(sp.label));
      b.addEventListener('click', function () { inspect(sp.id); });
      btns[sp.id] = b;
      return b;
    }));

    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Tìm lại từ đầu', 'Start again')));
    reset.addEventListener('click', function () { checked = {}; KL.ui.clear(msg); draw(); });

    function draw() {
      var f = model.found(checked);
      KL.ui.clear(counter).appendChild(bi(q('Đã tìm thấy: ' + f.length + ' / ' + HAZARD_IDS.length + ' chỗ nguy hiểm',
        'Found: ' + f.length + ' / ' + HAZARD_IDS.length + ' fire hazards')));
      SPOTS.forEach(function (sp) {
        var b = btns[sp.id];
        if (checked[sp.id]) b.setAttribute('data-state', sp.hazard ? 'hazard' : 'safe');
        else b.removeAttribute('data-state');
      });
      wrap.setAttribute('data-found', f.join(','));
    }

    function inspect(id) {
      checked[id] = true;
      draw();
      var info = model.infoOf(id);
      say(info.reason);
      var done = model.tasksDone(checked);
      done.forEach(function (t) { ctx.done(t); });
      if (done.indexOf('find-all') >= 0) {
        say(q('Giỏi lắm! Con đã tìm đủ cả 5 nguy cơ cháy trong nhà.', 'Great job! You found all 5 fire hazards at home.'));
      }
    }

    wrap.appendChild(counter);
    wrap.appendChild(grid);
    wrap.appendChild(msg);
    wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }

  hazardsWidget.model = model;
  hazardsWidget.draw = {
    g: g, flame: flame, stoveIcon: stoveIcon, outletIcon: outletIcon, candleIcon: candleIcon,
    wireIcon: wireIcon, lighterIcon: lighterIcon, jugIcon: jugIcon, pillowIcon: pillowIcon,
    booksIcon: booksIcon, noMark: noMark, hazardMark: hazardMark, okMark: okMark
  };
  KL.registerWidget('s3-fire-safety/hazards', hazardsWidget);
})(typeof window !== 'undefined' ? window : globalThis);
