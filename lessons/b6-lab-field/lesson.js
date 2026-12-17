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
    S.t(103, 68, 'Cây không có hoa', 'No flowers', { bold: true, fill: '#991b1b', size: 19 }) +
    S.t(103, 122, 'Đều là rêu?', 'All are moss?', { fill: '#7f1d1d', size: 19 }) +
    S.rect(214, 28, 166, 164, 10, '#f0fdf4', '#16a34a', 2) +
    S.t(297, 68, 'Kiểm mạch & nón', 'Check vessels', { bold: true, fill: '#166534', size: 19 }) +
    S.t(297, 122, 'Rêu, dương xỉ, thông', 'Moss, fern, pine', { fill: '#14532d', size: 19 })
  );

  var svgPlantGroups = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 24, 174, 80, 10, '#dcfce7', '#16a34a', 2) +
    S.t(105, 52, 'Rêu: không mạch', 'Moss: no vessels', { bold: true, fill: '#15803d', size: 19 }) +
    S.rect(208, 24, 174, 80, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(295, 52, 'Dương xỉ: bào tử', 'Fern: spores', { bold: true, fill: '#0369a1', size: 19 }) +
    S.rect(18, 118, 174, 80, 10, '#fef3c7', '#ca8a04', 2) +
    S.t(105, 146, 'Hạt trần: nón', 'Pine: cones', { bold: true, fill: '#854d0e', size: 19 }) +
    S.rect(208, 118, 174, 80, 10, '#fce7f3', '#db2777', 2) +
    S.t(295, 146, 'Hạt kín: hoa, quả', 'Flowering: fruit', { bold: true, fill: '#9d174d', size: 19 })
  );

  var svgFieldTools = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#eff6ff', '#2563eb', 2) +
    S.t(103, 62, 'Dụng cụ nhìn', 'Viewing tools', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(103, 108, 'Kính lúp: loài nhỏ', 'Magnifier: small', { size: 19 }) +
    S.t(103, 152, 'Ống nhòm: ở xa', 'Binoculars: far', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#ecfdf5', '#059669', 2) +
    S.t(297, 62, 'Ghi chép & mẫu', 'Notes & label', { bold: true, fill: '#047857', size: 19 }) +
    S.t(297, 108, 'Ảnh + sổ ghi chép', 'Photos & notes', { size: 19 }) +
    S.t(297, 152, 'Nhãn 5 cm × 8 cm', '5 × 8 cm label', { size: 19 })
  );

  var svgCatchSafe = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#fefce8', '#ca8a04', 2) +
    S.t(103, 62, 'Thu mẫu đúng cách', 'Proper tools', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(103, 108, 'Vợt bướm: khoá vợt', 'Net: fold rim', { size: 19 }) +
    S.t(103, 152, 'Vợt thuỷ sinh', 'Water net', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#fff7ed', '#ea580c', 2) +
    S.t(297, 62, 'Loài đốt, có độc', 'Stinging species', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(297, 108, 'Dùng panh kẹp', 'Use forceps', { size: 19 }) +
    S.t(297, 152, 'Không bắt tay trần', 'No bare hands', { size: 19 })
  );

  var svgConnect = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 162, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(99, 64, 'Bài 34, 36', 'Lessons 34, 36', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(99, 114, 'Nhóm cây & vật', 'Plants & animals', { size: 19 }) +
    S.t(99, 154, 'Đặc điểm cấu tạo', 'Body traits', { size: 19 }) +
    S.line(182, 110, 214, 110, '#0f172a', 3) +
    '<polygon points="218,110 206,103 206,117" fill="#0f172a"/>' +
    S.rect(220, 28, 162, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(301, 64, 'Thực địa', 'Field study', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(301, 114, 'Khoá phân loại', 'Classifying key', { size: 19 }) +
    S.t(301, 154, 'Tập san ảnh', 'Photo album', { size: 19 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(75, 72, 'Thực vật', 'Plants', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(75, 128, '4 ngành rõ', '4 groups', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(200, 72, 'Động vật', 'Animals', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(200, 128, 'Kính, ống nhòm', 'Lens, scope', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#ffedd5', '#ea580c', 2) +
    S.t(325, 72, 'An toàn', 'Safety', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(325, 128, 'Chụp ảnh, bảo vệ', 'Photo, protect', { size: 19 })
  );

  KL.registerLesson({
    id: 'b6-lab-field',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Làm sao phân biệt cây không hoa và quan sát sinh vật ngoài thiên nhiên vừa rõ vừa an toàn?',
      en: 'How can you classify non-flowering plants and study wildlife outdoors clearly and safely?'
    },
    terms: [
      { vi: 'mạch dẫn', en: 'vascular tissue' },
      { vi: 'ổ bào tử', en: 'spore cluster' },
      { vi: 'khoá lưỡng phân', en: 'dichotomous key' },
      { vi: 'nguỵ trang', en: 'camouflage' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Phân biệt nhóm thực vật', en: 'Plant groups' }, url: 'https://www.youtube.com/watch?v=VjU_nngAO4o' },
      { kind: 'video', lang: 'vi', source: 'Hiền Ny', verified: '2026-12-17', title: { vi: 'Nhận biết nhóm động vật', en: 'Animal groups' }, url: 'https://www.youtube.com/watch?v=uBZcFBJWEFA' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Cách dùng khoá lưỡng phân phân loại thực vật (tiếng Anh)', en: 'How to use a dichotomous key for plants' },
        url: 'https://www.youtube.com/results?search_query=how+to+use+dichotomous+key+plant+classification+middle+school'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát và ghi chép sinh vật ngoài thiên nhiên (tiếng Anh)', en: 'Observing and recording wildlife in nature field study' },
        url: 'https://www.youtube.com/results?search_query=middle+school+biology+nature+field+study+observation+tools'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Đi thực địa ở công viên, bạn thấy cây thông và cây dương xỉ đều không có hoa nên kết luận cả hai đều thuộc nhóm Rêu.',
          en: 'On a park field trip, a classmate sees pine and fern have no flowers and concludes both belong to Mosses.'
        },
        prompt: {
          vi: 'Vì sao không thể xếp mọi loài cây không có hoa vào nhóm Rêu?',
          en: 'Why can you not place every non-flowering plant into the Moss group?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'So sánh ngộ nhận cây không hoa đều là rêu với cách kiểm tra mạch dẫn và nón để phân biệt rêu, dương xỉ và thông.',
            en: 'Comparing the misconception that flowerless plants are all moss against checking vessels and cones.'
          }
        },
        options: [
          { text: { vi: 'Dương xỉ có mạch dẫn và bào tử; thông có hạt trần nằm trên nón', en: 'Ferns have vascular vessels and spores; pines have naked seeds on cones' } },
          { text: { vi: 'Cây rêu thực ra có hoa rất to màu vàng rực rỡ', en: 'Moss actually has huge bright yellow flowers' } },
          { text: { vi: 'Cây thông là động vật sống cố định trên mặt đất', en: 'Pine trees are actually stationary animals' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Thực vật không có hoa gồm tới 3 ngành khác nhau: Rêu (không mạch), Dương xỉ (có mạch, bào tử) và Hạt trần (có hạt, nón).',
          en: 'Non-flowering plants span three distinct groups: Mosses (no vessels), Ferns (vessels, spores), and Gymnosperms (cones, naked seeds).'
        }
      },

      explore: {
        intro: {
          vi: 'Dùng khoá phân loại Có / Không để xác định một mẫu thực vật thuộc ngành Rêu, Dương xỉ, Hạt trần hay Hạt kín.',
          en: 'Use the Yes / No classification key to sort a plant specimen into Moss, Fern, Gymnosperm, or Angiosperm.'
        },
        widget: 'b6-lab-field/plant-key',
        tasks: [
          {
            id: 'b6lf-t1',
            auto: true,
            text: { vi: 'Chọn đặc điểm Có / Không để phân loại thành công ít nhất một mẫu thực vật.', en: 'Choose Yes / No traits to classify at least one plant specimen.' }
          },
          {
            id: 'b6lf-t2',
            auto: true,
            text: { vi: 'Phân loại được đúng cả 4 ngành thực vật (Rêu, Dương xỉ, Hạt trần, Hạt kín).', en: 'Identify all 4 plant groups (Moss, Fern, Gymnosperm, Angiosperm).' }
          },
          {
            id: 'b6lf-t3',
            text: { vi: 'Nêu một dấu hiệu mắt thường dễ nhận ra nhất của cây dương xỉ và cây thông.', en: 'State one easy naked-eye clue for ferns and for pine trees.' }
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
                  vi: 'Bài 35: Rêu không mạch; Dương xỉ có bào tử; Thông có nón; Bí ngô có hoa, quả.',
                  en: 'L35: Moss lacks vessels; Ferns have spores; Pine has cones; Pumpkin has flowers and fruit.'
                },
                alt: {
                  vi: 'Dấu hiệu nhận biết 4 nhóm thực vật: Rêu, Dương xỉ, Hạt trần và Hạt kín.',
                  en: 'Identifying traits of 4 plant groups: Moss, Fern, Gymnosperm, and Angiosperm.'
                },
                svg: svgPlantGroups
              },
              {
                text: {
                  vi: 'Bài 37 & 39: dùng kính lúp, ống nhòm, máy ảnh và nhãn 5 × 8 cm bọc túi nylon.',
                  en: 'L37 & 39: use magnifier, binoculars, camera, and 5 × 8 cm labels in plastic sleeves.'
                },
                alt: {
                  vi: 'Dụng cụ quan sát và ghi chép sinh vật ngoài thiên nhiên.',
                  en: 'Tools for observing and recording organisms outdoors.'
                },
                svg: svgFieldTools
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn thực địa: chấp hành kỉ luật và hướng dẫn giáo viên, trang phục gọn gàng; ưu tiên quan sát, chụp ảnh, không bắt mẫu bừa bãi; với loài đốt, cắn hay có độc (như ong) không chạm tay trần mà dùng panh kẹp.',
              en: 'Field safety: follow teacher instructions and wear neat clothing; prefer photos over collecting; never touch stinging or venomous animals like bees bare-handed—use forceps.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6lf-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Theo Bài 35, đặc điểm nào trên mẫu cây dương xỉ và cây thông giúp phân biệt rõ hai ngành này?',
                en: 'Per Lesson 35, which features clearly separate a fern from a pine tree?'
              },
              explain: {
                vi: 'Dương xỉ sinh sản bằng bào tử (lá non cuộn tròn, có ổ bào tử); thông là Hạt trần có nón đực, nón cái và hạt lộ ra ngoài.',
                en: 'Ferns reproduce by spores (coiled young leaves); pines are gymnosperms with cones and exposed seeds.'
              },
              options: [
                { text: { vi: 'Dương xỉ có bào tử; thông có nón và hạt lộ', en: 'Ferns have spores; pines have cones and seeds' }, correct: true, feedback: { vi: 'Chính xác! Cả hai đều có mạch dẫn và không hoa, nhưng khác nhau ở bào tử và hạt trần.', en: 'Correct! Both have vessels and no flowers, yet differ in spores versus naked seeds.' } },
                { text: { vi: 'Dương xỉ có quả mọng chứa hạt; thông không có mạch dẫn', en: 'Ferns have fleshy fruit with seeds; pines lack vascular tissue' }, feedback: { vi: 'Quả chứa hạt là đặc trưng của Hạt kín; còn cây thông có mạch dẫn và thân gỗ.', en: 'Fruits belong to angiosperms, and pine trees have vascular tissue.' } },
                { text: { vi: 'Dương xỉ và thông đều chỉ mọc thành thảm nhỏ không có rễ thật', en: 'Both ferns and pines grow as tiny mats without true roots' }, feedback: { vi: 'Chưa có rễ thật và không mạch dẫn là đặc điểm của Rêu, không phải dương xỉ hay thông.', en: 'Lacking true roots and vessels describes moss, not ferns or pines.' } },
                { text: { vi: 'Cây thông sinh sản bằng hoa đực và hoa cái giống cây bí ngô', en: 'Pines reproduce with male and female flowers like pumpkin plants' }, feedback: { vi: 'Thông có nón đực và nón cái chứ chưa có hoa; bí ngô mới thuộc ngành Hạt kín có hoa.', en: 'Pines have cones, not flowers; pumpkin is a flowering angiosperm.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Bài 37: ghi môi trường sống, cách di chuyển và nguỵ trang của sâu, bọ que.',
                  en: 'L37: record habitat, movement, and camouflage of caterpillars and stick insects.'
                },
                alt: {
                  vi: 'Cách dùng vợt bắt bướm, vợt thuỷ sinh và panh kẹp an toàn khi thu mẫu.',
                  en: 'Using butterfly nets, water nets, and forceps safely during field work.'
                },
                svg: svgCatchSafe
              },
              {
                text: {
                  vi: 'Bài 39: dùng vợt thuỷ sinh, khoá vợt bướm và dùng panh kẹp với loài có độc.',
                  en: 'L39: use water nets, fold butterfly nets, and use forceps for stinging species.'
                },
                alt: {
                  vi: 'Tóm tắt ba trụ cột thực địa: thực vật, động vật và an toàn bảo vệ thiên nhiên.',
                  en: 'Three field study pillars: plants, animals, and conservation safety.'
                },
                svg: svgSummary
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lf-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong buổi thực địa Bài 37, con bọ que có hình dạng giống cành cây khô và con sâu có màu xanh giống lá cây. Đặc điểm này có lợi gì?',
                en: 'In Lesson 37, stick insects look like dry twigs and caterpillars match green leaves. How does this help them?'
              },
              explain: {
                vi: 'Màu sắc và hình dạng nguỵ trang giúp động vật dễ ẩn mình, tránh kẻ thù và thuận lợi khi kiếm ăn.',
                en: 'Camouflage hides animals from predators and helps them survive in their habitat.'
              },
              options: [
                { text: { vi: 'Giúp nguỵ trang ẩn mình khỏi kẻ thù trong môi trường sống', en: 'Provides camouflage to hide from predators in their habitat' }, correct: true, feedback: { vi: 'Đúng rồi! Nguỵ trang là đặc điểm thích nghi kì diệu giúp động vật tự vệ.', en: 'Right! Camouflage is an adaptation that helps animals stay safe.' } },
                { text: { vi: 'Giúp con bọ que tự quang hợp tạo ra quả như thực vật Hạt kín', en: 'Lets stick insects photosynthesize and grow fruit like plants' }, feedback: { vi: 'Bọ que là động vật dị dưỡng, chỉ giống cành cây về hình dạng để nguỵ trang.', en: 'Stick insects are animals that merely resemble twigs for camouflage.' } },
                { text: { vi: 'Giúp động vật phát sáng rực rỡ để thu hút thật nhiều chim săn mồi', en: 'Makes them glow brightly to attract more hungry birds' }, feedback: { vi: 'Nguỵ trang giúp trùng với môi trường để tránh bị phát hiện, không phải để nổi bật.', en: 'Camouflage blends in to avoid detection rather than standing out.' } },
                { text: { vi: 'Giúp động vật không bao giờ cần di chuyển hay ăn uống nữa', en: 'Means the animal never needs to move or eat again' }, feedback: { vi: 'Động vật vẫn phải tìm thức ăn và di chuyển để duy trì sự sống.', en: 'Animals still need food and movement to stay alive.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Ba trọng tâm thực hành Bài 35, 37, 39: phân biệt 4 ngành thực vật, quan sát động vật bằng dụng cụ phù hợp, an toàn và bảo vệ thiên nhiên.',
            en: 'Three lab pillars: 4 plant groups, matching animal observation tools, and outdoor safety.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'Rêu không mạch; Dương xỉ bào tử; Hạt trần nón; Hạt kín hoa quả.', en: 'Moss no vessels; Fern spores; Pine cones; Angiosperm flowers.' },
            alt: { vi: 'Bốn ngành thực vật chính.', en: 'Four main plant groups.' },
            svg: svgPlantGroups
          },
          {
            text: { vi: 'Dùng mắt thường, kính lúp (nhỏ), ống nhòm (xa) và máy ảnh.', en: 'Use eyes, magnifier (small), binoculars (far), and camera.' },
            alt: { vi: 'Dụng cụ quan sát thực địa.', en: 'Field observation tools.' },
            svg: svgFieldTools
          },
          {
            text: { vi: 'Nhãn mẫu 5 × 8 cm bọc túi nylon chống ướt.', en: '5 × 8 cm labels in plastic sleeves stay dry.' },
            alt: { vi: 'Ghi chép và gắn nhãn mẫu.', en: 'Notes and specimen labels.' },
            svg: svgConnect
          },
          {
            text: { vi: 'Ưu tiên chụp ảnh, không bắt bừa bãi; dùng panh với loài có độc.', en: 'Prefer photos over collecting; use forceps for stinging species.' },
            alt: { vi: 'An toàn khi thu và thả mẫu.', en: 'Safe catching and releasing.' },
            svg: svgCatchSafe
          }
        ],
        links: [
          {
            lesson: 'b6-plants',
            note: {
              vi: 'Ôn lại đặc điểm 4 nhóm thực vật và vai trò của chúng (KHTN 6 Bài 34).',
              en: 'Review the 4 major plant groups and their roles (Science 6 Lesson 34).'
            }
          },
          {
            lesson: 'b6-animals',
            note: {
              vi: 'Ôn lại phân biệt động vật không xương sống và có xương sống (KHTN 6 Bài 36).',
              en: 'Review invertebrates and vertebrates (Science 6 Lesson 36).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6lf-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Trước buổi thực địa ở công viên, bạn Nam bảo: "Nhóm mình bắt càng nhiều bướm, bẻ càng nhiều cành hoa đem về càng tốt." Nam sai ở đâu?',
              en: 'Before a park field trip, Nam says: "Let’s catch as many butterflies and break as many flowering branches as possible." What is wrong?'
            },
            explain: {
              vi: 'Thực địa nhằm tìm hiểu và bảo vệ đa dạng sinh học; cần ưu tiên chụp ảnh, ghi chép và tuân thủ nguyên tắc thu mẫu.',
              en: 'Field studies aim to protect biodiversity; prioritize photos and notes rather than over-collecting.'
            },
            options: [
              { text: { vi: 'Gây hại đa dạng sinh học; nên ưu tiên quan sát, chụp ảnh và bảo vệ sinh vật', en: 'Harms biodiversity; prefer observing, photographing, and protecting wildlife' }, correct: true, feedback: { vi: 'Chuẩn xác! Làm tập san ảnh giúp học rất rõ mà không làm tổn hại thiên nhiên.', en: 'Spot on! Photo albums let you learn deeply without harming nature.' } },
              { text: { vi: 'Chỉ cần bẻ cành cây lớn, còn bướm thì cứ bắt hết sạch cả công viên', en: 'Only spare big branches, but catch every butterfly in the park' }, feedback: { vi: 'Cả thực vật và động vật đều cần được bảo vệ, không thu bắt bừa bãi.', en: 'Both plants and animals must be protected from indiscriminate collecting.' } },
              { text: { vi: 'Không cần mang sổ bút hay máy ảnh khi đi tìm hiểu sinh vật ngoài thiên nhiên', en: 'No need to bring notebooks or cameras on nature field trips' }, feedback: { vi: 'Sổ ghi chép, bút và máy ảnh là những dụng cụ quan trọng nhất ở Bài 37 và 39.', en: 'Notebooks, pens, and cameras are essential tools in Lessons 37 and 39.' } },
              { text: { vi: 'Nam nói đúng vì thu càng nhiều mẫu càng chứng tỏ yêu thiên nhiên', en: 'Nam is right because collecting more proves love for nature' }, feedback: { vi: 'Yêu thiên nhiên là tôn trọng môi trường sống và chỉ lấy mẫu khi thật cần, đúng hướng dẫn.', en: 'Caring for nature means respecting habitats and following teacher rules.' } }
            ]
          },
          {
            id: 'b6lf-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Khi đi thực địa, nếu con thu mẫu lá cây mà quên ghi nhãn dán 5 cm × 8 cm và không bọc túi nylon, điều gì dễ xảy ra?',
              en: 'During a field trip, what is likely to happen if you skip the 5 × 8 cm label and plastic sleeve on a plant sample?'
            },
            explain: {
              vi: 'Nhãn mẫu ghi tên loài, địa điểm, môi trường sống, ngày và người lấy; bọc túi nylon giúp nhãn không bị ướt nhòe.',
              en: 'Labels record species, place, habitat, date, and collector; plastic sleeves keep ink from getting wet.'
            },
            options: [
              { text: { vi: 'Dễ nhầm mẫu, quên địa điểm hoặc ướt nhòe chữ', en: 'Samples get mixed up or ink smudges in damp air' }, correct: true, feedback: { vi: 'Đúng rồi! Ghi nhãn ngay tại chỗ giúp báo cáo khoa học chính xác và không lẫn mẫu.', en: 'Right! Labeling on site keeps your field report accurate and organized.' } },
              { text: { vi: 'Mẫu lá cây sẽ tự động mọc lại thành cây cổ thụ trong túi xách', en: 'The cut leaf immediately grows into a giant tree in your bag' }, feedback: { vi: 'Lá rời không mọc thành cây cổ thụ; mất nhãn chỉ làm thất lạc dữ liệu thực địa.', en: 'Missing labels causes lost scientific data, not instant tree growth.' } },
              { text: { vi: 'Cây đó sẽ đổi từ ngành Hạt kín sang ngành Rêu ngay lập tức', en: 'The plant switches from Angiosperm to Moss immediately' }, feedback: { vi: 'Nhóm phân loại của cây không đổi, nhưng thiếu nhãn khiến nhóm khó lập phiếu học tập.', en: 'Its group never changes, yet missing notes hinder your report.' } },
              { text: { vi: 'Kính lúp và ống nhòm sẽ không còn phóng to được hình ảnh nữa', en: 'Magnifiers and binoculars will stop magnifying images' }, feedback: { vi: 'Dụng cụ quang học không bị ảnh hưởng; vấn đề là thất lạc thông tin mẫu vật.', en: 'Optical tools still work; the risk is losing sample records.' } }
            ]
          },
          {
            id: 'b6lf-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Để quan sát một con chim đậu trên tán cây cao ở xa và một con kiến nhỏ trên thân cây gần đó (Bài 37), con chọn cặp dụng cụ nào?',
              en: 'To observe a bird high in a distant tree and a tiny ant on a nearby trunk (Lesson 37), which tools fit?'
            },
            explain: {
              vi: 'Ống nhòm dùng quan sát động vật ở xa, bay lượn; kính lúp dùng quan sát loài kích thước nhỏ ở gần.',
              en: 'Binoculars view distant or flying animals; magnifiers inspect small nearby creatures.'
            },
            options: [
              { text: { vi: 'Ống nhòm cho con chim ở xa; kính lúp cho con kiến nhỏ', en: 'Binoculars for the distant bird; magnifier for the tiny ant' }, correct: true, feedback: { vi: 'Tuyệt vời! Chọn đúng dụng cụ giúp nhìn rõ mà không làm động vật hoảng sợ.', en: 'Great! Matching the tool lets you observe clearly without scaring animals.' } },
              { text: { vi: 'Kính lúp cho con chim trên tán cao; ống nhòm dí sát con kiến', en: 'Magnifier for the high bird; binoculars pressed on the ant' }, feedback: { vi: 'Ngược rồi: kính lúp chỉ soi gần vật nhỏ, còn ống nhòm dùng nhìn xa.', en: 'Reversed: magnifiers are for close tiny objects, binoculars for distance.' } },
              { text: { vi: 'Vợt thuỷ sinh cho cả con chim lẫn con kiến trên cây', en: 'Water net for both the bird and the ant on the tree' }, feedback: { vi: 'Vợt thuỷ sinh chỉ dùng vớt động vật sống dưới nước.', en: 'Water nets are only for aquatic animals.' } },
              { text: { vi: 'Kính hiển vi 40x mang lên tán cây để soi con chim', en: '40x microscope carried up the tree for the bird' }, feedback: { vi: 'Kính hiển vi dùng trong phòng thí nghiệm cho mẫu cực nhỏ, không dùng soi chim.', en: 'Microscopes are lab tools for tiny specimens, not wild birds.' } }
            ]
          },
          {
            id: 'b6lf-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong Bài 39, sau khi dùng vợt bắt bướm vợt được một con côn trùng bay, vì sao cần thực hiện ngay động tác khoá vợt?',
              en: 'In Lesson 39, after catching a flying insect in a butterfly net, why immediately fold (lock) the net rim?'
            },
            explain: {
              vi: 'Động tác khoá vợt (gập miệng vợt) ngăn không cho côn trùng bay thoát ra khỏi vợt trước khi quan sát.',
              en: 'Folding the net rim prevents the insect from flying right back out before observation.'
            },
            options: [
              { text: { vi: 'Ngăn không cho côn trùng bay thoát khỏi vợt', en: 'Keep the insect from flying out of the net' }, correct: true, feedback: { vi: 'Chính xác! Đó là kĩ thuật chuẩn trong Hình 39.4 SGK khi dùng vợt bắt bướm.', en: 'Correct! That is the standard technique in textbook Figure 39.4.' } },
              { text: { vi: 'Để bẻ gãy cánh côn trùng cho dễ dán vào tập san', en: 'To break the insect’s wings for gluing into a scrapbook' }, feedback: { vi: 'Phải giữ nguyên vẹn và nhẹ nhàng với sinh vật, sau khi quan sát nên thả lại tự nhiên.', en: 'Handle insects gently without harming them and release them after viewing.' } },
              { text: { vi: 'Để vớt thêm cá và tôm ở dưới lòng hồ cùng lúc', en: 'To scoop fish and shrimp from the pond at the same time' }, feedback: { vi: 'Vợt bắt bướm dùng cho côn trùng bay nhảy; loài dưới nước dùng vợt thuỷ sinh.', en: 'Butterfly nets are for flying insects; aquatic species need a water net.' } },
              { text: { vi: 'Để đo chiều dài của cành cây trong công viên', en: 'To measure tree branch lengths in the park' }, feedback: { vi: 'Khoá vợt là thao tác giữ côn trùng trong túi lưới, không phải để đo cây.', en: 'Folding the net secures the insect inside; it is not a measuring tool.' } }
            ]
          },
          {
            id: 'b6lf-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi cắt lát mỏng ngang thân cây rêu tường rồi soi kính hiển vi ở Bài 35, học sinh sẽ quan sát thấy điều gì?',
              en: 'When viewing a thin cross-section of a moss stem under a microscope in Lesson 35, what do you find?'
            },
            explain: {
              vi: 'Rêu là đại diện thực vật không có mạch, nên lát cắt thân rêu không có hệ mạch dẫn.',
              en: 'Moss represents non-vascular plants, so its stem cross-section has no vascular bundles.'
            },
            options: [
              { text: { vi: 'Thân cây rêu không có mạch dẫn', en: 'The moss stem has no vascular tissue' }, correct: true, feedback: { vi: 'Đúng rồi! Chính vì chưa có mạch dẫn nên cây rêu thường nhỏ và sống nơi ẩm ướt.', en: 'Right! Lacking vessels is why moss stays small and lives in damp places.' } },
              { text: { vi: 'Thân cây rêu có gỗ cứng và vòng năm rất dày như cây thông', en: 'The moss stem has hard wood and thick rings like pine' }, feedback: { vi: 'Cây thông (Hạt trần) mới có thân gỗ lớn và mạch dẫn phát triển.', en: 'Pine trees (gymnosperms) have large woody stems with vascular tissue.' } },
              { text: { vi: 'Bên trong thân rêu chứa đầy hạt bí ngô đã chín', en: 'Inside the moss stem are ripe pumpkin seeds' }, feedback: { vi: 'Rêu không có hạt hay quả; rêu sinh sản bằng bào tử.', en: 'Moss has neither seeds nor fruit; it reproduces by spores.' } },
              { text: { vi: 'Thân cây rêu có xương sống và chân phân đốt', en: 'The moss stem has a backbone and jointed legs' }, feedback: { vi: 'Xương sống và chân phân đốt là đặc điểm của động vật, không phải thực vật.', en: 'Backbones and jointed legs belong to animals, not plants.' } }
            ]
          },
          {
            id: 'b6lf-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnect,
              alt: {
                vi: 'Sơ đồ nối kiến thức Bài 34 Thực vật và Bài 36 Động vật với thực hành phân loại ngoài thiên nhiên (Bài 35, 37, 39).',
                en: 'Diagram connecting Lessons 34 (Plants) and 36 (Animals) to field classification labs (Lessons 35, 37, 39).'
              }
            },
            prompt: {
              vi: 'Liên hệ Bài 36 (Động vật): trong phiếu thu hoạch thực địa (Bài 37), bạn ghi "Tôm sống dưới nước, có chân phân đốt". Tôm thuộc nhóm nào?',
              en: 'Linking Lesson 36 (Animals): a field note reads "Shrimp lives in water, jointed legs." Which group does shrimp belong to?'
            },
            explain: {
              vi: 'Tôm có bộ xương ngoài, chân phân đốt nên thuộc ngành Chân khớp (nhóm động vật không xương sống).',
              en: 'Shrimp have jointed legs and an exoskeleton, placing them in Arthropods (invertebrates).'
            },
            options: [
              { text: { vi: 'Động vật không xương sống (ngành Chân khớp)', en: 'Invertebrates (Arthropods)' }, correct: true, feedback: { vi: 'Chính xác! Tôm, cua, côn trùng có chân phân đốt đều thuộc ngành Chân khớp.', en: 'Correct! Shrimp, crabs, and insects with jointed legs are arthropods.' } },
              { text: { vi: 'Động vật có xương sống (lớp Cá)', en: 'Vertebrates (Fish)' }, feedback: { vi: 'Cá có xương sống và bơi bằng vây; tôm không có xương sống mà có chân phân đốt.', en: 'Fish are vertebrates with fins; shrimp are invertebrates with jointed legs.' } },
              { text: { vi: 'Thực vật ngành Hạt kín sống dưới nước', en: 'Aquatic flowering plants (Angiosperms)' }, feedback: { vi: 'Tôm là động vật dị dưỡng di chuyển được, không phải thực vật.', en: 'Shrimp are moving animals, not plants.' } },
              { text: { vi: 'Cơ thể đơn bào giống trùng giày', en: 'Unicellular organisms like paramecium' }, feedback: { vi: 'Tôm là động vật đa bào nhìn rõ bằng mắt thường.', en: 'Shrimp are multicellular animals easily seen by eye.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng kĩ năng phân loại và an toàn thực địa vào các tình huống ngoài thiên nhiên ở trường và địa phương.',
          en: 'Apply classification keys and outdoor safety to real school and local nature trips.'
        },
        questions: [
          {
            id: 'b6lf-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi đi ngoại khoá ở vườn quốc gia, nhóm con bắt gặp một con ong đậu trên bông hoa. Cách xử lí an toàn và đúng Bài 39 là gì?',
              en: 'On a national park field trip, your group spots a bee on a flower. What is safest per Lesson 39?'
            },
            explain: {
              vi: 'Ong có khả năng đốt; ưu tiên quan sát, chụp ảnh từ khoảng cách an toàn; nếu bắt buộc thu mẫu phải dùng vợt và panh kẹp, không dùng tay trần.',
              en: 'Bees can sting; prefer photographing from a safe distance, or use a net and forceps—never bare hands.'
            },
            options: [
              { text: { vi: 'Đứng xa chụp ảnh, không bắt ong bằng tay trần', en: 'Take photos safely; never grab bees bare-handed' }, correct: true, feedback: { vi: 'Rất đúng! Chụp ảnh vừa an toàn khỏi bị đốt vừa giữ nguyên vai trò thụ phấn của ong.', en: 'Very wise! Photos keep you safe from stings and let the bee pollinate.' } },
              { text: { vi: 'Dùng tay trần chụp nhanh con ong bỏ vào túi áo', en: 'Grab the bee quickly with bare hands into your pocket' }, feedback: { vi: 'Ong có ngòi đốt gây đau hoặc dị ứng; SGK cảnh báo không chạm tay trần vào loài biết đốt.', en: 'Bees sting; the textbook warns never to handle stinging insects bare-handed.' } },
              { text: { vi: 'Lấy gậy chọc mạnh vào tổ ong gần đó để xem ong bay', en: 'Poke a nearby beehive with a stick to watch them fly' }, feedback: { vi: 'Chọc tổ ong cực kì nguy hiểm vì cả đàn ong có thể tấn công.', en: 'Disturbing a hive is very dangerous as the swarm may attack.' } },
              { text: { vi: 'Ngắt sạch cả khóm hoa để ong không còn chỗ đậu', en: 'Pick the whole flower bush so the bee leaves' }, feedback: { vi: 'Không ngắt hoa bẻ cành bừa bãi khi đi tham quan vườn quốc gia.', en: 'Never destroy plants in a park or nature reserve.' } }
            ]
          },
          {
            id: 'b6lf-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Ở sân trường sau mùa mưa, con thấy một loài cây mọc ở chân tường ẩm, thân nhỏ không phân nhánh, đầu ngọn có túi bào tử. Con xếp vào ngành nào?',
              en: 'After rain at school, you find tiny unbranched plants on a damp wall with spore capsules at the tips. Which group?'
            },
            explain: {
              vi: 'Cây nhỏ mọc nơi ẩm, thân không phân nhánh, có túi bào tử ở ngọn là đặc trưng của rêu tường (ngành Rêu).',
              en: 'Small unbranched damp-wall plants with apical spore capsules are wall moss (Bryophytes).'
            },
            options: [
              { text: { vi: 'Ngành Rêu', en: 'Mosses (Bryophytes)' }, correct: true, feedback: { vi: 'Chính xác! Rêu tường là đại diện quen thuộc ngay trong Bài 35 SGK.', en: 'Correct! Wall moss is the exact textbook example in Lesson 35.' } },
              { text: { vi: 'Ngành Hạt trần', en: 'Gymnosperms' }, feedback: { vi: 'Hạt trần như cây thông là thân gỗ lớn, có nón và hạt lộ.', en: 'Gymnosperms like pines are woody trees with cones and seeds.' } },
              { text: { vi: 'Ngành Hạt kín', en: 'Angiosperms' }, feedback: { vi: 'Hạt kín có hoa và quả chứa hạt, không sinh sản bằng túi bào tử ở ngọn như rêu.', en: 'Angiosperms have flowers and fruits, not apical spore capsules.' } },
              { text: { vi: 'Ngành Chân khớp', en: 'Arthropods' }, feedback: { vi: 'Chân khớp là một ngành động vật, không phải thực vật.', en: 'Arthropods are an animal group, not plants.' } }
            ]
          },
          {
            id: 'b6lf-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Khi làm tập san ảnh sinh vật ngoài thiên nhiên sau buổi thực địa (Bài 39), con cần ghi những thông tin cơ bản nào cạnh mỗi bức ảnh?',
              en: 'When creating a nature photo album after a field trip (Lesson 39), what key details should you write beside each photo?'
            },
            explain: {
              vi: 'Báo cáo thực địa giúp kết nối hình ảnh với tên loài, môi trường sống, vị trí phân loại và vai trò trong tự nhiên.',
              en: 'Field albums connect photos to species name, habitat, classification group, and natural role.'
            },
            points: [
              { vi: 'Ghi tên loài, địa điểm, ngày chụp và môi trường sống (cạn, nước...).', en: 'Record species name, place, date, and habitat (land, water, etc.).' },
              { vi: 'Ghi đặc điểm nổi bật, nhóm phân loại và vai trò của loài trong tự nhiên.', en: 'Note key traits, classification group, and ecological role.' }
            ],
            model: {
              vi: 'Cạnh mỗi bức ảnh cần ghi: tên loài sinh vật, địa điểm và ngày quan sát, môi trường sống (trên cạn, dưới nước...), đặc điểm hình thái nổi bật để xếp nhóm phân loại (Rêu, Hạt kín, Chân khớp...) và vai trò của loài trong tự nhiên.',
              en: 'Beside each photo, list the species name, location and date, habitat (land, water, etc.), key physical traits used to classify it (Moss, Angiosperm, Arthropod...), and its role in nature.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'b6lf-r1',
            front: { vi: 'Ngành Rêu (Bài 35)', en: 'Mosses (L35)' },
            back: { vi: 'Chưa có mạch dẫn, chưa có rễ thật, thân nhỏ không phân nhánh, sinh sản bằng bào tử.', en: 'No vascular tissue or true roots; small stems reproducing by spores.' }
          },
          {
            id: 'b6lf-r2',
            front: { vi: 'Ngành Dương xỉ (Bài 35)', en: 'Ferns (L35)' },
            back: { vi: 'Có mạch dẫn, rễ thật, lá non cuộn tròn, có ổ túi bào tử ở mặt dưới lá già.', en: 'Vascular, true roots, coiled young leaves, spore clusters under mature leaves.' }
          },
          {
            id: 'b6lf-r3',
            front: { vi: 'Ngành Hạt trần & Hạt kín', en: 'Gymnosperms & Angiosperms' },
            back: { vi: 'Hạt trần (thông) có nón, hạt lộ; Hạt kín (bí ngô) có hoa, quả chứa hạt bên trong.', en: 'Gymnosperms (pine) have cones and naked seeds; Angiosperms have flowers and fruits.' }
          },
          {
            id: 'b6lf-r4',
            front: { vi: 'Chọn dụng cụ quan sát thực địa', en: 'Choosing field viewing tools' },
            back: { vi: 'Mắt thường (gần, lớn), kính lúp (nhỏ), ống nhòm (ở xa, chim bay), máy ảnh.', en: 'Eyes (near, large), magnifier (small), binoculars (far), camera.' }
          },
          {
            id: 'b6lf-r5',
            front: { vi: 'Nhãn dán mẫu (Bài 39)', en: 'Specimen label (L39)' },
            back: { vi: 'Giấy trắng 5 cm × 8 cm bọc túi nylon: tên loài, địa điểm, môi trường, ngày, người lấy.', en: '5 × 8 cm white paper in plastic: species, place, habitat, date, collector.' }
          },
          {
            id: 'b6lf-r6',
            front: { vi: 'An toàn & bảo vệ sinh vật', en: 'Field safety & conservation' },
            back: { vi: 'Khoá vợt khi bắt bướm; dùng panh với loài đốt/độc; ưu tiên chụp ảnh, không bắt bừa bãi.', en: 'Fold net rim for insects; use forceps for stinging ones; prefer photos.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
