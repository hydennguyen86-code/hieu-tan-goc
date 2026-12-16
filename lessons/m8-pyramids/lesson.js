/* [Gemini] Lô LO-1 — Toán 8 tập hai, Chương X Bài 38–39 (KNTT). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: square pyramid vs square prism of same base and height */
  var picHook = card(
    '<rect x="46" y="54" width="96" height="108" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<polygon points="46,54 74,34 170,34 142,54" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<polygon points="142,54 170,34 170,142 142,162" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>' +
    T(106, 194, 'Lăng trụ (S, h)', 'Prism (S, h)', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<polygon points="236,162 332,162 360,142 264,142" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="298" y1="44" x2="236" y2="162" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="298" y1="44" x2="332" y2="162" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="298" y1="44" x2="360" y2="142" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="298" y1="44" x2="264" y2="142" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>' +
    T(298, 194, 'Hình chóp (S, h)', 'Pyramid (S, h)', { size: 18, weight: 700, fill: '#14532d' }),
    226
  );

  /* 2. Why chain 1: Regular triangular & square pyramids */
  var picTypes = card(
    '<polygon points="36,144 156,144 90,114" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<line x1="94" y1="30" x2="36" y2="144" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="94" y1="30" x2="156" y2="144" stroke="#15803d" stroke-width="2.5"/>' +
    '<line x1="94" y1="30" x2="90" y2="114" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>' +
    T(96, 182, 'Chóp tam giác đều', 'Triangular pyramid', { size: 18, weight: 700, fill: '#14532d' }) +
    '<polygon points="228,144 336,144 362,120 254,120" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line x1="295" y1="30" x2="228" y2="144" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="295" y1="30" x2="336" y2="144" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="295" y1="30" x2="362" y2="120" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="295" y1="30" x2="254" y2="120" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>' +
    T(295, 182, 'Chóp tứ giác đều', 'Square pyramid', { size: 18, weight: 700, fill: '#1e3a8a' }),
    220
  );

  /* 3. Why chain 2: Lateral area S_xq = p * d using net & slant height d */
  var picLateral = card(
    '<rect x="166" y="76" width="68" height="68" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<polygon points="166,76 234,76 200,22" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
    '<polygon points="234,76 234,144 288,110" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
    '<polygon points="166,144 234,144 200,198" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
    '<polygon points="166,76 166,144 112,110" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>' +
    '<line x1="200" y1="22" x2="200" y2="76" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="4 3"/>' +
    T(208, 63, 'd', 'd', { size: 18, weight: 800, fill: '#b91c1c' }) +
    T(200, 224, 'S_xq = p · d (p: nửa chu vi)', 'S_lat = p · d (p: half-perim)', { size: 18, weight: 700, fill: '#9a3412' }),
    256
  );

  /* 4. Why chain 3: Volume V = (1/3) * S * h */
  var picVolume = card(
    '<rect x="28" y="24" width="344" height="82" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 62, 'V = (1/3) · S_đáy · h', 'V = (1/3) · S_base · h', { size: 21, weight: 800, fill: '#065f46' }) +
    '<rect x="28" y="124" width="344" height="72" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 158, 'Bằng 1/3 lăng trụ cùng đáy, cùng h', 'Equals 1/3 of matching prism', { size: 18, weight: 700, fill: '#1e3a8a' }),
    214
  );

  /* 5. Summary map */
  var picSummary = card(
    '<rect x="64" y="14" width="272" height="54" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 44, 'Hình chóp đều (3 & 4 cạnh)', 'Regular pyramids (3 & 4 sides)', { size: 18, weight: 700, fill: '#1e3a8a' }) +
    '<path d="M200 68 V88 M104 88 H296 M104 88 V106 M296 88 V106" fill="none" stroke="#64748b" stroke-width="2.5"/>' +
    '<rect x="14" y="106" width="180" height="106" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>' +
    T(104, 140, 'Diện tích xq', 'Lateral area', { size: 18, weight: 700, fill: '#9a3412' }) +
    T(104, 188, 'S_xq = p · d', 'S_lat = p · d', { size: 19, weight: 700, fill: '#c2410c' }) +
    '<rect x="206" y="106" width="180" height="106" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(296, 140, 'Thể tích', 'Volume', { size: 18, weight: 700, fill: '#047857' }) +
    T(296, 188, 'V = (1/3) · S · h', 'V = (1/3) · S · h', { size: 18, weight: 700, fill: '#065f46' }),
    228
  );

  /* 6. Connect figure: m8-pythagoras connects height h and half-edge a/2 to slant height d */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="114" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Pythagore trong chóp tứ giác đều', 'Pythagoras inside square pyramid', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 102, 'd² = h² + (a / 2)²', 'd² = h² + (a / 2)²', { size: 21, weight: 800, fill: '#1e3a8a' }) +
    '<path d="M200 132 V160 M193 151 L200 160 L207 151" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="164" width="368" height="118" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
    T(200, 198, 'Từ h = 4 cm, a = 6 cm', 'From h = 4 cm, a = 6 cm', { size: 18, weight: 700, fill: '#047857' }) +
    T(200, 252, 'd = √(4² + 3²) = 5 cm', 'd = √(4² + 3²) = 5 cm', { size: 20, weight: 800, fill: '#065f46' }),
    298
  );

  /* 7. Practice find-error figure: confusing height h (4 cm) with slant height d (5 cm) */
  var picHeightSlant = card(
    '<polygon points="94,162 244,162 290,126 140,126" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
    '<line x1="192" y1="32" x2="94" y2="162" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="192" y1="32" x2="244" y2="162" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="192" y1="32" x2="290" y2="126" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<line x1="192" y1="32" x2="192" y2="144" stroke="#059669" stroke-width="3" stroke-dasharray="5 3"/>' +
    '<line x1="192" y1="32" x2="169" y2="162" stroke="#c2410c" stroke-width="3"/>' +
    T(264, 92, 'h = 4', 'h = 4', { size: 18, weight: 700, fill: '#047857', anchor: 'start' }) +
    T(126, 92, 'd = 5', 'd = 5', { size: 18, weight: 700, fill: '#c2410c', anchor: 'end' }) +
    T(169, 192, 'a = 6 cm', 'a = 6 cm', { size: 18, weight: 700, fill: '#1e3a8a' }),
    214
  );

  root.KL.registerLesson({
    id: 'm8-pyramids',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Cần bao nhiêu giấy để dán kín mặt bên một hình chóp đều, và thể tích của nó bằng mấy phần hình lăng trụ cùng đáy?',
      en: 'How much paper covers a regular pyramid’s faces, and how does its volume compare to a matching prism?'
    },
    terms: [
      { vi: 'hình chóp tam giác đều', en: 'regular triangular pyramid' },
      { vi: 'hình chóp tứ giác đều', en: 'regular square pyramid' },
      { vi: 'trung đoạn', en: 'slant height' },
      { vi: 'diện tích xung quanh', en: 'lateral surface area' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Diện tích, thể tích hình chóp tam giác đều', en: 'Area and volume of a triangular pyramid' }, url: 'https://www.youtube.com/watch?v=1fSgBSt-uC8' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16', title: { vi: 'Bài giảng hình chóp tứ giác đều', en: 'Lesson on square pyramids' }, url: 'https://www.youtube.com/watch?v=N8OIuE_ZUhs' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16', title: { vi: 'Hình chóp tam giác đều', en: 'Regular triangular pyramids' }, url: 'https://www.youtube.com/watch?v=SEExAkZfIls' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Diện tích xung quanh và thể tích hình chóp đều', en: 'Surface area and volume of a regular pyramid' },
        url: 'https://www.youtube.com/results?search_query=surface+area+and+volume+of+a+regular+pyramid+grade+8'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Thí nghiệm đổ nước chứng minh V = 1/3 Sh', en: 'Why pyramid volume is one third of prism volume' },
        url: 'https://www.youtube.com/results?search_query=pyramid+volume+one+third+prism+water+demonstration'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con có hai chiếc cốc rỗng cùng đáy hình vuông và cùng chiều cao: một cốc dạng hình lăng trụ đứng và một cốc dạng hình chóp tứ giác đều.',
          en: 'You have two hollow containers with the same square base and height: one is a prism and the other is a square pyramid.'
        },
        prompt: {
          vi: 'Cần đong đầy nước vào cốc hình chóp rồi đổ sang cốc hình lăng trụ mấy lần thì vừa đầy?',
          en: 'How many full pyramids of water does it take to fill the prism to the brim?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Một hình lăng trụ đứng đáy vuông và một hình chóp tứ giác đều có cùng diện tích đáy S và chiều cao h.',
            en: 'A square prism and a square pyramid sharing the same base area S and height h.'
          }
        },
        options: [
          { text: { vi: 'Đúng 3 lần', en: 'Exactly 3 times' } },
          { text: { vi: 'Đúng 2 lần', en: 'Exactly 2 times' } },
          { text: { vi: 'Đúng 4 lần', en: 'Exactly 4 times' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Thể tích hình chóp bằng đúng 1/3 thể tích hình lăng trụ có cùng đáy và cùng chiều cao: V = (1/3) · S · h.',
          en: 'A pyramid’s volume is exactly one third of a prism with the same base and height: V = (1/3) · S · h.'
        }
      },
      explore: {
        intro: {
          vi: 'Đổi giữa chóp tam giác đều và chóp tứ giác đều, chỉnh cạnh đáy a và chiều cao h, rồi mở hình khai triển để quan sát trung đoạn d.',
          en: 'Switch between triangular and square pyramids, adjust base edge a and height h, and unfold the net to see slant height d.'
        },
        widget: 'm8-pyramids/pyramid-builder',
        tasks: [
          { id: 't-switch', text: { vi: 'Đổi sang hình chóp tam giác đều để so sánh số mặt, đỉnh, cạnh.', en: 'Switch to the triangular pyramid to compare faces, vertices, and edges.' }, auto: true },
          { id: 't-edge', text: { vi: 'Thay đổi cạnh đáy a để xem S_xq và V đổi nhanh thế nào.', en: 'Adjust base edge a to see how lateral area and volume respond.' }, auto: true },
          { id: 't-height', text: { vi: 'Tăng chiều cao h và quan sát trung đoạn d luôn lớn hơn h.', en: 'Increase height h and notice slant height d is always greater than h.' }, auto: true },
          { id: 't-net', text: { vi: 'Bấm Đổi 3D / Khai triển để xem các mặt bên tam giác cân.', en: 'Toggle 3D / Net to view the isosceles triangular lateral faces.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Chóp tam giác đều đáy tam giác đều (3 mặt bên); chóp tứ giác đều đáy vuông (4 mặt bên).', en: 'A regular triangular pyramid has a triangular base (3 faces); a square pyramid has a square base (4 faces).' },
                alt: { vi: 'Hình chóp tam giác đều bên trái và hình chóp tứ giác đều bên phải.', en: 'Regular triangular pyramid on the left and regular square pyramid on the right.' },
                svg: picTypes
              },
              {
                text: { vi: 'Trải các mặt bên, đường cao mỗi mặt là trung đoạn d. Diện tích xung quanh là S_xq = p · d.', en: 'Unfolding the lateral faces shows slant height d. Lateral surface area is S_lat = p · d.' },
                alt: { vi: 'Hình khai triển của chóp tứ giác đều với đường trung đoạn d và công thức S_xq = p · d.', en: 'Net of a square pyramid marking slant height d and S_lat = p · d.' },
                svg: picLateral
              },
              {
                text: { vi: 'Thể tích hình chóp đều bằng 1/3 diện tích đáy S nhân chiều cao h: V = (1/3) · S · h.', en: 'Volume of a regular pyramid is 1/3 of base area S times height h: V = (1/3) · S · h.' },
                alt: { vi: 'Công thức thể tích V = (1/3) · S_đáy · h, bằng 1/3 hình lăng trụ cùng đáy và chiều cao.', en: 'Volume formula V = (1/3) · S_base · h, one third of a matching prism.' },
                svg: picVolume
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Dùng chiều cao h để tính S_xq hay dùng trung đoạn d để tính V đều được.** Sai. S_xq dùng trung đoạn d, còn V dùng chiều cao h vuông góc đáy.',
              en: '**You can swap height h and slant height d in the formulas.** Wrong. Lateral area uses slant height d, while volume uses perpendicular height h.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Trong hình chóp tứ giác đều cạnh đáy a, chiều cao h và trung đoạn d tạo tam giác vuông: d² = h² + (a/2)², nên d luôn lớn hơn h.',
              en: 'In a square pyramid with base edge a, height h and slant height d form a right triangle: d² = h² + (a/2)², so d > h.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm8py-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong công thức S_xq = p · d của hình chóp đều, hai chữ p và d lần lượt chỉ đại lượng nào?',
                en: 'In the formula S_lat = p · d for a regular pyramid, what do p and d stand for?'
              },
              explain: {
                vi: 'p là nửa chu vi đáy (tổng các cạnh đáy chia 2) và d là độ dài trung đoạn (đường cao mặt bên).',
                en: 'p is the semi-perimeter of the base and d is the slant height (altitude of a lateral face).'
              },
              options: [
                {
                  text: { vi: 'p là nửa chu vi đáy, d là trung đoạn', en: 'p is base semi-perimeter, d is slant height' },
                  feedback: { vi: 'Chính xác: cộng diện tích các tam giác cân mặt bên cho (1/2) · chu vi đáy · d = p · d.', en: 'Exactly: summing the lateral triangles gives (1/2) · base perimeter · d = p · d.' },
                  correct: true
                },
                {
                  text: { vi: 'p là chu vi đáy, d là chiều cao hình chóp', en: 'p is full base perimeter, d is pyramid height' },
                  feedback: { vi: 'Thiếu hệ số 1/2 của diện tích tam giác và nhầm trung đoạn d với chiều cao h.', en: 'That misses the 1/2 triangle factor and confuses slant height d with height h.' }
                },
                {
                  text: { vi: 'p là diện tích đáy, d là cạnh bên hình chóp', en: 'p is base area, d is lateral edge' },
                  feedback: { vi: 'Diện tích đáy S dùng trong thể tích V, còn diện tích xung quanh cần nửa chu vi đáy và trung đoạn.', en: 'Base area S belongs to volume; lateral area needs semi-perimeter and slant height.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ tóm tắt hình chóp đều với hai công thức S_xq = p · d và V = (1/3) · S · h.',
            en: 'Summary map of regular pyramids with S_lat = p · d and V = (1/3) · S · h.'
          }
        },
        keyPoints: [
          { text: { vi: 'Các mặt bên hình chóp đều là những tam giác cân bằng nhau.', en: 'Lateral faces of a regular pyramid are equal isosceles triangles.' }, svg: picTypes, alt: { vi: 'Hình chóp tam giác đều và hình chóp tứ giác đều.', en: 'Regular triangular and square pyramids.' } },
          { text: { vi: 'Diện tích xung quanh: S_xq = p · d (d là trung đoạn).', en: 'Lateral area: S_lat = p · d (d is slant height).' }, svg: picLateral, alt: { vi: 'Hình khai triển chóp tứ giác đều với trung đoạn d.', en: 'Square pyramid net showing slant height d.' } },
          { text: { vi: 'Thể tích V = (1/3) · S_đáy · h (bằng 1/3 lăng trụ).', en: 'Volume V = (1/3) · S_base · h (one third of prism).' }, svg: picVolume, alt: { vi: 'Công thức thể tích hình chóp V = (1/3) · S_đáy · h.', en: 'Pyramid volume formula V = (1/3) · S_base · h.' } }
        ],
        links: [
          {
            lesson: 'm7-prisms',
            note: {
              vi: 'Ở lớp 7 con đã học V_lăng trụ = S_đáy · h; hình chóp cùng đáy và cùng chiều cao có thể tích bằng đúng một phần ba: V = (1/3) · S_đáy · h.',
              en: 'Grade 7 taught V_prism = S_base · h; a pyramid with the same base and height holds exactly one third: V = (1/3) · S_base · h.'
            }
          },
          {
            lesson: 'm8-pythagoras',
            note: {
              vi: 'Định lí Pythagore giúp tính trung đoạn d từ chiều cao h và cạnh đáy a (d² = h² + (a/2)² với chóp tứ giác đều).',
              en: 'Pythagoras’ theorem links height h and base edge a to slant height d (d² = h² + (a/2)² for a square pyramid).'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm8py-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với định lí Pythagore: một hình chóp tứ giác đều có cạnh đáy a = 6 cm và chiều cao h = 4 cm. Trung đoạn d của hình chóp dài bao nhiêu?',
              en: 'Connecting to Pythagoras: a regular square pyramid has base edge a = 6 cm and height h = 4 cm. What is its slant height d?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ dùng định lí Pythagore tính trung đoạn d = căn bậc hai của (4 bình phương + 3 bình phương) = 5 cm.',
                en: 'Diagram applying Pythagoras to find slant height d = sqrt(4² + 3²) = 5 cm.'
              }
            },
            explain: {
              vi: 'Nửa cạnh đáy là a/2 = 3 cm. Theo Pythagore: d = √(h² + 3²) = √(16 + 9) = 5 cm.',
              en: 'Half the base edge is a/2 = 3 cm. By Pythagoras: d = √(4² + 3²) = √25 = 5 cm.'
            },
            options: [
              {
                text: { vi: '5 cm', en: '5 cm' },
                feedback: { vi: 'Chuẩn xác: bộ ba Pythagore 3–4–5 cho ngay trung đoạn d = 5 cm.', en: 'Spot on: the 3-4-5 right triangle immediately gives slant height d = 5 cm.' },
                correct: true
              },
              {
                text: { vi: '7 cm', en: '7 cm' },
                feedback: { vi: '7 cm là cộng thẳng 4 + 3, quên lấy bình phương rồi khai căn.', en: '7 cm adds 4 + 3 directly instead of taking √(4² + 3²).' }
              },
              {
                text: { vi: '√52 cm', en: '√52 cm' },
                feedback: { vi: '√52 = √(4² + 6²) dùng cả cạnh đáy 6 cm thay vì nửa cạnh đáy 3 cm.', en: '√52 uses the full 6 cm edge instead of half the edge (3 cm).' }
              }
            ]
          },
          {
            id: 'm8py-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Với hình chóp tứ giác đều cạnh đáy a = 6 cm, chiều cao h = 4 cm, trung đoạn d = 5 cm, Bình tính S_xq = 12 · 4 = 48 cm². Bình nhầm ở đâu?',
              en: 'For a square pyramid with base edge 6 cm, height 4 cm, and slant height 5 cm, Binh computes S_lat = 12 · 4 = 48 cm². Where is the error?'
            },
            figure: {
              svg: picHeightSlant,
              alt: {
                vi: 'Hình chóp tứ giác đều ghi rõ cạnh đáy a = 6 cm, chiều cao bên trong h = 4 cm và trung đoạn mặt bên d = 5 cm.',
                en: 'Square pyramid labelling base edge a = 6 cm, inner height h = 4 cm, and slant height d = 5 cm.'
              }
            },
            explain: {
              vi: 'Nửa chu vi đáy p = (4 · 6) : 2 = 12 cm là đúng, nhưng S_xq phải nhân với trung đoạn d = 5 cm, ra 12 · 5 = 60 cm².',
              en: 'Semi-perimeter p = 12 cm is right, but lateral area must use slant height d = 5 cm, giving 12 · 5 = 60 cm².'
            },
            options: [
              {
                text: { vi: 'Dùng chiều cao h = 4 thay cho trung đoạn d = 5; đúng là 60 cm²', en: 'Used height h = 4 instead of slant height d = 5; right answer is 60 cm²' },
                feedback: { vi: 'Rất tinh mắt: mặt bên nghiêng theo trung đoạn d = 5 cm nên S_xq = 12 · 5 = 60 cm².', en: 'Sharp catch: the slanted faces use d = 5 cm, giving S_lat = 12 · 5 = 60 cm².' },
                correct: true
              },
              {
                text: { vi: 'Tính sai nửa chu vi p; phải lấy chu vi 24 cm nhân 4', en: 'Wrong semi-perimeter p; should multiply full perimeter 24 by 4' },
                feedback: { vi: 'Công thức dùng nửa chu vi p = 12 cm là đúng, chỉ nhầm h với d.', en: 'Semi-perimeter p = 12 cm is correct; the mistake is substituting h for d.' }
              },
              {
                text: { vi: 'Quên chia 3 ở cuối giống công thức thể tích', en: 'Forgot to divide by 3 like the volume formula' },
                feedback: { vi: 'Hệ số 1/3 chỉ dùng cho thể tích V, không dùng cho diện tích xung quanh.', en: 'The factor 1/3 belongs only to volume, not lateral surface area.' }
              }
            ]
          },
          {
            id: 'm8py-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính thể tích hình chóp tứ giác đều có cạnh đáy a = 6 cm và chiều cao h = 4 cm.',
              en: 'Calculate the volume of a regular square pyramid with base edge a = 6 cm and height h = 4 cm.'
            },
            explain: {
              vi: 'Diện tích đáy S = 6² = 36 cm². Thể tích V = (1/3) · 36 · 4 = 48 cm³.',
              en: 'Base area S = 6² = 36 cm². Volume V = (1/3) · 36 · 4 = 48 cm³.'
            },
            options: [
              {
                text: { vi: '48 cm³', en: '48 cm³' },
                feedback: { vi: 'Chính xác: V = (1/3) · 36 · 4 = 48 cm³.', en: 'Correct: V = (1/3) · 36 · 4 = 48 cm³.' },
                correct: true
              },
              {
                text: { vi: '144 cm³', en: '144 cm³' },
                feedback: { vi: '144 cm³ là thể tích hình lăng trụ cùng đáy và chiều cao (quên nhân 1/3).', en: '144 cm³ is the prism volume; remember the 1/3 factor.' }
              },
              {
                text: { vi: '60 cm³', en: '60 cm³' },
                feedback: { vi: '60 cm³ dùng nhầm trung đoạn d = 5 cm thay cho chiều cao h = 4 cm.', en: '60 cm³ mistakenly uses slant height 5 cm instead of height 4 cm.' }
              }
            ]
          },
          {
            id: 'm8py-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu giữ nguyên chiều cao h của một hình chóp tứ giác đều nhưng tăng cạnh đáy a lên gấp đôi, thể tích V của hình chóp tăng gấp mấy lần?',
              en: 'If you keep height h fixed on a square pyramid and double its base edge a, how many times larger does its volume V become?'
            },
            explain: {
              vi: 'Cạnh đáy gấp đôi làm diện tích đáy S = a² gấp 4 lần. Giữ nguyên h nên V = (1/3) · S · h cũng gấp 4 lần.',
              en: 'Doubling base edge a quadruples base area S = a². With h fixed, V = (1/3) · S · h becomes 4 times larger.'
            },
            options: [
              {
                text: { vi: 'Gấp 4 lần', en: '4 times larger' },
                feedback: { vi: 'Đúng rồi: diện tích đáy a² tăng 2² = 4 lần nên thể tích tăng 4 lần.', en: 'Right: base area a² scales by 2² = 4, so volume scales by 4.' },
                correct: true
              },
              {
                text: { vi: 'Gấp 2 lần', en: '2 times larger' },
                feedback: { vi: 'Cả hai chiều của đáy vuông đều gấp đôi nên diện tích đáy tăng gấp 4, không phải 2.', en: 'Both dimensions of the square base double, making the base area 4 times larger.' }
              },
              {
                text: { vi: 'Gấp 8 lần', en: '8 times larger' },
                feedback: { vi: 'Gấp 8 lần chỉ xảy ra khi cả cạnh đáy a lẫn chiều cao h cùng gấp đôi.', en: '8 times happens only when height h also doubles.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng diện tích xung quanh và thể tích hình chóp đều vào lều trại và đồ thủ công thực tế.',
          en: 'Apply lateral surface area and volume of regular pyramids to tents and practical craft designs.'
        },
        questions: [
          {
            id: 'm8py-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một chiếc lều dã ngoại dạng hình chóp tứ giác đều có cạnh đáy 3 m và trung đoạn 2,5 m. Bỏ qua mép may, diện tích vải cần để làm 4 mặt bên của lều là bao nhiêu?',
              en: 'A camping tent is a regular square pyramid with base edge 3 m and slant height 2.5 m. Ignoring seams, how much fabric covers its 4 lateral faces?'
            },
            explain: {
              vi: 'Nửa chu vi đáy p = (4 · 3) : 2 = 6 m. Diện tích xung quanh S_xq = p · d = 6 · 2,5 = 15 m².',
              en: 'Base semi-perimeter p = (4 · 3) : 2 = 6 m. Lateral area S_lat = p · d = 6 · 2.5 = 15 m².'
            },
            options: [
              {
                text: { vi: '15 m²', en: '15 m²' },
                feedback: { vi: 'Chính xác: nửa chu vi đáy 6 m nhân trung đoạn 2,5 m được 15 m² vải.', en: 'Correct: semi-perimeter 6 m times slant height 2.5 m equals 15 m².' },
                correct: true
              },
              {
                text: { vi: '30 m²', en: '30 m²' },
                feedback: { vi: '30 m² là nhân chu vi đầy đủ 12 m với 2,5 m, quên hệ số 1/2 của tam giác.', en: '30 m² uses full perimeter 12 m, forgetting the 1/2 triangle factor.' }
              },
              {
                text: { vi: '24 m²', en: '24 m²' },
                feedback: { vi: '24 m² là cộng thêm cả diện tích mặt đáy 9 m², trong khi đề chỉ hỏi 4 mặt bên.', en: '24 m² adds the 9 m² floor, whereas the question asks only for the 4 side walls.' }
              }
            ]
          },
          {
            id: 'm8py-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một chiếc bánh ít lá gai dạng hình chóp tam giác đều có diện tích đáy 30 cm² và chiều cao 6 cm. Thể tích chiếc bánh bằng bao nhiêu?',
              en: 'A pyramid-shaped rice cake has a triangular base of area 30 cm² and height 6 cm. What is its volume?'
            },
            explain: {
              vi: 'Thể tích hình chóp V = (1/3) · S_đáy · h = (1/3) · 30 · 6 = 60 cm³.',
              en: 'Pyramid volume V = (1/3) · S_base · h = (1/3) · 30 · 6 = 60 cm³.'
            },
            options: [
              {
                text: { vi: '60 cm³', en: '60 cm³' },
                feedback: { vi: 'Tốt lắm: V = (1/3) · 30 · 6 = 60 cm³.', en: 'Well done: V = (1/3) · 30 · 6 = 60 cm³.' },
                correct: true
              },
              {
                text: { vi: '180 cm³', en: '180 cm³' },
                feedback: { vi: '180 cm³ là 30 · 6, chưa nhân với hệ số 1/3 của hình chóp.', en: '180 cm³ is 30 · 6 without the pyramid’s 1/3 factor.' }
              },
              {
                text: { vi: '90 cm³', en: '90 cm³' },
                feedback: { vi: '90 cm³ là chia cho 2 thay vì chia cho 3.', en: '90 cm³ divides by 2 instead of 3.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'm8py-r1',
            front: { vi: 'Đáy và mặt bên của hình chóp tam giác đều là hình gì?', en: 'What are the base and lateral faces of a regular triangular pyramid?' },
            back: { vi: 'Đáy là tam giác đều; 3 mặt bên là các tam giác cân bằng nhau.', en: 'Base is an equilateral triangle; 3 lateral faces are congruent isosceles triangles.' }
          },
          {
            id: 'm8py-r2',
            front: { vi: 'Đáy và mặt bên của hình chóp tứ giác đều là hình gì?', en: 'What are the base and lateral faces of a regular square pyramid?' },
            back: { vi: 'Đáy là hình vuông; 4 mặt bên là các tam giác cân bằng nhau.', en: 'Base is a square; 4 lateral faces are congruent isosceles triangles.' }
          },
          {
            id: 'm8py-r3',
            front: { vi: 'Trung đoạn của hình chóp đều là gì?', en: 'What is the slant height of a regular pyramid?' },
            back: { vi: 'Là đường cao kẻ từ đỉnh của mỗi mặt bên (tam giác cân).', en: 'The altitude drawn from the apex on each isosceles lateral face.' }
          },
          {
            id: 'm8py-r4',
            front: { vi: 'Công thức diện tích xung quanh hình chóp đều?', en: 'Formula for lateral surface area of a regular pyramid?' },
            back: { vi: 'S_xq = p · d, với p là nửa chu vi đáy và d là trung đoạn.', en: 'S_lat = p · d, where p is base semi-perimeter and d is slant height.' }
          },
          {
            id: 'm8py-r5',
            front: { vi: 'Công thức thể tích hình chóp đều?', en: 'Formula for the volume of a regular pyramid?' },
            back: { vi: 'V = (1/3) · S_đáy · h, bằng 1/3 thể tích hình lăng trụ cùng đáy và chiều cao.', en: 'V = (1/3) · S_base · h, one third of a matching prism.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
