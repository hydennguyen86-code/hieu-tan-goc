/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 4 (Dung dịch và nồng độ). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Saline 0.9% (0.9 g salt + 99.1 g water = 100 g solution) */
  var picHook = card(
    '<rect x="34" y="34" width="116" height="126" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    '<rect x="68" y="18" width="48" height="16" rx="4" fill="#0284c7"/>' +
    '<text x="92" y="106" text-anchor="middle" fill="#0369a1" font-size="24" font-weight="800">0,9%</text>' +
    T(92, 182, 'Nước muối sinh lí', 'Saline 0.9%', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="162" y="42" width="226" height="114" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2"/>' +
    T(275, 68, '0,9 g muối + 99,1 g H₂O', '0.9 g salt + 99.1 g H₂O', { size: 18, weight: 700, fill: '#1e293b' }) +
    T(275, 120, '= 100 g dung dịch', '= 100 g solution', { size: 18, weight: 800, fill: '#0f766e' }),
    224
  );

  /* 2. Why chain 1: Unsaturated (4 dissolved) vs Saturated (6 dissolved + 4 crystals settled) */
  var picSat = card(
    /* Left: Unsaturated */
    '<rect x="24" y="24" width="152" height="132" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>' +
    '<circle class="solute" cx="62" cy="64" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="122" cy="58" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="84" cy="108" r="6" fill="#0284c7"/>' +
    '<circle class="solute" cx="142" cy="116" r="6" fill="#0284c7"/>' +
    T(100, 178, 'Chưa bão hoà', 'Unsaturated', { size: 18, weight: 700, fill: '#0369a1' }) +
    /* Right: Saturated with 4 settled crystals */
    '<rect x="224" y="24" width="152" height="132" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>' +
    '<circle class="solute" cx="254" cy="54" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="298" cy="48" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="344" cy="56" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="268" cy="96" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="312" cy="92" r="6" fill="#0369a1"/>' +
    '<circle class="solute" cx="352" cy="100" r="6" fill="#0369a1"/>' +
    '<rect class="crystal" x="252" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="278" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="304" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    '<rect class="crystal" x="330" y="138" width="16" height="12" rx="2" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>' +
    T(300, 178, 'Bão hoà (lắng đáy)', 'Saturated (settled)', { size: 18, weight: 700, fill: '#b91c1c' }),
    220
  );

  /* 3. Why chain 2: Mass conservation in solution m_dd = m_ct + m_water */
  var picMass = card(
    '<rect x="16" y="20" width="112" height="72" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(72, 46, '10 g muối', '10 g salt', { size: 18, weight: 700, fill: '#b45309' }) +
    '<text x="142" y="64" text-anchor="middle" fill="#334155" font-size="24" font-weight="800">+</text>' +
    '<rect x="156" y="20" width="112" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(212, 46, '90 g nước', '90 g water', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<text x="282" y="64" text-anchor="middle" fill="#334155" font-size="24" font-weight="800">=</text>' +
    '<rect x="296" y="20" width="90" height="72" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(341, 46, '100 g dd', '100 g sol', { size: 18, weight: 800, fill: '#15803d' }) +
    '<rect x="28" y="114" width="344" height="76" rx="12" fill="#fff" stroke="#0f766e" stroke-width="2"/>' +
    T(200, 144, 'C% = (10 / 100) × 100% = 10%', 'C% = (10 / 100) × 100% = 10%', { size: 18, weight: 800, fill: '#0f766e' }),
    210
  );

  /* 4. Summary map: 3 formulas S, C%, C_M */
  var picSummary = card(
    '<rect x="14" y="10" width="372" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 32, 'Dung dịch = Chất tan + Dung môi', 'Solution = Solute + Solvent', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect x="10" y="76" width="122" height="120" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>' +
    T(71, 108, 'Độ tan S', 'Solubility S', { size: 18, weight: 700, fill: '#b45309' }) +
    T(71, 158, 'g/100g H₂O', 'per 100g H₂O', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="139" y="76" width="122" height="120" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 108, 'Nồng độ C%', 'Mass %', { size: 18, weight: 700, fill: '#15803d' }) +
    T(200, 158, 'm_ct / m_dd', 'solute / sol', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="268" y="76" width="122" height="120" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(329, 108, 'C_M (mol/L)', 'Molarity', { size: 18, weight: 700, fill: '#6d28d9' }) +
    T(329, 158, 'n / V (lít)', 'n / V (L)', { size: 18, weight: 700, fill: '#334155' }),
    212
  );

  /* 5. Connect figure linking c8-mole (n = m / M) to c8-solutions (C_M = n / V) */
  var picConnect = card(
    '<rect x="16" y="14" width="368" height="108" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(200, 44, 'Bài Mol: n = m / M', 'Mole lesson: n = m / M', { size: 18, weight: 800, fill: '#6d28d9' }) +
    T(200, 92, '58,5 g NaCl → n = 58,5 / 58,5 = 1 mol', '58.5 g NaCl → n = 58.5 / 58.5 = 1 mol', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 124 V152 M193 143 L200 152 L207 143" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="156" width="368" height="112" rx="12" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 188, 'Bài Dung dịch: C_M = n / V (lít)', 'Solutions: C_M = n / V (L)', { size: 18, weight: 800, fill: '#0369a1' }) +
    T(200, 238, 'V = 0,5 L → C_M = 1 / 0,5 = 2 M', 'V = 0.5 L → C_M = 1 / 0.5 = 2 M', { size: 18, weight: 700, fill: '#0f766e' }),
    286
  );

  root.KL.registerLesson({
    id: 'c8-solutions',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao chai nước muối sinh lí ghi 0,9%, và khuấy mãi thì muối có tan hết trong một cốc nước nhỏ không?',
      en: 'Why does saline solution say 0.9%, and can salt keep dissolving forever in one small glass of water?'
    },
    terms: [
      { vi: 'dung dịch', en: 'solution' },
      { vi: 'độ tan (S)', en: 'solubility (S)' },
      { vi: 'nồng độ phần trăm (C%)', en: 'mass percent concentration (C%)' },
      { vi: 'nồng độ mol (C_M)', en: 'molar concentration (C_M)' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHOA HỌC TỰ NHIÊN - KẾT NỐI TRI THỨC', verified: '2026-12-17', title: { vi: 'Dung dịch, độ tan và nồng độ', en: 'Solutions, solubility and concentration' }, url: 'https://www.youtube.com/watch?v=wZMB0scCcY0' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Tính nồng độ phần trăm và nồng độ mol', en: 'Percent and molar concentration' }, url: 'https://www.youtube.com/watch?v=S5vgT5Mzg2o' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng dung dịch và nồng độ', en: 'Lesson on solutions and concentration' }, url: 'https://www.youtube.com/watch?v=HFvjd0KzOGI' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Dung dịch bão hoà và độ tan là gì', en: 'Saturated vs unsaturated solutions explained' },
        url: 'https://www.youtube.com/results?search_query=saturated+unsaturated+solutions+solubility+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Cách tính nồng độ mol của dung dịch', en: 'Molarity concentration calculations chemistry' },
        url: 'https://www.youtube.com/results?search_query=molarity+concentration+calculations+chemistry+basics'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên chai nước muối sinh lí dùng rửa mũi hằng ngày ghi nồng độ 0,9%. Con muốn pha đúng 100 g dung dịch muối ăn 0,9% từ muối ăn khan và nước cất.',
          en: 'A daily saline rinse bottle is labeled 0.9%. You want to prepare exactly 100 g of 0.9% salt solution using dry table salt and distilled water.'
        },
        prompt: {
          vi: 'Con cần cân bao nhiêu gam muối ăn và bao nhiêu gam nước cất?',
          en: 'How many grams of dry salt and how many grams of distilled water do you need?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Chai nước muối sinh lí 0,9% gồm 0,9 g muối và 99,1 g nước tạo thành 100 g dung dịch.',
            en: 'A 0.9% saline bottle made of 0.9 g salt and 99.1 g water totaling 100 g solution.'
          }
        },
        options: [
          { text: { vi: '0,9 g muối và 99,1 g nước', en: '0.9 g salt and 99.1 g water' } },
          { text: { vi: '0,9 g muối ăn trộn cùng với đúng 100 g nước cất', en: '0.9 g dry salt mixed with a full 100 g of distilled water' } },
          { text: { vi: '9 g muối ăn trộn cùng với đúng 91 g nước cất', en: '9 g dry salt mixed with exactly 91 g of distilled water' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Nồng độ 0,9% nghĩa là trong 100 g dung dịch có 0,9 g muối ăn; phần nước còn lại là 100 − 0,9 = 99,1 g.',
          en: '0.9% means 0.9 g of salt in 100 g of solution; the remaining water is 100 − 0.9 = 99.1 g.'
        }
      },
      explore: {
        intro: {
          vi: 'Thử kéo thanh khối lượng chất tan để xem nồng độ C% thay đổi, tìm lúc dung dịch bão hoà có tinh thể lắng đáy, rồi chuyển sang chế độ Nồng độ mol C_M.',
          en: 'Drag the solute slider to see C% change and spot saturation crystals, then switch to Molarity C_M mode.'
        },
        widget: 'c8-solutions/mix-lab',
        tasks: [
          { id: 't-percent', text: { vi: 'Thay đổi lượng chất tan để quan sát m_dd và C%.', en: 'Adjust solute mass to observe m_sol and C%.' }, auto: true },
          { id: 't-saturated', text: { vi: 'Tăng lượng chất tan tới khi vượt độ tan (bão hoà, có tinh thể lắng đáy).', en: 'Increase solute until saturation is reached and crystals settle.' }, auto: true },
          { id: 't-molar', text: { vi: 'Chuyển sang chế độ C_M và chỉnh số mol lên từ 0,4 mol trở lên.', en: 'Switch to C_M mode and set moles to 0.4 mol or higher.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Dung dịch là hỗn hợp đồng nhất; đạt độ tan S sẽ bão hoà, không tan thêm.', en: 'A solution is a homogeneous mixture; at solubility S it becomes saturated.' },
                alt: { vi: 'Hai cốc: cốc trái chưa bão hoà có 4 hạt tan, cốc phải bão hoà có 6 hạt tan và 4 tinh thể lắng đáy.', en: 'Two beakers: left unsaturated with 4 dissolved particles, right saturated with 6 dissolved and 4 settled crystals.' },
                svg: picSat
              },
              {
                text: { vi: 'Tính m_dd = m_ct + m_nước, rồi C% = (m_ct / m_dd) × 100% và C_M = n / V.', en: 'Compute m_sol = m_solute + m_water, then C% and molarity C_M = n / V.' },
                alt: { vi: '10 g muối cộng 90 g nước bằng 100 g dung dịch, cho nồng độ phần trăm C% = 10%.', en: '10 g salt plus 90 g water equals 100 g solution, giving C% = 10%.' },
                svg: picMass
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn hoá chất:** Các dung dịch acid như HCl, H₂SO₄ hay muối copper(II) sulfate chỉ pha và thí nghiệm tại phòng thí nghiệm trường học dưới sự hướng dẫn của giáo viên. Ở nhà chỉ thử với muối ăn hoặc đường cùng bố mẹ.',
              en: '**Chemical safety:** Acid solutions like HCl, H₂SO₄, or copper(II) sulfate must only be handled in a school lab with a teacher. At home, only mix safe food items like salt or sugar with an adult.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Cứ khuấy thật mạnh và lâu thì muối hay đường sẽ tan mãi không hết."** Sai. Khuấy chỉ giúp tan nhanh hơn; khi đã đạt độ tan S ở nhiệt độ đó (dung dịch bão hoà), chất rắn dư vẫn lắng ở đáy.',
              en: '**"Stirring harder makes salt or sugar dissolve forever."** Wrong. Stirring only speeds up dissolving; once solubility S is reached at that temperature, extra solid stays undissolved.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8so-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Hoà tan hoàn toàn 20 g đường vào 80 g nước. Nồng độ phần trăm C% của dung dịch đường thu được là bao nhiêu?',
                en: 'Dissolving 20 g of sugar completely in 80 g of water gives what mass percent concentration C%?'
              },
              explain: {
                vi: 'Khối lượng dung dịch là m_dd = 20 + 80 = 100 g, nên C% = (20 / 100) × 100% = 20%.',
                en: 'Solution mass is m_sol = 20 + 80 = 100 g, so C% = (20 / 100) × 100% = 20%.'
              },
              options: [
                {
                  text: { vi: '20%', en: '20%' },
                  feedback: { vi: 'Chính xác: m_dd = 20 + 80 = 100 g nên C% = 20%.', en: 'Exact: m_sol = 20 + 80 = 100 g, so C% = 20%.' },
                  correct: true
                },
                {
                  text: { vi: '25%, vì lấy 20 chia cho 80 rồi nhân với 100%', en: '25%, from dividing 20 g sugar by 80 g water' },
                  feedback: { vi: 'Con đang chia cho khối lượng nước (80 g) — đó là cách tính độ tan S, còn C% phải chia cho m_dd = 100 g.', en: 'Dividing by water mass (80 g) computes solubility S; C% divides by total solution mass 100 g.' }
                },
                {
                  text: { vi: '80%, vì phần nước chiếm 80 g trong tổng số 100 g', en: '80%, because water makes up 80 g out of 100 g' },
                  feedback: { vi: 'C% tính theo khối lượng chất tan (đường 20 g), không phải dung môi.', en: 'C% uses the mass of solute (20 g sugar), not solvent.' }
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
            vi: 'Sơ đồ tổng kết ba công thức: độ tan S (g/100 g nước), nồng độ phần trăm C% = m_ct / m_dd, nồng độ mol C_M = n / V (lít).',
            en: 'Summary map of three formulas: solubility S (g/100 g water), C% = m_solute / m_sol, molarity C_M = n / V (L).'
          }
        },
        keyPoints: [
          { text: { vi: 'Dung dịch bão hoà không tan thêm chất tan ở nhiệt độ đó.', en: 'A saturated solution dissolves no more solute at that temperature.' }, svg: picSat, alt: { vi: 'Cốc chưa bão hoà và cốc bão hoà có tinh thể lắng đáy.', en: 'Unsaturated beaker vs saturated beaker with settled crystals.' } },
          { text: { vi: 'Tính C% nhớ cộng đủ: m_dd = m_ct + m_nước.', en: 'For C%, always use m_sol = m_solute + m_water.' }, svg: picMass, alt: { vi: '10 g muối cộng 90 g nước thành 100 g dung dịch 10%.', en: '10 g salt plus 90 g water makes 100 g of 10% solution.' } },
          { text: { vi: 'Nồng độ mol C_M = n / V, luôn đổi V sang lít.', en: 'Molarity C_M = n / V always uses litres (L).' }, svg: picConnect, alt: { vi: 'Nối số mol n = m/M với nồng độ mol C_M = n/V.', en: 'Connecting moles n = m/M to molarity C_M = n/V.' } }
        ],
        links: [
          {
            lesson: 'c8-mole',
            note: {
              vi: 'Ở bài Mol con đã học đổi khối lượng ra số mol n = m / M. Khi hoà tan chất đó vào nước, chia số mol n cho thể tích dung dịch V (lít) sẽ ra ngay nồng độ mol C_M.',
              en: 'From the Mole lesson you learned n = m / M. Dividing those moles n by the solution volume V (in litres) gives molarity C_M.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8so-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Mol (n = m / M): hoà tan hoàn toàn 58,5 g muối ăn NaCl (M = 58,5 g/mol) vào nước thu được 0,5 L dung dịch. Nồng độ mol C_M của dung dịch là bao nhiêu?',
              en: 'Connecting to Moles (n = m / M): dissolving 58.5 g of NaCl (M = 58.5 g/mol) in water to make 0.5 L of solution gives what molarity C_M?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ hai bước: từ 58,5 g NaCl đổi ra 1 mol, chia cho 0,5 lít thu được nồng độ 2 M.',
                en: 'Two-step diagram: 58.5 g NaCl equals 1 mol, divided by 0.5 L gives 2 M.'
              }
            },
            explain: {
              vi: 'Bước 1: n = 58,5 / 58,5 = 1 mol. Bước 2: C_M = n / V = 1 / 0,5 = 2 mol/L (2 M).',
              en: 'Step 1: n = 58.5 / 58.5 = 1 mol. Step 2: C_M = n / V = 1 / 0.5 = 2 mol/L (2 M).'
            },
            options: [
              {
                text: { vi: '2 M (2 mol/L)', en: '2 M (2 mol/L)' },
                feedback: { vi: 'Chuẩn xác: 1 mol chất tan trong nửa lít dung dịch cho nồng độ 2 mol/L.', en: 'Spot on: 1 mol in half a litre gives 2 mol/L.' },
                correct: true
              },
              {
                text: { vi: '0,5 M, vì lấy 1 mol nhân với thể tích 0,5 L dung dịch', en: '0.5 M, from multiplying 1 mol by 0.5 L of solution' },
                feedback: { vi: 'C_M = n / V (chia cho thể tích), không phải nhân với thể tích.', en: 'Molarity is n divided by V, not multiplied by V.' }
              },
              {
                text: { vi: '117 M, vì lấy trực tiếp 58,5 g chia cho 0,5 L dung dịch', en: '117 M, from dividing 58.5 g directly by 0.5 L' },
                feedback: { vi: 'Con quên đổi gam sang mol trước: phải chia 58,5 cho M = 58,5 để lấy n = 1 mol.', en: 'Convert grams to moles first: n = 58.5 / 58.5 = 1 mol.' }
              }
            ]
          },
          {
            id: 'c8so-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan hoà tan 10 g muối vào 100 g nước rồi ghi: "C% = (10 / 100) × 100% = 10%". Lan đã mắc lỗi nào?',
              en: 'Lan dissolves 10 g of salt in 100 g of water and writes: "C% = (10 / 100) × 100% = 10%." What mistake did Lan make?'
            },
            explain: {
              vi: 'Lan lấy nhầm khối lượng nước (100 g) làm m_dd; đúng phải là m_dd = 10 + 100 = 110 g, nên C% ≈ 9,09%.',
              en: 'Lan used water mass (100 g) as solution mass; total solution mass is 10 + 100 = 110 g, giving C% ≈ 9.09%.'
            },
            options: [
              {
                text: { vi: 'Quên cộng 10 g muối vào m_dd (đúng là 110 g)', en: 'Forgot to add 10 g salt to m_sol (should be 110 g)' },
                feedback: { vi: 'Rất tinh ý: m_dd luôn bằng chất tan cộng dung môi (10 + 100 = 110 g).', en: 'Sharp catch: m_sol always equals solute plus solvent (10 + 100 = 110 g).' },
                correct: true
              },
              {
                text: { vi: 'Đổi nhầm đơn vị gam sang lít khi tính nồng độ phần trăm C%', en: 'Forgot to convert grams into litres when calculating mass percent C%' },
                feedback: { vi: 'C% dùng đơn vị gam cho cả tử và mẫu, không cần đổi sang lít.', en: 'C% uses grams for both solute and solution, not litres.' }
              },
              {
                text: { vi: 'Nhân với 100% là thừa, chỉ cần lấy 10 chia cho 100 là xong', en: 'Multiplying by 100% was unnecessary for percentage concentration' },
                feedback: { vi: 'Công thức C% bắt buộc có × 100%; chỗ sai nằm ở mẫu số m_dd.', en: 'The × 100% is required; the error is in the denominator m_sol.' }
              }
            ]
          },
          {
            id: 'c8so-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Vào trưa hè nắng nóng nhiệt độ nước ao tăng cao, vì sao cá trong ao thường ngoi lên gần mặt nước để thở?',
              en: 'On a hot summer afternoon when pond water warms up, why do fish often swim up near the surface to breathe?'
            },
            explain: {
              vi: 'Độ tan của hầu hết chất khí (trong đó có khí oxygen) trong nước giảm khi nhiệt độ tăng, khiến lượng oxygen hoà tan giảm.',
              en: 'The solubility of most gases (including oxygen) in water decreases as temperature rises, leaving less dissolved oxygen.'
            },
            options: [
              {
                text: { vi: 'Độ tan khí oxygen trong nước giảm khi nhiệt độ tăng', en: 'Oxygen solubility in water drops as temperature rises' },
                feedback: { vi: 'Chính xác: ngược với phần lớn chất rắn, chất khí tan kém hơn trong nước nóng.', en: 'Exact: unlike most solids, gases dissolve less in warmer water.' },
                correct: true
              },
              {
                text: { vi: 'Nước nóng hoà tan thêm quá nhiều khí oxygen làm cá bị ngộp thở', en: 'Warm water dissolves too much extra oxygen gas, overwhelming the fish' },
                feedback: { vi: 'Ngược lại: nhiệt độ tăng làm độ tan của khí oxygen giảm xuống.', en: 'The opposite happens: warming water decreases oxygen solubility.' }
              },
              {
                text: { vi: 'Toàn bộ muối khoáng trong ao kết tinh hết thành đá chắn đáy ao', en: 'All dissolved minerals turn into solid rock blocking the pond bottom' },
                feedback: { vi: 'Độ tan phần lớn chất rắn tăng khi nóng lên chứ không kết tinh; nguyên nhân là khí oxygen giảm.', en: 'Most solids dissolve better when warmer; the real cause is lower dissolved oxygen.' }
              }
            ]
          },
          {
            id: 'c8so-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Hoà tan 0,2 mol chất tan vào nước thu được 250 mL dung dịch. Nồng độ mol C_M của dung dịch là bao nhiêu?',
              en: 'Dissolving 0.2 mol of solute in water to make 250 mL of solution gives what molarity C_M?'
            },
            explain: {
              vi: 'Đổi đơn vị: 250 mL = 0,25 L. Khi đó C_M = n / V = 0,2 / 0,25 = 0,8 mol/L (0,8 M).',
              en: 'Convert volume: 250 mL = 0.25 L. Then C_M = n / V = 0.2 / 0.25 = 0.8 mol/L (0.8 M).'
            },
            options: [
              {
                text: { vi: '0,8 M', en: '0.8 M' },
                feedback: { vi: 'Đúng rồi: 250 mL = 0,25 L và 0,2 / 0,25 = 0,8 M.', en: 'Right: 250 mL = 0.25 L and 0.2 / 0.25 = 0.8 M.' },
                correct: true
              },
              {
                text: { vi: '0,0008 M, vì lấy 0,2 chia thẳng cho 250 mL', en: '0.0008 M, from dividing 0.2 directly by 250 mL' },
                feedback: { vi: 'Con quên đổi 250 mL sang lít (0,25 L) trước khi chia.', en: 'You forgot to convert 250 mL into litres (0.25 L) first.' }
              },
              {
                text: { vi: '0,05 M, vì lấy 0,2 mol nhân với 0,25 L', en: '0.05 M, from multiplying 0.2 mol by 0.25 L' },
                feedback: { vi: 'Nồng độ mol là n chia V chứ không phải n nhân V.', en: 'Molarity is n divided by V, not multiplied by V.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Áp dụng công thức độ tan và nồng độ để pha nước muối sinh lí 0,9%, giải thích nước ngọt có gas và nhận biết dung dịch bão hoà.',
          en: 'Apply solubility and concentration formulas to 0.9% saline, fizzy drinks, and identifying saturation.'
        },
        questions: [
          {
            id: 'c8so-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Để pha đúng 500 g dung dịch nước muối 0,9%, cần cân bao nhiêu gam muối ăn khan và bao nhiêu gam nước cất?',
              en: 'To prepare exactly 500 g of 0.9% salt solution, how much dry salt and distilled water do you weigh?'
            },
            explain: {
              vi: 'm_ct = (500 × 0,9) / 100 = 4,5 g muối khan; m_nước = 500 − 4,5 = 495,5 g nước cất.',
              en: 'm_solute = (500 × 0.9) / 100 = 4.5 g dry salt; m_water = 500 − 4.5 = 495.5 g distilled water.'
            },
            options: [
              {
                text: { vi: '4,5 g muối khan và 495,5 g nước cất', en: '4.5 g dry salt and 495.5 g distilled water' },
                feedback: { vi: 'Chính xác: dùng muối khan để không dính sẵn nước làm sai khối lượng muối thật.', en: 'Exact: dry salt ensures moisture does not throw off the true salt mass.' },
                correct: true
              },
              {
                text: { vi: '4,5 g muối ăn trộn thêm đủ 500 g nước cất nữa', en: '4.5 g dry salt mixed with a full 500 g of distilled water' },
                feedback: { vi: 'Nếu cộng thêm 500 g nước thì m_dd thành 504,5 g, nồng độ sẽ bị loãng hơn 0,9%.', en: 'Adding 500 g water makes m_sol = 504.5 g, diluting it below 0.9%.' }
              },
              {
                text: { vi: '45 g muối ăn khan và 455 g nước cất tinh khiết', en: '45 g dry salt and 455 g pure distilled water' },
                feedback: { vi: '45 g trong 500 g là nồng độ 9%, đặc gấp 10 lần nước muối sinh lí!', en: '45 g in 500 g is 9%, ten times too concentrated!' }
              }
            ]
          },
          {
            id: 'c8so-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi mở nắp một lon nước ngọt có gas (đặc biệt khi lon đang ấm), bọt khí CO₂ sủi lên mạnh. Vì sao vậy?',
              en: 'When you pop open a can of carbonated soda (especially a warm one), CO₂ bubbles fizz out rapidly. Why?'
            },
            explain: {
              vi: 'Khi mở nắp áp suất giảm và nhiệt độ cao làm độ tan của khí CO₂ trong nước giảm mạnh, nên khí thoát ra thành bọt.',
              en: 'Opening lowers pressure and warmth further reduces CO₂ solubility in water, releasing dissolved gas as bubbles.'
            },
            options: [
              {
                text: { vi: 'Áp suất giảm và nhiệt độ cao làm giảm độ tan khí CO₂', en: 'Lower pressure and warmth reduce CO₂ gas solubility' },
                feedback: { vi: 'Chuẩn xác: trong nhà máy người ta nén CO₂ ở áp suất cao và nhiệt độ thấp để hoà tan nhiều khí nhất.', en: 'Spot on: bottlers chill the drink and pressurize CO₂ to dissolve maximum gas.' },
                correct: true
              },
              {
                text: { vi: 'Đường trong lon phản ứng nổ với không khí bên ngoài tạo ra khí mới', en: 'Sugar inside reacts explosively with outside air to make new gas' },
                feedback: { vi: 'Không có phản ứng hoá học nào mới xảy ra; khí CO₂ vốn đã được hoà tan sẵn trong nước ngọt.', en: 'No new reaction occurs; CO₂ was already dissolved under pressure.' }
              },
              {
                text: { vi: 'Nhiệt độ cao làm độ tan của mọi chất khí tăng lên gấp đôi', en: 'Higher temperature doubles the solubility of every gas in water' },
                feedback: { vi: 'Ngược lại: độ tan chất khí giảm khi nhiệt độ tăng hoặc áp suất giảm.', en: 'The opposite is true: gas solubility falls when temperature rises or pressure drops.' }
              }
            ]
          },
          {
            id: 'c8so-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Làm thế nào để kiểm tra một cốc nước muối ở nhiệt độ phòng đã bão hoà hay chưa? Nếu đã bão hoà mà ta chỉ khuấy mạnh hơn thì muối thừa có tan hết không?',
              en: 'How can you test whether a glass of salt water at room temperature is saturated? If it is saturated, will stirring harder dissolve leftover salt?'
            },
            explain: {
              vi: 'Cho thêm một ít muối ăn rồi khuấy đều ở cùng nhiệt độ: nếu muối không tan thêm và lắng đáy thì dung dịch đã bão hoà. Khuấy mạnh hơn không làm tan thêm muối dư vì đã đạt giới hạn độ tan ở nhiệt độ đó.',
              en: 'Add a small pinch of salt and stir at the same temperature: if it stays undissolved at the bottom, the solution is saturated. Stirring harder will not dissolve excess salt at that temperature.'
            },
            model: {
              vi: 'Cho thêm một ít muối vào cốc và khuấy đều ở nhiệt độ phòng. Nếu muối mới cho vào vẫn lắng dưới đáy không tan thêm thì dung dịch đã bão hoà. Khi đã bão hoà, khuấy mạnh hơn cũng không làm tan thêm được; muốn tan thêm phải thêm nước hoặc tăng nhiệt độ.',
              en: 'Add a little more salt and stir at room temperature. If it settles at the bottom without dissolving, the solution is saturated. Stirring harder will not dissolve more; you would need to add water or warm it up.'
            },
            points: [
              { vi: 'Thử thêm ít muối và khuấy ở cùng nhiệt độ để xem còn tan hay lắng đáy', en: 'Tests by adding a bit more salt at the same temperature to see if it settles' },
              { vi: 'Khẳng định khuấy mạnh hơn không làm tan thêm khi đã bão hoà', en: 'States stirring harder cannot dissolve extra salt once saturated' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8so-r1',
            front: { vi: 'Dung dịch là gì? Phân biệt dung dịch chưa bão hoà và bão hoà.', en: 'What is a solution? Contrast unsaturated and saturated solutions.' },
            back: { vi: 'Là hỗn hợp đồng nhất của chất tan và dung môi. Bão hoà là không thể hoà tan thêm chất tan ở nhiệt độ đó.', en: 'A homogeneous mixture of solute and solvent. Saturated means no more solute can dissolve at that temperature.' }
          },
          {
            id: 'c8so-r2',
            front: { vi: 'Viết công thức tính độ tan S của một chất trong nước.', en: 'Write the formula for solubility S in water.' },
            back: { vi: 'S = (m_ct / m_nước) × 100 (đơn vị: g/100 g nước).', en: 'S = (m_solute / m_water) × 100 (unit: g/100 g water).' }
          },
          {
            id: 'c8so-r3',
            front: { vi: 'Viết công thức tính nồng độ phần trăm C% và cách tính m_dd.', en: 'Write the formula for mass percent C% and solution mass m_sol.' },
            back: { vi: 'C% = (m_ct / m_dd) × 100%, trong đó m_dd = m_ct + m_dung môi.', en: 'C% = (m_solute / m_sol) × 100%, where m_sol = m_solute + m_solvent.' }
          },
          {
            id: 'c8so-r4',
            front: { vi: 'Viết công thức tính nồng độ mol C_M và đơn vị của V.', en: 'Write the molarity formula C_M and the required unit for V.' },
            back: { vi: 'C_M = n_ct / V_dd (đơn vị mol/L hay M), với V_dd bắt buộc tính bằng lít (L).', en: 'C_M = n_solute / V_sol (unit mol/L or M), with V_sol always in litres (L).' }
          },
          {
            id: 'c8so-r5',
            front: { vi: 'Độ tan của chất khí trong nước thay đổi thế nào khi tăng nhiệt độ hoặc giảm áp suất?', en: 'How does gas solubility in water change when temperature rises or pressure drops?' },
            back: { vi: 'Độ tan của hầu hết chất khí đều giảm khi nhiệt độ tăng hoặc áp suất giảm.', en: 'Solubility of most gases decreases when temperature increases or pressure decreases.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
