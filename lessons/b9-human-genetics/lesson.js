/* Lesson: b9-human-genetics — Di truyền học với con người và công nghệ di truyền (KHTN 9). */
/* Nâng cấp v2, nguồn đã đối chiếu (đọc ngày 25/12/2026):
 * 1. Luật Hôn nhân và gia đình 52/2014/QH13, đọc đủ 133 điều: https://hethongphapluat.com/luat-hon-nhan-va-gia-dinh-2014.html ; đối chiếu Điều 5, Điều 8 và mọi chỗ
 *    có chữ "tuổi" với Văn bản hợp nhất 121/VBHN-VPQH (27/8/2025, Văn phòng Quốc hội, bản PDF trên static.luatvietnam.vn).
 *    Điều 3 khoản 18: ba đời (cha mẹ là đời 1, anh chị em là đời 2, con chú con bác con cô con cậu con dì là đời 3). Điều 5 khoản 2 điểm d: cấm kết hôn trong ba đời;
 *    điểm g: cấm lựa chọn giới tính thai nhi. Điều 8 khoản 1 điểm a: nam từ đủ 20, nữ từ đủ 18 tuổi. KHÔNG điều nào nói về tuổi sinh con hay mốc 35 tuổi.
 * 2. Luật Dân số 113/2025/QH15 (hiệu lực 1/7/2026), Điều 6 khoản 3 (cấm chọn giới tính thai nhi), Điều 2 khoản 9 (cân bằng: 104–106 bé trai trên 100 bé gái), Điều 13,
 *    Điều 20, Điều 21 (khuyến khích khám trước khi kết hôn, sàng lọc trước sinh): https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat113-2025.pdf
 * 3. Nguy cơ hội chứng Down theo tuổi mẹ: Morris, Mutton, Alberman, J Med Screen 2002;9:2–6, https://doi.org/10.1136/jms.9.1.2 (công thức trong tóm tắt trên PubMed).
 *    CDC, Down Syndrome (nguy cơ tăng theo tuổi; phần lớn em bé có hội chứng Down có mẹ dưới 35 tuổi): https://www.cdc.gov/birth-defects/about/down-syndrome.html
 * 4. Con của anh em họ: nguy cơ thêm 1,7–2,8 điểm phần trăm, Bennett và cs., J Genet Couns 4/2002, theo UW News: https://www.washington.edu/news/?p=11064 (sách học ghi 20–30 %).
 * 5. MedlinePlus Genetics: oculocutaneous albinism, Turner syndrome. CDC: cleft lip (gene cùng yếu tố khác). WHO: Food, genetically modified (đánh giá từng trường hợp).
 * 6. Liệu pháp gene cho bệnh võng mạc do gene RPE65 đã được FDA duyệt (19/12/2017): https://www.fda.gov/media/110141/download ; với u xơ nang mới ở mức thử nghiệm. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', GREY = '#475569';
  function q(vi, en) { return { vi: vi, en: en }; }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="3"' : '') + '/>'; }
  function disc(x, y, r, fill, line, w, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 3) + '"' : '') + '/>'; }
  function path(d, line, w, cls, extra) { return '<path' + (cls ? ' class="' + cls + '"' : '') + ' d="' + d + '" fill="none" stroke="' + (line || GREY) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* A face; kind: '' (dark straight hair), 'white', 'curly', 'dimple'. */
  function face(x, y, kind) {
    var white = kind === 'white', hair = white ? '#fefce8' : '#292524', out = '';
    if (kind === 'curly') for (var i = 0; i < 11; i++) { var a = Math.PI * (1.12 - 1.24 * i / 10); out += disc(x + 31 * Math.cos(a), y - 6 - 29 * Math.sin(a), 10, hair, '#78716c', 2); }
    else out += disc(x, y - 7, 36, hair, white ? '#a8a29e' : '#292524', 2) + (kind === 'white' ? '' : '');
    out += disc(x, y + 4, 27, white ? '#fff1e6' : '#f5c9a0', '#b45309', 2) + disc(x - 10, y, 3, INK) + disc(x + 10, y, 3, INK) + path('M' + (x - 10) + ',' + (y + 14) + ' Q' + x + ',' + (y + 22) + ' ' + (x + 10) + ',' + (y + 14), RED, 3);
    if (kind === 'dimple') out += path('M' + (x - 18) + ',' + (y + 9) + ' v7 M' + (x + 18) + ',' + (y + 9) + ' v7', '#7c2d12', 3.5);
    return out;
  }
  var picHook = card(path('M166,56 H234 M200,56 V126 M130,146 V126 H270 V146', GREY) + face(130, 58) + face(270, 58) + face(130, 184, 'white') + face(270, 184) +
    lab(82, 64, 'Bố', 'Dad', INK, 22, 'end') + lab(318, 64, 'Mẹ', 'Mum', INK, 22, 'start') + lab(130, 250, 'Bạn mới', 'New friend') + lab(270, 250, 'Em gái', 'Sister'), 290);

  var picTraits = card(face(70, 60) + face(200, 60, 'curly') + face(330, 60, 'dimple') + lab(70, 130, 'Tóc thẳng', 'Straight') + lab(200, 130, 'Tóc xoăn', 'Curly') + lab(330, 130, 'Má lúm', 'Dimples'), 168);

  /* Skin cells: the left ones hold grains of melanin that shade the nucleus. */
  function skin(x, grains) {
    var out = '', spots = [[10, 12], [25, 9], [40, 13], [9, 24], [41, 25], [17, 18], [33, 17], [25, 20]];
    for (var c = 0; c < 3; c++) {
      out += rect(x + c * 52, 70, 50, 66, '#ffe4d0', '#c2855a', 8) + disc(x + 25 + c * 52, 114, 10, '#c4b5fd', '#6d28d9', 2);
      if (grains) spots.forEach(function (s) { out += disc(x + s[0] + c * 52, 70 + s[1], 4, '#57301a', '', 0, 'grain'); });
      out += S.arrow(x + 25 + c * 52, 22, x + 25 + c * 52, 60, '#ea580c', 4);
    }
    return out;
  }
  var picSkin = card(skin(22, true) + skin(222, false) + lab(99, 168, 'Có melanin', 'Melanin') + lab(299, 168, 'Ít melanin', 'Little melanin'), 206);

  function hand(x, kind) {
    var out = '', skinC = '#f5c9a0', line = '#b45309';
    function finger(dx, top) { out += path('M' + (x + dx) + ',96 V' + top, line, 17, 'finger') + path('M' + (x + dx) + ',96 V' + top, skinC, 12); }
    out += path('M' + (x + 24) + ',122 L' + (x + 46) + ',92', line, 17, 'finger') + path('M' + (x + 24) + ',122 L' + (x + 46) + ',92', skinC, 12);
    if (kind === 'extra') { out += path('M' + (x - 26) + ',120 L' + (x - 44) + ',98', line, 15, 'finger') + path('M' + (x - 26) + ',120 L' + (x - 44) + ',98', skinC, 10); }
    if (kind === 'joined') out += rect(x - 7, 42, 15, 60, skinC, line, 7, 'web');
    [[-24, 52], [-8, 34], [9, 30], [25, 42]].forEach(function (f) { finger(f[0], f[1]); });
    if (kind === 'joined') out += rect(x - 7, 46, 15, 50, skinC);
    return out + rect(x - 33, 90, 67, 58, skinC, line, 14) + rect(x - 30, 86, 61, 22, skinC);
  }
  var picHands = card(hand(72) + hand(200, 'joined') + hand(328, 'extra') + lab(72, 178, '5 ngón', '5 fingers') + lab(200, 178, 'Dính ngón', 'Joined') + lab(328, 178, '6 ngón', '6 fingers'), 214);

  /* Chromosome 21 as a short rod with a waist. */
  function chrom(x, y, color, cls) { return rect(x - 8, y - 24, 16, 18, color, INK, 7) + rect(x - 8, y - 6, 16, 32, color, INK, 7, cls); }
  var picDown = card(lab(200, 32, 'Nhiễm sắc thể số 21', 'Chromosome 21', BLUE) + rect(24, 66, 166, 82, '#ffffff', '#94a3b8', 14) + rect(210, 66, 166, 82, '#ffffff', '#94a3b8', 14) +
    chrom(90, 106, '#93c5fd', 'two') + chrom(124, 106, '#93c5fd', 'two') + chrom(259, 106, '#93c5fd', 'three') + chrom(293, 106, '#93c5fd', 'three') + chrom(327, 106, '#fdba74', 'three') +
    lab(107, 180, '2 chiếc', '2 copies') + lab(293, 180, '3 chiếc', '3 copies'), 216);

  /* Mutagens: sun, radiation sign, spray bottle; on the right a DNA ladder with one broken rung. */
  function sector(cx, cy, r, a0, a1) { var p = function (a) { return r1(cx + r * Math.cos(a * Math.PI / 180)) + ',' + r1(cy + r * Math.sin(a * Math.PI / 180)); }; return '<path d="M' + cx + ',' + cy + ' L' + p(a0) + ' A' + r + ',' + r + ' 0 0 1 ' + p(a1) + ' Z" fill="#0f172a"/>'; }
  var rays = ''; for (var i = 0; i < 8; i++) { var an = i * Math.PI / 4; rays += 'M' + r1(56 + 25 * Math.cos(an)) + ',' + r1(50 + 25 * Math.sin(an)) + ' L' + r1(56 + 36 * Math.cos(an)) + ',' + r1(50 + 36 * Math.sin(an)) + ' '; }
  var rungs = ''; for (i = 0; i < 7; i++) if (i !== 3) rungs += 'M306,' + (34 + 22 * i) + ' H354 ';
  var picMutagen = card(path(rays, '#ea580c', 4) + disc(56, 50, 18, '#fde047', '#ea580c') + same(104, 58, 'UV', '#9a3412', 22, 'start') +
    disc(56, 142, 34, '#fde047', INK) + sector(56, 142, 28, -30, 30) + sector(56, 142, 28, 90, 150) + sector(56, 142, 28, 210, 270) + disc(56, 142, 9, '#fde047') + disc(56, 142, 5, INK) +
    rect(130, 118, 44, 58, '#bbf7d0', GREEN, 8) + rect(142, 98, 20, 20, '#bbf7d0', GREEN, 3) + path('M142,104 H126 M118,96 L108,90 M118,104 H106 M118,112 L108,118', GREEN, 3.5) +
    S.arrow(214, 102, 276, 102, RED) + path(rungs, '#64748b', 5, 'rung') + path('M306,22 V178 M354,22 V178', BLUE, 7) + path('M306,100 h13 l5,-9 M354,100 h-13 l-5,9', RED, 5), 200);

  /* Family trees */
  function man(x, y, fill, line) { return rect(x - 14, y - 14, 28, 28, fill || '#ffffff', line || INK); }
  function woman(x, y, fill, line) { return disc(x, y, 14, fill || '#ffffff', line || INK); }
  function baby(x, y, fill) { return '<polygon points="' + x + ',' + (y - 16) + ' ' + (x + 16) + ',' + y + ' ' + x + ',' + (y + 16) + ' ' + (x - 16) + ',' + y + '" fill="' + (fill || '#ffffff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var picKin = card(path('M170,34 H230 M200,34 V62 H110 V90 M200,62 H290 V90 M110,90 V146 H250 M290,90 V146 H250 M200,146 V204', GREY) +
    path('M170,34 H200 V62 H110 V146 H200 V204', RED, 6, 'way') + path('M200,62 H290 V146 H200', RED, 6, 'way') +
    man(170, 34, '#fca5a5', RED) + woman(230, 34) + man(110, 90) + woman(290, 90) + man(110, 146) + woman(290, 146) + baby(200, 204, '#fde68a') +
    same(146, 42, 'Aa', RED, 22, 'end') + lab(230, 212, 'Có aa?', 'aa?', RED, 22, 'start'), 246);
  var picLaw = card(path('M130,34 H190 M160,34 V72 H110 V100 M160,72 H210 V100 M110,100 V170 M210,100 V170', GREY) +
    man(130, 34) + woman(190, 34) + man(110, 100) + man(210, 100) + man(110, 170, '#fde68a') + woman(210, 170, '#fde68a') +
    disc(160, 170, 20, '#ffffff', RED, 5) + path('M146,184 L174,156', RED, 5) +
    lab(42, 42, 'Đời 1', 'Gen. 1', BLUE) + lab(42, 108, 'Đời 2', 'Gen. 2', BLUE) + lab(42, 178, 'Đời 3', 'Gen. 3', BLUE) +
    rect(262, 18, 126, 188, '#ffffff', '#94a3b8', 14) + disc(313, 50, 13, 'none', '#ca8a04', 5) + disc(335, 50, 13, 'none', '#ca8a04', 5) + lab(325, 102, 'Nam 20+', 'Men 20+') + lab(325, 162, 'Nữ 18+', 'Women 18+'), 220);

  /* Risk of Down syndrome by mother's age, Morris 2002; 12 units for one year, 6 units for 1 in 1 000. */
  function downRisk(age) { return 1 / (1 + Math.exp(7.330 - 4.211 / (1 + Math.exp(-0.282 * (age - 37.23))))); }
  function ax(age) { return 60 + 12 * (age - 20); }
  function ay(age) { return r1(196 - 6000 * downRisk(age)); }
  var curve = ''; for (i = 20; i <= 45; i++) curve += (i > 20 ? ' L' : 'M') + ax(i) + ',' + ay(i);
  var picAge = card(path('M60,20 V196 H376', GREY) + path(curve, '#1d4ed8', 5, 'curve') + [30, 35, 40].map(function (a) { return disc(ax(a), ay(a), 6, '#fbbf24', INK, 2, 'dot'); }).join('') +
    path('M180,196 v7 M240,196 v7 M300,196 v7', GREY) + same(180, 226, '30') + same(240, 226, '35') + same(300, 226, '40') +
    same(150, 172, '1/940', BLUE) + same(230, 146, '1/350', BLUE, 22, 'end') + same(286, 116, '1/85', BLUE, 22, 'end') +
    lab(178, 34, 'Hội chứng Down', 'Down syndrome') + lab(240, 254, 'Tuổi của mẹ', 'Mother\'s age', GREY), 290);

  /* Gene technology */
  function ring(x, y, r, gene) { return disc(x, y, r, 'none', '#1d4ed8', 9) + (gene ? path('M' + r1(x - r * 0.7071) + ',' + r1(y - r * 0.7071) + ' A' + r + ',' + r + ' 0 0 1 ' + r1(x + r * 0.7071) + ',' + r1(y - r * 0.7071), '#dc2626', 11, 'gene') : ''); }
  var picPlasmid = card(ring(66, 104, 34) + path('M42,36 H90', '#dc2626', 11, 'gene') + S.arrow(116, 96, 146, 96) + ring(200, 96, 34, true) + S.arrow(248, 96, 272, 96) +
    rect(284, 42, 100, 108, '#dcfce7', GREEN, 30) + ring(334, 96, 26, true) + lab(66, 180, 'Gene rời', 'Loose gene', INK, 22) + lab(200, 180, 'Đã ghép', 'Joined', INK, 22) + lab(334, 180, 'Tế bào', 'In a cell', INK, 22), 216);
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 12) + ' Q' + (x + 12) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 12) + ',' + (y + 4) + ' ' + x + ',' + (y - 12) + ' Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>'; }
  var picInsulin = card(rect(24, 40, 160, 90, '#dcfce7', GREEN, 44) + ring(72, 86, 22, true) + drop(122, 70) + drop(148, 92) + drop(118, 106) + S.arrow(204, 85, 256, 85) +
    rect(296, 48, 52, 88, '#ffffff', INK, 8) + rect(302, 88, 40, 42, '#fdba74', '', 4) + rect(302, 30, 40, 18, '#94a3b8', INK, 4) + lab(104, 166, 'Vi khuẩn', 'Bacterium') + lab(300, 166, 'Thuốc insulin', 'Insulin'), 202);
  function corn(x, bitten) {
    return path('M' + x + ',166 V40', '#15803d', 9) + '<path d="M' + x + ',120 Q' + (x - 50) + ',70 ' + (x - 66) + ',112 Q' + (x - 40) + ',104 ' + x + ',132 Z" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M' + x + ',90 Q' + (x + 44) + ',40 ' + (x + 60) + ',82 Q' + (x + 36) + ',76 ' + x + ',102 Z" fill="#4ade80" stroke="#15803d" stroke-width="3"/>' + '<ellipse cx="' + (x + 14) + '" cy="122" rx="11" ry="24" fill="#fde047" stroke="#a16207" stroke-width="3"/>' +
      (bitten ? disc(x - 46, 84, 9, '#f8fafc') + disc(x - 30, 92, 8, '#f8fafc') + disc(x + 40, 62, 9, '#f8fafc') + disc(x + 24, 116, 8, '#f8fafc') : '');
  }
  function worm(x, y, dead) { var s = ''; for (var k = 0; k < 4; k++) s += disc(x + 12 * k, y - (k % 2 ? 4 : 0), 8, dead ? '#cbd5e1' : '#a3e635', INK, 2); return s + (dead ? path('M' + (x - 8) + ',' + (y - 16) + ' l52,28 M' + (x + 44) + ',' + (y - 16) + ' l-52,28', RED, 4) : disc(x - 3, y - 2, 2, INK)); }
  var picCorn = card(corn(100, true) + worm(24, 76) + path('M20,168 H184 M216,168 H380', '#92400e', 6) + corn(294, false) + worm(330, 152, true) + lab(100, 200, 'Ngô thường', 'Plain corn') + lab(298, 200, 'Ngô Bt', 'Bt corn'), 236);
  var picTherapy = card('<polygon points="90,34 132,58 132,106 90,130 48,106 48,58" fill="#e0e7ff" stroke="#4338ca" stroke-width="4"/>' + path('M66,82 H114', '#dc2626', 11, 'gene') + path('M78,132 L70,150 M102,132 L110,150', '#4338ca', 4) + S.arrow(158, 84, 214, 84) +
    disc(302, 84, 62, '#ffedd5', '#c2410c', 4) + disc(302, 84, 32, '#ddd6fe', '#6d28d9') + path('M282,84 H322', '#dc2626', 10, 'gene') + lab(92, 184, 'Virus chở', 'Carrier') + lab(302, 184, 'Tế bào', 'Cell'), 218);

  /* DNA bands: place k (1 to 8) at y = 76 + 20(k − 1). */
  function lane(x, name, bands, color, who) { return rect(x - 23, 62, 46, 168, '#ffffff', '#94a3b8', 6) + bands.map(function (k) { return '<rect class="band ' + who + '" data-k="' + k + '" x="' + (x - 17) + '" y="' + (72 + 20 * (k - 1)) + '" width="34" height="8" fill="' + color + '"/>'; }).join('') + name; }
  var picBands = card(lane(80, lab(80, 28, 'Mẹ', 'Mum'), [1, 4, 6, 8], '#9d174d', 'mum') + lane(200, lab(200, 28, 'Con', 'Child'), [1, 3, 5, 8], INK, 'child') + lane(320, lab(320, 28, 'Bố', 'Dad'), [2, 3, 5, 7], '#1d4ed8', 'dad') +
    path('M108,76 H172 M108,216 H172', '#9d174d', 3, '', ' stroke-dasharray="3 8"') + path('M292,116 H228 M292,156 H228', '#1d4ed8', 3, '', ' stroke-dasharray="10 7"'), 246);
  var picFind = card(lane(40, lab(40, 28, 'Mẹ', 'Mum'), [1, 3, 5, 7], '#9d174d', 'mum') + lane(104, lab(104, 28, 'Con', 'Child'), [2, 3, 6, 7], INK, 'child') + path('M147,20 V230', '#94a3b8', 3, '', ' stroke-dasharray="6 8"') +
    [[2, 4, 5, 8], [2, 4, 6, 8], [1, 3, 6, 8], [3, 4, 6, 7]].map(function (b, k) { return lane(192 + 56 * k, same(192 + 56 * k, 40, String(k + 1), BLUE), b, '#1d4ed8', 'man' + (k + 1)); }).join(''), 246);

  /* p1: 22 pairs in two rows, then one X and an empty place. Heights only show that the pairs are sorted by size. */
  var pairs = ''; for (i = 0; i < 22; i++) { var px = 36 + 31 * (i % 11), base = i < 11 ? 72 : 132, ph = 50 - 1.7 * i; pairs += rect(px, base - ph, 7, r1(ph), '#93c5fd', '', 3, 'auto') + rect(px + 11, base - ph, 7, r1(ph), '#93c5fd', '', 3, 'auto'); }
  var picKaryo = card(pairs + lab(116, 178, '22 cặp', '22 pairs') + rect(228, 150, 130, 66, '#ffffff', '#94a3b8', 12) + rect(292, 162, 10, 42, '#f472b6', INK, 4, 'sex') + '<rect x="320" y="162" width="10" height="42" rx="4" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 4"/>' + same(268, 191, 'X', '#9d174d', 23), 228);

  var picSummary = card(rect(14, 14, 180, 200, '#ffffff', '#94a3b8', 14) + rect(206, 14, 180, 200, '#ffffff', '#94a3b8', 14) +
    path('M74,46 H134 M104,46 V72 H64 V98 M104,72 H144 V98 M64,98 H144 M104,98 V134', GREY) + man(74, 46) + woman(134, 46) + man(64, 98) + woman(144, 98) + baby(104, 134, '#fde68a') + ring(296, 90, 44, true) +
    lab(104, 176, 'Gia đình', 'Families', INK, 22) + lab(296, 176, 'Công nghệ', 'Technology', INK, 22), 228);

  KL.registerLesson({
    id: 'b9-human-genetics',
    version: 2,
    minutes: 35,
    summary: q('Vì sao họ hàng gần không được kết hôn, tuổi mẹ ảnh hưởng ra sao, và người ta chuyển gene để làm thuốc, làm giống cây thế nào?', 'Why may close relatives not marry, how does a mother\'s age matter, and how are genes moved to make medicines and crops?'),
    terms: [
      q('bệnh di truyền, tật di truyền', 'genetic disease, genetic defect'),
      q('kết hôn cận huyết', 'marriage between close relatives'),
      q('công nghệ di truyền', 'genetic technology'),
      q('thể truyền (plasmid, virus)', 'vector (plasmid, virus)'),
      q('đạo đức sinh học', 'bioethics')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-17', title: { vi: 'Di truyền học với con người', en: 'Human genetics' }, url: 'https://www.youtube.com/watch?v=BlYfXreYS-w' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ứng dụng công nghệ di truyền', en: 'Genetic technology' }, url: 'https://www.youtube.com/watch?v=36bmSFb5fOE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Bệnh, tật di truyền', en: 'Inherited diseases' }, url: 'https://www.youtube.com/watch?v=YbzYD2n1Yas' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách vi khuẩn tạo insulin nhờ chuyển gene bằng plasmid', 'How genetic engineering makes insulin with plasmids'),
        url: 'https://www.youtube.com/results?search_query=genetic+engineering+insulin+plasmid+explained'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giám định DNA trong pháp y và xác định huyết thống', 'DNA fingerprinting in forensics explained'),
        url: 'https://www.youtube.com/results?search_query=DNA+fingerprinting+forensics+biology+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: q('Lớp con có bạn mới bị bạch tạng: tóc trắng, da rất sáng. Bố, mẹ và em gái của bạn đều tóc đen.', 'A new classmate has albinism: white hair and very fair skin. Dad, Mum and the little sister all have black hair.'),
        prompt: q('Vì sao bố mẹ tóc đen mà bạn lại bị bạch tạng?', 'Both parents have black hair. Why does your classmate have albinism?'),
        figure: { svg: picHook, alt: q('Một gia đình: bố, mẹ và em gái tóc đen, bạn mới tóc trắng.', 'A family: Dad, Mum and the sister have black hair, the new friend has white hair.') },
        options: [
          { text: q('Vì mẹ ăn thiếu chất trong lúc mang thai', 'Mum did not eat well while she was pregnant') },
          { text: q('Vì bố và mẹ cùng truyền cho bạn một allele lặn', 'Dad and Mum each passed on a recessive allele') },
          { text: q('Vì bạn bị lây từ một người khác lúc còn nhỏ', 'Your classmate caught it from someone when small') }
        ],
        answer: 1,
        reveal: q('Bố và mẹ đều mang một allele lặn mà không biểu hiện ra ngoài. Bạn nhận cả hai allele ấy nên cơ thể tạo rất ít melanin. Đó không phải lỗi của ai và cũng không lây. Bạn chỉ cần tránh nắng gắt và ngồi chỗ nhìn rõ bảng.', 'Dad and Mum each carry one recessive allele without showing it. Your classmate got both, so the body makes very little melanin. It is nobody\'s fault and it does not spread. Shade from strong sun and a seat with a clear view of the board are what help.')
      },

      explore: {
        intro: q('Hình vuông là nam, hình tròn là nữ, hình thoi là em bé. Mỗi hình con đoán trước rồi mới bấm **Kiểm tra**. Chỉ lần kiểm tra đầu tiên được tính.', 'Squares are male, circles are female, a diamond is the baby. For each picture, guess first, then press **Check**. Only the first check counts.'),
        widget: 'b9-human-genetics/consanguinity-risk',
        tasks: [
          { id: 'b9hg-t1', auto: true, text: q('Ở trò **Đời thứ mấy?**, đoán đúng ngay lần đầu 3 hình khác nhau.', 'In **Which generation?**, get 3 different pictures right the first time.') },
          { id: 'b9hg-t2', auto: true, text: q('Mở **Đường của allele a**, đoán đúng ngay lần đầu 3 hình khác nhau.', 'Open **Ways for allele a** and get 3 different pictures right the first time.') },
          { id: 'b9hg-t3', auto: true, text: q('Mở **So hai nhà**, đoán đúng ngay lần đầu 3 hình khác nhau.', 'Open **Compare two families** and get 3 different pictures right the first time.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bệnh và tật di truyền', 'Genetic diseases and defects'),
            items: [
              { text: q('Dạng tóc, màu mắt, má lúm đồng tiền là những tính trạng ở người. Gene quy định chúng đến từ cả bố và mẹ.', 'Hair type, eye colour and dimples are human traits. The genes behind them come from both parents.'),
                svg: picTraits, alt: q('Ba khuôn mặt: tóc thẳng, tóc xoăn, má lúm.', 'Three faces: straight hair, curly hair, dimples.') },
              { text: q('Bệnh di truyền làm rối loạn hoạt động của cơ quan. Người bạch tạng có ít melanin nên da, mắt dễ hại vì nắng.', 'Genetic disease: a mutation disturbs how an organ works. With albinism there is little melanin, so sun easily harms skin and eyes.'),
                svg: picSkin, alt: q('Tế bào da có hạt melanin che nhân và tế bào da có ít melanin, cùng dưới ánh nắng.', 'Skin cells with melanin grains shading the nucleus, and skin cells with little melanin, both in sunlight.') },
              { text: q('Tật di truyền: đột biến làm hình dạng cơ thể khác đi, như dính ngón, thừa ngón. Nhiều tật có thể phẫu thuật.', 'Genetic defect: a mutation changes the shape of a body part, such as joined or extra fingers. Many can be treated with surgery.'),
                svg: picHands, alt: q('Ba bàn tay: năm ngón, hai ngón dính nhau, thừa một ngón.', 'Three hands: five fingers, two joined fingers, one extra finger.') },
              { text: q('Hội chứng Down do có 3 nhiễm sắc thể số 21. Hội chứng Turner gặp ở nữ, thiếu một phần hoặc cả chiếc X.', 'A person with Down syndrome has 3 copies of chromosome 21. A person with Turner syndrome is female and lacks part or all of one X.'),
                svg: picDown, alt: q('Bên trái có 2 nhiễm sắc thể số 21, bên phải có 3.', 'Two copies of chromosome 21 on the left, three on the right.') },
              { text: q('Tia UV, chất phóng xạ và một số hoá chất độc có thể làm hỏng DNA, nên đột biến xảy ra nhiều hơn.', 'UV rays, radioactive substances and some toxic chemicals can damage DNA, so mutations happen more often.'),
                svg: picMutagen, alt: q('Mặt trời, biển báo phóng xạ, bình xịt hoá chất và một đoạn DNA bị đứt một bậc.', 'The sun, a radiation sign, a spray bottle, and a DNA ladder with one broken rung.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người tưởng bệnh di truyền là do ăn ở hay kiêng cữ sai. Đột biến phần lớn xảy ra ngẫu nhiên, nên đừng trách bố mẹ hay người bệnh.', 'Many people think genetic diseases come from doing something wrong. Most mutations happen by chance, so do not blame the parents or the person.') },
          {
            type: 'chain',
            title: q('Di truyền học và hôn nhân', 'Genetics and marriage'),
            items: [
              { text: q('Họ hàng gần dễ cùng nhận một allele lặn hiếm từ ông bà. Con của họ dễ nhận đủ hai allele đó hơn.', 'Close relatives can easily get the same rare recessive allele from their grandparents. Their child is then more likely to get two of it.'),
                svg: picKin, alt: q('Cây gia đình: allele a đi từ người ông xuống em bé bằng hai đường.', 'A family tree: allele a goes from the grandfather down to the baby in two ways.') },
              { text: q('Luật cấm cưới trong phạm vi ba đời, cấm chọn giới tính thai nhi. Nam đủ 20, nữ đủ 18 tuổi mới được cưới.', 'The marriage law forbids marriage within three generations and choosing a baby\'s sex. Men must be 20 and women 18 to marry.'),
                svg: picLaw, alt: q('Ba đời trong một gia đình, có dấu cấm giữa hai người đời 3; tuổi kết hôn nam từ 20, nữ từ 18.', 'Three generations of a family with a ban sign between two people in generation 3; marriage age 20 for men, 18 for women.') },
              { text: q('Mẹ càng lớn tuổi, trứng càng dễ chia nhầm nhiễm sắc thể. Nguy cơ tăng dần từng năm, không nhảy vọt.', 'As a mother gets older, chromosomes in her eggs are more often shared out wrongly. The risk rises year by year, with no jump.'),
                svg: picAge, alt: q('Đường cong nguy cơ hội chứng Down theo tuổi mẹ: 30 tuổi 1/940, 35 tuổi 1/350, 40 tuổi 1/85.', 'A curve of the risk of Down syndrome by mother\'s age: 1/940 at 30, 1/350 at 35, 1/85 at 40.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nhiều người tưởng đã khoẻ mạnh thì không mang allele gây bệnh. Thật ra người khoẻ vẫn có thể mang một allele lặn mà không biết.', 'Many people think that being healthy means carrying no disease allele. In fact a healthy person can carry a recessive allele without knowing.') },
          { type: 'callout', kind: 'warning', text: q('Bài này không thay cho khám bệnh. Nhà con lo về một bệnh di truyền thì hỏi bác sĩ hoặc phòng tư vấn di truyền, đừng tự đoán.', 'This lesson does not replace a doctor. If your family worries about a genetic disease, ask a doctor or a genetic counsellor; do not guess.') },
          {
            type: 'check',
            question: {
              id: 'b9hg-c1', type: 'mcq', kind: 'explain',
              prompt: q('Tú và Mai là con cô, con cậu. Tú họ Lê, Mai họ Trần. Có người bảo khác họ thì cưới nhau được. Nhận xét nào đúng?', 'Tu and Mai are cousins: Tu\'s mother and Mai\'s father are sister and brother. Their family names differ, so someone says they may marry. Which comment is right?'),
              options: [
                { text: q('Không được, vì khác họ vẫn chung ông bà', 'No, different names but the same grandparents'), correct: true, feedback: q('Đúng. Gene đi theo người sinh ra mình, không đi theo tên họ.', 'Right. Genes follow the people we are born from, not family names.') },
                { text: q('Được, vì khác họ thì không chung gene nào', 'Yes, different names mean no shared genes'), feedback: q('Mẹ của Tú và bố của Mai là hai chị em. Họ nhận gene từ những ai?', 'Tu\'s mother and Mai\'s father are sister and brother. Whom did they get their genes from?') },
                { text: q('Được, vì luật chỉ cấm anh chị em ruột', 'Yes, the law only bans brothers and sisters'), feedback: q('Con thử đếm đời: bắt đầu từ người sinh ra cả mẹ Tú và bố Mai là đời 1.', 'Count the generations: whoever had both Tu\'s mother and Mai\'s father is generation 1.') },
                { text: q('Không được, vì con họ chắc chắn mắc bệnh', 'No, their children would surely be ill'), feedback: q('Nguy cơ tăng có nghĩa là lần nào cũng xảy ra không? Con nhớ lại trò So hai nhà.', 'Does a higher risk mean it happens every time? Think back to Compare two families.') }
              ],
              explain: q('Tú và Mai là đời thứ ba tính từ ông bà chung. Sách học của con có thể ghi 20–30 % con cháu bị ảnh hưởng; với anh em họ, một tổng hợp y học ghi nguy cơ thêm khoảng 2–3 điểm phần trăm.', 'Tu and Mai are the third generation from the grandparents they share. Your school book may say 20–30% of children are affected; for cousins, a medical review gives about 2–3 percentage points of extra risk.')
            }
          },
          {
            type: 'chain',
            title: q('Công nghệ di truyền', 'Genetic technology'),
            items: [
              { text: q('Plasmid là vòng DNA nhỏ của vi khuẩn. Người ta ghép gene cần dùng vào plasmid để nó chở gene vào tế bào khác.', 'A plasmid is a small ring of bacterial DNA. A useful gene is joined into it, and the plasmid carries the gene into another cell.'),
                svg: picPlasmid, alt: q('Một đoạn gene màu đỏ được ghép vào vòng plasmid, rồi vòng này vào trong tế bào.', 'A red piece of gene is joined into a plasmid ring, and the ring goes into a cell.') },
              { text: q('Vi khuẩn nhận gene insulin của người sẽ tạo insulin để làm thuốc. Có loại vi khuẩn chuyển gene giúp phân huỷ dầu tràn.', 'Bacteria given the human insulin gene make insulin for medicine. Some engineered bacteria can help break down spilled oil.'),
                svg: picInsulin, alt: q('Vi khuẩn mang vòng DNA có gene đỏ, tạo ra các giọt insulin đưa vào lọ thuốc.', 'A bacterium with a DNA ring and a red gene makes drops of insulin that go into a medicine vial.') },
              { text: q('Ngô Bt nhận gene từ vi khuẩn nên lá có protein diệt sâu. Đu đủ chuyển gene chống được bệnh do virus.', 'Bt corn got a gene from a bacterium, so its leaves hold a protein that kills caterpillars. Engineered papaya resists a virus.'),
                svg: picCorn, alt: q('Cây ngô thường bị sâu ăn thủng lá, cây ngô Bt còn nguyên lá.', 'Plain corn with leaves eaten by a caterpillar, and Bt corn with whole leaves.') },
              { text: q('Liệu pháp gene: virus đã bỏ phần gây bệnh chở gene lành vào tế bào. Một bệnh võng mạc đã có thuốc loại này.', 'Gene therapy: a virus with its harmful part removed carries a healthy gene into cells. One eye disease already has such a treatment.'),
                svg: picTherapy, alt: q('Một virus mang đoạn gene đỏ đưa gene vào nhân tế bào.', 'A virus with a red piece of gene brings it into the nucleus of a cell.') },
              { text: q('Mỗi vạch DNA của con đều có ở mẹ hoặc ở bố. So các vạch, người ta tìm được người thân hoặc nghi phạm.', 'Every DNA band of a child is found in the mother or the father. Comparing bands helps find relatives or suspects.'),
                svg: picBands, alt: q('Ba cột vạch DNA của mẹ, con và bố; vạch của con nối sang mẹ hoặc bố.', 'Three columns of DNA bands for mother, child and father; the child\'s bands are linked to one of the parents.') }
            ]
          },
          { type: 'callout', kind: 'tip', text: q('Đạo đức sinh học là cân cả ích lợi lẫn rủi ro. Gene mới có thể lan sang cây dại, và người mua cần nhãn ghi rõ để tự chọn.', 'Bioethics weighs both benefits and risks. A new gene may spread to wild plants, and buyers need clear labels so they can choose.') },
          {
            type: 'check',
            question: {
              id: 'b9hg-c2', type: 'mcq', kind: 'explain',
              prompt: q('Một bạn đề xuất: thay vì chuyển gene Bt, chỉ cần tiêm protein diệt sâu vào hạt ngô rồi gieo. Các đời ngô sau có kháng sâu không?', 'A student suggests: instead of moving the Bt gene, inject the caterpillar-killing protein into corn seeds and sow them. Will later generations resist caterpillars?'),
              options: [
                { text: q('Có, vì protein được chia đều cho các hạt đời sau', 'Yes, the protein is shared out among later seeds'), feedback: q('Lượng protein tiêm vào có hạn. Qua mỗi đời, nó còn lại bao nhiêu?', 'Only so much protein was injected. How much is left after each generation?') },
                { text: q('Không, vì cây không có gene để tự tạo protein ấy', 'No, the plants have no gene to make that protein'), correct: true, feedback: q('Đúng. Đời sau nhận DNA, và DNA mới là bản chỉ dẫn để tạo protein.', 'Right. Later generations get DNA, and DNA holds the instructions for the protein.') },
                { text: q('Có, vì protein vào tế bào sẽ đổi thành gene mới', 'Yes, protein inside a cell turns into a new gene'), feedback: q('Con nhớ lại chiều truyền thông tin: gene → mRNA → protein. Có mũi tên quay ngược từ protein không?', 'Recall the flow of information: gene → mRNA → protein. Is there an arrow back from protein?') },
                { text: q('Không, vì cây ngô không tạo được protein nào', 'No, corn plants cannot make any protein at all'), feedback: q('Hạt ngô con ăn có chất đạm không? Chất đạm ấy từ đâu ra?', 'Does the corn you eat contain protein? Where does it come from?') }
              ],
              explain: q('Protein tiêm vào sẽ bị phân huỷ dần. Phải đưa gene vào hệ gene của cây thì tế bào mới tự tạo protein và truyền khả năng ấy cho đời sau.', 'Injected protein breaks down little by little. The gene must enter the plant\'s genome for cells to make the protein themselves and pass the ability on.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: q('Hai phần của bài: cây gia đình và vòng plasmid mang gene.', 'The two parts of the lesson: a family tree and a plasmid ring with a gene.') },
        keyPoints: [
          { text: q('Bệnh di truyền đổi chức năng, tật di truyền đổi hình dạng, không lây.', 'Genetic diseases disturb function, genetic defects change shape; neither is catching.'),
            svg: picHands, alt: q('Ba bàn tay có số ngón khác nhau', 'Three hands with different fingers') },
          { text: q('Họ hàng gần cưới nhau thì hai allele lặn dễ gặp nhau.', 'When close relatives marry, two recessive alleles meet more easily.'),
            svg: picKin, alt: q('Allele a đi hai đường xuống em bé', 'Allele a reaches the baby in two ways') },
          { text: q('Tuổi mẹ tăng thì nguy cơ hội chứng Down tăng dần.', 'As a mother\'s age rises, the risk of Down syndrome rises gradually.'),
            svg: picAge, alt: q('Đường cong đi lên từ từ', 'A curve that climbs gradually') },
          { text: q('Plasmid hoặc virus chở gene cần dùng vào tế bào.', 'A plasmid or a virus carries the useful gene into a cell.'),
            svg: picPlasmid, alt: q('Gene ghép vào plasmid', 'A gene joined into a plasmid') },
          { text: q('Dùng công nghệ gene phải xét cả ích lợi và rủi ro.', 'Using gene technology means weighing benefits and risks.'),
            svg: picCorn, alt: q('Ngô thường và ngô Bt', 'Plain corn and Bt corn') }
        ],
        links: [
          { lesson: 'b9-chromosome-mutation', note: q('Hội chứng Down và Turner đều do đột biến nhiễm sắc thể mà con đã học.', 'Down and Turner syndromes both come from the chromosome mutations you have studied.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b9hg-p1', type: 'mcq', kind: 'connect',
            figure: { svg: picKaryo, alt: q('Bộ nhiễm sắc thể có 22 cặp và một chiếc X, chỗ bên cạnh để trống.', 'A set of chromosomes with 22 pairs and one X, with an empty place beside it.') },
            prompt: q('Bé Lan có 22 cặp nhiễm sắc thể thường và chỉ một chiếc X. Hai giao tử nào có thể đã tạo nên bé?', 'Lan has 22 pairs of ordinary chromosomes and only one X. Which two gametes could have formed her?'),
            options: [
              { text: q('Trứng có hai chiếc X, tinh trùng có một chiếc X', 'An egg with two X, a sperm with one X'), feedback: q('Con cộng số X của hai giao tử này xem được mấy chiếc.', 'Add up the X chromosomes of these two gametes. How many are there?') },
              { text: q('Trứng có một chiếc X, tinh trùng không có X hay Y', 'An egg with one X, a sperm with no X or Y'), correct: true, feedback: q('Đúng. Một giao tử đã thiếu nhiễm sắc thể giới tính vì lúc giảm phân chia nhầm.', 'Right. One gamete lacked a sex chromosome because of a mistake in meiosis.') },
              { text: q('Trứng không có chiếc X nào, tinh trùng có một Y', 'An egg with no X at all, a sperm with one Y'), feedback: q('Hợp tử này có chiếc X nào không? Con nhìn lại hình.', 'Does this zygote have any X? Look at the picture again.') },
              { text: q('Trứng có một chiếc X, tinh trùng có một chiếc Y', 'An egg with one X, a sperm with one Y'), feedback: q('Hai giao tử này đều chia đúng. Em bé sinh ra là trai hay gái?', 'Both of these gametes are normal. Would the baby be a boy or a girl?') }
            ],
            explain: q('Một X cộng với không có X hay Y thì được 45 nhiễm sắc thể, chỉ một X. Đó là hội chứng Turner. Trứng thiếu X gặp tinh trùng mang X cũng cho kết quả như vậy.', 'One X plus no X or Y gives 45 chromosomes with a single X. That is Turner syndrome. An egg without X meeting a sperm with X gives the same result.')
          },
          {
            id: 'b9hg-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Một bài đăng viết: “Có giống cây biến đổi gene gây dị ứng khi thử nghiệm, vậy mọi sản phẩm biến đổi gene đều độc, phải cấm hết.” Lập luận này sai ở đâu?', 'A post says: “One engineered plant caused allergies in a test, so every genetically modified product is toxic and all must be banned.” Where does the argument go wrong?'),
            options: [
              { text: q('Lấy một trường hợp để kết luận cho mọi sản phẩm', 'It judges every product from one single case'), correct: true, feedback: q('Đúng. Mỗi sản phẩm mang gene khác nhau nên phải kiểm tra riêng.', 'Right. Each product carries a different gene, so each needs its own check.') },
              { text: q('Cây biến đổi gene không bao giờ có rủi ro gì cả', 'Engineered plants never carry any risk at all'), feedback: q('Nếu không bao giờ có rủi ro thì người ta thử nghiệm trước khi bán để làm gì?', 'If there were never any risk, why test the plants before selling them?') },
              { text: q('Công nghệ gene chỉ dùng để làm thuốc, không dùng cho cây', 'Gene technology is only for medicines, not for plants'), feedback: q('Con nhớ lại cây ngô Bt và cây đu đủ trong bài.', 'Think back to the Bt corn and the papaya in the lesson.') },
              { text: q('Dị ứng là bệnh lây, không liên quan gì đến thức ăn', 'Allergies are catching and have nothing to do with food'), feedback: q('Có bạn nào ăn tôm hay lạc bị nổi mẩn không? Bạn ngồi cạnh có bị theo không?', 'Do you know anyone who gets a rash from shrimp or peanuts? Does the person beside them get it too?') }
            ],
            explain: q('Tổ chức Y tế Thế giới khuyên đánh giá từng sản phẩm. Một giống không đạt thì dừng giống ấy, như người ta vẫn làm. Insulin từ vi khuẩn chuyển gene đã giúp rất nhiều người.', 'The World Health Organization advises checking each product. If one fails, that one is stopped. Insulin from engineered bacteria has helped a great many people.')
          },
          {
            id: 'b9hg-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Một người đi nắng nhiều, tia UV gây đột biến ở vài tế bào da tay. Sau này người ấy sinh con. Con có nhận đột biến đó không?', 'Someone spends a lot of time in the sun and UV causes a mutation in a few skin cells of the hand. Later this person has a child. Does the child get that mutation?'),
            options: [
              { text: q('Không, vì da tay không tạo ra giao tử', 'No, skin of the hand does not make gametes'), correct: true, feedback: q('Đúng. Con chỉ nhận DNA có trong trứng và tinh trùng.', 'Right. A child only gets the DNA in the egg and the sperm.') },
              { text: q('Có, vì mọi đột biến đều truyền sang con', 'Yes, every mutation is passed on to children'), feedback: q('Em bé bắt đầu từ hai tế bào nào? Tế bào da tay có trong đó không?', 'Which two cells does a baby start from? Is a skin cell one of them?') },
              { text: q('Có, vì máu chở đột biến từ da đến thai nhi', 'Yes, blood carries the mutation to the baby'), feedback: q('Đột biến nằm trong DNA ở nhân tế bào da. Máu có lấy DNA ấy ra để đổi DNA của em bé không?', 'The mutation sits in the DNA inside a skin cell. Does blood take that DNA out and change the baby\'s DNA?') },
              { text: q('Không, vì tia UV không bao giờ gây đột biến', 'No, UV rays never cause any mutation'), feedback: q('Vậy vì sao phơi nắng gắt nhiều năm lại dễ bị ung thư da?', 'Then why do years of strong sun make skin cancer more likely?') }
            ],
            explain: q('Đột biến ở da có thể gây hại cho chính người đó, như ung thư da, nên vẫn phải che nắng. Đột biến chỉ truyền sang con khi có trong trứng hoặc tinh trùng.', 'A mutation in the skin can harm that person, for example skin cancer, so sun protection still matters. It is passed on only if it is in an egg or a sperm.')
          },
          {
            id: 'b9hg-p4', type: 'mcq', kind: 'explain',
            prompt: q('Cô Hoa có thai ở tuổi 36 và rất lo. Hàng xóm mỗi người nói một kiểu. Câu nào đúng với những gì con đã học?', 'Hoa is pregnant at 36 and very worried. The neighbours all say different things. Which one fits what you have learned?'),
            options: [
              { text: q('Luật không cho phụ nữ sinh con sau tuổi 35', 'The law does not let women give birth after 35'), feedback: q('Con xem lại hình về luật: hai con số tuổi ở đó nói về việc gì?', 'Look at the picture about the law again: what are the two ages there about?') },
              { text: q('Phần lớn em bé vẫn khoẻ, cô nên đi khám sàng lọc', 'Most babies are still healthy; do go for screening'), correct: true, feedback: q('Đúng. Nguy cơ có cao hơn trước, nhưng vẫn là số ít. Bác sĩ sẽ tư vấn cụ thể cho cô.', 'Right. The risk is higher than before but still small. A doctor can give her clear advice.') },
              { text: q('Qua tuổi 35, trứng nào cũng thừa nhiễm sắc thể', 'After 35, every egg has an extra chromosome'), feedback: q('Ở tuổi 35 hình ghi 1/350. Con thử nói phân số ấy thành lời.', 'The picture shows 1/350 at age 35. Say that fraction in words.') },
              { text: q('Tuổi mẹ không ảnh hưởng gì, cô khỏi cần đi khám', 'A mother\'s age changes nothing; no need for a check-up'), feedback: q('Con nhìn đường cong theo tuổi mẹ: nó nằm ngang hay đi lên?', 'Look at the curve for mother\'s age: is it flat or does it climb?') }
            ],
            explain: q('Sách học của con có thể khuyên mẹ không nên sinh sau 35 tuổi. Đó là lời khuyên sức khoẻ, không phải điều luật, và nguy cơ tăng dần chứ không nhảy vọt ở tuổi 35.', 'Your school book may advise mothers not to give birth after 35. That is health advice, not a law, and the risk climbs gradually instead of jumping at 35.')
          },
          {
            id: 'b9hg-p5', type: 'mcq', kind: 'explain',
            prompt: q('Liệu pháp gene đưa một gene lành vào tế bào. Vì sao cách này hợp với bệnh do một gene hỏng mà không hợp với hội chứng Down?', 'Gene therapy brings one healthy gene into cells. Why does it suit a disease caused by one faulty gene but not Down syndrome?'),
            options: [
              { text: q('Vì hội chứng Down do dư cả một nhiễm sắc thể', 'Down syndrome comes from a whole extra chromosome'), correct: true, feedback: q('Đúng. Tế bào không thiếu gene lành, nên thêm một gene không giải quyết được.', 'Right. The cells do not lack a healthy gene, so adding one does not help.') },
              { text: q('Vì virus không vào được tế bào có 47 nhiễm sắc thể', 'Viruses cannot enter cells with 47 chromosomes'), feedback: q('Người có hội chứng Down có bị cúm không? Cúm do đâu mà có?', 'Can people with Down syndrome catch the flu? What causes flu?') },
              { text: q('Vì hội chứng Down là do vi khuẩn chứ không do gene', 'Down syndrome comes from bacteria, not from genes'), feedback: q('Con xem lại hình nhiễm sắc thể số 21: hai bên khác nhau ở chỗ nào?', 'Look at the picture of chromosome 21 again: how do the two sides differ?') },
              { text: q('Vì hội chứng Down chỉ xuất hiện khi đã lớn tuổi', 'Down syndrome only appears when a person is old'), feedback: q('Số nhiễm sắc thể của một người được quyết định từ lúc nào?', 'When is the number of a person\'s chromosomes decided?') }
            ],
            explain: q('Thêm một gene chỉ có ích khi tế bào đang thiếu gene ấy. Với người có hội chứng Down, khám sớm, học tập và được bạn bè đón nhận mới là điều giúp nhiều nhất.', 'Adding a gene helps only when cells lack that gene. For people with Down syndrome, early health care, schooling and being welcomed by friends help the most.')
          },
          {
            id: 'b9hg-p6', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử ở một vùng, nhiều năm liền cứ 100 bé gái ra đời thì có 118 bé trai. Khoảng 25 năm sau, điều gì dễ xảy ra nhất?', 'Suppose that in one region, for many years, 118 boys are born for every 100 girls. What is most likely about 25 years later?'),
            options: [
              { text: q('Nhiều nam giới khó tìm vợ, phụ nữ chịu thêm sức ép', 'Many men cannot find a wife, women face more pressure'), correct: true, feedback: q('Đúng. Lứa trẻ ấy lớn lên thì số nam nhiều hơn hẳn số nữ.', 'Right. When those children grow up, men clearly outnumber women.') },
              { text: q('Con gái hiếm nên sẽ hết bị phân biệt đối xử', 'Girls are rare, so nobody treats them unfairly any more'), feedback: q('Vì sao các gia đình ấy chọn sinh con trai? Ít con gái đi có làm mất suy nghĩ đó không?', 'Why did those families choose boys? Does having fewer girls remove that way of thinking?') },
              { text: q('Tự nhiên sẽ sinh bù nhiều bé gái cho cân bằng lại', 'Nature will make up for it with many extra baby girls'), feedback: q('Tinh trùng mang X và mang Y có biết trong vùng đang thiếu bé gái không?', 'Do sperm with X or Y know that the region is short of girls?') },
              { text: q('Không có gì thay đổi, vì tổng số trẻ vẫn như cũ', 'Nothing changes, since the total number of children is the same'), feedback: q('Tổng số có thể như cũ. Còn số người mỗi giới trong lứa ấy thì sao?', 'The total may be the same. What about the number of each sex in that group?') }
            ],
            explain: q('Tự nhiên có khoảng 104–106 bé trai trên 100 bé gái. Chênh nhiều hơn thường là do chọn giới tính thai nhi, nên cả Luật Hôn nhân và gia đình lẫn Luật Dân số đều cấm.', 'Naturally there are about 104–106 boys for 100 girls. A bigger gap usually comes from choosing the baby\'s sex, so both the marriage law and the population law forbid it.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng di truyền học để tìm người thân, chọn nơi trồng lúa và bảo vệ sức khoẻ gia đình.', 'Use genetics to find a relative, choose where to grow rice, and protect a family\'s health.'),
        questions: [
          {
            id: 'b9hg-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picFind, alt: q('Vạch DNA của mẹ, của con và của bốn người đàn ông đánh số 1 đến 4.', 'DNA bands of the mother, the child and four men numbered 1 to 4.') },
            prompt: q('Một người thất lạc bố từ nhỏ. Có bốn người đến nhận. Hình là vạch DNA đã vẽ đơn giản. Ai có thể là bố?', 'A person lost contact with Dad as a small child. Four men come forward. The picture shows simplified DNA bands. Who could be the father?'),
            options: [
              { text: q('Người 1', 'Man 1'), feedback: q('Con gạch những vạch người con nhận từ mẹ. Người 1 có đủ các vạch còn lại không?', 'Cross out the bands the child got from Mum. Does man 1 have all the bands that are left?') },
              { text: q('Người 2', 'Man 2'), correct: true, feedback: q('Đúng. Vạch nào của người con mà mẹ không có thì người này đều có.', 'Right. Every band of the child that Mum lacks is found in this man.') },
              { text: q('Người 3', 'Man 3'), feedback: q('Con dò vạch trên cùng của người con: mẹ có không, người 3 có không?', 'Check the top band of the child: does Mum have it, and does man 3?') },
              { text: q('Người 4', 'Man 4'), feedback: q('Người này giống người con nhiều vạch, nhưng những vạch ấy mẹ cũng có. Vạch mẹ không có thì sao?', 'This man shares many bands with the child, but Mum has some of those too. What about the bands Mum lacks?') }
            ],
            explain: q('Bỏ các vạch trùng với mẹ, người con còn hai vạch phải đến từ bố. Chỉ người 2 có cả hai. Xét nghiệm thật so nhiều vị trí DNA hơn rồi mới kết luận. Cách này cũng giúp tìm tên cho hài cốt liệt sĩ.', 'Remove the bands shared with Mum and two are left that must come from Dad. Only man 2 has both. Real tests compare many more places before deciding. The same method helps name the remains of fallen soldiers.')
          },
          {
            id: 'b9hg-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giống “lúa vàng” được chuyển gene để hạt có β-carotene, chất mà cơ thể đổi thành vitamin A. Nơi nào cần xem xét giống lúa này nhất?', '“Golden rice” was given genes so that its grains hold β-carotene, which the body turns into vitamin A. Which place has the most reason to consider it?'),
            options: [
              { text: q('Nơi trẻ ăn gần như chỉ có cơm, nhiều em bị quáng gà', 'Children eat almost only rice, many see poorly at dusk'), correct: true, feedback: q('Đúng. Quáng gà là dấu hiệu hay gặp khi thiếu vitamin A.', 'Right. Poor sight at dusk is a common sign of too little vitamin A.') },
              { text: q('Nơi ruộng lúa năm nào cũng bị sâu đục thân phá hại', 'Rice fields are damaged by stem borers every single year'), feedback: q('Gene thêm vào lúa vàng tạo ra chất gì? Chất ấy có diệt sâu không?', 'What do the added genes make? Does that substance kill insects?') },
              { text: q('Nơi trẻ ngày nào cũng ăn trứng, cà rốt và rau xanh', 'Children eat eggs, carrots and green vegetables daily'), feedback: q('Cà rốt và rau xanh đã có sẵn chất nào rồi?', 'What do carrots and green vegetables already contain?') },
              { text: q('Nơi đất trồng bị nhiễm dầu do tàu chở dầu gặp nạn', 'Farmland is polluted with oil after a tanker accident'), feedback: q('Hạt gạo có thêm β-carotene thì đất có bớt dầu không?', 'If the grains hold β-carotene, does the soil lose any oil?') }
            ],
            explain: q('Chọn một giống chuyển gene phải bắt đầu từ vấn đề cần giải quyết. Sau đó vẫn phải xét an toàn, giá cả và các cách khác, như ăn thêm rau quả hoặc uống vitamin A theo chương trình y tế.', 'Choosing an engineered crop starts with the problem to solve. Safety, cost and other ways, such as more fruit and vegetables or vitamin A from health programmes, must still be weighed.')
          },
          {
            id: 'b9hg-a3', type: 'open', kind: 'real-world',
            prompt: q('Con chọn 2 việc mà gia đình hoặc địa phương có thể làm để giảm nguy cơ bệnh, tật di truyền. Mỗi việc giúp được gì?', 'Choose 2 things a family or a community can do to lower the risk of genetic diseases and defects. How does each one help?'),
            points: [
              q('Một việc giảm tác nhân gây đột biến: hoá chất độc, phóng xạ.', 'One step that cuts mutagens: toxic chemicals, radiation.'),
              q('Một việc về hôn nhân, sinh con: không cưới họ hàng gần, đi khám.', 'One step about marriage and birth: no close kin, go for check-ups.'),
              q('Nói rõ vì sao mỗi việc làm giảm nguy cơ.', 'Say why each step lowers the risk.')
            ],
            model: q('Nhà em đeo găng, khẩu trang khi dùng thuốc trừ sâu và để xa thức ăn, để ít tiếp xúc chất có thể gây đột biến. Xã nhắc mọi người không kết hôn trong phạm vi ba đời, vì hai allele lặn dễ gặp nhau. Cô chú sắp cưới thì đi khám và hỏi bác sĩ.', 'We wear gloves and masks when using pesticides and keep them away from food, so we touch fewer mutagens. Our commune reminds people not to marry within three generations, as recessive alleles meet more easily. Couples see a doctor before marrying.'),
            explain: q('Không cách nào đưa nguy cơ về 0, vì đột biến vẫn xảy ra ngẫu nhiên. Nhưng mỗi việc đúng lúc làm nguy cơ nhỏ đi, và ai có bệnh, tật di truyền cũng cần được tôn trọng.', 'Nothing brings the risk to zero, since mutations still happen by chance. But each step at the right time makes it smaller, and everyone with a genetic condition deserves respect.')
          }
        ],
        mission: q('Con vẽ cây gia đình từ ông bà đến đời con, ghi đời 1, đời 2, đời 3 và tô những ai trong phạm vi ba đời với con. Hỏi người lớn để vẽ cho đúng. Con cũng có thể vẽ một gia đình tưởng tượng.', 'Draw a family tree from your grandparents down to you. Write generation 1, 2 and 3, and colour everyone within three generations of you. Ask an adult to help you get it right. You can also draw an imaginary family.')
      },

      review: {
        cards: [
          { id: 'b9hg-r1', front: q('Bệnh di truyền và tật di truyền khác nhau thế nào?', 'How do genetic diseases and genetic defects differ?'), back: q('Bệnh di truyền làm rối loạn chức năng của cơ quan (bạch tạng, một số dạng điếc bẩm sinh). Tật di truyền làm hình dạng cơ thể khác đi (dính ngón, thừa ngón).', 'A genetic disease disturbs how an organ works (albinism, some kinds of deafness from birth). A genetic defect changes the shape of the body (joined or extra fingers).') },
          { id: 'b9hg-r2', front: q('Kể 3 tác nhân trong môi trường làm đột biến xảy ra nhiều hơn.', 'Name 3 things in the environment that make mutations more frequent.'), back: q('Chất phóng xạ, tia UV và một số hoá chất độc (trong công nghiệp, thuốc trừ sâu, thuốc diệt cỏ).', 'Radioactive substances, UV rays and some toxic chemicals (from industry, pesticides, weedkillers).') },
          { id: 'b9hg-r3', front: q('Vì sao luật cấm kết hôn trong phạm vi ba đời?', 'Why does the law forbid marriage within three generations?'), back: q('Họ hàng gần dễ cùng mang một allele lặn từ tổ tiên chung, nên con của họ dễ nhận đủ hai allele và mắc bệnh hơn.', 'Close relatives often carry the same recessive allele from a shared ancestor, so their children are more likely to get two of it and be ill.') },
          { id: 'b9hg-r4', front: q('Luật ghi tuổi kết hôn thế nào? Tuổi mẹ ảnh hưởng ra sao đến nguy cơ hội chứng Down?', 'What marriage ages does the law set? How does a mother\'s age affect the risk of Down syndrome?'), back: q('Nam từ đủ 20, nữ từ đủ 18 tuổi. Tuổi mẹ càng cao thì nguy cơ càng tăng dần, nên đi khám sàng lọc. Luật không cấm sinh con theo tuổi.', 'Men from 20, women from 18. The risk rises gradually with the mother\'s age, so screening is advised. The law sets no age limit for having a baby.') },
          { id: 'b9hg-r5', front: q('Nêu 3 ứng dụng của công nghệ di truyền.', 'Name 3 uses of genetic technology.'), back: q('Nông nghiệp: ngô Bt, đu đủ kháng virus. Y học: insulin, vaccine mRNA, liệu pháp gene. Pháp y: so vạch DNA để tìm người.', 'Farming: Bt corn, virus-resistant papaya. Medicine: insulin, mRNA vaccines, gene therapy. Forensics: comparing DNA bands to identify people.') },
          { id: 'b9hg-r6', front: q('Đạo đức sinh học nhắc ta xét những gì khi dùng sinh vật biến đổi gene?', 'What does bioethics ask us to weigh when using genetically modified organisms?'), back: q('Cân ích lợi với rủi ro: gene mới lan sang loài hoang dại, giảm đa dạng nguồn gene; và ghi nhãn rõ ràng cho người mua.', 'Weigh the benefits against the risks: new genes spreading to wild species and less genetic diversity; and give buyers clear labels.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
