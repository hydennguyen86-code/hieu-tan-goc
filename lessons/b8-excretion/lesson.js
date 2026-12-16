/* b8-excretion - Human excretory system (Science 8, Chapter VII, Lesson 35, SGK KHTN 8 KNTT pp. 146-149).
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
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picHook = pic(
    box(24, 34, 150, 130, BLOOD, '#fee2e2') + lab(99, 86, 'Máu có chất thải', 'Blood with waste', BLOOD, 18) + lab(99, 126, 'CO₂, urea, muối', 'CO₂, urea, salts', MUTED, 18) +
    arrow(176, 98, 224, 98, INK, 5) +
    box(226, 34, 150, 130, KIDNEY, '#fef3c7') + lab(301, 86, 'Ai lọc 90%?', 'Who clears 90%?', KIDNEY, 18) + lab(301, 126, 'Thận hay bóng đái?', 'Kidneys or bladder?', BLADDER_EDGE, 18) +
    lab(200, 206, 'Cơ quan nào lọc máu tạo nước tiểu?', 'Which organ filters blood into urine?', INK, 18), 230);

  var picOrgans = pic(
    box(16, 26, 114, 146, '#0284c7', '#e0f2fe') + lab(73, 72, 'Phổi', 'Lungs', '#0369a1', 18) + lab(73, 122, 'thải CO₂', 'clear CO₂', INK, 18) +
    box(143, 26, 114, 146, '#ca8a04', '#fef9c3') + lab(200, 72, 'Da', 'Skin', '#a16207', 18) + lab(200, 122, 'mồ hôi', 'sweat', INK, 18) +
    box(270, 26, 114, 146, KIDNEY, '#fee2e2') + lab(327, 72, 'Thận', 'Kidneys', KIDNEY, 18) + lab(327, 122, '90% chất thải', '90% of waste', BLOOD, 18) +
    lab(200, 208, 'Ba cơ quan chính tham gia bài tiết', 'Three main organs of excretion', INK, 18), 230);

  var picSystem = pic(D.system({ labels: true }), 320);
  var picFilter = pic(D.filterSvg({ filtered: true }), 260);
  var picCircExcretion = pic(
    box(86, 12, 228, 48, BLOOD, '#fee2e2') + lab(200, 40, 'Tim & mạch máu', 'Heart & circulation', BLOOD, 18) +
    arrow(132, 60, 132, 100, BLOOD, 5) + lab(62, 82, 'Máu bẩn', 'Waste blood', BLOOD, 18) +
    arrow(268, 100, 268, 60, '#0284c7', 5) + lab(338, 82, 'Máu sạch', 'Clean blood', '#0284c7', 18) +
    box(76, 102, 248, 66, KIDNEY, '#fef2f2') + lab(200, 128, 'Thận: lọc tạo dịch lọc', 'Kidneys: filtrate', KIDNEY, 18) + lab(200, 156, 'ống thận tái hấp thụ', 'tubule reabsorbs', GREEN, 18) +
    arrow(200, 168, 200, 198, URINE_DARK, 5) +
    box(56, 200, 288, 44, BLADDER_EDGE, '#fef3c7') + lab(200, 226, 'Nước tiểu -> Bóng đái -> Ống đái', 'Urine -> Bladder -> Urethra', BLADDER_EDGE, 18), 258);
  var picCompare = pic(
    box(16, 24, 174, 156, KIDNEY, '#fee2e2') + lab(103, 66, 'Thận', 'Kidneys', KIDNEY, 20) + lab(103, 108, 'Lọc máu', 'Filter blood', INK, 18) + lab(103, 144, 'Tạo nước tiểu', 'Make urine', INK, 18) +
    box(210, 24, 174, 156, BLADDER_EDGE, '#fef3c7') + lab(297, 66, 'Bóng đái', 'Bladder', BLADDER_EDGE, 20) + lab(297, 108, 'Chỉ chứa tạm', 'Stores only', INK, 18) + lab(297, 144, 'Không lọc máu', 'No filtering', MUTED, 18) +
    lab(200, 212, 'Phân biệt thận và bóng đái (bàng quang)', 'Kidneys vs bladder', INK, 18), 234);

  var picWaterLow = pic(D.waterSvg('low'), 230);
  var picWaterOk = pic(D.waterSvg('enough'), 230);
  var picProtect = pic(
    box(16, 24, 174, 150, WATER, '#e0f2fe') + lab(103, 78, 'Uống đủ nước', 'Drink enough water', WATER, 18) + lab(103, 124, 'Không nhịn tiểu', 'Do not hold urine', INK, 18) +
    box(210, 24, 174, 150, GREEN, '#dcfce7') + lab(297, 78, 'Ăn ít mặn', 'Eat less salt', GREEN, 18) + lab(297, 124, 'Tránh nhiễm khuẩn', 'Avoid infection', INK, 18) +
    lab(200, 208, 'Bảo vệ hệ bài tiết mỗi ngày', 'Protect your kidneys every day', GREEN, 18), 230);

  var mapPic = pic(
    box(16, 16, 368, 56, KIDNEY, '#fee2e2') + lab(200, 50, 'HỆ BÀI TIẾT Ở NGƯỜI', 'HUMAN EXCRETORY SYSTEM', KIDNEY, 20) +
    box(16, 88, 176, 114, '#0284c7', '#e0f2fe') + lab(104, 126, 'Phổi, da, thận', 'Lungs, skin, kidneys', '#0369a1', 18) + lab(104, 166, 'Thận lọc 90%', 'Kidneys: 90%', INK, 18) +
    box(208, 88, 176, 114, BLADDER_EDGE, '#fef3c7') + lab(296, 126, 'Thận -> ống dẫn', 'Kidneys -> ureters', BLADDER_EDGE, 18) + lab(296, 166, '-> bóng đái -> ống đái', '-> bladder -> urethra', INK, 18) +
    box(16, 218, 368, 88, GREEN, '#dcfce7') + lab(200, 254, 'Uống đủ nước, không nhịn tiểu', 'Drink water, do not hold urine', GREEN, 18) + lab(200, 286, 'Phòng sỏi thận, viêm cầu thận, suy thận', 'Prevent stones and kidney disease', INK, 18), 324);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3 "Metabolic Reactions", CC BY-NC 4.0; words and pictures our own) */
  var PURPLE = '#7c3aed';
  function particle(id, x, y) {
    var p = M.PARTICLES.filter(function (o) { return o.id === id; })[0];
    return '<circle class="particle p-' + id + '" cx="' + x + '" cy="' + y + '" r="' + (p.r + 1) + '" fill="' + p.fill + '"/>';
  }
  /* Phong's claim as a picture: glomerulus -> filtrate (water, glucose, salts, urea) -> ? -> urine. No way back to the blood is drawn. */
  var picFiltrate = pic(
    box(8, 60, 90, 90, KIDNEY, '#fee2e2') + lab(53, 102, 'Cầu thận', 'Glomerulus', KIDNEY, 18) +
    arrow(100, 105, 124, 105, INK, 4) +
    box(126, 60, 120, 90, WATER, '#e0f2fe') +
    particle('water', 148, 86) + particle('water', 172, 124) + particle('glucose', 198, 84) + particle('glucose', 224, 122) +
    particle('salt', 222, 92) + particle('salt', 150, 122) + particle('urea', 176, 98) + particle('urea', 200, 112) +
    arrow(248, 105, 272, 105, INK, 4) + lab(260, 86, '?', '?', PURPLE, 26) +
    box(274, 60, 118, 90, BLADDER_EDGE, '#fef3c7') + lab(333, 102, 'Nước tiểu', 'Urine', BLADDER_EDGE, 18) +
    lab(186, 178, 'Dịch lọc', 'Filtrate', WATER, 18) +
    lab(200, 218, 'nước, glucose, muối, urea', 'water, glucose, salts, urea', INK, 18), 246);
  /* both kidneys (same outline as the lab); the right one greyed out: it does not work. No ureters, no arrows: the child decides the path. */
  var picOneKidney = pic('<g transform="translate(0 14)">' +
    '<path class="kidney k-on" d="M150,52 C112,52 106,120 150,120 C166,120 166,102 158,92 C152,86 158,76 164,68 C168,58 162,52 150,52 Z" fill="' + C.kidneySoft + '" stroke="' + KIDNEY + '" stroke-width="3.5"/>' +
    '<path class="kidney k-off" d="M250,52 C288,52 294,120 250,120 C234,120 234,102 242,92 C248,86 242,76 236,68 C232,58 238,52 250,52 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3.5" opacity="0.6"/>' +
    '<path class="bladder" d="M162,226 Q162,194 200,194 Q238,194 238,226 Q238,264 200,268 Q162,264 162,226 Z" fill="' + C.bladder + '" stroke="' + BLADDER_EDGE + '" stroke-width="3.5"/>' +
    '<path class="urethra" d="M200,268 L200,308" stroke="#ca8a04" stroke-width="7" stroke-linecap="round"/>' +
    lab(200, 158, '?', '?', PURPLE, 40) +
    lab(98, 160, 'thận', 'kidney', KIDNEY, 18) +
    lab(264, 232, 'bóng đái', 'bladder', BLADDER_EDGE, 18, 'start') + lab(214, 300, 'ống đái', 'urethra', '#ca8a04', 18, 'start') +
    '</g>' + lab(200, 30, 'Minh hoạ', 'Illustration', MUTED, 18), 336);
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-excretion',
    version: 4,
    minutes: 30,
    summary: q('Mỗi ngày tế bào tạo ra nhiều chất thải. Hệ bài tiết lọc máu và đưa nước tiểu ra ngoài bằng cách nào, và thận khác bóng đái ở điểm nào?',
      'Every day cells produce wastes. How does the excretory system filter blood and remove urine, and how do kidneys differ from the bladder?'),

    terms: [
      { vi: 'hệ bài tiết', en: 'excretory system', note: q('lọc và thải chất cặn bã, chất độc ra ngoài', 'filters and removes metabolic wastes and toxins') },
      { vi: 'thận', en: 'kidney', note: q('cơ quan lọc máu tạo nước tiểu, thải khoảng 90% chất bài tiết', 'filters blood to make urine, clearing about 90% of wastes') },
      { vi: 'cầu thận', en: 'glomerulus', note: q('búi mao mạch có màng lọc lỗ 30-40 Å trong mỗi đơn vị thận', 'tiny capillary knot with 30-40 Å pores inside each nephron') },
      { vi: 'dịch lọc cầu thận', en: 'glomerular filtrate', note: q('dịch lọt qua màng lọc cầu thận trước khi ống thận tái hấp thụ tạo nước tiểu', 'fluid passing the glomerular filter before the renal tubule reabsorbs needed substances') },
      { vi: 'ống dẫn nước tiểu', en: 'ureter', note: q('ống đưa nước tiểu từ thận xuống bóng đái', 'tube carrying urine from a kidney to the bladder') },
      { vi: 'bóng đái (bàng quang)', en: 'urinary bladder', note: q('túi chứa tạm nước tiểu trước khi thải ra ngoài', 'sac that stores urine until it leaves the body') },
      { vi: 'ống đái', en: 'urethra', note: q('ống đưa nước tiểu từ bóng đái ra ngoài cơ thể', 'tube carrying urine from the bladder out of the body') },
      { vi: 'sỏi thận', en: 'kidney stone', note: q('tinh thể muối lắng đọng tạo sỏi trong thận', 'hard salt crystals formed inside the kidney') }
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
        scenario: q('Khi thận bị suy nặng, một cách điều trị phổ biến là chạy thận nhân tạo — dùng máy lọc máu thay thận vài lần mỗi tuần — bên cạnh phương án ghép thận.',
          'When kidneys fail, one common treatment is dialysis — using a machine to filter blood several times a week — alongside kidney transplantation.'),
        figure: { svg: picHook, alt: q('Sơ đồ đặt câu hỏi cơ quan nào lọc 90 phần trăm chất thải trong máu để tạo nước tiểu.', 'Diagram asking which organ filters 90 percent of wastes from blood to make urine.') },
        prompt: q('Trong cơ thể người khoẻ mạnh, bộ phận nào lọc máu để tạo ra nước tiểu?', 'In a healthy body, which organ filters blood to make urine?'),
        options: [
          { text: q('Hai quả thận', 'The two kidneys') },
          { text: q('Bóng đái (bàng quang)', 'The urinary bladder') },
          { text: q('Dạ dày và ruột non', 'The stomach and small intestine') },
          { text: q('Ống dẫn nước tiểu', 'The ureters') }
        ],
        answer: 0,
        reveal: q('Hai quả thận lọc máu và tạo ra nước tiểu, thải tới khoảng 90% sản phẩm bài tiết của cơ thể. Bóng đái chỉ là túi chứa tạm nước tiểu do thận tạo ra.',
          'The two kidneys filter blood to make urine, removing about 90% of the body\'s wastes. The bladder only stores the urine made by the kidneys.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm lần lượt ba phần của mô hình: dự đoán rồi bấm lọc máu ở cầu thận, theo dõi từng chặng đường đi của nước tiểu, và so sánh uống ít nước với uống đủ nước.',
          'Work through all three parts of the lab: predict and run blood filtration, step along the urine pathway, and compare little water with enough water.'),
        widget: 'b8-excretion/kidney-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Lọc máu ở thận**, con chọn dự đoán trước về tế bào máu đỏ.', 'In **1. Kidney filter**, pick your prediction about red blood cells first.') },
          { id: 'filter', auto: true, text: q('Bấm **Bắt đầu lọc máu** để xem hạt nào ở lại trong máu, hạt nào vào dịch lọc cầu thận và được ống thận tái hấp thụ.', 'Press **Run blood filtration** to see what stays in blood, enters glomerular filtrate, and is reabsorbed by the tubule.') },
          { id: 'pathway', auto: true, text: q('Ở phần **2. Đường đi nước tiểu**, con bấm đủ cả 4 cơ quan từ thận tới ống đái.', 'In **2. Urine pathway**, tap all 4 organs from kidneys to urethra.') },
          { id: 'water', auto: true, text: q('Ở phần **3. Uống nước và sỏi thận**, con xem cả hai mức uống nước để so sánh.', 'In **3. Water & stones**, view both water levels to compare them.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Mỗi ngày tế bào trao đổi chất và sinh ra chất cặn bã, chất độc như carbon dioxide hay urea. Nếu các chất này ứ đọng, cơ thể sẽ bị ngộ độc.',
            'Every day cells carry out metabolism and produce wastes and toxins such as carbon dioxide and urea. If these build up, they poison the body.') },
          { type: 'chain', title: q('Vai trò của hệ bài tiết và các cơ quan tham gia', 'Role of excretion and the organs involved'), items: [
            { svg: picOrgans, alt: q('Ba cơ quan bài tiết chính: phổi thải CO₂, da thải mồ hôi, thận thải 90 phần trăm chất thải qua nước tiểu.', 'Three main excretory organs: lungs remove CO₂, skin releases sweat, kidneys clear 90 percent of waste in urine.'),
              text: q('**Phổi** thải CO₂, **da** thải mồ hôi, còn **thận** lọc máu thải nước tiểu, đảm nhận tới **90%** lượng bài tiết.', '**Lungs** clear CO₂, **skin** releases sweat, and **kidneys** filter blood into urine, handling about **90%** of excretion.') },
            { svg: picFilter, alt: q('Màng lọc cầu thận giữ lại tế bào máu đỏ và protein lớn; nước, glucose, muối và urea vào dịch lọc rồi ống thận tái hấp thụ chất cần thiết.', 'The glomerular filter keeps red blood cells and large proteins in blood; water, glucose, salts and urea enter filtrate and the tubule reabsorbs what is needed.'),
              text: q('Cầu thận tạo **dịch lọc cầu thận**; **ống thận** tái hấp thụ nước, glucose, muối cần thiết, phần thừa thành nước tiểu.', 'Glomeruli form **glomerular filtrate**; **tubules** reabsorb needed water, glucose and salts, leaving final urine.') }
          ] },
          { type: 'check', question: { id: 'c-organs', type: 'mcq', kind: 'explain',
            prompt: q('Cơ quan nào thải tới khoảng 90% sản phẩm bài tiết của cơ thể người?', 'Which organ removes about 90% of the human body\'s excretory wastes?'),
            options: [
              { text: q('Thận, thông qua việc lọc máu tạo nước tiểu', 'The kidneys, by filtering blood to make urine'), correct: true, feedback: q('Đúng rồi. Phổi và da cũng bài tiết, nhưng thận đảm nhận tới khoảng 90% sản phẩm bài tiết.', 'Right. The lungs and skin also excrete wastes, but the kidneys handle about 90%.') },
              { text: q('Phổi, thông qua việc hít thở không khí mỗi phút', 'The lungs, by breathing air in and out every minute'), feedback: q('Phổi chủ yếu thải khí carbon dioxide và một ít hơi nước, không phải 90% tổng sản phẩm bài tiết.', 'The lungs mainly remove carbon dioxide and some water vapour, not 90% of all wastes.') },
              { text: q('Da, thông qua các tuyến mồ hôi trên toàn bộ cơ thể', 'The skin, through sweat glands across the whole body'), feedback: q('Da chỉ thải một phần nhỏ nước và muối qua mồ hôi. Cơ quan bài tiết chính là thận.', 'Skin removes only a small amount of water and salts in sweat. The main excretory organ is the kidney.') }
            ],
            explain: q('Phổi thải CO₂, da thải mồ hôi, còn thận lọc máu thải nước tiểu và đảm nhận tới 90% sản phẩm bài tiết.', 'The lungs clear CO₂, the skin releases sweat, and the kidneys filter blood into urine, doing about 90% of excretion.') } },
          { type: 'chain', title: q('Đường đi của nước tiểu: phân biệt thận và bóng đái', 'Urine pathway: kidneys vs bladder'), items: [
            { svg: picSystem, alt: q('Hệ bài tiết nước tiểu gồm hai quả thận, hai ống dẫn nước tiểu, bóng đái và ống đái.', 'The urinary system: two kidneys, two ureters, bladder and urethra.'),
              text: q('Nước tiểu đi theo một chiều: **thận → ống dẫn nước tiểu → bóng đái (bàng quang) → ống đái** ra ngoài.', 'Urine flows one way: **kidneys → ureters → bladder → urethra** and out of the body.') },
            { svg: picCompare, alt: q('So sánh thận (lọc máu, tạo nước tiểu) với bóng đái (chỉ chứa tạm, không lọc máu).', 'Comparing kidneys (filter blood, make urine) with bladder (stores urine only, no filtering).'),
              text: q('**Thận** lọc máu tạo nước tiểu. **Bóng đái (bàng quang)** chỉ là túi cơ chứa tạm nước tiểu, không lọc máu.', '**Kidneys** filter blood to make urine. The **bladder** is only a muscular sac that stores urine; it does not filter blood.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Bóng đái (bàng quang) lọc máu để tạo nước tiểu."** Không đúng. Quá trình lọc máu diễn ra hoàn toàn ở hai quả thận. Bóng đái chỉ chứa tạm nước tiểu rồi co bóp đẩy qua ống đái.',
            '**"The bladder filters blood to make urine."** Not true. Blood is filtered entirely in the two kidneys. The bladder only stores urine and squeezes it out through the urethra.') },
          { type: 'check', question: { id: 'c-kidney-bladder', type: 'mcq', kind: 'explain',
            prompt: q('Thận khác bóng đái (bàng quang) ở điểm cơ bản nào?', 'What is the main difference between the kidneys and the bladder?'),
            options: [
              { text: q('Thận lọc máu tạo nước tiểu; bóng đái chỉ chứa tạm', 'Kidneys filter blood into urine; the bladder only stores it'), correct: true, feedback: q('Chính xác. Thận là nơi lọc máu, còn bóng đái chỉ tích trữ nước tiểu trước khi đi tiểu.', 'Exactly. The kidneys filter blood, while the bladder holds urine until urination.') },
              { text: q('Bóng đái lọc máu tạo nước tiểu; thận chỉ chứa tạm nước tiểu', 'The bladder filters blood into urine; kidneys only store urine'), feedback: q('Con đang nhớ ngược hai cơ quan rồi. Thận mới có cầu thận để lọc máu.', 'You swapped the two organs. The kidneys have glomeruli that filter blood.') },
              { text: q('Cả hai cơ quan đều chỉ dẫn nước tiểu ra ngoài mà không lọc máu', 'Both organs only carry urine out without filtering any blood'), feedback: q('Ống dẫn nước tiểu và ống đái mới làm nhiệm vụ dẫn. Thận lọc máu, bóng đái chứa tạm.', 'The ureters and urethra carry urine. Kidneys filter blood and the bladder stores it.') }
            ],
            explain: q('Mỗi cơ quan có một việc riêng: thận lọc máu, ống dẫn nước tiểu dẫn xuống, bóng đái chứa tạm, ống đái thải ra ngoài.', 'Each organ has one job: kidneys filter blood, ureters carry urine down, the bladder stores it, and the urethra carries it out.') } },
          { type: 'chain', title: q('Một số bệnh về hệ bài tiết và cách phòng tránh', 'Kidney diseases and how to prevent them'), items: [
            { svg: picWaterLow, alt: q('Nước tiểu đặc khi uống ít nước làm nhiều tinh thể muối lắng xuống dễ tạo sỏi thận.', 'Concentrated urine from drinking little water lets salt crystals settle into kidney stones.'),
              text: q('Uống ít nước khiến muối khoáng (như calcium oxalate) dễ kết tinh gây **sỏi thận**. Vi khuẩn còn có thể gây **viêm cầu thận**.', 'Drinking too little lets salts like calcium oxalate crystallise into **kidney stones**. Bacteria can also cause **glomerulonephritis**.') },
            { svg: picWaterOk, alt: q('Uống đủ nước giúp nước tiểu loãng, muối dễ trôi ra ngoài.', 'Drinking enough water keeps urine dilute so salts flush out.'),
              text: q('Bệnh thận kéo dài, đái tháo đường hay tăng huyết áp có thể dẫn tới **suy thận** — thận không còn lọc máu tốt.', 'Long-term kidney disease, diabetes or high blood pressure can lead to **kidney failure**, when kidneys can no longer filter well.') },
            { svg: picProtect, alt: q('Bốn thói quen bảo vệ thận: uống đủ nước, không nhịn tiểu, ăn ít mặn, tránh nhiễm khuẩn.', 'Four habits to protect kidneys: drink enough water, do not hold urine, eat less salt, avoid infection.'),
              text: q('Để bảo vệ hệ bài tiết: **uống đủ nước**, **không nhịn tiểu**, ăn hợp lí, tránh nhiễm khuẩn mũi họng.', 'To protect your kidneys: **drink enough water**, **do not hold urine**, eat sensibly and treat throat or skin infections early.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Nhịn tiểu lâu làm bóng đái căng quá mức, nước tiểu ứ đọng dễ tạo điều kiện cho vi khuẩn sinh sôi và muối lắng đọng.',
            'Holding urine for too long stretches the bladder and lets stale urine sit, making it easier for bacteria to grow and salts to settle.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Bản đồ tóm tắt hệ bài tiết ở người: các cơ quan tham gia, đường đi nước tiểu và cách phòng bệnh.', 'Summary map of the human excretory system: organs, urine pathway and prevention.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picOrgans, alt: q('Phổi, da và thận cùng tham gia bài tiết.', 'Lungs, skin and kidneys all excrete wastes.'),
            text: q('Thận lọc máu, thải khoảng 90% chất bài tiết.', 'Kidneys filter blood and clear about 90% of wastes.') },
          { svg: picSystem, alt: q('Đường đi nước tiểu qua bốn cơ quan.', 'Path of urine through four organs.'),
            text: q('Thận → ống dẫn nước tiểu → bóng đái → ống đái.', 'Kidneys → ureters → bladder → urethra.') },
          { svg: picCompare, alt: q('Phân biệt thận và bóng đái.', 'Kidneys compared with bladder.'),
            text: q('Thận lọc máu; bóng đái chỉ chứa tạm nước tiểu.', 'Kidneys filter blood; the bladder only stores urine.') },
          { svg: picProtect, alt: q('Các thói quen bảo vệ hệ bài tiết.', 'Habits that protect the excretory system.'),
            text: q('Uống đủ nước, không nhịn tiểu để phòng sỏi thận.', 'Drink enough water and do not hold urine.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Máu mang chất thải từ tế bào theo động mạch thận tới hai quả thận để lọc, rồi máu sạch theo tĩnh mạch thận về tuần hoàn chung.', 'Blood carries cell wastes via the renal artery to the kidneys for filtering, then clean blood returns via the renal vein.') }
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
            prompt: q('Xếp mỗi sản phẩm bài tiết về đúng cơ quan thải chính.', 'Sort each excretory waste to the main organ that removes it.'),
            buckets: [
              { id: 'kidney', label: q('Thận', 'Kidneys') },
              { id: 'lung', label: q('Phổi', 'Lungs') },
              { id: 'skin', label: q('Da', 'Skin') }
            ],
            items: [
              { text: q('Nước tiểu chứa urea', 'Urine containing urea'), bucket: 'kidney', feedback: q('Thận lọc máu tạo nước tiểu chứa urea và muối thừa.', 'Kidneys filter blood to make urine with urea and extra salts.') },
              { text: q('Khí carbon dioxide (CO₂)', 'Carbon dioxide gas (CO₂)'), bucket: 'lung', feedback: q('Phổi thải khí CO₂ ra ngoài khi ta thở ra.', 'The lungs remove CO₂ when we breathe out.') },
              { text: q('Mồ hôi trên bề mặt cơ thể', 'Sweat on the body surface'), bucket: 'skin', feedback: q('Các tuyến mồ hôi ở da tiết mồ hôi ra bề mặt da.', 'Sweat glands in the skin release sweat onto the surface.') },
              { text: q('Khoảng 90% tổng sản phẩm bài tiết', 'About 90% of all excretory wastes'), bucket: 'kidney', feedback: q('Thận đảm nhận khoảng 90% lượng sản phẩm bài tiết của cơ thể.', 'The kidneys handle about 90% of the body\'s excretory wastes.') }
            ],
            explain: q('Phổi thải CO₂, da thải mồ hôi, còn thận lọc máu tạo nước tiểu và gánh khoảng 90% lượng bài tiết.', 'Lungs clear CO₂, skin releases sweat, and kidneys filter blood into urine, clearing about 90% of wastes.') },

          { id: 'p-filter', type: 'mcq', kind: 'predict',
            prompt: q('Ở người khoẻ mạnh, thành phần nào sau đây KHÔNG lọt qua màng lọc cầu thận vào dịch lọc cầu thận?', 'In a healthy person, which of these does NOT pass through the glomerular filter into glomerular filtrate?'),
            options: [
              { text: q('Tế bào máu đỏ và protein kích thước lớn', 'Red blood cells and large proteins'), correct: true, feedback: q('Đúng rồi. Lỗ màng lọc cầu thận rất nhỏ (30–40 Å) nên giữ lại tế bào máu đỏ và protein lớn trong máu.', 'Right. Tiny 30–40 Å pores keep red blood cells and large proteins inside the blood.') },
              { text: q('Nước và các phân tử urea nhỏ trong huyết tương', 'Water and small urea molecules in blood plasma'), feedback: q('Nước và urea kích thước nhỏ nên lọt vào dịch lọc cầu thận; sau đó ống thận tái hấp thụ phần nước cần thiết.', 'Water and urea are tiny and enter the filtrate; the tubule then reabsorbs needed water.') },
              { text: q('Đường glucose và muối khoáng hòa tan trong máu', 'Dissolved glucose and mineral salts in blood'), feedback: q('Glucose và muối khoáng rất nhỏ nên lọt vào dịch lọc cầu thận, rồi được ống thận tái hấp thụ lại về máu.', 'Glucose and mineral salts pass into the filtrate and are then reabsorbed by the renal tubule.') }
            ],
            explain: q('Màng lọc cầu thận (lỗ 30–40 Å) giữ tế bào máu và protein lớn trong máu; nước, glucose, muối và urea vào dịch lọc rồi ống thận tái hấp thụ chất cần thiết.', 'Tiny glomerular pores keep blood cells and large proteins in blood; water, glucose, salts and urea enter filtrate and tubules reabsorb needed substances.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-exc-err-no-reabsorb', 'find-error', q('Bạn Phong nói: “Mọi thứ lọt qua màng lọc cầu thận vào dịch lọc đều là chất thải nên bị đẩy thẳng ra nước tiểu.” Phong sai ở đâu?', 'Phong says: "Everything that passes through the glomerulus into filtrate is waste and goes straight out in urine." Where is Phong wrong?'),
            { svg: picFiltrate, alt: q('Sơ đồ lời của Phong: cầu thận lọc ra dịch lọc gồm nước, glucose, muối, urea; mũi tên có dấu hỏi dẫn tới nước tiểu.', 'Phong\'s idea as a diagram: the glomerulus makes filtrate with water, glucose, salts and urea; an arrow marked ? leads to urine.') }, [
              [q('Dịch lọc còn nước, glucose, muối cần thiết và được ống thận tái hấp thụ', 'Filtrate still contains needed water, glucose, and salts reabsorbed by tubules'), q('Đúng. Màng lọc cầu thận cho các phân tử nhỏ như nước và glucose đi qua; sau đó ống thận tái hấp thụ lại các chất có ích về máu.', 'Right. Small useful molecules like water and glucose enter filtrate, and kidney tubules reabsorb them back into blood.')],
              [q('Màng lọc cầu thận không cho nước đi qua nên nước tiểu không có nước', 'The glomerular filter blocks water so urine contains no water'), q('Nước lọt qua màng lọc cầu thận rất dễ; phần lớn nước được ống thận tái hấp thụ, phần dư cùng chất thải tạo thành nước tiểu.', 'Water passes easily into filtrate; most is reabsorbed by tubules, while the surplus and wastes form urine.')],
              [q('Phong nói đúng vì chỉ tế bào máu là chất có ích cho cơ thể', 'Phong is right because only blood cells are useful to the body'), q('Ngoài tế bào máu (không lọt qua màng lọc), nước, glucose và muối khoáng cũng rất cần cho cơ thể nên ống thận phải giữ lại.', 'Besides blood cells (too large to filter), water, glucose, and minerals are also vital, so kidney tubules reclaim them.')]
            ], q('Tạo nước tiểu gồm lọc ở cầu thận và tái hấp thụ ở ống thận để giữ lại nước, glucose, muối cần thiết cho máu.', 'Urine formation includes glomerular filtration followed by tubular reabsorption to return needed water, glucose, and salts to blood.')),

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: "Bóng đái là nơi lọc máu chính; nếu bóng đái hỏng thì máu sẽ đầy chất độc ngay." Minh nhầm ở đâu?', 'Minh says: "The bladder is the main blood filter; if it fails, blood fills with toxins at once." Where is Minh wrong?'),
            options: [
              { text: q('Thận mới lọc máu; bóng đái chỉ chứa tạm nước tiểu', 'Kidneys filter blood; the bladder only stores urine'), correct: true, feedback: q('Chính xác. Nếu thận hỏng mới khiến chất độc ứ trong máu. Bóng đái chỉ là túi chứa tạm nước tiểu.', 'Right. Kidney failure lets toxins build up in blood; the bladder only stores urine temporarily.') },
              { text: q('Phổi mới lọc urea trong máu, còn thận và bóng đái đều chỉ chứa', 'Lungs filter urea from blood; kidneys and bladder only store it'), feedback: q('Phổi chỉ thải khí CO₂. Lọc urea và muối thừa khỏi máu là việc của hai quả thận.', 'Lungs remove CO₂ gas. Filtering urea and extra salts from blood is the kidneys\' job.') },
              { text: q('Ống dẫn nước tiểu mới lọc máu, còn bóng đái chỉ đẩy nước tiểu ra', 'Ureters filter blood, while the bladder pushes urine out'), feedback: q('Ống dẫn nước tiểu chỉ là ống dẫn từ thận xuống bóng đái, không có đơn vị lọc máu.', 'Ureters are just tubes from the kidneys to the bladder; they do not filter blood.') }
            ],
            explain: q('Thận lọc máu tạo nước tiểu; bóng đái chỉ chứa tạm nước tiểu rồi thải qua ống đái.', 'Kidneys filter blood into urine; the bladder only stores urine before it exits through the urethra.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Điều gì xảy ra nếu một viên sỏi thận rơi xuống làm tắc một bên ống dẫn nước tiểu?', 'What happens if a kidney stone drops down and blocks one ureter?'),
            options: [
              { text: q('Nước tiểu từ quả thận đó bị ứ lại, khó xuống bóng đái', 'Urine from that kidney backs up and cannot reach the bladder'), correct: true, feedback: q('Đúng rồi. Ống dẫn nước tiểu nối thận với bóng đái, nên bị tắc sẽ làm nước tiểu ứ ở thận và gây đau dữ dội.', 'Right. The ureter links the kidney to the bladder, so a blockage backs up urine in that kidney and causes severe pain.') },
              { text: q('Bóng đái tự động lọc máu thay cho quả thận bị tắc đó', 'The bladder automatically starts filtering blood for that kidney'), feedback: q('Bóng đái không có cầu thận nên không bao giờ lọc máu thay thận được.', 'The bladder has no glomeruli and can never filter blood instead of a kidney.') },
              { text: q('Máu ngừng chảy qua phổi nên cơ thể không thải được CO₂ nữa', 'Blood stops flowing through the lungs so CO₂ cannot leave'), feedback: q('Đường dẫn nước tiểu ở hệ bài tiết không chặn dòng máu qua phổi.', 'A blocked ureter in the urinary system does not stop blood flow through the lungs.') }
            ],
            explain: q('Ống dẫn nước tiểu là đường nối duy nhất từ mỗi quả thận xuống bóng đái; khi bị tắc bởi sỏi, nước tiểu không thoát xuống được.', 'Each ureter is the only path from its kidney to the bladder; a stone blocking it stops urine from draining.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 7.3, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-exc-whatif-one-kidney-path', 'what-if', q('Nếu một quả thận không làm việc (minh hoạ), nước tiểu từ quả thận còn lại có xuống bóng đái rồi ra ngoài như bình thường không?', 'If one kidney stops working (illustrative), does urine from the remaining kidney still travel to the bladder and out normally?'),
            { svg: picOneKidney, alt: q('Sơ đồ minh hoạ gồm hai quả thận (một quả tô mờ), bóng đái và ống đái kèm dấu hỏi, không vẽ mũi tên đường đi.', 'Illustrative diagram showing two kidneys (one dimmed), the bladder, and the urethra with a question mark and no path arrows.') }, [
              [q('Có: vẫn qua ống dẫn nước tiểu riêng xuống bóng đái rồi ra ống đái', 'Yes: it still goes through its own ureter to the bladder and urethra'), q('Đúng. Mỗi quả thận có một ống dẫn nước tiểu riêng cùng đổ về bóng đái chung, nên nước tiểu từ quả thận còn lại vẫn xuống bóng đái rồi ra ngoài bình thường.', 'Right. Each kidney has its own ureter draining into the shared bladder, so urine from the remaining kidney still reaches the bladder and exits normally.')],
              [q('Không: nước tiểu từ quả thận đó chảy thẳng ra ngoài, bỏ qua bóng đái', 'No: urine from that kidney goes straight out, skipping the bladder'), q('Quả thận còn lại vẫn nối với bóng đái qua ống dẫn nước tiểu riêng, nên nước tiểu vẫn xuống bóng đái chứa tạm trước khi ra ngoài qua ống đái.', 'The remaining kidney still connects to the bladder via its own ureter, so urine still collects in the bladder before leaving through the urethra.')],
              [q('Không: phải có cả hai quả thận hoạt động nước tiểu mới xuống bóng đái', 'No: both kidneys must work together for urine to reach the bladder'), q('Hai quả thận và hai ống dẫn hoạt động độc lập, cùng đổ vào một bóng đái; chỉ cần một bên còn hoạt động là nước tiểu vẫn xuống bóng đái được.', 'Both kidneys and ureters drain independently into the shared bladder; as long as one side works, urine still reaches the bladder.')]
            ], q('Mỗi quả thận có ống dẫn riêng cùng đổ về một bóng đái, nên nước tiểu từ quả thận còn lại vẫn xuống bóng đái rồi ra ngoài.', 'Because each kidney has its own ureter leading to one shared bladder, urine from the remaining kidney still travels to the bladder and out normally.')),

          { id: 'p-stones', type: 'mcq', kind: 'explain',
            prompt: q('Thói quen nào sau đây làm TĂNG nguy cơ bị sỏi thận nhất?', 'Which habit increases the risk of kidney stones the most?'),
            options: [
              { text: q('Ít uống nước, ăn quá mặn và hay nhịn tiểu', 'Drinking little water, eating very salty food and holding urine'), correct: true, feedback: q('Đúng rồi. Nước tiểu đặc và ứ đọng lâu khiến muối khoáng dễ kết tinh tạo sỏi.', 'Right. Concentrated, stagnant urine lets mineral salts crystallise into stones.') },
              { text: q('Uống đủ nước rải đều trong ngày và đi tiểu ngay khi buồn tiểu', 'Drinking enough water through the day and urinating when needed'), feedback: q('Đây là thói quen tốt giúp phòng sỏi thận, không phải nguyên nhân gây sỏi.', 'That is a healthy habit that helps prevent stones, not cause them.') },
              { text: q('Tập thể dục vừa sức và giữ vệ sinh sạch sẽ mỗi ngày', 'Exercising moderately and keeping good hygiene every day'), feedback: q('Vận động hợp lí và giữ vệ sinh giúp cơ thể khoẻ mạnh, không làm tăng nguy cơ sỏi thận.', 'Moderate exercise and hygiene keep the body healthy and do not raise stone risk.') }
            ],
            explain: q('Uống ít nước, ăn quá mặn và nhịn tiểu khiến muối dễ lắng đọng kết tinh thành sỏi trong thận.', 'Drinking too little, eating too much salt and holding urine let salts settle into kidney stones.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con dùng kiến thức về lọc máu và đường đi của nước tiểu để giải thích vài tình huống thực tế.',
          'Use what you learned about blood filtration and the urine pathway to explain real-life situations.'),
        figure: { svg: picSystem, alt: q('Hệ bài tiết nước tiểu ở người.', 'The human urinary system.') },
        questions: [
          { id: 'a-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picCircExcretion, alt: q('Sơ đồ phối hợp hệ tuần hoàn đưa máu chứa chất thải tới thận lọc trả máu sạch về tim, còn nước tiểu đi theo đường riêng ra bóng đái và ống đái.', 'Diagram showing circulation bringing waste blood to kidneys and returning clean blood, while urine leaves separately via bladder and urethra.') },
            prompt: q('Dựa vào sơ đồ trên, hệ tuần hoàn và hệ bài tiết phối hợp thế nào khi máu đi qua thận?', 'From the diagram above, how do the circulatory and excretory systems work together at the kidneys?'),
            options: [
              { text: q('Tuần hoàn đưa máu bẩn tới thận lọc sạch; nước tiểu đi riêng ra ngoài', 'Circulation brings waste blood to kidneys to clean; urine exits separately'), correct: true, feedback: q('Đúng rồi. Máu rời thận ít urea và chất thải hòa tan hơn, quay lại tuần hoàn, còn nước tiểu đi theo đường riêng qua bóng đái ra ngoài.', 'Right. Cleaner blood returns to circulation while urine leaves via its own path through the bladder.') },
              { text: q('Thận lọc hết tế bào máu đỏ sang nước tiểu rồi trả nước về tim', 'Kidneys filter all red blood cells into urine and return water to the heart'), feedback: q('Tế bào máu đỏ quá lớn nên ở lại trong mạch máu; máu rời thận vẫn giữ nguyên tế bào máu đỏ.', 'Red blood cells are too large to pass the filter; blood leaving the kidneys still keeps them.') },
              { text: q('Bóng đái bơm nước tiểu ngược vào tĩnh mạch thận để nuôi tim', 'The bladder pumps urine back into the renal vein to feed the heart'), feedback: q('Nước tiểu đi một chiều ra ngoài qua ống đái, không bao giờ đi ngược vào mạch máu.', 'Urine moves one way out of the body and never flows back into blood vessels.') }
            ],
            explain: q('Hệ tuần hoàn đưa máu chứa chất thải tới thận lọc rồi mang máu sạch quay lại cơ thể; hệ bài tiết thải phần nước tiểu theo đường riêng.', 'Circulation delivers waste-laden blood to kidneys and carries cleaner blood back; the urinary tract removes urine separately.') },

          { id: 'a-dialysis', type: 'mcq', kind: 'real-world',
            prompt: q('Máy chạy thận nhân tạo làm thay công việc nào của cơ thể người bị suy thận nặng?', 'Which job of the body does a dialysis machine replace for someone with severe kidney failure?'),
            options: [
              { text: q('Lọc chất thải và nước thừa ra khỏi máu', 'Filtering wastes and excess water out of the blood'), correct: true, feedback: q('Đúng rồi. Khi thận hỏng, máy chạy thận dùng màng lọc nhân tạo để lọc chất độc khỏi máu giúp duy trì sự sống.', 'Right. When kidneys fail, a dialysis machine uses an artificial filter to clear toxins from blood.') },
              { text: q('Chứa tạm nước tiểu rồi đẩy qua ống đái ra ngoài cơ thể', 'Storing urine temporarily and pushing it out through the urethra'), feedback: q('Đó là việc của bóng đái, không phải lí do phải chạy thận nhân tạo.', 'That is the bladder\'s job, not why dialysis is needed.') },
              { text: q('Bơm khí oxygen trực tiếp vào phổi thay cho cơ hoành và lồng ngực', 'Pumping oxygen directly into the lungs instead of the diaphragm'), feedback: q('Đó là máy thở cho hệ hô hấp. Máy chạy thận nhân tạo lọc máu thay cho hai quả thận.', 'That is a ventilator for breathing. Dialysis replaces the blood-filtering job of the kidneys.') }
            ],
            explain: q('Chạy thận nhân tạo thay thận lọc chất thải, chất độc và nước thừa ra khỏi máu để bảo vệ cơ thể.', 'Dialysis takes over the kidneys\' job of filtering wastes, toxins and excess water from blood.') },

          { id: 'a-water', type: 'mcq', kind: 'real-world',
            prompt: q('Vào ngày nắng nóng, Lan đi học về thấy nước tiểu màu vàng sẫm và ít hơn bình thường. Lan nên làm gì trước tiên?', 'On a hot day, Lan notices her urine is dark yellow and less than usual. What should she do first?'),
            options: [
              { text: q('Uống thêm nước lọc rải đều để pha loãng nước tiểu', 'Drink more plain water steadily to dilute her urine'), correct: true, feedback: q('Đúng rồi. Trời nóng mất nhiều mồ hôi nên nước tiểu đặc lại; uống đủ nước giúp thận lọc dễ hơn và tránh sỏi thận.', 'Right. Sweating on hot days concentrates urine; drinking water helps the kidneys and prevents stones.') },
              { text: q('Nhịn tiểu thật lâu để cơ thể giữ lại toàn bộ lượng nước đó', 'Hold her urine for a long time so her body keeps all that water'), feedback: q('Nhịn tiểu không trả nước sạch lại cho máu mà chỉ làm nước tiểu ứ đọng dễ nhiễm khuẩn và tạo sỏi.', 'Holding urine does not return water to blood; it just lets stale urine sit and risks infection or stones.') },
              { text: q('Ăn thêm nhiều thức ăn mặn để cơ thể tạo ra thêm nước tiểu', 'Eat much saltier food so the body produces extra urine'), feedback: q('Ăn mặn còn làm thận phải làm việc nặng hơn và tăng nguy cơ sỏi thận.', 'Eating salty food makes the kidneys work harder and raises the risk of kidney stones.') }
            ],
            explain: q('Nước tiểu vàng sẫm thường báo hiệu cơ thể đang thiếu nước; uống đủ nước giúp thận làm việc nhẹ nhàng và phòng sỏi thận.', 'Dark yellow urine often signals low water intake; drinking enough water eases the kidneys\' work and prevents stones.') },

          { id: 'a-hold-urine', type: 'mcq', kind: 'real-world',
            prompt: q('Bác sĩ khuyên học sinh không nên nhịn tiểu suốt nhiều tiết học vì lí do nào sau đây?', 'Why do doctors advise students not to hold their urine for several classes in a row?'),
            options: [
              { text: q('Nước tiểu ứ lâu dễ gây nhiễm khuẩn và lắng đọng tạo sỏi', 'Stale urine held too long raises infection and stone risks'), correct: true, feedback: q('Đúng rồi. Bóng đái căng quá mức và nước tiểu ứ lâu tạo điều kiện cho vi khuẩn phát triển và muối lắng đọng.', 'Right. An overfull bladder and stale urine make it easier for bacteria to grow and salts to settle.') },
              { text: q('Nhịn tiểu làm bóng đái hút hết oxygen từ phổi xuống bụng', 'Holding urine makes the bladder pull oxygen away from the lungs'), feedback: q('Bóng đái không nối với phổi và không hút oxygen.', 'The bladder is not connected to the lungs and does not draw oxygen.') },
              { text: q('Nhịn tiểu làm thận biến nước tiểu thành tế bào máu đỏ', 'Holding urine makes the kidneys turn urine into red blood cells'), feedback: q('Thận không bao giờ biến nước tiểu thành tế bào máu.', 'Kidneys never turn urine into red blood cells.') }
            ],
            explain: q('Đi tiểu kịp thời giúp tống vi khuẩn và muối cặn ra ngoài, giữ bóng đái và thận khoẻ mạnh.', 'Urinating on time flushes out bacteria and extra salts, keeping the bladder and kidneys healthy.') }
        ],
        mission: q('Trong một ngày đi học, con theo dõi xem mình uống đủ khoảng 1,5–2 lít nước (6–8 cốc) chưa và quan sát màu nước tiểu (vàng nhạt là đủ nước, vàng sẫm là cần uống thêm).',
          'Over one school day, track whether you drink about 1.5–2 litres (6–8 glasses) of water and notice urine colour (pale yellow means enough water; dark yellow means drink more).')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'role', front: q('Chức năng chính của hệ bài tiết là gì?', 'What is the main job of the excretory system?'),
            back: q('Lọc và thải ra môi trường ngoài các chất cặn bã do trao đổi chất và chất độc cho cơ thể.', 'Filtering and removing metabolic wastes and toxins from the body.') },
          { id: 'organs', front: q('Ba cơ quan nào tham gia bài tiết chủ yếu? Cơ quan nào đảm nhận tới 90%?', 'Which three organs mainly carry out excretion, and which handles about 90%?'),
            back: q('Phổi (thải CO₂), da (thải mồ hôi) và thận (lọc máu thải nước tiểu — khoảng 90%).', 'Lungs (CO₂), skin (sweat) and kidneys (filter blood into urine — about 90%).'),
            figure: { svg: picOrgans, alt: q('Phổi, da và thận.', 'Lungs, skin and kidneys.') } },
          { id: 'pathway', front: q('Nêu đúng thứ tự đường đi của nước tiểu.', 'State the pathway of urine in order.'),
            back: q('Thận → ống dẫn nước tiểu → bóng đái (bàng quang) → ống đái → ra ngoài.', 'Kidneys → ureters → bladder → urethra → out of the body.'),
            figure: { svg: picSystem, alt: q('Hệ bài tiết nước tiểu.', 'The human urinary system.') } },
          { id: 'kidney-vs-bladder', front: q('Thận và bóng đái (bàng quang) khác nhau ở điểm nào?', 'How do the kidneys differ from the bladder?'),
            back: q('Thận lọc máu tạo nước tiểu; bóng đái chỉ chứa tạm nước tiểu rồi đẩy ra ngoài, không lọc máu.', 'Kidneys filter blood to make urine; the bladder only stores urine and does not filter blood.') },
          { id: 'filter', front: q('Màng lọc cầu thận và ống thận phối hợp tạo nước tiểu thế nào?', 'How do the glomerular filter and renal tubule work together to make urine?'),
            back: q('Lỗ màng lọc cầu thận (30–40 Å) giữ tế bào máu và protein lớn; nước, glucose, muối, urea vào dịch lọc cầu thận rồi ống thận tái hấp thụ chất cần thiết về máu, phần thừa thành nước tiểu.', 'Tiny glomerular pores (30–40 Å) keep blood cells and large proteins in blood; water, glucose, salts and urea enter filtrate, then the tubule reabsorbs needed substances leaving urine.'),
            figure: { svg: picFilter, alt: q('Sơ đồ dịch lọc cầu thận và ống thận tái hấp thụ.', 'Glomerular filtrate and tubular reabsorption diagram.') } },
          { id: 'protect', front: q('Nêu 3 việc đơn giản giúp phòng sỏi thận và bảo vệ hệ bài tiết.', 'Name 3 simple habits to prevent kidney stones and protect the excretory system.'),
            back: q('Uống đủ nước mỗi ngày, không nhịn tiểu, ăn hợp lí (không quá mặn) và tránh nhiễm khuẩn.', 'Drink enough water daily, do not hold urine, eat less salt and avoid infections.') }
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
   "vi": "Một nữ sinh THCS Việt Nam mặc đồng phục đeo ba lô đi bộ về nhà trên con đường nắng gắt buổi chiều.",
   "en": "A Vietnamese middle school girl in uniform with a backpack walking home along a bright sunny street on a hot afternoon."
  }
 },
 {
  "q": "a-hold-urine",
  "img": "doctor-advising-student",
  "h": 225,
  "alt": {
   "vi": "Một bác sĩ Việt Nam mặc áo blouse trắng thân thiện đang trò chuyện khuyên nhủ một học sinh THCS trong phòng khám sáng sủa.",
   "en": "A friendly Vietnamese doctor in a white coat talking with a smiling middle school student across a desk in a bright clinic."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
