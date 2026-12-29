/* [Gemini] s2-traffic-signs · Biển báo và đi xe an toàn (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Cộng đồng địa phương" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức).
 * Viết cho học sinh 7–8 tuổi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án kèm hình.
 * Chính xác theo biển báo Việt Nam; không dùng biển cấm đi ngược chiều làm ví dụ chung;
 * không nói số hiệu biển, mức phạt, tuổi, tốc độ hay số cấp cứu; không vẽ tai nạn, trẻ luôn đi cùng người lớn.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-traffic-signs/sort'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', RED = '#dc2626', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* Distinct vehicle & safety props */
  function person(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = '#fde68a';
    var helm = o.helmet
      ? '<path d="M-15,-21 A15,15 0 0,1 15,-21 Z" fill="' + o.helmet + '" stroke="#1e293b" stroke-width="1.8"/>' +
        (o.strap ? '<path d="M-11,-17 Q0,-5 11,-17" fill="none" stroke="#1e293b" stroke-width="2.2"/>' : '')
      : '<path d="M-13,-21 A13,13 0 0,1 13,-21 Q0,-27 -13,-21 Z" fill="' + hair + '"/>';
    var vest = o.vest
      ? '<rect x="-15" y="-5" width="30" height="27" rx="7" fill="#f97316" stroke="#9a3412" stroke-width="2"/>' +
        '<line x1="-13" y1="6" x2="13" y2="6" stroke="#fef08a" stroke-width="3.5"/>'
      : '<rect x="-14" y="-5" width="28" height="27" rx="7" fill="' + shirt + '" stroke="#1e293b" stroke-width="1.8"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-8" y="20" width="6.5" height="15" rx="3" fill="#334155"/>' +
      '<rect x="1.5" y="20" width="6.5" height="15" rx="3" fill="#334155"/>' +
      '<path d="M-13,-2 L-21,11 M13,-2 L21,11" stroke="' + shirt + '" stroke-width="5" stroke-linecap="round"/>' +
      vest +
      '<circle cx="0" cy="-19" r="13" fill="' + skin + '" stroke="#1e293b" stroke-width="1.8"/>' +
      helm +
      '<circle cx="-4.5" cy="-19" r="1.8" fill="#1e293b"/><circle cx="4.5" cy="-19" r="1.8" fill="#1e293b"/>' +
      '<path d="M-4,-13 Q0,-10 4,-13" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>' +
      '</g>';
  }

  function helmetIcon(x, y, s, fastened) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-30,6 A30,30 0 0,1 30,6 Z" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' +
      '<rect x="-32" y="4" width="64" height="9" rx="4" fill="#1e293b"/>' +
      (fastened
        ? '<path d="M-18,13 Q0,34 18,13" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><rect x="-6" y="21" width="12" height="8" rx="2" fill="#facc15" stroke="#1e293b" stroke-width="2"/>'
        : '<path d="M-18,13 L-22,30 M18,13 L22,30" fill="none" stroke="#64748b" stroke-width="3.5" stroke-dasharray="4 3" stroke-linecap="round"/>') +
      '</g>';
  }

  function lifeJacket(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-24,-22 L-10,-22 L-6,-10 L6,-10 L10,-22 L24,-22 L28,24 L-28,24 Z" fill="#f97316" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="0" y1="-10" x2="0" y2="24" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="-24" y="-2" width="48" height="7" fill="#fef08a"/>' +
      '<rect x="-12" y="10" width="24" height="7" rx="2" fill="#1e293b"/>' +
      '</g>';
  }

  function motorbike(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="-36" cy="24" r="18" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="-36" cy="24" r="8" fill="#cbd5e1"/>' +
      '<circle cx="38" cy="24" r="18" fill="#334155" stroke="#0f172a" stroke-width="3"/><circle cx="38" cy="24" r="8" fill="#cbd5e1"/>' +
      '<path d="M-40,14 L-12,0 L26,2 L44,16 L36,24 L-36,24 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>' +
      '<rect x="-22" y="-8" width="38" height="10" rx="5" fill="#1e293b"/>' +
      '<path d="M24,2 L32,-22 L42,-22" fill="none" stroke="#334155" stroke-width="4.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function bus(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-66" y="-28" width="132" height="54" rx="10" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>' +
      '<rect x="-56" y="-18" width="30" height="20" rx="3" fill="#e0f2fe"/>' +
      '<rect x="-20" y="-18" width="30" height="20" rx="3" fill="#e0f2fe"/>' +
      '<rect x="16" y="-18" width="40" height="20" rx="3" fill="#e0f2fe"/>' +
      '<rect x="-66" y="8" width="132" height="8" fill="#facc15"/>' +
      '<circle cx="-38" cy="28" r="12" fill="#1e293b"/><circle cx="-38" cy="28" r="5" fill="#cbd5e1"/>' +
      '<circle cx="38" cy="28" r="12" fill="#1e293b"/><circle cx="38" cy="28" r="5" fill="#cbd5e1"/>' +
      '</g>';
  }

  function boat(x, y, s, cls) {
    var sc = s || 1;
    var c = cls ? ' class="' + cls + '"' : '';
    return '<g' + c + ' transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-76,4 L76,4 L54,28 L-54,28 Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="-42" y="-4" width="84" height="8" rx="3" fill="#d97706"/>' +
      '<path d="M-92,34 Q-64,26 -36,34 Q-8,42 20,34 Q48,26 76,34 Q90,38 96,34" fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>' +
      '</g>';
  }

  /** Rider(s) sitting on a motorbike: the bike is drawn over their legs. kid: a child behind the grown-up. */
  function ride(x, y, s, kid, cls) {
    return (kid ? person(x - 17 * s, y - 17 * s, 0.72 * s, { shirt: '#f59e0b', helmet: '#38bdf8', strap: true }) : '') +
      person(x + (kid ? 15 : 4) * s, y - 23 * s, 0.86 * s, { shirt: '#16a34a', helmet: '#ef4444', strap: true }) + motorbike(x, y, s, cls);
  }
  function stopSign(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><rect x="-4" y="0" width="8" height="80" fill="#64748b"/><rect x="-28" y="-46" width="56" height="50" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/>' +
      '<rect x="-19" y="-36" width="38" height="24" rx="4" fill="#ffffff"/><rect x="-15" y="-32" width="30" height="9" fill="#2563eb"/><circle cx="-10" cy="-10" r="4.5" fill="#ffffff"/><circle cx="10" cy="-10" r="4.5" fill="#ffffff"/></g>';
  }
  function pole(x, y1, y2) { return '<rect x="' + (x - 4) + '" y="' + y1 + '" width="8" height="' + (y2 - y1) + '" fill="#64748b"/>'; }
  var ROLL = '<path d="M14 78 H40 M8 96 H36" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>';

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: "Cấm người đi bộ" sign + '?'
  var figHook = card(
    A.signNoPed(200, 104, 2.2, 'obj-sign'), 208);

  // Why Chain 1: 3 common sign groups (shape + colour) + note there are other types too
  var chainShapes = card(
    '<rect x="11" y="16" width="123" height="156" rx="12" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.2"/>' +
    A.signNoBike(73, 74, 0.92) +
    T(73, 140, 'Cấm', 'Prohibit', { size: 22, weight: 800, fill: RED }) +
    '<rect x="138.5" y="16" width="123" height="156" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2.2"/>' +
    A.signChildren(200, 76, 0.92) +
    T(200, 140, 'Nguy hiểm', 'Warning', { size: 22, weight: 800, fill: AMBER }) +
    '<rect x="266" y="16" width="123" height="156" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    A.signCrosswalk(327, 74, 0.9) +
    T(327, 140, 'Chỉ dẫn', 'Guide', { size: 22, weight: 800, fill: BLUE }), 188);

  var chainObey = card(
    '<rect x="12" y="128" width="376" height="44" rx="8" fill="#cbd5e1"/><line x1="34" y1="150" x2="366" y2="150" stroke="#ffffff" stroke-width="4" stroke-dasharray="18 14"/>' +
    pole(80, 80, 130) + A.signCrosswalk(80, 54, 1.1) + person(218, 84, 1.25, { shirt: '#2563eb' }) + person(290, 92, 1.02, { shirt: '#f59e0b' }) +
    T(200, 200, 'Theo biển để an toàn', 'Follow signs safely', { size: 26, weight: 800, fill: GREEN }), 238);

  // Check 1 (w-sign-shape): "Người đi bộ sang ngang" guide sign + '?'
  var figCheckShape = card(
    A.signCrosswalk(200, 104, 2.2, 'obj-sign'), 208);

  // Why Chain 2: Safe travel on motorbike, bus, boat (2 items)
  var chainMotorbike = card(
    '<rect x="12" y="172" width="376" height="16" rx="6" fill="#cbd5e1"/>' + ride(128, 116, 1.35, true) + helmetIcon(314, 60, 1.35, true) +
    T(314, 132, 'Cài quai mũ', 'Fasten strap', { size: 24, weight: 800, fill: BLUE }), 200);

  var chainBusBoat = card(
    '<rect x="16" y="16" width="176" height="156" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.2"/>' +
    bus(104, 78, 0.85) +
    T(104, 140, 'Chờ dừng hẳn', 'Wait to stop', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="208" y="16" width="176" height="156" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2.2"/>' +
    lifeJacket(296, 74, 1.1) +
    T(296, 140, 'Mặc áo phao', 'Life jacket', { size: 22, weight: 800, fill: ORANGE }), 188);

  // Check 2 (w-why-obey): Quiet road with warning sign + adult & child on pavement
  var figCheckObey = card(
    '<rect x="12" y="136" width="376" height="46" rx="8" fill="#cbd5e1"/><line x1="34" y1="159" x2="366" y2="159" stroke="#ffffff" stroke-width="4" stroke-dasharray="18 14"/>' +
    pole(94, 84, 138) + A.signChildren(94, 58, 1.2, 'obj-sign') + person(238, 90, 1.3, { shirt: '#16a34a' }) + person(316, 99, 1.05, { shirt: '#f59e0b' }), 194);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + A.signNoPed(104, 72, 0.92) + T(104, 148, 'Tròn đỏ: cấm', 'Red circle: no', { size: 22, weight: 800, fill: RED });
    s += b(206, 14) + A.signChildren(296, 74, 0.92) + T(296, 148, 'Tam giác: báo', 'Triangle: warn', { size: 22, weight: 800, fill: AMBER });
    s += b(14, 204) + A.signCrosswalk(104, 262, 0.9) + T(104, 338, 'Vuông: chỉ dẫn', 'Square: guide', { size: 22, weight: 800, fill: BLUE });
    s += b(206, 204) + helmetIcon(262, 266, 0.74, true) + lifeJacket(332, 266, 0.82) + T(296, 338, 'Đi xe an toàn', 'Travel safely', { size: 22, weight: 800, fill: GREEN });
    return card(s, 396);
  })();

  var kpProhibit = card(A.signNoPed(98, 96, 1.25) + T(286, 86, 'Tròn viền đỏ', 'Red circle:', { size: 26, weight: 800, fill: RED }) + T(286, 140, 'biển báo cấm', 'prohibition', { size: 26, weight: 800, fill: INK }), 190);
  var kpWarn = card(A.signChildren(98, 98, 1.25) + T(286, 86, 'Tam giác vàng', 'Yellow triangle:', { size: 26, weight: 800, fill: AMBER }) + T(286, 140, 'báo nguy hiểm', 'warning sign', { size: 26, weight: 800, fill: INK }), 190);
  var kpGuide = card(A.signCrosswalk(98, 96, 1.2) + T(286, 86, 'Vuông xanh', 'Blue square:', { size: 26, weight: 800, fill: BLUE }) + T(286, 140, 'biển chỉ dẫn', 'guide sign', { size: 26, weight: 800, fill: INK }), 190);
  var kpSafe = card(helmetIcon(74, 96, 0.85, true) + lifeJacket(150, 96, 0.95) + T(296, 86, 'Mũ, áo phao', 'Helmet, vest,', { size: 26, weight: 800, fill: GREEN }) + T(296, 140, 'chờ xe dừng', 'wait to stop', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): "Trẻ em" yellow triangle sign + '?'
  var figP1 = card(
    A.signChildren(200, 104, 2.2, 'obj-sign'), 208);

  // Practice 2 (what-if): Unfamiliar round red-border white-fill sign with '?' inside
  var figP2 = card(
    A.signUnknownProhibit(200, 104, 2.2, 'obj-sign'), 208);

  // Practice 3 (connect): Motorbike + Dad with helmet + child behind + '?'
  var figP3 = card(
    '<rect x="12" y="172" width="376" height="16" rx="6" fill="#cbd5e1"/>' + ride(136, 116, 1.35, false, 'obj-vehicle') + person(310, 128, 1.25, { shirt: '#f59e0b' }), 200);

  // Practice 4 (connect): Bus slowing near stop + '?'
  var figP4 = card(
    '<rect x="12" y="160" width="376" height="22" rx="6" fill="#cbd5e1"/>' + ROLL + bus(150, 104, 1.4, 'obj-vehicle') + stopSign(336, 80, 1), 194);

  // Apply 1 (real-world): River boat at pier with life jacket + '?'
  var figA1 = card(
    '<rect x="8" y="124" width="150" height="14" rx="3" fill="#a16207" stroke="#713f12" stroke-width="2.5"/><path d="M34 138 V178 M132 138 V178" stroke="#713f12" stroke-width="9"/>' +
    person(52, 80, 1.25, { shirt: '#9333ea', hair: '#94a3b8' }) + person(118, 90, 0.98, { shirt: '#16a34a' }) + boat(278, 130, 1.15, 'obj-vehicle'), 190);

  // Apply 2 (real-world): "Bệnh viện" blue rectangle sign with red cross on white + '?'
  var figA2 = card(
    A.signHospital(200, 104, 2.2, 'obj-sign'), 208);

  /* ---------- Option Pictures (160 x 120, large icons ~half the card) ---------- */
  var optCircleProhibit = pic('<circle cx="80" cy="60" r="36" fill="#ffffff" stroke="#dc2626" stroke-width="8"/><line x1="56" y1="36" x2="104" y2="84" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/>');
  var optTriangleWarn = pic('<polygon points="80,22 120,92 40,92" fill="#facc15" stroke="#dc2626" stroke-width="7" stroke-linejoin="round"/>');
  var optSquareGuide = pic('<rect x="44" y="24" width="72" height="72" rx="8" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/>');

  var optNoWalk = pic(A.signNoPed(80, 60, 1.05));
  var optWalkOk = pic(A.signCrosswalk(80, 60, 1.0));
  var optKidsAhead = pic(A.signChildren(80, 62, 1.05));

  var optPretty = pic([0, 60, 120, 180, 240, 300].map(function (d) { var a = d * Math.PI / 180; return '<circle cx="' + (80 + 22 * Math.cos(a)).toFixed(1) + '" cy="' + (60 + 22 * Math.sin(a)).toFixed(1) + '" r="15" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>'; }).join('') + '<circle cx="80" cy="60" r="13" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>');
  var optSafeAll = pic(person(58, 64, 0.85, { shirt: '#16a34a' }) + person(106, 72, 0.7, { shirt: '#f59e0b' }));
  var optBusyOnly = pic(bus(66, 36, 0.62) + bus(94, 86, 0.62));

  var optNoHelmet = pic(person(80, 64, 0.94, { shirt: '#f59e0b' }));
  var optFastenedHelmet = pic(helmetIcon(80, 56, 1.25, true));
  var optLooseHelmet = pic(helmetIcon(80, 56, 1.25, false));

  var optBusStopped = pic(bus(62, 72, 0.74) + stopSign(134, 46, 0.62));
  var optBusMoving = pic(bus(88, 62, 0.72) + '<line x1="16" y1="54" x2="34" y2="54" stroke="#64748b" stroke-width="4" stroke-linecap="round"/><line x1="12" y1="68" x2="30" y2="68" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>');
  var optBusSign = pic(stopSign(80, 58, 0.95).replace('height="80"', 'height="56"'));

  var optBoatStand = pic(boat(80, 74, 0.78) + person(80, 44, 0.62, { shirt: '#2563eb' }));
  var optBoatWater = pic('<path d="M44 14 L74 58" stroke="#16a34a" stroke-width="16" stroke-linecap="round"/><path d="M68 50 L80 70" stroke="#fde68a" stroke-width="13" stroke-linecap="round"/><circle cx="82" cy="73" r="10" fill="#fde68a" stroke="#1e293b" stroke-width="2"/><path d="M22,80 Q50,66 80,80 Q110,94 138,80" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/><path d="M22,98 Q50,84 80,98 Q110,112 138,98" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>');
  var optBoatVest = pic(lifeJacket(80, 60, 1.35));

  var optHospitalIcon = pic('<rect x="34" y="34" width="92" height="70" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="3"/><rect x="26" y="22" width="108" height="14" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3"/><rect x="73" y="42" width="14" height="34" fill="#dc2626"/><rect x="63" y="52" width="34" height="14" fill="#dc2626"/><rect x="70" y="82" width="20" height="22" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/><rect x="42" y="50" width="14" height="14" fill="#93c5fd"/><rect x="104" y="50" width="14" height="14" fill="#93c5fd"/><rect x="42" y="78" width="14" height="14" fill="#93c5fd"/><rect x="104" y="78" width="14" height="14" fill="#93c5fd"/>');
  var optSlippery = pic(A.signWinding(80, 64, 1.05, true));

  var lesson = {
    id: 's2-traffic-signs',
    version: 1,
    minutes: 15,
    summary: q('Nhận biết ba nhóm biển báo quen thuộc qua hình dạng, màu sắc và giữ an toàn khi đi xe máy, xe buýt, đò.', 'Spot three common sign types by shape and colour, and stay safe on motorbikes, buses and boats.'),
    terms: [
      { vi: 'biển báo cấm', en: 'prohibition sign', note: q('Thường hình tròn, viền đỏ, nền trắng, báo điều không được làm.', 'Usually a white circle with a red border showing what is not allowed.') },
      { vi: 'biển báo nguy hiểm', en: 'warning sign', note: q('Hình tam giác vàng, viền đỏ, báo trước chỗ cần chú ý cẩn thận.', 'A yellow triangle with a red border warning of hazards ahead.') },
      { vi: 'biển chỉ dẫn', en: 'guide sign', note: q('Hình vuông hoặc chữ nhật nền xanh dương, giúp chỉ lối đi và địa điểm.', 'A blue square or rectangle showing helpful places or crossings.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Các loại biển báo giao thông lớp 2', 'Road signs and travel safety Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 2 biển báo giao thông an toàn khi đi xe') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Biển báo và đi xe an toàn (tiếng Anh)', 'Road signs and safe travel for kids'), url: searchUrl('road signs and travel safety for kids grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('Hai mẹ con gặp biển tròn, viền đỏ, có người bị gạch chéo.', 'Mum and child spot a round red-bordered sign with a crossed-out walker.'),
        figure: { svg: figHook, alt: q('Biển báo hình tròn nền trắng viền đỏ có hình người đi bộ bị gạch chéo đỏ.', 'Round white sign with red border, black walking figure and red diagonal slash.') },
        prompt: q('Biển báo này nhắc hai mẹ con điều gì?', 'What does this road sign tell them?'),
        options: [
          { text: q('Không được đi vào đây', 'Do not walk here'), svg: optNoWalk, alt: q('Biển cấm người đi bộ.', 'No pedestrians sign.') },
          { text: q('Được phép đi qua đây', 'Allowed to walk here'), svg: optWalkOk, alt: q('Biển chỉ dẫn người đi bộ sang ngang.', 'Pedestrian crossing guide sign.') },
          { text: q('Chỗ này sắp có trẻ em', 'Children are up ahead'), svg: optKidsAhead, alt: q('Biển báo nguy hiểm trẻ em.', 'Children warning sign.') }
        ],
        answer: 0,
        reveal: q('Hình tròn viền đỏ gạch chéo là biển báo cấm. Biển này báo cấm người đi bộ vào.', 'A red-bordered circle with a slash is a prohibition sign. It means no walking here.')
      },
      explore: {
        intro: q('Con tập phân loại biển báo theo hình dạng và màu sắc, rồi đoán biển lạ nhé.', 'Practise sorting road signs by shape and colour, then predict an unfamiliar sign.'),
        widget: 's2-traffic-signs/sort',
        tasks: [
          { id: 'sort-signs', text: q('Phân loại đủ 4 biển báo vào đúng nhóm Cấm, Nguy hiểm hay Chỉ dẫn.', 'Sort all 4 signs into Prohibition, Warning or Guide.'), auto: true },
          { id: 'predict-unknown', text: q('Mục Đoán trước: đoán loại biển lạ rồi bấm Mở biển.', 'Predict tab: guess the hidden sign\'s type, then tap Reveal sign.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhận biết ba nhóm biển quen thuộc', 'Spotting three common sign types'), items: [
            { text: q('Nhìn hình dạng và màu để biết loại biển.', 'Shape and colour show three common sign kinds.'), svg: chainShapes, alt: q('Ba ô biển báo: biển cấm hình tròn, biển nguy hiểm tam giác vàng, biển chỉ dẫn nền xanh.', 'Three sign groups: red circle prohibition, yellow triangle warning, blue guide.') },
            { text: q('Còn loại biển khác nữa. Luôn làm theo biển nhé.', 'Other sign kinds exist too; follow signs safely.'), svg: chainObey, alt: q('Người lớn và bé đi bộ cạnh biển chỉ dẫn trên đường an toàn.', 'Grown-up and child walking safely beside a guide sign.') }
          ] },
          { type: 'check', question: {
            id: 'w-sign-shape', type: 'mcq',
            prompt: q('Biển hình vuông xanh dương có hình người đi bộ thuộc loại nào?', 'Which type is the blue square sign with a walker?'),
            figure: { svg: figCheckShape, alt: q('Biển hình vuông xanh dương có tam giác trắng và hình người đi bộ.', 'Blue square sign with white triangle and black walker.') },
            options: [
              { text: q('Biển báo cấm', 'Prohibition sign'), svg: optCircleProhibit, alt: q('Hình tròn viền đỏ gạch chéo.', 'Red-bordered circle with slash.'), feedback: q('Biển báo cấm có hình tròn viền đỏ hay hình vuông xanh dương nhỉ?', 'Is a prohibition sign a red circle or a blue square?') },
              { text: q('Biển báo nguy hiểm', 'Warning sign'), svg: optTriangleWarn, alt: q('Hình tam giác vàng viền đỏ.', 'Yellow triangle with red border.'), feedback: q('Con nhìn xem biển trên tranh là hình tam giác vàng hay hình vuông xanh dương?', 'Look at the sign: is it a yellow triangle or a blue square?') },
              { text: q('Biển chỉ dẫn', 'Guide sign'), svg: optSquareGuide, alt: q('Hình vuông xanh dương.', 'Blue square sign.'), correct: true, feedback: q('Đúng rồi. Hình vuông nền xanh dương là biển chỉ dẫn chỗ người đi bộ sang ngang.', 'Right. A blue square is a guide sign showing a pedestrian crossing.') }
            ],
            explain: q('Biển hình vuông hoặc chữ nhật nền xanh dương là biển chỉ dẫn lối đi và địa điểm.', 'Blue square or rectangular signs are guide signs for crossings and places.')
          } },
          { type: 'callout', kind: 'myth', text: q('Có bạn thấy hình người trên biển là tưởng được đi vào. Phải nhìn hình dạng, màu và gạch chéo đỏ trước.', 'Some think any sign with a person means you can walk there. Always check the shape, colour and red slash first.') },
          { type: 'chain', title: q('Đi xe máy, xe buýt, đò an toàn', 'Travelling safely by motorbike, bus or boat'), items: [
            { text: q('Ngồi sau xe máy luôn đội mũ bảo hiểm.', 'Always wear a safety helmet on a motorbike.'), svg: chainMotorbike, alt: q('Người lớn và bé đi xe máy đội mũ bảo hiểm cài quai chắc chắn.', 'Riding a motorbike with a fastened helmet.') },
            { text: q('Xe buýt chờ dừng; đi đò mặc áo phao.', 'Wait for buses to stop; wear a life jacket.'), svg: chainBusBoat, alt: q('Xe buýt dừng hẳn tại trạm và áo phao khi đi đò.', 'Bus stopped fully and orange life jacket for boats.') }
          ] },
          { type: 'check', question: {
            id: 'w-why-obey', type: 'mcq',
            prompt: q('Đường vắng xe rồi, vì sao vẫn cần làm theo biển báo?', 'The road is quiet. Why should everyone still follow signs?'),
            figure: { svg: figCheckObey, alt: q('Con đường vắng có biển báo trẻ em cùng người lớn và bé đứng trên vỉa hè.', 'Quiet road with a children warning sign and grown-up with child on the pavement.') },
            options: [
              { text: q('Vì biển báo vẽ rất đẹp', 'Because signs look pretty'), svg: optPretty, alt: q('Bông hoa nhiều màu sắc.', 'A colourful flower.'), feedback: q('Biển báo dựng bên đường có phải chỉ để trang trí cho đẹp không?', 'Are road signs put up just for decoration?') },
              { text: q('Để ai cũng đi an toàn', 'So everyone stays safe'), svg: optSafeAll, alt: q('Người lớn và bé đi cùng nhau an toàn.', 'Grown-up and child safely together.'), correct: true, feedback: q('Đúng rồi. Xe có thể xuất hiện bất ngờ, nên luôn theo biển báo để ai cũng an toàn.', 'Right. Vehicles can appear suddenly, so always following signs keeps everyone safe.') },
              { text: q('Chỉ cần theo lúc đông xe', 'Only when roads are busy'), svg: optBusyOnly, alt: q('Hai chiếc xe buýt trên đường.', 'Two buses on the road.'), feedback: q('Khi đường đang vắng, có chắc chắn sẽ không có xe nào chạy tới không?', 'On a quiet road, can you be sure no vehicle will come around the bend?') }
            ],
            explain: q('Dù đường đông hay vắng, tuân theo biển báo luôn giúp mọi người đi lại an toàn.', 'Whether a road is busy or quiet, following signs keeps everyone safe.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: tròn viền đỏ là biển cấm, tam giác vàng là nguy hiểm, nền xanh là chỉ dẫn, đi xe an toàn với mũ và áo phao.', 'Four boxes: red circle prohibition, yellow triangle warning, blue guide, safe travel with helmet and life jacket.') },
        keyPoints: [
          { text: q('Tròn viền đỏ: biển cấm.', 'Red circle: prohibition sign.'), svg: kpProhibit, alt: q('Biển báo cấm hình tròn viền đỏ.', 'Round red-bordered prohibition sign.') },
          { text: q('Tam giác vàng: báo nguy hiểm.', 'Yellow triangle: warning sign.'), svg: kpWarn, alt: q('Biển báo nguy hiểm tam giác vàng.', 'Yellow triangle warning sign.') },
          { text: q('Vuông xanh dương: chỉ dẫn.', 'Blue square: guide sign.'), svg: kpGuide, alt: q('Biển chỉ dẫn nền xanh dương.', 'Blue guide sign.') },
          { text: q('Đội mũ, mặc áo phao.', 'Wear helmet and life jacket.'), svg: kpSafe, alt: q('Mũ bảo hiểm cài quai và áo phao.', 'Fastened helmet and life jacket.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam bảo đây là biển cấm. Nam nói đúng không?', 'Nam says this is a prohibition sign. Is that right?'),
            figure: { svg: figP1, alt: q('Biển báo hình tam giác vàng viền đỏ có hình hai trẻ em màu đen.', 'Yellow triangle sign with red border and two black children silhouettes.') },
            options: [
              { text: q('Đúng, vì có viền đỏ', 'Yes, it has a red border'), svg: optCircleProhibit, alt: q('Hình tròn viền đỏ.', 'Red-bordered circle.'), feedback: q('Cả biển cấm và biển nguy hiểm đều có viền đỏ. Con nhìn thêm hình dạng và màu nền nhé.', 'Both prohibition and warning signs have red borders. Check the shape and fill colour too.') },
              { text: q('Sai, đó là biển chỉ dẫn', 'No, it is a guide sign'), svg: optSquareGuide, alt: q('Hình vuông xanh dương.', 'Blue square.'), feedback: q('Biển chỉ dẫn có hình gì, màu gì? Biển này có giống vậy không?', 'What shape and colour is a guide sign? Does this one match?') },
              { text: q('Sai, đó là biển nguy hiểm', 'No, it is a warning sign'), svg: optTriangleWarn, alt: q('Hình tam giác vàng viền đỏ.', 'Yellow triangle with red border.'), correct: true, feedback: q('Đúng rồi. Tam giác vàng viền đỏ là biển báo nguy hiểm, nhắc sắp tới chỗ có trẻ em.', 'Right. A yellow triangle with a red border is a warning sign for children ahead.') }
            ],
            explain: q('Biển hình tam giác vàng viền đỏ là biển báo nguy hiểm, không phải biển cấm.', 'A yellow triangle with a red border is a warning sign, not a prohibition sign.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Con gặp biển lạ: tròn, viền đỏ, nền trắng. Đó là loại nào?', 'You see a new round white sign with a red border. Which kind?'),
            figure: { svg: figP2, alt: q('Biển hình tròn nền trắng viền đỏ có dấu hỏi ở giữa.', 'Round white sign with red border and a question mark inside.') },
            options: [
              { text: q('Biển báo cấm', 'Prohibition'), svg: optCircleProhibit, alt: q('Hình tròn viền đỏ nền trắng.', 'White circle with red border.'), correct: true, feedback: q('Đúng rồi. Dù chưa quen hình bên trong, tròn viền đỏ nền trắng giúp ta nhận ra biển báo cấm.', 'Right. Even if the picture is new, a white circle with a red border signals prohibition.') },
              { text: q('Biển báo nguy hiểm', 'Warning sign'), svg: optTriangleWarn, alt: q('Hình tam giác vàng viền đỏ.', 'Yellow triangle with red border.'), feedback: q('Biển báo nguy hiểm có hình tam giác nền vàng. Biển trên tranh có hình gì?', 'Warning signs are yellow triangles. What shape is the sign shown?') },
              { text: q('Biển chỉ dẫn', 'Guide sign'), svg: optSquareGuide, alt: q('Hình vuông nền xanh dương.', 'Blue square.'), feedback: q('Biển chỉ dẫn là hình vuông xanh dương. Biển trên tranh hình gì, màu gì?', 'Guide signs are blue squares. What shape and colour is this sign?') }
            ],
            explain: q('Nhờ hình tròn, viền đỏ, nền trắng, con nhận ra ngay đó là biển báo cấm.', 'The round shape, red border and white fill tell you it is a prohibition sign.') },
          { id: 'p-motorbike', type: 'mcq', kind: 'connect',
            prompt: q('Bố chở bé đi xe máy đoạn đường gần. Bé cần làm gì?', 'Dad takes a child a short way by motorbike. What should the child do?'),
            figure: { svg: figP3, alt: q('Bố đội mũ bảo hiểm ngồi trên xe máy, bé đứng phía sau chuẩn bị lên xe.', 'Dad wearing a helmet on a motorbike with a child ready to ride behind.') },
            options: [
              { text: q('Đi gần nên không đội mũ', 'Skip helmet nearby'), svg: optNoHelmet, alt: q('Bạn nhỏ không đội mũ bảo hiểm.', 'Child without a helmet.'), feedback: q('Đi gần hay đi xa đều cần bảo vệ đầu. Ngồi xe máy có nên bỏ qua mũ bảo hiểm không?', 'Your head needs protection on short and long rides alike. Should you skip a helmet?') },
              { text: q('Cài quai mũ, bám chắc bố', 'Buckle helmet, hold Dad'), svg: optFastenedHelmet, alt: q('Mũ bảo hiểm đỏ đã cài quai chắc chắn.', 'Red helmet with strap fastened.'), correct: true, feedback: q('Đúng rồi. Dù đi gần, bé vẫn đội mũ bảo hiểm, cài quai, ngồi sau bố và bám chắc.', 'Right. Even on short rides, wear a helmet with the strap done up and hold on tight.') },
              { text: q('Đội mũ nhưng để quai lỏng', 'Loose strap is fine'), svg: optLooseHelmet, alt: q('Mũ bảo hiểm chưa cài quai.', 'Helmet with loose unfastened strap.'), feedback: q('Nếu không cài quai mũ, khi xe chạy gió thổi hoặc phanh gấp thì mũ có dễ rơi không?', 'Without the strap fastened, could the helmet slip off while riding?') }
            ],
            explain: q('Khi ngồi xe máy, luôn đội mũ bảo hiểm cài quai đúng cách, ngồi sau người lớn và bám chắc.', 'On a motorbike, always wear a strapped helmet, sit behind the grown-up and hold tight.') },
          { id: 'p-bus', type: 'mcq', kind: 'connect',
            prompt: q('Xe buýt sắp tới trạm nhưng vẫn đang chạy chậm. Khi nào nên đứng dậy?', 'The bus is slowing near the stop. When should you stand up?'),
            figure: { svg: figP4, alt: q('Chiếc xe buýt màu xanh đang chạy tới gần biển trạm dừng.', 'Blue bus approaching a bus stop sign.') },
            options: [
              { text: q('Khi xe đã dừng hẳn', 'Once it stops fully'), svg: optBusStopped, alt: q('Xe buýt đã dừng hẳn tại trạm.', 'Bus fully stopped at the stop.'), correct: true, feedback: q('Đúng rồi. Chờ xe buýt dừng hẳn rồi mới đứng dậy bước xuống cùng người lớn.', 'Right. Wait until the bus has completely stopped before standing up to get off.') },
              { text: q('Khi xe chạy chậm lại', 'As it slows down'), svg: optBusMoving, alt: q('Xe buýt vẫn còn đang lăn bánh.', 'Bus still rolling forward.'), feedback: q('Xe vẫn đang lăn bánh có thể phanh lại làm mình mất thăng bằng. Nên chờ lúc nào?', 'A rolling bus can brake suddenly and make you lose balance. When is it safest?') },
              { text: q('Ngay khi thấy biển trạm', 'When the stop appears'), svg: optBusSign, alt: q('Biển báo trạm xe buýt.', 'Bus stop sign.'), feedback: q('Thấy biển trạm nhưng xe vẫn đang chạy. Con ngồi yên tới khi nào thì an toàn nhất?', 'The bus is still moving when you spot the sign. When is it safe to stand?') }
            ],
            explain: q('Đi xe buýt phải ngồi yên, chỉ đứng dậy lên xuống khi xe đã dừng hẳn.', 'On a bus, stay seated and only stand up to board or get off once it stops completely.') }
        ]
      },
      apply: {
        intro: q('Áp dụng kiến thức biển báo và đi lại an toàn mỗi ngày cùng người lớn.', 'Use road signs and travel safety habits every day with a grown-up.'),
        questions: [
          { id: 'a-boat', type: 'mcq', kind: 'real-world',
            prompt: q('Hai bà cháu sắp lên đò qua sông. Làm thế nào cho an toàn?', 'Grandma and child are boarding a river boat. How do they stay safe?'),
            figure: { svg: figA1, alt: q('Bà và cháu đứng trên bến, cạnh chiếc đò gỗ trên mặt nước.', 'Grandma and child on a pier beside a wooden boat.') },
            options: [
              { text: q('Đứng lên ngắm cảnh', 'Stand up to look round'), svg: optBoatStand, alt: q('Bạn nhỏ đứng trên chiếc đò.', 'Child standing on the boat.'), feedback: q('Đò nổi trên mặt nước dễ chòng chành. Đứng lên trên đò có dễ bị ngã không?', 'A boat rocks on the water. Could standing up make you lose your balance?') },
              { text: q('Thò tay nghịch nước', 'Dip hands in the water'), svg: optBoatWater, alt: q('Bàn tay thò xuống mặt nước.', 'A hand reaching into the water.'), feedback: q('Nghiêng người ra mạn đò nghịch nước có thể làm đò chao nghiêng. Cần ngồi thế nào?', 'Leaning over the side can tip the boat. How should you sit instead?') },
              { text: q('Mặc áo phao và ngồi yên', 'Wear life jacket, sit'), svg: optBoatVest, alt: q('Chiếc áo phao màu cam có đai cài.', 'Orange life jacket with buckle.'), correct: true, feedback: q('Đúng rồi. Đi thuyền, đò luôn mặc áo phao cài khóa và ngồi yên cạnh người lớn.', 'Right. Always wear a buckled life jacket and sit still beside a grown-up on a boat.') }
            ],
            explain: q('Khi đi thuyền, đò qua sông, luôn mặc áo phao và ngồi yên trên ghế.', 'On a boat or ferry, always wear a life jacket and stay seated.') },
          { id: 'a-hospital', type: 'mcq', kind: 'real-world',
            prompt: q('Biển chữ nhật xanh dương có chữ thập đỏ. Biển này cho biết gì?', 'You see a blue rectangle sign with a red cross. What does it show?'),
            figure: { svg: figA2, alt: q('Biển chữ nhật màu xanh dương, bên trong có ô vuông trắng mang chữ thập đỏ.', 'Blue rectangular sign with a red cross on a white square inside.') },
            options: [
              { text: q('Cấm xe đi vào đây', 'No vehicles allowed here'), svg: optCircleProhibit, alt: q('Hình tròn viền đỏ gạch chéo.', 'Red-bordered circle with slash.'), feedback: q('Biển trên tranh là hình chữ nhật xanh dương hay hình tròn viền đỏ nhỉ?', 'Is the sign shown a blue rectangle or a red-bordered circle?') },
              { text: q('Chỉ dẫn gần có bệnh viện', 'Shows a hospital nearby'), svg: optHospitalIcon, alt: q('Toà nhà bệnh viện có chữ thập đỏ.', 'A hospital building with a red cross.'), correct: true, feedback: q('Đúng rồi. Biển chữ nhật xanh dương có chữ thập đỏ chỉ dẫn gần đó có bệnh viện.', 'Right. A blue rectangle with a red cross guides people to a nearby hospital.') },
              { text: q('Báo đường phía trước ngoằn ngoèo', 'Warns of a winding road'), svg: optSlippery, alt: q('Biển tam giác vàng đường ngoằn ngoèo.', 'Yellow triangle winding road sign.'), feedback: q('Biển báo nguy hiểm trên đường có hình tam giác màu gì nhỉ?', 'What shape and colour are road warning signs?') }
            ],
            explain: q('Biển chữ nhật xanh dương có chữ thập đỏ trên nền trắng là biển chỉ dẫn bệnh viện.', 'A blue rectangular sign with a red cross on white is the hospital guide sign.') }
        ],
        mission: q('Lần tới đi ra ngoài cùng người lớn, con thử tìm một biển báo trên đường và đoán xem nó thuộc nhóm nào nhé.', 'Next time you go out with a grown-up, spot a road sign and guess which type it is.')
      },
      review: {
        cards: [
          { id: 'c-prohibit', front: q('Biển báo cấm thường có hình dạng và màu gì?', 'What shape and colour is a prohibition sign usually?'), back: q('Hình tròn, viền đỏ, nền trắng.', 'A white circle with a red border.'), figure: { svg: kpProhibit, alt: q('Biển báo cấm.', 'Prohibition sign.') } },
          { id: 'c-warning', front: q('Biển báo nguy hiểm có hình dạng và màu gì?', 'What shape and colour is a warning sign?'), back: q('Hình tam giác, viền đỏ, nền vàng.', 'A yellow triangle with a red border.'), figure: { svg: kpWarn, alt: q('Biển báo nguy hiểm.', 'Warning sign.') } },
          { id: 'c-guide', front: q('Biển chỉ dẫn có hình dạng và màu gì?', 'What shape and colour is a guide sign?'), back: q('Hình vuông hoặc chữ nhật, nền xanh dương.', 'A blue square or rectangle.'), figure: { svg: kpGuide, alt: q('Biển chỉ dẫn.', 'Guide sign.') } },
          { id: 'c-motorbike', front: q('Ngồi xe máy cùng người lớn cần làm gì?', 'What should you do when riding a motorbike with a grown-up?'), back: q('Đội mũ bảo hiểm, cài quai, ngồi sau và bám chắc.', 'Wear a strapped helmet, sit behind and hold on tight.'), figure: { svg: kpSafe, alt: q('Mũ bảo hiểm và áo phao.', 'Helmet and life jacket.') } },
          { id: 'c-bus-boat', front: q('Đi xe buýt và đi đò cần nhớ điều gì?', 'What should you remember on a bus and on a boat?'), back: q('Xe buýt chờ dừng hẳn mới xuống; đi đò mặc áo phao, ngồi yên.', 'Wait for the bus to stop fully; wear a life jacket and sit still on boats.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
