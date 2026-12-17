(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function tile(inner) {
    return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="190" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  var figHook = S.card(
    '<rect x="18" y="34" width="164" height="152" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(100, 76, 'Thiên nhiên', 'Natural', { size: 20, weight: 700, fill: '#166534' }) +
    S.t(100, 134, 'Bông, tơ tằm', 'Cotton, silk', { size: 19, fill: '#15803d' }) +
    '<rect x="218" y="34" width="164" height="152" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(300, 76, 'Tổng hợp', 'Synthetic', { size: 20, weight: 700, fill: '#0369a1' }) +
    S.t(300, 134, 'Nhựa PE, PP', 'PE, PP plastic', { size: 19, fill: '#0284c7' }),
    220
  );

  var figMonomer = tile(
    '<rect x="14" y="48" width="126" height="88" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(77, 88, 'Monomer', 'Monomer', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.t(77, 124, 'n CH₂=CH₂', 'n CH₂=CH₂', { size: 20, fill: '#0284c7' }) +
    S.arrow(144, 92, 186, 92, '#0f766e', 4) +
    '<rect x="190" y="48" width="136" height="88" rx="12" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>' +
    S.t(258, 88, 'Polymer PE', 'PE Polymer', { size: 22, weight: 700, fill: '#0f766e' }) +
    S.t(258, 124, '(–CH₂–CH₂–)ₙ', '(–CH₂–CH₂–)ₙ', { size: 20, fill: '#115e59' })
  );

  var figChains = tile(
    '<line x1="28" y1="54" x2="148" y2="54" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>' +
    S.t(244, 60, 'Không nhánh', 'Linear', { size: 21, weight: 700, fill: '#0369a1' }) +
    '<line x1="28" y1="108" x2="148" y2="108" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>' +
    '<line x1="76" y1="108" x2="106" y2="82" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>' +
    S.t(244, 114, 'Phân nhánh', 'Branched', { size: 21, weight: 700, fill: '#166534' }) +
    '<line x1="28" y1="156" x2="148" y2="156" stroke="#d97706" stroke-width="5"/>' +
    '<line x1="68" y1="138" x2="68" y2="174" stroke="#d97706" stroke-width="5"/>' +
    '<line x1="112" y1="138" x2="112" y2="174" stroke="#d97706" stroke-width="5"/>' +
    S.t(244, 162, 'Mạng không gian', 'Cross-linked', { size: 20, weight: 700, fill: '#92400e' })
  );

  var figMaterials = tile(
    '<rect x="16" y="24" width="146" height="64" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    S.t(89, 60, 'Chất dẻo', 'Plastics', { size: 21, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="178" y="24" width="146" height="64" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>' +
    S.t(251, 60, 'Tơ sợi', 'Fibers', { size: 21, weight: 700, fill: '#be185d' }) +
    '<rect x="16" y="102" width="146" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    S.t(89, 138, 'Cao su', 'Rubber', { size: 21, weight: 700, fill: '#92400e' }) +
    '<rect x="178" y="102" width="146" height="64" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    S.t(251, 138, 'Composite', 'Composite', { size: 21, weight: 700, fill: '#166534' })
  );

  var fig5R = tile(
    '<rect x="26" y="26" width="288" height="138" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>' +
    S.t(170, 68, 'Nguyên tắc 5R', '5R Principle', { size: 24, weight: 700, fill: '#065f46' }) +
    S.t(170, 128, 'Renew · Refuse · Reduce', 'Reuse · Recycle', { size: 20, weight: 700, fill: '#047857' })
  );

  var figSummary = S.card(
    '<rect x="16" y="20" width="176" height="180" rx="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>' +
    S.t(104, 52, 'Cấu tạo Polymer', 'Polymer Structure', { size: 19, weight: 700, fill: '#0f766e' }) +
    S.t(104, 104, 'Monomer → Mắt xích', 'Monomer → Unit', { size: 19, fill: '#115e59' }) +
    S.t(104, 154, 'Thiên nhiên & Tổng hợp', 'Natural & Synthetic', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="20" width="176" height="180" rx="14" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(296, 52, '4 Vật liệu & 5R', '4 Materials & 5R', { size: 19, weight: 700, fill: '#166534' }) +
    S.t(296, 104, 'Dẻo, tơ, cao su', 'Plastic, fiber, rubber', { size: 19, fill: '#15803d' }) +
    S.t(296, 154, 'Composite & Giảm rác', 'Composite & Reduce', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="18" y="44" width="146" height="122" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(91, 88, 'Alkene (C=C)', 'Alkene (C=C)', { size: 19, weight: 700, fill: '#0369a1' }) +
    S.t(91, 134, 'CH₂=CH₂', 'CH₂=CH₂', { size: 20, fill: '#0284c7' }) +
    S.arrow(170, 105, 224, 105, '#0f766e', 4) +
    '<rect x="230" y="44" width="152" height="122" rx="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.5"/>' +
    S.t(306, 88, 'Trùng hợp PE', 'PE Polymerization', { size: 19, weight: 700, fill: '#0f766e' }) +
    S.t(306, 134, '(–CH₂–CH₂–)ₙ', '(–CH₂–CH₂–)ₙ', { size: 19, fill: '#115e59' }),
    210
  );

  KL.registerLesson({
    id: 'c9-polymers',
    version: 1,
    minutes: 30,
    terms: [{"vi":"polymer","en":"polymer"},{"vi":"monomer","en":"monomer"},{"vi":"mắt xích","en":"repeat unit"},{"vi":"chất dẻo","en":"plastic"},{"vi":"vật liệu composite","en":"composite material"},{"vi":"nguyên tắc 5R","en":"5R principle"}],
    summary: {
      vi: 'Polymer là gì mà có mặt từ sợi bông, tơ tằm đến túi nhựa PE, và làm sao giảm rác nhựa bằng nguyên tắc 5R?',
      en: 'What makes polymers span from cotton and silk to PE bags, and how does the 5R principle cut plastic waste?'
    },
    steps: {
      hook: {
        scenario: {"vi":"Từ sợi bông, kén tằm trong tự nhiên đến túi nhựa PE, ống nhựa PP và lốp cao su trong công nghiệp đều được tạo thành từ các phân tử khổng lồ gọi là polymer.","en":"From natural cotton and silk to synthetic PE bags, PP pipes, and rubber tires, all are built from giant molecules called polymers."},
        prompt: {
          vi: 'Sợi bông, kén tằm, túi nhựa PE và lốp cao su đều là vật liệu polymer. Nhận xét nào đúng?',
          en: 'Cotton, silk, PE bags, and rubber tires are all polymer materials. Which statement is correct?'
        },
        figure: { svg: figHook, alt: { vi: 'So sánh polymer thiên nhiên và polymer tổng hợp', en: 'Comparing natural and synthetic polymers' } },
        options: [
          {
            id: 'a',
            text: { vi: 'Polymer có cả loại thiên nhiên lẫn loại tổng hợp từ hoá chất', en: 'Polymers include both natural and chemically synthesized types' },
            reveal: {
              vi: 'Chính xác! Tinh bột, cellulose, tơ tằm, cao su thiên nhiên là polymer thiên nhiên; còn PE, PP, tơ nylon là polymer tổng hợp.',
              en: 'Correct! Starch, cellulose, silk, and natural rubber are natural polymers; PE, PP, and nylon are synthetic.'
            }
          },
          {
            id: 'b',
            text: { vi: 'Mọi polymer đều là nhựa tổng hợp do nhà máy tạo ra', en: 'Every polymer is a synthetic plastic made in factories' },
            reveal: {
              vi: 'Nhầm rồi! Thiên nhiên có sẵn rất nhiều polymer như tinh bột, cellulose, tơ tằm, lông cừu và cao su thiên nhiên.',
              en: 'Not true! Nature makes many polymers such as starch, cellulose, silk, wool, and natural rubber.'
            }
          },
          {
            id: 'c',
            text: { vi: 'Polymer đều tan dễ dàng trong nước lạnh', en: 'All polymers dissolve easily in cold water' },
            reveal: {
              vi: 'Ngược lại! Hầu hết polymer là chất rắn, không bay hơi và không tan trong nước.',
              en: 'The opposite! Most polymers are non-volatile solids insoluble in water.'
            }
          }
        ]
      ,
        answer: 0,
        reveal: {"vi":"Chính xác! Tinh bột, cellulose, tơ tằm, cao su thiên nhiên là polymer thiên nhiên; còn PE, PP, tơ nylon là polymer tổng hợp.","en":"Correct! Starch, cellulose, silk, and natural rubber are natural polymers; PE, PP, and nylon are synthetic."}
      },

      explore: {
        intro: {
          vi: 'Kéo thanh trượt số mắt xích n để quan sát cách nhiều phân tử monomer ethylene ghép thành mạch polymer PE.',
          en: 'Drag the repeat-unit slider n to see how ethylene monomers link into a PE polymer chain.'
        },
        widget: 'c9-polymers/pe-chain',
        tasks: [
          {
            id: 'c9po-t1',
            auto: true,
            text: {
              vi: 'Thay đổi số mắt xích n trên thanh trượt để tạo một mạch PE.',
              en: 'Move the slider to change the number of repeat units n.'
            }
          },
          {
            id: 'c9po-t2',
            auto: true,
            text: {
              vi: 'So sánh mạch ngắn (n = 2) với mạch dài hơn (n ≥ 5).',
              en: 'Compare a short chain (n = 2) with a longer chain (n ≥ 5).'
            }
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Monomer, mắt xích và các dạng mạch polymer', en: 'Monomers, repeat units, and polymer chain shapes' },
            items: [
              {
                svg: figMonomer,
                alt: { vi: 'Monomer ethylene trùng hợp thành polymer PE', en: 'Ethylene monomers polymerizing into PE' },
                text: {
                  vi: 'Polymer có khối lượng phân tử rất lớn do nhiều mắt xích nối nhau; phân tử nhỏ tạo ra nó là monomer.',
                  en: 'Polymers have huge molecular masses built from linked repeat units formed from small monomer molecules.'
                }
              },
              {
                svg: figChains,
                alt: { vi: 'Ba dạng mạch polymer: không phân nhánh, phân nhánh, mạng không gian', en: 'Three polymer architectures: linear, branched, cross-linked' },
                text: {
                  vi: 'Mạch polymer gồm 3 dạng: không phân nhánh (amylose), phân nhánh (amylopectin) và mạng không gian (cao su lưu hoá).',
                  en: 'Polymer chains can be linear (amylose), branched (amylopectin), or cross-linked (vulcanized rubber).'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9po-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong phản ứng trùng hợp tạo polypropylene (PP), chất nào đóng vai trò là monomer?',
                en: 'In the polymerization that forms polypropylene (PP), which substance is the monomer?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Propylene (CH₂=CH–CH₃)', en: 'Propylene (CH₂=CH–CH₃)' },
                  feedback: {
                    vi: 'Đúng rồi! Monomer propylene (CH₂=CH–CH₃) mở nối đôi ghép thành mắt xích –CH₂–CH(CH₃)– của PP.',
                    en: 'Right! Propylene monomers open their double bond to form –CH₂–CH(CH₃)– repeat units in PP.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Ethylene (CH₂=CH₂)', en: 'Ethylene (CH₂=CH₂)' },
                  feedback: {
                    vi: 'Ethylene là monomer của polyethylene (PE), không phải polypropylene (PP).',
                    en: 'Ethylene is the monomer of polyethylene (PE), not polypropylene (PP).'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Methane (CH₄)', en: 'Methane (CH₄)' },
                  feedback: {
                    vi: 'Methane chỉ có liên kết đơn bền nên không tham gia phản ứng trùng hợp tạo PP.',
                    en: 'Methane has only single bonds and cannot polymerize into PP.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Glucose (C₆H₁₂O₆)', en: 'Glucose (C₆H₁₂O₆)' },
                  feedback: {
                    vi: 'Các đơn vị glucose tạo nên tinh bột và cellulose (polymer thiên nhiên), không phải PP.',
                    en: 'Glucose units build natural starch and cellulose, not PP.'
                  }
                }
              ],
              explain: {"vi":"Monomer propylene (CH₂=CH–CH₃) mở nối đôi ghép thành mắt xích –CH₂–CH(CH₃)– của PP.","en":"Propylene monomers open their double bond to form –CH₂–CH(CH₃)– repeat units in PP."}
            }
          },
          {
            type: 'chain',
            title: { vi: 'Bốn vật liệu polymer phổ biến và nguyên tắc 5R', en: 'Four common polymer materials and the 5R principle' },
            items: [
              {
                svg: figMaterials,
                alt: { vi: 'Bốn nhóm vật liệu: chất dẻo, tơ, cao su và composite', en: 'Four material groups: plastics, fibers, rubber, and composites' },
                text: {
                  vi: 'Bốn vật liệu chính: chất dẻo (tính dẻo), tơ (kéo sợi), cao su (đàn hồi) và composite (vật liệu cốt + nền).',
                  en: 'Four key materials: plastics (plasticity), fibers (thread-like), rubber (elasticity), and composites (reinforcement + matrix).'
                }
              },
              {
                svg: fig5R,
                alt: { vi: 'Nguyên tắc 5R giảm thiểu rác thải nhựa', en: '5R principle to reduce plastic waste' },
                text: {
                  vi: 'PE rất khó phân huỷ sinh học; cần áp dụng 5R (Renew, Refuse, Reduce, Reuse, Recycle) để giảm rác nhựa.',
                  en: 'PE is non-biodegradable; apply 5R (Renew, Refuse, Reduce, Reuse, Recycle) to cut plastic pollution.'
                }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn sử dụng và môi trường: không để đồ nhựa gần bếp lửa hay đựng thức ăn quá nóng nếu không có kí hiệu an toàn; không tự đốt rác nhựa ngoài trời vì tạo khí độc hại cho sức khoẻ và không khí.',
              en: 'Safety and environment: keep plastics away from stoves and hot food unless labeled safe; never burn plastic waste outdoors as it releases toxic fumes.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c9po-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vật liệu composite như gỗ nhựa (bột gỗ trộn nhựa PE) có đặc điểm cấu tạo nào?',
                en: 'How is a composite material like wood-plastic (wood powder + PE) structured?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Gồm vật liệu cốt và vật liệu nền', en: 'Combines reinforcement (mechanical strength) and matrix (binding)' },
                  feedback: {
                    vi: 'Chính xác! Trong gỗ nhựa composite, bột gỗ là vật liệu cốt còn nhựa PE là vật liệu nền liên kết.',
                    en: 'Exactly! In wood-plastic composite, wood powder is the reinforcement and PE is the binding matrix.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Chỉ gồm một loại monomer duy nhất không pha trộn chất nào khác', en: 'Made of a single pure monomer with no other component' },
                  feedback: {
                    vi: 'Composite luôn được tổ hợp từ hai hay nhiều vật liệu khác nhau.',
                    en: 'Composites always combine two or more distinct materials.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Là chất lỏng dễ bay hơi ở nhiệt độ phòng', en: 'A volatile liquid at room temperature' },
                  feedback: {
                    vi: 'Composite là vật liệu rắn bền, dùng làm ống dẫn, bồn chứa, vỏ tàu thuyền và vật liệu xây dựng.',
                    en: 'Composites are durable solids used for pipes, tanks, boat hulls, and construction.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Tự tan hoàn toàn trong nước mưa sau vài ngày', en: 'Dissolves completely in rainwater within days' },
                  feedback: {
                    vi: 'Composite rất bền với nước và hoá chất, không tan trong nước mưa.',
                    en: 'Composites resist water and chemicals and do not dissolve in rain.'
                  }
                }
              ],
              explain: {"vi":"Trong gỗ nhựa composite, bột gỗ là vật liệu cốt còn nhựa PE là vật liệu nền liên kết.","en":"In wood-plastic composite, wood powder is the reinforcement and PE is the binding matrix."}
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: { vi: 'Sơ đồ tổng kết polymer, vật liệu và nguyên tắc 5R', en: 'Summary map of polymers, materials, and 5R' } },
        keyPoints: [
          {
            svg: figMonomer,
            alt: { vi: 'Monomer tạo polymer', en: 'Monomers form polymer' },
            text: { vi: 'Polymer có phân tử khối rất lớn do nhiều mắt xích nối nhau.', en: 'Polymers have huge masses made of linked repeat units.' }
          },
          {
            svg: figChains,
            alt: { vi: 'Phân loại polymer', en: 'Polymer types' },
            text: { vi: 'Gồm polymer thiên nhiên (bông, tơ tằm) và tổng hợp (PE, PP).', en: 'Includes natural (cotton, silk) and synthetic (PE, PP) polymers.' }
          },
          {
            svg: figMaterials,
            alt: { vi: 'Bốn vật liệu polymer', en: 'Four polymer materials' },
            text: { vi: 'Chất dẻo có tính dẻo; tơ kéo sợi; cao su đàn hồi.', en: 'Plastics are malleable; fibers spin; rubber is elastic.' }
          },
          {
            svg: fig5R,
            alt: { vi: 'Nguyên tắc 5R', en: '5R principle' },
            text: { vi: 'Áp dụng 5R để giảm rác thải nhựa khó phân huỷ sinh học.', en: 'Apply 5R to cut non-biodegradable plastic waste.' }
          }
        ],
        links: [
          {
            lesson: 'c9-alkenes',
            note: {
              vi: 'Phản ứng trùng hợp mở liên kết đôi C=C của ethylene và propylene (Bài 24) tạo ra nhựa PE và PP.',
              en: 'Polymerization opens the C=C double bond of ethylene and propylene (Lesson 24) to make PE and PP.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9po-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cặp chất nào sau đây đều thuộc nhóm polymer thiên nhiên?',
              en: 'Which pair consists entirely of natural polymers?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Cellulose (sợi bông) và tơ tằm', en: 'Cellulose (cotton) and silk' },
                feedback: {
                  vi: 'Chuẩn xác! Cellulose, tinh bột, tơ tằm, lông cừu và cao su thiên nhiên đều có sẵn trong tự nhiên.',
                  en: 'Spot on! Cellulose, starch, silk, wool, and natural rubber all occur naturally.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Polyethylene (PE) và polypropylene (PP)', en: 'Polyethylene (PE) and polypropylene (PP)' },
                feedback: {
                  vi: 'PE và PP đều là polymer tổng hợp bằng phương pháp hoá học.',
                  en: 'Both PE and PP are chemically synthesized polymers.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Tơ nylon và tơ polyester', en: 'Nylon fiber and polyester fiber' },
                feedback: {
                  vi: 'Tơ nylon và tơ polyester đều là tơ tổng hợp, không phải polymer thiên nhiên.',
                  en: 'Both nylon and polyester are synthetic fibers.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Cao su tổng hợp và nhựa bakelite', en: 'Synthetic rubber and bakelite resin' },
                feedback: {
                  vi: 'Cả hai đều là polymer tổng hợp trong công nghiệp.',
                  en: 'Both are industrially synthesized polymers.'
                }
              }
            ],
              explain: {"vi":"Cellulose, tinh bột, tơ tằm, lông cừu và cao su thiên nhiên đều có sẵn trong tự nhiên.","en":"Cellulose, starch, silk, wool, and natural rubber all occur naturally."}
          },
          {
            id: 'c9po-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Minh nói: "Đốt túi nhựa PE ngoài sân vườn là cách xử lí rác sạch và nhanh nhất." Vì sao nhận xét này sai?',
              en: 'Minh said: "Burning PE plastic bags in the yard is the cleanest, fastest disposal." Why is this wrong?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Đốt nhựa sinh khí độc hại, gây ô nhiễm', en: 'Burning plastic emits toxic fumes polluting air; reduce, reuse, and recycle instead' },
                feedback: {
                  vi: 'Bắt lỗi rất đúng! Thay vì đốt rác nhựa, cần áp dụng nguyên tắc 5R (từ chối, giảm dùng một lần, tái sử dụng, tái chế).',
                  en: 'Great catch! Instead of burning plastic, follow 5R (refuse, reduce single-use, reuse, recycle).'
                }
              },
              {
                id: 'b',
                text: { vi: 'Túi nhựa PE tự tan hết trong nước mưa nên chỉ cần vứt xuống ao', en: 'PE bags dissolve in rain so just toss them into a pond' },
                feedback: {
                  vi: 'PE không tan trong nước và khó phân huỷ sinh học hàng trăm năm, vứt xuống nước gây ô nhiễm nặng.',
                  en: 'PE is insoluble and non-biodegradable, severely polluting waterways.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Nhựa PE không bao giờ cháy được khi gặp lửa', en: 'PE plastic can never burn in fire' },
                feedback: {
                  vi: 'Nhựa PE vẫn cháy nhưng đốt bừa bãi gây khói bụi và sản phẩm phân huỷ độc hại.',
                  en: 'PE does burn, releasing harmful smoke and decomposition products.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Túi nhựa PE là polymer thiên nhiên giống lá cây khô', en: 'PE plastic is a natural polymer like dry leaves' },
                feedback: {
                  vi: 'PE là polymer tổng hợp không phân huỷ sinh học, khác hẳn lá cây.',
                  en: 'PE is a non-biodegradable synthetic polymer, unlike dry leaves.'
                }
              }
            ],
              explain: {"vi":"Thay vì đốt rác nhựa, cần áp dụng nguyên tắc 5R (từ chối, giảm dùng một lần, tái sử dụng, tái chế).","en":"Instead of burning plastic, follow 5R (refuse, reduce single-use, reuse, recycle)."}
          },
          {
            id: 'c9po-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Điều gì xảy ra nếu để dép hoặc dây chun cao su ngoài nắng gắt lâu ngày hoặc dính xăng dầu?',
              en: 'What happens if rubber sandals or bands sit in harsh sunlight for long or get soaked with petrol?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Cao su nhanh bị lão hoá, giảm đàn hồi và hư hỏng', en: 'Rubber ages rapidly, loses elasticity, and deteriorates' },
                feedback: {
                  vi: 'Rất chuẩn! SGK lưu ý tránh để cao su ở nơi quá nóng, quá lạnh, ánh sáng mạnh hoặc tiếp xúc xăng, dầu, mỡ.',
                  en: 'Very accurate! Avoid extreme heat/cold, strong sunlight, and petrol/oil contact to protect rubber.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Cao su bền chắc và đàn hồi gấp đôi ban đầu', en: 'Rubber becomes twice as strong and elastic' },
                feedback: {
                  vi: 'Ánh sáng mạnh và xăng dầu làm cao su lão hoá, trương nở và mau hỏng chứ không bền hơn.',
                  en: 'Strong sunlight and petrol degrade rubber rather than strengthening it.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Cao su chuyển hoá hoàn toàn thành tinh bột trắng', en: 'Rubber turns completely into white starch' },
                feedback: {
                  vi: 'Cao su không thể biến thành tinh bột dưới nắng hay xăng dầu.',
                  en: 'Rubber cannot convert into starch.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Cao su biến thành nước ngọt có thể uống được', en: 'Rubber turns into drinkable sweet water' },
                feedback: {
                  vi: 'Hoàn toàn không đúng; cao su không tan trong nước và bị hỏng khi dính xăng dầu.',
                  en: 'Incorrect; rubber is insoluble in water and damaged by petrol.'
                }
              }
            ],
              explain: {"vi":"SGK lưu ý tránh để cao su ở nơi quá nóng, quá lạnh, ánh sáng mạnh hoặc tiếp xúc xăng, dầu, mỡ.","en":"Avoid extreme heat/cold, strong sunlight, and petrol/oil contact to protect rubber."}
          },
          {
            id: 'c9po-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Một đoạn mạch PE có n = 5 mắt xích (–CH₂–CH₂–). Tổng số nguyên tử carbon (C) và hydrogen (H) trong đoạn mạch này là bao nhiêu?',
              en: 'A PE chain segment has n = 5 (–CH₂–CH₂–) repeat units. How many C and H atoms does it contain in total?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: '10 nguyên tử C và 20 nguyên tử H', en: '10 C atoms and 20 H atoms' },
                feedback: {
                  vi: 'Tính rất nhanh! Mỗi mắt xích có 2 C và 4 H nên 5 mắt xích có 5 × 2 = 10 C và 5 × 4 = 20 H.',
                  en: 'Quick math! Each unit has 2 C and 4 H, so 5 units have 10 C and 20 H.'
                }
              },
              {
                id: 'b',
                text: { vi: '5 nguyên tử C và 10 nguyên tử H', en: '5 C atoms and 10 H atoms' },
                feedback: {
                  vi: 'Mỗi mắt xích –CH₂–CH₂– chứa 2 nguyên tử C và 4 nguyên tử H, không phải 1 C và 2 H.',
                  en: 'Each –CH₂–CH₂– unit has 2 C and 4 H, not 1 C and 2 H.'
                }
              },
              {
                id: 'c',
                text: { vi: '10 nguyên tử C và 22 nguyên tử H', en: '10 C atoms and 22 H atoms' },
                feedback: {
                  vi: 'Trong đoạn mạch n mắt xích –CH₂–CH₂–, tỉ lệ H : C đúng bằng 2 : 1 (20 H cho 10 C).',
                  en: 'In n units of –CH₂–CH₂–, the H : C ratio is 2 : 1 (20 H for 10 C).'
                }
              },
              {
                id: 'd',
                text: { vi: '15 nguyên tử C và 30 nguyên tử H', en: '15 C atoms and 30 H atoms' },
                feedback: {
                  vi: '15 C và 30 H ứng với 5 mắt xích propylene (C₃H₆), còn đây là ethylene (C₂H₄).',
                  en: '15 C and 30 H correspond to 5 propylene units (C₃H₆), not ethylene (C₂H₄).'
                }
              }
            ],
              explain: {"vi":"Mỗi mắt xích có 2 C và 4 H nên 5 mắt xích có 5 × 2 = 10 C và 5 × 4 = 20 H.","en":"Each unit has 2 C and 4 H, so 5 units have 10 C and 20 H."}
          },
          {
            id: 'c9po-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Liên hệ Bài 24 Alkene với phản ứng trùng hợp tạo PE', en: 'Connecting Lesson 24 Alkenes to PE polymerization' } },
            prompt: {
              vi: 'Liên hệ Bài 24 (Alkene): nhờ đặc điểm cấu tạo nào mà ethylene trùng hợp tạo thành polyethylene (PE)?',
              en: 'Connecting to Lesson 24 (Alkenes): which structural feature lets ethylene polymerize into PE?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Có liên kết đôi C=C dễ mở nối mạch', en: 'Has a C=C double bond with a weaker bond that opens to link chains' },
                feedback: {
                  vi: 'Kết nối xuất sắc! Liên kết kém bền trong C=C bị phá vỡ giúp hàng nghìn phân tử ethylene nối tiếp thành mạch dài PE.',
                  en: 'Excellent link! Breaking the weaker bond in C=C lets thousands of ethylene molecules link into long PE chains.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Có nhóm –COOH dễ tác dụng với dung dịch kiềm', en: 'Has a –COOH group that reacts with alkali' },
                feedback: {
                  vi: 'Ethylene (CH₂=CH₂) là hydrocarbon chỉ gồm C và H, không có nhóm –COOH.',
                  en: 'Ethylene (CH₂=CH₂) is a hydrocarbon with no –COOH group.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Chỉ có liên kết đơn C–H rất bền không bị phá vỡ', en: 'Has only strong C–H single bonds that never break' },
                feedback: {
                  vi: 'Alkane chỉ có liên kết đơn nên không trùng hợp như alkene được.',
                  en: 'Alkanes with only single bonds do not polymerize like alkenes.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Có nhiều liên kết peptide nối các amino acid', en: 'Has many peptide bonds linking amino acids' },
                feedback: {
                  vi: 'Liên kết peptide là đặc trưng của protein, không phải ethylene.',
                  en: 'Peptide bonds belong to proteins, not ethylene.'
                }
              }
            ],
              explain: {"vi":"Liên kết kém bền trong C=C bị phá vỡ giúp hàng nghìn phân tử ethylene nối tiếp thành mạch dài PE.","en":"Breaking the weaker bond in C=C lets thousands of ethylene molecules link into long PE chains."}
          },
          {
            id: 'c9po-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Tính chất đặc trưng phân biệt cao su với chất dẻo là gì?',
              en: 'Which property distinguishes rubber from plastics?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Có tính đàn hồi khi thôi tác dụng lực', en: 'Elasticity: returns to its original shape when force is removed' },
                feedback: {
                  vi: 'Đúng rồi! Chất dẻo giữ nguyên biến dạng khi thôi lực, còn cao su có tính đàn hồi trở lại trạng thái ban đầu.',
                  en: 'Right! Plastics keep their deformed shape, whereas rubber springs back elastically.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Tan hoàn toàn trong nước nóng thành dung dịch trong suốt', en: 'Dissolves completely in hot water into a clear solution' },
                feedback: {
                  vi: 'Cả cao su và chất dẻo đều không tan trong nước.',
                  en: 'Neither rubber nor plastics dissolve in water.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Luôn có nhiệt độ nóng chảy xác định rất thấp', en: 'Always has a sharp, very low melting point' },
                feedback: {
                  vi: 'Hầu hết polymer không có nhiệt độ nóng chảy xác định.',
                  en: 'Most polymers do not have a sharp melting point.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Phản ứng với iodine tạo màu xanh tím đậm', en: 'Turns deep blue-violet with iodine' },
                feedback: {
                  vi: 'Chỉ tinh bột mới hoá xanh tím với iodine.',
                  en: 'Only starch turns blue-violet with iodine.'
                }
              }
            ],
              explain: {"vi":"Chất dẻo giữ nguyên biến dạng khi thôi lực, còn cao su có tính đàn hồi trở lại trạng thái ban đầu.","en":"Plastics keep their deformed shape, whereas rubber springs back elastically."}
          }
        ]
      },

      apply: {
        intro: {"vi":"Vận dụng hiểu biết về vật liệu polymer và nguyên tắc 5R để sử dụng đồ nhựa an toàn và giảm thiểu rác thải nhựa.","en":"Apply polymer knowledge and the 5R principle to use plastics safely and reduce plastic waste."},
        mission: {"vi":"Kiểm tra kí hiệu tái chế dưới đáy 3 đồ nhựa ở nhà và chọn ít nhất 1 thói quen theo nguyên tắc 5R thực hiện trong tuần này.","en":"Check recycling symbols on 3 plastic items at home and pick at least 1 5R habit to practice this week."},
        questions: [
          {
            id: 'c9po-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi mang hộp nhựa đựng cơm trưa đi học để hâm nóng trong lò vi sóng, cần kiểm tra điều gì trước tiên?',
              en: 'Before heating a plastic lunchbox in a microwave at school, what should you check first?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Kí hiệu an toàn thực phẩm và lò vi sóng', en: 'Food-safe, microwave-safe icons and temperature limit on the box bottom' },
                feedback: {
                  vi: 'Rất cẩn thận! Một số chất dẻo mềm hoặc phân huỷ sinh chất độc ở nhiệt độ cao nên cần xem kĩ kí hiệu an toàn.',
                  en: 'Very careful! Some plastics soften or release harmful substances at high heat, so always check safety symbols.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Màu sắc hộp thật sặc sỡ là chắc chắn chịu được mọi nhiệt độ', en: 'A bright color guarantees it withstands any temperature' },
                feedback: {
                  vi: 'Màu sắc không cho biết giới hạn chịu nhiệt hay độ an toàn thực phẩm của nhựa.',
                  en: 'Color does not indicate heat resistance or food safety.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Mọi túi ni lông mỏng đựng thức ăn đều cho thẳng vào lò vi sóng được', en: 'Any thin plastic bag is safe directly inside a microwave' },
                feedback: {
                  vi: 'Túi nhựa mỏng dễ chảy biến dạng ở nhiệt độ cao và không an toàn cho thực phẩm nóng.',
                  en: 'Thin plastic bags melt easily at high heat and are unsafe for hot food.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Đặt hộp nhựa sát bếp gas để thử xem có chảy hay không', en: 'Hold the plastic box near a gas flame to test if it melts' },
                feedback: {
                  vi: 'Tuyệt đối không để đồ nhựa gần bếp lửa vì dễ chảy, cháy và sinh khí độc.',
                  en: 'Never hold plastic near open flames; it can melt, burn, and emit toxic fumes.'
                }
              }
            ],
              explain: {"vi":"Một số chất dẻo mềm hoặc phân huỷ sinh chất độc ở nhiệt độ cao nên cần xem kĩ kí hiệu an toàn.","en":"Some plastics soften or release harmful substances at high heat, so always check safety symbols."}
          },
          {
            id: 'c9po-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Việc mang bình nước cá nhân và túi vải đi chợ thay vì nhận túi ni lông dùng một lần thuộc những chữ R nào trong 5R?',
              en: 'Bringing a personal water bottle and cloth bag instead of single-use plastic bags matches which 5R actions?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Refuse, Reduce và Reuse', en: 'Refuse, Reduce, and Reuse' },
                feedback: {
                  vi: 'Vận dụng 5R chuẩn xác! Từ chối túi dùng một lần và dùng lại bình cá nhân giúp giảm mạnh rác thải nhựa.',
                  en: 'Accurate 5R application! Refusing single-use bags and reusing personal items cuts plastic waste sharply.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Chỉ là đốt rác nhựa để giảm thể tích bãi rác', en: 'Simply burning plastic waste to shrink landfill volume' },
                feedback: {
                  vi: 'Đốt rác không nằm trong nguyên tắc 5R và gây ô nhiễm không khí.',
                  en: 'Burning waste is not part of 5R and pollutes the air.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Mua thêm nhiều chai nhựa mới rồi chôn xuống đất vườn', en: 'Buying more new plastic bottles and burying them in the garden' },
                feedback: {
                  vi: 'Chôn nhựa PE xuống đất làm ô nhiễm đất vì PE khó phân huỷ sinh học.',
                  en: 'Burying PE pollutes soil because PE does not biodegrade.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Trộn chung rác nhựa với rác hữu cơ bỏ một thùng duy nhất', en: 'Mixing plastic waste with organic waste in one single bin' },
                feedback: {
                  vi: 'Tái chế (Recycle) đòi hỏi phải thu gom và phân loại riêng rác nhựa.',
                  en: 'Recycling requires collecting and sorting plastic waste separately.'
                }
              }
            ],
              explain: {"vi":"Từ chối túi dùng một lần và dùng lại bình cá nhân giúp giảm mạnh rác thải nhựa.","en":"Refusing single-use bags and reusing personal items cuts plastic waste sharply."}
          },
          {
            id: 'c9po-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Nêu 3 việc làm cụ thể em và gia đình có thể thực hiện ngay tuần này theo nguyên tắc 5R để giảm rác thải nhựa.',
              en: 'List 3 concrete actions your family can take this week under the 5R principle to cut plastic waste.'
            },
            points: [
              { vi: 'Từ chối / Giảm thiểu (Refuse, Reduce): hạn chế túi ni lông, ống hút nhựa dùng một lần.', en: 'Refuse/Reduce: avoid single-use plastic bags, cups, and straws.' },
              { vi: 'Tái sử dụng (Reuse): mang bình nước cá nhân, túi vải, hộp đựng thức ăn dùng nhiều lần.', en: 'Reuse: carry reusable water bottles, cloth bags, and lunchboxes.' },
              { vi: 'Tái chế (Recycle): phân loại chai nhựa sạch riêng để thu gom tái chế, không đốt rác nhựa.', en: 'Recycle: sort clean plastic bottles for recycling; never burn plastic.' }
            ],
            model: {
              vi: 'Gia đình em có thể: (1) Mang túi vải đi chợ và từ chối túi ni lông, ống hút nhựa dùng một lần (Refuse, Reduce); (2) Dùng bình nước cá nhân và hộp thuỷ tinh nhiều lần (Reuse); (3) Rửa sạch và phân loại riêng chai, hộp nhựa để gửi điểm thu gom tái chế (Recycle).',
              en: 'My family can: (1) bring cloth shopping bags and refuse single-use plastic bags and straws (Refuse, Reduce); (2) use reusable bottles and glass containers (Reuse); (3) rinse and sort recyclable plastics for collection (Recycle).'
            },
            explain: {"vi":"Gia đình em có thể: (1) Mang túi vải đi chợ và từ chối túi ni lông, ống hút nhựa dùng một lần (Refuse, Reduce); (2) Dùng bình nước cá nhân và hộp thuỷ tinh nhiều lần (Reuse); (3) Rửa sạch và phân loại riêng chai, hộp nhựa để gửi điểm thu gom tái chế (Recycle).","en":"My family can: (1) bring cloth shopping bags and refuse single-use plastic bags and straws (Refuse, Reduce); (2) use reusable bottles and glass containers (Reuse); (3) rinse and sort recyclable plastics for collection (Recycle)."}
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'c9po-r1',
            front: { vi: 'Phân biệt polymer, monomer và mắt xích?', en: 'Distinguish polymer, monomer, and repeat unit?' },
            back: { vi: 'Polymer có phân tử khối rất lớn do nhiều mắt xích nối nhau; phân tử nhỏ tạo ra nó là monomer.', en: 'A polymer is a giant molecule of linked repeat units made from small monomer molecules.' }
          },
          {
            id: 'c9po-r2',
            front: { vi: 'Monomer và mắt xích của PE và PP?', en: 'Monomers and repeat units of PE and PP?' },
            back: { vi: 'PE: ethylene (CH₂=CH₂) → –CH₂–CH₂–; PP: propylene (CH₂=CH–CH₃) → –CH₂–CH(CH₃)–.', en: 'PE: ethylene → –CH₂–CH₂–; PP: propylene → –CH₂–CH(CH₃)–.' }
          },
          {
            id: 'c9po-r3',
            front: { vi: 'Ba dạng cấu tạo mạch polymer?', en: 'Three polymer chain structures?' },
            back: { vi: 'Mạch không phân nhánh (amylose), mạch phân nhánh (amylopectin), mạng không gian (cao su lưu hoá).', en: 'Linear (amylose), branched (amylopectin), and cross-linked network (vulcanized rubber).' }
          },
          {
            id: 'c9po-r4',
            front: { vi: 'Phân biệt chất dẻo, tơ và cao su?', en: 'Distinguish plastics, fibers, and rubber?' },
            back: { vi: 'Chất dẻo có tính dẻo; tơ mạch không nhánh kéo được thành sợi; cao su có tính đàn hồi.', en: 'Plastics hold new shapes; fibers are linear and spin into threads; rubber is elastic.' }
          },
          {
            id: 'c9po-r5',
            front: { vi: 'Thành phần của vật liệu composite?', en: 'Components of a composite material?' },
            back: { vi: 'Gồm vật liệu cốt (tăng độ bền cơ học) và vật liệu nền (thường là polymer để liên kết).', en: 'Reinforcement material (mechanical strength) and matrix material (usually polymer binder).' }
          },
          {
            id: 'c9po-r6',
            front: { vi: '5 chữ R trong nguyên tắc 5R giảm rác nhựa?', en: 'What are the 5Rs for cutting plastic waste?' },
            back: { vi: 'Renew (Đổi mới), Refuse (Từ chối), Reduce (Giảm thiểu), Reuse (Tái sử dụng), Recycle (Tái chế).', en: 'Renew, Refuse, Reduce, Reuse, and Recycle.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Polymer', en: 'Polymers' }, url: 'https://www.youtube.com/watch?v=8cb9IbaQWSo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Chất dẻo, tơ, cao su', en: 'Plastics, fibres, rubber' }, url: 'https://www.youtube.com/watch?v=jkCjWNU_m7I' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Dùng polymer an toàn', en: 'Using polymers safely' }, url: 'https://www.youtube.com/watch?v=qvZYBcVxSco' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem mô phỏng trùng hợp ethylene (EN)', en: 'Ethylene polymerization animation (EN)' }, url: 'https://www.youtube.com/results?search_query=addition%20polymerization%20ethylene%20polyethylene%20chemistry%20animation' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem phân loại vật liệu polymer (EN)', en: 'Polymer materials explained (EN)' }, url: 'https://www.youtube.com/results?search_query=natural%20vs%20synthetic%20polymers%20plastics%20fibers%20rubber%20explained' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
