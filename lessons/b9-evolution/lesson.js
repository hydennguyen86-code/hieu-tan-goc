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
      S.t(200, 32, 'Người và tinh tinh có TỔ TIÊN CHUNG', 'Humans & chimps share a COMMON ANCESTOR', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(112, 146, 176, 52, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(200, 174, 'Tổ tiên chung', 'Common ancestor', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.line(160, 146, 105, 118, { stroke: '#34d399', sw: 2.5 }),
      S.line(240, 146, 295, 118, { stroke: '#38bdf8', sw: 2.5 }),
      S.rect(20, 62, 166, 56, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(103, 90, 'Tinh tinh hiện đại', 'Modern chimps', { size: 19, anchor: 'middle', fill: '#34d399', bold: true }),
      S.rect(214, 62, 166, 56, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(297, 90, 'Homo sapiens', 'Homo sapiens', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true })
    ].join(''));
  }

  function figSelection() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Hai hình thức chọn lọc', 'Two forms of selection', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#7c2d12', stroke: '#fb923c', sw: 2 }),
      S.t(106, 98, 'Chọn lọc nhân tạo', 'Artificial', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Mù tạc · Gà 4 200 g', 'Mustard · Chicken', { size: 19, anchor: 'middle', fill: '#fdba74' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 98, 'Chọn lọc tự nhiên', 'Natural', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Bướm · Kháng thuốc', 'Moths · Resistance', { size: 19, anchor: 'middle', fill: '#a7f3d0' })
    ].join(''));
  }

  function figDarwinModern() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Darwin (1859) & Thuyết hiện đại', 'Darwin (1859) & Modern synthesis', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 98, 'Biến dị vô hướng', 'Random variation', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Đột biến + Tổ hợp', 'Mutation + Recomb', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(294, 98, '5 nhân tố tiến hoá', '5 factors', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Đổi tần số allele', 'Shift allele freq', { size: 19, anchor: 'middle', fill: '#38bdf8' })
    ].join(''));
  }

  function figLifeOrigin() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, '3 giai đoạn phát sinh sự sống', '3 stages of life’s origin', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(18, 68, 112, 120, { rx: 10, fill: '#1e293b', stroke: '#94a3b8', sw: 2 }),
      S.t(74, 122, '1. Hoá học', '1. Chemical', { size: 19, anchor: 'middle', fill: '#f8fafc', bold: true }),
      S.rect(144, 68, 112, 120, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(200, 122, '2. Tiền SH', '2. Prebiotic', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.rect(270, 68, 112, 120, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(326, 122, '3. Sinh học', '3. Biological', { size: 19, anchor: 'middle', fill: '#34d399', bold: true })
    ].join(''));
  }

  function figHumanStages() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Mốc chính phát sinh loài người', 'Key milestones of human evolution', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#1e293b', stroke: '#fb923c', sw: 2 }),
      S.t(106, 98, 'Australopithecus', 'Australopithecus', { size: 19, anchor: 'middle', fill: '#fb923c', bold: true }),
      S.t(106, 148, '2 – 8 triệu năm', '2 – 8 Myr ago', { size: 19, anchor: 'middle', fill: '#ffffff' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#0c4a6e', stroke: '#38bdf8', sw: 2 }),
      S.t(294, 98, 'Homo sapiens', 'Homo sapiens', { size: 19, anchor: 'middle', fill: '#38bdf8', bold: true }),
      S.t(294, 148, '100 000–150 000 năm', '100k–150k yrs', { size: 19, anchor: 'middle', fill: '#ffffff' })
    ].join(''));
  }

  function figSummary() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Tiến hoá và lịch sử sự sống', 'Evolution & History of life', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 62, 172, 134, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(106, 98, 'Cơ chế tiến hoá', 'Mechanisms', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 148, 'Biến dị + CLTN', 'Variation + NS', { size: 19, anchor: 'middle', fill: '#a7f3d0' }),
      S.rect(208, 62, 172, 134, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(294, 98, 'Phát triển sinh giới', 'Life’s timeline', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 148, 'Nhân sơ -> Đa bào', 'Prok -> Multicell', { size: 19, anchor: 'middle', fill: '#c7d2fe' })
    ].join(''));
  }

  function figConnectGenetics() {
    return S.wrap(400, 220, [
      S.rect(8, 8, 384, 204, { rx: 12, fill: '#0f172a', stroke: '#334155', sw: 1.5 }),
      S.t(200, 32, 'Liên hệ Bài 36: Di truyền & Biến dị', 'Link to Lesson 36: Heredity & Variation', { size: 19, anchor: 'middle', fill: '#fbbf24', bold: true }),
      S.rect(20, 64, 172, 130, { rx: 10, fill: '#312e81', stroke: '#818cf8', sw: 2 }),
      S.t(106, 102, 'Biến dị di truyền', 'Heritable variation', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(106, 152, 'Nguồn nguyên liệu', 'Raw material', { size: 19, anchor: 'middle', fill: '#c7d2fe' }),
      S.rect(208, 64, 172, 130, { rx: 10, fill: '#064e3b', stroke: '#34d399', sw: 2 }),
      S.t(294, 102, 'Chọn lọc tự nhiên', 'Natural selection', { size: 19, anchor: 'middle', fill: '#ffffff', bold: true }),
      S.t(294, 152, 'Tích luỹ allele tốt', 'Keeps fit alleles', { size: 19, anchor: 'middle', fill: '#34d399' })
    ].join(''));
  }

  KL.registerLesson({
    id: 'b9-evolution',
    version: 1,
    minutes: 30,
    summary: q(
      'Vì sao bướm trên cây bạch dương hoá sẫm khi có khói bụi, và sự sống trên Trái Đất đã phát triển ra sao?',
      'Why did peppered moths darken on soot-stained birch trees, and how did life on Earth evolve?'
    ),
    terms: [
      q('Tiến hoá sinh học', 'Biological evolution'),
      q('Chọn lọc nhân tạo / Chọn lọc tự nhiên', 'Artificial / Natural selection'),
      q('Thuyết tiến hoá tổng hợp hiện đại', 'Modern synthetic theory of evolution'),
      q('Tiến hoá hoá học / Tiền sinh học / Sinh học', 'Chemical / Prebiotic / Biological evolution'),
      q('Homo sapiens (người tinh khôn)', 'Homo sapiens')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tiến hoá, các hình thức chọn lọc', en: 'Evolution and selection' }, url: 'https://www.youtube.com/watch?v=kdfPh8Du_L8' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cơ chế tiến hoá', en: 'Mechanisms of evolution' }, url: 'https://www.youtube.com/watch?v=PdR4ObSfl8I' },
      { kind: 'video', lang: 'vi', source: 'CÔ HIẾU (SINH HỌC - HÓA HỌC - KHOA HỌC TỰ NHIÊN)', verified: '2026-12-17', title: { vi: 'Phát sinh sự sống trên Trái Đất', en: 'Origin of life on Earth' }, url: 'https://www.youtube.com/watch?v=tH8ISVMBysM' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chọn lọc tự nhiên qua ví dụ bướm bạch dương', 'Peppered moth natural selection explained'),
        url: 'https://www.youtube.com/results?search_query=peppered+moth+natural+selection+biology'
      },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Từ tế bào nhân sơ đến sinh vật đa bào và loài người', 'Origin of life and human evolution timeline'),
        url: 'https://www.youtube.com/results?search_query=origin+of+life+prokaryote+eukaryote+human+evolution'
      }
    ],
    steps: {
      hook: {
        scenario: q(
          'Khi nghe nói về tiến hoá, một bạn thắc mắc: "Nếu con người tiến hoá từ loài tinh tinh ngày nay, sao bây giờ tinh tinh ngoài rừng vẫn không biến thành người?"',
          'Hearing about evolution, a student asks: "If humans evolved from today’s chimpanzees, why haven’t wild chimps turned into humans?"'
        ),
        prompt: q(
          'Câu trả lời nào phản ánh đúng bằng chứng hoá thạch và sinh học phân tử trong SGK?',
          'Which answer accurately reflects the fossil and molecular evidence in the textbook?'
        ),
        figure: { svg: figHook(), alt: q('Người hiện đại và tinh tinh hiện đại tách ra từ một tổ tiên chung', 'Modern humans and modern chimps branched from a common ancestor') },
        options: [
          { text: q('Người không tiến hoá từ tinh tinh ngày nay mà cả hai có chung một tổ tiên xa xưa', 'Humans did not evolve from today’s chimps; both branched from an ancient common ancestor') },
          { text: q('Tinh tinh ngày nay đang dần biến thành người nhưng cần thêm vài năm nữa', 'Today’s chimpanzees are currently turning into humans over the next few years') },
          { text: q('Con người và các loài linh trưởng hoàn toàn không có quan hệ nguồn gốc nào', 'Humans and other primates share no evolutionary ancestry at all') }
        ],
        answer: 0,
        reveal: q(
          'Con người (Homo sapiens) không tiến hoá từ loài khỉ hay tinh tinh đang sống ngày nay; tinh tinh và người là hai nhánh khác nhau phát sinh từ một tổ tiên chung cách đây hàng triệu năm.',
          'Humans (Homo sapiens) did not evolve from living apes or chimps; chimps and humans are separate branches descending from a common ancestor millions of years ago.'
        )
      },
      explore: {
        intro: q(
          'Đổi màu vỏ cây bạch dương (sáng sạch hay sẫm khói bụi) và theo dõi bướm sáng, bướm sẫm để thấy chọn lọc tự nhiên giữ lại dạng nào.',
          'Switch birch bark color (clean light vs soot-darkened) and track light or dark moths to see which form natural selection favors.'
        ),
        widget: 'b9-evolution/moth-bark',
        tasks: [
          { id: 'b9ev-t1', auto: true, text: q('So sánh vỏ cây sáng với vỏ cây sẫm do ô nhiễm khói bụi.', 'Compare clean light bark against soot-darkened bark.') },
          { id: 'b9ev-t2', auto: true, text: q('Thử đặt bướm lệch màu với vỏ cây để thấy nguy cơ bị chim ăn tăng lên.', 'Observe a moth that contrasts with the bark to see lower survival.') },
          { id: 'b9ev-t3', auto: true, text: q('Chọn vỏ cây sẫm và theo dõi bướm sẫm để thấy ưu thế nguỵ trang.', 'Pick dark bark and track the dark moth to see its camouflage advantage.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('1. Tiến hoá, chọn lọc và cơ chế tiến hoá', '1. Evolution, selection, and mechanisms'),
            items: [
              {
                svg: figSelection(),
                alt: q('So sánh chọn lọc nhân tạo và chọn lọc tự nhiên', 'Comparing artificial selection and natural selection'),
                text: q('Tiến hoá đổi đặc tính di truyền quần thể qua thế hệ; gồm chọn lọc nhân tạo và chọn lọc tự nhiên.', 'Evolution shifts heritable traits across generations via artificial and natural selection.')
              },
              {
                svg: figDarwinModern(),
                alt: q('Quan điểm Darwin và thuyết tiến hoá tổng hợp hiện đại', 'Darwin’s view and modern synthetic theory of evolution'),
                text: q('Darwin nêu biến dị vô hướng và chọn lọc tự nhiên; thuyết hiện đại xác định 5 nhân tố tiến hoá.', 'Darwin noted random variation and natural selection; modern theory defines 5 evolutionary factors.')
              }
            ]
          },
          {
            type: 'chain',
            title: q('2. Phát sinh sự sống và loài người', '2. Origin of life and human evolution'),
            items: [
              {
                svg: figLifeOrigin(),
                alt: q('Ba giai đoạn: tiến hoá hoá học, tiền sinh học và sinh học', 'Three stages: chemical, prebiotic, and biological evolution'),
                text: q('Sự sống qua 3 bước: hoá học, tiền sinh học (màng kép, RNA/DNA), sinh học (nhân sơ → nhân thực → đa bào).', 'Life progressed through chemical, prebiotic (membranes, RNA/DNA), and biological evolution (prokaryotes → multicellular).')
              },
              {
                svg: figHumanStages(),
                alt: q('Mốc Australopithecus 2–8 triệu năm đến Homo sapiens 100 000–150 000 năm', 'Australopithecus 2–8 Myr to Homo sapiens 100k–150k yrs ago'),
                text: q('Loài người đi từ Australopithecus (2–8 triệu năm) qua các loài Homo đến Homo sapiens (100 000–150 000 năm).', 'Human evolution moved from Australopithecus (2–8 Myr) through Homo species to Homo sapiens (100k–150k yrs).')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: q(
              'Ghi nhớ 5 nhân tố tiến hoá trong thuyết hiện đại: đột biến, di – nhập gene, chọn lọc tự nhiên, yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối không ngẫu nhiên.',
              'Remember the 5 modern evolutionary factors: mutation, gene flow, natural selection, genetic drift, and non-random mating.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'b9ev-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Từ loài cây mù tạc hoang dại ban đầu, con người đã tạo ra bắp cải, su hào, súp lơ hoa, cải xoăn. Đây là kết quả của quá trình nào?',
                'From wild mustard plants, humans developed cabbage, kohlrabi, cauliflower, and kale. Which process produced this?'
              ),
              options: [
                { text: q('Chọn lọc tự nhiên không có sự can thiệp của con người', 'Natural selection with zero human involvement'), feedback: q('Các giống rau cải này do con người chủ động giữ lại và nhân giống theo nhu cầu.', 'Humans intentionally bred and selected these vegetable varieties.') },
                { text: q('Chọn lọc nhân tạo theo nhu cầu con người', 'Artificial selection by humans'), correct: true, feedback: q('Chính xác! Cả các giống rau họ cải và gà siêu thịt (905 g năm 1957 lên 4 200 g năm 2005) đều là ví dụ chọn lọc nhân tạo.', 'Spot on! Both Brassica vegetables and broiler chickens (905 g in 1957 to 4 200 g in 2005) are artificial selection examples.') },
                { text: q('Tiến hoá hoá học từ các khí vô cơ trong khí quyển nguyên thuỷ', 'Chemical evolution from inorganic gases in Earth’s early atmosphere'), feedback: q('Tiến hoá hoá học tạo nên các phân tử hữu cơ đầu tiên, không phải quá trình thuần hoá cây trồng.', 'Chemical evolution formed the first organic molecules, not domesticated crops.') },
                { text: q('Tuyệt chủng hàng loạt do biến đổi khí hậu toàn cầu', 'Mass extinction caused by global climate upheaval'), feedback: q('Đây là quá trình chọn lọc giống có định hướng của con người.', 'This is purposeful selective breeding by humans.') }
              ],
              explain: q('Chọn lọc nhân tạo là quá trình con người chủ động chọn lọc, giữ lại và nhân giống các cá thể mang biến dị có lợi cho mình.', 'Artificial selection is when humans deliberately select and breed individuals with desirable traits.')
            }
          },
          {
            type: 'check',
            question: {
              id: 'b9ev-c2',
              type: 'mcq',
              kind: 'explain',
              prompt: q(
                'Trong giai đoạn tiến hoá tiền sinh học, vì sao phân tử DNA mạch kép dần thay thế RNA để lưu trữ thông tin di truyền?',
                'During prebiotic evolution, why did double-stranded DNA gradually replace RNA for storing genetic information?'
              ),
              options: [
                { text: q('DNA mạch kép ổn định và sao chép chính xác hơn RNA', 'Double-stranded DNA is more stable and accurate than RNA'), correct: true, feedback: q('Đúng rồi! SGK nêu RNA xuất hiện sớm hơn (có ribozyme xúc tác), rồi làm khuôn tổng hợp DNA mạch kép ổn định hơn.', 'Right! The textbook notes RNA appeared earlier (with catalytic ribozymes) and served as a template for more stable double-stranded DNA.') },
                { text: q('Vì DNA hoàn toàn không chứa nguyên tố carbon và nitrogen như RNA', 'Because DNA contains no carbon or nitrogen unlike RNA'), feedback: q('Cả DNA và RNA đều là nucleic acid cấu tạo từ các nucleotide chứa C, H, O, N, P.', 'Both DNA and RNA are nucleic acids built from nucleotides containing C, H, O, N, and P.') },
                { text: q('Vì DNA được tạo ra trực tiếp bởi con người trong phòng thí nghiệm', 'Because DNA was invented directly by humans in laboratories'), feedback: q('Giai đoạn tiến hoá tiền sinh học diễn ra hàng tỉ năm trước khi loài người xuất hiện.', 'Prebiotic evolution happened billions of years before humans existed.') },
                { text: q('Vì DNA không bao giờ xảy ra đột biến trong suốt lịch sử sự sống', 'Because DNA never mutates throughout the history of life'), feedback: q('DNA sao chép chính xác hơn RNA nhưng vẫn có đột biến ở tần số thấp làm nguyên liệu tiến hoá.', 'DNA copies more accurately than RNA, yet rare mutations still arise as raw material for evolution.') }
              ],
              explain: q('Trong tế bào sơ khai, RNA làm khuôn mẫu tổng hợp DNA mạch kép — vật liệu di truyền ổn định và sao chép chính xác hơn.', 'In protocells, RNA templated double-stranded DNA, which stores hereditary information more stably and accurately.')
            }
          }
        ]
      },
      summary: {
        figure: { svg: figSummary(), alt: q('Tóm tắt cơ chế tiến hoá và lịch sử phát triển sự sống', 'Summary of evolutionary mechanisms and the history of life') },
        keyPoints: [
          { svg: figSelection(), alt: q('Chọn lọc nhân tạo và chọn lọc tự nhiên', 'Artificial and natural selection'), text: q('Chọn lọc tự nhiên giữ cá thể thích nghi, tăng allele có lợi.', 'Natural selection favors adapted individuals and useful alleles.') },
          { svg: figDarwinModern(), alt: q('Darwin và 5 nhân tố tiến hoá hiện đại', 'Darwin and 5 modern evolutionary factors'), text: q('Tiến hoá nhỏ làm đổi tần số allele dưới tác động 5 nhân tố.', 'Microevolution shifts population allele frequencies via 5 factors.') },
          { svg: figLifeOrigin(), alt: q('Tiến hoá hoá học, tiền sinh học và sinh học', 'Chemical, prebiotic, and biological evolution'), text: q('Sự sống đi từ hoá học, tiền sinh học đến đa bào.', 'Life progressed from chemical and prebiotic to multicellular.') },
          { svg: figHumanStages(), alt: q('Các giai đoạn phát sinh loài người', 'Stages of human evolution'), text: q('Homo sapiens xuất hiện ở châu Phi 100 000–150 000 năm trước.', 'Homo sapiens emerged in Africa 100k–150k years ago.') }
        ],
        links: [
          {
            lesson: 'b9-genetics-intro',
            note: q('Biến dị di truyền và quy luật di truyền (Bài 36) cung cấp nguồn nguyên liệu và cơ chế truyền đặc điểm thích nghi cho tiến hoá.', 'Heritable variation and inheritance (Lesson 36) supply the raw material and transmission mechanism for evolution.')
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b9ev-p1',
            type: 'mcq',
            kind: 'connect',
            figure: { svg: figConnectGenetics(), alt: q('Biến dị di truyền là nguyên liệu cho chọn lọc tự nhiên', 'Heritable variation supplies raw material for natural selection') },
            prompt: q(
              'Liên hệ Bài 36 (Khái quát về di truyền học): vì sao quần thể cần có biến dị di truyền (đột biến và biến dị tổ hợp) thì tiến hoá mới diễn ra được?',
              'Connecting to Lesson 36 (Introduction to genetics): why does evolution require heritable variation (mutations and recombination)?'
            ),
            options: [
              { text: q('Tạo đa dạng kiểu hình để chọn lọc tự nhiên sàng lọc', 'Creates trait diversity for natural selection to filter'), correct: true, feedback: q('Chuẩn xác! Không có biến dị di truyền thì mọi cá thể giống hệt nhau, chọn lọc tự nhiên không thể làm thay đổi vốn gene.', 'Exact! Without heritable variation, individuals would be identical and selection could not shift the gene pool.') },
              { text: q('Vì biến dị di truyền giúp mọi cá thể đều giống hệt nhau 100% qua nhiều thế hệ', 'Because heritable variation keeps every individual 100% identical across generations'), feedback: q('Biến dị tạo ra sự khác biệt giữa các cá thể, ngược lại với việc giữ giống hệt nhau.', 'Variation creates differences among individuals, not uniformity.') },
              { text: q('Vì chỉ có chọn lọc nhân tạo mới cần biến dị, còn tự nhiên không cần', 'Because only artificial selection needs variation while nature does not'), feedback: q('Cả chọn lọc tự nhiên và chọn lọc nhân tạo đều dựa trên nguồn biến dị di truyền.', 'Both natural and artificial selection rely on heritable variation.') },
              { text: q('Vì biến dị di truyền ngăn cản hoàn toàn việc hình thành loài mới', 'Because heritable variation completely stops new species from forming'), feedback: q('Tích luỹ các biến dị thích nghi theo nhiều hướng khác nhau là nền tảng hình thành loài mới.', 'Accumulating adaptive variations along diverging paths leads to new species.') }
            ],
            explain: q('Đột biến và biến dị tổ hợp cung cấp nguồn biến dị di truyền — nguyên liệu không thể thiếu cho quá trình tiến hoá.', 'Mutation and recombination supply heritable variation — the essential raw material for evolution.')
          },
          {
            id: 'b9ev-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Một bạn giải thích sự dài ra của cổ hươu cao cổ: "Vì lá ở cành cao nên hươu cố rướn cổ mỗi ngày làm cổ dài ra rồi truyền đặc điểm cổ dài đó cho con." Cách giải thích này mắc hạn chế của ai?',
              'A student explains giraffe necks: "Because leaves are high, giraffes stretched their necks daily until they grew longer and passed that on." Whose flaw is this?'
            ),
            options: [
              { text: q('Quan điểm Lamarck (1809): sinh vật không tự đổi gene', 'Lamarck (1809): organisms do not actively rewrite genes'), correct: true, feedback: q('Chính xác! Darwin (1859) và thuyết hiện đại chỉ rõ biến dị phát sinh vô hướng trước, rồi môi trường mới chọn lọc.', 'Correct! Darwin (1859) and modern theory show variation arises randomly first, then the environment selects.') },
              { text: q('Quan điểm Darwin (1859), vì Darwin cho rằng hươu tự rướn cổ để biến đổi gene', 'Darwin’s (1859) view, because Darwin claimed giraffes stretched to change their genes'), feedback: q('Darwin giải thích bằng biến dị cá thể có sẵn (hươu cổ dài và cổ ngắn) kết hợp chọn lọc tự nhiên, không phải cố rướn cổ.', 'Darwin explained it via pre-existing individual variation plus natural selection, not intentional stretching.') },
              { text: q('Không có lỗi sai nào vì mọi thói quen rèn luyện đều tự động ghi vào DNA', 'No error at all because every practiced habit is automatically written into DNA'), feedback: q('Những biến đổi cơ thể do tập luyện trong đời cá thể không làm thay đổi gene trong giao tử.', 'Acquired physical changes during a lifetime do not rewrite germ-cell DNA.') },
              { text: q('Thuyết tiến hoá tổng hợp hiện đại về 5 nhân tố tiến hoá', 'Modern synthetic theory of the 5 evolutionary factors'), feedback: q('Thuyết hiện đại phủ nhận việc di truyền trực tiếp đặc tính thu được do tập luyện.', 'Modern synthesis rejects direct inheritance of acquired physical habits.') }
            ],
            explain: q('Lamarck (1809) cho rằng ngoại cảnh trực tiếp làm sinh vật chủ động biến đổi và di truyền; thực tế biến dị phát sinh vô hướng và chọn lọc tự nhiên sàng lọc.', 'Lamarck (1809) thought organisms actively changed in response to environment; in reality variation is random and natural selection filters it.')
          },
          {
            id: 'b9ev-p3',
            type: 'mcq',
            kind: 'what-if',
            prompt: q(
              'Nếu một rừng bạch dương từng bị khói công nghiệp làm đen vỏ cây nay được giảm ô nhiễm khiến vỏ cây sáng trở lại, tỉ lệ bướm Biston betularia sau nhiều thế hệ sẽ đổi thế nào?',
              'If a soot-darkened birch forest becomes clean again so tree bark turns light, how will the peppered moth population shift over generations?'
            ),
            options: [
              { text: q('Tỉ lệ bướm sáng sẽ tăng trở lại vì chúng nguỵ trang tốt hơn trên vỏ cây sáng', 'Light moths will increase again because they camouflage better on light bark'), correct: true, feedback: q('Đúng vậy! Chọn lọc tự nhiên luôn tác động theo môi trường hiện tại: vỏ cây sáng lại tạo ưu thế cho bướm sáng.', 'Yes! Natural selection acts on the current environment, so light bark restores the advantage to light moths.') },
              { text: q('Bướm sẫm vẫn luôn chiếm 100% vĩnh viễn dù vỏ cây đã đổi màu', 'Dark moths will remain 100% forever even after the bark turns light'), feedback: q('Trên vỏ cây sáng, bướm sẫm dễ bị chim phát hiện nên tỉ lệ của chúng sẽ giảm dần.', 'On light bark, dark moths stand out to birds and gradually decline.') },
              { text: q('Mỗi con bướm sẫm sẽ tự rửa cánh trong nước mưa để biến thành bướm sáng trong một ngày', 'Each dark moth will wash its wings in rain to turn light in one day'), feedback: q('Màu cánh bướm do gene quy định; sự thay đổi diễn ra ở tỉ lệ quần thể qua các thế hệ, không phải cá thể tự đổi màu.', 'Wing color is genetic; the shift happens in population proportions across generations.') },
              { text: q('Cả hai dạng bướm đều bị tuyệt chủng ngay lập tức vì không còn khói bụi', 'Both moth forms go extinct immediately once soot disappears'), feedback: q('Giảm ô nhiễm giúp dạng bướm sáng thích nghi tốt hơn chứ không làm tuyệt chủng cả loài.', 'Cleaner air restores the advantage of light moths rather than wiping out the species.') }
            ],
            explain: q('Áp lực chọn lọc tự nhiên đổi chiều khi môi trường thay đổi: trên vỏ cây sáng, bướm sáng sống sót và sinh sản nhiều hơn.', 'Selection pressure reverses when the environment shifts: on light bark, light moths survive and reproduce more.')
          },
          {
            id: 'b9ev-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Theo SGK, sinh vật đa bào đầu tiên xuất hiện trên Trái Đất là dạng sinh vật nào và sống cách ngày nay khoảng bao lâu?',
              'According to the textbook, what was the first multicellular organism on Earth and roughly how long ago did it live?'
            ),
            options: [
              { text: q('Tảo nhỏ, xuất hiện cách nay khoảng 1,8 tỉ năm', 'Small algae, appearing about 1.8 billion years ago'), correct: true, feedback: q('Chính xác! SGK nêu sinh vật đa bào đầu tiên là tảo nhỏ, sống cách ngày nay khoảng 1,8 tỉ năm.', 'Spot on! The textbook states the first multicellular life was small algae about 1.8 billion years ago.') },
              { text: q('Khủng long ăn cỏ, xuất hiện cách ngày nay khoảng 150 000 năm', 'Herbivorous dinosaurs, appearing about 150 000 years ago'), feedback: q('100 000 – 150 000 năm trước là mốc xuất hiện Homo sapiens, không phải sinh vật đa bào đầu tiên.', '100 000 – 150 000 years ago is when Homo sapiens emerged, not the first multicellular life.') },
              { text: q('Cây bắp cải dại, xuất hiện ngay trong giai đoạn tiến hoá hoá học', 'Wild cabbage plants, appearing during chemical evolution'), feedback: q('Tiến hoá hoá học chỉ mới tổng hợp các phân tử hữu cơ, chưa có tế bào hay thực vật.', 'Chemical evolution only formed organic molecules, before cells or plants existed.') },
              { text: q('Ngựa Eohippus, sống cách ngày nay khoảng 40 triệu năm', 'The horse Eohippus, living about 40 million years ago'), feedback: q('Eohippus (40 triệu năm trước) là ví dụ tiến hoá xương chi ở động vật có vú, xuất hiện rất muộn sau sinh vật đa bào đầu tiên.', 'Eohippus (40 million years ago) is a much later mammal example of limb evolution.') }
            ],
            explain: q('Một số sinh vật nhân thực đơn bào cộng sinh tiến hoá thành dạng đa bào; sinh vật đa bào đầu tiên là tảo nhỏ, cách nay khoảng 1,8 tỉ năm.', 'Symbiotic unicellular eukaryotes evolved into multicellular forms; the first were small algae around 1.8 billion years ago.')
          },
          {
            id: 'b9ev-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: q(
              'Theo số liệu chọn lọc nhân tạo giống gà "siêu thịt" trong SGK, khối lượng gà tăng từ 905 g (năm 1957) lên 4 200 g (năm 2005). Sau 48 năm, khối lượng gà đã tăng thêm bao nhiêu gam?',
              'In the textbook’s artificial selection data for broiler chickens, body mass rose from 905 g (1957) to 4 200 g (2005). By how many grams did mass increase over those 48 years?'
            ),
            options: [
              { text: q('903 g (từ 905 g lên 1 808 g)', '903 g (from 905 g to 1 808 g)'), feedback: q('903 g chỉ là mức tăng từ năm 1957 đến năm 1978 (1 808 − 905).', '903 g is only the gain from 1957 to 1978 (1 808 − 905).') },
              { text: q('2 392 g (từ 1 808 g lên 4 200 g)', '2 392 g (from 1 808 g to 4 200 g)'), feedback: q('2 392 g chỉ tính giai đoạn 1978–2005, chưa tính từ mốc năm 1957.', '2 392 g covers only 1978–2005, missing the 1957 baseline.') },
              { text: q('3 295 g (4 200 − 905 = 3 295 g)', '3 295 g (4 200 − 905 = 3 295 g)'), correct: true, feedback: q('Chuẩn xác! 4 200 − 905 = 3 295 g (tăng hơn 4,6 lần) nhờ chọn lọc nhân tạo liên tục.', 'Exact! 4 200 − 905 = 3 295 g (more than 4.6×) through sustained artificial selection.') },
              { text: q('5 105 g (cộng hai mốc 905 + 4 200)', '5 105 g (adding 905 + 4 200)'), feedback: q('Để tìm phần tăng thêm, ta lấy khối lượng sau trừ khối lượng đầu, không cộng lại.', 'To find the increase, subtract the initial mass from the final mass instead of adding.') }
            ],
            explain: q('Lấy khối lượng năm 2005 trừ năm 1957: 4 200 − 905 = 3 295 g, cho thấy sức mạnh tích luỹ biến dị của chọn lọc nhân tạo.', 'Subtracting 1957 from 2005 gives 4 200 − 905 = 3 295 g, showing how artificial selection accumulates traits.')
          },
          {
            id: 'b9ev-p6',
            type: 'mcq',
            kind: 'explain',
            prompt: q(
              'Trình tự nào xếp đúng các đại diện tiêu biểu trong quá trình phát sinh loài người theo thứ tự từ xưa đến hiện đại (như Hình 51.4 SGK)?',
              'Which sequence orders key representatives in human evolution from earliest to modern (as in Textbook Figure 51.4)?'
            ),
            options: [
              { text: q('Australopithecus → Homo habilis → Homo erectus → Homo neanderthalensis → Homo sapiens', 'Australopithecus → Homo habilis → Homo erectus → Homo neanderthalensis → Homo sapiens'), correct: true, feedback: q('Tuyệt vời! Đi từ người vượn phương nam (2–8 triệu năm) đến người tinh khôn Homo sapiens (100 000–150 000 năm trước).', 'Great! From Australopithecus (2–8 Myr) through Homo species to Homo sapiens (100 000–150 000 years ago).') },
              { text: q('Homo sapiens → Homo erectus → Homo habilis → Australopithecus', 'Homo sapiens → Homo erectus → Homo habilis → Australopithecus'), feedback: q('Thứ tự này bị ngược từ hiện đại về cổ đại.', 'This sequence runs backward from modern to ancient.') },
              { text: q('Homo neanderthalensis → Australopithecus → Homo habilis → Homo sapiens', 'Homo neanderthalensis → Australopithecus → Homo habilis → Homo sapiens'), feedback: q('Australopithecus (2–8 triệu năm) xuất hiện sớm hơn rất nhiều so với người Neanderthal (600 000 năm).', 'Australopithecus (2–8 Myr) appeared far earlier than Neanderthals (600 000 years ago).') },
              { text: q('Homo erectus → Australopithecus → Homo sapiens → Homo habilis', 'Homo erectus → Australopithecus → Homo sapiens → Homo habilis'), feedback: q('Homo habilis (1,6–2,5 triệu năm) xuất hiện trước Homo erectus và Homo sapiens.', 'Homo habilis (1.6–2.5 Myr) appeared before Homo erectus and Homo sapiens.') }
            ],
            explain: q('Hình 51.4 SGK trình bày từ tổ tiên chung qua Australopithecus, Homo habilis, Homo erectus, Homo neanderthalensis đến Homo sapiens.', 'Textbook Figure 51.4 traces from a common ancestor through Australopithecus, Homo habilis, Homo erectus, Homo neanderthalensis, to Homo sapiens.')
          }
        ]
      },
      apply: {
        intro: q(
          'Vận dụng cơ chế chọn lọc tự nhiên vào các vấn đề nóng trong y tế và nông nghiệp ngày nay.',
          'Apply natural selection mechanisms to urgent issues in modern medicine and agriculture.'
        ),
        mission: q(
          'Giải thích cơ chế kháng kháng sinh ở vi khuẩn, kháng thuốc trừ sâu ở côn trùng và đề xuất cách sử dụng hợp lí.',
          'Explain antibiotic resistance in bacteria, pesticide resistance in insects, and responsible usage habits.'
        ),
        questions: [
          {
            id: 'b9ev-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Vì sao tự ý mua kháng sinh uống bừa bãi hoặc bỏ thuốc giữa chừng khi chưa hết liều lại làm gia tăng chủng vi khuẩn kháng kháng sinh?',
              'Why does misusing antibiotics or stopping a prescription early increase antibiotic-resistant bacterial strains?'
            ),
            options: [
              { text: q('Vì kháng sinh trực tiếp dạy vi khuẩn cách tự thay đổi DNA theo ý muốn', 'Because antibiotics directly teach bacteria to rewrite their DNA on purpose'), feedback: q('Biến dị kháng thuốc phát sinh ngẫu nhiên từ trước; kháng sinh đóng vai trò nhân tố chọn lọc.', 'Resistance mutations arise randomly beforehand; the antibiotic acts as the selective pressure.') },
              { text: q('Để sót vi khuẩn mang gene kháng thuốc sống và nhân lên', 'Leaves resistant bacteria to survive and multiply'), correct: true, feedback: q('Chính xác! Đây là ví dụ chọn lọc tự nhiên diễn ra ngay trước mắt chúng ta mà SGK nhấn mạnh.', 'Spot on! This is a vivid real-world example of natural selection highlighted in the textbook.') },
              { text: q('Vì uống kháng sinh làm cơ thể người mất hoàn toàn hệ miễn dịch bẩm sinh', 'Because antibiotics erase the human body’s entire innate immune system'), feedback: q('Kháng thuốc xảy ra ở quần thể vi khuẩn dưới áp lực chọn lọc, không phải do mất miễn dịch bẩm sinh.', 'Resistance evolves in the bacterial population under selection, not from losing innate immunity.') },
              { text: q('Vì kháng sinh chỉ tiêu diệt virus mà không có tác dụng với vi khuẩn', 'Because antibiotics kill only viruses and have no effect on bacteria'), feedback: q('Ngược lại: kháng sinh chỉ diệt vi khuẩn, không có tác dụng chữa bệnh do virus như cảm cúm thông thường.', 'The opposite is true: antibiotics target bacteria, not viruses like the common cold.') }
            ],
            explain: q('Khi dùng kháng sinh bừa bãi hoặc không đủ liều, các vi khuẩn mang đột biến kháng thuốc sống sót và sinh sản nhanh, tạo chủng kháng kháng sinh.', 'Misusing or stopping antibiotics early lets bacteria with pre-existing resistance mutations survive and dominate.')
          },
          {
            id: 'b9ev-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q(
              'Một cánh đồng liên tục phun mãi một loại thuốc trừ sâu hoá học suốt nhiều vụ. Sau vài năm, sâu hại trở nên "nhờn thuốc". Nguyên nhân tiến hoá nào giải thích hiện tượng này?',
              'A farm sprays the exact same chemical pesticide season after season. After a few years, pests stop dying. Which evolutionary mechanism explains this?'
            ),
            options: [
              { text: q('Chọn lọc tự nhiên giữ lại sâu có sẵn biến dị kháng thuốc', 'Natural selection leaves pre-existing resistant pests'), correct: true, feedback: q('Chuẩn xác! Quần thể sâu dần tăng tần số allele kháng thuốc qua các thế hệ.', 'Exact! The pest population gradually increases its resistance allele frequency across generations.') },
              { text: q('Con sâu tự học cách nín thở khi thấy người nông dân mang bình phun ra ruộng', 'Pests taught themselves to hold their breath whenever farmers bring sprayers'), feedback: q('Kháng thuốc là đặc điểm di truyền qua chọn lọc tự nhiên, không phải kĩ năng học được.', 'Pesticide resistance is a heritable trait shaped by natural selection, not a learned trick.') },
              { text: q('Thuốc trừ sâu tự biến đổi thành phân đạm nuôi sâu lớn nhanh hơn', 'The pesticide chemically turned into fertilizer that feeds the pests'), feedback: q('Thuốc vẫn giữ bản chất hoá học; chính quần thể sâu đã thay đổi tần số allele kháng thuốc.', 'The chemical did not turn into fertilizer; the pest population evolved resistance.') },
              { text: q('Sâu hại đã trải qua quá trình chọn lọc nhân tạo có chủ đích của nhà nông', 'Pests underwent deliberate artificial selection by farmers'), feedback: q('Nhà nông không hề mong muốn tạo sâu kháng thuốc; đây là chọn lọc tự nhiên do áp lực môi trường thuốc trừ sâu.', 'Farmers did not intend to breed resistant pests; this is natural selection driven by pesticide pressure.') }
            ],
            explain: q('Phun lặp lại một loại thuốc trừ sâu tạo áp lực chọn lọc tự nhiên làm tăng nhanh tần số cá thể côn trùng mang gene kháng thuốc.', 'Repeated spraying of one pesticide creates natural selection pressure that rapidly increases resistant insect alleles.')
          },
          {
            id: 'b9ev-a3',
            type: 'open',
            kind: 'real-world',
            prompt: q(
              'Em hãy so sánh ngắn gọn sự khác nhau giữa cách giải thích của Lamarck và của Darwin về quá trình tiến hoá, đồng thời nêu 1 ví dụ chọn lọc tự nhiên trong đời sống.',
              'Briefly contrast Lamarck’s and Darwin’s explanations of evolution, and give 1 real-life example of natural selection.'
            ),
            points: [
              q('Lamarck: sinh vật chủ động đổi theo ngoại cảnh, truyền đặc tính thu được.', 'Lamarck: organisms actively change with environment and inherit it.'),
              q('Darwin: biến dị vô hướng có sẵn, chọn lọc tự nhiên giữ lại biến dị thích nghi.', 'Darwin: random variation exists; natural selection preserves fit variants.'),
              q('Nêu 1 ví dụ (bướm bạch dương, vi khuẩn kháng kháng sinh, sâu kháng thuốc).', 'Give 1 example (peppered moths, antibiotic or pesticide resistance).')
            ],
            model: q(
              'Lamarck cho rằng sinh vật chủ động đổi cơ quan theo ngoại cảnh rồi truyền cho con, còn Darwin nêu biến dị phát sinh vô hướng và chọn lọc tự nhiên giữ lại dạng thích nghi hơn. Ví dụ thực tế là vi khuẩn kháng kháng sinh khi dùng thuốc sai cách.',
              'Lamarck claimed organisms actively adapted and inherited those changes, whereas Darwin showed random variation is filtered by natural selection. A real-life example is antibiotic-resistant bacteria.'
            ),
            explain: q('Điểm cốt lõi của Darwin là biến dị cá thể phát sinh vô hướng trước, rồi chọn lọc tự nhiên sàng lọc các cá thể thích nghi hơn.', 'Darwin’s core insight is that random variation arises first and natural selection then favors better-adapted individuals.')
          }
        ]
      },
      review: {
        cards: [
          { id: 'b9ev-r1', front: q('Tiến hoá sinh học là gì?', 'What is biological evolution?'), back: q('Là sự thay đổi đặc tính di truyền (tần số allele, kiểu gene) của quần thể sinh vật qua các thế hệ nối tiếp nhau.', 'The change in heritable traits (allele and genotype frequencies) of a biological population across generations.') },
          { id: 'b9ev-r2', front: q('Phân biệt chọn lọc nhân tạo và chọn lọc tự nhiên.', 'Distinguish artificial selection from natural selection.'), back: q('Chọn lọc nhân tạo do con người chọn giữ biến dị có ích cho mình (cây mù tạc, gà siêu thịt); chọn lọc tự nhiên do môi trường sàng lọc cá thể thích nghi (bướm bạch dương, kháng thuốc).', 'Humans drive artificial selection for useful traits (mustard crops, broiler chickens); the environment drives natural selection for survival (peppered moths, drug resistance).') },
          { id: 'b9ev-r3', front: q('Kể tên 5 nhân tố tiến hoá theo thuyết tiến hoá tổng hợp hiện đại.', 'Name the 5 evolutionary factors in modern synthetic theory.'), back: q('Đột biến, di – nhập gene, chọn lọc tự nhiên, yếu tố ngẫu nhiên (phiêu bạt di truyền) và giao phối không ngẫu nhiên.', 'Mutation, gene flow, natural selection, genetic drift, and non-random mating.') },
          { id: 'b9ev-r4', front: q('Sự phát sinh và phát triển sự sống gồm 3 giai đoạn lớn nào?', 'What are the 3 major stages of life’s origin and evolution?'), back: q('Tiến hoá hoá học (vô cơ → hữu cơ), tiến hoá tiền sinh học (màng kép, tế bào sơ khai, RNA → DNA) và tiến hoá sinh học (nhân sơ → nhân thực → đa bào).', 'Chemical evolution (inorganic → organic), prebiotic evolution (bilayers, protocells, RNA → DNA), and biological evolution (prokaryotes → eukaryotes → multicellular).') },
          { id: 'b9ev-r5', front: q('Sinh vật đa bào đầu tiên xuất hiện từ đâu và cách nay bao lâu?', 'Where did the first multicellular organisms come from and when?'), back: q('Từ sự cộng sinh của một số sinh vật đơn bào nhân thực; dạng đầu tiên là tảo nhỏ, sống cách nay khoảng 1,8 tỉ năm.', 'From symbiosis of unicellular eukaryotes; the first were small algae living about 1.8 billion years ago.') },
          { id: 'b9ev-r6', front: q('Homo sapiens (người tinh khôn) xuất hiện ở đâu và khoảng bao lâu trước?', 'Where and roughly when did Homo sapiens emerge?'), back: q('Xuất hiện ở châu Phi khoảng 100 000 – 150 000 năm trước; có chung tổ tiên xa xưa với linh trưởng chứ không tiến hoá từ loài khỉ ngày nay.', 'In Africa about 100 000 – 150 000 years ago; humans share an ancient common ancestor with apes rather than evolving from modern monkeys.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
