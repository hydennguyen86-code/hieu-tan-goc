/* Lesson: c9-polymers, v2. Sources read 2026-12-25:
 * - European Environment Agency, Biodegradable and compostable plastics (bio-based is not the same as biodegradable; industrial composting; an impurity in recycling):
 *   https://www.eea.europa.eu/en/analysis/publications/biodegradable-and-compostable-plastics-challenges-and-opportunities
 * Read only as search abstracts:
 * - ASTM D7611, resin identification codes (they name the resin; they are not a recycling claim): https://store.astm.org/d7611_d7611m-10.html
 * - Chamas et al., ACS Sustain. Chem. Eng. 2020 (lifetimes of plastics are extrapolated and very uncertain): https://escholarship.org/uc/item/1sh070qz
 * - Napper and Thompson, Environ. Sci. Technol. 2019 (no bag type reliably broke down in 3 years in sea, soil and air): https://pearl.plymouth.ac.uk/bms-research/1210
 * - US EPA, backyard burning (smoke, dioxins; PVC gives hydrogen chloride): https://archive.epa.gov/epawaste/nonhaz/municipal/web/html/health.html
 * - USDA FSIS, Cooking with microwave ovens (use only containers labelled for it; take-out tubs can warp or melt):
 *   https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/cooking-microwave-ovens
 * - Canadian Conservation Institute, Notes 15/1 and 15/7 (light, oxygen, heat and motor oil damage rubber):
 *   https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-rubber-plastic.html
 * - US patent 7425584 (vulcanised rubber cannot be fused and reshaped): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7425584
 * - Wikipedia, Renewable polyethylene (PE from sugar cane is the same PE and does not biodegrade): https://en.wikipedia.org/wiki/Renewable_polyethylene
 * - CAMEO (Museum of Fine Arts, Boston), Nylon 6 (melts at about 210-220 °C): https://cameo.mfa.org/wiki/Nylon_6 ; care symbols: ISO 3758
 * - Densities PP 0.905, PET 1.38 g/mL (PP floats, PET sinks): https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9067214
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', VIOLET = '#5b21b6', AMBER = '#92400e', SKY = '#0369a1', GREY = '#475569';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function box(x, y, w, h, fill, line, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
  function path(d, fill, line, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (line || '#334155') + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function round(cx, cy, r, fill, line) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }

  /* ---------- structural formulas: carbons 44 apart, y = baseline of the carbon letters. Every C has four bonds. ---------- */
  function bond(x1, y1, x2, y2, link) { return '<line class="' + (link ? 'bond link' : 'bond') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (link ? '#dc2626' : '#334155') + '" stroke-width="' + (link ? 5 : 3) + '"/>'; }
  function letter(x, y, s, fill) { return same(x, y, s, fill, 21); }
  /** one two-carbon unit at x; side = what hangs under the second carbon: H, CH₃ or Cl */
  function unit(x, y, side, twice) {
    var m = y - 7;
    return (twice ? bond(x + 14, m - 4, x + 30, m - 4) + bond(x + 14, m + 4, x + 30, m + 4) : bond(x + 14, m, x + 30, m)) +
      [x, x + 44].map(function (c, i) {
        var low = i ? side : 'H';
        return letter(c, y, 'C') + bond(c, y - 20, c, y - 38) + letter(c, y - 44, 'H', GREY) + bond(c, y + 6, c, y + 25) + letter(c + (low === 'CH₃' ? 10 : 0), y + 44, low, low === 'H' ? GREY : '#7e22ce');
      }).join('');
  }
  function loose(n, y, side) { var s = '', x0 = 200 - (n * 44 + (n - 1) * 62) / 2; for (var i = 0; i < n; i++) s += unit(x0 + 106 * i, y, side, true); return s; }
  function joined(n, y, side) {
    var x0 = 200 - (2 * n - 1) * 22, s = '';
    for (var i = 0; i < n; i++) s += unit(x0 + 88 * i, y, side) + bond(x0 + 88 * i - 14, y - 7, x0 + 88 * i - 30, y - 7, true);
    return s + bond(x0 + 88 * n - 30, y - 7, x0 + 88 * n - 14, y - 7, true);
  }
  function beads(list, fill) { return list.map(function (p) { return '<circle class="bead" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7" fill="' + (fill || '#5eead4') + '" stroke="#0f766e" stroke-width="2.5"/>'; }).join(''); }
  function strand(list, line, w) { return '<polyline points="' + list.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="none" stroke="' + (line || '#0f766e') + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function beadRow(x0, y, n) { var p = Array.from({ length: n }, function (_, i) { return [x0 + 20 * i, y]; }); return strand(p) + beads(p); }

  /* ---------- small things ---------- */
  function bag(x, y, k, fill) { function X(a) { return (x + a * k).toFixed(1); } function Y(b) { return (y + b * k).toFixed(1); } return path('M' + X(-30) + ',' + Y(-14) + ' V' + Y(-44) + ' H' + X(-16) + ' V' + Y(-20) + ' H' + X(16) + ' V' + Y(-44) + ' H' + X(30) + ' V' + Y(-14) + ' L' + X(36) + ',' + Y(44) + ' H' + X(-36) + ' Z', fill || '#bae6fd', SKY); }
  function flame(x, y, k) { return path('M' + x + ',' + (y - 26 * k) + ' Q' + (x + 24 * k) + ',' + (y + 10 * k) + ' ' + x + ',' + (y + 26 * k) + ' Q' + (x - 24 * k) + ',' + (y + 10 * k) + ' ' + x + ',' + (y - 26 * k) + ' Z', '#fdba74', '#ea580c'); }
  function cocoon(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="36" ry="22" fill="#fefce8" stroke="#a16207" stroke-width="3"/>' + path('M' + (x - 22) + ',' + (y - 4) + ' Q' + x + ',' + (y - 18) + ' ' + (x + 22) + ',' + (y - 4) + ' M' + (x - 24) + ',' + (y + 6) + ' Q' + x + ',' + (y - 8) + ' ' + (x + 24) + ',' + (y + 7), '', '#ca8a04', 2.5); }
  function cotton(x, y) { return path('M' + x + ',' + (y + 14) + ' V' + (y + 40), '', '#78350f', 5) + [[-15, 6], [15, 6], [-9, -10], [9, -10], [0, 3]].map(function (p) { return round(x + p[0], y + p[1], 14, '#ffffff', '#94a3b8'); }).join(''); }
  function gas(x, y) { return [[-52, -30], [-14, -46], [32, -34], [44, 4], [12, 0], [-40, 12], [-8, 40], [40, 42]].map(function (p) { return '<ellipse cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="11" ry="6" fill="#5eead4" stroke="#0f766e" stroke-width="2.5"/>'; }).join(''); }
  function bottle(x, y) { return path('M' + (x - 9) + ',' + (y - 44) + ' H' + (x + 9) + ' V' + (y - 28) + ' Q' + (x + 22) + ',' + (y - 20) + ' ' + (x + 22) + ',' + (y - 6) + ' V' + (y + 40) + ' H' + (x - 22) + ' V' + (y - 6) + ' Q' + (x - 22) + ',' + (y - 20) + ' ' + (x - 9) + ',' + (y - 28) + ' Z', '#e0f2fe', SKY); }

  /* ---------- pictures ---------- */
  var picHook = card(path('M36,40 H172 V152 H36 Z', '#ffffff') + gas(104, 98) + same(206, 110, '?', RED, 34) + bag(302, 100, 1.15) + lab(104, 190, 'Khí ethylene', 'Ethylene gas', '#0f766e') + lab(302, 190, 'Túi ni lông', 'Plastic bag', SKY), 226);

  var picJoin = card(lab(200, 30, 'Các phân tử ethylene rời', 'Separate ethylene molecules', '#0f766e') + loose(3, 122, 'H') + S.arrow(24, 186, 24, 222, '#64748b') + lab(48, 200, 'Nhiệt, áp suất, xúc tác', 'Heat, pressure, catalyst', GREY, 22, 'start') +
    joined(3, 300, 'H') + same(200, 388, 'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ', INK, 21), 406);
  var picUnit = card(box(156, 26, 88, 124, '#fef08a', '#a16207', 'unit') + '<g class="chain">' + joined(3, 94, 'H') + '</g>' + S.arrow(200, 186, 200, 156, AMBER, 4) + lab(200, 208, 'Một mắt xích', 'One repeat unit', AMBER) + same(200, 268, '(–CH₂–CH₂–)ₙ', INK, 24), 286);
  var picPP = card(loose(3, 76, 'CH₃') + S.arrow(200, 134, 200, 162, '#64748b') + joined(3, 236, 'CH₃') + same(200, 320, 'nCH₂=CH–CH₃ →', INK, 22) + same(200, 354, '(–CH₂–CH(CH₃)–)ₙ', INK, 22), 372);
  var picMass = card([24, 115, 206].map(function (x) { return box(x, 30, 58, 50, '#ccfbf1', '#0f766e', 'mass') + same(x + 29, 63, '28', INK, 24); }).join('') + [98.5, 189.5, 281].map(function (x) { return same(x, 63, '+', RED, 24); }).join('') + same(322, 63, '…', INK, 24) + lab(200, 122, 'Có 1 000 mắt xích', 'There are 1,000 units', GREY) + lab(200, 182, '1 000 · 28 = 28 000 amu', '1,000 · 28 = 28,000 amu', '#0f766e'), 218);

  var picShape = card(beadRow(24, 44, 7) + lab(176, 44, 'Không nhánh', 'Unbranched', '#0f766e', 22, 'start') +
    beadRow(24, 126, 7) + strand([[64, 126], [76, 108], [88, 90]]) + beads([[76, 108], [88, 90]]) + strand([[104, 126], [116, 144], [128, 162]]) + beads([[116, 144], [128, 162]]) + lab(176, 122, 'Có nhánh', 'Branched', SKY, 22, 'start') +
    [206, 246].map(function (y) { return beadRow(24, y, 7); }).join('') + [44, 104].map(function (x) { return '<line class="bridge" x1="' + x + '" y1="214" x2="' + x + '" y2="238" stroke="#dc2626" stroke-width="5"/>'; }).join('') + lab(176, 222, 'Mạng không gian', 'Network', RED, 22, 'start'), 276);

  var picSource = card(box(10, 12, 184, 200, '#f0fdf4', GREEN) + box(206, 12, 184, 200, '#f0f9ff', SKY) + cocoon(60, 60) + cotton(142, 52) + path('M52,150 V96 H80 V150 Z', '#d6a15e', '#78350f') + path('M54,108 L78,118', '', '#ffffff', 4) + path('M106,124 H142 L136,150 H112 Z', '#ffffff', '#64748b') + path('M80,120 L108,126', '', '#94a3b8', 4) +
    bag(252, 84, 0.85) + path('M318,46 H360 M318,126 H360', '', '#7c3aed', 7) + [58, 72, 86, 100, 114].map(function (y) { return path('M324,' + y + ' H354', '', '#a78bfa', 7); }).join('') + lab(102, 178, 'Thiên nhiên', 'Natural', GREEN) + lab(298, 178, 'Tổng hợp', 'Synthetic', SKY), 224);

  var picTangle = card(box(20, 14, 170, 134, '#ffffff', '#94a3b8') + [['M34,40 Q90,14 96,74 Q102,134 176,56', '#0f766e'], ['M32,116 Q70,30 116,96 Q158,150 178,104', '#7c3aed'], ['M58,24 Q34,96 104,92 Q172,88 160,138', '#dc2626'], ['M150,24 Q90,60 128,96 Q140,120 56,138', '#0369a1']].map(function (p) { return '<path class="strand" d="' + p[0] + '" fill="none" stroke="' + p[1] + '" stroke-width="5" stroke-linecap="round"/>'; }).join('') +
    path('M236,30 L246,148 H346 L356,30', '', '#334155') + '<path d="M240,70 L246,146 H346 L352,70 Z" fill="#e0f2fe"/>' + bag(296, 104, 0.6, '#ffffff') + lab(105, 182, 'Mạch rối chặt', 'Tangled chains') + lab(296, 182, 'Không tan', 'Not dissolved', SKY), 218);

  var picLengths = card([[4, 40], [11, 66], [7, 92], [9, 118]].map(function (r) { return beadRow(28, r[1], r[0]); }).join('') + path('M310,34 V112', '', '#dc2626', 10) + round(310, 124, 16, '#dc2626', '#7f1d1d') + path('M326,44 H338 M326,64 H338 M326,84 H338', '', '#64748b') + lab(130, 160, 'Dài ngắn khác nhau', 'Different lengths', '#0f766e') + lab(310, 160, 'Mềm dần', 'Softens', RED), 196);

  var picPlastic = card([[38, 78], [58, 82], [78, 78], [48, 96], [68, 98], [58, 64]].map(function (p) { return round(p[0], p[1], 9, '#ffffff', '#0369a1'); }).join('') + S.arrow(98, 80, 134, 80, '#64748b') + path('M150,40 H172 V96 H228 V40 H250 V112 H150 Z', '#cbd5e1', '#334155') + '<path d="M174,52 H226 V94 H174 Z" fill="#bae6fd"/>' + flame(200, 138, 0.7) + S.arrow(264, 80, 300, 80, '#64748b') + path('M318,48 H376 L368,112 H326 Z', '#bae6fd', SKY) +
    lab(62, 188, 'Hạt nhựa', 'Pellets', SKY) + lab(200, 188, 'Ép khuôn', 'Moulding', RED) + lab(340, 188, 'Cái cốc', 'A cup', SKY), 224);

  var picFibre = card(path('M20,34 H250 M20,100 H250', '', '#94a3b8') + [48, 61, 74, 87].map(function (y, i) { return beadRow(30 + (i % 2) * 10, y, 11); }).join('') + lab(136, 134, 'Mạch xếp dọc sợi', 'Chains along the fibre', '#0f766e') + path('M296,34 H364 M296,102 H364', '', '#92400e', 8) + [46, 57, 68, 79, 90].map(function (y) { return path('M302,' + y + ' H358', '', '#c4b5fd', 8); }).join('') + lab(330, 134, 'Cuộn chỉ', 'Thread', VIOLET), 170);

  function spring(x0, x1, y, h) { var p = []; for (var i = 0; i <= 8; i++) p.push([+(x0 + (x1 - x0) * i / 8).toFixed(1), y + (i % 8 === 0 ? 0 : i % 2 ? -h : h)]); return strand(p, '#0f766e', 5); }
  function rubber(x0, x1, h) { return spring(x0, x1, 0, h) + spring(x0, x1, 46, h) + [0, 8].map(function (i) { var x = x0 + (x1 - x0) * i / 8; return '<line class="bridge" x1="' + x + '" y1="0" x2="' + x + '" y2="46" stroke="#dc2626" stroke-width="6"/>'; }).join(''); }
  var picRubber = card('<g transform="translate(0 36)">' + rubber(24, 134, 14) + '</g>' + lab(160, 66, 'Lúc bình thường', 'At rest', INK, 22, 'start') + '<g transform="translate(0 134)">' + rubber(24, 234, 5) + '</g>' + lab(262, 164, 'Kéo ra', 'Stretched', INK, 22, 'start') + lab(200, 226, 'Màu đỏ: cầu lưu huỳnh', 'Red: sulfur bridges', RED), 262);

  var picComp = card(path('M20,40 H190 L166,112 Q160,124 146,124 H64 Q50,124 44,112 Z', '#fde68a', AMBER) + path('M44,60 L66,104 M70,56 L94,110 M98,56 L122,110 M126,56 L146,106 M152,56 L160,80', '', '#0369a1', 4) + path('M166,58 L142,108 M136,56 L112,112 M108,56 L84,112 M80,56 L62,98', '', '#0369a1', 4) +
    path('M216,50 H238', '', '#0369a1', 6) + lab(250, 58, 'Cốt: sợi', 'Glass fibres', SKY, 22, 'start') + '<rect x="214" y="92" width="24" height="20" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' + lab(250, 108, 'Nền: nhựa', 'Resin matrix', AMBER, 22, 'start') + lab(105, 160, 'Vỏ thuyền', 'A boat hull', INK), 196);

  var picUse = card(bag(58, 70, 0.9) + bottle(154, 68) + path('M212,52 H282 V84 H212 Z', '#bfdbfe', SKY) + '<ellipse cx="282" cy="68" rx="9" ry="16" fill="#1e3a8a" stroke="#0369a1" stroke-width="2.5"/>' + path('M322,68 H360', '', '#dc2626', 18) + path('M360,68 H384', '', '#b45309', 7) + lab(58, 148, 'Túi', 'Bag', SKY) + lab(154, 148, 'Chai', 'Bottle', SKY) + lab(247, 148, 'Ống', 'Pipe', SKY) + lab(340, 148, 'Vỏ dây', 'Wire', RED), 184);

  var picCare = card(path('M34,84 H114 L104,126 H44 Z', '#bae6fd', SKY) + [56, 74, 92].map(function (x) { return path('M' + x + ',70 Q' + (x + 8) + ',58 ' + x + ',46 Q' + (x - 8) + ',36 ' + x + ',26', '', '#ef4444'); }).join('') + flame(154, 100, 1) + '<ellipse cx="290" cy="96" rx="44" ry="26" fill="none" stroke="#b45309" stroke-width="7"/>' + round(354, 44, 17, '#facc15', '#a16207') + path('M354,14 V20 M354,68 V74 M324,44 H330 M378,44 H384', '', '#a16207') +
    lab(94, 162, 'Tránh nóng', 'Not too hot', RED) + lab(296, 162, 'Tránh nắng', 'Not in the sun', AMBER), 198);

  function code(x, n) { return '<path class="code" d="M' + x + ',20 L' + (x + 46) + ',100 H' + (x - 46) + ' Z" fill="#ffffff" stroke="#15803d" stroke-width="6" stroke-linejoin="round"/>' + same(x, 88, String(n), INK, 26); }
  var picCode = card(code(70, 1) + code(200, 2) + code(330, 5) + same(70, 136, 'PET', GREEN, 23) + same(200, 136, 'HDPE', GREEN, 23) + same(330, 136, 'PP', GREEN, 23) + lab(200, 178, 'Số cho biết tên loại nhựa', 'The number names the plastic', INK), 214);

  var BITS = [[176, 60], [198, 92], [212, 54], [232, 84], [188, 118], [222, 116]];
  var picWaste = card(bag(66, 78, 1) + S.arrow(112, 82, 150, 82, '#64748b') + BITS.map(function (p) { return path('M' + (p[0] - 9) + ',' + (p[1] - 5) + ' L' + (p[0] + 7) + ',' + (p[1] - 8) + ' L' + (p[0] + 9) + ',' + (p[1] + 6) + ' L' + (p[0] - 5) + ',' + (p[1] + 8) + ' Z', '#bae6fd', SKY, 2.5); }).join('') + S.arrow(248, 82, 284, 82, '#64748b') +
    [[300, 60], [316, 74], [334, 58], [352, 78], [306, 96], [328, 92], [346, 106], [368, 62], [364, 98], [316, 114]].map(function (p) { return '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 3) + '" width="6" height="6" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/>'; }).join('') + lab(66, 164, 'Túi PE', 'PE bag', SKY) + lab(270, 164, 'Vẫn là nhựa', 'Still plastic', RED), 200);

  var FIVE = [['Renew', 'đổi vật liệu', 'new materials', VIOLET], ['Refuse', 'từ chối', 'say no', RED], ['Reduce', 'giảm bớt', 'use less', AMBER], ['Reuse', 'dùng lại', 'use again', SKY], ['Recycle', 'tái chế', 'make new', GREEN]];
  function five(y0, step) { return FIVE.map(function (r, i) { var y = y0 + step * i; return '<rect class="five" x="26" y="' + (y - 24) + '" width="34" height="34" rx="8" fill="' + r[3] + '"/>' + path('M34,' + (y - 7) + ' L41,' + y + ' L52,' + (y - 15), '', '#ffffff', 4) + lab(76, y, r[0] + ': ' + r[1], r[0] + ': ' + r[2], r[3], 22, 'start'); }).join(''); }
  var pic5R = card(five(44, 48), 274);

  var picPVC = card(joined(3, 72, 'Cl'), 136);
  function tube(x, fill, inner) { return path('M' + (x - 30) + ',24 V124 A30,30 0 0 0 ' + (x + 30) + ',124 V24', '#ffffff') + '<path d="M' + (x - 28) + ',66 V124 A28,28 0 0 0 ' + (x + 28) + ',124 V66 Z" fill="' + fill + '"/>' + (inner || ''); }
  var picBromine = card(tube(100, '#f1f5f9', [[92, 134], [108, 112], [94, 92]].map(function (p) { return round(p[0], p[1], 6, '#ffffff', '#64748b'); }).join('')) + tube(300, '#f59e0b', [[288, 132], [306, 138], [314, 122]].map(function (p) { return round(p[0], p[1], 8, '#ffffff', '#0369a1'); }).join('')) + same(352, 104, '?', RED, 34) + lab(100, 190, 'Có ethylene', 'With ethylene', '#0f766e') + lab(300, 190, 'Vừa thả PE', 'PE just added', SKY), 226);

  var picSummary = card(box(10, 12, 380, 278, '#f0fdfa', '#0f766e') + lab(200, 44, 'Monomer nối thành polymer', 'Monomers join into a polymer', '#0f766e') + joined(3, 138, 'H') + same(200, 224, '(–CH₂–CH₂–)ₙ', INK, 24) + lab(200, 256, 'n là số mắt xích', 'n counts the units', AMBER) +
    box(10, 300, 380, 188, '#faf5ff', VIOLET) + lab(200, 332, 'Bốn vật liệu', 'Four materials', VIOLET) + lab(104, 384, 'Chất dẻo', 'Plastics', SKY) + lab(296, 384, 'Tơ', 'Fibres', VIOLET) + lab(104, 446, 'Cao su', 'Rubber', RED) + lab(296, 446, 'Composite', 'Composites', AMBER) +
    box(10, 502, 380, 270, '#f0fdf4', GREEN) + '<g transform="translate(0 498)">' + five(44, 48) + '</g>', 786);

  KL.registerLesson({
    id: 'c9-polymers',
    version: 2,
    minutes: 30,
    terms: [{"vi":"polymer","en":"polymer"},{"vi":"monomer","en":"monomer"},{"vi":"mắt xích","en":"repeat unit"},{"vi":"chất dẻo","en":"plastic"},{"vi":"vật liệu composite","en":"composite material"},{"vi":"nguyên tắc 5R","en":"5R principle"}],
    summary: q('Túi ni lông, dây chun và sợi tơ tằm rất khác nhau, vậy mà phân tử của chúng đều là những mạch dài. Mạch ấy từ đâu ra, và dùng xong thì bỏ thế nào?', 'A plastic bag, a rubber band and a silk thread are very different, yet all are made of long chains. Where do the chains come from, and what should we do with them after use?'),
    steps: {
      hook: {
        scenario: q('Nhà máy bơm khí ethylene vào một nồi kín. Lúc lấy ra là những hạt nhựa trắng để làm túi ni lông. Hạt nhựa nặng đúng bằng phần khí đã phản ứng.', 'A factory pumps ethylene gas into a closed tank. Out come white plastic pellets for making bags. The pellets weigh exactly as much as the gas that reacted.'),
        figure: { svg: picHook, alt: q('Bên trái là bình khí ethylene, các phân tử bay rời nhau. Bên phải là túi ni lông. Ở giữa có dấu hỏi.', 'Ethylene gas on the left with its molecules flying apart. A plastic bag on the right. A question mark between them.') },
        prompt: q('Con nghĩ chuyện gì đã xảy ra với các phân tử khí?', 'What do you think happened to the gas molecules?'),
        options: [
          { text: q('Chúng nối nhau thành những mạch rất dài', 'They joined up into very long chains') },
          { text: q('Chúng bị nén sát lại rồi đông cứng', 'They were squeezed together and froze') },
          { text: q('Chúng ngấm vào một loại keo có sẵn', 'They soaked into some glue in the tank') }
        ],
        answer: 0,
        reveal: q('Khí chỉ bị nén thì mở nắp ra lại bay đi. Ở đây hàng nghìn phân tử ethylene đã nối chặt với nhau thành một mạch dài. Chất có mạch dài như thế gọi là polymer.', 'A gas that is only squeezed flies off again when you open the lid. Here thousands of ethylene molecules have joined tightly into one long chain. A substance with such long chains is called a polymer.')
      },
      explore: {
        intro: q('**Ghép mạch:** đoán xem các phân tử nhỏ ghép với nhau ra sao. **Thử đồ vật:** đoán xem đồ nhựa, đồ cao su thay đổi thế nào. Mỗi câu chỉ tính lần đoán đầu. Đây là thí nghiệm trên máy, con không ngâm dầu hay rót nước sôi vào nhựa ở nhà.', '**Build chains:** guess how small molecules join up. **Test things:** guess how plastic and rubber things change. Only the first guess of each case counts. These tests are on screen. Do not soak things in oil or pour boiling water into plastic at home.'),
        widget: 'c9-polymers/pe-chain',
        tasks: [
          { id: 'c9po-t1', auto: true, text: q('Mở Ghép mạch. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Build chains. Guess right the first time in 4 different cases.') },
          { id: 'c9po-t2', auto: true, text: q('Mở Thử đồ vật. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Test things. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ phân tử nhỏ đến mạch dài', 'From small molecules to long chains'),
            items: [
              { svg: picJoin, alt: q('Ba phân tử ethylene rời, mỗi phân tử có một nối đôi. Sau phản ứng, sáu carbon nối nhau bằng liên kết đơn. nCH₂=CH₂ → (–CH₂–CH₂–)ₙ.', 'Three separate ethylene molecules, each with a double bond. After the reaction six carbons are joined by single bonds. nCH₂=CH₂ → (–CH₂–CH₂–)ₙ.'),
                text: q('Ethylene là phân tử nhỏ. Nối đôi mở ra, nhiều phân tử nối thành mạch dài. Đó là phản ứng trùng hợp.', 'Ethylene molecules are small. Their double bonds open and many molecules join into a long chain. This is polymerisation.') },
              { svg: picUnit, alt: q('Một đoạn mạch PE, một mắt xích được tô vàng. Công thức (–CH₂–CH₂–)ₙ.', 'A piece of PE chain with one repeat unit in yellow. The formula is (–CH₂–CH₂–)ₙ.'),
                text: q('Phân tử nhỏ ban đầu là monomer. Mạch dài là polymer. Đoạn lặp lại trong mạch là mắt xích, n là số mắt xích.', 'The small starting molecule is the monomer. The long chain is the polymer. The repeating piece is the repeat unit, and n counts them.') },
              { svg: picPP, alt: q('Ba phân tử propylene ghép thành mạch PP. Mạch chính có sáu carbon, các nhóm CH₃ treo bên dưới. nCH₂=CH–CH₃ → (–CH₂–CH(CH₃)–)ₙ.', 'Three propylene molecules join into a PP chain. The main chain has six carbons and the CH₃ groups hang below. nCH₂=CH–CH₃ → (–CH₂–CH(CH₃)–)ₙ.'),
                text: q('Propylene cũng có nối đôi nên trùng hợp được thành PP. Nhóm CH₃ không vào mạch chính mà treo bên cạnh.', 'Propylene has a double bond too, so it polymerises into PP. The CH₃ group stays out of the main chain and hangs at the side.') },
              { svg: picMass, alt: q('Các mắt xích PE, mỗi mắt xích 28. Một nghìn mắt xích nặng 28 000 amu.', 'PE repeat units of 28 each. One thousand units weigh 28,000 amu.'),
                text: q('Khối lượng phân tử bằng n nhân khối lượng mắt xích. Mạch PE có n = 1 000 nặng 28 000 amu.', 'Molecular mass is n times the mass of the repeat unit. A PE chain with n = 1,000 weighs 28,000 amu.') },
              { svg: picShape, alt: q('Ba kiểu mạch: một hàng thẳng, một hàng có hai nhánh, hai hàng nối nhau bằng cầu đỏ thành mạng.', 'Three kinds of chain: a plain row, a row with two branches, and two rows joined by red bridges into a network.'),
                text: q('Mạch không phân nhánh như amylose, phân nhánh như amylopectin, hay nối thành mạng không gian như cao su lưu hoá, nhựa bakelite.', 'Chains can be unbranched like amylose, branched like amylopectin, or joined into a network like vulcanised rubber and Bakelite.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9po-chk1', type: 'mcq', kind: 'explain',
              figure: { svg: picPVC, alt: q('Một đoạn mạch sáu carbon nối đơn. Cứ hai carbon thì một carbon mang nguyên tử Cl.', 'A piece of chain with six carbons in single bonds. Every second carbon carries a Cl atom.') },
              prompt: q('Đây là một đoạn mạch PVC, loại nhựa làm ống nước. PVC được tạo ra bằng phản ứng trùng hợp. Monomer của PVC là chất nào?', 'This is a piece of a PVC chain, the plastic used for water pipes. PVC is made by polymerisation. What is its monomer?'),
              options: [
                { id: 'a', correct: true, text: q('CH₂=CHCl', 'CH₂=CHCl'), feedback: q('Mở nối đôi của chất này thì được đúng đoạn lặp lại trong hình.', 'Open its double bond and you get exactly the piece that repeats in the picture.') },
                { id: 'b', text: q('CH₃–CH₂Cl', 'CH₃–CH₂Cl'), feedback: q('Phân tử này chỉ có liên kết đơn. Nó mở chỗ nào ra để nối với phân tử bên cạnh?', 'This molecule has only single bonds. Which bond could open to join the next molecule?') },
                { id: 'c', text: q('CHCl=CHCl', 'CHCl=CHCl'), feedback: q('Con nhìn hai carbon cạnh nhau trong hình và đếm số nguyên tử Cl.', 'Look at two neighbouring carbons in the picture and count the Cl atoms.') },
                { id: 'd', text: q('CH₂=CH₂', 'CH₂=CH₂'), feedback: q('Nếu chỉ ghép chất này thì nguyên tử Cl trong hình ở đâu ra?', 'If only this were joined up, where would the Cl atoms come from?') }
              ],
              explain: q('Đoạn lặp lại là –CH₂–CHCl–. Hai carbon ấy vốn nối đôi với nhau trong monomer, nên monomer là CH₂=CHCl, tên là vinyl chloride.', 'The repeating piece is –CH₂–CHCl–. In the monomer those two carbons shared a double bond, so it is CH₂=CHCl, called vinyl chloride.')
            }
          },
          {
            type: 'chain',
            title: q('Nguồn gốc và tính chất chung', 'Origin and shared properties'),
            items: [
              { svg: picSource, alt: q('Ô thiên nhiên có kén tằm, quả bông, thân cây cao su chảy mủ. Ô tổng hợp có túi ni lông và cuộn sợi nylon.', 'The natural box has a silk cocoon, a cotton boll and a rubber tree giving latex. The synthetic box has a plastic bag and a reel of nylon.'),
                text: q('Polymer thiên nhiên có sẵn ở cây, con vật như cellulose, tơ tằm, mủ cao su. PE, PP, nylon là polymer tổng hợp.', 'Natural polymers come from plants and animals, like cellulose, silk and rubber latex. PE, PP and nylon are synthetic polymers.') },
              { svg: picTangle, alt: q('Các mạch dài rối vào nhau. Bên cạnh, túi ni lông trong cốc nước không tan.', 'Long chains tangled together. Next to them a plastic bag sits in water without dissolving.'),
                text: q('Mạch rất dài, rối và bám nhau nên polymer hầu hết là chất rắn, không bay hơi. Đa số cũng không tan trong nước.', 'The long chains tangle and cling, so most polymers are solids that do not evaporate. Most do not dissolve in water either.') },
              { svg: picLengths, alt: q('Bốn mạch dài ngắn khác nhau và một nhiệt kế.', 'Four chains of different lengths and a thermometer.'),
                text: q('Các mạch dài ngắn khác nhau nên polymer thường mềm dần khi nóng, không có nhiệt độ nóng chảy xác định.', 'The chains differ in length, so a polymer usually softens bit by bit when heated. It has no exact melting point.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('“Polymer tức là nhựa.” Sai. Tinh bột, protein, tơ tằm cũng là polymer. Nhựa chỉ là một nhóm vật liệu làm từ polymer.', '“Polymer means plastic.” Wrong. Starch, protein and silk are polymers too. Plastics are just one group of materials made from polymers.') },
          {
            type: 'chain',
            title: q('Bốn vật liệu làm từ polymer', 'Four materials made from polymers'),
            items: [
              { svg: picPlastic, alt: q('Hạt nhựa được đun nóng, ép vào khuôn rồi thành cái cốc.', 'Plastic pellets are heated, pressed into a mould and become a cup.'),
                text: q('Chất dẻo nóng lên thì mềm, ép khuôn rồi để nguội thì giữ hình mới. Nhà máy thường trộn thêm chất độn, chất màu.', 'A plastic softens when hot. Pressed into a mould and cooled, it keeps the new shape. Factories often add fillers and colours.') },
              { svg: picFibre, alt: q('Các mạch không nhánh xếp dọc theo sợi. Bên cạnh là cuộn chỉ.', 'Unbranched chains lie along a fibre. A reel of thread is next to it.'),
                text: q('Tơ có mạch không nhánh, kéo được thành sợi dai. Bông, tơ tằm là tơ thiên nhiên, nylon là tơ tổng hợp.', 'Fibres have unbranched chains that can be drawn into strong threads. Cotton and silk are natural fibres. Nylon is synthetic.') },
              { svg: picRubber, alt: q('Hai mạch cao su gấp khúc nối nhau bằng hai cầu đỏ. Khi kéo, hai mạch duỗi dài ra, cầu đỏ vẫn giữ.', 'Two crumpled rubber chains joined by two red bridges. When pulled, the chains straighten and the bridges still hold.'),
                text: q('Lưu hoá là nối các mạch cao su bằng lưu huỳnh. Kéo thì mạch duỗi, thả tay thì mạch co về chỗ cũ.', 'Vulcanising joins rubber chains with sulfur. Pull and the chains straighten. Let go and they spring back.') },
              { svg: picComp, alt: q('Vỏ thuyền bằng nhựa màu vàng, bên trong có lưới sợi thuỷ tinh màu xanh.', 'A boat hull of yellow resin with a mesh of blue glass fibres inside.'),
                text: q('Composite gồm cốt chịu lực và nền kết dính. Vỏ thuyền này có cốt là sợi thuỷ tinh, nền là nhựa.', 'A composite has a reinforcement that carries the load and a matrix that binds it. This hull has glass fibres in resin.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9po-chk2', type: 'mcq', kind: 'explain',
              prompt: q('Cần câu này là composite gồm sợi carbon và nhựa. Một hôm xưởng đổ nhựa vào khuôn mà quên đặt sợi carbon. Chiếc cần câu ấy sẽ thế nào?', 'This fishing rod is a composite of carbon fibre and resin. One day the workshop pours the resin but forgets the carbon fibre. What will that rod be like?'),
              options: [
                { id: 'a', correct: true, text: q('Vẫn liền một khối nhưng dễ gãy', 'Still one piece, but easy to snap'), feedback: q('Nhựa vẫn dính liền, chỉ thiếu phần chịu lực kéo và uốn.', 'The resin still holds together. What is missing is the part that takes the pull and the bend.') },
                { id: 'b', text: q('Rời ra vì không có gì kết dính', 'It falls apart with nothing to bind it'), feedback: q('Con xem lại hình vỏ thuyền. Phần nào làm việc kết dính, phần ấy có bị quên không?', 'Look back at the boat hull. Which part does the binding, and was that part forgotten?') },
                { id: 'c', text: q('Cứng hơn vì nhựa không lẫn thứ khác', 'Stiffer, as the resin is now pure'), feedback: q('Nếu nhựa không thôi đã cứng nhất, vì sao thợ phải tốn công đặt thêm sợi?', 'If plain resin were the stiffest, why would anyone bother to add fibres?') },
                { id: 'd', text: q('Không khác gì vì sợi chỉ để trang trí', 'No different, as fibres are for looks'), feedback: q('Sợi nằm chìm trong nhựa, nhiều khi không nhìn thấy. Vậy nó ở đó để làm gì?', 'The fibres lie inside the resin and often cannot be seen. So what are they there for?') }
              ],
              explain: q('Sợi carbon là cốt, giúp cần câu chịu uốn mà không gãy. Nhựa là nền, giữ các sợi thành một khối.', 'Carbon fibre is the reinforcement and lets the rod bend without snapping. The resin is the matrix and holds the fibres in one piece.')
            }
          },
          {
            type: 'chain',
            title: q('Dùng và bỏ cho đúng', 'Using it and throwing it away'),
            items: [
              { svg: picUse, alt: q('Túi, chai, ống nước và vỏ dây điện.', 'A bag, a bottle, a pipe and the cover of an electric wire.'),
                text: q('PE dẻo, không thấm nước, cách điện nên được dùng làm túi, chai, ống nước, vỏ dây điện.', 'PE is flexible, waterproof and does not conduct electricity. So it is used for bags, bottles, pipes and wire covers.') },
              { svg: picCare, alt: q('Bát nhựa bốc hơi nóng cạnh ngọn lửa. Dây chun nằm dưới nắng.', 'A steaming plastic bowl next to a flame. A rubber band lying in the sun.'),
                text: q('Nhựa quá nóng thì mềm, có loại sinh chất độc. Cao su nên tránh nắng gắt, xăng dầu, nóng quá hay lạnh quá.', 'Hot plastic softens, and some kinds release harmful substances. Keep rubber away from strong sun, fuel, oil, great heat and cold.') },
              { svg: picCode, alt: q('Ba hình tam giác: số 1 là PET, số 2 là HDPE, số 5 là PP.', 'Three triangles: number 1 is PET, number 2 is HDPE, number 5 is PP.'),
                text: q('Số 1 đến 7 trong hình tam giác chỉ cho biết loại nhựa. Có được tái chế hay không còn tuỳ nơi thu gom.', 'The number 1 to 7 in the triangle only tells you the kind of plastic. Whether it gets recycled depends on local collection.') },
              { svg: picWaste, alt: q('Túi PE rách thành mảnh, rồi thành những hạt rất nhỏ.', 'A PE bag tears into pieces, then into tiny bits.'),
                text: q('Vi sinh vật hầu như không phân huỷ được PE. Nắng gió làm PE vỡ thành mảnh rất nhỏ, lẫn vào đất và biển.', 'Microbes can hardly break PE down. Sun and wind crack it into tiny bits that spread through soil and sea.') },
              { svg: pic5R, alt: q('Năm chữ R: Renew đổi vật liệu, Refuse từ chối, Reduce giảm bớt, Reuse dùng lại, Recycle tái chế.', 'The five Rs: Renew with new materials, Refuse, Reduce, Reuse, Recycle.'),
                text: q('Renew là đổi sang vật liệu tái tạo được hoặc phân huỷ được. Tái chế đứng cuối vì lúc ấy rác đã có rồi.', 'Renew means switching to renewable or biodegradable materials. Recycling comes last, because by then the waste already exists.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Không đốt nhựa. Khói nhựa độc, PVC cháy còn sinh khí HCl. Hộp nhựa không ghi dùng được với đồ nóng thì đừng đựng đồ nóng.', 'Never burn plastic. The smoke is toxic, and burning PVC gives off HCl gas. Do not put hot food in plastic that is not marked for it.') },
          { type: 'callout', kind: 'myth', text: q('“Làm từ thực vật thì tự phân huỷ.” Chưa chắc. PE làm từ mía giống hệt PE làm từ dầu mỏ, vứt ra đất vẫn nằm đó.', '“Made from plants, so it rots away.” Not always. PE from sugar cane is the same as PE from oil. Dropped on the soil, it just stays there.') },
          { type: 'callout', kind: 'tip', text: q('Con hay nghe nhựa cần “hàng trăm năm” để mất hẳn. Đó chỉ là ước tính, vì chưa ai theo dõi được lâu như vậy.', 'You often hear that plastic takes “hundreds of years” to vanish. That is only an estimate, as nobody has watched it for that long.') }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Monomer nối thành polymer (–CH₂–CH₂–)ₙ. Bốn vật liệu là chất dẻo, tơ, cao su, composite. Năm chữ R để bớt rác nhựa.', 'Monomers join into the polymer (–CH₂–CH₂–)ₙ. The four materials are plastics, fibres, rubber and composites. Five Rs cut plastic waste.'),
          caption: q('Nét đỏ là chỗ các phân tử nối với nhau.', 'Red lines show where the molecules joined.')
        },
        keyPoints: [
          { svg: picJoin, alt: q('Ba phân tử ethylene ghép thành một đoạn mạch PE.', 'Three ethylene molecules join into a piece of PE chain.'), text: q('Nhiều monomer nối nhau thành polymer, đoạn lặp lại là mắt xích.', 'Many monomers join into a polymer. The repeating piece is the repeat unit.') },
          { svg: picMass, alt: q('Cộng khối lượng các mắt xích giống nhau.', 'Adding up the masses of equal units.'), text: q('Khối lượng phân tử polymer bằng n nhân khối lượng mắt xích.', 'Molecular mass is n times the mass of the repeat unit.') },
          { svg: picSource, alt: q('Kén tằm, bông, mủ cao su và túi ni lông, sợi nylon.', 'Silk, cotton and latex, then a plastic bag and nylon.'), text: q('Polymer có loại thiên nhiên và loại tổng hợp, hầu hết là chất rắn.', 'Polymers can be natural or synthetic. Most are solids.') },
          { svg: picRubber, alt: q('Mạch cao su duỗi ra khi kéo.', 'Rubber chains straighten when pulled.'), text: q('Chất dẻo giữ hình mới, cao su đàn hồi, tơ kéo thành sợi.', 'Plastics keep a new shape, rubber springs back, fibres make threads.') },
          { svg: pic5R, alt: q('Năm chữ R để bớt rác nhựa.', 'The five Rs for less plastic waste.'), text: q('Dùng nhựa theo kí hiệu, không đốt, bớt rác bằng 5R.', 'Follow the symbols, never burn plastic, cut waste with the 5Rs.') }
        ],
        links: [
          { lesson: 'c9-alkenes', note: q('Nối đôi C=C của ethylene và propylene ở bài ấy mở ra thì các phân tử nối được thành PE và PP.', 'When the C=C double bonds of ethylene and propylene from that lesson open, the molecules can join into PE and PP.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9po-p1', type: 'mcq', kind: 'explain',
            prompt: q('Con đọc nhãn của bốn món đồ. Món nào làm hoàn toàn từ polymer thiên nhiên?', 'You read the labels on four things. Which one is made entirely of natural polymers?'),
            options: [
              { id: 'a', correct: true, text: q('Khăn lụa tơ tằm thêu chỉ bông', 'A silk scarf sewn with cotton'), feedback: q('Một thứ do con tằm nhả ra, một thứ lấy từ quả bông.', 'One comes from silkworms, the other from cotton bolls.') },
              { id: 'b', text: q('Áo sơ mi vải bông pha polyester', 'A cotton and polyester shirt'), feedback: q('Nhãn ghi hai loại sợi. Con xét từng loại xem loại nào phải nhờ nhà máy tổng hợp.', 'The label names two fibres. Take them one at a time: does either have to be made in a factory?') },
              { id: 'c', text: q('Áo mưa nhựa PE in hình lá cây', 'A PE raincoat with a leaf print'), feedback: q('Hình in không cho biết chất liệu. PE ghép từ khí nào?', 'A print tells you nothing about the material. Which gas is PE built from?') },
              { id: 'd', text: q('Tất len lông cừu dệt lẫn nylon', 'Sheep wool socks with nylon'), feedback: q('Len lấy từ con cừu. Còn loại sợi thứ hai lấy từ đâu?', 'The wool comes from a sheep. Where does the second fibre come from?') }
            ],
            explain: q('Tơ tằm là protein, sợi bông là cellulose, cả hai đều có sẵn trong tự nhiên. Polyester, PE và nylon do con người tổng hợp.', 'Silk is protein and cotton is cellulose. Both exist in nature. Polyester, PE and nylon are made by people.')
          },
          {
            id: 'c9po-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: “PE chỉ có C và H, cháy hết cho CO₂ và nước. Vậy đốt đống rác nhựa ngoài vườn chỉ ra CO₂ và nước, không độc.” Minh sai ở đâu?', 'Minh says: “PE has only C and H, so it burns fully to CO₂ and water. So burning a heap of plastic waste in the garden gives only CO₂ and water, nothing toxic.” Where is the mistake?'),
            options: [
              { id: 'a', correct: true, text: q('Đống rác cháy không hết và lẫn nhiều loại nhựa', 'The heap burns badly and holds many plastics'), feedback: q('Điều đúng với PE nguyên chất cháy hết thì không đúng với đống rác.', 'What is true for pure PE that burns fully is not true for a waste heap.') },
              { id: 'b', text: q('PE có cả chlorine nên cháy luôn ra khí HCl', 'PE has chlorine in it, so it always gives HCl'), feedback: q('Con viết lại mắt xích của PE. Có nguyên tử chlorine nào không?', 'Write out the repeat unit of PE. Is there any chlorine atom?') },
              { id: 'c', text: q('Nhựa không cháy được mà chỉ chảy ra thôi', 'Plastic cannot catch fire, it only melts'), feedback: q('PE gồm C và H, giống xăng và nến. Hai thứ ấy có cháy không?', 'PE is made of C and H, like petrol and candle wax. Do those burn?') },
              { id: 'd', text: q('CO₂ và nước là hai chất độc nhất trong khói', 'CO₂ and water are the worst poisons in smoke'), feedback: q('Hơi thở của con cũng có CO₂ và hơi nước. Con tìm xem Minh đã bỏ quên những chất nào.', 'Your own breath has CO₂ and water vapour. Look for what Minh has left out.') }
            ],
            explain: q('Đốt ngoài trời thiếu oxygen và không đủ nóng, nên sinh khí CO, bụi than và nhiều chất độc. Rác lại hay lẫn PVC, cháy ra khí HCl.', 'An open fire lacks oxygen and is not hot enough, so it makes CO, soot and many toxic substances. Waste often holds PVC too, which gives off HCl.')
          },
          {
            id: 'c9po-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Áo khoác nylon có nhãn vẽ bàn là một chấm, tức là chỉ là ở nhiệt độ thấp. Nếu để bàn là ở mức nóng nhất, mức dành cho vải bông, thì sao?', 'A nylon jacket has a label with a one-dot iron, which means low heat only. What if someone uses the hottest setting, the one meant for cotton?'),
            options: [
              { id: 'a', correct: true, text: q('Sợi mềm ra, vải co rúm và dính bàn là', 'The fibres soften, shrivel and stick to it'), feedback: q('Nylon có mạch không nối chéo, nóng quá thì các mạch trượt đi.', 'Nylon chains are not cross-linked, so they slide when too hot.') },
              { id: 'b', text: q('Áo phẳng nhanh hơn, sợi không hề gì', 'It gets smooth faster and nothing is harmed'), feedback: q('Vải bông chịu được mức ấy. Nylon và bông có cùng một loại polymer không?', 'Cotton can take that heat. Are nylon and cotton the same polymer?') },
              { id: 'c', text: q('Sợi giãn dài ra rồi tự co về như cũ', 'The fibres stretch, then spring back again'), feedback: q('Đó là cách của dây chun. Con nhớ lại nhờ đâu dây chun co về được.', 'That is how a rubber band acts. What makes a rubber band spring back?') },
              { id: 'd', text: q('Áo hút ẩm rồi nặng và mềm hơn trước', 'It takes in moisture and gets heavy and soft'), feedback: q('Bàn là nóng làm nước bay đi hay đọng lại trên vải?', 'Does a hot iron drive water off the cloth or leave it there?') }
            ],
            explain: q('Nylon chảy ở khoảng 220 °C và co rúm từ trước đó. Bông là cellulose, không chảy, nên chịu được bàn là nóng hơn. Con đọc nhãn trước rồi mới cắm bàn là.', 'Nylon melts at about 220 °C and shrivels well before that. Cotton is cellulose, which does not melt, so it can take a hotter iron. Read the label before you plug in the iron.')
          },
          {
            id: 'c9po-p4', type: 'mcq', kind: 'compute',
            prompt: q('Giả sử một mạch PVC (–CH₂–CHCl–)ₙ có khối lượng phân tử 210 000 amu. Cho H = 1, C = 12, Cl = 35,5. Hệ số n bằng bao nhiêu?', 'Suppose a PVC chain (–CH₂–CHCl–)ₙ has a molecular mass of 210,000 amu. Take H = 1, C = 12, Cl = 35.5. What is n?'),
            options: [
              { id: 'a', correct: true, text: q('3 360', '3,360'), feedback: q('Lấy khối lượng cả mạch chia cho khối lượng một mắt xích.', 'Divide the mass of the whole chain by the mass of one unit.') },
              { id: 'b', text: q('7 500', '7,500'), feedback: q('Con đang chia cho 28, khối lượng mắt xích của PE. Mắt xích PVC khác PE ở nguyên tử nào?', 'You divided by 28, the mass of a PE unit. Which atom makes a PVC unit different?') },
              { id: 'c', text: q('1 680', '1,680'), feedback: q('Số này ứng với mắt xích nặng 125 amu. Con đếm lại số nguyên tử trong ngoặc.', 'This fits a unit of 125 amu. Count the atoms inside the brackets again.') },
              { id: 'd', text: q('6 720', '6,720'), feedback: q('Đây là số nguyên tử carbon của cả mạch. Hệ số n đếm thứ gì?', 'This is the number of carbon atoms in the chain. What does n count?') }
            ],
            explain: q('Mắt xích nặng 2 · 12 + 3 · 1 + 35,5 = 62,5 amu. Vậy n = 210 000 : 62,5 = 3 360. Trong nhựa thật, các mạch dài ngắn khác nhau nên người ta dùng n trung bình.', 'One unit weighs 2 · 12 + 3 · 1 + 35.5 = 62.5 amu. So n = 210,000 : 62.5 = 3,360. In real plastic the chains differ in length, so people use an average n.')
          },
          {
            id: 'c9po-p5', type: 'mcq', kind: 'connect',
            figure: { svg: picBromine, alt: q('Ống có ethylene đã mất màu. Ống kia vừa cho hạt PE vào nước bromine, chưa biết kết quả, bên cạnh là dấu hỏi.', 'The tube with ethylene has lost its colour. PE pellets have just gone into the bromine water in the other tube; the result is not known yet, so there is a question mark.') },
            prompt: q('Ở bài Alkene, ethylene làm mất màu nước bromine. Cô lắc vài hạt nhựa PE sạch với nước bromine trong phòng thí nghiệm. Màu có mất nhanh như thế không?', 'In the lesson on alkenes, ethylene takes the colour out of bromine water. In the lab a teacher shakes clean PE pellets with bromine water. Does the colour go just as fast?'),
            options: [
              { id: 'a', correct: true, text: q('Không, vì mạch PE không còn nối đôi', 'No, as the PE chain has no double bonds left'), feedback: q('Nối đôi đã mở ra để nối các phân tử với nhau.', 'The double bonds have opened to join the molecules.') },
              { id: 'b', text: q('Có, vì PE được ghép từ chính ethylene', 'Yes, as PE is built from that same ethylene'), feedback: q('Con so hai hàng công thức trong phần ghép mạch. Khi ghép xong, chỗ nào đã khác đi?', 'Compare the two rows in the picture of joining. What has changed once they are joined?') },
              { id: 'c', text: q('Có, vì mạch PE dài nên phản ứng mạnh', 'Yes, as long PE chains react more strongly'), feedback: q('Mạch dài hơn chỉ là nhiều mắt xích hơn. Mỗi mắt xích có gì để cộng bromine không?', 'A longer chain only means more units. Does each unit have anything bromine can add to?') },
              { id: 'd', text: q('Không, vì chất rắn thì không phản ứng', 'No, as solids never take part in reactions'), feedback: q('Đinh sắt cũng là chất rắn. Nhúng vào dung dịch acid thì có phản ứng không?', 'An iron nail is a solid too. Does it react when dipped in acid?') }
            ],
            explain: q('Bromine cộng vào nối đôi C=C. Mạch PE chỉ còn liên kết đơn như alkane, vì thế nhựa PE khá trơ và đựng được nhiều hoá chất.', 'Bromine adds to C=C double bonds. A PE chain has only single bonds, like an alkane. That is why PE is rather unreactive and can hold many chemicals.')
          },
          {
            id: 'c9po-p6', type: 'mcq', kind: 'explain',
            prompt: q('Túi PE cũ có thể nấu chảy rồi đúc thành đồ mới. Lốp xe cũ thì đun nóng đến hỏng vẫn không chảy ra để đúc lại. Vì sao?', 'Old PE bags can be melted and moulded into new things. An old tyre will not melt for moulding, even when heated until it is ruined. Why?'),
            options: [
              { id: 'a', correct: true, text: q('Các mạch cao su trong lốp đã nối thành mạng', 'The rubber chains in it are joined in a network'), feedback: q('Mạch bị cầu lưu huỳnh giữ lại thì không trượt qua nhau được.', 'Chains held by sulfur bridges cannot slide past each other.') },
              { id: 'b', text: q('Cao su lấy từ cây nên không bao giờ chảy', 'Rubber comes from trees, so it never melts'), feedback: q('Mủ cao su mới lấy từ cây gặp nóng thì nhão và dính. Vậy nguồn gốc có phải lí do không?', 'Raw rubber from the tree gets soft and sticky when hot. So is its origin the reason?') },
              { id: 'c', text: q('Lốp xe quá dày nên hơi nóng không vào tới', 'A tyre is too thick for the heat to get inside'), feedback: q('Cắt lốp thành vụn nhỏ rồi đun, vụn lốp vẫn không chảy.', 'Even when a tyre is ground into crumbs and heated, the crumbs do not melt.') },
              { id: 'd', text: q('Cao su không phải là polymer giống như PE', 'Rubber is not a polymer in the way that PE is'), feedback: q('Con nhớ lại hình cao su lúc kéo ra. Phân tử của nó ngắn hay dài?', 'Think of the picture of stretched rubber. Are its molecules short or long?') }
            ],
            explain: q('Mạch PE nằm rời nên khi nóng trượt qua nhau, nhựa chảy ra. Lưu hoá đã khoá các mạch cao su lại, vì vậy lốp cũ thường được nghiền làm sân chơi hoặc trộn làm đường.', 'PE chains are separate, so they slide when hot and the plastic melts. Vulcanising has locked the rubber chains together. That is why old tyres are often ground up for playgrounds or roads.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để chọn hộp hâm canh, trả lời một quán đưa túi, rồi lên kế hoạch bớt rác nhựa cho nhà mình.', 'Use what you have learned to pick a box for warming soup, answer a shop that offers a bag, and plan how your home can cut plastic waste.'),
        questions: [
          {
            id: 'c9po-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Con muốn hâm canh trong lò vi sóng đến khi bốc hơi nóng. Giả sử nhà có bốn hộp nhựa sạch, dưới đáy có số loại nhựa, kí hiệu và nhiệt độ cao nhất. Con lấy hộp nào?', 'You want to heat soup in the microwave until it steams. Suppose there are four clean plastic boxes, marked with the plastic number, a symbol and the highest temperature. Which one do you take?'),
            options: [
              { id: 'a', correct: true, text: q('Số 5, hình ba gợn sóng, 120 °C', 'Number 5, three waves, 120 °C'), feedback: q('Ba gợn sóng là dùng được trong lò vi sóng, và canh sôi cũng chỉ khoảng 100 °C.', 'Three waves mean it is microwave safe, and even boiling soup is only about 100 °C.') },
              { id: 'b', text: q('Số 5, hình bông tuyết, 40 °C', 'Number 5, a snowflake, 40 °C'), feedback: q('Bông tuyết nói hộp để được trong ngăn đá. Con so 40 °C với canh đang bốc hơi.', 'The snowflake means freezer safe. Compare 40 °C with steaming soup.') },
              { id: 'c', text: q('Số 1, hình ly và nĩa, 60 °C', 'Number 1, a glass and fork, 60 °C'), feedback: q('Ly và nĩa nói hộp đựng được thực phẩm. Canh nóng lên có vượt 60 °C không?', 'The glass and fork mean food safe. Will hot soup pass 60 °C?') },
              { id: 'd', text: q('Số 2, hình đĩa và nước, 80 °C', 'Number 2, plates and water, 80 °C'), feedback: q('Kí hiệu này nói về máy rửa bát. Canh bốc hơi nóng có thể lên gần bao nhiêu độ?', 'This symbol is about dishwashers. How hot can steaming soup get?') }
            ],
            explain: q('Hai hộp cùng số 5 mà độ dày và chất trộn thêm khác nhau thì chịu nóng khác nhau, nên phải nhìn kí hiệu trên từng hộp. Không chắc thì con đổ canh ra bát sứ hoặc bát thuỷ tinh dùng được trong lò.', 'Two number 5 boxes can differ in thickness and additives, so check the symbols on each one. If you are not sure, pour the soup into a microwave-safe china or glass bowl.')
          },
          {
            id: 'c9po-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Quán đưa con chiếc túi ghi: “Làm từ ngô. Chỉ phân huỷ trong nhà máy ủ công nghiệp.” Nơi con ở không có nhà máy như thế. Trong cặp con có túi vải. Con làm gì?', 'A shop hands you a bag that says: “Made from corn. Breaks down only in an industrial composting plant.” There is no such plant near you. You have a cloth bag with you. What do you do?'),
            options: [
              { id: 'a', correct: true, text: q('Cảm ơn, không lấy và dùng túi vải', 'Say no thanks and use the cloth bag'), feedback: q('Chiếc túi không lấy thì không thành rác.', 'A bag you do not take never becomes waste.') },
              { id: 'b', text: q('Lấy túi, dùng xong thì chôn ở vườn', 'Take it, then bury it in the garden'), feedback: q('Nhà máy ủ giữ nóng và ẩm đều nhiều tuần. Đất vườn có được như vậy không?', 'A composting plant stays hot and damp for weeks. Is garden soil like that?') },
              { id: 'c', text: q('Lấy túi, dùng xong bỏ chung chai nhựa', 'Take it, then put it with the bottles'), feedback: q('Túi này không cùng loại nhựa với chai. Nấu lẫn hai loại thì mẻ nhựa tái chế ra sao?', 'This bag is a different plastic from the bottles. What happens to a batch when the two are melted together?') },
              { id: 'd', text: q('Lấy nhiều túi vì túi ngô không hại gì', 'Take several, as corn bags do no harm'), feedback: q('Con đọc lại câu thứ hai trên túi rồi nhìn xem quanh nhà có gì.', 'Read the second sentence on the bag again and think about what is near your home.') }
            ],
            explain: q('“Làm từ ngô” nói về nguyên liệu. “Phân huỷ được” còn cần đúng điều kiện. Nơi con ở chưa có điều kiện ấy, nên từ chối và dùng lại túi sẵn có là tốt nhất.', '“Made from corn” is about the raw material. Breaking down also needs the right conditions. Your area does not have them, so refusing and reusing the bag you own is best.')
          },
          {
            id: 'c9po-a3', type: 'open', kind: 'explain',
            prompt: q('Giả sử mỗi tuần nhà con bỏ đi 14 chai nước, 20 túi ni lông và 3 hộp nhựa mang về. Con chọn ba việc để bớt rác, mỗi việc ứng với chữ R nào? Làm việc nào trước, vì sao?', 'Suppose your home throws away 14 water bottles, 20 thin plastic bags and 3 takeaway boxes each week. Choose three ways to cut this waste and name the R for each. Which should come first, and why?'),
            points: [
              q('Ba việc cụ thể, gắn với chai, túi hoặc hộp trong đề', 'Three concrete actions about the bottles, bags or boxes'),
              q('Gọi đúng chữ R cho từng việc', 'The right R for each action'),
              q('Có lí do chọn việc làm trước, ví dụ nhiều món nhất hoặc chặn rác từ đầu', 'A reason for what comes first, such as the largest number or stopping waste at the start')
            ],
            model: q('Nhà con mang túi vải đi chợ và không nhận túi ni lông (Refuse, Reduce). Mỗi người dùng một bình nước nhiều lần (Reuse). Chai lỡ mua thì rửa sạch, đưa nơi thu gom có nhận (Recycle). Con bắt đầu từ túi, vì túi nhiều nhất và không nhận thì không có rác.', 'We take cloth bags to the market and refuse plastic ones (Refuse, Reduce). Each of us uses a refillable bottle (Reuse). Any bottles we do buy are rinsed and kept for a collector that accepts them (Recycle). I start with the bags, because there are the most of them and a bag we refuse makes no waste.'),
            explain: q('Con có thể chọn việc khác. Điều quan trọng là bớt từ đầu trước, rồi mới dùng lại và tái chế.', 'Your choices may differ. What matters is to cut waste at the start, then reuse, then recycle.')
          }
        ],
        mission: q('Cùng người lớn tìm 5 đồ nhựa ở nhà và xem kí hiệu dưới đáy. Con ghi lại số loại nhựa và món nào dùng được với đồ nóng. Món không ghi gì thì để đựng đồ nguội.', 'With an adult, find 5 plastic things at home and look underneath. Note the plastic number and which ones can take hot food. Keep any without a mark for cold things.')
      },

      review: {
        cards: [
          {
            id: 'c9po-r1',
            front: { vi: 'Phân biệt polymer, monomer và mắt xích?', en: 'Distinguish polymer, monomer, and repeat unit?' },
            back: { vi: 'Polymer có phân tử khối rất lớn do nhiều mắt xích nối nhau; phân tử nhỏ tạo ra nó là monomer.', en: 'A polymer is a giant molecule of linked repeat units made from small monomer molecules.' }
          },
          {
            id: 'c9po-r2',
            front: { vi: 'Monomer và mắt xích của PE và PP?', en: 'Monomers and repeat units of PE and PP?' },
            back: { vi: 'PE: ethylene (CH₂=CH₂) → –CH₂–CH₂–; PP: propylene (CH₂=CH–CH₃) → –CH₂–CH(CH₃)–.', en: 'PE: ethylene → –CH₂–CH₂–; PP: propylene → –CH₂–CH(CH₃)–.' }
          },
          {
            id: 'c9po-r3',
            front: { vi: 'Ba dạng cấu tạo mạch polymer?', en: 'Three polymer chain structures?' },
            back: { vi: 'Mạch không phân nhánh (amylose), mạch phân nhánh (amylopectin), mạng không gian (cao su lưu hoá).', en: 'Linear (amylose), branched (amylopectin), and cross-linked network (vulcanized rubber).' }
          },
          {
            id: 'c9po-r4',
            front: { vi: 'Phân biệt chất dẻo, tơ và cao su?', en: 'Distinguish plastics, fibers, and rubber?' },
            back: { vi: 'Chất dẻo có tính dẻo; tơ mạch không nhánh kéo được thành sợi; cao su có tính đàn hồi.', en: 'Plastics hold new shapes; fibers are linear and spin into threads; rubber is elastic.' }
          },
          {
            id: 'c9po-r5',
            front: { vi: 'Thành phần của vật liệu composite?', en: 'Components of a composite material?' },
            back: { vi: 'Gồm vật liệu cốt (tăng độ bền cơ học) và vật liệu nền (thường là polymer để liên kết).', en: 'Reinforcement material (mechanical strength) and matrix material (usually polymer binder).' }
          },
          {
            id: 'c9po-r6',
            front: { vi: '5 chữ R trong nguyên tắc 5R giảm rác nhựa?', en: 'What are the 5Rs for cutting plastic waste?' },
            back: { vi: 'Renew (Đổi mới), Refuse (Từ chối), Reduce (Giảm thiểu), Reuse (Tái sử dụng), Recycle (Tái chế).', en: 'Renew, Refuse, Reduce, Reuse, and Recycle.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Polymer', en: 'Polymers' }, url: 'https://www.youtube.com/watch?v=8cb9IbaQWSo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Chất dẻo, tơ, cao su', en: 'Plastics, fibres, rubber' }, url: 'https://www.youtube.com/watch?v=jkCjWNU_m7I' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dùng polymer an toàn', en: 'Using polymers safely' }, url: 'https://www.youtube.com/watch?v=qvZYBcVxSco' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem mô phỏng trùng hợp ethylene (EN)', en: 'Ethylene polymerization animation (EN)' }, url: 'https://www.youtube.com/results?search_query=addition%20polymerization%20ethylene%20polyethylene%20chemistry%20animation' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem phân loại vật liệu polymer (EN)', en: 'Polymer materials explained (EN)' }, url: 'https://www.youtube.com/results?search_query=natural%20vs%20synthetic%20polymers%20plastics%20fibers%20rubber%20explained' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
