/* b8-excretion - Human excretory system (Science 8, Chapter VII, Lesson 35, SGK KHTN 8 KNTT pp. 146-149).
 * Sources (reviewer read them 24/12/2026): blood in urine https://www.nhs.uk/conditions/blood-in-urine/ ;
 * kidney stones https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/eating-diet-nutrition
 * Reuses drawing helpers from lessons/b8-excretion/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-excretion/kidney-lab'].model, D = M.draw, C = M.colors;
  var INK = C.ink, MUTED = C.muted, KIDNEY = C.kidney, BLOOD = C.blood, URINE_DARK = C.urineDark,
    BLADDER_EDGE = C.bladderEdge, WATER = C.water, UREA = C.urea, GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 238;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor }); }
  function ln(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }

  /* ---------------- figures (real anatomical & physical drawings, >=23px VI/shared) ---------------- */
  var picHook = pic(
    /* blood vessel tube entering from left */
    '<path d="M20,62 Q64,52 108,62 L108,92 Q64,82 20,92 Z" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="3"/>' +
    '<circle cx="44" cy="74" r="6" fill="' + BLOOD + '"/><circle cx="68" cy="78" r="4" fill="' + UREA + '"/><circle cx="86" cy="70" r="4" fill="' + URINE_DARK + '"/>' +
    arrow(114, 76, 148, 76, BLOOD, 5) +
    /* two kidneys, each with one artery (red, from the aorta) and one vein (blue, to the vena cava) */
    ln('M246,18 L246,132', BLOOD, 7) + ln('M243,70 L206,70', BLOOD, 4) +
    ln('M230,18 L230,132', C.vein, 7) + ln('M227,82 L206,82', C.vein, 4) +
    ln('M249,70 L270,70', BLOOD, 4) + ln('M233,82 L270,82', C.vein, 4) +
    D.kidney(194, 76, 1, 1) + D.kidney(282, 76, -1, 1) +
    /* dialysis machine: filter column on far right */
    '<rect x="342" y="34" width="38" height="84" rx="14" fill="#e0f2fe" stroke="' + WATER + '" stroke-width="3"/>' +
    ln('M354,44 L354,108 M361,44 L361,108 M368,44 L368,108', '#38bdf8', 2) +
    lab(200, 162, 'Máu qua thận & máy lọc', 'Blood, kidneys & dialyzer', KIDNEY, 23) +
    lab(200, 214, 'Máy chạy thận thay việc nào?', 'Which job does dialysis replace?', INK, 23), 256);

  var picOrgans = pic(
    /* 1. Lungs (trachea + two pink lobes) */
    ln('M70,40 L70,74', '#0284c7', 6) +
    '<path d="M68,68 C40,68 28,118 42,146 C50,158 64,152 68,140 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' +
    '<path d="M72,68 C100,68 112,118 98,146 C90,158 76,152 72,140 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>' +
    lab(70, 184, 'Phổi', 'Lungs', '#0369a1', 23) + lab(70, 232, 'Thải CO₂', 'Clears CO₂', MUTED, 23) +
    /* 2. Skin cross-section with sweat gland & droplet */
    '<path d="M150,76 Q200,66 250,76 L250,148 L150,148 Z" fill="#fde7d4" stroke="#d97706" stroke-width="3"/>' +
    '<path d="M150,76 Q200,66 250,76 L250,94 Q200,84 150,94 Z" fill="#fed7aa" stroke="#d97706" stroke-width="2"/>' +
    ln('M200,76 L200,118 Q190,130 200,138 Q210,130 200,122', WATER, 3) +
    '<path d="M200,44 Q210,58 200,66 Q190,58 200,44 Z" fill="#38bdf8" stroke="' + WATER + '" stroke-width="2"/>' +
    lab(200, 184, 'Da', 'Skin', '#b45309', 23) + lab(200, 232, 'Mồ hôi', 'Sweat', MUTED, 23) +
    /* 3. Two bean-shaped kidneys */
    '<path d="M312,68 C286,68 282,134 312,134 C324,134 324,118 318,108 C314,102 318,92 322,84 C326,76 320,68 312,68 Z" fill="' + C.kidneySoft + '" stroke="' + KIDNEY + '" stroke-width="3"/>' +
    '<path d="M348,68 C374,68 378,134 348,134 C336,134 336,118 342,108 C346,102 342,92 338,84 C334,76 340,68 348,68 Z" fill="' + C.kidneySoft + '" stroke="' + KIDNEY + '" stroke-width="3"/>' +
    ln('M318,112 L324,152 M342,112 L336,152', URINE_DARK, 4) +
    lab(330, 184, 'Thận', 'Kidneys', KIDNEY, 23) + lab(330, 232, 'Nước tiểu', 'Urine', MUTED, 23), 272);

  var picSystem = pic(D.system({ labels: true }), 318);
  var picFilter = pic(D.filterSvg({ filtered: true }), 356);

  /* a-circulation: blood in, blood out (?), urine. What changed in the blood is the question, so nothing is written about it. */
  var picBloodInOut = pic(
    '<path class="blood-in" d="M20,96 L238,96" fill="none" stroke="' + BLOOD + '" stroke-width="13" stroke-linecap="round"/>' + arrow(96, 96, 150, 96, '#fff', 3) +
    '<path class="blood-out" d="M238,132 L20,132" fill="none" stroke="' + C.vein + '" stroke-width="13" stroke-linecap="round"/>' + arrow(150, 132, 96, 132, '#fff', 3) +
    ln('M246,146 C230,172 228,200 228,238', C.bladderEdge, 8) + D.kidney(258, 114, -1, 1.4) +
    lab(100, 52, 'Máu đi vào', 'Blood going in', KIDNEY, 23) + lab(100, 176, 'Máu đi ra: ?', 'Blood going out: ?', '#1d4ed8', 23) +
    lab(350, 112, 'Thận', 'Kidney', KIDNEY, 23) + lab(310, 222, 'Nước tiểu', 'Urine', C.tubeText, 23), 262);

  /* p-stones: the same 10 g of salts in 2 L and in 0.8 L; both drawn in one colour so that the picture does not tell who is at risk */
  function jar(x, litres) {
    var h = litres * 58;
    return '<rect x="' + (x - 46) + '" y="26" width="92" height="130" rx="10" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
      '<rect class="urine" data-litres="' + litres + '" x="' + (x - 43) + '" y="' + (153 - h).toFixed(1) + '" width="86" height="' + h.toFixed(1) + '" rx="6" fill="#fde047"/>';
  }
  var picJars = pic(jar(110, 2) + jar(290, 0.8) +
    lab(110, 188, 'An: 2 lít', 'An: 2 L', INK, 23) + lab(290, 188, 'Bình: 0,8 lít', 'Binh: 0.8 L', INK, 23) +
    lab(200, 242, 'Mỗi bạn thải 10 g muối', 'Each passes 10 g of salts', INK, 23), 282);

  var picCompare = pic(
    /* left: real kidney with vessels */
    ln('M138,80 L112,92', BLOOD, 4) + ln('M138,112 L112,100', C.vein, 4) +
    '<path d="M104,54 C60,54 54,136 104,136 C122,136 122,114 114,102 C108,94 114,82 120,74 C124,62 118,54 104,54 Z" fill="' + C.kidneySoft + '" stroke="' + KIDNEY + '" stroke-width="3.5"/>' +
    lab(100, 182, 'Thận', 'Kidneys', KIDNEY, 23) + lab(100, 230, 'Lọc máu', 'Filter blood', INK, 23) +
    /* vertical dashed divider */
    '<line x1="200" y1="36" x2="200" y2="250" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="6 6"/>' +
    /* right: real bladder sac */
    ln('M278,42 L286,74 M322,42 L314,74', URINE_DARK, 4) +
    '<path d="M254,106 Q254,70 300,70 Q346,70 346,106 Q346,144 300,148 Q254,144 254,106 Z" fill="#fde047" stroke="' + BLADDER_EDGE + '" stroke-width="3.5"/>' +
    ln('M300,148 L300,158', URINE_DARK, 5) +
    lab(300, 182, 'Bóng đái', 'Bladder', BLADDER_EDGE, 23) + lab(300, 230, 'Chứa tạm', 'Stores only', INK, 23), 270);

  var picWaterLow = pic(D.waterSvg('low'), 256);

  var picProtect = pic(
    /* 1. Glass of water */
    '<path d="M44,50 L54,134 L98,134 L108,50 Z" fill="#e0f2fe" stroke="' + WATER + '" stroke-width="3"/>' +
    '<path d="M49,84 L54,132 L98,132 L103,84 Z" fill="#7dd3fc"/>' +
    lab(76, 172, 'Uống đủ', 'Drink water', WATER, 23) + lab(76, 220, 'nước lọc', 'each day', INK, 23) +
    /* 2. Low-salt food bowl */
    '<path d="M158,104 Q200,146 242,104 Z" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<ellipse cx="200" cy="104" rx="42" ry="10" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    '<circle cx="186" cy="98" r="7" fill="#4ade80"/><circle cx="208" cy="96" r="8" fill="#86efac"/><circle cx="218" cy="102" r="6" fill="#22c55e"/>' +
    lab(200, 172, 'Ăn vừa', 'Eat less', GREEN, 23) + lab(200, 220, 'mặn', 'salt', INK, 23) +
    /* 3. Clock (don't hold urine) */
    '<circle cx="324" cy="92" r="40" fill="#fef3c7" stroke="' + BLADDER_EDGE + '" stroke-width="3"/>' +
    ln('M324,92 L324,66 M324,92 L344,98', BLADDER_EDGE, 4) +
    '<circle cx="324" cy="92" r="4" fill="' + BLADDER_EDGE + '"/>' +
    lab(324, 172, 'Đi tiểu', 'Do not', BLADDER_EDGE, 23) + lab(324, 220, 'kịp lúc', 'hold urine', INK, 23), 260);

  var mapPic = pic(
    lab(200, 30, 'HỆ BÀI TIẾT Ở NGƯỜI', 'HUMAN EXCRETORY SYSTEM', KIDNEY, 23) +
    /* Row 1: lungs, skin with a sweat drop, kidney */
    '<path d="M42,82 C24,82 18,112 28,126 C34,132 40,128 42,122 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    '<path d="M46,82 C64,82 70,112 60,126 C54,132 48,128 46,122 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    '<path d="M86,92 L128,92 L128,130 L86,130 Z" fill="#fde7d4" stroke="#d97706" stroke-width="2.5"/>' +
    '<path d="M107,72 Q113,82 107,88 Q101,82 107,72 Z" fill="#38bdf8" stroke="' + WATER + '" stroke-width="1.5"/>' +
    D.kidney(162, 106, 1, 0.68) +
    lab(390, 100, 'Phổi, da, thận', 'Lungs, skin, kidneys', '#0369a1', 23, 'end') +
    /* Row 2: urine pathway */
    D.kidney(42, 172, 1, 0.62) + arrow(66, 172, 98, 172, URINE_DARK, 4) +
    '<ellipse cx="130" cy="172" rx="26" ry="20" fill="' + C.bladder + '" stroke="' + BLADDER_EDGE + '" stroke-width="2.5"/>' + arrow(160, 172, 192, 172, URINE_DARK, 4) +
    lab(390, 164, 'Thận → ống dẫn', 'Kidneys → ureters', BLADDER_EDGE, 23, 'end') +
    lab(390, 214, '→ bóng đái → ống đái', '→ bladder → urethra', BLADDER_EDGE, 23, 'end') +
    /* Row 3: protection */
    '<path d="M22,262 L30,322 L66,322 L74,262 Z" fill="#bae6fd" stroke="' + WATER + '" stroke-width="2.5"/>' +
    '<circle cx="122" cy="292" r="26" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' + ln('M110,292 L119,301 L136,282', GREEN, 4) +
    lab(390, 276, 'Đủ nước, vừa mặn', 'Hydrate, less salt', GREEN, 23, 'end') +
    lab(390, 326, 'Không nhịn tiểu', 'Do not hold urine', INK, 23, 'end'), 362);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
  var PURPLE = '#7c3aed';
  function particle(id, x, y) {
    var p = M.PARTICLES.filter(function (o) { return o.id === id; })[0];
    return '<circle class="particle p-' + id + '" cx="' + x + '" cy="' + y + '" r="' + (p.r + 1) + '" fill="' + p.fill + '"/>';
  }
  /* Phong's claim as a picture: glomerulus tuft -> filtrate drop (water, glucose, salts, urea) -> ? -> urine beaker. No way back to blood drawn. */
  var picFiltrate = pic(
    /* 1. Glomerulus capillary tuft */
    '<circle cx="54" cy="108" r="38" fill="#fee2e2" stroke="' + KIDNEY + '" stroke-width="3"/>' +
    ln('M32,104 Q44,82 56,104 T76,104 M36,118 Q54,96 72,118', BLOOD, 3) +
    arrow(96, 108, 126, 108, INK, 4) +
    /* 2. Filtrate capsule holding the 8 particles */
    '<ellipse cx="190" cy="108" rx="60" ry="48" fill="#e0f2fe" stroke="' + WATER + '" stroke-width="3"/>' +
    particle('water', 156, 92) + particle('water', 176, 128) + particle('glucose', 198, 86) + particle('glucose', 222, 124) +
    particle('salt', 224, 96) + particle('salt', 158, 122) + particle('urea', 180, 102) + particle('urea', 202, 114) +
    arrow(254, 108, 286, 108, INK, 4) + lab(270, 86, '?', '?', PURPLE, 28) +
    /* 3. Urine beaker */
    '<path d="M294,68 L302,148 Q304,154 312,154 L364,154 Q372,154 374,148 L382,68 Z" fill="#fef3c7" stroke="' + BLADDER_EDGE + '" stroke-width="3"/>' +
    lab(54, 184, 'Cầu thận', 'Glomerulus', KIDNEY, 23) +
    lab(190, 184, 'Dịch lọc', 'Filtrate', WATER, 23) +
    lab(338, 184, 'Nước tiểu', 'Urine', BLADDER_EDGE, 23) +
    lab(200, 236, 'nước, glucose, muối, urea', 'water, glucose, salts, urea', INK, 23), 274);

  /* both kidneys (same outline as the lab); the right one greyed out: it does not work. No ureters, no arrows: the child decides the path. */
  var picOneKidney = pic('<g transform="translate(0 18)">' +
    '<path class="kidney k-on" d="M150,52 C112,52 106,120 150,120 C166,120 166,102 158,92 C152,86 158,76 164,68 C168,58 162,52 150,52 Z" fill="' + C.kidneySoft + '" stroke="' + KIDNEY + '" stroke-width="3.5"/>' +
    '<path class="kidney k-off" d="M250,52 C288,52 294,120 250,120 C234,120 234,102 242,92 C248,86 242,76 236,68 C232,58 238,52 250,52 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3.5" opacity="0.6"/>' +
    '<path class="bladder" d="M162,226 Q162,194 200,194 Q238,194 238,226 Q238,264 200,268 Q162,264 162,226 Z" fill="' + C.bladder + '" stroke="' + BLADDER_EDGE + '" stroke-width="3.5"/>' +
    '<path class="urethra" d="M200,268 L200,308" stroke="#ca8a04" stroke-width="7" stroke-linecap="round"/>' +
    lab(200, 162, '?', '?', PURPLE, 40) +
    lab(98, 160, 'Thận', 'Kidney', KIDNEY, 23) +
    lab(264, 236, 'Bóng đái', 'Bladder', BLADDER_EDGE, 23, 'start') + lab(218, 302, 'Ống đái', 'Urethra', '#ca8a04', 23, 'start') +
    '</g>' + lab(200, 32, 'Minh hoạ', 'Illustration', MUTED, 23), 360);

  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-excretion',
    version: 5,
    minutes: 30,
    summary: q('Mỗi ngày tế bào tạo ra nhiều chất thải. Cơ thể lọc máu, tạo nước tiểu và bảo vệ hệ bài tiết bằng cách nào?',
      'Every day cells produce wastes. How does the body filter blood, form urine, and keep the excretory system healthy?'),

    terms: [
      { vi: 'hệ bài tiết', en: 'excretory system', note: q('lọc và thải chất cặn bã, chất độc ra ngoài cơ thể', 'filters and removes metabolic wastes and toxins from the body') },
      { vi: 'thận', en: 'kidney', note: q('cơ quan lọc máu tạo nước tiểu, thải khoảng 90% các chất thải hoà tan (không tính CO₂)', 'filters blood to make urine, clearing about 90% of dissolved wastes (excluding CO₂)') },
      { vi: 'cầu thận', en: 'glomerulus', note: q('búi mao mạch có màng lọc siêu nhỏ trong mỗi đơn vị thận', 'tiny capillary knot with a fine filter membrane inside each nephron') },
      { vi: 'dịch lọc cầu thận', en: 'glomerular filtrate', note: q('dịch lọt qua màng lọc cầu thận trước khi ống thận tái hấp thụ tạo nước tiểu', 'fluid passing the glomerular filter before the renal tubule reabsorbs needed substances') },
      { vi: 'ống dẫn nước tiểu', en: 'ureter', note: q('ống đưa nước tiểu từ thận xuống bóng đái', 'tube carrying urine from a kidney to the bladder') },
      { vi: 'bóng đái (bàng quang)', en: 'urinary bladder', note: q('túi cơ chứa tạm nước tiểu trước khi thải ra ngoài', 'muscular sac that holds urine until it leaves the body') },
      { vi: 'ống đái', en: 'urethra', note: q('ống đưa nước tiểu từ bóng đái ra ngoài cơ thể', 'tube carrying urine from the bladder out of the body') },
      { vi: 'sỏi thận', en: 'kidney stone', note: q('tinh thể muối khoáng lắng đọng tạo sỏi trong thận', 'hard mineral salt crystals formed inside the kidney') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Bệnh về thận, cách phòng tránh và ghép, chạy thận nhân tạo', en: 'Kidney diseases, prevention, dialysis, and transplant' },
        url: 'https://www.youtube.com/watch?v=CFZ_Z1Op7TQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Chức năng hệ bài tiết và cấu tạo hệ bài tiết nước tiểu', en: 'Excretory system functions and urinary tract structure' },
        url: 'https://www.youtube.com/watch?v=u_-tUT7BMCs' },
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-16',
        title: { vi: 'Mô phỏng 3D bệnh sỏi thận, viêm cầu thận và bảo vệ thận', en: '3D view of kidney stones, nephritis, and kidney care' },
        url: 'https://www.youtube.com/watch?v=IyOngOZGAmg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thận lọc máu như thế nào (tiếng Anh)', 'How do your kidneys work?'), url: search('how do kidneys work urinary system animation') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Khi hai quả thận bị suy nặng, người bệnh thường phải lọc máu định kì bằng máy chạy thận nhân tạo — bên cạnh phương án ghép thận.',
          'When both kidneys fail severely, patients often need regular blood filtering on a dialysis machine — alongside kidney transplantation.'),
        figure: { svg: picHook, alt: q('Hình minh hoạ mạch máu dẫn tới hai quả thận và cột lọc của máy chạy thận nhân tạo.', 'Illustration showing a blood vessel leading to two kidneys alongside a dialysis filter column.') },
        prompt: q('Vì sao khi hai quả thận suy nặng, cơ thể sẽ gặp nguy hiểm nếu không được lọc máu kịp thời?', 'Why does the body face serious danger if both kidneys fail and blood is not filtered in time?'),
        options: [
          { text: q('Chất cặn bã từ trao đổi chất bị ứ đọng lại trong máu', 'Metabolic wastes build up inside the bloodstream') },
          { text: q('Tế bào ngừng nhận chất dinh dưỡng từ ruột non', 'Cells stop getting nutrients from the small intestine') },
          { text: q('Khí CO₂ không còn đường nào ra khỏi cơ thể', 'Carbon dioxide has no way left to leave the body') },
          { text: q('Bóng đái phải lọc máu thay nên bị quá tải', 'The bladder must filter blood instead and is overloaded') }
        ],
        answer: 0,
        reveal: q('Mỗi ngày tế bào tạo ra nhiều chất cặn bã; nếu hai quả thận không còn làm việc, các chất này ứ đọng trong máu gây ngộ độc cho cơ thể.',
          'Cells produce metabolic wastes every day; if both kidneys stop working, those wastes build up in the blood and can poison the body.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con thực hiện lần lượt ba phần của mô hình: dự đoán rồi lọc máu ở cầu thận, bấm xem đủ 4 cơ quan bài tiết nước tiểu, và so sánh hai mức uống nước.',
          'Work through all three parts of the lab: predict and run blood filtration, inspect all 4 urinary organs, and compare two water intake levels.'),
        widget: 'b8-excretion/kidney-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Lọc máu ở thận**, chọn dự đoán trước về tế bào máu đỏ.', 'In **1. Kidney filter**, pick your prediction about red blood cells first.') },
          { id: 'filter', auto: true, text: q('Sau khi dự đoán, bấm **Bắt đầu lọc máu** để quan sát các hạt lớn nhỏ di chuyển.', 'After predicting, press **Run blood filtration** to watch how large and small particles move.') },
          { id: 'pathway', auto: true, text: q('Ở phần **2. Các cơ quan bài tiết**, bấm xem đủ cả 4 cơ quan (các nút đang xếp ngẫu nhiên).', 'In **2. Urinary organs**, tap all 4 organs (buttons are in shuffled order).') },
          { id: 'water', auto: true, text: q('Ở phần **3. Lượng nước uống**, bấm cả hai mức để so sánh màu nước tiểu và hạt tinh thể.', 'In **3. Water intake**, press both levels to compare urine colour and crystal specks.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Mỗi ngày tế bào trao đổi chất và sinh ra chất cặn bã, chất độc như carbon dioxide hay urea. Nếu các chất này ứ đọng, cơ thể sẽ bị ngộ độc.',
            'Every day cells carry out metabolism and produce wastes and toxins such as carbon dioxide and urea. If these build up, they poison the body.') },
          { type: 'chain', title: q('Vai trò của hệ bài tiết và các cơ quan tham gia', 'Role of excretion and the organs involved'), items: [
            { svg: picOrgans, alt: q('Ba cơ quan bài tiết chính: phổi thải CO₂, da thải mồ hôi, thận tạo nước tiểu.', 'Three main excretory organs: lungs remove CO₂, skin releases sweat, kidneys form urine.'),
              text: q('**Phổi** thải khí CO₂, **da** tiết mồ hôi, **thận** lọc máu. Mỗi cơ quan thải những chất khác nhau.', '**Lungs** give off CO₂, **skin** releases sweat and **kidneys** filter blood. Each removes different substances.') },
            { svg: picFilter, alt: q('Sau khi lọc: tế bào máu và protein ở lại trong máu; một phần nước, glucose, muối và urea đã xuống dịch lọc.', 'After filtering: blood cells and protein stay in the blood; some of the water, glucose, salts and urea has moved into the filtrate.'),
              text: q('Cầu thận tạo **dịch lọc cầu thận**; **ống thận** giữ lại chất có ích trả về máu, phần dư thành nước tiểu.', 'Glomeruli form **glomerular filtrate**; **tubules** reclaim useful substances to blood, leaving urine.') }
          ] },
          { type: 'check', question: { id: 'c-organs', type: 'mcq', kind: 'explain',
            prompt: q('Trời nóng, Tú ra nhiều mồ hôi và thở nhanh hơn. Vậy mà lượng urea trong máu gần như không giảm vì hai việc ấy. Vì sao?', 'On a hot day Tu sweats a lot and breathes faster, yet those two things hardly lower the urea in his blood. Why?'),
            options: [
              { text: q('Vì urea chủ yếu ra khỏi máu ở thận', 'Because urea mostly leaves the blood at the kidneys'), correct: true, feedback: q('Mồ hôi chỉ mang theo rất ít urea, còn hơi thở mang CO₂. Phần lớn urea đi theo nước tiểu.', 'Sweat carries only a little urea, and breath carries CO₂. Most urea leaves in urine.') },
              { text: q('Vì urea chỉ thoát ra khi mồ hôi đã khô', 'Because urea only gets out once the sweat has dried'), feedback: q('Mồ hôi khô để lại một ít muối và rất ít urea trên da. Lượng đó nhỏ so với phần ra theo nước tiểu.', 'Dried sweat leaves some salt and very little urea on the skin. That is small compared with what leaves in urine.') },
              { text: q('Vì phổi giữ urea lại để dùng lần sau', 'Because the lungs keep the urea to use again later'), feedback: q('Phổi thải khí CO₂. Phổi không giữ urea và cũng không thải urea.', 'The lungs give off CO₂ gas. They neither keep urea nor remove it.') }
            ],
            explain: q('Mỗi cơ quan thải một loại chất chính: phổi thải CO₂, da thải mồ hôi, thận thải phần lớn các chất thải hoà tan như urea.', 'Each organ has its main waste: lungs give off CO₂, skin gives off sweat, and kidneys remove most dissolved wastes such as urea.')} },
          { type: 'chain', title: q('Bốn bộ phận của hệ bài tiết nước tiểu', 'Four parts of the urinary system'), items: [
            { svg: picSystem, alt: q('Hệ bài tiết nước tiểu gồm hai quả thận, hai ống dẫn nước tiểu, bóng đái và ống đái.', 'The urinary system: two kidneys, two ureters, bladder and urethra.'),
              text: q('Hệ bài tiết nước tiểu có hai **thận**, **bóng đái** (bàng quang), hai **ống dẫn nước tiểu** và **ống đái**.', 'The urinary system has two **kidneys**, the **bladder**, two **ureters** and the **urethra**.') },
            { svg: picCompare, alt: q('Hình so sánh thận (hình hạt đậu, lọc máu) với bóng đái (túi cơ chứa tạm nước tiểu).', 'Comparison drawing of a kidney (bean-shaped, filters blood) and the bladder (muscular storage sac).'),
              text: q('**Thận** có hàng triệu đơn vị lọc máu; **bóng đái** là túi cơ co giãn tích trữ nước tiểu tạm thời.', '**Kidneys** hold millions of filtering units; the **bladder** is an elastic sac holding urine temporarily.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Bóng đái (bàng quang) lọc máu để tạo nước tiểu."** Không đúng. Quá trình lọc máu diễn ra ở hai quả thận; bóng đái chỉ chứa tạm nước tiểu rồi co bóp đẩy ra ngoài.',
            '**"The bladder filters blood to make urine."** Not true. Blood is filtered inside the two kidneys; the bladder only holds urine and squeezes it out.') },
          { type: 'check', question: { id: 'c-kidney-bladder', type: 'mcq', kind: 'explain',
            prompt: q('Thận tạo nước tiểu cả ngày lẫn đêm. Vì sao con chỉ cần đi tiểu vài lần một ngày?', 'Kidneys make urine day and night. Why do you only need to go to the toilet a few times a day?'),
            options: [
              { text: q('Vì bóng đái giữ nước tiểu lại cho tới khi khá đầy', 'Because the bladder holds urine until it is fairly full'), correct: true, feedback: q('Nước tiểu chảy xuống từng chút một. Bóng đái dãn ra để chứa, khi khá đầy thì con thấy buồn tiểu.', 'Urine trickles down little by little. The bladder stretches to hold it, and you feel the need to go when it is fairly full.') },
              { text: q('Vì thận chỉ lọc máu vào những lúc con đi tiểu', 'Because kidneys only filter blood while you are going'), feedback: q('Thận lọc máu liên tục, cả khi con ngủ.', 'Kidneys filter blood all the time, even while you sleep.') },
              { text: q('Vì bóng đái lọc máu thay thận trong lúc con ngủ', 'Because the bladder filters blood for them as you sleep'), feedback: q('Bóng đái không có bộ phận lọc máu. Nó chỉ chứa nước tiểu.', 'The bladder has no blood filters. It only holds urine.') }
            ],
            explain: q('Thận làm việc liên tục, còn bóng đái là chỗ chứa tạm. Nhờ vậy nước tiểu không chảy ra ngoài suốt ngày.', 'The kidneys work non-stop and the bladder is a temporary store, so urine does not flow out all day long.')} },
          { type: 'chain', title: q('Một số bệnh về hệ bài tiết và cách phòng tránh', 'Kidney diseases and how to prevent them'), items: [
            { svg: picWaterLow, alt: q('Cốc nước tiểu đặc khi uống ít nước có nhiều tinh thể muối lắng xuống đáy.', 'Beaker of concentrated urine from low water intake with many salt crystals settled at the bottom.'),
              text: q('Uống ít nước khiến muối khoáng (như calcium oxalate) dễ kết tinh gây **sỏi thận**. Vi khuẩn còn có thể gây **viêm cầu thận**.', 'Drinking too little lets mineral salts like calcium oxalate crystallise into **kidney stones**. Bacteria can also cause **glomerulonephritis**.') },
            { svg: picSystem, alt: q('Hai quả thận nối với mạch máu và ống dẫn nước tiểu.', 'Two kidneys joined to blood vessels and ureters.'),
              text: q('Bệnh thận kéo dài, đái tháo đường hay tăng huyết áp có thể gây **suy thận** — giảm khả năng lọc máu.', 'Long-term kidney disease, diabetes or high blood pressure can cause **kidney failure**, lowering blood filtering.') },
            { svg: picProtect, alt: q('Ba thói quen bảo vệ thận: uống đủ nước lọc, ăn vừa mặn và đi tiểu kịp lúc.', 'Three habits to protect kidneys: drink enough plain water, eat less salt, and urinate on time.'),
              text: q('Để bảo vệ thận: **uống đủ nước**, **ăn vừa mặn** và đi khám sớm khi nhiễm khuẩn.', 'To protect your kidneys: **drink enough**, **eat less salt** and see a doctor early about infections.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Đi tiểu buốt, nước tiểu hồng, đỏ hoặc nâu, hay đau lưng dữ dội: báo ngay người lớn để đi khám.',
            'Pain when passing urine, pink, red or brown urine, or severe back pain: tell an adult at once and see a doctor.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Bản đồ tóm tắt hệ bài tiết ở người: các cơ quan tham gia, đường đi nước tiểu và thói quen bảo vệ thận.', 'Summary map of the human excretory system: organs, urine pathway and healthy habits.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picOrgans, alt: q('Phổi, da và thận cùng tham gia bài tiết.', 'Lungs, skin and kidneys all excrete wastes.'),
            text: q('Thận thải khoảng 90% chất thải hoà tan (không tính CO₂).', 'Kidneys clear about 90% of dissolved wastes (excluding CO₂).') },
          { svg: picSystem, alt: q('Hệ bài tiết nước tiểu gồm bốn bộ phận.', 'The urinary system has four main parts.'),
            text: q('Thận → ống dẫn nước tiểu → bóng đái → ống đái.', 'Kidneys → ureters → bladder → urethra.') },
          { svg: picCompare, alt: q('Phân biệt thận và bóng đái.', 'Kidneys compared with bladder.'),
            text: q('Thận lọc máu tạo nước tiểu; bóng đái chỉ tích trữ tạm.', 'Kidneys filter blood; the bladder only holds urine.') },
          { svg: picProtect, alt: q('Các thói quen bảo vệ hệ bài tiết.', 'Habits that protect the excretory system.'),
            text: q('Uống đủ nước, ăn vừa mặn, không nhịn tiểu.', 'Drink enough water, eat less salt, do not hold urine.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Máu mang chất thải từ tế bào theo động mạch thận tới hai quả thận để lọc, rồi máu đã lọc theo tĩnh mạch thận về tuần hoàn chung.', 'Blood carries cell wastes via the renal artery to the kidneys for filtering, then cleaner blood returns via the renal vein.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-path', type: 'order', kind: 'explain',
            prompt: q('Xếp các cơ quan của hệ bài tiết nước tiểu theo đúng thứ tự nước tiểu đi qua.', 'Put the organs of the urinary system in the order urine passes through them.'),
            items: [
              { text: q('Thận', 'Kidneys') },
              { text: q('Ống dẫn nước tiểu', 'Ureters') },
              { text: q('Bóng đái (bàng quang)', 'Bladder') },
              { text: q('Ống đái', 'Urethra') }
            ],
            wrongFeedback: q('Nước tiểu được tạo ra ở thận trước, rồi theo ống dẫn xuống túi chứa là bóng đái, cuối cùng mới qua ống đái ra ngoài.', 'Urine is made in the kidneys first, flows down the ureters to the bladder, and leaves through the urethra last.'),
            explain: q('Đường đi một chiều của nước tiểu: thận → ống dẫn nước tiểu → bóng đái → ống đái.', 'Urine follows one path: kidneys → ureters → bladder → urethra.') },

          { id: 'p-sort-organs', type: 'classify', kind: 'explain',
            prompt: q('Mỗi dấu hiệu dưới đây cho biết một chất đang rời cơ thể. Xếp vào đúng cơ quan thải chất đó.', 'Each clue shows something leaving the body. Sort it to the organ that removes it.'),
            buckets: [
              { id: 'kidney', label: q('Thận', 'Kidneys') },
              { id: 'lung', label: q('Phổi', 'Lungs') },
              { id: 'skin', label: q('Da', 'Skin') }
            ],
            items: [
              { text: q('Urea trong máu giảm dần', 'Urea in the blood goes down'), bucket: 'kidney', feedback: q('Thận lọc urea khỏi máu rồi đưa ra theo nước tiểu.', 'Kidneys filter urea out of blood and pass it into urine.') },
              { text: q('Hơi làm đục nước vôi trong', 'Breath that turns limewater cloudy'), bucket: 'lung', feedback: q('CO₂ trong hơi thở ra làm đục nước vôi trong.', 'CO₂ in breath turns limewater cloudy.') },
              { text: q('Vệt muối trắng trên lưng áo', 'White salt marks on a shirt back'), bucket: 'skin', feedback: q('Mồ hôi khô để lại muối trên áo.', 'Dried sweat leaves salt on the shirt.') },
              { text: q('Uống nhiều nước, phần dư ra ngoài', 'Extra water leaves after a big drink'), bucket: 'kidney', feedback: q('Uống nhiều nước thì thận tạo nhiều nước tiểu hơn.', 'After a big drink, the kidneys make more urine.') }
            ],
            explain: q('Phổi thải CO₂, da thải mồ hôi, còn thận lọc máu tạo nước tiểu và gánh khoảng 90% chất thải hoà tan.', 'Lungs clear CO₂, skin releases sweat, and kidneys filter blood into urine, clearing about 90% of dissolved wastes.') },

          { id: 'p-filter', type: 'mcq', kind: 'predict',
            prompt: q('Giả sử màng lọc cầu thận bị tổn thương nên các lỗ rộng hơn trước. Nước tiểu khi đó dễ có thêm thứ gì?', 'Suppose the glomerular filter is damaged and its holes become wider. What is likely to turn up in the urine?'),
            options: [
              { text: q('Protein và tế bào máu đỏ', 'Proteins and red blood cells'), correct: true, feedback: q('Bình thường các hạt lớn này bị giữ lại trong máu. Lỗ rộng ra thì chúng lọt xuống.', 'Normally these large particles stay in the blood. With wider holes they slip through.') },
              { text: q('Khí oxygen và carbon dioxide', 'Oxygen and carbon dioxide'), feedback: q('Đây là khí, trao đổi chủ yếu ở phổi, không phải thứ màng lọc vốn giữ lại.', 'These are gases, exchanged mainly in the lungs. They are not what the filter normally holds back.') },
              { text: q('Mẩu thức ăn chưa tiêu hoá', 'Bits of food not yet digested'), feedback: q('Thức ăn chưa tiêu hoá ở trong ống tiêu hoá, không có trong máu nên không tới được thận.', 'Undigested food stays in the digestive tract. It is not in blood, so it never reaches the kidneys.') }
            ],
            explain: q('Bác sĩ thử nước tiểu để tìm protein và tế bào máu vì lẽ đó. Nếu thấy nước tiểu hồng, đỏ hoặc nâu, con báo ngay người lớn để đi khám.', 'That is why doctors test urine for protein and blood cells. If your urine ever looks pink, red or brown, tell an adult at once so a doctor can check it.')},

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-exc-err-no-reabsorb', 'find-error', q('Phong nói: “Thứ gì vào dịch lọc cũng ra hết theo nước tiểu.” Dịch lọc có glucose, nhưng nước tiểu người khoẻ hầu như không có. Phong sai ở đâu?', 'Phong says: "Whatever enters the filtrate all leaves in urine." Glucose is in the filtrate, yet a healthy person\'s urine has almost none. Where is Phong wrong?'),
            { svg: picFiltrate, alt: q('Sơ đồ lời của Phong: cầu thận lọc ra dịch lọc gồm nước, glucose, muối, urea; mũi tên có dấu hỏi dẫn tới cốc nước tiểu.', 'Phong\'s idea as a diagram: the glomerulus makes filtrate with water, glucose, salts and urea; an arrow marked ? leads to a urine beaker.') }, [
              [q('Glucose đã được trả lại máu ở ống thận', 'The kidney tubules returned the glucose to the blood'), q('Glucose có trong dịch lọc mà mất đi trước khi thành nước tiểu, nghĩa là ống thận đã đưa nó về máu.', 'Glucose is in the filtrate but gone before it becomes urine, so the tubules must have sent it back to the blood.')],
              [q('Glucose quá to nên không lọt qua màng lọc', 'Glucose is too large to pass through the filter'), q('Đề cho biết glucose có trong dịch lọc, tức là nó đã lọt qua.', 'The question says glucose is in the filtrate, so it did get through.')],
              [q('Glucose bị bóng đái dùng hết để co bóp', 'The bladder uses up the glucose when it squeezes'), q('Bóng đái chỉ chứa nước tiểu. Glucose đã được lấy lại từ trước, ở ống thận.', 'The bladder only stores urine. The glucose was taken back earlier, in the tubules.')]
            ], q('Lọc ở cầu thận rồi tái hấp thụ ở ống thận: nước, glucose và muối còn cần được trả về máu, phần dư và chất thải thành nước tiểu.', 'Filtering in the glomerulus is followed by reabsorption in the tubules: needed water, glucose and salts return to the blood, while the surplus and wastes become urine.')),

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: “Phân cũng là sản phẩm bài tiết, giống hệt nước tiểu.” Minh nhầm ở chỗ nào?', 'Minh says: "Faeces are a product of excretion, exactly like urine." Where is Minh mistaken?'),
            options: [
              { text: q('Phân chủ yếu là thức ăn không tiêu hoá được, chưa vào máu', 'Faeces are mostly undigested food that never entered the blood'), correct: true, feedback: q('Bài tiết là thải các chất tế bào tạo ra, như CO₂ và urea. Chất xơ trong phân chỉ đi dọc ống tiêu hoá rồi ra ngoài.', 'Excretion removes substances made by cells, such as CO₂ and urea. The fibre in faeces only travels along the digestive tract and out.') },
              { text: q('Phân do thận lọc ra, còn nước tiểu do ruột già tạo thành', 'The kidneys filter out faeces, while the large bowel makes urine'), feedback: q('Ngược rồi: thận tạo nước tiểu, còn phân hình thành ở ruột già.', 'It is the other way round: kidneys make urine and faeces form in the large intestine.') },
              { text: q('Nước tiểu cũng chỉ là nước uống chảy thẳng xuống bóng đái', 'Urine is also just drinking water that runs down to the bladder'), feedback: q('Nước con uống phải được hấp thụ vào máu, rồi thận lọc máu mới tạo nước tiểu.', 'Water you drink is first absorbed into the blood. Only then do the kidneys filter the blood and make urine.') }
            ],
            explain: q('Nước tiểu, mồ hôi và CO₂ mang chất thải từ tế bào nên là bài tiết. Phân chủ yếu là phần thức ăn còn lại (có thêm vi khuẩn và ít chất từ gan), nên việc thải phân thuộc hệ tiêu hoá.', 'Urine, sweat and CO₂ carry wastes from cells, so they are excretion. Faeces are mostly food remains (plus bacteria and a little from the liver), so passing them belongs to digestion.')},

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Điều gì xảy ra nếu một viên sỏi thận rơi xuống làm tắc một bên ống dẫn nước tiểu?', 'What happens if a kidney stone drops down and blocks one ureter?'),
            options: [
              { text: q('Nước tiểu từ quả thận đó bị ứ lại, khó xuống bóng đái', 'Urine from that kidney backs up and cannot reach the bladder'), correct: true, feedback: q('Đúng rồi. Ống dẫn nối thận với bóng đái, nên bị tắc sẽ làm nước tiểu ứ ở thận và gây đau dữ dội; lúc đó cần báo ngay người lớn đưa đi khám bác sĩ.', 'Right. The ureter links the kidney to the bladder, so a blockage backs up urine and causes severe pain; tell an adult right away to see a doctor.') },
              { text: q('Nước tiểu đi vòng qua quả thận bên kia rồi xuống bóng đái', 'Urine goes round through the other kidney down to the bladder'), feedback: q('Hai quả thận không nối với nhau bằng ống dẫn nước tiểu. Mỗi bên có đường riêng.', 'The two kidneys are not joined by a ureter. Each side has its own path.') },
              { text: q('Cả hai quả thận cùng ngừng tạo nước tiểu ngay lập tức', 'Both of the kidneys stop making urine straight away'), feedback: q('Bên không tắc vẫn làm việc bình thường.', 'The side that is not blocked keeps working normally.') }
            ],
            explain: q('Ống dẫn nước tiểu là đường nối từ mỗi quả thận xuống bóng đái; khi sỏi làm tắc sẽ gây ứ nước tiểu và đau dữ dội, cần báo người lớn đưa đi khám bác sĩ.', 'Each ureter carries urine from its kidney to the bladder; a stone blocking it backs up urine and causes severe pain, so tell an adult to see a doctor.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-exc-whatif-one-kidney-path', 'what-if', q('Nếu một quả thận không làm việc (minh hoạ), nước tiểu từ quả thận còn lại có xuống bóng đái rồi ra ngoài như bình thường không?', 'If one kidney stops working (illustrative), does urine from the remaining kidney still travel to the bladder and out normally?'),
            { svg: picOneKidney, alt: q('Sơ đồ minh hoạ gồm hai quả thận (một quả tô mờ), bóng đái và ống đái kèm dấu hỏi, không vẽ mũi tên đường đi.', 'Illustrative diagram showing two kidneys (one dimmed), the bladder, and the urethra with a question mark and no path arrows.') }, [
              [q('Có: vẫn qua ống dẫn nước tiểu riêng xuống bóng đái rồi ra ống đái', 'Yes: it still goes through its own ureter to the bladder and urethra'), q('Đúng. Mỗi quả thận có một ống dẫn nước tiểu riêng cùng đổ về bóng đái chung, nên nước tiểu từ quả thận còn lại vẫn xuống bóng đái rồi ra ngoài bình thường.', 'Right. Each kidney has its own ureter draining into the shared bladder, so urine from the remaining kidney still reaches the bladder and exits normally.')],
              [q('Không: nước tiểu từ quả thận đó chảy thẳng ra ngoài, bỏ qua bóng đái chung', 'No: urine from that kidney exits straight out, skipping the shared bladder'), q('Quả thận còn lại vẫn nối với bóng đái qua ống dẫn nước tiểu riêng, nên nước tiểu vẫn xuống bóng đái chứa tạm trước khi ra ngoài qua ống đái.', 'The remaining kidney still connects to the bladder via its own ureter, so urine still collects in the bladder before leaving through the urethra.')],
              [q('Không: phải có đủ cả hai quả thận thì nước tiểu mới đi xuống', 'No: both kidneys must work for urine to move down'), q('Hai quả thận và hai ống dẫn hoạt động độc lập, cùng đổ vào một bóng đái; chỉ cần một bên còn hoạt động là nước tiểu vẫn xuống bóng đái được.', 'Both kidneys and ureters drain independently into the shared bladder; as long as one side works, urine still reaches the bladder.')]
            ], q('Mỗi quả thận có ống dẫn riêng cùng đổ về một bóng đái, nên nước tiểu từ quả thận còn lại vẫn xuống bóng đái rồi ra ngoài.', 'Because each kidney has its own ureter leading to one shared bladder, urine from the remaining kidney still travels to the bladder and out normally.')),

          { id: 'p-stones', type: 'mcq', kind: 'explain',
            prompt: q('Giả sử mỗi ngày An và Bình cùng thải 10 g muối khoáng. An có 2 lít nước tiểu, Bình có 0,8 lít. Nước tiểu của ai dễ kết tinh thành sỏi?', 'Suppose An and Binh each pass 10 g of mineral salts in a day. An makes 2 litres of urine, Binh only 0.8 litres. Whose urine forms crystals more easily?'),
            figure: { svg: picJars, alt: q('Hai bình nước tiểu: An 2 lít, Bình 0,8 lít; mỗi bạn thải 10 g muối.', 'Two jars of urine: An 2 litres, Binh 0.8 litres; each passes 10 g of salts.') },
            options: [
              { text: q('Bình, vì mỗi lít có 12,5 g muối', 'Binh, with 12.5 g of salts per litre'), correct: true, feedback: q('10 : 0,8 = 12,5 g/L, đặc hơn 10 : 2 = 5 g/L của An. Nước tiểu càng đặc, muối càng dễ kết tinh.', '10 ÷ 0.8 = 12.5 g/L, stronger than An\'s 10 ÷ 2 = 5 g/L. The stronger the urine, the more easily salts form crystals.') },
              { text: q('An, vì thải ra nhiều nước tiểu hơn', 'An, for passing more urine in the day'), feedback: q('Nhiều nước tiểu hơn thì muối loãng hơn: chỉ 5 g mỗi lít.', 'More urine means weaker salts: only 5 g per litre.') },
              { text: q('Như nhau, vì cùng thải 10 g muối', 'Both, since each passes 10 g of salts'), feedback: q('Cùng 10 g muối nhưng lượng nước khác nhau, nên độ đặc khác nhau.', 'The salt is the same 10 g, but the amounts of water differ, so the strengths differ.') }
            ],
            explain: q('Uống đủ nước làm nước tiểu loãng hơn nên muối khó kết tinh. Đau lưng dữ dội hoặc đi tiểu ra máu thì báo ngay người lớn.', 'Drinking enough water makes urine weaker, so salts crystallise less easily. Severe back pain or blood in urine means telling an adult right away.')}
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con dùng kiến thức về lọc máu và đường đi của nước tiểu để giải thích vài tình huống thực tế.',
          'Use what you learned about blood filtration and the urine pathway to explain real-life situations.'),
        figure: { svg: picSystem, alt: q('Hệ bài tiết nước tiểu ở người.', 'The human urinary system.') },
        questions: [
          { id: 'a-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picBloodInOut, alt: q('Một mạch đưa máu vào quả thận, một mạch đưa máu ra có dấu hỏi, và ống nước tiểu.', 'One vessel brings blood into a kidney, one takes blood out with a question mark, and a urine tube.') },
            prompt: q('Bác sĩ lấy máu ở mạch đi vào thận và mạch đi ra khỏi thận để so sánh. Máu đi ra khác máu đi vào ở điểm nào?', 'A doctor compares blood from the vessel entering a kidney with blood from the vessel leaving it. How does the blood leaving differ?'),
            options: [
              { text: q('Ít urea hơn, vẫn còn đủ tế bào máu đỏ', 'It has less urea but still has its red blood cells'), correct: true, feedback: q('Thận lấy bớt urea ra nước tiểu, còn tế bào máu đỏ quá lớn nên ở lại trong mạch.', 'The kidney moves some urea into urine, while red blood cells are too large and stay in the vessel.') },
              { text: q('Không còn tế bào máu đỏ, chỉ có huyết tương', 'It has no red blood cells left, only plasma'), feedback: q('Màng lọc giữ tế bào máu đỏ lại, nên máu ra khỏi thận vẫn có màu đỏ.', 'The filter holds red blood cells back, so blood leaving the kidney is still red.') },
              { text: q('Nhiều urea hơn, vì thận tạo ra urea', 'It has more urea, because kidneys produce urea'), feedback: q('Urea tạo ra chủ yếu ở gan. Thận chỉ lọc urea khỏi máu.', 'Urea is made mainly in the liver. The kidneys only filter it out of the blood.') }
            ],
            explain: q('Tuần hoàn đưa máu tới thận liên tục. Mỗi lần đi qua, máu bớt một phần urea rồi trở về tim.', 'Circulation keeps bringing blood to the kidneys. On each pass the blood loses some urea, then returns to the heart.')},

          { id: 'a-dialysis', type: 'mcq', kind: 'real-world',
            prompt: q('Máy chạy thận nhân tạo có một màng lọc. Để làm thay việc của thận, màng đó phải cho gì đi qua và giữ gì lại?', 'A dialysis machine contains a filter membrane. To do the kidney\'s job, what must it let through and what must it hold back?'),
            options: [
              { text: q('Cho urea, nước dư qua; giữ tế bào máu lại', 'Let urea and extra water through; hold back blood cells'), correct: true, feedback: q('Giống màng lọc cầu thận: chất nhỏ đi qua, tế bào máu và protein lớn ở lại.', 'It works like the glomerular filter: small substances pass, blood cells and large proteins stay.') },
              { text: q('Cho tế bào máu qua; giữ urea, nước dư lại', 'Let blood cells through; hold back urea and extra water'), feedback: q('Như vậy người bệnh mất máu mà chất thải vẫn còn trong người.', 'Then the patient would lose blood cells while the wastes stayed in the body.') },
              { text: q('Cho mọi thứ trong máu qua, không giữ gì lại', 'Let everything in the blood through; hold nothing back'), feedback: q('Cơ thể còn cần tế bào máu và protein, nên màng phải giữ chúng lại.', 'The body needs its blood cells and proteins, so the membrane must keep them.') }
            ],
            explain: q('Máy bắt chước việc lọc của thận. Chạy thận hay ghép thận là do bác sĩ quyết định cùng người bệnh và gia đình.', 'The machine copies the kidney\'s filtering. Doctors decide on dialysis or a transplant together with the patient and family.')},

          { id: 'a-water', type: 'mcq', kind: 'real-world',
            prompt: q('Trời nóng, Lan đi học về thấy khát, nước tiểu ít và vàng sẫm. Cách uống nào hợp lí nhất cho Lan?', 'After school on a hot day, Lan is thirsty and her urine is dark yellow and scant. What is the most sensible way for her to drink?'),
            options: [
              { text: q('Uống nước lọc từng ngụm, chia làm nhiều lần', 'Sip plain water, spread over several drinks'), correct: true, feedback: q('Uống từng ngụm, chia nhiều lần thì dễ chịu và bù dần phần nước đã mất qua mồ hôi.', 'Sipping over several drinks is comfortable and steadily replaces the water lost in sweat.') },
              { text: q('Uống một hơi thật nhiều nước cho nước tiểu trong', 'Gulp a lot of water at once to clear the urine'), feedback: q('Uống quá nhiều trong thời gian ngắn làm bụng khó chịu và có thể làm máu loãng quá mức.', 'Too much in a short time upsets the stomach and can make the blood too dilute.') },
              { text: q('Uống nước ngọt có ga để thay cho nước lọc', 'Drink fizzy soda in place of plain water'), feedback: q('Nước ngọt thêm nhiều đường mà cơ thể không cần. Nước lọc là đủ.', 'Soda adds a lot of sugar the body does not need. Plain water is enough.') }
            ],
            explain: q('Nước tiểu vàng sẫm thường là dấu hiệu cần uống thêm nước. Đi tiểu buốt, hoặc nước tiểu hồng, đỏ thì báo ngay người lớn. Người có bệnh thận uống theo lời bác sĩ.', 'Dark yellow urine is often a sign to drink more. If it hurts to pass urine, or urine looks pink or red, tell an adult at once. People with kidney disease drink as their doctor advises.')},

          { id: 'a-hold-urine', type: 'mcq', kind: 'real-world',
            prompt: q('Mai ngại đi vệ sinh ở trường nên cả buổi không uống nước. Lời khuyên nào tốt nhất cho Mai?', 'Mai does not like using the school toilet, so she drinks nothing all morning. What is the best advice for her?'),
            options: [
              { text: q('Cứ uống nước như thường và xin đi khi buồn tiểu', 'Drink as usual and ask to go when you need to'), correct: true, feedback: q('Uống đủ và đi kịp lúc giúp nước tiểu loãng và không ứ lâu. Con cứ xin phép, đó là nhu cầu bình thường.', 'Drinking enough and going on time keeps urine dilute and stops it sitting for long. Just ask: it is a normal need.') },
              { text: q('Không uống là tốt, vì thận sẽ được nghỉ ngơi', 'Not drinking is fine, because the kidneys get to rest'), feedback: q('Uống ít thì thận vẫn lọc máu, chỉ có nước tiểu là đặc hơn.', 'With little to drink, the kidneys still filter blood. Only the urine gets stronger.') },
              { text: q('Cứ uống nước, nhưng nhịn tiểu cho tới lúc về nhà', 'Drink as usual, but hold it until you get home'), feedback: q('Nhịn lâu làm bóng đái căng và nước tiểu ứ lại, dễ nhiễm khuẩn hơn.', 'Holding on for long stretches the bladder and lets urine sit, making infection more likely.') }
            ],
            explain: q('Nếu nhà vệ sinh ở trường làm con ngại, hãy nói với thầy cô hoặc bố mẹ để cùng tìm cách. Đi tiểu buốt hay phải đi liên tục thì cũng báo người lớn.', 'If the school toilet bothers you, tell a teacher or parent so you can sort it out together. Also tell an adult if passing urine hurts or you need to go all the time.')}
        ],
        mission: q('Một ngày đi học, con mang theo bình nước, uống đều và uống khi khát, rồi để ý màu nước tiểu. Ai có bệnh thận thì uống theo lời bác sĩ.',
          'For one school day, carry a water bottle, drink regularly and when thirsty, and notice your urine colour. Anyone with kidney disease follows their doctor\'s advice.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'role', front: q('Vì sao cơ thể không thể giữ lại các chất thải sinh ra từ trao đổi chất?', 'Why can the body not keep the wastes produced by metabolism?'),
            back: q('Các chất cặn bã như CO₂ và urea nếu ứ đọng sẽ gây ngộ độc; hệ bài tiết giúp lọc và đưa chúng ra môi trường ngoài.', 'If wastes like CO₂ and urea build up they poison the body; excretion filters and removes them.') },
          { id: 'organs', front: q('Ba cơ quan nào tham gia bài tiết chủ yếu? Cơ quan nào thải phần lớn chất thải hoà tan?', 'Which three organs mainly carry out excretion, and which clears most dissolved wastes?'),
            back: q('Phổi (thải CO₂), da (thải mồ hôi) và thận (lọc máu tạo nước tiểu — khoảng 90% chất thải hoà tan, không tính CO₂).', 'Lungs (CO₂), skin (sweat) and kidneys (filter blood into urine — about 90% of dissolved wastes, excluding CO₂).'),
            figure: { svg: picOrgans, alt: q('Phổi, da và thận.', 'Lungs, skin and kidneys.') } },
          { id: 'pathway', front: q('Nêu đúng thứ tự đường đi của nước tiểu.', 'State the pathway of urine in order.'),
            back: q('Thận → ống dẫn nước tiểu → bóng đái (bàng quang) → ống đái → ra ngoài.', 'Kidneys → ureters → bladder → urethra → out of the body.'),
            figure: { svg: picSystem, alt: q('Hệ bài tiết nước tiểu.', 'The human urinary system.') } },
          { id: 'kidney-vs-bladder', front: q('Thận và bóng đái (bàng quang) khác nhau ở điểm nào?', 'How do the kidneys differ from the bladder?'),
            back: q('Thận thực hiện lọc máu tạo nước tiểu; bóng đái chỉ là túi cơ tích trữ tạm nước tiểu trước khi thải ra ngoài.', 'Kidneys carry out blood filtration to form urine; the bladder is only a muscular storage sac.') },
          { id: 'filter', front: q('Màng lọc cầu thận và ống thận phối hợp tạo nước tiểu thế nào?', 'How do the glomerular filter and renal tubule work together to make urine?'),
            back: q('Màng lọc cầu thận lỗ siêu nhỏ giữ tế bào máu và protein lớn; nước, glucose, muối, urea vào dịch lọc cầu thận rồi ống thận tái hấp thụ chất cần thiết về máu, phần thừa thành nước tiểu.', 'The fine glomerular filter keeps blood cells and large proteins in blood; water, glucose, salts and urea enter filtrate, then the tubule reabsorbs needed substances leaving urine.'),
            figure: { svg: picFilter, alt: q('Tế bào máu và protein ở lại trong máu, các hạt nhỏ có cả ở máu và dịch lọc.', 'Blood cells and protein stay in the blood; small particles are found both in the blood and in the filtrate.') } },
          { id: 'protect', front: q('Nêu 3 việc đơn giản giúp phòng sỏi thận và bảo vệ hệ bài tiết.', 'Name 3 simple habits to prevent kidney stones and protect the excretory system.'),
            back: q('Uống đủ nước mỗi ngày (theo hướng dẫn bác sĩ nếu có bệnh thận), không nhịn tiểu, ăn vừa mặn và tránh nhiễm khuẩn.', 'Drink enough water daily (following a doctor\'s advice if you have kidney disease), do not hold urine, moderate salt and avoid infections.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-excretion", [
 {
  "q": "a-water",
  "img": "student-walking-hot-sun",
  "h": 225,
  "alt": {
   "vi": "Một nữ sinh mặc đồng phục, đeo ba lô, đang đi bộ.",
   "en": "A schoolgirl in uniform with a backpack is walking."
  }
 },
 {
  "q": "a-hold-urine",
  "img": "doctor-advising-student",
  "h": 225,
  "alt": {
   "vi": "Một bác sĩ mặc áo blouse trắng ngồi nói chuyện với một học sinh qua chiếc bàn.",
   "en": "A doctor in a white coat sits and talks with a student across a desk."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
