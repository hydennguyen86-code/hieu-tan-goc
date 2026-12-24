/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 5 (Định luật bảo toàn khối lượng và phương trình hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* Two beakers on one digital scale (the scale leaves out the beakers and the water, as the hook says) */
  function beaker(cx, precipitate, empty) {
    return (empty ? '' : '<path d="M' + (cx - 29) + ',84 L' + (cx - 27) + ',120 H' + (cx + 27) + ' L' + (cx + 29) + ',84 Z" fill="#e0f2fe"/>') +
      (precipitate ? '<path class="precipitate" d="M' + (cx - 27) + ',120 L' + (cx - 28) + ',106 Q' + cx + ',98 ' + (cx + 28) + ',106 L' + (cx + 27) + ',120 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' : '') +
      '<path d="M' + (cx - 32) + ',58 L' + (cx - 27) + ',120 H' + (cx + 27) + ' L' + (cx + 32) + ',58" fill="none" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function scale(cx, reading) {
    return '<rect x="' + (cx - 78) + '" y="122" width="156" height="7" rx="3" fill="#94a3b8"/>' +
      '<rect x="' + (cx - 70) + '" y="129" width="140" height="66" rx="8" fill="#1e293b"/>' +
      '<rect x="' + (cx - 60) + '" y="134" width="120" height="56" rx="6" fill="#ecfdf5"/>' + reading;
  }
  function chem(x, y, s, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + fill + '" font-size="21" font-weight="800">' + s + '</text>'; }
  function grams(cx) { return T(cx, 157, '35,0 g', '35.0 g', { size: 23, weight: 800, fill: '#166534' }); }
  function beforeAfter(readingAfter) {
    return card(
      chem(60, 44, 'BaCl₂', '#0369a1') + chem(142, 44, 'Na₂SO₄', '#0369a1') + beaker(62) + beaker(138) + scale(100, grams(100)) +
      T(100, 224, 'Trước khi trộn', 'Before mixing', { size: 23, weight: 700, fill: '#0369a1' }) +
      '<path d="M186,92 H212 M202,84 L212,92 L202,100" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
      chem(300, 44, 'BaSO₄↓ + 2NaCl', '#15803d') + beaker(262, true) + beaker(338, false, true) + scale(300, readingAfter) +
      T(300, 224, 'Sau khi trộn', 'After mixing', { size: 23, weight: 700, fill: '#15803d' }),
      262
    );
  }

  /* 1. Hook figure: Closed reaction before and after on digital scales (exact SGK p.25 masses: 20.8 + 14.2 = 35.0 g); the reading after shows ? g so the question is not spoiled */
  var picHook = beforeAfter('<text x="300" y="170" text-anchor="middle" fill="#b45309" font-size="25" font-weight="800">? g</text>');

  /* 1b. Solved scale figure for summary key point */
  var picHookSolved = beforeAfter(grams(300));

  /* 2. Why chain 1: Countable atom diagram 2H2 + O2 -> 2H2O (consistent H white/slate, O red, bent H2O; no answer text printed) */
  function atomH(x, y) { return '<circle class="atom-H" cx="' + x + '" cy="' + y + '" r="10" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>'; }
  function atomO(x, y) { return '<circle class="atom-O" cx="' + x + '" cy="' + y + '" r="14" fill="#fecaca" stroke="#dc2626" stroke-width="2.2"/>'; }
  function h2o(x, y) { return atomH(x - 18, y + 14) + atomH(x + 18, y + 14) + atomO(x, y); }   // bent: about 104 degrees between the two H
  var picAtoms = card(
    /* Left side: 2 H2 (4 H balls) + 1 O2 (2 O balls) */
    atomH(46, 54) + atomH(66, 54) + atomH(46, 98) + atomH(66, 98) +
    '<text x="98" y="84" text-anchor="middle" fill="#334155" font-size="24" font-weight="800">+</text>' +
    atomO(130, 76) + atomO(158, 76) +
    /* Arrow */
    '<path d="M186,76 H222 M212,68 L222,76 L212,84" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>' +
    /* Right side: 2 bent H2O (2 O balls + 4 H balls) */
    h2o(272, 46) + h2o(340, 88) +
    T(102, 150, 'Trước: 2H₂ + O₂', 'Before: 2H₂ + O₂', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    T(304, 150, 'Sau: 2H₂O', 'After: 2H₂O', { size: 23, weight: 700, fill: '#15803d' }),
    188
  );

  /* 3. Why chain 2: 3 steps to balance 4Al + 3O2 -> 2Al2O3 (exact SGK p.26) */
  var picSteps = card(
    '<rect x="10" y="10" width="380" height="66" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
    T(200, 37, '1. Sơ đồ: Al + O₂ ⇢ Al₂O₃', '1. Skeleton: Al + O₂ ⇢ Al₂O₃', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="10" y="86" width="380" height="66" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 113, '2. Cân bằng hệ số O rồi Al', '2. Balance O, then Al', { size: 23, weight: 700, fill: '#c2410c' }) +
    '<rect x="10" y="162" width="380" height="66" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    T(200, 189, '3. PTHH: 4Al + 3O₂ → 2Al₂O₃', '3. Equation: 4Al + 3O₂ → 2Al₂O₃', { size: 23, weight: 800, fill: '#15803d' }),
    238
  );

  /* 4. Summary map: Atom conservation -> Mass conservation -> Chemical equation */
  var picSummary = card(
    '<rect x="10" y="10" width="380" height="68" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 38, 'Số nguyên tử giữ nguyên', 'Atom counts stay unchanged', { size: 23, weight: 800, fill: '#0369a1' }) +
    '<rect x="10" y="90" width="184" height="124" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(102, 120, 'Khối lượng', 'Mass', { size: 23, weight: 700, fill: '#15803d' }) +
    T(102, 176, 'trước = sau', 'before = after', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="90" width="184" height="124" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(298, 120, 'Tỉ lệ hệ số', 'Coefficients', { size: 23, weight: 700, fill: '#c2410c' }) +
    T(298, 176, '= tỉ lệ mol', '= mole ratio', { size: 23, weight: 700, fill: '#334155' }),
    224
  );

  /* 5. Connect figure linking c8-reactions (bonds rearrange) to c8-conservation (mass & equation balance) */
  var picConnect = card(
    '<rect x="10" y="12" width="380" height="116" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 40, 'Phản ứng: đổi liên kết', 'Reactions: bonds change', { size: 23, weight: 800, fill: '#1d4ed8' }) +
    T(200, 94, 'Nguyên tử không mất đi', 'No atoms are lost', { size: 23, weight: 700, fill: '#334155' }) +
    '<path d="M200 132 V158 M193 149 L200 158 L207 149" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="10" y="162" width="380" height="116" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 190, 'Bảo toàn khối lượng & PTHH', 'Mass conservation & equations', { size: 23, weight: 800, fill: '#15803d' }) +
    T(200, 244, 'Hai vế đủ nguyên tử như nhau', 'Same atoms on both sides', { size: 23, weight: 700, fill: '#166534' }),
    290
  );

  root.KL.registerLesson({
    id: 'c8-conservation',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Đốt cháy một thanh củi thấy đống tro nhẹ hẫng — vậy khối lượng biến đi đâu, và cân bằng phương trình hoá học thế nào?',
      en: 'Burning a log leaves light ash behind—where did the rest of the mass go, and how do we balance chemical equations?'
    },
    terms: [
      { vi: 'định luật bảo toàn khối lượng', en: 'law of conservation of mass' },
      { vi: 'phương trình hoá học', en: 'chemical equation' },
      { vi: 'hệ số cân bằng', en: 'stoichiometric coefficient' },
      { vi: 'tỉ lệ số mol', en: 'mole ratio' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'thầy Hiếu', verified: '2026-12-17', title: { vi: 'Bảo toàn khối lượng và lập phương trình', en: 'Conservation of mass and balancing equations' }, url: 'https://www.youtube.com/watch?v=WqGEhXDICLU' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Định luật bảo toàn khối lượng', en: 'The law of conservation of mass' }, url: 'https://www.youtube.com/watch?v=L5gKdkNbI8g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng phương trình hoá học', en: 'Lesson on chemical equations' }, url: 'https://www.youtube.com/watch?v=jS1dbB3oYmA' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Định luật bảo toàn khối lượng trong phản ứng hoá học', en: 'Law of conservation of mass chemistry' },
        url: 'https://www.youtube.com/results?search_query=law+of+conservation+of+mass+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Hướng dẫn cân bằng phương trình hoá học cơ bản', en: 'How to balance chemical equations step by step' },
        url: 'https://www.youtube.com/results?search_query=how+to+balance+chemical+equations+step+by+step+beginner'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Thầy cô đặt lên cân hai cốc dung dịch: barium chloride (20,8 g chất tan) và sodium sulfate (14,2 g chất tan). Cân đã trừ khối lượng cốc và nước nên chỉ 35,0 g. Trộn hai cốc, kết tủa trắng barium sulfate xuất hiện.',
          en: 'A teacher puts two beakers of solution on a scale: barium chloride (20.8 g of solute) and sodium sulfate (14.2 g of solute). The scale has been set to leave out the beakers and water, so it reads 35.0 g. When the two are mixed, white barium sulfate appears.'
        },
        prompt: {
          vi: 'Hai cốc vẫn ở trên cân. Sau khi trộn, số trên cân thay đổi thế nào?',
          en: 'Both beakers stay on the scale. After mixing, how does the reading change?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Trước khi trộn, cân có hai cốc dung dịch và chỉ 35,0 g. Sau khi trộn, một cốc có kết tủa trắng, cốc kia rỗng, số trên cân là dấu hỏi.',
            en: 'Before mixing, the scale holds two beakers of solution and reads 35.0 g. After mixing, one beaker has a white solid, the other is empty, and the reading is a question mark.'
          }
        },
        options: [
          { text: { vi: 'Giữ nguyên', en: 'Same reading' } },
          { text: { vi: 'Tăng lên', en: 'Higher reading' } },
          { text: { vi: 'Giảm đi', en: 'Lower reading' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Định luật bảo toàn khối lượng: tổng khối lượng sản phẩm luôn bằng tổng khối lượng các chất tham gia (20,8 + 14,2 = 23,3 + 11,7 = 35,0 g).',
          en: 'Law of conservation of mass: total product mass always equals total reactant mass (20.8 + 14.2 = 23.3 + 11.7 = 35.0 g).'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn lần lượt ba phản ứng rồi bấm nút + / − để chỉnh hệ số trước mỗi công thức sao cho số nguyên tử từng nguyên tố ở hai vế bằng nhau.',
          en: 'Pick each of the three reactions and tap + / − to adjust coefficients until every element has equal atom counts on both sides.'
        },
        widget: 'c8-conservation/balance-eq',
        tasks: [
          { id: 't-h2o', text: { vi: 'Cân bằng xong phương trình H₂ + O₂ → H₂O.', en: 'Balance the equation H₂ + O₂ → H₂O.' }, auto: true },
          { id: 't-al2o3', text: { vi: 'Cân bằng xong phương trình Al + O₂ → Al₂O₃.', en: 'Balance the equation Al + O₂ → Al₂O₃.' }, auto: true },
          { id: 't-fe3o4', text: { vi: 'Cân bằng xong phương trình Fe + O₂ → Fe₃O₄.', en: 'Balance the equation Fe + O₂ → Fe₃O₄.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Đếm quả cầu từng màu ở hai vế: bằng nhau. Nguyên tử không mất, không thêm nên tổng khối lượng không đổi.', en: 'Count the balls of each colour on both sides: they match. No atoms are lost or added, so the total mass stays the same.' },
                alt: { vi: 'Mô hình hạt trước và sau phản ứng tạo nước cho thấy từng loại nguyên tử có số hạt bằng nhau ở hai vế.', en: 'Particle model before and after forming water showing equal counts of each atom type on both sides.' },
                svg: picAtoms
              },
              {
                text: { vi: 'Lập PTHH gồm 3 bước: viết sơ đồ, cân bằng hệ số, viết mũi tên liền.', en: 'Build an equation in 3 steps: write skeleton, balance coefficients, draw a solid arrow.' },
                alt: { vi: 'Ba bước cân bằng 4Al + 3O2 -> 2Al2O3 từ sơ đồ phản ứng đến phương trình hoá học.', en: 'Three steps balancing 4Al + 3O2 -> 2Al2O3 from skeleton to balanced equation.' },
                svg: picSteps
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Barium chloride độc, vôi sống (CaO) ăn da: chỉ thầy cô được làm, con chỉ quan sát. Không tự trộn hoá chất hay đốt thử ở nhà.',
              en: '**Safety:** Barium chloride is toxic and quicklime (CaO) burns skin: only the teacher handles them, you only watch. Never mix chemicals or try burning things at home.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"4Al + 3O₂ → 2Al₂O₃ nghĩa là 4 g Al phản ứng 3 g O₂."** Sai! Hệ số là tỉ lệ số hạt và số mol (4 : 3 : 2), không phải tỉ lệ gam.',
              en: '**"Coefficients in 4Al + 3O₂ → 2Al₂O₃ mean 4 g Al reacts with 3 g O₂."** Wrong. Coefficients give the ratio of particles and moles (4 : 3 : 2), not the ratio of masses!'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8cv-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Trong bình kín, 6 g chất A đang phản ứng với 4 g chất B; mỗi chất mới phản ứng được một nửa. Các chất trong bình lúc này nặng tổng cộng bao nhiêu?',
                en: 'In a sealed flask, 6 g of A is reacting with 4 g of B; half of each has reacted so far. What is the total mass of substances in the flask now?'
              },
              explain: {
                vi: 'Nguyên tử không mất, không thêm, dù phản ứng xong hay chưa. Bình kín thì không chất nào vào hay ra, nên vẫn là 6 + 4 = 10 g.',
                en: 'Atoms are neither lost nor added, whether the reaction has finished or not. In a sealed flask nothing goes in or out, so it is still 6 + 4 = 10 g.'
              },
              options: [
                {
                  text: { vi: '10 g', en: '10 g' },
                  feedback: { vi: 'Lúc nào trong bình cũng đủ các nguyên tử ban đầu, nên tổng khối lượng vẫn là 10 g.', en: 'All the starting atoms are in the flask at every moment, so the total is still 10 g.' },
                  correct: true
                },
                {
                  text: { vi: '5 g', en: '5 g' },
                  feedback: { vi: 'Nửa đã phản ứng không mất đi mà thành sản phẩm, vẫn nằm trong bình.', en: 'The half that reacted is not gone. It became products, still in the flask.' }
                },
                {
                  text: { vi: '15 g', en: '15 g' },
                  feedback: { vi: 'Sản phẩm làm từ chính các chất ban đầu, không phải phần cộng thêm.', en: 'The products are made from the starting substances. They are not extra.' }
                }
              ]
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: {
            vi: 'Sơ đồ từ bảo toàn nguyên tử suy ra bảo toàn khối lượng và phương trình hoá học (tỉ lệ hệ số bằng tỉ lệ số mol).',
            en: 'Map from atom conservation to mass conservation and chemical equations (coefficient ratio equals mole ratio).'
          }
        },
        keyPoints: [
          { text: { vi: 'Tổng khối lượng sản phẩm bằng tổng khối lượng chất tham gia.', en: 'Total product mass equals total reactant mass.' }, svg: picHookSolved, alt: { vi: 'Hai cân điện tử chỉ cùng 35,0 g trước và sau phản ứng.', en: 'Two scales reading 35.0 g before and after the reaction.' } },
          { text: { vi: 'Chỉ thêm hệ số đứng trước, tuyệt đối không sửa chỉ số.', en: 'Only add coefficients in front; never alter subscripts.' }, svg: picSteps, alt: { vi: 'Ba bước cân bằng 4Al + 3O2 -> 2Al2O3.', en: 'Three steps balancing 4Al + 3O2 -> 2Al2O3.' } },
          { text: { vi: 'Tỉ lệ hệ số bằng tỉ lệ phân tử và số mol.', en: 'Coefficient ratios equal molecule and mole ratios.' }, svg: picAtoms, alt: { vi: 'Mô hình nguyên tử 2H2 + O2 -> 2H2O.', en: 'Atom model of 2H2 + O2 -> 2H2O.' } }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Ở bài Phản ứng hoá học con đã thấy các nguyên tử chỉ đổi cách liên kết với nhau — chính điều đó dẫn trực tiếp đến định luật bảo toàn khối lượng và quy tắc cân bằng nguyên tử hai vế.',
              en: 'From Chemical Reactions, atoms only change how they bond — which directly causes conservation of mass and balanced equations.'
            }
          },
          {
            lesson: 'c8-mole',
            note: {
              vi: 'Kết hợp với bài Mol, tỉ lệ hệ số trong phương trình cân bằng chính là tỉ lệ số mol của các chất tham gia và sản phẩm.',
              en: 'Combined with Moles, the coefficients in a balanced equation give the exact mole ratios of reactants and products.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8cv-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Phản ứng hoá học: khí X cháy theo phương trình X + 5O₂ → 3CO₂ + 4H₂O. Công thức phân tử của X là gì?',
              en: 'Connecting to Chemical Reactions: gas X burns as X + 5O₂ → 3CO₂ + 4H₂O. What is the molecular formula of X?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối Phản ứng hoá học (đổi liên kết, nguyên tử không mất) với Bảo toàn khối lượng và phương trình hoá học.',
                en: 'Diagram linking Chemical Reactions (bonds rearrange) to Conservation of Mass and balanced equations.'
              }
            },
            explain: {
              vi: 'Nguyên tử ở hai vế bằng nhau. C: 3 × 1 = 3. H: 4 × 2 = 8. O: 3 × 2 + 4 × 1 = 10, bằng 5O₂. Vậy X là C₃H₈ (propane).',
              en: 'Both sides have the same atoms. C: 3 × 1 = 3. H: 4 × 2 = 8. O: 3 × 2 + 4 × 1 = 10, the same as 5O₂. So X is C₃H₈ (propane).'
            },
            options: [
              {
                text: { vi: 'C₃H₈', en: 'C₃H₈' },
                feedback: { vi: 'Vế phải có 3 C, 8 H, 10 O. O₂ đã góp đủ 10 O, nên X gồm 3 C và 8 H.', en: 'The right side has 3 C, 8 H and 10 O. The O₂ supplies all 10 O, so X has 3 C and 8 H.' },
                correct: true
              },
              {
                text: { vi: 'C₃H₄', en: 'C₃H₄' },
                feedback: { vi: 'Con lấy hệ số 4 làm số H. Mỗi phân tử H₂O có 2 nguyên tử H.', en: 'You used the coefficient 4 as the number of H. Each H₂O molecule has 2 H atoms.' }
              },
              {
                text: { vi: 'C₃H₂', en: 'C₃H₂' },
                feedback: { vi: 'Con mới đếm H trong một phân tử H₂O. Phía trước còn hệ số 4.', en: 'You counted the H in one H₂O molecule. There is a 4 in front.' }
              }
            ]
          },
          {
            id: 'c8cv-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Để cân bằng Na + Cl₂ ⇢ NaCl, Nam viết Na + Cl₂ → NaCl₂. Đếm nguyên tử thì hai vế bằng nhau, nhưng cô bảo sai. Sửa thế nào mới đúng?',
              en: 'To balance Na + Cl₂ ⇢ NaCl, Nam writes Na + Cl₂ → NaCl₂. The atom counts match, but the teacher says it is wrong. Which correction is right?'
            },
            explain: {
              vi: 'NaCl₂ không phải muối ăn. Khi cân bằng, công thức của từng chất giữ nguyên, chỉ thêm hệ số ở trước rồi đếm lại từng nguyên tố.',
              en: 'NaCl₂ is not table salt. When balancing, keep every formula as it is, add coefficients in front, then count each element again.'
            },
            options: [
              {
                text: { vi: '2Na + Cl₂ → 2NaCl', en: '2Na + Cl₂ → 2NaCl' },
                feedback: { vi: 'Muối ăn vẫn là NaCl, chỉ thêm hệ số. Mỗi vế có 2 Na và 2 Cl.', en: 'Table salt is still NaCl; only coefficients were added. Each side has 2 Na and 2 Cl.' },
                correct: true
              },
              {
                text: { vi: 'Na + Cl₂ → 2NaCl', en: 'Na + Cl₂ → 2NaCl' },
                feedback: { vi: 'Cl đã đủ, nhưng vế trái có 1 Na còn vế phải có 2 Na.', en: 'Cl now matches, but the left has 1 Na and the right has 2 Na.' }
              },
              {
                text: { vi: 'Na₂ + Cl₂ → 2NaCl', en: 'Na₂ + Cl₂ → 2NaCl' },
                feedback: { vi: 'Số nguyên tử khớp, nhưng kim loại sodium viết là Na, không viết Na₂. Đây lại là sửa công thức.', en: 'The counts match, but sodium metal is written Na, not Na₂. That changes a formula again.' }
              }
            ]
          },
          {
            id: 'c8cv-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Vôi sống (CaO) phản ứng được với hơi nước và khí CO₂. Để một lọ vôi sống hở nắp nhiều ngày ngoài không khí. So với lúc đầu, chất trong lọ thế nào?',
              en: 'Quicklime (CaO) reacts with water vapour and with CO₂. A jar of quicklime is left open in the air for many days. How does the substance in the jar compare with the start?'
            },
            explain: {
              vi: 'CaO kết hợp với hơi nước và CO₂ thành Ca(OH)₂ và CaCO₃, nên chất trong lọ nặng thêm đúng bằng lượng đã nhận từ không khí. An toàn: vôi sống ăn da, trẻ em không chạm vào, không tự thử ở nhà.',
              en: 'CaO combines with water vapour and CO₂ to form Ca(OH)₂ and CaCO₃, so the jar gains exactly the mass of what came in. Safety: quicklime burns skin. Children never touch it or try this at home.'
            },
            options: [
              {
                text: { vi: 'Nặng hơn', en: 'Heavier' },
                feedback: { vi: 'Lọ hở nên hơi nước và CO₂ từ không khí vào, gắn thêm vào chất rắn.', en: 'The jar is open, so water vapour and CO₂ from the air get in and join the solid.' },
                correct: true
              },
              {
                text: { vi: 'Nhẹ hơn', en: 'Lighter' },
                feedback: { vi: 'Vôi sống là chất rắn, không bay hơi. Chất mới sinh ra cũng là chất rắn nằm lại trong lọ.', en: 'Quicklime is a solid and does not evaporate. What it forms is also solid and stays in the jar.' }
              },
              {
                text: { vi: 'Bằng lúc đầu', en: 'The same' },
                feedback: { vi: 'Khối lượng chỉ giữ nguyên khi tính đủ mọi chất. Lọ hở nhận thêm chất từ không khí.', en: 'Mass stays the same only when every substance is counted. An open jar takes in more from the air.' }
              }
            ]
          },
          {
            id: 'c8cv-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Giả sử trong bình kín xảy ra phản ứng A + B → C + D, biết 12 g chất A phản ứng vừa hết với 18 g chất B tạo thành 19 g chất C. Khối lượng chất D tạo thành là bao nhiêu?',
              en: 'Suppose a closed reaction A + B → C + D has 12 g of A reacting completely with 18 g of B to yield 19 g of C. What is the mass of D?'
            },
            explain: {
              vi: 'Theo định luật bảo toàn khối lượng: m_A + m_B = m_C + m_D → 12 + 18 = 19 + m_D → m_D = 30 − 19 = 11 g.',
              en: 'By conservation of mass: m_A + m_B = m_C + m_D → 12 + 18 = 19 + m_D → m_D = 30 − 19 = 11 g.'
            },
            options: [
              {
                text: { vi: '11 g', en: '11 g' },
                feedback: { vi: 'Chính xác: 12 + 18 − 19 = 11 g.', en: 'Exact: 12 + 18 − 19 = 11 g.' },
                correct: true
              },
              {
                text: { vi: '30 g', en: '30 g' },
                feedback: { vi: '30 g là tổng khối lượng của C + D; cần trừ đi 19 g của chất C.', en: '30 g is the total mass of C + D; subtract 19 g of C.' }
              },
              {
                text: { vi: '49 g', en: '49 g' },
                feedback: { vi: 'Không cộng tất cả lại; vế trái (12 + 18) phải bằng vế phải (19 + m_D).', en: 'Do not add all three; left side (12 + 18) must equal right side (19 + m_D).' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng định luật bảo toàn khối lượng và ý nghĩa phương trình hoá học để đọc tỉ lệ phản ứng, giải thích gỉ sắt và đốt than.',
          en: 'Apply mass conservation and balanced equations to reaction ratios, rusting iron and burning coal.'
        },
        questions: [
          {
            id: 'c8cv-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhôm cháy theo phương trình 4Al + 3O₂ → 2Al₂O₃. Nếu có 12 nguyên tử Al phản ứng thì cần vừa đủ bao nhiêu phân tử O₂?',
              en: 'Aluminium burns as 4Al + 3O₂ → 2Al₂O₃. If 12 Al atoms react, exactly how many O₂ molecules are needed?'
            },
            explain: {
              vi: 'Hệ số cho tỉ lệ số hạt, cũng là tỉ lệ số mol: 4 : 3 : 2 = 12 : 9 : 6. Còn tỉ lệ khối lượng Al : O₂ : Al₂O₃ là 9 : 8 : 17 (theo SGK).',
              en: 'Coefficients give the ratio of particles, which is also the ratio of moles: 4 : 3 : 2 = 12 : 9 : 6. The mass ratio Al : O₂ : Al₂O₃ is 9 : 8 : 17 (from the textbook).'
            },
            options: [
              {
                text: { vi: '9 phân tử', en: '9 molecules' },
                feedback: { vi: '12 gấp 3 lần 4, nên số phân tử O₂ cũng gấp 3: 3 × 3 = 9.', en: '12 is 3 times 4, so the O₂ is also 3 times as many: 3 × 3 = 9.' },
                correct: true
              },
              {
                text: { vi: '3 phân tử', en: '3 molecules' },
                feedback: { vi: '3 phân tử O₂ chỉ đủ cho 4 nguyên tử Al.', en: '3 O₂ molecules are enough for only 4 Al atoms.' }
              },
              {
                text: { vi: '11 phân tử', en: '11 molecules' },
                feedback: { vi: 'Con cộng thêm 8 vào cả hai số. Tỉ lệ thì phải nhân, không cộng.', en: 'You added 8 to both numbers. A ratio is scaled by multiplying, not adding.' }
              }
            ]
          },
          {
            id: 'c8cv-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử đinh sắt 5,6 g gỉ một phần, nay nặng 5,9 g (gỉ thật ngậm nước, ở đây coi gần đúng là Fe₂O₃, chưa bong). 0,3 g tăng thêm là gì?',
              en: 'Suppose a 5.6 g iron nail partly rusts and now weighs 5.9 g (real rust holds water; treat it as Fe₂O₃, none flaked off). What is the extra 0.3 g?'
            },
            explain: {
              vi: '4Fe + 3O₂ → 2Fe₂O₃. Tính cả oxygen của không khí thì tổng khối lượng không đổi. Gỉ thật còn có nước, nên con số ở đây chỉ gần đúng.',
              en: '4Fe + 3O₂ → 2Fe₂O₃. Count the oxygen from the air and the total mass has not changed. Real rust also holds water, so these numbers are only approximate.'
            },
            options: [
              {
                text: { vi: 'Oxygen lấy từ không khí', en: 'Oxygen taken from the air' },
                feedback: { vi: 'Sắt đã có sẵn trong 5,6 g. Phần thêm chỉ là oxygen gắn vào sắt.', en: 'The iron was already in the 5.6 g. The extra is only the oxygen joined to it.' },
                correct: true
              },
              {
                text: { vi: 'Khối lượng của cả lớp gỉ', en: 'The mass of all the rust' },
                feedback: { vi: 'Lớp gỉ gồm cả sắt vốn có của đinh. Với Fe₂O₃, 0,3 g oxygen gắn với 0,7 g sắt, thành 1,0 g gỉ.', en: 'The rust also contains iron from the nail. In Fe₂O₃, 0.3 g of oxygen joins 0.7 g of iron to make 1.0 g of rust.' }
              },
              {
                text: { vi: 'Sắt mới do gỉ sinh ra', en: 'New iron made by rusting' },
                feedback: { vi: 'Khi gỉ, sắt không sinh thêm mà bớt đi, vì một phần đã thành gỉ.', en: 'Rusting makes no new iron. There is less iron metal, because some has turned into rust.' }
              }
            ]
          },
          {
            id: 'c8cv-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giả sử viên than tổ ong 1 kg cháy hết, chỉ còn xỉ nhẹ hơn nhiều. Điều này có trái với định luật bảo toàn khối lượng không? Hãy giải thích.',
              en: 'Suppose a 1 kg honeycomb coal briquette burns out and leaves much lighter ash. Does this go against the law of conservation of mass? Explain.'
            },
            explain: {
              vi: 'Khối lượng xỉ + khí CO₂ và CO = khối lượng than + oxygen đã phản ứng. An toàn: khí CO không màu, không mùi, rất độc; tuyệt đối không đốt than trong phòng kín.',
              en: 'Ash + CO₂ and CO gases = coal + the oxygen that reacted. Safety: CO has no colour or smell and is very toxic. Never burn coal in a closed room.'
            },
            model: {
              vi: 'Không trái. Carbon phản ứng với oxygen tạo khí CO₂ và CO bay đi nên xỉ nhẹ hơn. Cộng cả khí bay đi, tổng khối lượng vẫn bằng than cộng oxygen. Khí CO rất độc, không đốt than trong phòng kín.',
              en: 'No. Carbon reacts with oxygen to form CO₂ and CO, which escape, so the ash is lighter. Count those gases and the total equals the coal plus the oxygen. CO is very toxic: never burn coal in a closed room.'
            },
            points: [
              { vi: 'Khẳng định không vi phạm định luật bảo toàn khối lượng', en: 'States clearly that it does not violate conservation of mass' },
              { vi: 'Có khí CO₂ và CO bay đi; lưu ý CO rất độc, không đốt than phòng kín', en: 'CO₂ and CO gases escape; CO is very toxic—never burn in a closed room' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8cv-r1',
            front: { vi: 'Phát biểu định luật bảo toàn khối lượng.', en: 'State the law of conservation of mass.' },
            back: { vi: 'Trong một phản ứng hoá học, tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia.', en: 'In a chemical reaction, the total mass of products equals the total mass of reactants.' }
          },
          {
            id: 'c8cv-r2',
            front: { vi: 'Giải thích định luật bảo toàn khối lượng theo nguyên tử.', en: 'Explain conservation of mass in terms of atoms.' },
            back: { vi: 'Trong phản ứng chỉ thay đổi liên kết giữa các nguyên tử, còn số nguyên tử mỗi nguyên tố giữ nguyên.', en: 'Only bonds between atoms rearrange; the number of atoms of every element stays unchanged.' }
          },
          {
            id: 'c8cv-r3',
            front: { vi: 'Nêu ba bước lập phương trình hoá học.', en: 'List the three steps to write a chemical equation.' },
            back: { vi: '1. Viết sơ đồ phản ứng; 2. Cân bằng hệ số mỗi nguyên tố hai vế; 3. Viết phương trình với mũi tên liền.', en: '1. Write the skeleton; 2. Balance coefficients on both sides; 3. Write the final equation with a solid arrow.' }
          },
          {
            id: 'c8cv-r4',
            front: { vi: 'Khi cân bằng phương trình hoá học, tuyệt đối không được sửa phần nào?', en: 'What must you never change when balancing a chemical equation?' },
            back: { vi: 'Không bao giờ sửa chỉ số nhỏ trong công thức hoá học (chỉ thêm hệ số đứng trước công thức).', en: 'Never change subscripts inside chemical formulas (only add coefficients in front).' }
          },
          {
            id: 'c8cv-r5',
            front: { vi: 'Vì sao cân một hệ hở sau phản ứng có thể thấy nặng hơn hoặc nhẹ hơn dù định luật bảo toàn khối lượng vẫn đúng?', en: 'Why can an open container appear heavier or lighter after a reaction even though mass is still conserved?' },
            back: { vi: 'Vì chất khí (như O₂, CO₂, hơi nước) có thể đi vào hoặc bay ra khỏi hệ hở; nếu tính cả phần khí đó thì tổng khối lượng vẫn bằng nhau.', en: 'Because gases (like O₂, CO₂, or water vapor) can enter or escape an open system; including those gases, total mass stays equal.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
