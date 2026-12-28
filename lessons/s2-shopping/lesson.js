/* [Gemini] s2-shopping · Mua bán và chọn hàng hoá (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Cộng đồng địa phương" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức).
 * Viết cho học sinh 7–8 tuổi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án kèm hình.
 * Không nêu tên nhãn hàng thật, không so giàu nghèo, không chê chợ hay siêu thị, không dạy mặc cả như thắng thua.
 * Trẻ luôn đi mua sắm cùng người lớn; cả nam và nữ đều làm người mua và người bán; giá tiền nghìn chẵn dưới 100 nghìn đồng.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-shopping/choose'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  function person(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = o.skin || '#fde68a';
    var pants = o.pants || '#334155';
    var extra = o.longHair
      ? '<path d="M-15,-22 Q-18,-6 -13,2 L13,2 Q18,-6 15,-22 Z" fill="' + hair + '"/>'
      : (o.bun ? '<circle cx="0" cy="-34" r="7" fill="' + hair + '"/>' : '');
    var cls = o.cls ? ' class="' + o.cls + '"' : '';
    return '<g' + cls + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      extra +
      '<rect x="-9" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<rect x="2" y="20" width="7" height="16" rx="3" fill="' + pants + '"/>' +
      '<path d="M-13,-2 L-22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M13,-2 L22,12" stroke="' + shirt + '" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle cx="-22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<circle cx="22" cy="13" r="3.5" fill="' + skin + '"/>' +
      '<rect x="-14" y="-5" width="28" height="28" rx="8" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<circle cx="0" cy="-19" r="14" fill="' + skin + '" stroke="#1e293b" stroke-width="1.8"/>' +
      '<path d="M-14,-21 A14,14 0 0,1 14,-21 Q7,-29 0,-27 Q-7,-29 -14,-21 Z" fill="' + hair + '"/>' +
      '<circle cx="-5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<circle cx="5" cy="-19" r="1.9" fill="#1e293b"/>' +
      '<path d="M-4.5,-13 Q0,-9.5 4.5,-13" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';
  }

  function pencil(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-26" y="-7" width="40" height="14" rx="2" fill="#facc15" stroke="#a16207" stroke-width="2.2"/>' +
      '<polygon points="14,-7 28,0 14,7" fill="#fde68a" stroke="#a16207" stroke-width="2"/>' +
      '<polygon points="22,-3 28,0 22,3" fill="#1e293b"/>' +
      '<rect x="-32" y="-7" width="8" height="14" rx="2" fill="#f472b6" stroke="#be185d" stroke-width="2"/>' +
      '</g>';
  }

  function shirtArt(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<path d="M-14,-26 L-34,-12 L-26,2 L-18,-4 L-18,28 L18,28 L18,-4 L26,2 L34,-12 L14,-26 Q0,-14 -14,-26 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.6" stroke-linejoin="round"/></g>';
  }

  function toyCar(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-28,6 L-24,-10 L-10,-16 L10,-16 L22,-6 L28,6 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.4"/>' +
      '<rect x="-12" y="-12" width="18" height="10" rx="2" fill="#bae6fd"/>' +
      '<circle cx="-14" cy="10" r="8" fill="#334155"/><circle cx="14" cy="10" r="8" fill="#334155"/>' +
      '</g>';
  }

  function apple(x, y, s) {
    var sc = s || 1;
    return '<g class="obj-apple" transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="4" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>' +
      '<line x1="0" y1="-10" x2="2" y2="-18" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="7" cy="-14" rx="6" ry="3.5" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/>' +
      '</g>';
  }

  function billNote(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-26" y="-14" width="52" height="28" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="2.4"/>' +
      '<circle cx="0" cy="0" r="8" fill="#4ade80" stroke="#15803d" stroke-width="1.8"/>' +
      '</g>';
  }

  function listPaper(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-22" y="-28" width="44" height="56" rx="5" fill="#ffffff" stroke="#2563eb" stroke-width="2.6"/>' +
      '<line x1="-12" y1="-12" x2="12" y2="-12" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-12" y1="0" x2="12" y2="0" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="-12" y1="12" x2="8" y2="12" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function checkoutCounter(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-34" y="0" width="68" height="28" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2.4"/>' +
      '<rect x="-20" y="-22" width="28" height="22" rx="3" fill="#334155"/>' +
      '<rect x="-15" y="-17" width="18" height="10" rx="1" fill="#38bdf8"/>' +
      '</g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: Mum and Nam at shelf with 2 milk cartons in Month 5
  var figHook = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#f1f5f9"/>' +
    person(74, 126, 1.05, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) +
    person(136, 138, 0.82, { cls: 'obj-person', shirt: '#2563eb' }) +
    '<rect x="192" y="132" width="186" height="10" rx="4" fill="#94a3b8"/>' +
    '<rect x="204" y="142" width="10" height="28" fill="#64748b"/>' +
    '<rect x="356" y="142" width="10" height="28" fill="#64748b"/>' +
    A.packArt('milk', 244, 102, 0.96, false) +
    A.packArt('milk', 326, 102, 0.96, false) +
    T(244, 38, 'Hết T8', 'Aug', { size: 22, weight: 800, fill: INK }) +
    T(326, 38, 'Hết T3', 'Mar', { size: 22, weight: 800, fill: INK }), 206);

  // Why Chain 1: Everyday goods & buying/selling order
  var chainGoods = card(
    '<rect x="16" y="18" width="174" height="162" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    A.packArt('milk', 72, 76, 0.85, false) + apple(138, 86, 0.95) +
    T(103, 146, 'Đồ ăn, uống', 'Food & drink', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="210" y="18" width="174" height="162" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.2"/>' +
    shirtArt(258, 78, 0.9) + A.packArt('book', 336, 76, 0.85, false) +
    T(297, 146, 'Quần áo, vở', 'Clothes, books', { size: 22, weight: 800, fill: GREEN }), 196);

  var chainOrder = card(
    '<rect x="14" y="26" width="112" height="140" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>' +
    A.packArt('bread', 70, 72, 0.78, false) +
    T(70, 134, '1. Chọn', '1. Pick', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="144" y="26" width="112" height="140" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>' +
    billNote(200, 74, 0.96) +
    T(200, 134, '2. Trả', '2. Pay', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="274" y="26" width="112" height="140" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    '<rect x="306" y="54" width="48" height="44" rx="6" fill="#f59e0b" stroke="#b45309" stroke-width="2.4"/>' +
    '<path d="M318,54 Q330,36 342,54" fill="none" stroke="#b45309" stroke-width="3"/>' +
    T(330, 134, '3. Nhận', '3. Take', { size: 22, weight: 800, fill: ORANGE }), 176);

  // Check 1 (w-order): Dad and child at supermarket checkout with male cashier
  var figCheckOrder = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#f1f5f9"/>' +
    person(86, 126, 1.04, { cls: 'obj-person', shirt: '#2563eb' }) +
    person(144, 138, 0.82, { cls: 'obj-person', shirt: '#16a34a' }) +
    checkoutCounter(240, 140, 1.0) +
    person(324, 128, 1.0, { cls: 'obj-person', shirt: '#0d9488' }), 206);

  // Why Chain 2: Check expiry, pack, price + need vs want
  var chainCheck = card(
    '<rect x="10" y="20" width="123" height="162" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.2"/>' +
    A.packArt('milk', 73, 76, 0.85, false) +
    T(73, 146, 'Còn hạn', 'In date', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="138" y="20" width="123" height="162" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    A.packArt('bread', 200, 76, 0.85, false) +
    T(200, 146, 'Vỏ nguyên', 'Intact', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="266" y="20" width="123" height="162" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2.2"/>' +
    billNote(327, 78, 0.96) +
    T(327, 146, 'Giá hợp lý', 'Fair price', { size: 22, weight: 800, fill: ORANGE }), 196);

  var chainNeed = card(
    '<rect x="18" y="20" width="174" height="162" rx="12" fill="#f0fdf4" stroke="#4ade80" stroke-width="2.2"/>' +
    pencil(105, 78, 1.2) +
    T(105, 144, 'Đồ đang cần', 'Needed item', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="208" y="20" width="174" height="162" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.2"/>' +
    toyCar(295, 78, 1.1) +
    T(295, 144, 'Đồ chỉ thích', 'Just a want', { size: 22, weight: 800, fill: '#b91c1c' }), 196);

  // Check 2 (w-check): Two snack packs, Pack A torn and Pack B intact
  var figCheckPack = card(
    '<rect x="24" y="18" width="166" height="164" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    A.packArt('bread', 107, 86, 1.12, true) +
    T(107, 148, 'Gói A', 'Pack A', { size: 24, weight: 800, fill: INK }) +
    '<rect x="210" y="18" width="166" height="164" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    A.packArt('bread', 293, 86, 1.12, false) +
    T(293, 148, 'Gói B', 'Pack B', { size: 24, weight: 800, fill: INK }), 202);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + A.packArt('milk', 74, 78, 0.78, false) + A.packArt('book', 136, 78, 0.78, false) + T(104, 152, 'Hàng hằng ngày', 'Daily goods', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + billNote(296, 78, 1.15) + T(296, 152, 'Chọn rồi trả tiền', 'Pick then pay', { size: 22, weight: 800, fill: BLUE });
    s += b(14, 204) + A.packArt('bread', 104, 270, 0.9, false) + T(104, 342, 'Xem hạn, vỏ, giá', 'Date, pack, price', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 204) + listPaper(296, 270, 0.96) + T(296, 342, 'Ưu tiên đồ cần', 'Needs come first', { size: 22, weight: 800, fill: ORANGE });
    return card(s, 396);
  })();

  var kpGoods = card(A.packArt('milk', 68, 96, 0.9, false) + A.packArt('book', 136, 96, 0.9, false) + T(290, 86, 'Đồ ăn, quần áo,', 'Food, clothes,', { size: 24, weight: 800, fill: BLUE }) + T(290, 138, 'đồ dùng học tập', 'school supplies', { size: 24, weight: 800, fill: INK }), 190);
  var kpOrder = card(billNote(96, 96, 1.35) + T(290, 86, 'Chọn hàng xong,', 'Pick goods first,', { size: 26, weight: 800, fill: GREEN }) + T(290, 138, 'trả tiền rồi lấy', 'pay then take', { size: 26, weight: 800, fill: INK }), 190);
  var kpCheck = card(A.packArt('bread', 96, 96, 1.15, false) + T(290, 86, 'Xem hạn dùng,', 'Check expiry,', { size: 26, weight: 800, fill: ORANGE }) + T(290, 138, 'bao bì và giá', 'pack and price', { size: 26, weight: 800, fill: INK }), 190);
  var kpNeed = card(listPaper(96, 96, 1.15) + T(290, 86, 'Mua món cần,', 'Buy needs first,', { size: 26, weight: 800, fill: PURPLE }) + T(290, 138, 'không mua thừa', 'avoid waste', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): Pretty decorated biscuit box with red star, no date checked
  var figP1 = card(
    '<rect x="116" y="34" width="168" height="126" rx="14" fill="#fce7f3" stroke="#db2777" stroke-width="3"/>' +
    '<polygon points="200,56 212,84 242,86 218,104 226,132 200,116 174,132 182,104 158,86 188,84" fill="#facc15" stroke="#ca8a04" stroke-width="2.2"/>', 192);

  // Practice 2 (what-if): Month 5 calendar beside intact milk expiring Month 6
  var figP2 = card(
    '<rect x="44" y="38" width="124" height="124" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2.8"/>' +
    '<rect x="44" y="38" width="124" height="36" rx="10" fill="#2563eb"/>' +
    T(106, 124, 'Tháng 5', 'Month 5', { size: 26, weight: 800, fill: BLUE }) +
    A.packArt('milk', 284, 102, 1.25, false) +
    T(284, 174, 'Hết tháng 6', 'Exp: June', { size: 22, weight: 800, fill: INK }), 206);

  // Practice 3 (connect): Market stall with female seller, apples, Grandma and child
  var figP3 = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#fefce8"/>' +
    person(86, 126, 1.02, { cls: 'obj-person', shirt: '#9333ea', hair: '#94a3b8', bun: true }) +
    person(144, 138, 0.82, { cls: 'obj-person', shirt: '#f59e0b' }) +
    '<rect x="196" y="132" width="100" height="38" rx="4" fill="#d97706" stroke="#92400e" stroke-width="2.2"/>' +
    apple(220, 118, 0.85) + apple(248, 118, 0.85) + apple(276, 118, 0.85) +
    person(336, 128, 1.0, { cls: 'obj-person', shirt: '#16a34a', longHair: true }), 206);

  // Practice 4 (connect): Needed pencil on left, wanted toy car on right
  var figP4 = card(
    '<rect x="24" y="24" width="166" height="146" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    pencil(107, 84, 1.3) +
    T(107, 136, 'Bút chì', 'Pencil', { size: 24, weight: 800, fill: INK }) +
    '<rect x="210" y="24" width="166" height="146" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    toyCar(293, 86, 1.18) +
    T(293, 136, 'Xe đồ chơi', 'Toy car', { size: 24, weight: 800, fill: INK }), 196);

  // Apply 1 (real-world): 3 identical notebooks priced 8, 10, 15 nghìn đồng
  var figA1 = card(
    '<rect x="14" y="18" width="116" height="162" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>' +
    A.packArt('book', 72, 78, 0.96, false) +
    T(72, 146, '8 nghìn', '8k dong', { size: 24, weight: 800, fill: INK }) +
    '<rect x="142" y="18" width="116" height="162" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>' +
    A.packArt('book', 200, 78, 0.96, false) +
    T(200, 146, '10 nghìn', '10k dong', { size: 24, weight: 800, fill: INK }) +
    '<rect x="270" y="18" width="116" height="162" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>' +
    A.packArt('book', 328, 78, 0.96, false) +
    T(328, 146, '15 nghìn', '15k dong', { size: 24, weight: 800, fill: INK }), 200);

  // Apply 2 (real-world): Mum, Dad and child with shopping list before going out
  var figA2 = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#eff6ff"/>' +
    person(92, 126, 1.04, { cls: 'obj-person', shirt: '#2563eb' }) +
    person(162, 126, 1.04, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) +
    person(226, 138, 0.82, { cls: 'obj-person', shirt: '#16a34a' }) +
    '<path d="M300,112 Q320,78 340,112" fill="none" stroke="#b45309" stroke-width="4"/><rect x="290" y="112" width="60" height="56" rx="8" fill="#f59e0b" stroke="#b45309" stroke-width="2.8"/>', 206);

  /* ---------- Option Pictures (160 x 120, matching captions, NO '?' or '+1') ---------- */
  var optMilkAug = pic(A.packArt('milk', 56, 62, 0.96, false) + T(116, 68, 'T8', 'Aug', { size: 28, weight: 800, fill: INK }));
  var optMilkMar = pic(A.packArt('milk', 56, 62, 0.96, false) + T(116, 68, 'T3', 'Mar', { size: 28, weight: 800, fill: INK }));
  var optMilkBoth = pic(A.packArt('milk', 50, 62, 0.96, false) + A.packArt('milk', 110, 62, 0.96, false));

  var optEatShelf = pic(A.packArt('bread', 54, 64, 0.85, true) + '<circle cx="114" cy="64" r="20" fill="#fde68a" stroke="#1e293b" stroke-width="2.4"/><path d="M104,68 Q114,78 124,68" fill="none" stroke="#1e293b" stroke-width="2.4"/>');
  var optPayCounter = pic(checkoutCounter(80, 68, 1.05) + billNote(116, 36, 0.72));
  var optBagStraight = pic('<rect x="46" y="40" width="68" height="58" rx="8" fill="#f59e0b" stroke="#b45309" stroke-width="2.8"/><path d="M62,40 Q80,18 98,40" fill="none" stroke="#b45309" stroke-width="3.5"/>');

  var optPackATorn = pic(A.packArt('bread', 80, 62, 1.08, true));
  var optTwoPacks = pic(A.packArt('bread', 52, 62, 0.84, true) + A.packArt('bread', 108, 62, 0.84, false));
  var optPackBWhole = pic(A.packArt('bread', 80, 62, 1.08, false));

  var optBoxSize = pic('<rect x="46" y="38" width="68" height="50" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2.6"/><line x1="46" y1="102" x2="114" y2="102" stroke="#334155" stroke-width="3"/><line x1="46" y1="96" x2="46" y2="108" stroke="#334155" stroke-width="3"/><line x1="114" y1="96" x2="114" y2="108" stroke="#334155" stroke-width="3"/>');
  var optDatePage = pic('<rect x="46" y="30" width="68" height="64" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2.6"/><rect x="46" y="30" width="68" height="18" rx="6" fill="#2563eb"/><circle cx="62" cy="62" r="4" fill="#94a3b8"/><circle cx="80" cy="62" r="4" fill="#94a3b8"/><circle cx="98" cy="62" r="4" fill="#94a3b8"/><circle cx="62" cy="80" r="4" fill="#94a3b8"/><circle cx="80" cy="80" r="4" fill="#94a3b8"/><circle cx="98" cy="80" r="4" fill="#94a3b8"/>');
  var optPrettyFresh = pic('<rect x="46" y="26" width="68" height="68" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="2.6"/><polygon points="80,40 86,56 102,57 90,67 94,82 80,73 66,82 70,67 58,57 74,56" fill="#facc15" stroke="#ca8a04" stroke-width="1.8"/>');

  var optMilkMay = pic(A.packArt('milk', 54, 62, 0.96, false) + T(114, 68, 'T5', 'May', { size: 28, weight: 800, fill: INK }));
  var optMilkCross = pic(A.packArt('milk', 80, 62, 0.96, false) + '<line x1="48" y1="30" x2="112" y2="94" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>');
  var optMilkJuly = pic(A.packArt('milk', 54, 62, 0.96, false) + T(114, 68, 'T7', 'Jul', { size: 28, weight: 800, fill: INK }));

  var optTakeBag = pic(apple(54, 64, 1.05) + '<rect x="86" y="46" width="46" height="46" rx="6" fill="#f59e0b" stroke="#b45309" stroke-width="2.4"/>');
  var optPayFirst = pic(billNote(80, 62, 1.25));
  var optAskSeller = pic(person(58, 66, 0.84, { shirt: '#16a34a', longHair: true }) + '<rect x="92" y="34" width="46" height="32" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="2.4"/><circle cx="105" cy="50" r="3.5" fill="#2563eb"/><circle cx="115" cy="50" r="3.5" fill="#2563eb"/><circle cx="125" cy="50" r="3.5" fill="#2563eb"/>');

  var optToyFirst = pic(toyCar(80, 64, 1.35));
  var optPencilFirst = pic(pencil(80, 62, 1.45));
  var optHighPrice = pic(billNote(64, 52, 0.95) + billNote(96, 74, 0.95));

  var optBook8 = pic(A.packArt('book', 52, 62, 0.9, false) + T(116, 68, '8k', '8k', { size: 28, weight: 800, fill: INK }));
  var optBook15 = pic(A.packArt('book', 52, 62, 0.9, false) + T(116, 68, '15k', '15k', { size: 28, weight: 800, fill: INK }));
  var optBook10 = pic(A.packArt('book', 52, 62, 0.9, false) + T(116, 68, '10k', '10k', { size: 28, weight: 800, fill: INK }));

  var optBrightAll = pic(toyCar(54, 64, 0.85) + '<rect x="94" y="36" width="44" height="50" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2.4"/>');
  var optCheapestOnly = pic(billNote(80, 62, 1.15));
  var optListNeeds = pic(listPaper(80, 62, 1.25));

  var lesson = {
    id: 's2-shopping',
    version: 1,
    minutes: 15,
    summary: q('Khi mua sắm cùng người lớn: chọn đồ cần, kiểm tra hạn dùng, bao bì nguyên vẹn, giá hợp lý rồi trả tiền trước khi mang về.', 'When shopping with a grown-up: pick needed goods, check expiry, intact packs and fair prices, then pay before taking them home.'),
    terms: [
      { vi: 'hàng hoá', en: 'goods', note: q('Những đồ vật được bày bán phục vụ sinh hoạt hằng ngày như đồ ăn, quần áo, đồ học tập.', 'Items sold for daily life such as food, drinks, clothes and school supplies.') },
      { vi: 'hạn dùng', en: 'expiry date', note: q('Mốc thời gian cho biết hàng hoá còn an toàn để sử dụng tới lúc nào.', 'The date showing how long an item stays safe to use.') },
      { vi: 'bao bì', en: 'packaging', note: q('Lớp vỏ bọc bên ngoài giúp giữ cho hàng hoá sạch sẽ và nguyên vẹn.', 'The outer wrapper or box that keeps goods clean and intact.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Mua bán hàng hoá lớp 2 Tự nhiên và Xã hội', 'Buying and choosing goods Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 2 mua bán hàng hoá') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nhu cầu và mong muốn khi mua sắm (tiếng Anh)', 'Needs and wants smart shopping for kids'), url: searchUrl('needs and wants smart shopping grade 2 kids') }
    ],
    steps: {
      hook: {
        scenario: q('Đang là tháng 5. Nam cùng mẹ thấy hai hộp sữa khác nhau.', 'It is May. Nam and Mum see two different milk cartons.'),
        figure: { svg: figHook, alt: q('Mẹ và bé Nam đứng trước kệ có hộp sữa ghi tháng 8 và hộp ghi tháng 3.', 'Mum and Nam by a shelf with milk cartons showing August and March.') },
        prompt: q('Hộp sữa nào Nam và mẹ nên chọn mua?', 'Which milk carton should Nam and Mum choose?'),
        options: [
          { text: q('Hộp ghi hết tháng 8', 'Carton expiring in August'), svg: optMilkAug, alt: q('Hộp sữa nguyên vẹn ghi hạn tháng 8.', 'Intact milk carton expiring in August.') },
          { text: q('Hộp ghi hết tháng 3', 'Carton expiring in March'), svg: optMilkMar, alt: q('Hộp sữa ghi hạn tháng 3 đã qua.', 'Milk carton expiring in March.') },
          { text: q('Hộp nào cũng được', 'Either carton is fine'), svg: optMilkBoth, alt: q('Hai hộp sữa đặt cạnh nhau.', 'Two milk cartons side by side.') }
        ],
        answer: 0,
        reveal: q('Đang là tháng 5. Hộp ghi hết tháng 8 còn hạn, hộp ghi hết tháng 3 đã quá hạn rồi.', 'It is May. The August carton is still in date; the March one has expired.')
      },
      explore: {
        intro: q('Con giúp kiểm tra hạn dùng, bao bì và giá của ba món cần mua rồi đoán thử hộp sữa giảm giá nhé.', 'Check expiry dates, packaging and prices for three needed items, then test the cheap milk carton.'),
        widget: 's2-shopping/choose',
        tasks: [
          { id: 'choose-items', text: q('Kiểm tra và chọn đúng cả 3 món còn hạn, nguyên vỏ, giá hợp lý.', 'Check and pick all 3 safe, intact, fairly priced items.'), auto: true },
          { id: 'predict-milk', text: q('Mục Đoán trước: đoán có nên mua hộp sữa giá rẻ, rồi bấm Lật hộp xem.', 'Predict tab: guess whether to buy the cheap milk, then tap Flip carton.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hàng hoá và trình tự mua bán', 'Goods and buying order'), items: [
            { text: q('Hàng hoá gồm đồ ăn, uống, quần áo, vở.', 'Goods include food, drinks, clothes and books.'), svg: chainGoods, alt: q('Sữa, táo, áo và quyển vở dùng hằng ngày.', 'Milk, an apple, a shirt and a notebook for daily life.') },
            { text: q('Người mua chọn hàng, trả tiền rồi nhận đồ.', 'Buyers pick goods, pay, then take them home.'), svg: chainOrder, alt: q('Ba bước mua hàng: chọn hàng, trả tiền, rồi nhận đồ.', 'Three steps: pick goods, pay money, then take home.') }
          ] },
          { type: 'check', question: {
            id: 'w-order', type: 'mcq',
            prompt: q('Khi đi siêu thị cùng bố, bước nào cần làm trước khi mang hàng về?', 'At the supermarket with Dad, what comes before taking goods home?'),
            figure: { svg: figCheckOrder, alt: q('Bố và bé đứng gần quầy tính tiền trong siêu thị có chú thu ngân.', 'Dad and child near a supermarket checkout with a cashier.') },
            options: [
              { text: q('Bóc ăn ngay tại quầy', 'Open food at the shelf'), svg: optEatShelf, alt: q('Gói bánh bị xé dở khi chưa mua.', 'Snack pack torn open before paying.'), feedback: q('Món hàng trên kệ chưa thanh toán đã thuộc về mình chưa nhỉ?', 'Do goods on the shelf belong to you before paying?') },
              { text: q('Ra quầy tính tiền trước', 'Pay at the checkout first'), svg: optPayCounter, alt: q('Quầy tính tiền cùng tờ tiền thanh toán.', 'Checkout counter with payment note.'), correct: true, feedback: q('Đúng rồi. Ở siêu thị mình chọn hàng xong thì mang ra quầy tính tiền rồi mới đem về.', 'Right. At a supermarket you pick items, pay at the checkout, then take them home.') },
              { text: q('Cất thẳng vào túi mang về', 'Put straight into your bag'), svg: optBagStraight, alt: q('Chiếc túi xách đựng đồ chưa tính tiền.', 'Shopping bag before checkout.'), feedback: q('Mang đồ rời khỏi siêu thị khi chưa trả tiền có đúng quy tắc mua bán không?', 'Is taking goods out without paying the right way to shop?') }
            ],
            explain: q('Khi mua sắm, người mua cần chọn hàng và trả tiền đầy đủ trước khi mang hàng về nhà.', 'Buyers must pick goods and pay in full before taking them home.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn tưởng cứ rẻ hay vỏ đẹp là nên mua. Hàng quá hạn hay rách vỏ thì không nên mua.', 'Many think cheap or pretty packs are best. Expired or torn goods are unsafe to use.') },
          { type: 'chain', title: q('Cách chọn hàng hoá an toàn', 'How to choose safe goods'), items: [
            { text: q('Xem hạn dùng, bao bì nguyên và giá bán.', 'Check expiry date, intact pack and price.'), svg: chainCheck, alt: q('Ba điểm cần xem: còn hạn, vỏ nguyên vẹn và giá hợp lý.', 'Three checks: in date, intact wrapper and fair price.') },
            { text: q('Ưu tiên món cần thiết trước món chỉ thích.', 'Prioritise needed items over extra wants.'), svg: chainNeed, alt: q('Bút chì đang cần đặt bên trái, xe đồ chơi chỉ thích đặt bên phải.', 'Needed pencil on the left, wanted toy car on the right.') }
          ] },
          { type: 'check', question: {
            id: 'w-check', type: 'mcq',
            prompt: q('Hai gói bánh đều còn hạn. Con nhìn kỹ hình, nên chọn gói nào?', 'Both snack packs are in date. Look closely: which one should you choose?'),
            figure: { svg: figCheckPack, alt: q('Gói bánh A bị rách góc bên trái, gói bánh B còn nguyên bên phải.', 'Pack A torn on the left and Pack B intact on the right.') },
            options: [
              { text: q('Gói A', 'Pack A'), svg: optPackATorn, alt: q('Gói bánh A bị rách góc.', 'Pack A with a torn corner.'), feedback: q('Con nhìn lại góc gói A. Bụi bẩn có lọt vào bánh được không?', 'Look at the corner of Pack A again. Could dirt get inside?') },
              { text: q('Gói nào cũng được', 'Either pack is fine'), svg: optTwoPacks, alt: q('Cả hai gói bánh đặt cạnh nhau.', 'Both snack packs side by side.'), feedback: q('Hai gói có giống hệt nhau không? Con so vỏ của từng gói nhé.', 'Are the two packs really the same? Compare their wrappers.') },
              { text: q('Gói B', 'Pack B'), svg: optPackBWhole, alt: q('Gói bánh B có bao bì nguyên vẹn.', 'Pack B with intact packaging.'), correct: true, feedback: q('Đúng rồi. Gói A bị rách vỏ. Gói B còn nguyên nên bánh bên trong sạch hơn.', 'Right. Pack A is torn. Pack B is intact, so the food inside stays cleaner.') }
            ],
            explain: q('Trước khi mua đồ ăn, cần kiểm tra cả hạn dùng lẫn bao bì còn nguyên vẹn.', 'Before buying food, check both the expiry date and that the wrapper is intact.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: hàng hoá hằng ngày, chọn rồi trả tiền, xem hạn vỏ giá, ưu tiên đồ cần.', 'Four boxes: daily goods, pick then pay, check date pack price, needs first.') },
        keyPoints: [
          { text: q('Hàng hoá phục vụ hằng ngày.', 'Goods serve daily needs.'), svg: kpGoods, alt: q('Sữa và quyển vở dùng hằng ngày.', 'Milk and notebook for daily life.') },
          { text: q('Chọn hàng, trả tiền, nhận đồ.', 'Pick, pay, then take home.'), svg: kpOrder, alt: q('Tờ tiền thanh toán khi mua hàng.', 'Banknote for paying when shopping.') },
          { text: q('Xem hạn, vỏ nguyên, giá tốt.', 'Check date, pack and price.'), svg: kpCheck, alt: q('Gói bánh còn nguyên vẹn.', 'An intact food pack.') },
          { text: q('Ưu tiên mua món đang cần.', 'Buy what you need first.'), svg: kpNeed, alt: q('Tờ danh sách các món cần mua.', 'Shopping list of needed items.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Hà chọn ngay hộp bánh vì vỏ đẹp. Hà quên xem điều gì?', 'Ha picks a biscuit box at once as it is pretty. What did Ha forget?'),
            figure: { svg: figP1, alt: q('Hộp bánh màu hồng trang trí ngôi sao vàng nổi bật.', 'Pink biscuit box decorated with a bright yellow star.') },
            options: [
              { text: q('Hộp bánh to hay nhỏ', 'How big the box is'), svg: optBoxSize, alt: q('Hộp bánh có vạch đo chiều rộng.', 'A biscuit box with a width mark.'), feedback: q('Hộp to hay nhỏ có cho biết bánh còn ăn được không?', 'Does the size of the box tell you if the food is still good?') },
              { text: q('Hạn dùng của bánh', 'The expiry date'), svg: optDatePage, alt: q('Một tờ lịch.', 'A calendar page.'), correct: true, feedback: q('Đúng rồi. Vỏ đẹp không cho biết bánh còn hạn. Lúc nào cũng cần xem hạn dùng.', 'Right. A pretty box does not show the food is in date. Always check.') },
              { text: q('Không quên gì cả', 'Nothing at all'), svg: optPrettyFresh, alt: q('Hộp hồng có hình ngôi sao vàng.', 'Pink box with a yellow star.'), feedback: q('Nhìn vỏ đẹp thì đã biết bánh còn ăn được đến bao giờ chưa?', 'Does a pretty box tell you how long the food stays good?') }
            ],
            explain: q('Không chọn đồ ăn chỉ vì bao bì đẹp mắt; luôn kiểm tra hạn dùng trước khi mua.', 'Never pick food by looks alone; always check the expiry date first.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Đang tháng 5, hộp sữa ghi hết tháng 6 và vỏ nguyên. Uống được không?', 'It is May; the intact milk expires in June. Can you drink it?'),
            figure: { svg: figP2, alt: q('Tờ lịch tháng 5 đặt cạnh hộp sữa nguyên vẹn ghi hết tháng 6.', 'May calendar beside an intact milk carton expiring in June.') },
            options: [
              { text: q('Uống được, còn hạn', 'Yes, it is in date'), svg: optMilkMay, alt: q('Hộp sữa và chữ tháng 5.', 'A milk carton and the word May.'), correct: true, feedback: q('Đúng rồi. Chưa hết tháng 6 và vỏ còn nguyên nên sữa vẫn uống được.', 'Right. June is not over and the carton is intact, so the milk is fine.') },
              { text: q('Không, đã hết hạn rồi', 'No, it has expired'), svg: optMilkCross, alt: q('Hộp sữa bị gạch chéo đỏ.', 'Milk carton with a red cross.'), feedback: q('Tháng 5 đứng trước hay đứng sau tháng 6?', 'Does May come before or after June?') },
              { text: q('Để sang tháng 7 uống', 'Save it until July'), svg: optMilkJuly, alt: q('Hộp sữa và chữ tháng 7.', 'A milk carton and the word July.'), feedback: q('Tháng 7 thì hộp sữa này còn hạn không? Con xem lại chữ trên hình.', 'Will this milk still be in date in July? Check the label again.') }
            ],
            explain: q('Hàng gần tới hạn nhưng chưa qua mốc hạn và còn nguyên vẹn vẫn sử dụng được bình thường.', 'Goods near their date that have not passed it and stay intact are still safe to use.') },
          { id: 'p-market', type: 'mcq', kind: 'connect',
            prompt: q('Đi chợ cùng bà mua táo không ghi giá. Cần làm gì trước khi mua?', 'At a market with Grandma, apples have no price tag. What comes first?'),
            figure: { svg: figP3, alt: q('Bà và bé đứng trước sạp táo ở chợ có cô bán hàng tươi cười.', 'Grandma and child at a market apple stall with a smiling seller.') },
            options: [
              { text: q('Tự lấy táo bỏ vào túi', 'Take apples into your bag'), svg: optTakeBag, alt: q('Quả táo đặt cạnh chiếc túi xách.', 'Apple next to a shopping bag.'), feedback: q('Chưa biết giá và chưa hỏi người bán, tự lấy hàng bỏ túi có lịch sự không?', 'Without knowing the price or asking the seller, is taking apples polite?') },
              { text: q('Đưa tiền trước khi chọn quả', 'Pay before picking apples'), svg: optPayFirst, alt: q('Tờ tiền giấy màu xanh.', 'A green banknote.'), feedback: q('Mình chưa biết táo giá bao nhiêu thì làm sao biết cần trả bao nhiêu tiền nhỉ?', 'If you do not know the price yet, how would you know how much to pay?') },
              { text: q('Hỏi cô bán hàng giá táo', 'Ask the seller the price'), svg: optAskSeller, alt: q('Cô bán hàng và khung lời nói lịch sự.', 'Seller with a polite speech bubble.'), correct: true, feedback: q('Đúng rồi. Ở chợ không niêm yết giá sẵn, mình lịch sự hỏi người bán giá trước khi chọn.', 'Right. At a market without price tags, politely ask the seller the price first.') }
            ],
            explain: q('Ở chợ truyền thống, khi hàng chưa ghi giá sẵn, người mua lịch sự hỏi giá người bán trước khi mua.', 'At a market without printed tags, politely ask the seller the price first.') },
          { id: 'p-need', type: 'mcq', kind: 'connect',
            prompt: q('Con hết bút chì để viết. Con cũng thích xe đồ chơi. Mua gì trước?', 'You have no pencil left to write with. You also like a toy car. What first?'),
            figure: { svg: figP4, alt: q('Bút chì màu vàng bên trái và xe đồ chơi màu đỏ bên phải.', 'Yellow pencil on the left and red toy car on the right.') },
            options: [
              { text: q('Mua xe đồ chơi trước', 'Buy the toy car first'), svg: optToyFirst, alt: q('Chiếc xe đồ chơi màu đỏ.', 'A red toy car.'), feedback: q('Ngày mai đi học, thiếu món nào thì con không viết bài được?', 'Which item do you really need for school lessons tomorrow?') },
              { text: q('Mua bút chì trước', 'Buy the pencil first'), svg: optPencilFirst, alt: q('Chiếc bút chì màu vàng.', 'A yellow pencil.'), correct: true, feedback: q('Đúng rồi. Bút chì là đồ cần cho việc học nên cần ưu tiên trước đồ chỉ thích.', 'Right. A pencil is needed for school, so it comes before an extra toy.') },
              { text: q('Mua món nào đắt tiền nhất', 'Buy whichever costs the most'), svg: optHighPrice, alt: q('Hai tờ tiền xếp chồng lên nhau.', 'Two banknotes stacked together.'), feedback: q('Món đắt tiền hơn có chắc là món mình đang cần dùng hơn không?', 'Does a higher price mean you need that item more?') }
            ],
            explain: q('Khi mua sắm, luôn phân biệt đồ cần thiết và đồ chỉ thích để ưu tiên món cần trước.', 'Separate what you need from what you only want, and buy needs first.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách chọn hàng thông minh khi đi mua sắm cùng người lớn.', 'Use smart shopping choices when shopping with a grown-up.'),
        questions: [
          { id: 'a-checkout', type: 'mcq', kind: 'real-world',
            prompt: q('Ba quyển vở giống nhau: 8 nghìn, 10 nghìn, 15 nghìn đồng. Chọn quyển nào?', 'Three identical notebooks cost 8, 10 and 15 thousand dong. Which to pick?'),
            figure: { svg: figA1, alt: q('Ba quyển vở xanh giống hệt nhau có giá 8 nghìn, 10 nghìn và 15 nghìn đồng.', 'Three identical green notebooks priced at 8, 10 and 15 thousand dong.') },
            options: [
              { text: q('Quyển giá 8 nghìn đồng', 'The 8 thousand dong one'), svg: optBook8, alt: q('Quyển vở xanh ghi giá 8 nghìn.', 'Green notebook labelled 8k.'), correct: true, feedback: q('Đúng rồi. Cả ba quyển giống hệt nhau và đều nguyên vẹn nên chọn quyển 8 nghìn đồng để tiết kiệm.', 'Right. All three are identical and intact, so picking the 8 thousand dong one saves money.') },
              { text: q('Quyển giá 15 nghìn đồng', 'The 15 thousand dong one'), svg: optBook15, alt: q('Quyển vở xanh ghi giá 15 nghìn.', 'Green notebook labelled 15k.'), feedback: q('Ba quyển vở giống hệt nhau. Quyển đắt nhất có tốt hơn hai quyển kia không?', 'All three notebooks are identical. Is the priciest one any better?') },
              { text: q('Quyển giá 10 nghìn đồng', 'The 10 thousand dong one'), svg: optBook10, alt: q('Quyển vở xanh ghi giá 10 nghìn.', 'Green notebook labelled 10k.'), feedback: q('Con so sánh lại cả ba mức giá xem còn quyển nào giống hệt mà rẻ hơn không nhé.', 'Compare all three prices again: is there an identical one for less?') }
            ],
            explain: q('Khi các món hàng có chất lượng giống nhau và đều nguyên vẹn, nên chọn món có giá hợp lý hơn.', 'When identical goods are equally safe and intact, choose the lower price.') },
          { id: 'a-list', type: 'mcq', kind: 'real-world',
            prompt: q('Trước khi cùng bố mẹ đi mua sắm, làm gì để tránh mua thừa?', 'Before shopping with Mum and Dad, what helps avoid buying extra things?'),
            figure: { svg: figA2, alt: q('Bố, mẹ và bé đứng cạnh chiếc túi đi chợ còn trống.', 'Dad, Mum and child beside an empty shopping bag.') },
            options: [
              { text: q('Chọn hết các món đẹp mắt', 'Pick every bright item seen'), svg: optBrightAll, alt: q('Xe đồ chơi và hộp quà màu sắc bắt mắt.', 'Toy car and bright pink box.'), feedback: q('Nếu thấy món gì đẹp cũng lấy thì gia đình có dễ mua nhiều đồ không cần dùng không?', 'If you grab every bright item, might your family buy things you do not need?') },
              { text: q('Chỉ chọn món giá rẻ nhất', 'Only pick the cheapest goods'), svg: optCheapestOnly, alt: q('Một tờ tiền giấy.', 'A single banknote.'), feedback: q('Món rẻ nhưng nhà không cần dùng hoặc đã quá hạn thì có nên mua không?', 'Should you buy a cheap item that is expired or not needed?') },
              { text: q('Ghi sẵn danh sách đồ cần', 'Write a list of needs first'), svg: optListNeeds, alt: q('Tờ giấy ghi sẵn danh sách đồ cần mua.', 'Paper with a prepared list of needed items.'), correct: true, feedback: q('Đúng rồi. Ghi sẵn danh sách cùng bố mẹ giúp nhớ đủ món cần và tránh mua thừa.', 'Right. Making a list with Mum and Dad helps remember needs and avoid waste.') }
            ],
            explain: q('Lập danh sách đồ cần mua trước khi đi cùng người lớn giúp mua sắm gọn gàng và tiết kiệm.', 'Making a shopping list with grown-ups keeps shopping neat and avoids waste.') }
        ],
        mission: q('Cuối tuần này khi đi chợ hoặc siêu thị cùng bố mẹ, con hãy thử đọc hạn dùng trên một hộp sữa hay gói bánh nhé.', 'This weekend when shopping with Mum or Dad, try reading the expiry date on a milk carton or snack pack.')
      },
      review: {
        cards: [
          { id: 'c-goods', front: q('Hàng hoá hằng ngày gồm những nhóm nào?', 'What are examples of everyday goods?'), back: q('Đồ ăn, đồ uống, quần áo và đồ dùng học tập.', 'Food, drinks, clothes and school supplies.'), figure: { svg: kpGoods, alt: q('Hàng hoá dùng hằng ngày.', 'Everyday goods.') } },
          { id: 'c-order', front: q('Trình tự mua bán hàng hoá diễn ra thế nào?', 'What is the order of buying and selling?'), back: q('Chọn hàng, hỏi giá nếu cần, trả tiền rồi mới nhận hàng.', 'Pick goods, ask the price if needed, pay, then take them home.'), figure: { svg: kpOrder, alt: q('Trả tiền khi mua hàng.', 'Paying for goods.') } },
          { id: 'c-check', front: q('Trước khi mua đồ ăn cần kiểm tra ba điều gì?', 'What three things should you check before buying food?'), back: q('Hạn dùng còn hiệu lực, bao bì còn nguyên và giá hợp lý.', 'Valid expiry date, intact packaging and a fair price.'), figure: { svg: kpCheck, alt: q('Kiểm tra hạn dùng và bao bì.', 'Check expiry and packaging.') } },
          { id: 'c-need', front: q('Nên ưu tiên mua món nào trước khi đi mua sắm?', 'Which items should come first when shopping?'), back: q('Ưu tiên món đang cần dùng trước món chỉ thích.', 'Buy what you really need before extra wants.'), figure: { svg: kpNeed, alt: q('Danh sách các món cần mua.', 'List of needed items.') } },
          { id: 'c-near', front: q('Hàng còn hạn nhưng gần tới ngày hết hạn có dùng được không?', 'Are intact goods close to their expiry date still usable?'), back: q('Có, nếu chưa qua mốc hạn và bao bì còn nguyên vẹn.', 'Yes, as long as the date has not passed and the pack is intact.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
