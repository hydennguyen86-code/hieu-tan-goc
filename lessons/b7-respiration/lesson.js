/* [Opus] b7-respiration - Hô hấp tế bào / Cellular respiration (KHTN 7, Bài 25–26; thực hành Bài 27).
 * Content only; graph data lives in lessons/manifest.js. All text and figures are original.
 * Facts from the SGK (OCR pages 112–118):
 *   - Glucose + Oxygen -> Carbon dioxide + Nước + Năng lượng (ATP); happens in mitochondria (ti thể) of every living (eukaryotic) cell.
 *   - Synthesis (quang hợp) and breakdown (hô hấp) are opposite but depend on each other.
 *   - Burning fuel: energy all at once as heat, efficiency usually < 25 %; respiration: step by step, mostly kept as ATP, about 40 %.
 *   - Factors: water (Bảng 26.1, rice/wheat grains: 11–12 % water = 1,5 mg CO2 per kg per hour; 14–15 % = 4 to 5 times; 30–35 % = thousands
 *     of times), O2 (plants: below 5 % respiration falls), CO2 (3 % to 5 % already inhibits), temperature (too high or too low; people above 40 °C).
 *   - Storage: keep respiration at a minimum (too strong: nutrients and mass lost; stopped: cells die). Dry (grains 13 % to 16 % water),
 *     cold (potato 4 °C, cabbage 1 °C, orange 6 °C), high CO2 (sealed stores). Fresh produce at or below 0 °C is not advised.
 *   - Practical: sprouting seeds in a bell jar turn limewater cloudy (CO2); seeds soaked in warm water about 40 °C.
 * Pictures that count things (tests can count classes):
 *   picCell: 1 mitochondrion, chips glucose, o2 in; co2, water, atp out.   picEquation: 5 chips (2 in, 3 out).
 *   picCycle: chips co2, water, glucose, o2 in each row + 1 atp.   picGas: 2 O2 molecules (low O2 jar), 6 CO2 molecules (high CO2 jar).
 *   picWater: bars 20 px (x1) and 90 px (x4.5) to scale; third bar broken.   picFreeze: 6 ice crystals in the frozen cell.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  /** Bilingual label like KL.svg.t, but the English is never smaller than 18 and starts at least 1.1 x the font size below the Vietnamese. */
  function T(x, y, vi, en, opts) {
    var size = opts.size || 18, two = en !== vi, enSize = Math.max(18, Math.round(size * 0.8));
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '" fill="' + opts.fill + '" font-weight="' + (opts.weight || 700) + '"';
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var step = function (px) { return Math.ceil(px * 1.1); };
    var lines = function (t, px) { return Array.isArray(t) ? t.map(function (l, i) { return '<tspan x="' + x + '"' + (i ? ' dy="' + step(px) + '"' : '') + '>' + esc(l) + '</tspan>'; }).join('') : esc(t); };
    var below = Array.isArray(vi) ? (vi.length - 1) * step(size) : 0;
    return '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + lines(vi, size) + '</text>' +
      (two ? '<text class="en"' + a + ' y="' + (y + below + step(Math.max(size, enSize))) + '" font-size="' + enSize + '">' + lines(en, enSize) + '</text>' : '') + '</g>';
  }
  var M = KL.widgets['b7-respiration/resp-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', ORANGE = '#c2410c', BLUE = '#1d4ed8', RED = '#dc2626', TEAL = '#0f766e', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h, bg) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="' + (bg || '#f8fafc') + '"/>' + inner + '</svg>'; }
  function rect(x, y, w, h, fill, stroke, rx, sw) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function plus(x, y, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 20) + '" font-weight="800" fill="' + INK + '">+</text>'; }
  var A = D.arrow, chip = D.chip;

  /* a plant in a pot: stem at x, pot bottom at yb */
  function plant(x, yb) {
    var s = '<path d="M' + (x - 26) + ',' + (yb - 36) + ' L' + (x + 26) + ',' + (yb - 36) + ' L' + (x + 20) + ',' + yb + ' L' + (x - 20) + ',' + yb + ' Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5"/>';
    s += rect(x - 30, yb - 44, 60, 10, '#ea580c', '#7c2d12', 3, 2);
    s += line(x, yb - 44, x, yb - 128, GREEN, 5);
    [[x - 24, yb - 82, -30], [x + 24, yb - 100, 30], [x - 18, yb - 120, -40], [x + 16, yb - 140, 35]].forEach(function (l) {
      s += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="22" ry="10" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>';
    });
    return s;
  }
  /* a small cell: rounded box with a nucleus and one mitochondrion */
  function miniCell(cx, cy, w, h) {
    return rect(cx - w / 2, cy - h / 2, w, h, '#f0fdfa', TEAL, Math.min(w, h) / 3, 2.5) +
      '<circle cx="' + (cx - w / 4) + '" cy="' + (cy - 2) + '" r="' + Math.round(h / 6) + '" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>' + D.mito(cx + w / 8, cy + 2, w / 2.4, h / 3);
  }

  /* ---------- figures ---------- */
  /* Hook: sprouting mung beans and a cup of limewater under a bell jar, before waiting */
  var figHook = M.jarSvg({ contents: 'sprouting', hours: 0, light: 'on', question: true });

  /* A1: inside a living cell: glucose and O2 go into the mitochondrion, CO2, water and ATP come out */
  var picCell = pic(
    T(200, 28, 'Bên trong một tế bào sống', 'Inside a living cell', { size: 18, weight: 800, fill: INK }) +
    rect(118, 58, 166, 180, '#f0fdfa', TEAL, 44, 3) +
    '<circle cx="152" cy="92" r="16" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    D.mito(204, 186, 112, 52) +
    T(204, 124, 'ti thể', 'mitochondrion', { size: 18, weight: 800, fill: ORANGE }) +
    chip(56, 116, 'glucose', 18) + chip(56, 186, 'o2', 18) +
    A(104, 124, 150, 168, ORANGE, 4) + A(80, 186, 146, 186, BLUE, 4) +
    A(262, 174, 318, 112, '#475569', 4) + A(262, 186, 318, 166, '#0891b2', 4) + A(258, 200, 318, 220, '#ca8a04', 4) +
    chip(350, 100, 'co2', 18) + chip(350, 164, 'water', 18) + chip(350, 226, 'atp', 18), 254);

  /* A2: the word equation, chips first, then the words of the SGK */
  var picEquation = pic(
    T(200, 30, 'Phương trình hô hấp tế bào', 'The equation of cell respiration', { size: 18, weight: 800, fill: INK }) +
    chip(82, 84, 'glucose', 18) + plus(82, 118) + chip(82, 142, 'o2', 18) +
    A(154, 104, 200, 104, INK, 4) +
    chip(246, 84, 'co2', 18) + plus(294, 91) + chip(340, 84, 'water', 18) + plus(256, 142) + chip(304, 136, 'atp', 18) +
    T(200, 194, 'Glucose + Oxygen →', 'Glucose + Oxygen →', { size: 18, weight: 800, fill: ORANGE }) +
    T(200, 220, ['Carbon dioxide + Nước', '+ Năng lượng (ATP)'], 'Carbon dioxide + Water + Energy (ATP)', { size: 18, weight: 800, fill: TEAL }) +
    T(200, 294, 'Nơi diễn ra: ti thể', 'Where: in mitochondria', { size: 18, weight: 700, fill: MUTED }), 328);

  /* A3: where glucose comes from: plants make it by photosynthesis, animals get it from digested food */
  var bowl = '<path d="M262,84 L338,84 Q334,118 300,120 Q266,118 262,84 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.5"/>' +
    '<path d="M266,84 Q300,56 334,84 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    line(320, 66, 348, 90, '#92400e', 4) + line(330, 62, 354, 88, '#92400e', 4);
  var picSource = pic(
    T(100, 28, 'Thực vật', 'Plants', { size: 18, weight: 800, fill: GREEN }) + T(300, 28, 'Người, động vật', 'People, animals', { size: 18, weight: 800, fill: BLUE }) +
    line(200, 18, 200, 150, '#cbd5e1', 2, '6 5') +
    D.sun(46, 78, 12) + '<ellipse cx="112" cy="90" rx="40" ry="18" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5" transform="rotate(-20 112 90)"/>' +
    '<path d="M78,104 L146,76" stroke="' + GREEN + '" stroke-width="2.5"/>' + bowl +
    T(100, 140, 'quang hợp', 'photosynthesis', { size: 18, weight: 800, fill: GREEN }) + T(300, 140, 'thức ăn tiêu hoá', 'digested food', { size: 18, weight: 800, fill: BLUE }) +
    chip(100, 192, 'glucose', 18) + chip(300, 192, 'glucose', 18) +
    A(130, 206, 166, 228, ORANGE, 4) + A(270, 206, 234, 228, ORANGE, 4) +
    miniCell(200, 240, 70, 40), 270);

  /* A4: what ATP is used for: growing, moving, reproducing (a cell dividing) */
  function runner(x, y) {
    return '<circle cx="' + x + '" cy="' + (y - 30) + '" r="9" fill="#fcd9bd" stroke="#c2410c" stroke-width="2"/>' +
      line(x, y - 20, x - 4, y + 6, BLUE, 6) + line(x - 2, y - 14, x + 16, y - 6, BLUE, 4) + line(x - 2, y - 14, x - 18, y - 2, BLUE, 4) +
      line(x - 4, y + 6, x + 12, y + 24, '#1e3a8a', 5) + line(x - 4, y + 6, x - 20, y + 20, '#1e3a8a', 5);
  }
  var picATP = pic(
    T(200, 28, 'ATP dùng vào việc gì?', 'What is ATP used for?', { size: 18, weight: 800, fill: INK }) +
    chip(200, 76, 'atp', 20) + A(176, 92, 84, 124, '#ca8a04', 4) + A(200, 96, 200, 114, '#ca8a04', 4) + A(224, 92, 316, 124, '#ca8a04', 4) +
    /* seedling growing */
    line(40, 186, 100, 186, '#92400e', 4) + line(70, 186, 70, 146, GREEN, 4) +
    '<ellipse cx="58" cy="146" rx="12" ry="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" transform="rotate(-25 58 146)"/>' +
    '<ellipse cx="82" cy="140" rx="12" ry="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2" transform="rotate(25 82 140)"/>' +
    A(104, 178, 104, 140, GREEN, 3) +
    runner(200, 160) +
    /* one cell dividing into two */
    '<circle cx="314" cy="160" r="22" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2.5"/><circle cx="346" cy="160" r="22" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2.5"/>' +
    '<circle cx="312" cy="160" r="7" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/><circle cx="348" cy="160" r="7" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>' +
    T(70, 218, 'lớn lên', 'growing', { size: 18, weight: 800, fill: INK }) + T(200, 218, 'vận động', 'moving', { size: 18, weight: 800, fill: INK }) +
    T(330, 218, 'sinh sản', 'reproducing', { size: 18, weight: 800, fill: INK }), 252);

  /* B1, B2: one plant by day and by night. Photosynthesis arrows (green, thick) on the left, respiration (orange, thin) on the right. */
  function dayNight(day) {
    var s = T(200, 28, day ? 'Ban ngày' : 'Ban đêm', day ? 'Daytime' : 'At night', { size: 19, weight: 800, fill: INK });
    s += day ? D.sun(40, 40, 15) : D.moon(40, 40, 15, '#cbd5e1');
    s += plant(200, 228);
    if (day) {
      s += chip(64, 96, 'co2', 18) + A(92, 100, 168, 124, GREEN, 7) + A(168, 150, 92, 168, GREEN, 7) + chip(64, 172, 'o2', 18);
      s += T(78, 214, 'quang hợp', 'photosynthesis', { size: 18, weight: 800, fill: GREEN });
    } else {
      s += T(78, 124, 'không', 'no', { size: 18, weight: 800, fill: '#334155' }) + T(78, 168, 'quang hợp', 'photosynthesis', { size: 18, weight: 800, fill: '#334155' });
    }
    s += chip(336, 96, 'o2', 18) + A(312, 100, 236, 118, ORANGE, 3.5) + A(234, 146, 306, 168, ORANGE, 3.5) + chip(336, 172, 'co2', 18);
    s += T(336, 214, 'hô hấp', 'respiration', { size: 18, weight: 800, fill: ORANGE });
    return pic(s, 248, day ? '#fefce8' : '#cbd5e1');
  }
  var picDay = dayNight(true), picNight = dayNight(false);

  /* B3: roots respire too: loose soil has air (O2) in its gaps, flooded soil has water instead */
  function soil(x0, flooded) {
    var s = rect(x0, 70, 176, 128, '#a16207', '#78350f', 8, 2.5);
    if (flooded) s += rect(x0, 54, 176, 22, '#7dd3fc', '#0369a1', 4, 2);
    s += line(x0 + 88, 30, x0 + 88, 70, GREEN, 4) + '<ellipse cx="' + (x0 + 74) + '" cy="40" rx="14" ry="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<ellipse cx="' + (x0 + 102) + '" cy="34" rx="14" ry="6" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
    var gaps = [[x0 + 34, 100], [x0 + 140, 104], [x0 + 46, 162], [x0 + 136, 164]];
    gaps.forEach(function (g) {
      s += '<ellipse cx="' + g[0] + '" cy="' + g[1] + '" rx="24" ry="15" fill="' + (flooded ? '#7dd3fc' : '#fef9c3') + '" stroke="' + (flooded ? '#0369a1' : '#a16207') + '" stroke-width="2"/>';
      if (!flooded) s += D.o2Mol(g[0], g[1]);
    });
    s += '<path d="M' + (x0 + 88) + ',70 C' + (x0 + 86) + ',110 ' + (x0 + 70) + ',140 ' + (x0 + 62) + ',186 M' + (x0 + 88) + ',90 C' + (x0 + 100) + ',120 ' + (x0 + 112) + ',150 ' + (x0 + 112) + ',186 M' + (x0 + 80) + ',120 L' + (x0 + 56) + ',128" fill="none" stroke="#fef3c7" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }
  var picRoot = pic(
    soil(16, false) + soil(208, true) +
    T(104, 222, 'tơi xốp: đủ O₂', 'loose: enough O₂', { size: 18, weight: 800, fill: GREEN }) +
    T(296, 222, 'úng: thiếu O₂', 'flooded: lacks O₂', { size: 18, weight: 800, fill: RED }), 252);

  /* C1: two lanes: photosynthesis left to right (stores energy), respiration right to left (releases energy as ATP) */
  function lane(y) {
    return chip(36, y, 'co2', 18) + plus(74, y + 7) + chip(112, y, 'water', 18) + chip(290, y, 'glucose', 18) + plus(345, y + 7) + chip(375, y, 'o2', 18);
  }
  var picCycle = pic(
    D.sun(189, 28, 10) + lane(64) + A(144, 64, 240, 64, GREEN, 5) +
    T(189, 110, 'Quang hợp: tích năng lượng', 'Photosynthesis: stores energy', { size: 18, weight: 800, fill: GREEN }) +
    T(189, 164, 'Hô hấp: giải phóng năng lượng', 'Respiration: releases energy', { size: 18, weight: 800, fill: ORANGE }) +
    lane(220) + A(240, 220, 144, 220, ORANGE, 5) + A(189, 226, 189, 252, '#ca8a04', 3.5) + chip(189, 270, 'atp', 18), 296);

  /* C2: burning fuel (all heat at once) vs cell respiration (step by step, kept as ATP) */
  var stairs = '', coins = '';
  for (var k = 0; k < 4; k++) {
    var sx = 226 + k * 38, sy = 92 + k * 22;
    stairs += rect(sx, sy, 38, 182 - sy, '#e0f2fe', '#0369a1', 0, 2);
    coins += '<circle class="coin" cx="' + (sx + 19) + '" cy="' + (sy - 12) + '" r="9" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>';
  }
  var heat = '';
  [[52, 110], [158, 110], [44, 150], [166, 150]].forEach(function (h) { heat += '<path d="M' + h[0] + ',' + h[1] + ' q6,-8 0,-16 t0,-16" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>'; });
  var picBurn = pic(
    T(104, 28, 'Đốt nhiên liệu', 'Burning fuel', { size: 18, weight: 800, fill: RED }) + T(300, 28, 'Hô hấp tế bào', 'Cell respiration', { size: 18, weight: 800, fill: TEAL }) +
    line(200, 16, 200, 270, '#cbd5e1', 2, '6 5') +
    rect(70, 170, 70, 12, '#92400e', '#78350f', 4, 2) + D.flame(105, 170, 2.4) + heat +
    stairs + '<circle cx="214" cy="74" r="10" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>' + coins +
    T(104, 208, 'toả nhiệt ồ ạt', 'all heat at once', { size: 18, weight: 800, fill: INK }) +
    T(104, 256, 'hiệu suất < 25%', 'efficiency < 25%', { size: 18, weight: 800, fill: RED }) +
    T(300, 208, 'từng bước, ra ATP', 'in steps, into ATP', { size: 18, weight: 800, fill: INK }) +
    T(300, 256, 'khoảng 40%', 'about 40%', { size: 18, weight: 800, fill: TEAL }), 288);

  /* D1: water in rice grains (SGK table): 11–12 % = x1, 14–15 % = x4 to 5, 30–35 % = thousands of times. Bars 20 px per "x1". */
  var picWater = pic(
    T(200, 28, 'Nước trong hạt lúa và hô hấp', 'Water in rice grains and respiration', { size: 18, weight: 800, fill: INK }) +
    T(54, 86, '11–12%', '11–12%', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect class="bar" data-times="1" x="104" y="72" width="20" height="20" rx="4" fill="' + ORANGE + '"/>' +
    T(134, 86, '1,5 mg CO₂/kg/giờ', '1.5 mg CO₂/kg/h', { size: 18, weight: 700, fill: INK, anchor: 'start' }) +
    T(54, 146, '14–15%', '14–15%', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect class="bar" data-times="4.5" x="104" y="132" width="90" height="20" rx="4" fill="' + ORANGE + '"/>' +
    T(204, 146, 'gấp 4–5 lần', '4–5 times', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(54, 206, '30–35%', '30–35%', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect class="bar bar-broken" x="104" y="192" width="276" height="20" rx="4" fill="' + RED + '"/>' +
    '<path d="M236,188 l8,8 l-8,8 l8,8 l-8,8" fill="none" stroke="#f8fafc" stroke-width="5"/>' +
    T(242, 238, 'gấp hàng nghìn lần', 'thousands of times', { size: 18, weight: 800, fill: RED }), 266);

  /* D2: respiration rate against temperature, qualitative: slow when cold, faster when warm, falls when too hot */
  var picTemp = pic(
    T(200, 26, 'Nhiệt độ và hô hấp', 'Temperature and respiration', { size: 18, weight: 800, fill: INK }) +
    A(56, 196, 56, 58, INK, 3) + A(56, 196, 378, 196, INK, 3) +
    T(72, 74, 'tốc độ hô hấp', 'respiration rate', { size: 18, weight: 700, fill: MUTED, anchor: 'start' }) +
    '<path d="M64,188 C130,180 190,150 236,112 C262,90 282,84 292,88 C312,98 322,140 340,190" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>' +
    T(100, 222, 'lạnh: chậm', 'cold: slow', { size: 18, weight: 800, fill: BLUE }) +
    T(236, 222, 'ấm: nhanh', 'warm: fast', { size: 18, weight: 800, fill: ORANGE }) +
    T(340, 222, 'quá nóng', 'too hot', { size: 18, weight: 800, fill: RED }), 252);

  /* D3: O2 below 5 % slows respiration; CO2 at 3 % to 5 % holds it back. Two jars with a potato in each. */
  function jar(x0, inner) {
    return rect(x0 + 8, 62, 120, 10, '#94a3b8', '#475569', 3, 2) + rect(x0, 70, 136, 100, '#e0f2fe', '#475569', 14, 3) + D.potato(x0 + 68, 142, 0.7) + inner;
  }
  var picGas = pic(
    T(100, 30, 'O₂ dưới 5%', 'O₂ below 5%', { size: 18, weight: 800, fill: BLUE }) +
    T(300, 30, 'CO₂ từ 3% đến 5%', 'CO₂ from 3% to 5%', { size: 18, weight: 800, fill: '#334155' }) +
    jar(32, D.o2Mol(64, 96) + D.o2Mol(140, 104)) +
    jar(232, D.co2Mol(262, 90) + D.co2Mol(308, 86) + D.co2Mol(350, 94) + D.co2Mol(268, 116) + D.co2Mol(342, 120) + D.co2Mol(304, 110)) +
    A(18, 188, 18, 214, RED, 4) + T(116, 206, 'hô hấp giảm', 'respiration slows', { size: 18, weight: 800, fill: RED }) +
    A(222, 188, 222, 214, RED, 4) + T(314, 206, 'bị CO₂ ức chế', 'held back by CO₂', { size: 18, weight: 800, fill: RED }), 238);

  /* E1: keep respiration at the minimum: stopped = cells die, too strong = nutrients and mass lost */
  var picGauge = pic(
    T(200, 26, 'Hô hấp của nông sản khi cất giữ', 'Respiration of stored produce', { size: 18, weight: 800, fill: INK }) +
    D.potato(65, 74, 0.6, false, '#78716c') + D.potato(170, 74, 0.6, false) + D.potato(305, 74, 0.6, true) +
    rect(20, 100, 90, 26, '#fecaca', RED, 0, 2) + rect(110, 100, 120, 26, '#bbf7d0', GREEN, 0, 2) + rect(230, 100, 150, 26, '#fed7aa', ORANGE, 0, 2) +
    '<path d="M170,132 L160,146 L180,146 Z" fill="' + GREEN + '"/>' +
    T(65, 166, 'ngừng', 'stopped', { size: 18, weight: 800, fill: RED }) +
    T(170, 166, 'tối thiểu', 'minimum', { size: 18, weight: 800, fill: GREEN }) +
    T(305, 166, 'quá mạnh', 'too strong', { size: 18, weight: 800, fill: ORANGE }) +
    T(62, 218, 'tế bào chết', 'cells die', { size: 18, weight: 700, fill: INK }) +
    T(170, 218, 'lâu nhất', 'longest', { size: 18, weight: 700, fill: INK }) +
    T(305, 218, 'hao chất, sụt cân', 'loses food, mass', { size: 18, weight: 700, fill: INK }), 250);

  /* E2: three ways to store produce (SGK): dry, cold, high CO2 */
  var fridge = rect(166, 60, 68, 104, '#f1f5f9', '#475569', 8, 2.5) + line(166, 96, 234, 96, '#475569', 2.5) + line(222, 70, 222, 88, '#475569', 3) + line(222, 106, 222, 128, '#475569', 3) +
    D.potato(200, 140, 0.45) + D.ice(186, 78, 7);
  var store = '<path d="M290,104 L328,72 L366,104 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' + rect(294, 104, 68, 60, '#e2e8f0', '#475569', 2, 2.5) +
    rect(318, 130, 20, 34, '#94a3b8', '#475569', 2, 2) + D.co2Mol(312, 116) + D.co2Mol(346, 148);
  var picMethods = pic(
    T(64, 30, 'Khô', 'Dry', { size: 18, weight: 800, fill: '#a16207' }) +
    T(200, 30, 'Lạnh', 'Cold', { size: 18, weight: 800, fill: BLUE }) +
    T(336, 30, 'Nhiều CO₂', 'High CO₂', { size: 18, weight: 800, fill: '#334155' }) +
    D.sun(30, 74, 10) + D.rice(72, 130, 0.75) + fridge + store +
    line(127, 20, 127, 262, '#cbd5e1', 2, '6 5') + line(273, 20, 273, 262, '#cbd5e1', 2, '6 5') +
    T(64, 194, 'hạt', 'grains', { size: 18, weight: 800, fill: INK }) + T(62, 242, '13–16% nước', '13–16% water', { size: 18, weight: 800, fill: '#0369a1' }) +
    T(200, 194, 'rau, củ, quả', 'fruit, veg', { size: 18, weight: 800, fill: INK }) + T(200, 242, 'khoai tây 4 °C', 'potatoes 4 °C', { size: 18, weight: 800, fill: BLUE }) +
    T(336, 194, 'kho kín', 'sealed store', { size: 18, weight: 800, fill: INK }) + T(336, 242, 'nhiều CO₂', 'lots of CO₂', { size: 18, weight: 800, fill: '#334155' }), 274);

  /* E3: a cell in the fridge stays whole; in the freezer ice crystals tear it */
  function plantCell(cx, frozen) {
    var s = rect(cx - 66, 60, 132, 104, frozen ? '#dbeafe' : '#dcfce7', frozen ? '#1d4ed8' : GREEN, 10, 4) + rect(cx - 58, 68, 116, 88, frozen ? '#bfdbfe' : '#f0fdf4', null, 6);
    s += '<circle cx="' + (cx - 30) + '" cy="96" r="13" fill="#ddd6fe" stroke="' + PURPLE + '" stroke-width="2"/>';
    if (frozen) {
      [[cx + 10, 88], [cx + 40, 108], [cx - 20, 134], [cx + 22, 138], [cx - 44, 124], [cx + 44, 76]].forEach(function (p) { s += D.ice(p[0], p[1], 11); });
      s += '<path d="M' + (cx + 66) + ',90 l-10,8 l8,6 l-8,8 M' + (cx - 66) + ',140 l10,-6 l-8,-8 l10,-6 M' + (cx - 10) + ',164 l6,-10 l6,8 l6,-10" fill="none" stroke="' + RED + '" stroke-width="3.5" stroke-linejoin="round"/>';
    } else {
      [[cx + 14, 92], [cx + 30, 128], [cx - 12, 134]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="7" fill="#4ade80" stroke="' + GREEN + '" stroke-width="1.5"/>'; });
    }
    return s;
  }
  var picFreeze = pic(
    T(100, 30, 'Ngăn mát 4 °C', 'Fridge 4 °C', { size: 18, weight: 800, fill: GREEN }) + T(300, 30, 'Ngăn đá −18 °C', 'Freezer −18 °C', { size: 18, weight: 800, fill: BLUE }) +
    plantCell(100, false) + plantCell(300, true) +
    T(100, 196, 'tế bào nguyên vẹn', 'cells stay whole', { size: 18, weight: 800, fill: GREEN }) +
    T(300, 196, 'đá làm rách tế bào', 'ice tears the cells', { size: 18, weight: 800, fill: RED }), 226);

  /* Summary map: the whole lesson in one picture */
  var figMap = (function () {
    function cell(x, y, w, h, inner, vi, en, stroke) {
      return rect(x, y, w, h, '#ffffff', stroke, 16, 3) + inner + T(x + w / 2, y + h - (Array.isArray(en) ? 50 : 32), vi, en, { size: 18, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="640" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M200,110 L100,130"/><path d="M200,110 L300,130"/><path d="M200,110 L200,486"/></g>';
    /* 1: in mitochondria of every living cell */
    s += cell(8, 130, 184, 166, miniCell(100, 180, 120, 66), 'Ti thể, mọi tế bào', ['Mitochondria,', 'every living cell'], ORANGE);
    /* 2: day and night */
    s += cell(208, 130, 184, 166, D.sun(262, 184, 16) + D.moon(338, 184, 18, '#ffffff'), 'Cả ngày lẫn đêm', 'Day and night', TEAL);
    /* 3: opposite of photosynthesis */
    s += cell(8, 310, 184, 166, A(46, 334, 154, 334, GREEN, 5) + A(154, 360, 46, 360, ORANGE, 5) + chip(100, 390, 'atp', 18),
      'Ngược quang hợp', ['Opposite of', 'photosynthesis'], GREEN);
    /* 4: four factors */
    s += cell(208, 310, 184, 166, D.thermometer(240, 336, 384, 10).replace(/<text[\s\S]*?<\/text>/, '') +
      '<path d="M290,338 C300,352 306,360 306,370 A16,16 0 0 1 274,370 C274,360 280,352 290,338 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2.5"/>' +
      chip(340, 350, 'o2', 18) + chip(340, 392, 'co2', 18), '4 yếu tố ảnh hưởng', '4 factors', BLUE);
    /* 5: storage */
    s += cell(8, 490, 384, 142, D.rice(90, 546, 0.6) + rect(176, 510, 48, 66, '#f1f5f9', '#475569', 6, 2.5) + line(176, 532, 224, 532, '#475569', 2) + D.ice(200, 520, 6) +
      D.co2Mol(300, 534) + D.co2Mol(330, 556) + D.co2Mol(300, 564), 'Bảo quản: khô, lạnh, CO₂ cao', 'Storing: dry, cold, high CO₂', '#a16207');
    s += rect(30, 10, 340, 100, '#ffedd5', ORANGE, 18, 3) +
      T(200, 44, 'HÔ HẤP TẾ BÀO', 'CELL RESPIRATION', { size: 22, weight: 800, fill: '#9a3412' }) +
      T(200, 96, 'Glucose + O₂ → CO₂ + H₂O + ATP', 'Glucose + O₂ → CO₂ + H₂O + ATP', { size: 18, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'b7-respiration',
    version: 6,
    minutes: 35,
    summary: q('Hạt đậu nảy mầm làm đục nước vôi trong: tế bào thực vật cũng hô hấp, phân giải chất hữu cơ tạo năng lượng và thải carbon dioxide.',
      'Sprouting beans turn limewater cloudy: plant cells respire too, breaking down organic matter to release energy and carbon dioxide.'),

    terms: [
      { vi: 'hô hấp tế bào', en: 'cellular respiration', note: q('quá trình phân giải chất hữu cơ (chủ yếu là glucose) thành carbon dioxide và nước, giải phóng năng lượng', 'breaking down food (mainly glucose) into carbon dioxide and water, releasing energy') },
      { vi: 'ti thể', en: 'mitochondrion (plural: mitochondria)', note: q('bào quan trong tế bào, nơi diễn ra hô hấp tế bào', 'the part of a cell where cellular respiration happens') },
      { vi: 'glucose', en: 'glucose', note: q('một loại đường, nguyên liệu chính của hô hấp tế bào', 'a sugar; the main fuel of cellular respiration') },
      { vi: 'năng lượng ATP', en: 'ATP energy', note: q('dạng năng lượng tế bào dùng được ngay cho các hoạt động sống', 'the form of energy a cell can use straight away') },
      { vi: 'phân giải', en: 'breakdown', note: q('tách chất lớn thành chất nhỏ hơn', 'splitting a big substance into smaller ones') },
      { vi: 'tổng hợp', en: 'synthesis (building up)', note: q('tạo chất lớn từ chất nhỏ, như quang hợp tạo glucose', 'making a big substance from small ones, as photosynthesis makes glucose') },
      { vi: 'cường độ hô hấp', en: 'respiration rate', note: q('hô hấp diễn ra mạnh hay yếu', 'how fast respiration goes') },
      { vi: 'nước vôi trong', en: 'limewater', note: q('gặp carbon dioxide thì vẩn đục', 'turns cloudy with carbon dioxide') },
      { vi: 'bảo quản nông sản', en: 'storing farm produce' },
      { vi: 'ức chế', en: 'to hold back (inhibit)' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Nhiệt độ, độ ẩm, khí oxygen: bảo quản rau quả, hạt giống', en: 'Temperature, moisture, oxygen: keeping fruit and seeds fresh' },
        url: 'https://www.youtube.com/watch?v=0OZR2rDl660' },
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-16',
        title: { vi: 'Ti thể phân giải chất hữu cơ tạo năng lượng', en: 'Mitochondria break down food to release energy' },
        url: 'https://www.youtube.com/watch?v=vv3TKOCc1Hc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phương trình chữ của hô hấp tế bào', en: 'The word equation for cell respiration' },
        url: 'https://www.youtube.com/watch?v=GVFBMD_kH44' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hô hấp tế bào cho học sinh (tiếng Anh)', 'Cellular respiration for students (English)'),
        url: search('cellular respiration explained for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Ti thể, “nhà máy năng lượng” của tế bào (tiếng Anh)', 'Mitochondria, the powerhouse of the cell (English)'),
        url: search('mitochondria powerhouse of the cell for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con ngâm một nắm hạt đậu xanh cho nảy mầm, rồi đặt đĩa hạt vào một chuông thuỷ tinh kín cùng một cốc nước vôi trong. Nước vôi trong gặp khí carbon dioxide sẽ vẩn đục.',
          'You soak some mung beans until they sprout, then put the dish of seeds under a closed glass bell jar with a cup of limewater. Limewater turns cloudy when it meets carbon dioxide.'),
        figure: { svg: figHook,
          alt: q('Chuông thuỷ tinh đặt trên đế. Bên trong có đĩa hạt đậu xanh đang nảy mầm và một cốc nước vôi trong, trên cốc có dấu hỏi.',
            'A glass bell jar on a base. Inside are a dish of sprouting mung beans and a cup of limewater with a question mark above it.') },
        prompt: q('Sau 1 giờ, cốc nước vôi trong sẽ thế nào?', 'After 1 hour, what will the limewater look like?'),
        options: [
          { text: q('Vẫn trong, vì hạt chưa có lá nên chưa thở', 'Still clear: seeds have no leaves, so they do not breathe') },
          { text: q('Vẩn đục, vì hạt đang sống thải ra carbon dioxide', 'Cloudy: the living seeds give out carbon dioxide') },
          { text: q('Vẫn trong, vì cây chỉ hút carbon dioxide vào', 'Still clear: plants only take carbon dioxide in') }
        ],
        answer: 1,
        reveal: q('Nước vôi vẩn đục. Hạt đang nảy mầm gồm các tế bào sống, phân giải chất dự trữ để lấy năng lượng lớn lên và thải ra carbon dioxide. Quá trình đó gọi là **hô hấp tế bào**, diễn ra ở mọi tế bào sống.',
          'The limewater turns cloudy. Sprouting seeds are living cells. They break down their stored food to get energy to grow, and give out carbon dioxide. This is called **cellular respiration**, and it happens in every living cell.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Thí nghiệm 1: chọn thứ đặt trong chuông thuỷ tinh, bật hoặc tắt đèn, rồi bấm “Chờ 1 giờ” và xem cốc nước vôi trong. Thí nghiệm 2: chọn nông sản, đổi nhiệt độ hoặc lượng nước trong hạt và khí trong kho. Các số trong kho là **đơn vị tương đối**, không phải số đo thật.',
          'Experiment 1: choose what goes under the bell jar, switch the lamp on or off, press “Wait 1 hour” and watch the limewater. Experiment 2: choose a kind of produce, change the temperature or the water in the grains, and the air in the store. The store numbers are **relative units**, not real measurements.'),
        widget: 'b7-respiration/resp-lab',
        tasks: [
          { id: 'sprout', auto: true, text: q('Đặt hạt đang nảy mầm vào chuông rồi chờ. Nước vôi thay đổi thế nào?', 'Put sprouting seeds under the jar and wait. How does the limewater change?') },
          { id: 'control', auto: true, text: q('Thử hạt đã luộc chín, rồi thử chuông không có hạt. Vì sao nước vôi vẫn trong?', 'Try boiled seeds, then a jar with no seeds. Why does the limewater stay clear?') },
          { id: 'dark', auto: true, text: q('Tắt đèn rồi làm lại với hạt đang nảy mầm. Trong tối, hạt có ngừng hô hấp không?', 'Switch the lamp off and repeat with sprouting seeds. Do the seeds stop respiring in the dark?') },
          { id: 'freeze', auto: true, text: q('Ở kho nông sản, đặt rau cải bắp ở −18 °C. Chuyện gì xảy ra?', 'In the produce store, keep cabbage at −18 °C. What happens?') },
          { id: 'best', auto: true, text: q('Tìm cách giữ rau cải bắp được lâu nhất.', 'Find the way to keep cabbage the longest.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bước 2, chỉ hạt còn sống mới làm nước vôi vẩn đục, dù đèn bật hay tắt. Vậy bên trong mỗi tế bào sống đang diễn ra quá trình gì?',
            'In step 2, only living seeds turned the limewater cloudy, with the lamp on or off. So what is going on inside every living cell?') },
          { type: 'chain', title: q('Hô hấp tế bào là gì?', 'What is cellular respiration?'), items: [
            { svg: picCell,
              alt: q('Một tế bào có nhân và một ti thể. Glucose và O₂ đi vào ti thể. CO₂, H₂O và ATP đi ra.', 'A cell with a nucleus and one mitochondrion. Glucose and O₂ go into the mitochondrion. CO₂, H₂O and ATP come out.'),
              text: q('Trong tế bào sống, **ti thể** dùng oxygen phân giải glucose thành carbon dioxide và nước, đồng thời tạo ra năng lượng.',
                'In a living cell, **mitochondria** use oxygen to break glucose down into carbon dioxide and water, and release energy at the same time.') },
            { svg: picEquation,
              alt: q('Phương trình: Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP). Nơi diễn ra: ti thể.', 'The equation: Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP). Where: in mitochondria.'),
              text: q('Đó là **hô hấp tế bào**, với phương trình Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP).',
                'This is **cellular respiration**: Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP).') },
            { svg: picSource,
              alt: q('Bên trái là lá cây dưới nắng quang hợp tạo ra glucose. Bên phải là bát cơm, thức ăn tiêu hoá tạo ra glucose. Cả hai mũi tên đều dẫn tới một tế bào.', 'Left: a leaf in the sun makes glucose by photosynthesis. Right: a bowl of rice; digested food gives glucose. Both arrows go to a cell.'),
              text: q('Ở thực vật, glucose do quang hợp tạo ra. Ở động vật, glucose lấy từ thức ăn đã tiêu hoá.',
                'In plants, glucose is made by photosynthesis. In animals, glucose comes from digested food.') },
            { svg: picATP,
              alt: q('ATP nằm ở giữa với ba mũi tên chỉ tới cây non đang lớn, người đang chạy và một tế bào đang chia đôi.', 'ATP in the middle with three arrows to: a seedling growing, a person running, a cell splitting in two.'),
              text: q('Năng lượng ATP dùng cho các hoạt động sống của tế bào: lớn lên, vận động, sinh sản.',
                'ATP energy powers the life activities of the cell: growing, moving, reproducing.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hô hấp tế bào chính là hít thở.”** Chưa đúng. Hít thở chỉ đưa oxygen vào cơ thể và đưa carbon dioxide ra ngoài. Còn hô hấp tế bào là quá trình phân giải glucose ở ti thể, bên trong từng tế bào.',
            '**"Cellular respiration is just breathing."** Not quite. Breathing only brings oxygen into the body and takes carbon dioxide out. Cellular respiration is breaking down glucose in the mitochondria, inside each cell.') },
          { type: 'check', question: { id: 'c-products', type: 'mcq',
            prompt: q('Hô hấp tế bào tạo ra những chất nào?', 'What does cellular respiration produce?'),
            options: [
              { text: q('Glucose, oxygen và năng lượng ánh sáng', 'Glucose, oxygen and light energy'),
                feedback: q('Glucose và oxygen là thứ hô hấp **dùng vào**, không phải thứ tạo ra. Con đang nhầm với sản phẩm của quang hợp.', 'Glucose and oxygen are what respiration **uses up**, not what it makes. You are thinking of the products of photosynthesis.') },
              { text: q('Carbon dioxide, nước và năng lượng ATP', 'Carbon dioxide, water and ATP energy'), correct: true,
                feedback: q('Đúng. Ti thể phân giải glucose nhờ oxygen, tạo ra carbon dioxide, nước và năng lượng ATP.', 'Right. Mitochondria break down glucose with oxygen, making carbon dioxide, water and ATP energy.') },
              { text: q('Oxygen, nước và năng lượng ATP', 'Oxygen, water and ATP energy'),
                feedback: q('Oxygen bị dùng trong hô hấp chứ không sinh ra. Con nhớ lại thí nghiệm chuông thuỷ tinh xem khí nào thải ra nhé.', 'Oxygen is consumed in respiration, not produced. Recall which gas was released in the bell-jar experiment.') }
            ],
            explain: q('Nguyên liệu gồm glucose và oxygen. Sản phẩm gồm carbon dioxide, nước và năng lượng (ATP).', 'In: glucose, oxygen. Out: carbon dioxide, water, energy (ATP).') } },
          { type: 'chain', title: q('Cây hô hấp cả ngày lẫn đêm', 'Plants respire day and night'), items: [
            { svg: picDay,
              alt: q('Ban ngày có mặt trời. Bên trái là mũi tên xanh đậm chỉ CO₂ vào lá, O₂ ra (quang hợp). Bên phải là mũi tên cam mảnh chỉ O₂ vào, CO₂ ra (hô hấp).', 'Daytime with the sun. Left, thick green arrows: CO₂ into the leaves, O₂ out (photosynthesis). Right, thin orange arrows: O₂ in, CO₂ out (respiration).'),
              text: q('Ban ngày, lá vừa quang hợp vừa hô hấp. Quang hợp mạnh hơn nên cây thải ra nhiều oxygen hơn lượng lấy vào.',
                'By day, leaves both photosynthesise and respire. Photosynthesis is stronger, so the plant gives out more oxygen than it takes in.') },
            { svg: picNight,
              alt: q('Ban đêm có mặt trăng. Bên trái ghi không quang hợp. Bên phải vẫn có mũi tên cam chỉ O₂ vào, CO₂ ra (hô hấp).', 'Night with the moon. Left: no photosynthesis. Right: the orange arrows are still there: O₂ in, CO₂ out (respiration).'),
              text: q('Ban đêm không có ánh sáng nên cây ngừng quang hợp, nhưng vẫn hô hấp bằng cách lấy oxygen và thải carbon dioxide.',
                'At night there is no light, so photosynthesis stops. The plant still respires: oxygen in, carbon dioxide out.') },
            { svg: picRoot,
              alt: q('Hai khoảnh đất. Đất tơi xốp có khe khí chứa O₂ quanh rễ. Đất ngập úng có nước tràn mặt và lấp đầy các khe, rễ thiếu O₂.', 'Two patches of soil. Loose soil has air gaps with O₂ around the roots. Flooded soil has water on top and in every gap, so the roots lack O₂.'),
              text: q('Rễ cũng hô hấp. Đất tơi xốp có nhiều khí oxygen cho rễ, còn đất ngập úng thì rễ thiếu oxygen.',
                'Roots respire too. Loose soil holds plenty of oxygen for them; in flooded soil the roots lack oxygen.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cây chỉ hô hấp vào ban đêm.”** Sai. Cây hô hấp cả ngày lẫn đêm, giống hạt trong chuông dù đèn bật hay tắt. Ban ngày quang hợp mạnh hơn nên ta chỉ thấy cây thải ra oxygen.',
            '**"Plants only respire at night."** Wrong. Plants respire day and night, like the seeds in the jar with the lamp on or off. By day photosynthesis is stronger, so we only notice the oxygen coming out.') },
          { type: 'chain', title: q('Hai quá trình ngược chiều', 'Two opposite processes'), items: [
            { svg: picCycle,
              alt: q('Hàng trên có CO₂ + H₂O, mũi tên xanh sang phải tạo Glucose + O₂ (quang hợp, tích năng lượng). Hàng dưới có Glucose + O₂, mũi tên cam sang trái tạo CO₂ + H₂O và ATP (hô hấp, giải phóng năng lượng).',
                'Top row: CO₂ + H₂O, a green arrow to the right, giving Glucose + O₂ (photosynthesis, stores energy). Bottom row: Glucose + O₂, an orange arrow to the left, giving CO₂ + H₂O and ATP (respiration, releases energy).'),
              text: q('Glucose và oxygen do quang hợp tạo ra lại là nguyên liệu của hô hấp. Hai quá trình ngược chiều nhưng phụ thuộc nhau.',
                'The glucose and oxygen made by photosynthesis are what respiration uses. The two processes run in opposite directions but depend on each other.') },
            { svg: picBurn,
              alt: q('Bên trái là ngọn lửa lớn toả nhiệt ồ ạt, hiệu suất dưới 25%. Bên phải là cầu thang 4 bậc, mỗi bậc có một đồng ATP, hiệu suất khoảng 40%.', 'Left: a big flame, heat pouring out all at once, efficiency below 25%. Right: a staircase of 4 steps with one ATP coin on each, efficiency about 40%.'),
              text: q('Đốt nhiên liệu toả năng lượng ồ ạt thành nhiệt. Hô hấp giải phóng từ từ, phần lớn tích vào ATP.',
                'Burning fuel gives out its energy as heat all at once. Respiration releases it bit by bit, keeping most of it in ATP.') }
          ] },
          { type: 'check', question: { id: 'c-depend', type: 'mcq',
            prompt: q('Vì sao nói quang hợp và hô hấp tế bào phụ thuộc lẫn nhau?', 'Why do we say photosynthesis and cellular respiration depend on each other?'),
            options: [
              { text: q('Cả hai đều chỉ diễn ra khi có ánh sáng', 'Both happen only when there is light'),
                feedback: q('Hô hấp không cần ánh sáng, bằng chứng là hạt trong chuông vẫn thải carbon dioxide khi tắt đèn.', 'Respiration does not need light: the seeds in the jar still gave out carbon dioxide with the lamp off.') },
              { text: q('Chất tạo ra ở bên này được bên kia dùng lại', 'What one process makes, the other uses'), correct: true,
                feedback: q('Chính xác. Quang hợp tạo glucose và oxygen cho hô hấp; hô hấp trả lại carbon dioxide và nước cho quang hợp.', 'Exactly. Photosynthesis makes glucose and oxygen for respiration; respiration gives back carbon dioxide and water for photosynthesis.') },
              { text: q('Cả hai quá trình đều diễn ra ở lục lạp trong lá', 'Both take place in the chloroplasts of leaves'),
                feedback: q('Quang hợp ở lục lạp, còn hô hấp ở ti thể. Hô hấp có cả ở tế bào rễ, hạt và động vật, nơi không có lục lạp.', 'Photosynthesis is in chloroplasts, respiration in mitochondria. Respiration also happens in roots, seeds and animals, which have no chloroplasts.') }
            ],
            explain: q('Hai quá trình ngược chiều nhau, quang hợp tích năng lượng còn hô hấp giải phóng năng lượng, và sản phẩm của bên này là nguyên liệu của bên kia.', 'Opposite directions: photosynthesis stores energy, respiration releases it, and each one\'s products are the other\'s raw materials.') } },
          { type: 'chain', title: q('Điều gì làm hô hấp nhanh hay chậm?', 'What makes respiration faster or slower?'), items: [
            { svg: picWater,
              alt: q('Ba thanh ngang. Hạt lúa 11–12% nước: thanh ngắn, 1,5 mg CO₂ mỗi kg mỗi giờ. 14–15% nước: thanh dài gấp 4,5 lần. 30–35% nước: thanh rất dài, bị cắt, gấp hàng nghìn lần.', 'Three bars. Rice grains with 11–12% water: a short bar, 1.5 mg CO₂ per kg per hour. 14–15% water: a bar 4.5 times as long. 30–35% water: a very long, broken bar, thousands of times more.'),
              text: q('Hạt lúa 14–15% nước hô hấp mạnh gấp 4–5 lần hạt 11–12% nước; hạt 30–35% nước thì gấp hàng nghìn lần.',
                'Rice grains with 14–15% water respire 4–5 times faster than at 11–12%; at 30–35% water, thousands of times faster.') },
            { svg: picTemp,
              alt: q('Đồ thị cho thấy tốc độ hô hấp thấp khi lạnh, tăng dần khi ấm, rồi giảm mạnh khi quá nóng.', 'A graph: respiration rate is low when cold, rises as it gets warmer, then drops sharply when too hot.'),
              text: q('Lạnh thì hô hấp chậm, ấm hơn thì mạnh hơn. Quá nóng, như thân nhiệt người trên 40 °C, hô hấp gặp khó khăn.',
                'Cold slows respiration and warmth speeds it up. When it is too hot, as with a body temperature above 40 °C, respiration struggles.') },
            { svg: picGas,
              alt: q('Hai bình đều có củ khoai. Bình trái ít O₂ (dưới 5%) nên hô hấp giảm. Bình phải nhiều CO₂ (từ 3% đến 5%) nên hô hấp bị ức chế.', 'Two jars with a potato each. Left jar, little O₂ (below 5%): respiration slows. Right jar, lots of CO₂ (3% to 5%): respiration is held back.'),
              text: q('Oxygen là nguyên liệu, dưới 5% thì hô hấp giảm. Carbon dioxide là sản phẩm, từ 3% đến 5% đã ức chế hô hấp.',
                'Oxygen is a raw material: below 5%, respiration slows. Carbon dioxide is a product: at 3% to 5% it already holds respiration back.') }
          ] },
          { type: 'chain', title: q('Bảo quản nông sản', 'Storing farm produce'), items: [
            { svg: picGauge,
              alt: q('Thang tốc độ hô hấp ba vùng. Ngừng: tế bào chết, củ khoai sẫm màu. Tối thiểu: giữ lâu nhất, củ khoai tươi. Quá mạnh: hao chất, sụt cân, củ khoai nhăn và mọc mầm.', 'A respiration scale with three zones. Stopped: cells die, a dark potato. Minimum: keeps longest, a fresh potato. Too strong: loses food and mass, a wrinkled, sprouting potato.'),
              text: q('Hô hấp mạnh làm nông sản hao chất, sụt cân. Ngừng thì tế bào chết, nông sản hỏng. Tốt nhất là mức tối thiểu.',
                'Strong respiration makes produce lose food and weight. If it stops, the cells die and the produce rots. The minimum is best.') },
            { svg: picMethods,
              alt: q('Ba ô. Bảo quản khô: hạt phơi nắng, 13–16% nước. Bảo quản lạnh: tủ lạnh, khoai tây 4 °C. Nhiều CO₂: kho kín có nhiều phân tử CO₂.', 'Three boxes. Dry storage: grains dried in the sun, 13–16% water. Cold storage: a fridge, potatoes at 4 °C. High CO₂: a sealed store full of CO₂ molecules.'),
              text: q('Hạt thì phơi, sấy khô; rau quả tươi thì để lạnh (khoai tây 4 °C, bắp cải 1 °C); kho kín thì tăng CO₂.',
                'Grains are dried; fresh fruit and vegetables are kept cold (potatoes 4 °C, cabbage 1 °C); sealed stores get more CO₂.') },
            { svg: picFreeze,
              alt: q('Hai tế bào thực vật. Ngăn mát 4 °C: tế bào nguyên vẹn. Ngăn đá −18 °C: 6 tinh thể đá trong tế bào, thành tế bào bị rách.', 'Two plant cells. Fridge at 4 °C: the cell stays whole. Freezer at −18 °C: 6 ice crystals inside, the cell wall is torn.'),
              text: q('Dưới 0 °C, nước trong tế bào rau quả đóng băng. Tinh thể đá làm rách tế bào nên rã đông ra rau nhũn.',
                'Below 0 °C, the water in the cells of fruit and vegetables freezes. Ice crystals tear the cells, so they go mushy when thawed.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Rau quả để càng lạnh càng tốt, kể cả trong ngăn đá.”** Sai. Mỗi loại rau quả có một nhiệt độ bảo quản thích hợp. Dưới 0 °C, đá làm rách tế bào và rau quả hỏng.',
            '**"The colder the better for fruit and vegetables, even in the freezer."** Wrong. Each kind has its own best storage temperature. Below 0 °C, ice tears the cells and the produce spoils.') },
          { type: 'callout', kind: 'warning', text: q('Thí nghiệm hạt nảy mầm cần ngâm hạt trong nước ấm khoảng 40 °C, con nhớ nhờ bố mẹ pha nước để tránh bỏng. Không vào kho kín có nhiều carbon dioxide vì ở trong đó dễ thiếu oxygen, rất nguy hiểm.',
            'The sprouting-seed experiment needs warm water at about 40 °C: ask a parent to make it so you do not get burnt. Never go into a sealed store full of carbon dioxide: you can run short of oxygen, which is very dangerous.') },
          { type: 'callout', kind: 'model', text: q('Phương trình chữ chỉ là bản tóm tắt vì trong tế bào, ti thể phân giải glucose qua nhiều bước nhỏ. Các số trong kho nông sản ở bước 2 là đơn vị tương đối, không phải số đo thật.',
            'The word equation is only a summary: in the cell, glucose is broken down in many small steps. The numbers in the produce store in step 2 are relative units, not real measurements.') },
          { type: 'check', question: { id: 'c-peanuts', type: 'mcq',
            prompt: q('Bà gửi một bao lạc vừa nhổ, hạt còn ướt. Muốn giữ hạt lạc được lâu, việc đầu tiên con nên làm là gì?', 'Grandma sends a bag of freshly pulled peanuts; the nuts are still wet. To keep them a long time, what should you do first?'),
            options: [
              { text: q('Phơi hoặc sấy khô hạt rồi mới cất', 'Dry the nuts, then store them'), correct: true,
                feedback: q('Đúng. Hạt khô ít nước nên hô hấp rất yếu, hạt ít hao chất và không nảy mầm, không mốc.', 'Right. Dry nuts have little water, so they respire very slowly, lose little food and do not sprout or go mouldy.') },
              { text: q('Cho cả bao lạc ướt vào ngăn đá', 'Put the whole wet bag in the freezer'),
                feedback: q('Hạt ướt mà đông đá thì nước trong tế bào thành đá, làm hỏng hạt. Con nghĩ cách giảm lượng nước trong hạt trước khi cất nhé.', 'Freezing wet seeds turns cell water into ice and damages them. Think of how to reduce their water content before storing.') },
              { text: q('Tưới thêm nước để hạt không bị héo', 'Add water so the nuts do not shrivel'),
                feedback: q('Hạt cần bớt nước, không phải thêm nước. Con xem lại biểu đồ nước trong hạt lúa.', 'The nuts need less water, not more. Look again at the chart of water in rice grains.') }
            ],
            explain: q('Bảo quản hạt bằng cách phơi hoặc sấy khô để hạ hô hấp xuống mức tối thiểu.', 'Grains and nuts are kept by drying them, which brings respiration down to a minimum.') } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: HÔ HẤP TẾ BÀO, Glucose + O₂ → CO₂ + H₂O + ATP ở trên cùng. Năm ô: ở ti thể của mọi tế bào sống; cả ngày lẫn đêm (mặt trời và mặt trăng); ngược chiều quang hợp (hai mũi tên ngược nhau và ATP); yếu tố: nước, nhiệt độ, O₂, CO₂; bảo quản: khô, lạnh, CO₂ cao.',
            'Diagram: CELL RESPIRATION, Glucose + O₂ → CO₂ + H₂O + ATP at the top. Five boxes: in the mitochondria of every living cell; day and night (sun and moon); opposite of photosynthesis (two opposite arrows and ATP); factors: water, temperature, O₂, CO₂; storing: dry, cold, high CO₂.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCell, alt: q('Ti thể nhận glucose và O₂, cho ra CO₂, H₂O và ATP.', 'The mitochondrion takes in glucose and O₂ and gives out CO₂, H₂O and ATP.'),
            text: q('Ti thể dùng oxygen phân giải glucose, giải phóng năng lượng ATP.', 'Mitochondria use oxygen to break down glucose and release ATP energy.') },
          { svg: picEquation, alt: q('Phương trình hô hấp tế bào.', 'The equation of cellular respiration.'),
            text: q('Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP).', 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP).') },
          { svg: picNight, alt: q('Ban đêm cây vẫn lấy O₂ và thải CO₂.', 'At night the plant still takes in O₂ and gives out CO₂.'),
            text: q('Mọi tế bào sống hô hấp cả ngày lẫn đêm, kể cả ở cây.', 'Every living cell respires day and night, plants included.') },
          { svg: picCycle, alt: q('Quang hợp và hô hấp là hai chiều ngược nhau.', 'Photosynthesis and respiration run in opposite directions.'),
            text: q('Quang hợp tích năng lượng, hô hấp giải phóng năng lượng.', 'Photosynthesis stores energy; respiration releases it.') },
          { svg: picMethods, alt: q('Bảo quản khô, lạnh, nhiều CO₂.', 'Dry, cold and high-CO₂ storage.'),
            text: q('Giữ hô hấp tối thiểu bằng cách phơi khô, để lạnh, tăng CO₂.', 'Keep respiration at a minimum: dry, cool, add CO₂.') },
          { svg: picFreeze, alt: q('Đá làm rách tế bào rau quả trong ngăn đá.', 'In the freezer, ice tears the cells of fresh produce.'),
            text: q('Rau quả tươi không để dưới 0 °C vì đá làm rách tế bào.', 'Never keep fresh produce below 0 °C: ice tears the cells.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Ở bài Quang hợp, lá dùng nước, carbon dioxide và ánh sáng để tạo ra glucose và oxygen. Hô hấp tế bào dùng chính glucose và oxygen ấy để giải phóng năng lượng ATP, và trả lại carbon dioxide, nước. Hai quá trình ngược chiều nhưng phụ thuộc nhau.',
            'In the Photosynthesis lesson, leaves use water, carbon dioxide and light to make glucose and oxygen. Cellular respiration uses that same glucose and oxygen to release ATP energy, and gives back carbon dioxide and water. The two run in opposite directions but depend on each other.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-in-out', type: 'classify', kind: 'explain',
            prompt: q('Mỗi chất sau là nguyên liệu hay sản phẩm của hô hấp tế bào?', 'Is each of these a raw material or a product of cellular respiration?'),
            buckets: [
              { id: 'in', label: q('Nguyên liệu (đi vào)', 'Raw material (goes in)') },
              { id: 'out', label: q('Sản phẩm (đi ra)', 'Product (comes out)') }
            ],
            items: [
              { text: q('Glucose', 'Glucose'), bucket: 'in', feedback: q('Glucose là chất hữu cơ bị phân giải để lấy năng lượng.', 'Glucose is the food that is broken down for energy.') },
              { text: q('Oxygen', 'Oxygen'), bucket: 'in', feedback: q('Oxygen cần cho ti thể phân giải glucose, nên bị dùng đi.', 'Oxygen is needed by mitochondria to break down glucose, so it is used up.') },
              { text: q('Carbon dioxide', 'Carbon dioxide'), bucket: 'out', feedback: q('Tế bào thải ra carbon dioxide, chính khí này làm nước vôi trong vẩn đục.', 'Carbon dioxide is given out; it is what turned the limewater cloudy.') },
              { text: q('Nước', 'Water'), bucket: 'out', feedback: q('Nước là một sản phẩm của hô hấp tế bào, cùng với carbon dioxide.', 'Water is a product of cellular respiration, along with carbon dioxide.') },
              { text: q('Năng lượng ATP', 'ATP energy'), bucket: 'out', feedback: q('ATP là năng lượng giải phóng ra, tế bào dùng cho các hoạt động sống.', 'ATP is the energy released, which the cell uses for its life activities.') }
            ],
            explain: q('Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP).', 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP).') },

          { id: 'p-where', type: 'mcq', kind: 'explain',
            prompt: q('Hô hấp tế bào diễn ra ở đâu?', 'Where does cellular respiration happen?'),
            options: [
              { text: q('Ở phổi của người và động vật', 'In the lungs of people and animals'),
                feedback: q('Phổi chỉ trao đổi khí với môi trường. Oxygen phải theo máu tới từng tế bào để ti thể sử dụng.', 'Lungs only swap gases with the air. Oxygen travels in the blood to every cell, and is used in the mitochondria there.') },
              { text: q('Ở ti thể trong mọi tế bào sống', 'In the mitochondria of every living cell'), correct: true,
                feedback: q('Đúng. Tế bào lá, rễ, hạt, tế bào cơ của con đều có ti thể và đều hô hấp.', 'Right. Leaf, root and seed cells, and your muscle cells, all have mitochondria and all respire.') },
              { text: q('Ở lục lạp trong các tế bào lá cây', 'In the chloroplasts of leaf cells'),
                feedback: q('Lục lạp là nơi quang hợp. Hạt trong chuông không có lá xanh mà vẫn hô hấp.', 'Chloroplasts are where photosynthesis happens. The seeds in the jar had no green leaves, yet they respired.') }
            ],
            explain: q('Hô hấp tế bào xảy ra ở ti thể, trong mọi tế bào sống của thực vật và động vật.', 'Cellular respiration happens in mitochondria, in every living cell of plants and animals.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Ban ngày cây quang hợp, ban đêm cây mới hô hấp. Vì thế ban ngày cây không cần oxygen.” Lan sai ở đâu?',
              'Lan says: "Plants photosynthesise by day and respire only at night. So by day plants need no oxygen." Where is Lan wrong?'),
            options: [
              { text: q('Ban đêm cây vẫn quang hợp được nhờ ánh trăng', 'At night plants still photosynthesise by moonlight'),
                feedback: q('Ánh trăng quá yếu để cây quang hợp. Chỗ sai của Lan là nghĩ cây chỉ hô hấp ban đêm.', 'Moonlight is far too weak for photosynthesis. Lan\'s mistake is thinking plants respire only at night.') },
              { text: q('Cây hô hấp cả ngày, ban ngày vẫn cần oxygen', 'Plants respire all day, so they need oxygen by day'), correct: true,
                feedback: q('Chính xác. Mọi tế bào sống của cây hô hấp liên tục, ngày cũng như đêm. Ban ngày cây vừa quang hợp vừa hô hấp.', 'Exactly. Every living plant cell respires all the time, day and night. By day the plant does both.') },
              { text: q('Cây không hô hấp lúc nào cả, chỉ quang hợp', 'Plants never respire; they only photosynthesise'),
                feedback: q('Hạt đậu nảy mầm trong chuông đã thải carbon dioxide, tức là cây có hô hấp.', 'The sprouting beans in the jar gave out carbon dioxide, so plants do respire.') }
            ],
            explain: q('Quang hợp cần ánh sáng, còn hô hấp diễn ra liên tục ở mọi tế bào sống, cả ngày lẫn đêm.', 'Photosynthesis needs light; respiration goes on all the time in every living cell, day and night.') },

          { id: 'p-wet', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thóc phơi chưa khô, hạt còn 30–35% nước, mà đã đem cất vào kho thì sao?', 'What if rice grains are stored before they are dry, still holding 30–35% water?'),
            options: [
              { text: q('Hạt ngừng hô hấp nên giữ được lâu hơn hạt khô', 'The grains stop respiring and keep longer than dry ones'),
                feedback: q('Ngược lại. Nước là môi trường cho các phản ứng hô hấp, nên hạt ướt hô hấp mạnh hơn nhiều.', 'The opposite. Water is where respiration reactions happen, so wet grains respire much faster.') },
              { text: q('Hạt hô hấp rất mạnh, nóng lên và hao chất', 'The grains respire very fast, heat up and lose food'), correct: true,
                feedback: q('Đúng. Hạt 30–35% nước hô hấp mạnh gấp hàng nghìn lần hạt khô, nóng lên, mất chất dự trữ, dễ nảy mầm và mốc.', 'Right. Grains with 30–35% water respire thousands of times faster than dry ones; they heat up, lose their stores, sprout and go mouldy.') },
              { text: q('Không khác gì, vì nước không ảnh hưởng hô hấp', 'No difference: water does not affect respiration'),
                feedback: q('Nước ảnh hưởng rất mạnh, hạt 14–15% nước đã hô hấp gấp 4–5 lần hạt 11–12% nước.', 'Water matters a lot: grains at 14–15% water already respire 4–5 times faster than at 11–12%.') }
            ],
            explain: q('Càng nhiều nước, hạt hô hấp càng mạnh. Vì thế phải phơi, sấy khô hạt trước khi cất.', 'The more water, the faster grains respire. That is why grains are dried before storing.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
          { id: 'b7-rsp-whatif-sealed-jar', type: 'mcq', kind: 'what-if',
            figure: { svg: picSealedJar(), alt: q('Hai lọ thuỷ tinh đựng hạt đậu xanh mới nhú mầm giống nhau ở thời điểm ban đầu: lọ A đậy nắp kín và lọ B mở nắp, đều có dấu hỏi.', 'Two glass jars holding identical newly sprouting mung beans at the start: jar A sealed with a lid and jar B open, both marked ?.') },
            prompt: q('Cho hai nắm hạt đậu xanh ẩm đang nảy mầm vào hai lọ giống nhau: lọ A đậy nắp kín, lọ B mở nắp thoáng. Sau vài ngày, hạt ở lọ A sẽ ra sao?', 'Place two equal handfuls of damp sprouting mung beans in identical jars: jar A is sealed airtight, jar B stays open. After several days, what happens in jar A?'),
            options: [
              { text: q('Mầm yếu dần, ngừng lớn vì hạt dùng hết oxygen trong lọ', 'Sprouts weaken and stop growing as seeds use up oxygen inside'), correct: true,
                feedback: q('Đúng. Hạt đang nảy mầm hô hấp rất mạnh nên nhanh chóng dùng cạn oxygen và tích nhiều carbon dioxide trong lọ kín, khiến mầm ngừng phát triển.', 'Right. Sprouting seeds respire rapidly, using up the trapped oxygen and building up carbon dioxide in the sealed jar, so growth stops.') },
              { text: q('Mầm lọ A mọc dài hơn vì nắp kín giữ hơi ẩm và nhiệt', 'Sprouts in jar A grow taller because the lid traps moisture and heat'),
                feedback: q('Độ ẩm và nhiệt độ không thể thay thế oxygen. Thiếu oxygen, hô hấp tế bào bị cản trở nên hạt không có đủ năng lượng để lớn.', 'Moisture and warmth cannot replace oxygen. Without oxygen, cellular respiration slows sharply and seeds lack energy to grow.') },
              { text: q('Hai lọ nảy mầm y hệt nhau vì hạt đậu không cần không khí', 'Both jars sprout identically because bean seeds do not need air'),
                feedback: q('Mọi tế bào sống đều cần oxygen để phân giải chất hữu cơ lấy năng lượng; chỉ lọ B mở miệng mới liên tục có thêm oxygen.', 'All living cells need oxygen to break down nutrients for energy; only open jar B gets a steady supply of fresh oxygen.') }
            ],
            explain: q('Hạt nảy mầm hô hấp tế bào mạnh nên cần nhiều oxygen; trong lọ đậy nắp kín, oxygen cạn dần làm hạt ngừng nảy mầm.', 'Germinating seeds respire intensely and need plenty of oxygen; inside a sealed jar, oxygen runs out and sprouting stalls.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp đường đi của năng lượng từ Mặt Trời đến cơ bắp của con, theo đúng thứ tự.', 'Put the path of energy from the Sun to your muscles in the right order.'),
            items: [
              { text: q('Ánh sáng Mặt Trời chiếu vào lá lúa', 'Sunlight falls on the rice leaves') },
              { text: q('Lá quang hợp, tích năng lượng vào glucose', 'The leaves photosynthesise, storing energy in glucose') },
              { text: q('Con ăn cơm, glucose theo máu tới tế bào', 'You eat rice; glucose travels in the blood to your cells') },
              { text: q('Ti thể phân giải glucose, giải phóng ATP', 'Mitochondria break down glucose and release ATP') },
              { text: q('Tế bào cơ dùng ATP để con chạy nhảy', 'Muscle cells use ATP so you can run and jump') }
            ],
            wrongFeedback: q('Năng lượng tích vào glucose (quang hợp) trước, rồi mới giải phóng thành ATP (hô hấp) để cơ thể dùng.', 'Energy must first be stored in glucose (photosynthesis), then released as ATP (respiration), then used.'),
            explain: q('Quang hợp tích năng lượng ánh sáng vào glucose; hô hấp tế bào giải phóng năng lượng đó thành ATP cho cơ thể dùng.', 'Photosynthesis stores light energy in glucose; cellular respiration releases it as ATP for the body to use.') },

          { id: 'p-co2', type: 'numeric', kind: 'compute',
            prompt: q('Hạt lúa khô (11–12% nước) thải khoảng 1,5 mg carbon dioxide cho mỗi kg hạt trong mỗi giờ. Một bao 20 kg hạt như thế thải ra bao nhiêu mg carbon dioxide trong 1 giờ?',
              'Dry rice grains (11–12% water) give out about 1.5 mg of carbon dioxide per kg of grain each hour. How many mg of carbon dioxide does a 20 kg sack of these grains give out in 1 hour?'),
            answer: 30, tolerance: 0.01, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 1.5, feedback: q('1,5 mg là của 1 kg hạt. Bao có 20 kg nên phải nhân với 20.', '1.5 mg is for 1 kg of grain. The sack holds 20 kg, so multiply by 20.') },
              { value: 21.5, feedback: q('Con cộng 20 với 1,5 rồi. Mỗi kg thải 1,5 mg, có 20 kg thì con nhân 20 × 1,5.', 'You added 20 and 1.5. Each kg gives 1.5 mg; with 20 kg, multiply: 20 × 1.5.') },
              { value: 300, feedback: q('Con nhân 20 với 15 nên quên dấu phẩy rồi, đây là 1,5 chứ không phải 15.', 'You multiplied 20 by 15 and lost the decimal point: it is 1.5, not 15.') }
            ],
            wrongFeedback: q('Mỗi kg hạt thải 1,5 mg trong 1 giờ. Có 20 kg thì lấy 20 × 1,5.', 'Each kg gives 1.5 mg in 1 hour. For 20 kg, work out 20 × 1.5.'),
            explain: q('20 × 1,5 = 30 mg. Nếu hạt có 14–15% nước, con số này tăng gấp 4–5 lần.', '20 × 1.5 = 30 mg. If the grains had 14–15% water, this would be 4–5 times bigger.') },

          { id: 'p-photo', type: 'mcq', kind: 'connect',
            figure: { svg: picTwoNights(),
              alt: q('Hai khung đêm có trăng, mỗi khung một cây cà chua. Khung trái ghi vườn A 18 °C, khung phải ghi vườn B 28 °C, ở giữa có dấu hỏi.', 'Two night panels with a moon, a tomato plant in each. The left one says garden A, 18 °C; the right one says garden B, 28 °C; a question mark sits between them.') },
            prompt: q('Hai vườn cà chua ban ngày quang hợp như nhau. Ban đêm vườn A mát 18 °C, vườn B nóng 28 °C. Sáng ra, cây ở vườn nào còn nhiều glucose hơn?',
              'Two tomato gardens photosynthesise equally by day. At night garden A is a cool 18 °C and garden B a warm 28 °C. By morning, which plants have more glucose left?'),
            options: [
              { text: q('Vườn B, vì đêm nóng cây quang hợp mạnh hơn', 'Garden B: warm nights speed up photosynthesis'),
                feedback: q('Ban đêm không có ánh sáng nên cây không quang hợp, dù nóng hay mát.', 'There is no light at night, so plants do not photosynthesise, warm or cool.') },
              { text: q('Vườn A, vì đêm mát cây hô hấp yếu hơn', 'Garden A: cool nights slow down respiration'), correct: true,
                feedback: q('Đúng. Mát hơn thì hô hấp chậm hơn, nên cây tốn ít glucose hơn.', 'Right. Cooler means slower respiration, so less glucose is used up.') },
              { text: q('Bằng nhau, vì ban đêm cây không dùng glucose', 'The same: plants use no glucose at night'),
                feedback: q('Tế bào sống hô hấp cả đêm và vẫn dùng glucose.', 'Living cells respire all night and still use glucose.') }
            ],
            explain: q('Ở bài Quang hợp con đã biết ban ngày lá tạo glucose. Ban đêm cây chỉ hô hấp; đêm mát hơn thì glucose bị dùng ít hơn.', 'In the Photosynthesis lesson you learnt that leaves make glucose by day. At night plants only respire; on a cooler night, less glucose is used.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hô hấp tế bào có mặt ở khắp nơi: trong phòng ngủ, ngoài ruộng, trong tủ lạnh, và trong chính cơ thể con.',
          'Cellular respiration is everywhere: in your bedroom, in the fields, in the fridge, and in your own body.'),
        questions: [
          { id: 'a-bedroom', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao không nên để nhiều chậu hoa, cây xanh trong phòng ngủ đóng kín cửa vào ban đêm?', 'Why should you not keep lots of plants and flowers in a closed bedroom at night?'),
            options: [
              { text: q('Ban đêm cây quang hợp mạnh, thải ra rất nhiều oxygen', 'At night plants photosynthesise hard and give out lots of oxygen'),
                feedback: q('Ban đêm không có ánh sáng nên cây không quang hợp. Lúc đó cây chỉ hô hấp.', 'There is no light at night, so there is no photosynthesis. The plants only respire then.') },
              { text: q('Ban đêm cây chỉ hô hấp, lấy bớt oxygen trong phòng', 'At night plants only respire, using up oxygen in the room'), correct: true,
                feedback: q('Đúng. Ban đêm cây chỉ hô hấp, lấy oxygen và thải carbon dioxide nên tranh oxygen với người ngủ trong phòng kín.', 'Right. At night plants only respire: they take in oxygen and give out carbon dioxide, competing with the sleepers in a closed room.') },
              { text: q('Cây toả nhiều nhiệt khiến cả phòng nóng lên', 'Plants give off so much heat that the room warms up'),
                feedback: q('Cây toả rất ít nhiệt. Vấn đề nằm ở sự trao đổi khí của cây trong phòng ngủ đóng kín vào ban đêm.', 'Plants release very little heat. The issue is the plant\'s gas exchange inside a closed bedroom at night.') }
            ],
            explain: q('Ban đêm cây chỉ hô hấp, lấy oxygen và thải carbon dioxide, nên phòng ngủ kín không nên có nhiều cây.', 'At night plants only respire, taking in oxygen and giving out carbon dioxide, so a closed bedroom should not be full of plants.') },

          { id: 'a-soil', type: 'mcq', kind: 'real-world',
            prompt: q('Sân trường có một cây phượng già. Học sinh giẫm quanh gốc nhiều năm làm đất bị nén cứng, và cây yếu dần. Vì sao?', 'An old flame tree stands in a school yard. Years of trampling have packed the soil around it hard, and the tree is weakening. Why?'),
            options: [
              { text: q('Đất nén chặt làm rễ quang hợp kém đi', 'Packed soil makes roots photosynthesise less'),
                feedback: q('Rễ ở trong đất tối, không có diệp lục nên không quang hợp.', 'Roots are in dark soil with no chlorophyll, so they do not photosynthesise.') },
              { text: q('Đất mất khe khí, rễ thiếu oxygen để hô hấp', 'No air gaps left, so roots lack oxygen to respire'), correct: true,
                feedback: q('Đúng. Đất bị nén thì khe chứa không khí mất đi, tế bào rễ khó hô hấp.', 'Right. Packing squeezes out the air gaps, so root cells struggle to respire.') },
              { text: q('Đất nén giữ quá nhiều oxygen làm rễ bị ngạt', 'Packed soil holds too much oxygen and chokes roots'),
                feedback: q('Ngược lại, đất nén còn rất ít chỗ cho không khí.', 'The opposite: packed soil has very little room for air.') }
            ],
            explain: q('Tế bào rễ cũng hô hấp nên cần oxygen trong đất. Cày, bừa, xới xáo làm tăng oxygen trong đất.', 'Root cells respire too, so they need oxygen in the soil. Ploughing and hoeing put more oxygen into the soil.') },

          { id: 'a-store', type: 'classify', kind: 'real-world',
            prompt: q('Chọn cách bảo quản phù hợp cho mỗi loại nông sản.', 'Choose the right way to store each kind of produce.'),
            buckets: [
              { id: 'dry', label: q('Bảo quản khô', 'Dry storage') },
              { id: 'cold', label: q('Bảo quản lạnh', 'Cold storage') }
            ],
            items: [
              { text: q('Hạt ngô già', 'Ripe maize kernels'), bucket: 'dry', feedback: q('Hạt phơi khô còn ít nước nên hô hấp rất yếu.', 'Dried kernels hold little water, so they respire very slowly.') },
              { text: q('Hạt vừng', 'Sesame seeds'), bucket: 'dry', feedback: q('Hạt vừng phơi khô thì giữ được lâu.', 'Dried sesame seeds keep for a long time.') },
              { text: q('Hạt đỗ đen', 'Black beans'), bucket: 'dry', feedback: q('Hạt đỗ phơi khô thì ít hô hấp, không nảy mầm.', 'Dried beans respire little and do not sprout.') },
              { text: q('Cà rốt', 'Carrots'), bucket: 'cold', feedback: q('Củ tươi nhiều nước, phơi khô sẽ héo. Để ngăn mát cho hô hấp chậm lại.', 'Fresh roots are full of water and shrivel if dried. The fridge slows their respiration.') },
              { text: q('Súp lơ xanh', 'Broccoli'), bucket: 'cold', feedback: q('Rau tươi để ngăn mát thì hô hấp chậm lại.', 'Fresh vegetables respire more slowly in the fridge.') },
              { text: q('Quả cam', 'Oranges'), bucket: 'cold', feedback: q('Quả tươi để lạnh; cam hợp khoảng 6 °C.', 'Fresh fruit is kept cold; oranges like about 6 °C.') },
              { text: q('Rau muống', 'Water spinach'), bucket: 'cold', feedback: q('Rau ăn lá tươi không phơi khô được, cất ngăn mát tủ lạnh.', 'Fresh leafy greens cannot be dried; keep them in the fridge.') }
            ],
            explain: q('Hạt thì bảo quản khô; rau, củ, quả tươi thì bảo quản lạnh ở nhiệt độ hợp với từng loại (trên 0 °C).', 'Grains and seeds are stored dry; fresh fruit and vegetables are kept cold at the right temperature for each (above 0 °C).') },

          { id: 'a-run', type: 'mcq', kind: 'real-world',
            prompt: q('Khi con chạy nhanh, con thở dốc hơn lúc ngồi yên. Vì sao?', 'When you run fast, you breathe harder than when you sit still. Why?'),
            options: [
              { text: q('Phổi phải tự tạo thêm năng lượng cho cơ bắp', 'The lungs must make extra energy for the muscles'),
                feedback: q('Phổi chỉ lấy oxygen vào và đưa carbon dioxide ra. Năng lượng do ti thể trong tế bào cơ tạo ra.', 'Lungs only bring oxygen in and carbon dioxide out. The energy is made by mitochondria in the muscle cells.') },
              { text: q('Cơ cần thêm nhiều ATP nên cần lấy thêm oxygen', 'Muscles need more ATP, so they need more oxygen'), correct: true,
                feedback: q('Đúng. Cơ hoạt động mạnh, tế bào cơ hô hấp nhanh hơn, cần nhiều oxygen hơn và thải nhiều carbon dioxide hơn.', 'Right. Working muscles respire faster, so they need more oxygen and give out more carbon dioxide.') },
              { text: q('Cơ thể cần thải bớt lượng oxygen bị thừa', 'The body must get rid of extra oxygen'),
                feedback: q('Oxygen không thừa mà bị dùng nhiều hơn. Thứ cần thải nhiều hơn là carbon dioxide.', 'Oxygen is not left over; more of it is used. What must go out faster is carbon dioxide.') }
            ],
            explain: q('Vận động càng mạnh, tế bào cơ càng cần nhiều ATP, nên hô hấp tế bào tăng, ta phải thở nhanh và sâu hơn.', 'The harder you move, the more ATP your muscle cells need, so cellular respiration speeds up and you breathe faster and deeper.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
          { id: 'b7-rsp-apply-warm-bag', type: 'mcq', kind: 'real-world',
            figure: { svg: picWarmBag(), alt: q('Túi nylon buộc kín đựng bó rau dền đặt trên bàn bếp có hình bàn tay chạm vào kèm dấu hỏi (minh hoạ).', 'A tightly tied clear bag of amaranth greens on a kitchen table with a hand touching it and a question mark (illustrative).') },
            prompt: q('Mẹ mua một túi rau dền buộc kín, để trên bàn bếp đến chiều. Mở túi thấy rau phía trong ấm lên. Vì sao rau ấm lên?', 'Mum buys a tightly tied bag of amaranth greens and leaves it on the kitchen table until afternoon. Opening it, the greens inside feel warm. Why did they warm up?'),
            options: [
              { text: q('Tế bào rau vẫn hô hấp, toả nhiệt bị giữ lại trong túi', 'The cells still respire; the closed bag traps the heat'), correct: true,
                feedback: q('Đúng. Mỗi cọng rau toả rất ít nhiệt, nhưng cả bó xếp chặt trong túi kín thì nhiệt dồn lại nên rau ấm lên.', 'Right. Each stem gives off very little heat, but a packed bunch in a closed bag traps that heat so the greens warm up.') },
              { text: q('Rau vẫn quang hợp trong túi nên làm túi nóng lên', 'The greens still photosynthesise inside and warm the bag'),
                feedback: q('Trên bàn bếp thiếu ánh sáng mạnh. Hơn nữa, quang hợp tích năng lượng vào chất hữu cơ, không làm rau ấm lên.', 'There is no strong light on a kitchen table. Besides, photosynthesis stores energy in food; it does not warm the greens.') },
              { text: q('Túi nylon buộc kín tự sinh ra nhiệt làm ấm rau', 'A tightly tied plastic bag generates heat on its own'),
                feedback: q('Túi nylon là vật không sống nên không tự sinh nhiệt; nó chỉ giữ nhiệt từ quá trình sống đang diễn ra trong rau.', 'A plastic bag is non-living and cannot produce heat itself; it only traps heat from a life process inside the vegetables.') }
            ],
            explain: q('Tế bào rau tươi vẫn tiếp tục hô hấp tế bào và toả nhiệt; buộc kín túi làm nhiệt tích tụ lại khiến rau bên trong ấm lên.', 'Fresh vegetable cells keep respiring and releasing heat; tying the bag traps that heat so the greens inside feel warm.') }
        ],
        mission: q('Con làm cùng bố mẹ nhé. Lấy hai nắm rau cải giống nhau, cân hoặc ước lượng như nhau. Một nắm cho vào túi, cất ngăn mát tủ lạnh; một nắm để trên bàn bếp. Sau 2 ngày, nắm nào héo hơn, nhẹ hơn? Con giải thích bằng hô hấp tế bào.',
          'Do this with a parent. Take two equal handfuls of the same leafy vegetable. Put one in a bag in the fridge; leave the other on the kitchen table. After 2 days, which one is more wilted and lighter? Explain using cellular respiration.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'define', front: q('Hô hấp tế bào là gì?', 'What is cellular respiration?'),
            back: q('Là quá trình phân giải chất hữu cơ (chủ yếu là glucose) thành carbon dioxide và nước, đồng thời giải phóng năng lượng cho tế bào.', 'It is the breakdown of food (mainly glucose) into carbon dioxide and water, releasing energy for the cell.') },
          { id: 'equation', front: q('Viết phương trình chữ của hô hấp tế bào.', 'Write the word equation for cellular respiration.'),
            back: q('Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP).', 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP).'),
            figure: { svg: picEquation, alt: q('Phương trình hô hấp tế bào.', 'The equation of cellular respiration.') } },
          { id: 'where', front: q('Hô hấp tế bào diễn ra ở đâu và vào lúc nào?', 'Where and when does cellular respiration happen?'),
            back: q('Ở ti thể của mọi tế bào sống, liên tục cả ngày lẫn đêm.', 'In the mitochondria of every living cell, all the time, day and night.') },
          { id: 'myth-night', front: q('Cây có hô hấp vào ban ngày không? Vì sao ta ít để ý?', 'Do plants respire by day? Why do we hardly notice?'),
            back: q('Có. Ban ngày cây vừa quang hợp vừa hô hấp, nhưng quang hợp mạnh hơn nên cây thải ra nhiều oxygen hơn lượng lấy vào.', 'Yes. By day plants both photosynthesise and respire, but photosynthesis is stronger, so they give out more oxygen than they take in.') },
          { id: 'myth-breath', front: q('Hô hấp tế bào khác hít thở thế nào?', 'How is cellular respiration different from breathing?'),
            back: q('Hít thở đưa oxygen vào và carbon dioxide ra khỏi cơ thể. Hô hấp tế bào là ti thể dùng oxygen phân giải glucose trong từng tế bào.', 'Breathing moves oxygen in and carbon dioxide out of the body. Cellular respiration is mitochondria using oxygen to break down glucose in each cell.') },
          { id: 'photo-link', front: q('Quang hợp và hô hấp tế bào liên quan với nhau thế nào?', 'How are photosynthesis and cellular respiration linked?'),
            back: q('Hai quá trình ngược chiều nhưng phụ thuộc nhau, quang hợp tạo glucose và oxygen cho hô hấp, còn hô hấp trả lại carbon dioxide và nước cho quang hợp.', 'Opposite but dependent: photosynthesis makes glucose and oxygen for respiration; respiration gives back carbon dioxide and water.'),
            figure: { svg: picCycle, alt: q('Hai chiều: quang hợp và hô hấp.', 'Two directions: photosynthesis and respiration.') } },
          { id: 'burn', front: q('Hô hấp tế bào khác đốt cháy nhiên liệu ở điểm nào?', 'How is cellular respiration different from burning fuel?'),
            back: q('Đốt cháy toả hết năng lượng thành nhiệt một lúc (hiệu suất dưới 25%). Hô hấp giải phóng từ từ, phần lớn giữ lại thành ATP (khoảng 40%).', 'Burning releases all its energy as heat at once (efficiency below 25%). Respiration releases it step by step, keeping most as ATP (about 40%).') },
          { id: 'factors', front: q('Kể bốn yếu tố ảnh hưởng đến hô hấp tế bào.', 'Name four factors that affect cellular respiration.'),
            back: q('Nước, nhiệt độ, nồng độ khí oxygen và nồng độ khí carbon dioxide.', 'Water, temperature, oxygen level and carbon dioxide level.') },
          { id: 'freezer', front: q('Vì sao không nên để rau quả tươi trong ngăn đá?', 'Why should fresh fruit and vegetables not go in the freezer?'),
            back: q('Dưới 0 °C, nước trong tế bào đóng băng, tinh thể đá làm rách tế bào. Rã đông ra rau quả nhũn và hỏng.', 'Below 0 °C the water in the cells freezes and ice crystals tear the cells. When thawed, the produce is mushy and spoiled.'),
            figure: { svg: picFreeze, alt: q('Tế bào trong ngăn đá bị đá làm rách.', 'A cell in the freezer torn by ice.') } }
        ]
      }
    }
  });
  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
  /* practice: two identical jars at the START, the same 6 freshly sprouted mung beans in each; jar A has a lid, jar B is open. No result drawn. */
  /* Declared after KL.registerLesson (function declarations are hoisted) so the vi-roundtrip keys of the older text keep their numbers. */
  function sproutJar(cx, lidded) {
    var SEEDS6 = [[-34, 0, -10], [-12, 4, 15], [10, -2, -20], [32, 3, 10], [-22, -14, 25], [20, -16, -5]];
    var s = rect(cx - 60, 70, 120, 110, '#e0f2fe', '#475569', 14, 3) + line(cx - 52, 82, cx - 52, 168, '#ffffff', 3);
    s += lidded ? rect(cx - 66, 56, 132, 16, '#f97316', '#9a3412', 4, 2.5) : line(cx - 60, 72, cx + 60, 72, '#475569', 3);
    SEEDS6.forEach(function (p) { s += D.seed(cx + p[0], 160 + p[1], 'sprouting', p[2]); });
    return s + T(cx, 128, '?', '?', { size: 30, weight: 800, fill: RED });
  }
  function picSealedJar() {
    return pic(
      sproutJar(104, true) + sproutJar(296, false) +
      T(104, 214, 'Lọ A: đậy kín', 'Jar A: sealed', { size: 18, weight: 800, fill: '#9a3412' }) +
      T(296, 214, 'Lọ B: mở nắp', 'Jar B: open', { size: 18, weight: 800, fill: BLUE }), 246);
  }

  /* practice p-photo: two tomato gardens at night, only the temperatures differ. No result drawn. */
  function picTwoNights() {
    function garden(x0) {
      var cx = x0 + 88, s = rect(x0, 12, 176, 150, '#1e293b', '#475569', 12, 2.5) + D.moon(x0 + 30, 42, 13, '#1e293b');
      s += rect(x0 + 8, 142, 160, 12, '#92400e', null, 4) + line(cx, 142, cx, 60, '#4ade80', 5);
      [[-22, 118, 25], [22, 108, -25], [-20, 88, 25], [20, 78, -25], [0, 58, 0]].forEach(function (l) {
        s += '<ellipse cx="' + (cx + l[0]) + '" cy="' + l[1] + '" rx="20" ry="9" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.5" transform="rotate(' + l[2] + ' ' + (cx + l[0]) + ' ' + l[1] + ')"/>';
      });
      [[-14, 130], [16, 124], [-10, 102], [12, 94]].forEach(function (f) { s += '<circle class="tomato" cx="' + (cx + f[0]) + '" cy="' + f[1] + '" r="8" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/>'; });
      return s;
    }
    return pic(garden(10) + garden(214) + T(200, 98, '?', '?', { size: 30, weight: 800, fill: RED }) +
      T(98, 188, 'Vườn A: 18 °C', 'Garden A: 18 °C', { size: 18, weight: 800, fill: INK }) +
      T(302, 188, 'Vườn B: 28 °C', 'Garden B: 28 °C', { size: 18, weight: 800, fill: INK }), 220);
  }

  /* Added 11/12/2026 (Tự soạn theo nội dung bài; words and pictures our own) */
  /* apply: a tied bag of amaranth greens on the kitchen table, a hand touching it. No heat marks (that is the answer). */
  function picWarmBag() {
    var amaranth = '';
    [[150, 150, -30], [176, 132, 20], [206, 146, -10], [234, 130, 30], [252, 152, -25], [166, 112, 40], [198, 106, -20], [228, 104, 15], [190, 128, 5]].forEach(function (l) {
      amaranth += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="20" ry="11" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2"/>' +
        '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="9" ry="4" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')" fill="#be185d" opacity="0.55"/>';
    });
    return pic(
      rect(20, 172, 360, 14, '#d6a76c', '#92400e', 4) + rect(40, 186, 12, 24, '#b45309', null, 2) + rect(348, 186, 12, 24, '#b45309', null, 2) +
      amaranth +
      '<path d="M130,170 Q118,120 146,84 L180,66 L222,66 L256,84 Q284,120 272,170 Z" fill="#e0f2fe" fill-opacity="0.45" stroke="#64748b" stroke-width="2.5"/>' +
      '<path d="M180,66 Q201,40 222,66" fill="#e0f2fe" fill-opacity="0.45" stroke="#64748b" stroke-width="2.5"/>' + rect(190, 56, 22, 12, '#94a3b8', '#475569', 4, 2) +
      '<path d="M330,128 L296,128 Q284,128 282,118 L282,104 Q284,96 292,98 L300,104 L300,92 Q302,86 308,88 L310,100 L312,86 Q316,80 322,84 L322,100 L324,90 Q330,86 334,92 L334,124 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
      T(346, 70, '?', '?', { size: 30, weight: 800, fill: RED }) +
      T(200, 232, 'Túi rau buộc kín (minh hoạ)', 'A tied bag of greens (illustrative)', { size: 18, weight: 800, fill: INK }), 262);
  }
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-respiration", {
 "figures": {
  "p-where": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"128\" y=\"24\" width=\"142\" height=\"172\" rx=\"34\" fill=\"#f0fdf4\" stroke=\"#15803d\" stroke-width=\"2.5\"/><circle cx=\"180\" cy=\"78\" r=\"22\" fill=\"#ddd6fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/><ellipse cx=\"232\" cy=\"144\" rx=\"22\" ry=\"12\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M216,144 Q224,136 232,144 Q240,152 248,144\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"1.8\"/><ellipse cx=\"236\" cy=\"76\" rx=\"20\" ry=\"11\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"90\" y1=\"40\" x2=\"160\" y2=\"70\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"62\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#5b21b6\">Nhân</text><text class=\"en\" x=\"62\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" fill=\"#5b21b6\">Nucleus</text></g><line x1=\"118\" y1=\"154\" x2=\"150\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"62\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tế bào chất</text><text class=\"en\" x=\"62\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Cytoplasm</text></g><line x1=\"294\" y1=\"38\" x2=\"250\" y2=\"67\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"335\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Lục lạp</text><text class=\"en\" x=\"335\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Chloroplast</text></g><line x1=\"296\" y1=\"158\" x2=\"254\" y2=\"146\" stroke=\"#334155\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"335\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Ti thể</text><text class=\"en\" x=\"335\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Mitochondria</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ tế bào ghi tên nhân, tế bào chất, ti thể và lục lạp.",
    "en": "Cell diagram labelling the nucleus, cytoplasm, mitochondrion and chloroplast."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"72\" width=\"176\" height=\"132\" rx=\"10\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"208\" y=\"72\" width=\"176\" height=\"132\" rx=\"10\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"60\" cy=\"108\" r=\"12\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"75\" y1=\"108\" x2=\"81\" y2=\"108\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"71\" y1=\"119\" x2=\"75\" y2=\"123\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"123\" x2=\"60\" y2=\"129\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"119\" x2=\"45\" y2=\"123\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"45\" y1=\"108\" x2=\"39\" y2=\"108\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"49\" y1=\"97\" x2=\"45\" y2=\"93\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"93\" x2=\"60\" y2=\"87\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"71\" y1=\"97\" x2=\"75\" y2=\"93\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"248\" cy=\"108\" r=\"12\" fill=\"#fde047\"/><circle cx=\"254\" cy=\"105\" r=\"10\" fill=\"#1e293b\"/><circle cx=\"128\" cy=\"140\" r=\"22\" fill=\"#22c55e\"/><rect x=\"122\" y=\"160\" width=\"12\" height=\"30\" fill=\"#92400e\"/><circle cx=\"320\" cy=\"140\" r=\"22\" fill=\"#22c55e\"/><rect x=\"314\" y=\"160\" width=\"12\" height=\"30\" fill=\"#92400e\"/><rect x=\"36\" y=\"14\" width=\"328\" height=\"50\" rx=\"10\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Ban ngày không hô hấp?</text><text class=\"en\" x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">No respiration by day?</text></g></svg>",
   "alt": {
    "vi": "Chia đôi khung: trái ban ngày có nắng, phải ban đêm có trăng, kèm câu hỏi của Lan.",
    "en": "Split frame: daytime sun on the left, nighttime moon on the right, with Lan asking a question."
   }
  },
  "p-co2": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"54\" width=\"156\" height=\"114\" rx=\"16\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"102\" y=\"96\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#92400e\">1 kg</text><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">1,5 mg CO₂/giờ</text><text class=\"en\" x=\"102\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">1.5 mg CO₂/h</text></g><line x1=\"186\" y1=\"110\" x2=\"226\" y2=\"110\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"234,110 226,113.6 226,106.4\" fill=\"#2563eb\"/><rect x=\"242\" y=\"54\" width=\"134\" height=\"114\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"309\" y=\"108\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e40af\">? mg CO₂</text></svg>",
   "alt": {
    "vi": "Bao thóc khô 1 kg toả 1,5 mg CO2 mỗi giờ, mũi tên sang nhiều kg dấu hỏi.",
    "en": "Dry grain sack showing 1 kg gives 1.5 mg CO2/h pointing to multiple kg over hours with ?."
   }
  }
 },
 "cards": {
  "myth-night": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"24\" width=\"188\" height=\"172\" rx=\"14\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2\"/><rect x=\"204\" y=\"24\" width=\"188\" height=\"172\" rx=\"14\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/><circle cx=\"102\" cy=\"60\" r=\"16\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><path d=\"M306,44 A16,16 0 1,0 318,70 A12,12 0 1,1 306,44 Z\" fill=\"#4f46e5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Ban ngày</text><text class=\"en\" x=\"102\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Daytime</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Quang hợp, hô hấp</text><text class=\"en\" x=\"102\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\"><tspan x=\"102\">Photosynthesis,</tspan><tspan x=\"102\" dy=\"20\">respiration</tspan></text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"104\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#3730a3\">Ban đêm</text><text class=\"en\" x=\"298\" y=\"124\" text-anchor=\"middle\" font-size=\"18\" fill=\"#3730a3\">Nighttime</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"148\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#3730a3\">Vẫn hô hấp 24/24</text><text class=\"en\" x=\"298\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" fill=\"#3730a3\">Respires 24/7</text></g></svg>",
   "alt": {
    "vi": "Hai khung: ban ngày có mặt trời, ban đêm có trăng.",
    "en": "Two panels: daytime with a sun, night with a moon."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Hạt đậu cất khô nhiều tháng gần như không đổi. Ngâm nước ấm rồi để trong tối vài ngày, hạt nảy mầm. Đem sấy khô lại, cả hạt lẫn mầm nhẹ hơn hạt khô ban đầu. Hô hấp tế bào của hạt đã thay đổi thế nào, và vì sao khối lượng giảm?",
   "en": "Beans stored dry for months hardly change. Soaked in warm water and left in the dark for a few days, they sprout. Dried again, beans and sprouts together weigh less than the dry beans did at first. How did the cellular respiration of the beans change, and why did the mass go down?"
  },
  "points": [
   {
    "vi": "Hạt khô ít nước nên hô hấp rất yếu; khi ngấm nước, hạt hô hấp mạnh lên.",
    "en": "Dry beans hold little water and respire very slowly; once soaked, they respire much faster."
   },
   {
    "vi": "Hô hấp phân giải chất dự trữ trong hạt để lấy năng lượng (ATP) cho mầm lớn.",
    "en": "Respiration breaks down the food stored in the bean to get energy (ATP) for the sprout."
   },
   {
    "vi": "Chất bị phân giải thành carbon dioxide và nước rồi thoát đi, nên khối lượng giảm.",
    "en": "The food broken down leaves as carbon dioxide and water, so the mass goes down."
   }
  ],
  "model": {
   "vi": "Hạt khô ít nước nên hô hấp rất yếu. Ngấm nước, hạt hô hấp mạnh lên, phân giải chất dự trữ để lấy năng lượng cho mầm lớn. Phần chất ấy thành carbon dioxide bay đi và nước bị sấy mất. Trong tối, mầm không quang hợp để bù lại nên khối lượng giảm.",
   "en": "Dry beans hold little water, so they respire very slowly. Once soaked, they respire faster, breaking down stored food to get energy for the sprout. That food becomes carbon dioxide, which escapes, and water, which is dried off. In the dark the sprout cannot photosynthesise to make up for it, so the mass goes down."
  },
  "explain": {
   "vi": "Nước làm hạt hô hấp mạnh lên. Hô hấp lấy năng lượng từ chất dự trữ và thải ra carbon dioxide, nước nên hạt hao chất.",
   "en": "Water speeds up respiration in the beans. Respiration takes energy from stored food and gives out carbon dioxide and water, so the beans lose matter."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"48\" y=\"28\" width=\"84\" height=\"16\" rx=\"4\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"38\" y=\"44\" width=\"104\" height=\"112\" rx=\"14\" fill=\"#fefce8\" stroke=\"#475569\" stroke-width=\"2.5\"/><g transform=\"rotate(10 62 140)\"><ellipse cx=\"62\" cy=\"140\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(-15 90 142)\"><ellipse cx=\"90\" cy=\"142\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(20 118 139)\"><ellipse cx=\"118\" cy=\"139\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(-25 74 122)\"><ellipse cx=\"74\" cy=\"122\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(5 104 122)\"><ellipse cx=\"104\" cy=\"122\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(15 62 104)\"><ellipse cx=\"62\" cy=\"104\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(-10 90 102)\"><ellipse cx=\"90\" cy=\"102\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(30 118 106)\"><ellipse cx=\"118\" cy=\"106\" rx=\"12\" ry=\"8\" fill=\"#4d7c0f\" stroke=\"#365314\" stroke-width=\"2\"/></g><line x1=\"156\" y1=\"112\" x2=\"230\" y2=\"112\" stroke=\"#0369a1\" stroke-width=\"4\"/><polygon points=\"244,112 229,119 229,105\" fill=\"#0369a1\"/><path d=\"M200,58 C210,72 216,80 216,88 A16,16 0 0 1 184,88 C184,80 190,72 200,58 Z\" fill=\"#7dd3fc\" stroke=\"#0369a1\" stroke-width=\"2.5\"/><text x=\"200\" y=\"150\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#dc2626\">?</text><rect x=\"252\" y=\"28\" width=\"132\" height=\"128\" rx=\"14\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><ellipse cx=\"318\" cy=\"138\" rx=\"56\" ry=\"10\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><g transform=\"rotate(-5 300 116)\"><path d=\"M310,117 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#a3a3a3\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M310,117 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"300\" cy=\"116\" rx=\"12\" ry=\"8\" fill=\"#65a30d\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(5 328 116)\"><path d=\"M338,117 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#a3a3a3\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M338,117 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"328\" cy=\"116\" rx=\"12\" ry=\"8\" fill=\"#65a30d\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(-10 278 130)\"><path d=\"M288,131 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#a3a3a3\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M288,131 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"278\" cy=\"130\" rx=\"12\" ry=\"8\" fill=\"#65a30d\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(0 306 133)\"><path d=\"M316,134 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#a3a3a3\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M316,134 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"306\" cy=\"133\" rx=\"12\" ry=\"8\" fill=\"#65a30d\" stroke=\"#365314\" stroke-width=\"2\"/></g><g transform=\"rotate(-5 334 130)\"><path d=\"M344,131 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#a3a3a3\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M344,131 q16,2 20,-14 q3,-10 12,-12\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"334\" cy=\"130\" rx=\"12\" ry=\"8\" fill=\"#65a30d\" stroke=\"#365314\" stroke-width=\"2\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"90\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Hạt cất khô</text><text class=\"en\" x=\"90\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Stored dry</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"318\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Hạt nảy mầm</text><text class=\"en\" x=\"318\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Sprouted</text></g></svg>",
   "alt": {
    "vi": "Trái: lọ hạt đậu cất khô. Giữa: giọt nước, mũi tên và dấu hỏi. Phải: hạt đậu nảy mầm trong tối.",
    "en": "Left: a jar of beans stored dry. Middle: a water drop, an arrow and a question mark. Right: beans sprouting in the dark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-respiration", [
 {
  "q": "c-peanuts",
  "img": "fresh-damp-peanuts-sack",
  "h": 225,
  "alt": {
   "vi": "Một bao tải đay mở miệng đựng đầy củ lạc tươi vừa nhổ còn ẩm và dính đất đặt trên hiên gạch mát.",
   "en": "An open burlap sack filled with freshly harvested damp peanut pods resting on a shaded tiled porch floor."
  }
 },
 {
  "q": "p-co2",
  "img": "dry-paddy-rice-sack",
  "h": 225,
  "alt": {
   "vi": "Một bao tải đay mở miệng đựng đầy hạt thóc vàng khô sạch đặt trên sân gạch đỏ đầy nắng ở làng quê.",
   "en": "A single open burlap sack filled with dry golden paddy rice grains standing on a sunny red brick village courtyard."
  }
 },
 {
  "q": "a-run",
  "img": "student-sprinting-track",
  "h": 225,
  "alt": {
   "vi": "Một bạn nữ học sinh mặc đồng phục thể thao đang chạy nhanh trên đường chạy sân trường nắng sáng.",
   "en": "A Vietnamese middle school girl in a sports uniform sprinting fast along a school running track in daylight."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
