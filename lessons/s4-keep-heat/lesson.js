/* CHỜ ĐỐI CHIẾU SGK — s4-keep-heat: Giữ nóng, giữ lạnh: chăn có làm ấm không? (Khoa học 4, Chương trình GDPT 2018).
 * Biên soạn mới 100% văn bản, câu hỏi và hình SVG.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#b45309', GREEN = '#15803d', SLATE = '#64748b';

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 22, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.84));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

  /* Hook: Teddy bear under a thick blanket in a 20 °C room (no thermometer answer shown) */
  var picHook = card(
    '<g class="obj-bed"><rect x="44" y="106" width="312" height="44" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3.5"/></g>' +
    '<g class="obj-bear">' +
      '<circle cx="116" cy="70" r="10" fill="#b45309"/><circle cx="152" cy="70" r="10" fill="#b45309"/>' +
      '<circle cx="134" cy="86" r="22" fill="#d97706" stroke="#78350f" stroke-width="3"/>' +
      '<circle cx="126" cy="82" r="3" fill="#1e293b"/><circle cx="142" cy="82" r="3" fill="#1e293b"/>' +
      '<ellipse cx="134" cy="92" rx="7" ry="5" fill="#fef3c7"/>' +
    '</g>' +
    '<g class="obj-blanket"><rect x="148" y="84" width="186" height="58" rx="14" fill="#fca5a5" stroke="#b91c1c" stroke-width="3.5"/></g>' +
    T(200, 184, 'Phòng 20 °C · Gấu bông đắp chăn', 'Room 20 °C · Teddy under blanket', { size: 22, weight: 800, fill: INK }), 242
  );

  /* Why Chain 1: Heat flows from hotter to cooler until equal */
  var picFlow1 = card(
    '<g class="obj-hot"><rect x="44" y="42" width="104" height="84" rx="12" fill="#fecaca" stroke="#dc2626" stroke-width="3.5"/></g>' +
    T(96, 92, '70 °C', '70 °C', { size: 26, weight: 800, fill: RED }) +
    arrow(160, 84, 240, 84, RED, 5) +
    '<g class="obj-cold"><rect x="252" y="42" width="104" height="84" rx="12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3.5"/></g>' +
    T(304, 92, '20 °C', '20 °C', { size: 26, weight: 800, fill: BLUE }) +
    T(200, 168, 'Nhiệt truyền từ nóng sang lạnh', 'Heat moves from hot to cold', { size: 22, weight: 800, fill: RED }), 228
  );
  var picFlow2 = card(
    '<g class="obj-eq1"><rect x="64" y="42" width="104" height="84" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="3.5"/></g>' +
    T(116, 92, '45 °C', '45 °C', { size: 26, weight: 800, fill: AMBER }) +
    T(200, 92, '=', '=', { size: 32, weight: 800, fill: INK }) +
    '<g class="obj-eq2"><rect x="232" y="42" width="104" height="84" rx="12" fill="#fef3c7" stroke="#b45309" stroke-width="3.5"/></g>' +
    T(284, 92, '45 °C', '45 °C', { size: 26, weight: 800, fill: AMBER }) +
    T(200, 168, 'Hai nơi bằng nhau thì ngừng', 'Stops when both match', { size: 22, weight: 800, fill: AMBER }), 228
  );

  /* Why Chain 2: Good conductors vs poor conductors */
  var picMat1 = card(
    '<g class="obj-metal"><rect x="60" y="44" width="280" height="58" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="3.5"/></g>' +
    arrow(90, 73, 310, 73, RED, 5) +
    T(200, 146, 'Đồng, nhôm, sắt: dẫn nhiệt tốt', 'Copper, aluminium, iron: fast', { size: 22, weight: 800, fill: RED }), 206
  );
  var picMat2 = card(
    '<g class="obj-insul"><rect x="60" y="44" width="280" height="58" rx="10" fill="#fde68a" stroke="#b45309" stroke-width="3.5"/></g>' +
    arrow(96, 73, 152, 73, AMBER, 5) +
    T(200, 146, 'Gỗ, nhựa, len, xốp: dẫn kém', 'Wood, plastic, wool, foam: slow', { size: 22, weight: 800, fill: GREEN }), 206
  );

  /* Why Chain 3: Insulators slow heat BOTH ways + trap body warmth */
  var picKeep1 = card(
    '<g class="obj-foam"><rect x="44" y="34" width="132" height="94" rx="14" fill="#fff" stroke="#1d4ed8" stroke-width="4"/></g>' +
    '<g class="obj-drink1"><rect x="74" y="54" width="72" height="58" rx="6" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/></g>' +
    '<g class="obj-foam2"><rect x="224" y="34" width="132" height="94" rx="14" fill="#fff" stroke="#1d4ed8" stroke-width="4"/></g>' +
    '<g class="obj-drink2"><rect x="254" y="54" width="72" height="58" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/></g>' +
    T(200, 168, 'Dẫn kém giữ nóng và giữ lạnh', 'Insulators keep hot and cold', { size: 22, weight: 800, fill: BLUE }), 228
  );
  var picKeep2 = card(
    '<g class="obj-bed"><rect x="60" y="112" width="280" height="26" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/></g>' +
    '<g class="obj-kid"><circle cx="104" cy="92" r="20" fill="#fed7aa" stroke="#78350f" stroke-width="3"/>' +
      '<path d="M85,86 Q104,62 123,86" fill="#1e293b"/><circle cx="98" cy="94" r="2.5" fill="#1e293b"/><circle cx="111" cy="94" r="2.5" fill="#1e293b"/></g>' +
    '<g class="obj-blanket"><rect x="126" y="70" width="204" height="48" rx="16" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/></g>' +
    arrow(180, 66, 180, 42, RED, 3) + arrow(270, 66, 270, 42, RED, 3) +
    T(200, 168, 'Chăn làm nhiệt thoát ra chậm', 'A blanket slows heat leaving', { size: 22, weight: 800, fill: INK }), 212
  );

  /* Practice connect: Cooking pot with metal base and plastic handles (neutral, no answer text) */
  var picPot = card(
    '<g class="obj-handle-l"><rect x="52" y="70" width="46" height="18" rx="8" fill="#1e293b"/></g>' +
    '<g class="obj-handle-r"><rect x="302" y="70" width="46" height="18" rx="8" fill="#1e293b"/></g>' +
    '<g class="obj-pot"><rect x="96" y="54" width="208" height="90" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="4"/></g>' +
    '<g class="obj-lid"><path d="M90,54 L310,54" stroke="#334155" stroke-width="6" stroke-linecap="round"/></g>' +
    T(200, 184, 'Nồi nhôm có quai bọc nhựa', 'Metal pot with plastic handles', { size: 22, weight: 800, fill: INK }), 242
  );

  /* Apply figure: Picnic foam box + layered clothes / fluffed bird */
  var picPicnic = card(
    '<g class="obj-box"><rect x="58" y="46" width="128" height="90" rx="10" fill="#ffffff" stroke="#1d4ed8" stroke-width="4"/>' +
    '<rect x="52" y="34" width="140" height="20" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3.5"/></g>' +
    T(122, 96, 'Xốp dày', 'Thick foam', { size: 20, enSize: 18, weight: 800, fill: BLUE }) +
    '<g class="obj-bird">' +
      '<ellipse cx="294" cy="96" rx="34" ry="26" fill="#fde68a" stroke="#92400e" stroke-width="3.5"/>' +
      '<circle cx="318" cy="74" r="14" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>' +
      '<circle cx="323" cy="71" r="2.5" fill="#1e293b"/>' +
      '<path d="M332,74 L344,78 L332,82 Z" fill="#ea580c"/>' +
    '</g>' +
    T(200, 178, 'Hộp xốp và chim xù lông', 'Foam box and fluffed-up bird', { size: 22, weight: 800, fill: INK }), 236
  );

  /* Summary map: 4 cards, viewBox 400 × 820 */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 820" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="820" rx="16" fill="#f8fafc"/>';
    s += '<rect x="14" y="16" width="372" height="184" rx="14" fill="#fff" stroke="' + RED + '" stroke-width="3"/>';
    s += '<rect x="58" y="36" width="84" height="54" rx="8" fill="#fecaca" stroke="' + RED + '" stroke-width="3"/>' +
      arrow(156, 63, 244, 63, RED, 5) +
      '<rect x="258" y="36" width="84" height="54" rx="8" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(200, 134, 'Nhiệt truyền từ nóng sang lạnh', 'Heat moves hot to cold', { size: 22, weight: 800, fill: RED });

    s += '<rect x="14" y="216" width="372" height="184" rx="14" fill="#fff" stroke="' + AMBER + '" stroke-width="3"/>';
    s += '<rect x="54" y="242" width="124" height="46" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="222" y="242" width="124" height="46" rx="8" fill="#fde68a" stroke="' + AMBER + '" stroke-width="3"/>';
    s += T(200, 334, 'Kim loại dẫn tốt; gỗ, xốp dẫn kém', 'Metal fast; wood, foam slow', { size: 22, weight: 800, fill: AMBER });

    s += '<rect x="14" y="416" width="372" height="184" rx="14" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<rect x="86" y="438" width="90" height="54" rx="10" fill="#fb923c" stroke="#1d4ed8" stroke-width="4"/>' +
      '<rect x="224" y="438" width="90" height="54" rx="10" fill="#38bdf8" stroke="#1d4ed8" stroke-width="4"/>';
    s += T(200, 534, 'Dẫn kém giữ nóng và giữ lạnh', 'Insulators keep hot and cold', { size: 22, weight: 800, fill: BLUE });

    s += '<rect x="14" y="616" width="372" height="184" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="3"/>';
    s += '<rect x="116" y="638" width="168" height="50" rx="12" fill="#fca5a5" stroke="#b91c1c" stroke-width="3"/>';
    s += T(200, 734, 'Chăn giữ nhiệt, không tự nóng', 'Blankets keep heat, make none', { size: 22, weight: 800, fill: GREEN });
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 's4-keep-heat',
    version: 1,
    minutes: 20,
    summary: q('Vật dẫn nhiệt kém làm nhiệt đi qua chậm lại, nên vừa giữ nóng vừa giữ lạnh được.', 'Poor heat conductors slow heat transfer, keeping hot things hot and cold things cold.'),

    terms: [
      { vi: 'vật dẫn nhiệt tốt', en: 'good heat conductor', note: q('cho nhiệt truyền qua nhanh, như đồng, nhôm, sắt', 'lets heat pass quickly, like copper, aluminium, iron') },
      { vi: 'vật dẫn nhiệt kém', en: 'poor heat conductor', note: q('làm nhiệt truyền qua chậm, như gỗ, nhựa, len, xốp, không khí đứng yên', 'slows heat down, like wood, plastic, wool, foam, still air') },
      { vi: 'giữ nhiệt', en: 'keep temperature', note: q('bọc vật dẫn nhiệt kém để đồ nóng lâu nguội, đồ lạnh lâu tan', 'wrap with insulators so hot stays hot and cold stays cold') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Vật dẫn nhiệt tốt và vật dẫn nhiệt kém Khoa học 4', 'Heat conductors and insulators Grade 4 (Vietnamese)'),
        url: search('Khoa học 4 vật dẫn nhiệt tốt vật dẫn nhiệt kém') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Vì sao chăn giữ ấm cơ thể lớp 4', 'Why blankets keep us warm (Vietnamese)'),
        url: search('Khoa học 4 giữ nhiệt ứng dụng vật dẫn nhiệt') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vật dẫn nhiệt và cách nhiệt cho học sinh (tiếng Anh)', 'Thermal conductors and insulators for kids (English)'),
        url: search('heat conductors and insulators kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Trong phòng 20 °C, con đắp một chiếc chăn bông rất dày cho con gấu bông suốt một giờ.', 'In a 20 °C room, you put a thick blanket over a teddy bear for one hour.'),
        figure: { svg: picHook, alt: q('Con gấu bông nằm dưới chăn bông dày trong phòng 20 độ C.', 'A teddy bear under a thick blanket in a 20 degree room.') },
        prompt: q('Sau một giờ, con gấu bông dưới chăn sẽ có nhiệt độ thế nào?', 'After one hour, what is the teddy bear’s temperature under the blanket?'),
        options: [
          { text: q('Ấm lên cao hơn nhiệt độ phòng', 'Warmer than the room air') },
          { text: q('Vẫn bằng nhiệt độ của phòng', 'Still at room temperature') },
          { text: q('Lạnh xuống dưới nhiệt độ phòng', 'Cooler than the room air') }
        ],
        answer: 1,
        reveal: q('Gấu bông vẫn ở 20 °C như phòng. Chăn không tự làm ra nhiệt mà chỉ cản hơi ấm thoát ra khi bên dưới có vật ấm. Hôm nay con sẽ thử bọc cốc nước nóng và nước lạnh.', 'The teddy bear stays at 20 °C like the room. Blankets make no heat; they only slow warmth leaving when something warm is inside. Today you will wrap hot and cold cups.')
      },

      explore: {
        intro: q('Con chọn vật bọc cho hai cốc rồi bấm **Thêm 10 phút** với cả nước nóng và nước lạnh, sau đó sang thẻ **Đoán trước**.', 'Pick wraps for both cups and press **Add 10 min** for hot and cold water, then try **Predict first**.'),
        widget: 's4-keep-heat/wrap',
        tasks: [
          { id: 'keep-cold', auto: true, text: q('Chuyển sang Nước lạnh 5 °C, bấm Thêm 10 phút rồi chọn vật bọc giữ nước lạnh lâu nhất.', 'Switch to Cold water 5 °C, press Add 10 min, then pick the wrap that keeps it cold longest.') },
          { id: 'predict-snowman', auto: true, text: q('Sang mục Đoán trước: đoán áo len làm người tuyết tan nhanh hơn, như cũ hay chậm hơn rồi bấm Xem kết quả.', 'In Predict first: predict whether a wool coat makes a snowman melt faster, the same, or slower, then view result.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Lớp 3 con đã biết nhiệt đi từ nóng sang lạnh và kim loại nóng nhanh hơn nhựa.', 'In Grade 3, you saw heat move from hot to cold and metal warm faster than plastic.') },
          { type: 'chain', title: q('Nhiệt truyền tới khi bằng nhau', 'Heat flows until equal'), items: [
            { svg: picFlow1, alt: q('Mũi tên đỏ chỉ chiều truyền nhiệt từ ô 70 độ C sang ô 20 độ C.', 'Red arrow showing heat flowing from 70 degrees to 20 degrees.'),
              text: q('Nhiệt luôn truyền từ nơi nóng hơn sang nơi lạnh hơn.', 'Heat always moves from a hotter place to a colder place.') },
            { svg: picFlow2, alt: q('Hai ô cùng đạt 45 độ C có dấu bằng ở giữa.', 'Two boxes both at 45 degrees with an equals sign between them.'),
              text: q('Khi hai nơi nóng bằng nhau thì quá trình truyền nhiệt dừng lại.', 'When both reach the same temperature, heat transfer stops.') }
          ] },
          { type: 'check', question: { id: 'c-direction', type: 'mcq',
            prompt: q('Bát canh 55 °C đặt trên bàn trong phòng 24 °C. Nhiệt truyền theo chiều nào?', 'A 55 °C bowl of soup sits on a table in a 24 °C room. Which way does heat move?'),
            options: [
              { text: q('Từ phòng vào bát canh', 'From room into the soup'), feedback: q('Con so 55 °C với 24 °C xem bên nào nóng hơn, rồi nhìn lại mũi tên trong hình trên.', 'Compare 55 °C and 24 °C to see which is hotter, then look back at the arrow above.') },
              { text: q('Từ bát canh ra phòng', 'From the soup to the room'), correct: true, feedback: q('Đúng rồi! Bát canh nóng hơn phòng nên nhiệt truyền từ canh ra không khí xung quanh.', 'Right! The soup is hotter than the room, so heat moves out into the air.') },
              { text: q('Không truyền đi đâu cả', 'Moves in neither direction'), feedback: q('Hai nơi đang chênh nhau nhiệt độ nên nhiệt sẽ truyền đi tới khi hai nơi bằng nhau.', 'Their temperatures differ, so heat moves until both match.') }
            ],
            explain: q('55 °C cao hơn 24 °C nên nhiệt truyền từ bát canh ra không khí phòng cho đến khi canh nguội bằng phòng.', '55 °C is higher than 24 °C, so heat moves from the soup into the room air.') } },
          { type: 'chain', title: q('Vật dẫn nhiệt tốt và kém', 'Good and poor conductors'), items: [
            { svg: picMat1, alt: q('Thanh kim loại có mũi tên đỏ dài cho thấy nhiệt truyền nhanh.', 'Metal bar with a long red arrow showing fast heat flow.'),
              text: q('Đồng, nhôm, sắt dẫn nhiệt tốt, cho nhiệt truyền qua nhanh.', 'Copper, aluminium and iron conduct heat quickly.') },
            { svg: picMat2, alt: q('Thanh gỗ len xốp có mũi tên ngắn cho thấy nhiệt truyền chậm.', 'Wood and wool bar with a short arrow showing slow heat flow.'),
              text: q('Gỗ, nhựa, len, bông, xốp và không khí đứng yên dẫn nhiệt kém.', 'Wood, plastic, wool, foam and still air conduct heat poorly.') }
          ] },
          { type: 'check', question: { id: 'c-pot-bottom', type: 'mcq',
            prompt: q('Đáy nồi nấu canh cần truyền nhiệt từ bếp vào thức ăn thật nhanh. Vật liệu nào phù hợp nhất?', 'A pot base needs to pass heat to food quickly. Which material fits best?'),
            options: [
              { text: q('Gỗ khô', 'Dry wood'), feedback: q('Gỗ dẫn nhiệt kém và dễ cháy trên bếp. Con chọn vật liệu cho nhiệt đi qua nhanh.', 'Wood conducts heat poorly and can burn. Pick a material that lets heat pass fast.') },
              { text: q('Nhựa cứng', 'Hard plastic'), feedback: q('Nhựa dẫn nhiệt kém và dễ chảy khi nóng. Con nhớ lại nhóm vật dẫn nhiệt tốt.', 'Plastic conducts poorly and melts when hot. Recall which group conducts heat well.') },
              { text: q('Nhôm', 'Aluminium'), correct: true, feedback: q('Chuẩn rồi! Nhôm là kim loại dẫn nhiệt tốt nên làm nóng thức ăn nhanh.', 'Right! Aluminium is a metal that conducts heat well, heating food fast.') }
            ],
            explain: q('Nhôm dẫn nhiệt tốt nên thường dùng làm đáy nồi để truyền nhiệt nhanh vào thức ăn.', 'Aluminium conducts heat well, so it is used for pot bases to heat food quickly.') } },
          { type: 'chain', title: q('Giữ nóng và giữ lạnh', 'Keeping hot and cold'), items: [
            { svg: picKeep1, alt: q('Hai hộp xốp dày bọc một cốc cam nóng và một cốc xanh lạnh.', 'Two thick foam boxes holding one hot orange cup and one cold blue cup.'),
              text: q('Vật dẫn nhiệt kém làm nhiệt truyền chậm, giữ nóng và giữ lạnh.', 'Insulators slow heat, keeping hot things hot and cold things cold.') },
            { svg: picKeep2, alt: q('Bạn nhỏ nằm đắp chăn, hai mũi tên ngắn chỉ nhiệt thoát ra ít.', 'A child under a blanket, two short arrows showing little heat leaving.'),
              text: q('Chăn, áo len không tự sinh nhiệt mà giữ lại nhiệt của cơ thể.', 'Blankets and wool coats trap body heat instead of making heat.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Vật dẫn nhiệt kém ngăn nhiệt 100%.”** Không hẳn. Nhiệt vẫn truyền qua nhưng rất chậm, nên cốc nước nóng vẫn nguội dần về nhiệt độ phòng.', '**“Insulators block all heat.”** Not completely. Heat still passes very slowly, so hot water still cools to room temperature.') },
          { type: 'callout', kind: 'model', text: q('Con số trong trò chơi chỉ minh hoạ cho dễ thấy sự nhanh chậm; ngoài đời tốc độ nguội còn tuỳ độ dày vật bọc và gió.', 'Game numbers only illustrate faster vs slower; real cooling also depends on thickness and wind.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ 4 thẻ: nhiệt truyền từ nóng sang lạnh; kim loại dẫn tốt, gỗ xốp dẫn kém; vật dẫn kém giữ nóng và giữ lạnh; chăn giữ nhiệt cơ thể.', 'Map of 4 cards: heat moves hot to cold; metal fast, wood foam slow; insulators keep hot and cold; blankets trap body heat.'),
          caption: q('Bốn ý chính về giữ nóng và giữ lạnh.', 'Four key ideas on keeping hot and cold.') },
        keyPoints: [
          { svg: picFlow1, alt: q('Nhiệt từ 70 độ sang 20 độ.', 'Heat from 70 to 20 degrees.'), text: q('Nhiệt truyền từ nóng sang lạnh.', 'Heat moves from hot to cold.') },
          { svg: picMat1, alt: q('Kim loại dẫn nhiệt tốt.', 'Metal conducts well.'), text: q('Kim loại dẫn tốt; xốp dẫn kém.', 'Metals conduct fast; foam slowly.') },
          { svg: picKeep1, alt: q('Hộp xốp giữ nóng và lạnh.', 'Foam keeps hot and cold.'), text: q('Dẫn kém giữ nóng và giữ lạnh.', 'Insulators keep hot and cold.') },
          { svg: picKeep2, alt: q('Chăn giữ nhiệt cơ thể.', 'Blankets trap body heat.'), text: q('Chăn giữ nhiệt, không tự sinh nhiệt.', 'Blankets trap heat, make none.') }
        ],
        links: [
          { lesson: 's3-heat', note: q('Nối tiếp bài Nhiệt lớp 3: từ việc đo nhiệt độ, hôm nay con biết chọn vật liệu giữ nóng và giữ lạnh.', 'Building on Grade 3 Heat: today you choose materials to keep things hot or cold.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-pot-handle', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Nhiệt lớp 3: vì sao quai nồi kim loại thường được bọc thêm nhựa hoặc gỗ?', 'Linking Grade 3 Heat: why are metal pot handles often covered with plastic or wood?'),
            figure: { svg: picPot, alt: q('Chiếc nồi nhôm màu xám có hai quai bọc nhựa đen ở hai bên.', 'A grey metal pot with two black plastic-covered handles.') },
            options: [
              { text: q('Nhựa dẫn nhiệt kém nên đỡ bỏng tay', 'Plastic conducts heat poorly'), correct: true, feedback: q('Đúng rồi! Nhựa và gỗ dẫn nhiệt kém nên truyền rất ít nhiệt sang tay người cầm.', 'Right! Plastic and wood conduct heat poorly, keeping hands safer.') },
              { text: q('Nhựa lúc nào cũng lạnh hơn kim loại', 'Plastic is always colder than metal'), feedback: q('Để cùng một chỗ thì nhựa và kim loại bằng nhiệt độ nhau. Con nghĩ xem nhiệt đi qua nhựa nhanh hay chậm.', 'Left in one place, plastic and metal have the same temperature. Does heat pass through plastic fast or slowly?') },
              { text: q('Nhựa chặn hết nhiệt, không bao giờ nóng', 'Plastic blocks all heat and never warms'), feedback: q('Đun lâu thì quai nhựa vẫn ấm dần. Vậy nhựa chặn hết nhiệt hay chỉ làm nhiệt đi chậm?', 'After long cooking, plastic handles still warm up. So does plastic block heat or only slow it?') }
            ],
            explain: q('Nhựa và gỗ dẫn nhiệt kém nên làm chậm nhiệt truyền từ thân nồi sang tay.', 'Plastic and wood conduct heat poorly, slowing heat from the pot to your hand.') },

          { id: 'p-flask', type: 'mcq', kind: 'find-error',
            prompt: q('Mẹ rót trà nóng vào bình giữ nhiệt. Bin nói: “Đến sáng mai trà vẫn nóng y như lúc rót.” Bin nhầm ở đâu?', 'Mum pours hot tea into a flask. Bin says: “Tomorrow morning it will be just as hot.” What is Bin’s mistake?'),
            options: [
              { text: q('Bình giữ nhiệt tự làm trà nóng thêm', 'A flask makes the tea even hotter'), feedback: q('Bình không có bếp hay điện. Con nghĩ xem nhiệt của trà có còn thoát ra không.', 'A flask has no heater. Think whether any heat still leaves the tea.') },
              { text: q('Bình chỉ làm nhiệt thoát ra chậm hơn', 'A flask only slows heat leaving'), correct: true, feedback: q('Bắt lỗi chuẩn rồi! Nhiệt vẫn thoát ra từng chút nên sau một đêm trà nguội bớt.', 'Spot on! Heat still leaves bit by bit, so after a night the tea is cooler.') },
              { text: q('Bình giữ nhiệt chỉ giữ được đồ lạnh', 'A flask can only keep cold drinks'), feedback: q('Bình dùng được cho cả đồ nóng. Con nhớ lại hai cốc nóng và lạnh trong trò chơi.', 'A flask works for hot drinks too. Recall the hot and cold cups in the game.') }
            ],
            explain: q('Bình giữ nhiệt làm nhiệt truyền chậm chứ không chặn hẳn, nên trà vẫn nguội dần.', 'A flask slows heat but does not stop it, so the tea still cools little by little.') },

          { id: 'p-whatif-wrap', type: 'mcq', kind: 'what-if',
            prompt: q('Cốc trà thảo mộc đang nóng đựng trong cốc xốp. Nếu rót sang cốc nhôm mỏng để cùng phòng thì trà thế nào?', 'Hot herbal tea is in a foam cup. If poured into a thin aluminium cup in the same room, what happens?'),
            options: [
              { text: q('Nóng lâu hơn vì thành nhôm sáng bóng', 'Stays hot longer because metal shines'), feedback: q('Độ bóng không đổi được tính dẫn nhiệt của kim loại. Con so khả năng dẫn nhiệt của nhôm với xốp.', 'Shininess does not change metal conduction. Compare aluminium and foam.') },
              { text: q('Nguội y như cũ vì đặt cùng một phòng', 'Cools the same inside the same room'), feedback: q('Cùng phòng nhưng thành cốc đã đổi vật liệu. Vật liệu nào cho nhiệt thoát ra nhanh hơn?', 'The room is the same, yet the cup material changed. Which lets heat escape faster?') },
              { text: q('Nguội nhanh hơn vì nhôm dẫn nhiệt tốt', 'Cools faster as aluminium moves heat'), correct: true, feedback: q('Chính xác! Nhôm dẫn nhiệt tốt hơn xốp nhiều nên nhiệt từ trà thoát ra phòng nhanh hơn.', 'Right! Aluminium conducts heat far better than foam, so heat escapes faster.') }
            ],
            explain: q('Nhôm dẫn nhiệt tốt nên nhiệt từ trà truyền qua thành cốc ra phòng nhanh hơn so với cốc xốp.', 'Aluminium conducts heat well, so the tea loses heat to the room faster than in foam.') },

          { id: 'p-metal-wood', type: 'mcq', kind: 'explain',
            prompt: q('Ghế sắt và ghế gỗ đặt cạnh nhau trong bóng râm cả sáng. Chạm tay thấy ghế sắt lạnh hơn ghế gỗ. Vì sao?', 'An iron bench and wooden bench sit together in the shade all morning. Iron feels colder to touch. Why?'),
            options: [
              { text: q('Ghế sắt lúc nào cũng thấp nhiệt độ hơn', 'Iron bench is always much colder'), feedback: q('Cả hai ghế ở cùng một nơi suốt buổi sáng nên nhiệt độ đều bằng nhiệt độ không khí xung quanh.', 'Both benches sat in the same shade all morning, so both match the air temperature.') },
              { text: q('Sắt lấy nhiệt từ tay con đi nhanh hơn', 'Iron pulls warmth from hand faster'), correct: true, feedback: q('Chuẩn rồi! Hai ghế bằng nhiệt độ nhau, nhưng sắt dẫn nhiệt tốt nên hút nhiệt từ tay ấm đi nhanh hơn.', 'Right! Both have the same temperature, but iron conducts heat away from your warm hand faster.') },
              { text: q('Ghế gỗ tự tạo ra hơi ấm nhiều hơn', 'Wooden bench makes its own heat'), feedback: q('Gỗ không tự sinh nhiệt. Con so tốc độ nhiệt rời khỏi bàn tay ấm khi chạm sắt và chạm gỗ.', 'Wood makes no heat. Compare how fast heat leaves your warm hand into iron vs wood.') }
            ],
            explain: q('Hai ghế cùng nhiệt độ không khí, nhưng sắt dẫn nhiệt tốt nên truyền nhiệt rời khỏi tay nhanh hơn gỗ.', 'Both benches match air temperature, yet iron pulls heat from your hand faster than wood.') }
        ]
      },

      apply: {
        intro: q('Đồ dùng trong nhà và cả con vật đều có cách giữ nhiệt. Con giải thích hai chuyện dưới đây.', 'Things at home and even animals have ways to keep heat in or out. Explain these two cases.'),
        figure: { svg: picPicnic,
          alt: q('Hộp xốp dày giữ lạnh đi dã ngoại và chú chim nhỏ đang xù lông.', 'A thick picnic foam box and a small fluffed-up bird.'),
          caption: q('Hộp xốp đi dã ngoại và chú chim ngày rét.', 'A picnic foam box and a bird on a cold day.') },
        questions: [
          { id: 'a-picnic-box', type: 'mcq', kind: 'real-world',
            prompt: q('Đi dã ngoại trời nắng, gia đình để chai nước mát trong hộp xốp dày đậy kín. Hộp xốp giúp gì?', 'On a sunny picnic, a family packs cold drinks in a closed thick foam box. How does the foam help?'),
            options: [
              { text: q('Tạo thêm hơi lạnh thổi vào chai nước', 'Makes extra cold air for the drinks'), feedback: q('Xốp không có điện hay máy làm lạnh nên không tự tạo hơi lạnh. Con nghĩ xem xốp cản thứ gì từ bên ngoài.', 'Foam has no cooler engine to make cold. Think what it slows down from outside.') },
              { text: q('Làm nhiệt nóng bên ngoài vào chậm hơn', 'Slows outside heat from coming in'), correct: true, feedback: q('Đúng rồi! Xốp dẫn nhiệt kém nên cản nhiệt từ không khí nắng nóng truyền vào chai nước mát.', 'Right! Foam conducts heat poorly, slowing warm outside air from heating the drinks.') },
              { text: q('Ngăn hết nhiệt nên nước lạnh mãi', 'Blocks all heat so drinks stay cold'), feedback: q('Để tới chiều thì nước trong hộp có còn lạnh như lúc đầu không? Con nghĩ lại nhé.', 'By late afternoon, would the drinks still be as cold as at the start? Think again.') }
            ],
            explain: q('Xốp dẫn nhiệt kém nên làm chậm nhiệt từ không khí nóng bên ngoài truyền vào trong hộp.', 'Foam conducts poorly, slowing outside heat from entering the box.') },

          { id: 'a-fluff-layers', type: 'mcq', kind: 'real-world',
            prompt: q('Trời rét, chim sẻ hay xù lông lên. Vì sao làm vậy chim thấy ấm hơn?', 'On cold days, sparrows fluff up their feathers. Why does this keep them warmer?'),
            options: [
              { text: q('Giữa lông có thêm không khí đứng yên', 'More still air sits between the feathers'), correct: true, feedback: q('Tuyệt vời! Không khí đứng yên dẫn nhiệt kém nên nhiệt của chim thoát ra chậm hơn.', 'Great! Still air conducts heat poorly, so the bird loses heat more slowly.') },
              { text: q('Lông chim tự sinh thêm nhiệt khi xù', 'Feathers make extra heat when fluffed'), feedback: q('Lông giống như chăn, không tự sinh nhiệt. Con nghĩ xem khoảng trống giữa các sợi lông có gì.', 'Feathers are like a blanket and make no heat. What fills the spaces between them?') },
              { text: q('Chim mọc thêm lông ngay lúc trời rét', 'The bird quickly grows more feathers'), feedback: q('Xù lông chỉ làm lông dựng lên, số lông vẫn thế. Vậy giữa các sợi lông có thêm thứ gì?', 'Fluffing only lifts the feathers; there are no new ones. So what is added between them?') }
            ],
            explain: q('Lông xù giữ một lớp không khí đứng yên. Mặc hai áo mỏng chồng nhau cũng ấm nhờ lớp không khí ở giữa.', 'Fluffed feathers hold a layer of still air. Two thin shirts work the same way, with air in between.') }
        ],
        mission: q('Ở nhà (chỉ dùng nước mát và đá viên, không dùng nước nóng): đặt hai cốc nước đá giống nhau trên bàn, bọc một cốc bằng khăn khô rồi quan sát sau 30 phút xem cốc nào còn nhiều đá hơn.', 'At home (ice and cool water only, no hot water): place two matching cups of ice on a table, wrap one in a dry towel, and check after 30 minutes which still has more ice.')
      },

      review: {
        cards: [
          { id: 'r-dir', front: q('Nhiệt luôn truyền theo chiều nào?', 'Which way does heat always move?'),
            back: q('Từ nơi nóng hơn sang nơi lạnh hơn, cho tới khi hai nơi có nhiệt độ bằng nhau.', 'From hotter to colder, until both reach the same temperature.'),
            figure: { svg: picFlow1, alt: q('Nhiệt truyền từ 70 độ sang 20 độ.', 'Heat moves from 70 to 20 degrees.') } },
          { id: 'r-cond', front: q('Kể tên vật dẫn nhiệt tốt và vật dẫn nhiệt kém.', 'Name good and poor heat conductors.'),
            back: q('Dẫn tốt: đồng, nhôm, sắt. Dẫn kém: gỗ, nhựa, len, bông, xốp, không khí đứng yên.', 'Good: copper, aluminium, iron. Poor: wood, plastic, wool, foam, still air.'),
            figure: { svg: picMat2, alt: q('Vật dẫn nhiệt kém.', 'Poor heat conductors.') } },
          { id: 'r-both', front: q('Vì sao hộp xốp vừa giữ nóng vừa giữ lạnh được?', 'Why can a foam box keep things hot or cold?'),
            back: q('Vì xốp dẫn nhiệt kém, làm nhiệt thoát ra chậm (khi giữ nóng) và nhiệt bên ngoài vào chậm (khi giữ lạnh).', 'Foam conducts heat poorly, slowing heat escaping hot items or entering cold items.') },
          { id: 'r-blanket', front: q('Chăn bông có tự sinh ra nhiệt không?', 'Does a blanket make its own heat?'),
            back: q('Không. Chăn chỉ giữ lại nhiệt do cơ thể sinh ra, làm nhiệt thoát ra phòng chậm hơn.', 'No. It only traps heat made by your body so it escapes more slowly.') },
          { id: 'r-iron-wood', front: q('Vì sao ghế sắt và ghế gỗ cùng trong bóng râm mà sờ sắt thấy lạnh hơn?', 'Why does an iron bench feel colder than a wooden one in the same shade?'),
            back: q('Hai ghế bằng nhiệt độ nhau, nhưng sắt dẫn nhiệt tốt nên lấy nhiệt từ bàn tay ấm nhanh hơn gỗ.', 'Both have the same temperature, but iron draws heat from your warm hand faster.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
