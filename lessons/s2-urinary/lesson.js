/* [Gemini] s2-urinary · Cơ thể thải nước tiểu như thế nào? (grade 2, Tự nhiên và Xã hội).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT), chủ đề "Con người và sức khoẻ" lớp 2.
 * Tên bài, số bài và cách diễn đạt chi tiết chưa đối chiếu với sách giáo khoa Tự nhiên và Xã hội 2 (Kết nối tri thức).
 * Viết cho học sinh 7–8 tuổi: máy đọc to mọi màn hình, mỗi câu có đúng 3 thẻ đáp án kèm hình.
 * Không vẽ bộ phận sinh dục, không đo đạc bằng lít hay đếm số lần đi vệ sinh, không doạ bệnh tật,
 * không bao giờ khuyên nhịn tiểu để thử nghiệm.
 * Toàn bộ lời văn, câu hỏi, mô phỏng và hình vẽ SVG đều tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var A = KL.widgets['s2-urinary/path'].art;
  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', ORANGE = '#ea580c', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>';
  }

  /* Grounded child / adult art (feet always touch floor y + 36) */
  function person(x, y, s, opts) {
    var sc = s || 1;
    var o = opts || {};
    var shirt = o.shirt || '#2563eb';
    var hair = o.hair || '#1e293b';
    var skin = o.skin || '#fde68a';
    var pants = o.pants || '#334155';
    var extra = o.longHair
      ? '<path d="M-15,-22 Q-18,-6 -13,2 L13,2 Q18,-6 15,-22 Z" fill="' + hair + '"/>'
      : (o.pigtails ? '<circle cx="-17" cy="-22" r="6" fill="' + hair + '"/><circle cx="17" cy="-22" r="6" fill="' + hair + '"/>' : '');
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

  function drop(x, y, s, fill, stroke) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M0,-14 C9,-3 11,6 0,13 C-11,6 -9,-3 0,-14 Z" fill="' + (fill || '#facc15') + '" stroke="' + (stroke || '#a16207') + '" stroke-width="2.2"/>' +
      '</g>';
  }

  function clockIcon(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<circle cx="0" cy="0" r="24" fill="#ffffff" stroke="#334155" stroke-width="3"/>' +
      '<line x1="0" y1="0" x2="0" y2="-13" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="0" y1="0" x2="11" y2="5" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"/>' +
      '<circle cx="0" cy="0" r="3" fill="#1e293b"/>' +
      '</g>';
  }

  function soapWash(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-24" y="-12" width="48" height="28" rx="12" fill="#f472b6" stroke="#be185d" stroke-width="2.6"/>' +
      '<circle cx="-24" cy="-18" r="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<circle cx="22" cy="-20" r="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
      '<circle cx="6" cy="-24" r="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>' +
      '</g>';
  }

  // Toilet door: used for "go when you need to"
  function wcDoor(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<rect x="-26" y="-38" width="52" height="76" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.8"/>' +
      '<circle cx="17" cy="8" r="4" fill="#0369a1"/></g>' +
      T(x, y - 6 * (s || 1), 'WC', 'WC', { size: 22, weight: 800, fill: '#0369a1' });
  }
  // Two kidneys side by side, drawn on a 160 x 120 picture
  function twoKidneys(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(-80 -60)">' +
      '<path d="M62,28 C42,28 40,92 64,92 C78,92 78,76 72,68 C68,61 68,54 74,47 C78,40 76,28 62,28 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.6"/>' +
      '<path d="M98,28 C118,28 120,92 96,92 C82,92 82,76 88,68 C92,61 92,54 86,47 C82,40 84,28 98,28 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.6"/></g>';
  }

  /* ---------- Main Figures (400 x H) ---------- */
  // Hook: Child standing on floor holding/next to table with cool glass of water
  var figHook = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#dcfce7"/>' +
    person(126, 134, 0.96, { cls: 'obj-person', shirt: '#0284c7' }) +
    '<rect x="218" y="128" width="112" height="10" rx="4" fill="#b45309"/>' +
    '<rect x="232" y="138" width="10" height="32" fill="#92400e"/>' +
    '<rect x="306" y="138" width="10" height="32" fill="#92400e"/>' +
    A.waterGlass(274, 104, 1.0, 'high'), 206);

  // Why Chain 1: Four urinary organs & kidneys filter blood
  var chainOrgans = card(
    A.urinarySystem(108, 122, 1.0, { silhouette: true }) +
    T(286, 56, '1. Hai quả thận', '1. Two kidneys', { size: 22, weight: 800, fill: '#b45309' }) +
    T(286, 106, '2. Hai ống dẫn', '2. Two ureters', { size: 22, weight: 800, fill: '#a16207' }) +
    T(286, 156, '3. Bóng đái', '3. Bladder', { size: 22, weight: 800, fill: BLUE }) +
    T(286, 206, '4. Ống đái', '4. Urethra', { size: 22, weight: 800, fill: GREEN }), 242);

  var chainFilter = card(
    '<rect x="14" y="26" width="106" height="138" rx="12" fill="#fee2e2" stroke="#ef4444" stroke-width="2.4"/>' +
    drop(67, 72, 1.25, '#ef4444', '#991b1b') +
    T(67, 130, 'Máu vào', 'Blood in', { size: 22, weight: 800, fill: '#b91c1c' }) +
    KL.svg.arrow(122, 80, 142, 80, '#475569') +
    '<rect x="146" y="26" width="104" height="138" rx="12" fill="#ffedd5" stroke="#c2410c" stroke-width="2.4"/>' +
    twoKidneys(198, 72, 0.9) +
    T(198, 130, 'Thận lọc', 'Kidneys', { size: 22, weight: 800, fill: '#9a3412' }) +
    KL.svg.arrow(252, 80, 272, 80, '#475569') +
    '<rect x="276" y="26" width="114" height="138" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.4"/>' +
    drop(333, 72, 1.25, '#facc15', '#a16207') +
    T(333, 130, 'Nước tiểu', 'Urine out', { size: 22, weight: 800, fill: '#a16207' }), 186);

  // Check 1 (w-filter): Urinary diagram with kidneys highlighted softly + arrow from blood
  var figCheckFilter = card(
    A.urinarySystem(200, 114, 1.0, { silhouette: true }) +
    drop(80, 96, 1.3, '#ef4444', '#991b1b') +
    '<path d="M104,96 L138,96" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>' +
    '<polygon points="136,88 148,96 136,104" fill="#ef4444"/>' +
    drop(320, 96, 1.3, '#facc15', '#a16207'), 218);

  // Why Chain 2: Path out + daily healthy habits
  var chainPath = card(
    A.urinarySystem(136, 118, 1.0, { silhouette: true, drop: 'bladder' }) +
    T(302, 74, 'Bóng đái chứa', 'Bladder stores', { size: 22, weight: 800, fill: BLUE }) +
    T(302, 138, 'Ống đái thải ra', 'Urethra lets out', { size: 22, weight: 800, fill: GREEN }), 224);

  var chainCare = card(
    '<rect x="12" y="18" width="110" height="160" rx="12" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.2"/>' +
    A.waterGlass(67, 76, 0.95, 'high') +
    T(67, 144, 'Uống đủ', 'Drink well', { size: 22, weight: 800, fill: '#0369a1' }) +
    '<rect x="130" y="18" width="140" height="160" rx="12" fill="#f0fdf4" stroke="#4ade80" stroke-width="2.2"/>' +
    wcDoor(200, 72, 0.95) +
    T(200, 144, 'Không nhịn', 'Do not hold', { size: 22, weight: 800, fill: GREEN }) +
    '<rect x="278" y="18" width="110" height="160" rx="12" fill="#fdf2f8" stroke="#f472b6" stroke-width="2.2"/>' +
    soapWash(333, 82, 0.95) +
    T(333, 144, 'Giữ sạch', 'Stay clean', { size: 22, weight: 800, fill: '#be185d' }), 196);

  // Check 2 (w-path): Urinary diagram highlighting path from kidneys down to bladder
  var figCheckPath = card(
    A.urinarySystem(200, 114, 1.02, { silhouette: true, drop: 'kidney' }), 218);

  // Summary (4 boxes) & 4 keyPoints
  var figSummary = (function () {
    var b = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="180" height="176" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.4"/>'; };
    var s = b(14, 14) + A.urinarySystem(104, 78, 0.56, { silhouette: true }) + T(104, 152, '4 bộ phận', '4 organs', { size: 22, weight: 800, fill: INK });
    s += b(206, 14) + drop(264, 76, 1.15, '#ef4444', '#991b1b') + drop(328, 76, 1.15, '#facc15', '#a16207') + T(296, 152, 'Thận lọc máu', 'Kidneys filter', { size: 22, weight: 800, fill: '#b45309' });
    s += b(14, 204) + A.waterGlass(74, 270, 0.85, 'high') + wcDoor(140, 268, 0.86) + T(104, 342, 'Không nhịn tiểu', 'Do not hold', { size: 22, weight: 800, fill: BLUE });
    s += b(206, 204) + soapWash(296, 274, 1.05) + T(296, 342, 'Tắm rửa sạch', 'Stay clean', { size: 22, weight: 800, fill: GREEN });
    return card(s, 396);
  })();

  var kpOrgans = card(A.urinarySystem(94, 96, 0.72, { silhouette: true }) + T(286, 86, 'Thận, ống dẫn,', 'Kidneys, ureters,', { size: 24, weight: 800, fill: BLUE }) + T(286, 138, 'bóng đái, ống đái', 'bladder, urethra', { size: 24, weight: 800, fill: INK }), 190);
  var kpFilter = card(drop(64, 96, 1.35, '#ef4444', '#991b1b') + drop(134, 96, 1.35, '#facc15', '#a16207') + T(290, 86, 'Hai quả thận', 'Two kidneys', { size: 26, weight: 800, fill: ORANGE }) + T(290, 138, 'lọc máu tạo ra', 'filter blood', { size: 26, weight: 800, fill: INK }), 190);
  var kpDrink = card(A.waterGlass(96, 96, 1.15, 'high') + T(288, 86, 'Uống đủ nước,', 'Drink enough,', { size: 26, weight: 800, fill: GREEN }) + T(288, 138, 'không nhịn tiểu', 'never hold wee', { size: 26, weight: 800, fill: INK }), 190);
  var kpClean = card(soapWash(98, 100, 1.15) + T(288, 86, 'Giữ vệ sinh,', 'Stay clean,', { size: 26, weight: 800, fill: PURPLE }) + T(288, 138, 'đau thì báo ngay', 'tell if it hurts', { size: 26, weight: 800, fill: INK }), 190);

  // Practice 1 (find-error): Urinary system with bladder & kidneys visible
  var figP1 = card(A.urinarySystem(200, 112, 1.02, { silhouette: true, highlight: 'bladder' }), 216);

  // Practice 2 (what-if): Hot sun, child running on ground sweating, small water glass
  var figP2 = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#dcfce7"/>' +
    '<path d="M52,66 a18,18 0 0,1 8,-34 a24,24 0 0,1 44,-4 a20,20 0 0,1 12,38 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.4"/>' +
    person(150, 134, 0.95, { cls: 'obj-person', shirt: '#db2777', longHair: true }) +
    A.waterGlass(256, 144, 0.95, 'high') + A.waterGlass(316, 144, 0.95, 'high'), 206);

  // Practice 3 (connect): Child playing with ball on grass next to restroom door sign
  var figP3 = card(
    '<rect x="16" y="166" width="368" height="30" rx="6" fill="#dcfce7"/>' +
    person(122, 132, 0.95, { cls: 'obj-person', shirt: '#16a34a', pigtails: true }) +
    '<circle cx="192" cy="152" r="16" fill="#f97316" stroke="#9a3412" stroke-width="2.4"/>' +
    '<rect x="298" y="106" width="16" height="62" rx="4" fill="#92400e"/>' +
    '<circle cx="306" cy="78" r="42" fill="#4ade80" stroke="#15803d" stroke-width="2.6"/>', 206);

  // Practice 4 (connect): Morning, noon, afternoon water glasses on a shelf
  var figP4 = card(
    '<rect x="16" y="150" width="368" height="12" rx="5" fill="#94a3b8"/>' +
    A.sunIcon(84, 84, 1.1) + A.waterGlass(200, 124, 1.0, 'mid') +
    '<g transform="translate(314 88)"><path d="M0,-30 A30,30 0 1,0 30,0 A22,22 0 1,1 0,-30 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.4"/></g>', 178);

  // Apply 1 (real-world): Bath soap, clean folded clothes on table
  var figA1 = card(
    '<rect x="16" y="188" width="368" height="20" rx="6" fill="#eff6ff"/>' +
    person(112, 148, 1.15, { cls: 'obj-person', shirt: '#7c3aed' }) +
    A.urinarySystem(272, 106, 0.86, { silhouette: true }), 216);

  // Apply 2 (real-world): Child and parent standing together on floor talking warmly
  var figA2 = card(
    '<rect x="16" y="168" width="368" height="28" rx="6" fill="#eff6ff"/>' +
    person(144, 124, 1.12, { cls: 'obj-person', shirt: '#ea580c', longHair: true }) +
    person(248, 138, 0.86, { cls: 'obj-person', shirt: '#2563eb' }) +
    '<path d="M214,68 L286,68 Q296,68 296,78 L296,94 Q296,104 286,104 L250,104 L236,114 L240,104 L214,104 Q204,104 204,94 L204,78 Q204,68 214,68 Z" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>' +
    '<circle cx="236" cy="86" r="4" fill="#2563eb"/><circle cx="250" cy="86" r="4" fill="#2563eb"/><circle cx="264" cy="86" r="4" fill="#2563eb"/>', 206);

  /* ---------- Option Pictures (160 x 120, matching captions, NO '?' or '+1') ---------- */
  var optStraightBladder = pic(
    A.waterGlass(42, 60, 0.72, 'high') +
    '<path d="M66,60 L92,60" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/><polygon points="90,53 102,60 90,67" fill="#0284c7"/>' +
    '<path d="M108,52 C108,36 144,36 144,52 C144,70 134,82 126,84 C118,82 108,70 108,52 Z" fill="#fde68a" stroke="#b45309" stroke-width="2.6"/>'
  );
  var optBloodKidneys = pic(
    drop(40, 60, 1.15, '#ef4444', '#991b1b') +
    '<path d="M58,60 L78,60" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><polygon points="76,53 86,60 76,67" fill="#ef4444"/>' +
    '<path d="M104,34 C90,34 88,82 106,82 C116,82 116,70 112,64 C109,59 109,53 114,48 C117,43 115,34 104,34 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.2"/>' +
    '<path d="M132,34 C146,34 148,82 130,82 C120,82 120,70 124,64 C127,59 127,53 122,48 C119,43 121,34 132,34 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.2"/>'
  );
  var optStomachStay = pic(
    '<path d="M62,30 C48,30 42,56 54,76 C66,94 104,92 114,72 C122,56 112,38 96,42 C86,44 80,30 62,30 Z" fill="#fecaca" stroke="#dc2626" stroke-width="2.8"/>' +
    drop(80, 62, 1.0, '#38bdf8', '#0369a1')
  );

  var optTwoKidneys = pic(
    '<path d="M62,28 C42,28 40,92 64,92 C78,92 78,76 72,68 C68,61 68,54 74,47 C78,40 76,28 62,28 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.6"/>' +
    '<path d="M98,28 C118,28 120,92 96,92 C82,92 82,76 88,68 C92,61 92,54 86,47 C82,40 84,28 98,28 Z" fill="#c2410c" stroke="#7c2d12" stroke-width="2.6"/>'
  );
  var optBladder = pic(
    '<path d="M52,50 C52,28 108,28 108,50 C108,76 92,90 80,94 C68,90 52,76 52,50 Z" fill="#fde68a" stroke="#b45309" stroke-width="3"/>'
  );
  var optTwoUreters = pic(
    '<path d="M54,22 C58,56 64,74 70,96" fill="none" stroke="#eab308" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M106,22 C102,56 96,74 90,96" fill="none" stroke="#eab308" stroke-width="8" stroke-linecap="round"/>'
  );
  var optUrethra = pic(
    '<path d="M56,34 C56,22 104,22 104,34 C104,50 92,60 80,62 C68,60 56,50 56,34 Z" fill="#fef3c7" stroke="#cbd5e1" stroke-width="2.4"/>' +
    '<line x1="80" y1="62" x2="80" y2="100" stroke="#ea580c" stroke-width="10" stroke-linecap="round"/>'
  );
  var optLooseDrops = pic(
    '<rect x="34" y="20" width="92" height="80" rx="22" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2.4"/>' +
    drop(60, 50, 0.85, '#facc15', '#a16207') + drop(98, 66, 0.85, '#facc15', '#a16207') + drop(74, 80, 0.85, '#facc15', '#a16207')
  );


  var optLessDrop = pic(drop(80, 62, 1.35, '#facc15', '#a16207'));
  var optMoreDrops = pic(
    drop(48, 52, 1.05, '#facc15', '#a16207') + drop(80, 44, 1.05, '#facc15', '#a16207') +
    drop(112, 52, 1.05, '#facc15', '#a16207') + drop(64, 80, 1.05, '#facc15', '#a16207') + drop(96, 80, 1.05, '#facc15', '#a16207')
  );
  var optEqualDrops = pic(
    drop(50, 60, 1.05, '#facc15', '#a16207') +
    '<line x1="72" y1="54" x2="88" y2="54" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
    '<line x1="72" y1="66" x2="88" y2="66" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
    drop(110, 60, 1.05, '#facc15', '#a16207')
  );

  var optPlayWait = pic(
    '<circle cx="54" cy="66" r="22" fill="#f97316" stroke="#9a3412" stroke-width="2.6"/>' +
    clockIcon(110, 62, 0.85)
  );
  var optLowWater = pic(A.waterGlass(80, 62, 1.15, 'low'));
  var optGoAndWash = pic(
    '<rect x="26" y="24" width="48" height="72" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>' +
    T(50, 64, 'WC', 'WC', { size: 22, weight: 800, fill: '#0369a1' }) +
    soapWash(114, 66, 0.85)
  );

  var optOneGlass = pic(A.waterGlass(80, 62, 1.05, 'mid'));
  var optThreeGlasses = pic(
    A.waterGlass(40, 64, 0.72, 'high') + A.waterGlass(80, 64, 0.72, 'high') + A.waterGlass(120, 64, 0.72, 'high')
  );
  var optNightGlass = pic(
    '<g transform="translate(48 64) scale(.85)"><path d="M0,-30 A30,30 0 1,0 30,0 A22,22 0 1,1 0,-30 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.4"/></g>' +
    A.waterGlass(110, 66, 0.95, 'high')
  );

  var optCleanWash = pic(
    soapWash(56, 66, 0.82) +
    '<path d="M92,46 L142,46 L136,84 L122,84 L117,72 L112,84 L98,84 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4"/>'
  );
  var optDampClothes = pic(
    '<path d="M54,36 L106,36 L100,76 L86,76 L80,64 L74,76 L60,76 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.4"/>' +
    drop(64, 92, 0.75, '#38bdf8', '#0369a1') + drop(96, 92, 0.75, '#38bdf8', '#0369a1')
  );

  var optSunday = pic(
    '<path d="M22,40 L74,40 L68,80 L54,80 L48,68 L42,80 L28,80 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4"/>' +
    '<rect x="88" y="18" width="58" height="84" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.6"/><rect x="88" y="18" width="58" height="16" rx="5" fill="#dc2626"/>' +
    T(117, 62, 'CN', 'Sun', { size: 22, weight: 800, fill: INK })
  );
  var optWaitDays = pic(clockIcon(80, 60, 1.5));
  var optHideAlone = pic(person(80, 62, 0.92, { shirt: '#64748b' }));
  var optTellParent = pic(
    person(58, 60, 0.84, { shirt: '#ea580c', longHair: true }) +
    person(108, 70, 0.66, { shirt: '#2563eb' })
  );

  var lesson = {
    id: 's2-urinary',
    version: 1,
    minutes: 15,
    summary: q('Hai quả thận lọc máu tạo nước tiểu, chảy qua ống dẫn xuống bóng đái rồi ra ngoài qua ống đái.', 'Two kidneys filter blood into urine, which flows through ureters to the bladder and out via the urethra.'),
    terms: [
      { vi: 'thận', en: 'kidneys', note: q('Hai quả hình hạt đậu nằm hai bên cột sống, làm nhiệm vụ lọc máu tạo nước tiểu.', 'Two bean-shaped organs beside the spine that filter blood to make urine.') },
      { vi: 'ống dẫn nước tiểu', en: 'ureters', note: q('Hai ống nhỏ dẫn nước tiểu từ thận xuống bóng đái.', 'Two thin tubes carrying urine from the kidneys to the bladder.') },
      { vi: 'bóng đái', en: 'bladder', note: q('Túi chứa nước tiểu trước khi cơ thể thải ra ngoài.', 'A pouch that stores urine before the body lets it out.') },
      { vi: 'ống đái', en: 'urethra', note: q('Ống ngắn đưa nước tiểu từ bóng đái ra ngoài cơ thể.', 'A short tube carrying urine from the bladder out of the body.') }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: q('Cơ quan bài tiết nước tiểu lớp 2', 'Urinary system Grade 2 (Vietnamese)'), url: searchUrl('tự nhiên xã hội lớp 2 cơ quan bài tiết nước tiểu') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cơ quan bài tiết cho trẻ em (tiếng Anh)', 'Urinary system for kids'), url: searchUrl('urinary system for kids kidneys bladder') }
    ],
    steps: {
      hook: {
        scenario: q('Bé Minh vừa uống một cốc nước mát sau giờ ra chơi.', 'Minh just drank a cool glass of water after break.'),
        figure: { svg: figHook, alt: q('Bé Minh đứng cạnh chiếc bàn có cốc nước mát.', 'Minh standing beside a table with a glass of cool water.') },
        prompt: q('Nước uống vào đi tới đâu trước khi thành nước tiểu?', 'Where does drinking water go before becoming urine?'),
        options: [
          { text: q('Chảy thẳng xuống bóng đái', 'Straight to the bladder'), svg: optStraightBladder, alt: q('Cốc nước có mũi tên chỉ thẳng vào bóng đái.', 'Glass of water pointing straight to the bladder.') },
          { text: q('Vào máu rồi qua hai thận', 'Into blood then kidneys'), svg: optBloodKidneys, alt: q('Giọt máu đỏ đi vào hai quả thận hình hạt đậu.', 'Red blood drop going into two bean-shaped kidneys.') },
          { text: q('Ở lại hết trong dạ dày', 'Stays inside the stomach'), svg: optStomachStay, alt: q('Giọt nước nằm yên trong dạ dày.', 'Water drop staying inside the stomach.') }
        ],
        answer: 1,
        reveal: q('Nước uống vào thấm vào máu, rồi máu qua hai quả thận để lọc thành nước tiểu.', 'Drinking water enters the blood, and the two kidneys filter the blood to make urine.')
      },
      explore: {
        intro: q('Con dẫn giọt nước tiểu đi đúng thứ tự rồi đoán xem trời nóng nước tiểu ra sao nhé.', 'Guide the urine drop in order, then predict how urine changes on a hot day.'),
        widget: 's2-urinary/path',
        tasks: [
          { id: 'guide-drop', text: q('Chạm đúng thứ tự 4 bộ phận để dẫn giọt nước tiểu ra ngoài.', 'Tap all 4 organs in order to guide the urine drop out.'), auto: true },
          { id: 'predict-hot', text: q('Mục Đoán trước: đoán trời nóng ra mồ hôi nhiều rồi bấm Xem thử.', 'Predict tab: guess for a hot sweaty day, then tap Check.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bốn bộ phận và việc của thận', 'Four organs and kidney work'), items: [
            { text: q('Có hai thận, hai ống dẫn, bóng đái, ống đái.', 'Two kidneys, two ureters, bladder and urethra.'), svg: chainOrgans, alt: q('Sơ đồ bốn bộ phận của cơ quan bài tiết nước tiểu.', 'Diagram of the four urinary organs.') },
            { text: q('Thận lọc máu, bỏ chất thải tạo nước tiểu.', 'Kidneys filter blood and waste to make urine.'), svg: chainFilter, alt: q('Máu vào hai quả thận được lọc để tạo ra nước tiểu.', 'Blood enters the kidneys and is filtered to make urine.') }
          ] },
          { type: 'check', question: {
            id: 'w-filter', type: 'mcq',
            prompt: q('Bộ phận nào lọc máu để tạo ra nước tiểu?', 'Which organ filters blood to make urine?'),
            figure: { svg: figCheckFilter, alt: q('Sơ đồ cơ quan bài tiết có giọt máu đi vào và giọt nước tiểu đi ra.', 'Urinary diagram with blood entering and urine leaving.') },
            options: [
              { text: q('Hai quả thận', 'The two kidneys'), svg: optTwoKidneys, alt: q('Hai quả thận hình hạt đậu.', 'Two bean-shaped kidneys.'), correct: true, feedback: q('Đúng rồi. Hai quả thận nằm hai bên cột sống về phía lưng làm nhiệm vụ lọc máu.', 'Right. The two kidneys near the back filter blood to make urine.') },
              { text: q('Bóng đái', 'The bladder'), svg: optBladder, alt: q('Túi bóng đái tròn ở phía dưới.', 'Rounded bladder pouch below.'), feedback: q('Bóng đái nằm ở dưới cùng làm nhiệm vụ chứa hay lọc máu nhỉ?', 'Does the bladder down below store urine or filter blood?') },
              { text: q('Hai ống dẫn nước tiểu', 'The two ureters'), svg: optTwoUreters, alt: q('Hai ống nhỏ dài chạy xuống.', 'Two thin tubes running downwards.'), feedback: q('Hai ống dẫn nhỏ chỉ dẫn nước tiểu đi xuống. Bộ phận nào tạo ra giọt nước tiểu trước?', 'Those thin tubes only carry urine down. Which organ makes it first?') }
            ],
            explain: q('Hai quả thận lọc máu, lấy đi chất thải và nước thừa để tạo thành nước tiểu.', 'The two kidneys filter blood, removing waste and excess water to make urine.')
          } },
          { type: 'callout', kind: 'myth', text: q('Nhiều bạn tưởng uống nước xong nước chảy thẳng xuống bóng đái. Thực ra nước vào máu trước rồi qua thận lọc.', 'Many think water flows straight to the bladder. It enters the blood first and is filtered by the kidneys.') },
          { type: 'chain', title: q('Đường ra ngoài và giữ vệ sinh', 'The way out and staying healthy'), items: [
            { text: q('Bóng đái chứa rồi đẩy ra qua ống đái.', 'The bladder stores urine and lets it out.'), svg: chainPath, alt: q('Nước tiểu tập trung ở bóng đái rồi đi ra qua ống đái.', 'Urine collects in the bladder then leaves via the urethra.') },
            { text: q('Uống đủ nước, không nhịn, tắm rửa sạch.', 'Drink enough, do not hold, stay clean.'), svg: chainCare, alt: q('Ba thói quen tốt: cốc nước đầy, không nhịn tiểu và xà phòng rửa sạch.', 'Three healthy habits: full glass, do not hold, soap to stay clean.') }
          ] },
          { type: 'check', question: {
            id: 'w-path', type: 'mcq',
            prompt: q('Từ hai quả thận, nước tiểu theo ống nào xuống bóng đái?', 'From the kidneys, which tube carries urine to the bladder?'),
            figure: { svg: figCheckPath, alt: q('Sơ đồ cơ quan bài tiết có một giọt nước tiểu đang ở thận.', 'Urinary diagram with a drop still at the kidney.') },
            options: [
              { text: q('Qua ống đái', 'Through the urethra'), svg: optUrethra, alt: q('Ống đái ngắn nằm phía dưới bóng đái.', 'Short urethra tube below the bladder.'), feedback: q('Ống đái nằm ở phía trên hay phía dưới bóng đái? Con nhìn lại hình nhé.', 'Is the urethra above or below the bladder? Look at the diagram again.') },
              { text: q('Chảy tự do trong bụng', 'Flows loose in belly'), svg: optLooseDrops, alt: q('Các giọt nước tiểu rơi tự do trong bụng.', 'Urine drops floating loosely in the belly.'), feedback: q('Giữa thận và bóng đái có đường ống nối liền hay không nhỉ?', 'Are there tubes linking the kidneys to the bladder?') },
              { text: q('Qua hai ống dẫn nhỏ', 'Down the two ureters'), svg: optTwoUreters, alt: q('Hai ống dẫn nước tiểu chạy từ thận xuống.', 'Two ureters running down from the kidneys.'), correct: true, feedback: q('Đúng rồi. Hai ống dẫn nước tiểu nối trực tiếp từ hai quả thận xuống bóng đái.', 'Right. The two ureters connect the kidneys straight to the bladder.') }
            ],
            explain: q('Nước tiểu từ hai quả thận theo hai ống dẫn nước tiểu chảy xuống bóng đái.', 'Urine flows from the kidneys down the two ureters into the bladder.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bốn ô: bốn bộ phận bài tiết, thận lọc máu, uống đủ không nhịn tiểu, giữ vệ sinh sạch sẽ.', 'Four boxes: four organs, kidneys filter blood, drink well and do not hold, stay clean.') },
        keyPoints: [
          { text: q('Bốn bộ phận bài tiết.', 'Four urinary organs.'), svg: kpOrgans, alt: q('Sơ đồ bốn bộ phận cơ quan bài tiết.', 'Diagram of four urinary organs.') },
          { text: q('Thận lọc máu tạo nước tiểu.', 'Kidneys filter blood.'), svg: kpFilter, alt: q('Máu vào thận và nước tiểu đi ra.', 'Blood enters kidneys and urine leaves.') },
          { text: q('Uống đủ, không nhịn tiểu.', 'Drink well, never hold.'), svg: kpDrink, alt: q('Cốc nước đầy trong xanh.', 'A full glass of clean water.') },
          { text: q('Tắm sạch, đau báo người lớn.', 'Stay clean, tell adults.'), svg: kpClean, alt: q('Xà phòng và bọt nước sạch sẽ.', 'Soap and clean bubbles.') }
        ],
        links: []
      },
      practice: {
        questions: [
          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('An bảo bóng đái tự tạo ra nước tiểu. An nói đúng không?', 'An says the bladder makes urine by itself. Is An right?'),
            figure: { svg: figP1, alt: q('Sơ đồ cơ quan bài tiết nổi bật phần bóng đái ở phía dưới.', 'Urinary diagram highlighting the bladder pouch below.') },
            options: [
              { text: q('Không, ống đái tạo ra', 'No, the urethra does'), svg: optUrethra, alt: q('Ống đái ngắn nằm dưới bóng đái.', 'Short urethra below the bladder.'), feedback: q('Ống đái ở cuối đường đi. Nước tiểu có từ trước hay tới đó mới có?', 'The urethra is at the very end. Was the urine there already before that?') },
              { text: q('Không, hai thận tạo ra', 'No, the kidneys do'), svg: optTwoKidneys, alt: q('Hai quả thận hình hạt đậu.', 'Two bean-shaped kidneys.'), correct: true, feedback: q('Đúng rồi. Hai quả thận lọc máu tạo nước tiểu, còn bóng đái chỉ chứa.', 'Right. The kidneys make urine from blood, while the bladder only stores it.') },
              { text: q('Đúng, bóng đái tạo ra', 'Yes, the bladder does'), svg: optBladder, alt: q('Bóng đái tròn như chiếc túi.', 'The bladder, shaped like a pouch.'), feedback: q('Bóng đái giống một chiếc túi. Nước tiểu từ đâu chảy xuống túi ấy?', 'The bladder is like a pouch. Where does the urine in it flow from?') }
            ],
            explain: q('Thận lọc máu để tạo nước tiểu; bóng đái chỉ làm nhiệm vụ chứa nước tiểu trước khi thải ra.', 'Kidneys make urine by filtering blood; the bladder only stores it.') },
          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Trời mát, Lan uống thêm hai cốc nước. Nước tiểu sẽ thế nào?', 'On a cool day Lan drinks two extra glasses of water. How will her urine change?'),
            figure: { svg: figP2, alt: q('Trời có mây, Lan đứng cạnh hai cốc nước đầy.', 'A cloudy sky, Lan beside two full glasses of water.') },
            options: [
              { text: q('Nhiều hơn lúc trước', 'More than before'), svg: optMoreDrops, alt: q('Năm giọt nước tiểu.', 'Five drops of urine.'), correct: true, feedback: q('Đúng rồi. Lan uống thêm nước mà ít ra mồ hôi, nên thận lọc ra nhiều nước tiểu hơn.', 'Right. Lan drinks more and sweats little, so her kidneys make more urine.') },
              { text: q('Ít hơn lúc trước', 'Less than before'), svg: optLessDrop, alt: q('Một giọt nước tiểu.', 'One drop of urine.'), feedback: q('Lan ít ra mồ hôi. Nước uống thêm sẽ ra khỏi cơ thể bằng đường nào?', 'Lan sweats little. Which way does the extra water leave the body?') },
              { text: q('Không thay đổi gì', 'No change at all'), svg: optEqualDrops, alt: q('Hai giọt nước tiểu bằng nhau.', 'Two equal drops of urine.'), feedback: q('Con nhớ lại trò Đoán trước: uống ít thì sao? Vậy uống nhiều thì sao?', 'Think of the Predict game: what happened with little water? And with more?') }
            ],
            explain: q('Uống thêm nước mà ít ra mồ hôi thì cơ thể thừa nước, thận tạo ra nhiều nước tiểu hơn.', 'Drinking more while sweating little leaves spare water, so the kidneys make more urine.') },
          { id: 'p-hold', type: 'mcq', kind: 'connect',
            prompt: q('Đang chơi vui mà buồn đi tiểu, con nên làm gì?', 'You need to wee while playing happily. What should you do?'),
            figure: { svg: figP3, alt: q('Bạn nhỏ đang chơi bóng trên bãi cỏ cạnh một cái cây.', 'A child playing with a ball on the grass beside a tree.') },
            options: [
              { text: q('Nhịn tới khi chơi xong', 'Hold it till play ends'), svg: optPlayWait, alt: q('Quả bóng bên cạnh chiếc đồng hồ chờ đợi.', 'A ball beside a waiting clock.'), feedback: q('Nhịn tiểu lâu có tốt cho bóng đái và hai quả thận không?', 'Is holding wee for a long time good for your bladder and kidneys?') },
              { text: q('Uống ít nước lại', 'Drink less water'), svg: optLowWater, alt: q('Cốc nước chỉ có một chút ở đáy.', 'Glass with very little water at the bottom.'), feedback: q('Bóng đái đang đầy rồi. Lúc này cơ thể cần làm gì?', 'The bladder is already full. What does the body need right now?') },
              { text: q('Đi tiểu ngay rồi rửa tay', 'Go wee then wash hands'), svg: optGoAndWash, alt: q('Cửa nhà vệ sinh bên cạnh bánh xà phòng rửa tay.', 'Restroom door beside soap for washing hands.'), correct: true, feedback: q('Đúng rồi. Đi tiểu ngay khi cần và rửa tay sạch sẽ giúp cơ quan bài tiết khoẻ mạnh.', 'Right. Going right away and washing hands keeps your urinary organs healthy.') }
            ],
            explain: q('Không nên nhịn tiểu lâu; cần đi tiểu ngay khi buồn và rửa tay sạch sau đó.', 'Do not hold urine for long; go when needed and wash your hands.') },
          { id: 'p-drink', type: 'mcq', kind: 'connect',
            prompt: q('Mỗi ngày con nên uống nước thế nào để thận khoẻ mạnh?', 'How should you drink water each day to keep your kidneys healthy?'),
            figure: { svg: figP4, alt: q('Mặt trời ở bên trái, mặt trăng ở bên phải, giữa là một cốc nước.', 'The sun on the left, the moon on the right and a glass of water between them.') },
            options: [
              { text: q('Chỉ uống khi thật khát', 'Only when very thirsty'), svg: optOneGlass, alt: q('Chỉ có một cốc nước vơi.', 'Just one half-empty glass of water.'), feedback: q('Đợi đến lúc thật khát mới uống thì cơ thể đã bị thiếu nước chưa?', 'If you wait until very thirsty, is your body already short of water?') },
              { text: q('Uống đều đặn trong ngày', 'Drink regularly all day'), svg: optThreeGlasses, alt: q('Ba cốc nước đầy uống rải đều trong ngày.', 'Three full glasses spread across the day.'), correct: true, feedback: q('Đúng rồi. Uống nước đều đặn cả ngày giúp thận lọc máu nhẹ nhàng hơn.', 'Right. Drinking regularly through the day helps the kidneys filter smoothly.') },
              { text: q('Uống thật nhiều trước ngủ', 'Drink loads at bedtime'), svg: optNightGlass, alt: q('Mặt trăng buổi tối cạnh cốc nước đầy.', 'Night moon beside a full glass of water.'), feedback: q('Ban ngày cơ thể hoạt động nhiều, uống dồn hết vào lúc đi ngủ có hợp lý không?', 'Your body works all day. Is saving all your water for bedtime a good idea?') }
            ],
            explain: q('Uống đủ nước đều đặn trong ngày giúp cơ thể khoẻ và thận lọc chất thải tốt.', 'Drinking water regularly all day keeps the body and kidneys healthy.') }
        ]
      },
      apply: {
        intro: q('Vận dụng cách chăm sóc cơ quan bài tiết nước tiểu vào sinh hoạt hằng ngày.', 'Use what you learned to care for your urinary organs every day.'),
        questions: [
          { id: 'a-care', type: 'mcq', kind: 'real-world',
            prompt: q('Thói quen nào hằng ngày giúp bảo vệ cơ quan bài tiết nước tiểu?', 'Which daily habit helps protect your urinary organs?'),
            figure: { svg: figA1, alt: q('Một bạn nhỏ đứng cạnh sơ đồ cơ quan bài tiết nước tiểu.', 'A child beside a diagram of the urinary organs.') },
            options: [
              { text: q('Tắm rửa, thay đồ lót sạch', 'Wash and wear clean pants'), svg: optCleanWash, alt: q('Xà phòng sạch bên chiếc quần lót xanh sạch sẽ.', 'Clean soap beside fresh blue underwear.'), correct: true, feedback: q('Đúng rồi. Tắm rửa sạch sẽ và thay đồ lót mỗi ngày giúp tránh vi trùng.', 'Right. Washing cleanly and changing underwear daily keeps germs away.') },
              { text: q('Mặc đồ ẩm sau khi tắm', 'Wear damp clothes all day'), svg: optDampClothes, alt: q('Chiếc quần ẩm nhỏ giọt nước.', 'Damp clothes dripping water.'), feedback: q('Đồ ẩm ướt có dễ làm da khó chịu và sinh vi trùng không?', 'Can damp clothes feel uncomfortable and let germs grow?') },
              { text: q('Chỉ thay đồ lót cuối tuần', 'Change pants only on Sundays'), svg: optSunday, alt: q('Quần lót cạnh tờ lịch ngày chủ nhật.', 'Underwear beside a Sunday calendar page.'), feedback: q('Mặc một chiếc quần lót suốt cả tuần thì còn sạch không?', 'Is one pair of underwear still clean after a whole week?') }
            ],
            explain: q('Tắm rửa sạch sẽ và thay đồ lót hằng ngày là thói quen quan trọng để bảo vệ cơ quan bài tiết.', 'Washing cleanly and changing underwear every day protects your urinary organs.') },
          { id: 'a-adult', type: 'mcq', kind: 'real-world',
            prompt: q('Nếu đi tiểu thấy rát hoặc nước tiểu có màu lạ, con nên làm gì?', 'If weeing hurts or urine looks unusual, what should you do?'),
            figure: { svg: figA2, alt: q('Bé đứng nói chuyện với mẹ trong không gian ấm áp.', 'Child talking calmly with Mum.') },
            options: [
              { text: q('Giấu kín không nói với ai', 'Hide it and tell nobody'), svg: optHideAlone, alt: q('Bé đứng một mình giữ kín chuyện.', 'Child standing alone keeping quiet.'), feedback: q('Nếu giấu kín không nói, bố mẹ có biết để giúp con sớm không?', 'If you hide it, will Mum or Dad know to help you early?') },
              { text: q('Chờ vài ngày xem sao', 'Wait a few days'), svg: optWaitDays, alt: q('Chiếc đồng hồ chờ đợi.', 'A clock for waiting.'), feedback: q('Trong lúc chờ, con vẫn bị rát. Ai có thể giúp con sớm hơn?', 'It would still hurt while you wait. Who could help you sooner?') },
              { text: q('Báo ngay cho bố mẹ biết', 'Tell Mum or Dad today'), svg: optTellParent, alt: q('Bé đứng bên cạnh và nói với mẹ.', 'Child standing beside Mum and telling her.'), correct: true, feedback: q('Đúng rồi. Báo ngay cho bố mẹ hoặc thầy cô để được chăm sóc và đi khám kịp thời.', 'Right. Tell Mum, Dad or a teacher straight away so they can help you.') }
            ],
            explain: q('Khi đi tiểu thấy đau rát hoặc nước tiểu có màu lạ, hãy báo ngay cho người lớn biết.', 'If urination hurts or looks unusual, tell a grown-up straight away.') }
        ],
        mission: q('Hôm nay con nhớ uống nước đều trong ngày, không nhịn tiểu và rửa tay sạch sau khi đi vệ sinh nhé.', 'Today, drink water regularly, never hold your wee, and wash your hands after the toilet.')
      },
      review: {
        cards: [
          { id: 'c-organs', front: q('Cơ quan bài tiết nước tiểu gồm những bộ phận nào?', 'What are the four parts of the urinary system?'), back: q('Hai quả thận, hai ống dẫn nước tiểu, bóng đái và ống đái.', 'Two kidneys, two ureters, the bladder and the urethra.'), figure: { svg: kpOrgans, alt: q('Bốn bộ phận của cơ quan bài tiết nước tiểu.', 'Four urinary organs.') } },
          { id: 'c-kidney', front: q('Hai quả thận làm nhiệm vụ gì?', 'What job do the two kidneys do?'), back: q('Lọc máu, loại bỏ chất thải và nước thừa để tạo nước tiểu.', 'Filter blood, removing waste and excess water to make urine.'), figure: { svg: kpFilter, alt: q('Thận lọc máu tạo nước tiểu.', 'Kidneys filter blood.') } },
          { id: 'c-path', front: q('Nước tiểu đi theo thứ tự nào để ra ngoài?', 'In what order does urine leave the body?'), back: q('Thận → ống dẫn nước tiểu → bóng đái → ống đái.', 'Kidneys → ureters → bladder → urethra.') },
          { id: 'c-habits', front: q('Cần làm gì hằng ngày để bảo vệ cơ quan bài tiết?', 'What daily habits protect your urinary organs?'), back: q('Uống đủ nước, không nhịn tiểu, tắm rửa và thay đồ lót sạch.', 'Drink enough water, do not hold wee, wash and wear clean underwear.'), figure: { svg: kpDrink, alt: q('Uống đủ nước mỗi ngày.', 'Drink enough water daily.') } },
          { id: 'c-alert', front: q('Nếu đi tiểu thấy đau rát hoặc màu lạ thì làm sao?', 'What if weeing hurts or looks unusual?'), back: q('Báo ngay cho bố mẹ hoặc người lớn biết.', 'Tell your parents or a grown-up straight away.'), figure: { svg: kpClean, alt: q('Giữ vệ sinh và báo người lớn khi cần.', 'Stay clean and tell a grown-up.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
