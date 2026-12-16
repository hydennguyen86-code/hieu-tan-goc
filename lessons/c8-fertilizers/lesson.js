/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 12 (Phân bón hoá học). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Generic NPK 16-16-8 bag (50 kg, no real brand) + proportional 16:16:8 bars (128, 128, 64 px) */
  var picHook = card(
    '<rect x="12" y="16" width="112" height="170" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>' +
    '<rect x="24" y="28" width="88" height="34" rx="6" fill="#15803d"/>' +
    '<text x="68" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="800">NPK</text>' +
    '<text x="68" y="100" text-anchor="middle" fill="#14532d" font-size="20" font-weight="800">16-16-8</text>' +
    '<text x="68" y="138" text-anchor="middle" fill="#166534" font-size="18" font-weight="700">50 kg</text>' +
    '<text x="142" y="52" fill="#15803d" font-size="18" font-weight="800">N</text>' +
    '<rect class="npk-bar" x="196" y="30" width="128" height="28" rx="6" fill="#22c55e"/>' +
    '<text x="332" y="51" fill="#0f172a" font-size="18" font-weight="700">16%</text>' +
    '<text x="142" y="106" fill="#b45309" font-size="18" font-weight="800">P₂O₅</text>' +
    '<rect class="npk-bar" x="196" y="84" width="128" height="28" rx="6" fill="#f59e0b"/>' +
    '<text x="332" y="105" fill="#0f172a" font-size="18" font-weight="700">16%</text>' +
    '<text x="142" y="160" fill="#6d28d9" font-size="18" font-weight="800">K₂O</text>' +
    '<rect class="npk-bar" x="196" y="138" width="64" height="28" rx="6" fill="#8b5cf6"/>' +
    '<text x="268" y="159" fill="#0f172a" font-size="18" font-weight="700">8%</text>' +
    T(200, 206, 'Chỉ số NPK là % khối lượng', 'NPK numbers are % by mass', { size: 18, weight: 700, fill: '#be123c' }),
    248
  );

  /* 2. Why chain 1: 4 countable plant pots showing N, P, K roles */
  var picPlants = card(
    '<g class="plant-pot">' +
      '<rect x="12" y="12" width="182" height="104" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
      '<polygon points="32,74 64,74 58,98 38,98" fill="#b45309"/>' +
      '<line x1="48" y1="74" x2="48" y2="34" stroke="#15803d" stroke-width="3.5"/>' +
      '<ellipse cx="36" cy="52" rx="11" ry="6" fill="#22c55e"/><ellipse cx="60" cy="52" rx="11" ry="6" fill="#22c55e"/>' +
      '<circle cx="48" cy="30" r="7" fill="#facc15"/>' +
      T(130, 48, 'Đủ N–P–K', 'Balanced', { size: 18, weight: 800, fill: '#15803d' }) +
    '</g>' +
    '<g class="plant-pot">' +
      '<rect x="206" y="12" width="182" height="104" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>' +
      '<polygon points="226,74 258,74 252,98 232,98" fill="#b45309"/>' +
      '<line x1="242" y1="74" x2="242" y2="44" stroke="#a16207" stroke-width="3"/>' +
      '<ellipse cx="232" cy="58" rx="9" ry="5" fill="#fde047"/><ellipse cx="252" cy="58" rx="9" ry="5" fill="#fde047"/>' +
      T(324, 48, 'Thiếu N', 'Low N', { size: 18, weight: 800, fill: '#a16207' }) +
    '</g>' +
    '<g class="plant-pot">' +
      '<rect x="12" y="128" width="182" height="104" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
      '<polygon points="32,190 64,190 58,214 38,214" fill="#b45309"/>' +
      '<line x1="48" y1="190" x2="48" y2="156" stroke="#16a34a" stroke-width="3"/>' +
      '<ellipse cx="38" cy="172" rx="9" ry="5" fill="#4ade80"/><ellipse cx="58" cy="172" rx="9" ry="5" fill="#4ade80"/>' +
      T(130, 164, 'Thiếu P', 'Low P', { size: 18, weight: 800, fill: '#c2410c' }) +
    '</g>' +
    '<g class="plant-pot">' +
      '<rect x="206" y="128" width="182" height="104" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>' +
      '<polygon points="226,190 258,190 252,214 232,214" fill="#b45309"/>' +
      '<path d="M242 190 Q248 168 260 158" fill="none" stroke="#16a34a" stroke-width="3"/>' +
      '<ellipse cx="258" cy="160" rx="9" ry="5" fill="#86efac"/>' +
      T(324, 164, 'Thiếu K', 'Low K', { size: 18, weight: 800, fill: '#6d28d9' }) +
    '</g>',
    244
  );

  /* 3. Why chain 2: 4-right rule (4 đúng) */
  var picFourRight = card(
    '<rect x="12" y="14" width="182" height="90" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
    T(103, 46, '1. Đúng liều', '1. Right dose', { size: 18, weight: 800, fill: '#14532d' }) +
    '<rect x="206" y="14" width="182" height="90" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(297, 46, '2. Đúng loại', '2. Right type', { size: 18, weight: 800, fill: '#0c4a6e' }) +
    '<rect x="12" y="116" width="182" height="90" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(103, 148, '3. Đúng lúc', '3. Right time', { size: 18, weight: 800, fill: '#92400e' }) +
    '<rect x="206" y="116" width="182" height="90" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
    T(297, 148, '4. Đúng nơi', '4. Right place', { size: 18, weight: 800, fill: '#5b21b6' }),
    220
  );

  /* 4. Summary figure */
  var picSummary = card(
    '<rect x="16" y="10" width="368" height="54" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 32, 'Đa lượng: N, P, K', 'Macronutrients: N, P, K', { size: 18, weight: 800, fill: '#15803d' }) +
    '<rect x="12" y="78" width="182" height="120" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(103, 108, 'Nhãn NPK', 'NPK label', { size: 18, weight: 800, fill: '#92400e' }) +
    '<text x="103" y="174" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">% N–P₂O₅–K₂O</text>' +
    '<rect x="206" y="78" width="182" height="120" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(297, 108, 'Quy tắc 4 đúng', '4 Rights rule', { size: 18, weight: 800, fill: '#0c4a6e' }) +
    T(297, 156, 'An toàn & sạch', 'Safe & eco', { size: 18, weight: 700, fill: '#334155' }),
    212
  );

  /* 5. Connect figure linking c8-salts & c8-solutions */
  var picConnect = card(
    '<rect x="14" y="14" width="372" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    '<text x="200" y="46" text-anchor="middle" fill="#0c4a6e" font-size="20" font-weight="800">NH₄NO₃</text>' +
    T(200, 74, 'Tan tốt — dễ rửa trôi', 'Soluble — leaches fast', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="14" y="142" width="372" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<text x="200" y="174" text-anchor="middle" fill="#92400e" font-size="20" font-weight="800">Ca₃(PO₄)₂</text>' +
    T(200, 202, 'Không tan — tan đất chua', 'Insoluble — acidic soil', { size: 18, weight: 700, fill: '#b45309' }),
    262
  );

  root.KL.registerLesson({
    id: 'c8-fertilizers',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Ba con số 16-16-8 trên bao phân NPK cho biết điều gì và vì sao bón thừa lại gây ô nhiễm nước?',
      en: 'What do the numbers 16-16-8 on an NPK bag mean, and why does over-fertilizing pollute water?'
    },
    terms: [
      { vi: 'phân bón hoá học', en: 'chemical fertilizer' },
      { vi: 'nguyên tố đa lượng', en: 'macronutrient' },
      { vi: 'phân đạm', en: 'nitrogen fertilizer' },
      { vi: 'phân lân', en: 'phosphate fertilizer' },
      { vi: 'phân kali', en: 'potassium fertilizer' },
      { vi: 'phân NPK', en: 'NPK compound fertilizer' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Phân bón hoá học và cây trồng', en: 'Chemical fertilizers and crops' }, url: 'https://www.youtube.com/watch?v=ubmiXXwbIkU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân đạm, lân, kali và NPK', en: 'N, P, K and NPK fertilizers' }, url: 'https://www.youtube.com/watch?v=n9nakIvGrhE' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng phân bón hoá học', en: 'Lesson on chemical fertilizers' }, url: 'https://www.youtube.com/watch?v=SUJ6JLimJPM' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vai trò của N, P, K với cây trồng', en: 'NPK fertilizers macronutrients plant growth chemistry' },
        url: 'https://www.youtube.com/results?search_query=NPK+fertilizers+nitrogen+phosphorus+potassium+plants+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Ô nhiễm nguồn nước do bón thừa phân hoá học', en: 'Fertilizer runoff water pollution sustainable farming' },
        url: 'https://www.youtube.com/results?search_query=fertilizer+runoff+water+pollution+agriculture+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên một bao phân hỗn hợp NPK nặng 50 kg có in ba con số 16-16-8.',
          en: 'A 50 kg bag of compound NPK fertilizer displays the numbers 16-16-8.'
        },
        prompt: {
          vi: 'Ba con số 16-16-8 biểu thị đại lượng nào của N, P₂O₅ và K₂O trong bao phân?',
          en: 'What do the three numbers 16-16-8 represent for N, P₂O₅, and K₂O in the bag?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Bao phân minh hoạ NPK 16-16-8 nặng 50 kg cùng biểu đồ thanh tỉ lệ 16% N, 16% P2O5 và 8% K2O.',
            en: 'Sample 50 kg NPK 16-16-8 bag with proportional bars for 16% N, 16% P2O5, and 8% K2O.'
          }
        },
        options: [
          { text: { vi: 'Phần trăm (%) khối lượng của N, P₂O₅ và K₂O', en: 'Mass percentage (%) of N, P₂O₅, and K₂O' } },
          { text: { vi: 'Số gam chính xác của từng chất có trong toàn bộ bao 50 kg', en: 'Exact grams of each nutrient inside the entire 50 kg bag' } },
          { text: { vi: 'Số ngày tối đa được phép cất giữ bao phân trong kho nông sản', en: 'Maximum number of days the bag may be stored' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Ba chỉ số NPK là % khối lượng của N, P₂O₅ và K₂O: trong bao 50 kg NPK 16-16-8 có 8 kg N, 8 kg P₂O₅ và 4 kg K₂O.',
          en: 'NPK numbers are mass percentages: a 50 kg bag of 16-16-8 holds 8 kg N, 8 kg P₂O₅, and 4 kg K₂O.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn công thức NPK và khối lượng bao để tính khối lượng N, P₂O₅ và K₂O thực tế tính bằng ki-lô-gam.',
          en: 'Pick an NPK blend and bag mass to compute the actual kilograms of N, P₂O₅, and K₂O.'
        },
        widget: 'c8-fertilizers/npk-reader',
        tasks: [
          { id: 't-16168', text: { vi: 'Xem bao NPK 16-16-8 nặng 50 kg (8 kg N, 8 kg P₂O₅, 4 kg K₂O).', en: 'Inspect a 50 kg NPK 16-16-8 bag (8 kg N, 8 kg P₂O₅, 4 kg K₂O).' }, auto: true },
          { id: 't-highk', text: { vi: 'Chuyển sang công thức giàu kali NPK 15-5-20.', en: 'Switch to the high-potassium NPK 15-5-20 blend.' }, auto: true },
          { id: 't-25kg', text: { vi: 'Đổi khối lượng sang bao 25 kg để so sánh khối lượng dinh dưỡng.', en: 'Switch to a 25 kg bag to compare nutrient masses.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Ba nguyên tố đa lượng là N (phát triển thân, lá), P (bộ rễ, hoa, quả) và K (cứng cây, phân cành, chịu lạnh).', en: 'The three macronutrients are N (stems, leaves), P (roots, flowers, fruit), and K (sturdy stems, branching, cold tolerance).' },
                alt: { vi: 'Bốn chậu cây so sánh cây đủ N-P-K với cây thiếu đạm, thiếu lân và thiếu kali.', en: 'Four plant pots comparing balanced N-P-K against N, P, and K deficiencies.' },
                svg: picPlants
              },
              {
                text: { vi: 'Bón phân theo quy tắc "4 đúng" (đúng liều, loại, lúc, nơi) giúp cây hấp thụ tốt và bảo vệ môi trường.', en: 'Following the "4 Rights" rule (dose, type, time, place) improves uptake and protects the environment.' },
                alt: { vi: 'Sơ đồ quy tắc 4 đúng khi bón phân: đúng liều, đúng loại, đúng lúc, đúng nơi.', en: 'Diagram of the 4 Rights fertilizing rule: dose, type, time, and place.' },
                svg: picFourRight
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Bón càng nhiều phân hoá học thì cây càng lớn nhanh và sai quả."** Sai! Bón thừa làm phân rửa trôi xuống nước ngầm, sông hồ gây ô nhiễm, thoát khí độc vào không khí và gây tồn dư hoá chất trong nông sản.',
              en: '**"More chemical fertilizer always means bigger, healthier crops."** Wrong! Over-applying causes water runoff pollution, harmful gas emissions, and chemical residues in food.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn khi sử dụng:** Đeo khẩu trang, găng tay, đồ bảo hộ khi bón phân hoá học và bảo quản xa trẻ em, nhà bếp. Khi ủ phân hữu cơ vi sinh (Trichoderma – Bacillus), không cho thức ăn nguồn gốc động vật.',
              en: '**Safety:** Wear a mask, gloves, and protective clothing when handling chemical fertilizers, and store away from children and kitchens. Do not add animal food scraps to microbial compost.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8fe-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Nguyên tố dinh dưỡng nào giúp cây phát triển mạnh bộ rễ, nở hoa, đậu quả và kích thích quả chín?',
                en: 'Which nutrient promotes strong root growth, flowering, fruit set, and ripening?'
              },
              explain: {
                vi: 'Theo Bảng 12.1, phosphorus (P — phân lân) kích thích phát triển bộ rễ, nở hoa, đậu quả và làm quả chín.',
                en: 'Per Table 12.1, phosphorus (P) promotes root development, flowering, fruit set, and ripening.'
              },
              options: [
                {
                  text: { vi: 'Phosphorus (P)', en: 'Phosphorus (P)' },
                  feedback: { vi: 'Chính xác: phân lân cung cấp nguyên tố P cho rễ, hoa và quả.', en: 'Exact: phosphate fertilizers supply P for roots, flowers, and fruit.' },
                  correct: true
                },
                {
                  text: { vi: 'Sodium (Na), vì muối ăn giúp quả chín nhanh hơn mọi phân bón khác', en: 'Sodium (Na), because table salt ripens fruit faster than any fertilizer' },
                  feedback: { vi: 'Na không phải một trong ba nguyên tố đa lượng N, P, K.', en: 'Na is not one of the three primary macronutrients N, P, K.' }
                },
                {
                  text: { vi: 'Nitrogen (N), vì đạm chỉ dùng để kích thích hoa và làm chín quả', en: 'Nitrogen (N), because nitrogen acts only on flowers and fruit ripening' },
                  feedback: { vi: 'Đạm (N) chủ yếu thúc đẩy thân, rễ, lá; còn lân (P) nổi bật về rễ, hoa, đậu quả.', en: 'N mainly drives leafy growth; P is key for roots, flowers, and fruit.' }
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
            vi: 'Sơ đồ tổng kết phân bón hoá học: đa lượng N-P-K, ý nghĩa nhãn NPK và quy tắc 4 đúng.',
            en: 'Summary map of chemical fertilizers: macronutrients N-P-K, NPK label meaning, and 4 Rights rule.'
          }
        },
        keyPoints: [
          { text: { vi: 'Ba nguyên tố đa lượng là N, P, K.', en: 'The three primary macronutrients are N, P, and K.' }, svg: picPlants, alt: { vi: 'Vai trò của N, P, K với cây trồng.', en: 'Roles of N, P, and K in plants.' } },
          { text: { vi: 'Chỉ số NPK là % khối lượng N, P₂O₅, K₂O.', en: 'NPK numbers give mass % of N, P₂O₅, and K₂O.' }, svg: picHook, alt: { vi: 'Minh hoạ bao NPK 16-16-8.', en: 'Sample NPK 16-16-8 bag.' } },
          { text: { vi: 'Bón phân theo quy tắc "4 đúng" và đeo đồ bảo hộ.', en: 'Follow the "4 Rights" rule and wear protective gear.' }, svg: picFourRight, alt: { vi: 'Quy tắc 4 đúng khi bón phân.', en: 'The 4 Rights fertilizing rule.' } }
        ],
        links: [
          {
            lesson: 'c8-salts',
            note: {
              vi: 'Phần lớn phân đạm (NH₄NO₃, NaNO₃), phân lân (Ca₃(PO₄)₂) và phân kali (KCl, K₂SO₄) đều thuộc họ hợp chất muối đã học ở Bài 11.',
              en: 'Most nitrogen, phosphate, and potassium fertilizers (NH₄NO₃, Ca₃(PO₄)₂, KCl) are salts from Lesson 11.'
            }
          },
          {
            lesson: 'c8-solutions',
            note: {
              vi: 'Độ tan trong nước quyết định tốc độ hấp thụ của rễ cây và nguy cơ phân bón bị rửa trôi khi gặp mưa lớn.',
              en: 'Water solubility governs how quickly roots absorb a fertilizer and how easily heavy rain can leach it away.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8fe-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với Bài 11 (tính tan muối): vì sao phân lân nung chảy Ca₃(PO₄)₂ hợp với đất chua hơn là hoà nước tưới nhanh?',
              en: 'Connecting to Lesson 11 (salt solubility): why does fused phosphate Ca₃(PO₄)₂ suit acidic soil rather than quick watering-in?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'So sánh NH4NO3 tan tốt dễ rửa trôi với Ca3(PO4)2 không tan trong nước nhưng tan chậm trong đất chua.',
                en: 'Comparing water-soluble NH4NO3 with water-insoluble Ca3(PO4)2 that dissolves slowly in acidic soil.'
              }
            },
            explain: {
              vi: 'Ca₃(PO₄)₂ không tan trong nước nhưng tan chậm trong môi trường đất chua để rễ cây hấp thụ dần.',
              en: 'Ca₃(PO₄)₂ is insoluble in water yet dissolves slowly in acidic soil for steady root uptake.'
            },
            options: [
              {
                text: { vi: 'Vì Ca₃(PO₄)₂ không tan trong nước mà tan chậm trong đất chua', en: 'Because Ca₃(PO₄)₂ is insoluble in water and dissolves slowly in acidic soil' },
                feedback: { vi: 'Chuẩn xác: tra Bảng tính tan cũng thấy Ca₃(PO₄)₂ không tan (k).', en: 'Spot on: Table 11.3 also lists Ca₃(PO₄)₂ as insoluble (k).' },
                correct: true
              },
              {
                text: { vi: 'Vì Ca₃(PO₄)₂ tan nhanh hơn mọi loại phân đạm nên dễ bay hơi ngay khi tưới nước', en: 'Because Ca₃(PO₄)₂ dissolves faster than nitrogen fertilizers and evaporates' },
                feedback: { vi: 'Ngược lại, phân đạm như NH₄NO₃ mới tan rất tốt, còn Ca₃(PO₄)₂ không tan trong nước.', en: 'Opposite: NH₄NO₃ is highly soluble, while Ca₃(PO₄)₂ is insoluble in water.' }
              },
              {
                text: { vi: 'Vì Ca₃(PO₄)₂ là phân kali chỉ dùng để bón lá ở giai đoạn thu hoạch', en: 'Because Ca₃(PO₄)₂ is a potassium fertilizer sprayed on leaves at harvest' },
                feedback: { vi: 'Ca₃(PO₄)₂ cung cấp nguyên tố P nên là phân lân, không phải phân kali.', en: 'Ca₃(PO₄)₂ supplies P (phosphate), not potassium.' }
              }
            ]
          },
          {
            id: 'c8fe-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Hoa nói: "Bao NPK 16-16-8 nặng 50 kg chứa 16 g N, 16 g P₂O₅ và 8 g K₂O". Hoa nhầm ở chỗ nào?',
              en: 'Hoa said: "A 50 kg NPK 16-16-8 bag contains 16 g N, 16 g P₂O₅, and 8 g K₂O." What is Hoa’s mistake?'
            },
            explain: {
              vi: 'Ba con số 16-16-8 là phần trăm (%) khối lượng, không phải số gam (trong 50 kg có 8 kg N, 8 kg P₂O₅ và 4 kg K₂O).',
              en: '16-16-8 are mass percentages, not grams (a 50 kg bag holds 8 kg N, 8 kg P₂O₅, and 4 kg K₂O).'
            },
            options: [
              {
                text: { vi: 'Đó là % khối lượng chứ không phải số gam', en: 'They are mass percentages, not grams' },
                feedback: { vi: 'Chính xác: 16% của 50 kg là 8 kg, lớn gấp 500 lần 16 g!', en: 'Exact: 16% of 50 kg is 8 kg, not 16 g!' },
                correct: true
              },
              {
                text: { vi: 'Con số đầu tiên luôn là hàm lượng kali (K₂O) chứ không phải đạm (N)', en: 'The first number is always potassium (K₂O) rather than nitrogen (N)' },
                feedback: { vi: 'Thứ tự chuẩn trên bao NPK luôn là N – P₂O₅ – K₂O.', en: 'The standard order is always N – P₂O₅ – K₂O.' }
              },
              {
                text: { vi: 'Phân NPK hoàn toàn không chứa phosphorus nên số ở giữa không có ý nghĩa', en: 'NPK contains no phosphorus so the middle number is meaningless' },
                feedback: { vi: 'Chữ P trong NPK chính là phosphorus (biểu thị qua % P₂O₅).', en: 'P in NPK stands for phosphorus (reported as % P₂O₅).' }
              }
            ]
          },
          {
            id: 'c8fe-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu bón dư thừa phân đạm liên tục trước các trận mưa lớn, hệ quả nào dễ xảy ra nhất?',
              en: 'If farmers repeatedly over-apply nitrogen fertilizer before heavy rain, what is the most likely result?'
            },
            explain: {
              vi: 'Phân đạm dễ tan nên bị nước mưa rửa trôi xuống nước ngầm, sông hồ gây ô nhiễm nguồn nước.',
              en: 'Soluble nitrogen fertilizer leaches with rainwater into groundwater and rivers, polluting waterways.'
            },
            options: [
              {
                text: { vi: 'Phân bị rửa trôi gây ô nhiễm nước ngầm, sông hồ', en: 'Fertilizer leaches out, polluting groundwater and rivers' },
                feedback: { vi: 'Đúng rồi: vì thế cần bón đúng liều và đúng lúc, tránh ngay trước mưa lớn.', en: 'Right: apply the right dose at the right time, avoiding heavy rain.' },
                correct: true
              },
              {
                text: { vi: 'Cây hấp thụ toàn bộ 100% lượng phân thừa và làm nước sông trong sạch hơn', en: 'Crops absorb 100% of the excess and make nearby rivers even cleaner' },
                feedback: { vi: 'Cây chỉ hấp thụ lượng vừa đủ; phần dư bị rửa trôi gây ô nhiễm nước.', en: 'Plants absorb only what they need; excess runoff pollutes water.' }
              },
              {
                text: { vi: 'Lượng phân thừa tự biến đổi thành đất mùn hữu cơ và không còn hoá chất', en: 'Excess chemical fertilizer turns into clean organic humus on its own' },
                feedback: { vi: 'Phân đạm dư không tự biến thành phân hữu cơ mà gây rửa trôi và thoát khí ô nhiễm.', en: 'Excess nitrogen does not turn into humus; it leaches or volatilizes.' }
              }
            ]
          },
          {
            id: 'c8fe-p4',
            type: 'numeric',
            kind: 'explain',
            prompt: {
              vi: 'Một bao phân NPK 20-20-15 nặng 50 kg chứa bao nhiêu ki-lô-gam N?',
              en: 'How many kilograms of N are in a 50 kg bag of NPK 20-20-15?'
            },
            answer: 10,
            unit: { vi: 'kg N', en: 'kg N' },
            wrongFeedback: {
              vi: 'Lấy khối lượng bao (50 kg) nhân với 20%: 50 × 20 / 100.',
              en: 'Multiply bag weight (50 kg) by 20%: 50 × 20 / 100.'
            },
            explain: {
              vi: 'Khối lượng N = 50 × 20% = 10 kg.',
              en: 'Mass of N = 50 × 20% = 10 kg.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng kiến thức về phân bón đa lượng, ủ phân hữu cơ vi sinh và quy tắc "4 đúng" vào trồng trọt thực tế.',
          en: 'Apply macronutrient roles, microbial composting, and the "4 Rights" rule to real farming scenarios.'
        },
        questions: [
          {
            id: 'c8fe-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi ủ khoảng 3 kg rác hữu cơ thực vật với 6 g chế phẩm vi sinh Trichoderma – Bacillus, loại rác nào KHÔNG nên cho vào?',
              en: 'When composting ~3 kg of plant scraps with 6 g of Trichoderma–Bacillus starter, what should NOT be added?'
            },
            explain: {
              vi: 'SGK lưu ý không dùng thức ăn nguồn gốc động vật (thịt, cá, xương) khi ủ phân hữu cơ vi sinh từ rác thực vật.',
              en: 'The textbook advises against adding animal-based food scraps when composting plant waste with microbes.'
            },
            options: [
              {
                text: { vi: 'Thức ăn nguồn gốc động vật (thịt, cá)', en: 'Animal-based scraps (meat, fish)' },
                feedback: { vi: 'Chính xác: chỉ dùng rác hữu cơ thực vật như vỏ rau củ quả, lá cây.', en: 'Exact: stick to plant-based scraps like vegetable peels and leaves.' },
                correct: true
              },
              {
                text: { vi: 'Vỏ rau củ quả tươi cắt nhỏ và trộn đều với chế phẩm vi sinh', en: 'Chopped fresh vegetable and fruit peels mixed with microbial starter' },
                feedback: { vi: 'Vỏ rau củ quả thực vật chính là nguyên liệu phù hợp nhất để ủ phân.', en: 'Plant peels are ideal for microbial composting.' }
              },
              {
                text: { vi: 'Lá cây xanh và cọng rau bỏ đi thu gom từ khu bếp gia đình', en: 'Green leaves and discarded vegetable stems from the kitchen' },
                feedback: { vi: 'Lá cây và cọng rau thuộc nguồn gốc thực vật nên ủ rất tốt.', en: 'Leaves and vegetable stems are plant-based and compost well.' }
              }
            ]
          },
          {
            id: 'c8fe-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Loại phân nào sau đây cung cấp nguyên tố kali (K) giúp cây cứng cáp, phân cành và chịu lạnh tốt?',
              en: 'Which fertilizer supplies potassium (K) for sturdy stems, branching, and cold tolerance?'
            },
            explain: {
              vi: 'KCl (và K₂SO₄) là phân kali; urea (NH₂)₂CO là phân đạm; Ca₃(PO₄)₂ là phân lân.',
              en: 'KCl (and K₂SO₄) supplies K; urea supplies N; Ca₃(PO₄)₂ supplies P.'
            },
            options: [
              {
                text: { vi: 'KCl', en: 'KCl' },
                feedback: { vi: 'Đúng rồi: KCl và K₂SO₄ là hai loại phân kali phổ biến.', en: 'Right: KCl and K₂SO₄ are common potassium fertilizers.' },
                correct: true
              },
              {
                text: { vi: 'Urea (NH₂)₂CO, vì công thức có nguyên tử nitrogen giúp cứng thân', en: 'Urea (NH₂)₂CO, because nitrogen makes stems woody' },
                feedback: { vi: 'Urea là phân đạm (N), không chứa nguyên tố kali (K).', en: 'Urea is a nitrogen fertilizer (N) with no potassium.' }
              },
              {
                text: { vi: 'Ca₃(PO₄)₂, vì phân lân nung chảy giàu nguyên tố kali nhất', en: 'Ca₃(PO₄)₂, because fused phosphate is richest in potassium' },
                feedback: { vi: 'Ca₃(PO₄)₂ là phân lân (P), không chứa kali (K).', en: 'Ca₃(PO₄)₂ is a phosphate fertilizer (P), not potassium.' }
              }
            ]
          },
          {
            id: 'c8fe-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Hãy nêu quy tắc "4 đúng" khi bón phân hoá học và giải thích ngắn gọn vì sao cần tuân thủ quy tắc này.',
              en: 'State the "4 Rights" rule for chemical fertilizers and briefly explain why it matters.'
            },
            explain: {
              vi: 'Quy tắc "4 đúng" gồm đúng liều, đúng loại, đúng lúc, đúng nơi giúp cây hấp thụ hiệu quả và giảm ô nhiễm môi trường.',
              en: 'Right dose, right type, right time, and right place maximize crop uptake and minimize pollution.'
            },
            model: {
              vi: 'Bón phân theo quy tắc "4 đúng": đúng liều lượng, đúng loại phân, đúng lúc và đúng nơi. Thực hiện đúng giúp cây hấp thụ tối đa dinh dưỡng, tránh lãng phí và ngăn rửa trôi gây ô nhiễm đất, nước, không khí.',
              en: 'Follow the "4 Rights": right dose, right type, right time, and right place. This maximizes plant uptake, avoids waste, and prevents soil, water, and air pollution.'
            },
            points: [
              { vi: 'Nêu đủ 4 ý: đúng liều, đúng loại, đúng lúc, đúng nơi', en: 'Lists all 4: right dose, right type, right time, right place' },
              { vi: 'Giải thích lợi ích cho cây và hạn chế ô nhiễm đất, nước, không khí', en: 'Explains better crop uptake and lower soil, water, and air pollution' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8fe-r1',
            front: { vi: 'Kể tên 3 nhóm nguyên tố dinh dưỡng của cây trồng và ví dụ.', en: 'Name the 3 groups of plant nutrients with examples.' },
            back: { vi: 'Đa lượng (N, P, K), trung lượng (Ca, Mg) và vi lượng (Zn, Mn, Fe, Cu).', en: 'Macronutrients (N, P, K), secondary (Ca, Mg), and micronutrients (Zn, Mn, Fe, Cu).' }
          },
          {
            id: 'c8fe-r2',
            front: { vi: 'Nêu vai trò chính của từng nguyên tố N, P và K với cây trồng.', en: 'Summarize the main roles of N, P, and K in plants.' },
            back: { vi: 'N: phát triển thân, rễ, lá; P: phát triển rễ, nở hoa, đậu quả, chín quả; K: cứng cây, phân cành, chịu lạnh.', en: 'N: stems/leaves; P: roots/flowers/fruit; K: sturdy stems/branching/cold tolerance.' }
          },
          {
            id: 'c8fe-r3',
            front: { vi: 'Ba chỉ số trên bao phân NPK (ví dụ 16-16-8) có ý nghĩa gì?', en: 'What do the three numbers on an NPK bag (e.g., 16-16-8) mean?' },
            back: { vi: 'Lần lượt là phần trăm (%) khối lượng của N, P₂O₅ và K₂O có trong phân bón.', en: 'The mass percentages (%) of N, P₂O₅, and K₂O in order.' }
          },
          {
            id: 'c8fe-r4',
            front: { vi: 'Quy tắc "4 đúng" khi bón phân hoá học gồm những gì?', en: 'What are the "4 Rights" of applying chemical fertilizers?' },
            back: { vi: 'Đúng liều lượng, đúng loại phân, đúng lúc và đúng nơi (đúng cách).', en: 'Right dose, right type, right time, and right place.' }
          },
          {
            id: 'c8fe-r5',
            front: { vi: 'Bón thừa phân hoá học gây ra những tác hại nào cho môi trường?', en: 'What environmental harms result from over-applying chemical fertilizers?' },
            back: { vi: 'Rửa trôi ô nhiễm đất, nước ngầm, sông hồ; phân huỷ sinh khí ô nhiễm không khí; tồn dư hoá chất trong thực phẩm.', en: 'Runoff pollutes soil and water; gas emissions pollute air; chemical residues remain in food.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
