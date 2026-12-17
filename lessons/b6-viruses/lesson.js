/* b6-viruses — Virus
 * (KHTN 6, Chương VII Bài 29, Kết nối tri thức; trang 98–101).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c', RED = '#dc2626';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  function T(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 16;
    var enSz = Math.max(15, Math.round(sz * 0.92));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + Math.round(sz * 1.08)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function svgWrap(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }

  /* 1. Hook figure: Flu virus vs Antibiotic */
  function picHook() {
    var s = T(180, 22, 'Bị cúm do virus — uống kháng sinh?', 'Viral flu — take antibiotics?', { size: 15, weight: 800 });
    s += '<rect x="16" y="60" width="150" height="108" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.2"/>';
    s += T(91, 92, 'Virus cúm', 'Flu virus', { size: 15, fill: '#1d4ed8' });
    s += T(91, 134, 'Chưa có tế bào', 'No cell', { size: 15, fill: INK });
    s += '<rect x="194" y="60" width="150" height="108" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 92, 'Kháng sinh', 'Antibiotics', { size: 15, fill: RED });
    s += T(269, 134, 'Chỉ diệt vi khuẩn', 'Bacteria only', { size: 15, fill: INK });
    return svgWrap(360, 186, s);
  }

  /* Why step 1: 3 viral shapes */
  function picShapes() {
    var s = T(180, 22, 'Ba dạng hình thái chính của virus', 'Three main shapes of viruses', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="104" height="114" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<path d="M36,88 Q66,76 96,88 Q66,100 36,112" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>';
    s += T(66, 138, 'Dạng xoắn', 'Helical', { size: 15, fill: '#1d4ed8' });
    s += '<rect x="128" y="60" width="104" height="114" rx="10" fill="#fef2f2" stroke="' + RED + '" stroke-width="2"/>';
    s += '<polygon points="180,72 200,83 200,103 180,114 160,103 160,83" fill="#fecaca" stroke="' + RED + '" stroke-width="2"/>';
    s += T(180, 138, 'Dạng khối', 'Polyhedral', { size: 15, fill: RED });
    s += '<rect x="242" y="60" width="104" height="114" rx="10" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<polygon points="294,70 308,78 308,92 294,100 280,92 280,78" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<line x1="294" y1="100" x2="294" y2="114" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(294, 138, 'Hỗn hợp', 'Complex', { size: 15, fill: '#15803d' });
    return svgWrap(360, 192, s);
  }

  /* Why step 2: Simple viral structure */
  function picStructure() {
    var s = T(180, 22, 'Cấu tạo đơn giản của virus', 'Simple structure of a virus', { size: 15, weight: 800 });
    s += '<polygon points="94,72 128,90 128,128 94,146 60,128 60,90" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path d="M80,96 Q94,86 108,96 Q94,106 80,116 Q94,126 108,116" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<line x1="128" y1="92" x2="162" y2="86" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(252, 84, '1. Vỏ protein', '1. Protein coat', { size: 15, fill: '#1d4ed8' });
    s += '<line x1="108" y1="116" x2="162" y2="132" stroke="' + RED + '" stroke-width="2"/>';
    s += T(252, 132, '2. Lõi di truyền', '2. Genetic core', { size: 15, fill: RED });
    return svgWrap(360, 182, s);
  }

  /* Why step 3: Roles & prevention */
  function picRoles() {
    var s = T(180, 22, 'Ứng dụng có ích và phòng bệnh', 'Useful roles and disease prevention', { size: 15, weight: 800 });
    s += '<rect x="14" y="60" width="154" height="112" rx="10" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2.2"/>';
    s += T(91, 90, 'Có ích', 'Useful', { size: 15, fill: '#15803d' });
    s += T(91, 134, 'Vaccine, trừ sâu', 'Vaccines, pest', { size: 15, fill: INK });
    s += '<rect x="192" y="60" width="154" height="112" rx="10" fill="#fee2e2" stroke="' + RED + '" stroke-width="2.2"/>';
    s += T(269, 90, 'Gây bệnh', 'Diseases', { size: 15, fill: RED });
    s += T(269, 134, 'Cúm, sốt xuất huyết', 'Flu, dengue', { size: 15, fill: INK });
    return svgWrap(360, 190, s);
  }

  /* Connect figure: Vaccine 3 steps */
  function picVaccine() {
    var s = T(180, 22, 'Cơ chế phòng bệnh bằng vaccine', 'How vaccines protect the body', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('1. Vaccine', '1. Vaccine'), d: q('Mầm bệnh yếu', 'Weak germ'),   c: BLUE },
      { x: 128, t: q('2. Cơ thể', '2. Body'),     d: q('Tập ghi nhớ', 'Learns it'),    c: ORANGE },
      { x: 242, t: q('3. Bảo vệ', '3. Shield'),   d: q('Diệt virus', 'Fights fast'),   c: GREEN }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Apply figure: Prevention pillars */
  function picPrevent() {
    var s = T(180, 22, 'Phòng bệnh do virus hiệu quả', 'Effective viral disease prevention', { size: 15, weight: 800 });
    var cols = [
      { x: 14,  t: q('Vaccine', 'Vaccine'),   d: q('Tiêm đúng lịch', 'On schedule'), c: BLUE },
      { x: 128, t: q('Vệ sinh', 'Hygiene'),   d: q('Rửa tay, khẩu trang', 'Hands, mask'), c: GREEN },
      { x: 242, t: q('Tránh muỗi', 'Nets'),   d: q('Ngủ màn, diệt lăng quăng', 'Stop bites'), c: ORANGE }
    ];
    cols.forEach(function (c) {
      s += '<rect x="' + c.x + '" y="62" width="104" height="106" rx="10" fill="#ffffff" stroke="' + c.c + '" stroke-width="2.2"/>';
      s += T(c.x + 52, 92, c.t.vi, c.t.en, { size: 15, fill: c.c });
      s += T(c.x + 52, 134, c.d.vi, c.d.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 186, s);
  }

  /* Summary overview map */
  function picMap() {
    var rows = [
      { t: q('Cấu tạo', 'Structure'), n: q('chưa có tế bào · vỏ protein + lõi', 'no cell · protein coat + core'), c: BLUE },
      { t: q('Hình dạng', 'Shapes'),  n: q('xoắn, khối, hỗn hợp · nhân lên nội bào', 'helical, polyhedral, complex'), c: GREEN },
      { t: q('Phòng bệnh', 'Safety'), n: q('tiêm vaccine · kháng sinh không diệt virus', 'vaccines · no antibiotics for virus'), c: RED }
    ];
    var s = T(180, 24, 'Sơ đồ tổng hợp bài Virus', 'Viruses overview map', { size: 17, weight: 800 });
    rows.forEach(function (r, i) {
      var y = 62 + i * 60;
      s += '<rect x="14" y="' + y + '" width="332" height="50" rx="10" fill="#ffffff" stroke="' + r.c + '" stroke-width="2.5"/>';
      s += T(74, y + 21, r.t.vi, r.t.en, { size: 15, fill: r.c });
      s += T(238, y + 21, r.n.vi, r.n.en, { size: 15, fill: INK });
    });
    return svgWrap(360, 252, s);
  }

  KL.registerLesson({
    id: 'b6-viruses',
    version: 1,
    minutes: 30,
    summary: q(
      'Virus nhỏ hơn vi khuẩn rất nhiều và chưa có cấu tạo tế bào — vì sao tiêm vaccine phòng được bệnh do virus còn kháng sinh thì không?',
      'Viruses are far smaller than bacteria and lack cells — why do vaccines prevent viral illness while antibiotics do not?'
    ),

    terms: [
      { vi: 'virus', en: 'virus', note: q('dạng sống vô cùng nhỏ bé, chưa có cấu tạo tế bào, chỉ nhân lên trong tế bào vật chủ sống', 'ultra-tiny agent without a cell structure that multiplies only inside living host cells') },
      { vi: 'vỏ protein và lõi di truyền', en: 'protein coat and genetic core', note: q('hai thành phần cơ bản có ở mọi virus (lõi là DNA hoặc RNA)', 'two basic components found in every virus (DNA or RNA core)') },
      { vi: 'vaccine', en: 'vaccine', note: q('chế phẩm từ mầm bệnh đã chết hoặc làm suy yếu giúp cơ thể làm quen để phòng bệnh hữu hiệu', 'dead or weakened pathogen preparation that trains the body to prevent disease') },
      { vi: 'kí sinh nội bào bắt buộc', en: 'obligate intracellular parasite', note: q('virus không tự sinh sản ngoài môi trường mà bắt buộc phải nhân lên trong tế bào sống', 'viruses cannot reproduce outside cells and must multiply inside living host cells') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Virus: cấu tạo', en: 'Viruses: structure' }, url: 'https://www.youtube.com/watch?v=2eedrewTIwY' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Virus: vai trò, phòng bệnh', en: 'Viruses: roles and prevention' }, url: 'https://www.youtube.com/watch?v=U2FZDSA56Bk' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Virus', en: 'Viruses' }, url: 'https://www.youtube.com/watch?v=ud5UcKiTuIU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Viruses structure and vaccines for kids (tiếng Anh)', 'Viruses and vaccines (English)'), url: search('viruses structure shapes vaccines vs antibiotics for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Bacteria vs viruses explained for kids (tiếng Anh)', 'Bacteria vs viruses (English)'), url: search('bacteria vs viruses differences for kids science') }
    ],

    steps: {
      hook: {
        scenario: q('Khi bị cảm cúm thông thường do virus, nhiều người nghĩ uống ngay thuốc kháng sinh sẽ mau khỏi. Thế nhưng bác sĩ luôn nhắc kháng sinh không chữa được bệnh cúm!',
          'When catching a viral flu, many people assume antibiotics will cure it fast. Yet doctors always explain that antibiotics do not cure the flu!'),
        figure: { svg: picHook(), alt: q('Virus chưa có tế bào còn thuốc kháng sinh chỉ tác động lên vi khuẩn.', 'Viruses lack cells while antibiotics act only on bacteria.') },
        text: q('Vì sao thuốc kháng sinh không tiêu diệt được virus cúm?', 'Why do antibiotics fail to kill flu viruses?'),
        prompt: q('Nhận xét nào đúng khi so sánh virus và vi khuẩn?', 'Which statement accurately compares viruses and bacteria?'),
        options: [
          { text: q('Virus là loài vi khuẩn kích thước lớn hơn', 'Viruses are simply larger species of bacteria') },
          { text: q('Virus chưa có cấu tạo tế bào; kháng sinh chỉ diệt vi khuẩn', 'Viruses have no cell structure; antibiotics target bacteria') },
          { text: q('Virus tự quang hợp tạo thức ăn như cây xanh', 'Viruses photosynthesise food like green plants') }
        ],
        answer: 1,
        reveal: q('Virus chưa có cấu tạo tế bào, chỉ gồm vỏ protein và lõi vật chất di truyền. Thuốc kháng sinh chỉ diệt vi khuẩn, còn phòng bệnh do virus hữu hiệu nhất là tiêm vaccine!',
          'Viruses lack a cell structure, having only a protein coat and genetic core. Antibiotics kill bacteria, while vaccination is the most effective defence against viral diseases!')
      },

      explore: {
        intro: q('Bấm các nút để so sánh cấu tạo, cách nhân lên và tác dụng của kháng sinh đối với Virus và Vi khuẩn.',
          'Tap the buttons to compare structure, reproduction, and antibiotic effects for Viruses and Bacteria.'),
        widget: 'b6-viruses/compare-bv',
        tasks: [
          { id: 'inspect-one', auto: true, text: q('Xem chi tiết ít nhất một nhóm (Virus hoặc Vi khuẩn).', 'Inspect at least one group (Virus or Bacteria).') },
          { id: 'compare-both', auto: true, text: q('Xem đủ cả Virus và Vi khuẩn để nắm rõ điểm khác biệt.', 'Inspect both Virus and Bacteria to see every difference.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Hình dạng, cấu tạo và vai trò của virus', 'Viral shapes, structure, and roles'),
            items: [
              {
                svg: picShapes(),
                alt: q('Ba dạng hình thái chính của virus: xoắn, khối và hỗn hợp.', 'Three main viral shapes: helical, polyhedral, and complex.'),
                text: q('Virus siêu nhỏ, cần kính hiển vi điện tử; ba dạng chính là xoắn (cúm), khối (HIV) và hỗn hợp (thể thực khuẩn).', 'Viruses need an electron microscope; three main shapes are helical (flu), polyhedral (HIV), and complex (bacteriophage).')
              },
              {
                svg: picStructure(),
                alt: q('Virus gồm vỏ protein và lõi vật chất di truyền, chưa có tế bào.', 'A virus has a protein coat and genetic core, with no cell.'),
                text: q('Virus chưa có cấu tạo tế bào, chỉ gồm vỏ protein và lõi di truyền; chỉ nhân lên trong tế bào sống.', 'Viruses lack cells, containing only a protein coat and genetic core; they multiply only inside living cells.')
              },
              {
                svg: picRoles(),
                alt: q('Virus giúp tạo vaccine, thuốc trừ sâu sinh học nhưng cũng gây nhiều bệnh.', 'Viruses help make vaccines and biopesticides but also cause diseases.'),
                text: q('Virus giúp sản xuất vaccine, thuốc trừ sâu sinh học nhưng cũng gây bệnh (cúm, sốt xuất huyết, khảm đậu...).', 'Viruses help make vaccines and biopesticides, yet also cause diseases (flu, dengue, bean mosaic).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q('Lưu ý an toàn: thuốc kháng sinh chỉ diệt vi khuẩn, KHÔNG chữa được bệnh do virus. Phòng bệnh hữu hiệu nhất là tiêm vaccine đúng lịch, giữ vệ sinh và tránh muỗi đốt.',
              'Safety: antibiotics target bacteria and do NOT cure viral diseases. The best prevention is timely vaccination, hygiene, and avoiding mosquito bites.')
          },
          {
            type: 'check',
            question: {
              id: 'b6vi-w1',
              type: 'mcq',
              kind: 'explain',
              prompt: q('Đặc điểm cấu tạo nào giúp phân biệt virus với vi khuẩn?',
                'Which structural feature distinguishes viruses from bacteria?'),
              options: [
                { text: q('Virus chưa có cấu tạo tế bào', 'Viruses have no cell structure'), correct: true, feedback: q('Chính xác! Vi khuẩn là đơn bào nhân sơ, còn virus chưa có cấu tạo tế bào.', 'Correct! Bacteria are single-celled prokaryotes, while viruses lack cells.') },
                { text: q('Virus có lục lạp xanh để quang hợp tạo chất hữu cơ', 'Viruses have green chloroplasts to photosynthesise food'), feedback: q('Virus không có lục lạp và không quang hợp được.', 'Viruses have no chloroplasts and cannot photosynthesise.') },
                { text: q('Virus lớn nên quan sát dễ dàng bằng kính lúp cầm tay', 'Viruses are large enough to see with a handheld lens'), feedback: q('Virus vô cùng nhỏ bé, chỉ nhìn thấy bằng kính hiển vi điện tử.', 'Viruses are ultra-tiny and require an electron microscope.') }
              ],
              explain: q('Virus chưa có cấu tạo tế bào, chỉ gồm vỏ protein và lõi vật chất di truyền.', 'Viruses lack a cell structure and have only a protein coat and genetic core.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b6vi-w2',
              type: 'mcq',
              kind: 'predict',
              prompt: q('Biện pháp nào được xem là hữu hiệu và cần thiết nhất để phòng nhiều bệnh do virus ở người?',
                'Which measure is the most effective and essential way to prevent many viral diseases in humans?'),
              options: [
                { text: q('Tiêm vaccine đúng lịch', 'Vaccination on schedule'), correct: true, feedback: q('Chuẩn xác! Vaccine giúp cơ thể làm quen trước với mầm bệnh để tiêu diệt nhanh khi gặp virus thật.', 'Spot on! Vaccines train the body to recognise and destroy the real virus quickly.') },
                { text: q('Uống thuốc kháng sinh mỗi tuần ngay cả khi đang khỏe', 'Take antibiotics every week even when feeling healthy'), feedback: q('Kháng sinh không diệt được virus và dùng bừa bãi rất có hại.', 'Antibiotics do not kill viruses and misuse is harmful.') },
                { text: q('Đóng kín mọi cửa sổ suốt cả ngày để ngăn không khí', 'Keep every window tightly shut all day to block air'), feedback: q('Phòng bệnh cần tiêm vaccine, giữ vệ sinh và không gian thông thoáng.', 'Prevention relies on vaccination, hygiene, and fresh ventilated air.') }
              ],
              explain: q('Tiêm vaccine là biện pháp hữu hiệu nhất để phòng nhiều bệnh do virus.', 'Vaccination is the most effective measure against many viral diseases.')
            }
          }
        ]
      },

      summary: {
        figure: { svg: picMap(), alt: q('Sơ đồ cấu tạo, hình dạng và phòng bệnh do virus.', 'Overview map of viral structure, shapes, and prevention.') },
        keyPoints: [
          { svg: picStructure(), alt: q('Cấu tạo virus.', 'Viral structure.'), text: q('Virus chưa có tế bào: vỏ protein và lõi di truyền.', 'Viruses lack cells: protein coat and genetic core.') },
          { svg: picShapes(), alt: q('Hình dạng virus.', 'Viral shapes.'), text: q('Ba dạng virus: xoắn, khối và hỗn hợp.', 'Three viral shapes: helical, polyhedral, complex.') },
          { svg: picRoles(), alt: q('Vai trò và phòng bệnh.', 'Roles and prevention.'), text: q('Tiêm vaccine phòng bệnh; kháng sinh không diệt virus.', 'Vaccinate to prevent; antibiotics do not kill viruses.') }
        ],
        links: [
          { lesson: 'b6-bacteria', note: q('Ôn lại Bài 27 (Vi khuẩn) để thấy rõ vi khuẩn có tế bào nhân sơ còn virus chưa có cấu tạo tế bào.', 'Review Lesson 27 (Bacteria) to contrast prokaryotic cells with acellular viruses.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'b6vi-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Hai thành phần cơ bản có ở mọi virus là gì?',
              'What are the two basic components found in every virus?'),
            options: [
              { text: q('Vỏ protein và lõi vật chất di truyền', 'Protein coat and genetic material core'), correct: true, feedback: q('Đúng rồi! Mọi virus đều gồm vỏ protein bao bọc lõi vật chất di truyền (DNA hoặc RNA).', 'Right! Every virus has a protein coat enclosing a genetic core (DNA or RNA).') },
              { text: q('Thành tế bào cellulose và không bào trung tâm lớn', 'Cellulose cell wall and large central vacuole'), feedback: q('Đó là đặc điểm của tế bào thực vật, không phải virus.', 'Those belong to plant cells, not viruses.') },
              { text: q('Màng nhân hoàn chỉnh, ti thể và bộ máy quang hợp', 'True nuclear membrane, mitochondria, and chloroplasts'), feedback: q('Virus chưa có cấu tạo tế bào nên không có nhân hay bào quan.', 'Viruses lack cells and have no nucleus or organelles.') },
              { text: q('Roi bơi dài, thành tế bào cứng và tế bào chất đặc', 'Long swimming flagellum, rigid wall, and thick cytoplasm'), feedback: q('Đó là cấu tạo của tế bào vi khuẩn, không phải virus.', 'That describes bacterial cells, not viruses.') }
            ],
            explain: q('Mọi virus đều gồm hai phần cơ bản là vỏ protein và lõi vật chất di truyền.', 'All viruses consist of a protein coat and a genetic material core.')
          },
          {
            id: 'b6vi-p2',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: picVaccine(), alt: q('Ba bước bảo vệ cơ thể khi tiêm vaccine.', 'Three steps of protection from vaccination.') },
            prompt: q('Quan sát sơ đồ cơ chế hoạt động của vaccine. Vì sao tiêm vaccine giúp cơ thể phòng được bệnh do virus?',
              'Look at the vaccine diagram. Why does vaccination protect the body against viral diseases?'),
            options: [
              { text: q('Đưa mầm bệnh yếu hoặc đã chết để cơ thể tập ghi nhớ và tiêu diệt nhanh', 'Introduces weak or dead germs so the body learns to destroy them fast'), correct: true, feedback: q('Tuyệt vời! Cơ thể làm quen trước với mầm bệnh an toàn để sẵn sàng tiêu diệt virus thật.', 'Great! The body trains safely beforehand so it can rapidly destroy the real virus.') },
              { text: q('Tạo lớp vỏ cứng bên ngoài da ngăn mọi hạt bụi và virus chạm vào quần áo', 'Forms a hard outer shell on skin blocking all dust and viruses from clothes'), feedback: q('Vaccine huấn luyện hệ miễn dịch bên trong cơ thể, không tạo vỏ cứng ngoài da.', 'Vaccines train the internal immune system, not an external shell.') },
              { text: q('Đưa kháng sinh liều cao ở lại mãi trong máu để hòa tan vỏ protein virus', 'Keeps high-dose antibiotics in blood forever to dissolve viral protein coats'), feedback: q('Vaccine không phải kháng sinh; kháng sinh không tiêu diệt được virus.', 'Vaccines are not antibiotics, and antibiotics cannot kill viruses.') },
              { text: q('Làm toàn bộ tế bào người ngừng phân chia để virus không còn nơi kí sinh', 'Stops all human cells from dividing so viruses have nowhere to live'), feedback: q('Tế bào người vẫn hoạt động bình thường; vaccine chỉ giúp cơ thể nhận diện mầm bệnh.', 'Human cells keep working normally; vaccines help the body recognise pathogens.') }
            ],
            explain: q('Vaccine chứa mầm bệnh đã chết hoặc làm suy yếu giúp cơ thể làm quen và tiêu diệt nhanh virus thật.', 'Vaccines contain dead or weakened pathogens that train the body to eliminate the real virus quickly.')
          },
          {
            id: 'b6vi-p3',
            type: 'mcq',
            kind: 'find-error',
            prompt: q('Bạn An nói: "Virus chỉ toàn gây hại, hoàn toàn không mang lại lợi ích nào cho con người." Chỗ sai của An là gì?',
              'An says: "Viruses only cause harm and bring zero benefits to humans." What is An\'s mistake?'),
            options: [
              { text: q('Virus giúp sản xuất vaccine, chế phẩm sinh học và thuốc trừ sâu sinh học', 'Viruses help make vaccines, biologics, and biopesticides'), correct: true, feedback: q('Rất tốt! Virus còn được dùng làm vaccine, hormone, thuốc trừ sâu sinh học và chuyển gene tạo giống cây tốt.', 'Well done! Viruses are also applied in vaccines, hormones, biopesticides, and crop gene transfer.') },
              { text: q('Virus quang hợp mạnh ngoài nắng tạo ra phần lớn khí oxygen cho Trái Đất', 'Viruses photosynthesise in sunlight to make most of Earth\'s oxygen'), feedback: q('Virus không quang hợp được; thực vật và tảo mới quang hợp tạo oxygen.', 'Viruses do not photosynthesise; plants and algae produce oxygen.') },
              { text: q('Virus trực tiếp lên men sữa tươi thành sữa chua và muối dưa cải hằng ngày', 'Viruses directly ferment fresh milk into yogurt and pickle vegetables daily'), feedback: q('Lên men sữa chua là vai trò của vi khuẩn lactic, không phải virus.', 'Yogurt fermentation is done by lactic bacteria, not viruses.') },
              { text: q('An nói đúng vì mọi loài virus đều là vi khuẩn gây bệnh truyền nhiễm nguy hiểm', 'An is right because every virus is a dangerous infectious bacterium'), feedback: q('Virus không phải vi khuẩn và con người đã ứng dụng nhiều loài virus có ích.', 'Viruses are not bacteria, and many viruses have useful applications.') }
            ],
            explain: q('Virus có nhiều ứng dụng có ích trong y học (vaccine, chế phẩm sinh học) và nông nghiệp (thuốc trừ sâu sinh học).', 'Viruses have valuable uses in medicine (vaccines, biologics) and agriculture (biopesticides).')
          },
          {
            id: 'b6vi-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: q('Nếu một hạt virus nằm hoàn toàn bên ngoài tế bào sống trên mặt bàn khô thì điều gì xảy ra với khả năng nhân lên của nó?',
              'If a virus particle sits completely outside any living cell on a dry desk, what happens to its ability to multiply?'),
            options: [
              { text: q('Không thể tự nhân lên vì virus chỉ nhân lên trong tế bào vật chủ sống', 'Cannot multiply, since viruses replicate only inside living host cells'), correct: true, feedback: q('Hoàn toàn đúng! Virus sống kí sinh nội bào bắt buộc nên không tự sinh sản ngoài tế bào sống.', 'Exactly! As obligate intracellular parasites, viruses cannot multiply outside living cells.') },
              { text: q('Nó tự hút bụi trên mặt bàn rồi phân đôi nhanh chóng thành hàng nghìn virus', 'It feeds on desk dust and rapidly splits in half into thousands of viruses'), feedback: q('Virus chưa có tế bào nên không thể tự ăn hay tự phân đôi ngoài tế bào sống.', 'Lacking cells, viruses cannot feed or divide outside a living host.') },
              { text: q('Nó lớn phồng lên thành một con vi khuẩn hình cầu có đầy đủ roi bơi', 'It swells up into a spherical bacterium complete with swimming flagella'), feedback: q('Virus không bao giờ biến thành vi khuẩn.', 'Viruses never transform into bacteria.') },
              { text: q('Nó tự mọc rễ nhỏ bám xuống mặt bàn gỗ để hút hơi nước trong không khí', 'It grows tiny roots into the wooden desk to absorb moisture from air'), feedback: q('Virus không có cấu tạo tế bào hay rễ.', 'Viruses have neither cells nor roots.') }
            ],
            explain: q('Virus sống kí sinh nội bào bắt buộc, chỉ nhân lên được bên trong tế bào vật chủ sống.', 'Viruses are obligate intracellular parasites that replicate only inside living cells.')
          },
          {
            id: 'b6vi-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Nhóm bệnh nào sau đây đều do virus gây ra ở người (theo SGK KHTN 6)?',
              'Which group of human diseases is caused entirely by viruses (per the textbook)?'),
            options: [
              { text: q('Cúm, thủy đậu, quai bị, sốt xuất huyết', 'Flu, chickenpox, mumps, dengue'), correct: true, feedback: q('Quá chuẩn! Cúm, thủy đậu, quai bị và sốt xuất huyết đều do virus gây ra.', 'Spot on! Flu, chickenpox, mumps, and dengue are all viral diseases.') },
              { text: q('Bệnh tả, lao phổi, nhiễm khuẩn da và uốn ván', 'Cholera, tuberculosis, skin staph infection, and tetanus'), feedback: q('Đây là nhóm bệnh do vi khuẩn gây ra (Bài 27), không phải virus.', 'Those are bacterial diseases (Lesson 27), not viral.') },
              { text: q('Sốt rét, kiết lị amip, hắc lào và nấm kẽ chân', 'Malaria, amoebic dysentery, ringworm, and athlete\'s foot'), feedback: q('Sốt rét và kiết lị do nguyên sinh vật; hắc lào do nấm.', 'Malaria and dysentery are protist diseases; ringworm is fungal.') },
              { text: q('Cúm, viêm gan B, lao phổi và bệnh tả đường ruột', 'Flu, hepatitis B, tuberculosis, and intestinal cholera'), feedback: q('Lao phổi và tả do vi khuẩn gây ra, không phải virus.', 'Tuberculosis and cholera are bacterial, not viral.') }
            ],
            explain: q('Cúm, thủy đậu, quai bị và sốt xuất huyết đều là các bệnh do virus gây ra ở người.', 'Flu, chickenpox, mumps, and dengue are all human viral diseases.')
          },
          {
            id: 'b6vi-p6',
            type: 'mcq',
            kind: 'predict',
            prompt: q('Virus cúm và virus Ebola thuộc dạng hình thái nào trong ba dạng chính của virus?',
              'Which of the three main viral shapes do influenza and Ebola viruses belong to?'),
            options: [
              { text: q('Dạng xoắn', 'Helical shape'), correct: true, feedback: q('Chính xác! Virus cúm và Ebola thuộc dạng xoắn; HIV thuộc dạng khối; thể thực khuẩn thuộc dạng hỗn hợp.', 'Correct! Flu and Ebola are helical; HIV is polyhedral; bacteriophages are complex.') },
              { text: q('Dạng hỗn hợp có đầu khối và đuôi gắn sợi', 'Complex shape with a polyhedral head and tail fibres'), feedback: q('Đó là dạng của thể thực khuẩn T4, không phải virus cúm.', 'That describes bacteriophage T4, not influenza.') },
              { text: q('Dạng hình que thẳng cứng giống trực khuẩn lao', 'Rigid straight rod shape like tuberculosis bacilli'), feedback: q('Hình que là dạng của vi khuẩn, không phải 3 dạng chính của virus.', 'Rod-shaped is a bacterial shape, not one of the 3 main viral shapes.') },
              { text: q('Dạng hình cầu xếp thành chuỗi dài trong nước', 'Spherical cells linked in long chains in water'), feedback: q('Hình cầu xếp chuỗi là đặc trưng của một số cầu khuẩn.', 'Chains of spheres are typical of certain bacteria.') }
            ],
            explain: q('Virus cúm và virus Ebola thuộc dạng xoắn.', 'Influenza and Ebola viruses have a helical shape.')
          }
        ]
      },

      apply: {
        intro: q('Vận dụng kiến thức về virus để phòng bệnh hằng ngày và hiểu ứng dụng sinh học an toàn.',
          'Apply knowledge of viruses to everyday disease prevention and safe biological applications.'),
        figure: { svg: picPrevent(), alt: q('Ba cách phòng bệnh do virus: tiêm vaccine, giữ vệ sinh và tránh muỗi đốt.', 'Three ways to prevent viral illness: vaccines, hygiene, and avoiding mosquito bites.') },
        mission: q('Kiểm tra sổ tiêm chủng hoặc hỏi người lớn về 2 loại vaccine phòng bệnh do virus mà con đã được tiêm.',
          'Check your vaccination record or ask a parent about 2 viral vaccines you have received.'),
        questions: [
          {
            id: 'b6vi-a1',
            type: 'mcq',
            kind: 'real-world',
            figure: { svg: picPrevent(), alt: q('Tiêm vaccine, giữ vệ sinh và tránh muỗi đốt giúp phòng bệnh do virus.', 'Vaccination, hygiene, and mosquito control prevent viral diseases.') },
            prompt: q('Mùa mưa có nhiều vũng nước đọng và muỗi sinh sôi. Để phòng bệnh sốt xuất huyết do virus Dengue, cách làm nào đúng nhất?',
              'During the rainy season, puddles and mosquitoes increase. What is the best way to prevent dengue caused by Dengue virus?'),
            options: [
              { text: q('Diệt bọ gậy, đậy kín dụng cụ chứa nước và ngủ màn tránh muỗi đốt', 'Eliminate larvae, cover water containers, and sleep under mosquito nets'), correct: true, feedback: q('Rất tinh ý! Virus sốt xuất huyết truyền qua muỗi đốt nên diệt bọ gậy và ngủ màn là cách phòng trực tiếp nhất.', 'Smart! Dengue spreads via mosquito bites, so larva control and nets stop transmission directly.') },
              { text: q('Uống thuốc kháng sinh dự phòng mỗi sáng cho cả nhà suốt mùa mưa', 'Take preventive antibiotics every morning throughout the rainy season'), feedback: q('Kháng sinh không diệt được virus và uống dự phòng tùy tiện rất có hại.', 'Antibiotics do not kill viruses and casual preventive use is harmful.') },
              { text: q('Chỉ rửa tay trước khi ăn mà vẫn để lu vại nước đọng không đậy nắp', 'Only wash hands before meals while leaving water jars uncovered'), feedback: q('Nước đọng không đậy nắp là nơi muỗi truyền sốt xuất huyết đẻ trứng.', 'Uncovered water jars allow dengue mosquitoes to breed.') },
              { text: q('Đun sôi toàn bộ nước uống nhưng không bao giờ mắc màn khi đi ngủ', 'Boil all drinking water while never using a mosquito net at night'), feedback: q('Sốt xuất huyết truyền qua vết muỗi đốt nên cần ngủ màn và diệt muỗi.', 'Dengue spreads through mosquito bites, so nets and mosquito control are essential.') }
            ],
            explain: q('Phòng sốt xuất huyết bằng cách diệt bọ gậy, đậy kín dụng cụ chứa nước và ngủ màn tránh muỗi đốt.', 'Prevent dengue by eliminating larvae, covering water containers, and sleeping under nets.')
          },
          {
            id: 'b6vi-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Nông dân phun thuốc trừ sâu sinh học từ virus chuyên diệt sâu hại rau. Ưu điểm chính của cách này so với thuốc hóa học là gì?',
              'Farmers spray a viral biopesticide targeting vegetable caterpillars. What is its main advantage over chemical sprays?'),
            options: [
              { text: q('Không gây ô nhiễm môi trường', 'Does not pollute the environment'), correct: true, feedback: q('Chuẩn luôn! Theo SGK, thuốc trừ sâu sinh học từ virus diệt sâu hại chọn lọc và không gây ô nhiễm môi trường.', 'Right on! Viral biopesticides control pests selectively without polluting the environment.') },
              { text: q('Làm cây rau lớn gấp nhiều lần mà không cần nước hay ánh sáng', 'Makes vegetables grow many times bigger without water or sunlight'), feedback: q('Thuốc trừ sâu sinh học giúp bảo vệ cây khỏi sâu hại, không thay thế nước và ánh sáng.', 'Biopesticides protect crops from pests; plants still need water and sunlight.') },
              { text: q('Tiêu diệt sạch mọi sinh vật trong đất kể cả giun đất và ong mật', 'Eliminates every living creature in the field including earthworms and bees'), feedback: q('Thuốc trừ sâu sinh học từ virus có tính chọn lọc cao, an toàn hơn cho sinh vật có ích.', 'Viral biopesticides act selectively and are safer for beneficial organisms.') },
              { text: q('Giúp rau tươi xanh nhiều tháng ngoài trời nắng nóng mà không héo', 'Keeps harvested vegetables fresh for months under hot sun without wilting'), feedback: q('Vai trò của thuốc là diệt sâu hại an toàn cho môi trường, không phải bảo quản rau sau thu hoạch.', 'It controls pests safely rather than preserving harvested vegetables in the sun.') }
            ],
            explain: q('Thuốc trừ sâu sinh học từ virus diệt sâu hại hiệu quả mà không gây ô nhiễm môi trường.', 'Viral biopesticides control pests effectively without environmental pollution.')
          },
          {
            id: 'b6vi-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q('Khi bị cảm cúm do virus, vì sao em không nên tự mua kháng sinh uống? Nêu 2 việc cần làm để phòng bệnh do virus cho bản thân và gia đình.',
              'When you have viral flu, why should you not buy antibiotics yourself? Name 2 actions to prevent viral illnesses for yourself and your family.'),
            points: [
              q('Kháng sinh chỉ diệt vi khuẩn, không chữa được bệnh do virus', 'Antibiotics target bacteria only and do not cure viral illness'),
              q('Tiêm vaccine đầy đủ đúng lịch để phòng bệnh chủ động', 'Get vaccinated on schedule for active disease prevention'),
              q('Giữ vệ sinh cá nhân, đeo khẩu trang, ăn uống điều độ hoặc diệt muỗi', 'Keep hygiene, wear masks, eat/rest well, or control mosquitoes')
            ],
            model: q('Em không tự uống kháng sinh vì kháng sinh chỉ diệt vi khuẩn, không diệt được virus cúm. Để phòng bệnh do virus, cả nhà cần tiêm vaccine đúng lịch, giữ vệ sinh sạch sẽ (rửa tay, đeo khẩu trang khi ốm), ăn uống điều độ và ngủ màn tránh muỗi đốt.',
              'I should not take antibiotics because they target bacteria and cannot kill flu viruses. To prevent viral diseases, my family should get vaccinated on schedule, practise good hygiene (handwashing, masks when sick), stay healthy, and use mosquito nets.'),
            explain: q('Kháng sinh không diệt virus; phòng bệnh hữu hiệu nhất là tiêm vaccine kết hợp vệ sinh và sinh hoạt điều độ.', 'Antibiotics do not kill viruses; prevention relies on vaccination, hygiene, and healthy habits.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-vi-struct', front: q('Hai thành phần cơ bản của virus là gì?', 'What are the two basic parts of a virus?'), back: q('Vỏ protein và lõi vật chất di truyền (DNA hoặc RNA); virus chưa có cấu tạo tế bào.', 'A protein coat and a genetic material core (DNA or RNA); viruses have no cell structure.'), figure: { svg: picStructure(), alt: q('Cấu tạo virus.', 'Viral structure.') } },
          { id: 'r-vi-shape', front: q('Kể tên 3 dạng hình thái chính của virus.', 'Name the 3 main viral shapes.'), back: q('Dạng xoắn (cúm, Ebola), dạng khối (HIV, bại liệt) và dạng hỗn hợp (thể thực khuẩn T4).', 'Helical (flu, Ebola), polyhedral (HIV, polio), and complex (bacteriophage T4).'), figure: { svg: picShapes(), alt: q('Ba dạng virus.', 'Three viral shapes.') } },
          { id: 'r-vi-life', front: q('Virus nhân lên ở đâu?', 'Where can viruses multiply?'), back: q('Chỉ nhân lên được bên trong tế bào của sinh vật sống (sống kí sinh nội bào bắt buộc).', 'Only inside living host cells (obligate intracellular parasites).'), figure: { svg: picHook(), alt: q('Virus chưa có tế bào.', 'Acellular virus.') } },
          { id: 'r-vi-good', front: q('Nêu 2 ứng dụng có ích của virus trong y học và nông nghiệp.', 'Give 2 useful applications of viruses in medicine and agriculture.'), back: q('Sản xuất vaccine, chế phẩm sinh học (hormone, protein); làm thuốc trừ sâu sinh học và chuyển gene tạo giống tốt.', 'Making vaccines and biologics (hormones, proteins); viral biopesticides and crop gene transfer.'), figure: { svg: picRoles(), alt: q('Vai trò của virus.', 'Roles of viruses.') } },
          { id: 'r-vi-prev', front: q('Biện pháp phòng bệnh do virus hữu hiệu nhất là gì? Kháng sinh có diệt được virus không?', 'What is the best prevention against viral diseases? Do antibiotics kill viruses?'), back: q('Tiêm vaccine đúng lịch kết hợp vệ sinh tốt và tránh muỗi đốt. Kháng sinh KHÔNG diệt được virus.', 'Timely vaccination plus hygiene and avoiding mosquitoes. Antibiotics do NOT kill viruses.'), figure: { svg: picPrevent(), alt: q('Phòng bệnh do virus.', 'Preventing viral illness.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
