/* b8-reproduction - Human reproduction (Science 8, Chapter VII, Lesson 40, SGK KHTN 8 KNTT pp. 165-169).
 * Original, scientific, age-appropriate text, schematic SVG diagrams and questions.
 * Reuses drawing helpers from lessons/b8-reproduction/widgets.js.
 * Nguồn y khoa (đọc 24/12/2026; chỉ lấy ý, lời tự viết). Sau khi rụng trứng, progesterone tăng và giữ niêm mạc; không có thai thì
 * hormone giảm, khoảng 10–16 ngày sau rụng trứng bắt đầu hành kinh:
 *   NHS: https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/
 *   NICHD: https://www.nichd.nih.gov/newsroom/digital-media/infographics/ovulation-textalt ; độ dài chu kì mỗi người khác nhau: https://www.nichd.nih.gov/health/topics/menstruation/conditioninfo
 *   StatPearls: https://ncbi.nlm.nih.gov/books/NBK539704/
 * Đọc lại 26/12/2026: trang NHS về chu kì ở trên (độ dài chu kì mỗi người khác nhau; trứng không thụ tinh thì niêm mạc bong ra) và
 *   NHS, Period pain: https://www.nhs.uk/conditions/period-pain/ (đau nhẹ khi có kinh là thường gặp; đau nhiều thì đi khám).
 * Số 111, Tổng đài điện thoại quốc gia bảo vệ trẻ em: UNICEF Việt Nam, https://www.unicef.org/vietnam/child-protection (đọc 26/12/2026).
 * Hình trong bài là sơ đồ tự vẽ, chỉ có cơ quan bên trong, tế bào và niêm mạc tử cung.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var M = KL.widgets['b8-reproduction/life-cycle-lab'].model, D = M.draw;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* Pictures: only schematics of internal organs, cells and the uterine lining. */
  var C = M.colors, lab = D.lab, card = KL.svg.card;
  function hat(x, y, r) { return D.ci(x, y, r, '#fde8d0', C.ink, 2.5); }
  var arrow = KL.svg.arrow;
  /* back in time: a pupil today, a newborn, then only a question */
  var picHook = card(
    hat(70, 52, 20) + D.pa('M40,140V104C40,84 52,78 70,78C88,78 100,84 100,104V140Z', '#bfdbfe', C.ink, 2.5) + arrow(120, 96, 150, 96, C.muted, 4) +
    hat(200, 76, 15) + D.pa('M178,140C172,104 184,92 200,92C216,92 228,104 222,140Z', '#fef3c7', C.ink, 2.5) + arrow(250, 96, 280, 96, C.muted, 4) +
    lab(330, 112, '?', '?', C.purple, 44) + lab(70, 172, 'Hôm nay', 'Today', C.blue, 22) + lab(200, 172, 'Sơ sinh', 'Newborn', C.amber, 22) + lab(330, 172, 'Đầu tiên', 'First', C.purple, 22), 208);
  var picTestis = D.maleSvg(['testes']);
  var picPath = D.maleSvg(['epididymis', 'duct', 'vesicle', 'prostate']);
  var picOvary = D.femaleSvg(['ovary']);
  var picTube = D.femaleSvg(['oviduct', 'uterus'], '<g transform="translate(278 72)">' + D.egg(0, 0, 10) + '</g>' + arrow(312, 40, 262, 50, C.ink, 4));
  var picFert = D.fuseSvg();
  var picDivide = D.divideSvg();
  var picImplant = D.implantSvg();
  var picPlac = D.placentaSvg();
  var picGrow = D.liningSvg('thin', 'grow');
  var picShed = D.cycleSvg(false);
  var picKeep = D.cycleSvg(true);
  /* three people, three cycle lengths, no numbers; each cycle starts with a drop */
  var picCycles = card([[40, 214, C.pink], [92, 262, C.purple], [144, 318, C.green]].map(function (b) {
    return '<rect class="cycle-bar" x="52" y="' + (b[0] - 12) + '" width="' + b[1] + '" height="24" rx="12" fill="#fff" stroke="' + b[2] + '" stroke-width="3"/>' + D.pa('M32,' + (b[0] - 14) + 'C42,' + b[0] + ' 42,' + (b[0] + 12) + ' 32,' + (b[0] + 12) + 'C22,' + (b[0] + 12) + ' 22,' + b[0] + ' 32,' + (b[0] - 14) + 'Z', '#fda4af', C.pink, 2.5);
  }).join('') + lab(200, 194, 'Mỗi người một chu kì', 'Each person differs', C.ink, 22), 230);

  /* a2: the two bloodstreams on both sides of a thin membrane; what crosses it is only asked */
  var picPlacenta = card(
    D.box(14, 50, 186, 130, C.red, '#fee2e2') + D.box(200, 50, 186, 130, C.purple, '#ede9fe') + '<rect x="194" y="50" width="12" height="130" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>' +
    [[42, 80], [92, 72], [134, 100], [56, 124], [104, 140], [264, 84], [314, 74], [356, 104], [282, 132], [336, 150]].map(function (p) { return D.el(p[0], p[1], 12, 8, '#dc2626', '#991b1b', 1); }).join('') +
    [[70, 96], [118, 84], [82, 150], [140, 150], [36, 154]].map(function (p) { return D.ci(p[0], p[1], 5, '#0ea5e9', '#075985', 1.5, 'class="o2"'); }).join('') +
    lab(310, 120, '?', '?', C.purple, 34) + lab(97, 22, 'Máu mẹ', 'Mother’s blood', C.red, 22) + lab(303, 22, 'Máu thai', 'Foetal blood', C.purple, 22) + lab(200, 206, 'Màng mỏng', 'Thin membrane', C.amber) +
    D.ci(146, 258, 6, '#0ea5e9', '#075985', 1.5) + lab(162, 266, 'Oxygen', 'Oxygen', C.sky, 23, 'start'), 280);

  function row(y, icon, vi, en, color) { return D.box(14, y, 372, 62, color, '#fff') + icon + lab(78, y + 27, vi, en, color, 23, 'start'); }
  var picCare = card(
    row(14, '<rect x="30" y="32" width="38" height="26" rx="8" fill="#bae6fd" stroke="' + C.sky + '" stroke-width="2"/>' + D.ci(38, 28, 5, '#fff', C.sky, 2) + D.ci(52, 24, 6, '#fff', C.sky, 2), 'Giữ vệ sinh', 'Keep clean', C.sky) +
    row(86, D.pa('M46,104C39,96 30,96 26,100V130C31,126 40,126 46,132C52,126 61,126 66,130V100C62,96 53,96 46,104V132', '#fef3c7', C.amber, 2.5), 'Hiểu cơ thể mình', 'Know your body', C.amber) +
    row(158, D.ci(50, 189, 20, '#fee2e2', C.red, 3) + D.pa('M38,189H62', 'none', C.red, 6), 'Nói không, rời đi', 'Say no and leave', C.red) +
    row(230, '<rect x="36" y="240" width="28" height="44" rx="5" fill="#f0fdf4" stroke="' + C.green + '" stroke-width="3"/>' + D.pa('M44,276L56,276', 'none', C.green, 3), 'Kể người lớn, gọi 111', 'Tell an adult, call 111', C.green), 306);

  var mapPic = card(lab(200, 26, 'Sinh sản ở người', 'Human reproduction') +
    row(60, D.egg(58, 98, 13) + '<g transform="translate(51,78) scale(0.75)">' + D.sperm(9, 0) + '</g>', 'Tinh trùng và trứng', 'Sperm and egg', C.blue) +
    D.box(14, 132, 372, 62, C.purple, '#fff') + lab(200, 159, 'Thụ tinh: ống dẫn trứng', 'Fertilization: oviduct', C.purple, 22) +
    row(204, D.embryo(46, 234, 0.7), 'Thụ thai: tử cung', 'Implantation: uterus', C.green) +
    row(276, '<rect x="32" y="290" width="34" height="34" rx="5" fill="#fff" stroke="' + C.pink + '" stroke-width="2.5"/><rect x="32" y="290" width="34" height="10" rx="5" fill="' + C.pink + '"/>' + D.ci(49, 312, 5, '#fda4af'), 'Có kinh: bình thường', 'Periods: normal', C.pink), 352);

  KL.registerLesson({
    id: 'b8-reproduction',
    version: 4,
    minutes: 30,
    summary: q('Thụ tinh và thụ thai khác nhau ở chỗ nào? Vì sao hiểu đúng cơ chế sinh sản giúp chăm sóc và bảo vệ sức khoẻ tuổi vị thành niên?',
      'How do fertilization and implantation differ? Why does understanding human reproduction help care for and protect adolescent health?'),

    terms: [
      { vi: 'tinh hoàn', en: 'testis (plural: testes)', note: q('nằm trong bìu, tạo tinh trùng và hormone nam', 'in the scrotum; makes sperm and male hormones') },
      { vi: 'buồng trứng', en: 'ovary (plural: ovaries)', note: q('sản sinh trứng và tiết hormone sinh dục nữ', 'produces eggs and female sex hormones') },
      { vi: 'thụ tinh', en: 'fertilization', note: q('sự kết hợp giữa một tinh trùng và một trứng tạo thành hợp tử', 'the fusion of one sperm and one egg to form a zygote') },
      { vi: 'thụ thai', en: 'implantation', note: q('phôi bám vào niêm mạc tử cung làm tổ và tạo nhau thai', 'the embryo embedding in the uterine lining and forming the placenta') },
      { vi: 'kinh nguyệt', en: 'menstruation', note: q('hiện tượng sinh lí bình thường khi niêm mạc tử cung bong ra theo chu kì', 'the uterine lining shedding in a regular cycle; a normal event') },
      { vi: 'nhau thai', en: 'placenta', note: q('cơ quan trao đổi chất giữa mẹ và thai nhi mà không trộn lẫn hai dòng máu', 'organ exchanging nutrients and gases between mother and foetus without mixing blood') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Phòng bệnh đường sinh dục và sức khỏe vị thành niên', en: 'Preventing STIs and teen reproductive health' },
        url: 'https://www.youtube.com/watch?v=RHb6vxpYLaM' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quá trình thụ tinh, thụ thai và chu kì kinh nguyệt', en: 'Fertilization, implantation, and menstrual cycle' },
        url: 'https://www.youtube.com/watch?v=m_q02p2R2EE' },
      { kind: 'video', lang: 'vi', source: 'vninfographic', verified: '2026-12-16',
        title: { vi: 'Sơ đồ cơ quan sinh dục nam nữ và quá trình thụ thai', en: 'Visual guide to reproductive organs and conception' },
        url: 'https://www.youtube.com/watch?v=3Og8cGr3xpQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thụ tinh, thụ thai và chu kì kinh nguyệt', 'Human fertilization and menstrual cycle explained'), url: search('human fertilization implantation menstrual cycle biology') }
    ],

    steps: {
      hook: {
        scenario: q('Hôm nay con có rất, rất nhiều tế bào. Lúc mới sinh, con nhỏ hơn bây giờ nhiều. Giờ con thử lần ngược mãi về trước, tới tận lúc đầu tiên.',
          'Today you have a huge number of cells. When you were born, you were much smaller. Now go back and back, to the very beginning.'),
        figure: { svg: picHook, alt: q('Một bạn học sinh hôm nay, mũi tên tới em bé sơ sinh, rồi mũi tên tới một dấu hỏi.', 'A pupil today, an arrow to a newborn baby, then an arrow to a question mark.') },
        prompt: q('Theo con, cơ thể con bắt đầu từ cái gì?', 'What do you think your body started from?'),
        options: [
          { text: q('Một tế bào duy nhất', 'One single cell') },
          { text: q('Vài trăm tế bào giống nhau', 'A few hundred equal cells') },
          { text: q('Vài triệu tế bào nhỏ li ti', 'A few million tiny cells') },
          { text: q('Một em bé tí hon đủ tay chân', 'A tiny baby with arms and legs') }
        ],
        answer: 0,
        reveal: q('Ai cũng bắt đầu từ **một tế bào**, gọi là **hợp tử**. Hợp tử có được khi tinh trùng gặp trứng, rồi phân chia mãi thành cơ thể con hôm nay. Vậy tinh trùng gặp trứng ở đâu? Sau đó phôi làm tổ ở đâu?',
          'Everyone starts from **one cell**, the **zygote**. It forms when a sperm meets an egg, then divides again and again into the body you have today. So where do they meet? And where does the embryo settle?')
      },

      explore: {
        intro: q('Bốn trò ngắn. Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu. Hình chỉ là sơ đồ cho dễ nhìn.',
          'Four short games. Pick a question, guess, and only then see the result. Only the first guess counts. The pictures are simple diagrams.'),
        widget: 'b8-reproduction/life-cycle-lab',
        tasks: [
          { id: 'organs', auto: true, text: q('Mở **1. Cơ quan nào?** Đoán đúng ngay lần đầu 4 câu.', 'Open **1. Which organ?** Get 4 questions right on the first guess.') },
          { id: 'fert', auto: true, text: q('Mở **2. Ở đâu?** Đoán đúng ngay lần đầu 3 câu.', 'Open **2. Where?** Get 3 questions right on the first guess.') },
          { id: 'implant', auto: true, text: q('Mở **3. Mốc nào?** Đoán đúng ngay lần đầu 4 câu.', 'Open **3. Which milestone?** Get 4 questions right on the first guess.') },
          { id: 'cycle', auto: true, text: q('Mở **4. Niêm mạc tử cung**. Đoán đúng ngay lần đầu 4 câu.', 'Open **4. The uterine lining**. Get 4 questions right on the first guess.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi bạn dậy thì ở một thời điểm khác nhau, điều đó bình thường. Hiểu cơ thể mình thì con đỡ lo và biết tự bảo vệ.',
            'Everyone enters puberty at their own time, and that is normal. When you understand your body, you worry less and can look after yourself.') },
          { type: 'chain', title: q('Các cơ quan làm gì', 'What the organs do'), items: [
            { svg: picTestis, alt: q('Sơ đồ cơ quan sinh dục nam bên trong, tinh hoàn được tô rõ.', 'A schematic of the internal male organs with the testis stressed.'),
              text: q('Ở nam, hai **tinh hoàn** nằm trong bìu, tạo ra tinh trùng và hormone sinh dục nam.', 'In males, two **testes** lie in the scrotum. They make sperm and male sex hormones.') },
            { svg: picPath, alt: q('Cùng sơ đồ, tô rõ mào tinh, ống dẫn tinh, túi tinh và tuyến tiền liệt.', 'The same schematic with the epididymis, sperm duct, seminal vesicle and prostate stressed.'),
              text: q('Tinh trùng hoàn thiện ở **mào tinh**, rồi đi theo **ống dẫn tinh**. Các tuyến tiết thêm dịch để hoà với tinh trùng.', 'Sperm mature in the **epididymis**, then travel along the **sperm duct**. Glands add fluid that mixes with them.') },
            { svg: picOvary, alt: q('Sơ đồ cơ quan sinh dục nữ bên trong, hai buồng trứng được tô rõ.', 'A schematic of the internal female organs with both ovaries stressed.'),
              text: q('Ở nữ, hai **buồng trứng** tạo trứng và hormone sinh dục nữ. Trứng chín rời buồng trứng, gọi là **rụng trứng**.', 'In females, two **ovaries** make eggs and female sex hormones. When a ripe egg leaves, that is **ovulation**.') },
            { svg: picTube, alt: q('Cùng sơ đồ, tô rõ ống dẫn trứng và tử cung; một quả trứng trong ống, mũi tên chỉ về phía tử cung.', 'The same schematic with the oviducts and uterus stressed; an egg in the tube and an arrow toward the uterus.'),
              text: q('**Ống dẫn trứng** loe ra để đón trứng, rồi đưa trứng về phía **tử cung**.', 'The **oviduct** opens like a funnel to catch the egg, then moves it toward the **uterus**.') }
          ] },
          { type: 'check', question: {
            id: 'b8-rp-c1', type: 'mcq', kind: 'explain',
            prompt: q('Trong khoang bụng khoảng 37\u00a0°C. Tinh trùng được tạo ra tốt nhất ở khoảng 35\u00a0°C. Tinh hoàn nằm trong bìu có lợi gì?', 'Inside the abdomen it is about 37 °C. Sperm form best at about 35 °C. What is the benefit of the testes being in the scrotum?'),
            options: [
              { text: q('Ở đó mát hơn khoang bụng, hợp để tạo tinh trùng', 'It is cooler than the abdomen, which suits sperm making'), correct: true,
                feedback: q('35\u00a0°C thấp hơn thân nhiệt khoảng 2\u00a0°C, và bìu nằm ngoài khoang bụng nên mát hơn.', '35 °C is about 2 °C below body temperature, and the scrotum is outside the abdomen, so it is cooler.') },
              { text: q('Ở đó ấm hơn khoang bụng, nên tinh trùng tạo nhanh hơn', 'It is warmer than the abdomen, so sperm form more quickly'),
                feedback: q('Con so hai số trong đề. Nhiệt độ hợp với tinh trùng cao hơn hay thấp hơn trong bụng?', 'Compare the two numbers. Is the temperature that suits sperm higher or lower than inside the abdomen?') },
              { text: q('Ở đó tinh hoàn không cần máu nuôi như cơ quan khác', 'There the testes need no blood supply like other organs'),
                feedback: q('Tinh hoàn vẫn có mạch máu nuôi như mọi cơ quan.', 'The testes have a blood supply like every organ.') }
            ],
            explain: q('Vị trí của một cơ quan thường hợp với việc nó làm.', 'Where an organ sits often fits the job it does.')
          } },
          { type: 'chain', title: q('Thụ tinh trước, thụ thai sau', 'Fertilization first, implantation later'), items: [
            { svg: picFert, alt: q('Tinh trùng và trứng hợp thành hợp tử.', 'Sperm and egg join to form a zygote.'),
              text: q('Trong ống dẫn trứng, tinh trùng kết hợp với trứng thành **hợp tử**. Đó là **thụ tinh**.', 'In the oviduct, a sperm joins with the egg to form a **zygote**. This is **fertilization**.') },
            { svg: picDivide, alt: q('Một tế bào thành hai, thành bốn, rồi thành một khối nhiều tế bào.', 'One cell becomes two, then four, then a ball of many cells.'),
              text: q('Hợp tử vừa đi về phía tử cung, vừa phân chia thành **phôi**.', 'The zygote moves toward the uterus and divides into an **embryo** on the way.') },
            { svg: picImplant, alt: q('Phôi bám vào niêm mạc tử cung.', 'The embryo embeds in the uterine lining.'),
              text: q('Tới tử cung, phôi bám vào niêm mạc để làm tổ. Đó là **thụ thai**.', 'In the uterus, the embryo embeds in the lining. This is **implantation**.') },
            { svg: picPlac, alt: q('Nhau thai nằm giữa thành tử cung và phôi, hai mũi tên ngược chiều.', 'The placenta lies between the uterine wall and the embryo, with two arrows in opposite directions.'),
              text: q('Ngay chỗ phôi bám, **nhau thai** hình thành. Mẹ và thai trao đổi chất với nhau qua đó.', 'Where the embryo is attached, the **placenta** forms. Mother and foetus exchange substances through it.') }
          ] },
          { type: 'chain', title: q('Chu kì kinh nguyệt và giữ sức khoẻ', 'The menstrual cycle and staying healthy'), items: [
            { svg: picGrow, alt: q('Lớp niêm mạc lúc này mỏng, sau đó dày lên.', 'The lining is thin now and thick later.'),
              text: q('Mỗi chu kì, niêm mạc tử cung dày lên để sẵn sàng đón phôi.', 'In each cycle, the uterine lining thickens to be ready for an embryo.') },
            { svg: picKeep, alt: q('Niêm mạc tử cung dày lên và vẫn dày sau khi rụng trứng.', 'The uterine lining thickens and stays thick after ovulation.'),
              text: q('Rụng trứng xong, hormone **progesterone** tăng và giữ niêm mạc dày. Phôi làm tổ được thì niêm mạc vẫn dày, không có kinh.', 'After ovulation, the hormone **progesterone** rises and keeps the lining thick. If an embryo implants, the lining stays and there is no period.') },
            { svg: picShed, alt: q('Niêm mạc tử cung dày lên, qua lúc rụng trứng một thời gian thì bong ra.', 'The uterine lining thickens and, some time after ovulation, sheds.'),
              text: q('Không có thai, khoảng hai tuần sau rụng trứng niêm mạc bong ra. Đó là **kinh nguyệt**, chuyện bình thường.', 'Without a pregnancy, the lining sheds about two weeks after ovulation. This is **menstruation**, and it is normal.') },
            { svg: picCycles, alt: q('Ba thanh dài ngắn khác nhau, mỗi thanh bắt đầu bằng một giọt.', 'Three bars of different lengths, each starting with a drop.'),
              text: q('Chu kì mỗi người dài ngắn khác nhau. Đau nhiều hay lo lắng thì con nói với người lớn hoặc bác sĩ.', 'Cycle length differs from person to person. For severe pain or worry, tell an adult or a doctor.') },
            { svg: picCare, alt: q('Bốn việc: giữ vệ sinh, hiểu cơ thể mình, nói không và rời đi, kể người lớn hoặc gọi 111.', 'Four steps: keep clean, know your body, say no and leave, tell an adult or call 111.'),
              text: q('Giữ vệ sinh, hiểu cơ thể mình, tránh mang thai sớm và phòng bệnh lây qua đường sinh dục đều là giữ sức khoẻ.', 'Keeping clean, knowing your body, avoiding early pregnancy and preventing sexually transmitted infections all protect your health.') }
          ] },
          { type: 'callout', kind: 'warning',
            text: q('Cơ thể của con là của con. Không ai được chạm vào vùng kín của con hay bắt con giữ bí mật.',
              'Your body belongs to you. Nobody may touch your private parts or make you keep it secret.') },
          { type: 'callout', kind: 'warning',
            text: q('Nếu có chuyện ấy, đó không phải lỗi của con. Con nói không, rời đi, kể ngay với người lớn con tin cậy hoặc gọi 111.',
              'If it happens, it is not your fault. Say no, leave, and tell an adult you trust at once or call 111.') },
          { type: 'check', question: {
            id: 'b8-rp-c2', type: 'mcq', kind: 'explain',
            prompt: q('Ở chu kì không có thụ tinh, khoảng hai tuần sau khi rụng trứng thì niêm mạc tử cung bong ra. Nguyên nhân trực tiếp là gì?', 'In a cycle without fertilization, the uterine lining sheds about two weeks after ovulation. What directly causes this?'),
            options: [
              { text: q('Hormone giữ cho niêm mạc dày đã giảm xuống', 'The hormone that keeps the lining thick has dropped'), correct: true,
                feedback: q('Sau khi rụng trứng, progesterone tăng để giữ niêm mạc. Khoảng hai tuần sau, nếu không có thai, nó giảm và niêm mạc bong ra.', 'After ovulation, progesterone rises and keeps the lining. About two weeks later, without a pregnancy, it falls and the lining sheds.') },
              { text: q('Trứng không thụ tinh đã làm rách lớp niêm mạc', 'The unfertilized egg has torn the lining away'),
                feedback: q('Trứng rất nhỏ và tự tiêu đi, không làm rách niêm mạc.', 'The egg is tiny and simply breaks down. It does not tear the lining.') },
              { text: q('Vận động nhiều nên niêm mạc bị rơi ra ngoài', 'Too much movement has shaken the lining loose'),
                feedback: q('Vận động không làm bong niêm mạc. Khi có kinh, con vẫn vận động nhẹ nhàng được nếu thấy thoải mái.', 'Movement does not make the lining shed. You can still exercise gently during a period if you feel well.') }
            ],
            explain: q('Kinh nguyệt là hiện tượng bình thường do hormone thay đổi theo chu kì. Chu kì của mỗi người dài ngắn khác nhau.', 'Menstruation is normal and follows a cycle of hormone changes. Cycle length differs from person to person.')
          } }
        ]
      },

      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ bài Sinh sản ở người: hệ sinh dục nam và nữ, thụ tinh và thụ thai, chu kì kinh nguyệt và an toàn vị thành niên.', 'Map of human reproduction: male and female systems, fertilization and implantation, menstrual cycle and teen safety.'),
          caption: q('Cả bài Sinh sản ở người trong một hình.', 'The whole human reproduction lesson in one map.') },
        keyPoints: [
          { svg: picTestis, alt: q('Sơ đồ cơ quan sinh dục nam bên trong, tô rõ tinh hoàn.', 'Schematic of the internal male organs, testis stressed.'),
            text: q('Tinh hoàn tạo tinh trùng và hormone nam.', 'The testes make sperm and male hormones.') },
          { svg: D.femaleSvg(null), alt: q('Sơ đồ cơ quan sinh dục nữ bên trong: buồng trứng, ống dẫn trứng, tử cung.', 'Schematic of the internal female organs: ovary, oviduct, uterus.'),
            text: q('Buồng trứng tạo trứng; ống dẫn trứng đón trứng; tử cung đón phôi.', 'Ovaries make eggs, oviducts catch them, the uterus receives the embryo.') },
          { svg: picImplant, alt: q('Phôi bám vào niêm mạc tử cung.', 'The embryo embeds in the uterine lining.'),
            text: q('Thụ tinh xảy ra ở ống dẫn trứng; thụ thai ở tử cung.', 'Fertilization occurs in the oviduct; implantation in the uterus.') },
          { svg: picCare, alt: q('Giữ vệ sinh, hiểu cơ thể, nói không, kể người lớn hoặc gọi 111.', 'Keep clean, know your body, say no, tell an adult or call 111.'),
            text: q('Hiểu chu kì bình thường và giữ an toàn cơ thể tuổi dậy thì.', 'Understand normal cycles and protect bodily safety during puberty.') }
        ],
        links: [
          { lesson: 'b8-hormones', note: q('Tuyến sinh dục (tinh hoàn, buồng trứng) thuộc hệ nội tiết, tiết hormone điều hoà tuổi dậy thì và chu kì kinh nguyệt.', 'Gonads (testes, ovaries) are endocrine glands whose hormones guide puberty and the menstrual cycle.') },
          { lesson: 'b8-circulation', note: q('Ôn lại bài Máu và hệ tuần hoàn để hiểu vai trò vận chuyển chất qua mạch máu nuôi cơ thể.', 'Review Blood and Circulation to see how blood vessels transport substances through the body.') },
          { lesson: 'b7-reproduction', note: q('Ở lớp 7 con đã học khái niệm sinh sản hữu tính và thụ tinh ở sinh vật nói chung.', 'In grade 7 you learned sexual reproduction and fertilization across living things.') }
        ]
      },

      practice: {
        questions: [
          { id: 'b8-rp-p1', type: 'classify', kind: 'explain',
            prompt: q('Xếp mỗi cơ quan sau vào hệ sinh dục nam hoặc hệ sinh dục nữ.', 'Sort each organ into the male or female reproductive system.'),
            buckets: [
              { id: 'male', label: q('Hệ sinh dục nam', 'Male system') },
              { id: 'female', label: q('Hệ sinh dục nữ', 'Female system') }
            ],
            items: [
              { text: q('Tinh hoàn', 'Testes'), bucket: 'male', feedback: q('Tinh hoàn nằm trong bìu, tạo tinh trùng ở nam.', 'Testes in the scrotum produce sperm in males.') },
              { text: q('Buồng trứng', 'Ovaries'), bucket: 'female', feedback: q('Buồng trứng tạo trứng và tiết estrogen ở nữ.', 'Ovaries produce eggs and oestrogen in females.') },
              { text: q('Ống dẫn tinh', 'Sperm duct'), bucket: 'male', feedback: q('Ống dẫn tinh đưa tinh trùng từ mào tinh tới túi tinh.', 'The sperm duct carries sperm toward the seminal vesicles.') },
              { text: q('Ống dẫn trứng', 'Oviduct'), bucket: 'female', feedback: q('Ống dẫn trứng đón trứng rụng và là nơi xảy ra thụ tinh.', 'The oviduct catches the egg and is the site of fertilization.') },
              { text: q('Tử cung', 'Uterus'), bucket: 'female', feedback: q('Tử cung là nơi phôi làm tổ.', 'The uterus is where an embryo implants.') },
              { text: q('Tuyến tiền liệt', 'Prostate gland'), bucket: 'male', feedback: q('Tuyến tiền liệt tiết dịch hoà với tinh trùng thành tinh dịch.', 'The prostate secretes fluid mixed with sperm to form semen.') }
            ],
            explain: q('Hệ sinh dục nam tạo và dẫn tinh trùng. Hệ sinh dục nữ tạo trứng và là nơi diễn ra thụ tinh, thụ thai.', 'Male organs make and carry sperm. Female organs make eggs and are where fertilization and implantation take place.') },

          {
            id: 'b8-rp-p2', type: 'mcq', kind: 'explain',
            prompt: q('Cơ quan nào của hệ sinh dục nữ có thể to lên gấp nhiều lần trong mấy tháng, rồi co lại gần như cũ?', 'Which female reproductive organ can grow to many times its size within a few months, then shrink back almost to its old size?'),
            options: [
              { text: q('Tử cung', 'Uterus'), correct: true,
                feedback: q('Thai lớn dần trong tử cung. Thành tử cung là cơ dày nên dãn được và co lại sau khi sinh.', 'A foetus grows inside the uterus. Its thick muscular wall can stretch and shrink back after birth.') },
              { text: q('Buồng trứng', 'Ovary'),
                feedback: q('Buồng trứng tạo trứng và hormone, không chứa thai nên không dãn như vậy.', 'The ovary makes eggs and hormones. It does not hold a foetus, so it does not stretch like that.') },
              { text: q('Ống dẫn trứng', 'Oviduct'),
                feedback: q('Ống dẫn trứng hẹp, chỉ là đường đi của trứng và phôi trong vài ngày.', 'The oviduct is narrow and only a path for the egg and embryo for a few days.') }
            ],
            explain: q('Thành cơ dày và niêm mạc nhiều mạch máu giúp tử cung chứa, bảo vệ và nuôi thai cho tới khi sinh.', 'A thick muscular wall and a lining rich in blood vessels let the uterus hold, protect and nourish a foetus until birth.')
          },

          {
            id: 'b8-rp-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói: “Có rất nhiều tinh trùng tới nên nhiều tinh trùng cùng vào một trứng.” Hà nhầm ở đâu?', 'Ha says: "So many sperm arrive that several enter the same egg." Where is the mistake?'),
            options: [
              { text: q('Ngay khi một tinh trùng vào trứng, màng trứng chặn các tinh trùng khác.', 'Once one sperm enters, the egg membrane blocks all other sperm out.'), correct: true,
                feedback: q('Dù nhiều tinh trùng cùng tới nhưng chỉ một tinh trùng kết hợp với một trứng để tạo hợp tử bình thường.', 'Although many sperm arrive, only one fuses with the egg to form a normal zygote.') },
              { text: q('Trứng tự nhân đôi vật chất di truyền mà không cần tinh trùng tham gia.', 'The egg duplicates its genetic material without needing any sperm.'),
                feedback: q('Hợp tử nhận vật chất di truyền từ cả hai phía. Con nghĩ lại xem, trứng có tự làm một mình được không?', 'A zygote gets genetic material from both sides. Think again: can the egg do it alone?') },
              { text: q('Mỗi trứng nhận vài tinh trùng khác nhau để hợp tử có đủ tế bào ban đầu.', 'Each egg accepts several sperm so the zygote has enough first cells.'),
                feedback: q('Hợp tử lúc đầu chỉ là một tế bào, rồi tự phân chia thành nhiều. Nó có cần gom thêm tế bào không?', 'A zygote is a single cell at first, then divides into many. Does it need to collect extra cells?') }
            ],
            explain: q('Mỗi lần thụ tinh chỉ có đúng một tinh trùng kết hợp với một trứng tạo thành một hợp tử.', 'Each fertilization involves exactly one sperm fusing with one egg to form one zygote.')
          },

          {
            id: 'b8-rp-p4', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp đúng trình tự diễn biến sinh học từ lúc giao tử nữ rời buồng trứng cho đến khi hình thành nhau thai.', 'Order the biological sequence from when the egg leaves the ovary until the placenta begins forming.'),
            items: [
              { text: q('Trứng chín tách khỏi buồng trứng vào phễu dẫn trứng', 'Mature egg leaves the ovary into the oviduct funnel') },
              { text: q('Giao tử đực kết hợp với trứng tạo tế bào hợp tử', 'A sperm fuses with the egg to form a zygote cell') },
              { text: q('Khối tế bào phân chia thành phôi trên đường đi xuống', 'Cells divide into an embryo while moving downward') },
              { text: q('Phôi bám vào niêm mạc tử cung để làm tổ', 'The embryo embeds in the uterine lining') }
            ],
            wrongFeedback: q('Con thử hỏi ở mỗi bước: phải có thứ gì trước thì bước này mới xảy ra được?', 'For each step, ask: what must already exist before this step can happen?'),
            explain: q('Bước sau luôn cần kết quả của bước trước: có trứng mới có hợp tử, có hợp tử mới có phôi, có phôi mới làm tổ.', 'Each step needs the result of the one before: an egg, then a zygote, then an embryo, then implantation.')
          },

          {
            id: 'b8-rp-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Phôi đã hình thành nhưng không bám được vào niêm mạc tử cung. Phôi có lớn thành thai nhi được không?', 'An embryo has formed but cannot embed in the uterine lining. Can it grow into a foetus?'),
            options: [
              { text: q('Không, vì chưa làm tổ thì chưa nhận được chất nuôi', 'No, because without embedding it gets no nourishment'), correct: true,
                feedback: q('Phải bám vào niêm mạc thì mới có nhau thai để nhận oxygen và chất dinh dưỡng.', 'It must embed first. Only then can a placenta form to bring oxygen and nutrients.') },
              { text: q('Có, vì hợp tử đã chứa sẵn đủ chất cho tới khi sinh', 'Yes, because the zygote holds enough food until birth'),
                feedback: q('Chất dự trữ trong trứng người rất ít, chỉ đủ cho vài ngày đầu.', 'A human egg stores very little food, enough only for the first few days.') },
              { text: q('Có, vì phôi sẽ ở lại ống dẫn trứng và lớn lên ở đó', 'Yes, because it stays in the oviduct and grows there'),
                feedback: q('Ống dẫn trứng hẹp và không có lớp niêm mạc dày để nuôi phôi.', 'The oviduct is narrow and has no thick lining to feed an embryo.') }
            ],
            explain: q('Thụ tinh tạo ra hợp tử, thụ thai là khi phôi làm tổ. Có khi phôi không làm tổ được; đó là chuyện tự nhiên, không phải lỗi của ai.', 'Fertilization makes a zygote; implantation is when the embryo embeds. Sometimes an embryo does not implant. That happens naturally and is nobody’s fault.')
          },

          {
            id: 'b8-rp-p6', type: 'mcq', kind: 'explain',
            prompt: q('Các biện pháp tránh thai dựa trên nguyên tắc sinh học nào?', 'Which biological principles are contraceptive methods based on?'),
            options: [
              { text: q('Ngăn trứng rụng, ngăn thụ tinh hoặc ngăn phôi làm tổ', 'Stop ovulation, fertilization or implantation'), correct: true,
                feedback: q('Mỗi biện pháp chặn một khâu trong chuỗi rụng trứng, thụ tinh, làm tổ.', 'Each method blocks one stage in the chain of ovulation, fertilization and implantation.') },
              { text: q('Làm hệ sinh dục ngừng hẳn, không hoạt động lại nữa', 'Shut the reproductive system down for good'),
                feedback: q('Phần lớn biện pháp chỉ có tác dụng trong lúc dùng, không làm hệ sinh dục ngừng hẳn.', 'Most methods work only while they are used. They do not shut the system down for good.') },
              { text: q('Giữ vệ sinh và ăn uống đủ chất để không mang thai', 'Keep clean and eat well to avoid getting pregnant'),
                feedback: q('Vệ sinh và ăn uống tốt cho sức khoẻ, nhưng không phải biện pháp tránh thai.', 'Hygiene and good food are healthy, but they are not contraception.') }
            ],
            explain: q('Đây là kiến thức để hiểu cơ thể. Khi cần lời khuyên, người ta hỏi bác sĩ hoặc cơ sở y tế.', 'This is knowledge for understanding the body. People who need advice ask a doctor or a clinic.')
          }
        ]
      },

      apply: {
        intro: q('Hiểu đúng về sinh sản giúp con chăm sóc cơ thể tuổi dậy thì và biết tự bảo vệ mình.',
          'Knowing the facts about reproduction helps you care for your body in puberty and stay safe.'),
        questions: [
          {
            id: 'b8-rp-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao các bác sĩ khuyên không nên mang thai ở tuổi vị thành niên?', 'Why do doctors advise against pregnancy during adolescence?'),
            options: [
              { text: q('Cơ thể còn đang lớn nên dễ gặp biến chứng, dễ sinh non', 'The body is still growing: more complications, early births'), correct: true,
                feedback: q('Mang thai quá sớm có nhiều nguy cơ hơn cho cả mẹ và bé, lại làm việc học bị gián đoạn.', 'Very early pregnancy carries more risk for mother and baby, and it interrupts school.') },
              { text: q('Có kinh nguyệt rồi là cơ thể đã phát triển xong hết', 'Once periods begin, the body has finished all its growing'),
                feedback: q('Có kinh nguyệt chỉ là một dấu hiệu dậy thì. Cơ thể các bạn vừa có kinh đã ngừng lớn chưa?', 'Periods are only one sign of puberty. Has the body of a girl who has just started periods stopped growing?') },
              { text: q('Chỉ vì ăn chưa đủ chất, ăn đủ thì không còn nguy cơ', 'Only poor diet is the problem; good food removes all risk'),
                feedback: q('Ăn đủ chất rất tốt, nhưng không xoá hết được nguy cơ. Con nghĩ thêm về tuổi của người mẹ.', 'Eating well helps, but it does not remove all the risk. Think about the mother’s age, too.') }
            ],
            explain: q('Bạn nào gặp chuyện khó thì cần được giúp đỡ, không bị chê trách: hãy nói với người lớn tin cậy, bác sĩ hoặc gọi 111.', 'Anyone facing a difficult situation deserves help, not blame: talk to a trusted adult or a doctor, or call 111.')
          },

          {
            id: 'b8-rp-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picPlacenta, alt: q('Máu mẹ có oxygen và máu thai nằm hai bên một màng mỏng; bên máu thai có dấu hỏi.', 'Mother’s blood with oxygen and foetal blood lie on two sides of a thin membrane; a question mark is on the foetal side.') },
            prompt: q('Hình cho thấy máu mẹ và máu thai chảy hai bên một màng mỏng, không trộn vào nhau. Thai nhận oxygen bằng cách nào?', 'The picture shows the mother’s blood and the foetus’s blood on two sides of a thin membrane, never mixing. How does the foetus get oxygen?'),
            options: [
              { text: q('Oxygen thấm qua màng mỏng từ máu mẹ sang máu thai', 'Oxygen passes through the membrane into foetal blood'), correct: true,
                feedback: q('Các phân tử nhỏ như oxygen và glucose qua được màng. Khí CO₂ và chất thải đi theo chiều ngược lại.', 'Small molecules such as oxygen and glucose cross the membrane. CO₂ and wastes go the other way.') },
              { text: q('Thai tự hít oxygen bằng phổi khi nằm trong nước ối', 'The foetus breathes it in with its lungs in the fluid'),
                feedback: q('Trong bụng mẹ, phổi của thai chưa trao đổi khí với không khí.', 'In the uterus, the lungs of a foetus do not yet exchange gases with air.') },
              { text: q('Oxygen đi từ dạ dày của mẹ thẳng xuống tử cung', 'Oxygen goes straight from the stomach to the uterus'),
                feedback: q('Oxygen vào máu mẹ ở phổi, rồi theo máu tới tử cung. Nó không đi từ dạ dày.', 'Oxygen enters the mother’s blood in her lungs and reaches the uterus in blood, not from the stomach.') }
            ],
            explain: q('Nơi có màng mỏng ấy là nhau thai. Hormone giữ niêm mạc tử cung dày, hệ tuần hoàn đưa máu tới, và nhau thai là chỗ hai bên trao đổi chất.', 'That membrane is in the placenta. Hormones keep the uterine lining thick, circulation brings the blood, and the placenta is where the two sides exchange substances.')
          },

          {
            id: 'b8-rp-a3', type: 'multi', kind: 'real-world',
            prompt: q('Những việc nào giúp phòng chống các bệnh lây truyền qua đường sinh dục và bảo vệ sức khoẻ vị thành niên?', 'Which actions help prevent sexually transmitted infections and protect adolescent health?'),
            options: [
              { text: q('Tắm rửa và giữ cơ thể sạch sẽ mỗi ngày', 'Wash and keep your body clean every single day'), correct: true,
                feedback: q('Vệ sinh đúng cách giúp giảm nguy cơ viêm nhiễm.', 'Good hygiene lowers the risk of infection.') },
              { text: q('Hỏi người lớn tin cậy hoặc bác sĩ khi băn khoăn', 'Ask a trusted adult or a doctor when unsure'), correct: true,
                feedback: q('Người đáng tin giúp con hiểu đúng, không phải đoán theo tin trên mạng.', 'People you can trust help you understand, so you do not have to guess from the internet.') },
              { text: q('Nói không và tìm người giúp khi thấy không an toàn', 'Say no and get help whenever you feel unsafe'), correct: true,
                feedback: q('Con luôn có quyền nói không. Kể với người lớn tin cậy hoặc gọi 111.', 'You always have the right to say no. Tell a trusted adult or call 111.') },
              { text: q('Thấy dấu hiệu lạ thì giấu đi, tự mua thuốc uống', 'Hide unusual signs and buy medicine on your own'),
                feedback: q('Dấu hiệu lạ cần được bác sĩ khám. Tự dùng thuốc có thể làm bệnh nặng hơn.', 'Unusual signs need a doctor. Taking medicine on your own can make things worse.') }
            ],
            explain: q('Vệ sinh đúng, hiểu biết đúng, giữ ranh giới và đi khám sớm là bốn việc bảo vệ sức khoẻ ở tuổi dậy thì.', 'Hygiene, sound knowledge, clear boundaries and early check-ups are four ways to protect your health in puberty.')
          },

          {
            id: 'b8-rp-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Ba biện pháp tránh thai dưới đây, biện pháp nào còn giúp giảm lây bệnh qua đường sinh dục?', 'Of the three contraceptive methods below, which one also helps lower the spread of sexually transmitted infections?'),
            options: [
              { text: q('Dùng bao cao su đúng cách', 'Using a condom correctly'), correct: true,
                feedback: q('Nó ngăn dịch cơ thể mang mầm bệnh truyền từ người này sang người kia. Nguy cơ giảm nhiều nhưng không về 0.', 'It keeps body fluids that carry germs from passing between people. The risk drops a lot, though not to zero.') },
              { text: q('Uống thuốc tránh thai', 'Taking the daily pill'),
                feedback: q('Thuốc này ngăn trứng rụng, không ngăn mầm bệnh.', 'The pill stops ovulation. It does not stop germs.') },
              { text: q('Đặt vòng tránh thai', 'Having an IUD fitted'),
                feedback: q('Vòng tránh thai giúp không mang thai, không ngăn mầm bệnh.', 'An IUD prevents pregnancy. It does not stop germs.') }
            ],
            explain: q('Tránh thai và phòng bệnh là hai việc khác nhau. Ai có dấu hiệu lạ hoặc lo lắng thì nên đi khám, không cần ngại.', 'Preventing pregnancy and preventing disease are two different things. Anyone with unusual signs or worries should see a doctor and need not feel shy.')
          }
        ],
        mission: q('Con lập bảng 2 cột tóm tắt sự khác nhau giữa **Thụ tinh** và **Thụ thai** (vị trí, diễn biến, kết quả), rồi ghi lại 3 nguyên tắc tự bảo vệ sức khoẻ và ranh giới cơ thể tuổi dậy thì.',
          'Make a 2-column table contrasting **Fertilization** and **Implantation** (where, what happens, result), and list 3 rules for protecting your health and bodily boundaries during puberty.')
      },

      review: {
        cards: [
          { id: 'rp-organs', front: q('Nêu chức năng chính của tinh hoàn, buồng trứng, ống dẫn trứng và tử cung.', 'State the main roles of testes, ovaries, oviducts and uterus.'),
            back: q('Tinh hoàn tạo tinh trùng; buồng trứng tạo trứng; ống dẫn trứng là nơi thụ tinh; tử cung nuôi dưỡng thai nhi.', 'Testes make sperm; ovaries make eggs; oviducts host fertilization; the uterus nourishes the foetus.') },
          { id: 'rp-fert-implant', front: q('Phân biệt thụ tinh và thụ thai.', 'Distinguish fertilization from implantation.'),
            back: q('Thụ tinh là 1 tinh trùng kết hợp 1 trứng tạo hợp tử ở ống dẫn trứng; thụ thai là phôi bám vào niêm mạc tử cung làm tổ và tạo nhau thai (máu mẹ và máu thai không trộn lẫn).', 'Fertilization: 1 sperm + 1 egg = zygote in oviduct; implantation: embryo embeds in uterine lining and forms placenta (maternal and foetal blood do not mix).'),
            figure: { svg: picImplant, alt: q('Phôi bám vào niêm mạc tử cung.', 'The embryo embeds in the uterine lining.') } },
          { id: 'rp-cycle', front: q('Vì sao có hiện tượng kinh nguyệt theo chu kì?', 'Why does menstruation happen in a cycle?'),
            back: q('Kinh nguyệt là bình thường, chu kì mỗi người khác nhau. Khoảng hai tuần sau rụng trứng, nếu không có thai, progesterone giảm và niêm mạc bong ra. Đau nhiều hay lo lắng: nói với người lớn tin cậy hoặc bác sĩ.', 'Periods are normal and cycles differ. About two weeks after ovulation, if there is no pregnancy, progesterone falls and the lining sheds. Severe pain or worry: tell a trusted adult or a doctor.') },
          { id: 'rp-health', front: q('Nêu 3 nguyên tắc tránh thai cơ bản.', 'Name the 3 basic principles of contraception.'),
            back: q('Ngăn trứng chín và rụng; ngăn tinh trùng gặp trứng; chống sự làm tổ của phôi ở tử cung.', 'Prevent ovulation; block sperm from meeting an egg; prevent embryo implantation in the uterus.') },
          { id: 'rp-teen-care', front: q('Học sinh tuổi vị thành niên tự bảo vệ sức khoẻ và ranh giới cơ thể bằng cách nào?', 'How do adolescents protect their health and bodily boundaries?'),
            back: q('Giữ vệ sinh, hiểu đúng về tuổi dậy thì. Không ai được chạm vào vùng kín hay bắt con giữ bí mật; khi bác sĩ khám thì có người lớn con tin cậy ở bên. Có chuyện thì không phải lỗi của con: kể ngay với người lớn hoặc gọi 111.', 'Keep clean and learn the facts about puberty. Nobody may touch your private parts or make you keep it secret; for a doctor’s exam, a trusted adult stays with you. If something happens, it is not your fault: tell an adult at once or call 111.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-reproduction", [
 {
  "q": "b8-rp-a1",
  "img": "teenage-student-school",
  "h": 225,
  "alt": {
   "vi": "Một học sinh mặc áo trắng, thắt cà vạt đỏ, đeo ba lô, đang đi bộ trên lối đi giữa hai hàng cây.",
   "en": "A student in a white shirt and red tie, wearing a backpack, walks along a path between two rows of trees."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
