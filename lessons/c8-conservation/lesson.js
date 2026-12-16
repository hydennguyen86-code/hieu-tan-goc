/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 5 (Định luật bảo toàn khối lượng và phương trình hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Closed reaction before and after on digital scales (exact SGK p.25 masses: 20.8 + 14.2 = 35.0 g) */
  var picHook = card(
    /* Left scale: Before */
    '<rect x="26" y="42" width="144" height="84" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    T(98, 66, 'BaCl₂ + Na₂SO₄', 'BaCl₂ + Na₂SO₄', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="38" y="132" width="120" height="36" rx="8" fill="#1e293b"/>' +
    '<text x="98" y="157" text-anchor="middle" fill="#4ade80" font-size="20" font-weight="800">35,0 g</text>' +
    T(98, 188, 'Trước phản ứng', 'Before reaction', { size: 18, weight: 700, fill: '#334155' }) +
    /* Arrow */
    '<path d="M180,84 H216 M206,76 L218,84 L206,92" fill="none" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>' +
    /* Right scale: After */
    '<rect x="230" y="42" width="144" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    T(302, 66, 'BaSO₄ + 2NaCl', 'BaSO₄ + 2NaCl', { size: 18, weight: 700, fill: '#15803d' }) +
    '<rect x="242" y="132" width="120" height="36" rx="8" fill="#1e293b"/>' +
    '<text x="302" y="157" text-anchor="middle" fill="#4ade80" font-size="20" font-weight="800">35,0 g</text>' +
    T(302, 188, 'Sau phản ứng', 'After reaction', { size: 18, weight: 700, fill: '#15803d' }),
    228
  );

  /* 2. Why chain 1: Countable atom diagram 2H2 + O2 -> 2H2O (4 H + 2 O on left, 4 H + 2 O on right) */
  var picAtoms = card(
    /* Left side: 2 H2 (4 H balls) + 1 O2 (2 O balls) */
    '<circle class="atom-H" cx="44" cy="66" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-H" cx="66" cy="66" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-H" cx="44" cy="108" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-H" cx="66" cy="108" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<text x="96" y="94" text-anchor="middle" fill="#334155" font-size="22" font-weight="800">+</text>' +
    '<circle class="atom-O" cx="128" cy="87" r="14" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    '<circle class="atom-O" cx="156" cy="87" r="14" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    /* Arrow */
    '<path d="M182,87 H218 M208,79 L220,87 L208,95" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>' +
    /* Right side: 2 H2O (2 O balls + 4 H balls) */
    '<circle class="atom-O" cx="268" cy="68" r="14" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    '<circle class="atom-H" cx="248" cy="78" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-H" cx="288" cy="78" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-O" cx="342" cy="104" r="14" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    '<circle class="atom-H" cx="322" cy="114" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<circle class="atom-H" cx="362" cy="114" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    T(102, 162, '4 H + 2 O (2H₂ + O₂)', '4 H + 2 O (2H₂ + O₂)', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(305, 162, '4 H + 2 O (2H₂O)', '4 H + 2 O (2H₂O)', { size: 18, weight: 700, fill: '#15803d' }),
    208
  );

  /* 3. Why chain 2: 3 steps to balance 4Al + 3O2 -> 2Al2O3 (exact SGK p.26) */
  var picSteps = card(
    '<rect x="20" y="14" width="360" height="50" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
    T(200, 34, '1. Sơ đồ: Al + O₂ ⇢ Al₂O₃', '1. Skeleton: Al + O₂ ⇢ Al₂O₃', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="20" y="76" width="360" height="50" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 96, '2. Cân bằng hệ số O rồi Al', '2. Balance O then Al coefficients', { size: 18, weight: 700, fill: '#c2410c' }) +
    '<rect x="20" y="138" width="360" height="54" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    T(200, 158, '3. PTHH: 4Al + 3O₂ → 2Al₂O₃', '3. Equation: 4Al + 3O₂ → 2Al₂O₃', { size: 18, weight: 800, fill: '#15803d' }),
    206
  );

  /* 4. Summary map: Atom conservation -> Mass conservation -> Chemical equation */
  var picSummary = card(
    '<rect x="14" y="10" width="372" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 32, 'Số nguyên tử giữ nguyên', 'Atom counts stay unchanged', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect x="12" y="78" width="182" height="118" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(103, 108, 'Bảo toàn m', 'Mass conserved', { size: 18, weight: 700, fill: '#15803d' }) +
    T(103, 158, '∑m trước = ∑m sau', '∑m_in = ∑m_out', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="78" width="182" height="118" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(297, 108, 'Phương trình', 'Equation', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(297, 158, 'Hệ số = tỉ lệ mol', 'Coeff = mole ratio', { size: 18, weight: 700, fill: '#334155' }),
    210
  );

  /* 5. Connect figure linking c8-reactions (bonds rearrange) to c8-conservation (mass & equation balance) */
  var picConnect = card(
    '<rect x="16" y="14" width="368" height="108" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 44, 'Bài Phản ứng hoá học: đổi liên kết', 'Reactions lesson: bonds rearrange', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    T(200, 92, 'Nguyên tử không tự sinh hay mất đi', 'No atoms are created or destroyed', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 124 V152 M193 143 L200 152 L207 143" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="156" width="368" height="112" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 188, 'Bài 5: Bảo toàn khối lượng & PTHH', 'Lesson 5: Mass conservation & PTHH', { size: 18, weight: 800, fill: '#15803d' }) +
    T(200, 238, 'Tổng khối lượng hai vế luôn bằng nhau', 'Total mass stays equal on both sides', { size: 18, weight: 700, fill: '#166534' }),
    286
  );

  root.KL.registerLesson({
    id: 'c8-conservation',
    version: 1,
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
          vi: 'Trên cân điện tử đặt hai cốc đựng dung dịch barium chloride (20,8 g chất tan) và sodium sulfate (14,2 g chất tan). Khi đổ trộn hai cốc vào nhau xuất hiện kết tủa trắng barium sulfate và muối sodium chloride.',
          en: 'Two beakers containing barium chloride (20.8 g) and sodium sulfate (14.2 g) solutions sit on a digital scale. Pouring them together forms a white barium sulfate precipitate and sodium chloride.'
        },
        prompt: {
          vi: 'So với trước khi trộn, số chỉ tổng khối lượng trên cân sau phản ứng sẽ thay đổi thế nào?',
          en: 'Compared to before mixing, how does the total mass reading on the scale change after the reaction?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Cân điện tử chỉ cùng khối lượng 35,0 g trước và sau phản ứng giữa barium chloride và sodium sulfate.',
            en: 'Digital scales reading an identical 35.0 g before and after mixing barium chloride and sodium sulfate.'
          }
        },
        options: [
          { text: { vi: 'Giữ nguyên bằng nhau như trước khi trộn', en: 'Stays exactly the same as before mixing' } },
          { text: { vi: 'Tăng nặng thêm rõ rệt vì xuất hiện thêm chất rắn kết tủa trắng mới', en: 'Increases noticeably because a new solid white precipitate appeared' } },
          { text: { vi: 'Giảm nhẹ đi vì một phần chất ban đầu đã bị tiêu hao hết trong phản ứng', en: 'Decreases because part of the starting chemicals was used up' } }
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
                text: { vi: 'Số nguyên tử mỗi nguyên tố giữ nguyên (4 H, 2 O), nên tổng khối lượng bảo toàn.', en: 'Atom counts of every element stay unchanged (4 H, 2 O), so total mass is conserved.' },
                alt: { vi: 'Mô hình 2H2 cộng O2 tạo thành 2H2O với đúng 4 nguyên tử H và 2 nguyên tử O ở mỗi vế.', en: 'Atom model of 2H2 + O2 -> 2H2O showing exactly 4 H atoms and 2 O atoms on each side.' },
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
              vi: '**An toàn phòng thí nghiệm:** Thí nghiệm với dung dịch barium chloride (có độc tính) hay đốt kim loại trong khí oxygen chỉ thực hiện tại phòng thí nghiệm trường học có giáo viên hướng dẫn; không tự làm ở nhà.',
              en: '**Lab safety:** Experiments with barium chloride (toxic) or burning metals in oxygen must only be done in a school lab with a teacher; never attempt them at home.'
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
                vi: 'Vì sao trong mọi phản ứng hoá học, tổng khối lượng sản phẩm luôn bằng tổng khối lượng các chất tham gia?',
                en: 'Why does the total mass of products always equal the total mass of reactants in every chemical reaction?'
              },
              explain: {
                vi: 'Trong phản ứng chỉ có liên kết giữa các nguyên tử thay đổi, còn số nguyên tử của mỗi nguyên tố vẫn giữ nguyên.',
                en: 'Only the bonds between atoms rearrange; the number of atoms of each element stays identical.'
              },
              options: [
                {
                  text: { vi: 'Số nguyên tử của mỗi nguyên tố vẫn giữ nguyên', en: 'The number of atoms of each element stays unchanged' },
                  feedback: { vi: 'Chính xác: nguyên tử không sinh thêm cũng không mất đi nên tổng khối lượng không đổi.', en: 'Exact: atoms are neither created nor destroyed, so total mass stays constant.' },
                  correct: true
                },
                {
                  text: { vi: 'Các phân tử ban đầu giữ nguyên hình dạng và không bị phá vỡ liên kết', en: 'Original molecules keep their exact shapes and never break any bonds' },
                  feedback: { vi: 'Liên kết giữa các nguyên tử có bị phá vỡ để tạo phân tử mới; chỉ số lượng từng loại nguyên tử mới giữ nguyên.', en: 'Bonds do break to form new molecules; only the count of each atom type stays fixed.' }
                },
                {
                  text: { vi: 'Các chất rắn và chất lỏng tạo ra luôn có cùng khối lượng mol như nhau', en: 'All solid and liquid products always share the exact same molar mass' },
                  feedback: { vi: 'Mỗi chất có khối lượng mol khác nhau; bảo toàn khối lượng xuất phát từ bảo toàn số nguyên tử.', en: 'Different substances have different molar masses; mass conservation comes from atom conservation.' }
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
          { text: { vi: 'Tổng khối lượng sản phẩm bằng tổng khối lượng chất tham gia.', en: 'Total product mass equals total reactant mass.' }, svg: picHook, alt: { vi: 'Hai cân điện tử chỉ cùng 35,0 g trước và sau phản ứng.', en: 'Two scales reading 35.0 g before and after reaction.' } },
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
              vi: 'Nối với bài Phản ứng hoá học: khi 2 phân tử H₂ phản ứng với 1 phân tử O₂ tạo thành 2 phân tử H₂O, tổng số nguyên tử H và O ở hai vế là bao nhiêu?',
              en: 'Connecting to Chemical Reactions: when 2 molecules of H₂ react with 1 molecule of O₂ to form 2 molecules of H₂O, how many H and O atoms are on each side?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối Phản ứng hoá học (đổi liên kết, nguyên tử không mất) với Bảo toàn khối lượng và phương trình hoá học.',
                en: 'Diagram linking Chemical Reactions (bonds rearrange) to Conservation of Mass and balanced equations.'
              }
            },
            explain: {
              vi: 'Mỗi vế đều có 4 nguyên tử H và 2 nguyên tử O (vế trái: 2×2 H + 2 O; vế phải: 2×2 H + 2×1 O).',
              en: 'Each side has 4 H atoms and 2 O atoms (left: 2×2 H + 2 O; right: 2×2 H + 2×1 O).'
            },
            options: [
              {
                text: { vi: '4 nguyên tử H và 2 nguyên tử O ở mỗi vế', en: '4 H atoms and 2 O atoms on each side' },
                feedback: { vi: 'Chuẩn xác: số nguyên tử mỗi nguyên tố ở hai vế bằng hệt nhau nên phương trình đã cân bằng.', en: 'Spot on: identical atom counts on both sides confirm the equation is balanced.' },
                correct: true
              },
              {
                text: { vi: '2 nguyên tử H và 1 nguyên tử O ở vế trái, tăng gấp đôi ở vế phải', en: '2 H and 1 O atoms on the left, doubling to twice as many on the right' },
                feedback: { vi: 'Phản ứng hoá học không bao giờ tự sinh thêm nguyên tử; con cần nhân hệ số 2 với chỉ số 2.', en: 'Reactions never create atoms; multiply coefficient 2 by subscript 2.' }
              },
              {
                text: { vi: 'Tổng cộng 3 phân tử ở vế trái nên bắt buộc phải có đúng 3 phân tử ở vế phải', en: '3 molecules on the left means there must be exactly 3 molecules on the right' },
                feedback: { vi: 'Số nguyên tử được bảo toàn, còn tổng số phân tử có thể thay đổi (3 phân tử → 2 phân tử).', en: 'Atom count is conserved, whereas molecule count can change (3 molecules → 2 molecules).' }
              }
            ]
          },
          {
            id: 'c8cv-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Để cân bằng sơ đồ H₂ + O₂ ⇢ H₂O, Nam sửa thành H₂ + O₂ → H₂O₂ rồi bảo đã đủ 2 H và 2 O mỗi vế. Nam sai ở đâu?',
              en: 'To balance H₂ + O₂ ⇢ H₂O, Nam writes H₂ + O₂ → H₂O₂, claiming both sides now have 2 H and 2 O. What is Nam’s error?'
            },
            explain: {
              vi: 'Nam đã sửa chỉ số trong công thức H₂O thành H₂O₂ (biến nước thành nước oxy già — chất khác hẳn!). Đúng phải là 2H₂ + O₂ → 2H₂O.',
              en: 'Nam altered a subscript in H₂O to H₂O₂ (turning water into hydrogen peroxide!). The correct equation is 2H₂ + O₂ → 2H₂O.'
            },
            options: [
              {
                text: { vi: 'Sửa chỉ số trong công thức làm đổi thành chất khác (H₂O₂)', en: 'Changed a subscript, turning water into a different substance (H₂O₂)' },
                feedback: { vi: 'Rất chính xác: khi cân bằng tuyệt đối chỉ đặt hệ số đứng trước công thức.', en: 'Exact: only place coefficients in front of formulas when balancing.' },
                correct: true
              },
              {
                text: { vi: 'Quên đặt thêm hệ số 2 trước O₂ để đủ 4 nguyên tử oxygen ở vế trái', en: 'Forgot to put a coefficient 2 in front of O₂ to make 4 oxygen atoms' },
                feedback: { vi: 'Lỗi gốc là sửa chỉ số của nước thành H₂O₂; công thức nước luôn phải giữ là H₂O.', en: 'The core error is changing water’s formula to H₂O₂; water must stay H₂O.' }
              },
              {
                text: { vi: 'Viết sai chiều mũi tên phản ứng từ phải sang trái thay vì trái sang phải', en: 'Drew the reaction arrow pointing in the wrong direction from right to left' },
                feedback: { vi: 'Chiều mũi tên đúng rồi; sai ở việc thay đổi chỉ số hoá học của sản phẩm.', en: 'The arrow direction is fine; the mistake is editing the product’s subscript.' }
              }
            ]
          },
          {
            id: 'c8cv-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Một lọ đựng vôi sống (CaO) bị quên đậy nắp ngoài không khí nên vôi sống tác dụng dần với khí CO₂ và hơi nước trong không khí. Khối lượng chất trong lọ sẽ thay đổi ra sao?',
              en: 'A jar of quicklime (CaO) is left uncapped in air, gradually reacting with atmospheric CO₂ and water vapor. How does the mass in the jar change?'
            },
            explain: {
              vi: 'Vôi sống kết hợp thêm CO₂ và H₂O từ không khí tạo thành CaCO₃ và Ca(OH)₂, nên khối lượng chất rắn trong lọ tăng lên đúng bằng phần khí đã kết hợp.',
              en: 'Quicklime combines with CO₂ and H₂O from air to form CaCO₃ and Ca(OH)₂, so the jar’s mass increases by the mass of absorbed gases.'
            },
            options: [
              {
                text: { vi: 'Tăng lên vì đã kết hợp thêm CO₂ và hơi nước từ không khí', en: 'Increases because it combined with CO₂ and water vapor from air' },
                feedback: { vi: 'Đúng rồi: hệ hở nhận thêm chất từ không khí nên cân nặng hơn, vẫn tuân thủ định luật bảo toàn khối lượng.', en: 'Right: an open jar gains mass from air gases while still obeying conservation of mass.' },
                correct: true
              },
              {
                text: { vi: 'Giảm đi một nửa vì vôi sống tự bốc hơi dần ra ngoài không khí xung quanh', en: 'Drops by half because solid quicklime evaporates away into the room air' },
                feedback: { vi: 'Vôi sống là chất rắn không bay hơi; ngược lại nó hút thêm CO₂ và H₂O từ không khí.', en: 'Quicklime does not evaporate; it absorbs CO₂ and H₂O from air.' }
              },
              {
                text: { vi: 'Không bao giờ thay đổi vì định luật bảo toàn khối lượng cấm khối lượng tăng', en: 'Never changes because conservation of mass forbids any container from getting heavier' },
                feedback: { vi: 'Tổng khối lượng (lọ + khí không khí) mới không đổi; riêng chiếc lọ hở đã hút thêm khí nên nặng lên.', en: 'Total mass (jar + air) is conserved; the open jar alone gained mass from the air.' }
              }
            ]
          },
          {
            id: 'c8cv-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Trong phản ứng A + B → C + D (bình kín), biết 12 g chất A phản ứng vừa hết với 18 g chất B tạo thành 19 g chất C. Khối lượng chất D tạo thành là bao nhiêu?',
              en: 'In a closed reaction A + B → C + D, 12 g of A reacts completely with 18 g of B to yield 19 g of C. What is the mass of D?'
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
                text: { vi: '30 g, bằng tổng khối lượng của cả hai chất A và B ban đầu', en: '30 g, equal to the combined mass of both A and B' },
                feedback: { vi: '30 g là tổng khối lượng của C + D; cần trừ đi 19 g của chất C.', en: '30 g is the total mass of C + D; subtract 19 g of C.' }
              },
              {
                text: { vi: '49 g, bằng tổng khối lượng của ba chất A, B và C cộng lại', en: '49 g, equal to the sum of all three masses A, B, and C' },
                feedback: { vi: 'Không cộng tất cả lại; vế trái (12 + 18) phải bằng vế phải (19 + m_D).', en: 'Do not add all three; left side (12 + 18) must equal right side (19 + m_D).' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng định luật bảo toàn khối lượng và ý nghĩa phương trình hoá học để giải thích gỉ sắt, đốt củi và đọc tỉ lệ phản ứng.',
          en: 'Apply mass conservation and balanced equations to rusting iron, campfires, and reading reaction ratios.'
        },
        questions: [
          {
            id: 'c8cv-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Phương trình đốt cháy nhôm là 4Al + 3O₂ → 2Al₂O₃. Tỉ lệ 4 : 3 : 2 trong phương trình này cho biết điều gì?',
              en: 'Aluminum burns via 4Al + 3O₂ → 2Al₂O₃. What does the ratio 4 : 3 : 2 tell us?'
            },
            explain: {
              vi: 'Tỉ lệ hệ số 4 : 3 : 2 là tỉ lệ số nguyên tử/phân tử và cũng là tỉ lệ số mol giữa Al, O₂ và Al₂O₃.',
              en: 'The coefficient ratio 4 : 3 : 2 gives the ratio of particles and the ratio of moles of Al, O₂, and Al₂O₃.'
            },
            options: [
              {
                text: { vi: 'Tỉ lệ số nguyên tử/phân tử và tỉ lệ số mol', en: 'The ratio of particles and the ratio of moles' },
                feedback: { vi: 'Chuẩn xác: còn tỉ lệ khối lượng của chúng theo SGK là 9 : 8 : 17.', en: 'Spot on: their mass ratio is different (9 : 8 : 17).' },
                correct: true
              },
              {
                text: { vi: 'Cứ 4 gam nhôm phản ứng hết với 3 gam khí oxygen tạo thành 2 gam oxide', en: 'Every 4 grams of aluminum reacts with 3 grams of oxygen to make 2 grams of oxide' },
                feedback: { vi: '4 + 3 = 7 ≠ 2 (vi phạm bảo toàn khối lượng!). Hệ số không bao giờ là tỉ lệ gam.', en: '4 + 3 = 7 ≠ 2 (violates mass conservation!). Coefficients are mole ratios, never gram ratios.' }
              },
              {
                text: { vi: 'Tỉ lệ thể tích tính bằng lít của cả chất rắn nhôm lẫn chất rắn Al₂O₃', en: 'The ratio of volumes in litres of both solid aluminum and solid Al₂O₃' },
                feedback: { vi: 'Chất rắn không dùng tỉ lệ thể tích như chất khí; hệ số là tỉ lệ số hạt và số mol.', en: 'Solids do not follow gas volume ratios; coefficients give particle and mole ratios.' }
              }
            ]
          },
          {
            id: 'c8cv-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một chiếc đinh sắt để lâu ngoài trời ẩm bị gỉ thành iron(III) oxide (Fe₂O₃). Khi cân lại cả chiếc đinh gỉ, vì sao nó nặng hơn chiếc đinh sắt sáng bóng ban đầu?',
              en: 'An iron nail left outdoors in damp air rusts into iron(III) oxide (Fe₂O₃). Why does the rusty nail weigh more than the shiny original nail?'
            },
            explain: {
              vi: 'Sắt đã phản ứng kết hợp thêm với khí oxygen trong không khí (4Fe + 3O₂ → 2Fe₂O₃), nên khối lượng gỉ sắt bằng khối lượng sắt cộng khối lượng oxygen.',
              en: 'Iron combined with oxygen from the air (4Fe + 3O₂ → 2Fe₂O₃), so the rust weighs the original iron plus the added oxygen.'
            },
            options: [
              {
                text: { vi: 'Sắt đã kết hợp thêm với oxygen trong không khí', en: 'Iron combined with oxygen from the air' },
                feedback: { vi: 'Đúng rồi: phần nặng thêm chính là khối lượng oxygen đã tham gia phản ứng.', en: 'Right: the added mass comes from the oxygen that reacted with the iron.' },
                correct: true
              },
              {
                text: { vi: 'Các nguyên tử sắt tự sinh thêm hạt mới làm tăng khối lượng kim loại', en: 'Iron atoms multiplied on their own to add extra metal mass' },
                feedback: { vi: 'Nguyên tử không bao giờ tự sinh thêm; khối lượng tăng là do oxygen từ không khí kết hợp vào.', en: 'Atoms never multiply; the extra mass is oxygen taken from the air.' }
              },
              {
                text: { vi: 'Màu nâu đỏ của lớp gỉ sắt luôn nặng hơn màu xám bạc dù số nguyên tử như cũ', en: 'Brown-red rust is heavier than silver metal even with the exact same atoms' },
                feedback: { vi: 'Màu sắc không tự tạo ra khối lượng; chính các nguyên tử oxygen mới gắn thêm vào sắt đã làm đinh nặng hơn.', en: 'Color adds no mass; bonded oxygen atoms account for the extra weight.' }
              }
            ]
          },
          {
            id: 'c8cv-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Đốt cháy một viên than tổ ong nặng hơn 1 kg, cuối cùng chỉ còn lại mẩu xỉ than nhẹ hơn nhiều. Hiện tượng này có vi phạm định luật bảo toàn khối lượng không? Hãy giải thích.',
              en: 'Burning a charcoal briquette over 1 kg leaves behind much lighter ash. Does this violate the law of conservation of mass? Explain.'
            },
            explain: {
              vi: 'Không vi phạm: carbon trong than tác dụng với khí oxygen sinh ra khí carbon dioxide (CO₂) bay lên không khí; tổng khối lượng xỉ than + khí CO₂ vẫn bằng tổng khối lượng than + khí oxygen đã tham gia.',
              en: 'No violation: carbon reacts with oxygen to form CO₂ gas that escapes into the air; total mass of ash + CO₂ equals the mass of charcoal + oxygen.'
            },
            model: {
              vi: 'Không vi phạm định luật bảo toàn khối lượng. Khi than cháy, carbon phản ứng với oxygen trong không khí tạo thành khí CO₂ bay đi mất. Nếu thu gom cả khí CO₂ và xỉ than, tổng khối lượng vẫn bằng đúng khối lượng than cộng lượng oxygen đã phản ứng.',
              en: 'It does not violate conservation of mass. Carbon reacts with oxygen to produce CO₂ gas that escapes into the air. Including the escaped CO₂ gas, total product mass still equals charcoal plus reacted oxygen.'
            },
            points: [
              { vi: 'Khẳng định không vi phạm định luật bảo toàn khối lượng', en: 'States clearly that it does not violate conservation of mass' },
              { vi: 'Giải thích có khí CO₂ bay ra không khí nên phần xỉ còn lại nhẹ hơn', en: 'Explains CO₂ gas escapes into the air, making leftover ash lighter' }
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
            front: { vi: 'Tỉ lệ hệ số trong phương trình hoá học cho biết những tỉ lệ nào?', en: 'What ratios do the coefficients in a balanced equation represent?' },
            back: { vi: 'Cho biết tỉ lệ số nguyên tử/phân tử và tỉ lệ số mol giữa các chất (không phải tỉ lệ khối lượng).', en: 'The ratio of atoms/molecules and the ratio of moles (never the mass ratio).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
