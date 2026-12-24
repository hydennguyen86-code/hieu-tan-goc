/* b8-blood-donation — Hiến một túi máu, cơ thể bù lại ra sao? (Vòng 3 — vòng cuối)
 * Liên môn: KHTN 8 (Tuần hoàn máu & cân bằng nội môi — KNTT) × Toán 8 (Tỉ số, phần trăm, lịch 12 tuần = 84 ngày).
 * Nguồn tham khảo:
 *   - Thông tư 26/2013/TT-BYT (Bộ Y tế, 16/09/2013, còn hiệu lực): Điều 4 Khoản 1 & Khoản 2 điểm a (tối đa 9 mL/kg, <= 500 mL),
 *     Điều 6 (12 tuần cho máu toàn phần; 2 tuần cho gạn tách tiểu cầu/huyết tương).
 *     Điều 4 đọc lại 24/12/2026: đủ 18 đến 60 tuổi; nữ từ 42 kg, nam từ 45 kg; từ 42 đến dưới 45 kg không quá 250 mL mỗi lần; gạn tách từ 50 kg.
 *     https://kcb.vn/quy-trinh/thong-tu-so-26-2013-tt-byt-ngay-16-09-2013-huong-dan-hoat-do.html ;
 *     danh sách bãi bỏ của Thông tư 48/2026/TT-BYT không có thông tư này (https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/11/48-byt.signed.pdf, đọc 24/12/2026).
 *   - Viện Huyết học – Truyền máu TW (đọc 24/12/2026): https://vienhuyethoc.vn/luu-y-truoc-va-sau-hien-mau/ (nghỉ tại chỗ ít nhất 15 phút, tránh việc nặng 48 giờ),
 *     https://vienhuyethoc.vn/co-can-nhin-an-truoc-hien-mau/ (không cần nhịn ăn).
 *   - WHO — Blood Donor Selection: Guidelines on Assessing Donor Suitability for Blood Donation (Geneva, 2012).
 *   - SGK KHTN 8 & Toán 8 (Kết nối tri thức với cuộc sống).
 * Luật 52 (Vòng 3): bỏ lộ a3 (keyPoint 2, summaryMap), a1 (callout), w1 (figWhyVolume, hook.reveal).
 * Luật 72 (Vòng 3): bỏ "(nhầm với …)" ở a2; cân bằng độ dài mọi phương án.
 * Luật 73 & 77: toàn bộ SVG (hook, why, connect, summary, keyPoints) dùng viewBox 400, chữ hai thứ tiếng size 22–23 (EN 18), chữ dùng chung >= 21, không tràn ô.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', GREY = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#a16207', VIOLET = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  /* Bộ vẽ chung của bài: S = KL.svg, nền thẻ 400 px, chữ hai thứ tiếng cỡ 23 (EN 18), chữ dùng chung >= 21 */
  var S = KL.svg;
  function txt(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill, anchor: anchor }); }
  function pathOf(d, fill, stroke, w, more) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (more ? ' ' + more : '') + '/>'; }
  function lineOf(x1, y1, x2, y2, stroke, w, more) { return pathOf('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, 'none', stroke, w, more); }
  function box(x, y, w, h, fill, stroke, r, k, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + k + '"' + (more ? ' ' + more : '') + '/>'; }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '"/>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  /* Mở bài: hai bình cùng cỡ, đúng tỉ lệ 4 200 mL cao 168 px, 350 mL cao 14 px */
  function jar(x, level) { return box(x - 55, 34, 110, 176, '#ffffff', '#64748b', 10, 3) + box(x - 52, 207 - level, 104, level, RED, null, 4, 0, 'class="blood"'); }
  var figHook = S.card(jar(100, 168) + jar(300, 14) + txt(200, 132, '?', '?', VIOLET, 'middle', 40)
    + txt(100, 238, '4 200 mL', '4,200 mL', RED) + txt(300, 238, '350 mL', '350 mL', RED), 276);

  function bag(x, y, k) {
    return at(x, y, k, pathOf('M-10,-44 L-10,-58 M10,-44 L10,-58', 'none', '#94a3b8', 4) + box(-32, -46, 64, 84, '#fff1f2', '#7f1d1d', 12, 3) + box(-29, -19, 58, 54, RED, null, 8, 0) + lineOf(0, 38, 0, 54, RED, 5));
  }
  function adult(x, y, k, coat) {
    return at(x, y, k, dot(0, -46, 14, '#fcd9b6', '#9a3412', 2) + pathOf('M-20,20 L-20,-14 C-20,-30 20,-30 20,-14 L20,20 Z', coat, GREY, 2) + pathOf('M-9,22 L-9,54 M9,22 L9,54', 'none', GREY, 12));
  }
  /* Chuỗi 1: cân nặng, lượng máu, cỡ túi */
  var figBody = S.card(adult(70, 84, 0.95, '#93c5fd') + S.arrow(112, 84, 150, 84, GREY, 4) + box(162, 34, 62, 104, '#ffffff', '#64748b', 10, 3) + box(165, 57, 56, 78, RED, null, 6, 0)
    + S.arrow(240, 84, 276, 84, GREY, 4) + bag(330, 84, 0.85)
    + txt(70, 166, 'Cân nặng', 'Weight', BLUE) + txt(193, 166, 'Máu', 'Blood', RED) + txt(330, 166, 'Cỡ túi', 'Bag size', RED) + txt(200, 228, '≈ 70 mL/kg', '≈ 70 mL/kg', RED), 248);

  /* Chuỗi 2: hai cặp ống, trước và sau khi bù (hình minh hoạ, không ghi số %) */
  function tube(x, level, fill) { return box(x - 21, 58, 42, 112, '#ffffff', '#64748b', 18, 3) + box(x - 18, 167 - level, 36, level, fill, null, 15, 0); }
  var figTubes = S.card(tube(70, 72, '#fbbf24') + S.arrow(100, 114, 124, 114, GREY, 4) + tube(154, 100, '#fbbf24') + tube(258, 72, '#dc2626') + S.arrow(288, 114, 312, 114, GREY, 4) + tube(342, 100, '#dc2626')
    + txt(112, 28, 'Huyết tương', 'Plasma', AMBER) + txt(300, 28, 'Hồng cầu', 'Red cells', RED) + txt(112, 200, '≈ 1–2 ngày', '≈ 1–2 days', INK) + txt(300, 200, '≈ 4–8 tuần', '≈ 4–8 weeks', INK), 238);

  /* Câu p3: máy gạn tách giữ tiểu cầu, trả phần còn lại */
  var figMachine = S.card(adult(74, 94, 1.05, '#93c5fd') + box(170, 48, 92, 104, '#e2e8f0', GREY, 12, 3) + dot(216, 100, 30, '#ffffff', GREY, 3) + pathOf('M216,100 L216,74 C232,74 246,92 238,114 Z', '#dc2626') + dot(216, 100, 6, GREY)
    + S.arrow(108, 74, 166, 74, '#dc2626', 6) + S.arrow(166, 130, 108, 130, '#dc2626', 6) + S.arrow(266, 100, 300, 100, '#ca8a04', 5) + box(306, 62, 70, 84, '#fef9c3', AMBER, 12, 3)
    + [[324, 92], [342, 80], [358, 98], [328, 116], [346, 124], [360, 118]].map(function (p) { return dot(p[0], p[1], 5, '#eab308', '#854d0e', 1.5); }).join('')
    + txt(74, 186, 'Người hiến', 'Donor', BLUE) + txt(207, 186, 'Máy tách', 'Machine', GREY) + txt(340, 186, 'Tiểu cầu', 'Platelets', AMBER)
    + txt(136, 26, 'Lấy ra', 'Out', RED) + txt(200, 246, 'Phần còn lại trở về', 'The rest goes back', RED), 282);

  /* Tóm tắt: bốn bước của một lần hiến */
  var figSummaryMap = S.card(txt(200, 28, 'Một lần hiến máu', 'One blood donation', INK)
    + adult(48, 100, 0.58, '#ffffff') + pathOf('M44,94 L52,94 M48,90 L48,98', 'none', RED, 3) + txt(92, 100, 'Bác sĩ khám sàng lọc', 'A doctor checks first', BLUE, 'start', 22)
    + bag(48, 184, 0.55) + txt(92, 176, 'Lấy máu, xét nghiệm', 'Donate, then test', RED, 'start', 22)
    + pathOf('M32,234 L64,234 L60,270 L36,270 Z', '#e0f2fe', BLUE, 2.5) + pathOf('M35,246 L62,246 L59,268 L37,268 Z', '#38bdf8') + txt(92, 250, 'Nghỉ, uống nước', 'Rest and drink', GREEN, 'start', 22)
    + box(26, 296, 44, 42, '#ffffff', GREY, 5, 3) + box(26, 296, 44, 12, '#dc2626', null, 5, 0) + txt(48, 330, '12', '12', INK, 'middle', 21) + txt(92, 316, 'Chờ ít nhất 12 tuần', 'Wait 12 weeks or more', INK, 'start', 22), 354);

  /* Ý chính 2: khiên có dấu cộng */
  var figShield = '<svg viewBox="0 0 400 112" xmlns="http://www.w3.org/2000/svg">' + box(8, 8, 384, 96, '#fee2e2', '#dc2626', 16, 2.5)
    + pathOf('M46,26 L66,34 L62,64 C60,74 52,82 46,86 C40,82 32,74 30,64 L26,34 Z', '#ffffff', '#dc2626', 2.5) + pathOf('M46,44 L46,62 M37,53 L55,53', 'none', '#dc2626', 6)
    + txt(230, 54, 'Sàng lọc máu chặt chẽ', 'Screen donated blood', INK) + '</svg>';

  KL.registerLesson({
    id: 'b8-blood-donation',
    version: 4,
    minutes: 30,
    summary: q(
      'Khi bố hoặc mẹ đi hiến một túi máu 350 mL, lượng máu ấy chiếm bao nhiêu phần cơ thể, được xử lý giúp bệnh nhân nào và cơ thể bù lại trong bao lâu?',
      'When a parent donates a 350 mL bag of blood, what fraction of their blood is it, how is it processed for patients, and how fast does the body refill it?'
    ),
    terms: [
      { vi: 'máu toàn phần', en: 'whole blood', note: q('máu lấy từ tĩnh mạch còn đủ cả huyết tương và các tế bào máu trước khi xử lý', 'blood drawn from a vein containing both plasma and all blood cells prior to processing') },
      { vi: 'ly tâm tách thành phần', en: 'component centrifugation', note: q('kỹ thuật quay ống chất lỏng thật nhanh trong phòng xét nghiệm', 'spinning a tube of liquid very fast in a lab') },
      { vi: 'cân bằng nội môi', en: 'homeostasis', note: q('khả năng duy trì ổn định thể tích và thành phần môi trường trong của cơ thể', 'the body’s ability to maintain stable internal fluid volume and composition') },
      { vi: 'gạn tách tiểu cầu / huyết tương', en: 'platelet / plasma apheresis', note: q('kỹ thuật dùng máy lọc chuyên dụng thu nhận riêng một thành phần máu cụ thể từ người hiến', 'using a specialized separator to collect one specific blood component from a donor') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Lưu ý trước và sau hiến máu — Viện Huyết học - Truyền máu TW', 'Before and after giving blood — National Institute of Hematology and Blood Transfusion (Vietnamese)'), url: 'https://www.youtube.com/watch?v=69Um6JUlwj8' },
      { kind: 'video', lang: 'vi', source: 'YouTube', verified: '2026-12-19', title: q('Lợi ích của việc hiến máu — Bệnh viện đa khoa tỉnh Phú Thọ', 'Why giving blood helps — Phu Tho General Hospital (Vietnamese)'), url: 'https://www.youtube.com/watch?v=bhPM03WkuFg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('What happens to your body after donating blood? (tiếng Anh)', 'What happens to your body after donating blood? (English)'), url: search('what happens to your body after donating blood red blood cells plasma') }
    ],
    steps: {
      hook: {
        scenario: q('Cuối tuần, bố đi hiến một túi máu 350 mL. Bố nặng 60 kg, trong người có khoảng 4 200 mL máu.', 'At the weekend, Dad gives one 350 mL bag of blood. He weighs 60 kg and has about 4,200 mL of blood.'),
        figure: {
          svg: figHook,
          alt: q('Hai bình cùng cỡ: một bình đựng 4 200 mL máu, một bình đựng 350 mL.', 'Two jars of the same size: one holds 4,200 mL of blood, the other 350 mL.')
        },
        prompt: q('350 mL chiếm khoảng mấy phần tổng lượng máu 4 200 mL của bố?', 'About what fraction of Dad’s 4,200 mL total blood is 350 mL?'),
        options: [
          { text: q('Khoảng 1/5 tổng lượng máu trong cơ thể bố lúc hiến.', 'About 1/5 of Dad’s total blood volume at donation.') },
          { text: q('Khoảng 1/8 tổng lượng máu trong cơ thể bố lúc hiến.', 'About 1/8 of Dad’s total blood volume at donation.') },
          { text: q('Khoảng 1/12 tổng lượng máu trong cơ thể bố lúc hiến.', 'About 1/12 of Dad’s total blood volume at donation.') },
          { text: q('Khoảng 1/20 tổng lượng máu trong cơ thể bố lúc hiến.', 'About 1/20 of Dad’s total blood volume at donation.') }
        ],
        answer: 2,
        reveal: q(
          '4 200 : 350 = 12 nên một túi 350 mL bằng khoảng 1/12 tổng lượng máu của người trưởng thành nặng 60 kg.',
          '4,200 ÷ 350 = 12, so one 350 mL bag is about 1/12 of a 60 kg adult’s total blood.'
        )
      },
      explore: {
        intro: q('Bố hiến máu toàn phần ngày 5/1. Cơ thể bù lại phần nào trước, và sớm nhất ngày nào bố được hiến lại? (Năm thường: tháng 1 có 31 ngày, tháng 2 có 28 ngày, tháng 3 có 31 ngày.)', 'Dad gave whole blood on Jan 5. Which part comes back first, and what is the earliest day he can give again? (Common year: January 31 days, February 28, March 31.)'),
        widget: 'b8-blood-donation/recovery-tracker',
        tasks: [
          { id: 'compare-speeds', auto: true, text: q('Dự đoán thành phần nào bù nhanh hơn, rồi chọn một ngày trong 4 tuần đầu để so sánh hai ống.', 'Predict which part refills faster, then choose a day in the first 4 weeks to compare the two tubes.') },
          { id: 'confirm-eligible', auto: true, text: q('Đếm đủ 84 ngày (12 tuần) từ ngày hiến ghi trên hình, chọn ngày sớm nhất được hiến lại rồi xác nhận. Nếu sai, bấm “Tính lại” để nhận ngày hiến khác.', 'Count 84 days (12 weeks) from the donation date in the picture, choose the earliest day to give again and confirm. If wrong, press “Try again” for a different donation date.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thể tích máu theo cân nặng và hai tốc độ hồi phục', 'Blood volume by weight and two recovery speeds'),
            items: [
              {
                svg: figBody,
                alt: q('Người lớn, lượng máu trong cơ thể và túi máu; khoảng 70 mL cho mỗi kg.', 'An adult, the blood in the body and a blood bag; about 70 mL per kg.'),
                text: q('Người trưởng thành có khoảng 70 mL máu/kg; cỡ túi chọn theo cân nặng.', 'Adults hold about 70 mL/kg; bag size scales with body weight.')
              },
              {
                svg: figTubes,
                alt: q('Ống huyết tương đầy lại sau khoảng 1–2 ngày, ống hồng cầu sau khoảng 4–8 tuần.', 'The plasma tube refills in about 1–2 days, the red cell tube in about 4–8 weeks.'),
                text: q('Huyết tương chủ yếu là nước bù nhanh; hồng cầu do tuỷ xương tạo dần.', 'Plasma is mostly water and refills fast; marrow rebuilds red cells slowly.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q('Hiến máu là tự nguyện, dành cho người 18–60 tuổi đủ sức khoẻ; bác sĩ khám rồi quyết định. Mỗi lần tối đa 9 mL/kg, không quá 500 mL; người từ 42 đến dưới 45 kg tối đa 250 mL (Thông tư 26/2013/TT-BYT).', 'Giving blood is voluntary, for healthy people aged 18–60; a doctor checks and decides. Each time: at most 9 mL/kg and 500 mL; from 42 to under 45 kg, at most 250 mL (Circular 26/2013/TT-BYT).')
          },
          {
            type: 'check',
            question: {
              id: 'b8bd-w1',
              type: 'mcq',
              prompt: q('Vừa hiến 350 mL máu, mạch máu thiếu một phần dịch. Trong vài giờ đầu, phần nước bù vào mạch chủ yếu từ đâu tới?', 'Just after giving 350 mL of blood, the vessels are short of fluid. In the first few hours, where does most of the refilling water come from?'),
              options: [
                { text: q('Từ dịch nằm giữa các tế bào', 'From fluid between the cells'), correct: true, feedback: q('Nước mô quanh tế bào thấm vào mao mạch. Uống thêm nước giúp cơ thể bù lại phần nước mô ấy.', 'Tissue fluid around cells seeps into the capillaries. Drinking more helps the body replace that fluid.') },
                { text: q('Từ tuỷ của các xương lớn', 'From the marrow of big bones'), feedback: q('Tuỷ xương tạo tế bào máu và cần nhiều tuần. Nó không phải kho nước.', 'Marrow makes blood cells, which takes weeks. It is not a store of water.') },
                { text: q('Từ máu dự trữ ở trong tim', 'From blood stored in the heart'), feedback: q('Tim chỉ bơm máu, không có ngăn dự trữ.', 'The heart only pumps blood. It has no storage chamber.') },
                { text: q('Từ nước tiểu ở bóng đái', 'From urine kept in the bladder'), feedback: q('Nước tiểu đã vào bóng đái thì thải ra ngoài, không quay lại máu.', 'Urine in the bladder leaves the body. It does not return to blood.') }
              ],
              explain: q('Phần nước của máu trở lại trong khoảng một, hai ngày. Vì vậy người hiến được dặn ngồi nghỉ và uống nhiều nước.', 'The watery part of blood is back within a day or two. That is why donors are told to rest and drink plenty.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap,
          alt: q('Bốn bước: khám, lấy máu và xét nghiệm, nghỉ và uống nước, chờ ít nhất 12 tuần.', 'Four steps: check-up, donation and tests, rest and drink, wait at least 12 weeks.')
        },
        keyPoints: [
          {
            svg: figBody,
            alt: q('Người lớn, lượng máu trong cơ thể và túi máu; khoảng 70 mL cho mỗi kg.', 'An adult, the blood in the body and a blood bag; about 70 mL per kg.'),
            text: q('Mức hiến tính theo cân nặng, tối đa 9 mL/kg.', 'Donation scales with weight, max 9 mL/kg.')
          },
          {
            svg: figShield,
            alt: q('Khiên y tế: túi máu được kiểm tra an toàn kỹ lưỡng trước khi truyền.', 'Medical shield: donated blood is carefully screened before patient use.'),
            text: q('Mỗi túi máu được kiểm tra an toàn trước khi dùng.', 'Every bag is screened safely before transfusion.')
          },
          {
            svg: figTubes,
            alt: q('Ống huyết tương đầy lại sau khoảng 1–2 ngày, ống hồng cầu sau khoảng 4–8 tuần.', 'The plasma tube refills in about 1–2 days, the red cell tube in about 4–8 weeks.'),
            text: q('Cần chờ đủ thời gian trước lần hiến sau.', 'Wait long enough before the next donation.')
          }
        ],
        links: [
          {
            lesson: 'b8-circulation',
            note: q('Ôn lại bài Máu và hệ tuần hoàn về vai trò hồng cầu vận chuyển oxygen và tiểu cầu đông máu.', 'Review Blood and Circulation on red cells carrying oxygen and platelets clotting.')
          },
          {
            lesson: 'b8-homeostasis',
            note: q('Ôn lại bài Điều hoà môi trường trong về duy trì thể tích và áp suất thẩm thấu dịch nội môi.', 'Review Homeostasis on balancing internal fluid volume and osmotic pressure.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bd-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Người trưởng thành có khoảng 70 mL máu cho mỗi kg cân nặng. Một người lớn nặng 50 kg có khoảng bao nhiêu mL máu?', 'Adults have about 70 mL of blood for each kg of body weight. About how many mL of blood does a 50 kg adult have?'),
            answer: 3500,
            tolerance: 0,
            unit: q('mL', 'mL'),
            wrongFeedback: q('Nhân cân nặng với ước lượng 70 mL/kg để ra tổng thể tích máu tính theo mL.', 'Multiply body weight by the 70 mL/kg estimate to find total blood volume in mL.'),
            explain: q('50 × 70 = 3 500 mL, tức khoảng 3,5 lít. Đây là ước lượng, mỗi người có thể khác một chút.', '50 × 70 = 3,500 mL, or about 3.5 litres. This is an estimate and varies a little from person to person.')
          },
          {
            id: 'b8bd-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Người vừa hiến máu được dặn ăn đủ thịt, cá, đậu, rau xanh giàu chất sắt trong nhiều tuần. Vì sao một bữa chưa đủ?', 'Donors are told to eat iron-rich meat, fish, beans and greens for many weeks. Why is one meal not enough?'),
            options: [
              { text: q('Tuỷ xương cần sắt suốt thời gian tạo lại hồng cầu', 'Marrow needs iron all the while it rebuilds red cells'), correct: true, feedback: q('Sắt có trong hemoglobin của hồng cầu. Tạo lại đủ hồng cầu thường mất khoảng 4–8 tuần.', 'Iron is part of the haemoglobin in red cells. Rebuilding enough of them usually takes about 4–8 weeks.') },
              { text: q('Huyết tương chỉ quay lại mạch khi có đủ chất sắt', 'Plasma only returns to the vessels once iron is there'), feedback: q('Huyết tương phần lớn là nước nên trở lại trong khoảng 1–2 ngày, không phải chờ sắt.', 'Plasma is mostly water and is back in about 1–2 days, without waiting for iron.') },
              { text: q('Sắt giữ cho vết kim tiêm khép lại suốt mấy tuần', 'Iron keeps the needle mark closed for all those weeks'), feedback: q('Vết kim khép lại sớm nhờ tiểu cầu và quá trình đông máu, không phải nhờ ăn sắt nhiều tuần.', 'The needle mark closes early thanks to platelets and clotting, not to weeks of iron.') },
              { text: q('Ruột chỉ hấp thụ được chất sắt mỗi tuần đúng một lần', 'The gut can only take in iron exactly once every week'), feedback: q('Ruột hấp thụ sắt ở mỗi bữa, mỗi lần một ít.', 'The gut takes in a little iron at every meal.') }
            ],
            explain: q('Nước bù nhanh, tế bào bù chậm. Ăn đủ chất là cách chính; chỉ uống viên sắt khi bác sĩ dặn.', 'Water comes back fast and cells slowly. Eating well is the main way; take iron tablets only if a doctor says so.')
          },
          {
            id: 'b8bd-p3',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figMachine, alt: q('Máu đi từ tay người hiến vào máy; tiểu cầu được giữ lại, phần còn lại trở về.', 'Blood flows from the donor to a machine; platelets are kept and the rest goes back.') },
            prompt: q('Khi hiến tiểu cầu, máy giữ lại tiểu cầu và trả phần còn lại về người hiến. Vì sao chỉ cần nghỉ 2 tuần, còn hiến máu toàn phần phải 12 tuần?', 'In a platelet donation, a machine keeps the platelets and returns the rest to the donor. Why is the wait only 2 weeks, but 12 for whole blood?'),
            options: [
              { text: q('Hồng cầu được trả lại, không phải chờ tạo mới', 'Red cells are returned, so none need rebuilding'), correct: true, feedback: q('Hồng cầu chở oxygen và lâu bù nhất. Ở đây người hiến gần như không mất hồng cầu, còn tiểu cầu thì cơ thể tạo lại nhanh.', 'Red cells carry oxygen and take longest to replace. Here the donor loses almost none, and platelets are made again quickly.') },
              { text: q('Máy truyền thêm máu người khác bù cho người hiến', 'The machine adds another person\'s blood to make up'), feedback: q('Máy chỉ trả lại máu của chính người hiến, không dùng máu người khác.', 'The machine only returns the donor\'s own blood. Nobody else\'s is used.') },
              { text: q('Tiểu cầu không có ích gì nên mất cũng không sao', 'Platelets have no use, so losing them hardly matters'), feedback: q('Tiểu cầu giúp đông máu nên rất cần. Vì thế người hiến vẫn phải chờ đủ 2 tuần.', 'Platelets help blood clot, so they matter. That is why donors still wait 2 weeks.') },
              { text: q('Người bệnh cần gấp nên quy định bớt an toàn hơn', 'Patients need them fast, so the rules are less strict'), feedback: q('Khoảng cách được đặt ra để bảo vệ người hiến, không rút ngắn vì cần gấp.', 'The gap is set to protect donors. It is not cut short because of urgent need.') }
            ],
            explain: q('Khoảng nghỉ tuỳ thuộc thứ gì đã lấy đi và cơ thể mất bao lâu để tạo lại. Bác sĩ khám rồi mới quyết định cho hiến lần sau.', 'The wait depends on what was taken and how long the body needs to remake it. A doctor decides about each new donation.')
          },
          {
            id: 'b8bd-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Sáng đi hiến máu, chú Minh nhịn ăn vì nghĩ: “Bụng đói thì máu sạch hơn.” Lời khuyên nào đúng?', 'On donation morning, Minh skips breakfast, thinking: "On an empty stomach my blood is cleaner." Which advice is right?'),
            options: [
              { text: q('Nên ăn nhẹ, ít dầu mỡ và uống nhiều nước', 'Eat something light and low in fat, and drink a lot'), correct: true, feedback: q('Nhịn đói dễ mệt và choáng khi hiến. Ăn quá nhiều dầu mỡ thì huyết tương bị đục, túi máu có thể không dùng được.', 'Fasting can leave a donor tired and faint. Very fatty food clouds the plasma, and the bag may be unusable.') },
              { text: q('Nên ăn thật no, nhiều đồ chiên để có sức', 'Eat a big meal with plenty of fried food for energy'), feedback: q('Đồ nhiều dầu mỡ làm huyết tương bị đục. Ăn nhẹ là đủ.', 'Fatty food clouds the plasma. A light meal is enough.') },
              { text: q('Nhịn ăn là đúng, và cũng nên nhịn cả uống', 'Fasting is right, and drinking should stop as well'), feedback: q('Chỉ một số xét nghiệm máu cần nhịn ăn. Hiến máu thì không, và cần uống đủ nước.', 'Only some blood tests need fasting. Donating does not, and donors need enough water.') },
              { text: q('Nên uống nhiều cà phê thay cho bữa sáng', 'Drink plenty of coffee in place of breakfast'), feedback: q('Cà phê không thay được bữa ăn nhẹ và nước.', 'Coffee cannot replace a light meal and water.') }
            ],
            explain: q('Trước ngày hiến nên ngủ đủ, ăn nhẹ, uống nhiều nước và không uống rượu bia.', 'Before donating: sleep enough, eat lightly, drink plenty of water and avoid alcohol.')
          },
          {
            id: 'b8bd-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Vừa hiến máu xong, bố định vác mấy bao gạo lên tầng 3. Vì sao nên để hôm khác?', 'Just after donating blood, Dad plans to carry sacks of rice up to the 3rd floor. Why should it wait for another day?'),
            options: [
              { text: q('Bố dễ bị choáng, và chỗ lấy máu dễ bầm tím', 'He may feel faint, and that arm may bruise easily'), correct: true, feedback: q('Lượng máu chưa bù đủ, gắng sức dễ chóng mặt. Dùng tay vừa lấy máu để nâng nặng dễ bị bầm.', 'Blood volume is not back yet, so hard effort can cause dizziness. Lifting with that arm can cause bruising.') },
              { text: q('Vác nặng làm số máu vừa hiến mất tác dụng', 'Heavy lifting spoils the blood he has just given'), feedback: q('Túi máu đã ở ngoài cơ thể, việc bố làm sau đó không ảnh hưởng tới nó.', 'The bag has left his body, so what he does later cannot affect it.') },
              { text: q('Vác nặng làm tim ngừng tạo ra máu mới cho bố', 'Heavy lifting stops his heart making new blood'), feedback: q('Tim bơm máu, còn tế bào máu do tuỷ xương tạo ra.', 'The heart pumps blood. Blood cells are made in bone marrow.') },
              { text: q('Cánh tay vừa lấy máu sẽ yếu hẳn trong 12 tuần', 'The arm used will stay weak for all of 12 weeks'), feedback: q('12 tuần là khoảng cách giữa hai lần hiến máu toàn phần. Sau vài ngày nghỉ ngơi bố sinh hoạt bình thường.', '12 weeks is the gap between whole-blood donations. After a few easy days he is back to normal.') }
            ],
            explain: q('Người hiến nên nghỉ tại chỗ ít nhất 15 phút, uống nước và tránh việc nặng khoảng hai ngày. Nếu thấy choáng, ngồi hoặc nằm xuống ngay và báo nhân viên y tế.', 'Donors should rest there for at least 15 minutes, drink water and avoid heavy work for about two days. If dizzy, sit or lie down at once and tell the staff.')
          },
          {
            id: 'b8bd-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q('Bố hiến máu toàn phần ngày 1/3 và phải chờ ít nhất 84 ngày. Sớm nhất là ngày mấy tháng 5 bố được hiến lại? (Tháng 3 có 31 ngày, tháng 4 có 30 ngày.)', 'Dad gives whole blood on March 1 and must wait at least 84 days. What is the earliest day in May he can donate again? (March has 31 days, April has 30.)'),
            answer: 24,
            tolerance: 0,
            unit: q('tháng 5', 'May'),
            wrongFeedback: q('Đếm đủ 84 ngày từ 1/3: lấy số ngày còn lại của tháng 3 cộng cả tháng 4 rồi tính phần còn thiếu sang tháng 5.', 'Count 84 days from March 1: add the remaining days of March and all of April, then find the remaining days in May.'),
            explain: q('Từ 1/3 tới 31/3 là 30 ngày, thêm 30 ngày của tháng 4 là 60 ngày. Còn 84 − 60 = 24 ngày, nên là ngày 24/5.', 'March 1 to March 31 is 30 days, plus 30 days of April makes 60. That leaves 84 − 60 = 24 days, so May 24.')
          }
        ]
      },
      apply: {
        intro: q('Con dùng điều vừa học vào chuyện thật ở điểm hiến máu và ở nhà.', 'Use what you learned in real situations at a donation point and at home.'),
        questions: [
          {
            id: 'b8bd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('An 14 tuổi, muốn góp sức cho ngày hội hiến máu ở phường. Việc nào hợp với An?', 'An is 14 and wants to help at the local blood donation day. Which job suits An?'),
            options: [
              { text: q('Rót nước, phát bánh cho người vừa hiến xong', 'Pour water and hand snacks to people who just donated'), correct: true, feedback: q('Việc này an toàn và giúp người hiến mau khoẻ. Đủ 18 tuổi, An có thể tự nguyện đăng ký và bác sĩ sẽ khám.', 'This is safe and helps donors recover. At 18, An may choose to sign up and a doctor will check first.') },
              { text: q('Đăng ký hiến một túi nhỏ, vì An nặng tới 52 kg', 'Sign up to give a small bag, as An weighs 52 kg'), feedback: q('Đủ cân vẫn chưa đủ. Người dưới 18 tuổi không hiến máu, dù chỉ một túi nhỏ.', 'Weight alone is not enough. Nobody under 18 donates, not even a small bag.') },
              { text: q('Dọn giúp bông băng và ống kim đã dùng cho cô y tá', 'Clear away used needles and swabs to help the nurse'), feedback: q('Kim và bông dính máu có thể truyền bệnh. Chỉ nhân viên y tế có găng tay và thùng riêng mới thu dọn.', 'Used needles and bloody swabs can pass on disease. Only staff with gloves and special bins clear them.') },
              { text: q('Nài một người đang ốm cố hiến cho đủ số túi máu', 'Beg somebody who is ill to give blood to reach a target'), feedback: q('Hiến máu là tự nguyện và chỉ dành cho người đang khoẻ. Không ai được ép.', 'Donating is a free choice and only for healthy people. Nobody should be pushed.') }
            ],
            explain: q('Con không tự lấy máu và không chạm vào máu của người khác. Gặp người chảy máu, con gọi người lớn; người giúp cần đeo găng.', 'Never draw blood yourself and never touch anyone else\'s blood. If someone is bleeding, call an adult; whoever helps needs gloves.')
          },
          {
            id: 'b8bd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cô Lan có khoảng 3 500 mL máu, chú Hùng khoảng 4 900 mL. Hai người cùng hiến 350 mL. So sánh nào đúng?', 'Lan has about 3,500 mL of blood and Hung about 4,900 mL. Both give 350 mL. Which comparison is right?'),
            options: [
              { text: q('Cô Lan cho đi phần lớn hơn: khoảng 10% so với 7%', 'Lan gives a larger share: about 10% against 7%'), correct: true, feedback: q('350/3 500 = 10%, còn 350/4 900 ≈ 7,1%. Vì vậy mức tối đa tính theo cân nặng.', '350/3,500 = 10%, while 350/4,900 ≈ 7.1%. That is why the limit depends on body weight.') },
              { text: q('Hai người cho đi phần bằng nhau, vì cùng một cỡ túi', 'Both give an equal share, as the bags are the same'), feedback: q('Cùng 350 mL nhưng tổng lượng máu khác nhau, nên phần cho đi cũng khác nhau.', 'Both give 350 mL, but their totals differ, so the shares differ too.') },
              { text: q('Chú Hùng cho đi phần lớn hơn, vì chú nhiều máu hơn', 'Hung gives a larger share, as he has more blood'), feedback: q('Ngược lại: tổng càng lớn thì 350 mL càng là phần nhỏ.', 'The other way round: the larger the total, the smaller the share 350 mL makes.') },
              { text: q('Cô Lan cho đi khoảng 7%, còn chú Hùng khoảng 10%', 'Lan gives about 7%, and Hung gives about 10%'), feedback: q('Con gán ngược hai người rồi. Hãy lấy 350 chia cho tổng lượng máu của từng người.', 'The two are swapped. Divide 350 by each person\'s own total.') }
            ],
            explain: q('Muốn biết cho đi nhiều hay ít thì phải so với tổng lượng máu của từng người, không chỉ nhìn số mL.', 'To judge how much someone gives, compare with their own total, not just the number of mL.')
          },
          {
            id: 'b8bd-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Có bạn nói: “Một túi máu 350 mL chỉ giúp được đúng một người bệnh.” Câu nào sửa lại đúng nhất?', 'A friend says: "One 350 mL bag of blood can only ever help one patient." Which correction is best?'),
            options: [
              { text: q('Tách máu thành các thành phần, mỗi người bệnh nhận thứ mình cần', 'Blood is split into components, and each patient gets what they need'), correct: true, feedback: q('Người thiếu máu cần hồng cầu, người khó cầm máu có thể cần tiểu cầu. Một túi có thể giúp tới ba người.', 'Someone short of red cells needs those; someone who bleeds easily may need platelets. One bag can help up to three people.') },
              { text: q('Chia túi thành nhiều phần nhỏ, truyền cho ai cũng được như nhau', 'Blood is shared out in small portions that suit any patient equally'), feedback: q('Máu phải được xét nghiệm và chọn cho hợp với từng người bệnh, không truyền cho ai cũng được.', 'Blood must be tested and matched to each patient. It cannot be given to just anyone.') },
              { text: q('Bạn nói đúng, vì máu đã ra khỏi cơ thể thì không tách ra được', 'The friend is right, as blood outside the body cannot be separated'), feedback: q('Các thành phần máu nặng nhẹ khác nhau nên quay ly tâm là tách được.', 'Blood components differ in density, so spinning the bag separates them.') },
              { text: q('Chỉ hồng cầu trong túi mới dùng được, các phần kia không có ích', 'Only the red cells in a bag are useful and the other parts are not'), feedback: q('Tiểu cầu giúp cầm máu, huyết tương chứa các protein cần cho đông máu. Cả ba đều được dùng.', 'Platelets help stop bleeding and plasma holds clotting proteins. All three are used.') }
            ],
            explain: q('Nhờ tách thành phần, một người hiến có thể giúp nhiều người bệnh khác nhau.', 'Thanks to separation, one donor can help several different patients.')
          },
          {
            id: 'b8bd-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Cô Hoa nặng 46 kg, bác sĩ đã khám và cho hiến. Quy định: tối đa 9 mL cho mỗi kg, không quá 500 mL. Vì sao cô không nhận túi 450 mL?', 'Hoa weighs 46 kg and a doctor has cleared her to donate. The rule: at most 9 mL per kg, never over 500 mL. Why is the 450 mL bag not for her?'),
            options: [
              { text: q('Vì 450 mL vượt mức tối đa của riêng cô là 414 mL', '450 mL is over her personal limit, which is 414 mL'), correct: true, feedback: q('46 × 9 = 414. Bác sĩ sẽ chọn túi nhỏ hơn, như 250 mL hoặc 350 mL.', '46 × 9 = 414. The doctor will choose a smaller bag, such as 250 mL or 350 mL.') },
              { text: q('Vì người dưới 50 kg thì không được phép hiến máu', 'People who weigh under 50 kg may not donate at all'), feedback: q('Nữ từ 42 kg, nam từ 45 kg đã có thể được xét hiến máu toàn phần. Mốc 50 kg dành cho hiến thành phần máu bằng máy.', 'Women from 42 kg and men from 45 kg may be considered for whole blood. The 50 kg mark is for donating by machine.') },
              { text: q('Vì phụ nữ chỉ được hiến nhiều nhất 250 mL mỗi lần', 'Women may give no more than 250 mL at any one time'), feedback: q('Mức 250 mL dành cho người nặng từ 42 đến dưới 45 kg, không phải cho mọi phụ nữ.', 'The 250 mL limit is for people from 42 to under 45 kg, not for all women.') },
              { text: q('Vì 450 mL đã vượt mức chung cho mọi người lớn', '450 mL is over the limit that applies to every adult'), feedback: q('Mức chung là 500 mL, nên 450 mL chưa vượt. Người từ 50 kg có thể hiến 450 mL nếu bác sĩ đồng ý.', 'The general limit is 500 mL, so 450 mL is under it. People from 50 kg may give 450 mL if a doctor agrees.') }
            ],
            explain: q('Hai giới hạn cùng áp dụng: theo cân nặng của từng người và mức chung 500 mL. Bác sĩ khám sàng lọc là người quyết định cuối cùng.', 'Two limits apply together: one by body weight and the general 500 mL. The screening doctor makes the final decision.')
          }
        ],
        mission: q('Hỏi một người lớn trong nhà đã từng hiến máu: trước và sau khi hiến, họ ăn uống, nghỉ ngơi thế nào? Ghi lại 3 điều. Nhà chưa ai hiến thì xem video Lưu ý trước và sau hiến máu cùng người lớn. Nhớ nhé: con không lấy máu, không chạm vào máu người khác. Thấy ai chảy máu thì gọi người lớn; người giúp phải đeo găng.', 'Ask an adult at home who has given blood: how did they eat, drink and rest before and after? Write down 3 things. If nobody has, watch the video on what to do before and after with an adult. Remember: never draw blood or touch another person’s blood. If someone is bleeding, call an adult; helpers wear gloves.')
      },
      review: {
        cards: [
          { id: 'b8bd-r1', front: q('Theo Điều 4.2a Thông tư 26/2013/TT-BYT, mỗi lần hiến máu toàn phần tối đa bao nhiêu mL?', 'Under Circular 26/2013/TT-BYT Art. 4.2a, what is the maximum whole-blood donation volume?'), back: q('Tối đa 9 mL cho mỗi kg và không quá 500 mL (46 kg: tối đa 414 mL). Từ 42 đến dưới 45 kg: tối đa 250 mL. Dưới 18 tuổi không hiến; bác sĩ quyết định.', 'At most 9 mL per kg and never over 500 mL (46 kg: at most 414 mL). From 42 to under 45 kg: at most 250 mL. Under-18s cannot donate; a doctor decides.') },
          { id: 'b8bd-r2', front: q('Sau khi hiến máu toàn phần, huyết tương và hồng cầu hồi phục nhanh chậm khác nhau ra sao?', 'After whole-blood donation, how do plasma and red blood cell recovery speeds differ?'), back: q('Huyết tương bù lại rất nhanh trong khoảng 1–2 ngày; hồng cầu cần 4–8 tuần để tuỷ xương tái tạo.', 'Plasma refills in ~1–2 days; red blood cells take 4–8 weeks for bone marrow to rebuild.') },
          { id: 'b8bd-r3', front: q('Theo Điều 6 Thông tư 26/2013/TT-BYT, khoảng cách tối thiểu giữa hai lần hiến máu toàn phần và gạn tách tiểu cầu là bao lâu?', 'Under Circular 26/2013/TT-BYT Art. 6, what are the minimum gaps for whole blood vs platelet apheresis?'), back: q('Hiến máu toàn phần: tối thiểu 12 tuần (84 ngày); gạn tách tiểu cầu hoặc huyết tương: tối thiểu 2 tuần.', 'Whole blood: at least 12 weeks (84 days); platelet or plasma apheresis: at least 2 weeks.') },
          { id: 'b8bd-r4', front: q('Một túi máu 350 mL sau khi ly tâm tách thành 3 thành phần nào?', 'What 3 layers appear when a 350 mL blood bag is centrifuged?'), back: q('Hồng cầu lắng ở đáy, tiểu cầu (và bạch cầu) ở lớp mỏng giữa, huyết tương vàng nổi trên cùng — có thể giúp tới ba người bệnh.', 'Red blood cells at the bottom, a thin platelet/WBC layer in the middle, and golden plasma on top — helping up to three patients.') },
          { id: 'b8bd-r5', front: q('Trước và sau khi đi hiến máu, người lớn cần lưu ý ăn uống và nghỉ ngơi thế nào?', 'What food, hydration, and rest tips should adult donors follow before and after donating?'), back: q('Ngủ đủ giấc, ăn nhẹ ít béo và uống đủ nước trước hiến; sau hiến nghỉ ngơi, uống nước, không mang vác nặng; nếu thấy choáng cần ngồi hoặc nằm xuống và báo ngay nhân viên y tế. Thấy ai chảy máu: không chạm tay vào, gọi người lớn.', 'Sleep well, eat a light low-fat meal, and hydrate beforehand; afterward rest, drink water, and avoid heavy lifting; if dizzy, sit or lie down and tell medical staff. If someone is bleeding: do not touch the blood, call an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
