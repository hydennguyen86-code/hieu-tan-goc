/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 11 (Muối). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: 3 Na+ and 3 Cl- countable ions + H+ -> Na+ swap */
  var picHook = card(
    '<rect x="12" y="14" width="182" height="196" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="103" y="44" text-anchor="middle" fill="#1d4ed8" font-size="22" font-weight="800">HCl → NaCl</text>' +
    '<circle cx="62" cy="96" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="62" y="102" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">H⁺</text>' +
    '<path d="M90 96 H116 M110 90 L118 96 L110 102" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="144" cy="96" r="22" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="144" y="102" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Na⁺</text>' +
    T(103, 152, 'Thay H⁺ bằng Na⁺', 'Swap H⁺ for Na⁺', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="206" y="14" width="182" height="196" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<g class="ion-na"><circle cx="242" cy="64" r="18" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><text x="242" y="70" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Na⁺</text></g>' +
    '<g class="ion-na"><circle cx="297" cy="64" r="18" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><text x="297" y="70" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Na⁺</text></g>' +
    '<g class="ion-na"><circle cx="352" cy="64" r="18" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><text x="352" y="70" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Na⁺</text></g>' +
    '<g class="ion-cl"><circle cx="242" cy="116" r="18" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/><text x="242" y="122" text-anchor="middle" fill="#14532d" font-size="18" font-weight="800">Cl⁻</text></g>' +
    '<g class="ion-cl"><circle cx="297" cy="116" r="18" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/><text x="297" y="122" text-anchor="middle" fill="#14532d" font-size="18" font-weight="800">Cl⁻</text></g>' +
    '<g class="ion-cl"><circle cx="352" cy="116" r="18" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/><text x="352" y="122" text-anchor="middle" fill="#14532d" font-size="18" font-weight="800">Cl⁻</text></g>' +
    T(297, 156, '3 Na⁺ và 3 Cl⁻', '3 Na⁺ and 3 Cl⁻', { size: 18, weight: 700, fill: '#15803d' }),
    224
  );

  /* 2. Why chain 1: Iron nail in CuSO4 with balanced equation */
  var picIronNail = card(
    '<rect x="38" y="20" width="76" height="106" rx="12" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="42" y="54" width="68" height="68" rx="8" fill="#7dd3fc"/>' +
    '<rect x="71" y="10" width="10" height="92" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>' +
    T(76, 148, 'Fe + CuSO₄ xanh', 'Fe + blue CuSO₄', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<path d="M136,74 H244 M234,66 L246,74 L234,82" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>' +
    '<rect x="268" y="20" width="76" height="106" rx="12" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="272" y="54" width="68" height="68" rx="8" fill="#bbf7d0"/>' +
    '<rect x="301" y="10" width="10" height="44" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>' +
    '<rect x="299" y="54" width="14" height="48" rx="4" fill="#c2410c" stroke="#7c2d12" stroke-width="1.5"/>' +
    T(306, 148, 'FeSO₄ + Cu đỏ', 'FeSO₄ + red Cu', { size: 18, weight: 700, fill: '#9a3412' }) +
    '<rect x="24" y="196" width="352" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
    '<text x="200" y="220" text-anchor="middle" fill="#1d4ed8" font-size="18" font-weight="800">Fe + CuSO₄ → FeSO₄ + Cu</text>',
    244
  );

  /* 3. Why chain 2: Relationship diagram (Hình 11.2, SGK tr. 52) */
  var picRelation = card(
    '<rect x="12" y="12" width="142" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>' +
    T(83, 35, 'Oxide base', 'Basic oxide', { size: 17, weight: 800, fill: '#991b1b' }) +
    '<rect x="246" y="12" width="142" height="58" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(317, 35, 'Oxide acid', 'Acidic oxide', { size: 17, weight: 800, fill: '#92400e' }) +
    '<rect x="12" y="170" width="142" height="58" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
    T(83, 194, 'Base', 'Base', { size: 18, weight: 800, fill: '#1e40af' }) +
    '<rect x="246" y="170" width="142" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>' +
    T(317, 194, 'Acid', 'Acid', { size: 18, weight: 800, fill: '#5b21b6' }) +
    '<rect x="142" y="90" width="116" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>' +
    T(200, 114, 'MUỐI', 'SALT', { size: 19, weight: 800, fill: '#14532d' }) +
    '<line x1="120" y1="70" x2="156" y2="92" stroke="#475569" stroke-width="2.5"/>' +
    '<line x1="280" y1="70" x2="244" y2="92" stroke="#475569" stroke-width="2.5"/>' +
    '<line x1="120" y1="170" x2="156" y2="150" stroke="#475569" stroke-width="2.5"/>' +
    '<line x1="280" y1="170" x2="244" y2="150" stroke="#475569" stroke-width="2.5"/>',
    240
  );

  /* 4. Summary figure */
  var picSummary = card(
    '<rect x="16" y="10" width="368" height="54" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 32, 'Muối: Kim loại (NH₄⁺) + Gốc acid', 'Salt: Metal (NH₄⁺) + Acid radical', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="78" width="182" height="120" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(103, 108, 'Dễ tan (t)', 'Soluble (t)', { size: 18, weight: 800, fill: '#15803d' }) +
    '<text x="103" y="174" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">NO₃⁻, Na⁺, K⁺</text>' +
    '<rect x="206" y="78" width="182" height="120" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>' +
    T(297, 108, 'Kết tủa (k)', 'Insoluble (k)', { size: 18, weight: 800, fill: '#be123c' }) +
    '<text x="297" y="174" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">AgCl↓, BaSO₄↓</text>',
    212
  );

  /* 5. Connect figure linking c8-solutions with balanced precipitation equation */
  var picConnect = card(
    '<rect x="14" y="14" width="372" height="106" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 44, 'Bài 4: Trộn hai dung dịch trong', 'Lesson 4: Mix two clear solutions', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<text x="200" y="102" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">BaCl₂ (dd) + Na₂SO₄ (dd)</text>' +
    '<path d="M200 122 V150 M193 141 L200 150 L207 141" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="14" y="154" width="372" height="108" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 186, 'Bài 11: Tạo kết tủa trắng', 'Lesson 11: White precipitate', { size: 18, weight: 800, fill: '#15803d' }) +
    '<text x="200" y="244" text-anchor="middle" fill="#166534" font-size="18" font-weight="700">BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl</text>',
    276
  );

  root.KL.registerLesson({
    id: 'c8-salts',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao muối ăn NaCl tan ngay trong nước còn đá vôi CaCO₃ cũng là muối nhưng lại không tan?',
      en: 'Why does table salt NaCl dissolve quickly in water while limestone CaCO₃ is also a salt yet insoluble?'
    },
    terms: [
      { vi: 'muối', en: 'salt' },
      { vi: 'gốc acid', en: 'acid radical' },
      { vi: 'bảng tính tan', en: 'solubility table' },
      { vi: 'kết tủa', en: 'precipitate' },
      { vi: 'phản ứng trao đổi', en: 'double displacement reaction' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Muối và tính chất hoá học', en: 'Salts and their reactions' }, url: 'https://www.youtube.com/watch?v=QCaaDYHADUU' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Tên gọi và tính tan của muối', en: 'Naming salts and solubility' }, url: 'https://www.youtube.com/watch?v=JF6RBulZPjQ' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng muối', en: 'Lesson on salts' }, url: 'https://www.youtube.com/watch?v=w6CkZ0Um7xg' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Quy tắc tính tan và phản ứng kết tủa', en: 'Solubility rules and precipitation reactions chemistry' },
        url: 'https://www.youtube.com/results?search_query=solubility+rules+precipitation+reactions+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phản ứng đẩy kim loại trong dung dịch muối', en: 'Metal displacement reactions salt solution chemistry' },
        url: 'https://www.youtube.com/results?search_query=iron+nail+copper+sulfate+displacement+reaction+chemistry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Muối ăn NaCl tan ngay trong nước, còn đá vôi CaCO₃ và phấn bảng CaSO₄ không ăn được nhưng đều là muối.',
          en: 'Table salt NaCl dissolves fast in water, while limestone CaCO₃ and chalk CaSO₄ are inedible yet also salts.'
        },
        prompt: {
          vi: 'Theo định nghĩa hoá học, muối được tạo thành khi thay ion H⁺ của acid bằng thành phần nào?',
          en: 'In chemistry, a salt is formed by replacing an acid’s H⁺ ion with which particle?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Thay ion H+ trong HCl bằng ion Na+ tạo muối NaCl gồm 3 ion Na+ và 3 ion Cl-.',
            en: 'Replacing H+ in HCl with Na+ forms NaCl shown with 3 Na+ and 3 Cl- ions.'
          }
        },
        options: [
          { text: { vi: 'Ion kim loại hoặc ion ammonium (NH₄⁺)', en: 'A metal ion or ammonium ion (NH₄⁺)' } },
          { text: { vi: 'Nhóm hydroxide (OH⁻) tạo ra dung dịch có vị đắng và làm xanh quỳ tím', en: 'A hydroxide group (OH⁻) that turns litmus paper blue' } },
          { text: { vi: 'Chỉ riêng nguyên tử oxygen (O) kết hợp trực tiếp với kim loại', en: 'Only oxygen atoms bonded directly to a metal' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Muối gồm ion kim loại (hoặc ion NH₄⁺) liên kết với gốc acid; vì thế NaCl, CaCO₃ hay NH₄NO₃ đều là muối.',
          en: 'A salt pairs a metal ion (or NH₄⁺) with an acid radical, so NaCl, CaCO₃, and NH₄NO₃ are all salts.'
        }
      },
      explore: {
        intro: {
          vi: 'Chọn ion kim loại và gốc acid để lập công thức muối, đọc tên gọi IUPAC và tra độ tan theo Bảng 11.3.',
          en: 'Combine a metal ion and an acid radical to build the formula, IUPAC name, and check solubility in Table 11.3.'
        },
        widget: 'c8-salts/salt-builder',
        tasks: [
          { id: 't-agcl', text: { vi: 'Ghép muối chloride không tan: Ag⁺ với −Cl (AgCl).', en: 'Build the insoluble chloride: Ag⁺ with −Cl (AgCl).' }, auto: true },
          { id: 't-baso4', text: { vi: 'Ghép muối sulfate không tan: Ba²⁺ với =SO₄ (BaSO₄).', en: 'Build the insoluble sulfate: Ba²⁺ with =SO₄ (BaSO₄).' }, auto: true },
          { id: 't-naco3', text: { vi: 'Ghép muối carbonate tan tốt: Na⁺ với =CO₃ (Na₂CO₃).', en: 'Build a soluble carbonate: Na⁺ with =CO₃ (Na₂CO₃).' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Muối tác dụng với kim loại mạnh hơn, acid, base và muối khác khi phản ứng tạo chất mới phù hợp.', en: 'Salts react with more reactive metals, acids, bases, and other salts when a new product forms.' },
                alt: { vi: 'Đinh Fe nhúng vào dung dịch CuSO4 xanh lam tạo lớp đồng đỏ và dung dịch FeSO4: Fe + CuSO4 -> FeSO4 + Cu.', en: 'Iron nail in blue CuSO4 solution forming red Cu and FeSO4: Fe + CuSO4 -> FeSO4 + Cu.' },
                svg: picIronNail
              },
              {
                text: { vi: 'Oxide, acid, base và muối liên hệ chặt chẽ với nhau qua các phản ứng hoá học tạo muối và chuyển hoá qua lại.', en: 'Oxides, acids, bases, and salts connect through salt-forming and interconversion reactions.' },
                alt: { vi: 'Sơ đồ mối quan hệ giữa oxide base, oxide acid, base, acid và muối.', en: 'Diagram linking basic oxides, acidic oxides, bases, acids, and salts.' },
                svg: picRelation
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Kim loại nào cũng đẩy được kim loại trong dung dịch muối."** Sai! Chỉ kim loại hoạt động mạnh hơn mới đẩy được kim loại yếu hơn: Fe đẩy được Cu khỏi CuSO₄, nhưng Cu không đẩy được Fe khỏi FeSO₄.',
              en: '**"Any metal can displace another metal from a salt solution."** Wrong! Only a more reactive metal displaces a less reactive one: Fe displaces Cu from CuSO₄, but Cu cannot displace Fe.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Các muối BaCl₂, CuSO₄, AgNO₃ và dung dịch acid, base đều độc hoặc ăn mòn. Đeo kính bảo hộ, găng tay, không nếm và thực hiện dưới sự hướng dẫn của giáo viên.',
              en: '**Lab safety:** BaCl₂, CuSO₄, AgNO₃, acids, and bases are toxic or corrosive. Wear goggles and gloves, never taste chemicals, and work under teacher supervision.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8sa-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Theo quy tắc gọi tên SGK KHTN 8, tên gọi đúng của muối FeSO₄ là gì?',
                en: 'Following IUPAC naming in Grade 8 Science, what is the correct name of FeSO₄?'
              },
              explain: {
                vi: 'Gốc =SO₄ là sulfate có hoá trị II, nên Fe trong FeSO₄ có hoá trị II → Iron(II) sulfate.',
                en: 'The =SO₄ radical (sulfate) has valence II, so iron is II → Iron(II) sulfate.'
              },
              options: [
                {
                  text: { vi: 'Iron(II) sulfate', en: 'Iron(II) sulfate' },
                  feedback: { vi: 'Chính xác: Fe hoá trị II kết hợp gốc sulfate.', en: 'Exact: iron(II) paired with the sulfate radical.' },
                  correct: true
                },
                {
                  text: { vi: 'Iron(III) sulfate, vì sắt luôn luôn có hoá trị III trong mọi muối', en: 'Iron(III) sulfate, since iron always has valence III in every salt' },
                  feedback: { vi: 'Sắt có hoá trị II và III; công thức iron(III) sulfate là Fe₂(SO₄)₃.', en: 'Iron has valences II and III; iron(III) sulfate is Fe₂(SO₄)₃.' }
                },
                {
                  text: { vi: 'Iron(II) sulfite, vì gốc SO₄ có tên gọi chuẩn là sulfite', en: 'Iron(II) sulfite, because SO₄ is named sulfite' },
                  feedback: { vi: 'Gốc SO₃ mới là sulfite, còn SO₄ là sulfate.', en: 'SO₃ is sulfite, whereas SO₄ is sulfate.' }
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
            vi: 'Sơ đồ tổng kết về muối: cấu tạo kim loại hoặc NH4+ với gốc acid, nhóm dễ tan và hai kết tủa AgCl, BaSO4.',
            en: 'Summary map of salts: metal or NH4+ with acid radical, soluble groups, and AgCl and BaSO4 precipitates.'
          }
        },
        keyPoints: [
          { text: { vi: 'Muối gồm ion kim loại (hoặc NH₄⁺) và gốc acid.', en: 'Salts combine a metal (or NH₄⁺) ion with an acid radical.' }, svg: picHook, alt: { vi: 'Cấu tạo muối ăn NaCl.', en: 'Composition of NaCl salt.' } },
          { text: { vi: 'Mọi muối NO₃⁻, Na⁺, K⁺ đều tan; AgCl và BaSO₄ không tan.', en: 'All NO₃⁻, Na⁺, K⁺ salts dissolve; AgCl and BaSO₄ do not.' }, svg: picSummary, alt: { vi: 'Nhóm muối dễ tan và kết tủa.', en: 'Soluble salts and precipitates.' } },
          { text: { vi: 'Muối phản ứng với kim loại, acid, base và muối khác.', en: 'Salts react with metals, acids, bases, and other salts.' }, svg: picIronNail, alt: { vi: 'Phản ứng của sắt với dung dịch CuSO4.', en: 'Iron reacting with CuSO4 solution.' } }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: {
              vi: 'Phản ứng trung hoà giữa acid và base luôn tạo ra muối và nước; tên gốc acid cũng gắn liền với tên acid tương ứng.',
              en: 'Neutralization between an acid and a base produces a salt and water, and acid radical names come from their parent acids.'
            }
          },
          {
            lesson: 'c8-oxides',
            note: {
              vi: 'Oxide base tác dụng với acid và oxide acid tác dụng với base đều là những con đường quan trọng để điều chế muối.',
              en: 'Reacting basic oxides with acids or acidic oxides with bases are key routes to preparing salts.'
            }
          },
          {
            lesson: 'c8-solutions',
            note: {
              vi: 'Khái niệm độ tan từ Bài 4 giúp tra Bảng 11.3 và dự đoán khi nào hai dung dịch muối trộn nhau sẽ tạo kết tủa.',
              en: 'Solubility from Lesson 4 helps you read Table 11.3 and predict when two salt solutions form a precipitate.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8sa-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với Bài 4 (dung dịch và độ tan): vì sao trộn hai dung dịch trong suốt BaCl₂ và Na₂SO₄ lại xuất hiện kết tủa trắng?',
              en: 'Connecting to Lesson 4 (solutions & solubility): why does mixing clear BaCl₂ and Na₂SO₄ solutions form a white precipitate?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Trộn dung dịch BaCl2 và Na2SO4 tạo kết tủa trắng BaSO4 theo phương trình BaCl2 + Na2SO4 -> BaSO4↓ + 2NaCl.',
                en: 'Mixing BaCl2 and Na2SO4 forms white BaSO4 via BaCl2 + Na2SO4 -> BaSO4↓ + 2NaCl.'
              }
            },
            explain: {
              vi: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl; theo Bảng 11.3, BaSO₄ không tan (k) nên tách ra khỏi dung dịch thành kết tủa trắng.',
              en: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl; BaSO₄ is insoluble (k) in Table 11.3, so it precipitates out.'
            },
            options: [
              {
                text: { vi: 'Vì BaSO₄ mới tạo thành không tan trong nước', en: 'Because newly formed BaSO₄ is insoluble in water' },
                feedback: { vi: 'Chuẩn xác: BaSO₄ không tan (k), còn NaCl vẫn tan trong dung dịch.', en: 'Spot on: BaSO₄ is insoluble (k), while NaCl stays dissolved.' },
                correct: true
              },
              {
                text: { vi: 'Vì muối ăn NaCl mới tạo ra không tan nên lắng hết xuống đáy cốc', en: 'Because newly formed NaCl is insoluble and sinks to the bottom' },
                feedback: { vi: 'NaCl tan rất tốt trong nước; chất kết tủa trắng là BaSO₄.', en: 'NaCl dissolves readily; the white solid is BaSO₄.' }
              },
              {
                text: { vi: 'Vì toàn bộ nước trong cốc lập tức bay hơi hết khi hai dung dịch chạm nhau', en: 'Because all the water instantly evaporates as soon as they mix' },
                feedback: { vi: 'Nước không bay hơi hết; kết tủa xuất hiện do BaSO₄ có độ tan dưới 0,01 g/100 g nước.', en: 'Water remains; precipitation occurs because BaSO₄ is insoluble.' }
              }
            ]
          },
          {
            id: 'c8sa-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Nam viết: "Thả dây đồng (Cu) vào dung dịch FeSO₄ sẽ thu được kim loại sắt bám lên dây đồng". Nam sai ở đâu?',
              en: 'Nam wrote: "Placing copper wire (Cu) into FeSO₄ solution coats the wire with iron metal." What is Nam’s error?'
            },
            explain: {
              vi: 'Cu hoạt động hoá học yếu hơn Fe nên không đẩy được Fe ra khỏi dung dịch FeSO₄ (ngược lại Fe đẩy được Cu khỏi CuSO₄).',
              en: 'Cu is less reactive than Fe and cannot displace Fe from FeSO₄ (Fe displaces Cu from CuSO₄ instead).'
            },
            options: [
              {
                text: { vi: 'Cu yếu hơn Fe nên không đẩy được Fe khỏi FeSO₄', en: 'Cu is less reactive than Fe and cannot displace it' },
                feedback: { vi: 'Chính xác: chỉ kim loại mạnh hơn mới đẩy được kim loại yếu hơn.', en: 'Exact: only a more reactive metal displaces a less reactive one.' },
                correct: true
              },
              {
                text: { vi: 'Muối FeSO₄ không tan trong nước nên không thể pha thành dung dịch', en: 'FeSO₄ is insoluble in water and cannot form a solution at all' },
                feedback: { vi: 'Theo Bảng 11.3, FeSO₄ tan tốt (t) tạo dung dịch màu lục nhạt.', en: 'Per Table 11.3, FeSO₄ is soluble (t) and forms a pale green solution.' }
              },
              {
                text: { vi: 'Phản ứng tạo khí H₂ bay lên chứ không bao giờ tạo ra kim loại mới', en: 'The reaction releases H₂ gas instead of ever forming a metal' },
                feedback: { vi: 'Kim loại mạnh tác dụng với dung dịch muối tạo muối mới và kim loại mới, không tạo khí H₂.', en: 'A more reactive metal with a salt solution forms a new salt and new metal.' }
              }
            ]
          },
          {
            id: 'c8sa-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu trộn dung dịch NaCl với dung dịch KNO₃, hiện tượng nào sẽ xảy ra?',
              en: 'What happens if you mix NaCl solution with KNO₃ solution?'
            },
            explain: {
              vi: 'Nếu trao đổi ion sẽ tạo NaNO₃ và KCl, nhưng cả hai muối này đều tan tốt (t) và không có khí thoát ra nên không xảy ra phản ứng.',
              en: 'Swapping ions would yield NaNO₃ and KCl, both soluble with no gas formed, so no reaction occurs.'
            },
            options: [
              {
                text: { vi: 'Không phản ứng vì cả NaNO₃ và KCl đều tan', en: 'No reaction because NaNO₃ and KCl are both soluble' },
                feedback: { vi: 'Đúng rồi: phản ứng trao đổi giữa hai muối cần tạo kết tủa hoặc chất bay hơi.', en: 'Right: double displacement needs a precipitate or gas.' },
                correct: true
              },
              {
                text: { vi: 'Xuất hiện kết tủa trắng dày của NaNO₃ và KCl ở đáy ống nghiệm', en: 'A thick white precipitate of NaNO₃ and KCl settles at the bottom' },
                feedback: { vi: 'Mọi muối nitrate và muối của Na⁺, K⁺ đều tan tốt trong nước.', en: 'All nitrate, sodium, and potassium salts dissolve well.' }
              },
              {
                text: { vi: 'Có khí Cl₂ màu vàng lục thoát ra mạnh ngay ở nhiệt độ phòng', en: 'Yellow-green Cl₂ gas bubbles out vigorously at room temperature' },
                feedback: { vi: 'Trộn hai dung dịch muối trung tính này không giải phóng khí Cl₂.', en: 'Mixing these two neutral salt solutions releases no Cl₂ gas.' }
              }
            ]
          },
          {
            id: 'c8sa-p4',
            type: 'numeric',
            kind: 'explain',
            prompt: {
              vi: 'Trong công thức muối aluminium sulfate Al₂(SO₄)₃, tổng số nguyên tử oxygen (O) là bao nhiêu?',
              en: 'In the formula for aluminium sulfate Al₂(SO₄)₃, how many oxygen (O) atoms are there in total?'
            },
            answer: 12,
            unit: { vi: 'nguyên tử O', en: 'O atoms' },
            wrongFeedback: {
              vi: 'Mỗi nhóm SO₄ có 4 nguyên tử O và công thức có 3 nhóm SO₄, nên tính 4 × 3.',
              en: 'Each SO₄ group contains 4 O atoms and there are 3 groups, so multiply 4 × 3.'
            },
            explain: {
              vi: 'Có 3 nhóm SO₄, mỗi nhóm có 4 nguyên tử O → 3 × 4 = 12 nguyên tử O.',
              en: 'There are 3 SO₄ groups with 4 O atoms each → 3 × 4 = 12 O atoms.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng bảng tính tan và các phản ứng của muối để nhận biết hoá chất mất nhãn và điều chế muối trong phòng thí nghiệm.',
          en: 'Use the solubility table and salt reactions to identify unlabeled solutions and prepare salts in the lab.'
        },
        questions: [
          {
            id: 'c8sa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Có hai lọ mất nhãn đựng dung dịch NaCl và NaNO₃. Nên chọn thuốc thử nào để phân biệt bằng một lần thử?',
              en: 'Two unlabeled bottles contain NaCl and NaNO₃ solutions. Which reagent distinguishes them in one test?'
            },
            explain: {
              vi: 'AgNO₃ phản ứng với NaCl tạo kết tủa trắng AgCl↓ (NaCl + AgNO₃ → AgCl↓ + NaNO₃), còn NaNO₃ không phản ứng.',
              en: 'AgNO₃ reacts with NaCl to form white AgCl↓, whereas NaNO₃ shows no reaction.'
            },
            options: [
              {
                text: { vi: 'Dung dịch AgNO₃', en: 'AgNO₃ solution' },
                feedback: { vi: 'Chính xác: xuất hiện kết tủa trắng AgCl ở lọ đựng NaCl.', en: 'Exact: white AgCl precipitates in the NaCl bottle.' },
                correct: true
              },
              {
                text: { vi: 'Dung dịch NaOH, vì sẽ tạo ngay kết tủa màu xanh lam với NaCl', en: 'NaOH solution, because it forms a blue precipitate with NaCl' },
                feedback: { vi: 'NaOH không phản ứng với NaCl lẫn NaNO₃ (kết tủa xanh lam là Cu(OH)₂).', en: 'NaOH reacts with neither NaCl nor NaNO₃.' }
              },
              {
                text: { vi: 'Dung dịch KCl, vì KCl tạo kết tủa trắng ngay khi gặp NaNO₃', en: 'KCl solution, because KCl forms a white precipitate with NaNO₃' },
                feedback: { vi: 'KCl không tạo kết tủa với NaCl lẫn NaNO₃ vì mọi sản phẩm đều tan.', en: 'KCl forms no precipitate with either solution.' }
              }
            ]
          },
          {
            id: 'c8sa-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhỏ vài giọt dung dịch HCl vào mảnh đá vôi (CaCO₃) thấy sủi bọt khí mạnh. Khí thoát ra là khí gì?',
              en: 'Adding drops of HCl to limestone (CaCO₃) causes vigorous fizzing. Which gas escapes?'
            },
            explain: {
              vi: 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O giải phóng khí carbon dioxide (CO₂).',
              en: 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O releases carbon dioxide gas (CO₂).'
            },
            options: [
              {
                text: { vi: 'Khí CO₂', en: 'CO₂ gas' },
                feedback: { vi: 'Đúng rồi: muối carbonate tác dụng với acid giải phóng khí CO₂.', en: 'Right: carbonate salts react with acids to release CO₂.' },
                correct: true
              },
              {
                text: { vi: 'Khí H₂ dễ cháy nổ giống khi thả kẽm vào dung dịch acid HCl', en: 'Flammable H₂ gas just like dropping zinc into HCl' },
                feedback: { vi: 'Kim loại + acid tạo khí H₂, còn muối carbonate + acid tạo khí CO₂.', en: 'Metal + acid makes H₂; carbonate + acid makes CO₂.' }
              },
              {
                text: { vi: 'Khí O₂ duy trì sự cháy mạnh làm bùng sáng que đóm còn tàn đỏ', en: 'O₂ gas that relights a glowing wooden splint' },
                feedback: { vi: 'Phản ứng tạo CO₂ (không duy trì sự cháy), không tạo O₂.', en: 'The reaction produces CO₂, not O₂.' }
              }
            ]
          },
          {
            id: 'c8sa-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nêu hai cách khác nhau để điều chế muối CuSO₄ từ các chất có sẵn trong phòng thí nghiệm và viết phương trình hoá học cân bằng.',
              en: 'Give two different ways to prepare CuSO₄ in the school lab and write the balanced chemical equations.'
            },
            explain: {
              vi: 'Có thể cho oxide base CuO hoặc base Cu(OH)₂ tác dụng với dung dịch H₂SO₄ loãng.',
              en: 'React either the basic oxide CuO or the base Cu(OH)₂ with dilute H₂SO₄.'
            },
            model: {
              vi: 'Cách 1 (oxide base + acid): CuO + H₂SO₄ → CuSO₄ + H₂O. Cách 2 (base + acid): Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O.',
              en: 'Method 1 (basic oxide + acid): CuO + H₂SO₄ → CuSO₄ + H₂O. Method 2 (base + acid): Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O.'
            },
            points: [
              { vi: 'Cách 1: CuO + H₂SO₄ → CuSO₄ + H₂O (oxide base + acid)', en: 'Method 1: CuO + H₂SO₄ → CuSO₄ + H₂O (basic oxide + acid)' },
              { vi: 'Cách 2: Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O (base + acid)', en: 'Method 2: Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O (base + acid)' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8sa-r1',
            front: { vi: 'Muối được tạo thành như thế nào? Nêu công thức chung của tên gọi muối.', en: 'How is a salt formed, and how is it named?' },
            back: { vi: 'Thay ion H⁺ của acid bằng ion kim loại hoặc NH₄⁺. Tên gọi: Tên kim loại (kèm hoá trị nếu nhiều hoá trị) + tên gốc acid.', en: 'Replace acid H⁺ with a metal ion or NH₄⁺. Name: Metal (with valence if variable) + acid radical.' }
          },
          {
            id: 'c8sa-r2',
            front: { vi: 'Nhóm muối nào hầu như luôn tan tốt trong nước theo Bảng 11.3?', en: 'Which salt families are always soluble in Table 11.3?' },
            back: { vi: 'Tất cả muối nitrate (NO₃⁻) và các muối của sodium (Na⁺), potassium (K⁺).', en: 'All nitrate (NO₃⁻), sodium (Na⁺), and potassium (K⁺) salts.' }
          },
          {
            id: 'c8sa-r3',
            front: { vi: 'Nêu 2 muối kết tủa trắng thường dùng để nhận biết gốc −Cl và =SO₄.', en: 'Name two white precipitates used to test for −Cl and =SO₄.' },
            back: { vi: 'AgCl↓ (nhận biết chloride bằng AgNO₃) và BaSO₄↓ (nhận biết sulfate bằng BaCl₂).', en: 'AgCl↓ (tests chloride with AgNO₃) and BaSO₄↓ (tests sulfate with BaCl₂).' }
          },
          {
            id: 'c8sa-r4',
            front: { vi: 'Kể tên 4 tính chất hoá học cơ bản của muối.', en: 'List the 4 main chemical reactions of salts.' },
            back: { vi: 'Tác dụng với kim loại (mạnh hơn), acid, dung dịch base và dung dịch muối khác.', en: 'React with more reactive metals, acids, base solutions, and other salt solutions.' }
          },
          {
            id: 'c8sa-r5',
            front: { vi: 'Điều kiện để hai dung dịch muối phản ứng trao đổi với nhau là gì?', en: 'What condition allows two salt solutions to undergo double displacement?' },
            back: { vi: 'Sản phẩm tạo thành phải có ít nhất một chất không tan (kết tủa) hoặc chất khí.', en: 'At least one product must be insoluble (a precipitate) or a gas.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
