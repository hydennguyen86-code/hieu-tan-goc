/* Lesson: c9-alkenes, v2. Sources read 2026-12-25:
 * - NOAA CAMEO Chemicals, ethylene: colourless gas with a sweet odour, boils at −154.7 °F (−103.7 °C), melts at −272.4 °F (−169.1 °C), highly
 *   flammable, burns in air from 2.75% to 28.6%: https://cameochemicals.noaa.gov/chemical/8655
 * - PubChem CID 6325 (HSDB, Hawley's), odour "sweet": https://pubchem.ncbi.nlm.nih.gov/compound/6325
 *   School books may say "no smell"; the lesson teaches a faint sweet smell and asks no question about it.
 * - Chemguide, halogenation of alkenes: bromine water loses its colour; in water most of the product is 2-bromoethanol, with some 1,2-dibromoethane,
 *   and the short equation with C₂H₄Br₂ is accepted at school level: https://chemguide.co.uk/organicprops/alkenes/halogenation.html
 * - University of Florida IFAS, ethylene and fruit ripening (search summary only): banana rooms use about 100 ppm, that is 1 part in 10,000; ripening
 *   bananas give off much ethylene: https://irrec.ifas.ufl.edu/postharvest/HOS_5085C/2024_lectures/06%20Ethylene%20&%20Fruit%20Ripening/06_Ethylene_&_Fruit_Ripening_2024-2.pdf
 * - UC Davis Postharvest (search summary only): avocados in a bag with an apple; keep ethylene producers apart, ventilate stores:
 *   https://postharvest.ucdavis.edu/node/7526 , https://postharvest.ucdavis.edu/node/7265
 * - Food Safety and Standards Authority of India, notices on calcium carbide (search summary only): it gives acetylene, with traces of arsenic and
 *   phosphorus, and is banned there for ripening fruit: https://pib.gov.in/PressReleasePage.aspx?PRID=2021025
 * - US NIOSH Pocket Guide, bromine: burns of eyes and skin, damage to the lungs (search summary only): https://www.cdc.gov/niosh/npg/npgd0064.html
 * - UNEP, plastic left outside can last up to a thousand years; PE does not biodegrade in the sea (search summary only):
 *   https://wedocs.unep.org/bitstream/handle/20.500.11822/25496/singleUsePlastic_sustainability.pdf
 * Mean bond energies used for "stronger, but not twice as strong": C–C about 347, C=C about 614 kJ/mol (standard tables).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e', GREY = '#334155', BR = '#9a3412';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function path(d, fill, line, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, line, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, line, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }

  /* Structural formulas. A letter sits on (x, y); a bond is one stroke of class "b", with data-n = 1 or 2 lines. */
  function atom(x, y, s, fill) { return '<g class="atom" data-at="' + s + ',' + x + ',' + y + '">' + same(x, y + 7, s, fill || (s === 'H' ? BLUE : s === 'Br' ? BR : INK), 23) + '</g>'; }
  function bond(x1, y1, x2, y2, n, color) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, flat = Math.abs(uy) < 0.8, a = Math.abs(ux) < 0.2 ? 14 : flat ? 18 : 20, d = '';
    (n === 2 ? [-4, 4] : [0]).forEach(function (o) {
      d += 'M' + r1(x1 + ux * a - uy * o) + ',' + r1(y1 + uy * a + ux * o) + ' L' + r1(x2 - ux * a - uy * o) + ',' + r1(y2 - uy * a + ux * o) + ' ';
    });
    return '<path class="b" data-n="' + n + '" data-ends="' + [x1, y1, x2, y2].join(',') + '" d="' + d.trim() + '" fill="none" stroke="' + (color || GREY) + '" stroke-width="3"/>';
  }
  var DIR = { u: [0, -46], d: [0, 46], l: [-50, 0], r: [50, 0] };
  /** a row of C atoms: hs = the sides that carry H, one string for each C; dbl = the bond after this C is double */
  function mol(x0, y, hs, dbl) {
    var s = '';
    hs.forEach(function (h, i) {
      var x = x0 + 66 * i;
      s += atom(x, y, 'C') + (i < hs.length - 1 ? bond(x, y, x + 66, y, i === dbl ? 2 : 1, i === dbl ? RED : GREY) : '');
      h.split('').forEach(function (k) { s += bond(x, y, x + DIR[k][0], y + DIR[k][1], 1) + atom(x + DIR[k][0], y + DIR[k][1], 'H'); });
    });
    return s;
  }

  /* ---------- hook ---------- */
  function banana(x, y, fill, k) { k = k || 1; return path('M' + r1(x - 30 * k) + ',' + r1(y - 14 * k) + ' Q' + r1(x - 4 * k) + ',' + r1(y + 42 * k) + ' ' + r1(x + 32 * k) + ',' + r1(y - 10 * k) + ' Q' + r1(x) + ',' + r1(y + 6 * k) + ' ' + r1(x - 30 * k) + ',' + r1(y - 14 * k) + ' Z', fill, GREY, 2); }
  function apple(x, y) { return circle(x, y, 17, '#ef4444', '#7f1d1d') + path('M' + x + ',' + (y - 17) + ' q2,-8 7,-10', null, '#78350f', 3); }
  var GREENB = '#86c06a', RIPE = '#fde047';
  var picHook = card(path('M28,52 l12,-10 12,10 12,-10 12,10 12,-10 12,10 V158 H28 Z', '#d6b98c', '#78350f') + banana(64, 92, GREENB) + apple(64, 132) +
    path('M146,158 H254 M158,158 V176 M242,158 V176', null, '#78350f', 5) + banana(200, 138, GREENB) + path('M150,62 Q164,48 178,62 Q192,76 206,62 Q220,48 234,62 M150,88 Q164,74 178,88 Q192,102 206,88 Q220,74 234,88', null, '#38bdf8', 4) +
    rect(288, 36, 88, 140, '#e2e8f0', GREY, 8) + path('M288,82 H376 M300,54 V68 M300,96 V120', null, GREY, 3) + banana(338, 140, GREENB) +
    lab(64, 202, 'Túi giấy', 'Paper bag') + lab(200, 202, 'Trên bàn', 'On a table') + lab(332, 202, 'Tủ lạnh', 'Fridge'), 240);

  /* ---------- the molecule ---------- */
  var picStruct = card(mol(80, 80, ['ud', 'ud'], 0) + mol(257, 80, ['udl', 'udr'], -1) + lab(110, 170, 'Khí ethylene', 'Ethylene gas', RED) + lab(292, 170, 'Khí ethane', 'Ethane gas'), 206);
  var picFormula = card(mol(80, 72, ['udl', 'ud', 'udr'], -1) + '<circle class="away" cx="30" cy="72" r="18" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="5 4"/><circle class="away" cx="146" cy="118" r="18" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    same(340, 80, 'C₃H₈') + S.arrow(340, 104, 340, 190, '#64748b') + mol(80, 226, ['ud', 'u', 'udr'], 0) + same(340, 234, 'C₃H₆', RED), 296);
  var picWeak = card(same(96, 109, 'C', INK, 34) + same(304, 109, 'C', INK, 34) + path('M126,88 H274', null, INK, 9) + path('M126,108 H274', null, RED, 3, ' stroke-dasharray="9 7"') +
    lab(200, 42, 'Liên kết bền', 'Strong bond') + lab(200, 144, 'Liên kết kém bền', 'Weaker bond', RED), 184);

  /* ---------- reactions ---------- */
  function tube(x, water, cls) {
    return path('M' + (x - 30) + ',40 V142 Q' + (x - 30) + ',166 ' + x + ',166 Q' + (x + 30) + ',166 ' + (x + 30) + ',142 V40', '#ffffff', GREY) + '<path class="' + cls + '" d="M' + (x - 28) + ',84 H' + (x + 28) + ' V142 Q' + (x + 28) + ',164 ' + x + ',164 Q' + (x - 28) + ',164 ' + (x - 28) + ',142 Z" fill="' + water + '"/>' +
      path('M' + (x + 62) + ',22 H' + x + ' V146', null, '#64748b', 5) + [[-12, 130], [13, 118], [-14, 104], [12, 98]].map(function (p) { return circle(x + p[0], p[1], 4, '#ffffff', '#64748b'); }).join('');
  }
  var picTubes = card(tube(96, '#fdba74', 'orange') + tube(286, '#f0f9ff', 'clear') + same(96, 198, 'CH₃–CH₃') + lab(96, 228, 'Còn màu', 'Still orange', AMBER) + same(286, 198, 'CH₂=CH₂') + lab(286, 228, 'Mất màu', 'Colour gone', BLUE), 264);
  var picAdd = card(mol(54, 68, ['ud', 'ud'], 0) + same(192, 76, '+') + atom(262, 68, 'Br') + atom(336, 68, 'Br') + bond(270, 68, 328, 68, 1, BR) + S.arrow(299, 104, 299, 172, '#64748b') +
    mol(124, 218, ['ul', 'ur'], -1) + bond(124, 218, 124, 264, 1, BR) + atom(124, 264, 'Br') + bond(190, 218, 190, 264, 1, BR) + atom(190, 264, 'Br'), 292);
  var picPoly = card(['66', '200', '334'].map(function (x) { return same(x, 46, 'CH₂=CH₂', RED, 21); }).join('') + same(133, 46, '+') + same(267, 46, '+') + S.arrow(200, 66, 200, 108, '#64748b') +
    '<rect x="14" y="120" width="372" height="42" rx="10" fill="#dcfce7"/>' + same(200, 149, '–CH₂–CH₂–CH₂–CH₂–CH₂–CH₂–', GREEN, 21) + same(200, 200, '(–CH₂–CH₂–)ₙ') + lab(200, 236, 'Nhựa polyethylene', 'Polyethylene plastic', GREEN), 272);
  /* beads: grey C, white H, red O */
  function bead(x, y, k) { return circle(x, y, k === 'h' ? 6 : 10, { c: '#475569', h: '#ffffff', o: '#f87171' }[k], GREY, k); }
  function co2(x, y) { return bead(x - 17, y, 'o') + bead(x + 17, y, 'o') + bead(x, y, 'c'); }
  function h2o(x, y) { return bead(x - 11, y + 9, 'h') + bead(x + 11, y + 9, 'h') + bead(x, y, 'o'); }
  var picBurn = card('<g class="left">' + bead(34, 60, 'h') + bead(34, 88, 'h') + bead(78, 60, 'h') + bead(78, 88, 'h') + bead(47, 74, 'c') + bead(66, 74, 'c') + [40, 74, 108].map(function (y) { return bead(130, y, 'o') + bead(148, y, 'o'); }).join('') + '</g>' +
    S.arrow(180, 74, 226, 74, '#64748b') + '<g class="right">' + co2(272, 52) + co2(272, 96) + h2o(344, 48) + h2o(344, 92) + '</g>' + path('M203,60 C216,44 212,38 203,20 C194,38 190,44 203,60 Z', '#fdba74', '#c2410c', 2) +
    same(200, 156, 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O', INK, 21), 180);

  /* ---------- in daily life ---------- */
  var picRipe = card(banana(80, 70, RIPE, 1.5) + banana(292, 48, GREENB, 1.1) + banana(330, 92, GREENB, 1.1) + [[142, 66], [160, 86], [176, 56], [194, 78], [214, 60], [232, 84], [150, 106], [206, 104]].map(function (p) { return circle(p[0], p[1], 5, '#fbcfe8', '#9d174d', 'gas'); }).join('') +
    same(188, 34, 'C₂H₄', '#9d174d') + lab(100, 146, 'Quả đang chín', 'Ripening fruit') + lab(312, 146, 'Quả xanh', 'Green fruit', GREEN), 182);
  function bag(x, y) { return path('M' + (x - 24) + ',' + (y - 20) + ' H' + (x + 24) + ' L' + (x + 28) + ',' + (y + 28) + ' H' + (x - 28) + ' Z M' + (x - 12) + ',' + (y - 20) + ' V' + (y - 38) + ' M' + (x + 12) + ',' + (y - 20) + ' V' + (y - 38), '#fecdd3', '#9f1239', 3); }
  var picUses = card(bag(54, 60) + lab(154, 62, 'Nhựa PE', 'PE plastic') + rect(214, 46, 62, 22, '#cbd5e1', GREY, 4) + '<ellipse cx="276" cy="57" rx="6" ry="11" fill="#475569"/>' + lab(343, 62, 'Ống PVC', 'PVC pipe', INK, 22) +
    path('M42,136 H66 V148 L76,160 V204 H32 V160 L42,148 Z', '#e0f2fe', GREY) + rect(34, 170, 40, 18, '#38bdf8') + lab(154, 172, 'Cồn', 'Alcohol') + path('M218,150 H264 V204 H218 Z', '#fef3c7', GREY) + path('M214,146 H268', null, GREY, 6) + lab(336, 172, 'Dung môi', 'Solvent', INK, 22), 222);
  function beach(x, sun) { return rect(x, 16, 176, 110, '#e0f2fe') + rect(x, 88, 176, 38, '#fde68a') + (sun ? path('M' + (x + 120) + ',98 q12,-26 24,0', '#a3e635', GREEN, 2) : '') + bag(x + 62, 78); }
  var picWaste = card(beach(14) + beach(210, true) + lab(102, 156, 'Hôm nay', 'Today') + lab(298, 156, 'Nhiều năm sau', 'Many years later'), 192);

  /* ---------- questions ---------- */
  var picP2 = card(path('M128,70 V192 Q128,206 142,206 H258 Q272,206 272,192 V70', '#ffffff', GREY) + '<path d="M130,106 H270 V192 Q270,204 258,204 H142 Q130,204 130,192 Z" fill="#fdba74"/>' + path('M20,56 H160 V186', null, '#64748b', 6) + path('M242,92 V56 H344', null, '#64748b', 6) + S.arrow(328, 56, 362, 56, '#64748b') +
    [[178, 178], [190, 150], [174, 128], [206, 170]].map(function (p) { return circle(p[0], p[1], 5, '#ffffff', '#64748b'); }).join('') + same(346, 102, '?', AMBER, 32) + lab(64, 100, 'Hai khí', 'Two gases') + lab(200, 236, 'Nhiều bromine', 'Plenty of bromine'), 270);
  function jar(x, name, f) { return rect(x - 30, 18, 60, 16, '#64748b', GREY, 4) + rect(x - 42, 34, 84, 104, '#f0f9ff', GREY, 12) + same(x, 80, name, AMBER, 24) + same(x, 118, f, INK, 21); }
  var picP3 = card(jar(54, 'X', 'C₆H₁₄') + jar(151, 'Y', 'C₆H₁₂') + jar(249, 'Z', 'C₅H₁₂') + jar(346, 'T', 'C₈H₁₆'), 156);
  function ringMol() {
    var P = [[200, 84], [146, 178], [254, 178]], s = '', k = Math.PI / 180;
    P.forEach(function (p, i) { s += atom(p[0], p[1], 'C') + bond(p[0], p[1], P[(i + 1) % 3][0], P[(i + 1) % 3][1], 1); });
    [[0, 215], [0, 325], [1, 180], [1, 90], [2, 0], [2, 90]].forEach(function (h) { var x = Math.round(P[h[0]][0] + 56 * Math.cos(h[1] * k)), y = Math.round(P[h[0]][1] + 56 * Math.sin(h[1] * k)); s += bond(P[h[0]][0], P[h[0]][1], x, y, 1) + atom(x, y, 'H'); });
    return s;
  }
  var picP6 = card(ringMol(), 266);
  function line(k, f, vi, en, fill, bg) { return rect(12, 10 + 62 * k, 376, 54, bg, fill, 12) + same(106, 45 + 62 * k, f, fill, 21) + lab(292, 33 + 62 * k, vi, en, INK, 22); }
  var picSummary = card(line(0, 'C=C', 'Một nối đôi', 'One double bond', RED, '#fef2f2') + line(1, 'CₙH₂ₙ', 'Mạch hở', 'Open chain', BLUE, '#eff6ff') + line(2, '+ Br₂', 'Nước mất màu', 'Colour goes', AMBER, '#fff7ed') + line(3, '(–CH₂–CH₂–)ₙ', 'Nhựa PE', 'PE plastic', GREEN, '#f0fdf4') + line(4, '+ 3O₂', 'Toả nhiệt', 'Gives heat', GREY, '#f1f5f9'), 326);

  KL.registerLesson({
    id: 'c9-alkenes',
    version: 2,
    minutes: 30,
    summary: q('Quả chín toả ra khí gì mà quả xanh bên cạnh cũng chín theo? Con tìm hiểu nối đôi trong phân tử khí ấy và những việc nó làm được.', 'What gas does ripe fruit give off that makes green fruit ripen too? Look at the double bond in its molecule and what it can do.'),
    terms: [
      { vi: 'alkene', en: 'alkene' },
      { vi: 'liên kết đôi', en: 'double bond' },
      { vi: 'ethylene', en: 'ethylene' },
      { vi: 'phản ứng cộng', en: 'addition reaction' },
      { vi: 'phản ứng trùng hợp', en: 'polymerization' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Alkene', en: 'Alkenes' }, url: 'https://www.youtube.com/watch?v=Tp3V2Jfcux4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Ethylene và phản ứng cộng', en: 'Ethylene and addition reactions' }, url: 'https://www.youtube.com/watch?v=9zz9mjyhQZ4' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Ứng dụng của ethylene', en: 'Uses of ethylene' }, url: 'https://www.youtube.com/watch?v=7h6cwysYqls' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Alkene và phép thử nước bromine (tiếng Anh)', 'Alkenes and bromine water test (English)'), url: search('alkenes ethylene bromine water test polymerization') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Trùng hợp ethylene thành nhựa PE (tiếng Anh)', 'Polymerization of ethylene into PE (English)'), url: search('addition polymerization ethene to polyethene chemistry') }
    ],
    steps: {
      hook: {
        scenario: q('Nhà con có nải chuối còn xanh. Con tách ba quả, để ở ba chỗ khác nhau rồi đợi vài ngày.', 'You have a bunch of green bananas. You take three, put them in three different places and wait a few days.'),
        figure: { svg: picHook, alt: q('Ba quả chuối xanh: một quả trong túi giấy cùng quả táo chín, một quả trên bàn có gió, một quả trong tủ lạnh.', 'Three green bananas: one in a paper bag with a ripe apple, one on a table in a breeze, one in a fridge.') },
        prompt: q('Con đoán quả nào chín trước?', 'Which banana do you think ripens first?'),
        options: [
          { text: q('Quả trong túi giấy cùng táo chín', 'The one in a paper bag with a ripe apple') },
          { text: q('Quả trên bàn, chỗ có gió mát', 'The one on the table in a cool breeze') },
          { text: q('Quả nằm trong ngăn mát tủ lạnh', 'The one on a shelf in the fridge') }
        ],
        answer: 0,
        reveal: q('Quả trong túi giấy thường chín trước. Táo chín toả ra khí ethylene, C₂H₄. Túi giấy giữ khí này quanh quả chuối, và chuối chín theo. Cũng chính chất khí ấy là nguyên liệu làm túi nilon.', 'The one in the paper bag usually ripens first. A ripe apple gives off ethylene gas, C₂H₄. The bag keeps the gas around the banana, and the banana ripens too. The same gas is used to make plastic bags.')
      },
      explore: {
        intro: q('**Nước bromine:** đoán màu nước thay đổi ra sao. **Đếm H:** đoán số H còn thiếu. Mỗi câu chỉ tính lần đoán đầu. Đây là thí nghiệm trên màn hình, con không làm thật.', '**Bromine water:** guess how the colour changes. **Count H:** guess how many H are missing. Only the first guess of each case counts. This is an on-screen test, not one to try for real.'),
        widget: 'c9-alkenes/bromine-test',
        tasks: [
          { id: 'c9al-t1', auto: true, text: q('Mở Nước bromine. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Bromine water. Guess right the first time in 4 different cases.') },
          { id: 'c9al-t2', auto: true, text: q('Mở Đếm H. Đoán đúng ngay lần đầu ở 4 câu khác nhau.', 'Open Count H. Guess right the first time in 4 different cases.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong phân tử', 'Inside the molecule'),
            items: [
              { svg: picStruct, alt: q('Ethylene có hai C nối nhau bằng hai gạch, mỗi C có hai H. Ethane có hai C nối bằng một gạch, mỗi C có ba H.', 'In ethylene two lines join the C atoms and each C has two H. In ethane one line joins them and each C has three H.'),
                text: q('Hai C của ethylene nối nhau bằng hai gạch, đó là liên kết đôi C=C. Mỗi C vẫn đủ bốn gạch như ở ethane.', 'Two lines join the C atoms of ethylene: a C=C double bond. Each C still has four bonds, as in ethane.') },
              { svg: picFormula, alt: q('Propane C₃H₈ bớt hai nguyên tử H thì hai C cạnh nhau nối thêm một gạch, thành propylene C₃H₆.', 'When propane C₃H₈ loses two H atoms, two neighbouring C atoms share one more bond: propylene C₃H₆.'),
                text: q('Có thêm một gạch giữa hai C thì bớt đi hai H. Alkane là CₙH₂ₙ₊₂, còn alkene là CₙH₂ₙ, n từ 2 trở lên.', 'One more bond between two C atoms means two fewer H. Alkanes are CₙH₂ₙ₊₂, alkenes are CₙH₂ₙ, with n from 2 up.') },
              { svg: picWeak, alt: q('Hai C nối nhau bằng một gạch đậm và một gạch đứt màu đỏ, gạch đỏ kém bền hơn.', 'Two C atoms joined by one thick line and one dashed red line; the red one is weaker.'),
                text: q('Trong nối đôi có một liên kết kém bền. Nó dễ đứt, để mỗi C gắn thêm được một nguyên tử khác.', 'One bond in the double bond is weaker. It breaks easily, so each C can hold one more atom.') }
            ]
          },
          {
            type: 'chain',
            title: q('Ethylene phản ứng thế nào?', 'How does ethylene react?'),
            items: [
              { svg: picTubes, alt: q('Ống có ethane sục qua vẫn màu da cam. Ống có ethylene sục qua mất màu.', 'The tube with ethane stays orange. The tube with ethylene loses its colour.'),
                text: q('Dẫn ethylene vào, nước bromine da cam mất màu. Ethane không có nối đôi nên nước bromine vẫn giữ màu.', 'Ethylene takes the orange colour out of bromine water. Ethane has no double bond, so the colour stays.') },
              { svg: picAdd, alt: q('Ethylene cộng một phân tử Br₂. Gạch kém bền đứt, mỗi C gắn thêm một Br.', 'Ethylene adds one Br₂ molecule. The weaker bond breaks and each C takes one Br.'),
                text: q('Gạch kém bền đứt, mỗi C nhận một Br: C₂H₄ + Br₂ → C₂H₄Br₂. Đó là phản ứng cộng.', 'The weaker bond breaks and each C takes a Br: C₂H₄ + Br₂ → C₂H₄Br₂. This is an addition reaction.') },
              { svg: picPoly, alt: q('Ba phân tử CH₂=CH₂ mở nối đôi rồi nối đuôi nhau thành đoạn mạch của nhựa polyethylene.', 'Three CH₂=CH₂ molecules open their double bonds and link up into a piece of polyethylene.'),
                text: q('Khi nóng, bị nén, có chất xúc tác, hàng nghìn phân tử ethylene cộng vào nhau thành nhựa PE. Đó là trùng hợp.', 'With heat, pressure and a catalyst, thousands of ethylene molecules add to each other to make PE plastic. This is polymerization.') },
              { svg: picBurn, alt: q('Một phân tử C₂H₄ và ba phân tử O₂ cháy thành hai phân tử CO₂ và hai phân tử H₂O.', 'One C₂H₄ molecule and three O₂ molecules burn into two CO₂ and two H₂O.'),
                text: q('Ethylene bén lửa rất nhanh. Giống alkane, nó cháy thành CO₂ và hơi nước, toả nhiều nhiệt.', 'Ethylene catches fire very easily. Like alkanes, it burns to CO₂ and water vapour and gives a lot of heat.') }
            ]
          },
          {
            type: 'chain',
            title: q('Ethylene quanh con', 'Ethylene around you'),
            items: [
              { svg: picRipe, alt: q('Quả chuối vàng toả ra các chấm khí C₂H₄, bay sang hai quả chuối xanh.', 'A yellow banana gives off dots of C₂H₄ gas that drift to two green bananas.'),
                text: q('Quả đang chín toả ethylene, quả gần đó chín theo. Trong 10 000 phần không khí chỉ cần khoảng 1 phần khí này.', 'Ripening fruit gives off ethylene, and fruit nearby ripens too. About 1 part in 10,000 parts of air is enough.') },
              { svg: picUses, alt: q('Túi nhựa PE, ống nhựa PVC, chai cồn, lọ dung môi.', 'A PE plastic bag, a PVC pipe, a bottle of alcohol, a jar of solvent.'),
                text: q('Nhà máy dùng ethylene để làm nhựa PE, nhựa PVC, ethylic alcohol (cồn), acetic acid và dung môi.', 'Factories turn ethylene into PE and PVC plastics, ethylic alcohol, acetic acid and solvents.') },
              { svg: picWaste, alt: q('Một túi nhựa trên bãi biển hôm nay; nhiều năm sau cỏ đã mọc mà túi vẫn còn đó.', 'A plastic bag on a beach today; many years later grass has grown but the bag is still there.'),
                text: q('Túi PE không tan trong nước, không độc nên tiện dùng. Vứt ra ngoài, nó có thể nằm đó hàng trăm năm.', 'PE bags do not dissolve in water and are not toxic, so they are handy. Thrown away, they can last for hundreds of years.') }
            ]
          },
          { type: 'callout', kind: 'warning', text: q('Bromine độc, gây bỏng da và hại phổi. Chỉ thầy cô làm thí nghiệm này trong tủ hút. Con không tự làm.', 'Bromine is toxic, burns skin and harms the lungs. Only a teacher does this test, in a fume cupboard. Never try it yourself.') },
          { type: 'callout', kind: 'warning', text: q('Đất đèn (CaC₂) gặp ẩm sinh acetylene, không phải ethylene. Khí này dễ cháy, lại hay lẫn chất độc. Đừng dùng đất đèn để ủ trái cây.', 'Calcium carbide (CaC₂) in damp air gives acetylene, not ethylene. That gas burns easily and often carries toxic impurities. Do not ripen fruit with it.') },
          { type: 'callout', kind: 'myth', text: q('“Hai gạch thì bền gấp đôi một gạch.” Chưa đúng. C=C bền hơn C–C nhưng chưa tới gấp đôi, vì gạch thứ hai yếu hơn.', '“Two lines are twice as strong as one.” Not quite. C=C is stronger than C–C, but not twice, because the second bond is weaker.') },
          { type: 'callout', kind: 'myth', text: q('“Ethylene là hoá chất lạ, quả sạch không có.” Không phải. Chuối, táo, bơ đều tự làm ra ethylene khi chín.', '“Ethylene is a strange chemical that clean fruit does not have.” Not so. Bananas, apples and avocados make it themselves as they ripen.') },
          { type: 'text', text: q('Ethylene là khí không màu, hầu như không tan trong nước, hoá lỏng ở −104 °C. Sách học của con có thể ghi khí này không mùi; tài liệu mới ghi nó có mùi nhẹ, hơi ngọt.', 'Ethylene is a colourless gas that hardly dissolves in water and turns liquid at −104 °C. Your school book may say it has no smell; newer sources give it a faint, sweet smell.') },
          { type: 'text', text: q('Trong nước bromine còn sinh ra chất khác có nhóm OH. Ở lớp 9, ta viết gọn bằng phương trình với C₂H₄Br₂.', 'In bromine water another product with an OH group forms too. In grade 9 we use the short equation with C₂H₄Br₂.') },
          {
            type: 'check',
            question: {
              id: 'c9al-c1', type: 'mcq',
              prompt: q('Bốn bạn viết công thức cấu tạo của một alkene có 4 nguyên tử C. Công thức nào viết đúng?', 'Four students write the structure of an alkene with 4 C atoms. Which one is written correctly?'),
              options: [
                { text: q('CH₃–CH=CH–CH₃', 'CH₃–CH=CH–CH₃'), correct: true, feedback: q('C nào cũng đủ bốn gạch, và có một nối đôi.', 'Every C has four bonds, and there is one double bond.') },
                { text: q('CH₃=CH–CH₂–CH₃', 'CH₃=CH–CH₂–CH₃'), feedback: q('Con đếm gạch ở C đầu tiên: ba gạch với H, rồi thêm nối đôi nữa là mấy?', 'Count the bonds of the first C: three to H, plus a double bond. How many is that?') },
                { text: q('CH₂=CH=CH–CH₃', 'CH₂=CH=CH–CH₃'), feedback: q('Con đếm gạch ở C thứ hai. Hai bên nó đều là nối đôi, lại còn một H.', 'Count the bonds of the second C. It has a double bond on each side and an H as well.') },
                { text: q('CH₃–CH₂–CH₂–CH₃', 'CH₃–CH₂–CH₂–CH₃'), feedback: q('C nào cũng đủ bốn gạch, nhưng con tìm xem nối đôi ở đâu.', 'Every C has four bonds, but look for the double bond.') }
              ],
              explain: q('Nối đôi tính là hai gạch. Mỗi C phải có tổng cộng đúng bốn gạch, không hơn không kém.', 'A double bond counts as two. Each C must have exactly four bonds in total, no more and no less.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Alkene có một nối đôi C=C, mạch hở, công thức CₙH₂ₙ; cộng Br₂ làm nước mất màu, trùng hợp thành nhựa PE, cháy toả nhiệt.', 'Alkenes have one C=C double bond, an open chain and formula CₙH₂ₙ; they add Br₂, ethylene makes PE plastic, and they burn with heat.'),
          caption: q('Một nối đôi, ba phản ứng.', 'One double bond, three reactions.')
        },
        keyPoints: [
          { svg: picFormula, alt: q('Propane bớt hai H thành propylene.', 'Propane minus two H gives propylene.'), text: q('Alkene là hydrocarbon mạch hở, có một nối đôi C=C, công thức CₙH₂ₙ.', 'Alkenes are open-chain hydrocarbons with one C=C bond, formula CₙH₂ₙ.') },
          { svg: picAdd, alt: q('Mỗi C của ethylene gắn thêm một Br.', 'Each C of ethylene takes one Br.'), text: q('Liên kết kém bền đứt, alkene cộng Br₂ nên nước bromine mất màu.', 'The weaker bond breaks, alkenes add Br₂ and bromine water loses colour.') },
          { svg: picPoly, alt: q('Các phân tử ethylene nối thành nhựa polyethylene.', 'Ethylene molecules link into polyethylene.'), text: q('Trùng hợp: nCH₂=CH₂ → (–CH₂–CH₂–)ₙ, nhựa PE.', 'Polymerization: nCH₂=CH₂ → (–CH₂–CH₂–)ₙ, PE plastic.') },
          { svg: picBurn, alt: q('C₂H₄ cháy với 3 phân tử O₂.', 'C₂H₄ burns with 3 O₂ molecules.'), text: q('Cháy: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O, toả nhiều nhiệt.', 'Burning: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O, with much heat.') }
        ],
        links: [
          { lesson: 'c9-organic-alkanes', note: q('Alkane chỉ có nối đơn. Con xem lại bài ấy để thấy một nối đôi làm khác đi những gì.', 'Alkanes have single bonds only. Look back at that lesson to see what one double bond changes.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c9al-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Hùng viết: “Phân tử propylene C₃H₆ có nhiều C hơn phân tử ethylene C₂H₄. Vậy 1 g propylene chứa nhiều C hơn 1 g ethylene.” Hùng sai ở đâu?', 'Hung writes: “A propylene molecule C₃H₆ has more C than an ethylene molecule C₂H₄. So 1 g of propylene holds more C than 1 g of ethylene.” Where is the mistake?'),
            options: [
              { text: q('Quên rằng số H cũng tăng theo cùng tỉ lệ', 'Forgot that H grows in the same proportion'), correct: true, feedback: q('Chất nào cũng cứ 1 C đi với 2 H, nên phần C trong 1 g như nhau.', 'Both have 2 H for every C, so 1 g holds the same share of C.') },
              { text: q('Đếm nhầm, propylene có ít C hơn ethylene', 'Miscounted: propylene has less C than ethylene'), feedback: q('Con nhìn chỉ số của C trong hai công thức. Hùng đếm chỗ này không nhầm.', 'Look at the numbers after C in the two formulas. Hung counted those correctly.') },
              { text: q('Quên rằng nối đôi cũng có khối lượng riêng', 'Forgot that a double bond has its own mass'), feedback: q('Gạch nối chỉ là cách vẽ liên kết. Khối lượng phân tử là tổng khối lượng các nguyên tử.', 'A line only stands for a bond. The mass of a molecule is the sum of its atoms.') },
              { text: q('Đếm nhầm, ethylene có nhiều H hơn propylene', 'Miscounted: ethylene has more H than propylene'), feedback: q('Con so lại chỉ số của H trong hai công thức nhé.', 'Compare the numbers after H in the two formulas.') }
            ],
            explain: q('Ethylene có 24/28 khối lượng là C, propylene có 36/42. Cả hai đều khoảng 85,7%. Mọi chất CₙH₂ₙ đều có cùng phần trăm này.', 'C makes up 24/28 of the mass of ethylene and 36/42 of propylene. Both are about 85.7%. Every CₙH₂ₙ has the same percentage.')
          },
          {
            id: 'c9al-p2', type: 'mcq', kind: 'what-if',
            figure: { svg: picP2, alt: q('Hỗn hợp hai khí đi vào đáy bình nước bromine, khí còn lại ra ở ống bên phải.', 'A mixture of two gases enters at the bottom of a flask of bromine water; what is left comes out on the right.') },
            prompt: q('Cô giáo dẫn thật chậm hỗn hợp ethane và ethylene qua bình có rất nhiều bromine. Khí nào đi ra ở đầu bên kia?', 'A teacher passes a mixture of ethane and ethylene very slowly through a flask with plenty of bromine. Which gas comes out at the other end?'),
            options: [
              { text: q('Chỉ có khí ethane', 'Only ethane'), correct: true, feedback: q('Khí kia đã cộng với bromine và ở lại trong bình.', 'The other gas added bromine and stayed in the flask.') },
              { text: q('Chỉ có khí ethylene', 'Only ethylene'), feedback: q('Con xem lại khí nào có thể gắn thêm Br vào phân tử của mình.', 'Check which gas can take extra Br atoms into its molecule.') },
              { text: q('Cả ethane và ethylene', 'Both of the gases'), feedback: q('Bromine rất nhiều, khí lại đi thật chậm. Có khí nào kịp phản ứng hết không?', 'There is plenty of bromine and the gas moves slowly. Would one of them be used up?') },
              { text: q('Không còn khí nào', 'No gas at all'), feedback: q('Như vậy cả hai khí đều phải phản ứng với bromine. Con xét cấu tạo từng khí.', 'That needs both gases to react with bromine. Check the structure of each one.') }
            ],
            explain: q('Phản ứng cộng cần nối đôi. Nhờ vậy có thể tách một alkene ra khỏi alkane, chứ không chỉ để nhận biết.', 'Addition needs a double bond. So this reaction can also remove an alkene from an alkane, not just detect it.')
          },
          {
            id: 'c9al-p3', type: 'mcq', kind: 'connect',
            figure: { svg: picP3, alt: q('Bốn lọ: X là C₆H₁₄, Y là C₆H₁₂, Z là C₅H₁₂, T là C₈H₁₆.', 'Four jars: X is C₆H₁₄, Y is C₆H₁₂, Z is C₅H₁₂, T is C₈H₁₆.') },
            prompt: q('Bốn lọ đựng hydrocarbon mạch hở, mỗi phân tử có nhiều nhất một nối đôi. Dựa vào nhãn, những lọ nào làm mất màu nước bromine?', 'Four jars hold open-chain hydrocarbons with at most one double bond per molecule. From the labels, which ones take the colour out of bromine water?'),
            options: [
              { text: q('Lọ Y và lọ T', 'Jars Y and T'), correct: true, feedback: q('Hai chất này có số H gấp đúng hai lần số C.', 'In these two, H is exactly twice C.') },
              { text: q('Lọ X và lọ Z', 'Jars X and Z'), feedback: q('Con so số H với hai lần số C. Hai lọ này có dạng CₙH₂ₙ₊₂.', 'Compare H with twice C. These two fit CₙH₂ₙ₊₂.') },
              { text: q('Lọ Y và lọ Z', 'Jars Y and Z'), feedback: q('Cùng có 12 H chưa nói lên điều gì. Con so số H với số C trong từng lọ.', 'Both have 12 H, but that alone says nothing. Compare H with C in each jar.') },
              { text: q('Chỉ có lọ T', 'Only jar T'), feedback: q('Con đã tìm được một lọ. Thử lại phép so số H và số C với ba lọ kia.', 'You found one. Compare H and C again in the other three.') }
            ],
            explain: q('Mạch hở mà có CₙH₂ₙ thì phân tử phải có một nối đôi. Dạng CₙH₂ₙ₊₂ đã đủ H, đó là alkane.', 'An open chain with CₙH₂ₙ must have one double bond. With CₙH₂ₙ₊₂ the chain is full of H: an alkane.')
          },
          {
            id: 'c9al-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một phân tử alkene có tất cả 12 nguyên tử, tính cả C lẫn H. Trong đó có bao nhiêu nguyên tử H?', 'An alkene molecule has 12 atoms in total, C and H together. How many of them are H?'),
            answer: 8,
            unit: q('nguyên tử H', 'H atoms'),
            wrongFeedback: q('Trong alkene, cứ 1 C đi với 2 H. Con chia các nguyên tử thành từng nhóm như thế.', 'In an alkene, every C goes with 2 H. Split the atoms into groups like that.'),
            explain: q('Mỗi nhóm có 1 C và 2 H, tức 3 nguyên tử. 12 : 3 = 4 nhóm, nên có 4 C và 8 H. Công thức là C₄H₈.', 'Each group has 1 C and 2 H, so 3 atoms. 12 : 3 = 4 groups, which gives 4 C and 8 H. The formula is C₄H₈.')
          },
          {
            id: 'c9al-p5', type: 'numeric', kind: 'compute',
            prompt: q('Đốt cháy hoàn toàn một lượng ethylene, người ta thu được 10 mol CO₂. Phản ứng đã dùng bao nhiêu mol O₂?', 'Some ethylene burns completely and gives 10 mol of CO₂. How many moles of O₂ were used?'),
            answer: 15,
            unit: q('mol', 'mol'),
            wrongFeedback: q('Con viết phương trình cháy đã cân bằng, rồi so hệ số của O₂ với hệ số của CO₂.', 'Write the balanced equation for burning, then compare the numbers in front of O₂ and CO₂.'),
            explain: q('C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. Cứ 2 mol CO₂ thì cần 3 mol O₂. Vậy 10 mol CO₂ cần 10 : 2 · 3 = 15 mol O₂.', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. Every 2 mol of CO₂ needs 3 mol of O₂. So 10 mol of CO₂ needs 10 : 2 · 3 = 15 mol of O₂.')
          },
          {
            id: 'c9al-p6', type: 'mcq', kind: 'explain',
            figure: { svg: picP6, alt: q('Phân tử X: ba nguyên tử C nối thành hình tam giác, mỗi C gắn hai H.', 'Molecule X: three C atoms joined in a triangle, each with two H.') },
            prompt: q('Chất X có công thức phân tử C₃H₆, cấu tạo như hình. X có phải là alkene không?', 'Substance X has the molecular formula C₃H₆ and the structure shown. Is X an alkene?'),
            options: [
              { text: q('Không, vì phân tử X không có nối đôi', 'No, because X has no double bond'), correct: true, feedback: q('Ba C khép thành vòng, giữa chúng toàn nối đơn.', 'The three C atoms close into a ring with single bonds only.') },
              { text: q('Có, vì công thức của X đúng dạng CₙH₂ₙ', 'Yes, because X fits the formula CₙH₂ₙ'), feedback: q('Công thức phân tử chưa cho biết các nguyên tử nối nhau ra sao. Con nhìn kĩ hình.', 'A molecular formula does not show how atoms are joined. Look closely at the picture.') },
              { text: q('Có, vì X chỉ gồm carbon và hydrogen', 'Yes, because X has only C and H'), feedback: q('Như thế mới đủ để gọi X là hydrocarbon. Methane cũng chỉ gồm C và H.', 'That only makes X a hydrocarbon. Methane has only C and H too.') },
              { text: q('Không, vì alkene chỉ có hai nguyên tử C', 'No, because alkenes have only two C'), feedback: q('Con nhớ lại propylene. Phân tử ấy có mấy C?', 'Think of propylene. How many C atoms does it have?') }
            ],
            explain: q('Alkene phải là mạch hở và có một nối đôi C=C. Mọi alkene đều là CₙH₂ₙ, nhưng không phải chất CₙH₂ₙ nào cũng là alkene.', 'An alkene must have an open chain and one C=C bond. Every alkene is CₙH₂ₙ, but not every CₙH₂ₙ is an alkene.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để xử lí mấy chuyện ở bếp, ở kho trái cây và trong nhà máy.', 'Use what you learned in a kitchen, a fruit store and a factory.'),
        questions: [
          {
            id: 'c9al-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ không dám bọc chuối bằng màng PE vì nghĩ: “Nhựa này làm từ ethylene, nó sẽ làm chuối chín ngay.” Con giải thích cho mẹ thế nào?', 'Mum will not wrap bananas in PE film. She thinks: “This plastic is made from ethylene, so it will ripen them at once.” What do you tell her?'),
            options: [
              { text: q('Ethylene đã thành chất khác, không còn là khí', 'The ethylene became a new substance, not a gas'), correct: true, feedback: q('Trùng hợp xong, nối đôi đã mở và chất mới là chất rắn.', 'After polymerization the double bonds are open and the new substance is solid.') },
              { text: q('Nhựa PE thật ra làm từ methane, không từ ethylene', 'PE is really made from methane, not from ethylene'), feedback: q('Con đọc lại tên đầy đủ của nhựa PE xem có chữ nào quen.', 'Read the full name of PE again. Do you see a familiar word?') },
              { text: q('Ethylene trong nhựa chỉ thoát ra khi gặp lạnh', 'Ethylene leaves the plastic only when it is cold'), feedback: q('Muốn thoát ra thì trong nhựa phải còn khí ethylene. Con nghĩ xem phản ứng đã làm gì với nó.', 'To leave, the gas would have to be there still. Think what the reaction did to it.') },
              { text: q('Ethylene chỉ làm chín được quả còn trên cây', 'Ethylene ripens only fruit that is still on the tree'), feedback: q('Con nhớ lại quả chuối đã hái, nằm trong túi giấy.', 'Remember the picked banana in the paper bag.') }
            ],
            explain: q('PE có tính chất khác hẳn ethylene. Có điều túi bọc kín vẫn giữ lại khí ethylene do chính quả chuối toả ra, nên bọc hở thì hơn.', 'PE behaves quite differently from ethylene. A tightly closed wrap does trap the ethylene the bananas give off themselves, though, so leave it a little open.')
          },
          {
            id: 'c9al-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Một xe chở bơ xanh đi xa hai ngày. Chủ hàng muốn bơ tới nơi vẫn còn cứng. Nên xếp bơ thế nào?', 'A lorry carries green avocados on a two-day trip. The owner wants them still hard on arrival. How should they be loaded?'),
            options: [
              { text: q('Thùng thoáng gió, để xa chuối chín', 'In an airy box, far from ripe bananas'), correct: true, feedback: q('Gió cuốn bớt ethylene đi, bơ lại không nhận thêm từ chuối.', 'Moving air carries ethylene away, and none arrives from the bananas.') },
              { text: q('Thùng đóng kín, để xa chuối chín', 'In a sealed box, far from ripe bananas'), feedback: q('Tránh xa chuối là tốt rồi. Nhưng bơ cũng tự toả ethylene, khí ấy đi đâu khi thùng kín?', 'Keeping away from bananas is good. But avocados give off ethylene too. Where does it go in a sealed box?') },
              { text: q('Thùng thoáng gió, để cạnh chuối chín', 'In an airy box, next to ripe bananas'), feedback: q('Gió giúp được phần nào. Con nghĩ thêm xem chuối chín toả ra gì suốt hai ngày.', 'The air helps a little. Now think what ripe bananas give off for two days.') },
              { text: q('Thùng đóng kín, để cạnh chuối chín', 'In a sealed box, next to ripe bananas'), feedback: q('Cách này giống chiếc túi giấy ở đầu bài. Lúc ấy con muốn quả chín nhanh hay chậm?', 'This is like the paper bag at the start. Did you want fast or slow ripening then?') }
            ],
            explain: q('Muốn chín chậm thì làm ngược với túi giấy, tức là giảm lượng ethylene quanh quả. Để mát cũng giúp quả chín chậm hơn.', 'To slow ripening, do the opposite of the paper bag and cut the ethylene around the fruit. Keeping it cool helps too.')
          },
          {
            id: 'c9al-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà máy cho ethylene cộng với nước, có acid làm xúc tác. Nước tách thành H và OH, mỗi phần gắn vào một C của nối đôi. Thu được chất nào?', 'A factory adds water to ethylene with an acid catalyst. Water splits into H and OH, and each part joins one C of the double bond. What forms?'),
            options: [
              { text: q('CH₃–CH₂–OH', 'CH₃–CH₂–OH'), correct: true, feedback: q('Một C nhận H, C kia nhận OH, nối đôi thành nối đơn.', 'One C takes H, the other takes OH, and the double bond becomes single.') },
              { text: q('CH₂=CH–OH', 'CH₂=CH–OH'), feedback: q('Ở đây nối đôi vẫn còn nguyên. Cộng xong thì liên kết kém bền phải thế nào?', 'Here the double bond is still there. What happens to the weaker bond in an addition?') },
              { text: q('HO–CH₂–CH₂–OH', 'HO–CH₂–CH₂–OH'), feedback: q('Chất này có hai nhóm OH. Một phân tử nước tách ra được mấy nhóm OH?', 'This has two OH groups. How many can one water molecule give?') },
              { text: q('CH₃–CH₃', 'CH₃–CH₃'), feedback: q('Con tìm xem nguyên tử O của nước đã đi đâu.', 'Look for the O atom of the water. Where did it go?') }
            ],
            explain: q('Đây là ethylic alcohol: C₂H₄ + H₂O → C₂H₆O. Cộng nước cũng giống cộng Br₂, chỉ khác hai phần gắn vào hai C.', 'This is ethylic alcohol: C₂H₄ + H₂O → C₂H₆O. Adding water works like adding Br₂; only the two parts that join the C atoms differ.')
          },
          {
            id: 'c9al-a4', type: 'open', kind: 'explain',
            prompt: q('Một chủ vựa định xả thật nhiều khí ethylene vào kho kín, rồi đốt bếp cho ấm để chuối chín thật nhanh. Con khuyên chủ vựa điều gì? Dùng tính chất của ethylene để giải thích.', 'A fruit seller plans to release a lot of ethylene into a closed store and light a stove to keep it warm, so that bananas ripen fast. What would you advise? Use the properties of ethylene.'),
            points: [
              q('Ethylene cháy được. Nhiều khí trộn với không khí trong kho kín, gặp lửa thì có thể nổ', 'Ethylene burns. A lot of it mixed with air in a closed store can explode near a flame'),
              q('Muốn chuối chín chỉ cần rất ít ethylene, xả thêm nhiều cũng không cần', 'Very little ethylene is enough to ripen bananas, so a lot more is not needed'),
              q('Nên bỏ bếp lửa, để người có chuyên môn chỉnh lượng khí và mở quạt thông gió', 'Take the stove away, and let a trained person set the amount of gas and the ventilation')
            ],
            model: q('Bác đừng đốt bếp trong kho. Ethylene cháy rất mạnh: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. Khí nhiều trong kho kín gặp lửa có thể nổ. Chuối chỉ cần khoảng 1 phần khí trong 10 000 phần không khí. Bác nhờ người có chuyên môn đặt lượng khí và thông gió. Bác cũng đừng thay bằng đất đèn.', 'Please do not light a stove in the store. Ethylene burns strongly: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. A lot of it in a closed store can explode near a flame. Bananas need only about 1 part of gas in 10,000 parts of air. Ask a trained person to set the gas and the ventilation. And do not use calcium carbide instead.'),
            explain: q('Trộn với không khí, ethylene cháy nổ được từ khoảng 3% trở lên. Lượng dùng để ủ chuối thấp hơn mức ấy vài trăm lần.', 'Mixed with air, ethylene can explode from about 3% up. The amount used to ripen bananas is hundreds of times lower.')
          }
        ],
        mission: q('Con lấy hai quả chuối xanh giống nhau. Một quả cho vào túi giấy cùng quả táo chín, một quả để ngoài. Mỗi ngày chụp ảnh hai quả, sau ba ngày thì so sánh. Con chỉ dùng trái cây, không dùng hoá chất.', 'Take two similar green bananas. Put one in a paper bag with a ripe apple and leave the other out. Take a photo of both every day and compare after three days. Use only fruit, no chemicals.')
      },
      review: {
        cards: [
          { id: 'c9al-r1', front: q('Alkene là gì? Công thức chung của alkene?', 'What is an alkene? Give its general formula.'), back: q('Hydrocarbon mạch hở có một liên kết đôi C=C; công thức chung CₙH₂ₙ (n ≥ 2).', 'Open-chain hydrocarbons with one C=C double bond; general formula CₙH₂ₙ (n ≥ 2).') },
          { id: 'c9al-r2', front: q('Tính chất vật lí cơ bản của ethylene?', 'Key physical properties of ethylene?'), back: q('Chất khí không màu, mùi nhẹ hơi ngọt, hầu như không tan trong nước (hoá lỏng -104 °C, hoá rắn -169 °C).', 'Colorless gas with a faint sweet smell, almost insoluble in water (liquefies -104 °C, solidifies -169 °C).') },
          { id: 'c9al-r3', front: q('Vì sao ethylene dễ tham gia phản ứng cộng?', 'Why does ethylene readily undergo addition?'), back: q('Vì trong liên kết đôi C=C có một liên kết kém bền, dễ bị phá vỡ khi phản ứng.', 'Because one bond in the C=C double bond is weaker and breaks easily.') },
          { id: 'c9al-r4', front: q('Viết phương trình cháy và phản ứng cộng bromine của ethylene.', 'Write the combustion and bromine addition equations of ethylene.'), back: q('C₂H₄ + 3O₂ → 2CO₂ + 2H₂O (t°); C₂H₄ + Br₂ → C₂H₄Br₂ (làm mất màu nước bromine).', 'C₂H₄ + 3O₂ → 2CO₂ + 2H₂O; C₂H₄ + Br₂ → C₂H₄Br₂ (decolorizes bromine water).') },
          { id: 'c9al-r5', front: q('Phản ứng trùng hợp ethylene tạo ra sản phẩm nào?', 'What does ethylene polymerization produce?'), back: q('nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (t°, p, xúc tác) tạo nhựa polyethylene (PE).', 'nCH₂=CH₂ → (–CH₂–CH₂–)ₙ (heat, pressure, catalyst) forming polyethylene (PE).') },
          { id: 'c9al-r6', front: q('Kể 4 ứng dụng chính của ethylene trong SGK.', 'Name 4 main textbook applications of ethylene.'), back: q('Sản xuất nhựa PE và PVC, tổng hợp ethylic alcohol, tổng hợp acetic acid, kích thích quả mau chín, làm dung môi.', 'Making PE and PVC plastics, synthesizing ethanol and acetic acid, ripening fruit, making solvents.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
