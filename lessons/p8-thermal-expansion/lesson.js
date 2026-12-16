/* [Gemini] Lô LO-3 — KHTN 8 KNTT, Chương VI Bài 29 (Sự nở vì nhiệt). Tự soạn 100%. */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* 1. Hook figure: Eiffel Tower (324 m steel) growing +10 cm from winter to summer (magnified top) */
  var picHook = card(
    '<line x1="20" y1="154" x2="380" y2="154" stroke="#64748b" stroke-width="2.5"/>' +
    '<path d="M76,154 L96,52 L116,154 M84,122 H108 M88,90 H104" fill="none" stroke="#334155" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<line x1="96" y1="52" x2="306" y2="52" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>' +
    T(96, 178, 'Mùa đông: 324 m', 'Winter: 324 m', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    '<path d="M248,154 L268,30 L288,154 M256,120 H280 M260,86 H276" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M308,52 V30 M302,38 L308,30 L314,38" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="352" y="47" text-anchor="middle" fill="#dc2626" font-size="18" font-weight="800">+10 cm</text>' +
    T(288, 178, 'Mùa hè (phóng đại)', 'Summer (magnified)', { size: 18, weight: 700, fill: '#b91c1c' }),
    218
  );

  /* 2. Why chain 1: Exact SGK Table 29.1 bar chart (1 000 cm3 heated +50 C), single shared scale 1 px = 1 cm3 */
  var picTable = card(
    T(200, 22, 'Độ tăng thể tích (1 000 cm³, +50 °C)', 'Volume gain (1 000 cm³, +50 °C)', { size: 18, weight: 700, fill: '#1e293b' }) +
    /* Air: 183 cm3 -> width 183 px */
    T(104, 82, 'Khí', 'Gases', { size: 18, weight: 700, fill: '#0369a1', anchor: 'end' }) +
    '<rect x="114" y="72" width="183" height="22" rx="4" fill="#0284c7"/>' +
    '<text x="305" y="90" fill="#0369a1" font-size="18" font-weight="700">183 cm³</text>' +
    /* Alcohol: 58 cm3 -> width 58 px */
    T(104, 126, 'Rượu', 'Alcohol', { size: 18, weight: 700, fill: '#0284c7', anchor: 'end' }) +
    '<rect x="114" y="116" width="58" height="22" rx="4" fill="#38bdf8"/>' +
    '<text x="180" y="134" fill="#0284c7" font-size="18" font-weight="700">58 cm³</text>' +
    /* Aluminum: 3.45 cm3 -> width 4 px */
    T(104, 170, 'Nhôm', 'Al', { size: 18, weight: 700, fill: '#475569', anchor: 'end' }) +
    '<rect x="114" y="160" width="4" height="22" rx="1" fill="#64748b"/>' +
    '<text x="126" y="178" fill="#475569" font-size="18" font-weight="700">3,45 cm³</text>' +
    /* Copper: 2.55 cm3 -> width 3 px */
    T(104, 214, 'Đồng', 'Cu', { size: 18, weight: 700, fill: '#b45309', anchor: 'end' }) +
    '<rect x="114" y="204" width="3" height="22" rx="1" fill="#d97706"/>' +
    '<text x="126" y="222" fill="#b45309" font-size="18" font-weight="700">2,55 cm³</text>' +
    /* Iron: 1.80 cm3 -> width 2 px */
    T(104, 258, 'Sắt', 'Fe', { size: 18, weight: 700, fill: '#334155', anchor: 'end' }) +
    '<rect x="114" y="248" width="2" height="22" rx="1" fill="#334155"/>' +
    '<text x="126" y="266" fill="#334155" font-size="18" font-weight="700">1,80 cm³</text>',
    296
  );

  /* 3. Why chain 2: Bimetallic strip (left: cool straight, right: heated curved toward iron) */
  var picBimetallic = card(
    /* Left box: cool */
    '<rect x="14" y="14" width="174" height="156" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
    T(101, 40, 'Đồng (trên)', 'Copper (top)', { size: 18, weight: 700, fill: '#b45309' }) +
    '<rect x="34" y="84" width="134" height="11" rx="2" fill="#d97706"/>' +
    '<rect x="34" y="95" width="134" height="11" rx="2" fill="#475569"/>' +
    T(101, 134, 'Sắt (dưới)', 'Iron (bottom)', { size: 18, weight: 700, fill: '#334155' }) +
    T(101, 194, 'Lúc nguội: thẳng', 'Cool: straight', { size: 18, weight: 700, fill: '#334155' }) +
    /* Right box: heated */
    '<rect x="212" y="14" width="174" height="156" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(299, 40, 'Hơ nóng', 'Heated', { size: 18, weight: 700, fill: '#b91c1c' }) +
    '<path d="M232,84 Q299,100 366,134" fill="none" stroke="#d97706" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M232,95 Q299,111 366,145" fill="none" stroke="#475569" stroke-width="11" stroke-linecap="round"/>' +
    T(299, 194, 'Cong về phía sắt', 'Bends toward iron', { size: 18, weight: 700, fill: '#b91c1c' }),
    232
  );

  /* 4. Why chain 3: Winter frozen lake layers (0 C ice at top -> 4 C densest water at bottom) */
  var picWater = card(
    '<rect x="20" y="12" width="360" height="50" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>' +
    T(200, 32, 'Băng trên mặt: 0 °C', 'Surface ice: 0 °C', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="20" y="64" width="360" height="50" fill="#bae6fd"/>' +
    T(200, 84, 'Nước lạnh phía trên: 1–3 °C', 'Upper cold water: 1–3 °C', { size: 18, weight: 700, fill: '#0c4a6e' }) +
    '<rect x="20" y="116" width="360" height="92" rx="6" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>' +
    /* Simple fish icon at 4 C bottom */
    '<ellipse cx="88" cy="162" rx="22" ry="11" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    '<polygon points="64,162 50,152 50,172" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    '<circle cx="98" cy="159" r="2.5" fill="#1e293b"/>' +
    T(246, 142, 'Đáy hồ: 4 °C', 'Lake bottom: 4 °C', { size: 18, weight: 800, fill: '#0c4a6e' }) +
    T(246, 184, 'Nặng nhất (D lớn nhất)', 'Densest water', { size: 18, weight: 700, fill: '#0c4a6e' }) +
    T(200, 232, 'Nước nặng nhất ở 4 °C', 'Water is densest at 4 °C', { size: 18, weight: 700, fill: '#1e293b' }),
    268
  );

  /* 5. Summary map: 3 states of thermal expansion */
  var picSummary = card(
    '<rect x="52" y="8" width="296" height="54" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 30, 'Khí > Lỏng > Rắn', 'Gas > Liquid > Solid', { size: 18, weight: 800, fill: '#0369a1' }) +
    '<rect x="12" y="76" width="120" height="114" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="2"/>' +
    T(72, 110, 'Chất rắn', 'Solids', { size: 18, weight: 700, fill: '#334155' }) +
    T(72, 158, 'Nở ít nhất', 'Least', { size: 18, weight: 700, fill: '#475569' }) +
    '<rect x="140" y="76" width="120" height="114" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
    T(200, 110, 'Chất lỏng', 'Liquids', { size: 18, weight: 700, fill: '#0369a1' }) +
    T(200, 158, 'Nước: 4 °C', 'Water: 4 °C', { size: 18, weight: 700, fill: '#0369a1' }) +
    '<rect x="268" y="76" width="120" height="114" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(328, 110, 'Chất khí', 'Gases', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(328, 158, 'Giống nhau', 'All equal', { size: 18, weight: 700, fill: '#c2410c' }),
    206
  );

  /* 6. Connect figure linking p8-density (D = m/V) to thermal expansion */
  var picConnect = card(
    '<rect x="16" y="16" width="368" height="106" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>' +
    T(200, 48, 'Bài Khối lượng riêng: D = m / V', 'Density lesson: D = m / V', { size: 18, weight: 700, fill: '#1d4ed8' }) +
    T(200, 96, 'Khối lượng m không đổi khi nung nóng', 'Mass m stays constant when heated', { size: 18, weight: 700, fill: '#334155' }) +
    '<path d="M200 124 V152 M193 143 L200 152 L207 143" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="156" width="368" height="110" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>' +
    T(200, 188, 'Nở vì nhiệt → Thể tích V tăng', 'Expansion → Volume V increases', { size: 18, weight: 700, fill: '#c2410c' }) +
    T(200, 238, 'D giảm → Không khí nóng nhẹ, bay lên', 'D drops → Warm air rises', { size: 18, weight: 700, fill: '#9a3412' }),
    284
  );

  root.KL.registerLesson({
    id: 'p8-thermal-expansion',
    version: 1,
    minutes: 25,
    summary: {
      vi: 'Vì sao tháp Eiffel cao thêm 10 cm vào mùa hè, và giữa các thanh ray xe lửa luôn phải chừa khe hở?',
      en: 'Why does the Eiffel Tower grow 10 cm taller in summer, and why do train rails always leave small gaps?'
    },
    terms: [
      { vi: 'sự nở vì nhiệt', en: 'thermal expansion' },
      { vi: 'băng kép', en: 'bimetallic strip' },
      { vi: 'khe hở nhiệt', en: 'expansion gap' },
      { vi: 'khối lượng riêng', en: 'density' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Chất rắn, lỏng, khí nở ra khi nóng', en: 'Solids, liquids and gases expand when hot' }, url: 'https://www.youtube.com/watch?v=HVmmw4OayoE' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Sự nở vì nhiệt của các chất', en: 'How materials expand with heat' }, url: 'https://www.youtube.com/watch?v=9fuzFJNCo5I' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-17', title: { vi: 'Bài giảng sự nở vì nhiệt', en: 'Lesson on thermal expansion' }, url: 'https://www.youtube.com/watch?v=ozoJ1EYH5Ik' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Sự nở vì nhiệt và ứng dụng băng kép', en: 'Thermal expansion and bimetallic strip physics' },
        url: 'https://www.youtube.com/results?search_query=thermal+expansion+bimetallic+strip+middle+school+physics'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Vì sao nước nặng nhất ở 4 độ C', en: 'Anomalous expansion of water 4 degrees celsius' },
        url: 'https://www.youtube.com/results?search_query=anomalous+expansion+of+water+4+degrees+celsius+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Tháp Eiffel bằng thép cao 324 m. Khi đo vào ngày 01/01/1890 (mùa đông) và ngày 01/07/1890 (mùa hè), người ta thấy mùa hè tháp cao hơn tới 10 cm.',
          en: 'The 324 m steel Eiffel Tower was measured on 1 January 1890 (winter) and 1 July 1890 (summer): in summer it stood 10 cm taller.'
        },
        prompt: {
          vi: 'Điều gì đã làm cả một toà tháp bằng thép cao thêm 10 cm chỉ sau nửa năm?',
          en: 'What made an entire steel tower grow 10 cm taller in just six months?'
        },
        figure: {
          svg: picHook,
          alt: {
            vi: 'Tháp Eiffel mùa đông cao 324 m và mùa hè cao thêm 10 cm (minh hoạ phóng đại).',
            en: 'Eiffel Tower standing 324 m in winter and 10 cm taller in summer (magnified illustration).'
          }
        },
        options: [
          { text: { vi: 'Thép nóng lên vào mùa hè nên nở dài ra', en: 'The steel warmed up in summer and expanded' } },
          { text: { vi: 'Các kỹ sư đã hàn nối thêm một đoạn ăng-ten thép dài 10 cm trên đỉnh tháp', en: 'Engineers welded an extra 10 cm steel antenna onto the top of the tower' } },
          { text: { vi: 'Mặt đất bên dưới chân tháp đẩy toàn bộ công trình nhô cao lên vào mùa hè', en: 'The ground beneath the legs pushed the whole structure upward in summer' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Chất rắn (như thép) nở ra khi nóng lên và co lại khi lạnh đi. Với chiều cao 324 m, độ nở tuy nhỏ theo tỉ lệ nhưng cộng dồn thành tới 10 cm.',
          en: 'Solids like steel expand when heated and contract when cooled. Across 324 m of height, that expansion adds up to 10 cm.'
        }
      },
      explore: {
        intro: {
          vi: 'Chuyển đổi ba chế độ mô phỏng và kéo thanh nhiệt độ để so sánh 5 chất, quan sát băng kép đồng–sắt và tìm đỉnh khối lượng riêng của nước.',
          en: 'Switch between the three lab modes and drag the temperature slider to compare 5 materials, test a bimetallic strip, and inspect water from 0–8 °C.'
        },
        widget: 'p8-thermal-expansion/expand-lab',
        tasks: [
          { id: 't-compare', text: { vi: 'Ở chế độ So sánh 5 chất, kéo nhiệt độ lên từ 60 °C trở lên.', en: 'In Compare 5 materials mode, raise temperature to 60 °C or higher.' }, auto: true },
          { id: 't-bimetallic', text: { vi: 'Chuyển sang Băng kép và kéo nhiệt độ lên từ 60 °C trở lên.', en: 'Switch to Bimetallic strip and raise temperature to 60 °C or higher.' }, auto: true },
          { id: 't-water4c', text: { vi: 'Chuyển sang Nước 0–8 °C và đặt đúng nhiệt độ nước nặng nhất.', en: 'Switch to Water 0–8 °C and set the temperature where water is densest.' }, auto: true }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Rắn, lỏng, khí nở khi nóng, co khi lạnh: Khí > Lỏng > Rắn (các chất khí nở giống nhau).', en: 'Solids, liquids, and gases expand when heated and contract when cooled: Gas > Liquid > Solid (gases expand equally).' },
                alt: { vi: 'Biểu đồ Bảng 29.1 độ tăng thể tích của 1000 cm khối khi tăng 50 độ C: khí 183, rượu 58, nhôm 3,45, đồng 2,55, sắt 1,80.', en: 'Bar chart of Table 29.1 volume gain per 1000 cm3 for +50 C: gases 183, alcohol 58, aluminum 3.45, copper 2.55, iron 1.80.' },
                svg: picTable
              },
              {
                text: { vi: 'Các chất rắn khác nhau nở khác nhau (Nhôm > Đồng > Sắt), nên băng kép đồng–sắt khi nóng cong về phía sắt.', en: 'Different solids expand differently (Aluminum > Copper > Iron), so a heated copper–iron bimetallic strip bends toward iron.' },
                alt: { vi: 'Băng kép đồng sắt thẳng khi nguội và cong về phía sắt khi hơ nóng.', en: 'Copper-iron bimetallic strip straight when cool and curved toward iron when heated.' },
                svg: picBimetallic
              },
              {
                text: { vi: 'Nước đặc biệt: từ 0 °C đến 4 °C co lại, nặng nhất ở 4 °C nên đáy hồ thường gần 4 °C.', en: 'Water is special: from 0 °C to 4 °C it contracts, peaking in density at 4 °C so winter lake bottoms usually stay near 4 °C.' },
                alt: { vi: 'Mặt cắt hồ mùa đông với lớp băng 0 độ C trên mặt và lớp nước 4 độ C nặng nhất có cá sống ở đáy hồ.', en: 'Frozen winter lake cross-section with 0 C ice on top and densest 4 C water with fish at the bottom.' },
                svg: picWater
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**An toàn nhiệt:** Không rót nước sôi đột ngột vào cốc thuỷ tinh dày kẻo nứt vỡ gây bỏng. Mở nắp lọ kim loại kẹt chỉ ngâm nước ấm, tuyệt đối không hơ lửa.',
              en: '**Hot-water safety:** Never pour boiling water suddenly into thick glass cups, which can crack and scald you. Loosen stuck metal jar lids in warm water—never over flame.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Mọi chất cứ nóng lên là luôn nở ra, không có ngoại lệ.** Sai. Riêng nước khi tăng từ 0 °C lên 4 °C lại co lại (khối lượng riêng tăng) và chỉ bắt đầu nở ra khi nóng trên 4 °C.',
              en: '**Every substance expands whenever warmed, with zero exceptions.** Wrong. Between 0 °C and 4 °C, water actually contracts (its density rises) and only expands above 4 °C.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'p8tx-chk1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Dựa vào Bảng 29.1, sắp xếp đúng thứ tự mức độ nở vì nhiệt từ NHIỀU NHẤT đến ÍT NHẤT của ba thể:',
                en: 'Based on Table 29.1, which order ranks thermal expansion from MOST to LEAST across the three states?'
              },
              explain: {
                vi: 'Khi cùng tăng 50 °C cho 1 000 cm³, chất khí tăng 183 cm³, chất lỏng từ 9 đến 58 cm³, còn chất rắn chỉ từ 1,80 đến 3,45 cm³.',
                en: 'For 1 000 cm³ heated by 50 °C, gases gain 183 cm³, liquids 9–58 cm³, and solids only 1.80–3.45 cm³.'
              },
              options: [
                {
                  text: { vi: 'Chất khí > Chất lỏng > Chất rắn', en: 'Gas > Liquid > Solid' },
                  feedback: { vi: 'Chính xác: chất khí nở nhiều nhất, chất rắn nở ít nhất.', en: 'Exact: gases expand most and solids expand least.' },
                  correct: true
                },
                {
                  text: { vi: 'Chất rắn nở nhiều nhất, rồi đến chất lỏng và chất khí nở ít nhất', en: 'Solids expand the most, followed by liquids, and gases expand the least' },
                  feedback: { vi: 'Ngược rồi: trong chất rắn các phân tử liên kết chặt nhất nên nở ít nhất.', en: 'Reversed: tightly bound solids expand the least, while gases expand the most.' }
                },
                {
                  text: { vi: 'Cả ba thể rắn, lỏng và khí đều tăng đúng bằng nhau một thể tích như nhau', en: 'All three states—solids, liquids, and gases—expand by the exact same amount' },
                  feedback: { vi: 'Chỉ các chất khí khác nhau mới nở giống nhau; còn giữa ba thể thì chênh lệch rất lớn.', en: 'Only different gases expand equally; across the three states the difference is huge.' }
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
            vi: 'Sơ đồ tóm tắt sự nở vì nhiệt: Khí nở nhiều nhất và giống nhau, Lỏng nở vừa (nước đặc biệt ở 4 độ C), Rắn nở ít nhất.',
            en: 'Summary map: Gases expand most and equally, Liquids moderately (water anomaly at 4 C), Solids least.'
          }
        },
        keyPoints: [
          { text: { vi: 'Khí nở nhiều nhất (giống nhau), rồi đến lỏng, rắn ít nhất.', en: 'Gases expand most (equally), then liquids, solids least.' }, svg: picTable, alt: { vi: 'Biểu đồ Bảng 29.1 so sánh độ tăng thể tích của khí, lỏng, rắn.', en: 'Table 29.1 chart comparing gas, liquid, and solid expansion.' } },
          { text: { vi: 'Băng kép đồng–sắt khi hơ nóng cong về phía sắt.', en: 'A heated copper–iron strip bends toward iron.' }, svg: picBimetallic, alt: { vi: 'Băng kép đồng sắt cong về phía sắt khi hơ nóng.', en: 'Copper-iron strip bending toward iron when heated.' } },
          { text: { vi: 'Nước nặng nhất ở 4 °C, giúp cá sống dưới băng.', en: 'Water is densest at 4 °C, protecting winter aquatic life.' }, svg: picWater, alt: { vi: 'Hồ nước mùa đông có lớp băng 0 độ C và đáy hồ 4 độ C.', en: 'Frozen lake with 0 C ice and 4 C bottom layer.' } }
        ],
        links: [
          {
            lesson: 'p8-thermal-energy',
            note: {
              vi: 'Ở bài Năng lượng nhiệt và nội năng, vật nhận nhiệt có phân tử chuyển động nhanh hơn và tách xa nhau hơn — đó chính là nguyên nhân làm vật nở ra vì nhiệt.',
              en: 'From Thermal and Internal Energy, heated molecules move faster and spread farther apart — causing thermal expansion.'
            }
          },
          {
            lesson: 'p8-density',
            note: {
              vi: 'Ở bài Khối lượng riêng (D = m / V), khi khí hay lỏng nở ra thì thể tích V tăng còn khối lượng m không đổi, nên D giảm làm chất lưu nóng nhẹ hơn và bay lên.',
              en: 'From Density (D = m / V), expansion raises volume V at constant mass m, lowering D so warm fluids become lighter and rise.'
            }
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8tx-p1',
            type: 'mcq',
            kind: 'connect',
            prompt: {
              vi: 'Nối với bài Khối lượng riêng (D = m / V): khi đốt nóng không khí bên trong khinh khí cầu, vì sao không khí nóng lại nhẹ hơn không khí lạnh bên ngoài và đẩy khí cầu bay lên?',
              en: 'Connecting to Density (D = m / V): when air inside a hot-air balloon is heated, why does it become lighter than outside air and lift the balloon?'
            },
            figure: {
              svg: picConnect,
              alt: {
                vi: 'Sơ đồ nối công thức D = m/V với sự nở vì nhiệt: V tăng, m không đổi nên D giảm làm không khí nóng bay lên.',
                en: 'Diagram connecting D = m/V to thermal expansion: V rises at constant m, so D drops and warm air rises.'
              }
            },
            explain: {
              vi: 'Khi nóng lên, không khí nở ra làm thể tích V tăng trong khi khối lượng m không đổi, nên khối lượng riêng D = m / V giảm nhỏ hơn không khí lạnh xung quanh.',
              en: 'Heating expands the air so volume V grows while mass m stays constant, lowering density D = m / V below the surrounding cool air.'
            },
            options: [
              {
                text: { vi: 'Thể tích V tăng nên khối lượng riêng D giảm', en: 'Volume V increases, so density D decreases' },
                feedback: { vi: 'Chuẩn xác: khối lượng riêng nhỏ hơn giúp khinh khí cầu chịu lực đẩy Archimedes lớn hơn trọng lượng.', en: 'Spot on: lower density lets the balloon rise in the denser cool air outside.' },
                correct: true
              },
              {
                text: { vi: 'Nhiệt độ cao làm các phân tử không khí mất hẳn khối lượng m xuống bằng 0', en: 'High heat makes air molecules lose all their mass m down to zero' },
                feedback: { vi: 'Đốt nóng không làm mất khối lượng của phân tử; nó chỉ làm thể tích V tăng lên.', en: 'Heating never destroys mass; it only increases volume V.' }
              },
              {
                text: { vi: 'Không khí nóng co thể tích V lại thật nhỏ nên khối lượng riêng D tăng mạnh', en: 'Hot air shrinks in volume V so tightly that its density D jumps sharply' },
                feedback: { vi: 'Chất khí nở ra khi nóng lên chứ không co lại.', en: 'Gases expand when heated rather than shrinking.' }
              }
            ]
          },
          {
            id: 'p8tx-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Minh ghép chặt một thanh đồng và một thanh sắt thành băng kép rồi bảo: "Đồng nở nhiều hơn sắt nên khi hơ nóng, băng kép sẽ cong về phía thanh đồng". Minh sai ở đâu?',
              en: 'Minh rivets a copper strip and an iron strip together and claims: "Copper expands more than iron, so when heated the strip bends toward copper." Where is Minh wrong?'
            },
            explain: {
              vi: 'Thanh đồng dài hơn sẽ nằm ở vòng cung phía ngoài, còn thanh sắt ngắn hơn nằm ở vòng cung phía trong, nên băng kép cong về phía thanh sắt.',
              en: 'The longer copper strip forms the outer arc while the shorter iron strip forms the inner arc, so the strip bends toward iron.'
            },
            options: [
              {
                text: { vi: 'Băng kép cong về phía sắt vì sắt nở ít hơn', en: 'It bends toward iron, which expands less' },
                feedback: { vi: 'Rất tốt: kim loại nở nhiều hơn luôn uốn ra mặt ngoài, đẩy băng kép cong về phía kim loại nở ít hơn.', en: 'Well spotted: the faster-expanding metal stays on the outside, curving toward the shorter metal.' },
                correct: true
              },
              {
                text: { vi: 'Sắt mới là kim loại nở nhiều hơn đồng gấp hai lần khi cùng tăng nhiệt độ', en: 'Iron actually expands twice as much as copper for the same temperature rise' },
                feedback: { vi: 'Theo Bảng 29.1, đồng tăng 2,55 cm³ còn sắt chỉ tăng 1,80 cm³, nên đồng nở nhiều hơn sắt.', en: 'Per Table 29.1, copper gains 2.55 cm³ while iron gains 1.80 cm³, so copper expands more.' }
              },
              {
                text: { vi: 'Vì hai thanh bị tán đinh chặt vào nhau nên cả băng kép giữ thẳng hoàn toàn', en: 'Because the two strips are riveted tightly together, the strip stays perfectly straight' },
                feedback: { vi: 'Chính vì bị ghép chặt mà không trượt được nên hai thanh buộc phải uốn cong.', en: 'Being riveted together prevents sliding, which is exactly why the strip bends.' }
              }
            ]
          },
          {
            id: 'p8tx-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Nếu đổ nước đầy tràn tới miệng một chai thuỷ tinh, vặn nắp thật chặt rồi bỏ vào ngăn đá tủ lạnh thì điều gì có nguy cơ xảy ra?',
              en: 'What is likely to happen if you fill a glass bottle completely to the brim with water, cap it tightly, and place it in a freezer?'
            },
            explain: {
              vi: 'Khi hạ nhiệt dưới 4 °C và đông đặc thành nước đá, thể tích nước tăng lên; vì bị thành chai cản trở, lực nở rất lớn có thể làm nứt vỡ chai.',
              en: 'Below 4 °C and upon freezing into ice, water expands; blocked by the rigid glass, its strong force can crack the bottle.'
            },
            options: [
              {
                text: { vi: 'Chai có thể nứt vỡ vì nước đông đá nở thể tích', en: 'The bottle can crack as freezing water expands' },
                feedback: { vi: 'Đúng rồi: vì vậy khi làm đá trong chai nhựa hay bình nước luôn phải chừa khoảng trống trên cổ chai.', en: 'Right: always leave headspace before freezing water in a sealed container.' },
                correct: true
              },
              {
                text: { vi: 'Mực nước tụt xuống chỉ còn một nửa chai vì mọi chất lạnh đi đều co rất mạnh', en: 'The water level drops to half the bottle because cooling always shrinks volume sharply' },
                feedback: { vi: 'Nước là ngoại lệ đặc biệt: dưới 4 °C và khi đóng băng, thể tích nước tăng lên chứ không giảm.', en: 'Water is the famous exception: below 4 °C and when freezing, its volume increases.' }
              },
              {
                text: { vi: 'Nước trong chai không thể đóng băng được vì đã vặn kín nắp không cho khí vào', en: 'The water cannot freeze at all because the tight cap blocks cold air from entering' },
                feedback: { vi: 'Nhiệt vẫn truyền ra ngoài qua thành thuỷ tinh nên nước vẫn đóng băng và nở ra.', en: 'Heat still leaves through the glass wall, so the water freezes and expands.' }
              }
            ]
          },
          {
            id: 'p8tx-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trong Bảng 29.1 (1 000 cm³ tăng 50 °C), không khí, hơi nước và khí oxygen đều tăng đúng 183 cm³. Kết quả này cho thấy quy luật nào của chất khí?',
              en: 'In Table 29.1 (1 000 cm³ heated by 50 °C), air, water vapor, and oxygen all expand by exactly 183 cm³. What rule does this show for gases?'
            },
            explain: {
              vi: 'Khác với chất rắn và chất lỏng (mỗi chất nở một kiểu), các chất khí khác nhau nở vì nhiệt giống nhau.',
              en: 'Unlike solids and liquids (which vary by substance), different gases expand equally when heated.'
            },
            options: [
              {
                text: { vi: 'Các chất khí khác nhau nở vì nhiệt giống nhau', en: 'Different gases expand equally when heated' },
                feedback: { vi: 'Chính xác: đó là điểm khác biệt quan trọng giữa chất khí với chất rắn và chất lỏng.', en: 'Exact: that is a key distinction between gases and solids or liquids.' },
                correct: true
              },
              {
                text: { vi: 'Chỉ có ba loại khí này nở vì nhiệt, còn các chất khí khác thì không nở', en: 'Only these three gases expand when heated, while all other gases stay fixed' },
                feedback: { vi: 'Mọi chất khí đều nở vì nhiệt và đều có mức nở giống nhau.', en: 'All gases expand thermally and do so at the same rate.' }
              },
              {
                text: { vi: 'Chất khí nở vì nhiệt ít hơn rượu và dầu hoả trong cùng điều kiện nhiệt độ', en: 'Gases expand less than alcohol and kerosene under the same temperature rise' },
                feedback: { vi: '183 cm³ lớn hơn gấp hơn ba lần so với 58 cm³ của rượu và 55 cm³ của dầu hoả.', en: '183 cm³ is over three times larger than alcohol’s 58 cm³ and kerosene’s 55 cm³.' }
              }
            ]
          }
        ]
      },
      apply: {
        intro: {
          vi: 'Vận dụng kiến thức về lực nở vì nhiệt và tính chất đặc biệt của nước vào thiết kế công trình và mẹo an toàn trong đời sống.',
          en: 'Apply thermal expansion forces and water’s 4 °C anomaly to engineering design and everyday safety.'
        },
        questions: [
          {
            id: 'p8tx-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Vì sao chỗ tiếp nối hai đầu thanh ray xe lửa luôn có một khe hở nhỏ, còn đường ống dẫn nước nóng đường dài thường có đoạn uốn cong hình chữ U?',
              en: 'Why do railway tracks leave small gaps between rails, and why do long hot-water pipes include curved U-shaped bends?'
            },
            explain: {
              vi: 'Khi trời nóng hoặc nước nóng chảy qua, kim loại nở dài ra; khe hở và đoạn uốn cong giúp thanh ray, ống dẫn nở tự do mà không sinh lực làm cong vênh hay vỡ ống.',
              en: 'When heated, metal expands; gaps and U-bends let rails and pipes expand freely without building up buckling forces.'
            },
            options: [
              {
                text: { vi: 'Chừa chỗ cho kim loại nở ra khi nóng để không bị cong vênh', en: 'To leave room for expansion so the metal does not buckle' },
                feedback: { vi: 'Chuẩn xác: khi bị ngăn cản nở vì nhiệt, chất rắn sinh ra lực cực lớn có thể làm bật đinh và uốn cong cả đường ray thép.', en: 'Spot on: blocked thermal expansion creates huge forces capable of bending steel rails.' },
                correct: true
              },
              {
                text: { vi: 'Để tiết kiệm bớt lượng thép chế tạo và giảm khối lượng tổng của cả tuyến đường', en: 'To save steel during manufacturing and lower the total weight of the railway' },
                feedback: { vi: 'Khe hở chỉ rộng vài mi-li-mét nên không phải để tiết kiệm vật liệu mà để tránh hỏng đường ray khi trời nắng nóng.', en: 'The tiny gaps are for safe expansion in hot weather, not saving steel.' }
              },
              {
                text: { vi: 'Để nước mưa thoát xuống nhanh hơn và giúp đoàn tàu chạy êm không phát tiếng ồn', en: 'To drain rainwater faster and make trains run silently without clicking noises' },
                feedback: { vi: 'Ngược lại, khe hở chính là nơi tạo tiếng "xình xịch" khi bánh tàu lăn qua, nhưng bắt buộc phải có để đảm bảo an toàn.', en: 'Those gaps actually cause the rhythmic click-clack sound, yet they are vital for safety.' }
              }
            ]
          },
          {
            id: 'p8tx-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một lọ mứt bằng thuỷ tinh có nắp kim loại vặn quá chặt không mở được. Cách xử lí nào vừa AN TOÀN vừa đúng khoa học nhất?',
              en: 'A glass jam jar has a metal lid stuck too tight to open. Which method is both SAFE and scientifically sound?'
            },
            explain: {
              vi: 'Nhúng phần nắp kim loại vào nước ấm vài giây: kim loại nở vì nhiệt nhiều hơn thuỷ tinh nên nắp hơi rộng ra, dễ vặn mở mà không làm vỡ lọ hay gây nguy hiểm.',
              en: 'Dipping the metal lid briefly in warm water expands metal more than glass, loosening the lid safely without shattering the jar.'
            },
            options: [
              {
                text: { vi: 'Ngâm phần nắp kim loại vào nước ấm vài giây rồi vặn', en: 'Dip the metal lid briefly in warm water, then twist open' },
                feedback: { vi: 'Tốt lắm: nước ấm đủ làm nắp kim loại nở rộng hơn cổ lọ thuỷ tinh mà vẫn an toàn cho tay và lọ.', en: 'Great choice: warm water expands the metal lid more than the glass neck safely.' },
                correct: true
              },
              {
                text: { vi: 'Đưa thẳng cả chiếc lọ thuỷ tinh lên hơ trực tiếp trên ngọn lửa bếp ga thật lớn', en: 'Hold the entire glass jar directly over a high gas-stove flame for a minute' },
                feedback: { vi: 'Rất nguy hiểm: lửa trực tiếp dễ làm nứt nổ lọ thuỷ tinh và gây bỏng nặng.', en: 'Dangerous: direct flame can shatter glass and cause severe burns.' }
              },
              {
                text: { vi: 'Đặt cả lọ vào ngăn đá tủ lạnh thật lâu để nắp kim loại nở rộng ra khỏi cổ lọ', en: 'Place the jar in a freezer for hours so the metal lid expands away from the glass' },
                feedback: { vi: 'Lạnh đi thì kim loại co lại nhiều hơn thuỷ tinh, làm nắp càng bó chặt thêm vào cổ lọ.', en: 'Cooling contracts metal more than glass, gripping the jar neck even tighter.' }
              }
            ]
          },
          {
            id: 'p8tx-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Ở vùng xứ lạnh, khi nhiệt độ ngoài trời xuống dưới 0 °C làm mặt hồ đóng băng, vì sao cá và các sinh vật thuỷ sinh vẫn có thể sống ở lớp nước gần đáy hồ?',
              en: 'In cold climates when air drops below 0 °C and a lake freezes on top, why can fish and aquatic life still survive near the lake bottom?'
            },
            explain: {
              vi: 'Nước có khối lượng riêng lớn nhất ở 4 °C nên lớp nước 4 °C nặng nhất chìm xuống đáy hồ; các lớp nước lạnh hơn (3 °C, 2 °C, 1 °C) và băng 0 °C nhẹ hơn nổi lên trên, giữ đáy hồ không đóng băng.',
              en: 'Water is densest at 4 °C, so 4 °C water sinks to the bottom while colder water (3–1 °C) and 0 °C ice stay on top, keeping the bottom liquid.'
            },
            model: {
              vi: 'Vì nước có khối lượng riêng lớn nhất ở 4 °C nên lớp nước 4 °C nặng nhất chìm xuống đáy hồ. Các lớp nước lạnh hơn (3 °C → 0 °C) và lớp băng nhẹ hơn nổi lên trên, tạo mái che giữ cho đáy hồ vẫn ở khoảng 4 °C để cá sống được.',
              en: 'Water reaches maximum density at 4 °C, so 4 °C water sinks to the bottom. Cooler water (3 °C down to 0 °C) and ice are less dense and float above, insulating the 4 °C liquid bottom where fish survive.'
            },
            points: [
              { vi: 'Nêu được nước có khối lượng riêng lớn nhất ở 4 °C nên chìm xuống đáy hồ', en: 'States water is densest at 4 °C and sinks to the lake bottom' },
              { vi: 'Giải thích nước lạnh hơn (0–3 °C) và băng nhẹ hơn nổi lên trên, giữ đáy không đóng băng', en: 'Explains colder 0–3 °C water and ice float on top, keeping bottom liquid' }
            ]
          }
        ]
      },
      review: {
        cards: [
          {
            id: 'p8tx-r1',
            front: { vi: 'Chất rắn, chất lỏng, chất khí thay đổi thể tích thế nào khi nóng lên và lạnh đi?', en: 'How do solids, liquids, and gases change volume when heated and cooled?' },
            back: { vi: 'Nở ra khi nóng lên, co lại khi lạnh đi; mức độ nở: Chất khí > Chất lỏng > Chất rắn.', en: 'They expand when heated and contract when cooled, in order: Gas > Liquid > Solid.' }
          },
          {
            id: 'p8tx-r2',
            front: { vi: 'So sánh sự nở vì nhiệt của các chất khác nhau trong cùng một thể.', en: 'How do different substances in the same state compare in thermal expansion?' },
            back: { vi: 'Các chất rắn, chất lỏng khác nhau nở khác nhau; còn các chất khí khác nhau nở giống nhau.', en: 'Different solids and liquids expand differently, whereas different gases expand equally.' }
          },
          {
            id: 'p8tx-r3',
            front: { vi: 'Băng kép đồng–sắt cong về phía nào khi hơ nóng? Dùng để làm gì?', en: 'Which way does a heated copper–iron bimetallic strip bend, and what is it used for?' },
            back: { vi: 'Cong về phía sắt (vì sắt nở ít hơn đồng); dùng làm công tắc đóng ngắt tự động (bàn là, báo cháy).', en: 'Toward iron (which expands less than copper); used in automatic thermal switches (irons, alarms).' }
          },
          {
            id: 'p8tx-r4',
            front: { vi: 'Sự nở vì nhiệt của nước trong khoảng 0 °C đến 4 °C có gì đặc biệt?', en: 'What is special about water’s thermal expansion between 0 °C and 4 °C?' },
            back: { vi: 'Từ 0 °C đến 4 °C nước co lại (khối lượng riêng tăng) và đạt khối lượng riêng lớn nhất ở 4 °C.', en: 'From 0 °C to 4 °C water contracts (density rises), reaching maximum density at 4 °C.' }
          },
          {
            id: 'p8tx-r5',
            front: { vi: 'Kể hai cách kỹ thuật phòng tránh tác hại của lực nở vì nhiệt.', en: 'Name two engineering designs that prevent damage from thermal expansion forces.' },
            back: { vi: 'Chừa khe hở chỗ nối thanh ray xe lửa và làm đoạn uốn cong trên đường ống dẫn nước nóng/khí.', en: 'Leaving expansion gaps between train rails and adding curved U-bends to hot pipes.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
