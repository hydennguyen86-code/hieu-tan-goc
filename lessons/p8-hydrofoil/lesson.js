/*
 * p8-hydrofoil — Grade 8 Physics extension lesson (v1)
 * Sources consulted (read 2026-12-31; https:// omitted for non-YouTube URLs per tool policy):
 * - US Coast Guard 1965 [trích]:
 *   www.dco.uscg.mil/Portals/9/DCO%20Documents/Proceedings%20Magazine/Archive/1965/Vol22_No6_Jun1965.pdf?ver=CEQqbqoVdOALrNw1hagiFA%3D%3D
 *   (water is ~800 times denser than air; lifting hull out of water cuts drag; lift grows with speed and wing area)
 * - Wikipedia, Voskhod (hydrofoil) [trích]:
 *   en.wikipedia.org/wiki/Voskhod_(hydrofoil)
 *   (71 passengers, draft 2.1 m floating vs 1.1 m on wings, ~60 km/h)
 * - International Hydrofoil Society [trích]:
 *   foils.org/library/learn/hydrofoil-basics/
 *   (lifting hull out of water reduces waves and drag at high speed)
 * - Safety: sit still, wear life jacket; if someone falls in water, do not jump in, shout for adults, throw lifebuoy, call 114 or 113 (QĐ 1166/QĐ-TTg).
 * - Videos verified 2027-01-02:
 *   VI (Tony Nguyen): https://www.youtube.com/watch?v=viHspLW0p-M
 *   EN (Casual Navigation): https://www.youtube.com/watch?v=eo4lfmeMeTU
 * - All assumed practice/explore scenarios are clearly marked "giả sử".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function q(vi, en) { return { vi: vi, en: en }; }
  function card(w, h, inner) { return KL.svg.card(inner, h); }
  function t(x, y, vi, en, opts) { return KL.svg.t(x, y, vi, en, opts); }

  function drawHull(x, hullY, wingW, bowRight) {
    var g = '';
    g += '<line x1="' + (x + 28) + '" y1="' + (hullY + 18) + '" x2="' + (x + 28) + '" y2="' + (hullY + 42) + '" stroke="#64748b" stroke-width="3.5"/>';
    g += '<line x1="' + (x + 86) + '" y1="' + (hullY + 18) + '" x2="' + (x + 86) + '" y2="' + (hullY + 42) + '" stroke="#64748b" stroke-width="3.5"/>';
    var wx = x + 57 - wingW / 2;
    g += '<rect x="' + wx + '" y="' + (hullY + 40) + '" width="' + wingW + '" height="7" rx="3" fill="#ea580c" stroke="#9a3412" stroke-width="1"/>';
    if (bowRight !== false) {
      g += '<path d="M ' + x + ' ' + hullY + ' L ' + (x + 102) + ' ' + hullY + ' L ' + (x + 124) + ' ' + (hullY + 8) + ' L ' + (x + 104) + ' ' + (hullY + 20) + ' L ' + (x + 8) + ' ' + (hullY + 20) + ' Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
    }
    g += '<rect x="' + (x + 26) + '" y="' + (hullY - 12) + '" width="54" height="12" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>';
    return g;
  }

  function figHook() {
    var s = '<rect width="400" height="214" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="256" height="114" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="88" width="252" height="42" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="88" x2="274" y2="88" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(84, 52, 76, true);
    s += '<rect x="292" y="18" width="88" height="114" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(336, 84, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 166, 'Chạy nhanh, thân nhô lên', 'At speed, hull rises out', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 214, s);
  }

  function figRealNum() {
    var s = '<rect width="400" height="208" rx="14" fill="#f1f5f9"/>';
    s += t(200, 30, 'Số thật về tàu cánh ngầm', 'Real hydrofoil numbers', { size: 22, weight: 700, fill: '#0f172a' });
    s += '<rect x="20" y="62" width="360" height="58" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    s += t(200, 86, 'Chìm 2,1 m, lướt 1,1 m', 'Draft 2.1 m; foiling 1.1 m', { size: 22, weight: 700, fill: '#0c4a6e' });
    s += '<rect x="20" y="132" width="360" height="58" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>';
    s += t(200, 154, 'Nước đặc hơn khí ~800 lần', 'Water ~800x denser than air', { size: 22, weight: 700, fill: '#9a3412' });
    return card(400, 208, s);
  }

  function figChain1() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="72" width="356" height="44" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="72" x2="378" y2="72" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 60, 72, true);
    s += KL.svg.arrow(120, 44, 120, 84, '#dc2626', 4);
    s += KL.svg.arrow(280, 96, 280, 56, '#0369a1', 4);
    s += t(200, 148, 'Lúc đậu: hai lực cân bằng', 'At rest: buoyancy equals P', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChain2() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="78" width="356" height="38" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="78" x2="378" y2="78" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 56, 76, true);
    s += KL.svg.arrow(118, 44, 118, 84, '#dc2626', 4);
    s += KL.svg.arrow(284, 96, 284, 62, '#ea580c', 4);
    s += KL.svg.arrow(304, 96, 304, 72, '#0369a1', 4);
    s += t(200, 148, 'Cánh đỡ phụ, thân nhô lên', 'Wings help lift the hull', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figChain3() {
    var s = '<rect width="400" height="190" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="84" width="356" height="32" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="84" x2="378" y2="84" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 48, 76, true);
    s += KL.svg.arrow(118, 42, 118, 82, '#dc2626', 4);
    s += KL.svg.arrow(286, 98, 286, 58, '#ea580c', 4);
    s += t(200, 148, 'Thân rời nước, lực cản giảm', 'Hull clears water, less drag', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 190, s);
  }

  function figMyth1() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="84" width="356" height="32" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="84" x2="378" y2="84" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 48, 74, true);
    s += KL.svg.arrow(116, 40, 116, 86, '#dc2626', 4.5);
    s += KL.svg.arrow(286, 96, 286, 50, '#ea580c', 4.5);
    s += t(200, 152, 'Trọng lượng P không đổi', 'Weight P stays the same', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figMyth2() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="72" width="356" height="44" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="72" x2="378" y2="72" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 60, 72, true);
    s += KL.svg.arrow(284, 96, 284, 52, '#0369a1', 4.5);
    s += t(200, 152, 'Đứng yên: thân lo phần nổi', 'At rest: hull floats boat', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figSafety() {
    var s = '<rect width="400" height="196" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>';
    s += '<rect x="24" y="22" width="152" height="94" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>';
    s += '<circle cx="100" cy="69" r="30" fill="none" stroke="#ea580c" stroke-width="12"/>';
    s += '<rect x="224" y="22" width="152" height="94" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>';
    s += t(300, 66, '114, 113', '114, 113', { size: 22, weight: 800, fill: '#991b1b' });
    s += t(200, 150, 'Áo phao; 114 hoặc 113', 'Life vest; 114 or 113', { size: 22, weight: 700, fill: '#991b1b' });
    return card(400, 196, s);
  }

  function figC1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="168" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="88" width="164" height="34" rx="4" fill="#bae6fd"/>';
    s += '<line x1="22" y1="88" x2="186" y2="88" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(40, 56, 56, true);
    s += '<rect x="212" y="20" width="168" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="214" y="88" width="164" height="34" rx="4" fill="#bae6fd"/>';
    s += '<line x1="214" y1="88" x2="378" y2="88" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(232, 66, 56, true);
    s += t(200, 158, 'Đông khách: 46 km/h, sao?', 'Full boat: 46 km/h, why?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figC2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="236" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="28" y="64" width="220" height="52" rx="6" fill="#bae6fd"/>';
    s += '<rect x="92" y="86" width="88" height="9" rx="3" fill="#ea580c"/>';
    s += KL.svg.arrow(50, 90, 82, 90, '#0369a1', 3);
    s += '<rect x="272" y="20" width="108" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(326, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Thử riêng tốc độ ra sao?', 'How to test speed alone?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="80" width="226" height="42" rx="4" fill="#bae6fd"/>';
    s += '<line x1="22" y1="80" x2="248" y2="80" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(72, 56, 66, true);
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Chuyện nào cùng cách đỡ?', 'Which shares this lift idea?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="88" width="226" height="34" rx="4" fill="#bae6fd"/>';
    s += '<line x1="22" y1="88" x2="248" y2="88" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(72, 52, 68, true);
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Chạy nhanh có làm nhẹ đi?', 'Does speed make it lighter?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP3() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="230" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="86" width="226" height="36" rx="4" fill="#bae6fd"/>';
    s += '<line x1="22" y1="86" x2="248" y2="86" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(72, 52, 68, true);
    s += '<ellipse cx="162" cy="96" rx="20" ry="9" fill="#65a30d" stroke="#3f6212" stroke-width="1.5"/>';
    s += '<rect x="266" y="20" width="114" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(323, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Lục bình quấn cánh: sao?', 'Weeds wrap wing: then?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figP4() {
    var s = '<rect width="400" height="222" rx="14" fill="#f1f5f9"/>';
    var tiles = [
      [10, 16, 'P: 300 000 N', 'W: 300,000 N'],
      [204, 16, 'F: 180 000 N', 'L: 180,000 N'],
      [10, 94, '10 000 N/m³', '10,000 N/m³'],
      [204, 94, 'V chìm: ? m³', 'Sub V: ? m³']
    ];
    tiles.forEach(function (it) {
      s += '<rect class="p4-tile" x="' + it[0] + '" y="' + it[1] + '" width="186" height="64" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += t(it[0] + 93, it[1] + 28, it[2], it[3], { size: 22, weight: 700, fill: '#0f172a' });
    });
    s += t(200, 186, 'Phần chìm bao nhiêu m³?', 'Submerged volume in m³?', { size: 22, weight: 700, fill: '#0f172a' });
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
    s += t(200, 28, 'Kiểu nào hợp cả hai mức?', 'Which type meets both?', { size: 22, weight: 700, fill: '#0f172a' });
    var rows = [
      ['A', '26', '41'],
      ['B', '57', '9'],
      ['C', '34', '14'],
      ['D', '45', '23']
    ];
    rows.forEach(function (r, idx) {
      var y = 66 + idx * 66;
      s += '<rect class="wing-row" data-wing="' + r[0] + '" data-v="' + r[1] + '" data-drag="' + r[2] + '" x="20" y="' + y + '" width="360" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += t(200, y + 25, r[0] + ': ' + r[1] + ' km/h · ' + r[2] + ' kN', r[0] + ' — ' + r[1] + ' km/h · ' + r[2] + ' kN', { size: 22, weight: 700, fill: '#0f172a' });
    });
    return card(400, 338, s);
  }

  function figA1() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="236" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="22" y="84" width="232" height="38" rx="4" fill="#bae6fd"/>';
    s += '<line x1="22" y1="84" x2="254" y2="84" stroke="#0369a1" stroke-width="2"/>';
    s += drawHull(76, 62, 68, true);
    s += '<rect x="272" y="20" width="108" height="104" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(326, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Nằm bến 1 tháng: sao chậm?', 'Docked 1 month: why slow?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA2() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<polyline points="56,56 103,96 150,56" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>';
    s += '<rect x="214" y="20" width="166" height="104" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<line x1="297" y1="44" x2="297" y2="88" stroke="#64748b" stroke-width="6"/>';
    s += '<line x1="248" y1="88" x2="346" y2="88" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>';
    s += t(200, 158, 'So cánh V và T thế nào?', 'Compare V and T wings?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figA3() {
    var s = '<rect width="400" height="200" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="24" y="22" width="224" height="100" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
    s += '<rect x="52" y="42" width="90" height="58" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    s += '<circle cx="192" cy="70" r="22" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>';
    s += '<rect x="266" y="22" width="110" height="100" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
    s += t(321, 80, '?', '?', { size: 34, weight: 800, fill: '#dc2626' });
    s += t(200, 158, 'Em đòi ra cửa sau: làm gì?', 'Kid runs to stern: do what?', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 200, s);
  }

  function figSummary() {
    var s = '<rect width="400" height="192" rx="14" fill="#f1f5f9"/>';
    s += '<rect x="20" y="18" width="360" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += '<rect x="22" y="84" width="356" height="32" rx="6" fill="#bae6fd"/>';
    s += '<line x1="22" y1="84" x2="378" y2="84" stroke="#0369a1" stroke-width="2.5"/>';
    s += drawHull(138, 48, 76, true);
    s += t(200, 152, 'Cánh nâng thân, bớt lực cản', 'Wings lift hull, cut drag', { size: 22, weight: 700, fill: '#0f172a' });
    return card(400, 192, s);
  }

  function figKp(kind) {
    var s = '<rect width="400" height="140" rx="14" fill="#f1f5f9"/>';
    if (kind === 'rest') {
      s += '<rect x="44" y="42" width="312" height="28" rx="4" fill="#bae6fd"/>';
      s += KL.svg.arrow(200, 68, 200, 20, '#0369a1', 4);
      s += t(200, 102, 'Lúc đậu: lực đẩy Archimedes', 'At rest: buoyant force', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'lift') {
      s += '<rect x="132" y="56" width="136" height="10" rx="4" fill="#ea580c"/>';
      s += KL.svg.arrow(200, 52, 200, 16, '#ea580c', 4);
      s += t(200, 102, 'Cánh chạy tạo lực nâng', 'At speed: wings create lift', { size: 22, weight: 700, fill: '#0f172a' });
    } else if (kind === 'drag') {
      s += '<rect x="110" y="34" width="60" height="32" rx="4" fill="#bae6fd"/>';
      s += '<rect x="230" y="18" width="60" height="24" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
      s += t(200, 102, 'Thân rời nước, giảm lực cản', 'Hull clears water, less drag', { size: 22, weight: 700, fill: '#0f172a' });
    } else {
      s += '<circle cx="200" cy="42" r="22" fill="none" stroke="#ea580c" stroke-width="9"/>';
      s += t(200, 102, 'Ngồi yên, mặc áo phao', 'Sit still, wear life vest', { size: 22, weight: 700, fill: '#0f172a' });
    }
    return card(400, 140, s);
  }

  KL.registerLesson({
    id: 'p8-hydrofoil',
    version: 1,
    subject: 'physics',
    grade: 8,
    title: q(
      'Tàu cánh ngầm: sao chạy nhanh là cả thân tàu nhô khỏi mặt nước?',
      'Hydrofoil ferries: why does the whole hull rise out of the water at speed?'
    ),
    summary: q(
      'Bài mở rộng về lực đẩy Archimedes: vì sao tàu cánh ngầm nhô hẳn thân khỏi nước khi chạy nhanh.',
      'Extension lesson on Archimedes\' buoyant force: why a hydrofoil hull rises out of the water at speed.'
    ),
    terms: [
      q('lực đẩy Archimedes', 'Archimedes\' buoyant force'),
      q('trọng lượng', 'weight'),
      q('trọng lượng riêng', 'specific weight'),
      q('thể tích phần chìm', 'submerged volume'),
      q('lực cản', 'drag force')
    ],
    videos: [
      {
        kind: 'video',
        lang: 'vi',
        source: 'Tony Nguyen',
        verified: '2027-01-02',
        title: q('Nguyên lí hoạt động của tàu cánh ngầm', 'How a hydrofoil ship works (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=viHspLW0p-M'
      },
      {
        kind: 'video',
        lang: 'en',
        source: 'Casual Navigation',
        verified: '2027-01-02',
        title: q('Tàu cánh ngầm lướt trên mặt nước ra sao? (tiếng Anh)', 'How hydrofoil ships rise above the water'),
        url: 'https://www.youtube.com/watch?v=eo4lfmeMeTU'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở bến, chiếc tàu cánh ngầm nằm sát mặt nước y như tàu thường. Ra khỏi cửa sông, máy rú lên, tàu chạy càng lúc càng mau. Con nhìn qua cửa kính: mặt nước tụt xuống xa dần. Cả thân tàu đang nhô lên khỏi mặt nước!',
          'At the pier, the hydrofoil ferry sits low in the water like any boat. Out on the river, the engine roars and speed climbs. Through the window, the water drops away—the whole hull is rising out of the water!'
        ),
        prompt: q(
          'Theo con, cái gì đã đẩy cả thân tàu nhô lên khỏi mặt nước khi tàu chạy nhanh?',
          'What pushes the whole hull up out of the water when the boat speeds up?'
        ),
        figure: {
          svg: figHook(),
          alt: q('Tàu thân trắng nhô khỏi mặt nước xanh, còn cánh cam dưới nước và dấu hỏi.', 'White hull lifted above blue water with orange underwater wings and a question mark.')
        },
        answer: 1,
        options: [
          {
            text: q('Chạy nhanh làm thân tàu nhẹ bớt đi rất nhiều nên nước dễ dàng đẩy tàu nổi cao hơn.', 'Moving fast makes the hull much lighter, so the water easily pushes it higher.')
          },
          {
            text: q('Mấy cái cánh ngầm gắn nghiêng dưới bụng gạt nước xuống, nước đẩy ngược cánh lên cao.', 'Slanted underwater wings push water downward, so the water pushes the wings upward.')
          },
          {
            text: q('Nước dưới sông tự đặc lại hơn khi tàu chạy mau nên lực đẩy Archimedes tăng vọt lên.', 'River water gets much denser at high speed, making Archimedes\' force jump upward.')
          }
        ],
        reveal: q(
          'Dưới bụng tàu có mấy cái cánh dẹt gắn hơi nghiêng. Khi tàu chạy nhanh, cánh gạt nước xuống dưới nên nước đẩy ngược cánh lên, đỡ bớt rồi đỡ hết trọng lượng tàu, cả thân nhô khỏi nước.', 'Flat wings are fixed at a slight tilt under the hull. At speed they push water down, so the water pushes them up, carrying part and then all of the weight until the whole hull leaves the water.'
        )
      },
      explore: {
        intro: q(
          'Giả sử con đang quan sát một chiếc tàu cánh ngầm trên sông. Thử hai trò chơi đoán trước dưới đây để xem yếu tố nào làm thân tàu nhô cao hơn và lực nào đang đỡ từng vật.',
          'Suppose you are watching a hydrofoil ferry on a river. Try both predict-first games below to see what makes the hull ride higher and what supports each object.'
        ),
        widget: 'p8-hydrofoil/lab',
        tasks: [
          {
            id: 'p8nh-t1', auto: true,
            text: q(
              'Trò "Thân tàu nhô thấp hơn hay cao hơn?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "Does the hull ride lower or higher?": get 4 cases right on the first try.'
            )
          },
          {
            id: 'p8nh-t2', auto: true,
            text: q(
              'Trò "Cái gì đang đỡ nó?": đoán đúng ngay lần đầu ở 4 câu.',
              'Game "What is holding it up?": get 4 cases right on the first try.'
            )
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'figure',
            svg: figRealNum(),
            alt: q('Hai số thật: chìm 2,1 m giảm còn 1,1 m ở 60 km/h; nước đặc hơn không khí chừng 800 lần.', 'Two real facts: draft drops from 2.1 m to 1.1 m at 60 km/h; water is ~800 times denser than air.')
          },
          {
            type: 'text',
            text: q(
              'Một kiểu tàu cánh ngầm chở 71 người, lúc đậu chìm sâu 2,1 m, lúc lướt chỉ còn 1,1 m ở tốc độ chừng 60 km/h. Nước có khối lượng riêng lớn hơn không khí chừng 800 lần.',
              'One hydrofoil design carrying 71 riders sits 2.1 m deep at rest and only 1.1 m deep while cruising near 60 km/h. Water is roughly 800 times denser than air.'
            )
          },
          {
            type: 'chain',
            items: [
              {
                svg: figChain1(),
                alt: q('Tàu đậu yên trên mặt nước: mũi tên trọng lượng đỏ xuống bằng lực đẩy xanh lên.', 'Boat at rest: red weight arrow down equals dark blue buoyant arrow up.'),
                text: q('Lúc đậu, tàu nổi nhờ lực đẩy Archimedes cân bằng trọng lượng; đứng yên cánh gần như không nâng.', 'At rest, buoyant force balances weight; stationary underwater wings give almost no lift.')
              },
              {
                svg: figChain2(),
                alt: q('Tàu tăng tốc: mũi tên cam lực nâng cánh phụ mũi tên xanh đỡ trọng lượng đỏ.', 'Boat speeding up: orange wing lift helps dark blue buoyancy balance red weight.'),
                text: q('Chạy nhanh, cánh nghiêng gạt nước xuống nên nước đẩy ngược lên; thân tàu chìm ít hơn và nhô lên.', 'At speed, slanted wings push water down and get pushed up, so the hull sinks less and rises.')
              },
              {
                svg: figChain3(),
                alt: q('Thân tàu rời hẳn mặt nước, chỉ còn cánh cam và hai chân xám trong nước.', 'Whole hull above water, only orange wing and two grey struts stay submerged.'),
                text: q('Cánh đỡ hết thì thân rời nước, cánh vẫn ngập; vì nước đặc hơn khí nên lực cản giảm hẳn.', 'Once wings take full weight, the hull clears the water while wings stay in; drag drops sharply.')
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p8nh-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Giả sử cùng một chiếc tàu, chuyến sáng vắng khách thì 38 km/h đã nhấc thân, chuyến chiều chật kín khách phải tới 46 km/h. Vì sao?',
                'Suppose the same boat lifts its hull at 38 km/h when nearly empty in the morning, but needs 46 km/h when full in the afternoon. Why?'
              ),
              figure: {
                svg: figC1(),
                alt: q('Hai hình tàu: chuyến vắng nhô cao hơn chuyến đông ở cùng tốc độ.', 'Two boats: empty trip rides higher than full trip at the same speed.')
              },
              options: [
                {
                  text: q('Vì chở nặng làm hai thanh cánh dưới bụng bị ép dẹp xuống nên mất hết tác dụng nâng.', 'Because extra load flattens the underwater wings completely so they lose all lift.')
                ,
                  correct: false,
                  feedback: q('Cánh bằng kim loại dày có bị dẹp vì thêm mấy chục người không?', 'Would thick metal wings flatten under a few dozen more people?')
                },
                {
                  text: q('Vì tàu nặng hơn nên cánh cần lực nâng lớn hơn mới đỡ hết, do đó phải chạy nhanh hơn.', 'Because a heavier boat needs greater wing lift to support it, so it must run faster.'),
                  correct: true,
                  feedback: q('Chở đông thì tàu nặng hơn, cánh phải tạo lực nâng lớn hơn, nên phải chạy nhanh hơn.', 'A full boat is heavier, so the wings must make more lift, which takes more speed.')
                },
                {
                  text: q('Vì buổi chiều nước sông ấm hơn nên đặc hơn buổi sáng, làm thân tàu khó tách khỏi nước.', 'Because afternoon river water is warmer and denser, making the hull stick harder to the surface.'),
                  correct: false,
                  feedback: q('Nước ấm lên thì nở ra. Vậy nó đặc hơn hay loãng hơn?', 'Water expands as it warms. Does that make it denser or less dense?')
                },
                {
                  text: q('Vì khách ngồi đông làm lực đẩy Archimedes biến mất hoàn toàn nên tàu chỉ còn nhờ tốc độ.', 'Because a full cabin makes Archimedes\' buoyant force vanish completely, leaving only speed.'),
                  correct: false,
                  feedback: q('Thân tàu còn chìm trong nước thì nước có còn đẩy lên không?', 'While the hull is still in the water, does the water still push up?')
                }
              ],
              explain: q(
                'Chuyến chiều đông khách nên tổng trọng lượng tàu lớn hơn. Để cánh đỡ hết trọng lượng ấy, lực nâng phải lớn hơn, mà muốn lực nâng lớn hơn thì tàu phải chạy nhanh hơn.',
                'A full boat weighs more. Supporting that extra weight requires greater wing lift, which means the boat must reach a higher speed.'
              )
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 1: "Chạy nhanh thì tàu nhẹ đi nên mới nhô lên"', 'Myth 1: "Moving fast makes the boat lighter so it rises"'),
            svg: figMyth1(),
            alt: q('Tàu lướt nhanh nhưng mũi tên trọng lượng đỏ giữ nguyên độ dài, cân bằng mũi tên cam.', 'Fast boat keeps the same red weight arrow, balanced by orange lift arrow.'),
            text: q(
              'Không phải: trọng lượng của tàu vẫn y nguyên, chỉ là có thêm lực nâng của cánh đỡ phụ rồi đỡ hết.',
              'No: the boat\'s weight never changes; wing lift simply takes over supporting it.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            title: q('Hiểu lầm 2: "Cánh ngầm làm tàu nổi cả lúc đang đậu ở bến"', 'Myth 2: "The underwater wings keep the boat afloat even when parked"'),
            svg: figMyth2(),
            alt: q('Tàu đậu yên với mũi tên lực đẩy Archimedes xanh đậm đi lên.', 'Parked boat supported by dark blue upward Archimedes arrow.'),
            text: q(
              'Không phải: đứng yên thì nước không chảy qua cánh nên cánh gần như không nâng; lúc đậu thân tàu lo phần nổi.',
              'No: when stationary, water does not flow past the wings so they give almost no lift; the hull floats it.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p8nh-c2',
              type: 'mcq',
              kind: 'real-world',
              prompt: q(
                'Giả sử muốn biết riêng TỐC ĐỘ có làm lực nâng của cánh lớn hơn không. Cách thử nào chắc chắn nhất?',
                'Suppose we want to test whether SPEED alone increases wing lift. Which test is most reliable?'
              ),
              figure: {
                svg: figC2(),
                alt: q('Một cánh mẫu trong máng nước với mũi tên dòng chảy và dấu hỏi.', 'One model wing in a water channel with flow arrow and a question mark.')
              },
              options: [
                {
                  text: q('Giữ y cánh mẫu, độ nghiêng, độ sâu; đổi 5 mức tốc độ, mỗi mức đo 3 lần.', 'Keep the same wing, tilt and depth; change 5 speeds and measure lift 3 times at each.'),
                  correct: true,
                  feedback: q('Giữ cố định cánh, độ nghiêng, độ sâu và lặp 3 lần ở mỗi mức tốc độ tách riêng được tác dụng của tốc độ.', 'Holding wing, tilt, and depth fixed with 3 trials per speed cleanly isolates speed.')
                },
                {
                  text: q('Mỗi mức tốc độ lại gắn một cái cánh lớn nhỏ khác nhau vô máng nước rồi ghi lại lực nâng.', 'Swap in a different wing size for each speed level in the water channel and record the lift.'),
                  correct: false,
                  feedback: q('Đổi cùng lúc cả tốc độ lẫn cỡ cánh thì sao biết lực nâng thay đổi do yếu tố nào?', 'If both speed and wing size change together, how can you tell which changed the lift?')
                },
                {
                  text: q('Chỉ chạy đúng một lần ở mức tốc độ nhanh nhất trong máng nước rồi đọc số đo lực nâng.', 'Run just one trial at the highest speed in the water channel and read the lift value.'),
                  correct: false,
                  feedback: q('Có một mức tốc độ thì so với cái gì?', 'With only one speed, what would you compare it with?')
                },
                {
                  text: q('Đứng trên bờ sông nhìn bằng mắt xem những chiếc tàu chạy ngang chiếc nào nhô cao hơn.', 'Stand on the riverbank and judge by eye which passing boats ride higher above the water.'),
                  correct: false,
                  feedback: q('Các tàu ấy có cùng cỡ, cùng số khách không? Nhìn mắt có ra số đo không?', 'Are those boats the same size and load? Does looking give you a number?')
                }
              ],
              explain: q(
                'Muốn kiểm tra riêng tốc độ, phải giữ nguyên cánh mẫu, độ nghiêng và độ sâu, chỉ đổi 5 mức tốc độ và lặp 3 lần mỗi mức để số đo tin cậy.',
                'To test speed alone, keep wing, tilt, and depth identical, vary only 5 speeds, and repeat 3 times at each speed.'
              )
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: q('An toàn khi đi tàu', 'Boat safety'),
            svg: figSafety(),
            alt: q('Chiếc phao tròn màu cam và số khẩn cấp 114, 113.', 'Orange lifebuoy ring and emergency numbers 114, 113.'),
            text: q(
              'Đi tàu: ngồi yên, mặc áo phao. Thấy ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.',
              'On a boat: sit still, wear a life jacket. If someone falls in: do not jump in, shout for adults, throw a buoy, call 114 or 113.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8nh-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: q(
              'Nối với bài Lực đẩy Archimedes: có lực khác đỡ bớt lên trên thì vật đang nổi chìm ít hơn. Chuyện nào cũng dùng đúng cách đó?',
              'Link to Buoyancy: when another upward force helps support a floating object, it sinks less. Which example works the same way?'
            ),
            figure: {
              svg: figP1(),
              alt: q('Tàu nổi nhô cao hơn khi có thêm lực đỡ và dấu hỏi.', 'Floating boat riding higher with extra upward support and a question mark.')
            },
            options: [
              {
                text: q('Bỏ thêm mấy viên sỏi nhỏ vô lòng một chiếc tô nhựa đang nổi trên mặt chậu nước.', 'Drop several small pebbles into a plastic bowl already floating on a basin of water.'),
                correct: false,
                feedback: q('Thêm sỏi thì cái tô nặng thêm hay được đỡ bớt?', 'Do pebbles make the bowl heavier, or help hold it up?')
              },
              {
                text: q('Thả một viên bi sắt đặc rơi thẳng xuống nằm yên dưới đáy chiếc li đầy nước.', 'Drop a solid iron marble so it sinks straight down to rest on the bottom of a glass.'),
                correct: false,
                feedback: q('Viên bi này đang nổi hay đã chìm?', 'Is this marble floating, or has it sunk?')
              },
              {
                text: q('Trái dừa đang nổi được sợi dây buộc kéo nhẹ lên trên nên phần vỏ nhô cao hơn.', 'A floating coconut is gently pulled upward by a string so more of it rises above water.'),
                correct: true,
                feedback: q('Sợi dây đỡ bớt một phần trọng lượng nên lực đẩy Archimedes chỉ cần đỡ phần còn lại, dừa chìm ít hơn.', 'The string takes part of the weight so buoyancy only covers the rest, leaving less coconut submerged.')
              },
              {
                text: q('Một khúc gỗ khô trôi lững lờ xuôi theo dòng nước sông mà không có gì chạm vô.', 'A dry log drifts calmly along a river current with nothing pulling it up or down.'),
                correct: false,
                feedback: q('Có lực nào khác ngoài nước đang đỡ khúc gỗ không?', 'Is anything besides the water holding the log up?')
              }
            ],
            explain: q(
              'Khi sợi dây kéo nhẹ trái dừa lên trên, lực kéo đỡ bớt một phần trọng lượng nên lực đẩy Archimedes chỉ cần đỡ phần còn lại, phần chìm giảm đi — giống hệt cánh ngầm đỡ phụ thân tàu.',
              'Pulling the floating coconut upward takes part of its weight so buoyancy needs less submerged volume—just like underwater wings helping support a hull.'
            )
          },
          {
            id: 'p8nh-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bạn Quân nói: "Tàu cánh ngầm chạy càng nhanh thì tàu càng nhẹ đi nên mới nổi cao khỏi mặt nước." Quân sai ở chỗ nào?',
              'Quan says: "The faster a hydrofoil goes, the lighter the boat becomes, which is why it rises out of the water." What is Quan\'s mistake?'
            ),
            figure: {
              svg: figP2(),
              alt: q('Tàu lướt cao khỏi mặt nước kèm dấu hỏi về trọng lượng của tàu.', 'Boat skimming high above water with a question mark about its weight.')
            },
            options: [
              {
                text: q('Tàu chạy nhanh hơn thực ra càng nặng thêm nên không thể nào nhô lên khỏi mặt nước.', 'A faster boat actually gets heavier, so it could never rise out of the water.'),
                correct: false,
                feedback: q('Chạy nhanh có làm thêm người hay thêm hàng lên tàu không?', 'Does going faster add people or cargo to the boat?')
              },
              {
                text: q('Chạy nhanh làm nước dưới sông bị thổi dạt đi hết nên tàu đứng trên không khí.', 'High speed blows all river water away underneath so the boat stands on air alone.'),
                correct: false,
                feedback: q('Nếu dưới tàu không còn nước thì cánh gạt vô cái gì?', 'If there were no water below, what would the wings push on?')
              },
              {
                text: q('Trọng lượng tàu có giảm nhưng chỉ giảm một nửa chứ không giảm hết khi tàu lướt nhanh.', 'The boat\'s weight drops only by half instead of vanishing completely at high speed.'),
                correct: false,
                feedback: q('Trên đường chạy, tàu có bỏ bớt khách hay đồ đạc nào xuống không?', 'Along the way, does the boat drop any passengers or things?')
              },
              {
                text: q('Trọng lượng tàu không đổi; lực nâng của cánh đỡ thêm nên phần thân chìm nhỏ lại.', 'The weight stays unchanged; wing lift takes over so less hull stays submerged.'),
                correct: true,
                feedback: q('Trọng lượng của tàu vẫn y nguyên; chính lực nâng của cánh tăng theo tốc độ đã đỡ thay cho phần chìm.', 'Weight stays constant; growing wing lift takes over from buoyancy so the hull rides higher.')
              }
            ],
            explain: q(
              'Chạy nhanh không làm tàu nhẹ đi; trọng lượng tàu giữ nguyên. Chính lực nâng của cánh tăng lên giúp đỡ bớt rồi đỡ hết trọng lượng tàu, nên thể tích phần chìm nhỏ lại.',
              'Speed does not make the boat lighter; its weight stays fixed. Growing wing lift supports more and then all of that weight, shrinking the submerged hull volume.'
            )
          },
          {
            id: 'p8nh-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Giả sử tàu đang lướt nhanh thì một mảng lục bình lớn quấn kín bộ cánh phía trước. Tàu dễ xảy ra chuyện gì?',
              'Suppose while cruising fast, a thick mat of water hyacinth wraps around the front wing. What is likely to happen?'
            ),
            figure: {
              svg: figP3(),
              alt: q('Tàu lướt có mảng lục bình xanh quấn quanh cánh trước và dấu hỏi.', 'Cruising boat with green water hyacinth wrapped around its front wing and a question mark.')
            },
            options: [
              {
                text: q('Cánh không gạt nước tốt, lực nâng giảm, mũi tàu hạ xuống, lực cản tăng làm tàu chậm lại.', 'The wing pushes water poorly, lift drops, the bow dips, and extra drag slows the boat.'),
                correct: true,
                feedback: q('Mảng lục bình cản dòng nước qua cánh làm giảm lực nâng nên mũi tàu hạ xuống nước và tăng mạnh lực cản.', 'Weeds disrupt water flow over the wing, cutting lift so the bow drops into the water and drag climbs.')
              },
              {
                text: q('Mảng lục bình nhẹ và nổi nên cộng thêm lực nâng làm mũi tàu nhô cao hơn trước nữa.', 'Water hyacinth floats lightly, adding extra lift that pushes the bow even higher up.'),
                correct: false,
                feedback: q('Cánh bị quấn kín thì có còn gạt được nước xuống dưới không?', 'When wrapped in weeds, can the wing still push water down?')
              },
              {
                text: q('Tàu vẫn lướt nhanh y như cũ vì chỉ cần cánh sau hoạt động là đủ giữ mũi tàu lên cao.', 'The boat keeps skimming just as fast because the rear wing alone holds the bow up high.'),
                correct: false,
                feedback: q('Phía trước không còn được đỡ thì mũi tàu sẽ ra sao?', 'If the front is no longer held up, what happens to the bow?')
              },
              {
                text: q('Lục bình làm nước quanh cánh đặc hơn gấp đôi nên tàu vọt nhanh hơn trước một đoạn.', 'The weeds double water density around the wing, making the boat surge faster for a while.'),
                correct: false,
                feedback: q('Lục bình có làm khối lượng riêng của nước đổi không?', 'Do weeds change the density of water?')
              }
            ],
            explain: q(
              'Lục bình quấn kín làm cánh trước không gạt nước xuống đều được nên lực nâng giảm. Mũi tàu hạ xuống chạm nước, lực cản tăng mạnh khiến tàu chậm lại.',
              'Wrapped weeds keep the front wing from deflecting water smoothly, cutting lift. The bow dips into the water and rising drag slows the boat down.'
            )
          },
          {
            id: 'p8nh-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Giả sử tàu nặng 300 000 N. Cánh nâng được 180 000 N, còn lại do lực đẩy Archimedes đỡ. Trọng lượng riêng nước là 10 000 N/m³. Thể tích phần chìm là bao nhiêu m³?',
              'Suppose a boat weighs 300,000 N. Wings lift 180,000 N and Archimedes\' force supports the rest. Water specific weight is 10,000 N/m³. What is the submerged hull volume in m³?'
            ),
            figure: {
              svg: figP4(),
              alt: q('Bốn ô số liệu: P 300 000 N, cánh 180 000 N, d 10 000 N/m³, hỏi thể tích chìm m³.', 'Four data tiles: weight 300,000 N, wing 180,000 N, d 10,000 N/m³, find submerged volume m³.')
            },
            answer: 12,
            tolerance: 0,
            unit: q('m³', 'm³'),
            hint: q(
              'Khi cánh đang đỡ phụ, nước còn phải đỡ bao nhiêu niutơn?', 'While the wings help, how many newtons must the water still hold up?'
            ),
            wrongFeedback: q(
              'Con đã xem lực nào do cánh đỡ, lực nào do nước đỡ chưa?', 'Have you checked which force the wings carry and which the water carries?'
            ),
            commonErrors: [
              {
                value: 30,
                feedback: q('Nước có đỡ hết cả chiếc tàu không, hay có cái khác đỡ giùm?', 'Does the water hold up the whole boat, or does something else help?')
              },
              {
                value: 18,
                feedback: q('Lực con vừa dùng là của cánh hay của nước?', 'Is the force you used from the wings or from the water?')
              },
              {
                value: 48,
                feedback: q('Có cánh đỡ giùm thì nước phải đỡ nhiều hơn hay ít hơn?', 'With the wings helping, must the water hold up more or less?')
              }
            ],
            explain: q(
              'Lực đẩy Archimedes còn phải đỡ là 300 000 − 180 000 = 120 000 N. Chia cho trọng lượng riêng của nước, thể tích phần chìm là 120 000 : 10 000 = 12 m³.',
              'Buoyant force still needed is 300,000 − 180,000 = 120,000 N. Dividing by the specific weight of water, the submerged volume is 120,000 / 10,000 = 12 m³.'
            )
          },
          {
            id: 'p8nh-p5',
            type: 'order',
            kind: 'explain',
            prompt: q(
              'Sắp xếp 5 chặng chuyển động của tàu cánh ngầm từ lúc rời bến tới khi lướt nhanh trên sông.',
              'Put these 5 stages of a hydrofoil ferry in order from leaving the pier to cruising fast.'
            ),
            figure: {
              svg: figP5(),
              alt: q('Năm ô số trống từ 1 đến 5 để xếp thứ tự các chặng tàu chạy.', 'Five empty numbered boxes from 1 to 5 for ordering the ferry stages.')
            },
            items: [
              { text: q('Tàu rời bến, thân chìm như tàu thường', 'The boat leaves the pier with its hull sitting deep') },
              { text: q('Máy tăng ga, nước chảy qua cánh mau hơn', 'The engine speeds up and water flows faster past the wings') },
              { text: q('Lực nâng lớn dần, thân tàu nhô lên từ từ', 'Wing lift grows and the hull rises gradually') },
              { text: q('Cả thân ra khỏi nước, chỉ còn cánh ở dưới', 'The whole hull clears the water, leaving only wings below') },
              { text: q('Lực cản giảm hẳn, tàu lướt nhanh', 'Drag drops sharply and the boat cruises fast') }
            ],
            wrongFeedback: q(
              'Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'
            ),
            explain: q(
              'Tàu rời bến với thân chìm bình thường, tăng ga cho nước chảy nhanh qua cánh, lực nâng tăng dần nhấc thân lên, cả thân ra khỏi nước và nhờ lực cản giảm hẳn tàu lướt nhanh.',
              'The boat starts deep like a normal boat, speeds up water flow over the wings, rises as lift grows, clears the water, and cruises fast with much lower drag.'
            )
          },
          {
            id: 'p8nh-p6',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử 4 kiểu cánh (A–D) nhấc ở 26 tới 57 km/h; lực cản 9 tới 41 kN. Hãng cần thân nhấc ở nhiều nhất 40 km/h và lực cản nhiều nhất 20 kN. Chọn kiểu nào?',
              'Suppose 4 wing types (A–D) lift at 26 to 57 km/h with drag 9 to 41 kN. The operator needs lift at 40 km/h or less and drag of 20 kN or less. Which type?'
            ),
            figure: {
              svg: figP6(),
              alt: q('Bảng 4 kiểu cánh: A 26 km/h 41 kN, B 57 km/h 9 kN, C 34 km/h 14 kN, D 45 km/h 23 kN.', 'Table of 4 wing types: A 26 km/h 41 kN, B 57 km/h 9 kN, C 34 km/h 14 kN, D 45 km/h 23 kN.')
            },
            options: [
              {
                text: q('Kiểu A vì nhấc thân sớm nhất, ngay ở 26 km/h.', 'Type A because it lifts the hull earliest at 26 km/h.'),
                correct: false,
                feedback: q('Lực cản của kiểu A là bao nhiêu? Mức cho phép là bao nhiêu?', 'What is the drag of type A? What is allowed?')
              },
              {
                text: q('Kiểu B vì có lực cản lúc lướt nhỏ nhất, chỉ 9 kN.', 'Type B because its cruising drag is lowest at just 9 kN.'),
                correct: false,
                feedback: q('Kiểu B nhấc thân ở tốc độ nào? Hãng cần tối đa bao nhiêu?', 'At what speed does type B lift? What is the most the operator accepts?')
              },
              {
                text: q('Kiểu C vì nhấc thân ở 34 km/h và lực cản chỉ 14 kN.', 'Type C because it lifts at 34 km/h with only 14 kN drag.'),
                correct: true,
                feedback: q('34 km/h thấp hơn mức 40 km/h, và 14 kN thấp hơn mức 20 kN.', '34 km/h is under the 40 km/h limit, and 14 kN is under the 20 kN limit.')
              },
              {
                text: q('Kiểu D vì hai số 45 km/h và 23 kN đều nằm ở khoảng giữa.', 'Type D because 45 km/h and 23 kN both sit in the middle.'),
                correct: false,
                feedback: q('Con so từng số của kiểu D với hai mức: có đạt không?', 'Compare each number of type D with the two limits: does it pass?')
              }
            ],
            explain: q(
              'Chỉ kiểu C đạt cả hai mức: nhấc thân ở 34 km/h, thấp hơn mức 40; lực cản 14 kN, thấp hơn mức 20.', 'Only type C meets both limits: it lifts at 34 km/h, under 40, with 14 kN of drag, under 20.'
            )
          }
        ]
      },
      apply: {
        intro: q(
          'Giả sử con đang theo dõi nhật kí kĩ thuật của một bến tàu và đi cùng gia đình trên chuyến phà. Hãy vận dụng kiến thức vừa học vào ba tình huống sau.',
          'Suppose you are checking a pier\'s maintenance log and riding a ferry with family. Apply what you learned to three real-world cases below.'
        ),
        questions: [
          {
            id: 'p8nh-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử số khách, vòng máy và mặt nước y tháng trước, mà nay tàu chạy thật lâu mới nhấc thân. Chỉ có tàu vừa nằm bến suốt 1 tháng. Nghi gì và kiểm sao?',
              'Suppose riders, engine speed, and water match last month, yet the hull takes much longer to lift. The only change is sitting docked for 1 month. What to suspect and test?'
            ),
            figure: {
              svg: figA1(),
              alt: q('Tàu nằm sâu hơn bình thường trên mặt nước kèm dấu hỏi.', 'Boat sitting deeper than normal in the water with a question mark.')
            },
            options: [
              {
                text: q('Nghi nước sông tháng này loãng đi nhiều nên chỉ cần đổi sang tuyến sông khác để chạy thử.', 'Suspect river water got much less dense and simply switch to a different river route.'),
                correct: false,
                feedback: q('Mặt nước và tuyến sông có gì khác tháng trước không?', 'Is anything about the water or the route different from last month?')
              },
              {
                text: q('Nghi hà bám làm cánh xù xì; kéo tàu coi, cạo sạch, so tốc độ nhấc 3 chuyến trước và sau cùng số khách.', 'Suspect barnacles on the wing; scrape them clean and compare 3 trips before and after.'),
                correct: true,
                feedback: q('So 3 chuyến trước với 3 chuyến sau khi cạo, cùng số khách, thì biết có đúng do hà bám không.', 'Comparing 3 trips before and 3 after scraping, with equal loads, shows whether barnacles were the cause.')
              },
              {
                text: q('Nghi ghế ngồi trong khoang nặng thêm nên chỉ cần tháo bớt một hàng ghế rồi chạy thử lại.', 'Suspect the cabin seats got heavier and simply remove a row of seats to test again.'),
                correct: false,
                feedback: q('Cái ghế để yên một tháng có tự nặng thêm không?', 'Does a seat get heavier on its own in a month?')
              },
              {
                text: q('Nghi đồng hồ đo tốc độ trên buồng lái bị lệch nên chỉ cần thay đồng hồ mới rồi chạy tiếp.', 'Suspect the cabin speedometer drifted off and simply replace the gauge before sailing on.'),
                correct: false,
                feedback: q('Đồng hồ sai thì số chỉ sai, chứ thân tàu có nhấc trễ hơn không?', 'A wrong gauge shows a wrong number, but would it make the hull lift later?')
              }
            ],
            explain: q(
              'Nằm bến lâu làm con hà dễ bám khiến mặt cánh xù xì, tăng lực cản và giảm lực nâng. Kéo tàu kiểm tra, cạo sạch rồi so tốc độ nhấc thân 3 chuyến trước và 3 chuyến sau cùng số khách là cách kiểm công bằng.',
              'Sitting docked lets barnacles roughen the wings, cutting lift and adding drag. Hauling the boat, scraping them clean, and comparing 3 trips before and after with the same load tests it fairly.'
            )
          },
          {
            id: 'p8nh-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giả sử muốn biết cánh hình chữ V hay cánh thẳng chữ T nâng khoẻ hơn. So sánh thế nào cho công bằng nhất?',
              'Suppose we want to compare whether a V-shaped wing or a straight T-shaped wing lifts harder. Which test is fairest?'
            ),
            figure: {
              svg: figA2(),
              alt: q('Hai khung vẽ cánh chữ V bên trái và cánh chữ T bên phải.', 'Two boxes showing a V-shaped wing on the left and a T-shaped wing on the right.')
            },
            options: [
              {
                text: q('Thử cánh chữ V ở tốc độ cao trong máng nước, còn cánh chữ T ở tốc độ thấp hơn.', 'Test the V-wing at high speed in the water channel and the T-wing at a lower speed.'),
                correct: false,
                feedback: q('Hai cánh chạy khác tốc độ thì biết hơn kém là do đâu?', 'If the wings run at different speeds, how do you know what made the difference?')
              },
              {
                text: q('Làm cánh chữ V to gấp đôi cánh chữ T rồi chạy thử một lần xem cánh nào nâng lớn hơn.', 'Make the V-wing twice the area of the T-wing and run one test to see which lifts more.'),
                correct: false,
                feedback: q('Cánh to gấp đôi mà nâng khoẻ hơn thì là nhờ hình dáng hay nhờ cỡ?', 'If a wing twice as big lifts more, is that from its shape or its size?')
              },
              {
                text: q('Cân xem cánh chữ V hay cánh chữ T nhẹ hơn rồi chọn luôn chiếc nhẹ hơn là nâng khoẻ hơn.', 'Weigh both wings on a scale and declare the lighter one has stronger lift in water.'),
                correct: false,
                feedback: q('Cái cân có đo được nước đẩy cánh lên mạnh cỡ nào không?', 'Can a scale measure how hard water pushes a wing up?')
              },
              {
                text: q('Giữ cùng diện tích, độ nghiêng, độ sâu và tốc độ trong máng nước; mỗi cánh đo lực nâng 3 lần.', 'Keep area, tilt, depth, and speed identical in a channel; measure each wing 3 times.'),
                correct: true,
                feedback: q('Giữ giống hệt mọi yếu tố khác và đo lặp 3 lần mỗi cánh giúp so công bằng riêng hình dáng cánh.', 'Holding all other factors fixed and repeating 3 trials per wing gives a fair shape comparison.')
              }
            ],
            explain: q(
              'Phép thử công bằng giữ cố định diện tích cánh, độ nghiêng, độ sâu và tốc độ trong máng nước, chỉ đổi hình chữ V và chữ T, mỗi cánh đo lặp 3 lần.',
              'A fair test holds area, tilt, depth, and speed constant in the water channel, changing only V versus T shape across 3 trials each.'
            )
          },
          {
            id: 'p8nh-a3',
            type: 'open',
            kind: 'explain',
            prompt: q(
              'Tàu sắp tăng tốc, em nhỏ cởi áo phao, đòi chạy ra cửa sau coi bọt nước. Con nói gì và làm gì?',
              'The ferry is about to speed up; a young child takes off their life jacket to run to the back door to watch spray. What will you say and do?'
            ),
            figure: {
              svg: figA3(),
              alt: q('Cửa khoang tàu phía sau, chiếc phao tròn và dấu hỏi.', 'Rear cabin door, lifebuoy outline, and a question mark.')
            },
            points: [
              q('Nói tàu sắp nhô lên, lắc và nghiêng bất ngờ, ra cửa dễ té xuống nước.', 'Explain the boat is about to rise, rock, and tilt, making it easy to fall overboard.'),
              q('Kéo em ngồi yên xuống ghế và mặc, cài lại áo phao ngay.', 'Bring the child back to a seat and put the life jacket back on securely.'),
              q('Kêu ngay người lớn đi cùng hoặc nhân viên trên tàu hỗ trợ.', 'Call accompanying adults or ferry staff right away to help.')
            ],
            model: q(
              'Mình nói: “Tàu sắp nhô lên, sẽ lắc và nghiêng bất ngờ, ra cửa dễ té xuống nước.” Mình kéo em ngồi xuống ghế, mặc và cài lại áo phao cho em, rồi kêu người lớn hoặc nhân viên tàu tới.', 'I say: “The boat is about to rise. It may rock and tilt suddenly, and you could fall in by the door.” I sit them down, fasten the life jacket again, and call an adult or the crew.'
            ),
            explain: q(
              'Câu trả lời tốt nêu rõ nguy cơ tàu nhô lên gây lắc nghiêng dễ té nước, hành động ngay (kéo ngồi xuống, mặc lại áo phao) và báo người lớn hoặc nhân viên tàu.',
              'A strong answer explains the sudden lift and rocking risk, acts right away (seat the child, put the vest back on), and alerts adults or crew.'
            )
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (bên thau nước đặt dưới đất, có người lớn ở gần): cầm một cây thước nhựa dẹt nằm hơi nghiêng, mép trước cao hơn mép sau, nhúng dưới mặt nước chừng 3 cm. Kéo ngang qua thau thật chậm, rồi kéo nhanh vừa phải, mỗi kiểu 3 lần; chấm điểm 0 tới 3 coi tay thấy thước bị đẩy lên mạnh cỡ nào. Kẻ bảng ghi lại; viết 2 câu: kéo kiểu nào bị đẩy lên mạnh hơn, và cây thước giống bộ phận nào của tàu. Xong thì đổ hết nước trong thau.',
          'Home mission (at a floor water basin with an adult nearby): hold a flat plastic ruler slightly tilted, front edge higher than back edge, about 3 cm under water. Pull it sideways very slowly, then moderately fast, 3 times each; score 0 to 3 for how strongly you feel it pushed upward. Make a table and write 2 sentences on which pull felt stronger lift and which boat part the ruler acts like. Empty the basin when done.'
        )
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tàu thân trắng nhô hẳn khỏi mặt nước nhờ cánh cam bên dưới.', 'White hull lifted clear of water by orange underwater wings.')
        },
        keyPoints: [
          {
            svg: figKp('rest'),
            alt: q('Mũi tên lực đẩy Archimedes màu xanh đậm đi lên từ nước.', 'Dark blue upward Archimedes arrow from water.'),
            text: q('Lúc đậu, tàu nổi nhờ lực đẩy Archimedes cân bằng trọng lượng.', 'At rest, Archimedes\' buoyant force balances the boat\'s weight.')
          },
          {
            svg: figKp('lift'),
            alt: q('Thanh cánh màu cam với mũi tên lực nâng hướng lên.', 'Orange wing bar with upward orange lift arrow.'),
            text: q('Chạy nhanh, cánh nghiêng gạt nước xuống nên nước đẩy ngược lên.', 'At speed, slanted wings push water down and get pushed upward.')
          },
          {
            svg: figKp('drag'),
            alt: q('Thân tàu trắng nằm phía trên vùng nước xanh nhạt.', 'White hull sitting above light blue water region.'),
            text: q('Thân tàu rời nước giúp lực cản giảm hẳn vì khí loãng hơn nước.', 'Clearing the water cuts drag sharply since air is far less dense.')
          },
          {
            svg: figKp('safe'),
            alt: q('Chiếc phao tròn màu cam nhắc an toàn khi đi tàu.', 'Orange lifebuoy reminding boat safety.'),
            text: q('Đi tàu luôn ngồi yên, mặc áo phao và nghe hướng dẫn người lớn.', 'On boats, always sit still, wear a life jacket, and listen to adults.')
          }
        ],
        links: [
          {
            lesson: 'p8-buoyancy',
            note: q('Ôn lại công thức lực đẩy Archimedes và cách tính thể tích phần chìm của vật nổi.', 'Review the buoyant force formula and how to find the submerged volume of a floating object.')
          },
          {
            lesson: 'p8-density',
            note: q('Ôn lại khối lượng riêng để hiểu vì sao nước đặc hơn không khí chừng 800 lần.', 'Review density to see why water is roughly 800 times denser than air.')
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8nh-r1',
            front: q('Lúc đậu yên ở bến, lực nào giữ cho tàu cánh ngầm nổi?', 'When parked at the pier, what force keeps a hydrofoil boat afloat?'),
            back: q('Lực đẩy Archimedes của nước cân bằng với trọng lượng tàu; đứng yên thì cánh gần như không nâng.', 'Archimedes\' buoyant force balances its weight; stationary wings give almost no lift.')
          },
          {
            id: 'p8nh-r2',
            front: q('Khi chạy nhanh, vì sao thân tàu cánh ngầm nhô lên khỏi mặt nước?', 'At high speed, why does the hull rise out of the water?'),
            back: q('Cánh nghiêng gạt nước xuống nên nước đẩy ngược lên; lực nâng tăng theo tốc độ tới khi đỡ hết trọng lượng tàu.', 'Slanted wings push water down and get pushed up; lift grows with speed until it supports the whole weight.')
          },
          {
            id: 'p8nh-r3',
            front: q('Khi cả thân tàu ra khỏi nước, vì sao lực cản giảm hẳn?', 'Once the whole hull leaves the water, why does drag drop sharply?'),
            back: q('Vì nước đặc hơn không khí chừng 800 lần, nên thân tàu đi trong không khí chịu lực cản nhỏ hơn nhiều.', 'Water is about 800 times denser than air, so moving the hull through air causes far less drag.')
          },
          {
            id: 'p8nh-r4',
            front: q('Khi cánh đỡ một phần trọng lượng P, tính thể tích phần thân còn chìm ra sao?', 'When wings support part of weight P, how do you find the submerged hull volume?'),
            back: q('Lấy P trừ lực nâng của cánh để ra lực đẩy Archimedes còn lại, rồi chia cho trọng lượng riêng d của nước.', 'Subtract wing lift from weight P to get the remaining buoyant force, then divide by water specific weight d.')
          },
          {
            id: 'p8nh-r5',
            front: q('Quy tắc an toàn khi đi tàu và khi thấy người rớt xuống nước là gì?', 'What is the safety rule on a boat and if someone falls into the water?'),
            back: q('Đi tàu: ngồi yên, mặc áo phao. Thấy ai rớt nước: đừng nhảy theo, la to gọi người lớn, ném phao, gọi 114 hoặc 113.', 'On a boat: sit still, wear a life jacket. If someone falls in: do not jump in, shout for adults, throw a buoy, call 114 or 113.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
