(function (root) {
  'use strict';
  var KL = root.KL;
  var S = KL.svg;

  function tile(inner) {
    return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="190" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }

  var figHook = S.card(
    '<rect x="26" y="34" width="150" height="152" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    '<rect x="44" y="68" width="114" height="36" rx="8" fill="#f59e0b"/>' +
    '<rect x="44" y="106" width="114" height="58" rx="8" fill="#bae6fd"/>' +
    S.t(101, 56, 'Dầu nổi trên nước', 'Oil floats on water', { size: 19, weight: 700, fill: '#92400e' }) +
    '<rect x="224" y="34" width="150" height="152" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>' +
    '<rect x="242" y="84" width="114" height="80" rx="8" fill="#a7f3d0"/>' +
    S.t(299, 56, 'Đường tan đều', 'Sugar dissolves', { size: 19, weight: 700, fill: '#065f46' }) +
    S.t(299, 130, 'Glucose / Mía', 'Glucose / Cane', { size: 19, weight: 700, fill: '#047857' }),
    220
  );

  var figFatWater = tile(
    '<rect x="40" y="34" width="260" height="44" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(170, 62, 'Chất béo nhẹ hơn', 'Fat is lighter', { size: 22, weight: 700, fill: '#92400e' }) +
    '<rect x="40" y="94" width="260" height="62" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(170, 130, 'Nước (không tan)', 'Water (insoluble)', { size: 22, weight: 700, fill: '#0369a1' })
  );

  var figSoap = tile(
    '<rect x="16" y="48" width="128" height="88" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(80, 88, 'Chất béo', 'Fat', { size: 22, weight: 700, fill: '#92400e' }) +
    S.t(80, 122, '+ 3NaOH', '+ 3NaOH', { size: 22, fill: '#b45309' }) +
    S.arrow(148, 92, 192, 92, '#334155', 4) +
    '<rect x="196" y="48" width="128" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(260, 88, 'Xà phòng', 'Soap', { size: 22, weight: 700, fill: '#166534' }) +
    S.t(260, 122, '+ Glycerol', '+ Glycerol', { size: 22, fill: '#15803d' })
  );

  var figSilver = tile(
    '<rect x="28" y="34" width="90" height="122" rx="28" fill="#cbd5e1" stroke="#0f766e" stroke-width="3"/>' +
    '<rect x="38" y="54" width="14" height="82" rx="6" fill="#f8fafc"/>' +
    S.t(224, 72, 'Glucose', 'Glucose', { size: 24, weight: 700, fill: '#0f766e' }) +
    S.t(224, 132, 'Tráng lớp bạc', 'Silver mirror', { size: 22, weight: 700, fill: '#334155' })
  );

  var figHydro = tile(
    '<rect x="14" y="48" width="126" height="88" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    S.t(77, 94, 'Saccharose', 'Sucrose', { size: 22, weight: 700, fill: '#0369a1' }) +
    S.arrow(144, 92, 188, 92, '#334155', 4) +
    '<rect x="192" y="48" width="134" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    S.t(259, 86, 'Glucose', 'Glucose', { size: 22, weight: 700, fill: '#166534' }) +
    S.t(259, 124, '+ Fructose', '+ Fructose', { size: 22, fill: '#15803d' })
  );

  var figSummary = S.card(
    '<rect x="16" y="20" width="176" height="180" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(104, 52, 'Lipid & Chất béo', 'Lipids & Fats', { size: 19, weight: 700, fill: '#92400e' }) +
    S.t(104, 102, '(RCOO)₃C₃H₅', '(RCOO)₃C₃H₅', { size: 19, weight: 700, fill: '#b45309' }) +
    S.t(104, 152, 'Xà phòng hoá', 'Saponification', { size: 19, fill: '#334155' }) +
    '<rect x="208" y="20" width="176" height="180" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>' +
    S.t(296, 52, 'Đường Cₙ(H₂O)ₘ', 'Sugars Cₙ(H₂O)ₘ', { size: 19, weight: 700, fill: '#065f46' }) +
    S.t(296, 102, 'Glucose: tráng bạc', 'Glucose: silver', { size: 19, fill: '#047857' }) +
    S.t(296, 152, 'Saccharose: thuỷ phân', 'Sucrose: hydrolyzes', { size: 19, fill: '#334155' }),
    220
  );

  var figConnect = S.card(
    '<rect x="20" y="42" width="144" height="126" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2.5"/>' +
    S.t(92, 86, 'Acid béo', 'Fatty acid', { size: 20, weight: 700, fill: '#991b1b' }) +
    S.t(92, 134, 'R–COOH', 'R–COOH', { size: 20, fill: '#b91c1c' }) +
    S.arrow(170, 105, 224, 105, '#334155', 4) +
    '<rect x="230" y="42" width="150" height="126" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>' +
    S.t(305, 86, 'Triester béo', 'Fat triester', { size: 20, weight: 700, fill: '#92400e' }) +
    S.t(305, 134, '(RCOO)₃C₃H₅', '(RCOO)₃C₃H₅', { size: 19, fill: '#b45309' }),
    210
  );

  KL.registerLesson({
    id: 'c9-lipid-sugars',
    version: 1,
    minutes: 30,
    terms: [{"vi":"lipid","en":"lipid"},{"vi":"chất béo","en":"fat / oil"},{"vi":"phản ứng xà phòng hoá","en":"saponification"},{"vi":"glucose","en":"glucose"},{"vi":"saccharose","en":"saccharose (sucrose)"},{"vi":"phản ứng tráng bạc","en":"silver mirror reaction"}],
    summary: {
      vi: 'Vì sao dầu ăn nổi trên nước nhưng nấu với kiềm lại thành xà phòng, còn đường nho lại tráng được gương?',
      en: 'Why does oil float on water yet turn into soap with alkali, while grape sugar coats glass with silver?'
    },
    steps: {
      hook: {
        scenario: {"vi":"Dầu ăn, mỡ lợn, quả nho chín và cây mía đều rất quen thuộc trong bữa ăn hằng ngày nhưng thuộc các nhóm hợp chất hữu cơ khác nhau với tính chất riêng.","en":"Cooking oil, lard, ripe grapes, and sugarcane are everyday foods belonging to different organic groups with distinct properties."},
        prompt: {
          vi: 'Nhỏ dầu ăn vào cốc nước thì dầu nổi lên, còn bỏ đường mía vào khuấy lại tan hết. Nhận xét nào đúng?',
          en: 'Cooking oil floats on water while cane sugar dissolves completely. Which statement is right?'
        },
        figure: { svg: figHook, alt: { vi: 'So sánh dầu ăn nổi trên nước và đường tan trong nước', en: 'Comparing oil floating on water and sugar dissolving' } },
        options: [
          {
            id: 'a',
            text: { vi: 'Chất béo không tan trong nước, đường tan tốt', en: 'Fats do not dissolve in water; sugars dissolve well' },
            reveal: {
              vi: 'Chính xác! Chất béo nhẹ hơn và không tan trong nước, còn glucose và saccharose đều tan tốt trong nước.',
              en: 'Correct! Fats are lighter and insoluble in water, while glucose and sucrose dissolve readily.'
            }
          },
          {
            id: 'b',
            text: { vi: 'Chất béo và đường đều tan tốt trong nước lạnh', en: 'Both fats and sugars dissolve well in cold water' },
            reveal: {
              vi: 'Chưa đúng: dầu mỡ tách thành lớp nổi trên mặt nước vì chất béo không tan trong nước.',
              en: 'Not quite: oil forms a top layer because fats are insoluble in water.'
            }
          },
          {
            id: 'c',
            text: { vi: 'Dầu ăn nặng hơn nước nên chìm xuống đáy cốc', en: 'Cooking oil is denser than water and sinks' },
            reveal: {
              vi: 'Ngược lại! Chất béo nhẹ hơn nước nên luôn nổi thành váng ở trên mặt nước.',
              en: 'The opposite! Fats are less dense than water, so they float on top.'
            }
          }
        ]
      ,
        answer: 0,
        reveal: {"vi":"Chính xác! Chất béo nhẹ hơn và không tan trong nước, còn glucose và saccharose đều tan tốt trong nước.","en":"Correct! Fats are lighter and insoluble in water, while glucose and sucrose dissolve readily."}
      },

      explore: {
        intro: {
          vi: 'Chọn lần lượt glucose và saccharose cùng ba thuốc thử để xem phản ứng đặc trưng của từng loại đường.',
          en: 'Test glucose and sucrose with three reagents to compare their characteristic reactions.'
        },
        widget: 'c9-lipid-sugars/sugar-test',
        tasks: [
          {
            id: 'c9ls-t1',
            auto: true,
            text: {
              vi: 'Thử cả glucose và saccharose với dung dịch AgNO₃/NH₃ (t°).',
              en: 'Test both glucose and sucrose with AgNO₃/NH₃ (heat).'
            }
          },
          {
            id: 'c9ls-t2',
            auto: true,
            text: {
              vi: 'Thử thuỷ phân saccharose với nước có xúc tác acid.',
              en: 'Test sucrose hydrolysis in acidic water.'
            }
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Lipid, chất béo và phản ứng xà phòng hoá', en: 'Lipids, fats, and saponification' },
            items: [
              {
                svg: figFatWater,
                alt: { vi: 'Chất béo nhẹ hơn và không tan trong nước', en: 'Fat floats on water and does not dissolve' },
                text: {
                  vi: 'Lipid gồm chất béo và sáp; không tan trong nước nhưng tan trong xăng, dầu hoả.',
                  en: 'Lipids include fats and waxes; insoluble in water, soluble in organic solvents like petrol.'
                }
              },
              {
                svg: figSoap,
                alt: { vi: 'Phản ứng xà phòng hoá chất béo với NaOH', en: 'Saponification of fat with NaOH' },
                text: {
                  vi: 'Chất béo (RCOO)₃C₃H₅ đun với NaOH tạo xà phòng RCOONa và glycerol C₃H₅(OH)₃.',
                  en: 'Heating fat (RCOO)₃C₃H₅ with NaOH forms soap RCOONa and glycerol C₃H₅(OH)₃.'
                }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'c9ls-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Đun nóng chất béo (RCOO)₃C₃H₅ với dung dịch NaOH thu được cặp sản phẩm nào?',
                en: 'Heating fat (RCOO)₃C₃H₅ with NaOH solution yields which pair of products?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'Muối natri của acid béo và glycerol', en: 'Sodium salt of fatty acid and glycerol' },
                  feedback: {
                    vi: 'Đúng rồi! Phản ứng xà phòng hoá tạo 3RCOONa (xà phòng) và C₃H₅(OH)₃ (glycerol).',
                    en: 'Right! Saponification yields 3RCOONa (soap) and C₃H₅(OH)₃ (glycerol).'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Acid béo tự do và khí hydrogen', en: 'Free fatty acid and hydrogen gas' },
                  feedback: {
                    vi: 'Trong môi trường kiềm NaOH, sản phẩm là muối RCOONa và glycerol, không sinh khí H₂.',
                    en: 'In NaOH alkali, the salt RCOONa and glycerol form, with no H₂ gas.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Khí carbon dioxide và hơi nước', en: 'Carbon dioxide gas and water vapor' },
                  feedback: {
                    vi: 'CO₂ và H₂O là sản phẩm đốt cháy, không phải phản ứng xà phòng hoá với NaOH.',
                    en: 'CO₂ and H₂O come from combustion, not saponification with NaOH.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Đường glucose và ethylic alcohol', en: 'Glucose sugar and ethylic alcohol' },
                  feedback: {
                    vi: 'Glucose và ethylic alcohol thuộc nhóm carbohydrate và alcohol, không tạo từ chất béo.',
                    en: 'Glucose and ethanol are not produced by saponifying fats.'
                  }
                }
              ],
              explain: {"vi":"Phản ứng xà phòng hoá tạo 3RCOONa (xà phòng) và C₃H₅(OH)₃ (glycerol).","en":"Saponification yields 3RCOONa (soap) and C₃H₅(OH)₃ (glycerol)."}
            }
          },
          {
            type: 'chain',
            title: { vi: 'Glucose và saccharose khác nhau thế nào?', en: 'How do glucose and sucrose differ?' },
            items: [
              {
                svg: figSilver,
                alt: { vi: 'Phản ứng tráng bạc của glucose', en: 'Silver-mirror reaction of glucose' },
                text: {
                  vi: 'Glucose C₆H₁₂O₆ (nho chín, máu) tráng bạc với AgNO₃/NH₃ và lên men thành ethylic alcohol.',
                  en: 'Glucose C₆H₁₂O₆ (ripe grapes, blood) forms a silver mirror and ferments into ethanol.'
                }
              },
              {
                svg: figHydro,
                alt: { vi: 'Thuỷ phân saccharose thành glucose và fructose', en: 'Hydrolysis of sucrose into glucose and fructose' },
                text: {
                  vi: 'Saccharose C₁₂H₂₂O₁₁ (mía, củ cải đường) không tráng bạc nhưng thuỷ phân thành glucose và fructose.',
                  en: 'Sucrose C₁₂H₂₂O₁₁ (cane, beet) gives no silver mirror but hydrolyzes into glucose and fructose.'
                }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'An toàn: chỉ làm thí nghiệm tráng bạc ở phòng thí nghiệm cùng giáo viên. Ăn uống cân đối, ưu tiên dầu thực vật và cá, hạn chế đồ chiên rán và đồ ngọt.',
              en: 'Lab and health safety: do silver-mirror tests only at school with a teacher. In daily meals, prefer plant oils and omega-3 fish; limit fried foods and excess sugar to reduce obesity and diabetes risk.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c9ls-chk2',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Thuốc thử nào phân biệt được dung dịch glucose với dung dịch saccharose?',
                en: 'Which reagent distinguishes glucose solution from sucrose solution?'
              },
              options: [
                {
                  id: 'a',
                  correct: true,
                  text: { vi: 'AgNO₃ trong dung dịch NH₃, đun nóng', en: 'AgNO₃ in NH₃ solution, heated' },
                  feedback: {
                    vi: 'Chính xác! Glucose tạo lớp bạc sáng bám thành ống nghiệm, còn saccharose không phản ứng.',
                    en: 'Exactly! Glucose forms a bright silver mirror while sucrose does not react.'
                  }
                },
                {
                  id: 'b',
                  text: { vi: 'Nước cất ở nhiệt độ phòng', en: 'Distilled water at room temperature' },
                  feedback: {
                    vi: 'Cả glucose và saccharose đều tan tốt trong nước tạo dung dịch không màu giống nhau.',
                    en: 'Both glucose and sucrose dissolve well in water to form clear solutions.'
                  }
                },
                {
                  id: 'c',
                  text: { vi: 'Giấy quỳ tím khô', en: 'Dry litmus paper' },
                  feedback: {
                    vi: 'Cả hai dung dịch đường đều trung tính, không làm đổi màu quỳ tím.',
                    en: 'Both sugar solutions are neutral and do not change litmus color.'
                  }
                },
                {
                  id: 'd',
                  text: { vi: 'Dầu thực vật nguyên chất', en: 'Pure vegetable oil' },
                  feedback: {
                    vi: 'Cả hai dung dịch đường đều tách lớp với dầu ăn nên không phân biệt được.',
                    en: 'Both aqueous sugar solutions separate from oil identically.'
                  }
                }
              ],
              explain: {"vi":"Glucose tạo lớp bạc sáng bám thành ống nghiệm, còn saccharose không phản ứng.","en":"Glucose forms a bright silver mirror while sucrose does not react."}
            }
          }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: { vi: 'Sơ đồ tóm tắt lipid, chất béo, glucose và saccharose', en: 'Summary map of lipids, fats, glucose and sucrose' } },
        keyPoints: [
          {
            svg: figFatWater,
            alt: { vi: 'Chất béo không tan trong nước', en: 'Fat insoluble in water' },
            text: { vi: 'Lipid không tan trong nước, nhẹ hơn nước và dự trữ năng lượng.', en: 'Lipids are insoluble, float on water, and store energy.' }
          },
          {
            svg: figSoap,
            alt: { vi: 'Xà phòng hoá chất béo', en: 'Fat saponification' },
            text: { vi: 'Chất béo (RCOO)₃C₃H₅ đun với NaOH tạo xà phòng và glycerol.', en: 'Fat (RCOO)₃C₃H₅ with NaOH yields soap and glycerol.' }
          },
          {
            svg: figSilver,
            alt: { vi: 'Glucose tráng bạc', en: 'Glucose silver mirror' },
            text: { vi: 'Glucose C₆H₁₂O₆ tham gia phản ứng tráng bạc và lên men rượu.', en: 'Glucose C₆H₁₂O₆ gives a silver mirror and ferments.' }
          },
          {
            svg: figHydro,
            alt: { vi: 'Thuỷ phân saccharose', en: 'Sucrose hydrolysis' },
            text: { vi: 'Saccharose C₁₂H₂₂O₁₁ thuỷ phân tạo thành glucose và fructose.', en: 'Sucrose C₁₂H₂₂O₁₁ hydrolyzes into glucose and fructose.' }
          }
        ],
        links: [
          {
            lesson: 'c9-acetic-acid',
            note: {
              vi: 'Chất béo là triester của glycerol với các acid béo có nhóm –COOH tương tự acetic acid.',
              en: 'Fats are triesters of glycerol and fatty acids carrying the –COOH group like acetic acid.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'c9ls-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Công thức chung của hầu hết carbohydrate như glucose, saccharose là gì?',
              en: 'What is the general formula of most carbohydrates such as glucose and sucrose?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Cₙ(H₂O)ₘ', en: 'Cₙ(H₂O)ₘ' },
                feedback: {
                  vi: 'Chuẩn rồi! Ví dụ glucose là C₆(H₂O)₆ và saccharose là C₁₂(H₂O)₁₁.',
                  en: 'Spot on! For example, glucose is C₆(H₂O)₆ and sucrose is C₁₂(H₂O)₁₁.'
                }
              },
              {
                id: 'b',
                text: { vi: 'CₙH₂ₙ₊₂', en: 'CₙH₂ₙ₊₂' },
                feedback: {
                  vi: 'CₙH₂ₙ₊₂ là công thức chung của alkane, không chứa nguyên tố oxygen.',
                  en: 'CₙH₂ₙ₊₂ is the alkane formula and contains no oxygen.'
                }
              },
              {
                id: 'c',
                text: { vi: '(RCOO)₃C₃H₅', en: '(RCOO)₃C₃H₅' },
                feedback: {
                  vi: '(RCOO)₃C₃H₅ là công thức cấu tạo thu gọn của chất béo, thuộc nhóm lipid.',
                  en: '(RCOO)₃C₃H₅ is the formula of fats, which belong to lipids.'
                }
              },
              {
                id: 'd',
                text: { vi: 'CₙH₂ₙ', en: 'CₙH₂ₙ' },
                feedback: {
                  vi: 'CₙH₂ₙ là công thức chung của alkene, không phải carbohydrate.',
                  en: 'CₙH₂ₙ is the alkene formula, not a carbohydrate.'
                }
              }
            ],
              explain: {"vi":"Chuẩn rồi! Ví dụ glucose là C₆(H₂O)₆ và saccharose là C₁₂(H₂O)₁₁.","en":"For example, glucose is C₆(H₂O)₆ and sucrose is C₁₂(H₂O)₁₁."}
          },
          {
            id: 'c9ls-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Nam viết: "Mọi loại đường ngọt đều là glucose nên nước mía cũng tráng bạc trực tiếp được." Chỗ sai ở đâu?',
              en: 'Nam wrote: "Every sweet sugar is glucose, so cane juice gives a direct silver mirror." What is the error?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Nước mía chủ yếu là saccharose, không tráng bạc trực tiếp', en: 'Cane juice is mostly sucrose, which gives no direct silver mirror' },
                feedback: {
                  vi: 'Bắt lỗi rất chuẩn! Đường mía là saccharose (C₁₂H₂₂O₁₁), khác glucose và không có phản ứng tráng bạc.',
                  en: 'Great catch! Cane sugar is sucrose (C₁₂H₂₂O₁₁), which does not undergo the silver-mirror reaction.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Glucose không có vị ngọt nên không phải là đường', en: 'Glucose has no sweet taste so it is not a sugar' },
                feedback: {
                  vi: 'Glucose là tinh thể không màu, có vị ngọt và có nhiều trong quả nho chín.',
                  en: 'Glucose is a colorless sweet crystal abundant in ripe grapes.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Saccharose không tan trong nước nên không thử được', en: 'Sucrose is insoluble in water so it cannot be tested' },
                feedback: {
                  vi: 'Saccharose tan rất tốt trong nước, chỉ là không phản ứng với AgNO₃/NH₃.',
                  en: 'Sucrose dissolves very well in water; it simply does not react with AgNO₃/NH₃.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Cả glucose và saccharose đều không phải carbohydrate', en: 'Neither glucose nor sucrose is a carbohydrate' },
                feedback: {
                  vi: 'Cả hai đều là carbohydrate phổ biến trong tự nhiên.',
                  en: 'Both are common natural carbohydrates.'
                }
              }
            ],
              explain: {"vi":"Bắt lỗi rất chuẩn! Đường mía là saccharose (C₁₂H₂₂O₁₁), khác glucose và không có phản ứng tráng bạc.","en":"Cane sugar is sucrose (C₁₂H₂₂O₁₁), which does not undergo the silver-mirror reaction."}
          },
          {
            id: 'c9ls-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu thuỷ phân hoàn toàn dung dịch saccharose bằng acid, trung hoà rồi đun với AgNO₃/NH₃ thì có hiện tượng gì?',
              en: 'If sucrose solution is hydrolyzed with acid, neutralized, and heated with AgNO₃/NH₃, what happens?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Xuất hiện lớp bạc sáng vì đã sinh ra glucose', en: 'A bright silver layer forms because glucose was produced' },
                feedback: {
                  vi: 'Tuyệt vời! Thuỷ phân saccharose tạo ra glucose và fructose; glucose tạo lớp bạc sáng trên thành ống nghiệm.',
                  en: 'Well done! Hydrolysis yields glucose and fructose, and glucose forms the silver mirror.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Vẫn không phản ứng vì saccharose không đổi chất', en: 'Still no reaction because sucrose does not change' },
                feedback: {
                  vi: 'Khi có acid và đun nóng, saccharose đã bị thuỷ phân thành glucose và fructose.',
                  en: 'With acid and heat, sucrose has already hydrolyzed into glucose and fructose.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Tạo lớp váng dầu nổi lên trên mặt dung dịch', en: 'An oily fat layer floats to the top' },
                feedback: {
                  vi: 'Thuỷ phân saccharose tạo các đường tan trong nước, không tạo chất béo.',
                  en: 'Sucrose hydrolysis yields water-soluble sugars, not fats.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Tạo bánh xà phòng kết tủa trắng', en: 'A white soap precipitate forms' },
                feedback: {
                  vi: 'Xà phòng tạo từ chất béo tác dụng với kiềm, không phải từ đường.',
                  en: 'Soap forms from fats reacting with alkali, not from sugars.'
                }
              }
            ],
              explain: {"vi":"Thuỷ phân saccharose tạo ra glucose và fructose; glucose tạo lớp bạc sáng trên thành ống nghiệm.","en":"Hydrolysis yields glucose and fructose, and glucose forms the silver mirror."}
          },
          {
            id: 'c9ls-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Theo phương trình C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag, phản ứng hoàn toàn 0,5 mol glucose tạo bao nhiêu mol Ag?',
              en: 'From C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag, how many moles of Ag form from 0.5 mol glucose?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: '1,0 mol Ag', en: '1.0 mol Ag' },
                feedback: {
                  vi: 'Tính chuẩn xác! Tỉ lệ mol glucose : Ag là 1 : 2 nên 0,5 × 2 = 1,0 mol Ag.',
                  en: 'Calculated accurately! The mole ratio is 1 : 2, so 0.5 × 2 = 1.0 mol Ag.'
                }
              },
              {
                id: 'b',
                text: { vi: '0,5 mol Ag', en: '0.5 mol Ag' },
                feedback: {
                  vi: 'Bạn quên nhân hệ số 2 trước Ag trong phương trình rồi.',
                  en: 'You forgot to multiply by the coefficient 2 in front of Ag.'
                }
              },
              {
                id: 'c',
                text: { vi: '0,25 mol Ag', en: '0.25 mol Ag' },
                feedback: {
                  vi: 'Cần nhân 2 chứ không chia 2 vì 1 mol glucose sinh ra 2 mol Ag.',
                  en: 'Multiply by 2 instead of dividing: 1 mol glucose gives 2 mol Ag.'
                }
              },
              {
                id: 'd',
                text: { vi: '2,0 mol Ag', en: '2.0 mol Ag' },
                feedback: {
                  vi: '2,0 mol Ag là lượng tạo ra từ 1 mol glucose, còn đề cho 0,5 mol.',
                  en: '2.0 mol Ag comes from 1 mol glucose, whereas the problem gives 0.5 mol.'
                }
              }
            ],
              explain: {"vi":"Tính chuẩn xác! Tỉ lệ mol glucose : Ag là 1 : 2 nên 0,5 × 2 = 1,0 mol Ag.","en":"Calculated accurately! The mole ratio is 1 : 2, so 0.5 × 2 = 1.0 mol Ag."}
          },
          {
            id: 'c9ls-p5',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Liên hệ nhóm –COOH của acid béo với triester chất béo', en: 'Connecting fatty acid –COOH to fat triester' } },
            prompt: {
              vi: 'Từ bài Acetic acid (nhóm –COOH tạo ester), chất béo được xem là loại hợp chất nào?',
              en: 'Connecting to Acetic acid (–COOH forming esters), what kind of compound is a fat?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Triester của glycerol và các acid béo', en: 'Triester of glycerol and fatty acids' },
                feedback: {
                  vi: 'Kết nối rất hay! Mỗi phân tử chất béo có 3 nhóm ester –COO– gắn vào gốc C₃H₅ của glycerol.',
                  en: 'Great connection! Each fat molecule has three –COO– ester groups on the glycerol backbone.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Alkane mạch thẳng chỉ có liên kết đơn C–H', en: 'Straight-chain alkane with only C–H bonds' },
                feedback: {
                  vi: 'Chất béo có nguyên tố oxygen và 3 nhóm ester –COO–, không phải alkane.',
                  en: 'Fats contain oxygen and three –COO– groups, not just C and H.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Muối vô cơ tan mạnh trong nước lạnh', en: 'Inorganic salt highly soluble in cold water' },
                feedback: {
                  vi: 'Chất béo là hợp chất hữu cơ không tan trong nước.',
                  en: 'Fats are organic compounds insoluble in water.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Alcohol đơn chức có một nhóm –OH', en: 'Monohydric alcohol with one –OH group' },
                feedback: {
                  vi: 'Glycerol có 3 nhóm –OH, còn chất béo là triester tạo từ glycerol và acid béo.',
                  en: 'Glycerol has three –OH groups, and fat is its triester with fatty acids.'
                }
              }
            ],
              explain: {"vi":"Kết nối rất hay! Mỗi phân tử chất béo có 3 nhóm ester –COO– gắn vào gốc C₃H₅ của glycerol.","en":"Great connection! Each fat molecule has three –COO– ester groups on the glycerol backbone."}
          },
          {
            id: 'c9ls-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Lên men dung dịch glucose nhờ enzyme thích hợp tạo thành chất hữu cơ chính nào?',
              en: 'Fermenting glucose solution with a suitable enzyme yields which main organic product?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Ethylic alcohol (và khí CO₂)', en: 'Ethylic alcohol (and CO₂ gas)' },
                feedback: {
                  vi: 'Đúng rồi! C₆H₁₂O₆ lên men nhờ enzyme tạo 2C₂H₅OH và 2CO₂.',
                  en: 'Right! Enzymatic fermentation of C₆H₁₂O₆ produces 2C₂H₅OH and 2CO₂.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Glycerol và muối của acid béo', en: 'Glycerol and fatty acid salts' },
                feedback: {
                  vi: 'Đó là sản phẩm xà phòng hoá chất béo, không phải lên men glucose.',
                  en: 'Those are saponification products of fats, not glucose fermentation.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Khí ethylene và nước', en: 'Ethylene gas and water' },
                feedback: {
                  vi: 'Lên men rượu tạo ethylic alcohol và CO₂, không tạo khí ethylene.',
                  en: 'Alcoholic fermentation yields ethanol and CO₂, not ethylene.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Bạc kim loại bám thành bình', en: 'Metallic silver coating the flask' },
                feedback: {
                  vi: 'Bạc kim loại chỉ sinh ra khi đun glucose với AgNO₃/NH₃.',
                  en: 'Metallic silver only forms in the AgNO₃/NH₃ silver-mirror test.'
                }
              }
            ],
              explain: {"vi":"C₆H₁₂O₆ lên men nhờ enzyme tạo 2C₂H₅OH và 2CO₂.","en":"Enzymatic fermentation of C₆H₁₂O₆ produces 2C₂H₅OH and 2CO₂."}
          }
        ]
      },

      apply: {
        intro: {"vi":"Vận dụng kiến thức về chất béo, glucose và saccharose vào dinh dưỡng, chế biến và nhận biết thực phẩm hằng ngày.","en":"Apply your knowledge of fats, glucose, and saccharose to daily nutrition, cooking, and food testing."},
        mission: {"vi":"Đọc bảng thành phần dinh dưỡng trên 2 nhãn thực phẩm ở nhà để xem hàm lượng chất béo (lipid) và đường (carbohydrate).","en":"Read the nutrition facts on 2 packaged foods at home to compare their fat (lipid) and sugar (carbohydrate) contents."},
        questions: [
          {
            id: 'c9ls-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Áo dính vết dầu ăn, giặt bằng nước lã không sạch vì sao, và nên dùng cách nào an toàn hơn?',
              en: 'Why does plain water fail to remove cooking oil from a shirt, and what works better?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Dầu không tan trong nước; dùng xà phòng để cuốn vết dầu', en: 'Oil is insoluble in water; use soap to wash it away' },
                feedback: {
                  vi: 'Vận dụng thực tế rất tốt! Chất béo không tan trong nước nhưng xà phòng giúp tách và rửa trôi vết dầu mỡ.',
                  en: 'Great practical reasoning! Fats do not dissolve in water, while soap helps lift and rinse them away.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Dầu tan chậm trong nước; chỉ cần ngâm nước lạnh thật lâu', en: 'Oil dissolves slowly; just soak longer in cold water' },
                feedback: {
                  vi: 'Chất béo không tan trong nước dù ngâm lâu đến đâu.',
                  en: 'Fats do not dissolve in water no matter how long you soak them.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Đổ nước đường saccharose lên để hoà tan hết vết dầu', en: 'Pour sucrose solution to dissolve the oil stain' },
                feedback: {
                  vi: 'Nước đường không hoà tan chất béo mà còn làm áo dính thêm đường.',
                  en: 'Sugar water cannot dissolve fat and only makes the fabric sticky.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Đun áo trực tiếp trong dung dịch NaOH đặc tại nhà', en: 'Boil the shirt directly in concentrated NaOH at home' },
                feedback: {
                  vi: 'NaOH đặc ăn mòn da và làm hỏng vải, tuyệt đối không dùng giặt áo ở nhà.',
                  en: 'Concentrated NaOH is caustic and damages skin and fabric.'
                }
              }
            ],
              explain: {"vi":"Vận dụng thực tế rất tốt! Chất béo không tan trong nước nhưng xà phòng giúp tách và rửa trôi vết dầu mỡ.","en":"Great practical reasoning! Fats do not dissolve in water, while soap helps lift and rinse them away."}
          },
          {
            id: 'c9ls-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Để hạn chế nguy cơ béo phì và bệnh tim mạch, lựa chọn bữa ăn hằng ngày nào hợp lí nhất?',
              en: 'To lower obesity and heart-disease risk, which daily meal choice is healthiest?'
            },
            options: [
              {
                id: 'a',
                correct: true,
                text: { vi: 'Ưu tiên dầu thực vật, cá giàu omega-3; giảm đồ chiên và nước ngọt', en: 'Favor plant oils and omega-3 fish; cut fried foods and sugary drinks' },
                feedback: {
                  vi: 'Lựa chọn lành mạnh! Giảm mỡ động vật, đồ chiên nhiệt độ cao và đường thừa giúp giữ cân nặng hợp lí.',
                  en: 'Healthy choice! Limiting animal fats, deep-fried foods, and excess sugar protects health.'
                }
              },
              {
                id: 'b',
                text: { vi: 'Loại bỏ hoàn toàn mọi chất béo và không ăn bất kì hạt hay cá nào', en: 'Cut out all fats completely and avoid all nuts and fish' },
                feedback: {
                  vi: 'Cơ thể vẫn cần lượng chất béo phù hợp để cấu tạo tế bào và cung cấp năng lượng.',
                  en: 'The body still needs appropriate fats for cell membranes and energy.'
                }
              },
              {
                id: 'c',
                text: { vi: 'Thay dầu thực vật bằng mỡ động vật và bơ nhân tạo mỗi bữa', en: 'Replace plant oil with animal lard and margarine at every meal' },
                feedback: {
                  vi: 'SGK khuyên hạn chế mỡ động vật và bơ nhân tạo để tránh tích tụ mỡ quá mức.',
                  en: 'The textbook advises limiting animal lard and artificial margarine.'
                }
              },
              {
                id: 'd',
                text: { vi: 'Uống thật nhiều nước ngọt có đường saccharose thay cho nước lọc', en: 'Drink lots of sugary soda instead of plain water' },
                feedback: {
                  vi: 'Tiêu thụ quá nhiều saccharose lâu dài làm tăng nguy cơ béo phì và tiểu đường.',
                  en: 'Long-term excess sucrose raises the risk of obesity and diabetes.'
                }
              }
            ],
              explain: {"vi":"Lựa chọn lành mạnh! Giảm mỡ động vật, đồ chiên nhiệt độ cao và đường thừa giúp giữ cân nặng hợp lí.","en":"Healthy choice! Limiting animal fats, deep-fried foods, and excess sugar protects health."}
          },
          {
            id: 'c9ls-a3',
            type: 'open',
            kind: 'explain',
            prompt: {
              vi: 'Có hai lọ mất nhãn đựng dung dịch glucose và dung dịch saccharose. Hãy nêu cách phân biệt hai lọ này và viết phương trình minh hoạ.',
              en: 'Two unlabeled bottles hold glucose and sucrose solutions. Explain how to distinguish them and give the equation.'
            },
            points: [
              { vi: 'Lấy mẫu thử, thêm AgNO₃ trong dung dịch NH₃ rồi đun nóng nhẹ.', en: 'Take samples, add AgNO₃ in NH₃ solution, and warm gently.' },
              { vi: 'Mẫu tạo lớp bạc sáng bám thành ống nghiệm là glucose; mẫu còn lại là saccharose.', en: 'The sample forming a silver mirror is glucose; the other is sucrose.' },
              { vi: 'Phương trình: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓ (dd NH₃, t°).', en: 'Equation: C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓ (NH₃, heat).' }
            ],
            model: {
              vi: 'Lấy mẫu thử hai dung dịch vào hai ống nghiệm, thêm dung dịch AgNO₃ trong NH₃ rồi đun nóng nhẹ trong cốc nước nóng. Ống xuất hiện lớp bạc sáng bóng là glucose (C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓); ống không có hiện tượng là saccharose.',
              en: 'Place samples in two tubes, add AgNO₃ in NH₃, and warm gently in hot water. The tube forming a shiny silver mirror is glucose (C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓); the one with no mirror is sucrose.'
            },
            explain: {"vi":"Lấy mẫu thử hai dung dịch vào hai ống nghiệm, thêm dung dịch AgNO₃ trong NH₃ rồi đun nóng nhẹ trong cốc nước nóng. Ống xuất hiện lớp bạc sáng bóng là glucose (C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓); ống không có hiện tượng là saccharose.","en":"Place samples in two tubes, add AgNO₃ in NH₃, and warm gently in hot water. The tube forming a shiny silver mirror is glucose (C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag↓); the one with no mirror is sucrose."}
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'c9ls-r1',
            front: { vi: 'Đặc điểm tính tan của lipid?', en: 'Solubility of lipids?' },
            back: { vi: 'Không tan trong nước, tan trong một số dung môi hữu cơ như xăng, dầu hoả.', en: 'Insoluble in water; soluble in organic solvents like petrol and kerosene.' }
          },
          {
            id: 'c9ls-r2',
            front: { vi: 'Công thức chung của chất béo?', en: 'General formula of fats?' },
            back: { vi: '(RCOO)₃C₃H₅ — triester của glycerol và các acid béo.', en: '(RCOO)₃C₃H₅ — triester of glycerol and fatty acids.' }
          },
          {
            id: 'c9ls-r3',
            front: { vi: 'Phản ứng xà phòng hoá chất béo?', en: 'Saponification of fats?' },
            back: { vi: '(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa (xà phòng) + C₃H₅(OH)₃ (glycerol).', en: '(RCOO)₃C₃H₅ + 3NaOH —heat→ 3RCOONa (soap) + C₃H₅(OH)₃ (glycerol).' }
          },
          {
            id: 'c9ls-r4',
            front: { vi: 'Công thức và phản ứng đặc trưng của glucose?', en: 'Formula and key reactions of glucose?' },
            back: { vi: 'C₆H₁₂O₆; tham gia phản ứng tráng bạc (AgNO₃/NH₃, t°) và lên men rượu tạo C₂H₅OH.', en: 'C₆H₁₂O₆; gives silver mirror (AgNO₃/NH₃, heat) and ferments to C₂H₅OH.' }
          },
          {
            id: 'c9ls-r5',
            front: { vi: 'Công thức và phản ứng đặc trưng của saccharose?', en: 'Formula and key reaction of sucrose?' },
            back: { vi: 'C₁₂H₂₂O₁₁; không tráng bạc nhưng thuỷ phân (acid/enzyme) tạo glucose và fructose.', en: 'C₁₂H₂₂O₁₁; no silver mirror, hydrolyzes (acid/enzyme) into glucose and fructose.' }
          },
          {
            id: 'c9ls-r6',
            front: { vi: 'Cách ăn chất béo và đường hợp lí?', en: 'How to consume fats and sugars wisely?' },
            back: { vi: 'Ưu tiên dầu thực vật, cá giàu omega-3; hạn chế mỡ động vật, đồ chiên và đường thừa.', en: 'Prefer plant oils and omega-3 fish; limit animal fats, fried foods, and excess sugar.' }
          }
        ]
      }
    },
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Lipid', en: 'Lipids' }, url: 'https://www.youtube.com/watch?v=wEOxXIvjtOc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Glucose và saccharose', en: 'Glucose and sucrose' }, url: 'https://www.youtube.com/watch?v=SE-NunBYxhA' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất béo', en: 'Fats' }, url: 'https://www.youtube.com/watch?v=X5WA6JemJ08' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem giải thích xà phòng hoá (EN)', en: 'Saponification explained (EN)' }, url: 'https://www.youtube.com/results?search_query=saponification%20reaction%20fat%20soap%20glycerol%20chemistry%20explained' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: { vi: 'Xem thí nghiệm tráng bạc phân biệt đường (EN)', en: 'Silver mirror test glucose vs sucrose (EN)' }, url: 'https://www.youtube.com/results?search_query=Tollens%20test%20silver%20mirror%20glucose%20vs%20sucrose%20chemistry' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
