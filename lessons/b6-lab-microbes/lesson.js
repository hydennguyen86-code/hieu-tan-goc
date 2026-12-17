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
    S.t(103, 68, 'Nước sôi 100 °C', 'Boiling 100 °C', { bold: true, fill: '#991b1b', size: 19 }) +
    S.t(103, 122, 'Sữa không đông', 'Does not set', { fill: '#7f1d1d', size: 19 }) +
    S.rect(214, 28, 166, 164, 10, '#f0fdf4', '#16a34a', 2) +
    S.t(297, 68, 'Ấm khoảng 50 °C', 'Warm ~50 °C', { bold: true, fill: '#166534', size: 19 }) +
    S.t(297, 122, 'Ủ 10–12 giờ đông', 'Sets in 10–12 h', { fill: '#14532d', size: 19 })
  );

  var svgYoghurt = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#eff6ff', '#2563eb', 2) +
    S.t(103, 62, 'Làm sữa chua', 'Make yoghurt', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(103, 108, 'Nước ấm ~50 °C', 'Warm water ~50 °C', { size: 19 }) +
    S.t(103, 152, 'Ủ 10–12 giờ', 'Incubate 10–12 h', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(297, 62, 'Soi vi khuẩn', 'View bacteria', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(297, 108, 'Pha loãng 10 mL', 'Dilute in 10 mL', { size: 19 }) +
    S.t(297, 152, 'Không đường, 40x', 'Plain, 40x lens', { size: 19 })
  );

  var svgProtists = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#e0f2fe', '#0284c7', 2) +
    S.t(103, 62, 'Nguyên sinh vật', 'Protists', { bold: true, fill: '#0369a1', size: 19 }) +
    S.t(103, 108, 'Trùng roi, giày', 'Euglena, etc.', { size: 19 }) +
    S.t(103, 152, 'Bơi rất nhanh', 'Swim very fast', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#fefce8', '#ca8a04', 2) +
    S.t(297, 62, 'Mẹo sợi bông', 'Cotton trick', { bold: true, fill: '#854d0e', size: 19 }) +
    S.t(297, 108, 'Đặt vài sợi bông', 'Add cotton fibers', { size: 19 }) +
    S.t(297, 152, 'Giữ chậm để soi', 'Slow them down', { size: 19 })
  );

  var svgFungi = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 170, 164, 10, '#fff7ed', '#ea580c', 2) +
    S.t(103, 62, 'Nấm mốc', 'Mold fungi', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(103, 108, 'Panh gắp, tách nhẹ', 'Forceps, tease', { size: 19 }) +
    S.t(103, 152, 'Đeo găng, khẩu trang', 'Gloves & mask', { size: 19 }) +
    S.rect(212, 28, 170, 164, 10, '#ede9fe', '#7c3aed', 2) +
    S.t(297, 62, 'Nấm đảm lớn', 'Large mushroom', { bold: true, fill: '#5b21b6', size: 19 }) +
    S.t(297, 108, 'Mũ, phiến, cuống', 'Cap, gills, stem', { size: 19 }) +
    S.t(297, 152, 'Bổ dọc xem cấu tạo', 'Cut vertically', { size: 19 })
  );

  var svgConnect = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 162, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(99, 64, 'Bài 27, 30, 32', 'Lessons 27,30,32', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(99, 114, 'Vi khuẩn, nấm', 'Bacteria, fungi', { size: 19 }) +
    S.t(99, 154, 'Lợi ích & tác hại', 'Uses & harms', { size: 19 }) +
    S.line(182, 110, 214, 110, '#0f172a', 3) +
    '<polygon points="218,110 206,103 206,117" fill="#0f172a"/>' +
    S.rect(220, 28, 162, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(301, 64, 'Thực hành', 'Lab work', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(301, 114, 'Ủ sữa chua', 'Make yoghurt', { size: 19 }) +
    S.t(301, 154, 'Soi an toàn', 'Safe viewing', { size: 19 })
  );

  var svgSummary = S.wrap(
    S.rect(8, 8, 384, 204, 14, '#f8fafc', '#cbd5e1', 1.5) +
    S.rect(18, 28, 114, 164, 10, '#dbeafe', '#2563eb', 2) +
    S.t(75, 72, 'Sữa chua', 'Yoghurt', { bold: true, fill: '#1d4ed8', size: 19 }) +
    S.t(75, 128, '~50 °C, 10–12h', '~50 °C, 10–12h', { size: 19 }) +
    S.rect(143, 28, 114, 164, 10, '#dcfce7', '#16a34a', 2) +
    S.t(200, 72, 'Nguyên sinh', 'Protists', { bold: true, fill: '#15803d', size: 19 }) +
    S.t(200, 128, 'Sợi bông giữ', 'Cotton fibers', { size: 19 }) +
    S.rect(268, 28, 114, 164, 10, '#ffedd5', '#ea580c', 2) +
    S.t(325, 72, 'Nấm, mốc', 'Fungi, mold', { bold: true, fill: '#c2410c', size: 19 }) +
    S.t(325, 128, 'Găng, khẩu trang', 'Gloves, mask', { size: 19 })
  );

  KL.registerLesson({
    id: 'b6-lab-microbes',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao pha sữa chua bằng nước sôi lại hỏng và cần thả sợi bông khi soi trùng giày?',
      en: 'Why does boiling water ruin yoghurt and why add cotton fibers when viewing protists?'
    },
    terms: [
      { vi: 'vi khuẩn lactic', en: 'lactic acid bacteria' },
      { vi: 'sợi bông', en: 'cotton fibers' },
      { vi: 'nấm mốc', en: 'mold fungi' },
      { vi: 'nấm đảm', en: 'basidiomycete mushroom' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-17', title: { vi: 'Quan sát vi khuẩn', en: 'Observing bacteria' }, url: 'https://www.youtube.com/watch?v=CRKwhJjc8QI' },
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-17', title: { vi: 'Quan sát các loại nấm', en: 'Observing fungi' }, url: 'https://www.youtube.com/watch?v=muy7IOkFbIk' },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Vi khuẩn sữa chua dưới kính hiển vi (tiếng Anh)', en: 'Yoghurt bacteria under the microscope' },
        url: 'https://www.youtube.com/results?search_query=yogurt+bacteria+under+microscope+school+lab'
      },
      {
        kind: 'search',
        lang: 'en',
        source: 'YouTube',
        title: { vi: 'Quan sát nấm mốc bánh mì dưới kính hiển vi (tiếng Anh)', en: 'Observing bread mold under a microscope' },
        url: 'https://www.youtube.com/results?search_query=observing+bread+mold+fungi+under+microscope'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Con muốn sữa chua nhanh đông nên đổ thẳng nước vừa đun sôi 100 °C vào hộp sữa chua giống. Ủ cả đêm, sữa vẫn lỏng như nước.',
          en: 'Hoping to make yoghurt faster, you pour 100 °C boiling water straight into the starter. After a night, it stays runny.'
        },
        prompt: {
          vi: 'Vì sao dùng nước sôi 100 °C lại làm mẻ sữa chua không đông được?',
          en: 'Why does pouring 100 °C boiling water stop the yoghurt from setting?'
        },
        figure: {
          svg: svgHook,
          alt: {
            vi: 'So sánh pha nước sôi 100 độ C sữa không đông với nước ấm khoảng 50 độ C ủ 10 đến 12 giờ sữa đông tốt.',
            en: 'Comparison between 100 °C boiling water failing to set and warm ~50 °C water setting in 10–12 hours.'
          }
        },
        options: [
          { text: { vi: 'Nhiệt độ quá cao làm chết vi khuẩn lên men trong sữa chua giống', en: 'Excess heat kills the fermenting bacteria in the starter' } },
          { text: { vi: 'Nước sôi làm mất hết đường trong sữa đặc', en: 'Boiling water erases all sugar from condensed milk' } },
          { text: { vi: 'Vi khuẩn sữa chua chỉ sống được trong tủ đá', en: 'Yoghurt bacteria only live inside a freezer' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Cần để nước sôi nguội xuống khoảng 50 °C rồi mới trộn sữa chua giống để vi khuẩn lactic sống và lên men tốt.',
          en: 'Let boiled water cool to around 50 °C before mixing the starter so lactic acid bacteria survive and ferment.'
        }
      },

      explore: {
        intro: {
          vi: 'Điều chỉnh nhiệt độ nước pha và thời gian ủ trong thùng xốp để tìm điều kiện làm sữa chua đông ngon theo SGK KHTN 6.',
          en: 'Adjust water temperature and incubation time to find the textbook conditions for smooth yoghurt.'
        },
        widget: 'b6-lab-microbes/yoghurt-lab',
        tasks: [
          {
            id: 'b6lm-t1',
            auto: true,
            text: { vi: 'Thử kéo nhiệt độ lên cao (≥ 70 °C) để xem chuyện gì xảy ra với vi khuẩn giống.', en: 'Raise temperature high (≥ 70 °C) to see what happens to starter bacteria.' }
          },
          {
            id: 'b6lm-t2',
            auto: true,
            text: { vi: 'Chỉnh về vùng chuẩn SGK (khoảng 50 °C và ủ 10–12 giờ) để sữa chua đông mịn.', en: 'Set near the textbook target (~50 °C and 10–12 hours) for smooth yoghurt.' }
          },
          {
            id: 'b6lm-t3',
            text: { vi: 'Giải thích vì sao sau khi ủ đủ 10–12 giờ cần cho sữa chua vào tủ lạnh.', en: 'Explain why yoghurt must be refrigerated after 10–12 hours of incubation.' }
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
                  vi: 'Làm sữa chua (Bài 28): pha sữa đặc, sữa chua giống ở ~50 °C rồi ủ ấm 10–12 giờ.',
                  en: 'Yoghurt (L28): mix condensed milk and plain starter at ~50 °C, then incubate 10–12 h.'
                },
                alt: {
                  vi: 'Quy trình làm sữa chua ở 50 độ C trong 10 đến 12 giờ và soi vi khuẩn ở 40x.',
                  en: 'Yoghurt making at ~50 °C for 10–12 h and viewing bacteria at 40x.'
                },
                svg: svgYoghurt
              },
              {
                text: {
                  vi: 'Soi nguyên sinh vật (Bài 31): thả vài sợi bông vào giọt nước ao để giữ chậm trùng roi, trùng giày.',
                  en: 'Protists (L31): add cotton fibers into the pond drop to slow fast swimmers.'
                },
                alt: {
                  vi: 'Dùng vài sợi bông tạo chuồng nhỏ giữ chậm trùng roi và trùng giày khi soi kính hiển vi.',
                  en: 'Using cotton fibers to slow down euglena and paramecium under the microscope.'
                },
                svg: svgProtists
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn thực hành: cẩn thận bỏng khi dùng nước nóng; khi quan sát nấm mốc phải đeo găng tay, khẩu trang và rửa tay sạch trước, sau thí nghiệm; không ăn thực phẩm mốc hay nấm lạ ngoài tự nhiên.',
              en: 'Lab safety: avoid scalds from hot water; wear gloves and a mask when observing mold and wash hands before and after; never eat moldy food or wild unknown mushrooms.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6lm-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Khi làm tiêu bản quan sát trùng roi và trùng giày trong giọt nước ao (Bài 31), cho thêm vài sợi bông vào giọt nước để làm gì?',
                en: 'In Lesson 31, why place a few cotton fibers into the pond water drop before lowering the coverslip?'
              },
              explain: {
                vi: 'Các sợi bông tạo thành những "chuồng nhỏ" hạn chế sự di chuyển nhanh của trùng roi và trùng giày.',
                en: 'Cotton fibers form tiny pens that restrict fast movement of euglena and paramecium.'
              },
              options: [
                { text: { vi: 'Giữ chậm các trùng bơi nhanh để dễ soi', en: 'Slow fast swimmers for easy viewing' }, correct: true, feedback: { vi: 'Chuẩn xác! Sợi bông tạo các ô nhỏ giữ trùng roi và trùng giày bơi chậm lại.', en: 'Right! Cotton fibers create tiny traps that slow down protists.' } },
                { text: { vi: 'Làm thức ăn cho trùng giày lớn to bằng hạt gạo', en: 'Feed paramecium so they grow as big as rice grains' }, feedback: { vi: 'Sợi bông không phải thức ăn và trùng giày vẫn là sinh vật hiển vi.', en: 'Cotton fibers are not food, and paramecium stays microscopic.' } },
                { text: { vi: 'Hút cạn sạch nước trên lam kính để tiêu bản khô hẳn', en: 'Soak up all water so the slide becomes completely dry' }, feedback: { vi: 'Chỉ cho vài sợi bông mảnh; vẫn giữ giọt nước để sinh vật còn sống.', en: 'Only a few tiny fibers are used so the drop stays wet.' } },
                { text: { vi: 'Nhuộm tím các sợi nấm mốc lẫn trong nước ao', en: 'Stain mold threads purple inside the pond drop' }, feedback: { vi: 'Sợi bông không có thuốc nhuộm mà chỉ có tác dụng cơ học làm chậm trùng.', en: 'Cotton fibers are not a stain; they physically slow movement.' } }
              ]
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: {
                  vi: 'Quan sát mốc (Bài 33): gắp bằng panh, nhỏ 1–2 giọt nước, tách nhẹ rồi soi 10x, 40x.',
                  en: 'Mold (L33): pick a tiny tuft with forceps, add 1–2 water drops, tease gently, view 10x–40x.'
                },
                alt: {
                  vi: 'Quan sát nấm mốc an toàn bằng găng tay, khẩu trang và bổ dọc nấm đảm lớn.',
                  en: 'Safe observation of mold with gloves/mask and vertical section of a mushroom.'
                },
                svg: svgFungi
              },
              {
                text: {
                  vi: 'Bổ dọc nấm lớn (nấm rơm, nấm sò) để thấy mũ, phiến, cuống và sợi nấm.',
                  en: 'Slice large mushrooms vertically to observe the cap, gills, stalk, and hyphae.'
                },
                alt: {
                  vi: 'Ba thực hành vi sinh: làm sữa chua, soi nguyên sinh vật và quan sát nấm.',
                  en: 'Three microbiology labs: yoghurt, protists, and fungi.'
                },
                svg: svgSummary
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'b6lm-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Theo Bài 28, khi chuẩn bị mẫu sữa chua để soi vi khuẩn dưới kính hiển vi, vì sao SGK lưu ý dùng sữa chua không đường?',
                en: 'Per Lesson 28, why does the textbook advise using plain (unsweetened) yoghurt to view bacteria?'
              },
              explain: {
                vi: 'Sữa chua không đường pha loãng với 10 mL nước cất giúp nền tiêu bản sạch, dễ nhìn rõ vi khuẩn hơn.',
                en: 'Plain yoghurt diluted in 10 mL distilled water keeps the slide cleaner so bacteria show clearly.'
              },
              options: [
                { text: { vi: 'Giữ mẫu sạch, ít tạp chất che khuất vi khuẩn', en: 'Keeps the slide cleaner with fewer impurities' }, correct: true, feedback: { vi: 'Đúng rồi! SGK Bài 28 lưu ý dùng sữa chua không đường và pha loãng với 10 mL nước cất.', en: 'Correct! Lesson 28 specifies plain yoghurt diluted in 10 mL distilled water.' } },
                { text: { vi: 'Vì sữa chua có đường hoàn toàn không có vi khuẩn nào', en: 'Because sweetened yoghurt contains zero bacteria at all' }, feedback: { vi: 'Sữa chua có đường vẫn lên men nhờ vi khuẩn, nhưng kém rõ khi làm tiêu bản soi.', en: 'Sweetened yoghurt still has bacteria, just harder to observe cleanly.' } },
                { text: { vi: 'Vì sữa chua không đường có màu đỏ tím sẵn như nhuộm Gram', en: 'Because plain yoghurt is naturally purple like a Gram stain' }, feedback: { vi: 'Sữa chua không đường màu trắng, không có thuốc nhuộm Gram.', en: 'Plain yoghurt is white and contains no Gram stain.' } },
                { text: { vi: 'Vì đường sẽ làm tan chảy lam kính thuỷ tinh ngay lập tức', en: 'Because sugar immediately melts glass microscope slides' }, feedback: { vi: 'Đường không làm chảy thuỷ tinh mà chỉ làm mẫu dính và khó soi rõ.', en: 'Sugar cannot melt glass; it just makes viewing messier.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: svgSummary,
          alt: {
            vi: 'Ba thực hành chính Bài 28, 31, 33: làm sữa chua ~50 °C trong 10–12 giờ, sợi bông soi nguyên sinh vật, bảo hộ khi soi nấm mốc.',
            en: 'Three lab topics: yoghurt at ~50 °C for 10–12 h, cotton fibers for protists, PPE for mold.'
          }
        },
        keyPoints: [
          {
            text: { vi: 'Pha sữa chua ở khoảng 50 °C, ủ 10–12 giờ rồi cất tủ lạnh.', en: 'Mix yoghurt at ~50 °C, incubate 10–12 h, then chill.' },
            alt: { vi: 'Quy trình làm sữa chua và soi vi khuẩn.', en: 'Yoghurt making and bacteria viewing.' },
            svg: svgYoghurt
          },
          {
            text: { vi: 'Soi vi khuẩn dùng sữa chua không đường pha loãng 10 mL nước.', en: 'View bacteria using plain yoghurt diluted in 10 mL water.' },
            alt: { vi: 'Kết nối bài vi khuẩn và nấm.', en: 'Connecting bacteria and fungi lessons.' },
            svg: svgConnect
          },
          {
            text: { vi: 'Thả vài sợi bông vào giọt nước ao để giữ chậm nguyên sinh vật.', en: 'Add cotton fibers to pond drops to slow protists.' },
            alt: { vi: 'Mẹo sợi bông soi nguyên sinh vật.', en: 'Cotton fiber trick for protists.' },
            svg: svgProtists
          },
          {
            text: { vi: 'Đeo găng, khẩu trang, rửa tay khi soi mốc; không ăn nấm lạ.', en: 'Wear gloves and mask with mold; never eat unknown mushrooms.' },
            alt: { vi: 'Quan sát nấm mốc và nấm đảm.', en: 'Observing mold and mushrooms.' },
            svg: svgFungi
          }
        ],
        links: [
          {
            lesson: 'b6-bacteria',
            note: {
              vi: 'Ôn lại cấu tạo và vai trò lên men thực phẩm của vi khuẩn (KHTN 6 Bài 27).',
              en: 'Review bacterial structure and food fermentation roles (Science 6 Lesson 27).'
            }
          },
          {
            lesson: 'b6-protists-fungi',
            note: {
              vi: 'Ôn lại đặc điểm nguyên sinh vật và các nhóm nấm (KHTN 6 Bài 30, 32).',
              en: 'Review protists and major fungi groups (Science 6 Lessons 30, 32).'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6lm-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Hùng nói: "Ủ sữa chua ở 80 °C càng nóng thì vi khuẩn hoạt động càng mạnh, chỉ cần 2 giờ là đông." Hùng sai ở đâu?',
              en: 'Hung says: "Incubating yoghurt at 80 °C makes bacteria work faster, setting in 2 hours." Where is Hung wrong?'
            },
            explain: {
              vi: 'Nhiệt độ quá cao (như 80 °C) làm chết vi khuẩn lactic; SGK hướng dẫn pha ở khoảng 50 °C và ủ ấm 10–12 giờ.',
              en: 'High heat like 80 °C kills lactic bacteria; the textbook uses ~50 °C and 10–12 hours.'
            },
            options: [
              { text: { vi: '80 °C làm chết vi khuẩn; cần ~50 °C, ủ 10–12 giờ', en: '80 °C kills bacteria; use ~50 °C for 10–12 h' }, correct: true, feedback: { vi: 'Chính xác! Vi khuẩn lactic chỉ lên men tốt trong khoảng ấm phù hợp (~50 °C khi pha).', en: 'Spot on! Lactic bacteria survive warm mixing (~50 °C), not scalding heat.' } },
              { text: { vi: 'Phải đun sôi hỗn hợp suốt 12 giờ trên bếp mới đông được', en: 'You must boil the mixture on a stove for 12 hours' }, feedback: { vi: 'Đun sôi liên tục diệt sạch vi khuẩn lactic nên sữa không thể thành sữa chua.', en: 'Continuous boiling kills all bacteria so yoghurt cannot form.' } },
              { text: { vi: 'Sữa chua đông nhờ gió lạnh nên cần mở nắp thùng xốp ra', en: 'Yoghurt sets from cold wind so keep the foam box open' }, feedback: { vi: 'Thùng xốp cần đậy kín nắp để giữ ấm ổn định trong 10–12 giờ.', en: 'Keep the foam box closed to maintain warmth for 10–12 hours.' } },
              { text: { vi: 'Hùng nói đúng vì vi khuẩn sữa chua ưa nhiệt độ sôi 100 °C', en: 'Hung is right because yoghurt bacteria love 100 °C boiling water' }, feedback: { vi: 'Nước sôi diệt vi khuẩn lên men trong sữa chua giống.', en: 'Boiling water kills the fermenting bacteria in the starter.' } }
            ]
          },
          {
            id: 'b6lm-p2',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Sau khi ủ ấm đủ 10–12 giờ, nếu con để các lọ sữa chua ở ngoài nhiệt độ phòng nhiều ngày thay vì cho vào tủ lạnh thì điều gì xảy ra?',
              en: 'After 10–12 hours of incubation, what happens if you leave the yoghurt jars at room temperature for days instead of refrigerating?'
            },
            explain: {
              vi: 'Để ngoài nhiệt độ phòng, vi khuẩn tiếp tục lên men mạnh làm sữa chua quá chua và dễ hỏng.',
              en: 'At room temperature, bacteria keep fermenting, turning the yoghurt overly sour and spoiled.'
            },
            options: [
              { text: { vi: 'Vi khuẩn tiếp tục lên men mạnh làm sữa quá chua và hỏng', en: 'Bacteria keep fermenting, making it overly sour and spoiled' }, correct: true, feedback: { vi: 'Đúng rồi! Cất tủ lạnh giúp làm chậm hoạt động vi khuẩn để giữ vị ngon và bảo quản lâu.', en: 'Right! Refrigeration slows bacterial activity to preserve taste and safety.' } },
              { text: { vi: 'Sữa chua tự biến ngược lại thành sữa đặc và nước lọc ban đầu', en: 'Yoghurt turns back into condensed milk and plain water' }, feedback: { vi: 'Quá trình lên men không đảo ngược lại thành sữa đặc được.', en: 'Fermentation does not reverse back into condensed milk.' } },
              { text: { vi: 'Sữa chua càng ngọt thêm như thêm nhiều đường mới', en: 'Yoghurt becomes sweeter as if extra sugar were added' }, feedback: { vi: 'Vi khuẩn tiếp tục tạo thêm acid lactic nên sữa càng chua gắt hơn.', en: 'Bacteria make more lactic acid, making the yoghurt sourer.' } },
              { text: { vi: 'Sữa chua tự đông cứng thành đá ngay ở nhiệt độ phòng', en: 'Yoghurt freezes solid into ice at room temperature' }, feedback: { vi: 'Ở nhiệt độ phòng sữa không đóng băng mà bị tách nước và quá chua.', en: 'At room temperature it separates and sours rather than freezing.' } }
            ]
          },
          {
            id: 'b6lm-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi dùng sữa tươi thay cho nước lọc để làm sữa chua theo lưu ý ở Bài 28, con cần xử lí sữa tươi thế nào?',
              en: 'Per the Lesson 28 note, if you use fresh milk instead of water to make yoghurt, how should you heat it?'
            },
            explain: {
              vi: 'SGK Bài 28 lưu ý: khi dùng sữa tươi, chỉ đun ấm đến khoảng 50 °C, không đun sôi.',
              en: 'Lesson 28 notes: when using fresh milk, warm it only to about 50 °C without boiling.'
            },
            options: [
              { text: { vi: 'Chỉ đun ấm đến khoảng 50 °C, không đun sôi', en: 'Warm it only to about 50 °C without boiling' }, correct: true, feedback: { vi: 'Tuyệt vời! Sữa tươi tiệt trùng chỉ cần làm ấm khoảng 50 °C là trộn được ngay.', en: 'Great! Pasteurized fresh milk only needs warming to ~50 °C.' } },
              { text: { vi: 'Đun sôi sùng sục rồi đổ ngay sữa chua giống vào khi đang sôi', en: 'Boil vigorously and stir in starter while boiling' }, feedback: { vi: 'Không đun sôi sữa tươi và tuyệt đối không pha giống khi sữa đang sôi.', en: 'Do not boil fresh milk or mix starter into boiling liquid.' } },
              { text: { vi: 'Để sữa tươi đóng băng cứng rồi trộn với sữa chua giống', en: 'Freeze the fresh milk solid before mixing starter' }, feedback: { vi: 'Quá lạnh làm vi khuẩn hầu như ngừng hoạt động nên sữa không đông.', en: 'Freezing stops bacteria from fermenting the milk.' } },
              { text: { vi: 'Đổ trực tiếp thêm 1 lít nước muối đặc vào sữa tươi', en: 'Pour a liter of concentrated salt water into fresh milk' }, feedback: { vi: 'Không dùng nước muối để làm sữa chua.', en: 'Salt water is never used for making yoghurt.' } }
            ]
          },
          {
            id: 'b6lm-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Khi bổ dọc một cây nấm đảm tươi ở Bài 33 (như nấm rơm hoặc nấm sò), những bộ phận nào thường quan sát thấy?',
              en: 'When slicing a fresh mushroom vertically in Lesson 33, which parts are commonly observed?'
            },
            explain: {
              vi: 'Cấu tạo nấm đảm trong Hình 33.4 SGK gồm: vảy nấm, mũ nấm, phiến nấm, cổ nấm, cuống nấm, bao gốc, sợi nấm.',
              en: 'Textbook Figure 33.4 shows scales, cap, gills, ring, stalk, volva, and hyphae.'
            },
            options: [
              { text: { vi: 'Mũ nấm, phiến nấm, cuống nấm và sợi nấm', en: 'Cap, gills, stalk, and hyphae' }, correct: true, feedback: { vi: 'Chính xác! Đó là các bộ phận đặc trưng của nấm đảm trong Hình 33.4 SGK.', en: 'Correct! Those are classic parts of a mushroom in textbook Figure 33.4.' } },
              { text: { vi: 'Rễ cọc, thân gỗ, cành lá xanh và hạt kín', en: 'Taproot, woody trunk, green leaves, and seeds' }, feedback: { vi: 'Nấm không phải thực vật nên không có lá xanh, hoa hay hạt.', en: 'Fungi are not plants and lack green leaves, flowers, or seeds.' } },
              { text: { vi: 'Thành tế bào hành tây và trứng cá tách rời', en: 'Onion cell walls and separated fish eggs' }, feedback: { vi: 'Đó là mẫu vật của Bài 21, không phải cấu tạo của nấm.', en: 'Those were specimens from Lesson 21, not mushroom parts.' } },
              { text: { vi: 'Lông bơi và roi bơi giúp nấm bơi nhanh trong nước', en: 'Cilia and flagella that help mushrooms swim' }, feedback: { vi: 'Lông bơi, roi bơi là cơ quan di chuyển của trùng giày và trùng roi.', en: 'Cilia and flagella belong to paramecium and euglena.' } }
            ]
          },
          {
            id: 'b6lm-p5',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Khi thực hành quan sát bánh mì bị mốc (Bài 33), bạn Lan định dùng tay trần bẻ mốc và không đeo khẩu trang. Cần nhắc Lan điều gì?',
              en: 'In Lesson 33 on bread mold, Lan wants to break mold bare-handed without a mask. What should you remind her?'
            },
            explain: {
              vi: 'Bào tử nấm mốc dễ phát tán và gây hại; cần dùng panh gắp, đeo găng tay, khẩu trang và rửa tay sạch.',
              en: 'Mold spores spread easily and can harm health; use forceps, wear gloves and a mask, and wash hands.'
            },
            options: [
              { text: { vi: 'Đeo găng, khẩu trang, dùng panh và rửa tay', en: 'Wear gloves, mask, use forceps, wash hands' }, correct: true, feedback: { vi: 'Rất an toàn! Bảo hộ đúng cách giúp tránh hít bào tử mốc và giữ vệ sinh phòng thí nghiệm.', en: 'Very safe! Proper PPE prevents inhaling mold spores and keeps hands clean.' } },
              { text: { vi: 'Nếm thử một ít mốc bánh mì để xem có vị chua không', en: 'Taste a little bread mold to check if it is sour' }, feedback: { vi: 'Tuyệt đối không nếm hay ăn thực phẩm đã bị mốc vì có thể chứa độc tố.', en: 'Never taste or eat moldy food because it may contain toxins.' } },
              { text: { vi: 'Thổi mạnh vào đám mốc để bào tử bay khắp phòng học', en: 'Blow hard on the mold so spores float around the room' }, feedback: { vi: 'Không thổi vào mẫu mốc vì làm phát tán bào tử nấm mốc vào không khí.', en: 'Never blow on mold because spores disperse into the air.' } },
              { text: { vi: 'Chỉ cần lau tay vào áo là sạch, không cần rửa tay', en: 'Just wipe hands on your shirt instead of washing' }, feedback: { vi: 'SGK nhấn mạnh luôn rửa tay bằng xà phòng trước và sau khi thực hành.', en: 'The textbook emphasizes washing hands before and after the lab.' } }
            ]
          },
          {
            id: 'b6lm-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: svgConnect,
              alt: {
                vi: 'Sơ đồ kết nối kiến thức Vi khuẩn (Bài 27), Nguyên sinh vật và Nấm (Bài 30, 32) với 3 bài thực hành (Bài 28, 31, 33).',
                en: 'Diagram connecting Bacteria (L27), Protists and Fungi (L30, L32) to practical labs (L28, L31, L33).'
              }
            },
            prompt: {
              vi: 'Liên hệ Bài 27 (Vi khuẩn) và Bài 32 (Nấm): cặp nào ghép đúng vai trò của sinh vật gặp trong bài thực hành này?',
              en: 'Linking Lessons 27 (Bacteria) and 32 (Fungi): which pair matches a lab organism with its role?'
            },
            explain: {
              vi: 'Vi khuẩn lactic lên men sữa thành sữa chua (có lợi); nấm mốc trên bánh mì, quả cam làm hỏng thực phẩm (có hại).',
              en: 'Lactic bacteria ferment milk into yoghurt (useful); bread/orange mold spoils food (harmful).'
            },
            options: [
              { text: { vi: 'Vi khuẩn lactic làm sữa chua; mốc làm hỏng bánh', en: 'Lactic bacteria make yoghurt; mold spoils bread' }, correct: true, feedback: { vi: 'Chuẩn xác! Hiểu rõ lợi ích và tác hại giúp ta ứng dụng và phòng tránh đúng cách.', en: 'Spot on! Knowing helpful and harmful roles guides safe everyday use.' } },
              { text: { vi: 'Mốc bánh mì dùng để ủ sữa chua; vi khuẩn lactic làm hỏng cam', en: 'Bread mold ferments yoghurt; lactic bacteria spoil oranges' }, feedback: { vi: 'Ngược rồi: vi khuẩn lactic mới làm sữa chua, còn mốc làm hỏng bánh mì và quả cam.', en: 'Reversed: lactic bacteria make yoghurt while mold spoils bread and oranges.' } },
              { text: { vi: 'Mọi loại nấm ngoài thiên nhiên đều ăn được như nấm rơm', en: 'Every wild mushroom in nature is edible like straw mushrooms' }, feedback: { vi: 'Nhiều loài nấm hoang dại chứa độc tố rất nguy hiểm, tuyệt đối không tự hái ăn.', en: 'Many wild mushrooms are poisonous; never pick and eat unknown ones.' } },
              { text: { vi: 'Trùng roi và trùng giày là hai loại nấm lớn ăn được', en: 'Euglena and paramecium are two edible large mushrooms' }, feedback: { vi: 'Trùng roi và trùng giày là nguyên sinh vật đơn bào, không phải nấm lớn.', en: 'Euglena and paramecium are unicellular protists, not mushrooms.' } }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Vận dụng kiến thức thực hành về vi khuẩn, nguyên sinh vật và nấm vào sinh hoạt hằng ngày.',
          en: 'Apply your lab skills with bacteria, protists, and fungi to everyday home situations.'
        },
        questions: [
          {
            id: 'b6lm-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Ở nhà, con cùng bố mẹ làm sữa chua theo đúng Bài 28. Con dùng nhiệt kế đo nước pha thấy đang 78 °C. Bước hợp lí tiếp theo là gì?',
              en: 'Making yoghurt at home with parents per Lesson 28, your thermometer reads 78 °C. What should you do next?'
            },
            explain: {
              vi: '78 °C còn quá nóng so với mốc ~50 °C của SGK; cần đợi nước nguội xuống khoảng 50 °C rồi mới trộn sữa chua giống.',
              en: '78 °C is too hot compared to ~50 °C; let it cool to about 50 °C before adding starter.'
            },
            options: [
              { text: { vi: 'Đợi nước nguội xuống ~50 °C rồi mới trộn giống', en: 'Let water cool to ~50 °C before mixing' }, correct: true, feedback: { vi: 'Đúng kĩ thuật! Đo lại nhiệt kế đến khoảng 50 °C giúp vi khuẩn giống khoẻ mạnh.', en: 'Good technique! Checking ~50 °C keeps the starter bacteria alive.' } },
              { text: { vi: 'Đổ ngay hộp sữa chua giống vào khi nước đang 78 °C', en: 'Pour the yoghurt starter straight into 78 °C water' }, feedback: { vi: '78 °C sẽ làm chết vi khuẩn lên men lactic khiến mẻ sữa chua bị hỏng.', en: '78 °C will kill lactic bacteria and ruin the yoghurt.' } },
              { text: { vi: 'Đun nóng thêm lên 95 °C cho vi khuẩn hoạt động nhanh hơn', en: 'Heat it further to 95 °C so bacteria work faster' }, feedback: { vi: 'Càng nóng trên 65–70 °C vi khuẩn càng nhanh chết.', en: 'Higher heat kills bacteria even faster.' } },
              { text: { vi: 'Cho ngay hỗn hợp vào ngăn đá tủ lạnh 12 giờ để lên men', en: 'Put the mixture in the freezer for 12 hours to ferment' }, feedback: { vi: 'Cần ủ ấm trong thùng xốp 10–12 giờ trước, sau khi đông mới cất ngăn mát tủ lạnh.', en: 'Incubate warm for 10–12 hours first, then chill in the fridge.' } }
            ]
          },
          {
            id: 'b6lm-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Mở tủ thấy ổ bánh mì đã nổi đốm mốc xanh ở một góc. Cách xử lí an toàn nhất ở nhà là gì?',
              en: 'You open a cupboard and see green mold spots on one corner of a loaf of bread. What is safest?'
            },
            explain: {
              vi: 'Sợi nấm mốc đã lan sâu bên trong bánh mì dù mắt thường chưa thấy hết, nên cần bỏ cả ổ bánh và rửa tay.',
              en: 'Mold hyphae spread deep inside bread beyond visible spots, so discard the loaf and wash hands.'
            },
            options: [
              { text: { vi: 'Bỏ cả ổ bánh mì bị mốc và rửa tay sạch', en: 'Discard the whole loaf and wash hands' }, correct: true, feedback: { vi: 'An toàn nhất! Sợi nấm mốc có thể lan rộng bên trong bánh mì và gây ngộ độc.', en: 'Safest choice! Hidden hyphae spread inside bread and can cause illness.' } },
              { text: { vi: 'Cắt bỏ chút góc mốc rồi ăn phần bánh mì còn lại', en: 'Cut off the moldy corner and eat the rest of the bread' }, feedback: { vi: 'Sợi nấm mốc nhỏ li ti thường đã lan sâu vào phần bánh trông có vẻ lành.', en: 'Microscopic mold threads often spread into the clean-looking part.' } },
              { text: { vi: 'Rửa ổ bánh mì dưới vòi nước lạnh rồi nướng lại ăn', en: 'Rinse the moldy bread under cold water and toast it' }, feedback: { vi: 'Rửa hay nướng không loại bỏ hết độc tố nấm mốc trong bánh.', en: 'Rinsing or toasting cannot reliably remove mold toxins.' } },
              { text: { vi: 'Ghé sát mũi hít thật mạnh đám mốc để kiểm tra mùi', en: 'Sniff deeply right over the mold to check its smell' }, feedback: { vi: 'Không hít sát đám mốc vì dễ hít phải bào tử nấm mốc gây hại hô hấp.', en: 'Avoid sniffing mold closely so you do not inhale spores.' } }
            ]
          },
          {
            id: 'b6lm-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nêu hai điều con cần dặn em nhỏ để giữ an toàn khi gặp nấm mọc ngoài vườn sau mưa và thực phẩm bị mốc trong bếp.',
              en: 'State two safety reminders for a younger sibling about wild mushrooms after rain and moldy food in the kitchen.'
            },
            explain: {
              vi: 'Phòng tránh ngộ độc nấm lạ và bào tử nấm mốc là nguyên tắc an toàn sinh học thiết thực.',
              en: 'Avoiding unknown wild mushrooms and mold spores is essential everyday safety.'
            },
            points: [
              { vi: 'Không tự hái hay ăn nấm lạ mọc ngoài vườn vì nhiều nấm dại có độc.', en: 'Never pick or eat unknown wild mushrooms as many are toxic.' },
              { vi: 'Không ăn hay ngửi sát đồ ăn bị mốc; báo người lớn bỏ đi và rửa tay.', en: 'Do not eat or sniff moldy food; tell adults to discard it and wash hands.' }
            ],
            model: {
              vi: 'Thứ nhất, tuyệt đối không tự hái hay ăn nấm lạ mọc ngoài vườn vì nhiều loài nấm hoang dại rất độc. Thứ hai, không ăn và không ngửi sát thực phẩm bị mốc trong bếp; báo người lớn bỏ đi và rửa tay sạch bằng xà phòng.',
              en: 'First, never pick or eat wild mushrooms in the yard because many are poisonous. Second, never eat or sniff moldy food in the kitchen; ask an adult to throw it away and wash hands with soap.'
            }
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'b6lm-r1',
            front: { vi: 'Nhiệt độ & thời gian ủ sữa chua', en: 'Yoghurt temp & time' },
            back: { vi: 'Pha nước ấm khoảng 50 °C, ủ ấm trong thùng xốp 10–12 giờ, sau đó cất tủ lạnh.', en: 'Mix with ~50 °C water, incubate 10–12 hours, then refrigerate.' }
          },
          {
            id: 'b6lm-r2',
            front: { vi: 'Mẫu soi vi khuẩn sữa chua', en: 'Yoghurt bacteria slide' },
            back: { vi: 'Dùng 1 thìa sữa chua không đường pha loãng 10 mL nước cất, soi 10x rồi 40x.', en: 'Dilute 1 spoon plain yoghurt in 10 mL distilled water; view 10x then 40x.' }
          },
          {
            id: 'b6lm-r3',
            front: { vi: 'Mẹo sợi bông (Bài 31)', en: 'Cotton fiber trick (L31)' },
            back: { vi: 'Cho vài sợi bông vào giọt nước ao trước khi đậy lamen để giữ chậm trùng roi, trùng giày.', en: 'Add cotton fibers to pond drop to slow down fast-moving protists.' }
          },
          {
            id: 'b6lm-r4',
            front: { vi: 'Dùng sữa tươi làm sữa chua', en: 'Using fresh milk for yoghurt' },
            back: { vi: 'Chỉ đun ấm sữa tươi đến khoảng 50 °C, không đun sôi.', en: 'Only warm fresh milk to about 50 °C without boiling.' }
          },
          {
            id: 'b6lm-r5',
            front: { vi: 'Cấu tạo nấm đảm (Bài 33)', en: 'Mushroom structure (L33)' },
            back: { vi: 'Vảy nấm, mũ nấm, phiến nấm, cổ nấm, cuống nấm, bao gốc, sợi nấm.', en: 'Scales, cap, gills, ring, stalk, volva, and hyphae.' }
          },
          {
            id: 'b6lm-r6',
            front: { vi: 'An toàn khi quan sát nấm mốc', en: 'Mold lab safety' },
            back: { vi: 'Đeo găng tay, khẩu trang, dùng panh gắp, rửa tay trước và sau; không ăn nấm lạ.', en: 'Wear gloves and mask, use forceps, wash hands; never eat unknown fungi.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
