/* [Gemini] Lô LO-4 — KHTN 8 KNTT, Chương I Bài 7 (Tốc độ phản ứng và chất xúc tác). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /** Open test tube with a round bottom: cx = middle, y = rim, h = height, level = height of the liquid. */
  function tube(cx, y, h, level, fill) {
    var l = cx - 26, r = cx + 26, d = y + h;
    return '<path d="M' + l + ' ' + (d - level) + ' V' + (d - 26) + ' Q' + l + ' ' + d + ' ' + cx + ' ' + d + ' Q' + r + ' ' + d + ' ' + r + ' ' + (d - 26) + ' V' + (d - level) + ' Z" fill="' + fill + '"/>' +
      '<path d="M' + (l - 6) + ' ' + y + ' H' + l + ' V' + (d - 26) + ' Q' + l + ' ' + d + ' ' + cx + ' ' + d + ' Q' + r + ' ' + d + ' ' + r + ' ' + (d - 26) + ' V' + y + ' H' + (r + 6) + '" fill="none" stroke="#475569" stroke-width="3"/>';
  }
  function dots(list, cls) {
    return list.map(function (p) { return '<circle class="' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>'; }).join('');
  }
  function nail(cx) {
    return '<g data-nail="1"><rect x="' + (cx - 3) + '" y="132" width="6" height="52" fill="#64748b"/><rect x="' + (cx - 9) + '" y="127" width="18" height="6" rx="2" fill="#475569"/><polygon points="' + (cx - 3) + ',184 ' + (cx + 3) + ',184 ' + cx + ',193" fill="#64748b"/></g>';
  }

  /* 1. Hook figure: the same iron nail in 0.2 M HCl (3 bubbles) and 2 M HCl (9 bubbles) — no slow/fast spoiler labels */
  var picHook = card(
    tube(106, 22, 180, 106, '#dbeafe') + nail(106) + dots([[92, 168], [120, 148], [94, 122]], 'bubble-low') +
    tube(294, 22, 180, 106, '#dbeafe') + nail(294) + dots([[280, 178], [308, 170], [279, 158], [308, 150], [281, 138], [307, 130], [280, 118], [308, 111], [294, 107]], 'bubble-high') +
    T(106, 230, 'HCl 0,2 M', '0.2 M HCl', { size: 23, weight: 700, fill: '#0369a1' }) +
    T(294, 230, 'HCl 2 M', '2 M HCl', { size: 23, weight: 700, fill: '#0369a1' }),
    268
  );

  /* 2. Why chain 1: Fast (alcohol burner) vs Slow (rusty iron nail) */
  var picFastSlow = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    /* Alcohol lamp */
    '<path d="M84,124 H122 L130,144 H76 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
    '<rect x="96" y="114" width="14" height="10" fill="#94a3b8"/>' +
    '<path d="M103 42 C118 64, 126 84, 114 106 C108 115, 98 115, 92 106 C80 84, 88 64, 103 42 Z" fill="#f97316"/>' +
    '<path d="M103 66 C110 78, 114 90, 108 100 C105 105, 101 105, 98 100 C92 90, 96 78, 103 66 Z" fill="#fde047"/>' +
    T(103, 172, 'Cháy: nhanh', 'Burning: fast', { size: 23, weight: 700, fill: '#c2410c' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect x="256" y="84" width="82" height="20" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
    '<circle cx="278" cy="94" r="7" fill="#b45309" opacity="0.85"/>' +
    '<circle cx="310" cy="94" r="8" fill="#b45309" opacity="0.85"/>' +
    T(297, 172, 'Sắt gỉ: chậm', 'Rust: slow', { size: 23, weight: 700, fill: '#475569' }),
    224
  );

  /* 3. Why chain 2: Concentration & Temperature */
  var picConcTemp = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    '<path d="M62,48 V126 H144 V48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>' +
    '<circle cx="84" cy="76" r="7" fill="#2563eb"/><circle cx="116" cy="68" r="7" fill="#2563eb"/>' +
    '<circle cx="128" cy="96" r="7" fill="#2563eb"/><circle cx="92" cy="108" r="7" fill="#2563eb"/>' +
    '<circle cx="112" cy="106" r="7" fill="#2563eb"/>' +
    T(103, 168, '↑ Nồng độ', '↑ Conc.', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
    '<circle cx="264" cy="76" r="9" fill="#ef4444"/><line x1="274" y1="76" x2="314" y2="76" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="314,70 326,76 314,82" fill="#dc2626"/>' +
    '<circle cx="322" cy="108" r="9" fill="#ef4444"/><line x1="312" y1="108" x2="272" y2="108" stroke="#dc2626" stroke-width="3"/>' +
    '<polygon points="272,102 260,108 272,114" fill="#dc2626"/>' +
    T(297, 168, '↑ Nhiệt độ', '↑ Temp.', { size: 23, weight: 700, fill: '#b91c1c' }),
    224
  );

  /* 4. Why chain 3: Surface area — 1 whole lump vs 4 crushed pieces of 1 g CaCO3; 56 x 56 = 4 x (28 x 28) */
  var picSurface = card(
    '<rect x="14" y="14" width="178" height="196" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>' +
    '<rect class="piece-whole" x="75" y="52" width="56" height="56" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>' +
    T(103, 162, '1 g dạng viên', '1 g lump', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="208" y="14" width="178" height="196" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="260" y="46" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="302" y="46" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="260" y="84" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    '<rect class="piece-crushed" x="302" y="84" width="28" height="28" rx="4" fill="#94a3b8" stroke="#15803d" stroke-width="2"/>' +
    T(297, 162, '1 g đã nghiền', '1 g crushed', { size: 23, weight: 700, fill: '#15803d' }),
    224
  );

  /* 5. Why chain 4: Lab balance, 2.0 g of black MnO2 before and after the H2O2 reaction (no verbatim answer leak) */
  function scale(cx, vi, en) {
    return '<path data-mno2="1" d="M' + (cx - 26) + ' 62 Q' + cx + ' 34 ' + (cx + 26) + ' 62 Z" fill="#1f2937"/><rect x="' + (cx - 44) + '" y="62" width="88" height="8" rx="3" fill="#94a3b8"/>' +
      '<rect x="' + (cx - 60) + '" y="74" width="120" height="62" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      T(cx, 102, '2,0 g', '2.0 g', { size: 23, weight: 700, fill: '#0f172a' }) + T(cx, 164, vi, en, { size: 23, weight: 700, fill: '#334155' });
  }
  var picCatalyst = card(
    scale(76, 'Trước', 'Before') + scale(324, 'Sau', 'After') +
    tube(200, 16, 124, 70, '#e0f2fe') + '<path data-mno2="1" d="M181 130 Q200 116 219 130 Q212 139 200 139 Q188 139 181 130 Z" fill="#1f2937"/>' +
    dots([[188, 110], [204, 102], [214, 112], [192, 90], [208, 84]], 'bubble-o2') +
    T(200, 166, 'H₂O₂', 'H₂O₂', { size: 23, weight: 700, fill: '#0369a1' }) +
    T(200, 218, 'Lọc, sấy rồi cân lại', 'Filter, dry, weigh again', { size: 23, weight: 700, fill: '#0f766e' }),
    254
  );

  /* 6. Summary map */
  var picSummary = card(
    '<rect x="12" y="12" width="376" height="62" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 38, '4 yếu tố tốc độ phản ứng', '4 reaction rate factors', { size: 23, weight: 800, fill: '#1d4ed8' }) +
    '<rect x="12" y="86" width="182" height="184" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(103, 114, '↑ Nồng độ', '↑ Concentration', { size: 23, weight: 700, fill: '#1d4ed8' }) +
    T(103, 172, '↑ Nhiệt độ', '↑ Temperature', { size: 23, weight: 700, fill: '#b91c1c' }) +
    T(103, 230, '↑ Diện tích', '↑ Surface area', { size: 23, weight: 700, fill: '#334155' }) +
    '<rect x="206" y="86" width="182" height="184" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
    '<path data-mno2="1" d="M264 142 Q297 104 330 142 Z" fill="#1f2937"/>' +
    T(297, 172, 'Chất xúc tác', 'Catalyst', { size: 23, weight: 700, fill: '#92400e' }) +
    T(297, 230, 'Không hao hụt', 'Not used up', { size: 23, weight: 700, fill: '#334155' }),
    284
  );

  /* 7. Connect figure linking p8-thermal-energy: same tablets, cold and hot water; no moving particles, they are the answer */
  function cup(cx, fill, top) {
    return '<rect x="' + (cx - 58) + '" y="76" width="116" height="86" fill="' + fill + '"/><path d="M' + (cx - 60) + ' 40 V164 H' + (cx + 60) + ' V40" fill="none" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (cx + 31) + '" y="52" width="10" height="82" rx="5" fill="#ffffff" stroke="#475569" stroke-width="2"/><circle cx="' + (cx + 36) + '" cy="140" r="9" fill="#dc2626"/><rect class="thermo-level" x="' + (cx + 34) + '" y="' + top + '" width="4" height="' + (140 - top) + '" fill="#dc2626"/>' +
      '<rect class="tablet" x="' + (cx - 34) + '" y="144" width="38" height="14" rx="5" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>';
  }
  var picConnect = card(
    cup(100, '#dbeafe', 112) + cup(300, '#fee2e2', 66) +
    T(100, 194, 'Nước lạnh', 'Cold water', { size: 23, weight: 700, fill: '#1d4ed8' }) + T(300, 194, 'Nước nóng', 'Hot water', { size: 23, weight: 700, fill: '#b91c1c' }),
    232
  );

  root.KL.registerLesson({
    id: 'c8-reaction-rate',
    version: 2,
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
          vi: 'Trong phòng thí nghiệm nhà trường, thầy cô thả hai đinh sắt giống nhau vào hai ống nghiệm cùng một lúc: ống trái chứa 10 mL HCl 0,2 M, ống phải chứa 10 mL HCl 2 M.',
          en: 'In the school lab, a teacher drops two identical iron nails into two test tubes at the same moment: the left holds 10 mL of 0.2 M HCl and the right holds 10 mL of 2 M HCl.'
        },
        prompt: {
          vi: 'Quan sát bọt khí thoát ra ở hai ống nghiệm, ống nào có phản ứng xảy ra nhanh hơn?',
          en: 'Comparing the gas bubbles rising in both tubes, which tube reacts faster?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Hai ống nghiệm hở miệng, mỗi ống có một đinh sắt như nhau: ống HCl 0,2 M có 3 bọt khí, ống HCl 2 M có 9 bọt khí.',
            en: 'Two open test tubes, each with the same kind of iron nail: the 0.2 M HCl tube has 3 bubbles, the 2 M HCl tube has 9 bubbles.'
          }
        },
        options: [
          { text: { vi: 'Ống HCl 2 M (bên phải)', en: 'The 2 M HCl tube (right)' } },
          { text: { vi: 'Ống HCl 0,2 M (bên trái)', en: 'The 0.2 M HCl tube (left)' } },
          { text: { vi: 'Cả hai ống nhanh như nhau', en: 'Both tubes react equally' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Ống chứa HCl 2 M có nồng độ cao hơn nên sủi bọt nhanh và dày hơn. Tăng nồng độ làm tăng tốc độ phản ứng.',
          en: 'The 2 M HCl tube has a higher concentration, so it fizzes faster. Increasing concentration speeds up a reaction.'
        }
      },
      explore: {
        intro: {
          vi: 'Hai ống có cùng lượng chất rắn và dung dịch. Con đoán trước, rồi bấm nút đổi nồng độ, nhiệt độ, dạng chất rắn, chất xúc tác ở ống thử và so bọt khí với ống chuẩn.',
          en: 'Both tubes hold the same amounts of solid and solution. Predict first, then change the concentration, temperature, solid form, or catalyst in the test tube and compare its bubbles with the baseline tube.'
        },
        widget: 'c8-reaction-rate/rate-lab',
        tasks: [
          { id: 't-conc', text: { vi: 'Bật nồng độ 2 M. Ống nào sủi bọt nhanh hơn?', en: 'Turn on the 2 M concentration. Which tube fizzes faster?' }, auto: true },
          { id: 't-surface', text: { vi: 'Đổi chất rắn sang dạng bột mịn, cùng khối lượng. Ống nào sủi bọt nhanh hơn?', en: 'Switch the solid to fine powder of the same mass. Which tube fizzes faster?' }, auto: true },
          { id: 't-cat', text: { vi: 'Thêm chất xúc tác rồi so tốc độ sủi bọt với ống chuẩn.', en: 'Add the catalyst and compare the fizzing with the baseline tube.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Tốc độ phản ứng cho biết phản ứng nhanh hay chậm, nhận biết qua bọt khí hoặc kết tủa.', en: 'Reaction rate describes how fast or slow a reaction occurs, tracked by bubbles or precipitate.' },
                alt: { vi: 'Ô trái: đèn cồn đang cháy, ghi nhanh. Ô phải: thanh sắt có vết gỉ, ghi chậm.', en: 'Left panel: a burning alcohol lamp, labelled fast. Right panel: an iron bar with rust spots, labelled slow.' },
                svg: picFastSlow
              },
              {
                text: { vi: 'Tăng nồng độ chất phản ứng hoặc tăng nhiệt độ đều làm tăng tốc độ phản ứng hoá học.', en: 'Increasing reactant concentration or temperature both speed up a chemical reaction.' },
                alt: { vi: 'Ô trái: cốc dung dịch có năm hạt, ghi tăng nồng độ. Ô phải: hai hạt có mũi tên chuyển động, ghi tăng nhiệt độ.', en: 'Left panel: a beaker with five particles, labelled higher concentration. Right panel: two particles with motion arrows, labelled higher temperature.' },
                svg: picConcTemp
              },
              {
                text: { vi: 'Nghiền nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc, giúp phản ứng nhanh hơn hẳn dạng viên.', en: 'Crushing a solid increases contact surface area, making the reaction much faster than a lump.' },
                alt: { vi: '1 g đá vôi dạng viên lớn và 1 g đá vôi nghiền thành 4 mảnh nhỏ.', en: '1 g limestone lump versus 1 g crushed into 4 smaller pieces.' },
                svg: picSurface
              },
              {
                text: { vi: 'Thầy cô thêm 2,0 g MnO₂ vào H₂O₂, bọt khí thoát ra nhanh. Lọc, sấy rồi cân lại vẫn được 2,0 g.', en: 'A teacher adds 2.0 g of MnO₂ to H₂O₂ and it fizzes fast. Filtered, dried and weighed again, it is still 2.0 g.' },
                alt: { vi: 'Hai cân đều chỉ 2,0 g bột MnO₂ màu đen, trước và sau thí nghiệm với H₂O₂.', en: 'Two scales both show 2.0 g of black MnO₂ powder, before and after the experiment with H₂O₂.' },
                svg: picCatalyst
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**"Chất xúc tác tự tạo ra sản phẩm."** Sai. MnO₂ để một mình không sinh ra khí oxygen. Khí thoát ra từ H₂O₂; MnO₂ chỉ giúp phản ứng vốn có xảy ra nhanh hơn.',
              en: '**"A catalyst makes the product itself."** Wrong. MnO₂ on its own gives no oxygen. The gas comes from H₂O₂; MnO₂ only makes an existing reaction faster.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn phòng thí nghiệm:** Dùng đèn cồn, đốt than trong khí oxygen, trộn H₂O₂ với MnO₂ hay dùng acid HCl chỉ do thầy cô thực hiện. Con không bao giờ tự đun hay tự trộn hoá chất.',
              en: '**Lab safety:** Using an alcohol lamp, burning charcoal in oxygen, mixing H₂O₂ with MnO₂, and using HCl are done only by the teacher. Never heat or mix chemicals on your own.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'c8rr-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Thầy cô lọc lấy bột MnO₂ sau thí nghiệm phân huỷ H₂O₂, sấy khô rồi cho vào ống H₂O₂ mới thì khí vẫn thoát ra rất nhanh. Điều này chứng tỏ điều gì về MnO₂?',
                en: 'The teacher filters and dries MnO₂ after an H₂O₂ lab, adds it to fresh H₂O₂, and it fizzes fast again. What does this prove about MnO₂?'
              },
              explain: {
                vi: 'MnO₂ là chất xúc tác: nó làm tăng tốc độ phản ứng nhưng không bị biến đổi thành chất khác nên có thể dùng lại.',
                en: 'MnO₂ is a catalyst: it speeds up the reaction without turning into another substance, so it can be reused.'
              },
              options: [
                {
                  text: { vi: 'Không biến đổi thành chất khác sau phản ứng', en: 'Does not turn into another substance afterward' },
                  feedback: { vi: 'Chính xác: chất xúc tác giữ nguyên tính chất hoá học nên vẫn xúc tác tiếp được.', en: 'Exact: a catalyst keeps its chemical properties and can catalyze again.' },
                  correct: true
                },
                {
                  text: { vi: 'Chuyển hoá hết thành khí O₂ và nước', en: 'Turns completely into oxygen gas and water' },
                  feedback: { vi: 'H₂O₂ mới bị phân huỷ thành H₂O và O₂; còn MnO₂ vẫn còn nguyên.', en: 'H₂O₂ decomposes into H₂O and O₂; MnO₂ itself remains unchanged.' }
                },
                {
                  text: { vi: 'Chỉ có tác dụng đúng một lần rồi mất hẳn tính chất', en: 'Works only a single time and loses all activity' },
                  feedback: { vi: 'Bột MnO₂ sau khi lọc sấy vẫn xúc tác mạnh cho mẻ H₂O₂ mới.', en: 'Recovered dry MnO₂ still catalyzes a fresh batch of H₂O₂ effectively.' }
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
          { text: { vi: 'Nghiền nhỏ chất rắn làm tăng diện tích bề mặt tiếp xúc.', en: 'Crushing a solid increases its contact surface area.' }, svg: picSurface, alt: { vi: '1 g viên lớn và 1 g nghiền thành 4 mảnh nhỏ.', en: '1 g lump vs 1 g crushed into 4 pieces.' } },
          { text: { vi: 'Chất xúc tác tăng tốc độ và giữ nguyên khối lượng, tính chất.', en: 'A catalyst speeds reactions while keeping its mass and properties.' }, svg: picCatalyst, alt: { vi: 'Hai cân đều chỉ 2,0 g bột MnO₂ màu đen, trước và sau thí nghiệm với H₂O₂.', en: 'Two scales both show 2.0 g of black MnO₂ powder, before and after the experiment with H₂O₂.' } }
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
              vi: 'Bài Nhiệt năng (Vật lí 8) cho biết các hạt chuyển động thế nào khi nhiệt độ đổi. Dùng ý đó cho câu viên C sủi.',
              en: 'Thermal Energy (Physics 8) shows how particles move when temperature changes. Use that idea in the tablet question.'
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
              vi: 'Nối với bài Nhiệt năng: cô thả hai viên C sủi giống nhau vào cốc nước lạnh và cốc nước nóng. Viên trong nước nóng tan hết trước. Trong cốc nóng có gì khác?',
              en: 'Link to Thermal Energy: a teacher drops identical effervescent tablets into cold and hot water. The one in hot water finishes first. What is different in the hot cup?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Hai viên C sủi giống nhau trong cốc nước lạnh và cốc nước nóng, mỗi cốc có nhiệt kế.',
                en: 'Two identical effervescent tablets in cold water and hot water, each cup with a thermometer.'
              }
            },
            explain: {
              vi: 'Nhiệt độ cao làm các hạt chuyển động nhanh, va chạm mạnh và nhiều lần hơn nên phản ứng nhanh hơn. Viên C sủi là thuốc bổ, chỉ dùng khi người lớn đưa.',
              en: 'Higher temperature makes particles move faster and collide harder and more often, so the reaction is faster. Effervescent tablets are a supplement: only take one an adult gives you.'
            },
            options: [
              {
                text: { vi: 'Các hạt va chạm mạnh và nhiều lần hơn', en: 'Particles collide harder and more often' },
                correct: true,
                feedback: { vi: 'Đúng: nước nóng có các hạt chuyển động nhanh hơn, nên chất trong viên gặp nhau phản ứng nhanh hơn.', en: 'Right: particles move faster in hot water, so the substances in the tablet meet and react sooner.' }
              },
              {
                text: { vi: 'Nước nóng trở thành một chất xúc tác', en: 'Hot water has turned into a catalyst' },
                feedback: { vi: 'Cốc lạnh cũng là nước như thế. Cái khác nhau là nhiệt độ, không phải thêm chất mới.', en: 'The cold cup holds the same water. What differs is the temperature, not a new substance.' }
              },
              {
                text: { vi: 'Viên C có nhiều chất để phản ứng hơn', en: 'The tablet holds more stuff to react' },
                feedback: { vi: 'Hai viên giống nhau nên lượng chất bằng nhau; chỉ thời gian phản ứng khác nhau.', en: 'The tablets are identical, so the amounts are equal; only the time taken differs.' }
              }
            ]
          },
          {
            id: 'c8rr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Thầy cô cho 2 g bột và 2 g viên CaCO₃ vào hai cốc HCl dư. Sau 1 phút, cốc bột thu 200 mL khí, cốc viên thu 100 mL. Lan nói bột cho tổng lượng khí gấp đôi. Lan sai ở đâu?',
              en: 'A teacher puts 2 g of powdered and 2 g of lump CaCO₃ into excess HCl. After 1 minute the powder has given 200 mL of gas, the lumps 100 mL. Lan says powder makes twice the total gas. What is her mistake?'
            },
            explain: {
              vi: 'Bột có diện tích tiếp xúc lớn hơn nên lúc 1 phút nhiều khí hơn. Nhưng cả hai đều có 2 g CaCO₃ và HCl dư, nên khi phản ứng xong tổng lượng khí bằng nhau.',
              en: 'Powder has more contact area, so it is ahead at 1 minute. But both start with 2 g of CaCO₃ and excess HCl, so the total gas is the same in the end.'
            },
            options: [
              {
                text: { vi: 'Lấy lượng khí lúc 1 phút làm tổng lượng khí', en: 'Taking the gas at 1 minute as the total' },
                correct: true,
                feedback: { vi: 'Đúng: lúc 1 phút cốc viên vẫn đang sủi. Khi cả hai phản ứng hết, lượng khí bằng nhau.', en: 'Right: at 1 minute the lumps are still fizzing. Once both have finished, the gas is equal.' }
              },
              {
                text: { vi: 'Quên rằng dạng viên mới sủi bọt nhanh hơn', en: 'Forgetting that lumps fizz faster than powder' },
                feedback: { vi: 'Số đo cho thấy ngược lại: sau 1 phút cốc bột có nhiều khí hơn, tức là nhanh hơn.', en: 'The readings show the opposite: powder made more gas in 1 minute, so it is faster.' }
              },
              {
                text: { vi: 'Đo sai, vì hai cốc lúc nào cũng nhiều khí như nhau', en: 'Misreading, as both always hold equal gas' },
                feedback: { vi: 'Hai cốc chỉ bằng nhau khi đã phản ứng hết. Giữa chừng, cốc nhanh hơn có nhiều khí hơn.', en: 'They are equal only once both have finished. Part-way through, the faster one has more gas.' }
              }
            ]
          },
          {
            id: 'c8rr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Trong thí nghiệm do thầy cô thực hiện, đưa que than đang cháy dở vào bình khí oxygen tinh khiết thì than bùng sáng hơn ngoài không khí là do yếu tố nào?',
              en: 'In a teacher-led demo, a glowing charcoal piece burns brighter and faster in a jar of pure oxygen than in air because of which factor?'
            },
            explain: {
              vi: 'Trong bình oxygen, nồng độ khí oxygen cao hơn nhiều so với ngoài không khí nên tốc độ phản ứng cháy tăng mạnh.',
              en: 'Oxygen concentration inside the jar is much higher than in air, making combustion much faster.'
            },
            options: [
              {
                text: { vi: 'Nồng độ khí oxygen trong bình cao hơn nhiều', en: 'Oxygen concentration in the jar is much higher' },
                correct: true,
                feedback: { vi: 'Chính xác: tăng nồng độ chất phản ứng làm tăng tốc độ phản ứng.', en: 'Exact: higher reactant concentration increases reaction rate.' }
              },
              {
                text: { vi: 'Khí oxygen đóng vai trò là chất xúc tác', en: 'Oxygen gas is acting as a catalyst here' },
                feedback: { vi: 'Oxygen là chất phản ứng: nó bị dùng để tạo CO₂. Chất xúc tác thì không bị dùng đi.', en: 'Oxygen is a reactant: it is used up to make CO₂. A catalyst is not used up.' }
              },
              {
                text: { vi: 'Nhiệt độ trong bình kín cao sẵn hơn ngoài không khí', en: 'The closed jar starts much warmer than outside air' },
                feedback: { vi: 'Bình oxygen ban đầu ở cùng nhiệt độ phòng; chính nồng độ oxygen cao làm than cháy bùng.', en: 'The oxygen jar starts at room temperature; higher oxygen concentration speeds burning.' }
              }
            ]
          },
          {
            id: 'c8rr-p4',
            type: 'numeric',
            kind: 'compute',
            prompt: {
              vi: 'Hai phần H₂O₂ như nhau. Phần 1 để rất lâu mới phân huỷ hết, sinh 0,5 g oxygen. Thầy cô thêm 0,2 g MnO₂ vào phần 2, vài phút là phân huỷ hết. Phần 2 sinh bao nhiêu gam oxygen?',
              en: 'Two portions of H₂O₂ are identical. Portion 1 takes ages to break down fully, giving 0.5 g of oxygen. A teacher adds 0.2 g of MnO₂ to portion 2, which finishes in minutes. How many grams of oxygen does portion 2 give?'
            },
            answer: 0.5,
            unit: { vi: 'g', en: 'g' },
            commonErrors: [
              { value: 0.7, feedback: { vi: 'Con cộng thêm 0,2 g MnO₂. MnO₂ không biến thành khí oxygen.', en: 'You added the 0.2 g of MnO₂. MnO₂ does not turn into oxygen gas.' } },
              { value: 0.3, feedback: { vi: 'Con trừ đi 0,2 g MnO₂. MnO₂ không lấy bớt oxygen.', en: 'You took away the 0.2 g of MnO₂. MnO₂ does not use up any oxygen.' } },
              { value: 1, feedback: { vi: 'Nhanh hơn không có nghĩa là nhiều hơn. Lượng H₂O₂ ban đầu có thay đổi không?', en: 'Faster does not mean more. Did the starting amount of H₂O₂ change?' } }
            ],
            wrongFeedback: {
              vi: 'Khí oxygen sinh ra từ chất nào? Con so lượng chất đó ở hai phần.',
              en: 'Which substance does the oxygen come from? Compare its amount in the two portions.'
            },
            explain: {
              vi: 'Oxygen sinh ra từ H₂O₂. Hai phần có cùng lượng H₂O₂ và đều phân huỷ hết nên cùng cho 0,5 g. MnO₂ chỉ làm phản ứng xong sớm hơn.',
              en: 'The oxygen comes from H₂O₂. Both portions hold the same amount and break down fully, so both give 0.5 g. MnO₂ only makes it finish sooner.'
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
              vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi đều tăng diện tích tiếp xúc; hai việc còn lại cũng đúng thực tế nhưng thuộc yếu tố nhiệt độ và chất xúc tác.',
              en: 'Crushing limestone and splitting firewood increase surface area; the other two are also valid practices but involve temperature and a catalyst.'
            },
            options: [
              {
                text: { vi: 'Đập nhỏ đá vôi trước khi nung và chẻ nhỏ củi', en: 'Crushing limestone and splitting firewood' },
                feedback: { vi: 'Chuẩn xác: chia nhỏ chất rắn làm tăng mạnh diện tích bề mặt tiếp xúc.', en: 'Spot on: breaking solids into smaller pieces greatly increases surface area.' },
                correct: true
              },
              {
                text: { vi: 'Cất thịt cá tươi vào ngăn mát tủ lạnh ngay', en: 'Storing fresh meat and fish in the cold fridge' },
                feedback: { vi: 'Đây là việc làm đúng thực tế, nhưng thuộc yếu tố hạ nhiệt độ để làm chậm sự ôi thiu chứ không phải diện tích bề mặt.', en: 'This is a valid practice, but it lowers temperature to slow spoilage rather than changing surface area.' }
              },
              {
                text: { vi: 'Thầy cô thêm MnO₂ vào ống chứa dung dịch H₂O₂', en: 'Teacher adding MnO₂ to H₂O₂ solution' },
                feedback: { vi: 'Đây là thao tác đúng trong phòng thí nghiệm, nhưng thuộc yếu tố chất xúc tác chứ không phải diện tích bề mặt.', en: 'This is a valid lab practice, but it uses a catalyst rather than increasing surface area.' }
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
                text: { vi: 'Chất xúc tác sinh học đẩy nhanh phản ứng', en: 'Biological catalyst speeding the reaction' },
                feedback: { vi: 'Chính xác: enzyme là chất xúc tác sinh học quan trọng trong cơ thể.', en: 'Exact: enzymes are vital biological catalysts in living organisms.' },
                correct: true
              },
              {
                text: { vi: 'Chất tự biến đổi thành đường ngọt', en: 'Reactant turning completely into sugar' },
                feedback: { vi: 'Tinh bột mới chuyển hoá thành đường; enzyme chỉ xúc tác và không bị tiêu hao.', en: 'Starch turns into sugar; the enzyme catalyzes without being consumed.' }
              },
              {
                text: { vi: 'Chất làm tăng nồng độ tinh bột trong khoang miệng', en: 'Agent raising starch concentration in mouth' },
                feedback: { vi: 'Amylase không tạo thêm tinh bột; nó xúc tác để tinh bột chuyển thành đường nhanh hơn.', en: 'Amylase does not add starch; it catalyzes the breakdown of starch into sugar.' }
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
