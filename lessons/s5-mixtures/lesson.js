/* [Opus] s5-mixtures - Hỗn hợp và dung dịch (Khoa học 5, Chủ đề Chất). Original text and drawings.
 * Builds on s4-water (salt and sugar dissolve, sand and oil do not): here the child names these as mixtures and
 * solutions and learns five ways to separate a mixture (sieve, filter paper, settling, magnet, drying in the sun).
 * Post-flood drinking water safety note grounded in Bộ Y tế (Vietnam MOH) & WHO household water treatment guidelines.
 * Pictures reuse the bench's drawing helpers (lessons/s5-mixtures/widgets.js), so the lesson and the bench look the same.
 * Picture classes (tests count them): see the header of widgets.js ("sand", "pebble", "iron", "salt", "pepper", "oil", "vap"...).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['s5-mixtures/separation-bench'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7c3aed', AMBER = '#b45309', BROWN = '#92400e';
  var WATER = '#7dd3fc';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 23, weight: 800, fill: fill || INK }; }
  function n1(v) { return +v.toFixed(1); }

  /* ---------- small drawing helpers ---------- */
  /** an eye with a slash: "cannot be seen" */
  function eyeOff(x, y) {
    return '<path d="M' + (x - 20) + ',' + y + ' Q' + x + ',' + (y - 16) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 16) + ' ' + (x - 20) + ',' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + INK + '"/><line x1="' + (x - 18) + '" y1="' + (y + 14) + '" x2="' + (x + 18) + '" y2="' + (y - 14) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function magnifier(cx, cy, r, inner) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff"/>' + inner +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#334155" stroke-width="5"/>' +
      '<line x1="' + n1(cx + r * 0.72) + '" y1="' + n1(cy + r * 0.72) + '" x2="' + n1(cx + r * 1.15) + '" y2="' + n1(cy + r * 1.15) + '" stroke="#334155" stroke-width="10" stroke-linecap="round"/>';
  }
  function hourglass(x, y) {
    return '<path d="M' + (x - 12) + ',' + y + ' L' + (x + 12) + ',' + y + ' L' + x + ',' + (y + 18) + ' L' + (x + 12) + ',' + (y + 36) + ' L' + (x - 12) + ',' + (y + 36) + ' L' + x + ',' + (y + 18) + ' Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 7) + ',' + (y + 32) + ' L' + (x + 7) + ',' + (y + 32) + ' L' + x + ',' + (y + 24) + ' Z" fill="#d97706"/>';
  }
  /** a glass of a liquid mixture: 'stirred' or 'settled' */
  function glass(mix, cx, b, wt, wb, h, level, state, seed) {
    var V = D.vessel(cx, b, wt, wb, h);
    return D.liquidIn(V, mix, level, state, seed) + V.outline();
  }
  /** a glass of sugar water (a solution: clear, nothing to see) */
  function sugarGlass(cx, b, wt, wb, h, level) {
    var V = D.vessel(cx, b, wt, wb, h);
    return V.body(3, level, '#e0f2fe', 0.9, 'water') + V.surface(level) + V.outline();
  }
  function leader(x1, y1, x2, y2) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="' + x1 + '" cy="' + y1 + '" r="4" fill="' + MUTED + '"/>'; }

  /* ---------- scenes (no labels), reused in cards and small in the summary map ---------- */
  function saltFieldInner() {   // sea water let into shallow fields; the sun dries them; salt is left in the last one
    var s = '<path d="M0,120 L84,120 L84,214 L16,214 Q0,214 0,198 Z" fill="' + WATER + '" fill-opacity="0.85"/>';
    s += '<path d="M6,136 q10,-8 20,0 t20,0 t20,0 M6,160 q10,-8 20,0 t20,0 t20,0" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += D.sun(240, 40, 20);
    s += '<rect class="water" x="84" y="164" width="14" height="12" fill="' + WATER + '" fill-opacity="0.85"/>';
    [[96, 0.95], [196, 0.55]].forEach(function (f) {
      s += '<rect x="' + f[0] + '" y="150" width="88" height="34" fill="#a8a29e" stroke="#57534e" stroke-width="3"/>';
      s += '<rect class="water" x="' + (f[0] + 4) + '" y="' + (154 + Math.round((1 - f[1]) * 22)) + '" width="80" height="' + (26 - Math.round((1 - f[1]) * 22)) + '" fill="' + WATER + '" fill-opacity="0.85"/>';
    });
    s += '<rect x="296" y="150" width="88" height="34" fill="#a8a29e" stroke="#57534e" stroke-width="3"/>';
    [[318, 16], [340, 20], [362, 16]].forEach(function (p) {
      s += '<path class="salt" d="M' + (p[0] - p[1]) + ',152 Q' + p[0] + ',' + (152 - p[1] * 1.7) + ' ' + (p[0] + p[1]) + ',152 Z" fill="#ffffff" stroke="#64748b" stroke-width="2"/>';
    });
    s += D.arrow(176, 136, 210, 136, BLUE, 4) + D.arrow(276, 136, 310, 136, BLUE, 4);
    [[116, 124], [146, 108], [222, 124], [252, 108], [130, 86], [176, 96]].forEach(function (p) { s += D.vap(p[0], p[1]); });
    return s;
  }
  function twoCupsInner() {   // sand + water (cloudy, sand sinking) next to salt + water (clear)
    return glass('sand-water', 100, 196, 120, 98, 140, 104, 'stirred', 5) + glass('salt-water', 300, 196, 120, 98, 140, 104, 'stirred');
  }

  /* ---------- hook: salt water poured into a filter-paper funnel ---------- */
  var figHook = card(D.scene('salt-water', 'filter', { blank: true }) +
    '<path d="M28,52 L44,52 L44,40 Q44,28 36,28 Q28,28 28,40 Z" fill="#ffffff" stroke="#475569" stroke-width="2.5"/><circle cx="33" cy="36" r="1.6" fill="#475569"/><circle cx="39" cy="38" r="1.6" fill="#475569"/>' +
    D.saltCrystal(40, 66, 5) + D.saltCrystal(48, 80, 5) + D.saltCrystal(58, 92, 5) +
    T(372, 84, '?', '?', { size: 40, weight: 800, fill: PURPLE }) + T(352, 186, '?', '?', { size: 40, weight: 800, fill: PURPLE }) +
    T(74, 246, 'nước muối', 'salt water', lbl(BLUE)) + T(270, 246, 'giấy lọc', 'filter paper', lbl(INK)), 280);

  /* ---------- chain 1: a mixture keeps each substance as it was ---------- */
  var picGravelSand = (function () {
    var s = D.tray('gravel-sand', 130, 170, 220, 'both', 13);
    var inner = D.pebble(318, 76, 20, 1) + D.pebble(282, 104, 13, 2);
    [[290, 70], [300, 82], [346, 98], [334, 112], [316, 118], [350, 80], [300, 124], [270, 86]].forEach(function (p) { inner += D.sandGrain(p[0], p[1]).replace('r="3.2"', 'r="5"'); });
    s += magnifier(312, 96, 52, inner);
    return card(s + T(130, 216, 'sỏi + cát', 'pebbles + sand', lbl(BROWN)), 250);
  })();
  var picSaltPepper = (function () {
    var s = '<ellipse cx="120" cy="168" rx="96" ry="22" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
      '<path d="M44,164 Q120,104 196,164 Z" fill="#f1f5f9"/>';
    var r = D.rng(91), i;
    for (i = 0; i < 30; i++) { var u = r() * 2 - 1; s += D.saltCrystal(120 + u * 66, 164 - r() * 40 * (1 - u * u), 6); }
    for (i = 0; i < 18; i++) { var v = r() * 2 - 1; s += D.pepper(120 + v * 66, 164 - r() * 40 * (1 - v * v)); }
    var inner = '';
    [[284, 62], [306, 92], [330, 58], [338, 96], [292, 108]].forEach(function (p) { inner += D.saltCrystal(p[0], p[1], 12); });
    [[304, 50], [318, 76], [286, 86], [316, 112], [350, 78]].forEach(function (p) { inner += D.pepper(p[0], p[1]).replace('r="2.8"', 'r="6"'); });
    s += magnifier(312, 80, 50, inner);
    return card(s + T(120, 220, 'muối tiêu', 'salt and pepper', lbl(INK)) + T(300, 170, 'vẫn như cũ', 'still the same', lbl(BLUE)), 256);
  })();
  var picOilWater = card(glass('oil-water', 96, 190, 112, 92, 140, 106, 'stirred', 3) + D.arrow(160, 130, 206, 130, MUTED, 4) + hourglass(183, 70) +
    glass('oil-water', 274, 190, 112, 92, 140, 106, 'settled') + leader(314, 92, 340, 92) + T(366, 99, 'dầu', 'oil', lbl(AMBER)) +
    T(96, 224, 'vừa khuấy', 'just stirred', lbl(INK)) + T(274, 224, 'để yên', 'left still', lbl(INK)), 260);

  /* ---------- chain 2: a solution ---------- */
  var picTwoCups = card(twoCupsInner() + T(100, 40, 'đục', 'cloudy', lbl(BROWN)) + T(300, 40, 'trong', 'clear', lbl(BLUE)) +
    T(100, 226, 'cát + nước', 'sand + water', lbl(INK)) + T(300, 226, 'muối + nước', 'salt + water', lbl(INK)), 262);
  var picHiddenSalt = (function () {   // a heap of salt goes into the water; the eye no longer finds it
    var s = '<ellipse cx="90" cy="186" rx="62" ry="12" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><path class="salt-heap" d="M48,184 Q90,122 132,184 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>';
    s += D.arrow(164, 150, 204, 150, MUTED, 4) + glass('salt-water', 290, 196, 120, 98, 136, 100, 'stirred') + eyeOff(290, 40);
    return card(s + T(90, 228, 'muối', 'salt', lbl(INK)) + T(290, 228, 'nước muối', 'salt water', lbl(INK)), 262);
  })();
  var picEvenSugar = (function () {
    var s = sugarGlass(120, 214, 118, 98, 196, 176);
    [52, 116, 180].forEach(function (y) {   // sugar at the top, in the middle and at the bottom
      s += leader(140, y, 236, y) + T(290, y + 2, 'đường', 'sugar', lbl(GREEN));
    });
    return card(s + T(350, 120, '=', '=', { size: 40, weight: 800, fill: GREEN }), 232);
  })();
  var picCheckCups = card(glass('sand-water', 70, 184, 96, 78, 124, 92, 'settled') + sugarGlass(200, 184, 96, 78, 124, 92) +
    glass('oil-water', 330, 184, 96, 78, 124, 92, 'settled') +
    T(70, 220, 'cát', 'sand', lbl(BROWN)) + T(200, 220, 'đường', 'sugar', lbl(BLUE)) + T(330, 220, 'dầu ăn', 'oil', lbl(AMBER)), 256);

  /* ---------- chain 3: five ways to separate (the bench's own pictures) ---------- */
  function toolCard(mix, method, vi, en) { return card(D.scene(mix, method) + T(270, 248, vi, en, lbl(INK)), 282); }
  var picSieve = toolCard('gravel-sand', 'sieve', 'rây', 'sieve');
  var picFilter = toolCard('sand-water', 'filter', 'giấy lọc', 'filter paper');
  var picSettle = toolCard('oil-water', 'settle', 'để lắng, hớt dầu', 'settle, scoop off');
  var picMagnet = toolCard('iron-sand', 'magnet', 'nam châm', 'magnet');
  var picSun = toolCard('salt-water', 'sun', 'phơi nắng', 'dry in the sun');
  var figSaltFilter = card(D.scene('salt-water', 'filter') +
    T(74, 248, 'nước muối', 'salt water', lbl(BLUE)) + T(270, 248, 'vẫn là nước muối', 'still salt water', lbl(BLUE)), 282);
  /* p-filter-error: clean paper, clear water, no result printed */
  var picCleanPaper = card('<path d="M110,44 L250,44 L190,120 L190,150 L170,150 L170,120 Z" fill="#f8fafc" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M126,50 L234,50 L184,114 L176,114 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-linejoin="round"/>' + D.drop(180, 166, 5) +
    '<path class="water" d="M139,204 L144,254 L216,254 L221,204 Z" fill="' + WATER + '" fill-opacity="0.55"/><path d="M139,204 L221,204" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<path d="M135,172 L144,256 L216,256 L225,172" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
    T(318, 76, 'giấy lọc', 'filter paper', lbl(INK)) + T(314, 220, 'nước trong', 'clear water', lbl(BLUE)), 276);
  /* c-iron: a bin of dry sawdust with a few nails in it */
  var picNailBin = (function () {
    var s = '<path d="M70,92 Q96,54 130,66 Q168,38 206,60 Q246,40 276,64 Q312,56 330,92 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M60,90 L340,90 L322,200 L78,200 Z" fill="#fde68a" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>';
    [[100, 80], [170, 72], [222, 78], [246, 58], [312, 80]].forEach(function (p) { s += '<path class="shaving" d="M' + (p[0] - 7) + ',' + p[1] + ' q4,-6 8,0 t8,0" fill="none" stroke="#b45309" stroke-width="2.5"/>'; });
    [[136, 78, -28], [204, 72, 18], [284, 72, -12]].forEach(function (p) {
      s += '<g class="nail" transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')"><path d="M-22,0 L22,0" stroke="#64748b" stroke-width="5" fill="none"/><path d="M-22,-7 L-22,7" stroke="#334155" stroke-width="5" fill="none"/></g>';
    });
    return card(s + T(200, 140, 'mùn cưa lẫn đinh sắt', 'sawdust and iron nails', lbl(BROWN)), 220);
  })();
  var figSaltField = card(saltFieldInner() + T(62, 238, 'nước biển', 'sea water', lbl(BLUE)) + T(340, 216, 'muối', 'salt', lbl(INK)), 274);
  var picSaltPanCompare = (function () {
    var s = D.sun(200, 40, 20);
    s += '<path d="M26,104 q24,-10 48,0 t48,0 M286,98 q24,-10 48,0 t42,0" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>';
    s += '<rect x="22" y="158" width="176" height="32" rx="4" fill="#a8a29e" stroke="#57534e" stroke-width="3"/>';
    s += '<rect class="water" x="28" y="164" width="164" height="20" fill="' + WATER + '" fill-opacity="0.85"/>';
    s += '<rect x="264" y="112" width="80" height="78" rx="4" fill="#a8a29e" stroke="#57534e" stroke-width="3"/>';
    s += '<rect class="water" x="270" y="120" width="68" height="64" fill="' + WATER + '" fill-opacity="0.85"/>';
    s += T(110, 222, 'ô nông, rộng', 'shallow, wide', lbl(BLUE)) + T(304, 222, 'hố sâu, hẹp', 'deep, narrow', lbl(MUTED));
    return card(s, 258);
  })();

  /* ---------- summary map: mixture / solution on top, the five tools and the salt fields below ---------- */
  var figMap = (function () {
    var W = 400, H = 768, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    s += '<rect x="8" y="8" width="384" height="244" rx="18" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 42, 'hỗn hợp', 'mixture', lbl(INK, 28));
    s += glass('sand-water', 110, 196, 100, 82, 112, 86, 'stirred', 5) + glass('salt-water', 290, 196, 100, 82, 112, 86, 'stirred');
    s += T(110, 222, 'cát không tan', 'sand: not dissolved', lbl(BROWN)) + T(290, 222, 'dung dịch', 'solution', lbl(BLUE));
    s += D.arrow(200, 254, 200, 272, BLUE, 4);
    var cells = [
      [D.scene('gravel-sand', 'sieve'), 'rây', 'sieve'],
      [D.scene('sand-water', 'filter'), 'giấy lọc', 'filter paper'],
      [D.scene('oil-water', 'settle'), 'để lắng', 'let it settle'],
      [D.scene('iron-sand', 'magnet'), 'nam châm', 'magnet'],
      [D.scene('salt-water', 'sun'), 'phơi nắng', 'dry in the sun'],
      [saltFieldInner(), 'ruộng muối', 'salt fields']
    ];
    cells.forEach(function (c, i) {
      var x = 8 + (i % 2) * 196, y = 274 + Math.floor(i / 2) * 164;
      s += '<rect x="' + x + '" y="' + y + '" width="188" height="158" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += '<g transform="translate(' + (x + 6) + ' ' + (y + 4) + ') scale(0.44)">' + c[0] + '</g>';
      s += T(x + 94, y + 126, c[1], c[2], lbl(INK, 23));
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's5-mixtures',
    version: 5,
    minutes: 30,
    summary: q('Lọc nước muối qua giấy lọc thì giữ lại được muối không? Con cùng tìm cách tách các chất ra khỏi hỗn hợp.', 'Can filter paper hold back the salt in salt water? Find out how to separate the substances in a mixture.'),

    terms: [
      { vi: 'hỗn hợp', en: 'mixture', note: q('hai hay nhiều chất trộn lẫn, mỗi chất vẫn giữ nguyên tính chất riêng', 'two or more substances mixed together; each keeps its own properties') },
      { vi: 'dung dịch', en: 'solution', note: q('hỗn hợp trong đó một chất hoà tan đều vào chất lỏng, như nước muối', 'a mixture where one substance dissolves evenly in a liquid, like salt water') },
      { vi: 'hoà tan', en: 'dissolve', note: q('tan đều vào chất lỏng, mắt không còn nhìn thấy', 'spread evenly through a liquid so you can no longer see it') },
      { vi: 'rây', en: 'sieve', note: q('lưới có lỗ để hạt nhỏ lọt qua, hạt to ở lại', 'a mesh with holes: small grains fall through, big ones stay') },
      { vi: 'lọc, giấy lọc', en: 'filter, filter paper', note: q('giữ hạt chất rắn không tan, cho nước đi qua', 'holds back grains that do not dissolve and lets the water through') },
      { vi: 'để lắng', en: 'let it settle', note: q('để yên cho chất nặng chìm xuống, chất nhẹ nổi lên', 'leave it still so heavy things sink and light things float up') },
      { vi: 'gạn, hớt', en: 'pour off, scoop off', note: q('rót phần nước trong ra, hoặc múc lớp nổi trên mặt', 'pour off the clear liquid, or scoop off the layer on top') },
      { vi: 'nam châm', en: 'magnet', note: q('hút vật bằng sắt, không hút cát, nhôm, nhựa', 'pulls things made of iron, not sand, aluminium or plastic') },
      { vi: 'mạt sắt', en: 'iron filings', note: q('những vụn sắt rất nhỏ', 'very small bits of iron') },
      { vi: 'bay hơi', en: 'evaporation', note: q('nước lỏng thành hơi nước bay đi, chất đã tan ở lại', 'liquid water turns into vapour and leaves; what was dissolved stays') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'MiHi STUDY - Học nhanh Nhớ lâu', verified: '2026-12-16',
        title: { vi: 'Hoạt hình 3D phân biệt hỗn hợp, dung dịch và phơi lấy muối', en: '3D animation on mixtures, solutions, and salt drying' },
        url: 'https://www.youtube.com/watch?v=M0YJDZ43wfE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phân biệt hỗn hợp, dung dịch và tách muối bằng đun nóng', en: 'Mixtures, solutions, and separating salt by heating' },
        url: 'https://www.youtube.com/watch?v=bp3Pj1bXAeA' },
      { kind: 'video', lang: 'vi', source: 'Học 1 biết 10', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm trộn các chất tạo hỗn hợp giữ nguyên tính chất', en: 'Hands-on experiment making mixtures that keep traits' },
        url: 'https://www.youtube.com/watch?v=s6LoAwSpzB4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Hỗn hợp và dung dịch (tiếng Anh)', 'Mixtures and solutions for kids (English)'),
        url: search('mixtures and solutions for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách tách hỗn hợp (tiếng Anh)', 'Separating mixtures for kids (English)'),
        url: search('separating mixtures for kids sieve filter magnet evaporation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Con khuấy một thìa muối vào cốc nước, nước trong veo. Rồi con đổ cốc nước muối qua một cái phễu có lót giấy lọc.',
          'You stir a spoon of salt into a glass of water, and the water is clear. Then you pour it through a funnel lined with filter paper.'),
        figure: { svg: figHook, alt: q('Cốc nước muối bên trái. Bên phải là phễu lót giấy lọc đặt trên một cái cốc rỗng. Có dấu hỏi cạnh phễu và cạnh cốc.', 'A glass of salt water on the left. On the right, a funnel lined with filter paper over an empty glass. Question marks beside the funnel and beside the glass.') },
        prompt: q('Muối sẽ ở đâu?', 'Where will the salt end up?'),
        options: [
          { text: q('Giữ lại thành lớp trắng trên giấy lọc', 'It stays as a white layer on the paper') },
          { text: q('Đi qua giấy lọc xuống cốc cùng nước', 'Through the paper into the glass below') },
          { text: q('Biến mất hoàn toàn vì muối đã tan hết', 'It disappears completely once dissolved') }
        ],
        answer: 1,
        reveal: q('Muối đi qua giấy lọc cùng với nước. Muối đã tan thành những phần rất nhỏ, nhỏ hơn lỗ của giấy lọc. Nước dưới cốc vẫn là nước muối. Muốn lấy lại muối, con phải để nước bay hơi.',
          'The salt goes through the filter paper with the water. Dissolved salt is in pieces far smaller than the holes in the paper. The water in the glass is still salt water. To get the salt back, let the water evaporate.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Bàn tách chất:** chọn hỗn hợp, chọn dụng cụ, đoán chuyện gì xảy ra rồi mới xem. Mỗi cặp chỉ tính lần đoán đầu.', '**Separation bench:** pick a mixture and a tool, and predict what happens before you look. Only the first guess of each pair counts.'),
        widget: 's5-mixtures/separation-bench',
        tasks: [
          { id: 'filter-sand', auto: true, text: q('Chọn cát + nước và giấy lọc. Đoán đúng ngay lần đầu.', 'Choose sand + water and filter paper. Get it right at the first guess.') },
          { id: 'salt-filter', auto: true, text: q('Chọn muối + nước và giấy lọc. Đoán đúng ngay lần đầu.', 'Choose salt + water and filter paper. Get it right at the first guess.') },
          { id: 'salt-sun', auto: true, text: q('Vẫn muối + nước, đổi sang phơi nắng. Đoán đúng ngay lần đầu.', 'Still salt + water, but dry it in the sun. Get it right at the first guess.') },
          { id: 'magnet', auto: true, text: q('Chọn mạt sắt + cát và nam châm. Đoán đúng ngay lần đầu.', 'Choose iron filings + sand and the magnet. Get it right at the first guess.') },
          { id: 'oil-settle', auto: true, text: q('Chọn dầu ăn + nước và để lắng. Đoán đúng ngay lần đầu.', 'Choose oil + water and let it settle. Get it right at the first guess.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Trộn các chất với nhau thì sao?', 'What happens when you mix substances?'), items: [
            { svg: picGravelSand, alt: q('Khay sỏi trộn với cát. Kính lúp cho thấy viên sỏi vẫn là sỏi, hạt cát vẫn là cát.', 'A tray of pebbles mixed with sand. A magnifier shows the pebbles are still pebbles and the sand is still sand.'),
              text: q('Trộn sỏi với cát, ta được hỗn hợp. Mỗi chất vẫn như cũ.', 'Mix pebbles and sand: you get a mixture. Each one stays the same.') },
            { svg: picSaltPepper, alt: q('Đĩa muối tiêu: hạt muối trắng lẫn hạt tiêu đen. Kính lúp cho thấy hạt muối vẫn trắng, hạt tiêu vẫn đen.', 'A dish of salt and pepper: white salt and black pepper grains. A magnifier shows the salt is still white and the pepper still black.'),
              text: q('Trộn muối với tiêu: vẫn thấy hạt muối trắng, hạt tiêu đen.', 'Mix salt and pepper: you still see white salt and black pepper.') },
            { svg: picOilWater, alt: q('Cốc dầu ăn và nước vừa khuấy có giọt dầu lơ lửng. Để yên một lúc, dầu nổi thành lớp vàng trên mặt nước.', 'A glass of oil and water just stirred, with drops of oil. Left still for a while, the oil floats up as a yellow layer.'),
              text: q('Dầu ăn khuấy với nước rồi để yên, dầu lại nổi lên.', 'Stir oil into water and wait: the oil floats up again.') }
          ] },
          { type: 'text', text: q('**Hỗn hợp** gồm hai hay nhiều chất trộn lẫn, mỗi chất vẫn giữ nguyên tính chất riêng.', 'A **mixture** is two or more substances mixed together. Each one keeps its own properties.') },
          { type: 'chain', title: q('Dung dịch khác gì?', 'What is special about a solution?'), items: [
            { svg: picTwoCups, alt: q('Hai cốc đã khuấy. Cốc cát và nước đục, hạt cát lắng xuống đáy. Cốc muối và nước trong, không thấy muối.', 'Two stirred glasses. Sand and water is cloudy and the sand sinks. Salt and water is clear; no salt can be seen.'),
              text: q('Cát không tan, nước đục rồi cát lắng. Muối tan hết, nước trong.', 'Sand does not dissolve: cloudy, then it sinks. Salt dissolves: the water is clear.') },
            { svg: picHiddenSalt, alt: q('Đống muối trắng, mũi tên chỉ sang cốc nước muối trong veo. Phía trên cốc có con mắt bị gạch: không nhìn thấy muối nữa.', 'A heap of white salt and an arrow to a clear glass of salt water. Above the glass, a crossed-out eye: the salt can no longer be seen.'),
              text: q('Khuấy tan rồi, mắt không thấy muối. Muối vẫn ở trong nước.', 'Once it dissolves you cannot see the salt. It is still in the water.') },
            { svg: picEvenSugar, alt: q('Cốc nước đường. Ở trên, ở giữa, ở dưới đều có đường như nhau.', 'A glass of sugar water. There is just as much sugar at the top, in the middle and at the bottom.'),
              text: q('Trên, giữa, dưới đều có đường. Nước đường là một dung dịch.', 'Sugar is at the top, middle and bottom alike. Sugar water is a solution.') }
          ] },
          { type: 'text', text: q('**Dung dịch** là hỗn hợp trong đó một chất hoà tan đều vào chất lỏng, như nước muối, nước đường.', 'A **solution** is a mixture where one substance dissolves evenly in a liquid, like salt water or sugar water.') },
          { type: 'check', question: { id: 'c-which-solution', type: 'mcq',
            prompt: q('An pha ba cốc rồi để yên 10 phút. Không nếm, An nhìn dấu hiệu nào để tìm ra cốc dung dịch?', 'An mixes three glasses and waits 10 minutes. Without tasting, which sign shows the solution?'),
            figure: { svg: picCheckCups, alt: q('Ba cốc: cát và nước có lớp cát dưới đáy; nước đường trong; dầu ăn và nước có lớp dầu trên mặt.', 'Three glasses: sand and water with sand on the bottom; clear sugar water; oil and water with oil on top.') },
            options: [
              { text: q('Trong và đều cả cốc, không có gì lắng hay nổi', 'Clear all through, with nothing sunk or floating'), correct: true, feedback: q('Đúng rồi. Chất đã tan đều thì không lắng, không nổi thành lớp.', 'Yes. Once evenly dissolved, it neither sinks nor makes a layer.') },
              { text: q('Nước phía trên trong, dù dưới đáy có hạt nằm lại', 'Clear water on top, even if grains lie at the bottom'), feedback: q('Hạt nằm lại dưới đáy là hạt chưa tan.', 'Grains lying at the bottom have not dissolved.') },
              { text: q('Trong cốc có từ hai chất trở lên, chất nào cũng được', 'Two or more substances in it, whatever they are'), feedback: q('Đó là dấu hiệu của mọi hỗn hợp. Dung dịch cần thêm một điều nữa.', 'That is true of every mixture. A solution needs one more thing.') }
            ],
            explain: q('Chỉ cốc nước đường trong và đều. Cát lắng xuống, dầu nổi lên nên hai cốc kia chưa phải dung dịch.', 'Only the sugar water is clear and even. Sand sinks and oil floats, so the other two are not solutions.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cát khuấy với nước là dung dịch.”** Chưa đúng. Cát không tan, để yên là lắng xuống đáy. Đó là hỗn hợp, không phải dung dịch.',
            '**“Sand stirred into water is a solution.”** Not quite. Sand does not dissolve; left still, it sinks. That is a mixture, not a solution.') },
          { type: 'chain', title: q('Tách các chất ra khỏi hỗn hợp', 'Separating the substances in a mixture'), items: [
            { svg: picSieve, alt: q('Đổ sỏi lẫn cát qua rây. Sỏi to nằm lại trên rây, hạt cát nhỏ lọt xuống bát.', 'Pebbles and sand poured into a sieve. The big pebbles stay on top; the small sand grains fall into the bowl.'),
              text: q('Rây giữ sỏi to lại. Cát nhỏ lọt qua lỗ rây.', 'The sieve keeps the big pebbles. Small sand grains fall through.') },
            { svg: picFilter, alt: q('Đổ cát lẫn nước qua phễu lót giấy lọc. Cát nằm lại trên giấy, nước trong nhỏ giọt xuống cốc.', 'Sand and water poured through a funnel lined with filter paper. The sand stays on the paper; clear water drips into the glass.'),
              text: q('Giấy lọc giữ cát lại. Nước trong chảy xuống cốc.', 'The filter paper keeps the sand. Clear water runs into the glass.') },
            { svg: picSettle, alt: q('Cốc dầu ăn và nước để yên, dầu nổi thành lớp trên mặt. Thìa hớt lớp dầu sang một cái bát nhỏ.', 'Oil and water left still: the oil floats as a layer. A spoon scoops the oil into a small bowl.'),
              text: q('Để yên, dầu nổi lên trên. Hớt lớp dầu ra là tách được.', 'Leave it still and the oil floats up. Scoop it off: separated.') },
            { svg: picMagnet, alt: q('Nam châm đưa trên khay mạt sắt lẫn cát. Mạt sắt bám vào hai đầu nam châm, cát nằm lại trong khay.', 'A magnet over a tray of iron filings and sand. The filings cling to the magnet; the sand stays in the tray.'),
              text: q('Nam châm hút mạt sắt ra, cát nằm lại.', 'The magnet pulls the iron filings out. The sand stays.') },
            { svg: picSun, alt: q('Khay nước muối phơi nắng. Hơi nước bay đi, vẽ bằng vòng nét đứt. Trên khay còn lại những đống muối trắng.', 'A tray of salt water in the sun. Water vapour, drawn as dashed rings, leaves. White piles of salt are left on the tray.'),
              text: q('Phơi nắng, nước bay hơi hết. Muối còn lại trên khay.', 'In the sun, the water evaporates. The salt is left on the tray.') }
          ] },
          { type: 'figure', svg: figSaltFilter,
            alt: q('Đổ nước muối qua giấy lọc. Giấy lọc không giữ lại gì, nước dưới cốc trong veo nhưng vẫn là nước muối. Có dấu gạch chéo đỏ.', 'Salt water poured through filter paper. Nothing stays on the paper. The water in the glass is clear but it is still salt water. A red cross.'),
            caption: q('Muối đã tan nên lọt qua giấy lọc. Nước dưới cốc vẫn là nước muối.', 'Dissolved salt goes through the paper. The water below is still salt water.') },
          { type: 'callout', kind: 'myth', text: q('**“Lọc được muối ra khỏi nước muối.”** Không được. Muối tan thành phần rất nhỏ, chui qua lỗ giấy lọc. Phải phơi cho nước bay hơi.',
            '**“You can filter salt out of salt water.”** You cannot. Dissolved salt is in pieces small enough to pass through the paper. Let the water evaporate instead.') },
          { type: 'figure', svg: figSaltField,
            alt: q('Ruộng muối có các ô ruộng nông dẫn nước biển vào. Nắng làm nước bay hơi dần, ô cuối cùng chỉ còn những đống muối trắng.', 'Salt fields: sea water is let into shallow fields. The sun slowly evaporates the water. The last field has only white piles of salt.'),
            caption: q('Làm muối từ nước biển cũng là cách phơi cho nước bay hơi.', 'Making salt from sea water works the same way: the water evaporates.') },
          { type: 'check', question: { id: 'c-iron', type: 'mcq',
            prompt: q('Bác thợ mộc làm rơi mấy chiếc đinh sắt vào thùng mùn cưa khô. Cách nào lấy đinh ra nhanh nhất?', 'A carpenter drops some iron nails into a bin of dry sawdust. What is the quickest way to get them out?'),
            figure: { svg: picNailBin, alt: q('Thùng mùn cưa khô có lẫn mấy chiếc đinh sắt.', 'A bin of dry sawdust with some iron nails in it.') },
            options: [
              { text: q('Rà nam châm trên thùng cho đinh dính lên', 'Move a magnet over the bin to lift them'), correct: true, feedback: q('Chuẩn rồi. Nam châm hút đinh sắt, không hút mùn cưa.', 'Right. A magnet pulls the iron nails but not the sawdust.') },
              { text: q('Phơi cả thùng ra nắng cho mùn cưa bay hơi', 'Dry it in the sun so the sawdust goes away'), feedback: q('Nước mới bay hơi được. Mùn cưa là chất rắn, phơi khô vẫn còn nguyên.', 'Water evaporates. Sawdust is a solid and stays there when dried.') },
              { text: q('Để yên cho đinh nặng tự chìm xuống đáy thùng', 'Wait for the heavy nails to sink to the floor'), feedback: q('Trong mùn cưa khô, đinh nằm yên tại chỗ, không chìm như trong nước.', 'In dry sawdust the nails stay where they are; it is not like water.') }
            ],
            explain: q('Con chọn cách tách theo điểm khác nhau của hai thứ: một thứ bị nam châm hút, thứ kia thì không.', 'Choose the way from how the two things differ: one is pulled by a magnet, the other is not.') } },
          { type: 'callout', kind: 'myth', text: q('**“Đường tan trong nước là biến mất.”** Không phải. Đường vẫn ở trong nước. Để nước bay hơi hết, đường lại hiện ra.',
            '**“Sugar that dissolves in water is gone.”** No. The sugar is still in the water. Let the water evaporate and the sugar appears again.') },
          { type: 'callout', kind: 'model', text: q('Bàn tách chất là mô hình đơn giản. Rây ở đây có lỗ to hơn hạt cát, nhỏ hơn viên sỏi. Rây lỗ nhỏ hơn thì kết quả khác.',
            'The bench is a simple model. Its sieve has holes bigger than a sand grain and smaller than a pebble. A finer sieve would give other results.') },
          { type: 'callout', kind: 'warning', text: q('Không nếm thứ gì để thử. Không tự trộn nước tẩy rửa. Đun, phơi hay cắt chai đều làm cùng người lớn. Để nam châm xa điện thoại, thẻ.', 'Never taste things to test them. Never mix cleaning products. Boil, dry things or cut bottles only with an adult. Keep magnets away from phones and cards.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Trên cùng là hỗn hợp: cốc cát và nước (cát không tan), cốc nước muối (dung dịch). Bên dưới là sáu ô: rây giữ sỏi, cho cát lọt qua; giấy lọc giữ cát, cho nước qua; để lắng rồi hớt lớp dầu; nam châm hút mạt sắt khỏi cát; phơi nắng nước muối còn lại muối; ruộng muối làm muối từ nước biển.',
            'Map of the lesson. At the top, mixtures: sand and water (sand does not dissolve) and salt water (a solution). Below, six boxes: a sieve keeps pebbles and lets sand through; filter paper keeps sand and lets water through; let oil and water settle, then scoop off the oil; a magnet pulls iron filings out of sand; salt water dried in the sun leaves salt; salt fields make salt from sea water.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGravelSand, alt: q('Sỏi trộn với cát, mỗi chất vẫn như cũ.', 'Pebbles mixed with sand; each stays the same.'),
            text: q('Trộn các chất, mỗi chất vẫn như cũ.', 'Mixed substances each stay the same.') },
          { svg: picEvenSugar, alt: q('Nước đường: trên, giữa, dưới đều có đường.', 'Sugar water: sugar at the top, in the middle and at the bottom.'),
            text: q('Dung dịch trong, đều; chất vẫn còn đó.', 'A solution is clear and even; nothing has vanished.') },
          { svg: picSieve, alt: q('Rây giữ sỏi, cát lọt qua.', 'The sieve keeps the pebbles; the sand falls through.'),
            text: q('Rây giữ hạt to, cho hạt nhỏ lọt.', 'A sieve keeps big grains, lets small ones through.') },
          { svg: figSaltFilter, alt: q('Giấy lọc không giữ được muối đã tan.', 'Filter paper cannot hold back dissolved salt.'),
            text: q('Giấy lọc giữ cát, muối tan lọt qua.', 'Filter paper keeps sand; dissolved salt goes through.') },
          { svg: picMagnet, alt: q('Nam châm hút mạt sắt khỏi cát.', 'A magnet pulls iron filings out of sand.'),
            text: q('Nam châm hút sắt ra khỏi cát.', 'A magnet pulls iron out of sand.') },
          { svg: picSun, alt: q('Phơi nước muối, nước bay hơi, muối ở lại.', 'Salt water in the sun: the water goes, the salt stays.'),
            text: q('Phơi nắng: nước bay hơi, muối ở lại.', 'In the sun the water goes; the salt stays.') }
        ],
        links: [
          { lesson: 's4-water', note: q('Ở lớp 4 con đã thấy muối, đường tan trong nước, còn cát, dầu ăn thì không. Bài này gọi tên đó là dung dịch và hỗn hợp, rồi tìm cách tách các chất ra.',
            'In grade 4 you saw salt and sugar dissolve in water, but not sand or oil. This lesson names them solutions and mixtures, and finds ways to separate them.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-solution', type: 'classify', kind: 'explain',
            prompt: q('Thứ nào là dung dịch, thứ nào không phải dung dịch?', 'Which ones are solutions, and which are not?'),
            buckets: [{ id: 'sol', label: q('Dung dịch', 'Solution') }, { id: 'not', label: q('Không phải dung dịch', 'Not a solution') }],
            items: [
              { text: q('Nước muối sinh lí trong suốt', 'Clear dissolved saline water'), bucket: 'sol', feedback: q('Muối tan đều, không thấy hạt, chỗ nào cũng mặn. Đó là dung dịch.', 'The salt dissolves evenly: you cannot see grains and it is salty everywhere. A solution.') },
              { text: q('Nước đường phèn đã khuấy tan hết', 'Rock sugar stirred until fully dissolved'), bucket: 'sol', feedback: q('Đường tan đều trong nước, không còn thấy hạt nào.', 'The sugar has dissolved evenly. No grains can be seen.') },
              { text: q('Nước sông đục lẫn phù sa', 'River water cloudy with silt'), bucket: 'not', feedback: q('Phù sa không tan, để yên sẽ lắng xuống đáy.', 'Silt does not dissolve. Left still, it sinks to the bottom.') },
              { text: q('Nước xốt có váng dầu nổi trên', 'Sauce with oil floating on top'), bucket: 'not', feedback: q('Dầu không tan trong nước, nổi thành lớp riêng trên mặt.', 'Oil does not dissolve in water; it floats as its own layer.') },
              { text: q('Hạt lạc trộn lẫn hạt ngô', 'Peanuts mixed with corn kernels'), bucket: 'not', feedback: q('Đây là hỗn hợp hai chất rắn khô, không có chất nào tan.', 'This is a dry mixture of two solids. Nothing dissolves.') },
              { text: q('Muối trộn vừng rang giã nhỏ', 'Salt mixed with crushed sesame'), bucket: 'not', feedback: q('Đây là hỗn hợp khô, vẫn nhìn rõ hạt muối và hạt vừng.', 'A dry mixture: you can still see the salt and the sesame.') }
            ],
            explain: q('Mọi dung dịch đều là hỗn hợp, nhưng chỉ khi một chất tan đều vào chất lỏng mới gọi là dung dịch.', 'Every solution is a mixture, but it is only a solution when one substance dissolves evenly in a liquid.') },

          { id: 'p-method', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi hỗn hợp nên tách bằng cách nào?', 'Which way should you use to separate each mixture?'),
            buckets: [
              { id: 'sieve', label: q('Rây', 'Sieve') }, { id: 'filter', label: q('Lọc', 'Filter') },
              { id: 'magnet', label: q('Nam châm', 'Magnet') }, { id: 'sun', label: q('Phơi nắng', 'Dry in the sun') }
            ],
            items: [
              { text: q('Cát lẫn nhiều vỏ sò to', 'Sand mixed with big seashells'), bucket: 'sieve', feedback: q('Vỏ sò to nằm lại trên rây, cát lọt xuống.', 'Big shells stay on the sieve; the sand falls through.') },
              { text: q('Đậu xanh lẫn cát mịn', 'Mung beans mixed with fine sand'), bucket: 'sieve', feedback: q('Hạt đậu to hơn hạt cát. Rây giữ đậu lại, cát lọt xuống.', 'The beans are bigger than the sand. The sieve keeps the beans.') },
              { text: q('Nước lẫn bùn rất mịn', 'Water with very fine mud'), bucket: 'filter', feedback: q('Hạt bùn không tan, giấy lọc giữ lại.', 'The mud does not dissolve, so the paper holds it.') },
              { text: q('Nước lẫn bột phấn trắng', 'Water with chalk dust in it'), bucket: 'filter', feedback: q('Bột phấn không tan. Lọc thì bột ở lại trên giấy.', 'Chalk dust does not dissolve. It stays on the filter paper.') },
              { text: q('Đinh thép lẫn đinh đồng cùng cỡ', 'Steel and copper nails of the same size'), bucket: 'magnet', feedback: q('Nam châm hút đinh thép, không hút đinh đồng. Cùng cỡ thì rây không tách được.', 'A magnet pulls the steel nails, not the copper ones. A sieve cannot sort nails of the same size.') },
              { text: q('Kẹp giấy sắt lẫn kẹp giấy nhựa', 'Iron paper clips mixed with plastic ones'), bucket: 'magnet', feedback: q('Nam châm hút kẹp giấy sắt, không hút kẹp nhựa.', 'The magnet pulls the iron clips, not the plastic ones.') },
              { text: q('Lấy muối từ nước biển', 'Getting salt from sea water'), bucket: 'sun', feedback: q('Muối đã tan nên không lọc được. Phơi cho nước bay hơi thì muối ở lại.', 'The salt is dissolved, so filtering fails. Let the water evaporate and the salt stays.') },
              { text: q('Lấy lại đường từ cốc nước đường', 'Getting sugar back from sugar water'), bucket: 'sun', feedback: q('Nước bay hơi hết thì đường còn lại.', 'When the water evaporates, the sugar is left.') }
            ],
            explain: q('Chọn cách tách theo điểm khác nhau: hạt to hay nhỏ, tan hay không tan, nam châm có hút không.', 'Choose by how the substances differ: big or small, dissolved or not, pulled by a magnet or not.') },

          { id: 'p-filter-error', type: 'mcq', kind: 'find-error',
            prompt: q('Khoa lọc nước muối. Giấy lọc sạch trơn nên Khoa nói muối đã mất. Không được nếm, Khoa kiểm tra lại bằng cách nào?', 'Khoa filters salt water. The paper looks clean, so Khoa says the salt is gone. Without tasting, how can Khoa check?'),
            figure: { svg: picCleanPaper, alt: q('Phễu lót giấy lọc sạch trơn, nước trong nhỏ xuống cốc.', 'A funnel with clean filter paper and clear water dripping into the glass below.') },
            options: [
              { text: q('Phơi nước đã lọc trên đĩa rồi xem còn lại gì', 'Dry the filtered water on a plate and look'), correct: true, feedback: q('Đúng thế. Nước bay hơi hết, trên đĩa hiện ra hạt muối trắng.', 'Yes. When the water has evaporated, white salt shows on the plate.') },
              { text: q('Lọc nước ấy thêm nhiều lần cho muối mắc lại', 'Filter it many more times to catch the salt'), feedback: q('Lọc bao nhiêu lần, lỗ giấy vẫn to như cũ. Con nghĩ cách khác.', 'The holes stay the same size however often you filter. Try another way.') },
              { text: q('Để yên cốc nước, chờ muối lắng xuống đáy cốc', 'Leave the glass still until the salt settles'), feedback: q('Cát mới lắng. Chất đã tan thì để yên bao lâu cũng không lắng.', 'Sand settles. Something dissolved does not, however long you wait.') }
            ],
            explain: q('Muối đã tan nên theo nước qua giấy. Nước bay hơi thì muối ở lại, nên ta thấy muối vẫn còn.', 'Dissolved salt goes through with the water. When the water evaporates the salt is left, so it was there all along.') },

          { id: 'p-foil-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thay mạt sắt bằng vụn giấy bạc (nhôm) trộn với cát, nam châm có hút vụn giấy bạc ra không?', 'What if you mix bits of aluminium foil into sand instead of iron filings? Will a magnet pull the foil out?'),
            options: [
              { text: q('Không, nam châm không hút nhôm', 'No, a magnet does not pull aluminium'), correct: true, feedback: q('Chính xác. Nam châm hút sắt, thép, nhưng không hút nhôm. Phải tìm cách tách khác.', 'Exactly. A magnet pulls iron and steel, but not aluminium. You need another way.') },
              { text: q('Có, nam châm hút mọi kim loại', 'Yes, a magnet pulls every kind of metal'), feedback: q('Nhiều người nghĩ vậy nhưng không đúng. Nam châm không hút nhôm, đồng. Con thử với lon nhôm sẽ thấy.', 'Many people think so, but no. A magnet does not pull aluminium or copper. Try it on a drink can.') },
              { text: q('Có, vì vụn giấy bạc rất nhẹ', 'Yes, because the foil is very light'), feedback: q('Vật nhẹ không có nghĩa là nam châm sẽ hút. Mẩu giấy thường cũng nhẹ mà nam châm đâu có hút.', 'Being light does not make a thing pulled. Paper is light too, and a magnet does not pull it.') }
            ],
            explain: q('Mỗi cách tách chỉ dùng được khi hai chất khác nhau đúng ở điểm đó. Nam châm chỉ tách được vật bằng sắt, thép.', 'Each way works only if the substances differ in that way. A magnet only separates things made of iron or steel.') },

          { id: 'p-sugar-wait', type: 'mcq', kind: 'predict',
            prompt: q('Cốc nước đường đã khuấy tan, để yên trên bàn cả ngày. Đường có lắng xuống đáy không?', 'A glass of dissolved sugar water stands on the table all day. Does the sugar sink to the bottom?'),
            options: [
              { text: q('Không, đường vẫn tan đều và ngọt như nhau', 'No, the sugar stays dissolved and sweet'), correct: true, feedback: q('Đúng rồi. Dung dịch không tự tách ra, để bao lâu vẫn ngọt đều.', 'Yes. A solution does not separate by itself; it stays equally sweet.') },
              { text: q('Có, đường nặng nên sẽ lắng dần xuống đáy cốc', 'Yes, heavy sugar grains sink down to the bottom'), feedback: q('Cát mới lắng, vì cát không tan. Đường đã tan đều vào nước nên không lắng nữa.', 'Sand sinks because it does not dissolve. Sugar has dissolved evenly, so it does not sink.') },
              { text: q('Có, đường nổi thành lớp như dầu', 'Yes, sugar floats up like oil'), feedback: q('Dầu nổi vì dầu không tan. Đường tan rồi thì không nổi thành lớp.', 'Oil floats because it does not dissolve. Dissolved sugar does not make a layer.') }
            ],
            explain: q('Trong dung dịch, chất tan hoà đều vào chất lỏng và không tự lắng.', 'In a solution the dissolved substance is spread evenly and does not settle.') },

          { id: 'p-sand-salt-order', type: 'order', kind: 'explain',
            prompt: q('Cát lẫn trong nước muối. Con xếp các bước để lấy riêng cát và muối.', 'Sand is mixed into salt water. Put the steps in order to get the sand and the salt back.'),
            items: [
              { text: q('Đổ hỗn hợp qua giấy lọc', 'Pour the mixture through filter paper') },
              { text: q('Cát nằm lại trên giấy lọc', 'The sand stays on the paper') },
              { text: q('Hứng nước muối chảy xuống cốc', 'Catch the salt water in a glass') },
              { text: q('Đổ nước muối ra khay, phơi nắng', 'Pour the salt water onto a tray in the sun') },
              { text: q('Nước bay hơi hết, còn lại muối', 'The water evaporates; the salt is left') }
            ],
            wrongFeedback: q('Con nghĩ xem: thứ nào không tan nên lấy ra được trước? Thứ nào phải chờ nước bay hơi?', 'Think: which one did not dissolve, so it can come out first? Which one has to wait for the water to go?'),
            explain: q('Hỗn hợp nhiều chất thì tách từng bước: lọc lấy cát, rồi phơi lấy muối.', 'For a mixture of several substances, separate step by step: filter out the sand, then dry out the salt.') },

          { id: 'p-oil-filter', type: 'mcq', kind: 'explain',
            prompt: q('Lan thử đổ cốc nước có váng dầu ăn qua giấy lọc để tách riêng dầu nhưng không thành công. Vì sao?', 'Lan pours water with floating cooking oil through filter paper to separate them, but it fails. Why?'),
            options: [
              { text: q('Cả hai đều ở thể lỏng nên cùng thấm qua giấy', 'Both are liquids, so both pass through the paper'), correct: true, feedback: q('Đúng. Dầu và nước đều là chất lỏng nên đều thấm qua lỗ giấy lọc.', 'Right. Oil and water are both liquids, so both pass through filter paper.') },
              { text: q('Dầu ăn đã tan đều vào nước thành dung dịch', 'The cooking oil dissolved evenly into the water'), feedback: q('Dầu ăn không tan trong nước. Để yên, dầu nổi thành lớp riêng.', 'Oil does not dissolve in water. Left still, it floats as its own layer.') },
              { text: q('Giấy lọc chỉ giữ được các chất đã hoà tan thôi', 'Filter paper only catches substances that dissolved'), feedback: q('Giấy lọc không giữ được chất đã tan. Giấy giữ hạt rắn không tan, như cát.', 'Filter paper cannot hold dissolved things. It holds solid grains that do not dissolve, like sand.') }
            ],
            explain: q('Tách dầu và nước bằng cách để lắng cho dầu nổi lên rồi hớt lớp dầu ra.', 'Separate oil and water by letting it settle: the oil floats up and you scoop it off.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Tách chất có ở khắp nơi: trong bếp, ở giếng nước, ngoài ruộng muối, ở bãi phế liệu.', 'Separating mixtures happens everywhere: in the kitchen, at the well, at the salt fields, at the scrapyard.'),
        figure: { svg: figSaltField, alt: q('Ruộng muối: nước biển chảy vào các ô ruộng nông, nắng làm nước bay hơi, còn lại muối.', 'Salt fields: sea water flows into shallow fields; the sun evaporates the water and salt is left.') },
        questions: [
          { id: 'a-salt-field', type: 'mcq', kind: 'connect',
            figure: { svg: picSaltPanCompare, alt: q('So sánh ô nước biển nông và rộng bên trái với hố nước sâu và hẹp bên phải dưới trời nắng gió.', 'Comparing a shallow, wide pool of sea water on the left with a deep, narrow basin on the right under sun and wind.') },
            prompt: q('Người ta làm ruộng muối rất nông và rộng, phơi giữa trời nắng gió. Vì sao?', 'Salt fields are very shallow and wide, open to the sun and wind. Why?'),
            options: [
              { text: q('Để nước biển bay hơi nhanh hơn dưới nắng gió', 'So the sea water evaporates faster in sun and wind'), correct: true, feedback: q('Chính xác. Nước nông, mặt rộng, có nắng gió thì nước bay hơi nhanh, sớm thu được muối.', 'Exactly. Shallow, wide water in sun and wind evaporates fast, so the salt is left sooner.') },
              { text: q('Để hạt muối nặng nhanh chóng lắng xuống đáy ruộng', 'So heavy salt grains sink fast to the bottom'), feedback: q('Muối đã tan trong nước biển nên không tự lắng. Phải chờ nước bay hơi.', 'The salt is dissolved in the sea water, so it does not sink. You have to wait for the water to evaporate.') },
              { text: q('Để nước thấm hết xuống đất ở dưới', 'So the sea water soaks down into the soil below it'), feedback: q('Nước thấm xuống đất sẽ mang muối đi theo. Người ta muốn nước bay hơi lên, để muối ở lại trên mặt ruộng.', 'Water soaking away would take the salt with it. People want the water to evaporate so the salt stays on the field.') }
            ],
            explain: q('Muối tan trong nước biển. Nước bay hơi càng nhanh thì càng sớm có muối.', 'Salt is dissolved in sea water. The faster the water evaporates, the sooner there is salt.') },

          { id: 'a-muddy-well', type: 'mcq', kind: 'real-world',
            prompt: q('Sau mưa lũ, nước giếng đục vì lẫn đất cát. Muốn nước trong hơn, làm cách nào?', 'After a flood, the well water is cloudy with soil and sand. How can you make it clearer?'),
            options: [
              { text: q('Để đất cát lắng, rồi lọc nước qua vải sạch', 'Let the soil settle, then filter through clean cloth'), correct: true, feedback: q('Đúng rồi. Nước sẽ trong hơn, nhưng vẫn chưa uống được: mầm bệnh rất nhỏ vẫn lọt qua vải.', 'Yes. The water gets clearer, but it is still not safe to drink: tiny germs pass through cloth.') },
              { text: q('Đem phơi nắng cho nước bay hơi đi mất', 'Pour it onto a tray in the sun to evaporate'), feedback: q('Phơi thì nước bay đi mất, chỉ còn đất cát. Con cần giữ lại nước cơ mà.', 'Then the water goes into the air and only soil is left. You want to keep the water.') },
              { text: q('Đưa nam châm vào xô để hút hết đất cát ra ngoài', 'Put a magnet in the bucket to pull out all soil'), feedback: q('Nam châm không hút đất cát. Nam châm chỉ hút sắt, thép.', 'A magnet does not pull soil or sand. It only pulls iron and steel.') }
            ],
            explain: q('Nước trong chưa chắc sạch. Nước giếng sau lũ phải được người lớn khử khuẩn theo hướng dẫn y tế và đun sôi rồi mới uống. Nước có mùi lạ thì không dùng.', 'Clear water is not always clean. After a flood an adult must disinfect well water as health workers advise and boil it before anyone drinks it. If it smells strange, do not use it.') },

          { id: 'a-soup-fat', type: 'mcq', kind: 'real-world',
            prompt: q('Nồi canh xương đang nóng, có váng mỡ nổi trên mặt. Mẹ bỏ bớt mỡ bằng cách nào?', 'A pot of hot bone soup has a layer of fat floating on top. How does Mum take some fat out?'),
            options: [
              { text: q('Lấy thìa hớt lớp mỡ trên mặt', 'Scoop the floating fat off the top'), correct: true, feedback: q('Đúng thế. Mỡ không tan, lại nhẹ hơn nước nên nổi lên trên. Hớt lớp trên là bỏ được mỡ.', 'Yes. Fat does not dissolve and floats on water, so you scoop off the top layer.') },
              { text: q('Đổ canh qua rây cho mỡ ở lại', 'Pour the hot soup through a kitchen sieve'), feedback: q('Mỡ đang nóng là chất lỏng, chảy qua lỗ rây cùng nước canh.', 'Hot fat is a liquid, so it runs through the sieve with the soup.') },
              { text: q('Khuấy thật đều cho mỡ tan hết', 'Stir hard so the fat dissolves'), feedback: q('Mỡ không tan trong nước. Khuấy xong để yên, mỡ lại nổi lên.', 'Fat does not dissolve in water. Stop stirring and it floats up again.') }
            ],
            explain: q('Chất lỏng không tan và nổi lên trên thì để lắng rồi hớt ra, như dầu ăn trên mặt nước.', 'A liquid that does not dissolve and floats can be left to settle and scooped off, like oil on water.') },

          { id: 'a-scrapyard', type: 'mcq', kind: 'real-world',
            prompt: q('Ở bãi phế liệu, người ta dùng một nam châm điện rất to treo trên cần cẩu. Để làm gì?', 'At a scrapyard, a huge electromagnet hangs from a crane. What is it for?'),
            options: [
              { text: q('Nhặt sắt thép ra khỏi đống phế liệu', 'Picking iron and steel out of the scrap'), correct: true, feedback: q('Chính xác. Nam châm hút sắt thép, để lại nhựa, gỗ, nhôm.', 'Exactly. The magnet picks up iron and steel and leaves plastic, wood and aluminium.') },
              { text: q('Nhặt hết lon nhôm và dây đồng phế liệu ra', 'Picking out aluminium cans and copper wire'), feedback: q('Nam châm không hút nhôm, đồng. Những thứ đó phải tách bằng cách khác.', 'A magnet does not pull aluminium or copper. They need another way.') },
              { text: q('Làm đống phế liệu khô nhanh hơn', 'Drying the scrap faster'), feedback: q('Nam châm không làm khô được gì. Nam châm chỉ hút vật bằng sắt, thép.', 'A magnet does not dry anything. It only pulls iron and steel.') }
            ],
            explain: q('Tách sắt thép bằng nam châm là cách người ta làm thật để tái chế.', 'Separating iron and steel with magnets is really done for recycling.') }
        ],
        mission: q('**Thử ở nhà (làm cùng bố mẹ):**\n1. **Lọc:** khuấy một thìa cát vào cốc nước. Lót khăn giấy vào phễu (hoặc đầu chai nhựa, nhờ bố mẹ cắt), đổ qua rồi xem cát ở lại đâu.\n2. **Phơi:** hoà một thìa muối với ít nước, đổ ra đĩa, để chỗ nắng vài ngày.\n3. **Nam châm:** trộn vài kẹp giấy sắt vào bát cát khô, dùng nam châm tủ lạnh hút ra, rồi đếm xem đủ chưa.\nKhông nếm thứ gì trong các cốc, đĩa này. Để nam châm xa điện thoại và thẻ.',
          '**Try at home (with a parent):**\n1. **Filter:** stir a spoon of sand into a glass of water. Line a funnel (or a bottle top a parent cuts off) with a paper towel, pour it through, and see where the sand stays.\n2. **Dry:** mix a spoon of salt with a little water, pour it onto a plate and leave it in a sunny place for a few days.\n3. **Magnet:** mix a few iron paper clips into a bowl of dry sand, pull them out with a fridge magnet, then count them.\nDo not taste anything in these glasses and plates. Keep magnets away from phones and cards.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'mixture', front: q('Hỗn hợp là gì? Con cho một ví dụ.', 'What is a mixture? Give an example.'),
            back: q('Hai hay nhiều chất trộn lẫn, mỗi chất vẫn giữ nguyên tính chất riêng. Ví dụ: sỏi trộn cát, muối tiêu.', 'Two or more substances mixed, each keeping its own properties. Examples: pebbles and sand, salt and pepper.') },
          { id: 'solution', front: q('Nước muối khác cát khuấy với nước thế nào?', 'How is salt water different from sand stirred into water?'),
            back: q('Nước muối là dung dịch vì muối tan đều, không thấy và không lắng. Cát thì không tan và lắng xuống.', 'Salt water is a solution: the salt dissolves evenly, cannot be seen and does not sink. Sand does not dissolve and sinks.') },
          { id: 'filter-myth', front: q('Lọc nước muối qua giấy lọc có lấy được muối không? Vì sao?', 'Can filter paper get the salt out of salt water? Why?'),
            back: q('Không. Muối đã tan nên chui qua giấy cùng nước. Phải phơi cho nước bay hơi.', 'No. Dissolved salt passes through with the water. Let the water evaporate instead.'),
            figure: { svg: figSaltFilter, alt: q('Nước muối qua giấy lọc, nước dưới cốc vẫn là nước muối.', 'Salt water through filter paper; the water below is still salt water.') } },
          { id: 'sieve', front: q('Rây tách được hỗn hợp như thế nào?', 'What kind of mixture can a sieve separate?'),
            back: q('Hỗn hợp hạt to và hạt nhỏ, như sỏi và cát. Hạt nhỏ lọt qua lỗ, hạt to ở lại.', 'Big and small grains, like pebbles and sand. Small grains fall through; big ones stay.') },
          { id: 'magnet', front: q('Vì sao nam châm tách được mạt sắt khỏi cát?', 'Why can a magnet separate iron filings from sand?'),
            back: q('Vì nam châm hút sắt mà không hút cát.', 'Because a magnet pulls iron but not sand.') },
          { id: 'oil', front: q('Tách dầu ăn ra khỏi nước bằng cách nào?', 'How do you separate cooking oil from water?'),
            back: q('Để yên cho dầu nổi thành lớp, rồi hớt lớp dầu ra.', 'Leave it still so the oil floats up as a layer, then scoop it off.') },
          { id: 'salt-field', front: q('Ruộng muối lấy muối từ nước biển như thế nào?', 'How do salt fields get salt from sea water?'),
            back: q('Phơi nước biển dưới nắng gió. Nước bay hơi, muối ở lại.', 'Sea water is left in the sun and wind. The water evaporates and the salt stays.'),
            figure: { svg: figSaltField, alt: q('Ở ruộng muối, nước biển chảy vào ô nông, nắng làm nước bay hơi, còn lại muối.', 'Salt fields: sea water in shallow fields; the sun evaporates it and salt is left.') } },
          { id: 'link-s4', front: q('Lớp 4 con thấy muối tan trong nước. Nước muối đó gọi là gì?', 'In grade 4 you saw salt dissolve in water. What do we call that salt water?'),
            back: q('Là một dung dịch. Muốn lấy lại muối, con để nước bay hơi.', 'A solution. To get the salt back, let the water evaporate.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s5-mixtures", [
 {
  "q": "p-foil-whatif",
  "img": "sand-foil-beside-magnet",
  "h": 225,
  "alt": {
   "vi": "Một đĩa cát vàng trộn lẫn các vụn giấy bạc sáng bóng đặt trên bàn gỗ, cạnh nam châm hình chữ U màu đỏ xanh.",
   "en": "A shallow dish of yellow sand mixed with shiny silver aluminium foil pieces on a wooden table beside a red and blue horseshoe magnet."
  }
 },
 {
  "q": "p-sugar-wait",
  "img": "clear-sugar-water-glass",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh đựng nước đường đã khuấy tan trong veo đứng yên trên mặt bàn học gỗ buổi chiều.",
   "en": "A single clear glass cup of completely clear dissolved sugar water standing still on a wooden table in afternoon light."
  }
 },
 {
  "q": "p-oil-filter",
  "img": "oil-water-glass-and-funnel",
  "h": 225,
  "alt": {
   "vi": "Một phễu lót giấy lọc trắng đặt trên cốc rỗng bên cạnh cốc nước có lớp dầu ăn vàng nổi trên mặt trên bàn gỗ.",
   "en": "A funnel lined with white filter paper on a glass beside another glass of water topped with a golden cooking oil layer."
  }
 },
 {
  "q": "a-muddy-well",
  "img": "bucket-muddy-well-water",
  "h": 225,
  "alt": {
   "vi": "Một chiếc xô nhựa xanh đựng đầy nước giếng màu nâu đục đặt trên nền sân gạch đỏ ẩm sau mưa.",
   "en": "A blue plastic bucket filled with cloudy muddy brown well water resting on a damp red brick courtyard."
  }
 },
 {
  "q": "a-soup-fat",
  "img": "hot-soup-floating-fat",
  "h": 225,
  "alt": {
   "vi": "Một nồi inox mở nắp đựng canh xương nóng trên bếp, trên mặt nước canh nổi nhiều váng mỡ vàng bóng.",
   "en": "An open stainless steel pot of hot bone broth soup on a stove showing shiny yellow circles of floating fat on the surface."
  }
 },
 {
  "q": "a-scrapyard",
  "img": "scrapyard-crane-above-heap",
  "h": 225,
  "alt": {
   "vi": "Cần cẩu treo một khối nam châm đen, dưới là đống kim loại vụn.",
   "en": "A crane with a black lifting magnet above a pile of scrap metal."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
