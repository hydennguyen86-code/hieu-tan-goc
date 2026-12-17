/* Đề ôn học kỳ 1 · Tự nhiên và Xã hội 3 (Kết nối tri thức với cuộc sống, Chủ đề 1–3, Bài 1–12, NXB Giáo dục Việt Nam, GDPT 2018).
 * Nguồn đối chiếu: lessons/s3-* (8 bài học HK1 TNXH 3) và khuôn mã js/semester-math7.js.
 * Bản quyền: Toàn bộ 20 câu hỏi song ngữ, 7 hình SVG và phần Ôn nhanh được biên soạn mới hoàn toàn cho Hiểu Tận Gốc,
 * không sao chép câu từ bài học hay đề tháng có sẵn.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, pVi, pEn, options, eVi, eEn, figure) {
    var item = { id: id, type: 'mcq', kind: kind, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) item.figure = figure;
    return item;
  }

  var svgFamily = '<svg viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="122" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<rect x="18" y="22" width="148" height="86" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>'
    + '<text x="92" y="54" text-anchor="middle" font-size="19" font-weight="700" fill="#1d4ed8">Bên bố</text>'
    + '<text x="92" y="88" text-anchor="middle" font-size="18" fill="#1e3a8a">Ông bà, bác, ...</text>'
    + '<rect x="194" y="22" width="148" height="86" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>'
    + '<text x="268" y="54" text-anchor="middle" font-size="19" font-weight="700" fill="#9d174d">Bên mẹ</text>'
    + '<text x="268" y="88" text-anchor="middle" font-size="18" fill="#831843">Ông bà, dì, ...</text>'
    + '</svg>';

  var svgFire = '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="112" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>'
    + '<circle cx="84" cy="60" r="34" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>'
    + '<path d="M84 36 C96 52 100 66 84 82 C68 66 72 52 84 36 Z" fill="#ef4444"/>'
    + '<rect x="148" y="30" width="180" height="60" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>'
    + '<text x="238" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="#b91c1c">Gọi: ???</text>'
    + '</svg>';

  var svgBucket = '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="112" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<polygon points="48,38 112,38 102,92 58,92" fill="#93c5fd" stroke="#2563eb" stroke-width="2.5"/>'
    + '<line x1="142" y1="64" x2="206" y2="64" stroke="#0f172a" stroke-width="3"/>'
    + '<polygon points="212,64 198,56 198,72" fill="#0f172a"/>'
    + '<polygon points="248,92 312,92 302,38 258,38" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>'
    + '<text x="80" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">Đọng nước</text>'
    + '<text x="280" y="28" text-anchor="middle" font-size="18" font-weight="700" fill="#15803d">Úp ngược</text>'
    + '</svg>';

  var svgCalendar = '<svg viewBox="0 0 360 125" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="117" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<rect x="108" y="16" width="144" height="94" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>'
    + '<rect x="108" y="16" width="144" height="32" rx="8" fill="#dc2626"/>'
    + '<text x="180" y="39" text-anchor="middle" font-size="19" font-weight="700" fill="#ffffff">Tháng 11</text>'
    + '<text x="180" y="92" text-anchor="middle" font-size="32" font-weight="700" fill="#0f172a">20</text>'
    + '</svg>';

  var svgWetFloor = '<svg viewBox="0 0 360 125" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="117" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>'
    + '<polygon points="104,22 152,102 56,102" fill="#fde047" stroke="#a16207" stroke-width="3"/>'
    + '<text x="104" y="88" text-anchor="middle" font-size="28" font-weight="700" fill="#854d0e">!</text>'
    + '<text x="246" y="56" text-anchor="middle" font-size="19" font-weight="700" fill="#854d0e">Sàn ướt</text>'
    + '<text x="246" y="88" text-anchor="middle" font-size="19" fill="#713f12">Dễ trơn trượt</text>'
    + '</svg>';

  var svgFarm = '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="112" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>'
    + '<rect x="24" y="24" width="144" height="72" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>'
    + '<text x="96" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#854d0e">Trồng lúa</text>'
    + '<rect x="192" y="24" width="144" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>'
    + '<text x="264" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#0369a1">Nuôi cá</text>'
    + '</svg>';

  var svgLandmark = '<svg viewBox="0 0 360 125" xmlns="http://www.w3.org/2000/svg">'
    + '<rect x="4" y="4" width="352" height="117" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>'
    + '<polygon points="180,22 256,56 104,56" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>'
    + '<rect x="122" y="56" width="116" height="40" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>'
    + '<rect x="166" y="68" width="28" height="28" fill="#9a3412"/>'
    + '<text x="180" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="#9a3412">Đình cổ, chùa cổ</text>'
    + '</svg>';

  var groups = [
    {
      title: { vi: 'Chủ đề 1 · Gia đình (Bài 1–4)', en: 'Theme 1 · Family (Lessons 1–4)' },
      recap: [
        { vi: 'Bên bố là **họ nội** (ông bà nội, cô, chú); bên mẹ là **họ ngoại** (ông bà ngoại, dì, cậu).', en: 'Dad\'s side is **paternal**; Mum\'s side is **maternal**.' },
        { vi: 'Gặp cháy: hô to báo người lớn, cúi thấp thoát ra ngoài rồi gọi **114**.', en: 'In a fire: shout for adults, stay low, get out, then call **114**.' },
        { vi: 'Đổ nước đọng, úp xô chậu, phân loại rác và rửa tay xà phòng.', en: 'Empty standing water, flip buckets, sort trash, wash hands.' }
      ],
      items: [
        {
          review: 's3-family-relatives',
          question: q('s3-g1-1', 'explain',
            'Em gái của bố được con gọi là gì và thuộc họ nào?',
            'What do you call your dad\'s younger sister, and which side is she on?',
            [
              o('Cô, thuộc họ nội', 'Aunt (co), paternal side', 'Đúng rồi! Người thân bên bố thuộc họ nội.', 'Correct! Dad\'s relatives belong to the paternal side.', true),
              o('Dì, thuộc họ ngoại', 'Aunt (di), maternal side', 'Dì là em gái của mẹ, bên họ ngoại.', 'That is Mum\'s younger sister on the maternal side.'),
              o('Cô, thuộc họ ngoại', 'Aunt (co), maternal side', 'Em gái của bố là họ nội, không phải họ ngoại.', 'Dad\'s sister is paternal, not maternal.'),
              o('Bác, thuộc họ ngoại', 'Uncle/aunt, maternal side', 'Em gái của bố gọi là cô và thuộc họ nội.', 'Dad\'s younger sister is paternal.')
            ],
            'Người thân bên bố thuộc họ nội; em gái của bố gọi là cô.',
            'Dad\'s side is the paternal family; his younger sister is called co.',
            { svg: svgFamily, alt: { vi: 'Sơ đồ hai nhánh gia đình gồm bên bố và bên mẹ.', en: 'Diagram showing two family branches: dad side and mum side.' } })
        },
        {
          review: 's3-family-relatives',
          question: q('s3-g1-2', 'explain',
            'Anh trai của mẹ thuộc bên họ nào của con?',
            'Which side of the family is your mum\'s brother on?',
            [
              o('Họ nội', 'Paternal side', 'Họ nội là bên bố. Người thân bên mẹ là họ ngoại.', 'Paternal is Dad\'s side. Mum\'s side is maternal.'),
              o('Họ ngoại', 'Maternal side', 'Chính xác! Anh trai của mẹ (cậu/bác) thuộc họ ngoại.', 'Correct! Mum\'s brother is on the maternal side.', true),
              o('Không phải họ hàng', 'Not a relative', 'Anh trai của mẹ là người thân ruột thịt bên họ ngoại.', 'Mum\'s brother is a close maternal relative.'),
              o('Cả họ nội và họ ngoại', 'Both sides', 'Chỉ bên bố mới là họ nội; bên mẹ là họ ngoại.', 'Mum\'s brother belongs to the maternal side.')
            ],
            'Mọi người thân bên mẹ (ông bà ngoại, cậu, dì...) đều thuộc họ ngoại.',
            'All relatives on Mum\'s side belong to the maternal family.')
        },
        {
          review: 's3-family-relatives',
          question: q('s3-g1-3', 'real-world',
            'Đến ngày kỉ niệm cưới của bố mẹ, việc nào vừa sức để con thể hiện tình cảm?',
            'On your parents\' wedding anniversary, what is a good way for you to show care?',
            [
              o('Làm thiệp chúc và phụ dọn bàn ăn', 'Make a card and help set the table', 'Rất ngoan! Việc nhỏ vừa sức làm bố mẹ rất vui.', 'Great! Thoughtful small tasks make parents happy.', true),
              o('Tự bật bếp ga nấu món cầu kì một mình', 'Turn on the gas stove alone to cook', 'Bếp ga dễ gây bỏng và cháy nổ, con chưa tự dùng.', 'Gas stoves can burn or cause fires; avoid using them alone.'),
              o('Không cần quan tâm vì đó là việc người lớn', 'Ignore it as an adult matter', 'Gửi lời chúc giúp gia đình thêm gắn kết yêu thương.', 'Wishing them well brings the family closer.'),
              o('Đòi mua thật nhiều đồ chơi đắt tiền', 'Ask for expensive toys', 'Ngày kỉ niệm là dịp con quan tâm, chúc mừng bố mẹ.', 'An anniversary is for celebrating and thanking parents.')
            ],
            'Con có thể viết thiệp, chúc mừng và phụ việc nhà vừa sức để bố mẹ vui.',
            'Making a card and helping with simple chores shows love safely.')
        },
        {
          review: 's3-fire-safety',
          question: q('s3-g1-4', 'explain',
            'Khi phát hiện cháy và đã ra nơi an toàn, con gọi số điện thoại nào?',
            'After escaping a fire safely, which emergency number do you call?',
            [
              o('113', '113', '113 là số cảnh sát. Báo cháy gọi số 114.', '113 is police. Fire rescue is 114.'),
              o('114', '114', 'Đúng rồi! 114 là số điện thoại cứu hoả.', 'Correct! 114 is the fire department number.', true),
              o('115', '115', '115 là số cấp cứu y tế. Báo cháy gọi 114.', '115 is medical ambulance. Fire is 114.'),
              o('111', '111', '111 là tổng đài bảo vệ trẻ em. Báo cháy gọi 114.', '111 is child helpline. Fire rescue is 114.')
            ],
            'Số điện thoại khẩn cấp báo cháy ở Việt Nam là 114.',
            'Vietnam\'s emergency fire number is 114.',
            { svg: svgFire, alt: { vi: 'Biểu tượng ngọn lửa và bảng hỏi số điện thoại báo cháy.', en: 'Fire icon next to a box asking for the emergency number.' } })
        },
        {
          review: 's3-fire-safety',
          question: q('s3-g1-5', 'find-error',
            'Thấy khói cháy trong nhà, Minh sợ quá chạy vào tủ quần áo trốn. Minh sai vì sao?',
            'Seeing smoke at home, Minh hides inside a wardrobe. Why is this wrong?',
            [
              o('Khói độc làm ngạt và khó được cứu kịp', 'Smoke suffocates and rescuers cannot find him', 'Đúng rồi! Phải hô to, cúi thấp thoát ra ngoài ngay.', 'Correct! Shout, stay low, and get outside right away.', true),
              o('Trong tủ quần áo rất tối nên khó nhìn', 'The wardrobe is dark inside', 'Nguy hiểm lớn nhất là ngạt khói độc và bị mắc kẹt.', 'The real danger is toxic smoke and getting trapped.'),
              o('Sợ làm bẩn quần áo mới của gia đình', 'It might dirty clean clothes', 'Tính mạng quan trọng nhất; tuyệt đối không trốn trong tủ.', 'Safety comes first; never hide in a fire.'),
              o('Minh làm đúng để tránh lửa bén vào người', 'Minh is right to avoid flames', 'Trốn trong tủ không thoát được khói độc và rất nguy hiểm.', 'Hiding traps you in toxic smoke and heat.')
            ],
            'Không trốn trong tủ hay gầm giường khi cháy; hãy cúi sát sàn thoát ra ngoài.',
            'Never hide in closets during a fire; stay low and escape outside.')
        },
        {
          review: 's3-home-hygiene',
          question: q('s3-g1-6', 'explain',
            'Vì sao cần đổ hết nước đọng và úp ngược xô chậu ngoài sân nhà?',
            'Why empty standing water and turn buckets upside down in the yard?',
            [
              o('Để không cho muỗi đẻ trứng, sinh lăng quăng', 'Stop mosquitoes laying eggs and breeding larvae', 'Chính xác! Không có nước đọng thì muỗi không sinh sôi được.', 'Correct! No standing water means no mosquito larvae.', true),
              o('Để xô chậu nhanh khô rồi đem cất vào tủ', 'Just to dry buckets quickly', 'Mục đích chính là diệt nơi sinh sản của muỗi gây bệnh.', 'The main goal is stopping disease-carrying mosquitoes.'),
              o('Để thu hút ruồi và chuột tới sân nhà', 'To attract flies and mice', 'Giữ sân sạch, khô ráo giúp xua đuổi ruồi, muỗi, chuột.', 'A clean dry yard keeps pests away.'),
              o('Vì nước mưa làm thủng đáy xô nhựa', 'Because rainwater melts plastic buckets', 'Nước đọng là ổ đẻ của muỗi vằn, không làm thủng xô.', 'Standing water breeds mosquitoes; it does not melt buckets.')
            ],
            'Đổ nước đọng và úp ngược xô chậu giúp ngăn muỗi đẻ trứng, phòng bệnh.',
            'Emptying water and flipping buckets stops mosquito breeding.',
            { svg: svgBucket, alt: { vi: 'Xô đọng nước có mũi tên chuyển sang xô úp ngược khô ráo.', en: 'Water-filled bucket with arrow to an upside-down dry bucket.' } })
        },
        {
          review: 's3-home-hygiene',
          question: q('s3-g1-7', 'real-world',
            'Sau khi phụ bố mẹ dọn bếp, con phân loại vỏ rau thừa và chai nhựa sạch thế nào?',
            'After helping clean the kitchen, how do you sort vegetable peels and clean plastic bottles?',
            [
              o('Trộn chung cả hai vào một túi bỏ ra sân', 'Mix both in one bag in the yard', 'Không bỏ rác bừa ra sân và nên phân loại riêng.', 'Do not litter; sort waste properly.'),
              o('Vỏ rau vào rác hữu cơ, chai vào rác tái chế', 'Peels in organic bin, bottle in recycling', 'Chuẩn xác! Phân loại giúp tái chế nhựa và giảm ô nhiễm.', 'Correct! Sorting helps recycling and reduces waste.', true),
              o('Chai nhựa vào rác hữu cơ, vỏ rau đem đốt', 'Bottle in organic bin, burn the peels', 'Nhựa không phân huỷ hữu cơ; vỏ rau mới là rác hữu cơ.', 'Plastic is recyclable; peels are organic waste.'),
              o('Vứt thẳng cả hai xuống cống thoát nước', 'Throw both down the drain', 'Bỏ rác xuống cống gây tắc nghẽn và ô nhiễm môi trường.', 'Dumping trash in drains causes clogs and pollution.')
            ],
            'Vỏ rau là rác hữu cơ dễ phân huỷ; chai nhựa sạch là rác tái chế.',
            'Vegetable peels are organic waste; clean plastic bottles are recyclable.')
        }
      ]
    },
    {
      title: { vi: 'Chủ đề 2 · Trường học (Bài 5–8)', en: 'Theme 2 · School (Lessons 5–8)' },
      recap: [
        { vi: 'Tìm hiểu truyền thống trường qua phòng truyền thống, thầy cô; nhớ ngày lễ 20/11, khai giảng.', en: 'Learn school traditions from teachers and the history room; remember 20 Nov.' },
        { vi: 'Ở trường: đi chậm, bám tay vịn cầu thang, tránh sàn ướt; thấy hỏng báo thầy cô.', en: 'At school: walk slowly on stairs, avoid wet floors, report broken things.' },
        { vi: 'Hoạt động cộng đồng: sẻ chia đồ dùng tốt, chăm cây xanh và đi cùng người lớn tin cậy.', en: 'Community actions: share good items, care for trees, go with trusted adults.' }
      ],
      items: [
        {
          review: 's3-school-tradition',
          question: q('s3-g2-1', 'explain',
            'Muốn tìm hiểu lịch sử và thành tích của trường mình, con nên làm gì?',
            'How can you learn about your school\'s history and achievements?',
            [
              o('Xem phòng truyền thống và hỏi thầy cô', 'Visit the tradition room and ask teachers', 'Đúng rồi! Phòng truyền thống lưu giữ ảnh, bằng khen và lịch sử trường.', 'Correct! The history room and teachers have reliable records.', true),
              o('Tự đoán năm thành lập theo ý thích', 'Guess the founding year', 'Thông tin lịch sử cần tìm hiểu chính xác, không tự đoán.', 'History facts must be checked, not guessed.'),
              o('Chỉ cần xem thời khoá biểu hằng tuần', 'Only read the weekly timetable', 'Thời khoá biểu chỉ ghi tiết học, không ghi truyền thống trường.', 'Timetables list classes, not school history.'),
              o('Hỏi một người lạ ngoài cổng trường', 'Ask a stranger outside the gate', 'Không nói chuyện với người lạ; hãy hỏi thầy cô trong trường.', 'Avoid strangers; ask your teachers instead.')
            ],
            'Con có thể thăm phòng truyền thống, đọc bảng tin và hỏi thầy cô.',
            'Visit the school tradition room and ask your teachers.')
        },
        {
          review: 's3-school-tradition',
          question: q('s3-g2-2', 'explain',
            'Tờ lịch ngày 20 tháng 11 nhắc đến ngày lễ truyền thống nào ở trường con?',
            'Which school celebration is on November 20?',
            [
              o('Ngày Khai giảng năm học mới', 'Opening Day of the school year', 'Ngày Khai giảng là ngày 5 tháng 9.', 'Opening Day is September 5.'),
              o('Ngày Nhà giáo Việt Nam', 'Vietnamese Teachers\' Day', 'Chính xác! Ngày 20/11 tri ân các thầy cô giáo.', 'Correct! November 20 honours teachers in Vietnam.', true),
              o('Ngày Quốc tế Thiếu nhi', 'International Children\'s Day', 'Ngày Quốc tế Thiếu nhi là ngày 1 tháng 6.', 'Children\'s Day is June 1.'),
              o('Ngày Tết Trung thu', 'Mid-Autumn Festival', 'Tết Trung thu vào rằm tháng Tám âm lịch.', 'Mid-Autumn is on the 15th of the 8th lunar month.')
            ],
            'Ngày 20 tháng 11 hằng năm là Ngày Nhà giáo Việt Nam.',
            'November 20 is Vietnamese Teachers\' Day.',
            { svg: svgCalendar, alt: { vi: 'Tờ lịch đỏ trắng ghi ngày 20 tháng 11.', en: 'Calendar page showing November 20.' } })
        },
        {
          review: 's3-school-safety',
          question: q('s3-g2-3', 'real-world',
            'Thấy biển báo sàn hành lang vừa lau còn ướt, con đi thế nào cho an toàn?',
            'You see a wet-floor sign in the school hallway. How should you walk?',
            [
              o('Chạy thật nhanh qua để khỏi ướt giày', 'Run fast across so shoes stay dry', 'Chạy trên sàn ướt rất dễ trượt ngã.', 'Running on wet floors causes slips and falls.'),
              o('Đi chậm, tránh chỗ ướt, không xô đẩy', 'Walk slowly, avoid wet spots, do not push', 'Đúng rồi! Đi chậm cẩn thận giúp tránh trượt ngã.', 'Correct! Walking carefully prevents falls.', true),
              o('Nhảy lò cò một chân qua vũng nước', 'Hop on one foot over the puddle', 'Nhảy một chân trên sàn trơn dễ té đập đầu.', 'Hopping on wet tiles is very risky.'),
              o('Rủ bạn đuổi bắt ngay trên hành lang', 'Play tag right in the hallway', 'Không đuổi bắt trên hành lang, nhất là khi sàn ướt.', 'Never play tag on a slippery hallway.')
            ],
            'Khi gặp sàn ướt, con đi chậm, tránh vùng trơn và không chạy đùa.',
            'Walk slowly around wet spots and never run or push.',
            { svg: svgWetFloor, alt: { vi: 'Biển báo tam giác vàng chấm than ghi Sàn ướt, dễ trơn trượt.', en: 'Yellow warning triangle sign for wet slippery floor.' } })
        },
        {
          review: 's3-school-safety',
          question: q('s3-g2-4', 'find-error',
            'An trượt trên tay vịn cầu thang từ tầng hai xuống sân cho nhanh. An sai vì sao?',
            'An slides down the stair handrail from the second floor. Why is this unsafe?',
            [
              o('Dễ mất thăng bằng, ngã từ trên cao', 'Easy to lose balance and fall from height', 'Chính xác! Cầu thang phải đi chậm từng bậc và bám tay vịn.', 'Correct! Always walk slowly on stairs holding the handrail.', true),
              o('Làm bẩn tay vịn cầu thang của lớp', 'It only makes the rail dusty', 'Nguy hiểm lớn nhất là ngã từ tầng hai gây chấn thương nặng.', 'The main danger is a serious fall from height.'),
              o('Sẽ xuống sân quá sớm trước giờ chơi', 'Arriving at the yard too early', 'An toàn là quan trọng nhất, không bao giờ trượt lan can.', 'Safety matters most; never slide on railings.'),
              o('An làm đúng để tránh chen chúc cầu thang', 'An is right to avoid crowds', 'Trượt lan can rất nguy hiểm; con cần xếp hàng đi từng bậc.', 'Sliding is dangerous; walk down step by step.')
            ],
            'Khi lên xuống cầu thang, con đi chậm, bám tay vịn và không trượt lan can.',
            'Walk slowly using the handrail; never slide down railings.')
        },
        {
          review: 's3-community-action',
          question: q('s3-g2-5', 'real-world',
            'Trường phát động quyên góp sách vở tặng bạn vùng khó khăn. Con nên chọn đồ nào?',
            'Your school collects books for children in need. What should you donate?',
            [
              o('Vở đã viết kín và sách bị rách nát', 'Used-up notebooks and torn books', 'Sách rách nát các bạn không dùng học được.', 'Torn or full notebooks cannot be used for study.'),
              o('Sách vở còn sạch đẹp, nguyên vẹn', 'Clean, intact books and notebooks', 'Rất tốt! Tặng đồ còn tốt thể hiện sự tôn trọng và sẻ chia.', 'Great! Sharing clean items shows care and respect.', true),
              o('Giấy vụn không còn dùng được nữa', 'Scrap paper no longer usable', 'Đồ quyên góp cần còn giá trị sử dụng cho bạn.', 'Donated items should still be helpful to others.'),
              o('Vỏ hộp bánh kẹo rỗng trong cặp', 'Empty snack wrappers', 'Vỏ bánh là rác cần bỏ thùng, không phải đồ quyên góp.', 'Empty wrappers are trash, not donations.')
            ],
            'Sẻ chia thiện nguyện nên chọn sách vở, đồ dùng còn sạch đẹp, dùng tốt.',
            'Donate clean, usable books and school supplies.')
        },
        {
          review: 's3-community-action',
          question: q('s3-g2-6', 'real-world',
            'Khi tham gia trồng cây xanh ở công viên cùng lớp, con cần nhớ điều gì nhất?',
            'When joining a class tree-planting activity at the park, what matters most?',
            [
              o('Tự ý tách đoàn đi chơi một mình', 'Wander off alone from the group', 'Đi một mình ngoài công viên dễ bị lạc hoặc gặp nguy hiểm.', 'Wandering alone risks getting lost or hurt.'),
              o('Đi theo thầy cô, người lớn tin cậy', 'Stay with teachers and trusted adults', 'Đúng rồi! Luôn đi cùng người lớn tin cậy để đảm bảo an toàn.', 'Correct! Stay with trusted adults to keep safe.', true),
              o('Nhổ thử cây mới trồng lên xem rễ', 'Pull up newly planted trees', 'Nhổ cây làm cây chết, mất công chăm sóc.', 'Pulling trees kills them.'),
              o('Xả vỏ chai nước xuống bãi cỏ', 'Drop empty bottles on the grass', 'Trồng cây đi đôi với giữ sạch công viên, bỏ rác đúng thùng.', 'Keep the park clean by binning all trash.')
            ],
            'Tham gia hoạt động cộng đồng luôn đi cùng người lớn tin cậy và giữ vệ sinh chung.',
            'Always stay with trusted adults and keep public spaces clean.')
        }
      ]
    },
    {
      title: { vi: 'Chủ đề 3 · Cộng đồng địa phương (Bài 9–12)', en: 'Theme 3 · Local community (Lessons 9–12)' },
      recap: [
        { vi: '**Nông nghiệp**: trồng trọt, chăn nuôi, nuôi cá. **Thủ công**: làm bằng tay khéo léo. **Công nghiệp**: dùng máy móc sản xuất nhiều.', en: '**Agriculture**: farming, livestock, fish. **Handicraft**: made by hand. **Industry**: factory machines.' },
        { vi: '**Di tích lịch sử – văn hoá** do con người tạo và lưu giữ; **cảnh quan thiên nhiên** do tự nhiên tạo nên.', en: '**Historical sites** preserve human heritage; **natural landscapes** are formed by nature.' },
        { vi: 'Tiết kiệm sản phẩm, quý trọng người lao động; không xả rác hay vẽ bậy ở di tích.', en: 'Save resources, respect workers, and never litter or scribble at landmarks.' }
      ],
      items: [
        {
          review: 's3-local-production',
          question: q('s3-g3-1', 'explain',
            'Trồng lúa trên đồng ruộng và nuôi cá ao thuộc hoạt động sản xuất nào?',
            'Growing rice in fields and raising fish in ponds belong to which sector?',
            [
              o('Sản xuất nông nghiệp', 'Agricultural production', 'Đúng rồi! Trồng trọt, chăn nuôi, nuôi thuỷ sản là nông nghiệp.', 'Correct! Farming and fish raising are agriculture.', true),
              o('Sản xuất công nghiệp', 'Industrial production', 'Công nghiệp là chế biến, lắp ráp bằng máy móc ở nhà máy.', 'Industry uses factory machines to manufacture goods.'),
              o('Sản xuất thủ công', 'Handicraft production', 'Thủ công là làm gốm, đan lát, thêu tay ở làng nghề.', 'Handicrafts are handmade items like pottery or weaving.'),
              o('Hoạt động du lịch', 'Tourism activity', 'Đây là hoạt động tạo lương thực, thực phẩm (nông nghiệp).', 'This produces food, so it is agriculture.')
            ],
            'Trồng lúa, trồng rau, chăn nuôi, nuôi cá đều thuộc sản xuất nông nghiệp.',
            'Growing crops and raising fish or livestock are agricultural production.',
            { svg: svgFarm, alt: { vi: 'Hai ô minh hoạ trồng lúa và nuôi cá.', en: 'Two boxes showing rice farming and fish raising.' } })
        },
        {
          review: 's3-local-production',
          question: q('s3-g3-2', 'real-world',
            'Các cô chú ở làng nghề làm nón lá và nặn gốm bằng tay thuộc hoạt động nào?',
            'Artisans making conical hats and clay pottery by hand do which kind of work?',
            [
              o('Sản xuất nông nghiệp', 'Agriculture', 'Nông nghiệp là trồng trọt, chăn nuôi tạo lương thực.', 'Agriculture is farming crops or raising animals.'),
              o('Sản xuất thủ công', 'Handicraft', 'Chính xác! Đồ làm khéo léo bằng tay ở làng nghề là thủ công.', 'Correct! Skilled handmade village goods are handicrafts.', true),
              o('Sản xuất công nghiệp nặng', 'Heavy industry', 'Công nghiệp dùng dây chuyền máy móc lớn trong nhà máy.', 'Industry uses large factory machinery.'),
              o('Khai thác khoáng sản', 'Mining', 'Làm nón lá và nặn gốm bằng tay là nghề thủ công truyền thống.', 'Hat making and pottery are traditional handicrafts.')
            ],
            'Làm nón lá, đan mây tre, nặn gốm bằng tay là hoạt động sản xuất thủ công.',
            'Making conical hats and pottery by hand is handicraft production.')
        },
        {
          review: 's3-local-production',
          question: q('s3-g3-3', 'explain',
            'Điểm khác nhau dễ thấy giữa sản xuất công nghiệp và sản xuất thủ công là gì?',
            'What is a clear difference between industrial and handicraft production?',
            [
              o('Công nghiệp dùng máy móc, làm ra số lượng lớn', 'Industry uses machines to make large quantities', 'Đúng rồi! Thủ công chủ yếu làm bằng tay với dụng cụ đơn giản.', 'Correct! Handicrafts rely mainly on skilled handwork.', true),
              o('Công nghiệp chỉ làm ra rau xanh và trái cây', 'Industry only grows vegetables and fruit', 'Trồng rau, trái cây là nông nghiệp.', 'Growing fruit and vegetables is agriculture.'),
              o('Thủ công phải dùng dây chuyền rô-bốt khổng lồ', 'Handicrafts require giant robot lines', 'Ngược lại, thủ công dùng bàn tay khéo léo và công cụ đơn giản.', 'Handicrafts use simple tools and hand skills.'),
              o('Hai hoạt động này hoàn toàn giống hệt nhau', 'Both are exactly the same', 'Chúng khác nhau rõ về công cụ máy móc và quy mô sản phẩm.', 'They differ in machinery use and production scale.')
            ],
            'Sản xuất công nghiệp dùng máy móc tạo số lượng lớn; thủ công chủ yếu làm bằng tay.',
            'Industry uses machines at large scale; handicrafts rely on handwork.')
        },
        {
          review: 's3-local-production',
          question: q('s3-g3-4', 'real-world',
            'Để tiết kiệm sản phẩm và quý trọng công sức người lao động, con nên làm gì?',
            'How can you save products and respect the people who make them?',
            [
              o('Lấy thật nhiều cơm rồi bỏ thừa lại', 'Take too much rice and leave leftovers', 'Bỏ thừa thức ăn là lãng phí công sức bác nông dân.', 'Wasting food wastes farmers\' hard work.'),
              o('Ăn hết suất, giữ gìn sách vở đồ dùng', 'Finish meals and care for books and items', 'Rất ngoan! Tiết kiệm đồ ăn, sách vở là trân trọng người làm ra.', 'Great! Avoiding waste shows gratitude to workers.', true),
              o('Xé giấy trắng trong vở mới để gấp máy bay', 'Tear clean pages from new notebooks', 'Làm vậy rất lãng phí giấy và gỗ làm giấy.', 'Tearing clean notebook pages wastes paper.'),
              o('Làm hỏng đồ chơi để bố mẹ mua cái mới', 'Break toys to get new ones', 'Giữ gìn đồ dùng bền lâu giúp tiết kiệm cho gia đình.', 'Caring for belongings saves resources.')
            ],
            'Ăn uống vừa đủ, không bỏ thừa và giữ gìn đồ dùng giúp tiết kiệm sản phẩm.',
            'Finish your food and take good care of books and belongings.')
        },
        {
          review: 's3-landmarks',
          question: q('s3-g3-5', 'explain',
            'Đình làng cổ, chùa cổ và bảo tàng lịch sử thuộc nhóm nào?',
            'Old village halls, ancient pagodas, and history museums belong to which group?',
            [
              o('Cảnh quan thiên nhiên', 'Natural landscapes', 'Cảnh quan thiên nhiên do tự nhiên tạo ra như núi, biển, thác.', 'Natural landscapes are formed by nature, not built.'),
              o('Di tích lịch sử – văn hoá', 'Historical and cultural sites', 'Chính xác! Đây là công trình lưu giữ lịch sử, văn hoá dân tộc.', 'Correct! These preserve history and cultural heritage.', true),
              o('Khu công nghiệp sản xuất', 'Industrial parks', 'Khu công nghiệp là nơi đặt nhà máy sản xuất hàng hoá.', 'Industrial parks are for factories.'),
              o('Cánh đồng nông nghiệp', 'Farmlands', 'Đình, chùa cổ là công trình văn hoá – lịch sử.', 'Ancient halls and pagodas are heritage sites.')
            ],
            'Đình cổ, chùa cổ, đền thờ, bảo tàng là di tích lịch sử – văn hoá.',
            'Ancient halls, pagodas, and museums are historical and cultural sites.',
            { svg: svgLandmark, alt: { vi: 'Hình vẽ mái đình cổ cong truyền thống.', en: 'Drawing of a traditional curved-roof ancient hall.' } })
        },
        {
          review: 's3-landmarks',
          question: q('s3-g3-6', 'explain',
            'Hang động, bãi biển, thác nước đẹp do tự nhiên tạo nên gọi là gì?',
            'Caves, beaches, and waterfalls formed by nature are called what?',
            [
              o('Cảnh quan thiên nhiên', 'Natural landscapes', 'Đúng rồi! Chúng hình thành từ tự nhiên và cần được bảo vệ.', 'Correct! They are formed by nature and need protection.', true),
              o('Phòng truyền thống', 'School history room', 'Phòng truyền thống nằm trong trường học.', 'A tradition room is inside a school.'),
              o('Làng nghề thủ công', 'Handicraft village', 'Làng nghề là nơi người dân làm sản phẩm thủ công.', 'Handicraft villages make handmade goods.'),
              o('Di tích lịch sử do người xây', 'Man-made historical monument', 'Hang động, thác nước do thiên nhiên tạo nên, không phải xây dựng.', 'Caves and waterfalls are natural, not built by people.')
            ],
            'Núi non, hang động, bãi biển, thác nước do tự nhiên tạo ra là cảnh quan thiên nhiên.',
            'Mountains, caves, beaches, and waterfalls are natural landscapes.')
        },
        {
          review: 's3-landmarks',
          question: q('s3-g3-7', 'real-world',
            'Khi tham quan di tích lịch sử cùng gia đình, cách ứng xử nào là văn minh?',
            'When visiting a historical site with family, which behaviour is respectful?',
            [
              o('Khắc tên mình lên tường cổ làm kỉ niệm', 'Carve your name on an old wall', 'Viết, vẽ, khắc tên làm hư hại di tích quý giá.', 'Carving damages priceless heritage.'),
              o('Bỏ rác đúng thùng, không sờ hay vẽ lên hiện vật', 'Bin trash and do not touch or draw on exhibits', 'Tuyệt vời! Con đã góp phần bảo tồn di tích xanh sạch đẹp.', 'Great! You help protect and keep the site clean.', true),
              o('Chạy nhảy, la hét thật to trong khu tưởng niệm', 'Run and shout loudly in the memorial', 'Cần giữ trật tự, đi nhẹ nói khẽ ở nơi trang nghiêm.', 'Stay quiet and calm in respectful places.'),
              o('Bẻ cành hoa trong khuôn viên đem về nhà', 'Pick flowers from the grounds to take home', 'Không ngắt hoa bẻ cành để giữ vẻ đẹp chung cho mọi người.', 'Leave flowers intact for everyone to enjoy.')
            ],
            'Ứng xử văn minh: giữ trật tự, bỏ rác đúng nơi, không viết vẽ hay làm hỏng di tích.',
            'Be quiet, bin your trash, and never write on or damage landmarks.')
        }
      ]
    }
  ];

  KL.semesterExams = KL.semesterExams || {};
  KL.semesterExams.tnxh3 = {
    id: 'tnxh3',
    grade: 3,
    groups: groups,
    written: [],
    title: { vi: 'Đề ôn học kỳ 1 · Tự nhiên và Xã hội 3', en: 'Semester 1 practice · Grade 3 Nature & Society' },
    entry: { vi: 'Làm đề ôn · 20 câu', en: 'Start practice · 20 questions' },
    intro: [
      { vi: '20 câu trắc nghiệm · khoảng 35 phút. Theo sách Tự nhiên và Xã hội 3 Kết nối tri thức, học kỳ 1 (Chủ đề 1–3, Bài 1–12).', en: '20 multiple-choice questions · about 35 minutes. Grade 3 Nature & Society (KNTT), semester 1 (Themes 1–3, Lessons 1–12).' },
      { vi: 'Mỗi chủ đề có mục **Ôn nhanh**, con đọc trước khi làm. Nộp xong, con bấm xem lại bài ở những câu làm chưa đúng.', en: 'Read **Quick recap** before each theme. After submitting, open the linked lesson for any missed question.' }
    ]
  };
})(typeof window === 'undefined' ? globalThis : window);
