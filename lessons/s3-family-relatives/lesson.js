/* Lesson: s3-family-relatives — Họ hàng và những ngày kỉ niệm của gia đình (TN&XH 3 · Bài 1) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, t = KL.svg.t;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }

  function person(cx, cy, color) {
    return '<circle cx="' + cx + '" cy="' + (cy - 10) + '" r="10" fill="' + color + '"/>' +
      '<path d="M' + (cx - 14) + ',' + (cy + 14) + ' Q' + cx + ',' + (cy - 2) + ' ' + (cx + 14) + ',' + (cy + 14) + ' Z" fill="' + color + '"/>';
  }

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="222" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="26" y="28" width="164" height="122" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      person(76, 66, BLUE) + person(140, 66, '#3b82f6') +
      t(108, 108, 'BÊN BỐ', 'DAD’S SIDE', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="210" y="28" width="164" height="122" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      person(260, 66, GREEN) + person(324, 66, '#22c55e') +
      t(292, 108, 'BÊN MẸ', 'MOM’S SIDE', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 182, 'CÔ HAY DÌ?', 'AUNT CO OR DI?', { size: 22, weight: 800, fill: ORANGE, anchor: 'middle' }),
      242
    );
  }

  function figChainPaternal() {
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#eff6ff" stroke="#60a5fa" stroke-width="2"/>' +
      person(100, 52, BLUE) + person(300, 52, BLUE) +
      '<line x1="100" y1="74" x2="100" y2="100" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<line x1="300" y1="74" x2="300" y2="100" stroke="' + BLUE + '" stroke-width="3"/>' +
      '<line x1="100" y1="100" x2="300" y2="100" stroke="' + BLUE + '" stroke-width="3"/>' +
      t(200, 58, 'ÔNG BÀ NỘI', 'DAD’S PARENTS', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      t(100, 134, 'BỐ', 'DAD', { size: 20, weight: 800, fill: INK, anchor: 'middle' }) +
      t(296, 134, 'CÔ · CHÚ · BÁC', 'AUNT · UNCLE', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }),
      232
    );
  }

  function figChainMaternal() {
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>' +
      person(100, 52, GREEN) + person(300, 52, GREEN) +
      '<line x1="100" y1="74" x2="100" y2="100" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<line x1="300" y1="74" x2="300" y2="100" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<line x1="100" y1="100" x2="300" y2="100" stroke="' + GREEN + '" stroke-width="3"/>' +
      t(200, 58, 'ÔNG BÀ NGOẠI', 'MOM’S PARENTS', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(100, 134, 'MẸ', 'MOM', { size: 20, weight: 800, fill: INK, anchor: 'middle' }) +
      t(296, 134, 'DÌ · CẬU · BÁC', 'AUNT · UNCLE', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }),
      232
    );
  }

  function figChainDays() {
    return card(
      '<rect x="10" y="10" width="380" height="212" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      '<rect x="34" y="34" width="152" height="92" rx="12" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(110, 72, 'SINH NHẬT', 'BIRTHDAY', { size: 20, weight: 800, fill: ORANGE, anchor: 'middle' }) +
      '<rect x="214" y="34" width="152" height="92" rx="12" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      t(290, 72, 'NGÀY TẾT · GIỖ', 'TET · MEMORIAL', { size: 18, weight: 800, fill: PURPLE, anchor: 'middle' }) +
      t(200, 166, 'LÀM THIỆP · HỎI THĂM', 'CARDS · KIND WORDS', { size: 20, weight: 800, fill: INK, anchor: 'middle' }),
      232
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="26" y="28" width="164" height="86" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(108, 66, 'HỌ NỘI (BỐ)', 'DAD’S SIDE', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      '<rect x="210" y="28" width="164" height="86" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(292, 66, 'HỌ NGOẠI (MẸ)', 'MOM’S SIDE', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="26" y="134" width="348" height="88" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      t(200, 170, 'KỈ NIỆM GIA ĐÌNH · YÊU THƯƠNG', 'SPECIAL DAYS · CARE', { size: 18, weight: 800, fill: ORANGE, anchor: 'middle' }),
      256
    );
  }

  function figConnectHygiene() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>' +
      '<rect x="30" y="34" width="154" height="90" rx="12" fill="#ffffff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(107, 72, 'QUÉT NHÀ', 'SWEEP FLOOR', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      '<rect x="216" y="34" width="154" height="90" rx="12" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      t(293, 72, 'ĐÓN HỌ HÀNG', 'WELCOME KIN', { size: 18, weight: 800, fill: BLUE, anchor: 'middle' }) +
      t(200, 162, 'NHÀ SẠCH ĐÓN NGÀY VUI', 'TIDY HOME FOR GUESTS', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  function figConnectFire() {
    return card(
      '<rect x="10" y="10" width="380" height="202" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>' +
      '<rect x="34" y="34" width="150" height="86" rx="12" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>' +
      t(109, 70, 'NẾN · BẾP', 'CANDLES · STOVE', { size: 18, weight: 800, fill: '#dc2626', anchor: 'middle' }) +
      '<rect x="216" y="34" width="150" height="86" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      t(291, 70, 'NGƯỜI LỚN', 'ADULT HELP', { size: 18, weight: 800, fill: GREEN, anchor: 'middle' }) +
      t(200, 158, 'AN TOÀN NGÀY KỈ NIỆM', 'SAFE CELEBRATION', { size: 18, weight: 800, fill: INK, anchor: 'middle' }),
      222
    );
  }

  KL.registerLesson({
    id: 's3-family-relatives',
    version: 1,
    minutes: 20,
    summary: q(
      'Em gái của bố gọi là cô, còn em gái của mẹ gọi là gì? Con cùng khám phá họ nội, họ ngoại nhé!',
      'Dad’s sister is Aunt Co, so what do we call Mom’s sister? Let’s explore relatives and family days!'
    ),
    terms: [
      { vi: 'Họ nội', en: 'Father’s side (paternal)', note: q('Ông bà sinh ra bố và anh, chị, em ruột của bố.', 'Father’s parents and siblings.') },
      { vi: 'Họ ngoại', en: 'Mother’s side (maternal)', note: q('Ông bà sinh ra mẹ và anh, chị, em ruột của mẹ.', 'Mother’s parents and siblings.') },
      { vi: 'Ngày kỉ niệm gia đình', en: 'Family celebration day', note: q('Những ngày đáng nhớ như sinh nhật, ngày Tết đoàn tụ, ngày giỗ.', 'Special family days such as birthdays, Tet reunions, or memorials.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ông Giáo Vlog', verified: '2026-12-16', title: q('Sơ đồ họ nội, họ ngoại và cách xưng hô', 'Family tree on both sides and what to call relatives'), url: 'https://www.youtube.com/watch?v=PTB37JU5lro' },
      { kind: 'video', lang: 'vi', source: 'Tech12h - Kênh học tập tốt nhất', verified: '2026-12-16', title: q('Họ hàng và những ngày kỉ niệm của gia đình', 'Relatives and family days to remember'), url: 'https://www.youtube.com/watch?v=0qBSnlhBXiE' },
      { kind: 'video', lang: 'vi', source: 'Ông Giáo Vlog', verified: '2026-12-16', title: q('Việc con làm trong ngày kỉ niệm gia đình', 'What you can do on a family day'), url: 'https://www.youtube.com/watch?v=oXjZhq4NH6I' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Sơ đồ gia đình và họ hàng cho trẻ em (EN)', 'Family tree and relatives for kids'), url: search('family tree relatives for kids grade 3') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Những ngày kỉ niệm gia đình (EN)', 'Family celebrations around the world for kids'), url: search('family celebrations for kids') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Dịp Tết, cả nhà Minh quây quần rất vui. Em gái của mẹ sang chúc Tết, Minh định gọi là “cô” giống như gọi em gái của bố.',
          'At Tet, Minh’s relatives gather happily. Mom’s younger sister visits, and Minh is about to call her “Co” just like Dad’s sister.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai nhánh họ hàng bên bố và bên mẹ cùng câu hỏi gọi là cô hay dì.', 'Two branches for Dad’s side and Mom’s side asking whether to say Aunt Co or Aunt Di.')
        },
        prompt: q('Em gái ruột của mẹ thuộc họ nào và thường gọi là gì?', 'Which side is Mom’s younger sister on, and what is she usually called?'),
        options: [
          { text: q('Họ nội và gọi là cô.', 'Father’s side, called Aunt Co.') },
          { text: q('Họ ngoại và gọi là dì.', 'Mother’s side, called Aunt Di.') },
          { text: q('Không thuộc họ hàng vì ở khác nhà.', 'Not a relative because she lives elsewhere.') }
        ],
        answer: 1,
        reveal: q(
          'Em gái ruột của mẹ thuộc **họ ngoại** và thường gọi là **dì**; còn em gái của bố thuộc **họ nội** và gọi là **cô**.',
          'Mom’s younger sister is on the **maternal side** (**Di**), while Dad’s younger sister is on the **paternal side** (**Co**).'
        )
      },
      explore: {
        intro: q('Con hãy xếp 8 thẻ xưng hô quen thuộc vào đúng hai nhánh Họ nội (bên bố) và Họ ngoại (bên mẹ) nhé.', 'Sort all 8 relative cards into the correct Father’s side or Mother’s side branch.'),
        widget: 's3-family-relatives/family-tree',
        tasks: [
          { id: 't-paternal', auto: true, text: q('Xếp đủ 4 thẻ họ nội (bên bố)', 'Sort all 4 dad’s-side relative cards') },
          { id: 't-maternal', auto: true, text: q('Xếp đủ 4 thẻ họ ngoại (bên mẹ)', 'Sort all 4 mom’s-side relative cards') },
          { id: 't-all', auto: true, text: q('Hoàn thành cả sơ đồ họ hàng không nhầm thẻ nào', 'Complete the whole chart with zero mistakes') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Bên bố là **họ nội**, bên mẹ là **họ ngoại**. Mọi thế hệ cùng yêu thương nhau.', 'Dad’s relatives are **paternal**, Mom’s are **maternal**. Families vary in who lives together, yet all share care.') },
          {
            type: 'chain',
            title: q('Họ nội, họ ngoại và ngày kỉ niệm gia đình', 'Both sides of the family and special days'),
            items: [
              {
                svg: figChainPaternal(),
                alt: q('Sơ đồ nhánh họ nội gồm ông bà nội, bố và cô, chú, bác.', 'Diagram of father’s side with paternal grandparents, dad, aunts and uncles.'),
                text: q('Họ nội gồm ông bà nội và cô, chú, bác bên bố.', 'Dad’s side includes paternal grandparents, aunts and uncles.')
              },
              {
                svg: figChainMaternal(),
                alt: q('Sơ đồ nhánh họ ngoại gồm ông bà ngoại, mẹ và dì, cậu, bác.', 'Diagram of mother’s side with maternal grandparents, mom, aunts and uncles.'),
                text: q('Họ ngoại gồm ông bà ngoại và dì, cậu, bác bên mẹ.', 'Mom’s side includes maternal grandparents, aunts and uncles.')
              },
              {
                svg: figChainDays(),
                alt: q('Các ngày kỉ niệm như sinh nhật, ngày Tết, ngày giỗ cùng việc làm thiệp và hỏi thăm.', 'Celebration cards for birthdays, Tet and memorials with making cards and kind greetings.'),
                text: q('Ngày kỉ niệm là dịp con làm thiệp và hỏi thăm người thân.', 'Special days are times to make cards and send kind wishes.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q('**“Họ hàng chỉ là người sống chung nhà.”** Không đúng! Ông bà, cô, chú, cậu, dì dù ở xa vẫn là họ hàng ruột thịt.', '**“Only people in your house are relatives.”** Not true! Grandparents, aunts and uncles living far away are still relatives.')
          },
          {
            type: 'check',
            question: {
              id: 's3fr-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Em trai ruột của mẹ thuộc họ nào và thường được gọi là gì?', 'Which side is Mom’s younger brother on, and what is he called?'),
              options: [
                {
                  text: q('Họ ngoại, gọi là cậu.', 'Mother’s side, called Uncle Cau.'),
                  feedback: q('Đúng rồi! Em trai của mẹ thuộc họ ngoại và gọi là cậu.', 'Right! Mom’s younger brother is on the maternal side and called Cau.'),
                  correct: true
                },
                {
                  text: q('Họ nội, gọi là chú.', 'Father’s side, called Uncle Chu.'),
                  feedback: q('Chú là em trai của bố (họ nội); em trai của mẹ thuộc họ ngoại và gọi là cậu.', 'Chu is Dad’s younger brother; Mom’s younger brother is Cau.'),
                  correct: false
                },
                {
                  text: q('Họ ngoại, gọi là chú.', 'Mother’s side, called Uncle Chu.'),
                  feedback: q('Đúng là họ ngoại nhưng em trai của mẹ thường gọi là cậu, không gọi là chú.', 'Right side, but Mom’s younger brother is called Cau, not Chu.'),
                  correct: false
                }
              ],
              explain: q('Em trai của mẹ thuộc họ ngoại và gọi là cậu; em trai của bố thuộc họ nội và gọi là chú.', 'Mom’s younger brother is maternal (Cau); Dad’s younger brother is paternal (Chu).')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt ba mảng: họ nội bên bố, họ ngoại bên mẹ, và giữ gìn tình cảm vào ngày kỉ niệm gia đình.', 'Summary showing paternal side, maternal side, and caring during family special days.')
        },
        links: [
          {
            lesson: 's3-home-hygiene',
            note: q('Giữ nhà cửa gọn gàng, sạch sẽ giúp buổi họp mặt họ hàng thêm ấm cúng và an toàn.', 'Keeping the home tidy makes family gatherings welcoming and healthy.')
          },
          {
            lesson: 's3-fire-safety',
            note: q('Khi chuẩn bị tiệc, thắp nến hay nấu ăn dịp kỉ niệm, luôn để người lớn phụ trách nguồn lửa.', 'During celebrations with candles or cooking, always let adults handle fire.')
          }
        ],
        keyPoints: [
          { svg: figChainPaternal(), alt: q('Nhánh họ nội bên bố', 'Paternal side'), text: q('Bên bố: ông bà nội, cô, chú.', 'Dad’s side: grandparents, Co, Chu.') },
          { svg: figChainMaternal(), alt: q('Nhánh họ ngoại bên mẹ', 'Maternal side'), text: q('Bên mẹ: ông bà ngoại, dì, cậu.', 'Mom’s side: grandparents, Di, Cau.') },
          { svg: figChainDays(), alt: q('Ngày kỉ niệm gia đình', 'Family days'), text: q('Gửi lời chúc, phụ việc vừa sức.', 'Send wishes, help safely.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3fr-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Bố của bố và mẹ của bố được gọi là gì trong gia đình?', 'What do we call Dad’s father and Dad’s mother?'),
            options: [
              {
                text: q('Ông nội và bà nội.', 'Paternal grandfather and grandmother.'),
                feedback: q('Đúng! Người sinh ra bố là ông nội và bà nội (thuộc họ nội).', 'Right! Dad’s parents are paternal grandparents.'),
                correct: true
              },
              {
                text: q('Ông ngoại và bà ngoại.', 'Maternal grandfather and grandmother.'),
                feedback: q('Ông bà ngoại là người sinh ra mẹ, còn người sinh ra bố là ông bà nội.', 'Maternal grandparents are Mom’s parents, not Dad’s.'),
                correct: false
              },
              {
                text: q('Bác trai và bác gái.', 'Older uncle and older aunt.'),
                feedback: q('Bác là anh, chị của bố hoặc mẹ; người sinh ra bố là ông bà nội.', 'Older siblings of parents are uncles/aunts; Dad’s parents are grandparents.'),
                correct: false
              }
            ],
            explain: q('Ông nội và bà nội là bố mẹ của bố (họ nội).', 'Paternal grandparents are Dad’s parents.')
          },
          {
            id: 's3fr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Nam nói: “Nhà cậu ở tỉnh khác, không ở cùng nhà tớ nên cậu không phải họ hàng của tớ.” Nam hiểu sai ở đâu?', 'Nam says: “My Uncle Cau lives in another province, so he is not my relative.” What is Nam’s mistake?'),
            options: [
              {
                text: q('Họ hàng gắn kết bởi quan hệ ruột thịt, không phụ thuộc khoảng cách.', 'Relatives are family by kinship regardless of distance.'),
                feedback: q('Chính xác! Cậu là em trai của mẹ nên dù ở xa vẫn là họ hàng bên ngoại.', 'Right! Uncle Cau is Mom’s brother, so he is a maternal relative no matter how far away.'),
                correct: true
              },
              {
                text: q('Chỉ khi ở cùng một thành phố thì mới được tính là họ hàng.', 'Only people in the same city count as relatives.'),
                feedback: q('Khoảng cách địa lí không làm thay đổi mối quan hệ họ hàng.', 'Distance never changes family ties.'),
                correct: false
              },
              {
                text: q('Nam nói đúng vì chỉ người sống chung nhà mới là họ hàng.', 'Nam is right because only housemates are relatives.'),
                feedback: q('Người sống chung nhà là gia đình gần, còn họ hàng bao gồm cả ông bà, cô chú, cậu dì ở nơi khác.', 'Relatives include grandparents, aunts and uncles even when they live elsewhere.'),
                correct: false
              }
            ],
            explain: q('Họ hàng nội, ngoại luôn là người thân của mình dù sống gần hay ở xa.', 'Relatives remain part of our family whether they live nearby or far away.')
          },
          {
            id: 's3fr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Dịp sinh nhật bà ngoại, ông bà ở xa nên cả nhà không thể về thăm trực tiếp. Con có thể làm gì để thể hiện sự quan tâm?', 'On maternal grandma’s birthday, she lives far away so you cannot visit in person. How can you show you care?'),
            options: [
              {
                text: q('Gọi điện chúc mừng hoặc vẽ thiệp gửi ảnh cho bà.', 'Call to wish her well or draw a card to send.'),
                feedback: q('Đúng! Lời hỏi thăm và tấm thiệp tự vẽ luôn làm ông bà rất vui.', 'Right! A kind phone call or handmade card makes grandparents feel loved.'),
                correct: true
              },
              {
                text: q('Bỏ qua vì ở xa thì không thể chúc mừng sinh nhật được.', 'Skip it because you cannot wish her from far away.'),
                feedback: q('Dù ở xa, con vẫn có thể gọi điện hoặc gửi lời chúc cùng người lớn.', 'Even from far away, you can call or send warm greetings with an adult.'),
                correct: false
              },
              {
                text: q('Tự bắt xe đi một mình sang nhà bà mà không báo người lớn.', 'Travel alone to Grandma’s house without telling an adult.'),
                feedback: q('Trẻ em tuyệt đối không tự đi xa một mình; rất nguy hiểm.', 'Children must never travel alone; it is unsafe.'),
                correct: false
              }
            ],
            explain: q('Gọi điện hỏi thăm, vẽ thiệp chúc mừng là cách thể hiện tình cảm ấm áp và an toàn khi ở xa.', 'Calling or drawing a card is a warm, safe way to show care from afar.')
          },
          {
            id: 's3fr-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Trong buổi họp mặt cuối năm có 4 người bên họ nội (ông bà nội, cô, chú) và 3 người bên họ ngoại (ông bà ngoại, dì) cùng đến thăm. Tổng cộng có bao nhiêu người họ hàng đến thăm?', 'At a year-end gathering, 4 paternal relatives and 3 maternal relatives visit. How many relatives visit in total?'),
            options: [
              {
                text: q('6 người.', '6 relatives.'),
                feedback: q('Con đếm lại nhé: 4 + 3 = 7 người.', 'Count again: 4 + 3 = 7 relatives.'),
                correct: false
              },
              {
                text: q('7 người.', '7 relatives.'),
                feedback: q('Đúng! 4 người bên họ nội cộng 3 người bên họ ngoại bằng 7 người.', 'Right! 4 paternal plus 3 maternal equals 7 relatives.'),
                correct: true
              },
              {
                text: q('8 người.', '8 relatives.'),
                feedback: q('4 + 3 = 7, chưa tới 8 người.', '4 + 3 = 7, not 8.'),
                correct: false
              }
            ],
            explain: q('Tổng số người họ hàng đến thăm là 4 + 3 = 7 người.', 'Total visiting relatives: 4 + 3 = 7.')
          },
          {
            id: 's3fr-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Giữ vệ sinh xung quanh nhà: trước khi cô chú sang chơi dịp Tết, việc nào vừa sức để con giúp gia đình chuẩn bị?', 'Connecting to Home Hygiene: before relatives visit for Tet, which chore is right for a Grade 3 child to help with?'),
            figure: {
              svg: figConnectHygiene(),
              alt: q('Quét dọn nhà cửa sạch sẽ để đón họ hàng đến chơi dịp kỉ niệm.', 'Sweeping and tidying the home to welcome visiting relatives.')
            },
            options: [
              {
                text: q('Xếp gọn đồ chơi, lau bàn và quét nhà cùng người lớn.', 'Tidy toys, wipe the table, and sweep with adults.'),
                feedback: q('Đúng! Đây là những việc vừa sức, giúp nhà sạch đẹp khi đón khách.', 'Right! These age-appropriate chores keep the home neat for guests.'),
                correct: true
              },
              {
                text: q('Tự trèo lên mái nhà dọn lá cây và lau cửa sổ tầng cao.', 'Climb onto the roof alone to clear leaves and wipe high windows.'),
                feedback: q('Trèo cao rất dễ trượt ngã nguy hiểm; việc đó phải để người lớn làm.', 'Climbing high places risks serious falls; leave that to adults.'),
                correct: false
              },
              {
                text: q('Tự pha hoá chất tẩy rửa mạnh để cọ sàn nhà một mình.', 'Mix strong chemical cleaners alone to scrub the floor.'),
                feedback: q('Hoá chất tẩy rửa có thể gây bỏng da, hại mắt; trẻ em không tự dùng.', 'Strong cleaners can burn skin or eyes; children must not handle them.'),
                correct: false
              }
            ],
            explain: q('Con nên chọn việc vừa sức và an toàn như xếp đồ gọn gàng, lau bàn, quét nhà cùng người lớn.', 'Choose safe, age-appropriate chores like tidying toys, wiping tables, and sweeping.')
          }
        ]
      },
      apply: {
        intro: q('Con hãy áp dụng cách ứng xử lễ phép và an toàn trong những ngày kỉ niệm của gia đình nhé.', 'Apply respectful and safe habits during family celebrations.'),
        questions: [
          {
            id: 's3fr-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Trong buổi tiệc sinh nhật ở nhà, bánh kem có nến cần thắp và bếp đang nấu nước sôi. Con nên làm gì để giữ an toàn?', 'At a home birthday party, cake candles need lighting and water is boiling on the stove. What should you do to stay safe?'),
            options: [
              {
                text: q('Để người lớn châm nến, giữ khoảng cách với bếp nóng và phụ bưng khăn giấy.', 'Let adults light candles, stay away from the hot stove, and help pass napkins.'),
                feedback: q('Đúng! Tránh xa nguồn lửa, nước sôi và chỉ làm việc an toàn là khuyến cáo phòng chống bỏng.', 'Right! Staying clear of fire and hot water prevents burns.'),
                correct: true
              },
              {
                text: q('Tự lấy bật lửa châm nến thật nhanh trước khi người lớn vào phòng.', 'Grab a lighter and light the candles quickly before adults arrive.'),
                feedback: q('Trẻ em không tự dùng bật lửa, diêm để tránh bỏng và nguy cơ cháy nổ.', 'Children must not use lighters or matches to avoid burns and fire.'),
                correct: false
              },
              {
                text: q('Chạy đuổi nhau quanh khu vực bếp đang nấu nướng cho vui.', 'Play tag right around the hot kitchen stove for fun.'),
                feedback: q('Chạy gần bếp dễ va đổ nước sôi gây bỏng nặng.', 'Running near a stove risks spilling boiling water and severe burns.'),
                correct: false
              }
            ],
            explain: q('Trong ngày vui gia đình, luôn để người lớn phụ trách bật lửa và bếp nóng; con phụ các việc nhẹ an toàn.', 'Always let adults handle lighters and hot stoves; children help with safe light tasks.')
          },
          {
            id: 's3fr-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Phòng cháy khi ở nhà: nếu thấy nến sinh nhật đặt quá gần rèm cửa hoặc khăn giấy dễ cháy, con nên làm gì?', 'Connecting to Fire Safety: if you spot lit candles placed too close to curtains or paper napkins, what should you do?'),
            figure: {
              svg: figConnectFire(),
              alt: q('Biểu tượng nến và bếp cần có người lớn xử lí để giữ an toàn ngày kỉ niệm.', 'Candles and stove icon paired with adult help for safe family celebrations.')
            },
            options: [
              {
                text: q('Báo ngay cho người lớn đến dời nến ra chỗ thoáng an toàn.', 'Tell an adult right away to move the candles to a safe spot.'),
                feedback: q('Chính xác! Báo người lớn xử lí kịp thời giúp phòng tránh cháy lan rất hiệu quả.', 'Right! Alerting an adult promptly prevents fire hazards safely.'),
                correct: true
              },
              {
                text: q('Mặc kệ vì nến nhỏ xíu không thể làm cháy rèm cửa được.', 'Ignore it because small candles cannot ignite curtains.'),
                feedback: q('Ngọn lửa nhỏ vẫn có thể bén sang vải, giấy rất nhanh gây hỏa hoạn.', 'Even a small flame can ignite cloth or paper rapidly.'),
                correct: false
              },
              {
                text: q('Tự lấy tay không bưng cây nến đang cháy chạy sang phòng khác.', 'Carry the burning candle bare-handed while running to another room.'),
                feedback: q('Cầm nến đang cháy chạy dễ làm sáp nóng nhỏ vào tay gây bỏng hoặc rơi lửa.', 'Carrying a lit candle risks hot wax burns or dropping flames.'),
                correct: false
              }
            ],
            explain: q('Luôn giữ nguồn lửa xa vật dễ cháy và báo ngay cho người lớn xử lí an toàn.', 'Keep flames away from flammable items and alert an adult immediately.')
          },
          {
            id: 's3fr-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Nếu sắp tới có một ngày kỉ niệm vui của gia đình (như sinh nhật người thân hoặc dịp Tết), con muốn tự tay làm việc gì vừa sức để gửi tặng tình cảm?', 'For an upcoming family celebration day (like a birthday or Tet), what safe, age-appropriate thing would you like to do to show you care?'),
            points: [
              { vi: 'Nêu ít nhất 1 việc vừa sức (vẽ thiệp, chúc mừng, phụ dọn bàn).', en: 'Name at least 1 specific, age-appropriate action (draw a card, write wishes, tidy up).' },
              { vi: 'Thể hiện thái độ lễ phép, quan tâm đến người thân.', en: 'Show warmth, politeness, and care for family members.' },
              { vi: 'Đảm bảo việc làm an toàn (không dùng lửa, dao sắc hay hoá chất một mình).', en: 'Keep the activity safe (no fire, sharp knives, or chemicals alone).' }
            ],
            model: q(
              'Con muốn tự vẽ một tấm thiệp thật đẹp kèm lời chúc sức khoẻ gửi tặng người thân, và phụ giúp xếp gọn bàn ghế, bày hoa quả cùng người lớn để mọi người có một ngày kỉ niệm thật ấm áp.',
              'I would like to draw a colorful card with warm health wishes and help adults tidy the table and arrange fruit so everyone enjoys a cozy celebration.'
            ),
            explain: q('Những việc làm nhỏ, chân thành và an toàn luôn mang lại niềm vui lớn cho gia đình trong ngày kỉ niệm.', 'Small, sincere, safe gestures always bring joy to family celebrations.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3fr-r1', front: q('Họ nội là những ai?', 'Who belongs to Dad’s side (paternal)?'), back: q('Ông bà sinh ra bố cùng anh, chị, em ruột của bố (bác, cô, chú).', 'Dad’s parents and Dad’s siblings.') },
          { id: 's3fr-r2', front: q('Họ ngoại là những ai?', 'Who belongs to Mom’s side (maternal)?'), back: q('Ông bà sinh ra mẹ cùng anh, chị, em ruột của mẹ (bác, dì, cậu).', 'Mom’s parents and Mom’s siblings.') },
          { id: 's3fr-r3', front: q('Phân biệt “cô” và “dì” thế nào?', 'How do Aunt Co and Aunt Di differ?'), back: q('Cô là em gái của bố (họ nội); dì là em gái của mẹ (họ ngoại).', 'Co is Dad’s younger sister; Di is Mom’s younger sister.') },
          { id: 's3fr-r4', front: q('Phân biệt “chú” và “cậu” thế nào?', 'How do Uncle Chu and Uncle Cau differ?'), back: q('Chú là em trai của bố (họ nội); cậu là em trai của mẹ (họ ngoại).', 'Chu is Dad’s younger brother; Cau is Mom’s younger brother.') },
          { id: 's3fr-r5', front: q('Kể tên 3 ngày kỉ niệm quen thuộc của gia đình.', 'Name 3 common family celebration days.'), back: q('Sinh nhật người thân, ngày đoàn tụ dịp Tết, ngày giỗ tổ tiên.', 'Birthdays, Tet reunions, and family memorial days.') },
          { id: 's3fr-r6', front: q('Khi nhà có tiệc dùng nến hoặc bếp nóng, con cần nhớ gì?', 'What safety rule applies around candles or stoves at parties?'), back: q('Để người lớn xử lí lửa và bếp nóng; con chỉ làm việc nhẹ an toàn.', 'Let adults handle fire and stoves; children help with safe tasks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
