/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 11 (Muối). Tự soạn 100%. */
(function (root) {
  'use strict';
  var svg = root.KL.svg, T = svg.t, card = svg.card, arrow = svg.arrow;

  /** One label in the same words for both languages (formulas): one line, no language class. */
  function N(x, y, text, fill, size, anchor) { return T(x, y, text, text, { size: size || 22, weight: 800, fill: fill, anchor: anchor }); }
  /** Two-language label, VI 23 and EN 18 unless a size is given. */
  function L(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill }); }

  /* 1. Hook: HCl -> NaCl with "?" in place of H⁺, and a piece of salt crystal: 3 Na⁺ and 3 Cl⁻ that alternate in rows and columns */
  function ion(col, row) {
    var na = (col + row) % 2 === 0, x = 240 + 58 * col, y = 58 + 58 * row;
    return '<g class="' + (na ? 'ion-na' : 'ion-cl') + '"><circle cx="' + x + '" cy="' + y + '" r="27" fill="' + (na ? '#bfdbfe' : '#bbf7d0') + '" stroke="' + (na ? '#2563eb' : '#16a34a') + '" stroke-width="2"/>' +
      N(x, y + 7, na ? 'Na⁺' : 'Cl⁻', '#0f172a', 21) + '</g>';
  }
  var picHook = card(
    '<rect x="10" y="12" width="184" height="150" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
    N(52, 64, 'HCl', '#0f172a', 24) + arrow(86, 56, 112, 56, '#334155', 4) + N(152, 64, 'NaCl', '#0f172a', 24) +
    N(52, 124, 'H⁺', '#b91c1c', 24) + arrow(86, 116, 112, 116, '#334155', 4) + N(152, 126, '?', '#b45309', 30) +
    ion(0, 0) + ion(1, 0) + ion(2, 0) + ion(0, 1) + ion(1, 1) + ion(2, 1) +
    L(102, 190, 'Cái gì thay H⁺?', 'What replaces H⁺?', '#b45309') +
    L(298, 190, 'Hạt muối ăn', 'Table salt', '#15803d'),
    228
  );

  /* 2. Why chain 1: iron nail in blue CuSO₄ solution -> pale-green FeSO₄ and a red-brown coat of Cu */
  var picIronNail = card(
    /* Left beaker */
    '<rect x="48" y="22" width="84" height="106" rx="12" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="52" y="56" width="76" height="68" rx="8" fill="#38bdf8"/>' +
    '<rect x="80" y="8" width="20" height="8" rx="2" fill="#64748b"/>' +
    '<rect x="85" y="16" width="10" height="90" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>' +
    N(90, 154, 'Fe + CuSO₄', '#0369a1') +
    arrow(146, 74, 246, 74, '#0284c7', 4) +
    /* Right beaker */
    '<rect x="270" y="22" width="84" height="106" rx="12" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="274" y="56" width="76" height="68" rx="8" fill="#bbf7d0"/>' +
    '<rect x="302" y="8" width="20" height="8" rx="2" fill="#64748b"/>' +
    '<rect x="307" y="16" width="10" height="40" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>' +
    '<rect x="305" y="56" width="14" height="50" rx="4" fill="#c2410c" stroke="#7c2d12" stroke-width="1.5"/>' +
    L(312, 154, 'FeSO₄ + Cu đỏ', 'FeSO₄ + red Cu', '#9a3412', 22) +
    /* Equation bar */
    '<rect x="20" y="194" width="360" height="42" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>' +
    N(200, 223, 'Fe + CuSO₄ → FeSO₄ + Cu', '#1d4ed8'),
    248
  );

  /* 3. Why chain 2: four ways to a salt; each arrow carries the other reactant (Hình 11.2, SGK tr. 52) */
  function source(x, y, fill, stroke, vi, en, other) {
    var up = y < 100, left = x < 100;
    return '<rect x="' + x + '" y="' + y + '" width="154" height="62" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
      (vi === en ? N(x + 77, y + 39, vi, '#0f172a', 23) : L(x + 77, y + 27, vi, en, '#0f172a')) +
      arrow(left ? 118 : 282, up ? 76 : 204, left ? 148 : 252, up ? 106 : 172, '#334155', 4) +
      N(left ? 100 : 300, up ? 108 : 188, other, '#334155', 21, left ? 'end' : 'start');
  }
  var picRelation = card(
    source(10, 12, '#fee2e2', '#dc2626', 'Oxide base', 'Basic oxide', '+ acid') +
    source(236, 12, '#fef3c7', '#d97706', 'Oxide acid', 'Acidic oxide', '+ base') +
    source(10, 206, '#dbeafe', '#2563eb', 'Base', 'Base', '+ acid') +
    source(236, 206, '#ede9fe', '#7c3aed', 'Acid', 'Acid', '+ base') +
    '<rect x="138" y="110" width="124" height="58" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>' +
    L(200, 136, 'Muối', 'Salt', '#14532d', 25),
    280
  );

  /* 4. Summary figure: soluble ions on the left, two insoluble salts on the right (no AgCl / BaSO₄: c8sa-a1 asks about a precipitate) */
  function beaker(x, water, solid) {
    return '<rect x="' + (x + 2) + '" y="164" width="44" height="42" fill="' + water + '"/><path d="M' + x + ',146 V206 H' + (x + 48) + ' V146" fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>' + solid;
  }
  var picSummary = card(
    '<rect x="12" y="10" width="376" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    L(200, 36, 'Muối: Kim loại + Gốc acid', 'Salt: Metal + Acid radical', '#1d4ed8') +
    '<rect x="10" y="82" width="184" height="138" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    L(102, 108, 'Dễ tan (t)', 'Soluble (t)', '#15803d') +
    beaker(26, '#bae6fd', '') + N(134, 168, 'NO₃⁻', '#1e293b') + N(134, 200, 'Na⁺, K⁺', '#1e293b') +
    '<rect x="206" y="82" width="184" height="138" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>' +
    L(298, 108, 'Không tan (k)', 'Insoluble (k)', '#be123c') +
    beaker(216, '#e0f2fe', '<ellipse cx="240" cy="199" rx="17" ry="5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>') + N(328, 168, 'CaCO₃', '#1e293b') + N(328, 200, 'Ca₃(PO₄)₂', '#1e293b'),
    230
  );

  /* 5. Connect figure (c8sa-p1): the powder and the water before mixing; the result is only a "?" */
  var picConnect = card(
    '<path d="M28,132 Q88,60 148,132 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>' +
    N(88, 164, '5 g CaSO₄', '#0f172a') +
    arrow(164, 90, 218, 90, '#0369a1', 5) +
    '<rect x="238" y="56" width="124" height="76" fill="#e0f2fe"/>' +
    '<path d="M238,26 V132 H362 V26" fill="none" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>' +
    N(300, 104, '?', '#b91c1c', 38) +
    L(300, 164, '100 g nước', '100 g water', '#0369a1'),
    200
  );

  root.KL.registerLesson({
    id: 'c8-salts',
    version: 2,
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
            vi: 'Bên trái: HCl thành NaCl, H⁺ thành dấu hỏi. Bên phải: mẩu tinh thể muối ăn có 3 ion Na⁺ và 3 ion Cl⁻ xếp xen kẽ.',
            en: 'Left: HCl becomes NaCl, H⁺ becomes a question mark. Right: a piece of table salt crystal with 3 Na⁺ and 3 Cl⁻ ions that alternate.'
          }
        },
        options: [
          { text: { vi: 'Ion kim loại hoặc ion ammonium NH₄⁺', en: 'A metal ion or the ammonium ion NH₄⁺' } },
          { text: { vi: 'Nhóm hydroxide OH⁻ của một base', en: 'The hydroxide group OH⁻ of a base' } },
          { text: { vi: 'Nguyên tử oxygen của nước', en: 'An oxygen atom from water' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Muối gồm ion kim loại (hoặc ion NH₄⁺) liên kết với gốc acid; vì thế NaCl, CaCO₃ hay NH₄NO₃ đều là muối.',
          en: 'A salt pairs a metal ion (or NH₄⁺) with an acid radical, so NaCl, CaCO₃, and NH₄NO₃ are all salts.'
        }
      },
      explore: {
        intro: {
          vi: 'Ghép ion kim loại với gốc acid để lập công thức, đọc tên và tra tính tan theo Bảng 11.3. Trước mỗi lần ghép, đoán xem muối có tan không.',
          en: 'Combine a metal ion with an acid radical to get the formula, the name and the solubility from Table 11.3. Before each one, predict whether the salt dissolves.'
        },
        widget: 'c8-salts/salt-builder',
        tasks: [
          { id: 't-agcl', text: { vi: 'Ghép Ca²⁺ với =CO₃ rồi xem muối này tan hay không.', en: 'Combine Ca²⁺ with =CO₃ and see whether the salt dissolves.' }, auto: true },
          { id: 't-baso4', text: { vi: 'Ghép Ca²⁺ với =SO₄ rồi so tính tan với muối vừa ghép.', en: 'Combine Ca²⁺ with =SO₄ and compare its solubility with the last salt.' }, auto: true },
          { id: 't-naco3', text: { vi: 'Ghép Na⁺ với =CO₃: muối carbonate này có tan không?', en: 'Combine Na⁺ with =CO₃: does this carbonate dissolve?' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Muối tác dụng với kim loại mạnh hơn; với acid, base, muối khác thì cần tạo kết tủa hoặc chất khí.', en: 'Salts react with more reactive metals; with acids, bases or other salts, a precipitate or a gas must form.' },
                alt: { vi: 'Đinh sắt trong dung dịch CuSO₄ xanh lam; sau đó đinh có lớp đồng đỏ và dung dịch lục nhạt; phương trình Fe + CuSO₄ → FeSO₄ + Cu.', en: 'An iron nail in blue CuSO₄ solution; later the nail has a red copper coat and the solution is pale green; equation Fe + CuSO₄ → FeSO₄ + Cu.' },
                svg: picIronNail
              },
              {
                text: { vi: 'Oxide base và base tác dụng với acid tạo muối. Oxide acid và acid tác dụng với base cũng tạo muối.', en: 'Basic oxides and bases react with acids to form salts. Acidic oxides and acids react with bases to form salts too.' },
                alt: { vi: 'Bốn ô oxide base, oxide acid, base, acid; mũi tên từ mỗi ô chỉ vào ô muối ở giữa, có ghi chất tác dụng.', en: 'Four boxes, basic oxide, acidic oxide, base and acid, each with an arrow to salt in the middle, labelled with the other reactant.' },
                svg: picRelation
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Kim loại nào cũng đẩy được kim loại khác khỏi muối."** Sai! Phải là kim loại mạnh hơn và không phản ứng với nước: Fe đẩy được Cu khỏi CuSO₄, còn Cu không đẩy được Fe khỏi FeSO₄.',
              en: '**"Any metal can displace another from a salt solution."** Wrong! It must be more reactive and must not react with water: Fe displaces Cu from CuSO₄, while Cu cannot displace Fe from FeSO₄.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** Muối CuSO₄, AgNO₃, BaCl₂ đều độc hoặc gây bỏng; chỉ thầy cô thao tác trong phòng thí nghiệm, đeo kính, găng tay. Không chạm tay, không nếm hoá chất để nhận biết. Gặp lọ mất nhãn: không mở, báo thầy cô.',
              en: '**Safety:** CuSO₄, AgNO₃ and BaCl₂ are toxic or burn skin; only teachers handle them, in the lab, with goggles and gloves. Never touch or taste a chemical to identify it. Unlabelled bottle: leave it closed and tell the teacher.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8sa-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Magnesium (Mg) có hoá trị II, gốc nitrate −NO₃ có hoá trị I. Muối magnesium nitrate có công thức nào?',
                en: 'Magnesium (Mg) has valence II and the nitrate radical −NO₃ has valence I. What is the formula of magnesium nitrate?'
              },
              explain: {
                vi: 'Theo quy tắc hoá trị, 1 × II = 2 × I, nên công thức là Mg(NO₃)₂. Theo quy tắc gọi tên SGK KHTN 8, đọc tên kim loại rồi tên gốc acid: magnesium nitrate.',
                en: 'By the valence rule, 1 × II = 2 × I, so the formula is Mg(NO₃)₂. By the naming rule in the Grade 8 Science textbook, say the metal first, then the acid radical: magnesium nitrate.'
              },
              options: [
                {
                  text: { vi: 'Mg(NO₃)₂', en: 'Mg(NO₃)₂' },
                  feedback: { vi: 'Đúng. 1 × II = 2 × I, nên một Mg đi với hai gốc NO₃.', en: 'Right. 1 × II = 2 × I, so one Mg goes with two NO₃ radicals.' },
                  correct: true
                },
                {
                  text: { vi: 'MgNO₃', en: 'MgNO₃' },
                  feedback: { vi: 'Một gốc NO₃ chỉ có hoá trị I, chưa đủ cho Mg hoá trị II.', en: 'One NO₃ radical has valence I, which is not enough for Mg with valence II.' }
                },
                {
                  text: { vi: 'Mg₂NO₃', en: 'Mg₂NO₃' },
                  feedback: { vi: 'Đặt ngược chỉ số rồi: 2 × II không bằng 1 × I.', en: 'The subscript is on the wrong part: 2 × II does not equal 1 × I.' }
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
            vi: 'Sơ đồ tổng kết: muối gồm kim loại và gốc acid; cốc dễ tan ghi NO₃⁻, Na⁺, K⁺; cốc không tan ghi CaCO₃, Ca₃(PO₄)₂.',
            en: 'Summary map: a salt is a metal and an acid radical; the soluble beaker lists NO₃⁻, Na⁺, K⁺; the insoluble beaker lists CaCO₃, Ca₃(PO₄)₂.'
          }
        },
        keyPoints: [
          { text: { vi: 'Muối gồm ion kim loại (hoặc NH₄⁺) và gốc acid.', en: 'Salts combine a metal (or NH₄⁺) ion with an acid radical.' }, svg: picHook, alt: { vi: 'Cấu tạo muối ăn NaCl.', en: 'Composition of NaCl salt.' } },
          { text: { vi: 'Mọi muối NO₃⁻, Na⁺, K⁺ đều tan; nhiều muối carbonate không tan.', en: 'All NO₃⁻, Na⁺, K⁺ salts dissolve; many carbonates do not.' }, svg: picSummary, alt: { vi: 'Nhóm muối dễ tan và nhóm muối không tan.', en: 'Soluble salts and insoluble salts.' } },
          { text: { vi: 'Muối phản ứng với kim loại, acid, base và muối khác.', en: 'Salts react with metals, acids, bases, and other salts.' }, svg: picIronNail, alt: { vi: 'Phản ứng của sắt với dung dịch CuSO₄.', en: 'Iron reacting with CuSO₄ solution.' } }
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
              vi: 'Nối với Bài 4 (độ tan): 100 g nước hoà tan được chưa tới 1 g CaSO₄. Cho 5 g CaSO₄ vào 100 g nước, khuấy kĩ rồi để yên. Điều gì xảy ra?',
              en: 'Link to Lesson 4 (solubility): 100 g of water dissolves less than 1 g of CaSO₄. Stir 5 g of CaSO₄ well into 100 g of water, then let it stand. What happens?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: '5 g bột CaSO₄ và một cốc 100 g nước, trong cốc có dấu hỏi.',
                en: '5 g of CaSO₄ powder and a beaker with 100 g of water and a question mark.'
              }
            },
            explain: {
              vi: 'Bảng 11.3 ghi CaSO₄ là chất ít tan (i). Khi nước đã bão hoà, phần còn lại không tan nữa mà lắng xuống.',
              en: 'Table 11.3 lists CaSO₄ as slightly soluble (i). Once the water is saturated, the rest does not dissolve and settles.'
            },
            options: [
              {
                text: { vi: 'Phần lớn CaSO₄ lắng xuống đáy', en: 'Most of the CaSO₄ settles' },
                feedback: { vi: 'Đúng. Chưa tới 1 g tan, nên còn hơn 4 g lắng xuống.', en: 'Right. Less than 1 g dissolves, so more than 4 g settles.' },
                correct: true
              },
              {
                text: { vi: 'Toàn bộ CaSO₄ tan hết vào nước', en: 'All of the CaSO₄ dissolves' },
                feedback: { vi: '5 g nhiều hơn lượng mà 100 g nước hoà tan được. Khuấy kĩ chỉ giúp tan nhanh hơn.', en: '5 g is more than 100 g of water can dissolve. Stirring only makes dissolving faster.' }
              },
              {
                text: { vi: 'Nước không hoà tan chút CaSO₄ nào', en: 'None of the CaSO₄ dissolves' },
                feedback: { vi: 'Trông thì giống vậy, nhưng "ít tan" vẫn là có tan một lượng nhỏ.', en: 'It looks that way, but "slightly soluble" still means a small amount dissolves.' }
              }
            ]
          },
          {
            id: 'c8sa-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Kim loại X (khác Zn, không tác dụng với nước) đẩy được Ag khỏi AgNO₃, không đẩy được Zn khỏi ZnSO₄. Nam viết: "X mạnh hơn cả Ag và Zn." Sửa thế nào?',
              en: 'Metal X (not Zn, no reaction with water) displaces Ag from AgNO₃ but not Zn from ZnSO₄. Nam writes: "X is more reactive than Ag and Zn." How should this be corrected?'
            },
            explain: {
              vi: 'Mỗi phép thử so X với một kim loại. Ghép hai kết quả: Zn mạnh hơn X, X mạnh hơn Ag. Đồng (Cu) là một kim loại như vậy.',
              en: 'Each test compares X with one metal. Together: Zn is more reactive than X, and X is more reactive than Ag. Copper (Cu) is one such metal.'
            },
            options: [
              {
                text: { vi: 'X mạnh hơn Ag nhưng yếu hơn Zn', en: 'X is more reactive than Ag but less than Zn' },
                feedback: { vi: 'Đúng. X đẩy được Ag nên mạnh hơn Ag; không đẩy được Zn nên yếu hơn Zn.', en: 'Right. X displaces Ag, so it is more reactive than Ag; it cannot displace Zn, so it is less reactive than Zn.' },
                correct: true
              },
              {
                text: { vi: 'X mạnh hơn Zn nhưng yếu hơn Ag', en: 'X is more reactive than Zn but less than Ag' },
                feedback: { vi: 'Đọc ngược kết quả rồi. Kim loại mạnh hơn đẩy kim loại yếu hơn ra khỏi muối.', en: 'That reads the results backwards. The more reactive metal displaces the less reactive one.' }
              },
              {
                text: { vi: 'X yếu hơn cả Ag lẫn Zn', en: 'X is less reactive than both Ag and Zn' },
                feedback: { vi: 'Nếu X yếu hơn Ag thì X đã không đẩy được Ag khỏi AgNO₃.', en: 'If X were less reactive than Ag, it could not displace Ag from AgNO₃.' }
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
                text: { vi: 'Dung dịch vẫn trong suốt', en: 'The mixture stays clear' },
                feedback: { vi: 'Đúng. NaNO₃ và KCl đều tan, không có kết tủa hay khí nên không xảy ra phản ứng.', en: 'Right. NaNO₃ and KCl both dissolve; with no precipitate and no gas, no reaction takes place.' },
                correct: true
              },
              {
                text: { vi: 'Có kết tủa trắng lắng xuống', en: 'A white precipitate settles' },
                feedback: { vi: 'Tra Bảng 11.3: mọi muối của Na⁺, K⁺ và gốc nitrate đều tan.', en: 'Check Table 11.3: all salts of Na⁺, K⁺ and nitrate dissolve.' }
              },
              {
                text: { vi: 'Có bọt khí thoát ra', en: 'Gas bubbles come off' },
                feedback: { vi: 'Hai muối này không có gốc carbonate, và cũng không có acid để tạo ra khí.', en: 'Neither salt is a carbonate, and there is no acid to produce a gas.' }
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
              vi: 'Số 3 đứng ngoài ngoặc áp dụng cho cả nhóm SO₄. Đếm số nguyên tử O trong một nhóm trước.',
              en: 'The 3 outside the brackets applies to the whole SO₄ group. Count the O atoms in one group first.'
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
          vi: 'Dùng bảng tính tan và tính chất của muối trong ba tình huống thực tế.',
          en: 'Use the solubility table and the reactions of salts in three real situations.'
        },
        questions: [
          {
            id: 'c8sa-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Phòng thí nghiệm có hai lọ mất nhãn: một lọ dung dịch NaCl, một lọ dung dịch NaNO₃. Thầy cô nên dùng thuốc thử nào để phân biệt?',
              en: 'A school lab has two bottles without labels: one holds NaCl solution, the other NaNO₃ solution. Which reagent should the teacher use to tell them apart?'
            },
            explain: {
              vi: 'NaCl + AgNO₃ → AgCl↓ + NaNO₃. Bảng 11.3 ghi AgCl không tan (k), còn mọi muối nitrate đều tan. Chỉ thầy cô thử hoá chất mất nhãn; không bao giờ nếm hay ngửi để đoán.',
              en: 'NaCl + AgNO₃ → AgCl↓ + NaNO₃. Table 11.3 lists AgCl as insoluble (k), while all nitrates dissolve. Only a teacher tests unlabelled chemicals; never taste or sniff them to guess.'
            },
            options: [
              {
                text: { vi: 'Dung dịch AgNO₃', en: 'AgNO₃ solution' },
                feedback: { vi: 'Đúng. Chỉ lọ NaCl cho kết tủa trắng AgCl.', en: 'Right. Only the NaCl bottle gives a white precipitate, AgCl.' },
                correct: true
              },
              {
                text: { vi: 'Dung dịch NaOH', en: 'NaOH solution' },
                feedback: { vi: 'NaOH không phản ứng với muối nào ở đây, nên hai lọ vẫn giống nhau.', en: 'NaOH reacts with neither salt, so the bottles still look the same.' }
              },
              {
                text: { vi: 'Dung dịch Ba(NO₃)₂', en: 'Ba(NO₃)₂ solution' },
                feedback: { vi: 'BaCl₂ và NaNO₃ đều tan, nên không lọ nào có kết tủa. Muối barium dùng để nhận ra gốc sulfate.', en: 'BaCl₂ and NaNO₃ are both soluble, so neither bottle gives a precipitate. Barium salts are used to detect sulfate.' }
              }
            ]
          },
          {
            id: 'c8sa-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Nhà địa chất nhỏ HCl loãng lên hai mẫu đá. Mẫu A sủi bọt khí, mẫu B không sủi. Kết luận nào hợp lí?',
              en: 'A geologist puts drops of dilute HCl on two rock samples. Sample A fizzes, sample B does not. Which conclusion is reasonable?'
            },
            explain: {
              vi: 'Ví dụ với đá vôi: CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O. Một phép thử chỉ cho biết điều nó thử được, nên viết "có thể". Acid do người có chuyên môn dùng, đeo kính và găng tay.',
              en: 'For limestone: CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O. One test tells you only what it tests, so write "may". Trained people handle the acid, wearing goggles and gloves.'
            },
            options: [
              {
                text: { vi: 'Mẫu A có thể chứa muối carbonate', en: 'Sample A may contain a carbonate' },
                feedback: { vi: 'Đúng. Muối carbonate tác dụng với acid sinh ra khí CO₂. Muốn chắc chắn thì phải thử tiếp khí đó.', en: 'Right. Carbonates react with acids and give off CO₂ gas. To be sure, the gas must be tested next.' },
                correct: true
              },
              {
                text: { vi: 'Mẫu A có thể chỉ gồm muối NaCl', en: 'Sample A may be only NaCl salt' },
                feedback: { vi: 'NaCl không tác dụng với HCl nên không thể tự sủi khí.', en: 'NaCl does not react with HCl, so on its own it cannot fizz.' }
              },
              {
                text: { vi: 'Mẫu B không chứa loại muối nào', en: 'Sample B contains no salts at all' },
                feedback: { vi: 'Không sủi chỉ cho thấy ít hoặc không có carbonate. B vẫn có thể chứa muối khác, như CaSO₄.', en: 'No fizz only suggests little or no carbonate. B may still contain other salts, such as CaSO₄.' }
              }
            ]
          },
          {
            id: 'c8sa-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Viết trên giấy hai cách khác nhau để tạo muối CuSO₄, mỗi cách dùng một loại chất khác nhau tác dụng với H₂SO₄ loãng. Kèm phương trình đã cân bằng.',
              en: 'On paper, write two different ways to make CuSO₄, each using a different type of substance with dilute H₂SO₄. Include balanced equations.'
            },
            explain: {
              vi: 'Oxide base và base đều tác dụng với acid tạo muối và nước. Đồng kim loại (Cu) không tác dụng với H₂SO₄ loãng. CuSO₄ độc, nên chỉ thầy cô điều chế trong phòng thí nghiệm.',
              en: 'Basic oxides and bases both react with acids to form a salt and water. Copper metal (Cu) does not react with dilute H₂SO₄. CuSO₄ is toxic, so only a teacher prepares it in the lab.'
            },
            model: {
              vi: 'Cách 1 (oxide base + acid): CuO + H₂SO₄ → CuSO₄ + H₂O. Cách 2 (base + acid): Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O.',
              en: 'Method 1 (basic oxide + acid): CuO + H₂SO₄ → CuSO₄ + H₂O. Method 2 (base + acid): Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O.'
            },
            points: [
              { vi: 'Cách 1 đúng loại chất, cân bằng, ví dụ CuO + H₂SO₄ → CuSO₄ + H₂O (oxide base + acid)', en: 'First way: right substance, balanced, e.g. CuO + H₂SO₄ → CuSO₄ + H₂O (basic oxide + acid)' },
              { vi: 'Cách 2 dùng loại chất khác, cân bằng, ví dụ Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O', en: 'Second way: another type of substance, balanced, e.g. Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O' }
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
            back: { vi: 'Tác dụng với kim loại (mạnh hơn, không phản ứng với nước), acid, dung dịch base và dung dịch muối khác.', en: 'React with more reactive metals (not reacting with water), acids, base solutions, and other salt solutions.' }
          },
          {
            id: 'c8sa-r5',
            front: { vi: 'Điều kiện để hai dung dịch muối phản ứng trao đổi với nhau là gì?', en: 'What condition allows two salt solutions to undergo double displacement?' },
            back: { vi: 'Hai muối đều tan trong nước, và sản phẩm có ít nhất một chất không tan (kết tủa).', en: 'Both salts dissolve in water, and at least one product is insoluble (a precipitate).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
