/* Lesson: b8-homeostasis — Điều hoà môi trường trong của cơ thể người (KHTN 8 KNTT · Bài 36). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  var picHook = card([
    '<rect x="12" y="16" width="112" height="156" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>',
    T(68, 42, 'Máu', 'Blood', { size: 12, weight: 700, fill: '#991b1b' }),
    T(68, 86, 'Chở O2, glucose', 'O2 & glucose', { size: 10.5, fill: '#334155' }),
    T(68, 126, 'và chất thải', '& wastes', { size: 10.5, fill: '#334155' }),

    '<rect x="144" y="16" width="112" height="156" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(200, 42, 'Nước mô', 'Tissue fluid', { size: 12, weight: 700, fill: '#1d4ed8' }),
    '<circle cx="182" cy="96" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>',
    '<circle cx="218" cy="106" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>',
    T(200, 146, 'Tế bào', 'Cells', { size: 11, weight: 700, fill: '#92400e' }),

    '<rect x="276" y="16" width="112" height="156" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(332, 42, 'Bạch huyết', 'Lymph', { size: 12, weight: 700, fill: '#166534' }),
    T(332, 86, 'Thu dịch thừa', 'Drains fluid', { size: 10.5, fill: '#334155' }),
    T(332, 126, 'trả về máu', 'back to blood', { size: 10.5, fill: '#334155' }),

    '<line x1="124" y1="80" x2="144" y2="80" stroke="#1e293b" stroke-width="2"/>',
    '<line x1="144" y1="104" x2="124" y2="104" stroke="#1e293b" stroke-width="2"/>',
    '<line x1="256" y1="92" x2="274" y2="92" stroke="#15803d" stroke-width="2"/>',
    '<polygon points="270,88 276,92 270,96" fill="#15803d"/>'
  ].join(''), 188);

  var picFluids = card([
    '<rect x="16" y="14" width="368" height="132" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>',
    T(200, 38, 'Môi trường trong cơ thể', 'Internal environment', { size: 12.5, weight: 700, fill: '#1e293b' }),
    '<rect x="28" y="68" width="102" height="58" rx="8" fill="#fee2e2" stroke="#dc2626"/>',
    T(79, 96, 'Máu', 'Blood', { size: 12, weight: 700, fill: '#991b1b' }),
    '<rect x="149" y="68" width="102" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>',
    T(200, 96, 'Nước mô', 'Tissue fluid', { size: 12, weight: 700, fill: '#1d4ed8' }),
    '<rect x="270" y="68" width="102" height="58" rx="8" fill="#dcfce7" stroke="#15803d"/>',
    T(321, 96, 'Bạch huyết', 'Lymph', { size: 12, weight: 700, fill: '#166534' })
  ].join(''), 162);

  var picBalance = card([
    '<rect x="16" y="16" width="174" height="122" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(103, 44, 'Ổn định (cân bằng)', 'Balanced', { size: 12, weight: 700, fill: '#166534' }),
    T(103, 86, 'Glucose, muối, pH', 'Glucose, salt, pH', { size: 10.5, fill: '#334155' }),
    T(103, 114, 'giữ trong ngưỡng', 'stay in range', { size: 10.5, fill: '#334155' }),

    '<rect x="210" y="16" width="174" height="122" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>',
    T(297, 44, 'Mất cân bằng', 'Imbalance', { size: 12, weight: 700, fill: '#991b1b' }),
    T(297, 86, 'Tế bào rối loạn', 'Cells disrupted', { size: 10.5, fill: '#334155' }),
    T(297, 114, 'dễ phát sinh bệnh', 'disease risk rises', { size: 10.5, fill: '#334155' })
  ].join(''), 154);

  var picLabTable = card([
    '<rect x="12" y="12" width="376" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>',
    '<rect x="12" y="12" width="376" height="36" rx="10" fill="#e2e8f0"/>',
    T(105, 32, 'Chỉ số máu', 'Blood index', { size: 11.5, weight: 700, fill: '#1e293b' }),
    T(295, 32, 'Khoảng bình thường', 'Normal range', { size: 11.5, weight: 700, fill: '#1e293b' }),

    '<line x1="12" y1="86" x2="388" y2="86" stroke="#e2e8f0"/>',
    T(105, 66, 'Glucose (đói)', 'Fasting glucose', { size: 11, weight: 700, fill: '#1d4ed8' }),
    '<text x="295" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">3,9 – 6,4 mmol/L</text>',

    '<line x1="12" y1="130" x2="388" y2="130" stroke="#e2e8f0"/>',
    T(105, 110, 'Uric acid (Nam)', 'Uric acid (Male)', { size: 11, weight: 700, fill: '#7c2d12' }),
    '<text x="295" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">210 – 420 μmol/L</text>',

    T(105, 152, 'Uric acid (Nữ)', 'Uric acid (Female)', { size: 11, weight: 700, fill: '#9d174d' }),
    '<text x="295" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">150 – 350 μmol/L</text>'
  ].join(''), 188);

  var picConnect = card([
    '<rect x="12" y="16" width="112" height="74" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>',
    T(68, 38, 'Hệ tuần hoàn', 'Circulation', { size: 11, weight: 700, fill: '#991b1b' }),
    T(68, 68, 'Đưa chất thải đi', 'Carries wastes', { size: 10, fill: '#334155' }),

    '<line x1="124" y1="53" x2="142" y2="53" stroke="#1e293b" stroke-width="2"/>',
    '<polygon points="140,49 146,53 140,57" fill="#1e293b"/>',

    '<rect x="146" y="16" width="108" height="74" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>',
    T(200, 38, 'Hệ bài tiết', 'Excretion', { size: 11, weight: 700, fill: '#166534' }),
    T(200, 68, 'Thận lọc máu', 'Kidneys filter', { size: 10, fill: '#334155' }),

    '<line x1="254" y1="53" x2="272" y2="53" stroke="#1e293b" stroke-width="2"/>',
    '<polygon points="270,49 276,53 270,57" fill="#1e293b"/>',

    '<rect x="276" y="16" width="112" height="74" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>',
    T(332, 38, 'Cân bằng pH', 'pH balance', { size: 11, weight: 700, fill: '#1d4ed8' }),
    T(332, 68, 'pH máu ổn định', 'Blood pH steady', { size: 10, fill: '#334155' }),

    '<rect x="20" y="106" width="360" height="58" rx="8" fill="#f8fafc" stroke="#94a3b8"/>',
    '<rect x="34" y="138" width="128" height="12" rx="4" fill="#fca5a5"/>',
    '<rect x="162" y="138" width="46" height="12" fill="#86efac"/>',
    '<rect x="208" y="138" width="158" height="12" rx="4" fill="#93c5fd"/>',
    T(98, 124, 'Acid (pH < 7)', 'Acidic (< 7)', { size: 10, fill: '#991b1b' }),
    T(185, 124, 'Máu (~7,4)', 'Blood (~7.4)', { size: 10, weight: 700, fill: '#166534' }),
    T(292, 124, 'Base (pH > 7)', 'Basic (> 7)', { size: 10, fill: '#1d4ed8' })
  ].join(''), 178);

  var picSummary = card([
    '<rect x="12" y="14" width="180" height="142" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>',
    T(102, 38, 'Môi trường trong', 'Internal environment', { size: 11.5, weight: 700, fill: '#1d4ed8' }),
    T(102, 76, 'Máu · Nước mô', 'Blood · Tissue fluid', { size: 10.5, fill: '#1e293b' }),
    T(102, 114, 'Bạch huyết', 'Lymph', { size: 10.5, fill: '#1e293b' }),

    '<rect x="208" y="14" width="180" height="142" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(298, 38, 'An toàn xét nghiệm', 'Lab reading safety', { size: 11.5, weight: 700, fill: '#b45309' }),
    '<text x="298" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Glucose: 3,9–6,4</text>',
    T(298, 116, 'Bất thường → gặp bác sĩ', 'Abnormal → see doctor', { size: 10.5, weight: 700, fill: '#b91c1c' })
  ].join(''), 172);

  root.KL.registerLesson({
    id: 'b8-homeostasis',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao đường huyết và độ pH máu vẫn ổn định dù ta ăn bữa ngọt hay mặn, và chỉ số xét nghiệm cho biết điều gì?',
      en: 'Why do blood sugar and pH stay steady after sweet or salty meals, and what do blood test ranges reveal?'
    },
    terms: [
      { vi: 'môi trường trong (máu, nước mô, bạch huyết)', en: 'internal environment (blood, tissue fluid, lymph)' },
      { vi: 'cân bằng môi trường trong', en: 'homeostasis' },
      { vi: 'định lượng glucose máu', en: 'blood glucose level' },
      { vi: 'định lượng uric acid máu', en: 'blood uric acid level' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-17', title: { vi: 'Đường huyết và môi trường trong', en: 'Blood sugar and the internal environment' }, url: 'https://www.youtube.com/watch?v=04SxQdXxE0A' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Điều hoà môi trường trong', en: 'Keeping the inside stable' }, url: 'https://www.youtube.com/watch?v=LLLsDvB5CQ0' },
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Bài giảng cân bằng môi trường trong', en: 'Lesson on homeostasis' }, url: 'https://www.youtube.com/watch?v=f-CWcxOSzF4' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Homeostasis and feedback (Amoeba Sisters)', en: 'Homeostasis and feedback (Amoeba Sisters)' },
        url: 'https://www.youtube.com/results?search_query=Amoeba+Sisters+homeostasis+and+feedback'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'How the body regulates blood glucose', en: 'How the body regulates blood glucose' },
        url: 'https://www.youtube.com/results?search_query=how+body+regulates+blood+glucose+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trưa nay bạn ăn cơm với canh mặn, chiều lại uống nước ép ngọt, nhưng hàng tỉ tế bào trong cơ thể vẫn hoạt động bình thường.',
          en: 'You eat salty soup at lunch and sweet juice later, yet billions of cells inside your body keep working normally.'
        },
        prompt: {
          vi: 'Điều gì giúp môi trường trực tiếp bao quanh tế bào không bị đảo lộn sau mỗi bữa ăn?',
          en: 'What keeps the fluid directly bathing your cells steady after every meal?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Sơ đồ trao đổi giữa máu trong mao mạch, nước mô bao quanh tế bào và mạch bạch huyết',
            en: 'Diagram of exchange among capillary blood, interstitial fluid around cells, and lymph'
          }
        },
        options: [
          { text: { vi: 'Cơ thể luôn điều hoà cân bằng môi trường trong (máu, nước mô, bạch huyết)', en: 'The body constantly regulates its internal environment (blood, tissue fluid, lymph)' } },
          { text: { vi: 'Thức ăn mặn hay ngọt hoàn toàn không bao giờ hấp thụ vào máu', en: 'Salty or sweet foods are never absorbed into blood at all' } },
          { text: { vi: 'Tế bào tự đóng cửa ngừng trao đổi chất mỗi khi ta ăn uống', en: 'Cells seal themselves off and stop exchanging substances whenever we eat' } },
          { text: { vi: 'Máu tự đổi thành nước tinh khiết sau mỗi bữa ăn trưa', en: 'Blood turns into pure water after every meal' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cơ thể duy trì sự ổn định của môi trường trong (glucose, muối, urea, uric acid, pH máu) nhờ phối hợp nhiều cơ quan như thận, phổi, gan và tuyến nội tiết.',
          en: 'Organs like the kidneys, lungs, liver, and endocrine glands keep blood glucose, salts, urea, uric acid, and pH steady.'
        }
      },
      explore: {
        intro: {
          vi: 'Kéo thanh trượt để thử đọc các giá trị xét nghiệm ví dụ của glucose và uric acid trên thang đo chuẩn. Quan sát khi nào chỉ số vượt ngưỡng cần gặp bác sĩ.',
          en: 'Move the slider to read sample glucose and uric acid lab values on a scaled reference bar, and see when abnormal readings call for a doctor.'
        },
        widget: 'b8-homeostasis/lab-reader',
        tasks: [
          {
            id: 'normal-glucose',
            text: { vi: 'Kiểm tra một giá trị glucose nằm trong khoảng bình thường (3,9 – 6,4 mmol/L).', en: 'Check a blood glucose value inside the normal range (3.9 – 6.4 mmol/L).' },
            auto: true
          },
          {
            id: 'high-glucose',
            text: { vi: 'Kéo glucose vượt ngưỡng 7,0 mmol/L để xem cảnh báo đường huyết cao.', en: 'Slide glucose above 7.0 mmol/L to view the high-glucose warning.' },
            auto: true
          },
          {
            id: 'female-uric',
            text: { vi: 'Chuyển sang Uric acid của Nữ (150 – 350 μmol/L) và thử một giá trị ngoài khoảng bình thường.', en: 'Switch to Female uric acid (150 – 350 μmol/L) and test an out-of-range reading.' },
            auto: true
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Môi trường trong gồm máu, nước mô và bạch huyết, giúp tế bào trao đổi chất gián tiếp với bên ngoài.',
                  en: 'The internal environment consists of blood, interstitial fluid, and lymph, letting cells exchange substances with the outside.'
                },
                svg: picFluids,
                alt: { vi: 'Môi trường trong gồm máu, nước mô và bạch huyết', en: 'Internal environment consists of blood, tissue fluid, and lymph' }
              },
              {
                text: {
                  vi: 'Cân bằng môi trường trong giữ ổn định nồng độ glucose, muối, urea, uric acid và pH máu để tế bào sống khoẻ.',
                  en: 'Homeostasis keeps blood glucose, salts, urea, uric acid, and pH stable so cells and organs work smoothly.'
                },
                svg: picBalance,
                alt: { vi: 'So sánh trạng thái cân bằng môi trường trong và mất cân bằng kéo dài', en: 'Comparison of balanced internal environment versus prolonged imbalance' }
              },
              {
                text: {
                  vi: 'Khoảng bình thường: glucose lúc đói 3,9–6,4 mmol/L; uric acid nam 210–420, nữ 150–350 μmol/L.',
                  en: 'Normal ranges: fasting glucose 3.9–6.4 mmol/L; uric acid 210–420 (male) or 150–350 μmol/L (female).'
                },
                svg: picLabTable,
                alt: { vi: 'Bảng khoảng bình thường của glucose và uric acid trong máu theo Bảng 36.1', en: 'Reference normal ranges for blood glucose and uric acid' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Lưu ý an toàn y tế: các chỉ số xét nghiệm trong bài chỉ là ví dụ học tập. Không tự chẩn đoán hay tự mua thuốc; khi kết quả bất thường, cần gặp bác sĩ để được kiểm tra và tư vấn.',
              en: 'Medical safety note: lab numbers here are educational examples only. Never self-diagnose or self-medicate; when results are abnormal, always see a doctor.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8ho-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Môi trường trong của cơ thể người bao gồm ba thành phần dịch nào?',
                en: 'Which three fluids make up the human body’s internal environment?'
              },
              explain: {
                vi: 'Môi trường trong gồm máu, nước mô và bạch huyết; đây là môi trường trực tiếp bao quanh và nuôi dưỡng tế bào.',
                en: 'The internal environment consists of blood, interstitial fluid, and lymph, which directly bathe and nourish body cells.'
              },
              options: [
                {
                  text: { vi: 'Máu, nước bọt trong khoang miệng và dịch vị dạ dày', en: 'Blood, saliva in the mouth, and stomach digestive juice' },
                  feedback: { vi: 'Nước bọt và dịch vị nằm trong ống tiêu hoá, không thuộc môi trường trong.', en: 'Saliva and stomach juice are in the digestive tract, not the internal environment.' }
                },
                {
                  text: { vi: 'Máu, nước mô và bạch huyết', en: 'Blood, interstitial fluid, and lymph' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Ba dịch này tạo nên môi trường trong bao quanh tế bào.', en: 'Correct! These three fluids form the internal environment.' }
                },
                {
                  text: { vi: 'Nước tiểu trong bàng quang, mồ hôi trên da và nước mắt', en: 'Urine in the bladder, sweat on the skin, and tears' },
                  feedback: { vi: 'Nước tiểu và mồ hôi là chất thải tiết ra ngoài môi trường.', en: 'Urine and sweat are excreted outside the body.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt thành phần môi trường trong và quy tắc đọc chỉ số xét nghiệm an toàn', en: 'Summary of internal environment components and safe blood-test interpretation' }
        },
        keyPoints: [
          {
            text: { vi: 'Môi trường trong gồm máu, nước mô và bạch huyết.', en: 'Internal environment consists of blood, interstitial fluid, and lymph.' },
            svg: picFluids,
            alt: { vi: 'Ba thành phần của môi trường trong', en: 'Three internal environment fluids' }
          },
          {
            text: { vi: 'Cân bằng nội môi giữ glucose, muối, uric acid, pH ổn định.', en: 'Homeostasis keeps glucose, salts, urea, uric acid, and blood pH steady.' },
            svg: picBalance,
            alt: { vi: 'Cân bằng và mất cân bằng nội môi', en: 'Balanced vs imbalanced homeostasis' }
          },
          {
            text: { vi: 'Glucose 3,9–6,4 mmol/L; uric acid nam 210–420, nữ 150–350 μmol/L.', en: 'Normal: glucose 3.9–6.4 mmol/L; uric acid 210–420 (M), 150–350 (F).' },
            svg: picLabTable,
            alt: { vi: 'Bảng khoảng bình thường glucose và uric acid', en: 'Glucose and uric acid reference ranges' }
          }
        ],
        links: [
          {
            lesson: 'b8-excretion',
            note: {
              vi: 'Xem lại cấu tạo thận và quá trình lọc máu tạo nước tiểu giữ ổn định nội môi.',
              en: 'Review kidney structure and blood filtration that maintain internal balance.'
            }
          },
          {
            lesson: 'b8-circulation',
            note: {
              vi: 'Ôn lại cách máu lưu thông trong mạch vận chuyển chất dinh dưỡng và chất thải.',
              en: 'Review how circulating blood carries nutrients and wastes throughout the body.'
            }
          },
          {
            lesson: 'c8-acids-bases',
            note: {
              vi: 'Liên hệ thang pH từ 0 đến 14 để hiểu vì sao pH máu cần giữ ổn định gần trung tính.',
              en: 'Connect the 0–14 pH scale to see why blood pH stays tightly near neutral.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8ho-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Kết quả xét nghiệm glucose máu lúc đói của một người là 5,2 mmol/L (bình thường: 3,9 – 6,4 mmol/L). Nhận xét nào đúng?',
              en: 'A fasting blood glucose test reads 5.2 mmol/L (normal: 3.9 – 6.4 mmol/L). Which statement is right?'
            },
            explain: {
              vi: 'Vì 3,9 ≤ 5,2 ≤ 6,4 mmol/L nên kết quả glucose máu lúc đói nằm trong khoảng bình thường.',
              en: 'Because 5.2 lies between 3.9 and 6.4 mmol/L, the fasting glucose reading is within the normal range.'
            },
            options: [
              {
                text: { vi: 'Chỉ số thấp bất thường vì chưa đạt tới mức 7,0 mmol/L', en: 'Abnormally low because it has not reached 7.0 mmol/L yet' },
                feedback: { vi: '7,0 mmol/L là ngưỡng cảnh báo cao, không phải mức bình thường tối thiểu.', en: '7.0 mmol/L is the high-risk threshold, not a minimum normal level.' }
              },
              {
                text: { vi: 'Nằm trong khoảng bình thường', en: 'Within the normal range' },
                correct: true,
                feedback: { vi: 'Đúng! 5,2 mmol/L nằm gọn trong khoảng 3,9 – 6,4 mmol/L.', en: 'Correct! 5.2 mmol/L sits neatly inside 3.9 – 6.4 mmol/L.' }
              },
              {
                text: { vi: 'Chỉ số cao vượt ngưỡng nên chắc chắn đã mắc bệnh tiểu đường', en: 'Above threshold so the person definitely has diabetes' },
                feedback: { vi: '5,2 mmol/L thấp hơn ngưỡng trên 6,4 mmol/L, không hề cao.', en: '5.2 mmol/L is well below the upper limit of 6.4 mmol/L.' }
              },
              {
                text: { vi: 'Không thể so sánh vì thiếu thông tin giới tính nam hay nữ', en: 'Cannot compare because male or female sex is missing' },
                feedback: { vi: 'Khoảng tham khảo glucose lúc đói (3,9 – 6,4 mmol/L) dùng chung cho cả nam và nữ.', en: 'Fasting glucose (3.9 – 6.4 mmol/L) uses the same range for men and women.' }
              }
            ]
          },
          {
            id: 'b8ho-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Hoa nói: “Uống một cốc nước chanh chua sẽ làm pH máu lập tức hạ xuống thành acid mạnh như nước chanh.” Phát biểu này sai ở đâu?',
              en: 'Hoa says: “Drinking sour lemon juice immediately turns blood strongly acidic like lemon juice.” What is wrong?'
            },
            explain: {
              vi: 'Nhờ cơ chế cân bằng môi trường trong (phổi, thận và hệ đệm trong máu), pH máu luôn được giữ ổn định trong khoảng hẹp hơi kiềm.',
              en: 'Through homeostatic buffers, lungs, and kidneys, blood pH stays tightly regulated in a narrow slightly alkaline range.'
            },
            options: [
              {
                text: { vi: 'Cơ thể tự điều hoà giữ pH máu ổn định trong khoảng hẹp', en: 'The body regulates blood pH tightly in a narrow range' },
                correct: true,
                feedback: { vi: 'Chuẩn! Nhờ cân bằng nội môi, pH máu không đổi mạnh theo vị chua của thức ăn.', en: 'Spot on! Homeostasis keeps blood pH steady regardless of sour drinks.' }
              },
              {
                text: { vi: 'Nước chanh thực chất là dung dịch base mạnh có độ pH lớn hơn 10', en: 'Lemon juice is actually a strong base with a pH above 10' },
                feedback: { vi: 'Nước chanh có tính acid (pH < 7), không phải base.', en: 'Lemon juice is acidic (pH < 7), not basic.' }
              },
              {
                text: { vi: 'Máu không hề có độ pH vì máu không chứa nước hay chất tan', en: 'Blood has no pH at all because it contains no water or solutes' },
                feedback: { vi: 'Huyết tương chứa nhiều nước và chất tan nên máu có độ pH xác định.', en: 'Blood plasma is mostly water with solutes, so blood has a measurable pH.' }
              },
              {
                text: { vi: 'Độ pH máu tăng vọt lên mức kiềm mạnh mỗi khi ta uống nước chua', en: 'Blood pH jumps to strongly alkaline whenever we drink sour juice' },
                feedback: { vi: 'pH máu luôn được giữ ổn định gần trung tính (~7,4), không tăng vọt.', en: 'Blood pH remains tightly regulated near 7.4.' }
              }
            ]
          },
          {
            id: 'b8ho-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu nồng độ uric acid trong máu tăng cao hơn khoảng bình thường kéo dài, cơ thể có nguy cơ nào và cần làm gì?',
              en: 'If blood uric acid stays above normal for a long time, what risk increases and what should the person do?'
            },
            explain: {
              vi: 'Uric acid máu cao kéo dài làm tăng nguy cơ viêm khớp, gout, suy thận. Người có chỉ số bất thường cần gặp bác sĩ để được chẩn đoán và hướng dẫn an toàn.',
              en: 'Persistently high uric acid raises the risk of gout, arthritis, and kidney problems; a doctor should evaluate abnormal results.'
            },
            options: [
              {
                text: { vi: 'Giúp xương khớp dẻo dai hơn nên không cần theo dõi hay khám bệnh', en: 'Makes joints stronger so no follow-up or checkup is needed' },
                feedback: { vi: 'Uric acid cao kéo dài gây lắng đọng tinh thể ở khớp, làm hại khớp chứ không giúp dẻo dai.', en: 'Excess uric acid can form crystals that harm joints.' }
              },
              {
                text: { vi: 'Tăng nguy cơ viêm khớp, gout, suy thận; cần gặp bác sĩ', en: 'Raises gout, arthritis, or kidney risk; see a doctor' },
                correct: true,
                feedback: { vi: 'Đúng! Khi chỉ số bất thường luôn cần gặp bác sĩ, không tự ý dùng thuốc.', en: 'Correct! Always consult a doctor for abnormal lab results.' }
              },
              {
                text: { vi: 'Chỉ cần tự mua thuốc giảm đau về uống hằng ngày là khỏi hẳn', en: 'Simply buy painkillers daily without any medical checkup' },
                feedback: { vi: 'Tuyệt đối không tự mua thuốc; cần bác sĩ chẩn đoán nguyên nhân.', en: 'Never self-medicate; a doctor must evaluate the cause.' }
              }
            ]
          },
          {
            id: 'b8ho-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một phụ nữ có kết quả uric acid máu là 390 μmol/L (Nữ: 150–350 μmol/L; Nam: 210–420 μmol/L). Cách hiểu nào đúng?',
              en: 'A woman’s blood uric acid is 390 μmol/L (Female: 150–350; Male: 210–420 μmol/L). How should this be read?'
            },
            explain: {
              vi: 'Phải đối chiếu đúng khoảng tham khảo theo giới tính: với nữ (150–350 μmol/L), mức 390 μmol/L là cao hơn bình thường và cần gặp bác sĩ.',
              en: 'Always match the sex-specific range: 390 μmol/L exceeds the female upper limit of 350 μmol/L and warrants seeing a doctor.'
            },
            options: [
              {
                text: { vi: 'Bình thường vì 390 μmol/L vẫn nhỏ hơn giới hạn trên 420 μmol/L của nam', en: 'Normal because 390 μmol/L is still below the male upper limit of 420' },
                feedback: { vi: 'Không được lấy khoảng tham khảo của nam để đọc kết quả cho nữ.', en: 'Do not use the male reference range for a female patient.' }
              },
              {
                text: { vi: 'Cao hơn khoảng bình thường của nữ, cần gặp bác sĩ', en: 'Above the female normal range; see a doctor' },
                correct: true,
                feedback: { vi: 'Đúng! 390 > 350 μmol/L là cao hơn ngưỡng nữ, cần bác sĩ kiểm tra.', en: 'Correct! 390 exceeds 350 μmol/L for women and should be checked by a doctor.' }
              },
              {
                text: { vi: 'Thấp hơn khoảng bình thường nên cần ăn thật nhiều thực phẩm giàu đạm', en: 'Below normal so she should eat much more protein-rich food' },
                feedback: { vi: '390 μmol/L lớn hơn 350 μmol/L chứ không hề thấp hơn.', en: '390 μmol/L is above 350 μmol/L, not below.' }
              }
            ]
          },
          {
            id: 'b8ho-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ liên kết hệ tuần hoàn, hệ bài tiết và cân bằng pH máu trên thang pH',
                en: 'Diagram connecting circulation, excretion, and blood pH stability on the pH scale'
              }
            },
            prompt: {
              vi: 'Dựa vào sơ đồ nối hệ tuần hoàn, hệ bài tiết và thang pH, thận góp phần duy trì cân bằng môi trường trong như thế nào?',
              en: 'Based on the diagram linking circulation, excretion, and pH, how do kidneys help keep the internal environment stable?'
            },
            explain: {
              vi: 'Hệ tuần hoàn đưa máu chứa chất thải tới thận; hệ bài tiết (thận) lọc urea, uric acid, nước và muối thừa để giữ thành phần và pH máu ổn định.',
              en: 'Blood carries wastes to the kidneys, which filter urea, uric acid, and excess water and salts to keep blood composition and pH steady.'
            },
            options: [
              {
                text: { vi: 'Lọc bỏ urea, uric acid, muối và nước thừa khỏi máu', en: 'Filter urea, uric acid, extra salt, and water out of blood' },
                correct: true,
                feedback: { vi: 'Đúng! Thận lọc chất thải và giữ ổn định thành phần, pH của máu.', en: 'Correct! Kidneys remove wastes and help keep blood composition and pH steady.' }
              },
              {
                text: { vi: 'Bơm toàn bộ khí CO2 từ phổi ngược trở lại vào các mạch bạch huyết', en: 'Pump all CO2 gas from the lungs back into the lymph vessels' },
                feedback: { vi: 'CO2 được thải ra ngoài qua phổi, không bơm vào bạch huyết.', en: 'CO2 is exhaled by the lungs, not pumped into lymph.' }
              },
              {
                text: { vi: 'Đưa trực tiếp thức ăn chưa tiêu hoá từ dạ dày hoà tan vào máu', en: 'Send undigested food directly from the stomach into blood' },
                feedback: { vi: 'Thức ăn phải được hệ tiêu hoá biến đổi trước khi hấp thụ.', en: 'Food must be digested first before entering blood.' }
              }
            ]
          },
          {
            id: 'b8ho-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Sau bữa ăn nhiều tinh bột, glucose máu tăng tạm thời nhưng ít lâu sau lại trở về khoảng bình thường nhờ đâu?',
              en: 'After a starchy meal, blood glucose rises briefly then returns to normal. What makes this happen?'
            },
            explain: {
              vi: 'Nhờ cơ chế điều hoà môi trường trong (tuyến tuỵ tiết hormone điều chỉnh), tế bào hấp thụ và gan dự trữ phần glucose dư để đường huyết ổn định.',
              en: 'Homeostatic regulation (via pancreatic hormones) prompts cells to take up glucose and the liver to store excess, keeping blood sugar steady.'
            },
            options: [
              {
                text: { vi: 'Cơ thể điều hoà giúp tế bào hấp thụ và dự trữ phần dư', en: 'Body regulation helps cells absorb and store extra glucose' },
                correct: true,
                feedback: { vi: 'Chính xác! Nhờ hormone điều hoà, đường huyết nhanh chóng trở lại mức ổn định.', en: 'Right! Hormonal regulation brings blood glucose back to normal.' }
              },
              {
                text: { vi: 'Toàn bộ glucose bay hơi ra ngoài không khí ngay khi đi qua phổi', en: 'All glucose evaporates into the air as blood passes the lungs' },
                feedback: { vi: 'Glucose là chất tan không bay hơi qua hơi thở.', en: 'Glucose does not evaporate out through the lungs.' }
              },
              {
                text: { vi: 'Tim ngừng đập vài phút để chờ lượng đường trong máu tự giảm dần', en: 'The heart pauses for several minutes until blood sugar drops' },
                feedback: { vi: 'Tim đập liên tục suốt đời, không bao giờ ngừng để hạ đường huyết.', en: 'The heart beats continuously and never pauses to lower sugar.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng cách đọc bảng chỉ số xét nghiệm an toàn vào tình huống gia đình.',
          en: 'Apply safe blood-test interpretation to everyday family situations.'
        },
        questions: [
          {
            id: 'b8ho-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Một người thân đo đường huyết lúc đói (nhịn ăn 8 giờ) thấy chỉ số là 7,6 mmol/L (bình thường 3,9–6,4 mmol/L). Em hãy giải thích ý nghĩa con số này và khuyên bước tiếp theo đúng đắn.',
              en: 'A relative’s 8-hour fasting blood glucose is 7.6 mmol/L (normal 3.9–6.4 mmol/L). Explain what this means and recommend the right next step.'
            },
            explain: {
              vi: '7,6 mmol/L cao hơn khoảng bình thường và vượt ngưỡng 7 mmol/L khi nhịn ăn 8 giờ; cần đến gặp bác sĩ kiểm tra, không tự chẩn đoán hay dùng thuốc.',
              en: '7.6 mmol/L exceeds normal and passes the 7 mmol/L fasting threshold; consult a doctor rather than self-diagnosing or self-medicating.'
            },
            model: {
              vi: 'Chỉ số 7,6 mmol/L cao hơn khoảng bình thường (3,9 – 6,4 mmol/L) và vượt mức 7 mmol/L sau khi nhịn ăn 8 giờ. Nếu kéo dài có thể liên quan nguy cơ tiểu đường, nên cần đến gặp bác sĩ để xét nghiệm lại và tư vấn; không tự chẩn đoán hay tự ý mua thuốc.',
              en: 'A reading of 7.6 mmol/L exceeds the normal range (3.9–6.4 mmol/L) and passes 7 mmol/L after 8 hours of fasting. If persistent, it may signal diabetes risk, so the relative should see a doctor for proper evaluation and never self-medicate.'
            },
            points: [
              { vi: '7,6 mmol/L cao hơn khoảng bình thường (3,9–6,4) và vượt mức 7 mmol/L.', en: '7.6 mmol/L exceeds normal (3.9–6.4) and passes the 7 mmol/L threshold.' },
              { vi: 'Nếu kéo dài có thể liên quan nguy cơ tiểu đường, cần kiểm tra lại.', en: 'If persistent, it may signal diabetes risk and needs medical review.' },
              { vi: 'Cần đến gặp bác sĩ để chẩn đoán chính xác; không tự ý dùng thuốc.', en: 'See a doctor for proper diagnosis; never self-medicate.' }
            ]
          },
          {
            id: 'b8ho-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Vì sao suy giảm chức năng thận kéo dài (bài Hệ bài tiết) lại làm mất cân bằng môi trường trong?',
              en: 'Why does long-term kidney impairment (Excretion lesson) disrupt the body’s internal environment?'
            },
            explain: {
              vi: 'Thận lọc chất thải độc hại và cân bằng nước, muối cho máu; khi thận suy giảm, urea, uric acid và muối thừa tích tụ làm rối loạn nội môi.',
              en: 'Kidneys filter wastes and balance water and salts; when impaired, urea, uric acid, and excess salts accumulate and disturb homeostasis.'
            },
            options: [
              {
                text: { vi: 'Thận không còn tạo ra khí oxygen để cung cấp cho hồng cầu nữa', en: 'Kidneys stop generating oxygen gas to supply red blood cells' },
                feedback: { vi: 'Oxygen được lấy vào cơ thể qua phổi, không phải do thận tạo ra.', en: 'Oxygen enters through the lungs, not the kidneys.' }
              },
              {
                text: { vi: 'Chất thải như urea, uric acid và muối thừa tích tụ trong máu', en: 'Wastes like urea, uric acid, and extra salts build up in blood' },
                correct: true,
                feedback: { vi: 'Đúng! Thận lọc máu yếu đi khiến chất thải tích tụ, làm rối loạn môi trường trong.', en: 'Correct! Reduced filtration lets wastes build up and disturb homeostasis.' }
              },
              {
                text: { vi: 'Thận ngừng tiêu hoá tinh bột nên cơ thể thiếu hoàn toàn glucose', en: 'Kidneys stop digesting starch so the body runs out of glucose' },
                feedback: { vi: 'Tiêu hoá tinh bột là chức năng của hệ tiêu hoá, không phải thận.', en: 'Digesting starch is the digestive system’s role.' }
              }
            ]
          },
          {
            id: 'b8ho-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tế bào trong cơ thể trực tiếp trao đổi chất với thành phần nào của môi trường trong?',
              en: 'Body cells exchange substances directly with which part of the internal environment?'
            },
            explain: {
              vi: 'Nước mô bao quanh tế bào: chất dinh dưỡng, oxygen từ máu qua nước mô vào tế bào; chất thải đi theo chiều ngược lại.',
              en: 'Tissue fluid surrounds cells: nutrients and oxygen pass from blood through it into cells, and wastes go the other way.'
            },
            options: [
              {
                text: { vi: 'Nước mô bao quanh tế bào', en: 'The tissue fluid around the cells' },
                correct: true,
                feedback: { vi: 'Đúng! Nước mô là cầu nối giữa máu và tế bào.', en: 'Right! Tissue fluid links blood and cells.' }
              },
              {
                text: { vi: 'Nước tiểu trong bóng đái', en: 'Urine in the bladder' },
                feedback: { vi: 'Nước tiểu đã ra khỏi môi trường trong, chờ thải ra ngoài.', en: 'Urine has left the internal environment and is waiting to be removed.' }
              },
              {
                text: { vi: 'Không khí trong phế nang', en: 'Air in the alveoli' },
                feedback: { vi: 'Không khí trong phổi không thuộc môi trường trong.', en: 'Air in the lungs is not part of the internal environment.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8ho-r1',
            front: { vi: 'Môi trường trong của cơ thể gồm những thành phần nào?', en: 'What makes up the body’s internal environment?' },
            back: { vi: 'Máu, nước mô và bạch huyết.', en: 'Blood, interstitial fluid, and lymph.' }
          },
          {
            id: 'b8ho-r2',
            front: { vi: 'Cân bằng môi trường trong là gì?', en: 'What is homeostasis?' },
            back: { vi: 'Duy trì sự ổn định của môi trường trong (glucose, muối, urea, uric acid, pH máu...).', en: 'Maintaining stable internal conditions (glucose, salts, urea, uric acid, blood pH).' }
          },
          {
            id: 'b8ho-r3',
            front: { vi: 'Khoảng bình thường của glucose máu lúc đói?', en: 'Normal fasting blood glucose range?' },
            back: { vi: '3,9 – 6,4 mmol/L (nhịn ăn 8 giờ > 7 mmol/L kéo dài có nguy cơ tiểu đường).', en: '3.9 – 6.4 mmol/L (persistent fasting > 7 mmol/L signals diabetes risk).' }
          },
          {
            id: 'b8ho-r4',
            front: { vi: 'Khoảng bình thường của uric acid máu ở nam và nữ?', en: 'Normal blood uric acid range for men and women?' },
            back: { vi: 'Nam: 210 – 420 μmol/L; Nữ: 150 – 350 μmol/L.', en: 'Male: 210 – 420 μmol/L; Female: 150 – 350 μmol/L.' }
          },
          {
            id: 'b8ho-r5',
            front: { vi: 'Khi chỉ số xét nghiệm nằm ngoài khoảng bình thường cần làm gì?', en: 'What should you do if a lab test is outside normal range?' },
            back: { vi: 'Gặp bác sĩ để kiểm tra và tư vấn; không tự chẩn đoán hay tự mua thuốc.', en: 'Consult a doctor for evaluation; never self-diagnose or self-medicate.' }
          },
          {
            id: 'b8ho-r6',
            front: { vi: 'Thận giữ vai trò gì trong cân bằng nội môi?', en: 'How do kidneys help maintain homeostasis?' },
            back: { vi: 'Lọc urea, uric acid, nước và muối thừa từ máu ra nước tiểu, giúp ổn định thành phần và pH máu.', en: 'Filter urea, uric acid, excess water and salts from blood to keep blood steady.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
