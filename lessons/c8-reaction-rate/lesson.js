/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 7 (Tốc độ phản ứng và chất xúc tác). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Iron nail in 0.1 M HCl (3 bubbles) vs 1 M HCl (9 bubbles) */
  var picHook = card(
    T(200, 24, 'Đinh sắt trong hai ống HCl khác nồng độ', 'Iron nail in two HCl tubes', { size: 18, weight: 800, fill: '#1e293b' }) +
    /* Tube A: 0.1 M HCl — 3 bubbles */
    '<rect x="74" y="68" width="64" height="118" rx="20" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="77" y="102" width="58" height="81" rx="16" fill="#dbeafe"/>' +
    '<rect x="99" y="148" width="14" height="28" rx="3" fill="#64748b"/>' +
    '<circle class="bubble-low" cx="96" cy="136" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-low" cx="112" cy="122" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-low" cx="102" cy="110" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    /* Tube B: 1 M HCl — 9 bubbles */
    '<rect x="262" y="68" width="64" height="118" rx="20" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="265" y="102" width="58" height="81" rx="16" fill="#bfdbfe"/>' +
    '<rect x="287" y="148" width="14" height="28" rx="3" fill="#64748b"/>' +
    '<circle class="bubble-high" cx="278" cy="144" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="294" cy="140" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="308" cy="136" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="282" cy="130" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="298" cy="126" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="310" cy="120" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="280" cy="116" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="294" cy="112" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    '<circle class="bubble-high" cx="306" cy="108" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>' +
    T(106, 214, 'HCl 0,1 M (chậm)', '0.1 M HCl (slow)', { size: 18, weight: 700, fill: '#334155' }) +
    T(294, 214, 'HCl 1 M (nhanh)', '1 M HCl (fast)', { size: 18, weight: 700, fill: '#0369a1' }),
    254
  );

  /* 2. Why chain 1: Fast vs Slow reactions */
  var picFastSlow = card(
    '<rect x="16" y="14" width="174" height="184" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    '<path d="M103 40 C118 62, 126 82, 114 104 C108 114, 98 114, 92 104 C80 82, 88 62, 103 40 Z" fill="#f97316"/>' +
    '<path d="M103 64 C110 76, 114 88, 108 98 C105 103, 101 103, 98 98 C92 88, 96 76, 103 64 Z" fill="#fde047"/>' +
    T(103, 148, 'Đốt cồn: rất nhanh', 'Burning alcohol: fast', { size: 18, weight: 700, fill: '#c2410c' }) +
    '<rect x="210" y="14" width="174" height="184" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="262" y="68" width="70" height="18" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<circle cx="280" cy="77" r="6" fill="#b45309" opacity="0.8"/>' +
    '<circle cx="308" cy="77" r="7" fill="#b45309" opacity="0.8"/>' +
    T(297, 148, 'Sắt gỉ: rất chậm', 'Iron rusting: slow', { size: 18, weight: 700, fill: '#475569' }),
    214
  );

  /* 3. Why chain 2: Concentration & Temperature */
  var picConcTemp = card(
    '<rect x="16" y="14" width="174" height="184" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<circle cx="64" cy="64" r="8" fill="#2563eb"/><circle cx="104" cy="52" r="8" fill="#2563eb"/>' +
    '<circle cx="140" cy="72" r="8" fill="#2563eb"/><circle cx="84" cy="96" r="8" fill="#2563eb"/>' +
    '<circle cx="126" cy="100" r="8" fill="#2563eb"/>' +
    T(103, 148, '↑ Nồng độ', '↑ Concentration', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="210" y="14" width="174" height="184" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    '<circle cx="266" cy="68" r="9" fill="#ef4444"/><line x1="276" y1="68" x2="312" y2="68" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="312,62 324,68 312,74" fill="#dc2626"/>' +
    '<circle cx="320" cy="98" r="9" fill="#ef4444"/><line x1="310" y1="98" x2="274" y2="98" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="274,92 262,98 274,104" fill="#dc2626"/>' +
    T(297, 148, '↑ Nhiệt độ', '↑ Temperature', { size: 18, weight: 700, fill: '#b91c1c' }),
    214
  );

  /* 4. Why chain 3: Surface area — 1 whole lump vs 4 crushed pieces of 1 g CaCO3 */
  var picSurface = card(
    '<rect x="16" y="14" width="174" height="184" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect class="piece-whole" x="75" y="48" width="56" height="56" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' +
    T(103, 148, '1 g dạng viên', '1 g single lump', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="210" y="14" width="174" height="184" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="262" y="44" width="26" height="26" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="304" y="44" width="26" height="26" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="262" y="82" width="26" height="26" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="304" y="82" width="26" height="26" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    T(297, 148, '1 g nghiền nhỏ', '1 g crushed', { size: 18, weight: 700, fill: '#15803d' }),
    214
  );

  /* 5. Why chain 4: Catalyst — MnO2 speeds up H2O2 decomposition and remains unchanged */
  var picCatalyst = card(
    '<rect x="18" y="36" width="110" height="68" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(73, 64, 'H₂O₂ 3%', '3% H₂O₂', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<line x1="136" y1="70" x2="250" y2="70" stroke="#d97706" stroke-width="3.5"/>' +
    '<polygon points="250,63 264,70 250,77" fill="#d97706"/>' +
    T(198, 22, 'Xúc tác MnO₂', 'MnO₂ catalyst', { size: 18, weight: 700, fill: '#b45309' }) +
    '<rect x="272" y="36" width="110" height="68" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    T(327, 64, 'H₂O + O₂↑', 'H₂O + O₂↑', { size: 18, weight: 700, fill: '#15803d' }) +
    '<rect x="12" y="130" width="376" height="68" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(200, 156, 'MnO₂ giữ nguyên m & tính chất', 'MnO₂ keeps mass & properties', { size: 18, weight: 700, fill: '#92400e' }),
    214
  );

  /* 6. Summary map */
  var picSummary = card(
    '<rect x="24" y="10" width="352" height="52" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 32, '4 yếu tố tăng tốc độ phản ứng', '4 factors increasing reaction rate', { size: 18, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="76" width="182" height="122" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 106, '↑ Nồng độ, nhiệt độ', '↑ Conc., Temp.', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(103, 156, '↑ Diện tích bề mặt', '↑ Surface area', { size: 18, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="76" width="182" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    T(297, 106, 'Chất xúc tác', 'Catalyst', { size: 18, weight: 700, fill: '#92400e' }) +
    T(297, 156, 'Không bị tiêu hao', 'Not consumed', { size: 18, weight: 700, fill: '#334155' }),
    214
  );

  /* 7. Connect figure linking p8-thermal-energy (cold vs hot water molecule motion) */
  var picConnect = card(
    T(200, 24, 'Viên C sủi trong nước lạnh và nước nóng', 'Tablet in cold vs hot water', { size: 18, weight: 800, fill: '#1e293b' }) +
    '<rect x="24" y="70" width="156" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    '<circle cx="72" cy="110" r="7" fill="#0284c7"/><line x1="80" y1="110" x2="98" y2="110" stroke="#0284c7" stroke-width="2.5"/>' +
    '<circle cx="128" cy="142" r="7" fill="#0284c7"/><line x1="120" y1="142" x2="102" y2="142" stroke="#0284c7" stroke-width="2.5"/>' +
    '<rect x="220" y="70" width="156" height="106" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
    '<circle cx="254" cy="108" r="7" fill="#ea580c"/><line x1="262" y1="108" x2="310" y2="108" stroke="#ea580c" stroke-width="3"/>' +
    '<polygon points="310,103 320,108 310,113" fill="#ea580c"/>' +
    '<circle cx="338" cy="144" r="7" fill="#ea580c"/><line x1="330" y1="144" x2="282" y2="144" stroke="#ea580c" stroke-width="3"/>' +
    '<polygon points="282,139 272,144 282,149" fill="#ea580c"/>' +
    T(102, 206, 'Nước lạnh: chậm', 'Cold: slow particles', { size: 18, weight: 700, fill: '#0369a1' }) +
    T(298, 206, 'Nước nóng: nhanh', 'Hot: fast particles', { size: 18, weight: 700, fill: '#c2410c' }),
    248
  );

  root.KL.registerLesson({
    id: 'c8-reaction-rate',
    version: 1,
    minutes: 30,
    summary: {
      vi: 'Vì sao viên C sủi tan nhanh hơn trong nước nóng, còn củi chẻ nhỏ lại dễ bén lửa hơn khúc gỗ to?',
      en: 'Why does an effervescent tablet dissolve faster in hot water, and split wood catch fire faster than a whole log?'
    },
    terms: [
      { vi: 'tốc độ phản ứng', en: 'reaction rate' },
      { vi: 'diện tích bề mặt tiếp xúc', en: 'contact surface area' },
      { vi: 'chất xúc tác', en: 'catalyst' },
      { vi: 'enzyme xúc tác sinh học', en: 'biological enzyme catalyst' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Yếu tố ảnh hưởng tốc độ phản ứng', en: 'What changes reaction rate' }, url: 'https://www.youtube.com/watch?v=kWnZU-MY6h0' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng tốc độ phản ứng và xúc tác', en: 'Lesson on reaction rate and catalysts' }, url: 'https://www.youtube.com/watch?v=TU3cBB3146g' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất xúc tác trong đời sống', en: 'Catalysts in everyday life' }, url: 'https://www.youtube.com/watch?v=jMckAJDra7Q' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tốc độ phản ứng hoá học và bốn yếu tố ảnh hưởng', en: 'Rates of reaction concentration temperature surface area catalyst' },
        url: 'https://www.youtube.com/results?search_query=rates+of+reaction+concentration+temperature+surface+area+catalyst+middle+school'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Chất xúc tác hoạt động như thế nào', en: 'How catalysts speed up chemical reactions explained' },
        url: 'https://www.youtube.com/results?search_query=how+catalysts+speed+up+chemical+reactions+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Trong phòng thí nghiệm nhà trường, giáo viên thả hai đinh sắt giống nhau vào hai ống nghiệm: ống trái chứa 5 mL HCl 0,1 M, ống phải chứa 5 mL HCl 1 M.',
          en: 'In the school lab, a teacher drops two identical iron nails into two test tubes: the left holds 5 mL of 0.1 M HCl and the right holds 5 mL of 1 M HCl.'
        },
        prompt: {
          vi: 'Quan sát bọt khí thoát ra ở hai ống nghiệm, ống nào có phản ứng xảy ra nhanh hơn?',
          en: 'Comparing the gas bubbles rising in both tubes, which tube reacts faster?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai ống nghiệm chứa đinh sắt: ống HCl 0,1 M có 3 bọt khí, ống HCl 1 M có 9 bọt khí.',
            en: 'Two test tubes with iron nails: 0.1 M HCl tube has 3 bubbles, 1 M HCl tube has 9 bubbles.'
          }
        },
        options: [
          { text: { vi: 'Ống HCl 1 M (bên phải)', en: 'The 1 M HCl tube (right)' } },
          { text: { vi: 'Ống HCl 0,1 M, vì dung dịch càng loãng thì bọt khí càng dễ thoát ra', en: 'The 0.1 M HCl tube, because dilute acid lets bubbles escape faster' } },
          { text: { vi: 'Hai ống nhanh bằng nhau vì cùng thả đinh sắt có khối lượng giống nhau', en: 'Both react equally fast because both nails have the same mass' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Ống chứa HCl 1 M có nồng độ cao hơn nên sủi bọt nhanh và dày hơn. Tăng nồng độ làm tăng tốc độ phản ứng.',
          en: 'The 1 M HCl tube has a higher concentration, so it fizzes faster. Increasing concentration speeds up a reaction.'
        }
      },
      explore: {
        intro: {
          vi: 'Bấm lần lượt các nút điều chỉnh nồng độ, nhiệt độ, dạng hạt và chất xúc tác để so sánh bọt khí minh hoạ giữa ống thử và ống chuẩn.',
          en: 'Toggle concentration, temperature, solid form, and catalyst to compare illustrative fizzing against the baseline tube.'
        },
        widget: 'c8-reaction-rate/rate-lab',
        tasks: [
          { id: 't-conc', text: { vi: 'Tăng nồng độ lên 1 M để thấy tốc độ sủi bọt tăng lên.', en: 'Raise concentration to 1 M to see fizzing speed up.' }, auto: true },
          { id: 't-surface', text: { vi: 'Đổi chất rắn từ dạng viên sang bột mịn để tăng diện tích tiếp xúc.', en: 'Switch the solid from a lump to fine powder to increase surface area.' }, auto: true },
          { id: 't-cat', text: { vi: 'Thêm chất xúc tác và quan sát hạt xúc tác ở đáy ống.', en: 'Add the catalyst and observe its grains remaining at the bottom.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tốc độ phản ứng đặc trưng cho sự nhanh hay chậm của phản ứng, nhận biết qua bọt khí hoặc kết tủa.', en: 'Reaction rate describes how fast or slow a reaction occurs, tracked by gas bubbles or precipitate.' },
                alt: { vi: 'So sánh đốt cồn xảy ra rất nhanh và sắt gỉ xảy ra rất chậm.', en: 'Comparing fast alcohol combustion with slow iron rusting.' },
                svg: picFastSlow
              },
              {
                text: { vi: 'Tăng nồng độ chất phản ứng hoặc tăng nhiệt độ đều làm tăng tốc độ phản ứng hoá học.', en: 'Increasing reactant concentration or temperature both speed up a chemical reaction.' },
                alt: { vi: 'Mật độ hạt cao hơn ở nồng độ cao và mũi tên vận tốc dài hơn ở nhiệt độ cao.', en: 'Denser particles at high concentration and longer velocity arrows at high temperature.' },
                svg: picConcTemp
              },
              {
                text: { vi: 'Nghiền nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc, giúp phản ứng nhanh hơn hẳn dạng viên.', en: 'Crushing a solid increases contact surface area, making the reaction much faster than a lump.' },
                alt: { vi: '1 g đá vôi dạng viên lớn và 1 g đá vôi nghiền thành 4 mảnh nhỏ.', en: '1 g limestone lump versus 1 g crushed into 4 smaller pieces.' },
                svg: picSurface
              },
              {
                text: { vi: 'Chất xúc tác làm tăng tốc độ phản ứng nhưng giữ nguyên khối lượng và tính chất hoá học sau phản ứng.', en: 'A catalyst speeds up a reaction while keeping its own mass and chemical properties unchanged.' },
                alt: { vi: 'H2O2 3% phân huỷ thành H2O và O2 nhờ xúc tác MnO2 giữ nguyên khối lượng và tính chất.', en: '3% H2O2 decomposing into H2O and O2 with MnO2 catalyst unchanged afterward.' },
                svg: picCatalyst
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Nghiền nhỏ 1 g đá vôi sẽ tạo ra nhiều khí CO₂ hơn."** Sai. Cùng 1 g đá vôi chỉ sủi bọt nhanh hơn chứ tổng lượng khí vẫn bằng nhau. Tủ lạnh cũng chỉ làm chậm sự ôi thiu chứ không ngăn hoàn toàn.',
              en: '**"Crushing 1 g of limestone produces more total CO₂ gas."** Wrong. Equal 1 g samples only react faster; total gas stays the same. Fridges slow spoilage rather than stopping it completely.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Các thí nghiệm với acid HCl, dung dịch H₂O₂ hay bột MnO₂ chỉ tiến hành trong phòng thí nghiệm trường học có giáo viên giám sát, đeo kính bảo hộ và không chạm tay trần.',
              en: '**Lab safety:** Experiments with HCl, H₂O₂, or MnO₂ powder must only be done in a school lab supervised by a teacher with goggles and no bare-hand contact.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8rr-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Sau khi xúc tác cho phản ứng phân huỷ H₂O₂ kết thúc, chất xúc tác MnO₂ thay đổi như thế nào?',
                en: 'After catalyzing the decomposition of H₂O₂ to completion, how has the MnO₂ catalyst changed?'
              },
              explain: {
                vi: 'Chất xúc tác làm tăng tốc độ phản ứng nhưng không bị tiêu hao, giữ nguyên khối lượng và tính chất hoá học sau phản ứng.',
                en: 'A catalyst increases reaction rate without being consumed, keeping its mass and chemical properties unchanged.'
              },
              options: [
                {
                  text: { vi: 'Giữ nguyên khối lượng và tính chất hoá học', en: 'Keeps its mass and chemical properties' },
                  feedback: { vi: 'Chính xác: đó là đặc điểm cốt lõi của chất xúc tác.', en: 'Exact: that is the defining trait of a catalyst.' },
                  correct: true
                },
                {
                  text: { vi: 'Biến đổi hoàn toàn thành nước và khí oxygen thoát ra ngoài', en: 'Completely transforms into water and escaping oxygen gas' },
                  feedback: { vi: 'H₂O₂ mới bị phân huỷ thành H₂O và O₂; còn MnO₂ vẫn còn nguyên.', en: 'H₂O₂ decomposes into H₂O and O₂; MnO₂ itself remains unchanged.' }
                },
                {
                  text: { vi: 'Giảm mất một nửa khối lượng vì đã tham gia đẩy nhanh phản ứng', en: 'Loses half of its mass because it sped up the reaction' },
                  feedback: { vi: 'Chất xúc tác không bị tiêu hao về khối lượng sau khi phản ứng kết thúc.', en: 'A catalyst is not consumed in mass after the reaction finishes.' }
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
            vi: 'Sơ đồ 4 yếu tố làm tăng tốc độ phản ứng: nồng độ, nhiệt độ, diện tích tiếp xúc và chất xúc tác.',
            en: 'Summary map of the 4 factors increasing reaction rate: concentration, temperature, surface area, and catalyst.'
          }
        },
        keyPoints: [
          { text: { vi: 'Tốc độ phản ứng đặc trưng cho sự nhanh hay chậm của phản ứng.', en: 'Reaction rate describes how fast or slow a reaction occurs.' }, svg: picFastSlow, alt: { vi: 'Đốt cồn nhanh và sắt gỉ chậm.', en: 'Fast alcohol burning vs slow iron rusting.' } },
          { text: { vi: 'Tăng nồng độ hoặc tăng nhiệt độ làm phản ứng nhanh hơn.', en: 'Higher concentration or temperature makes reactions faster.' }, svg: picConcTemp, alt: { vi: 'Tăng nồng độ và tăng nhiệt độ.', en: 'Higher concentration and higher temperature.' } },
          { text: { vi: 'Nghiền nhỏ tăng diện tích tiếp xúc, không tăng tổng lượng sản phẩm.', en: 'Crushing increases surface area without increasing total product.' }, svg: picSurface, alt: { vi: '1 g viên lớn và 1 g nghiền thành 4 mảnh nhỏ.', en: '1 g lump vs 1 g crushed into 4 pieces.' } },
          { text: { vi: 'Chất xúc tác tăng tốc độ và giữ nguyên khối lượng, tính chất.', en: 'A catalyst speeds reactions while keeping its mass and properties.' }, svg: picCatalyst, alt: { vi: 'Xúc tác MnO2 giữ nguyên sau phản ứng phân huỷ H2O2.', en: 'MnO2 catalyst unchanged after H2O2 decomposition.' } }
        ],
        links: [
          {
            lesson: 'c8-reactions',
            note: {
              vi: 'Bài 2 giúp phân biệt phản ứng hoá học với biến đổi vật lí; Bài 7 đo xem phản ứng hoá học đó xảy ra nhanh hay chậm.',
              en: 'Lesson 2 identifies chemical reactions; Lesson 7 explores how fast or slow those reactions proceed.'
            }
          },
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Theo bài Nhiệt năng (Vật lí 8), nhiệt độ càng cao phân tử chuyển động càng nhanh, giải thích vì sao đun nóng làm tăng tốc độ phản ứng.',
              en: 'From Thermal Energy (Physics 8), higher temperature speeds up particles, explaining why heating accelerates reactions.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'c8rr-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Kết nối với bài Nhiệt năng (Vật lí 8): vì sao thả viên C sủi vào cốc nước nóng lại tan nhanh hơn trong cốc nước lạnh?',
              en: 'Connecting to Thermal Energy (Physics 8): why does an effervescent tablet dissolve faster in hot water than in cold water?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai cốc nước lạnh và nóng minh hoạ hạt chuyển động chậm ở nước lạnh và nhanh hơn ở nước nóng.',
                en: 'Cold and hot water beakers illustrating slower particles in cold water and faster particles in hot water.'
              }
            },
            explain: {
              vi: 'Nhiệt độ cao làm các phân tử chuyển động nhanh hơn, va chạm mạnh và thường xuyên hơn nên tốc độ phản ứng tăng.',
              en: 'Higher temperature makes particles move faster and collide more often and energetically, increasing the reaction rate.'
            },
            options: [
              {
                text: { vi: 'Nhiệt độ cao làm phân tử chuyển động nhanh và va chạm nhiều hơn', en: 'Higher temperature makes particles move faster and collide more' },
                feedback: { vi: 'Chuẩn xác: nhiệt năng tăng kéo theo chuyển động nhiệt nhanh hơn.', en: 'Spot on: higher thermal energy drives faster particle motion.' },
                correct: true
              },
              {
                text: { vi: 'Nước nóng đóng vai trò chất xúc tác hoá học không bị biến đổi sau phản ứng', en: 'Hot water acts as an unchanged chemical catalyst throughout the reaction' },
                feedback: { vi: 'Yếu tố ở đây là nhiệt độ, không phải chất xúc tác.', en: 'The factor here is temperature, not a catalyst.' }
              },
              {
                text: { vi: 'Nước nóng tự làm tăng gấp đôi khối lượng viên C sủi trước khi sủi bọt', en: 'Hot water doubles the mass of the tablet before fizzing begins' },
                feedback: { vi: 'Khối lượng viên C sủi không đổi; chỉ tốc độ phản ứng tăng nhờ nhiệt độ cao.', en: 'Tablet mass stays the same; only the reaction rate rises with temperature.' }
              }
            ]
          },
          {
            id: 'c8rr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Cho 1 g bột CaCO₃ và 1 g viên CaCO₃ vào hai cốc đựng lượng dư HCl 0,1 M giống nhau. Lan nói: "Cốc bột sinh tổng lượng khí CO₂ nhiều gấp đôi". Lan sai ở đâu?',
              en: '1 g powdered CaCO₃ and 1 g lump CaCO₃ react with equal excess 0.1 M HCl. Lan says: "Powder makes twice as much total CO₂." What is her mistake?'
            },
            explain: {
              vi: 'Cốc bột sủi bọt nhanh hơn và tan hết trước do diện tích tiếp xúc lớn hơn, nhưng cùng 1 g CaCO₃ nên tổng lượng khí CO₂ sinh ra bằng nhau.',
              en: 'Powder fizzes faster due to greater surface area, yet equal 1 g masses of CaCO₃ produce the exact same total CO₂.'
            },
            options: [
              {
                text: { vi: 'Cốc bột chỉ nhanh hơn, còn tổng lượng khí CO₂ cuối cùng bằng nhau', en: 'Powder only reacts faster; total CO₂ gas at the end is equal' },
                feedback: { vi: 'Rất chính xác: nghiền nhỏ tăng tốc độ chứ không tăng tổng lượng chất ban đầu.', en: 'Spot on: crushing raises speed, not the starting amount of reactant.' },
                correct: true
              },
              {
                text: { vi: 'Cốc dạng viên mới là cốc phản ứng nhanh hơn vì hạt rắn giữ nhiệt lâu hơn', en: 'The lump beaker actually reacts faster because solid lumps retain heat' },
                feedback: { vi: 'Ngược lại: dạng bột có diện tích bề mặt tiếp xúc lớn hơn nên phản ứng nhanh hơn.', en: 'Opposite: powder has larger contact surface area so it reacts faster.' }
              },
              {
                text: { vi: 'Hai cốc có tốc độ thoát bọt khí và thời điểm kết thúc hoàn toàn giống nhau', en: 'Both beakers fizz at the same speed and finish at the exact same moment' },
                feedback: { vi: 'Cốc bột phản ứng nhanh hơn hẳn và tan hết trước cốc dạng viên.', en: 'The powder beaker reacts noticeably faster and finishes first.' }
              }
            ]
          },
          {
            id: 'c8rr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Than cháy trong bình chứa khí oxygen tinh khiết sáng và nhanh hơn ngoài không khí là do yếu tố nào?',
              en: 'Charcoal burns brighter and faster in a jar of pure oxygen than in air because of which factor?'
            },
            explain: {
              vi: 'Trong bình oxygen, nồng độ khí oxygen cao hơn nhiều so với ngoài không khí nên tốc độ phản ứng cháy tăng mạnh.',
              en: 'Oxygen concentration inside the jar is much higher than in air, making combustion much faster.'
            },
            options: [
              {
                text: { vi: 'Nồng độ khí oxygen cao hơn', en: 'Higher oxygen concentration' },
                feedback: { vi: 'Chính xác: tăng nồng độ chất phản ứng làm tăng tốc độ phản ứng.', en: 'Exact: higher reactant concentration increases reaction rate.' },
                correct: true
              },
              {
                text: { vi: 'Thành bình thuỷ tinh đóng vai trò chất xúc tác đặc biệt cho phản ứng cháy', en: 'The glass jar wall acts as a special catalyst for combustion' },
                feedback: { vi: 'Thuỷ tinh không phải chất xúc tác; sự khác biệt là nồng độ oxygen.', en: 'Glass is not a catalyst; the difference is oxygen concentration.' }
              },
              {
                text: { vi: 'Diện tích bề mặt viên than tự nở rộng hơn khi đặt vào trong bình kín', en: 'The charcoal surface area expands automatically inside a closed jar' },
                feedback: { vi: 'Kích thước viên than không đổi; chính nồng độ oxygen cao làm than cháy bùng.', en: 'Charcoal size does not change; higher oxygen concentration speeds burning.' }
              }
            ]
          },
          {
            id: 'c8rr-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Trong thí nghiệm phân huỷ H₂O₂ 3%, giáo viên thêm đúng 0,5 g bột xúc tác MnO₂. Sau khi phản ứng kết thúc, lọc và sấy khô thu lại được bao nhiêu gam MnO₂?',
              en: 'In a 3% H₂O₂ decomposition experiment, the teacher adds 0.5 g of MnO₂ catalyst. After the reaction finishes, how many grams of dry MnO₂ are recovered?'
            },
            answer: 0.5,
            unit: { vi: 'g', en: 'g' },
            wrongFeedback: {
              vi: 'Chất xúc tác không bị tiêu hao trong phản ứng nên khối lượng MnO₂ vẫn giữ nguyên 0,5 g.',
              en: 'A catalyst is not consumed during the reaction, so the MnO₂ mass stays 0.5 g.'
            },
            explain: {
              vi: 'Chất xúc tác không bị tiêu hao trong phản ứng nên khối lượng MnO₂ thu lại vẫn đúng bằng 0,5 g.',
              en: 'A catalyst is not consumed during the reaction, so the recovered mass of MnO₂ remains 0.5 g.'
            }
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng 4 yếu tố tốc độ phản ứng vào nấu nướng, bảo quản thực phẩm, nung vôi và sinh học.',
          en: 'Apply the 4 reaction-rate factors to cooking, food storage, lime kilns, and biology.'
        },
        questions: [
          {
            id: 'c8rr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Việc làm nào sau đây áp dụng đúng cách TĂNG diện tích bề mặt tiếp xúc để phản ứng xảy ra nhanh hơn?',
              en: 'Which everyday practice correctly INCREASES contact surface area to speed up a reaction?'
            },
            explain: {
              vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi khi nhóm bếp đều làm tăng diện tích tiếp xúc; tủ lạnh và nồi áp suất điều chỉnh nhiệt độ.',
              en: 'Crushing limestone before kilning and splitting firewood increase surface area; fridges and pressure cookers adjust temperature.'
            },
            options: [
              {
                text: { vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi khi nhóm bếp', en: 'Crushing limestone before kilning and splitting firewood' },
                feedback: { vi: 'Chuẩn xác: chia nhỏ chất rắn làm tăng mạnh diện tích bề mặt tiếp xúc.', en: 'Spot on: breaking solids into smaller pieces greatly increases surface area.' },
                correct: true
              },
              {
                text: { vi: 'Đặt thịt cá tươi vào ngăn mát tủ lạnh ngay sau khi mua về để giữ tươi lâu hơn', en: 'Storing fresh meat and fish in a refrigerator right after shopping to keep them fresh' },
                feedback: { vi: 'Tủ lạnh hạ nhiệt độ để làm chậm phản ứng ôi thiu.', en: 'A refrigerator lowers temperature to slow spoilage reactions.' }
              },
              {
                text: { vi: 'Cho một ít bột MnO₂ vào dung dịch H₂O₂ trong phòng thí nghiệm trường học', en: 'Adding a pinch of MnO₂ powder to H₂O₂ solution in the school science lab' },
                feedback: { vi: 'MnO₂ là chất xúc tác chứ không phải cách tăng diện tích tiếp xúc của H₂O₂.', en: 'MnO₂ acts as a catalyst rather than increasing the surface area of H₂O₂.' }
              }
            ]
          },
          {
            id: 'c8rr-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Khi nhai cơm trong miệng, enzyme amylase có trong nước bọt đóng vai trò gì trong quá trình chuyển tinh bột thành đường?',
              en: 'When chewing rice, what role does the enzyme amylase in saliva play in converting starch into sugar?'
            },
            explain: {
              vi: 'Enzyme amylase là chất xúc tác sinh học đẩy nhanh quá trình chuyển hoá tinh bột thành đường mà không bị tiêu hao.',
              en: 'Amylase is a biological catalyst that speeds up converting starch into sugar without being consumed.'
            },
            options: [
              {
                text: { vi: 'Chất xúc tác sinh học đẩy nhanh phản ứng', en: 'Biological catalyst speeding up the reaction' },
                feedback: { vi: 'Chính xác: enzyme là chất xúc tác sinh học quan trọng trong cơ thể.', en: 'Exact: enzymes are vital biological catalysts in living organisms.' },
                correct: true
              },
              {
                text: { vi: 'Chất phản ứng trực tiếp biến đổi hết khối lượng thành đường ngọt thay tinh bột', en: 'A reactant that turns all of its own mass into sweet sugar instead of starch' },
                feedback: { vi: 'Tinh bột mới chuyển hoá thành đường; enzyme chỉ xúc tác và không bị tiêu hao.', en: 'Starch turns into sugar; the enzyme catalyzes without being consumed.' }
              },
              {
                text: { vi: 'Chất làm hạ nhiệt độ trong khoang miệng để ngăn chặn mọi phản ứng hoá học', en: 'A cooling agent that lowers mouth temperature to stop chemical reactions' },
                feedback: { vi: 'Amylase giúp đẩy nhanh quá trình tiêu hoá tinh bột, không phải làm chậm.', en: 'Amylase accelerates starch digestion rather than slowing it down.' }
              }
            ]
          },
          {
            id: 'c8rr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Giải thích ngắn gọn: (1) Vì sao để thức ăn trong tủ lạnh lâu hỏng hơn, nhưng để quá lâu vẫn ôi thiu? (2) Vì sao khi ủ bột làm bánh mì người ta cho men và để ở nơi ấm?',
              en: 'Explain briefly: (1) Why does food keep longer in a fridge yet still spoil eventually? (2) Why do bakers add yeast and let bread dough rise in a warm spot?'
            },
            explain: {
              vi: 'Tủ lạnh hạ nhiệt độ nên chỉ làm chậm chứ không dừng hẳn phản ứng ôi thiu; còn ủ bột kết hợp men (chất xúc tác sinh học) và nơi ấm (tăng nhiệt độ) để đẩy nhanh sự lên men.',
              en: 'A fridge lowers temperature to slow rather than stop spoilage; rising dough combines yeast (biological catalyst) and warmth (higher temperature) to speed fermentation.'
            },
            model: {
              vi: '(1) Tủ lạnh hạ nhiệt độ nên làm chậm tốc độ các phản ứng gây ôi thiu, nhưng không làm tốc độ bằng 0 nên để quá lâu thức ăn vẫn hỏng. (2) Men cung cấp chất xúc tác sinh học và nơi ấm tăng nhiệt độ, cả hai yếu tố đều đẩy nhanh quá trình lên men giúp bột nở nhanh.',
              en: '(1) A fridge lowers temperature to slow spoilage reactions, but the rate is not zero so food still spoils eventually. (2) Yeast supplies biological catalysts and warmth raises temperature; both speed up fermentation so dough rises faster.'
            },
            points: [
              { vi: 'Tủ lạnh hạ nhiệt độ làm chậm phản ứng ôi thiu nhưng không dừng hẳn', en: 'Fridge lowers temperature to slow spoilage without stopping it' },
              { vi: 'Men (chất xúc tác) và nơi ấm (nhiệt độ cao) cùng đẩy nhanh quá trình lên men', en: 'Yeast (catalyst) and warmth (temperature) both speed up fermentation' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'c8rr-r1',
            front: { vi: 'Tốc độ phản ứng hoá học cho biết điều gì?', en: 'What does chemical reaction rate tell us?' },
            back: { vi: 'Cho biết phản ứng hoá học xảy ra nhanh hay chậm (nhận biết qua lượng khí thoát ra, kết tủa, độ đổi màu...).', en: 'How fast or slow a chemical reaction occurs (observed via gas bubbles, precipitate, or colour change).' }
          },
          {
            id: 'c8rr-r2',
            front: { vi: 'Kể tên 4 yếu tố chính ảnh hưởng đến tốc độ phản ứng trong KHTN 8.', en: 'Name the 4 main factors affecting reaction rate in Grade 8 Science.' },
            back: { vi: 'Nồng độ, nhiệt độ, diện tích bề mặt tiếp xúc và chất xúc tác.', en: 'Concentration, temperature, contact surface area, and catalysts.' }
          },
          {
            id: 'c8rr-r3',
            front: { vi: 'Nghiền nhỏ 1 g đá vôi có làm tăng tổng lượng khí CO₂ sinh ra không?', en: 'Does crushing 1 g of limestone increase the total amount of CO₂ gas produced?' },
            back: { vi: 'Không. Chỉ làm tăng diện tích tiếp xúc nên phản ứng nhanh hơn, còn tổng lượng khí vẫn như nhau.', en: 'No. It only increases surface area for a faster rate; total gas produced stays the same.' }
          },
          {
            id: 'c8rr-r4',
            front: { vi: 'Nêu hai đặc điểm nhận diện chất xúc tác.', en: 'State two defining features of a catalyst.' },
            back: { vi: 'Làm tăng tốc độ phản ứng và giữ nguyên khối lượng, tính chất hoá học sau khi phản ứng kết thúc.', en: 'Increases reaction rate and keeps its own mass and chemical properties unchanged afterward.' }
          },
          {
            id: 'c8rr-r5',
            front: { vi: 'Vì sao bảo quản thức ăn trong tủ lạnh giữ tươi lâu hơn nhưng để quá lâu vẫn hỏng?', en: 'Why does refrigeration keep food fresh longer yet not forever?' },
            back: { vi: 'Nhiệt độ thấp chỉ làm chậm tốc độ các phản ứng ôi thiu chứ không làm tốc độ giảm về 0.', en: 'Low temperature slows spoilage reactions but does not reduce their rate to zero.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
