/*
 * c8-circuit-etch — Grade 8 Chemistry extension lesson (v1)
 * Sources consulted (read 2026-12-31; https:// omitted for non-YouTube URLs per tool policy):
 * - Royal Society of Chemistry (RSC) [trích]:
 *   edu.rsc.org/feature/trade-secrets--how-to-make-a-printed-circuit-board-/3007415.article
 *   (copper-clad board, mask, removing exposed copper, 2FeCl3 + Cu -> 2FeCl2 + CuCl2, warming/agitation speeds up)
 * - Verbelen, Erasmus University College Brussels [trích]:
 *   www.ijeir.org/administrator/components/com_jresearch/files/publications/IJEIR-454%20Final%20N.pdf
 *   (typical copper layer 35 micrometres; 2FeCl3 + Cu -> 2FeCl2 + CuCl2; spent solution harms environment)
 * - Copper recovery with scrap iron [trích]:
 *   www.longdom.org/open-access/recycling2018-usingironfilingsfor-copperrecovery-fromspent-copper-etching-solution-by-cementation-process.pdf
 *   (about 99% copper recovered from spent etching wastewater)
 * - Safety: rinse skin/eyes >= 15 min (medlineplus.gov/ency/article/002492.htm),
 *   poisoning / breathing trouble call emergency (www.nhs.uk/conditions/poisoning/),
 *   emergency numbers 115 or 113 (QĐ 1166/QĐ-TTg).
 * - Videos verified 2027-01-02:
 *   VI (ĐiệnTử Quang Thắng): https://www.youtube.com/watch?v=5aZ_8EbSiDM
 *   EN (MPBxChange): https://www.youtube.com/watch?v=PCDWXgmtLs4
 * - All assumed practice/explore scenarios are clearly marked "giả sử".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function q(vi, en) { return { vi: vi, en: en }; }
  function card(w, h, inner) { return KL.svg.card(inner, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

  function drawCrossSection(x, y, w, mode) {
    /* Bottom-to-top: light green base, orange-brown copper, dark blue ink */
    var g = '';
    g += '<rect x="' + x + '" y="' + (y + 24) + '" width="' + w + '" height="22" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>';
    if (mode === 'full') {
      g += '<rect x="' + x + '" y="' + (y + 12) + '" width="' + w + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
    } else if (mode === 'masked') {
      g += '<rect x="' + x + '" y="' + (y + 12) + '" width="' + w + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
      g += '<rect x="' + (x + w * 0.18) + '" y="' + (y + 5) + '" width="' + (w * 0.24) + '" height="7" fill="#1e3a8a"/>';
      g += '<rect x="' + (x + w * 0.58) + '" y="' + (y + 5) + '" width="' + (w * 0.24) + '" height="7" fill="#1e3a8a"/>';
    } else if (mode === 'etched') {
      g += '<rect x="' + (x + w * 0.18) + '" y="' + (y + 12) + '" width="' + (w * 0.24) + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
      g += '<rect x="' + (x + w * 0.58) + '" y="' + (y + 12) + '" width="' + (w * 0.24) + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
      g += '<rect x="' + (x + w * 0.18) + '" y="' + (y + 5) + '" width="' + (w * 0.24) + '" height="7" fill="#1e3a8a"/>';
      g += '<rect x="' + (x + w * 0.58) + '" y="' + (y + 5) + '" width="' + (w * 0.24) + '" height="7" fill="#1e3a8a"/>';
    } else if (mode === 'done') {
      g += '<rect x="' + (x + w * 0.18) + '" y="' + (y + 12) + '" width="' + (w * 0.24) + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
      g += '<rect x="' + (x + w * 0.58) + '" y="' + (y + 12) + '" width="' + (w * 0.24) + '" height="12" fill="#d97706" stroke="#92400e" stroke-width="1.2"/>';
    }
    return g;
  }

  function figHook() {
    var s = '<rect width="400" height="214" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="24" y="18" width="256" height="114" rx="10" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
    s += '<path d="M 48 44 L 120 44 L 144 68 L 250 68" stroke="#d97706" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += '<path d="M 48 102 L 154 102 L 176 82 L 250 82" stroke="#d97706" stroke-width="7" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="48" cy="44" r="6" fill="#d97706"/>';
    s += '<circle cx="250" cy="68" r="6" fill="#d97706"/>';
    s += '<circle cx="48" cy="102" r="6" fill="#d97706"/>';
    s += '<circle cx="250" cy="82" r="6" fill="#d97706"/>';
    s += '<rect x="296" y="18" width="84" height="114" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(338, 84, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 166, 'Đường đồng đều tăm tắp', 'Exact copper tracks', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 214, s);
  }

  function figRealNum() {
    var s = '<rect width="400" height="208" rx="14" fill="#f1f5f9"/>';
    s += t(200, 30, 'Số thật ở xưởng mạch', 'Real workshop numbers', { size: 22, weight: 700, fill: '#0f172a' });
    s += '<rect x="20" y="62" width="360" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += t(200, 86, 'Đồng ~35 phần nghìn mm', 'Copper ~35/1000 mm', { size: 22, weight: 700, fill: '#78350f' });
    s += '<rect x="20" y="132" width="360" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += t(200, 154, 'Vụn sắt thu ~99% đồng', 'Scrap iron saves ~99%', { size: 22, weight: 700, fill: '#0c4a6e' });
    return card(400, 208, s);
  }

  function figChainStep1() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawCrossSection(70, 50, 260, 'masked');
    s += t(200, 148, 'Phủ đồng, in mực che lên', 'Copper base with ink mask', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainStep2() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="34" y="18" width="332" height="100" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>';
    s += '<rect x="44" y="34" width="312" height="76" rx="6" fill="#fde68a"/>';
    s += drawCrossSection(80, 54, 240, 'etched');
    s += t(200, 148, 'FeCl₃ làm tan phần đồng hở', 'FeCl₃ dissolves bare copper', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainStep3() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawCrossSection(70, 50, 260, 'done');
    s += t(200, 148, 'Tẩy mực, đường đồng lộ ra', 'Ink off, copper stays', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainWaste1() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="44" y="18" width="312" height="100" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="54" y="40" width="292" height="68" rx="6" fill="#a7f3d0"/>';
    s += '<polygon points="116,102 150,74 176,102" fill="#64748b"/>';
    s += '<polygon points="216,102 250,72 280,102" fill="#d97706"/>';
    s += KL.svg.arrow(176, 86, 214, 86, '#0f172a', 3.5);
    s += t(200, 148, 'Vụn sắt lấy lại đồng', 'Scrap iron saves copper', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainWaste2() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="20" width="368" height="96" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += t(200, 62, 'Fe + CuCl₂ → FeCl₂ + Cu', 'Fe + CuCl₂ -> FeCl₂ + Cu', { size: 22, weight: 700, fill: '#0c4a6e' });
    s += t(200, 148, 'Gom nước thải, không đổ cống', 'Collect waste, never dump', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figMyth1() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="160" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawCrossSection(34, 48, 132, 'full');
    s += KL.svg.arrow(186, 68, 214, 68, '#0284c7', 3.5);
    s += '<rect x="220" y="18" width="160" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawCrossSection(234, 48, 132, 'done');
    s += t(200, 152, 'Không dán: bỏ bớt đồng thừa', 'Not glued: extra removed', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figMyth2() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/>';
    s += drawCrossSection(70, 50, 260, 'masked');
    s += t(200, 152, 'Mực chỉ chắn dung dịch chạm', 'Ink only blocks contact', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figModel() {
    var s = '<rect width="400" height="184" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="20" width="174" height="86" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2"/>';
    s += t(103, 56, 'Muối FeCl₃', 'FeCl₃ bath', { size: 22, weight: 700, fill: '#78350f' });
    s += '<rect x="210" y="20" width="174" height="86" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += t(297, 56, 'Loại khác', 'Other baths', { size: 22, weight: 700, fill: '#0c4a6e' });
    s += t(200, 142, 'Xưởng có nhiều cách chọn', 'Workshops have choices', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 184, s);
  }

  function figSafety() {
    var s = '<rect width="400" height="196" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>';
    s += '<rect x="24" y="22" width="152" height="94" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>';
    s += '<path d="M 100 38 Q 124 70 100 104 Q 76 70 100 38 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>';
    s += '<rect x="224" y="22" width="152" height="94" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>';
    s += t(300, 66, '115, 113', '115, 113', { size: 22, weight: 800, fill: '#991b1b' });
    s += t(200, 150, 'Rửa 15 phút; 115 hoặc 113', 'Rinse 15 min; 115 or 113', { size: 22, weight: 700, fill: '#991b1b' });
    return card(400, 196, s);
  }

  function figC1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="236" height="104" rx="10" fill="#fde68a" stroke="#94a3b8" stroke-width="2"/>';
    /* Narrower copper than ink */
    s += '<rect x="44" y="84" width="188" height="20" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>';
    s += '<rect x="92" y="72" width="32" height="12" fill="#d97706"/>';
    s += '<rect x="164" y="72" width="32" height="12" fill="#d97706"/>';
    s += '<rect x="80" y="64" width="56" height="8" fill="#1e3a8a"/>';
    s += '<rect x="152" y="64" width="56" height="8" fill="#1e3a8a"/>';
    s += '<rect x="272" y="20" width="108" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(326, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Ngâm lâu gấp 3: sao ốm?', '3x longer: why thinner?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figC2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="34" y="54" width="138" height="54" rx="6" fill="#fde68a"/>';
    s += '<rect x="214" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="228" y="54" width="138" height="54" rx="6" fill="#f59e0b"/>';
    s += t(200, 158, 'Thử riêng nhiệt độ ra sao?', 'How to test temperature?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += drawCrossSection(48, 52, 174, 'masked');
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Chuyện nào cùng cách che?', 'Which uses the same shield?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="32" y="48" width="206" height="64" rx="6" fill="#fde68a"/>';
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Bay hơi có ra miếng đồng?', 'Evaporate: get copper back?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP3() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="32" y="48" width="206" height="64" rx="6" fill="#a7f3d0"/>';
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Dùng mãi 1 khay: sao?', 'Reuse 1 tray: what happens?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP4() {
    var s = '<rect width="400" height="222" rx="14" fill="#f1f5f9"/>';
    var tiles = [
      [10, 16, 'Tổng: 25,6 g', 'Total: 25.6 g'],
      [204, 16, 'Giữ: 6,4 g', 'Keep: 6.4 g'],
      [10, 94, 'Cu: 64 g/mol', 'Cu = 64 g/mol'],
      [204, 94, 'FeCl₃: ? mol', 'Need: ? mol']
    ];
    tiles.forEach(function (it) {
      s += '<rect class="p4-tile" x="' + it[0] + '" y="' + it[1] + '" width="186" height="64" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += t(it[0] + 93, it[1] + 28, it[2], it[3], { size: 22, weight: 700, fill: '#0f172a' });
    });
    s += t(200, 186, 'Cần bao nhiêu mol FeCl₃?', 'How many mol of FeCl₃?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 222, s);
  }

  function figP5() {
    var s = '<rect width="400" height="120" rx="14" fill="#f1f5f9"/>';
    for (var i = 0; i < 5; i++) {
      var x = 18 + i * 74;
      s += '<rect x="' + x + '" y="26" width="62" height="68" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += t(x + 31, 68, String(i + 1), String(i + 1), { size: 24, weight: 800, fill: '#334155' });
    }
    return card(400, 120, s);
  }

  function figP6() {
    var s = '<rect width="400" height="338" rx="14" fill="#f1f5f9"/>';
    s += t(200, 28, 'Khay nào hợp cả hai mức?', 'Which tray meets both?', { size: 22, weight: 700, fill: '#0f172a' });
    var rows = [
      ['A', '4 phút', '4 min', '22%'],
      ['B', '31 phút', '31 min', '5%'],
      ['C', '9 phút', '9 min', '7%'],
      ['D', '18 phút', '18 min', '16%']
    ];
    rows.forEach(function (r, idx) {
      var y = 66 + idx * 66;
      s += '<rect class="tray-row" x="20" y="' + y + '" width="360" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += t(200, y + 25, r[0] + ': ' + r[1] + ' · ' + r[3], r[0] + ': ' + r[2] + ' · ' + r[3], { size: 22, weight: 700, fill: '#0f172a' });
    });
    return card(400, 338, s);
  }

  function figA1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="236" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="44" y="84" width="188" height="20" rx="3" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>';
    s += '<rect x="74" y="72" width="40" height="12" fill="#d97706"/>';
    s += '<rect x="162" y="72" width="40" height="12" fill="#d97706"/>';
    /* Leftover copper spot */
    s += '<rect x="128" y="78" width="20" height="6" fill="#d97706"/>';
    s += '<rect x="272" y="20" width="108" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(326, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Tuần này sót đồng: sao?', 'Spots left this week: why?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += drawCrossSection(34, 52, 138, 'masked');
    s += '<rect x="214" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += drawCrossSection(228, 52, 138, 'masked');
    s += t(200, 158, 'So mực in và phim dán sao?', 'Compare ink vs film fairly?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA3() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="24" y="22" width="224" height="100" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="52" y="42" width="66" height="60" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>';
    s += '<ellipse cx="182" cy="84" rx="44" ry="18" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="266" y="22" width="110" height="100" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(321, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Anh tính pha ở nhà: nói gì?', 'Home mixing plan: what say?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figSummary() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drawCrossSection(70, 50, 260, 'done');
    s += t(200, 152, 'Che mực, bỏ đồng thừa', 'Mask ink, remove extra', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figKp(kind) {
    var s = '<rect width="400" height="140" rx="14" fill="#f1f5f9"/>';
    if (kind === 'mask') {
      s += drawCrossSection(80, 20, 240, 'masked');
      s += t(200, 102, 'Mực che đường mạch', 'Ink shields tracks', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'react') {
      s += '<rect x="44" y="20" width="312" height="48" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="2"/>';
      s += t(200, 102, '2FeCl₃ + Cu -> muối tan', '2FeCl₃ + Cu -> salts', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'rate') {
      s += '<rect x="130" y="34" width="28" height="34" rx="4" fill="#94a3b8"/>';
      s += '<rect x="186" y="24" width="28" height="44" rx="4" fill="#0284c7"/>';
      s += '<rect x="242" y="14" width="28" height="54" rx="4" fill="#16a34a"/>';
      s += t(200, 102, 'Lắc, phun làm tan nhanh', 'Stir or spray faster', { size: 22, weight: 700, fill: '#0f172a' });
    } else {
      s += '<rect x="54" y="20" width="292" height="48" rx="8" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>';
      s += t(200, 102, 'Gom nước thải, thu đồng', 'Collect waste, save Cu', { size: 22, weight: 700, fill: '#0f172a' });
    }
    return card(400, 140, s);
  }

  KL.registerLesson({
    id: 'c8-circuit-etch',
    version: 1,
    subject: 'chemistry',
    grade: 8,
    title: q(
      'Mạch điện trong cái điều khiển: sao đường đồng nằm đúng y hình vẽ?',
      'Circuit boards: how do the copper tracks follow the drawing so exactly?'
    ),
    summary: q(
      'Bài mở rộng về muối và tốc độ phản ứng: cách xưởng bỏ bớt đồng để tạo đường mạch.',
      'Extension lesson on salts and reaction rate: how workshops remove extra copper to make tracks.'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('muối', 'salt'),
      q('phản ứng hoá học', 'chemical reaction'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('mol', 'mole')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'ĐiệnTử Quang Thắng',
        verified: '2027-01-02',
        title: q('Từng chặng làm ra tấm mạch in ở xưởng', 'Stages of making a printed circuit board in a workshop (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=5aZ_8EbSiDM'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'MPBxChange',
        verified: '2027-01-02',
        title: q('Nhà máy làm bảng mạch ra sao? (tiếng Anh)', 'How a circuit board is made, from copper to finished board'),
        url: 'https://www.youtube.com/watch?v=PCDWXgmtLs4'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cậu Út mở cái điều khiển tivi hư ra. Bên trong là tấm mỏng màu xanh có mấy chục đường ngoằn ngoèo sáng màu đồng, đường nào cũng đều tăm tắp. Con hỏi: "Ai ngồi dán từng sợi đồng nhỏ xíu hay vậy?" Cậu cười: "Đâu có dán. Người ta bỏ bớt đồng đi đó."',
          'Your uncle opens a broken TV remote. Inside is a thin green board covered with dozens of neat copper tracks. You ask: "Who glued every tiny copper wire on?" He laughs: "Nobody glued them—they removed the extra copper."'
        ),
        prompt: q(
          'Theo con, xưởng làm sao giữ lại đúng những đường đồng nhỏ xíu ấy?',
          'How does a workshop keep only those exact tiny copper tracks?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Tấm mạch xanh lá có các đường đồng cam nâu đều đặn và dấu hỏi.', 'Green board with neat orange-brown copper tracks and a question mark.')
        },
        answer: 1,
        options: [
          {
            text: q('Dùng dao nhỏ ngồi gọt tay từng khe hẹp giữa các đường đồng trên tấm nền.', 'Carve every tiny gap between copper tracks by hand using a sharp knife.')
          },
          {
            text: q('In mực che phần đường mạch rồi dùng dung dịch hoà tan hết phần đồng để hở.', 'Mask the tracks with ink, then dissolve the exposed copper in a solution.')
          },
          {
            text: q('Nung cả tấm nền thật nóng để phần đồng thừa tự chảy thành giọt rồi rơi xuống.', 'Heat the whole board until the extra copper melts into drops and falls off.')
          }
        ],
        reveal: q(
          'Xưởng bắt đầu từ tấm nền phủ kín đồng, in lớp mực che đường mạch rồi nhúng vô dung dịch muối sắt(III) chloride. Chỗ đồng hở phản ứng và tan đi, chỗ có mực che giữ nguyên y hình vẽ.', 'The workshop starts with a board fully coated in copper, prints ink over the tracks, then dips it in iron(III) chloride solution. Bare copper reacts and dissolves; copper under the ink stays, just like the drawing.'
        )
      },
      explore: {
        intro: q(
          'Giả sử con đang quan sát một xưởng làm bảng mạch. Hãy thử hai trò chơi đoán trước dưới đây để xem yếu tố nào giúp phần đồng hở tan nhanh hơn và phân loại các chất trong xưởng.',
          'Suppose you are watching a circuit board workshop. Try both predict-first games below to see what speeds up dissolving exposed copper and sort the workshop substances.'
        ),
        widget: 'c8-circuit-etch/lab',
        tasks: [
          {
            id: 'c8qh-t1', auto: true,
            text: q(
              'Trò "Phần đồng hở tan chậm hơn hay nhanh hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does the exposed copper dissolve slower or faster?": get 4 cases right on the first try.'
            )
          },
          {
            id: 'c8qh-t2', auto: true,
            text: q(
              'Trò "Chất này thuộc nhóm nào?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Which group does this substance belong to?": get 4 cases right on the first try.'
            )
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số thật: lớp đồng dày khoảng 35 phần nghìn mm; vụn sắt lấy lại khoảng 99% đồng.', 'Two real facts: copper layer about 35 thousandths of a mm; scrap iron recovers about 99% copper.')
          },
          {
            type: 'text',
            text: q(
              'Lớp đồng trên tấm mạch thường dày chừng 35 phần nghìn milimét, mỏng hơn sợi tóc. Trong một nghiên cứu, cho vụn sắt vô nước thải của xưởng mạch giúp lấy lại chừng 99% lượng đồng.',
              'The copper layer on a board is usually about 35 thousandths of a millimetre thick, thinner than a hair. In one study, adding scrap iron to workshop wastewater recovered about 99% of the copper.'
            )
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainStep1(),
                alt: q('Mặt cắt từ dưới lên: tấm nền xanh lá, lớp đồng cam nâu, vạch mực xanh đậm.', 'Cross-section bottom to top: green base, orange-brown copper, dark blue ink.'),
                text: q('Tấm nền xanh phủ kín đồng mỏng; xưởng in lớp mực che lên đúng hình đường mạch.', 'A green base is coated with thin copper; ink masks the track pattern.')
              },
              {
                svg: figChainStep2(),
                alt: q('Tấm mạch trong khay dung dịch vàng nâu: phần đồng hở mất dần.', 'Board in yellow-brown solution tray: bare copper dissolves away.'),
                text: q('Dung dịch FeCl₃ gặp đồng hở: 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂, cả hai muối đều tan.', 'FeCl₃ reacts with bare copper: 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂; both salts dissolve.')
              },
              {
                svg: figChainStep3(),
                alt: q('Sau khi tẩy mực, chỉ còn các đường đồng cam nâu trên tấm nền xanh.', 'After ink removal, only orange-brown copper tracks remain on the green base.'),
                text: q('Chất tham gia ở chỗ có mực không chạm nhau; tẩy mực đi là lộ đường đồng.', 'Under ink, reactants never meet; washing ink off reveals the copper tracks.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c8qh-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử mực in đẹp, không trầy. Thợ để tấm trong khay lâu gấp ba thường lệ; tẩy mực ra thấy đường đồng ốm hơn nét mực. Vì sao?',
                'Suppose the ink mask is spotless, yet the board stays in the tray three times too long. After ink removal, tracks look narrower than the ink. Why?'
              ),
              figure: {
                svg: figC1(),
                alt: q('Mặt cắt cho thấy đường đồng hẹp hơn vạch mực xanh đậm phía trên.', 'Cross-section showing copper narrower than the dark blue ink strip above it.')
              },
              options: [
                {
                  text: q('Vì lớp mực ngâm lâu trong khay bị co lại nên kéo lớp đồng bên dưới co nhỏ theo.', 'Because soaking too long makes the ink shrink and pull the copper beneath it narrower.'),
                  correct: false,
                  feedback: q('Khi phần đồng hở tan hết, dung dịch còn chạm vô cạnh nào của đường đồng?', 'Once the bare copper is gone, which edges of the track still touch the solution?')
                },
                {
                  text: q('Vì dung dịch thấm xuyên thẳng qua lớp mực làm lớp đồng bị mòn mỏng từ mặt trên xuống.', 'Because solution soaks straight through the ink and wears the copper down from the top.'),
                  correct: false,
                  feedback: q('Nếu dung dịch thấm qua mực thì đường đồng sẽ mỏng đi hay hẹp lại?', 'If solution soaked through the ink, would the track get thinner or narrower?')
                },
                {
                  text: q('Vì đồng hở tan hết rồi, dung dịch ăn tiếp từ hai bên hông, luồn vô dưới mép mực.', 'Because after bare copper dissolves, solution keeps eating sideways under the ink edges.'),
                  correct: true,
                  feedback: q('Hai bên hông đường đồng không có mực che, nên FeCl₃ ăn dần vô dưới mép mực.', 'The sides of the track have no ink, so FeCl₃ slowly eats in under the ink edge.')
                },
                {
                  text: q('Vì kim loại đồng ngâm lâu trong nước bị nở phồng ra rồi khô lại thì xẹp nhỏ đi.', 'Because copper metal swells up in water and then shrinks smaller when it dries out.'),
                  correct: false,
                  feedback: q('Cái dây đồng ngâm nước có phồng lên như mút xốp không?', 'Does a copper wire soaked in water swell like a sponge?')
                }
              ],
              explain: q(
                'Khi phần đồng hở giữa các đường đã tan hết, hai mặt hông của đường đồng vẫn hở ra chạm dung dịch FeCl₃. Ngâm quá lâu khiến dung dịch ăn lấn từ hai bên vào dưới mép mực.',
                'Once bare copper clears, the side edges of each track still touch FeCl₃. Leaving the board too long lets the solution eat sideways beneath the ink edges.'
              )
            }
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainWaste1(),
                alt: q('Bồn nước thải xanh nhạt có vụn sắt xám đẩy ra đồng cam nâu.', 'Light green wastewater tank with grey scrap iron displacing orange-brown copper.'),
                text: q('Nước thải chứa muối đồng gây hại môi trường nên xưởng gom lại, không đổ cống.', 'Wastewater holds harmful copper salts, so workshops collect it rather than dumping it.')
              },
              {
                svg: figChainWaste2(),
                alt: q('Phương trình Fe cộng CuCl₂ tạo FeCl₂ cộng Cu.', 'Equation Fe plus CuCl₂ gives FeCl₂ plus Cu.'),
                text: q('Cho vụn sắt vô bồn: Fe + CuCl₂ → FeCl₂ + Cu giúp thu lại phần lớn đồng.', 'Adding scrap iron runs Fe + CuCl₂ → FeCl₂ + Cu, recovering most of the copper.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            title: q('Ghi chú về dung dịch xưởng dùng', 'Note on workshop solutions'),
            svg: figModel(),
            alt: q('Hai khung: FeCl₃ dùng trong bài và dung dịch khác ở xưởng.', 'Two boxes: FeCl₃ used here and other workshop baths.'),
            text: q(
              'Xưởng thực tế có thể dùng dung dịch khác nhau; bài này chọn FeCl₃ vì phản ứng dễ hiểu với lớp 8.',
              'Real workshops may use other solutions; this lesson picks FeCl₃ because its reaction is clear for Grade 8.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: "Đường mạch là sợi đồng được dán lên từng sợi"', 'Myth 1: "Tracks are tiny copper wires glued on one by one"'),
            svg: figMyth1(),
            alt: q('Từ tấm phủ kín đồng ban đầu bỏ bớt phần thừa thành hai đường đồng.', 'From full copper coating to two tracks after removing extra copper.'),
            text: q(
              'Không phải: ban đầu đồng phủ kín cả tấm nền, xưởng chỉ giữ phần có mực che và bỏ bớt phần thừa.',
              'No: the board starts fully copper-coated, and the workshop removes the unmasked copper.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: "Mực che làm đồng cứng lại nên không tan"', 'Myth 2: "The ink hardens the copper so it cannot dissolve"'),
            svg: figMyth2(),
            alt: q('Lớp mực xanh đậm nằm trên đồng, chặn dung dịch vàng nâu.', 'Dark blue ink sitting on copper, blocking yellow-brown liquid.'),
            text: q(
              'Không phải: đồng dưới lớp mực vẫn y như cũ, chỉ là lớp mực chắn không cho dung dịch chạm tới.',
              'No: the copper beneath the ink is unchanged; the ink simply keeps the solution from touching it.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'c8qh-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử muốn biết riêng NHIỆT ĐỘ có làm đồng tan nhanh hơn không, cách thử nào chắc nhất?',
                'Suppose we want to test whether TEMPERATURE alone makes copper dissolve faster. Which test is most reliable?'
              ),
              figure: {
                svg: figC2(),
                alt: q('Hai khay dung dịch ở mức nhiệt khác nhau kèm dấu hỏi.', 'Two trays at different temperatures with a question mark.')
              },
              options: [
                {
                  text: q('Dùng cùng loại tấm đồng và cùng dung dịch, chỉ đổi 4 mức nhiệt, mỗi mức 3 tấm, bấm giờ.', 'Use the same boards and solution, change only 4 temperatures, 3 boards each, and time them.'),
                  correct: true,
                  feedback: q('Giữ cố định mọi yếu tố khác và lặp 3 tấm ở mỗi mức nhiệt giúp thấy rõ riêng tác dụng của nhiệt độ.', 'Holding all other factors steady with 3 boards per temperature isolates the effect of temperature.')
                },
                {
                  text: q('Mỗi mức nhiệt độ lại pha một dung dịch có độ đậm đặc khác nhau rồi bấm giờ tan hết đồng.', 'Use a different solution strength at each temperature level and time how fast copper clears.'),
                  correct: false,
                  feedback: q('Đổi cùng lúc cả nhiệt độ lẫn độ đậm đặc thì sao biết cái nào làm phản ứng nhanh hơn?', 'If both temperature and strength change at once, how can you tell which caused the speed-up?')
                },
                {
                  text: q('Chỉ thử đúng một mức nước thật nóng rồi bấm giờ xem hết phần đồng hở mất mấy phút.', 'Test only one very hot temperature and time how many minutes it takes to clear the copper.'),
                  correct: false,
                  feedback: q('Có một mức thì so nhanh hay chậm với cái gì?', 'With only one temperature, what would you compare it with?')
                },
                {
                  text: q('Nhìn bằng mắt xem màu dung dịch lúc nguội và lúc ấm có đậm nhạt khác nhau hay không.', 'Look by eye to see whether the solution looks darker or lighter when cool versus warm.'),
                  correct: false,
                  feedback: q('Nhìn màu có cho biết đồng tan hết trong mấy phút không?', 'Does the colour tell you how many minutes the copper takes to dissolve?')
                }
              ],
              explain: q(
                'Để kiểm tra riêng nhiệt độ, cần giữ nguyên loại tấm và dung dịch, chỉ thay đổi 4 mức nhiệt với 3 tấm lặp lại mỗi mức rồi bấm giờ tới lúc hết đồng hở.',
                'To isolate temperature alone, keep board type and solution identical, test 4 temperatures with 3 boards each, and time until bare copper disappears.'
              )
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn hoá chất', 'Chemical safety'),
            svg: figSafety(),
            alt: q('Giọt nước rửa 15 phút và số cấp cứu 115, 113.', 'Water drop for 15-minute rinse and emergency numbers 115, 113.'),
            text: q(
              'Đừng tự pha nước ăn mòn đồng. Dính da, mắt: rửa nước sạch ít nhất 15 phút, gọi người lớn. Nuốt hay khó thở: gọi 115 hoặc 113.',
              'Never mix copper-etching liquid. On skin or eyes: rinse with clean water for at least 15 minutes, call adults. Swallowed or hard to breathe: call 115 or 113.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8qh-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Nối với bài Gỉ sắt: lớp mực che giữ cho kim loại khỏi chạm chất phản ứng. Việc nào dưới đây dùng đúng cách đó?',
              'Link to Rusting: the ink mask keeps metal from touching reactants. Which action below uses the same idea?'
            ),
            figure: {
              svg: figP1(),
              alt: q('Lớp mực che trên đồng bên trái và dấu hỏi bên phải.', 'Ink mask on copper on the left and a question mark on the right.')
            },
            options: [
              {
                text: q('Cho đường cát trắng vào cốc nước ấm rồi khuấy đều tay cho đường mau tan hết.', 'Pour white sugar into warm water and stir evenly so the sugar dissolves quickly.'),
                correct: false,
                feedback: q('Việc này làm chất tan nhanh hơn, hay che không cho hai chất chạm nhau?', 'Does this speed up dissolving, or keep two substances apart?')
              },
              {
                text: q('Sơn kín khung cửa sắt để nước mưa và khí oxygen khỏi chạm vô bề mặt sắt.', 'Paint an iron window frame so rainwater and oxygen gas cannot touch the iron.'),
                correct: true,
                feedback: q('Lớp sơn chắn nước và khí oxygen tiếp xúc với sắt, giống hệt lớp mực chắn dung dịch khỏi đồng.', 'Paint blocks water and oxygen from reaching iron, just as ink blocks solution from copper.')
              },
              {
                text: q('Dùng khăn khô lau khung cửa sắt mỗi tuần cho sạch lớp bụi bám bên ngoài.', 'Wipe the iron window frame with a dry cloth every week to remove dust.'),
                correct: false,
                feedback: q('Lau xong, không khí ẩm có còn chạm được vô sắt không?', 'After wiping, can damp air still touch the iron?')
              },
              {
                text: q('Treo chiếc áo ướt vừa giặt ra chỗ có gió thổi mạnh để áo mau khô nước.', 'Hang a freshly washed wet shirt in a breezy spot so the water dries faster.'),
                correct: false,
                feedback: q('Trong việc này có kim loại nào được che lại không?', 'Is any metal being covered here?')
              }
            ],
            explain: q(
              'Lớp sơn phủ kín khung cửa sắt ngăn nước và oxygen chạm vào sắt để chống gỉ, cùng nguyên lí với lớp mực che ngăn dung dịch FeCl₃ chạm vào đường đồng.',
              'Paint seals iron away from water and oxygen to stop rust, using the same barrier principle as ink blocking FeCl₃ from copper tracks.'
            )
          },
          {
            id: 'c8qh-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Phát nói: "Đồng tan trong khay giống đường tan trong nước, để nước bay hơi hết là có lại miếng đồng." Phát sai ở đâu?',
              'Phat says: "Copper dissolving in the tray is like sugar in water; evaporate the water and you get the copper sheet back." What is Phat\'s mistake?'
            ),
            figure: {
              svg: figP2(),
              alt: q('Khay dung dịch sau khi đồng tan và dấu hỏi về việc làm bay hơi.', 'Solution tray after copper dissolves and a question mark about evaporation.')
            },
            options: [
              {
                text: q('Đường cát không thể tan được trong nước lạnh như cách đồng tan trong khay.', 'Sugar cannot dissolve in cool water the way copper dissolves in the tray.'),
                correct: false,
                feedback: q('Con đã từng khuấy đường trong nước lạnh chưa? Đường có tan không?', 'Have you stirred sugar into cold water? Did it dissolve?')
              },
              {
                text: q('Nước trong khay dung dịch muối không bao giờ bay hơi được ở nhiệt độ phòng.', 'Water in a salt solution tray can never evaporate at room temperature.'),
                correct: false,
                feedback: q('Chén nước muối để lâu ngoài gió thì nước còn hoài không?', 'Does the water in a dish of salt water stay forever in the breeze?')
              },
              {
                text: q('Miếng đồng đã hoá thành khí bay theo không khí nên trong khay chẳng còn gì.', 'The copper sheet turned into a gas and escaped into the air, leaving nothing behind.'),
                correct: false,
                feedback: q('Trong phương trình, sau phản ứng đồng nằm trong chất nào?', 'In the equation, which substance holds the copper after the reaction?')
              },
              {
                text: q('Có phản ứng hoá học tạo chất mới là muối CuCl₂, nên nước bay hơi chỉ còn muối.', 'A chemical reaction turned copper into new salt CuCl₂, so evaporation leaves salt.'),
                correct: true,
                feedback: q('Đồng đã phản ứng thành chất tạo thành mới là muối CuCl₂, không còn là kim loại đồng ban đầu.', 'Copper reacted to form a new product, CuCl₂ salt, so evaporating water cannot return copper metal.')
              }
            ],
            explain: q(
              'Khác với đường tan vật lí trong nước, đồng đã xảy ra phản ứng hoá học với FeCl₃ tạo ra chất mới là muối CuCl₂. Làm bay hơi nước chỉ thu lại muối rắn chứ không ra miếng đồng.',
              'Unlike sugar dissolving physically, copper reacted chemically with FeCl₃ to form new salt CuCl₂. Evaporating the water leaves solid salts, not a sheet of copper.'
            )
          },
          {
            id: 'c8qh-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử xưởng dùng hoài một khay dung dịch cho hàng trăm tấm mạch mà không thay mới. Mấy tấm làm sau dễ bị sao?',
              'Suppose a workshop keeps reusing one solution tray for hundreds of boards without replacing it. What happens to later boards?'
            ),
            figure: {
              svg: figP3(),
              alt: q('Khay dung dịch đã ngả màu xanh nhạt sau nhiều tấm và dấu hỏi.', 'Used solution tray turned greenish after many boards with a question mark.')
            },
            options: [
              {
                text: q('FeCl₃ còn ít nên đồng tan chậm, hết giờ vẫn sót đồng làm mấy đường bị dính nhau.', 'Little FeCl₃ remains so copper dissolves slowly, leaving extra copper bridging tracks.'),
                correct: true,
                feedback: q('Chất tham gia FeCl₃ cạn dần làm tốc độ phản ứng chậm lại, phần đồng giữa các đường chưa tan hết.', 'As reactant FeCl₃ runs low, reaction rate slows and leftover copper stays between tracks.')
              },
              {
                text: q('Dung dịch càng dùng lâu càng mạnh hơn nên ăn thủng luôn cả tấm nền màu xanh ở dưới.', 'The older the solution gets, the stronger it becomes, eating holes through the green base.'),
                correct: false,
                feedback: q('Sau mỗi tấm mạch, lượng FeCl₃ tham gia phản ứng tăng lên hay giảm đi?', 'After each board reacts, does the amount of FeCl₃ left in the tray go up or down?')
              },
              {
                text: q('Muối CuCl₂ trong khay tự biến ngược lại thành lớp đồng phủ kín lên cả mặt mực.', 'The CuCl₂ salt turns backward on its own and coats copper over all the ink lines.'),
                correct: false,
                feedback: q('Trong khay có chất nào đẩy được đồng ra khỏi muối CuCl₂ không?', 'Is there anything in the tray that could push copper out of CuCl₂?')
              },
              {
                text: q('Các đường mạch vẫn sạch đẹp y hệt tấm đầu tiên vì dung dịch không bị hao đi.', 'Later tracks come out just as clean as the first board because FeCl₃ is never used up.'),
                correct: false,
                feedback: q('Trong phương trình, FeCl₃ nằm ở bên nào của mũi tên?', 'On which side of the arrow is FeCl₃ in the equation?')
              }
            ],
            explain: q(
              'FeCl₃ là chất tham gia nên cạn dần sau nhiều tấm mạch. Nồng độ giảm làm phản ứng chậm lại, hết thời gian quy định vẫn còn sót đồng nối dính các đường mạch.',
              'FeCl₃ is a reactant that gets used up over many boards. Lower concentration slows the reaction, leaving bridges of unetched copper between tracks.'
            )
          },
          {
            id: 'c8qh-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử tấm có 25,6 g đồng; đường mạch giữ lại 6,4 g, phần thừa tan hết theo 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂. Cần bao nhiêu mol FeCl₃? Cho Cu = 64 g/mol.',
              'Suppose a board has 25.6 g of copper; tracks keep 6.4 g and the rest dissolves via 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂. How many mol of FeCl₃ are needed? Given Cu = 64 g/mol.'
            ),
            figure: {
              svg: figP4(),
              alt: q('Bốn ô số liệu: tổng 25,6 g, giữ 6,4 g, Cu bằng 64 g/mol, hỏi số mol FeCl₃.', 'Four data tiles: total 25.6 g, keep 6.4 g, Cu equals 64 g/mol, find mol of FeCl₃.')
            },
            answer: 0.6,
            tolerance: 0,
            unit: q('mol', 'mol'),
            hint: q(
              'Con đã xem phần đồng nào tan đi, và phương trình cần mấy FeCl₃ cho mỗi Cu chưa?', 'Have you checked which copper dissolves, and how many FeCl₃ the equation needs for each Cu?'
            ),
            wrongFeedback: q(
              'Con đã tìm đúng khối lượng đồng thừa cần tan và nhớ hệ số trước FeCl₃ trong phương trình chưa?',
              'Did you find the mass of extra copper that reacts and apply the coefficient in front of FeCl₃?'
            ),
            commonErrors: [
              {
                value: 0.3,
                feedback: q('Con số này là số mol của chất nào?', 'Which substance is this number of moles for?')
              },
              {
                value: 0.8,
                feedback: q('Cả tấm đồng đều tan hết, hay có phần được giữ lại?', 'Does all the copper dissolve, or is some kept?')
              },
              {
                value: 0.15,
                feedback: q('Trong phương trình, hệ số của chất nào lớn hơn: FeCl₃ hay Cu?', 'In the equation, which has the larger coefficient: FeCl₃ or Cu?')
              }
            ],
            explain: q(
              'Khối lượng đồng cần tan là 25,6 − 6,4 = 19,2 g, ứng với 19,2 : 64 = 0,3 mol Cu. Theo phương trình 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂, số mol FeCl₃ cần là 0,3 × 2 = 0,6 mol.',
              'Copper to dissolve is 25.6 − 6.4 = 19.2 g, which is 19.2 / 64 = 0.3 mol Cu. From 2FeCl₃ + Cu → 2FeCl₂ + CuCl₂, FeCl₃ needed is 0.3 × 2 = 0.6 mol.'
            )
          },
          {
            id: 'c8qh-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Sắp xếp 5 chặng làm ra một tấm mạch điện theo đúng thứ tự thực hiện ở xưởng.',
              'Put these 5 stages of making a circuit board in the order a workshop does them.'
            ),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 đến 5 để xếp thứ tự làm tấm mạch.', 'Five empty numbered boxes from 1 to 5 for ordering the board stages.')
            },
            items: [
              { text: q('Rửa sạch tấm nền phủ kín đồng', 'Clean the fully copper-coated board') },
              { text: q('In hình đường mạch lên đồng bằng mực che', 'Print the track pattern with protective ink') },
              { text: q('Đưa tấm vô dung dịch, phần đồng hở tan dần', 'Dip the board in solution so bare copper dissolves') },
              { text: q('Rửa tấm rồi tẩy lớp mực, đường đồng lộ ra', 'Rinse the board and remove ink to reveal tracks') },
              { text: q('Khoan lỗ trên tấm nền và gắn linh kiện', 'Drill holes in the board and mount components') }
            ],
            wrongFeedback: q(
              'Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'
            ),
            explain: q(
              'Xưởng làm sạch tấm phủ đồng, in mực che đường mạch, nhúng dung dịch bỏ đồng thừa, rửa tẩy mực cho lộ mạch rồi mới khoan lỗ gắn linh kiện.',
              'Workshops clean the copper sheet, print the ink mask, dissolve bare copper, rinse and strip the ink, and finally drill holes to mount parts.'
            )
          },
          {
            id: 'c8qh-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử 4 khay (A–D) mất 4 tới 31 phút; đường đồng hẹp đi 5 tới 22%. Xưởng cần xong trong nhiều nhất 12 phút và hẹp đi nhiều nhất 10%. Chọn khay nào?',
              'Suppose 4 trays (A–D) take 4 to 31 min and narrow tracks by 5 to 22%. The workshop needs at most 12 min and at most 10% narrowing. Which tray?'
            ),
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 khay: A 4 phút 22%, B 31 phút 5%, C 9 phút 7%, D 18 phút 16%.', 'Table of 4 trays: A 4 min 22%, B 31 min 5%, C 9 min 7%, D 18 min 16%.')
            },
            options: [
              {
                text: q('Khay A vì làm hết đồng thừa nhanh nhất, chỉ mất 4 phút.', 'Tray A because it clears extra copper fastest in just 4 min.'),
                correct: false,
                feedback: q('Khay A làm đường đồng hẹp đi bao nhiêu? Mức cho phép là bao nhiêu?', 'How much does tray A narrow the tracks? What is allowed?')
              },
              {
                text: q('Khay B vì đường đồng bị hẹp đi ít nhất, chỉ 5%.', 'Tray B because track narrowing is lowest at just 5%.'),
                correct: false,
                feedback: q('Khay B mất bao nhiêu phút? Xưởng chờ được tối đa bao lâu?', 'How long does tray B take? How long can the workshop wait?')
              },
              {
                text: q('Khay C vì xong trong 9 phút và chỉ hẹp đi 7%.', 'Tray C because it finishes in 9 min with only 7% narrowing.'),
                correct: true,
                feedback: q('9 phút ngắn hơn mức 12 phút, và 7% thấp hơn mức 10%.', '9 minutes is under the 12-minute limit, and 7% is under the 10% limit.')
              },
              {
                text: q('Khay D vì hai số 18 phút và 16% đều nằm ở mức giữa.', 'Tray D because 18 min and 16% both sit in the middle.'),
                correct: false,
                feedback: q('Con so từng số của khay D với hai mức: có đạt không?', 'Compare each number of tray D with the two limits: does it pass?')
              }
            ],
            explain: q(
              'Chỉ khay C đạt cả hai mức: 9 phút ngắn hơn mức 12 phút, hẹp đi 7% thấp hơn mức 10%.', 'Only tray C meets both limits: 9 minutes is under 12 minutes, and 7% narrowing is under 10%.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Giả sử con đang xem nhật kí kĩ thuật ở xưởng mạch và trò chuyện với người thân. Hãy vận dụng kiến thức về phản ứng muối và tốc độ phản ứng vào ba tình huống sau.',
          'Suppose you are checking workshop notes and chatting with family. Apply salt reactions and reaction rate to three real-world cases below.'
        ),
        questions: [
          {
            id: 'c8qh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử tuần này tấm nào lấy ra cũng sót đốm đồng; dung dịch mới thay, nhiệt độ và số phút y cũ, chỉ tấm phủ đồng là lô hàng mới cầm nặng tay hơn. Nghi gì và kiểm sao?',
              'Suppose every board this week leaves copper spots; solution is fresh, temperature and minutes are unchanged, only the copper-clad boards are a heavier new batch. What to suspect and test?'
            ),
            figure: {
              svg: figA1(),
              alt: q('Tấm mạch còn sót đốm đồng giữa hai đường mạch kèm dấu hỏi.', 'Board with a leftover copper spot between two tracks and a question mark.')
            },
            options: [
              {
                text: q('Nghi máy in mực tuần này in nét nhỏ hơn nên chỉ cần đổi sang hộp mực màu khác rồi in lại.', 'Suspect the ink printer made thinner lines and simply switch to a different ink colour.'),
                correct: false,
                feedback: q('Nét mực nhỏ hơn thì phần đồng hở nhiều hơn hay ít hơn?', 'With thinner ink lines, is there more bare copper or less?')
              },
              {
                text: q('Nghi lớp đồng lô mới dày hơn; đo bề dày, cho 3 tấm cũ và 3 tấm mới vào chung khay bấm giờ.', 'Suspect thicker copper; measure it, then time 3 old and 3 new boards in one tray.'),
                correct: true,
                feedback: q('Đo bề dày rồi cho hai loại tấm vô chung một khay thì biết ngay có phải do lớp đồng dày hơn không.', 'Measuring thickness, then running both kinds of board in one tray, shows whether thicker copper is the cause.')
              },
              {
                text: q('Nghi đồng hồ bấm giờ ở xưởng chạy nhanh hơn nên chỉ cần đổi sang đồng hồ khác.', 'Suspect the workshop stopwatch runs too fast and simply switch to a different clock.'),
                correct: false,
                feedback: q('Số phút tuần này có khác tuần trước không?', 'Is the number of minutes different from last week?')
              },
              {
                text: q('Nghi khay nhựa bị trầy đáy nên chỉ cần thay khay nhựa mới rồi tiếp tục làm như cũ.', 'Suspect the plastic tray floor is scratched and just swap in a new plastic tray.'),
                correct: false,
                feedback: q('Khay trầy có làm đổi lượng FeCl₃ chạm vô mặt đồng không?', 'Does a scratched tray change how much FeCl₃ touches the copper?')
              }
            ],
            explain: q(
              'Dung dịch, nhiệt độ và thời gian không đổi trong khi tấm mạch cầm nặng tay hơn gợi ý lớp đồng dày hơn. Đo bề dày và bấm giờ 3 tấm cũ cùng 3 tấm mới trong cùng khay sẽ kiểm tra công bằng.',
              'With solution, temperature, and time unchanged, heavier boards point to thicker copper. Measuring thickness and timing 3 old and 3 new boards in the same tray tests it fairly.'
            )
          },
          {
            id: 'c8qh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử xưởng muốn biết mực in hay miếng phim dán che đồng kín hơn. So sánh thế nào cho công bằng nhất?',
              'Suppose a workshop wants to compare whether printed ink or stick-on film shields copper tighter. Which test is fairest?'
            ),
            figure: {
              svg: figA2(),
              alt: q('Hai tấm mạch đặt cạnh nhau so lớp che kèm dấu hỏi.', 'Two boards side by side comparing masks with a question mark.')
            },
            options: [
              {
                text: q('Dùng mực in trên tấm mới trong khay ấm, còn phim dán trên tấm cũ trong khay nguội.', 'Test printed ink on new boards in a warm tray, and film on old boards in a cool tray.'),
                correct: false,
                feedback: q('Đổi cả loại tấm lẫn nhiệt độ khay thì sao biết kết quả do lớp che hay do khay?', 'Changing board type and tray warmth mixes up the variables.')
              },
              {
                text: q('Chỉ làm 1 tấm mực in có hình mạch đơn giản và 1 tấm phim dán có hình mạch chằng chịt.', 'Test 1 inked board with a simple layout and 1 filmed board with a dense layout.'),
                correct: false,
                feedback: q('Hình mạch nào khó che hơn? Một tấm có đủ để tin không?', 'Which pattern is harder to cover? Is one board enough to trust?')
              },
              {
                text: q('Sờ tay thử độ dày của mực in và phim dán rồi đoán luôn loại nào che đồng tốt hơn.', 'Feel the thickness of the ink and film by hand and guess which shields copper better.'),
                correct: false,
                feedback: q('Sờ tay có biết dung dịch lọt qua chỗ nào không?', 'Can touch tell you where the solution leaks through?')
              },
              {
                text: q('Dùng cùng loại tấm, hình mạch, khay và số phút; mỗi kiểu 3 tấm, đếm số chỗ đường đồng đứt.', 'Use the same board, pattern, tray, and minutes; 3 boards each, count broken copper spots.'),
                correct: true,
                feedback: q('Giữ giống nhau mọi điều kiện khác, lặp 3 tấm mỗi kiểu và đếm số chỗ đứt cho kết quả khách quan.', 'Keeping all other conditions equal across 3 boards each and counting breaks gives an objective test.')
              }
            ],
            explain: q(
              'Phép thử công bằng phải giữ nguyên loại tấm, hình mạch, khay và thời gian, chỉ đổi loại lớp che với 3 tấm mỗi kiểu rồi đếm số chỗ đường đồng bị đứt.',
              'A fair test holds board type, pattern, tray, and time fixed, varies only the mask across 3 boards each, and counts broken track spots.'
            )
          },
          {
            id: 'c8qh-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Anh họ khoe mua bột FeCl₃ trên mạng, tính tối nay pha trong thau rửa mặt rồi xong thì đổ xuống cống. Con nói gì và làm gì?',
              'Your cousin bought FeCl₃ powder online, plans to mix it in the washbasin tonight, and pour the waste down the drain. What will you say and do?'
            ),
            figure: {
              svg: figA3(),
              alt: q('Gói bột cạnh chiếc thau rửa mặt và dấu hỏi.', 'Packet of powder beside a washbasin and a question mark.')
            },
            points: [
              q('Nói dung dịch FeCl₃ gây hại da, mắt và nước thải chứa muối đồng hại môi trường.', 'Say FeCl₃ harms skin and eyes and copper-salt waste harms the environment.'),
              q('Khuyên không tự pha trong thau hay đổ cống; rủ anh gửi hình vẽ cho xưởng làm.', 'Urge not mixing in a basin or dumping down the drain; suggest sending to a workshop.'),
              q('Báo ngay cho người lớn trong nhà để cất giữ gói bột an toàn.', 'Tell adults right away so the powder packet is stored safely.')
            ],
            model: q(
              'Mình nói: “Anh đừng pha trong thau hay đổ cống. FeCl₃ hại da, mắt; nước thải có muối đồng làm hại tôm cá.” Mình rủ anh gửi hình vẽ cho xưởng làm, rồi báo người lớn cất gói bột.', 'I say: “Please do not mix it in the basin or pour it down the drain. FeCl₃ harms skin and eyes, and copper salts harm water life.” I suggest sending the drawing to a workshop, then tell an adult to store the powder.'
            ),
            explain: q(
              'Câu trả lời tốt nêu rõ hai nguy cơ (hại da, mắt và muối đồng ô nhiễm nếu đổ cống), đề xuất gửi xưởng làm và báo người lớn cất gói hoá chất.',
              'A strong answer names both risks (skin/eye harm and copper-salt pollution), suggests using a workshop, and tells adults to secure the chemical.'
            )
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (chỉ dùng sáp màu và nước màu vẽ): lấy sáp trắng vẽ 6 đường lên giấy trắng: 3 đường tô đè mạnh tay, 3 đường tô nhẹ tay. Quét nước màu xanh lên khắp tờ giấy, chờ khô. Đếm số chỗ màu lọt qua mỗi đường, kẻ bảng ghi lại; viết 2 câu: kiểu tô nào che giấy kín hơn, và sáp giống lớp nào trong xưởng mạch.',
          'Home mission (wax crayon and watercolour only): draw 6 lines on white paper with a white crayon—3 pressed hard, 3 pressed lightly. Brush blue watercolour over the whole page and let dry. Count spots where blue leaked into each line, make a table, and write 2 sentences on which shading shielded better and what workshop layer the wax resembles.'
        )
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tấm nền xanh còn lại hai đường đồng sau khi tẩy mực.', 'Green base with two copper tracks left after removing ink.')
        },
        keyPoints: [
          {
            svg: figKp('mask'),
            alt: q('Mặt cắt tấm nền xanh, lớp đồng và vạch mực xanh đậm.', 'Cross-section of green base, copper layer, and dark blue ink.'),
            text: q('Xưởng in mực che đường mạch để giữ lại đúng phần đồng cần dùng.', 'Workshops mask tracks with ink to keep only the needed copper.')
          },
          {
            svg: figKp('react'),
            alt: q('Khay dung dịch vàng nâu minh hoạ phản ứng FeCl₃ với đồng.', 'Yellow-brown bath showing FeCl₃ reacting with copper.'),
            text: q('2FeCl₃ + Cu → 2FeCl₂ + CuCl₂ làm tan phần đồng để hở.', '2FeCl₃ + Cu → 2FeCl₂ + CuCl₂ dissolves the exposed copper.')
          },
          {
            svg: figKp('rate'),
            alt: q('Ba cột tăng dần minh hoạ tốc độ phản ứng nhanh hơn.', 'Three rising bars showing faster reaction rate.'),
            text: q('Lắc đều, phun tia hay dung dịch đặc giúp phần đồng hở tan nhanh.', 'Rocking, spraying, or stronger solution makes bare copper dissolve faster.')
          },
          {
            svg: figKp('waste'),
            alt: q('Bồn thu gom nước thải để lấy lại đồng.', 'Wastewater collection tank for copper recovery.'),
            text: q('Nước thải chứa muối đồng phải gom lại, có thể dùng sắt thu đồng.', 'Copper-salt waste must be collected; scrap iron can recover copper.')
          }
        ],
        links: [
          {
            lesson: 'c8-salts',
            note: q('Ôn lại muối tan, phản ứng kim loại đẩy kim loại ra khỏi dung dịch muối.', 'Review soluble salts and metal displacement reactions.')
          },
          {
            lesson: 'c8-reaction-rate',
            note: q('Ôn lại các yếu tố làm tăng tốc độ phản ứng như nồng độ, nhiệt độ và khuấy.', 'Review factors that speed up reactions such as concentration, temperature, and stirring.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8qh-r1',
            front: q('Xưởng tạo đường đồng trên tấm mạch bằng cách dán từng sợi hay bỏ bớt phần thừa?', 'Do workshops glue copper wires on, or remove extra copper?'),
            back: q('Bỏ bớt phần thừa: phủ kín đồng, in mực che đường mạch rồi hoà tan phần đồng hở.', 'Remove extra copper: mask tracks on a copper-coated sheet and dissolve the bare copper.')
          },
          {
            id: 'c8qh-r2',
            front: q('Viết phương trình phản ứng giữa dung dịch FeCl₃ và phần đồng hở Cu.', 'Write the reaction equation between FeCl₃ solution and bare copper Cu.'),
            back: q('2FeCl₃ + Cu → 2FeCl₂ + CuCl₂ (cả hai muối tạo thành đều tan trong nước).', '2FeCl₃ + Cu → 2FeCl₂ + CuCl₂ (both product salts dissolve in water).')
          },
          {
            id: 'c8qh-r3',
            front: q('Vì sao lớp mực che giúp phần đồng bên dưới không bị tan?', 'Why does the ink mask keep the copper underneath from dissolving?'),
            back: q('Mực chắn không cho dung dịch FeCl₃ chạm tới mặt đồng, không làm biến chất đồng.', 'Ink blocks FeCl₃ solution from touching the copper without changing the copper itself.')
          },
          {
            id: 'c8qh-r4',
            front: q('Xưởng xử lí nước thải chứa muối đồng CuCl₂ bằng vụn sắt như thế nào?', 'How can a workshop recover copper from CuCl₂ wastewater using scrap iron?'),
            back: q('Cho vụn sắt vô bồn gom: Fe + CuCl₂ → FeCl₂ + Cu, lấy lại được khoảng 99% đồng.', 'Add scrap iron to collected waste: Fe + CuCl₂ → FeCl₂ + Cu, recovering about 99% copper.')
          },
          {
            id: 'c8qh-r5',
            front: q('Quy tắc an toàn với nước ăn mòn đồng là gì?', 'What is the safety rule for copper-etching liquid?'),
            back: q('Đừng tự pha nước ăn mòn đồng. Dính da, mắt: rửa nước sạch ít nhất 15 phút, gọi người lớn. Nuốt hay khó thở: gọi 115 hoặc 113.', 'Never mix copper-etching liquid. On skin or eyes: rinse with clean water for at least 15 minutes, call adults. Swallowed or hard to breathe: call 115 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
