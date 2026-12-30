/* Lesson: b8-climate-change — Một ngày rét có bác bỏ Trái Đất nóng lên? Thời tiết và khí hậu, bằng chứng, tác động, giảm phát thải và thích ứng (KHTN 8, Chương VIII Bài 47). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ nào chỉ đọc trích đoạn thì ghi rõ):
 * - Khí hậu tính theo 30 năm: WMO, https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/climate-services/wmo-climatological-normals (trích đoạn).
 * - Năm 2025 ấm hơn mức 1850-1900 khoảng 1,43 °C; 2015-2025 là 11 năm nóng nhất: WMO, State of the Global Climate 2025 (23/3/2026),
 *   https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025 .
 * - Con người làm Trái Đất nóng lên là điều không còn nghi ngờ; 2011-2020 ấm hơn 1850-1900 là 1,09 °C; biển dâng 0,20 m trong 1901-2018; đợt nóng nhiều và gay gắt hơn,
 *   đợt rét ít đi; đất liền và đại dương hút khoảng 56 phần trăm CO₂ thải ra: IPCC AR6 WG1 SPM (2021), https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/ .
 * - Bằng chứng, khí giữ nhiệt biết từ thế kỉ 19, Mặt Trời không mạnh lên từ 1978, tầng thấp ấm mà tầng bình lưu lạnh đi, lỗ thủng ozone là chuyện khác: NASA,
 *   https://science.nasa.gov/climate-change/evidence/ , /causes/ , /faq/is-the-sun-causing-global-warming/ , /faq/is-the-ozone-hole-causing-climate-change/ .
 * - Nhiệt độ từng năm 1880-2025 (so với trung bình 1951-1980): NASA GISTEMP v4, https://data.giss.nasa.gov/gistemp/ .
 * - CO₂ từng năm ở Mauna Loa: NOAA GML, https://gml.noaa.gov/ccgg/trends/ . CO₂ trong băng Law Dome năm 1000-1750: MacFarling Meure và cs. 2006,
 *   https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/law/law2006.txt . Biển và cây hút chừng một nửa: NOAA (21/5/2025),
 *   https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide .
 * - San hô bạc trắng: NOAA, https://oceanservice.noaa.gov/facts/coral_bleach.html . Rùa biển, cát nóng ra nhiều con cái: NOAA, https://oceanservice.noaa.gov/facts/temperature-dependent.html .
 *   Che ổ rùa bằng lá cọ: Esteban và cs. 2018, https://www.nature.com/articles/s41598-018-35821-6 (trích đoạn).
 * - Chim di cư lệch mùa sâu: Both và cs. 2006, https://www.nature.com/articles/nature04539 (trích đoạn).
 * - Nắng nóng: WHO (31/7/2026), https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health ; Bộ Y tế: tránh ra ngoài 10-16 giờ, nặng thì gọi 115 (27/5/2026, trích đoạn),
 *   https://vnmha.mae.gov.vn/bo-y-te-canh-bao-nguy-co-say-nang-dot-quy-tang-cao-trong-mua-nang-nong-17547.htm ; dấu hiệu nặng: CDC Hà Nội (12/6/2026, trích đoạn), http://hanoicdc.gov.vn/ .
 * - Việt Nam ấm thêm 0,89 °C trong 1958-2018: Kịch bản biến đổi khí hậu, bản 2020, http://www.imh.ac.vn/files/doc/2020/KB%20BDKH%202912.pdf ; bản 2025 (công bố 9/10/2026) vẫn nêu
 *   Đồng bằng sông Cửu Long dễ ngập nhất và rét sẽ ít đi chứ chưa hết: https://imh.ac.vn/kich-ban-bien-doi-khi-hau-cho-viet-nam-phien-ban-2025-nhung-diem-moi-noi-bat/ (đều là trích đoạn).
 * - Lịch gieo né mặn, lúa không chịu được mặn quá 4 phần nghìn: Cục Trồng trọt (2024, trích đoạn), https://khuyennongvn.gov.vn/data/documents/0/2024/09/11/hangweb/38-cv-chi-dao-sx-dx-24-25-vung-dbscl.pdf .
 * - Tưới ngập khô xen kẽ bớt metan, bớt nước: IRRI, https://ghgmitigation.irri.org/mitigation-technologies/alternate-wetting-and-drying (trích đoạn).
 * - Rừng ngập mặn giữ carbon và làm yếu sóng: IUCN, https://iucn.org/news/forests/201701/mangrove-restoration-offering-two-one-solutions-climate-change (trích đoạn).
 * - Đường đi của nhiệt độ: gần 4 °C lúc có Thoả thuận Paris (2015), nay dưới 3 °C: UNFCCC, Belém Mission to 1.5 (11/2026),
 *   https://unfccc.int/sites/default/files/resource/Belem_Mission_to_1.5_Report.pdf ; UNEP Emissions Gap Report 2026, https://www.unep.org/emissions-gap-report-2026 (trích đoạn).
 * - Gas lạnh R-410A giữ nhiệt gấp 2 088 lần CO₂ (cùng khối lượng, 100 năm): Cục Biến đổi khí hậu 2023, https://www.climatechange.vn/wp-content/uploads/2023/11/Quy-dinh-quan-ly-loai-tru-chat-duoc-kiem-soat_2023.pdf ;
 *   thu hồi gas do người có chuyên môn: Nghị định 06/2022, sửa bởi 119/2025 (trích đoạn).
 * Hình vẽ để hiểu, không theo tỉ lệ. Tháng có một ngày rét, bãi ấp, lịch gieo và lời các nhân vật là giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|°C|năm|cm|m|kg|ngày|giờ|lần|phần|g)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return lab(x, y, s, s, fill, anchor); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
  function box(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function at(x, y, k, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ' ' + k + ')">' + s + '</g>'; }
  function cloud(x, y, k, fill) { return at(x, y, k, shape('M-30,14 Q-46,12 -42,-2 Q-38,-14 -24,-10 Q-18,-28 2,-24 Q18,-22 20,-8 Q40,-10 40,4 Q38,14 26,14 Z', fill || '#e2e8f0', '#64748b')); }
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += 'M' + n1(x + (r + 5) * Math.cos(a)) + ',' + n1(y + (r + 5) * Math.sin(a)) + ' L' + n1(x + (r + 13) * Math.cos(a)) + ',' + n1(y + (r + 13) * Math.sin(a)) + ' '; } return path(s, '#d97706', 4) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>'; }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  /** A thermometer 90 tall, filled to `h` of its 60 tall tube. */
  function thermo(x, y, h, c) { return '<rect x="' + (x - 9) + '" y="' + y + '" width="18" height="72" rx="9" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/><rect x="' + (x - 4) + '" y="' + (y + 68 - h) + '" width="8" height="' + (h + 8) + '" fill="' + c + '"/><circle cx="' + x + '" cy="' + (y + 80) + '" r="14" fill="' + c + '" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  function globe(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#7dd3fc" stroke="' + LINE + '" stroke-width="2.5"/>' + at(x, y, r / 30, '<path d="M-20,-14 Q-8,-24 2,-16 Q4,-6 -6,-2 Q-10,8 -18,2 Z M4,2 Q18,-4 20,6 Q16,20 8,20 Q2,12 4,2 Z" fill="#65a30d"/>'); }
  function waves(y, w, fill) { var s = 'M0,' + y; for (var x = 0; x < w; x += 40) s += ' q10,-8 20,0 q10,8 20,0'; return '<path d="' + s + ' V' + (y + 60) + ' H0 Z" fill="' + fill + '"/>'; }
  function rice(x, y, k) { return at(x, y, k || 1, path('M0,20 Q-2,0 -12,-14 M0,20 V-20 M0,20 Q2,0 12,-14', '#4d7c0f', 3.5) + '<ellipse cx="-13" cy="-16" rx="3" ry="6" fill="#facc15"/><ellipse cx="0" cy="-23" rx="3" ry="6" fill="#facc15"/><ellipse cx="13" cy="-16" rx="3" ry="6" fill="#facc15"/>'); }
  function turbine(x, y, k) { return at(x, y, k, path('M0,0 V66', '#64748b', 5) + '<path d="M0,0 L-5,-20 L0,-42 L5,-20 Z M0,0 L20,6 L36,21 L15,15 Z M0,0 L-20,6 L-36,21 L-15,15 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2"/><circle cx="0" cy="0" r="5" fill="' + LINE + '"/>'); }
  function chimney(x, y) { return shape('M' + (x - 14) + ',' + y + ' L' + (x - 9) + ',' + (y - 54) + ' H' + (x + 9) + ' L' + (x + 14) + ',' + y + ' Z', '#94a3b8') + box(x + 14, y - 28, 46, 28, '#cbd5e1', LINE); }

  /* Hook: a cold morning and a message on a phone. */
  var figHook = card(box(0, 0, 400, 176, '#dbeafe', null, 16) + cloud(76, 44, 1) + cloud(150, 36, 0.8) + thermo(56, 74, 14, '#3b82f6') + person(138, 138, 1.2, '#f97316') + path('M122,118 q16,10 32,0', '#dc2626', 8) +
    box(228, 16, 96, 148, INK, null, 12) + box(236, 28, 80, 122, '#ffffff', null, 4) + path('M246,46 H306 M246,62 H292', '#64748b', 6) + globe(276, 104, 24) + path('M258,86 L294,122 M294,86 L258,122', RED, 5) +
    lab(92, 200, 'sáng 8 °C', '8 °C today') + lab(284, 200, 'tin nhắn', 'a message'), 232);

  /* Evidence. */
  function page(x, y) { return box(x, y, 64, 62, '#ffffff', LINE, 5) + box(x, y, 64, 15, '#ef4444', LINE, 4); }
  function pages() { var s = ''; for (var i = 5; i >= 0; i--) s += page(240 + 11 * i, 18 + 6 * (5 - i)); return s; }
  var figWeather = card(page(70, 40) + cloud(102, 82, 0.55) + pages() + lab(102, 146, 'thời tiết', 'weather') + lab(300, 146, 'khí hậu', 'climate') + lab(102, 194, 'hôm nay', 'today', BLUE) + lab(292, 194, 'nhiều chục năm', 'decades', BLUE), 226);
  var figWarm = card(globe(76, 62, 42) + thermo(146, 14, 22, '#3b82f6') + S.arrow(182, 62, 214, 62, LINE) + globe(270, 62, 42) + thermo(340, 14, 50, '#dc2626') + lab(100, 142, '1850–1900', 'back then') + lab(302, 142, 'ngày nay', 'today'), 174);
  var figSea = card(box(0, 0, 400, 130, '#f0f9ff', null, 14) + shape('M0,40 L60,18 L120,52 L150,130 H0 Z', '#ffffff', '#64748b') + path('M96,56 Q132,72 146,100', '#38bdf8', 5) + '<path d="M130,102 H400 V130 H146 Z" fill="#38bdf8"/>' + path('M250,112 V50 M240,62 L250,50 L260,62', BLUE, 5) + thermo(336, 14, 46, '#dc2626') +
    lab(84, 154, 'băng tan', 'ice melts') + lab(288, 154, 'nước ấm nở ra', 'warm water swells'), 186);
  var figGas = card(box(0, 128, 400, 20, '#d9f0c8') + chimney(46, 128) + cloud(58, 46, 0.7, '#94a3b8') + box(150, 40, 236, 26, '#fecaca', '#f87171', 13) + path('M208,122 V78 M200,88 L208,76 L216,88', '#ea580c', 5) + path('M260,122 V84 Q262,74 274,74 Q286,74 288,84 V116 M280,106 L288,118 L296,106', '#ea580c', 5) + path('M340,122 V84 Q342,74 354,74 Q366,74 368,84 V116 M360,106 L368,118 L376,106', '#ea580c', 5) +
    lab(76, 172, 'đốt than', 'coal smoke') + lab(276, 172, 'nhiệt bị giữ lại', 'heat is held back'), 204);
  var figLab = card(box(24, 112, 352, 10, '#a16207') + '<path d="M56,112 V92 H72 V112 Z" fill="#fca5a5" stroke="' + LINE + '" stroke-width="2.5"/>' + shape('M64,92 Q50,74 64,52 Q78,74 64,92 Z', '#fb923c', '#c2410c') + S.arrow(92, 74, 128, 74, '#ea580c') + box(138, 48, 128, 52, '#e0f2fe', LINE, 10) + path('M160,100 V112 M244,100 V112', LINE, 5) + same(202, 82, 'CO₂') + S.arrow(276, 74, 300, 74, '#ea580c') + thermo(338, 6, 14, '#3b82f6') +
    lab(66, 148, 'nhiệt', 'heat') + lab(210, 148, 'ống khí', 'tube of gas') + lab(338, 148, 'nơi đo', 'meter'), 180);

  /* Effects and answers. */
  function coral(x, c, st, algae) { var s = path('M0,40 V6 M0,22 Q-22,18 -24,-10 M0,14 Q20,10 24,-16 M0,8 Q-4,-6 -6,-24 M-23,2 L-36,-10 M23,-2 L36,-12', st, 15) + path('M0,40 V6 M0,22 Q-22,18 -24,-10 M0,14 Q20,10 24,-16 M0,8 Q-4,-6 -6,-24 M-23,2 L-36,-10 M23,-2 L36,-12', c, 10); if (algae) [[-24, -4], [0, 24], [22, -10], [-6, -16], [10, 13], [-14, 14]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="#4d7c0f"/>'; }); return at(x, 70, 1, s); }
  var figCoral = card(box(0, 0, 400, 124, '#bae6fd', null, 14) + box(0, 108, 400, 16, '#fde68a') + coral(100, '#fb923c', '#9a3412', true) + S.arrow(176, 62, 214, 62, LINE) + coral(296, '#ffffff', '#94a3b8') + lab(100, 150, 'còn tảo', 'with algae') + lab(296, 150, 'bạc trắng', 'bleached'), 182);
  var figHeat = card(box(0, 0, 400, 130, '#ffedd5', null, 14) + sun(58, 46, 22) + thermo(122, 18, 58, '#dc2626') + person(204, 88, 1, '#fdba74') + person(256, 98, 0.72, '#f9a8d4') + shape('M288,36 L340,12 L392,36 Z', '#4d9f5b', GREEN) + path('M340,36 V118', '#92400e', 6) + box(312, 100, 56, 8, '#a16207') + lab(90, 156, 'nắng gắt', 'fierce sun') + lab(228, 156, 'dễ mệt', 'at risk') + lab(338, 156, 'bóng mát', 'shade'), 188);
  var figSalt = card(waves(70, 160, '#38bdf8') + box(160, 60, 240, 70, '#d6b38a') + '<path d="M150,84 H330 V104 H150 Z" fill="#7dd3fc"/>' + S.arrow(170, 94, 236, 94, RED) + rice(200, 40) + rice(248, 40) + rice(296, 40) + rice(344, 40) + rice(380, 40, 0.9) + lab(70, 156, 'biển', 'sea') + lab(224, 156, 'nước mặn', 'salt water', RED) + lab(344, 156, 'ruộng', 'fields'), 188);
  var figCut = card(box(0, 0, 400, 130, '#e0f2fe', null, 14) + box(0, 112, 400, 18, '#bef264') + turbine(52, 48, 1) + turbine(120, 54, 0.9) + shape('M168,112 L186,72 H252 L234,112 Z', '#1e40af') + path('M208,72 L190,112 M230,72 L212,112 M177,92 H243', '#bfdbfe', 2) + at(300, 82, 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>') + at(354, 82, 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>') +
    lab(84, 156, 'gió', 'wind') + lab(208, 156, 'nắng', 'sunlight') + lab(328, 156, 'giữ rừng', 'forests'), 188);
  function phone(x, y) { return box(x, y, 50, 86, INK, null, 9) + box(x + 5, y + 10, 40, 64, '#fef3c7', null, 3) + shape('M' + (x + 25) + ',' + (y + 22) + ' L' + (x + 41) + ',' + (y + 54) + ' H' + (x + 9) + ' Z', '#f59e0b', '#92400e') + path('M' + (x + 25) + ',' + (y + 34) + ' v8', INK, 4) + '<circle cx="' + (x + 25) + '" cy="' + (y + 49) + '" r="2.3" fill="' + INK + '"/>'; }
  var figCope = card(phone(50, 22) + shape('M150,68 L204,26 L258,68 Z', '#4d9f5b', GREEN) + box(162, 68, 84, 44, '#fef3c7', LINE) + box(194, 80, 20, 32, '#93c5fd', LINE) + box(296, 86, 92, 26, '#d6b38a') + rice(318, 68, 0.95) + rice(344, 68, 0.95) + rice(370, 68, 0.95) + lab(76, 140, 'báo bão', 'warnings') + lab(204, 140, 'nhà mát', 'cool home') + lab(330, 140, 'giống mới', 'new crops'), 172);

  /* The lesson in four pictures. */
  function cell(x, y, art, vi, en, c) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en, c); }
  var figSummary = card(cell(10, 10, at(76, 24, 0.85, page(0, 0)), 'một ngày', 'one day') + cell(206, 10, path('M232,74 L252,66 L272,70 L292,50 L312,54 L332,34 L360,24', RED, 5), 'nhiều năm', 'decades', RED) +
    cell(10, 152, turbine(70, 184, 0.55) + cloud(134, 192, 0.7), 'bớt khí thải', 'cut emissions', GREEN) + cell(206, 152, at(298, 194, 1, shape('M-36,4 Q-30,-26 0,-28 Q30,-26 36,4 Z', '#60a5fa') + path('M0,4 V22 Q0,30 -9,28', LINE, 4)), 'thích ứng', 'adapt', BLUE), 296);

  /* p1: NASA GISTEMP yearly means, 1970 to 2025, difference from the 1951-1980 mean. */
  var YEARS = [0.03, -0.08, 0.01, 0.16, -0.07, -0.01, -0.10, 0.18, 0.07, 0.16, 0.26, 0.32, 0.14, 0.31, 0.16, 0.12, 0.18, 0.32, 0.39, 0.27, 0.45, 0.41, 0.22, 0.23, 0.31, 0.45, 0.33, 0.47, 0.61, 0.38, 0.39, 0.54, 0.63, 0.62, 0.54, 0.68, 0.64, 0.67, 0.55, 0.66, 0.73, 0.61, 0.65, 0.68, 0.75, 0.90, 1.01, 0.92, 0.85, 0.98, 1.01, 0.85, 0.89, 1.17, 1.28, 1.19];
  function gx(y) { return n1(50 + (y - 1970) * 6); }
  function gy(v) { return n1(186 - v * 100); }
  function span(name, a, b, c) { return box(gx(a), 206, n1((b - a) * 6), 36, c, LINE, 4) + same(n1((gx(a) + gx(b)) / 2), 233, name); }
  var figYears = card(path('M50,186 H384 M50,86 H384', '#94a3b8', 1.5) + path('M50,50 V200 H384', LINE, 2.5) + path([1976, 1990, 1992, 2002, 2008, 2015, 2016, 2022].map(function (y) { return 'M' + gx(y) + ',' + gy(YEARS[y - 1970]) + ' V206'; }).join(' '), '#94a3b8', 1.2, ' stroke-dasharray="3 4"') +
    '<path class="data" d="' + YEARS.map(function (v, i) { return (i ? 'L' : 'M') + gx(1970 + i) + ',' + gy(v); }).join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linejoin="round"/>' +
    lab(200, 24, 'chênh so với 1951–1980 (°C)', 'difference from 1951–1980 (°C)') + same(28, 194, '0') + same(28, 94, '1') +
    span('A', 1976, 1990, '#fef3c7') + span('B', 1992, 2002, '#dcfce7') + span('C', 2008, 2015, '#e0e7ff') + span('D', 2016, 2022, '#fce7f3') + same(62, 268, '1970') + same(200, 268, '1995') + same(352, 268, '2025'), 282);

  /* p5: months of the dry season and the day the salt water comes. */
  function mx(day) { return n1(20 + day * 2); }   // day 0 = 1 October
  var STARTS = [0, 31, 61, 92, 123, 151];
  var figTide = card(STARTS.map(function (d, i) { return box(mx(d), 60, n1(((STARTS[i + 1] || 181) - d) * 2), 42, i % 2 ? '#ecfccb' : '#d9f99d', LINE) + same(n1(mx(d) + (i === 4 ? 38 : 30)), 88, String([10, 11, 12, 1, 2, 3][i])); }).join('') +
    path('M' + mx(132) + ',56 V118', RED, 5) + S.arrow(mx(132) + 6, 124, 378, 124, RED) + lab(284, 24, 'nước mặn tới', 'salt arrives', RED) + lab(120, 136, 'tháng', 'month'), 170);

  var altWeather = q('Một tờ lịch là thời tiết hôm nay. Một chồng lịch dày là khí hậu nhiều chục năm.', 'One calendar page is today’s weather. A thick pile of pages is climate over decades.');
  var altWarm = q('Hai Trái Đất, mỗi bên một nhiệt kế. Nhiệt kế ngày nay cao hơn.', 'Two Earths, each with a thermometer. Today’s reads higher.');
  var altGas = q('Ống khói thải khí. Hai mũi tên nhiệt đi lên gặp lớp khí thì quay xuống, một mũi tên đi thẳng lên.', 'A chimney gives off gas. Two heat arrows turn back at the gas layer, and one goes straight up.');
  var altCut = q('Tua bin gió, tấm pin mặt trời và hai cây rừng.', 'Wind turbines, a solar panel and two forest trees.');
  var altCope = q('Điện thoại báo bão, ngôi nhà dưới mái xanh và ruộng lúa giống mới.', 'A phone with a storm warning, a house with a green roof and a field of a new rice variety.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-climate-change',
    version: 1,
    minutes: 30,
    summary: q('Vì sao vẫn có ngày rét khi Trái Đất đang nóng lên, người ta biết điều đó nhờ đâu, và chúng ta làm được gì?', 'Why are there still cold days on a warming Earth, how do we know it is warming, and what can we do?'),
    terms: [q('thời tiết', 'weather'), q('khí hậu', 'climate'), q('biến đổi khí hậu', 'climate change'), q('khí nhà kính', 'greenhouse gas'), q('phát thải', 'emissions'), q('thích ứng', 'adaptation'), q('xâm nhập mặn', 'saltwater intrusion'), q('san hô bạc trắng', 'coral bleaching')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-26', title: q('Một triệu ha lúa phát thải thấp ở Đồng bằng sông Cửu Long (phụ đề tiếng Anh)', 'One million hectares of low-emission rice in the Mekong Delta (Vietnamese, English subtitles)'), url: 'https://www.youtube.com/watch?v=paH_3SkgAGc' },
      { kind: 'video', lang: 'en', source: 'ARCHIVED - NASA Climate Change', verified: '2026-12-26', title: q('Thời tiết khác khí hậu ở chỗ nào? (tiếng Anh)', 'What’s the difference between weather and climate?'), url: 'https://www.youtube.com/watch?v=vH298zSCQzY' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Biến đổi khí hậu và trò xếp hình của Trái Đất (tiếng Anh)', 'Climate change: Earth’s giant game of Tetris'), url: 'https://www.youtube.com/watch?v=ztWHqUFJRTs' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng nay trời rét 8 °C, cả lớp mặc áo ấm. Anh Nam nhắn vào nhóm: “Rét run thế này mà ai cũng bảo Trái Đất nóng lên!” Nhiều người bấm thích.', 'This morning it is 8 °C and the whole class is in warm coats. Nam writes in the group chat: “I am freezing, and they say the Earth is warming!” Many people like it.'),
        prompt: q('Theo con, buổi sáng rét này nói gì về Trái Đất?', 'What do you think this cold morning tells us about the Earth?'),
        figure: { svg: figHook, alt: q('Một bạn quàng khăn đứng cạnh nhiệt kế thấp. Bên cạnh là điện thoại có hình Trái Đất bị gạch chéo.', 'A child in a scarf beside a low thermometer. Next to them, a phone shows an Earth crossed out.') },
        options: [
          { text: q('Trái Đất đã thôi nóng lên từ mùa đông này', 'The Earth stopped warming this winter') },
          { text: q('Nó chưa nói được gì về cả Trái Đất', 'It says nothing yet about the whole Earth') },
          { text: q('Các nhà khoa học đo nhầm nhiệt độ', 'Scientists have been measuring wrongly') }
        ],
        answer: 1,
        reveal: q('Một buổi sáng ở một nơi thì quá ít. Trái Đất rộng lắm, và chuyện nóng lên diễn ra qua nhiều đời người. Vậy phải nhìn vào đâu mới biết? Và nếu đúng là đang nóng lên, ai làm được gì?', 'One morning in one place is far too little. The Earth is huge, and warming takes many lifetimes. So where should we look to find out? And if it really is warming, who can do what?')
      },
      explore: {
        intro: q('Trò đầu cho con đọc các đường số đo. Trò sau hỏi mỗi việc người ta làm giúp được gì. Con đoán trước rồi mới thấy kết quả, và chỉ lần đoán đầu được tính.', 'In the first game you read lines of measurements. In the second you say how each action helps. Guess first, then see the result. Only the first guess counts.'),
        widget: 'b8-climate-change/climate-desk',
        tasks: [
          { id: 'b8cc-t1', auto: true, text: q('Mở Đọc số đo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the record. Get 4 cases right on the first guess.') },
          { id: 'b8cc-t2', auto: true, text: q('Mở Giúp được gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does it help. Get 4 cases right on the first guess.') },
          { id: 'b8cc-t3', auto: false, text: q('Con nhớ lại một ngày nóng nhất hoặc rét nhất từng gặp. Hôm đó người ta nói gì về Trái Đất? Nghĩ xong thì đánh dấu.', 'Remember the hottest or coldest day you have known. What did people say about the Earth that day? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhìn vào đâu để biết', 'Where to look'),
            items: [
              { svg: figWeather, alt: altWeather, text: q('Thời tiết là chuyện hôm nay, tuần này. Khí hậu là nếp thời tiết của một nơi, thường tính qua 30 năm.', 'Weather is today or this week. Climate is the usual weather of a place, commonly worked out over 30 years.') },
              { svg: figWarm, alt: altWarm, text: q('So với cuối thế kỉ 19, Trái Đất nay đã ấm thêm hơn 1 °C. Đất liền và đại dương đều ấm lên.', 'Earth is now over 1 °C warmer than in the late 1800s. Both the land and the oceans have warmed.') },
              { svg: figSea, alt: q('Băng trên núi tan chảy xuống biển. Nước biển ấm và dâng cao.', 'Mountain ice melts into the sea. The sea is warm and rising.'), text: q('Nước ấm thì nở ra, băng trên đất liền chảy xuống biển. Từ năm 1901 tới 2018, biển dâng khoảng 20 cm.', 'Warm water swells, and ice on land melts into the sea. From 1901 to 2018 the sea rose about 20 cm.') },
              { svg: figGas, alt: altGas, text: q('Đốt than, dầu, khí đốt và phá rừng làm không khí thêm CO₂. Khí này giữ bớt nhiệt toả ra từ mặt đất.', 'Burning coal, oil and gas and clearing forests add CO₂ to the air. This gas holds back some of the heat leaving the ground.') },
              { svg: figLab, alt: q('Trên bàn, nhiệt từ ngọn lửa đi qua ống khí CO₂ rồi tới chỗ đo.', 'On a bench, heat from a flame passes through a tube of CO₂ to a meter.'), text: q('Từ thế kỉ 19 đã đo được CO₂ giữ nhiệt. Nhiều bằng chứng khác cũng cho thấy con người là nguyên nhân chính.', 'CO₂ was shown to trap heat back in the 1800s. With much other evidence, this shows that people are the main cause.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Năm 2025 ấm hơn mức 1850–1900 khoảng 1,43 °C. Mười một năm nóng nhất từng đo được là 2015 tới 2025 (WMO, 3/2026).', 'The year 2025 was about 1.43 °C warmer than 1850–1900. The eleven hottest years on record are 2015 to 2025 (WMO, March 2026).') },
          { type: 'callout', kind: 'myth', text: q('Lỗ thủng tầng ozone làm Trái Đất nóng lên? Không phải. Nó để lọt thêm tia UV. Trái Đất nóng lên chủ yếu vì khí giữ nhiệt.', 'Is the ozone hole warming the Earth? No. It lets more UV through. The Earth is warming mainly because of heat-trapping gases.') },
          { type: 'check', question: mc('b8cc-c1', 'explain',
            q('Bà kể: “Hồi bà còn nhỏ, mùa đông ở đây rét hơn bây giờ.” Muốn biết lời bà có đúng cho cả vùng không, con nên so cái gì?', 'Grandma says: “When I was little, winters here were colder than now.” To find out whether this is true for the area, what should you compare?'), [
              [q('Mùa đông năm ngoái với mùa đông năm bà lên mười', 'Last winter with the winter when she was ten'), q('Biết đâu một trong hai mùa đông ấy lại khác thường. Hai mùa thì chưa thấy được nếp.', 'One of those two winters may have been unusual. Two winters do not show a pattern.')],
              [q('Mùa đông của 30 năm xưa với 30 năm gần đây', 'Winters of 30 early years with the latest 30'), q('Lấy số của cùng một trạm đo thì so được công bằng. Năm rét, năm ấm khác thường sẽ bù cho nhau.', 'Use the same weather station to be fair. Odd cold and warm years balance out.'), true],
              [q('Nhiệt độ từng giờ của cả mùa đông năm nay', 'Every hour’s temperature through this winter'), q('Đo kĩ thật, nhưng chỉ có một mùa đông. Con lấy gì để so với ngày xưa?', 'Very detailed, but it is one winter only. What would you compare it with?')],
              [q('Lời kể của mười ông bà khác sống trong xóm', 'What ten other elders in the village remember'), q('Lời kể gợi ý hay, nhưng người ta hay nhớ những hôm rét nhất. Có cách nào chắc hơn không?', 'Memories are a good start, but people tend to recall the coldest days. Is there something surer?')]
            ], q('Lời bà đáng để kiểm tra lắm. Ở nước ta, nhiệt độ trung bình cả năm đã tăng khoảng 0,89 °C trong thời gian 1958–2018, tuy vẫn có những đợt rét.', 'Grandma’s memory is well worth checking. Vietnam’s yearly average rose about 0.89 °C over 1958–2018, though cold spells still come.')) },
          {
            type: 'chain',
            title: q('Ai chịu ảnh hưởng, và làm gì được', 'Who is affected, and what helps'),
            items: [
              { svg: figCoral, alt: q('San hô cam có tảo. Bên cạnh là san hô đã bạc trắng.', 'Orange coral with algae, and beside it coral that has turned white.'), text: q('Biển nóng quá, san hô mất tảo sống nhờ trong mình và bạc trắng. Nó chưa chết ngay, còn có thể hồi phục.', 'When the sea gets too hot, corals lose the algae inside them and turn white. They are not dead yet and can recover.') },
              { svg: figHeat, alt: q('Nắng gắt, nhiệt kế lên cao, hai người đứng nắng. Bên phải có bóng mát.', 'Fierce sun, a high thermometer and two people in the open. On the right is some shade.'), text: q('Đợt nóng đến nhiều hơn và gay gắt hơn trước. Người già, trẻ nhỏ và người làm ngoài trời dễ kiệt sức nhất.', 'Heatwaves come more often and are fiercer than before. The old, the very young and outdoor workers are most at risk.') },
              { svg: figSalt, alt: q('Nước mặn từ biển theo kênh vào giữa ruộng lúa.', 'Salt water moves from the sea along a canal between rice fields.'), text: q('Biển dâng đưa nước mặn vào kênh sâu hơn trong mùa khô. Lúa ở Đồng bằng sông Cửu Long bị hại.', 'A higher sea sends salt water further up canals in the dry season. It harms rice in the Mekong Delta.') },
              { svg: figCut, alt: altCut, text: q('Cách một là giảm phát thải, tức là bớt thải khí giữ nhiệt. Điện gió, điện mặt trời, giữ rừng đều giúp.', 'One answer is cutting emissions, so less heat-trapping gas enters the air. Wind power, solar power and saving forests all help.') },
              { svg: figCope, alt: altCope, text: q('Cách thứ hai là thích ứng, tức là chuẩn bị để sống an toàn với thay đổi đã tới. Phải làm cả hai cách.', 'The other is adapting: getting ready to live safely with changes already here. We need both.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Năm 2015, thế giới đang trên đà nóng thêm gần 4 °C vào năm 2100. Nay còn dưới 3 °C. Vẫn cao, nhưng cùng làm đã có tác dụng.', 'In 2015 the world was heading for almost 4 °C of warming by 2100. Now it is below 3 °C. Still high, but working together has made a difference.') },
          { type: 'callout', kind: 'myth', text: q('Mọi chuyện trông vào việc trẻ em tắt đèn? Không đâu. Chọn nguồn điện, làm đường, xây nhà máy là việc của người lớn, công ty và nhà nước.', 'Is it all up to children switching off lights? No. Choosing power stations, roads and factories is a job for adults, companies and governments.') },
          { type: 'callout', kind: 'warning', text: q('Ngày nắng nóng, con tránh nắng từ 10 tới 16 giờ, uống nước đều. Ai bị lú lẫn, ngất hay co giật vì nóng thì gọi người lớn và 115 ngay.', 'On very hot days, stay out of the sun from 10:00 to 16:00 and drink water often. If heat makes someone confused, faint or have a fit, get an adult and call 115 at once.') },
          { type: 'check', question: mc('b8cc-c2', 'explain',
            q('Trứng sâu nở theo độ ấm. Một loài chim di cư lại canh theo độ dài của ngày để bay về đẻ. Mùa xuân nay ấm sớm hơn xưa. Chim con dễ gặp chuyện gì?', 'Caterpillar eggs hatch by warmth. A migrating bird uses day length to time its return and nesting. Spring now warms earlier than it used to. What may happen to the chicks?'), [
              [q('Chim con đói, vì lúc nở ra thì sâu đã vãn', 'They go hungry, as few caterpillars are left by then'), q('Sâu đổi lịch theo độ ấm. Độ dài của ngày thì không đổi, nên chim về theo lịch cũ.', 'Caterpillars shift with the warmth. Day length does not change, so the birds keep the old date.'), true],
              [q('Chim con nở trước cả sâu nên phải chờ mồi', 'They hatch before the caterpillars and must wait'), q('Con xem lại bên nào đổi lịch khi trời ấm sớm, chim hay sâu.', 'Look again at who shifts when it warms early: the birds or the caterpillars?')],
              [q('Chim con no hơn, vì mùa xuân ấm có sâu suốt', 'They eat better, as a warm spring has endless caterpillars'), q('Sâu lớn lên rồi hoá bướm. Có phải lúc nào trên cây cũng nhiều sâu không?', 'Caterpillars grow up and turn into moths. Are there always plenty on the trees?')],
              [q('Không sao cả, vì chim và sâu cùng đổi lịch', 'Nothing, as birds and caterpillars shift together'), q('Mỗi loài canh giờ bằng một thứ khác nhau. Trời ấm sớm có làm ngày dài ra sớm không?', 'Each uses a different signal. Does early warmth make the days longer sooner?')]
            ], q('Các nhà khoa học gặp chuyện này ở một loài chim đớp ruồi tại Hà Lan. Nơi sâu rộ quá sớm, số chim đã giảm khoảng 90 phần trăm. Loài nào đổi lịch được thì đỡ hơn.', 'Scientists saw this with pied flycatchers in the Netherlands. Where caterpillars peaked too early, bird numbers fell by about 90 per cent. Species that can shift their timing cope better.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: một tờ lịch, một đường đi lên, tua bin gió và cái ô che.', 'Four pictures: one calendar page, a rising line, a wind turbine and an umbrella.') },
        keyPoints: [
          { svg: figWeather, alt: altWeather, text: q('Thời tiết là vài ngày. Khí hậu là nhiều chục năm.', 'Weather is days. Climate is decades.') },
          { svg: figWarm, alt: altWarm, text: q('Trái Đất đã ấm thêm hơn 1 °C, vẫn có ngày rét.', 'Earth has warmed over 1 °C, yet cold days still come.') },
          { svg: figGas, alt: altGas, text: q('Con người thải thêm khí giữ nhiệt là nguyên nhân chính.', 'The main cause is heat-trapping gas from people.') },
          { svg: figCut, alt: altCut, text: q('Giảm phát thải để bớt nóng thêm về sau.', 'Cut emissions to limit further warming.') },
          { svg: figCope, alt: altCope, text: q('Thích ứng để sống an toàn với thay đổi đã tới.', 'Adapt to live safely with changes already here.') }
        ],
        links: [
          { lesson: 'b8-environment', note: q('Bài đó nói con người làm môi trường thay đổi ra sao. Bài này xem kĩ một thay đổi lớn là khí hậu.', 'That lesson showed how people change the environment. This one looks closely at one big change: the climate.') },
          { lesson: 'p8-heat-transfer', note: q('Ở bài đó con đã gặp hiệu ứng nhà kính. Bài này cho con xem dấu vết của nó trong số đo thật.', 'You met the greenhouse effect there. Here you see its traces in real measurements.') },
          { lesson: 'b8-ecological-factors', note: q('Mỗi loài chỉ sống tốt trong một khoảng nhiệt độ. Vì thế khí hậu ấm lên chạm tới rất nhiều loài.', 'Each species lives well only within a range of temperatures. That is why a warming climate touches so many of them.') }
        ]
      },
      practice: {
        questions: [
          mc('b8cc-p1', 'connect',
            q('Hình vẽ nhiệt độ thật của Trái Đất từng năm (NASA). Một bài đăng muốn người xem tin là Trái Đất đang lạnh đi. Nhớ lại cách đọc biểu đồ đoạn thẳng ở lớp 7: bài ấy sẽ chỉ cắt đoạn nào ra khoe?', 'The graph shows Earth’s real temperature year by year (NASA). A post wants viewers to believe the Earth is cooling. Recall line graphs from grade 7: which piece would it cut out to show?'), [
              [q('Đoạn A, 1976–1990', 'Piece A, 1976–1990'), q('Con so điểm đầu với điểm cuối của đoạn này xem đường đi lên hay đi xuống.', 'Compare the first and last points of this piece. Does the line go up or down?')],
              [q('Đoạn B, 1992–2002', 'Piece B, 1992–2002'), q('Đoạn này có chỗ gập xuống, nhưng nhìn hai đầu thì sao?', 'It dips in places, but what about its two ends?')],
              [q('Đoạn C, 2008–2015', 'Piece C, 2008–2015'), q('Người muốn lừa cần một đoạn đi xuống. Đoạn này có như thế không?', 'To mislead, the post needs a falling piece. Is this one falling?')],
              [q('Đoạn D, 2016–2022', 'Piece D, 2016–2022'), q('Đoạn này bắt đầu ở một đỉnh cao và kết thúc ở chỗ thấp hơn, nên trông như đang lạnh đi.', 'It starts at a high peak and ends lower, so it looks like cooling.'), true]
            ], q('Số trong bài đăng vẫn thật, chỉ là đã chọn khéo. Gặp một biểu đồ ngắn, con hỏi ngay: trước đó và sau đó thì sao?', 'The numbers in such a post are real, just cleverly picked. When you meet a short graph, ask what came before and after.'),
            { svg: figYears, alt: q('Đường nhiệt độ từ năm 1970 tới 2025, lên xuống từng năm. Bốn đoạn được đánh dấu A, B, C, D.', 'Temperature line from 1970 to 2025, going up and down from year to year. Four pieces are marked A, B, C and D.') }),
          {
            id: 'b8cc-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một tháng có 30 ngày. Một ngày rét chỉ 5 °C, còn 29 ngày kia trung bình 20 °C. Trung bình nhiều năm của tháng ấy là 18,3 °C. Tháng này ấm hơn mức đó bao nhiêu độ?', 'Suppose a month has 30 days. One cold day is only 5 °C, and the other 29 days average 20 °C. The long-term average for that month is 18.3 °C. By how many degrees is this month warmer?'),
            answer: 1.2, tolerance: 0.01, unit: q('°C', '°C'),
            wrongFeedback: q('Con tính trung bình của cả 30 ngày trước, nhớ là 20 °C được tính 29 lần. Rồi mới so với trung bình nhiều năm.', 'First find the average of all 30 days, counting 20 °C 29 times. Then compare with the long-term average.'),
            explain: q('Cả tháng trung bình (29 × 20 + 5) : 30 = 19,5 °C, hơn 18,3 °C là 1,2 °C. Ngày rét kéo trung bình xuống chỉ nửa độ. Dĩ nhiên một tháng cũng chưa phải khí hậu.', 'The month averages (29 × 20 + 5) : 30 = 19.5 °C, which is 1.2 °C above 18.3 °C. The cold day pulled the average down by only half a degree. Of course, one month is not climate either.')
          },
          mc('b8cc-p3', 'find-error',
            q('Tuấn viết: “Trái Đất nóng lên là vì Mặt Trời chiếu mạnh hơn.” Nếu thế thì mọi lớp không khí, dưới thấp và trên cao, đều phải ấm lên. Số đo nào cho thấy Tuấn sai?', 'Tuan writes: “The Earth is warming because the Sun shines more strongly.” If so, every layer of air, low and high, should warm. Which measurement shows that Tuan is wrong?'), [
              [q('Nước trên mặt biển cũng đang ấm dần lên', 'Water at the sea surface is warming as well'), q('Nắng mạnh hơn cũng làm biển ấm lên. Số đo này đúng với cả hai cách giải thích.', 'Stronger sunlight would warm the sea too. This fits both explanations.')],
              [q('Mùa hè năm nào cũng nóng hơn mùa đông', 'Every year, summer is hotter than winter'), q('Mùa thì từ xưa đã vậy. Nó không cho biết vì sao mấy chục năm nay ấm lên.', 'Seasons have always done this. It does not tell why recent decades are warmer.')],
              [q('Không khí gần mặt đất ấm lên, trên cao lạnh đi', 'Air near the ground warms while air high up cools'), q('Khí giữ nhiệt ôm hơi ấm ở dưới thấp. Nắng mạnh lên thì không thể làm lớp trên cao lạnh đi.', 'Heat-trapping gas keeps warmth low down. Stronger sunlight could not make the high layer cooler.'), true],
              [q('Ban ngày có nắng thì ấm hơn ban đêm', 'Sunny days are warmer than nights'), q('Điều này chỉ nói Mặt Trời sưởi ấm mặt đất. Tuấn đang nói Mặt Trời mạnh dần lên cơ mà.', 'That only says the Sun warms the ground. Tuan claims that it is getting stronger.')]
            ], q('Mặt Trời sưởi ấm Trái Đất, phần ấy Tuấn đúng. Nhưng từ năm 1978 vệ tinh đo thẳng ánh nắng và không thấy nó mạnh dần lên.', 'The Sun does warm the Earth, so that part is true. But satellites have measured sunlight directly since 1978 and found no steady rise.')),
          mc('b8cc-p4', 'real-world',
            q('Trứng rùa biển nở ra con đực hay con cái là tuỳ cát mát hay nóng. Cát nóng thì nhiều con cái. Vài mùa nay cát ở một bãi ấp nóng dần, rùa con gần như toàn cái. Đội bảo vệ nên thử cách nào?', 'Whether a sea turtle egg gives a male or a female depends on how warm the sand is. Hot sand gives mostly females. At one hatchery the sand is getting hotter and nearly all hatchlings are female. What should the team try?'), [
              [q('Phủ bạt đen lên cát', 'Cover the sand with black sheeting'), q('Tấm màu đen phơi nắng thì nóng lên hay mát đi?', 'Does something black heat up or cool down in the sun?')],
              [q('Dựng mái lá che nắng', 'Put up a palm-leaf shade'), q('Cát bớt nắng thì mát hơn một chút, nên có thêm rùa đực.', 'Shaded sand is a little cooler, so more males hatch.'), true],
              [q('Vùi trứng nông hơn', 'Bury the eggs less deep'), q('Buổi trưa, cát trên mặt với cát sâu bên dưới, chỗ nào nóng hơn?', 'At noon, which is hotter: sand at the surface or deeper down?')],
              [q('Dồn trứng vào một hố', 'Put all the eggs in one pit'), q('Đổi cách xếp trứng có làm cát bớt nóng không?', 'Does rearranging the eggs make the sand any cooler?')]
            ], q('Một nghiên cứu năm 2018 thấy che lá cọ làm cát mát đi khoảng 0,6 °C. Cách này giúp từng bãi, còn muốn các bãi khác khỏi nóng thêm thì vẫn phải giảm phát thải.', 'A 2018 study found that palm-leaf shade cooled the sand by about 0.6 °C. It helps one beach at a time. To keep other beaches from heating further, emissions must still fall.')),
          mc('b8cc-p5', 'real-world',
            q('Giả sử dự báo nói nước mặn sẽ vào tới kênh nhà cô Sáu từ ngày 10 tháng Hai. Cô muốn gặt xong lúa trước ngày đó. Cô nên chọn cách gieo nào?', 'Suppose the forecast says salt water will reach Ms Sau’s canal from 10 February. She wants to finish the harvest before then. Which plan should she choose?'), [
              [q('Lúa 95 ngày, gieo ngày 25 tháng Mười', 'A 95-day rice, sown on 25 October'), q('Cộng 95 ngày thì gặt vào khoảng 28 tháng 1, còn dư gần hai tuần.', 'Add 95 days and the harvest is around 28 January, with nearly two weeks to spare.'), true],
              [q('Lúa 120 ngày, gieo ngày 20 tháng Mười', 'A 120-day rice, sown on 20 October'), q('Gieo sớm nhất thật, nhưng con cộng đủ 120 ngày xem tới hôm nào.', 'It is sown first, but add the full 120 days. What date do you reach?')],
              [q('Lúa 90 ngày, gieo ngày 25 tháng Mười một', 'A 90-day rice, sown on 25 November'), q('Giống này ngắn ngày nhất, nhưng gieo muộn. Con đếm tiếp qua tháng 12 và tháng 1 xem.', 'This rice is the quickest, but it is sown late. Count on through December and January.')],
              [q('Lúa 120 ngày, gieo ngày 1 tháng Mười một', 'A 120-day rice, sown on 1 November'), q('Lúa chín chậm mà lại gieo sang tháng 11. Con đếm xem có kịp không.', 'It ripens slowly and is sown in November. Count to see if it makes it.')]
            ], q('Phải tính cả ngày gieo lẫn số ngày lúa chín. Ngoài đời, các tỉnh ven biển Đồng bằng sông Cửu Long cũng được khuyên gieo sớm trong tháng 10 để né mặn. Lịch thật thì theo cán bộ nông nghiệp ở địa phương.', 'Both the sowing date and the days to ripen matter. In real life, coastal parts of the Mekong Delta are also advised to sow early, in October, to avoid the salt. Local farm officers set the actual dates.'),
            { svg: figTide, alt: q('Dải lịch từ tháng 10 tới tháng 3. Một vạch đỏ đánh dấu ngày nước mặn tới, trong tháng 2.', 'A strip of months from October to March. A red line marks the day the salt water arrives, in February.') }),
          mc('b8cc-p6', 'what-if',
            q('Giả sử từ năm sau, mỗi năm cả thế giới thải CO₂ đúng bằng năm nay, không hơn không kém. Biển và cây vẫn chỉ hút được chừng một nửa số đó. Lượng CO₂ trong không khí sẽ thế nào?', 'Suppose that from next year the world gives off exactly as much CO₂ each year as this year. Seas and plants still take in only about half of it. What happens to the CO₂ in the air?'), [
              [q('Đứng yên, vì lượng thải không tăng nữa', 'It stays level, as emissions no longer grow'), q('Lượng thải mỗi năm thì đứng yên. Nhưng phần chưa ai hút hết thì đi đâu?', 'Yearly emissions are level. But where does the part that nobody takes in go?')],
              [q('Giảm dần, vì biển và cây hút bớt đi', 'It slowly falls, as seas and plants take it in'), q('Con so hai số: mỗi năm thêm vào bao nhiêu, hút ra bao nhiêu.', 'Compare two amounts: how much goes in each year and how much is taken out.')],
              [q('Vẫn tăng, vì phần còn thừa cứ dồn thêm', 'It keeps rising, as the leftover part piles up'), q('Giống một bồn nước: vòi chảy vào nhanh hơn lỗ thoát thì nước vẫn dâng.', 'Think of a bath: if the tap runs faster than the drain, the water still rises.'), true],
              [q('Tăng nửa năm đầu, rồi về lại như cũ', 'It rises for half a year, then goes back'), q('Sang năm lại thải thêm một lượng y như thế. Con thử cộng dồn hai, ba năm xem.', 'Next year the same amount is added again. Try adding up two or three years.')]
            ], q('Vì vậy chỉ “không thải thêm” là chưa đủ. Muốn CO₂ thôi tăng, lượng thải phải giảm xuống tới mức biển và cây hút kịp.', 'So “no increase” is not enough. For CO₂ to stop rising, emissions must fall to what seas and plants can take in.'))
        ]
      },
      apply: {
        intro: q('Con sẽ đặt tít cho báo tường, xử lí một chiếc điều hoà cũ và trả lời một người đang nản. Việc nhỏ của con có ích, còn việc lớn thì người lớn phải cùng lo.', 'You will write a headline, deal with an old air conditioner and answer someone who has lost heart. Your small part is useful, and adults must take care of the big part.'),
        mission: q('Cùng bố mẹ lập kế hoạch cho ngày nắng nóng: chỗ nào trong nhà mát nhất, giờ nào không ra ngoài, và ai sẽ gọi điện hỏi thăm ông bà hay cô bác lớn tuổi.', 'With your parents, make a plan for very hot days: the coolest spot at home, the hours to stay in, and who will phone grandparents or older neighbours to see how they are.'),
        questions: [
          mc('b8cc-a1', 'real-world',
            q('Hè này, xã con có một đợt nóng kỉ lục. Lớp làm báo tường và cần một cái tít trung thực, đúng với điều khoa học biết. Con chọn tít nào?', 'This summer your commune has a record hot spell. Your class wall newspaper needs an honest headline that fits what science knows. Which do you choose?'), [
              [q('“Đợt nóng xã mình chứng minh Trái Đất đang nóng lên”', '“Our hot spell proves that the Earth is warming”'), q('Con nhớ lại anh Nam với buổi sáng rét. Đổi rét thành nóng thì cách nghĩ ấy có đúng hơn không?', 'Remember Nam and the cold morning. Does the same reasoning get better when cold becomes hot?')],
              [q('“Hè nào chẳng nóng, chuyện này không dính gì tới khí hậu”', '“Summers are always hot, so climate has nothing to do with it”'), q('Một đợt thì chưa biết chắc, nhưng gạt hẳn khí hậu ra cũng là nói quá.', 'We cannot be sure about one spell, but ruling climate out completely also says too much.')],
              [q('“Từ nay năm nào xã mình cũng sẽ phá kỉ lục nóng”', '“From now on our commune will break the heat record every year”'), q('Nhiệt độ từng năm vẫn lên xuống. Có gì cho biết chắc năm sau sẽ nóng hơn?', 'Yearly temperatures still go up and down. What tells us for certain that next year will be hotter?')],
              [q('“Một đợt thì chưa rõ, nhưng đợt nóng đang nhiều lên”', '“One spell cannot tell, but hot spells are getting more common”'), q('Tít này không nói quá về xã mình, mà vẫn nói đúng điều đã đo được qua nhiều chục năm.', 'It does not overclaim about one commune, yet it states what decades of data show.'), true]
            ], q('Theo IPCC, từ những năm 1950, đợt nóng nhiều hơn ở hầu hết các vùng đất liền, còn đợt rét thì ít đi. Muốn biết riêng một đợt có do khí hậu ấm lên hay không, phải có người nghiên cứu kĩ đợt ấy.', 'According to the IPCC, hot spells have become more frequent over most land since the 1950s, and cold spells less so. Whether warming played a part in one single spell takes a careful study.')),
          mc('b8cc-a2', 'real-world',
            q('Nhà con thay chiếc điều hoà cũ, trong máy vẫn còn gas. Cùng một kg, gas ấy giữ nhiệt gấp khoảng 2 000 lần CO₂. Con nên nhắc bố mẹ điều gì?', 'Your family is replacing an old air conditioner that still holds its gas. Kilogram for kilogram, this gas traps about 2,000 times as much heat as CO₂. What should you remind your parents to do?'), [
              [q('Gọi thợ rút gas vào bình rồi mới tháo máy', 'Have a technician draw the gas into a cylinder first'), q('Gas vào bình thì không bay ra trời, và có thể đem lọc dùng lại hoặc xử lí.', 'Gas in a cylinder does not escape, and it can be cleaned for reuse or treated.'), true],
              [q('Mở van ngoài ban công cho gas bay hết đi', 'Open the valve on the balcony and let the gas out'), q('Bay khỏi nhà mình rồi gas ở đâu? Con xem lại con số trong đề.', 'Once it has left your home, where is it? Look at the number in the question again.')],
              [q('Bán nguyên máy cho người mua đồng nát', 'Sell the whole unit to a scrap collector'), q('Nếu người mua đập máy lấy đồng thì gas bên trong sẽ ra sao?', 'If the buyer breaks it open for copper, what happens to the gas inside?')],
              [q('Cất máy ngoài sân, chờ gas tự hỏng dần', 'Leave it in the yard until the gas goes bad'), q('Máy cũ để ngoài mưa nắng thì gỉ. Ống bị thủng thì gas đi đâu?', 'An old unit rusts outdoors. If a pipe leaks, where does the gas go?')]
            ], q('Việc này chỉ thợ có đồ nghề mới làm, con và bố mẹ đừng tự tháo ống. Nhớ hỏi trước khi hẹn: “Thợ có máy thu hồi gas không?”', 'Only a technician with the right tools should do this. You and your parents must not open the pipes. Ask before booking: “Do you have a machine to recover the gas?”')),
          {
            id: 'b8cc-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ nhắn: “Hôm nay rét cắt da, nóng lên chỗ nào? Mà có nóng lên thật thì mình làm gì cũng vô ích.” Con viết vài câu trả lời chị cho nhẹ nhàng.', 'Your cousin texts: “It is bitterly cold today, so where is the warming? And if it is true, nothing we do matters.” Write a short, kind reply.'),
            points: [
              q('Một ngày rét là thời tiết. Số đo nhiều chục năm cho thấy Trái Đất ấm lên.', 'One cold day is weather. Decades of measurements show the Earth is warming.'),
              q('Vẫn có việc để làm: giảm phát thải để bớt nóng, thích ứng để an toàn.', 'Say there is still something to do: cut emissions to limit warming, and adapt to stay safe.'),
              q('Nêu một việc cụ thể làm cùng người lớn, không trách ai và không doạ ai.', 'Name one concrete thing to do with adults, without blaming or scaring anyone.')
            ],
            model: q('Rét thật chị ạ, em mặc hai áo. Nhưng hôm nay chỉ là thời tiết. Qua nhiều chục năm, Trái Đất đã ấm thêm hơn 1 °C. Mà không vô ích đâu: nhiều nước cùng làm nên mức nóng dự tính đã hạ xuống. Hè này chị em mình bàn với bố mẹ cách giữ nhà mát mà đỡ bật điều hoà nhé.', 'It really is cold, I am wearing two jumpers! But today is only weather. Over many decades the Earth has warmed by more than 1 °C. And it is not hopeless. Many countries have acted, and the expected warming has come down. This summer let us talk with our parents about keeping the house cool with less air conditioning.'),
            explain: q('Người đang nản thường cần một việc làm được hơn là một bài giảng. Con cũng không phải gánh chuyện này một mình.', 'Someone who has lost heart usually needs one doable thing more than a lecture. And you do not have to carry this alone.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8cc-r1', front: q('Thời tiết khác khí hậu thế nào?', 'How is weather different from climate?'), back: q('Thời tiết là chuyện vài ngày. Khí hậu là nếp thời tiết của một nơi, thường tính qua 30 năm.', 'Weather is a matter of days. Climate is the usual weather of a place, commonly worked out over 30 years.') },
          { id: 'b8cc-r2', front: q('Vì sao một ngày rét không bác bỏ được Trái Đất nóng lên?', 'Why can one cold day not disprove global warming?'), back: q('Nó chỉ là một ngày ở một nơi. Trung bình cả Trái Đất qua nhiều chục năm vẫn đi lên.', 'It is one day in one place. The average for the whole Earth over decades still goes up.') },
          { id: 'b8cc-r3', front: q('Nguyên nhân chính làm Trái Đất nóng lên là gì?', 'What is the main cause of the warming?'), back: q('Con người đốt than, dầu, khí đốt và phá rừng, làm không khí thêm khí giữ nhiệt như CO₂.', 'People burn coal, oil and gas and clear forests, which adds heat-trapping gases such as CO₂.') },
          { id: 'b8cc-r4', front: q('Lỗ thủng tầng ozone có phải nguyên nhân chính không?', 'Is the ozone hole the main cause?'), back: q('Không. Lỗ thủng ozone để lọt thêm tia UV. Đó là một chuyện khác.', 'No. The ozone hole lets more UV through. It is a different problem.') },
          { id: 'b8cc-r5', front: q('Giảm phát thải và thích ứng khác nhau ở đâu?', 'What is the difference between cutting emissions and adapting?'), back: q('Giảm phát thải là bớt khí giữ nhiệt để khỏi nóng thêm. Thích ứng là chuẩn bị để sống an toàn với thay đổi đã tới. Cần cả hai.', 'Cutting emissions means less heat-trapping gas, to limit warming. Adapting means getting ready to live safely with changes already here. We need both.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
