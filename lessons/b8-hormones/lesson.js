/* b8-hormones - Human endocrine system (Science 8, Chapter VII, Lesson 38, SGK KHTN 8 KNTT pp. 157-159).
 * Reuses drawing helpers from lessons/b8-hormones/widgets.js so pictures and lab stay consistent.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-hormones/endocrine-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', BLOOD = '#dc2626', NERVE = '#2563eb',
    HORMONE = '#7c3aed', GREEN = '#15803d', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }

  /* ---------------- figures ---------------- */
  var picCompare = pic(D.compareSvg({ fired: true }), 250);
  var picGlands = pic(D.glandsSvg({ active: 'thyroid' }), 320);
  var picGlucoseHigh = pic(D.glucoseSvg('high'), 240);
  var picGlucoseLow = pic(D.glucoseSvg('low'), 240);
  var picCircHormone = pic(
    box(16, 46, 114, 110, HORMONE, '#ede9fe') + lab(73, 88, 'Tuyến nội tiết', 'Endocrine', HORMONE, 18) + lab(73, 126, 'không ống dẫn', 'ductless', MUTED, 18) +
    arrow(132, 100, 162, 100, HORMONE, 5) +
    box(164, 58, 104, 86, BLOOD, '#fee2e2') + lab(216, 94, 'Dòng máu', 'Blood', BLOOD, 18) + lab(216, 126, 'tuần hoàn', 'circulates', INK, 18) +
    arrow(270, 100, 298, 100, BLOOD, 5) +
    box(300, 46, 86, 110, GREEN, '#dcfce7') + lab(343, 88, 'Cơ quan', 'Target', GREEN, 18) + lab(343, 126, 'đích', 'organ', GREEN, 18) +
    lab(200, 200, 'Tuần hoàn chở hormone tới cơ quan đích', 'Circulation carries hormones to targets', INK, 18), 226);
  var picDiseases = pic(
    box(16, 26, 174, 152, BLOOD, '#fee2e2') + lab(103, 66, 'Đái tháo đường', 'Diabetes', BLOOD, 18) + lab(103, 106, 'Thiếu/kháng insulin', 'Low/weak insulin', INK, 18) + lab(103, 144, 'Đường máu cao', 'High blood sugar', MUTED, 18) +
    box(210, 26, 174, 152, AMBER, '#fef3c7') + lab(297, 66, 'Bướu cổ', 'Goitre', AMBER, 18) + lab(297, 106, 'Thiếu iodine', 'Low iodine', INK, 18) + lab(297, 144, 'Tuyến giáp to', 'Swollen thyroid', MUTED, 18) +
    lab(200, 210, 'Hai bệnh nội tiết thường gặp và cách phòng', 'Two common endocrine disorders', INK, 18), 232);

  var mapPic = pic(
    box(16, 16, 368, 56, HORMONE, '#ede9fe') + lab(200, 50, 'HỆ NỘI TIẾT Ở NGƯỜI', 'HUMAN ENDOCRINE SYSTEM', HORMONE, 20) +
    box(16, 88, 176, 114, BLOOD, '#fee2e2') + lab(104, 126, 'Hormone theo máu', 'Hormones in blood', BLOOD, 18) + lab(104, 166, 'Chậm hơn, bền hơn', 'Slower, longer', INK, 18) +
    box(208, 88, 176, 114, NERVE, '#dbeafe') + lab(296, 126, '5 tuyến chính', '5 main glands', NERVE, 18) + lab(296, 166, 'Yên, giáp, tuỵ...', 'Pituitary, thyroid...', INK, 18) +
    box(16, 218, 368, 88, GREEN, '#dcfce7') + lab(200, 254, 'Muối iodine, ăn cân đối, vận động đều', 'Iodised salt, balanced meals, exercise', GREEN, 18) + lab(200, 286, 'Phòng bướu cổ và đái tháo đường típ 2', 'Prevent goitre and type 2 diabetes', INK, 18), 324);

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6 "Cells and Systems", CC BY-NC 4.0; words and pictures our own) */
  function kid(x, y, pose) {
    var head = '<circle cx="' + x + '" cy="' + (y - 52) + '" r="11" fill="#fcd5b4" stroke="#b45309" stroke-width="2"/>';
    var shirt = ' stroke="#2563eb" stroke-width="5" stroke-linecap="round" fill="none"';
    if (pose === 'start')   // leaning forward, hands down near the start line
      return '<g class="kid kid-start">' + head.replace('cx="' + x + '"', 'cx="' + (x + 14) + '"') +
        '<path d="M' + (x + 8) + ',' + (y - 40) + ' L' + (x - 8) + ',' + (y - 14) + '"' + shirt + '/>' +
        '<path d="M' + (x + 4) + ',' + (y - 34) + ' L' + (x + 18) + ',' + y + ' M' + (x - 8) + ',' + (y - 14) + ' L' + (x - 22) + ',' + y + ' M' + (x - 8) + ',' + (y - 14) + ' L' + (x + 4) + ',' + y + '" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none"/></g>';
    /* sitting on a chair, a book in both hands */
    return '<g class="kid kid-read">' + head + '<path d="M' + x + ',' + (y - 40) + ' L' + x + ',' + (y - 14) + '"' + shirt + '/>' +
      '<path d="M' + x + ',' + (y - 14) + ' L' + (x + 22) + ',' + (y - 14) + ' L' + (x + 22) + ',' + y + '" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      '<rect x="' + (x + 8) + '" y="' + (y - 46) + '" width="22" height="16" rx="2" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2"/>' +
      '<path d="M' + (x - 10) + ',' + (y - 12) + ' L' + (x - 10) + ',' + (y + 4) + ' M' + (x - 14) + ',' + (y - 12) + ' L' + (x + 28) + ',' + (y - 12) + '" stroke="#92400e" stroke-width="3" fill="none"/></g>';
  }
  /* 100 m start line vs reading a story calmly: adrenaline and heart rate are only asked */
  var picCalm = pic(
    box(14, 20, 172, 130, BLOOD, '#fef2f2') + box(214, 20, 172, 130, GREEN, '#f0fdf4') +
    '<line x1="30" y1="134" x2="170" y2="134" stroke="#94a3b8" stroke-width="3"/><line x1="128" y1="122" x2="128" y2="146" stroke="' + INK + '" stroke-width="4"/>' +
    '<g transform="translate(92 134) scale(1.6)">' + kid(0, 0, 'start') + '</g>' + '<g transform="translate(282 136) scale(1.6)">' + kid(0, 0, 'read') + '</g>' +
    arrow(188, 85, 212, 85, MUTED, 4) +
    lab(100, 178, 'Chạy 100 m', '100 m start', BLOOD, 18) + lab(300, 178, 'Ngồi đọc truyện', 'Reading calmly', GREEN, 18) +
    lab(200, 224, 'Adrenaline? Nhịp tim?', 'Adrenaline? Heart rate?', HORMONE, 18), 250);
  /* heart rate before, on and after the stage (illustration: no numbers); after sitting down it falls slowly */
  var picStage = (function () {
    var d = 'M56,150 L92,150 C108,150 112,72 128,72 L228,72 C262,72 300,148 372,150';
    return pic(
      '<path d="M50,40 L50,180 L384,180" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
      arrow(50, 50, 50, 34, INK, 2.5) + arrow(370, 180, 386, 180, INK, 2.5) +
      '<line x1="228" y1="46" x2="228" y2="180" stroke="' + MUTED + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
      '<path class="hr-curve" d="' + d + '" stroke="' + BLOOD + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      lab(60, 28, 'Nhịp tim (minh hoạ)', 'Heart rate (illustration)', BLOOD, 18, 'start') +
      lab(140, 206, 'Lên sân khấu', 'On stage', HORMONE, 18) + lab(306, 206, 'Ngồi xuống', 'Sitting down', GREEN, 18), 232);
  })();
  function mcFull(id, kind, prompt, figure, options, explain) {
    return { id: id, type: 'mcq', kind: kind, prompt: prompt, figure: figure, explain: explain,
      options: options.map(function (o, i) { return i === 0 ? { text: o[0], correct: true, feedback: o[1] } : { text: o[0], feedback: o[1] }; }) };
  }

  KL.registerLesson({
    id: 'b8-hormones',
    version: 4,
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
        scenario: q('Khi chạm tay vào cốc nước nóng, con rụt tay lại trong tích tắc. Nhưng chiều cao cơ thể lại tăng dần suốt nhiều năm ở tuổi dậy thì.',
          'When you touch a hot cup, your hand pulls back in a split second. Yet growing taller happens steadily across years of puberty.'),
        figure: { svg: picCompare, alt: q('So sánh đường truyền tín hiệu thần kinh nhanh ngắn và hormone theo máu chậm hơn nhưng kéo dài.', 'Comparing fast brief nervous signaling with slower longer-lasting hormones in blood.') },
        prompt: q('Theo con, chất hoá học điều khiển sự lớn lên và trao đổi chất lâu dài đi đến cơ quan đích bằng đường nào?', 'How do chemical messengers for long-term growth and metabolism reach their target organs?'),
        options: [
          { text: q('Theo dòng máu của hệ tuần hoàn', 'Through the bloodstream') },
          { text: q('Đi qua đường dẫn khí của hai lá phổi', 'Through the airways of the lungs') },
          { text: q('Chỉ chạy dọc theo bề mặt lớp biểu bì da', 'Only across the outer layer of skin') },
          { text: q('Đi qua ống dẫn nước tiểu ở hệ bài tiết', 'Through the ureters of the urinary system') }
        ],
        answer: 0,
        reveal: q('Các tuyến nội tiết không có ống dẫn riêng mà tiết hormone thẳng vào máu. Dòng máu mang hormone đến đúng cơ quan đích để điều hoà hoạt động bền bỉ.',
          'Endocrine glands have no ducts; they release hormones directly into blood, which delivers them to target organs for steady control.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con làm lần lượt ba phần của mô hình: dự đoán rồi so sánh tốc độ tín hiệu thần kinh với hormone, khám phá 5 tuyến nội tiết và xem cách insulin – glucagon cân bằng đường huyết.',
          'Work through all three tabs: predict and compare nervous vs hormonal speed, inspect the 5 endocrine glands, and see how insulin and glucagon balance blood sugar.'),
        widget: 'b8-hormones/endocrine-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Ở phần **1. Thần kinh hay hormone?**, con chọn dự đoán trước xem tín hiệu nào tới đích nhanh hơn.', 'In **1. Nerve or hormone?**, pick your prediction on which signal arrives faster.') },
          { id: 'compare', auto: true, text: q('Bấm **Gửi cả hai tín hiệu** để so sánh đường truyền và thời gian tác dụng.', 'Press **Send both signals** to compare the pathway and duration.') },
          { id: 'glands', auto: true, text: q('Ở phần **2. Các tuyến nội tiết**, con bấm xem ít nhất 4 tuyến trên cơ thể.', 'In **2. Endocrine glands**, inspect at least 4 glands on the body map.') },
          { id: 'glucose', auto: true, text: q('Ở phần **3. Điều hoà đường huyết**, con xem cả lúc sau ăn và lúc đói.', 'In **3. Blood sugar balance**, compare after a meal and when hungry.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Hệ nội tiết gồm các tuyến không có ống dẫn, tiết **hormone** trực tiếp vào máu. Hormone có hoạt tính sinh học cao nên chỉ cần lượng rất nhỏ đã tạo ra hiệu quả rõ rệt ở cơ quan đích.',
            'The endocrine system consists of ductless glands releasing **hormones** straight into blood. Hormones are potent, so tiny amounts produce clear effects in target organs.') },
          { type: 'chain', title: q('Năm tuyến nội tiết chính và vai trò', 'Five main endocrine glands and their roles'), items: [
            { svg: picGlands, alt: q('Vị trí 5 tuyến nội tiết chính trên cơ thể người: tuyến yên, tuyến giáp, tuyến trên thận, tuyến tuỵ và tuyến sinh dục.', 'Body map of 5 main endocrine glands: pituitary, thyroid, adrenal, pancreas and gonads.'),
              text: q('**Tuyến yên** kích thích tăng trưởng; **tuyến giáp** cần **iodine** tạo TH; **tuyến trên thận** tiết **adrenaline**.', '**Pituitary** drives growth; **thyroid** needs **iodine** for TH; **adrenal** glands release **adrenaline**.') },
            { svg: picGlucoseHigh, alt: q('Tuyến tuỵ tiết insulin giúp gan tích trữ glucose thành glycogen khi đường máu tăng.', 'The pancreas releases insulin so the liver stores glucose as glycogen when blood sugar rises.'),
              text: q('**Tuyến tuỵ** là tuyến pha: tiết dịch tiêu hoá cùng **insulin** (hạ đường) và **glucagon** (tăng đường).', 'The **pancreas** is a mixed gland making digestive juice plus **insulin** and **glucagon**.') }
          ] },
          { type: 'check', question: { id: 'b8-hm-c1', type: 'mcq', kind: 'explain',
            prompt: q('Hormone từ tuyến nội tiết đi đến cơ quan đích bằng con đường nào?', 'How do hormones travel from an endocrine gland to their target organ?'),
            options: [
              { text: q('Đi theo ống dẫn riêng nối thẳng tới từng tế bào đích', 'Through dedicated ducts wired directly to each target cell'), feedback: q('Tuyến có ống dẫn là tuyến ngoại tiết như tuyến nước bọt; tuyến nội tiết không có ống dẫn.', 'Glands with ducts are exocrine, like salivary glands; endocrine glands are ductless.') },
              { text: q('Tiết vào dòng máu rồi theo hệ tuần hoàn tới cơ quan đích', 'Released into blood and carried by circulation to target organs'), correct: true, feedback: q('Đúng rồi. Tuyến nội tiết tiết hormone trực tiếp vào máu để tuần hoàn đưa tới cơ quan đích.', 'Right. Endocrine glands release hormones into blood so circulation delivers them.') },
              { text: q('Truyền dưới dạng xung điện chạy dọc theo các dây thần kinh', 'Sent as electrical impulses racing along nerve fibres'), feedback: q('Đó là cách truyền của hệ thần kinh, không phải của hormone.', 'That is how the nervous system works, not hormones.') }
            ],
            explain: q('Tuyến nội tiết không có ống dẫn; hormone đi theo dòng máu đến đúng cơ quan đích.', 'Endocrine glands are ductless; hormones travel in blood to their target organs.') } },
          { type: 'chain', title: q('Phân biệt tín hiệu thần kinh và hormone', 'Comparing nervous signals and hormones'), items: [
            { svg: picCompare, alt: q('Tín hiệu thần kinh truyền nhanh theo dây thần kinh và ngắn; hormone đi theo máu chậm hơn nhưng kéo dài.', 'Nervous signals travel fast along nerves briefly; hormones travel in blood more slowly and last longer.'),
              text: q('**Thần kinh** truyền xung theo dây thần kinh nên **rất nhanh**, tác dụng ngắn.', '**Nervous** signals race along nerves, acting **very fast** and briefly.') },
            { svg: picGlucoseLow, alt: q('Khi đói, tuyến tuỵ tiết glucagon theo máu tới gan nhả glucose ổn định đường huyết.', 'When fasting, pancreatic glucagon travels in blood to the liver to release glucose.'),
              text: q('**Hormone** đi theo **đường máu** nên chậm hơn nhưng tác dụng rộng và **kéo dài**.', '**Hormones** travel in **blood**, acting more slowly but over wider, **longer** periods.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Hormone luôn tác động chậm nên ít quan trọng hơn hệ thần kinh."** Không đúng. Hai hệ phối hợp nhau: thần kinh lo phản xạ tức thì, còn hormone điều hoà tăng trưởng, đường huyết và chuyển hoá bền bỉ suốt ngày đêm.',
            '**"Hormones are slow so they matter less than nerves."** Not true. Both work together: nerves handle instant reflexes while hormones steadily govern growth, blood sugar and metabolism.') },
          { type: 'check', question: { id: 'b8-hm-c2', type: 'mcq', kind: 'explain',
            prompt: q('Điểm khác nhau rõ nhất giữa tín hiệu thần kinh và hormone là gì?', 'What is the clearest difference between nervous signals and hormones?'),
            options: [
              { text: q('Thần kinh đi theo máu chậm; hormone đi theo dây thần kinh nhanh', 'Nervous signals travel slowly in blood; hormones race along nerves'), feedback: q('Con đang đảo ngược hai hệ rồi: dây thần kinh truyền nhanh, còn hormone đi theo máu chậm hơn.', 'Those are swapped: nerves transmit quickly while hormones travel more slowly in blood.') },
              { text: q('Thần kinh nhanh, tác dụng ngắn; hormone chậm hơn, kéo dài', 'Nervous signals are fast and brief; hormones are slower and lasting'), correct: true, feedback: q('Chính xác. Đường truyền bằng dây thần kinh rất nhanh còn đường máu chậm hơn nhưng bền hơn.', 'Exactly. Nerve pathways act fast and briefly, while blood-borne hormones act slower and longer.') },
              { text: q('Thần kinh chỉ hoạt động ban ngày; hormone chỉ tiết ban đêm', 'Nerves only work in daytime; hormones only work at night'), feedback: q('Cả hai hệ đều hoạt động liên tục suốt ngày đêm để duy trì sự sống.', 'Both systems work continuously day and night.') }
            ],
            explain: q('Xung thần kinh đi theo dây thần kinh nên cực nhanh và ngắn; hormone đi theo máu nên chậm hơn nhưng tác dụng kéo dài.', 'Nerve impulses travel along nerves rapidly and briefly; hormones travel in blood more slowly with longer effects.') } },
          { type: 'chain', title: q('Một số bệnh nội tiết và cách phòng tránh', 'Common endocrine disorders and prevention'), items: [
            { svg: picDiseases, alt: q('Bệnh đái tháo đường do thiếu hoặc sử dụng insulin kém và bệnh bướu cổ do thiếu iodine.', 'Diabetes from too little or poorly used insulin and goitre from low iodine.'),
              text: q('Tạo quá ít **insulin** hoặc dùng **insulin kém** gây **đái tháo đường**: đường máu cao, tế bào thiếu glucose.', 'Too little **insulin** or **poor insulin use** causes **diabetes**: high blood sugar while cells lack glucose.') },
            { svg: picGlands, alt: q('Tuyến giáp ở cổ cần đủ iodine để tạo hormone thyroxine.', 'The thyroid in the neck needs iodine to produce thyroxine.'),
              text: q('Thiếu **iodine** làm tuyến giáp không tạo đủ TH và phì đại thành **bướu cổ**.', 'Low **iodine** stops enough TH from being made, swelling the thyroid into a **goitre**.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Dùng **muối iodine** giúp phòng bướu cổ; ăn cân đối, hạn chế đồ ngọt và tập thể dục đều giúp giảm nguy cơ **đái tháo đường típ 2**.',
            'Daily **iodised salt** prevents goitre; balanced meals, limiting sweets and regular exercise lower **type 2 diabetes** risk.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ tóm tắt hệ nội tiết ở người: hormone theo máu, 5 tuyến chính và phòng bệnh.', 'Summary map of the human endocrine system.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picGlands, alt: q('Năm tuyến nội tiết chính.', 'Five main endocrine glands.'), text: q('Tuyến nội tiết tiết hormone thẳng vào máu tới cơ quan đích.', 'Endocrine glands release hormones into blood to target organs.') },
          { svg: picCompare, alt: q('So sánh thần kinh và nội tiết.', 'Comparing nervous and endocrine signaling.'), text: q('Thần kinh nhanh, ngắn; nội tiết chậm hơn, kéo dài hơn.', 'Nerves act fast and briefly; hormones slower and longer.') },
          { svg: picGlucoseLow, alt: q('Điều hoà đường huyết ở gan và tuyến tuỵ.', 'Blood sugar balance in pancreas and liver.'), text: q('Insulin hạ đường huyết; glucagon làm tăng đường huyết.', 'Insulin lowers blood sugar; glucagon raises blood sugar.') },
          { svg: picDiseases, alt: q('Phòng bướu cổ và đái tháo đường típ 2.', 'Preventing goitre and type 2 diabetes.'), text: q('Muối iodine phòng bướu cổ; ăn ít đường, vận động phòng típ 2.', 'Iodised salt prevents goitre; low sugar and exercise lower type 2 risk.') }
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
            prompt: q('Tuyến nào vừa tiết dịch tiêu hoá, vừa tiết insulin và glucagon vào máu?', 'Which gland secretes both digestive juice and the hormones insulin and glucagon?'),
            options: [
              { text: q('Tuyến giáp nằm ở vùng trước cổ', 'The thyroid gland in the front of the neck'), feedback: q('Tuyến giáp tiết thyroxine (TH) và calcitonin, không tiết dịch tiêu hoá.', 'The thyroid makes TH and calcitonin, not digestive juice.') },
              { text: q('Tuyến tuỵ (một tuyến pha)', 'The pancreas (a mixed gland)'), correct: true, feedback: q('Đúng rồi. Tuyến tuỵ vừa ngoại tiết dịch tiêu hoá, vừa nội tiết insulin và glucagon.', 'Right. The pancreas has both exocrine digestive and endocrine hormone roles.') },
              { text: q('Tuyến trên thận ở đỉnh hai quả thận', 'The adrenal glands on top of the kidneys'), feedback: q('Tuyến trên thận tiết adrenaline và noradrenaline, không tiết insulin.', 'Adrenal glands secrete adrenaline, not insulin.') }
            ],
            explain: q('Tuyến tuỵ là tuyến pha: phần ngoại tiết đổ dịch tuỵ vào ruột non, phần nội tiết tiết insulin và glucagon vào máu.', 'The pancreas is a mixed gland making digestive juice and releasing insulin and glucagon.') },

          { id: 'b8-hm-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Trước vạch xuất phát chạy thi 100 m, tuyến trên thận tiết adrenaline sẽ gây ra phản ứng nào?', 'At the starting line of a 100 m sprint, what does adrenaline from the adrenal glands trigger?'),
            options: [
              { text: q('Giảm nhịp tim và hạ đường huyết để cơ thể buồn ngủ nhanh hơn', 'Slows heart rate and lowers blood sugar to make you sleepy'), feedback: q('Chuẩn bị chạy thi cần nhiều năng lượng hơn, không thể giảm nhịp tim.', 'Before a sprint the body needs more energy, not a slower heart.') },
              { text: q('Tăng nhịp tim, dãn phế quản và tăng đường huyết', 'Raises heart rate, widens airways and raises blood sugar'), correct: true, feedback: q('Đúng rồi. Adrenaline giúp tim bơm máu mạnh, phổi lấy thêm oxygen và tăng đường cho cơ bắp.', 'Right. Adrenaline speeds the heart, widens airways and supplies glucose for muscles.') },
              { text: q('Chuyển toàn bộ glucose trong máu thành glycogen cất trong gan', 'Locks all blood glucose away as glycogen inside the liver'), feedback: q('Cất glucose thành glycogen là việc của insulin sau bữa ăn.', 'Storing glucose as glycogen is insulin\'s job after a meal.') }
            ],
            explain: q('Adrenaline làm tăng nhịp tim, tăng nhịp hô hấp, dãn phế quản và tăng đường huyết để cơ thể sẵn sàng vận động mạnh.', 'Adrenaline increases heart and breathing rates, widens airways and boosts blood glucose.') },

          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-hm-whatif-calm-reading', 'what-if', q('Trước vạch xuất phát 100 m, tuyến trên thận tăng tiết adrenaline làm tim đập nhanh. Nếu đổi sang lúc ngồi đọc truyện thư thái ở nhà, lượng adrenaline và nhịp tim thế nào?', 'At a 100 m starting line, adrenal glands release extra adrenaline and speed up the heart. If instead you sit calmly reading a story at home, what happens to adrenaline and heart rate?'),
            { svg: picCalm, alt: q('So sánh lúc chuẩn bị chạy 100 m bên trái với lúc ngồi đọc truyện thư thái có dấu hỏi về adrenaline và nhịp tim bên phải.', 'Comparison of preparing for a 100 m sprint on the left versus reading calmly with adrenaline and heart rate marked ? on the right.') }, [
              [q('Lượng adrenaline thấp hơn và nhịp tim đập êm, chậm lại', 'Adrenaline stays lower and the heart beats calmly and more slowly'), q('Đúng. Khi cơ thể ngồi đọc truyện thư thái, không căng thẳng hay vận động mạnh, tuyến trên thận tiết ít adrenaline hơn nên nhịp tim giữ ở mức chậm, ổn định.', 'Right. When resting calmly without stress or sprinting, adrenal glands release less adrenaline so the heart keeps a slower, steady pace.')],
              [q('Lượng adrenaline vẫn cao như lúc chạy thi nên tim đập rất nhanh', 'Adrenaline stays just as high as during a race so the heart races'), q('Tuyến trên thận chỉ tăng tiết nhiều adrenaline khi cơ thể căng thẳng, hồi hộp hoặc cần vận động mạnh, không giữ mức cao khi đang nghỉ ngơi thư thái.', 'Adrenal glands surge adrenaline during stress, excitement, or intense exercise, not while relaxing calmly with a book.')],
              [q('Adrenaline giảm, nhưng nhịp tim vẫn nhanh như lúc sắp chạy', 'Adrenaline drops, yet the heart still beats as fast as before a race'), q('Khi lượng adrenaline giảm xuống, tim không còn bị thúc đập nhanh nên nhịp tim sẽ chậm và đều trở lại.', 'With less adrenaline, the heart is no longer pushed to race, so the heartbeat slows down and becomes steady again.')]
            ], q('Khi ngồi đọc truyện thư thái, tuyến trên thận tiết ít adrenaline hơn so với lúc hồi hộp trước vạch xuất phát nên nhịp tim đập chậm, ổn định.', 'While reading calmly, the adrenal glands release less adrenaline than at a race start, keeping the heartbeat slower and steady.')),

          { id: 'b8-hm-p3', type: 'mcq', kind: 'explain',
            prompt: q('Sau bữa ăn nhiều tinh bột, đường glucose trong máu tăng lên. Hormone nào giúp hạ đường huyết về mức ổn định?', 'After a starchy meal, blood glucose rises. Which hormone lowers blood sugar back to normal?'),
            options: [
              { text: q('Glucagon giúp gan nhả thêm glucose vào dòng máu', 'Glucagon, making the liver release more glucose into blood'), feedback: q('Glucagon làm tăng đường huyết khi đói, ngược với việc hạ đường sau ăn.', 'Glucagon raises blood sugar when fasting, the opposite of lowering it after eating.') },
              { text: q('Insulin chuyển glucose dư thành glycogen cất ở gan', 'Insulin, storing excess glucose as glycogen in the liver'), correct: true, feedback: q('Đúng rồi. Insulin giúp tế bào hấp thụ glucose và chuyển phần dư thành glycogen ở gan.', 'Right. Insulin helps cells absorb glucose and stores excess as liver glycogen.') },
              { text: q('Adrenaline làm tim đập nhanh để đốt hết đường máu', 'Adrenaline, speeding the heart to burn off extra sugar'), feedback: q('Adrenaline làm tăng đường huyết khi hồi hộp, không hạ đường sau bữa ăn.', 'Adrenaline raises blood sugar under stress rather than lowering it after meals.') }
            ],
            explain: q('Insulin của tuyến tuỵ hạ đường huyết bằng cách giúp chuyển glucose thành glycogen dự trữ ở gan.', 'Pancreatic insulin lowers blood glucose by storing excess as glycogen in the liver.') },

          { id: 'b8-hm-p4', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao khi chạm tay vào cốc nước quá nóng, cơ thể dùng hệ thần kinh thay vì chờ hormone?', 'Why does pulling a hand from a hot cup rely on the nervous system instead of waiting for hormones?'),
            options: [
              { text: q('Vì máu không bao giờ chảy tới các đầu ngón tay để mang hormone', 'Because blood never flows all the way to the fingertips'), feedback: q('Máu vẫn chảy tới tận đầu ngón tay, chỉ là vận chuyển hormone chậm hơn xung thần kinh.', 'Blood does reach fingertips; it is just slower than a nerve impulse.') },
              { text: q('Vì xung thần kinh truyền cực nhanh giúp rụt tay kịp lúc', 'Because nerve impulses race fast enough to pull back in time'), correct: true, feedback: q('Đúng rồi. Xung thần kinh đi theo dây thần kinh chỉ mất tích tắc nên kịp tránh bỏng.', 'Right. Nerve impulses travel in milliseconds so you avoid getting burned.') },
              { text: q('Vì hệ nội tiết chỉ hoạt động khi con đang ngủ vào ban đêm', 'Because the endocrine system only works while you are asleep'), feedback: q('Hệ nội tiết hoạt động liên tục suốt ngày đêm.', 'The endocrine system works continuously day and night.') }
            ],
            explain: q('Phản xạ bảo vệ tức thì cần tốc độ cực nhanh của dây thần kinh; hormone đi theo máu sẽ quá chậm cho tình huống này.', 'Instant protective reflexes need rapid nerve transmission; blood-borne hormones would arrive too late.') },

          { id: 'b8-hm-p5', type: 'mcq', kind: 'explain',
            prompt: q('Tình huống nào dưới đây cho thấy vai trò chủ yếu của hệ nội tiết hơn là một phản xạ thần kinh tức thời?', 'Which situation mainly shows endocrine control rather than an instant nervous reflex?'),
            options: [
              { text: q('Nhắm mắt ngay lập tức khi có hạt bụi bay sượt qua mi mắt', 'Blinking instantly when a speck of dust brushes your eyelashes'), feedback: q('Chớp mắt tránh bụi diễn ra trong tích tắc nhờ phản xạ thần kinh.', 'Blinking at dust is a split-second nervous reflex.') },
              { text: q('Cơ thể lớn nhanh và thay đổi vóc dáng suốt nhiều năm', 'Growing taller and changing body shape over several years'), correct: true, feedback: q('Đúng rồi. Tăng trưởng chiều cao và biến đổi tuổi dậy thì kéo dài nhiều năm do hormone điều khiển.', 'Right. Multi-year growth and puberty changes are controlled by hormones.') },
              { text: q('Quay đầu nhìn ngay về phía phát ra tiếng còi xe lớn phía sau', 'Turning your head immediately toward a loud car horn behind you'), feedback: q('Quay đầu theo tiếng còi là phản ứng tức thời của tai và hệ thần kinh.', 'Turning toward a horn is an instant nervous-sensory response.') }
            ],
            explain: q('Biến đổi kéo dài nhiều năm như tăng trưởng chiều cao do hormone (GH, hormone sinh dục) điều khiển.', 'Long-term changes like growth over years are directed by hormones.') },

          { id: 'b8-hm-p6', type: 'mcq', kind: 'find-error',
            prompt: q('Nguyên nhân chính gây bệnh bướu cổ do thiếu iodine là gì?', 'What is the main cause of iodine-deficiency goitre?'),
            options: [
              { text: q('Thiếu iodine khiến tuyến giáp thiếu TH và bị kích thích phì đại', 'Low iodine stops enough TH being made, so the thyroid swells'), correct: true, feedback: q('Đúng rồi. Khi thiếu iodine để tạo TH, tuyến yên tiết TSH thúc tuyến giáp hoạt động mạnh gây phì đại.', 'Right. Without iodine for TH, pituitary TSH overstimulates the thyroid so it enlarges.') },
              { text: q('Ăn quá nhiều đường ngọt làm tuyến tuỵ sưng to lên ở vùng cổ', 'Eating too much sugar makes the pancreas swell in the neck'), feedback: q('Tuyến tuỵ nằm trong ổ bụng và liên quan bệnh đái tháo đường, không ở cổ.', 'The pancreas sits in the abdomen and relates to diabetes, not the neck.') },
              { text: q('Uống ít nước làm muối khoáng kết tinh thành khối cứng ở cổ họng', 'Drinking little water crystallises mineral salts in the throat'), feedback: q('Uống ít nước dễ gây sỏi thận ở hệ bài tiết, không gây bướu cổ.', 'Low water intake risks kidney stones, not goitre.') }
            ],
            explain: q('Iodine là nguyên liệu tạo thyroxine (TH); thiếu iodine làm tuyến giáp phì đại thành bướu cổ.', 'Iodine is required for thyroxine (TH); lacking it causes thyroid enlargement (goitre).') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng kiến thức về hormone và tuyến nội tiết để giải thích các tình huống sức khoẻ thực tế.',
          'Apply what you learned about hormones and endocrine glands to real health situations.'),
        figure: { svg: picDiseases, alt: q('Bệnh đái tháo đường và bướu cổ.', 'Diabetes and goitre.') },
        questions: [
          { id: 'b8-hm-a1', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu cơ thể tạo quá ít insulin hoặc sử dụng insulin kém, chuyện gì xảy ra với glucose trong máu?', 'If the body makes too little insulin or uses insulin poorly, what happens to blood glucose?'),
            options: [
              { text: q('Đường glucose trong máu giảm sâu ngay lập tức sau mỗi bữa ăn', 'Blood glucose drops sharply right after every single meal'), feedback: q('Thiếu insulin hoặc dùng insulin kém làm glucose khó vào tế bào nên đường máu tăng, không giảm.', 'Too little or poorly used insulin keeps glucose from entering cells, so blood sugar rises rather than drops.') },
              { text: q('Đường glucose máu tăng cao kéo dài và có thể thải ra nước tiểu', 'Blood glucose stays high and can spill out into urine'), correct: true, feedback: q('Đúng rồi. Đó là cơ chế bệnh đái tháo đường khi cơ thể tạo quá ít insulin hoặc sử dụng insulin kém (như ở típ 2).', 'Right. That is how diabetes develops when insulin is lacking or used poorly (as in type 2 diabetes).') },
              { text: q('Đường glucose tự chuyển hết thành iodine tích trữ ở tuyến giáp', 'Blood glucose turns into iodine stored inside the thyroid'), feedback: q('Glucose là đường, không thể biến đổi thành nguyên tố iodine.', 'Glucose is a sugar and cannot become the element iodine.') }
            ],
            explain: q('Tạo quá ít insulin hoặc sử dụng insulin kém (đặc trưng của típ 2) làm đường huyết tăng cao và có thể thải ra nước tiểu.', 'Making too little insulin or using it poorly (type 2) keeps blood glucose high so it can spill into urine.') },

          { id: 'b8-hm-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picCircHormone, alt: q('Sơ đồ tuyến nội tiết không ống dẫn tiết hormone vào dòng máu tuần hoàn đi tới cơ quan đích.', 'Diagram showing a ductless endocrine gland releasing hormones into bloodstream circulation to reach target organs.') },
            prompt: q('Dựa vào sơ đồ trên (kết nối bài Tuần hoàn), vì sao tuần hoàn suy giảm ảnh hưởng trực tiếp tới hiệu quả của hệ nội tiết?', 'From the diagram above (connecting Circulation), why does poor blood flow directly affect the endocrine system?'),
            options: [
              { text: q('Vì tất cả các tuyến nội tiết đều nằm gọn trong bốn ngăn của quả tim', 'Because all endocrine glands sit inside the four heart chambers'), feedback: q('Các tuyến nội tiết phân bố ở não, cổ, bụng và cơ quan sinh dục, không nằm trong tim.', 'Endocrine glands sit in the head, neck, abdomen and pelvis, not inside the heart.') },
              { text: q('Vì hormone phải theo dòng máu tuần hoàn mới tới cơ quan đích', 'Because hormones rely on blood flow to reach target organs'), correct: true, feedback: q('Đúng rồi. Không có ống dẫn riêng nên tuyến nội tiết phụ thuộc vào dòng máu để chở hormone đi.', 'Right. Ductless endocrine glands depend on blood circulation to transport hormones.') },
              { text: q('Vì hồng cầu trong máu tự tổng hợp toàn bộ hormone của cơ thể', 'Because red blood cells themselves produce all human hormones'), feedback: q('Hồng cầu vận chuyển oxygen, còn hormone do các tuyến nội tiết tiết ra.', 'Red blood cells carry oxygen; endocrine glands make hormones.') }
            ],
            explain: q('Hệ tuần hoàn là tuyến đường vận chuyển hormone từ tuyến nội tiết đến mọi cơ quan đích.', 'The circulatory system is the transport route carrying hormones to target organs.') },

          { id: 'b8-hm-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Một gia đình sống ở vùng núi xa biển muốn phòng bệnh bướu cổ cho cả nhà. Biện pháp thiết thực nhất là gì?', 'A family living far from the sea wants to prevent goitre. What is the most practical step?'),
            options: [
              { text: q('Dùng muối iodine hằng ngày và bổ sung hải sản, rong biển', 'Use iodised salt daily and include seafood or seaweed'), correct: true, feedback: q('Đúng rồi. Muối iodine và hải sản cung cấp đủ iodine cho tuyến giáp tạo hormone TH.', 'Right. Iodised salt and seafood supply the iodine needed to make TH.') },
              { text: q('Ăn thật nhiều bánh kẹo ngọt mỗi ngày để tăng năng lượng cho tuyến giáp', 'Eat lots of sugary sweets daily to boost thyroid energy'), feedback: q('Ăn nhiều đường làm tăng nguy cơ đái tháo đường típ 2, không cung cấp iodine.', 'Excess sugar raises type 2 diabetes risk and adds no iodine.') },
              { text: q('Nhịn ăn hoàn toàn tinh bột trong nhiều tuần để tuyến giáp nghỉ ngơi', 'Cut out all starch for weeks so the thyroid gland can rest'), feedback: q('Nhịn ăn tinh bột gây hạ đường huyết và thiếu năng lượng, không bổ sung iodine.', 'Cutting out starch lowers energy and supplies no iodine.') }
            ],
            explain: q('Bổ sung iodine qua muối iodine hằng ngày và hải sản là cách đơn giản và hiệu quả nhất để phòng bướu cổ.', 'Daily iodised salt and seafood are the simplest, most effective way to prevent goitre.') },

          { id: 'b8-hm-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Thói quen sinh hoạt nào giúp giảm nguy cơ mắc bệnh đái tháo đường típ 2?', 'Which daily habit helps lower the risk of developing type 2 diabetes?'),
            options: [
              { text: q('Ăn cân đối, hạn chế đồ ngọt và vận động thể dục đều đặn', 'Eat balanced meals, limit sweets and exercise regularly'), correct: true, feedback: q('Đúng rồi. Ăn hợp lí, giữ cân nặng khoẻ mạnh và vận động đều giúp cơ thể dùng insulin tốt hơn và giảm nguy cơ đái tháo đường típ 2.', 'Right. Balanced meals, healthy weight and exercise help the body use insulin well and lower type 2 diabetes risk.') },
              { text: q('Thức khuya thường xuyên và uống nhiều trà sữa ngọt vào ban đêm', 'Stay up late often and drink sweet milk tea every night'), feedback: q('Thức khuya và nạp nhiều đường dễ gây thừa cân và làm tăng nguy cơ đái tháo đường típ 2.', 'Late nights and sugary drinks promote weight gain and raise type 2 diabetes risk.') },
              { text: q('Tránh vận động thể thao hoàn toàn để giữ lượng glucose không đổi', 'Avoid all physical exercise to keep glucose levels unchanged'), feedback: q('Vận động giúp tế bào tiêu thụ glucose tốt hơn và tăng hiệu quả của insulin.', 'Exercise helps cells use glucose and improves insulin effectiveness.') }
            ],
            explain: q('Khẩu phần ăn cân đối, ít đường tinh luyện, giữ cân nặng hợp lí và vận động đều giúp giảm nguy cơ đái tháo đường típ 2.', 'Balanced meals low in refined sugar, healthy weight and regular exercise lower type 2 diabetes risk.') },
          /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 6.6, CC BY-NC 4.0; words and pictures our own) */
          mcFull('b8-hm-apply-stage-adrenaline', 'real-world', q('Trước lúc lên sân khấu thuyết trình, Nam rất hồi hộp nên tim đập nhanh. Khi thuyết trình xong và ngồi xuống ghế, phải vài phút sau nhịp tim Nam mới êm lại. Vì sao?', 'Before presenting on stage, Nam feels nervous and his heart races. Even after sitting back down, it takes several minutes for his heartbeat to calm. Why?'),
            { svg: picStage, alt: q('Đồ thị minh hoạ nhịp tim tăng cao khi lên sân khấu thuyết trình và hạ dần đều trong vài phút sau khi ngồi xuống.', 'Illustrative graph showing heart rate rising on stage and declining gradually over several minutes after sitting down.') }, [
              [q('Adrenaline trong máu vẫn tác dụng thêm vài phút rồi mới giảm dần', 'Adrenaline already in the bloodstream keeps acting for several minutes before fading'), q('Đúng. Khi hồi hộp, tuyến trên thận tiết adrenaline vào máu; vì hormone lưu hành trong máu nên tác dụng làm tăng nhịp tim kéo dài thêm một lúc rồi mới dịu xuống.', 'Right. Nervousness triggers adrenal release of adrenaline into blood; because it circulates in blood, the faster heartbeat lingers for minutes before easing.')],
              [q('Tuyến tuỵ tiếp tục tiết insulin làm tim của Nam đập nhanh suốt buổi học', 'The pancreas keeps releasing insulin, making Nam\'s heart race all class'), q('Insulin của tuyến tuỵ điều hoà đường glucose trong máu chứ không phải hormone làm tăng nhịp tim khi hồi hộp.', 'Pancreatic insulin regulates blood glucose rather than speeding up the heartbeat when nervous.')],
              [q('Dây thần kinh vẫn liên tục gửi lệnh làm tim đập nhanh suốt mấy phút', 'Because nerves keep sending rapid signals to make the heart race for minutes'), q('Tín hiệu theo dây thần kinh xảy ra rất nhanh và kết thúc ngắn; nhịp tim còn nhanh suốt vài phút là do hormone adrenaline lưu hành trong máu giảm từ từ.', 'Nerve signals act very fast and end briefly; the lingering fast heartbeat happens because adrenaline circulating in blood fades gradually.')]
            ], q('Khi hồi hộp, tuyến trên thận tiết adrenaline theo dòng máu tới tim; vì là điều hoà bằng hormone nên nhịp tim giảm dần sau vài phút.', 'Nervousness releases adrenaline from adrenal glands into blood; as hormonal control, its effect on heart rate fades over minutes.'))
        ],
        mission: q('Con kiểm tra lọ muối gia đình đang nấu ăn xem có ghi "muối iodine" không, và ghi nhớ hạn chế nước ngọt đóng chai trong tuần này.',
          'Check whether your kitchen salt packet says "iodised salt", and aim to limit sugary bottled drinks this week.')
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
          { id: 'diabetes-t2', front: q('Đái tháo đường do đâu, và ăn uống – vận động giúp giảm nguy cơ típ nào?', 'What causes diabetes, and which type do diet and exercise help prevent?'),
            back: q('Do cơ thể tạo quá ít insulin hoặc sử dụng insulin kém. Ăn cân đối, ít đồ ngọt và vận động đều giúp giảm nguy cơ đái tháo đường típ 2.', 'Caused by making too little insulin or using insulin poorly. Balanced meals, less sugar and regular exercise lower type 2 diabetes risk.'),
            figure: { svg: picDiseases, alt: q('Bệnh đái tháo đường và bướu cổ.', 'Diabetes and goitre.') } },
          { id: 'thyroid-iodine', front: q('Thiếu iodine gây bệnh nội tiết nào và phòng tránh ra sao?', 'Which endocrine disorder does low iodine cause, and how do we prevent it?'),
            back: q('Gây bệnh bướu cổ (phì đại tuyến giáp do thiếu hormone TH). Phòng bằng ăn muối iodine và hải sản.', 'Causes goitre (enlarged thyroid due to low TH). Prevent with iodised salt and seafood.') },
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
   "vi": "Một học sinh THCS Việt Nam mặc đồ thể thao đang vào tư thế xuất phát đầy tập trung tại vạch chạy trên sân vận động trường.",
   "en": "A focused Vietnamese middle school student in sportswear crouched ready at the starting line of a red school running track."
  }
 },
 {
  "q": "b8-hm-p4",
  "img": "hot-tea-mug",
  "h": 225,
  "alt": {
   "vi": "Một cốc sứ trắng đựng trà nóng bốc hơi nhẹ đặt trên bàn gỗ, bên cạnh có bàn tay đang đưa lại gần thành cốc.",
   "en": "A white ceramic mug of hot steaming tea on a wooden table with a person's hand reaching close to the cup."
  }
 },
 {
  "q": "b8-hm-a3",
  "img": "highland-mountain-village",
  "h": 225,
  "alt": {
   "vi": "Một bản làng vùng núi yên bình ở Việt Nam với những ngôi nhà nhỏ nằm giữa thung lũng núi xanh mù sương xa biển.",
   "en": "A peaceful Vietnamese highland village with small wooden houses nestled among misty green mountain valleys far inland."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
