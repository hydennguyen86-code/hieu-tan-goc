(function (root) {
  'use strict';
  var KL = root.KL;
  var S = {
    wrap: function (w, h, inner) {
      return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
    },
    rect: function (x, y, w, h, o) {
      o = o || {};
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (o.rx ? ' rx="' + o.rx + '"' : '') +
        (o.fill ? ' fill="' + o.fill + '"' : '') +
        (o.stroke ? ' stroke="' + o.stroke + '"' : '') +
        (o.sw ? ' stroke-width="' + o.sw + '"' : '') + '/>';
    },
    line: function (x1, y1, x2, y2, o) {
      o = o || {};
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' +
        (o.stroke ? ' stroke="' + o.stroke + '"' : '') +
        (o.sw ? ' stroke-width="' + o.sw + '"' : '') + '/>';
    },
    t: function (x, y, vi, en, o) {
      o = o || {};
      return KL.svg.t(x, y, vi, en, {
        size: o.size || 19,
        anchor: o.anchor || 'middle',
        fill: o.fill,
        weight: o.bold ? 700 : o.weight
      });
    }
  };

  function q(vi, en) { return { vi: vi, en: en }; }

  function figHook() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 34, 'Bệnh di truyền KHÔNG lây nhiễm', 'Genetic disorders are NOT contagious', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.rect(20, 68, 170, 126, { rx: 10, fill: '#1e293b', stroke: '#f472b6', sw: 2 }),
      S.t(105, 106, 'Bạch tạng', 'Albinism', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(105, 154, 'Đột biến gene lặn', 'Recessive gene', { size: 19, anchor: 'middle', fill: '#f472b6' }),
      S.rect(210, 68, 170, 126, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(295, 106, 'Tiếp xúc hằng ngày', 'Daily contact', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(295, 154, 'Hoàn toàn an toàn', 'Completely safe', { size: 19, anchor: 'middle', fill: '#34d399' })
    ].join(''));
  }

  function figDiseaseVsDefect() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Phân biệt bệnh và tật di truyền', 'Genetic diseases vs defects', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 98, 'Bệnh / Hội chứng', 'Disease / Syndrome', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Down, Turner, bạch tạng', 'Down, Turner, albinism', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(294, 98, 'Tật (hình thái)', 'Defect (morphology)', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Hở môi, dính ngón', 'Cleft lip, fused digits', { size: 19, anchor: 'middle', fill: '#38bdf8' })
    ].join(''));
  }

  function figMarriageRules() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Cơ sở di truyền trong hôn nhân', 'Genetic basis of marriage rules', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#450a0a', stroke: '#f87171', sw: 2 }),
      S.t(106, 98, 'Cấm cận huyết', 'No close kin', { size: 19, anchor: 'middle', fill: '#f87171', bold: true }),
      S.t(106, 148, 'Trong phạm vi 3 đời', 'Within 3 generations', { size: 19, anchor: 'middle', fill: '#ffffff' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 98, 'Độ tuổi kết hôn', 'Legal age', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.t(294, 148, 'Nam ≥ 20 · Nữ ≥ 18', 'M ≥ 20 · F ≥ 18', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  function figGeneticTech() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Chuyển gene nhờ thể truyền plasmid', 'Gene transfer via plasmid vector', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true }),
      S.rect(20, 68, 108, 120, { rx: 10, fill: '#1e293b', stroke: '#fbbf24', sw: 2 }),
      S.t(74, 122, 'Gene đích', 'Target gene', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(146, 68, 108, 120, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(200, 122, 'Plasmid', 'Plasmid', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(272, 68, 108, 120, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(326, 122, 'Ngô Bt / Lúa', 'Bt corn / Rice', { size: 19, anchor: 'middle', fill: '#34d399', bold: true })
    ].join(''));
  }

  function figMedicalForensic() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Y học, pháp y và môi trường', 'Medicine, forensics, environment', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(106, 98, 'Y học sinh học', 'Biomedicine', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true }),
      S.t(106, 148, 'Insulin, mRNA, gene', 'Insulin, mRNA, gene', { size: 19, anchor: 'middle', fill: '#ffffff' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 98, 'Pháp y & Xử lí', 'Forensics & Clean', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.t(294, 148, 'DNA · Vi khuẩn dầu', 'DNA · Oil bacteria', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  function figSummary() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Di truyền người & Công nghệ gene', 'Human genetics & Gene tech', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 98, 'Bảo vệ sức khoẻ', 'Health & Ethics', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Tránh cận huyết 3 đời', 'No kin < 3 gen.', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 98, 'Ứng dụng an toàn', 'Safe applications', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Nông · Y · Pháp y', 'Agri · Med · DNA', { size: 19, anchor: 'middle', fill: '#a7f3d0' })
    ].join(''));
  }

  function figConnectChrom() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Liên hệ Bài 46: Đột biến NST ở người', 'Link to Lesson 46: Human chroms', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 64, 172, 130, { rx: 10, fill: '#450a0a', stroke: '#f87171', sw: 2 }),
      S.t(106, 102, 'Hội chứng Down', 'Down syndrome', { size: 19, anchor: 'middle', fill: '#f87171', bold: true }),
      S.t(106, 152, 'Thừa 1 NST số 21', 'Extra chr 21', { size: 19, anchor: 'middle', fill: '#ffffff' }),
      S.rect(208, 64, 172, 130, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(294, 102, 'Hội chứng Turner', 'Turner syndrome', { size: 19, anchor: 'middle', fill: '#818cf8', bold: true }),
      S.t(294, 152, 'Thiếu / mất đoạn X', 'Missing / del X', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  KL.registerLesson({
    id: 'b9-human-genetics',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao pháp luật cấm kết hôn cận huyết trong 3 đời, và công nghệ di truyền tạo ra ngô Bt hay insulin như thế nào?',
      'Why does law forbid marriage within 3 generations, and how does genetic engineering produce Bt corn or insulin?'
    ),
    terms: [
      q('Bệnh di truyền / Tật di truyền', 'Genetic disease / Genetic defect'),
      q('Hôn nhân cận huyết', 'Consanguineous marriage'),
      q('Công nghệ di truyền', 'Genetic engineering'),
      q('Thể truyền (plasmid / vector)', 'Vector (plasmid / viral vector)'),
      q('Đạo đức sinh học', 'Bioethics')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-17', title: { vi: 'Di truyền học với con người', en: 'Human genetics' }, url: 'https://www.youtube.com/watch?v=BlYfXreYS-w' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Ứng dụng công nghệ di truyền', en: 'Genetic technology' }, url: 'https://www.youtube.com/watch?v=36bmSFb5fOE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-17', title: { vi: 'Bệnh, tật di truyền', en: 'Inherited diseases' }, url: 'https://www.youtube.com/watch?v=YbzYD2n1Yas' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Cách vi khuẩn tạo insulin nhờ chuyển gene bằng plasmid', 'How genetic engineering makes insulin with plasmids'),
        url: 'https://www.youtube.com/results?search_query=genetic+engineering+insulin+plasmid+explained'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giám định DNA trong pháp y và xác định huyết thống', 'DNA fingerprinting in forensics explained'),
        url: 'https://www.youtube.com/results?search_query=DNA+fingerprinting+forensics+biology+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Trong lớp có một bạn bị bạch tạng (tóc trắng, da rất sáng). Một vài em nhỏ sợ ngồi gần bạn vì nghĩ bệnh sẽ lây qua tiếp xúc hằng ngày.',
          'A classmate has albinism (white hair, very pale skin). Younger students hesitate to sit nearby, fearing it might spread through everyday contact.'
        ),
        prompt: q(
          'Giải thích nào đúng về nguyên nhân của bệnh bạch tạng ở người?',
          'Which explanation accurately describes the cause of albinism in humans?'
        ),
        figure: { svg: figHook(), alt: q('Bệnh bạch tạng do đột biến gene lặn và không lây nhiễm', 'Albinism is caused by a recessive gene mutation and is not contagious') },
        options: [
          { text: q('Do vi khuẩn lây qua đường hô hấp nên cần giữ khoảng cách khi nói chuyện', 'Caused by airborne bacteria, so keeping distance during conversation is needed') },
          { text: q('Do đột biến gene lặn tổng hợp sắc tố melanin, hoàn toàn không lây khi tiếp xúc', 'Caused by a recessive mutation in melanin synthesis and cannot spread by contact') },
          { text: q('Do ăn thiếu chất sắt lúc nhỏ nên có thể truyền sang bạn cùng bàn', 'Caused by low iron in childhood and able to pass to seatmates') }
        ],
        answer: 1,
        reveal: q(
          'Bệnh bạch tạng là bệnh di truyền do đột biến gene lặn quy định tổng hợp melanin trên NST thường; bệnh di truyền không do vi khuẩn hay virus lây từ người sang người nên ngồi gần hoàn toàn an toàn.',
          'Albinism is an inherited disorder from a recessive autosomal mutation affecting melanin synthesis; genetic disorders never spread by contact, so sitting together is completely safe.'
        )
      },
      explore: {
        intro: q(
          'Chọn từng mức quan hệ họ hàng để xem nguy cơ hai allele lặn gây bệnh gặp nhau tăng mạnh thế nào khi kết hôn cận huyết.',
          'Select each family relationship level to see how strongly the risk of pairing harmful recessive alleles rises with close-kin marriage.'
        ),
        widget: 'b9-human-genetics/consanguinity-risk',
        tasks: [
          { id: 'b9hg-t1', auto: true, text: q('Xem mức nguy cơ tự nhiên (3 – 4%) ở cặp không cùng huyết thống.', 'Check the baseline 3 – 4% risk for unrelated parents.') },
          { id: 'b9hg-t2', auto: true, text: q('So sánh với họ hàng xa (ngoài 3 đời).', 'Compare with distant relatives beyond 3 generations.') },
          { id: 'b9hg-t3', auto: true, text: q('Chọn quan hệ trong phạm vi 3 đời để thấy tỉ lệ tăng lên 20 – 30%.', 'Select within 3 generations to see the risk surge to 20 – 30%.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. Bệnh, tật di truyền và hôn nhân', '1. Genetic disorders and marriage'),
            items: [
              {
                svg: figDiseaseVsDefect(),
                alt: q('Bệnh di truyền rối loạn chức năng, tật di truyền bất thường hình thái', 'Genetic diseases disrupt function; defects alter morphology'),
                text: q('Bệnh di truyền rối loạn chức năng (Down, Turner, bạch tạng); tật là bất thường hình thái (hở môi, dính ngón).', 'Genetic diseases disrupt function (Down, Turner, albinism); defects alter form (cleft lip, fused digits).')
              },
              {
                svg: figMarriageRules(),
                alt: q('Cấm kết hôn trong 3 đời; nam đủ 20 tuổi, nữ đủ 18 tuổi', 'No marriage within 3 generations; legal age M 20, F 18'),
                text: q('Luật cấm kết hôn 3 đời, cấm chọn giới tính; nam ≥ 20, nữ ≥ 18, tránh sinh sau 35.', 'Law bans kin marriage within 3 gen. and sex selection; age M ≥ 20, F ≥ 18; avoid birth after 35.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('2. Công nghệ di truyền và đạo đức sinh học', '2. Genetic engineering and bioethics'),
            items: [
              {
                svg: figGeneticTech(),
                alt: q('Chuyển gene nhờ plasmid tạo ngô Bt và lúa vàng', 'Gene transfer via plasmid creates Bt corn and golden rice'),
                text: q('Dùng thể truyền plasmid chuyển gene tạo ngô Bt kháng sâu, lúa vàng β-carotene, đu đủ kháng virus.', 'Plasmid vectors transfer genes to make Bt corn, β-carotene golden rice, and virus-resistant papaya.')
              },
              {
                svg: figMedicalForensic(),
                alt: q('Sản xuất insulin, vaccine mRNA, liệu pháp gene, giám định DNA', 'Producing insulin, mRNA vaccines, gene therapy, DNA forensics'),
                text: q('Y học tạo insulin, vaccine mRNA, liệu pháp gene; pháp y đối chiếu DNA; vi khuẩn phân giải dầu thải.', 'Medicine makes insulin, mRNA vaccines, gene therapy; forensics uses DNA; bacteria clean oil spills.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Đạo đức sinh học yêu cầu cân nhắc song song lợi ích (năng suất cao, thuốc cứu người) và nguy cơ (giảm đa dạng nguồn gene, phát tán gene tái tổ hợp, quy định ghi nhãn thực phẩm biến đổi gene).',
              'Bioethics weighs benefits (higher yields, life-saving medicines) alongside risks (lower genetic diversity, gene escape to wild relatives, and clear GMO labeling).'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9hg-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Đặc điểm nào giúp phân biệt "tật di truyền" với "bệnh di truyền" theo cách phân loại trong SGK?',
                'Which feature distinguishes a "genetic defect" from a "genetic disease" in the textbook?'
              ),
              options: [
                { text: q('Tật là bất thường hình thái; bệnh là rối loạn chức năng', 'Defect alters morphology; disease disrupts function'), correct: true, feedback: q('Chính xác! Nhiều tật di truyền có thể khắc phục thẩm mĩ và chức năng nhờ phẫu thuật.', 'Spot on! Many morphological defects can be repaired surgically.') },
                { text: q('Tật di truyền chỉ do tai nạn giao thông, còn bệnh di truyền do virus gây ra', 'Defects come solely from traffic accidents, whereas genetic diseases come from viruses'), feedback: q('Cả bệnh và tật di truyền đều bắt nguồn từ đột biến gene hoặc đột biến NST.', 'Both genetic diseases and defects stem from gene or chromosome mutations.') },
                { text: q('Tật di truyền luôn lây qua đường máu, còn bệnh di truyền không lây', 'Genetic defects spread through blood, while genetic diseases do not'), feedback: q('Cả bệnh lẫn tật di truyền đều không phải bệnh truyền nhiễm lây qua tiếp xúc hay máu.', 'Neither genetic diseases nor defects are infectious.') },
                { text: q('Tật di truyền không bao giờ liên quan đến đột biến gene trong tế bào', 'Genetic defects never involve gene mutations inside cells'), feedback: q('SGK nêu phần lớn tật hở khe môi, hàm và dính/thừa ngón đều liên quan đến đột biến gene.', 'The textbook notes cleft lip/palate and digit defects largely involve gene mutations.') }
              ],
              explain: q('Bệnh di truyền là rối loạn chức năng các cơ quan; tật di truyền là biến đổi bất thường về hình thái, phần nhiều có thể phẫu thuật tạo hình.', 'Genetic diseases disrupt organ function; genetic defects are morphological anomalies, many of which can be surgically corrected.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b9hg-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Trong quy trình tạo cây trồng biến đổi gene (như ngô Bt kháng sâu), vai trò của plasmid là gì?',
                'In creating genetically modified crops (such as pest-resistant Bt corn), what is the role of a plasmid?'
              ),
              options: [
                { text: q('Làm phân bón hoá học tưới trực tiếp lên lá ngô ngoài đồng ruộng', 'Acting as a chemical fertilizer sprayed directly onto corn leaves'), feedback: q('Plasmid là phân tử DNA vòng nhỏ dùng làm thể truyền gene trong phòng thí nghiệm.', 'A plasmid is a small circular DNA vector used in the lab, not a fertilizer.') },
                { text: q('Làm thể truyền (vector) mang gene đích cài vào hệ gene tế bào nhận', 'Serving as a vector carrying the target gene into the host cell’s genome'), correct: true, feedback: q('Đúng rồi! Gene diệt sâu từ vi khuẩn Bacillus thuringiensis được gắn vào plasmid để chuyển vào cây ngô.', 'Right! The pest-resistance gene from Bacillus thuringiensis is inserted into a plasmid to transfer into corn.') },
                { text: q('Tiêu diệt toàn bộ nhiễm sắc thể gốc của cây ngô trước khi gieo hạt', 'Destroying all original chromosomes of the corn plant before planting'), feedback: q('Chuyển gene chỉ bổ sung thêm gene mong muốn chứ không phá huỷ bộ NST của cây.', 'Gene transfer adds a desired gene without destroying the plant’s chromosomes.') },
                { text: q('Làm thuốc trừ sâu phun lên ruộng để xua đuổi sâu đục thân', 'Serving as a sprayed pesticide to repel stem borers'), feedback: q('Chính cây ngô sau chuyển gene tự tổng hợp protein kháng sâu, giảm phun thuốc trừ sâu.', 'The transformed corn itself makes the pest-resistant protein, reducing pesticide sprays.') }
              ],
              explain: q('Plasmid (hoặc virus đã làm bất hoạt trong liệu pháp gene) đóng vai trò thể truyền đưa gene đích vào tế bào nhận.', 'Plasmids (or modified viruses in gene therapy) act as vectors delivering target genes into recipient cells.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: figSummary(), alt: q('Tóm tắt di truyền học với con người và công nghệ di truyền', 'Summary of human genetics and genetic engineering') },
        keyPoints: [
          { svg: figDiseaseVsDefect(), alt: q('Bệnh di truyền và tật di truyền', 'Genetic diseases and defects'), text: q('Bệnh, tật di truyền do đột biến; hoàn toàn không lây nhiễm.', 'Genetic disorders stem from mutations and are non-contagious.') },
          { svg: figMarriageRules(), alt: q('Cấm kết hôn cận huyết trong 3 đời', 'No close-kin marriage within 3 generations'), text: q('Cấm kết hôn trong 3 đời giúp tránh cặp gene lặn có hại.', 'Banning marriage within 3 generations avoids pairing recessive disease alleles.') },
          { svg: figGeneticTech(), alt: q('Chuyển gene nhờ plasmid tạo ngô Bt, lúa vàng', 'Plasmid gene transfer creates Bt corn and golden rice'), text: q('Chuyển gene nhờ plasmid tạo ngô Bt, lúa vàng, insulin, vaccine.', 'Plasmid transfer yields Bt corn, golden rice, insulin, and vaccines.') },
          { svg: figMedicalForensic(), alt: q('Pháp y DNA và vi khuẩn làm sạch dầu', 'DNA forensics and oil-degrading bacteria'), text: q('Cần đánh giá đạo đức sinh học khi ứng dụng công nghệ gene.', 'Bioethical review is essential when applying gene technologies.') }
        ],
        links: [
          {
            lesson: 'b9-chromosome-mutation',
            note: q('Nhiều hội chứng di truyền ở người (Down, Turner) bắt nguồn trực tiếp từ đột biến số lượng và cấu trúc NST học ở Bài 46.', 'Several human syndromes (Down, Turner) arise directly from numerical or structural chromosome mutations in Lesson 46.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9hg-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnectChrom(), alt: q('Hội chứng Down thừa NST 21 và hội chứng Turner thiếu hoặc mất đoạn X', 'Down syndrome trisomy 21 and Turner syndrome missing or deleted X') },
            prompt: q(
              'Liên hệ Bài 46 (Đột biến nhiễm sắc thể): nguyên nhân nào gây ra hội chứng Turner ở nữ giới theo SGK?',
              'Connecting to Lesson 46 (Chromosome mutations): what causes Turner syndrome in females according to the textbook?'
            ),
            options: [
              { text: q('Thừa một chiếc nhiễm sắc thể thường ở cặp số 21 (2n + 1 = 47)', 'Having an extra autosome in pair 21 (2n + 1 = 47)'), feedback: q('Thừa một NST số 21 là nguyên nhân của hội chứng Down, không phải Turner.', 'An extra chromosome 21 causes Down syndrome, not Turner.') },
              { text: q('Thiếu một chiếc nhiễm sắc thể giới tính X hoặc mất đoạn NST X', 'Missing one X sex chromosome or having a deletion on an X chromosome'), correct: true, feedback: q('Chuẩn xác! Hội chứng Turner ở nữ do mất hoàn toàn hoặc mất một phần chiếc NST giới tính X thứ hai.', 'Exact! Turner syndrome in females results from missing an X chromosome or a deletion on it.') },
              { text: q('Có thêm một chiếc NST giới tính Y tạo thành bộ 44A + XXY', 'Having an extra Y chromosome forming 44A + XXY'), feedback: q('44A + XXY là hội chứng Klinefelter ở nam giới.', '44A + XXY is Klinefelter syndrome in males.') },
              { text: q('Chuyển đoạn giữa cặp NST số 9 và cặp NST số 22', 'Translocation between chromosomes 9 and 22'), feedback: q('Chuyển đoạn 9–22 liên quan tới ung thư bạch cầu tuỷ cấp tính.', 'Chromosome 9–22 translocation is associated with acute myeloid leukemia.') }
            ],
            explain: q('Hội chứng Down (> 90%) do thừa 1 NST số 21; hội chứng Turner ở nữ do thiếu 1 NST giới tính X hoặc mất đoạn X.', 'Down syndrome (> 90%) is caused by an extra chromosome 21; Turner syndrome in females is caused by a missing or partially deleted X.')
          },
          {
            id: 'b9hg-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Một bài đăng mạng xã hội viết: "Mọi sinh vật biến đổi gene đều chứa chất độc hại nên cần cấm hoàn toàn công nghệ di truyền trong y học và nông nghiệp." Nhận xét nào chỉ ra đúng chỗ sai?',
              'A social post claims: "Every GMO contains poison, so genetic engineering should be banned in both medicine and farming." Which response pinpoints the error?'
            ),
            options: [
              { text: q('Sai, GMO cấp phép an toàn; công nghệ gene tạo insulin, vaccine', 'Wrong, approved GMOs are safe and make insulin, vaccines'), correct: true, feedback: q('Chính xác! Cần đánh giá khoa học và đạo đức sinh học khách quan, không quy chụp cực đoan.', 'Correct! Objective scientific and bioethical review is needed rather than blanket claims.') },
              { text: q('Đúng hoàn toàn vì thuốc insulin hiện nay không hề liên quan tới công nghệ di truyền', 'Completely right because modern insulin has nothing to do with genetic engineering'), feedback: q('Insulin tái tổ hợp trị đái tháo đường là một trong những thành tựu nổi bật nhất của công nghệ di truyền.', 'Recombinant insulin for diabetes is one of genetic engineering’s landmark achievements.') },
              { text: q('Sai, vì sinh vật biến đổi gene không hề có bất kì nguy cơ môi trường nào cần theo dõi', 'Wrong, because GMOs carry zero environmental risks worth monitoring'), feedback: q('Bảng 48.1 SGK vẫn lưu ý các nguy cơ cần quản lí như giảm đa dạng nguồn gene hay phát tán gene sang loài hoang dại.', 'Textbook Table 48.1 still flags risks to manage, such as reduced gene diversity or gene escape to wild species.') },
              { text: q('Đúng, vì pháp y không thể sử dụng phân tích DNA nếu dùng công nghệ di truyền', 'Right, because forensics cannot analyze DNA when genetic engineering exists'), feedback: q('Phân tích dấu vết DNA trong pháp y là một ứng dụng quan trọng của di truyền học phân tử.', 'Forensic DNA profiling is an important application of molecular genetics.') }
            ],
            explain: q('Công nghệ di truyền đem lại nhiều lợi ích y học và nông nghiệp đã kiểm chứng, đồng thời cần quản lí nghiêm ngặt theo nguyên tắc đạo đức sinh học.', 'Genetic engineering delivers proven medical and agricultural benefits while requiring careful bioethical oversight.')
          },
          {
            id: 'b9hg-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu một khu vực bị ô nhiễm nặng bởi thuốc trừ sâu hoá học và chất phóng xạ kéo dài, điều gì có nguy cơ tăng lên trong cộng đồng dân cư?',
              'If a region suffers prolonged heavy pollution from chemical pesticides and radioactive substances, what risk rises in the local population?'
            ),
            options: [
              { text: q('Tần số đột biến tăng làm tăng bệnh, tật di truyền', 'Mutation rates rise, increasing genetic disorders'), correct: true, feedback: q('Đúng vậy! Phóng xạ, tia UV và nhiều hoá chất độc hại là các tác nhân gây đột biến làm tăng bệnh di truyền.', 'Yes! Radiation, UV, and toxic chemicals are mutagens that raise genetic disorder rates.') },
              { text: q('Tỉ lệ sinh con trai sẽ tự động chuyển thành 100% ở mọi gia đình', 'The birth rate of boys will automatically become 100% in every family'), feedback: q('Tác nhân gây đột biến không làm đổi cơ chế xác định giới tính sang 100% nam.', 'Mutagens do not turn human sex determination into 100% male.') },
              { text: q('Mọi gene lặn có hại đều bị tiêu diệt sạch giúp cộng đồng khoẻ mạnh hơn', 'All harmful recessive alleles are wiped out, making the community healthier'), feedback: q('Tác nhân ô nhiễm tạo thêm sai hỏng ngẫu nhiên trên DNA, đa số có hại.', 'Pollutants cause random DNA damage, mostly harmful.') },
              { text: q('Không có ảnh hưởng gì vì màng tế bào ngăn hoàn toàn mọi tia phóng xạ', 'No effect at all because cell membranes block all radioactive rays'), feedback: q('Bức xạ ion hoá có thể xuyên qua tế bào và làm đứt gãy DNA hoặc NST.', 'Ionizing radiation penetrates cells and damages DNA or chromosomes.') }
            ],
            explain: q('Các tác nhân vật lí (phóng xạ, tia UV) và hoá học (thuốc trừ sâu, thuốc diệt cỏ, hoá chất công nghiệp) làm tăng tần số đột biến gây bệnh, tật di truyền.', 'Physical mutagens (radiation, UV) and chemical mutagens (pesticides, herbicides, industrial chemicals) increase mutation rates and genetic disorders.')
          },
          {
            id: 'b9hg-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Vì sao SGK và Luật Hôn nhân và Gia đình khuyến cáo người phụ nữ không nên sinh con quá muộn (sau 35 tuổi)?',
              'Why do the textbook and family planning guidelines advise women against giving birth too late (after age 35)?'
            ),
            options: [
              { text: q('Vì sau 35 tuổi người mẹ không còn cặp NST giới tính XX trong tế bào trứng', 'Because after age 35 a mother loses her XX sex chromosomes in egg cells'), feedback: q('Tế bào người mẹ vẫn mang bộ NST nữ XX; vấn đề là nguy cơ sai sót phân li NST tăng theo tuổi.', 'Mothers still carry XX; the issue is a higher risk of chromosome nondisjunction with age.') },
              { text: q('Tăng nguy cơ rối loạn phân li NST (như hội chứng Down)', 'Higher risk of chromosome nondisjunction (like Down)'), correct: true, feedback: q('Chính xác! Tuổi mẹ cao làm tăng nguy cơ đột biến lệch bội ở thai nhi, đồng thời ảnh hưởng sức khoẻ mẹ.', 'Correct! Advanced maternal age raises aneuploidy risk in the fetus as well as maternal health risks.') },
              { text: q('Vì sau 35 tuổi người mẹ chỉ có thể sinh ra con bị bạch tạng', 'Because after age 35 a mother can only have children with albinism'), feedback: q('Bạch tạng là bệnh gene lặn từ cả bố và mẹ, không phụ thuộc tuổi 35.', 'Albinism is an autosomal recessive trait inherited from both parents, not caused by age 35.') },
              { text: q('Vì sau 35 tuổi luật pháp cấm tuyệt đối việc kết hôn và sinh con', 'Because the law strictly bans marriage and childbirth after age 35'), feedback: q('Đây là khuyến cáo y học – di truyền học, không phải điều cấm kết hôn.', 'This is a medical-genetic recommendation, not a legal ban on marriage.') }
            ],
            explain: q('Sinh con quá sớm hoặc sau 35 tuổi đều làm tăng rủi ro sức khoẻ cho mẹ và tăng nguy cơ đột biến NST (như hội chứng Down) ở con.', 'Giving birth too young or after 35 raises health risks for the mother and increases chromosome-mutation risks like Down syndrome.')
          },
          {
            id: 'b9hg-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trong y học hiện đại, phương pháp dùng virus đã làm bất hoạt làm thể truyền để đưa gene lành vào thay thế hoặc bổ sung cho gene bệnh (như ở bệnh u xơ nang) được gọi là gì?',
              'In modern medicine, what is the technique that uses a disabled virus vector to deliver a healthy gene to treat disorders like cystic fibrosis?'
            ),
            options: [
              { text: q('Liệu pháp gene (gene therapy)', 'Gene therapy'), correct: true, feedback: q('Tuyệt vời! Liệu pháp gene đưa gene lành vào tế bào bệnh nhân để phục hồi chức năng bình thường.', 'Great! Gene therapy delivers a healthy gene into patient cells to restore normal function.') },
              { text: q('Nhân giống vô tính bằng giâm cành', 'Asexual propagation by stem cutting'), feedback: q('Giâm cành là kĩ thuật nhân giống ở thực vật, không phải phương pháp chữa bệnh ở người.', 'Stem cutting is a plant propagation method, not a human medical treatment.') },
              { text: q('Lai phân tích kiểm tra kiểu gene', 'Testcrossing to check genotype'), feedback: q('Lai phân tích dùng trong nghiên cứu di truyền sinh vật thí nghiệm, không áp dụng để chữa bệnh cho người.', 'Testcrossing is used in experimental genetics, not human therapy.') },
              { text: q('Phẫu thuật thẩm mĩ tạo hình', 'Reconstructive cosmetic surgery'), feedback: q('Phẫu thuật tạo hình sửa chữa các tật hình thái như hở môi, còn đưa gene lành vào tế bào là liệu pháp gene.', 'Surgery repairs physical defects like cleft lip; delivering a healthy gene is gene therapy.') }
            ],
            explain: q('Liệu pháp gene sử dụng thể truyền (thường là virus đã loại bỏ khả năng gây bệnh) đưa gene lành vào tế bào để điều trị bệnh di truyền như u xơ nang.', 'Gene therapy uses modified viral vectors to deliver functional genes into cells to treat genetic diseases such as cystic fibrosis.')
          },
          {
            id: 'b9hg-p6',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu hiện tượng lựa chọn giới tính thai nhi (trọng nam khinh nữ) tiếp diễn trên diện rộng ở một quốc gia, hệ quả lớn nhất nào sẽ xảy ra?',
              'If prenatal sex selection continues widely in a country, what major consequence will follow?'
            ),
            options: [
              { text: q('Mất cân bằng giới tính, tăng phá thai, hại sức khoẻ nữ', 'Gender imbalance, more abortions, harm to women'), correct: true, feedback: q('Chính xác! Vì những hệ luỵ xã hội và y tế nghiêm trọng này mà Luật Hôn nhân và Gia đình nghiêm cấm lựa chọn giới tính thai nhi.', 'Correct! These serious social and health consequences are why law strictly forbids prenatal sex selection.') },
              { text: q('Tỉ lệ trẻ em mắc hội chứng Down sẽ giảm ngay về mức 0%', 'The rate of Down syndrome will immediately drop to 0%'), feedback: q('Chọn giới tính thai nhi không hề loại bỏ đột biến lệch bội NST số 21.', 'Sex selection does not eliminate trisomy 21.') },
              { text: q('Bộ NST giới tính của con người sẽ tự đổi từ XY sang ZZ', 'Human sex chromosomes will automatically switch from XY to ZZ'), feedback: q('Cơ chế NST giới tính ở người luôn là XX/XY, không đổi sang ZZ/ZW.', 'Human sex chromosomes remain XX/XY and do not change to ZZ/ZW.') },
              { text: q('Mọi cặp vợ chồng sẽ không còn cần tuân thủ độ tuổi kết hôn tối thiểu', 'Couples will no longer need to follow minimum marriage-age laws'), feedback: q('Quy định độ tuổi kết hôn (nam đủ 20, nữ đủ 18) vẫn luôn có hiệu lực.', 'Minimum marriage ages (20 for men, 18 for women) remain in force.') }
            ],
            explain: q('Lựa chọn giới tính thai nhi gây mất cân bằng tỉ số giới tính, tăng phá thai và giảm sức khoẻ phụ nữ, nên bị pháp luật nghiêm cấm.', 'Prenatal sex selection causes demographic imbalance, increased abortions, and harm to women’s health, so it is prohibited by law.')
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng kiến thức di truyền người và công nghệ di truyền vào tình huống pháp y, nông nghiệp và đời sống cộng đồng.',
          'Apply human genetics and genetic engineering to forensics, agriculture, and community life.'
        ),
        mission: q(
          'Giải thích ứng dụng giám định DNA, vai trò của cây trồng chuyển gene và hành động đúng đắn về hôn nhân, phòng bệnh di truyền.',
          'Explain DNA forensics, transgenic crop applications, and responsible choices on marriage and genetic disease prevention.'
        ),
        questions: [
          {
            id: 'b9hg-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Ở Việt Nam, cơ quan chức năng sử dụng phân tích mẫu DNA để xác định danh tính hài cốt liệt sĩ và tìm lại người thân cho nhiều gia đình. Cơ sở khoa học của việc này là gì?',
              'In Vietnam, authorities use DNA analysis to identify fallen soldiers’ remains and reunite families. What scientific principle makes this possible?'
            ),
            options: [
              { text: q('Mọi người trong cùng một quốc gia đều có trình tự DNA giống hệt nhau 100%', 'Everyone in the same country shares 100% identical DNA sequences'), feedback: q('Mỗi cá thể (trừ sinh đôi cùng trứng) có trình tự DNA đặc trưng riêng; người cùng huyết thống chia sẻ các dấu hiệu di truyền tương đồng.', 'Each person (except identical twins) has a distinct DNA profile, while close relatives share matching markers.') },
              { text: q('DNA đặc trưng cá thể và di truyền theo huyết thống', 'DNA is individual-specific and inherited by kinship'), correct: true, feedback: q('Chính xác! Đây là ứng dụng nhân văn rất quan trọng của công nghệ di truyền trong pháp y và xác định huyết thống.', 'Spot on! This is a deeply meaningful application of genetic technology in forensics and kinship identification.') },
              { text: q('Mẫu xương cũ luôn chứa nguyên vẹn vi khuẩn plasmid giống với người thân', 'Old bone samples always contain intact plasmid bacteria matching relatives'), feedback: q('Giám định huyết thống dựa trên DNA của chính cơ thể người, không phải plasmid vi khuẩn.', 'Kinship testing relies on human DNA, not bacterial plasmids.') },
              { text: q('Chỉ cần so sánh nhóm máu A, B, O là đủ khẳng định chính xác một cá nhân duy nhất', 'Comparing A, B, O blood groups alone is enough to identify one exact individual'), feedback: q('Hàng triệu người có cùng nhóm máu; chỉ phân tích DNA mới đạt độ đặc hiệu rất cao.', 'Millions share the same blood type; DNA profiling provides high specificity.') }
            ],
            explain: q('Nhờ tính đặc thù và tính di truyền của DNA, phân tích dấu vết DNA giúp xác định huyết thống, danh tính hài cốt liệt sĩ và hỗ trợ điều tra pháp y.', 'Because DNA is both individual-specific and inherited, DNA profiling identifies kinship, fallen soldiers’ remains, and forensic evidence.')
          },
          {
            id: 'b9hg-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Giống "lúa vàng" (Golden Rice) được tạo ra bằng công nghệ chuyển gene nhằm hỗ trợ trẻ em ở những vùng nghèo thiếu chất dinh dưỡng nào?',
              'Golden Rice was created through genetic engineering to help children in underserved regions overcome a deficiency of which nutrient?'
            ),
            options: [
              { text: q('Tổng hợp β-carotene (tiền chất vitamin A)', 'Synthesizing β-carotene (vitamin A precursor)'), correct: true, feedback: q('Chuẩn xác! SGK nêu "lúa vàng" được chuyển gene tổng hợp β-carotene để bổ sung vitamin A trong bữa ăn.', 'Exact! The textbook highlights Golden Rice engineered to make β-carotene for vitamin A nutrition.') },
              { text: q('Tạo ra thuốc kháng sinh penicillin trực tiếp trong hạt gạo', 'Producing penicillin antibiotic directly inside rice grains'), feedback: q('Lúa vàng tổng hợp β-carotene (tiền chất vitamin A), không tạo kháng sinh penicillin.', 'Golden Rice produces β-carotene (vitamin A precursor), not penicillin.') },
              { text: q('Tạo ra khí oxygen gấp mười lần cây rừng để trồng trong nhà kín', 'Producing ten times more oxygen than forest trees for indoor growing'), feedback: q('Mục tiêu của lúa vàng là cải thiện giá trị dinh dưỡng vitamin A cho hạt gạo.', 'Golden Rice aims to improve vitamin A nutrition in rice grains.') },
              { text: q('Làm hạt gạo phát sáng trong bóng tối để dễ thu hoạch ban đêm', 'Making rice grains glow in the dark for night harvesting'), feedback: q('Màu vàng của hạt gạo là do sắc tố β-carotene giàu dinh dưỡng, không phải phát sáng.', 'The golden color comes from nutrient-rich β-carotene, not bioluminescence.') }
            ],
            explain: q('Lúa vàng mang gene tổng hợp β-carotene (tiền chất vitamin A), là ví dụ tiêu biểu trong SGK về cây trồng chuyển gene cải thiện dinh dưỡng.', 'Golden Rice carries genes for β-carotene (vitamin A precursor), a key textbook example of biofortified transgenic crops.')
          },
          {
            id: 'b9hg-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Em hãy nêu 2 việc làm thiết thực mà gia đình và cộng đồng có thể thực hiện để góp phần hạn chế nguy cơ bệnh, tật di truyền.',
              'List 2 practical actions families and communities can take to help reduce the risk of genetic diseases and defects.'
            ),
            points: [
              q('Hạn chế tác nhân gây đột biến (thuốc trừ sâu, hoá chất độc hại, phóng xạ).', 'Reduce environmental mutagens (pesticides, toxic chemicals, radiation).'),
              q('Không kết hôn trong 3 đời, sinh con đúng độ tuổi, sàng lọc trước sinh.', 'Avoid marriage within 3 generations, follow safe age, use screening.')
            ],
            model: q(
              'Thứ nhất, hạn chế lạm dụng thuốc trừ sâu, thuốc diệt cỏ và tránh tiếp xúc hoá chất độc hại, phóng xạ. Thứ hai, tuân thủ Luật Hôn nhân và Gia đình: không kết hôn trong phạm vi 3 đời, kết hôn đúng độ tuổi và mẹ không nên sinh con sau 35 tuổi.',
              'First, limit pesticides, herbicides, and exposure to toxic chemicals or radiation. Second, follow marriage laws: avoid kin marriage within 3 generations, marry at legal age, and avoid childbirth after 35.'
            ),
            explain: q('Phòng bệnh di truyền cần kết hợp giảm tác nhân gây đột biến môi trường và thực hiện đúng nguyên tắc di truyền trong hôn nhân.', 'Preventing genetic disorders combines reducing environmental mutagens with following genetic principles in marriage.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9hg-r1', front: q('Phân biệt bệnh di truyền và tật di truyền.', 'Distinguish genetic diseases from genetic defects.'), back: q('Bệnh là rối loạn chức năng cơ quan (Down, Turner, bạch tạng, câm điếc bẩm sinh); tật là bất thường hình thái (hở môi, dính/thừa ngón).', 'Diseases disrupt organ function (Down, Turner, albinism, congenital deafness); defects alter morphology (cleft lip, fused/extra digits).') },
          { id: 'b9hg-r2', front: q('Kể tên 3 tác nhân môi trường làm tăng tần số bệnh, tật di truyền.', 'Name 3 environmental agents that raise genetic disorder rates.'), back: q('Chất phóng xạ, tia UV, và các hoá chất độc hại (thuốc trừ sâu, thuốc diệt cỏ, hoá chất công nghiệp nhuộm/nhựa/giấy).', 'Radioactive substances, UV rays, and toxic chemicals (pesticides, herbicides, industrial dye/plastic/paper chemicals).') },
          { id: 'b9hg-r3', front: q('Vì sao Luật cấm kết hôn giữa những người có họ trong phạm vi 3 đời?', 'Why does law forbid marriage within 3 generations?'), back: q('Kết hôn cận huyết làm tăng mạnh nguy cơ đồng hợp lặn gây bệnh (SGK: 20 – 30% so với 3 – 4% trong quần thể tự nhiên).', 'Close-kin marriage sharply increases pairing harmful recessive alleles (textbook: 20 – 30% vs 3 – 4% in the general population).') },
          { id: 'b9hg-r4', front: q('Độ tuổi kết hôn theo Luật và khuyến cáo tuổi sinh con của mẹ là bao nhiêu?', 'What are the legal marriage ages and recommended maternal childbearing limit?'), back: q('Nam từ đủ 20 tuổi, nữ từ đủ 18 tuổi; mẹ không nên sinh con quá sớm hoặc sau 35 tuổi; nghiêm cấm chọn giới tính thai nhi.', 'Men at least 20, women at least 18; mothers should avoid giving birth too early or after 35; prenatal sex selection is banned.') },
          { id: 'b9hg-r5', front: q('Nêu 3 ứng dụng nổi bật của công nghệ di truyền trong SGK.', 'Name 3 textbook applications of genetic engineering.'), back: q('Nông nghiệp (ngô Bt, lúa vàng β-carotene, đu đủ kháng virus); y học (insulin, vaccine mRNA, liệu pháp gene); pháp y (DNA) và làm sạch dầu thải.', 'Agriculture (Bt corn, β-carotene golden rice, virus-resistant papaya); medicine (insulin, mRNA vaccines, gene therapy); DNA forensics and oil-spill cleanup.') },
          { id: 'b9hg-r6', front: q('Đạo đức sinh học đặt ra lưu ý gì đối với sinh vật biến đổi gene?', 'What bioethical issues surround genetically modified organisms?'), back: q('Cần cân nhắc song song lợi ích với nguy cơ giảm đa dạng nguồn gene, phát tán gene tái tổ hợp ra tự nhiên và quy định ghi nhãn minh bạch.', 'Balance benefits against risks like reduced gene diversity, escape of recombinant genes into wild populations, and clear labeling rules.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
