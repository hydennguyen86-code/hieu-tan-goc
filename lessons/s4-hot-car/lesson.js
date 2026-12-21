/* s4-hot-car — Vì sao không ngồi chờ trong ô tô đóng kín? (Khoa học 4 · CT GDPT 2018 · Năng lượng: Nhiệt).
 * Original text and SVG drawings for Hiểu Tận Gốc.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  function thermHeight(temp) { return Math.max(8, Math.round((temp - 15) * 4)); }

  var INK = '#1e293b', MUTED = '#475569', BLUE = '#0369a1', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 700, fill: fill || INK }; }

  var figHook = (function () {
    var s = '<rect width="400" height="236" rx="16" fill="#fffbeb"/>';
    s += '<circle cx="54" cy="44" r="20" fill="#facc15" stroke="#ea580c" stroke-width="3"/>';
    s += '<rect x="78" y="114" width="244" height="58" rx="12" fill="#475569"/>';
    s += '<path d="M108,114 L132,70 L268,70 L292,114 Z" fill="#fef3c7" stroke="#334155" stroke-width="4"/>';
    s += '<circle cx="132" cy="172" r="16" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    s += '<circle cx="268" cy="172" r="16" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    s += T(200, 44, 'Ngoài trời: 25 °C', 'Outside: 25 °C', lbl(AMBER, 21));
    s += T(200, 102, 'Trong xe sau 20 phút?', 'Inside after 20 min?', lbl(RED, 21));
    s += T(200, 218, 'Đóng kín xe đỗ nắng', 'Closed car in the sun', lbl(INK, 21));
    return '<svg viewBox="0 0 400 236" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  })();

  var picTrapHeat = card(
    '<circle cx="52" cy="44" r="18" fill="#facc15" stroke="#ea580c" stroke-width="3"/>' +
    arrow(76, 56, 134, 88, AMBER) +
    '<rect x="104" y="88" width="276" height="84" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
    T(242, 124, 'Kính giữ hơi nóng', 'Glass traps heat', lbl(RED, 21)) +
    T(242, 156, 'Nóng nhanh phút đầu', 'Heats fast at first', lbl(INK, 21)) +
    T(200, 198, 'Nắng chiếu qua kính xe', 'Sun shines through glass', lbl(MUTED, 21)), 214);

  var picFlow37 = card(
    '<rect x="14" y="14" width="176" height="176" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(102, 46, 'Xe < 37 °C', 'Car < 37 °C', lbl(BLUE, 21)) +
    '<circle cx="102" cy="96" r="20" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
    arrow(124, 96, 168, 96, BLUE) +
    T(102, 154, 'Nhiệt ra', 'Heat out', lbl(BLUE, 21)) +
    '<rect x="210" y="14" width="176" height="176" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>' +
    T(298, 46, 'Xe > 37 °C', 'Car > 37 °C', lbl(RED, 21)) +
    '<circle cx="298" cy="96" r="20" fill="#fde68a" stroke="#92400e" stroke-width="2"/>' +
    arrow(232, 96, 274, 96, RED) +
    T(298, 154, 'Nhiệt vào', 'Heat in', lbl(RED, 21)), 204);

  var picCrack = (function () {
    var hClosed = thermHeight(44), hCrack = thermHeight(43);
    var s = '<rect x="14" y="14" width="372" height="206" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>';
    s += T(200, 44, 'Sau 30 phút (trời 25 °C)', 'After 30 min (25 °C out)', lbl(INK, 21));
    s += '<rect x="86" y="' + (182 - hClosed) + '" width="44" height="' + hClosed + '" rx="6" fill="#dc2626"/>';
    s += '<rect x="270" y="' + (182 - hCrack) + '" width="44" height="' + hCrack + '" rx="6" fill="#ea580c"/>';
    s += T(108, 206, 'Kín: 44 °C', 'Closed: 44 °C', lbl(RED, 21));
    s += T(292, 206, 'Hé: 43 °C', 'Cracked: 43 °C', lbl(AMBER, 21));
    return card(s, 232);
  })();

  var picRules = card(
    '<rect x="14" y="14" width="176" height="168" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>' +
    T(102, 54, 'Xuống cùng', 'Exit together', lbl(GREEN, 21)) +
    T(102, 102, 'Không trốn', 'Never hide', lbl(INK, 21)) +
    T(102, 140, 'trong xe, cốp', 'in car or trunk', lbl(MUTED, 21)) +
    '<rect x="210" y="14" width="176" height="168" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>' +
    T(298, 54, 'Nếu bị kẹt', 'If trapped', lbl(RED, 21)) +
    T(298, 102, 'Bấm còi to', 'Honk horn', lbl(INK, 21)) +
    T(298, 140, 'Đèn đỏ, vẫy', 'Hazard, wave', lbl(MUTED, 21)), 196);

  var picConnect = (function () {
    var s = '<rect x="14" y="14" width="372" height="140" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>';
    s += T(200, 48, 'Bài Nóng, lạnh và nhiệt', 'Heat lesson (Grade 3)', lbl('#1d4ed8', 21));
    s += T(200, 94, 'Nhiệt truyền từ nóng sang lạnh', 'Heat flows hot to cold', lbl(INK, 21));
    s += T(200, 130, 'Chạm tay vào vật nóng, lạnh', 'Touching hot and cold things', lbl(MUTED, 21));
    s += arrow(200, 160, 200, 194, MUTED);
    s += '<rect x="14" y="202" width="372" height="140" rx="12" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(200, 236, 'Ô tô đỗ ngoài nắng', 'Car parked in the sun', lbl(RED, 21));
    s += T(200, 282, 'Khoá kim loại và ghế vải', 'Metal buckle vs cloth seat', lbl(INK, 21));
    s += T(200, 318, 'Chạm vào thấy khác nhau?', 'Why do they feel different?', lbl(MUTED, 21));
    return card(s, 358);
  })();

  /* Summary figure: stacked 37 °C heat-flow cards + bottom safety box (distinct from s4-be-seen) */
  var figSummary = (function () {
    var s = '<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="440" rx="16" fill="#f8fafc"/>';
    s += '<rect x="12" y="12" width="376" height="86" rx="12" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(200, 46, 'Dưới 37 °C: Người → Khí', 'Under 37 °C: Body → Air', lbl(BLUE, 21));
    s += T(200, 82, 'Nhiệt ra chậm', 'Heat leaves slowly', lbl(MUTED, 21));
    s += '<rect x="12" y="108" width="376" height="86" rx="12" fill="#fee2e2" stroke="' + RED + '" stroke-width="2"/>';
    s += T(200, 142, 'Trên 37 °C: Khí → Người', 'Over 37 °C: Air → Body', lbl(RED, 21));
    s += T(200, 178, 'Rất nguy hiểm', 'Unsafe heat', lbl(MUTED, 21));
    s += '<rect x="12" y="208" width="376" height="220" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(200, 242, 'Quy tắc an toàn ô tô', 'Hot car safety rules', lbl(GREEN, 21));
    s += T(200, 286, '1. Không ở lại trong xe đỗ', '1. Never stay in parked cars', lbl(INK, 21));
    s += T(200, 326, '2. Xe đỗ nắng nóng rất nhanh', '2. Parked cars heat up fast', lbl(INK, 21));
    s += T(200, 366, '3. Bị kẹt: phát tín hiệu gọi', '3. Trapped: signal for help', lbl(INK, 21));
    s += T(200, 406, 'Nhìn ghế sau trước khi khoá', 'Check back seats before locking', lbl(RED, 21));
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-hot-car',
    version: 1,
    minutes: 20,
    summary: q('Trời chỉ khoảng 25 °C, ngồi chờ trong ô tô đóng kín vài phút có sao không? Cùng khám phá sự truyền nhiệt trong xe.',
      'It is only ~25 °C outside—is waiting inside a closed car safe? Explore how heat flows inside a parked car.'),

    terms: [
      { vi: 'truyền nhiệt', en: 'heat transfer', note: q('nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn', 'heat always moves from warmer objects to cooler ones') },
      { vi: 'thân nhiệt (37 °C)', en: 'body temperature (37 °C)', note: q('nhiệt độ bình thường của cơ thể người khoảng 37 °C', 'normal human body temperature is around 37 °C') },
      { vi: 'đèn khẩn cấp', en: 'hazard lights', note: q('nút hình tam giác đỏ làm bốn đèn góc xe nháy liên tục', 'red triangle button that flashes all four corner lights') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học 1 biết 10', verified: '2026-12-21',
        title: q('Khoa học 4: Sự truyền nhiệt (Hoc10)', 'Grade 4 Science: Heat transfer (Hoc10, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Y3DPmpnh56s' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-21',
        title: q('Khoa học 4: Nhiệt độ và sự truyền nhiệt (OLM)', 'Grade 4 Science: Temperature and heat transfer (OLM, Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=Sgg9ZlFxH8A' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vì sao ô tô nóng lên rất nhanh ngoài nắng (tiếng Anh)', 'Why parked cars heat up fast in the sun for kids'),
        url: search('why do parked cars get so hot science for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Nhiệt truyền từ nóng sang lạnh (tiếng Anh)', 'Heat flows from hot to cold for kids'),
        url: search('heat transfer hot to cold science for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Trời nắng nhẹ khoảng 25 °C. Bố đỗ xe ngoài sân và định bảo con ngồi trong xe đóng kín chờ một lát.',
          'It is a mild 25 °C sunny day. Dad parks outside and asks if you want to wait inside the closed car.'),
        figure: { svg: figHook, alt: q('Ô tô đỗ ngoài trời nắng 25 °C, hỏi nhiệt độ trong xe sau 20 phút.', 'A closed car parked in 25 °C sun, asking how hot it gets after 20 minutes.') },
        prompt: q('Sau 20 phút, không khí trong ô tô đóng kín sẽ thế nào?', 'After 20 minutes, what happens to the air inside the closed car?'),
        options: [
          { text: q('Nóng lên nhanh, vượt quá 37 °C và gây nguy hiểm', 'Heats up fast past 37 °C and becomes unsafe') },
          { text: q('Vẫn giữ nguyên khoảng 25 °C như ở ngoài trời', 'Stays right around 25 °C just like outside air') },
          { text: q('Mát hơn ngoài trời vì xe có mái che nắng trực tiếp', 'Feels cooler because the roof blocks direct sun') }
        ],
        answer: 0,
        reveal: q('Nắng chiếu qua kính làm ghế và không khí trong xe nóng lên rất nhanh ngay ở những phút đầu. Dù ngoài trời chỉ khoảng 25 °C, sau 20 phút trong xe có thể vượt 37 °C.',
          'Sunlight through glass heats the seats and cabin air rapidly in the first minutes. Even at ~25 °C outside, cabin air can pass 37 °C in 20 minutes.')
      },

      explore: {
        intro: q('Con bấm các mốc **thời gian** và nút **Đóng kín / Hé kính** để xem nhiệt độ trong xe và chiều mũi tên truyền nhiệt.',
          'Tap the **time** buttons and **Closed / Cracked** to watch cabin temperature and heat-flow arrows.'),
        widget: 's4-hot-car/sun-car',
        tasks: [
          { id: 'reach-20', auto: true, text: q('Bấm mốc 20 phút. Xem nhiệt độ so với vạch 37 °C và chiều mũi tên.', 'Tap 20 min. Watch the temperature past 37 °C and the arrow.') },
          { id: 'try-cracked', auto: true, text: q('Đổi sang “Hé kính một chút” ở mốc 20 hoặc 30 phút rồi so số đo.', 'Switch to “Windows cracked” at 20 or 30 min and compare.') },
          { id: 'reach-30', auto: true, text: q('Bấm mốc 30 phút để xem trong xe nóng lên tới khoảng bao nhiêu.', 'Tap 30 min to see how hot the cabin gets.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Vì sao trời ngoài chưa nóng lắm mà ngồi trong ô tô đóng kín lại rất nguy hiểm?',
            'Why is waiting in a closed car dangerous even when outside air feels mild?') },
          { type: 'chain', title: q('Vì sao trong xe nóng nhanh và nguy hiểm?', 'Why does a car heat fast and turn dangerous?'), items: [
            { svg: picTrapHeat, alt: q('Nắng chiếu qua kính làm không khí trong xe nóng lên và bị giữ kín.', 'Sunlight enters through glass and warm air stays trapped inside.'),
              text: q('Nắng chiếu qua kính làm xe nóng nhanh nhất ở những phút đầu.', 'Sunlight heats the car fastest during the first few minutes.') },
            { svg: picFlow37, alt: q('Dưới 37 °C nhiệt truyền từ người ra không khí; trên 37 °C nhiệt truyền từ không khí vào người.', 'Below 37 °C heat leaves the body; above 37 °C heat enters the body.'),
              text: q('Trên **37 °C**, nhiệt truyền **vào người**, cơ thể không mát được.', 'Above **37 °C**, heat flows **into** your body.') },
            { svg: picCrack, alt: q('Sau 30 phút dưới trời 25 °C: đóng kín khoảng 44 °C, hé kính vẫn khoảng 43 °C.', 'After 30 min at 25 °C: closed is ~44 °C, cracked is still ~43 °C.'),
              text: q('So hai cột: đóng kín và hé kính chênh nhau mấy độ?', 'Compare the bars: how many degrees apart are they?') },
            { svg: picRules, alt: q('Quy tắc xuống xe cùng người lớn, không trốn trong xe, và bấm còi, đèn đỏ nếu bị kẹt.', 'Rules: exit with adults, never hide in cars, honk and use hazard lights if trapped.'),
              text: q('Xuống xe cùng người lớn; bị kẹt hãy bấm còi, bật đèn đỏ.', 'Exit with adults; if trapped, honk and press hazard.') }
          ] },
          { type: 'check', question: { id: 's4hc-c1', type: 'mcq', kind: 'explain',
            prompt: q('Không khí trong xe đã lên 41 °C, còn thân nhiệt của con khoảng 37 °C. Nhiệt truyền theo chiều nào?',
              'Air inside the car reaches 41 °C while your body is around 37 °C. Which way does heat flow?'),
            options: [
              { text: q('Từ không khí nóng trong xe truyền vào cơ thể con', 'From the hot cabin air into your body'), correct: true,
                feedback: q('Đúng rồi! Nhiệt luôn truyền từ vật nóng hơn (41 °C) sang vật lạnh hơn (37 °C).', 'Right! Heat always flows from warmer (41 °C) to cooler (37 °C).') },
              { text: q('Từ cơ thể con truyền ra ngoài không khí trong xe', 'From your body out into the cabin air'),
                feedback: q('Ngược chiều rồi! 41 °C nóng hơn 37 °C nên nhiệt không thoát ra ngoài được.', 'Backwards! 41 °C is hotter than 37 °C, so heat cannot leave your body.') },
              { text: q('Không truyền nữa vì cả hai đều là nhiệt độ ấm', 'Heat stops moving because both are warm'),
                feedback: q('Chỉ cần hai vật chênh nhiệt độ là nhiệt vẫn truyền từ chỗ nóng hơn sang chỗ lạnh hơn.', 'Whenever temperatures differ, heat still flows from warmer to cooler.') }
            ],
            explain: q('Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn: khi xe trên 37 °C, nhiệt truyền vào người.', 'Heat flows from warmer to cooler: above 37 °C, heat enters your body.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nóng thì ra mồ hôi là mát lại.”** Không đủ đâu! Khi xe kín nóng trên 37 °C, nhiệt liên tục truyền vào làm cơ thể trẻ nhỏ quá nóng rất nhanh.',
            '**“Sweating will cool me down.”** Not enough! Above 37 °C in a closed car, incoming heat overwhelms a young body very quickly.') },
          { type: 'callout', kind: 'warning', text: q('Cửa ô tô có thể tự khoá; không chui vào xe hay cốp xe khi không có người lớn.',
            'Car doors can lock by themselves; never climb into a car or trunk without an adult.') }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Hai thẻ so chiều truyền nhiệt dưới và trên 37 °C; khung dưới ghi các quy tắc an toàn ô tô.', 'Two cards comparing heat flow below and above 37 °C; bottom box lists hot car safety rules.'),
          caption: q('Nhớ mốc 37 °C và các quy tắc an toàn ô tô.', 'Remember the 37 °C mark and hot car safety rules.') },
        keyPoints: [
          { svg: picTrapHeat, alt: q('Nắng qua kính làm xe kín nóng nhanh ở những phút đầu.', 'Sun through glass heats a closed car fast at first.'),
            text: q('Xe kín nóng nhanh ngay phút đầu.', 'Closed cars heat fast right away.') },
          { svg: picFlow37, alt: q('Khi không khí trên 37 °C, nhiệt truyền vào người.', 'Above 37 °C, heat flows into the body.'),
            text: q('Trên 37 °C, nhiệt truyền vào người.', 'Above 37 °C, heat flows in.') },
          { svg: picCrack, alt: q('So nhiệt độ trong xe đóng kín và hé kính sau 30 phút ngoài nắng.', 'Compare closed vs cracked car temperature after 30 minutes in the sun.'),
            text: q('Xe đỗ nắng vẫn nóng lên nhanh.', 'Sunny parked cars heat up fast.') },
          { svg: picRules, alt: q('Quy tắc an toàn khi dừng xe và cách phát tín hiệu nếu bị kẹt.', 'Safety rules when stopping and how to signal if trapped.'),
            text: q('Không ở lại trong xe đã tắt máy.', 'Never stay in a parked car.') }
        ],
        links: [
          { lesson: 's3-heat', note: q('Ở lớp 3 con đã học nhiệt truyền từ vật nóng sang vật lạnh và kim loại dẫn nhiệt tốt; bài này vận dụng vào ô tô đỗ nắng.', 'Grade 3 introduced heat flow from hot to cold and metal conduction; this lesson applies it to parked cars.') },
          { lesson: 'b8-skin-temperature', note: q('Lên lớp 8 con sẽ tìm hiểu sâu hơn cách da điều hoà thân nhiệt của cơ thể.', 'In grade 8 you will learn how skin regulates body temperature.') }
        ]
      },

      practice: {
        questions: [
          { id: 's4hc-p1', type: 'mcq', kind: 'what-if',
            prompt: q('Sáng mùa xuân trời mát khoảng 24 °C, nắng trong. Nếu đỗ ô tô đóng kín 30 phút ngoài sân thì bên trong xe thế nào?',
              'On a clear spring morning at ~24 °C, a car sits closed in the sun for 30 minutes. What happens inside?'),
            options: [
              { text: q('Vẫn mát như ngoài trời vì hôm nay chưa phải mùa hè', 'It stays as cool as outside since it is not summer'),
                feedback: q('Không đâu! Nghiên cứu của McLaren và cộng sự, Pediatrics 2005 cho thấy ngay cả trời khoảng 22 đến 25 °C, trong xe đỗ nắng vẫn nóng lên hơn 40 °C.', 'Not true! Measurements by McLaren et al., Pediatrics 2005 show even at 22–25 °C outside, sunny cabins climb past 40 °C.') },
              { text: q('Nóng lên rất nhiều, vượt xa 37 °C và không an toàn', 'It gets very hot, well past 37 °C and unsafe'), correct: true,
                feedback: q('Đúng rồi! Theo McLaren và cộng sự, Pediatrics 2005, xe đóng kín tích nhiệt rất nhanh ngay cả trong ngày trời ngoài khá mát.', 'Yes! Per McLaren et al., Pediatrics 2005, closed cars trap heat fast even on mild sunny days.') },
              { text: q('Chỉ ấm nhẹ lên khoảng 26 °C rồi dừng lại không tăng', 'It warms slightly to 26 °C and then stops rising'),
                feedback: q('Nắng vẫn tiếp tục chiếu qua kính nên nhiệt độ tăng thêm khoảng 20 °C chứ không dừng ở 26 °C (McLaren và cộng sự, Pediatrics 2005).', 'Sunlight keeps pouring through glass, raising cabin heat by ~20 °C (McLaren et al., Pediatrics 2005).') }
            ],
            explain: q('Theo McLaren và cộng sự, Pediatrics 2005, ngay cả ngày trời mát ngoài sân, ô tô đóng kín dưới nắng vẫn nóng lên rất nhanh và vượt 37 °C.', 'Per McLaren et al., Pediatrics 2005, even on mild days a closed car in the sun heats rapidly past 37 °C.') },

          { id: 's4hc-p2', type: 'order', kind: 'explain',
            prompt: q('Nếu chẳng may bị kẹt một mình trên ô tô đã tắt máy, con xếp các bước cầu cứu theo thứ tự hợp lí.',
              'If ever trapped alone in a parked car, put these steps to call for help in a sensible order.'),
            items: [
              { text: q('Giữ bình tĩnh, tiến lên khu vực ghế lái phía trước', 'Stay calm and move up to the front driver seat') },
              { text: q('Nhấn giữ còi vô lăng và bấm nút tam giác đỏ bật đèn khẩn cấp', 'Hold the centre horn and press the red hazard button') },
              { text: q('Đứng sát cửa kính trước, vẫy tay và gõ kính thu hút người đi ngang', 'Stand by the front window, wave and knock to alert passers-by') },
              { text: q('Chờ người lớn bên ngoài mở cửa đưa con ra chỗ thoáng mát', 'Wait for an adult outside to open the door and help you out') }
            ],
            wrongFeedback: q('Bình tĩnh lên ghế lái trước, bấm còi cùng đèn khẩn cấp, rồi vẫy tay gõ kính và chờ người lớn bên ngoài mở cửa.', 'Stay calm and reach the front first, use the horn and hazards, then wave and knock until an adult opens the door.'),
            explain: q('Còi xe và đèn khẩn cấp vẫn hoạt động khi tắt máy, giúp thu hút người bên ngoài tới mở cửa nhanh nhất.', 'The horn and hazard lights still work with the engine off, alerting people outside to open the door fast.') },

          { id: 's4hc-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Chú Hùng hạ kính xe xuống một khe nhỏ 3 cm rồi nói: “Hé kính vậy là gió vào, trong xe sẽ mát.” Chú Hùng nhầm ở đâu?',
              'Uncle Hung cracks the window 3 cm and says: “That gap lets breeze in, so the car stays cool.” What is wrong?'),
            options: [
              { text: q('Hé kính làm xe nóng lên gấp đôi so với đóng kín cửa', 'Cracking a window makes the car heat twice as fast'),
                feedback: q('Không nóng gấp đôi, mà nóng gần như y hệt đóng kín — chỉ thấp hơn khoảng 1 đến 2 °C.', 'Not twice as fast—it heats almost the exact same, barely 1–2 °C less.') },
              { text: q('Hé kính một chút gần như không làm giảm nhiệt độ trong xe', 'Cracking a window barely slows the heating inside the car'), correct: true,
                feedback: q('Chính xác! Đo thực tế cho thấy khe kính nhỏ không thoát kịp hơi nóng, xe vẫn vượt 37 °C rất nhanh.', 'Right! Measurements show a small gap cannot vent heat fast enough; the cabin still passes 37 °C.') },
              { text: q('Hé kính chỉ giúp mát vào buổi trưa còn buổi sáng thì không', 'Cracking works only at noon and not in the morning'),
                feedback: q('Dù sáng hay trưa, hé kính một chút đều không đủ giữ xe mát an toàn.', 'Morning or noon, a small window gap never keeps a parked car safely cool.') }
            ],
            explain: q('Hé kính chỉ làm giảm rất ít nhiệt độ, không bao giờ là cách an toàn để ngồi chờ trong xe.', 'Cracking windows barely lowers cabin temperature and is never safe for waiting.') },

          { id: 's4hc-p4', type: 'classify', kind: 'real-world',
            prompt: q('Xếp từng hành động quanh ô tô vào nhóm An toàn hoặc Nguy hiểm.', 'Sort each action around a car into Safe or Dangerous.'),
            buckets: [
              { id: 'safe', label: q('An toàn', 'Safe') },
              { id: 'risk', label: q('Nguy hiểm', 'Dangerous') }
            ],
            items: [
              { text: q('Luôn xuống xe cùng bố mẹ dù chỉ dừng vài phút', 'Always step out with parents even for a short stop'), bucket: 'safe', feedback: q('Xuống cùng người lớn là cách an toàn nhất.', 'Exiting together with adults is the safest habit.') },
              { text: q('Nhắc bố mẹ nhìn lại hàng ghế sau trước khi khoá xe', 'Remind parents to check the back seat before locking'), bucket: 'safe', feedback: q('Thói quen nhìn ghế sau giúp không ai bị bỏ quên.', 'Checking the back seat prevents anyone being left behind.') },
              { text: q('Đứng chờ bố mẹ ở chỗ râm mát bên ngoài xe', 'Wait with an adult in a shaded spot outside the car'), bucket: 'safe', feedback: q('Ngoài trời thoáng gió an toàn hơn trong xe đóng kín.', 'Open shaded air is far safer than a closed cabin.') },
              { text: q('Chơi trốn tìm rồi chui vào cốp ô tô đóng nắp lại', 'Hide inside a car trunk during hide-and-seek'), bucket: 'risk', feedback: q('Cốp xe đóng kín rất nhanh nóng và khó mở từ bên trong.', 'A closed trunk heats rapidly and is hard to open from inside.') },
              { text: q('Ngồi yên trong xe kín chờ khi thấy bố mẹ đi chưa về', 'Sit quietly inside a locked car waiting for adults'), bucket: 'risk', feedback: q('Không ngồi yên chịu nóng; nếu bị kẹt cần bấm còi, đèn đỏ gọi giúp ngay.', 'Never wait quietly if trapped; honk, flash hazards and call for help.') },
              { text: q('Tự mở cửa xe đỗ ngoài sân vào ngồi chơi một mình', 'Climb alone into a parked car in the yard to play'), bucket: 'risk', feedback: q('Ô tô không phải chỗ chơi vì cửa có thể tự khoá và xe nóng rất nhanh.', 'Cars are not play spaces; doors can lock and cabins heat fast.') }
            ],
            explain: q('Ô tô không phải chỗ chơi hay chỗ ngồi chờ một mình; luôn xuống xe cùng người lớn.', 'Cars are never for playing or waiting alone; always exit with adults.') },

          { id: 's4hc-p5', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao trẻ em ngồi trong ô tô nóng lại dễ gặp nguy hiểm nhanh hơn người lớn?',
              'Why are children in a hot car in danger much sooner than adults?'),
            options: [
              { text: q('Thân nhiệt trẻ em tăng nhanh gấp 3 đến 5 lần người lớn', 'A child’s body heats 3 to 5 times faster than an adult’s'), correct: true,
                feedback: q('Đúng rồi! Theo NHTSA, thân nhiệt trẻ nhỏ tăng nhanh gấp 3 đến 5 lần người lớn nên rất dễ sốc nhiệt.', 'Yes! According to NHTSA, a child’s body heats 3 to 5 times faster than an adult’s.') },
              { text: q('Trẻ em có thân nhiệt bình thường cao hơn người lớn nhiều', 'Children have a much higher normal body temperature'),
                feedback: q('Thân nhiệt bình thường của trẻ vẫn khoảng 37 °C như người lớn, nhưng tăng lên nhanh hơn nhiều.', 'Normal body temperature is still ~37 °C, but children heat up much faster.') },
              { text: q('Ghế sau của ô tô luôn nóng gấp đôi ghế trước của người lớn', 'The back seat is always twice as hot as the front seat'),
                feedback: q('Cả khoang xe kín đều nóng lên nhanh; điểm khác lớn là cơ thể trẻ nóng nhanh hơn người lớn.', 'The whole cabin heats fast; the key difference is how quickly a child’s body warms.') }
            ],
            explain: q('Thân nhiệt trẻ em tăng nhanh gấp 3 đến 5 lần người lớn, nên vài phút trong xe nóng cũng rất nguy hiểm.', 'A child’s body temperature rises 3 to 5 times faster than an adult’s, making even minutes unsafe.') }
        ]
      },

      apply: {
        intro: q('Áp dụng kiến thức truyền nhiệt để xử lí an toàn bốn tình huống quanh ô tô nhé.',
          'Apply heat transfer to handle four real situations around parked cars safely.'),
        questions: [
          { id: 's4hc-a1', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Sơ đồ nối bài Nóng, lạnh và nhiệt lớp 3 với khoá dây an toàn kim loại trong ô tô đỗ nắng.', 'Diagram linking Grade 3 Heat with a hot metal seatbelt buckle in a sunny car.') },
            prompt: q('Nối bài Nhiệt lớp 3: mở cửa ô tô đỗ nắng, chạm vào khoá dây an toàn kim loại thấy bỏng rát hơn vải ghế. Vì sao?',
              'Link to Grade 3 Heat: entering a sunny car, the metal buckle feels much hotter than the cloth seat. Why?'),
            options: [
              { text: q('Kim loại dẫn nhiệt tốt nên truyền nhiệt rất nhanh vào tay con', 'Metal conducts heat well, sending heat fast into your hand'), correct: true,
                feedback: q('Chính xác! Kim loại dẫn nhiệt tốt hơn vải nên truyền nhiệt sang tay con nhanh hơn nhiều.', 'Spot on! Metal conducts heat far faster than cloth, heating your skin quickly.') },
              { text: q('Khoá kim loại nằm gần cửa kính hơn nên nhận nhiều nắng hơn hẳn ghế vải', 'The metal buckle sits nearer the window, so it gets more sun'),
                feedback: q('Dù cùng nằm trong một khoang xe nóng như nhau, kim loại vẫn làm tay thấy rát hơn vì dẫn nhiệt sang tay nhanh hơn vải.', 'Even at the same cabin temperature, metal feels hotter because it transfers heat into your hand faster than cloth.') },
              { text: q('Vải ghế mềm và xốp nên không bị nóng lên khi ô tô đỗ ngoài trời nắng', 'The soft cloth seat never warms up in a car parked in the sun'),
                feedback: q('Ghế vải vẫn nóng lên trong xe đỗ nắng, nhưng vải dẫn nhiệt kém hơn kim loại nên truyền nhiệt sang tay chậm hơn.', 'Cloth seats do heat up in a sunny car, yet cloth conducts heat slower than metal so it warms your hand less fast.') }
            ],
            explain: q('Kim loại dẫn nhiệt tốt nên truyền nhiệt nhanh vào tay; hãy để xe thoáng gió trước khi cài khoá.', 'Metal conducts heat fast into your hand; air out the car before touching metal buckles.') },

          { id: 's4hc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử xe mới đỗ nắng 10 phút, nhiệt kế trong xe báo 36 °C (sát mốc 37 °C) và vẫn đang tăng. Con chọn cách nào?',
              'Suppose a car has been in the sun 10 minutes, the cabin reads 36 °C (near 37 °C) and keeps rising. What do you choose?'),
            options: [
              { text: q('Ngồi lại thêm chút vì 36 °C vẫn nhỏ hơn 37 °C một độ', 'Stay a bit longer because 36 °C is still one degree under 37 °C'),
                feedback: q('Không nên! 36 °C đã rất sát 37 °C và xe vẫn đang nóng lên nhanh từng phút.', 'Unsafe! 36 °C is right next to 37 °C and climbing fast every minute.') },
              { text: q('Xuống xe ngay cùng người lớn để an toàn', 'Exit right away with an adult to stay safe'), correct: true,
                feedback: q('Rất đúng! Khi hai số đã sát mốc nguy hiểm và nhiệt vẫn tăng, luôn chọn phía an toàn là xuống ngay.', 'Wise! When numbers are right near the danger mark and rising, always pick the safe side.') },
              { text: q('Hé cửa kính xuống một khe nhỏ rồi tiếp tục ngồi chờ trong xe', 'Crack the window slightly and keep waiting inside the car'),
                feedback: q('Hé kính gần như không cản được xe vượt 37 °C chỉ sau vài phút nữa.', 'Cracking the window will not stop the car crossing 37 °C in minutes.') }
            ],
            explain: q('Khi nhiệt độ đã sát mốc 37 °C và vẫn đang tăng, chọn phía an toàn là xuống xe ngay.', 'Near 37 °C and still rising, the safe choice is to get out immediately.') },

          { id: 's4hc-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Bố định ghé tiệm thuốc và hỏi con có muốn ngồi chờ trong xe “một lát” không, nhưng chưa rõ mấy phút và xe đỗ gần nắng. Con nên làm gì?',
              'Dad stops at a pharmacy and asks if you want to wait in the car “a moment,” without saying how long or if shade lasts. What should you do?'),
            options: [
              { text: q('Xuống xe đi cùng bố luôn vì chưa rõ chờ mấy phút', 'Go with Dad anyway since wait time is unclear'), correct: true,
                feedback: q('Chuẩn rồi! Chưa đủ thông tin chắc chắn và hàng chờ có thể kéo dài, nên xuống xe cùng bố là an toàn nhất.', 'Great! Without clear timing—and lines can take longer—exiting with Dad is always safest.') },
              { text: q('Ngồi chờ trong xe vì “một lát” chắc chỉ khoảng hai phút thôi', 'Wait inside because “a moment” is surely just two minutes'),
                feedback: q('“Một lát” dễ kéo dài thành 10 đến 15 phút khi đông khách, đủ làm xe nóng nguy hiểm.', '“A moment” easily stretches to 10–15 minutes in a queue, long enough to overheat.') },
              { text: q('Đoán xem bóng râm có che hết chiếc xe không rồi mới quyết định', 'Guess whether the shade covers the whole car before deciding'),
                feedback: q('Ngay cả xe đỗ râm vẫn có thể nóng lên và bóng nắng dịch chuyển; luôn xuống cùng người lớn.', 'Even shaded cars heat up and shade moves; always exit with the adult.') }
            ],
            explain: q('Không bao giờ đánh cược khi thiếu thông tin về thời gian dừng xe; luôn xuống cùng người lớn.', 'Never gamble when stop length is uncertain; always exit with the adult.') },

          { id: 's4hc-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Đi qua bãi đỗ xe ngoài nắng cùng chị, con thấy một em nhỏ ngồi một mình trong ô tô đóng kín. Việc cần làm ngay là gì?',
              'Walking past a sunny parking lot with your sister, you see a young child alone in a closed car. What must you do first?'),
            options: [
              { text: q('Đứng chờ xem bố mẹ em bé có quay lại sau 10 phút không', 'Wait around 10 minutes to see if the parents come back'),
                feedback: q('Chờ 10 phút là quá lâu với trẻ nhỏ trong xe đóng kín ngoài nắng!', 'Waiting 10 minutes is far too long for a child in a closed sunny car!') },
              { text: q('Báo người lớn gần nhất và gọi 112, 114 hoặc 115', 'Alert a nearby adult and call 112, 114, or 115'), correct: true,
                feedback: q('Đúng rồi! Báo người lớn ngay và gọi 112 (số chung miễn phí), 114 hoặc 115 để hỗ trợ kịp thời.', 'Right! Alert adults nearby and call 112 (free national line), 114, or 115 at once.') },
              { text: q('Gõ nhẹ vào kính rồi bỏ đi để không làm phiền chủ chiếc xe', 'Tap gently on the glass and walk away to avoid bothering anyone'),
                feedback: q('Không bỏ đi! Em nhỏ trong xe đóng kín có thể đang gặp nguy hiểm rất nhanh.', 'Never walk away! A child alone in a closed car can be in danger quickly.') }
            ],
            explain: q('Thấy trẻ nhỏ một mình trong ô tô đóng kín, báo ngay người lớn gần nhất và gọi 112, 114 hoặc 115.', 'If you spot a child alone in a closed car, alert nearby adults and call 112, 114, or 115.') }
        ],
        mission: q('**Thực hành cùng bố mẹ (khi xe đang đỗ an toàn, tắt máy, mở cửa):**\n1. Nhờ bố mẹ chỉ cho con vị trí **còi giữa vô lăng** và **nút tam giác đỏ** (đèn khẩn cấp) trên xe gia đình.\n2. Tập bấm thử một lần để biết lực nhấn cần thiết.\n3. Cùng đặt quy ước cả nhà: trước khi khoá xe luôn nhìn lại hàng ghế sau.',
          '**Practice with a parent (car safely parked, engine off, doors open):**\n1. Ask a parent to show you the **centre horn** and **red triangle hazard button**.\n2. Press each once so you know how firm to push.\n3. Set a family habit: always check the back seat before locking.')
      },

      review: {
        cards: [
          { id: 's4hc-r1', front: q('Vì sao khi không khí trong xe trên 37 °C thì cơ thể rất nguy hiểm?', 'Why is cabin air above 37 °C dangerous for the body?'),
            back: q('Vì thân nhiệt người khoảng 37 °C; không khí nóng hơn 37 °C sẽ truyền nhiệt ngược vào người, cơ thể không tự làm mát được.', 'Body temperature is ~37 °C; hotter air transfers heat into the body so it cannot cool down.') },
          { id: 's4hc-r2', front: q('Trời ngoài mát khoảng 25 °C thì ngồi trong xe kín có an toàn không?', 'Is waiting in a closed car safe when it is ~25 °C outside?'),
            back: q('Không. Nắng qua kính làm trong xe nóng lên rất nhanh ngay ở những phút đầu và dễ vượt 37 °C.', 'No. Sunlight through glass heats the cabin rapidly in the first minutes, easily past 37 °C.') },
          { id: 's4hc-r3', front: q('Hé kính xe một chút có làm xe mát hơn đáng kể không?', 'Does cracking a car window keep it much cooler?'),
            back: q('Không. Đo thực tế cho thấy hé kính gần như không làm giảm nhiệt độ trong xe đỗ nắng.', 'No. Real tests show cracking windows barely lowers the heat inside a sunny car.') },
          { id: 's4hc-r4', front: q('Nếu bị kẹt trên ô tô, con làm những bước nào để gọi người giúp?', 'If trapped in a car, what steps do you take to get help?'),
            back: q('Giữ bình tĩnh, lên ghế lái bấm còi liên tục, bấm nút tam giác đỏ bật đèn khẩn cấp, vẫy tay và gõ kính.', 'Stay calm, go to the front, honk the horn, press the red hazard button, wave and knock on glass.') },
          { id: 's4hc-r5', front: q('Thấy em nhỏ một mình trong ô tô đóng kín, con báo số khẩn cấp nào?', 'Which emergency numbers help if a child is alone in a closed car?'),
            back: q('Báo người lớn gần nhất ngay và gọi 112 (tổng đài chung miễn phí), 114 (cứu nạn) hoặc 115 (cấp cứu).', 'Alert the nearest adult and call 112 (free national line), 114 (rescue), or 115 (medical).') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
