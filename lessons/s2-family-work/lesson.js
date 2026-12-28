/* [Gemini] s2-family-work · Gia đình nhiều thế hệ và công việc của người lớn (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Gia đình" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức).
 * Viết cho học sinh 7–8 tuổi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án kèm hình.
 * Tôn trọng mọi kiểu gia đình, không gắn nghề với giới tính, không so sánh lương hay giàu nghèo,
 * không nhắc họ nội/họ ngoại hay cô dì chú bác (lớp 3).
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-family-work/tree'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* Reusable small props */
  function broom(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<line x1="-14" y1="-26" x2="10" y2="12" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
      '<polygon points="4,10 22,2 28,24 2,28" fill="#eab308" stroke="#a16207" stroke-width="2.2"/>' +
      '</g>';
  }
  function wateringCan(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-18" y="-8" width="32" height="24" rx="5" fill="#38bdf8" stroke="#0369a1" stroke-width="2.4"/>' +
      '<path d="M14,2 L30,-10 L34,-4 L14,10 Z" fill="#0284c7"/>' +
      '<path d="M-18,-2 Q-28,-2 -28,8 Q-28,16 -18,14" fill="none" stroke="#0369a1" stroke-width="3.5"/>' +
      '</g>';
  }
  function wrench(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-24" y="-5" width="38" height="10" rx="4" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<circle cx="18" cy="0" r="11" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<rect x="16" y="-5" width="12" height="10" fill="#f8fafc"/>' +
      '</g>';
  }
  function openBook(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-28,-14 Q-14,-20 0,-12 Q14,-20 28,-14 L28,14 Q14,8 0,16 Q-14,8 -28,14 Z" fill="#ffffff" stroke="#2563eb" stroke-width="2.6"/>' +
      '<line x1="0" y1="-12" x2="0" y2="16" stroke="#2563eb" stroke-width="2"/>' +
      '</g>';
  }
  function heart(x, y, s, fill) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M0,18 C-26,2 -24,-20 -10,-20 C-3,-20 0,-13 0,-10 C0,-13 3,-20 10,-20 C24,-20 26,2 0,18 Z" fill="' + (fill || '#ef4444') + '" stroke="#991b1b" stroke-width="2"/>' +
      '</g>';
  }
  function house(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<polygon points="-44,0 0,-36 44,0" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>' +
      '<rect x="-34" y="0" width="68" height="44" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>' +
      '<rect x="-10" y="18" width="20" height="26" rx="3" fill="#92400e"/>' +
      '</g>';
  }
  function miniRows(n, x, y) {
    var s = '';
    var cols = ['#0d9488', '#2563eb', '#f59e0b', '#9333ea'];
    var h = n === 4 ? 14 : 18;
    var gap = n === 4 ? 5 : 7;
    var totalH = n * h + (n - 1) * gap;
    var startY = y - totalH / 2;
    for (var i = 0; i < n; i++) {
      s += '<rect x="' + (x - 42) + '" y="' + (startY + i * (h + gap)) + '" width="84" height="' + h + '" rx="6" fill="' + cols[i % 4] + '"/>';
    }
    return s;
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: Lan's family: 4 people in 2 rows (Dad, Mum; Brother, Sister)
  var figHook = card(
    '<rect x="24" y="18" width="352" height="86" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    A.person(136, 66, 0.88, { cls: 'obj-person', shirt: '#2563eb', hair: '#1e293b' }) +
    A.person(264, 66, 0.88, { cls: 'obj-person', shirt: '#ea580c', hair: '#1e293b', longHair: true }) +
    '<rect x="24" y="114" width="352" height="86" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2.2"/>' +
    A.person(136, 162, 0.74, { cls: 'obj-person', shirt: '#f59e0b', hair: '#1e293b' }) +
    A.person(264, 162, 0.74, { cls: 'obj-person', shirt: '#16a34a', hair: '#1e293b', pigtails: true }), 218);

  // Why Chain 1: Generations & family tree rows
  var chainGen = card(
    '<rect x="18" y="14" width="364" height="62" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="2"/>' +
    A.person(82, 48, 0.66, { shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) +
    A.person(144, 48, 0.66, { shirt: '#9333ea', hair: '#94a3b8', bun: true }) +
    T(284, 41, 'Ông bà · Hàng 1', 'Grandparents · Row 1', { size: 22, weight: 800, fill: INK }) +
    '<rect x="18" y="84" width="364" height="62" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>' +
    A.person(82, 118, 0.66, { shirt: '#2563eb', hair: '#1e293b' }) +
    A.person(144, 118, 0.66, { shirt: '#ea580c', hair: '#1e293b', longHair: true }) +
    T(284, 111, 'Bố mẹ · Hàng 2', 'Parents · Row 2', { size: 22, weight: 800, fill: INK }) +
    '<rect x="18" y="154" width="364" height="62" rx="10" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    A.person(114, 188, 0.58, { shirt: '#16a34a', hair: '#1e293b', pigtails: true }) +
    T(284, 181, 'Con · Hàng 3', 'Child · Row 3', { size: 22, weight: 800, fill: INK }), 230);

  var chainTypes = card(
    '<rect x="16" y="18" width="114" height="146" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>' +
    A.person(52, 76, 0.64, { shirt: '#2563eb' }) + A.person(96, 86, 0.52, { shirt: '#f59e0b' }) +
    T(73, 132, '2 thế hệ', '2 gens', { size: 22, weight: 800, fill: BLUE }) +
    '<rect x="143" y="18" width="114" height="146" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>' +
    A.person(172, 76, 0.62, { shirt: '#9333ea', hair: '#94a3b8', bun: true }) + A.person(202, 78, 0.6, { shirt: '#ea580c', longHair: true }) + A.person(232, 88, 0.5, { shirt: '#16a34a' }) +
    T(200, 132, '3 thế hệ', '3 gens', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="270" y="18" width="114" height="146" rx="12" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    miniRows(4, 327, 66) +
    T(327, 132, '4 thế hệ', '4 gens', { size: 22, weight: 800, fill: ORANGE }), 184);

  // Check 1 (w-gen-row): Granddad and Grandma portraits next to empty 3-row tree + '?'
  var figCheckRow = card(
    A.person(82, 86, 0.96, { cls: 'obj-person', shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) +
    A.person(168, 86, 0.96, { cls: 'obj-person', shirt: '#9333ea', hair: '#94a3b8', bun: true }) +
    '<rect x="234" y="28" width="142" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    '<rect x="234" y="76" width="142" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    '<rect x="234" y="124" width="142" height="38" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="2.2"/>' +
    T(305, 57, '?', '?', { size: 28, weight: 800, fill: BLUE }) + T(305, 105, '?', '?', { size: 28, weight: 800, fill: BLUE }) + T(305, 153, '?', '?', { size: 28, weight: 800, fill: BLUE }), 186);

  // Why Chain 2: Grown-up work (paid + unpaid/volunteer) & sharing chores
  var chainWork = card(
    '<rect x="18" y="14" width="174" height="176" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.2"/>' +
    A.person(72, 82, 1.2, { shirt: '#2563eb' }) + wrench(140, 92, 1.15) +
    T(105, 156, 'Có lương', 'Paid work', { size: 24, weight: 800, fill: BLUE }) +
    '<rect x="208" y="14" width="174" height="176" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.2"/>' +
    A.person(262, 82, 1.2, { shirt: '#16a34a', hair: '#94a3b8', bun: true }) + broom(312, 92, 1.4) +
    T(295, 156, 'Tình nguyện', 'Volunteer', { size: 24, weight: 800, fill: GREEN }), 204);

  var chainCare = card(
    A.person(92, 84, 1.35, { shirt: '#2563eb' }) + A.person(200, 100, 1.05, { shirt: '#f59e0b' }) + A.person(308, 84, 1.35, { shirt: '#ea580c', longHair: true }) +
    heart(200, 34, 0.9, '#ef4444') +
    T(200, 176, 'Quan tâm, chia sẻ', 'Care and share', { size: 26, weight: 800, fill: INK }), 214);

  // Check 2 (w-work-val): Grandma sweeping shared yard for free + '?'
  var figCheckWork = card(
    '<rect x="16" y="144" width="368" height="46" rx="8" fill="#dcfce7"/>' +
    A.person(110, 104, 1.6, { cls: 'obj-person', shirt: '#16a34a', hair: '#94a3b8', bun: true }) + broom(166, 126, 1.6) +
    [[218, 172, '#f59e0b'], [238, 162, '#ef4444'], [252, 176, '#facc15'], [270, 166, '#f59e0b']].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="5" transform="rotate(-25 ' + p[0] + ' ' + p[1] + ')" fill="' + p[2] + '" stroke="#92400e" stroke-width="1.5"/>'; }).join('') +
    '<rect x="314" y="92" width="52" height="74" rx="6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/><rect x="306" y="80" width="68" height="14" rx="5" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5"/>', 202);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + miniRows(3, 104, 72) + T(104, 146, 'Cùng thế hệ', 'Same row', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + A.person(266, 74, 0.68, { shirt: '#2563eb' }) + A.person(328, 84, 0.58, { shirt: '#f59e0b' }) + T(296, 146, 'Mọi kiểu nhà', 'All families', { size: 22, weight: 800, fill: INK });
    s += b(14, 204) + wrench(72, 266, 0.78) + broom(140, 268, 0.8) + T(104, 336, 'Việc đáng quý', 'All work helps', { size: 22, weight: 800, fill: GREEN });
    s += b(206, 204) + heart(296, 266, 0.95, '#ef4444') + T(296, 336, 'Chia sẻ việc', 'Share chores', { size: 22, weight: 800, fill: BLUE });
    return card(s, 396);
  })();

  var kpRow = card('<g transform="translate(98 96) scale(1.5) translate(-98 -96)">' + miniRows(3, 98, 96) + '</g>' + T(286, 86, 'Cùng thế hệ', 'Same gen,', { size: 26, weight: 800, fill: BLUE }) + T(286, 140, 'xếp một hàng', 'same row', { size: 26, weight: 800, fill: INK }), 190);
  var kpTypes = card(A.person(62, 96, 1.4, { shirt: '#2563eb' }) + A.person(140, 112, 1.05, { shirt: '#f59e0b' }) + T(292, 86, 'Mọi kiểu nhà', 'Every family', { size: 26, weight: 800, fill: ORANGE }) + T(292, 140, 'đều trọn vẹn', 'is complete', { size: 26, weight: 800, fill: INK }), 190);
  var kpWork = card(wrench(62, 96, 1.45) + broom(144, 92, 1.5) + T(294, 86, 'Việc giúp ích', 'Helpful work', { size: 26, weight: 800, fill: GREEN }) + T(294, 140, 'đều đáng quý', 'is valuable', { size: 26, weight: 800, fill: INK }), 190);
  var kpShare = card(heart(104, 98, 1.9, '#ef4444') + T(288, 86, 'Cả nhà cùng', 'Share chores', { size: 26, weight: 800, fill: PURPLE }) + T(288, 140, 'chia sẻ việc', 'with care', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): Binh's family: 4 people in 3 rows (Granddad; Dad; older sister + younger brother)
  var figP1 = card(
    '<rect x="20" y="14" width="360" height="58" rx="10" fill="#f0fdfa" stroke="#5eead4" stroke-width="2"/>' +
    A.person(200, 46, 0.62, { cls: 'obj-person', shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) +
    '<rect x="20" y="78" width="360" height="58" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>' +
    A.person(200, 110, 0.62, { cls: 'obj-person', shirt: '#2563eb' }) +
    '<rect x="20" y="142" width="360" height="58" rx="10" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    A.person(152, 174, 0.56, { cls: 'obj-person', shirt: '#ea580c', pigtails: true }) +
    A.person(248, 174, 0.52, { cls: 'obj-person', shirt: '#16a34a' }), 216);

  // Practice 2 (what-if): Grandma, Mum, child (3 rows) + Great-grandma joining
  var figP2 = card(
    '<rect x="18" y="18" width="122" height="164" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="2.2"/>' +
    A.person(79, 88, 0.96, { cls: 'obj-person', shirt: '#7c3aed', hair: '#e2e8f0', bun: true, glasses: true }) +
    T(79, 153, '+ Cụ', '+ Great-gran', { size: 22, weight: 800, fill: PURPLE }) +
    '<rect x="158" y="18" width="224" height="50" rx="8" fill="#f0fdfa" stroke="#5eead4" stroke-width="2"/>' +
    A.person(270, 46, 0.54, { cls: 'obj-person', shirt: '#9333ea', hair: '#94a3b8', bun: true }) +
    '<rect x="158" y="75" width="224" height="50" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>' +
    A.person(270, 103, 0.54, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) +
    '<rect x="158" y="132" width="224" height="50" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="2"/>' +
    A.person(270, 160, 0.48, { cls: 'obj-person', shirt: '#f59e0b' }), 198);

  // Practice 3 (connect): An lives with Dad only
  var figP3 = card(house(104, 100, 1.5) + A.person(240, 100, 1.6, { cls: 'obj-person', shirt: '#2563eb' }) + A.person(334, 118, 1.15, { cls: 'obj-person', shirt: '#16a34a', pigtails: true }), 190);

  // Practice 4 (connect): Mum is mechanic, Dad is nurse
  var figP4 = card(A.person(80, 96, 1.6, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) + wrench(158, 112, 1.3) + A.person(296, 96, 1.6, { cls: 'obj-person', shirt: '#ffffff', badge: 'cross' }), 176);

  // Apply 1 (real-world): Weekend yard chores with broom + watering can + family nearby
  var figA1 = card(
    '<rect x="12" y="140" width="376" height="48" rx="8" fill="#dcfce7"/>' + broom(60, 116, 1.5) + wateringCan(142, 138, 1.3) +
    A.person(222, 106, 1.25, { cls: 'obj-person', shirt: '#2563eb' }) + A.person(290, 106, 1.25, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) + A.person(352, 118, 0.95, { cls: 'obj-person', shirt: '#f59e0b' }), 200);

  // Apply 2 (real-world): Granddad reading free to neighbourhood children
  var figA2 = card(A.person(80, 96, 1.6, { cls: 'obj-person', shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) + openBook(166, 118, 1.35) + A.person(262, 112, 1.2, { cls: 'obj-person', shirt: '#f59e0b' }) + A.person(338, 112, 1.2, { cls: 'obj-person', shirt: '#16a34a', pigtails: true }), 178);

  /* ---------- Option Pictures (160 x 120, large icons ~half the card) ---------- */
  var opt1Row = pic(miniRows(1, 80, 60));
  var opt2Rows = pic(miniRows(2, 80, 60));
  var opt3Rows = pic(miniRows(3, 80, 60));
  var opt4Rows = pic(miniRows(4, 80, 60));

  var optSameRow = pic(
    '<rect x="16" y="28" width="128" height="64" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.5"/>' +
    A.person(56, 62, 0.72, { shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) +
    A.person(104, 62, 0.72, { shirt: '#9333ea', hair: '#94a3b8', bun: true })
  );
  var optDiffRows = pic(
    '<rect x="20" y="14" width="120" height="42" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>' +
    A.person(80, 38, 0.52, { shirt: '#0d9488', hair: '#cbd5e1', glasses: true }) +
    '<rect x="20" y="64" width="120" height="42" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>' +
    A.person(80, 88, 0.52, { shirt: '#9333ea', hair: '#94a3b8', bun: true })
  );
  var optBelowDad = pic(
    '<rect x="20" y="14" width="120" height="42" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    A.person(80, 38, 0.52, { shirt: '#2563eb' }) +
    '<rect x="20" y="64" width="120" height="42" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>' +
    A.person(60, 88, 0.48, { shirt: '#0d9488', hair: '#cbd5e1' }) +
    A.person(100, 88, 0.48, { shirt: '#9333ea', hair: '#94a3b8', bun: true })
  );

  var optGame = pic('<circle cx="80" cy="60" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="3"/><path d="M52,44 Q80,62 108,44 M52,76 Q80,58 108,76" fill="none" stroke="#b45309" stroke-width="3"/>');
  var optNotWork = pic('<circle cx="80" cy="60" r="34" fill="#fde047" stroke="#a16207" stroke-width="3"/><circle cx="80" cy="60" r="24" fill="none" stroke="#a16207" stroke-width="2.5"/><line x1="42" y1="98" x2="118" y2="22" stroke="#475569" stroke-width="7" stroke-linecap="round"/>');
  var optValuable = pic(heart(80, 62, 1.45, '#ef4444'));

  var optMissing = pic(A.person(54, 62, 0.8, { shirt: '#64748b' }) + T(114, 72, '+1', '+1', { size: 34, weight: 800, fill: BLUE }));
  var optSiblingsSame = pic(
    '<rect x="16" y="26" width="128" height="68" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="2.5"/>' +
    A.person(56, 62, 0.72, { shirt: '#ea580c', pigtails: true }) +
    A.person(104, 64, 0.66, { shirt: '#16a34a' })
  );
  var optGrandpaOnly = pic(A.person(80, 62, 0.92, { shirt: '#0d9488', hair: '#cbd5e1', glasses: true }));

  var optCompleteFam = pic(house(54, 68, 0.85) + heart(118, 62, 1.05, '#ef4444'));
  var optTooFew = pic(house(56, 68, 0.85) + T(118, 72, '?', '?', { size: 36, weight: 800, fill: '#64748b' }));

  var optNurseOnly = pic(A.person(80, 62, 0.94, { shirt: '#ffffff', badge: 'cross' }));
  var optBothJobs = pic(wrench(52, 62, 0.92) + '<rect x="92" y="36" width="44" height="44" rx="10" fill="#ffffff" stroke="#16a34a" stroke-width="3"/><rect x="108" y="46" width="12" height="24" fill="#16a34a"/><rect x="102" y="52" width="24" height="12" fill="#16a34a"/>');
  var optWrongJobs = pic(wrench(56, 62, 0.85) + T(118, 72, '?', '?', { size: 36, weight: 800, fill: '#64748b' }));

  var optAllShare = pic(
    A.person(40, 64, 0.72, { shirt: '#2563eb' }) +
    A.person(80, 64, 0.72, { shirt: '#ea580c', longHair: true }) +
    A.person(120, 72, 0.6, { shirt: '#f59e0b' })
  );
  var optMumOnly = pic(A.person(80, 64, 0.92, { shirt: '#ea580c', longHair: true }));
  var optAdultsOnly = pic(
    A.person(54, 64, 0.82, { shirt: '#2563eb' }) +
    A.person(106, 64, 0.82, { shirt: '#ea580c', longHair: true })
  );

  var optCoins = pic('<circle cx="64" cy="64" r="24" fill="#facc15" stroke="#a16207" stroke-width="3"/><circle cx="96" cy="56" r="24" fill="#fde047" stroke="#a16207" stroke-width="3"/>');
  var optTree = pic('<rect x="72" y="64" width="16" height="36" rx="3" fill="#92400e"/><circle cx="80" cy="48" r="28" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>');
  var optHelpOthers = pic(openBook(64, 62, 0.95) + heart(118, 56, 0.95, '#ef4444'));

  var lesson = {
    id: 's2-family-work',
    version: 1,
    minutes: 15,
    summary: q('Người cùng thế hệ xếp một hàng; mọi kiểu nhà đều trọn vẹn và mọi công việc giúp ích đều đáng quý.', 'Same generation shares a row; every family is complete and all helpful work is valuable.'),
    terms: [
      { vi: 'thế hệ', en: 'generation', note: q('Những người cùng bậc trong gia đình, như ông bà, bố mẹ hoặc các con.', 'Family members at the same level, like grandparents, parents or children.') },
      { vi: 'sơ đồ gia đình', en: 'family tree', note: q('Hình vẽ các hàng cho biết ai cùng thế hệ và ai là con của ai.', 'A chart of rows showing who shares a generation and who is whose child.') },
      { vi: 'việc tình nguyện', en: 'volunteer work', note: q('Công việc giúp ích cho cộng đồng mà không nhận tiền lương.', 'Helpful work done for the community without being paid.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Gia đình nhiều thế hệ và nghề nghiệp lớp 2', 'Generations in a family and jobs Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 2 các thế hệ trong gia đình nghề nghiệp') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Các thế hệ gia đình và công việc (tiếng Anh)', 'Family generations and community helpers for kids'), url: searchUrl('family generations and community helpers grade 2') }
    ],
    steps: {
      hook: {
        scenario: q('Bức tranh vẽ nhà Lan có bốn người: bố, mẹ và hai anh em.', 'This picture shows Lan\'s home: Mum, Dad and two children.'),
        figure: { svg: figHook, alt: q('Bốn người xếp thành hai hàng: hàng trên có bố và mẹ, hàng dưới có hai anh em.', 'Four people in two rows: Mum and Dad on top, brother and sister below.') },
        prompt: q('Gia đình trong tranh có mấy thế hệ?', 'How many generations are in this family?'),
        options: [
          { text: q('Một thế hệ', 'One generation'), svg: opt1Row, alt: q('Một hàng ngang.', 'One horizontal row.') },
          { text: q('Hai thế hệ', 'Two generations'), svg: opt2Rows, alt: q('Hai hàng ngang.', 'Two horizontal rows.') },
          { text: q('Bốn thế hệ', 'Four generations'), svg: opt4Rows, alt: q('Bốn hàng ngang.', 'Four horizontal rows.') }
        ],
        answer: 1,
        reveal: q('Bố mẹ là một thế hệ, hai anh em cùng một thế hệ. Vậy nhà có hai thế hệ.', 'Mum and Dad are one generation, and both children share the next. That makes two generations.')
      },
      explore: {
        intro: q('Con xếp các thành viên vào đúng hàng thế hệ rồi đoán thử nhé.', 'Place each family member on the right generation row, then make a prediction.'),
        widget: 's2-family-work/tree',
        tasks: [
          { id: 'place-family', text: q('Xếp đủ Bà, Bố, Anh, Em vào đúng hàng trên sơ đồ.', 'Place Grandma, Dad, Brother and Sister on their rows.'), auto: true },
          { id: 'predict-baby', text: q('Mục Đoán trước: đoán khi thêm em bé rồi bấm Xem thử.', 'Predict tab: guess when a baby joins, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Thế hệ trong gia đình', 'Generations in a family'), items: [
            { text: q('Ông bà, bố mẹ, con xếp ba hàng.', 'Grandparents, parents, child sit on three rows.'), svg: chainGen, alt: q('Sơ đồ ba hàng: ông bà hàng 1, bố mẹ hàng 2, con hàng 3.', 'Three-row tree: grandparents Row 1, parents Row 2, child Row 3.') },
            { text: q('Nhà 2, 3 hay 4 thế hệ đều trọn vẹn.', '2, 3 or 4 generations are all complete.'), svg: chainTypes, alt: q('Ba bức tranh nhà hai, ba và bốn thế hệ đều vui vẻ.', 'Three happy homes with two, three and four generations.') }
          ] },
          { type: 'check', question: {
            id: 'w-gen-row', type: 'mcq',
            prompt: q('Trong sơ đồ gia đình, ông và bà xếp thế nào?', 'On a family tree, where do Granddad and Grandma go?'),
            figure: { svg: figCheckRow, alt: q('Hình ông và bà đứng cạnh sơ đồ ba hàng trống có dấu hỏi.', 'Granddad and Grandma beside an empty three-row tree with a question mark.') },
            options: [
              { text: q('Cùng một hàng', 'On the same row'), svg: optSameRow, alt: q('Ông và bà đứng chung trên một hàng.', 'Granddad and Grandma on the same row.'), correct: true, feedback: q('Đúng rồi. Ông và bà thuộc cùng thế hệ thứ nhất nên xếp chung một hàng.', 'Right. Granddad and Grandma are in the same generation, so they share a row.') },
              { text: q('Hai hàng khác nhau', 'On two different rows'), svg: optDiffRows, alt: q('Ông ở hàng trên, bà ở hàng dưới.', 'Granddad on one row and Grandma on another.'), feedback: q('Ông và bà có thuộc cùng một thế hệ không? Con nhìn lại sơ đồ mẫu nhé.', 'Are Granddad and Grandma in the same generation? Check the tree above.') },
              { text: q('Dưới hàng của bố', 'Below Dad\'s row'), svg: optBelowDad, alt: q('Bố ở hàng trên, ông bà ở hàng dưới.', 'Dad on the upper row and grandparents below.'), feedback: q('Bố là con của ai nhỉ? Hàng của bố nên nằm trên hay dưới ông bà?', 'Whose child is Dad? Should Dad\'s row be above or below grandparents?') }
            ],
            explain: q('Trên sơ đồ gia đình, những người cùng thế hệ luôn xếp chung một hàng.', 'On a family tree, people of the same generation always sit on the same row.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn tưởng cứ đông người là nhiều thế hệ hơn. Hai anh em ở cùng một hàng, không tăng thêm thế hệ.', 'Many think more people means more generations. Siblings share one row, so generations stay the same.') },
          { type: 'chain', title: q('Công việc và sự chia sẻ', 'Work and sharing at home'), items: [
            { text: q('Việc trả lương hay tình nguyện đều đáng quý.', 'Paid and volunteer work are both valuable.'), svg: chainWork, alt: q('Bên trái là việc trả lương, bên phải là việc tình nguyện giúp cộng đồng.', 'Paid work on the left and volunteer work on the right.') },
            { text: q('Mọi người quan tâm, cùng chia sẻ việc nhà.', 'Everyone cares and shares chores at home.'), svg: chainCare, alt: q('Bố, mẹ và bé vui vẻ bên nhau dưới hình trái tim.', 'Dad, Mum and child together under a heart.') }
          ] },
          { type: 'check', question: {
            id: 'w-work-val', type: 'mcq',
            prompt: q('Bà Hoa quét sân chung, không nhận tiền. Đó có phải là công việc không?', 'Grandma Hoa sweeps the shared yard for free. Is that work?'),
            figure: { svg: figCheckWork, alt: q('Bà Hoa cầm chổi quét lá ở sân chung, gần thùng rác.', 'Grandma Hoa sweeping leaves in a shared yard near a bin.') },
            options: [
              { text: q('Không, chỉ là trò chơi', 'No, just a game'), svg: optGame, alt: q('Một quả bóng đồ chơi.', 'A toy ball.'), feedback: q('Quét sân chung giúp mọi người có nơi sạch đẹp. Đó có chỉ là trò chơi không?', 'Sweeping keeps the yard clean for everyone. Is it just a game?') },
              { text: q('Không, vì không có tiền', 'No, it is not paid'), svg: optNotWork, alt: q('Đồng tiền bị gạch chéo.', 'A coin crossed out.'), feedback: q('Bà bỏ công sức giúp xóm sạch hơn. Một việc không lấy tiền có vẫn là công việc không?', 'She works hard to help the neighbourhood. Can unpaid work still be real work?') },
              { text: q('Có, việc rất đáng quý', 'Yes, and it matters'), svg: optValuable, alt: q('Hình trái tim đỏ thể hiện sự trân trọng.', 'A red heart showing care and value.'), correct: true, feedback: q('Đúng rồi. Đó là việc tình nguyện giúp ích cho mọi người nên rất đáng quý.', 'Right. Volunteer work helps everyone and is truly valuable.') }
            ],
            explain: q('Công việc tình nguyện không nhận tiền lương nhưng giúp ích cho cộng đồng nên rất đáng trân trọng.', 'Volunteer work is unpaid yet helps the community, so it is deeply valuable.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: cùng thế hệ xếp một hàng, mọi kiểu nhà trọn vẹn, mọi việc giúp ích đáng quý, cả nhà chia sẻ việc.', 'Four boxes: same row per generation, all families complete, all helpful work valuable, share chores.') },
        keyPoints: [
          { text: q('Cùng thế hệ xếp một hàng.', 'Same generation shares one row.'), svg: kpRow, alt: q('Ba hàng ngang biểu thị ba thế hệ.', 'Three rows for three generations.') },
          { text: q('Nhà nào cũng trọn vẹn.', 'Every family is complete.'), svg: kpTypes, alt: q('Người lớn và bé đứng cạnh nhau vui vẻ.', 'Grown-up and child smiling together.') },
          { text: q('Mọi việc giúp ích đáng quý.', 'All helpful work is valuable.'), svg: kpWork, alt: q('Cờ lê và cây chổi đại diện các công việc.', 'Wrench and broom representing jobs.') },
          { text: q('Cả nhà chia sẻ việc nhà.', 'Everyone shares chores at home.'), svg: kpShare, alt: q('Hình trái tim đỏ ấm áp.', 'A warm red heart.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Bình đếm nhà bốn người là bốn thế hệ. Bình nhầm chỗ nào?', 'Binh counts four people as four generations. What is the mistake?'),
            figure: { svg: figP1, alt: q('Sơ đồ ba hàng có bốn người: ông ở hàng 1, bố ở hàng 2, hai chị em ở hàng 3.', 'Three-row tree with four people: Granddad on row 1, Dad on row 2, two siblings on row 3.') },
            options: [
              { text: q('Thiếu một người nữa', 'One person is missing'), svg: optMissing, alt: q('Hình người và dấu cộng một.', 'Person icon with plus one.'), feedback: q('Con đếm lại xem trên sơ đồ đang có mấy hàng có người nhé.', 'Count how many rows have people on the tree.') },
              { text: q('Hai chị em cùng hàng', 'Both children share a row'), svg: optSiblingsSame, alt: q('Hai chị em đứng chung trên hàng dưới cùng.', 'Two siblings standing together on the bottom row.'), correct: true, feedback: q('Đúng rồi. Hai chị em cùng một thế hệ nên bốn người chỉ xếp trong ba hàng.', 'Right. Both siblings share one generation, so four people make three rows.') },
              { text: q('Ông không tính thế hệ', 'Granddad does not count'), svg: optGrandpaOnly, alt: q('Hình ông đeo kính.', 'Granddad wearing glasses.'), feedback: q('Ông đứng ở hàng trên cùng của sơ đồ. Hàng đó có phải một thế hệ không?', 'Granddad stands on the top row. Does that row count as a generation?') }
            ],
            explain: q('Số thế hệ là số hàng trên sơ đồ, không phải số người. Hai chị em thuộc cùng một thế hệ.', 'Generations equal the number of rows, not people. Siblings share one generation.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nhà có bà, mẹ và bé. Thêm cụ ở cùng thì mấy thế hệ?', 'Grandma, Mum and child live together. If Great-grandma joins, how many generations?'),
            figure: { svg: figP2, alt: q('Ba hàng gồm bà, mẹ, bé và thêm cụ đứng bên trái.', 'Three rows with Grandma, Mum, child and Great-grandma joining on the left.') },
            options: [
              { text: q('Vẫn ba thế hệ', 'Still three generations'), svg: opt3Rows, alt: q('Ba hàng ngang.', 'Three horizontal rows.'), feedback: q('Cụ là mẹ của bà. Cụ có đứng cùng hàng với bà không?', 'Great-grandma is Grandma\'s mother. Does she share Grandma\'s row?') },
              { text: q('Còn hai thế hệ', 'Down to two'), svg: opt2Rows, alt: q('Hai hàng ngang.', 'Two horizontal rows.'), feedback: q('Con đếm lại số hàng đang có. Thêm người thì có hàng nào mất đi không?', 'Count the rows there now. Does any row disappear when someone joins?') },
              { text: q('Thành bốn thế hệ', 'Now four generations'), svg: opt4Rows, alt: q('Bốn hàng ngang.', 'Four horizontal rows.'), correct: true, feedback: q('Đúng rồi. Cụ ở hàng trên hàng của bà nên nhà có thêm một thế hệ thành bốn.', 'Right. Great-grandma sits on a new row above Grandma, making four generations.') }
            ],
            explain: q('Cụ ở thế hệ trên bà, nên thêm cụ sẽ tăng từ ba lên bốn thế hệ.', 'Great-grandma is one generation above Grandma, increasing three generations to four.') },
          { id: 'p-family-type', type: 'mcq', kind: 'connect',
            prompt: q('Nhà An chỉ có hai bố con sống cùng nhau. Nhận xét nào đúng?', 'An lives with Dad only. Which statement is right?'),
            figure: { svg: figP3, alt: q('Bố và bé An đứng vui vẻ trước ngôi nhà nhỏ.', 'Dad and An smiling in front of a cosy home.') },
            options: [
              { text: q('Vẫn là gia đình đủ đầy', 'Still a complete family'), svg: optCompleteFam, alt: q('Ngôi nhà ấm áp bên hình trái tim.', 'A cosy home beside a red heart.'), correct: true, feedback: q('Đúng rồi. Dù sống với bố, với mẹ hay với ông bà, đó đều là gia đình ấm áp.', 'Right. Living with Dad, Mum or grandparents is always a complete, loving family.') },
              { text: q('Thiếu người, chưa là gia đình', 'Too few to be one'), svg: optTooFew, alt: q('Ngôi nhà bên dấu hỏi.', 'A home beside a question mark.'), feedback: q('Bố và An sống cùng, yêu thương nhau. Gia đình có nhất thiết phải thật đông người không?', 'Dad and An live together and care for each other. Must a family have many people?') },
              { text: q('Chỉ có một thế hệ thôi', 'Only one generation there'), svg: opt1Row, alt: q('Một hàng ngang.', 'One horizontal row.'), feedback: q('Bố và con có xếp cùng một hàng trên sơ đồ gia đình không?', 'Do Dad and child go on the same row of a family tree?') }
            ],
            explain: q('Gia đình hai bố con là gia đình hai thế hệ trọn vẹn, không hề thiếu.', 'A dad and child make a complete two-generation family.') },
          { id: 'p-jobs', type: 'mcq', kind: 'connect',
            prompt: q('Mẹ là thợ sửa xe, bố là y tá. Câu nào đúng?', 'Mum fixes motorbikes and Dad is a nurse. Which is right?'),
            figure: { svg: figP4, alt: q('Mẹ đứng cạnh cờ lê, bố mặc áo y tá có chữ thập xanh.', 'Mum beside a wrench and Dad in a nurse coat with a green cross.') },
            options: [
              { text: q('Chỉ nghề y tá có ích', 'Only nursing helps'), svg: optNurseOnly, alt: q('Hình người y tá.', 'A nurse icon.'), feedback: q('Nếu xe hỏng mà không có thợ sửa thì mọi người đi lại thế nào nhỉ?', 'If a motorbike breaks with no mechanic, how would people travel?') },
              { text: q('Cả hai đều có ích', 'Both jobs help people'), svg: optBothJobs, alt: q('Cờ lê sửa xe và biểu tượng y tế đặt cạnh nhau.', 'Wrench and medical cross side by side.'), correct: true, feedback: q('Đúng rồi. Nam hay nữ đều làm được nhiều nghề khác nhau và nghề nào giúp ích cũng đáng quý.', 'Right. Both women and men can do any job, and every helpful job matters.') },
              { text: q('Bố mẹ chọn nhầm nghề', 'They picked wrong jobs'), svg: optWrongJobs, alt: q('Cờ lê bên cạnh dấu hỏi.', 'Wrench beside a question mark.'), feedback: q('Công việc sửa xe hay chăm sóc người bệnh có quy định chỉ dành cho nam hay nữ không?', 'Are mechanics or nurses only for men or only for women?') }
            ],
            explain: q('Mỗi người lớn có thể chọn nghề phù hợp với mình; mọi công việc lương thiện đều giúp ích cho xã hội.', 'Grown-ups can choose any job that suits them; every honest job helps society.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách hiểu về gia đình và công việc vào đời sống hằng ngày.', 'Use what you learned about families and work in everyday life.'),
        questions: [
          { id: 'a-chores', type: 'mcq', kind: 'real-world',
            prompt: q('Cuối tuần nhà cần quét sân và tưới cây. Ai nên cùng làm?', 'At the weekend the yard needs sweeping and watering. Who should help?'),
            figure: { svg: figA1, alt: q('Sân nhà có cây chổi, bình tưới và bố, mẹ, bé đứng gần đó.', 'Yard with a broom, watering can and Dad, Mum and child nearby.') },
            options: [
              { text: q('Mỗi người góp một tay', 'Everyone pitches in'), svg: optAllShare, alt: q('Bố, mẹ và bé cùng đứng vui vẻ.', 'Dad, Mum and child together.'), correct: true, feedback: q('Đúng rồi. Mỗi người làm một việc vừa sức giúp nhà sạch đẹp và ai cũng vui.', 'Right. When everyone helps with a fair job, the home stays neat and happy.') },
              { text: q('Để một mình mẹ làm', 'Leave it all to Mum'), svg: optMumOnly, alt: q('Chỉ có một mình mẹ.', 'Mum alone.'), feedback: q('Việc nhà là việc chung của cả gia đình. Để một người làm hết có mệt không?', 'Chores belong to the whole family. Would one person doing everything get tired?') },
              { text: q('Chỉ người lớn mới làm', 'Only grown-ups can help'), svg: optAdultsOnly, alt: q('Chỉ có bố và mẹ.', 'Only Dad and Mum.'), feedback: q('Tưới cây hay nhặt lá là việc nhẹ. Bé lớp 2 có giúp được cùng người lớn không?', 'Watering plants is a light job. Can a Year 2 child help grown-ups with it?') }
            ],
            explain: q('Mọi người trong gia đình cùng quan tâm, chia sẻ việc nhà theo sức mình.', 'Everyone in the family cares for one another and shares chores fairly.') },
          { id: 'a-volunteer', type: 'mcq', kind: 'real-world',
            prompt: q('Ông đọc sách miễn phí cho trẻ trong xóm. Vì sao đáng quý?', 'Granddad reads free to local children. Why is this valuable?'),
            figure: { svg: figA2, alt: q('Ông mở quyển sách đọc cho hai bạn nhỏ ngồi nghe.', 'Granddad holding an open book reading to two children.') },
            options: [
              { text: q('Vì được trả nhiều tiền', 'Because it pays well'), svg: optCoins, alt: q('Hai đồng tiền vàng.', 'Two gold coins.'), feedback: q('Ông đọc sách miễn phí cho các bạn nhỏ. Việc này có nhận tiền lương không?', 'Granddad reads for free. Does he get paid for this?') },
              { text: q('Vì làm ở ngoài trời', 'Because it is outdoors'), svg: optTree, alt: q('Một cái cây xanh.', 'A green tree.'), feedback: q('Đọc sách ở trong nhà hay ngoài sân đều hay. Điều gì làm việc của ông có ích cho xóm?', 'Reading works indoors or outdoors. What makes his effort helpful to the children?') },
              { text: q('Vì giúp trẻ thích đọc sách', 'It helps children read'), svg: optHelpOthers, alt: q('Quyển sách mở bên hình trái tim.', 'Open book beside a red heart.'), correct: true, feedback: q('Đúng rồi. Ông giúp các bạn nhỏ thêm yêu sách, đó là việc tình nguyện rất đáng quý.', 'Right. Helping children enjoy reading is valuable volunteer work.') }
            ],
            explain: q('Giá trị của công việc nằm ở lợi ích mang lại cho mọi người, dù có nhận lương hay không.', 'A job\'s value comes from how it helps people, whether paid or unpaid.') }
        ],
        mission: q('Tối nay con hãy hỏi một người lớn trong nhà xem công việc hằng ngày của họ giúp ích gì cho mọi người nhé.', 'Tonight, ask a grown-up at home how their daily work helps other people.')
      },
      review: {
        cards: [
          { id: 'c-gen-order', front: q('Trong gia đình 3 thế hệ, các hàng xếp thế nào?', 'In a 3-generation family, how are the rows ordered?'), back: q('Ông bà hàng 1, bố mẹ hàng 2, con hàng 3.', 'Grandparents Row 1, parents Row 2, children Row 3.'), figure: { svg: kpRow, alt: q('Ba hàng thế hệ.', 'Three generation rows.') } },
          { id: 'c-siblings', front: q('Hai anh em ruột tính là mấy thế hệ?', 'How many generations do two siblings count as?'), back: q('Cùng một thế hệ, xếp chung một hàng.', 'One generation, placed on the same row.') },
          { id: 'c-types', front: q('Nhà chỉ có hai thế hệ có phải gia đình đủ đầy không?', 'Is a two-generation home a complete family?'), back: q('Có, nhà 2, 3 hay 4 thế hệ đều trọn vẹn.', 'Yes, 2, 3 or 4 generations are all complete.'), figure: { svg: kpTypes, alt: q('Mọi kiểu gia đình đều trọn vẹn.', 'Every family is complete.') } },
          { id: 'c-volunteer', front: q('Việc tình nguyện không nhận lương có đáng quý không?', 'Is unpaid volunteer work valuable?'), back: q('Có, mọi công việc giúp ích đều đáng quý.', 'Yes, every job that helps others is valuable.'), figure: { svg: kpWork, alt: q('Mọi công việc giúp ích đều đáng quý.', 'All helpful work is valuable.') } },
          { id: 'c-chores', front: q('Ai nên làm việc nhà trong gia đình?', 'Who should do chores at home?'), back: q('Cả nhà cùng chia sẻ theo sức của mỗi người.', 'Everyone shares chores according to what they can do.'), figure: { svg: kpShare, alt: q('Cả nhà chia sẻ việc nhà.', 'Everyone shares chores.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
