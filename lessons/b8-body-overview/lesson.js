/* Lesson: b8-body-overview — Khái quát về cơ thể người (KHTN 8 KNTT · Bài 30). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  var picHook = card([
    '<rect x="14" y="12" width="154" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>',
    '<circle cx="91" cy="38" r="15" fill="#ffedd5" stroke="#9a3412" stroke-width="1.5"/>',
    '<rect x="85" y="53" width="12" height="10" rx="3" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>',
    '<rect x="60" y="63" width="62" height="102" rx="15" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>',
    '<rect x="66" y="70" width="50" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>',
    '<path d="M66 114 Q91 106 116 114" fill="none" stroke="#dc2626" stroke-width="2.8"/>',
    '<rect x="66" y="118" width="50" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>',
    '<rect x="43" y="68" width="13" height="66" rx="6" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>',
    '<rect x="126" y="68" width="13" height="66" rx="6" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>',
    '<rect x="67" y="165" width="18" height="48" rx="7" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>',
    '<rect x="97" y="165" width="18" height="48" rx="7" fill="#ffedd5" stroke="#9a3412" stroke-width="1.2"/>',

    '<line x1="106" y1="38" x2="182" y2="38" stroke="#64748b" stroke-dasharray="3 2"/>',
    T(286, 36, 'Đầu (não bộ)', 'Head (brain)', { size: 12, weight: 700, fill: '#1e293b' }),

    '<line x1="116" y1="88" x2="182" y2="88" stroke="#2563eb" stroke-dasharray="3 2"/>',
    T(286, 84, 'Khoang ngực (tim, phổi)', 'Thoracic (heart, lungs)', { size: 12, weight: 700, fill: '#1d4ed8' }),

    '<line x1="116" y1="114" x2="182" y2="114" stroke="#dc2626" stroke-width="1.6"/>',
    T(286, 118, 'Cơ hoành', 'Diaphragm', { size: 12, weight: 700, fill: '#b91c1c' }),

    '<line x1="116" y1="144" x2="182" y2="144" stroke="#d97706" stroke-dasharray="3 2"/>',
    T(286, 152, 'Khoang bụng (gan, ruột)', 'Abdominal (liver, gut)', { size: 11.5, weight: 700, fill: '#b45309' }),

    '<line x1="115" y1="194" x2="182" y2="194" stroke="#64748b" stroke-dasharray="3 2"/>',
    T(286, 196, 'Tay, chân (cơ, xương)', 'Limbs (muscles, bones)', { size: 12, weight: 700, fill: '#334155' })
  ].join(''), 238);

  var picLayers = card([
    '<rect x="16" y="12" width="368" height="196" rx="14" fill="#fed7aa" stroke="#c2410c" stroke-width="1.5"/>',
    '<rect x="42" y="54" width="316" height="142" rx="11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/>',
    '<rect x="70" y="96" width="260" height="88" rx="8" fill="#fecaca" stroke="#b91c1c" stroke-width="1.4"/>',
    '<rect x="112" y="138" width="176" height="36" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>',
    T(200, 28, '1. Da (ngoài cùng)', '1. Skin (outermost)', { size: 11, weight: 700, fill: '#9a3412' }),
    T(200, 70, '2. Lớp mỡ', '2. Fat layer', { size: 11, weight: 700, fill: '#854d0e' }),
    T(200, 112, '3. Lớp cơ', '3. Muscle layer', { size: 11, weight: 700, fill: '#991b1b' }),
    T(200, 154, '4. Xương', '4. Bone', { size: 11.5, weight: 700, fill: '#1e293b' })
  ].join(''), 220);

  var picCavities = card([
    '<rect x="18" y="18" width="162" height="122" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(99, 44, 'Khoang ngực', 'Thoracic cavity', { size: 13, weight: 700, fill: '#1d4ed8' }),
    T(99, 86, 'Tim · Hai lá phổi', 'Heart · Two lungs', { size: 11.5, fill: '#1e3a8a' }),
    T(99, 120, '(trên cơ hoành)', '(above diaphragm)', { size: 10.5, fill: '#334155' }),

    '<line x1="200" y1="18" x2="200" y2="140" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>',
    T(200, 160, 'Cơ hoành', 'Diaphragm', { size: 11, weight: 700, fill: '#b91c1c' }),

    '<rect x="220" y="18" width="162" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(301, 44, 'Khoang bụng', 'Abdominal cavity', { size: 13, weight: 700, fill: '#b45309' }),
    T(301, 86, 'Dạ dày · Gan · Thận', 'Stomach · Liver · Kidneys', { size: 11, fill: '#78350f' }),
    T(301, 120, '(dưới cơ hoành)', '(below diaphragm)', { size: 10.5, fill: '#334155' })
  ].join(''), 186);

  var picUnified = card([
    '<rect x="86" y="14" width="228" height="44" rx="9" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.5"/>',
    T(200, 34, 'Thần kinh + Nội tiết (điều hoà)', 'Nervous + Endocrine (control)', { size: 11.5, weight: 700, fill: '#5b21b6' }),

    '<line x1="140" y1="58" x2="69" y2="96" stroke="#6d28d9" stroke-width="1.6"/>',
    '<line x1="200" y1="58" x2="200" y2="96" stroke="#6d28d9" stroke-width="1.6"/>',
    '<line x1="260" y1="58" x2="331" y2="96" stroke="#6d28d9" stroke-width="1.6"/>',

    '<rect x="12" y="96" width="114" height="66" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.4"/>',
    T(69, 118, 'Tiêu hoá · Hô hấp', 'Digest · Respire', { size: 10.5, weight: 700, fill: '#166534' }),
    T(69, 146, 'Lấy chất & O2', 'Take food & O2', { size: 10, fill: '#334155' }),

    '<rect x="143" y="96" width="114" height="66" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>',
    T(200, 118, 'Tuần hoàn · Bài tiết', 'Circulate · Excrete', { size: 10.5, weight: 700, fill: '#991b1b' }),
    T(200, 146, 'Chở & lọc thải', 'Carry & filter', { size: 10, fill: '#334155' }),

    '<rect x="274" y="96" width="114" height="66" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>',
    T(331, 118, 'Vận động · Sinh dục', 'Move · Reproduce', { size: 10.5, weight: 700, fill: '#075985' }),
    T(331, 146, 'Cử động & duy trì', 'Move & continue', { size: 10, fill: '#334155' })
  ].join(''), 178);

  var picConnect = card([
    '<rect x="12" y="34" width="110" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(67, 58, 'Hệ tiêu hoá', 'Digestive', { size: 12, weight: 700, fill: '#b45309' }),
    T(67, 94, 'Tạo dinh dưỡng', 'Makes nutrients', { size: 10.5, fill: '#334155' }),

    '<line x1="122" y1="80" x2="142" y2="80" stroke="#dc2626" stroke-width="2.5"/>',
    '<polygon points="140,75 148,80 140,85" fill="#dc2626"/>',

    '<rect x="148" y="34" width="104" height="92" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>',
    T(200, 58, 'Hệ tuần hoàn', 'Circulatory', { size: 12, weight: 700, fill: '#991b1b' }),
    T(200, 94, 'Chở chất & O2', 'Carries to cells', { size: 10.5, fill: '#334155' }),

    '<line x1="252" y1="80" x2="272" y2="80" stroke="#15803d" stroke-width="2.5"/>',
    '<polygon points="270,75 278,80 270,85" fill="#15803d"/>',

    '<rect x="278" y="34" width="110" height="92" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(333, 58, 'Hệ vận động', 'Musculoskeletal', { size: 11.5, weight: 700, fill: '#166534' }),
    T(333, 94, 'Cơ co, đá bóng', 'Muscles sprint', { size: 10.5, fill: '#334155' })
  ].join(''), 156);

  var picSummary = card([
    '<rect x="12" y="14" width="182" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>',
    T(103, 34, '1. Vận động (cơ, xương)', '1. Musculoskeletal', { size: 11, weight: 700, fill: '#1e3a8a' }),

    '<rect x="206" y="14" width="182" height="44" rx="8" fill="#fee2e2" stroke="#dc2626"/>',
    T(297, 34, '2. Tuần hoàn (tim, mạch)', '2. Circulatory', { size: 11, weight: 700, fill: '#991b1b' }),

    '<rect x="12" y="66" width="182" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7"/>',
    T(103, 86, '3. Hô hấp (khí quản, phổi)', '3. Respiratory', { size: 11, weight: 700, fill: '#075985' }),

    '<rect x="206" y="66" width="182" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/>',
    T(297, 86, '4. Tiêu hoá (ống, tuyến)', '4. Digestive', { size: 11, weight: 700, fill: '#92400e' }),

    '<rect x="12" y="118" width="182" height="44" rx="8" fill="#dcfce7" stroke="#15803d"/>',
    T(103, 138, '5. Bài tiết (phổi, thận, da)', '5. Excretory', { size: 11, weight: 700, fill: '#166534' }),

    '<rect x="206" y="118" width="182" height="44" rx="8" fill="#ede9fe" stroke="#6d28d9"/>',
    T(297, 138, '6. Thần kinh & giác quan', '6. Nervous & senses', { size: 11, weight: 700, fill: '#5b21b6' }),

    '<rect x="12" y="170" width="182" height="44" rx="8" fill="#fce7f3" stroke="#be185d"/>',
    T(103, 190, '7. Nội tiết (hormone)', '7. Endocrine', { size: 11, weight: 700, fill: '#9d174d' }),

    '<rect x="206" y="170" width="182" height="44" rx="8" fill="#f1f5f9" stroke="#475569"/>',
    T(297, 190, '8. Sinh dục (nòi giống)', '8. Reproductive', { size: 11, weight: 700, fill: '#334155' })
  ].join(''), 228);

  root.KL.registerLesson({
    id: 'b8-body-overview',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Tim, phổi, dạ dày, não bộ ở đâu trong cơ thể và 8 hệ cơ quan phối hợp ra sao để giữ cơ thể sống khoẻ?',
      en: 'Where do the heart, lungs, stomach, and brain sit, and how do 8 organ systems work together to keep you alive?'
    },
    terms: [
      { vi: 'hệ cơ quan', en: 'organ system' },
      { vi: 'khoang ngực và khoang bụng', en: 'thoracic and abdominal cavities' },
      { vi: 'cơ hoành', en: 'diaphragm' },
      { vi: 'hệ thần kinh và hệ nội tiết', en: 'nervous and endocrine systems' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cô Định', verified: '2026-12-17', title: { vi: 'Các hệ cơ quan trong cơ thể người', en: 'Organ systems of the human body' }, url: 'https://www.youtube.com/watch?v=0ml6j2jsoW0' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Khái quát về cơ thể người', en: 'Overview of the human body' }, url: 'https://www.youtube.com/watch?v=quFS1cVpM_E' },
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-17', title: { vi: 'Bài giảng khái quát cơ thể người', en: 'Lesson on the human body' }, url: 'https://www.youtube.com/watch?v=N3LYbj2_aGk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Human body systems overview (Amoeba Sisters)', en: 'Human body systems overview (Amoeba Sisters)' },
        url: 'https://www.youtube.com/results?search_query=Amoeba+Sisters+human+body+systems+overview'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Thoracic and abdominal cavities and diaphragm', en: 'Thoracic and abdominal cavities and diaphragm' },
        url: 'https://www.youtube.com/results?search_query=thoracic+cavity+abdominal+cavity+diaphragm+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Khi bạn chạy nước rút qua sân trường, chân guồng nhanh, tim đập mạnh, phổi thở dốc và da đổ mồ hôi cùng một lúc.',
          en: 'When you sprint across the schoolyard, your legs pump, heart races, lungs heave, and skin sweats all at once.'
        },
        prompt: {
          vi: 'Vì sao nhiều bộ phận khác nhau trên cơ thể lại thay đổi nhịp nhàng cùng lúc khi chạy?',
          en: 'Why do so many different body parts adjust smoothly together during a sprint?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Sơ đồ cơ thể người gồm đầu, cổ, thân (khoang ngực và khoang bụng ngăn bởi cơ hoành), tay và chân',
            en: 'Schematic human body showing head, neck, trunk (thoracic and abdominal cavities separated by diaphragm), and limbs'
          }
        },
        options: [
          { text: { vi: 'Các hệ cơ quan phối hợp thống nhất dưới sự điều khiển của thần kinh và nội tiết', en: 'Organ systems coordinate as one unit under nervous and endocrine control' } },
          { text: { vi: 'Mỗi cơ quan tự đoán thời điểm cần hoạt động mà không liên hệ với nhau', en: 'Each organ guesses when to work without communicating with others' } },
          { text: 'Xương chân tự bơm máu trực tiếp lên tim và phổi khi ta chạy' && { vi: 'Xương chân tự bơm máu trực tiếp lên tim và phổi khi ta chạy', en: 'Leg bones pump blood directly up to the heart and lungs while running' } },
          { text: { vi: 'Chỉ có hệ vận động hoạt động, tim và phổi chỉ rung theo nhịp bước chân', en: 'Only muscles work; the heart and lungs merely shake from footsteps' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cơ thể người là một khối thống nhất gồm 8 hệ cơ quan phối hợp nhịp nhàng nhờ hệ thần kinh và hệ nội tiết điều hoà.',
          en: 'The human body works as one unified whole of 8 organ systems coordinated by the nervous and endocrine systems.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn từng cơ quan trên sơ đồ cơ thể người, quan sát vị trí của nó so với cơ hoành rồi ghép vào đúng hệ cơ quan.',
          en: 'Select organs on the human body diagram, check their position relative to the diaphragm, and match each to its organ system.'
        },
        widget: 'b8-body-overview/organ-match',
        tasks: [
          {
            id: 'thoracic',
            text: { vi: 'Ghép đúng ít nhất 1 cơ quan nằm trong khoang ngực.', en: 'Match at least 1 organ inside the thoracic cavity.' },
            auto: true
          },
          {
            id: 'abdominal',
            text: { vi: 'Ghép đúng ít nhất 1 cơ quan nằm trong khoang bụng.', en: 'Match at least 1 organ inside the abdominal cavity.' },
            auto: true
          },
          {
            id: 'four',
            text: { vi: 'Ghép đúng ít nhất 4 cơ quan vào đúng hệ cơ quan.', en: 'Correctly match at least 4 organs to their systems.' },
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
                  vi: 'Cơ thể người gồm đầu, cổ, thân, hai tay và hai chân; từ ngoài vào trong có da, lớp mỡ, cơ rồi đến xương.',
                  en: 'The body has head, neck, trunk, arms, and legs; outside to inside lie skin, fat, muscle, and bone.'
                },
                svg: picLayers,
                alt: { vi: 'Các lớp cấu tạo cơ thể từ ngoài vào trong: da, lớp mỡ, cơ, xương', en: 'Body layers from outside to inside: skin, fat layer, muscle, bone' }
              },
              {
                text: {
                  vi: 'Trong thân, cơ hoành ngăn khoang ngực (tim, phổi) với khoang bụng (dạ dày, gan, ruột, thận).',
                  en: 'Inside the trunk, the diaphragm separates the thoracic cavity (heart, lungs) from the abdominal cavity (stomach, liver, gut, kidneys).'
                },
                svg: picCavities,
                alt: { vi: 'Cơ hoành ngăn cách khoang ngực và khoang bụng', en: 'Diaphragm separating thoracic and abdominal cavities' }
              },
              {
                text: {
                  vi: 'Tám hệ cơ quan đảm nhiệm việc riêng nhưng hoạt động thống nhất nhờ hệ thần kinh và hệ nội tiết điều hoà.',
                  en: 'Eight organ systems divide specialized tasks yet act as one unified body under nervous and endocrine control.'
                },
                svg: picUnified,
                alt: { vi: 'Tám hệ cơ quan phối hợp thống nhất dưới sự điều khiển của hệ thần kinh và nội tiết', en: 'Eight organ systems coordinated by nervous and endocrine systems' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Cơ thể người có 8 hệ cơ quan chính: vận động, tuần hoàn, hô hấp, tiêu hoá, bài tiết, thần kinh (cùng các giác quan), nội tiết và sinh dục. Không hệ cơ quan nào hoạt động tách rời.',
              en: 'The human body has 8 major organ systems: musculoskeletal, circulatory, respiratory, digestive, excretory, nervous (with sensory organs), endocrine, and reproductive. No system works alone.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bo-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Bộ phận nào ngăn cách khoang ngực (tim, phổi) với khoang bụng (dạ dày, gan, ruột, thận)?',
                en: 'Which structure separates the thoracic cavity (heart, lungs) from the abdominal cavity (stomach, liver, gut, kidneys)?'
              },
              explain: {
                vi: 'Cơ hoành là tấm cơ ngăn cách khoang ngực ở phía trên với khoang bụng ở phía dưới.',
                en: 'The diaphragm is the muscular sheet separating the upper thoracic cavity from the lower abdominal cavity.'
              },
              options: [
                {
                  text: { vi: 'Xương sườn bảo vệ toàn bộ phần thân trên', en: 'Rib cage protecting the entire upper trunk' },
                  feedback: { vi: 'Xương sườn bao quanh bảo vệ khoang ngực, không phải vách ngăn ngang giữa hai khoang.', en: 'Ribs surround the chest; they are not the horizontal wall between cavities.' }
                },
                {
                  text: { vi: 'Cơ hoành', en: 'The diaphragm' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Cơ hoành ngăn cách khoang ngực phía trên và khoang bụng phía dưới.', en: 'Correct! The diaphragm separates the thoracic and abdominal cavities.' }
                },
                {
                  text: { vi: 'Cột sống chạy dọc phía sau lưng', en: 'The spine running along the back' },
                  feedback: { vi: 'Cột sống là trục nâng đỡ phía sau, không ngăn ngang khoang ngực và khoang bụng.', en: 'The spine supports the back rather than dividing upper and lower cavities.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Bảng tóm tắt 8 hệ cơ quan chính trong cơ thể người', en: 'Summary grid of the 8 major organ systems in the human body' }
        },
        keyPoints: [
          {
            text: { vi: 'Cơ thể gồm đầu, cổ, thân, chi; lớp da, mỡ, cơ, xương.', en: 'Body has head, neck, trunk, limbs; layers are skin, fat, muscle, bone.' },
            svg: picLayers,
            alt: { vi: 'Các lớp da, mỡ, cơ, xương', en: 'Skin, fat, muscle, bone layers' }
          },
          {
            text: { vi: 'Cơ hoành ngăn khoang ngực (tim, phổi) với khoang bụng.', en: 'Diaphragm separates thoracic (heart, lungs) and abdominal cavities.' },
            svg: picCavities,
            alt: { vi: 'Khoang ngực và khoang bụng', en: 'Thoracic and abdominal cavities' }
          },
          {
            text: { vi: 'Tám hệ cơ quan phối hợp nhờ thần kinh và nội tiết.', en: 'Eight organ systems act as one unit under nervous and endocrine control.' },
            svg: picUnified,
            alt: { vi: 'Sự phối hợp thống nhất 8 hệ cơ quan', en: 'Unified coordination of 8 organ systems' }
          }
        ],
        links: [
          {
            lesson: 'b8-movement',
            note: {
              vi: 'Đi sâu vào cấu tạo xương, cơ, khớp và cách giữ tư thế đúng trong hệ vận động.',
              en: 'Explore bones, muscles, joints, and healthy posture in the musculoskeletal system.'
            }
          },
          {
            lesson: 'b8-digestion',
            note: {
              vi: 'Tìm hiểu chi tiết hành trình biến đổi thức ăn và hấp thụ dinh dưỡng của hệ tiêu hoá.',
              en: 'Follow how food is broken down and nutrients are absorbed in the digestive system.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bo-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cơ quan nào dưới đây thuộc hệ bài tiết, giúp lọc chất thải có hại từ máu để thải ra ngoài?',
              en: 'Which organ below belongs to the excretory system, filtering harmful wastes from blood?'
            },
            explain: {
              vi: 'Thận (cùng với phổi và da) thuộc hệ bài tiết, chuyên lọc chất thải có hại từ máu ra ngoài qua nước tiểu.',
              en: 'Kidneys (along with lungs and skin) belong to the excretory system, filtering blood wastes into urine.'
            },
            options: [
              {
                text: { vi: 'Dạ dày co bóp nghiền nhỏ thức ăn', en: 'Stomach churning and mixing food' },
                feedback: { vi: 'Dạ dày thuộc hệ tiêu hoá, không phải hệ bài tiết.', en: 'The stomach belongs to the digestive system.' }
              },
              {
                text: { vi: 'Thận', en: 'Kidneys' },
                correct: true,
                feedback: { vi: 'Đúng! Thận lọc chất thải từ máu để thải ra ngoài qua nước tiểu.', en: 'Correct! Kidneys filter wastes out of blood into urine.' }
              },
              {
                text: { vi: 'Khí quản dẫn không khí vào phổi', en: 'Trachea carrying air to lungs' },
                feedback: { vi: 'Khí quản là đường dẫn khí của hệ hô hấp.', en: 'The trachea is an airway of the respiratory system.' }
              },
              {
                text: { vi: 'Xương đùi nâng đỡ trọng lượng cơ thể', en: 'Femur supporting body weight' },
                feedback: { vi: 'Xương đùi thuộc hệ vận động.', en: 'The femur belongs to the musculoskeletal system.' }
              }
            ]
          },
          {
            id: 'b8bo-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam nói: “Hệ hô hấp chỉ gồm hai lá phổi, còn hệ tiêu hoá vận chuyển oxygen đến các tế bào.” Phát biểu này sai ở điểm nào?',
              en: 'Nam says: “The respiratory system has only two lungs, and the digestive system transports oxygen to cells.” What is wrong?'
            },
            explain: {
              vi: 'Hệ hô hấp gồm cả đường dẫn khí (mũi, họng, thanh quản, khí quản, phế quản) và hai lá phổi; còn hệ tuần hoàn mới vận chuyển oxygen đến tế bào.',
              en: 'The respiratory system includes both airways and lungs, and the circulatory system transports oxygen to cells.'
            },
            options: [
              {
                text: { vi: 'Hệ hô hấp còn có đường dẫn khí, và hệ tuần hoàn chở oxygen', en: 'Airways also belong to respiration, and circulation carries oxygen' },
                correct: true,
                feedback: { vi: 'Chuẩn! Đường dẫn khí dẫn không khí vào phổi, còn máu của hệ tuần hoàn chở O2 tới tế bào.', en: 'Spot on! Airways carry air to lungs, and blood carries O2 to cells.' }
              },
              {
                text: { vi: 'Hệ hô hấp không hề liên quan đến việc trao đổi khí oxygen và khí carbon dioxide', en: 'Respiration has nothing to do with exchanging oxygen and carbon dioxide gases' },
                feedback: { vi: 'Trao đổi O2 và CO2 chính là chức năng cốt lõi của hệ hô hấp.', en: 'Exchanging O2 and CO2 is the core job of respiration.' }
              },
              {
                text: { vi: 'Hệ tiêu hoá chỉ có dạ dày chứ không gồm miệng, ruột non hay các tuyến tiêu hoá', en: 'Digestion has only the stomach without mouth, small intestine, or digestive glands' },
                feedback: { vi: 'Hệ tiêu hoá gồm cả ống tiêu hoá dài từ miệng đến hậu môn và các tuyến tiêu hoá.', en: 'The digestive system includes the full digestive tract and glands.' }
              },
              {
                text: { vi: 'Chỉ có hệ vận động mới cần oxygen, các tế bào của cơ quan khác không dùng', en: 'Only the musculoskeletal system needs oxygen; other organ cells do not use it' },
                feedback: { vi: 'Mọi tế bào sống trong cơ thể đều cần oxygen để hô hấp tế bào.', en: 'Every living cell in the body needs oxygen.' }
              }
            ]
          },
          {
            id: 'b8bo-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì xảy ra khi chạy nhanh nếu hệ tuần hoàn và hệ hô hấp không tăng nhịp hoạt động theo hệ vận động?',
              en: 'What would happen while sprinting if circulation and respiration did not speed up with muscles?'
            },
            explain: {
              vi: 'Khi vận động mạnh, tế bào cơ cần nhiều O2 và chất dinh dưỡng hơn, nên hô hấp và tuần hoàn phải tăng nhịp để cung cấp kịp.',
              en: 'Hard-working muscle cells need more O2 and nutrients, so breathing and heart rate must rise to keep up.'
            },
            options: [
              {
                text: { vi: 'Cơ bắp chạy bền hơn vì tiết kiệm được hoàn toàn lượng máu bơm đi', en: 'Muscles last longer because the heart saves all pumping energy' },
                feedback: { vi: 'Thiếu máu và O2 sẽ làm cơ nhanh mỏi chứ không bền hơn.', en: 'Without extra blood and O2, muscles tire faster.' }
              },
              {
                text: { vi: 'Cơ thiếu oxygen và chất dinh dưỡng nên nhanh mỏi', en: 'Muscles lack oxygen and nutrients and tire quickly' },
                correct: true,
                feedback: { vi: 'Đúng! Cơ đang chạy tiêu thụ năng lượng rất nhanh nên cần tăng nhịp thở và nhịp tim.', en: 'Correct! Sprinting muscles burn energy fast and need faster breathing and heartbeat.' }
              },
              {
                text: { vi: 'Xương tự tạo ra thêm khí oxygen để thay thế hoàn toàn hai lá phổi', en: 'Bones produce extra oxygen gas to replace both lungs completely' },
                feedback: { vi: 'Xương không thể tạo ra khí oxygen thay cho phổi.', en: 'Bones cannot produce oxygen in place of lungs.' }
              },
              {
                text: { vi: 'Da ngừng tiết mồ hôi làm thân nhiệt hạ thấp xuống ngay lập tức', en: 'Skin stops sweating so body temperature drops down immediately' },
                feedback: { vi: 'Đổ mồ hôi mới giúp tản nhiệt khi chạy; ngừng tiết mồ hôi sẽ làm nóng cơ thể.', en: 'Sweating cools the body; stopping sweat would raise temperature.' }
              }
            ]
          },
          {
            id: 'b8bo-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Quan sát lát cắt ngang cánh tay từ ngoài vào trong, thứ tự các lớp cấu tạo đúng là gì?',
              en: 'Looking at a cross-section of an arm from outside to inside, what is the correct order of layers?'
            },
            explain: {
              vi: 'Từ ngoài vào trong, cấu tạo cơ thể gồm da bao bọc ngoài cùng, tiếp đến lớp mỡ dưới da, lớp cơ rồi đến xương.',
              en: 'From outside to inside, the body is layered as skin, subcutaneous fat, muscle, and bone.'
            },
            options: [
              {
                text: { vi: 'Xương → cơ → lớp mỡ → da bao bọc ngoài cùng', en: 'Bone → muscle → fat layer → outer skin' },
                feedback: { vi: 'Đây là thứ tự từ trong ra ngoài, ngược với yêu cầu đề bài.', en: 'That order goes inside to outside, the reverse of what was asked.' }
              },
              {
                text: { vi: 'Da → cơ → xương → lớp mỡ nằm sâu nhất', en: 'Skin → muscle → bone → deepest fat layer' },
                feedback: { vi: 'Lớp mỡ nằm ngay dưới da, bên ngoài lớp cơ và xương.', en: 'The fat layer lies just under skin, outside muscle and bone.' }
              },
              {
                text: { vi: 'Da → lớp mỡ → cơ → xương', en: 'Skin → fat layer → muscle → bone' },
                correct: true,
                feedback: { vi: 'Chính xác! Da ngoài cùng, tiếp đến mỡ, cơ và xương làm khung bên trong.', en: 'Right! Skin outermost, then fat, muscle, and bone inside.' }
              },
              {
                text: { vi: 'Lớp mỡ → da → xương → cơ bắp bên trong', en: 'Fat layer → skin → bone → inner muscle' },
                feedback: { vi: 'Da luôn là lớp bao bọc ngoài cùng của cơ thể.', en: 'Skin is always the outermost protective layer.' }
              }
            ]
          },
          {
            id: 'b8bo-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ phối hợp giữa hệ tiêu hoá, hệ tuần hoàn và hệ vận động khi đá bóng',
                en: 'Diagram linking digestive, circulatory, and musculoskeletal systems during football'
              }
            },
            prompt: {
              vi: 'Quan sát sơ đồ liên kết ba hệ cơ quan: hệ tiêu hoá và hệ tuần hoàn hỗ trợ hệ vận động thế nào khi bạn chơi đá bóng?',
              en: 'Using the diagram, how do the digestive and circulatory systems support the musculoskeletal system during football?'
            },
            explain: {
              vi: 'Hệ tiêu hoá biến đổi thức ăn thành chất dinh dưỡng hấp thụ được, rồi hệ tuần hoàn vận chuyển chất dinh dưỡng cùng O2 đến tế bào cơ.',
              en: 'Digestion breaks food into absorbable nutrients, and circulation carries those nutrients plus O2 to muscle cells.'
            },
            options: [
              {
                text: { vi: 'Hệ tiêu hoá trực tiếp co rút các khớp xương thay cho toàn bộ hệ cơ', en: 'Digestion directly contracts bone joints in place of all skeletal muscles' },
                feedback: { vi: 'Hệ vận động (cơ, xương, khớp) mới trực tiếp thực hiện cử động.', en: 'Muscles and bones directly create movement.' }
              },
              {
                text: { vi: 'Tiêu hoá tạo chất dinh dưỡng, tuần hoàn chở tới tế bào cơ', en: 'Digestion yields nutrients and circulation carries them to muscle cells' },
                correct: true,
                feedback: { vi: 'Đúng! Ba hệ phối hợp chặt chẽ để tế bào cơ có đủ năng lượng chạy đá bóng.', en: 'Correct! The three systems team up to fuel active muscle cells.' }
              },
              {
                text: { vi: 'Hệ tuần hoàn nghiền nát cơm bánh thành đường ngay bên trong buồng tim', en: 'Circulation grinds solid food into sugar right inside the heart chambers' },
                feedback: { vi: 'Nghiền và tiêu hoá thức ăn là nhiệm vụ của hệ tiêu hoá.', en: 'Breaking down food is the job of the digestive system.' }
              },
              {
                text: { vi: 'Ba hệ hoạt động độc lập, không trao đổi chất dinh dưỡng hay khí với nhau', en: 'All three systems act independently without exchanging nutrients or gases' },
                feedback: { vi: 'Các hệ cơ quan luôn liên kết và trao đổi chất với nhau.', en: 'Organ systems constantly depend on and exchange substances with each other.' }
              }
            ]
          },
          {
            id: 'b8bo-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Tuyến tuỵ nằm trong khoang bụng nhưng vẫn điều hoà được nhiều cơ quan ở xa nhờ cơ chế nào?',
              en: 'The pancreas sits in the abdomen yet regulates distant organs. How does it reach them?'
            },
            explain: {
              vi: 'Hệ nội tiết (trong đó có tuyến tuỵ) tiết hormone vào máu; máu của hệ tuần hoàn đưa hormone đến điều hoà các cơ quan đích.',
              en: 'Endocrine glands such as the pancreas release hormones into blood, which the circulatory system delivers to target organs.'
            },
            options: [
              {
                text: { vi: 'Tiết hormone vào máu để hệ tuần hoàn chở tới cơ quan đích', en: 'Releases hormones into blood for circulation to deliver' },
                correct: true,
                feedback: { vi: 'Đúng! Hormone đi theo dòng máu đến khắp cơ thể.', en: 'Correct! Hormones travel through the bloodstream to target organs.' }
              },
              {
                text: { vi: 'Kéo dài các sợi xương mảnh xuyên qua khoang ngực đến tận từng tế bào', en: 'Extends thin bone strands through the chest directly to every cell' },
                feedback: { vi: 'Tuyến tuỵ là tuyến mềm, không có sợi xương kéo dài tới cơ quan khác.', en: 'The pancreas does not send bone strands to other organs.' }
              },
              {
                text: { vi: 'Thổi không khí mang tín hiệu đi theo đường khí quản và phế quản', en: 'Blows air carrying signals along the trachea and bronchial tubes' },
                feedback: { vi: 'Khí quản chỉ dẫn không khí hô hấp, không truyền hormone nội tiết.', en: 'Airways carry air for breathing, not endocrine hormones.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về sự phối hợp các hệ cơ quan vào sinh hoạt hằng ngày.',
          en: 'Apply organ system coordination to everyday activities.'
        },
        questions: [
          {
            id: 'b8bo-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Buổi sáng bạn ăn sáng rồi đạp xe đi học. Kể tên ít nhất 3 hệ cơ quan tham gia và nêu ngắn gọn vai trò phối hợp của từng hệ.',
              en: 'You eat breakfast and cycle to school. Name at least 3 participating organ systems and briefly state how each helps.'
            },
            explain: {
              vi: 'Hệ tiêu hoá cung cấp chất dinh dưỡng, hệ hô hấp lấy O2, hệ tuần hoàn chở chất và O2 tới cơ, hệ vận động đạp xe và hệ thần kinh điều khiển giữ thăng bằng.',
              en: 'Digestion provides nutrients, respiration brings O2, circulation delivers them to muscles, musculoskeletal pedals, and nervous system steers.'
            },
            model: {
              vi: 'Hệ tiêu hoá biến đổi bữa sáng thành chất dinh dưỡng hấp thụ vào máu; hệ hô hấp lấy O2 và hệ tuần hoàn vận chuyển chất dinh dưỡng cùng O2 đến cơ; hệ vận động co cơ đạp xe dưới sự điều khiển giữ thăng bằng của hệ thần kinh.',
              en: 'The digestive system breaks breakfast into nutrients absorbed into blood; respiration takes in O2 and circulation delivers nutrients and O2 to muscles; the musculoskeletal system pedals while the nervous system steers and balances.'
            },
            points: [
              { vi: 'Hệ tiêu hoá biến đổi bữa sáng thành chất dinh dưỡng hấp thụ vào máu.', en: 'Digestive system breaks breakfast into nutrients absorbed into blood.' },
              { vi: 'Hệ hô hấp lấy O2 và hệ tuần hoàn chở chất dinh dưỡng, O2 đến cơ.', en: 'Respiratory system takes in O2; circulation delivers nutrients and O2.' },
              { vi: 'Hệ vận động đạp xe, còn hệ thần kinh điều khiển giữ thăng bằng.', en: 'Musculoskeletal system pedals; nervous system steers and balances.' }
            ]
          },
          {
            id: 'b8bo-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Cặp hệ cơ quan nào giữ vai trò điều khiển và điều hoà hoạt động chung của toàn bộ các hệ cơ quan khác?',
              en: 'Which pair of systems primarily directs and regulates all other organ systems?'
            },
            explain: {
              vi: 'Hệ thần kinh điều khiển nhanh bằng xung thần kinh, còn hệ nội tiết điều hoà qua hormone, giúp cả cơ thể hoạt động thống nhất.',
              en: 'The nervous system directs rapid responses while the endocrine system regulates via hormones, unifying the body.'
            },
            options: [
              {
                text: { vi: 'Hệ tiêu hoá và hệ bài tiết chuyên xử lí thức ăn và lọc thải', en: 'Digestive and excretory systems processing food and filtering wastes' },
                feedback: { vi: 'Hai hệ này phụ trách dinh dưỡng và lọc thải, không điều khiển chung toàn cơ thể.', en: 'Those handle food and waste rather than overall coordination.' }
              },
              {
                text: { vi: 'Hệ thần kinh và hệ nội tiết', en: 'Nervous and endocrine systems' },
                correct: true,
                feedback: { vi: 'Chính xác! Hai hệ này phối hợp điều khiển và điều hoà mọi cơ quan.', en: 'Correct! Together they coordinate and regulate every organ system.' }
              },
              {
                text: { vi: 'Hệ vận động và hệ sinh dục tạo khung nâng đỡ cơ thể', en: 'Musculoskeletal and reproductive systems forming the body frame' },
                feedback: { vi: 'Hệ vận động cử động, hệ sinh dục duy trì nòi giống, không điều hoà chung.', en: 'Those handle movement and reproduction, not overall control.' }
              }
            ]
          },
          {
            id: 'b8bo-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tim và phổi nằm trong khoang nào của cơ thể?',
              en: 'In which body cavity are the heart and lungs?'
            },
            explain: {
              vi: 'Cơ hoành chia khoang ngực ở trên (tim, phổi) và khoang bụng ở dưới (dạ dày, gan, ruột, thận…).',
              en: 'The diaphragm separates the chest cavity above (heart, lungs) from the abdominal cavity below.'
            },
            options: [
              {
                text: { vi: 'Khoang ngực, phía trên cơ hoành', en: 'The chest cavity, above the diaphragm' },
                correct: true,
                feedback: { vi: 'Đúng! Tim và phổi được lồng ngực bảo vệ.', en: 'Right! The rib cage protects the heart and lungs.' }
              },
              {
                text: { vi: 'Khoang bụng, phía dưới cơ hoành', en: 'The abdominal cavity, below the diaphragm' },
                feedback: { vi: 'Khoang bụng chứa dạ dày, gan, ruột, thận.', en: 'The abdomen holds the stomach, liver, intestines and kidneys.' }
              },
              {
                text: { vi: 'Hộp sọ, cùng với não bộ', en: 'The skull, together with the brain' },
                feedback: { vi: 'Hộp sọ chỉ chứa não.', en: 'The skull holds only the brain.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bo-r1',
            front: { vi: 'Các phần chính bên ngoài cơ thể người?', en: 'Main external parts of the human body?' },
            back: { vi: 'Đầu, cổ, thân, hai tay và hai chân.', en: 'Head, neck, trunk, two arms, and two legs.' }
          },
          {
            id: 'b8bo-r2',
            front: { vi: 'Thứ tự các lớp cấu tạo từ ngoài vào trong?', en: 'Order of body layers from outside to inside?' },
            back: { vi: 'Da → lớp mỡ → lớp cơ → xương.', en: 'Skin → fat layer → muscle → bone.' }
          },
          {
            id: 'b8bo-r3',
            front: { vi: 'Bộ phận nào ngăn cách khoang ngực và khoang bụng?', en: 'What separates the thoracic and abdominal cavities?' },
            back: { vi: 'Cơ hoành (trên là tim, phổi; dưới là dạ dày, gan, ruột, thận).', en: 'The diaphragm (heart & lungs above; stomach, liver, gut & kidneys below).' }
          },
          {
            id: 'b8bo-r4',
            front: { vi: 'Kể tên 8 hệ cơ quan chính ở người?', en: 'Name the 8 major human organ systems.' },
            back: { vi: 'Vận động, tuần hoàn, hô hấp, tiêu hoá, bài tiết, thần kinh (và giác quan), nội tiết, sinh dục.', en: 'Musculoskeletal, circulatory, respiratory, digestive, excretory, nervous, endocrine, reproductive.' }
          },
          {
            id: 'b8bo-r5',
            front: { vi: 'Hai hệ cơ quan nào điều khiển, điều hoà cả cơ thể?', en: 'Which two systems regulate the whole body?' },
            back: { vi: 'Hệ thần kinh (xung thần kinh) và hệ nội tiết (hormone).', en: 'The nervous system (nerve signals) and endocrine system (hormones).' }
          },
          {
            id: 'b8bo-r6',
            front: { vi: 'Vai trò chính của hệ bài tiết là gì?', en: 'What is the main role of the excretory system?' },
            back: { vi: 'Lọc các chất thải có hại từ máu (qua thận, phổi, da) và thải ra ngoài.', en: 'Filters harmful wastes from blood (via kidneys, lungs, skin) and removes them.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
