/* Lesson: b8-wildlife — Vì sao loài quý hiếm khó đông trở lại: sinh sản chậm, đàn quá nhỏ, buôn bán và nuôi nhốt thú hoang (KHTN 8, Chương VIII Bài 47). */
/* Nguồn đã đối chiếu, đọc ngày 2026-12-26 (qua công cụ đọc trang; chỗ nào chỉ đọc trích đoạn thì ghi rõ):
 * - Tê tê Java: mỗi lứa một con, mang thai khoảng 6 tháng, Cực kì nguy cấp: IUCN Red List 2019, https://www.iucnredlist.org/species/12763/123584856/pdf (trích đoạn);
 *   vảy bằng keratin, chưa có bằng chứng khoa học là chữa được bệnh: IUCN SSC Pangolin Specialist Group, https://pangolinsg.org/pangolins/ (trích đoạn).
 * - Voi châu Á: mang thai 21,5 tới 22 tháng, thường một con, cách nhau 3 tới 8 năm: Smithsonian National Zoo, https://nationalzoo.si.edu/animals/asian-elephant (trích đoạn).
 * - Chuột cống: khoảng 8 con một lứa, tới 7 lứa một năm, 3 tới 4 tháng tuổi đã sinh sản: Animal Diversity Web, https://animaldiversity.org/accounts/Rattus_norvegicus/ (trích đoạn).
 * - Rùa xanh (vích): khoảng 110 trứng một ổ, con cái trưởng thành lúc 25 tới 35 năm tuổi: NOAA Fisheries, https://www.fisheries.noaa.gov/species/green-turtle ;
 *   ước chừng 1 trên 1 000 tới 1 trên 10 000 con non sống tới lúc trưởng thành: NOAA, https://oceanservice.noaa.gov/news/june15/sea-turtles.html (trích đoạn).
 * - Cá voi xanh: 2 tới 3 năm một con: NOAA Fisheries, https://www.fisheries.noaa.gov/species/blue-whale . Ốc bươu vàng: khoảng ba lứa một năm: https://www.cjae.net/EN/Y2012/V23/I02/559 (trích đoạn).
 * - Loài sống lâu, lớn chậm khó chịu được việc mất con trưởng thành: Congdon và cs. 1993, https://doi.org/10.1046/j.1523-1739.1993.740826.x (tóm tắt);
 *   đàn rất nhỏ dễ mất vì may rủi sinh, chết, lệch đực cái và cận huyết: Mace và cs. 2008, https://doi.org/10.1111/j.1523-1739.2008.01044.x (trích đoạn).
 * - Sao la: biết tới năm 1992, ảnh cuối năm 2013: WWF, https://www.worldwildlife.org/news/stories/in-viet-nam-a-search-for-the-elusive-saola/ ; tới 10/2026 vẫn chưa có ghi nhận mới:
 *   https://news.mongabay.com/2026/10/search-for-the-asian-unicorn-faces-an-uncertain-future-amid-funding-losses/ (trích đoạn).
 * - Gỡ bẫy ở hai khu bảo tồn Sao la, 2011 tới 2021: 118 151 bẫy, nơi có bẫy giảm từ 50% còn 31%, vẫn phải làm tiếp; đội tuần rừng có người địa phương: Tilker và cs. 2024,
 *   https://doi.org/10.1111/conl.13021 (trích đoạn). Bẫy dây bắt bất cứ con gì: WWF, https://www.worldwildlife.org/species/saola/ (trích đoạn).
 * - Mua để thả hay để nuôi là tiếp tay cho việc bắt: ENV 17/4/2026, https://thiennhien.org/mua-rua-nuoi-toi-ac . Đường dây nóng miễn phí 1800 1522, thứ Hai tới thứ Sáu, 8h tới 17h30;
 *   ENV chuyển tin cho cơ quan chức năng: https://thiennhien.org/duong-day-nong-bao-ve-dvhd và https://env4wildlife.org/report-a-crime/ .
 * - 26 trại khảo sát 2014-2015 đều có hợp thức thú không rõ nguồn gốc, có trại khai khống số con sinh ra: ENV, https://env4wildlife.org/wp-content/uploads/2021/03/Farming-Report-Oct-23-2017.pdf (trích đoạn).
 * - Không nuôi thú hoang, thú trông khoẻ vẫn có thể mang mầm bệnh: US CDC (cập nhật 6/2026), https://www.cdc.gov/healthy-pets/about/wildlife.html ; WWF-Việt Nam, https://vietnam.panda.org/?277671 (trích đoạn).
 * - Cu li giơ tay là thế tự vệ, tuyến độc ở cánh tay: Nekaris và cs. 2013, https://pmc.ncbi.nlm.nih.gov/articles/PMC3852360/ ; phim cu li làm nhiều người muốn nuôi:
 *   https://doi.org/10.1371/journal.pone.0069215 (trích đoạn). Rái cá: Phụ lục I CITES, mạng xã hội làm tăng nhu cầu: TRAFFIC, https://www.traffic.org/news/asian-otters-cites-parties-approve-highest-trade-protection-levels/ .
 * - Không đăng nơi chụp thú hiếm: Panthera, https://panthera.org/protect-first-post-later ; The Nature Conservancy, https://blog.nature.org/2022/11/08/wildlife-sightings-share-or-stay-quiet/ (trích đoạn).
 * - Luật: Điều 244 Bộ luật Hình sự, sửa bởi Luật 86/2025/QH15, https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-86-2025-qh15-sua-doi-bo-sung-mot-so-dieu-cua-bo-luat-hinh-su-119250723084702787.htm .
 *   Danh mục loài: Thông tư 85/2025/TT-BNNMT, từ 15/01/2027 thay bằng Thông tư 66/2026/TT-BNNMT. Các Nghị định 160/2013, 64/2019, 06/2019, 84/2021 hết hiệu lực từ 26/01/2026 (LuatVietnam, trích đoạn).
 * Hình vẽ để hiểu, không theo tỉ lệ. Số về đàn thú và trại nuôi trong câu hỏi là số giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', LINE = '#334155';
  /** Two languages; in Vietnamese a number stays on one line with its thousands and its unit. */
  function q(vi, en) { return { vi: vi.replace(/(\d) (?=(?:\d{3}|\d{4}|con|năm|tháng|tuổi|trứng|giờ|m)(?![\wà-ỹ]))/g, '$1\u00a0'), en: en }; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill) { return lab(x, y, s, s, fill); }
  function n1(v) { return +v.toFixed(1); }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (more || '') + '/>'; }
  /** Puts a drawing at (x, y), k times as big; back = true turns it to face left. */
  function at(x, y, k, s, back) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (back ? -k : k) + ' ' + k + ')">' + s + '</g>'; }
  function eye(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.5) + '" fill="#0f172a"/>'; }

  /* Animals, each about 100 wide, standing on y = 30 and facing right. */
  function elephant() {
    return path('M-42,-6 q-8,8 -5,20', '#64748b', 4) + '<path d="M-30,8 V30 H-16 V12 H10 V30 H24 V4 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><ellipse cx="-4" cy="-6" rx="40" ry="25" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>' +
      '<path d="M44,-20 Q66,-14 62,8 Q60,22 68,24 L66,30 Q50,30 51,10 Q50,0 40,0 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><circle cx="38" cy="-16" r="17" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/><ellipse cx="26" cy="-13" rx="12" ry="17" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>' + eye(46, -19);
  }
  function pangolin() {
    var s = '<path d="M-78,30 Q-56,18 -40,2 Q-20,-20 8,-18 Q30,-16 38,0 Q50,2 66,18 Q52,20 40,18 L36,30 H26 L24,20 H-10 L-12,30 H-24 L-26,22 Q-50,30 -78,30 Z" fill="#c08457" stroke="#78350f" stroke-width="2.5"/>', r, i;
    for (r = 0; r < 3; r++) for (i = 0; i < 6 - r; i++) s += path('M' + (-36 + 12 * i + 5 * r + r * 2) + ',' + (10 - 9 * r) + ' q6,8 12,0', '#78350f', 2);
    return s + path('M-62,24 q5,4 9,-2 M-50,17 q6,5 10,-2', '#78350f', 2) + eye(50, 9, 2.2);
  }
  function rat() {
    return path('M-32,22 Q-60,30 -66,8', '#a8a29e', 4) + '<path d="M-36,28 Q-42,-6 -8,-8 Q18,-10 30,6 L48,20 Q40,30 24,28 Z" fill="#78716c" stroke="#44403c" stroke-width="2.5"/><circle cx="16" cy="-4" r="9" fill="#d6b8a8" stroke="#44403c" stroke-width="2.5"/>' + eye(32, 12) + path('M-14,29 h10 M14,29 h10', '#d6b8a8', 4);
  }
  function turtle() {
    return '<path d="M34,8 Q46,-12 58,0 Q60,12 40,16 Z" fill="#86a95a" stroke="#3f6212" stroke-width="2.5"/><path d="M-26,14 L-30,30 H-16 L-12,16 Z M14,16 L18,30 H32 L28,14 Z M-36,12 L-50,20 L-34,18 Z" fill="#86a95a" stroke="#3f6212" stroke-width="2.5"/><path d="M-38,18 Q-34,-20 0,-20 Q34,-20 38,18 Z" fill="#a16207" stroke="#713f12" stroke-width="3"/>' + path('M-14,-17 L-18,18 M14,-17 L18,18 M-34,2 H34', '#713f12', 2.5) + eye(50, 1, 2.2);
  }
  /** Two arms up over the head, large eyes. */
  function loris() {
    return path('M-16,-2 Q-40,-16 -24,-52 M16,-2 Q40,-16 24,-52', '#92400e', 11) + '<circle cx="-23" cy="-55" r="7" fill="#d6b38a" stroke="#78350f" stroke-width="2"/><circle cx="23" cy="-55" r="7" fill="#d6b38a" stroke="#78350f" stroke-width="2"/><ellipse cx="0" cy="8" rx="24" ry="26" fill="#d6b38a" stroke="#78350f" stroke-width="2.5"/><circle cx="-18" cy="-36" r="6" fill="#92400e"/><circle cx="18" cy="-36" r="6" fill="#92400e"/>' +
      '<circle cx="0" cy="-24" r="20" fill="#e7c9a1" stroke="#78350f" stroke-width="2.5"/><circle cx="-8" cy="-25" r="7.5" fill="#92400e"/><circle cx="8" cy="-25" r="7.5" fill="#92400e"/><circle cx="-8" cy="-25" r="4.5" fill="#0f172a"/><circle cx="8" cy="-25" r="4.5" fill="#0f172a"/><circle cx="0" cy="-15" r="2.5" fill="#0f172a"/>';
  }
  function civet() {
    return path('M-34,2 Q-60,4 -66,-14', '#57534e', 8) + '<path d="M-36,28 V0 Q-34,-12 -10,-10 H20 Q32,-24 42,-14 L56,-4 Q50,6 34,6 L30,28 H22 L20,12 H-22 L-26,28 Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5"/><path d="M28,-14 L30,-26 L38,-16 Z" fill="#a8a29e" stroke="#44403c" stroke-width="2.5"/>' + path('M-24,-4 v8 M-10,-5 v9 M4,-5 v9', '#44403c', 4) + eye(42, -8);
  }
  function tree(x, y, k) { return at(x, y, k || 1, '<rect x="-5" y="-6" width="10" height="36" fill="#92400e"/><circle cx="0" cy="-26" r="24" fill="#4d9f5b" stroke="#166534" stroke-width="2.5"/>'); }
  /** A wire noose hanging from a bent stick. */
  function snare(x, y, k) { return at(x, y, k || 1, path('M-22,30 Q-26,-22 8,-20', '#92400e', 5) + path('M8,-20 V-4', '#334155', 2.5) + '<ellipse cx="8" cy="11" rx="12" ry="15" fill="none" stroke="#334155" stroke-width="3"/>'); }
  function cage(x, y, w, h) { var s = ''; for (var i = 1; i * 16 < w; i++) s += 'M' + (x + 16 * i) + ',' + y + ' V' + (y + h) + ' '; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#475569" stroke-width="4"/>' + path(s, '#475569', 2.5); }
  function person(x, y, k, c) { return at(x, y, k, '<circle cx="0" cy="-34" r="13" fill="#fcd9b6" stroke="#334155" stroke-width="2.5"/><path d="M-18,30 V-4 Q-16,-18 0,-18 Q16,-18 18,-4 V30 Z" fill="' + c + '" stroke="#334155" stroke-width="2.5"/>'); }
  function ground(y, h) { return '<rect x="0" y="' + y + '" width="400" height="' + h + '" fill="#d9f0c8"/>'; }

  /* Hook: five years after the snares were taken away. */
  var figHook = card('<rect x="0" y="0" width="400" height="206" rx="16" fill="#e0f2fe"/>' + ground(120, 86) + tree(48, 96) + tree(120, 86, 0.9) + tree(352, 92) +
    at(64, 146, 0.5, rat()) + at(130, 134, 0.5, rat(), true) + at(108, 180, 0.5, rat()) + at(186, 164, 0.5, rat()) + at(42, 184, 0.45, rat(), true) + at(314, 158, 0.8, pangolin()) +
    lab(110, 232, 'nhiều chuột', 'many rats') + lab(302, 232, 'hiếm tê tê', 'few pangolins'), 264);

  /* Fast and slow breeders. */
  function litter() { var s = ''; for (var i = 0; i < 8; i++) s += '<g class="pup">' + at(218 + 46 * (i % 4), i < 4 ? 62 : 112, 0.42, rat()) + '</g>'; return s; }
  var figRat = card(at(88, 92, 1.1, rat()) + litter() + lab(88, 172, 'chuột mẹ', 'mother rat') + lab(288, 172, 'một lứa', 'one litter'), 204);
  var figPang = card(at(130, 92, 1.4, pangolin()) + at(306, 114, 0.7, pangolin()) + lab(130, 172, 'tê tê mẹ', 'mother') + lab(306, 172, 'một lứa', 'one litter'), 204);
  function months() { var s = ''; for (var i = 0; i < 22; i++) s += '<rect class="month" x="' + (35 + 30 * (i % 11)) + '" y="' + (i < 11 ? 152 : 180) + '" width="26" height="24" rx="4" fill="#fde68a" stroke="#a16207" stroke-width="2"/>'; return s; }
  var figEle = card(at(150, 88, 1.5, elephant()) + at(296, 116, 0.6, elephant()) + months() + lab(200, 232, 'mang thai 22 tháng', '22 months pregnant'), 264);
  var figSnare = card(ground(96, 74) + tree(40, 86) + tree(362, 86) + snare(206, 96, 1.5) + at(106, 126, 0.85, pangolin()) + at(310, 130, 0.7, civet(), true) + lab(200, 198, 'bẫy dây', 'wire snare'), 230);
  /** A group seen as dots; the first `lost` are crossed out. */
  function group(x, y, cols, n, lost, fill) { var s = ''; for (var i = 0; i < n; i++) { var a = x + 26 * (i % cols), b = y + 26 * Math.floor(i / cols); s += '<circle class="one" cx="' + a + '" cy="' + b + '" r="8" fill="' + (i < lost ? '#cbd5e1' : fill) + '" stroke="' + LINE + '" stroke-width="2"/>' + (i < lost ? '<path class="gone" d="M' + (a - 9) + ',' + (b - 9) + ' L' + (a + 9) + ',' + (b + 9) + ' M' + (a + 9) + ',' + (b - 9) + ' L' + (a - 9) + ',' + (b + 9) + '" fill="none" stroke="' + RED + '" stroke-width="3"/>' : ''); } return s; }
  function pen(x) { return '<rect x="' + x + '" y="10" width="184" height="150" rx="12" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5"/>'; }
  var figSmall = card(pen(10) + pen(206) + group(37, 34, 6, 30, 5, '#f59e0b') + group(259, 73, 4, 7, 5, '#f59e0b') + lab(102, 188, 'đàn đông', 'large group') + lab(298, 188, 'đàn nhỏ', 'small group'), 220);

  /* Trade and captivity. */
  function coin(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#fbbf24" stroke="#a16207" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="none" stroke="#a16207" stroke-width="2"/>'; }
  var figBuy = card(person(46, 88, 1.1, '#93c5fd') + coin(92, 70) + S.arrow(114, 70, 142, 70, LINE) + at(200, 80, 0.62, civet()) + cage(152, 44, 100, 64) + S.arrow(262, 76, 288, 76, LINE) + snare(318, 58, 0.8) + snare(364, 58, 0.8) + snare(340, 108, 0.8) +
    lab(72, 166, 'người mua', 'buyer') + lab(202, 166, 'bán', 'for sale') + lab(332, 166, 'bẫy', 'snares'), 198);
  var figKera = card('<path d="M36,110 V64 Q38,28 66,28 Q94,28 96,64 V110 Z" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="3"/><path d="M48,72 V56 Q50,36 66,36 Q82,36 84,56 V72 Q66,80 48,72 Z" fill="#fbcfe8" stroke="' + LINE + '" stroke-width="2.5"/>' +
    '<path d="M166,110 Q176,58 216,22 Q214,74 236,110 Z" fill="#a8a29e" stroke="' + LINE + '" stroke-width="3"/>' + '<path d="M300,34 Q336,18 370,34 Q376,82 335,110 Q294,82 300,34 Z" fill="#c08457" stroke="#78350f" stroke-width="3"/>' + path('M318,42 Q318,72 332,92 M352,42 Q352,72 338,92', '#78350f', 2.5) +
    lab(66, 140, 'móng tay', 'nail') + lab(202, 140, 'sừng tê', 'rhino horn') + lab(326, 140, 'vảy tê tê', 'scale') + lab(200, 200, 'đều là keratin', 'all keratin', GREEN), 232);
  function germ(x, y) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += 'M' + n1(x + 9 * Math.cos(a)) + ',' + n1(y + 9 * Math.sin(a)) + ' L' + n1(x + 15 * Math.cos(a)) + ',' + n1(y + 15 * Math.sin(a)) + ' '; } return path(s, '#9d174d', 2.5) + '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.5"/>'; }
  var figHome = card('<path d="M30,76 L160,14 L290,76 V168 H30 Z" fill="#fef3c7" stroke="#92400e" stroke-width="4"/>' + at(158, 128, 1, civet()) + cage(84, 90, 144, 72) + germ(250, 104) + germ(312, 92) + germ(312, 142) + person(358, 138, 0.9, '#fca5a5') + lab(160, 196, 'nhốt trong nhà', 'kept in a house'), 228);
  function farm() { var s = ''; for (var i = 0; i < 6; i++) s += '<g class="farmed">' + at(48 + 54 * (i % 3), i < 3 ? 60 : 112, 0.42, turtle()) + '</g>'; return s; }
  var figFarm = card('<rect x="14" y="26" width="176" height="110" fill="#fef3c7"/>' + farm() + cage(14, 26, 176, 110) + '<rect x="210" y="26" width="176" height="110" rx="10" fill="#d9f0c8"/>' + tree(238, 74, 0.8) + tree(292, 66, 0.8) + tree(352, 74, 0.8) + at(306, 116, 0.42, turtle()) + lab(102, 166, 'trại nuôi', 'farm') + lab(298, 166, 'trong rừng', 'in the forest'), 198);
  var figCall = card(person(80, 98, 0.8, '#fdba74') + person(136, 82, 1.2, '#93c5fd') + '<rect x="196" y="28" width="184" height="96" rx="14" fill="#ffffff" stroke="' + BLUE + '" stroke-width="4"/><path d="M212,54 Q210,42 222,42 L230,56 L224,64 Q230,76 242,82 L250,76 L262,86 Q260,98 248,96 Q218,88 212,54 Z" fill="#22c55e" stroke="' + GREEN + '" stroke-width="2.5"/>' + path('M286,48 q12,12 0,26 M304,40 q22,20 0,44', BLUE, 4) +
    same(318, 156, '1800 1522', BLUE) + lab(118, 156, 'con và người lớn', 'you and an adult'), 188);

  /* The four ideas together. */
  function cell(x, y, art, vi, en, c) { return '<rect x="' + x + '" y="' + y + '" width="184" height="132" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + art + lab(x + 92, y + 100, vi, en, c); }
  var figSummary = card(cell(10, 10, at(74, 52, 0.7, elephant()) + at(150, 63, 0.35, elephant()), 'đẻ ít con', 'few young') + cell(206, 10, group(259, 38, 4, 7, 5, '#f59e0b'), 'đàn quá nhỏ', 'tiny group') +
    cell(10, 152, coin(42, 194) + S.arrow(64, 194, 92, 194, LINE) + snare(122, 194, 0.8) + snare(164, 194, 0.8), 'tiền và bẫy', 'money, snares') + cell(206, 152, person(256, 200, 0.55, '#fdba74') + person(294, 194, 0.72, '#93c5fd') + '<rect x="326" y="172" width="24" height="42" rx="5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="4"/>', 'kể người lớn', 'tell an adult', BLUE), 296);

  /* p1: one herd. Antlers: adult male; large without: adult female; small: young. */
  function deer(horn) { return '<path d="M-34,-6 H18 L28,-28 Q44,-32 50,-20 L34,-12 L28,8 L26,30 H18 L16,8 H-20 L-22,30 H-30 L-32,6 Z" fill="#c9966b" stroke="#78350f" stroke-width="2.5"/>' + eye(37, -22, 2.2) + (horn ? path('M31,-29 L24,-52 M27,-42 L16,-46 M36,-31 L44,-54 M41,-44 L52,-48', '#78350f', 4) : ''); }
  function herd() { var s = '<g class="male">' + at(58, 78, 0.95, deer(true)) + '</g>'; [[160, 58], [252, 58], [160, 122], [252, 122]].forEach(function (p) { s += '<g class="female">' + at(p[0], p[1], 0.8, deer(false)) + '</g>'; }); [[330, 44], [370, 78], [330, 106], [370, 138]].forEach(function (p) { s += '<g class="young">' + at(p[0] - 4, p[1], 0.42, deer(false)) + '</g>'; }); return s; }
  var figHerd = card('<rect x="6" y="6" width="388" height="156" rx="12" fill="#ecfccb"/>' + herd() + lab(70, 190, 'đực lớn', 'adult male') + lab(206, 190, 'cái lớn', 'adult females') + lab(342, 190, 'con non', 'young'), 222);
  /* p6: a still from the clip. */
  var figClip = card('<rect x="70" y="12" width="260" height="186" rx="16" fill="#0f172a"/><rect x="82" y="24" width="236" height="162" rx="6" fill="#fef9c3"/>' + at(186, 134, 1.4, loris()) + '<path d="M318,104 H270 Q246,100 236,118 Q234,128 246,126 L262,124 Q252,134 262,140 H318 Z" fill="#fcd9b6" stroke="' + LINE + '" stroke-width="2.5"/>', 210);

  var altRat = q('Một chuột mẹ và một lứa tám chuột con.', 'A mother rat and one litter of eight young.');
  var altEle = q('Voi mẹ và một voi con. Dưới là 22 ô vuông, mỗi ô là một tháng mang thai.', 'A mother elephant and one calf. Below are 22 squares, one for each month of pregnancy.');
  var altSnare = q('Trong rừng có một vòng dây thép treo ở cành cây. Tê tê ở một bên, cầy ở bên kia.', 'In a forest a wire loop hangs from a stick, with a pangolin on one side and a civet on the other.');
  var altSmall = q('Hai đàn cùng mất năm con. Đàn đông có 30 con. Đàn nhỏ có 7 con, chỉ còn lại hai.', 'Two groups each lose five. The large group has 30 animals. The small group has 7, and only two are left.');
  var altBuy = q('Người mua đưa tiền cho chỗ bán một con cầy trong lồng. Mũi tên chỉ tiếp tới ba cái bẫy.', 'A buyer pays for a caged civet. An arrow leads on to three snares.');
  var altCall = q('Một bạn nhỏ đứng cạnh người lớn. Bên cạnh là điện thoại và số 1800 1522.', 'A child stands beside an adult, next to a phone and the number 1800 1522.');

  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b8-wildlife',
    version: 1,
    minutes: 30,
    summary: q('Vì sao có loài mất đi rất nhanh mà đông lại rất lâu, và con làm gì khi thấy thú hoang bị bán hay bị nhốt?', 'Why do some species vanish fast but return slowly, and what do you do when wild animals are sold or caged?'),
    terms: [q('loài nguy cấp', 'endangered species'), q('động vật hoang dã', 'wildlife'), q('quần thể', 'population'), q('sinh sản chậm', 'slow breeding'), q('bẫy dây', 'wire snare'), q('nuôi nhốt', 'captivity'), q('buôn bán trái phép', 'illegal trade'), q('keratin', 'keratin')],
    videos: [
      { kind: 'video', lang: 'vi', source: "Save Vietnam's Wildlife", verified: '2026-12-26', title: q('Tìm hiểu về tê tê, loài thú bị săn bắt nhiều nhất', 'About pangolins, the most hunted mammals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aaPGCsDlCjk' },
      { kind: 'video', lang: 'vi', source: 'Trung tâm Giáo dục Thiên nhiên', verified: '2026-12-26', title: q('1800 1522: bảo vệ động vật hoang dã chỉ bằng một cuộc gọi', '1800 1522: protect wildlife with one phone call (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zU80UC-tU2o' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-26', title: q('Cu li, loài linh trưởng duy nhất có nọc độc (tiếng Anh)', 'Meet the slow loris, the only venomous primate'), url: 'https://www.youtube.com/watch?v=JDqpcHGfJ2I' }
    ],
    steps: {
      hook: {
        scenario: q('Giả sử ở một khu rừng, trước đây bẫy bắt gần hết cả chuột lẫn tê tê. Đội tuần rừng đã gỡ sạch bẫy từ 5 năm trước. Nay chuột chạy khắp nơi, còn tê tê vẫn rất khó gặp.', 'Suppose snares in a forest once caught nearly all the rats and pangolins. Rangers cleared every snare 5 years ago. Now rats run everywhere, yet pangolins are still very hard to find.'),
        prompt: q('Cùng một khu rừng, cùng hết bẫy. Con đoán xem vì sao chỉ có chuột đông trở lại?', 'Same forest, no snares for either. Why do you think only the rats came back?'),
        figure: { svg: figHook, alt: q('Trong rừng có năm con chuột và một con tê tê.', 'Five rats and one pangolin in a forest.') },
        options: [
          { text: q('Chuột khôn hơn nên biết cách tránh kẻ thù', 'Rats are smarter, so they avoid enemies') },
          { text: q('Rừng hết kiến và mối cho tê tê ăn', 'The forest ran out of ants and termites for pangolins') },
          { text: q('Tê tê mẹ sinh con ít và lâu hơn nhiều', 'Pangolin mothers have far fewer young, far less often') }
        ],
        answer: 2,
        reveal: q('Tê tê thường mỗi lứa chỉ sinh một con. Chuột thì đẻ cả đàn, năm nhiều lứa. Vậy hết bẫy rồi, loài đẻ chậm phải chờ bao lâu? Và vì sao người ta vẫn đi đặt bẫy?', 'A pangolin usually has just one baby at a time. Rats have whole litters, many times a year. So how long must a slow breeder wait once the snares are gone? And why do people still set snares?')
      },
      explore: {
        intro: q('Hai trò này cho con đoán chuyện của đàn thú và của khu rừng. Con chọn một câu, đoán, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'In these two games you guess what happens to animals and to the forest. Pick a case, guess, then see the result. Only the first guess of each case counts.'),
        widget: 'b8-wildlife/forest-watch',
        tasks: [
          { id: 'b8wl-t1', auto: true, text: q('Mở Mười năm sau. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ten years later. Get 4 cases right on the first guess.') },
          { id: 'b8wl-t2', auto: true, text: q('Mở Từ chợ tới rừng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open From market to forest. Get 4 cases right on the first guess.') },
          { id: 'b8wl-t3', auto: false, text: q('Con nhớ lại xem đã từng thấy thú rừng bị nhốt hay rao bán chưa, ở ngoài phố hay trên mạng. Nghĩ xong thì đánh dấu.', 'Have you ever seen wild animals caged or offered for sale, in the street or online? Tick when you have thought about it.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Mất thì nhanh, đông lại thì lâu', 'Quick to lose, slow to return'),
            items: [
              { svg: figRat, alt: altRat, text: q('Chuột cống đẻ khoảng 8 con một lứa, mỗi năm nhiều lứa. Vài tháng tuổi, chuột con đã đẻ được.', 'A brown rat has about 8 young in a litter and many litters a year. At a few months old, they can breed too.') },
              { svg: figPang, alt: q('Tê tê mẹ và một tê tê con.', 'A mother pangolin and one baby.'), text: q('Tê tê thường chỉ sinh một con mỗi lứa, sau khoảng sáu tháng mang thai.', 'A pangolin usually has a single baby after about six months of pregnancy.') },
              { svg: figEle, alt: altEle, text: q('Voi mẹ mang thai chừng 22 tháng, sinh một con, rồi nhiều năm sau mới sinh con nữa.', 'An elephant is pregnant for about 22 months, has one calf, and waits years before the next.') },
              { svg: figSnare, alt: altSnare, text: q('Bẫy dây bắt bất cứ con gì giẫm phải. Mỗi năm số mất vượt số sinh thì đàn nhỏ dần.', 'A wire snare catches whatever steps in it. When losses beat births each year, the group shrinks.') },
              { svg: figSmall, alt: altSmall, text: q('Đàn càng nhỏ càng mong manh. Một trận dịch hay một cơn lũ có thể xoá gần hết đàn.', 'The smaller the group, the more fragile. One disease or one flood can wipe out nearly all of it.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Sao la sống ở dãy Trường Sơn. Khoa học biết tới nó năm 1992. Tấm ảnh cuối cùng chụp được trong rừng là từ năm 2013.', 'The saola lives in the Annamite Mountains. Science first learned of it in 1992. The last photo of one in the wild is from 2013.') },
          { type: 'callout', kind: 'myth', text: q('Loài đẻ nhanh thì không bao giờ biến mất? Không đúng. Mất hết chỗ ở và thức ăn thì đẻ nhanh mấy cũng không kịp.', 'Fast breeders can never vanish? Not true. With no home or food left, even fast breeding cannot keep up.') },
          { type: 'check', question: mc('b8wl-c1', 'explain',
            q('Vích là loài rùa biển, mỗi ổ hơn 100 trứng. Có bạn bảo đẻ nhiều thế thì bắt bớt cũng chẳng sao. Vì sao loài này vẫn rất khó đông lại?', 'A green turtle lays more than 100 eggs in a nest. Someone says that with so many eggs, taking a few turtles does no harm. Why is this species still slow to recover?'), [
              [q('Vì rùa mẹ chỉ đẻ đúng một ổ trong cả đời', 'Because a mother lays only one nest in her whole life'), q('Rùa biển sống rất lâu và quay lại bãi cát nhiều lần. Con thử nghĩ tới chuyện xảy ra sau khi trứng nở.', 'Sea turtles live long and return to the beach many times. Think about what happens after the eggs hatch.')],
              [q('Vì trứng rùa phải nằm trong cát nhiều năm', 'Because the eggs must lie in the sand for years'), q('Trứng nở sau khoảng hai tháng thôi. Chuyện khó khăn bắt đầu từ lúc rùa con bò ra biển.', 'They hatch in about two months. The hard part begins when the hatchlings crawl to the sea.')],
              [q('Vì rất ít rùa con sống được tới lúc trưởng thành', 'Because very few hatchlings survive to become adults'), q('Chim, cua, cá ăn mất phần lớn rùa con. Đếm trứng thôi thì chưa đủ.', 'Birds, crabs and fish eat most of the hatchlings. Counting eggs is not enough.'), true],
              [q('Vì rùa con lớn quá nhanh nên thiếu thức ăn', 'Because hatchlings grow too fast and run out of food'), q('Vích lớn rất chậm. Con xem lại xem vế này có khớp với một loài sống tới mấy chục năm không.', 'Green turtles grow very slowly. Does this fit an animal that lives for decades?')]
            ], q('NOAA ước chừng một nghìn rùa con mới có một con lớn thành rùa trưởng thành, có khi còn ít hơn. Vích cái phải 25 tới 35 năm mới đẻ lứa đầu, nên mất một rùa mẹ là mất rất nhiều.', 'NOAA estimates that about one hatchling in a thousand becomes an adult, perhaps fewer. A female needs 25 to 35 years before her first eggs, so losing one mother is a heavy loss.')) },
          {
            type: 'chain',
            title: q('Từ người mua tới khu rừng', 'From the buyer to the forest'),
            items: [
              { svg: figBuy, alt: altBuy, text: q('Có người trả tiền thì có người đi bắt. Càng nhiều người mua thú hoang, trong rừng càng nhiều bẫy.', 'When someone pays, someone goes hunting. The more people buy wild animals, the more snares there are.') },
              { svg: figKera, alt: q('Móng tay người, sừng tê giác và một chiếc vảy tê tê, đều là keratin.', 'A human fingernail, a rhino horn and a pangolin scale, all keratin.'), text: q('Vảy tê tê và sừng tê giác là keratin, giống móng tay. Chưa có bằng chứng khoa học tốt là chúng chữa được bệnh.', 'Pangolin scales and rhino horn are keratin, like nails. There is no good scientific evidence that they cure disease.') },
              { svg: figHome, alt: q('Con cầy bị nhốt trong lồng ở trong nhà. Mầm bệnh bay về phía một người đứng gần.', 'A civet in a cage inside a house. Germs drift towards a person nearby.'), text: q('Thú hoang bị nhốt không sống như ở rừng được, dễ ốm. Chúng có thể cắn và truyền bệnh sang người.', 'Caged wild animals cannot live as they do in the forest and often fall ill. They may bite and pass on diseases.') },
              { svg: figFarm, alt: q('Bên trái, trại nuôi có sáu con rùa sau song sắt. Bên phải, trong rừng chỉ có một con rùa.', 'On the left, a farm with six turtles behind bars. On the right, only one turtle in the forest.'), text: q('Trại nuôi thú để bán không tự làm rừng đông thú lại. Thú trong trại vẫn ở trong trại.', 'A farm that breeds animals to sell does not refill the forest by itself. Farm animals stay on the farm.') },
              { svg: figCall, alt: altCall, text: q('Luật nước ta cấm săn, nhốt, buôn bán trái phép loài nguy cấp. Đường dây nóng 1800 1522 nhận tin báo miễn phí.', 'Vietnamese law bans illegal hunting, caging and trading of endangered species. The free hotline 1800 1522 takes reports.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Mua con thú ở chợ rồi thả là cứu nó? Người bán có tiền sẽ đi bắt con khác. Muốn giúp thì đừng mua, hãy báo tin.', 'Buying an animal at the market to free it saves it? The seller now has money to catch another. To help, do not buy: report it.') },
          { type: 'callout', kind: 'warning', text: q('Con không chạm vào thú hoang, kể cả con bị thương. Không cãi, không đi theo, không chụp lén người bán. Báo người lớn con tin cậy.', 'Never touch a wild animal, even an injured one. Do not argue with, follow or secretly film a seller. Tell an adult you trust.') },
          { type: 'check', question: mc('b8wl-c2', 'explain',
            q('Sổ một trại rùa (giả sử): 20 rùa mẹ, mỗi con đẻ nhiều nhất 6 trứng một năm, không mua thêm. Năm ngoái trại bán 500 rùa con. Con nhận xét thế nào?', 'The records of a turtle farm (assumed) say: 20 mothers, at most 6 eggs each a year, no turtles bought. Last year it sold 500 young turtles. What do you conclude?'), [
              [q('Trại chăm rùa rất khéo nên rùa mẹ đẻ nhiều', 'The farm is so skilful that its turtles lay more'), q('Con nhân thử số rùa mẹ với số trứng nhiều nhất, rồi so với số đã bán.', 'Multiply the mothers by the most eggs each can lay, then compare with the number sold.')],
              [q('Các con số không khớp, cần kiểm tra nguồn gốc rùa', 'The numbers do not fit, so check where they came from'), q('20 rùa mẹ có nhiều nhất 120 trứng mỗi năm. Phần còn lại từ đâu ra?', 'Twenty mothers lay at most 120 eggs a year. Where did the rest come from?'), true],
              [q('Trại bán được nhiều nên rùa ngoài rừng chắc đang an toàn', 'With so many sold, wild turtles must now be safe'), q('Sổ này không nói gì về rừng. Con xem các con số trong sổ có hợp nhau không đã.', 'These records say nothing about the forest. First see whether the numbers agree with each other.')],
              [q('Chắc chắn cả 500 con đều bị bắt trong rừng ra', 'All 500 were certainly caught in the forest'), q('Trại có rùa mẹ, nên có thể một phần nở ở trại thật. Sổ này đủ để nói chắc chắn như vậy chưa?', 'The farm has mothers, so some may really have hatched there. Are these records enough to be so sure?')]
            ], q('Có nơi trộn thú bắt từ rừng vào rồi khai là thú nuôi. Vì vậy lời người bán nói “hàng nuôi” chưa đủ. Kết luận cuối cùng là việc của cơ quan kiểm tra.', 'Some places mix in animals caught in the wild and declare them as farmed. So a seller’s word that they are “farmed” is not enough. The final verdict is for the inspectors.')) }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn hình: voi mẹ với một voi con, đàn chỉ còn hai con, tiền dẫn tới bẫy, bạn nhỏ và người lớn gọi điện.', 'Four pictures: an elephant with one calf, a group with two left, money leading to snares, a child and an adult with a phone.') },
        keyPoints: [
          { svg: figEle, alt: altEle, text: q('Loài đẻ ít, lớn chậm thì đông lại rất lâu.', 'Species that breed and grow slowly recover slowly.') },
          { svg: figSnare, alt: altSnare, text: q('Số mất vượt số sinh thì đàn nhỏ dần.', 'When losses beat births, the group shrinks.') },
          { svg: figSmall, alt: altSmall, text: q('Đàn còn quá ít thì một rủi ro cũng nguy hiểm.', 'For a tiny group, a single accident is dangerous.') },
          { svg: figBuy, alt: altBuy, text: q('Còn người mua thú hoang thì còn người đi bẫy.', 'While people buy wild animals, others set snares.') },
          { svg: figCall, alt: altCall, text: q('Không mua, không chạm. Báo người lớn, gọi 1800 1522.', 'Do not buy or touch. Tell an adult, call 1800 1522.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Con đã biết quần thể có số lượng và nhóm tuổi. Ở đây con thấy vì sao có quần thể mất đi thì rất khó trở lại.', 'You know a population has a size and age groups. Here you see why some populations struggle to return.') },
          { lesson: 'b8-environment', note: q('Bài đó nói vì sao cần giữ rừng và các loài. Bài này đi tiếp tới việc con làm được khi một loài bị buôn bán.', 'That lesson showed why forests and species need protecting. This one goes on to what you can do when a species is traded.') },
          { lesson: 'b6-biodiversity', note: q('Con đã học vì sao cần giữ nhiều loài. Bài này cho thấy một loài hiếm đi thì cần rất lâu mới đông trở lại.', 'You have learned why variety of life matters. This lesson shows how long a rare species needs to return.') }
        ]
      },
      practice: {
        questions: [
          mc('b8wl-p1', 'connect',
            q('Hình là cả một đàn thú (giả sử), sống tách hẳn các đàn khác. Nhớ lại sinh sản hữu tính ở lớp 7: chỉ mất một con thôi, mất con nào thì vài năm tới đàn khó có thêm con nhất?', 'The picture shows a whole herd (assumed), cut off from all others. Recall sexual reproduction from grade 7: if just one animal is lost, whose loss would most stop new births for a few years?'), [
              [q('Một con cái lớn', 'An adult female'), q('Mất một con cái lớn thì bớt con non thật. Nhưng còn mấy con cái lớn khác trong hình?', 'That would mean fewer young. But how many other adult females are in the picture?')],
              [q('Một con non sắp lớn', 'A young one'), q('Con non chưa sinh sản được trong vài năm tới. Con xem ai đang có thể sinh con.', 'It will not breed for a few years yet. Look at which animals can have young now.')],
              [q('Con nào cũng như nhau', 'All the same'), q('Muốn có con non thì cần những ai? Con đếm từng nhóm trong hình.', 'Who is needed to have young? Count each group in the picture.')],
              [q('Con đực lớn', 'The adult male'), q('Cả đàn chỉ có một con đực lớn, và không đàn nào ở gần để có con khác đến thay.', 'There is only one adult male, and no herd nearby to send another.'), true]
            ], q('Đàn chín con nghe không quá ít, nhưng số con đang sinh sản được mới quan trọng. Đàn càng nhỏ, đực cái càng dễ lệch nhau chỉ vì một chuyện rủi.', 'Nine animals may not sound so few, but what matters is how many can breed. In a small herd, one accident can upset the balance of males and females.'),
            { svg: figHerd, alt: q('Trong đàn có một con đực có sừng, bốn con cái lớn và bốn con non.', 'A herd with one adult male with antlers, four adult females and four young.') }),
          {
            id: 'b8wl-p2', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một đàn voi có 40 con cái trưởng thành, trung bình 5 năm mỗi con sinh một voi con. Mỗi năm đàn có 3 con chết già hoặc bệnh và 11 con chết vì bẫy. Mỗi năm đàn giảm mấy con?', 'Suppose a herd has 40 adult female elephants, each having one calf every 5 years on average. Each year 3 elephants die of age or illness and 11 die in snares. By how many does the herd shrink each year?'),
            answer: 6, tolerance: 0.01, unit: q('con', 'elephants'),
            wrongFeedback: q('Trước hết con tìm số voi con sinh ra trong một năm của cả đàn. Sau đó so với tổng số voi chết trong năm.', 'First find how many calves the whole herd has in one year. Then compare with all the deaths in that year.'),
            explain: q('Mỗi năm có 40 : 5 = 8 voi con. Số chết là 3 + 11 = 14, nên đàn giảm 14 − 8 = 6 con. Không có bẫy thì đàn này đã tăng 8 − 3 = 5 con.', 'There are 40 : 5 = 8 calves a year. Deaths are 3 + 11 = 14, so the herd shrinks by 14 − 8 = 6. Without snares it would have grown by 8 − 3 = 5.')
          },
          mc('b8wl-p3', 'what-if',
            q('Giả sử một đàn thú có 30 con cái trưởng thành. Một năm, bẫy bắt mất 10 con cái ấy, cũng có 10 con non ra đời. Loài này 8 tuổi mới sinh sản. Vài năm tới, số con sinh ra mỗi năm thế nào?', 'Suppose a herd has 30 adult females. In one year snares take 10 of them, and exactly 10 young are born. This species breeds only from age 8. Over the next few years, what happens to yearly births?'), [
              [q('Ít đi, dù tổng số con của đàn vẫn như cũ', 'They fall, though the herd is the same size'), q('Con non mới sinh phải nhiều năm nữa mới thay được những con mẹ đã mất.', 'The newborns need many years before they can replace the lost mothers.'), true],
              [q('Như cũ, vì mất bao nhiêu đã có bấy nhiêu', 'Unchanged, since every loss has been replaced'), q('Số con thì bù đủ. Nhưng 10 con mới sinh có sinh sản được ngay năm sau không?', 'The number is made up. But can the 10 newborns have young next year?')],
              [q('Nhiều lên, vì đàn nay có nhiều con non hơn', 'They rise, because the herd has more young now'), q('Con xem lại loài này mấy tuổi mới sinh sản. Từ giờ tới lúc đó, ai sinh con?', 'Check the age at which this species breeds. Until then, who has the young?')],
              [q('Bằng không, vì đàn không còn con cái trưởng thành', 'They stop, because no adult females are left'), q('Lúc đầu có 30 con, mất 10. Con tính xem còn bao nhiêu.', 'There were 30 and 10 were lost. Work out how many remain.')]
            ], q('Đếm tổng số con chưa đủ để biết đàn khoẻ hay yếu. Người làm bảo tồn còn phải biết có bao nhiêu con đang tuổi sinh sản.', 'Counting the total is not enough to judge a herd. Conservationists also need to know how many are of breeding age.')),
          mc('b8wl-p4', 'find-error',
            q('Một bài đăng bán hàng viết: “Bà tôi bị ho, uống bột vảy tê tê, 10 ngày sau hết ho. Vậy là vảy tê tê chữa được ho.” Chỗ sai lớn nhất trong cách lập luận này là gì?', 'A sales post says: “My grandmother had a cough, took pangolin scale powder, and 10 days later it was gone. So pangolin scales cure coughs.” What is the biggest error in this reasoning?'), [
              [q('Không ghi rõ bà uống mỗi ngày bao nhiêu bột', 'It does not say how much powder she took a day'), q('Thêm số gam vào thì con đã biết nhờ đâu bà hết ho chưa?', 'If the amount were given, would you then know why the cough went away?')],
              [q('10 ngày là quá lâu, thuốc tốt phải nhanh hơn', '10 days is too long, as good medicine works faster'), q('Nhanh hay chậm chưa cho biết nguyên nhân. Con nghĩ xem nếu bà không uống gì thì sao.', 'Fast or slow does not show the cause. What if she had taken nothing?')],
              [q('Khỏi sau khi uống chưa có nghĩa là khỏi nhờ uống', 'Getting well after it does not mean because of it'), q('Nhiều cơn ho tự hết sau ít ngày. Bài đăng không so với người không uống.', 'Many coughs clear up by themselves. The post makes no comparison with people who took nothing.'), true],
              [q('Bà nên uống vảy của tê tê nuôi thì mới đúng luật', 'She should have used scales from farmed pangolins'), q('Đổi nguồn vảy có làm lập luận “uống xong thì khỏi” đúng hơn không?', 'Would a different source make the claim “took it, then got well” any stronger?')]
            ], q('Muốn biết một thứ có chữa bệnh không, phải so hai nhóm người giống nhau, một nhóm dùng, một nhóm không. Ho kéo dài thì đi khám, đừng nghe bài đăng bán hàng.', 'To learn whether something works, compare two similar groups, one that takes it and one that does not. For a lasting cough, see a doctor, not a sales post.')),
          {
            id: 'b8wl-p5', type: 'order', kind: 'real-world',
            prompt: q('Đang ăn trưa cùng dì, con thấy quán nhốt một con cầy rừng trong lồng gần bếp. Con xếp các việc theo thứ tự an toàn.', 'At lunch with your aunt, you see a wild civet in a cage near the restaurant kitchen. Put the steps in a safe order.'),
            items: [
              { text: q('Ngồi yên ở bàn, không lại gần lồng, nhìn xem quán tên gì', 'Stay at the table, keep away from the cage, note the restaurant’s name') },
              { text: q('Ra khỏi quán rồi mới kể cho dì điều con thấy', 'Once outside, tell your aunt what you saw') },
              { text: q('Dì gọi 1800 1522, báo tên quán, địa chỉ và giờ thấy', 'Your aunt calls 1800 1522 with the name, address and time') },
              { text: q('Người trực chuyển tin cho cơ quan chức năng', 'The hotline passes the report to the authorities') },
              { text: q('Cơ quan chức năng tới quán kiểm tra giấy tờ, nguồn gốc', 'Officials visit to check the papers and the animal’s origin') }
            ],
            wrongFeedback: q('Con nghĩ xem việc nào phải xong thì việc sau mới làm được. Muốn gọi báo thì dì cần biết gì trước?', 'Think about which step must be finished before the next can start. What must your aunt know before she calls?'),
            explain: q('ENV nghe máy từ thứ Hai tới thứ Sáu, 8 giờ tới 17 giờ 30. Ngoài giờ đó, người lớn báo kiểm lâm hoặc công an nơi ấy. Có giấy phép hay không là việc của người kiểm tra, con không cần tự hỏi quán.', 'ENV answers Monday to Friday, 8:00 to 17:30. Outside those hours, an adult can tell the local rangers or police. Whether there is a permit is for officials to check; you need not ask the restaurant.')
          },
          mc('b8wl-p6', 'explain',
            q('Trong một clip, con cu li giơ hai tay lên đầu khi bị gãi. Người xem khen: “Nó thích lắm!” Cu li có tuyến độc ở cánh tay, nó liếm tuyến ấy trước khi cắn. Động tác giơ tay cho biết gì?', 'In a clip, a slow loris raises both arms while being tickled. Viewers say: “It loves it!” Lorises have a venom gland on the arm, which they lick before biting. What does raising the arms tell you?'), [
              [q('Nó đang vui và muốn được gãi thêm một lúc nữa', 'It is happy and wants more tickling'), q('Đó là cách hiểu theo con người. Con nối động tác này với chỗ có tuyến độc xem.', 'That is how a human might mean it. Link the movement to where the venom gland is.')],
              [q('Nó thấy bị đe doạ và đang sẵn sàng tự vệ', 'It feels threatened and is ready to defend itself'), q('Giơ tay thì miệng với tới tuyến độc rất nhanh.', 'With its arms up, its mouth can reach the gland at once.'), true],
              [q('Nó vừa ngủ dậy nên vươn vai cho khỏi mỏi', 'It has just woken up and is having a stretch'), q('Nếu chỉ vươn vai thì sao nó giữ nguyên thế ấy đúng lúc bị chạm vào?', 'If it were only a stretch, why would it hold this pose just when it is touched?')],
              [q('Nó đã quen người nên không còn là thú hoang', 'It is used to people and no longer a wild animal'), q('Ở với người lâu thì tuyến độc và thói quen của loài có mất đi không?', 'Does living with people remove the venom gland or the habits of the species?')]
            ], q('Đừng đoán ý thú hoang theo nét mặt người. Clip kiểu này còn làm nhiều người muốn nuôi cu li. Con đừng chia sẻ, hãy nhờ người lớn báo cáo clip.', 'Do not read wild animals as if they were people. Clips like this also make many viewers want a loris. Do not share it; ask an adult to report it.'),
            { svg: figClip, alt: q('Màn hình có một con cu li mắt to, hai tay giơ quá đầu, bên cạnh là một bàn tay người.', 'A screen shows a big-eyed loris with both arms above its head and a human hand beside it.') })
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học để giữ một đàn thú, giữ kín một chỗ ở và trả lời một lời rủ mua.', 'Use what you have learned to protect a herd, keep a hiding place secret and answer an offer to buy.'),
        mission: q('Cùng bố mẹ lưu số 1800 1522 vào điện thoại của người lớn. Rồi cả nhà nói với nhau một câu lịch sự để từ chối khi có người mời ăn hay mua thú rừng.', 'With your parents, save 1800 1522 in an adult’s phone. Then agree on one polite sentence your family can use to refuse when someone offers wild meat or a wild animal.'),
        questions: [
          mc('b8wl-a1', 'real-world',
            q('Giả sử một khu rừng từng có 200 con mang lớn. Nhờ gỡ bẫy, sau 3 năm đàn mang từ 40 lên 43 con. Có người đề nghị: “Đàn tăng rồi, thôi đi tuần cho đỡ tốn.” Nên chọn cách nào?', 'Suppose a forest once had 200 large muntjac deer. Thanks to snare removal, the herd grew from 40 to 43 in 3 years. Someone says: “It is growing, so stop the patrols and save money.” What is best?'), [
              [q('Thôi đi tuần, vì đàn đã tăng thì sẽ tự tăng mãi', 'Stop, since a growing herd will keep growing'), q('Đàn tăng là nhờ điều gì? Bỏ điều ấy đi thì chuyện gì quay lại?', 'What made the herd grow? If you take that away, what comes back?')],
              [q('Đi tuần hết năm nay rồi chuyển người đi rừng khác', 'Patrol until the year ends, then move the team'), q('3 năm mới thêm được 3 con. Thêm vài tháng nữa thì đổi được bao nhiêu?', 'It took 3 years to gain 3 animals. How much would a few more months change?')],
              [q('Thôi đi tuần 3 năm, thấy đàn giảm thì làm lại', 'Stop for 3 years and restart if the herd shrinks'), q('Bẫy đặt thì nhanh. Đợi tới lúc đếm thấy giảm, đàn mất bao nhiêu năm để có lại số đó?', 'Snares are quick to set. By the time you count a drop, how many years would it take to win those animals back?')],
              [q('Đi tuần tiếp nhiều năm và đếm lại đàn đều đặn', 'Keep patrolling for years and count regularly'), q('Đàn mới có 43 con so với 200 con ngày trước, mỗi năm chỉ thêm khoảng một con.', 'The herd has 43 animals against 200 before, and gains only about one a year.'), true]
            ], q('Ở hai khu bảo tồn Sao la tại Huế và Quảng Nam (nay thuộc Đà Nẵng), đội tuần rừng, có cả người dân địa phương, đã gỡ hơn 118 000 bẫy trong 11 năm. Bẫy bớt đi rõ rệt nhưng chưa hết.', 'In two saola reserves in Hue and Quang Nam (now part of Da Nang), patrol teams that include local people removed over 118,000 snares in 11 years. Snares became clearly fewer, but they are not gone.')),
          mc('b8wl-a2', 'real-world',
            q('Đi rừng cùng bố, con chụp được một con tê tê từ xa. Ảnh trong điện thoại có lưu sẵn vị trí. Cả lớp chắc sẽ thích lắm. Con nên làm gì?', 'Walking in a forest with your dad, you photograph a pangolin from far away. The phone saves the location with the photo. Your class would love it. What should you do?'), [
              [q('Nhờ bố gửi ảnh và vị trí cho kiểm lâm, không đăng nơi chụp', 'Ask Dad to send photo and place to the rangers; never post where'), q('Người bảo vệ rừng cần biết chỗ ấy, còn người lạ trên mạng thì không.', 'The people who guard the forest need the place. Strangers online do not.'), true],
              [q('Đăng ảnh kèm tên khu rừng để nhiều người tới cùng bảo vệ', 'Post it with the name of the forest so that many come to protect it'), q('Trong số người đọc được tên khu rừng, có thể có ai nữa?', 'Who else might be among the people who read the name of the forest?')],
              [q('Chỉ gửi vào nhóm lớp kèm bản đồ và dặn các bạn giữ kín', 'Send it only to the class group with a map and ask them to keep quiet'), q('Ảnh đã gửi đi thì ai cũng chuyển tiếp được. Con còn giữ kín được không?', 'Once sent, anyone can pass it on. Could you still keep it secret?')],
              [q('Xoá ảnh rồi không kể cho ai, như thế là an toàn nhất cho nó', 'Delete it and tell no one, which is the safest thing for the animal'), q('Không ai biết thì kẻ xấu không biết. Nhưng người cần đi gỡ bẫy quanh đó cũng có biết đâu.', 'Then no hunter knows. But neither do the people who could clear snares around there.')]
            ], q('Muốn khoe với lớp, con gửi ảnh đã tắt vị trí và chỉ nói “trong một khu rừng”. Các tổ chức bảo tồn cũng khuyên làm vậy.', 'To show your class, share the photo with the location turned off and just say “in a forest”. Conservation groups advise the same.')),
          {
            id: 'b8wl-a3', type: 'open', kind: 'explain',
            prompt: q('Chú Hải nhắn: “Trên mạng có người bán rái cá con, dễ thương lắm! Họ bảo là rái cá nuôi, có giấy đàng hoàng. Chú mua tặng cháu nhé?” Con viết tin nhắn trả lời chú.', 'Uncle Hai texts: “Someone online is selling baby otters, so cute! They say it is farmed and has papers. Shall I buy you one?” Write your reply.'),
            points: [
              q('Cảm ơn chú và nói rõ là đừng mua. Có người mua thì họ lại đi bắt thêm.', 'Thank him and clearly say not to buy. Buyers make sellers catch more.'),
              q('Nói vì sao: rái cá khổ khi bị nhốt, có thể lây bệnh. Lời người bán chưa đủ để tin.', 'Say why: otters suffer in captivity and may spread disease. A seller’s word is not proof.'),
              q('Nêu một việc an toàn: không nhắn cãi người bán, nhờ chú gọi 1800 1522 báo bài đăng.', 'Give one safe action: do not argue with the seller; ask him to report the post to 1800 1522.')
            ],
            model: q('Cháu cảm ơn chú, nhưng chú đừng mua nhé. Rái cá cần sông nước, bị nhốt thì khổ, nó còn có thể cắn và lây bệnh. Họ bảo là rái cá nuôi nhưng mình đâu biết chắc. Có người mua là họ lại bắt thêm. Chú đừng cãi với họ, chỉ cần chụp lại bài đăng rồi gọi 1800 1522 giúp cháu nhé.', 'Thank you, Uncle, but please do not buy it. Otters need rivers; they suffer in a cage, and they can bite and pass on diseases. The seller says it is farmed, but we cannot be sure. If people buy, they will catch more. Please do not argue with them; just take a screenshot and call 1800 1522 for me.'),
            explain: q('Hai loài rái cá châu Á hay bị rao bán đã vào Phụ lục I của CITES, tức là cấm buôn bán quốc tế vì mục đích thương mại. Từ chối lịch sự và báo tin là đủ, việc còn lại của người có trách nhiệm.', 'The two Asian otters most often offered for sale are in Appendix I of CITES, which bans commercial international trade. A polite no and a report are enough; the rest is for the authorities.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b8wl-r1', front: q('Vì sao tê tê, voi, vích khó đông trở lại?', 'Why are pangolins, elephants and green turtles slow to recover?'), back: q('Chúng sinh ít con, lớn chậm hoặc rất ít con non sống sót. Mất một con trưởng thành phải nhiều năm mới bù được.', 'They have few young, grow slowly or lose most of their young. One lost adult takes many years to replace.') },
          { id: 'b8wl-r2', front: q('Khi nào một quần thể nhỏ dần?', 'When does a population shrink?'), back: q('Khi số con chết và bị bắt mỗi năm nhiều hơn số con sinh ra. Phải tính cả số con đang tuổi sinh sản.', 'When more animals die or are caught each year than are born. The number of breeding age matters too.') },
          { id: 'b8wl-r3', front: q('Vì sao không nên mua thú hoang, dù là để thả?', 'Why not buy a wild animal, even to set it free?'), back: q('Tiền của người mua khiến người bán đi bắt thêm con khác. Hãy báo tin thay vì mua.', 'The buyer’s money makes the seller catch more. Report it instead of buying.') },
          { id: 'b8wl-r4', front: q('Vảy tê tê, sừng tê giác có chữa được bệnh không?', 'Do pangolin scales or rhino horn cure disease?'), back: q('Chưa có bằng chứng khoa học tốt nào. Chúng là keratin, giống móng tay.', 'There is no good scientific evidence. They are keratin, like fingernails.') },
          { id: 'b8wl-r5', front: q('Thấy thú hoang bị nhốt hay rao bán, con làm gì?', 'What do you do if you see a wild animal caged or for sale?'), back: q('Không lại gần, không chạm, không cãi. Kể cho người lớn tin cậy để gọi 1800 1522. Không đăng nơi ở của thú hiếm.', 'Keep away, do not touch or argue. Tell a trusted adult, who can call 1800 1522. Never post where a rare animal lives.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
