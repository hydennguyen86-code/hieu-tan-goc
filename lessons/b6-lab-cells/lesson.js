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
    S.rect(20, 28, 166, 164, 10, '#fef2f2', '#dc2626', 2) +
    S.t(103, 68, 'Miếng hành dày', 'Thick slice', { bold: true, fill: '#991b1b', size: 19 }) +
    S.t(103, 122, 'Tối đen, mờ', 'Dark, blurry', { fill: '#7f1d1d', size: 19 }) +
    S.rect(214, 28, 166, 164, 10, '#f0fdf4', '#16a34a', 2) +
    S.t(297, 68, 'Lớp biểu bì mỏng', 'Thin peel', { bold: true, fill: '#166534', size: 19 }) +
    S.t(297, 122, 'Sáng rõ tế bào', 'Clear cells', { fill: '#14532d', size: 19 })
  );

  var svgOnionSlide = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#eff6ff', '#2563eb', 2) +
    S.t(103, 62, 'Làm tiêu bản', 'Prepare slide', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(103, 108, 'Lột biểu bì mỏng', 'Peel thin layer', { size: 19 }) +
    S.t(103, 152, 'Trượt lamen, thấm', 'Slide coverslip', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(297, 62, 'Soi kính hiển vi', 'Microscope', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(297, 108, '10x trước, rồi 40x', '10x then 40x', { size: 19 }) +
    S.t(297, 152, 'Thấy thành, nhân', 'Wall & nucleus', { size: 19 })
  );

  var svgFishEgg = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#fefce8', '#ca8a04', 2) +
    S.t(103, 62, 'Trứng cá', 'Fish egg', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(103, 108, 'Đĩa petri + nước', 'Petri + water', { size: 19 }) +
    S.t(103, 152, 'Mắt / kính lúp', 'Eye / magnifier', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#ede9fe', '#7c3aed', 2) +
    S.t(297, 62, 'So sánh nhanh', 'Quick compare', { bold: true, fill: '#5b21b6', size: 19 }) +
    S.t(297, 108, 'Hành có thành', 'Onion: wall', { size: 19 }) +
    S.t(297, 152, 'Trứng cá lớn hơn', 'Egg is larger', { size: 19 })
  );

  var svgUniMulti = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(103, 62, 'Đơn bào (1 tế bào)', 'Unicellular', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(103, 108, 'Trùng roi, giày', 'Euglena, etc.', { size: 19 }) +
    S.t(103, 152, 'Nước ao, 10x–40x', 'Pond, 10x–40x', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#fce7f3', '#db2777', 2) +
    S.t(297, 62, 'Đa bào (nhiều)', 'Multicellular', { bold: true, fill: '#9d174d', size: 19 }) +
    S.t(297, 108, 'Cơ quan thực vật', 'Plant organs', { size: 19 }) +
    S.t(297, 152, 'Hệ cơ quan người', 'Human systems', { size: 19 })
  );

  var svgCoverslip = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(40, 134, 320, 22, 4, '#cbd5e1', '#475569', 2) +
    '<ellipse cx="180" cy="128" rx="44" ry="12" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>' +
    S.line(136, 134, 232, 68, '#0f172a', 4) +
    S.t(200, 44, 'Trượt lamen nghiêng từ một cạnh', 'Lower coverslip at an angle', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(200, 186, 'Tránh bọt khí che mẫu vật', 'Avoid trapped air bubbles', { size: 19, fill: '#334155' })
  );

  var svgConnect = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 162, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(99, 64, 'Kính lúp (Bài 3)', 'Magnifier (L3)', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(99, 114, 'Trứng cá lớn', 'Large fish egg', { size: 19 }) +
    S.t(99, 154, 'Phóng đại nhỏ', 'Low zoom', { size: 19 }) +
    S.line(182, 110, 214, 110, '#0f172a', 3) +
    '<polygon points="218,110 206,103 206,117" fill="#0f172a"/>' +
    S.rect(220, 28, 162, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(301, 64, 'Kính hiển vi', 'Microscope', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(301, 114, 'Hành, nước ao', 'Onion, pond', { size: 19 }) +
    S.t(301, 154, '10x rồi 40x', '10x then 40x', { size: 19 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(75, 72, 'Tiêu bản', 'Slide prep', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(75, 128, 'Mỏng, sạch', 'Thin, clean', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(200, 72, 'Quan sát', 'Observe', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(200, 128, '10x → 40x', '10x → 40x', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#fef3c7', '#ca8a04', 2) +
    S.t(325, 72, 'Phân biệt', 'Compare', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(325, 128, 'Đơn / đa bào', 'Uni / multi', { size: 19 })
  );

  KL.registerLesson({
    id: 'b6-lab-cells',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao phải lột lớp vảy hành thật mỏng và soi ở 10x trước khi chuyển sang 40x?',
      en: 'Why peel a paper-thin onion layer and focus at 10x before switching to 40x?'
    },
    terms: [
      { vi: 'lam kính', en: 'glass slide' },
      { vi: 'lamen', en: 'coverslip' },
      { vi: 'cơ thể đơn bào', en: 'unicellular organism' },
      { vi: 'cơ thể đa bào', en: 'multicellular organism' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lời giải', verified: '2026-12-17', title: { vi: 'Quan sát và phân biệt tế bào', en: 'Observing cells' }, url: 'https://www.youtube.com/watch?v=IYN36OJlYW4' },
      { kind: 'video', lang: 'vi', source: 'PHC', verified: '2026-12-17', title: { vi: 'Tế bào vảy hành dưới kính hiển vi', en: 'Onion cells under a microscope' }, url: 'https://www.youtube.com/watch?v=DWvzw_P8aNI' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-12-17', title: { vi: 'Cơ thể đơn bào, đa bào', en: 'Single-celled and multicellular' }, url: 'https://www.youtube.com/watch?v=kIWPeYMFq1g' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Cách làm tiêu bản vảy hành soi kính hiển vi (tiếng Anh)', en: 'How to prepare an onion epidermis wet mount slide' },
        url: 'https://www.youtube.com/results?search_query=how+to+prepare+onion+epidermis+wet+mount+slide+microscope'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát sinh vật đơn bào nước ao dưới kính hiển vi (tiếng Anh)', en: 'Pond water microorganisms under microscope' },
        url: 'https://www.youtube.com/results?search_query=pond+water+unicellular+organisms+under+microscope'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con cắt hẳn một miếng hành dày đặt lên lam kính rồi soi kính hiển vi, nhưng cả trường nhìn đều tối om.',
          en: 'You place a thick chunk of onion onto a slide under a microscope, yet the view is completely dark.'
        },
        prompt: {
          vi: 'Vì sao không nhìn thấy rõ từng tế bào khi mẫu vảy hành quá dày?',
          en: 'Why can you not see clear individual cells when the onion piece is too thick?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'So sánh miếng hành dày bị tối mờ với lớp biểu bì hành mỏng sáng rõ từng tế bào.',
            en: 'Comparison between a dark thick onion slice and a clear thin epidermis peel.'
          }
        },
        options: [
          { text: { vi: 'Ánh sáng khó đi xuyên qua nhiều lớp tế bào chồng lên nhau', en: 'Light cannot pass cleanly through stacked cell layers' } },
          { text: { vi: 'Tế bào hành tây chỉ xuất hiện khi nhúng vào nước sôi', en: 'Onion cells only appear after soaking in boiling water' } },
          { text: { vi: 'Kính hiển vi không dùng được cho mẫu vật thực vật', en: 'Microscopes cannot be used on plant specimens' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Kính hiển vi quang học cần ánh sáng xuyên qua mẫu, nên phải lột một lớp biểu bì thật mỏng.',
          en: 'A light microscope needs light to pass through the specimen, so you must peel a single thin layer.'
        }
      },

      explore: {
        intro: {
          vi: 'Sắp xếp 5 bước làm tiêu bản và quan sát tế bào biểu bì hành tây theo đúng quy trình SGK KHTN 6.',
          en: 'Arrange the 5 steps for preparing and observing an onion epidermis slide in textbook order.'
        },
        widget: 'b6-lab-cells/slide-steps',
        tasks: [
          {
            id: 'b6lc-t1',
            auto: true,
            text: { vi: 'Di chuyển ít nhất một bước bằng nút Lên hoặc Xuống.', en: 'Move at least one step using Up or Down.' }
          },
          {
            id: 'b6lc-t2',
            auto: true,
            text: { vi: 'Xếp đúng cả 5 bước từ lột biểu bì đến soi 10x rồi 40x.', en: 'Place all 5 steps in order from peeling to 10x then 40x.' }
          },
          {
            id: 'b6lc-t3',
            text: { vi: 'Nêu lí do cần thấm nước thừa quanh viền lamen trước khi đặt lên bàn kính.', en: 'Explain why excess water around the coverslip is blotted before mounting.' }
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
                  vi: 'Cắt ô 7–8 mm mặt trong vảy hành, lột biểu bì mỏng, đặt vào giọt nước cất, trượt lamen và thấm nước thừa.',
                  en: 'Cut a 7–8 mm square inside an onion scale, peel thin skin, mount in water, slide coverslip, blot excess.'
                },
                alt: {
                  vi: 'Các bước làm tiêu bản hành tây và quan sát từ vật kính 10x sang 40x.',
                  en: 'Onion slide preparation steps and viewing from 10x to 40x.'
                },
                svg: svgOnionSlide
              },
              {
                text: {
                  vi: 'Tế bào trứng cá lớn nên cho vào đĩa petri có nước, khoắng nhẹ tách rời rồi xem bằng mắt thường hay kính lúp.',
                  en: 'Large fish eggs go into a wet petri dish, gently separated, and viewed by eye or magnifier.'
                },
                alt: {
                  vi: 'Quan sát tế bào trứng cá trong đĩa petri và so sánh với tế bào hành tây.',
                  en: 'Observing fish eggs in a petri dish and comparing with onion cells.'
                },
                svg: svgFishEgg
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn thực hành: dùng dao mổ, kim mũi mác, lam kính và lamen cẩn thận tránh đứt tay; chỉ làm thí nghiệm ở phòng thực hành có giáo viên hướng dẫn; rửa tay sạch sau khi xử lí nước ao.',
              en: 'Lab safety: handle scalpels, needles, slides, and coverslips carefully to avoid cuts; perform labs only under teacher supervision; wash hands after handling pond water.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6lc-c1',
              type: 'mcq',
              kind: 'explain',
              figure: {
                svg: svgCoverslip,
                alt: {
                  vi: 'Cách đặt nghiêng lamen rồi trượt nhẹ từ một cạnh xuống giọt nước trên lam kính.',
                  en: 'Lowering a coverslip at an angle from one edge onto the water drop.'
                }
              },
              prompt: {
                vi: 'Khi đậy lamen lên giọt nước chứa mẫu vảy hành, vì sao cần trượt nhẹ lamen từ một cạnh?',
                en: 'When placing the coverslip onto the wet onion sample, why slide it gently from one edge?'
              },
              explain: {
                vi: 'Trượt nghiêng lamen từ một cạnh giúp đẩy không khí ra ngoài, hạn chế bọt khí che khuất tế bào.',
                en: 'Lowering at an angle pushes air out and prevents air bubbles from blocking cells.'
              },
              options: [
                { text: { vi: 'Để tránh tạo bọt khí che khuất mẫu vật', en: 'To avoid trapping air bubbles over the sample' }, correct: true, feedback: { vi: 'Đúng rồi! Bọt khí tròn đen dễ làm con nhầm với tế bào và che mất hình ảnh.', en: 'Correct! Dark air bubbles hide cells and can be mistaken for them.' } },
                { text: { vi: 'Để làm khô hết nước cất trên mặt lam kính', en: 'To dry out all distilled water on the slide' }, feedback: { vi: 'Nước cất giúp giữ mẫu phẳng và truyền sáng tốt; ta chỉ thấm phần nước tràn ra ngoài.', en: 'Water keeps the sample flat and clear; only excess overflow is blotted.' } },
                { text: { vi: 'Để cắt nhỏ lớp biểu bì hành thành nhiều mảnh vụn', en: 'To chop the onion epidermis into tiny fragments' }, feedback: { vi: 'Ta cần giữ lớp biểu bì phẳng nguyên vẹn để nhìn rõ các tế bào xếp sát nhau.', en: 'The epidermis must stay flat and intact to show neat cells.' } },
                { text: { vi: 'Để tăng độ phóng đại của kính hiển vi lên gấp đôi', en: 'To double the microscope magnification power' }, feedback: { vi: 'Độ phóng đại do thị kính và vật kính quyết định, không phụ thuộc cách đặt lamen.', en: 'Magnification depends on lenses, not how you lower the coverslip.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Nước ao chứa nhiều cơ thể đơn bào (trùng giày, trùng biến hình, trùng roi xanh) chỉ thấy rõ qua kính hiển vi.',
                  en: 'Pond water holds unicellular organisms (paramecium, amoeba, euglena) visible under a microscope.'
                },
                alt: {
                  vi: 'Phân biệt cơ thể đơn bào trong nước ao với cơ thể đa bào ở thực vật và người.',
                  en: 'Distinguishing unicellular pond organisms from multicellular plants and humans.'
                },
                svg: svgUniMulti
              },
              {
                text: {
                  vi: 'Cơ thể đa bào gồm nhiều tế bào tạo cơ quan ở cây và hệ cơ quan ở người.',
                  en: 'Multicellular organisms have many cells forming plant organs and human organ systems.'
                },
                alt: {
                  vi: 'Tóm tắt ba bước thực hành tế bào, đơn bào và đa bào.',
                  en: 'Summary of slide prep, observation, and unicellular vs multicellular.'
                },
                svg: svgSummary
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lc-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi quan sát tiêu bản tế bào biểu bì hành tây dưới kính hiển vi, thành phần nào giúp phân biệt rõ nó với tế bào trứng cá?',
                en: 'Under a microscope, which structure clearly distinguishes an onion cell from a fish egg cell?'
              },
              explain: {
                vi: 'Tế bào biểu bì hành tây là tế bào thực vật nên có thành tế bào rõ ràng bao quanh.',
                en: 'Onion epidermis cells are plant cells with a clear cell wall around each cell.'
              },
              options: [
                { text: { vi: 'Tế bào hành tây có thành tế bào xếp sát nhau rõ nét', en: 'Onion cells have distinct cell walls packed tightly' }, correct: true, feedback: { vi: 'Chính xác! Tế bào thực vật có thành tế bào định hình rõ, còn tế bào động vật không có.', en: 'Right! Plant cells have rigid cell walls, whereas animal cells do not.' } },
                { text: { vi: 'Tế bào hành tây to bằng hạt đậu nên nhìn bằng mắt thường', en: 'Onion cells are pea-sized and visible by naked eye' }, feedback: { vi: 'Ngược lại, trứng cá mới đủ lớn để thấy bằng mắt thường; tế bào hành cần kính hiển vi.', en: 'Fish eggs are visible by eye; onion cells require a microscope.' } },
                { text: { vi: 'Tế bào trứng cá không có màng tế bào hay tế bào chất', en: 'Fish egg cells lack a cell membrane or cytoplasm' }, feedback: { vi: 'Cả tế bào thực vật và động vật đều có màng tế bào, tế bào chất và nhân.', en: 'Both plant and animal cells share membrane, cytoplasm, and nucleus.' } },
                { text: { vi: 'Tế bào hành tây luôn bơi rất nhanh trong giọt nước cất', en: 'Onion cells swim rapidly across the drop of water' }, feedback: { vi: 'Tế bào hành đứng yên; các trùng đơn bào nước ao mới di chuyển.', en: 'Onion cells stay still; pond unicellular organisms swim.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Ba bước trọng tâm thực hành Bài 21 và 24: làm tiêu bản mỏng, soi 10x rồi 40x, phân biệt đơn bào và đa bào.',
            en: 'Three lab pillars: thin slide prep, 10x then 40x focus, and unicellular vs multicellular.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'Lột biểu bì mỏng, trượt nghiêng lamen, thấm nước thừa.', en: 'Peel thin skin, slide coverslip, blot excess water.' },
            alt: { vi: 'Làm tiêu bản vảy hành tây.', en: 'Onion slide preparation.' },
            svg: svgOnionSlide
          },
          {
            text: { vi: 'Luôn lấy nét ở vật kính 10x trước, sau đó chuyển sang 40x.', en: 'Focus at 10x first, then switch to 40x.' },
            alt: { vi: 'Soi kính lúp và kính hiển vi.', en: 'Magnifier and microscope.' },
            svg: svgConnect
          },
          {
            text: { vi: 'Tế bào trứng cá lớn thấy bằng mắt thường hoặc kính lúp.', en: 'Large fish eggs are visible by eye or magnifier.' },
            alt: { vi: 'Quan sát tế bào trứng cá.', en: 'Observing fish eggs.' },
            svg: svgFishEgg
          },
          {
            text: { vi: 'Nước ao có đơn bào; cây và người là đa bào.', en: 'Pond water has unicellular life; plants and humans are multicellular.' },
            alt: { vi: 'Cơ thể đơn bào và đa bào.', en: 'Unicellular and multicellular organisms.' },
            svg: svgUniMulti
          }
        ],
        links: [
          {
            lesson: 'p6-magnifier-microscope',
            note: {
              vi: 'Ôn lại cách dùng kính lúp và các bước lấy nét kính hiển vi quang học (KHTN 6 Bài 3–4).',
              en: 'Review how to use a magnifier and focus a light microscope (Science 6 Lessons 3–4).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6lc-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Minh đặt lam kính lên bàn kính rồi quay ngay vật kính 40x xuống để soi cho nhanh. Minh sai ở đâu?',
              en: 'Minh places the slide on the stage and immediately turns to the 40x lens to go faster. What is wrong?'
            },
            explain: {
              vi: 'Cần quan sát ở vật kính 10x trước để tìm mẫu dễ và tránh va vỡ lam kính, rồi mới chuyển sang 40x.',
              en: 'Always focus at 10x first to locate the sample safely, then switch to 40x.'
            },
            options: [
              { text: { vi: 'Phải tìm và lấy nét ở vật kính 10x trước rồi mới sang 40x', en: 'Must locate and focus at 10x first before switching to 40x' }, correct: true, feedback: { vi: 'Chuẩn xác! Vật kính 10x có trường nhìn rộng, dễ tìm mẫu và an toàn cho lam kính.', en: 'Spot on! The 10x lens gives a wider view and protects the slide.' } },
              { text: { vi: 'Vật kính 40x không bao giờ dùng được cho tế bào thực vật', en: 'The 40x objective can never be used on plant cells' }, feedback: { vi: 'Vật kính 40x vẫn dùng để xem chi tiết tế bào hành, nhưng chỉ sau bước 10x.', en: 'The 40x lens is used for detail, just after focusing at 10x.' } },
              { text: { vi: 'Chỉ cần dùng kính lúp cầm tay là soi rõ nhân tế bào hành', en: 'A handheld magnifier clearly shows onion cell nuclei' }, feedback: { vi: 'Tế bào hành rất nhỏ, cần kính hiển vi chứ kính lúp không đủ độ phóng đại.', en: 'Onion cells are tiny and need a microscope, not a magnifier.' } },
              { text: { vi: 'Minh làm đúng vì độ phóng đại càng lớn càng dễ tìm mẫu', en: 'Minh is right because higher zoom finds samples faster' }, feedback: { vi: 'Vật kính 40x trường nhìn rất hẹp và sát lam kính, rất khó tìm mẫu ban đầu.', en: 'At 40x the field is tiny and close to the glass, making finding samples hard.' } }
            ]
          },
          {
            id: 'b6lc-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì dễ xảy ra nếu con không dùng giấy thấm thấm nước thừa tràn ra ngoài viền lamen?',
              en: 'What is likely to happen if you do not blot excess water overflowing the coverslip?'
            },
            explain: {
              vi: 'Nước thừa làm lamen trôi trượt, dễ dính ướt bàn kính và đầu vật kính khi chuyển sang 40x.',
              en: 'Excess water makes the coverslip drift and can wet the stage or objective lens.'
            },
            options: [
              { text: { vi: 'Lamen dễ trượt và nước có thể làm ướt bàn kính, vật kính', en: 'The coverslip drifts and water can wet the stage or lens' }, correct: true, feedback: { vi: 'Rất đúng! Thấm nhẹ viền lamen giữ tiêu bản gọn, sạch và bảo vệ kính hiển vi.', en: 'Right! Blotting keeps the slide steady and protects the microscope.' } },
              { text: { vi: 'Tế bào hành tây lập tức biến thành tế bào động vật', en: 'Onion cells instantly turn into animal cells' }, feedback: { vi: 'Nước thừa không đổi bản chất tế bào mà gây bẩn và trượt lamen.', en: 'Excess water only makes the slide messy and slippery.' } },
              { text: { vi: 'Đèn chiếu sáng của kính hiển vi tự tắt hoàn toàn', en: 'The microscope lamp automatically shuts off completely' }, feedback: { vi: 'Đèn vẫn sáng nhưng nước thừa làm hỏng ảnh và có thể dính lên vật kính.', en: 'The lamp stays on, yet water ruins focus and wets the lens.' } },
              { text: { vi: 'Các tế bào tự phóng to gấp mười lần so với bình thường', en: 'Cells automatically enlarge ten times larger than normal' }, feedback: { vi: 'Nước tràn không làm tăng độ phóng đại mà còn làm mờ hình.', en: 'Overflowing water blurs the image instead of magnifying it.' } }
            ]
          },
          {
            id: 'b6lc-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong bước quan sát tế bào trứng cá ở đĩa petri, vì sao cần nhỏ ít nước và khoắng nhẹ bằng kim mũi mác?',
              en: 'When observing fish eggs in a petri dish, why add water and stir gently with a needle?'
            },
            explain: {
              vi: 'Khoắng nhẹ trong nước giúp các tế bào trứng cá tách rời nhau ra để quan sát rõ từng tế bào.',
              en: 'Gentle stirring in water separates individual fish eggs for clear viewing.'
            },
            options: [
              { text: { vi: 'Để các tế bào trứng cá tách rời nhau, dễ quan sát từng tế bào', en: 'To separate fish eggs so each cell is seen clearly' }, correct: true, feedback: { vi: 'Tuyệt vời! Trứng cá hay dính thành chùm nên khoắng nhẹ giúp tách từng tế bào.', en: 'Great! Fish eggs clump together, so gentle stirring separates them.' } },
              { text: { vi: 'Để làm vỡ hết màng tế bào trứng cá hoà tan vào nước', en: 'To burst all fish egg membranes into the water' }, feedback: { vi: 'Cần khoắng thật nhẹ để giữ nguyên hình dạng tế bào trứng cá.', en: 'Stir very gently so the egg cells remain intact.' } },
              { text: { vi: 'Để trứng cá nở ngay thành cá con trong giờ thực hành', en: 'To hatch fish eggs into baby fish during class' }, feedback: { vi: 'Mục đích là tách rời mẫu để quan sát cấu tạo tế bào, không phải ấp trứng.', en: 'The goal is separating cells to view, not hatching fish.' } },
              { text: { vi: 'Để biến trứng cá thành tiêu bản khô không còn nước', en: 'To turn fish eggs into a completely dry slide' }, feedback: { vi: 'Ta nhỏ nước vào đĩa petri để giữ ẩm và tách rời trứng cá.', en: 'Water is added to moisten and separate the eggs.' } }
            ]
          },
          {
            id: 'b6lc-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi soi giọt nước ao ở Bài 24, cơ thể đơn bào nào có màu xanh lục và có khả năng quang hợp?',
              en: 'In a pond water drop from Lesson 24, which green unicellular organism can photosynthesize?'
            },
            explain: {
              vi: 'Trùng roi xanh là cơ thể đơn bào có chất diệp lục màu xanh giúp quang hợp.',
              en: 'Euglena is a unicellular organism containing green chlorophyll for photosynthesis.'
            },
            options: [
              { text: { vi: 'Trùng roi xanh', en: 'Green euglena' }, correct: true, feedback: { vi: 'Chính xác! Trùng roi xanh có hạt diệp lục nên có màu xanh và quang hợp được.', en: 'Correct! Green euglena contains chlorophyll and can photosynthesize.' } },
              { text: { vi: 'Trùng giày', en: 'Paramecium' }, feedback: { vi: 'Trùng giày là cơ thể đơn bào di chuyển bằng lông bơi, không có màu xanh quang hợp.', en: 'Paramecium is unicellular with cilia and does not photosynthesize.' } },
              { text: { vi: 'Trùng biến hình', en: 'Amoeba' }, feedback: { vi: 'Trùng biến hình không màu xanh và không tự quang hợp.', en: 'Amoeba lacks green chlorophyll and does not photosynthesize.' } },
              { text: { vi: 'Cây rau ngót', en: 'Sweet leaf plant' }, feedback: { vi: 'Cây rau ngót quang hợp được nhưng là cơ thể đa bào, không phải đơn bào.', en: 'That plant photosynthesizes, yet it is multicellular, not unicellular.' } }
            ]
          },
          {
            id: 'b6lc-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Nhóm nào sau đây đều là cơ thể đa bào được quan sát trong Bài 24?',
              en: 'Which pair consists only of multicellular organisms observed in Lesson 24?'
            },
            explain: {
              vi: 'Cơ thể người và các loài thực vật như cây lúa, cây rau ngót, cây bưởi là cơ thể đa bào.',
              en: 'Humans and plants like rice or pomelo trees are multicellular organisms.'
            },
            options: [
              { text: { vi: 'Cơ thể người và cây lúa', en: 'Human body and rice plant' }, correct: true, feedback: { vi: 'Đúng rồi! Cả hai đều gồm nhiều tế bào tổ chức thành các cơ quan, hệ cơ quan.', en: 'Right! Both have many cells organized into organs and systems.' } },
              { text: { vi: 'Trùng giày và trực khuẩn', en: 'Paramecium and rod bacteria' }, feedback: { vi: 'Cả trùng giày và vi khuẩn đều là cơ thể đơn bào chỉ gồm một tế bào.', en: 'Both paramecium and bacteria are single-celled organisms.' } },
              { text: { vi: 'Trùng roi xanh và cầu khuẩn', en: 'Green euglena and round bacteria' }, feedback: { vi: 'Trùng roi xanh và cầu khuẩn đều là cơ thể đơn bào.', en: 'Both euglena and spherical bacteria are unicellular.' } },
              { text: { vi: 'Nấm men và trùng biến hình', en: 'Yeast and amoeba' }, feedback: { vi: 'Nấm men bánh mì và trùng biến hình đều là cơ thể đơn bào.', en: 'Both baker’s yeast and amoeba are unicellular.' } }
            ]
          },
          {
            id: 'b6lc-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnect,
              alt: {
                vi: 'Sơ đồ nối bài Kính lúp và kính hiển vi (KHTN 6 Bài 3–4) với bài thực hành quan sát tế bào (Bài 21, 24).',
                en: 'Diagram linking Magnifier and Microscope (Lessons 3–4) to Cell Observation labs (Lessons 21, 24).'
              }
            },
            prompt: {
              vi: 'Liên hệ bài Kính lúp và kính hiển vi (KHTN 6 Bài 3–4): khi quan sát tế bào trứng cá và trùng giày nước ao, con chọn dụng cụ nào cho đúng?',
              en: 'Linking to Lesson 4 (Magnifier & Microscope): which tool fits fish eggs versus pond paramecium?'
            },
            explain: {
              vi: 'Trứng cá lớn xem bằng mắt thường hoặc kính lúp; trùng giày rất nhỏ cần kính hiển vi (10x rồi 40x).',
              en: 'Large fish eggs use eyes or a magnifier; tiny paramecium needs a microscope (10x then 40x).'
            },
            options: [
              { text: { vi: 'Kính lúp cho trứng cá; kính hiển vi cho trùng giày', en: 'Magnifier for fish eggs; microscope for paramecium' }, correct: true, feedback: { vi: 'Chuẩn xác! Chọn dụng cụ quang học phải khớp với kích thước của mẫu vật.', en: 'Exactly! Match the optical tool to the size of the specimen.' } },
              { text: { vi: 'Kính hiển vi 40x cho trứng cá; mắt thường cho trùng giày', en: '40x microscope for fish eggs; naked eye for paramecium' }, feedback: { vi: 'Con đảo ngược rồi: trùng giày cực nhỏ không thấy bằng mắt thường.', en: 'That is reversed: tiny paramecium cannot be seen by eye alone.' } },
              { text: { vi: 'Chỉ dùng mắt thường cho cả trứng cá lẫn trùng giày', en: 'Use only the naked eye for both fish eggs and paramecium' }, feedback: { vi: 'Mắt thường không thể nhìn thấy trùng giày đơn bào trong giọt nước ao.', en: 'The naked eye cannot see microscopic paramecium in pond water.' } },
              { text: { vi: 'Chỉ dùng thước kẻ đo cả hai mẫu vật mà không cần kính', en: 'Use only a ruler for both without any optical lens' }, feedback: { vi: 'Thước kẻ không phóng đại được cơ thể đơn bào hiển vi.', en: 'A ruler cannot magnify microscopic single-celled organisms.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng kĩ năng làm tiêu bản và phân biệt đơn bào, đa bào vào tình huống thực hành trên lớp.',
          en: 'Apply slide preparation and unicellular/multicellular skills to real classroom lab tasks.'
        },
        questions: [
          {
            id: 'b6lc-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhóm con lấy cốc nước ao để tìm sinh vật đơn bào. Trước khi hút một giọt nhỏ lên lam kính, nên làm bước nào đầu tiên?',
              en: 'Your group brings pond water to look for unicellular life. What should you do before pipetting a drop?'
            },
            explain: {
              vi: 'Theo Bài 24, dùng thìa khuấy đều nước ao trong cốc trước khi hút giọt mẫu để sinh vật phân bố đều.',
              en: 'Per Lesson 24, stir the pond water gently so organisms disperse evenly before sampling.'
            },
            options: [
              { text: { vi: 'Dùng thìa khuấy đều nước ao trong cốc', en: 'Stir the pond water evenly with a spoon' }, correct: true, feedback: { vi: 'Đúng quy trình Bài 24! Khuấy đều giúp giọt nước hút lên có nhiều sinh vật đơn bào.', en: 'Right per Lesson 24! Stirring increases the chance of sampling organisms.' } },
              { text: { vi: 'Đun sôi cốc nước ao rồi mới hút lên lam kính', en: 'Boil the pond water before putting it on the slide' }, feedback: { vi: 'Đun sôi làm chết các sinh vật đơn bào nên không quan sát được hoạt động sống.', en: 'Boiling kills pond organisms so you cannot watch them live.' } },
              { text: { vi: 'Đổ hết nước đi và chỉ lấy bùn khô đặt lên bàn kính', en: 'Pour out all water and place dry mud on the stage' }, feedback: { vi: 'Bùn đặc chắn hết ánh sáng và làm bẩn bàn kính hiển vi.', en: 'Thick mud blocks light and dirties the microscope stage.' } },
              { text: { vi: 'Nhỏ thẳng cả cốc nước lên bàn kính không cần lam kính', en: 'Pour the whole cup straight onto the stage without a slide' }, feedback: { vi: 'Luôn dùng lam kính và lamen, chỉ nhỏ một giọt mẫu gọn gàng.', en: 'Always use a slide and coverslip with just one neat drop.' } }
            ]
          },
          {
            id: 'b6lc-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi quan sát mô hình cơ thể người ở Bài 24, bộ phận tim và các mạch máu thuộc hệ cơ quan nào?',
              en: 'On the human body model in Lesson 24, the heart and blood vessels belong to which system?'
            },
            explain: {
              vi: 'Hệ tuần hoàn gồm tim, mạch máu và máu, vận chuyển oxygen, chất dinh dưỡng và chất thải.',
              en: 'The circulatory system includes the heart, blood vessels, and blood.'
            },
            options: [
              { text: { vi: 'Hệ tuần hoàn', en: 'Circulatory system' }, correct: true, feedback: { vi: 'Chính xác! Tim và mạch máu thuộc hệ tuần hoàn đưa máu đi khắp cơ thể đa bào.', en: 'Correct! Heart and blood vessels form the circulatory system.' } },
              { text: { vi: 'Hệ tiêu hoá', en: 'Digestive system' }, feedback: { vi: 'Hệ tiêu hoá gồm miệng, thực quản, dạ dày, ruột, gan, tuỵ và hậu môn.', en: 'The digestive system includes mouth, stomach, intestines, liver, and pancreas.' } },
              { text: { vi: 'Hệ thần kinh', en: 'Nervous system' }, feedback: { vi: 'Hệ thần kinh gồm não, tuỷ sống, hạch và các dây thần kinh.', en: 'The nervous system consists of brain, spinal cord, ganglia, and nerves.' } },
              { text: { vi: 'Cơ thể đơn bào', en: 'Unicellular organism' }, feedback: { vi: 'Cơ thể người có nhiều hệ cơ quan nên là cơ thể đa bào.', en: 'Humans have organ systems and are multicellular organisms.' } }
            ]
          },
          {
            id: 'b6lc-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nếu soi tiêu bản vảy hành thấy nhiều vòng tròn viền đen đậm và ảnh mờ, con sẽ kiểm tra và sửa hai lỗi thao tác nào?',
              en: 'If your onion slide shows dark-rimmed circles and a blurry view, which two lab mistakes will you check and fix?'
            },
            explain: {
              vi: 'Vòng tròn viền đen là bọt khí; ảnh mờ có thể do mẫu quá dày hoặc lấy nét sai bước.',
              en: 'Dark circles are air bubbles; blurriness comes from thick samples or wrong focusing.'
            },
            points: [
              { vi: 'Bọt khí: làm lại bằng cách trượt nghiêng lamen từ một cạnh.', en: 'Air bubbles: lower the coverslip gently at an angle.' },
              { vi: 'Ảnh mờ: lột lớp biểu bì mỏng hơn và lấy nét từ vật kính 10x trước.', en: 'Blurry view: peel a thinner layer and focus at 10x first.' }
            ],
            model: {
              vi: 'Vòng tròn viền đen là bọt khí do đặt lamen rơi thẳng; cần trượt nghiêng lamen từ một cạnh. Ảnh mờ do vảy hành quá dày hoặc chưa lấy nét ở 10x; cần lột lớp biểu bì mỏng hơn và chỉnh nét ở vật kính 10x trước khi sang 40x.',
              en: 'Dark circles are air bubbles from dropping the coverslip flat; slide it at an angle. Blurriness means a thick slice or skipped 10x focus; peel a thinner layer and focus at 10x before switching to 40x.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'b6lc-r1',
            front: { vi: 'Cắt mẫu vảy hành tây', en: 'Cutting onion epidermis' },
            back: { vi: 'Cắt ô 7–8 mm ở mặt trong vảy hành, lột lớp biểu bì thật mỏng.', en: 'Cut a 7–8 mm square inside an onion scale and peel a thin layer.' }
          },
          {
            id: 'b6lc-r2',
            front: { vi: 'Cách đậy lamen đúng', en: 'Proper coverslip method' },
            back: { vi: 'Trượt nghiêng lamen từ một cạnh rồi dùng giấy thấm thấm nước thừa.', en: 'Slide the coverslip from one edge and blot excess water.' }
          },
          {
            id: 'b6lc-r3',
            front: { vi: 'Thứ tự chọn vật kính', en: 'Objective lens order' },
            back: { vi: 'Luôn quan sát ở vật kính 10x trước rồi mới chuyển sang 40x.', en: 'Always observe at 10x first, then switch to 40x.' }
          },
          {
            id: 'b6lc-r4',
            front: { vi: 'Quan sát tế bào trứng cá', en: 'Observing fish eggs' },
            back: { vi: 'Cho vào đĩa petri, nhỏ nước, khoắng nhẹ tách rời, xem bằng mắt hay kính lúp.', en: 'Place in a wet petri dish, separate gently, view by eye or magnifier.' }
          },
          {
            id: 'b6lc-r5',
            front: { vi: 'Cơ thể đơn bào nước ao', en: 'Unicellular pond life' },
            back: { vi: 'Gồm một tế bào: trùng giày, trùng biến hình, trùng roi xanh, vi khuẩn.', en: 'Single-celled: paramecium, amoeba, green euglena, bacteria.' }
          },
          {
            id: 'b6lc-r6',
            front: { vi: 'Cơ thể đa bào (Bài 24)', en: 'Multicellular organisms' },
            back: { vi: 'Gồm nhiều tế bào tạo cơ quan ở thực vật và các hệ cơ quan ở người.', en: 'Many cells forming plant organs and human organ systems.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
