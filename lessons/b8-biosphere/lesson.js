/* Lesson: b8-biosphere — Sinh quyển (KHTN 8 KNTT · Bài 45). */
(function (root) {
  'use strict';
  var T = root.KL.svg.t;
  var card = root.KL.svg.card;

  var picHook = card([
    '<circle cx="102" cy="94" r="74" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>',
    '<circle cx="102" cy="94" r="56" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    '<circle cx="102" cy="94" r="38" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>',
    T(102, 92, 'Sinh quyển', 'Biosphere', { size: 10, weight: 700, fill: '#1e293b' }),

    '<line x1="158" y1="46" x2="196" y2="46" stroke="#2563eb" stroke-width="1.5"/>',
    T(294, 44, 'Khí quyển (không khí)', 'Atmosphere (air)', { size: 11, weight: 700, fill: '#1d4ed8' }),

    '<line x1="158" y1="94" x2="196" y2="94" stroke="#15803d" stroke-width="1.5"/>',
    T(294, 92, 'Thuỷ quyển (sông, biển)', 'Hydrosphere (water)', { size: 11, weight: 700, fill: '#166534' }),

    '<polyline points="129,121 150,142 196,142" fill="none" stroke="#b45309" stroke-width="1.5"/>',
    T(294, 140, 'Thạch quyển (lớp đất)', 'Lithosphere (soil)', { size: 11, weight: 700, fill: '#92400e' })
  ].join(''), 188);

  var picTerrestrial = card([
    '<polygon points="200,12 36,184 364,184" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>',

    '<rect x="132" y="18" width="136" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7"/>',
    T(200, 34, 'Đồng rêu hàn đới', 'Arctic tundra', { size: 10, weight: 700, fill: '#075985' }),

    '<rect x="102" y="56" width="196" height="32" rx="6" fill="#d1fae5" stroke="#047857"/>',
    T(200, 72, 'Rừng lá kim phương bắc', 'Northern coniferous', { size: 10, weight: 700, fill: '#065f46' }),

    '<rect x="66" y="94" width="84" height="36" rx="6" fill="#bbf7d0" stroke="#15803d"/>',
    T(108, 110, 'Rừng ôn đới', 'Temp. forest', { size: 9.5, weight: 700, fill: '#166534' }),
    '<rect x="156" y="94" width="88" height="36" rx="6" fill="#fef08a" stroke="#ca8a04"/>',
    T(200, 110, 'Đồng cỏ ôn đới', 'Temp. grass', { size: 9.5, weight: 700, fill: '#854d0e' }),
    '<rect x="250" y="94" width="84" height="36" rx="6" fill="#fed7aa" stroke="#c2410c"/>',
    T(292, 110, 'Sa mạc', 'Desert', { size: 9.5, weight: 700, fill: '#9a3412' }),

    '<rect x="44" y="138" width="114" height="40" rx="6" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>',
    T(101, 156, 'Rừng mưa nhiệt đới', 'Tropical rainforest', { size: 9.8, weight: 700, fill: '#14532d' }),
    '<rect x="164" y="138" width="90" height="40" rx="6" fill="#fde68a" stroke="#d97706"/>',
    T(209, 156, 'Savan', 'Savanna', { size: 10, weight: 700, fill: '#92400e' }),
    '<rect x="260" y="138" width="96" height="40" rx="6" fill="#fed7aa" stroke="#c2410c"/>',
    T(308, 156, 'Sa mạc', 'Desert', { size: 10, weight: 700, fill: '#9a3412' }),

    T(200, 204, 'Lạnh → Nóng (Cực → Nhiệt đới) · Ẩm → Khô', 'Cold → Warm · Wet → Dry', { size: 10, fill: '#475569' })
  ].join(''), 228);

  var picMarine = card([
    '<rect x="16" y="14" width="368" height="48" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>',
    T(200, 36, 'Tầng nước mặt (0 – 200 m): sinh vật nổi', 'Surface (0 – 200 m): plankton', { size: 11, weight: 700, fill: '#0c4a6e' }),

    '<rect x="16" y="68" width="368" height="52" rx="7" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.4"/>',
    T(200, 92, 'Tầng giữa (200 – 1 500 m): sinh vật tự bơi', 'Middle (200 – 1,500 m): swimmers', { size: 11, weight: 700, fill: '#0c4a6e' }),

    '<rect x="16" y="126" width="368" height="54" rx="7" fill="#38bdf8" stroke="#075985" stroke-width="1.4"/>',
    T(200, 152, 'Tầng đáy (1 500 – 10 000 m): động vật đáy', 'Bottom (1,500 – 10,000 m): benthos', { size: 11, weight: 700, fill: '#082f49' })
  ].join(''), 194);

  var picConnect = card([
    '<rect x="12" y="26" width="112" height="96" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>',
    T(68, 52, 'Nhân tố sinh thái', 'Ecological factors', { size: 10.5, weight: 700, fill: '#92400e' }),
    T(68, 88, 'Nhiệt độ, mưa', 'Temp & rainfall', { size: 10, fill: '#334155' }),

    '<line x1="124" y1="74" x2="142" y2="74" stroke="#1e293b" stroke-width="2.2"/>',
    '<polygon points="140,70 146,74 140,78" fill="#1e293b"/>',

    '<rect x="146" y="26" width="108" height="96" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(200, 52, 'Hệ sinh thái', 'Ecosystems', { size: 11, weight: 700, fill: '#166534' }),
    T(200, 88, 'Rừng, hồ, biển', 'Forests & seas', { size: 10, fill: '#334155' }),

    '<line x1="254" y1="74" x2="272" y2="74" stroke="#1e293b" stroke-width="2.2"/>',
    '<polygon points="270,70 276,74 270,78" fill="#1e293b"/>',

    '<rect x="276" y="26" width="112" height="96" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(332, 52, 'Sinh quyển', 'The Biosphere', { size: 11, weight: 700, fill: '#1d4ed8' }),
    T(332, 88, 'Toàn Trái Đất', 'All of Earth', { size: 10, fill: '#334155' })
  ].join(''), 148);

  var picSummary = card([
    '<rect x="10" y="14" width="122" height="148" rx="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>',
    T(71, 38, 'Trên cạn', 'Terrestrial', { size: 11.5, weight: 700, fill: '#166534' }),
    T(71, 78, 'Theo nhiệt & ẩm', 'Temp & moisture', { size: 10, fill: '#1e293b' }),
    T(71, 118, 'VN: Rừng mưa', 'VN: Rainforest', { size: 10, weight: 700, fill: '#15803d' }),

    '<rect x="139" y="14" width="122" height="148" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>',
    T(200, 38, 'Nước ngọt', 'Freshwater', { size: 11.5, weight: 700, fill: '#075985' }),
    T(200, 78, 'Nước đứng: ao, hồ', 'Standing: lakes', { size: 10, fill: '#1e293b' }),
    T(200, 118, 'Nước chảy: sông', 'Flowing: rivers', { size: 10, fill: '#1e293b' }),

    '<rect x="268" y="14" width="122" height="148" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>',
    T(329, 38, 'Biển', 'Marine', { size: 11.5, weight: 700, fill: '#1d4ed8' }),
    T(329, 78, '3 tầng độ sâu', '3 depth zones', { size: 10, fill: '#1e293b' }),
    T(329, 118, 'Ven bờ giàu loài', 'Coast richest', { size: 10, weight: 700, fill: '#1d4ed8' })
  ].join(''), 176);

  root.KL.registerLesson({
    id: 'b8-biosphere',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao Trái Đất có từ đồng rêu băng giá đến rừng mưa nhiệt đới Việt Nam và đại dương chia thành nhiều tầng sâu?',
      en: 'Why does Earth span from icy tundra to Vietnam’s tropical rainforest, and how do ocean depths divide marine life?'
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
          vi: 'Từ đỉnh núi cao đến đáy biển sâu 10 000 m, mọi sinh vật trên Trái Đất hợp thành một hệ sinh thái khổng lồ gọi là sinh quyển.',
          en: 'From mountaintops to ocean trenches 10,000 m deep, all life on Earth forms one giant ecosystem called the biosphere.'
        },
        prompt: {
          vi: 'Điều gì chia sinh quyển trên cạn thành những khu sinh học khác hẳn nhau như đồng rêu, sa mạc hay rừng mưa nhiệt đới?',
          en: 'What divides the land biosphere into biomes as different as tundra, desert, and tropical rainforest?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Sinh quyển gồm toàn bộ sinh vật sống trong thạch quyển, thuỷ quyển và khí quyển',
            en: 'The biosphere spans living organisms across the lithosphere, hydrosphere, and atmosphere'
          }
        },
        options: [
          { text: { vi: 'Sự khác nhau về khí hậu (chủ yếu là nhiệt độ và độ ẩm) theo vĩ độ', en: 'Differences in climate (mainly temperature and moisture) across latitudes' } },
          { text: { vi: 'Do con người trồng cây khác nhau ở từng châu lục từ hàng triệu năm trước', en: 'Because humans planted different trees on each continent millions of years ago' } },
          { text: { vi: 'Mọi nơi trên cạn đều có khí hậu giống hệt nhau, chỉ khác diện tích đất', en: 'All land areas share the same climate and differ only in area' } },
          { text: { vi: 'Chỉ phụ thuộc vào độ mặn của đại dương ở gần đó', en: 'It depends only on the salinity of the nearest ocean' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nhiệt độ (từ cực về xích đạo) và độ ẩm (ẩm đến khô) quyết định các khu sinh học trên cạn, trong đó Việt Nam thuộc rừng mưa nhiệt đới.',
          en: 'Temperature (poles to equator) and moisture (wet to dry) shape terrestrial biomes, placing Vietnam in the tropical rainforest biome.'
        }
      },
      explore: {
        intro: {
          vi: 'Thay đổi vùng nhiệt độ và độ ẩm trên cạn, hoặc kéo độ sâu đại dương để khám phá các khu sinh học chủ yếu trên Trái Đất.',
          en: 'Adjust temperature and moisture on land, or slide ocean depth to explore Earth’s major biomes.'
        },
        widget: 'b8-biosphere/biome-trek',
        tasks: [
          {
            id: 'rainforest',
            text: { vi: 'Tìm khu sinh học rừng mưa nhiệt đới (nơi có Việt Nam).', en: 'Find the tropical rainforest biome (where Vietnam lies).' },
            auto: true
          },
          {
            id: 'extreme',
            text: { vi: 'Khám phá ít nhất một khu sinh học cực lạnh (đồng rêu) hoặc khô hạn (sa mạc).', en: 'Explore at least one extreme cold (tundra) or arid (desert) biome.' },
            auto: true
          },
          {
            id: 'marine',
            text: { vi: 'Chuyển sang khu sinh học biển và kéo sâu hơn 200 m để xem tầng giữa hoặc tầng đáy.', en: 'Switch to marine zones and slide deeper than 200 m to inspect middle or bottom layers.' },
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
                  vi: 'Sinh quyển gồm sinh vật và nhân tố vô sinh thuộc thạch, khí và thuỷ quyển.',
                  en: 'The biosphere includes all living organisms and abiotic factors of the lithosphere (soil), atmosphere (air), and hydrosphere (water).'
                },
                svg: picHook,
                alt: { vi: 'Ba quyển tạo nên sinh quyển: khí quyển, thuỷ quyển và thạch quyển', en: 'Three spheres forming the biosphere: atmosphere, hydrosphere, lithosphere' }
              },
              {
                text: {
                  vi: 'Nhiệt độ và độ ẩm chia đất liền từ đồng rêu hàn đới đến rừng mưa nhiệt đới (Việt Nam), savan, sa mạc.',
                  en: 'On land, temperature and moisture shape biomes from arctic tundra to tropical rainforest (Vietnam), savanna, and desert.'
                },
                svg: picTerrestrial,
                alt: { vi: 'Phân bố các khu sinh học trên cạn từ vùng cực đến nhiệt đới theo nhiệt độ và độ ẩm', en: 'Terrestrial biomes distributed from polar to tropical zones by temperature and moisture' }
              },
              {
                text: {
                  vi: 'Dưới nước gồm khu nước ngọt (đứng, chảy) và khu biển chia 3 tầng sâu tới 10 000 m.',
                  en: 'Aquatic biomes include freshwater (standing, flowing) and marine zones split by depth (0–200 m, 200–1,500 m, bottom to 10,000 m).'
                },
                svg: picMarine,
                alt: { vi: 'Các tầng độ sâu của khu sinh học biển: 0–200 m, 200–1 500 m và 1 500–10 000 m', en: 'Marine depth zones: 0–200 m surface, 200–1,500 m middle, and 1,500–10,000 m bottom' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Mẹo nhớ nhanh: khu sinh học trên cạn phân bố theo nhiệt độ (từ cực về xích đạo) và độ ẩm (ẩm → khô). Việt Nam nằm trong khu sinh học rừng mưa nhiệt đới có độ đa dạng sinh học rất cao.',
              en: 'Memory tip: terrestrial biomes follow temperature (poles to equator) and moisture (wet to dry). Vietnam lies in the tropical rainforest biome with very high biodiversity.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'b8bi-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Việt Nam nằm trong khu sinh học trên cạn chủ yếu nào?',
                en: 'Which major terrestrial biome does Vietnam belong to?'
              },
              explain: {
                vi: 'Việt Nam có khí hậu nóng ẩm, lượng mưa lớn nên thuộc khu sinh học rừng mưa nhiệt đới.',
                en: 'With a warm, humid climate and high rainfall, Vietnam belongs to the tropical rainforest biome.'
              },
              options: [
                {
                  text: { vi: 'Đồng rêu hàn đới lạnh giá quanh năm ở vùng cực', en: 'Arctic tundra that stays frozen near the poles' },
                  feedback: { vi: 'Đồng rêu hàn đới chỉ có ở vùng cực rất lạnh.', en: 'Arctic tundra occurs only in freezing polar regions.' }
                },
                {
                  text: { vi: 'Rừng mưa nhiệt đới', en: 'Tropical rainforest' },
                  correct: true,
                  feedback: { vi: 'Chính xác! Việt Nam nóng ẩm quanh năm, thuộc khu sinh học rừng mưa nhiệt đới.', en: 'Correct! Warm, wet Vietnam lies in the tropical rainforest biome.' }
                },
                {
                  text: { vi: 'Rừng lá kim phương bắc ở vùng cận cực', en: 'Northern coniferous forest in the subpolar zone' },
                  feedback: { vi: 'Rừng lá kim phương bắc phân bố ở vùng cận cực lạnh.', en: 'Northern coniferous forests grow in cold subpolar latitudes.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt ba nhóm khu sinh học lớn của sinh quyển: trên cạn, nước ngọt và biển', en: 'Summary of the three major biosphere biome groups: terrestrial, freshwater, and marine' }
        },
        keyPoints: [
          {
            text: { vi: 'Sinh quyển gồm thạch quyển, khí quyển và thuỷ quyển chứa sự sống.', en: 'The biosphere spans Earth’s lithosphere, atmosphere, and hydrosphere.' },
            svg: picHook,
            alt: { vi: 'Ba quyển của sinh quyển', en: 'Three spheres of the biosphere' }
          },
          {
            text: { vi: 'Khu trên cạn theo nhiệt độ, độ ẩm; Việt Nam là rừng mưa.', en: 'Terrestrial biomes follow temperature and moisture; Vietnam is rainforest.' },
            svg: picTerrestrial,
            alt: { vi: 'Phân bố khu sinh học trên cạn', en: 'Terrestrial biomes distribution' }
          },
          {
            text: { vi: 'Biển chia 3 tầng sâu và vùng ven bờ, vùng khơi.', en: 'Oceans divide by depth (0–200 m, 200–1,500 m, bottom) and coast vs open sea.' },
            svg: picMarine,
            alt: { vi: 'Các tầng độ sâu đại dương', en: 'Marine depth zones' }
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
            prompt: {
              vi: 'Khu sinh học nước ngọt được chia thành hai nhóm chính nào?',
              en: 'Which two main groups divide freshwater biomes?'
            },
            explain: {
              vi: 'Khu sinh học nước ngọt gồm nhóm nước đứng (ao, hồ, đầm) và nhóm nước chảy (sông, suối).',
              en: 'Freshwater biomes are divided into standing water (ponds, lakes, marshes) and flowing water (rivers, streams).'
            },
            options: [
              {
                text: { vi: 'Vùng ven bờ nhiều san hô và vùng khơi đại dương sâu', en: 'Coastal coral zones and deep open-ocean zones' },
                feedback: { vi: 'Đó là cách chia theo chiều ngang của khu sinh học biển, không phải nước ngọt.', en: 'Those are horizontal zones of the marine biome, not freshwater.' }
              },
              {
                text: { vi: 'Nước đứng (ao, hồ, đầm) và nước chảy (sông, suối)', en: 'Standing water (ponds, lakes) and flowing water (rivers, streams)' },
                correct: true,
                feedback: { vi: 'Đúng! Khu nước ngọt gồm nước đứng và nước chảy.', en: 'Correct! Freshwater splits into standing and flowing water.' }
              },
              {
                text: { vi: 'Tầng nước mặt 0–200 m và tầng đáy sâu 10 000 m', en: 'Surface waters 0–200 m and bottom waters to 10,000 m' },
                feedback: { vi: 'Phân tầng đến 10 000 m là đặc trưng của khu sinh học biển.', en: 'Depth zones down to 10,000 m belong to the marine biome.' }
              }
            ]
          },
          {
            id: 'b8bi-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Tuấn nói: “Vùng khơi đại dương sâu và xa bờ có thành phần loài phong phú hơn hẳn vùng ven bờ.” Phát biểu này sai ở đâu?',
              en: 'Tuan says: “The deep open ocean far offshore has far more species than the coastal zone.” What is wrong?'
            },
            explain: {
              vi: 'Vùng ven bờ nhận nhiều ánh sáng và chất dinh dưỡng từ đất liền đổ ra nên thường có thành phần loài phong phú hơn vùng khơi.',
              en: 'Coastal waters receive abundant sunlight and nutrients washed from land, supporting richer species diversity than the open sea.'
            },
            options: [
              {
                text: { vi: 'Vùng ven bờ có thành phần loài phong phú hơn vùng khơi', en: 'The coastal zone is richer in species than the open sea' },
                correct: true,
                feedback: { vi: 'Chuẩn! Vùng ven bờ nông, đủ nắng và giàu dinh dưỡng nên rất đa dạng loài.', en: 'Spot on! Shallow, nutrient-rich coastal waters host far more species.' }
              },
              {
                text: { vi: 'Vùng khơi không hề có bất kì loài cá hay sinh vật nổi nào sinh sống', en: 'The open ocean has no fish or plankton living in it at all' },
                feedback: { vi: 'Vùng khơi vẫn có cá ngừ, cá mập, sinh vật nổi..., chỉ kém đa dạng hơn ven bờ.', en: 'The open sea still hosts plankton and fish, just fewer species than coasts.' }
              },
              {
                text: { vi: 'Vùng ven bờ thuộc khu sinh học nước ngọt chứ không phải khu sinh học biển', en: 'The coastal zone belongs to freshwater biomes rather than marine biomes' },
                feedback: { vi: 'Vùng ven bờ và vùng khơi đều thuộc khu sinh học biển.', en: 'Both coastal and open-sea zones belong to the marine biome.' }
              }
            ]
          },
          {
            id: 'b8bi-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một vùng nhiệt đới vốn là rừng mưa nhưng lượng mưa giảm mạnh kéo dài hàng trăm năm thành khô hạn. Khu sinh học có thể chuyển sang dạng nào?',
              en: 'If a tropical rainforest region becomes severely arid over centuries, which biome could it shift toward?'
            },
            explain: {
              vi: 'Ở vùng nhiệt đới (nóng), khi độ ẩm giảm từ ẩm sang trung bình sẽ hình thành savan, còn nếu khô hạn kéo dài sẽ thành sa mạc.',
              en: 'In warm tropical climates, dropping moisture shifts rainforest toward savanna (moderate moisture) or desert (arid).'
            },
            options: [
              {
                text: { vi: 'Đồng rêu hàn đới đóng băng quanh năm như vùng cực', en: 'Frozen arctic tundra like the polar regions' },
                feedback: { vi: 'Vùng nhiệt đới vẫn nóng, không thể thành đồng rêu hàn đới.', en: 'Tropical regions stay warm, so they do not turn into polar tundra.' }
              },
              {
                text: { vi: 'Savan hoặc sa mạc', en: 'Savanna or desert' },
                correct: true,
                feedback: { vi: 'Đúng! Giảm ẩm ở vùng nóng dẫn tới savan rồi đến sa mạc.', en: 'Correct! Drier tropical climates transition to savanna and desert.' }
              },
              {
                text: { vi: 'Rừng lá kim phương bắc đặc trưng của vùng cận cực lạnh', en: 'Northern coniferous forest of cold subpolar regions' },
                feedback: { vi: 'Rừng lá kim phương bắc chỉ hình thành ở vùng cận cực lạnh.', en: 'Northern coniferous forests require cold subpolar climates.' }
              }
            ]
          },
          {
            id: 'b8bi-p4',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Loài tảo quang hợp (sinh vật nổi) tập trung chủ yếu ở tầng nào của khu sinh học biển?',
              en: 'Photosynthetic algae (plankton) live mainly in which depth layer of the marine biome?'
            },
            explain: {
              vi: 'Tảo quang hợp cần ánh sáng Mặt Trời nên tập trung ở tầng nước mặt (0 – 200 m), nơi có nhiều sinh vật nổi.',
              en: 'Photosynthetic algae require sunlight, so they concentrate in the sunlit surface zone (0 – 200 m).'
            },
            options: [
              {
                text: { vi: 'Tầng đáy sâu từ 1 500 m đến 10 000 m hoàn toàn tối', en: 'Bottom zone from 1,500 m to 10,000 m in complete darkness' },
                feedback: { vi: 'Tầng đáy không có ánh sáng nên tảo không thể quang hợp.', en: 'No sunlight reaches the bottom zone for photosynthesis.' }
              },
              {
                text: { vi: 'Tầng nước mặt (0 – 200 m) có ánh sáng', en: 'Sunlit surface zone (0 – 200 m)' },
                correct: true,
                feedback: { vi: 'Chính xác! Ánh sáng chiếu tới tầng mặt 0–200 m nuôi sống tảo và sinh vật nổi.', en: 'Right! Sunlight penetrates 0–200 m, supporting algae and plankton.' }
              },
              {
                text: { vi: 'Tầng giữa sâu 1 400 m nơi ánh sáng gần như tắt hẳn', en: 'Middle zone at 1,400 m where sunlight has almost vanished' },
                feedback: { vi: 'Ở độ sâu 1 400 m ánh sáng quá yếu cho tảo quang hợp.', en: 'At 1,400 m there is not enough light for algae to photosynthesize.' }
              }
            ]
          },
          {
            id: 'b8bi-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ liên kết nhân tố sinh thái, hệ sinh thái và sinh quyển',
                en: 'Diagram connecting ecological factors, ecosystems, and the biosphere'
              }
            },
            prompt: {
              vi: 'Quan sát sơ đồ nối Nhân tố sinh thái, Hệ sinh thái và Sinh quyển: vì sao mỗi vĩ độ trên Trái Đất lại hình thành khu sinh học khác nhau?',
              en: 'Using the diagram connecting ecological factors, ecosystems, and the biosphere, why do different latitudes form different biomes?'
            },
            explain: {
              vi: 'Sự khác biệt về nhân tố vô sinh (nhiệt độ, ánh sáng, lượng mưa) theo vĩ độ quyết định các loài sống được trong từng hệ sinh thái, hợp thành các khu sinh học của sinh quyển.',
              en: 'Latitude changes abiotic factors (temperature, sunlight, rainfall), filtering which species thrive in ecosystems and forming distinct biomes across the biosphere.'
            },
            options: [
              {
                text: { vi: 'Nhiệt độ, ánh sáng và lượng mưa đổi theo vĩ độ, tạo các hệ sinh thái thích nghi', en: 'Temperature, light, and rain vary by latitude, shaping adapted ecosystems' },
                correct: true,
                feedback: { vi: 'Đúng! Khí hậu theo vĩ độ quyết định các hệ sinh thái đặc trưng của từng khu sinh học.', en: 'Correct! Climate across latitudes shapes the ecosystems of each biome.' }
              },
              {
                text: { vi: 'Mọi vĩ độ đều có nhiệt độ giống hệt nhau nhưng con người tự vẽ ranh giới trên bản đồ', en: 'Every latitude has identical climate, and humans just draw borders on maps' },
                feedback: { vi: 'Nhiệt độ thay đổi rõ rệt từ vùng cực lạnh đến vùng nhiệt đới nóng.', en: 'Temperature shifts dramatically from icy poles to warm tropics.' }
              },
              {
                text: { vi: 'Sinh quyển chỉ gồm các khu sinh học trên cạn, không bao gồm đại dương hay sông hồ', en: 'The biosphere includes only land biomes and excludes oceans and rivers' },
                feedback: { vi: 'Sinh quyển bao gồm cả khu trên cạn, nước ngọt và biển.', en: 'The biosphere includes terrestrial, freshwater, and marine biomes.' }
              }
            ]
          },
          {
            id: 'b8bi-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: {
              vi: 'Đi dọc từ vùng cực lạnh dần về xích đạo ở khu vực có độ ẩm cao, em sẽ gặp thứ tự các khu sinh học nào?',
              en: 'Traveling from the cold poles toward the equator through humid regions, in what order do you meet terrestrial biomes?'
            },
            explain: {
              vi: 'Từ cực về xích đạo (nhiệt độ tăng dần) ở vùng ẩm, thứ tự là: đồng rêu hàn đới → rừng lá kim phương bắc → rừng ôn đới → rừng mưa nhiệt đới.',
              en: 'From poles to equator (warming climate) in moist zones: arctic tundra → northern coniferous forest → temperate forest → tropical rainforest.'
            },
            options: [
              {
                text: { vi: 'Rừng mưa nhiệt đới → Rừng ôn đới → Rừng lá kim → Đồng rêu hàn đới', en: 'Tropical rainforest → Temperate forest → Coniferous forest → Tundra' },
                feedback: { vi: 'Đây là chiều từ xích đạo lên cực, ngược với câu hỏi.', en: 'That runs equator to poles, the reverse of the question.' }
              },
              {
                text: { vi: 'Đồng rêu hàn đới → Rừng lá kim → Rừng ôn đới → Rừng mưa nhiệt đới', en: 'Tundra → Coniferous forest → Temperate forest → Tropical rainforest' },
                correct: true,
                feedback: { vi: 'Chính xác! Nhiệt độ tăng dần từ cực về xích đạo tạo đúng thứ tự này.', en: 'Correct! Warming from poles to equator follows this exact sequence.' }
              },
              {
                text: { vi: 'Sa mạc → Đồng cỏ ôn đới → Đồng rêu hàn đới → Rừng lá kim phương bắc', en: 'Desert → Temperate grassland → Arctic tundra → Northern coniferous forest' },
                feedback: { vi: 'Sa mạc thuộc vùng khô hạn, không nằm ở vùng cực ẩm.', en: 'Deserts are arid biomes, not polar humid zones.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng hiểu biết về sinh quyển để bảo vệ thiên nhiên quanh mình.',
          en: 'Apply your knowledge of the biosphere to protect local nature.'
        },
        questions: [
          {
            id: 'b8bi-a1',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Việt Nam thuộc khu sinh học rừng mưa nhiệt đới và có bờ biển dài. Hãy nêu 2 việc làm cụ thể mà học sinh có thể tham gia để góp phần bảo vệ sinh quyển.',
              en: 'Vietnam lies in the tropical rainforest biome with a long coastline. Give 2 concrete actions students can take to help protect the biosphere.'
            },
            explain: {
              vi: 'Học sinh có thể bảo vệ sinh quyển qua việc trồng cây, giảm rác thải nhựa, tiết kiệm điện nước và bảo vệ động vật hoang dã.',
              en: 'Students can protect the biosphere by planting trees, cutting plastic waste, saving energy/water, and protecting wildlife.'
            },
            model: {
              vi: 'Học sinh có thể tham gia trồng và chăm sóc cây xanh ở trường, không xả rác thải nhựa ra sông biển, tiết kiệm điện nước hằng ngày và tuyên truyền không săn bắt hay tiêu thụ động vật hoang dã.',
              en: 'Students can plant and care for trees, keep plastic waste out of rivers and coasts, save electricity and water daily, and speak up against harming wildlife.'
            },
            points: [
              { vi: 'Trồng, chăm sóc cây xanh và không xả rác thải nhựa ra sông, biển.', en: 'Plant and care for trees, and keep plastic waste out of rivers and seas.' },
              { vi: 'Tiết kiệm điện, nước, giấy và phân loại rác tái chế hằng ngày.', en: 'Save electricity, water, and paper, and sort recyclables daily.' },
              { vi: 'Không săn bắt hay tiêu thụ động vật hoang dã, tuyên truyền bảo vệ rừng.', en: 'Avoid harming wildlife and promote forest and marine conservation.' }
            ]
          },
          {
            id: 'b8bi-a2',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Sinh quyển bao gồm sự sống phân bố trong ba lớp vỏ nào của Trái Đất?',
              en: 'Which three Earth spheres host living organisms in the biosphere?'
            },
            explain: {
              vi: 'Sinh quyển bao gồm sinh vật và nhân tố vô sinh trong lớp đất (thạch quyển), lớp không khí (khí quyển) và lớp nước (thuỷ quyển).',
              en: 'The biosphere spans life and abiotic factors across the lithosphere (soil), atmosphere (air), and hydrosphere (water).'
            },
            options: [
              {
                text: { vi: 'Chỉ lớp không khí trên cao và lớp mây mưa bao quanh Trái Đất', en: 'Only the upper atmosphere and rain clouds surrounding Earth' },
                feedback: { vi: 'Sinh vật còn sống trên đất liền, trong đất và dưới sông biển.', en: 'Organisms also live in soil and across rivers and oceans.' }
              },
              {
                text: { vi: 'Thạch quyển (đất), khí quyển (không khí) và thuỷ quyển (nước)', en: 'Lithosphere (soil), atmosphere (air), and hydrosphere (water)' },
                correct: true,
                feedback: { vi: 'Đúng! Cả ba quyển này cùng tạo nên sinh quyển Trái Đất.', en: 'Correct! These three spheres together form Earth’s biosphere.' }
              },
              {
                text: { vi: 'Lõi trong nóng chảy của Trái Đất và khoảng không vũ trụ bên ngoài', en: 'Earth’s molten inner core and outer space beyond the atmosphere' },
                feedback: { vi: 'Lõi Trái Đất quá nóng và vũ trụ không có điều kiện cho sinh quyển.', en: 'Earth’s molten core and outer space cannot host the biosphere.' }
              }
            ]
          },
          {
            id: 'b8bi-a3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Theo SGK, các khu sinh học trên Trái Đất được chia thành ba nhóm chính nào?',
              en: 'According to the textbook, Earth’s biomes fall into which three main groups?'
            },
            explain: {
              vi: 'Sinh quyển gồm khu sinh học trên cạn, khu sinh học nước ngọt và khu sinh học biển.',
              en: 'The biosphere has land biomes, freshwater biomes and marine biomes.'
            },
            options: [
              {
                text: { vi: 'Trên cạn, nước ngọt và biển', en: 'Land, freshwater and marine' },
                correct: true,
                feedback: { vi: 'Đúng! Đây là ba nhóm khu sinh học chính.', en: 'Right! These are the three main biome groups.' }
              },
              {
                text: { vi: 'Rừng, đồng cỏ và thành phố', en: 'Forests, grasslands and cities' },
                feedback: { vi: 'Thành phố không phải một nhóm khu sinh học trong SGK.', en: 'Cities are not a biome group in the textbook.' }
              },
              {
                text: { vi: 'Mặt đất, lòng đất và bầu trời', en: 'Ground, underground and sky' },
                feedback: { vi: 'Cách chia này không phải các khu sinh học.', en: 'This split is not how biomes are grouped.' }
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
            back: { vi: 'Nhiệt độ (từ cực về xích đạo) và độ ẩm (ẩm → khô).', en: 'Temperature (poles to equator) and moisture (wet to dry).' }
          },
          {
            id: 'b8bi-r3',
            front: { vi: 'Việt Nam thuộc khu sinh học nào?', en: 'Which biome does Vietnam belong to?' },
            back: { vi: 'Rừng mưa nhiệt đới (nóng ẩm quanh năm, đa dạng sinh học cao).', en: 'Tropical rainforest (warm, wet year-round, very high biodiversity).' }
          },
          {
            id: 'b8bi-r4',
            front: { vi: 'Hai nhóm của khu sinh học nước ngọt?', en: 'Two groups of freshwater biomes?' },
            back: { vi: 'Nước đứng (ao, hồ, đầm) và nước chảy (sông, suối).', en: 'Standing water (ponds, lakes) and flowing water (rivers, streams).' }
          },
          {
            id: 'b8bi-r5',
            front: { vi: 'Ba tầng độ sâu của khu sinh học biển?', en: 'Three depth zones of the marine biome?' },
            back: { vi: 'Tầng mặt (0–200 m: sinh vật nổi), tầng giữa (200–1 500 m: tự bơi), tầng đáy (đến 10 000 m: động vật đáy).', en: 'Surface (0–200 m: plankton), middle (200–1,500 m: swimmers), bottom (to 10,000 m: benthos).' }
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
