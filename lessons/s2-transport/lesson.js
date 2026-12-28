/* [Gemini] s2-transport · Đường giao thông và phương tiện (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: biên soạn theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT),
 * chủ đề "Cộng đồng địa phương" lớp 2 (chưa đối chiếu tên bài, số bài và lời văn trong SGK TN&XH 2).
 * Chính xác: 4 loại đường (đường bộ, đường sắt, đường thuỷ, đường hàng không / by air);
 * tàu hoả chạy trên đường ray là đường sắt; đường thuỷ gồm sông, kênh, hồ và biển;
 * cầu ô tô qua sông vẫn là đường bộ; phà chở ô tô qua sông là đường thuỷ;
 * không so tốc độ bằng con số, không nói máy bay luôn tốt nhất; không nhãn hiệu, cờ hay biên giới.
 * Không trùng biển báo, mũ bảo hiểm, áo phao, đi bộ qua đường với s2-traffic-signs.
 * Toàn bộ lời văn, câu hỏi, hình vẽ SVG và mô phỏng đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', SLATE = '#475569', SKIN = '#fcd9b6';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* ---------- Drawing primitives (no brands, no flags, no borders) ---------- */
  function person(x, y, s, shirt) {
    var sc = s || 1;
    return '<g class="obj-person" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-7" y="18" width="6" height="15" rx="3" fill="#334155"/>' +
      '<rect x="1" y="18" width="6" height="15" rx="3" fill="#334155"/>' +
      '<path d="M-11,-2 L-19,10 M11,-2 L19,10" stroke="' + (shirt || BLUE) + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="-11" y="-5" width="22" height="24" rx="6" fill="' + (shirt || BLUE) + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<circle cx="0" cy="-17" r="11" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M-11,-19 A11,11 0 0,1 11,-19 Q0,-25 -11,-19 Z" fill="#1e293b"/>' +
      '<circle cx="-3.5" cy="-17" r="1.5" fill="' + INK + '"/><circle cx="3.5" cy="-17" r="1.5" fill="' + INK + '"/>' +
      '<path d="M-3,-12 Q0,-9.5 3,-12" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function trainIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-train" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<line x1="-58" y1="24" x2="58" y2="24" stroke="#475569" stroke-width="4"/>' +
      '<line x1="-54" y1="28" x2="54" y2="28" stroke="#64748b" stroke-width="3" stroke-dasharray="8 6"/>' +
      '<rect x="-46" y="-16" width="92" height="32" rx="7" fill="#0ea5e9" stroke="#0369a1" stroke-width="2.2"/>' +
      '<rect x="-36" y="-8" width="20" height="14" rx="3" fill="#e0f2fe"/>' +
      '<rect x="-10" y="-8" width="20" height="14" rx="3" fill="#e0f2fe"/>' +
      '<rect x="16" y="-8" width="22" height="14" rx="3" fill="#e0f2fe"/>' +
      '<circle cx="-30" cy="18" r="6" fill="#1e293b"/><circle cx="-12" cy="18" r="6" fill="#1e293b"/>' +
      '<circle cx="12" cy="18" r="6" fill="#1e293b"/><circle cx="30" cy="18" r="6" fill="#1e293b"/>' +
      '</g>';
  }

  function coachIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-coach" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-44" y="-18" width="88" height="34" rx="8" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>' +
      '<rect x="-34" y="-10" width="18" height="14" rx="3" fill="#fef3c7"/>' +
      '<rect x="-10" y="-10" width="18" height="14" rx="3" fill="#fef3c7"/>' +
      '<rect x="14" y="-10" width="20" height="14" rx="3" fill="#fef3c7"/>' +
      '<circle cx="-24" cy="18" r="7" fill="#1e293b"/><circle cx="24" cy="18" r="7" fill="#1e293b"/>' +
      '</g>';
  }

  function bikeIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-bike" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="-22" cy="14" r="14" fill="none" stroke="#1e293b" stroke-width="3.2"/>' +
      '<circle cx="22" cy="14" r="14" fill="none" stroke="#1e293b" stroke-width="3.2"/>' +
      '<path d="M-22,14 L-4,-6 L16,-6 L22,14 M-4,-6 L0,14 L22,14" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-10" y1="-10" x2="2" y2="-10" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function boatIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-boat" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-42,2 L42,2 L28,18 L-28,18 Z" fill="#b45309" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-50,24 Q-25,16 0,24 Q25,32 50,24" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function shipIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-ship" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-22" y="-20" width="40" height="18" rx="3" fill="#f8fafc" stroke="#1e3a8a" stroke-width="2"/><rect x="-6" y="-34" width="12" height="14" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' +
      '<circle cx="-12" cy="-11" r="3.4" fill="#0284c7"/><circle cx="0" cy="-11" r="3.4" fill="#0284c7"/><circle cx="11" cy="-11" r="3.4" fill="#0284c7"/>' +
      '<path d="M-46,-2 L46,-2 L32,18 L-32,18 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-50,24 Q-25,16 0,24 Q25,32 50,24" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/></g>';
  }

  function metroIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-metro" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<line x1="-56" y1="24" x2="56" y2="24" stroke="#475569" stroke-width="4"/><path d="M-50,18 V-12 Q-50,-20 -42,-20 H36 Q50,-16 52,18 Z" fill="#34d399" stroke="#065f46" stroke-width="2.2"/>' +
      '<rect x="-42" y="-12" width="16" height="13" rx="2" fill="#ecfdf5"/><rect x="-20" y="-12" width="12" height="28" rx="2" fill="#a7f3d0" stroke="#065f46" stroke-width="1.4"/><rect x="-2" y="-12" width="16" height="13" rx="2" fill="#ecfdf5"/><path d="M24,-12 H36 Q42,-8 44,2 H24 Z" fill="#ecfdf5"/></g>';
  }

  function planeIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-plane" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<ellipse cx="0" cy="0" rx="40" ry="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.2"/>' +
      '<polygon points="-10,-2 -24,-26 -4,-26 10,-2" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<polygon points="-10,2 -22,22 -4,22 10,2" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>' +
      '<polygon points="-34,-4 -44,-18 -30,-18 -24,-4" fill="#0284c7"/>' +
      '<circle cx="16" cy="11" r="3.2" fill="#1e293b"/><circle cx="-8" cy="11" r="3.2" fill="#1e293b"/>' +
      '</g>';
  }

  function truckIcon(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-truck" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-40" y="-18" width="52" height="32" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<path d="M12,-10 L32,-10 L40,2 L40,14 L12,14 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' +
      '<rect x="18" y="-5" width="12" height="10" rx="2" fill="#e0f2fe"/>' +
      '<circle cx="-22" cy="18" r="7" fill="#1e293b"/><circle cx="24" cy="18" r="7" fill="#1e293b"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  var figHook = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#f0f9ff" stroke="#cbd5e1" stroke-width="2"/>' +
    trainIcon(168, 102, 1.35) +
    T(330, 108, '?', '?', { size: 50, weight: 800, fill: BLUE }), 196);

  var chainFour = card(
    '<rect x="14" y="14" width="180" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    coachIcon(74, 48, 0.55) + T(146, 56, 'Bộ', 'Road', { size: 22, weight: 800, fill: INK }) +
    '<rect x="206" y="14" width="180" height="90" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    trainIcon(262, 48, 0.52) + T(340, 56, 'Sắt', 'Rail', { size: 22, weight: 800, fill: INK }) +
    '<rect x="14" y="114" width="180" height="90" rx="10" fill="#f0f9ff" stroke="#cbd5e1" stroke-width="2"/>' +
    boatIcon(72, 152, 0.6) + T(146, 158, 'Thuỷ', 'Water', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="206" y="114" width="180" height="90" rx="10" fill="#f0f9ff" stroke="#cbd5e1" stroke-width="2"/>' +
    planeIcon(262, 154, 0.52) + T(342, 158, 'Không', 'Air', { size: 22, weight: 800, fill: BLUE }), 218);

  var chainWater = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M14,104 Q120,86 210,114 Q300,136 386,106 L386,178 L14,178 Z" fill="#7dd3fc"/>' +
    boatIcon(132, 134, 1.0) + boatIcon(282, 142, 0.9) +
    T(200, 44, 'Sông, kênh, hồ và biển', 'Rivers, canals, lakes, sea', { size: 22, weight: 800, fill: BLUE }), 192);

  var chainStations = card(
    '<rect x="14" y="14" width="178" height="156" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    trainIcon(103, 72, 0.72) + T(103, 140, 'Nhà ga', 'Station', { size: 22, weight: 800, fill: INK }) +
    '<rect x="208" y="14" width="178" height="156" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    planeIcon(297, 74, 0.72) + T(297, 140, 'Sân bay', 'Airport', { size: 22, weight: 800, fill: BLUE }), 186);

  var chainChoose = card(
    '<rect x="14" y="14" width="178" height="156" rx="12" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>' +
    bikeIcon(103, 76, 1.0) + T(103, 140, 'Gần: xe đạp', 'Near: bike', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="208" y="14" width="178" height="156" rx="12" fill="#e0f2fe" stroke="#93c5fd" stroke-width="2"/>' +
    coachIcon(297, 76, 0.85) + T(297, 140, 'Xa: xe khách', 'Far: coach', { size: 22, weight: 800, fill: BLUE }), 186);

  var chainSafe = card(
    '<rect x="14" y="14" width="372" height="164" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    '<rect x="14" y="114" width="372" height="12" fill="#facc15"/>' +
    person(136, 98, 0.9, '#2563eb') +
    trainIcon(288, 134, 0.75) +
    T(200, 42, 'Đứng sau vạch vàng', 'Wait behind line', { size: 22, weight: 800, fill: AMBER }), 192);

  var figBridge = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="14" y="128" width="372" height="54" fill="#7dd3fc"/>' +
    '<rect x="14" y="96" width="372" height="16" fill="#94a3b8"/>' +
    '<rect x="92" y="112" width="16" height="68" fill="#64748b"/>' +
    '<rect x="292" y="112" width="16" height="68" fill="#64748b"/>' +
    coachIcon(168, 74, 0.95) +
    T(326, 66, '?', '?', { size: 46, weight: 800, fill: BLUE }), 196);


  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="168" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>'; };
    var s = b(14, 14) + coachIcon(104, 76, 0.76) + T(104, 144, 'Đường bộ', 'Road', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + trainIcon(296, 76, 0.72) + T(296, 144, 'Đường sắt', 'Railway', { size: 22, weight: 800, fill: INK });
    s += b(14, 196) + boatIcon(104, 256, 0.95) + T(104, 326, 'Đường thuỷ', 'Waterway', { size: 22, weight: 800, fill: BLUE });
    s += b(206, 196) + planeIcon(296, 256, 0.76) + T(296, 326, 'Hàng không', 'By air', { size: 22, weight: 800, fill: BLUE });
    return card(s, 378);
  })();





  var figA1 = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#f0fdf4" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="14" y="146" width="372" height="26" fill="#cbd5e1"/>' +
    coachIcon(168, 118, 1.35) +
    T(328, 92, '?', '?', { size: 48, weight: 800, fill: BLUE }), 196);


  /* ---------- Option Pictures (160 x 120) ---------- */
  var optRoad = pic('<rect x="16" y="42" width="128" height="36" rx="8" fill="#94a3b8"/><line x1="28" y1="60" x2="132" y2="60" stroke="#ffffff" stroke-width="4" stroke-dasharray="14 10"/>');
  var optRail = pic('<line x1="20" y1="48" x2="140" y2="48" stroke="#475569" stroke-width="4"/><line x1="20" y1="72" x2="140" y2="72" stroke="#475569" stroke-width="4"/><line x1="36" y1="40" x2="36" y2="80" stroke="#92400e" stroke-width="4"/><line x1="66" y1="40" x2="66" y2="80" stroke="#92400e" stroke-width="4"/><line x1="96" y1="40" x2="96" y2="80" stroke="#92400e" stroke-width="4"/><line x1="126" y1="40" x2="126" y2="80" stroke="#92400e" stroke-width="4"/>');
  var optWater = pic('<rect x="16" y="34" width="128" height="54" rx="10" fill="#7dd3fc"/><path d="M26,56 Q52,44 80,56 Q108,68 134,56 M26,74 Q52,62 80,74 Q108,86 134,74" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>');
  var optAir = pic('<ellipse cx="52" cy="48" rx="22" ry="12" fill="#e2e8f0"/><ellipse cx="112" cy="74" rx="24" ry="12" fill="#e2e8f0"/>' + planeIcon(84, 58, 0.72));

  var optPier = pic('<rect x="16" y="64" width="128" height="36" rx="8" fill="#7dd3fc"/><rect x="16" y="54" width="52" height="14" rx="3" fill="#92400e"/>' + boatIcon(106, 60, 0.6));
  var optStation = pic('<rect x="30" y="30" width="100" height="50" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/>' + trainIcon(80, 74, 0.72));

  var optBike = pic(bikeIcon(80, 62, 1.15));
  var optTruck = pic(truckIcon(80, 62, 1.0));
  var optTrain = pic(trainIcon(80, 62, 0.88));

  var optHandOut = pic('<rect x="26" y="28" width="76" height="64" rx="8" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><rect x="44" y="42" width="44" height="30" rx="4" fill="#fef3c7"/><path d="M84,56 L132,46" stroke="' + SKIN + '" stroke-width="8" stroke-linecap="round"/>');
  var optRunAisle = pic(person(80, 62, 0.95, '#f59e0b') + '<line x1="26" y1="60" x2="48" y2="60" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/><line x1="22" y1="74" x2="44" y2="74" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>');
  var optSitStill = pic('<rect x="30" y="28" width="100" height="64" rx="8" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><rect x="46" y="40" width="68" height="34" rx="4" fill="#fef3c7"/>' + person(80, 64, 0.65, '#2563eb'));

  /** Overhead city railway: a train on a raised track above a street. */
  var figSky = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#e0f2fe" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="14" y="152" width="372" height="30" fill="#94a3b8"/>' +
    '<rect x="96" y="98" width="18" height="56" fill="#64748b"/><rect x="286" y="98" width="18" height="56" fill="#64748b"/>' +
    '<rect x="14" y="88" width="372" height="12" fill="#cbd5e1" stroke="#64748b" stroke-width="1.6"/>' + trainIcon(200, 60, 1.0) + coachIcon(200, 142, 0.5), 196);
  var figThree = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>' +
    trainIcon(76, 76, 0.85) + metroIcon(200, 72, 0.85) + shipIcon(326, 74, 0.85) +
    T(76, 134, 'Tàu hoả', 'Train', { size: 22, weight: 800, fill: INK }) + T(200, 134, 'Tàu điện', 'Metro', { size: 22, weight: 800, fill: INK }) + T(326, 134, 'Tàu thuỷ', 'Ship', { size: 22, weight: 800, fill: INK }), 196);
  var figFridge = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<path d="M150,152 Q250,138 376,150" fill="none" stroke="#d6d3d1" stroke-width="18" stroke-linecap="round"/>' +
    '<g class="obj-fridge"><rect x="62" y="48" width="64" height="112" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/><line x1="62" y1="88" x2="126" y2="88" stroke="#475569" stroke-width="2.5"/><path d="M112,62 V78 M112,98 V122" stroke="#475569" stroke-width="4" stroke-linecap="round"/></g>' +
    '<rect x="298" y="96" width="46" height="38" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><polygon points="291,98 321,72 351,98" fill="#dc2626"/>', 196);
  var figCanals = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#7dd3fc" stroke="#cbd5e1" stroke-width="2"/>' +
    '<ellipse cx="92" cy="112" rx="66" ry="46" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><ellipse cx="308" cy="112" rx="66" ry="46" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>' +
    '<rect x="70" y="92" width="44" height="34" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><polygon points="63,94 92,70 121,94" fill="#dc2626"/>' +
    '<rect x="272" y="88" width="72" height="38" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="265,90 308,64 351,90" fill="#2563eb"/><rect x="300" y="104" width="16" height="22" fill="#92400e"/>' +
    T(92, 34, 'Nhà', 'Home', { size: 22, weight: 800, fill: INK }) + T(308, 34, 'Trường', 'School', { size: 22, weight: 800, fill: INK }), 196);
  var figRiver = card(
    '<rect x="14" y="14" width="372" height="168" rx="12" fill="#dcfce7" stroke="#cbd5e1" stroke-width="2"/>' +
    '<rect x="170" y="14" width="130" height="168" fill="#7dd3fc"/><path d="M186,60 q16,-8 32,0 q16,8 32,0 M206,130 q16,-8 32,0 q16,8 32,0" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="14" y="98" width="156" height="26" fill="#94a3b8"/><rect x="300" y="98" width="86" height="26" fill="#94a3b8"/>' + coachIcon(92, 88, 0.85), 196);
  var optMetro = pic(metroIcon(80, 58, 1.05));
  var optBigShip = pic(shipIcon(80, 62, 1.05));
  var optCoach = pic(coachIcon(80, 58, 1.1));
  var optBusStation = pic('<rect x="24" y="26" width="112" height="12" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><rect x="30" y="38" width="6" height="58" fill="#64748b"/><rect x="124" y="38" width="6" height="58" fill="#64748b"/>' + coachIcon(80, 76, 0.9));
  var optFerry = pic('<rect x="12" y="74" width="136" height="28" rx="8" fill="#7dd3fc"/><path d="M30,66 H130 L120,86 H40 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.2"/>' + coachIcon(80, 50, 0.62));
  var optWade = pic('<rect x="12" y="60" width="136" height="44" rx="8" fill="#38bdf8"/>' + coachIcon(80, 46, 0.8) + '<rect x="12" y="62" width="136" height="42" rx="8" fill="#38bdf8" fill-opacity="0.75"/>');
  var optWait = pic('<rect x="86" y="24" width="60" height="76" rx="8" fill="#7dd3fc"/>' + coachIcon(48, 66, 0.72));
  var optXuong = pic('<rect x="12" y="66" width="136" height="36" rx="8" fill="#7dd3fc"/>' + person(56, 44, 0.8, '#2563eb') + person(98, 50, 0.62, '#f59e0b') + '<path d="M22,64 H138 L120,84 H40 Z" fill="#b45309" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/><line x1="38" y1="42" x2="26" y2="96" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>');

  var lesson = {
    id: 's2-transport',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết bốn loại đường giao thông, phương tiện và nơi đón khách phù hợp.', 'Recognise four transport routes, their vehicles and boarding places.'),
    terms: [
      { vi: 'đường bộ', en: 'road' },
      { vi: 'đường sắt', en: 'railway' },
      { vi: 'đường thuỷ', en: 'waterway' },
      { vi: 'đường hàng không', en: 'airway (by air)' }
    ],
    videos: [
      {
        kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Tự nhiên và Xã hội lớp 2: Đường giao thông và phương tiện', 'Grade 2 Science: Transport routes and vehicles'),
        url: searchUrl('Tự nhiên và Xã hội lớp 2 các loại đường giao thông và phương tiện')
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Các loại phương tiện giao thông (tiếng Anh)', 'Modes of transport for kids'),
        url: searchUrl('modes of transport road rail water air for kids')
      }
    ],
    steps: {
      hook: {
        scenario: q('Tàu hoả có rất nhiều bánh tròn bằng sắt ở phía dưới.', 'A train has many round metal wheels underneath.'),
        figure: {
          svg: figHook,
          alt: q('Đoàn tàu hoả có bánh tròn đặt trên hai thanh đường ray kèm dấu hỏi.', 'A train with round wheels resting on railway tracks beside a question mark.')
        },
        prompt: q('Tàu hoả thuộc loại đường giao thông nào?', 'Which transport route does a train use?'),
        options: [
          { text: q('Đường bộ', 'Road'), svg: optRoad, alt: q('Đoạn đường bộ có vạch kẻ.', 'A paved road with dashed lines.') },
          { text: q('Đường thuỷ', 'Waterway'), svg: optWater, alt: q('Mặt nước sông có gợn sóng.', 'Waterway waves.') },
          { text: q('Đường sắt', 'Railway'), svg: optRail, alt: q('Hai thanh đường ray sắt.', 'Railway tracks.') }
        ],
        answer: 2,
        reveal: q('Tàu hoả tuy có bánh nhưng chạy trên đường ray riêng nên thuộc đường sắt.', 'Although a train has wheels, it runs on tracks, so it uses the railway.')
      },

      explore: {
        intro: q('Con chọn nơi muốn đến trên bản đồ rồi chọn phương tiện đi được nhé.', 'Pick a place on the map, then choose a vehicle that can travel there.'),
        widget: 's2-transport/route',
        tasks: [
          { id: 'go-town', text: q('Chọn phương tiện đi được từ Làng tới Thị trấn.', 'Pick a vehicle that can go from Village to Town.'), auto: true },
          { id: 'go-island', text: q('Chọn phương tiện đi được từ Làng tới Đảo.', 'Pick a vehicle that can reach the Island.'), auto: true },
          { id: 'predict-ferry', text: q('Mở Đoán trước, đoán đường của phà rồi bấm Cho phà chạy.', 'Open Predict, guess the ferry route, then tap Run ferry.'), auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bốn loại đường giao thông và nơi đón khách', 'Four transport routes and boarding places'),
            items: [
              { text: q('Có bốn loại đường: bộ, sắt, thuỷ, hàng không.', 'Four route types: road, railway, waterway and airway.'), svg: chainFour, alt: q('Bốn ô: đường bộ, đường sắt, đường thuỷ và đường hàng không.', 'Four boxes showing road, railway, waterway and airway.') },
              { text: q('Đường thuỷ gồm sông, kênh, hồ và cả biển.', 'Waterways include rivers, canals, lakes and the sea.'), svg: chainWater, alt: q('Thuyền đi trên dòng sông và kênh nước xanh.', 'Boats moving along rivers and canals.') },
              { text: q('Mỗi loại đường có nơi đón khách riêng.', 'Each route has its own boarding place.'), svg: chainStations, alt: q('Nhà ga cho tàu hoả và sân bay cho máy bay.', 'A railway station for trains and an airport for aeroplanes.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'w-bridge',
              type: 'mcq',
              prompt: q('Xe khách chạy qua cầu bắc trên sông. Xe đang đi đường nào?', 'A coach drives over a river bridge. Which route is it on?'),
              figure: { svg: figBridge, alt: q('Chiếc xe khách chạy trên cây cầu bắc ngang dòng sông và dấu hỏi.', 'A coach driving across a bridge over a river with a question mark.') },
              options: [
                {
                  text: q('Đường bộ', 'Road'),
                  svg: optRoad,
                  alt: q('Mặt đường bộ có vạch kẻ.', 'A road with lane markings.'),
                  correct: true,
                  feedback: q('Đúng rồi! Cầu nối liền mặt đường cho xe chạy qua sông nên vẫn là đường bộ.', 'Right! A road bridge carries vehicles across a river, so it is still a road.')
                },
                {
                  text: q('Đường thuỷ', 'Waterway'),
                  svg: optWater,
                  alt: q('Làn nước sông có sóng.', 'River water waves.'),
                  feedback: q('Con nhìn kỹ hình xem bánh xe khách chạm mặt nước sông hay mặt đường trên cầu?', 'Look closely at the picture: do the coach wheels touch water or the bridge road?')
                },
                {
                  text: q('Đường sắt', 'Railway'),
                  svg: optRail,
                  alt: q('Thanh đường ray tàu hoả.', 'Railway tracks.'),
                  feedback: q('Con nhìn mặt cầu trong hình xem có đường ray cho tàu hoả chạy không nhé.', 'Check the bridge in the picture: are there railway tracks on it?')
                }
              ],
              explain: q('Cầu dành cho ô tô qua sông là phần nối của đường bộ, không phải đường thuỷ.', 'A bridge for cars and coaches over a river is part of the road, not a waterway.')
            }
          },
          {
            type: 'chain',
            title: q('Chọn cách đi hợp lý và an toàn', 'Choosing the right route and staying safe'),
            items: [
              { text: q('Chọn phương tiện theo đường sẵn có và xa gần.', 'Pick a vehicle to fit the route and distance.'), svg: chainChoose, alt: q('Đi gần dùng xe đạp, đi xa dùng xe khách.', 'Bicycle for short trips and coach for longer road trips.') },
              { text: q('Chờ tàu thì đứng sau vạch vàng.', 'Stand behind the yellow line to wait for a train.'), svg: chainSafe, alt: q('Hành khách đứng chờ sau vạch vàng ở nhà ga.', 'Passenger waiting behind the yellow line at a station.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('Có bạn nghĩ cứ có bánh là đi đường bộ. Máy bay có bánh để cất cánh, nhưng vẫn đi đường hàng không.', 'Some think wheels always mean road. Aeroplanes have wheels to take off, yet they travel by air.')
          },
          {
            type: 'check',
            question: {
            id: 'w-station', type: 'mcq',
            prompt: q('Cả nhà về quê bằng ô tô khách thì đón xe ở đâu?', 'A family is going by coach. Where do they catch it?'),
            options: [
              { text: q('Bến phà', 'Ferry pier'), svg: optPier, alt: q('Bến phà có thuyền ven sông.', 'A riverside pier with a boat.'), feedback: q('Ở bến phà, thứ gì đậu chờ khách con nhỉ?', 'What waits for passengers at a pier?') },
              { text: q('Bến xe', 'Coach station'), svg: optBusStation, alt: q('Ô tô khách đỗ dưới mái che.', 'A coach parked under a shelter.'), correct: true, feedback: q('Đúng rồi. Bến xe là nơi đón khách đi đường bộ.', 'Right. A coach station is where road passengers get on.') },
              { text: q('Nhà ga', 'Railway station'), svg: optStation, alt: q('Nhà ga có tàu hoả trên đường ray.', 'A station with a train on the tracks.'), feedback: q('Trước nhà ga có đường ray. Ô tô khách chạy trên ray không con?', 'A railway station has tracks. Does a coach run on tracks?') }
            ],
            explain: q('Ô tô khách đi đường bộ nên đón khách ở bến xe.', 'A coach travels by road, so it picks people up at a coach station.')
          }
          }
        ]
      },

      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bốn khung tóm tắt bốn loại đường: đường bộ, đường sắt, đường thuỷ và đường hàng không.', 'Four summary boxes showing road, railway, waterway and airway.')
        },
        keyPoints: [
          { text: q('Đường bộ: xe đạp, ô tô.', 'Roads carry bikes and coaches.'), svg: chainChoose, alt: q('Xe đạp và xe khách đi đường bộ.', 'Bicycle and coach on roads.') },
          { text: q('Tàu hoả đi trên đường sắt.', 'Trains run on railway tracks.'), svg: chainStations, alt: q('Nhà ga đường sắt và sân bay.', 'Railway station and airport.') },
          { text: q('Đường thuỷ: sông, kênh, hồ, biển.', 'Waterways: rivers, canals, sea.'), svg: chainWater, alt: q('Thuyền đi trên sông kênh.', 'Boats on rivers and canals.') },
          { text: q('Đường hàng không đi máy bay.', 'Aeroplanes travel by air.'), svg: chainFour, alt: q('Bốn loại đường giao thông.', 'Four transport routes.') }
        ],
        links: []
      },

      practice: {
        questions: [
          {
            id: 'p1', kind: 'connect', type: 'mcq',
            prompt: q('Tàu điện chạy trên ray, ở trên cao. Đó là loại đường nào?', 'A metro train runs on rails high above a street. Which route is it?'),
            figure: { svg: figSky, alt: q('Tàu điện chạy trên cầu cao, bên dưới là đường phố có ô tô khách.', 'A metro train on a high bridge above a street with a coach.') },
            options: [
              { text: q('Đường hàng không', 'By air'), svg: optAir, alt: q('Máy bay giữa những đám mây.', 'A plane among clouds.'), feedback: q('Tàu ở trên cao, nhưng có đang bay không con?', 'The train is high up, but is it flying?') },
              { text: q('Đường bộ', 'Road'), svg: optRoad, alt: q('Mặt đường có vạch kẻ.', 'A road with lane markings.'), feedback: q('Ô tô bên dưới mới chạy trên mặt đường. Tàu chạy trên gì con?', 'The coach below uses the road. What does the train run on?') },
              { text: q('Đường sắt', 'Railway'), svg: optRail, alt: q('Hai thanh ray sắt.', 'Two metal rails.'), correct: true, feedback: q('Đúng rồi. Có đường ray là đường sắt, ở cao hay thấp cũng vậy.', 'Right. Rails mean railway, whether high or low.') }
            ],
            explain: q('Nhìn chỗ phương tiện chạy: chạy trên ray là đường sắt, dù ray đặt trên cao.', 'Look at what it runs on: rails mean railway, even when they are high up.')
          },
          {
            id: 'p2', kind: 'find-error', type: 'mcq',
            prompt: q('An xếp cả ba tàu này vào đường sắt. Nhầm tàu nào?', 'An puts all three under railway. Which one is wrong?'),
            figure: { svg: figThree, alt: q('Ba hình: tàu hoả, tàu điện và tàu thuỷ.', 'Three pictures: a train, a metro train and a ship.') },
            options: [
              { text: q('Tàu thuỷ', 'Ship'), svg: optBigShip, alt: q('Tàu thuỷ nổi trên mặt nước.', 'A ship floating on water.'), correct: true, feedback: q('Đúng rồi. Tên có chữ tàu, nhưng tàu thuỷ đi trên nước.', 'Right. It is called a ship because it travels on water, not rails.') },
              { text: q('Tàu điện', 'Metro'), svg: optMetro, alt: q('Tàu điện trên đường ray.', 'A metro train on rails.'), feedback: q('Con nhìn dưới thân tàu điện xem có gì nhé.', 'Look at what is under the metro train.') },
              { text: q('Tàu hoả', 'Train'), svg: optTrain, alt: q('Tàu hoả trên đường ray.', 'A train on rails.'), feedback: q('Con nhìn dưới bánh tàu hoả xem có gì nhé.', 'Look at what is under the train wheels.') }
            ],
            explain: q('Đừng chỉ nghe tên gọi. Tàu thuỷ đi trên sông, biển nên thuộc đường thuỷ.', 'Do not go by the name alone. A ship uses rivers and seas, so it is on a waterway.')
          },
          {
            id: 'p3', kind: 'what-if', type: 'mcq',
            prompt: q('Nhà bà ở gần, đi đường làng. Nếu phải chở tủ lạnh thì chọn gì?', 'Grandma lives nearby down a lane. If you must bring a fridge, what fits?'),
            figure: { svg: figFridge, alt: q('Tủ lạnh ở đầu đường làng, nhà bà ở cuối đường.', 'A fridge at one end of a lane and Grandma’s house at the other.') },
            options: [
              { text: q('Xe đạp', 'Bicycle'), svg: optBike, alt: q('Một chiếc xe đạp.', 'A bicycle.'), feedback: q('Đường gần thì xe đạp hợp. Nhưng tủ lạnh nặng, đặt ở đâu con?', 'A bicycle suits a short trip. But where would a heavy fridge go?') },
              { text: q('Xe tải nhỏ', 'Small truck'), svg: optTruck, alt: q('Một chiếc xe tải nhỏ.', 'A small truck.'), correct: true, feedback: q('Đúng rồi. Xe tải đi được đường làng và có chỗ chở đồ nặng.', 'Right. A truck can use the lane and has room for heavy things.') },
              { text: q('Ô tô khách', 'Coach'), svg: optCoach, alt: q('Một chiếc ô tô khách.', 'A coach.'), feedback: q('Trong ô tô khách toàn ghế ngồi. Tủ lạnh vào chỗ nào con?', 'A coach is full of seats. Where would the fridge fit?') }
            ],
            explain: q('Chọn xe theo đường đi và theo thứ phải chở. Đồ nặng thì cần xe tải.', 'Choose by the route and by what you carry. Heavy things need a truck.')
          },
          {
            id: 'p4', kind: 'connect', type: 'mcq',
            prompt: q('Quanh làng toàn kênh, chưa có cầu. Các bạn đi học bằng gì?', 'Canals surround a village with no bridges. How do children get to school?'),
            figure: { svg: figCanals, alt: q('Nhà và trường ở hai mảnh đất, ở giữa là nước, không có cầu.', 'A home and a school on two pieces of land with water between and no bridge.') },
            options: [
              { text: q('Xuồng có người lớn chèo', 'Boat rowed by an adult'), svg: optXuong, alt: q('Người lớn chèo xuồng chở một bạn nhỏ.', 'An adult rowing a boat with a child.'), correct: true, feedback: q('Đúng rồi. Ở vùng sông nước, xuồng đi được khắp nơi.', 'Right. In canal country, a small boat can go everywhere.') },
              { text: q('Xe đạp của các bạn', 'The children’s bicycles'), svg: optBike, alt: q('Một chiếc xe đạp.', 'A bicycle.'), feedback: q('Con lấy ngón tay đi từ nhà tới trường. Gặp gì ở giữa?', 'Trace from home to school. What is in between?') },
              { text: q('Ô tô khách của xã', 'The village coach'), svg: optCoach, alt: q('Một chiếc ô tô khách.', 'A coach.'), feedback: q('Ô tô cần đường liền nhau. Trên hình có đường liền không con?', 'A coach needs a road all the way. Is there one in the picture?') }
            ],
            explain: q('Nơi có nhiều kênh mà chưa có cầu thì đi đường thuỷ là hợp.', 'Where there are many canals and no bridges, the waterway is the best route.')
          }
        ]
      },

      apply: {
        intro: q('Mình dùng điều vừa học cho chuyến đi thật nhé.', 'Let us use this on real trips.'),
        questions: [
          {
            id: 'a1',
            kind: 'real-world',
            type: 'mcq',
            prompt: q('Cả lớp ngồi xe khách đường dài. Con làm gì cho an toàn?', 'The class rides a long-distance coach. How do you stay safe?'),
            figure: { svg: figA1, alt: q('Chiếc xe khách chạy trên đường kèm dấu hỏi.', 'A coach driving along a road with a question mark.') },
            options: [
              {
                text: q('Thò tay vẫy ra ngoài cửa', 'Wave hands out the window'),
                svg: optHandOut,
                alt: q('Bàn tay thò ra ngoài cửa sổ xe.', 'A hand reaching outside a coach window.'),
                feedback: q('Khi xe đang chạy, xe khác hoặc cành cây bên đường có thể quẹt trúng tay thò ra ngoài.', 'While moving, passing vehicles or branches can hit a hand outside the window.')
              },
              {
                text: q('Đứng chạy dọc lối đi xe', 'Run along the coach aisle'),
                svg: optRunAisle,
                alt: q('Bạn nhỏ chạy khi xe di chuyển.', 'A child running while the coach moves.'),
                feedback: q('Xe đang chạy có thể phanh gấp làm người đứng chạy bị ngã. Con nên ngồi thế nào?', 'A moving coach can brake suddenly and make someone fall. How should you stay?')
              },
              {
                text: q('Ngồi yên, giữ tay trong xe', 'Sit still, hands inside'),
                svg: optSitStill,
                alt: q('Bạn nhỏ ngồi ngay ngắn bên trong cửa sổ xe.', 'A child sitting calmly inside the coach.'),
                correct: true,
                feedback: q('Đúng rồi. Ghế có dây an toàn thì con nhớ cài dây nữa nhé.', 'Right. If the seat has a belt, remember to fasten it too.')
              }
            ],
            explain: q('Khi ngồi xe khách đang chạy, luôn ngồi yên và giữ tay, đầu ở bên trong cửa sổ.', 'On a moving coach, always stay seated and keep hands and head inside.')
          },
          {
            id: 'a2', kind: 'real-world', type: 'mcq',
            prompt: q('Ô tô cần qua sông rộng mà chưa có cầu. Nên làm gì?', 'A coach must cross a wide river with no bridge. What should it do?'),
            figure: { svg: figRiver, alt: q('Con đường bị dòng sông rộng chắn ngang, ô tô khách đỗ ở một bên.', 'A road cut by a wide river, with a coach waiting on one side.') },
            options: [
              { text: q('Chạy thẳng qua sông', 'Drive through the river'), svg: optWade, alt: q('Ô tô ngập trong nước.', 'A coach deep in water.'), feedback: q('Con có nhìn thấy đáy sông không? Nước sâu thì xe có an toàn không?', 'Can you see the river bed? Is a coach safe in deep water?') },
              { text: q('Lên phà sang sông', 'Take the ferry across'), svg: optFerry, alt: q('Phà chở ô tô trên mặt nước.', 'A ferry carrying a coach on water.'), correct: true, feedback: q('Đúng rồi. Phà nổi trên sông, chở được cả người và xe.', 'Right. A ferry floats and carries both people and vehicles.') },
              { text: q('Đỗ chờ nước cạn', 'Wait till it dries up'), svg: optWait, alt: q('Ô tô đỗ cạnh dòng sông.', 'A coach parked beside the river.'), feedback: q('Sông rộng có cạn nhanh không? Có thứ gì nổi được trên sông không con?', 'Will a wide river dry up soon? What can float across it?') }
            ],
            explain: q('Chưa có cầu thì ô tô ra bến phà, lên phà để sang sông.', 'With no bridge, vehicles go to the ferry pier and cross by ferry.')
          }
        ],
        mission: q('Con kể cho bố mẹ nghe bốn loại đường giao thông và một phương tiện của từng loại nhé.', 'Tell your parents the four transport routes and one vehicle for each.')
      },

      review: {
        cards: [
          { id: 'r-four', front: q('Kể tên bốn loại đường giao thông chính.', 'Name the four main transport routes.'), back: q('Đường bộ, đường sắt, đường thuỷ và đường hàng không.', 'Road, railway, waterway and airway (by air).') },
          { id: 'r-rail', front: q('Tàu hoả chạy trên loại đường nào và đón khách ở đâu?', 'Which route does a train use and where does it board?'), back: q('Tàu hoả chạy trên đường sắt và đón khách tại nhà ga.', 'Trains run on a railway and board at a railway station.') },
          { id: 'r-water', front: q('Đường thuỷ gồm những nơi nào?', 'What places make up waterways?'), back: q('Gồm sông, kênh, rạch, hồ và biển.', 'Rivers, canals, lakes and the sea.') },
          { id: 'r-bridge-ferry', front: q('Ô tô qua sông bằng cầu và bằng phà khác nhau thế nào?', 'How do crossing a river by bridge and by ferry differ?'), back: q('Đi trên cầu vẫn là đường bộ; đi trên phà qua sông là đường thuỷ.', 'Crossing a bridge is still road; riding a ferry across water is a waterway.') },
          { id: 'r-choose', front: q('Ta dựa vào đâu để chọn phương tiện đi lại?', 'How do we choose a vehicle for a trip?'), back: q('Dựa vào loại đường có sẵn, quãng đường xa hay gần và lượng người hay hàng cần chở.', 'Match the available route, the distance and how many people or goods to carry.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
