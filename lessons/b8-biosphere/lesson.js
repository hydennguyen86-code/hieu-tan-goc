/* Lesson: b8-biosphere — Sinh quyển (KHTN 8 KNTT · Bài 45). */
/* Nguồn đọc thêm (24/12/2026):
 * - Độ sâu lớn nhất khoảng 11 000 m (10 994 m), ánh sáng theo độ sâu: https://noaa.gov/jetstream/ocean/layers-of-ocean
 *   Ba tầng 0–200 m, 200–1 500 m, sâu hơn 1 500 m là cách chia của bài học; NOAA chia thành năm tầng.
 * - Khí hậu Việt Nam (phần lớn nơi mưa 1 400–2 400 mm mỗi năm; núi cao lạnh hơn, Phan Rang khô hơn nhiều): https://en.wikipedia.org/wiki/Climate_of_Vietnam
 * - Ven bờ giàu sinh vật hơn vùng khơi: https://askabiologist.asu.edu/explore/marine
 * - Sao la sống trong rừng Trường Sơn: https://www.esabii.biodic.go.jp/database/mammal/cetartiodactyla/pseudoryx_nghetinhensis.html
 */
(function (root) {
  'use strict';
  var S = root.KL.svg;
  var T = S.t;
  var card = S.card;

  var K = '#334155', INK = '#0f172a', BLUE = '#0369a1', GREEN = '#15803d', BROWN = '#92400e', ORANGE = '#c2410c', VIOLET = '#7c3aed', RED = '#b91c1c';
  function label(x, y, vi, en, fill, anchor, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return label(x, y, s, s, fill, anchor, size || 22); }   // one text for both languages
  function path(d, fill, stroke, w, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (w || 0) + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 12 : r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function circle(x, y, r, fill, stroke, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, a, b, fill, stroke, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function at(x, y, k, inner, flip) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -k : k) + ',' + k + ')">' + inner + '</g>'; }
  function tree(c) { c = c || '#16a34a'; return rect(-5, -30, 10, 30, BROWN, null, 2) + circle(0, -48, 24, c, '#14532d', 2) + circle(-16, -38, 15, c) + circle(16, -38, 15, c); }
  function pine() { return rect(-4, -14, 8, 14, BROWN, null, 1) + path('M0,-72L20,-38H10L24,-14H-24L-10,-38H-20Z', '#166534', '#052e16', 2); }
  function fish(c, mark) { c = c || '#0284c7'; return path('M18,0L32,-10V10Z', c, K, 1.5) + oval(0, 0, 21, 11, c, K) + circle(-12, -3, 2.4, '#fff') + (mark ? circle(4, -1, 6, '#f97316', '#fff', 2) : ''); }
  function worm() { return path('M-34,4Q-22,-10 -10,2Q2,14 14,2Q26,-10 36,-4', 'none', '#be5b50', 8) + circle(34, -5, 1.6, INK); }
  function sun() { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line((Math.cos(a) * 19).toFixed(1), (Math.sin(a) * 19).toFixed(1), (Math.cos(a) * 26).toFixed(1), (Math.sin(a) * 26).toFixed(1), '#f59e0b', 3); } return s + circle(0, 0, 15, '#facc15', '#d97706', 2); }
  function flying() { return path('M-18,-6Q-8,-16 0,0Q8,-16 18,-6', 'none', K, 4); }

  /* 1. Air, ground and water with a living thing in each */
  var picHook = card(rect(8, 10, 384, 190, '#e0f2fe', null, 10) + path('M8,110H200Q222,112 236,150L260,176H392V200H8Z', '#b08968', '#78350f', 2) + path('M222,118H392V176H262L238,150Z', '#38bdf8', BLUE, 2) +
    rect(8, 104, 196, 8, '#4ade80', null, 2) + at(60, 106, 1, tree()) + at(150, 106, 0.9, tree('#65a30d')) + at(214, 46, 1, flying()) + at(250, 84, 0.9, flying()) + at(100, 160, 1.2, worm()) + at(320, 146, 1, fish('#f97316')) +
    label(314, 34, 'Khí quyển', 'Atmosphere', '#1e40af') + label(310, 222, 'Thuỷ quyển', 'Hydrosphere', BLUE) + label(100, 222, 'Thạch quyển', 'Lithosphere', BROWN), 256);

  /* 2. Four climates on land. Not in the order from cold to warm (that is the answer of b8bi-p6). */
  function land(x, y, fill, color, inner, vi, en) { return rect(x, y, 180, 84, fill, color, 10) + inner + label(x + 90, y + 106, vi, en, color); }
  var cactus = path('M0,0V-44M0,-20H-14V-32M0,-14H14V-28', 'none', '#15803d', 9);
  var picTerrestrial = card(
    land(12, 10, '#dcfce7', GREEN, [42, 72, 102, 132, 160].map(function (x, i) { return at(x, i % 2 ? 92 : 86, i % 2 ? 0.95 : 0.75, tree(i % 2 ? '#16a34a' : '#166534')); }).join('') + path('M56,16L52,26M118,16L114,26M172,18L168,28', 'none', '#0284c7', 3), 'Nóng, mưa nhiều', 'Hot and rainy') +
    land(208, 10, '#f1f5f9', K, path('M211,92V76Q250,66 300,76Q350,80 385,72V92Z', '#cbd5e1') + [240, 280, 330, 364].map(function (x) { return oval(x, 80, 13, 5, '#84cc16', '#4d7c0f'); }).join('') + circle(250, 30, 3, '#94a3b8') + circle(300, 40, 3, '#94a3b8') + circle(350, 28, 3, '#94a3b8'), 'Rất lạnh', 'Very cold') +
    land(12, 152, '#fed7aa', ORANGE, path('M14,226Q60,196 110,220Q150,226 190,214V232H14Z', '#fdba74') + at(150, 222, 0.8, cactus) + at(50, 182, 0.8, sun()), 'Nóng, rất khô', 'Hot and very dry') +
    land(208, 152, '#dbeafe', '#166534', [238, 276, 318, 358].map(function (x) { return at(x, 232, 0.95, pine()); }).join(''), 'Mùa đông dài', 'Long winter'), 300);

  /* 3. The three ocean layers of the lesson with their limits; equal bands, as in the widget */
  var picMarine = card(rect(102, 12, 288, 66, '#bae6fd', null, 0) + rect(102, 78, 288, 66, '#0284c7', null, 0) + rect(102, 144, 288, 72, '#082f49', null, 0) + path('M102,206Q166,192 230,206Q310,216 390,202V216H102Z', '#57534e') +
    path('M362,14L348,70M334,14L324,58', 'none', '#fde047', 4, 'stroke-dasharray="8 6"') + [[132, 34], [158, 54], [190, 30], [270, 54]].map(function (p) { return circle(p[0], p[1], 5, '#e879f9', '#86198f'); }).join('') + at(236, 36, 0.7, fish('#f59e0b')) +
    at(180, 112, 1.1, fish('#e2e8f0')) + at(290, 108, 0.9, fish('#fca5a5')) + at(250, 184, 1, oval(0, 0, 16, 9, '#f97316', '#7c2d12', 2) + path('M-12,6L-24,14M-14,0L-28,2M12,6L24,14M14,0L28,2', 'none', '#f97316', 4)) +
    same(96, 30, '0 m', K, 21, 'end') + same(96, 85, '200 m', K, 21, 'end') + label(96, 142, '1 500 m', '1,500 m', K, 'end') + label(246, 244, 'Ba tầng nước biển', 'Three ocean layers', BLUE), 278);

  /* b8bi-p5: a mountain top and the valley at its foot */
  var picConnect = card(path('M150,196L236,58L252,46L268,60L290,80L312,64L390,196Z', '#a8a29e', '#57534e', 2.5) + rect(10, 194, 380, 10, '#65a30d', null, 3) + [30, 62, 94, 126].map(function (x) { return at(x, 196, 0.85, tree()); }).join('') +
    at(244, 76, 0.28, tree('#65a30d')) + at(266, 88, 0.28, tree('#65a30d')) + at(290, 106, 0.28, tree('#65a30d')) + label(130, 34, 'Đỉnh núi', 'Mountain top', INK) + label(100, 228, 'Thung lũng', 'Valley', GREEN) + label(300, 228, 'Cùng vĩ độ', 'Same latitude', VIOLET), 260);

  var picSummary = card(rect(10, 14, 120, 90, '#dcfce7', GREEN, 10) + at(44, 98, 0.95, tree()) + at(94, 98, 1, pine()) + label(70, 130, 'Trên cạn', 'Land', GREEN) +
    rect(140, 14, 120, 90, '#ecfccb', '#0e7490', 10) + path('M144,88Q176,84 182,60Q190,38 218,40Q246,38 256,20V46Q230,48 224,68Q214,94 190,100H144Z', '#7dd3fc', '#0e7490', 2) + label(200, 130, 'Nước ngọt', 'Fresh water', '#0e7490') +
    rect(270, 14, 120, 90, '#bae6fd', '#1e3a8a', 10) + path('M273,46Q290,36 306,46Q324,56 340,46Q356,36 372,46L387,44V101H273Z', '#1d4ed8') + at(326, 74, 0.9, fish('#fca5a5')) + label(330, 130, 'Biển', 'Sea', '#1e3a8a'), 164);

  root.KL.registerLesson({
    id: 'b8-biosphere',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Vì sao Trái Đất có từ đồng rêu băng giá đến rừng nhiệt đới nhiều tầng và đại dương chia thành nhiều tầng sâu?',
      en: 'Why does Earth span from icy tundra to dense tropical forests, and how do ocean depths divide marine life?'
    },
    terms: [
      { vi: 'sinh quyển', en: 'biosphere' },
      { vi: 'khu sinh học (trên cạn, nước ngọt, biển)', en: 'biome (terrestrial, freshwater, marine)' },
      { vi: 'rừng mưa nhiệt đới', en: 'tropical rainforest' },
      { vi: 'vùng ven bờ và vùng khơi', en: 'coastal zone and open ocean' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Các khu sinh học trên Trái Đất', en: 'Biomes of the Earth' }, url: 'https://www.youtube.com/watch?v=txyQJ4P2gBM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sinh quyển', en: 'The biosphere' }, url: 'https://www.youtube.com/watch?v=mpZKVCTUbp8' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sinh quyển', en: 'Lesson on the biosphere' }, url: 'https://www.youtube.com/watch?v=LSs8Phd8sKw' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Major biomes of the world explained', en: 'Major biomes of the world explained' },
        url: 'https://www.youtube.com/results?search_query=biomes+of+the+world+middle+school+science'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Ocean depth zones explained', en: 'Ocean depth zones explained' },
        url: 'https://www.youtube.com/results?search_query=ocean+depth+zones+photic+aphotic+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Từ đỉnh núi cao đến đáy biển sâu khoảng 11 000 m, mọi sinh vật cùng môi trường sống của chúng hợp thành một hệ sinh thái khổng lồ gọi là sinh quyển.',
          en: 'From high mountain tops to the sea floor about 11,000 m down, all living things and their surroundings form one giant ecosystem called the biosphere.'
        },
        prompt: {
          vi: 'Điều gì khiến mặt đất chia thành nhiều kiểu thảm thực vật khác hẳn nhau, từ vùng băng giá ít cây đến sa mạc khô hay rừng rậm ẩm ướt?',
          en: 'What divides Earth’s land into landscapes as different as frozen moss plains, dry deserts, and dense humid forests?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Mặt cắt có chim trên không, cây và giun ở đất, cá dưới nước.',
            en: 'A cross-section with birds in the air, trees and a worm on land, and a fish in water.'
          }
        },
        options: [
          { text: { vi: 'Khí hậu mỗi nơi mỗi khác, chủ yếu ở nhiệt độ và lượng mưa', en: 'The climate differs from place to place, mainly in temperature and rain' } },
          { text: { vi: 'Từ xa xưa, con người đã trồng cây khác nhau ở từng châu lục', en: 'Long ago, people planted different trees on each continent' } },
          { text: { vi: 'Đất ở mỗi châu lục có màu khác nhau nên mọc cây khác nhau', en: 'Soil has a different colour on each continent, so different plants grow' } },
          { text: { vi: 'Nơi nào càng gần biển thì càng nhiều cây, càng xa thì càng ít', en: 'Places near the sea always have more plants than places far away' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nhiệt độ và lượng mưa là hai yếu tố chính tạo nên các khu sinh học khác nhau trên cạn.',
          en: 'Temperature and rainfall are the two main factors that shape the different biomes on land.'
        }
      },
      explore: {
        intro: {
          vi: 'Ở mục **Trên cạn**, con chọn nhiệt độ và lượng mưa, **đoán trước** cây cối ở bước 2 rồi bấm **Kiểm tra dự đoán**. Ở mục **Biển theo độ sâu**, con đoán trước rồi kéo thanh trượt và thả tay ở chỗ muốn xem.',
          en: 'In **Terrestrial**, choose temperature and rain, **predict** the plants in step 2, then press **Check prediction**. In **Marine depth**, predict first, then drag the slider and let go where you want to look.'
        },
        widget: 'b8-biosphere/biome-trek',
        tasks: [
          {
            id: 'rainforest',
            text: { vi: 'Ở mục **Trên cạn**, chọn khí hậu nóng và mưa nhiều, đoán kiểu cây cối ở đó rồi kiểm tra.', en: 'In **Terrestrial**, choose a hot and rainy climate, predict its plants, then check.' },
            auto: true
          },
          {
            id: 'extreme',
            text: { vi: 'Chọn một vùng khắc nghiệt (rất lạnh hoặc khô hạn), đoán kiểu cây cối ở đó rồi kiểm tra.', en: 'Choose a harsh region (very cold or arid), predict its plants, then check.' },
            auto: true
          },
          {
            id: 'marine',
            text: { vi: 'Sang **Biển theo độ sâu**, trả lời câu đoán, rồi kéo xuống sâu hơn 200 m và thả tay để kiểm tra.', en: 'In **Marine depth**, answer the prediction, then drag deeper than 200 m and let go to check.' },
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
                  vi: 'Sinh quyển gồm mọi sinh vật cùng nhân tố vô sinh ở thạch quyển (đất), khí quyển (không khí) và thuỷ quyển (nước).',
                  en: 'The biosphere is all life plus abiotic factors in the lithosphere (soil), atmosphere (air) and hydrosphere (water).'
                },
                svg: picHook,
                alt: { vi: 'Mặt cắt có chim trên không, cây và giun ở đất, cá dưới nước.', en: 'A cross-section with birds in the air, trees and a worm on land, and a fish in water.' }
              },
              {
                text: {
                  vi: 'Trên cạn, nhiệt độ và độ ẩm khác nhau tạo nên những khu sinh học khác nhau.',
                  en: 'On land, differences in temperature and moisture create different biomes.'
                },
                svg: picTerrestrial,
                alt: { vi: 'Bốn nơi: nóng mưa nhiều, rất lạnh, nóng rất khô, mùa đông dài.', en: 'Four places: hot and rainy, very cold, hot and very dry, long winter.' }
              },
              {
                text: {
                  vi: 'Dưới nước có khu nước ngọt (ao, hồ, sông) và khu biển. Biển chia theo độ sâu, và chia thành ven bờ, vùng khơi.',
                  en: 'Water biomes are fresh water (ponds, lakes, rivers) and the sea, which is divided by depth and into coast and open ocean.'
                },
                svg: picMarine,
                alt: { vi: 'Ba tầng nước biển, có vạch 0 m, 200 m và 1 500 m; tầng nào cũng có động vật.', en: 'Three ocean layers with marks at 0 m, 200 m and 1,500 m; there are animals in every layer.' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Mẹo nhớ nhanh: khi nhìn một vùng đất liền, con hỏi hai câu: nóng hay lạnh, mưa nhiều hay ít. Từ đó đoán được kiểu cây cối ở đó.',
              en: 'Quick tip: for any land region, ask two questions: warm or cold, much rain or little? Then you can predict its plants.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bi-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: { vi: 'Phần lớn nước ta có nhiệt độ trung bình năm trên 20 °C, mưa khoảng 1 400–2 400 mm mỗi năm. Theo cách chia ở lớp 8, nơi như vậy thuộc khu sinh học nào?', en: 'Most of Vietnam averages above 20 °C, with about 1,400–2,400 mm of rain a year. In the grade 8 classification, which biome is such a place in?' },
              explain: { vi: 'Cả nước nằm trong vùng nhiệt đới, phần lớn nóng và mưa nhiều. Vùng núi cao và nơi khô hơn có cây cối khác đi.', en: 'The whole country lies in the tropics, and most of it is warm and rainy. High mountains and drier places have different plants.' },
              options: [
                {
                  text: { vi: 'Savan, vì nóng quanh năm và chỉ mưa vừa phải', en: 'Savanna: hot all year with only moderate rain' },
                  feedback: { vi: 'Nóng thì đúng, nhưng 1 400–2 400 mm mỗi năm là mưa nhiều.', en: 'It is hot, but 1,400–2,400 mm a year is a lot of rain.' }
                },
                {
                  text: { vi: 'Rừng mưa nhiệt đới, vì vừa nóng vừa mưa nhiều', en: 'Tropical rainforest: both warm and very rainy' },
                  correct: true,
                  feedback: { vi: 'Đúng. Nóng và mưa nhiều hợp với rừng mưa nhiệt đới.', en: 'Right. Warmth and plenty of rain suit tropical rainforest.' }
                },
                {
                  text: { vi: 'Rừng ôn đới, vì có mùa đông dài và rất lạnh', en: 'Temperate forest: the winter is long and very cold' },
                  feedback: { vi: 'Trung bình trên 20 °C cả năm thì không có mùa đông dài và rất lạnh.', en: 'An average above 20 °C does not fit a long, very cold winter.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba ô: cây trên cạn, dòng sông nước ngọt, cá dưới biển.', en: 'Three panels: trees on land, a freshwater river, a fish in the sea.' }
        },
        keyPoints: [
          {
            text: { vi: 'Sinh quyển gồm sinh vật cùng đất, khí và nước của Trái Đất.', en: 'The biosphere spans life plus Earth’s soil, air, and water.' },
            svg: picHook,
            alt: { vi: 'Chim trên không, cây và giun ở đất, cá dưới nước.', en: 'Birds in the air, trees and a worm on land, a fish in water.' }
          },
          {
            text: { vi: 'Khu trên cạn phân bố theo nhiệt độ và độ ẩm.', en: 'Land biomes follow temperature and moisture.' },
            svg: picTerrestrial,
            alt: { vi: 'Bốn nơi có khí hậu khác nhau, cây cối cũng khác nhau.', en: 'Four places with different climates and different plants.' }
          },
          {
            text: { vi: 'Đại dương chia theo độ sâu và khoảng cách tới bờ.', en: 'Oceans divide by depth and distance from shore.' },
            svg: picMarine,
            alt: { vi: 'Ba tầng nước biển, mỗi tầng có động vật khác nhau.', en: 'Three ocean layers, each with different animals.' }
          }
        ],
        links: [
          {
            lesson: 'b8-ecosystem',
            note: {
              vi: 'Ôn lại cấu trúc hệ sinh thái, chuỗi và lưới thức ăn tạo nên các khu sinh học lớn.',
              en: 'Review ecosystem structure and food webs that build up Earth’s large biomes.'
            }
          },
          {
            lesson: 'b8-ecological-factors',
            note: {
              vi: 'Xem lại cách nhiệt độ, ánh sáng, độ ẩm và giới hạn sinh thái quy định nơi sống của loài.',
              en: 'Revisit how temperature, light, moisture, and tolerance limits define where species live.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8bi-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Hồ Tây và sông Tiền đều là nước ngọt nhưng thuộc hai nhóm khác nhau. Người ta dựa vào đâu để chia nhóm?', en: 'West Lake and the Tien River are both fresh water but belong to different groups. What is the grouping based on?' },
            explain: { vi: 'Khu sinh học nước ngọt gồm nhóm nước đứng (ao, hồ, đầm) và nhóm nước chảy (sông, suối).', en: 'Freshwater biomes are divided into standing water (ponds, lakes, marshes) and flowing water (rivers, streams).' },
            options: [
              {
                text: { vi: 'Độ mặn: nước hồ mặn, còn nước sông thì ngọt', en: 'Salinity: lake water is salty, river water is fresh' },
                feedback: { vi: 'Đề cho biết cả hai đều là nước ngọt.', en: 'The question says both are fresh water.' }
              },
              {
                text: { vi: 'Dòng chảy: nước hồ đứng, còn nước sông chảy', en: 'Flow: lake water is still, while river water moves along' },
                correct: true,
                feedback: { vi: 'Đúng. Nước đứng gồm ao, hồ, đầm. Nước chảy gồm sông, suối.', en: 'Right. Still waters are ponds, lakes and marshes. Flowing waters are rivers and streams.' }
              },
              {
                text: { vi: 'Độ sâu: nơi sâu gọi là hồ, nơi nông là sông', en: 'Depth: deep places are lakes, shallow ones are rivers' },
                feedback: { vi: 'Có sông sâu hơn hồ, nên độ sâu không dùng để chia nhóm này.', en: 'Some rivers are deeper than lakes, so depth is not used for this grouping.' }
              }
            ]
          },
          {
            id: 'b8bi-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: { vi: 'Tuấn nói: "Vùng khơi rộng hơn vùng ven bờ rất nhiều nên chắc chắn giàu loài hơn." Tuấn quên điều gì?', en: 'Tuan says: "The open ocean is far larger than coastal waters, so it must have more species." What does Tuan forget?' },
            explain: { vi: 'Vùng ven bờ nông, nhận nhiều ánh sáng và chất dinh dưỡng từ đất liền đổ ra nên thường có thành phần loài phong phú hơn vùng khơi.', en: 'Coastal waters are shallow and receive abundant sunlight and nutrients washed from land, supporting richer species diversity than the open sea.' },
            options: [
              {
                text: { vi: 'Ven bờ nông, nhiều nắng và chất dinh dưỡng nên thường giàu loài hơn', en: 'Coasts are shallow, sunny and rich in nutrients, so often richer in species' },
                correct: true,
                feedback: { vi: 'Đúng. Điều kiện sống tốt quan trọng hơn diện tích.', en: 'Right. Good living conditions matter more than area.' }
              },
              {
                text: { vi: 'Vùng khơi thật ra nhỏ hơn vùng ven bờ nên mới có ít loài hơn', en: 'The open ocean is really smaller than the coasts, so it has fewer species' },
                feedback: { vi: 'Vùng khơi rộng hơn nhiều, Tuấn nói đúng chỗ này.', en: 'The open ocean is much larger; Tuan is right about that.' }
              },
              {
                text: { vi: 'Vùng khơi có nước quá mặn nên không có sinh vật nào sống được', en: 'Open-ocean water is too salty for any living thing to survive there' },
                feedback: { vi: 'Ngoài khơi vẫn có tảo, cá ngừ, cá mập và nhiều loài khác.', en: 'The open ocean still has algae, tuna, sharks and many other species.' }
              }
            ]
          },
          {
            id: 'b8bi-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: { vi: 'Một vùng rừng mưa nhiệt đới ngày càng ít mưa trong hàng trăm năm, nhiệt độ vẫn nóng. Khu sinh học ở đó có thể đổi thế nào?', en: 'A tropical rainforest area gets less and less rain over hundreds of years while staying hot. How may its biome change?' },
            explain: { vi: 'Ở vùng nhiệt đới (nền nhiệt nóng), khi độ ẩm giảm dần, thảm thực vật có thể chuyển sang savan (ẩm trung bình) hoặc sa mạc (khô hạn kéo dài).', en: 'In warm tropical climates, dropping moisture can gradually shift rainforest toward savanna (moderate moisture) or desert (arid).' },
            options: [
              {
                text: { vi: 'Thành rừng ôn đới, vì cây sẽ rụng lá khi ít mưa', en: 'To temperate forest, because trees drop leaves when dry' },
                feedback: { vi: 'Rừng ôn đới cần khí hậu mát hơn. Vùng này vẫn nóng.', en: 'Temperate forest needs a cooler climate. This area is still hot.' }
              },
              {
                text: { vi: 'Thành savan, rồi thành sa mạc nếu mưa còn rất ít', en: 'To savanna, and later to desert if hardly any rain is left' },
                correct: true,
                feedback: { vi: 'Đúng. Vẫn nóng nhưng khô dần thì cây to thưa đi, cỏ nhiều lên.', en: 'Right. Hot but ever drier: tall trees thin out and grass spreads.' }
              },
              {
                text: { vi: 'Vẫn là rừng mưa, vì nhiệt độ ở đó không thay đổi', en: 'Still rainforest, because the temperature has not changed' },
                feedback: { vi: 'Nhiệt độ chưa đủ. Rừng mưa còn cần mưa nhiều.', en: 'Temperature is not enough. Rainforest also needs plenty of rain.' }
              }
            ]
          },
          {
            id: 'b8bi-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: { vi: 'Tàu nghiên cứu ở ngoài khơi cần lấy mẫu tảo quang hợp. Nên lấy nước ở độ sâu nào?', en: 'A research ship in the open ocean needs samples of photosynthetic algae. At what depth should it collect water?' },
            explain: { vi: 'Tảo quang hợp cần ánh sáng Mặt Trời nên tập trung chủ yếu ở tầng nước mặt (0 – 200 m), nơi ánh sáng chiếu tới mạnh nhất.', en: 'Photosynthetic algae require sunlight, so they concentrate mainly in the sunlit surface zone (0 – 200 m).' },
            options: [
              {
                text: { vi: 'Khoảng 4 000 m', en: 'About 4,000 m' },
                feedback: { vi: 'Ở 4 000 m không còn ánh sáng mặt trời nên tảo không quang hợp được.', en: 'No sunlight reaches 4,000 m, so algae cannot photosynthesise there.' }
              },
              {
                text: { vi: 'Khoảng 100 m', en: 'About 100 m' },
                correct: true,
                feedback: { vi: 'Đúng. Tầng nước mặt, tới khoảng 200 m, còn ánh sáng cho tảo quang hợp.', en: 'Right. The surface layer, down to about 200 m, still has light for algae to photosynthesise.' }
              },
              {
                text: { vi: 'Khoảng 900 m', en: 'About 900 m' },
                feedback: { vi: 'Ở 900 m ánh sáng rất yếu, không đủ cho tảo quang hợp.', en: 'At 900 m light is very weak, too little for algae to photosynthesise.' }
              }
            ]
          },
          {
            id: 'b8bi-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Núi cao có cây nhỏ thưa, dưới thung lũng có cây to.', en: 'A high mountain with small sparse trees and a valley with big trees.' }
            },
            prompt: { vi: 'Đỉnh Fansipan và thung lũng dưới chân núi gần như cùng một vĩ độ. Vì sao cây cối hai nơi khác nhau?', en: 'The top of Fansipan and the valley below lie at almost the same latitude. Why do different plants grow there?' },
            explain: { vi: 'Nhiệt độ và độ ẩm quyết định loài nào sống được. Hai yếu tố này thay đổi theo vĩ độ và cả theo độ cao.', en: 'Temperature and moisture decide which species can survive. Both change with latitude and also with height.' },
            options: [
              {
                text: { vi: 'Lên cao thì lạnh hơn, nên loài cây sống được cũng khác', en: 'It is colder higher up, so the plants that can survive there differ' },
                correct: true,
                feedback: { vi: 'Đúng. Khí hậu đổi theo cả độ cao, nên hệ sinh thái cũng đổi.', en: 'Right. Climate changes with height too, so the ecosystem changes.' }
              },
              {
                text: { vi: 'Đỉnh núi gần Mặt Trời hơn nên nóng và khô hơn hẳn', en: 'The top is nearer the Sun, so it is far hotter and drier' },
                feedback: { vi: 'Vài nghìn mét là quá nhỏ so với khoảng cách tới Mặt Trời. Trên cao lạnh hơn.', en: 'A few thousand metres is tiny next to the distance to the Sun. It is colder up there.' }
              },
              {
                text: { vi: 'Cùng vĩ độ thì khí hậu như nhau, chỉ khác do người trồng', en: 'Same latitude, same climate; people planted them differently' },
                feedback: { vi: 'Vĩ độ chỉ là một yếu tố. Độ cao cũng làm nhiệt độ thay đổi.', en: 'Latitude is only one factor. Height also changes the temperature.' }
              }
            ]
          },
          {
            id: 'b8bi-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: { vi: 'Đi từ gần Bắc Cực về xích đạo, luôn qua vùng đủ ẩm, con sẽ gặp các khu sinh học theo thứ tự nào?', en: 'Travelling from near the North Pole to the equator, always through moist regions, in what order do you meet the biomes?' },
            explain: { vi: 'Từ cực về xích đạo (nhiệt độ tăng dần) ở vùng đủ ẩm, thứ tự là: đồng rêu hàn đới → rừng lá kim → rừng ôn đới → rừng mưa nhiệt đới.', en: 'From poles to equator (warming climate) in moist zones: tundra → coniferous forest → temperate forest → tropical rainforest.' },
            options: [
              {
                text: { vi: 'Rừng lá kim → Đồng rêu hàn đới → Rừng ôn đới → Rừng mưa nhiệt đới', en: 'Coniferous forest → Tundra → Temperate forest → Tropical rainforest' },
                feedback: { vi: 'Đồng rêu hàn đới ở vùng lạnh nhất nên phải gặp trước rừng lá kim.', en: 'Tundra is in the coldest zone, so you meet it before coniferous forest.' }
              },
              {
                text: { vi: 'Đồng rêu hàn đới → Rừng lá kim → Rừng ôn đới → Rừng mưa nhiệt đới', en: 'Tundra → Coniferous forest → Temperate forest → Tropical rainforest' },
                correct: true,
                feedback: { vi: 'Đúng. Nhiệt độ tăng dần từ cực về xích đạo.', en: 'Right. It gets warmer from the pole to the equator.' }
              },
              {
                text: { vi: 'Đồng rêu hàn đới → Rừng ôn đới → Rừng lá kim → Rừng mưa nhiệt đới', en: 'Tundra → Temperate forest → Coniferous forest → Tropical rainforest' },
                feedback: { vi: 'Rừng lá kim chịu lạnh giỏi hơn nên nằm gần cực hơn rừng ôn đới.', en: 'Coniferous forest stands the cold better, so it lies nearer the pole than temperate forest.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về sinh quyển để tham gia bảo vệ thiên nhiên an toàn, phù hợp lứa tuổi học sinh.',
          en: 'Apply your knowledge of the biosphere to help protect nature safely as a student.'
        },
        questions: [
          {
            id: 'b8bi-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nêu 2 việc làm cụ thể, an toàn mà học sinh lớp 8 có thể thực hiện ở nhà hoặc ở trường (hoặc cùng bố mẹ, thầy cô) để góp phần bảo vệ sinh quyển.',
              en: 'Give 2 concrete, safe actions an 8th-grade student can do at home or school (or with parents/teachers) to help protect the biosphere.'
            },
            explain: {
              vi: 'Học sinh có thể bảo vệ sinh quyển từ những việc vừa sức: trồng cây ở sân trường, phân loại rác, hạn chế nhựa dùng một lần, tiết kiệm điện nước; không tự ý đi nhặt rác một mình dọc bờ sông hay bờ biển vì nguy hiểm.',
              en: 'Students can protect the biosphere safely by planting trees at school, sorting waste, cutting single-use plastics, and saving energy/water; never pick up trash alone along riverbanks or coastlines.'
            },
            model: {
              vi: 'Ở trường và ở nhà, em có thể trồng cây xanh, phân loại rác tái chế, giảm đồ nhựa dùng một lần và tiết kiệm điện, nước. Khi dọn vệ sinh môi trường, em luôn đi cùng bố mẹ hoặc thầy cô, không tự ý nhặt rác một mình dọc bờ sông hay bờ biển.',
              en: 'At school and home, I can plant trees, sort recyclables, cut single-use plastics, and save electricity and water. For cleanups, I always go with parents or teachers and never pick up trash alone along riverbanks or coastlines.'
            },
            points: [
              { vi: 'Trồng, chăm sóc cây xanh ở nhà hoặc sân trường; hạn chế đồ nhựa dùng một lần.', en: 'Plant and care for trees at home or school; reduce single-use plastics.' },
              { vi: 'Tiết kiệm điện, nước, giấy và phân loại rác tái chế hằng ngày.', en: 'Save electricity, water, and paper, and sort recyclables daily.' },
              { vi: 'Đi cùng người lớn; không tự nhặt rác một mình ở bờ sông, bờ biển.', en: 'Go with adults; never pick up trash alone along rivers or coasts.' }
            ]
          },
          {
            id: 'b8bi-a2',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Chuồn chuồn đẻ trứng xuống ao, ấu trùng lớn lên trong nước, con trưởng thành bay đi săn muỗi. Vòng đời này diễn ra chủ yếu ở hai quyển nào?', en: 'Dragonflies lay eggs in ponds, the larvae grow in water, and adults fly off to hunt mosquitoes. In which two spheres does this life cycle mainly take place?' },
            explain: { vi: 'Nhiều loài sống ở hơn một quyển. Sinh quyển gồm sự sống ở cả đất, nước và không khí, nối với nhau.', en: 'Many species live in more than one sphere. The biosphere is life in soil, water and air, all linked together.' },
            options: [
              {
                text: { vi: 'Thạch quyển và khí quyển', en: 'Lithosphere and atmosphere' },
                feedback: { vi: 'Ấu trùng sống trong nước, tức là ở thuỷ quyển.', en: 'The larvae live in water, that is, in the hydrosphere.' }
              },
              {
                text: { vi: 'Thuỷ quyển và khí quyển', en: 'Hydrosphere and atmosphere' },
                correct: true,
                feedback: { vi: 'Đúng. Ấu trùng ở trong nước, con trưởng thành bay trong không khí.', en: 'Right. Larvae live in water and adults fly in the air.' }
              },
              {
                text: { vi: 'Thạch quyển và thuỷ quyển', en: 'Lithosphere and hydrosphere' },
                feedback: { vi: 'Con trưởng thành bay đi săn mồi trong không khí, tức là ở khí quyển.', en: 'Adults hunt flying in the air, that is, in the atmosphere.' }
              }
            ]
          },
          {
            id: 'b8bi-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: { vi: 'Cá tra sống ở sông Hậu, cá ngừ sống ngoài khơi, sao la sống trong rừng Trường Sơn. Ba loài lần lượt thuộc nhóm khu sinh học nào?', en: 'Tra catfish live in the Hau River, tuna in the open ocean, and saola in the Truong Son forest. Which biome groups do they belong to, in that order?' },
            explain: { vi: 'Muốn biết một loài thuộc nhóm nào, con xem nơi nó sống là đất liền, nước ngọt hay biển.', en: 'To find a species’ group, check whether it lives on land, in fresh water or in the sea.' },
            options: [
              {
                text: { vi: 'Nước ngọt, biển, trên cạn', en: 'Freshwater, marine, land' },
                correct: true,
                feedback: { vi: 'Đúng. Sông là nước ngọt, vùng khơi là biển, rừng là trên cạn.', en: 'Right. A river is fresh water, the open ocean is marine, a forest is on land.' }
              },
              {
                text: { vi: 'Biển, nước ngọt, trên cạn', en: 'Marine, freshwater, land' },
                feedback: { vi: 'Sông Hậu là nước ngọt. Vùng khơi mới là biển.', en: 'The Hau River is fresh water. The open ocean is the marine one.' }
              },
              {
                text: { vi: 'Nước ngọt, trên cạn, biển', en: 'Freshwater, land, marine' },
                feedback: { vi: 'Cá ngừ sống ở biển, còn sao la sống trong rừng.', en: 'Tuna live in the sea, while saola live in the forest.' }
              }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'b8bi-r1',
            front: { vi: 'Sinh quyển là gì?', en: 'What is the biosphere?' },
            back: { vi: 'Toàn bộ sinh vật sống trên Trái Đất cùng nhân tố vô sinh trong thạch quyển, khí quyển và thuỷ quyển.', en: 'All living organisms on Earth and abiotic factors across lithosphere, atmosphere, and hydrosphere.' }
          },
          {
            id: 'b8bi-r2',
            front: { vi: 'Hai yếu tố chính quyết định khu sinh học trên cạn?', en: 'Two main factors shaping terrestrial biomes?' },
            back: { vi: 'Nhiệt độ (nóng hay lạnh) và độ ẩm (mưa nhiều hay ít).', en: 'Temperature (warm or cold) and moisture (much or little rain).' }
          },
          {
            id: 'b8bi-r3',
            front: { vi: 'Phần lớn nước ta thuộc khu sinh học nào?', en: 'Which biome does most of Vietnam belong to?' },
            back: { vi: 'Phần lớn là rừng mưa nhiệt đới: nóng, mưa nhiều. Núi cao và nơi khô có cây cối khác.', en: 'Mostly tropical rainforest: warm and rainy. High mountains and dry places have different plants.' }
          },
          {
            id: 'b8bi-r4',
            front: { vi: 'Hai nhóm của khu sinh học nước ngọt?', en: 'Two groups of freshwater biomes?' },
            back: { vi: 'Nước đứng (ao, hồ, đầm) và nước chảy (sông, suối).', en: 'Standing water (ponds, lakes) and flowing water (rivers, streams).' }
          },
          {
            id: 'b8bi-r5',
            front: { vi: 'Ba tầng độ sâu của khu sinh học biển?', en: 'Three depth zones of the marine biome?' },
            back: { vi: 'Tầng mặt (0–200 m: sinh vật nổi), tầng giữa (200–1 500 m: tự bơi), tầng đáy (từ 1 500 m tới đáy: động vật đáy).', en: 'Surface (0–200 m: plankton), middle (200–1,500 m: swimmers), bottom (from 1,500 m to the sea floor: bottom-dwelling animals).' }
          },
          {
            id: 'b8bi-r6',
            front: { vi: 'Giữa vùng ven bờ và vùng khơi, nơi nào giàu loài hơn?', en: 'Between coastal waters and open ocean, which is richer in species?' },
            back: { vi: 'Vùng ven bờ (nông, nhiều ánh sáng và dinh dưỡng từ đất liền).', en: 'Coastal zone (shallow, sunlit, and nutrient-rich from land runoff).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
