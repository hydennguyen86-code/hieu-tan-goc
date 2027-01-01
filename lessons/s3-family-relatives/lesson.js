/* Lesson: s3-family-relatives — Họ hàng và những ngày kỉ niệm của gia đình (TN&XH 3 · Bài 1) */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#6d28d9';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(term) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(term); }
  /* Nhãn song ngữ: VI >= 22, EN 18, dòng EN cách dòng VI 26. */
  function bi(x, y, vi, en, opt) {
    opt = opt || {};
    var fs = Math.max(22, opt.size || 22), gap = Math.max(26, Math.ceil(fs * 1.15));
    var fill = opt.fill || INK, anc = opt.anchor || 'middle';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="800" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="18" font-weight="700" fill="' + fill + '">' + en + '</text></g>';
  }
  function mark(x, y, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 40) + '" font-weight="800" fill="' + ORANGE + '">?</text>';
  }

  /* Người nhìn từ đầu tới ngực; o.f: nữ, o.old: tóc bạc, o.s: tỉ lệ. Tâm đầu ở (x, y), thân dài 36 x tỉ lệ. */
  function person(x, y, color, o) {
    o = o || {};
    var hair = o.old ? '#cbd5e1' : '#3f2a1d';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.s || 1) + ')">' +
      (o.f ? '<path d="M-14,7 Q-16,-15 0,-15 Q16,-15 14,7 Z" fill="' + hair + '" stroke="#64748b" stroke-width="0.8"/>' : '') +
      (o.f ? '<path d="M-7,10 L7,10 L17,36 L-17,36 Z" fill="' + color + '"/>' : '<path d="M-16,36 L-16,22 Q-15,10 0,10 Q15,10 16,22 L16,36 Z" fill="' + color + '"/>') +
      '<circle cx="0" cy="0" r="11" fill="#fcd9b6"/>' +
      '<path d="M-11,-1 Q-11,-14 0,-14 Q11,-14 11,-1 Q0,-9 -11,-1 Z" fill="' + hair + '" stroke="#64748b" stroke-width="0.8"/>' +
      '<circle cx="-4" cy="1" r="1.4" fill="' + INK + '"/><circle cx="4" cy="1" r="1.4" fill="' + INK + '"/>' +
      '<path d="M-4,5 Q0,8 4,5" fill="none" stroke="' + INK + '" stroke-width="1.3"/></g>';
  }
  function line(x1, y1, x2, y2, c) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="3"/>';
  }
  function cake(x, y) {
    return '<rect x="' + (x - 26) + '" y="' + y + '" width="52" height="22" rx="4" fill="#f9a8d4"/><path d="M' + (x - 26) + ',' + (y + 6) + ' q6.5,9 13,0 q6.5,9 13,0 q6.5,9 13,0 q6.5,9 13,0" fill="#ffffff"/>' +
      [-13, 0, 13].map(function (d) { return '<rect x="' + (x + d - 1.5) + '" y="' + (y - 14) + '" width="3" height="14" fill="' + BLUE + '"/><circle cx="' + (x + d) + '" cy="' + (y - 18) + '" r="3.5" fill="#f59e0b"/>'; }).join('');
  }
  function incense(x, y) {
    return [-7, 0, 7].map(function (d) { return '<line x1="' + (x + d * 0.6) + '" y1="' + y + '" x2="' + (x + d) + '" y2="' + (y - 26) + '" stroke="#b45309" stroke-width="2.5"/><circle cx="' + (x + d) + '" cy="' + (y - 27) + '" r="2.6" fill="#ef4444"/>'; }).join('') +
      '<path d="M' + x + ',' + (y - 33) + ' q-6,-7 0,-13 q6,-6 0,-12" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M' + (x - 17) + ',' + (y - 2) + ' h34 l-5,18 h-24 Z" fill="' + BLUE + '"/>';
  }

  function figHook() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="22" y="24" width="170" height="140" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      person(74, 56, BLUE, { s: 1.2 }) + person(140, 56, '#3b82f6', { f: 1, s: 1.2 }) +
      bi(107, 126, 'BÊN BỐ', 'DAD’S SIDE', { fill: BLUE }) +
      '<rect x="208" y="24" width="170" height="140" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      person(260, 56, GREEN, { f: 1, s: 1.2 }) + person(326, 56, '#22c55e', { f: 1, s: 1.2 }) +
      bi(293, 126, 'BÊN MẸ', 'MUM’S SIDE', { fill: GREEN }) +
      bi(200, 200, 'CÔ HAY DÌ?', 'CO OR DI?', { size: 24, fill: ORANGE }),
      256
    );
  }

  /* Ông bà ở trên, ba người con ở dưới: kids = [[vi, en, nữ?], ...], người đầu là bố hoặc mẹ. */
  function figBranch(c, light, bg, border, top, kids) {
    var xs = [76, 200, 324];
    return card(
      '<rect x="10" y="10" width="380" height="256" rx="14" fill="' + bg + '" stroke="' + border + '" stroke-width="2"/>' +
      person(54, 48, c, { old: 1, s: 1.2 }) + person(98, 48, light, { old: 1, f: 1, s: 1.2 }) +
      bi(252, 56, top[0], top[1], { fill: c }) +
      line(76, 94, 76, 112, c) + line(76, 112, 324, 112, c) +
      xs.map(function (x, i) {
        return line(x, 111, x, 126, c) + person(x, 146, i ? light : INK, { f: kids[i][2], s: 1.2 }) + bi(x, 214, kids[i][0], kids[i][1], { fill: i ? c : INK });
      }).join(''),
      276
    );
  }
  function figChainPaternal() {
    return figBranch(BLUE, '#3b82f6', '#eff6ff', '#60a5fa', ['ÔNG BÀ NỘI', 'DAD’S PARENTS'], [['BỐ', 'DAD', 0], ['CÔ', 'AUNT CO', 1], ['CHÚ', 'UNCLE CHU', 0]]);
  }
  function figChainMaternal() {
    return figBranch(GREEN, '#22a65a', '#f0fdf4', '#4ade80', ['ÔNG BÀ NGOẠI', 'MUM’S PARENTS'], [['MẸ', 'MUM', 1], ['DÌ', 'AUNT DI', 1], ['CẬU', 'UNCLE CAU', 0]]);
  }

  function figChainDays() {
    return card(
      '<rect x="10" y="10" width="380" height="236" rx="14" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>' +
      cake(78, 58) +
      '<path d="M176,82 Q196,62 226,30 M196,63 Q188,46 190,34 M208,50 Q222,50 232,56" fill="none" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>' +
      [[226, 30], [190, 33], [232, 57], [203, 55], [184, 74]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#f472b6"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fde047"/>'; }).join('') +
      incense(322, 71) +
      bi(78, 114, 'Sinh nhật', 'Birthday', { fill: ORANGE }) +
      bi(200, 114, 'Tết', 'Tet', { fill: ORANGE }) +
      bi(322, 114, 'Ngày giỗ', 'Memorial', { fill: PURPLE }) +
      line(30, 156, 370, 156, '#fdba74') +
      '<rect x="42" y="176" width="62" height="46" rx="4" fill="#ffffff" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      '<path d="M73,212 l-13,-13 a7.5,7.5 0 0 1 13,-8 a7.5,7.5 0 0 1 13,8 Z" fill="#ef4444"/>' +
      bi(236, 192, 'THIỆP · LỜI CHÚC', 'CARDS · KIND WORDS', { fill: INK }),
      256
    );
  }

  function figSummary() {
    return card(
      '<rect x="10" y="10" width="380" height="256" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
      '<rect x="22" y="24" width="170" height="138" rx="12" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      person(80, 54, BLUE, { old: 1, s: 1.2 }) + person(134, 54, '#3b82f6', { old: 1, f: 1, s: 1.2 }) +
      bi(107, 124, 'HỌ NỘI', 'DAD’S SIDE', { fill: BLUE }) +
      '<rect x="208" y="24" width="170" height="138" rx="12" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      person(266, 54, GREEN, { old: 1, s: 1.2 }) + person(320, 54, '#22a65a', { old: 1, f: 1, s: 1.2 }) +
      bi(293, 124, 'HỌ NGOẠI', 'MUM’S SIDE', { fill: GREEN }) +
      '<rect x="22" y="176" width="356" height="76" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
      cake(72, 214) +
      bi(236, 208, 'NGÀY KỈ NIỆM', 'SPECIAL DAYS', { fill: ORANGE }),
      276
    );
  }

  /* Phòng khách bừa đồ chơi, cô chú đứng ngoài cổng. Không ghi chữ để khỏi lộ đáp án. */
  function figConnectHygiene() {
    return card(
      '<rect x="10" y="10" width="380" height="156" rx="12" fill="#fef9c3"/><rect x="10" y="164" width="380" height="66" rx="12" fill="#e7c9a0"/><rect x="10" y="164" width="380" height="14" fill="#e7c9a0"/>' +
      '<rect x="248" y="26" width="128" height="140" fill="#bae6fd" stroke="#92400e" stroke-width="5"/>' +
      '<rect x="251" y="130" width="122" height="34" fill="#86efac"/>' +
      person(286, 78, PURPLE, { f: 1, s: 1.25 }) + person(338, 78, BLUE, { s: 1.25 }) +
      [258, 276, 294, 312, 330, 348, 366].map(function (x) { return '<line x1="' + x + '" y1="112" x2="' + x + '" y2="164" stroke="#475569" stroke-width="4"/>'; }).join('') +
      '<line x1="251" y1="122" x2="373" y2="122" stroke="#475569" stroke-width="4"/><line x1="251" y1="152" x2="373" y2="152" stroke="#475569" stroke-width="4"/>' +
      '<rect x="34" y="84" width="146" height="52" rx="14" fill="#fb923c"/><rect x="24" y="112" width="166" height="44" rx="12" fill="#f97316"/><rect x="38" y="154" width="10" height="14" fill="#78350f"/><rect x="166" y="154" width="10" height="14" fill="#78350f"/>' +
      '<g class="toy"><circle cx="62" cy="200" r="16" fill="#ef4444"/><path d="M47,196 Q62,206 77,196" fill="none" stroke="#ffffff" stroke-width="3"/></g>' +
      '<g class="toy"><path d="M112,204 v-10 h12 l8,-12 h22 l8,12 h12 v10 Z" fill="' + BLUE + '"/><circle cx="126" cy="206" r="7" fill="' + INK + '"/><circle cx="160" cy="206" r="7" fill="' + INK + '"/></g>' +
      '<g class="toy"><rect x="206" y="192" width="20" height="20" fill="#22c55e"/><rect x="228" y="196" width="20" height="20" fill="#facc15" transform="rotate(14 238 206)"/></g>' +
      '<g class="toy"><rect x="300" y="190" width="22" height="22" fill="#a855f7" transform="rotate(-12 311 201)"/></g>' +
      mark(214, 72),
      240
    );
  }

  /* Bàn thờ có hương đang cháy, em nhỏ kiễng chân với đĩa cam. Không ghi chữ. */
  function figConnectFire() {
    return card(
      '<rect x="10" y="10" width="380" height="220" rx="14" fill="#fef3c7"/><rect x="10" y="206" width="380" height="24" rx="10" fill="#d6b48a"/>' +
      '<rect x="176" y="104" width="196" height="14" rx="3" fill="#7f1d1d"/><rect x="188" y="118" width="172" height="26" fill="#991b1b"/><rect x="190" y="144" width="14" height="64" fill="#7f1d1d"/><rect x="344" y="144" width="14" height="64" fill="#7f1d1d"/>' +
      incense(306, 88) +
      '<circle cx="204" cy="88" r="10" fill="#fb923c"/><circle cx="224" cy="88" r="10" fill="#fb923c"/><circle cx="214" cy="73" r="10" fill="#f97316"/><path d="M190,96 h48 l-8,8 h-32 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>' +
      /* em nhỏ */
      '<path d="M122,176 L120,198 M138,176 L140,198" stroke="#fcd9b6" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M116,199 q2,-5 8,-3 l5,8 h-6 Z M136,199 q2,-5 8,-3 l5,8 h-6 Z" fill="' + BLUE + '"/>' +
      '<path d="M142,142 L184,100" stroke="#fcd9b6" stroke-width="8" stroke-linecap="round"/><path d="M118,144 L104,164" stroke="#fcd9b6" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M118,136 h24 l6,42 h-36 Z" fill="#22a65a"/><circle cx="130" cy="118" r="17" fill="#fcd9b6"/>' +
      '<path d="M113,116 Q113,97 130,97 Q147,97 147,114 Q130,104 113,116 Z" fill="#3f2a1d"/><circle cx="133" cy="118" r="2" fill="' + INK + '"/><circle cx="143" cy="117" r="2" fill="' + INK + '"/><path d="M134,126 q4,3 8,0" fill="none" stroke="' + INK + '" stroke-width="1.6"/>' +
      mark(56, 74, 44),
      240
    );
  }

  KL.registerLesson({
    id: 's3-family-relatives',
    version: 2,
    minutes: 20,
    summary: q(
      'Em gái của bố gọi là cô, còn em gái của mẹ gọi là gì? Con cùng khám phá họ nội, họ ngoại nhé!',
      'Dad’s sister is Aunt Co, so what do we call Mum’s sister? Let’s explore relatives and family days!'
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
          'At Tet, Minh’s relatives gather happily. Mum’s younger sister visits, and Minh is about to call her “Co” just like Dad’s sister.'
        ),
        figure: {
          svg: figHook(),
          alt: q('Hai nhánh họ hàng bên bố và bên mẹ cùng câu hỏi gọi là cô hay dì.', 'Two branches for Dad’s side and Mum’s side asking whether to say Aunt Co or Aunt Di.')
        },
        prompt: q('Em gái ruột của mẹ thuộc họ nào và thường gọi là gì?', 'Which side is Mum’s younger sister on, and what is she usually called?'),
        options: [
          { text: q('Họ nội và gọi là cô.', 'Father’s side, called Aunt Co.') },
          { text: q('Họ ngoại và gọi là dì.', 'Mother’s side, called Aunt Di.') },
          { text: q('Không thuộc họ hàng vì ở khác nhà.', 'Not a relative because she lives elsewhere.') }
        ],
        answer: 1,
        reveal: q(
          'Em gái ruột của mẹ thuộc **họ ngoại** và thường gọi là **dì**; còn em gái của bố thuộc **họ nội** và gọi là **cô**.',
          'Mum’s younger sister is on the **maternal side** (**Di**), while Dad’s younger sister is on the **paternal side** (**Co**).'
        )
      },
      explore: {
        intro: q('Con hãy xếp 8 thẻ xưng hô quen thuộc vào đúng hai nhánh Họ nội (bên bố) và Họ ngoại (bên mẹ) nhé.', 'Sort all 8 relative cards into the correct Father’s side or Mother’s side branch.'),
        widget: 's3-family-relatives/family-tree',
        tasks: [
          { id: 't-paternal', auto: true, text: q('Xếp đủ 4 thẻ họ nội (bên bố)', 'Sort all 4 dad’s-side relative cards') },
          { id: 't-maternal', auto: true, text: q('Xếp đủ 4 thẻ họ ngoại (bên mẹ)', 'Sort all 4 mum’s-side relative cards') },
          { id: 't-all', auto: true, text: q('Hoàn thành cả sơ đồ họ hàng không nhầm thẻ nào', 'Complete the whole chart with zero mistakes') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: q('Bên bố là **họ nội**, bên mẹ là **họ ngoại**. Mỗi nhà một khác, nhà nào cũng đáng quý.', 'Dad’s relatives are **paternal**, Mum’s are **maternal**. Every family is different, and each one matters.') },
          {
            type: 'chain',
            title: q('Họ nội, họ ngoại và ngày kỉ niệm gia đình', 'Both sides of the family and special days'),
            items: [
              {
                svg: figChainPaternal(),
                alt: q('Sơ đồ họ nội: ông bà nội ở trên, bố, cô và chú ở dưới.', 'Dad’s side: his parents on top, then Dad, Aunt Co and Uncle Chu below.'),
                text: q('Họ nội gồm ông bà nội và cô, chú, bác bên bố.', 'Dad’s side includes paternal grandparents, aunts and uncles.')
              },
              {
                svg: figChainMaternal(),
                alt: q('Sơ đồ họ ngoại: ông bà ngoại ở trên, mẹ, dì và cậu ở dưới.', 'Mum’s side: her parents on top, then Mum, Aunt Di and Uncle Cau below.'),
                text: q('Họ ngoại gồm ông bà ngoại và dì, cậu, bác bên mẹ.', 'Mum’s side includes maternal grandparents, aunts and uncles.')
              },
              {
                svg: figChainDays(),
                alt: q('Bánh sinh nhật, cành đào ngày Tết, bát hương ngày giỗ và một tấm thiệp có trái tim.', 'A birthday cake, a Tet peach branch, memorial incense, and a card with a heart.'),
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
              prompt: q('Lan và em họ An có chung ông bà ngoại. Mẹ hai bạn là gì của nhau?', 'Lan and her cousin An share the same maternal grandparents. How are their mums related?'),
              options: [
                {
                  text: q('Là chị em ruột.', 'They are sisters.'),
                  feedback: q('Hai mẹ đều là con của ông bà ngoại.', 'Both mums are children of the same grandparents.'),
                  correct: true
                },
                {
                  text: q('Là cô và cháu.', 'Aunt and niece.'),
                  feedback: q('Cô và cháu thuộc hai thế hệ. Hai mẹ cùng một thế hệ.', 'An aunt and a niece are from two generations. The mums are from one.'),
                  correct: false
                },
                {
                  text: q('Là hai mẹ con.', 'Mother and child.'),
                  feedback: q('Mẹ của cả hai người là bà ngoại.', 'Grandma is the mother of both of them.'),
                  correct: false
                }
              ],
              explain: q('Ông bà ngoại sinh ra cả hai mẹ, nên hai mẹ là chị em ruột.', 'The same grandparents had both mums, so the mums are sisters.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary(),
          alt: q('Tóm tắt ba phần: họ nội bên bố, họ ngoại bên mẹ và ngày kỉ niệm của gia đình.', 'Summary in three parts: Dad’s side, Mum’s side, and family special days.')
        },
        links: [
          {
            lesson: 's3-home-hygiene',
            note: q('Giữ nhà cửa gọn gàng, sạch sẽ giúp buổi họp mặt họ hàng thêm ấm cúng và an toàn.', 'Keeping the home tidy makes family gatherings welcoming and healthy.')
          },
          {
            lesson: 's3-fire-safety',
            note: q('Ngày kỉ niệm hay có nến, hương và bếp nóng. Bài Phòng cháy giúp con giữ an toàn.', 'Family days often bring candles, incense and hot stoves. The Fire Safety lesson helps you stay safe.')
          }
        ],
        keyPoints: [
          { svg: figChainPaternal(), alt: q('Nhánh họ nội bên bố', 'Paternal side'), text: q('Bên bố: ông bà nội, cô, chú.', 'Dad’s side: grandparents, Co, Chu.') },
          { svg: figChainMaternal(), alt: q('Nhánh họ ngoại bên mẹ', 'Maternal side'), text: q('Bên mẹ: ông bà ngoại, dì, cậu.', 'Mum’s side: grandparents, Di, Cau.') },
          { svg: figChainDays(), alt: q('Ngày kỉ niệm gia đình', 'Family days'), text: q('Gửi lời chúc, phụ việc vừa sức.', 'Send wishes, help safely.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 's3fr-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Ví dụ chú của bé (em trai bố) có con là em Bi. Vậy ông nội của bé là gì của em Bi?', 'For example, Dad’s younger brother has a child named Bi. Who is your paternal grandpa to Bi?'),
            options: [
              {
                text: q('Cũng là ông nội của em Bi.', 'He is also Bi’s paternal grandpa.'),
                feedback: q('Đúng! Ông nội sinh ra cả bố và chú, nên ông cũng là ông nội của em Bi.', 'Right! He is father to both your dad and uncle, so he is Bi’s paternal grandpa too.'),
                correct: true
              },
              {
                text: q('Là ông ngoại của em Bi.', 'He is Bi’s maternal grandpa.'),
                feedback: q('Chú là bố của Bi, nên bố của chú thuộc bên nội chứ không phải bên ngoại.', 'Your uncle is Bi\'s father, so his father is on the father\'s side, not the mother\'s.'),
                correct: false
              },
              {
                text: q('Là bác ruột của em Bi.', 'He is Bi’s older uncle.'),
                feedback: q('Ông thuộc thế hệ sinh ra bố và chú, không cùng thế hệ với bác ruột.', 'Grandfather is in the generation above father and uncle, not an uncle.'),
                correct: false
              }
            ],
            explain: q('Bố và chú có chung bố ruột, nên ông nội của bé cũng là ông nội của con chú.', 'Dad and his brother share the same father, so your paternal grandpa is Bi’s paternal grandpa too.')
          },
          {
            id: 's3fr-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Hà nói: “Cứ là phụ nữ thì thuộc họ ngoại.” Người nào cho thấy Hà nói sai?', 'Ha says: “Every woman in the family is on Mum’s side.” Who shows that Ha is wrong?'),
            options: [
              {
                text: q('Cô, vì cô là em gái của bố.', 'Aunt Co, because she is Dad’s sister.'),
                feedback: q('Cô là phụ nữ nhưng thuộc họ nội.', 'Aunt Co is a woman, yet she is on Dad’s side.'),
                correct: true
              },
              {
                text: q('Dì, vì dì là em gái của mẹ.', 'Aunt Di, because she is Mum’s sister.'),
                feedback: q('Dì đúng là họ ngoại, nên chưa cho thấy Hà sai.', 'Aunt Di is on Mum’s side, so she does not show Ha is wrong.'),
                correct: false
              },
              {
                text: q('Bà ngoại, vì bà là mẹ của mẹ.', 'Maternal grandma: she is Mum’s mother.'),
                feedback: q('Bà ngoại đúng là họ ngoại, nên chưa cho thấy Hà sai.', 'Grandma is on Mum’s side, so she does not show Ha is wrong.'),
                correct: false
              }
            ],
            explain: q('Họ nội hay họ ngoại là theo bên bố hay bên mẹ, không theo nam hay nữ.', 'Which side depends on Dad or Mum, not on being a man or a woman.')
          },
          {
            id: 's3fr-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Ngày giỗ cụ (ông cố), mọi người kể chuyện cũ về cụ. Bin chưa gặp cụ bao giờ. Bin nên làm gì?', 'On Great-Grandpa’s memorial day, everyone shares old stories about him. Bin never met him. What should Bin do?'),
            options: [
              {
                text: q('Ngồi nghe và hỏi thêm chuyện về cụ.', 'Sit, listen and ask to hear more.'),
                feedback: q('Nghe chuyện, Bin hiểu thêm về cụ và gia đình.', 'The stories help Bin know him and the family.'),
                correct: true
              },
              {
                text: q('Ra ngoài chơi vì Bin chưa gặp cụ.', 'Go and play, as Bin never met him.'),
                feedback: q('Chưa gặp cụ thì những câu chuyện lại càng quý.', 'If Bin never met him, the stories matter even more.'),
                correct: false
              },
              {
                text: q('Nhắc mọi người nói sang chuyện khác.', 'Ask everyone to change the subject.'),
                feedback: q('Ngày giỗ là dịp cả nhà cùng nhớ về cụ.', 'A memorial day is for remembering him together.'),
                correct: false
              }
            ],
            explain: q('Ngày giỗ là dịp cả nhà nhớ người đã mất.', 'A memorial day is when the family remembers someone who has died.')
          },
          {
            id: 's3fr-p4',
            type: 'mcq',
            kind: 'compute',
            prompt: q('Giả sử khách đến nhà có ông bà nội, ba cô, ông bà ngoại và một cậu. Bố chụp một tấm ảnh chỉ có khách họ nội. Trong ảnh có mấy người?', 'Suppose the guests are Dad’s parents, three Aunts Co, Mum’s parents and one Uncle Cau. Dad takes a photo of only the guests on his side. How many people are in it?'),
            options: [
              {
                text: q('3 người.', '3 people.'),
                feedback: q('Ông bà ngoại và cậu là 3 khách họ ngoại. Khách họ nội có ông bà nội và ba cô.', 'Mum’s parents and Uncle Cau are the 3 guests on Mum’s side. Dad’s side has his parents and three aunts.'),
                correct: false
              },
              {
                text: q('5 người.', '5 people.'),
                feedback: q('Ông bà nội 2 người, cô 3 người.', 'Two grandparents and three Aunts Co.'),
                correct: true
              },
              {
                text: q('8 người.', '8 people.'),
                feedback: q('Đó là tất cả khách của hai bên.', 'That counts all the guests from both sides.'),
                correct: false
              }
            ],
            explain: q('2 + 3 = 5 người họ nội.', '2 + 3 = 5 relatives on Dad’s side.')
          },
          {
            id: 's3fr-p5',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Giữ vệ sinh xung quanh nhà: trước khi cô chú sang chơi dịp Tết, việc nào vừa sức để con giúp gia đình chuẩn bị?', 'Connecting to Home Hygiene: before relatives visit for Tet, which chore is right for a Grade 3 child to help with?'),
            figure: {
              svg: figConnectHygiene(),
              alt: q('Phòng khách có đồ chơi bừa trên sàn, khách sắp đến ngoài cổng, kèm dấu hỏi.', 'A living room with toys on the floor, guests arriving at the gate, and a question mark.')
            },
            options: [
              {
                text: q('Xếp gọn đồ chơi rồi quét phòng khách.', 'Tidy the toys, then sweep the living room.'),
                feedback: q('Việc này vừa sức và giúp nhà gọn gàng.', 'This suits your age and makes the home tidy.'),
                correct: true
              },
              {
                text: q('Bưng nồi canh nóng ra bàn giúp mẹ.', 'Carry the hot soup pot to the table for Mum.'),
                feedback: q('Canh nóng dễ gây bỏng. Việc này để người lớn làm.', 'Hot soup can burn you. Leave it to an adult.'),
                correct: false
              },
              {
                text: q('Cho nhiều nước tẩy vào xô để lau sàn.', 'Pour lots of cleaner in a bucket to mop.'),
                feedback: q('Nước tẩy có thể hại da và mắt. Con không tự pha.', 'Cleaner can hurt skin and eyes. Do not mix it yourself.'),
                correct: false
              }
            ],
            explain: q('Con chọn việc vừa sức và an toàn, như xếp đồ, lau bàn, quét nhà.', 'Choose safe chores that suit you, like tidying, wiping tables and sweeping.')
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
            prompt: q('Dịp Tết, ông bà ngoại và gia đình cậu từ xa ghé thăm nhà bé. Cách chào đón nào thể hiện sự lễ phép?', 'At Tet, maternal grandparents and Uncle Cau’s family visit from afar. Which greeting shows warm respect?'),
            options: [
              {
                text: q('Chào ông bà và cậu, mời vào nhà rồi phụ bày bánh.', 'Greet them all, invite them in, and help set out cakes.'),
                feedback: q('Đúng! Lễ phép chào hỏi và cùng bố mẹ đón khách giúp ngày đoàn tụ thêm ấm áp.', 'Right! Polite greetings and helping welcome guests make family reunions warm.'),
                correct: true
              },
              {
                text: q('Ngồi trong phòng xem ti vi vì đã có bố mẹ tiếp khách.', 'Stay inside watching TV while Mum and Dad greet them.'),
                feedback: q('Ra chào hỏi người thân là phép lịch sự cơ bản và thể hiện tình cảm gia đình.', 'Coming out to greet relatives shows good manners and family affection.'),
                correct: false
              },
              {
                text: q('Chỉ chào ông bà vì cậu ở xa, ít gặp nên không cần chào.', 'Greet only your grandparents because Uncle Cau visits rarely.'),
                feedback: q('Cậu là họ hàng bên ngoại; dù ít gặp vẫn cần chào hỏi lễ phép như ông bà.', 'Uncle Cau is a maternal relative; greet him politely even if you meet rarely.'),
                correct: false
              }
            ],
            explain: q('Chủ động chào hỏi lễ phép mọi người thân và phụ việc nhẹ giúp buổi họp mặt họ hàng thêm vui.', 'Greeting all relatives politely and helping with light tasks makes family visits joyful.')
          },
          {
            id: 's3fr-a2',
            type: 'mcq',
            kind: 'connect',
            prompt: q('Kết nối bài Phòng cháy khi ở nhà: ngày giỗ, bàn thờ đang thắp hương. Em nhỏ kiễng chân lấy quả cam trên đó. Con nên làm gì?', 'Connecting to Fire Safety at Home: on a memorial day, incense is burning on the altar. A small child reaches up for an orange there. What should you do?'),
            figure: {
              svg: figConnectFire(),
              alt: q('Bàn thờ có hương đang cháy và đĩa cam, một em nhỏ kiễng chân với lên, kèm dấu hỏi.', 'An altar with burning incense and oranges, a small child reaching up, and a question mark.')
            },
            options: [
              {
                text: q('Gọi em lùi ra, nhờ người lớn lấy giúp.', 'Call them back and ask an adult to get it.'),
                feedback: q('Em tránh xa chỗ có lửa, người lớn lấy cam an toàn.', 'The child stays away from the fire and an adult gets it safely.'),
                correct: true
              },
              {
                text: q('Bế em lên cao để em với tới cho nhanh.', 'Lift them up so they can reach it quickly.'),
                feedback: q('Bế lên thì tay và áo em càng gần nén hương.', 'Lifting brings the child’s hands and clothes closer to the incense.'),
                correct: false
              },
              {
                text: q('Tự với tay qua nén hương lấy quả cho em.', 'Reach over the incense and get it for them.'),
                feedback: q('Với qua hương đang cháy, con có thể bị bỏng.', 'Reaching over burning incense can burn you.'),
                correct: false
              }
            ],
            explain: q('Hương đang cháy có thể gây bỏng và bén lửa, nên để người lớn xử lí.', 'Burning incense can burn skin or start a fire, so let an adult handle it.')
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
              'I would like to draw a colourful card with warm health wishes and help adults tidy the table and arrange fruit so everyone enjoys a cosy celebration.'
            ),
            explain: q('Những việc làm nhỏ, chân thành và an toàn luôn mang lại niềm vui lớn cho gia đình trong ngày kỉ niệm.', 'Small, sincere, safe gestures always bring joy to family celebrations.')
          }
        ]
      },
      review: {
        cards: [
          { id: 's3fr-r1', front: q('Họ nội là những ai?', 'Who belongs to Dad’s side (paternal)?'), back: q('Ông bà sinh ra bố cùng anh, chị, em ruột của bố (bác, cô, chú).', 'Dad’s parents and Dad’s siblings.') },
          { id: 's3fr-r2', front: q('Họ ngoại là những ai?', 'Who belongs to Mum’s side (maternal)?'), back: q('Ông bà sinh ra mẹ cùng anh, chị, em ruột của mẹ (bác, dì, cậu).', 'Mum’s parents and Mum’s siblings.') },
          { id: 's3fr-r3', front: q('Phân biệt “cô” và “dì” thế nào?', 'How do Aunt Co and Aunt Di differ?'), back: q('Cô là em gái của bố (họ nội); dì là em gái của mẹ (họ ngoại).', 'Co is Dad’s younger sister; Di is Mum’s younger sister.') },
          { id: 's3fr-r4', front: q('Phân biệt “chú” và “cậu” thế nào?', 'How do Uncle Chu and Uncle Cau differ?'), back: q('Chú là em trai của bố (họ nội); cậu là em trai của mẹ (họ ngoại).', 'Chu is Dad’s younger brother; Cau is Mum’s younger brother.') },
          { id: 's3fr-r5', front: q('Kể tên 3 ngày kỉ niệm quen thuộc của gia đình.', 'Name 3 common family celebration days.'), back: q('Sinh nhật người thân, ngày đoàn tụ dịp Tết, ngày giỗ tổ tiên.', 'Birthdays, Tet reunions, and family memorial days.') },
          { id: 's3fr-r6', front: q('Khi nhà có tiệc dùng nến hoặc bếp nóng, con cần nhớ gì?', 'What safety rule applies around candles or stoves at parties?'), back: q('Để người lớn xử lí lửa và bếp nóng; con chỉ làm việc nhẹ an toàn.', 'Let adults handle fire and stoves; children help with safe tasks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
