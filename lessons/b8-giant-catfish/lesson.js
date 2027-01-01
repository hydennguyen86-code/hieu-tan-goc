/*
 * b8-giant-catfish — Grade 8 Biology extension lesson (v1)
 * Sources consulted (read 2026-12-31; https:// omitted for non-YouTube URLs per tool policy):
 * - Hogan, Z. (2011). Pangasianodon gigas. The IUCN Red List of Threatened Species [trích]:
 *   www.iucnredlist.org/species/15944/5324699/pdf
 * - WWF (2010). Giant Fish of the Mekong River [trích]:
 *   www.wwf.ch/sites/default/files/doc-2017-07/2010-05-report-giant-fish-of-the-mekong-river.pdf
 *   (2005 fish caught in northern Thailand: 2.7 m long, 293 kg)
 * - USFWS (2019). Ecological Risk Screening Summary: Giant Mekong Catfish [trích]:
 *   www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Giant-Mekong-Catfish.pdf
 *   (spawning adults caught in the Mekong in Chiang Khong, Thailand: estimated 6 to 12 years old)
 * - Safety numbers 114 and 113: QĐ 1166/QĐ-TTg.
 * - Videos verified 2027-01-02:
 *   VI (Bí Ẩn Sinh Học): https://www.youtube.com/watch?v=2eW0_Y_4Xwo
 *   EN (MONSTERSH2O): https://www.youtube.com/watch?v=1_yazFn-2Co
 * - All assumed practice/explore scenarios are clearly marked "giả sử".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function q(vi, en) { return { vi: vi, en: en }; }
  function card(w, h, inner) { return KL.svg.card(inner, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

  function drawCatfish(cx, cy, s) {
    var g = '';
    g += '<polygon points="' + (cx - 28 * s) + ',' + cy + ' ' + (cx - 42 * s) + ',' + (cy - 12 * s) + ' ' + (cx - 36 * s) + ',' + cy + ' ' + (cx - 42 * s) + ',' + (cy + 12 * s) + '" fill="#64748b"/>';
    g += '<polygon points="' + (cx - 4 * s) + ',' + (cy - 11 * s) + ' ' + (cx + 8 * s) + ',' + (cy - 11 * s) + ' ' + (cx + 2 * s) + ',' + (cy - 22 * s) + '" fill="#64748b"/>';
    g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (30 * s) + '" ry="' + (12 * s) + '" fill="#94a3b8" stroke="#475569" stroke-width="1.6"/>';
    g += '<path d="M ' + (cx - 20 * s) + ' ' + (cy + 3 * s) + ' Q ' + cx + ' ' + (cy + 13 * s) + ' ' + (cx + 24 * s) + ' ' + (cy + 3 * s) + ' Z" fill="#f8fafc"/>';
    g += '<line x1="' + (cx + 22 * s) + '" y1="' + (cy - 1 * s) + '" x2="' + (cx + 29 * s) + '" y2="' + (cy - 1 * s) + '" stroke="#334155" stroke-width="1.5"/>';
    g += '<circle cx="' + (cx + 20 * s) + '" cy="' + (cy + 3 * s) + '" r="' + Math.max(1.6, 2.2 * s) + '" fill="#0f172a"/>';
    return g;
  }

  function figHook() {
    var s = '<rect width="400" height="216" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="16" width="368" height="122" rx="10" fill="#e0f2fe" stroke="#bae6fd" stroke-width="2"/>';
    s += '<ellipse cx="70" cy="126" rx="30" ry="10" fill="#92400e"/>';
    s += '<path d="M 54 122 Q 50 100 58 92 M 70 122 Q 74 96 68 88 M 84 122 Q 88 102 80 94" stroke="#16a34a" stroke-width="3.5" fill="none"/>';
    s += drawCatfish(206, 76, 1.9);
    s += '<circle cx="348" cy="54" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>';
    s += t(348, 63, '?', '?', { size: 28, weight: 800, fill: '#dc2626' });
    s += t(200, 170, 'Gần 300 kg, chỉ ăn tảo', 'Nearly 300 kg, algae only', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 216, s);
  }

  function figRealNum() {
    var s = '<rect width="400" height="208" rx="14" fill="#f1f5f9"/>';
    s += t(200, 30, 'Số đo sông Mê Kông', 'Mekong river facts', { size: 22, weight: 700, fill: '#0f172a' });
    s += '<rect x="20" y="62" width="360" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += t(200, 86, '2005: 2,7 m, 293 kg', '2005: 2.7 m, 293 kg', { size: 22, weight: 700, fill: '#0c4a6e' });
    s += '<rect x="20" y="132" width="360" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += t(200, 154, 'Cá bố mẹ: 6–12 tuổi', 'Parents: 6–12 yrs', { size: 22, weight: 700, fill: '#78350f' });
    return card(400, 208, s);
  }

  function figChainDiet1() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="16" width="368" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(130, 72, 0.72);
    s += '<circle cx="222" cy="64" r="5" fill="#f59e0b"/>';
    s += '<circle cx="242" cy="78" r="4" fill="#fb7185"/>';
    s += '<circle cx="262" cy="66" r="5" fill="#f59e0b"/>';
    s += KL.svg.arrow(172, 72, 206, 72, '#0284c7', 3.5);
    s += t(200, 150, 'Cá bột ăn sinh vật nhỏ', 'Fry eat tiny animals', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainDiet2() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="16" width="368" height="106" rx="10" fill="#e0f2fe"/>';
    s += '<ellipse cx="290" cy="108" rx="44" ry="12" fill="#92400e"/>';
    s += '<path d="M 268 104 Q 264 80 272 72 M 288 104 Q 294 78 286 70 M 308 104 Q 314 82 306 74" stroke="#16a34a" stroke-width="4" fill="none"/>';
    s += drawCatfish(134, 72, 1.55);
    s += t(200, 150, 'Lớn rụng răng, ăn tảo', 'Toothless, eats algae', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChainAge1() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="24" y="42" width="352" height="22" rx="6" fill="#cbd5e1"/>';
    s += '<rect x="24" y="42" width="210" height="22" rx="6" fill="#f59e0b"/>';
    s += '<rect x="234" y="42" width="142" height="22" rx="6" fill="#16a34a"/>';
    [24, 94, 164, 234, 304, 376].forEach(function (x) {
      s += '<line x1="' + x + '" y1="36" x2="' + x + '" y2="70" stroke="#334155" stroke-width="2"/>';
    });
    s += t(128, 102, 'Chưa đẻ', 'Too young', { size: 22, weight: 700, fill: '#92400e' });
    s += t(306, 102, 'Tuổi đẻ', 'Can spawn', { size: 22, weight: 700, fill: '#14532d' });
    s += t(200, 154, 'Đợi nhiều năm mới đẻ', 'Years before spawning', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figChainAge2() {
    var s = '<rect width="400" height="206" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="18" y="16" width="170" height="114" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>';
    s += drawCatfish(103, 52, 0.9);
    s += t(103, 96, 'Mất nhanh', 'Lost fast', { size: 22, weight: 700, fill: '#991b1b' });
    s += '<rect x="212" y="16" width="170" height="114" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>';
    s += drawCatfish(297, 52, 0.56);
    s += t(297, 96, 'Bù chậm', 'Slow gain', { size: 22, weight: 700, fill: '#14532d' });
    s += t(200, 162, 'Mất nhiều hơn bù', 'Losses beat gains', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 206, s);
  }

  function figChainHabitat1() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="22" width="368" height="96" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(114, 70, 1.1);
    s += KL.svg.arrow(172, 70, 232, 70, '#0284c7', 4);
    s += '<ellipse cx="304" cy="96" rx="46" ry="12" fill="#92400e"/>';
    s += '<circle cx="292" cy="84" r="4" fill="#fbbf24"/>';
    s += '<circle cx="306" cy="82" r="4" fill="#fbbf24"/>';
    s += '<circle cx="318" cy="85" r="4" fill="#fbbf24"/>';
    s += t(200, 154, 'Cần sông thông tới bãi đẻ', 'Open path to spawn bed', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figChainHabitat2() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="22" width="368" height="96" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(106, 70, 1.1);
    s += '<rect x="214" y="22" width="44" height="96" fill="none" stroke="#334155" stroke-width="2.5"/>';
    s += '<line x1="228" y1="22" x2="228" y2="118" stroke="#475569" stroke-width="1.6"/>';
    s += '<line x1="244" y1="22" x2="244" y2="118" stroke="#475569" stroke-width="1.6"/>';
    s += '<line x1="214" y1="54" x2="258" y2="54" stroke="#475569" stroke-width="1.6"/>';
    s += '<line x1="214" y1="86" x2="258" y2="86" stroke="#475569" stroke-width="1.6"/>';
    s += t(200, 154, 'Lưới lớn cản cá bố mẹ', 'Large nets trap adults', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figMyth1() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="18" y="20" width="174" height="104" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(105, 72, 1.35);
    s += '<rect x="208" y="20" width="174" height="104" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>';
    s += '<rect x="242" y="42" width="32" height="60" rx="4" fill="#dc2626"/>';
    s += '<rect x="314" y="76" width="32" height="26" rx="4" fill="#16a34a"/>';
    s += t(200, 156, 'Thân to vẫn có thể hết', 'Huge fish can still fall', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figMyth2() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="18" y="20" width="364" height="104" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
    s += drawCatfish(116, 72, 1.35);
    s += t(292, 66, 'Trên 100 kg', 'Over 100 kg', { size: 22, weight: 800, fill: '#92400e' });
    s += t(200, 156, 'Lớn mau vẫn chưa đẻ', 'Big fast, still immature', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figSafety() {
    var s = '<rect width="400" height="202" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>';
    s += '<rect x="18" y="18" width="164" height="108" rx="8" fill="#d6b88c"/>';
    s += '<rect x="182" y="18" width="200" height="108" rx="8" fill="#bae6fd"/>';
    s += '<circle cx="88" cy="54" r="12" fill="#0f172a"/>';
    s += '<line x1="88" y1="66" x2="88" y2="98" stroke="#0f172a" stroke-width="4"/>';
    s += '<line x1="88" y1="76" x2="122" y2="68" stroke="#0f172a" stroke-width="4"/>';
    s += '<circle cx="154" cy="64" r="12" fill="none" stroke="#ea580c" stroke-width="6"/>';
    s += KL.svg.arrow(170, 64, 212, 64, '#ea580c', 3.5);
    s += t(200, 158, 'Ném phao, gọi 114 hoặc 113', 'Throw a float, call 114 or 113', { size: 22, weight: 700, fill: '#991b1b' });
    return card(400, 202, s);
  }

  function figC1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="240" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(108, 72, 0.72);
    s += drawCatfish(192, 72, 0.72);
    s += '<rect x="276" y="20" width="104" height="106" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(328, 82, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, '2 năm: sao chưa tăng?', '2 yrs: why no rise?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figC2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="166" height="106" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += drawCatfish(103, 74, 0.95);
    s += '<rect x="214" y="20" width="166" height="106" rx="10" fill="#e0f2fe" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="282" y="26" width="32" height="94" fill="none" stroke="#334155" stroke-width="2"/>';
    s += '<line x1="298" y1="26" x2="298" y2="120" stroke="#475569" stroke-width="1.5"/>';
    s += '<line x1="282" y1="58" x2="314" y2="58" stroke="#475569" stroke-width="1.5"/>';
    s += '<line x1="282" y1="90" x2="314" y2="90" stroke="#475569" stroke-width="1.5"/>';
    s += t(200, 158, 'Thử gỡ lưới sao cho chắc?', 'How to test lifting nets?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(135, 72, 1.3);
    s += '<rect x="266" y="20" width="114" height="106" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 82, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Loài nào chậm lớn giống vậy?', 'Which species matures slow?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="106" rx="10" fill="#e0f2fe"/>';
    for (var i = 0; i < 6; i++) {
      s += '<circle cx="' + (52 + i * 28) + '" cy="58" r="5" fill="#fbbf24"/>';
      s += '<circle cx="' + (66 + i * 28) + '" cy="86" r="5" fill="#fbbf24"/>';
    }
    s += '<rect x="266" y="20" width="114" height="106" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 82, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Nhiều trứng có bù ngay?', 'Lots of eggs replace fast?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP3() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="360" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(102, 74, 1.1);
    s += '<rect x="192" y="20" width="28" height="106" fill="#64748b" stroke="#334155" stroke-width="2"/>';
    s += t(306, 82, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Chặn đường đẻ thì sao?', 'Blocked path: what next?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP4() {
    var s = '<rect width="400" height="222" rx="14" fill="#f1f5f9"/>';
    var tiles = [
      [10, 16, 'Đầu: 40 con', 'Start: 40'],
      [204, 16, 'Mất: 6 + 1', 'Loss: 6 + 1'],
      [10, 94, '+3 / năm', '+3 / yr'],
      [204, 94, 'Sau 5 năm: ?', 'After 5 yrs: ?']
    ];
    tiles.forEach(function (it) {
      s += '<rect class="p4-tile" x="' + it[0] + '" y="' + it[1] + '" width="186" height="64" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += t(it[0] + 93, it[1] + 28, it[2], it[3], { size: 22, weight: 700, fill: '#0f172a' });
    });
    s += t(200, 186, 'Còn bao nhiêu cá lớn?', 'How many adults left?', { size: 22, weight: 700, fill: '#0f172a' });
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
    var s = '<rect width="400" height="236" rx="14" fill="#f1f5f9"/>';
    s += t(200, 28, 'Thả sống / tiền hụt: chọn?', 'Released / income drop: ?', { size: 22, weight: 700, fill: '#0f172a' });
    var rows = [
      ['A', '96%', '48%'],
      ['B', '12%', '2%'],
      ['C', '84%', '9%'],
      ['D', '57%', '31%']
    ];
    rows.forEach(function (r, idx) {
      var y = 66 + idx * 40;
      s += '<rect x="20" y="' + y + '" width="360" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += t(200, y + 23, r[0] + ': ' + r[1] + ' / ' + r[2], r[0] + ': ' + r[1] + ' / ' + r[2], { size: 22, weight: 700, fill: '#0f172a' });
    });
    return card(400, 236, s);
  }

  function figA1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="360" height="106" rx="10" fill="#e0f2fe"/>';
    s += '<polygon points="48,54 156,54 146,34 58,34" fill="#64748b" stroke="#1e293b" stroke-width="2"/>';
    s += '<line x1="102" y1="54" x2="102" y2="122" stroke="#334155" stroke-width="5"/>';
    s += '<rect x="20" y="108" width="360" height="18" fill="#d6b88c"/>';
    s += t(296, 78, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Cá non giảm nửa: do đâu?', 'Young fish halved: why?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="166" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(103, 72, 0.55);
    s += '<rect x="214" y="20" width="166" height="106" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(297, 72, 1.15);
    s += t(200, 158, 'So 10 cm và 30 cm sao đúng?', 'Compare 10 cm vs 30 cm?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA3() {
    var s = '<rect width="400" height="202" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="18" y="18" width="136" height="106" rx="8" fill="#d6b88c"/>';
    s += '<rect x="154" y="18" width="228" height="106" rx="8" fill="#e0f2fe"/>';
    s += '<circle cx="80" cy="54" r="11" fill="#334155"/>';
    s += '<line x1="80" y1="65" x2="80" y2="96" stroke="#334155" stroke-width="4"/>';
    s += drawCatfish(268, 74, 1.3);
    s += t(200, 158, 'Cá mắc lưới: con làm gì?', 'Catfish in net: what to do?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 202, s);
  }

  function figSummary() {
    var s = '<rect width="400" height="196" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="16" y="18" width="368" height="104" rx="10" fill="#e0f2fe"/>';
    s += drawCatfish(138, 72, 1.25);
    s += drawCatfish(278, 72, 0.65);
    s += t(200, 154, 'Giữ cá lớn, giữ sông', 'Save adults & river', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 196, s);
  }

  function figKp(kind) {
    var s = '<rect width="400" height="140" rx="14" fill="#f1f5f9"/>';
    if (kind === 'age') {
      s += '<rect x="30" y="34" width="340" height="20" rx="6" fill="#cbd5e1"/>';
      s += '<rect x="30" y="34" width="210" height="20" rx="6" fill="#f59e0b"/>';
      s += '<rect x="240" y="34" width="130" height="20" rx="6" fill="#16a34a"/>';
      s += t(200, 92, 'Nhiều năm mới đẻ', 'Years before spawning', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'balance') {
      s += '<rect x="120" y="20" width="44" height="54" rx="4" fill="#dc2626"/>';
      s += '<rect x="236" y="46" width="44" height="28" rx="4" fill="#16a34a"/>';
      s += t(200, 102, 'Mất nhanh, bù chậm', 'Fast loss, slow gain', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'river') {
      s += '<rect x="30" y="20" width="340" height="54" rx="8" fill="#e0f2fe"/>';
      s += drawCatfish(170, 48, 0.9);
      s += KL.svg.arrow(220, 48, 290, 48, '#16a34a', 4);
      s += t(200, 102, 'Sông thông, thả cá', 'Open river, release', { size: 22, weight: 700, fill: '#0f172a' });
    } else {
      s += '<circle cx="110" cy="46" r="18" fill="#38bdf8"/>';
      s += '<circle cx="200" cy="46" r="18" fill="#38bdf8"/>';
      s += '<circle cx="290" cy="46" r="18" fill="#22c55e"/>';
      s += t(200, 102, 'Quần thể và quần xã', 'Pop & community', { size: 22, weight: 700, fill: '#0f172a' });
    }
    return card(400, 140, s);
  }

  KL.registerLesson({
    id: 'b8-giant-catfish',
    version: 1,
    subject: 'biology',
    grade: 8,
    title: q(
      'Cá tra dầu nặng gần 300 kg: chỉ ăn rong tảo, sao vẫn sắp hết?',
      'Mekong giant catfish eat only algae: so why are they nearly gone?'
    ),
    summary: q(
      'Bài mở rộng về quần thể cá tra dầu: lớn chậm tới tuổi sinh sản nên mất nhanh hơn bù.',
      'Extension lesson on Mekong giant catfish populations: slow maturity makes losses beat gains.'
    ),
    terms: [
      q('quần thể', 'population'),
      q('kích thước quần thể', 'population size'),
      q('nhóm tuổi', 'age group'),
      q('môi trường sống', 'habitat')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Bí Ẩn Sinh Học',
        verified: '2027-01-02',
        title: q('Bên trong cơ thể cá tra dầu sông Mê Kông', 'Inside the body of a Mekong giant catfish (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=2eW0_Y_4Xwo'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'MONSTERSH2O',
        verified: '2027-01-02',
        title: q('Cá tra dầu: gã khổng lồ hiền lành sắp biến mất (tiếng Anh)', 'Mekong giant catfish: a gentle giant close to extinction'),
        url: 'https://www.youtube.com/watch?v=1_yazFn-2Co'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Cá tra dầu sông Mê Kông có thể nặng gần 300 kg. Lớn lên nó rụng hết răng và chỉ ăn rong tảo bám trên đá. Thức ăn ngoài sông nhiều, thân lại to lớn, vậy sao quần thể cá này vẫn ngày càng hiếm?',
          'Mekong giant catfish can weigh nearly 300 kg. As adults they lose their teeth and eat only algae on rocks. River algae are abundant and adults are huge, so why is the population shrinking?'
        ),
        prompt: q(
          'Theo con, lý do chính nào khiến quần thể cá tra dầu khó hồi phục?',
          'Which main reason makes the Mekong giant catfish population slow to recover?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Cá tra dầu thân xám bụng trắng bơi gần đá phủ rong tảo xanh.', 'Grey Mekong giant catfish with white belly swimming near algae-covered rock.')
        },
        answer: 1,
        options: [
          {
            text: q('Vì rong tảo trên sông nước ngọt đang biến mất sạch hoàn toàn ở mọi khúc sông.', 'Because freshwater river algae have completely vanished from every stretch of river.')
          },
          {
            text: q('Vì cá mất nhiều năm mới tới tuổi sinh sản, khó bù kịp số cá lớn bị mất.', 'Because fish take many years to reach spawning age and cannot replace losses fast.')
          },
          {
            text: q('Vì cá tra dầu trưởng thành ăn thịt nhau khi sống chung một khúc sông.', 'Because adult Mekong giant catfish eat each other in the same stretch of river.')
          }
        ],
        reveal: q(
          'Rong tảo không thiếu, nhưng cá tra dầu phải nhiều năm mới tới tuổi sinh sản. Khi cá lớn mất đi nhanh hơn số cá non kịp trưởng thành, kích thước quần thể giảm dần.', 'Algae are plentiful, yet Mekong giant catfish take many years to reach spawning age. When adults are lost faster than young fish mature, the population shrinks.'
        )
      },
      explore: {
        intro: q(
          'Giả sử con đang theo dõi một khúc sông Mê Kông. Hãy thử hai trò chơi đoán trước kết quả dưới đây để kiểm tra cách kích thước quần thể thay đổi và phân biệt các cấp tổ chức sống.',
          'Suppose you are tracking one Mekong river stretch. Try both predict-first games below to test how population size shifts and tell ecological levels apart.'
        ),
        widget: 'b8-giant-catfish/lab',
        tasks: [
          {
            id: 'b8tr-t1', auto: true,
            text: q(
              'Trò "Sau nhiều năm, cá trưởng thành ít hơn hay nhiều hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "After many years, fewer or more adult fish?": get 4 cases right on the first try.'
            )
          },
          {
            id: 'b8tr-t2', auto: true,
            text: q(
              'Trò "Gọi là gì cho đúng?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What is the right ecological term?": get 4 cases right on the first try.'
            )
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai khung số liệu thật: cá năm 2005 dài 2,7 m, nặng 293 kg; cá bố mẹ bắt được ước chừng 6 tới 12 tuổi.', 'Two real figures: a 2005 fish 2.7 m long, 293 kg; captured parents estimated at 6 to 12 years old.')
          },
          {
            type: 'text',
            text: q(
              'Năm 2005 ở bắc Thái Lan, người ta đo được một con dài 2,7 m, nặng 293 kg. Cá bố mẹ bắt ngoài sông ở đó được ước chừng 6 tới 12 tuổi.', 'In 2005 in northern Thailand, one fish measured 2.7 m and 293 kg. Parent fish caught in the river there were estimated at 6 to 12 years old.'
            )
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainDiet1(),
                alt: q('Cá bột nhỏ ăn các sinh vật tí hon trong nước.', 'Tiny fry eating microscopic water animals.'),
                text: q('Lúc mới nở, cá con ăn các sinh vật nhỏ li ti trôi trong dòng nước.', 'Newly hatched fry eat tiny animals drifting in the river.')
              },
              {
                svg: figChainDiet2(),
                alt: q('Cá lớn không răng ăn rong tảo bám trên đá nâu.', 'Toothless adult fish grazing algae on brown rocks.'),
                text: q('Lớn lên, răng rụng hết; cá chuyển hẳn sang ăn rong tảo trên đá.', 'As they grow, teeth fall out and adults graze algae on rocks.')
              }
            ]
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainAge1(),
                alt: q('Thanh tuổi cá chia hai đoạn: đoạn dài chưa đẻ và đoạn tới tuổi đẻ.', 'Age bar in two parts: a long young stage and a stage that can spawn.'),
                text: q('Cá non phải lớn nhiều năm mới tới tuổi đẻ nên nguồn bù rất chậm.', 'Young fish grow for many years before spawning, so replacement is slow.')
              },
              {
                svg: figChainAge2(),
                alt: q('Bên trái cá lớn mất nhanh, bên phải cá non bù chậm.', 'Left shows rapid adult loss; right shows slow recruitment.'),
                text: q('Khi tử vong và đánh bắt vượt số cá kịp trưởng thành, quần thể thu hẹp.', 'When losses exceed newly matured fish, population size shrinks.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b8tr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử một vùng sông cấm bắt cá lớn suốt 2 năm, nhưng đếm bãi đẻ vẫn chưa thấy tăng. Vì sao?',
                'Suppose a river area bans catching big fish for 2 years, yet spawning counts have not risen. Why?'
              ),
              figure: {
                svg: figC1(),
                alt: q('Cá con được giữ lại 2 năm nhưng bãi đẻ vẫn chưa tăng.', 'Young fish saved for 2 years while spawning count stays flat.')
              },
              options: [
                {
                  text: q('Vì cá tra dầu chỉ đẻ một lần duy nhất trong đời rồi chết ngay sau mùa đó.', 'Because Mekong giant catfish spawn only once in their lives and die right afterwards.'),
                  correct: false,
                  feedback: q('Cá lớn sống sót qua mùa đẻ thì năm sau có đẻ nữa không?', 'Can an adult that survives one spawning season spawn again later?')
                },
                {
                  text: q('Vì suốt 2 năm không ai bắt, cá lớn đông lên rồi ăn hết trứng của nhau ở bãi đẻ.', 'Because in 2 years without fishing, the big fish multiplied and ate each other’s eggs.'),
                  correct: false,
                  feedback: q('Cá tra dầu lớn không có răng, chủ yếu ăn gì?', 'Adult giant catfish have no teeth. What do they mainly eat?')
                },
                {
                  text: q('Vì cá con được giữ lại cần nhiều năm mới tới tuổi sinh sản, 2 năm thì chưa kịp.', 'Because saved young fish need many years to spawn; 2 years is too few.'),
                  correct: true,
                  feedback: q('Lứa cá được giữ lại còn non, phải chờ lâu hơn mới thấy bãi đẻ đông lên.', 'The saved fish are still young, so it takes longer before spawning beds fill up.')
                },
                {
                  text: q('Vì cá lớn quen bị lưới vây nên không chịu đẻ khi khúc sông trở nên quá yên tĩnh.', 'Because big fish are used to nets and refuse to spawn when the river gets quiet.'),
                  correct: false,
                  feedback: q('Lưới vây làm cá dễ đẻ hơn hay khó đẻ hơn?', 'Do nets make spawning easier or harder for fish?')
                }
              ],
              explain: q(
                'Cá tra dầu phải nhiều năm mới tới tuổi sinh sản. Sau 2 năm giữ cá, lứa cá non vẫn chưa đủ tuổi lên bãi đẻ nên số ổ trứng chưa tăng kịp.', 'Mekong giant catfish need many years to mature. After only 2 years, saved young fish cannot spawn yet, so nest counts have not risen.'
              )
            }
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChainHabitat1(),
                alt: q('Cá trưởng thành bơi dọc khúc sông thông thoáng về bãi đẻ.', 'Adult fish swimming along an open river to spawning beds.'),
                text: q('Môi trường sống của cá cần dòng sông thông thoáng giữa nơi kiếm ăn và bãi đẻ.', 'Their habitat needs an open river linking feeding areas and spawning beds.')
              },
              {
                svg: figChainHabitat2(),
                alt: q('Tấm lưới xám đậm chắn ngang đường cá trưởng thành.', 'Dark grey net grid blocking adult fish.'),
                text: q('Lưới mắt lớn giăng dày mùa đẻ dễ cuốn mất cá bố mẹ đang đi sinh sản.', 'Dense large-mesh nets in spawning season easily trap breeding adults.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: "Con vật to, không ai dám ăn thì không thể hết"', 'Myth 1: "A huge animal with no predators cannot run out"'),
            svg: figMyth1(),
            alt: q('Cột mất đi cao hơn cột bổ sung dù cá rất to.', 'Loss bar taller than gain bar despite huge fish size.'),
            text: q(
              'Không đúng: kích thước quần thể phụ thuộc số cá thể thêm vào so với số mất đi, không phụ thuộc thân to hay nhỏ.',
              'Not true: population size depends on recruits added versus individuals lost, not on body size.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: "Cá lớn mau thì chắc đẻ sớm"', 'Myth 2: "Fast-growing fish must spawn early"'),
            svg: figMyth2(),
            alt: q('Cá nặng trên 100 kg nhưng vẫn chưa tới tuổi đẻ.', 'Fish over 100 kg still not at spawning age.'),
            text: q(
              'Không đúng: cá tra dầu lớn nhanh nhưng vẫn cần nhiều năm mới trưởng thành; có con trên 100 kg vẫn chưa đẻ.',
              'Not true: Mekong giant catfish grow fast yet still take many years to mature; fish over 100 kg may not spawn yet.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b8tr-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử muốn kiểm tra gỡ lưới mắt to mùa đẻ có giúp tăng cá con không, cách làm nào đáng tin nhất?',
                'Suppose we test whether lifting large-mesh nets in spawning season boosts young fish. Which test is most reliable?'
              ),
              figure: {
                svg: figC2(),
                alt: q('So sánh khúc sông gỡ lưới và khúc sông giữ lưới.', 'Comparing river stretches with nets lifted versus nets kept.')
              },
              options: [
                {
                  text: q('Chọn 6 khúc sông giống nhau: 3 khúc gỡ lưới, 3 khúc giữ nguyên, đếm cá con suốt 3 mùa.', 'Pick 6 similar stretches: 3 lift nets, 3 keep nets, count young fish for 3 seasons.'),
                  correct: true,
                  feedback: q('Cách này có đối chứng rõ, nhiều khúc sông và theo dõi 3 mùa nên tránh sai lệch do may rủi một năm.', 'This has a fair control group, multiple stretches, and 3 seasons to avoid single-year luck.')
                },
                {
                  text: q('Chỉ gỡ lưới đúng 1 tuần ở 1 khúc sông rồi hỏi người đi ghe xem có thấy nhiều cá hơn không.', 'Lift nets for 1 week in 1 stretch and ask boaters whether they notice more fish.'),
                  correct: false,
                  feedback: q('Một tuần, một khúc sông, hỏi cảm giác: có con số nào để so không?', 'One week, one stretch, asking for impressions: are there any numbers to compare?')
                },
                {
                  text: q('Gỡ lưới ở khúc nước trong, giữ lưới ở khúc nước đục rồi so số cá con sau đúng 1 tháng.', 'Lift nets in a clear stretch and keep them in a muddy stretch for just 1 month.'),
                  correct: false,
                  feedback: q('Hai khúc sông này khác nhau mấy thứ?', 'How many things differ between these two stretches?')
                },
                {
                  text: q('Đếm cá con ở một ao nuôi nhỏ rồi suy thẳng sang cả dòng sông chính ngoài tự nhiên.', 'Count young fish in one small fish pond and assume the same for the main river.'),
                  correct: false,
                  feedback: q('Trong ao nuôi có lưới mùa đẻ và dòng chảy như ngoài sông không?', 'Does a pond have spawning-season nets and a current like the river?')
                }
              ],
              explain: q(
                'Thử nghiệm đáng tin cần các khúc sông tương đồng, có nhóm gỡ lưới và nhóm đối chứng giữ lưới, theo dõi nhiều mùa để tách riêng ảnh hưởng của lưới.',
                'A reliable test compares similar stretches with and without nets across several seasons so the effect of removing nets is clear.'
              )
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn ven sông nước', 'Riverbank safety'),
            svg: figSafety(),
            alt: q('Bạn nhỏ đứng trên bờ ném phao về phía mặt nước.', 'Child standing on shore throwing a life ring toward the water.'),
            text: q(
              'Đừng xuống sông bắt cá. Thấy ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao hay đưa cây, gọi 114 hoặc 113.',
              'Do not enter the river to catch fish. If someone falls in: do not jump in, shout for adults, throw a float or stick, call 114 or 113.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8tr-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Loài nào dưới đây cũng chậm lớn, ít con và dễ suy giảm quần thể khi mất cá thể trưởng thành giống cá tra dầu?',
              'Which species below also matures slowly with few offspring, making its population vulnerable when adults are lost?'
            ),
            figure: {
              svg: figP1(),
              alt: q('Cá tra dầu bên trái, dấu hỏi đại diện loài tương tự bên phải.', 'Giant catfish on the left and a question mark for a similar species on the right.')
            },
            options: [
              {
                text: q('Chuột đồng sinh nhiều lứa mỗi năm và lớn rất nhanh.', 'Field mice that have many litters each year and mature very fast.'),
                correct: false,
                feedback: q('Chuột đồng mất bao lâu thì sinh lứa mới?', 'How long before field mice have a new litter?')
              },
              {
                text: q('Voi rừng mỗi lứa thường một con và mất nhiều năm mới lớn.', 'Forest elephants that usually have one calf and take many years to mature.'),
                correct: true,
                feedback: q('Voi rừng mất nhiều năm mới tới tuổi sinh sản và ít con, nên mỗi cá thể lớn mất đi rất khó bù kịp.', 'Forest elephants take many years to mature and have few young, so lost adults are hard to replace.')
              },
              {
                text: q('Bọ gậy muỗi nở hàng loạt chỉ sau vài ngày trong vũng nước.', 'Mosquito larvae hatching by the hundreds after just a few days.'),
                correct: false,
                feedback: q('Lăng quăng thành muỗi nhanh hay chậm?', 'Do mosquito larvae become adults quickly or slowly?')
              },
              {
                text: q('Bèo tấm nhân đôi phủ kín mặt ao chỉ trong ít ngày nắng.', 'Duckweed doubling to cover a pond in just a few sunny days.'),
                correct: false,
                feedback: q('Vớt bớt bèo tấm thì mấy ngày sau mặt ao ra sao?', 'If you scoop out some duckweed, what does the pond look like days later?')
              }
            ],
            explain: q(
              'Voi rừng có nhóm tuổi trước sinh sản dài và mỗi lứa thường chỉ một con. Giống cá tra dầu, quần thể voi phục hồi rất chậm khi mất cá thể trưởng thành.',
              'Forest elephants take many years to reach breeding age and usually have one calf. Like giant catfish, their population recovers very slowly after losing adults.'
            )
          },
          {
            id: 'b8tr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Tí nói: "Cá tra dầu đẻ cả đống trứng nên bắt vài con cá mẹ thì lứa mới bù lại ngay." Chỗ sai ở đâu?',
              'Ti says: "Giant catfish lay tons of eggs, so catching a few mothers is replaced right away." What is wrong?'
            ),
            figure: {
              svg: figP2(),
              alt: q('Nhiều trứng cá vàng bên trái và dấu hỏi bên phải.', 'Many yellow fish eggs on the left and a question mark on the right.')
            },
            options: [
              {
                text: q('Cá tra dầu mỗi mùa chỉ đẻ vài trứng, bạn Tí đếm nhầm trứng của loài cá khác.', 'Giant catfish lay only a few eggs each season; Ti counted eggs of another species.'),
                correct: false,
                feedback: q('Một con cá mẹ to như vậy đẻ nhiều hay ít trứng?', 'Does such a large mother fish lay many eggs or few?')
              },
              {
                text: q('Trứng cá tra dầu chìm hẳn xuống bùn đáy sông nên hầu như không bao giờ nở được.', 'Giant catfish eggs sink deep into river mud and almost never hatch at all.'),
                correct: false,
                feedback: q('Nếu trứng không bao giờ nở thì loài này còn tới nay được không?', 'If the eggs never hatched, could this species still exist today?')
              },
              {
                text: q('Cá mẹ chỉ đẻ vào giữa mùa khô cạn nên không còn nước sâu cho cá con bơi đi.', 'Mothers spawn only in the dry season when rivers lack deep water for fry.'),
                correct: false,
                feedback: q('Cá con cần nước sâu hay nước cạn để bơi đi?', 'Do young fish need deep or shallow water to swim away?')
              },
              {
                text: q('Phần lớn cá bột chết non, còn số sống sót phải mất nhiều năm mới tới tuổi đẻ.', 'Most fry die young, and survivors still need many years to reach spawning age.'),
                correct: true,
                feedback: q('Trứng nhiều không có nghĩa là bù được ngay, vì ít cá con sống sót và chúng lớn lên rất lâu mới đẻ.', 'Many eggs do not mean quick replacement: few fry survive and they take years to spawn.')
              }
            ],
            explain: q(
              'Ngoài tự nhiên, phần lớn cá bột bị ăn thịt hoặc chết sớm. Số ít sống sót còn phải nhiều năm mới tới tuổi sinh sản nên không thể bù ngay.', 'In the wild, most fry are eaten or die early. The few survivors still need many years to spawn, so losses are never replaced right away.'
            )
          },
          {
            id: 'b8tr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử một con đập chắn ngang giữa nơi kiếm ăn và bãi đẻ mà không có đường cá đi. Sau nhiều năm, đàn cá sẽ ra sao?',
              'Suppose a dam blocks the path between feeding and spawning grounds with no fish pass. What happens after many years?'
            ),
            figure: {
              svg: figP3(),
              alt: q('Bức tường đập xám chặn ngang dòng sông trước mặt cá tra dầu.', 'Grey dam wall blocking the river ahead of a giant catfish.')
            },
            options: [
              {
                text: q('Vài năm đầu vẫn thấy cá lớn, nhưng thiếu lứa cá con nên quần thể giảm dần.', 'Adults are still seen for a few years, yet lacking new young the group shrinks.'),
                correct: true,
                feedback: q('Cá trưởng thành sống lâu nên chưa mất hết ngay, nhưng không tới được bãi đẻ thì đàn teo dần.', 'Adults live long so they do not vanish at once, but without reaching the beds the group dwindles.')
              },
              {
                text: q('Toàn bộ cá trưởng thành trên sông chết sạch ngay trong tuần đầu tiên sau khi xây đập.', 'Every adult fish in the river dies within the very first week after construction.'),
                correct: false,
                feedback: q('Ở chỗ kiếm ăn vẫn còn rong tảo, cá lớn có chết liền không?', 'Algae remain at the feeding area. Would adults die at once?')
              },
              {
                text: q('Cá lớn đẻ luôn tại chỗ kiếm ăn, nên số cá con mỗi năm vẫn y như trước khi có đập.', 'Adults simply spawn at the feeding area, so young fish stay as many as before the dam.'),
                correct: false,
                feedback: q('Nếu chỗ nào cũng đẻ được thì vì sao cá phải bơi xa tới bãi đẻ?', 'If any place would do, why do the fish swim so far to spawn?')
              },
              {
                text: q('Kích thước quần thể tăng vọt gấp đôi vì cá lớn không còn phải bơi đường xa nữa.', 'Population size doubles quickly because large fish no longer have to swim far.'),
                correct: false,
                feedback: q('Mỗi năm có thêm cá con thì đàn mới tăng. Cá con đến từ đâu?', 'A population grows only if young fish join. Where do they come from?')
              }
            ],
            explain: q(
              'Cá trưởng thành sống nhiều năm nên ban đầu vẫn còn gặp trên sông. Tuy nhiên, không tới được bãi đẻ khiến thiếu lứa kế cận, kích thước quần thể giảm dần theo thời gian.',
              'Adults live for years so they do not vanish overnight. Yet being blocked from spawning cuts off new recruits, causing population size to shrink over time.'
            )
          },
          {
            id: 'b8tr-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử khúc sông có 40 con cá tra dầu lớn. Mỗi năm 6 con bị bắt, 1 con chết già và 3 con cá non trưởng thành. Sau 5 năm còn bao nhiêu con?',
              'Suppose a river stretch has 40 adult giant catfish. Each year 6 are caught, 1 dies of old age, and 3 young fish mature. After 5 years, how many adults remain?'
            ),
            figure: {
              svg: figP4(),
              alt: q('Bốn ô số liệu: ban đầu 40 con, mất 6 cộng 1 mỗi năm, thêm 3 mỗi năm, hỏi sau 5 năm.', 'Four data tiles: start 40, lose 6 plus 1 yearly, gain 3 yearly, find total after 5 years.')
            },
            answer: 20,
            tolerance: 0,
            unit: q('con', 'fish'),
            hint: q(
              'Mỗi năm đàn cá lớn thay đổi bao nhiêu con, tính cả mất đi lẫn thêm vào?', 'By how many does the adult group change each year, counting both losses and gains?'
            ),
            wrongFeedback: q(
              'Con đã dùng hết các con số trong đề chưa, và đề hỏi sau mấy năm?', 'Have you used every number given, and after how many years does the question ask?'
            ),
            commonErrors: [
              {
                value: 36,
                feedback: q('Con số này là sau một năm hay sau hết khoảng thời gian đề hỏi?', 'Is this the number after one year or after the whole period asked?')
              },
              {
                value: 25,
                feedback: q('Cá lớn mất đi vì mấy lí do?', 'For how many reasons are adults lost?')
              },
              {
                value: 5,
                feedback: q('Mỗi năm đàn cá lớn chỉ mất đi, hay còn được thêm vào?', 'Does the adult group only lose fish each year, or also gain some?')
              }
            ],
            explain: q(
              'Mỗi năm đàn mất 6 + 1 = 7 con và thêm 3 con trưởng thành, nên hụt ròng 4 con mỗi năm. Sau 5 năm hụt 20 con, còn lại 40 − 20 = 20 con.',
              'Each year the group loses 6 + 1 = 7 fish and gains 3 new adults, a net drop of 4 per year. Over 5 years it loses 20, leaving 40 − 20 = 20 fish.'
            )
          },
          {
            id: 'b8tr-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Xếp 5 giai đoạn vòng đời cá tra dầu theo đúng thứ tự từ lúc cá bố mẹ đi đẻ tới lứa mới.',
              'Put these 5 stages of the Mekong giant catfish life cycle in order from spawning to the next brood.'
            ),
            figure: {
              svg: figP5(),
              alt: q('Năm ô đánh số 1 đến 5 để xếp thứ tự vòng đời cá tra dầu.', 'Five numbered boxes from 1 to 5 for ordering the life cycle.')
            },
            items: [
              { text: q('Cá trưởng thành bơi ngược dòng tới bãi đẻ', 'Adults swim upstream to spawning beds') },
              { text: q('Trứng nở thành cá bột nhỏ xíu', 'Eggs hatch into tiny fry') },
              { text: q('Cá con ăn sinh vật nhỏ trong nước', 'Young fish eat tiny water animals') },
              { text: q('Răng rụng hết, cá chuyển sang ăn rong tảo', 'Teeth fall out and fish switch to algae') },
              { text: q('Cá tới tuổi trưởng thành, đẻ ra lứa mới', 'Fish reach spawning age and start a new brood') }
            ],
            wrongFeedback: q(
              'Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'
            ),
            explain: q(
              'Cá lớn ngược dòng đẻ trứng, trứng nở cá bột ăn sinh vật nhỏ, lớn lên rụng răng chuyển sang ăn rong tảo rồi đợi nhiều năm mới tới tuổi đẻ lứa mới.',
              'Adults swim upstream to spawn, fry hatch and eat tiny animals, lose teeth to eat algae as they grow, and mature years later to produce a new brood.'
            )
          },
          {
            id: 'b8tr-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử 4 cách làm (A–D) cho tỉ lệ thả sống 12 tới 96%; tiền hụt 2 tới 48%. Cần thả sống từ 80% trở lên và hụt tiền không quá 15%. Chọn cách nào?',
              'Suppose 4 plans (A–D) give live release from 12 to 96% and income drop from 2 to 48%. We need at least 80% released alive and at most a 15% income drop. Which plan?'
            ),
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 cách làm: A 96% và 48%, B 12% và 2%, C 84% và 9%, D 57% và 31%.', 'Table of 4 plans: A 96% and 48%, B 12% and 2%, C 84% and 9%, D 57% and 31%.')
            },
            options: [
              {
                text: q('Cách A vì tỉ lệ thả sống cá lớn cao nhất ở mức 96%.', 'Plan A because its live release rate is highest at 96%.'),
                correct: false,
                feedback: q('Cách A làm hụt bao nhiêu phần trăm tiền? Mức cho phép là bao nhiêu?', 'What share of income does plan A cost? What is allowed?')
              },
              {
                text: q('Cách B vì mức hụt tiền đánh bắt thấp nhất chỉ 2%.', 'Plan B because its income drop is lowest at just 2%.'),
                correct: false,
                feedback: q('Cách B thả sống được bao nhiêu phần trăm? Mức cần là bao nhiêu?', 'What share does plan B release alive? What is needed?')
              },
              {
                text: q('Cách C vì thả sống 84% cá lớn và chỉ hụt 9% tiền đánh bắt.', 'Plan C because it releases 84% alive with only a 9% income drop.'),
                correct: true,
                feedback: q('84% cao hơn mức 80% cần có, còn 9% thấp hơn mức 15% cho phép.', '84% is above the 80% needed, and 9% is below the 15% allowed.')
              },
              {
                text: q('Cách D vì hai con số 57% và 31% đều nằm ở mức giữa.', 'Plan D because 57% and 31% both sit in the middle.'),
                correct: false,
                feedback: q('Con so từng số của cách D với hai mức: có đạt không?', 'Compare each number of plan D with the two limits: does it pass?')
              }
            ],
            explain: q(
              'Chỉ cách C đạt cả hai mức: thả sống 84% cao hơn mức 80%, tiền hụt 9% thấp hơn mức 15%.', 'Only plan C meets both limits: 84% released alive is above 80%, and a 9% income drop is below 15%.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Giả sử con là người quan sát trẻ bên bờ sông Mê Kông. Hãy vận dụng kiến thức về quần thể và môi trường sống để xử lý ba tình huống thực tế dưới đây.',
          'Suppose you are a young observer on the Mekong riverbank. Apply population and habitat ideas to three real-world situations below.'
        ),
        questions: [
          {
            id: 'b8tr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử bãi đẻ có cá non giảm nửa dù mực nước, tháng đếm và cá lớn không đổi; cả mùa có sà lan hút cát đậu tại đó. Nên nghi và kiểm tra gì?',
              'Suppose young fish halved at a spawning bed while water level, month, and adults stayed steady, with a sand-dredging barge anchored there all season. What should we suspect and test?'
            ),
            figure: {
              svg: figA1(),
              alt: q('Sà lan thả ống xuống đáy sông cạnh dấu hỏi về cá non giảm nửa.', 'Barge with pipe to riverbed next to a question mark on halved young fish.')
            },
            options: [
              {
                text: q('Nghi cá tự đổi tháng đẻ nên chỉ cần chuyển lịch đếm cá con sang giữa mùa khô năm sau tại khúc sông đó.', 'Suspect fish changed spawning month and move young-fish counts to dry season next year in that stretch.'),
                correct: false,
                feedback: q('Năm nay người ta đếm vào tháng khác hay cùng tháng với năm trước?', 'Was the count this year in a different month or the same one?')
              },
              {
                text: q('Nghi cá lớn bỏ ăn rong tảo tự nhiên nên đem thả thêm nhiều thức ăn viên xuống khúc sông trong mùa nước.', 'Suspect adults stopped eating river algae and dump extra fish pellets into the water during the season.'),
                correct: false,
                feedback: q('Số cá bố mẹ năm nay có ít đi không?', 'Are there fewer parent fish this year?')
              },
              {
                text: q('Nghi nước sông lạnh hơn mọi năm nên chỉ cần đo nhiệt độ mặt nước đúng một buổi sáng là đủ kết luận.', 'Suspect cooler river water and measure the surface temperature on one single morning to decide.'),
                correct: false,
                feedback: q('Đo một buổi sáng có đủ nói về cả mùa không?', 'Can one morning’s reading tell you about a whole season?')
              },
              {
                text: q('Nghi hút cát làm hỏng bãi; đếm cá non ở 3 bãi có hút cát và 3 bãi không hút cát cùng tháng, cùng cách.', 'Suspect sand dredging harmed the bed; count young in 3 dredged vs 3 undredged beds, same month.'),
                correct: true,
                feedback: q('So 3 bãi có và 3 bãi không hút cát, cùng tháng, cùng cách đếm thì thấy rõ việc hút cát có làm hại chỗ đẻ không.', 'Comparing 3 dredged and 3 undredged beds, same month and method, shows whether dredging harms the beds.')
              }
            ],
            explain: q(
              'Các yếu tố khác giữ nguyên trong khi sà lan hút cát hoạt động suốt mùa là manh mối rõ nhất. So sánh 3 bãi có hút cát với 3 bãi không hút cát cùng tháng, cùng cách giúp kiểm tra công bằng.',
              'With other factors steady, season-long sand dredging is the strongest clue. Comparing 3 dredged versus 3 undredged beds in the same month with the same method gives a fair test.'
            )
          },
          {
            id: 'b8tr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử trại giống muốn biết thả cá con cỡ 10 cm hay 30 cm sống tốt hơn ngoài sông. Cách thử nào công bằng nhất?',
              'Suppose a hatchery wants to know whether releasing 10 cm or 30 cm young fish survives better in the river. Which test is fairest?'
            ),
            figure: {
              svg: figA2(),
              alt: q('Cá con cỡ nhỏ 10 cm bên trái và cỡ lớn 30 cm bên phải.', 'Smaller 10 cm young fish on the left and larger 30 cm fish on the right.')
            },
            options: [
              {
                text: q('Thả toàn bộ cá cỡ 10 cm vào giữa mùa mưa lớn và thả cá cỡ 30 cm vào giữa mùa khô cạn.', 'Release all 10 cm fish in peak rainy season and release all 30 cm fish in peak dry season.'),
                correct: false,
                feedback: q('Hai nhóm gặp điều kiện sông giống nhau hay khác nhau?', 'Did the two groups meet the same river conditions?')
              },
              {
                text: q('Gắn thẻ 100 con mỗi cỡ cùng đàn bố mẹ, thả cùng ngày và chỗ, đếm thẻ gặp lại sau 1 năm.', 'Tag 100 of each size from same parents, release same day and spot, count tags after 1 year.'),
                correct: true,
                feedback: q('Cách này giữ giống nhau nguồn bố mẹ, ngày thả, địa điểm và số lượng nên so được đúng ảnh hưởng của cỡ cá.', 'Keeping parents, release day, spot, and count identical isolates the effect of fish size.')
              },
              {
                text: q('Thả 20 con cỡ 10 cm ra ngoài dòng sông chính và thả 200 con cỡ 30 cm trong ao nuôi kín.', 'Release 20 of the 10 cm fish in the main river and 200 of the 30 cm fish in a closed pond.'),
                correct: false,
                feedback: q('Hai nhóm khác nhau mấy thứ ngoài cỡ cá?', 'Besides size, how many things differ between the groups?')
              },
              {
                text: q('Không cần gắn thẻ theo dõi, chỉ ước lượng bằng mắt sau 1 tuần xem nhóm nào bơi nhanh hơn.', 'Skip tagging completely and just eyeball after 1 week which size group appears to swim faster.'),
                correct: false,
                feedback: q('Không có thẻ thì làm sao biết con nào thuộc nhóm nào?', 'Without tags, how would you know which fish is from which group?')
              }
            ],
            explain: q(
              'Để so công bằng chỉ một biến là kích cỡ, cần cùng đàn bố mẹ, cùng số lượng 100 con có gắn thẻ, thả cùng ngày, cùng nơi và đếm lại sau 1 năm.',
              'To isolate size alone, use the same parents, 100 tagged fish per size, release on the same day and spot, and count recaptured tags after 1 year.'
            )
          },
          {
            id: 'b8tr-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Đang đứng trên bờ, con thấy bác hàng xóm kéo lưới trúng một con cá tra dầu còn sống và định đem ra chợ bán. Con sẽ nói và làm gì?',
              'Standing on shore, you see a neighbour pull up a live Mekong giant catfish and plan to sell it at the market. What will you say and do?'
            ),
            figure: {
              svg: figA3(),
              alt: q('Bạn nhỏ đứng trên bờ nhìn con cá tra dầu còn sống mắc lưới dưới nước.', 'Child standing on shore looking at a live giant catfish in a net in the water.')
            },
            points: [
              q('Nói nhẹ rằng cá tra dầu rất hiếm, được bảo vệ và mất nhiều năm mới bù lại được.', 'Explain politely it is rare, protected, and takes many years to replace.'),
              q('Nhờ bác giữ cá trong nước, gỡ lưới thả lại và nhờ người lớn báo thuỷ sản.', 'Ask to keep it in water, untangle and release it, and notify fisheries staff.'),
              q('Đứng yên trên bờ, không lội xuống sông để giữ an toàn.', 'Stay on shore and do not wade into the river to stay safe.')
            ],
            model: q(
              'Mình đứng trên bờ, không xuống nước. Mình nói với bác: cá tra dầu rất hiếm, được bảo vệ, nhiều năm mới có con lớn thế chỗ. Nhờ bác giữ cá dưới nước, gỡ lưới thả ra, rồi người lớn báo cán bộ thuỷ sản.', 'I stay on the bank. I say giant catfish are rare and protected, and it takes many years to replace an adult. I ask him to keep it in the water, free it from the net, and let an adult tell fisheries officers.'
            ),
            explain: q(
              'Câu trả lời tốt kết hợp bảo vệ loài hiếm chậm lớn với an toàn sông nước: thuyết phục thả cá trong nước, nhờ người lớn báo thuỷ sản và luôn đứng trên bờ.',
              'A strong answer combines protecting a slow-maturing rare species with river safety: urge release in water, have adults notify fisheries staff, and stay on shore.'
            )
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: chuẩn bị 2 cái tô, mỗi tô 20 hạt đậu (giả sử là 20 cá trưởng thành). Tô lớn chậm: mỗi lượt lấy ra 4 hạt, bỏ vào 1 hạt. Tô lớn nhanh: mỗi lượt lấy ra 4 hạt, bỏ vào 4 hạt. Chơi 5 lượt, kẻ bảng ghi số hạt từng lượt rồi viết 2 câu giải thích tô nào cạn trước và vì sao.',
          'Home mission: use 2 bowls with 20 beans each (standing for 20 adult fish). Slow-growing bowl: take 4 beans out, add 1 each round. Fast-growing bowl: take 4 out, add 4 in. Play 5 rounds, make a table of counts, and write 2 sentences on which bowl empties first and why.'
        )
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Cá tra dầu lớn và cá con bơi dọc dòng sông thông thoáng.', 'Adult and young giant catfish swimming along an open river.')
        },
        keyPoints: [
          {
            svg: figKp('age'),
            alt: q('Thanh tuổi cá cho thấy phải nhiều năm mới tới tuổi đẻ.', 'Age bar showing many years before spawning.'),
            text: q('Cá tra dầu ăn rong tảo, phải nhiều năm mới tới tuổi sinh sản.', 'Giant catfish eat algae and need many years to reach spawning age.')
          },
          {
            svg: figKp('balance'),
            alt: q('Cột mất đi màu đỏ cao hơn cột bổ sung màu xanh.', 'Red loss bar taller than green gain bar.'),
            text: q('Quần thể giảm khi cá lớn mất nhanh hơn cá non lớn kịp.', 'Populations shrink when adult losses outpace newly matured recruits.')
          },
          {
            svg: figKp('river'),
            alt: q('Cá bơi theo mũi tên xanh trên dòng sông thông thoáng.', 'Fish swimming along a green arrow in an open river.'),
            text: q('Cần giữ dòng sông thông thoáng và thả lại cá lớn lỡ mắc lưới.', 'Keep rivers open and release big catfish caught by accident.')
          },
          {
            svg: figKp('levels'),
            alt: q('Ba hình tròn minh hoạ cá thể, quần thể và quần xã.', 'Three circles illustrating individual, population, and community.'),
            text: q('Phân biệt cá thể, quần thể cùng loài và quần xã nhiều loài.', 'Tell apart one individual, a single-species population, and a multi-species community.')
          }
        ],
        links: [
          {
            lesson: 'b8-populations-communities',
            note: q('Ôn lại khái niệm quần thể, kích thước quần thể, nhóm tuổi và quần xã.', 'Review population, population size, age groups, and community.')
          },
          {
            lesson: 'b8-environment',
            note: q('Ôn lại vai trò của môi trường sống với sự tồn tại của sinh vật.', 'Review how habitat conditions affect living organisms.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8tr-r1',
            front: q('Cá tra dầu trưởng thành ăn gì và có răng không?', 'What do adult Mekong giant catfish eat, and do they have teeth?'),
            back: q('Không có răng; cá lớn chỉ ăn rong tảo bám trên đá ngoài sông.', 'No teeth; adults eat only algae growing on river rocks.')
          },
          {
            id: 'b8tr-r2',
            front: q('Cá tra dầu ước chừng mất bao lâu mới tới tuổi sinh sản?', 'About how long do Mekong giant catfish take to reach spawning age?'),
            back: q('Phải nhiều năm; cá bố mẹ bắt được ngoài sông ước chừng 6 tới 12 tuổi.', 'Many years; parent fish caught in the river were estimated at 6 to 12 years old.')
          },
          {
            id: 'b8tr-r3',
            front: q('Vì sao một loài thân rất to vẫn có thể suy giảm quần thể?', 'Why can a huge species still shrink in population size?'),
            back: q('Khi số cá thể mất đi mỗi năm vượt số cá non kịp trưởng thành bổ sung.', 'When yearly losses exceed the number of young fish maturing to replace them.')
          },
          {
            id: 'b8tr-r4',
            front: q('Quần thể khác quần xã ở điểm nào?', 'How is a population different from a community?'),
            back: q('Quần thể gồm nhiều cá thể cùng một loài; quần xã gồm nhiều loài sống chung một nơi.', 'A population has one species; a community has many species sharing one habitat.')
          },
          {
            id: 'b8tr-r5',
            front: q('An toàn sông nước khi thấy ai rớt xuống sông là gì?', 'What is the riverbank safety rule if someone falls into water?'),
            back: q('Đừng xuống sông bắt cá. Thấy ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao hay đưa cây, gọi 114 hoặc 113.', 'Do not enter the river to catch fish. If someone falls in: do not jump in, shout for adults, throw a float or stick, call 114 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
