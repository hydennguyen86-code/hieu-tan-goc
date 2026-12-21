/* m4-average · Trung bình mỗi lần là bao nhiêu? (Toán 4, CT GDPT 2018).
 * Original Vietnamese-English lesson, inline SVGs via KL.svg, widget m4-average/level-bars.
 * Grounded in CT GDPT 2018 môn Toán lớp 4 (Thông tư 32/2018/TT-BGDĐT): finding the arithmetic mean
 * of whole numbers and solving real-world comparison problems without decimals or percentages.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#1e293b', VIOLET = '#7c3aed', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#b45309', RED = '#dc2626';

  function b(vi, en) { return { vi: vi, en: en }; }
  function lbl(x, y, vi, en, o) {
    o = o || {};
    return S.t(x, y, vi, en, { size: o.size || 21, weight: o.weight || 800, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }
  function search(lang, title, q) {
    return { kind: 'search', source: 'YouTube', lang: lang, title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q) };
  }
  function vid(source, title, id) {
    return { kind: 'video', lang: 'vi', source: source, verified: '2026-12-21', title: title,
      url: 'https://www.youtube.com/watch?v=' + id };
  }
  function opt(vi, en, fbVi, fbEn, ok) {
    var r = { text: b(vi, en), feedback: b(fbVi, fbEn) };
    if (ok) r.correct = true;
    return r;
  }

  /* ---------- SVG figures (viewBox 400 wide, font >= 21, Rule 91 box-fit verified) ---------- */
  var figHook = {
    svg: S.card(
      '<rect x="14" y="14" width="178" height="202" rx="14" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2.5"/>' +
      lbl(103, 52, 'Tổ A (3 bạn)', 'Team A (3)', { size: 21, fill: VIOLET }) +
      '<circle class="obj-kid-a" cx="55" cy="96" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-a" cx="103" cy="96" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-a" cx="151" cy="96" r="13" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      lbl(103, 166, 'Tổng 15 thiệp', '15 cards total', { size: 21, fill: INK }) +
      '<rect x="208" y="14" width="178" height="202" rx="14" fill="#ecfdf5" stroke="#86efac" stroke-width="2.5"/>' +
      lbl(297, 52, 'Tổ B (5 bạn)', 'Team B (5)', { size: 21, fill: GREEN }) +
      '<circle class="obj-kid-b" cx="233" cy="96" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-b" cx="265" cy="96" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-b" cx="297" cy="96" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-b" cx="329" cy="96" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      '<circle class="obj-kid-b" cx="361" cy="96" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
      lbl(297, 166, 'Tổng 20 thiệp', '20 cards total', { size: 21, fill: INK }), 232),
    alt: b('So sánh hai tổ làm thiệp: Tổ A có 3 bạn làm tổng 15 thiệp; Tổ B có 5 bạn làm tổng 20 thiệp.', 'Comparing two teams: Team A has 3 students making 15 cards; Team B has 5 students making 20 cards.')
  };

  var figLevelIdea = {
    svg: S.card(
      '<rect x="14" y="14" width="176" height="196" rx="12" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2.5"/>' +
      '<rect x="36" y="130" width="32" height="44" rx="4" fill="#8b5cf6"/>' +
      '<rect x="86" y="108" width="32" height="66" rx="4" fill="#8b5cf6"/>' +
      '<rect x="136" y="86" width="32" height="88" rx="4" fill="#8b5cf6"/>' +
      lbl(102, 54, 'Chưa đều', 'Uneven', { size: 21, fill: VIOLET }) +
      S.arrow(194, 112, 206, 112, GREEN, 4) +
      '<rect x="210" y="14" width="176" height="196" rx="12" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      '<rect x="232" y="108" width="32" height="66" rx="4" fill="#22c55e"/>' +
      '<rect x="282" y="108" width="32" height="66" rx="4" fill="#22c55e"/>' +
      '<rect x="332" y="108" width="32" height="66" rx="4" fill="#22c55e"/>' +
      lbl(298, 54, 'San cho đều', 'Leveled out', { size: 21, fill: GREEN }), 226),
    alt: b('Chuyển phần thừa từ cột cao sang cột thấp để ba cột cao bằng nhau trong khi tổng giữ nguyên.', 'Moving extra height from the tallest bar to the shortest makes all three bars equal with the same total.')
  };

  var figFormula = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="188" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2.5"/>' +
      '<rect x="26" y="38" width="154" height="58" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(103, 74, 'Cộng tổng', 'Add total', { size: 21, fill: BLUE }) +
      S.arrow(184, 67, 214, 67, BLUE, 4) +
      '<rect x="220" y="38" width="154" height="58" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lbl(297, 74, 'Chia số lần', 'Divide count', { size: 21, fill: GREEN }) +
      lbl(200, 154, 'Tổng các số : Số các số hạng', 'Sum ÷ Number of items', { size: 21, fill: INK }), 218),
    alt: b('Hai bước tính số trung bình cộng: cộng tổng các số rồi chia cho số các số hạng.', 'Two steps to find the average: add all values, then divide by how many values there are.')
  };

  var figZeroCounts = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="196" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2.5"/>' +
      '<rect class="obj-slot" x="30" y="72" width="76" height="62" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(68, 111, 'T1', 'W1', { size: 21, fill: INK }) +
      '<rect class="obj-slot" x="118" y="72" width="76" height="62" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.5"/>' +
      lbl(156, 111, '0', '0', { size: 24, fill: RED }) +
      '<rect class="obj-slot" x="206" y="72" width="76" height="62" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(244, 111, 'T3', 'W3', { size: 21, fill: INK }) +
      '<rect class="obj-slot" x="294" y="72" width="76" height="62" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>' +
      lbl(332, 111, 'T4', 'W4', { size: 21, fill: INK }) +
      lbl(200, 50, 'Lần bằng 0 vẫn tính là 1 lần', 'A zero still counts as 1 item', { size: 21, fill: RED }) +
      lbl(200, 174, 'Đếm đủ 4 ô → chia cho 4', 'Count all 4 slots → divide by 4', { size: 21, fill: INK }), 226),
    alt: b('Bốn ô đại diện 4 tuần, trong đó ô thứ hai là 0 nhưng vẫn phải đếm đủ 4 lần khi chia.', 'Four boxes for four weeks; the second box is 0 yet still counts, so divide by 4.')
  };

  var figCompare = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="190" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2.5"/>' +
      lbl(200, 54, 'Khác số người → So từng người', 'Different sizes → Compare per kid', { size: 21, fill: GREEN }) +
      '<rect x="24" y="84" width="166" height="86" rx="12" fill="#ede9fe" stroke="' + VIOLET + '" stroke-width="2.5"/>' +
      lbl(107, 120, 'Nhóm ít bạn', 'Smaller team', { size: 21, fill: VIOLET }) +
      lbl(107, 152, 'Tổng : người', 'Total ÷ kids', { size: 21, fill: INK }) +
      '<rect x="210" y="84" width="166" height="86" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      lbl(293, 120, 'Nhóm đông', 'Larger team', { size: 21, fill: BLUE }) +
      lbl(293, 152, 'Tổng : người', 'Total ÷ kids', { size: 21, fill: INK }), 220),
    alt: b('Khi hai nhóm có số người khác nhau, chia tổng cho số bạn của từng nhóm để so sánh công bằng.', 'When two groups have different sizes, divide each total by its member count to compare fairly.')
  };

  var figConnectTable = {
    svg: S.card(
      '<rect x="14" y="14" width="372" height="206" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>' +
      lbl(200, 42, 'Bánh chưng bán 3 ngày', 'Cakes sold in 3 days', { size: 21, fill: VIOLET }) +
      '<rect x="28" y="80" width="110" height="52" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="145" y="80" width="110" height="52" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="262" y="80" width="110" height="52" fill="#ede9fe" stroke="#a78bfa" stroke-width="2"/>' +
      lbl(83, 108, 'Ngày 1', 'Day 1', { size: 21, fill: INK }) +
      lbl(200, 108, 'Ngày 2', 'Day 2', { size: 21, fill: INK }) +
      lbl(317, 108, 'Ngày 3', 'Day 3', { size: 21, fill: INK }) +
      '<rect x="28" y="132" width="110" height="58" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="145" y="132" width="110" height="58" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      '<rect x="262" y="132" width="110" height="58" fill="#fff" stroke="#a78bfa" stroke-width="2"/>' +
      lbl(83, 170, '13', '13', { size: 24, fill: BLUE }) +
      lbl(200, 170, '21', '21', { size: 24, fill: BLUE }) +
      lbl(317, 170, 'a', 'a', { size: 24, fill: VIOLET }), 236),
    alt: b('Bảng số liệu 3 ngày bán bánh chưng: Ngày 1 bán 13 chiếc, Ngày 2 bán 21 chiếc, Ngày 3 bán a chiếc.', 'Table of cakes sold over 3 days: Day 1 sold 13, Day 2 sold 21, Day 3 sold a.')
  };

  /* Unique summary map layout for m4-average: 3-box horizontal flow */
  var figSummary = {
    svg: S.card(
      '<rect x="14" y="16" width="114" height="176" rx="14" fill="#f5f3ff" stroke="' + VIOLET + '" stroke-width="3"/>' +
      lbl(71, 58, '1. DỒN', '1. ADD', { size: 21, fill: VIOLET }) +
      lbl(71, 114, 'Cộng hết', 'Add all', { size: 21, fill: INK }) +
      lbl(71, 158, 'cả số 0', 'keep 0s', { size: 21, fill: RED }) +
      S.arrow(130, 104, 141, 104, VIOLET, 4) +
      '<rect x="143" y="16" width="114" height="176" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="3"/>' +
      lbl(200, 58, '2. CHIA', '2. DIV', { size: 21, fill: BLUE }) +
      lbl(200, 114, 'Chia đủ', 'By full', { size: 21, fill: INK }) +
      lbl(200, 158, 'số lần', 'count', { size: 21, fill: INK }) +
      S.arrow(259, 104, 270, 104, BLUE, 4) +
      '<rect x="272" y="16" width="114" height="176" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="3"/>' +
      lbl(329, 58, '3. SO', '3. FAIR', { size: 21, fill: GREEN }) +
      lbl(329, 114, 'Mức đều', 'Equal', { size: 21, fill: INK }) +
      lbl(329, 158, 'mỗi phần', 'share', { size: 21, fill: INK }), 208),
    alt: b('Chuỗi 3 bước trung bình cộng: 1. Dồn cộng hết cả số 0; 2. Chia đủ số lần; 3. So mức đều mỗi phần.', 'Three-step average flow: 1. Add all including zeros; 2. Divide by full count; 3. Compare equal shares.')
  };

  KL.registerLesson({
    id: 'm4-average',
    version: 1,
    minutes: 22,
    summary: b(
      'Tổ A 3 bạn làm 15 thiệp, tổ B 5 bạn làm 20 thiệp. Tổ nào làm nhanh hơn tính theo mỗi bạn?',
      'Team A (3 kids) makes 15 cards; Team B (5 kids) makes 20. Which team works faster per child?'
    ),
    terms: [
      { vi: 'trung bình cộng', en: 'average (mean)', note: b('Kết quả khi cộng tổng các số rồi chia đều cho số các số hạng.', 'The equal share found by adding all values and dividing by the count.') },
      { vi: 'số các số hạng', en: 'number of items', note: b('Tổng số lần hoặc số phần tham gia tính, kể cả lần bằng 0.', 'Total count of entries included in the mean, including zeros.') },
      { vi: 'san đều', en: 'leveling out', note: b('Chuyển phần hơn từ nhóm nhiều sang nhóm ít mà tổng không đổi.', 'Moving extras from larger piles to smaller ones without changing the total.') }
    ],
    videos: [
      vid('Học trực tuyến OLM', b('Tìm số trung bình cộng Toán 4 (OLM)', 'Finding the average Grade 4 (OLM)'), 'wOiGKO_vri8'),
      vid('VietJack Tiểu học & THCS', b('Toán 4: Tìm số trung bình cộng (VietJack)', 'Grade 4 Math: Average (VietJack)'), 'Kxy4SKvgKe4'),
      vid('VietJack Tiểu học & THCS', b('Luyện tập tìm số trung bình cộng (VietJack)', 'Average practice (VietJack)'), 'L8lJVzuPbjw'),
      search('en', b('Tìm trung bình cộng bằng cách chia đều', 'Finding the mean by sharing equally'), 'finding the mean average sharing equally elementary math'),
      search('en', b('Hiểu trung bình cộng qua san cột', 'Understanding mean by leveling bars'), 'finding the mean average leveling blocks grade 4 math')
    ],
    steps: {
      hook: {
        scenario: b(
          'Cả lớp thi làm thiệp tặng cô. Tổ A có 3 bạn làm tổng cộng 15 thiệp. Tổ B có 5 bạn làm tổng cộng 20 thiệp.',
          'The class makes greeting cards. Team A has 3 students making 15 cards total. Team B has 5 students making 20 cards total.'
        ),
        figure: figHook,
        prompt: b('Tính trung bình theo từng bạn, tổ nào làm nhanh hơn?', 'Per student on average, which team made cards faster?'),
        options: [
          { text: b('Tổ B nhanh hơn vì có tổng 20 thiệp', 'Team B is faster with 20 cards total') },
          { text: b('Hai tổ ngang nhau vì đều làm nhiều', 'Both teams are equal since both made many') },
          { text: b('Tổ A nhanh hơn vì mỗi bạn làm 5 thiệp', 'Team A is faster at 5 cards each') }
        ],
        answer: 2,
        reveal: b(
          'Tổ A có 15 : 3 = 5 thiệp/bạn, còn tổ B có 20 : 5 = 4 thiệp/bạn. Khi hai nhóm khác số người, phải chia đều cho từng người mới so công bằng được.',
          'Team A made 15 ÷ 3 = 5 cards per student while Team B made 20 ÷ 5 = 4. Compare per person when group sizes differ.'
        )
      },
      explore: {
        widget: 'm4-average/level-bars',
        intro: b(
          'Chơi "San cột": bấm "Chuyển 1 khối" để dời khối từ cột cao nhất sang cột thấp nhất và nhìn tổng số khối.',
          'Play "Level bars": tap "Move 1 block" from tallest to shortest and watch the total blocks.'
        ),
        tasks: [
          { id: 'move-one', auto: true, text: b('Bấm "Chuyển 1 khối" ít nhất 1 lần và xem tổng khối.', 'Tap "Move 1 block" once and watch the total.') },
          { id: 'level-one', auto: true, text: b('San đều xong 1 bài cho mọi cột cao bằng nhau.', 'Level 1 puzzle so every bar has the same height.') },
          { id: 'level-two', auto: true, text: b('Đổi sang mức khác số cột và san đều thêm 1 bài.', 'Switch to another bar count and level a second puzzle.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: b('Từ san đều đến phép chia', 'From leveling to division'),
            items: [
              { svg: figLevelIdea.svg, alt: figLevelIdea.alt, text: b('San cột cao sang cột thấp giúp mọi cột bằng nhau, tổng giữ nguyên.', 'Leveling tall bars into short ones makes them equal with the same total.') },
              { svg: figFormula.svg, alt: figFormula.alt, text: b('Tìm trung bình cộng: cộng tổng các số rồi chia số các số hạng.', 'To find the average: add all values, then divide by how many there are.') }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm4av-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: b('Có 3 rổ na đựng 4 quả, 6 quả và 8 quả. Khi san đều cho 3 rổ, điều gì đúng?', 'Three baskets hold 4, 6 and 8 custard apples. When leveled evenly across all 3, what is true?'),
              options: [
                opt('Tổng giảm xuống còn 12 quả, mỗi rổ 4 quả', 'Total drops to 12, with 4 in each basket', 'San từ rổ này sang rổ kia không làm mất quả nào; tổng vẫn giữ 4 + 6 + 8 = 18 quả.', 'Moving fruit between baskets keeps the total at 4 + 6 + 8 = 18.'),
                opt('Tổng vẫn là 18 quả, mỗi rổ có 6 quả', 'Total stays 18, with 6 in each basket', 'Đúng. Chuyển 2 quả từ rổ 8 sang rổ 4: tổng giữ 18 quả, mỗi rổ có 18 : 3 = 6 quả.', 'Right. Move 2 from 8 to 4: total stays 18, and 18 ÷ 3 = 6 per basket.', true),
                opt('Tổng tăng lên thành 24 quả, mỗi rổ 8 quả', 'Total grows to 24, with 8 in each basket', 'San đều không tạo thêm quả mới; tổng phải giữ nguyên là 18 quả.', 'Leveling does not create new fruit; the total must stay 18.')
              ],
              explain: b('San đều giữ nguyên tổng (4 + 6 + 8 = 18 quả) rồi chia đều cho 3 rổ nên mỗi rổ có 6 quả.', 'Leveling keeps the total (4 + 6 + 8 = 18) and shares it across 3 baskets, giving 6 each.')
            }
          },
          {
            type: 'chain',
            title: b('Tránh hai bẫy hay gặp', 'Avoid two common traps'),
            items: [
              { svg: figZeroCounts.svg, alt: figZeroCounts.alt, text: b('Lần có số 0 vẫn đếm đủ vào số các số hạng khi chia.', 'An entry of 0 still counts in the total number of items.') },
              { svg: figCompare.svg, alt: figCompare.alt, text: b('Hai nhóm khác số người thì so trung bình mỗi người, không so tổng.', 'For groups of different sizes, compare per person rather than total.') }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: b(
              '“Tìm trung bình lúc nào cũng chia 2.” Sai. Có 3 số thì chia 3, 4 số thì chia 4; kết quả không nhất thiết trùng số đã cho.',
              '“Always divide by 2 for an average.” Wrong. Divide by the count of numbers—3 for three, 4 for four—and the mean need not match any given value.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'm4av-c2',
              type: 'numeric',
              kind: 'compute',
              prompt: b('Bốn tuần nhà An dùng 6, 8, 7 và 11 kg gạo. Trung bình mỗi tuần dùng mấy kg?', 'Over 4 weeks An’s family used 6, 8, 7 and 11 kg of rice. What is the weekly mean in kg?'),
              answer: 8,
              unit: b('kg', 'kg'),
              wrongFeedback: b('Con cộng tổng 4 tuần rồi chia cho 4 tuần nhé.', 'Add all 4 weeks first, then divide by 4 weeks.'),
              explain: b('Tổng 4 tuần: 6 + 8 + 7 + 11 = 32 kg. Trung bình mỗi tuần: 32 : 4 = 8 kg.', 'Total for 4 weeks: 6 + 8 + 7 + 11 = 32 kg. Weekly average: 32 ÷ 4 = 8 kg.')
            }
          }
        ]
      },
      summary: {
        figure: figSummary,
        keyPoints: [
          { svg: figLevelIdea.svg, alt: figLevelIdea.alt, text: b('San đều không làm đổi tổng.', 'Leveling keeps the total unchanged.') },
          { svg: figFormula.svg, alt: figFormula.alt, text: b('Lấy tổng chia số các số hạng.', 'Divide the sum by item count.') },
          { svg: figCompare.svg, alt: figCompare.alt, text: b('Trung bình không cần trùng số nào.', 'Mean need not match any value.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: b('Bài Nhân và chia: tìm trung bình cộng chính là chia đều tổng thành các phần bằng nhau.', 'Multiply and divide: finding an average shares the total into equal parts.') },
          { lesson: 'm3-data-tables', note: b('Bài Bảng số liệu: đọc đúng số liệu từng ngày/nhóm trong bảng rồi mới cộng tổng để tính trung bình.', 'Data tables: read each day or group from the table first, then add and divide.') },
          { lesson: 'm4-expressions', note: b('Bài Biểu thức: muốn tính trung bình bằng một biểu thức, phải đặt dấu ngoặc quanh tổng trước dấu chia.', 'Expressions: put parentheses around the sum before dividing to write an average.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'm4av-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: b('Trung bình cộng của 4 số là 9. Biết ba số đầu là 8, 10 và 7. Số thứ tư là bao nhiêu?', 'The average of 4 numbers is 9. The first three are 8, 10 and 7. What is the fourth number?'),
            options: [
              opt('11, vì tổng 4 số là 36 trừ đi 25', '11, since total 36 minus 25 is 11', 'Đúng. Tổng 4 số là 9 × 4 = 36; tổng ba số đầu là 8 + 10 + 7 = 25; số thứ tư là 36 − 25 = 11.', 'Right. Total of 4 numbers is 9 × 4 = 36; first three sum to 25; fourth is 36 − 25 = 11.', true),
              opt('9, vì số thứ tư phải bằng trung bình', '9, since the fourth must equal the mean', 'Nếu số thứ tư là 9 thì tổng chỉ là 8 + 10 + 7 + 9 = 34, chưa đủ 36.', 'If the fourth were 9, the sum would be 34 instead of 36.'),
              opt('25, vì cộng ba số đầu lại ra 25', '25, since the first three add to 25', '25 mới là tổng của ba số đầu; cần lấy tổng 4 số (36) trừ đi 25.', '25 is the sum of the first three; subtract 25 from the 4-number total of 36.')
            ],
            explain: b('Biết trung bình của 4 số là 9 nên tổng 4 số là 9 × 4 = 36. Số thứ tư là 36 − (8 + 10 + 7) = 11.', 'With a mean of 9 for 4 numbers, the total is 9 × 4 = 36. The fourth number is 36 − 25 = 11.')
          },
          {
            id: 'm4av-p2',
            type: 'numeric',
            kind: 'compute',
            prompt: b('Lớp 4A gom giấy vụn 4 ngày được 10 kg, 14 kg, 12 kg và 16 kg. Trung bình mỗi ngày gom bao nhiêu kg?', 'Class 4A collected 10 kg, 14 kg, 12 kg and 16 kg of scrap paper over 4 days. What is the daily average?'),
            answer: 13,
            unit: b('kg', 'kg'),
            wrongFeedback: b('Con tính tổng cả 4 ngày rồi chia đều cho 4 ngày nhé.', 'Find the 4-day total first, then divide by 4 days.'),
            explain: b('Tổng 4 ngày: 10 + 14 + 12 + 16 = 52 kg. Trung bình mỗi ngày: 52 : 4 = 13 kg.', 'Four-day total: 10 + 14 + 12 + 16 = 52 kg. Daily average: 52 ÷ 4 = 13 kg.')
          },
          {
            id: 'm4av-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: b('Trong 4 tuần, Mai tiết kiệm 20, 0, 16 và 24 nghìn đồng. Mai tính (20 + 16 + 24) : 3 = 20 nghìn/tuần. Mai nhầm ở đâu?', 'Over 4 weeks Mai saved 20, 0, 16 and 24 thousand VND and wrote (20 + 16 + 24) ÷ 3 = 20. What is her error?'),
            options: [
              opt('Mai cộng sai tổng tiền của ba tuần kia', 'Mai added the other three weeks incorrectly', 'Tổng 20 + 0 + 16 + 24 = 60 nghìn đồng là đúng; chỗ sai nằm ở số chia.', 'The sum 20 + 0 + 16 + 24 = 60 is right; the mistake is the divisor.'),
              opt('Mai bỏ tuần 0 nghìn nên chia 3 thay vì 4', 'Mai skipped the 0 week and divided by 3', 'Đúng. Tuần tiết kiệm 0 nghìn vẫn là 1 trong 4 tuần, nên phải lấy 60 : 4 = 15 nghìn/tuần.', 'Right. The zero week is still one of the 4 weeks, so the mean is 60 ÷ 4 = 15.', true),
              opt('Mai phải chia cho 2 vì chỉ so đầu và cuối', 'Mai should divide by 2 for first and last', 'Tính trung bình 4 tuần thì phải chia cho 4, không phải chia cho 2.', 'A 4-week average must divide by 4, not 2.')
            ],
            explain: b('Cả 4 tuần đều tham gia (kể cả tuần 0 nghìn), nên trung bình là (20 + 0 + 16 + 24) : 4 = 15 nghìn đồng/tuần.', 'All 4 weeks count (including the 0 week), so the mean is (20 + 0 + 16 + 24) ÷ 4 = 15 thousand VND.')
          },
          {
            id: 'm4av-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: b('Ba ngày đầu, Nam đọc 5, 7 và 9 trang sách (trung bình 7 trang/ngày). Nếu ngày thứ ba đọc thêm 6 trang, trung bình mới ra sao?', 'Nam read 5, 7 and 9 pages over 3 days (mean 7). If he reads 6 more pages on Day 3, what happens to the daily average?'),
            options: [
              opt('Tăng thêm 6 trang, lên thành 13 trang/ngày', 'Rises by 6 pages, up to 13 pages per day', 'Thêm 6 trang vào tổng được chia đều cho cả 3 ngày, nên trung bình chỉ tăng 6 : 3 = 2 trang.', 'Adding 6 to the total spreads across all 3 days, so the mean rises by 6 ÷ 3 = 2.'),
              opt('Giữ nguyên 7 trang vì hai ngày đầu không đổi', 'Stays 7 pages since two days did not change', 'Tổng số trang đã tăng từ 21 lên 27 nên trung bình cũng tăng theo.', 'The total rose from 21 to 27, so the average increases too.'),
              opt('Tăng thêm 2 trang, lên thành 9 trang/ngày', 'Rises by 2 pages, up to 9 pages per day', 'Đúng. Tổng mới là 5 + 7 + 15 = 27 trang; 27 : 3 = 9 trang/ngày (tăng đúng 6 : 3 = 2 trang).', 'Right. New total is 5 + 7 + 15 = 27; 27 ÷ 3 = 9 pages/day (up by 6 ÷ 3 = 2).', true)
            ],
            explain: b('Tổng tăng thêm 6 trang chia đều cho 3 ngày nên trung bình tăng 6 : 3 = 2 trang, thành 9 trang/ngày.', 'Six extra pages spread over 3 days raise the mean by 6 ÷ 3 = 2, to 9 pages/day.')
          }
        ]
      },
      apply: {
        intro: b('Dùng số trung bình cộng để lên kế hoạch và chọn nhóm làm hiệu quả hơn.', 'Use averages to plan ahead and pick the more effective team.'),
        questions: [
          {
            id: 'm4av-a1',
            type: 'numeric',
            kind: 'real-world',
            prompt: b('Trong 4 tuần, Bình tiết kiệm 12, 0, 18 và 10 nghìn đồng. Giữ đúng mức trung bình mỗi tuần đó, Bình cần mấy tuần để đủ 70 nghìn mua bộ cờ?', 'Over 4 weeks Binh saved 12, 0, 18 and 10 thousand VND. At that weekly average, how many weeks does he need to save 70 thousand VND?'),
            answer: 7,
            unit: b('tuần', 'weeks'),
            wrongFeedback: b('Nhớ tính cả tuần 0 nghìn (chia cho 4 tuần) để ra mức mỗi tuần, rồi lấy 70 chia mức đó.', 'Include the 0 week (divide by 4) to get the weekly mean, then divide 70 by it.'),
            explain: b('Trung bình mỗi tuần: (12 + 0 + 18 + 10) : 4 = 40 : 4 = 10 nghìn đồng. Để đủ 70 nghìn cần 70 : 10 = 7 tuần.', 'Weekly mean: (12 + 0 + 18 + 10) ÷ 4 = 10 thousand VND. Reaching 70 takes 70 ÷ 10 = 7 weeks.')
          },
          {
            id: 'm4av-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: b('Đội bóng rổ lớp 4 đặt mục tiêu trung bình 16 điểm/trận. Sau 4 trận, đội ghi 14, 18, 12 và 16 điểm. Đội đã đạt mục tiêu chưa?', 'A Grade 4 basketball team aims for 16 points/game. Over 4 games they scored 14, 18, 12 and 16. Did they reach the goal?'),
            options: [
              opt('Đã đạt vì có trận ghi tới 18 điểm', 'Yes, because one game reached 18 points', 'Một trận cao không đủ kéo trung bình lên 16; cần tính tổng 4 trận rồi chia 4.', 'One high game is not enough; find the 4-game total and divide by 4.'),
              opt('Chưa đạt vì trung bình chỉ là 15 điểm/trận', 'Not yet, since the mean is 15 points/game', 'Đúng. Tổng 4 trận là 14 + 18 + 12 + 16 = 60 điểm; trung bình 60 : 4 = 15 < 16 nên chưa đạt.', 'Right. Total is 14 + 18 + 12 + 16 = 60; mean is 60 ÷ 4 = 15 < 16, below the goal.', true),
              opt('Vừa đúng mục tiêu 16 điểm ở trận cuối', 'Right on target at 16 in the last game', 'Trận cuối đạt 16 nhưng trận thứ ba chỉ 12 nên trung bình cả 4 trận mới là 15.', 'The last game was 16, but the third was 12, making the 4-game mean 15.')
            ],
            explain: b('Trung bình 4 trận là (14 + 18 + 12 + 16) : 4 = 60 : 4 = 15 điểm/trận, còn thiếu 1 điểm/trận so với mục tiêu 16.', 'The 4-game average is (14 + 18 + 12 + 16) ÷ 4 = 15 points/game, 1 short of the 16-point goal.')
          },
          {
            id: 'm4av-a3',
            type: 'mcq',
            kind: 'connect',
            figure: figConnectTable,
            prompt: b('Bảng ghi số bánh bán 3 ngày là 13, 21 và a chiếc. Biểu thức nào tìm trung bình mỗi ngày, và với a = 23 thì kết quả là mấy?', 'The 3-day table shows 13, 21 and a cakes sold. Which expression gives the daily mean, and what is it when a = 23?'),
            options: [
              opt('(13 + 21 + a) : 3; với a = 23 được 19', '(13 + 21 + a) ÷ 3; for a = 23 it is 19', 'Đúng. Thay a = 23 vào biểu thức có chứa chữ: (13 + 21 + 23) : 3 = 57 : 3 = 19 chiếc/ngày.', 'Right. Substitute a = 23: (13 + 21 + 23) ÷ 3 = 57 ÷ 3 = 19 cakes/day.', true),
              opt('13 + 21 + a; với a = 23 được 57', '13 + 21 + a; for a = 23 it is 57', '57 mới là tổng 3 ngày; còn phải chia cho 3 ngày nữa.', '57 is the 3-day total; you still divide by 3.'),
              opt('(13 + 21) : 2; bỏ a nên luôn được 17', '(13 + 21) ÷ 2; skip a, so always 17', 'Ngày 3 bán a chiếc vẫn là 1 ngày; phải cộng cả a và chia cho 3.', 'Day 3 (a cakes) still counts; add a too and divide by 3.')
            ],
            explain: b('Biểu thức chứa chữ là (13 + 21 + a) : 3. Khi a = 23, trung bình là (13 + 21 + 23) : 3 = 57 : 3 = 19 chiếc.', 'The letter expression is (13 + 21 + a) ÷ 3. When a = 23, the mean is 57 ÷ 3 = 19 cakes.')
          },
          {
            id: 'm4av-a4',
            type: 'open',
            kind: 'real-world',
            prompt: b('Nhóm A có 3 bạn làm 27 chiếc đèn lồng; nhóm B có 4 bạn làm 32 chiếc. Con chọn cách làm của nhóm nào? Nêu phép tính và lý do.', 'Group A (3 kids) made 27 lanterns; Group B (4 kids) made 32. Which group’s method should you pick? Show the math and reason.'),
            points: [
              b('Tính nhóm A: 27 : 3 = 9 chiếc mỗi bạn.', 'Group A average: 27 ÷ 3 = 9 lanterns per student.'),
              b('Tính nhóm B: 32 : 4 = 8 chiếc mỗi bạn.', 'Group B average: 32 ÷ 4 = 8 lanterns per student.'),
              b('Chọn nhóm A vì trung bình mỗi bạn làm nhiều hơn (9 > 8).', 'Pick Group A because each student averages more (9 > 8).')
            ],
            model: b(
              'Nhóm A có trung bình 27 : 3 = 9 chiếc/bạn. Nhóm B có trung bình 32 : 4 = 8 chiếc/bạn. Tuy nhóm B làm tổng nhiều hơn, con chọn cách làm của nhóm A vì mỗi bạn làm nhanh hơn (9 > 8).',
              'Group A averages 27 ÷ 3 = 9 lanterns per student; Group B averages 32 ÷ 4 = 8. Even though Group B made more overall, I pick Group A because each student works faster (9 > 8).'
            ),
            explain: b('Khi hai nhóm khác số bạn, luôn tính trung bình từng bạn (9 vs 8) thay vì chỉ nhìn tổng.', 'When group sizes differ, compare per-person averages (9 vs 8) instead of totals.')
          }
        ],
        mission: b(
          'Ghi lại số phút con đọc sách trong 3 ngày tới rồi cùng bố mẹ cộng tổng và chia 3 để xem trung bình mỗi ngày.',
          'Record your reading minutes for 3 days, then add them and divide by 3 with your parents.'
        )
      },
      review: {
        cards: [
          { id: 'm4av-r1', front: b('Muốn tìm số trung bình cộng của nhiều số, ta làm gì?', 'How do you find the average of several numbers?'), back: b('Cộng tổng các số rồi chia cho số các số hạng.', 'Add all the numbers, then divide by how many numbers there are.') },
          { id: 'm4av-r2', front: b('Khi san đều các cột bằng nhau, tổng số khối có đổi không?', 'When you level bars to the same height, does the total change?'), back: b('Không đổi. Chỉ dời phần hơn từ cột cao sang cột thấp.', 'No. You only move extra blocks from tall bars to short bars.') },
          { id: 'm4av-r3', front: b('Nếu một tuần tiết kiệm 0 đồng, có bỏ tuần đó khi tính trung bình không?', 'If one week has 0 saved, do you drop it from the average?'), back: b('Không. Tuần bằng 0 vẫn phải đếm vào số các số hạng.', 'No. A zero week still counts in the number of items.') },
          { id: 'm4av-r4', front: b('Hai nhóm khác số người, so bằng tổng hay trung bình mỗi người?', 'For two groups of different sizes, compare totals or per-person averages?'), back: b('So bằng trung bình mỗi người (tổng chia số người) mới công bằng.', 'Compare per-person averages (total divided by members) to be fair.') },
          { id: 'm4av-r5', front: b('Viết biểu thức tìm trung bình của 3 số a, b, c cần nhớ dấu gì?', 'What symbols are essential when writing the average of a, b, c as one expression?'), back: b('Đặt dấu ngoặc quanh tổng trước dấu chia: (a + b + c) : 3.', 'Put parentheses around the sum before dividing: (a + b + c) ÷ 3.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
