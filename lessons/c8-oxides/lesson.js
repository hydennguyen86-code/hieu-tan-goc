/* [Gemini] Lô LO-5 — KHTN 8 KNTT, Chương II Bài 10 (Oxide). Tự soạn 100%. */
(function (root) {
  'use strict';
  var svg = root.KL.svg, T = svg.t, card = svg.card, arrow = svg.arrow;

  /** One label in the same words for both languages (formulas): one line, no language class. */
  function N(x, y, text, fill, size) { return T(x, y, text, text, { size: size || 22, weight: 800, fill: fill }); }
  /** Two-language label, VI 23 and EN 18 unless a size is given. */
  function L(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 23, weight: 800, fill: fill }); }

  /* 1. Hook: two jars drawn alike (CaO, NaOH) with one ball for each element; nothing says which one is the oxide */
  function jar(x, w, powder) {
    var c = x + w / 2;
    return '<rect x="' + (c - 38) + '" y="14" width="76" height="14" rx="4" fill="#334155"/>' +
      '<rect x="' + (c - 28) + '" y="28" width="56" height="14" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<rect x="' + x + '" y="42" width="' + w + '" height="148" rx="16" fill="#f8fafc" stroke="#475569" stroke-width="3"/>' + powder;
  }
  function ball(cx, r, sym, fill, cls) {
    return '<circle class="' + cls + '" cx="' + cx + '" cy="118" r="' + r + '" fill="' + fill + '" stroke="#475569" stroke-width="2"/>' + N(cx, 125, sym, '#0f172a', 21);
  }
  var picHook = card(
    '<rect x="10" y="190" width="380" height="8" rx="4" fill="#94a3b8"/>' +
    jar(26, 154, '<path d="M30,166 Q103,150 176,166 V178 Q176,187 166,187 H40 Q30,187 30,178 Z" fill="#e2e8f0"/>') +
    N(103, 76, 'CaO', '#0f172a', 26) +
    ball(74, 24, 'Ca', '#dbeafe', 'elem-oxide') + ball(132, 24, 'O', '#fecaca', 'elem-oxide') +
    jar(208, 166, [230, 254, 278, 302, 326, 350].map(function (x) { return '<circle cx="' + x + '" cy="178" r="8" fill="#e2e8f0" stroke="#cbd5e1"/>'; }).join('')) +
    N(291, 76, 'NaOH', '#0f172a', 26) +
    ball(242, 22, 'Na', '#fef3c7', 'elem-nonoxide') + ball(291, 22, 'O', '#fecaca', 'elem-nonoxide') + ball(340, 22, 'H', '#ffffff', 'elem-nonoxide') +
    L(200, 224, 'Chất nào là oxide?', 'Which one is an oxide?', '#0f172a'),
    262
  );

  /* 2. Why chain 1: the 4 classes; powders are heaps (CaO white, CuO black, Al₂O₃ white), gases are bubbles */
  function sample(cx, y, name, powder) {
    var drawn = powder
      ? '<path d="M' + (cx - 26) + ',' + (y + 80) + ' Q' + cx + ',' + (y + 48) + ' ' + (cx + 26) + ',' + (y + 80) + ' Z" fill="' + powder + '" stroke="#475569" stroke-width="2"/>'
      : [[-12, 72], [4, 64], [14, 75]].map(function (p) { return '<circle cx="' + (cx + p[0]) + '" cy="' + (y + p[1]) + '" r="5" fill="#cbd5e1" stroke="#475569"/>'; }).join('');
    return drawn + N(cx, y + 103, name, '#0f172a', 21);
  }
  function classBox(x, y, fill, stroke, vi, en, samples) {
    return '<rect x="' + x + '" y="' + y + '" width="186" height="112" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + L(x + 93, y + 27, vi, en, stroke) + samples;
  }
  var picFourTypes = card(
    classBox(10, 8, '#eff6ff', '#1d4ed8', 'Oxide base', 'Basic oxide', sample(58, 8, 'CaO', '#ffffff') + sample(148, 8, 'CuO', '#111827')) +
    classBox(204, 8, '#fef2f2', '#b91c1c', 'Oxide acid', 'Acidic oxide', sample(252, 8, 'CO₂') + sample(342, 8, 'SO₂')) +
    classBox(10, 128, '#faf5ff', '#6d28d9', 'Lưỡng tính', 'Amphoteric', sample(103, 128, 'Al₂O₃', '#ffffff')) +
    classBox(204, 128, '#f1f5f9', '#475569', 'Trung tính', 'Neutral', sample(252, 128, 'CO') + sample(342, 128, 'NO')),
    248
  );

  /* 3. Why chain 2: black CuO powder in HCl -> clear blue CuCl₂ solution */
  function tube(x, liquid, solid) {
    return '<path d="M' + x + ',20 V100 Q' + x + ',128 ' + (x + 28) + ',128 Q' + (x + 56) + ',128 ' + (x + 56) + ',100 V20" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
      '<path d="M' + (x + 3) + ',56 V100 Q' + (x + 3) + ',125 ' + (x + 28) + ',125 Q' + (x + 53) + ',125 ' + (x + 53) + ',100 V56 Z" fill="' + liquid + '"/>' + solid;
  }
  var picLab = card(
    tube(72, '#eef2f7', '<ellipse cx="100" cy="114" rx="19" ry="8" fill="#111827"/>') +
    arrow(158, 76, 242, 76, '#0369a1', 4) +
    tube(272, '#38bdf8', '') +
    L(100, 156, 'CuO đen + HCl', 'Black CuO + HCl', '#334155') +
    L(300, 156, 'Dung dịch xanh', 'Blue solution', '#0369a1') +
    N(200, 216, 'CuO + 2HCl → CuCl₂ + H₂O', '#1d4ed8'),
    236
  );

  /* 4. Summary map: what an oxide is, and the two reactions that give a salt and water */
  function reaction(y, fill, stroke, vi, en, ink) {
    return '<rect x="12" y="' + y + '" width="232" height="78" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' + L(128, y + 34, vi, en, ink) + arrow(249, y + 39, 279, y + 39, '#334155', 4);
  }
  var picSummary = card(
    '<rect x="12" y="10" width="376" height="66" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    L(200, 38, 'Oxide = O + một nguyên tố khác', 'Oxide = O + one other element', '#15803d', 22) +
    reaction(88, '#eff6ff', '#2563eb', 'Oxide base + acid', 'Basic oxide + acid', '#1d4ed8') +
    reaction(178, '#fef2f2', '#dc2626', 'Oxide acid + base', 'Acidic oxide + base', '#b91c1c') +
    '<rect x="286" y="88" width="102" height="168" rx="12" fill="#fefce8" stroke="#a16207" stroke-width="2"/>' +
    L(337, 142, 'Muối', 'Salt', '#713f12') + L(337, 202, '+ nước', '+ water', '#713f12'),
    268
  );

  /* 5. Connect figure: the balanced aluminium equation of Lesson 5, then phosphorus burning in O₂ with "?" for the coefficients */
  var picConnect = card(
    '<rect x="12" y="10" width="376" height="96" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    L(200, 36, 'Bài 5: Cân bằng hai vế', 'Lesson 5: Balance both sides', '#1d4ed8', 22) +
    N(200, 92, '4Al + 3O₂ → 2Al₂O₃', '#1e293b') +
    arrow(200, 108, 200, 136, '#64748b', 3) +
    '<rect x="12" y="140" width="376" height="122" rx="12" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>' +
    '<rect x="34" y="156" width="64" height="90" rx="10" fill="#ffffff" stroke="#475569" stroke-width="2"/>' +
    '<rect x="40" y="150" width="52" height="8" rx="3" fill="#475569"/>' +
    '<line x1="66" y1="150" x2="66" y2="212" stroke="#64748b" stroke-width="2.5"/>' +
    '<ellipse cx="66" cy="214" rx="14" ry="5" fill="#b91c1c"/>' +
    '<circle cx="66" cy="198" r="10" fill="#fde047" opacity="0.85"/>' +
    '<circle cx="56" cy="178" r="8" fill="#e2e8f0"/><circle cx="74" cy="174" r="9" fill="#e2e8f0"/>' +
    L(242, 174, 'Đốt P trong bình O₂', 'Burning P in an O₂ jar', '#15803d', 22) +
    N(242, 236, '?P + ?O₂ → ?P₂O₅', '#166534'),
    274
  );

  root.KL.registerLesson({
    id: 'c8-oxides',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Vì sao vôi sống CaO khử được chua cho đất, và những chất nào được gọi là oxide?',
      en: 'Why can quicklime, CaO, treat acidic soil, and which substances are called oxides?'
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
          vi: 'Trên bàn thí nghiệm có hai lọ đựng CaO và NaOH. Cả hai công thức đều có nguyên tố oxygen (O).',
          en: 'Two lab jars hold CaO and NaOH. Both chemical formulas contain the element oxygen (O).'
        },
        prompt: {
          vi: 'Biết oxide là hợp chất của đúng hai nguyên tố trong đó có oxygen, chất nào sau đây là oxide?',
          en: 'Given that an oxide is a compound of exactly two elements including oxygen, which substance is an oxide?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai lọ hoá chất trên bàn thí nghiệm: lọ CaO có hai quả cầu Ca, O; lọ NaOH có ba quả cầu Na, O, H.',
            en: 'Two jars on a lab bench: the CaO jar shows balls Ca and O; the NaOH jar shows balls Na, O and H.'
          }
        },
        options: [
          { text: { vi: 'Chỉ có CaO', en: 'Only CaO' } },
          { text: { vi: 'Cả CaO và NaOH', en: 'Both CaO and NaOH' } },
          { text: { vi: 'Không chất nào', en: 'Neither of them' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Oxide chỉ gồm đúng 2 nguyên tố (trong đó có oxygen): CaO gồm Ca và O nên là oxide, còn NaOH có 3 nguyên tố (Na, O, H) nên là base.',
          en: 'An oxide has exactly 2 elements including oxygen: CaO has 2 (oxide), while NaOH has 3 (Na, O, H — a base).'
        }
      },
      explore: {
        intro: {
          vi: 'Đoán nhóm của từng oxide rồi đọc phản ứng. Gợi ý: oxide kim loại thường là oxide base, oxide phi kim thường là oxide acid, nhưng có ngoại lệ.',
          en: 'Predict the class of each oxide, then read how it reacts. Hint: metal oxides are usually basic and non-metal oxides usually acidic, but there are exceptions.'
        },
        widget: 'c8-oxides/oxide-sort',
        tasks: [
          { id: 't-base', text: { vi: 'Xếp đúng một oxide base ngay lần chọn đầu.', en: 'Sort one basic oxide correctly on the first try.' }, auto: true },
          { id: 't-acid', text: { vi: 'Xếp đúng một oxide acid ngay lần chọn đầu.', en: 'Sort one acidic oxide correctly on the first try.' }, auto: true },
          { id: 't-special', text: { vi: 'Xếp đúng một oxide lưỡng tính hoặc trung tính ngay lần chọn đầu.', en: 'Sort one amphoteric or neutral oxide correctly on the first try.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Theo tính chất hoá học, oxide chia làm 4 loại: oxide base, oxide acid, oxide lưỡng tính và oxide trung tính.', en: 'By chemical behavior, oxides fall into 4 types: basic, acidic, amphoteric, and neutral.' },
                alt: { vi: 'Bốn ô: oxide base có bột CaO trắng, bột CuO đen; oxide acid có khí CO₂, SO₂; lưỡng tính có bột Al₂O₃ trắng; trung tính có khí CO, NO.', en: 'Four boxes: basic oxide with white CaO and black CuO powder; acidic oxide with the gases CO₂ and SO₂; amphoteric with white Al₂O₃ powder; neutral with the gases CO and NO.' },
                svg: picFourTypes
              },
              {
                text: { vi: 'Oxide base tác dụng với dung dịch acid, còn oxide acid tác dụng với dung dịch base tạo muối và nước.', en: 'Basic oxides react with acids, and acidic oxides react with bases, forming salt and water.' },
                alt: { vi: 'Hai ống nghiệm: bột CuO đen trong HCl, rồi dung dịch CuCl₂ màu xanh; bên dưới là phương trình CuO + 2HCl → CuCl₂ + H₂O.', en: 'Two test tubes: black CuO powder in HCl, then a blue CuCl₂ solution; below them the equation CuO + 2HCl → CuCl₂ + H₂O.' },
                svg: picLab
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Mọi oxide phi kim đều là oxide acid."** Sai! CO và NO là oxide phi kim nhưng không phản ứng với acid lẫn base nên thuộc nhóm **oxide trung tính**. Ngoài ra, nhiều oxide như CuO, Fe₂O₃ không tan trong nước.',
              en: '**"Every non-metal oxide is acidic."** Wrong! CO and NO are non-metal oxides that react with neither acids nor bases, making them **neutral oxides**. Many oxides (CuO, Fe₂O₃) are also insoluble in water.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn:** CaO gặp nước rất nóng, gây bỏng: chỉ người lớn có đồ bảo hộ dùng. CO không mùi, gây chết người: không đốt than, nổ máy trong phòng kín. SO₂, NO₂ gây kích ứng. Thí nghiệm oxide chỉ do thầy cô làm.',
              en: '**Safety:** CaO gets very hot with water and burns: only adults with protective gear use it. CO has no smell and kills: never burn charcoal or run an engine in a closed room. SO₂ and NO₂ are irritating. Only teachers do oxide experiments.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8ox-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Chất rắn X là một oxide không tan trong nước, nhưng tan trong cả dung dịch HCl và dung dịch NaOH. X thuộc nhóm oxide nào?',
                en: 'Solid X is an oxide that does not dissolve in water, but dissolves in both HCl solution and NaOH solution. Which class of oxide is X?'
              },
              explain: {
                vi: 'Nước không hoà tan X, nên X tan là do phản ứng với HCl và với NaOH. Oxide tác dụng với cả acid và base là oxide lưỡng tính.',
                en: 'Water does not dissolve X, so X dissolves because it reacts with HCl and with NaOH. An oxide that reacts with both acids and bases is amphoteric.'
              },
              options: [
                {
                  text: { vi: 'Oxide lưỡng tính', en: 'Amphoteric oxide' },
                  feedback: { vi: 'Đúng. X tác dụng được với cả acid và base, giống Al₂O₃, oxide lưỡng tính tiêu biểu trong SGK.', en: 'Right. X reacts with both an acid and a base, like Al₂O₃, the textbook’s typical amphoteric oxide.' },
                  correct: true
                },
                {
                  text: { vi: 'Oxide trung tính', en: 'Neutral oxide' },
                  feedback: { vi: 'Oxide trung tính như CO, NO không tác dụng với acid và cũng không tác dụng với base.', en: 'Neutral oxides such as CO and NO react with neither acids nor bases.' }
                },
                {
                  text: { vi: 'Oxide base', en: 'Basic oxide' },
                  feedback: { vi: 'Oxide base tan được trong dung dịch HCl, nhưng không tác dụng với dung dịch NaOH.', en: 'A basic oxide dissolves in HCl solution, but it does not react with NaOH solution.' }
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
            vi: 'Sơ đồ tổng kết: oxide gồm O và một nguyên tố khác; oxide base + acid và oxide acid + base đều có mũi tên chỉ tới muối + nước.',
            en: 'Summary map: an oxide is O and one other element; basic oxide + acid and acidic oxide + base both have an arrow to salt + water.'
          }
        },
        keyPoints: [
          { text: { vi: 'Oxide là hợp chất của 2 nguyên tố, trong đó có oxygen.', en: 'An oxide has 2 elements, one of which is oxygen.' }, svg: picHook, alt: { vi: 'Hai lọ CaO và NaOH với số nguyên tố khác nhau.', en: 'Two jars CaO and NaOH showing different element counts.' } },
          { text: { vi: '4 loại oxide: base, acid, lưỡng tính và trung tính.', en: 'Four oxide types: basic, acidic, amphoteric, and neutral.' }, svg: picFourTypes, alt: { vi: 'Bốn nhóm phân loại oxide.', en: 'Four classes of oxides.' } },
          { text: { vi: 'Oxide base + acid và oxide acid + base đều tạo muối, nước.', en: 'Basic oxide + acid and acidic oxide + base make salt and water.' }, svg: picLab, alt: { vi: 'CuO tác dụng với HCl tạo dung dịch CuCl₂ màu xanh.', en: 'CuO reacting with HCl to form a blue CuCl₂ solution.' } }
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
              vi: 'Quy tắc bảo toàn số nguyên tử hai vế ở Bài 5 giúp cân bằng hệ số các phương trình điều chế oxide như 4Al + 3O₂ → 2Al₂O₃.',
              en: 'Atom-count conservation from Lesson 5 lets you balance oxide synthesis equations such as 4Al + 3O₂ → 2Al₂O₃.'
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
              vi: 'Nối với Bài 5 (cân bằng phương trình): thầy cô đốt phosphorus trong khí oxygen, tạo ra P₂O₅. Phương trình nào đã cân bằng?',
              en: 'Link to Lesson 5 (balancing equations): a teacher burns phosphorus in oxygen and P₂O₅ forms. Which equation is balanced?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Phương trình mẫu 4Al + 3O₂ → 2Al₂O₃, mũi tên chỉ xuống bình khí O₂ có muỗng phosphorus đang cháy và sơ đồ ?P + ?O₂ → ?P₂O₅.',
                en: 'The sample equation 4Al + 3O₂ → 2Al₂O₃, with an arrow down to an O₂ jar with a spoon of burning phosphorus and the outline ?P + ?O₂ → ?P₂O₅.'
              }
            },
            explain: {
              vi: '4P + 5O₂ → 2P₂O₅ có 4 nguyên tử P và 10 nguyên tử O ở mỗi vế. Khói P₂O₅ gây kích ứng, nên chỉ thầy cô đốt phosphorus trong tủ hút.',
              en: '4P + 5O₂ → 2P₂O₅ has 4 P atoms and 10 O atoms on each side. P₂O₅ smoke is irritating, so only a teacher burns phosphorus, in a fume cupboard.'
            },
            options: [
              {
                text: { vi: '4P + 5O₂ → 2P₂O₅', en: '4P + 5O₂ → 2P₂O₅' },
                feedback: { vi: 'Đúng. Mỗi vế có 4 nguyên tử P và 10 nguyên tử O.', en: 'Right. Each side has 4 P atoms and 10 O atoms.' },
                correct: true
              },
              {
                text: { vi: '2P + 5O₂ → P₂O₅', en: '2P + 5O₂ → P₂O₅' },
                feedback: { vi: 'P đã bằng nhau, nhưng vế trái có 10 nguyên tử O còn vế phải chỉ có 5.', en: 'P matches, but the left has 10 O atoms and the right has only 5.' }
              },
              {
                text: { vi: '4P + 3O₂ → 2P₂O₅', en: '4P + 3O₂ → 2P₂O₅' },
                feedback: { vi: 'P đã bằng nhau, nhưng vế trái có 6 nguyên tử O còn vế phải có 10. Hệ số 3 là của phương trình nhôm.', en: 'P matches, but the left has 6 O atoms and the right has 10. The 3 belongs to the aluminium equation.' }
              }
            ]
          },
          {
            id: 'c8ox-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Oxide kim loại Y không tan trong nước nhưng tan trong dung dịch HCl. Hùng kết luận ngay: "Y là oxide base." Hùng còn thiếu phép thử nào?',
              en: 'Metal oxide Y does not dissolve in water but dissolves in HCl solution. Hung says at once: "Y is a basic oxide." Which test is still missing?'
            },
            explain: {
              vi: 'Oxide base và oxide lưỡng tính đều tác dụng với acid. Muốn phân biệt phải thử thêm với dung dịch base. Al₂O₃ là oxide kim loại nhưng lưỡng tính.',
              en: 'Basic and amphoteric oxides both react with acids. To tell them apart, test with a base as well. Al₂O₃ is a metal oxide, yet it is amphoteric.'
            },
            options: [
              {
                text: { vi: 'Thử Y với dung dịch NaOH', en: 'Test Y with NaOH solution' },
                feedback: { vi: 'Đúng. Nếu Y tan cả trong NaOH thì Y là oxide lưỡng tính, không phải oxide base.', en: 'Right. If Y also dissolves in NaOH, it is amphoteric, not basic.' },
                correct: true
              },
              {
                text: { vi: 'Thử Y với dung dịch H₂SO₄', en: 'Test Y with H₂SO₄ solution' },
                feedback: { vi: 'H₂SO₄ cũng là acid. Oxide base và oxide lưỡng tính đều tác dụng với acid nên phép thử này không phân biệt được.', en: 'H₂SO₄ is an acid too. Basic and amphoteric oxides both react with acids, so this test cannot tell them apart.' }
              },
              {
                text: { vi: 'Không thiếu phép thử nào', en: 'No test is missing' },
                feedback: { vi: 'Không phải oxide kim loại nào cũng là oxide base. Tan trong acid mới là một nửa bằng chứng.', en: 'Not every metal oxide is basic. Dissolving in an acid is only half of the evidence.' }
              }
            ]
          },
          {
            id: 'c8ox-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong tủ hút, thầy cô dẫn hỗn hợp khí CO và CO₂ qua bình đựng dung dịch NaOH dư. Khí nào đi ra khỏi bình?',
              en: 'In a fume cupboard, a teacher passes a mixture of CO and CO₂ through excess NaOH solution. Which gas comes out of the bottle?'
            },
            explain: {
              vi: 'CO₂ là oxide acid: CO₂ + 2NaOH → Na₂CO₃ + H₂O. CO là oxide trung tính nên không phản ứng. CO rất độc và không mùi, chỉ thầy cô làm trong tủ hút.',
              en: 'CO₂ is an acidic oxide: CO₂ + 2NaOH → Na₂CO₃ + H₂O. CO is neutral and does not react. CO is very toxic and has no smell, so only a teacher does this, in a fume cupboard.'
            },
            options: [
              {
                text: { vi: 'Chỉ có khí CO', en: 'Only CO' },
                feedback: { vi: 'Đúng. CO là oxide trung tính, không tác dụng với NaOH nên đi qua bình.', en: 'Right. CO is a neutral oxide. It does not react with NaOH, so it passes through.' },
                correct: true
              },
              {
                text: { vi: 'Chỉ có khí CO₂', en: 'Only CO₂' },
                feedback: { vi: 'Ngược lại: CO₂ là oxide acid nên bị dung dịch NaOH giữ lại.', en: 'The other way round: CO₂ is an acidic oxide, so the NaOH solution keeps it.' }
              },
              {
                text: { vi: 'Cả CO và CO₂', en: 'Both CO and CO₂' },
                feedback: { vi: 'Hai khí đều là oxide của carbon nhưng khác nhóm. NaOH dư phản ứng hết với CO₂.', en: 'Both are oxides of carbon, but in different classes. Excess NaOH reacts with all the CO₂.' }
              }
            ]
          },
          {
            id: 'c8ox-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Sắt tạo được hai oxide là FeO và Fe₂O₃. Theo quy tắc gọi tên trong SGK KHTN 8, Fe₂O₃ có tên là gì?',
              en: 'Iron forms two oxides, FeO and Fe₂O₃. By the naming rule in the Grade 8 Science textbook, what is Fe₂O₃ called?'
            },
            explain: {
              vi: 'Sắt có nhiều hoá trị nên phải ghi hoá trị trong ngoặc. Trong Fe₂O₃, 2 × III = 3 × II, vậy Fe hoá trị III: iron(III) oxide.',
              en: 'Iron has more than one valence, so the valence goes in brackets. In Fe₂O₃, 2 × III = 3 × II, so Fe has valence III: iron(III) oxide.'
            },
            options: [
              {
                text: { vi: 'Iron(III) oxide', en: 'Iron(III) oxide' },
                feedback: { vi: 'Đúng. Đặt hoá trị của Fe là a: 2 × a = 3 × 2, nên a = 3.', en: 'Right. Let the valence of Fe be a: 2 × a = 3 × 2, so a = 3.' },
                correct: true
              },
              {
                text: { vi: 'Iron(II) oxide', en: 'Iron(II) oxide' },
                feedback: { vi: 'Số 2 trong Fe₂O₃ là số nguyên tử Fe, không phải hoá trị. Iron(II) oxide là FeO.', en: 'The 2 in Fe₂O₃ is the number of Fe atoms, not the valence. Iron(II) oxide is FeO.' }
              },
              {
                text: { vi: 'Iron oxide', en: 'Iron oxide' },
                feedback: { vi: 'Tên này không cho biết đó là FeO hay Fe₂O₃.', en: 'This name does not tell you whether it is FeO or Fe₂O₃.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Dùng bốn nhóm oxide để giải quyết ba tình huống ngoài đời.',
          en: 'Use the four oxide classes in three real situations.'
        },
        questions: [
          {
            id: 'c8ox-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một thửa ruộng đất chua được người lớn rắc vôi sống (CaO) để cải tạo, nhưng lỡ bón quá liều nhiều lần. Điều gì dễ xảy ra?',
              en: 'Adults spread quicklime (CaO) to treat acidic farmland, but accidentally apply far too much repeatedly. What is likely to happen?'
            },
            explain: {
              vi: 'CaO gặp nước tạo Ca(OH)₂, một base. Bón vừa đủ thì bớt chua; bón thừa thì pH quá cao, rễ khó hút chất dinh dưỡng. Chỉ người lớn có đồ bảo hộ mới rắc vôi, sau khi đo pH.',
              en: 'CaO and water make Ca(OH)₂, a base. The right amount reduces acidity; too much pushes the pH too high and roots struggle to take in nutrients. Only adults with protective gear spread lime, after measuring the pH.'
            },
            options: [
              {
                text: { vi: 'pH của đất tăng quá cao', en: 'Soil pH rises too high' },
                feedback: { vi: 'Đúng. CaO là oxide base. Bón quá nhiều thì đất từ chua chuyển sang kiềm, hại rễ.', en: 'Right. CaO is a basic oxide. Too much of it turns acidic soil alkaline and harms roots.' },
                correct: true
              },
              {
                text: { vi: 'pH của đất giảm thêm', en: 'Soil pH drops further' },
                feedback: { vi: 'pH chỉ giảm khi thêm chất có tính acid. CaO là oxide base.', en: 'pH drops only when something acidic is added. CaO is a basic oxide.' }
              },
              {
                text: { vi: 'pH của đất không đổi', en: 'Soil pH does not change' },
                feedback: { vi: 'CaO tác dụng với nước và acid trong đất, nên pH của đất thay đổi.', en: 'CaO reacts with the water and acids in the soil, so the pH changes.' }
              }
            ]
          },
          {
            id: 'c8ox-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khí thải nhà máy chưa xử lí có nhiều SO₂ và NO₂. Khi gặp nước trong mây, hai khí này góp phần gây ra hiện tượng nào?',
              en: 'Untreated factory exhaust has a lot of SO₂ and NO₂. When they meet water in clouds, which problem do these two gases contribute to?'
            },
            explain: {
              vi: 'SO₂ và NO₂ hoà tan và phản ứng với nước, tạo acid theo mưa rơi xuống, ăn mòn đá vôi, kim loại và hại cây. Vì là oxide acid nên chúng có thể được giữ lại bằng một chất có tính base trước khi xả khí.',
              en: 'SO₂ and NO₂ dissolve in water and react to form acids that fall with the rain, wear away limestone and metals and harm plants. Because they are acidic oxides, a basic substance can trap them before the gas is released.'
            },
            options: [
              {
                text: { vi: 'Mưa acid', en: 'Acid rain' },
                feedback: { vi: 'Đúng. SO₂ và NO₂ là oxide acid: chúng hoà tan và phản ứng với nước, tạo thành acid.', en: 'Right. SO₂ and NO₂ are acidic oxides: they dissolve in water and react to form acids.' },
                correct: true
              },
              {
                text: { vi: 'Hiệu ứng nhà kính', en: 'Greenhouse effect' },
                feedback: { vi: 'Hiệu ứng nhà kính là do các khí như CO₂ giữ nhiệt trong khí quyển, không phải do khí phản ứng với nước trong mây.', en: 'The greenhouse effect comes from gases such as CO₂ keeping heat in the air, not from gases reacting with water in clouds.' }
              },
              {
                text: { vi: 'Thủng tầng ozone', en: 'Ozone hole' },
                feedback: { vi: 'Tầng ozone nằm cao hơn mây mưa rất nhiều. Khí tan vào nước trong mây thì rơi xuống theo mưa.', en: 'The ozone layer is far above the rain clouds. Gases that dissolve in cloud water fall with the rain.' }
              }
            ]
          },
          {
            id: 'c8ox-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Nhà máy nhúng thép gỉ (Fe₂O₃) vào dung dịch H₂SO₄ loãng rồi lấy ra ngay khi sạch gỉ. Vì sao gỉ tan? Vì sao không ngâm lâu? Viết phương trình của gỉ.',
              en: 'A factory dips rusty steel (Fe₂O₃) in dilute H₂SO₄ and takes it out as soon as it is clean. Why does the rust dissolve? Why not soak it longer? Write the equation for the rust.'
            },
            explain: {
              vi: 'Oxide base tác dụng với acid tạo muối và nước. Sắt cũng tác dụng với H₂SO₄ loãng nên phải lấy thép ra đúng lúc. Việc này chỉ làm ở nhà máy, không làm ở nhà.',
              en: 'A basic oxide reacts with an acid to form a salt and water. Iron also reacts with dilute H₂SO₄, so the steel must come out in time. This is done only in factories, never at home.'
            },
            model: {
              vi: 'Gỉ Fe₂O₃ là oxide base nên tác dụng với acid, tạo muối tan và nước: Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O. Hết gỉ mà vẫn ngâm thì acid tác dụng tiếp với sắt trong thép, làm thép mòn đi.',
              en: 'Rust, Fe₂O₃, is a basic oxide, so it reacts with the acid to form a soluble salt and water: Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O. Once the rust is gone, the acid goes on to react with the iron in the steel and wears it away.'
            },
            points: [
              { vi: 'Fe₂O₃ là oxide base, tác dụng với acid tạo muối tan và nước', en: 'Fe₂O₃ is a basic oxide and reacts with the acid to form a soluble salt and water' },
              { vi: 'Phương trình cân bằng Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O; ngâm lâu thì acid ăn mòn sắt', en: 'Balanced equation Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O; soaking longer lets the acid attack the iron' }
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
            back: { vi: 'Tạo thành muối và nước (ví dụ: CO₂ + 2NaOH → Na₂CO₃ + H₂O).', en: 'Salt and water (e.g., CO₂ + 2NaOH → Na₂CO₃ + H₂O).' }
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
