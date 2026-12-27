/* Lesson: b9-life-history: sự sống trên Trái Đất có từ bao giờ (KHTN 9, Bài 51: only scope and terms checked, nothing copied). Version 1.
 * Sources, 2026-12-26. [P] = page or paper text read; [S] = only the extract shown by the search engine was read.
 * - Age of the Earth 4.54 billion years, uncertainty under 1 percent: USGS, https://pubs.usgs.gov/gip/geotime/age.html [S]. The lesson rounds to 4.5.
 * - First life: traces about 3.5 billion years old (Pilbara, Australia) are widely accepted; claims of 3.7 (Greenland) and 4.1 billion (zircon) are disputed:
 *   Science News, https://www.sciencenews.org/article/lifes-early-traces ; Nature news 2016, https://www.nature.com/articles/nature.2016.20506 [S]
 * - Rise of oxygen between 2.4 and 2.1 billion years ago, oxygen from cyanobacteria: American Society for Microbiology,
 *   https://asm.org/articles/2022/february/the-great-oxidation-event-how-cyanobacteria-change [P]; Lyons et al., Nature 2014, doi 10.1038/nature13068 [S]
 * - River grains of pyrite common before that rise, then gone because oxygen destroys them: Johnson et al., GSA Bulletin 2014, doi 10.1130/B30949.1 [S].
 *   They show very little oxygen, not strictly none.
 * - Eukaryote fossils 1.64 billion years old, "clearly not the beginning": UC Santa Barbara, https://news.ucsb.edu/2024/021319/even-oldest-eukaryote-fossils-show-dazzling-diversity-and-complexity [P].
 *   Gene-based estimates for the last common ancestor run from about 1.1 to 2.3 billion: Eme et al. 2014, https://pmc.ncbi.nlm.nih.gov/articles/PMC4107988 [S]
 * - Many-celled eukaryotes, 1.63 billion years: Miao et al., Science Advances 2024, doi 10.1126/sciadv.adk3208 (also used by b9-evolution; school books may say 1.8).
 * - Oldest large complex fossils, 574 million years, some of them probably animals: Memorial University,
 *   https://mun.ca/marcomm/news-releases/archive/2019-2020/new-study-confirms-newfoundland-as-home-to-worlds-oldest-animal-fossils.php [S]
 * - Small thin animals manage with little oxygen; large, active ones and hunters do not. Whether oxygen was the main trigger is still debated:
 *   Knoll and Sperling, PNAS 2014, doi 10.1073/pnas.1401745111 [P]
 * - Land plants about 470 million years (spores): https://pmc.ncbi.nlm.nih.gov/articles/PMC3248713/ [S]. Arthropods on land more than 410 million years ago:
 *   University of Texas, https://news.utexas.edu/2017/07/05/animal-thought-to-be-first-air-breather-loses-claim-to-fame [S]
 * - Dinosaurs from about 230 million years ago: Natural History Museum, https://www.nhm.ac.uk/discover/where-did-dinosaurs-come-from.html ;
 *   end 66 million: Morgan et al. 2022, doi 10.1038/s43017-022-00283-y ; no people with them: USGS, https://pubs.usgs.gov/gip/dinosaurs/people.html [S]
 * - Homo sapiens about 300 000 years: Smithsonian, https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens (as in b9-evolution)
 * - Mammoths lived until about 4 000 years ago: National Geographic, https://www.nationalgeographic.com/science/article/woolly-mammoth-last-extinction-genetics [S]
 * - Older layers below in undisturbed rock: US National Park Service, https://home.nps.gov/articles/geologic-principles-superposition-and-original-horizontality.htm [S];
 *   a fossil between two dated ash beds: https://www.nps.gov/articles/000/hafo-paleo-ash-beds.htm [P]
 * - Hard parts, quick burial, mud without oxygen: Paleontological Research Institution, https://digitalatlasofancientlife.org/learn/nature-fossil-record/the-process-of-fossilization/ [P]
 * - Coelacanth, youngest fossil 66 million years, caught alive in 1938: Natural History Museum, https://www.nhm.ac.uk/discover/coelacanths-the-fish-that-outdid-the-loch-ness-monster.html [S]
 * All pictures are our own SVG. Ash ages in the pictures and the rabbit bone are invented examples. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, arrow = S.arrow;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a';
  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function at(x, y, k, inner) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + k + ')">' + inner + '</g>'; }
  function rect(x, y, w, h, fill, line, rx, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function dot(x, y, r, fill, line) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, line) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + '/>'; }
  function path(d, line, w, fill) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (line ? ' stroke="' + line + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }

  /* ---------- small things, centred on (0, 0) ---------- */
  var SHELL = path('M-20,12 Q-24,-18 2,-18 Q24,-16 22,6 Q20,14 8,14 Z', '#78350f', 2.5, '#fde68a') + path('M14,4 Q12,-10 0,-10 Q-12,-8 -10,2 Q-6,9 2,5 Q6,0 0,-2', '#78350f', 2.5);
  var LEAF = path('M-24,10 Q-10,-20 24,-14 Q16,16 -24,10 Z', '#14532d', 2.5, '#86efac') + path('M-24,10 L18,-10 M-8,3 L-6,-8 M2,-2 L4,-12 M-6,2 L4,8 M4,-3 L14,2', '#14532d', 2);
  var FISH = path('M-14,0 Q4,-18 26,0 Q4,18 -14,0 L-28,-12 V12 Z', '#1e3a8a', 2.5, '#93c5fd') + dot(15, -3, 2.5, INK);
  var FISHBONE = path('M-26,-10 L-16,0 L-26,10 M-16,0 H14 M-8,-8 V8 M0,-10 V10 M8,-8 V8', '#57534e', 3.5) + path('M14,-7 L27,0 L14,7 Z', '#57534e', 2.5, '#f5f5f4');
  var BONE = path('M-20,-3 Q-28,-12 -20,-13 Q-13,-13 -14,-5 L14,-5 Q13,-13 20,-13 Q28,-12 20,-3 Q28,6 20,8 Q13,8 14,1 L-14,1 Q-13,8 -20,8 Q-28,6 -20,-3 Z', '#57534e', 2.5, '#fafaf9');

  /* ---------- hook ---------- */
  function ticks(cx, cy, r) { var d = '', i, a; for (i = 0; i < 24; i++) { a = i * Math.PI / 12; d += 'M' + r1(cx + r * Math.sin(a)) + ',' + r1(cy - r * Math.cos(a)) + ' L' + r1(cx + (r - (i % 6 ? 7 : 14)) * Math.sin(a)) + ',' + r1(cy - (r - (i % 6 ? 7 : 14)) * Math.cos(a)) + ' '; } return path(d, INK, 2.5); }
  var picHook = card(dot(290, 92, 66, '#ffffff', INK) + ticks(290, 92, 62) + path('M290,92 V44', RED, 5) + dot(290, 92, 5, INK) +
    dot(110, 92, 62, '#60a5fa', BLUE) + path('M74,62 Q96,44 118,56 Q122,74 104,82 Q96,104 82,96 Q66,82 74,62 Z M124,96 Q148,86 158,104 Q150,130 132,136 Q118,118 124,96 Z', GREEN, 2, '#86efac') + path('M184,92 H212 M184,102 H212', INK, 4) +
    lab(200, 192, 'Một ngày thay cho 4,5 tỉ năm', 'One day for 4.5 billion years'), 232);

  /* ---------- how to read age from rock ---------- */
  function layer(y, fill, inner) { return rect(14, y, 372, 56, fill, '#78716c', 0, 'layer') + (inner || ''); }
  var picLayers = card(layer(14, '#fde68a', at(80, 42, 1, BONE)) + layer(70, '#d6d3d1', at(80, 98, 1, LEAF)) + layer(126, '#fdba74', at(80, 154, 1, FISHBONE)) + layer(182, '#cbd5e1', at(80, 210, 1, SHELL)) +
    lab(270, 36, 'Trẻ hơn', 'Younger') + arrow(270, 82, 270, 170, INK) + lab(270, 204, 'Cổ hơn', 'Older'), 252);
  var picAsh = card(layer(14, '#fde68a') + layer(70, '#e7e5e4', lab(200, 92, 'Tro 100 triệu năm', 'Ash, 100 million years')) + layer(126, '#fdba74', at(200, 156, 1.2, BONE)) + layer(182, '#e7e5e4', lab(200, 204, 'Tro 120 triệu năm', 'Ash, 120 million years')), 252);
  function panel(x, inner) { return rect(x, 20, 108, 150, '#bae6fd', '#64748b') + inner; }
  var picBury = card(panel(14, rect(15, 130, 106, 39, '#a8a29e') + at(68, 118, 1.2, FISH)) + arrow(127, 95, 141, 95) + panel(146, rect(147, 96, 106, 73, '#a8a29e') + at(200, 134, 1.2, FISHBONE)) + arrow(259, 95, 273, 95) +
    panel(278, rect(279, 50, 106, 40, '#fde68a') + rect(279, 90, 106, 40, '#d6d3d1') + rect(279, 130, 106, 39, '#a8a29e') + at(332, 150, 1.2, FISHBONE)), 190);

  /* ---------- the big events ---------- */
  function scene(vi, en, inner) { return card(lab(200, 30, vi, en, BLUE) + inner, 220); }
  function dome(cx, y, r) { return path('M' + (cx - r) + ',' + y + ' Q' + (cx - r) + ',' + (y - 1.3 * r) + ' ' + cx + ',' + (y - 1.3 * r) + ' Q' + (cx + r) + ',' + (y - 1.3 * r) + ' ' + (cx + r) + ',' + y + ' Z', '#44403c', 2.5, '#a8a29e') +
    [0.75, 0.5, 0.25].map(function (k) { return path('M' + r1(cx - r * k) + ',' + y + ' Q' + r1(cx - r * k) + ',' + r1(y - 1.3 * r * k) + ' ' + cx + ',' + r1(y - 1.3 * r * k) + ' Q' + r1(cx + r * k) + ',' + r1(y - 1.3 * r * k) + ' ' + r1(cx + r * k) + ',' + y, '#44403c', 2); }).join(''); }
  var picFirst = scene('Khoảng 3,5 tỉ năm trước', 'About 3.5 billion years ago', rect(0, 110, 400, 74, '#7dd3fc') + rect(0, 184, 400, 36, '#d6b98c') + dome(80, 186, 34) + dome(178, 186, 46) + dome(276, 186, 38) + dome(346, 186, 22));
  function chainOf(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += dot(x + 15 * i, y + 5 * Math.sin(i), 8, '#4ade80', GREEN); return s; }
  var picOxy = scene('Khoảng 2,4 tỉ năm trước', 'About 2.4 billion years ago', rect(0, 124, 400, 96, '#38bdf8') + chainOf(40, 190, 7) + chainOf(180, 178, 6) + chainOf(290, 194, 6) +
    [[70, 160], [110, 146], [206, 150], [240, 136], [314, 162], [350, 142]].map(function (p) { return dot(p[0], p[1], 6, '#ffffff', BLUE); }).join('') + [90, 224, 332].map(function (x) { return arrow(x, 116, x, 78, BLUE, 4); }).join(''));
  function cell(x, y, r) { return dot(x, y, r, '#bbf7d0', GREEN) + dot(x, y, r1(r * 0.36), '#7c3aed'); }
  var picNucleus = scene('Khoảng 1,65 tỉ năm trước', 'About 1.65 billion years ago', oval(56, 140, 24, 13, '#fed7aa', '#9a3412') + path('M44,140 q6,-7 12,0 q6,7 12,0', '#9a3412', 2.5) + arrow(92, 140, 120, 140) + cell(174, 140, 42) + arrow(228, 140, 256, 140) + [0, 1, 2, 3, 4].map(function (i) { return cell(280 + 23 * i, 140 + (i % 2 ? 9 : -9), 14); }).join(''));
  function frond(x, y, k) { var d = 'M0,0 V-70', i; for (i = 1; i < 7; i++) d += ' M0,' + (-10 * i) + ' L' + (-24 + 3 * i) + ',' + (-10 * i - 12) + ' M0,' + (-10 * i) + ' L' + (24 - 3 * i) + ',' + (-10 * i - 12); return at(x, y, k, path(d, '#9d174d', 5)); }
  function flat(x, y, k) { var d = 'M-34,0 H34', i; for (i = -3; i < 4; i++) d += ' M' + 8 * i + ',0 L' + 10 * i + ',' + r1(-15 * Math.sqrt(1 - i * i / 14)) + ' M' + 8 * i + ',0 L' + 10 * i + ',' + r1(15 * Math.sqrt(1 - i * i / 14)); return at(x, y, k, oval(0, 0, 38, 18, '#fbcfe8', '#9d174d') + path(d, '#9d174d', 2)); }
  var picSea = scene('Khoảng 575 triệu năm trước', 'About 575 million years ago', rect(0, 70, 400, 112, '#0ea5e9') + rect(0, 178, 400, 42, '#d6b98c') + frond(60, 186, 1.1) + frond(330, 190, 1.2) + frond(126, 184, 0.8) + flat(208, 194, 1) + flat(268, 206, 0.6));
  function sprig(x, y, k) { return at(x, y, k, path('M0,0 V-26 L-10,-42 M0,-26 L10,-42', GREEN, 4) + oval(-11, -46, 5, 7, '#fde047', GREEN) + oval(11, -46, 5, 7, '#fde047', GREEN)); }
  var MILLI = path('M-30,8 v8 M-20,8 v8 M-10,8 v8 M0,8 v8 M10,8 v8 M20,8 v8', '#451a03', 2.5) + [0, 1, 2, 3, 4, 5].map(function (i) { return dot(-30 + 10 * i, 2, 7, '#b45309', '#451a03'); }).join('') + path('M26,-3 l9,-9', '#451a03', 2.5);
  var picLand = scene('Khoảng 470 triệu năm trước', 'About 470 million years ago', path('M0,190 H170 Q210,160 250,158 H400 V220 H0 Z', null, 0, '#a16207') + path('M0,176 H188 L172,190 H0 Z', null, 0, '#38bdf8') + sprig(268, 160, 1) + sprig(300, 160, 1.25) + sprig(336, 160, 0.9) + sprig(368, 160, 1.15) + sprig(232, 164, 0.7));
  var DINO = path('M-92,-2 Q-60,-34 -30,-46 Q0,-60 30,-44 Q48,-62 54,-92 Q56,-108 74,-106 Q86,-102 84,-94 Q74,-90 70,-90 Q66,-50 44,-22 L42,8 H28 L24,-14 H-10 L-14,8 H-28 L-32,-18 Q-60,-14 -92,-2 Z', '#14532d', 2.5, '#84cc16') + dot(74, -99, 2.5, INK);
  var picDino = scene('230 đến 66 triệu năm trước', '230 to 66 million years ago', rect(0, 188, 400, 32, '#a3a35c') + at(210, 180, 1, DINO) + sprig(60, 190, 1.3) + sprig(350, 190, 1.4) + sprig(98, 190, 1));
  function person(x, y, k) { return at(x, y, k, path('M-16,0 Q-18,-34 0,-38 Q18,-34 16,0 Z', '#78350f', 2.5, '#d97706') + dot(0, -50, 12, '#c68642', '#78350f') + path('M-12,-52 Q-10,-66 0,-65 Q11,-66 12,-52 Q4,-58 -12,-52 Z', null, 0, '#1c1917')); }
  var picHuman = scene('Khoảng 300 000 năm trước', 'About 300,000 years ago', rect(0, 186, 400, 34, '#d6b98c') + person(110, 196, 1.35) + person(290, 196, 1.35) + person(58, 194, 1.05) + path('M178,196 L222,184 M178,184 L222,196', '#78350f', 7) + path('M200,184 Q176,168 192,146 Q196,158 202,138 Q226,160 200,184 Z', '#b45309', 2.5, '#fb923c'));

  /* ---------- the whole history, to scale: 80 units for a billion years, today at x = 380 ---------- */
  function X(g) { return 380 - 80 * g; }
  function span(y, sure, maybe, end, vi, en, fill) {
    return lab(20, y, vi, en, INK, 'start') + (maybe ? '<rect class="maybe" x="' + r1(X(maybe)) + '" y="' + (y - 41) + '" width="' + r1(80 * (maybe - sure)) + '" height="14" fill="#ffffff" stroke="' + fill + '" stroke-width="2" stroke-dasharray="5 4"/>' : '') +
      '<rect class="sure" x="' + r1(X(sure)) + '" y="' + (y - 41) + '" width="' + r1(80 * (sure - end)) + '" height="14" fill="' + fill + '"/>';
  }
  var picScale = card(span(53, 3.5, 4.1, 0, 'Có tế bào', 'Cells exist', '#0f766e') + span(129, 2.1, 2.4, 0, 'Không khí có oxygen', 'Oxygen in the air', '#1d4ed8') + span(205, 1.65, 2.3, 0, 'Tế bào có nhân', 'Cells with a nucleus', '#7c3aed') +
    span(281, 0.575, 0, 0, 'Động vật lớn ở biển', 'Large sea animals', '#be185d') + span(357, 0.23, 0, 0.066, 'Khủng long', 'Dinosaurs', '#4d7c0f') +
    path('M20,404 H380 ' + [4, 3, 2, 1, 0].map(function (g) { return 'M' + X(g) + ',397 V411'; }).join(' '), INK, 2.5) + [4, 3, 2, 1, 0].map(function (g) { return S.t(X(g), 436, String(g), String(g), { size: 22, weight: 700, fill: INK }); }).join('') +
    lab(200, 466, 'tỉ năm trước', 'billion years ago'), 502);

  /* p3: An's drawing, equal gaps on purpose */
  var AN = [['Tế bào đầu tiên: 3,5 tỉ', 'First cells: 3.5 billion'], ['Tế bào có nhân: 1,65 tỉ', 'Nucleus: 1.65 billion'], ['Động vật lớn: 575 triệu', 'Large animals: 575 million'], ['Khủng long: 230 triệu', 'Dinosaurs: 230 million']];
  var picAn = card(path('M34,22 V262', INK, 4) + AN.map(function (a, i) { return dot(34, 34 + 72 * i, 9, '#facc15', INK) + lab(60, 38 + 72 * i, a[0], a[1], INK, 'start'); }).join(''), 290);

  /* ---------- summary: what made what possible; not to scale ---------- */
  function box(y, vi, en, fill, icon) { return rect(30, y, 340, 56, fill, '#475569', 12) + lab(150, y + 23, vi, en) + icon; }
  var picMap = card(box(14, 'Tế bào đầu tiên', 'First cells', '#e7e5e4', chainOf(284, 42, 4)) + arrow(150, 74, 150, 96) + box(100, 'Oxygen tăng lên', 'Oxygen rises', '#dbeafe', dot(296, 126, 8, '#ffffff', BLUE) + dot(320, 132, 8, '#ffffff', BLUE)) + arrow(150, 160, 150, 182) +
    box(186, 'Động vật lớn', 'Large animals', '#fce7f3', flat(314, 214, 0.9)) + arrow(150, 246, 150, 268) + box(272, 'Cây lên cạn', 'Plants on land', '#dcfce7', at(312, 300, 0.9, LEAF)) + arrow(150, 332, 150, 354) + box(358, 'Động vật lên cạn', 'Animals on land', '#ffedd5', at(316, 382, 0.9, MILLI)) +
    lab(200, 442, 'Thứ tự, không theo tỉ lệ', 'Order only, not to scale', RED), 478);

  function opt(vi, en, fvi, fen, ok) { var o = { text: q(vi, en), feedback: q(fvi, fen) }; if (ok) o.correct = true; return o; }
  var altLayers = q('Bốn lớp đá chồng lên nhau, mỗi lớp có một hoá thạch; mũi tên chỉ từ lớp trẻ ở trên xuống lớp cổ ở dưới', 'Four rock layers, each with a fossil; an arrow points from the younger top to the older bottom');
  var altBury = q('Cá chết trên đáy bùn; bùn phủ lên, chỉ còn xương; nhiều lớp đá đè lên bộ xương', 'A dead fish on mud; mud covers it and only bones remain; rock layers lie over the bones');
  var altFirst = q('Các gò đá có nhiều lớp mỏng trong vùng biển nông', 'Mounds of thin rock layers in a shallow sea');
  var altOxy = q('Vi khuẩn màu lục nối thành chuỗi trong biển, bọt khí nổi lên và thoát vào không khí', 'Chains of green bacteria in the sea; bubbles rise and leave into the air');
  var altSea = q('Dưới đáy biển có sinh vật hình lá và sinh vật dẹt hình bầu dục', 'On the sea floor: frond-shaped and flat oval living things');
  var altHuman = q('Ba người ngồi quanh đống lửa', 'Three people sit around a fire');

  /* c1: only the place of the visit on a true-to-scale line: 4.5 billion years = 340 wide */
  var visitPic = card(path('M30,100 H370 M30,88 V112 M370,88 V112', INK, 4) + arrow(143.3, 64, 143.3, 92, RED) + dot(143.3, 100, 7, RED) +
    lab(143, 28, 'Con đến đây', 'You land here', RED) + lab(143, 142, '3 tỉ năm trước', '3 billion years ago', RED) + lab(300, 142, 'Hôm nay', 'Today', INK), 180);
  KL.registerLesson({
    id: 'b9-life-history', version: 1, minutes: 30,
    summary: q('Nén 4,5 tỉ năm vào một ngày để thấy sự sống, khủng long và con người xuất hiện lúc nào, và vì sao ta biết được.',
      'Squeeze 4.5 billion years into one day to see when life, dinosaurs and people appeared, and how we know.'),
    terms: [q('hoá thạch', 'fossil'), q('lớp đá', 'rock layer'), q('sinh vật nhân sơ', 'prokaryote'), q('sinh vật nhân thực', 'eukaryote'), q('sinh vật đa bào', 'many-celled organism')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-26', title: q('Sự phát sinh và phát triển sự sống trên Trái Đất', 'The origin and development of life on Earth'), url: 'https://www.youtube.com/watch?v=AA5yw_D793E' },
      { kind: 'video', lang: 'vi', source: 'Nhã Trần', verified: '2026-12-26', title: q('Hoá thạch là gì? Xác định tuổi hoá thạch', 'What is a fossil? Finding the age of fossils'), url: 'https://www.youtube.com/watch?v=FceFTY0BO6s' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Bốn cách hình dung tuổi Trái Đất', 'Four ways to understand the Earth’s age'), url: 'https://www.youtube.com/watch?v=tkxWmh-tFGs' }
    ],
    steps: {
      hook: {
        scenario: q('Trái Đất khoảng 4,5 tỉ năm tuổi. Con hãy tưởng tượng cả quãng ấy nén lại thành một ngày. Trái Đất ra đời lúc 0 giờ, còn bây giờ là đúng nửa đêm hôm đó.',
          'Earth is about 4.5 billion years old. Imagine all that time squeezed into one day. Earth forms as the day begins, and right now is midnight at its end.'),
        figure: { svg: picHook, alt: q('Trái Đất đặt cạnh mặt đồng hồ 24 giờ, kim chỉ 0 giờ', 'Earth beside a 24-hour clock face with its hand at 0') },
        prompt: q('Con đoán xem, loài người chúng ta xuất hiện lúc nào?', 'When do you think our own species appears?'),
        options: [{ text: q('Vào khoảng giữa trưa', 'At about noon that day') }, { text: q('Vào khoảng 8 giờ tối', 'At about 8 in the evening') }, { text: q('Vài giây trước nửa đêm', 'Seconds before midnight') }],
        answer: 2,
        reveal: q('Chỉ khoảng 6 giây trước nửa đêm. Loài người có mặt chừng 300 000 năm, nghe thì dài mà so với 4,5 tỉ năm lại rất ngắn. Vậy gần hết cả ngày dài ấy, ai sống trên Trái Đất? Và làm sao ta biết?',
          'Only about 6 seconds before midnight. Our species is some 300,000 years old. That sounds long, but next to 4.5 billion it is tiny. So who lived here for the rest of the day? And how do we know?')
      },
      explore: {
        intro: q('Có hai trò. **Một ngày**: tính xem mỗi sự kiện rơi vào lúc mấy giờ. **Vách đá**: đọc tuổi hoá thạch từ các lớp đá. Con chọn một câu rồi đoán. Chỉ lần đoán đầu tiên của mỗi câu được tính.',
          'There are two games. **One day**: work out the clock time of each event. **The cliff**: read the age of fossils from rock layers. Pick a question and guess. Only your first guess of each one counts.'),
        widget: 'b9-life-history/deep-time',
        tasks: [
          { id: 'b9lh-t1', auto: true, text: q('Mở **Một ngày**. Đoán đúng ngay lần đầu ở 4 câu.', 'Open **One day**. Get 4 questions right on the first guess.') },
          { id: 'b9lh-t2', auto: true, text: q('Mở **Vách đá**. Đoán đúng ngay lần đầu ở 4 câu.', 'Open **The cliff**. Get 4 questions right on the first guess.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('1. Vì sao đá kể được chuyện xưa?', '1. How can rock tell the past?'), items: [
            { svg: picLayers, alt: altLayers, text: q('Bùn cát lắng xuống từng lớp, lớp sau đè lên lớp trước. Nếu đá chưa bị xáo trộn thì **càng sâu càng cổ**.', 'Mud and sand settle layer upon layer. If the rock has not been disturbed, **deeper means older**.') },
            { svg: picAsh, alt: q('Một khúc xương nằm giữa hai lớp tro núi lửa, lớp trên 100 triệu năm, lớp dưới 120 triệu năm', 'A bone lies between two volcanic ash layers, 100 million years above and 120 million below'),
              text: q('Tro núi lửa có chất phóng xạ phân rã đều như đồng hồ. Hoá thạch kẹp giữa hai lớp tro có tuổi ở giữa.', 'Volcanic ash holds radioactive atoms that decay as steadily as a clock. A fossil between two ash layers has an age in between.') },
            { svg: picBury, alt: altBury, text: q('Thịt mềm bị ăn hoặc thối rữa trước. Xương, vỏ cứng còn lại lâu hơn, được vùi kín thì mới dễ thành **hoá thạch**.', 'Soft flesh is eaten or rots first. Bones and shells last longer and, once buried, may become **fossils**.') }
          ] },
          { type: 'check', question: {
            id: 'b9lh-c2', type: 'mcq', kind: 'explain',
            prompt: q('Sứa mềm nhũn, không có xương hay vỏ. Con sứa chết nào dưới đây có nhiều khả năng để lại hoá thạch nhất?', 'A jellyfish is soft, with no bones or shell. Which of these dead jellyfish is most likely to leave a fossil?'),
            options: [
              opt('Con bị sóng đánh lên bãi cát khô đầy nắng', 'One washed up on dry, sunny sand by the waves', 'Nắng gió làm nó khô rồi vỡ vụn, chim và cua cũng tìm tới. Có gì che cho nó không?', 'Sun and wind dry and break it, and birds and crabs come. Does anything cover it?'),
              opt('Con chìm xuống đáy, nơi có nhiều cua và ốc', 'One that sank to a bottom full of crabs and snails', 'Cua ốc sẽ làm gì với phần thịt mềm trước khi bùn kịp phủ lên?', 'What will crabs and snails do to the soft flesh before mud can cover it?'),
              opt('Con bị vùi kín ngay trong bùn mịn, ít oxygen', 'One buried at once in fine mud with little oxygen', 'Bị vùi nhanh thì không bị ăn, thiếu oxygen thì lâu thối rữa.', 'Quick burial keeps eaters away, and low oxygen slows decay.', true),
              opt('Con trôi mãi trong vùng nước ấm ngoài khơi', 'One that keeps drifting in warm open water', 'Nước ấm giúp vi khuẩn phân huỷ nhanh hay chậm? Con nghĩ tới thức ăn để ngoài tủ lạnh.', 'Does warm water speed up decay or slow it? Think of food left out of the fridge.')
            ],
            explain: q('Vài nơi hiếm hoi có bùn mịn phủ nhanh và ít oxygen, nên giữ được cả dấu in của thân mềm. Còn ở hầu hết nơi khác, sinh vật thân mềm biến mất không dấu vết.', 'In a few rare places fine mud with little oxygen covered soft bodies fast and kept their prints. Almost everywhere else soft creatures vanished without a trace.')
          } },
          { type: 'callout', kind: 'myth', text: q('Con vật nào chết cũng thành hoá thạch? Không. Hầu hết bị ăn hoặc phân huỷ hết. Hoá thạch chỉ giữ lại một phần rất nhỏ.', 'Does every dead animal become a fossil? No. Most are eaten or decay. Fossils keep only a tiny part of past life.') },
          { type: 'chain', title: q('2. Những mốc đầu tiên', '2. The earliest events'), items: [
            { svg: picFirst, alt: altFirst, text: q('Dấu vết được nhiều người công nhận là gò đá do vi sinh vật tạo nên. Dấu vết cổ hơn còn tranh cãi.', 'The oldest widely accepted traces of life are rocky mounds built by microbes. Older traces are still disputed.') },
            { svg: picOxy, alt: altOxy, text: q('Vi khuẩn quang hợp thải ra oxygen. Từ khoảng 2,4 đến 2,1 tỉ năm trước, oxygen mới tích lại trong không khí.', 'Photosynthetic bacteria gave off oxygen. Only about 2.4 to 2.1 billion years ago did it build up in the air.') },
            { svg: picNucleus, alt: q('Tế bào nhân sơ nhỏ, rồi tế bào lớn có nhân, rồi một chuỗi năm tế bào có nhân dính nhau', 'A small cell without a nucleus, then a large cell with one, then five joined cells with nuclei'), text: q('Hoá thạch cổ nhất đã biết của tế bào có nhân và của sinh vật đa bào có tuổi gần bằng nhau.', 'The oldest known fossils of cells with a nucleus and of many-celled life are of nearly the same age.') }
          ] },
          { type: 'chain', title: q('3. Những mốc về sau', '3. Later events'), items: [
            { svg: picSea, alt: altSea, text: q('Sinh vật lớn đầu tiên sống ở biển, một số có lẽ là động vật. Thân to mà hoạt bát thì cần nhiều oxygen.', 'The first large creatures lived in the sea; some were probably animals. A big, active body needs plenty of oxygen.') },
            { svg: picLand, alt: q('Bên mép nước có những cây nhỏ, thân ngắn, mang túi bào tử', 'Small short plants with spore cases stand by the water'), text: q('Cây nhỏ như rêu mọc lên cạn. Có thức ăn và chỗ trú, các động vật như cuốn chiếu lên theo.', 'Small moss-like plants spread onto land. With food and shelter there, animals such as millipedes followed.') },
            { svg: picDino, alt: q('Một con khủng long cổ dài đứng giữa các bụi cây', 'A long-necked dinosaur among plants'), text: q('Khủng long sống suốt hơn 160 triệu năm. Riêng nhánh chim còn đến ngày nay.', 'Dinosaurs lived for more than 160 million years. Only the bird branch is still here today.') },
            { svg: picHuman, alt: altHuman, text: q('Loài người chúng ta, Homo sapiens, là khách mới đến ở cuối câu chuyện.', 'Our species, Homo sapiens, is a newcomer at the very end of the story.') }
          ] },
          { type: 'figure', id: 'b9lh-fig-scale', svg: picScale, alt: q('Trục thời gian đúng tỉ lệ từ 4,5 tỉ năm trước đến nay: tế bào có từ 3,5; oxygen từ 2,4 đến 2,1; tế bào có nhân từ 1,65; động vật lớn từ 0,575; khủng long từ 0,23 đến 0,066. Khung nét đứt là phần chưa chắc.', 'A timeline to scale from 4.5 billion years ago: cells from 3.5; oxygen from 2.4 to 2.1; cells with a nucleus from 1.65; large animals from 0.575; dinosaurs 0.23 to 0.066. Dashed frames show what is unsure.'),
            caption: q('Hình vẽ đúng tỉ lệ. Khung nét đứt là quãng còn tranh luận. Loài người mỏng hơn cả một nét bút nên không vẽ được.', 'Drawn to scale. Dashed frames are times still debated. Our species is thinner than a pen line, so it cannot be drawn.') },
          { type: 'callout', kind: 'model', text: q('Mốc “đầu tiên” là tuổi hoá thạch cổ nhất **đã tìm được**. Mai có người đào được cái cổ hơn thì mốc ấy lùi về trước.', 'A “first” date is the age of the oldest fossil **found so far**. If someone digs up an older one, the date moves back.') },
          { type: 'check', question: {
            id: 'b9lh-c1', type: 'mcq', kind: 'connect',
            prompt: q('Giả sử con đến được Trái Đất của 3 tỉ năm trước. Con sẽ gặp cảnh nào?', 'Suppose you could visit Earth 3 billion years ago. What would you find?'),
            figure: { svg: visitPic, alt: q('Trục thời gian từ lúc Trái Đất ra đời đến hôm nay. Chỗ con đến nằm ở một phần ba quãng đường đầu, 3 tỉ năm trước.', 'A timeline from the birth of Earth to today. You land one third of the way along, 3 billion years ago.') },
            options: [
              opt('Rừng dương xỉ rậm rạp, chưa có con vật nào', 'Thick fern forests, with no animals yet', 'Con xem lại mốc cây lên cạn: hàng tỉ hay hàng trăm triệu năm trước?', 'Check when plants reached land: billions or hundreds of millions of years ago?'),
              opt('Đất trụi không cây cỏ, chỉ có vi sinh vật', 'Bare land with no plants, only microbes', 'Lúc ấy mới có các tế bào nhỏ bé, mắt thường không thấy từng con.', 'At that time there were only tiny cells, too small to see one by one.', true),
              opt('Biển đầy cá và sứa, trên cạn còn trống', 'Seas full of fish and jellyfish, empty land', 'Cá và sứa gồm rất nhiều tế bào có nhân. Tế bào kiểu ấy có từ lúc nào?', 'Fish and jellyfish have many cells with nuclei. When did such cells appear?'),
              opt('Chưa có một chút sự sống nào ở bất cứ đâu', 'No life at all, anywhere on the planet', 'Con so 3 tỉ năm với tuổi của các gò đá do vi sinh vật tạo nên.', 'Compare 3 billion years with the age of the mounds built by microbes.')
            ],
            explain: q('Con còn phải mang bình dưỡng khí, vì không khí khi ấy gần như chưa có oxygen. Phần lớn lịch sử sự sống là của những sinh vật bé xíu như thế.', 'You would also need an oxygen tank, because the air held almost none. Most of the history of life belongs to such tiny creatures.')
          } },
          { type: 'callout', kind: 'myth', text: q('Sự sống bắt đầu từ thời khủng long? Không. Trước khi có khủng long, sự sống đã trải qua hơn 3 tỉ năm.', 'Did life begin with the dinosaurs? No. Life had already gone on for more than 3 billion years before them.') },
          { type: 'callout', kind: 'tip', text: q('Sách học của con có thể ghi sinh vật đa bào có từ 1,8 tỉ năm trước. Hoá thạch công bố năm 2024 có tuổi khoảng 1,63 tỉ năm.', 'Your school book may date many-celled life to 1.8 billion years ago. Fossils reported in 2024 are about 1.63 billion years old.') },
          { type: 'callout', kind: 'tip', text: q('Gia đình con có thể có câu chuyện riêng về nguồn gốc sự sống. Bài này kể những gì đá và hoá thạch cho ta kiểm tra được.', 'Your family may have its own story of how life began. This lesson tells what rocks and fossils let us check.') }
        ]
      },
      summary: {
        figure: { svg: picMap, alt: q('Chuỗi thứ tự, không theo tỉ lệ: tế bào đầu tiên, oxygen tăng lên, động vật lớn, cây lên cạn, động vật lên cạn', 'Order only, not to scale: first cells, oxygen rises, large animals, plants on land, animals on land') },
        keyPoints: [
          { svg: picLayers, alt: altLayers, text: q('Đá chưa bị xáo trộn: lớp dưới cổ hơn lớp trên.', 'In undisturbed rock, lower layers are older.') },
          { svg: picBury, alt: altBury, text: q('Phần cứng được vùi nhanh dễ thành hoá thạch hơn phần mềm.', 'Hard parts buried fast fossilise more easily than soft ones.') },
          { svg: picFirst, alt: altFirst, text: q('Sự sống có từ ít nhất khoảng 3,5 tỉ năm trước.', 'Life is at least about 3.5 billion years old.') },
          { svg: picOxy, alt: altOxy, text: q('Vi khuẩn quang hợp thải ra oxygen, về sau mới có động vật lớn.', 'Photosynthetic bacteria put oxygen in the air; large animals came later.') },
          { svg: picHuman, alt: altHuman, text: q('Loài người chỉ mới khoảng 300 000 năm tuổi.', 'Our species is only about 300,000 years old.') }
        ],
        links: [
          { lesson: 'b9-evolution', note: q('Ở bài tiến hoá con đã biết quần thể thay đổi qua các thế hệ. Bài này cho thấy những thay đổi ấy có hàng tỉ năm để cộng dồn.', 'You saw that populations change over generations. Here you see that those changes had billions of years to add up.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9lh-p1', type: 'order', kind: 'connect',
            prompt: q('Bảo tàng nhận sáu hiện vật. Con xếp chúng từ cổ nhất đến trẻ nhất.', 'A museum receives six objects. Put them in order from oldest to youngest.'),
            items: [
              { text: q('Gò đá nhiều lớp do vi khuẩn tạo nên', 'A layered mound built by bacteria') },
              { text: q('Tảo hoá đá, tế bào có nhân', 'Fossil algae whose cells have nuclei') },
              { text: q('Dấu in của con vật thân mềm dưới đáy biển', 'The print of a soft animal on a sea floor') },
              { text: q('Bào tử hoá đá của cây mọc trên cạn', 'Fossil spores of a land plant') },
              { text: q('Vỏ trứng khủng long', 'A dinosaur eggshell') },
              { text: q('Mũi giáo đá do người mài', 'A stone spear point shaped by people') }
            ],
            wrongFeedback: q('Với mỗi hiện vật, con hỏi ai làm ra nó, rồi hỏi sinh vật ấy cần có gì trước. Tế bào nào đơn giản hơn? Động vật lớn xuất hiện ở biển hay trên cạn trước?', 'For each object ask who made it, then what had to exist before that. Which cells are simpler? Did large animals appear first in the sea or on land?'),
            explain: q('Vi khuẩn có trước tế bào có nhân. Động vật lớn có ở biển trước khi cây phủ lên cạn. Khủng long đến sau nữa, còn người thì mới gần đây.', 'Bacteria came before cells with nuclei. Large animals lived in the sea before plants covered the land. Dinosaurs came later still, and people only recently.')
          },
          {
            id: 'b9lh-p2', type: 'numeric', kind: 'compute',
            prompt: q('Lớp con vẽ trục thời gian trên dải giấy dài 9 m, dùng cho 4,5 tỉ năm. Cây lên cạn khoảng 470 triệu năm trước. Vạch này cách đầu “hôm nay” bao nhiêu xăng-ti-mét?', 'Your class draws a timeline on a 9 m paper strip that stands for 4.5 billion years. Plants reached land about 470 million years ago. How many centimetres from the “today” end is that mark?'),
            answer: 94, tolerance: 0.5, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 806, feedback: q('Con đang đo từ đầu bên nào, đầu Trái Đất ra đời hay đầu hôm nay?', 'Which end did you measure from, the birth of Earth or today?') },
              { value: 0.94, feedback: q('Tỉ lệ thì ổn. Con xem lại đơn vị đề hỏi.', 'The proportion is fine. Check the unit the question asks for.') },
              { value: 9.4, feedback: q('Con đổi lại xem, 1 m bằng bao nhiêu xăng-ti-mét?', 'Check again: how many centimetres are in 1 m?') }
            ],
            wrongFeedback: q('Con đổi 4,5 tỉ ra triệu năm và 9 m ra xăng-ti-mét, rồi tìm xem 1 cm ứng với bao nhiêu triệu năm.', 'Turn 4.5 billion into millions and 9 m into centimetres, then find how many million years 1 cm stands for.'),
            explain: q('900 cm ứng với 4 500 triệu năm, nên 1 cm ứng với 5 triệu năm. Vạch cần tìm cách đầu hôm nay 470 : 5 = 94 cm. Cả thời có cây trên cạn chưa dài tới 1 m trên dải giấy 9 m.', '900 cm stands for 4,500 million years, so 1 cm is 5 million years. The mark is 470 : 5 = 94 cm from today. All the time with land plants fills less than 1 m of the 9 m strip.')
          },
          {
            id: 'b9lh-p3', type: 'mcq', kind: 'find-error',
            figure: { svg: picAn, alt: q('Hình An vẽ: bốn mốc cách đều nhau, từ trên xuống là tế bào đầu tiên 3,5 tỉ năm, tế bào có nhân 1,65 tỉ, động vật lớn 575 triệu, khủng long 230 triệu', 'An’s drawing: four marks equally far apart, from the top: first cells 3.5 billion, nucleus 1.65 billion, large animals 575 million, dinosaurs 230 million') },
            prompt: q('An vẽ hình này rồi nói: “Từ động vật lớn đến khủng long cũng lâu như từ tế bào đầu tiên đến tế bào có nhân.” An sai ở đâu?', 'An draws this and says: “From large animals to dinosaurs took as long as from the first cells to cells with a nucleus.” Where is the mistake?'),
            options: [
              opt('Coi các đoạn vẽ bằng nhau là số năm bằng nhau', 'Taking equal gaps on paper for equal numbers of years', 'Muốn so thời gian thì phải trừ các con số, không nhìn độ dài đoạn vẽ.', 'To compare times, subtract the numbers instead of looking at the gaps.', true),
              opt('Xếp sai thứ tự, khủng long có trước động vật lớn ở biển', 'The order is wrong, dinosaurs came before large sea animals', 'Con so 575 triệu với 230 triệu: số nào chỉ thời điểm xa hơn?', 'Compare 575 million with 230 million: which one is further back?'),
              opt('Vẽ còn thiếu, trục thời gian phải ghi đủ mọi loài', 'It is incomplete, a timeline must show every species', 'Không trục nào ghi hết được các loài. Con đọc lại câu An nói về độ dài thời gian.', 'No timeline can show them all. Read again what An says about lengths of time.'),
              opt('Ghi sai tuổi, tế bào có nhân phải cổ hơn 3,5 tỉ năm', 'A date is wrong, the nucleus must be older than 3.5 billion', 'Nếu thế thì tế bào có nhân lại có trước cả tế bào đầu tiên sao?', 'Then cells with a nucleus would come before the first cells. Can that be?')
            ],
            explain: q('Từ tế bào đầu tiên đến tế bào có nhân là 1,85 tỉ năm. Từ động vật lớn đến khủng long chỉ 345 triệu năm. Hình của An đúng thứ tự nhưng không theo tỉ lệ, nên cần ghi rõ điều đó.', 'First cells to nucleus is 1.85 billion years. Large animals to dinosaurs is only 345 million. The drawing has the right order but is not to scale, and it should say so.')
          },
          {
            id: 'b9lh-p4', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử có người báo tìm thấy xương thỏ trong lớp đá 1 tỉ năm tuổi. Các nhà khoa học nên làm gì?', 'Suppose someone reports a rabbit bone in rock 1 billion years old. What should scientists do?'),
            options: [
              opt('Bỏ qua mẩu xương, vì các mốc thời gian đã chắc rồi', 'Ignore the bone, because the dates are already certain', 'Nếu bằng chứng trái ý đều bị bỏ qua thì làm sao biết mình sai?', 'If unwelcome evidence is always ignored, how would we ever find our mistakes?'),
              opt('Kiểm tra kĩ lớp đá, nếu đúng thật thì sửa lại các mốc', 'Check the rock carefully and, if it holds, revise the dates', 'Bằng chứng lạ phải được kiểm tra kĩ, rồi được tôn trọng.', 'Strange evidence must be checked hard, and then respected.', true),
              opt('Kết luận ngay rằng thỏ là sinh vật đầu tiên trên đời', 'Conclude at once that rabbits were the first living things', 'Mẩu xương có thể rơi vào khe đá về sau không? Con cần loại trừ khả năng ấy đã.', 'Could the bone have dropped into a crack much later? Rule that out first.'),
              opt('Kết luận ngay rằng mọi cách đo tuổi đá đều sai', 'Conclude at once that every way of dating rock is wrong', 'Một mẩu xương chưa kiểm tra có đủ để bác bỏ hàng nghìn phép đo khác không?', 'Is one unchecked bone enough to overturn thousands of other measurements?')
            ],
            explain: q('Người ta sẽ xem lớp đá có bị đảo lộn không, xương có lẫn vào sau không. Nếu mọi thứ đều đúng, lịch sử sự sống phải viết lại. Đến nay chưa có phát hiện nào như vậy được xác nhận.', 'They would ask whether the layer was disturbed or the bone slipped in later. If all held up, the history of life would be rewritten. So far no such find has been confirmed.')
          },
          {
            id: 'b9lh-p5', type: 'mcq', kind: 'explain',
            prompt: q('Hoá thạch cá vây tay trẻ nhất là 66 triệu năm tuổi, nên người ta tưởng nhóm cá này đã tuyệt chủng. Năm 1938, có người bắt được một con còn sống. Con rút ra điều gì?', 'The youngest coelacanth fossil is 66 million years old, so people thought these fish had died out. In 1938 a living one was caught. What do you conclude?'),
            options: [
              opt('Cá vây tay đã chết hết rồi xuất hiện lại lần nữa', 'Coelacanths all died and then appeared a second time', 'Muốn có con cá năm 1938 thì phải có bố mẹ nó, rồi ông bà nó. Chuỗi ấy có đứt được không?', 'The fish of 1938 needed parents and grandparents. Could that line ever be broken?'),
              opt('Các hoá thạch cá vây tay kia chắc chắn bị đo sai tuổi', 'The ages of those coelacanth fossils must be wrong', 'Một con cá còn sống hôm nay có mâu thuẫn gì với việc tổ tiên nó sống từ rất lâu không?', 'Does a fish alive today contradict ancestors that lived long ago?'),
              opt('Cá vây tay là loài mới, sinh ra vào khoảng năm 1938', 'Coelacanths are new and arose around the year 1938', 'Năm 1938 là lúc người ta gặp nó. Trước đó cả nhóm này đã có hoá thạch rồi.', 'In 1938 people met it. The group already had fossils from long before.'),
              opt('Không thấy hoá thạch chưa chắc là không còn sinh vật đó', 'Finding no fossils does not prove the creature was gone', 'Có thể chúng sống ở nơi khó thành hoá thạch, hoặc ta chưa tìm ra.', 'They may have lived where fossils rarely form, or we have not found them yet.', true)
            ],
            explain: q('Có hoá thạch thì biết chắc sinh vật từng sống lúc đó. Thiếu hoá thạch thì yếu hơn nhiều, nhất là với loài hiếm hay sống ở biển sâu. Tìm rất kĩ ở nhiều nơi mà vẫn không thấy thì mới đáng tin hơn.', 'A fossil shows for sure that the creature lived then. A missing fossil says much less, above all for rare or deep-sea species. It counts for more only after a long search in many places.')
          },
          {
            id: 'b9lh-p6', type: 'mcq', kind: 'explain',
            prompt: q('Hạt pyrite trôi theo sông, gặp oxygen trong không khí thì nhanh chóng bị phá huỷ. So các lớp đá do sông tạo ra, phát hiện nào cho thấy oxygen đã tăng lên?', 'Grains of pyrite carried by rivers are soon destroyed if the air has oxygen. Comparing rocks laid down by rivers, which finding shows that oxygen rose?'),
            options: [
              opt('Đá cổ có nhiều hạt pyrite, đá trẻ hơn thì không', 'Old rock has many pyrite grains, younger rock has none', 'Trước kia hạt pyrite trôi theo sông mà vẫn còn, về sau thì mất.', 'Pyrite once survived in rivers, and later it no longer did.', true),
              opt('Đá cổ không có hạt pyrite, đá trẻ hơn có rất nhiều', 'Old rock has no pyrite grains, younger rock has many', 'Con đọc lại đề: nơi có oxygen thì hạt pyrite còn hay mất?', 'Read again: where there is oxygen, do the grains last or vanish?'),
              opt('Đá cổ và đá trẻ hơn đều có nhiều hạt pyrite như nhau', 'Old rock and younger rock have equally many pyrite grains', 'Nếu không khí đổi thì hai loại đá phải khác nhau ở điểm nào đó chứ?', 'If the air changed, should the two rocks not differ in some way?'),
              opt('Đá cổ nằm ở phía dưới, đá trẻ hơn nằm ở phía trên', 'Old rock lies underneath, younger rock lies on top', 'Điều này cho biết thứ tự các lớp. Nó có nói gì về không khí không?', 'That tells you the order of the layers. Does it say anything about the air?')
            ],
            explain: q('Hạt pyrite như một chứng nhân. Chúng có nhiều trong đá sông rất cổ, chứng tỏ khi ấy không khí có rất ít oxygen. Trong đá trẻ hơn chúng gần như biến mất.', 'Pyrite grains act as a witness. They are common in very old river rock, so the air then held very little oxygen. In younger rock they are nearly gone.')
          }
        ]
      },
      apply: {
        intro: q('Giờ con dùng thang thời gian và bằng chứng trong đá để góp ý, quyết định và trả lời.', 'Now use the time scale and the evidence in rock to advise, decide and answer.'),
        questions: [
          {
            id: 'b9lh-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Một phim hoạt hình có cảnh thợ săn cầm giáo đuổi theo khủng long cổ dài. Đạo diễn muốn cảnh này đúng khoa học. Con góp ý sửa thế nào?', 'In a cartoon, hunters with spears chase a long-necked dinosaur. The director wants the scene to be scientifically right. What change do you suggest?'),
            options: [
              opt('Lùi cảnh phim về đúng 70 triệu năm trước', 'Move the scene back to 70 million years ago', 'Lúc ấy có khủng long. Còn thợ săn thì sao, họ đã có mặt chưa?', 'There were dinosaurs then. But what about the hunters, were they around?'),
              opt('Thay thợ săn bằng người vượn phương nam', 'Replace the hunters with Australopithecus', 'Người vượn phương nam sống cách nay vài triệu năm. Con so với lúc khủng long cổ dài biến mất.', 'Australopithecus lived a few million years ago. Compare that with when long-necked dinosaurs vanished.'),
              opt('Thay khủng long bằng một con voi ma mút', 'Replace the dinosaur with a woolly mammoth', 'Voi ma mút còn sống tới khoảng 4 000 năm trước, cùng thời với người.', 'Mammoths lived until about 4,000 years ago, at the same time as people.', true),
              opt('Giữ nguyên, chỉ vẽ thêm rừng dương xỉ cổ', 'Keep it all and just add an ancient fern forest', 'Phông nền đẹp hơn, nhưng hai nhân vật chính có gặp nhau được không?', 'The background is nicer, but could the two main characters ever meet?')
            ],
            explain: q('Khủng long cổ dài mất đi từ 66 triệu năm trước, còn người mới có khoảng 0,3 triệu năm. Khoảng trống giữa hai bên dài gấp hơn 200 lần tuổi của loài người.', 'Long-necked dinosaurs vanished 66 million years ago, while our species is about 0.3 million years old. The gap between them is over 200 times the age of our species.')
          },
          {
            id: 'b9lh-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Đi chơi với bố mẹ, con thấy một khúc xương hoá đá nhô ra từ vách đất. Muốn các nhà khoa học tìm được tuổi của nó, cả nhà nên làm gì?', 'On a trip with your parents you see a fossil bone sticking out of an earth cliff. To let scientists find its age, what should you all do?'),
            options: [
              opt('Đào khúc xương ra, rửa sạch rồi gửi tới bảo tàng', 'Dig the bone out, wash it and send it to a museum', 'Bảo tàng nhận được khúc xương sạch. Họ còn biết nó từng nằm ở lớp nào không?', 'The museum gets a clean bone. Can it still tell which layer it came from?'),
              opt('Gõ lấy một mẩu nhỏ, mang về nhà so với sách', 'Break off a small piece to compare with books at home', 'Hình trong sách có thể gợi ý tên con vật. Còn tuổi thì đọc từ đâu?', 'Pictures may hint at the animal. But where would you read its age?'),
              opt('Lấp đất kín lại để giữ, rồi không cần báo cho ai', 'Cover it with soil to keep it safe and tell nobody', 'Khúc xương được che đấy, nhưng ai sẽ đo tuổi nó?', 'The bone is covered, but who will find its age?'),
              opt('Để yên tại chỗ, chụp ảnh từ xa rồi báo bảo tàng', 'Leave it there, take photos from afar and tell a museum', 'Vị trí trong lớp đá quan trọng không kém khúc xương.', 'Its place in the layers matters as much as the bone.', true)
            ],
            explain: q('Tuổi hoá thạch thường được suy ra từ lớp đá chứa nó và các lớp tro ở trên, ở dưới. Nhấc xương ra là mất manh mối ấy. Vách đất dễ sạt nên cả nhà cũng không lại gần.', 'A fossil’s age usually comes from its layer and from ash layers above and below. Lift the bone out and that clue is lost. Earth cliffs can also collapse, so stay well away.')
          },
          {
            id: 'b9lh-a3', type: 'open', kind: 'real-world',
            prompt: q('Một bạn nói: “Chẳng ai tìm thấy đúng cái tế bào đầu tiên, nên chuyện sự sống có từ hàng tỉ năm trước chỉ là đoán mò.” Con trả lời bạn thế nào?', 'A friend says: “Nobody has found the very first cell, so life being billions of years old is just a guess.” How would you answer?'),
            points: [
              q('Nêu một bằng chứng thật, ví dụ gò đá do vi sinh vật tạo nên đã đo được tuổi.', 'Name real evidence, such as dated mounds built by microbes.'),
              q('Giải thích vì sao tế bào nhỏ, mềm hiếm khi để lại hoá thạch.', 'Explain why small soft cells rarely leave fossils.'),
              q('Nói rõ điều gì còn chưa chắc.', 'Say what is still uncertain.')
            ],
            model: q('Đúng là chưa ai thấy tế bào đầu tiên, vì tế bào nhỏ và mềm nên rất khó thành hoá thạch. Nhưng có gò đá do vi sinh vật tạo nên, đo được khoảng 3,5 tỉ năm. Vậy sự sống ít nhất cũng cổ chừng ấy. Bắt đầu chính xác lúc nào thì chưa rõ.', 'True, nobody has seen the first cell: cells are small and soft, so they rarely fossilise. But mounds built by microbes are dated to about 3.5 billion years. So life is at least that old. When exactly it began is still open.'),
            explain: q('Chưa biết hết khác với không biết gì. Khoa học nói rõ phần nào có bằng chứng, phần nào còn phải tìm.', 'Not knowing everything is different from knowing nothing. Science says which part has evidence and which part is still being searched for.')
          }
        ],
        mission: q('Lấy cuộn len hoặc dây dài 4,5 m, mỗi mi-li-mét là 1 triệu năm. Kẹp giấy đánh dấu tế bào đầu tiên, động vật lớn, khủng long xuất hiện, khủng long biến mất. Trước khi đo, nhờ cả nhà đoán chỗ kẹp rồi so lại.', 'Take 4.5 m of yarn or string; each millimetre is 1 million years. Clip on marks for the first cells, large animals, the first dinosaurs and their end. Before you measure, let your family guess the places, then compare.')
      },
      review: {
        cards: [
          { id: 'b9lh-r1', front: q('Trong đá chưa bị xáo trộn, lớp nào cổ hơn?', 'In undisturbed rock, which layer is older?'), back: q('Lớp nằm dưới, vì nó lắng xuống trước. Đá bị uốn hay lật thì phải xem xét lại.', 'The lower one, because it settled first. If the rock was folded or overturned, check again.') },
          { id: 'b9lh-r2', front: q('Vì sao sinh vật thân mềm hiếm khi để lại hoá thạch?', 'Why do soft-bodied creatures rarely leave fossils?'), back: q('Phần mềm bị ăn hoặc thối rữa trước khi được vùi kín.', 'Soft parts are eaten or rot before they are buried.') },
          { id: 'b9lh-r3', front: q('Sự sống trên Trái Đất có từ ít nhất bao lâu?', 'How old is life on Earth, at least?'), back: q('Khoảng 3,5 tỉ năm. Có dấu vết cổ hơn nhưng còn tranh cãi.', 'About 3.5 billion years. Older traces exist but are disputed.') },
          { id: 'b9lh-r4', front: q('Oxygen trong không khí từ đâu mà có, và quan trọng thế nào với động vật lớn?', 'Where did the oxygen in the air come from, and why does it matter to large animals?'), back: q('Từ vi khuẩn quang hợp, tích lại khoảng 2,4 đến 2,1 tỉ năm trước. Động vật lớn, hoạt bát cần nhiều oxygen để lấy năng lượng.', 'From photosynthetic bacteria; it built up about 2.4 to 2.1 billion years ago. Large, active animals need plenty of it to get energy.') },
          { id: 'b9lh-r5', front: q('Kể các mốc lớn của sự sống theo thứ tự.', 'List the big events of life in order.'), back: q('Tế bào nhân sơ, oxygen tăng, tế bào nhân thực, sinh vật đa bào, động vật lớn ở biển, cây rồi động vật lên cạn, khủng long, loài người.', 'Prokaryotes, rise of oxygen, eukaryotes, many-celled life, large sea animals, plants then animals on land, dinosaurs, people.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
