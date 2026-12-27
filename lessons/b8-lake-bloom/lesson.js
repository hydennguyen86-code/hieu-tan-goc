/* Lesson: b8-lake-bloom — Phú dưỡng: thừa chất dinh dưỡng, tảo nở hoa, thiếu oxygen, phục hồi hồ (KHTN 8, Chương VIII Bài 46, 47). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (chỗ nào chỉ đọc trích đoạn tìm kiếm thì ghi rõ):
 * - Phú dưỡng: thừa chất dinh dưỡng, tảo che nắng, vi khuẩn phân giải dùng hết oxygen, cá chết: NOAA National Ocean Service,
 *   https://oceanservice.noaa.gov/facts/eutrophication.html ; US EPA, The Effects: Environment, https://www.epa.gov/nutrientpollution/effects-environment .
 * - Nitrogen và phosphorus đến từ nước thải, phân bón, chất thải vật nuôi, nước mưa, xà phòng và chất tẩy rửa: US EPA, Sources and Solutions,
 *   https://www.epa.gov/nutrientpollution/sources-and-solutions ; việc làm ở nhà: https://www.epa.gov/nutrientpollution/what-you-can-do-your-home .
 * - Oxygen thấp nhất trước lúc trời sáng; diệt hết cây một lúc thì xác bị phân giải làm cạn oxygen; cá to chết trước khi thiếu oxygen, cá nhỏ chết trước,
 *   bơi xoay vòng, nước trông bình thường khi ngộ độc thuốc trừ sâu; dải cỏ ven bờ; máy sục: New Mexico State University, W-105, https://pubs.nmsu.edu/_w/W105/ .
 *   Cá ngoi đớp khí lúc mặt trời mọc, thức ăn thừa và trời nhiều mây làm thiếu oxygen; mỗi ngày chết vài con, có vết loét thường do nước không hợp:
 *   Mississippi State University Extension, https://extension.msstate.edu/natural-resources/fisheries/pond-and-lake-management/fish-kills .
 * - Nhìn không biết nước có độc tố, phải xét nghiệm; không bơi, không chạm váng kể cả váng trên bờ; giữ vật nuôi tránh xa, lỡ xuống thì xả nước sạch;
 *   nấu chín không làm mất độc tố trong cá: US CDC, https://www.cdc.gov/harmful-algal-blooms/about/how-to-recognize-a-harmful-algal-bloom.html và
 *   https://www.cdc.gov/harmful-algal-blooms/prevention/index.html . Vi khuẩn lam sinh độc tố: US EPA,
 *   https://www.epa.gov/habs/learn-about-harmful-algae-cyanobacteria-and-cyanotoxins ; WHO, Toxic cyanobacteria in water, bản 2 (trích đoạn).
 * - Sục khí, vớt váng, thuốc diệt tảo: US EPA, https://www.epa.gov/habs/control-measures-cyanobacterial-habs-surface-water .
 * - Bùn đáy nhả phosphorus dù nguồn bên ngoài đã ít: Minnesota Pollution Control Agency, wq-s1-98 (8/2020),
 *   https://www.pca.state.mn.us/sites/default/files/wq-s1-98.pdf ; có hồ mất hàng chục năm: PMC6084181 (trích đoạn).
 * - Hồ Washington: hết nước thải năm 1968; nhìn sâu 30 inch (0,76 m) năm 1964, 10 foot (3 m) năm 1968, sau đó 17 tới 20 foot (5,2 tới 6,1 m): King County,
 *   https://kingcounty.gov/en/dept/dnrp/nature-recreation/environment-ecology-conservation/watersheds/lakes/lake-washington/lake-washington-story .
 * - Hồ Thạc Gián, Đà Nẵng, 6/2019: Sở Tài nguyên và Môi trường nói nước thiếu oxygen, tảo dùng oxygen ban đêm, cửa phai hỏng làm nước thải chảy vào:
 *   VietnamPlus (TTXVN) 2019-06-16, https://www.vietnamplus.vn/da-nang-ca-chet-hang-loat-o-ho-thac-gian-la-do-thieu-oxy-post575132.vnp .
 * Hình vẽ để hiểu, không theo tỉ lệ (trừ hình hồ Washington). Số đo trong câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155', BROWN = '#7c2d12', CLEAR = '#bfe3f7', BLOOM = '#8fcf6a';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|mg|kg|m|giờ)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill) { return lab(x, y, s, s, fill); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }

  /* Things seen in a lake cut open from the side. */
  function pool(x, y, w, h, fill) { return '<path class="water" d="M' + x + ',' + y + ' H' + (x + w) + ' Q' + (x + w - 4) + ',' + (y + h) + ' ' + (x + w - 34) + ',' + (y + h) + ' H' + (x + 34) + ' Q' + (x + 4) + ',' + (y + h) + ' ' + x + ',' + y + ' Z" fill="' + fill + '" stroke="#92400e" stroke-width="4"/>'; }
  function spread(x, y, w, h, n, draw) { var s = ''; for (var i = 1; i <= n; i++) s += draw(n1(x + w * ((i * 0.7549) % 1)), n1(y + h * ((i * 0.5698) % 1)), i); return s; }
  function algae(x, y, w, h, n) { return spread(x, y, w, h, n, function (a, b, i) { return '<circle class="alga" cx="' + a + '" cy="' + b + '" r="' + (3 + i % 3) + '" fill="#15803d"/>'; }); }
  function dead(x, y, w, h, n) { return spread(x, y, w, h, n, function (a, b, i) { return '<circle class="dead" cx="' + a + '" cy="' + b + '" r="' + (3 + i % 2) + '" fill="#a16207"/>'; }); }
  function bugs(x, y, w, h, n) { return spread(x, y, w, h, n, function (a, b, i) { return '<rect class="bug" x="' + a + '" y="' + b + '" width="13" height="7" rx="3.5" fill="#f472b6" stroke="#9d174d" stroke-width="1.5" transform="rotate(' + (i * 47 % 90 - 45) + ' ' + a + ' ' + b + ')"/>'; }); }
  function weed(x, y, ok) { return ok ? path('M' + x + ',' + y + ' q-9,-14 0,-28 q9,-14 0,-28 M' + (x + 12) + ',' + y + ' q9,-12 0,-24 q-7,-10 2,-20', '#16a34a', 5) : path('M' + x + ',' + y + ' q-4,-18 -20,-16 M' + (x + 12) + ',' + y + ' q2,-16 18,-12', '#a16207', 5); }
  /** A fish at (x, y): 'swim', 'gulp' (mouth up at the surface) or 'dead' (belly up). */
  function fish(x, y, how, k) {
    var t = how === 'gulp' ? 'rotate(-58)' : how === 'dead' ? 'rotate(180)' : 'rotate(0)', c = how === 'dead' ? '#cbd5e1' : '#fb923c';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ') ' + t + '"><path d="M-14,0 L-30,-11 L-30,11 Z" fill="' + c + '" stroke="' + LINE + '" stroke-width="2"/><ellipse cx="2" cy="0" rx="20" ry="11" fill="' + c + '" stroke="' + LINE + '" stroke-width="2"/>' +
      (how === 'dead' ? path('M9,-6 l6,6 M15,-6 l-6,6', INK, 2) : '<circle cx="12" cy="-3" r="2.5" fill="' + INK + '"/>') + '</g>';
  }
  function sun(x, y) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += 'M' + n1(x + 23 * Math.cos(a)) + ',' + n1(y + 23 * Math.sin(a)) + ' L' + n1(x + 31 * Math.cos(a)) + ',' + n1(y + 31 * Math.sin(a)) + ' '; } return path(s, '#d97706', 4) + '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>'; }
  function moon(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 18) + ' Q' + (x - 22) + ',' + (y - 14) + ' ' + (x - 18) + ',' + (y + 6) + ' Q' + (x - 8) + ',' + (y + 24) + ' ' + (x + 14) + ',' + (y + 12) + ' Q' + (x - 10) + ',' + (y + 6) + ' ' + (x + 6) + ',' + (y - 18) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="2"/>'; }
  function dose(x, y, s) { return '<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (s === 'N' ? '#dbeafe' : '#ffedd5') + '" stroke="' + (s === 'N' ? BLUE : '#c2410c') + '" stroke-width="2.5"/>' + same(x, y + 8, s, s === 'N' ? BLUE : '#9a3412'); }
  function pipe(x, y, flow) { return (flow ? path('M' + (x + 44) + ',' + (y + 12) + ' q16,2 18,34', '#a16207', 10) : '') + '<rect x="' + (x - 14) + '" y="' + y + '" width="58" height="24" rx="3" fill="#94a3b8" stroke="' + LINE + '" stroke-width="2.5"/><ellipse cx="' + (x + 44) + '" cy="' + (y + 12) + '" rx="6" ry="12" fill="#475569" stroke="' + LINE + '" stroke-width="2.5"/>'; }
  function cloud(x, y) { return path('M' + (x - 12) + ',' + (y + 24) + ' l-7,16 M' + (x + 8) + ',' + (y + 24) + ' l-7,16 M' + (x + 28) + ',' + (y + 24) + ' l-7,16', '#2563eb', 3.5) + '<path d="M' + (x - 26) + ',' + (y + 16) + ' Q' + (x - 36) + ',' + (y - 6) + ' ' + (x - 10) + ',' + (y - 6) + ' Q' + (x + 6) + ',' + (y - 28) + ' ' + (x + 24) + ',' + (y - 6) + ' Q' + (x + 48) + ',' + (y - 4) + ' ' + (x + 38) + ',' + (y + 16) + ' Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>'; }

  /* Hook: just before sunrise. */
  var figHook = card('<rect x="0" y="0" width="400" height="92" rx="16" fill="#c7d2fe"/>' + moon(350, 38) + pool(20, 84, 360, 118, BLOOM) + algae(56, 96, 290, 86, 60) +
    fish(90, 100, 'gulp') + fish(160, 98, 'dead') + fish(236, 100, 'gulp') + fish(306, 98, 'dead', 1.15) + lab(200, 230, 'hồ lúc 5 giờ sáng', 'the lake at 5 a.m.'), 262);

  /* The chain. */
  var figFeed = card(pipe(26, 30, true) + cloud(320, 38) + pool(30, 84, 340, 104, CLEAR) + dose(118, 122, 'N') + dose(172, 148, 'P') + dose(236, 118, 'P') + dose(290, 146, 'N') + lab(86, 214, 'nước thải', 'waste water') + lab(300, 214, 'mưa cuốn phân', 'rain, fertiliser'), 248);
  var figGrow = card(pool(16, 40, 164, 110, CLEAR) + algae(48, 60, 100, 60, 5) + S.arrow(186, 92, 214, 92, LINE) + pool(220, 40, 164, 110, BLOOM) + algae(250, 52, 106, 82, 48) + lab(98, 180, 'ít tảo', 'few algae') + lab(302, 180, 'tảo nở hoa', 'algal bloom', GREEN), 214);
  var figShade = card(sun(200, 38) + path('M150,64 L132,92 M200,76 V94 M250,64 L268,92', '#d97706', 4) + pool(24, 90, 352, 122, '#5b8f6a') + algae(56, 98, 290, 26, 56) + weed(120, 206, false) + weed(200, 208, false) + weed(280, 206, false) + lab(200, 238, 'rong dưới đáy tàn dần', 'plants below wither', BROWN), 272);
  var figRot = card(pool(24, 24, 352, 160, '#b9c98a') + dead(60, 44, 280, 70, 22) + dead(64, 138, 270, 36, 40) + bugs(74, 136, 250, 34, 20) + path('M136,184 V200 M262,184 V200', LINE, 2) + lab(112, 220, 'xác tảo', 'dead algae', '#854d0e') + lab(284, 220, 'vi khuẩn', 'bacteria', '#9d174d'), 254);
  var figNight = card('<rect x="8" y="8" width="188" height="196" rx="12" fill="#fef9c3"/><rect x="204" y="8" width="188" height="196" rx="12" fill="#c7d2fe"/>' + sun(48, 48) + moon(350, 46) + pool(20, 108, 164, 84, BLOOM) + algae(52, 122, 96, 54, 26) + pool(216, 108, 164, 84, BLOOM) + algae(248, 122, 96, 54, 26) +
    S.arrow(136, 140, 136, 78, BLUE) + S.arrow(264, 78, 264, 140, BLUE) + same(136, 56, 'O₂', BLUE) + same(264, 56, 'O₂', BLUE) + lab(102, 234, 'ban ngày', 'by day') + lab(298, 234, 'ban đêm', 'at night'), 266);

  /* Where the nutrients come from, and what brings a lake back. */
  function box(x, y, art, vi, en) { return '<rect x="' + x + '" y="' + y + '" width="184" height="138" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 98, vi, en); }
  function bag(x, y) { return '<path d="M' + (x - 24) + ',' + (y - 28) + ' H' + (x + 24) + ' L' + (x + 28) + ',' + (y + 28) + ' H' + (x - 28) + ' Z" fill="#fde68a" stroke="#92400e" stroke-width="3"/>' + path('M' + (x - 12) + ',' + (y + 12) + ' q12,-34 24,-24 q-4,24 -24,24', '#16a34a', 4); }
  function bottle(x, y) { return '<path d="M' + (x - 9) + ',' + (y - 28) + ' H' + (x + 9) + ' V' + (y - 14) + ' L' + (x + 21) + ',' + (y - 2) + ' V' + (y + 28) + ' H' + (x - 21) + ' V' + (y - 2) + ' L' + (x - 9) + ',' + (y - 14) + ' Z" fill="#a5f3fc" stroke="#0e7490" stroke-width="3"/><circle cx="' + (x + 38) + '" cy="' + (y - 14) + '" r="8" fill="#ffffff" stroke="#0e7490" stroke-width="2"/><circle cx="' + (x + 50) + '" cy="' + (y + 6) + '" r="6" fill="#ffffff" stroke="#0e7490" stroke-width="2"/>'; }
  function pellets(x, y) { return fish(x - 20, y + 12, 'swim', 1.1) + spread(x + 14, y - 28, 46, 52, 12, function (a, b) { return '<circle cx="' + a + '" cy="' + b + '" r="4" fill="#92400e"/>'; }); }
  var figSources = card(box(10, 10, pipe(74, 34, true), 'nước thải', 'waste water') + box(206, 10, bag(298, 54), 'phân bón', 'fertiliser') + box(10, 158, pellets(96, 200), 'thức ăn thừa', 'extra fish feed') + box(206, 158, bottle(290, 202), 'chất tẩy rửa', 'detergent'), 306);
  var figCut = card('<rect x="24" y="34" width="112" height="74" rx="6" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/><circle cx="56" cy="72" r="18" fill="#a16207" stroke="' + LINE + '" stroke-width="2.5"/><circle cx="104" cy="72" r="18" fill="' + CLEAR + '" stroke="' + LINE + '" stroke-width="2.5"/>' + S.arrow(144, 72, 186, 72, BLUE) + pool(196, 62, 188, 96, CLEAR) + weed(262, 154, true) + weed(312, 154, true) + fish(290, 86, 'swim', 0.9) +
    path('M206,52 q-6,-16 0,-28 M216,52 q8,-14 2,-30 M228,52 q-4,-14 4,-26', '#16a34a', 5) + lab(84, 146, 'trạm xử lí', 'treatment') + lab(290, 188, 'nước vào sạch', 'cleaner inflow'), 222);
  /* Lake Washington: how deep a white disc could still be seen, 40 px for each metre. */
  function depth(x, m) { var y = 40 + 40 * m; return path('M' + x + ',16 V' + n1(y), LINE, 2.5) + '<ellipse class="disc" cx="' + x + '" cy="' + n1(y) + '" rx="24" ry="7" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>'; }
  var figWash = card('<rect x="20" y="40" width="360" height="250" fill="#7dd3fc"/><rect x="20" y="40" width="120" height="250" fill="' + BLOOM + '"/>' + path('M20,40 H380', BLUE, 3) + depth(80, 0.76) + depth(200, 3) + depth(320, 5.5) + same(80, 128, '1964') + same(200, 218, '1968') + lab(80, 320, '0,8 m', '0.8 m') + same(200, 320, '3 m') + lab(320, 320, '5 tới 6 m', '5 to 6 m') + lab(262, 120, 'về sau', 'later'), 350);
  var figSafe = card(pool(20, 104, 360, 84, BLOOM) + algae(54, 112, 292, 30, 60) + '<rect x="94" y="78" width="8" height="42" fill="#92400e"/><rect x="50" y="14" width="96" height="66" rx="8" fill="#ffffff" stroke="' + RED + '" stroke-width="4"/>' + '<circle cx="78" cy="38" r="7" fill="' + INK + '"/>' + path('M86,48 l20,-6 l14,12', INK, 5) + path('M62,66 q8,-8 16,0 q8,8 16,0 q8,-8 16,0 q8,8 16,0', BLUE, 3) + path('M60,72 L136,22', RED, 5) +
    '<rect x="262" y="40" width="34" height="52" rx="4" fill="#dcfce7" stroke="' + LINE + '" stroke-width="3"/><rect x="258" y="30" width="42" height="12" rx="3" fill="#64748b" stroke="' + LINE + '" stroke-width="2"/><circle cx="272" cy="66" r="4" fill="#15803d"/><circle cx="286" cy="76" r="4" fill="#15803d"/>' + lab(200, 216, 'mẫu nước đem xét nghiệm', 'water sample for testing'), 248);
  function cell(x, y, art, vi, en) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en); }
  var figSummary = card(cell(10, 10, pool(30, 26, 144, 56, CLEAR) + dose(76, 52, 'N') + dose(128, 52, 'P'), 'thừa N và P', 'extra N and P') + cell(206, 10, pool(226, 26, 144, 56, BLOOM) + algae(256, 34, 86, 38, 26), 'tảo nở hoa', 'algal bloom', GREEN) +
    cell(10, 152, pool(30, 168, 144, 56, '#b9c98a') + dead(62, 194, 84, 22, 14) + bugs(64, 188, 78, 22, 8), 'vi khuẩn', 'bacteria') + cell(206, 152, pool(226, 176, 144, 50, BLOOM) + fish(272, 184, 'gulp', 0.8) + fish(326, 184, 'dead', 0.8), 'thiếu oxygen', 'low oxygen'), 296);

  /* p1: three closed jars kept in the dark. */
  function jar(x, inner) { return '<rect x="' + (x - 44) + '" y="28" width="88" height="120" rx="10" fill="' + CLEAR + '" stroke="' + LINE + '" stroke-width="3"/><rect x="' + (x - 48) + '" y="16" width="96" height="16" rx="4" fill="#64748b" stroke="' + LINE + '" stroke-width="2"/>' + inner; }
  var figJars = card(jar(72, bugs(42, 60, 48, 60, 4)) + jar(200, dead(166, 108, 66, 32, 26) + bugs(168, 98, 50, 38, 9)) + jar(328, dead(294, 108, 66, 32, 26)) + same(72, 180, 'A') + same(200, 180, 'B') + same(328, 180, 'C') +
    lab(72, 214, '7,5', '7.5', BLUE) + same(200, 214, '1', BLUE) + lab(328, 214, '7,8', '7.8', BLUE), 250);
  /* p5: two streams meet, then run into the lake. */
  function spot(x, y) { return '<circle class="spot" cx="' + x + '" cy="' + y + '" r="8" fill="#ffffff" stroke="' + RED + '" stroke-width="4"/>'; }
  var figMap = card(path('M70,16 Q90,110 200,166 M330,16 Q312,110 200,166', '#60a5fa', 16) + path('M200,166 V272', '#60a5fa', 20) + '<ellipse cx="200" cy="306" rx="120" ry="38" fill="' + BLOOM + '" stroke="#92400e" stroke-width="3"/>' +
    spot(100, 85) + spot(322, 43) + spot(259, 129) + spot(200, 218) + S.arrow(112, 26, 124, 60, '#64748b', 4) + S.arrow(288, 26, 276, 60, '#64748b', 4) +
    same(46, 128, 'A') + lab(46, 156, '0,05', '0.05', RED) + same(364, 40, 'B') + lab(364, 68, '0,06', '0.06', RED) + same(318, 146, 'C') + lab(318, 174, '0,45', '0.45', RED) + same(142, 206, 'D') + lab(142, 234, '0,25', '0.25', RED) + lab(200, 308, 'hồ', 'lake'), 356);

  var altFeed = q('Hồ trong. Nước thải từ cống và nước mưa cuốn phân bón mang nitrogen (N) và phosphorus (P) xuống hồ.', 'A clear lake. Waste water from a pipe and rain carrying fertiliser bring nitrogen (N) and phosphorus (P) into it.');
  var altGrow = q('Bên trái là hồ trong có vài chấm tảo. Bên phải là hồ xanh đặc tảo.', 'On the left, a clear lake with a few algae. On the right, a lake thick and green with algae.');
  var altRot = q('Xác tảo nâu chìm xuống đáy hồ. Nhiều vi khuẩn màu hồng bám quanh.', 'Brown dead algae sink to the lake bed. Many pink bacteria gather around them.');
  var altNight = q('Ban ngày, oxygen từ tảo đi ra nước và không khí. Ban đêm, tảo lấy oxygen vào.', 'By day, oxygen comes out of the algae. At night, the algae take oxygen in.');
  var altCut = q('Nước thải đi qua trạm xử lí rồi mới vào hồ. Bờ hồ có dải cỏ, nước trong, rong và cá sống khoẻ.', 'Waste water goes through a treatment plant before the lake. The shore has a grass strip; the water is clear, with healthy plants and fish.');
  var altSafe = q('Hồ có váng xanh, trên bờ cắm biển cấm bơi. Bên cạnh là lọ mẫu nước để xét nghiệm.', 'A lake with green scum and a no-swimming sign on the shore. Beside it, a jar of water for testing.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-lake-bloom',
    version: 1,
    minutes: 30,
    summary: q('Vì sao hồ thừa chất dinh dưỡng lại hoá xanh, cá chết ngạt, và làm gì để hồ trong trở lại?', 'Why does a lake with too many nutrients turn green and suffocate its fish, and what brings it back?'),
    terms: [q('phú dưỡng', 'eutrophication'), q('chất dinh dưỡng', 'nutrients'), q('tảo nở hoa', 'algal bloom'), q('vi khuẩn lam', 'cyanobacteria, blue-green algae'), q('oxygen hoà tan', 'dissolved oxygen'), q('phân giải', 'decomposition'), q('độc tố', 'toxin')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hải Hoá Học', verified: '2026-12-26', title: q('Hiện tượng phú dưỡng', 'Eutrophication, a short lesson (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hlwxFWTYF6U' },
      { kind: 'video', lang: 'vi', source: 'Hiền Như Đỗ', verified: '2026-12-26', title: q('Thế nào là phú dưỡng hoá?', 'What is eutrophication? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ICTif2qwTh4' },
      { kind: 'video', lang: 'en', source: 'usoceangov', verified: '2026-12-26', title: q('Phú dưỡng là gì? (tiếng Anh, 1 phút)', 'What is eutrophication?'), url: 'https://www.youtube.com/watch?v=92TFJTtuq6k' }
    ],
    steps: {
      hook: {
        scenario: q('Cả tháng nay hồ gần nhà An xanh lè. Chiều qua nắng to, cá vẫn bơi khoẻ. Vậy mà 5 giờ sáng nay, nhiều con ngoi lên há miệng, nhiều con đã nổi trắng bụng.', 'The lake near An’s home has been bright green for a month. Yesterday was sunny and the fish swam well. But at 5 this morning many are gaping at the surface and many float belly up.'),
        prompt: q('Con đoán xem, cá chết nhiều khả năng nhất là vì sao?', 'What is the most likely reason the fish died?'),
        figure: { svg: figHook, alt: q('Hồ nước xanh lúc trời chưa sáng. Hai con cá ngoi miệng lên mặt nước, hai con nổi ngửa bụng.', 'A green lake before sunrise. Two fish hold their mouths at the surface and two float belly up.') },
        options: [
          { text: q('Nước xanh tức là nước có chất độc', 'Green water means poisoned water') },
          { text: q('Trong nước gần như hết oxygen', 'The water has almost no oxygen left') },
          { text: q('Tảo ăn hết thức ăn nên cá bị đói', 'The algae ate the food, so the fish starved') }
        ],
        answer: 1,
        reveal: q('Cá chết hàng loạt ở hồ xanh thường là do ngạt. Lạ ở chỗ tảo cũng quang hợp và nhả oxygen như cây. Hồ đầy tảo sao lại thiếu oxygen? Và thứ gì đã nuôi nhiều tảo đến thế?', 'Mass fish deaths in green lakes are usually suffocation. The odd thing is that algae make oxygen, just as plants do. So how can a lake full of algae run out? And what fed so many algae?')
      },
      explore: {
        intro: q('Hai trò này cho con thử làm người canh hồ. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'In these two games you look after a lake. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-lake-bloom/lake-watch',
        tasks: [
          { id: 'b8lb-t1', auto: true, text: q('Mở Hồ thay đổi ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How the lake changes. Get 4 cases right on the first guess.') },
          { id: 'b8lb-t2', auto: true, text: q('Mở Thức ăn của tảo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Food for algae. Get 4 cases right on the first guess.') },
          { id: 'b8lb-t3', auto: false, text: q('Con nhớ lại một ao hay hồ từng thấy. Nước trong hay xanh? Nước từ đâu chảy vào đó? Nghĩ xong thì đánh dấu.', 'Think of a pond or lake you have seen. Was it clear or green? Where did its water come from? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Từ thừa chất dinh dưỡng tới thiếu oxygen', 'From too many nutrients to too little oxygen'),
            items: [
              { svg: figFeed, alt: altFeed, text: q('Nước thải và nước mưa mang nitrogen, phosphorus xuống hồ. Hồ thừa chất dinh dưỡng, gọi là phú dưỡng.', 'Waste water and rain bring nitrogen and phosphorus into the lake. A lake with too many nutrients is called eutrophic.') },
              { svg: figGrow, alt: altGrow, text: q('Tảo dùng các chất ấy để lớn. Gặp nắng ấm, tảo sinh sôi rất nhanh, nước xanh đặc. Đó là tảo nở hoa.', 'Algae use them to grow. In warm sun they multiply fast and turn the water thick green. This is an algal bloom.') },
              { svg: figShade, alt: q('Lớp tảo dày sát mặt hồ chặn nắng. Ba bụi rong dưới đáy rũ xuống, ngả nâu.', 'A thick layer of algae at the surface stops the sunlight. Three clumps of plants on the lake bed droop and turn brown.'), text: q('Lớp tảo dày chặn nắng. Rong dưới đáy không quang hợp được nên tàn dần.', 'The thick layer blocks the sun. Plants on the lake bed cannot photosynthesise and wither.') },
              { svg: figRot, alt: altRot, text: q('Tảo chết chìm xuống. Vi khuẩn ăn xác tảo, đông lên rất nhanh, và chúng thở bằng oxygen trong nước.', 'Dead algae sink. Bacteria feed on them, multiply fast, and breathe the oxygen in the water.') },
              { svg: figNight, alt: altNight, text: q('Ban ngày tảo nhả oxygen. Ban đêm tảo chỉ hô hấp, nên trước lúc trời sáng nước còn ít oxygen nhất.', 'By day algae give off oxygen. At night they only respire, so the water has least oxygen just before sunrise.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hồ càng nhiều tảo càng dư oxygen? Chỉ đúng với lớp nước mặt lúc có nắng. Dưới đáy và về đêm thì có thể gần như cạn.', 'More algae, more oxygen? Only near the surface in sunshine. Near the bed and at night there may be almost none.') },
          { type: 'check', question: mc('b8lb-c1', 'explain',
            q('Ao xanh đặc. Người ta đổ thuốc làm tảo chết sạch trong một ngày. Giả sử thuốc không hại cá, vậy mà ba hôm sau cá chết rất nhiều. Vì sao?', 'A pond is thick with algae. A chemical kills them all in one day. Suppose it does not harm fish, yet three days later many fish die. Why?'), [
              [q('Nước trong lại nên cá bị nắng chiếu quá nóng', 'The water cleared, so the sun overheated the fish'), q('Cá có thể lặn xuống sâu để tránh nắng. Con nhìn xem đáy ao vừa có thêm thứ gì.', 'Fish can swim deeper to avoid the sun. Think about what has just arrived on the pond bed.')],
              [q('Quá nhiều xác tảo bị phân giải cùng một lúc', 'Too many dead algae were broken down at once'), q('Vi khuẩn đông lên đột ngột và lấy mất phần oxygen của cá.', 'Bacteria suddenly multiplied and took the oxygen the fish needed.'), true],
              [q('Xác tảo vẫn tiếp tục hô hấp suốt cả ngày đêm', 'The dead algae kept on respiring day and night'), q('Tảo đã chết thì còn hô hấp được không?', 'Can algae respire once they are dead?')],
              [q('Hết tảo rồi nên cá trong ao không còn chỗ trốn', 'With the algae gone, the fish had nowhere to hide'), q('Mất chỗ trốn thì cá dễ bị bắt. Ở đây cá chết nổi đầy ao mà.', 'Without cover, fish are easier to catch. But here they float dead all over the pond.')]
            ], q('Tảo ngừng nhả oxygen, còn vi khuẩn thì dùng oxygen nhiều hơn hẳn. Vì vậy người ta khuyên không diệt hết cây cỏ trong ao cùng một lần.', 'The algae stopped giving off oxygen while bacteria used far more. That is why experts advise against killing all the plants in a pond at once.')) },
          {
            type: 'chain',
            title: q('Tìm nguồn, cắt nguồn, giữ an toàn', 'Find the source, cut it, stay safe'),
            items: [
              { svg: figSources, alt: q('Bốn nguồn: cống nước thải, bao phân bón, thức ăn cá rơi thừa và chai chất tẩy rửa.', 'Four sources: a waste-water pipe, a bag of fertiliser, uneaten fish feed and a bottle of detergent.'), text: q('Nitrogen và phosphorus tới từ nhiều nơi: nước thải, phân bón trôi theo mưa, thức ăn cá thừa, một số chất tẩy rửa.', 'Nitrogen and phosphorus come from many places: waste water, fertiliser washed off by rain, uneaten fish feed, some detergents.') },
              { svg: figCut, alt: altCut, text: q('Muốn hồ hết xanh lâu dài, phải bớt từ nguồn. Ta xử lí nước thải, bón phân vừa đủ, trồng cỏ ven bờ.', 'For a lasting cure, cut them at the source: treat waste water, use just enough fertiliser, grow grass along the shore.') },
              { svg: figWash, alt: q('Đĩa trắng thả xuống hồ Washington còn nhìn thấy ở độ sâu 0,8 m năm 1964, 3 m năm 1968 và 5 tới 6 m về sau.', 'A white disc lowered into Lake Washington could be seen down to 0.8 m in 1964, 3 m in 1968 and 5 to 6 m later.'), text: q('Hồ Washington ở Mỹ từng đục xanh vì nước thải. Từ năm 1968 nước thải không còn đổ vào, hồ trong hẳn lại.', 'Lake Washington in the USA was once murky from sewage. Since 1968 no sewage has entered it, and the lake has cleared.') },
              { svg: figSafe, alt: altSafe, text: q('Vài loại vi khuẩn lam, còn gọi là tảo lam, tạo ra độc tố. Chỉ xét nghiệm nước mới biết chắc.', 'Some cyanobacteria, also called blue-green algae, make toxins. Only a water test can tell for sure.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Tháng 6/2019, cá chết ở hồ Thạc Gián, Đà Nẵng. Cơ quan môi trường nói nước cạn oxygen vì tảo, và cửa cống hỏng để nước thải chảy vào.', 'In June 2019 fish died in Thac Gian lake, Da Nang. Officials said algae had used up the oxygen and broken gates let waste water in.') },
          { type: 'callout', kind: 'warning', text: q('Nước xanh đặc hay có váng: không bơi, không chạm, không ăn cá ở đó, giữ chó mèo tránh xa. Báo cho người lớn.', 'Thick green or scummy water: do not swim, touch it or eat fish from it, and keep pets away. Tell an adult.') },
          { type: 'check', question: mc('b8lb-c2', 'explain',
            q('Từ năm ngoái, không còn nước thải hay phân bón nào chảy vào một cái hồ nông. Hè này hồ vẫn xanh. Điều gì giải thích hợp lí nhất?', 'Since last year, no waste water or fertiliser has entered a shallow lake. This summer it is still green. What explains it best?'), [
              [q('Bùn đáy đã tích phosphorus, nay nhả dần ra nước', 'The mud stored phosphorus and now slowly releases it'), q('Nhiều năm qua, xác tảo và cặn bẩn đã dồn xuống đáy.', 'For years, dead algae and dirt have been piling up on the bed.'), true],
              [q('Tảo tự làm ra được phosphorus khi có đủ ánh nắng', 'Algae can make their own phosphorus in enough sun'), q('Nắng giúp tảo làm ra đường. Còn phosphorus là nguyên tố, tảo có tạo ra được không?', 'Sunlight helps algae make sugar. But phosphorus is an element. Can algae create one?')],
              [q('Nước chảy vào sạch hơn thì tảo lại mọc nhanh hơn', 'Cleaner water flowing in makes algae grow faster'), q('Con nhớ lại hồ trong, ít chất dinh dưỡng. Ở đó có nhiều tảo không?', 'Think of a clear lake with few nutrients. Does it have many algae?')],
              [q('Chặn nước thải không làm bớt được phosphorus', 'Stopping waste water does not reduce phosphorus'), q('Con xem lại chuyện hồ Washington sau khi hết nước thải.', 'Look again at what happened to Lake Washington after the sewage stopped.')]
            ], q('Vì thế có hồ mất nhiều năm mới trong lại. Cắt nguồn vẫn là việc phải làm trước, rồi người ta mới tính tới lớp bùn.', 'So some lakes take many years to clear. Cutting the source still comes first; after that, people deal with the mud.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: hồ thừa N và P, tảo nở hoa, vi khuẩn phân giải xác tảo, hồ thiếu oxygen có cá ngoi và cá chết.', 'Four pictures: a lake with extra N and P, an algal bloom, bacteria breaking down dead algae, and low oxygen with gaping and dead fish.') },
        keyPoints: [
          { svg: figFeed, alt: altFeed, text: q('Phú dưỡng là nước thừa nitrogen và phosphorus.', 'Eutrophic water has too much nitrogen and phosphorus.') },
          { svg: figGrow, alt: altGrow, text: q('Thừa chất dinh dưỡng, tảo nở hoa và che hết nắng.', 'With extra nutrients, algae bloom and block the sun.') },
          { svg: figRot, alt: altRot, text: q('Vi khuẩn phân giải xác tảo làm nước cạn oxygen.', 'Bacteria breaking down algae use up the oxygen.') },
          { svg: figCut, alt: altCut, text: q('Muốn cứu hồ lâu dài, phải bớt nguồn chảy vào.', 'To save a lake for good, cut what flows in.') },
          { svg: figSafe, alt: altSafe, text: q('Tránh xa nước xanh đặc. Độc hay không phải xét nghiệm.', 'Avoid thick green water. Only tests show toxins.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Con đã biết vi khuẩn là sinh vật phân giải. Ở đây con thấy khi chúng quá đông thì cá trong hồ thiếu oxygen.', 'You know bacteria are decomposers. Here you see that too many of them leave fish short of oxygen.') },
          { lesson: 'c8-fertilizers', note: q('Phân bón chứa nitrogen và phosphorus nuôi cây trên ruộng. Trôi xuống hồ thì chúng nuôi tảo.', 'Nitrogen and phosphorus in fertiliser feed crops in the field. Washed into a lake, they feed algae.') }
        ]
      },
      practice: {
        questions: [
          mc('b8lb-p1', 'connect',
            q('Ba lọ nước hồ kín, để tối, lúc đầu có 8 mg/L oxygen. A có vi khuẩn, C có xác tảo, B có cả hai. Số trong hình đo sau hai ngày (giả sử). So hai lọ nào thì biết vi khuẩn dùng oxygen?', 'Three sealed jars of lake water stay dark and start with 8 mg/L oxygen. A has bacteria, C has dead algae, B has both. The picture shows oxygen two days later (assumed). Which two show that bacteria use oxygen?'), [
              [q('Lọ A và lọ C', 'Jars A and C'), q('Hai lọ này khác nhau tới hai thứ, vi khuẩn và xác tảo. Con có biết thứ nào gây ra thay đổi không?', 'These differ in two things, bacteria and dead algae. Could you tell which one made the change?')],
              [q('Lọ A và lọ B', 'Jars A and B'), q('Cả hai lọ đều có vi khuẩn. Vậy so chúng thì biết thêm về vi khuẩn hay về xác tảo?', 'Both have bacteria. So does comparing them tell you about bacteria or about dead algae?')],
              [q('Lọ B và lọ C', 'Jars B and C'), q('Cả hai có xác tảo như nhau, chỉ khác là có vi khuẩn hay không.', 'Both have the same dead algae and differ only in having bacteria or not.'), true],
              [q('Chỉ cần lọ B', 'Jar B alone'), q('Một mình lọ này thì oxygen giảm có thể do xác tảo, cũng có thể do vi khuẩn.', 'With this jar alone, the drop could come from the dead algae or from the bacteria.')]
            ], q('Muốn biết một thứ có tác dụng gì thì chỉ đổi đúng thứ ấy, giữ nguyên mọi thứ khác. Để lọ trong tối là để tảo sót lại không quang hợp.', 'To learn what one thing does, change only that and keep the rest the same. The jars stay dark so that no leftover algae photosynthesise.'),
            { svg: figJars, alt: q('Ba lọ kín. Lọ A 7,5 mg/L. Lọ B 1 mg/L. Lọ C 7,8 mg/L.', 'Three sealed jars. A: 7.5 mg/L. B: 1 mg/L. C: 7.8 mg/L.') }),
          {
            id: 'b8lb-p2', type: 'order', kind: 'explain',
            prompt: q('Một ao nuôi ngày nào cũng được rải quá nhiều thức ăn. Con xếp các việc theo đúng thứ tự xảy ra.', 'Every day far too much feed is thrown into a fish pond. Put the events in the order they happen.'),
            items: [
              { text: q('Thức ăn cá thừa rã ra thành nitrogen và phosphorus', 'Uneaten feed breaks down into nitrogen and phosphorus') },
              { text: q('Tảo sinh sôi, nước ao xanh đặc', 'Algae multiply and the pond turns thick green') },
              { text: q('Trời âm u nhiều ngày, tảo chết hàng loạt', 'After many cloudy days, the algae die in masses') },
              { text: q('Vi khuẩn ăn xác tảo và đông lên rất nhanh', 'Bacteria feed on the dead algae and multiply fast') },
              { text: q('Nước cạn oxygen, cá ngoi lên đớp khí', 'Oxygen runs out and fish gape at the surface') }
            ],
            wrongFeedback: q('Với mỗi việc, con hỏi xem phải có gì trước đó. Tảo cần gì để đông lên? Vi khuẩn đông lên nhờ ăn thứ gì?', 'For each event, ask what must come first. What do algae need to multiply? What do the bacteria feed on?'),
            explain: q('Cho cá ăn vừa đủ là cắt chuỗi này ngay từ mắt xích đầu tiên. Người nuôi cũng đỡ tốn tiền thức ăn.', 'Feeding just enough breaks this chain at its very first link. It saves money on feed too.')
          },
          {
            id: 'b8lb-p3', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử lúc 18 giờ nước ao có 8 mg/L oxygen. Suốt đêm, mỗi giờ mất đi 0,6 mg/L. Cá bắt đầu ngạt khi oxygen xuống tới 2 mg/L. Sau mấy giờ thì cá bắt đầu ngạt?', 'Suppose a pond has 8 mg/L of oxygen at 18:00. All night it loses 0.6 mg/L every hour. Fish start to suffocate when oxygen falls to 2 mg/L. After how many hours does that happen?'),
            answer: 10, tolerance: 0.01, unit: q('giờ', 'hours'),
            wrongFeedback: q('Con tìm xem oxygen phải mất đi bao nhiêu thì mới xuống tới mức cá ngạt, rồi chia cho phần mất mỗi giờ.', 'Find how much oxygen must be lost to reach the danger level, then divide by the loss per hour.'),
            explain: q('Oxygen mất 8 − 2 = 6 mg/L, nên cần 6 : 0,6 = 10 giờ, tức là lúc 4 giờ sáng. Người nuôi cá phải canh ao và bật máy sục từ trước lúc đó.', 'The loss is 8 − 2 = 6 mg/L, which takes 6 : 0.6 = 10 hours, so until 4 a.m. Fish farmers must watch the pond and start the aerator before then.')
          },
          mc('b8lb-p4', 'find-error',
            q('Bốn bạn nói về cái hồ xanh đặc, có váng, ở gần trường. Câu của bạn nào sai?', 'Four friends talk about the thick green, scummy lake near their school. Whose sentence is wrong?'), [
              [q('An: “Hồ xanh đặc thế này cũng có khi không có độc tố.”', 'An: “Even a lake this green may have no toxins in it.”'), q('Không phải loại tảo nào cũng tạo độc tố. Câu của An còn chừa cả hai khả năng.', 'Not all algae make toxins. An’s sentence leaves both possibilities open.')],
              [q('Bình: “Chó lỡ lội xuống thì phải xả nước sạch cho nó.”', 'Binh: “If the dog has waded in, rinse it with clean water.”'), q('Chó hay liếm lông, nên chất bẩn trên lông sẽ vào bụng nó.', 'Dogs lick their fur, so whatever is on the fur ends up inside them.')],
              [q('Chi: “Váng đã dạt lên bờ rồi thì mình vẫn đừng chạm vào.”', 'Chi: “Even scum washed up on the shore should not be touched.”'), q('Lên bờ rồi, độc tố nếu có thì vẫn còn trong váng.', 'If there are toxins in the scum, they are still there on the shore.')],
              [q('Dũng: “Nước không hôi, cá vẫn bơi, vậy là hồ không độc.”', 'Dung: “No bad smell and the fish swim, so it is not toxic.”'), q('Mũi ngửi và mắt nhìn không thay được một lần xét nghiệm nước.', 'A nose and a pair of eyes cannot replace a water test.'), true]
            ], q('Khi chưa có kết quả xét nghiệm, cách an toàn là coi như hồ có độc và tránh xa. Ai chạm phải nước hồ thì rửa ngay bằng nước sạch.', 'Until there is a test result, the safe way is to treat the lake as toxic and stay away. Anyone who touches the water should rinse at once with clean water.')),
          mc('b8lb-p5', 'explain',
            q('Đội khảo sát đo phosphorus (mg/L, số giả sử) ở bốn chỗ như hình. Mũi tên chỉ chiều nước chảy. Nên tìm nguồn gây ô nhiễm ở đoạn nào trước?', 'A team measured phosphorus (mg/L, assumed values) at four places, as shown. Arrows show which way the water flows. Where should they look for the source first?'), [
              [q('Trên nhánh trái, từ đầu suối tới chỗ A', 'On the left branch, from its start to A'), q('Con so số đo ở A với số đo ở C. Nhánh nào đang mang nhiều phosphorus hơn?', 'Compare the value at A with the one at C. Which branch carries more phosphorus?')],
              [q('Trên nhánh phải, từ đầu suối tới chỗ B', 'On the right branch, from its start to B'), q('Nếu nguồn ở phía trên B thì số đo tại B đã phải cao rồi.', 'If the source were above B, the value at B would already be high.')],
              [q('Trên nhánh phải, từ chỗ B tới chỗ C', 'On the right branch, from B to C'), q('Nước qua B còn sạch mà tới C thì phosphorus tăng vọt.', 'The water is still clean at B, and by C the phosphorus has jumped.'), true],
              [q('Sau chỗ hai nhánh gặp nhau, từ C tới D', 'After the branches meet, from C to D'), q('Từ C tới D, số đo tăng lên hay giảm xuống?', 'From C to D, does the value go up or down?')]
            ], q('D thấp hơn C vì nước nhánh trái sạch hơn chảy vào pha loãng bớt. Tìm ra đoạn suối rồi, đội còn phải đến tận nơi xem nước nào chảy vào, chưa vội đổ lỗi cho ai.', 'D is lower than C because cleaner water from the left branch dilutes it. Having found the stretch, the team must still go and see what flows in, without rushing to blame anyone.'),
            { svg: figMap, alt: q('Hai nhánh suối gặp nhau rồi chảy vào hồ. A ở nhánh trái 0,05. B ở phía trên nhánh phải 0,06. C ở phía dưới nhánh phải 0,45. D sau chỗ gặp nhau 0,25.', 'Two streams meet and flow into a lake. A on the left branch: 0.05. B high on the right branch: 0.06. C lower on the right branch: 0.45. D after they meet: 0.25.') }),
          {
            id: 'b8lb-p6', type: 'numeric', kind: 'what-if',
            prompt: q('Giả sử mỗi năm hồ nhận 140 kg phosphorus từ nước thải, 40 kg theo nước mưa và 20 kg từ thức ăn cá. Nếu trạm xử lí giữ lại được 90% phosphorus trong nước thải, mỗi năm hồ còn nhận bao nhiêu kg?', 'Suppose a lake gets 140 kg of phosphorus a year from waste water, 40 kg with rain and 20 kg from fish feed. If a plant removes 90% of the phosphorus in the waste water, how many kg a year still enter the lake?'),
            answer: 74, tolerance: 0.01, unit: q('kg', 'kg'),
            wrongFeedback: q('Trạm chỉ xử lí nước thải. Con tính phần nước thải còn sót lại, rồi nhớ cộng cả hai nguồn kia.', 'The plant treats only the waste water. Work out what is left of that part, then remember to add the other two sources.'),
            explain: q('Nước thải còn 10% của 140 kg là 14 kg. Cả hồ nhận 14 + 40 + 20 = 74 kg. Lúc này phần theo nước mưa lớn nhất, nên việc tiếp theo là trồng dải cỏ ven bờ và bón phân vừa đủ.', 'Waste water still brings 10% of 140 kg, which is 14 kg. In total 14 + 40 + 20 = 74 kg. Rain is now the biggest part, so the next step is a grass strip along the shore and just enough fertiliser.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để tìm vì sao cá chết, chọn cách cứu hồ và báo tin cho đúng.', 'Use what you have learned to find out why fish died, choose how to save a lake and report it well.'),
        mission: q('Cùng bố mẹ đọc nhãn bột giặt, nước rửa bát trong nhà xem có chữ phosphate không. Rồi con đi cùng người lớn xem nước mưa từ sân nhà mình chảy về đâu. Nhớ đứng xa mép nước.', 'With your parents, read the labels of the washing powder and dish soap at home and look for the word phosphate. Then go with an adult to see where rainwater from your yard ends up. Keep well back from the water’s edge.'),
        questions: [
          mc('b8lb-a1', 'real-world',
            q('Cá trong ao bác Tư chết nhiều. Hàng xóm nghi có người thả thuốc trừ sâu, còn bác nghi cá ngạt vì ao quá nhiều tảo. Ghi chép nào ủng hộ bác Tư nhất?', 'Many fish have died in Mr Tu’s pond. A neighbour suspects someone threw in pesticide; Mr Tu suspects suffocation, as the pond is full of algae. Which note supports Mr Tu best?'), [
              [q('Cá chết rải rác cả ngày, trước đó cứ bơi xoay vòng', 'Fish died at all hours, after swimming in circles'), q('Cá bơi xoay vòng là dấu hiệu hay gặp ở chuyện khác. Oxygen trong ao có thấp như nhau cả ngày không?', 'Swimming in circles is a common sign of something else. Is oxygen in a pond equally low all day?')],
              [q('Cá ngoi lên đớp từ khuya, gần sáng thì chết hàng loạt', 'Fish gaped from late night, and many died near dawn'), q('Đó đúng là lúc nước ao đầy tảo còn ít oxygen nhất.', 'That is when a pond full of algae has least oxygen.'), true],
              [q('Mỗi ngày chết vài con, trên mình cá có vết lở loét', 'A few fish died every day, with sores on their bodies'), q('Thiếu oxygen có làm da cá lở loét không?', 'Would a lack of oxygen give fish sores on the skin?')],
              [q('Cá nhỏ chết trước, vào giữa trưa, nước ao vẫn trong', 'Small fish died first, at midday, in clear water'), q('Bác Tư nói ao quá nhiều tảo. Nước trong và giữa trưa nắng có khớp với điều đó không?', 'Mr Tu says the pond is full of algae. Do clear water and midday sun fit that?')]
            ], q('Khi thiếu oxygen, cá to thường chết trước. Ghi chép chỉ là manh mối. Muốn chắc thì phải đo oxygen lúc cá đang ngoi và đem mẫu nước đi xét nghiệm.', 'When oxygen is short, big fish usually die first. Notes are only clues. To be sure, measure the oxygen while fish are gaping and have the water tested.')),
          mc('b8lb-a2', 'real-world',
            q('Tối nay cá trong hồ của phường đang ngoi lên đớp khí. Hồ xanh đặc. Một cửa cống hỏng, nước thải vẫn chảy vào. Phường nên làm gì?', 'Tonight the fish in the town lake are gaping at the surface. The lake is thick green. A gate is broken and waste water keeps flowing in. What should the town do?'), [
              [q('Sục khí ngay đêm nay, rồi sửa cửa cống', 'Pump in air tonight, then repair the gate'), q('Việc đầu cứu cá trước mắt, việc sau bớt thức ăn của tảo.', 'The first saves the fish now; the second takes away the food of the algae.'), true],
              [q('Sục khí ngay đêm nay, rồi thả thêm cá mới', 'Pump in air tonight, then add more fish'), q('Nước thải vẫn chảy vào. Thêm cá thì tháng sau có thêm mấy miệng cần oxygen?', 'Waste water still flows in. With more fish, how many more mouths need oxygen next month?')],
              [q('Đổ thuốc diệt tảo đêm nay, rồi vớt váng', 'Kill the algae with chemicals tonight, then skim'), q('Cá đang ngạt sẵn. Xác tảo dồn xuống nước lúc này thì sao?', 'The fish are already suffocating. What happens if masses of dead algae sink now?')],
              [q('Chờ tảo tự tàn hết, rồi sửa cửa cống', 'Wait for the algae to die off, then repair the gate'), q('Tảo tàn thì ai ăn xác tảo, và cá có chờ nổi không?', 'When the algae die, who feeds on them, and can the fish wait?')]
            ], q('Sục khí giống như cấp cứu, tắt máy là hồ lại như cũ nếu nước thải vẫn vào. Trong lúc sửa, phường cũng nên cắm biển cho mọi người tránh xa nước hồ.', 'Pumping air is like first aid: once it stops, the trouble returns if waste water still flows in. Meanwhile the town should put up signs to keep people away from the water.')),
          {
            id: 'b8lb-a3', type: 'open', kind: 'explain',
            prompt: q('Hồ gần nhà con xanh đặc, có váng, sáng nay nổi vài con cá chết. Một bác bảo chắc chắn có người thả thuốc độc. Con viết tin nhắn gửi tổ dân phố: con thấy gì, chưa biết gì, mọi người nên làm gì?', 'The lake near your home is thick green with scum, and a few dead fish floated up this morning. A neighbour is sure someone poisoned it. Write to the residents’ group: what you saw, what you do not know, what people should do.'),
            points: [
              q('Kể đúng điều con thấy, có nơi và giờ: nước xanh đặc, có váng, cá chết.', 'Say just what you saw, with place and time: thick green water, scum, dead fish.'),
              q('Nói rõ là chưa biết vì sao. Có thể cá ngạt vì nhiều tảo, và con không đổ lỗi cho ai.', 'Say clearly that the cause is not known. The fish may have suffocated because of the algae, and you blame no one.'),
              q('Dặn đừng bơi, đừng chạm, đừng ăn cá, giữ chó mèo. Nhờ phường thử nước và xem cống.', 'Say: no swimming, no touching, no eating the fish, keep pets away. Ask for a water test.')
            ],
            model: q('Thưa các bác, 6 giờ sáng nay ở góc hồ cạnh cầu, cháu thấy nước xanh đặc, có váng và 5 con cá chết. Cháu chưa biết vì sao, có thể cá ngạt do nhiều tảo. Mình khoan nghi ai ạ. Các bác giữ trẻ và chó mèo tránh xa nước, đừng vớt cá về ăn. Nhờ tổ báo phường xét nghiệm nước và xem cống.', 'Dear neighbours, at 6 this morning by the bridge I saw thick green water, scum and 5 dead fish. I do not know why; all the algae may have suffocated them. Let us not suspect anyone yet. Please keep children and pets away and do not eat the fish. Could we ask the town to test the water and check the drains?'),
            explain: q('Một tin báo tốt tách riêng điều mắt thấy với điều mình đoán. Người đi kiểm tra sẽ biết phải tới đâu, vào giờ nào.', 'A good report keeps what you saw apart from what you guess. Then the inspectors know where to go and at what time.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8lb-r1', front: q('Phú dưỡng là gì?', 'What is eutrophication?'), back: q('Nước ao, hồ, biển ven bờ nhận quá nhiều chất dinh dưỡng, nhất là nitrogen và phosphorus, làm tảo mọc dày đặc.', 'A pond, lake or coastal sea receives too many nutrients, mainly nitrogen and phosphorus, and algae grow thick.') },
          { id: 'b8lb-r2', front: q('Vì sao hồ nhiều tảo mà cá lại ngạt?', 'Why do fish suffocate in a lake full of algae?'), back: q('Vi khuẩn phân giải xác tảo dùng nhiều oxygen. Ban đêm tảo cũng dùng oxygen mà không nhả ra.', 'Bacteria breaking down dead algae use much oxygen. At night the algae use oxygen too and give off none.') },
          { id: 'b8lb-r3', front: q('Lúc nào nước hồ đầy tảo còn ít oxygen nhất?', 'When does a lake full of algae have least oxygen?'), back: q('Trước lúc trời sáng, sau cả đêm mọi sinh vật hô hấp mà không có quang hợp.', 'Just before sunrise, after a whole night of respiration without photosynthesis.') },
          { id: 'b8lb-r4', front: q('Muốn hồ hết xanh lâu dài thì làm gì?', 'What clears a green lake for good?'), back: q('Bớt nitrogen và phosphorus chảy vào: xử lí nước thải, bón phân và cho cá ăn vừa đủ, trồng cỏ ven bờ. Có hồ mất nhiều năm vì bùn đáy.', 'Let less nitrogen and phosphorus in: treat waste water, use just enough fertiliser and feed, grow grass on the shore. Some lakes take years because of the mud.') },
          { id: 'b8lb-r5', front: q('Gặp hồ xanh đặc hay có váng, con làm gì?', 'What do you do at a thick green or scummy lake?'), back: q('Không bơi, không chạm, không ăn cá ở đó, giữ chó mèo tránh xa, báo người lớn. Có độc tố hay không thì phải xét nghiệm.', 'Do not swim, touch the water or eat its fish, keep pets away and tell an adult. Only a test shows whether there are toxins.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
