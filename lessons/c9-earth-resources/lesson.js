(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function tile(inner) {
    return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="190" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  var figHook = S.card(
    '<rect x="20" y="28" width="160" height="164" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(100, 62, 'Vỏ Trái Đất', 'Earth’s Crust', { size: 19, weight: 700, fill: '#0369a1' }) +
    '<rect x="40" y="88" width="120" height="22" rx="5" fill="#0284c7"/>' +
    '<rect x="40" y="118" width="74" height="22" rx="5" fill="#0f766e"/>' +
    S.t(100, 168, 'O 46,1% · Si 28,2%', 'O 46.1% · Si 28.2%', { size: 19, weight: 700, fill: '#0f172a' }) +
    '<rect x="218" y="28" width="162" height="164" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(299, 62, 'Đá vôi & Silicate', 'Lime & Silicates', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(299, 114, 'Gốm · Thuỷ tinh', 'Ceramics · Glass', { size: 19, fill: '#b45309' }) +
    S.t(299, 162, 'Xi măng · Than', 'Cement · Coal', { size: 19, fill: '#334155' }),
    220
  );

  var figCrust = tile(
    '<rect x="26" y="34" width="248" height="36" rx="8" fill="#0284c7"/>' +
    S.t(150, 58, 'O: 46,10%', 'O: 46.10%', { size: 22, weight: 700, fill: '#ffffff' }) +
    '<rect x="26" y="82" width="152" height="36" rx="8" fill="#0f766e"/>' +
    S.t(102, 106, 'Si: 28,20%', 'Si: 28.20%', { size: 21, weight: 700, fill: '#ffffff' }) +
    '<rect x="26" y="130" width="96" height="36" rx="8" fill="#64748b"/>' +
    S.t(226, 154, 'Al, Fe, Ca...', 'Al, Fe, Ca...', { size: 21, weight: 700, fill: '#334155' })
  );

  var figSilicate = tile(
    '<rect x="16" y="24" width="146" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(89, 60, 'Đá vôi CaCO₃', 'Limestone', { size: 21, weight: 700, fill: '#92400e' }) +
    '<rect x="178" y="24" width="146" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    S.t(251, 60, 'Đồ gốm sứ', 'Ceramics', { size: 21, weight: 700, fill: '#0369a1' }) +
    '<rect x="16" y="102" width="146" height="64" rx="10" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
    S.t(89, 138, 'Thuỷ tinh', 'Glass', { size: 21, weight: 700, fill: '#0f766e' }) +
    '<rect x="178" y="102" width="146" height="64" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    S.t(251, 138, 'Xi măng', 'Cement', { size: 21, weight: 700, fill: '#334155' })
  );

  var figCarbon = tile(
    '<rect x="24" y="20" width="292" height="50" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    S.t(170, 50, 'CO₂ khí quyển', 'Air CO₂', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.arrow(102, 74, 102, 118, '#16a34a', 4) +
    S.arrow(238, 118, 238, 74, '#dc2626', 4) +
    '<rect x="24" y="122" width="136" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    S.t(92, 152, 'Quang hợp', 'Plants', { size: 21, weight: 700, fill: '#166534' }) +
    '<rect x="180" y="122" width="136" height="50" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    S.t(248, 152, 'Đốt nhiên liệu', 'Burning', { size: 20, weight: 700, fill: '#991b1b' })
  );

  var figClimate = tile(
    '<rect x="24" y="28" width="292" height="134" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(170, 72, 'CO₂ & CH₄ tăng', 'Rising CO₂ & CH₄', { size: 22, weight: 700, fill: '#991b1b' }) +
    S.t(170, 128, 'Ấm lên toàn cầu', 'Global warming', { size: 22, weight: 700, fill: '#b91c1c' })
  );

  var figSummary = S.card(
    '<rect x="16" y="20" width="176" height="180" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(104, 52, 'Vỏ Trái Đất', 'Earth’s Crust', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(104, 104, 'O, Si · Oxide, muối', 'O, Si · Oxides, salts', { size: 19, fill: '#0284c7' }) +
    S.t(104, 154, 'Vôi, gốm, kính, xi măng', 'Lime, glass, cement', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="20" width="176" height="180" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(296, 52, 'Chu trình Carbon', 'Carbon Cycle', { size: 19, weight: 700, fill: '#991b1b' }) +
    S.t(296, 104, 'CO₂, CH₄: nhà kính', 'CO₂, CH₄: greenhouse', { size: 19, fill: '#b91c1c' }) +
    S.t(296, 154, 'Tiết kiệm & Tái tạo', 'Save & Renewables', { size: 19, fill: '#166534' }),
    220
  );

  var figConnect = S.card(
    '<rect x="18" y="44" width="146" height="122" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(91, 88, 'Than, dầu, khí', 'Coal, oil, gas', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(91, 134, 'Nguồn nhiên liệu', 'Fuel sources', { size: 19, fill: '#b45309' }) +
    S.arrow(170, 105, 224, 105, '#dc2626', 4) +
    '<rect x="230" y="44" width="152" height="122" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(306, 88, 'Thải CO₂ + nhiệt', 'CO₂ + heat', { size: 19, weight: 700, fill: '#991b1b' }) +
    S.t(306, 134, 'Cần năng lượng sạch', 'Need clean energy', { size: 19, fill: '#166534' }),
    210
  );

  KL.registerLesson({
    id: 'c9-earth-resources',
    version: 1,
    minutes: 30,
    terms: [{"vi":"vỏ Trái Đất","en":"Earth crust"},{"vi":"đá vôi","en":"limestone"},{"vi":"công nghiệp silicate","en":"silicate industry"},{"vi":"nhiên liệu hoá thạch","en":"fossil fuel"},{"vi":"chu trình carbon","en":"carbon cycle"},{"vi":"sự ấm lên toàn cầu","en":"global warming"}],
    summary: {
      vi: 'Vỏ Trái Đất có gì để làm gốm, thuỷ tinh, xi măng, và vì sao CO₂ vừa cần cho cây xanh vừa làm Trái Đất ấm lên?',
      en: 'What in Earth’s crust builds ceramics, glass, and cement, and why is CO₂ both vital to plants and a warming gas?'
    },
    steps: {
      hook: {
        scenario: {"vi":"Đất đá dưới chân ta chứa nguồn tài nguyên quý giá như cát, đất sét, đá vôi và nhiên liệu hoá thạch; khai thác và sử dụng chúng gắn liền với chu trình carbon của Trái Đất.","en":"The ground beneath us holds sand, clay, limestone, and fossil fuels; extracting and using them connects directly to Earth's carbon cycle."},
        prompt: {
          vi: 'Cát trắng, đá vôi, đất sét và mỏ than đều khai thác từ vỏ Trái Đất. Nhận xét nào đúng về các tài nguyên này?',
          en: 'White sand, limestone, clay, and coal are all mined from Earth’s crust. Which statement is right?'
        },
        figure: { svg: figHook, alt: { vi: 'Thành phần vỏ Trái Đất và các sản phẩm từ đá vôi, silicate', en: 'Earth’s crust elements and limestone/silicate products' } },
        options: [
          {
            id: 'a',
            text: { vi: 'Hai nguyên tố nhiều nhất là O và Si; tài nguyên mỏ có hạn nên cần khai thác bền vững', en: 'O and Si are most abundant; mineral resources are finite and need sustainable use' },
            reveal: {
              vi: 'Chính xác! Oxygen và silicon chiếm phần lớn vỏ Trái Đất, và các mỏ khoáng sản, nhiên liệu đều có hạn.',
              en: 'Correct! Oxygen (46.10%) and silicon (28.20%) dominate the crust, and mineral and fuel reserves are finite.'
            }
          },
          {
            id: 'b',
            text: { vi: 'Khoáng sản và nhiên liệu hoá thạch trong vỏ Trái Đất là vô tận', en: 'Minerals and fossil fuels in Earth’s crust are infinite' },
            reveal: {
              vi: 'Chưa đúng: sau nhiều năm khai thác mạnh, nhiều mỏ đang cạn kiệt và phát sinh bãi phế thải gây ô nhiễm.',
              en: 'Not true: heavy mining depletes reserves and creates large waste sites and pollution.'
            }
          },
          {
            id: 'c',
            text: { vi: 'Vỏ Trái Đất chỉ chứa toàn kim loại sắt và nhôm nguyên chất', en: 'Earth’s crust consists solely of pure iron and aluminium metals' },
            reveal: {
              vi: 'Vỏ Trái Đất chủ yếu gồm oxide (SiO₂, Al₂O₃) và muối (silicate, carbonate), trong đó O và Si chiếm nhiều nhất.',
              en: 'The crust is mostly oxides (SiO₂, Al₂O₃) and salts (silicates, carbonates), led by O and Si.'
            }
          }
        ]
      ,
        answer: 0,
        reveal: {"vi":"Chính xác! Oxygen (46,10%) và silicon (28,20%) chiếm phần lớn vỏ Trái Đất, và các mỏ khoáng sản, nhiên liệu đều có hạn.","en":"Correct! Oxygen (46.10%) and silicon (28.20%) dominate the crust, and mineral and fuel reserves are finite."}
      },

      explore: {
        intro: {
          vi: 'Chọn từng quá trình trong chu trình carbon để xem quá trình đó làm tăng hay giảm khí CO₂ trong khí quyển.',
          en: 'Tap each process in the carbon cycle to see whether it releases CO₂ into or removes CO₂ from the atmosphere.'
        },
        widget: 'c9-earth-resources/carbon-cycle',
        tasks: [
          {
            id: 'c9er-t1',
            auto: true,
            text: {
              vi: 'Chọn ít nhất một quá trình để xem chiều trao đổi CO₂.',
              en: 'Select at least one process to see the CO₂ direction.'
            }
          },
          {
            id: 'c9er-t2',
            auto: true,
            text: {
              vi: 'Tìm ít nhất một quá trình hấp thụ CO₂ và một quá trình phát thải CO₂.',
              en: 'Find at least one CO₂-absorbing process and one CO₂-releasing process.'
            }
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Vỏ Trái Đất, đá vôi và công nghiệp silicate', en: 'Earth’s crust, limestone, and the silicate industry' },
            items: [
              {
                svg: figCrust,
                alt: { vi: 'Hàm lượng oxygen và silicon trong vỏ Trái Đất', en: 'Oxygen and silicon percentages in Earth’s crust' },
                text: {
                  vi: 'Vỏ Trái Đất giàu O (46,10%), Si (28,20%), Al, Fe; tồn tại chủ yếu dạng oxide (SiO₂, Al₂O₃) và muối silicate, carbonate.',
                  en: 'Earth’s crust is rich in O (46.10%), Si (28.20%), Al, Fe; mainly as oxides (SiO₂, Al₂O₃) and silicate or carbonate salts.'
                }
              },
              {
                svg: figSilicate,
                alt: { vi: 'Đá vôi và ba ngành công nghiệp silicate: gốm sứ, thuỷ tinh, xi măng', en: 'Limestone and three silicate industries: ceramics, glass, cement' },
                text: {
                  vi: 'Đá vôi (CaCO₃) nung thành vôi sống CaO; công nghiệp silicate sản xuất gốm sứ, thuỷ tinh và xi măng.',
                  en: 'Heating limestone (CaCO₃) yields quicklime CaO; silicate industries produce ceramics, glass (sand, limestone, soda), and cement.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9er-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Ba nguyên liệu chính để sản xuất thuỷ tinh thông thường (cửa kính, chai lọ) là gì?',
                en: 'What are the three main raw materials used to make ordinary glass (windows, bottles)?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Cát trắng, đá vôi và soda (Na₂CO₃)', en: 'White sand (SiO₂), limestone (CaCO₃), and soda (Na₂CO₃)' },
                  feedback: {
                    vi: 'Đúng rồi! Nung hỗn hợp cát trắng, đá vôi và soda khoảng 1 400 °C tạo hỗn hợp Na₂SiO₃ và CaSiO₃.',
                    en: 'Right! Heating white sand, limestone, and soda at ~1 400 °C forms sodium and calcium silicates.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Than đá, dầu mỏ và khí methane', en: 'Coal, crude oil, and methane gas' },
                  feedback: {
                    vi: 'Đó là các nhiên liệu hoá thạch, không phải nguyên liệu tạo hỗn hợp silicate của thuỷ tinh.',
                    en: 'Those are fossil fuels, not raw materials for silicate glass.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Tinh bột, cellulose và đường saccharose', en: 'Starch, cellulose, and sucrose' },
                  feedback: {
                    vi: 'Đó là các carbohydrate hữu cơ, không dùng để nấu thuỷ tinh.',
                    en: 'Those are organic carbohydrates, not glassmaking ingredients.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Đất sét, thạch cao và quặng sắt', en: 'Clay, gypsum, and iron ore' },
                  feedback: {
                    vi: 'Đất sét, đá vôi, ít quặng sắt và thạch cao dùng để sản xuất xi măng, không phải thuỷ tinh thường.',
                    en: 'Clay, limestone, iron ore, and gypsum are used to make cement, not ordinary glass.'
                  }
                }
              ],
              explain: {"vi":"Nung hỗn hợp cát trắng, đá vôi và soda khoảng 1 400 °C tạo hỗn hợp Na₂SiO₃ và CaSiO₃.","en":"Heating white sand, limestone, and soda at ~1 400 °C forms sodium and calcium silicates."}
            }
          },
          {
            type: 'chain',
            title: { vi: 'Chu trình carbon và sự ấm lên toàn cầu', en: 'The carbon cycle and global warming' },
            items: [
              {
                svg: figCarbon,
                alt: { vi: 'Trao đổi CO₂ trong chu trình carbon', en: 'CO₂ exchange in the carbon cycle' },
                text: {
                  vi: 'Khí CO₂ luân chuyển trong chu trình carbon: cây quang hợp và biển hấp thụ CO₂; hô hấp và đốt nhiên liệu thải CO₂.',
                  en: 'CO₂ balances the carbon cycle: photosynthesis and oceans absorb it; respiration and fuel burning release it.'
                }
              },
              {
                svg: figClimate,
                alt: { vi: 'Khí nhà kính CO₂ và CH₄ gây ấm lên toàn cầu', en: 'Greenhouse gases CO₂ and CH₄ cause global warming' },
                text: {
                  vi: 'CO₂ và CH₄ tăng gây hiệu ứng nhà kính, làm tan băng, nước biển dâng, thời tiết cực đoan và acid hoá biển.',
                  en: 'Rising CO₂ and CH₄ intensify the greenhouse effect, causing ice melt, sea-level rise, extreme weather, and ocean acidification.'
                }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: 'Số liệu SGK: giai đoạn 1901–2020, CO₂ tăng từ 0,030% lên 0,040% và nhiệt độ Trái Đất tăng 1,5 °C. Hãy tiết kiệm điện, đi xe công cộng và trồng cây xanh.',
              en: 'Key textbook data: from 1901 to 2020, atmospheric CO₂ rose from 0.030% to 0.040%, contributing to 1.5 °C of warming. Saving power, using public transit, and planting trees all help.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c9er-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hai khí nào trong khí quyển là nguyên nhân chính gây hiệu ứng nhà kính và sự ấm lên toàn cầu?',
                en: 'Which two atmospheric gases are the main drivers of the greenhouse effect and global warming?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Khí CO₂ và CH₄', en: 'Carbon dioxide (CO₂) and methane (CH₄)' },
                  feedback: {
                    vi: 'Chính xác! Dù chiếm tỉ lệ rất nhỏ trong không khí, CO₂ và CH₄ giữ nhiệt mạnh và gây ấm lên toàn cầu khi tăng cao.',
                    en: 'Exactly! Even at low concentrations, rising CO₂ and CH₄ trap heat and drive global warming.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Nitrogen (N₂) và oxygen (O₂)', en: 'Nitrogen (N₂) and oxygen (O₂)' },
                  feedback: {
                    vi: 'N₂ và O₂ là hai thành phần chính của không khí nhưng không phải nguyên nhân chính gây ấm lên toàn cầu.',
                    en: 'N₂ and O₂ make up most of air but are not the main greenhouse gases.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Hydrogen (H₂) và helium (He)', en: 'Hydrogen (H₂) and helium (He)' },
                  feedback: {
                    vi: 'H₂ và He không phải hai khí nhà kính chính mà SGK nêu.',
                    en: 'H₂ and He are not the main greenhouse gases cited in the textbook.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Argon (Ar) và neon (Ne)', en: 'Argon (Ar) and neon (Ne)' },
                  feedback: {
                    vi: 'Argon và neon là khí hiếm trơ, không gây hiệu ứng nhà kính.',
                    en: 'Argon and neon are inert noble gases, not greenhouse gases.'
                  }
                }
              ],
              explain: {"vi":"Dù chiếm tỉ lệ rất nhỏ trong không khí, CO₂ và CH₄ giữ nhiệt mạnh và gây ấm lên toàn cầu khi tăng cao.","en":"Even at low concentrations, rising CO₂ and CH₄ trap heat and drive global warming."}
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: { vi: 'Sơ đồ tổng kết vỏ Trái Đất, đá vôi, silicate và chu trình carbon', en: 'Summary map of Earth’s crust, limestone, silicates, and carbon cycle' } },
        keyPoints: [
          {
            svg: figCrust,
            alt: { vi: 'Nguyên tố vỏ Trái Đất', en: 'Crust elements' },
            text: { vi: 'Vỏ Trái Đất nhiều nhất là O (46,10%) và Si (28,20%).', en: 'Earth’s crust is richest in O (46.10%) and Si (28.20%).' }
          },
          {
            svg: figSilicate,
            alt: { vi: 'Công nghiệp silicate', en: 'Silicate industry' },
            text: { vi: 'Đá vôi (CaCO₃) và hợp chất Si làm gốm, thuỷ tinh, xi măng.', en: 'Limestone (CaCO₃) and Si compounds make ceramics, glass, cement.' }
          },
          {
            svg: figCarbon,
            alt: { vi: 'Chu trình carbon', en: 'Carbon cycle' },
            text: { vi: 'Carbon luân chuyển khép kín qua quang hợp, hô hấp và đốt nhiên liệu.', en: 'Carbon cycles via photosynthesis, respiration, and fuel burning.' }
          },
          {
            svg: figClimate,
            alt: { vi: 'Ấm lên toàn cầu', en: 'Global warming' },
            text: { vi: 'CO₂, CH₄ tăng gây ấm lên toàn cầu; cần tiết kiệm, tái tạo.', en: 'Rising CO₂ and CH₄ warm Earth; save energy and use renewables.' }
          }
        ],
        links: [
          {
            lesson: 'c9-fuels',
            note: {
              vi: 'Bài 25 (Nguồn nhiên liệu) giới thiệu dầu mỏ và khí thiên nhiên; bài này xem xét tác động phát thải CO₂ và giải pháp thay thế.',
              en: 'Lesson 25 (Fuel sources) introduces oil and natural gas; this lesson examines CO₂ impacts and cleaner alternatives.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9er-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong công nghiệp điện tử, silicon tinh khiết được ứng dụng quan trọng nhờ tính chất nào?',
              en: 'Why is pure silicon vital in the electronics industry?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Vật liệu bán dẫn cho vi mạch, pin Mặt Trời', en: 'It is a semiconductor used for microchips, sensors, and solar cells' },
                feedback: {
                  vi: 'Chuẩn rồi! Silicon tinh khiết là vật liệu bán dẫn nền tảng của vi mạch điện tử và pin Mặt Trời.',
                  en: 'Spot on! Pure silicon is the foundational semiconductor for microchips and solar panels.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Dễ cháy toả nhiệt lớn dùng thay thế xăng dầu trong ô tô', en: 'Burns easily with high heat to replace petrol in cars' },
                feedback: {
                  vi: 'Silicon không dùng làm nhiên liệu đốt cho ô tô.',
                  en: 'Silicon is not burned as car fuel.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Tan mạnh trong nước tạo dung dịch base khử chua đất', en: 'Dissolves readily in water as a base to neutralize acidic soil' },
                feedback: {
                  vi: 'Chất khử chua đất là vôi sống CaO hoặc vôi tôi Ca(OH)₂ từ đá vôi, không phải silicon.',
                  en: 'CaO and Ca(OH)₂ from limestone neutralize acidic soil, not silicon.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Có tính đàn hồi như cao su dùng làm lốp xe', en: 'Has rubber-like elasticity for making car tires' },
                feedback: {
                  vi: 'Tính đàn hồi làm lốp xe là đặc trưng của cao su, không phải silicon tinh khiết.',
                  en: 'Elasticity for tires belongs to rubber, not pure silicon.'
                }
              }
            ],
              explain: {"vi":"Chuẩn rồi! Silicon tinh khiết là vật liệu bán dẫn nền tảng của vi mạch điện tử và pin Mặt Trời.","en":"Pure silicon is the foundational semiconductor for microchips and solar panels."}
          },
          {
            id: 'c9er-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Huy nói: "Khí CO₂ hoàn toàn có hại, tốt nhất là loại bỏ 100% CO₂ khỏi khí quyển Trái Đất." Nhận xét này sai ở đâu?',
              en: 'Huy said: "CO₂ is purely harmful; removing 100% of atmospheric CO₂ would be best for Earth." What is wrong?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Cây xanh cần CO₂ để quang hợp tạo chất hữu cơ và duy trì chu trình carbon', en: 'Green plants need CO₂ for photosynthesis and maintaining the carbon cycle' },
                feedback: {
                  vi: 'Bắt lỗi rất chuẩn! CO₂ là nguyên liệu thiết yếu cho cây xanh; vấn đề là lượng CO₂ tăng quá mức gây ấm lên toàn cầu.',
                  en: 'Great catch! CO₂ is essential for photosynthesis; the problem is excess CO₂ causing global warming.'
                }
              },
              {
                id: 'b',
                text: { vi: 'CO₂ không liên quan gì đến hiệu ứng nhà kính nên tăng bao nhiêu cũng được', en: 'CO₂ has no link to the greenhouse effect so any increase is fine' },
                feedback: {
                  vi: 'CO₂ tăng quá mức là nguyên nhân hàng đầu làm tăng hiệu ứng nhà kính và biến đổi khí hậu.',
                  en: 'Excess CO₂ is a primary driver of the greenhouse effect and climate change.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Cây xanh thải CO₂ khi quang hợp nên không cần khí này', en: 'Plants release CO₂ during photosynthesis so they do not need it' },
                feedback: {
                  vi: 'Cây xanh hấp thụ CO₂ chứ không thải khí này khi nhận ánh sáng Mặt Trời.',
                  en: 'During photosynthesis, plants absorb CO₂ and release O₂.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Động vật hít CO₂ để hô hấp thay cho khí oxygen', en: 'Animals breathe in CO₂ instead of oxygen for respiration' },
                feedback: {
                  vi: 'Sinh vật cần O₂ để hô hấp và thải ra CO₂.',
                  en: 'Organisms take in O₂ for respiration and release CO₂.'
                }
              }
            ],
              explain: {"vi":"Bắt lỗi rất chuẩn! CO₂ là nguyên liệu thiết yếu cho quang hợp; vấn đề là lượng CO₂ tăng quá mức gây ấm lên toàn cầu.","en":"CO₂ is essential for photosynthesis; the problem is excess CO₂ causing global warming."}
          },
          {
            id: 'c9er-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Khi nung đá vôi (CaCO₃) ở nhiệt độ cao rồi cho chất rắn thu được tác dụng với nước, sản phẩm cuối cùng là gì?',
              en: 'When limestone (CaCO₃) is heated strongly and the resulting solid reacts with water, what is the final product?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Vôi tôi Ca(OH)₂ (calcium hydroxide)', en: 'Calcium hydroxide Ca(OH)₂ (slaked lime, limewater solution)' },
                feedback: {
                  vi: 'Đúng rồi! CaCO₃ —t°→ CaO + CO₂, sau đó CaO + H₂O → Ca(OH)₂.',
                  en: 'Right! CaCO₃ —heat→ CaO + CO₂, then CaO + H₂O → Ca(OH)₂.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Sodium silicate Na₂SiO₃ dùng làm thuỷ tinh', en: 'Sodium silicate Na₂SiO₃ used for glass' },
                feedback: {
                  vi: 'Na₂SiO₃ tạo từ Na₂CO₃ và SiO₂, không tạo từ CaCO₃ và nước.',
                  en: 'Na₂SiO₃ forms from Na₂CO₃ and SiO₂, not CaCO₃ and water.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Khí methane CH₄ dùng làm nhiên liệu', en: 'Methane gas CH₄ used as fuel' },
                feedback: {
                  vi: 'Nhiệt phân đá vôi giải phóng khí CO₂ và tạo CaO, không sinh methane.',
                  en: 'Heating limestone releases CO₂ and forms CaO, not methane.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Thạch cao CaSO₄·2H₂O để trộn xi măng', en: 'Gypsum CaSO₄·2H₂O for mixing cement' },
                feedback: {
                  vi: 'Thạch cao chứa nguyên tố lưu huỳnh (S), không sinh ra từ CaCO₃ và H₂O.',
                  en: 'Gypsum contains sulfur (S), which is not in CaCO₃ or H₂O.'
                }
              }
            ],
              explain: {"vi":"CaCO₃ —t°→ CaO + CO₂, sau đó CaO + H₂O → Ca(OH)₂.","en":"CaCO₃ —heat→ CaO + CO₂, then CaO + H₂O → Ca(OH)₂."}
          },
          {
            id: 'c9er-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Theo Bảng 33.1 SGK, oxygen chiếm 46,10% và silicon chiếm 28,20% khối lượng vỏ Trái Đất. Tổng hai nguyên tố này chiếm bao nhiêu phần trăm?',
              en: 'From Table 33.1, oxygen is 46.10% and silicon is 28.20% of Earth’s crust by mass. What is their combined percentage?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: '74,30%', en: '74.30%' },
                feedback: {
                  vi: 'Cộng chuẩn xác! 46,10% + 28,20% = 74,30% — gần ba phần tư khối lượng vỏ Trái Đất.',
                  en: 'Exact sum! 46.10% + 28.20% = 74.30% — nearly three-quarters of Earth’s crust.'
                }
              },
              {
                id: 'b',
                text: { vi: '17,90%', en: '17.90%' },
                feedback: {
                  vi: '17,90% là hiệu (46,10 − 28,20), còn đề hỏi tổng hai phần trăm.',
                  en: '17.90% is the difference (46.10 − 28.20); the question asks for the sum.'
                }
              },
              {
                id: 'c',
                text: { vi: '64,30%', en: '64.30%' },
                feedback: {
                  vi: 'Bạn cộng thiếu 10 ở hàng chục: 46,10 + 28,20 = 74,30.',
                  en: 'You are short by 10 in the tens place: 46.10 + 28.20 = 74.30.'
                }
              },
              {
                id: 'd',
                text: { vi: '84,30%', en: '84.30%' },
                feedback: {
                  vi: 'Kiểm tra lại phép cộng: 46 + 28 = 74 và 0,10 + 0,20 = 0,30.',
                  en: 'Recheck the addition: 46 + 28 = 74 and 0.10 + 0.20 = 0.30.'
                }
              }
            ],
              explain: {"vi":"Cộng chuẩn xác! 46,10% + 28,20% = 74,30% — gần ba phần tư khối lượng vỏ Trái Đất.","en":"Exact sum! 46.10% + 28.20% = 74.30% — nearly three-quarters of Earth’s crust."}
          },
          {
            id: 'c9er-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Liên hệ Bài 25 Nguồn nhiên liệu với phát thải CO₂', en: 'Connecting Lesson 25 Fuel sources to CO₂ emissions' } },
            prompt: {
              vi: 'Liên hệ Bài 25 (Nguồn nhiên liệu): đốt cháy than đá, dầu mỏ, khí thiên nhiên có điểm chung gì và cần hướng tới giải pháp nào?',
              en: 'Connecting to Lesson 25 (Fuel sources): what do burning coal, oil, and gas share, and what solution is needed?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Đều thải CO₂; cần chuyển sang năng lượng tái tạo', en: 'All release heat and CO₂; save energy and shift to renewables' },
                feedback: {
                  vi: 'Kết nối rất tốt! Nhiên liệu hoá thạch giàu carbon nên khi cháy sinh nhiều CO₂ và có nguy cơ cạn kiệt.',
                  en: 'Great connection! Carbon-rich fossil fuels emit CO₂ when burned and face depletion.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Đều chỉ thải ra khí oxygen sạch giúp làm mát khí quyển', en: 'All release only clean oxygen that cools the atmosphere' },
                feedback: {
                  vi: 'Đốt nhiên liệu hoá thạch tiêu thụ O₂ và thải ra CO₂ cùng nhiều khí gây ô nhiễm.',
                  en: 'Burning fossil fuels consumes O₂ and emits CO₂ and pollutants.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Đều tái tạo lại hoàn toàn chỉ sau một mùa mưa', en: 'All regenerate completely after a single rainy season' },
                feedback: {
                  vi: 'Nhiên liệu hoá thạch hình thành qua hàng trăm triệu năm nên không thể tái tạo nhanh.',
                  en: 'Fossil fuels took hundreds of millions of years to form and are non-renewable.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Gỗ toả nhiệt cao gấp đôi dầu hoả trên cùng 1 gam', en: 'Wood releases twice the heat of kerosene per gram' },
                feedback: {
                  vi: 'Theo SGK, năng suất toả nhiệt của dầu hoả (42–45 kJ/g) cao hơn hẳn than đá (20–30 kJ/g) và gỗ (15–20 kJ/g).',
                  en: 'In the textbook, kerosene (42–45 kJ/g) releases far more heat than coal (20–30 kJ/g) or wood (15–20 kJ/g).'
                }
              }
            ],
              explain: {"vi":"Kết nối rất tốt! Nhiên liệu hoá thạch giàu carbon nên khi cháy sinh nhiều CO₂ và có nguy cơ cạn kiệt.","en":"Great connection! Carbon-rich fossil fuels emit CO₂ when burned and face depletion."}
          },
          {
            id: 'c9er-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong tự nhiên, carbon tồn tại ở dạng đơn chất trong cặp vật liệu nào?',
              en: 'In which pair does carbon occur naturally as a pure element?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Kim cương và than chì (graphite)', en: 'Diamond and graphite' },
                feedback: {
                  vi: 'Đúng rồi! Ngoài đơn chất (kim cương, than chì), carbon còn ở dạng hợp chất vô cơ (CO₂, muối carbonate) và hữu cơ.',
                  en: 'Right! Beyond elemental diamond and graphite, carbon appears in inorganic (CO₂, carbonates) and organic compounds.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Đá vôi (CaCO₃) và khí CO₂', en: 'Limestone (CaCO₃) and CO₂ gas' },
                feedback: {
                  vi: 'CaCO₃ và CO₂ là các hợp chất vô cơ của carbon, không phải đơn chất.',
                  en: 'CaCO₃ and CO₂ are inorganic compounds of carbon, not pure elements.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Cát thạch anh (SiO₂) và đất sét trắng', en: 'Quartz sand (SiO₂) and white clay' },
                feedback: {
                  vi: 'Cát thạch anh và đất sét là hợp chất của silicon, không phải đơn chất carbon.',
                  en: 'Quartz sand and clay are silicon compounds, not elemental carbon.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Đường glucose và tinh bột', en: 'Glucose sugar and starch' },
                feedback: {
                  vi: 'Glucose và tinh bột là các hợp chất hữu cơ chứa C, H, O.',
                  en: 'Glucose and starch are organic compounds containing C, H, and O.'
                }
              }
            ],
              explain: {"vi":"Ngoài đơn chất (kim cương, than chì), carbon còn ở dạng hợp chất vô cơ (CO₂, muối carbonate) và hữu cơ.","en":"Beyond elemental diamond and graphite, carbon appears in inorganic (CO₂, carbonates) and organic compounds."}
          }
        ]
      },

      apply: {
        intro: {"vi":"Vận dụng kiến thức về tài nguyên vỏ Trái Đất, vật liệu silicate và chu trình carbon vào tiết kiệm năng lượng và bảo vệ khí hậu.","en":"Apply Earth-crust resources, silicate materials, and the carbon cycle to energy saving and climate protection."},
        mission: {"vi":"Ghi lại 3 vật dụng làm từ gốm, thuỷ tinh hoặc xi măng quanh nhà và 2 cách gia đình em tiết kiệm điện, xăng dầu hằng ngày.","en":"List 3 ceramic, glass, or cement items around your home and 2 ways your family saves electricity and fuel daily."},
        questions: [
          {
            id: 'c9er-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một gia đình muốn giảm phát thải CO₂ hằng ngày trong sinh hoạt và đi lại. Biện pháp nào thiết thực và hiệu quả nhất?',
              en: 'A family wants to cut daily CO₂ emissions at home and on the road. Which action is most practical and effective?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Tắt điện khi không dùng, đi xe đạp, xe buýt', en: 'Switch off unused appliances, use electric stoves over coal, and bike or take public transit' },
                feedback: {
                  vi: 'Rất thiết thực! Tiết kiệm điện, thay bếp than bằng bếp điện/từ và đi xe đạp hoặc xe buýt giúp giảm trực tiếp phát thải CO₂.',
                  en: 'Very practical! Saving electricity, replacing coal stoves, and biking or using transit directly reduce CO₂.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Chuyển sang đun bếp than tổ ong suốt cả ngày trong phòng kín', en: 'Switch to burning coal briquettes all day inside a closed room' },
                feedback: {
                  vi: 'Đốt than trong phòng kín vừa tăng khí thải CO₂ vừa gây ngộ độc khí CO rất nguy hiểm.',
                  en: 'Burning coal indoors raises CO₂ and creates deadly CO poisoning risk.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Chặt bỏ cây xanh quanh nhà để tránh cây hô hấp ban đêm', en: 'Cut down all trees around the house to stop nighttime respiration' },
                feedback: {
                  vi: 'Cây xanh hấp thụ lượng lớn CO₂ nhờ quang hợp; chặt cây làm mất đi bể hấp thụ carbon quan trọng.',
                  en: 'Trees absorb large amounts of CO₂ via photosynthesis; cutting them removes a vital carbon sink.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Mở điều hoà liên tục ngay cả khi cả nhà đi vắng', en: 'Leave air conditioners running even when nobody is home' },
                feedback: {
                  vi: 'Lãng phí điện làm tăng lượng nhiên liệu hoá thạch phải đốt ở nhà máy nhiệt điện.',
                  en: 'Wasting electricity increases fossil fuel burning at power plants.'
                }
              }
            ],
              explain: {"vi":"Rất thiết thực! Tiết kiệm điện, thay thế nhiên liệu hoá thạch và tăng đi lại bằng xe đạp/công cộng đều giảm trực tiếp phát thải CO₂.","en":"Very practical! Saving electricity, replacing coal stoves, and biking or using transit directly reduce CO₂."}
          },
          {
            id: 'c9er-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao các tỉnh ven biển và đồng bằng thấp ở Việt Nam chịu ảnh hưởng nặng khi nhiệt độ trung bình Trái Đất tăng lên?',
              en: 'Why are coastal provinces and low-lying deltas in Vietnam heavily affected as global average temperatures rise?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Băng tan làm nước biển dâng, ngập lụt, xâm nhập mặn', en: 'Melting polar ice raises sea levels, causing flooding, coastal erosion, and saltwater intrusion' },
                feedback: {
                  vi: 'Đúng trọng tâm! Nước biển dâng đe doạ trực tiếp đời sống và sản xuất nông nghiệp ở vùng đồng bằng ven biển.',
                  en: 'Right on target! Rising seas directly threaten coastal communities and delta agriculture.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Nước biển đóng băng hoàn toàn khiến tàu thuyền không đi lại được', en: 'Seawater freezes completely, blocking all ships' },
                feedback: {
                  vi: 'Ấm lên toàn cầu làm băng tan chứ không làm biển nhiệt đới đóng băng.',
                  en: 'Global warming melts ice rather than freezing tropical seas.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Đá vôi ven biển biến hết thành kim cương trong một đêm', en: 'Coastal limestone turns entirely into diamond overnight' },
                feedback: {
                  vi: 'Nhiệt độ Trái Đất tăng không làm đá vôi biến thành kim cương.',
                  en: 'Warming does not turn limestone into diamond.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Khí quyển mất hết khí nitrogen nên cây lúa không mọc được', en: 'The atmosphere loses all nitrogen so rice cannot grow' },
                feedback: {
                  vi: 'Hàm lượng nitrogen trong khí quyển không biến mất do sự ấm lên toàn cầu.',
                  en: 'Atmospheric nitrogen does not disappear due to global warming.'
                }
              }
            ],
              explain: {"vi":"Đúng trọng tâm! Nước biển dâng đe doạ trực tiếp đời sống và sản xuất nông nghiệp ở vùng đồng bằng ven biển.","en":"Right on target! Rising seas directly threaten coastal communities and delta agriculture."}
          },
          {
            id: 'c9er-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Nêu 2 tác động tiêu cực của việc khai thác tài nguyên vỏ Trái Đất quá mức và 2 biện pháp phát triển bền vững.',
              en: 'State 2 negative impacts of over-mining Earth’s crust resources and 2 measures for sustainable development.'
            },
            points: [
              { vi: 'Tác động tiêu cực: cạn kiệt khoáng sản, nhiên liệu; ô nhiễm, xói mòn và tăng khí CO₂.', en: 'Impacts: depletion of minerals/fuels; pollution, erosion, CO₂ emissions.' },
              { vi: 'Biện pháp 1: sử dụng tiết kiệm tài nguyên, ưu tiên vật liệu tái chế và năng lượng tái tạo.', en: 'Measure 1: conserve resources, prioritize recycled materials and renewables.' },
              { vi: 'Biện pháp 2: quy hoạch khai thác hợp lí, trồng cây gây rừng và giảm dùng xăng dầu.', en: 'Measure 2: regulate mining, plant trees, and cut fossil-fuel transport.' }
            ],
            model: {
              vi: 'Khai thác quá mức làm cạn kiệt nguồn khoáng sản, nhiên liệu hoá thạch và gây xói mòn, bãi phế thải, phát thải CO₂ làm ấm lên toàn cầu. Biện pháp bền vững: tiết kiệm năng lượng và vật liệu, ưu tiên tái chế, chuyển sang năng lượng tái tạo và trồng cây gây rừng.',
              en: 'Over-mining depletes finite minerals and fossil fuels while causing erosion, waste dumps, and CO₂-driven global warming. Sustainable measures include conserving energy and materials, prioritizing recycling, shifting to renewables, and planting forests.'
            },
            explain: {"vi":"Khai thác quá mức làm cạn kiệt nguồn khoáng sản, nhiên liệu hoá thạch và gây xói mòn, bãi phế thải, phát thải CO₂ làm ấm lên toàn cầu. Biện pháp bền vững: tiết kiệm năng lượng và vật liệu, ưu tiên tái chế, chuyển sang năng lượng tái tạo và trồng cây gây rừng.","en":"Over-mining depletes finite minerals and fossil fuels while causing erosion, waste dumps, and CO₂-driven global warming. Sustainable measures include conserving energy and materials, prioritizing recycling, shifting to renewables, and planting forests."}
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'c9er-r1',
            front: { vi: 'Hai nguyên tố nhiều nhất trong vỏ Trái Đất?', en: 'Two most abundant elements in Earth’s crust?' },
            back: { vi: 'Oxygen (46,10%) và silicon (28,20%), tiếp theo là Al (8,23%), Fe (5,63%).', en: 'Oxygen (46.10%) and silicon (28.20%), followed by Al (8.23%) and Fe (5.63%).' }
          },
          {
            id: 'c9er-r2',
            front: { vi: 'Thành phần chính của đá vôi và phản ứng nung vôi?', en: 'Main component of limestone and calcination?' },
            back: { vi: 'Calcium carbonate (CaCO₃); nung nóng: CaCO₃ —t°→ CaO + CO₂.', en: 'Calcium carbonate (CaCO₃); heated: CaCO₃ —heat→ CaO + CO₂.' }
          },
          {
            id: 'c9er-r3',
            front: { vi: 'Ba ngành chính của công nghiệp silicate?', en: 'Three main branches of the silicate industry?' },
            back: { vi: 'Sản xuất đồ gốm (gạch ngói, sứ), thuỷ tinh và xi măng.', en: 'Ceramics (bricks, porcelain), glass, and cement production.' }
          },
          {
            id: 'c9er-r4',
            front: { vi: 'Nguyên liệu sản xuất thuỷ tinh thường và xi măng?', en: 'Raw materials for ordinary glass and cement?' },
            back: { vi: 'Thuỷ tinh: cát trắng, đá vôi, soda (Na₂CO₃). Xi măng: đá vôi, đất sét, ít quặng sắt (nung thành clanhke) + ~5% thạch cao.', en: 'Glass: white sand, limestone, soda. Cement: limestone, clay, iron ore (clinker) + ~5% gypsum.' }
          },
          {
            id: 'c9er-r5',
            front: { vi: 'Hai khí nhà kính chính gây ấm lên toàn cầu?', en: 'Two main greenhouse gases warming Earth?' },
            back: { vi: 'Carbon dioxide (CO₂) và methane (CH₄).', en: 'Carbon dioxide (CO₂) and methane (CH₄).' }
          },
          {
            id: 'c9er-r6',
            front: { vi: 'Quá trình nào hấp thụ và phát thải CO₂ trong chu trình carbon?', en: 'What absorbs and releases CO₂ in the carbon cycle?' },
            back: { vi: 'Hấp thụ: quang hợp cây xanh, hoà tan nước biển. Phát thải: hô hấp, đốt nhiên liệu hoá thạch, cháy rừng, núi lửa.', en: 'Absorbs: photosynthesis, ocean dissolving. Releases: respiration, fossil burning, wildfires, volcanoes.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hoá học vỏ Trái Đất', en: 'Chemistry of the Earth’s crust' }, url: 'https://www.youtube.com/watch?v=GI00IWjtZpQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Đá vôi, công nghiệp silicate', en: 'Limestone and silicates' }, url: 'https://www.youtube.com/watch?v=TChnf6kYXZ0' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhiên liệu hoá thạch, nguồn carbon', en: 'Fossil fuels and carbon' }, url: 'https://www.youtube.com/watch?v=if0iI-N8VFo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích chu trình carbon (EN)', en: 'Carbon cycle explained (EN)' }, url: 'https://www.youtube.com/results?search_query=carbon%20cycle%20photosynthesis%20fossil%20fuels%20global%20warming%20explained' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem quy trình làm thuỷ tinh và xi măng (EN)', en: 'Glass and cement making chemistry (EN)' }, url: 'https://www.youtube.com/results?search_query=how%20glass%20and%20cement%20are%20made%20limestone%20silica%20chemistry' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
