(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function tile(inner) {
    return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="190" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  var figHook = S.card(
    '<rect x="20" y="34" width="160" height="152" rx="14" fill="#eef2ff" stroke="#4338ca" stroke-width="2.5"/>' +
    '<circle cx="100" cy="118" r="34" fill="#312e81"/>' +
    S.t(100, 62, 'Cơm + I₂: xanh tím', 'Rice + I₂: blue', { size: 19, weight: 700, fill: '#3730a3' }) +
    '<rect x="220" y="34" width="160" height="152" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    '<circle cx="300" cy="118" r="34" fill="#d97706"/>' +
    S.t(300, 62, 'Bông + I₂: nâu vàng', 'Cotton + I₂: brown', { size: 19, weight: 700, fill: '#92400e' }),
    220
  );

  var figPhoto = tile(
    '<rect x="14" y="48" width="120" height="88" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(74, 88, 'CO₂ + H₂O', 'CO₂ + H₂O', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.t(74, 122, 'Quang hợp', 'Sunlight', { size: 20, fill: '#0284c7' }) +
    S.arrow(138, 92, 180, 92, '#16a34a', 4) +
    '<rect x="184" y="48" width="142" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(255, 86, 'Tinh bột', 'Starch', { size: 22, weight: 700, fill: '#166534' }) +
    S.t(255, 124, '& Cellulose', '& Cellulose', { size: 22, fill: '#15803d' })
  );

  var figIodine = tile(
    '<circle cx="84" cy="95" r="46" fill="#312e81" stroke="#4338ca" stroke-width="3"/>' +
    S.t(236, 74, 'Hồ tinh bột', 'Starch paste', { size: 22, weight: 700, fill: '#3730a3' }) +
    S.t(236, 130, '+ I₂ → Xanh tím', '+ I₂ → Blue', { size: 22, weight: 700, fill: '#0f172a' })
  );

  var figPeptide = tile(
    '<rect x="18" y="64" width="74" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(55, 98, 'AA 1', 'AA 1', { size: 22, weight: 700, fill: '#1d4ed8' }) +
    '<line x1="92" y1="93" x2="132" y2="93" stroke="#dc2626" stroke-width="4"/>' +
    '<rect x="132" y="64" width="74" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(169, 98, 'AA 2', 'AA 2', { size: 22, weight: 700, fill: '#1d4ed8' }) +
    '<line x1="206" y1="93" x2="246" y2="93" stroke="#dc2626" stroke-width="4"/>' +
    '<rect x="246" y="64" width="76" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>' +
    S.t(284, 98, 'AA 3', 'AA 3', { size: 22, weight: 700, fill: '#1d4ed8' }) +
    S.t(170, 162, 'Liên kết peptide', 'Peptide bonds', { size: 22, weight: 700, fill: '#dc2626' })
  );

  var figCoag = tile(
    '<rect x="18" y="48" width="122" height="88" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(79, 96, 'Lòng trắng', 'Egg white', { size: 22, weight: 700, fill: '#92400e' }) +
    S.arrow(144, 92, 186, 92, '#dc2626', 4) +
    '<rect x="190" y="48" width="132" height="88" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>' +
    S.t(256, 86, 'Đông tụ', 'Coagulates', { size: 22, weight: 700, fill: '#0f172a' }) +
    S.t(256, 124, '(nhiệt / acid)', '(heat / acid)', { size: 20, fill: '#475569' })
  );

  var figSummary = S.card(
    '<rect x="16" y="20" width="176" height="180" rx="14" fill="#eef2ff" stroke="#4338ca" stroke-width="2.5"/>' +
    S.t(104, 52, '(C₆H₁₀O₅)ₙ', '(C₆H₁₀O₅)ₙ', { size: 20, weight: 700, fill: '#3730a3' }) +
    S.t(104, 104, 'Tinh bột: I₂ xanh', 'Starch: I₂ blue', { size: 19, fill: '#312e81' }) +
    S.t(104, 154, 'Cellulose: khung cây', 'Cellulose: structure', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="20" width="176" height="180" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(296, 52, 'Protein', 'Proteins', { size: 20, weight: 700, fill: '#991b1b' }) +
    S.t(296, 104, 'Chuỗi amino acid', 'Amino acid chains', { size: 19, fill: '#b91c1c' }) +
    S.t(296, 154, 'Đông tụ, mùi khét', 'Coagulates, odor', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="18" y="44" width="148" height="122" rx="14" fill="#eef2ff" stroke="#4338ca" stroke-width="2.5"/>' +
    S.t(92, 88, 'Tinh bột', 'Starch', { size: 20, weight: 700, fill: '#3730a3' }) +
    S.t(92, 134, '(C₆H₁₀O₅)ₙ', '(C₆H₁₀O₅)ₙ', { size: 19, fill: '#312e81' }) +
    S.arrow(172, 105, 224, 105, '#16a34a', 4) +
    '<rect x="230" y="44" width="152" height="122" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(306, 88, 'Glucose', 'Glucose', { size: 20, weight: 700, fill: '#166534' }) +
    S.t(306, 134, 'n C₆H₁₂O₆', 'n C₆H₁₂O₆', { size: 19, fill: '#15803d' }),
    210
  );

  KL.registerLesson({
    id: 'c9-starch-protein',
    version: 1,
    minutes: 30,
    terms: [{"vi":"tinh bột","en":"starch"},{"vi":"cellulose","en":"cellulose"},{"vi":"phản ứng màu với iodine","en":"iodine starch test"},{"vi":"protein","en":"protein"},{"vi":"amino acid","en":"amino acid"},{"vi":"sự đông tụ protein","en":"protein coagulation"}],
    summary: {
      vi: 'Vì sao cơm và sợi bông có cùng công thức (C₆H₁₀O₅)ₙ nhưng người ăn được cơm, còn trứng luộc lại đông cứng?',
      en: 'Why can humans digest rice but not cotton despite both being (C₆H₁₀O₅)ₙ, and why do eggs solidify when boiled?'
    },
    steps: {
      hook: {
        scenario: {"vi":"Cơm gạo, củ khoai giàu tinh bột; sợi bông, thân gỗ giàu cellulose; còn trứng, thịt, cá, đậu nành lại giàu protein thiết yếu cho cơ thể.","en":"Rice and potatoes are rich in starch; cotton and wood in cellulose; while eggs, meat, fish, and soybeans provide essential protein."},
        prompt: {
          vi: 'Nhỏ dung dịch iodine lên hạt cơm thì hoá xanh tím đậm, còn nhỏ lên miếng bông gòn lại không đổi xanh tím. Vì sao?',
          en: 'Iodine turns cooked rice deep blue-violet but does not turn cotton blue-violet. Why?'
        },
        figure: { svg: figHook, alt: { vi: 'So sánh cơm và bông gòn khi nhỏ dung dịch iodine', en: 'Comparing rice and cotton with iodine drops' } },
        options: [
          {
            id: 'a',
            text: { vi: 'Cơm giàu tinh bột, còn bông chứa cellulose không phản ứng màu với iodine', en: 'Rice is rich in starch, while cotton is cellulose that gives no blue color' },
            reveal: {
              vi: 'Chính xác! Dù cùng công thức dạng (C₆H₁₀O₅)ₙ, chỉ tinh bột mới tạo hợp chất màu xanh tím với iodine.',
              en: 'Correct! Both have formula (C₆H₁₀O₅)ₙ, yet only starch forms a blue-violet complex with iodine.'
            }
          },
          {
            id: 'b',
            text: { vi: 'Bông gòn không thuộc nhóm carbohydrate', en: 'Cotton does not belong to carbohydrates' },
            reveal: {
              vi: 'Bông gòn chứa cellulose — vẫn là một carbohydrate có công thức (C₆H₁₀O₅)ₘ.',
              en: 'Cotton is cellulose, which is still a carbohydrate with formula (C₆H₁₀O₅)ₘ.'
            }
          },
          {
            id: 'c',
            text: { vi: 'Cơm có nước nên làm iodine tự chuyển sang màu xanh tím', en: 'Water in rice alone turns iodine blue-violet' },
            reveal: {
              vi: 'Nước thường không làm iodine hoá xanh tím; chính tinh bột mới tạo màu này.',
              en: 'Plain water does not turn iodine blue-violet; starch specifically causes this color.'
            }
          }
        ]
      ,
        answer: 0,
        reveal: {"vi":"Chính xác! Dù cùng công thức dạng (C₆H₁₀O₅)ₙ, chỉ tinh bột mới tạo hợp chất màu xanh tím với iodine.","en":"Correct! Both have formula (C₆H₁₀O₅)ₙ, yet only starch forms a blue-violet complex with iodine."}
      },

      explore: {
        intro: {
          vi: 'Nhỏ dung dịch iodine lên 6 mẫu thực phẩm và vật liệu quen thuộc để tìm mẫu nào chứa tinh bột.',
          en: 'Add iodine drops to six everyday samples to discover which ones contain starch.'
        },
        widget: 'c9-starch-protein/iodine-test',
        tasks: [
          {
            id: 'c9sp-t1',
            auto: true,
            text: {
              vi: 'Thử nhỏ iodine lên ít nhất một mẫu để quan sát màu.',
              en: 'Test at least one sample with iodine drops.'
            }
          },
          {
            id: 'c9sp-t2',
            auto: true,
            text: {
              vi: 'Tìm ít nhất một mẫu hoá xanh tím và một mẫu không hoá xanh tím.',
              en: 'Find at least one sample that turns blue-violet and one that does not.'
            }
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Tinh bột và cellulose: cùng nguyên liệu, khác vai trò', en: 'Starch and cellulose: same building block, different roles' },
            items: [
              {
                svg: figPhoto,
                alt: { vi: 'Quang hợp tạo glucose rồi thành tinh bột và cellulose', en: 'Photosynthesis forms glucose, then starch and cellulose' },
                text: {
                  vi: 'Cây xanh quang hợp tạo glucose rồi chuyển thành tinh bột (dự trữ năng lượng) và cellulose (khung tế bào).',
                  en: 'Plants photosynthesize glucose into starch (energy storage) and cellulose (structural cell walls).'
                }
              },
              {
                svg: figIodine,
                alt: { vi: 'Hồ tinh bột phản ứng với iodine tạo màu xanh tím', en: 'Starch paste turns blue-violet with iodine' },
                text: {
                  vi: 'Cả hai thuỷ phân tạo glucose, nhưng chỉ tinh bột hoá xanh tím với iodine và tiêu hoá được ở người.',
                  en: 'Both hydrolyze to glucose, but only starch turns blue-violet with iodine and is digested by humans.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9sp-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Vì sao cơ thể người tiêu hoá được tinh bột trong cơm nhưng không tiêu hoá được cellulose trong rau xơ?',
                en: 'Why can the human body digest starch in rice but not cellulose in plant fibers?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Người chỉ có enzyme thuỷ phân tinh bột', en: 'Humans have enzymes to hydrolyze starch but lack cellulose-digesting enzymes' },
                  feedback: {
                    vi: 'Đúng rồi! Tuyến nước bọt và ruột non có enzyme thuỷ phân tinh bột thành glucose, còn cellulose không bị thuỷ phân ở người.',
                    en: 'Right! Human saliva and small intestine hydrolyze starch to glucose, but lack enzymes for cellulose.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Cellulose không thể thuỷ phân thành glucose trong mọi điều kiện', en: 'Cellulose can never hydrolyze into glucose under any condition' },
                  feedback: {
                    vi: 'Cellulose vẫn bị thuỷ phân thành glucose khi có acid hoặc enzyme phù hợp (như ở động vật ăn cỏ).',
                    en: 'Cellulose can hydrolyze to glucose with acid or suitable enzymes.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Tinh bột tan hoàn toàn trong nước lạnh còn cellulose thì không', en: 'Starch dissolves completely in cold water while cellulose does not' },
                  feedback: {
                    vi: 'Tinh bột không tan trong nước lạnh, chỉ tạo hồ tinh bột khi đun với nước nóng.',
                    en: 'Starch does not dissolve in cold water; it forms a paste in hot water.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Cellulose chứa nguyên tố nitrogen nên khó tiêu hoá', en: 'Cellulose contains nitrogen so it is hard to digest' },
                  feedback: {
                    vi: 'Cellulose là carbohydrate (C₆H₁₀O₅)ₘ, không chứa nitrogen; protein mới chứa nitrogen.',
                    en: 'Cellulose is (C₆H₁₀O₅)ₘ with no nitrogen; proteins contain nitrogen.'
                  }
                }
              ],
              explain: {"vi":"Tuyến nước bọt và ruột non có enzyme thuỷ phân tinh bột thành glucose, còn cellulose không bị thuỷ phân ở người.","en":"Human saliva and small intestine hydrolyze starch to glucose, but lack enzymes for cellulose."}
            }
          },
          {
            type: 'chain',
            title: { vi: 'Protein: chuỗi amino acid và sự đông tụ', en: 'Proteins: amino acid chains and coagulation' },
            items: [
              {
                svg: figPeptide,
                alt: { vi: 'Các amino acid nối nhau bằng liên kết peptide', en: 'Amino acids linked by peptide bonds' },
                text: {
                  vi: 'Protein có khối lượng phân tử rất lớn (vài chục nghìn đến hàng triệu amu), gồm nhiều amino acid nối bằng liên kết peptide.',
                  en: 'Proteins have huge molecular masses (tens of thousands to millions amu), built from amino acids via peptide bonds.'
                }
              },
              {
                svg: figCoag,
                alt: { vi: 'Lòng trắng trứng đông tụ khi đun nóng hoặc gặp acid', en: 'Egg white coagulates with heat or acid' },
                text: {
                  vi: 'Protein thuỷ phân thành amino acid, bị đông tụ khi gặp nhiệt, acid hoặc base, và cháy có mùi khét đặc trưng.',
                  en: 'Proteins hydrolyze into amino acids, coagulate with heat, acid, or base, and burn with a distinct charred odor.'
                }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn thí nghiệm: khi hơ ống nghiệm đựng lòng trắng trứng hoặc đốt mẫu tơ để nhận biết mùi khét, chỉ thực hiện trong phòng thí nghiệm có giáo viên, dùng kẹp gỗ và không hít sát ngọn lửa đèn cồn.',
              en: 'Lab safety: heat egg white or burn fiber samples only at school with a teacher, using wooden tongs and never inhaling directly over an alcohol lamp.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c9sp-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Sản phẩm cuối cùng khi thuỷ phân hoàn toàn protein nhờ enzyme, acid hoặc base là gì?',
                en: 'What is the final product of completely hydrolyzing protein with enzyme, acid, or base?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Các phân tử amino acid', en: 'Amino acid molecules' },
                  feedback: {
                    vi: 'Chính xác! Phản ứng thuỷ phân cắt các liên kết peptide, giải phóng các amino acid cấu thành protein.',
                    en: 'Exactly! Hydrolysis breaks peptide bonds to release the constituent amino acids.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Các phân tử đường glucose', en: 'Glucose sugar molecules' },
                  feedback: {
                    vi: 'Glucose là sản phẩm thuỷ phân tinh bột và cellulose, không phải protein.',
                    en: 'Glucose comes from starch or cellulose hydrolysis, not proteins.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Glycerol và muối của acid béo', en: 'Glycerol and fatty acid salts' },
                  feedback: {
                    vi: 'Đó là sản phẩm xà phòng hoá chất béo (lipid).',
                    en: 'Those come from saponifying fats (lipids).'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Ethylic alcohol và khí CO₂', en: 'Ethylic alcohol and CO₂ gas' },
                  feedback: {
                    vi: 'Đó là sản phẩm lên men rượu từ glucose.',
                    en: 'Those are products of glucose fermentation.'
                  }
                }
              ],
              explain: {"vi":"Phản ứng thuỷ phân cắt các liên kết peptide, giải phóng các amino acid cấu thành protein.","en":"Hydrolysis breaks peptide bonds to release the constituent amino acids."}
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: { vi: 'Sơ đồ tổng kết tinh bột, cellulose và protein', en: 'Summary map of starch, cellulose and proteins' } },
        keyPoints: [
          {
            svg: figPhoto,
            alt: { vi: 'Tinh bột và cellulose từ quang hợp', en: 'Starch and cellulose from photosynthesis' },
            text: { vi: 'Tinh bột dự trữ năng lượng; cellulose tạo bộ khung thực vật.', en: 'Starch stores energy; cellulose forms plant structure.' }
          },
          {
            svg: figIodine,
            alt: { vi: 'Thử iodine', en: 'Iodine test' },
            text: { vi: 'Hồ tinh bột gặp iodine hoá xanh tím; cellulose không có màu này.', en: 'Starch turns blue-violet with iodine; cellulose does not.' }
          },
          {
            svg: figPeptide,
            alt: { vi: 'Liên kết peptide', en: 'Peptide bonds' },
            text: { vi: 'Protein gồm nhiều amino acid nối với nhau bằng liên kết peptide.', en: 'Proteins consist of amino acids joined by peptide bonds.' }
          },
          {
            svg: figCoag,
            alt: { vi: 'Đông tụ protein', en: 'Protein coagulation' },
            text: { vi: 'Protein đông tụ khi gặp nhiệt, acid, base và cháy có mùi khét.', en: 'Proteins coagulate with heat, acid, base and burn with odor.' }
          }
        ],
        links: [
          {
            lesson: 'c9-lipid-sugars',
            note: {
              vi: 'Thuỷ phân hoàn toàn tinh bột hoặc cellulose đều thu được glucose (C₆H₁₂O₆) đã học ở bài trước.',
              en: 'Complete hydrolysis of either starch or cellulose produces glucose (C₆H₁₂O₆) from the previous lesson.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9sp-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Thực phẩm nào sau đây vừa giàu protein thực vật vừa giúp đa dạng bữa ăn ngoài thịt cá?',
              en: 'Which food provides plant protein and diversifies protein intake beyond meat and fish?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Đậu nành và đậu hạt', en: 'Soybeans and other legumes' },
                feedback: {
                  vi: 'Chuẩn rồi! Protein không chỉ có trong thịt, cá, trứng, sữa mà còn dồi dào ở đậu nành và các loại đậu.',
                  en: 'Spot on! Protein is found in meat, fish, eggs, milk, and also abundantly in soybeans and legumes.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Đường kính trắng tinh khiết', en: 'Pure white table sugar' },
                feedback: {
                  vi: 'Đường kính trắng là saccharose (carbohydrate), không chứa protein.',
                  en: 'White table sugar is sucrose (a carbohydrate), containing no protein.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Dầu ăn tinh luyện', en: 'Refined cooking oil' },
                feedback: {
                  vi: 'Dầu ăn là chất béo (lipid), không phải nguồn protein.',
                  en: 'Cooking oil is fat (lipid), not a protein source.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Muối ăn tinh khiết', en: 'Pure table salt' },
                feedback: {
                  vi: 'Muối ăn là chất vô cơ NaCl, không chứa protein.',
                  en: 'Table salt is inorganic NaCl and contains no protein.'
                }
              }
            ],
              explain: {"vi":"Chuẩn rồi! Protein không chỉ có trong thịt, cá, trứng, sữa mà còn dồi dào ở đậu nành và các loại đậu.","en":"Protein is found in meat, fish, eggs, milk, and also abundantly in soybeans and legumes."}
          },
          {
            id: 'c9sp-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan nói: "Protein chỉ có trong thịt động vật và không bao giờ thay đổi khi đun nóng." Lỗi sai ở đâu?',
              en: 'Lan said: "Protein is only in animal meat and never changes when heated." What is wrong?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Có ở cả trứng, sữa, đậu; gặp nhiệt sẽ đông tụ', en: 'Protein is also in eggs, milk, beans; heat causes coagulation or decay' },
                feedback: {
                  vi: 'Bắt lỗi rất sắc! Protein có ở nhiều thực phẩm (cả thực vật lẫn động vật) và bị đông tụ khi đun nóng.',
                  en: 'Sharp catch! Protein occurs in many plant and animal foods and coagulates when heated.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Thịt động vật không chứa protein mà chỉ chứa cellulose', en: 'Animal meat contains no protein, only cellulose' },
                feedback: {
                  vi: 'Thịt, cá, trứng, sữa đều giàu protein; cellulose chỉ có ở thực vật.',
                  en: 'Meat, fish, eggs, and milk are rich in protein; cellulose is in plants.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Đun nóng làm protein biến thành tinh bột hoá xanh với iodine', en: 'Heating turns protein into starch that turns blue with iodine' },
                feedback: {
                  vi: 'Đun nóng làm protein đông tụ hoặc phân huỷ mùi khét, không tạo tinh bột.',
                  en: 'Heating coagulates or chars protein; it never turns protein into starch.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Protein có khối lượng phân tử rất nhỏ như nước', en: 'Protein has a tiny molecular mass like water' },
                feedback: {
                  vi: 'Protein có khối lượng phân tử rất lớn, từ vài chục nghìn đến hàng triệu amu.',
                  en: 'Proteins have huge molecular masses, tens of thousands to millions amu.'
                }
              }
            ],
              explain: {"vi":"Bắt lỗi rất sắc! Protein có ở nhiều thực phẩm (cả thực vật lẫn động vật) và bị đông tụ khi đun nóng.","en":"Sharp catch! Protein occurs in many plant and animal foods and coagulates when heated."}
          },
          {
            id: 'c9sp-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu đun sôi dung dịch hồ tinh bột với dung dịch HCl 2 M khoảng 10 phút rồi để nguội và nhỏ iodine, điều gì xảy ra?',
              en: 'If starch paste is boiled with 2 M HCl for 10 minutes, cooled, and iodine is added, what happens?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Mất màu xanh tím vì tinh bột hoá glucose', en: 'No deep blue-violet color because starch hydrolyzed into glucose' },
                feedback: {
                  vi: 'Rất chính xác! Xúc tác acid HCl và nhiệt độ đã thuỷ phân tinh bột thành glucose (không tạo màu xanh tím với iodine).',
                  en: 'Very accurate! HCl and heat hydrolyzed starch into glucose, which does not turn blue with iodine.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Màu xanh tím đậm hơn gấp đôi vì HCl tạo thêm tinh bột', en: 'Twice as deep blue because HCl creates extra starch' },
                feedback: {
                  vi: 'HCl xúc tác phản ứng thuỷ phân phá vỡ tinh bột, không tạo thêm tinh bột.',
                  en: 'HCl catalyzes hydrolysis breaking starch down, not creating more.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Dung dịch kết tủa bạc kim loại sáng bóng', en: 'Shiny metallic silver precipitates' },
                feedback: {
                  vi: 'Không có AgNO₃/NH₃ nên không thể sinh bạc kim loại.',
                  en: 'No silver can form without AgNO₃/NH₃.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Hồ tinh bột đông cứng như lòng trắng trứng luộc', en: 'Starch paste coagulates like boiled egg white' },
                feedback: {
                  vi: 'Đông tụ khi gặp acid hoặc nhiệt là tính chất đặc trưng của protein, không phải tinh bột.',
                  en: 'Coagulation by acid or heat is characteristic of proteins, not starch.'
                }
              }
            ],
              explain: {"vi":"Rất chính xác! Xúc tác acid HCl và nhiệt độ đã thuỷ phân tinh bột thành glucose (không tạo màu xanh tím với iodine).","en":"HCl and heat hydrolyzed starch into glucose, which does not turn blue with iodine."}
          },
          {
            id: 'c9sp-p4',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Thuỷ phân tinh bột tạo thành nhiều phân tử glucose', en: 'Starch hydrolysis yielding many glucose molecules' } },
            prompt: {
              vi: 'Liên hệ bài Glucose và saccharose: thuỷ phân hoàn toàn (C₆H₁₀O₅)ₙ tạo thành loại đường nào?',
              en: 'Connecting to Glucose and sucrose: complete hydrolysis of (C₆H₁₀O₅)ₙ produces which sugar?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Chỉ tạo ra glucose (C₆H₁₂O₆)', en: 'Only glucose (C₆H₁₂O₆)' },
                feedback: {
                  vi: 'Kết nối chuẩn xác! (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose), cung cấp năng lượng trực tiếp cho cơ thể.',
                  en: 'Accurate connection! (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose), directly fueling cells.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Hỗn hợp gồm saccharose và glycerol', en: 'A mixture of sucrose and glycerol' },
                feedback: {
                  vi: 'Thuỷ phân tinh bột hoặc cellulose hoàn toàn chỉ cho sản phẩm là glucose.',
                  en: 'Complete hydrolysis of starch or cellulose yields only glucose.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Các phân tử amino acid mạch dài', en: 'Long-chain amino acid molecules' },
                feedback: {
                  vi: 'Amino acid là sản phẩm thuỷ phân protein, không phải tinh bột.',
                  en: 'Amino acids come from protein hydrolysis, not starch.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Hỗn hợp acid béo và xà phòng', en: 'A mixture of fatty acids and soap' },
                feedback: {
                  vi: 'Acid béo và xà phòng liên quan đến chất béo (lipid), không phải tinh bột.',
                  en: 'Fatty acids and soap relate to lipids, not starch.'
                }
              }
            ],
              explain: {"vi":"Kết nối chuẩn xác! (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose), cung cấp năng lượng trực tiếp cho cơ thể.","en":"Accurate connection! (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (glucose), directly fueling cells."}
          },
          {
            id: 'c9sp-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong cơ thể người, hemoglobin vận chuyển oxygen và các enzyme xúc tác phản ứng sinh hoá thuộc loại chất nào?',
              en: 'In the human body, oxygen-carrying hemoglobin and catalytic enzymes belong to which class?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Protein', en: 'Proteins' },
                feedback: {
                  vi: 'Đúng rồi! Protein đảm nhận nhiều vai trò thiết yếu: cấu trúc (cơ, da, tóc), xúc tác (enzyme), vận chuyển (hemoglobin), nội tiết tố.',
                  en: 'Right! Proteins play key roles: structure (muscle, skin), catalysis (enzymes), transport (hemoglobin), and hormones.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Cellulose', en: 'Cellulose' },
                feedback: {
                  vi: 'Cellulose tạo thành tế bào ở thực vật, không phải cấu tạo hemoglobin hay enzyme.',
                  en: 'Cellulose builds plant cell walls, not hemoglobin or enzymes.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Tinh bột', en: 'Starch' },
                feedback: {
                  vi: 'Tinh bột là chất dự trữ năng lượng ở thực vật.',
                  en: 'Starch is an energy-storage carbohydrate in plants.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Sáp lipid', en: 'Lipid wax' },
                feedback: {
                  vi: 'Sáp phủ bề mặt lá cây, quả giúp chống nước, không phải enzyme hay hemoglobin.',
                  en: 'Waxes coat plant surfaces for waterproofing, not catalysis or oxygen transport.'
                }
              }
            ],
              explain: {"vi":"Protein đảm nhận nhiều vai trò thiết yếu: cấu trúc (cơ, da, tóc), xúc tác (enzyme), vận chuyển (hemoglobin), nội tiết tố.","en":"Proteins play key roles: structure (muscle, skin), catalysis (enzymes), transport (hemoglobin), and hormones."}
          },
          {
            id: 'c9sp-p6',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Một mẫu tinh bột có n = 1 000 mắt xích C₆H₁₀O₅. Nếu thuỷ phân hoàn toàn 1 phân tử này thì cần bao nhiêu phân tử H₂O và thu được bao nhiêu phân tử glucose?',
              en: 'One starch molecule has n = 1 000 C₆H₁₀O₅ units. Complete hydrolysis uses how many H₂O molecules and yields how many glucose molecules?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: '1 000 phân tử H₂O và 1 000 phân tử glucose', en: '1 000 H₂O molecules and 1 000 glucose molecules' },
                feedback: {
                  vi: 'Tốt lắm! Theo phương trình (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, số phân tử nước và glucose đều bằng n = 1 000.',
                  en: 'Nice! From (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, both water and glucose counts equal n = 1 000.'
                }
              },
              {
                id: 'b',
                text: { vi: '500 phân tử H₂O và 2 000 phân tử glucose', en: '500 H₂O molecules and 2 000 glucose molecules' },
                feedback: {
                  vi: 'Mỗi mắt xích C₆H₁₀O₅ kết hợp 1 phân tử H₂O để tạo đúng 1 phân tử C₆H₁₂O₆.',
                  en: 'Each C₆H₁₀O₅ unit adds 1 H₂O to form exactly 1 C₆H₁₂O₆.'
                }
              },
              {
                id: 'c',
                text: { vi: '1 phân tử H₂O và 1 000 phân tử glucose', en: '1 H₂O molecule and 1 000 glucose molecules' },
                feedback: {
                  vi: 'Cần n phân tử nước cho n mắt xích, không phải chỉ 1 phân tử.',
                  en: 'You need n water molecules for n units, not just 1.'
                }
              },
              {
                id: 'd',
                text: { vi: '1 000 phân tử H₂O và 500 phân tử glucose', en: '1 000 H₂O molecules and 500 glucose molecules' },
                feedback: {
                  vi: 'Tỉ lệ mắt xích : glucose là 1 : 1 nên phải thu được 1 000 phân tử glucose.',
                  en: 'The unit-to-glucose ratio is 1 : 1, giving 1 000 glucose molecules.'
                }
              }
            ],
              explain: {"vi":"Tốt lắm! Theo phương trình (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, số phân tử nước và glucose đều bằng n = 1 000.","en":"Nice! From (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆, both water and glucose counts equal n = 1 000."}
          }
        ]
      },

      apply: {
        intro: {"vi":"Vận dụng tính chất của tinh bột, cellulose và protein vào chế biến thực phẩm, dinh dưỡng và nhận biết vật liệu sợi.","en":"Apply properties of starch, cellulose, and protein to cooking, nutrition, and fiber identification."},
        mission: {"vi":"Quan sát cách nấu canh cua, luộc trứng hoặc làm đậu phụ ở nhà để nhận ra hiện tượng đông tụ protein.","en":"Observe boiling eggs or making tofu at home to spot protein coagulation in action."},
        questions: [
          {
            id: 'c9sp-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Mẹ muốn phân biệt mảnh vải tơ tằm tự nhiên với mảnh vải tơ nylon tổng hợp. Cách thử nhanh nào đúng theo bài học?',
              en: 'How can you quickly distinguish natural silk fabric from synthetic nylon fabric?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Đốt sợi nhỏ: tơ tằm có mùi khét đặc trưng', en: 'Burn a tiny thread: silk smells like burnt hair; nylon does not' },
                feedback: {
                  vi: 'Áp dụng chuẩn xác! Tơ tằm bản chất là protein nên khi cháy có mùi khét đặc trưng giống mùi tóc cháy.',
                  en: 'Spot-on application! Silk is a protein, so burning gives a characteristic burnt-hair odor.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Nhỏ dung dịch iodine: tơ tằm hoá màu xanh tím đậm', en: 'Add iodine drops: silk turns deep blue-violet' },
                feedback: {
                  vi: 'Chỉ tinh bột mới hoá xanh tím với iodine; tơ tằm là protein nên không đổi xanh tím.',
                  en: 'Only starch turns blue-violet with iodine; silk is protein.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Ngâm nước lạnh: tơ tằm tan hoàn toàn trong nước', en: 'Soak in cold water: silk dissolves completely' },
                feedback: {
                  vi: 'Cả tơ tằm và tơ nylon đều không tan trong nước lạnh.',
                  en: 'Neither silk nor nylon dissolves in cold water.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Nhỏ dầu ăn lên: tơ tằm nổi bọt khí CO₂', en: 'Drop cooking oil on it: silk fizzes with CO₂' },
                feedback: {
                  vi: 'Dầu ăn không phản ứng sinh khí với tơ tằm hay tơ nylon.',
                  en: 'Cooking oil does not produce gas with silk or nylon.'
                }
              }
            ],
              explain: {"vi":"Áp dụng chuẩn xác! Tơ tằm bản chất là protein nên khi cháy có mùi khét đặc trưng giống mùi tóc cháy.","en":"Spot-on application! Silk is a protein, so burning gives a characteristic burnt-hair odor."}
          },
          {
            id: 'c9sp-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi nấu canh cua (thịt cua xay lọc lấy nước), vì sao đun nóng thì gạch cua đóng thành từng mảng nổi lên?',
              en: 'When cooking crab soup, why does heating cause solid curds to form and rise?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Protein trong nước cua bị đông tụ do nhiệt', en: 'Dissolved protein in crab broth coagulates when heated' },
                feedback: {
                  vi: 'Giải thích rất hay! Dưới tác dụng của nhiệt độ, protein trong thịt cua đông tụ tạo thành mảng rắn.',
                  en: 'Great explanation! Heat causes the proteins in crab broth to coagulate into solid curds.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Tinh bột trong vỏ cua kết tủa thành tinh thể trắng', en: 'Starch in crab shells crystallizes into white solids' },
                feedback: {
                  vi: 'Thịt cua giàu protein, không phải tinh bột.',
                  en: 'Crab meat is rich in protein, not starch.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Nước cua xảy ra phản ứng tráng bạc tạo lớp rắn', en: 'Crab broth undergoes a silver-mirror reaction' },
                feedback: {
                  vi: 'Không có muối bạc hay phản ứng tráng bạc khi nấu canh cua.',
                  en: 'No silver-mirror reaction occurs in cooking crab soup.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Cellulose trong thịt cua tan ra rồi đóng băng', en: 'Cellulose in crab meat dissolves and freezes' },
                feedback: {
                  vi: 'Động vật như cua không chứa cellulose và đun nóng không làm đóng băng.',
                  en: 'Animals like crabs do not contain cellulose, and heating does not freeze.'
                }
              }
            ],
              explain: {"vi":"Giải thích rất hay! Dưới tác dụng của nhiệt độ, protein trong thịt cua đông tụ tạo thành mảng rắn.","en":"Great explanation! Heat causes the proteins in crab broth to coagulate into solid curds."}
          },
          {
            id: 'c9sp-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'So sánh điểm giống và khác nhau cơ bản giữa tinh bột và cellulose (công thức, tính chất với iodine, vai trò ở cây xanh).',
              en: 'Compare key similarities and differences between starch and cellulose (formula, iodine test, role in plants).'
            },
            points: [
              { vi: 'Giống: đều là carbohydrate (C₆H₁₀O₅)ₙ, rắn trắng, thuỷ phân tạo glucose.', en: 'Same: both (C₆H₁₀O₅)ₙ carbohydrates, white solids, hydrolyze to glucose.' },
              { vi: 'Khác iodine: hồ tinh bột hoá xanh tím với iodine; cellulose không đổi màu.', en: 'Iodine: starch paste turns blue-violet; cellulose does not.' },
              { vi: 'Vai trò: tinh bột dự trữ năng lượng; cellulose tạo thành tế bào, bộ khung cây.', en: 'Role: starch stores energy; cellulose builds plant cell walls and frame.' }
            ],
            model: {
              vi: 'Tinh bột và cellulose đều có công thức dạng (C₆H₁₀O₅)ₙ, là chất rắn màu trắng và thuỷ phân hoàn toàn tạo glucose. Khác nhau: chỉ hồ tinh bột phản ứng với iodine cho màu xanh tím; ở cây xanh, tinh bột dự trữ năng lượng còn cellulose tạo bộ khung thực vật.',
              en: 'Starch and cellulose both have formula (C₆H₁₀O₅)ₙ, are white solids, and hydrolyze to glucose. However, only starch paste turns blue-violet with iodine; in plants, starch stores energy while cellulose builds structural walls.'
            },
            explain: {"vi":"Tinh bột và cellulose đều có công thức dạng (C₆H₁₀O₅)ₙ, là chất rắn màu trắng và thuỷ phân hoàn toàn tạo glucose. Khác nhau: chỉ hồ tinh bột phản ứng với iodine cho màu xanh tím; ở cây xanh, tinh bột dự trữ năng lượng còn cellulose tạo bộ khung thực vật.","en":"Starch and cellulose both have formula (C₆H₁₀O₅)ₙ, are white solids, and hydrolyze to glucose. However, only starch paste turns blue-violet with iodine; in plants, starch stores energy while cellulose builds structural walls."}
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'c9sp-r1',
            front: { vi: 'Công thức chung của tinh bột và cellulose?', en: 'General formula of starch and cellulose?' },
            back: { vi: '(C₆H₁₀O₅)ₙ (với n rất lớn, khác nhau giữa tinh bột và cellulose).', en: '(C₆H₁₀O₅)ₙ (with very large n, differing between starch and cellulose).' }
          },
          {
            id: 'c9sp-r2',
            front: { vi: 'Thuốc thử nhận biết hồ tinh bột?', en: 'Reagent to identify starch paste?' },
            back: { vi: 'Dung dịch iodine (I₂) → tạo hợp chất màu xanh tím đặc trưng.', en: 'Iodine solution (I₂) → forms a characteristic blue-violet color.' }
          },
          {
            id: 'c9sp-r3',
            front: { vi: 'Sản phẩm thuỷ phân tinh bột và cellulose?', en: 'Hydrolysis product of starch and cellulose?' },
            back: { vi: 'Đều tạo glucose: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (acid hoặc enzyme).', en: 'Both yield glucose: (C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆ (acid or enzyme).' }
          },
          {
            id: 'c9sp-r4',
            front: { vi: 'Cấu tạo phân tử của protein?', en: 'Molecular structure of proteins?' },
            back: { vi: 'Gồm nhiều đơn vị amino acid liên kết với nhau bằng liên kết peptide.', en: 'Many amino acid units joined together by peptide bonds.' }
          },
          {
            id: 'c9sp-r5',
            front: { vi: 'Tác nhân nào làm protein bị đông tụ?', en: 'What causes proteins to coagulate?' },
            back: { vi: 'Nhiệt độ, acid hoặc base (ví dụ luộc trứng, nhỏ HCl vào lòng trắng trứng).', en: 'Heat, acid, or base (e.g. boiling eggs or adding HCl to egg white).' }
          },
          {
            id: 'c9sp-r6',
            front: { vi: 'Cách phân biệt tơ tằm (protein) với tơ nylon?', en: 'How to tell silk (protein) from nylon?' },
            back: { vi: 'Đốt mẫu nhỏ: tơ tằm có mùi khét giống tóc cháy, còn tơ nylon không có mùi này.', en: 'Burn a small thread: silk smells like burnt hair; nylon does not.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tinh bột và cellulose', en: 'Starch and cellulose' }, url: 'https://www.youtube.com/watch?v=acs2E3z7QIU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Protein', en: 'Proteins' }, url: 'https://www.youtube.com/watch?v=oWFU377mZeY' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Thuỷ phân tinh bột', en: 'Hydrolysing starch' }, url: 'https://www.youtube.com/watch?v=qNTREHsJ_lM' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem thí nghiệm tinh bột với iodine (EN)', en: 'Starch iodine test experiment (EN)' }, url: 'https://www.youtube.com/results?search_query=starch%20iodine%20test%20blue%20black%20chemistry%20experiment' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích sự đông tụ protein (EN)', en: 'Protein coagulation explained (EN)' }, url: 'https://www.youtube.com/results?search_query=protein%20denaturation%20coagulation%20egg%20white%20heat%20acid' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
