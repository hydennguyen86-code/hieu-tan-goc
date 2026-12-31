/* s3-pulse-count - Đếm nhịp tim trước và sau khi chạy (Liên môn TNXH 3 Bài 20-21 x Toán 3 Bảng số liệu).
 * Original text, problems and figures; aligned with CT GDPT 2018 (TT 32/2018/TT-BGDĐT).
 * Resting heart rate reference for ages 8-9 (70-110 bpm): MedlinePlus / American Heart Association.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', PURPLE = '#6d28d9';
  var FILL = { blue: '#dbeafe', orange: '#ffedd5', green: '#dcfce7', purple: '#ede9fe', yellow: '#fef3c7', grey: '#f1f5f9', red: '#fee2e2' };

  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, text, color, size, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 20) + '" font-weight="800" fill="' + (color || INK) +
      '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + text + '</text>';
  }
  function B(x, y, vi, en, size, color) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: color || INK }); }
  function seg(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 2) + '"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>';
  }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l16,16 M' + (x + 16) + ',' + y + ' l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }

  /* Hook figure: Rest vs after 1 min light jogging (two wide horizontal rows, Rule 18 safe) */
  var figHook = card(
    '<rect x="12" y="12" width="376" height="98" rx="14" fill="' + FILL.blue + '" stroke="' + BLUE + '" stroke-width="2.4"/>' +
    '<circle cx="66" cy="61" r="30" fill="#fff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    F(66, 68, '84', BLUE, 22) +
    B(242, 54, 'Ngồi nghỉ: 84 lần/phút', 'Resting: 84 bpm', 18, BLUE) +
    '<rect x="12" y="122" width="376" height="98" rx="14" fill="' + FILL.red + '" stroke="' + RED + '" stroke-width="2.4"/>' +
    '<circle cx="66" cy="171" r="30" fill="#fff" stroke="' + RED + '" stroke-width="2.5"/>' +
    F(66, 178, '120', RED, 22) +
    B(242, 164, 'Sau chạy: 120 lần/phút', 'After jog: 120 bpm', 18, RED), 234);

  /* Why chain 1: Count 15 seconds x 4 = 1 minute (60 s) */
  var picCount15 = card(
    '<rect x="12" y="14" width="376" height="84" rx="12" fill="' + FILL.yellow + '" stroke="' + ORANGE + '" stroke-width="2.2"/>' +
    '<rect x="26" y="34" width="76" height="44" rx="8" fill="#fff" stroke="' + ORANGE + '" stroke-width="2"/>' + F(64, 63, '15 s', ORANGE, 20) +
    '<rect x="112" y="34" width="76" height="44" rx="8" fill="#fff" stroke="' + ORANGE + '" stroke-width="2"/>' + F(150, 63, '15 s', ORANGE, 20) +
    '<rect x="198" y="34" width="76" height="44" rx="8" fill="#fff" stroke="' + ORANGE + '" stroke-width="2"/>' + F(236, 63, '15 s', ORANGE, 20) +
    '<rect x="284" y="34" width="76" height="44" rx="8" fill="#fff" stroke="' + ORANGE + '" stroke-width="2"/>' + F(322, 63, '15 s', ORANGE, 20) +
    '<rect x="12" y="112" width="376" height="104" rx="12" fill="' + FILL.green + '" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    B(200, 140, '1 phút = 4 lần × 15 giây', '1 min = 4 × 15 seconds', 18, GREEN) +
    B(200, 188, 'Ví dụ: 21 × 4 = 84 lần/phút', 'Example: 21 × 4 = 84 bpm', 18, INK), 230);

  /* Why chain 2: Data table of 3 pupils (assumed numbers in 70-110 resting range) */
  var picTable = card(
    '<rect x="12" y="12" width="376" height="222" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="58" rx="10" fill="' + FILL.blue + '"/>' +
    seg(12, 70, 388, 70, '#94a3b8', 2) + seg(12, 124, 388, 124, '#cbd5e1', 1.5) + seg(12, 178, 388, 178, '#cbd5e1', 1.5) +
    seg(118, 12, 118, 234, '#cbd5e1', 1.8) + seg(254, 12, 254, 234, '#cbd5e1', 1.8) +
    B(65, 36, 'Bạn', 'Pupil', 18, BLUE) + B(186, 36, 'Nghỉ', 'Rest', 18, BLUE) + B(321, 36, 'Sau chạy', 'After jog', 18, RED) +
    F(65, 104, 'An', INK, 20) + F(186, 104, '84', BLUE, 20) + F(321, 104, '120', RED, 20) +
    F(65, 158, 'Bình', INK, 20) + F(186, 158, '100', BLUE, 20) + F(321, 158, '140', RED, 20) +
    F(65, 212, 'Chi', INK, 20) + F(186, 212, '80', BLUE, 20) + F(321, 212, '116', RED, 20), 248);

  /* Connect figure (m3-data-tables + s3-circulation): Reading row & column */
  var picConnectTable = card(
    '<rect x="12" y="12" width="376" height="218" rx="12" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="56" rx="10" fill="' + FILL.purple + '"/>' +
    seg(12, 68, 388, 68, '#94a3b8', 2) + seg(12, 122, 388, 122, '#cbd5e1', 1.5) + seg(12, 176, 388, 176, '#cbd5e1', 1.5) +
    seg(118, 12, 118, 230, '#cbd5e1', 1.8) + seg(254, 12, 254, 230, '#cbd5e1', 1.8) +
    B(65, 35, 'Bạn', 'Pupil', 18, PURPLE) + B(186, 35, 'Nghỉ', 'Rest', 18, BLUE) + B(321, 35, 'Sau chạy', 'After jog', 18, RED) +
    F(65, 102, 'An', INK, 20) + F(186, 102, '84', BLUE, 20) + F(321, 102, '120', RED, 20) +
    F(65, 156, 'Bình', INK, 20) + F(186, 156, '100', BLUE, 20) + F(321, 156, '140', RED, 20) +
    F(65, 210, 'Chi', INK, 20) + F(186, 210, '80', BLUE, 20) + F(321, 210, '116', RED, 20), 244);

  /* Apply figure: Group pulse table in PE class (assumed numbers) */
  var figApply = card(
    '<rect x="12" y="12" width="376" height="218" rx="12" fill="#fff" stroke="' + GREEN + '" stroke-width="2.2"/>' +
    '<rect x="12" y="12" width="376" height="56" rx="10" fill="' + FILL.green + '"/>' +
    seg(12, 68, 388, 68, '#94a3b8', 2) + seg(12, 122, 388, 122, '#cbd5e1', 1.5) + seg(12, 176, 388, 176, '#cbd5e1', 1.5) +
    seg(118, 12, 118, 230, '#cbd5e1', 1.8) + seg(254, 12, 254, 230, '#cbd5e1', 1.8) +
    B(65, 35, 'Bạn', 'Pupil', 18, GREEN) + B(186, 35, 'Nghỉ', 'Rest', 18, BLUE) + B(321, 35, 'Sau chạy', 'After jog', 18, RED) +
    F(65, 102, 'Lan', INK, 20) + F(186, 102, '88', BLUE, 20) + F(321, 102, '124', RED, 20) +
    F(65, 156, 'Minh', INK, 20) + F(186, 156, '76', BLUE, 20) + F(321, 156, '112', RED, 20) +
    F(65, 210, 'Vy', INK, 20) + F(186, 210, '96', BLUE, 20) + F(321, 210, '136', RED, 20), 244);

  /* Summary concept map (480 x 620) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 480 620" xmlns="http://www.w3.org/2000/svg"><rect width="480" height="620" fill="#f8fafc"/>';
    function cell(x, y, stroke) { return '<rect x="' + x + '" y="' + y + '" width="225" height="208" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>'; }
    s += '<rect x="34" y="10" width="412" height="76" rx="18" fill="#fee2e2" stroke="' + RED + '" stroke-width="4"/>' +
      T(240, 42, 'ĐẾM NHỊP TIM & BẢNG SỐ', 'HEARTBEAT & DATA TABLES', { size: 20, weight: 800, fill: '#991b1b' });
    s += cell(10, 100, RED) + B(122, 140, 'Bắt mạch cổ tay', 'Wrist pulse', 19, RED) +
      B(122, 196, 'Đếm trong 15 giây', 'Count 15 seconds', 18, INK) +
      B(122, 252, 'Rồi nhân với 4', 'Then multiply by 4', 18, BLUE);
    s += cell(245, 100, BLUE) + B(357, 140, 'Khi chạy nhẹ', 'Light jogging', 19, BLUE) +
      B(357, 196, 'Cơ cần thêm ô-xi', 'Needs more oxygen', 18, INK) +
      B(357, 252, 'Tim đập nhanh hơn', 'Heart beats faster', 18, RED);
    s += cell(10, 322, GREEN) + B(122, 362, 'Đọc bảng số', 'Data tables', 19, GREEN) +
      B(122, 418, 'Đúng hàng, cột', 'Right row & col', 18, INK) +
      B(122, 474, 'Trừ để so tăng', 'Subtract to compare', 18, MUTED);
    s += cell(245, 322, PURPLE) + B(357, 362, 'Mức bình thường', 'Normal resting', 19, PURPLE) +
      B(357, 418, '8–9 tuổi nghỉ:', 'Ages 8–9 rest:', 18, INK) +
      F(357, 478, '70–110 / phút', PURPLE, 20);
    s += '<rect x="28" y="548" width="424" height="58" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="3"/>' +
      cross(46, 569) + B(258, 572, 'Mệt, khó thở: dừng báo thầy cô', 'Tired? Stop & tell teacher', 18, RED);
    return s + '</svg>';
  })();

  /* Key point cards (Grade 3: keyPoint <= 8 words!) */
  var kpMul4 = card(B(200, 62, 'Đếm 15 giây rồi nhân 4', 'Count 15 s then × 4', 20, ORANGE) +
    B(200, 134, 'Vì 60 giây = 15 giây × 4', 'Because 60 s = 15 s × 4', 18, INK), 210);
  var kpFast = card(B(200, 62, 'Sau chạy tim đập nhanh hơn', 'Heart beats faster after run', 20, RED) +
    B(200, 134, 'Đó là phản ứng bình thường', 'Normal healthy response', 18, GREEN), 210);
  var kpTab = card(B(200, 62, 'Ghi bảng để so trước, sau', 'Use a table to compare', 20, BLUE) +
    B(200, 134, 'Tìm lớn nhất, bé nhất, hiệu', 'Find max, min, difference', 18, INK), 210);
  var kpSafe = card(B(200, 62, 'Chạy nhẹ, mệt thì nghỉ ngay', 'Jog gently, rest if tired', 20, PURPLE) +
    B(200, 134, 'Báo thầy cô hoặc bố mẹ', 'Tell your teacher or parent', 18, RED), 210);

  KL.registerLesson({
    id: 's3-pulse-count',
    version: 2,
    minutes: 20,
    summary: {
      vi: 'Chỉ đếm mạch cổ tay 15 giây rồi ghi vào bảng, làm sao biết tim con đập nhanh hơn bao nhiêu sau khi chạy?',
      en: 'By counting your wrist pulse for 15 seconds and making a table, how can you measure how much faster your heart beats?'
    },

    terms: [
      { vi: 'nhịp tim', en: 'heart rate', note: { vi: 'số lần tim đập trong 1 phút (lần/phút)', en: 'number of heartbeats in 1 minute (bpm)' } },
      { vi: 'mạch đập cổ tay', en: 'wrist pulse', note: { vi: 'nhịp đập nhẹ cảm nhận được khi đặt 2 ngón tay lên cổ tay', en: 'gentle beat felt when pressing two fingers on the wrist' } },
      { vi: 'bảng số liệu', en: 'data table', note: { vi: 'bảng có hàng và cột giúp ghi, đọc và so sánh nhịp tim', en: 'rows and columns to record and compare pulse counts' } },
      { vi: 'hơn kém bao nhiêu', en: 'difference', note: { vi: 'lấy nhịp sau khi chạy trừ nhịp lúc ngồi nghỉ', en: 'subtracting resting heart rate from after-run rate' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhà Thuốc Long Châu', verified: '2026-12-17',
        title: { vi: 'Cách đếm nhịp tim bằng mạch đập cổ tay', en: 'How to count heartbeats at the wrist' },
        url: 'https://www.youtube.com/watch?v=lMLnBZIOBwQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17',
        title: { vi: 'Cơ quan tuần hoàn và nhịp tim (TNXH 3)', en: 'Circulatory system and heartbeat (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=LBsINc2nRsU' },
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-17',
        title: { vi: 'Bài 20: Tìm hiểu tim và mạch máu (Thầy Kiệt)', en: 'Heart and blood vessels (Grade 3)' },
        url: 'https://www.youtube.com/watch?v=I0WNqNcmNRs' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao tim đập nhanh hơn khi chạy? (tiếng Anh)', en: 'Why does your heart beat faster when you exercise?' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('why heart beats faster when exercising kids science') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách tự đếm mạch cho học sinh (tiếng Anh)', en: 'How to take your pulse for kids' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how to take your pulse for kids science') }
    ],

    steps: {
      hook: {
        scenario: {
          vi: 'Bạn An ngồi nghỉ đếm được 84 lần/phút (số giả sử). Sau khi chạy nhẹ tại chỗ 1 phút, mạch của An lên 120 lần/phút.',
          en: 'At rest, An counts 84 bpm (assumed). After 1 minute of light jogging in place, An\'s pulse rises to 120 bpm.'
        },
        figure: {
          svg: figHook,
          alt: { vi: 'Ngồi nghỉ 84 lần/phút; sau khi chạy nhẹ 120 lần/phút.', en: 'Resting 84 bpm; after light jogging 120 bpm.' }
        },
        prompt: { vi: 'Tim bạn An đập nhanh hơn sau khi chạy có phải bị bệnh không?', en: 'Does An\'s faster heartbeat after jogging mean An is sick?' },
        options: [
          { text: { vi: 'Không, đó là bình thường', en: 'No, that is completely normal' } },
          { text: { vi: 'Có, tim đang bị yếu đi', en: 'Yes, the heart is getting weak' } },
          { text: { vi: 'Chắc chắn do đếm bị sai', en: 'It must be a counting mistake' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Hoàn toàn **bình thường**! Khi chạy, cơ bắp cần thêm ô-xi nên tim đập nhanh hơn để bơm máu kịp thời. Ghi bảng số liệu giúp con so sánh rõ nhịp tim lúc nghỉ và sau khi chạy.',
          en: 'Completely **normal**! Active muscles need more oxygen, so the heart pumps faster. A data table lets you compare resting and after-jog rates clearly.'
        }
      },

      explore: {
        intro: {
          vi: 'Chọn trạng thái Ngồi nghỉ hoặc Sau khi chạy, bấm nhịp giả lập trong 15 giây (hoặc chọn số mẫu), rồi bấm nhân 4 để thêm vào bảng so sánh.',
          en: 'Choose Resting or After jogging, tap beats for 15 seconds (or pick a sample), then multiply by 4 to add a row to the table.'
        },
        widget: 's3-pulse-count/pulse-table',
        tasks: [
          { id: 'add-rest', auto: true, text: { vi: 'Thêm một dòng nhịp tim lúc Ngồi nghỉ vào bảng.', en: 'Add a Resting pulse row to the table.' } },
          { id: 'add-run', auto: true, text: { vi: 'Thêm một dòng nhịp tim Sau khi chạy nhẹ vào bảng.', en: 'Add an After-jogging pulse row to the table.' } },
          { id: 'check-mul', auto: true, text: { vi: 'Trả lời đúng câu đếm 15 giây rồi nhân 4.', en: 'Answer the 15-second × 4 check correctly.' } },
          { id: 'check-diff', auto: true, text: { vi: 'So sánh xem sau khi chạy tăng thêm bao nhiêu lần/phút.', en: 'Check how many bpm the pulse increased after jogging.' } }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: {
            vi: 'Đếm mạch 15 giây, nhân 4 và ghi bảng giúp con so sánh nhịp tim khi nghỉ và khi chạy.',
            en: 'Count for 15 seconds, multiply by 4, and use a table to compare rest and jogging.'
          } },
          { type: 'chain', title: { vi: 'Nhân 4 để ra 1 phút và ghi bảng', en: 'Multiply by 4 and build a table' }, items: [
            { svg: picCount15, alt: { vi: 'Một phút gồm 4 khoảng 15 giây, nên đếm 15 giây rồi nhân 4 (ví dụ 21 × 4 = 84 lần/phút).', en: 'One minute has four 15-second intervals, so count 15 s and multiply by 4 (21 × 4 = 84 bpm).' },
              text: { vi: '1 phút bằng 4 lần 15 giây: đếm 15 giây rồi **nhân 4**.', en: '1 minute is four 15-second blocks: count 15 s and **multiply by 4**.' } },
            { svg: picTable, alt: { vi: 'Bảng nhịp tim giả sử: An nghỉ 84, chạy 120; Bình nghỉ 100, chạy 140; Chi nghỉ 80, chạy 116.', en: 'Assumed table: An 84/120, Binh 100/140, Chi 80/116 bpm.' },
              text: { vi: 'Ghi vào **bảng số liệu** để so sánh bạn cao nhất, thấp nhất.', en: 'A **data table** helps compare highest and lowest rates.' } }
          ] },
          { type: 'check', question: { id: 's3pc-c1', type: 'mcq',
            prompt: { vi: 'Bạn Chi đếm được 20 nhịp trong 15 giây. Nhịp tim của Chi trong 1 phút là bao nhiêu?', en: 'Chi counts 20 beats in 15 seconds. What is Chi\'s heart rate in 1 minute?' },
            options: [
              { text: { vi: '80 lần/phút', en: '80 bpm' }, correct: true, feedback: { vi: 'Chuẩn! 20 × 4 = 80 lần/phút (nằm trong khoảng 70–110 của trẻ 8–9 tuổi).', en: 'Right! 20 × 4 = 80 bpm (within the 70–110 resting range for ages 8–9).' } },
              { text: { vi: '20 lần/phút', en: '20 bpm' }, feedback: { vi: '20 mới là số nhịp trong 15 giây; phải nhân 4 để ra 60 giây (1 phút).', en: '20 is only for 15 seconds; multiply by 4 for 1 minute.' } },
              { text: { vi: '35 lần/phút', en: '35 bpm' }, feedback: { vi: 'Không lấy 20 + 15 = 35; 1 phút gồm 4 lần 15 giây nên nhân 4.', en: 'Do not add 20 + 15 = 35; 1 minute is four 15-second blocks, so multiply by 4.' } },
              { text: { vi: '24 lần/phút', en: '24 bpm' }, feedback: { vi: 'Con cộng 4 là nhầm rồi; cần nhân 4 cho đủ 1 phút.', en: 'Adding 4 is wrong; multiply by 4 to get 1 full minute.' } }
            ],
            explain: { vi: '1 phút = 4 × 15 giây, nên lấy 20 × 4 = 80 lần/phút.', en: '1 minute = 4 × 15 seconds, so 20 × 4 = 80 beats per minute.' } } },
          { type: 'callout', kind: 'warning', text: {
            vi: '**An toàn:** Chỉ chạy nhẹ tại chỗ 1 phút. Thấy **mệt, chóng mặt hay khó thở** thì dừng nghỉ ngay và báo thầy cô hoặc bố mẹ.',
            en: '**Exercise safety:** Only jog lightly in place for 1 minute. If anyone feels **tired, dizzy, or short of breath**, stop right away and tell a teacher or parent.'
          } },
          { type: 'check', question: { id: 's3pc-c2', type: 'mcq',
            prompt: { vi: 'Khi thực hành chạy nhẹ tại chỗ để đếm mạch, nếu một bạn thấy mệt và khó thở thì nên làm gì?', en: 'During the light jogging activity, what should a pupil do if they feel tired or short of breath?' },
            options: [
              { text: { vi: 'Dừng lại nghỉ và báo thầy cô', en: 'Stop, rest, and tell teacher' }, correct: true, feedback: { vi: 'Đúng rồi! An toàn là trên hết: dừng nghỉ ngay và báo thầy cô hoặc bố mẹ.', en: 'Right! Safety first: stop, rest, and tell a teacher or parent.' } },
              { text: { vi: 'Cố chạy nhanh cho đủ 1 phút', en: 'Run faster to finish 1 min' }, feedback: { vi: 'Không được cố chạy khi mệt hay khó thở; phải dừng lại ngay.', en: 'Never push through tiredness or shortness of breath; stop immediately.' } },
              { text: { vi: 'Nhịn thở để tim đập chậm lại', en: 'Hold breath to slow heart' }, feedback: { vi: 'Nhịn thở khiến cơ thể càng thiếu ô-xi; hãy ngồi nghỉ và thở đều.', en: 'Holding your breath reduces oxygen; sit down and breathe calmly.' } },
              { text: { vi: 'Uống thật nhiều nước đá ngay', en: 'Drink lots of ice water fast' }, feedback: { vi: 'Trước tiên phải dừng chạy, ngồi nghỉ và báo người lớn.', en: 'First stop running, rest, and tell an adult.' } }
            ],
            explain: { vi: 'Khi mệt hoặc khó thở phải dừng lại nghỉ ngay và báo thầy cô hoặc bố mẹ.', en: 'Stop immediately, rest, and tell a teacher or parent if feeling unwell.' } } }
        ]
      },

      summary: {
        figure: {
          svg: figMap,
          alt: { vi: 'Sơ đồ 4 ô: đếm mạch 15 giây nhân 4, chạy tim đập nhanh hơn là bình thường, đọc bảng số liệu, mức nghỉ 70-110 lần/phút, mệt thì dừng báo thầy cô.', en: 'Four-box map: 15s × 4 pulse count, faster beat after running is normal, data table reading, 70-110 resting range, stop if tired.' },
          caption: { vi: 'Tóm tắt cách đếm nhịp tim và lập bảng số liệu.', en: 'Summary of counting heartbeats and reading tables.' }
        },
        keyPoints: [
          { svg: kpMul4, alt: { vi: 'Đếm mạch 15 giây rồi nhân 4.', en: 'Count 15 s pulse then multiply by 4.' },
            text: { vi: 'Đếm mạch 15 giây rồi nhân 4.', en: 'Count for 15 seconds then multiply by 4.' } },
          { svg: kpFast, alt: { vi: 'Sau khi chạy tim đập nhanh hơn bình thường.', en: 'Heart beats faster after jogging.' },
            text: { vi: 'Sau khi chạy tim đập nhanh hơn.', en: 'Heart beats faster after running.' } },
          { svg: kpTab, alt: { vi: 'Lập bảng số liệu để so sánh trước sau.', en: 'Make a table to compare before and after.' },
            text: { vi: 'Ghi bảng để so trước và sau.', en: 'Use a table to compare rates.' } },
          { svg: kpSafe, alt: { vi: 'Chạy nhẹ, mệt thì dừng báo thầy cô.', en: 'Jog lightly; stop and tell teacher if tired.' },
            text: { vi: 'Mệt, khó thở thì dừng báo thầy cô.', en: 'Stop and tell teacher if tired.' } }
        ],
        links: [
          { lesson: 's3-circulation', note: { vi: 'Bài Cơ quan tuần hoàn giải thích tim bơm máu mang ô-xi nên chạy xong mạch đập nhanh hơn.', en: 'Circulation explains why the heart pumps faster to supply oxygen.' } },
          { lesson: 'm3-data-tables', note: { vi: 'Bài Bảng số liệu giúp con đọc đúng hàng, cột và so sánh hơn kém giữa các bạn.', en: 'Data tables helps you read rows, columns, and compare differences.' } }
        ]
      },

      practice: {
        questions: [
          { id: 's3pc-p1', type: 'mcq', kind: 'connect',
            figure: {
              svg: picConnectTable,
              alt: { vi: 'Bảng nhịp tim giả sử: An nghỉ 84, chạy 120; Bình nghỉ 100, chạy 140; Chi nghỉ 80, chạy 116.', en: 'Assumed table: An 84/120, Binh 100/140, Chi 80/116.' }
            },
            prompt: { vi: 'Nhìn bảng số liệu trên (lần/phút, số giả sử). Sau khi chạy nhẹ, bạn nào có nhịp tim cao nhất?', en: 'Look at the assumed table (bpm). After jogging, who has the highest heart rate?' },
            options: [
              { text: { vi: 'Bình (140 lần/phút)', en: 'Binh (140 bpm)' }, correct: true, feedback: { vi: 'Chuẩn! Đọc cột "Sau chạy": 140 > 120 > 116 nên Bình cao nhất.', en: 'Right! In the After-jog column, 140 > 120 > 116, so Binh is highest.' } },
              { text: { vi: 'An (120 lần/phút)', en: 'An (120 bpm)' }, feedback: { vi: '120 chưa phải số lớn nhất ở cột Sau chạy. Con so lại nhé.', en: '120 is not the largest number in the After-run column. Compare again.' } },
              { text: { vi: 'Chi (116 lần/phút)', en: 'Chi (116 bpm)' }, feedback: { vi: '116 là số bé nhất trong cột Sau chạy.', en: '116 is the lowest in the After-jog column.' } },
              { text: { vi: 'Bình (100 lần/phút)', en: 'Binh (100 bpm)' }, feedback: { vi: '100 là ở cột Nghỉ, đề hỏi cột Sau chạy. Con xem lại nhé.', en: '100 is in the Rest column, while the question asks for After-run. Check again.' } }
            ],
            explain: { vi: 'Đọc cột Sau chạy: 140 (Bình) lớn nhất trong ba số 120, 140, 116.', en: 'In the After-jog column, Binh\'s 140 bpm is the highest.' } },

          { id: 's3pc-p2', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Lúc ngồi nghỉ, bạn Dũng đếm được 23 nhịp mạch trong 15 giây. Nhịp tim của Dũng trong 1 phút là bao nhiêu lần/phút?', en: 'At rest, Dung counts 23 wrist beats in 15 seconds. What is Dung\'s heart rate in bpm?' },
            answer: 92, tolerance: 0, unit: { vi: 'lần/phút', en: 'bpm' },
            commonErrors: [
              { value: 23, feedback: { vi: '23 mới là 15 giây; nhân 4 để ra 1 phút: 23 × 4 = 92.', en: '23 is for 15 seconds; multiply by 4: 23 × 4 = 92.' } },
              { value: 27, feedback: { vi: 'Ta nhân 4 (23 × 4 = 92), không cộng 4.', en: 'Multiply by 4 (23 × 4 = 92), do not add 4.' } }
            ],
            wrongFeedback: { vi: 'Lấy 23 nhân 4 (20 × 4 = 80, 3 × 4 = 12, cộng lại 92).', en: 'Multiply 23 by 4.' },
            explain: { vi: '23 × 4 = 92 (lần/phút).', en: '23 × 4 = 92 bpm.' } },

          { id: 's3pc-p3', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam đếm mạch trong 15 giây được 22 nhịp rồi ghi ngay vào bảng: "Nhịp tim của tớ là 22 lần/phút." Nam sai ở đâu?', en: 'Nam counts 22 beats in 15 seconds and writes "22 bpm" in the table. What is Nam\'s mistake?' },
            options: [
              { text: { vi: 'Quên nhân 4 (đúng là 88)', en: 'Forgot × 4 (true is 88)' }, correct: true, feedback: { vi: 'Chính xác! 1 phút dài gấp 4 lần 15 giây nên phải tính 22 × 4 = 88 lần/phút.', en: 'Exact! 1 minute is 4 times 15 s, so 22 × 4 = 88 bpm.' } },
              { text: { vi: 'Quên chia 4 (đúng là 5)', en: 'Forgot ÷ 4 (true is 5)' }, feedback: { vi: '1 phút dài hơn 15 giây nên số nhịp phải nhiều hơn (nhân 4, không chia).', en: '1 minute is longer than 15 s, so multiply by 4 instead of dividing.' } },
              { text: { vi: 'Quên cộng 15 (đúng là 37)', en: 'Forgot + 15 (true is 37)' }, feedback: { vi: 'Cộng 15 là nhầm phép tính; 1 phút gồm 4 khoảng 15 giây, con xem lại nhé.', en: 'Adding 15 is the wrong operation; 1 minute has four 15-second parts, so check again.' } },
              { text: { vi: 'Không sai, 22 là đúng rồi', en: 'No mistake, 22 is right' }, feedback: { vi: 'Trẻ 8–9 tuổi nghỉ khoảng 70–110 lần/phút; 22 mới là 15 giây.', en: 'Resting rate for ages 8–9 is 70–110 bpm; 22 is only 15 seconds.' } }
            ],
            explain: { vi: 'Đếm trong 15 giây phải nhân 4 mới ra số nhịp trong 1 phút (22 × 4 = 88).', en: 'A 15-second count must be multiplied by 4 to get bpm (22 × 4 = 88).' } },

          { id: 's3pc-p4', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Theo bảng của nhóm An – Bình – Chi (giả sử), nhịp tim của Bình tăng thêm bao nhiêu lần/phút sau khi chạy (từ 100 lên 140)?', en: 'From the table, by how many bpm did Binh\'s heart rate increase after jogging (from 100 to 140)?' },
            answer: 40, tolerance: 0, unit: { vi: 'lần/phút', en: 'bpm' },
            commonErrors: [
              { value: 240, feedback: { vi: 'Tìm phần tăng thêm thì lấy 140 − 100 = 40, không cộng lại.', en: 'Subtract 140 − 100 = 40, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 140 trừ 100.', en: 'Subtract 100 from 140.' },
            explain: { vi: '140 − 100 = 40 (lần/phút).', en: '140 − 100 = 40 bpm.' } },

          { id: 's3pc-p5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Sau khi chạy nhẹ xong, cả nhóm ngồi nghỉ yên 5 phút rồi đếm mạch lại. Nhịp tim sẽ thay đổi thế nào?', en: 'After jogging, the group sits quietly for 5 minutes and counts again. How will the heart rate change?' },
            options: [
              { text: { vi: 'Giảm dần về gần mức nghỉ', en: 'Drops back near resting rate' }, correct: true, feedback: { vi: 'Đúng! Khi nghỉ, cơ bắp cần ít ô-xi hơn nên tim đập chậm dần lại.', en: 'Right! At rest, muscles need less oxygen so the heart slows back down.' } },
              { text: { vi: 'Tăng nhanh hơn lúc đang chạy', en: 'Gets even faster than jogging' }, feedback: { vi: 'Ngồi nghỉ không tốn sức như chạy nên nhịp tim sẽ giảm xuống.', en: 'Sitting uses less energy than jogging, so heart rate decreases.' } },
              { text: { vi: 'Giữ nguyên mãi ở 130 lần/phút', en: 'Stays stuck at 130 bpm forever' }, feedback: { vi: 'Tim tự điều chỉnh chậm lại khi cơ thể nghỉ ngơi.', en: 'The heart naturally slows down when you rest.' } },
              { text: { vi: 'Ngừng đập hoàn toàn trong 5 phút', en: 'Stops beating for 5 minutes' }, feedback: { vi: 'Tim luôn đập đều suốt ngày đêm để nuôi cơ thể, chỉ chậm lại khi nghỉ.', en: 'The heart never stops; it simply beats more slowly at rest.' } }
            ],
            explain: { vi: 'Khi ngồi nghỉ, cơ thể cần ít ô-xi hơn lúc chạy nên nhịp tim giảm dần về gần mức nghỉ.', en: 'Resting reduces oxygen demand, so the heart rate drops back toward its resting level.' } }
        ]
      },

      apply: {
        intro: {
          vi: 'Đây là bảng nhịp tim giả sử (lần/phút) của tổ 2 trong giờ thể dục. Đọc bảng trên hình để trả lời 3 câu hỏi.',
          en: 'Here is Group 2\'s assumed heart-rate table (bpm) in PE class. Read the table above to answer.'
        },
        figure: {
          svg: figApply,
          alt: { vi: 'Bảng tổ 2 (giả sử): Lan nghỉ 88, chạy 124; Minh nghỉ 76, chạy 112; Vy nghỉ 96, chạy 136.', en: 'Group 2 assumed table: Lan 88/124, Minh 76/112, Vy 96/136 bpm.' }
        },
        questions: [
          { id: 's3pc-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Nhìn cột Nghỉ trong bảng tổ 2, bạn nào có nhịp tim lúc nghỉ thấp nhất?', en: 'In the Rest column of Group 2\'s table, who has the lowest resting heart rate?' },
            options: [
              { text: { vi: 'Minh (76 lần/phút)', en: 'Minh (76 bpm)' }, correct: true, feedback: { vi: 'Đúng! So 88, 76, 96 ở cột Nghỉ thì 76 bé nhất (vẫn trong khoảng 70–110).', en: 'Right! Among 88, 76, and 96, 76 is lowest (still within 70–110).' } },
              { text: { vi: 'Lan (88 lần/phút)', en: 'Lan (88 bpm)' }, feedback: { vi: '88 chưa phải số bé nhất ở cột Nghỉ.', en: '88 is not the smallest number in the Rest column.' } },
              { text: { vi: 'Vy (96 lần/phút)', en: 'Vy (96 bpm)' }, feedback: { vi: '96 là cao nhất trong cột Nghỉ, không phải thấp nhất.', en: '96 is the highest in the Rest column, not the lowest.' } },
              { text: { vi: 'Minh (112 lần/phút)', en: 'Minh (112 bpm)' }, feedback: { vi: '112 là cột Sau chạy; con đọc lại cột Nghỉ của Minh nhé.', en: '112 is in the After-run column; check Minh\'s Rest column again.' } }
            ],
            explain: { vi: 'Ở cột Nghỉ: 76 < 88 < 96, nên Minh có nhịp nghỉ thấp nhất.', en: 'In the Rest column, 76 < 88 < 96, so Minh is lowest.' } },

          { id: 's3pc-a2', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Lúc ngồi nghỉ, nhịp tim của Vy (96) nhiều hơn nhịp tim của Minh (76) bao nhiêu lần/phút?', en: 'At rest, how many bpm higher is Vy\'s heart rate (96) than Minh\'s (76)?' },
            answer: 20, tolerance: 0, unit: { vi: 'lần/phút', en: 'bpm' },
            commonErrors: [
              { value: 172, feedback: { vi: 'Hỏi nhiều hơn bao nhiêu thì trừ: 96 − 76 = 20.', en: 'Subtract 96 − 76 = 20, do not add.' } }
            ],
            wrongFeedback: { vi: 'Lấy 96 trừ 76.', en: 'Subtract 76 from 96.' },
            explain: { vi: '96 − 76 = 20 (lần/phút).', en: '96 − 76 = 20 bpm.' } },

          { id: 's3pc-a3', type: 'numeric', kind: 'real-world',
            prompt: { vi: 'Sau khi chạy nhẹ, nhịp tim của Lan tăng từ 88 lên 124 lần/phút. Lan tăng thêm bao nhiêu lần/phút?', en: 'After jogging, Lan\'s heart rate rose from 88 to 124 bpm. By how many bpm did it increase?' },
            answer: 36, tolerance: 0, unit: { vi: 'lần/phút', en: 'bpm' },
            commonErrors: [
              { value: 212, feedback: { vi: 'Lấy 124 − 88 = 36, không cộng hai số.', en: 'Subtract 124 − 88 = 36.' } },
              { value: 44, feedback: { vi: 'Đặt tính cẩn thận: 124 − 88 = 36.', en: 'Check subtraction: 124 − 88 = 36.' } }
            ],
            wrongFeedback: { vi: 'Lấy 124 trừ 88.', en: 'Subtract 88 from 124.' },
            explain: { vi: '124 − 88 = 36 (lần/phút).', en: '124 − 88 = 36 bpm.' } }
        ],
        mission: {
          vi: 'Cùng bố mẹ đặt 2 ngón tay lên cổ tay đếm mạch 15 giây lúc ngồi yên rồi nhân 4. Nếu thấy khoẻ, đi bộ nhanh tại chỗ 1 phút rồi đếm lại và ghi vào bảng (mệt thì nghỉ ngay).',
          en: 'With a parent, count your wrist pulse for 15 seconds at rest and multiply by 4. If feeling well, march lightly in place for 1 minute, count again, and record both in a table (rest if tired).'
        }
      },

      review: {
        cards: [
          { id: 's3pc-r1', front: { vi: 'Đếm mạch trong 15 giây xong phải làm gì để ra nhịp tim 1 phút?', en: 'After counting beats for 15 seconds, what do you do to get bpm?' },
            back: { vi: 'Nhân số nhịp đếm được với 4 (vì 60 giây = 15 giây × 4).', en: 'Multiply the count by 4 (since 60 s = 15 s × 4).' } },
          { id: 's3pc-r2', front: { vi: 'Vì sao sau khi chạy nhẹ tim lại đập nhanh hơn?', en: 'Why does the heart beat faster after light jogging?' },
            back: { vi: 'Vì cơ bắp cần thêm ô-xi nên tim bơm máu nhanh hơn (bình thường).', en: 'Active muscles need more oxygen, so the heart pumps faster (normal).' } },
          { id: 's3pc-r3', front: { vi: 'Nhịp tim nghỉ của trẻ 8–9 tuổi thường trong khoảng nào?', en: 'What is a typical resting heart-rate range for ages 8–9?' },
            back: { vi: 'Khoảng 70 đến 110 lần/phút.', en: 'About 70 to 110 beats per minute.' } },
          { id: 's3pc-r4', front: { vi: 'Khi đọc bảng nhịp tim, cần chú ý điều gì?', en: 'What should you check when reading a pulse table?' },
            back: { vi: 'Đọc đúng tên hàng (bạn nào) và đúng tên cột (Nghỉ hay Sau chạy).', en: 'Match the right row (pupil) and column (Rest or After jog).' } },
          { id: 's3pc-r5', front: { vi: 'Nếu đang chạy nhẹ mà thấy mệt, khó thở thì làm gì?', en: 'What should you do if you feel tired or short of breath while jogging?' },
            back: { vi: 'Dừng lại ngồi nghỉ ngay và báo thầy cô hoặc bố mẹ.', en: 'Stop, rest right away, and tell your teacher or parent.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
