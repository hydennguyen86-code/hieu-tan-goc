/* c6-fuels-food — Một số nhiên liệu, lương thực và thực phẩm
 * (KHTN 6, Chương III Bài 14–15, Kết nối tri thức; trang 50–55).
 * Food safety guidance aligned with WHO Five Keys to Safer Food / Vietnam Ministry of Health.
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * Facts checked on 2026-12-25:
 * - Charcoal gives off carbon monoxide until it is completely out, never use it indoors even with ventilation: https://www.cpsc.gov/Newsroom/News-Releases/1997/CPSC-Releases-Grill-Safety-Tips
 * - Putting out a charcoal grill: close lid and vents, leave the coals untouched for up to two days: https://www.kingsford.com/grill-basics/how-to-put-out-charcoal-grill
 * - Petrol vapour travels far and is easily lit: https://www.oregon.gov/odot/Programs/T2/TailgateTalks/GasolineVapors.PDF ;
 *   petrol floats on water, which spreads the fire: https://doa.la.gov/media/nkpgsdc3/gasoline-safety.pdf (read as a search extract)
 * - Coal, impurities and dust: https://www.eia.gov/energyexplained/coal/coal-and-the-environment.php ; gas is cleaner than coal or oil for the same energy:
 *   https://www.eia.gov/energyexplained/natural-gas/natural-gas-and-the-environment.php
 * - Cooked food at most 2 hours at room temperature: https://www.who.int/europe/news-room/fact-sheets/item/public-health-advice-on-food-safety-during-summer ; some toxins survive reheating:
 *   https://ohioline.osu.edu/factsheet/HYG-5564-11 ; most mould toxins survive food processing, throw mouldy nuts away: https://www.who.int/news-room/fact-sheets/detail/mycotoxins
 * - Carotenoids need some fat in the meal to be absorbed: https://lpi.oregonstate.edu/mic/dietary-factors/phytochemicals/carotenoids
 * - Calcium from small fish eaten with the bones and from greens such as kale and bok choy: https://medlineplus.gov/ency/article/002412.htm
 * - Fire number: 113 is planned to take over 114 from the third quarter of 2027, so the lesson says "số cứu hoả":
 *   https://tuoitre.vn/113-se-thanh-tong-dai-chung-cho-cap-cuu-cuu-hoa-cuu-nan-toan-quoc-202604171813556.htm
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* ---------- drawing helpers: every picture is 400 wide, VI letters 23, EN 18 ---------- */
  function P(d, fill, edge, sw) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function C(x, y, r, fill, edge, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function E(x, y, a, b, fill, edge, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (fill || 'none') + '" stroke="' + (edge || 'none') + '" stroke-width="' + (sw || 3) + '"/>'; }
  function R(x, y, w, h, fill, edge, r, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + (edge || 'none') + '" stroke-width="3"/>'; }
  function T(x, y, vi, en, fill, gap) {   // gap = distance from the VI line down to the EN line
    function one(cls, dy, size, text, col) { return '<text' + cls + ' x="' + x + '" y="' + (y + dy) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + col + '">' + text + '</text>'; }
    if (!en) return one('', 0, 23, vi, fill || INK);
    return '<g class="bi-svg">' + one(' class="vi"', 0, 23, vi, fill || INK) + one(' class="en"', gap || 25, 18, en, MUTED) + '</g>';
  }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function card(h, inner, up) {   // up = how far the drawing is moved up
    if (up) { h -= up; inner = at(0, -up, 1, inner); }
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, x2, y) { return P('M' + x1 + ',' + y + ' L' + x2 + ',' + y + ' M' + (x2 - 11) + ',' + (y - 9) + ' L' + x2 + ',' + y + ' L' + (x2 - 11) + ',' + (y + 9), null, MUTED, 5); }
  function floor(y) { return P('M24,' + y + ' L376,' + y, null, '#a8a29e', 4); }

  /* ---------- objects ---------- */
  function flame(x, y, k) { return P('M' + (x - 14 * k) + ',' + y + ' Q' + (x - 22 * k) + ',' + (y - 24 * k) + ' ' + (x - 4 * k) + ',' + (y - 50 * k) + ' Q' + (x - 2 * k) + ',' + (y - 34 * k) + ' ' + (x + 6 * k) + ',' + (y - 38 * k) + ' Q' + (x + 22 * k) + ',' + (y - 20 * k) + ' ' + (x + 14 * k) + ',' + y + ' Z', '#f97316', '#c2410c', 2) + P('M' + (x - 7 * k) + ',' + y + ' Q' + (x - 10 * k) + ',' + (y - 14 * k) + ' ' + x + ',' + (y - 26 * k) + ' Q' + (x + 10 * k) + ',' + (y - 14 * k) + ' ' + (x + 7 * k) + ',' + y + ' Z', '#fde047'); }
  function coal(x, y, k) { return P('M' + (x - 22 * k) + ',' + y + ' L' + (x - 26 * k) + ',' + (y - 16 * k) + ' L' + (x - 8 * k) + ',' + (y - 30 * k) + ' L' + (x + 16 * k) + ',' + (y - 26 * k) + ' L' + (x + 26 * k) + ',' + (y - 8 * k) + ' L' + (x + 18 * k) + ',' + y + ' Z', '#334155', '#0f172a') + P('M' + (x - 8 * k) + ',' + (y - 28 * k) + ' L' + (x - 2 * k) + ',' + (y - 14 * k) + ' L' + (x + 20 * k) + ',' + (y - 10 * k), null, '#94a3b8', 2.5); }
  function log(x, y, w) { return P('M' + (x - w) + ',' + (y - 16) + ' L' + (x + w) + ',' + (y - 16) + ' L' + (x + w) + ',' + y + ' L' + (x - w) + ',' + y + ' Z', '#a16207', '#78350f') + E(x - w, y - 8, 6, 8, '#fcd9a0', '#78350f', 2.5); }
  function pot(x, y) { return P('M' + (x - 46) + ',' + (y - 48) + ' L' + (x - 40) + ',' + y + ' L' + (x + 40) + ',' + y + ' L' + (x + 46) + ',' + (y - 48) + ' Z', '#cbd5e1', '#475569') + P('M' + (x - 52) + ',' + (y - 50) + ' L' + (x + 52) + ',' + (y - 50) + ' M' + (x - 46) + ',' + (y - 34) + ' L' + (x - 62) + ',' + (y - 34) + ' M' + (x + 46) + ',' + (y - 34) + ' L' + (x + 62) + ',' + (y - 34), null, '#475569', 6); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, c = Math.cos(a), n = Math.sin(a); s += P('M' + (x + c * (r + 6)).toFixed(1) + ',' + (y + n * (r + 6)).toFixed(1) + ' L' + (x + c * (r + 14)).toFixed(1) + ',' + (y + n * (r + 14)).toFixed(1), null, '#f59e0b', 4); } return s + C(x, y, r, '#fde047', '#f59e0b'); }
  function bowl(x, y, fill, edge) { return P('M' + (x - 38) + ',' + (y - 34) + ' Q' + x + ',' + (y - 74) + ' ' + (x + 38) + ',' + (y - 34) + ' Z', fill, edge) + P('M' + (x - 44) + ',' + (y - 34) + ' Q' + (x - 38) + ',' + (y - 4) + ' ' + (x - 16) + ',' + (y - 4) + ' L' + (x - 16) + ',' + y + ' L' + (x + 16) + ',' + y + ' L' + (x + 16) + ',' + (y - 4) + ' Q' + (x + 38) + ',' + (y - 4) + ' ' + (x + 44) + ',' + (y - 34) + ' Z', '#bfdbfe', BLUE); }
  function rice(x, y) { return bowl(x, y, '#ffffff', '#94a3b8') + P('M' + (x - 16) + ',' + (y - 44) + ' l7,-3 M' + (x + 2) + ',' + (y - 46) + ' l7,3 M' + (x - 4) + ',' + (y - 40) + ' l6,0 M' + (x + 16) + ',' + (y - 40) + ' l6,-2', null, '#94a3b8', 3); }
  function corn(x, y) { var s = P('M' + (x - 16) + ',' + (y - 10) + ' Q' + (x - 20) + ',' + (y - 66) + ' ' + x + ',' + (y - 80) + ' Q' + (x + 20) + ',' + (y - 66) + ' ' + (x + 16) + ',' + (y - 10) + ' Z', '#facc15', '#a16207'); for (var i = 0; i < 4; i++) for (var j = -1; j < 2; j++) s += C(x + j * 9, y - 62 + i * 12, 2.5, '#a16207'); return s + P('M' + x + ',' + y + ' Q' + (x - 34) + ',' + (y - 10) + ' ' + (x - 28) + ',' + (y - 48) + ' Q' + (x - 10) + ',' + (y - 30) + ' ' + x + ',' + y + ' Q' + (x + 34) + ',' + (y - 10) + ' ' + (x + 28) + ',' + (y - 48) + ' Q' + (x + 10) + ',' + (y - 30) + ' ' + x + ',' + y + ' Z', '#4ade80', GREEN); }
  function potato(x, y) { return P('M' + (x - 46) + ',' + (y - 14) + ' Q' + (x - 34) + ',' + (y - 44) + ' ' + x + ',' + (y - 40) + ' Q' + (x + 32) + ',' + (y - 42) + ' ' + (x + 48) + ',' + (y - 20) + ' Q' + (x + 28) + ',' + (y + 2) + ' ' + (x - 6) + ',' + y + ' Q' + (x - 34) + ',' + (y + 2) + ' ' + (x - 46) + ',' + (y - 14) + ' Z', '#d8578a', '#831843') + P('M' + (x - 20) + ',' + (y - 26) + ' l10,-3 M' + (x + 8) + ',' + (y - 16) + ' l11,2', null, '#831843', 2.5); }
  function fish(x, y, k) { return P('M' + (x - 30 * k) + ',' + y + ' L' + (x - 52 * k) + ',' + (y - 17 * k) + ' L' + (x - 52 * k) + ',' + (y + 17 * k) + ' Z', '#94a3b8', '#334155') + P('M' + (x - 36 * k) + ',' + y + ' Q' + x + ',' + (y - 42 * k) + ' ' + (x + 42 * k) + ',' + y + ' Q' + x + ',' + (y + 42 * k) + ' ' + (x - 36 * k) + ',' + y + ' Z', '#cbd5e1', '#334155') + C(x + 24 * k, y - 4 * k, 3.5 * k, INK) + P('M' + (x + 10 * k) + ',' + (y - 14 * k) + ' Q' + (x + 16 * k) + ',' + y + ' ' + (x + 10 * k) + ',' + (y + 14 * k), null, '#334155', 2.5); }
  function egg(x, y) { return P('M' + (x - 24) + ',' + (y - 24) + ' Q' + (x - 20) + ',' + (y - 62) + ' ' + x + ',' + (y - 62) + ' Q' + (x + 20) + ',' + (y - 62) + ' ' + (x + 24) + ',' + (y - 24) + ' Q' + (x + 22) + ',' + y + ' ' + x + ',' + y + ' Q' + (x - 22) + ',' + y + ' ' + (x - 24) + ',' + (y - 24) + ' Z', '#fed7aa', '#b45309'); }
  function tofu(x, y) { return P('M' + (x - 40) + ',' + (y - 32) + ' L' + (x - 24) + ',' + (y - 46) + ' L' + (x + 42) + ',' + (y - 46) + ' L' + (x + 42) + ',' + (y - 14) + ' L' + (x + 26) + ',' + y + ' L' + (x - 40) + ',' + y + ' Z M' + (x - 40) + ',' + (y - 32) + ' L' + (x + 26) + ',' + (y - 32) + ' L' + (x + 42) + ',' + (y - 46) + ' M' + (x + 26) + ',' + (y - 32) + ' L' + (x + 26) + ',' + y, '#fefce8', '#a16207'); }
  function oil(x, y) { return R(x - 9, y - 96, 18, 12, '#dc2626', '#7f1d1d', 2) + P('M' + (x - 8) + ',' + (y - 84) + ' L' + (x - 8) + ',' + (y - 72) + ' Q' + (x - 24) + ',' + (y - 64) + ' ' + (x - 24) + ',' + (y - 50) + ' L' + (x - 24) + ',' + y + ' L' + (x + 24) + ',' + y + ' L' + (x + 24) + ',' + (y - 50) + ' Q' + (x + 24) + ',' + (y - 64) + ' ' + (x + 8) + ',' + (y - 72) + ' L' + (x + 8) + ',' + (y - 84) + ' Z', '#fde68a', '#a16207'); }
  function peanut(x, y) { return P('M' + (x - 34) + ',' + (y - 15) + ' Q' + (x - 32) + ',' + (y - 34) + ' ' + (x - 12) + ',' + (y - 30) + ' Q' + x + ',' + (y - 24) + ' ' + (x + 12) + ',' + (y - 30) + ' Q' + (x + 34) + ',' + (y - 34) + ' ' + (x + 34) + ',' + (y - 15) + ' Q' + (x + 32) + ',' + (y + 2) + ' ' + (x + 12) + ',' + (y - 2) + ' Q' + x + ',' + (y - 8) + ' ' + (x - 12) + ',' + (y - 2) + ' Q' + (x - 34) + ',' + (y + 2) + ' ' + (x - 34) + ',' + (y - 15) + ' Z', '#e0b27a', '#78350f') + P('M' + (x - 22) + ',' + (y - 22) + ' l8,3 M' + (x + 14) + ',' + (y - 12) + ' l9,-3', null, '#78350f', 2.5); }
  function greens(x, y) { return P('M' + (x - 6) + ',' + y + ' Q' + (x - 46) + ',' + (y - 30) + ' ' + (x - 30) + ',' + (y - 70) + ' Q' + (x - 14) + ',' + (y - 66) + ' ' + x + ',' + (y - 84) + ' Q' + (x + 14) + ',' + (y - 66) + ' ' + (x + 30) + ',' + (y - 70) + ' Q' + (x + 46) + ',' + (y - 30) + ' ' + (x + 6) + ',' + y + ' Z', '#4ade80', GREEN) + P('M' + x + ',' + y + ' L' + x + ',' + (y - 58) + ' M' + x + ',' + (y - 22) + ' L' + (x - 20) + ',' + (y - 48) + ' M' + x + ',' + (y - 22) + ' L' + (x + 20) + ',' + (y - 48), null, '#f0fdf4', 5); }
  function carrot(x, y) { return P('M' + (x - 5) + ',' + (y - 60) + ' L' + (x - 14) + ',' + (y - 84) + ' M' + x + ',' + (y - 60) + ' L' + x + ',' + (y - 88) + ' M' + (x + 5) + ',' + (y - 60) + ' L' + (x + 14) + ',' + (y - 84), null, GREEN, 5) + P('M' + (x - 18) + ',' + (y - 56) + ' Q' + x + ',' + (y - 68) + ' ' + (x + 18) + ',' + (y - 56) + ' L' + x + ',' + y + ' Z', '#fb923c', '#c2410c') + P('M' + (x - 10) + ',' + (y - 42) + ' l9,2 M' + (x + 2) + ',' + (y - 28) + ' l7,-2', null, '#c2410c', 2.5); }
  function orange(x, y) { return C(x, y - 28, 27, '#fdba74', '#c2410c') + P('M' + x + ',' + (y - 54) + ' Q' + (x + 8) + ',' + (y - 70) + ' ' + (x + 24) + ',' + (y - 66) + ' Q' + (x + 18) + ',' + (y - 52) + ' ' + x + ',' + (y - 54) + ' Z', '#4ade80', GREEN); }
  function windmill(x, y) { return P('M' + (x - 4) + ',' + y + ' L' + (x - 2) + ',' + (y - 78) + ' L' + (x + 2) + ',' + (y - 78) + ' L' + (x + 4) + ',' + y + ' Z', '#e2e8f0', '#475569', 2.5) + [[0, -40], [35, 20], [-35, 20]].map(function (d) { return P('M' + x + ',' + (y - 80) + ' L' + (x + d[0]) + ',' + (y - 80 + d[1]), null, '#475569', 11) + P('M' + x + ',' + (y - 80) + ' L' + (x + d[0]) + ',' + (y - 80 + d[1]), null, '#f8fafc', 6); }).join('') + C(x, y - 80, 6, '#475569'); }
  /* a closed charcoal stove with its lid, in the yard */
  function closedStove(x, y) { return P('M' + (x - 58) + ',' + (y - 62) + ' L' + (x + 58) + ',' + (y - 62) + ' L' + (x + 44) + ',' + y + ' L' + (x - 44) + ',' + y + ' Z', '#d6a67c', '#7c2d12') + P('M' + (x - 64) + ',' + (y - 64) + ' Q' + (x - 50) + ',' + (y - 104) + ' ' + x + ',' + (y - 104) + ' Q' + (x + 50) + ',' + (y - 104) + ' ' + (x + 64) + ',' + (y - 64) + ' Z', '#a8a29e', '#44403c') + P('M' + (x - 14) + ',' + (y - 108) + ' Q' + x + ',' + (y - 124) + ' ' + (x + 14) + ',' + (y - 108), null, '#44403c', 6) + R(x - 20, y - 30, 40, 18, '#7c2d12', '#431407', 3) + C(x, y - 21, 3, '#fcd9a0'); }

  /* ---------- pictures ---------- */
  var picHook = card(214, floor(182) + E(164, 180, 112, 13, '#fde68a', '#b45309') + flame(96, 178, 1.1) + flame(140, 180, 1.5) + flame(190, 180, 1.4) + flame(232, 178, 1) +
    P('M304,58 L366,82 L342,130 L292,110 Z', '#60a5fa', BLUE) + E(335, 70, 33, 9, '#bfdbfe', BLUE) + P('M308,54 Q352,8 368,78', null, '#475569', 4) + T(262, 62, '?', '', RED));
  var picWood = card(196, floor(182) + log(150, 180, 60) + log(250, 180, 60) + log(200, 166, 62) + flame(170, 152, 0.8) + flame(200, 152, 1) + flame(230, 152, 0.8) + pot(200, 98) + P('M130,102 L270,102 M136,102 L122,180 M264,102 L278,180', null, '#475569', 5) + P('M184,38 Q176,26 184,14 M214,38 Q222,26 214,14', null, '#94a3b8', 4));
  var picStates = card(214, [8, 138, 268].map(function (x) { return R(x, 8, 124, 140, '#ffffff', '#94a3b8', 12, 'fuel-card'); }).join('') + coal(50, 128, 1) + coal(92, 128, 0.9) + coal(70, 102, 1) +
    P('M170,54 L170,130 L230,130 L230,62 L214,46 L182,46 Z', '#ef4444', '#7f1d1d') + P('M182,44 L182,34 L204,34 L204,44 M216,48 L232,36', null, '#7f1d1d', 7) + P('M184,74 L216,116 M216,74 L184,116', null, '#7f1d1d', 4) +
    R(304, 52, 52, 78, '#60a5fa', BLUE, 14) + R(322, 36, 16, 14, '#475569', INK, 2) + P('M310,38 Q330,18 350,38', null, '#475569', 5) + P('M306,88 L354,88', null, BLUE, 3) +
    T(71.5, 176, 'rắn: than', 'solid: coal') + T(207, 176, 'lỏng: dầu', 'liquid: oil') + T(335.5, 176, 'khí: gas', 'gas: LPG'));
  var picFloat = card(188, P('M60,86 L176,86 L176,170 L60,170 Z', '#bae6fd') + R(60, 28, 116, 58, '#fcd34d') + P('M58,14 L58,172 L178,172 L178,14', null, '#475569', 5) + P('M226,70 L340,70 L340,170 L226,170 Z', '#bae6fd') + P('M222,14 L222,172 L342,172 L342,14', null, '#475569', 5) + log(284, 80, 34) + coal(282, 168, 0.9) +
    T(118, 50, 'dầu', 'oil') + T(118, 122, 'nước', 'water', BLUE));
  var picFossil = card(204, R(0, 0, 400, 60, '#e0f2fe', null, 14) + R(0, 52, 400, 36, '#a16207') + R(0, 88, 400, 34, '#d6a25e') + P('M0,122 L400,122 L400,148 L0,148 Z', '#292524') + P('M0,148 L400,148 L400,204 L0,204 Z', '#c08457') + P('M112,204 Q200,152 288,204 Z', '#0f172a') +
    P('M178,52 L200,8 L222,52 M187,34 L213,34', null, '#475569', 4) + P('M200,10 L200,172', null, '#cbd5e1', 5) + P('M60,52 L60,34 M60,34 Q44,30 48,16 Q62,4 74,18 Q76,32 60,34 M330,52 L330,34 M330,34 Q314,30 318,16 Q332,4 344,18 Q346,32 330,34', '#4ade80', GREEN, 3) + P('M296,72 q10,-10 20,0 q-10,10 -20,0 M100,104 q10,-10 20,0 q-10,10 -20,0', '#fef3c7', '#78350f', 2));
  var picRenew = card(200, P('M8,138 L392,138', null, '#a8a29e', 4) + sun(68, 72, 26) + windmill(200, 136) + P('M296,64 L320,64 L336,136 L290,136 Z', '#cbd5e1', '#475569') + P('M340,76 Q354,84 358,132 M326,72 Q346,72 372,132', null, '#38bdf8', 7) + T(68, 162, 'nắng', 'sunlight') + T(200, 162, 'gió', 'wind') + T(328, 162, 'nước chảy', 'water'));
  var picStaple = card(200, floor(140) + rice(80, 138) + corn(200, 138) + potato(320, 138) + T(80, 164, 'cơm', 'rice') + T(200, 164, 'ngô', 'maize') + T(320, 164, 'khoai lang', 'sweet potato'), 30);
  var picCarb = card(176, floor(158) + rice(90, 156) + arrow(154, 206, 110) + C(300, 40, 17, '#fcd9b6', INK) + P('M298,58 L288,104 M296,70 L318,86 L336,74 M294,70 L272,80 L262,64 M288,104 L312,124 L304,154 M288,104 L270,128 L244,126', null, BLUE, 9));
  var picProtein = card(200, floor(140) + fish(82, 112, 1.1) + egg(204, 138) + tofu(322, 138) + T(80, 164, 'cá', 'fish') + T(204, 164, 'trứng', 'egg') + T(322, 164, 'đậu phụ', 'tofu'), 44);
  var picLipid = card(200, floor(140) + oil(112, 138) + peanut(262, 138) + peanut(310, 116) + T(112, 164, 'dầu ăn', 'cooking oil') + T(284, 164, 'lạc', 'peanuts'), 28);
  var picVitamin = card(200, floor(140) + greens(78, 138) + carrot(200, 138) + orange(322, 138) + T(78, 164, 'rau xanh', 'greens') + T(200, 164, 'cà rốt', 'carrot') + T(322, 164, 'cam', 'orange'), 34);
  var picSpoil = card(206, floor(148) + sun(64, 50, 20) + [[128, 40], [156, 66], [116, 86]].map(function (d) { return P('M' + d[0] + ',' + (d[1] - 10) + ' q9,12 0,19 q-9,-7 0,-19 Z', '#38bdf8', '#0369a1', 2); }).join('') +
    P('M196,146 L196,84 Q182,58 210,50 L304,50 Q332,58 318,84 L318,146 Z', '#fde3b5', '#92400e', 4) + [[224, 82, 10], [240, 92, 7], [286, 116, 12], [270, 126, 7], [288, 74, 6]].map(function (c) { return C(c[0], c[1], c[2], '#86a86b', '#3f6212', 2); }).join('') +
    T(98, 172, 'nóng, ẩm', 'hot and damp') + T(258, 172, 'mốc', 'mould', GREEN));
  var picLid = card(204, R(0, 0, 400, 204, '#e0f2fe', null, 14) + P('M0,158 L400,158 L400,190 Q400,204 386,204 L14,204 Q0,204 0,190 Z', '#bbf7d0') + sun(56, 48, 18) + P('M332,176 L332,122 L344,122 L344,176 Z', '#92400e') + C(338, 100, 34, '#4ade80', GREEN) + C(312, 116, 18, '#4ade80', GREEN) + C(364, 116, 18, '#4ade80', GREEN) + closedStove(190, 182));
  var picSoup = card(204, floor(172) + pot(116, 170) + P('M66,116 Q116,98 166,116', '#fcd34d', '#92400e') + fish(112, 104, 0.6) + C(300, 84, 58, '#ffffff', '#475569', 5) + [0, 90, 180, 270].map(function (d) { var a = d * Math.PI / 180; return C(300 + 46 * Math.cos(a), 84 + 46 * Math.sin(a), 3.5, '#475569'); }).join('') + P('M300,84 L300,52', null, INK, 7) + P('M300,84 L300,44', null, RED, 4) + C(300, 84, 6, INK));
  var picSum = card(214, coal(76, 140, 1) + coal(124, 140, 0.9) + flame(76, 112, 0.7) + flame(100, 124, 0.9) + flame(124, 114, 0.7) + pot(100, 74) + P('M200,16 L200,190', null, '#cbd5e1', 4) + rice(250, 82) + greens(346, 92) + fish(252, 116, 0.8) + oil(334, 142) + T(98, 170, 'nhiên liệu', 'fuel', ORANGE) + T(300, 170, 'thức ăn', 'food', GREEN));

  KL.registerLesson({
    id: 'c6-fuels-food',
    version: 2,
    minutes: 30,
    summary: q('Vì sao không được dội nước vào xăng đang cháy, và một bữa cơm cần có những gì để đủ chất?',
      'Why must nobody pour water on burning petrol, and what does a meal need to be complete?'),

    terms: [
      { vi: 'nhiên liệu', en: 'fuel', note: q('chất cháy được và toả nhiều nhiệt, như than, củi, xăng, gas', 'something that burns and gives off much heat, such as coal, firewood, petrol, cooking gas') },
      { vi: 'nhiên liệu hoá thạch', en: 'fossil fuel', note: q('than đá, dầu mỏ, khí thiên nhiên; mất hàng triệu năm mới hình thành', 'coal, crude oil, natural gas; they took millions of years to form') },
      { vi: 'lương thực', en: 'staple food', note: q('thức ăn chứa nhiều tinh bột, như gạo, ngô, khoai, sắn', 'food rich in starch, such as rice, maize, sweet potato, cassava') },
      { vi: 'thực phẩm', en: 'other foods', note: q('thịt, cá, trứng, đậu, rau, quả, dầu ăn... dùng để làm món ăn', 'meat, fish, eggs, beans, vegetables, fruit, oil... used to make dishes') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Một số nhiên liệu', en: 'Some fuels' }, url: 'https://www.youtube.com/watch?v=W33ZNNqO4O8' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Lương thực, thực phẩm', en: 'Staple foods and foods' }, url: 'https://www.youtube.com/watch?v=gCTXxWM3Mkg' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Các nhóm chất dinh dưỡng', en: 'Nutrient groups' }, url: 'https://www.youtube.com/watch?v=ypBym7Vf2iQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Fossil fuels vs renewable energy kids (tiếng Anh)', 'Fossil fuels vs renewable energy (English)'), url: search('fossil fuels and renewable energy for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Five nutrient groups balanced diet kids (tiếng Anh)', 'Five nutrient groups balanced diet (English)'), url: search('nutrients carbohydrates proteins fats vitamins minerals kids') }
    ],

    steps: {
      hook: {
        scenario: q('Một vũng xăng đổ trên sân bốc cháy. Có người xách xô nước định chạy tới dội.', 'A pool of spilt petrol is burning in a yard. Someone picks up a bucket of water and is about to throw it.'),
        figure: { svg: picHook, alt: q('Vũng xăng đang cháy trên sân, bên cạnh là xô nước nghiêng và dấu hỏi.', 'A burning pool of petrol in a yard, with a tilted bucket of water and a question mark.') },
        text: q('Nước vẫn dập được đám giấy cháy. Con nghĩ xem với xăng thì có giống vậy không.', 'Water does put out burning paper. Think about whether petrol is the same.'),
        prompt: q('Nếu dội xô nước ấy vào, chuyện gì dễ xảy ra nhất?', 'If that bucket of water is thrown on, what is most likely to happen?'),
        options: [
          { text: q('Nước lạnh làm xăng nguội đi, lửa tắt', 'The cold water cools it, the fire dies') },
          { text: q('Xăng nổi trên nước, lửa lan rộng ra', 'Petrol floats on water, the fire spreads') },
          { text: q('Xăng tan vào nước, không cháy nữa', 'Petrol dissolves and stops burning') }
        ],
        answer: 1,
        reveal: q('Xăng nhẹ hơn nước và không tan trong nước. Nước chảy tới đâu, xăng cháy trôi theo tới đó. Gặp cháy xăng, con chạy ra xa, gọi người lớn và gọi số cứu hoả.',
          'Petrol is lighter than water and does not dissolve in it, so the burning petrol rides wherever the water runs. If you see a petrol fire, run well away, call a grown-up and ring the fire service.')
      },

      explore: {
        intro: q('Con chọn một mức cửa gió của bếp than, đoán bếp cháy thế nào, rồi chọn việc người lớn nên làm với cửa gió.', 'Pick a vent setting on the coal stove, predict how it burns, then choose what the grown-up should do with the vent.'),
        widget: 'c6-fuels-food/coal-stove',
        tasks: [
          { id: 'test-low', auto: true, text: q('Mức cửa gió nhỏ: làm đúng cả hai bước ngay lần đầu.', 'Small vent: get both steps right on the first try.') },
          { id: 'test-good', auto: true, text: q('Mức cửa gió vừa: làm đúng cả hai bước ngay lần đầu.', 'Medium vent: get both steps right on the first try.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiên liệu quanh ta', 'Fuels around us'),
            items: [
              { svg: picWood, alt: q('Nồi nước đun trên bếp củi ngoài trời.', 'A pot heating over a wood fire outdoors.'), text: q('Củi cháy và toả nhiều nhiệt, nên củi là một nhiên liệu.', 'Firewood burns and gives off much heat, so it is a fuel.') },
              { svg: picStates, alt: q('Ba thẻ: than ở thể rắn, can dầu ở thể lỏng, bình gas ở thể khí.', 'Three cards: solid coal, a can of liquid oil and a gas cylinder.'), text: q('Nhiên liệu có thể ở thể rắn, thể lỏng hoặc thể khí.', 'A fuel can be a solid, a liquid or a gas.') },
              { svg: picFloat, alt: q('Bình trái có lớp dầu nằm trên nước. Bình phải có củi nổi, than đá chìm.', 'Left: a layer of oil on water. Right: a log floats and coal sinks.'), text: q('Dầu và củi nổi trên nước, còn than đá thì chìm.', 'Oil and firewood float on water, while coal sinks.') },
              { svg: picFossil, alt: q('Lớp than và túi dầu nằm sâu dưới đất, một giàn khoan phía trên.', 'A coal layer and a pocket of oil deep underground, with a drilling rig above.'), text: q('Than đá, dầu mỏ, khí thiên nhiên mất hàng triệu năm mới hình thành, dùng mãi sẽ cạn.', 'Coal, crude oil and natural gas took millions of years to form, so they can run out.') },
              { svg: picRenew, alt: q('Mặt trời, cối gió và đập nước.', 'The sun, a wind turbine and a dam.'), text: q('Nắng, gió và nước chảy luôn được bù lại, nên gọi là nguồn năng lượng tái tạo.', 'Sunlight, wind and moving water keep being refilled, so they are called renewable energy sources.') }
            ]
          },
          {
            type: 'chain',
            title: q('Năm nhóm chất trong thức ăn', 'Five nutrient groups in food'),
            items: [
              { svg: picStaple, alt: q('Bát cơm, bắp ngô và củ khoai lang.', 'A bowl of rice, a cob of maize and a sweet potato.'), text: q('Gạo, ngô, khoai, sắn là lương thực, chứa nhiều tinh bột.', 'Rice, maize, sweet potato and cassava are staple foods, rich in starch.') },
              { svg: picCarb, alt: q('Bát cơm và một bạn đang chạy.', 'A bowl of rice and a child running.'), text: q('Tinh bột và đường thuộc nhóm carbohydrate, cho con năng lượng để hoạt động.', 'Starch and sugar are carbohydrates; they give you energy to be active.') },
              { svg: picProtein, alt: q('Con cá, quả trứng và miếng đậu phụ.', 'A fish, an egg and a block of tofu.'), text: q('Cá, trứng, thịt, đậu giàu protein, giúp cơ thể lớn lên.', 'Fish, eggs, meat and beans are rich in protein, which helps the body grow.') },
              { svg: picLipid, alt: q('Chai dầu ăn và mấy củ lạc.', 'A bottle of cooking oil and some peanuts.'), text: q('Dầu ăn, mỡ, lạc giàu lipid, là nguồn năng lượng cơ thể cất giữ được.', 'Cooking oil, fat and peanuts are rich in lipids, energy that the body can store.') },
              { svg: picVitamin, alt: q('Rau xanh, cà rốt và quả cam.', 'Greens, a carrot and an orange.'), text: q('Rau và quả cho vitamin và chất khoáng: cần rất ít nhưng không thể thiếu.', 'Vegetables and fruit give vitamins and minerals: you need only a little, but you do need them.') },
              { svg: picSpoil, alt: q('Trời nắng, hơi nước, và lát bánh mì có đốm mốc.', 'Hot sun, drops of water and a slice of bread with mould.'), text: q('Nơi nóng ẩm làm thức ăn nhanh hỏng, vì nấm mốc và vi khuẩn lớn nhanh.', 'Warm, damp places spoil food fast, because mould and bacteria grow quickly there.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Than đang cháy hay còn âm ỉ đều sinh khí carbon monoxide: không màu, không mùi, có thể gây chết người. Không bao giờ để bếp than trong nhà hay phòng kín. Con không tự nhóm bếp.', 'Burning or glowing charcoal gives off carbon monoxide: no colour, no smell, and it can kill. Never keep a charcoal stove in a house or closed room. Never light one yourself.') },
          {
            type: 'check',
            question: {
              id: 'c6ff-w1', type: 'mcq', kind: 'explain',
              prompt: q('Ba nhà máy làm ra lượng điện như nhau. Nhiên liệu càng lẫn nhiều tạp chất thì khói càng nhiều bụi. Nhà máy đốt gì cần bộ lọc bụi mạnh nhất?', 'Three power plants make the same amount of electricity. The more impurities in a fuel, the dustier its smoke. Which plant needs the strongest dust filter?'),
              options: [
                { text: q('Than đá', 'Coal'), correct: true, feedback: q('Than đá đào từ lòng đất lên, lẫn nhiều tạp chất và để lại nhiều tro.', 'Coal is dug from the ground with many impurities and leaves a lot of ash.') },
                { text: q('Dầu diesel', 'Diesel oil'), feedback: q('Dầu này đã được nhà máy lọc bớt tạp chất. Con so với thứ còn nguyên như lúc đào.', 'A refinery has already cleaned this oil. Compare it with the one used just as it is dug up.') },
                { text: q('Khí thiên nhiên', 'Natural gas'), feedback: q('Con nhớ bếp gas: cháy xong có để lại tro không?', 'Think of a gas cooker: does it leave any ash?') }
              ],
              explain: q('Cùng một lượng điện, đốt than thải nhiều bụi và khí bẩn hơn dầu và khí. Vì thế nhiều nơi đang giảm dần than.', 'For the same electricity, coal gives more dust and dirty gases than oil or natural gas. That is why many places are cutting down on coal.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'c6ff-w2', type: 'mcq', kind: 'explain',
              prompt: q('Bữa trưa của Bin có cơm trắng và rau muống xào dầu. Bữa này đang thiếu thức ăn giàu nhóm chất nào nhất?', 'Bin’s lunch is plain rice and water spinach fried in oil. Which nutrient group is this meal shortest of?'),
              options: [
                { text: q('Protein', 'Protein'), correct: true, feedback: q('Cơm và rau có rất ít protein. Thêm cá, trứng hoặc đậu phụ là hợp.', 'Rice and greens have very little protein. Fish, egg or tofu would fit well.') },
                { text: q('Lipid', 'Lipids'), feedback: q('Con xem lại món rau được nấu bằng cách nào.', 'Look again at how the greens were cooked.') },
                { text: q('Vitamin', 'Vitamins'), feedback: q('Trong bữa có một đĩa màu xanh đấy.', 'There is one green dish in this meal.') }
              ],
              explain: q('Con xếp từng món vào nhóm chất, nhóm nào còn trống thì thêm món cho nhóm đó.', 'Put each dish into its group; if a group stays empty, add a dish for it.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSum, alt: q('Bên trái: than cháy đun nồi nước. Bên phải: cơm, rau, cá và dầu ăn.', 'Left: coal burning under a pot. Right: rice, greens, fish and oil.') },
        keyPoints: [
          { svg: picStates, alt: q('Ba thể của nhiên liệu.', 'Fuels in three states.'), text: q('Nhiên liệu cháy toả nhiều nhiệt; bếp than luôn để ngoài trời.', 'Fuels give off much heat; charcoal stoves stay outdoors.') },
          { svg: picRenew, alt: q('Nắng, gió, nước chảy.', 'Sunlight, wind, moving water.'), text: q('Tiết kiệm nhiên liệu hoá thạch, dùng thêm nắng và gió.', 'Save fossil fuels and use more sun and wind.') },
          { svg: picVitamin, alt: q('Rau, cà rốt, cam.', 'Greens, carrot, orange.'), text: q('Ăn đủ năm nhóm chất và cất thức ăn đúng cách.', 'Eat all five nutrient groups and store food properly.') }
        ],
        links: [
          { lesson: 'c6-oxygen-air', note: q('Ở bài Oxygen và không khí, con đã biết lửa cần oxygen. Cửa gió của bếp than chính là chỗ cho oxygen vào.', 'In Oxygen and Air you saw that fire needs oxygen. The vent of a coal stove is where it gets in.') },
          { lesson: 'c6-materials', note: q('Dầu mỏ là nhiên liệu, và cũng là nguyên liệu để làm nhựa.', 'Crude oil is a fuel, and also a raw material for plastic.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c6ff-p1', type: 'mcq', kind: 'explain',
            prompt: q('Đứng cách cây xăng vài mét, con vẫn thoáng thấy mùi. Vì sao ở chỗ con đứng cũng bị cấm bật lửa?', 'A few metres from a petrol pump you still catch the smell. Why is lighting a flame banned where you stand too?'),
            options: [
              { text: q('Hơi xăng lan tới đó và có thể bắt lửa', 'Petrol vapour drifts there and can catch fire'), correct: true, feedback: q('Có mùi nghĩa là hơi xăng đã tới nơi. Con đi ra xa, đừng hít hay ngửi thử.', 'A smell means the vapour has arrived. Move away; never sniff it on purpose.') },
              { text: q('Khói bật lửa làm bẩn xăng trong bể chứa', 'Lighter smoke dirties the petrol in the tank'), feedback: q('Bể chứa đậy kín nằm dưới đất. Con chú ý thứ đang có trong không khí.', 'The tank is closed and underground. Think of what is already in the air.') },
              { text: q('Lửa làm xăng ở vòi bơm đông đặc lại ngay', 'The flame makes petrol in the pump turn solid'), feedback: q('Nóng lên thì chất lỏng có đông lại không?', 'Does a liquid turn solid when it is heated?') },
              { text: q('Mùi xăng làm ngọn lửa tắt nên tốn bật lửa', 'The smell puts the flame out and wastes lighters'), feedback: q('Xăng là nhiên liệu. Con nghĩ xem nhiên liệu gặp lửa thì sao.', 'Petrol is a fuel. What does a fuel do when it meets a flame?') }
            ],
            explain: q('Xăng bay hơi rất nhanh, hơi xăng không nhìn thấy được. Thứ bắt lửa trước tiên chính là hơi ấy.', 'Petrol evaporates very fast, and the vapour cannot be seen. It is the vapour that catches fire first.')
          },
          {
            id: 'c6ff-p2', type: 'mcq', kind: 'connect',
            figure: { svg: picLid, alt: q('Bếp than ngoài sân đã đậy nắp và đóng cửa gió.', 'A charcoal stove in the yard with its lid on and vent shut.') },
            prompt: q('Bác Tư đậy nắp, đóng cửa gió để tắt bếp than ngoài sân. Mười phút sau bác mở ra xem thì than lại đỏ rực. Vì sao?', 'Uncle Tu shuts the lid and vent to put out a charcoal stove in the yard. Ten minutes later he opens it to check, and the coals glow red again. Why?'),
            options: [
              { text: q('Than vẫn còn nóng, nay lại gặp oxygen', 'The coals are still hot and now meet oxygen'), correct: true, feedback: q('Đậy kín thì thiếu oxygen nên lửa lịm đi, nhưng than chưa nguội.', 'Shut in, the fire faded for lack of oxygen, but the coals had not cooled.') },
              { text: q('Than tự sinh ra oxygen khi bị đậy kín', 'The coals make their own oxygen when shut in'), feedback: q('Nếu vậy thì lúc đậy kín than đã phải cháy mạnh hơn.', 'Then they would have burnt harder while the lid was on.') },
              { text: q('Nắp bếp nóng quá nên đốt cháy lại than', 'The lid got so hot that it lit the coals again'), feedback: q('Nắp đã được nhấc ra rồi. Con xem lúc mở nắp có thứ gì ùa vào.', 'The lid has been lifted off. What rushes in when it opens?') },
              { text: q('Than đã nguội hẳn, ánh nắng làm nó đỏ', 'The coals were cold; sunlight makes them red'), feedback: q('Viên than nguội để ngoài nắng có tự cháy không?', 'Does cold charcoal light itself in the sun?') }
            ],
            explain: q('Than đậy kín còn nóng nhiều giờ và vẫn sinh khí độc. Cứ để bếp ngoài trời, đậy kín đến khi nguội hẳn.', 'Covered coals stay hot for many hours and still give off poisonous gas. Leave the stove outdoors, shut, until it is quite cold.')
          },
          {
            id: 'c6ff-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Lan xếp gạo, ngô, sắn, thịt lợn vào cột Lương thực, vì “món nào ăn cũng no”. Cần sửa thế nào?', 'Lan puts rice, maize, cassava and pork under Staple foods, because “they all fill you up”. How should this be fixed?'),
            options: [
              { text: q('Bỏ thịt lợn, vì cột này cần nhiều tinh bột', 'Take out the pork: this column needs starch'), correct: true, feedback: q('Thịt lợn giàu protein và lipid, gần như không có tinh bột.', 'Pork is rich in protein and lipids and has almost no starch.') },
              { text: q('Bỏ sắn, vì sắn là củ mọc ở dưới đất', 'Take out the cassava: it grows underground'), feedback: q('Khoai cũng mọc dưới đất. Con xét chất ở trong củ, đừng xét chỗ mọc.', 'So do sweet potatoes. Look at what is inside, not where it grows.') },
              { text: q('Bỏ ngô, vì ngô hay được nấu thành canh', 'Take out the maize: it is often made into soup'), feedback: q('Cách nấu không đổi được chất có nhiều trong hạt ngô.', 'Cooking it another way does not change what the grain is rich in.') },
              { text: q('Giữ cả bốn, vì món nào cũng cho năng lượng', 'Keep all four: each one gives us energy'), feedback: q('Dầu ăn cũng cho năng lượng. Vậy dầu ăn có phải lương thực không?', 'Cooking oil gives energy too. Does that make it a staple food?') }
            ],
            explain: q('“Ăn no” không phải dấu hiệu để xếp nhóm. Lương thực là thức ăn chứa nhiều tinh bột.', '“It fills you up” is not the test. Staple foods are the ones rich in starch.')
          },
          {
            id: 'c6ff-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Luộc cà rốt, nước hầu như không đổi màu; đem xào thì dầu ngả màu cam. Chất cam ấy giúp cơ thể tạo vitamin A. Chỉ ăn cà rốt luộc với cơm trắng thì sao?', 'Boiled carrots hardly colour the water. Fried carrots turn the oil orange. That orange substance helps the body make vitamin A. What if you eat boiled carrots with plain rice only?'),
            options: [
              { text: q('Cơ thể lấy được ít chất màu cam hơn', 'The body takes in less of the orange substance'), correct: true, feedback: q('Chất này tan trong dầu mỡ. Bữa ăn không có dầu mỡ thì khó hấp thụ.', 'It dissolves in fat. Without fat in the meal it is hard to absorb.') },
              { text: q('Cơ thể lấy được nhiều chất màu cam hơn', 'The body takes in more of the orange substance'), feedback: q('Con so nước luộc với dầu xào: chất ấy đi vào đâu dễ hơn?', 'Compare the water and the oil: which one does it move into more easily?') },
              { text: q('Cơm trắng thay được việc của dầu ăn', 'Plain rice does the same job as the oil'), feedback: q('Cơm giàu tinh bột. Con xem nó có giống dầu ăn không.', 'Rice is rich in starch. Is that like cooking oil?') },
              { text: q('Chất màu cam mất hết theo nước luộc', 'All the orange substance goes off in the water'), feedback: q('Nếu vậy thì nước luộc phải có màu gì?', 'Then what colour would the water be?') }
            ],
            explain: q('Bữa ăn chỉ cần một ít dầu, mỡ, lạc hay vừng là đủ. Không cần món nào cũng chiên xào.', 'A little oil, fat, peanut or sesame in the meal is enough. There is no need to fry everything.')
          },
          {
            id: 'c6ff-p5', type: 'mcq', kind: 'explain',
            prompt: q('Mâm cơm đã có cơm, cá kho và trứng rán. Nhà chỉ nấu thêm được một món. Món nào giúp bữa ăn đủ nhóm chất hơn cả?', 'The table already has rice, braised fish and fried egg. There is time for one more dish. Which one makes the meal most complete?'),
            options: [
              { text: q('Canh rau cải', 'Mustard-green soup'), correct: true, feedback: q('Món này thêm vitamin và chất khoáng, hai nhóm mà bữa ăn còn ít.', 'It adds vitamins and minerals, the two groups this meal is short of.') },
              { text: q('Đậu phụ rán', 'Crispy fried tofu'), feedback: q('Món ngon, nhưng con xem nhóm chất của nó đã có trong cá chưa.', 'Tasty, but check whether the fish already covers its group.') },
              { text: q('Khoai lang luộc', 'Boiled sweet potato'), feedback: q('Con xem nó giống món nào trên mâm nhất.', 'Which dish on the table is it most like?') },
              { text: q('Thịt lợn quay', 'Crispy roast pork'), feedback: q('Trên mâm đã có hai món giàu protein rồi.', 'Two dishes on the table are already rich in protein.') }
            ],
            explain: q('Thêm món cho nhóm còn thiếu thì tốt hơn là thêm món của nhóm đã có.', 'It is better to fill a missing group than to add more of one you have.')
          },
          {
            id: 'c6ff-p6', type: 'mcq', kind: 'predict',
            prompt: q('Xương cần calcium. Nhà Minh không quen uống sữa, nhưng hay ăn cá nhỏ kho nhừ cả xương và rau cải. Dự đoán nào hợp lí?', 'Bones need calcium. Minh’s family does not drink milk, but often eats small fish stewed soft, bones and all, and mustard greens. Which prediction makes sense?'),
            options: [
              { text: q('Bữa ăn của nhà Minh vẫn có nguồn calcium', 'Minh’s meals still have sources of calcium'), correct: true, feedback: q('Xương cá mềm và rau cải đều có calcium.', 'Soft fish bones and mustard greens both contain calcium.') },
              { text: q('Không uống sữa thì không có chút calcium', 'Without milk, there is no calcium at all'), feedback: q('Sữa là một nguồn tốt, nhưng con xem xương cá làm từ gì.', 'Milk is one good source, but think of what fish bones are made of.') },
              { text: q('Ăn cơm nhiều hơn là thay được calcium', 'Eating more rice can replace the calcium'), feedback: q('Cơm chủ yếu cho nhóm chất nào? Con xem lại bát cơm trong bài.', 'Which group does rice mainly give? Look back at the bowl in the lesson.') },
              { text: q('Cơ thể tự làm ra calcium khi bị thiếu', 'The body makes calcium when it runs short'), feedback: q('Chất khoáng phải đến từ đồ ăn, thức uống.', 'Minerals have to come from food and drink.') }
            ],
            explain: q('Mỗi nhà có thói quen ăn khác nhau, một chất thường có ở nhiều món. Nếu lo thiếu chất, nhà mình hỏi bác sĩ.', 'Families eat in different ways, and one nutrient is often found in many dishes. If you worry about a lack, ask a doctor.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng bài học cho gian bếp và mâm cơm nhà mình.', 'Use the lesson in your own kitchen and at your own table.'),
        figure: { svg: picSoup, alt: q('Nồi canh cá và chiếc đồng hồ chỉ 12 giờ.', 'A pot of fish soup and a clock showing 12 o’clock.') },
        mission: q('Ghi lại các món của một bữa cơm nhà con. Cạnh mỗi món, ghi nhóm chất món đó có nhiều nhất. Nhóm nào còn trống thì con đề xuất một món cho bữa sau.', 'Write down the dishes of one family meal. Next to each, write the nutrient group it is richest in. If a group is empty, suggest a dish for the next meal.'),
        questions: [
          {
            id: 'c6ff-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picSoup, alt: q('Nồi canh cá và chiếc đồng hồ chỉ 12 giờ.', 'A pot of fish soup and a clock showing 12 o’clock.') },
            prompt: q('Nồi canh cá nấu xong lúc 12 giờ trưa hè. Nhà con muốn để dành một nửa cho bữa tối lúc 18 giờ. Cách nào an toàn nhất?', 'Fish soup is ready at 12:00 on a summer day. Your family wants to keep half for dinner at 18:00. Which way is safest?'),
            options: [
              { text: q('Múc ra hộp, cất tủ lạnh trước 13 giờ', 'Put it in a box and in the fridge by 13:00'), correct: true, feedback: q('Cất lạnh sớm thì vi khuẩn khó kịp lớn. Tối đun sôi lại rồi ăn.', 'Chilled early, bacteria have little time to grow. Boil it again before dinner.') },
              { text: q('Để cả nồi trên bếp, 18 giờ thì đun sôi lại', 'Leave the pot out and boil it again at 18:00'), feedback: q('Đun lại diệt được vi khuẩn, nhưng có chất độc chúng để lại mà đun không hết.', 'Boiling kills bacteria, but some poisons they leave behind stay in the soup.') },
              { text: q('Đậy vung thật kín, để chỗ mát đến 18 giờ', 'Cover it tightly in a cool spot until 18:00'), feedback: q('Vung ngăn được ruồi. Con nghĩ xem chỗ mát ngày hè có đủ lạnh không.', 'A lid keeps flies off. Is a cool spot in summer really cold enough?') },
              { text: q('Cho thêm muối, để trên bàn đến 18 giờ', 'Add more salt and leave it out until 18:00'), feedback: q('Canh mặn thêm một chút chưa đủ để giữ được đồ ăn.', 'Making soup a little saltier is not enough to keep it.') }
            ],
            explain: q('Thức ăn chín không nên để ngoài quá 2 giờ, trời nóng thì càng phải cất sớm. Lạc hay gạo đã mốc thì bỏ đi, rang nấu lại không hết độc.', 'Cooked food should not stay out for more than 2 hours, less on hot days. Throw away mouldy peanuts or rice: cooking does not remove the poison.')
          },
          {
            id: 'c6ff-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Bốn người lớn dùng bếp gas theo bốn cách. Cách nào vừa đỡ tốn gas vừa an toàn?', 'Four grown-ups use a gas cooker in four ways. Which way both saves gas and is safe?'),
            options: [
              { text: q('Để lửa vừa đáy nồi, mở cửa sổ, nấu xong khoá van', 'Flame fits the pot, window open, valve shut after'), correct: true, feedback: q('Nhiệt vào nồi nhiều hơn, bếp thoáng, và gas không rò ra khi không nấu.', 'More heat goes into the pot, the kitchen is airy, and no gas leaks when nobody cooks.') },
              { text: q('Để lửa trùm thành nồi, mở cửa sổ, nấu xong khoá van', 'Flame up the pot sides, window open, valve shut after'), feedback: q('Con xem phần lửa ở ngoài thành nồi đang làm nóng thứ gì.', 'What is the part of the flame outside the pot heating?') },
              { text: q('Để lửa vừa đáy nồi, đóng kín cửa, nấu xong khoá van', 'Flame fits the pot, window closed, valve shut after'), feedback: q('Lửa cháy cần oxygen. Con nghĩ xem phòng kín thì sẽ thiếu gì.', 'A flame needs oxygen. What will a closed room run short of?') },
              { text: q('Để lửa vừa đáy nồi, mở cửa sổ, van luôn để mở', 'Flame fits the pot, window open, valve always on'), feedback: q('Nếu ống dẫn bị nứt lúc cả nhà ngủ thì sao?', 'What if the hose cracks while everyone is asleep?') }
            ],
            explain: q('Ngửi thấy mùi gas lạ, con không bật tắt đèn hay quạt. Con ra ngoài và gọi người lớn ngay.', 'If you notice a smell of gas, do not touch any switch. Go outside and call a grown-up at once.')
          },
          {
            id: 'c6ff-a3', type: 'open', kind: 'real-world',
            prompt: q('Kể tên một nhiên liệu hoá thạch nhà con đang dùng và việc dùng nó. Nhà con có thể đổi một thói quen nào để dùng ít đi? Vì sao nên làm vậy?', 'Name one fossil fuel your home uses and what for. Which habit could you change to use less of it? Why is that worth doing?'),
            points: [
              q('Nêu đúng một nhiên liệu hoá thạch và việc dùng nó', 'Names a fossil fuel and what it is used for'),
              q('Đề xuất một thay đổi nhà mình làm được', 'Suggests a change the family can really make'),
              q('Nêu lí do: nhiên liệu sẽ cạn, hoặc khói làm bẩn không khí', 'Gives a reason: the fuel can run out, or its smoke dirties the air')
            ],
            model: q('Nhà mình dùng xăng cho xe máy. Quãng đường gần như ra chợ thì đi bộ hoặc đi xe đạp. Như vậy đỡ khói xe, và dầu mỏ dùng được lâu hơn vì nó mất hàng triệu năm mới có.',
              'We use petrol for the motorbike. For short trips, such as to the market, we can walk or cycle. That means less exhaust, and crude oil lasts longer, as it took millions of years to form.'),
            explain: q('Điện cũng có thể đến từ than đá, nên tắt đèn, tắt quạt khi ra khỏi phòng cũng là tiết kiệm nhiên liệu.', 'Electricity may come from coal too, so switching off lights and fans also saves fuel.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-ff-fuel', front: q('Nhiên liệu là gì? Kể ba ví dụ ở ba thể khác nhau.', 'What is a fuel? Give three examples in three different states.'), back: q('Chất cháy được và toả nhiều nhiệt. Ví dụ: than (rắn), dầu hoả (lỏng), khí gas (khí).', 'Something that burns and gives off much heat. For example: coal (solid), kerosene (liquid), cooking gas (gas).'), figure: { svg: picStates, alt: q('Ba thể của nhiên liệu.', 'Fuels in three states.') } },
          { id: 'r-ff-water', front: q('Vì sao không dội nước vào xăng, dầu đang cháy?', 'Why should nobody pour water on burning petrol or oil?'), back: q('Xăng, dầu nổi trên nước nên lửa lan rộng hơn. Con chạy ra xa, gọi người lớn và số cứu hoả.', 'Petrol and oil float on water, so the fire spreads. Run away, call a grown-up and the fire service.'), figure: { svg: picFloat, alt: q('Dầu nổi trên nước.', 'Oil floating on water.') } },
          { id: 'r-ff-renew', front: q('Kể hai nguồn năng lượng tái tạo.', 'Name two renewable energy sources.'), back: q('Ví dụ: nắng và gió. Dòng nước chảy cũng là nguồn tái tạo.', 'For example: sunlight and wind. Moving water is one too.'), figure: { svg: picRenew, alt: q('Nắng, gió, nước chảy.', 'Sunlight, wind, moving water.') } },
          { id: 'r-ff-nutr', front: q('Kể năm nhóm chất dinh dưỡng trong thức ăn.', 'Name the five nutrient groups in food.'), back: q('Carbohydrate, protein, lipid, vitamin và chất khoáng.', 'Carbohydrates, proteins, lipids, vitamins and minerals.'), figure: { svg: picProtein, alt: q('Cá, trứng, đậu phụ.', 'Fish, egg, tofu.') } },
          { id: 'r-ff-store', front: q('Lạc đã mốc, rang kĩ lên thì ăn được không?', 'Peanuts have gone mouldy. Can you eat them if they are well roasted?'), back: q('Không. Rang nấu lại không hết chất độc của nấm mốc, phải bỏ đi.', 'No. Roasting does not remove the mould poison, so throw them away.'), figure: { svg: picSpoil, alt: q('Nơi nóng ẩm và đốm mốc.', 'Hot, damp air and mould spots.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
