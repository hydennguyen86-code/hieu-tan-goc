/* b8-hormones - Human endocrine system (Science 8, Chapter VII, Lesson 38, SGK KHTN 8 KNTT pp. 157-159).
 * Reuses drawing helpers from lessons/b8-hormones/widgets.js so pictures and lab stay consistent.
 * Nguồn y khoa (đọc 24/12/2026; chỉ lấy ý, lời tự viết):
 *   đái tháo đường: https://www.who.int/news-room/fact-sheets/detail/diabetes ; bướu cổ: https://www.nhs.uk/conditions/goitre/
 *   muối biển ít iodine: https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-q-and-a-sea-salt-and-sufficient-iodine-intake
 * Bản 6 (đọc 26/12/2026; chỉ lấy ý, lời và hình tự làm):
 *   OpenStax, Anatomy and Physiology 2e (openstax.org/books/anatomy-and-physiology-2e/pages/…): tuyến không ống dẫn, nhanh/chậm, tế bào đích 17-1;
 *     tuyến yên cỡ hạt đậu, GH, TSH, FSH, LH, ADH 17-3; tuyến giáp hình bướm, iodine, TH, bướu cổ 17-4; adrenaline 17-6; insulin, glucagon,
 *     tuyến tuỵ nằm sau dạ dày 17-9; EPO của thận khi thiếu oxygen trên núi cao 18-3
 *   ADH ban đêm cao hơn, thận tạo ít nước tiểu hơn (Healthwise, trên HealthLink BC): https://www.healthlinkbc.ca/healthwise/antidiuretic-hormone-adh
 *   đái tháo đường típ 1, típ 2 (đọc lại): https://www.who.int/news-room/fact-sheets/detail/diabetes
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-hormones/endocrine-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#475569', BLOOD = '#dc2626', NERVE = '#2563eb',
    HORMONE = '#7c3aed', GREEN = '#15803d', AMBER = '#b45309';

  /* in Vietnamese a number and its unit never part */
  function q(vi, en) { return { vi: vi.replace(/(\d) (m\/s|m|giây)(?![a-zà-ỹ])/g, '$1\u00a0$2'), en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 260;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor || 'middle' }); }

  /* ---------------- real anatomical & physical figures (>=23px) ---------------- */
  var picCompare = pic(D.compareSvg({ fired: true }), 300);
  var picGlands = pic(D.glandsSvg(), 352);
  var picGlucoseHigh = pic(D.glucoseSvg('high'), 288);
  var picGlucoseLow = pic(D.glucoseSvg('low'), 288);

  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function ring(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>'; }

  /* Hook: a sleeper seen from behind, a tiny gland under the brain, the kidneys far below; the way between them is only asked */
  var picHook = pic(
    shape('M330,22 C312,30 312,58 334,64 C318,72 294,60 294,42 C294,24 314,14 330,22 Z', '#fde68a', AMBER, 2.5) +
    ring(96, 52, 34, '#fde8d0', '#d6a77a', 2.5) + shape('M82,84 L82,100 C44,106 24,122 20,150 L20,250 L172,250 L172,150 C168,122 148,106 110,100 L110,84 Z', '#fde8d0', '#d6a77a', 2.5) +
    '<ellipse cx="96" cy="46" rx="24" ry="17" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' + ring(96, 69, 5, HORMONE, '#3b0764', 2) +
    D.kidney(66, 204, 1) + D.kidney(126, 204, -1) +
    '<line x1="96" y1="84" x2="96" y2="116" stroke="' + MUTED + '" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>' +
    '<line x1="96" y1="160" x2="96" y2="196" stroke="' + MUTED + '" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>' +
    T(96, 152, '?', '?', { size: 40, weight: 700, fill: AMBER, anchor: 'middle' }) +
    '<line x1="104" y1="70" x2="188" y2="92" stroke="' + HORMONE + '" stroke-width="2"/>' + lab(196, 100, 'Tuyến ở não', 'Gland near brain', HORMONE, 23, 'start') +
    '<line x1="144" y1="204" x2="188" y2="204" stroke="#b91c1c" stroke-width="2"/>' + lab(196, 208, 'Thận', 'Kidneys', '#b91c1c', 23, 'start'), 262);

  /* ---------- why: one picture for each line ---------- */
  function dots(list) { return list.map(function (p) { return ring(p[0], p[1], 5.5, HORMONE, '#fff', 1.5); }).join(''); }
  function vessel(y, h) { return '<rect class="vessel" x="0" y="' + y + '" width="400" height="' + h + '" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>'; }
  var picRelease = pic(vessel(152, 44) +
    [[150, 74], [184, 58], [218, 74], [168, 98], [204, 100]].map(function (c) { return ring(c[0], c[1], 19, '#ede9fe', HORMONE, 2.5) + ring(c[0], c[1], 6, '#a78bfa', HORMONE, 1.5); }).join('') +
    arrow(166, 122, 150, 150, HORMONE, 4) + arrow(206, 124, 222, 150, HORMONE, 4) + dots([[146, 170], [196, 180], [238, 168], [292, 178], [346, 170]]) +
    lab(250, 70, 'Tuyến', 'Gland', HORMONE, 23, 'start') + lab(60, 140, 'Hormone', 'Hormone', HORMONE) + lab(350, 226, 'Máu', 'Blood', '#b91c1c'), 262);
  var picPituitary = pic(D.glandsSvg({ active: 'pituitary' }), 352);
  /* two kidneys, each with its gland like a cap */
  var picAdrenal = pic('<g transform="translate(100 132) scale(2)">' + D.kidney(0, 0, 1) + '</g><g transform="translate(300 132) scale(2)">' + D.kidney(0, 0, -1) + '</g>' +
    shape('M66,86 L92,50 L118,84 Q92,72 66,86 Z', HORMONE, '#3b0764', 2.5) + shape('M282,84 L308,50 L334,86 Q308,72 282,84 Z', HORMONE, '#3b0764', 2.5) +
    lab(200, 34, 'Tuyến trên thận', 'Adrenal glands', HORMONE) + lab(92, 208, 'Thận', 'Kidneys', '#b91c1c') + arrow(128, 74, 172, 122, HORMONE, 4) + arrow(272, 74, 228, 122, HORMONE, 4) + lab(200, 154, 'Adrenaline', 'Adrenaline', HORMONE), 246);
  var picPancreas = pic(shape('M112,98 C122,74 160,78 188,84 C232,90 280,56 322,54 C344,54 346,76 326,86 C282,108 234,124 194,130 C148,138 104,128 112,98 Z', '#fbbf24', '#92400e', 3) +
    [[170, 102], [214, 104], [258, 88], [300, 72]].map(function (c) { return ring(c[0], c[1], 8, HORMONE, '#3b0764', 2); }).join('') + lab(200, 36, 'Tuyến tuỵ', 'Pancreas', '#92400e') +
    arrow(126, 138, 104, 176, GREEN, 5) + arrow(262, 114, 290, 176, HORMONE, 5) + lab(104, 206, 'Dịch tiêu hoá', 'Digestive juice', GREEN) + lab(296, 206, 'Hormone', 'Hormone', HORMONE), 240);
  var picInsulin = pic(D.glucoseSvg('high', { name: 'Insulin' }), 288), picGlucagon = pic(D.glucoseSvg('low', { name: 'Glucagon' }), 288);
  /* a nerve reaching a muscle: a short burst of pulses */
  var picNerve = pic(ring(52, 92, 22, '#dbeafe', NERVE, 3) + ring(52, 92, 7, NERVE, NERVE, 1) + '<line x1="74" y1="92" x2="316" y2="92" stroke="' + NERVE + '" stroke-width="7"/>' +
    [98, 154, 210, 266].map(function (x) { return '<rect x="' + x + '" y="81" width="42" height="22" rx="9" fill="#dbeafe" stroke="' + NERVE + '" stroke-width="2"/>'; }).join('') +
    shape('M196,66 L182,92 L198,92 L188,120', 'none', AMBER, 5) + shape('M318,92 C328,66 366,66 382,92 C366,118 328,118 318,92 Z', '#fecaca', BLOOD, 2.5) +
    lab(80, 42, 'Xung', 'Impulse', NERVE) + arrow(130, 36, 300, 36, NERVE, 5) + lab(350, 152, 'Cơ', 'Muscle', BLOOD), 186);
  /* the hormone passes two organs in the blood; only one of them answers */
  var picTarget = pic(vessel(112, 40) + dots([[40, 132], [92, 124], [142, 138], [196, 126], [250, 138], [304, 126], [360, 134]]) +
    ring(110, 66, 26, '#e2e8f0', '#64748b', 2.5) + ring(290, 66, 26, '#ddd6fe', HORMONE, 4) + arrow(290, 116, 290, 98, HORMONE, 5) +
    shape('M248,46 L236,38 M246,66 H230 M332,46 L344,38 M334,66 H350', 'none', HORMONE, 4) + lab(110, 190, 'Không đáp ứng', 'No response', '#475569') + lab(292, 190, 'Tế bào đích', 'Target cells', HORMONE), 224);
  var picDiabetes = pic(vessel(72, 76) + [[40, 94], [84, 122], [126, 92], [168, 124], [210, 96], [252, 122], [294, 94], [336, 124], [374, 96], [62, 134], [218, 134], [316, 86]].map(function (c) {
      return '<rect class="glucose" x="' + (c[0] - 7) + '" y="' + (c[1] - 7) + '" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }).join('') +
    lab(200, 32, 'Đường huyết cao', 'High blood sugar', '#b91c1c') + '<rect x="128" y="168" width="14" height="14" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + lab(154, 184, 'glucose', null, INK, 23, 'start'), 206);
  function neck(x, k) {
    return shape('M' + (x - 34) + ',44 V116 C' + (x - 40) + ',134 ' + (x - 70) + ',138 ' + (x - 82) + ',148 H' + (x + 82) + ' C' + (x + 70) + ',138 ' + (x + 40) + ',134 ' + (x + 34) + ',116 V44', '#fde8d0', '#d6a77a', 2.5) +
      '<g class="thyroid" transform="translate(' + x + ' 94) scale(' + k + ')">' + shape('M-18,-14 C-30,-6 -26,18 -12,16 C-6,14 -6,6 0,6 C6,6 6,14 12,16 C26,18 30,-6 18,-14 C10,-10 8,-2 0,-2 C-8,-2 -10,-10 -18,-14 Z', HORMONE, '#3b0764', 2) + '</g>';
  }
  var picThyroid = pic(neck(110, 1) + arrow(140, 96, 212, 96, HORMONE, 5) + lab(234, 104, 'Hormone TH', 'TH hormone', HORMONE, 23, 'start') + lab(110, 182, 'Tuyến giáp', 'Thyroid', HORMONE), 214);
  var picGoitre = pic(neck(104, 1) + neck(296, 1.6) + '<line x1="200" y1="30" x2="200" y2="196" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    lab(104, 182, 'Đủ iodine', 'Enough iodine', GREEN) + lab(296, 182, 'Thiếu iodine', 'Lacking iodine', AMBER), 214);

  /* a2: thyroid in the neck, blood taken from the arm; whether the arm holds thyroid hormone is only asked */
  var picBlood = pic(
    ring(94, 50, 30, '#fde8d0', '#d6a77a', 2.5) + shape('M82,78 L82,98 C48,104 34,116 32,140 L32,214 L156,214 L156,140 C154,116 140,104 106,98 L106,78 Z', '#fde8d0', '#d6a77a', 2.5) +
    shape('M82,84 Q78,96 88,97 Q94,92 100,97 Q110,96 106,84 Q100,91 94,89 Q88,91 82,84 Z', '#8b5cf6', '#4c1d95', 2) +
    shape('M140,128 L228,176 L330,176', 'none', '#d6a77a', 33) + shape('M140,128 L228,176 L330,176', 'none', '#fde8d0', 28) + ring(344, 176, 17, '#fde8d0', '#d6a77a', 2.5) +
    shape('M236,176 L320,176', 'none', '#2563eb', 4) +
    '<rect x="258" y="108" width="20" height="44" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/><rect x="261" y="128" width="14" height="22" rx="3" fill="#dc2626"/>' +
    '<line x1="268" y1="152" x2="272" y2="173" stroke="#334155" stroke-width="3"/><line x1="108" y1="90" x2="160" y2="58" stroke="#6d28d9" stroke-width="2"/>' +
    lab(166, 54, 'Tuyến giáp', 'Thyroid', '#6d28d9', 23, 'start') + lab(292, 130, 'Lấy máu', 'Sample', '#b91c1c', 23, 'start') +
    T(204, 136, '?', '?', { size: 34, weight: 700, fill: HORMONE, anchor: 'middle' }) + lab(270, 222, 'Ở tay cũng có?', 'In the arm too?', INK), 258);

  /* Real medical icons: blood drop + glucose strip (diabetes) vs neck/thyroid (goitre) */
  var picDiseases = pic(
    /* Left: blood drop & sugar dots */
    '<path d="M100,40 C100,40 66,86 66,110 C66,155 134,155 134,110 C134,86 100,40 100,40 Z" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="3"/>' +
    '<circle cx="90" cy="108" r="5" fill="' + BLOOD + '"/><circle cx="110" cy="102" r="5" fill="' + BLOOD + '"/><circle cx="102" cy="122" r="5" fill="' + BLOOD + '"/>' +
    lab(104, 178, 'Đái tháo đường', 'Diabetes', BLOOD, 22) +
    /* Divider */
    '<line x1="200" y1="24" x2="200" y2="150" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    /* Right: neck silhouette + butterfly thyroid */
    '<path d="M276,48 L276,128 Q300,140 324,128 L324,48" fill="#fde7d4" stroke="#d6a77a" stroke-width="3"/>' +
    '<path d="M278,86 Q300,98 322,86 Q318,114 300,104 Q282,114 278,86 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    lab(300, 178, 'Bướu cổ', 'Goitre', AMBER, 23) +
    lab(200, 232, 'Hai rối loạn nội tiết', 'Two endocrine disorders', INK, 23), 270);

  /* Summary visual map (mini icons + short labels >=23px) */
  var mapPic = pic(
    '<circle cx="48" cy="52" r="20" fill="#ede9fe" stroke="' + HORMONE + '" stroke-width="2.5"/>' +
    '<circle cx="48" cy="52" r="7" fill="' + HORMONE + '"/>' +
    lab(78, 54, 'Hormone đi theo máu', 'Hormones travel in blood', HORMONE, 23, 'start') +
    '<path d="M28,120 L68,120" stroke="' + NERVE + '" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="120" r="7" fill="' + NERVE + '"/>' +
    lab(78, 122, 'Thần kinh: nhanh, ngắn', 'Nerves: fast and brief', NERVE, 23, 'start') +
    '<rect x="16" y="176" width="48" height="22" rx="8" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="2.5"/><circle cx="30" cy="187" r="5" fill="' + HORMONE + '"/><circle cx="50" cy="187" r="5" fill="' + HORMONE + '"/>' +
    lab(78, 190, 'Hormone: chậm, kéo dài', 'Hormones: slower, lasting', '#b91c1c', 23, 'start') +
    '<path d="M28,244 Q48,256 68,244 Q66,274 48,262 Q30,274 28,244 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    lab(78, 258, 'Iodine cho tuyến giáp', 'Iodine for the thyroid', GREEN, 23, 'start'), 298);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  function kid(x, y, pose) {
    var head = '<circle cx="' + x + '" cy="' + (y - 52) + '" r="11" fill="#fcd5b4" stroke="#b45309" stroke-width="2"/>';
    var shirt = ' stroke="#2563eb" stroke-width="5" stroke-linecap="round" fill="none"';
    if (pose === 'start')
      return '<g class="kid kid-start">' + head.replace('cx="' + x + '"', 'cx="' + (x + 14) + '"') +
        '<path d="M' + (x + 8) + ',' + (y - 40) + ' L' + (x - 8) + ',' + (y - 14) + '"' + shirt + '/>' +
        '<path d="M' + (x + 4) + ',' + (y - 34) + ' L' + (x + 18) + ',' + y + ' M' + (x - 8) + ',' + (y - 14) + ' L' + (x - 22) + ',' + y + ' M' + (x - 8) + ',' + (y - 14) + ' L' + (x + 4) + ',' + y + '" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none"/></g>';
    return '<g class="kid kid-read">' + head + '<path d="M' + x + ',' + (y - 40) + ' L' + x + ',' + (y - 14) + '"' + shirt + '/>' +
      '<path d="M' + x + ',' + (y - 14) + ' L' + (x + 22) + ',' + (y - 14) + ' L' + (x + 22) + ',' + y + '" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<rect x="' + (x + 8) + '" y="' + (y - 46) + '" width="22" height="16" rx="2" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/>' +
      '<path d="M' + (x - 10) + ',' + (y - 12) + ' L' + (x - 10) + ',' + (y + 4) + ' M' + (x - 14) + ',' + (y - 12) + ' L' + (x + 28) + ',' + (y - 12) + '" stroke="#92400e" stroke-width="3" fill="none"/></g>';
  }
  /* 100 m start line vs reading a story calmly: adrenaline and heart rate are only asked */
  var picCalm = pic(
    '<rect x="14" y="16" width="170" height="128" rx="14" fill="#fef2f2" stroke="' + BLOOD + '" stroke-width="2.5"/>' +
    '<rect x="216" y="16" width="170" height="128" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<line x1="30" y1="130" x2="170" y2="130" stroke="#94a3b8" stroke-width="3"/><line x1="128" y1="118" x2="128" y2="142" stroke="' + INK + '" stroke-width="4"/>' +
    '<g transform="translate(92 130) scale(1.6)">' + kid(0, 0, 'start') + '</g>' + '<g transform="translate(284 132) scale(1.6)">' + kid(0, 0, 'read') + '</g>' +
    arrow(188, 80, 212, 80, MUTED, 4) +
    lab(100, 174, 'Chạy 100 m', '100 m start', BLOOD, 23) + lab(300, 174, 'Đọc truyện', 'Reading', GREEN, 23) +
    lab(200, 232, 'Adrenaline? Nhịp tim?', 'Adrenaline? Heart rate?', HORMONE, 23), 272);
  /* heart rate before, on and after the stage (illustration: no numbers); after sitting down it falls slowly */
  var picStage = (function () {
    var d = 'M56,156 L92,156 C108,156 112,78 128,78 L228,78 C262,78 300,154 372,156';
    return pic(
      '<path d="M50,48 L50,186 L384,186" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
      arrow(50, 58, 50, 42, INK, 2.5) + arrow(370, 186, 386, 186, INK, 2.5) +
      '<line x1="228" y1="54" x2="228" y2="186" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
      '<path class="hr-curve" d="' + d + '" stroke="' + BLOOD + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      lab(62, 22, 'Nhịp tim (minh hoạ)', 'Heart rate (diagram)', BLOOD, 23, 'start') +
      lab(136, 218, 'Sân khấu', 'On stage', HORMONE, 23) + lab(306, 218, 'Ngồi xuống', 'Sitting', GREEN, 23), 260);
  })();
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-hormones',
    version: 6,
    minutes: 30,
    summary: q('Nhận biết 5 tuyến nội tiết chính, hiểu cách hormone đi theo đường máu đến cơ quan đích và phân biệt với đường truyền thần kinh.',
      'Identify 5 main endocrine glands, see how hormones travel in blood to target organs, and compare hormonal with nervous signaling.'),

    terms: [
      { vi: 'tuyến nội tiết', en: 'endocrine gland', note: q('tuyến không có ống dẫn, tiết hormone trực tiếp vào máu', 'ductless gland secreting hormones straight into blood') },
      { vi: 'hormone', en: 'hormone', note: q('chất hoá học đi theo máu tới cơ quan đích để điều hoà hoạt động cơ thể', 'chemical messenger carried in blood to target organs') },
      { vi: 'tuyến tuỵ', en: 'pancreas', note: q('tuyến pha vừa tiết dịch tiêu hoá vừa tiết insulin và glucagon', 'mixed gland making digestive juice plus insulin and glucagon') },
      { vi: 'insulin', en: 'insulin', note: q('hormone hạ đường huyết bằng cách chuyển glucose thành glycogen ở gan', 'hormone lowering blood sugar by storing glucose as liver glycogen') },
      { vi: 'thyroxine (TH)', en: 'thyroxine', note: q('hormone tuyến giáp cần iodine để điều hoà trao đổi chất', 'thyroid hormone needing iodine to regulate metabolism') },
      { vi: 'adrenaline', en: 'adrenaline', note: q('hormone tuyến trên thận tăng nhịp tim và đường huyết khi hồi hộp', 'adrenal hormone raising heart rate and blood sugar under stress') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-16',
        title: { vi: 'Nguyên nhân và cách phòng bệnh đái tháo đường, bướu cổ', en: 'Causes and prevention of diabetes and iodine goiter' },
        url: 'https://www.youtube.com/watch?v=d0MtJZpTlY8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Vai trò của tuyến yên, tuyến giáp và tuyến tụy', en: 'Roles of the pituitary, thyroid, and pancreas glands' },
        url: 'https://www.youtube.com/watch?v=AgEUaSrhDHQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tuyến trên thận, tuyến sinh dục và bệnh về nội tiết', en: 'Adrenal, reproductive glands, and endocrine disorders' },
        url: 'https://www.youtube.com/watch?v=k2a85tsG8Eg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Hormone hoạt động thế nào (tiếng Anh)', 'How does the endocrine system work?'), url: search('how does the endocrine system work animation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Ban ngày, vài tiếng con lại đi tiểu. Ban đêm, nhiều người ngủ một mạch tới sáng. Một phần là nhờ một tuyến nhỏ dưới não: đêm đến, nó gửi thêm tin báo thận giữ nước lại.', 'By day you need to pee every few hours. At night many people sleep right through. This is partly thanks to a small gland under the brain: at night it sends extra word to the kidneys to hold on to water.'),
        figure: { svg: picHook, alt: q('Một người nhìn từ sau lưng: tuyến nhỏ dưới não ở trên, hai quả thận ở dưới, ở giữa là dấu hỏi.', 'A person seen from behind: a small gland under the brain above, two kidneys below, and a question mark between.') },
        prompt: q('Thận nằm tận sau lưng, xa não. Theo con, tin ấy tới thận bằng đường nào?', 'The kidneys are far away, at the back of the body. How do you think the message gets there?'),
        options: [
          { text: q('Trôi theo dòng máu đang chảy khắp cơ thể', 'It drifts in the blood that flows all around the body') },
          { text: q('Chạy theo dây thần kinh, như khi não bảo tay cử động', 'It runs along nerves, as when the brain moves a hand') },
          { text: q('Chảy trong một ống riêng nối thẳng tới thận', 'It flows in its own tube straight to the kidneys') },
          { text: q('Đi cùng thức ăn qua dạ dày và ruột', 'It goes with food through the stomach and gut') }
        ],
        answer: 0,
        reveal: q('Tin ấy là một chất gọi là hormone. Tuyến thả nó thẳng vào máu, máu chảy tới đâu thì nó tới đó. Dây thần kinh cũng đưa tin, nhưng theo cách khác. Vậy khi nào cơ thể dùng cách nào?', 'The message is a substance called a hormone. The gland releases it straight into the blood, and it goes wherever the blood goes. Nerves carry messages too, but in another way. So when does the body use which?')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Pick a question, guess first, then see the result. Only the first guess of each question counts.'),
        widget: 'b8-hormones/endocrine-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Mở **1. Hai tín hiệu**. Đoán đúng ngay lần đầu 3 câu.', 'Open **1. Two signals**. Get 3 questions right on the first guess.') },
          { id: 'compare', auto: true, text: q('Mở **2. Ai lo việc này?**. Đoán đúng ngay lần đầu 4 câu.', 'Open **2. Who handles it?**. Get 4 questions right on the first guess.') },
          { id: 'glands', auto: true, text: q('Mở **3. Tuyến nào?**. Đoán đúng ngay lần đầu 4 câu.', 'Open **3. Which gland?**. Get 4 questions right on the first guess.') },
          { id: 'glucose', auto: true, text: q('Mở **4. Đường huyết**. Đoán đúng ngay lần đầu 4 câu.', 'Open **4. Blood sugar**. Get 4 questions right on the first guess.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Các tuyến gửi tin bằng hormone', 'Glands that send messages with hormones'), items: [
            { svg: picRelease, alt: q('Một cụm tế bào tuyến thả các hạt hormone vào mạch máu bên dưới.', 'A cluster of gland cells releases hormone dots into the blood vessel below.'),
              text: q('**Tuyến nội tiết** không có ống dẫn, nên thả **hormone** thẳng vào máu. Chỉ một lượng rất nhỏ đã có tác dụng.', '**Endocrine glands** have no ducts, so they release **hormones** straight into the blood. A tiny amount is enough to have an effect.') },
            { svg: picPituitary, alt: q('Bản đồ 5 tuyến nội tiết, tuyến yên dưới não được tô đậm.', 'A map of 5 endocrine glands with the pituitary under the brain highlighted.'),
              text: q('**Tuyến yên** tiết hormone tăng trưởng và ra lệnh cho tuyến khác, như bảo **tuyến sinh dục** hoạt động ở tuổi dậy thì.', 'The **pituitary** releases growth hormone and gives orders to other glands, such as telling the **gonads** to work harder at puberty.') },
            { svg: picAdrenal, alt: q('Hai quả thận, trên mỗi quả có một tuyến nhỏ như chiếc mũ.', 'Two kidneys, each with a small gland on top like a cap.'),
              text: q('Con hồi hộp hay gặp nguy hiểm, **tuyến trên thận** tiết thêm **adrenaline**. Cả cơ thể sẵn sàng hành động.', 'When you are nervous or in danger, the **adrenal glands** release more **adrenaline**. Your whole body gets ready to act.') },
            { svg: picPancreas, alt: q('Tuyến tuỵ có hai mũi tên đi ra: dịch tiêu hoá và hormone.', 'The pancreas with two arrows leaving it: digestive juice and hormone.'),
              text: q('**Tuyến tuỵ** làm hai việc nên gọi là tuyến pha: phần ngoại tiết tạo dịch tiêu hoá, phần nội tiết tạo hormone.', 'The **pancreas** is a mixed gland with two jobs: its exocrine part makes digestive juice, its endocrine part makes hormones.') }
          ] },
          { type: 'check', question: { id: 'b8-hm-c1', type: 'mcq', kind: 'explain',
            prompt: q('Ba tuyến sau đều tiết ra một chất. Tuyến nào là tuyến nội tiết?', 'Each of these three glands releases a substance. Which one is an endocrine gland?'),
            options: [
              { text: q('Tuyến nước bọt: đưa nước bọt vào miệng', 'A salivary gland: sends saliva into the mouth'), feedback: q('Nước bọt đi qua ống dẫn vào miệng, nên đây là tuyến ngoại tiết.', 'Saliva runs through a duct into the mouth, so this is an exocrine gland.') },
              { text: q('Tuyến giáp: đưa hormone vào mạch máu', 'The thyroid: sends its hormone into the blood'), correct: true, feedback: q('Hormone vào thẳng máu, không qua ống dẫn nào.', 'The hormone goes straight into blood, with no duct.') },
              { text: q('Tuyến mồ hôi: đưa mồ hôi ra mặt da', 'A sweat gland: sends sweat out onto the skin'), feedback: q('Mồ hôi đi qua ống dẫn ra mặt da, nên đây là tuyến ngoại tiết.', 'Sweat travels through a duct to the skin surface, so this is an exocrine gland.') }
            ],
            explain: q('Muốn biết là tuyến nào, hãy hỏi: chất tiết ra đi đâu trước? Vào máu là nội tiết; qua ống dẫn là ngoại tiết.', 'To tell them apart, ask where the substance goes first. Into the blood means endocrine; through a duct means exocrine.') } },
          { type: 'chain', title: q('Đường huyết và hai loại tín hiệu', 'Blood sugar and two kinds of signal'), items: [
            { svg: picInsulin, alt: q('Tuyến tuỵ thả insulin vào máu nhiều glucose; mũi tên chỉ glucose được cất vào gan.', 'The pancreas releases insulin into blood full of glucose; an arrow shows glucose stored in the liver.'),
              text: q('Ăn xong, đường huyết tăng. Tuyến tuỵ tiết **insulin**, gan cất bớt glucose, đường huyết hạ xuống.', 'After a meal, blood sugar rises. The pancreas releases **insulin**, the liver stores some glucose, and blood sugar comes down.') },
            { svg: picGlucagon, alt: q('Tuyến tuỵ thả glucagon vào máu ít glucose; mũi tên chỉ gan đưa glucose ra máu.', 'The pancreas releases glucagon into blood with little glucose; an arrow shows the liver letting glucose out.'),
              text: q('Lúc đói, tuyến tuỵ tiết **glucagon**. Gan đưa glucose ra, nên giữa hai bữa con vẫn có sức học.', 'When you are hungry, the pancreas releases **glucagon**. The liver lets glucose out, so you still have energy between meals.') },
            { svg: picNerve, alt: q('Một dây thần kinh có xung chạy tới cơ.', 'A nerve with an impulse running to a muscle.'),
              text: q('**Thần kinh** gửi xung theo dây tới đúng một nơi. Xung tới **rất nhanh** và tác dụng cũng hết nhanh.', '**Nerves** send impulses along a line to one place. They arrive **very fast**, and their effect ends quickly too.') },
            { svg: picTarget, alt: q('Hormone trôi trong máu qua hai cơ quan, chỉ một cơ quan đáp ứng.', 'Hormones drift in the blood past two organs, and only one of them responds.'),
              text: q('**Hormone** theo **máu** đi khắp nơi: tới chậm hơn, tác dụng kéo dài hơn. Chỉ **tế bào đích** đáp ứng.', '**Hormones** go everywhere in the **blood**: they arrive later and act for longer. Only **target cells** respond.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hormone chậm nên kém quan trọng”?** Không phải. Thần kinh lo việc gấp, còn hormone giữ cơ thể ổn định suốt ngày đêm.', '**“Hormones are slow, so they matter less”?** No. Nerves handle urgent jobs, while hormones keep the body steady day and night.') },
          { type: 'check', question: { id: 'b8-hm-c2', type: 'mcq', kind: 'explain',
            prompt: q('Hormone theo máu đi khắp cơ thể. Vì sao chỉ một số cơ quan đáp ứng với nó?', 'Hormones travel all over the body in blood. Why do only some organs respond to a given one?'),
            options: [
              { text: q('Vì máu chỉ chảy tới đúng những cơ quan đó', 'Because the blood flows only to those organs'), feedback: q('Máu chảy tới mọi cơ quan. Con tìm điều khác nhau ở chính các cơ quan.', 'Blood flows to every organ. Look for a difference in the organs themselves.') },
              { text: q('Vì chỉ tế bào đích có chỗ nhận hormone đó', 'Because only target cells can receive it'), correct: true, feedback: q('Chỗ nhận (thụ thể) khớp với từng hormone, giống ổ khoá với chìa khoá.', 'The receiving spot (receptor) fits its hormone, like a lock and its key.') },
              { text: q('Vì dây thần kinh dẫn hormone tới đúng nơi', 'Because nerves guide the hormone to its place'), feedback: q('Dây thần kinh dẫn xung điện, không dẫn hormone.', 'Nerves carry electrical impulses, not hormones.') }
            ],
            explain: q('Nhờ có chỗ nhận riêng, một lượng hormone rất nhỏ trong máu vẫn tác động đúng cơ quan.', 'Thanks to these special receivers, a tiny amount of hormone in the blood still acts on the right organ.') } },
          { type: 'chain', title: q('Khi hormone bị thiếu', 'When a hormone runs short'), items: [
            { svg: picDiabetes, alt: q('Mạch máu có rất nhiều hạt glucose.', 'A blood vessel with a great many glucose grains.'),
              text: q('**Đái tháo đường**: cơ thể thiếu **insulin** hoặc dùng insulin kém, đường huyết cao. Người bệnh theo dõi cùng bác sĩ.', '**Diabetes**: the body has too little **insulin** or uses it poorly, so blood sugar is high. A doctor helps manage it.') },
            { svg: picThyroid, alt: q('Tuyến giáp hình con bướm ở phía trước cổ, thả ra hormone TH.', 'The butterfly-shaped thyroid at the front of the neck, releasing the hormone TH.'),
              text: q('**Tuyến giáp** ở trước cổ dùng **iodine** để tạo hormone **TH**. TH chỉnh tốc độ cơ thể dùng năng lượng.', 'The **thyroid**, at the front of the neck, uses **iodine** to make the hormone **TH**. TH sets how fast the body uses energy.') },
            { svg: picGoitre, alt: q('Hai cái cổ: tuyến giáp thường khi đủ iodine, tuyến giáp to ra khi thiếu iodine lâu ngày.', 'Two necks: a usual thyroid with enough iodine, and a swollen one after a long lack of iodine.'),
              text: q('Thiếu iodine lâu ngày là một nguyên nhân khiến tuyến giáp to ra, gọi là **bướu cổ**. Muối iodine giúp phòng tránh.', 'A long lack of iodine is one cause of a swollen thyroid, called **goitre**. Iodised salt helps prevent it.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Ăn cân đối, vận động giúp **giảm nguy cơ** đái tháo đường típ 2. Típ 1 không do ăn đồ ngọt và không phải lỗi của ai. Con lo thì hỏi bác sĩ.', 'Balanced meals and exercise **lower the risk** of type 2 diabetes. Type 1 is not caused by sweets and is nobody’s fault. If you worry, ask a doctor.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bốn ý: hormone đi theo máu; thần kinh nhanh, ngắn; hormone chậm, kéo dài; iodine cho tuyến giáp.', 'Four ideas: hormones travel in blood; nerves are fast and brief; hormones are slower and lasting; iodine for the thyroid.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGlands, alt: q('Năm tuyến nội tiết chính.', 'Five main endocrine glands.'), text: q('Tuyến nội tiết không ống dẫn, tiết hormone vào máu.', 'Endocrine glands are ductless and release hormones into blood.') },
          { svg: picCompare, alt: q('So sánh thần kinh và nội tiết.', 'Comparing nervous and endocrine signaling.'), text: q('Thần kinh nhanh, ngắn; nội tiết chậm hơn, kéo dài.', 'Nerves act fast and briefly; hormones slower and longer.') },
          { svg: picGlucoseLow, alt: q('Điều hoà đường huyết ở gan và tuyến tuỵ.', 'Blood sugar balance in pancreas and liver.'), text: q('Insulin hạ đường huyết; glucagon nâng đường huyết.', 'Insulin lowers blood sugar; glucagon raises blood sugar.') },
          { svg: picDiseases, alt: q('Giọt máu có đường và tuyến giáp ở cổ.', 'A drop of blood with sugar, and the thyroid in the neck.'), text: q('Iodine cần cho tuyến giáp; ăn cân đối, vận động tốt cho đường huyết.', 'The thyroid needs iodine; balanced meals and exercise help blood sugar.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Hệ tuần hoàn vận chuyển hormone từ các tuyến nội tiết theo dòng máu đi khắp cơ thể đến đúng cơ quan đích.', 'Blood circulation carries hormones from endocrine glands to their target organs.') },
          { lesson: 'b8-nerves-senses', note: q('Hệ thần kinh và hệ nội tiết phối hợp chặt chẽ để điều khiển cả phản ứng tức thì lẫn quá trình lâu dài.', 'The nervous and endocrine systems coordinate both instant reflexes and long-term regulation.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-hm-p1', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử ống dẫn từ tuyến tuỵ tới ruột non bị tắc. Việc nào của tuyến tuỵ bị cản trở trước hết?', 'Suppose the duct from the pancreas to the small intestine is blocked. Which job of the pancreas is stopped first?'),
            options: [
              { text: q('Đưa insulin vào máu sau bữa ăn', 'Sending insulin into blood after meals'), feedback: q('Insulin vào thẳng máu, không đi qua ống dẫn này.', 'Insulin goes straight into the blood, not through this duct.') },
              { text: q('Đưa dịch tiêu hoá vào ruột non', 'Sending digestive juice to the intestine'), correct: true, feedback: q('Dịch tiêu hoá là phần ngoại tiết, phải đi qua ống dẫn.', 'Digestive juice is the exocrine part and has to use the duct.') },
              { text: q('Đưa glucagon vào máu lúc đói', 'Sending glucagon into blood when hungry'), feedback: q('Glucagon là hormone nên cũng vào thẳng máu.', 'Glucagon is a hormone, so it also goes straight into the blood.') }
            ],
            explain: q('Tuyến tuỵ là tuyến pha: phần ngoại tiết cần ống dẫn, phần nội tiết thì không. Đau bụng dữ dội là lúc phải báo ngay người lớn để đi khám.', 'The pancreas is a mixed gland: the exocrine part needs a duct, the endocrine part does not. Severe tummy pain means telling an adult at once and seeing a doctor.') },

          { id: 'b8-hm-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Trước vạch xuất phát, adrenaline làm tim đập nhanh và đường huyết tăng. Đường huyết tăng có ích gì cho cuộc chạy?', 'At the starting line, adrenaline speeds up the heart and raises blood sugar. How does the extra blood sugar help the run?'),
            options: [
              { text: q('Làm máu đặc hơn để tim đỡ phải bơm', 'It thickens blood so the heart pumps less'), feedback: q('Khi chạy, tim phải bơm nhiều hơn chứ không ít đi. Con nghĩ xem glucose dùng để làm gì.', 'During a run the heart pumps more, not less. Think about what glucose is used for.') },
              { text: q('Cơ có sẵn glucose để lấy năng lượng', 'Muscles have glucose ready for energy'), correct: true, feedback: q('Cơ co mạnh cần nhiều năng lượng, và máu mang glucose tới ngay cho cơ.', 'Hard-working muscles need a lot of energy, and blood brings them glucose right away.') },
              { text: q('Làm mát cơ thể nên chạy không toát mồ hôi', 'It cools the body so runners do not sweat'), feedback: q('Đường huyết không làm mát cơ thể. Khi chạy ta vẫn đổ mồ hôi.', 'Blood sugar does not cool the body. We still sweat when we run.') }
            ],
            explain: q('Adrenaline chuẩn bị cho cơ thể vận động mạnh: tim đưa nhiều máu hơn, đường thở dãn rộng, máu có thêm glucose.', 'Adrenaline readies the body for hard effort: the heart sends more blood, the airways widen, and the blood carries more glucose.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-hm-whatif-calm-reading', 'what-if', q('Trước vạch xuất phát 100 m, tuyến trên thận tăng tiết adrenaline làm tim đập nhanh. Nếu đổi sang lúc ngồi đọc truyện thư thái ở nhà, lượng adrenaline và nhịp tim thế nào?', 'At a 100 m starting line, adrenal glands release extra adrenaline and speed up the heart. If instead you sit calmly reading a story at home, what happens to adrenaline and heart rate?'),
            { svg: picCalm, alt: q('So sánh lúc chuẩn bị chạy 100 m bên trái với lúc ngồi đọc truyện thư thái có dấu hỏi về adrenaline và nhịp tim bên phải.', 'Comparison of preparing for a 100 m sprint on the left versus reading calmly with adrenaline and heart rate marked ? on the right.') }, [
              [q('Lượng adrenaline thấp hơn và nhịp tim đập êm, chậm lại', 'Adrenaline stays lower and the heart beats calmly and more slowly'), q('Không hồi hộp, không sắp chạy thì tuyến trên thận tiết ít đi, và tim không bị giục nữa.', 'With no nerves and no race ahead, the adrenal glands release less, and nothing urges the heart on.')],
              [q('Lượng adrenaline vẫn cao và tim vẫn đập dồn dập như cũ', 'Adrenaline stays just as high and the heart keeps racing'), q('Ở vạch xuất phát, điều gì khiến tuyến trên thận tăng tiết? Ngồi đọc truyện có điều đó không?', 'What made the adrenal glands release more at the starting line? Is it there when you read?')],
              [q('Adrenaline giảm xuống nhưng tim lại đập nhanh hơn trước', 'Adrenaline goes down, yet the heart beats faster than before'), q('Adrenaline giục tim. Bớt lời giục thì tim có lí do gì để đập nhanh thêm không?', 'Adrenaline urges the heart on. With less urging, does the heart have a reason to speed up?')]
            ], q('Khi ngồi đọc truyện thư thái, tuyến trên thận tiết ít adrenaline hơn so với lúc hồi hộp trước vạch xuất phát nên nhịp tim đập chậm, ổn định.', 'While reading calmly, the adrenal glands release less adrenaline than at a race start, keeping the heartbeat slower and steady.')),

          { id: 'b8-hm-p3', type: 'mcq', kind: 'explain',
            prompt: q('Người ta đo máu một người khoẻ sau bữa cơm. Đường huyết tăng, rồi hormone A của tuyến tuỵ tăng, sau đó đường huyết giảm dần. Hormone A là chất nào?', 'Blood is tested after a healthy person\'s meal. Glucose rises, then hormone A from the pancreas rises, and after that glucose slowly falls. What is hormone A?'),
            options: [
              { text: q('Glucagon', 'Glucagon'), feedback: q('Glucagon tăng khi đói và làm đường huyết tăng, ngược với dữ kiện.', 'Glucagon rises when we are hungry and raises blood glucose, the opposite of this data.') },
              { text: q('Insulin', 'Insulin'), correct: true, feedback: q('Hormone A xuất hiện khi đường huyết cao, và sau đó đường huyết giảm: đúng việc của insulin.', 'Hormone A appears when glucose is high, and glucose then falls: that is insulin\'s job.') },
              { text: q('Adrenaline', 'Adrenaline'), feedback: q('Adrenaline do tuyến trên thận tiết ra, và nó làm đường huyết tăng.', 'Adrenaline comes from the adrenal glands, and it raises blood glucose.') }
            ],
            explain: q('Insulin giúp tế bào nhận glucose và gan cất phần dư. Khi đường huyết đã hạ, tuyến tuỵ cũng tiết ít insulin đi.', 'Insulin helps cells take in glucose and the liver store the extra. Once glucose has come down, the pancreas also releases less insulin.') },

          { id: 'b8-hm-p4', type: 'mcq', kind: 'explain',
            prompt: q('Thủ môn bật người bắt bóng. Giả sử não cách cơ 1 m, xung thần kinh đi 50 m/s, máu chảy 0,25 m/s. Vì sao cơ thể dùng thần kinh?', 'A goalkeeper dives for the ball. Suppose brain to muscle is 1 m, impulses travel 50 m/s and blood flows 0.25 m/s. Why does the body use nerves here?'),
            options: [
              { text: q('Vì máu không chảy tới cơ đang co', 'Because blood cannot reach working muscles'), feedback: q('Máu vẫn tới cơ, còn nhiều hơn lúc nghỉ. Vấn đề là thời gian.', 'Blood does reach muscles, even more than at rest. The issue is time.') },
              { text: q('Vì xung mất 0,02 giây, máu mất 4 giây', 'Because impulses need 0.02 s and blood 4 s'), correct: true, feedback: q('1 : 50 = 0,02 giây, còn 1 : 0,25 = 4 giây. Sau 4 giây bóng đã vào lưới.', '1 ÷ 50 = 0.02 s, while 1 ÷ 0.25 = 4 s. After 4 s the ball is already in the net.') },
              { text: q('Vì xung mất 50 giây, máu mất 0,25 giây', 'Because impulses need 50 s and blood 0.25 s'), feedback: q('50 và 0,25 là tốc độ (m/s), không phải thời gian. Thời gian bằng quãng đường chia tốc độ.', '50 and 0.25 are speeds (m/s), not times. Time is distance divided by speed.') }
            ],
            explain: q('Việc cần nhanh thì dùng thần kinh. Việc không gấp, như giữ đường huyết ổn định, thì hormone tới chậm vài giây cũng không sao.', 'Urgent jobs use nerves. For unhurried ones, such as keeping blood sugar steady, it does not matter if hormones arrive a few seconds later.') },

          { id: 'b8-hm-p5', type: 'mcq', kind: 'explain',
            prompt: q('Quá trình nào dưới đây thể hiện rõ nhất vai trò điều hoà lâu dài của hệ nội tiết?', 'Which process best illustrates long-term regulation by the endocrine system?'),
            options: [
              { text: q('Chớp mắt khi có hạt bụi bay sát hàng mi', 'Blinking as a speck of dust nears your lashes'), feedback: q('Chớp mắt tránh bụi diễn ra trong tích tắc nhờ phản xạ thần kinh.', 'Blinking at dust is a split-second nervous reflex.') },
              { text: q('Chiều cao tăng dần qua nhiều năm', 'Growing taller little by little over years'), correct: true, feedback: q('Hormone tăng trưởng tác động đều đặn trong nhiều năm. Mỗi bạn lớn nhanh chậm một khác, đều bình thường.', 'Growth hormone acts steadily over many years. Everyone grows at a different pace, and that is normal.') },
              { text: q('Quay đầu lại khi nghe tiếng còi xe lớn', 'Turning your head at the sound of a horn'), feedback: q('Quay đầu theo tiếng còi là phản ứng tức thời của tai và hệ thần kinh.', 'Turning toward a horn is an instant nervous-sensory response.') }
            ],
            explain: q('Những thay đổi kéo dài nhiều năm như tăng trưởng chiều cao do hormone (hormone tăng trưởng, hormone sinh dục) điều hoà.', 'Changes that take years, such as growing taller, are regulated by hormones (growth hormone and sex hormones).') },

          { id: 'b8-hm-p6', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nói: “Cổ bà Sáu to ra là do thiếu iodine, cứ ăn thật nhiều muối iodine là khỏi.” Lan sai ở đâu?', 'Lan says: "Mrs Sau\'s neck is swollen from lack of iodine, so lots of iodised salt will cure it." Where is Lan wrong?'),
            options: [
              { text: q('Bướu cổ có nhiều nguyên nhân, cần bác sĩ khám', 'Goitre has several causes, so a doctor must check'), correct: true, feedback: q('Thiếu iodine chỉ là một nguyên nhân. Nếu do nguyên nhân khác, thêm iodine có thể không giúp mà còn hại.', 'Low iodine is only one cause. If the cause is different, extra iodine may not help and can do harm.') },
              { text: q('Iodine chỉ cần cho xương, không cần cho tuyến giáp', 'Iodine is needed only by bones, not by the thyroid'), feedback: q('Tuyến giáp cần iodine để tạo hormone. Xương thì cần calcium.', 'The thyroid needs iodine to make its hormone. Bones need calcium.') },
              { text: q('Chỉ cần ăn muối hạt to thay cho muối iodine', 'Coarse salt should be used instead of iodised salt'), feedback: q('Muối hạt thường có rất ít iodine, và ăn nhiều muối nào cũng không tốt.', 'Ordinary coarse salt has very little iodine, and too much of any salt is unhealthy.') }
            ],
            explain: q('Thấy cổ to ra, việc đúng là đi khám. Khó thở hay nuốt vướng thì phải đi ngay.', 'If a neck looks swollen, the right step is a check-up. Trouble breathing or swallowing means going at once.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về hormone và tuyến nội tiết để giải thích các tình huống sức khoẻ thực tế.',
          'Apply what you learned about hormones and endocrine glands to real health situations.'),
        figure: { svg: picDiseases, alt: q('Minh hoạ rối loạn đường huyết và tuyến giáp.', 'Illustration of diabetes and goitre.') },
        questions: [
          { id: 'b8-hm-a1', type: 'mcq', kind: 'what-if',
            prompt: q('Khi cơ thể có quá ít insulin, đường huyết cao mà người vẫn mệt vì tế bào thiếu năng lượng. Vì sao lại như vậy?', 'When the body has too little insulin, blood sugar is high, yet the person is tired because cells lack energy. How can that be?'),
            options: [
              { text: q('Vì đường trong máu không chứa năng lượng', 'Because sugar in blood holds no energy'), feedback: q('Glucose chính là nguồn năng lượng của tế bào. Vậy vì sao đường nhiều mà tế bào vẫn đói?', 'Glucose is the cells\' fuel. So why do the cells go hungry when there is plenty of it?') },
              { text: q('Vì glucose ở lại máu, khó vào tế bào', 'Because glucose stays in blood, not in cells'), correct: true, feedback: q('Insulin giúp glucose vào tế bào. Thiếu insulin thì máu thừa đường mà tế bào lại thiếu.', 'Insulin helps glucose enter cells. Without enough of it, blood has too much sugar while cells go short.') },
              { text: q('Vì insulin là chất cho tế bào năng lượng', 'Because insulin itself is the cells\' fuel'), feedback: q('Insulin là tín hiệu, không phải chất đốt. Chất cho năng lượng là glucose.', 'Insulin is a signal, not a fuel. The fuel is glucose.') }
            ],
            explain: q('Đái tháo đường típ 1 không do ăn đồ ngọt và không phải lỗi của ai. Người bệnh vẫn học, vẫn chơi được khi theo hướng dẫn của bác sĩ.', 'Type 1 diabetes is not caused by eating sweets and is nobody\'s fault. People who have it can study and play while following their doctor\'s plan.') },

          { id: 'b8-hm-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picBlood, alt: q('Tuyến giáp ở cổ; lấy máu ở cánh tay, có dấu hỏi ở giữa.', 'The thyroid in the neck; blood taken from the arm, with a question mark between.') },
            prompt: q('Tuyến giáp ở cổ, nhưng muốn đo hormone tuyến giáp, y tá chỉ lấy một ít máu ở cánh tay. Vì sao làm vậy được?', 'The thyroid is in the neck, but to measure its hormone a nurse just takes a little blood from the arm. Why does that work?'),
            options: [
              { text: q('Vì ở cánh tay cũng có một tuyến giáp nhỏ', 'Because the arm has a small thyroid gland too'), feedback: q('Mỗi người chỉ có một tuyến giáp, ở phía trước cổ.', 'Each person has one thyroid, at the front of the neck.') },
              { text: q('Vì máu ở tay cũng chở hormone của tuyến giáp', 'Because blood in the arm holds the hormone too'), correct: true, feedback: q('Tuyến giáp đưa hormone vào máu, máu chảy vòng khắp người nên ở tay cũng có.', 'The thyroid puts its hormone into the blood, which circulates everywhere, including the arm.') },
              { text: q('Vì dây thần kinh đưa hormone xuống tay', 'Because nerves bring the hormone to the arm'), feedback: q('Dây thần kinh dẫn xung điện. Con nhớ lại: hormone rời tuyến thì vào đâu?', 'Nerves carry electrical impulses. Recall where a hormone goes when it leaves its gland.') }
            ],
            explain: q('Hệ tuần hoàn là đường đi chung của hormone. Nhờ vậy một mẫu máu nhỏ cho bác sĩ biết các tuyến nội tiết đang làm việc ra sao.', 'Circulation is the shared road for hormones, so one small blood sample can tell a doctor how the endocrine glands are working.') },

          { id: 'b8-hm-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Sơn ở vùng núi, lâu nay nấu ăn bằng muối thường. Bác sĩ khuyên cả nhà dùng muối iodine. Nhà Sơn nên làm thế nào?', 'Son\'s family lives in the mountains and has always cooked with plain salt. Their doctor advises iodised salt. What should they do?'),
            options: [
              { text: q('Thay muối thường bằng muối iodine, nêm như cũ hoặc nhạt hơn', 'Swap plain salt for iodised, using the same amount or less'), correct: true, feedback: q('Chỉ cần đổi loại muối. Lượng muối không tăng nên vẫn tốt cho tim và thận.', 'Only the kind of salt changes. The amount does not go up, so it is still kind to heart and kidneys.') },
              { text: q('Dùng muối iodine và nêm mặn gấp đôi cho đủ iodine', 'Use iodised salt and double the amount to get enough iodine'), feedback: q('Ăn mặn gấp đôi hại cho huyết áp và thận. Lượng bình thường đã có thêm iodine rồi.', 'Doubling salt harms blood pressure and kidneys. The usual amount already adds iodine.') },
              { text: q('Đổi sang muối biển hạt to, vì biển nào cũng nhiều iodine', 'Change to coarse sea salt, since the sea is full of iodine'), feedback: q('Muối biển không bổ sung iodine thường có rất ít iodine. Phải xem chữ "iodine" trên gói.', 'Sea salt without added iodine usually has very little. Look for "iodised" on the packet.') }
            ],
            explain: q('Cá biển, trứng và sữa cũng có iodine. Người đang có bệnh tuyến giáp thì hỏi bác sĩ trước khi đổi.', 'Sea fish, eggs and milk also contain iodine. Anyone with a thyroid condition should ask a doctor before changing.') },

          { id: 'b8-hm-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Một quảng cáo viết: “Uống trà này mỗi ngày, chắc chắn không bị đái tháo đường típ 2.” Nhận xét nào hợp lí nhất?', 'An advert says: "Drink this tea every day and you will certainly never get type 2 diabetes." Which comment is most sensible?'),
            options: [
              { text: q('Không tin: không gì chắc chắn 100%, lối sống chỉ giảm nguy cơ', 'Doubt it: nothing is 100% sure, and habits only lower the risk'), correct: true, feedback: q('Ăn cân đối và vận động giúp giảm nguy cơ, nhưng gen và tuổi tác cũng góp phần. Không món nào ngăn được chắc chắn.', 'Balanced meals and activity lower the risk, but genes and age also matter. No single product can guarantee it.') },
              { text: q('Tin được: trà là thực vật nên uống bao nhiêu cũng tốt', 'Trust it: tea comes from plants, so any amount is good for you'), feedback: q('Có nguồn gốc thực vật không có nghĩa là chữa hay ngừa được bệnh.', 'Coming from a plant does not mean it cures or prevents disease.') },
              { text: q('Tin được một nửa: uống trà rồi thì không cần vận động nữa', 'Half true: with the tea, you no longer need to exercise'), feedback: q('Vận động giúp tế bào dùng glucose tốt hơn. Trà không thay được việc đó.', 'Exercise helps cells use glucose better. Tea cannot replace that.') }
            ],
            explain: q('Gặp chữ "chắc chắn khỏi", "chắc chắn không bị" về sức khoẻ thì nên nghi ngờ và hỏi bác sĩ.', 'When a health claim says "certain cure" or "never get", be doubtful and ask a doctor.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-hm-apply-stage-adrenaline', 'real-world', q('Trước khi lên sân khấu, Nam hồi hộp nên tim đập nhanh. Thuyết trình xong, ngồi xuống rồi mà vài phút sau tim mới êm lại. Lí do nào hợp lí nhất?', 'Before going on stage Nam is nervous and his heart races. After he sits back down, it takes a few minutes to calm. Which reason fits best?'),
            { svg: picStage, alt: q('Đồ thị minh hoạ nhịp tim tăng cao khi lên sân khấu thuyết trình và hạ dần đều trong vài phút sau khi ngồi xuống.', 'Illustrative graph showing heart rate rising on stage and declining gradually over several minutes after sitting down.') }, [
              [q('Adrenaline trong máu vẫn tác dụng thêm vài phút rồi mới giảm dần', 'Adrenaline already in the bloodstream keeps acting for several minutes before fading'), q('Hết hồi hộp rồi nhưng adrenaline đã tiết ra vẫn còn trong máu, nên tim chưa dịu ngay.', 'The nerves are over, but the adrenaline already released is still in the blood, so the heart does not settle at once.')],
              [q('Insulin từ tuyến tuỵ vẫn còn trong máu nên làm tim đập nhanh', 'Insulin from the pancreas is still in the blood and keeps making the heart race'), q('Insulin giúp hạ đường huyết, không phải hormone làm tim đập nhanh khi hồi hộp.', 'Insulin helps lower blood sugar. It is not the hormone that speeds the heart when we are nervous.')],
              [q('Ngồi xuống thì tim phải bơm mạnh hơn nhiều so với lúc đứng', 'Sitting down makes the heart pump much harder than standing on stage does'), q('Ngồi nghỉ thì tim làm việc nhẹ hơn. Con nghĩ xem lúc hồi hộp, thứ gì đã giục tim.', 'Sitting is easier on the heart. Think about what urged it on while he was nervous.')]
            ], q('Adrenaline đã vào máu thì cần vài phút mới giảm. Hồi hộp trước đám đông là bình thường; hít thở chậm giúp con bình tĩnh lại.', 'Once in the blood, adrenaline takes a few minutes to fade. Feeling nervous in front of people is normal; slow breathing helps you settle.'))
        ],
        mission: q('Con kiểm tra lọ muối gia đình xem có ghi "muối iodine" không, nhớ nhắc cả nhà ăn vừa mặn và hạn chế nước ngọt đóng chai trong tuần này.',
          'Check whether your kitchen salt says "iodised salt", remember to keep salt intake moderate, and limit sugary drinks this week.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'hormone-path', front: q('Hormone từ tuyến nội tiết đi đến cơ quan đích bằng đường nào?', 'How do hormones reach their target organs?'),
            back: q('Tiết trực tiếp vào máu và theo hệ tuần hoàn tới cơ quan đích (tuyến nội tiết không có ống dẫn).', 'Secreted straight into blood and carried by circulation to target organs (ductless glands).') },
          { id: 'nerve-vs-hormone', front: q('Phân biệt tín hiệu thần kinh và hormone.', 'Compare nervous signals and hormones.'),
            back: q('Thần kinh: theo dây thần kinh, rất nhanh, ngắn. Hormone: theo đường máu, chậm hơn, tác dụng rộng và kéo dài.', 'Nervous: along nerves, very fast, brief. Hormone: in blood, slower, wider and longer-lasting.'),
            figure: { svg: picCompare, alt: q('So sánh thần kinh và nội tiết.', 'Nervous vs endocrine signaling.') } },
          { id: 'pancreas', front: q('Vai trò của insulin và glucagon do tuyến tuỵ tiết ra?', 'What do insulin and glucagon from the pancreas do?'),
            back: q('Insulin hạ đường huyết (chuyển glucose thành glycogen cất ở gan); glucagon làm tăng đường huyết khi đói.', 'Insulin lowers blood sugar (stores glucose as liver glycogen); glucagon raises blood sugar when fasting.'),
            figure: { svg: picGlucoseHigh, alt: q('Điều hoà đường huyết.', 'Blood sugar balance.') } },
          { id: 'diabetes-t2', front: q('Đái tháo đường do đâu, và ăn uống – vận động giúp giảm nguy cơ típ nào?', 'What causes diabetes, and which type do diet and exercise help lower the risk of?'),
            back: q('Do tạo quá ít insulin hoặc sử dụng insulin kém (típ 1 không phải do ăn đồ ngọt). Ăn cân đối và vận động giúp giảm nguy cơ típ 2; cần theo dõi cùng bác sĩ.', 'Caused by low or poorly used insulin (type 1 is not caused by sweets). Balanced diet and exercise lower type 2 risk; follow doctor guidance.'),
            figure: { svg: picDiseases, alt: q('Giọt máu có đường và tuyến giáp ở cổ.', 'A drop of blood with sugar, and the thyroid in the neck.') } },
          { id: 'thyroid-iodine', front: q('Thiếu iodine liên quan bệnh nội tiết nào và phòng tránh ra sao?', 'Which endocrine disorder is linked to low iodine, and how do we prevent that form?'),
            back: q('Bướu cổ có nhiều nguyên nhân; thiếu iodine là một nguyên nhân phổ biến. Dùng muối iodine thay muối thường nhưng vẫn ăn vừa mặn; thấy cổ to ra thì đi khám.', 'Goitre has several causes; low iodine is a common one. Use iodised salt instead of plain salt, still in moderate amounts; see a doctor if a neck looks swollen.') },
          { id: 'adrenaline', front: q('Adrenaline của tuyến trên thận có tác dụng gì?', 'What does adrenaline from the adrenal glands do?'),
            back: q('Tăng nhịp tim, tăng nhịp hô hấp, dãn phế quản và tăng đường huyết giúp cơ thể sẵn sàng phản ứng.', 'Raises heart and breathing rates, widens airways and raises blood sugar for quick action.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-hormones", [
 {
  "q": "b8-hm-p2",
  "img": "runner-starting-line",
  "h": 225,
  "alt": {
   "vi": "Một bạn chống hai tay xuống đất, vào tư thế xuất phát ở vạch trắng trên đường chạy màu đỏ.",
   "en": "A child on hands and knees, ready to start at a white line on a red running track."
  }
 },
 {
  "q": "b8-hm-a3",
  "img": "highland-mountain-village",
  "h": 225,
  "alt": {
   "vi": "Một dãy nhà nhỏ nằm dưới chân những ngọn núi xanh.",
   "en": "A row of small houses at the foot of green mountains."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
