/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 10 (Oxide). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Countable elements in CaO (2 elements: oxide) vs NaOH (3 elements: not oxide) */
  var picHook = card(
    '<rect x="14" y="14" width="178" height="196" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<text x="103" y="46" text-anchor="middle" fill="#15803d" font-size="24" font-weight="800">CaO</text>' +
    '<circle class="elem-oxide" cx="72" cy="96" r="22" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
    '<text x="72" y="103" text-anchor="middle" fill="#1e3a8a" font-size="18" font-weight="800">Ca</text>' +
    '<circle class="elem-oxide" cx="134" cy="96" r="22" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="134" y="103" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">O</text>' +
    T(103, 152, '2 nguyên tố: Oxide', '2 elements: Oxide', { size: 18, weight: 700, fill: '#15803d' }) +
    '<rect x="208" y="14" width="178" height="196" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="297" y="46" text-anchor="middle" fill="#b91c1c" font-size="24" font-weight="800">NaOH</text>' +
    '<circle class="elem-nonoxide" cx="245" cy="96" r="20" fill="#fde68a" stroke="#d97706" stroke-width="2"/>' +
    '<text x="245" y="102" text-anchor="middle" fill="#92400e" font-size="18" font-weight="800">Na</text>' +
    '<circle class="elem-nonoxide" cx="297" cy="96" r="20" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="297" y="102" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="800">O</text>' +
    '<circle class="elem-nonoxide" cx="349" cy="96" r="20" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    '<text x="349" y="102" text-anchor="middle" fill="#334155" font-size="18" font-weight="800">H</text>' +
    T(297, 152, '3 nguyên tố: Không', '3 elements: No', { size: 18, weight: 700, fill: '#b91c1c' }),
    224
  );

  /* 2. Why chain 1: 4 classes of oxides */
  var picFourTypes = card(
    '<rect x="12" y="12" width="182" height="90" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(103, 38, 'Oxide base', 'Basic oxide', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<text x="103" y="88" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">CaO, CuO, Fe₂O₃</text>' +
    '<rect x="206" y="12" width="182" height="90" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    T(297, 38, 'Oxide acid', 'Acidic oxide', { size: 18, weight: 800, fill: '#b91c1c' }) +
    '<text x="297" y="88" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">CO₂, SO₂, P₂O₅</text>' +
    '<rect x="12" y="114" width="182" height="90" rx="10" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>' +
    T(103, 140, 'Lưỡng tính', 'Amphoteric', { size: 18, weight: 800, fill: '#6d28d9' }) +
    '<text x="103" y="190" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">Al₂O₃, ZnO</text>' +
    '<rect x="206" y="114" width="182" height="90" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>' +
    T(297, 140, 'Trung tính', 'Neutral', { size: 18, weight: 800, fill: '#334155' }) +
    '<text x="297" y="190" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">CO, NO</text>',
    218
  );

  /* 3. Why chain 2: CuO black powder + HCl -> blue CuCl2 solution (balanced equation!) */
  var picLab = card(
    '<rect x="46" y="20" width="60" height="106" rx="20" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="49" y="56" width="54" height="67" rx="16" fill="#e2e8f0"/>' +
    '<ellipse cx="76" cy="112" rx="18" ry="7" fill="#1e293b"/>' +
    T(76, 148, 'CuO đen + HCl', 'Black CuO + HCl', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M136,74 H244 M234,66 L246,74 L234,82" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>' +
    '<rect x="276" y="20" width="60" height="106" rx="20" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="279" y="56" width="54" height="67" rx="16" fill="#38bdf8"/>' +
    T(306, 148, 'dd CuCl₂ xanh', 'Blue CuCl₂ sol', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="24" y="196" width="352" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
    '<text x="200" y="220" text-anchor="middle" fill="#1d4ed8" font-size="18" font-weight="800">CuO + 2HCl → CuCl₂ + H₂O</text>',
    244
  );

  /* 4. Summary map: Oxide definition & reactions */
  var picSummary = card(
    '<rect x="20" y="10" width="360" height="52" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 32, 'Oxide: 2 nguyên tố (có O)', 'Oxide: 2 elements (with O)', { size: 18, weight: 800, fill: '#15803d' }) +
    '<rect x="12" y="76" width="182" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(103, 106, 'Oxide base + Acid', 'Basic + Acid', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(103, 156, '→ Muối + Nước', '→ Salt + Water', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="76" width="182" height="122" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    T(297, 106, 'Oxide acid + Base', 'Acidic + Base', { size: 18, weight: 700, fill: '#b91c1c' }) +
    T(297, 156, '→ Muối + Nước', '→ Salt + Water', { size: 18, weight: 700, fill: '#334155' }),
    212
  );

  /* 5. Connect figure linking c8-conservation (balanced oxide synthesis equations) */
  var picConnect = card(
    '<rect x="14" y="14" width="372" height="106" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 44, 'Bài 5: Cân bằng số nguyên tử', 'Lesson 5: Balance atom counts', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<text x="200" y="102" text-anchor="middle" fill="#334155" font-size="18" font-weight="700">4Al + 3O₂ → 2Al₂O₃</text>' +
    '<path d="M200 122 V150 M193 141 L200 150 L207 141" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="14" y="154" width="372" height="108" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    T(200, 186, 'Bài 10: Tạo oxide với oxygen', 'Lesson 10: Forming oxides', { size: 18, weight: 800, fill: '#15803d' }) +
    '<text x="200" y="244" text-anchor="middle" fill="#166534" font-size="18" font-weight="700">4P + 5O₂ → 2P₂O₅</text>',
    276
  );

  root.KL.registerLesson({
    id: 'c8-oxides',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao vôi sống CaO khử được đất chua, còn nước và NaOH có chứa oxygen nhưng lại không phải oxide?',
      en: 'Why does quicklime CaO neutralize acidic soil, while NaOH contains oxygen yet is not an oxide?'
    },
    terms: [
      { vi: 'oxide', en: 'oxide' },
      { vi: 'oxide base', en: 'basic oxide' },
      { vi: 'oxide acid', en: 'acidic oxide' },
      { vi: 'oxide lưỡng tính', en: 'amphoteric oxide' },
      { vi: 'oxide trung tính', en: 'neutral oxide' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Oxide và tính chất hoá học', en: 'Oxides and their reactions' }, url: 'https://www.youtube.com/watch?v=PVBd2seFqgY' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Phân loại oxide', en: 'Classifying oxides' }, url: 'https://www.youtube.com/watch?v=bnySDrH9YJ8' },
      { kind: 'video', lang: 'vi', source: 'Ms Hạnh', verified: '2026-12-17', title: { vi: 'Bài giảng oxide', en: 'Lesson on oxides' }, url: 'https://www.youtube.com/watch?v=MW8y2Oy-VEs' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phân loại oxide acid, oxide base và oxide lưỡng tính', en: 'Acidic basic amphoteric and neutral oxides chemistry' },
        url: 'https://www.youtube.com/results?search_query=acidic+basic+amphoteric+neutral+oxides+middle+school+chemistry'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Phản ứng của oxide kim loại với dung dịch acid', en: 'Metal oxide reacting with acid chemistry experiment' },
        url: 'https://www.youtube.com/results?search_query=copper+oxide+hydrochloric+acid+reaction+chemistry'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trên bàn thí nghiệm có hai lọ ghi công thức CaO và NaOH. Cả hai công thức đều có chữ O (nguyên tố oxygen).',
          en: 'Two lab jars are labeled CaO and NaOH. Both chemical formulas contain the letter O (oxygen).'
        },
        prompt: {
          vi: 'Theo định nghĩa oxide là hợp chất của hai nguyên tố trong đó có oxygen, chất nào là oxide?',
          en: 'Since an oxide is a compound of two elements including oxygen, which substance is an oxide?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'CaO gồm 2 nguyên tố Ca và O nên là oxide; NaOH gồm 3 nguyên tố Na, O, H nên không phải oxide.',
            en: 'CaO has 2 elements (Ca and O) so it is an oxide; NaOH has 3 elements (Na, O, H) so it is not.'
          }
        },
        options: [
          { text: { vi: 'Chỉ có CaO', en: 'Only CaO' } },
          { text: { vi: 'Cả CaO và NaOH vì công thức nào có chữ O cũng là oxide', en: 'Both CaO and NaOH because any formula with O is an oxide' } },
          { text: { vi: 'Không chất nào, vì oxide bắt buộc phải ở thể khí như CO₂', en: 'Neither, because oxides must be gases like CO₂' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Oxide chỉ gồm đúng 2 nguyên tố (trong đó có oxygen): CaO có 2 nguyên tố nên là oxide, còn NaOH có 3 nguyên tố (Na, O, H) nên là base.',
          en: 'An oxide has exactly 2 elements including oxygen: CaO has 2 (oxide), while NaOH has 3 (Na, O, H — a base).'
        }
      },
      explore: {
        intro: {
          vi: 'Phân loại từng công thức oxide vào đúng 4 nhóm (oxide base, oxide acid, lưỡng tính, trung tính) và xem phương trình minh hoạ.',
          en: 'Sort each oxide formula into the 4 groups (basic, acidic, amphoteric, neutral) and inspect its reaction.'
        },
        widget: 'c8-oxides/oxide-sort',
        tasks: [
          { id: 't-base', text: { vi: 'Xếp đúng ít nhất một oxide base (như CaO, CuO hoặc Na₂O).', en: 'Sort at least one basic oxide (such as CaO, CuO, or Na₂O).' }, auto: true },
          { id: 't-acid', text: { vi: 'Xếp đúng ít nhất một oxide acid (như CO₂, SO₂ hoặc P₂O₅).', en: 'Sort at least one acidic oxide (such as CO₂, SO₂, or P₂O₅).' }, auto: true },
          { id: 't-special', text: { vi: 'Xếp đúng một oxide lưỡng tính (Al₂O₃, ZnO) hoặc trung tính (CO, NO).', en: 'Sort one amphoteric (Al₂O₃, ZnO) or neutral oxide (CO, NO).' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Theo tính chất hoá học, oxide chia thành 4 loại: oxide base, oxide acid, oxide lưỡng tính và oxide trung tính.', en: 'By chemical behavior, oxides fall into 4 types: basic, acidic, amphoteric, and neutral.' },
                alt: { vi: 'Sơ đồ bốn nhóm oxide kèm ví dụ CaO, CO2, Al2O3 và CO.', en: 'Four oxide groups with examples CaO, CO2, Al2O3, and CO.' },
                svg: picFourTypes
              },
              {
                text: { vi: 'Oxide base tác dụng với dung dịch acid, còn oxide acid tác dụng với dung dịch base tạo muối và nước.', en: 'Basic oxides react with acids, and acidic oxides react with bases, forming salt and water.' },
                alt: { vi: 'Thí nghiệm bột CuO đen tan trong HCl tạo dung dịch CuCl2 xanh lam: CuO + 2HCl -> CuCl2 + H2O.', en: 'Black CuO powder dissolving in HCl to give blue CuCl2 solution: CuO + 2HCl -> CuCl2 + H2O.' },
                svg: picLab
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"CO là oxide của phi kim nên là oxide acid."** Sai! Trong KHTN 8, CO và NO không tác dụng với dung dịch acid lẫn base nên thuộc nhóm **oxide trung tính**. Ngoài ra nhiều oxide (CuO, Fe₂O₃) không tan trong nước.',
              en: '**"CO is a non-metal oxide, so it must be acidic."** Wrong! CO and NO react with neither acids nor bases, making them **neutral oxides**. Also, many oxides (CuO, Fe₂O₃) are insoluble in water.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Thí nghiệm hoà tan CuO trong dung dịch HCl hay H₂SO₄ loãng và điều chế khí CO₂, SO₂ chỉ thực hiện tại phòng thí nghiệm nhà trường dưới sự hướng dẫn của giáo viên, đeo kính bảo hộ.',
              en: '**Lab safety:** Dissolving CuO in HCl or dilute H₂SO₄ and generating CO₂ or SO₂ must only be done in a school lab under teacher supervision with safety goggles.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8ox-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cho 4 chất: Al₂O₃, CO, SO₂, CaO. Oxide nào tác dụng được với CẢ dung dịch acid lẫn dung dịch base?',
                en: 'Given Al₂O₃, CO, SO₂, and CaO, which oxide reacts with BOTH acid and base solutions?'
              },
              explain: {
                vi: 'Al₂O₃ (và ZnO) là oxide lưỡng tính nên tác dụng được với cả dung dịch acid và dung dịch base tạo muối và nước.',
                en: 'Al₂O₃ (like ZnO) is an amphoteric oxide, so it reacts with both acid and base solutions to form salt and water.'
              },
              options: [
                {
                  text: { vi: 'Al₂O₃ (oxide lưỡng tính)', en: 'Al₂O₃ (amphoteric oxide)' },
                  feedback: { vi: 'Chính xác: Al₂O₃ là oxide lưỡng tính tiêu biểu trong SGK.', en: 'Exact: Al₂O₃ is a classic amphoteric oxide.' },
                  correct: true
                },
                {
                  text: { vi: 'CO, vì carbon monoxide thuộc nhóm oxide trung tính đa năng', en: 'CO, because neutral carbon monoxide reacts with everything' },
                  feedback: { vi: 'Ngược lại: oxide trung tính (CO, NO) không tác dụng với acid lẫn base.', en: 'Opposite: neutral oxides (CO, NO) react with neither acids nor bases.' }
                },
                {
                  text: { vi: 'CaO, vì vôi sống có thể tác dụng mạnh với cả HCl lẫn NaOH', en: 'CaO, because quicklime reacts strongly with both HCl and NaOH' },
                  feedback: { vi: 'CaO là oxide base nên chỉ tác dụng với acid, không tác dụng với dung dịch base NaOH.', en: 'CaO is a basic oxide, so it reacts with acids, not with NaOH.' }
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
            vi: 'Sơ đồ tổng kết: oxide gồm 2 nguyên tố có oxygen; oxide base cộng acid và oxide acid cộng base đều tạo muối và nước.',
            en: 'Summary map: oxides have 2 elements with oxygen; basic oxide + acid and acidic oxide + base both yield salt and water.'
          }
        },
        keyPoints: [
          { text: { vi: 'Oxide là hợp chất của 2 nguyên tố, trong đó có oxygen.', en: 'An oxide has 2 elements, one of which is oxygen.' }, svg: picHook, alt: { vi: 'So sánh CaO là oxide và NaOH không phải oxide.', en: 'Comparing CaO (oxide) with NaOH (not an oxide).' } },
          { text: { vi: '4 loại oxide: base, acid, lưỡng tính và trung tính.', en: 'Four oxide types: basic, acidic, amphoteric, and neutral.' }, svg: picFourTypes, alt: { vi: 'Bốn nhóm phân loại oxide.', en: 'Four classes of oxides.' } },
          { text: { vi: 'Oxide base + acid và oxide acid + base đều tạo muối, nước.', en: 'Basic oxide + acid and acidic oxide + base make salt and water.' }, svg: picLab, alt: { vi: 'CuO tác dụng với HCl tạo dung dịch CuCl2 màu xanh lam.', en: 'CuO reacting with HCl to form blue CuCl2 solution.' } }
        ],
        links: [
          {
            lesson: 'c8-acids-bases',
            note: {
              vi: 'Bài Acid – Base dạy cách nhận biết dung dịch acid và base; Bài 10 dùng chính phản ứng với acid và base để phân loại 4 nhóm oxide.',
              en: 'Acids & Bases introduced acidic and basic solutions; Lesson 10 uses reactions with acids and bases to classify the 4 oxide types.'
            }
          },
          {
            lesson: 'c8-conservation',
            note: {
              vi: 'Quy tắc cân bằng nguyên tử hai vế ở Bài 5 giúp viết đúng hệ số các phương trình tạo oxide như 4Al + 3O₂ → 2Al₂O₃ hay 4P + 5O₂ → 2P₂O₅.',
              en: 'Balancing atom counts from Lesson 5 lets you write balanced oxide synthesis equations like 4Al + 3O₂ → 2Al₂O₃.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8ox-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với Bài 5 (cân bằng phương trình): khi đốt cháy phosphorus (P) trong khí oxygen tạo diphosphorus pentoxide (P₂O₅), phương trình hoá học cân bằng đúng là gì?',
              en: 'Connecting to Lesson 5 (balancing): burning phosphorus (P) in oxygen to form P₂O₅ gives which balanced chemical equation?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối cân bằng phương trình 4Al + 3O2 -> 2Al2O3 với phản ứng tạo oxide 4P + 5O2 -> 2P2O5.',
                en: 'Diagram linking balanced equation 4Al + 3O2 -> 2Al2O3 to oxide synthesis 4P + 5O2 -> 2P2O5.'
              }
            },
            explain: {
              vi: '4P + 5O₂ → 2P₂O₅ có đúng 4 nguyên tử P và 10 nguyên tử O ở mỗi vế.',
              en: '4P + 5O₂ → 2P₂O₅ has exactly 4 P atoms and 10 O atoms on each side.'
            },
            options: [
              {
                text: { vi: '4P + 5O₂ → 2P₂O₅', en: '4P + 5O₂ → 2P₂O₅' },
                feedback: { vi: 'Chuẩn xác: mỗi vế đều có 4 P và 10 O.', en: 'Spot on: 4 P and 10 O atoms on each side.' },
                correct: true
              },
              {
                text: { vi: '2P + 5O₂ → P₂O₅, vì bên phải có 2 nguyên tử P và 5 nguyên tử O', en: '2P + 5O₂ → P₂O₅, matching 2 P and 5 O on the right' },
                feedback: { vi: '5O₂ có tới 10 nguyên tử O, còn vế phải mới có 5 nguyên tử O (chưa cân bằng).', en: '5O₂ has 10 O atoms, while P₂O₅ only has 5 O atoms.' }
              },
              {
                text: { vi: 'P + O₂ → P₂O₅, vì chỉ cần ghép đúng công thức hai chất ban đầu', en: 'P + O₂ → P₂O₅, simply combining the starting formulas' },
                feedback: { vi: 'Đó mới là sơ đồ chưa cân bằng hệ số nguyên tử hai vế.', en: 'That is only an unbalanced skeleton equation.' }
              }
            ]
          },
          {
            id: 'c8ox-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Bạn Hùng liệt kê 4 oxide: "CaO, H₂SO₄, SO₂, Fe₂O₃" rồi nói tất cả đều là oxide vì đều có nguyên tố O. Hùng sai ở chất nào?',
              en: 'Hung lists "CaO, H₂SO₄, SO₂, Fe₂O₃" and claims all four are oxides because each contains O. Which formula is wrong?'
            },
            explain: {
              vi: 'H₂SO₄ gồm 3 nguyên tố (H, S, O) nên là acid chứ không phải oxide; 3 chất còn lại đều chỉ có 2 nguyên tố gồm oxygen.',
              en: 'H₂SO₄ contains 3 elements (H, S, O), so it is an acid rather than an oxide; the other three each have 2 elements including oxygen.'
            },
            options: [
              {
                text: { vi: 'H₂SO₄ (gồm 3 nguyên tố H, S, O nên là acid)', en: 'H₂SO₄ (has 3 elements H, S, O — it is an acid)' },
                feedback: { vi: 'Rất tinh ý: oxide chỉ được gồm đúng 2 nguyên tố.', en: 'Sharp catch: an oxide must have exactly 2 elements.' },
                correct: true
              },
              {
                text: { vi: 'Fe₂O₃, vì công thức có tới 5 nguyên tử nên vượt quá quy định của oxide', en: 'Fe₂O₃, because 5 total atoms exceeds the limit for an oxide' },
                feedback: { vi: 'Fe₂O₃ chỉ gồm 2 nguyên tố là Fe và O nên vẫn là oxide (iron(III) oxide).', en: 'Fe₂O₃ has only 2 elements (Fe and O), so it is an oxide.' }
              },
              {
                text: { vi: 'SO₂, vì sulfur là phi kim nên không thể tạo thành oxide như kim loại', en: 'SO₂, because non-metal sulfur cannot form an oxide like metals do' },
                feedback: { vi: 'Cả kim loại và phi kim đều tạo oxide; SO₂ là oxide acid.', en: 'Both metals and non-metals form oxides; SO₂ is an acidic oxide.' }
              }
            ]
          },
          {
            id: 'c8ox-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu sục từ từ khí CO₂ vào ống nghiệm đựng nước vôi trong Ca(OH)₂ (trong phòng thí nghiệm), hiện tượng ban đầu quan sát được là gì?',
              en: 'If CO₂ gas is bubbled slowly into a test tube of clear limewater Ca(OH)₂ in the school lab, what happens first?'
            },
            explain: {
              vi: 'Oxide acid CO₂ tác dụng với dung dịch base Ca(OH)₂ tạo muối không tan CaCO₃ làm dung dịch vẩn đục trắng: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.',
              en: 'Acidic oxide CO₂ reacts with Ca(OH)₂ to form insoluble CaCO₃, turning the solution cloudy white: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O.'
            },
            options: [
              {
                text: { vi: 'Nước vôi trong bị vẩn đục trắng do tạo CaCO₃ không tan', en: 'Limewater turns cloudy white as insoluble CaCO₃ forms' },
                feedback: { vi: 'Đúng rồi: đây là phản ứng đặc trưng của oxide acid CO₂ với dung dịch base.', en: 'Right: this is the classic test for acidic oxide CO₂ with limewater.' },
                correct: true
              },
              {
                text: { vi: 'Dung dịch chuyển ngay sang màu xanh lam đậm giống như khi hoà tan bột CuO', en: 'The solution turns deep blue just like when dissolving black CuO powder' },
                feedback: { vi: 'Màu xanh lam là đặc trưng của muối đồng (Cu²⁺), còn CaCO₃ tạo vẩn đục màu trắng.', en: 'Blue is typical of copper(II) salts; CaCO₃ forms a white cloudiness.' }
              },
              {
                text: { vi: 'Không có hiện tượng gì vì khí CO₂ là oxide trung tính không phản ứng với base', en: 'Nothing happens because CO₂ is a neutral oxide that ignores bases' },
                feedback: { vi: 'CO mới là oxide trung tính; còn CO₂ là oxide acid nên phản ứng ngay với Ca(OH)₂.', en: 'CO is neutral, whereas CO₂ is an acidic oxide that reacts readily with Ca(OH)₂.' }
              }
            ]
          },
          {
            id: 'c8ox-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Theo quy tắc gọi tên SGK KHTN 8, công thức Fe₂O₃ (sắt hoá trị III) được gọi tên đúng là gì?',
              en: 'Following IUPAC naming in Grade 8 Science, what is the correct name of Fe₂O₃ (iron with valence III)?'
            },
            explain: {
              vi: 'Sắt là kim loại nhiều hoá trị (II và III) nên phải ghi kèm hoá trị trong ngoặc: iron(III) oxide.',
              en: 'Iron has multiple valences (II and III), so its valence is written in parentheses: iron(III) oxide.'
            },
            options: [
              {
                text: { vi: 'Iron(III) oxide', en: 'Iron(III) oxide' },
                feedback: { vi: 'Chính xác: kim loại nhiều hoá trị luôn kèm hoá trị (III) trong ngoặc.', en: 'Exact: metals with multiple valences include (III) in parentheses.' },
                correct: true
              },
              {
                text: { vi: 'Iron(II) oxide, vì có chỉ số 2 đứng ngay sau kí hiệu Fe', en: 'Iron(II) oxide, because of the subscript 2 after Fe' },
                feedback: { vi: 'Số 2 là số nguyên tử Fe, không phải hoá trị; hoá trị sắt trong Fe₂O₃ là III.', en: '2 is the atom count, not the valence; iron has valence III in Fe₂O₃.' }
              },
              {
                text: { vi: 'Iron oxide, không cần ghi hoá trị vì chỉ có một loại gỉ sắt duy nhất', en: 'Iron oxide without a valence, since iron forms only one oxide' },
                feedback: { vi: 'Sắt có cả FeO (iron(II) oxide) và Fe₂O₃ (iron(III) oxide) nên bắt buộc ghi hoá trị.', en: 'Iron forms both FeO and Fe₂O₃, so specifying the valence is required.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng tính chất hoá học của oxide base và oxide acid vào khử chua đất trồng, tẩy gỉ sắt và hiểu nguyên nhân mưa acid.',
          en: 'Apply basic and acidic oxide properties to soil liming, rust removal, and understanding acid rain.'
        },
        questions: [
          {
            id: 'c8ox-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Bà con nông dân thường rắc vôi sống (CaO) hoặc vôi bột để khử chua cho đất trồng trọt có pH thấp. Cơ sở hoá học của việc làm này là gì?',
              en: 'Farmers spread quicklime (CaO) to neutralize acidic farmland with low pH. What is the chemical basis for this?'
            },
            explain: {
              vi: 'CaO là oxide base (khi gặp ẩm trong đất còn tạo base Ca(OH)₂), tác dụng trung hoà các acid trong đất chua tạo muối và nước, giúp tăng pH đất.',
              en: 'CaO is a basic oxide (forming basic Ca(OH)₂ with soil moisture) that neutralizes soil acids to salt and water, raising pH.'
            },
            options: [
              {
                text: { vi: 'CaO là oxide base giúp trung hoà acid trong đất chua', en: 'CaO is a basic oxide that neutralizes soil acids' },
                feedback: { vi: 'Chuẩn xác: phản ứng giữa oxide base và acid làm giảm độ chua của đất.', en: 'Spot on: basic oxide reacting with acid reduces soil acidity.' },
                correct: true
              },
              {
                text: { vi: 'CaO là oxide acid nên hút hết hơi nước và hạ pH đất xuống thấp hơn nữa', en: 'CaO is an acidic oxide that lowers soil pH even further' },
                feedback: { vi: 'CaO là oxide base, không phải oxide acid, và mục đích là tăng pH đất chua.', en: 'CaO is a basic oxide used to raise, not lower, acidic soil pH.' }
              },
              {
                text: { vi: 'CaO là oxide trung tính chỉ trộn vào đất cho tơi xốp chứ không phản ứng', en: 'CaO is a neutral oxide that only loosens soil without reacting' },
                feedback: { vi: 'CaO phản ứng hoá học trực tiếp với nước và acid trong đất chua.', en: 'CaO reacts chemically with water and acids in acidic soil.' }
              }
            ]
          },
          {
            id: 'c8ox-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khí thải nhà máy chưa xử lí có chứa nhiều sulfur dioxide (SO₂) và nitrogen dioxide (NO₂) là nguyên nhân chính gây ra hiện tượng môi trường nào?',
              en: 'Untreated factory exhaust containing sulfur dioxide (SO₂) and nitrogen dioxide (NO₂) is a major cause of which environmental issue?'
            },
            explain: {
              vi: 'SO₂ và NO₂ là các oxide acid, kết hợp với hơi nước trong khí quyển tạo ra mưa acid ăn mòn công trình và hại cây trồng.',
              en: 'SO₂ and NO₂ are acidic oxides that combine with atmospheric water to form acid rain.'
            },
            options: [
              {
                text: { vi: 'Mưa acid do các oxide acid hoà tan trong nước mưa', en: 'Acid rain as acidic oxides dissolve in rainwater' },
                feedback: { vi: 'Chính xác: vì thế khí thải công nghiệp cần được xử lí bằng dung dịch kiềm trước khi thải ra ngoài.', en: 'Exact: industrial flue gases are scrubbed with bases before release.' },
                correct: true
              },
              {
                text: { vi: 'Nước mưa biến thành dung dịch base có pH lớn hơn 10 trên diện rộng', en: 'Rainwater turning into a strong basic solution with pH above 10' },
                feedback: { vi: 'SO₂ và NO₂ là oxide acid nên làm giảm pH nước mưa (tính acid), không phải tính base.', en: 'SO₂ and NO₂ are acidic oxides, lowering rainwater pH rather than raising it.' }
              },
              {
                text: { vi: 'Tăng lượng oxygen tinh khiết trong không khí giúp cây quang hợp mạnh hơn', en: 'Increasing pure oxygen in the air so plants photosynthesize faster' },
                feedback: { vi: 'SO₂ và NO₂ là khí độc hại gây ô nhiễm và mưa acid, không cung cấp oxygen cho cây.', en: 'SO₂ and NO₂ are pollutants causing acid rain, not oxygen sources.' }
              }
            ]
          },
          {
            id: 'c8ox-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Trong công nghiệp, người ta dùng dung dịch hydrochloric acid (HCl) để tẩy lớp gỉ sắt (Fe₂O₃) bám trên bề mặt thép. Hãy giải thích vì sao cách này có hiệu quả và viết phương trình hoá học cân bằng.',
              en: 'Industry uses hydrochloric acid (HCl) to remove iron rust (Fe₂O₃) from steel surfaces. Explain why this works and write the balanced chemical equation.'
            },
            explain: {
              vi: 'Fe₂O₃ là oxide base nên tác dụng với dung dịch acid HCl tạo thành muối tan FeCl₃ và nước: Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O.',
              en: 'Fe₂O₃ is a basic oxide that reacts with HCl to form soluble FeCl₃ salt and water: Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O.'
            },
            model: {
              vi: 'Lớp gỉ sắt Fe₂O₃ là một oxide base nên phản ứng được với dung dịch acid HCl tạo thành muối iron(III) chloride (tan trong nước) và nước, làm sạch bề mặt thép. Phương trình cân bằng: Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O.',
              en: 'Iron rust Fe₂O₃ is a basic oxide, so it reacts with HCl acid to form water-soluble iron(III) chloride and water, cleaning the steel. Balanced equation: Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O.'
            },
            points: [
              { vi: 'Nêu Fe₂O₃ là oxide base tác dụng với acid HCl tạo muối tan và nước', en: 'States Fe₂O₃ is a basic oxide reacting with HCl to form soluble salt and water' },
              { vi: 'Viết đúng phương trình cân bằng: Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O', en: 'Writes the balanced equation Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8ox-r1',
            front: { vi: 'Oxide là gì? Vì sao NaOH và H₂SO₄ không phải oxide?', en: 'What is an oxide? Why are NaOH and H₂SO₄ not oxides?' },
            back: { vi: 'Oxide là hợp chất của đúng 2 nguyên tố, trong đó có oxygen. NaOH và H₂SO₄ đều có 3 nguyên tố.', en: 'An oxide has exactly 2 elements including oxygen. NaOH and H₂SO₄ each have 3 elements.' }
          },
          {
            id: 'c8ox-r2',
            front: { vi: 'Kể tên 4 loại oxide theo tính chất hoá học và mỗi loại 1 ví dụ.', en: 'Name the 4 chemical classes of oxides with 1 example each.' },
            back: { vi: 'Oxide base (CaO), oxide acid (CO₂), oxide lưỡng tính (Al₂O₃), oxide trung tính (CO).', en: 'Basic (CaO), acidic (CO₂), amphoteric (Al₂O₃), and neutral (CO).' }
          },
          {
            id: 'c8ox-r3',
            front: { vi: 'Oxide base tác dụng với dung dịch acid tạo ra những sản phẩm nào?', en: 'What products form when a basic oxide reacts with an acid solution?' },
            back: { vi: 'Tạo thành muối và nước (ví dụ: CuO + 2HCl → CuCl₂ + H₂O).', en: 'Salt and water (e.g., CuO + 2HCl → CuCl₂ + H₂O).' }
          },
          {
            id: 'c8ox-r4',
            front: { vi: 'Oxide acid tác dụng với dung dịch base tạo ra gì? Nêu 1 ví dụ.', en: 'What forms when an acidic oxide reacts with a base solution? Give 1 example.' },
            back: { vi: 'Tạo thành muối và nước (ví dụ: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O).', en: 'Salt and water (e.g., Ca(OH)₂ + CO₂ → CaCO₃ + H₂O).' }
          },
          {
            id: 'c8ox-r5',
            front: { vi: 'Phân biệt oxide lưỡng tính và oxide trung tính.', en: 'Contrast amphoteric oxides and neutral oxides.' },
            back: { vi: 'Lưỡng tính (Al₂O₃, ZnO) tác dụng với CẢ acid và base; trung tính (CO, NO) KHÔNG tác dụng với acid lẫn base.', en: 'Amphoteric (Al₂O₃, ZnO) react with BOTH acids and bases; neutral (CO, NO) react with NEITHER.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
