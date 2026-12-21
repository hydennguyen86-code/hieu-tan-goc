/* m4-mass-units · Yến, tạ, tấn: xe này chở được không? (Toán 4, CT GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget m4-mass-units/load-truck.
 * Grounded in CT GDPT 2018 môn Toán lớp 4 (Thông tư 32/2018/TT-BGDĐT),
 * QCVN 41:2024/BGTVT (Sign P.115 gross vehicle weight limit, Appendix B.15 p. 85),
 * and Niên giám Thống kê 2024 (Cục Thống kê, June 2025: 2024 rice yield 61 tạ/ha).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', BLUE = '#0284c7', GREEN = '#15803d', RED = '#dc2626', AMBER = '#b45309', SLATE = '#475569';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 22, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 22) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="202" rx="14" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2.5"/>' +
      lbl(200, 50, 'Xe tải trọng 2 tấn', 'Truck limit: 2 tonnes', { size: 22, fill: BLUE }) +
      '<rect class="obj-bed" x="48" y="76" width="186" height="62" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(141, 114, 'Đã chất 18 tạ', '18 quintals', { size: 22, fill: INK }) +
      '<rect class="obj-bag" x="266" y="84" width="94" height="54" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(313, 118, '+3 yến', '+3 yen', { size: 22, fill: GREEN }) +
      lbl(200, 182, 'Có chất thêm được không?', 'Will this extra bag fit?', { size: 22, fill: INK }), 232),
    alt: b('Xe tải có tải trọng 2 tấn đã chất 18 tạ thóc và còn một bao 3 yến đặt bên cạnh.', 'A 2-tonne truck already loaded with 18 quintals of rice and one 3-yen sack next to it.')
  };

  var figUnits = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="196" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<rect x="20" y="34" width="176" height="68" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(108, 76, '1 yến = 10 kg', '1 yen = 10 kg', { size: 21, fill: INK }) +
      '<rect x="204" y="34" width="176" height="68" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(292, 76, '1 tạ = 100 kg', '1 q = 100 kg', { size: 21, fill: BLUE }) +
      '<rect x="64" y="120" width="272" height="68" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(200, 162, '1 tấn = 1 000 kg', '1 tonne = 1,000 kg', { size: 21, fill: GREEN }), 226),
    alt: b('Bảng quy đổi khối lượng: 1 yến bằng 10 kg, 1 tạ bằng 100 kg, 1 tấn bằng 1 000 kg.', 'Mass conversions: 1 yen = 10 kg, 1 quintal = 100 kg, 1 tonne = 1,000 kg.')
  };

  var figCompareUnit = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="194" rx="14" fill="#fffbeb" stroke="#fbbf24" stroke-width="2.5"/>' +
      lbl(200, 52, 'Đổi về cùng đơn vị rồi so', 'Convert to same unit first', { size: 21, fill: AMBER }) +
      '<rect x="34" y="84" width="146" height="86" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(107, 120, '2 tạ', '2 quintals', { size: 21, fill: BLUE }) +
      lbl(107, 152, '= 200 kg', '= 200 kg', { size: 21, fill: INK }) +
      '<rect x="220" y="84" width="146" height="86" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(293, 120, '180 kg', '180 kg', { size: 21, fill: RED }) +
      lbl(293, 152, '< 200 kg', '< 200 kg', { size: 21, fill: INK }), 224),
    alt: b('Ví dụ so sánh hai số đo khác đơn vị: đổi 2 tạ thành 200 kg rồi so với 180 kg.', 'Comparing different units: convert 2 quintals into 200 kg, then compare with 180 kg.')
  };

  var figSignP115 = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="202" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2.5"/>' +
      '<circle class="obj-sign-p115" cx="104" cy="112" r="56" fill="#fff" stroke="' + RED + '" stroke-width="10"/>' +
      '<text x="104" y="122" text-anchor="middle" font-size="30" font-weight="900" fill="' + INK + '">8t</text>' +
      lbl(276, 82, 'Biển P.115', 'Sign P.115', { size: 21, fill: RED }) +
      lbl(276, 122, 'Xe + người + hàng', 'Truck + people + load', { size: 21, fill: INK }) +
      lbl(276, 162, 'không vượt 8 tấn', 'max 8 tonnes total', { size: 21, fill: SLATE }), 232),
    alt: b('Biển báo P.115 hình tròn viền đỏ nền trắng ghi 8t: tổng khối lượng xe, người và hàng không vượt 8 tấn.', 'Circular red-bordered sign P.115 marked 8t: total mass of truck, people and cargo cannot exceed 8 tonnes.')
  };

  var figConnect = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="194" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(102, 54, 'Lớp 3', 'Grade 3', { size: 21, fill: BLUE }) +
      lbl(102, 110, '1 kg = 1000 g', '1 kg = 1,000 g', { size: 21, fill: INK }) +
      lbl(102, 162, 'Lớn → nhỏ: ×', 'Big → small', { size: 21, fill: SLATE }) +
      '<rect x="210" y="14" width="176" height="194" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(298, 54, 'Lớp 4', 'Grade 4', { size: 21, fill: GREEN }) +
      lbl(298, 110, '1 tấn = 10 tạ', '1 t = 1,000 kg', { size: 21, fill: INK }) +
      lbl(298, 162, 'Cùng kiểu ×', 'Same × rule', { size: 21, fill: SLATE }), 224),
    alt: b('Liên hệ đổi đơn vị: lớp 3 học 1 kg = 1 000 g, lớp 4 học 1 tấn = 10 tạ = 1 000 kg, cùng quy tắc nhân.', 'Unit link: Grade 3 taught 1 kg = 1,000 g; Grade 4 teaches 1 tonne = 1,000 kg using the same × rule.')
  };

  /* Unique summary map layout for m4-mass-units: 4-tier rising staircase */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="230" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      '<rect class="step-tier" x="22" y="176" width="86" height="50" rx="8" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(65, 208, 'kg', 'kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="112" y="132" width="86" height="94" rx="8" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(155, 174, 'yến', 'yen', { size: 21, fill: AMBER }) +
      lbl(155, 208, '10 kg', '10 kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="202" y="86" width="86" height="140" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(245, 134, 'tạ', 'quintal', { size: 21, fill: GREEN }) +
      lbl(245, 170, '100 kg', '100 kg', { size: 21, fill: INK }) +
      '<rect class="step-tier" x="292" y="38" width="86" height="188" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>' +
      lbl(335, 96, 'tấn', 'tonne', { size: 21, fill: '#7c3aed' }) +
      lbl(335, 134, '1000', '1,000', { size: 21, fill: INK }) +
      lbl(335, 168, 'kg', 'kg', { size: 21, fill: INK }) +
      lbl(26, 56, 'Mỗi bậc gấp 10 lần', 'Each step is ×10', { size: 21, fill: BLUE, anchor: 'start' }), 258),
    alt: b('Bậc thang 4 đơn vị khối lượng: kg, yến (10 kg), tạ (100 kg), tấn (1 000 kg), mỗi bậc liền kề gấp 10 lần.', 'Four-step mass staircase: kg, yen (10 kg), quintal (100 kg), tonne (1,000 kg), each step ×10.')
  };

  KL.registerLesson({
    id: 'm4-mass-units',
    version: 1,
    minutes: 22,
    summary: b(
      'Xe tải trọng 2 tấn đã chất 18 tạ thóc, có chở thêm bao 3 yến không? Học cách đổi yến, tạ, tấn.',
      'A 2-tonne truck holds 18 quintals of rice—can it carry 3 more yen? Learn yen, quintal and tonne.'
    ),
    terms: [
      { vi: 'yến', en: 'yen (10 kg)', note: b('Đơn vị đo khối lượng lớn hơn kg 10 lần: 1 yến = 10 kg.', 'Mass unit equal to 10 kg.') },
      { vi: 'tạ', en: 'quintal (100 kg)', note: b('Đơn vị đo khối lượng bằng 10 yến hay 100 kg.', 'Mass unit equal to 10 yen or 100 kg.') },
      { vi: 'tấn', en: 'tonne (1,000 kg)', note: b('Đơn vị đo khối lượng vật rất nặng: 1 tấn = 10 tạ = 1 000 kg.', 'Mass unit for heavy loads: 1 tonne = 10 quintals = 1,000 kg.') },
      { vi: 'biển P.115', en: 'sign P.115', note: b('Biển hạn chế tổng khối lượng xe, người và hàng khi qua cầu (QCVN 41:2024/BGTVT).', 'Bridge sign limiting total mass of truck, people and cargo.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-21', title: b('Nhận biết và đổi đơn vị yến, tạ, tấn', 'Units of mass: yen, ta, and tonne'), url: 'https://www.youtube.com/watch?v=ZjHjehPjLhE' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-21', title: b('Bài giảng đổi yến, tạ, tấn sang ki-lô-gam', 'Converting yen, ta, tonnes to kilograms'), url: 'https://www.youtube.com/watch?v=ixNKnv4FHzk' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-21', title: b('So sánh và tính toán với yến, tạ, tấn', 'Comparing and calculating with yen, ta, tonnes'), url: 'https://www.youtube.com/watch?v=RQ8TIUTYtyM' },
      search('en', b('Đổi đơn vị khối lượng hệ mét', 'Converting metric mass units'), 'converting metric units of mass kilograms tonnes grade 4'),
      search('en', b('Đơn vị tấn và ki-lô-gam trong đời sống', 'Metric tonnes and kilograms in real life'), 'metric tonnes and kilograms word problems grade 4')
    ],
    steps: {
      hook: {
        scenario: b(
          'Mùa gặt, chú Tư lái xe có tải trọng 2 tấn. Trên thùng xe đã chất 18 tạ thóc, dưới sân còn 1 bao thóc nặng 3 yến.',
          'At harvest, Uncle Tu drives a 2-tonne truck. It already holds 18 quintals of rice, with one 3-yen sack left on the yard.'
        ),
        figure: figHook,
        prompt: b('Xe của chú Tư có chở thêm bao 3 yến đó được không?', 'Can Uncle Tu’s truck carry that extra 3-yen sack too?'),
        options: [
          { text: b('Chở được vì tổng mới là 1 830 kg', 'Yes, the new total is only 1,830 kg') },
          { text: b('Không chở được vì 18 + 3 = 21 lớn hơn 2', 'No, because 18 + 3 = 21 exceeds 2') },
          { text: b('Vừa khít 2 tấn, không còn dư kg nào', 'Exact 2 tonnes with zero kg left') }
        ],
        answer: 0,
        reveal: b(
          'Đổi hết về kg: 2 tấn = 2 000 kg; 18 tạ = 1 800 kg; 3 yến = 30 kg. Tổng hàng là 1 830 kg < 2 000 kg nên xe chở thoải mái.',
          'Convert to kg: 2 tonnes = 2,000 kg; 18 quintals = 1,800 kg; 3 yen = 30 kg. Total 1,830 kg < 2,000 kg, so it fits easily.'
        )
      },
      explore: {
        widget: 'm4-mass-units/load-truck',
        intro: b(
          'Bấm các nút +1 tấn, +1 tạ, +2 yến, +1 yến để chất hàng lên 2 xe và xem bảng đổi 4 đơn vị.',
          'Tap +1 t, +1 q, +2 y, +1 y to load both trucks and watch the 4-unit conversion.'
        ),
        tasks: [
          { id: 'fit-truck-1', auto: true, text: b('Chất vừa khít tải trọng Xe 1 (1 tấn 2 tạ).', 'Load Truck 1 to its exact limit (1 t 2 q).') },
          { id: 'fit-truck-2', auto: true, text: b('Đổi sang Xe 2 và chất vừa khít 3 tạ 4 yến.', 'Switch to Truck 2 and load exactly 3 q 4 y.') },
          { id: 'test-over', auto: true, text: b('Thử chất vượt tải trọng 1 lần để thấy cảnh báo quá tải.', 'Try overloading once to see the overload alert.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Bậc thang khối lượng gấp 10 lần', 'Mass units step up by ×10'),
            items: [
              { svg: figUnits.svg, alt: figUnits.alt, text: b('Hai đơn vị liền kề gấp nhau 10 lần: kg, yến, tạ, tấn.', 'Each neighboring unit is 10 times larger: kg, yen, quintal, tonne.') },
              { svg: figCompareUnit.svg, alt: figCompareUnit.alt, text: b('Muốn so sánh hay cộng trừ, luôn đổi về cùng một đơn vị.', 'To compare or add masses, convert to the same unit first.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm4ms-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Cửa hàng bán bao gạo nặng 50 kg. Ghi theo đơn vị yến, bao gạo đó nặng bao nhiêu?', 'A rice sack weighs 50 kg. Written in yen, how heavy is that sack?'),
              options: [
                opt('5 tạ gạo vì 50 kg bằng 5 tạ', '5 quintals since 50 kg equals 5 q', '1 tạ đã bằng 100 kg rồi, nên 50 kg còn chưa đến 1 tạ.', '1 quintal is already 100 kg, so 50 kg is less than 1 quintal.'),
                opt('5 yến gạo vì 1 yến bằng 10 kg', '5 yen since 1 yen equals 10 kg', 'Đúng. Vì 1 yến = 10 kg nên 50 kg = 5 yến.', 'Right. Since 1 yen = 10 kg, 50 kg = 5 yen.', true),
                opt('500 yến gạo vì lấy 50 nhân với 10', '500 yen by multiplying 50 times 10', 'Đổi từ đơn vị nhỏ (kg) sang lớn (yến) phải chia cho 10, không nhân 10.', 'Converting from smaller (kg) to larger (yen) divides by 10, not multiplies.')
              ],
              explain: b('Vì 1 yến = 10 kg, muốn đổi 50 kg sang yến ta chia cho 10: 50 : 10 = 5 yến.', 'Since 1 yen = 10 kg, divide 50 kg by 10 to get 5 yen.')
            }
          },
          {
            type: 'figure',
            svg: figSignP115.svg,
            alt: figSignP115.alt,
            caption: b('Biển P.115 giới hạn tổng cả xác xe, người và hàng hoá.', 'Sign P.115 limits total mass of truck, people and cargo combined.')
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“3 nhỏ hơn 250 nên 3 tạ nhẹ hơn 250 kg.” Sai. Phải đổi về cùng đơn vị: 3 tạ = 300 kg, nặng hơn 250 kg.',
              '“3 is less than 250, so 3 quintals is lighter than 250 kg.” Wrong. Convert first: 3 quintals = 300 kg, which is heavier than 250 kg.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4ms-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Lô hàng A nặng 3 tạ, lô hàng B nặng 250 kg. Lô hàng nào nặng hơn?', 'Load A weighs 3 quintals; Load B weighs 250 kg. Which load is heavier?'),
              options: [
                opt('Lô B nặng hơn vì số 250 lớn hơn 3', 'Load B is heavier since 250 beats 3', 'Không được so hai số khi chưa đổi về cùng đơn vị kg.', 'Never compare numbers before converting to the same unit.'),
                opt('Hai lô nặng bằng nhau khi cân bằng kg', 'Both loads weigh the same in kg', '3 tạ = 300 kg, khác với 250 kg.', '3 quintals = 300 kg, not 250 kg.'),
                opt('Lô A nặng hơn vì 3 tạ bằng 300 kg', 'Load A is heavier since 3 q = 300 kg', 'Đúng. Đổi về kg: 3 tạ = 300 kg > 250 kg nên lô A nặng hơn 50 kg.', 'Right. Converting gives 300 kg > 250 kg, so Load A is 50 kg heavier.', true)
              ],
              explain: b('Đổi 3 tạ = 300 kg rồi so với 250 kg: 300 kg > 250 kg nên lô A nặng hơn.', 'Convert 3 quintals = 300 kg, then compare: 300 kg > 250 kg, so Load A is heavier.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figUnits.svg, alt: figUnits.alt, text: b('Mỗi bậc đơn vị gấp nhau 10 lần.', 'Each unit step up multiplies by 10.') },
          { svg: figSummary.svg, alt: figSummary.alt, text: b('1 tấn bằng 10 tạ, 100 yến.', '1 tonne equals 10 quintals, 100 yen.') },
          { svg: figCompareUnit.svg, alt: figCompareUnit.alt, text: b('Đổi cùng đơn vị rồi mới so.', 'Convert to one unit before comparing.') }
        ],
        links: [
          { lesson: 'm3-measure', note: b('Bài Đo độ dài và khối lượng: giống 1 kg = 1 000 g, lên lớp 4 ta có 1 tấn = 1 000 kg.', 'Measurement: just like 1 kg = 1,000 g, Grade 4 adds 1 tonne = 1,000 kg.') },
          { lesson: 'm2-kg-litre', note: b('Bài Ki-lô-gam và lít: cộng trừ nhiều khối lượng phải cùng đơn vị kg; yến, tạ, tấn cũng theo đúng quy tắc đó.', 'Kilograms and litres: add masses in the same unit; yen, quintal and tonne follow the same rule.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm4ms-p1',
            type: 'classify',
            kind: 'explain',
            prompt: b('Ghép mỗi vật ngoài đời với đơn vị khối lượng tương ứng.', 'Pair each real object with its matching mass unit.'),
            buckets: [
              { id: 'kg', label: b('kg', 'kg') },
              { id: 'yen', label: b('yến', 'yen') },
              { id: 'ta', label: b('tạ', 'quintal') },
              { id: 'tan', label: b('tấn', 'tonne') }
            ],
            items: [
              { text: b('Một con gà mái nặng khoảng 2 ...', 'A hen weighs about 2 ...'), bucket: 'kg', feedback: b('Con gà nặng khoảng 2 kg là hợp lý.', 'About 2 kg fits a hen.') },
              { text: b('Bao gạo nhỏ trong nhà nặng khoảng 1 ...', 'A household bag of rice weighs about 1 ...'), bucket: 'yen', feedback: b('1 yến = 10 kg, vừa bằng bao gạo phổ biến.', '1 yen = 10 kg, a typical household rice bag.') },
              { text: b('Một con lợn trưởng thành nặng khoảng 1 ...', 'A grown pig weighs about 1 ...'), bucket: 'ta', feedback: b('1 tạ = 100 kg, hợp với một con lợn lớn.', '1 quintal = 100 kg fits a full-grown pig.') },
              { text: b('Một chiếc xe tải chở hàng nặng khoảng 5 ...', 'A cargo truck weighs about 5 ...'), bucket: 'tan', feedback: b('Xe tải nặng vài tấn (1 tấn = 1 000 kg).', 'Cargo trucks weigh several tonnes.') }
            ],
            explain: b('Vật nhỏ dùng kg, bao gạo dùng yến, con vật lớn dùng tạ, còn xe tải hay tàu thuyền dùng tấn.', 'Use kg for small items, yen for rice sacks, quintals for livestock, and tonnes for trucks.')
          },
          {
            id: 'm4ms-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: b('Gia đình Lan cần dùng 70 kg gạo trong hai tháng. Mẹ cần mua mấy yến gạo?', 'Lan’s family needs 70 kg of rice over two months. How many yen of rice should her mom buy?'),
            answer: 7,
            unit: b('yến', 'yen'),
            wrongFeedback: b('Nhớ 1 yến = 10 kg; con lấy 70 chia cho 10 nhé.', 'Remember 1 yen = 10 kg; divide 70 by 10.'),
            explain: b('Vì 1 yến = 10 kg nên 70 kg = 70 : 10 = 7 yến gạo.', 'Since 1 yen = 10 kg, 70 kg = 70 ÷ 10 = 7 yen.')
          },
          {
            id: 'm4ms-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Nam nói: "Xe tải trọng 3 tấn chỉ chở được 6 bao thóc loại 50 kg, vì 3 tấn = 300 kg." Nam nhầm ở đâu?', 'Nam says: "A 3-tonne truck fits only 6 sacks of 50 kg because 3 tonnes = 300 kg." What is his mistake?'),
            options: [
              opt('Nam đổi nhầm: 3 tấn bằng 3 000 kg, không phải 300', 'Nam misconverted: 3 tonnes is 3,000 kg, not 300', 'Đúng. 1 tấn = 1 000 kg nên 3 tấn = 3 000 kg, chở được tới 60 bao 50 kg.', 'Right. 1 tonne = 1,000 kg so 3 tonnes = 3,000 kg, holding 60 sacks of 50 kg.', true),
              opt('Nam chia sai: 300 chia 50 phải ra 60 bao thóc', 'Nam divided wrong: 300 divided by 50 is 60 sacks', '300 : 50 = 6 là phép chia đúng; chỗ sai là đổi 3 tấn thành 300 kg (nhầm tấn với tạ).', '300 ÷ 50 = 6 is right; the mistake was turning 3 tonnes into 300 kg instead of 3,000 kg.'),
              opt('Bao thóc 50 kg quá nặng nên xe tải không chở được', 'A 50 kg sack is too heavy for any cargo truck', 'Xe tải chở hàng nghìn kg nên bao 50 kg rất nhỏ so với tải trọng xe.', 'Trucks haul thousands of kg, so 50 kg sacks are light for them.')
            ],
            explain: b('Nam nhầm 1 tấn với 1 tạ: 3 tạ mới bằng 300 kg, còn 3 tấn bằng 3 000 kg (chở được 60 bao 50 kg).', 'Nam mixed up tonnes and quintals: 3 tonnes = 3,000 kg, holding 60 sacks of 50 kg.')
          },
          {
            id: 'm4ms-p4',
            type: 'order',
            kind: 'explain',
            prompt: b('Sắp 4 lô hàng nông sản theo khối lượng tăng dần.', 'Arrange these 4 farm loads in increasing mass order.'),
            items: [
              { text: b('8 yến', '8 yen') },
              { text: b('1 tạ', '1 quintal') },
              { text: b('150 kg', '150 kg') },
              { text: b('2 tạ', '2 quintals') }
            ],
            wrongFeedback: b('Hãy đổi cả 4 lô hàng về cùng đơn vị kg trước khi xếp thứ tự tăng dần nhé.', 'Convert all 4 loads into kg first before sorting from lightest to heaviest.'),
            explain: b('Đổi hết về kg: 8 yến = 80 kg < 1 tạ = 100 kg < 150 kg < 2 tạ = 200 kg.', 'Convert to kg: 8 yen = 80 kg < 1 q = 100 kg < 150 kg < 2 q = 200 kg.')
          },
          {
            id: 'm4ms-p5',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Xe không hàng nặng 3 tấn, đang chở 4 tấn 5 tạ hàng, sắp qua cầu biển P.115 ghi 8 t. Nếu chất thêm 7 tạ hàng nữa thì sao?', 'An empty 3-tonne truck carries 4 t 5 q toward an 8 t P.115 bridge. What happens if you add 7 more quintals?'),
            options: [
              opt('Vẫn qua cầu an toàn vì hàng mới chỉ 5 tấn 2 tạ', 'Safe to cross since cargo is only 5 t 2 q', 'Biển P.115 tính cả xác xe 3 tấn nữa! Tổng là 3 tấn + 5 tấn 2 tạ = 8 tấn 2 tạ > 8 tấn.', 'Sign P.115 includes the 3-tonne empty truck! Total is 8 t 2 q > 8 t.'),
              opt('Quá tải 2 tạ, xe không được phép chạy qua cầu', '2 quintals over; it cannot cross', 'Đúng. Tổng khối lượng là 30 + 45 + 7 = 82 tạ (8 tấn 2 tạ), vượt mức 80 tạ nên không được qua.', 'Right. Total is 30 + 45 + 7 = 82 quintals (8 t 2 q), over the 80 q limit.', true),
              opt('Vừa đúng 8 tấn nên xe vẫn chạy qua bình thường', 'Exactly 8 tonnes, so the truck crosses normally', 'Tính lại theo tạ: 30 + 45 + 7 = 82 tạ, nhiều hơn 80 tạ (8 tấn) mất 2 tạ.', 'Recount in quintals: 30 + 45 + 7 = 82 q, which is 2 q over 80 q.')
            ],
            explain: b('Tổng khối lượng xe và hàng = 30 tạ + 45 tạ + 7 tạ = 82 tạ = 8 tấn 2 tạ > 8 tấn → quá tải, không được qua cầu.', 'Total truck + cargo = 30 + 45 + 7 = 82 quintals (8 t 2 q) > 8 tonnes, so it cannot cross.')
          }
        ]
      },
      apply: {
        intro: b('Dùng yến, tạ, tấn để tính chuyến chở lúa và kiểm tra xe qua cầu ngoài đời thật.', 'Use yen, quintals and tonnes to plan harvest trips and check bridge limits.'),
        questions: [
          {
            id: 'm4ms-a1',
            type: 'numeric',
            kind: 'real-world',
            prompt: b('Theo Niên giám Thống kê 2024 (Cục Thống kê), năng suất lúa cả năm 2024 ước đạt 61 tạ/ha. Giả sử thửa ruộng thu 61 tạ thóc, xe chở mỗi chuyến tối đa 2 tấn. Cần ít nhất mấy chuyến để chở hết?', 'According to the 2024 Statistical Yearbook (GSO), 2024 rice yield was estimated at 61 quintals/ha. If a field yields 61 quintals and a truck carries up to 2 tonnes per trip, how many trips are needed?'),
            answer: 4,
            unit: b('chuyến', 'trips'),
            wrongFeedback: b('Đổi 2 tấn = 20 tạ. Ba chuyến mới chở được 60 tạ, vẫn còn dư 1 tạ thóc nhé.', 'Convert 2 tonnes = 20 quintals. Three trips haul 60 q, leaving 1 q still to carry.'),
            explain: b('2 tấn = 20 tạ. 3 chuyến chở được 60 tạ, còn dư 1 tạ vẫn cần thêm 1 chuyến nữa → cần ít nhất 4 chuyến.', '2 tonnes = 20 quintals. 3 trips move 60 q, leaving 1 q that needs a 4th trip.')
          },
          {
            id: 'm4ms-a2',
            type: 'mcq',
            kind: 'connect',
            figure: figConnect,
            prompt: b('Ở lớp 3 ta học 1 kg = 1 000 g. Tương tự với 1 tấn = 1 000 kg, phép tính nào đổi đúng 4 tấn ra kg?', 'In Grade 3 you learned 1 kg = 1,000 g. Likewise with 1 tonne = 1,000 kg, which calculation converts 4 tonnes to kg?'),
            options: [
              opt('4 × 1 000 = 4 000 kg', '4 × 1,000 = 4,000 kg', 'Đúng. Đổi từ tấn sang kg giống đổi từ kg sang g: đều nhân với 1 000.', 'Right. Converting tonnes to kg follows the same ×1,000 rule as kg to g.', true),
              opt('4 × 100 = 400 kg', '4 × 100 = 400 kg', 'Nhân 100 là đổi từ tạ sang kg; từ tấn sang kg phải nhân 1 000.', 'Multiplying by 100 converts quintals to kg; tonnes to kg needs ×1,000.'),
              opt('4 000 : 10 = 400 kg', '4,000 ÷ 10 = 400 kg', 'Mỗi tấn là 1 000 kg nên 4 tấn phải là 4 000 kg, không phải 400 kg.', 'Each tonne is 1,000 kg, so 4 tonnes is 4,000 kg, not 400 kg.')
            ],
            explain: b('Giống 1 kg = 1 000 g, vì 1 tấn = 1 000 kg nên 4 tấn = 4 × 1 000 = 4 000 kg.', 'Just like 1 kg = 1,000 g, 1 tonne = 1,000 kg gives 4 × 1,000 = 4,000 kg.')
          },
          {
            id: 'm4ms-a3',
            type: 'open',
            kind: 'find-error',
            prompt: b('Phiếu cân hàng ghi: "2 tấn 5 yến = 2 500 kg". Con kiểm tra phiếu ghi đúng hay sai, chỉ ra chỗ nhầm và viết lại số kg đúng.', 'A cargo slip reads: "2 tonnes 5 yen = 2,500 kg". Check if it is right or wrong, explain the mistake, and write the right kg.'),
            points: [
              b('Đổi từng phần về kg: 2 tấn = 2 000 kg và 5 yến = 50 kg.', 'Convert each part: 2 tonnes = 2,000 kg and 5 yen = 50 kg.'),
              b('Cộng lại được 2 000 + 50 = 2 050 kg, nên phiếu ghi 2 500 kg là sai.', 'Sum is 2,000 + 50 = 2,050 kg, so 2,500 kg on the slip is wrong.'),
              b('Người ghi đã nhầm 5 yến (50 kg) thành 5 tạ (500 kg).', 'The slip mixed up 5 yen (50 kg) with 5 quintals (500 kg).')
            ],
            model: b(
              'Phiếu ghi sai. Đổi về kg: 2 tấn = 2 000 kg và 5 yến = 50 kg, nên khối lượng đúng là 2 000 + 50 = 2 050 kg. Người ghi đã nhầm 5 yến thành 5 tạ (500 kg) nên viết thành 2 500 kg.',
              'The slip is wrong. Converting to kg: 2 tonnes = 2,000 kg and 5 yen = 50 kg, so the true mass is 2,050 kg. The writer mixed up 5 yen with 5 quintals (500 kg).'
            ),
            explain: b('2 tấn = 2 000 kg, 5 yến = 50 kg nên 2 tấn 5 yến = 2 050 kg (nhầm sang 2 500 kg là nhầm yến với tạ).', '2 tonnes = 2,000 kg and 5 yen = 50 kg, so total is 2,050 kg (2,500 kg confuses yen with quintals).')
          }
        ],
        mission: b(
          'Khi đi cùng bố mẹ qua cầu hoặc thấy xe tải nhỏ, con thử đọc số ghi trên biển tròn viền đỏ rồi đổi sang kg xem là bao nhiêu.',
          'When riding with your parents past a bridge sign or small truck, read the tonne number and convert it to kg.'
        )
      },
      review: {
        cards: [
          { id: 'm4ms-r1', front: b('1 yến, 1 tạ, 1 tấn lần lượt bằng bao nhiêu kg?', 'How many kg are 1 yen, 1 quintal and 1 tonne?'), back: b('1 yến = 10 kg; 1 tạ = 100 kg; 1 tấn = 1 000 kg.', '1 yen = 10 kg; 1 quintal = 100 kg; 1 tonne = 1,000 kg.') },
          { id: 'm4ms-r2', front: b('Hai đơn vị liền kề trong dãy kg – yến – tạ – tấn hơn kém nhau mấy lần?', 'How many times larger is each step in kg – yen – quintal – tonne?'), back: b('Gấp nhau 10 lần (đổi lớn sang nhỏ thì nhân 10, ngược lại chia 10).', '10 times (multiply by 10 going down, divide by 10 going up).') },
          { id: 'm4ms-r3', front: b('Muốn so sánh 3 tạ với 250 kg, bước đầu tiên là gì?', 'What is the first step to compare 3 quintals and 250 kg?'), back: b('Đổi về cùng một đơn vị (3 tạ = 300 kg) rồi mới so sánh.', 'Convert both to the same unit (3 quintals = 300 kg) first.') },
          { id: 'm4ms-r4', front: b('Biển tròn viền đỏ P.115 ghi 8t ở đầu cầu giới hạn điều gì?', 'What does bridge sign P.115 marked 8t limit?'), back: b('Tổng khối lượng cả xác xe, người và hàng hoá không vượt 8 tấn.', 'Total mass of truck, people and cargo combined cannot exceed 8 tonnes.') },
          { id: 'm4ms-r5', front: b('Khi chở hàng mà còn dư phần nhỏ hơn một chuyến xe, ta tính số chuyến thế nào?', 'When hauling cargo leaves a remainder smaller than one truckload, how do you count trips?'), back: b('Phải cộng thêm 1 chuyến nữa để chở hết phần hàng còn dư.', 'Add one extra trip so the remaining cargo gets hauled too.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
