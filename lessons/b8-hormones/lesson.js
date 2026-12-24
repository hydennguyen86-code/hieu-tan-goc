/* b8-hormones - Human endocrine system (Science 8, Chapter VII, Lesson 38, SGK KHTN 8 KNTT pp. 157-159).
 * Reuses drawing helpers from lessons/b8-hormones/widgets.js so pictures and lab stay consistent.
 * Nguồn y khoa (đọc 24/12/2026; chỉ lấy ý, lời tự viết):
 *   đái tháo đường: https://www.who.int/news-room/fact-sheets/detail/diabetes ; bướu cổ: https://www.nhs.uk/conditions/goitre/
 *   muối biển ít iodine: https://newsnetwork.mayoclinic.org/discussion/mayo-clinic-q-and-a-sea-salt-and-sufficient-iodine-intake
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-hormones/endocrine-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#475569', BLOOD = '#dc2626', NERVE = '#2563eb',
    HORMONE = '#7c3aed', GREEN = '#15803d', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 260;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor || 'middle' }); }

  /* ---------------- real anatomical & physical figures (>=23px) ---------------- */
  var picCompare = pic(D.compareSvg({ fired: true }), 300);
  var picGlands = pic(D.glandsSvg(), 352);
  var picThyroid = pic(D.glandsSvg({ active: 'thyroid' }), 352);
  var picGlucoseHigh = pic(D.glucoseSvg('high'), 288);
  var picGlucoseLow = pic(D.glucoseSvg('low'), 288);

  function shape(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function ring(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>'; }

  /* Hook: a gland and a far-off organ; the way between them is only asked */
  var picHook = pic(
    ring(62, 96, 30, '#ede9fe', HORMONE, 3) + ring(52, 88, 6, HORMONE, HORMONE, 1) + ring(72, 92, 6, HORMONE, HORMONE, 1) + ring(60, 108, 6, HORMONE, HORMONE, 1) +
    lab(64, 158, 'Tuyến', 'Gland', HORMONE) +
    '<line x1="104" y1="96" x2="172" y2="96" stroke="' + MUTED + '" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>' +
    '<line x1="228" y1="96" x2="286" y2="96" stroke="' + MUTED + '" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>' +
    T(200, 112, '?', '?', { size: 48, weight: 700, fill: AMBER, anchor: 'middle' }) +
    shape('M318,60 C306,58 300,72 310,80 L346,114 C344,128 360,134 366,124 C378,124 378,108 366,106 L330,72 C334,62 326,54 318,60 Z', '#fff', INK, 3) +
    lab(314, 158, 'Cơ quan ở xa', 'Far-off organ', INK) +
    lab(200, 222, 'Tín hiệu đi đường nào?', 'Which way does it go?', AMBER), 262);

  /* a2: thyroid in the neck, blood taken from the arm; whether the arm holds thyroid hormone is only asked */
  var picBlood = pic(
    ring(94, 50, 30, '#fde8d0', '#d6a77a', 2.5) + shape('M82,78 L82,98 C48,104 34,116 32,140 L32,214 L156,214 L156,140 C154,116 140,104 106,98 L106,78 Z', '#fde8d0', '#d6a77a', 2.5) +
    shape('M82,84 Q78,96 88,97 Q94,92 100,97 Q110,96 106,84 Q100,91 94,89 Q88,91 82,84 Z', '#8b5cf6', '#4c1d95', 2) +
    shape('M140,128 L228,176 L330,176', 'none', '#d6a77a', 33) + shape('M140,128 L228,176 L330,176', 'none', '#fde8d0', 28) + ring(344, 176, 17, '#fde8d0', '#d6a77a', 2.5) +
    shape('M236,176 L320,176', 'none', '#2563eb', 4) +
    '<rect x="258" y="108" width="20" height="44" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/><rect x="261" y="128" width="14" height="22" rx="3" fill="#dc2626"/>' +
    '<line x1="268" y1="152" x2="272" y2="173" stroke="#334155" stroke-width="3"/><line x1="108" y1="90" x2="160" y2="58" stroke="#6d28d9" stroke-width="2"/>' +
    lab(166, 54, 'Tuyến giáp', 'Thyroid', '#6d28d9', 23, 'start') + lab(292, 130, 'Lấy máu', 'Blood test', '#b91c1c', 23, 'start') +
    T(204, 136, '?', '?', { size: 34, weight: 700, fill: HORMONE, anchor: 'middle' }) + lab(270, 222, 'Ở tay cũng có?', 'In the arm too?', INK), 258);

  /* Real medical icons: blood drop + glucose strip (diabetes) vs neck/thyroid (goitre) */
  var picDiseases = pic(
    /* Left: blood drop & sugar dots */
    '<path d="M100,40 C100,40 66,86 66,110 C66,155 134,155 134,110 C134,86 100,40 100,40 Z" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="3"/>' +
    '<circle cx="90" cy="108" r="5" fill="' + BLOOD + '"/><circle cx="110" cy="102" r="5" fill="' + BLOOD + '"/><circle cx="102" cy="122" r="5" fill="' + BLOOD + '"/>' +
    lab(100, 178, 'Đái tháo đường', 'Diabetes', BLOOD, 23) +
    /* Divider */
    '<line x1="200" y1="24" x2="200" y2="206" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    /* Right: neck silhouette + butterfly thyroid */
    '<path d="M276,48 L276,128 Q300,140 324,128 L324,48" fill="#fde7d4" stroke="#d6a77a" stroke-width="3"/>' +
    '<path d="M278,86 Q300,98 322,86 Q318,114 300,104 Q282,114 278,86 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    lab(300, 178, 'Bướu cổ', 'Goitre', AMBER, 23) +
    lab(200, 232, 'Hai rối loạn nội tiết', 'Two endocrine disorders', INK, 23), 270);

  /* Summary visual map (mini icons + short labels >=23px) */
  var mapPic = pic(
    '<circle cx="48" cy="52" r="20" fill="#ede9fe" stroke="' + HORMONE + '" stroke-width="2.5"/>' +
    '<circle cx="48" cy="52" r="7" fill="' + HORMONE + '"/>' +
    lab(86, 54, 'Hormone đi theo máu', 'Hormones travel in blood', HORMONE, 23, 'start') +
    '<path d="M28,120 L68,120" stroke="' + NERVE + '" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="120" r="7" fill="' + NERVE + '"/>' +
    lab(86, 122, 'Thần kinh: nhanh, ngắn', 'Nerves: fast and brief', NERVE, 23, 'start') +
    '<rect x="24" y="176" width="48" height="22" rx="8" fill="#fee2e2" stroke="' + BLOOD + '" stroke-width="2.5"/><circle cx="38" cy="187" r="5" fill="' + HORMONE + '"/><circle cx="58" cy="187" r="5" fill="' + HORMONE + '"/>' +
    lab(86, 190, 'Hormone: chậm, kéo dài', 'Hormones: slower, lasting', '#b91c1c', 23, 'start') +
    '<path d="M28,244 Q48,256 68,244 Q66,274 48,262 Q30,274 28,244 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="3"/>' +
    lab(86, 258, 'Iodine cho tuyến giáp', 'Iodine for the thyroid', GREEN, 23, 'start'), 298);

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
    version: 5,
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
        scenario: q('Từ lớp 6 đến lớp 8, các bạn cao dần lên, mỗi người một thời điểm và một tốc độ, đều bình thường. Tín hiệu hoá học từ các tuyến nội tiết góp phần vào việc này.', 'From grade 6 to grade 8 everyone gets taller, each at their own time and pace, all normal. Chemical signals from the endocrine glands help make this happen.'),
        figure: { svg: picHook, alt: q('Một tuyến và một cơ quan ở xa, ở giữa là dấu hỏi.', 'A gland and a far-off organ with a question mark between them.') },
        prompt: q('Theo con, các tín hiệu hoá học điều khiển sự lớn lên và trao đổi chất lâu dài đi đến cơ quan đích bằng đường nào?', 'How do chemical messengers for long-term growth and metabolism reach their target organs?'),
        options: [
          { text: q('Theo dòng máu của hệ tuần hoàn đi khắp cơ thể', 'Through the bloodstream of the circulatory system') },
          { text: q('Theo dây thần kinh, giống như xung thần kinh', 'Along nerves, just like nerve impulses') },
          { text: q('Theo ống dẫn riêng nối từng tuyến với xương', 'Through a separate duct from each gland to the bones') },
          { text: q('Theo thức ăn đi qua dạ dày và ruột non', 'With food, through the stomach and small intestine') }
        ],
        answer: 0,
        reveal: q('Tuyến nội tiết không có ống dẫn. Chúng tiết hormone vào máu, và máu đưa hormone tới cơ quan đích.', 'Endocrine glands have no ducts. They release hormones into blood, which carries them to target organs.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm đủ ba phần của mô hình: dự đoán rồi so sánh hai đường truyền, xem vị trí 5 tuyến nội tiết và quan sát mũi tên điều hoà đường huyết.',
          'Work through all three tabs: predict and compare both pathways, inspect 5 endocrine glands on the body, and observe the blood-sugar arrows.'),
        widget: 'b8-hormones/endocrine-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Thần kinh hay hormone?**, con chọn một dự đoán trước khi bấm gửi.', 'In **1. Nerve or hormone?**, pick a prediction before sending signals.') },
          { id: 'compare', auto: true, text: q('Bấm **Gửi cả hai tín hiệu** để so sánh tốc độ và thời gian tác dụng.', 'Press **Send both signals** to compare speed and duration.') },
          { id: 'glands', auto: true, text: q('Ở phần **2. Các tuyến nội tiết**, con bấm xem ít nhất 4 tuyến trên cơ thể.', 'In **2. Endocrine glands**, inspect at least 4 glands on the body map.') },
          { id: 'glucose', auto: true, text: q('Ở phần **3. Điều hoà đường huyết**, con bấm xem cả lúc sau ăn và lúc đói.', 'In **3. Blood sugar balance**, test both after a meal and when hungry.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Hệ nội tiết gồm các tuyến tiết ra **hormone**. Chỉ một lượng rất nhỏ hormone trong máu đã có tác dụng rõ rệt.', 'The endocrine system is made of glands that release **hormones**. Only a tiny amount in the blood has a clear effect.') },
          { type: 'chain', title: q('Năm tuyến nội tiết chính và vai trò', 'Five main endocrine glands and their roles'), items: [
            { svg: picGlands, alt: q('Vị trí giải phẫu 5 tuyến nội tiết: tuyến yên, tuyến giáp, tuyến trên thận, tuyến tuỵ và tuyến sinh dục.', 'Anatomical map of 5 endocrine glands: pituitary, thyroid, adrenal, pancreas and gonads.'),
              text: q('**Tuyến yên** tăng trưởng; **tuyến giáp** tạo TH; **tuyến trên thận** tiết **adrenaline**; **tuyến sinh dục** điều hoà dậy thì.', '**Pituitary** guides growth; **thyroid** makes TH; **adrenals** make **adrenaline**; **gonads** guide puberty.') },
            { svg: picGlucoseHigh, alt: q('Sau bữa ăn, tuyến tuỵ thả hormone vào mạch máu; hormone theo máu tới gan và gan cất bớt glucose.', 'After a meal the pancreas releases a hormone into the blood; it travels to the liver, which stores some glucose.'),
              text: q('**Tuyến tuỵ** là tuyến pha: phần ngoại tiết tạo dịch tiêu hoá, phần nội tiết tạo **insulin** và **glucagon** giữ đường huyết ổn định.', 'The **pancreas** is a mixed gland: its exocrine part makes digestive juice, its endocrine part makes **insulin** and **glucagon** to keep blood sugar steady.') }
          ] },
          { type: 'check', question: { id: 'b8-hm-c1', type: 'mcq', kind: 'explain',
            prompt: q('Ba tuyến sau đều tiết ra một chất. Tuyến nào là tuyến nội tiết?', 'Each of these three glands releases a substance. Which one is an endocrine gland?'),
            options: [
              { text: q('Tuyến nước bọt: đưa nước bọt vào miệng', 'A salivary gland: sends saliva into the mouth'), feedback: q('Nước bọt đi qua ống dẫn vào miệng, nên đây là tuyến ngoại tiết.', 'Saliva runs through a duct into the mouth, so this is an exocrine gland.') },
              { text: q('Tuyến giáp: đưa hormone vào mạch máu', 'The thyroid: sends its hormone into the blood'), correct: true, feedback: q('Hormone vào thẳng máu, không qua ống dẫn nào.', 'The hormone goes straight into blood, with no duct.') },
              { text: q('Tuyến mồ hôi: đưa mồ hôi ra mặt da', 'A sweat gland: sends sweat out onto the skin'), feedback: q('Mồ hôi đi qua ống dẫn ra mặt da, nên đây là tuyến ngoại tiết.', 'Sweat travels through a duct to the skin surface, so this is an exocrine gland.') }
            ],
            explain: q('Muốn biết là tuyến nào, hãy hỏi: chất tiết ra đi đâu trước? Vào máu là nội tiết; qua ống dẫn là ngoại tiết.', 'To tell them apart, ask where the substance goes first. Into the blood means endocrine; through a duct means exocrine.') } },
          { type: 'chain', title: q('Phân biệt tín hiệu thần kinh và hormone', 'Comparing nervous signals and hormones'), items: [
            { svg: picCompare, alt: q('Sợi thần kinh truyền xung nhanh ngắn; mạch máu chở hormone chậm hơn nhưng bền hơn.', 'Nerve fibres transmit fast brief impulses; blood vessels carry slower longer-lasting hormones.'),
              text: q('**Thần kinh** truyền xung theo dây thần kinh nên **rất nhanh**, tác dụng ngắn.', '**Nervous** signals race along nerves, acting **very fast** and briefly.') },
            { svg: pic(D.compareSvg({ fired: false }), 300), alt: q('Hai đường đi: dây thần kinh ở trên, mạch máu nối tuyến với cơ quan đích ở dưới.', 'Two routes: a nerve above, and a blood vessel from a gland to its target organ below.'),
              text: q('**Hormone** đi theo **máu** nên tới chậm hơn, tác dụng kéo dài hơn. Mỗi hormone chỉ tác động lên **tế bào đích** của nó.', '**Hormones** travel in **blood**, so they arrive later and act for longer. Each hormone affects only its own **target cells**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Hormone chậm nên kém quan trọng hơn thần kinh."** Không đúng. Thần kinh lo phản ứng tức thì, còn hormone giữ đường huyết và trao đổi chất ổn định suốt ngày đêm.', '**"Hormones are slow so they matter less than nerves."** Not true. Nerves handle instant responses while hormones keep blood sugar and metabolism steady day and night.') },
          { type: 'check', question: { id: 'b8-hm-c2', type: 'mcq', kind: 'explain',
            prompt: q('Hormone theo máu đi khắp cơ thể. Vì sao chỉ một số cơ quan đáp ứng với nó?', 'Hormones travel all over the body in blood. Why do only some organs respond to a given one?'),
            options: [
              { text: q('Vì máu chỉ chảy tới đúng những cơ quan đó', 'Because the blood flows only to those organs'), feedback: q('Máu chảy tới mọi cơ quan. Hormone tới nơi nhưng không phải tế bào nào cũng nhận ra nó.', 'Blood flows to every organ. The hormone arrives, but not every cell recognises it.') },
              { text: q('Vì chỉ tế bào đích có chỗ nhận hormone đó', 'Because only target cells can receive it'), correct: true, feedback: q('Chỗ nhận (thụ thể) khớp với từng hormone, giống ổ khoá với chìa khoá.', 'The receiving spot (receptor) fits its hormone, like a lock and its key.') },
              { text: q('Vì dây thần kinh dẫn hormone tới đúng nơi', 'Because nerves guide the hormone to its place'), feedback: q('Dây thần kinh dẫn xung điện, không dẫn hormone.', 'Nerves carry electrical impulses, not hormones.') }
            ],
            explain: q('Nhờ có chỗ nhận riêng, một lượng hormone rất nhỏ trong máu vẫn tác động đúng cơ quan.', 'Thanks to these special receivers, a tiny amount of hormone in the blood still acts on the right organ.') } },
          { type: 'chain', title: q('Một số rối loạn nội tiết và cách giữ sức khoẻ', 'Common endocrine disorders and healthy habits'), items: [
            { svg: picDiseases, alt: q('Minh hoạ rối loạn đường huyết (đái tháo đường) và phì đại tuyến giáp (bướu cổ).', 'Illustration of diabetes (blood sugar) and goitre (enlarged thyroid).'),
              text: q('**Đái tháo đường**: cơ thể thiếu **insulin** hoặc dùng insulin kém. Người bệnh khám và theo dõi cùng bác sĩ.', '**Diabetes**: the body has too little **insulin** or uses it poorly. People with it are followed by a doctor.') },
            { svg: picThyroid, alt: q('Tuyến giáp được tô đậm, nằm phía trước cổ.', 'The thyroid highlighted at the front of the neck.'),
              text: q('**Tuyến giáp** cần **iodine** để tạo hormone TH. Thiếu iodine lâu ngày là một nguyên nhân khiến tuyến to ra: **bướu cổ**.', 'The **thyroid** needs **iodine** to make its hormone TH. A long lack of iodine is one cause of a swollen gland: **goitre**.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Ăn cân đối và vận động giúp **giảm nguy cơ** đái tháo đường típ 2. Típ 1 không do ăn đồ ngọt và không phải lỗi của ai. Có điều lo về sức khoẻ thì hỏi bác sĩ.', 'Balanced meals and exercise **lower the risk** of type 2 diabetes. Type 1 is not caused by sweets and is nobody’s fault. If you worry about your health, ask a doctor.') }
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
              { text: q('Làm máu đặc hơn để tim đỡ phải bơm', 'It thickens blood so the heart pumps less'), feedback: q('Tim vẫn phải bơm nhiều hơn khi chạy. Đường huyết tăng là để có năng lượng.', 'The heart still has to pump more during a run. The extra sugar is there for energy.') },
              { text: q('Cơ có sẵn glucose để lấy năng lượng', 'Muscles have glucose ready for energy'), correct: true, feedback: q('Cơ co mạnh cần nhiều năng lượng, và máu mang glucose tới ngay cho cơ.', 'Hard-working muscles need a lot of energy, and blood brings them glucose right away.') },
              { text: q('Làm mát cơ thể nên chạy không toát mồ hôi', 'It cools the body so runners do not sweat'), feedback: q('Đường huyết không làm mát cơ thể. Khi chạy ta vẫn đổ mồ hôi.', 'Blood sugar does not cool the body. We still sweat when we run.') }
            ],
            explain: q('Adrenaline chuẩn bị cho cơ thể vận động mạnh: tim đưa nhiều máu hơn, đường thở dãn rộng, máu có thêm glucose.', 'Adrenaline readies the body for hard effort: the heart sends more blood, the airways widen, and the blood carries more glucose.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-hm-whatif-calm-reading', 'what-if', q('Trước vạch xuất phát 100 m, tuyến trên thận tăng tiết adrenaline làm tim đập nhanh. Nếu đổi sang lúc ngồi đọc truyện thư thái ở nhà, lượng adrenaline và nhịp tim thế nào?', 'At a 100 m starting line, adrenal glands release extra adrenaline and speed up the heart. If instead you sit calmly reading a story at home, what happens to adrenaline and heart rate?'),
            { svg: picCalm, alt: q('So sánh lúc chuẩn bị chạy 100 m bên trái với lúc ngồi đọc truyện thư thái có dấu hỏi về adrenaline và nhịp tim bên phải.', 'Comparison of preparing for a 100 m sprint on the left versus reading calmly with adrenaline and heart rate marked ? on the right.') }, [
              [q('Lượng adrenaline thấp hơn và nhịp tim đập êm, chậm lại', 'Adrenaline stays lower and the heart beats calmly and more slowly'), q('Đúng. Khi cơ thể ngồi đọc truyện thư thái, không căng thẳng hay vận động mạnh, tuyến trên thận tiết ít adrenaline hơn nên nhịp tim giữ ở mức chậm, ổn định.', 'Right. When resting calmly without stress or sprinting, adrenal glands release less adrenaline so the heart keeps a slower, steady pace.')],
              [q('Lượng adrenaline vẫn cao và tim vẫn đập dồn dập như cũ', 'Adrenaline stays just as high and the heart keeps racing'), q('Tuyến trên thận chỉ tăng tiết nhiều adrenaline khi cơ thể căng thẳng, hồi hộp hoặc cần vận động mạnh, không giữ mức cao khi đang nghỉ ngơi thư thái.', 'Adrenal glands surge adrenaline during stress, excitement, or intense exercise, not while relaxing calmly with a book.')],
              [q('Adrenaline giảm xuống nhưng tim lại đập nhanh hơn trước', 'Adrenaline goes down, yet the heart beats faster than before'), q('Khi lượng adrenaline giảm xuống, tim không còn bị thúc đập nhanh nên nhịp tim sẽ chậm và đều trở lại.', 'With less adrenaline, the heart is no longer pushed to race, so the heartbeat slows down and becomes steady again.')]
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
            explain: q('Những thay đổi kéo dài nhiều năm như tăng trưởng chiều cao do hormone (GH, hormone sinh dục) điều hoà.', 'Multi-year changes like growth are regulated steadily by hormones.') },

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
              { text: q('Vì đường trong máu không chứa năng lượng', 'Because sugar in blood holds no energy'), feedback: q('Glucose chính là nguồn năng lượng của tế bào, nhưng phải vào được bên trong tế bào.', 'Glucose is the cells\' fuel, but it has to get inside them.') },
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
              { text: q('Vì dây thần kinh đưa hormone xuống tay', 'Because nerves bring the hormone to the arm'), feedback: q('Dây thần kinh dẫn xung điện. Hormone đi theo máu.', 'Nerves carry electrical impulses. Hormones travel in blood.') }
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
              [q('Adrenaline trong máu vẫn tác dụng thêm vài phút rồi mới giảm dần', 'Adrenaline already in the bloodstream keeps acting for several minutes before fading'), q('Đúng. Khi hồi hộp, tuyến trên thận tiết adrenaline vào máu; vì hormone lưu hành trong máu nên tác dụng làm tăng nhịp tim kéo dài thêm một lúc rồi mới dịu xuống.', 'Right. Nervousness triggers adrenal release of adrenaline into blood; because it circulates in blood, the faster heartbeat lingers for minutes before easing.')],
              [q('Insulin từ tuyến tuỵ vẫn còn trong máu nên làm tim đập nhanh', 'Insulin from the pancreas is still in the blood and keeps making the heart race'), q('Insulin giúp hạ đường huyết, không phải hormone làm tim đập nhanh khi hồi hộp.', 'Insulin helps lower blood sugar. It is not the hormone that speeds the heart when we are nervous.')],
              [q('Ngồi xuống thì tim phải bơm mạnh hơn nhiều so với lúc đứng', 'Sitting down makes the heart pump much harder than standing on stage does'), q('Ngồi nghỉ thì tim làm việc nhẹ hơn. Nhịp tim còn nhanh là vì adrenaline chưa giảm hết.', 'Sitting is easier on the heart. It still beats fast because the adrenaline has not all gone yet.')]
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
