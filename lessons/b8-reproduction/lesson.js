/* b8-reproduction - Human reproduction (Science 8, Chapter VII, Lesson 40, SGK KHTN 8 KNTT pp. 165-169).
 * Original, scientific, age-appropriate text, schematic SVG diagrams and questions.
 * Reuses drawing helpers from lessons/b8-reproduction/widgets.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-reproduction/life-cycle-lab'].model, D = M.draw, C = M.colors;
  var pic = D.pic, lab = D.lab, box = D.box;
  var INK = C.ink, MUTED = C.muted, BLUE = C.blue, PINK = C.pink, GREEN = C.green, ORANGE = C.orange, PURPLE = C.purple, TEAL = C.teal;

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  var picHook = D.fertSvg('fertilization');
  var picMale = D.organsSvg('male');
  var picFemale = D.organsSvg('female');
  var picFert = D.fertSvg('fertilization');
  var picImplant = D.fertSvg('implantation');
  var picCycleMens = D.cycleSvg(false);
  var picCyclePreg = D.cycleSvg(true);

  var picHormoneReproLink = pic(
    box(20, 12, 360, 104, PURPLE, '#f5f3ff') +
    lab(200, 38, 'Hệ nội tiết', 'Endocrine system', PURPLE, 22) +
    lab(200, 86, 'Estrogen và progesterone', 'Oestrogen and progesterone', INK, 22) +
    arrow(200, 117, 200, 136, PURPLE, 3) +
    box(20, 138, 360, 104, PINK, '#fff1f2') +
    lab(200, 164, 'Tử cung', 'Uterus', PINK, 22) +
    lab(200, 212, 'Niêm mạc chuẩn bị đón phôi', 'Lining prepares for the embryo', INK, 22) +
    arrow(200, 243, 200, 262, PINK, 3) +
    box(20, 264, 360, 104, '#dc2626', '#fef2f2') +
    lab(200, 290, 'Nhau thai', 'Placenta', '#dc2626', 22) +
    lab(200, 338, 'Trao đổi chất giữa mẹ và thai', 'Exchange between mother and fetus', INK, 22), 379);

  var picSafeTeen = pic(
    box(14, 20, 180, 174, TEAL, '#f0fdfa') +
    lab(104, 60, 'Vệ sinh & kiến thức', 'Hygiene & knowledge', TEAL, 18) +
    lab(104, 102, 'hiểu thay đổi', 'know puberty', INK, 18) +
    lab(104, 136, 'tuổi dậy thì', 'changes clearly', INK, 18) +
    box(206, 20, 180, 174, GREEN, '#f0fdf4') +
    lab(296, 60, 'An toàn vị thành niên', 'Adolescent safety', GREEN, 18) +
    lab(296, 102, 'tôn trọng ranh giới', 'respect boundaries', INK, 18) +
    lab(296, 136, 'phòng bệnh lây truyền', 'prevent STIs', INK, 18) +
    lab(200, 220, 'Chủ động bảo vệ sức khoẻ sinh sản', 'Protect reproductive health proactively', INK, 18), 242);

  var mapPic = pic(
    '<rect x="74" y="10" width="252" height="46" rx="18" fill="#ffe4e6" stroke="' + PINK + '" stroke-width="3.5"/>' +
    T(200, 40, 'SINH SẢN Ở NGƯỜI', 'HUMAN REPRODUCTION', { size: 19, weight: 800, fill: '#881337' }) +
    box(12, 74, 182, 108, BLUE, '#eff6ff') +
    lab(103, 106, 'Hệ sinh dục', 'Reproductive organs', BLUE, 18) +
    lab(103, 138, 'nam: tinh trùng', 'male: sperm', INK, 18) +
    lab(103, 166, 'nữ: trứng, tử cung', 'female: egg, uterus', INK, 18) +
    box(206, 74, 182, 108, PURPLE, '#f5f3ff') +
    lab(297, 106, 'Thụ tinh & thụ thai', 'Fertilize & implant', PURPLE, 18) +
    lab(297, 138, 'ống dẫn trứng: hợp tử', 'oviduct: zygote', INK, 18) +
    lab(297, 166, 'tử cung: phôi làm tổ', 'uterus: embryo', INK, 18) +
    box(12, 198, 376, 102, GREEN, '#f0fdf4') +
    lab(200, 232, 'Chu kì kinh nguyệt & sức khoẻ vị thành niên', 'Menstrual cycle & adolescent health', GREEN, 18) +
    lab(200, 268, 'estrogen, progesterone · vệ sinh · an toàn', 'hormones · hygiene · safety', INK, 18), 316);

  KL.registerLesson({
    id: 'b8-reproduction',
    version: 2,
    minutes: 30,
    summary: q('Thụ tinh và thụ thai khác nhau ở chỗ nào? Vì sao hiểu đúng cơ chế sinh sản lại giúp bảo vệ sức khoẻ ở tuổi vị thành niên?',
      'How do fertilization and implantation differ? Why does understanding human reproduction protect adolescent health?'),

    terms: [
      { vi: 'tinh hoàn', en: 'testis (plural: testes)', note: q('nằm trong bìu (~35 °C), sản sinh tinh trùng và hormone nam', 'in the scrotum (~35 °C); produces sperm and male hormones') },
      { vi: 'buồng trứng', en: 'ovary (plural: ovaries)', note: q('sản sinh trứng và tiết hormone sinh dục nữ', 'produces eggs and female sex hormones') },
      { vi: 'thụ tinh', en: 'fertilization', note: q('một tinh trùng kết hợp với một trứng tạo thành hợp tử ở ống dẫn trứng', 'one sperm fusing with one egg in the oviduct to form a zygote') },
      { vi: 'thụ thai', en: 'implantation', note: q('phôi bám vào niêm mạc tử cung làm tổ và tạo nhau thai', 'the embryo embedding in the uterine lining and forming the placenta') },
      { vi: 'kinh nguyệt', en: 'menstruation', note: q('niêm mạc tử cung bong ra theo chu kì khi trứng không được thụ tinh', 'periodic shedding of the uterine lining when an egg is unfertilized') },
      { vi: 'nhau thai', en: 'placenta', note: q('cơ quan trao đổi chất giữa máu mẹ và thai nhi', 'organ exchanging nutrients and gases between mother and foetus') }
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
        scenario: q('Nhiều người hay gọi chung quá trình tinh trùng gặp trứng và quá trình phôi làm tổ trong tử cung là một. Thật ra hai mốc này diễn ra ở hai vị trí khác nhau.',
          'Many people lump together sperm meeting an egg and the embryo implanting in the uterus. In fact, they happen in two different places.'),
        figure: { svg: picHook, alt: q('Sơ đồ 4 bước từ rụng trứng, thụ tinh ở ống dẫn trứng, phân cắt thành phôi đến thụ thai ở tử cung.', '4-step diagram from ovulation and fertilization in the oviduct to cleavage and implantation in the uterus.') },
        prompt: q('Sự thụ tinh (tinh trùng kết hợp với trứng tạo hợp tử) diễn ra ở đâu?', 'Where does fertilization (a sperm fusing with an egg to form a zygote) normally happen?'),
        options: [
          { text: q('Ở ống dẫn trứng', 'In the oviduct (fallopian tube)') },
          { text: q('Bên trong buồng trứng', 'Inside the ovary') },
          { text: q('Ngay tại niêm mạc tử cung', 'Right on the uterine lining') },
          { text: q('Ở bàng quang', 'In the urinary bladder') }
        ],
        answer: 0,
        reveal: q('**Thụ tinh** diễn ra ở **ống dẫn trứng**, nơi chỉ một tinh trùng kết hợp với một trứng tạo thành hợp tử. Sau đó hợp tử phân cắt thành phôi, di chuyển về **tử cung** bám vào niêm mạc để làm tổ — đó mới là **thụ thai**.',
          '**Fertilization** happens in the **oviduct**, where one sperm fuses with one egg to form a zygote. The zygote then divides into an embryo and travels to the **uterus** to embed in the lining — that is **implantation**.')
      },

      explore: {
        intro: q('Trong phòng thí nghiệm, con xem cấu tạo sơ lược của hệ sinh dục nam và nữ, đi qua 4 bước từ rụng trứng tới thụ thai, rồi so sánh chu kì kinh nguyệt khi trứng không thụ tinh và khi có thụ thai.',
          'In the lab, inspect the schematic male and female organs, step through the 4 stages from ovulation to implantation, and compare the 28-day cycle with and without fertilization.'),
        widget: 'b8-reproduction/life-cycle-lab',
        tasks: [
          { id: 'organs', auto: true, text: q('Ở tab **Hệ sinh dục**, bấm xem cả hai hệ nam và nữ để đối chiếu cơ quan tạo giao tử.', 'In **Organs**, view both male and female systems to compare gamete-making organs.') },
          { id: 'fert', auto: true, text: q('Ở tab **Thụ tinh & thụ thai**, bấm bước **2. Thụ tinh** và ghi nhớ vị trí xảy ra.', 'In **Fertilize & implant**, select **2. Fertilization** and note where it occurs.') },
          { id: 'implant', auto: true, text: q('Bấm tiếp bước **4. Thụ thai** để xem phôi bám vào đâu và tạo cơ quan gì.', 'Select **4. Implantation** to see where the embryo embeds.') },
          { id: 'cycle', auto: true, text: q('Ở tab **Chu kì kinh nguyệt**, so sánh hai trường hợp trứng không thụ tinh và được thụ tinh.', 'In **Cycle**, compare unfertilized and fertilized outcomes.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Hệ sinh dục đảm nhiệm chức năng duy trì nòi giống. Ta tìm hiểu cấu tạo cơ bản của hai hệ, phân biệt thụ tinh với thụ thai, rồi xem vai trò của hormone trong chu kì kinh nguyệt.',
            'The reproductive system continues the species. Let us inspect both systems, distinguish fertilization from implantation, and see how hormones guide the menstrual cycle.') },
          { type: 'chain', title: q('Hệ sinh dục nam và nữ', 'Male and female reproductive systems'), items: [
            { svg: picMale, alt: q('Sơ đồ hệ sinh dục nam: tinh hoàn trong bìu khoảng 35 độ C, mào tinh, ống dẫn tinh, túi tinh và tuyến tiền liệt.', 'Schematic male system: testes in scrotum ~35 °C, epididymis, vas deferens, seminal vesicles and prostate.'),
              text: q('Ở nam, **tinh hoàn** nằm trong bìu (~35 °C) sản sinh tinh trùng; mào tinh, ống dẫn tinh và tuyến phụ tạo tinh dịch.', 'In males, **testes** in the scrotum (~35 °C) make sperm; ducts and glands mature and carry it.') },
            { svg: picFemale, alt: q('Sơ đồ hệ sinh dục nữ: buồng trứng tạo trứng, ống dẫn trứng là nơi thụ tinh, tử cung nuôi thai nhi.', 'Schematic female system: ovaries make eggs, oviducts are where fertilization occurs, uterus hosts the foetus.'),
              text: q('Ở nữ, **buồng trứng** tạo trứng, **ống dẫn trứng** là nơi thụ tinh, **tử cung** nuôi dưỡng thai nhi.', 'In females, **ovaries** produce eggs, **oviducts** host fertilization, and the **uterus** nourishes the foetus.') }
          ] },
          { type: 'check', question: { id: 'b8-rp-c1', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao hai tinh hoàn ở nam lại nằm trong bìu bên ngoài khoang bụng?', 'Why are the testes located inside the scrotum outside the abdominal cavity?'),
            options: [
              { text: q('Giữ nhiệt độ ~35 °C để tạo tinh trùng', 'Keeps ~35 °C for making sperm'), correct: true, feedback: q('Nhiệt độ trong khoang bụng khoảng 37 °C quá cao cho sự tạo tinh trùng; bìu giúp mát hơn khoảng 2 °C.', 'Core body temperature (~37 °C) is too warm for sperm production; the scrotum keeps testes near 35 °C.') },
              { text: q('Vì khoang bụng không còn chỗ chứa thêm cơ quan', 'Because the belly has no room left for any organ'), feedback: q('Lí do sinh học chính là điều kiện nhiệt độ (~35 °C) thích hợp cho việc sản sinh tinh trùng.', 'The biological reason is temperature regulation (~35 °C) for healthy sperm formation.') },
              { text: q('Để tinh hoàn lọc nước tiểu thay cho thận', 'So the testes can filter urine instead of the kidneys'), feedback: q('Lọc máu tạo nước tiểu là việc của thận thuộc hệ bài tiết, không liên quan tinh hoàn.', 'Filtering blood to make urine is the kidneys\' job in the excretory system.') }
            ],
            explain: q('Nhiệt độ thích hợp cho sự sản sinh tinh trùng là khoảng 35 °C, thấp hơn thân nhiệt trung tâm (~37 °C).', 'Sperm production works best near 35 °C, slightly cooler than core body temperature (~37 °C).') } },
          { type: 'chain', title: q('Phân biệt thụ tinh và thụ thai', 'Fertilization vs implantation'), items: [
            { svg: picFert, alt: q('Sơ đồ bước thụ tinh tại ống dẫn trứng: một tinh trùng kết hợp một trứng tạo hợp tử.', 'Diagram of fertilization in the oviduct: one sperm fuses with one egg to form a zygote.'),
              text: q('**Thụ tinh** xảy ra ở ống dẫn trứng: chỉ một tinh trùng kết hợp với một trứng tạo thành **hợp tử**.', '**Fertilization** occurs in the oviduct: one sperm fuses with one egg to form a **zygote**.') },
            { svg: picImplant, alt: q('Sơ đồ bước thụ thai tại niêm mạc tử cung: phôi bám vào niêm mạc làm tổ và tạo nhau thai.', 'Diagram of implantation in the uterus: the embryo embeds in the uterine lining and forms the placenta.'),
              text: q('Phôi bám vào niêm mạc tử cung làm tổ và tạo **nhau thai** — đó là **thụ thai**.', 'The embryo embeds in the uterine lining and forms the **placenta** — **implantation**.') }
          ] },
          { type: 'chain', title: q('Chu kì kinh nguyệt và bảo vệ sức khoẻ', 'Menstrual cycle and reproductive health'), items: [
            { svg: picCycleMens, alt: q('Vòng chu kì 28 ngày: rụng trứng khoảng ngày 14; nếu không thụ tinh, niêm mạc tử cung bong ra gây kinh nguyệt.', '28-day cycle: ovulation around day 14; if unfertilized, the uterine lining sheds as menstruation.'),
              text: q('**Estrogen** làm niêm mạc tử cung dày lên; nếu không thụ tinh, **progesterone** giảm gây **kinh nguyệt**.', '**Oestrogen** thickens the uterine lining; without fertilization, **progesterone** drops and triggers **menstruation**.') },
            { svg: picCyclePreg, alt: q('Khi có thụ tinh, progesterone được duy trì giúp niêm mạc tử cung tiếp tục dày lên để nuôi phôi.', 'When fertilized, progesterone stays high to keep the uterine lining thick for the embryo.'),
              text: q('Nếu có thụ tinh, **progesterone** được duy trì để giữ niêm mạc nuôi phôi nên không có kinh nguyệt.', 'If fertilized, **progesterone** stays high to keep the lining for the embryo, so menstruation stops.') },
            { svg: picSafeTeen, alt: q('Hai nguyên tắc sức khoẻ sinh sản vị thành niên: hiểu đúng kiến thức dậy thì, giữ vệ sinh và tôn trọng ranh giới an toàn.', 'Two pillars of adolescent reproductive health: accurate puberty knowledge and hygiene, plus safe boundaries and STI prevention.'),
              text: q('Giữ vệ sinh, hiểu tuổi dậy thì, tránh mang thai sớm và phòng bệnh lây qua đường sinh dục.', 'Keep good hygiene, understand puberty, avoid teen pregnancy and prevent sexually transmitted infections.') }
          ] },
          { type: 'check', question: { id: 'b8-rp-c2', type: 'mcq', kind: 'explain',
            prompt: q('Điều gì trực tiếp dẫn đến hiện tượng kinh nguyệt ở phụ nữ không mang thai?', 'What directly triggers menstruation in a non-pregnant woman?'),
            options: [
              { text: q('Progesterone giảm làm niêm mạc tử cung bong', 'Progesterone drops and the lining sheds'), correct: true, feedback: q('Khoảng 14 ngày sau rụng trứng, nếu không thụ tinh thì thể vàng tiêu giảm, progesterone giảm làm niêm mạc tử cung bong ra.', 'About 14 days after ovulation without fertilization, progesterone drops and the thickened lining sheds.') },
              { text: q('Trứng đã thụ tinh và đang bám chặt vào tử cung', 'An egg is fertilized and firmly embedded in the uterus'), feedback: q('Khi mang thai, progesterone được duy trì nên niêm mạc không bong ra.', 'During pregnancy, progesterone stays high so the lining is kept, not shed.') },
              { text: q('Buồng trứng ngừng hoạt động hoàn toàn suốt đời', 'The ovaries stop working permanently for life'), feedback: q('Kinh nguyệt là chu kì bình thường lặp lại khi buồng trứng hoạt động ở tuổi sinh sản.', 'Menstruation is a normal recurring cycle during reproductive years.') }
            ],
            explain: q('Khi trứng không thụ tinh, nồng độ progesterone giảm làm lớp niêm mạc tử cung dày xốp bong ra theo chu kì.', 'Without fertilization, falling progesterone causes the thickened uterine lining to shed periodically.') } }
        ]
      },

      summary: {
        figure: { svg: mapPic, alt: q('Bản đồ bài Sinh sản ở người: hệ sinh dục nam và nữ, thụ tinh ở ống dẫn trứng, thụ thai ở tử cung, chu kì kinh nguyệt và bảo vệ sức khoẻ.', 'Map of human reproduction: male and female systems, fertilization in oviduct, implantation in uterus, menstrual cycle and health.'),
          caption: q('Cả bài Sinh sản ở người trong một hình.', 'The whole human reproduction lesson in one map.') },
        keyPoints: [
          { svg: picMale, alt: q('Cơ quan sinh dục nam: tinh hoàn, ống dẫn tinh, tuyến phụ.', 'Male reproductive organs: testes, ducts, glands.'),
            text: q('Tinh hoàn (trong bìu ~35 °C) sản sinh tinh trùng và hormone nam.', 'Testes (in scrotum ~35 °C) produce sperm and male hormones.') },
          { svg: picFemale, alt: q('Cơ quan sinh dục nữ: buồng trứng, ống dẫn trứng, tử cung.', 'Female reproductive organs: ovaries, oviducts, uterus.'),
            text: q('Buồng trứng tạo trứng, ống dẫn trứng thụ tinh, tử cung nuôi thai.', 'Ovaries make eggs, oviducts fertilize, uterus hosts the foetus.') },
          { svg: picImplant, alt: q('Phân biệt thụ tinh ở ống dẫn trứng và thụ thai ở tử cung.', 'Fertilization in oviduct vs implantation in uterus.'),
            text: q('Thụ tinh ở ống dẫn trứng; thụ thai ở tử cung.', 'Fertilization occurs in the oviduct; implantation in the uterus.') },
          { svg: picSafeTeen, alt: q('Bảo vệ sức khoẻ sinh sản vị thành niên.', 'Protecting adolescent reproductive health.'),
            text: q('Hiểu chu kì kinh nguyệt và bảo vệ sức khoẻ sinh sản.', 'Understand the menstrual cycle and protect reproductive health.') }
        ],
        links: [
          { lesson: 'b8-hormones', note: q('Tuyến sinh dục (tinh hoàn, buồng trứng) thuộc hệ nội tiết, tiết hormone điều hoà tuổi dậy thì và chu kì kinh nguyệt.', 'Gonads (testes, ovaries) are endocrine glands whose hormones guide puberty and the menstrual cycle.') },
          { lesson: 'b8-circulation', note: q('Nhau thai là cầu nối giúp máu mẹ trao đổi chất dinh dưỡng, oxygen và chất thải cho thai nhi phát triển.', 'The placenta links mother and foetus so blood can exchange nutrients, oxygen and waste.') },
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
              { text: q('Ống dẫn tinh', 'Vas deferens'), bucket: 'male', feedback: q('Ống dẫn tinh đưa tinh trùng từ mào tinh tới túi tinh.', 'The vas deferens carries sperm toward the seminal vesicles.') },
              { text: q('Ống dẫn trứng', 'Oviduct'), bucket: 'female', feedback: q('Ống dẫn trứng đón trứng rụng và là nơi xảy ra thụ tinh.', 'The oviduct catches the egg and is the site of fertilization.') },
              { text: q('Tử cung', 'Uterus'), bucket: 'female', feedback: q('Tử cung là nơi phôi làm tổ và thai nhi phát triển.', 'The uterus hosts the implanting embryo and developing foetus.') },
              { text: q('Tuyến tiền liệt', 'Prostate gland'), bucket: 'male', feedback: q('Tuyến tiền liệt tiết dịch hoà với tinh trùng thành tinh dịch.', 'The prostate secretes fluid mixed with sperm to form semen.') }
            ],
            explain: q('Hệ sinh dục nam sản sinh và dẫn tinh trùng; hệ sinh dục nữ sản sinh trứng, đón thụ tinh và nuôi dưỡng thai nhi.', 'Male organs make and deliver sperm; female organs make eggs, host fertilization and nourish the foetus.') },

          { id: 'b8-rp-p2', type: 'mcq', kind: 'explain',
            prompt: q('Cơ quan nào của hệ sinh dục nữ là nơi phôi làm tổ và thai nhi phát triển đến khi sinh?', 'Which female reproductive organ is where the embryo implants and the foetus develops?'),
            options: [
              { text: q('Tử cung', 'Uterus'), correct: true, feedback: q('Niêm mạc tử cung dày, giàu mạch máu giúp phôi làm tổ và hình thành nhau thai.', 'The thick, blood-rich uterine lining supports implantation and placenta formation.') },
              { text: q('Buồng trứng', 'Ovary'), feedback: q('Buồng trứng chỉ sản sinh trứng và hormone, không nuôi thai nhi.', 'Ovaries produce eggs and hormones, not the growing foetus.') },
              { text: q('Ống dẫn trứng', 'Oviduct'), feedback: q('Ống dẫn trứng là nơi thụ tinh, sau đó phôi di chuyển xuống tử cung.', 'Fertilization happens in the oviduct, then the embryo moves down to the uterus.') }
            ],
            explain: q('Tử cung có thành cơ dày và lớp niêm mạc giàu mạch máu để bảo vệ, nuôi dưỡng thai nhi.', 'The uterus has muscular walls and a rich lining to protect and nourish the foetus.') },

          { id: 'b8-rp-p3', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói: "Có hàng triệu tinh trùng tiếp cận nên hàng chục tinh trùng cùng chui vào một trứng để thụ tinh." Hà sai ở đâu?', 'Ha says: "Because millions of sperm arrive, dozens of sperm fuse with one egg during fertilization." Where is she wrong?'),
            options: [
              { text: q('Chỉ một tinh trùng kết hợp một trứng', 'Only one sperm fuses with one egg'), correct: true, feedback: q('Dù nhiều tinh trùng tiếp cận nhưng chỉ duy nhất một tinh trùng kết hợp với một trứng.', 'Even though many sperm reach the egg, only a single sperm fuses with it.') },
              { text: q('Trứng tự biến thành hợp tử không cần tinh trùng', 'The egg becomes a zygote without any sperm'), feedback: q('Thụ tinh là sự kết hợp giữa một tinh trùng và một trứng.', 'Fertilization requires one sperm fusing with one egg.') },
              { text: q('Tinh trùng không bao giờ đi vào được ống dẫn trứng', 'Sperm can never reach the oviduct at all'), feedback: q('Tinh trùng bơi qua tử cung lên ống dẫn trứng để gặp trứng.', 'Sperm swim through the uterus up into the oviduct to meet the egg.') }
            ],
            explain: q('Mỗi lần thụ tinh chỉ có đúng một tinh trùng kết hợp với một trứng tạo thành một hợp tử.', 'Each fertilization involves exactly one sperm fusing with one egg to form one zygote.') },

          { id: 'b8-rp-p4', type: 'order', kind: 'explain',
            prompt: q('Xếp đúng thứ tự các giai đoạn từ khi trứng rụng đến khi thụ thai.', 'Put the stages from ovulation to implantation in the right order.'),
            items: [
              { text: q('Trứng chín rụng khỏi buồng trứng', 'Mature egg leaves the ovary') },
              { text: q('Thụ tinh ở ống dẫn trứng tạo hợp tử', 'Fertilization in oviduct forms zygote') },
              { text: q('Hợp tử phân cắt thành phôi khi di chuyển về tử cung', 'Zygote divides into embryo moving to uterus') },
              { text: q('Phôi bám niêm mạc tử cung làm tổ (thụ thai)', 'Embryo embeds in uterine lining (implantation)') }
            ],
            wrongFeedback: q('Con nhớ: rụng trứng → thụ tinh ở ống dẫn trứng → phân cắt thành phôi → thụ thai ở tử cung.', 'Remember: ovulation → fertilization in oviduct → cleavage into embryo → implantation in uterus.'),
            explain: q('Thụ tinh xảy ra trước ở ống dẫn trứng; vài ngày sau phôi mới về tử cung để thụ thai.', 'Fertilization occurs first in the oviduct; days later the embryo implants in the uterus.') },

          { id: 'b8-rp-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu phôi đã tạo thành nhưng không bám được vào niêm mạc tử cung để làm tổ thì có xảy ra thụ thai không?', 'If an embryo forms but cannot embed in the uterine lining, does implantation (pregnancy) occur?'),
            options: [
              { text: q('Không, vì thụ thai đòi hỏi phôi phải bám làm tổ', 'No, because implantation requires the embryo to embed'), correct: true, feedback: q('Thụ tinh mới tạo ra hợp tử; chỉ khi phôi bám vào niêm mạc tử cung mới gọi là thụ thai.', 'Fertilization only creates a zygote; pregnancy begins when the embryo implants in the uterus.') },
              { text: q('Có, vì cứ có hợp tử là đã thụ thai xong', 'Yes, because forming a zygote already completes implantation'), feedback: q('Hợp tử chưa bám làm tổ thì không thể tạo nhau thai để phát triển thành thai nhi.', 'Without implanting, no placenta can form to nourish the embryo.') },
              { text: q('Có, vì phôi sẽ quay ngược lại buồng trứng để lớn lên', 'Yes, because the embryo swims back to the ovary to grow'), feedback: q('Buồng trứng không phải nơi nuôi phôi; chỉ niêm mạc tử cung mới có cấu tạo phù hợp.', 'Ovaries cannot nourish an embryo; only the uterine lining is built for that.') }
            ],
            explain: q('Thụ tinh và thụ thai là hai bước nối tiếp: thụ tinh tạo hợp tử, thụ thai là phôi làm tổ ở tử cung.', 'Fertilization and implantation are distinct consecutive steps.') },

          { id: 'b8-rp-p6', type: 'mcq', kind: 'explain',
            prompt: q('Nguyên tắc chung của các biện pháp tránh thai là gì?', 'What is the general principle behind contraception methods?'),
            options: [
              { text: q('Ngăn trứng rụng, ngăn tinh trùng gặp trứng hoặc chống làm tổ', 'Prevent ovulation, block sperm meeting egg, or prevent implantation'), correct: true, feedback: q('Mỗi biện pháp tác động vào một trong ba khâu này để tránh mang thai ngoài ý muốn.', 'Each method targets one of those three steps to prevent unintended pregnancy.') },
              { text: q('Làm ngừng hoạt động của hệ tuần hoàn trong vài ngày', 'Stop blood circulation for a few days'), feedback: q('Hệ tuần hoàn hoạt động liên tục để duy trì sự sống, không liên quan cơ chế tránh thai.', 'Blood circulation runs continuously for life and is never stopped.') },
              { text: q('Chỉ cần uống thật nhiều nước lọc sau mỗi bữa ăn', 'Simply drinking plenty of plain water after meals'), feedback: q('Nước lọc tốt cho cơ thể nhưng hoàn toàn không phải biện pháp tránh thai.', 'Drinking water is healthy but has no contraceptive effect.') }
            ],
            explain: q('Ba nguyên tắc tránh thai: ngăn trứng chín và rụng, ngăn tinh trùng gặp trứng, hoặc chống sự làm tổ của phôi.', 'Three contraception principles: prevent ovulation, block fertilization, or prevent implantation.') }
        ]
      },

      apply: {
        intro: q('Hiểu đúng khoa học về sinh sản giúp học sinh lớp 8 chăm sóc cơ thể ở tuổi dậy thì và tự bảo vệ bản thân an toàn.',
          'Accurate science on human reproduction helps grade 8 students care for their bodies during puberty and stay safe.'),
        questions: [
          { id: 'b8-rp-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao mang thai ở lứa tuổi vị thành niên gây nhiều nguy cơ cho sức khoẻ và tương lai?', 'Why does adolescent pregnancy carry high health and life risks?'),
            options: [
              { text: q('Cơ thể chưa hoàn thiện, dễ sinh non', 'Body not mature yet; higher preterm risk'), correct: true, feedback: q('Ở tuổi vị thành niên cơ thể vẫn đang lớn nên nguy cơ sảy thai, sinh non, băng huyết cao và gián đoạn việc học.', 'Because the body is still maturing, risks of miscarriage, preterm birth and schooling disruption are high.') },
              { text: q('Không có nguy cơ nào nếu ăn thêm nhiều rau xanh', 'There are no risks at all if you eat extra vegetables'), feedback: q('Dinh dưỡng tốt không thay thế được sự trưởng thành hoàn thiện của tử cung và cơ thể.', 'Good diet cannot replace full physical maturity of the uterus and body.') },
              { text: q('Chỉ ảnh hưởng tới chiều cao của bố mẹ', 'It only affects the parents\' height'), feedback: q('Nguy cơ trực tiếp tác động lên sức khoẻ người mẹ vị thành niên và thai nhi.', 'The direct risks impact the adolescent mother and the baby.') }
            ],
            explain: q('Tránh mang thai ở tuổi vị thành niên là bảo vệ sức khoẻ thể chất, tinh thần và cơ hội học tập.', 'Preventing adolescent pregnancy protects physical health, wellbeing and education.') },

          { id: 'b8-rp-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picHormoneReproLink, alt: q('Sơ đồ nối ba hệ: hệ nội tiết tiết estrogen và progesterone làm dày niêm mạc tử cung đón phôi, rồi nhau thai nối với tuần hoàn máu mẹ nuôi thai.', 'Bridge diagram: endocrine hormones thicken the uterine lining for the embryo, and the placenta links with maternal blood circulation to nourish the foetus.') },
            prompt: q('Nhìn sơ đồ nối nội tiết, sinh sản và tuần hoàn. Nhau thai giúp thai nhi phát triển bằng cách nào?', 'Look at the bridge diagram linking hormones, reproduction and circulation. How does the placenta help the foetus grow?'),
            options: [
              { text: q('Trao đổi chất dinh dưỡng, oxygen và chất thải qua máu mẹ', 'Exchanges nutrients, oxygen and waste with the mother\'s blood'), correct: true, feedback: q('Nhau thai làm cầu nối trao đổi chất giữa hệ tuần hoàn mẹ và thai nhi mà không trộn lẫn trực tiếp hai dòng máu.', 'The placenta exchanges nutrients, gases and wastes between maternal and foetal blood.') },
              { text: q('Tự sản xuất ánh sáng giúp thai nhi quang hợp', 'Produces sunlight so the foetus can photosynthesise'), feedback: q('Người không quang hợp; thai nhi nhận glucose và oxygen từ máu mẹ qua nhau thai.', 'Humans do not photosynthesise; the foetus gets nutrients and oxygen via the placenta.') },
              { text: q('Thay thế toàn bộ bộ xương của người mẹ', 'Replaces the mother\'s entire skeleton'), feedback: q('Nhau thai là cơ quan trao đổi chất tạm thời trong tử cung khi mang thai.', 'The placenta is a temporary exchange organ inside the uterus during pregnancy.') }
            ],
            explain: q('Hệ nội tiết chuẩn bị tử cung, hệ sinh dục đón phôi làm tổ, còn hệ tuần hoàn qua nhau thai nuôi dưỡng thai nhi.', 'Hormones prepare the uterus, reproduction hosts the embryo, and circulation nourishes the foetus via the placenta.') },

          { id: 'b8-rp-a3', type: 'multi', kind: 'real-world',
            prompt: q('Những việc nào giúp phòng chống các bệnh lây truyền qua đường sinh dục và bảo vệ sức khoẻ vị thành niên?', 'Which actions help prevent sexually transmitted infections and protect adolescent health?'),
            options: [
              { text: q('Giữ vệ sinh cơ thể và cơ quan sinh dục sạch sẽ', 'Maintain clean daily body and genital hygiene'), correct: true, feedback: q('Vệ sinh đúng cách giúp giảm nguy cơ viêm nhiễm đường sinh dục.', 'Proper hygiene lowers the risk of genital infections.') },
              { text: q('Tìm hiểu kiến thức khoa học, trao đổi với bố mẹ hoặc bác sĩ', 'Learn accurate science and talk with parents or doctors'), correct: true, feedback: q('Nguồn thông tin khoa học giúp xử lí đúng các thay đổi tuổi dậy thì.', 'Trusted scientific guidance helps navigate puberty safely.') },
              { text: q('Tôn trọng ranh giới cơ thể, không quan hệ tình dục ở tuổi vị thành niên', 'Respect bodily boundaries and avoid adolescent sexual activity'), correct: true, feedback: q('Giữ an toàn cá nhân giúp phòng tránh cả mang thai ngoài ý muốn lẫn bệnh lây truyền.', 'Safe boundaries prevent both unintended pregnancy and STIs.') },
              { text: q('Giấu kín mọi dấu hiệu bất thường và tự mua thuốc uống', 'Hide unusual symptoms and self-medicate without advice'), feedback: q('Khi có dấu hiệu bất thường cần báo bố mẹ để đi khám bác sĩ, không tự ý dùng thuốc.', 'Always tell a parent and see a doctor for unusual symptoms rather than self-medicating.') }
            ],
            explain: q('Sức khoẻ sinh sản vị thành niên dựa vào vệ sinh đúng, kiến thức khoa học, ranh giới an toàn và khám y tế kịp thời.', 'Adolescent reproductive health relies on hygiene, accurate knowledge, safe boundaries and timely medical care.') },

          { id: 'b8-rp-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Biện pháp tránh thai nào vừa ngăn tinh trùng gặp trứng vừa giúp phòng nhiều bệnh lây truyền qua đường sinh dục?', 'Which contraception method both blocks sperm from meeting an egg and helps protect against many STIs?'),
            options: [
              { text: q('Sử dụng bao cao su đúng cách', 'Using a condom correctly'), correct: true, feedback: q('Bao cao su tạo hàng rào vật lí ngăn tinh trùng gặp trứng và giảm lây truyền mầm bệnh.', 'Condoms create a physical barrier blocking sperm and reducing STI transmission.') },
              { text: q('Chỉ dùng thuốc tránh thai hằng ngày', 'Using daily contraceptive pills alone'), feedback: q('Thuốc tránh thai hằng ngày ngăn trứng chín và rụng nhưng không ngăn được mầm bệnh lây truyền.', 'Daily pills prevent ovulation but do not protect against STIs.') },
              { text: q('Chỉ đặt vòng tránh thai', 'Using an IUD alone'), feedback: q('Vòng tránh thai ngăn thụ thai nhưng không tạo hàng rào phòng bệnh lây truyền qua đường sinh dục.', 'An IUD prevents pregnancy but does not block STIs.') }
            ],
            explain: q('Bao cao su là biện pháp duy nhất trong nhóm trên có tác dụng kép: tránh thai và phòng nhiều bệnh lây truyền qua đường sinh dục.', 'Condoms uniquely provide dual protection against both pregnancy and many STIs.') }
        ],
        mission: q('Con lập một bảng nhỏ 2 cột tóm tắt sự khác nhau giữa **Thụ tinh** và **Thụ thai** (vị trí, diễn biến, kết quả), rồi ghi 3 nguyên tắc tự bảo vệ sức khoẻ tuổi dậy thì.',
          'Make a small 2-column table contrasting **Fertilization** and **Implantation** (where, what happens, result), and list 3 rules for protecting your health during puberty.')
      },

      review: {
        cards: [
          { id: 'rp-organs', front: q('Nêu chức năng chính của tinh hoàn, buồng trứng, ống dẫn trứng và tử cung.', 'State the main roles of testes, ovaries, oviducts and uterus.'),
            back: q('Tinh hoàn tạo tinh trùng; buồng trứng tạo trứng; ống dẫn trứng là nơi thụ tinh; tử cung nuôi dưỡng thai nhi.', 'Testes make sperm; ovaries make eggs; oviducts host fertilization; the uterus nourishes the foetus.') },
          { id: 'rp-fert-implant', front: q('Phân biệt thụ tinh và thụ thai.', 'Distinguish fertilization from implantation.'),
            back: q('Thụ tinh là 1 tinh trùng kết hợp 1 trứng tạo hợp tử ở ống dẫn trứng; thụ thai là phôi bám vào niêm mạc tử cung làm tổ và tạo nhau thai.', 'Fertilization: 1 sperm + 1 egg = zygote in oviduct; implantation: embryo embeds in uterine lining and forms placenta.'),
            figure: { svg: picImplant, alt: q('Sơ đồ 4 bước từ rụng trứng tới thụ thai.', '4-step diagram from ovulation to implantation.') } },
          { id: 'rp-cycle', front: q('Vì sao có hiện tượng kinh nguyệt theo chu kì?', 'Why does menstruation happen in a cycle?'),
            back: q('Estrogen làm niêm mạc tử cung dày lên; nếu trứng không thụ tinh, progesterone giảm khiến niêm mạc bong ra gây kinh nguyệt.', 'Oestrogen thickens the uterine lining; without fertilization, falling progesterone causes the lining to shed.') },
          { id: 'rp-health', front: q('Nêu 3 nguyên tắc tránh thai cơ bản.', 'Name the 3 basic contraception principles.'),
            back: q('Ngăn trứng chín và rụng; ngăn tinh trùng gặp trứng; chống sự làm tổ của phôi ở tử cung.', 'Prevent ovulation; block sperm from meeting an egg; prevent embryo implantation in the uterus.') },
          { id: 'rp-teen-care', front: q('Học sinh tuổi vị thành niên bảo vệ sức khoẻ sinh sản bằng cách nào?', 'How do adolescents protect their reproductive health?'),
            back: q('Giữ vệ sinh cơ quan sinh dục, hiểu kiến thức khoa học tuổi dậy thì, tôn trọng ranh giới an toàn và báo người lớn đi khám khi có dấu hiệu bất thường.', 'Maintain clean hygiene, learn accurate puberty science, respect safe boundaries and see a doctor for unusual symptoms.') }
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
   "vi": "Một học sinh tuổi vị thành niên Việt Nam mặc đồng phục gọn gàng đeo ba lô đi bộ tới trường trên vỉa hè rợp bóng cây.",
   "en": "A smiling Vietnamese teenage student in school uniform and backpack walking along a bright tree-lined sidewalk to school."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
