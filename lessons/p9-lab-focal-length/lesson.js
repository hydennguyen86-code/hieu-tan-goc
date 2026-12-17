(function (root) {
  'use strict';

  var KL = root.KL;
  var S = {
    wrap: function (inner, h) {
      return '<svg viewBox="0 0 400 ' + (h || 220) + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    },
    rect: function (x, y, w, h, rx, fill, stroke, sw) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 8) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 1.5) + '"/>';
    },
    line: function (x1, y1, x2, y2, stroke, sw) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"/>';
    },
    t: function (x, y, vi, en, o) {
      o = o || {};
      return KL.svg.t(x, y, vi, en, {
        size: o.size || 19,
        weight: o.bold ? 700 : (o.weight || 500),
        fill: o.fill || '#0f172a',
        anchor: o.anchor || 'middle'
      });
    }
  };

  var svgHook = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(20, 28, 166, 164, 10, '#fff7ed', '#ea580c', 2) +
    S.t(103, 66, 'Đo thẳng OF', 'Direct OF', { bold: true, fill: '#9a3412', size: 19 }) +
    S.t(103, 122, 'Khó định vị O', 'Hard to find O', { fill: '#7c2d12', size: 19 }) +
    S.rect(214, 28, 166, 164, 10, '#ecfdf5', '#059669', 2) +
    S.t(297, 66, 'Đối xứng 2f', 'Symmetry 2f', { bold: true, fill: '#065f46', size: 19 }) +
    S.t(297, 122, 'f = (d + d\') / 4', 'f = (d + d\') / 4', { fill: '#047857', size: 19 })
  );

  var svgApparatus = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(24, 152, 352, 14, 4, '#64748b', 'none', 0) +
    S.line(34, 104, 366, 104, '#94a3b8', 1.5) +
    S.rect(34, 82, 34, 44, 6, '#fef08a', '#ca8a04', 2) +
    S.rect(96, 74, 18, 60, 3, '#fed7aa', '#ea580c', 2) +
    '<ellipse cx="206" cy="104" rx="11" ry="38" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    S.rect(312, 70, 16, 68, 3, '#e2e8f0', '#334155', 2) +
    S.t(51, 56, 'Đèn', 'Lamp', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(108, 56, 'Vật F', 'Obj F', { bold: true, fill: '#9a3412', size: 19 }) +
    S.t(206, 54, 'TKHT', 'Lens', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(320, 56, 'Màn', 'Screen', { bold: true, fill: '#334155', size: 19 }) +
    S.t(200, 194, 'Giá quang học đồng trục (mm)', 'Coaxial optical bench (mm)', { fill: '#334155', size: 19 })
  );

  var svgSymmetry = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.line(24, 104, 376, 104, '#475569', 2) +
    S.line(200, 40, 200, 168, '#0284c7', 3.5) +
    '<circle cx="130" cy="104" r="4" fill="#0284c7"/>' +
    '<circle cx="270" cy="104" r="4" fill="#0284c7"/>' +
    S.line(60, 104, 60, 58, '#ea580c', 3.5) +
    S.line(340, 104, 340, 150, '#059669', 3.5) +
    S.line(60, 58, 200, 58, '#f59e0b', 2) +
    S.line(200, 58, 340, 150, '#f59e0b', 2) +
    S.line(60, 58, 340, 150, '#0ea5e9', 2) +
    S.t(60, 44, 'd = 2f', 'd = 2f', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(340, 178, 'd\' = 2f', 'd\' = 2f', { bold: true, fill: '#047857', size: 19 }) +
    S.t(130, 130, 'F', 'F', { fill: '#0369a1', size: 19 }) +
    S.t(270, 92, 'F\'', 'F\'', { fill: '#0369a1', size: 19 }) +
    S.t(200, 198, 'h\' = h  ⇒  f = (d + d\') / 4', 'h\' = h  ⇒  f = (d + d\') / 4', { bold: true, fill: '#0f172a', size: 19 })
  );

  var svgConnect = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 162, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(99, 64, 'Bài 8: Thấu kính', 'L8: Lenses', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(99, 114, 'Dựng tia sáng', 'Ray tracing', { size: 19 }) +
    S.t(99, 154, 'd = 2f → h\' = h', 'd = 2f → h\' = h', { size: 19 }) +
    S.line(182, 110, 214, 110, '#0f172a', 3) +
    '<polygon points="218,110 206,103 206,117" fill="#0f172a"/>' +
    S.rect(220, 28, 162, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(301, 64, 'Bài 9: Đo f', 'L9: Measure f', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(301, 114, 'Đo 3 lần lặp', '3 lab trials', { size: 19 }) +
    S.t(301, 154, 'f̄ = (d̄ + d̄\') / 4', 'f̄ = (d̄ + d̄\') / 4', { size: 19 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(75, 72, 'Lắp đồng trục', 'Align bench', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(75, 128, 'Vật chữ F', 'Letter F', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(200, 72, 'Đối xứng', 'Symmetry', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(200, 128, 'd = d\', h\' = h', 'd = d\', h\' = h', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#fef3c7', '#ca8a04', 2) +
    S.t(325, 72, '3 lần đo', '3 trials', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(325, 128, 'Tính f̄', 'Mean f̄', { size: 19 })
  );

  KL.registerLesson({
    id: 'p9-lab-focal-length',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Làm sao đo tiêu cự thấu kính hội tụ mà không cần dò quang tâm nằm sâu trong khối thuỷ tinh?',
      en: 'How do you measure a converging lens focal length without locating the optical centre inside the glass?'
    },
    terms: [
      { vi: 'phương pháp đối xứng', en: 'symmetrical method (Silbermann)' },
      { vi: 'giá quang học đồng trục', en: 'coaxial optical bench' },
      { vi: 'tiêu cự trung bình', en: 'mean focal length' },
      { vi: 'phương pháp hoán vị', en: 'permutation method (Bessel)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Góc Khoa học tự nhiên', verified: '2026-12-17', title: { vi: 'Đo tiêu cự thấu kính hội tụ', en: 'Measuring focal length' }, url: 'https://www.youtube.com/watch?v=V02PURulNZY' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Thực hành đo tiêu cự', en: 'Focal length practical' }, url: 'https://www.youtube.com/watch?v=xgYu-p6lBmA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Các bước đo tiêu cự', en: 'Steps to measure focal length' }, url: 'https://www.youtube.com/watch?v=FVpyPSfLxeU' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Thí nghiệm đo tiêu cự trên giá quang học (tiếng Anh)', en: 'Measuring focal length of a converging lens on an optical bench' },
        url: 'https://www.youtube.com/results?search_query=measuring+focal+length+of+converging+lens+optical+bench+experiment'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Phương pháp đối xứng 2f đo tiêu cự thấu kính (tiếng Anh)', en: 'The 2f symmetrical method for focal length measurement' },
        url: 'https://www.youtube.com/results?search_query=2f+symmetrical+method+converging+lens+focal+length+lab'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con chiếu chùm sáng song song qua thấu kính hội tụ rồi định cầm thước đo thẳng đoạn OF, nhưng quang tâm O nằm sâu bên trong khối kính dày.',
          en: 'You shine parallel rays through a converging lens to measure OF with a ruler, yet optical centre O lies hidden inside the thick glass.'
        },
        prompt: {
          vi: 'Phương pháp đối xứng (Silbermann) giải quyết khó khăn này bằng cách nào?',
          en: 'How does the symmetrical (Silbermann) method solve this problem?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'So sánh đo trực tiếp OF khó định vị quang tâm O với phương pháp đối xứng f = (d + d phẩy)/4.',
            en: 'Comparison between hard direct OF measurement and the symmetrical method f = (d + d\')/4.'
          }
        },
        options: [
          { text: { vi: 'Đo tổng khoảng cách d + d\' từ vật đến màn khi ảnh rõ nét và h\' = h', en: 'Measure total distance d + d\' from object to screen when sharp and h\' = h' } },
          { text: { vi: 'Cắt đôi thấu kính hội tụ ra để chấm bút chì vào giữa quang tâm O', en: 'Saw the converging lens in half to mark optical centre O with a pencil' } },
          { text: { vi: 'Đặt màn chắn ở bất kì vị trí nào vì ảnh luôn rõ nét mọi nơi', en: 'Place the screen anywhere since the image stays sharp everywhere' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Khi d = d\' = 2f thì ảnh thật ngược chiều cao bằng vật (h\' = h) và d + d\' = 4f, nên f = (d + d\') / 4 mà không cần dò quang tâm O.',
          en: 'At d = d\' = 2f, the inverted real image matches object height (h\' = h) and d + d\' = 4f, giving f = (d + d\') / 4 without locating O.'
        }
      },

      explore: {
        intro: {
          vi: 'Kéo khoảng cách vật d và màn chắn d\' trên giá quang học ảo để tìm vị trí đối xứng (ảnh rõ nét, h\' = h) rồi ghi 3 lần đo tính f̄.',
          en: 'Adjust object distance d and screen distance d\' on the virtual optical bench to find symmetry (sharp, h\' = h) and record 3 trials.'
        },
        widget: 'p9-lab-focal-length/optical-bench',
        tasks: [
          {
            id: 'p9lf-t1',
            text: { vi: 'Thử đặt d = 160 mm, d\' = 160 mm để thấy ảnh bị mờ vì chưa tới vị trí hội tụ.', en: 'Check d = 160 mm, d\' = 160 mm to see a blurry image away from focus.' }
          },
          {
            id: 'p9lf-t2',
            text: { vi: 'Chỉnh đến vị trí đối xứng (d = d\' = 200 mm) để ảnh rõ nét, h\' = h và ghi số đo.', en: 'Adjust to symmetry (d = d\' = 200 mm) for a sharp h\' = h image and record it.' }
          },
          {
            id: 'p9lf-t3',
            text: { vi: 'Giải thích vì sao cần lặp lại thí nghiệm thêm 2 lần nữa (tổng 3 lần đo).', en: 'Explain why you repeat the measurement twice more (3 trials total).' }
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
                  vi: 'Bộ dụng cụ (H.9.1): đèn, vật kính mờ chữ F, thấu kính hội tụ, màn chắn, giá quang học đồng trục.',
                  en: 'Apparatus (Fig. 9.1): lamp, frosted-glass F object, converging lens, screen, coaxial optical bench.'
                },
                alt: {
                  vi: 'Bộ dụng cụ thí nghiệm đo tiêu cự bố trí đồng trục trên giá quang học.',
                  en: 'Focal length apparatus aligned coaxially on the optical bench.'
                },
                svg: svgApparatus
              },
              {
                text: {
                  vi: 'Khi d = 2f, ảnh thật ngược chiều tại d\' = 2f với h\' = h, nên f = (d + d\') / 4.',
                  en: 'At d = 2f, the inverted real image forms at d\' = 2f with h\' = h, so f = (d + d\') / 4.'
                },
                alt: {
                  vi: 'Sơ đồ tia sáng phương pháp đối xứng d = d phẩy = 2f và công thức f = (d + d phẩy)/4.',
                  en: 'Ray diagram for symmetrical position d = d\' = 2f and formula f = (d + d\')/4.'
                },
                svg: svgSymmetry
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn: không nhìn thẳng đèn mạnh hay hướng kính hội tụ về Mặt Trời; cầm kính ở vành và kiểm tra dây nguồn trước khi bật.',
              en: 'Safety: never stare at the lamp or aim the lens at the Sun; hold the rim and check power cords first.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p9lf-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong bộ dụng cụ Bài 9, vì sao nên dùng vật sáng hình chữ F trên kính mờ thay vì một chấm tròn nhỏ?',
                en: 'In Lesson 9\'s apparatus, why use an F-shaped frosted-glass object instead of a small round dot?'
              },
              explain: {
                vi: 'Chữ F không đối xứng nên nhìn lên màn ta dễ nhận ra ảnh bị lộn ngược và dễ dùng thước đo chiều cao h\' để so sánh với h.',
                en: 'An asymmetric F makes image inversion immediately obvious and height h\' easy to compare with h.'
              },
              options: [
                { text: { vi: 'Dễ nhận ra ảnh ngược chiều và đo h\'', en: 'Easy to spot inversion and measure h\'' }, correct: true, feedback: { vi: 'Chính xác! Chữ F bất đối xứng giúp kiểm tra ngay ảnh ngược chiều và so sánh h\' = h.', en: 'Correct! The asymmetric F makes checking inversion and h\' = h effortless.' } },
                { text: { vi: 'Chữ F tự phát sáng mạnh nên không cần cắm đèn nguồn sáng', en: 'Letter F glows brightly on its own so no lamp is needed' }, feedback: { vi: 'Vật kính mờ hình chữ F vẫn cần nguồn sáng chiếu từ phía sau.', en: 'The frosted-glass F still requires the lamp behind it.' } },
                { text: { vi: 'Chấm tròn không thể tạo ảnh thật qua bất kì thấu kính hội tụ nào', en: 'A round dot cannot form a real image through any converging lens' }, feedback: { vi: 'Chấm tròn vẫn tạo ảnh thật, nhưng rất khó kiểm tra chiều ảnh và độ cao h\'.', en: 'A dot forms a real image too, just hard to check inversion or height.' } },
                { text: { vi: 'Chữ F làm tăng gấp đôi giá trị tiêu cự danh định của thấu kính', en: 'Letter F doubles the nominal focal length of the lens' }, feedback: { vi: 'Tiêu cự là đặc trưng cố định của thấu kính, không phụ thuộc hình dạng vật.', en: 'Focal length is an intrinsic property of the lens, independent of object shape.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Đo h, dịch đều vật và màn đến ảnh rõ, đo h\'; lặp 3 lần tính f̄ = (d̄ + d̄\') / 4.',
                  en: 'Measure h, move object and screen equally to focus, check h\'; average 3 trials for f̄.'
                },
                alt: {
                  vi: 'Tóm tắt ba bước đo tiêu cự: lắp đồng trục, tìm vị trí đối xứng và đo 3 lần tính trung bình.',
                  en: 'Summary of three steps: align bench, find symmetry, and average 3 trials.'
                },
                svg: svgSummary
              },
              {
                text: {
                  vi: 'Mở rộng (H.9.2): cố định khoảng L, tìm hai vị trí kính cách nhau l, tính f = (L² − l²) / (4L).',
                  en: 'Extension (Fig. 9.2): fix span L, find two sharp lens spots l apart, compute f = (L² − l²) / (4L).'
                },
                alt: {
                  vi: 'Kết nối Bài 8 Thấu kính với Bài 9 Thực hành đo tiêu cự.',
                  en: 'Connecting Lesson 8 Lenses to Lesson 9 Focal Length Lab.'
                },
                svg: svgConnect
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'p9lf-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Ưu điểm nổi bật của phương pháp đối xứng (Silbermann) so với cách đo thẳng đoạn OF bằng chùm sáng song song là gì?',
                en: 'What is the main advantage of Silbermann\'s symmetrical method over measuring OF directly with parallel rays?'
              },
              explain: {
                vi: 'Ta chỉ cần đo tổng khoảng cách (d + d\') giữa vật và màn chắn, không phải dò quang tâm O nằm sâu trong bề dày kính.',
                en: 'You measure total distance (d + d\') between object and screen without locating optical centre O inside the glass.'
              },
              options: [
                { text: { vi: 'Không cần định vị chính xác quang tâm O trong kính', en: 'No need to pinpoint optical centre O inside the glass' }, correct: true, feedback: { vi: 'Đúng rồi! Đo khoảng cách giữa vật và màn giúp loại bỏ sai số do ước lượng quang tâm O.', en: 'Right! Measuring object-to-screen distance avoids guessing where O lies.' } },
                { text: { vi: 'Không cần dùng nguồn sáng, màn chắn hay giá quang học khi thí nghiệm', en: 'Needs no lamp, screen, or optical bench during the experiment' }, feedback: { vi: 'Phương pháp đối xứng vẫn dùng đủ nguồn sáng, vật chữ F, thấu kính, màn và giá quang học.', en: 'Silbermann\'s method uses the lamp, F object, lens, screen, and bench.' } },
                { text: { vi: 'Chỉ cần đo duy nhất một lần là triệt tiêu hoàn toàn mọi sai số', en: 'A single trial completely removes every possible lab error' }, feedback: { vi: 'Vẫn cần lặp lại 3 lần đo và lấy trung bình để giảm sai số ngẫu nhiên.', en: 'You still repeat 3 trials and average to cut random error.' } },
                { text: { vi: 'Đo được cả tiêu cự thấu kính phân kì bằng ảnh thật trên màn chắn', en: 'Also measures diverging lenses via a real image on a screen' }, feedback: { vi: 'Thấu kính phân kì chỉ cho ảnh ảo với vật thật nên không hứng được lên màn.', en: 'Diverging lenses only form virtual images of real objects, never on a screen.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Ba trọng tâm Bài 9: lắp đồng trục với vật chữ F, tìm vị trí đối xứng d = d phẩy = 2f và đo lặp 3 lần tính f trung bình.',
            en: 'Three Lesson 9 pillars: coaxial F setup, symmetrical d = d\' = 2f, and averaging 3 trials.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'Lắp đèn, vật F, kính và màn đồng trục.', en: 'Align lamp, F object, lens, and screen.' },
            alt: { vi: 'Bộ dụng cụ giá quang học.', en: 'Optical bench apparatus.' },
            svg: svgApparatus
          },
          {
            text: { vi: 'Tại d = d\' = 2f: ảnh thật ngược chiều, h\' = h.', en: 'At d = d\' = 2f: inverted real image, h\' = h.' },
            alt: { vi: 'Sơ đồ vị trí đối xứng.', en: 'Symmetrical ray diagram.' },
            svg: svgSymmetry
          },
          {
            text: { vi: 'Đo 3 lần rồi tính f̄ = (d̄ + d̄\') / 4.', en: 'Repeat 3 trials to compute mean f̄.' },
            alt: { vi: 'Đo lặp 3 lần tính trung bình.', en: 'Three repeated trials for mean f.' },
            svg: svgSummary
          },
          {
            text: { vi: 'Không nhìn đèn mạnh hay hướng kính ra Mặt Trời.', en: 'Never stare at the lamp or Sun.' },
            alt: { vi: 'So sánh đo trực tiếp và đối xứng.', en: 'Direct vs symmetrical measurement.' },
            svg: svgHook
          }
        ],
        links: [
          {
            lesson: 'p9-lenses',
            note: {
              vi: 'Ôn lại đường truyền tia sáng đặc biệt và dựng ảnh thật qua thấu kính hội tụ (KHTN 9 Bài 8).',
              en: 'Review special light rays and real-image construction for converging lenses (Science 9 Lesson 8).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'p9lf-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Tìm lỗi sai: Nam tìm được một vị trí ảnh rõ nét đúng 1 lần, không đo chiều cao ảnh h\' rồi kết luận ngay tiêu cự. Quy trình của Nam thiếu gì?',
              en: 'Find the error: Nam finds a sharp image once, skips measuring image height h\', and reports f immediately. What is missing?'
            },
            explain: {
              vi: 'Ảnh rõ nét vẫn có thể xảy ra khi d ≠ d\' (h\' ≠ h); cần đo h\' để xác nhận h\' = h và lặp lại 3 lần để giảm sai số ngẫu nhiên.',
              en: 'Sharp images also form when d ≠ d\' (h\' ≠ h); measure h\' to verify symmetry and repeat 3 trials to cut error.'
            },
            options: [
              { text: { vi: 'Chưa kiểm tra h\' = h và chưa đo lặp 3 lần', en: 'Skipped checking h\' = h and repeating 3 trials' }, correct: true, feedback: { vi: 'Chuẩn xác! Không đo h\' dễ nhầm vị trí không đối xứng, còn đo 1 lần dễ sai số ngẫu nhiên.', en: 'Spot on! Skipping h\' risks non-symmetry, and 1 trial leaves random error.' } },
              { text: { vi: 'Chưa tắt đèn nguồn sáng trước khi đọc số chỉ trên thước đo milimét', en: 'Did not turn off the lamp before reading the millimetre ruler' }, feedback: { vi: 'Đèn cần bật để quan sát ảnh chữ F rõ nét trên màn chắn.', en: 'The lamp stays on so you can verify the sharp F image on the screen.' } },
              { text: { vi: 'Chưa đặt vật chữ F nằm trong khoảng tiêu cự để hứng ảnh ảo trên màn', en: 'Did not put the F inside the focal length to catch a virtual image' }, feedback: { vi: 'Vật trong tiêu cự cho ảnh ảo, không thể hứng được trên màn chắn.', en: 'An object inside f gives a virtual image that cannot appear on a screen.' } },
              { text: { vi: 'Chưa đổi toàn bộ số đo từ đơn vị milimét sang kilômét trước khi chia 4', en: 'Did not convert all millimetre readings into kilometres before dividing' }, feedback: { vi: 'Bảng 9.1 SGK giữ nguyên đơn vị milimét (mm) khi tính f = (d + d\') / 4.', en: 'Textbook Table 9.1 keeps readings directly in millimetres (mm).' } }
            ]
          },
          {
            id: 'p9lf-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Khi ảnh chữ F đang rõ nét tại d = d\' = 200 mm, nếu giữ nguyên vật và thấu kính rồi kéo màn chắn lùi xa thêm 40 mm thì điều gì xảy ra?',
              en: 'With a sharp F image at d = d\' = 200 mm, what happens if you keep object and lens fixed and pull the screen 40 mm back?'
            },
            explain: {
              vi: 'Các tia sáng đã hội tụ tại mặt phẳng d\' = 200 mm rồi loe rộng ra nên ảnh trên màn bị mờ nhoè.',
              en: 'Rays already converged at d\' = 200 mm and diverge afterward, blurring the image on the screen.'
            },
            options: [
              { text: { vi: 'Ảnh bị mờ nhoè vì tia sáng đã hội tụ trước màn', en: 'The image blurs because rays converged before the screen' }, correct: true, feedback: { vi: 'Đúng rồi! Mỗi vị trí vật chỉ có một vị trí màn duy nhất cho ảnh sắc nét.', en: 'Right! Each object position has only one screen plane for sharp focus.' } },
              { text: { vi: 'Ảnh chữ F vẫn sắc nét y hệt như cũ nhưng phóng to hơn hai lần', en: 'The F image stays equally sharp while doubling in height' }, feedback: { vi: 'Ảnh không rõ nét ở mọi vị trí màn; dịch màn lệch đi là ảnh mờ ngay.', en: 'Images are not sharp everywhere; shifting the screen blurs it.' } },
              { text: { vi: 'Ảnh chữ F lật ngược lại thành ảnh cùng chiều với vật sáng', en: 'The F image flips right-side up to match the object orientation' }, feedback: { vi: 'Dịch màn không biến ảnh thật ngược chiều thành ảnh cùng chiều.', en: 'Moving the screen cannot flip a real image upright.' } },
              { text: { vi: 'Tiêu cự của thấu kính hội tụ tự động tăng thêm đúng 40 mm', en: 'The converging lens focal length automatically increases by 40 mm' }, feedback: { vi: 'Tiêu cự của thấu kính cố định, không đổi khi dịch màn chắn.', en: 'Lens focal length is fixed and never changes when moving the screen.' } }
            ]
          },
          {
            id: 'p9lf-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Trong một lần đo đối xứng (ảnh rõ nét, h\' = h), học sinh đọc được d = 202 mm và d\' = 198 mm. Tính tiêu cự f theo công thức f = (d + d\') / 4.',
              en: 'In one symmetrical trial (sharp, h\' = h), a student reads d = 202 mm and d\' = 198 mm. Compute f = (d + d\') / 4.'
            },
            explain: {
              vi: 'Áp dụng công thức phương pháp đối xứng: f = (202 + 198) / 4 = 400 / 4 = 100 mm.',
              en: 'Using the symmetrical formula: f = (202 + 198) / 4 = 400 / 4 = 100 mm.'
            },
            options: [
              { text: { vi: '100 mm', en: '100 mm' }, correct: true, feedback: { vi: 'Chính xác! (202 + 198) / 4 = 100 mm.', en: 'Correct! (202 + 198) / 4 = 100 mm.' } },
              { text: { vi: '200 mm', en: '200 mm' }, feedback: { vi: '200 mm là khoảng cách 2f, con cần chia tổng (d + d\') cho 4 chứ không phải cho 2.', en: '200 mm is 2f; divide (d + d\') by 4 rather than 2.' } },
              { text: { vi: '400 mm', en: '400 mm' }, feedback: { vi: '400 mm là tổng d + d\' = 4f, chưa chia cho 4.', en: '400 mm is d + d\' = 4f before dividing by 4.' } },
              { text: { vi: '50 mm', en: '50 mm' }, feedback: { vi: 'Kiểm tra lại phép chia: 400 / 4 = 100 mm.', en: 'Check the division again: 400 / 4 = 100 mm.' } }
            ]
          },
          {
            id: 'p9lf-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Sau 3 lần đo bằng phương pháp đối xứng, nhóm của Lan thu được d̄ = 240 mm và d̄\' = 240 mm. Giá trị trung bình của tiêu cự f̄ là bao nhiêu?',
              en: 'After 3 symmetrical trials, Lan\'s group finds d̄ = 240 mm and d̄\' = 240 mm. What is the mean focal length f̄?'
            },
            explain: {
              vi: 'f̄ = (d̄ + d̄\') / 4 = (240 + 240) / 4 = 480 / 4 = 120 mm.',
              en: 'f̄ = (d̄ + d̄\') / 4 = (240 + 240) / 4 = 480 / 4 = 120 mm.'
            },
            options: [
              { text: { vi: '120 mm', en: '120 mm' }, correct: true, feedback: { vi: 'Tuyệt vời! (240 + 240) / 4 = 120 mm.', en: 'Great! (240 + 240) / 4 = 120 mm.' } },
              { text: { vi: '240 mm', en: '240 mm' }, feedback: { vi: '240 mm là 2f̄; tiêu cự f̄ chỉ bằng một nửa con số này.', en: '240 mm is 2f̄; focal length f̄ is half of that.' } },
              { text: { vi: '480 mm', en: '480 mm' }, feedback: { vi: '480 mm là tổng d̄ + d̄\' = 4f̄.', en: '480 mm is the sum d̄ + d̄\' = 4f̄.' } },
              { text: { vi: '60 mm', en: '60 mm' }, feedback: { vi: '480 chia 4 bằng 120 mm, không phải 60 mm.', en: '480 divided by 4 equals 120 mm, not 60 mm.' } }
            ]
          },
          {
            id: 'p9lf-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong Bước 2 của quy trình Bài 9 SGK, từ trạng thái đặt vật và màn sát thấu kính, ta di chuyển chúng như thế nào?',
              en: 'In Step 2 of Lesson 9, starting with the object and screen close to the lens, how do you move them?'
            },
            explain: {
              vi: 'Dịch đồng thời cả vật và màn chắn ra xa dần thấu kính những khoảng bằng nhau cho đến khi ảnh chữ F rõ nét trên màn.',
              en: 'Move both object and screen outward from the lens by equal distances until the F image becomes sharp.'
            },
            options: [
              { text: { vi: 'Dịch đồng thời cả hai ra xa những khoảng bằng nhau', en: 'Move both outward together by equal distances' }, correct: true, feedback: { vi: 'Chính xác! Giữ d = d\' suốt quá trình dịch giúp tìm thẳng vị trí đối xứng 2f.', en: 'Correct! Keeping d = d\' leads straight to the 2f symmetrical focus.' } },
              { text: { vi: 'Giữ cố định màn sát thấu kính rồi chỉ kéo riêng đèn nguồn sáng ra xa', en: 'Keep the screen fixed near the lens and move only the lamp away' }, feedback: { vi: 'Màn sát thấu kính sẽ không thể hứng được ảnh đối xứng tại d\' = 2f.', en: 'A screen glued to the lens cannot catch the real image at d\' = 2f.' } },
              { text: { vi: 'Tháo thấu kính ra khỏi giá quang học rồi đo khoảng cách giữa đèn và màn', en: 'Remove the lens from the bench and measure from lamp to screen' }, feedback: { vi: 'Không có thấu kính hội tụ thì không tạo được ảnh thật trên màn.', en: 'Without the converging lens, no real image forms on the screen.' } },
              { text: { vi: 'Đặt vật và màn cùng ở một phía của thấu kính hội tụ rồi dịch vào nhau', en: 'Place both object and screen on the same side of the converging lens' }, feedback: { vi: 'Ảnh thật nằm ở phía đối diện với vật qua thấu kính hội tụ.', en: 'A real image forms on the opposite side of the converging lens from the object.' } }
            ]
          },
          {
            id: 'p9lf-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnect,
              alt: {
                vi: 'Sơ đồ liên hệ Bài 8 Thấu kính (dựng ảnh tại d = 2f) với Bài 9 Thực hành đo tiêu cự.',
                en: 'Diagram connecting Lesson 8 Lenses (ray tracing at d = 2f) with Lesson 9 Focal Length Lab.'
              }
            },
            prompt: {
              vi: 'Liên hệ Bài 8 (Thấu kính): khi đặt vật sáng AB vuông góc trục chính tại d = 2f, ảnh A\'B\' qua thấu kính hội tụ có đặc điểm gì?',
              en: 'Linking Lesson 8 (Lenses): placing object AB perpendicular to the axis at d = 2f produces what image A\'B\'?'
            },
            explain: {
              vi: 'Theo quy tắc dựng ảnh ở Bài 8, vật ở d = 2f luôn cho ảnh thật, ngược chiều, ở d\' = 2f và có chiều cao h\' = h.',
              en: 'By Lesson 8 ray tracing, an object at d = 2f forms an inverted real image at d\' = 2f with h\' = h.'
            },
            options: [
              { text: { vi: 'Ảnh thật, ngược chiều, ở d\' = 2f và h\' = h', en: 'Real, inverted image at d\' = 2f with h\' = h' }, correct: true, feedback: { vi: 'Đúng rồi! Chính tính chất đặc biệt này của Bài 8 là cơ sở của phương pháp đo đối xứng Bài 9.', en: 'Right! This exact Lesson 8 property is the foundation of Lesson 9\'s symmetrical method.' } },
              { text: { vi: 'Ảnh ảo, cùng chiều với vật và lớn hơn vật gấp hai lần kích thước', en: 'Virtual, upright image twice as large as the object' }, feedback: { vi: 'Ảnh ảo cùng chiều chỉ xuất hiện khi vật nằm trong khoảng tiêu cự (d < f).', en: 'An upright virtual image only appears when the object is inside f (d < f).' } },
              { text: { vi: 'Ảnh thật, ngược chiều nhưng nằm gọn ngay tại tiêu điểm F\' của thấu kính', en: 'Real, inverted image located right at the focal point F\'' }, feedback: { vi: 'Ảnh chỉ nằm tại tiêu điểm F\' khi vật ở rất xa (chùm tia tới song song).', en: 'Images form at F\' only for very distant objects (parallel rays).' } },
              { text: { vi: 'Ảnh thật, cùng chiều với vật và nằm ở khoảng cách d\' = f', en: 'Real, upright image located at distance d\' = f' }, feedback: { vi: 'Ảnh thật qua thấu kính hội tụ luôn ngược chiều với vật, không cùng chiều.', en: 'Real images through a converging lens are always inverted, never upright.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng phương pháp đo tiêu cự và quy tắc an toàn quang học vào tình huống thực tế ở phòng thí nghiệm.',
          en: 'Apply focal-length measurement and optics safety rules to practical lab situations.'
        },
        questions: [
          {
            id: 'p9lf-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhóm con được giao kiểm tra một thấu kính hội tụ mất nhãn có tiêu cự thật khoảng 150 mm. Để tìm được vị trí đối xứng, giá quang học cần dài tối thiểu khoảng bao nhiêu?',
              en: 'Your group must test an unlabeled converging lens with focal length ~150 mm. Roughly how long must the optical bench be for the symmetrical method?'
            },
            explain: {
              vi: 'Tại vị trí đối xứng, khoảng cách từ vật đến màn chắn là d + d\' = 4f = 4 × 150 = 600 mm (60 cm), nên giá quang học phải dài hơn 600 mm.',
              en: 'At symmetry, object-to-screen distance is d + d\' = 4f = 4 × 150 = 600 mm (60 cm), so the bench must exceed 600 mm.'
            },
            options: [
              { text: { vi: 'Trên 600 mm vì cần khoảng cách d + d\' = 4f', en: 'Over 600 mm because symmetry needs d + d\' = 4f' }, correct: true, feedback: { vi: 'Chuẩn xác! 4 × 150 mm = 600 mm, cộng thêm chỗ đặt đèn nguồn sáng ở đầu giá.', en: 'Spot on! 4 × 150 mm = 600 mm, plus room for the lamp.' } },
              { text: { vi: 'Chỉ cần khoảng 150 mm vì vật và màn đặt sát ngay cạnh nhau', en: 'Only about 150 mm since object and screen sit side by side' }, feedback: { vi: '150 mm chỉ bằng 1f, không đủ để đạt vị trí đối xứng 4f = 600 mm.', en: '150 mm is only 1f, far too short for the 4f = 600 mm span.' } },
              { text: { vi: 'Khoảng 300 mm vì chỉ cần đặt vật và màn cách nhau đúng 2f', en: 'About 300 mm because object and screen sit 2f apart' }, feedback: { vi: '2f mới là khoảng cách từ vật đến thấu kính; từ vật đến màn là d + d\' = 4f.', en: '2f is object-to-lens; object-to-screen is d + d\' = 4f.' } },
              { text: { vi: 'Độ dài giá quang học bao nhiêu cũng được vì luôn có ảnh rõ', en: 'Any bench length works because a sharp image always appears' }, feedback: { vi: 'Nếu khoảng cách giữa vật và màn nhỏ hơn 4f thì không thể tạo ảnh thật rõ nét.', en: 'If object-to-screen distance is under 4f, no real image can form.' } }
            ]
          },
          {
            id: 'p9lf-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Buổi trưa nắng gắt, một bạn định mang thấu kính hội tụ ra sân trường hướng thẳng về phía Mặt Trời và ghé mắt nhìn qua kính để ước lượng tiêu cự. Em cần nhắc điều gì?',
              en: 'At bright noon, a friend wants to take a converging lens outside, aim it at the Sun, and look through it to estimate f. What should you warn?'
            },
            explain: {
              vi: 'Thấu kính hội tụ tập trung năng lượng ánh sáng Mặt Trời vào một điểm rất nóng, nhìn qua kính có thể gây hỏng mắt nghiêm trọng.',
              en: 'A converging lens focuses intense sunlight to a hot spot; looking through it can permanently damage eyesight.'
            },
            options: [
              { text: { vi: 'Tuyệt đối không nhìn qua kính hướng về Mặt Trời vì hỏng mắt', en: 'Never look through a lens aimed at the Sun—it damages eyes' }, correct: true, feedback: { vi: 'Rất đúng! Luôn dùng đèn nguồn sáng trong phòng thí nghiệm và không bao giờ nhìn Mặt Trời qua kính.', en: 'Right! Use the lab lamp and never view the Sun through any lens.' } },
              { text: { vi: 'Chỉ cần nhắm một mắt lại rồi nhìn bằng mắt còn lại là an toàn', en: 'Just close one eye and look with the other to stay safe' }, feedback: { vi: 'Không được nhìn Mặt Trời qua thấu kính hội tụ bằng bất kì mắt nào.', en: 'Never look at the Sun through a converging lens with either eye.' } },
              { text: { vi: 'Ánh sáng Mặt Trời qua thấu kính hội tụ sẽ tự dịu mát hơn bình thường', en: 'Sunlight passing through a converging lens becomes cooler and softer' }, feedback: { vi: 'Ngược lại, thấu kính hội tụ gom năng lượng ánh sáng lại làm nhiệt độ tại tiêu điểm tăng rất cao.', en: 'On the contrary, converging lenses concentrate light energy and heat intensely.' } },
              { text: { vi: 'Nên đặt tay sát tiêu điểm giữa trưa nắng để đo nhiệt độ bằng da', en: 'Hold your hand right at the focal spot at noon to feel it' }, feedback: { vi: 'Điểm hội tụ ánh nắng Mặt Trời có thể gây bỏng da hoặc bốc cháy giấy khô.', en: 'Focused sunlight can burn skin or ignite dry paper.' } }
            ]
          },
          {
            id: 'p9lf-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Trong tủ phòng thí nghiệm có một thấu kính hội tụ bị mờ nhãn tiêu cự. Hãy nêu ngắn gọn quy trình đo lại tiêu cự bằng phương pháp đối xứng và một lưu ý an toàn.',
              en: 'A converging lens in the lab cabinet has a faded label. Briefly outline how to measure its focal length using the symmetrical method and state one safety rule.'
            },
            explain: {
              vi: 'Áp dụng đủ 3 bước SGK: đo h, dịch đồng thời vật và màn tìm vị trí rõ nét h\' = h, đo 3 lần tính f̄ = (d̄ + d̄\') / 4, kèm an toàn quang học.',
              en: 'Follow all 3 textbook steps: measure h, move object and screen equally until sharp with h\' = h, average 3 trials, plus optics safety.'
            },
            points: [
              { vi: 'Đo h của vật chữ F và lắp đồng trục trên giá quang học.', en: 'Measure F object height h and align all parts coaxially.' },
              { vi: 'Dịch đồng thời vật và màn tới ảnh rõ nét, kiểm tra h\' = h, ghi d và d\'.', en: 'Move object and screen equally until sharp, check h\' = h, record d and d\'.' },
              { vi: 'Đo 3 lần, tính f̄ = (d̄ + d̄\') / 4; không nhìn thẳng đèn hay Mặt Trời.', en: 'Repeat 3 times, compute f̄ = (d̄ + d̄\') / 4; avoid staring at lamp or Sun.' }
            ],
            model: {
              vi: 'Đo chiều cao h của vật chữ F rồi lắp đèn, vật, thấu kính và màn đồng trục. Dịch đồng thời vật và màn ra xa những khoảng bằng nhau đến khi ảnh rõ nét và h\' = h, ghi d, d\'. Lặp đủ 3 lần rồi tính f̄ = (d̄ + d̄\') / 4. Cầm kính ở vành và không nhìn thẳng nguồn sáng.',
              en: 'Measure F height h and align lamp, object, lens, and screen coaxially. Move object and screen outward equally until sharp with h\' = h, then record d and d\'. Repeat 3 trials to find f̄ = (d̄ + d̄\') / 4. Hold the lens by its rim and never stare into the lamp.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'p9lf-r1',
            front: { vi: 'Vị trí đối xứng (Silbermann)', en: 'Symmetrical position (Silbermann)' },
            back: { vi: 'd = d\' = 2f; ảnh thật, ngược chiều, rõ nét và cao bằng vật (h\' = h).', en: 'd = d\' = 2f; sharp inverted real image matching object height (h\' = h).' }
          },
          {
            id: 'p9lf-r2',
            front: { vi: 'Công thức đo tiêu cự đối xứng', en: 'Symmetrical focal length formula' },
            back: { vi: 'f = (d + d\') / 4; tính trung bình f̄ = (d̄ + d̄\') / 4 sau 3 lần đo.', en: 'f = (d + d\') / 4; average f̄ = (d̄ + d̄\') / 4 across 3 trials.' }
          },
          {
            id: 'p9lf-r3',
            front: { vi: 'Vì sao phải đo lặp lại 3 lần?', en: 'Why repeat 3 trials?' },
            back: { vi: 'Để lấy giá trị trung bình d̄, d̄\', giúp giảm sai số ngẫu nhiên khi chỉnh nét và đọc thước.', en: 'Averaging d̄ and d̄\' reduces random errors in focusing and ruler reading.' }
          },
          {
            id: 'p9lf-r4',
            front: { vi: 'Ưu điểm Silbermann vs đo thẳng OF', en: 'Silbermann vs direct OF' },
            back: { vi: 'Không cần xác định chính xác quang tâm O nằm sâu trong bề dày thấu kính.', en: 'Avoids pinpointing optical centre O hidden inside the glass thickness.' }
          },
          {
            id: 'p9lf-r5',
            front: { vi: 'Phương pháp hoán vị (Bessel, mở rộng)', en: 'Permutation method (Bessel)' },
            back: { vi: 'Cố định khoảng cách L > 4f, tìm 2 vị trí thấu kính cách nhau l: f = (L² − l²) / (4L).', en: 'Fix distance L > 4f, find 2 sharp lens positions l apart: f = (L² − l²) / (4L).' }
          },
          {
            id: 'p9lf-r6',
            front: { vi: 'An toàn thực hành quang học', en: 'Optics lab safety' },
            back: { vi: 'Không nhìn thẳng đèn mạnh hay chĩa kính về Mặt Trời; cầm kính ở vành hoặc giá đỡ.', en: 'Never stare at bright lamps or aim lens at the Sun; hold by the rim.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
