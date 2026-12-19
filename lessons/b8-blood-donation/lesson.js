/* b8-blood-donation — Hiến một túi máu, cơ thể bù lại ra sao? (Vòng 3 — vòng cuối)
 * Liên môn: KHTN 8 (Tuần hoàn máu & cân bằng nội môi — KNTT) × Toán 8 (Tỉ số, phần trăm, lịch 12 tuần = 84 ngày).
 * Nguồn tham khảo:
 *   - Thông tư 26/2013/TT-BYT (Bộ Y tế, 16/09/2013, còn hiệu lực): Điều 4 Khoản 1 & Khoản 2 điểm a (tối đa 9 mL/kg, <= 500 mL),
 *     Điều 6 (12 tuần cho máu toàn phần; 2 tuần cho gạn tách tiểu cầu/huyết tương).
 *   - WHO — Blood Donor Selection: Guidelines on Assessing Donor Suitability for Blood Donation (Geneva, 2012).
 *   - SGK KHTN 8 & Toán 8 (Kết nối tri thức với cuộc sống).
 * Luật 52 (Vòng 3): bỏ lộ a3 (keyPoint 2, summaryMap), a1 (callout), w1 (figWhyVolume, hook.reveal).
 * Luật 72 (Vòng 3): bỏ "(nhầm với …)" ở a2; cân bằng độ dài mọi phương án.
 * Luật 73 & 77: toàn bộ SVG (hook, why, connect, summary, keyPoints) dùng viewBox 400, size 21, không tràn ô (lề >= 16 px).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PAPER = '#f8fafc', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function svgWrap(w, h, body, bg) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="16" fill="' + (bg || PAPER) + '"/>' + body + '</svg>';
  }

  /* Hook (Luật 52 & 77: viewBox 400×254, size 21, answer: 2) */
  function figHook() {
    var s = [
      T(200, 28, 'Bố (60 kg) hiến túi máu 350 mL', 'Dad (60 kg) gives 350 mL blood', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="70" width="172" height="114" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(106, 108, 'Tổng máu', 'Total blood', { size: 21, weight: 800, fill: BLUE }),
      T(106, 150, '≈ 4 200 mL', '≈ 4,200 mL', { size: 21, weight: 800, fill: INK }),
      '<rect x="208" y="70" width="172" height="114" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(294, 108, 'Túi hiến', 'Donated bag', { size: 21, weight: 800, fill: RED }),
      T(294, 150, '350 mL', '350 mL', { size: 21, weight: 800, fill: INK }),
      T(200, 222, 'Chiếm mấy phần tổng lượng máu?', 'What fraction of total blood?', { size: 21, weight: 800, fill: BLUE })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Why 1 (Luật 52 & 77): không lộ "9 mL/kg" ngay trước w1; viewBox 400×254, size 21 */
  function figWhyVolume() {
    var s = [
      T(200, 30, 'Lượng máu theo cân nặng', 'Blood volume by body weight', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="78" width="172" height="96" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>',
      T(106, 118, '60 kg: ~4 200', '60 kg: ~4,200', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="208" y="78" width="172" height="96" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(294, 118, 'Túi: 250–450', 'Bag: 250–450', { size: 21, weight: 800, fill: RED }),
      T(200, 218, 'Khoảng 70 mL cho mỗi kg', 'About 70 mL per kg weight', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Why 2 (Luật 73 & 77, mục 11): rút ngắn để nằm gọn trong ô 344 px (lề >= 16 px) */
  function figWhyRefill() {
    var s = [
      T(200, 30, 'Hai nhịp bù máu sau hiến', 'Two speeds of blood refill', { size: 21, weight: 800, fill: INK }),
      '<rect x="24" y="78" width="352" height="64" rx="12" fill="#fef9c3" stroke="' + AMBER + '" stroke-width="2.5"/>',
      T(200, 106, 'Huyết tương: ~1–2 ngày', 'Plasma: ~1–2 days', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="24" y="160" width="352" height="64" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>',
      T(200, 188, 'Hồng cầu: 4–8 tuần', 'Red cells: 4–8 weeks', { size: 21, weight: 800, fill: RED })
    ];
    return svgWrap(400, 254, s.join(''));
  }

  /* Connect (Luật 77: viewBox 400×286, size 21) */
  function figConnect() {
    var s = [
      T(200, 26, 'Mốc hồi phục & lịch hiến', 'Recovery & wait times', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="62" width="360" height="46" rx="10" fill="#fef9c3" stroke="' + AMBER + '" stroke-width="2"/>',
      T(200, 84, 'Bù huyết tương: ~1–2 ngày', 'Plasma refill: ~1–2 days', { size: 21, weight: 800, fill: AMBER }),
      '<rect x="20" y="118" width="360" height="46" rx="10" fill="#f0fdfa" stroke="' + TEAL + '" stroke-width="2"/>',
      T(200, 140, 'Gạn tách tiểu cầu: 2 tuần', 'Platelet apheresis: 2 weeks', { size: 21, weight: 800, fill: TEAL }),
      '<rect x="20" y="174" width="360" height="46" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 196, 'Tạo hồng cầu: 4–8 tuần', 'Red cell rebuild: 4–8 weeks', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="20" y="230" width="360" height="46" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>',
      T(200, 252, 'Máu toàn phần: 12 tuần', 'Whole blood: 12 weeks', { size: 21, weight: 800, fill: RED })
    ];
    return svgWrap(400, 286, s.join(''));
  }

  /* Summary map (Luật 52 & 77, mục 8): viewBox 400×260, size 21; đổi "Tách lớp" thành "Xử lý máu" để không lộ a3 */
  function figSummaryMap() {
    var s = [
      T(200, 26, 'Hành trình một lần hiến máu', 'Journey of a blood donation', { size: 21, weight: 800, fill: INK }),
      '<rect x="20" y="64" width="360" height="54" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>',
      T(200, 88, '1. Chuẩn bị & sàng lọc', '1. Prepare & screen', { size: 21, weight: 800, fill: BLUE }),
      '<rect x="20" y="130" width="360" height="54" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>',
      T(200, 154, '2. Xử lý & bảo quản máu', '2. Process & store blood', { size: 21, weight: 800, fill: RED }),
      '<rect x="20" y="196" width="360" height="50" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>',
      T(200, 218, '3. Nghỉ ngơi & hồi phục', '3. Rest & recover', { size: 21, weight: 800, fill: GREEN })
    ];
    return svgWrap(400, 260, s.join(''));
  }

  /* Luật 77, 73 & 61 (mục 11): thẻ ý chính riêng của b8 — nhãn ngắn gọn nằm hoàn toàn trong lề >= 16 px */
  function figKpStrip(accent, bg, vi, en) {
    return '<svg viewBox="0 0 400 108" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="8" y="8" width="384" height="92" rx="16" fill="' + bg + '" stroke="' + accent + '" stroke-width="2.5"/>' +
      '<rect x="8" y="8" width="18" height="92" rx="8" fill="' + accent + '"/>' +
      '<polygon points="36,42 50,54 36,66" fill="' + accent + '"/>' +
      T(222, 52, vi, en, { size: 21, weight: 800, fill: INK }) + '</svg>';
  }

  KL.registerLesson({
    id: 'b8-blood-donation',
    version: 3,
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
        scenario: q(
          'Cuối tuần, bố (nặng 60 kg, tổng lượng máu khoảng 4 200 mL) tham gia ngày hội hiến máu và hiến 1 túi máu toàn phần 350 mL. Lượng máu bố vừa hiến chiếm khoảng mấy phần tổng lượng máu trong cơ thể?',
          'On Sunday, Dad (60 kg, total blood about 4,200 mL) donates one 350 mL bag of whole blood. Roughly what fraction of his total blood did he donate?'
        ),
        figure: {
          svg: figHook(),
          alt: q('So sánh tổng lượng máu khoảng 4 200 mL của người 60 kg với một túi máu hiến 350 mL.', 'Comparing ~4,200 mL total blood of a 60 kg adult with one 350 mL donated bag.')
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
          'Chuẩn xác! 4 200 : 350 = 12 nên một túi 350 mL chỉ bằng khoảng 1/12 tổng lượng máu của người nặng 60 kg.',
          'Spot on! 4,200 ÷ 350 = 12, so one 350 mL bag is about 1/12 of a 60 kg adult’s total blood.'
        )
      },
      explore: {
        intro: q(
          'Bố hiến máu toàn phần ngày 5/1 (năm thường: tháng 1 có 31 ngày, tháng 2 có 28 ngày, tháng 3 có 31 ngày). Hãy bấm xem nhịp hồi phục sớm ở tháng 1/tháng 2, rồi tự tính và xác nhận ĐÚNG ngày sớm nhất đủ 84 ngày được hiến lại.',
          'Dad donated whole blood on Jan 5 (common year: Jan 31, Feb 28, Mar 31). Inspect early recovery in Jan/Feb, then calculate and confirm the EXACT earliest date reaching 84 days.'
        ),
        widget: 'b8-blood-donation/recovery-tracker',
        tasks: [
          { id: 'compare-speeds', auto: true, text: q('Bấm chọn một ngày sớm (12/1 hoặc 2/2) để thấy huyết tương đã đầy trong khi hồng cầu đang hồi phục.', 'Click an early date (Jan 12 or Feb 2) to see plasma already full while red cells rebuild.') },
          { id: 'confirm-eligible', auto: true, text: q('Tự tính và chọn đúng ngày SỚM NHẤT đủ 12 tuần (84 ngày) sau 5/1, rồi bấm "Xác nhận ngày sớm nhất".', 'Calculate and select the EXACT earliest date reaching 12 weeks (84 days) after Jan 5, then confirm.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Thể tích máu theo cân nặng và hai tốc độ hồi phục', 'Blood volume by weight and two recovery speeds'),
            items: [
              {
                svg: figWhyVolume(),
                alt: q('Người trưởng thành có khoảng 70 mL máu cho mỗi kg cân nặng; túi hiến thường từ 250 đến 450 mL.', 'Adults hold about 70 mL of blood per kg of body weight; donation bags range from 250 to 450 mL.'),
                text: q('Người lớn có ~70 mL máu/kg; mỗi túi hiến là một phần nhỏ.', 'Adults hold ~70 mL/kg; each donated bag is a small share.')
              },
              {
                svg: figWhyRefill(),
                alt: q('Sau khi hiến máu, huyết tương bù lại trong khoảng 1–2 ngày, còn hồng cầu cần 4–8 tuần.', 'After donating, plasma refills in ~1–2 days while red blood cells take 4–8 weeks.'),
                text: q('Huyết tương bù sau ~1–2 ngày; hồng cầu cần 4–8 tuần.', 'Plasma refills in ~1–2 days; red cells take 4–8 weeks.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'model',
            text: q(
              'Thông tư 26/2013/TT-BYT (Điều 4): Người hiến cần đạt tiêu chuẩn khám sàng lọc; lượng máu toàn phần mỗi lần không quá 9 mL/kg và không quá 500 mL.',
              'Circular 26/2013/TT-BYT (Art. 4): Donors must pass health screening; each whole-blood donation is capped at 9 mL/kg and never over 500 mL.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b8bd-w1',
              type: 'mcq',
              prompt: q('Vì sao một người trưởng thành khỏe mạnh nặng 60 kg hiến 350 mL máu mà vẫn tỉnh táo, không bị sốc mất máu?', 'Why does a healthy 60 kg adult stay alert without going into shock after donating 350 mL of blood?'),
              options: [
                { text: q('Vì 350 mL dưới giới hạn an toàn và cơ thể bù dịch huyết tương rất nhanh.', 'Because 350 mL stays under the safe cap and plasma fluid refills fast.'), correct: true, feedback: q('Chính xác! Với 60 kg, trần 9 mL/kg là 540 mL (tối đa 500 mL); hiến 350 mL nằm gọn trong giới hạn và cân bằng nội môi bù dịch rất nhanh.', 'Correct! For 60 kg, 350 mL sits safely under the 9 mL/kg (500 mL cap) limit and homeostasis quickly restores plasma volume.') },
                { text: q('Vì tủy xương tạo mới xong toàn bộ 350 mL hồng cầu ngay trong 15 phút.', 'Because bone marrow rebuilds all 350 mL of red cells in 15 minutes.'), feedback: q('Hồng cầu cần nhiều tuần để tủy xương tái tạo; sự ổn định ngay lập tức đến từ mức hiến an toàn và bù dịch nhanh.', 'Red blood cells take weeks to rebuild; immediate stability comes from the safe donation cap and rapid fluid compensation.') },
                { text: q('Vì phần máu hiến chỉ rút từ mạch nhỏ dưới da nên không ảnh hưởng tim.', 'Because donated blood comes only from skin vessels away from the heart.'), feedback: q('Máu hiến lấy từ tĩnh mạch cánh tay thuộc vòng tuần hoàn chung; sự an toàn đến từ mức hiến phù hợp cân nặng và cân bằng nội môi.', 'Blood is drawn from an arm vein in main circulation; safety comes from weight-based limits and homeostasis.') },
                { text: q('Vì người nặng 60 kg có tới khoảng 14 lít máu nên 350 mL quá nhỏ bé.', 'Because a 60 kg adult holds about 14 litres of blood, dwarfing 350 mL.'), feedback: q('60 kg × 70 mL/kg ≈ 4 200 mL (4,2 lít), không phải 14 lít; 350 mL là khoảng 1/12 tổng lượng máu.', '60 kg × 70 mL/kg ≈ 4,200 mL (4.2 L), not 14 L; 350 mL is about 1/12 of total blood.') }
              ],
              explain: q('Mức 350 mL nằm gọn trong giới hạn quy định (tối đa 9 mL/kg, không quá 500 mL) và cân bằng nội môi bù dịch huyết tương rất nhanh.', '350 mL sits well inside the 9 mL/kg (max 500 mL) rule, and homeostasis quickly restores plasma fluid.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummaryMap(),
          alt: q('Sơ đồ 3 bước: chuẩn bị và sàng lọc, xử lý bảo quản máu, nghỉ ngơi và hồi phục.', 'Three-step map: prepare and screen, process and store blood, rest and recover.')
        },
        keyPoints: [
          {
            svg: figKpStrip(BLUE, '#eff6ff', 'Hiến theo cân nặng', 'Scale by body weight'),
            alt: q('Mức hiến an toàn tính theo cân nặng (tối đa 9 mL/kg, không quá 500 mL).', 'Safe donation scales with weight (max 9 mL/kg, cap 500 mL).'),
            text: q('Mức hiến tính theo cân nặng, tối đa 9 mL/kg.', 'Donation scales with weight, max 9 mL/kg.')
          },
          {
            svg: figKpStrip(RED, '#fee2e2', 'Sàng lọc máu chặt chẽ', 'Screen donated blood'),
            alt: q('Túi máu được kiểm tra an toàn kỹ lưỡng trước khi truyền cho bệnh nhân.', 'Donated blood is carefully screened before patient use.'),
            text: q('Mỗi túi máu được kiểm tra an toàn trước khi dùng.', 'Every bag is screened safely before transfusion.')
          },
          {
            svg: figKpStrip(GREEN, '#f0fdf4', 'Chờ máu hồi phục đủ', 'Allow full recovery'),
            alt: q('Các thành phần máu hồi phục theo những khoảng thời gian khác nhau.', 'Blood components regenerate on different timescales.'),
            text: q('Cần chờ đủ thời gian trước lần hiến sau.', 'Wait long enough before the next donation.')
          }
        ],
        links: [
          {
            lesson: 'b8-circulation',
            note: q('Ôn lại bài Máu và hệ tuần hoàn (KHTN 8) về vai trò hồng cầu vận chuyển oxygen và tiểu cầu đông máu.', 'Review Blood and Circulation (Science 8) on red cells carrying oxygen and platelets clotting.')
          },
          {
            lesson: 'b8-homeostasis',
            note: q('Ôn lại bài Điều hoà môi trường trong (KHTN 8) về duy trì thể tích và áp suất thẩm thấu dịch nội môi.', 'Review Homeostasis (Science 8) on balancing internal fluid volume and osmotic pressure.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bd-p1',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Mẹ nặng 50 kg. Dùng ước lượng tổng thể tích máu của người trưởng thành khoảng 70 mL cho mỗi kg cân nặng, ước tính cơ thể mẹ có khoảng bao nhiêu mL máu?',
              'Mom weighs 50 kg. Using the adult estimate of about 70 mL of blood per kg of body weight, about how many mL of blood does her body hold?'
            ),
            answer: 3500,
            tolerance: 0,
            unit: q('mL', 'mL'),
            wrongFeedback: q('Nhân cân nặng với 70 mL/kg: 50 × 70 = 3 500 mL (3,5 lít).', 'Multiply weight by 70 mL/kg: 50 × 70 = 3,500 mL (3.5 L).'),
            explain: q('50 kg × 70 mL/kg = 3 500 mL (khoảng 3,5 lít máu).', '50 kg × 70 mL/kg = 3,500 mL (about 3.5 litres of blood).')
          },
          {
            id: 'b8bd-p2',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Sau khi hiến máu toàn phần, vì sao thể tích huyết tương bù lại chỉ trong khoảng 1–2 ngày, còn hồng cầu lại mất tới 4–8 tuần để hồi phục đầy đủ?',
              'After a whole-blood donation, why does plasma volume refill in just ~1–2 days, whereas red blood cells take 4–8 weeks to fully rebuild?'
            ),
            options: [
              { text: q('Huyết tương chủ yếu là nước bù nhanh, còn hồng cầu do tủy xương tạo dần.', 'Plasma is mostly water refilled fast, while bone marrow slowly grows red cells.'), correct: true, feedback: q('Chính xác! Nước và muối khoáng bù thể tích huyết tương rất nhanh từ dịch mô và nước uống, còn hồng cầu phải trải qua quá trình tạo tế bào mới và cần dự trữ sắt trong tủy xương.', 'Correct! Water and electrolytes refill plasma rapidly, whereas red cells require bone marrow differentiation and iron stores.') },
              { text: q('Huyết tương chảy sẵn từ ruột vào máu, còn hồng cầu phải lấy từ thức ăn.', 'Plasma flows straight from the gut, while red cells come directly from food.'), feedback: q('Hồng cầu không hấp thụ nguyên tế bào từ thức ăn mà do tủy xương tổng hợp dần nhờ sắt và protein dinh dưỡng.', 'Red cells are not absorbed whole from food; bone marrow synthesizes them gradually using dietary iron and protein.') },
              { text: q('Huyết tương chiếm thể tích rất nhỏ so với hồng cầu nên bù xong trước.', 'Plasma takes up far less volume than red cells so it finishes refilling first.'), feedback: q('Huyết tương thực ra chiếm hơn nửa thể tích máu (~55%), nhưng chủ yếu là nước nên bù lại nhanh hơn nhiều so với tạo tế bào hồng cầu.', 'Plasma actually makes up over half of blood volume (~55%), yet being mostly water it refills much faster than cellular red cells.') },
              { text: q('Tủy xương tạm ngừng hoạt động suốt tháng đầu rồi mới tạo hồng cầu.', 'Bone marrow pauses completely for the first month before making red cells.'), feedback: q('Tủy xương tăng tốc tạo hồng cầu ngay sau khi hiến, nhưng quá trình biệt hóa đủ số lượng tế bào trưởng thành cần 4–8 tuần.', 'Bone marrow ramps up right away, yet maturing enough new red cells takes 4–8 weeks.') }
            ],
            explain: q('Huyết tương chủ yếu là nước và chất hòa tan nên bù nhanh trong 1–2 ngày, còn hồng cầu là tế bào chuyên biệt cần tủy xương tạo dần trong 4–8 tuần.', 'Plasma is mostly water and solutes that refill in 1–2 days, while red cells are specialized cells built by bone marrow over 4–8 weeks.')
          },
          {
            id: 'b8bd-p3',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: figConnect(),
              alt: q('Bốn mốc thời gian: bù huyết tương 1–2 ngày, gạn tách tiểu cầu 2 tuần, tạo hồng cầu 4–8 tuần, hiến máu toàn phần 12 tuần.', 'Four timescales: plasma refill 1–2 days, platelet apheresis 2 weeks, RBC rebuild 4–8 weeks, whole-blood gap 12 weeks.')
            },
            prompt: q(
              'Nối kiến thức bài Máu và hệ tuần hoàn (hồng cầu chứa hemoglobin vận chuyển oxygen, tiểu cầu tham gia đông máu) với bảng mốc trên: vì sao khoảng cách gạn tách tiểu cầu (2 tuần) ngắn gấp 6 lần hiến máu toàn phần (12 tuần)?',
              'Linking Blood & Circulation (red cells carry oxygen via hemoglobin, platelets help blood clot) with the chart: why is the platelet apheresis gap (2 weeks) 6× shorter than whole blood (12 weeks)?'
            ),
            options: [
              { text: q('Vì máy trả lại hồng cầu mang oxygen và tiểu cầu tái tạo rất nhanh.', 'Because oxygen-carrying red cells return and platelets rebuild fast.'), correct: true, feedback: q('Chuẩn xác! 12 / 2 = 6 lần; hồng cầu mang hemoglobin được truyền trả lại hệ tuần hoàn nên không hao hụt dự trữ sắt và khả năng chở oxygen, còn tiểu cầu hồi phục nhanh trong vài ngày.', 'Spot on! 12 / 2 = 6×; returning hemoglobin-rich red cells preserves oxygen transport and iron stores, while platelets recover quickly.') },
              { text: q('Vì máy rút cả 350 mL hồng cầu nhưng tiểu cầu giúp hồng cầu mọc nhanh.', 'Because 350 mL of red cells are taken yet platelets regrow them quickly.'), feedback: q('Tiểu cầu giúp đông máu chứ không biến thành hồng cầu; máy gạn tách chỉ giữ lại tiểu cầu và trả lại hồng cầu ngay trong lúc hiến.', 'Platelets aid clotting and do not become red cells; the apheresis machine returns red cells during the session.') },
              { text: q('Vì người hiến tiểu cầu không mất chút dịch nào nên không cần bù nước.', 'Because platelet donors lose zero fluid and need no internal balance.'), feedback: q('Vẫn cần cân bằng nội môi bù dịch và tối thiểu 2 tuần để tiểu cầu hồi phục hoàn toàn theo Thông tư 26/2013/TT-BYT.', 'Homeostasis still restores fluid and a 2-week minimum interval ensures full platelet recovery.') },
              { text: q('Vì bệnh viện cần tiểu cầu gấp hơn nên rút bớt quy tắc an toàn y tế.', 'Because hospitals need platelets urgently so safety rules are shortened.'), feedback: q('An toàn người hiến luôn đặt lên hàng đầu; mốc 2 tuần ngắn hơn là do hồng cầu đã được trả lại và tiểu cầu tái tạo nhanh.', 'Donor safety always comes first; the 2-week gap is safe because red cells are returned and platelets regenerate rapidly.') }
            ],
            explain: q('Khi gạn tách tiểu cầu, hồng cầu chứa hemoglobin vận chuyển oxygen được trả lại tuần hoàn và tiểu cầu tái tạo nhanh, nên mốc 2 tuần ngắn gấp 6 lần 12 tuần.', 'Apheresis returns oxygen-carrying red cells to circulation and platelets regenerate fast, making the 2-week gap 6× shorter than 12 weeks.')
          },
          {
            id: 'b8bd-p4',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Sáng đi hiến máu, chú Minh quyết định nhịn hẳn bữa sáng vì nghĩ: "Để bụng đói thì máu sạch và nhẹ hơn!" Chú Minh đã hiểu nhầm ở điểm nào?',
              'On donation morning, Uncle Minh skips breakfast, thinking: "An empty stomach keeps my blood cleaner and lighter!" What did he get wrong?'
            ),
            options: [
              { text: q('Nhịn đói dễ gây hạ đường huyết; cần ăn nhẹ ít béo và uống đủ nước.', 'Fasting risks low blood sugar; eat a light low-fat meal and drink water.'), correct: true, feedback: q('Chính xác! Bữa sáng nhẹ ít dầu mỡ và uống đủ nước giúp duy trì huyết áp, đường huyết ổn định và tránh huyết tương bị đục mỡ.', 'Correct! A light low-fat meal and water stabilize blood sugar and pressure while keeping plasma clear.') },
              { text: q('Chú nên ăn nhiều đồ chiên rán giàu dầu mỡ ngay trước lúc hiến máu.', 'He should eat a heavy fried high-fat meal right before donating blood.'), feedback: q('Ăn quá nhiều dầu mỡ trước khi hiến dễ làm huyết tương bị đục mỡ (lipemia), ảnh hưởng chất lượng túi máu; nên ăn nhẹ ít béo.', 'High-fat meals can cloud plasma with fat (lipemia); choose a light, low-fat meal instead.') },
              { text: q('Chú nói đúng vì trước mọi lần hiến máu đều phải nhịn ăn và nước.', 'He is right because all blood donations require fasting from food and water.'), feedback: q('Nhịn ăn chỉ dùng cho một số xét nghiệm sinh hóa máu, KHÔNG áp dụng cho hiến máu nhân đạo!', 'Fasting applies to certain lab tests, NOT to blood donation!') },
              { text: q('Chú nên uống cà phê đặc thay cho nước lọc để tăng nhịp tim lúc hiến.', 'He should drink strong coffee instead of water to raise his heart rate.'), feedback: q('Nước lọc hoặc nước trái cây loãng giúp bù thể tích dịch tốt nhất trước khi hiến máu.', 'Plain water or light juice best supports blood volume before donating.') }
            ],
            explain: q('Trước khi hiến máu nên ngủ đủ giấc, ăn nhẹ ít chất béo và uống đủ nước để giữ ổn định đường huyết, huyết áp và chất lượng huyết tương.', 'Before donating, get enough sleep, eat a light low-fat meal, and drink water to keep blood sugar, pressure, and plasma quality steady.')
          },
          {
            id: 'b8bd-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Vừa hiến xong 350 mL máu, bố định về nhà vác ngay mấy bao gạo nặng lên tầng 3 cho kịp giờ. Điều gì dễ xảy ra nếu bố vận động gắng sức ngay trong ngày hiến máu?',
              'Right after donating 350 mL of blood, Dad plans to carry heavy rice sacks up to the 3rd floor. What is likely to happen if he does heavy lifting on donation day?'
            ),
            options: [
              { text: q('Dễ choáng do tuần hoàn đang bù dịch và dễ bầm tím chỗ lấy máu.', 'He risks dizziness while fluids adjust and bruising at the vein site.'), correct: true, feedback: q('Chính xác! Sau hiến cần nghỉ ngơi tại chỗ 10–15 phút, uống thêm nước và tránh khuân vác nặng hay tập gắng sức trong ngày hôm đó.', 'Correct! Rest 10–15 minutes afterward, hydrate well, and avoid heavy lifting or intense exercise that day.') },
              { text: q('Vác nặng ngay giúp tim bơm nhanh để tạo đủ hồng cầu trong buổi chiều.', 'Heavy lifting makes the heart pump faster to rebuild red cells by evening.'), feedback: q('Vận động gắng sức không rút ngắn thời gian tạo hồng cầu ở tủy xương mà chỉ tăng nguy cơ choáng và tụ máu chỗ lấy máu.', 'Heavy lifting does not speed up marrow RBC production; it raises fainting and bruising risk.') },
              { text: q('Không ảnh hưởng gì vì vừa rút kim là cơ thể đã bù đủ 350 mL máu.', 'Nothing happens because the body already refilled 350 mL right away.'), feedback: q('Cơ thể cần 1–2 ngày để bù lại thể tích huyết tương; ngay sau hiến vẫn cần nghỉ ngơi nhẹ nhàng.', 'The body needs 1–2 days to refill plasma volume; take it easy on donation day.') },
              { text: q('Chỉ cần chuyển sang vác bằng tay còn lại thì chắc chắn không bị choáng.', 'Simply carrying the sacks with the other arm stops any dizziness risk.'), feedback: q('Gắng sức toàn thân làm tăng nhu cầu oxy và hạ huyết áp đột ngột dù dùng tay nào; nên nghỉ và tránh việc nặng trong ngày hiến.', 'Whole-body strain raises oxygen demand and dizziness risk regardless of arm; avoid heavy work that day.') }
            ],
            explain: q('Ngay sau hiến máu, thể tích tuần hoàn đang điều chỉnh và thành tĩnh mạch vừa lấy máu còn yếu, nên cần nghỉ ngơi, uống nước và tránh khuân vác nặng.', 'Right after donating, circulation is adjusting and the vein puncture is fresh, so rest, hydrate, and skip heavy lifting.')
          },
          {
            id: 'b8bd-p6',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Bố hiến máu toàn phần vào ngày 1 tháng 3 (1/3). Biết tháng 3 có 31 ngày, tháng 4 có 30 ngày và khoảng cách tối thiểu giữa hai lần hiến máu toàn phần là 12 tuần (84 ngày). Hỏi sớm nhất đến ngày mấy của tháng 5 bố mới đủ điều kiện hiến máu toàn phần lần tiếp theo?',
              'Dad donated whole blood on March 1 (1/3). March has 31 days, April has 30 days, and the minimum gap between whole-blood donations is 12 weeks (84 days). What is the earliest day of May he can donate whole blood again?'
            ),
            answer: 24,
            tolerance: 0,
            unit: q('tháng 5', 'May'),
            wrongFeedback: q('Đếm đủ 84 ngày từ 1/3: còn 30 ngày trong tháng 3 (tới 31/3) + 30 ngày tháng 4 (60 ngày) + 24 ngày tháng 5 = 84 ngày → ngày 24/5.', 'Count 84 days from March 1: 30 remaining days in March + 30 days in April (= 60) + 24 days in May = 84 days → May 24.'),
            explain: q('12 tuần = 12 × 7 = 84 ngày. Từ 1/3 → 31/3 là 30 ngày; cộng 30 ngày tháng 4 là 60 ngày; còn 84 − 60 = 24 ngày → ngày 24/5.', '12 weeks = 84 days. March 1 to 31 is 30 days, plus 30 days of April = 60, leaving 24 days into May → May 24.')
          }
        ]
      },
      apply: {
        intro: q('Vận dụng quy định Thông tư 26/2013/TT-BYT, tỉ lệ thể tích máu và tách thành phần máu vào tình huống thực tế.', 'Apply Circular 26/2013/TT-BYT, blood volume ratios, and component separation to real-life scenarios.'),
        questions: [
          {
            id: 'b8bd-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một bạn học sinh lớp 8 (14 tuổi, nặng 52 kg) theo mẹ tới điểm hiến máu và hào hứng muốn đăng ký hiến cùng mẹ. Vì sao bác sĩ vui vẻ cảm ơn nhưng từ chối tiếp nhận bạn?',
              'A 14-year-old Grade 8 student (weighing 52 kg) goes with her mom to a blood drive and wants to donate too. Why does the doctor kindly decline?'
            ),
            options: [
              { text: q('Vì quy định yêu cầu người hiến từ 18 đến 60 tuổi để bảo vệ tuổi lớn.', 'Because rules require adult donors aged 18–60 to protect growing teens.'), correct: true, feedback: q('Chính xác! Dù nặng 52 kg, học sinh 14 tuổi vẫn đang trong giai đoạn phát triển mạnh về thể chất và cần dự trữ sắt, hồng cầu; đủ 18 tuổi và khỏe mạnh mới tham gia hiến máu.', 'Correct! Even at 52 kg, a 14-year-old is still growing rapidly and needs iron and red cells; wait until age 18.') },
              { text: q('Vì cân nặng 52 kg vẫn nhẹ hơn mức tối thiểu 42 kg dành cho nữ giới.', 'Because 52 kg is still below the 42 kg minimum weight set for women.'), feedback: q('52 kg đã cao hơn 42 kg; lý do chưa đủ điều kiện là độ tuổi 14 tuổi chưa đạt ngưỡng 18–60 tuổi.', '52 kg exceeds 42 kg; the reason is age (14 is below the 18–60 adult range).') },
              { text: q('Vì máu thiếu niên 14 tuổi chưa có đủ hồng cầu và tiểu cầu như người lớn.', 'Because a 14-year-old’s blood lacks mature red cells and platelets.'), feedback: q('Máu của thiếu niên có đủ các thành phần như người lớn; quy định từ 18 tuổi nhằm bảo vệ sức khỏe tuổi đang lớn.', 'Teen blood has all normal components; the 18-year age rule protects adolescent growth and iron stores.') },
              { text: q('Vì hai người trong cùng một gia đình không được hiến máu trong một ngày.', 'Because two members of the same family cannot donate on the same day.'), feedback: q('Người lớn trong cùng gia đình hoàn toàn có thể hiến cùng ngày; học sinh lớp 8 chưa hiến được vì chưa đủ 18 tuổi.', 'Adult family members can donate together; the Grade 8 student simply is not yet 18.') }
            ],
            explain: q('Theo Thông tư 26/2013/TT-BYT, người hiến máu cần đủ 18–60 tuổi để đảm bảo an toàn cho lứa tuổi thanh thiếu niên đang phát triển.', 'Under Circular 26/2013/TT-BYT, donors must be 18–60 years old to safeguard growing adolescents.')
          },
          {
            id: 'b8bd-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Mẹ nặng 50 kg (tổng lượng máu khoảng 3 500 mL) và hiến 1 túi máu 350 mL (dưới mức tối đa 450 mL theo trần 9 mL/kg). Lượng máu mẹ vừa hiến chiếm đúng bao nhiêu phần trăm tổng lượng máu?',
              'Mom weighs 50 kg (total blood about 3,500 mL) and donates one 350 mL bag (under her 450 mL cap at 9 mL/kg). What percentage of her total blood volume is that?'
            ),
            options: [
              { text: q('Đúng 10% tổng lượng máu của cơ thể mẹ.', 'Exactly 10% of Mom’s total blood volume.'), correct: true, feedback: q('Chính xác! 350 / 3 500 = 0,1 = 10%, đồng thời 350 mL cũng nhỏ hơn mức trần 50 × 9 = 450 mL của quy định.', 'Correct! 350 / 3,500 = 0.1 = 10%, and 350 mL sits safely under her 50 × 9 = 450 mL regulatory cap.') },
              { text: q('Khoảng 7% tổng lượng máu của cơ thể mẹ.', 'About 7% of Mom’s total blood volume.'), feedback: q('Tổng lượng máu của mẹ là 3 500 mL chứ không phải 5 000 mL: 350 / 3 500 = 10%.', 'Mom’s total blood is 3,500 mL, not 5,000 mL: 350 / 3,500 = 10%.') },
              { text: q('Khoảng 14% tổng lượng máu của cơ thể mẹ.', 'About 14% of Mom’s total blood volume.'), feedback: q('Chia trực tiếp 350 cho 3 500 ta được đúng 1/10 = 10%, không phải 14%.', 'Dividing 350 by 3,500 gives exactly 1/10 = 10%, not 14%.') },
              { text: q('Khoảng 20% tổng lượng máu của cơ thể mẹ.', 'About 20% of Mom’s total blood volume.'), feedback: q('20% của 3 500 mL là 700 mL; còn 350 mL chỉ bằng 1/10 = 10%.', '20% of 3,500 mL is 700 mL; 350 mL is only 1/10 = 10%.') }
            ],
            explain: q('Tỉ số phần trăm là (350 / 3 500) × 100% = 10%, đồng thời 350 mL nhỏ hơn mức tối đa 50 × 9 = 450 mL theo Thông tư 26/2013/TT-BYT.', 'The percentage is (350 / 3,500) × 100% = 10%, and 350 mL is within the 50 × 9 = 450 mL limit in Circular 26/2013/TT-BYT.')
          },
          {
            id: 'b8bd-a3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Một người bạn nói: "Mỗi túi máu 350 mL chỉ truyền nguyên túi cho duy nhất một bệnh nhân thôi!" Dựa vào kỹ thuật tách thành phần máu, câu chỉnh sửa nào đúng nhất?',
              'A friend says: "Each 350 mL blood bag can only ever be transfused whole to a single patient!" Based on blood component separation, which correction is best?'
            ),
            options: [
              { text: q('Túi máu ly tâm tách thành 3 thành phần giúp tới 3 bệnh nhân khác nhau.', 'One bag spins into 3 distinct components to help up to 3 patients.'), correct: true, feedback: q('Chính xác! Mỗi bệnh nhân chỉ nhận đúng thành phần họ thiếu (bỏng cần huyết tương, thiếu máu cần hồng cầu, rối loạn đông máu cần tiểu cầu).', 'Correct! Each patient receives only the component they lack (plasma for burns, red cells for anemia, platelets for clotting).') },
              { text: q('Túi máu được chia đều thành 10 ống nhỏ máu toàn phần cho 10 bệnh nhân.', 'One bag is split into 10 tiny whole-blood tubes for 10 patients.'), feedback: q('Ngân hàng máu không chia nhỏ máu toàn phần thành 10 ống mà ly tâm tách theo chức năng thành hồng cầu, huyết tương và tiểu cầu.', 'Blood banks do not split whole blood into 10 tiny tubes; they separate functional layers: red cells, plasma, and platelets.') },
              { text: q('Bạn nói đúng hoàn toàn vì máu sau khi hiến không tách thành các lớp được.', 'The friend is right because donated blood cannot separate into layers.'), feedback: q('Các thành phần máu có khối lượng riêng khác nhau nên máy ly tâm tách chúng rất rõ ràng.', 'Blood components have different densities, so centrifugation separates them cleanly.') },
              { text: q('Túi máu chỉ giữ phần huyết tương vàng, còn hồng cầu và tiểu cầu bỏ đi.', 'Only golden plasma is kept while red cells and platelets are discarded.'), feedback: q('Cả ba thành phần (hồng cầu, huyết tương, tiểu cầu) đều rất quý và được bảo quản để cứu nhiều bệnh nhân khác nhau.', 'All three components (red cells, plasma, platelets) are preserved and used to save different patients.') }
            ],
            explain: q('Nhờ ly tâm tách riêng hồng cầu, huyết tương và tiểu cầu, một túi máu 350 mL có thể hỗ trợ điều trị tới 3 bệnh nhân có nhu cầu khác nhau.', 'By separating red cells, plasma, and platelets, one 350 mL donation can help up to 3 patients with different needs.')
          },
          {
            id: 'b8bd-a4',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Cô Hoa nặng 46 kg. Theo Điều 4 Khoản 2 điểm a Thông tư 26/2013/TT-BYT (mỗi lần hiến máu toàn phần tối đa 9 mL/kg cân nặng và không quá 500 mL), vì sao bác sĩ khuyên cô Hoa chọn túi 250 mL hoặc 350 mL thay vì túi 450 mL?',
              'Aunt Hoa weighs 46 kg. Under Circular 26/2013/TT-BYT Art. 4.2a (max 9 mL/kg body weight and not over 500 mL per whole-blood donation), why does the doctor recommend a 250 mL or 350 mL bag instead of 450 mL?'
            ),
            options: [
              { text: q('Vì mức tối đa của cô là 46 × 9 = 414 mL, nên túi 450 mL vượt quy định.', 'Because her cap is 46 × 9 = 414 mL, so a 450 mL bag exceeds the rule.'), correct: true, feedback: q('Chuẩn xác! 46 kg × 9 mL/kg = 414 mL; túi 450 mL vượt quá trần 414 mL theo Điều 4.2a Thông tư 26/2013/TT-BYT, còn 250 mL và 350 mL đều đạt chuẩn.', 'Spot on! 46 × 9 = 414 mL; a 450 mL bag exceeds her 414 mL legal limit under Art. 4.2a, whereas 250 mL or 350 mL is safe.') },
              { text: q('Vì túi 450 mL không ly tâm tách thành 3 thành phần được như túi nhỏ.', 'Because a 450 mL bag cannot be centrifuged into 3 layers like smaller bags.'), feedback: q('Túi 450 mL vẫn tách thành phần bình thường (dành cho người nặng từ 50 kg trở lên: 50 × 9 = 450 mL); với 46 kg thì trần tối đa là 414 mL.', '450 mL bags separate normally (for donors ≥ 50 kg: 50 × 9 = 450 mL); at 46 kg the cap is 414 mL.') },
              { text: q('Vì cô Hoa nặng 46 kg chưa đạt mức cân nặng tối thiểu 42 kg của nữ.', 'Because at 46 kg she falls short of the 42 kg minimum weight for women.'), feedback: q('46 kg đã vượt mức tối thiểu 42 kg của nữ; túi 450 mL không phù hợp vì vượt trần 46 × 9 = 414 mL.', '46 kg exceeds the 42 kg female minimum; 450 mL is declined because it exceeds 46 × 9 = 414 mL.') },
              { text: q('Vì chọn túi nhỏ 250 mL giúp cô được hiến máu toàn phần lại sau 2 tuần.', 'Because choosing a 250 mL bag lets her donate whole blood again in 2 weeks.'), feedback: q('Khoảng cách tối thiểu cho hiến máu toàn phần vẫn theo Điều 6 là 12 tuần; mốc 2 tuần chỉ áp dụng cho gạn tách tiểu cầu/huyết tương.', 'Whole-blood donation still requires 12 weeks under Art. 6; 2 weeks applies only to platelet/plasma apheresis.') }
            ],
            explain: q('Theo Điều 4.2a Thông tư 26/2013/TT-BYT, người nặng 46 kg được hiến tối đa 46 × 9 = 414 mL nên túi 450 mL vượt giới hạn, cần chọn túi 250 mL hoặc 350 mL.', 'Under Circular 26/2013/TT-BYT Art. 4.2a, a 46 kg donor’s cap is 46 × 9 = 414 mL, so 450 mL exceeds the limit; choose 250 mL or 350 mL.')
          }
        ],
        mission: q(
          'Hỏi cân nặng của bố hoặc mẹ (nếu bố mẹ đồng ý chia sẻ), nhân với 9 mL/kg (không quá 500 mL) theo Điều 4.2a Thông tư 26/2013/TT-BYT để tìm mức túi máu toàn phần phù hợp.',
          'With a parent’s permission, multiply their weight by 9 mL/kg (capped at 500 mL) under Circular 26/2013/TT-BYT Art. 4.2a to find their safe whole-blood bag cap.'
        )
      },
      review: {
        cards: [
          { id: 'b8bd-r1', front: q('Theo Điều 4.2a Thông tư 26/2013/TT-BYT, mỗi lần hiến máu toàn phần tối đa bao nhiêu mL?', 'Under Circular 26/2013/TT-BYT Art. 4.2a, what is the maximum whole-blood donation volume?'), back: q('Tối đa 9 mL cho mỗi kg cân nặng và không quá 500 mL mỗi lần (ví dụ 46 kg tối đa 414 mL).', 'Up to 9 mL per kg of body weight and never over 500 mL per donation (e.g. 46 kg → max 414 mL).') },
          { id: 'b8bd-r2', front: q('Sau khi hiến máu toàn phần, huyết tương và hồng cầu hồi phục nhanh chậm khác nhau ra sao?', 'After whole-blood donation, how do plasma and red blood cell recovery speeds differ?'), back: q('Huyết tương bù lại rất nhanh trong ~1–2 ngày; hồng cầu và dự trữ sắt cần vài tuần (4–8 tuần) để tủy xương tái tạo.', 'Plasma refills in ~1–2 days; red blood cells and iron stores take several weeks (4–8 weeks) to regenerate.') },
          { id: 'b8bd-r3', front: q('Theo Điều 6 Thông tư 26/2013/TT-BYT, khoảng cách tối thiểu giữa hai lần hiến máu toàn phần và gạn tách tiểu cầu là bao lâu?', 'Under Circular 26/2013/TT-BYT Art. 6, what are the minimum gaps for whole blood vs platelet apheresis?'), back: q('Hiến máu toàn phần: tối thiểu 12 tuần (84 ngày); gạn tách tiểu cầu hoặc huyết tương: tối thiểu 2 tuần.', 'Whole blood: at least 12 weeks (84 days); platelet or plasma apheresis: at least 2 weeks.') },
          { id: 'b8bd-r4', front: q('Một túi máu 350 mL sau khi ly tâm tách thành 3 thành phần nào?', 'What 3 layers appear when a 350 mL blood bag is centrifuged?'), back: q('Hồng cầu lắng ở đáy, tiểu cầu (và bạch cầu) ở lớp mỏng giữa, huyết tương vàng nổi trên cùng.', 'Red blood cells at the bottom, a thin platelet/WBC layer in the middle, and golden plasma on top.') },
          { id: 'b8bd-r5', front: q('Trước và sau khi đi hiến máu, người lớn cần lưu ý ăn uống và nghỉ ngơi thế nào?', 'What food, hydration, and rest tips should adult donors follow before and after donating?'), back: q('Ngủ đủ giấc, ăn nhẹ ít béo và uống đủ nước trước hiến; nghỉ 10–15 phút, uống thêm nước và tránh khuân vác nặng trong ngày hiến.', 'Sleep well, eat a light low-fat meal, and hydrate beforehand; rest 10–15 min, hydrate, and avoid heavy lifting afterward.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
